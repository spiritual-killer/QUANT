# Secretary with three candidates

**Probability** › [Games, betting & optimal stopping](../README.md) › **Medium** · problem 75 of 100  
Thinking moves: [Extremes, bounds & worst case](../../../thinking-moves.md#move-ext) · [Conditioning & first step](../../../thinking-moves.md#move-cond)

<div class="ascent-progress"></div>

## Problem

Three candidates of distinct quality arrive in random order. You see them one by one and must accept or reject each on the spot. You want the best one. What strategy maximises your chance, and what is that chance?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Enumerate the 6 orders.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Compare "take the first" (1/3) with "skip one, then take the first best-so-far".

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Reject the first, then accept the next candidate who beats everyone seen so far. Success probability $1/2$.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

With ranks 1 = best, the orders where the strategy wins are 213, 231 and 312: 3 out of 6. For large $n$, skipping the first $n/e$ and then taking the first best-so-far wins with probability about $1/e\approx0.37$. Spend early observations learning the bar, then leap.

### The thinking move

Explore-then-exploit with an optimal cutoff.

### The trap

Thinking you can't beat $1/n$.

### Variation

For $n=4$, what is the optimal cutoff and win probability? (Skip 1; $11/24$.)

</details>

---

[← Three uniform draws](three-uniform-draws.md) · [Probability index](../../README.md) · [When to hold in Pig →](when-to-hold-in-pig.md)
