export const FEED_PAGE_SIZE=150;
export function feedPage(value:unknown){
 const n=Number(value);
 const page=Number.isFinite(n)?Math.max(0,Math.min(10000,Math.trunc(n))):0;
 return {page,from:page*FEED_PAGE_SIZE,to:(page+1)*FEED_PAGE_SIZE-1};
}
