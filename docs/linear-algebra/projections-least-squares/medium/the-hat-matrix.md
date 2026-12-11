# The hat matrix

**Linear Algebra (through ML)** › [Projections & least squares](../README.md) › **Medium** · problem 4 of 50  
Thinking moves: [Linear-algebra structure](../../../thinking-moves.md#move-lina)

<div class="ascent-progress"></div>

## Problem

For linear regression with an $n\times p$ design matrix $X$ of full column rank, $H=X(X^\top X)^{-1}X^\top$. Show $H^2=H$, and find $\text{tr}(H)$ when $n=100$ and $p=5$. What does the trace mean?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Use the cyclic property of the trace.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$\text{tr}(X(X^\top X)^{-1}X^\top)=\text{tr}((X^\top X)^{-1}X^\top X)$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$\text{tr}(H)=p=5$, the model's degrees of freedom.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$H^2=X(X^\top X)^{-1}X^\top X(X^\top X)^{-1}X^\top=H$: projecting twice changes nothing. A projection's eigenvalues are 0 or 1, so its trace counts the dimension it projects onto, $p$. That's why the residual variance is estimated with $n-p$ in the denominator: the residual lives in an $(n-p)$-dimensional space.

### The thinking move

Projections are idempotent; trace = rank for projections.

### The trap

Thinking $\text{tr}(H)=n$.

### Variation

For ridge regression, what replaces $p$? (The effective degrees of freedom $\sum\frac{\sigma_i^2}{\sigma_i^2+\lambda}$.)

</details>

---

[← Line through the origin](../easy/line-through-the-origin.md) · [Linear Algebra (through ML) index](../../README.md) · [Why residuals sum to zero →](why-residuals-sum-to-zero.md)
