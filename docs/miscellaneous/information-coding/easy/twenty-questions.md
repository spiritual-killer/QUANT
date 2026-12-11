# Twenty questions

**Miscellaneous** › [Information & coding](../README.md) › **Easy** · problem 18 of 20  
Thinking moves: [Information & search](../../../thinking-moves.md#move-info)

<div class="ascent-progress"></div>

## Problem

You must identify a number from 1 to 1000 with yes/no questions. What is the minimum number of questions that always suffices?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Each answer can at most halve the possibilities.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$2^{10}=1024$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$10$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

With $k$ questions you can distinguish at most $2^k$ cases, so you need $\lceil\log_21000\rceil=10$, and binary search achieves it. Lower bounds come from counting outcomes. Algorithms meet them by splitting evenly.

### The thinking move

Information lower bound + an even split.

### The trap

Asking "is it 1? is it 2? …".

### Variation

If the answerer may lie once? (14 questions suffice; the Hamming-style bound gives $2^k\ge1000(k+1)$.)

</details>

---

[← Pricing on a binomial tree](../../market-making-betting/hard/pricing-on-a-binomial-tree.md) · [Miscellaneous index](../../README.md) · [Nine balls, one heavy →](../medium/nine-balls-one-heavy.md)
