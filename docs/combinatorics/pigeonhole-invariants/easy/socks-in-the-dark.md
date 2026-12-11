# Socks in the dark

**Combinatorics** › [Pigeonhole & invariants](../README.md) › **Easy** · problem 19 of 30  
Thinking moves: [Extremes, bounds & worst case](../../../thinking-moves.md#move-ext)

<div class="ascent-progress"></div>

## Problem

A drawer has 10 black and 10 white socks. Drawing in the dark, how many must you take to guarantee a matching pair? A black pair?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Worst case: what's the most you can draw without succeeding?

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

For a black pair, the worst case is drawing all whites first.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$3$ for a matching pair; $12$ for a black pair.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Two socks can be different colours, but three must contain two of one colour (pigeonhole with 2 holes). For a black pair, the worst case is 10 whites + 1 black, so you need 12. Guarantees are about the adversarial worst case, not typical luck.

### The thinking move

Pigeonhole: find the largest failing configuration, then add one.

### The trap

Answering 2, or 11 for the black pair.

### Variation

With 3 colours, how many socks guarantee 2 pairs (any colours)? (6)

</details>

---

[← Three dice summing to 10](../../recursions-catalan-generating-functions/hard/three-dice-summing-to-10.md) · [Combinatorics index](../../README.md) · [Five points in a square →](five-points-in-a-square.md)
