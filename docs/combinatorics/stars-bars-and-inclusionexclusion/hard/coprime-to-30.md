# Coprime to 30

**Combinatorics** › [Stars & bars and inclusion–exclusion](../README.md) › **Hard** · problem 12 of 30  
Thinking moves: [Complement & inclusion–exclusion](../../../thinking-moves.md#move-comp)

<div class="ascent-progress"></div>

## Problem

How many integers from 1 to 1000 are divisible by none of 2, 3 and 5?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Inclusion–exclusion with floors.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$1000-(500+333+200)+(166+100+66)-33$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$266$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$1000-1033+332-33=266$. The density is $\frac12\cdot\frac23\cdot\frac45=\frac{4}{15}$, so you expect about $266.7$, and the floors fix the exact count. Independence of divisibility by different primes is why Euler's totient is multiplicative.

### The thinking move

Inclusion–exclusion ↔ product of "survival" factors.

### The trap

Forgetting the triple overlap (multiples of 30).

### Variation

How many integers in $1..1000$ are coprime to 1000? ($\varphi(1000)=400$)

</details>

---

[← Surjections](surjections.md) · [Combinatorics index](../../README.md) · [Climbing stairs →](../../recursions-catalan-generating-functions/easy/climbing-stairs.md)
