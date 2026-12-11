# A lightbulb that doesn't age

**Probability** › [Continuous & geometric probability](../README.md) › **Easy** · problem 33 of 100  
Thinking moves: [Conditioning & first step](../../../thinking-moves.md#move-cond)

<div class="ascent-progress"></div>

## Problem

A bulb's lifetime is exponential with mean 1000 hours. It has already lasted 500 hours. What is the probability it lasts at least another 1000 hours?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

The exponential distribution is memoryless.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$P(T>t)=e^{-t/1000}$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$e^{-1}\approx0.368$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

By memorylessness, $P(T>1500\mid T>500)=P(T>1000)=e^{-1}$. The exponential models objects with a constant hazard rate: they don't wear out, so their age is irrelevant.

### The thinking move

A constant hazard rate means age doesn't matter.

### The trap

Computing $P(T>1500)$ without conditioning.

### Variation

Which real systems are *not* memoryless, and how would the hazard change? (Things that wear out have an increasing hazard; Weibull models with shape > 1 capture this.)

</details>

---

[← Points in a quarter disc](points-in-a-quarter-disc.md) · [Probability index](../../README.md) · [Triangle from a broken stick →](../medium/triangle-from-a-broken-stick.md)
