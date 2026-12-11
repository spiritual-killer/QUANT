# Two consecutive among 51

**Combinatorics** › [Pigeonhole & invariants](../README.md) › **Medium** · problem 21 of 30  
Thinking moves: [Extremes, bounds & worst case](../../../thinking-moves.md#move-ext)

<div class="ascent-progress"></div>

## Problem

Show that any 51 numbers chosen from $\{1,\dots,100\}$ include two consecutive numbers.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Make 50 boxes.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Each box should be a consecutive pair.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Pair $\{1,2\},\{3,4\},\dots,\{99,100\}$: 50 boxes, 51 numbers.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The 50 pairs $\{2k-1,2k\}$ cover $1..100$. With 51 numbers, some pair contains two of them, and those are consecutive. Partitioning into "bad-if-together" pairs is the standard pigeonhole design.

### The thinking move

Partition into pairs that force the property.

### The trap

Arguing about specific selections.

### Variation

Is 50 numbers enough? (No: take all the odd numbers.)

</details>

---

[← Five points in a square](../easy/five-points-in-a-square.md) · [Combinatorics index](../../README.md) · [Chessboard with missing corners →](chessboard-with-missing-corners.md)
