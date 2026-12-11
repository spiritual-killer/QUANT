# Predicting a quantile

**ML & DL** › [Losses, metrics & calibration](../README.md) › **Hard** · problem 30 of 100  
Thinking moves: [Calculus & optimality conditions](../../../thinking-moves.md#move-calc)

<div class="ascent-progress"></div>

## Problem

You want a model whose predictions are the 90th percentile of delivery time. What loss should you train with, and why does it work?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

At the optimum, the marginal costs of moving up and down balance.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

The derivative is $-\tau P(y>c)+(1-\tau)P(y<c)=0$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

The pinball (quantile) loss with $\tau=0.9$: under-predictions cost $0.9\times$ error, over-predictions cost $0.1\times$ error.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Setting the derivative to zero gives $P(y<c)=\tau$, the $\tau$-quantile. Asymmetric costs move the optimum from the median to a quantile. This is how prediction intervals are learned directly, and it's natural for risk measures like VaR.

### The thinking move

Asymmetric linear loss ↔ quantile.

### The trap

Predicting the mean and adding a fixed margin.

### Variation

Which loss gives the conditional mode? (In the limit, 0–1 loss on a shrinking window.)

</details>

---

[← The F1-optimal threshold](the-f1-optimal-threshold.md) · [ML & DL index](../../README.md) · [Bernoulli MLE →](../../probabilistic-ml/easy/bernoulli-mle.md)
