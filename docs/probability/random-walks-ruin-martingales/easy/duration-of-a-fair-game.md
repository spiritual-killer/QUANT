# Duration of a fair game

**Probability** › [Random walks, ruin & martingales](../README.md) › **Easy** · problem 62 of 100  
Thinking moves: [Invariants & martingales](../../../thinking-moves.md#move-inv)

<div class="ascent-progress"></div>

## Problem

In the game above (start at 3, absorb at 0 and 10, fair flips), what is the expected number of flips?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

$S_t^2-t$ is a martingale.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$E[S_T^2]=E[T]+9$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$3\cdot7=21$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$E[S_T^2]=10^2\cdot\frac3{10}=30$, so $E[T]=30-9=21$. In general $k(N-k)$. The quadratic martingale measures *time*, just as the linear one measures *where* you end.

### The thinking move

Use $S^2-t$ to get expected durations.

### The trap

Guessing it's about the distance to the nearer boundary.

### Variation

Starting at 5 with barriers 0 and 10? (25)

</details>

---

[← Fair gambler's ruin](fair-gamblers-ruin.md) · [Probability index](../../README.md) · [Back to zero →](back-to-zero.md)
