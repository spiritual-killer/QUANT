# The birthday problem

**Combinatorics** › [Combinatorial probability](../README.md) › **Medium** · problem 27 of 30  
Thinking moves: [Complement & inclusion–exclusion](../../../thinking-moves.md#move-comp) · [Approximation & scale](../../../thinking-moves.md#move-approx)

<div class="ascent-progress"></div>

## Problem

How many people are needed for the probability that two share a birthday to exceed 1/2 (365 equally likely days)?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Compute $P(\text{no match})=\prod_{i<n}(1-i/365)$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$\approx e^{-n(n-1)/730}$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$23$ (probability $\approx0.507$)

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Setting $e^{-n(n-1)/730}=1/2$ gives $n(n-1)\approx506$, so $n\approx23$. Collisions are governed by the number of *pairs*, $\binom n2$, not by $n$. That's why they show up so early.

### The thinking move

Count pairs; use the exponential approximation.

### The trap

Thinking in terms of 365/2 people.

### Variation

How many people for a 50% chance that someone shares *your* birthday? (253)

</details>

---

[← Committee with a woman](../easy/committee-with-a-woman.md) · [Combinatorics index](../../README.md) · [Exactly one pair →](exactly-one-pair.md)
