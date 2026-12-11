# Distance between two random points

**Probability** › [Order statistics & uniforms](../README.md) › **Medium** · problem 44 of 100  
Thinking moves: [Symmetry](../../../thinking-moves.md#move-sym) · [Decompose into simpler parts](../../../thinking-moves.md#move-dec)

<div class="ascent-progress"></div>

## Problem

Two points are chosen independently and uniformly on $[0,1]$. What is the expected distance between them?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

$|U-V|=\max-\min$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Use the gap picture: two points make three equal-mean gaps.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$1/3$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$|U-V|$ is the middle gap, with mean $1/3$. Integrating directly, $\int_0^1\int_0^1|u-v|\,du\,dv=2\int_0^1\int_0^u(u-v)\,dv\,du=2\cdot\frac16$. Seeing the distance as a spacing removes the absolute value.

### The thinking move

Rewrite an awkward quantity as a spacing.

### The trap

Guessing 1/2.

### Variation

What about two points uniform in the unit square (Euclidean distance)? (About 0.5214.)

</details>

---

[← All three below a half](../easy/all-three-below-a-half.md) · [Probability index](../../README.md) · [Racing exponentials →](racing-exponentials.md)
