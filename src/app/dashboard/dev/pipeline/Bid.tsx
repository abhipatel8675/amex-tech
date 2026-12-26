"use client";
import type { Selection } from "./BidQueue";
import { BidLinks } from "./BidLinks";
import { useRouter } from "next/navigation";
import { Wallet, Timer, TrendingDown, RefreshCw } from "lucide-react";
import { batchTerms, comparison } from "./batchTerms";
import { composeFreelancer } from "./compose";
import {
  useEffect,
  useState,
  useRef,
  useImperativeHandle,
  type Ref,
} from "react";
export async function request(data: object) {
  const response = await fetch("/dashboard/dev/pipeline/freelancer", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const result = await response.json();
  if (!response.ok)
    throw Error(result.error || "Unable to complete this action.");
  return result;
}
const field = "border rounded-lg px-3 py-2 w-full text-stone-900 bg-white";
const primary =
  "px-4 py-2 rounded-lg bg-stone-950 text-white disabled:opacity-50";
export function useFreelancerAccount(enabled = true) {
  return useFreelancerIdentity(enabled).name;
}
export function useFreelancerIdentity(enabled = true) {
  const [identity, setIdentity] = useState<{name:string; account?:number}>({name:""});
  useEffect(() => {
    if (!enabled) return;
    let active = true;
    const refresh = () =>
      request({ action: "status" })
        .then((r) => {
          if (active) setIdentity({name:r.name || "", account:r.account});
        })
        .catch(() => {
          if (active) setIdentity({name:""});
        });
    refresh();
    window.addEventListener("focus", refresh);
    return () => {
      active = false;
      window.removeEventListener("focus", refresh);
    };
  }, [enabled]);
  return identity;
}
export function FreelancerConnection({
  name,
  setName,
}: {
  name: string;
  setName: (n: string) => void;
}) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [loading, load] = useState(true);
  useEffect(() => {
    let active = true;
    request({ action: "status" })
      .then((r) => {
        if (active) setName(r.name);
      })
      .catch(() => {
        if (active)
          setError("Sign in to Amex and reload to check your connection.");
      })
      .finally(() => {
        if (active) load(false);
      });
    return () => {
      active = false;
    };
  }, [setName]);
  if (loading) return <p role="status">Checking Freelancer…</p>;
  return (
    <section
      id="connect-freelancer"
      className="p-5 border rounded-xl bg-white space-y-3"
    >
      <h2 className="text-xl font-semibold">Freelancer bidding</h2>
      <form
        className="space-y-3"
        onSubmit={async (e) => {
          e.preventDefault();
          const form = e.currentTarget;
          const token = new FormData(form).get("token");
          form.reset();
          setBusy(true);
          setError("");
          try {
            const r = await request(
              name ? { action: "disconnect" } : { action: "connect", token }
            );
            setName(r.name);
          } catch (e) {
            setError(e instanceof Error ? e.message : "Connection failed.");
          } finally {
            setBusy(false);
          }
        }}
      >
        {name ? (
          <p>Connected as @{name} · Fixed-price and hourly projects</p>
        ) : (
          <>
            <p>
              Use your own{" "}
              <a
                className="underline font-semibold"
                href="https://accounts.freelancer.com/settings/develop"
                target="_blank"
                rel="noreferrer"
              >
                Freelancer personal access token ↗
              </a>
              . Check for an existing token before generating one. Connect only
              on your own computer.
            </p>
            <p className="text-sm">
              Your connection is limited to this browser session for up to 8
              hours. It goes only to Freelancer for verification and bids you
              confirm. Disconnect to end this session.
            </p>
            <input
              className={field}
              aria-label="Freelancer personal access token"
              type="password"
              name="token"
              placeholder="Production personal access token"
              autoComplete="off"
              required
            />
          </>
        )}
        <button disabled={busy} className={name ? "outlineBtn" : "action"}>
          {busy ? "Checking…" : name ? "Disconnect" : "Connect Freelancer"}
        </button>
      </form>
      {error && <p role="alert">{error}</p>}
    </section>
  );
}
async function prepareProposal(brief: string) {
  const { text, reason } = await composeFreelancer(brief);
  if (!text) throw Error(reason || "The proposal could not be prepared.");
  if (text.trim().length < 100 || text.length > 1500)
    throw Error("The proposal must be 100–1,500 characters.");
  return text;
}
type Preview = {
  hourly: boolean;
  name: string;
  nonce: string;
  title: string;
  brief: string;
  currency: string;
  bid: { project_id: number; bidder_id: number; amount: number; period: number; description: string };
};
export function Bid({
  account,
  id,
  name,
  title,
  brief,
  budget,
  direct,
  selection,
  initialText,
  draft,
  onSuccess,
}: {
  account?: number;
  id: number;
  name: string;
  title: string;
  brief?: string;
  budget?: string;
  selection?: Selection;
  direct?: "new" | "saved";
  initialText?: string;
  draft?: {
    amount: number;
    period: number;
    description: string;
    account?: number;
    version: number;
  };
  onSuccess: () => void;
}) {
  const [duration, setDuration] = useState(String(draft?.period || ""));
  const [timingSource, setTimingSource] = useState(
    draft ? "Saved draft" : "Enter delivery days"
  );
  const [checking, setChecking] = useState(false);
  const compare = useRef<ComparisonHandle>(null);
  const touched = useRef(false);
  function suggest(period: number) {
    if (draft || touched.current) return;
    setDuration(period ? String(period) : "");
    setTimingSource(
      period
        ? "Fastest visible bid · Confirm you can meet it"
        : "No comparison available · Enter your estimate"
    );
  }
  const hourly = budget?.includes("/ hour") ?? false;
  const minimum = budget?.match(/^(\d+(?:\.\d+)?)–/)?.[1];
  const [writing, write] = useState(false);
  const [message, change] = useState(draft?.description ?? initialText ?? "");
  const started = useRef(false);
  async function generate() {
    if (!brief || writing || draft) return;
    started.current = true;
    write(true);
    setError("");
    try {
      change(await prepareProposal(brief));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Write your proposal manually.");
    } finally {
      write(false);
    }
  }
  const dialog = useRef<HTMLDialogElement>(null);
  const sending = useRef(false);
  const [amount, price] = useState(String(draft?.amount ?? minimum ?? ""));
  const [uncertain, block] = useState(false);
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [opened, setOpened] = useState(false);
  const mounted = useRef(false);
  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; };
  }, []);
  const [progress, setProgress] = useState("");
  const ready = !!(account && name && budget && !uncertain && !checking && !writing &&
    (draft ? draft.period && draft.amount && draft.description.trim().length >= 100 :
      direct === "new" && minimum && brief && !opened && !message));
  const register = selection?.register;
  const terms = amount + " " + budget?.split(" ")[1] + (hourly ? "/hr" : "") +
    " · " + (draft ? days(draft.period) + " · Reviewed" : "Fastest visible delivery");
  const latest = useRef(() => send(true));
  useEffect(() => { latest.current = () => send(true); });
  useEffect(() => {
    if (register && ready && !sent && !busy)
      return register({id, title, terms, send: () => latest.current()});
  }, [register, ready, sent, busy, id, title, terms, brief, account, name, draft?.version, draft?.description]);
  async function send(fromRow: boolean): Promise<boolean> {
    if (!mounted.current || sending.current || sent || uncertain || (fromRow && !ready)) return false;
    sending.current = true;
    setBusy(true);
    setError("");
    let submitted = false;
    try {
      let proposal = message;
      let period = Number(duration);
      const fresh = fromRow && !draft;
      if (fresh) {
        if (!brief || !account || !budget || started.current || touched.current || message)
          throw Error("Finish your edits in Bid in Amex.");
        const snapshot = await request({ action: "compare", id, account });
        const terms = batchTerms(budget, { ...snapshot, budget, checked: Date.now() });
        if (!terms?.period || terms.amount !== Number(amount))
          throw Error("No reliable delivery estimate. Use Bid in Amex to set your terms.");
        period = terms.period;
        setProgress(days(period) + " · Writing proposal…");
        try {
          proposal = await prepareProposal(brief);
        } catch (e) {
          throw Error("No bid was sent. " + (e instanceof Error ? e.message : "Draft unavailable.") +
            " Open Review bid to check the listing.");
        }
      }
      if (fromRow) setProgress(days(period) + " · Submitting…");
      const preview: Preview = await request({
        action: "review",
        reviewProject: id,
        fresh,
        hourly,
        account: draft?.account ?? account,
        version: draft?.version,
        id,
        amount: Number(amount),
        period,
        description: proposal,
      });
      if (
        !preview.nonce ||
        preview.bid.project_id !== id ||
        (account !== undefined && preview.bid.bidder_id !== account) ||
        preview.name !== name ||
        preview.hourly !== hourly ||
        preview.currency !== budget?.split(" ")[1] ||
        preview.bid.amount !== Number(amount) ||
        preview.bid.period !== period ||
        preview.bid.description !== proposal.trim()
      )
        throw Error(
          "The account or project terms changed. Refresh before submitting."
        );
      if (!mounted.current) return false;
      submitted = true;
      const r = await request({
        action: "submit",
        reviewProject: id,
        nonce: preview.nonce,
        confirm: true,
      });
      if (!r.success)
        throw Error("No confirmation returned. Check My bids.");
      setSent(true);
      onSuccess();
      return true;
    } catch (e) {
      const reason =
        e instanceof Error
          ? e.message
          : "Unable to confirm the bid.";
      setError(reason);
      if (
        (submitted &&
          !reason.startsWith("Freelancer declined") &&
          !reason.startsWith("No bid was sent")) ||
        reason.includes("Already attempted")
      ) {
        block(true);
        router.refresh();
      }
      return false;
    } finally {
      sending.current = false;
      setProgress("");
      setBusy(false);
    }
  }
  if (sent) return <p role="status">Freelancer confirmed your bid.</p>;
  if (direct === "saved" && !draft)
    return <a className="textLink" href="/dashboard/dev/pipeline/review">Review saved draft</a>;
  return (
    <div className={direct ? "grid gap-1 max-w-xs" : undefined} data-applying={busy ? "" : undefined}>
      {direct && ready && (
        <>
          {selection && <label className="selectProject">
            <input type="checkbox" checked={selection.checked} disabled={busy || selection.locked}
              aria-label={"Select " + title} onChange={selection.toggle} /> Select
          </label>}
          <button type="button" className="action" disabled={busy || selection?.locked}
            aria-label={"Apply directly to " + title}
            onClick={() => void send(true)}>
            {busy ? progress || "Checking bids…" : "Apply directly"}
          </button>
          <small className="text-center text-stone-600">
            {amount} {budget?.split(" ")[1]}{hourly ? "/hr" : ""} · {draft ? days(draft.period) : "Fastest visible delivery"}<br />
            {draft ? "Reviewed proposal" : "AI proposal"} · Sends a live bid
          </small>
        </>
      )}
      {direct && error && <small role="alert">{error}</small>}
      {direct && uncertain && <a className="textLink" href="/dashboard/dev/pipeline/review?tab=unconfirmed">Check status in My bids →</a>}
      <button
        disabled={busy || uncertain || selection?.locked}
        type="button"
        aria-haspopup="dialog"
        className={direct && ready ? "textLink" : "action rounded-lg px-4 py-2 bg-amber-700 text-white font-semibold"}
        onClick={() => {
          setError("");
          if (!draft && budget) {
            if (name) compare.current?.check();
            else if (!touched.current) {
              setDuration("");
              setTimingSource("Connect Freelancer to check delivery times");
            }
          }
          setOpened(true);
          dialog.current?.showModal();
          if (!started.current && !message) void generate();
        }}
      >
        {direct && ready ? "Review bid" : "Bid in Amex"}
      </button>
      <dialog
        ref={dialog}
        aria-label="Bid in Amex"
        onCancel={(e) => {
          if (busy) e.preventDefault();
        }}
        onClose={() => {
          if (!uncertain) setError("");
        }}
        className="m-auto rounded-2xl p-6 w-[min(92vw,580px)] max-h-[88dvh] text-stone-900 bg-white shadow-xl backdrop:bg-stone-950/50"
      >
        <div className="flex items-center justify-between mb-3">
          <strong className="text-[#76551a]">Live Freelancer bid</strong>
          <button
            type="button"
            disabled={busy}
            className="p-2"
            onClick={() => dialog.current?.close()}
          >
            Close ×
          </button>
        </div>
        <h2 className="text-xl font-semibold">{title}</h2>
        <ProjectLink id={id} />
        {
          <p className="text-sm text-stone-600 mt-2">
            {name ? "Bidding as @" + name + " · " : ""}Check your terms and
            proposal before submitting.
          </p>
        }
        {budget && (
          <BidStats
            ref={compare}
            id={id}
            budget={budget}
            onTiming={suggest}
            onChecking={setChecking}
          />
        )}
        <form className="mt-3 space-y-3" onSubmit={(e) => e.preventDefault()}>
          <fieldset disabled={busy || uncertain} className="space-y-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <label>
                {hourly ? "Hourly rate" : "Bid amount"} {budget?.split(" ")[1]}
                <input
                  className={field}
                  type="number"
                  min="0.01"
                  step="0.01"
                  name="amount"
                  value={amount}
                  onChange={(e) => price(e.target.value)}
                  readOnly={!!draft}
                  required
                />
              </label>
              <label>
                {hourly ? "Duration in days" : "Delivery days"}
                <input
                  type="number"
                  className={field}
                  min="1"
                  max="365"
                  name="days"
                  placeholder={checking ? "Checking bids…" : "Enter days"}
                  value={duration}
                  onChange={(e) => {
                    touched.current = true;
                    setTimingSource("Your custom estimate");
                    setDuration(e.target.value);
                  }}
                  readOnly={!!draft}
                  required
                />
                <small aria-live="polite" className="mt-1 text-[#76551a]">
                  {checking
                    ? "Checking other bidders’ delivery times…"
                    : timingSource}
                </small>
              </label>
            </div>
            {!draft && (
              <small>
                Check that you can deliver the full scope in this time.
              </small>
            )}
            {brief && !draft && (
              <button
                type="button"
                disabled={writing || busy}
                className="block text-[#76551a] font-semibold"
                onClick={() => {
                  if (
                    !message ||
                    window.confirm(
                      "Replace your proposal with a suggested draft?"
                    )
                  )
                    void generate();
                }}
              >
                {writing
                  ? "Writing proposal…"
                  : "✦ Write with Amex Proposal"}
              </button>
            )}
            <label className="block">
              Proposal · {message.length.toLocaleString("en-US")} / 1,500
              characters
              <textarea
                className={field}
                rows={6}
                name="proposal"
                value={message}
                onChange={(e) => change(e.target.value)}
                readOnly={!!draft || writing}
                minLength={100}
                maxLength={1500}
                required
              />
            </label>
            <BidLinks brief={brief} text={message} />
            {!name && (
              <p>
                <a
                  href="/dashboard/dev/pipeline/connections"
                  className="underline"
                >
                  Connect Freelancer
                </a>{" "}
                to review and submit here.
              </p>
            )}
            <div className="rounded-xl bg-[#f7f2e6] p-3 text-sm">
              <strong>
                {amount || "—"} {budget?.split(" ")[1]}
                {hourly ? " / hour" : ""} ·{" "}
                {duration ? days(Number(duration)) : "Set duration"}
              </strong>
              <p>
                {hourly ? "Weekly hours set at award" : "One 100% milestone"}.
                This sends a live bid immediately and may use a bid credit.
              </p>
            </div>
            <button
              type="button"
              className={primary}
              disabled={
                !name ||
                busy ||
                writing ||
                checking ||
                !duration ||
                !amount ||
                !budget ||
                message.trim().length < 100 ||
                message.length > 1500
              }
              onClick={(e) => {
                if (e.currentTarget.form?.reportValidity()) void send(false);
              }}
            >
              {busy ? "Submitting…" : "Submit bid to Freelancer"}
            </button>
          </fieldset>
        </form>
        {uncertain && (
          <a
            className="textLink"
            href="/dashboard/dev/pipeline/review?tab=unconfirmed"
          >
            Check status in My bids →
          </a>
        )}
        {error && <p role="alert">{error}</p>}
      </dialog>
    </div>
  );
}

type Stats = {
  count: number;
  currency: string;
  amount: number;
  amountDays: number;
  days: number;
  daysAmount: number;
  median:number;
  medianDays:number;
};
const days = (n: number) => n + " " + (n === 1 ? "day" : "days");
export type ComparisonHandle = { check: () => void };
export function BidStats({
  ref,
  onChecking,
  id,
  budget,
  onTiming,
}: {
  id: number;
  budget: string;
  ref?: Ref<ComparisonHandle>;
  onChecking?: (value: boolean) => void;
  onTiming?: (period: number) => void;
}) {
  const [result, show] = useState<Stats | null>(null),
    [error, say] = useState(""),
    [busy, wait] = useState(false);
  const active = useRef(false);
  async function check(force = false) {
    if (active.current) return;
    say("");
    const cached = comparison(id);
    const period = batchTerms(budget, cached)?.period;
    if (
      !force &&
      cached &&
      period &&
      "amount" in cached &&
      "amountDays" in cached &&
      "daysAmount" in cached &&
      "median" in cached &&
      "medianDays" in cached
    ) {
      show(cached as Stats);
      onTiming?.(period);
      return;
    }
    active.current = true;
    wait(true);
    onChecking?.(true);
    show(null);
    try {
      const snapshot: Stats = await request({ action: "compare", id });
      const entry = { ...snapshot, checked: Date.now(), budget };
      show(snapshot);
      onTiming?.(batchTerms(budget, entry)?.period || 0);
      try {
        sessionStorage.setItem("amex.comparison." + id, JSON.stringify(entry));
      } catch {
        /* storage optional */
      }
    } catch (e) {
      try {
        sessionStorage.removeItem("amex.comparison." + id);
      } catch {
        /* storage optional */
      }
      onTiming?.(0);
      say(e instanceof Error ? e.message : "Unable to check bids.");
    } finally {
      active.current = false;
      wait(false);
      onChecking?.(false);
    }
  }
  useImperativeHandle(ref, () => ({ check: () => void check() }));
  const currency =
    budget.split(" ")[1] + (budget.includes("/ hour") ? " / hour" : "");
  const money = (n: number) =>
    n.toLocaleString("en-US", { maximumFractionDigits: 2 }) +
    " " +
    (result?.currency ? result.currency+(budget.includes("/ hour")?" / hour":"") : currency);
  return (
    <section className="my-2 @container" aria-label="Bid comparison">
      <div className="flex items-center justify-between gap-2 mb-3">
        <h3 className="font-semibold">Bid comparison</h3>
        <button
          type="button"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#76551a]"
          disabled={busy}
          onClick={() => void check(true)}
        >
          <RefreshCw size={15} className={busy ? "animate-spin" : ""} />
          {busy ? "Checking…" : result ? "Refresh bids" : "Check bids"}
        </button>
      </div>
      <div className="grid gap-2 @[450px]:grid-cols-3">
        {(
          [
            [
              Wallet,
              "Budget minimum",
              money(Number(budget.split("–")[0])),
              "Buyer’s lower limit",
              "bg-amber-50 text-amber-900",
            ],
            [
              TrendingDown,
              "Lowest visible bid",
              result?.count ? money(result.amount) : "—",
              result?.count
                ? days(result.amountDays) + " delivery"
                : "Amount & delivery",
              "bg-emerald-50 text-emerald-900",
            ],
            [
              Timer,
              "Fastest delivery",
              result?.count ? days(result.days) : "—",
              result?.count ? money(result.daysAmount) : "Time & price",
              "bg-amber-50 text-amber-950",
            ],
          ] as const
        ).map(([Icon, label, value, hint, tint]) => (
          <div
            key={label}
            className={
              "rounded-xl p-3 flex justify-between items-center @[450px]:block " +
              tint
            }
          >
            <span className="flex items-center gap-1.5 text-[13px] font-medium">
              <Icon size={16} />
              {label}
            </span>
            <div className="text-right @[450px]:text-left">
              <strong className="block text-xl tracking-tight tabular-nums @[450px]:mt-2">
                {value}
              </strong>
              <span className="text-xs">{hint}</span>
            </div>
          </div>
        ))}
      </div>
      {result && result.median>0 && <p>Median of {result.count} visible offers · {money(result.median)} · {days(result.medianDays)} delivery</p>}
      <small role="status" className="mt-2 block text-stone-600">
        {error ||
          (!result
            ? busy
              ? "Checking visible offers…"
              : "Check bids to compare visible offers on Freelancer."
            : result.count
            ? "Based on " +
              result.count +
              " visible " +
              (result.count === 1 ? "bid" : "bids") +
              " · Up to 100 per check"
            : "No visible bids with price and delivery data.")}
      </small>
    </section>
  );
}

export function ProjectLink({ id, url }: { id: number; url?: string }) {
  const href = url && /^https:\/\/www\.freelancer\.com\/projects\/[a-z0-9_-]+\/[a-z0-9_-]+\/?$/i.test(url)
    ? url : "https://www.freelancer.com/projects/" + id;
  return (
    <a
      className="textLink"
      target="_blank"
      rel="noopener noreferrer"
      href={href}
    >
      Open on Freelancer ↗
    </a>
  );
}
export function CheckBid({
  id,
  compact = false,
  account,
}: {
  account: number;
  id: number;
  compact?: boolean;
}) {
  const router = useRouter();
  const [status, setStatus] = useState("");
  const [canRestore, allowRestore] = useState(false);
  const [busy, run] = useState(false);
  async function check(restore = false) {
    if (busy) return;
    if (restore && !window.confirm(
      "Have you checked the original project on Freelancer and confirmed you have no bid there? Amex will check once more and return this project to Drafts. Nothing will be submitted."
    )) return;
    run(true);
    allowRestore(false);
    setStatus("");
    try {
      const r = await request(restore
        ? { action: "restore", id, account, checkedOnFreelancer: true }
        : { action: "verify", id, account });
      setStatus(r.message);
      allowRestore(r.canRestore === true);
      if (r.found || r.restored) router.refresh();
    } catch (e) {
      setStatus(e instanceof Error ? e.message : "Check failed");
    } finally {
      run(false);
    }
  }
  return (
    <div className={compact ? "bidCheck" : "bidCheckRow"}>
      <button type="button" className="outlineBtn" disabled={busy} onClick={() => void check()}>
        {busy ? "Checking…" : "Check status"}
      </button>
      <small role="status" className="block">
        {status || (compact || busy ? "" : "Unconfirmed")}
        {canRestore && (
          <button type="button" className="block underline mt-1" onClick={() => void check(true)}>
            I checked Freelancer — return to drafts
          </button>
        )}
      </small>
    </div>
  );
}
