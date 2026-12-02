// node verify-wowii40-finite.mjs             -- the 8 x 8 reduction
// node verify-wowii40-finite.mjs near        -- the 6 x 6 tight bipartite predecessor
// node verify-wowii40-finite.mjs cubic       -- cycles in cubic components of orders 10,12,14
import assert from 'node:assert/strict';
import {hamiltonPath} from './wowii40-path.mjs';

function bitCounts(width) {
  const counts = new Uint8Array(2 ** width);
  for (let i = 1; i < counts.length; i++) counts[i] = counts[i >> 1] + (i & 1);
  return counts;
}

function incidenceForest(sets, width) {
  const parent = Array.from({length: width}, (_, i) => i);
  function root(v) {
    while (v !== parent[v]) v = parent[v];
    return v;
  }
  for (const mask of sets) {
    let base = -1;
    for (let j = 0; j < width; j++) {
      if (!(mask & (1 << j))) continue;
      const r = root(j);
      if (base < 0) base = r;
      else if (r === base) return false;
      else parent[r] = base;
    }
  }
  return true;
}

function someForest(sets, q, width) {
  const chosen = [];
  function search(i) {
    if (chosen.length === q) return incidenceForest(chosen, width);
    for (let j = i; j <= sets.length - (q - chosen.length); j++) {
      chosen.push(sets[j]);
      if (search(j + 1)) return true;
      chosen.pop();
    }
    return false;
  }
  return search(0);
}

function threeRowsHaveCycle(a, b, c, counts) {
  const ab = a & b, bc = b & c, ca = c & a;
  if (counts[ab] >= 2 || counts[bc] >= 2 || counts[ca] >= 2) return true;
  return Boolean(ab && bc && ca && ab !== bc && bc !== ca && ab !== ca);
}

function graphFromRows(rows, width) {
  const graph = Array.from({length: rows.length + width}, () => []);
  for (let i = 0; i < rows.length; i++) {
    for (let j = 0; j < width; j++) if (rows[i] & (1 << j)) {
      graph[i].push(rows.length + j);
      graph[rows.length + j].push(i);
    }
  }
  return graph;
}

function connected(graph) {
  const reached = new Set([0]);
  for (const v of reached) for (const w of graph[v]) reached.add(w);
  return reached.size === graph.length;
}

function hasCover(graph, k) {
  // Join k-1 universal vertices to the graph. Deleting them from a Hamilton
  // path gives at most k paths. In reverse they concatenate a cover of size k.
  const augmented = graph.map(ns => [...ns]);
  for (let i = 1; i < k; i++) {
    const u = augmented.length;
    augmented.push([]);
    for (let v = 0; v < u; v++) {
      augmented[u].push(v);
      augmented[v].push(u);
    }
  }
  const path = hamiltonPath(augmented);
  if (!path) return false;
  assert.equal(path.length, augmented.length);
  assert.equal(new Set(path).size, augmented.length);
  for (let i = 1; i < path.length; i++) assert(augmented[path[i-1]].includes(path[i]));
  return true;
}

function degreeSequences(n, maxDegree) {
  const sequences = [];
  function append(remaining, bound, sequence) {
    if (!remaining) {
      if (sequence[0] >= 4) sequences.push(sequence);
      return;
    }
    for (let d = bound; d >= 2; d--) append(remaining-1, d, [...sequence, d]);
  }
  append(n, maxDegree, []);
  return sequences;
}

function saturatedLayer(a, b, tauLower, ell) {
  assert.equal(a - tauLower + 1, 3);
  const cap = Math.floor((ell + 2) / 2);
  const counts = bitCounts(b);
  const qCol = b - tauLower + 1;
  const rowDegrees = degreeSequences(a, cap-2);
  const colDegrees = degreeSequences(b, cap-2);
  const bySize = Array.from({length: b+1}, () => []);
  for (let m = 0; m < counts.length; m++) bySize[counts[m]].push(m);
  const summary = {a, b, sequences:0, nodes:0, leaves:0, twoSided:0, connected:0, unresolved:0};
  const sum = seq => seq.reduce((u,v) => u+v, 0);
  for (let ri = 0; ri < rowDegrees.length; ri++) {
    for (let ci = a === b ? ri : 0; ci < colDegrees.length; ci++) {
      const rd = rowDegrees[ri], cd = colDegrees[ci];
      if (sum(rd) !== sum(cd)) continue;
      const forced = rd.map(d => cd.reduce((m,v,j) => v+d > cap ? m | (1<<j) : m, 0));
      if (forced.some((m,i) => counts[m] > rd[i])) continue;
      if (cd.some((v,j) => forced.filter(m => m & (1<<j)).length > v)) continue;
      summary.sequences++;
      const rows = [], cols = Array(b).fill(0), used = Array(b).fill(0);
      function visit(i) {
        summary.nodes++;
        if (i === a) {
          summary.leaves++;
          if (qCol === 3) {
            for (let x=0; x<b; x++) for (let y=0; y<x; y++) for (let z=0; z<y; z++) {
              if (!threeRowsHaveCycle(cols[x], cols[y], cols[z], counts)) return;
            }
          } else if (someForest(cols, qCol, a)) return;
          summary.twoSided++;
          const graph = graphFromRows(rows, b);
          if (!connected(graph)) return;
          summary.connected++;
          // A Hamilton path gives the shortest witness and is often quicker.
          if (hasCover(graph, 1) || hasCover(graph, a+b-ell-1)) return;
          summary.unresolved++;
          if (summary.unresolved === 1) console.log('First unresolved row masks:', rows.slice());
          return;
        }
        let must = forced[i], can = counts.length-1;
        for (let j = 0; j < b; j++) {
          if (used[j] === cd[j]) can &= ~(1 << j);
          if (cd[j]-used[j] === a-i) must |= 1 << j;
        }
        nextMask: for (const m of bySize[rd[i]]) {
          if ((m & must) !== must || (m & can) !== m) continue;
          if (i && rd[i] === rd[i-1] && m > rows[i-1]) continue;
          for (let j = 1; j < b; j++) {
            if (cd[j] === cd[j-1] && cols[j] === cols[j-1] &&
                (m & (1 << (j-1))) && !(m & (1 << j))) continue nextMask;
          }
          for (let x = 0; x < i; x++) for (let y = 0; y < x; y++) {
            if (!threeRowsHaveCycle(rows[x], rows[y], m, counts)) continue nextMask;
          }
          rows.push(m);
          for (let j=0; j<b; j++) if (m & (1<<j)) { used[j]++; cols[j] += 1<<i; }
          visit(i+1);
          for (let j=0; j<b; j++) if (m & (1<<j)) { used[j]--; cols[j] -= 1<<i; }
          rows.pop();
        }
      }
      visit(0);
    }
  }
  console.log(summary);
  return summary;
}

function checkPredecessors(a, b, targetF) {
  const rowQ = targetF+1-b, colQ = targetF+1-a;
  const targetP = 2*targetF-a-b-1;
  const counts = bitCounts(b);
  const rows = [], cols = Array(b).fill(0);
  const stats = {a,b,nodes:0,leaves:0,connected:0,unresolved:0};
  function visit(i, bound) {
    stats.nodes++;
    if (i === a) {
      stats.leaves++;
      if (cols.includes(0) || someForest(cols, colQ, a)) return;
      const graph = graphFromRows(rows, b);
      if (!connected(graph)) return;
      stats.connected++;
      if (hasCover(graph, targetP-1)) return;
      const allRows = (1<<a)-1;
      for (let mask=0; mask < 1<<(a+b); mask++) {
        const rm = mask & allRows, cm = mask >> a;
        if (counts[rm] + counts[cm] !== targetF+1) continue;
        const selected = rows.filter((_,j) => rm & (1<<j)).map(m => m & cm);
        if (incidenceForest(selected,b)) return;
      }
      stats.unresolved++;
      return;
    }
    nextMask: for (let m=bound; m>0; m--) {
      for (let j=1; j<b; j++) {
        if (cols[j]===cols[j-1] && (m & (1<<(j-1))) && !(m & (1<<j))) continue nextMask;
      }
      if (i+1 >= rowQ && someForest([...rows,m], rowQ, b)) continue;
      rows.push(m);
      for (let j=0; j<b; j++) if (m & (1<<j)) cols[j] += 1<<i;
      visit(i+1,m);
      for (let j=0; j<b; j++) if (m & (1<<j)) cols[j] -= 1<<i;
      rows.pop();
    }
  }
  visit(0, (1<<b)-1);
  console.log(stats);
  assert.equal(stats.unresolved,0);
}

function smallCubicCycles(size) {
  const counts = bitCounts(size);
  const choices = [];
  for (let m = 0; m < counts.length; m++) if (counts[m] === 3) choices.push(m);
  const prefixes = Array(size).fill(0);
  const rows = [];
  let connectedMatrices = 0;
  function checkCycle(graph) {
    const visited = new Set([0]), route = [0];
    function extend(v) {
      if (route.length === graph.length) return graph[v].includes(0);
      for (const w of graph[v]) {
        if (visited.has(w)) continue;
        visited.add(w);
        route.push(w);
        if (extend(w)) return true;
        route.pop();
        visited.delete(w);
      }
      return false;
    }
    assert(extend(0), 'Missing Hamiltonian cycle for row masks ' + rows);
    assert.equal(new Set(route).size, graph.length);
    route.forEach((v,i) => assert(graph[v].includes(route[(i+1) % route.length])));
  }
  function visit(bound) {
    const remaining = size - rows.length;
    if (prefixes.some(p => counts[p] > 3 || counts[p] + remaining < 3)) return;
    if (!remaining) {
      const graph = graphFromRows(rows, size);
      if (connected(graph)) { connectedMatrices++; checkCycle(graph); }
      return;
    }
    nextRow: for (const m of choices) {
      if (m > bound) continue;
      for (let j=1; j<size; j++) {
        if (prefixes[j] === prefixes[j-1] && (m & (1<<(j-1))) && !(m & (1<<j))) continue nextRow;
      }
      const bit = 1 << rows.length;
      rows.push(m);
      for (let j=0; j<size; j++) if (m & (1<<j)) prefixes[j] += bit;
      visit(m);
      for (let j=0; j<size; j++) if (m & (1<<j)) prefixes[j] -= bit;
      rows.pop();
    }
  }
  visit(counts.length-1);
  assert(connectedMatrices > 0);
  console.log({size, connectedMatrices});
}

switch (process.argv[2] ?? 'six') {
  case 'six': {
    const s = saturatedLayer(8,8,6,12);
    assert.deepEqual([s.sequences,s.leaves,s.twoSided,s.connected,s.unresolved], [162,10,9,2,0]);
    break;
  }
  case 'near':
    checkPredecessors(6,6,8);
    break;
  case 'cubic':
    for (const size of [5,6,7]) smallCubicCycles(size);
    break;
  default:
    throw Error('Expected six, near or cubic');
}
