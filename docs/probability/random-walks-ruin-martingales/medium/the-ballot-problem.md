# The ballot problem

**Probability** › [Random walks, ruin & martingales](../README.md) › **Medium** · problem 65 of 100  
Thinking moves: [Bijections & clever counting](../../../thinking-moves.md#move-bij) · [Symmetry](../../../thinking-moves.md#move-sym)

<div class="ascent-progress"></div>

## Problem

In an election, A receives 6 votes and B receives 4, counted in random order. What is the probability that A is strictly ahead throughout the count?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

The ballot theorem: $\frac{a-b}{a+b}$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Proof idea: reflect bad paths at the first tie.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$1/5$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

By the ballot theorem, $P=\frac{6-4}{6+4}=\frac15$. Proof: the first vote must be for A, or A is immediately not ahead. Among paths that start with A, those that later touch a tie correspond one-to-one (by reflecting the segment before the first tie) to paths that start with B. Reflection converts "bad paths" into a set you can count easily.

### The thinking move

The reflection principle.

### The trap

Answering 6/10.

### Variation

What is the probability that A is never behind (ties allowed)? ($\frac{a+1-b}{a+1}=3/7$)

</details>

---

[← Ruin with an edge](ruin-with-an-edge.md) · [Probability index](../../README.md) · [Pólya's urn →](polyas-urn.md)
