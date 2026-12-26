const pacific = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Los_Angeles", month: "short", day: "numeric",
  hour: "numeric", minute: "2-digit", timeZoneName: "short",
});

export function pacificTime(timestamp: number) {
  return pacific.format(timestamp);
}

export function projectTime(posted: number | undefined, now: number) {
  if (!posted || posted < 0 || !Number.isFinite(new Date(posted).getTime())) return null;
  const minutes = Math.floor((now - posted) / 60_000);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const age = minutes < 0 ? "" : minutes === 0 ? "just now" :
    minutes < 60 ? minutes + " min ago" :
    hours < 24 ? hours + " hr" + (minutes % 60 ? " " + minutes % 60 + " min" : "") + " ago" :
    days + (days === 1 ? " day ago" : " days ago");
  return {
    iso: new Date(posted).toISOString(),
    label: "Posted " + (age ? age + " · " : "") + pacificTime(posted),
  };
}
