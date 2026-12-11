# Bounded distributions

**Combinatorics** › [Combinatorial probability](../README.md) › **Hard** · problem 30 of 30  
Thinking moves: [Complement & inclusion–exclusion](../../../thinking-moves.md#move-comp)

<div class="ascent-progress"></div>

## Problem

In how many ways can 8 identical balls be put into 4 distinct boxes so that no box holds more than 3 balls?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Count all distributions, then subtract those with a box holding 4 or more.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Two boxes could each hold 4 or more.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$31$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

All: $\binom{11}3=165$. With a chosen box holding at least 4: $4\binom73=140$. With two such boxes: $\binom42\binom33=6$. Total $165-140+6=31$. Equivalently, the coefficient of $x^8$ in $(1+x+x^2+x^3)^4$.

### The thinking move

Inclusion–exclusion with overlaps that are not empty this time.

### The trap

Stopping after the first subtraction.

### Variation

Is the distribution of the count symmetric? (Yes: $k$ balls and $12-k$ balls give the same count, since you can replace each $x_i$ with $3-x_i$.)

</details>

---

[← Necklaces up to rotation](necklaces-up-to-rotation.md) · [Combinatorics index](../../README.md)
