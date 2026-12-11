# The inspection paradox

**Probability** › [Order statistics & uniforms](../README.md) › **Hard** · problem 48 of 100  
Thinking moves: [Diagnosis & experiment design](../../../thinking-moves.md#move-diag) · [Symmetry](../../../thinking-moves.md#move-sym)

<div class="ascent-progress"></div>

## Problem

$[0,1]$ is broken at a single uniform point $U$. What is the expected length of the piece that contains the point $1/2$? Why isn't it $1/2$?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

The piece containing $1/2$ is the longer piece.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Compute $E[\max(U,1-U)]$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$3/4$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The point $1/2$ always lies in the longer piece, so $E=E[\max(U,1-U)]=3/4$. Longer pieces cover more points, so a point you fix in advance is more likely to land in a long piece: sampling by location is size-biased. This is why the bus you wait for seems to come after a longer-than-average gap.

### The thinking move

Recognise size-biased sampling.

### The trap

Assuming "a random piece" and "the piece containing a fixed point" have the same distribution.

### Variation

With $n$ uniform break points and $n$ large, what is the expected length of the piece covering $1/2$? (About $2/(n+1)$, twice a typical gap.)

</details>

---

[← Expected max of two normals](../medium/expected-max-of-two-normals.md) · [Probability index](../../README.md) · [Expected maximum of exponentials →](expected-maximum-of-exponentials.md)
