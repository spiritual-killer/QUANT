# Singular values of a diagonal matrix

**Linear Algebra (through ML)** › [SVD & low-rank structure](../README.md) › **Easy** · problem 21 of 50  
Thinking moves: [Linear-algebra structure](../../../thinking-moves.md#move-lina)

<div class="ascent-progress"></div>

## Problem

What are the singular values of $\begin{pmatrix}3&0\\0&-2\end{pmatrix}$, and how do they differ from its eigenvalues?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Singular values are the square roots of the eigenvalues of $A^\top A$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$A^\top A=\text{diag}(9,4)$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Singular values $3$ and $2$; eigenvalues $3$ and $-2$.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The singular values are $3$ and $2$. The sign has been absorbed into the orthogonal factors $U$ and $V$. Singular values measure *how much* a matrix stretches, and they are always non-negative. Eigenvalues describe directions a matrix maps onto themselves, possibly flipped or complex.

### The thinking move

SVD = rotate, stretch, rotate.

### The trap

Reporting negative singular values.

### Variation

What are the singular values of a rotation matrix? (All 1.)

</details>

---

[← Zero eigenvalues of a graph Laplacian](../../eigenvalues-pca/hard/zero-eigenvalues-of-a-graph-laplacian.md) · [Linear Algebra (through ML) index](../../README.md) · [Storing a low-rank matrix →](storing-a-low-rank-matrix.md)
