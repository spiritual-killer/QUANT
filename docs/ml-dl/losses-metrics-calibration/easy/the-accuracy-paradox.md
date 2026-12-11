# The accuracy paradox

**ML & DL** › [Losses, metrics & calibration](../README.md) › **Easy** · problem 22 of 100  
Thinking moves: [Diagnosis & experiment design](../../../thinking-moves.md#move-diag)

<div class="ascent-progress"></div>

## Problem

99% of transactions are legitimate. A model that predicts "legitimate" for everything has 99% accuracy. Why is it useless, and what would you report instead?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

What's the recall on fraud?

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Accuracy is dominated by the majority class.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

It catches zero fraud (recall 0). Report precision and recall, PR-AUC, or cost-weighted metrics.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

On imbalanced data, accuracy rewards predicting the base rate. Metrics focused on the rare positive class (recall, precision, PR curves) show the real behaviour. Pick the metric that reflects the decision's costs.

### The thinking move

Ask "what does a trivial baseline score?"

### The trap

Celebrating 99% accuracy.

### Variation

Why is ROC-AUC sometimes misleadingly high on very imbalanced data? (The FPR denominator is huge, so many false positives barely move it; PR-AUC exposes them.)

</details>

---

[← Precision, recall, F1](precision-recall-f1.md) · [ML & DL index](../../README.md) · [The best constant predictor →](the-best-constant-predictor.md)
