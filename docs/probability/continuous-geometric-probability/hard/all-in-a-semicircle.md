# All in a semicircle

**Probability** › [Continuous & geometric probability](../README.md) › **Hard** · problem 39 of 100  
Thinking moves: [Decompose into simpler parts](../../../thinking-moves.md#move-dec) · [Geometry & pictures](../../../thinking-moves.md#move-geo)

<div class="ascent-progress"></div>

## Problem

$n$ points are chosen uniformly on a circle. What is the probability they all lie in some semicircle?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

For each point $i$, consider the event that all others lie within the semicircle clockwise from $i$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

These $n$ events are disjoint.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$n/2^{n-1}$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Let $E_i$ be the event that the other $n-1$ points lie in the half circle starting at point $i$ and going clockwise. Then $P(E_i)=2^{-(n-1)}$. At most one $E_i$ can occur, namely the "first" point of the cluster, and their union is the event we want. So $P=n/2^{n-1}$. Finding a disjoint decomposition of an event turns a hard union into a simple sum.

### The thinking move

Partition the event by a canonical "leader".

### The trap

Double counting by summing overlapping events.

### Variation

What is the analogous answer for points on a sphere and hemispheres? (Wendel's theorem: $2^{-n+1}\sum_{k=0}^{2}\binom{n-1}{k}$ in 3D.)

</details>

---

[← Breaking the longer piece](breaking-the-longer-piece.md) · [Probability index](../../README.md) · [Bertrand's chord paradox →](bertrands-chord-paradox.md)
