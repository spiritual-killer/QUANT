# HH versus TH

**Probability** › [First-step analysis & patterns](../README.md) › **Medium** · problem 54 of 100  
Thinking moves: [Conditioning & first step](../../../thinking-moves.md#move-cond)

<div class="ascent-progress"></div>

## Problem

A fair coin is flipped until either HH or TH appears. What is the probability that TH appears first?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

When can HH win at all?

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Once a T has appeared, can HH still come first?

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$3/4$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

HH wins only if the first two flips are HH (probability 1/4). Otherwise a T has appeared, and the first H after it completes TH before any HH can form. So TH wins with probability 3/4. Find the "trap" state from which one side is guaranteed to win.

### The thinking move

Look for absorbing advantages: states from which the outcome is decided.

### The trap

Assuming two equally likely patterns win equally often.

### Variation

Racing HTH against HHT, which wins more often? (HHT wins 2/3 of the time.)

</details>

---

[← Sunny or rainy](../easy/sunny-or-rainy.md) · [Probability index](../../README.md) · [Two sixes in a row →](two-sixes-in-a-row.md)
