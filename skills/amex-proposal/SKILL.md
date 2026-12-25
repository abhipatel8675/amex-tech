---
name: amex-proposal
description: Prepare a Freelancer or Upwork draft using the Amex published portfolio and project-specific proposal rules.
---

# Amex proposal review

The hosted matcher and draft composer live in src/app/dashboard/dev/pipeline/skillCore.ts and hostedDraft.ts. The private production configuration comes from scripts/export_proposal_skill.py. It reads the same verified catalogue, scoring vocabulary, writing rules and signatures as the Mac. Keep the exported configuration outside source control and refresh it after changes to the Mac skill.

Use agency voice for Freelancer and Upwork and a personal WordPress email for job applications. Keep employer instructions, required attachments and screening answers under manual review. The model receives the brief and writing instructions only. Amex checks sample URLs and adds proof and signatures after generation.

1. Identify the requested platform, issue, deliverable and acceptance check. Respect closed listings and requests to omit links.
2. Match platform, stack and service tags first. Use description overlap only to rank relevant work. Leave examples out when there is no strong match.
3. Write a short technical approach in a single voice. Open with a concrete decision and its benefit to this client. Avoid predicting failure or inventing deliverables, experiments, quantities or results. Cover verification and ask one useful scope question. Keep rates in the bid field.
4. For a homepage brief, match the site purpose and conversion path. Preserve explicit platform requirements. Follow the Upwork and Freelancer proposal guidance. Add one specific proof sentence about the strongest verified match after the opening. Use scripts/portfolio-evidence.json for public case studies and project facts. Rank matching industries ahead of generic layouts. For Freelancer, include every distinct, relevant verified URL that fits the 1,500-character bid. Keep the strongest proof and its URL together. For Upwork, choose up to six relevant examples. Use one plain HTTPS address per line with no per-link commentary. Keep case studies distinct from live products. Never use internal documents, unverified research or private bid history. Never add a backslash or Markdown wrapper. Trim prose before dropping links. Check facts and links against the published portfolio. Never invent experience, credentials, deadlines or prior outcomes. Keep private client material out of the proposal.
5. Save as a draft. Require a fresh user review and confirmation for each submission. Check uncertain attempts before considering any retry.
