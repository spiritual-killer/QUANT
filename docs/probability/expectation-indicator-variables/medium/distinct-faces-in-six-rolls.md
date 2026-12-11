# Distinct faces in six rolls

**Probability** › [Expectation & indicator variables](../README.md) › **Medium** · problem 14 of 100  
Thinking moves: [Linearity & indicators](../../../thinking-moves.md#move-lin) · [Complement & inclusion–exclusion](../../../thinking-moves.md#move-comp)

<div class="ascent-progress"></div>

## Problem

You roll a fair die six times. What is the expected number of *distinct* faces that appear?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Use an indicator for each face appearing at least once.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$P(\text{face } j \text{ never appears})=(5/6)^6$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$6\left(1-(5/6)^6\right)\approx3.99$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

For each face $j$, $P(\text{seen})=1-(5/6)^6\approx0.665$, so $E=6\times0.665\approx3.99$. Thinking about the *complement* (the face never appears) turns a messy "at least once" into one product.

### The thinking move

Indicators plus complements.

### The trap

Expecting "about 6" because there are six rolls; collisions are common.

### Variation

How many rolls until the expected number of distinct faces exceeds 5? (10 rolls.)

</details>

---

[← Hat check](../easy/hat-check.md) · [Probability index](../../README.md) · [Runs in coin flips →](runs-in-coin-flips.md)
