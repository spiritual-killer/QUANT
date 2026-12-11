# The Gaussian covariance MLE

**Linear Algebra (through ML)** › [Matrix calculus for ML](../README.md) › **Medium** · problem 46 of 50  
Thinking moves: [Calculus & optimality conditions](../../../thinking-moves.md#move-calc)

<div class="ascent-progress"></div>

## Problem

Using $\nabla_\Sigma\log\det\Sigma=\Sigma^{-1}$ and $\nabla_\Sigma\,\text{tr}(\Sigma^{-1}S)=-\Sigma^{-1}S\Sigma^{-1}$, find the MLE of the covariance of a zero-mean Gaussian.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

The log-likelihood is $-\frac n2\log\det\Sigma-\frac n2\text{tr}(\Sigma^{-1}S)$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Set the gradient to zero.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$\hat\Sigma=S=\frac1n\sum x_ix_i^\top$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$-\frac n2\Sigma^{-1}+\frac n2\Sigma^{-1}S\Sigma^{-1}=0$ gives $\Sigma=S$. The MLE divides by $n$, not $n-1$, so it's biased. When $n<d$, $S$ is singular, which is why shrinkage estimators (Ledoit–Wolf) matter in finance.

### The thinking move

Matrix calculus via trace identities.

### The trap

Using an unbiased-estimator intuition for the MLE.

### Variation

With an unknown mean as well? (Same $S$, but centred at $\bar x$.)

</details>

---

[← The logistic regression gradient](the-logistic-regression-gradient.md) · [Linear Algebra (through ML) index](../../README.md) · [Ridge in closed form →](ridge-in-closed-form.md)
