# Pólya's urn

**Probability** › [Random walks, ruin & martingales](../README.md) › **Medium** · problem 66 of 100  
Thinking moves: [Invariants & martingales](../../../thinking-moves.md#move-inv) · [Symmetry](../../../thinking-moves.md#move-sym)

<div class="ascent-progress"></div>

## Problem

An urn holds 1 red and 1 blue ball. Repeatedly draw a ball, then return it with one more ball of the same colour. What is the probability that the third ball drawn is red, and what does the fraction of red converge to?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

The fraction of red balls is a martingale.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Count sequences: every sequence with $k$ reds in $n$ draws has the same probability.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$1/2$; it converges to a random limit that is Uniform(0,1).

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The red fraction is a martingale, so each draw is red with probability $1/2$ unconditionally. The probability of $k$ reds in $n$ draws is $\frac{1}{n+1}$ for every $k$, so the limit is uniform. Rich-get-richer dynamics lock in early randomness: the urn is like drawing $p\sim U(0,1)$ and then flipping a $p$-coin forever.

### The thinking move

Martingale + exchangeability (de Finetti).

### The trap

Expecting the fraction to settle near 1/2.

### Variation

What is $P(\text{first two draws both red})$? (1/3)

</details>

---

[← The ballot problem](the-ballot-problem.md) · [Probability index](../../README.md) · [Exit time from a band →](exit-time-from-a-band.md)
