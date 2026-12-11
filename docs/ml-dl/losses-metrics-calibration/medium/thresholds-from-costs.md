# Thresholds from costs

**ML & DL** › [Losses, metrics & calibration](../README.md) › **Medium** · problem 26 of 100  
Thinking moves: [Calculus & optimality conditions](../../../thinking-moves.md#move-calc) · [Bayes & odds](../../../thinking-moves.md#move-bayes)

<div class="ascent-progress"></div>

## Problem

A missed fraud (false negative) costs 10 times as much as a false alarm. With calibrated probabilities $p$, above what threshold should you flag a transaction?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Flag when the expected cost of not flagging exceeds that of flagging.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$10p>(1-p)\cdot1$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Flag if $p>1/11\approx0.09$.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Not flagging costs $10p$ in expectation, and flagging costs $1-p$. Flag when $p>1/11$. The 0.5 default assumes equal costs. Decisions should combine *calibrated probabilities* with *costs*: that separation of concerns is the whole point of probabilistic classifiers.

### The thinking move

Decision threshold = cost ratio.

### The trap

Using 0.5 by default.

### Variation

If the model isn't calibrated, what must you do first? (Calibrate it, or choose the threshold on validation data using actual costs.)

</details>

---

[← The price of confidence](the-price-of-confidence.md) · [ML & DL index](../../README.md) · [Is the model calibrated? →](is-the-model-calibrated.md)
