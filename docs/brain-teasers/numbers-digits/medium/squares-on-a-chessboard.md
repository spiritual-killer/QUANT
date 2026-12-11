# Squares on a chessboard

**Brain Teasers** › [Numbers & digits](../README.md) › **Medium** · problem 14 of 30  
Thinking moves: [Decompose into simpler parts](../../../thinking-moves.md#move-dec)

<div class="ascent-progress"></div>

## Problem

How many squares of all sizes are on an $8\times8$ chessboard?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Count the $k\times k$ squares for each $k$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

There are $(9-k)^2$ of them.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$204$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$\sum_{k=1}^8(9-k)^2=1+4+\dots+64=204$. Classify by size, count the placements of each, then sum.

### The thinking move

Classify, then count each class.

### The trap

Answering 64 or 65.

### Variation

How many rectangles? ($\binom92^2=1296$)

</details>

---

[← Last digit of a power](../easy/last-digit-of-a-power.md) · [Brain Teasers index](../../README.md) · [Clock hands overlapping →](clock-hands-overlapping.md)
