# ABRACADABRA

**Probability** › [Random walks, ruin & martingales](../README.md) › **Hard** · problem 68 of 100  
Thinking moves: [Invariants & martingales](../../../thinking-moves.md#move-inv)

<div class="ascent-progress"></div>

## Problem

A monkey types uniformly random capital letters (26 options). What is the expected number of keystrokes until ABRACADABRA first appears?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Imagine a new gambler arriving before every keystroke and betting on the pattern, letter by letter, at fair odds.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

When the pattern completes, which gamblers are still in the game?

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$26^{11}+26^4+26$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Each gambler stakes \$1 on the next letter at fair odds and lets winnings ride. The casino's net gain is a martingale. When ABRACADABRA completes, the surviving gamblers are the ones who started at the full pattern ($26^{11}$), at the overlap "ABRA" ($26^4$) and at "A" ($26$). Optional stopping says total money paid in (one dollar per keystroke) equals the expected payout, so $E[T]=26^{11}+26^4+26$.

### The thinking move

Gambler martingale: overlaps of a pattern with itself.

### The trap

Answering $26^{11}$.

### Variation

For fair coin flips, what is the expected time to HTHT? ($16+4=20$)

</details>

---

[← Exit time from a band](../medium/exit-time-from-a-band.md) · [Probability index](../../README.md) · [Will a winning walk ever lose a dollar? →](will-a-winning-walk-ever-lose-a-dollar.md)
