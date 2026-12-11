# Duplicated features under ridge

**Linear Algebra (through ML)** › [Projections & least squares](../README.md) › **Hard** · problem 10 of 50  
Thinking moves: [Symmetry](../../../thinking-moves.md#move-sym) · [Calculus & optimality conditions](../../../thinking-moves.md#move-calc)

<div class="ascent-progress"></div>

## Problem

A feature is accidentally duplicated, so $x$ appears twice. OLS has no unique solution. What does ridge regression do with the two copies' weights?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Only the sum $a+b$ affects predictions.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

For a fixed sum, $a^2+b^2$ is minimised at $a=b$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

It splits the weight equally between them.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The data term depends only on $s=a+b$. For any $s$, the penalty $a^2+b^2$ is smallest when $a=b=s/2$, so ridge picks the symmetric solution. More generally, ridge spreads weight across correlated features, while the lasso tends to pick one of them arbitrarily. That's how $L_2$ and $L_1$ geometry differ: round balls versus pointy diamonds.

### The thinking move

Separate what the data determines from what the regulariser breaks ties on.

### The trap

Thinking ridge will drop one copy.

### Variation

Compared with the single-feature ridge solution, is the total $a+b$ the same? (No. It's as if the penalty on $s$ were halved, so $s$ shrinks less.)

</details>

---

[← Adding a feature never hurts training error](adding-a-feature-never-hurts-training-error.md) · [Linear Algebra (through ML) index](../../README.md) · [A symmetric 2×2 →](../../eigenvalues-pca/easy/a-symmetric-22.md)
