# Waiting for HH

**Probability** › [First-step analysis & patterns](../README.md) › **Easy** · problem 51 of 100  
Thinking moves: [Conditioning & first step](../../../thinking-moves.md#move-cond) · [Recursion & DP](../../../thinking-moves.md#move-rec)

<div class="ascent-progress"></div>

## Problem

A fair coin is flipped until two heads appear in a row. What is the expected number of flips?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Define states by your current streak of heads.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$E_0=1+\frac12E_1+\frac12E_0$ and $E_1=1+\frac12\cdot0+\frac12E_0$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$6$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

From state 1 (just saw an H), the next flip either ends the game or sends you back to 0. Solving gives $E_1=4$ and $E_0=6$. Define states by *how much of the pattern you've matched*. Each equation says "one flip, then wherever you land".

### The thinking move

States = progress through the pattern; first-step equations.

### The trap

Answering 4 by symmetry with HT.

### Variation

Expected flips until $n$ heads in a row? ($2^{n+1}-2$)

</details>

---

[← Waiting for a bigger value](../../order-statistics-uniforms/hard/waiting-for-a-bigger-value.md) · [Probability index](../../README.md) · [Waiting for HT →](waiting-for-ht.md)
