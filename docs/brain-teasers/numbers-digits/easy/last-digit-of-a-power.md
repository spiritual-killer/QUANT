# Last digit of a power

**Brain Teasers** › [Numbers & digits](../README.md) › **Easy** · problem 13 of 30  
Thinking moves: [Invariants & martingales](../../../thinking-moves.md#move-inv)

<div class="ascent-progress"></div>

## Problem

What is the last digit of $7^{2026}$?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Look at the last digits of $7,7^2,7^3,\dots$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

They cycle with period 4.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$9$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The last digits go $7,9,3,1$ and repeat. $2026\equiv2\pmod4$, so the last digit is 9. Modular arithmetic makes huge powers periodic.

### The thinking move

Find the cycle mod 10.

### The trap

Trying to compute the power.

### Variation

The last digit of $2^{100}$? (6)

</details>

---

[← Gauss's sum](gausss-sum.md) · [Brain Teasers index](../../README.md) · [Squares on a chessboard →](../medium/squares-on-a-chessboard.md)
