# Chameleons

**Brain Teasers** › [Classic quant teasers](../README.md) › **Medium** · problem 27 of 30  
Thinking moves: [Invariants & martingales](../../../thinking-moves.md#move-inv)

<div class="ascent-progress"></div>

## Problem

An island has 13 red, 15 green and 17 blue chameleons. When two of different colours meet, both change to the third colour. Can all the chameleons become the same colour?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Look at the differences between counts mod 3.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

How does a meeting change $(r,g,b)$?

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

No.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

A meeting changes two counts by $-1$ and one by $+2$, so every pairwise difference changes by 0 or $\pm3$. Differences mod 3 are invariant. To end with all one colour you need two counts at 0, so their difference is $0\bmod3$. But $13,15,17$ are $1,0,2\bmod3$, all distinct, so no difference is ever $0\bmod3$.

### The thinking move

Find an invariant mod $k$.

### The trap

Trying sequences of meetings.

### Variation

With 13, 16, 17? (Yes, because $13\equiv16\pmod3$.)

</details>

---

[← Lily pads](lily-pads.md) · [Brain Teasers index](../../README.md) · [Hats in a line →](../hard/hats-in-a-line.md)
