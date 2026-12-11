# Three tries

**Probability** › [Games, betting & optimal stopping](../README.md) › **Easy** · problem 72 of 100  
Thinking moves: [Recursion & DP](../../../thinking-moves.md#move-rec) · [Conditioning & first step](../../../thinking-moves.md#move-cond)

<div class="ascent-progress"></div>

## Problem

You may roll a die up to three times, keeping the last roll you make. What is the fair price?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Work backward: the last roll is worth 3.5.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

With two rolls left the value is 4.25 (from the previous problem).

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$14/3\approx4.67$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

With 3 rolls left, keep 5 or 6 (both above 4.25) and otherwise continue: $\frac{5+6}6+\frac46\cdot4.25=\frac{11}6+\frac{17}6=\frac{28}6=\frac{14}3$. Each extra option raises the bar for stopping.

### The thinking move

Backward induction.

### The trap

Using the same threshold at every stage.

### Variation

As the number of rolls grows, what does the value tend to? (6)

</details>

---

[← One reroll](one-reroll.md) · [Probability index](../../README.md) · [Fair odds on a dice bet →](fair-odds-on-a-dice-bet.md)
