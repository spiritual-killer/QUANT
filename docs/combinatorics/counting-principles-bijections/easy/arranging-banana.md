# Arranging BANANA

**Combinatorics** › [Counting principles & bijections](../README.md) › **Easy** · problem 2 of 30  
Thinking moves: [Bijections & clever counting](../../../thinking-moves.md#move-bij)

<div class="ascent-progress"></div>

## Problem

How many distinct arrangements are there of the letters in BANANA?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Start from $6!$ and correct for identical letters.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

There are 3 A's and 2 N's.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$60$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$\frac{6!}{3!\,2!\,1!}=60$. If the identical letters were labelled, there would be $6!$ arrangements. Each distinct word appears $3!\cdot2!$ times, once for each way to relabel the identical letters.

### The thinking move

Overcount, then divide by the symmetry.

### The trap

Dividing by $3!+2!$ instead of $3!\cdot2!$.

### Variation

How many of these arrangements have the three A's together? (12)

</details>

---

[← Even-sized subsets](even-sized-subsets.md) · [Combinatorics index](../../README.md) · [Lattice paths avoiding a point →](../medium/lattice-paths-avoiding-a-point.md)
