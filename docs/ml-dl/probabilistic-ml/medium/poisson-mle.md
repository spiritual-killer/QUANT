# Poisson MLE

**ML & DL** › [Probabilistic ML](../README.md) › **Medium** · problem 35 of 100  
Thinking moves: [Calculus & optimality conditions](../../../thinking-moves.md#move-calc)

<div class="ascent-progress"></div>

## Problem

Counts of daily trades in a rare instrument were $2,0,3,1$. Assuming Poisson, find the MLE of the rate and the probability of a zero-trade day under it.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

The log-likelihood is $\sum[x_i\log\lambda-\lambda]$ + const.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

The derivative gives $\hat\lambda=\bar x$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$\hat\lambda=1.5$; $P(0)=e^{-1.5}\approx0.22$.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The sample mean is $1.5$. Under the model, $P(0)\approx0.22$ against an observed 1/4: consistent. With only 4 days, though, the rate's standard error is about $\sqrt{1.5/4}\approx0.6$. Always pair a point estimate with its uncertainty.

### The thinking move

Sufficient statistics: for the Poisson, only the total count matters.

### The trap

Ignoring overdispersion. If the variance far exceeds the mean, the Poisson is wrong.

### Variation

The sample variance here is about 1.67; does that challenge the model? (Not with $n=4$.)

</details>

---

[← MAP with a Beta prior](map-with-a-beta-prior.md) · [ML & DL index](../../README.md) · [Uncertainty away from the data →](uncertainty-away-from-the-data.md)
