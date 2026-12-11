# Cycles of a random permutation

**Probability** › [Expectation & indicator variables](../README.md) › **Hard** · problem 18 of 100  
Thinking moves: [Linearity & indicators](../../../thinking-moves.md#move-lin) · [Decompose into simpler parts](../../../thinking-moves.md#move-dec)

<div class="ascent-progress"></div>

## Problem

A permutation of $\{1,\dots,n\}$ is chosen uniformly at random. What is the expected number of cycles?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Give each element weight $1/(\text{length of its cycle})$; the weights in each cycle sum to 1.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

The length of the cycle containing element 1 is uniform on $\{1,\dots,n\}$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$H_n = 1+\frac12+\dots+\frac1n\approx \ln n$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The number of cycles equals $\sum_i 1/L_i$, where $L_i$ is the length of $i$'s cycle. Each $L_i$ is uniform on $1..n$: build the cycle through $i$ step by step, and at each step the cycle closes with probability exactly $1/(\text{remaining})$. So $E[1/L_i]=\frac1n\sum_{l=1}^n\frac1l$, and the total is $n\cdot\frac{H_n}{n}=H_n$. The trick is turning a count of objects into a sum over elements, with each element carrying a fractional weight.

### The thinking move

Distribute a count over its members with fractional weights.

### The trap

Assuming cycles are rare, so the count is near 1.

### Variation

What is the probability that 1 and 2 are in the same cycle? (1/2)

</details>

---

[← Cards before the first ace](../medium/cards-before-the-first-ace.md) · [Probability index](../../README.md) · [Local maxima →](local-maxima.md)
