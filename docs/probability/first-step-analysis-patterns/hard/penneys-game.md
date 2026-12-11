# Penney's game

**Probability** › [First-step analysis & patterns](../README.md) › **Hard** · problem 58 of 100  
Thinking moves: [Conditioning & first step](../../../thinking-moves.md#move-cond)

<div class="ascent-progress"></div>

## Problem

Your opponent picks HHH. You get to pick another 3-flip pattern; a fair coin is then flipped until one pattern appears. Which pattern should you pick, and what is your win probability?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

When can HHH possibly win against THH?

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Any T before the first HHH means THH arrives first.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

THH, winning with probability $7/8$.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

HHH wins only if the first three flips are HHH (probability 1/8). Otherwise there's a T before the first HHH, and the HH that HHH needs will be preceded by that T, completing THH first. So THH wins with probability 7/8. Patterns are not "transitive": every pattern can be beaten by another.

### The thinking move

Build a pattern that preys on the opponent's prefix.

### The trap

Thinking all patterns are equally strong.

### Variation

Against HTH, what's the best response? (HHT, winning 2/3.)

</details>

---

[← Across the cube](../medium/across-the-cube.md) · [Probability index](../../README.md) · [Waiting for HHH →](waiting-for-hhh.md)
