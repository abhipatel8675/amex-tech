"use client";
import { useState } from "react";
import { ShieldCheck, ArrowRight } from "lucide-react";
import { FreelancerConnection } from "../Bid";
import Link from "next/link";
import { compose } from "../compose";
import { base } from "../Nav";
export default function Settings({ balance }: { balance: number | null }) {
  const [preview, show] = useState("");
  const [busy, wait] = useState(false);
  async function sample(personal: boolean) {
    wait(true);
    show("");
    try {
      const result = await compose(
        personal
          ? "A WordPress WooCommerce checkout stops responding when a customer changes the shipping method on mobile. Diagnose and fix the issue on staging, then test the order flow."
          : "Build an AI receptionist for a dental clinic. Handle simultaneous incoming calls, check appointment availability, prevent duplicate bookings and route urgent calls to the front desk.",
        personal ? "individual" : "agency"
      );
      show(
        result || "Draft unavailable. Check AI Gateway access and try again."
      );
    } catch {
      show("Unable to prepare a sample. Try again.");
    } finally {
      wait(false);
    }
  }
  const [name, setName] = useState("");
  return (
    <main className="view narrow">
      <span className="eyebrow">Account settings</span>
      <h1>Connections</h1>
      <p className="sub">Manage the account used to submit your bids.</p>
      <FreelancerConnection name={name} setName={setName} />
      <aside className="note">
        <ShieldCheck size={20} />
        <p>
          Only this browser session can use the connection. On the hosted
          dashboard, sign in and reconnect Freelancer on each device. Drafts are
          shared through private storage. Each live bid requires your
          confirmation.
        </p>
      </aside>
      <Link className="action" href={base + "?view=projects"}>
        Browse projects <ArrowRight size={16} />
      </Link>
      {process.env.NODE_ENV === "production" && (
        <section className="mt-7 rounded-xl bg-white p-5 border border-stone-200">
          <h2>Amex Proposal</h2>
          <p className="sub">
            GPT-5 mini via Vercel AI Gateway
            {balance === null
              ? ""
              : " · $" + balance.toFixed(3) + " credits remaining"}
          </p>
          <p className="my-3">
            Try a sample brief. Each preview uses AI credits. Nothing is saved
            or sent to a client.
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              className="outlineBtn"
              disabled={busy}
              onClick={() => sample(false)}
            >
              Preview Freelancer proposal
            </button>
            <button
              className="outlineBtn"
              disabled={busy}
              onClick={() => sample(true)}
            >
              Preview WordPress email
            </button>
          </div>
          <p role="status" className="mt-3 whitespace-pre-wrap break-words">
            {busy ? "Preparing draft…" : preview}
          </p>
          <Link href={base + "/wordpress"} className="textLink mt-4">
            WordPress Jobs →
          </Link>
        </section>
      )}
    </main>
  );
}
