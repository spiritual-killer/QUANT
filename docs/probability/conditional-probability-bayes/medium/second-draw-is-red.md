# Second draw is red

**Probability** › [Conditional probability & Bayes](../README.md) › **Medium** · problem 6 of 100  
Thinking moves: [Symmetry](../../../thinking-moves.md#move-sym)

<div class="ascent-progress"></div>

## Problem

An urn contains 5 red and 3 blue balls. Two are drawn without replacement. Given that the *second* ball is red, what is the probability the first was red?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Is there a symmetry between the first and second draws?

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

The pair (first, second) has the same distribution as (second, first).

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$4/7$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Draws without replacement are exchangeable, so $P(\text{1st red}\mid\text{2nd red})=P(\text{2nd red}\mid\text{1st red})=4/7$. Checking directly: $P(\text{both red})=\frac58\cdot\frac47=\frac{5}{14}$ and $P(\text{2nd red})=\frac58$, giving $\frac{5/14}{5/8}=\frac47$. Time order doesn't matter for information: a random shuffle has no arrow of time.

### The thinking move

Exchangeability: relabel the order of draws to turn a hard conditional into an easy one.

### The trap

Thinking later draws can't inform earlier ones.

### Variation

Given the 3rd and 4th draws are both blue, what's the probability the first is red? (5/6)

</details>

---

[← Five heads from a suspicious coin](five-heads-from-a-suspicious-coin.md) · [Probability index](../../README.md) · [The cab witness →](the-cab-witness.md)
