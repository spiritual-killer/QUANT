# Exit time from a band

**Probability** › [Random walks, ruin & martingales](../README.md) › **Medium** · problem 67 of 100  
Thinking moves: [Invariants & martingales](../../../thinking-moves.md#move-inv)

<div class="ascent-progress"></div>

## Problem

A symmetric random walk starts at 0 and stops when it first reaches $+5$ or $-5$. What is the expected number of steps?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Use the martingale $S_t^2-t$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$S_T^2=25$ always.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$25$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$E[S_T^2]-E[T]=0$, so $E[T]=25$. Distance grows like $\sqrt t$, so exiting a band of half-width $a$ takes about $a^2$ steps.

### The thinking move

Quadratic martingale.

### The trap

Answering 5 or 10.

### Variation

Asymmetric band $[-a,b]$? ($ab$)

</details>

---

[← Pólya's urn](polyas-urn.md) · [Probability index](../../README.md) · [ABRACADABRA →](../hard/abracadabra.md)
