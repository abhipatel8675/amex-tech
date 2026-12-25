"use client";
import { useState } from "react";
import { ShieldCheck, ArrowRight } from "lucide-react";
import { FreelancerConnection } from "../Bid";
import Link from "next/link";
import { base } from "../Nav";
export default function Settings() {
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
    </main>
  );
}
