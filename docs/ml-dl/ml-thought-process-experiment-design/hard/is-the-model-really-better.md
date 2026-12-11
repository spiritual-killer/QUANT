# Is the model really better?

**ML & DL** › [ML thought process & experiment design](../README.md) › **Hard** · problem 100 of 100  
Thinking moves: [Diagnosis & experiment design](../../../thinking-moves.md#move-diag) · [Approximation & scale](../../../thinking-moves.md#move-approx)

<div class="ascent-progress"></div>

## Problem

Two models differ by 0.3% accuracy in 5-fold CV, and the fold-to-fold standard deviation of the difference is 1%. Is model A better? How would you test it properly?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Paired differences remove fold difficulty.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

The standard error of the mean difference is $1\%/\sqrt5$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

There's no evidence: $t=0.3/(1/\sqrt5)\approx0.67$. Use a paired test on the same folds (or repeated CV with a corrected t-test), and remember that folds overlap, so naive tests are overconfident.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The mean difference is under one standard error. Even this paired calculation is optimistic, because CV folds share training data, so the differences are correlated (the Nadeau–Bengio correction inflates the variance). Small differences need bigger evaluation sets or repeated runs with different seeds.

### The thinking move

Use paired comparisons and honest variance estimates.

### The trap

Declaring a winner based on the mean alone.

### Variation

What else besides data splits causes run-to-run variance in deep learning? (Seeds for initialisation and data order: measure it.)

</details>

---

[← Overfitting in backtests](overfitting-in-backtests.md) · [ML & DL index](../../README.md)
