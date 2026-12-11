# Start with a baseline

**ML & DL** › [ML thought process & experiment design](../README.md) › **Easy** · problem 92 of 100  
Thinking moves: [Diagnosis & experiment design](../../../thinking-moves.md#move-diag)

<div class="ascent-progress"></div>

## Problem

Before training a deep model on a new tabular dataset, what baselines would you run, and why?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

What score does a trivial model get?

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

What does a strong classical model get?

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Predict the majority class or the mean; a linear or logistic model; a gradient-boosted tree model. They set a floor, catch bugs, and often win on tabular data.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Baselines calibrate your expectations: if the deep model can't beat logistic regression, something is wrong, or the extra complexity isn't worth it. Gradient-boosted trees are a strong default for tabular data. Always know what "good" means before optimising.

### The thinking move

Anchor results with trivial and strong baselines.

### The trap

Reporting a deep model's accuracy without context.

### Variation

What baseline makes sense for a time-series forecast? (The last value, or a seasonal naive forecast.)

</details>

---

[← Great offline, bad online](great-offline-bad-online.md) · [ML & DL index](../../README.md) · [Evaluating fraud models →](evaluating-fraud-models.md)
