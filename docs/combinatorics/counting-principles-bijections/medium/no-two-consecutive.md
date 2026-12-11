# No two consecutive

**Combinatorics** › [Counting principles & bijections](../README.md) › **Medium** · problem 4 of 30  
Thinking moves: [Bijections & clever counting](../../../thinking-moves.md#move-bij)

<div class="ascent-progress"></div>

## Problem

In how many ways can you choose 3 numbers from $\{1,\dots,20\}$ so that no two are consecutive?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Shift the chosen numbers $a<b<c$ to $a,\ b-1,\ c-2$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

The shifted numbers are any 3 distinct values in $1..18$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$\binom{18}{3}=816$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The map $(a,b,c)\mapsto(a,b-1,c-2)$ is a bijection from non-consecutive triples in $1..20$ to arbitrary triples in $1..18$. So there are $\binom{18}3=816$. Squeezing out the forced gaps turns a constrained choice into a free one.

### The thinking move

Remove forced gaps with a shifting bijection.

### The trap

Subtracting adjacent pairs and missing the triple overlaps.

### Variation

In general, $k$ non-consecutive from $n$? ($\binom{n-k+1}{k}$)

</details>

---

[← Lattice paths avoiding a point](lattice-paths-avoiding-a-point.md) · [Combinatorics index](../../README.md) · [Binary strings without 11 →](../hard/binary-strings-without-11.md)
