# Necklaces up to rotation

**Combinatorics** › [Combinatorial probability](../README.md) › **Hard** · problem 29 of 30  
Thinking moves: [Symmetry](../../../thinking-moves.md#move-sym)

<div class="ascent-progress"></div>

## Problem

How many distinct necklaces of 6 beads can be made from 2 colours, counting rotations as the same (reflections are different)?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Burnside: average the number of colourings fixed by each rotation.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Rotation by $k$ fixes $2^{\gcd(k,6)}$ colourings.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$14$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$(2^6+2^1+2^2+2^3+2^2+2^1)/6=(64+2+4+8+4+2)/6=14$. When symmetries merge objects, count orbits by averaging fixed points. Naively dividing by 6 fails because some colourings are symmetric.

### The thinking move

Burnside's lemma.

### The trap

Answering $64/6$.

### Variation

Allowing reflections too (bracelets)? (13)

</details>

---

[← Exactly one pair](../medium/exactly-one-pair.md) · [Combinatorics index](../../README.md) · [Bounded distributions →](bounded-distributions.md)
