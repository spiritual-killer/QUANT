# Never below zero

**Combinatorics** › [Recursions, Catalan & generating functions](../README.md) › **Hard** · problem 17 of 30  
Thinking moves: [Bijections & clever counting](../../../thinking-moves.md#move-bij)

<div class="ascent-progress"></div>

## Problem

A random path of 8 steps, each $\pm1$, is conditioned to end at 0. What is the probability that it never goes below 0?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Count the bad paths by reflecting at the first visit to $-1$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Bad paths ↔ paths from 0 ending at $-2$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$C_4/\binom84=14/70=1/5$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

There are $\binom84=70$ paths ending at 0. Reflecting a bad path after its first visit to $-1$ gives a path ending at $-2$, of which there are $\binom83=56$. So the good paths number $70-56=14=C_4$, and the probability is $14/70=1/(n+1)$. This is the cleanest derivation of the Catalan formula.

### The thinking move

Reflection principle.

### The trap

Assuming half the paths are good.

### Variation

Probability a path of length $2n$ ending at 0 stays strictly positive except at the ends? ($\frac{1}{2(2n-1)}$)

</details>

---

[← Triangulating an octagon](../medium/triangulating-an-octagon.md) · [Combinatorics index](../../README.md) · [Three dice summing to 10 →](three-dice-summing-to-10.md)
