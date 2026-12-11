# Mahalanobis distance

**Linear Algebra (through ML)** › [Covariance, PSD & quadratic forms](../README.md) › **Easy** · problem 33 of 50  
Thinking moves: [Geometry & pictures](../../../thinking-moves.md#move-geo) · [Linear-algebra structure](../../../thinking-moves.md#move-lina)

<div class="ascent-progress"></div>

## Problem

With covariance $\Sigma=\text{diag}(4,1)$ and mean 0, what is the Mahalanobis distance of $x=(2,1)$? Compare with the Euclidean distance.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

$d^2=x^\top\Sigma^{-1}x$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$\frac{4}{4}+\frac11$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$\sqrt2\approx1.41$ (Euclidean $\sqrt5\approx2.24$).

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$d=\sqrt{1+1}=\sqrt2$. Mahalanobis distance measures distance in units of standard deviation along each direction. It's the Euclidean distance after *whitening*, and it's the exponent in the Gaussian density.

### The thinking move

Whitening: transform so that the covariance becomes $I$.

### The trap

Using $\Sigma$ instead of $\Sigma^{-1}$.

### Variation

Which point is "farther" in Mahalanobis terms, $(2,0)$ or $(0,2)$? ($(0,2)$: distance 2 against 1.)

</details>

---

[← Covariance matrices are PSD](covariance-matrices-are-psd.md) · [Linear Algebra (through ML) index](../../README.md) · [Equicorrelation matrices →](../medium/equicorrelation-matrices.md)
