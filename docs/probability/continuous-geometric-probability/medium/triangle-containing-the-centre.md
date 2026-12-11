# Triangle containing the centre

**Probability** › [Continuous & geometric probability](../README.md) › **Medium** · problem 35 of 100  
Thinking moves: [Symmetry](../../../thinking-moves.md#move-sym) · [Geometry & pictures](../../../thinking-moves.md#move-geo)

<div class="ascent-progress"></div>

## Problem

Three points are chosen independently and uniformly on a circle. What is the probability that the triangle they form contains the centre?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

The triangle contains the centre iff the points are not all in some semicircle.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Fix the first point and use the diameter through each point.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$1/4$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The triangle misses the centre exactly when all three points lie in a semicircle, which has probability $n/2^{n-1}=3/4$ for $n=3$. So the answer is $1/4$. Here is a slick view: replace each point by the pair $\{P,-P\}$. Each of the 8 sign choices is equally likely, and exactly 2 of them contain the centre.

### The thinking move

Pair each point with its antipode to create symmetric choices.

### The trap

Assuming the answer is 1/2 by symmetry.

### Variation

Four random points on a sphere: what is the probability the tetrahedron contains the centre? (1/8)

</details>

---

[← Triangle from a broken stick](triangle-from-a-broken-stick.md) · [Probability index](../../README.md) · [Buffon's needle →](buffons-needle.md)
