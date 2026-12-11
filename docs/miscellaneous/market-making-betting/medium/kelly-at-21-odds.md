# Kelly at 2:1 odds

**Miscellaneous** › [Market making & betting](../README.md) › **Medium** · problem 16 of 20  
Thinking moves: [Calculus & optimality conditions](../../../thinking-moves.md#move-calc)

<div class="ascent-progress"></div>

## Problem

A bet pays 2:1 and wins with probability 0.4. What fraction of your bankroll should you stake under the Kelly criterion?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Maximise $p\ln(1+bf)+q\ln(1-f)$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Differentiate and set to zero.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$f^*=p-\frac{q}{b}=0.4-\frac{0.6}{2}=0.1$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The edge is $pb-q=0.2$ per unit staked, and Kelly stakes edge divided by odds: $0.2/2=0.1$. Many practitioners bet "half Kelly" to cut volatility at a small cost in growth, because estimation error in $p$ makes full Kelly risky.

### The thinking move

Edge / odds.

### The trap

Betting because the payoff is large, ignoring the probability.

### Variation

At what $p$ should you bet nothing? ($p\le1/3$)

</details>

---

[← Who wants to buy?](who-wants-to-buy.md) · [Miscellaneous index](../../README.md) · [Pricing on a binomial tree →](../hard/pricing-on-a-binomial-tree.md)
