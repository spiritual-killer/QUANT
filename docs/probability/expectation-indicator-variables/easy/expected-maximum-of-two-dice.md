# Expected maximum of two dice

**Probability** › [Expectation & indicator variables](../README.md) › **Easy** · problem 12 of 100  
Thinking moves: [Extremes, bounds & worst case](../../../thinking-moves.md#move-ext) · [Decompose into simpler parts](../../../thinking-moves.md#move-dec)

<div class="ascent-progress"></div>

## Problem

Two fair dice are rolled. What is the expected value of the larger of the two numbers?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

First find $P(\max\le k)$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$P(\max = k)=\frac{k^2-(k-1)^2}{36}=\frac{2k-1}{36}$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$161/36\approx4.47$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$P(\max\le k)=(k/6)^2$, so $P(\max=k)=(2k-1)/36$. Then $E=\sum_{k=1}^6 k(2k-1)/36=(2\cdot91-21)/36=161/36$. For the maximum, the CDF is the natural object because $\{\max\le k\}=\{\text{all}\le k\}$ factorises over independent dice.

### The thinking move

Max ↔ CDF product; min ↔ survival-function product.

### The trap

Guessing it is just above 3.5 without computing; it is much higher.

### Variation

Expected minimum? (91/36, and min + max = sum, so the two must add to 7.)

</details>

---

[← Waiting for a six](waiting-for-a-six.md) · [Probability index](../../README.md) · [Hat check →](hat-check.md)
