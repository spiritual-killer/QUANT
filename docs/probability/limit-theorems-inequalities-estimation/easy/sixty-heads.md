# Sixty heads

**Probability** › [Limit theorems, inequalities & estimation](../README.md) › **Easy** · problem 91 of 100  
Thinking moves: [Approximation & scale](../../../thinking-moves.md#move-approx)

<div class="ascent-progress"></div>

## Problem

A fair coin is flipped 100 times. Estimate the probability of at least 60 heads.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Mean 50, standard deviation 5.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$P(Z\ge1.9)$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

About $2.8\%$ (using the normal approximation with continuity correction).

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

With continuity correction, $P(X\ge59.5)\approx P(Z\ge1.9)\approx0.029$ (the exact value is 0.028). Without the correction, $z=2$ gives 0.023. The CLT turns a sum of 100 coin flips into a bell curve. The continuity correction matters because the binomial is discrete.

### The thinking move

Standardise and use the CLT.

### The trap

Thinking 60 out of 100 is "not unusual".

### Variation

At least 600 heads out of 1,000? ($z\approx6.3$: about $10^{-10}$.)

</details>

---

[← Correlation of min and max](../../variance-covariance-correlation/hard/correlation-of-min-and-max.md) · [Probability index](../../README.md) · [Chebyshev versus reality →](chebyshev-versus-reality.md)
