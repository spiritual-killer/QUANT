# Sampling correlated normals

**Linear Algebra (through ML)** › [Covariance, PSD & quadratic forms](../README.md) › **Medium** · problem 37 of 50  
Thinking moves: [Linear-algebra structure](../../../thinking-moves.md#move-lina)

<div class="ascent-progress"></div>

## Problem

You have independent $Z_1,Z_2\sim N(0,1)$. Using a Cholesky factorisation, generate $(X_1,X_2)$ with unit variances and correlation $\rho$.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Find lower-triangular $L$ with $LL^\top=\Sigma$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$L=\begin{pmatrix}1&0\\\rho&\sqrt{1-\rho^2}\end{pmatrix}$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$X_1=Z_1$ and $X_2=\rho Z_1+\sqrt{1-\rho^2}Z_2$.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$X=LZ$ has covariance $LL^\top=\Sigma$. Any square root of $\Sigma$ works, and Cholesky is the cheapest. This is how Monte Carlo engines simulate correlated asset returns.

### The thinking move

A linear map sends covariance $I$ to $LL^\top$.

### The trap

Using $\Sigma Z$ instead of $LZ$.

### Variation

Is the symmetric square root $\Sigma^{1/2}$ also valid? (Yes, since its square is $\Sigma$, just more expensive to compute.)

</details>

---

[← Conditioning a Gaussian](conditioning-a-gaussian.md) · [Linear Algebra (through ML) index](../../README.md) · [Is it a kernel? →](../hard/is-it-a-kernel.md)
