# Is the model calibrated?

**ML & DL** › [Losses, metrics & calibration](../README.md) › **Medium** · problem 27 of 100  
Thinking moves: [Diagnosis & experiment design](../../../thinking-moves.md#move-diag)

<div class="ascent-progress"></div>

## Problem

On 100 cases where your model predicted 0.8, only 60 were positive. What does this mean, and how would you fix it without retraining the whole model?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Calibration means: among predictions of $p$, a fraction $p$ are positive.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Fit a monotone map from scores to observed frequencies.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

The model is overconfident. Recalibrate on held-out data with Platt scaling, temperature scaling or isotonic regression.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Temperature scaling divides the logits by $T>1$ to soften overconfident outputs. It keeps the ranking (so AUC is unchanged) while fixing probabilities. Isotonic regression is more flexible but needs more data. Modern deep nets are often overconfident, which is why this step matters before using probabilities for decisions.

### The thinking move

Separate ranking quality from probability quality.

### The trap

Assuming high accuracy implies good calibration.

### Variation

Is 60 out of 100 significantly different from 80? (Yes: the standard error is 4%, so it's 5 standard errors away.)

</details>

---

[← Thresholds from costs](thresholds-from-costs.md) · [ML & DL index](../../README.md) · [Why not MSE for classification? →](../hard/why-not-mse-for-classification.md)
