"use client";
import { useState } from "react";
import { portfolioMatch } from "./compose";
export function BidLinks({ brief, text }: { brief?: string; text: string }) {
  const [results, set] = useState<Awaited<ReturnType<typeof portfolioMatch>>>();
  const [busy, wait] = useState(false);
  const urls = Array.from(new Set(text.match(/^https:\/\/[^\s<>]+$/gm) ?? []));
  const extra = results?.items.filter((item) => !urls.includes(item.url));
  if (!text.trim()) return null;
  return (
    <div className="my-2 space-y-2 text-sm">
      <strong>
        {urls.length} {urls.length === 1 ? "link" : "links"} in proposal
      </strong>
      {urls.map((url) => (
        <a
          key={url}
          className="block break-all text-[#76551a] underline"
          target="_blank"
          rel="noopener noreferrer"
          href={url}
        >
          {url} ↗
        </a>
      ))}
      {brief && (
        <button
          type="button"
          className="outlineBtn"
          disabled={busy}
          onClick={async () => {
            wait(true);
            try {
              set(await portfolioMatch(brief));
            } catch {
              set(null);
            } finally {
              wait(false);
            }
          }}
        >
          {busy ? "Checking…" : "Check for more matching links"}
        </button>
      )}
      {results === null && <p>Could not check the portfolio. Try again.</p>}
      {extra && (
        <div role="status">
          {extra.length ? (
            <>
              <p>
                Other matching links outside this draft. Edit the proposal to
                include any you want within 1,500 characters.
              </p>
              {extra.map((item) => (
                <a
                  className="block break-all underline"
                  key={item.url}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {item.name} · {item.url} ↗
                </a>
              ))}
            </>
          ) : (
            <p>No additional verified links found.</p>
          )}
        </div>
      )}
    </div>
  );
}
