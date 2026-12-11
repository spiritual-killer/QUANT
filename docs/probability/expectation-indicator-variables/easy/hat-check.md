# Hat check

**Probability** › [Expectation & indicator variables](../README.md) › **Easy** · problem 13 of 100  
Thinking moves: [Linearity & indicators](../../../thinking-moves.md#move-lin)

<div class="ascent-progress"></div>

## Problem

$n$ people throw their hats in a pile and each picks up a random hat. What is the expected number of people who get their own hat back?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Use an indicator for "person $i$ gets their own hat".

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Each indicator has expectation $1/n$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$1$ (for every $n$)

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Let $I_i=1$ if person $i$ gets their own hat. Then $E[I_i]=1/n$, and by linearity $E[\sum I_i]=n\cdot\frac1n=1$. Linearity holds even though the $I_i$ are dependent, because expectation of a sum never needs independence.

### The thinking move

Write a count as a sum of indicators, then use linearity.

### The trap

Trying to compute the full distribution of matches first.

### Variation

What is the variance of the number of matches? (Also 1, for $n\ge2$.)

</details>

---

[← Expected maximum of two dice](expected-maximum-of-two-dice.md) · [Probability index](../../README.md) · [Distinct faces in six rolls →](../medium/distinct-faces-in-six-rolls.md)
