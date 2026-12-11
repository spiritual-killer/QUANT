# What bagging can't fix

**ML & DL** › [Trees, ensembles & kernels](../README.md) › **Easy** · problem 43 of 100  
Thinking moves: [Decompose into simpler parts](../../../thinking-moves.md#move-dec)

<div class="ascent-progress"></div>

## Problem

Does bagging reduce bias, variance or both? Which base models benefit most?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Averaging leaves the expected prediction roughly unchanged.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

What does averaging do to noise?

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Mainly variance. High-variance, low-bias models (deep trees) benefit most; stable models like linear regression gain little.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Each bootstrap model has about the same bias, so the average keeps it, but independent-ish errors partly cancel. Bagging a stable learner averages near-identical models. Match the ensemble method to the error component: bagging for variance, boosting for bias.

### The thinking move

Map techniques to error components.

### The trap

Bagging linear models to fix underfitting.

### Variation

About what fraction of the original points appear in each bootstrap sample? ($1-1/e\approx63.2\%$)

</details>

---

[← Why random forests subsample features](why-random-forests-subsample-features.md) · [ML & DL index](../../README.md) · [Information gain →](../medium/information-gain.md)
