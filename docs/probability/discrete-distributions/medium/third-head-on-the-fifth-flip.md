# Third head on the fifth flip

**Probability** › [Discrete distributions](../README.md) › **Medium** · problem 27 of 100  
Thinking moves: [Bijections & clever counting](../../../thinking-moves.md#move-bij) · [Decompose into simpler parts](../../../thinking-moves.md#move-dec)

<div class="ascent-progress"></div>

## Problem

A fair coin is flipped until the third head appears. What is the probability that this happens on exactly the 5th flip, and what is the expected number of flips?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

The 5th flip must be heads. What must happen in the first 4?

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Expected time is a sum of three geometric waits.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$P=\binom42/2^5=3/16$; $E=6$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

You need exactly 2 heads in the first 4 flips and then a head: $\binom42\cdot\frac1{2^4}\cdot\frac12=\frac{6}{32}$. The wait is three independent Geom(1/2) stages, so $E=3\cdot2=6$. Pinning the last event to a fixed flip is the key negative-binomial move.

### The thinking move

Fix the last success, then count the arrangements before it.

### The trap

Using $\binom52$ and forgetting that the last flip must be a head.

### Variation

What is the probability that the 3rd head comes before the 3rd tail? (1/2)

</details>

---

[← Exactly half heads](exactly-half-heads.md) · [Probability index](../../README.md) · [Thinned Poisson streams →](../hard/thinned-poisson-streams.md)
