# Full house

**Combinatorics** › [Combinatorial probability](../README.md) › **Easy** · problem 25 of 30  
Thinking moves: [Bijections & clever counting](../../../thinking-moves.md#move-bij)

<div class="ascent-progress"></div>

## Problem

What is the probability that a 5-card poker hand is a full house?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Choose the rank of the triple, then its suits, then the pair.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$13\cdot\binom43\cdot12\cdot\binom42$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$3744/2598960\approx0.144\%$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$13\cdot4\cdot12\cdot6=3744$ hands out of $\binom{52}5=2598960$. Building a hand step by step (rank, then suits) is cleaner than subtracting.

### The thinking move

Constructive counting.

### The trap

Using $\binom{13}{2}$ for the ranks, which loses the order between triple and pair.

### Variation

Two pair? ($\binom{13}2\binom42^2\cdot44=123552$)

</details>

---

[← Monotone subsequences](../../pigeonhole-invariants/hard/monotone-subsequences.md) · [Combinatorics index](../../README.md) · [Committee with a woman →](committee-with-a-woman.md)
