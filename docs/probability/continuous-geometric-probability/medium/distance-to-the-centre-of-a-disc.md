# Distance to the centre of a disc

**Probability** › [Continuous & geometric probability](../README.md) › **Medium** · problem 37 of 100  
Thinking moves: [Geometry & pictures](../../../thinking-moves.md#move-geo)

<div class="ascent-progress"></div>

## Problem

A point is chosen uniformly in the unit disc. What is its expected distance from the centre?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Is the radius $R$ uniform on $[0,1]$?

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$P(R\le r)=r^2$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$2/3$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The area within radius $r$ is $\pi r^2$, so $P(R\le r)=r^2$, the density is $2r$, and $E[R]=\int_0^1 2r^2dr=2/3$. More area sits at large radii, so points bunch toward the rim. Uniform-in-area is *not* uniform-in-radius.

### The thinking move

Derive the distribution from the geometry, not by assumption.

### The trap

Answering 1/2 by assuming the radius is uniform.

### Variation

How would you sample a uniform point in a disc using a $U(0,1)$ for the radius? ($R=\sqrt U$)

</details>

---

[← Buffon's needle](buffons-needle.md) · [Probability index](../../README.md) · [Breaking the longer piece →](../hard/breaking-the-longer-piece.md)
