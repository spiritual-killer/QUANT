# Waiting for HTH

**Probability** › [First-step analysis & patterns](../README.md) › **Medium** · problem 56 of 100  
Thinking moves: [Invariants & martingales](../../../thinking-moves.md#move-inv)

<div class="ascent-progress"></div>

## Problem

What is the expected number of fair coin flips until HTH first appears?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Find which prefixes of HTH are also suffixes of HTH.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

The overlaps are "HTH" itself and "H".

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$10$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

For fair coins, the expected waiting time is the sum of $2^k$ over every $k$ where the length-$k$ prefix equals the length-$k$ suffix. For HTH those are $k=3$ and $k=1$, giving $8+2=10$. For HHT, only $k=3$ works, giving 8. The overlap structure controls how much progress a failure saves.

### The thinking move

The autocorrelation (overlap) rule for pattern waiting times.

### The trap

Assuming all length-3 patterns have mean 8.

### Variation

Expected wait for ABRACADABRA from a 26-letter typewriter? ($26^{11}+26^4+26$)

</details>

---

[← Two sixes in a row](two-sixes-in-a-row.md) · [Probability index](../../README.md) · [Across the cube →](across-the-cube.md)
