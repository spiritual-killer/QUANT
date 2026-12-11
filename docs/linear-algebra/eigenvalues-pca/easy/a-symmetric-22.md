# A symmetric 2×2

**Linear Algebra (through ML)** › [Eigenvalues & PCA](../README.md) › **Easy** · problem 11 of 50  
Thinking moves: [Linear-algebra structure](../../../thinking-moves.md#move-lina)

<div class="ascent-progress"></div>

## Problem

Find the eigenvalues and eigenvectors of $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$, and describe geometrically what $A$ does.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Try $(1,1)$ and $(1,-1)$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Trace 4, determinant 3.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$\lambda=3$ along $(1,1)$; $\lambda=1$ along $(1,-1)$.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$A(1,1)=3(1,1)$ and $A(1,-1)=(1,-1)$. $A$ stretches by 3 along the diagonal and leaves the anti-diagonal alone. A symmetric matrix is just stretching along perpendicular axes, and its eigenvectors *are* those axes.

### The thinking move

Use trace and determinant as checksums; guess symmetric eigenvectors.

### The trap

Solving the characteristic polynomial without checking with the trace.

### Variation

Compute $A^{10}(1,0)$. ($\frac12(3^{10}+1,\ 3^{10}-1)$)

</details>

---

[← Duplicated features under ridge](../../projections-least-squares/hard/duplicated-features-under-ridge.md) · [Linear Algebra (through ML) index](../../README.md) · [The first principal component →](the-first-principal-component.md)
