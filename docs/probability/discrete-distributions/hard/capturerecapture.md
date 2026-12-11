# Capture–recapture

**Probability** › [Discrete distributions](../README.md) › **Hard** · problem 30 of 100  
Thinking moves: [Calculus & optimality conditions](../../../thinking-moves.md#move-calc) · [Approximation & scale](../../../thinking-moves.md#move-approx)

<div class="ascent-progress"></div>

## Problem

You tag 50 fish in a lake and release them. Later you catch 40 fish, of which 8 are tagged. What is the maximum-likelihood estimate of the number of fish $N$?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Set the tagged fraction in the sample equal to the tagged fraction in the lake.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Treat the likelihood $L(N)=\binom{50}{8}\binom{N-50}{32}/\binom N{40}$ as a function of $N$ and compare $L(N)/L(N-1)$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$250$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Matching the proportions, $8/40=50/N$, gives $N=250$. More rigorously, $L(N)/L(N-1)\ge1$ iff $N\le\frac{50\cdot40}{8}$, so the likelihood peaks at $\lfloor2000/8\rfloor=250$. This is the method of moments and MLE agreeing for the hypergeometric distribution.

### The thinking move

The method of moments as a sanity check on the MLE.

### The trap

Ignoring that the estimate is noisy: with only 8 recaptures, the relative error is roughly $1/\sqrt8\approx35\%$.

### Variation

If you catch 40 fish and none is tagged, what does the MLE say? (Infinity, which is a warning sign about MLEs with small counts.)

</details>

---

[← Even number of heads](even-number-of-heads.md) · [Probability index](../../README.md) · [Meeting at the café →](../../continuous-geometric-probability/easy/meeting-at-the-cafe.md)
