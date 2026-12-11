# Hoeffding's bound

**Probability** › [Limit theorems, inequalities & estimation](../README.md) › **Hard** · problem 100 of 100  
Thinking moves: [Extremes, bounds & worst case](../../../thinking-moves.md#move-ext)

<div class="ascent-progress"></div>

## Problem

You average $n=500$ independent samples bounded in $[0,1]$. Bound the probability that the average exceeds its mean by at least 0.1.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Hoeffding: $P(\bar X-\mu\ge t)\le e^{-2nt^2}$ for values in $[0,1]$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$2\cdot500\cdot0.01=10$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$\le e^{-2n(0.1)^2}=e^{-10}\approx4.5\times10^{-5}$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Hoeffding uses only boundedness and independence, and gives exponential decay in $n$, far stronger than Chebyshev's $1/(nt^2)$ polynomial rate. This exponential concentration is the engine behind PAC-learning sample complexity bounds.

### The thinking move

Chernoff-style exponential tail bounds.

### The trap

Applying Chebyshev and getting a much weaker bound (0.05).

### Variation

How many samples for this bound to be 1%? ($n\ge\ln(100)/0.02\approx231$)

</details>

---

[← Expected people until a shared birthday](expected-people-until-a-shared-birthday.md) · [Probability index](../../README.md)
