# Kelly betting

**Probability** › [Games, betting & optimal stopping](../README.md) › **Medium** · problem 77 of 100  
Thinking moves: [Calculus & optimality conditions](../../../thinking-moves.md#move-calc)

<div class="ascent-progress"></div>

## Problem

You can repeatedly bet on a coin that lands in your favour with probability 0.6, at even odds. What fraction of your bankroll should you bet each time to maximise long-run growth?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Maximise $E[\ln(\text{wealth multiplier})]$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$g(f)=0.6\ln(1+f)+0.4\ln(1-f)$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$20\%$ ($f^*=2p-1$)

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Setting $g'(f)=\frac{0.6}{1+f}-\frac{0.4}{1-f}=0$ gives $f=0.2$. In general $f^*=p-\frac qb$ for odds $b:1$. Wealth compounds multiplicatively, so the *log* is what adds up over many bets, and the law of large numbers then applies to the log-growth rate.

### The thinking move

Maximise expected log for repeated multiplicative bets.

### The trap

Betting everything because each bet has positive EV, which guarantees eventual ruin.

### Variation

What is the growth rate at $f=0.4$ (double Kelly)? (About zero.)

</details>

---

[← When to hold in Pig](when-to-hold-in-pig.md) · [Probability index](../../README.md) · [The red card game →](../hard/the-red-card-game.md)
