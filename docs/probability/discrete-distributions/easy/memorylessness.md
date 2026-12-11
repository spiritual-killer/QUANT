# Memorylessness

**Probability** › [Discrete distributions](../README.md) › **Easy** · problem 22 of 100  
Thinking moves: [Conditioning & first step](../../../thinking-moves.md#move-cond)

<div class="ascent-progress"></div>

## Problem

You flip a fair coin until the first head. The first three flips were tails. What is the expected number of *additional* flips needed?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Does the coin remember the past?

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

The future flips form the same experiment as at the start.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$2$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The flips are independent, so after any run of tails the future is a fresh geometric process with mean $1/p=2$. Formally, $P(N>m+k\mid N>m)=P(N>k)$. The geometric distribution is the only discrete distribution with this property.

### The thinking move

Recognise memorylessness and restart the clock.

### The trap

The gambler's fallacy ("heads is due").

### Variation

For the continuous analogue: if lifetimes are Exp(mean 10), what is the mean remaining life after surviving 5? (10)

</details>

---

[← Exactly three heads](exactly-three-heads.md) · [Probability index](../../README.md) · [Silent call center →](silent-call-center.md)
