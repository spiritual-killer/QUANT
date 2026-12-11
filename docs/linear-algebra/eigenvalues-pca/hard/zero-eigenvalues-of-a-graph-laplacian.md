# Zero eigenvalues of a graph Laplacian

**Linear Algebra (through ML)** › [Eigenvalues & PCA](../README.md) › **Hard** · problem 20 of 50  
Thinking moves: [Linear-algebra structure](../../../thinking-moves.md#move-lina)

<div class="ascent-progress"></div>

## Problem

For an undirected graph, $L=D-A$. Show that the multiplicity of eigenvalue 0 equals the number of connected components. Why does this make spectral clustering work?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Compute the quadratic form $x^\top Lx$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

When is a sum of squares zero?

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$x^\top Lx=\sum_{(i,j)\in E}(x_i-x_j)^2$, which is 0 iff $x$ is constant on each component.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$x^\top Lx=0$ forces $x_i=x_j$ across every edge, so $x$ is constant within each component. The null space is spanned by the component indicators, one per component. If a graph is *nearly* disconnected, the smallest eigenvectors are nearly piecewise constant, which reveals the clusters. Clustering becomes an eigenvector problem.

### The thinking move

The quadratic form as smoothness: small values mean "varies little across edges".

### The trap

Thinking the Laplacian's top eigenvectors carry the clusters, when it's the bottom ones.

### Variation

What does the second-smallest eigenvalue (Fiedler value) measure? (How well connected the graph is; small means it has a bottleneck.)

</details>

---

[← A rank-one update](a-rank-one-update.md) · [Linear Algebra (through ML) index](../../README.md) · [Singular values of a diagonal matrix →](../../svd-low-rank-structure/easy/singular-values-of-a-diagonal-matrix.md)
