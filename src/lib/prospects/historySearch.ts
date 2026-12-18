// Only letters and numbers may enter a raw PostgREST expression.
export function historyFilters(query:string){
  const words=[...new Set(query.trim().toLowerCase().match(/[\p{L}\p{N}]+/gu)??[])];
  if(!words.length||words.length>8||query.length>100)throw Error("Enter one to eight words, up to 100 characters.");
  return words.map(word=>["author","author_url","url","title","body","draft","community","notes","buyer_email->>to","buyer_email->>subject"]
    .map(field=>field+".ilike.*"+word+"*").join(","));
}
