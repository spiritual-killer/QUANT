# Expected max of two normals

**Probability** › [Order statistics & uniforms](../README.md) › **Medium** · problem 47 of 100  
Thinking moves: [Decompose into simpler parts](../../../thinking-moves.md#move-dec) · [Symmetry](../../../thinking-moves.md#move-sym)

<div class="ascent-progress"></div>

## Problem

$X,Y$ are independent $N(0,1)$. What is $E[\max(X,Y)]$?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

$\max(X,Y)=\frac{X+Y}2+\frac{|X-Y|}2$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$X-Y\sim N(0,2)$ and $E|Z|=\sqrt{2/\pi}$ for $Z\sim N(0,1)$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$1/\sqrt\pi\approx0.564$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$E[\max]=0+\frac12E|X-Y|=\frac12\sqrt2\sqrt{2/\pi}=1/\sqrt\pi$. The identity $\max=\text{mean}+\frac12|\text{difference}|$ is worth memorising: it converts a max into a symmetric part plus a spread.

### The thinking move

Decompose max/min into average ± half the difference.

### The trap

Trying to integrate $x\cdot2\phi(x)\Phi(x)$ without the trick.

### Variation

What is $E[\max]$ of three iid $N(0,1)$? ($\frac{3}{2\sqrt\pi}\approx0.846$)

</details>

---

[← The expected range](the-expected-range.md) · [Probability index](../../README.md) · [The inspection paradox →](../hard/the-inspection-paradox.md)
