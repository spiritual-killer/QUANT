# Ridge is always solvable

**Linear Algebra (through ML)** › [Projections & least squares](../README.md) › **Medium** · problem 6 of 50  
Thinking moves: [Linear-algebra structure](../../../thinking-moves.md#move-lina)

<div class="ascent-progress"></div>

## Problem

Show that $X^\top X+\lambda I$ is invertible for any $\lambda>0$, even if $X$ has more columns than rows. What are its eigenvalues?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

$X^\top X$ is positive semidefinite.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Adding $\lambda I$ shifts every eigenvalue by $\lambda$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Its eigenvalues are $\sigma_i^2+\lambda\ge\lambda>0$.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

For any $v$, $v^\top(X^\top X+\lambda I)v=\|Xv\|^2+\lambda\|v\|^2>0$, so the matrix is positive definite and invertible. Its eigenvalues are the squared singular values plus $\lambda$. Ridge fixes ill-conditioning by lifting the small eigenvalues, the directions where data carries little information.

### The thinking move

Regularisation = eigenvalue shift.

### The trap

Believing ridge needs $n>p$.

### Variation

The condition number with $\sigma_{\max}^2=100$, $\sigma_{\min}^2=0$ and $\lambda=1$? (101)

</details>

---

[← Why residuals sum to zero](why-residuals-sum-to-zero.md) · [Linear Algebra (through ML) index](../../README.md) · [Margin as a distance →](margin-as-a-distance.md)
