# Support vectors and leave-one-out

**ML & DL** › [Trees, ensembles & kernels](../README.md) › **Hard** · problem 50 of 100  
Thinking moves: [Extremes, bounds & worst case](../../../thinking-moves.md#move-ext) · [Information & search](../../../thinking-moves.md#move-info)

<div class="ascent-progress"></div>

## Problem

Why does removing a non-support vector leave the SVM solution unchanged, and what bound does this give on the leave-one-out error?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

KKT: $\alpha_i>0$ only for points on or inside the margin.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

If a removed point wasn't a support vector, is the old solution still optimal?

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

The solution depends only on support vectors (all other dual variables are 0). LOO error $\le\#\text{SV}/n$.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Removing a point with $\alpha_i=0$ leaves the KKT conditions satisfied, so the solution is identical and that point is still classified correctly. Only removing a support vector can cause a LOO mistake. Few support vectors means a compressed description, and compression implies generalisation.

### The thinking move

Generalisation from compression: a small set determines the model.

### The trap

Assuming every training point affects the decision boundary.

### Variation

Does the same hold for logistic regression? (No: every point has non-zero influence.)

</details>

---

[← RBF kernel extremes](rbf-kernel-extremes.md) · [ML & DL index](../../README.md) · [The loss explodes →](../../optimisation-for-learning/easy/the-loss-explodes.md)
