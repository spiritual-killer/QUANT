# 100 prisoners and 100 boxes

**Brain Teasers** › [Logic & strategy](../README.md) › **Hard** · problem 9 of 30  
Thinking moves: [Decompose into simpler parts](../../../thinking-moves.md#move-dec) · [Symmetry](../../../thinking-moves.md#move-sym)

<div class="ascent-progress"></div>

## Problem

100 prisoners each must find their own number among 100 boxes (each holding a random distinct number), opening at most 50 boxes each, with no communication. All must succeed or all die. Random guessing gives $2^{-100}$. What strategy gives about 31%?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

The boxes define a permutation.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Your number is in the cycle that starts at your box.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Each prisoner opens the box with their own number, then the box numbered by what they find, and so on (following the permutation's cycle). Everyone succeeds iff no cycle is longer than 50: $P=1-\sum_{k=51}^{100}\frac1k\approx0.31$.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Following the cycle guarantees that you find your number within the length of your cycle. Everyone fails together exactly when some cycle is longer than 50, which has probability $\sum_{k>50}1/k\approx\ln2$. The strategy *correlates* the prisoners' successes. Coordination can turn independent long shots into a shared good bet.

### The thinking move

Correlate outcomes through shared structure.

### The trap

Assuming no strategy beats independent guessing.

### Variation

For large $n$ (opening $n/2$), what's the limiting success probability? ($1-\ln2\approx0.307$)

</details>

---

[← Twelve coins, three weighings](twelve-coins-three-weighings.md) · [Brain Teasers index](../../README.md) · [The blue-eyed islanders →](the-blue-eyed-islanders.md)
