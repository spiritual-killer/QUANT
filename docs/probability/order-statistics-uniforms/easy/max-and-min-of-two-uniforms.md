# Max and min of two uniforms

**Probability** › [Order statistics & uniforms](../README.md) › **Easy** · problem 41 of 100  
Thinking moves: [Symmetry](../../../thinking-moves.md#move-sym) · [Extremes, bounds & worst case](../../../thinking-moves.md#move-ext)

<div class="ascent-progress"></div>

## Problem

$U,V$ are independent $U(0,1)$. Find $E[\max(U,V)]$ and $E[\min(U,V)]$.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

$P(\max\le x)=x^2$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$\max+\min=U+V$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$2/3$ and $1/3$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The max has CDF $x^2$ and density $2x$, so $E=\int_0^1 2x^2dx=2/3$. Because $\max+\min=U+V$, which has mean 1, $E[\min]=1/3$. Two points split $[0,1]$ into three gaps of equal expected length $1/3$, and that picture gives both answers at once.

### The thinking move

Spacings: $n$ uniform points cut the interval into $n+1$ exchangeable gaps.

### The trap

Integrating the joint density over regions by hand when symmetry suffices.

### Variation

What is the expected middle value of three uniforms? (1/2)

</details>

---

[← Bertrand's chord paradox](../../continuous-geometric-probability/hard/bertrands-chord-paradox.md) · [Probability index](../../README.md) · [Second smallest of four →](second-smallest-of-four.md)
