# Waiting for HT

**Probability** › [First-step analysis & patterns](../README.md) › **Easy** · problem 52 of 100  
Thinking moves: [Conditioning & first step](../../../thinking-moves.md#move-cond)

<div class="ascent-progress"></div>

## Problem

A fair coin is flipped until the pattern HT first appears. What is the expected number of flips?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Once you have an H, what can stop you?

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Wait for an H, then wait for a T.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$4$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

First wait for an H (mean 2). After that, further H's keep you at "have H", and the first T completes the pattern (mean 2). Total 4. HT is faster than HH because HT can't overlap itself: a failed attempt at HH throws away progress, but a failed attempt at HT doesn't.

### The thinking move

Self-overlap of patterns controls waiting times.

### The trap

Assuming every length-2 pattern has the same waiting time.

### Variation

Which length-3 pattern has the longest wait? (HHH and TTT: 14.)

</details>

---

[← Waiting for HH](waiting-for-hh.md) · [Probability index](../../README.md) · [Sunny or rainy →](sunny-or-rainy.md)
