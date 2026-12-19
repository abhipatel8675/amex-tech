export const mailbox="contact@amextechnology.com";
export type Voice="individual"|"company";
export const senderName=(mode:Voice)=>mode==="individual"?"Abhi Patel":"Amex Technology";

export function invitation(text:string){
  if (/\b(no (?:direct |unsolicited )?e-?mails?|do not send|don[’\x27]t send|no longer accepting|no pitches|do not (?:contact|e-?mail)|don['’]t (?:contact|e-?mail)|(?:dm|portal|website|form|apply online) only|position filled|applications closed|unsubscribe)\b/i.test(text)) return;
  // Older imports joined adjacent paragraphs, including an email followed by a URL.
  text=text.replace(/\.(?=https?:\/\/)/gi,". ");
  const addresses=Array.from(new Set(Array.from(text.matchAll(/(?<![a-z0-9._%+-])[a-z0-9][a-z0-9._%+-]{0,63}@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}(?![a-z0-9_-])/gi),m=>m[0].toLowerCase())));
  if(addresses.length!==1)return;
  const address=addresses[0];
  if(/\.https?$/i.test(address)||address.length>254||address.includes("..")||address.includes(".@")||/^(?:no-?reply|privacy|abuse|support|security)@|@(?:example\.(?:org|com|net)|amextechnology\.com|.*craigslist\.org)$/i.test(address))return;
  const start=text.toLowerCase().indexOf(address);
  const prefix=text.slice(Math.max(0,start-130),start);
  if(!/\b(?:e-?mail(?: me| us| to| at)?|contact(?: me| us)?|reach (?:me|us|out)|apply|send|submit|forward|write to|please mail|applications? (?:at|to)|resum[eé] to)\b[^!?;\n]{0,95}\s*$/i.test(prefix.trimEnd())||/\b(?:privacy|complaints?|report abuse|technical support|press inquiries|accommodations?|questions only)\b/i.test(prefix))return;
  return address;
}
export function voiceFor(text:string,audience?:string):Voice|undefined{
  if(/\b(no agencies|individuals? only|freelancers? only|principals only|no companies|no teams)\b/i.test(text))return "individual";
  if(/\b(agencies only|no freelancers|companies only)\b/i.test(text))return "company";
  if(audience==="Individual")return "individual";
  if(audience==="Agency")return "company";
  return undefined;
}
export function emailBody(draft:string,mode:Voice){
  const complete=draft.trim();
  if(/^Hi,\n\nI’m Abhi Patel/.test(complete)&&complete.endsWith("Best,\nAbhi Patel")&&
    (mode==="company"?complete.startsWith("Hi,\n\nI’m Abhi Patel from Amex Technology."):!/\b(we|our|amex\s*technology|my team)\b/i.test(complete)))return complete;
  const clean=complete.replace(/\n\nBest,\nAbhi Patel$/,"").replace(/^hi[,!]?\s*/i,"")
    .replace(/^I(?:[’']m| am) (?:with|(?:Abhi Patel )?from) Amex Technology[.,]?\s*/i,"")
    .replace(/^I[’']m Abhi Patel[.,]?\s*/i,"")
    .replace(/\n+(?:Abhi Patel|Amex Technology)$/i,"").trim();
  if (!clean) return "";
  if(mode==="individual"){
    // Leave the company's case history out of a personal application.
    const idea=clean.split(/\n\n/).filter(block=>!/amextechnology\.com\/portfolio/i.test(block)).join("\n\n");
    const personal=idea.split(/(?<=[.!?])\s+/).filter(line=>!/\b(we|our|amex\s*technology|this project|my team)\b| — /i.test(line)).join(" ").trim();
    return personal?"Hi,\n\nI’m Abhi Patel. "+personal+"\n\nAbhi Patel":"";
  }
  return "Hi,\n\nI’m Abhi Patel from Amex Technology. "+clean+"\n\nAbhi Patel";
}
export function validMessage(subject:string,body:string,mode:Voice){
  return typeof subject==="string" && typeof body==="string" && subject.trim().length>0 && subject.length<=140 &&
    !/[\r\n\0]/.test(subject) && body.trim().length>10 && body.length<=2000 && !body.includes("\0") &&
    (mode==="company" || (mode==="individual" && !/amex\s*technology/i.test(subject+" "+body)));
}
export function definiteFailure(error:unknown){
  const e=error as {code?:string;responseCode?:number;command?:string};
  return !!e && (["EAUTH","EDNS","ECONNECTION","EENVELOPE"].includes(e.code??"") ||
    (typeof e.responseCode==="number" && e.responseCode>=400 && e.responseCode<600));
}
