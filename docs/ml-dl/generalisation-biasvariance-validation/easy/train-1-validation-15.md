# Train 1%, validation 15%

**ML & DL** › [Generalisation, bias–variance & validation](../README.md) › **Easy** · problem 1 of 100  
Thinking moves: [Diagnosis & experiment design](../../../thinking-moves.md#move-diag) · [Decompose into simpler parts](../../../thinking-moves.md#move-dec)

<div class="ascent-progress"></div>

## Problem

Your classifier has 1% training error and 15% validation error. Human error on the task is about 2%. Diagnose the problem and name three fixes in order of what you'd try first.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Compare the train–validation gap with the train–human gap.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Which gap is large?

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

High variance (overfitting). Fixes: more data or augmentation, stronger regularisation (weight decay, dropout, early stopping), a smaller or simpler model.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Training error is near the human level, so bias is small. The 14-point gap to validation is variance: the model memorises noise particular to the training set. Fixes either add information (data), restrict the hypothesis class (regularisation, a smaller model) or average over many fits (ensembles). Read the gaps: human→train is avoidable bias, and train→validation is variance.

### The thinking move

Decompose the error into gaps and attack the largest.

### The trap

Making the model bigger.

### Variation

If validation and test errors also differed by 8 points, what would that suggest? (The validation set doesn't match the test distribution, or you overfit to the validation set through tuning.)

</details>

---

[ML & DL index](../../README.md) · [Train 20%, validation 21% →](train-20-validation-21.md)
