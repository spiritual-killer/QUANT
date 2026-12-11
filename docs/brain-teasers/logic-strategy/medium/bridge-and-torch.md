# Bridge and torch

**Brain Teasers** › [Logic & strategy](../README.md) › **Medium** · problem 4 of 30  
Thinking moves: [Extremes, bounds & worst case](../../../thinking-moves.md#move-ext)

<div class="ascent-progress"></div>

## Problem

Four people take 1, 2, 5 and 10 minutes to cross a bridge. At most two cross at a time with one torch, which must be carried on every crossing; a pair moves at the slower person's pace. What is the minimum total time?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Send the two slowest together.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Let the fastest two do the shuttling.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$17$ minutes.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

1 and 2 cross (2), 1 returns (1), 5 and 10 cross (10), 2 returns (2), 1 and 2 cross (2): total 17. The naive plan (1 escorts everyone) takes 19. Pair the expensive items so their costs overlap.

### The thinking move

Batch the expensive operations together.

### The trap

Using the fastest person as the only shuttle.

### Variation

With times 1, 2, 3, 4? (11)

</details>

---

[← Three switches](../easy/three-switches.md) · [Brain Teasers index](../../README.md) · [25 horses →](25-horses.md)
