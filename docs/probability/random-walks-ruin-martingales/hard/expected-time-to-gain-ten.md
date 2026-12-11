# Expected time to gain ten

**Probability** › [Random walks, ruin & martingales](../README.md) › **Hard** · problem 70 of 100  
Thinking moves: [Invariants & martingales](../../../thinking-moves.md#move-inv)

<div class="ascent-progress"></div>

## Problem

A random walk steps $+1$ with probability 0.6 and $-1$ with probability 0.4. What is the expected time to first reach $+10$?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

$S_t-(p-q)t$ is a martingale.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Apply optional stopping (the stopping time has finite mean).

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$50$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$E[S_T]=(p-q)E[T]$, so $10=0.2E[T]$ and $E[T]=50$. This is Wald's identity: the walk drifts at speed $0.2$ per step, so covering 10 takes 50 steps on average.

### The thinking move

Compensate drift to build a martingale (Wald's identity).

### The trap

Applying optional stopping when $E[T]=\infty$, as in the fair case with a one-sided target.

### Variation

What is the variance of $T$? ($10\cdot\frac{4pq}{(p-q)^3}=10\cdot\frac{0.96}{0.008}=1200$)

</details>

---

[← Will a winning walk ever lose a dollar?](will-a-winning-walk-ever-lose-a-dollar.md) · [Probability index](../../README.md) · [One reroll →](../../games-betting-optimal-stopping/easy/one-reroll.md)
