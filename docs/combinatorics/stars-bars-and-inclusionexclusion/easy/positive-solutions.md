# Positive solutions

**Combinatorics** › [Stars & bars and inclusion–exclusion](../README.md) › **Easy** · problem 8 of 30  
Thinking moves: [Bijections & clever counting](../../../thinking-moves.md#move-bij)

<div class="ascent-progress"></div>

## Problem

How many solutions are there to $x_1+x_2+x_3+x_4=10$ in positive integers?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Place bars in the gaps between stars.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

There are 9 gaps between 10 stars.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$\binom93=84$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Choose 3 of the 9 internal gaps to cut the line of stars into 4 non-empty groups: $\binom93=84$. Alternatively, substitute $y_i=x_i-1\ge0$ and use the non-negative formula.

### The thinking move

Substitution or gap-choice.

### The trap

Mixing up the positive and non-negative formulas.

### Variation

Compositions of 10 into any number of positive parts? ($2^9$)

</details>

---

[← Non-negative solutions](non-negative-solutions.md) · [Combinatorics index](../../README.md) · [Derangements of five →](../medium/derangements-of-five.md)
