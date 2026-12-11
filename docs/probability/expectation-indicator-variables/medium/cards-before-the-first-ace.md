# Cards before the first ace

**Probability** › [Expectation & indicator variables](../README.md) › **Medium** · problem 17 of 100  
Thinking moves: [Symmetry](../../../thinking-moves.md#move-sym) · [Linearity & indicators](../../../thinking-moves.md#move-lin)

<div class="ascent-progress"></div>

## Problem

A standard 52-card deck is shuffled. What is the expected number of cards that appear before the first ace?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Fix one non-ace card. What is the chance it comes before all four aces?

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Among that card and the four aces, each is equally likely to come first.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$48/5=9.6$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

A given non-ace precedes all four aces with probability $1/5$ by symmetry. There are 48 non-aces, so $E=48/5$. The four aces split the 48 other cards into 5 gaps of equal expected size, $48/5$ each.

### The thinking move

Symmetry among a small relevant subset of cards.

### The trap

Using $52/4=13$.

### Variation

What is the expected position of the second ace? (2 × 53/5 = 21.2)

</details>

---

[← Collecting all six faces](collecting-all-six-faces.md) · [Probability index](../../README.md) · [Cycles of a random permutation →](../hard/cycles-of-a-random-permutation.md)
