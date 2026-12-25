// Require a buyer's own request on social feeds. An FAQ or generic mention is not intent.
export function projectFit(text: string, source: string) {
  if (
    source === "Freelancer projects" &&
    /\b(commission[- ]based|sales (partner|closer|hunters?|agent)|vendedores|por comisi[oó]n|training course|generate .{0,30} leads|copy website text|data entry|scraping|lead generation specialist|cold caller|appointment setter|test project)\b/i.test(
      text.slice(0, 115)
    )
  )
    return false;

  if (
    /\b(full[- ]time|unpaid|volunteer|no agencies|not hiring|position filled|for hire|i offer|my services|independent (web )?(developer|freelancer)|individual rather than|freelancers only|no teams|staff augmentation)\b/i.test(
      text
    )
  )
    return false;
  if (source === "Bluesky")
    return (
      /\b(?:i|we|our (?:team|company))\s*(?:['’]m|['’]re|am|are)?\s*(?:need|looking for|seeking|hiring)\b|\b(?:can anyone recommend|does anyone know (?:a|an))\b/i.test(
        text
      ) &&
      !/\b(?:dm me|my portfolio|my rates|free consultation|book a call|i can help)\b/i.test(
        text
      )
    );
  if (
    [
      "Jobicy",
      "Himalayas",
      "Hacker News",
      "Remotive",
      "We Work Remotely",
      "Remote OK",
    ].includes(source)
  )
    return /\b(freelance|project.based|fixed.price|consultancy|agency partner|request for proposal|contractor for)\b/i.test(
      text
    );
  return true;
}
