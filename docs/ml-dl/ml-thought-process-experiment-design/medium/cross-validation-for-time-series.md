# Cross-validation for time series

**ML & DL** › [ML thought process & experiment design](../README.md) › **Medium** · problem 95 of 100  
Thinking moves: [Diagnosis & experiment design](../../../thinking-moves.md#move-diag)

<div class="ascent-progress"></div>

## Problem

Why is shuffled k-fold CV wrong for forecasting, and what should you use?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Neighbouring time points are correlated.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

At deployment, do you ever have tomorrow's data?

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Shuffling trains on the future to predict the past (leakage via autocorrelation). Use walk-forward (expanding or rolling window) validation, with a gap between train and test.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Random folds put adjacent, nearly duplicate observations in both train and test, inflating scores, and they let models use future regime information. Walk-forward validation mimics real deployment. Adding a gap (embargo) prevents label overlap when targets span multiple periods, which is standard in quant research.

### The thinking move

Respect the arrow of time.

### The trap

Reporting shuffled-CV scores for a trading model.

### Variation

What is "purging" in financial CV? (Removing training samples whose label windows overlap the test period.)

</details>

---

[← Is the A/B lift real?](is-the-ab-lift-real.md) · [ML & DL index](../../README.md) · [A suspiciously important feature →](a-suspiciously-important-feature.md)
