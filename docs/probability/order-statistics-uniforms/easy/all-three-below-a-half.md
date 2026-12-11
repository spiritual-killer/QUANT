# All three below a half

**Probability** › [Order statistics & uniforms](../README.md) › **Easy** · problem 43 of 100  
Thinking moves: [Extremes, bounds & worst case](../../../thinking-moves.md#move-ext)

<div class="ascent-progress"></div>

## Problem

Three independent $U(0,1)$ values are drawn. What is the probability that the largest is below $0.5$?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

The max is below $x$ iff all are below $x$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Multiply.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$1/8$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$P(\max<0.5)=0.5^3=1/8$. Turning an event about the maximum into "all of them" lets independence do the work.

### The thinking move

Max ↔ intersection; min ↔ complement of an intersection.

### The trap

Using $3\cdot0.5$ or $0.5$.

### Variation

What is the probability that the smallest is above $0.5$? (Also 1/8.)

</details>

---

[← Second smallest of four](second-smallest-of-four.md) · [Probability index](../../README.md) · [Distance between two random points →](../medium/distance-between-two-random-points.md)
