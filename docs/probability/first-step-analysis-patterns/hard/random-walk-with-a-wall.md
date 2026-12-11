# Random walk with a wall

**Probability** › [First-step analysis & patterns](../README.md) › **Hard** · problem 60 of 100  
Thinking moves: [Decompose into simpler parts](../../../thinking-moves.md#move-dec) · [Recursion & DP](../../../thinking-moves.md#move-rec)

<div class="ascent-progress"></div>

## Problem

A random walk on $\{0,1,\dots,n\}$ starts at 0. From 0 it always moves to 1; elsewhere it moves $\pm1$ with equal probability. What is the expected time to reach $n$?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Let $T_k$ be the expected time to go from $k$ to $k+1$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$T_k=1+\frac12(T_{k-1}+T_k)$ with $T_0=1$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$n^2$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

From $k$ you step up (done) or down, and then you need to climb back: $T_k=1+\frac12(T_{k-1}+T_k)$, so $T_k=T_{k-1}+2$, and $T_k=2k+1$. The total is $\sum_{k=0}^{n-1}(2k+1)=n^2$. Diffusion covers distance $n$ in time about $n^2$, the same $\sqrt{t}$ scaling as Brownian motion.

### The thinking move

Break a long trip into level-to-level crossings.

### The trap

Expecting linear time.

### Variation

Starting in the middle of $\{0,\dots,n\}$ with both ends absorbing, what is the expected time? ($n^2/4$)

</details>

---

[← Waiting for HHH](waiting-for-hhh.md) · [Probability index](../../README.md) · [Fair gambler's ruin →](../../random-walks-ruin-martingales/easy/fair-gamblers-ruin.md)
