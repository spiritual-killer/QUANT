# Conditional variance via the Schur complement

**Linear Algebra (through ML)** › [Covariance, PSD & quadratic forms](../README.md) › **Hard** · problem 39 of 50  
Thinking moves: [Conditioning & first step](../../../thinking-moves.md#move-cond) · [Linear-algebra structure](../../../thinking-moves.md#move-lina)

<div class="ascent-progress"></div>

## Problem

$(X_1,X_2)$ is Gaussian with covariance $\begin{pmatrix}4&2\\2&2\end{pmatrix}$. What is $\text{Var}(X_1\mid X_2)$?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

$\Sigma_{11}-\Sigma_{12}\Sigma_{22}^{-1}\Sigma_{21}$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$4-2\cdot\frac12\cdot2$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$2$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The Schur complement is $4-2=2$. It is the variance left after regressing $X_1$ on $X_2$. The same formula gives Gaussian-process posterior variances and appears in block matrix inversion.

### The thinking move

The Schur complement = conditional (residual) covariance.

### The trap

Using $\Sigma_{11}$ unchanged.

### Variation

What is the regression coefficient of $X_1$ on $X_2$? ($\Sigma_{12}/\Sigma_{22}=1$)

</details>

---

[← Is it a kernel?](is-it-a-kernel.md) · [Linear Algebra (through ML) index](../../README.md) · [Which matrix to invert? →](which-matrix-to-invert.md)
