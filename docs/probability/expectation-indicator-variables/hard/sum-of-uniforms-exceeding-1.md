# Sum of uniforms exceeding 1

**Probability** › [Expectation & indicator variables](../README.md) › **Hard** · problem 20 of 100  
Thinking moves: [Geometry & pictures](../../../thinking-moves.md#move-geo) · [Linearity & indicators](../../../thinking-moves.md#move-lin)

<div class="ascent-progress"></div>

## Problem

You draw independent $U(0,1)$ numbers until their sum first exceeds 1. What is the expected number of draws?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

$E[N]=\sum_{k\ge0}P(N>k)$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$P(U_1+\dots+U_k\le1)=1/k!$, the volume of a simplex.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$e\approx2.718$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$N>k$ exactly when the first $k$ uniforms sum to at most 1. That region is the corner simplex of the cube, with volume $1/k!$. So $E[N]=\sum_{k\ge0}1/k!=e$. The tail-sum formula turns an expectation into a sum of probabilities, and here each probability is a geometric volume.

### The thinking move

Tail-sum formula plus geometric volume.

### The trap

Guessing 2 because "the average is 1/2".

### Variation

What is the expected number of draws until the sum exceeds $x\le1$? ($e^x$)

</details>

---

[← Local maxima](local-maxima.md) · [Probability index](../../README.md) · [Exactly three heads →](../../discrete-distributions/easy/exactly-three-heads.md)
