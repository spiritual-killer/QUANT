# Odd handshakes

**Brain Teasers** › [Numbers & digits](../README.md) › **Medium** · problem 16 of 30  
Thinking moves: [Bijections & clever counting](../../../thinking-moves.md#move-bij) · [Invariants & martingales](../../../thinking-moves.md#move-inv)

<div class="ascent-progress"></div>

## Problem

At a party, people shake hands. Prove that the number of people who made an odd number of handshakes is even.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Each handshake adds 1 to two people's counts.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

When is a sum of integers even?

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

The sum of all handshake counts is twice the number of handshakes, so it's even; therefore the number of odd terms is even.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$\sum\deg=2E$. A sum is even iff it has an even number of odd terms. This handshake lemma is the simplest double-counting argument: count the same thing two ways.

### The thinking move

Double counting.

### The trap

Trying small cases forever.

### Variation

Can 7 people each shake hands with exactly 3 others? (No: $7\cdot3$ is odd.)

</details>

---

[← Clock hands overlapping](clock-hands-overlapping.md) · [Brain Teasers index](../../README.md) · [Open lockers →](open-lockers.md)
