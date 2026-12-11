# Who wants to buy?

**Miscellaneous** › [Market making & betting](../README.md) › **Medium** · problem 15 of 20  
Thinking moves: [Bayes & odds](../../../thinking-moves.md#move-bayes)

<div class="ascent-progress"></div>

## Problem

You quote a coin-flip contract paying 100 if heads. A trader is informed (knows the outcome) with probability 0.2 and otherwise trades randomly (buys or sells with equal chance). The trader buys. What is $P(\text{heads}\mid\text{buy})$, and where should your offer be?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

$P(\text{buy}\mid H)=0.2+0.8\cdot0.5$ and $P(\text{buy}\mid T)=0.8\cdot0.5$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Bayes with a prior of 1/2.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$0.6$; your offer should be at least 60.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$P(\text{buy}\mid H)=0.6$ and $P(\text{buy}\mid T)=0.4$, so $P(H\mid\text{buy})=0.6$. The fact that someone wants to trade with you is information. Quotes must already account for what a trade reveals (the Glosten–Milgrom model). That's why spreads exist even without inventory risk.

### The thinking move

Condition on the counterparty's action.

### The trap

Quoting 50/50 because the coin is fair.

### Variation

What's the bid? (40, by symmetry.)

</details>

---

[← Making a market on a squared die](../easy/making-a-market-on-a-squared-die.md) · [Miscellaneous index](../../README.md) · [Kelly at 2:1 odds →](kelly-at-21-odds.md)
