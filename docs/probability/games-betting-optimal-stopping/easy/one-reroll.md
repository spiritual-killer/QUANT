# One reroll

**Probability** › [Games, betting & optimal stopping](../README.md) › **Easy** · problem 71 of 100  
Thinking moves: [Conditioning & first step](../../../thinking-moves.md#move-cond) · [Extremes, bounds & worst case](../../../thinking-moves.md#move-ext)

<div class="ascent-progress"></div>

## Problem

You roll a die and are paid its face value in dollars. After seeing the first roll you may reroll once, but then you must take the second roll. What is the fair price of this game?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Reroll iff the first roll is below the value of a fresh roll.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

A fresh roll is worth 3.5.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$\$4.25$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Keep 4, 5 or 6 and reroll 1, 2 or 3. The value is $\frac16(4+5+6)+\frac36\cdot3.5=2.5+1.75=4.25$. Optimal stopping compares "take it now" with "the value of continuing", working backward from the end.

### The thinking move

Backward induction: continuation value as a threshold.

### The trap

Rerolling 4 because "4 is barely above average".

### Variation

With two rerolls allowed? (14/3)

</details>

---

[← Expected time to gain ten](../../random-walks-ruin-martingales/hard/expected-time-to-gain-ten.md) · [Probability index](../../README.md) · [Three tries →](three-tries.md)
