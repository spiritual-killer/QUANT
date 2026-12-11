# Making change

**Combinatorics** › [Recursions, Catalan & generating functions](../README.md) › **Easy** · problem 14 of 30  
Thinking moves: [Decompose into simpler parts](../../../thinking-moves.md#move-dec)

<div class="ascent-progress"></div>

## Problem

In how many ways can you make 10 using coins of 1, 2 and 5 (order doesn't matter)?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Fix the number of 5s first.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

For a remaining amount $r$ using 1s and 2s, there are $\lfloor r/2\rfloor+1$ ways.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$10$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

With two 5s: 1 way. With one 5: remaining 5 gives 3 ways. With no 5s: remaining 10 gives 6 ways. Total 10. Fixing the largest coin first prevents counting orderings, and the generating function $\frac1{(1-x)(1-x^2)(1-x^5)}$ encodes the same thing.

### The thinking move

Order the choices to avoid counting permutations.

### The trap

Counting ordered sequences.

### Variation

Number of ways with coins 1, 2, 5, 10 to make 20? (40)

</details>

---

[← Climbing stairs](climbing-stairs.md) · [Combinatorics index](../../README.md) · [Balanced parentheses →](../medium/balanced-parentheses.md)
