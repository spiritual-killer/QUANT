# Two sixes in a row

**Probability** › [First-step analysis & patterns](../README.md) › **Medium** · problem 55 of 100  
Thinking moves: [Conditioning & first step](../../../thinking-moves.md#move-cond) · [Recursion & DP](../../../thinking-moves.md#move-rec)

<div class="ascent-progress"></div>

## Problem

You roll a fair die until two consecutive sixes appear. What is the expected number of rolls?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Use states for "no 6" and "just rolled a 6".

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$E_1=1+\frac56E_0$ and $E_0=1+\frac16E_1+\frac56E_0$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$42$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Solving gives $E_0=6+E_1$ and $E_1=1+\frac56E_0$, so $E_0=6+1+\frac56E_0$, which means $E_0=42$. In general, for $n$ consecutive successes with probability $p$, $E=\frac{1-p^n}{(1-p)p^n}$. With $p=1/6$ and $n=2$ this gives 42.

### The thinking move

First-step equations.

### The trap

Answering 36.

### Variation

What is the expected number of rolls until a 6 is followed immediately by a 5? (36, because the pattern doesn't overlap itself.)

</details>

---

[← HH versus TH](hh-versus-th.md) · [Probability index](../../README.md) · [Waiting for HTH →](waiting-for-hth.md)
