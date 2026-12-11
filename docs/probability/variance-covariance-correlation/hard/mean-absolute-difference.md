# Mean absolute difference

**Probability** › [Variance, covariance & correlation](../README.md) › **Hard** · problem 89 of 100  
Thinking moves: [Decompose into simpler parts](../../../thinking-moves.md#move-dec)

<div class="ascent-progress"></div>

## Problem

$X,Y$ are independent $N(0,1)$. Find $E|X-Y|$.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

$X-Y\sim N(0,2)$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

For $Z\sim N(0,\sigma^2)$, $E|Z|=\sigma\sqrt{2/\pi}$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$2/\sqrt\pi\approx1.128$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$E|X-Y|=\sqrt2\cdot\sqrt{2/\pi}=2/\sqrt\pi$. The half-normal mean $\sqrt{2/\pi}\approx0.8$ appears everywhere: mean absolute deviation, $E[\max]$ of two normals, and robust scale estimates.

### The thinking move

Reduce to a single normal and use the half-normal mean.

### The trap

Answering $\sqrt2$, which is the standard deviation, not the mean absolute value.

### Variation

What is $E[(X-Y)^2]$? (2)

</details>

---

[← Corr of X and X²](corr-of-x-and-x2.md) · [Probability index](../../README.md) · [Correlation of min and max →](correlation-of-min-and-max.md)
