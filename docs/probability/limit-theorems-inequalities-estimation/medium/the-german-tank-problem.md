# The German tank problem

**Probability** › [Limit theorems, inequalities & estimation](../README.md) › **Medium** · problem 97 of 100  
Thinking moves: [Diagnosis & experiment design](../../../thinking-moves.md#move-diag) · [Approximation & scale](../../../thinking-moves.md#move-approx)

<div class="ascent-progress"></div>

## Problem

Tanks are numbered $1..N$. You capture 4 at random, with serial numbers whose maximum is 60. What is the minimum-variance unbiased estimate of $N$?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

The maximum underestimates $N$ on average.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Add the average gap between the sampled serial numbers.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$\hat N=m(1+1/k)-1=60\cdot1.25-1=74$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The $k$ samples split $1..N$ into roughly $k+1$ gaps. The average gap below the max is about $m/k$, so you add $m/k-1$ to the max: $60+15-1=74$. The MLE ($\hat N=m$) is biased low. Using the gap structure removes the bias.

### The thinking move

Correct a biased extreme with the typical gap size.

### The trap

Using the MLE (60) or twice the mean.

### Variation

What would the method-of-moments estimate (twice the sample mean minus 1) be if the serials were 10, 25, 40, 60? (66.5)

</details>

---

[← Jensen's inequality](jensens-inequality.md) · [Probability index](../../README.md) · [The delta method →](../hard/the-delta-method.md)
