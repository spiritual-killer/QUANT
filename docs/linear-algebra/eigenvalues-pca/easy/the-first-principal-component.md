# The first principal component

**Linear Algebra (through ML)** › [Eigenvalues & PCA](../README.md) › **Easy** · problem 12 of 50  
Thinking moves: [Linear-algebra structure](../../../thinking-moves.md#move-lina)

<div class="ascent-progress"></div>

## Problem

Centred 2-D data has covariance $\begin{pmatrix}4&0\\0&1\end{pmatrix}$. What is the first principal component, and what fraction of the variance does it explain?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

PCs are eigenvectors of the covariance.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Explained fraction $=\lambda_1/\sum\lambda_i$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

The $x$-axis; $80\%$.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The eigenvalues are 4 and 1, with eigenvectors along the axes. The first PC is the $x$-axis and explains $4/5$ of the variance. PCA finds the directions in which a projected point cloud has the largest spread.

### The thinking move

PCA = eigendecomposition of the covariance.

### The trap

Choosing the axis with the larger *mean*, which is irrelevant after centring.

### Variation

Covariance $\begin{pmatrix}2&1\\1&2\end{pmatrix}$? (The first PC is along $(1,1)$, explaining 75%.)

</details>

---

[← A symmetric 2×2](a-symmetric-22.md) · [Linear Algebra (through ML) index](../../README.md) · [Trace and determinant checks →](trace-and-determinant-checks.md)
