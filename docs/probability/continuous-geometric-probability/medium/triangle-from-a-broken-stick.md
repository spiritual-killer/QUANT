# Triangle from a broken stick

**Probability** › [Continuous & geometric probability](../README.md) › **Medium** · problem 34 of 100  
Thinking moves: [Geometry & pictures](../../../thinking-moves.md#move-geo)

<div class="ascent-progress"></div>

## Problem

A stick of length 1 is broken at two independent uniform points. What is the probability the three pieces form a triangle?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

A triangle exists iff every piece is shorter than $1/2$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Draw the region in the unit square of the two break points.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$1/4$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The pieces form a triangle iff no piece is at least $1/2$. With break points $x<y$, that means $x<\frac12$, $y-x<\frac12$ and $y>\frac12$, a triangle of area $1/8$ in the half-square of area $1/2$. So $P=1/4$. Equivalently, the pieces are uniform on a simplex, and each "piece $\ge\frac12$" corner has relative area $1/4$, so $P=1-3/4$.

### The thinking move

Translate a geometric condition into inequalities, then find the area.

### The trap

Forgetting the triangle inequality reduces to "max < 1/2".

### Variation

Break the stick at $n-1$ points into $n$ pieces. What is the probability that all pieces are shorter than $1/2$? ($1-n/2^{n-1}$)

</details>

---

[← A lightbulb that doesn't age](../easy/a-lightbulb-that-doesnt-age.md) · [Probability index](../../README.md) · [Triangle containing the centre →](triangle-containing-the-centre.md)
