# Splitting a Poisson total

**Probability** › [Discrete distributions](../README.md) › **Medium** · problem 24 of 100  
Thinking moves: [Conditioning & first step](../../../thinking-moves.md#move-cond) · [Decompose into simpler parts](../../../thinking-moves.md#move-dec)

<div class="ascent-progress"></div>

## Problem

$X\sim\text{Pois}(1)$ and $Y\sim\text{Pois}(3)$ are independent. Given $X+Y=4$, what is $P(X=1)$?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Given the total, how is each event assigned to $X$ or $Y$?

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Each of the 4 events is from $X$ with probability $1/(1+3)$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$\binom41\frac14\left(\frac34\right)^3=27/64$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Conditioned on the total $n$, $X\sim\text{Bin}(n,\lambda_X/(\lambda_X+\lambda_Y))$. Here $X\sim\text{Bin}(4,1/4)$, so $P(X=1)=4\cdot\frac14\cdot\frac{27}{64}=\frac{27}{64}$. Think of a single merged stream in which each event is independently colored X or Y, in proportion to the rates.

### The thinking move

Merging and coloring: a Poisson superposition with independent labels.

### The trap

Thinking the conditional distribution is still Poisson.

### Variation

Given $X+Y=4$, what is $E[X]$? (1)

</details>

---

[← Silent call center](../easy/silent-call-center.md) · [Probability index](../../README.md) · [Most likely number of sixes →](most-likely-number-of-sixes.md)
