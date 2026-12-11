# Surjections

**Combinatorics** › [Stars & bars and inclusion–exclusion](../README.md) › **Hard** · problem 11 of 30  
Thinking moves: [Complement & inclusion–exclusion](../../../thinking-moves.md#move-comp)

<div class="ascent-progress"></div>

## Problem

How many functions from a 6-element set onto a 3-element set (every element of the target is hit) are there?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Subtract the functions that miss some target element.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$3^6-\binom31 2^6+\binom32 1^6$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$540$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$729-192+3=540$. Dividing by $3!$ gives the Stirling number $S(6,3)=90$, the number of ways to partition 6 items into 3 unlabelled non-empty groups.

### The thinking move

Inclusion–exclusion on missed targets.

### The trap

Using $\binom{6}{3}\cdot3!$.

### Variation

Partitions of 6 items into any number of groups? (The Bell number $B_6=203$.)

</details>

---

[← Bounded solutions](../medium/bounded-solutions.md) · [Combinatorics index](../../README.md) · [Coprime to 30 →](coprime-to-30.md)
