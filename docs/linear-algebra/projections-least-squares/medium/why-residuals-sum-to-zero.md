# Why residuals sum to zero

**Linear Algebra (through ML)** › [Projections & least squares](../README.md) › **Medium** · problem 5 of 50  
Thinking moves: [Linear-algebra structure](../../../thinking-moves.md#move-lina) · [Geometry & pictures](../../../thinking-moves.md#move-geo)

<div class="ascent-progress"></div>

## Problem

In OLS with an intercept, prove that the residuals sum to zero and are uncorrelated with every feature.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Write the normal equations: $X^\top(y-X\hat w)=0$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Read them row by row.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

The residual is orthogonal to the column space, which contains $\mathbf 1$ and every feature column.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The normal equations say each column of $X$ is orthogonal to the residual $r$. The intercept column $\mathbf 1$ gives $\sum r_i=0$, and the other columns give $\sum x_{ij}r_i=0$, which with zero-mean residuals means zero sample correlation. The "first-order condition" of least squares is a statement of orthogonality.

### The thinking move

Read optimality conditions as geometry.

### The trap

Thinking residual orthogonality is an assumption rather than a consequence of fitting.

### Variation

Are the residuals orthogonal to $y$? (No, only to $\hat y$.)

</details>

---

[← The hat matrix](the-hat-matrix.md) · [Linear Algebra (through ML) index](../../README.md) · [Ridge is always solvable →](ridge-is-always-solvable.md)
