# Why does L1 give zeros?

**ML & DL** › [Linear & logistic regression](../README.md) › **Easy** · problem 12 of 100  
Thinking moves: [Geometry & pictures](../../../thinking-moves.md#move-geo) · [Calculus & optimality conditions](../../../thinking-moves.md#move-calc)

<div class="ascent-progress"></div>

## Problem

Why does $L_1$ regularisation (lasso) produce exactly-zero coefficients while $L_2$ (ridge) doesn't?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Picture the constraint region $\|w\|\le t$ in 2-D.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Compare the penalty's derivative near 0 for $|w|$ and $w^2$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

The $L_1$ ball has corners on the axes, where the loss contours typically touch first; the $L_2$ ball is round. Equivalently, the $L_1$ subgradient at 0 is an interval, so 0 can be optimal.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The $L_2$ penalty has derivative $2\lambda w\to0$ near 0, so any data gradient pushes the coefficient off zero. The $L_1$ penalty exerts constant pressure $\lambda$ right up to zero, so small effects get clamped to exactly 0. Corners in the constraint set create sparsity.

### The thinking move

Compare penalties by their slopes at zero.

### The trap

Thinking ridge shrinks small coefficients to zero.

### Variation

What does the $L_0$ "penalty" do, and why isn't it used directly? (It counts non-zeros, which makes the problem combinatorial and NP-hard.)

</details>

---

[← Reading a logistic coefficient](reading-a-logistic-coefficient.md) · [ML & DL index](../../README.md) · [Scaling before ridge →](scaling-before-ridge.md)
