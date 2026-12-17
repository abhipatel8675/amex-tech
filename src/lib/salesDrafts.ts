// Templates are editing aids. Neither incoming text nor a draft authorizes sending.
export function dmStarter(request: string) {
  const choices = [
    [/shopify|ecommerce|e-commerce|online store/i, "I’d start by checking the path from a product page to checkout on mobile. Are you launching a store or improving an existing one?"],
    [/ios|android|mobile app|react native|flutter/i, "I’d map the first task a customer needs to complete before choosing the app stack. What should they be able to do in the first release?"],
    [/automation|workflow|crm|zapier/i, "I’d start with one repetitive step and define what happens if it fails. Which tools do you currently move data between?"],
    [/seo|google search|website|web design|landing page/i, "I’d start with the page customers land on and make the next step easy on a phone. Is the priority more calls, bookings or quote requests?"],
  ] as const;
  const idea = choices.find(([pattern]) => pattern.test(request))?.[1];
  return idea ? "Hi, I’m Abhi from Amex Technology. " + idea : "";
}

export function replyStarter(message?: string) {
  if (!message?.trim() || /stop|unsubscribe|remove|do not|don.t|not interested|no thanks|no thank you|out of office|automatic reply|wrong person|complaint|spam|opt.out|no longer/i.test(message)) return "";
  if (/\b(price|pricing|cost|quote|estimate|budget)\b/i.test(message))
    return "Thanks for asking about pricing. Could you share the main outcome you need and any must-have features? That will help me put together a useful estimate.";
  if (/\b(meet|call|schedule|available|availability)\b/i.test(message))
    return "Happy to talk. What time zone are you in, and which two times would work for a short call?";
  if (/\b(portfolio|case study|examples|sample)\b/i.test(message))
    return "I can share a relevant example. Which part would be most useful to see, the customer experience or the work behind it?";
  return "";
}
