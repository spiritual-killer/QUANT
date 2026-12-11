# Exactly three heads

**Probability** › [Discrete distributions](../README.md) › **Easy** · problem 21 of 100  
Thinking moves: [Bijections & clever counting](../../../thinking-moves.md#move-bij)

<div class="ascent-progress"></div>

## Problem

A fair coin is flipped 5 times. What is the probability of exactly 3 heads?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Count the sequences with 3 heads.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Each of the $2^5$ sequences is equally likely.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$\binom53/2^5=10/32=5/16$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

There are $\binom53=10$ ways to choose which flips are heads, each with probability $1/32$, so the answer is $10/32$. The binomial formula $\binom nk p^k(1-p)^{n-k}$ is just (number of arrangements) × (probability of one arrangement).

### The thinking move

Count arrangements × probability of each.

### The trap

Using $3/5$ or forgetting the binomial coefficient.

### Variation

What's the probability of at least 3 heads? (1/2, by symmetry.)

</details>

---

[← Sum of uniforms exceeding 1](../../expectation-indicator-variables/hard/sum-of-uniforms-exceeding-1.md) · [Probability index](../../README.md) · [Memorylessness →](memorylessness.md)
