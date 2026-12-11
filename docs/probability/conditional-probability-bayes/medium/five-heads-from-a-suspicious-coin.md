# Five heads from a suspicious coin

**Probability** › [Conditional probability & Bayes](../README.md) › **Medium** · problem 5 of 100  
Thinking moves: [Bayes & odds](../../../thinking-moves.md#move-bayes)

<div class="ascent-progress"></div>

## Problem

A bag holds 9 fair coins and 1 double-headed coin. You pick one at random and flip it 5 times, getting 5 heads. What is the probability it is the double-headed coin, and what is the probability the next flip is heads?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Use odds: prior odds × likelihood ratio.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

The likelihood ratio of 5 heads is $1 : (1/2)^5$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$P(\text{double})=32/41\approx 0.78$; $P(\text{next H})=73/82\approx 0.89$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Prior odds (double : fair) are $1:9$. The likelihood ratio for five heads is $1/(1/32)=32$, so the posterior odds are $32:9$ and $P=32/41$. Then $P(H)=\frac{32}{41}\cdot1+\frac{9}{41}\cdot\frac12=\frac{73}{82}$. Odds form is Bayes stripped to its core: each independent piece of evidence multiplies the odds by its likelihood ratio. That is why evidence accumulates so quickly.

### The thinking move

Bayes in odds form: posterior odds = prior odds × likelihood ratio.

### The trap

Saying the next flip is 1/2 "because flips are independent". They are independent only *given* the coin.

### Variation

How many consecutive heads would you need before you are 99% sure the coin is double-headed? (10, because you need $2^n \ge 891$.)

</details>

---

[← Monty Hall with four doors](monty-hall-with-four-doors.md) · [Probability index](../../README.md) · [Second draw is red →](second-draw-is-red.md)
