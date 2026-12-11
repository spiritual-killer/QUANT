# A rank-one update

**Linear Algebra (through ML)** › [Eigenvalues & PCA](../README.md) › **Hard** · problem 19 of 50  
Thinking moves: [Linear-algebra structure](../../../thinking-moves.md#move-lina) · [Decompose into simpler parts](../../../thinking-moves.md#move-dec)

<div class="ascent-progress"></div>

## Problem

Let $A=I+uu^\top$ for $u\in\mathbb R^n$. Find all eigenvalues of $A$ and $\det A$.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

How does $A$ act on $u$, and on vectors orthogonal to $u$?

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$Au=(1+\|u\|^2)u$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$1+\|u\|^2$ once and $1$ with multiplicity $n-1$; $\det A=1+\|u\|^2$.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

For $v\perp u$, $Av=v$, giving an $(n-1)$-dimensional eigenspace with eigenvalue 1. Along $u$ the eigenvalue is $1+\|u\|^2$. The determinant is the product. Rank-one updates change only one direction. This is the matrix determinant lemma used in Gaussian processes and quasi-Newton methods.

### The thinking move

Split the space into the special direction and its orthogonal complement.

### The trap

Expanding the determinant entry by entry.

### Variation

$(I+uu^\top)^{-1}$? ($I-\frac{uu^\top}{1+\|u\|^2}$, Sherman–Morrison.)

</details>

---

[← Rayleigh quotient and PCA](rayleigh-quotient-and-pca.md) · [Linear Algebra (through ML) index](../../README.md) · [Zero eigenvalues of a graph Laplacian →](zero-eigenvalues-of-a-graph-laplacian.md)
