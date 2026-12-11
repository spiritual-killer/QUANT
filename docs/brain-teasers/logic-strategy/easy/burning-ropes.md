# Burning ropes

**Brain Teasers** › [Logic & strategy](../README.md) › **Easy** · problem 2 of 30  
Thinking moves: [Invariants & martingales](../../../thinking-moves.md#move-inv)

<div class="ascent-progress"></div>

## Problem

Two ropes each burn for exactly 60 minutes, but unevenly (half a rope doesn't take 30 minutes). How can you measure 45 minutes?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Lighting both ends halves the remaining time, whatever the burn pattern.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Use one rope to time 30 minutes.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Light rope A at both ends and rope B at one end. When A finishes (30 min), light B's other end; B finishes 15 minutes later.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Two flames meet after exactly half the total burn time, regardless of unevenness. That gives 30, and then the 30 minutes left on B, burned from both ends, gives 15 more. The invariant is total burn time, not length.

### The thinking move

Find the quantity that is invariant (time) when the obvious one (length) isn't.

### The trap

Folding or cutting the rope by length.

### Variation

How many distinct times can you measure with two ropes? (Including 15, 30, 45, 60, 75, 90 and more.)

</details>

---

[← Measuring 4 litres](measuring-4-litres.md) · [Brain Teasers index](../../README.md) · [Three switches →](three-switches.md)
