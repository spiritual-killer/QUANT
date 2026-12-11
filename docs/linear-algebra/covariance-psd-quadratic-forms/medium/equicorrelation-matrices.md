# Equicorrelation matrices

**Linear Algebra (through ML)** › [Covariance, PSD & quadratic forms](../README.md) › **Medium** · problem 34 of 50  
Thinking moves: [Linear-algebra structure](../../../thinking-moves.md#move-lina) · [Decompose into simpler parts](../../../thinking-moves.md#move-dec)

<div class="ascent-progress"></div>

## Problem

For which $\rho$ is $\begin{pmatrix}1&\rho&\rho\\\rho&1&\rho\\\rho&\rho&1\end{pmatrix}$ a valid correlation matrix?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

The matrix is $(1-\rho)I+\rho\mathbf 1\mathbf 1^\top$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Its eigenvalues are $1+2\rho$ (along $\mathbf1$) and $1-\rho$ (twice).

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$-\tfrac12\le\rho\le1$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

PSD requires $1+2\rho\ge0$ and $1-\rho\ge0$. Writing the matrix as identity + rank-one makes its eigenvalues obvious: structure beats brute-force determinants.

### The thinking move

Decompose into identity + low rank.

### The trap

Checking only $|\rho|\le1$.

### Variation

For $n$ variables? ($-\frac1{n-1}\le\rho\le1$)

</details>

---

[← Mahalanobis distance](../easy/mahalanobis-distance.md) · [Linear Algebra (through ML) index](../../README.md) · [Why logistic regression is convex →](why-logistic-regression-is-convex.md)
