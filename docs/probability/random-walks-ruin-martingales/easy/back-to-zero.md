# Back to zero

**Probability** › [Random walks, ruin & martingales](../README.md) › **Easy** · problem 63 of 100  
Thinking moves: [Bijections & clever counting](../../../thinking-moves.md#move-bij)

<div class="ascent-progress"></div>

## Problem

A simple symmetric random walk starts at 0. What is the probability that it is at 0 after exactly 4 steps?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

You need 2 steps up and 2 down.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Count the orderings.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$\binom42/2^4=3/8$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

There are $\binom42=6$ paths with two up-steps among 16, so $3/8$. Returns to 0 at time $2n$ have probability $\binom{2n}n/4^n\approx1/\sqrt{\pi n}$. These decay slowly enough that the walk returns infinitely often in one dimension.

### The thinking move

Paths ↔ binomial coefficients.

### The trap

Forgetting that odd times have probability 0.

### Variation

What is the probability that the walk is at 0 at time 4 *for the first time*? (1/8)

</details>

---

[← Duration of a fair game](duration-of-a-fair-game.md) · [Probability index](../../README.md) · [Ruin with an edge →](../medium/ruin-with-an-edge.md)
