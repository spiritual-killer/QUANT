# Collecting all six faces

**Probability** › [Expectation & indicator variables](../README.md) › **Medium** · problem 16 of 100  
Thinking moves: [Decompose into simpler parts](../../../thinking-moves.md#move-dec) · [Linearity & indicators](../../../thinking-moves.md#move-lin)

<div class="ascent-progress"></div>

## Problem

How many rolls of a fair die do you expect to need until every face has appeared at least once?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Split the wait into stages: the time to see a new face when you already have $k$ faces.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Stage $k$ is geometric with success probability $(6-k)/6$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$6H_6=14.7$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

With $k$ faces seen, a new face appears with probability $(6-k)/6$, so that stage takes $6/(6-k)$ rolls on average. Summing gives $6(1+\tfrac12+\dots+\tfrac16)=6H_6=14.7$. The last face is the slowest (6 rolls on average by itself), which is why the coupon collector takes about $n\ln n$.

### The thinking move

Decompose a long wait into independent geometric stages.

### The trap

Answering 6.

### Variation

For $n$ coupons, roughly how many draws do you need, and what's the scale of the fluctuation? ($n\ln n$ draws, give or take about $n$.)

</details>

---

[← Runs in coin flips](runs-in-coin-flips.md) · [Probability index](../../README.md) · [Cards before the first ace →](cards-before-the-first-ace.md)
