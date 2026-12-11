# Committee with a woman

**Combinatorics** › [Combinatorial probability](../README.md) › **Easy** · problem 26 of 30  
Thinking moves: [Complement & inclusion–exclusion](../../../thinking-moves.md#move-comp)

<div class="ascent-progress"></div>

## Problem

A committee of 3 is chosen from 6 men and 4 women. How many committees include at least one woman?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Use the complement.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

All committees minus all-male committees.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$100$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$\binom{10}3-\binom63=120-20=100$. "At least one" is almost always easier through its complement. Direct counting with "choose one woman, then any two" overcounts.

### The thinking move

Complement for "at least one".

### The trap

$4\cdot\binom92=144$, which overcounts.

### Variation

Exactly one woman? ($4\binom62=60$)

</details>

---

[← Full house](full-house.md) · [Combinatorics index](../../README.md) · [The birthday problem →](../medium/the-birthday-problem.md)
