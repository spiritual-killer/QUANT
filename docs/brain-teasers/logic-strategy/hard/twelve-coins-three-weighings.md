# Twelve coins, three weighings

**Brain Teasers** › [Logic & strategy](../README.md) › **Hard** · problem 8 of 30  
Thinking moves: [Information & search](../../../thinking-moves.md#move-info)

<div class="ascent-progress"></div>

## Problem

Twelve coins look identical, but one is counterfeit and is either heavier or lighter (you don't know which). With a balance scale and 3 weighings, can you always find the fake and tell whether it's heavy or light?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Count: each weighing has 3 outcomes.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

First weighing: 1–4 against 5–8. Plan for both the balance and the imbalance cases.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Yes. There are 24 possibilities and $3^3=27$ outcomes; a scheme exists, starting by weighing 4 against 4.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

If it balances, the fake is among 9–12 (8 possibilities): weigh 9, 10, 11 against 1, 2, 3 (known good) and resolve with one more weighing. If 1–4 is heavy, there are 8 possibilities (1–4 heavy or 5–8 light): weigh 1, 2, 5 against 3, 6, good, then finish with a single weighing in each branch. Each weighing must split the remaining possibilities into three roughly equal groups.

### The thinking move

Information-theoretic budgeting: split hypotheses evenly across outcomes.

### The trap

Weighing 6 against 6, which wastes the "balanced" outcome.

### Variation

What's the maximum number of coins for 3 weighings if you need only to find the fake, not whether it's heavy or light? (13)

</details>

---

[← Pirate gold](../medium/pirate-gold.md) · [Brain Teasers index](../../README.md) · [100 prisoners and 100 boxes →](100-prisoners-and-100-boxes.md)
