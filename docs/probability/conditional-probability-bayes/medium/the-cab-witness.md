# The cab witness

**Probability** › [Conditional probability & Bayes](../README.md) › **Medium** · problem 7 of 100  
Thinking moves: [Bayes & odds](../../../thinking-moves.md#move-bayes)

<div class="ascent-progress"></div>

## Problem

In a city, 85% of cabs are Green and 15% are Blue. A witness says the cab in a hit-and-run was Blue. Tests show the witness identifies colours correctly 80% of the time. What is the probability the cab was Blue?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Count the "says Blue" cases coming from each colour.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Compute $0.15\cdot0.8$ and $0.85\cdot0.2$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$12/29\approx 0.41$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Of every 100 cabs, $0.15\cdot0.8=12$ Blue cabs are correctly called Blue, and $0.85\cdot0.2=17$ Green cabs are wrongly called Blue. So $P(\text{Blue}\mid\text{says Blue})=12/29$. A reliable-sounding witness still loses to a lopsided base rate, because the errors fall on the far more numerous Green cabs.

### The thinking move

Two sources of the same observation: weigh each by its prior.

### The trap

Answering 0.8.

### Variation

How reliable would the witness need to be for "Blue" to be more likely than not? (Above 85%.)

</details>

---

[← Second draw is red](second-draw-is-red.md) · [Probability index](../../README.md) · [Testing twice →](../hard/testing-twice.md)
