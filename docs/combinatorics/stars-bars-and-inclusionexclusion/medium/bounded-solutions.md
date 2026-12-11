# Bounded solutions

**Combinatorics** › [Stars & bars and inclusion–exclusion](../README.md) › **Medium** · problem 10 of 30  
Thinking moves: [Complement & inclusion–exclusion](../../../thinking-moves.md#move-comp)

<div class="ascent-progress"></div>

## Problem

How many non-negative integer solutions are there to $x_1+x_2+x_3=10$ with every $x_i\le5$?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Subtract the solutions where some variable is at least 6.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Can two variables both be at least 6?

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$21$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Total $\binom{12}2=66$. If $x_1\ge6$, set $x_1'=x_1-6$: $\binom62=15$ solutions, times 3 variables $=45$. Two variables at least 6 would sum past 10, so nothing to add back. $66-45=21$. Upper bounds become inclusion–exclusion over "violators".

### The thinking move

Inclusion–exclusion with shifted variables.

### The trap

Forgetting to check whether the double overlaps are empty.

### Variation

Number of ways to roll a total of 10 with three dice? (27)

</details>

---

[← Derangements of five](derangements-of-five.md) · [Combinatorics index](../../README.md) · [Surjections →](../hard/surjections.md)
