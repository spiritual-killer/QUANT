# Rayleigh quotient and PCA

**Linear Algebra (through ML)** › [Eigenvalues & PCA](../README.md) › **Hard** · problem 18 of 50  
Thinking moves: [Linear-algebra structure](../../../thinking-moves.md#move-lina) · [Calculus & optimality conditions](../../../thinking-moves.md#move-calc)

<div class="ascent-progress"></div>

## Problem

Prove that $\max_{\|x\|=1}x^\top\Sigma x=\lambda_{\max}(\Sigma)$ for symmetric $\Sigma$, and explain why this is exactly the first step of PCA.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Write $x$ in the orthonormal eigenbasis.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$x^\top\Sigma x=\sum\lambda_ic_i^2$ with $\sum c_i^2=1$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Lagrange gives $\Sigma x=\lambda x$; the objective at an eigenvector is $\lambda$, so the max is $\lambda_{\max}$.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

In the eigenbasis the objective is a weighted average of eigenvalues with weights $c_i^2$, which is maximised by putting all the weight on $\lambda_{\max}$. $x^\top\Sigma x$ is the variance of the data projected on $x$, so the direction of maximum variance is the top eigenvector. The next PCs follow by maximising over directions orthogonal to the earlier ones (Courant–Fischer).

### The thinking move

Change to the eigenbasis turns quadratic forms into weighted averages.

### The trap

Forgetting the unit-norm constraint, without which the objective is unbounded.

### Variation

What is $\min_{\|x\|=1}x^\top\Sigma x$, and what does it mean for data? ($\lambda_{\min}$: the flattest direction, useful for spotting near-linear dependencies.)

</details>

---

[← Stationary distribution as an eigenvector](../medium/stationary-distribution-as-an-eigenvector.md) · [Linear Algebra (through ML) index](../../README.md) · [A rank-one update →](a-rank-one-update.md)
