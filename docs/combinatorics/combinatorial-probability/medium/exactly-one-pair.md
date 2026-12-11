# Exactly one pair

**Combinatorics** › [Combinatorial probability](../README.md) › **Medium** · problem 28 of 30  
Thinking moves: [Bijections & clever counting](../../../thinking-moves.md#move-bij)

<div class="ascent-progress"></div>

## Problem

What is the probability that a 5-card poker hand contains exactly one pair (and nothing better)?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Choose the pair's rank and suits, then 3 other distinct ranks and their suits.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$13\binom42\cdot\binom{12}3\cdot4^3$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$1098240/2598960\approx42.3\%$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$13\cdot6\cdot220\cdot64=1098240$. The three side cards must be distinct ranks (otherwise you'd have two pair or trips), and their order doesn't matter, hence $\binom{12}3$.

### The thinking move

Constructive counting with distinctness constraints.

### The trap

Using $12\cdot11\cdot10$, which counts the side cards in order.

### Variation

Probability of no pair (high card or better without pairs, including straights and flushes)? ($\binom{13}5 4^5/\binom{52}5\approx50.7\%$)

</details>

---

[← The birthday problem](the-birthday-problem.md) · [Combinatorics index](../../README.md) · [Necklaces up to rotation →](../hard/necklaces-up-to-rotation.md)
