# Last two digits of 3^100

**Brain Teasers** › [Numbers & digits](../README.md) › **Hard** · problem 19 of 30  
Thinking moves: [Invariants & martingales](../../../thinking-moves.md#move-inv)

<div class="ascent-progress"></div>

## Problem

Find the last two digits of $3^{100}$.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Work mod 100.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Compute $3^{10}\bmod100$ and $3^{20}\bmod100$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$01$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$3^{10}=59049\equiv49$ and $49^2=2401\equiv1$, so $3^{20}\equiv1\pmod{100}$ and $3^{100}=(3^{20})^5\equiv1$. Repeated squaring plus spotting a power that is $\equiv1$ collapses huge exponents. Euler's theorem predicts period dividing 40, and here it's 20.

### The thinking move

Repeated squaring mod $m$.

### The trap

Assuming you need $\varphi(100)=40$ exactly.

### Variation

The last two digits of $7^{2026}$? ($7^4=2401\equiv1$, so $7^{2026}\equiv7^2=49$.)

</details>

---

[← Consecutive products plus one](consecutive-products-plus-one.md) · [Brain Teasers index](../../README.md) · [Ants on a stick →](ants-on-a-stick.md)
