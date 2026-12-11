# Covariance matrices are PSD

**Linear Algebra (through ML)** › [Covariance, PSD & quadratic forms](../README.md) › **Easy** · problem 32 of 50  
Thinking moves: [Linear-algebra structure](../../../thinking-moves.md#move-lina)

<div class="ascent-progress"></div>

## Problem

Prove that every covariance matrix is positive semidefinite.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

What is the variance of a linear combination $a^\top X$?

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Variances are non-negative.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$a^\top\Sigma a=\text{Var}(a^\top X)\ge0$.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$\text{Var}(a^\top X)=a^\top\Sigma a$, and variance can't be negative, so $\Sigma$ is PSD. A zero eigenvalue means some combination of features is constant: a linear dependency. That's why near-zero eigenvalues of a covariance matrix flag multicollinearity.

### The thinking move

Interpret a quadratic form as a variance.

### The trap

Trying to prove it entry by entry.

### Variation

When is the sample covariance of $n$ points in $d$ dimensions guaranteed to be singular? (When $n\le d$.)

</details>

---

[← Is it positive definite?](is-it-positive-definite.md) · [Linear Algebra (through ML) index](../../README.md) · [Mahalanobis distance →](mahalanobis-distance.md)
