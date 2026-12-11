# Fair gambler's ruin

**Probability** › [Random walks, ruin & martingales](../README.md) › **Easy** · problem 61 of 100  
Thinking moves: [Invariants & martingales](../../../thinking-moves.md#move-inv)

<div class="ascent-progress"></div>

## Problem

You start with \$3 and bet \$1 on fair coin flips until you reach \$10 or go broke. What is the probability you reach \$10?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Your wealth is a martingale.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Expected final wealth equals starting wealth.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$3/10$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

By optional stopping, $E[\text{final}]=3=10p+0(1-p)$, so $p=3/10$. In a fair game you can't change your expected wealth. You can only reshape its distribution.

### The thinking move

Martingale + optional stopping.

### The trap

Thinking the answer depends on how many bets you make.

### Variation

How long does the game last on average? (21 flips.)

</details>

---

[← Random walk with a wall](../../first-step-analysis-patterns/hard/random-walk-with-a-wall.md) · [Probability index](../../README.md) · [Duration of a fair game →](duration-of-a-fair-game.md)
