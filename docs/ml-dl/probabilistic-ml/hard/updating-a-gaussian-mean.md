# Updating a Gaussian mean

**ML & DL** › [Probabilistic ML](../README.md) › **Hard** · problem 40 of 100  
Thinking moves: [Bayes & odds](../../../thinking-moves.md#move-bayes)

<div class="ascent-progress"></div>

## Problem

Prior $\mu\sim N(0,1)$. You observe one $x=2$ from $N(\mu,1)$. Find the posterior, and then the posterior after a second observation $x=4$.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Precisions add: posterior precision = prior precision + data precision.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

The posterior mean is a precision-weighted average.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

After one: $N(1,\tfrac12)$. After two: $N(2,\tfrac13)$.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

After one observation the precision is $1+1=2$ and the mean is $\frac{0\cdot1+2\cdot1}{2}=1$. After two, the precision is 3 and the mean is $\frac{2+4}{3}=2$. Bayesian updating of Gaussians is just precision-weighted averaging, the same structure as inverse-variance portfolios and the Kalman filter.

### The thinking move

Precisions add; means average by precision.

### The trap

Averaging variances instead of precisions.

### Variation

After $n$ observations with mean $\bar x$? ($N\left(\frac{n\bar x}{n+1},\frac1{n+1}\right)$)

</details>

---

[← The ELBO identity](the-elbo-identity.md) · [ML & DL index](../../README.md) · [Gini impurity →](../../trees-ensembles-kernels/easy/gini-impurity.md)
