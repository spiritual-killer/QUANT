# Gaussian MLE

**ML & DL** › [Probabilistic ML](../README.md) › **Easy** · problem 32 of 100  
Thinking moves: [Calculus & optimality conditions](../../../thinking-moves.md#move-calc) · [Diagnosis & experiment design](../../../thinking-moves.md#move-diag)

<div class="ascent-progress"></div>

## Problem

For iid $N(\mu,\sigma^2)$ data, what are the MLEs of $\mu$ and $\sigma^2$, and is the variance MLE unbiased?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Differentiate the log-likelihood with respect to $\mu$, then $\sigma^2$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$E\left[\sum(x_i-\bar x)^2\right]=(n-1)\sigma^2$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$\hat\mu=\bar x$; $\hat\sigma^2=\frac1n\sum(x_i-\bar x)^2$, which is biased low by the factor $\frac{n-1}n$.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Centring at $\bar x$ (which is fitted to the same data) uses up one degree of freedom, so the residuals are smaller on average than true deviations. Hence the $n-1$ correction. MLEs are consistent but not necessarily unbiased.

### The thinking move

Fitting parameters consumes degrees of freedom.

### The trap

Thinking the MLE is always unbiased.

### Variation

Is the MLE of $\sigma$ (not $\sigma^2$) unbiased with $n-1$? (No; Jensen says $E[s]<\sigma$.)

</details>

---

[← Bernoulli MLE](bernoulli-mle.md) · [ML & DL index](../../README.md) · [Naive Bayes spam →](naive-bayes-spam.md)
