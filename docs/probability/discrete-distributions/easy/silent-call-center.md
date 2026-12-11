# Silent call center

**Probability** › [Discrete distributions](../README.md) › **Easy** · problem 23 of 100  
Thinking moves: [Approximation & scale](../../../thinking-moves.md#move-approx)

<div class="ascent-progress"></div>

## Problem

Calls arrive as a Poisson process at an average of 3 per hour. What is the probability of no calls in a 40-minute window?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

What is the Poisson rate for a 40-minute window?

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$P(N=0)=e^{-\lambda}$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$e^{-2}\approx0.135$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

40 minutes is $2/3$ hour, so $\lambda=3\cdot\frac23=2$ and $P(N=0)=e^{-2}$. A Poisson process is built from many tiny independent intervals, each with a small chance of an event. The chance that none of them fires is $(1-\lambda/n)^n\to e^{-\lambda}$.

### The thinking move

Scale the rate to the window.

### The trap

Using $\lambda=3$ for a 40-minute window.

### Variation

What's the probability of exactly one call in 20 minutes? ($e^{-1}\approx0.37$)

</details>

---

[← Memorylessness](memorylessness.md) · [Probability index](../../README.md) · [Splitting a Poisson total →](../medium/splitting-a-poisson-total.md)
