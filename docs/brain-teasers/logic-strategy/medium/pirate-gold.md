# Pirate gold

**Brain Teasers** › [Logic & strategy](../README.md) › **Medium** · problem 7 of 30  
Thinking moves: [Recursion & DP](../../../thinking-moves.md#move-rec) · [Conditioning & first step](../../../thinking-moves.md#move-cond)

<div class="ascent-progress"></div>

## Problem

Five ranked pirates split 100 coins. The most senior proposes a split, and all vote. With at least half in favour it passes; otherwise the proposer is thrown overboard and the next proposes. Pirates are perfectly rational, value survival first, then gold, then throwing others overboard. What does the senior pirate propose?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Solve from 2 pirates upward (backward induction).

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

With 2 pirates, the senior takes everything (his own vote is half).

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$(98,0,1,0,1)$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Two pirates: $(100,0)$. Three: $(99,0,1)$, buying the last pirate, who'd get 0 otherwise. Four: $(99,0,1,0)$. Five: give 1 coin each to the pirates who'd get 0 under the four-pirate plan: $(98,0,1,0,1)$. Each voter compares the offer with what they'd get in the next subgame.

### The thinking move

Backward induction from the smallest case.

### The trap

Proposing an equal split.

### Variation

With 6 pirates? ($(98,0,1,0,1,0)$)

</details>

---

[← Poisoned wine](poisoned-wine.md) · [Brain Teasers index](../../README.md) · [Twelve coins, three weighings →](../hard/twelve-coins-three-weighings.md)
