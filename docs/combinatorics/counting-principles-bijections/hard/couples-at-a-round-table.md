# Couples at a round table

**Combinatorics** › [Counting principles & bijections](../README.md) › **Hard** · problem 6 of 30  
Thinking moves: [Decompose into simpler parts](../../../thinking-moves.md#move-dec)

<div class="ascent-progress"></div>

## Problem

Five couples sit at a round table, and seatings that differ by rotation are the same. In how many seatings does every couple sit together?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Glue each couple into a block.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Arrange 5 blocks around a circle, then orient each block.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$4!\cdot2^5=768$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

There are $(5-1)!=24$ circular arrangements of 5 blocks, and each couple can sit in 2 orders: $24\cdot32=768$. Glue the constrained items together, count the reduced problem, then multiply by the internal arrangements.

### The thinking move

Glue blocks, then fix rotation by anchoring one block.

### The trap

Using $5!$ for a circle.

### Variation

Seatings where no couple sits together? (Inclusion–exclusion: $\sum_k(-1)^k\binom5k2^k(9-k)!=112{,}512$.)

</details>

---

[← Binary strings without 11](binary-strings-without-11.md) · [Combinatorics index](../../README.md) · [Non-negative solutions →](../../stars-bars-and-inclusionexclusion/easy/non-negative-solutions.md)
