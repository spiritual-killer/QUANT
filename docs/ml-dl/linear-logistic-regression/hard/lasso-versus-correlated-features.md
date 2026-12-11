# Lasso versus correlated features

**ML & DL** › [Linear & logistic regression](../README.md) › **Hard** · problem 18 of 100  
Thinking moves: [Symmetry](../../../thinking-moves.md#move-sym) · [Diagnosis & experiment design](../../../thinking-moves.md#move-diag)

<div class="ascent-progress"></div>

## Problem

Two features are highly correlated ($\rho=0.99$) and both truly matter equally. What do the lasso and elastic net tend to do?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

For the lasso, is splitting weight between two copies cheaper than putting it all on one?

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$|a|+|b|$ is the same for $(1,0)$ and $(0.5,0.5)$, but $a^2+b^2$ isn't.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

The lasso tends to keep one and zero out the other, somewhat arbitrarily. Elastic net keeps both with similar weights (the grouping effect).

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

For nearly identical features, the $L_1$ penalty is indifferent to how weight is split, so tiny noise decides which feature survives, and the choice is unstable across resamples. The $L_2$ part of elastic net strictly prefers an even split. If interpretability matters, unstable selection is a warning sign.

### The thinking move

Find where the penalty is flat (indifferent), since noise decides there.

### The trap

Interpreting which correlated feature the lasso kept as meaningful.

### Variation

How would you assess the stability of lasso selection? (Bootstrap the data and look at selection frequencies: stability selection.)

</details>

---

[← Ridge as a Gaussian prior](../medium/ridge-as-a-gaussian-prior.md) · [ML & DL index](../../README.md) · [Leave-one-out for free →](leave-one-out-for-free.md)
