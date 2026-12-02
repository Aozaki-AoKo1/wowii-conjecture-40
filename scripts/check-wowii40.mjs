// Run with Node.js: node check-wowii40.mjs
// igraph's zero-based vertex labels for the 34-vertex Thomassen graph.
// https://github.com/igraph/igraph/blob/main/src/constructors/famous.c
import assert from 'node:assert/strict';
import {hamiltonPath} from './wowii40-path.mjs';

const thomassenEdges = [
  [0,2],[0,3],[1,3],[1,4],[2,4],[5,7],[5,8],[6,8],[6,9],[7,9],
  [10,12],[10,13],[11,13],[11,14],[12,14],[15,17],[15,18],[16,18],[16,19],[17,19],
  [9,19],[4,14],[24,25],[25,26],[20,26],[20,21],[21,22],[22,23],[23,27],[27,28],
  [28,29],[29,30],[30,31],[31,32],[32,33],[24,33],[5,24],[6,25],[7,26],[8,20],
  [0,20],[1,21],[2,22],[3,23],[10,27],[11,28],[12,29],[13,30],[15,30],[16,31],
  [17,32],[18,33]
];

function adjacency(n, edges) {
  const graph = Array.from({length: n}, () => []);
  for (const [a, b] of edges) {
    assert(a !== b && !graph[a].includes(b));
    graph[a].push(b);
    graph[b].push(a);
  }
  return graph;
}

// Number masks avoid the 32-bit limitation of JavaScript's bitwise operators.
// All integers used here are exactly representable because n <= 34.
const has = (mask, v) => Math.floor(mask / 2 ** v) % 2 === 1;

function findCycle(graph, mask, oddOnly) {
  const depth = Array(graph.length).fill(-1);
  const parent = Array(graph.length).fill(-1);
  for (let root = 0; root < graph.length; root++) {
    if (!has(mask, root) || depth[root] !== -1) continue;
    depth[root] = 0;
    const queue = [root];
    for (let i = 0; i < queue.length; i++) {
      const u = queue[i];
      for (const v of graph[u]) {
        if (!has(mask, v) || parent[u] === v || parent[v] === u) continue;
        if (depth[v] === -1) {
          parent[v] = u;
          depth[v] = depth[u] + 1;
          queue.push(v);
          continue;
        }
        if (oddOnly && depth[u] % 2 !== depth[v] % 2) continue;
        let a = u, b = v;
        const left = [], right = [];
        while (a !== b) {
          if (depth[a] >= depth[b]) {
            left.push(a);
            a = parent[a];
          } else {
            right.push(b);
            b = parent[b];
          }
        }
        return [...left, a, ...right.reverse()];
      }
    }
  }
  return null;
}

function minimumTransversal(graph, oddOnly) {
  const full = 2 ** graph.length - 1;
  const failed = new Map();
  function search(mask, budget) {
    const cycle = findCycle(graph, mask, oddOnly);
    if (!cycle) return [];
    if ((failed.get(mask) ?? -1) >= budget) return null;
    // Vertex-disjoint cycles give a certified lower bound.
    let rest = mask, count = 0, packedCycle = cycle;
    while (packedCycle) {
      if (++count > budget) {
        failed.set(mask, budget);
        return null;
      }
      for (const v of packedCycle) rest -= 2 ** v;
      packedCycle = findCycle(graph, rest, oddOnly);
    }
    const degree = v => graph[v].filter(w => has(mask, w)).length;
    for (const v of cycle.sort((a,b) => degree(b) - degree(a))) {
      const solution = search(mask - 2 ** v, budget - 1);
      if (solution !== null) return [v, ...solution];
    }
    failed.set(mask, budget);
    return null;
  }
  for (let k = 0; k <= graph.length; k++) {
    const solution = search(full, k);
    if (solution !== null) {
      assert.equal(solution.length, k);
      assert.equal(findCycle(graph, full - solution.reduce((s,v) => s + 2 ** v, 0), oddOnly), null);
      return solution;
    }
  }
}

function validPath(graph, path) {
  assert.equal(path.length, graph.length);
  assert.equal(new Set(path).size, graph.length);
  for (let i = 1; i < path.length; i++) assert(graph[path[i-1]].includes(path[i]));
}

const biplaneEdges = [];
for (let x = 0; x < 7; x++) {
  for (const shift of [2,4,5,6]) biplaneEdges.push([x, 7 + (x + shift) % 7]);
}
const biplane = adjacency(14, biplaneEdges);
const forestCounts = Array(15).fill(0);
for (let mask = 0; mask < 2 ** 14; mask++) {
  if (findCycle(biplane, mask, false)) continue;
  let size = 0;
  for (let v = 0; v < 14; v++) size += Number(has(mask, v));
  forestCounts[size]++;
}
assert.equal(forestCounts[8], 266);
assert(forestCounts.slice(9).every(count => count === 0));
console.log('Co-Heawood induced-forest counts by size:', forestCounts);

const graph = adjacency(34, thomassenEdges);
assert.equal(hamiltonPath(graph), null);
const feedback = minimumTransversal(graph, false);
const odd = minimumTransversal(graph, true);
assert.equal(feedback.length, 9);
assert.equal(odd.length, 8);
let traced = 0;
for (let x = 0; x < graph.length; x++) {
  for (let y = x + 1; y < graph.length; y++) {
    if (graph[x].includes(y)) continue;
    graph[x].push(y);
    graph[y].push(x);
    const path = hamiltonPath(graph);
    assert(path);
    validPath(graph, path);
    assert(Math.abs(path.indexOf(x) - path.indexOf(y)) === 1);
    // Cutting this edge gives two paths covering the original graph.
    traced++;
    graph[x].pop();
    graph[y].pop();
  }
}
assert.equal(traced, 509);
console.log('Thomassen:', {feedback, odd, f: 25, b: 26, p: 2, slack: 21, traced});
