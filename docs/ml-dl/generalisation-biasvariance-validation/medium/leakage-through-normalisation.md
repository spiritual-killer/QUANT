# Leakage through normalisation

**ML & DL** › [Generalisation, bias–variance & validation](../README.md) › **Medium** · problem 4 of 100  
Thinking moves: [Diagnosis & experiment design](../../../thinking-moves.md#move-diag)

<div class="ascent-progress"></div>

## Problem

You standardise features using the mean and standard deviation of the *whole* dataset, then split into train and test. Why is this a problem, and how big is the effect likely to be?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

What information about the test set does the scaler carry?

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Compare with selecting features using all the data.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Test-set statistics leak into training, which biases evaluation optimistically. Fit the scaler on training data only. The effect is usually small for scaling but large for target-dependent steps.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Any step fitted on data must be fitted on the training split only, then applied to the test split. For simple scaling with many samples the leak is mild. For target-aware steps (feature selection, target encoding, imputing with label-conditional statistics) it can inflate accuracy dramatically. Make the test set behave like future data you haven't seen.

### The thinking move

Ask: "Could this number have been computed at deployment time?"

### The trap

Treating preprocessing as harmless and outside the model.

### Variation

In time series, what's the analogous leak? (Using future values, such as centred moving averages, to build features for the past.)

</details>

---

[← Cost of k-fold CV](../easy/cost-of-k-fold-cv.md) · [ML & DL index](../../README.md) · [k in k-nearest neighbours →](k-in-k-nearest-neighbours.md)
