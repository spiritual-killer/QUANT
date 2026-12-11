# Is it positive definite?

**Linear Algebra (through ML)** › [Covariance, PSD & quadratic forms](../README.md) › **Easy** · problem 31 of 50  
Thinking moves: [Linear-algebra structure](../../../thinking-moves.md#move-lina)

<div class="ascent-progress"></div>

## Problem

Is $\begin{pmatrix}2&-1\\-1&2\end{pmatrix}$ positive definite? Give two independent checks.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Compute the eigenvalues, or use Sylvester's criterion.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Trace 4, determinant 3.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Yes: eigenvalues $1,3>0$; also leading minors $2>0$ and $\det=3>0$.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The eigenvalues are 1 and 3, and the leading principal minors are 2 and 3. Both checks say PD. Positive definite means the quadratic form $x^\top Ax$ is a bowl with a unique minimum, which is what makes a loss strictly convex.

### The thinking move

Several equivalent tests; pick the cheapest.

### The trap

Looking only at positive diagonal entries, which is necessary but not sufficient.

### Variation

For which $c$ is $\begin{pmatrix}2&c\\c&2\end{pmatrix}$ PD? ($|c|<2$)

</details>

---

[← Lipschitz bounds for a network](../../svd-low-rank-structure/hard/lipschitz-bounds-for-a-network.md) · [Linear Algebra (through ML) index](../../README.md) · [Covariance matrices are PSD →](covariance-matrices-are-psd.md)
