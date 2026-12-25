"use client";
import { useState } from "react";
import type { Buyer } from "@/lib/prospects/freelancer";
import { portfolioMatch } from "./compose";
const flag = (v?: boolean | null) => (v == null ? "Unknown" : v ? "Yes" : "No");
export default function PortfolioMatch({
  brief,
  buyer,
}: {
  brief: string;
  buyer?: Buyer;
}) {
  const [result, show] = useState<Awaited<ReturnType<typeof portfolioMatch>>>();
  const [busy, setBusy] = useState(false);
  return (
    <section className="briefBox">
      <h3>Client history</h3>
      <p>
        Payment verified · {flag(buyer?.payment)}　 Identity verified ·{" "}
        {flag(buyer?.identity)}　 Deposit made · {flag(buyer?.deposit)}
      </p>
      <p>
        Employer rating · {buyer?.rating ? buyer.rating + "/5" : "Unrated"}　
        Payment promptness ·{" "}
        {buyer?.promptness ? buyer.promptness + "/5" : "Unrated"}
      </p>
      <button
        className="outlineBtn mt-3"
        disabled={busy}
        onClick={async () => {
          setBusy(true);
          try {
            show(await portfolioMatch(brief));
          } catch {
            show(null);
          } finally {
            setBusy(false);
          }
        }}
      >
        {busy
          ? "Checking portfolio…"
          : process.env.NODE_ENV === "production"
          ? "Match portfolio"
          : "Match portfolio with AI"}
      </button>
      <div role="status">
        {result === null
          ? "Portfolio unavailable or busy. Try again."
          : result &&
            (result.items.length ? (
              <>
                <p>
                  {result.ranked ? "AI selection" : "Catalogue matches"} ·
                  Verified work
                </p>
                {result.items.map((item) => (
                  <div key={item.url}>
                    <a
                      className="textLink"
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {item.name} ↗
                    </a>{" "}
                    {item.stack}
                  </div>
                ))}
              </>
            ) : (
              "No verified work matched this brief."
            ))}
      </div>
    </section>
  );
}
