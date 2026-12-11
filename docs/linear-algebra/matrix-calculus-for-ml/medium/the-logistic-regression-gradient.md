# The logistic regression gradient

**Linear Algebra (through ML)** › [Matrix calculus for ML](../README.md) › **Medium** · problem 45 of 50  
Thinking moves: [Calculus & optimality conditions](../../../thinking-moves.md#move-calc)

<div class="ascent-progress"></div>

## Problem

Derive the gradient of the logistic loss $L(w)=-\sum_i[y_i\log\sigma(w^\top x_i)+(1-y_i)\log(1-\sigma(w^\top x_i))]$.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

$\sigma'=\sigma(1-\sigma)$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Differentiate with respect to $z_i=w^\top x_i$ first.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$\nabla L=\sum_i(\sigma(w^\top x_i)-y_i)x_i=X^\top(p-y)$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$\partial L/\partial z_i=p_i-y_i$, and $\partial z_i/\partial w=x_i$. Points that are confidently right contribute almost nothing, and confidently wrong points dominate. That's why logistic regression focuses on the hard boundary cases.

### The thinking move

Differentiate with respect to the scalar score first, then chain to the weights.

### The trap

Getting $\sigma(1-\sigma)$ factors that should cancel.

### Variation

Why does the gradient vanish on separable data only as $\|w\|\to\infty$? (Every $p_i$ approaches $y_i$ asymptotically, never exactly.)

</details>

---

[← A linear layer's gradients](a-linear-layers-gradients.md) · [Linear Algebra (through ML) index](../../README.md) · [The Gaussian covariance MLE →](the-gaussian-covariance-mle.md)
