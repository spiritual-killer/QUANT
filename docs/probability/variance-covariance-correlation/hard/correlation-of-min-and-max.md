# Correlation of min and max

**Probability** › [Variance, covariance & correlation](../README.md) › **Hard** · problem 90 of 100  
Thinking moves: [Symmetry](../../../thinking-moves.md#move-sym)

<div class="ascent-progress"></div>

## Problem

$U,V$ are independent $U(0,1)$. What is the correlation between $\min(U,V)$ and $\max(U,V)$?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

$\min\cdot\max=UV$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$\text{Var}(\max)=\frac12-\frac49=\frac1{18}$, and $\text{Var}(\min)$ is the same.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$1/2$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$E[\min\cdot\max]=E[UV]=\frac14$, so $\text{Cov}=\frac14-\frac13\cdot\frac23=\frac1{36}$, and $\rho=\frac{1/36}{1/18}=\frac12$. Order statistics of independent variables are dependent: knowing the min is large forces the max to be larger.

### The thinking move

Products of order statistics are symmetric functions.

### The trap

Assuming 0 because $U$ and $V$ are independent.

### Variation

For $n$ uniforms, what is $\text{Corr}(X_{(1)},X_{(n)})$? ($1/n$)

</details>

---

[← Mean absolute difference](mean-absolute-difference.md) · [Probability index](../../README.md) · [Sixty heads →](../../limit-theorems-inequalities-estimation/easy/sixty-heads.md)
