# Cosine similarity

**Linear Algebra (through ML)** › [Projections & least squares](../README.md) › **Easy** · problem 2 of 50  
Thinking moves: [Geometry & pictures](../../../thinking-moves.md#move-geo)

<div class="ascent-progress"></div>

## Problem

Compute the cosine similarity between $u=(1,0,1)$ and $v=(1,1,0)$, and the angle between them.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

$\cos\theta=\frac{u^\top v}{\|u\|\|v\|}$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Both have norm $\sqrt2$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$1/2$; $60^\circ$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$u^\top v=1$, so $\cos\theta=1/2$ and $\theta=60^\circ$. Embedding similarity in ML is exactly this: a dot product with the lengths normalised away, so only direction counts.

### The thinking move

The dot product measures alignment; normalising removes scale.

### The trap

Using the raw dot product as similarity, which is biased toward long vectors.

### Variation

If both vectors are first centred, what statistic does the cosine become? (Pearson correlation.)

</details>

---

[← Project onto the all-ones direction](project-onto-the-all-ones-direction.md) · [Linear Algebra (through ML) index](../../README.md) · [Line through the origin →](line-through-the-origin.md)
