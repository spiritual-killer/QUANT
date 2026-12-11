# Is the A/B lift real?

**ML & DL** › [ML thought process & experiment design](../README.md) › **Medium** · problem 94 of 100  
Thinking moves: [Approximation & scale](../../../thinking-moves.md#move-approx) · [Diagnosis & experiment design](../../../thinking-moves.md#move-diag)

<div class="ascent-progress"></div>

## Problem

A new model raises conversion from 5.0% to 5.5% in an A/B test with 10,000 users per arm. Is the difference significant at the 5% level?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

The standard error of the difference is $\sqrt{2\cdot0.05\cdot0.95/10000}$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

That's about 0.31%.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

No: $z\approx1.62<1.96$.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$z=0.5/0.31\approx1.6$, p-value about 0.1. A 10% relative lift sounds big, but with these sample sizes it's within noise. You'd need about 31,000 users per arm for 80% power to detect this lift reliably.

### The thinking move

Compute the standard error before celebrating a lift.

### The trap

Peeking repeatedly and stopping when $p<0.05$, which inflates false positives.

### Variation

What sample size gives 80% power for 5% → 5.5%? (About 31,000 per arm.)

</details>

---

[← Evaluating fraud models](../easy/evaluating-fraud-models.md) · [ML & DL index](../../README.md) · [Cross-validation for time series →](cross-validation-for-time-series.md)
