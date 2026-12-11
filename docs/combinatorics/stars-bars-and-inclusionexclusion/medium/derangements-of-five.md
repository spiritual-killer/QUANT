# Derangements of five

**Combinatorics** › [Stars & bars and inclusion–exclusion](../README.md) › **Medium** · problem 9 of 30  
Thinking moves: [Complement & inclusion–exclusion](../../../thinking-moves.md#move-comp)

<div class="ascent-progress"></div>

## Problem

In how many ways can 5 letters be put into 5 addressed envelopes so that no letter is in its correct envelope?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Use inclusion–exclusion over the set of fixed points.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$D_n=n!\sum_k(-1)^k/k!$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$44$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$D_5=120-120+60-20+5-1=44$. Inclusion–exclusion corrects for overlaps systematically. As $n$ grows, $D_n/n!\to1/e$.

### The thinking move

Inclusion–exclusion over "bad" properties.

### The trap

Using $4^5$ or $4!$.

### Variation

Exactly 2 letters correct? ($\binom52D_3=20$)

</details>

---

[← Positive solutions](../easy/positive-solutions.md) · [Combinatorics index](../../README.md) · [Bounded solutions →](bounded-solutions.md)
