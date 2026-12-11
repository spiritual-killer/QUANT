# Five points in a square

**Combinatorics** › [Pigeonhole & invariants](../README.md) › **Easy** · problem 20 of 30  
Thinking moves: [Extremes, bounds & worst case](../../../thinking-moves.md#move-ext) · [Geometry & pictures](../../../thinking-moves.md#move-geo)

<div class="ascent-progress"></div>

## Problem

Five points are placed in a unit square. Show that some two are within distance $\sqrt2/2$ of each other.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Make 4 boxes out of the unit square.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

What is the diameter of a $1/2$-side square?

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Split the square into 4 squares of side $1/2$; two points share a small square.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

By pigeonhole, two of the five points lie in the same small square, whose diagonal is $\sqrt2/2$. The art of pigeonhole is choosing the boxes so that "same box" gives the property you want.

### The thinking move

Design the pigeonholes.

### The trap

Trying to place the points cleverly instead of proving for all placements.

### Variation

What about 10 points in an equilateral triangle of side 1? (Some two are within 1/3.)

</details>

---

[← Socks in the dark](socks-in-the-dark.md) · [Combinatorics index](../../README.md) · [Two consecutive among 51 →](../medium/two-consecutive-among-51.md)
