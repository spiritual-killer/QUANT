# Noisy features shrink slopes

**ML & DL** › [Linear & logistic regression](../README.md) › **Hard** · problem 20 of 100  
Thinking moves: [Decompose into simpler parts](../../../thinking-moves.md#move-dec)

<div class="ascent-progress"></div>

## Problem

The true relationship is $y=2x+\varepsilon$, but you observe $\tilde x=x+u$, where $\text{Var}(x)=4$, $\text{Var}(u)=1$ and $u$ is independent noise. What slope does OLS of $y$ on $\tilde x$ estimate?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

$\text{Cov}(\tilde x,y)=2\text{Var}(x)$ and $\text{Var}(\tilde x)=\text{Var}(x)+\text{Var}(u)$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

The reliability ratio is $\frac{4}{5}$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$2\cdot\frac{4}{4+1}=1.6$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Measurement error in the input inflates its variance without adding covariance, so the slope is attenuated toward zero. Noise in $y$ only adds variance, but noise in $x$ causes *bias*. In finance, noisy signals give betas that look weaker than they are.

### The thinking move

Track which variances and covariances noise touches.

### The trap

Assuming more data fixes attenuation. It doesn't, because it's a bias.

### Variation

How could you correct it? (With a second independent measurement as an instrument, or by dividing by an estimate of the reliability.)

</details>

---

[← Leave-one-out for free](leave-one-out-for-free.md) · [ML & DL index](../../README.md) · [Precision, recall, F1 →](../../losses-metrics-calibration/easy/precision-recall-f1.md)
