# Local maxima

**Probability** › [Expectation & indicator variables](../README.md) › **Hard** · problem 19 of 100  
Thinking moves: [Linearity & indicators](../../../thinking-moves.md#move-lin) · [Symmetry](../../../thinking-moves.md#move-sym)

<div class="ascent-progress"></div>

## Problem

A random permutation of $1,\dots,n$ is written in a row ($n\ge2$). A position is a local maximum if its value exceeds all of its neighbours (endpoints have one neighbour). What is the expected number of local maxima?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Treat endpoints and interior positions separately.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

An interior position is a peak if it is the largest of 3 values.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$(n+1)/3$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

An endpoint is the larger of 2 values with probability 1/2, and an interior position is the largest of 3 with probability 1/3. So $E=2\cdot\frac12+(n-2)\cdot\frac13=\frac{n+1}3$. Only the *relative order* of a few neighbours matters, and for a random permutation every relative order is equally likely.

### The thinking move

Local events depend only on local relative order, which is uniform.

### The trap

Forgetting that endpoints have different odds.

### Variation

What is the expected number of positions that are larger than every value before them? ($H_n$, the records.)

</details>

---

[← Cycles of a random permutation](cycles-of-a-random-permutation.md) · [Probability index](../../README.md) · [Sum of uniforms exceeding 1 →](sum-of-uniforms-exceeding-1.md)
