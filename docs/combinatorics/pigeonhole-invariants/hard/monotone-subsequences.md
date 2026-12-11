# Monotone subsequences

**Combinatorics** › [Pigeonhole & invariants](../README.md) › **Hard** · problem 24 of 30  
Thinking moves: [Extremes, bounds & worst case](../../../thinking-moves.md#move-ext)

<div class="ascent-progress"></div>

## Problem

Show that any sequence of 10 distinct real numbers contains an increasing or a decreasing subsequence of length 4.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Label each term with $(i,d)$: the longest increasing and decreasing subsequences ending there.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Different terms get different labels.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Erdős–Szekeres: $n^2+1$ terms force a monotone subsequence of length $n+1$ (here $n=3$).

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

For $j<k$, if $a_j<a_k$ then $i_k>i_j$; otherwise $d_k>d_j$. So all 10 labels are distinct. If every $i,d\le3$, there are only 9 possible labels, which is a contradiction. Attaching a "certificate" label to each element turns a sequence problem into pigeonhole.

### The thinking move

Labelling + pigeonhole.

### The trap

Searching for counterexamples.

### Variation

Show 9 terms aren't enough. (Use three decreasing blocks: 3 2 1 6 5 4 9 8 7.)

</details>

---

[← One divides another](one-divides-another.md) · [Combinatorics index](../../README.md) · [Full house →](../../combinatorial-probability/easy/full-house.md)
