# Scaling before ridge

**ML & DL** › [Linear & logistic regression](../README.md) › **Easy** · problem 13 of 100  
Thinking moves: [Invariants & martingales](../../../thinking-moves.md#move-inv)

<div class="ascent-progress"></div>

## Problem

Should you standardise features before fitting ridge regression? Before OLS? Why?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Multiply a feature by 1000; what happens to its coefficient and its penalty?

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

OLS has no penalty.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Ridge: yes, because the penalty depends on units. OLS: predictions are scale-invariant, so it's not required.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Rescaling a feature by $c$ rescales its coefficient by $1/c$, which changes its penalty by $1/c^2$. Unscaled, a feature measured in small units is barely penalised. Standardising makes the penalty treat features fairly.

### The thinking move

Check how each part of the objective transforms under rescaling.

### The trap

Forgetting to apply the training scaler to the test data.

### Variation

Do tree models need scaling? (No: splits are invariant to monotone transformations.)

</details>

---

[← Why does L1 give zeros?](why-does-l1-give-zeros.md) · [ML & DL index](../../README.md) · [Soft-thresholding →](../medium/soft-thresholding.md)
