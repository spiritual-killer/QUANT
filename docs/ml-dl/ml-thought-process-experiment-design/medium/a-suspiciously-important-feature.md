# A suspiciously important feature

**ML & DL** › [ML thought process & experiment design](../README.md) › **Medium** · problem 96 of 100  
Thinking moves: [Diagnosis & experiment design](../../../thinking-moves.md#move-diag)

<div class="ascent-progress"></div>

## Problem

A churn model's top feature, with 90% of the importance, is "days since last support ticket closed". Accuracy is 99%. What do you suspect, and how do you check?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Would this feature have its value *before* the customer churned?

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Rebuild features as of a cutoff date.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Target leakage: the feature may be updated by the churn process itself (tickets closed at account closure). Check timestamps: was the value as of the prediction time?

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Leaked features look like miracles. Recompute every feature with point-in-time correctness (only data available before the prediction moment) and see whether the performance survives. Extreme single-feature importance plus unrealistic accuracy is the classic signature.

### The thinking move

Treat "too good to be true" as a bug report.

### The trap

Shipping the model.

### Variation

What's a general guard against leakage in pipelines? (Point-in-time feature stores and time-based splits.)

</details>

---

[← Cross-validation for time series](cross-validation-for-time-series.md) · [ML & DL index](../../README.md) · [Planning sample size →](planning-sample-size.md)
