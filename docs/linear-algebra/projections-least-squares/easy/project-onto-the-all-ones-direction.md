# Project onto the all-ones direction

**Linear Algebra (through ML)** › [Projections & least squares](../README.md) › **Easy** · problem 1 of 50  
Thinking moves: [Linear-algebra structure](../../../thinking-moves.md#move-lina) · [Geometry & pictures](../../../thinking-moves.md#move-geo)

<div class="ascent-progress"></div>

## Problem

Project $b=(1,2,3)$ onto the line spanned by $a=(1,1,1)$. What is the projection, and what does it represent statistically?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

$\text{proj}_a b=\frac{a^\top b}{a^\top a}a$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$a^\top b=6$ and $a^\top a=3$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$(2,2,2)$: the vector of the mean.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$\frac63(1,1,1)=(2,2,2)$. Projecting onto the all-ones vector replaces every entry with the mean, and the residual $(-1,0,1)$ is the centred data. Centring a dataset *is* an orthogonal projection, and the variance is the squared length of what's left, divided by $n$.

### The thinking move

See statistics (mean, residuals) as geometry (projections).

### The trap

Forgetting to divide by $a^\top a$.

### Variation

What is the projection onto the span of $(1,1,1)$ and $(1,2,3)$? ($b$ itself, since $b$ lies in that span.)

</details>

---

[Linear Algebra (through ML) index](../../README.md) · [Cosine similarity →](cosine-similarity.md)
