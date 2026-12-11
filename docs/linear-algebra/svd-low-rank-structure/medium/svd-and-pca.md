# SVD and PCA

**Linear Algebra (through ML)** › [SVD & low-rank structure](../README.md) › **Medium** · problem 26 of 50  
Thinking moves: [Linear-algebra structure](../../../thinking-moves.md#move-lina)

<div class="ascent-progress"></div>

## Problem

Centred data $X$ ($n\times d$) has SVD $X=U\Sigma V^\top$. Express the covariance's eigenvectors and eigenvalues, and the PC scores, in terms of the SVD.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

$X^\top X=V\Sigma^2V^\top$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

The scores project the data onto the PCs: $XV$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

The eigenvectors are the columns of $V$; the eigenvalues are $\sigma_i^2/(n-1)$; the scores are $U\Sigma$.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$\text{Cov}=\frac{X^\top X}{n-1}=V\frac{\Sigma^2}{n-1}V^\top$, and $XV=U\Sigma$. In practice you compute PCA by an SVD of $X$, never by forming $X^\top X$: squaring the matrix squares its condition number and loses precision.

### The thinking move

SVD of the data = eigendecomposition of the Gram matrix, done stably.

### The trap

Forming $X^\top X$ explicitly for ill-conditioned data.

### Variation

What do the columns of $U$ represent? (Normalised sample scores; the eigenvectors of $XX^\top$.)

</details>

---

[← The minimum-norm solution](the-minimum-norm-solution.md) · [Linear Algebra (through ML) index](../../README.md) · [Conditioning in least squares →](conditioning-in-least-squares.md)
