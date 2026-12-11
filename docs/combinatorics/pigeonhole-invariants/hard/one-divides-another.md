# One divides another

**Combinatorics** › [Pigeonhole & invariants](../README.md) › **Hard** · problem 23 of 30  
Thinking moves: [Extremes, bounds & worst case](../../../thinking-moves.md#move-ext)

<div class="ascent-progress"></div>

## Problem

Show that any 51 numbers from $\{1,\dots,100\}$ contain two numbers such that one divides the other.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Write each number as $2^a\cdot m$ with $m$ odd.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

How many possible odd parts are there?

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Group numbers by odd part: $n=2^a m$ with $m$ odd; there are 50 odd parts.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The odd part $m\in\{1,3,\dots,99\}$ takes 50 values. With 51 numbers, two share an odd part: $2^a m$ and $2^b m$, and the smaller divides the larger. The clever boxes are "chains" under divisibility.

### The thinking move

Pigeonhole on a structural invariant (the odd part).

### The trap

Trying multiples of small primes.

### Variation

Show 50 isn't enough. (Take $51..100$.)

</details>

---

[← Chessboard with missing corners](../medium/chessboard-with-missing-corners.md) · [Combinatorics index](../../README.md) · [Monotone subsequences →](monotone-subsequences.md)
