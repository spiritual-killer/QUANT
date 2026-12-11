# 25 horses

**Brain Teasers** › [Logic & strategy](../README.md) › **Medium** · problem 5 of 30  
Thinking moves: [Information & search](../../../thinking-moves.md#move-info) · [Extremes, bounds & worst case](../../../thinking-moves.md#move-ext)

<div class="ascent-progress"></div>

## Problem

25 horses, a track that races 5 at a time, and no stopwatch. What is the minimum number of races to find the 3 fastest?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Race 5 groups (5 races), then race the group winners (race 6).

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Which horses can still be in the top 3?

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$7$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

After the winners' race, only 5 horses remain possible: B1 and C1 from the winners' race, B2 and B3 from the fastest group, and C2 from the second group. (A1 is known to be fastest.) Race them, and the top 2 complete the top 3. Each race should eliminate as many candidates as possible: track what's still feasible.

### The thinking move

Prune the candidate set using order information.

### The trap

Answering 6, or racing more horses than necessary.

### Variation

How many races to find the fastest only? (6)

</details>

---

[← Bridge and torch](bridge-and-torch.md) · [Brain Teasers index](../../README.md) · [Poisoned wine →](poisoned-wine.md)
