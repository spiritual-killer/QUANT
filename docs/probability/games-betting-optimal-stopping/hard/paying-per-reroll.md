# Paying per reroll

**Probability** › [Games, betting & optimal stopping](../README.md) › **Hard** · problem 79 of 100  
Thinking moves: [Recursion & DP](../../../thinking-moves.md#move-rec) · [Calculus & optimality conditions](../../../thinking-moves.md#move-calc)

<div class="ascent-progress"></div>

## Problem

You roll a die. You may keep the face value as your payout, or pay \$1 to roll again, as many times as you like, keeping the last roll. What is the game worth (the first roll is free)?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Let $V$ be the value of the option "pay \$1 and roll again". Then $V=-1+E[\max(X,V)]$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Try stopping thresholds of 3, 4 and 5.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$\$4$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Stopping on $X\ge k$ gives $V(7-k)=S_k-6$, where $S_k$ is the sum of faces at least $k$. That gives $k=4$: $V=3$, $k=3$: $V=3$ and $k=5$: $V=2.5$. So $V=3$: keep 4 or more. The game is worth $E[\max(X,3)]=\frac{3\cdot3+4+5+6}6=4$. With a per-step cost, the stationary threshold solves a fixed-point equation.

### The thinking move

Fixed point of the continuation value.

### The trap

Ignoring that the cost lowers your threshold.

### Variation

If each reroll cost \$0.50? (Then $V=4$, so keep 4 or more; the game is worth $E[\max(X,4)]=4.5$.)

</details>

---

[← The red card game](the-red-card-game.md) · [Probability index](../../README.md) · [Laplace's bet →](laplaces-bet.md)
