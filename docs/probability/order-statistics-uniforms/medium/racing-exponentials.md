# Racing exponentials

**Probability** › [Order statistics & uniforms](../README.md) › **Medium** · problem 45 of 100  
Thinking moves: [Decompose into simpler parts](../../../thinking-moves.md#move-dec)

<div class="ascent-progress"></div>

## Problem

$X\sim\text{Exp}(1)$ and $Y\sim\text{Exp}(2)$ are independent (the arguments are rates). Find $P(X<Y)$ and $E[\min(X,Y)]$.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

The minimum of independent exponentials is exponential with the summed rate.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

The winner is chosen in proportion to the rates.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$P(X<Y)=1/3$; $E[\min]=1/3$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$\min(X,Y)\sim\text{Exp}(3)$, so its mean is $1/3$. $P(X<Y)=\frac{1}{1+2}$. Think of two independent alarm clocks: in each tiny interval $dt$ they ring with probabilities $1\,dt$ and $2\,dt$, so whichever rings first is decided by the ratio of rates, independently of *when* it rings.

### The thinking move

Competing exponentials: the min has the total rate, and the winner is in proportion to the rates.

### The trap

Answering $P(X<Y)=1/2$, or using means instead of rates.

### Variation

Three servers with rates 1, 2, 3. What is the probability the rate-1 server finishes last? (Second-stage race: $\frac{2}{6}\cdot\frac{3}{4}+\frac36\cdot\frac23=\frac14+\frac13=\frac{7}{12}$.)

</details>

---

[← Distance between two random points](distance-between-two-random-points.md) · [Probability index](../../README.md) · [The expected range →](the-expected-range.md)
