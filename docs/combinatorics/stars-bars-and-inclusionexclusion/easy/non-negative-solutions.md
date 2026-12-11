# Non-negative solutions

**Combinatorics** › [Stars & bars and inclusion–exclusion](../README.md) › **Easy** · problem 7 of 30  
Thinking moves: [Bijections & clever counting](../../../thinking-moves.md#move-bij)

<div class="ascent-progress"></div>

## Problem

How many solutions are there to $x_1+x_2+x_3=10$ in non-negative integers?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Represent a solution as 10 stars and 2 bars.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Choose the positions of the bars among 12 slots.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$\binom{12}{2}=66$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Each arrangement of 10 stars and 2 bars corresponds to one solution (the stars between the bars give the $x_i$), so $\binom{12}{2}=66$. Stars and bars turns distributions of identical items into a choice of positions.

### The thinking move

Encode as a sequence of symbols.

### The trap

Using $\binom{10}{2}$ or $\binom{11}{2}$. Write out a tiny case to check your encoding.

### Variation

Solutions with every $x_i\ge2$? ($\binom{6}{2}=15$)

</details>

---

[← Couples at a round table](../../counting-principles-bijections/hard/couples-at-a-round-table.md) · [Combinatorics index](../../README.md) · [Positive solutions →](positive-solutions.md)
