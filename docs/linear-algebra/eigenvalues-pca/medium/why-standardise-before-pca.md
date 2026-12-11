# Why standardise before PCA?

**Linear Algebra (through ML)** › [Eigenvalues & PCA](../README.md) › **Medium** · problem 15 of 50  
Thinking moves: [Diagnosis & experiment design](../../../thinking-moves.md#move-diag) · [Invariants & martingales](../../../thinking-moves.md#move-inv)

<div class="ascent-progress"></div>

## Problem

A dataset has height in millimetres and weight in kilograms. You run PCA without standardising. What goes wrong, and what is the principled fix?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

How does rescaling a feature change its variance?

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

PCA maximises variance, which is unit-dependent.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

The first PC aligns with whichever feature has the largest numeric variance (height in mm); standardise, which is PCA on the correlation matrix.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Multiplying a feature by $c$ multiplies its variance by $c^2$, so the units decide the PCs. Standardising puts features on a common scale, which is equivalent to an eigendecomposition of the correlation matrix. Ask: "Is the variance I'm maximising meaningful in these units?" Sometimes (all features in the same units) you should *not* standardise.

### The thinking move

Check invariances: which transformations change the answer?

### The trap

Standardising blindly, even when shared units carry meaning (like pixel intensities).

### Variation

Is linear regression's fit (predictions) invariant to feature scaling? (Yes for OLS, no for ridge or lasso.)

</details>

---

[← How many components?](how-many-components.md) · [Linear Algebra (through ML) index](../../README.md) · [Power iteration speed →](power-iteration-speed.md)
