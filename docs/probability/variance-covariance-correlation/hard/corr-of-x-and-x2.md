# Corr of X and X²

**Probability** › [Variance, covariance & correlation](../README.md) › **Hard** · problem 88 of 100  
Thinking moves: [Diagnosis & experiment design](../../../thinking-moves.md#move-diag)

<div class="ascent-progress"></div>

## Problem

For $X\sim U(0,1)$, compute $\text{Corr}(X,X^2)$. For $X\sim N(0,1)$, what is $\text{Corr}(X,X^2)$?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Use $E[X^k]=1/(k+1)$ for the uniform.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

For the normal, $E[X^3]=0$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$\sqrt{15}/4\approx0.968$ for the uniform; $0$ for the normal.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Uniform: $\text{Cov}=\frac14-\frac12\cdot\frac13=\frac1{12}$, $\text{Var}X=\frac1{12}$ and $\text{Var}X^2=\frac15-\frac19=\frac4{45}$, so $\rho=\frac{1/12}{\sqrt{(1/12)(4/45)}}=\frac{\sqrt{15}}4$. Normal: $\text{Cov}=E[X^3]=0$. Same functional relationship, different correlations: correlation measures *linear* association under a particular distribution, not dependence.

### The thinking move

Correlation ≠ dependence; it depends on the distribution.

### The trap

Concluding the normal $X$ and $X^2$ are independent.

### Variation

What is a dependence measure that catches $X$ vs $X^2$? (Mutual information, or distance correlation.)

</details>

---

[← The minimum-variance portfolio](../medium/the-minimum-variance-portfolio.md) · [Probability index](../../README.md) · [Mean absolute difference →](mean-absolute-difference.md)
