export function hamiltonPath(graph) {
  const n = graph.length;
  const used = new Uint8Array(n), path = [];
  const openDegree = v => graph[v].reduce((d,w) => d + (used[w] ? 0 : 1), 0);
  function extend(v) {
    if (path.length === n) return true;
    const next = graph[v].filter(w => !used[w]);
    if (!next.length) return false;
    let leaves = 0;
    for (let w = 0; w < n; w++) {
      if (used[w]) continue;
      const degree = openDegree(w) + Number(graph[w].includes(v));
      if (degree === 0 || (degree === 1 && ++leaves > 1)) return false;
    }
    next.sort((a,b) => openDegree(a) - openDegree(b) || a - b);
    for (const w of next) {
      used[w] = 1;
      path.push(w);
      if (extend(w)) return true;
      path.pop();
      used[w] = 0;
    }
    return false;
  }
  for (let start = 0; start < n; start++) {
    path.push(start);
    used[start] = 1;
    if (extend(start)) return [...path];
    path.pop();
    used[start] = 0;
  }
  return null;
}
