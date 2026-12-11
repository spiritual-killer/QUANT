# Ridge in closed form

**Linear Algebra (through ML)** › [Matrix calculus for ML](../README.md) › **Medium** · problem 47 of 50  
Thinking moves: [Linear-algebra structure](../../../thinking-moves.md#move-lina) · [Calculus & optimality conditions](../../../thinking-moves.md#move-calc)

<div class="ascent-progress"></div>

## Problem

Derive the minimiser of $\|Xw-y\|^2+\lambda\|w\|^2$, and express the solution in the SVD basis of $X$.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Set the gradient $2X^\top(Xw-y)+2\lambda w$ to zero.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Substitute $X=U\Sigma V^\top$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$w=(X^\top X+\lambda I)^{-1}X^\top y=\sum_i\frac{\sigma_i}{\sigma_i^2+\lambda}(u_i^\top y)\,v_i$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Each singular direction is fitted with gain $\frac{\sigma_i}{\sigma_i^2+\lambda}$ instead of OLS's $1/\sigma_i$. Strong directions ($\sigma_i^2\gg\lambda$) are almost untouched, and weak ones are shrunk toward zero. Ridge is a smooth, spectral version of "drop the noisy components".

### The thinking move

Write estimators as spectral filters.

### The trap

Thinking ridge shrinks every coefficient by the same factor.

### Variation

What spectral filter does PCA regression with $k$ components apply? (Gain $1/\sigma_i$ for $i\le k$, 0 otherwise: a hard cutoff.)

</details>

---

[← The Gaussian covariance MLE](the-gaussian-covariance-mle.md) · [Linear Algebra (through ML) index](../../README.md) · [The softmax Jacobian →](../hard/the-softmax-jacobian.md)
