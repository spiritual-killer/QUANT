# Will a winning walk ever lose a dollar?

**Probability** › [Random walks, ruin & martingales](../README.md) › **Hard** · problem 69 of 100  
Thinking moves: [Recursion & DP](../../../thinking-moves.md#move-rec) · [Conditioning & first step](../../../thinking-moves.md#move-cond)

<div class="ascent-progress"></div>

## Problem

A random walk steps $+1$ with probability $2/3$ and $-1$ with probability $1/3$, starting at 0. What is the probability it ever reaches $-1$?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Let $r=P(\text{ever drop by 1})$. Write a first-step equation.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$r=q+p\,r^2$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$1/2$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Either the first step is down (done), or it's up and you must drop 2 levels, which takes two independent "drop by 1" events: $r=\frac13+\frac23r^2$. The roots are 1 and $1/2$. Since the drift is positive, $r<1$, so $r=1/2=q/p$. Spatial homogeneity makes "drop by 2" the square of "drop by 1".

### The thinking move

Self-similarity across levels gives a quadratic.

### The trap

Picking the root 1, which is the answer only when $p\le1/2$.

### Variation

What is the probability it ever reaches $-3$? (1/8)

</details>

---

[← ABRACADABRA](abracadabra.md) · [Probability index](../../README.md) · [Expected time to gain ten →](expected-time-to-gain-ten.md)
