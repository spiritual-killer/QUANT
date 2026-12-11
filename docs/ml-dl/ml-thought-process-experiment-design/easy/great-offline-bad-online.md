# Great offline, bad online

**ML & DL** › [ML thought process & experiment design](../README.md) › **Easy** · problem 91 of 100  
Thinking moves: [Diagnosis & experiment design](../../../thinking-moves.md#move-diag)

<div class="ascent-progress"></div>

## Problem

A model has excellent offline validation metrics but performs poorly once deployed. Name the three most likely causes you'd investigate first.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Ask whether each feature was really available, in the same form, at decision time.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Compare live feature distributions with training ones.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

(1) Leakage (features unavailable at prediction time). (2) Train/serve skew (different preprocessing or feature pipelines). (3) Distribution shift between the validation period and live traffic.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Reproduce the online prediction for a sample of logged requests and compare it feature by feature with the offline pipeline. Mismatches point to skew. Features that "know the future" point to leakage. Shifted inputs point to drift. Offline evaluation is only as good as its faithfulness to deployment.

### The thinking move

Audit the gap between the experiment and reality.

### The trap

Retuning hyperparameters.

### Variation

How would you set up validation to catch drift in advance? (Validate on the most recent time period, never a random split.)

</details>

---

[← Equivariance versus invariance](../../architectures-cnns-sequence-models-transformers/hard/equivariance-versus-invariance.md) · [ML & DL index](../../README.md) · [Start with a baseline →](start-with-a-baseline.md)
