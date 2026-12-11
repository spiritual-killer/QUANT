# Binary strings without 11

**Combinatorics** › [Counting principles & bijections](../README.md) › **Hard** · problem 5 of 30  
Thinking moves: [Recursion & DP](../../../thinking-moves.md#move-rec)

<div class="ascent-progress"></div>

## Problem

How many binary strings of length 10 contain no two consecutive 1s?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Condition on the last character.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$a_n=a_{n-1}+a_{n-2}$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$144$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

A valid string ends in 0 (any valid string of length $n-1$ before it) or in 01 (any valid string of length $n-2$ before it). So $a_n=a_{n-1}+a_{n-2}$ with $a_1=2$ and $a_2=3$, giving $2,3,5,8,\dots,144$. Fibonacci numbers appear whenever a choice "uses up" one or two slots.

### The thinking move

Recursion by the last move.

### The trap

Trying inclusion–exclusion over adjacent pairs.

### Variation

Length-10 strings with no three consecutive 1s? (504, from the tribonacci recursion.)

</details>

---

[← No two consecutive](../medium/no-two-consecutive.md) · [Combinatorics index](../../README.md) · [Couples at a round table →](couples-at-a-round-table.md)
