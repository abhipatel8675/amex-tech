export function freelancerIntro(text: string) {
  const body = text.trim();
  if (!body || body.length > 1500) return "";
  if (/^(hi|hello|dear)\b/i.test(body)) return body;
  const proposal = "Hi, I’m Abhi Patel from Amex Technology.\n\n" + body;
  if (proposal.length <= 1500) return proposal;

  // Both generators rank examples first to last. Only drop complete trailing
  // examples from their portfolio block. Keep the proof URL and the byline.
  const parts = proposal.split("\n\n");
  const block = parts.at(-2);
  if (!block?.startsWith("Portfolio\n")) return "";
  const links = block.split("\n").slice(1);
  if (!links.every(link => /^https:\/\/\S+$/.test(link))) return "";
  while (links.length > 1) {
    links.pop();
    parts[parts.length - 2] = "Portfolio\n" + links.join("\n");
    const fitted = parts.join("\n\n");
    if (fitted.length <= 1500) return fitted;
  }
  return "";
}
