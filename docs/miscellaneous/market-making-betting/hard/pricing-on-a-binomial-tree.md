# Pricing on a binomial tree

**Miscellaneous** › [Market making & betting](../README.md) › **Hard** · problem 17 of 20  
Thinking moves: [Invariants & martingales](../../../thinking-moves.md#move-inv)

<div class="ascent-progress"></div>

## Problem

A stock is at 100 and moves up or down 10% in each of two steps; interest rates are 0. Price a European call with strike 100 expiring after two steps.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

The risk-neutral up-probability $q$ satisfies $100=q\cdot110+(1-q)\cdot90$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

The terminal prices are 121, 99 and 81.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$5.25$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$q=1/2$. The payoffs are 21, 0 and 0, with probabilities $1/4$, $1/2$ and $1/4$, so the price is $21/4=5.25$. Risk-neutral probabilities aren't beliefs: they're the weights that make the stock fairly priced, and any option priced under them can be hedged by trading the stock. No-arbitrage pricing depends on replication, not expected returns.

### The thinking move

Replication ⇒ risk-neutral expectation.

### The trap

Using the "real-world" probability of going up.

### Variation

The put with strike 100? (Put–call parity with $r=0$: $5.25-(100-100)=5.25$; check: payoffs 0, 1, 19 give $\frac12\cdot1+\frac14\cdot19=5.25$.)

</details>

---

[← Kelly at 2:1 odds](../medium/kelly-at-21-odds.md) · [Miscellaneous index](../../README.md) · [Twenty questions →](../../information-coding/easy/twenty-questions.md)
