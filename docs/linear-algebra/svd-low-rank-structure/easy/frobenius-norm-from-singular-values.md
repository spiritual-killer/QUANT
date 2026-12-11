# Frobenius norm from singular values

**Linear Algebra (through ML)** › [SVD & low-rank structure](../README.md) › **Easy** · problem 23 of 50  
Thinking moves: [Linear-algebra structure](../../../thinking-moves.md#move-lina)

<div class="ascent-progress"></div>

## Problem

A matrix has singular values $3$ and $4$ (and the rest zero). What are its Frobenius and spectral norms?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

$\|A\|_F^2=\sum\sigma_i^2$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

The spectral norm is $\sigma_{\max}$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Frobenius $5$; spectral $4$.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$\|A\|_F=\sqrt{9+16}=5$ and $\|A\|_2=4$. Both norms are invariant under rotations, so they depend only on the singular values. The Frobenius norm is the total energy, and the spectral norm is the single worst-case stretch.

### The thinking move

Express rotation-invariant quantities through singular values.

### The trap

Computing entry-wise when you already know the singular values.

### Variation

What is the nuclear norm, and why is it used in matrix completion? ($\sum\sigma_i=7$; it's the convex surrogate for rank.)

</details>

---

[← Storing a low-rank matrix](storing-a-low-rank-matrix.md) · [Linear Algebra (through ML) index](../../README.md) · [Best rank-one approximation →](../medium/best-rank-one-approximation.md)
