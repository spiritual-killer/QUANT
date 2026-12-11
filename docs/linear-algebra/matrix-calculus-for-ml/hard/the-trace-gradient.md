# The trace gradient

**Linear Algebra (through ML)** › [Matrix calculus for ML](../README.md) › **Hard** · problem 49 of 50  
Thinking moves: [Calculus & optimality conditions](../../../thinking-moves.md#move-calc)

<div class="ascent-progress"></div>

## Problem

Show that $\nabla_X\,\text{tr}(AXB)=A^\top B^\top$.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

$\text{tr}(AXB)=\sum_{ijk}A_{ij}X_{jk}B_{ki}$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Differentiate with respect to $X_{jk}$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$A^\top B^\top$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$\partial/\partial X_{jk}=\sum_iA_{ij}B_{ki}=(A^\top B^\top)_{jk}$. Together with the cyclic property, this rule derives most matrix gradients, including the log-det and the linear layer.

### The thinking move

Index notation, then repackage as matrices.

### The trap

Forgetting the transposes.

### Variation

$\nabla_X\,\text{tr}(X^\top AX)$? ($(A+A^\top)X$)

</details>

---

[← The softmax Jacobian](the-softmax-jacobian.md) · [Linear Algebra (through ML) index](../../README.md) · [Newton's method on a quadratic →](newtons-method-on-a-quadratic.md)
