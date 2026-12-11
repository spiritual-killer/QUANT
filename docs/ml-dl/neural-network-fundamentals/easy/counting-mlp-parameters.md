# Counting MLP parameters

**ML & DL** › [Neural-network fundamentals](../README.md) › **Easy** · problem 61 of 100  
Thinking moves: [Decompose into simpler parts](../../../thinking-moves.md#move-dec)

<div class="ascent-progress"></div>

## Problem

An MLP has sizes 784 → 256 → 10 with biases. How many parameters does it have?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Each layer has $\text{in}\times\text{out}$ weights plus $\text{out}$ biases.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$784\cdot256+256+256\cdot10+10$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$203{,}530$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$200{,}704+256+2{,}560+10=203{,}530$. The first layer dominates: input dimension times width. That's why convolutions (weight sharing) were essential for images.

### The thinking move

Parameter accounting by layer.

### The trap

Forgetting the biases or double-counting layers.

### Variation

Replace the first layer with a $5\times5$ conv with 32 channels on a 1-channel $28\times28$ input. Parameters? ($32\cdot25+32=832$)

</details>

---

[← Weight decay inside Adam](../../optimisation-for-learning/hard/weight-decay-inside-adam.md) · [ML & DL index](../../README.md) · [Why non-linearities? →](why-non-linearities.md)
