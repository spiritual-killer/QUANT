# Separable data and logistic regression

**ML & DL** › [Linear & logistic regression](../README.md) › **Medium** · problem 15 of 100  
Thinking moves: [Extremes, bounds & worst case](../../../thinking-moves.md#move-ext) · [Diagnosis & experiment design](../../../thinking-moves.md#move-diag)

<div class="ascent-progress"></div>

## Problem

You fit unregularised logistic regression on perfectly linearly separable data. What happens to the weights, and how do you fix it?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Scaling up $w$ always makes every point more confidently correct.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Does the loss ever reach zero?

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$\|w\|\to\infty$ (no finite MLE); add $L_2$ regularisation or use early stopping.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

On separable data, multiplying a separating $w$ by $c>1$ lowers the loss, so the optimiser runs off to infinity, and the predicted probabilities become 0 or 1. Gradient descent does converge *in direction* to the max-margin separator. Regularisation gives a finite, calibrated solution.

### The thinking move

Check whether a minimiser exists before trusting an optimiser.

### The trap

Trusting probabilities near 0 or 1 from a separable fit.

### Variation

What's the direction gradient descent converges to? (The hard-margin SVM direction.)

</details>

---

[← Soft-thresholding](soft-thresholding.md) · [ML & DL index](../../README.md) · [Omitted variable bias →](omitted-variable-bias.md)
