# Conditioning in least squares

**Linear Algebra (through ML)** › [SVD & low-rank structure](../README.md) › **Medium** · problem 27 of 50  
Thinking moves: [Linear-algebra structure](../../../thinking-moves.md#move-lina) · [Diagnosis & experiment design](../../../thinking-moves.md#move-diag)

<div class="ascent-progress"></div>

## Problem

A design matrix has singular values $100$ and $0.1$. What is its condition number, and roughly how much can a 0.1% relative error in $y$ be amplified in the OLS solution?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

$\kappa=\sigma_{\max}/\sigma_{\min}$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Relative error in $w\lesssim\kappa\times$ relative error in $y$ for consistent systems.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$\kappa=1000$; up to about 100% relative error (worst case $\kappa\times$).

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$\kappa=1000$. Noise along the weak singular direction is divided by $0.1$, so tiny perturbations swing the coefficients. Unstable coefficients under multicollinearity are this phenomenon, and ridge regression fixes it by flooring the effective $\sigma_{\min}$.

### The thinking move

Small singular values = directions where the data barely constrains the solution.

### The trap

Trusting coefficient signs in highly collinear regressions.

### Variation

What does ridge with $\lambda=1$ do to the weak direction's gain $\sigma/(\sigma^2+\lambda)$? (It drops from 10 to about 0.099.)

</details>

---

[← SVD and PCA](svd-and-pca.md) · [Linear Algebra (through ML) index](../../README.md) · [The parameter count of LoRA →](../hard/the-parameter-count-of-lora.md)
