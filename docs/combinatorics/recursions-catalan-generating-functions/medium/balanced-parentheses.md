# Balanced parentheses

**Combinatorics** › [Recursions, Catalan & generating functions](../README.md) › **Medium** · problem 15 of 30  
Thinking moves: [Recursion & DP](../../../thinking-moves.md#move-rec)

<div class="ascent-progress"></div>

## Problem

How many strings of 5 pairs of correctly matched parentheses are there?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Condition on where the first "(" is matched.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$C_n=\sum_k C_kC_{n-1-k}$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$C_5=42$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The first "(" closes at some position, splitting the string into an inside part with $k$ pairs and an outside part with $n-1-k$ pairs. That gives the Catalan recursion and $C_5=42$. The closed form is $\frac1{n+1}\binom{2n}{n}$, from the reflection argument.

### The thinking move

Decompose at the first return.

### The trap

Answering $\binom{10}5=252$.

### Variation

How many binary trees have 5 internal nodes? (42 again: a bijection.)

</details>

---

[← Making change](../easy/making-change.md) · [Combinatorics index](../../README.md) · [Triangulating an octagon →](triangulating-an-octagon.md)
