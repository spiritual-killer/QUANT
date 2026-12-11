# Two basic gradients

**Linear Algebra (through ML)** › [Matrix calculus for ML](../README.md) › **Easy** · problem 41 of 50  
Thinking moves: [Calculus & optimality conditions](../../../thinking-moves.md#move-calc)

<div class="ascent-progress"></div>

## Problem

Compute $\nabla_x(a^\top x)$ and $\nabla_x(x^\top Ax)$.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Expand in coordinates for one component.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$\partial_k\sum_{ij}x_iA_{ij}x_j=\sum_jA_{kj}x_j+\sum_ix_iA_{ik}$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$a$ and $(A+A^\top)x$, which is $2Ax$ when $A$ is symmetric.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Each $x_k$ appears in row $k$ and column $k$ of the quadratic form, giving $(A+A^\top)x$. These two rules plus the chain rule derive nearly every closed-form ML gradient.

### The thinking move

Differentiate in coordinates once, then reuse the pattern.

### The trap

Writing $2Ax$ for a non-symmetric $A$.

### Variation

$\nabla_x\|Ax-b\|^2$? ($2A^\top(Ax-b)$)

</details>

---

[← Which matrix to invert?](../../covariance-psd-quadratic-forms/hard/which-matrix-to-invert.md) · [Linear Algebra (through ML) index](../../README.md) · [The least-squares gradient →](the-least-squares-gradient.md)
