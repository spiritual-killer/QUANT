# Making a market on a squared die

**Miscellaneous** › [Market making & betting](../README.md) › **Easy** · problem 14 of 20  
Thinking moves: [Extremes, bounds & worst case](../../../thinking-moves.md#move-ext)

<div class="ascent-progress"></div>

## Problem

A contract pays the square of a fair die roll (in dollars). What is its fair value? If you're asked to make a two-sided market, what might you quote?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

$E[X^2]=\frac{1+4+9+16+25+36}6$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

The spread should reflect uncertainty and risk.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Fair value $91/6\approx\$15.17$; for example, bid 14 and offer 16.5 (any sensible spread around 15.17).

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The fair value is $91/6$, not $3.5^2=12.25$, because of Jensen's inequality. The outcome distribution is wide (1 to 36), so a market maker quotes a spread around fair value to be paid for risk and possible adverse selection. Price the expectation first, then decide the width.

### The thinking move

Fair value = expectation; width = risk and information.

### The trap

Pricing at $(E[X])^2$.

### Variation

How does your quote change if the counterparty may have seen the roll? (Widen dramatically: adverse selection.)

</details>

---

[← Counting inversions](../../algorithmic-thinking/hard/counting-inversions.md) · [Miscellaneous index](../../README.md) · [Who wants to buy? →](../medium/who-wants-to-buy.md)
