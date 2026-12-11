# The price of confidence

**ML & DL** › [Losses, metrics & calibration](../README.md) › **Medium** · problem 25 of 100  
Thinking moves: [Extremes, bounds & worst case](../../../thinking-moves.md#move-ext)

<div class="ascent-progress"></div>

## Problem

For a balanced binary task, what log-loss does always predicting 0.5 give? What is the loss on one example where you predict 0.99 and are wrong?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Log-loss $=-\ln(\text{probability assigned to the true class})$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

The true class got $0.01$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$\ln2\approx0.693$ per example; $\ln100\approx4.6$ for the confident mistake.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

One confidently wrong prediction costs as much as about 7 coin-flip predictions. Log-loss is a *proper scoring rule*: it's minimised by reporting your true beliefs, and it severely punishes overconfidence. In trading terms, it's the log of the wealth multiplier from betting your probabilities.

### The thinking move

Proper scoring rules reward honest probabilities.

### The trap

Clipping predictions to 0 or 1, which gives infinite loss on any mistake.

### Variation

Is the Brier score also proper, and how does it treat the same mistake? (Yes. It gives $0.99^2\approx0.98$, a bounded penalty.)

</details>

---

[← Computing AUC by hand](computing-auc-by-hand.md) · [ML & DL index](../../README.md) · [Thresholds from costs →](thresholds-from-costs.md)
