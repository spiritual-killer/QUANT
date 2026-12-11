# Why logistic regression is convex

**Linear Algebra (through ML)** › [Covariance, PSD & quadratic forms](../README.md) › **Medium** · problem 35 of 50  
Thinking moves: [Calculus & optimality conditions](../../../thinking-moves.md#move-calc) · [Linear-algebra structure](../../../thinking-moves.md#move-lina)

<div class="ascent-progress"></div>

## Problem

Show that the logistic-regression negative log-likelihood has a PSD Hessian, and write it in matrix form.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

The gradient is $X^\top(p-y)$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$\frac{d\sigma}{dz}=\sigma(1-\sigma)$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$\nabla^2=X^\top SX$ with $S=\text{diag}(p_i(1-p_i))\succeq0$.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Differentiating $X^\top(p-y)$ gives $X^\top SX$. Then $v^\top X^\top SXv=\sum_i p_i(1-p_i)(x_i^\top v)^2\ge0$. Convexity means any local minimum is global, and Newton's method (IRLS) applies. It is weighted least squares that repeatedly re-weights the points.

### The thinking move

Hessian = $J^\top WJ$ with $W\succeq0$ is always PSD.

### The trap

Forgetting that perfectly separable data has no finite minimiser even though the loss is convex.

### Variation

When is the Hessian singular? (When $X$ has collinear columns, or when the $p_i$ approach 0 or 1 under separability.)

</details>

---

[← Equicorrelation matrices](equicorrelation-matrices.md) · [Linear Algebra (through ML) index](../../README.md) · [Conditioning a Gaussian →](conditioning-a-gaussian.md)
