# Sampling from a stream

**Miscellaneous** › [Algorithmic thinking](../README.md) › **Medium** · problem 11 of 20  
Thinking moves: [Invariants & martingales](../../../thinking-moves.md#move-inv)

<div class="ascent-progress"></div>

## Problem

You see a stream of unknown length, one item at a time, and must keep one item chosen uniformly at random using $O(1)$ memory. How?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Prove by induction that each of the first $i$ items is held with probability $1/i$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Item $j$ survives step $i$ with probability $1-1/i$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Reservoir sampling: keep item $i$ with probability $1/i$, replacing the current choice.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Item $j$ is chosen at step $j$ with probability $1/j$ and survives steps $j+1..n$ with probability $\prod_{i=j+1}^n\frac{i-1}{i}=\frac jn$, so overall $1/n$. The telescoping product makes it uniform. Randomised invariants let you process unbounded data.

### The thinking move

Maintain a probabilistic invariant by induction.

### The trap

Storing everything first.

### Variation

Keeping $k$ items? (Keep item $i$ with probability $k/i$ and evict a random reservoir slot.)

</details>

---

[← Maximum subarray](maximum-subarray.md) · [Miscellaneous index](../../README.md) · [Median of two sorted arrays →](../hard/median-of-two-sorted-arrays.md)
