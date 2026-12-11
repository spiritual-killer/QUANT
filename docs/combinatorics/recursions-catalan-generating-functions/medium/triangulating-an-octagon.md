# Triangulating an octagon

**Combinatorics** › [Recursions, Catalan & generating functions](../README.md) › **Medium** · problem 16 of 30  
Thinking moves: [Recursion & DP](../../../thinking-moves.md#move-rec) · [Decompose into simpler parts](../../../thinking-moves.md#move-dec)

<div class="ascent-progress"></div>

## Problem

In how many ways can a convex octagon be divided into triangles by non-crossing diagonals?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Fix one edge; which triangle contains it?

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

That triangle splits the polygon into two smaller polygons.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$C_6=132$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The triangle on a fixed edge has its third vertex somewhere, leaving polygons on either side, which gives the Catalan recursion. An $(n+2)$-gon has $C_n$ triangulations, so an octagon has $C_6=132$. Catalan numbers count anything that splits into "left part, root, right part".

### The thinking move

Recognise the Catalan structure.

### The trap

Counting sets of diagonals without the non-crossing condition.

### Variation

How many diagonals does each triangulation of an octagon use? (5)

</details>

---

[← Balanced parentheses](balanced-parentheses.md) · [Combinatorics index](../../README.md) · [Never below zero →](../hard/never-below-zero.md)
