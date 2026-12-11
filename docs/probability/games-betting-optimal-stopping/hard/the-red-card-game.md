# The red card game

**Probability** › [Games, betting & optimal stopping](../README.md) › **Hard** · problem 78 of 100  
Thinking moves: [Invariants & martingales](../../../thinking-moves.md#move-inv)

<div class="ascent-progress"></div>

## Problem

A shuffled deck has 26 red and 26 black cards. Cards are turned over one by one. At any moment, before a card is turned, you may say "next is red". You win if it is. You must call it at some point (if you never do, the last card counts). What strategy maximises your win probability?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

The fraction of reds among the remaining cards is a martingale.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Your win probability is the expected red fraction at your stopping time.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Every strategy wins with probability exactly $1/2$.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

When you stop, $P(\text{win})$ is the fraction of reds left. That fraction is a martingale, so by optional stopping its expected value at any stopping time is its initial value, $1/2$. Equivalently, calling "next card" has the same chance as calling "the last card", which is red with probability 1/2. Optional stopping shows that clever timing can't beat a fair game.

### The thinking move

Optional stopping kills timing strategies in fair games.

### The trap

Believing that waiting for a black-heavy start helps.

### Variation

What if you win when the next card is red, but must stop within the first 10 cards? (Still 1/2.)

</details>

---

[← Kelly betting](../medium/kelly-betting.md) · [Probability index](../../README.md) · [Paying per reroll →](paying-per-reroll.md)
