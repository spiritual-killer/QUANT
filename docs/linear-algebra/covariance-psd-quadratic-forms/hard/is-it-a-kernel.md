# Is it a kernel?

**Linear Algebra (through ML)** › [Covariance, PSD & quadratic forms](../README.md) › **Hard** · problem 38 of 50  
Thinking moves: [Extremes, bounds & worst case](../../../thinking-moves.md#move-ext)

<div class="ascent-progress"></div>

## Problem

Is $k(x,y)=\|x-y\|^2$ a valid (positive semidefinite) kernel? Prove or disprove.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

A kernel's Gram matrix must be PSD for every finite set of points.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Try two points.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

No. For two distinct points the Gram matrix $\begin{pmatrix}0&d\\d&0\end{pmatrix}$ has eigenvalue $-d<0$.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

With $d=\|x-y\|^2>0$, the Gram matrix has eigenvalues $\pm d$, so it isn't PSD. Squared distance is a *dissimilarity*. The Gaussian kernel $e^{-\gamma\|x-y\|^2}$ turns it into a valid similarity. Kernel validity is a positive-semidefiniteness question you can attack with tiny counterexamples.

### The thinking move

Disprove with the smallest counterexample.

### The trap

Assuming any symmetric function of two points is a kernel.

### Variation

Is $k(x,y)=(x^\top y+1)^2$ valid? (Yes: it's an inner product of explicit polynomial features.)

</details>

---

[← Sampling correlated normals](../medium/sampling-correlated-normals.md) · [Linear Algebra (through ML) index](../../README.md) · [Conditional variance via the Schur complement →](conditional-variance-via-the-schur-complement.md)
