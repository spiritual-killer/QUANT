# Evaluating fraud models

**ML & DL** › [ML thought process & experiment design](../README.md) › **Easy** · problem 93 of 100  
Thinking moves: [Diagnosis & experiment design](../../../thinking-moves.md#move-diag)

<div class="ascent-progress"></div>

## Problem

Fraud is 1% of transactions. How would you split the data and which metrics would you report?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Random splits can leak the same customer into train and test.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

What does the fraud team actually decide on?

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Split by time (or at least stratified, with no customer overlap); report precision–recall (PR-AUC), recall at a fixed precision or alert budget, and expected cost.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Fraud patterns drift and customers repeat, so a time-based split prevents optimistic leakage. Metrics should match the operational decision: the alert budget (how many cases investigators can review) defines the threshold, and recall at that budget is what matters. Ground truth may also arrive late (chargebacks), which complicates labels.

### The thinking move

Make the evaluation mirror the decision process.

### The trap

Reporting accuracy or ROC-AUC only.

### Variation

Why might you weight errors by transaction amount? (Missing a large fraud costs more.)

</details>

---

[← Start with a baseline](start-with-a-baseline.md) · [ML & DL index](../../README.md) · [Is the A/B lift real? →](../medium/is-the-ab-lift-real.md)
