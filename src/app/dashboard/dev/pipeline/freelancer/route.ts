import { hosted, workspace, seal, open, RevisionConflict } from "../hosted";
import { capped, configure, logDecline, overview } from "../insights/service";
import { currentUser } from "@/lib/access";
import { localReview } from "@/lib/localOutreach";
import { NextRequest, NextResponse } from "next/server";
import {
  existsSync,
  readFileSync,
  statSync,
  unlinkSync,
  writeFileSync,
  renameSync,
  mkdirSync,
} from "node:fs";
import path from "node:path";
import { draftFile } from "../review/records";
import type { Draft } from "../review/actions";
import { randomUUID } from "node:crypto";

type Bid = {
  project_id: number;
  bidder_id: number;
  description: string;
  amount: number;
  period: number;
  milestone_percentage: number;
};
type Review = {
  fresh?: boolean;
  version?: number;
  nonce: string;
  bid: Bid;
  terms: string;
  until: number;
};
type Session = {
  token: string;
  id: number;
  name: string;
  until: number;
  review?: Review;
};
// Keep local authorizations in process memory across development module reloads.
const runtime = globalThis as typeof globalThis & {
  amexLocalBids?: { sessions: Map<string, Session>; placed: Set<string> };
};
const localState = (runtime.amexLocalBids ??= {
  sessions: new Map<string, Session>(),
  placed: new Set<string>(),
});
const cookie = hosted ? "__Secure-amex-freelancer" : "amex_fln_local";
const endpoint = "/dashboard/dev/pipeline/freelancer";
const answer = (data: object, status = 200) =>
  NextResponse.json(data, { status, headers: { "Cache-Control": "no-store" } });
const error = (message: string, status = 400) =>
  answer({ error: message }, status);
class ApiFailure extends Error {
  constructor(readonly code: string, readonly status: number) {
    super("Freelancer request failed");
  }
}
const rejection: Record<string, string> = {
  BID_LIMIT_EXCEEDED: "Your account has reached its bid limit.",
  BID_AMOUNT_INVALID: "The bid amount is invalid. Check the current budget.",
  BID_PERIOD_INVALID: "Freelancer rejected the duration.",
  BID_MILESTONE_INVALID: "Freelancer rejected the milestone terms.",
  BID_DESCRIPTION_CONTAINS_EMAIL: "Remove email addresses from the proposal.",
  BID_DESCRIPTION_INVALID_LENGTH: "Check the length of the proposal.",
  BIDDER_NOT_QUALIFIED:
    "Your account does not meet this project’s requirements.",
  BIDDER_OUT_OF_RANGE: "This project has eligibility restrictions.",
  BIDDER_NOT_INVITED: "An invitation is required.",
  RESTRICTED_FROM_BIDDING: "Freelancer restricted bidding for this account.",
  NOT_AUTHENTICATED: "Reconnect your Freelancer account.",
};
async function call(path: string, token: string, bid?: Bid) {
  const res = await fetch("https://www.freelancer.com/api/" + path, {
    redirect: "error",
    cache: "no-store",
    signal: AbortSignal.timeout(15000),
    method: bid ? "POST" : "GET",
    headers: {
      "Freelancer-OAuth-V1": token,
      "Content-Type": "application/json",
    },
    body: bid ? JSON.stringify(bid) : undefined,
  });
  const data = await res.json();
  if (!res.ok || data.status !== "success" || !data.result)
    throw new ApiFailure(
      String(data.error_code ?? "")
        .split(".")
        .pop() || "",
      res.status
    );
  return data.result;
}
export async function POST(req: NextRequest) {
  const host = req.headers.get("host");
  if (
    (hosted
      ? !["amextechnology.com", "www.amextechnology.com"].includes(host ?? "")
      : !localReview ||
        !["localhost:3000", "127.0.0.1:3000"].includes(host ?? "")) ||
    req.headers.get("origin") !== (hosted ? "https://" : "http://") + host ||
    req.headers.get("content-type") !== "application/json" ||
    (await currentUser())?.role !== "dev"
  )
    return error("Developer sign-in required.", 403);
  const input = await req.json().catch(() => null);
  if (!input || typeof input.action !== "string")
    return error("Invalid request.");
  const raw = req.cookies.get(cookie)?.value ?? "";
  const stored =
    hosted && raw
      ? await open<{ key: string; session: Session }>("connection", raw).catch(
          () => null
        )
      : null;
  const key = hosted ? stored?.key ?? "" : raw;
  const sessions = hosted ? new Map<string, Session>() : localState.sessions;
  const placed = hosted ? new Set<string>() : localState.placed;
  if (stored && stored.session.until > Date.now())
    sessions.set(stored.key, stored.session);
  let dispatched = false;
  const handle = async (dir: string, commit: () => Promise<void>) => {
    // New clients identify the project on both requests. Older clients share
    // the original slot until they refresh. A nonce is still required in either case.
    const slot = Number.isSafeInteger(input.reviewProject) && input.reviewProject > 0
      ? input.reviewProject : undefined;
    const reviewFile = path.join(dir, "review-" + key + (slot ? "-" + slot : ""));
    if (stored) delete stored.session.review;
    if (
      dir &&
      hosted &&
      stored &&
      sessions.has(key) &&
      existsSync(reviewFile)
    ) {
      const review = JSON.parse(readFileSync(reviewFile, "utf8"));
      if (review?.until > Date.now()) stored.session.review = review;
    }
    for (const [k, v] of sessions) if (v.until < Date.now()) sessions.delete(k);
    const session = sessions.get(key);
    if (input.action === "status")
      return answer({ name: session?.name ?? "", account: session?.id });
    if (input.action === "disconnect") {
      sessions.delete(key);
      const res = answer({ name: "" });
      res.cookies.set(cookie, "", {
        secure: hosted,
        path: endpoint,
        maxAge: 0,
      });
      return res;
    }
    let sending = false;
    let reserving = false;
    try {
      if (input.action === "connect") {
        const token = typeof input.token === "string" ? input.token.trim() : "";
        if (!token || token.length > 4096 || /\s/.test(token))
          return error("Check your personal access token.");
        const me = await call("users/0.1/self/", token);
        if (!Number.isSafeInteger(me.id) || !me.username)
          return error("Could not identify Freelancer account.");
        sessions.delete(key);
        const id = randomUUID();
        sessions.set(id, {
          token,
          id: me.id,
          name: me.username,
          until: Date.now() + 8 * 3600000,
        });
        const res = answer({ name: me.username });
        const value = hosted
          ? await seal("connection", { key: id, session: sessions.get(id) })
          : id;
        if (value.length > 3800)
          return error("Credential too long for this session.");
        res.cookies.set(cookie, value, {
          secure: hosted,
          httpOnly: true,
          sameSite: "strict",
          path: endpoint,
          maxAge: 28800,
        });
        return res;
      }
      if (!session) return error("Connect your Freelancer account first.", 401);

      if (input.account !== undefined && input.account !== session.id)
        return error("Account changed. Refresh the page.", 409);
      if (input.action === "overview") {
        const snapshot = await overview(dir, session.id, (url) =>
          call(url, session.token)
        );
        if (sessions.get(key) !== session)
          return error("Reconnect Freelancer.", 401);
        return answer({ ...snapshot, name: session.name });
      }
      if (input.action === "limits") {
        if (
          input.account !== session.id ||
          !configure(dir, session.id, input.cap, input.balance)
        )
          return error("Use whole numbers from 0 to 100000.");
        return answer({ saved: true });
      }
      const review = session.review;
      if (slot && slot !== (input.action === "submit" ? review?.bid.project_id : input.id))
        return error("No bid was sent. Review this project again.", 409);
      if (input.action === "submit") {
        if (
          !review ||
          input.nonce !== review.nonce ||
          review.until < Date.now() ||
          input.confirm !== true
        )
          return error("Review this bid again.");
        delete session.review;
        if (hosted) unlinkSync(reviewFile);
      } else if (
        !["review", "compare", "verify", "restore"].includes(input.action)
      )
        return error("Unknown action.");
      const id = input.action === "submit" ? review?.bid.project_id : input.id;
      if (!Number.isSafeInteger(id) || id <= 0)
        return error("Invalid project.");

      const account = session.id;
      const file = draftFile(dir, id, account);
      const receipt = path.join(dir, "attempt-" + session.id + "-" + id);
      const lock = session.id + ":" + id;
      const restore = input.action === "restore";
      if (restore && input.checkedOnFreelancer !== true)
        return error("Check the original listing before restoring.");
      const verify = input.action === "verify" || restore;
      if (verify && !existsSync(receipt))
        return error("No matching attempt for this connected account.");
      const originalAttempt = verify ? readFileSync(receipt, "utf8") : "";
      const originalTime = verify ? statSync(receipt).mtimeMs : 0;
      if (
        restore &&
        originalAttempt !== "Unconfirmed" &&
        JSON.parse(originalAttempt).pending !== true
      )
        return error("This attempt is already resolved. Refresh My bids.", 409);
      const p = await call(
        "projects/0.1/projects/" + id + "/?full_description=true",
        session.token
      );
      const hourly = p.type === "hourly";
      if (p.id !== id || !p.currency?.code)
        return error("Unable to verify this project.");
      if (verify) {
        // Check both the project filter and the connected account's recent bids.
        // Neither an empty list nor an API failure proves a submission failed.
        const bidder = "bidders%5B%5D=" + session.id;
        type ListedBid = Bid & {
          id: number;
          retracted?: boolean;
          deleted?: boolean;
        };
        const bids = async (filter: string): Promise<ListedBid[]> => {
          const result = await call(
            "projects/0.1/bids/?" + filter + "&limit=100",
            session.token
          );
          if (!Array.isArray(result.bids)) throw Error("Invalid bid list");
          return result.bids;
        };
        const matches = (b: ListedBid) =>
          Number(b?.project_id) === id &&
          Number(b.bidder_id) === session.id &&
          Number.isSafeInteger(Number(b.id)) &&
          Number(b.id) > 0 &&
          !b.retracted &&
          !b.deleted;
        // A failed project lookup must never enable restoration. Account history
        // can still confirm a positive match without resubmitting anything.
        const filtered = await bids("projects%5B%5D=" + id + "&" + bidder).catch(() => null);
        let mine = filtered?.find(matches);
        if (!mine) {
          const recent = await bids(bidder);
          mine = recent.find(matches);
          if (sessions.get(key) !== session)
            return error("Reconnect your Freelancer account.", 401);
          if (!mine) {
            if (!filtered)
              return error("Project lookup failed. Bid remains unconfirmed. Retry Sync now.", 502);
            const count = recent.filter(
              (b) => Number(b?.bidder_id) === session.id
            ).length;
            const attempt =
              originalAttempt === "Unconfirmed"
                ? { pending: true }
                : JSON.parse(originalAttempt);
            const draft: Draft | undefined = existsSync(file)
              ? JSON.parse(readFileSync(file, "utf8"))
              : undefined;
            const stillPending =
              existsSync(receipt) &&
              statSync(receipt).mtimeMs === originalTime &&
              readFileSync(receipt, "utf8") === originalAttempt &&
              attempt.pending === true &&
              !attempt.id &&
              draft?.stage !== "Submitted";
            const oldEnough =
              stillPending && Date.now() - originalTime >= 120_000;
            const anyRecord = [...filtered, ...recent].some(
              (b) =>
                Number(b?.project_id) === id &&
                Number(b.bidder_id) === session.id
            );
            const canRestore =
              oldEnough &&
              count > 0 &&
              !anyRecord &&
              p.status === "active" &&
              !p.deleted &&
              !p.nonpublic &&
              !p.sealed &&
              !p.bid_stats?.sealed &&
              !p.upgrades?.sealed &&
              (hourly || p.type === "fixed");
            if (restore) {
              if (!canRestore || file !== draftFile(dir, id, session.id))
                return error(
                  "The attempt cannot be restored. Check status again.",
                  409
                );
              // Keep both the original receipt and any existing edits. No network write here.
              const previous = attempt.bid;
              const next: Draft = {
                id,
                title: p.title,
                brief: p.description ?? "",
                note: "",
                amount: previous?.amount ?? p.budget?.minimum ?? 0,
                period: previous?.period ?? 0,
                description: previous?.description ?? "",
                ...draft,
                account: session.id,
                budget:
                  (p.budget?.minimum ?? 0) +
                  "–" +
                  (p.budget?.maximum ?? 0) +
                  " " +
                  p.currency.code +
                  (hourly ? " / hour" : ""),
                url: "https://www.freelancer.com/projects/" + (p.seo_url || id),
                version: (draft?.version ?? 0) + 1,
                stage: "Draft",
              };
              const temp = file + "." + randomUUID();
              writeFileSync(temp, JSON.stringify(next), {
                flag: "wx",
                mode: 0o600,
              });
              renameSync(temp, file);
              renameSync(
                receipt,
                path.join(
                  dir,
                  "archived-" + session.id + "-" + id + "-" + randomUUID()
                )
              );
              placed.delete(lock);
              delete session.review;
              return answer({
                restored: true,
                message: "Returned to My bids → Drafts. Nothing was sent.",
              });
            }
            return answer({
              found: false,
              canRestore,
              title: p.title,
              url: "https://www.freelancer.com/projects/" + (p.seo_url || id),
              message: !stillPending
                ? "The attempt changed. Refresh My bids."
                : anyRecord
                ? "Freelancer returned an inactive or incomplete bid. Check the listing."
                : !count
                ? "No account history available. Check Connections."
                : !oldEnough
                ? "No match yet. Check again in two minutes."
                : "No match in the project or your last " +
                  count +
                  " bids. Check Freelancer directly.",
            });
          }
        }
        if (
          !Number.isFinite(mine.amount) ||
          !Number.isInteger(mine.period) ||
          sessions.get(key) !== session
        )
          return error("Could not verify complete bid details.");
        if (!existsSync(receipt) || statSync(receipt).mtimeMs !== originalTime)
          return error("The attempt changed. Refresh My bids.", 409);
        if (
          readFileSync(receipt, "utf8") !== originalAttempt ||
          file !== draftFile(dir, id, session.id)
        )
          return error("The attempt changed. Refresh My bids.", 409);
        const previous =
          originalAttempt === "Unconfirmed"
            ? null
            : JSON.parse(originalAttempt);
        if (previous?.id && previous.id !== Number(mine.id))
          return error("Bid identity changed. Check Freelancer.", 409);
        const saved = existsSync(file)
          ? JSON.parse(readFileSync(file, "utf8"))
          : null;
        if (
          previous?.pending ||
          previous?.id !== Number(mine.id) ||
          saved?.stage !== "Submitted"
        )
          record(mine, Number(mine.id));
        return answer({
          found: true,
          title: p.title,
          message: "Freelancer confirmed your bid.",
        });
      }
      if (
        p.status !== "active" ||
        p.deleted ||
        p.nonpublic ||
        p.owner_id === session.id ||
        (!hourly && p.type !== "fixed") ||
        !p.currency?.code
      )
        return error(
          "This project is unavailable for bidding. Check the original listing."
        );
      if (input.action === "review" && hourly !== (input.hourly === true))
        return error("The project type changed. Refresh the listing.");
      if (input.action === "compare") {
        if (p.bid_stats?.sealed || p.upgrades?.sealed || p.sealed)
          return error("Bids are sealed.");
        const result = await call(
          "projects/0.1/bids/?projects%5B%5D=" + id + "&limit=100&offset=0",
          session.token
        );
        if (!Array.isArray(result.bids))
          return error("Bid comparison unavailable.");
        const visible: { amount: number; period: number }[] =
          result.bids.filter(
            (b: Record<string, unknown>) =>
              b?.project_id === id &&
              b.bidder_id !== session.id &&
              !b.retracted &&
              !b.deleted &&
              !b.hidden &&
              typeof b.amount === "number" &&
              Number.isFinite(b.amount) &&
              b.amount > 0 &&
              typeof b.period === "number" &&
              Number.isSafeInteger(b.period) &&
              b.period > 0
          );
        if (!visible.length) return answer({ count: 0 });
        const low = visible.reduce((a, b) =>
          a.amount < b.amount || (a.amount === b.amount && a.period <= b.period)
            ? a
            : b
        );
        const fast = visible.reduce((a, b) =>
          a.period < b.period || (a.period === b.period && a.amount <= b.amount)
            ? a
            : b
        );
        const median = (field: "amount" | "period") => {
          const values = visible.map((b) => b[field]).sort((a, b) => a - b);
          return (
            (values[Math.floor((values.length - 1) / 2)] +
              values[Math.floor(values.length / 2)]) /
            2
          );
        };
        return answer({
          median: median("amount"),
          medianDays: median("period"),
          count: visible.length,
          currency: p.currency.code,
          amount: low.amount,
          amountDays: low.period,
          days: fast.period,
          daysAmount: fast.amount,
        });
      }
      const terms = JSON.stringify([
        p.id,
        p.title,
        p.type,
        p.description,
        p.currency.code,
        p.budget?.minimum,
        p.budget?.maximum,
      ]);
      if (input.action === "submit") {
        // A delayed receipt can appear after the user recovered a draft.
        const existing = await call(
          "projects/0.1/bids/?projects%5B%5D=" +
            id +
            "&bidders%5B%5D=" +
            session.id +
            "&limit=100",
          session.token
        );
        if (!Array.isArray(existing.bids) || sessions.get(key) !== session)
          return error("No bid was sent. Check the account connection.");
        if (
          existing.bids.some(
            (b: Bid) =>
              Number(b.project_id) === id && Number(b.bidder_id) === session.id
          )
        )
          return error(
            "No bid was sent. Freelancer already lists a bid from this account.",
            409
          );
      }
      if (file !== draftFile(dir, id, session.id))
        return error("Draft changed. Refresh My bids.", 409);
      const draft: Draft | null = existsSync(file)
        ? JSON.parse(readFileSync(file, "utf8"))
        : null;
      const fresh = input.action === "review" ? input.fresh === true : review?.fresh;
      if (fresh && (draft || (input.action === "review" && input.amount !== p.budget?.minimum)))
        return error("A draft exists or the minimum changed. Refresh and review in My bids.", 409);
      const expected =
        input.action === "review" ? input.version : review?.version;
      const proposed = input.action === "review" ? input : review?.bid;
      if (
        draft &&
        expected !== undefined &&
        (draft.stage !== "Reviewed" ||
          draft.version !== expected ||
          draft.amount !== proposed?.amount ||
          draft.period !== proposed?.period ||
          draft.description !== proposed?.description)
      )
        return error(
          "Use Freelancer bid review to save and review the latest proposal first."
        );
      if (draft && ["Skip", "Submitted"].includes(draft.stage))
        return error("This proposal is skipped or already submitted.");
      if (!draft && expected !== undefined)
        return error("Draft is unavailable.");
      if (placed.has(lock) || existsSync(receipt))
        return error(
          "Already attempted. Check your bids on Freelancer before retrying."
        );
      if (input.action === "review") {
        const { amount, period, description } = input;
        if (
          !Number.isFinite(amount) ||
          amount <= 0 ||
          amount < (p.budget?.minimum ?? 0) ||
          amount > (p.budget?.maximum ?? Infinity) ||
          !Number.isInteger(period) ||
          period < 1 ||
          period > 365 ||
          typeof description !== "string" ||
          description.trim().length < 100 ||
          description.length > 1500
        )
          return error(
            "Check the listed budget, delivery days and proposal length (100–1500 characters)."
          );
        const bid = {
          project_id: id,
          bidder_id: session.id,
          description: description.trim(),
          amount,
          period,
          milestone_percentage: hourly ? 0 : 100,
        };
        session.review = {
          fresh,
          version: expected,
          bid,
          nonce: randomUUID(),
          terms,
          until: Date.now() + 300000,
        };
        if (hosted)
          writeFileSync(reviewFile, JSON.stringify(session.review), {
            mode: 0o600,
          });
        return answer({
          nonce: session.review.nonce,
          title: p.title,
          brief: p.description,
          currency: p.currency.code,
          hourly,
          bid,
          name: session.name,
        });
      }
      if (!review || review.terms !== terms || sessions.get(key) !== session)
        return error("Project or connection changed. Review again.");
      if (capped(dir, session.id))
        return error(
          "Daily Amex bid limit reached. Review limits in Bid dashboard.",
          429
        );
      mkdirSync(dir, { recursive: true, mode: 0o700 });
      writeFileSync(
        receipt,
        JSON.stringify({
          pending: true,
          title: p.title,
          bid: review.bid,
          time: new Date().toISOString(),
        }),
        { flag: "wx", mode: 0o600 }
      );
      if (hosted) {
        reserving = true;
        await commit();
        reserving = false;
      }
      placed.add(lock);
      dispatched = true;
      sending = true;
      try {
        const result = await call(
          "projects/0.1/bids/",
          session.token,
          review.bid
        );
        if (
          !Number.isSafeInteger(result.id) ||
          result.id <= 0 ||
          result.project_id !== id ||
          result.bidder_id !== session.id
        )
          throw Error("Unconfirmed");
        record(review.bid, result.id);
        return answer({ success: true });
      } catch (e) {
        if (
          e instanceof ApiFailure &&
          Object.hasOwn(rejection, e.code) &&
          e.status < 500
        ) {
          renameSync(
            receipt,
            path.join(dir, "rejected-" + id + "-" + randomUUID())
          );
          placed.delete(lock);
          try {
            logDecline(dir, session.id, id, p.title, rejection[e.code]);
          } catch {
            return error(
              "Freelancer declined the bid. " +
                rejection[e.code] +
                " History could not be saved.",
              422
            );
          }
          return error(
            "Freelancer declined the bid. " + rejection[e.code],
            422
          );
        }
        if (e instanceof ApiFailure && e.code === "DUPLICATE_BID")
          return error(
            "Freelancer reports an existing bid. Check status in My bids.",
            409
          );
        if (e instanceof ApiFailure && /^[A-Z][A-Z0-9_]{1,63}$/.test(e.code))
          return error(
            "Freelancer returned " +
              e.code +
              ". Check status in My bids. No automatic retry.",
            502
          );
        throw e;
      }
      function record(bid: Bid, bidId: number) {
        let time: string | null = new Date().toISOString();
        if (verify) {
          const original = readFileSync(receipt, "utf8");
          const previous =
            original === "Unconfirmed" ? null : JSON.parse(original);
          const timestamp = (bid as Bid & { submitdate?: number }).submitdate;
          time =
            previous?.id === bidId
              ? previous.time
              : timestamp &&
                Number.isFinite(timestamp) &&
                timestamp > 0 &&
                timestamp <= Date.now() / 1000
              ? new Date(timestamp * 1000).toISOString()
              : previous?.time ?? null;
        }
        writeFileSync(receipt, JSON.stringify({ id: bidId, time }), {
          mode: 0o600,
        });
        {
          const latest = existsSync(file)
            ? JSON.parse(readFileSync(file, "utf8"))
            : {
                id,
                title: p.title,
                brief: p.description ?? "",
                note: "",
                version: 0,
                budget:
                  (p.budget?.minimum ?? bid.amount) +
                  "–" +
                  (p.budget?.maximum ?? bid.amount) +
                  " " +
                  p.currency.code +
                  (hourly ? " / hour" : ""),
                url: p.seo_url
                  ? "https://www.freelancer.com/projects/" + p.seo_url
                  : undefined,
              };
          const temp = file + "." + randomUUID();
          writeFileSync(
            temp,
            JSON.stringify({
              ...latest,
              account,
              amount: bid.amount,
              period: bid.period,
              description: bid.description ?? latest.description ?? "",
              stage: "Submitted",
              version: latest.version + 1,
            }),
            { mode: 0o600, flag: "wx" }
          );
          renameSync(temp, file);
        }
      }
    } catch (e) {
      if (reserving) throw e;
      if (
        !sending &&
        e instanceof ApiFailure &&
        Object.hasOwn(rejection, e.code)
      )
        return error(rejection[e.code]);
      return error(
        sending
          ? "Freelancer did not return a verifiable receipt. Check status in My bids. Duplicate submission is blocked."
          : input.action === "submit"
          ? "No bid was sent. Could not complete the pre-submission checks. Review the listing again."
          : input.action === "connect"
          ? "Account verification failed. Check the production token and permissions."
          : "Could not verify the project with Freelancer.",
        502
      );
    }
  };
  if (
    ["connect", "disconnect", "status"].includes(input.action) ||
    !sessions.has(key)
  )
    return handle("", async () => {});
  for (let retry = 0; ; retry++) {
    try {
      return await workspace(({ dir, commit }) => handle(dir, commit));
    } catch (e) {
      if (dispatched)
        return error("Bid delivery uncertain. Check status in My bids before retrying.", 503);
      const conflict = hosted && e instanceof RevisionConflict;
      if (conflict && retry < 3 && ["review", "submit"].includes(input.action)) {
        await new Promise((resolve) => setTimeout(resolve, 50 * (retry + 1) + Math.random() * 60));
        continue;
      }
      return error(
        (input.action === "submit" ? "No bid was sent. " : "") +
          (conflict ? "Bid history changed. Refresh My bids." : "Private bid storage unavailable. Check My bids."),
        conflict ? 409 : 503
      );
    }
  }
}
