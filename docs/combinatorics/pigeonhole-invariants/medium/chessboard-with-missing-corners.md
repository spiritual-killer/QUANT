# Chessboard with missing corners

**Combinatorics** › [Pigeonhole & invariants](../README.md) › **Medium** · problem 22 of 30  
Thinking moves: [Invariants & martingales](../../../thinking-moves.md#move-inv)

<div class="ascent-progress"></div>

## Problem

Two opposite corners are removed from an $8\times8$ chessboard. Can the remaining 62 squares be tiled with 31 dominoes?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Colour the board.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Each domino covers one black and one white square.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

No.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Opposite corners have the same colour, so 32 squares of one colour remain and 30 of the other. Every domino covers one of each, so 31 dominoes cover 31 + 31. Impossible. An invariant (here, the colour balance) can rule out a construction without searching.

### The thinking move

Find an invariant that every move preserves.

### The trap

Trying to tile it by hand.

### Variation

Remove two squares of *different* colours: is tiling always possible? (Yes, by Gomory's theorem.)

</details>

---

[← Two consecutive among 51](two-consecutive-among-51.md) · [Combinatorics index](../../README.md) · [One divides another →](../hard/one-divides-another.md)
