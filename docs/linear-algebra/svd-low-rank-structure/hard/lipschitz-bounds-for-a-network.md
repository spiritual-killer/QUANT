# Lipschitz bounds for a network

**Linear Algebra (through ML)** › [SVD & low-rank structure](../README.md) › **Hard** · problem 30 of 50  
Thinking moves: [Extremes, bounds & worst case](../../../thinking-moves.md#move-ext)

<div class="ascent-progress"></div>

## Problem

A network applies $W_1$, ReLU, $W_2$, ReLU, $W_3$, with spectral norms $2$, $3$ and $0.5$. Give an upper bound on its Lipschitz constant (in the $\ell_2$ norm).

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

ReLU is 1-Lipschitz.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Compose the bounds: $\|f(x)-f(y)\|\le\prod\|W_i\|_2\|x-y\|$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$2\cdot3\cdot0.5=3$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Each linear layer stretches distances by at most its top singular value, and ReLU never stretches. Multiplying gives 3. This bound drives spectral normalisation (GAN stability) and certified robustness. It's often loose, because the worst directions of different layers rarely line up.

### The thinking move

Composition multiplies worst-case gains.

### The trap

Adding the norms instead of multiplying.

### Variation

Why is the product bound loose for most inputs? (The top singular directions of successive layers aren't aligned, and ReLU zeroes some coordinates.)

</details>

---

[← Degrees of freedom of a low-rank matrix](degrees-of-freedom-of-a-low-rank-matrix.md) · [Linear Algebra (through ML) index](../../README.md) · [Is it positive definite? →](../../covariance-psd-quadratic-forms/easy/is-it-positive-definite.md)
