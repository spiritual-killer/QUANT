# Train 20%, validation 21%

**ML & DL** › [Generalisation, bias–variance & validation](../README.md) › **Easy** · problem 2 of 100  
Thinking moves: [Diagnosis & experiment design](../../../thinking-moves.md#move-diag)

<div class="ascent-progress"></div>

## Problem

Training error 20%, validation error 21%, human error 2%. Diagnose and propose fixes.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

The train–validation gap is tiny.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

The train–human gap is large.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

High bias (underfitting): use a bigger or more expressive model, better features, longer training, less regularisation.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The model can't even fit the training data, so more data won't help much. The learning curves have already met at a high error. Increase capacity or improve the representation. Adding data fixes variance, not bias.

### The thinking move

Know which fix targets which component of the error.

### The trap

Collecting more data for an underfitting model.

### Variation

You reduce training error to 3% and validation rises to 12%. What now? (You've traded bias for variance; now regularise.)

</details>

---

[← Train 1%, validation 15%](train-1-validation-15.md) · [ML & DL index](../../README.md) · [Cost of k-fold CV →](cost-of-k-fold-cv.md)
