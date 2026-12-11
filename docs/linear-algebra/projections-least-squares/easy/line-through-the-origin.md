# Line through the origin

**Linear Algebra (through ML)** › [Projections & least squares](../README.md) › **Easy** · problem 3 of 50  
Thinking moves: [Linear-algebra structure](../../../thinking-moves.md#move-lina) · [Calculus & optimality conditions](../../../thinking-moves.md#move-calc)

<div class="ascent-progress"></div>

## Problem

Fit $y=wx$ (no intercept) by least squares to the points $(1,2),(2,3),(3,5)$.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Minimise $\sum(y_i-wx_i)^2$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$w=\frac{x^\top y}{x^\top x}$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$w=23/14\approx1.64$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$x^\top y=2+6+15=23$ and $x^\top x=14$, so $w=23/14$. This is a 1-D projection of $y$ onto $x$: least squares chooses the point in the column space closest to $y$.

### The thinking move

Least squares = projection.

### The trap

Averaging the ratios $y_i/x_i$.

### Variation

Fit $y=wx+b$ to the same points. ($w=1.5$, $b=1/3$)

</details>

---

[← Cosine similarity](cosine-similarity.md) · [Linear Algebra (through ML) index](../../README.md) · [The hat matrix →](../medium/the-hat-matrix.md)
