# Lattice paths avoiding a point

**Combinatorics** › [Counting principles & bijections](../README.md) › **Medium** · problem 3 of 30  
Thinking moves: [Complement & inclusion–exclusion](../../../thinking-moves.md#move-comp) · [Decompose into simpler parts](../../../thinking-moves.md#move-dec)

<div class="ascent-progress"></div>

## Problem

How many shortest lattice paths go from $(0,0)$ to $(6,4)$ (steps right or up) while avoiding the point $(3,2)$?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Count all paths, then subtract those through $(3,2)$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Paths through a point factor as (paths to it) × (paths from it).

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$110$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

All paths number $\binom{10}{4}=210$. Through $(3,2)$ there are $\binom52\cdot\binom52=100$. So $210-100=110$. Complementary counting plus the multiplication principle for "through a point".

### The thinking move

Complement + factorisation at a checkpoint.

### The trap

Forgetting to square the middle factor.

### Variation

Avoiding both $(3,2)$ and $(4,3)$? (Use inclusion–exclusion: $210-100-\binom73\binom31+\binom52\binom21\binom31=210-100-105+60=65$.)

</details>

---

[← Arranging BANANA](../easy/arranging-banana.md) · [Combinatorics index](../../README.md) · [No two consecutive →](no-two-consecutive.md)
