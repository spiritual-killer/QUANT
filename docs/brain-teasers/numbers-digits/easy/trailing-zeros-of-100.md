# Trailing zeros of 100!

**Brain Teasers** › [Numbers & digits](../README.md) › **Easy** · problem 11 of 30  
Thinking moves: [Decompose into simpler parts](../../../thinking-moves.md#move-dec)

<div class="ascent-progress"></div>

## Problem

How many zeros does $100!$ end with?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Count factors of 5.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$\lfloor100/5\rfloor+\lfloor100/25\rfloor$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$24$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Each trailing zero needs a factor of 10, and 2s are plentiful, so count 5s: $20+4=24$. Legendre's formula sums $\lfloor n/p^k\rfloor$, because multiples of 25 contribute an extra 5.

### The thinking move

Count the scarce resource.

### The trap

Answering 20 by forgetting the multiples of 25.

### Variation

Trailing zeros of $1000!$? (249)

</details>

---

[← The blue-eyed islanders](../../logic-strategy/hard/the-blue-eyed-islanders.md) · [Brain Teasers index](../../README.md) · [Gauss's sum →](gausss-sum.md)
