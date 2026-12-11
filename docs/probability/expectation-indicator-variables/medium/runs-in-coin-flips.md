# Runs in coin flips

**Probability** › [Expectation & indicator variables](../README.md) › **Medium** · problem 15 of 100  
Thinking moves: [Linearity & indicators](../../../thinking-moves.md#move-lin)

<div class="ascent-progress"></div>

## Problem

A fair coin is flipped 10 times. A run is a maximal block of identical outcomes (HHTHH has 3 runs). What is the expected number of runs?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

A new run starts at position 1 and at every position where the outcome changes.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

There are 9 adjacent pairs, each a "change" with probability 1/2.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$5.5$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The number of runs is $1 + \#\{i\le 9: X_{i+1}\ne X_i\}$. Each change indicator has probability 1/2, so $E=1+9/2=5.5$. Counting *boundaries* instead of runs makes linearity apply directly.

### The thinking move

Count boundaries, not blocks.

### The trap

Trying to sum over run lengths.

### Variation

With bias $p$, what is the expected number of runs? ($1+9\cdot2p(1-p)$.)

</details>

---

[← Distinct faces in six rolls](distinct-faces-in-six-rolls.md) · [Probability index](../../README.md) · [Collecting all six faces →](collecting-all-six-faces.md)
