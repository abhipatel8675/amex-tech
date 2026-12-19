/* Fairpour core rules + solver. Works in browser (window.FP) and Node (module.exports). */
(function (root) {
  'use strict';
  const UNITS = 4; // units of each color

  function clone(t) { return t.map(x => x.slice()); }
  function top(t) { return t.length ? t[t.length - 1] : -1; }
  function runLen(t) { if (!t.length) return 0; const c = top(t); let n = 0; for (let i = t.length - 1; i >= 0 && t[i] === c; i--) n++; return n; }

  // Why a pour is (not) allowed. Returns {ok, amount, reason}
  function checkMove(tubes, caps, i, j) {
    if (!Number.isInteger(i) || !Number.isInteger(j) || !tubes[i] || !tubes[j]) return { ok: false, reason: 'bottle' };
    if (i === j) return { ok: false, reason: 'same' };
    const a = tubes[i], b = tubes[j];
    if (!a.length) return { ok: false, reason: 'empty' };
    if (b.length >= caps[j]) return { ok: false, reason: 'full' };
    if (b.length && top(b) !== top(a)) return { ok: false, reason: 'color' };
    const amount = Math.min(runLen(a), caps[j] - b.length);
    return { ok: true, amount };
  }
  function applyMove(tubes, caps, i, j) {
    const r = checkMove(tubes, caps, i, j); if (!r.ok) return null;
    const t = clone(tubes); for (let k = 0; k < r.amount; k++) t[j].push(t[i].pop());
    return t;
  }
  function isWin(tubes) {
    for (const t of tubes) {
      if (!t.length) continue;
      if (t.length !== UNITS) return false;
      for (const x of t) if (x !== t[0]) return false;
    }
    return true;
  }
  // canonical key: order of same-capacity tubes doesn't matter
  function key(tubes, caps) {
    const groups = {};
    tubes.forEach((t, i) => { (groups[caps[i]] = groups[caps[i]] || []).push(t.join(',')); });
    return Object.keys(groups).sort().map(c => c + ':' + groups[c].sort().join('|')).join('/');
  }
  function usefulMoves(tubes, caps) {
    const out = [];
    for (let i = 0; i < tubes.length; i++) {
      const a = tubes[i]; if (!a.length) continue;
      const solid = runLen(a) === a.length; // whole tube is one color
      for (let j = 0; j < tubes.length; j++) {
        if (i === j) continue;
        const r = checkMove(tubes, caps, i, j); if (!r.ok) continue;
        // pointless: pour a pure tube into an empty one of the SAME size (same canonical state).
        // (Pure vial -> empty big bottle is NOT pruned: it changes the state and can be part of a shortest solution.)
        if (solid && !tubes[j].length && caps[j] === caps[i] && runLen(a) <= caps[j]) continue;
        out.push([i, j]);
      }
    }
    return out;
  }
  // heuristic: number of color boundaries + misplaced bottoms
  function h(tubes) {
    let s = 0;
    for (const t of tubes) { for (let k = 1; k < t.length; k++) if (t[k] !== t[k - 1]) s++; }
    const bottoms = {}; for (const t of tubes) if (t.length) bottoms[t[0]] = (bottoms[t[0]] || 0) + 1;
    for (const c in bottoms) s += bottoms[c] - 1;
    return s;
  }
  // Binary min-heap on f, ties broken toward deeper nodes (reaches the goal sooner).
  function Heap() { this.a = []; }
  Heap.prototype.push = function (n) { const a = this.a; a.push(n); let i = a.length - 1; while (i) { const p = (i - 1) >> 1; if (less(a[p], a[i])) break; [a[p], a[i]] = [a[i], a[p]]; i = p; } };
  Heap.prototype.pop = function () { const a = this.a, top = a[0], last = a.pop(); if (a.length) { a[0] = last; let i = 0; for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < a.length && less(a[l], a[m])) m = l; if (r < a.length && less(a[r], a[m])) m = r; if (m === i) break; [a[m], a[i]] = [a[i], a[m]]; i = m; } } return top; };
  function less(x, y) { return x.f < y.f || (x.f === y.f && x.g > y.g); }

  /**
   * Solve.
   *  mode 'bfs' / 'astar' (default): A* with an admissible, consistent heuristic -> path is a SHORTEST solution
   *     (exact: true). h = colour boundaries inside bottles + (bottles per bottom colour - 1); one pour can
   *     lower it by at most 1. If the search space is exhausted with no win, the position is proven unsolvable.
   *  mode 'best': weighted best-first — fast, not always shortest (exact: false).
   * Returns {solved, path, nodes, exact, aborted?}
   */
  function solve(tubes, caps, opts) {
    opts = opts || {}; const maxNodes = opts.maxNodes || 200000; const mode = opts.mode || 'astar';
    if (isWin(tubes)) return { solved: true, path: [], nodes: 0, exact: true };
    const w = mode === 'best' ? 2 : 1, gw = mode === 'best' ? 0.5 : 1;
    const startKey = key(tubes, caps);
    const info = new Map(); info.set(startKey, { g: 0, parent: null, move: null });
    const heap = new Heap(); heap.push({ t: tubes, k: startKey, g: 0, f: h(tubes) * w });
    let nodes = 0;
    while (heap.a.length) {
      const n = heap.pop(); const ni = info.get(n.k); if (ni.g < n.g) continue; // stale entry
      if (isWin(n.t)) {
        const path = []; let k = n.k; while (info.get(k).parent !== null) { const e = info.get(k); path.push(e.move); k = e.parent; }
        return { solved: true, path: path.reverse(), nodes, exact: mode !== 'best' };
      }
      for (const [i, j] of usefulMoves(n.t, caps)) {
        const t = applyMove(n.t, caps, i, j); const k = key(t, caps); const g = n.g + 1;
        const old = info.get(k); if (old && old.g <= g) continue;
        info.set(k, { g, parent: n.k, move: [i, j] }); nodes++;
        if (nodes > maxNodes) return { solved: false, path: null, nodes, exact: false, aborted: true };
        heap.push({ t, k, g, f: g * gw + h(t) * w });
      }
    }
    return { solved: false, path: null, nodes, exact: true }; // whole space searched: unsolvable
  }
  const api = { UNITS, clone, top, runLen, checkMove, applyMove, isWin, key, usefulMoves, solve, h };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.FP = api;
})(typeof window !== 'undefined' ? window : globalThis);
