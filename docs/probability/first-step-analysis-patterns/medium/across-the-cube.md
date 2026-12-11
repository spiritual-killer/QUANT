# Across the cube

**Probability** › [First-step analysis & patterns](../README.md) › **Medium** · problem 57 of 100  
Thinking moves: [Symmetry](../../../thinking-moves.md#move-sym) · [Conditioning & first step](../../../thinking-moves.md#move-cond)

<div class="ascent-progress"></div>

## Problem

A random walker moves along the edges of a cube, choosing each of the 3 neighbours equally at random. What is the expected number of steps to reach the opposite vertex?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Group vertices by their distance (0 to 3) from the target.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Write first-step equations for $E_3, E_2, E_1$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$10$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$E_3=1+E_2$, $E_2=1+\frac13E_3+\frac23E_1$ and $E_1=1+\frac23E_2$. Solving gives $E_2=9$ and $E_3=10$. Symmetry collapses 8 states into 4, and the equations become small.

### The thinking move

Lump states by symmetry.

### The trap

Writing 8 equations.

### Variation

What is the expected return time to the starting vertex? (8, the reciprocal of the stationary probability 1/8.)

</details>

---

[← Waiting for HTH](waiting-for-hth.md) · [Probability index](../../README.md) · [Penney's game →](../hard/penneys-game.md)
