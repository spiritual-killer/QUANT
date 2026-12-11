# Waiting for a bigger value

**Probability** › [Order statistics & uniforms](../README.md) › **Hard** · problem 50 of 100  
Thinking moves: [Extremes, bounds & worst case](../../../thinking-moves.md#move-ext) · [Symmetry](../../../thinking-moves.md#move-sym)

<div class="ascent-progress"></div>

## Problem

Draw $X_1,X_2,\dots$ iid from a continuous distribution. Let $N$ be the first index with $X_N>X_1$. Find $P(N>k)$ and $E[N]$.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

$N>k$ iff $X_1$ is the largest of the first $k$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Use the tail-sum formula.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$P(N>k)=1/k$; $E[N]=\infty$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$X_1$ is the max of the first $k$ draws with probability $1/k$, so $P(N>k)=1/k$, and $E[N]=\sum_k P(N>k)=\sum1/k=\infty$. Yet $N$ is finite with probability 1, and $P(N=2)=1/2$. A heavy tail from rare cases where $X_1$ was huge makes the mean infinite.

### The thinking move

The tail-sum formula reveals hidden heavy tails.

### The trap

Concluding that "usually small" means "small mean".

### Variation

What is the expected number of records among the first $n$ draws? ($H_n$)

</details>

---

[← Expected maximum of exponentials](expected-maximum-of-exponentials.md) · [Probability index](../../README.md) · [Waiting for HH →](../../first-step-analysis-patterns/easy/waiting-for-hh.md)
