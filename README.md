# Induced forests and path covers in bounded-degree graphs

**Written on the Wall II · Graffiti.pc Conjecture 40 · v1.0.0**  
**Mio · Yu Zhang · GPT-6.2Astra (AI) · Gemini Neon (AI)**  
Correspondence: [GitHub Issues](https://github.com/Aozaki-AoKo1/wowii-conjecture-40/issues)  
[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.24768385.svg)](https://doi.org/10.5281/zenodo.24768385)  
**Archive DOI:** [`10.5281/zenodo.24768385`](https://doi.org/10.5281/zenodo.24768385) (`v1.0.1`, archival release of `v1.0.0` manuscript) · **Concept DOI (all versions):** [`10.5281/zenodo.24768384`](https://doi.org/10.5281/zenodo.24768384)

For a finite simple connected graph on at least two vertices, let $f$ be the maximum number of vertices in an induced forest, $b$ the corresponding maximum for an induced bipartite subgraph, and $p$ the minimum number of vertex-disjoint paths covering all vertices. A path may consist of one vertex. Conjecture 40 asks whether $2f\ge b+p+1$ always holds. It remains open for unrestricted graphs, including unrestricted bipartite graphs. The official catalogue still lists it as open as of 2 December 2026. [Original problem, p. 23](https://www.uhd.edu/academics/sciences/mathematics-statistics/wowii/files/wowiiaii.pdf#page=23) · [Formal Conjectures statement](https://github.com/google-deepmind/formal-conjectures/blob/main/FormalConjectures/WrittenOnTheWallII/GraphConjecture40.lean)

**Main results.** The conjecture holds for all connected graphs of maximum degree at most three, including those containing odd cycles. Every connected bipartite graph of maximum degree at most four satisfies the conjecture, with the stronger conclusion $2f\ge n+p+2$ whenever $p\ge2$. [English paper (PDF)](paper/main.pdf) · [LaTeX source](paper/main.tex) · [中文完整证明](docs/proof-zh.html)

## Theorems and proof inputs

Write $n=|V(G)|$, $\tau=n-f$, $\ell=n-p$ and $\rho=2f-b-p$. Thus the conjecture asserts $\rho\ge1$. For bipartite graphs $b=n$. A 2-matching is an edge set of maximum degree two, measured by its number of edges. A spanning 2-factor has degree two at every vertex.

| Paper | Class or hypothesis | Conclusion |
|---|---|---|
| 2.1–2.3 | General connected graphs | The traceable case holds. A vertex-minimal counterexample is 2-connected and has no two-edge cut with connected shores each containing an edge. Classes satisfying the bound in all connected induced subgraphs are closed under gluing via at most two cross edges with pairwise distinct endpoints. |
| 2.2 | $\Delta\le3$, including nonbipartite graphs | $\rho\ge1$. |
| 3.4 | Bipartite, $\Delta\le4$ | $\rho\ge1$ at all orders. |
| 4.3, 4.4 | Bipartite, $\Delta\le4$, $p\ge2$ | $\rho\ge2$ at all orders, whether a spanning 2-factor exists or not. |
| 4.1–4.5 | Bipartite, $\Delta\le4$, **without** a spanning 2-factor | $\rho\ge2$ even at $p=1$ except for the single edge $K_2$. In particular $\ell\ge52$ or $m\ge3$ suffices, where $m$ is the size of the matching in the chosen minimum cut of Lemma 3.1. |
| 4.5 | Nonbipartite, with a maximum induced bipartite subgraph $H$ of maximum degree at most four whose omitted vertices form a spanning path in their induced graph | $\rho\ge1$. Includes deletion of one vertex, even if $H$ is disconnected. |
| 5.1 | Bipartite, for any bound $\Delta\ge3$ on maximum degree; some **maximum** 2-matching has all its cycle components of length at least $1+\Delta(\Delta-1)/2$ | $\rho\ge1$. |
| 5.2 | Bipartite, $\Delta\le5$, girth at least eight (equivalently no 4- or 6-cycles) | $\rho\ge1$. |
| 5.3 | Bipartite, one colour class has all degrees at most three | $\rho\ge1$, without a degree bound on the other class. If the restricted degrees are at most two and $p\ge2$, then $\rho\ge2$. |
| 6.2 | Bipartite, $\tau\le8$ **or** $\ell\le17$ | $\rho\ge1$. |
| 7.1 | 4-regular bipartite | $p\le2n/15$; an additive degree-deficit bound covers irregular graphs. |
| 7.2, 7.3 | 5-regular bipartite | $\rho\ge1$ when $20\nmid n$ or $n=20$, and also when every vertex of some colour class lies on at most eight distinct 4-cycles. |
| 6.3 | General graphs, $\tau\le5$ | $\rho\ge1$, using the published exhaustive check through order eleven. |

**Self-contained combinatorial proofs (independent of Yu's bound and enumeration).** The results in §§2–5 and Theorem 6.2 are pure combinatorial proofs. The subcubic bound uses Alon–Mubayi–Thomas (Theorem 1.5) and Edmonds's perfect matching polytope. The degree-four argument uses matching, integral flow, and directed path partition. Its strengthened form also invokes Tutte–Berge, the Schweser–Stiebitz forest partition, Király's square-free min–max theorem, and Kostochka–Lavrov–Luo–Zirlin's small-side super-cyclic theorem. Full bibliographic details and exact theorem statements appear in the paper. [Alon–Mubayi–Thomas](https://doi.org/10.1002/jgt.1028) · [Edmonds](https://doi.org/10.6028/jres.069B.013) · [Schweser–Stiebitz](https://doi.org/10.1002/jgt.22575) · [Király, Corollaries 3–5](https://egres.elte.hu/qp/egresqp-09-04.pdf#page=4) · [Super-cyclic theorem](https://doi.org/10.37236/9683)

**Regular graphs.** Proposition 7.1 and the five-regular argument use the precise $N/10$ upper bound in Gexin Yu's publicly accessible Theorem 1.1 for 2-connected cubic components of order $N\ge10$. Lemma 7.2 uses Takazawa's Theorem 18; Theorem 7.3 also uses Schweser–Stiebitz, the Moon–Moser traceability criterion at order twenty, and the unique eleven-point biplane in an exceptional case. [Yu, Theorem 1.1, p. 2](https://arxiv.org/pdf/1806.07014#page=2) · [Takazawa, Theorem 18](https://doi.org/10.4230/LIPIcs.MFCS.2016.87) · [Schweser–Stiebitz](https://doi.org/10.1002/jgt.22575) · [Moon–Moser](https://doi.org/10.1007/BF02759704) · [Blokhuis–Brouwer](https://doi.org/10.1007/s10623-011-9570-5)

**External computation.** Proposition 6.3 uses Chris Ozols's archived exhaustive verification of connected graphs on at most eleven vertices. The three scripts in this release check smaller specified families and examples. The full Ozols census was not rerun for this release. [Published census](https://doi.org/10.5281/zenodo.21778700)

## Equality cases and prior public work

In degree four, the preliminary no-2-factor estimate confines equality to $\ell\le51$. The subsequent positive-cut and square-free arguments in §4 eliminate all these candidates at $p\ge2$. For $p=1$, equality in the original bound forces $K_2$ or a graph with a Hamilton cycle; the latter has a spanning 2-factor.

For a possible 5-regular bipartite counterexample, the remaining parameters are **$n=20t,\ p=2t,\ f=11t,\ t\ge2$**. Each colour class must contain a vertex on at least nine distinct squares. In every spanning cubic factor whose components have order at least ten, each component has order divisible by ten and attains Yu's bound. No two order-ten components can be adjacent, so each such factor has at least one component of order at least twenty. Splicing across complementary edges would additionally require suitable endpoints in optimal path covers. This is still open.

- **Chris Ozols** gives the deficiency formulation, a bipartite reduction with open lemmas, and exhaustive verification through $n=11$. His repository also records counterexamples to a proposed lifting step; Corollary 4.5 establishes lifting under the bounded-degree hypothesis $\Delta(H)\le4$. [Public repository](https://github.com/cozuya/wowii-conjecture-40) · [Archived work](https://doi.org/10.5281/zenodo.21778700)
- **HuiyiCharlotte** formalizes in Lean 4 the general bipartite 2-matching relaxation together with special cases including $\tau\le3$, bounded feedback-set splits, and a split-dependent girth condition. Our results cover complementary bounded-degree, larger-$\tau$, and nonbipartite families via combinatorial proofs. [Versioned Lean project](https://github.com/huiyicharlotte/wowii-conjecture40-lean4/tree/v1.0.0)

## Reproduction

From the repository root, run the following with Node.js. Version 24.21.0 was used for this release. The scripts use built-in modules and local relative imports.

```sh
node scripts/check-wowii40.mjs
node scripts/verify-wowii40-finite.mjs six
node scripts/verify-wowii40-finite.mjs near
node scripts/verify-wowii40-finite.mjs cubic
node scripts/wowii40-path.mjs
```

| Run | Observed result |
|---|---|
| `check`, co-Heawood | Enumerated 16,384 subsets. Exactly 266 induced forests have order eight, and none has larger order. |
| `check`, Thomassen | $n=34,\ f=25,\ b=26,\ p=2$; slack $2f-b-p-1=21$. All 509 single-nonedge additions have a checked spanning path. |
| `six` (also the default) | Filtered $8\times8$ matrices, 162 degree-sequence pairs, 285,396 search nodes, two connected survivors, zero unresolved. |
| `near` | Filtered $6\times6$ matrices, 534,270 connected survivors, zero unresolved. |
| `cubic` | At part sizes 5, 6 and 7, respectively 5, 24 and 159 connected matrices passed their Hamilton-cycle checks. These are counts in the program's search order. |
| `wowii40-path.mjs` | The shared module exports `hamiltonPath`. Direct execution exits silently. An import test on $P_4$ returns a spanning path and on $K_{1,3}$ returns `null`. |

To rebuild the paper, compile `paper/main.tex` with pdfLaTeX twice, or set it as the main file in Overleaf. The bibliography is embedded.

```sh
cd paper
pdflatex -interaction=nonstopmode -halt-on-error main.tex
pdflatex -interaction=nonstopmode -halt-on-error main.tex
```

## Contributions, licensing and archive

Mio and Yu Zhang formulated the research direction, coordinated the proof development, and oversaw verification and release preparation. GPT-6.2Astra (AI) developed the principal mathematical proofs, carried out the residual degree-four and five-regular analyses, and drafted the manuscripts. Gemini Neon (AI) performed independent line-by-line proof audits, source-literature verification, counterexample checks, and strategic refinement.

The scripts in `scripts/` use the MIT License. The paper, Chinese manuscript, and README use CC BY 4.0. [License terms](LICENSE) · [Citation metadata](CITATION.cff)

Zenodo archival record: [10.5281/zenodo.24768385](https://doi.org/10.5281/zenodo.24768385) (tag `v1.0.1`, preserving the `v1.0.0` manuscript and scripts); concept DOI [10.5281/zenodo.24768384](https://doi.org/10.5281/zenodo.24768384) always resolves to the latest version.

## 中文简介

**作者：Mio · 张宇 · GPT-6.2Astra（AI）· Gemini Neon（AI）**

本文证明了第 40 号猜想在两类核心图上成立：全部最大度至多三的连通一般图（允许奇圈），以及全部最大度至多四的连通二分图。后一类在 $p\ge2$ 时有全阶数加强式 $2f\ge n+p+2$；无生成二因子时，连 $p=1$ 也仅剩单边图 $K_2$ 是例外，并由此导出删去一条诱导路径（含删去单点）的非二分图提升定理。此外还证明了一般图的无非平凡两边割归约、$\Delta\le5$ 且围长至少八的二分图、一侧度数至多三的二分图、全部 $\tau\le8$ 的二分图，以及 $20\nmid n$ 与 $n=20$ 的五正则二分图（仅余 $n=20t,\ p=2t,\ f=11t,\ t\ge2$）。一般图与任意稠密二分图上的完整猜想仍开放。[中文完整证明](docs/proof-zh.html)

