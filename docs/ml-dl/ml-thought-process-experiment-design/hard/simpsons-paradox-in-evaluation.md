# Simpson's paradox in evaluation

**ML & DL** › [ML thought process & experiment design](../README.md) › **Hard** · problem 98 of 100  
Thinking moves: [Diagnosis & experiment design](../../../thinking-moves.md#move-diag) · [Conditioning & first step](../../../thinking-moves.md#move-cond)

<div class="ascent-progress"></div>

## Problem

Model A beats model B on both mobile users and desktop users, yet B has higher overall accuracy. How is that possible, and which model should you prefer?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Overall accuracy is a weighted average of segment accuracies.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Different weights can reverse the order.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

The two models were evaluated on different mixes of mobile and desktop traffic (for example, B saw more of the easier segment). Prefer A, and compare on the same mix of segments.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

If B was mostly tested on the easy segment, its average is inflated by composition, not quality. Comparing within segments, or reweighting to a common mix, removes the confound. Always check whether an aggregate comparison is apples to apples.

### The thinking move

Control for composition (stratify).

### The trap

Trusting aggregate metrics computed on different populations.

### Variation

When could the aggregate be the right comparison? (When the mix itself is caused by the model, for example if it changes who uses the product.)

</details>

---

[← Planning sample size](../medium/planning-sample-size.md) · [ML & DL index](../../README.md) · [Overfitting in backtests →](overfitting-in-backtests.md)
