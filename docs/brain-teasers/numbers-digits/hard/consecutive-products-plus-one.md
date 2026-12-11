# Consecutive products plus one

**Brain Teasers** › [Numbers & digits](../README.md) › **Hard** · problem 18 of 30  
Thinking moves: [Symmetry](../../../thinking-moves.md#move-sym)

<div class="ascent-progress"></div>

## Problem

Prove that the product of four consecutive integers plus 1 is always a perfect square.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Pair the outer and inner factors.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$n(n+3)=m$ and $(n+1)(n+2)=m+2$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$n(n+1)(n+2)(n+3)+1=(n^2+3n+1)^2$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The product is $m(m+2)+1=(m+1)^2$ with $m=n^2+3n$. Grouping symmetric factors makes the hidden structure appear. Check with $1\cdot2\cdot3\cdot4+1=25$.

### The thinking move

Symmetric pairing and substitution.

### The trap

Expanding the degree-4 polynomial blindly.

### Variation

Is the product of two consecutive odd numbers plus 1 a square? (Yes: $(2k-1)(2k+1)+1=4k^2$.)

</details>

---

[← Open lockers](../medium/open-lockers.md) · [Brain Teasers index](../../README.md) · [Last two digits of 3^100 →](last-two-digits-of-3100.md)
