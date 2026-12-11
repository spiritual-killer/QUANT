# Two eggs, 100 floors

**Brain Teasers** › [Classic quant teasers](../README.md) › **Medium** · problem 24 of 30  
Thinking moves: [Extremes, bounds & worst case](../../../thinking-moves.md#move-ext)

<div class="ascent-progress"></div>

## Problem

You have 2 identical eggs and a 100-floor building. Find the highest safe floor with the minimum worst-case number of drops.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

If the first egg breaks, the second must search linearly.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Make the worst case equal across branches: drop from 14, then 27 (14+13), 39, …

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$14$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

With $d$ drops allowed, the first drop can be at floor $d$ (if it breaks, $d-1$ linear drops remain), the next $d-1$ floors higher, and so on, covering $d(d+1)/2$ floors. The smallest $d$ with $d(d+1)/2\ge100$ is 14. Balance the worst case across branches.

### The thinking move

Minimax design: equalise the worst case.

### The trap

Binary search (the first egg breaks at 50 and leaves 49 linear drops).

### Variation

With 3 eggs and 100 floors? (9)

</details>

---

[← A fair coin from a biased one](../easy/a-fair-coin-from-a-biased-one.md) · [Brain Teasers index](../../README.md) · [Seven outcomes from a die →](seven-outcomes-from-a-die.md)
