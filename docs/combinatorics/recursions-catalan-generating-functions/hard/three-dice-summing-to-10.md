# Three dice summing to 10

**Combinatorics** › [Recursions, Catalan & generating functions](../README.md) › **Hard** · problem 18 of 30  
Thinking moves: [Complement & inclusion–exclusion](../../../thinking-moves.md#move-comp)

<div class="ascent-progress"></div>

## Problem

In how many ways (ordered) can three dice show a total of 10? Use a generating function or an equivalent method.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

The coefficient of $x^{10}$ in $(x+\dots+x^6)^3$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Equivalently, count $y_1+y_2+y_3=7$ with $0\le y_i\le5$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$27$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

There are $\binom92=36$ non-negative solutions, minus those with some $y_i\ge6$: $3\binom32=9$. That gives 27, so $P(\text{sum}=10)=27/216=1/8$. Generating functions turn convolution (sums of independent pieces) into multiplication.

### The thinking move

Generating function ↔ bounded stars and bars.

### The trap

Missing the upper bound of 6.

### Variation

Which totals of 3 dice are most likely? (10 and 11, each 27/216.)

</details>

---

[← Never below zero](never-below-zero.md) · [Combinatorics index](../../README.md) · [Socks in the dark →](../../pigeonhole-invariants/easy/socks-in-the-dark.md)
