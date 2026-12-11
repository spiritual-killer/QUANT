# Bernoulli MLE

**ML & DL** › [Probabilistic ML](../README.md) › **Easy** · problem 31 of 100  
Thinking moves: [Calculus & optimality conditions](../../../thinking-moves.md#move-calc)

<div class="ascent-progress"></div>

## Problem

You see 7 heads in 10 flips. What is the MLE of $p$? Derive it.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Maximise $\log L=7\log p+3\log(1-p)$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Set the derivative to zero.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$0.7$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$\frac7p-\frac3{1-p}=0$ gives $p=0.7$. The MLE matches the observed frequency, which is the principle that "the best parameter makes the data most typical". It ignores any prior, so with 3 heads in 3 flips it claims $p=1$.

### The thinking move

Log-likelihood, derivative, zero.

### The trap

Maximising the likelihood without taking logs (same answer, messier algebra).

### Variation

What's the standard error of the estimate? ($\sqrt{0.7\cdot0.3/10}\approx0.145$)

</details>

---

[← Predicting a quantile](../../losses-metrics-calibration/hard/predicting-a-quantile.md) · [ML & DL index](../../README.md) · [Gaussian MLE →](gaussian-mle.md)
