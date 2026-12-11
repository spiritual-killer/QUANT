# Sum of a hundred dice

**Probability** › [Limit theorems, inequalities & estimation](../README.md) › **Medium** · problem 95 of 100  
Thinking moves: [Approximation & scale](../../../thinking-moves.md#move-approx)

<div class="ascent-progress"></div>

## Problem

Roll 100 fair dice. Estimate the probability that the total is at least 400.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Mean 350, variance $100\cdot35/12\approx291.7$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$z=(399.5-350)/17.08$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

About $0.2\%$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$\sigma\approx17.1$ and $z\approx2.90$, so $P\approx0.0019$. Totals of many independent pieces concentrate within a few $\sqrt n$ of the mean. Here 400 is "only" 50 above the mean but almost 3 standard deviations.

### The thinking move

CLT for sums.

### The trap

Comparing 400 to the range $100..600$ instead of to $\sigma$.

### Variation

What total is exceeded with probability 5%? (About 378.)

</details>

---

[← How many samples to estimate a proportion?](how-many-samples-to-estimate-a-proportion.md) · [Probability index](../../README.md) · [Jensen's inequality →](jensens-inequality.md)
