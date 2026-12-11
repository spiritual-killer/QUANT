# Most likely number of sixes

**Probability** › [Discrete distributions](../README.md) › **Medium** · problem 25 of 100  
Thinking moves: [Extremes, bounds & worst case](../../../thinking-moves.md#move-ext)

<div class="ascent-progress"></div>

## Problem

A fair die is rolled 20 times. What is the single most likely number of sixes?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Compare $P(k)$ with $P(k-1)$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

The ratio is $\frac{n-k+1}{k}\cdot\frac{p}{1-p}$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$3$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$\frac{P(k)}{P(k-1)}=\frac{21-k}{k}\cdot\frac15$, which is greater than 1 iff $k<3.5$. So the probabilities increase up to $k=3$ and then fall, and the mode is $\lfloor(n+1)p\rfloor=\lfloor 3.5\rfloor=3$. Ratios of consecutive terms are the cleanest way to find the peak of any discrete distribution.

### The thinking move

Use the ratio of successive probabilities to locate the mode.

### The trap

Answering the mean (3.33) or rounding it without checking.

### Variation

When are there two modes? (When $(n+1)p$ is an integer.)

</details>

---

[← Splitting a Poisson total](splitting-a-poisson-total.md) · [Probability index](../../README.md) · [Exactly half heads →](exactly-half-heads.md)
