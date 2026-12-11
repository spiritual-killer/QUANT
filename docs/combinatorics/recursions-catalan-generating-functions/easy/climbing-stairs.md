# Climbing stairs

**Combinatorics** › [Recursions, Catalan & generating functions](../README.md) › **Easy** · problem 13 of 30  
Thinking moves: [Recursion & DP](../../../thinking-moves.md#move-rec)

<div class="ascent-progress"></div>

## Problem

You climb 10 stairs taking 1 or 2 steps at a time. How many different ways are there?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Condition on the first step.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$f(n)=f(n-1)+f(n-2)$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$89$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$f(1)=1$, $f(2)=2$, and then $f(n)=f(n-1)+f(n-2)$ gives $1,2,3,5,8,13,21,34,55,89$. Condition on the first move, and the rest is the same problem, only smaller.

### The thinking move

Recurse on the first move.

### The trap

Counting by number of 2-steps but forgetting to arrange them. (That also works: $\sum_k\binom{10-k}{k}=89$.)

### Variation

With steps of 1, 2 or 3? (274)

</details>

---

[← Coprime to 30](../../stars-bars-and-inclusionexclusion/hard/coprime-to-30.md) · [Combinatorics index](../../README.md) · [Making change →](making-change.md)
