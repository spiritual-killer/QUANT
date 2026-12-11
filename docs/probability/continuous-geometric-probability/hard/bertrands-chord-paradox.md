# Bertrand's chord paradox

**Probability** › [Continuous & geometric probability](../README.md) › **Hard** · problem 40 of 100  
Thinking moves: [Geometry & pictures](../../../thinking-moves.md#move-geo) · [Diagnosis & experiment design](../../../thinking-moves.md#move-diag)

<div class="ascent-progress"></div>

## Problem

A "random chord" is drawn in a circle. What is the probability that it is longer than the side of the inscribed equilateral triangle? Explain why the question has more than one answer.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Try three ways: random endpoints; a random radius with a random point on it; a random midpoint in the disc.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

The chord is long iff its midpoint is within $r/2$ of the centre.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$1/3$, $1/2$ or $1/4$, depending on how "random chord" is defined.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

With random endpoints, fix one endpoint; the other must land in the middle third of the arc, so $1/3$. With a random point on a random radius, the midpoint distance is uniform on $[0,r]$, so $1/2$. With a uniform midpoint in the disc, the area ratio is $(1/2)^2=1/4$. "Random" isn't a property of an object; it requires a specified distribution, and different natural constructions disagree. In ML terms, priors and generative assumptions matter.

### The thinking move

Ask "random according to what process?" before computing.

### The trap

Insisting there is one correct answer.

### Variation

Which definition is invariant under translations and scaling? (Jaynes argued for 1/2.)

</details>

---

[← All in a semicircle](all-in-a-semicircle.md) · [Probability index](../../README.md) · [Max and min of two uniforms →](../../order-statistics-uniforms/easy/max-and-min-of-two-uniforms.md)
