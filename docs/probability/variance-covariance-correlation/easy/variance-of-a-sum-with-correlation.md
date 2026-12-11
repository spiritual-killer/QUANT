# Variance of a sum with correlation

**Probability** › [Variance, covariance & correlation](../README.md) › **Easy** · problem 83 of 100  
Thinking moves: [Decompose into simpler parts](../../../thinking-moves.md#move-dec)

<div class="ascent-progress"></div>

## Problem

$X$ and $Y$ each have variance 1 and correlation 0.5. What is $\text{Var}(X+Y)$?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

$\text{Cov}=\rho\sigma_X\sigma_Y$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$1+1+2(0.5)$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$3$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$\text{Var}(X+Y)=1+1+2\cdot0.5=3$. Positive correlation reduces diversification: the noise partly lines up instead of cancelling.

### The thinking move

Covariance algebra.

### The trap

Answering 2.

### Variation

What correlation makes $\text{Var}(X+Y)=0$? ($-1$)

</details>

---

[← Variance of a difference](variance-of-a-difference.md) · [Probability index](../../README.md) · [Variance of the number of fixed points →](../medium/variance-of-the-number-of-fixed-points.md)
