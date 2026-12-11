# Breaking the longer piece

**Probability** › [Continuous & geometric probability](../README.md) › **Hard** · problem 38 of 100  
Thinking moves: [Conditioning & first step](../../../thinking-moves.md#move-cond) · [Geometry & pictures](../../../thinking-moves.md#move-geo)

<div class="ascent-progress"></div>

## Problem

A stick of length 1 is broken at a uniform point. The longer piece is then broken at a uniform point along it. What is the probability that the three pieces form a triangle?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Let the first break leave a longer piece of length $L\in[\tfrac12,1]$, uniform.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Given $L$, the second break must keep both new pieces shorter than $\tfrac12$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$2\ln2-1\approx0.386$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The short piece $1-L$ is already below $1/2$. Breaking $L$ at $u$ requires $u<\frac12$ and $L-u<\frac12$, so $u\in(L-\frac12,\frac12)$, which has probability $\frac{1-L}{L}$. Averaging over $L\sim U(\frac12,1)$ gives $2\int_{1/2}^1\frac{1-L}{L}dL=2(\ln2-\frac12)=2\ln2-1$. Conditioning on the first stage turns a two-stage random process into a one-dimensional integral.

### The thinking move

Condition on stage one, then integrate over it.

### The trap

Reusing 1/4 from the two-independent-breaks version.

### Variation

If you break a *randomly chosen* piece (not the longer one), what is the probability? ($\ln2-\tfrac12\approx0.193$)

</details>

---

[← Distance to the centre of a disc](../medium/distance-to-the-centre-of-a-disc.md) · [Probability index](../../README.md) · [All in a semicircle →](all-in-a-semicircle.md)
