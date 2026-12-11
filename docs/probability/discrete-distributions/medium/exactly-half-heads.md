# Exactly half heads

**Probability** › [Discrete distributions](../README.md) › **Medium** · problem 26 of 100  
Thinking moves: [Approximation & scale](../../../thinking-moves.md#move-approx)

<div class="ascent-progress"></div>

## Problem

A fair coin is flipped 100 times. Roughly what is the probability of exactly 50 heads?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Use Stirling's approximation, or a normal approximation with $\sigma=5$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

A normal density at the mean is $1/(\sigma\sqrt{2\pi})$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$\binom{100}{50}/2^{100}\approx0.080$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The count of heads has $\sigma=\sqrt{100/4}=5$. The probability of hitting one integer near the centre is about the normal density there: $\frac1{5\sqrt{2\pi}}\approx0.0798$. Stirling gives $\binom{2n}{n}/4^n\approx1/\sqrt{\pi n}$, which agrees. Even the single most likely outcome is unlikely, because the mass spreads over about $\sqrt n$ values.

### The thinking move

Local CLT: the probability of a point ≈ density × 1.

### The trap

Thinking 50 heads is "likely" because it is the expected value.

### Variation

For 10,000 flips? (About 0.008.)

</details>

---

[← Most likely number of sixes](most-likely-number-of-sixes.md) · [Probability index](../../README.md) · [Third head on the fifth flip →](third-head-on-the-fifth-flip.md)
