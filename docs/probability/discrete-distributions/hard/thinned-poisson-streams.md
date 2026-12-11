# Thinned Poisson streams

**Probability** › [Discrete distributions](../README.md) › **Hard** · problem 28 of 100  
Thinking moves: [Decompose into simpler parts](../../../thinking-moves.md#move-dec)

<div class="ascent-progress"></div>

## Problem

Customers enter a shop as a Poisson process with rate 10 per hour. Each independently buys something with probability 0.3. In a given hour exactly 4 customers bought something. What is the expected number of customers who entered but didn't buy?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Split the stream into buyers and non-buyers.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Thinning a Poisson process gives *independent* Poisson streams.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$7$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Buyers are Pois(3) and non-buyers are Pois(7), and the two counts are independent. Knowing there were 4 buyers says nothing about non-buyers, so $E=7$. This independence is special to the Poisson: a binomial total split into parts gives dependent parts.

### The thinking move

Poisson thinning gives independent streams.

### The trap

Answering $4\cdot0.7/0.3\approx9.3$ by assuming a fixed buy ratio.

### Variation

If the total number of customers were fixed at 20, what would the answer be? (16)

</details>

---

[← Third head on the fifth flip](../medium/third-head-on-the-fifth-flip.md) · [Probability index](../../README.md) · [Even number of heads →](even-number-of-heads.md)
