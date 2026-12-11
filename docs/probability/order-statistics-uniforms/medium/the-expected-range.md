# The expected range

**Probability** › [Order statistics & uniforms](../README.md) › **Medium** · problem 46 of 100  
Thinking moves: [Symmetry](../../../thinking-moves.md#move-sym)

<div class="ascent-progress"></div>

## Problem

$n$ independent $U(0,1)$ values are drawn. What is the expected difference between the largest and the smallest?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

The range is 1 minus the two outer gaps.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Each of the $n+1$ gaps has mean $1/(n+1)$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$(n-1)/(n+1)$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$E[\text{range}]=1-\frac{2}{n+1}=\frac{n-1}{n+1}$. The same gap argument answers a whole family of questions without a single integral.

### The thinking move

Exchangeable spacings again.

### The trap

Computing $E[\max]-E[\min]$ correctly but slowly. That works too, but see the pattern.

### Variation

How large must $n$ be for the expected range to exceed $0.9$? ($n\ge19$)

</details>

---

[← Racing exponentials](racing-exponentials.md) · [Probability index](../../README.md) · [Expected max of two normals →](expected-max-of-two-normals.md)
