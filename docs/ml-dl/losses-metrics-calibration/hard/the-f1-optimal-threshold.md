# The F1-optimal threshold

**ML & DL** › [Losses, metrics & calibration](../README.md) › **Hard** · problem 29 of 100  
Thinking moves: [Calculus & optimality conditions](../../../thinking-moves.md#move-calc)

<div class="ascent-progress"></div>

## Problem

For a calibrated classifier, a known result says the threshold that maximises expected F1 equals half the optimal F1 score. If the best achievable F1 is 0.6, what threshold should you use, and why is it below 0.5?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

At the optimum, the marginal example has $p=F^*/2$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Compare: adding a positive changes F1 by roughly how much versus a negative?

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

About $0.3$. F1 ignores true negatives and values recall, so it pays to flag borderline cases.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Including an example with probability $p$ raises expected TP by $p$ and FP by $1-p$. Working through F1's derivative gives the condition $p=F^*/2$. Since F1 is always at most 1, the threshold is at most 0.5. Non-decomposable metrics shift optimal decisions in non-obvious ways, so derive the threshold rather than defaulting to 0.5.

### The thinking move

Optimise the actual metric's marginal condition.

### The trap

Maximising F1 with the 0.5 threshold.

### Variation

What threshold maximises accuracy? (0.5, for a calibrated model.)

</details>

---

[← Why not MSE for classification?](why-not-mse-for-classification.md) · [ML & DL index](../../README.md) · [Predicting a quantile →](predicting-a-quantile.md)
