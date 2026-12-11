# Averaging correlated noise

**Probability** › [Variance, covariance & correlation](../README.md) › **Medium** · problem 86 of 100  
Thinking moves: [Decompose into simpler parts](../../../thinking-moves.md#move-dec) · [Approximation & scale](../../../thinking-moves.md#move-approx)

<div class="ascent-progress"></div>

## Problem

$n$ measurements each have variance $\sigma^2$, and every pair has correlation $\rho>0$. What is the variance of their average, and what happens as $n\to\infty$?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

$\text{Var}(\sum X_i)=n\sigma^2+n(n-1)\rho\sigma^2$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Divide by $n^2$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$\sigma^2\left(\rho+\frac{1-\rho}n\right)\to\rho\sigma^2$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$\text{Var}(\bar X)=\frac{\sigma^2}{n}+\frac{n-1}{n}\rho\sigma^2$. The shared component can't be averaged away. This is why diversification has a floor (market risk) and why ensembles of correlated models stop improving.

### The thinking move

Separate idiosyncratic from common variance.

### The trap

Believing more data always drives the error to zero.

### Variation

With $\rho=0.1$, how many measurements get you within 10% of the floor? (About 90.)

</details>

---

[← Three equally correlated variables](three-equally-correlated-variables.md) · [Probability index](../../README.md) · [The minimum-variance portfolio →](the-minimum-variance-portfolio.md)
