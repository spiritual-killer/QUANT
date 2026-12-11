# Expected people until a shared birthday

**Probability** › [Limit theorems, inequalities & estimation](../README.md) › **Hard** · problem 99 of 100  
Thinking moves: [Approximation & scale](../../../thinking-moves.md#move-approx)

<div class="ascent-progress"></div>

## Problem

People enter a room one at a time. Assuming 365 equally likely birthdays, roughly what is the expected number of people present when two first share a birthday?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

$E[N]=\sum_k P(N>k)$, with $P(N>k)=\prod_{i<k}(1-i/365)$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Approximate the product by $e^{-k^2/730}$ and integrate.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

About $24.6$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$E[N]=\sum_{k\ge0}P(\text{no match among }k)\approx\int_0^\infty e^{-x^2/730}dx+\tfrac12\approx\sqrt{\pi\cdot365/2}+\tfrac12\approx23.9+0.7\approx24.6$. Collisions appear after about $\sqrt n$ draws, not $n$. This is the birthday bound behind hash collisions and birthday attacks.

### The thinking move

Tail-sum + Gaussian approximation to products.

### The trap

Expecting about 183.

### Variation

How many people for a 99% chance of a shared birthday? (57)

</details>

---

[← The delta method](the-delta-method.md) · [Probability index](../../README.md) · [Hoeffding's bound →](hoeffdings-bound.md)
