# Adding a feature never hurts training error

**Linear Algebra (through ML)** › [Projections & least squares](../README.md) › **Hard** · problem 9 of 50  
Thinking moves: [Extremes, bounds & worst case](../../../thinking-moves.md#move-ext) · [Geometry & pictures](../../../thinking-moves.md#move-geo)

<div class="ascent-progress"></div>

## Problem

Prove that adding a column to $X$ never increases the training residual sum of squares of OLS. What does this imply about $R^2$?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Training RSS is the squared distance from $y$ to the column space.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

The new column space contains the old one.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

You project onto a larger subspace, so the distance from $y$ can only shrink; training $R^2$ never decreases.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Minimising over a larger set can't give a worse minimum. Any old solution is still available by setting the new coefficient to 0. That is why training $R^2$ is useless for choosing features, and why adjusted $R^2$, cross-validation and information criteria penalise size.

### The thinking move

Monotonicity of minima over nested sets.

### The trap

Using training $R^2$ to compare models of different sizes.

### Variation

When does adding the column leave RSS unchanged? (When the new column, after projecting out the old ones, is orthogonal to the residual.)

</details>

---

[← The step size for gradient descent](the-step-size-for-gradient-descent.md) · [Linear Algebra (through ML) index](../../README.md) · [Duplicated features under ridge →](duplicated-features-under-ridge.md)
