# Ants on a stick

**Brain Teasers** › [Numbers & digits](../README.md) › **Hard** · problem 20 of 30  
Thinking moves: [Symmetry](../../../thinking-moves.md#move-sym)

<div class="ascent-progress"></div>

## Problem

100 ants are placed at random points on a 1-metre stick, each facing left or right at random, walking at 1 m/min. When two ants meet, both reverse direction. Ants fall off the ends. What is the maximum possible time until all ants have fallen off?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Does a collision change the set of positions over time?

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Imagine the ants passing through each other instead.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$1$ minute.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Swapping labels at each collision shows that the system behaves as if the ants pass through each other: the multiset of positions is the same. Each "ghost" ant walks straight off within 1 minute. Relabelling turns a complex interaction into independent motion.

### The thinking move

Relabelling symmetry: collisions = pass-throughs.

### The trap

Simulating the collisions.

### Variation

In the pass-through view, how many times does a given *labelled* ant change direction? (That depends on collisions, but the *time* until it falls off is still at most 1 minute.)

</details>

---

[← Last two digits of 3^100](last-two-digits-of-3100.md) · [Brain Teasers index](../../README.md) · [Angle at 3:15 →](../../classic-quant-teasers/easy/angle-at-315.md)
