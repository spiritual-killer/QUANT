# Seven outcomes from a die

**Brain Teasers** › [Classic quant teasers](../README.md) › **Medium** · problem 25 of 30  
Thinking moves: [Bijections & clever counting](../../../thinking-moves.md#move-bij)

<div class="ascent-progress"></div>

## Problem

Using only a fair six-sided die, generate a uniformly random integer from 1 to 7. What is the expected number of rolls?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Make an outcome space whose size is a multiple of 7.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Rejection sampling.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Roll twice (36 outcomes), map 35 of them to 1–7 (5 each), and re-roll on the 36th. Expected rolls $=2\cdot\frac{36}{35}\approx2.06$.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Two rolls give 36 equally likely outcomes. Keeping 35 gives an exact multiple of 7. Rejecting the leftover keeps uniformity, and the expected number of rounds is $36/35$. Rejection sampling trades a little extra randomness for exactness.

### The thinking move

Rejection sampling.

### The trap

Summing dice mod 7, which isn't uniform.

### Variation

From a fair coin, generate uniform 1–3? (Two flips; reject one of the four outcomes; expected 8/3 flips.)

</details>

---

[← Two eggs, 100 floors](two-eggs-100-floors.md) · [Brain Teasers index](../../README.md) · [Lily pads →](lily-pads.md)
