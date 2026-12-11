# Waiting for HHH

**Probability** › [First-step analysis & patterns](../README.md) › **Hard** · problem 59 of 100  
Thinking moves: [Recursion & DP](../../../thinking-moves.md#move-rec)

<div class="ascent-progress"></div>

## Problem

What is the expected number of fair coin flips until HHH? Derive a formula for $n$ heads in a row.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Let $E_n$ be the expected time to $n$ in a row. Relate $E_n$ to $E_{n-1}$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

After $n-1$ heads in a row, one more flip either finishes or restarts you from scratch.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$14$; in general $2^{n+1}-2$.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$E_n=E_{n-1}+1+\frac12\cdot0+\frac12E_n$, so $E_n=2E_{n-1}+2$. With $E_0=0$ this gives $2,6,14,\dots$, that is, $E_n=2^{n+1}-2$. Recursion on the *target* (not on the state) gives a one-line derivation.

### The thinking move

Recurse on problem size.

### The trap

Answering $2^n$.

### Variation

Expected flips until either HHH or TTT? (7)

</details>

---

[← Penney's game](penneys-game.md) · [Probability index](../../README.md) · [Random walk with a wall →](random-walk-with-a-wall.md)
