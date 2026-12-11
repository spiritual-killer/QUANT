# Even-sized subsets

**Combinatorics** › [Counting principles & bijections](../README.md) › **Easy** · problem 1 of 30  
Thinking moves: [Bijections & clever counting](../../../thinking-moves.md#move-bij) · [Symmetry](../../../thinking-moves.md#move-sym)

<div class="ascent-progress"></div>

## Problem

How many subsets of a 10-element set have an even number of elements?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Pair each subset with the one you get by toggling element 1.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Toggling changes the size by one.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$2^9=512$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Toggling whether element 1 is included is a bijection between even and odd subsets, so each class has $2^{10}/2=512$. Algebraically, $\sum_k(-1)^k\binom{10}{k}=(1-1)^{10}=0$. A bijection proves two sets are equal in size without counting either one.

### The thinking move

Construct a bijection.

### The trap

Summing $\binom{10}{0}+\binom{10}2+\dots$ by hand.

### Variation

How many subsets have size divisible by 3? (Use cube roots of unity: $(2^{10}+2\cos(10\pi/3))/3=341$.)

</details>

---

[Combinatorics index](../../README.md) · [Arranging BANANA →](arranging-banana.md)
