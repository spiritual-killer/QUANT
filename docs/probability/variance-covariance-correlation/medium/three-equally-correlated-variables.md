# Three equally correlated variables

**Probability** › [Variance, covariance & correlation](../README.md) › **Medium** · problem 85 of 100  
Thinking moves: [Extremes, bounds & worst case](../../../thinking-moves.md#move-ext) · [Linear-algebra structure](../../../thinking-moves.md#move-lina)

<div class="ascent-progress"></div>

## Problem

Three random variables have the same pairwise correlation $\rho$. What is the smallest possible value of $\rho$?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Consider $\text{Var}(X+Y+Z)\ge0$ for standardised variables.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$3+6\rho\ge0$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$-1/2$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The variance of the sum is $3+6\rho\ge0$, so $\rho\ge-1/2$. With $n$ variables the bound is $-1/(n-1)$. Equivalently, the correlation matrix must be positive semidefinite. You can't make many things all mutually anti-correlated.

### The thinking move

Positive semidefiniteness through a well-chosen variance.

### The trap

Thinking $\rho=-1$ is possible for all pairs.

### Variation

What does $\rho=-1/2$ look like? ($X+Y+Z=0$: three unit vectors at 120° in a plane.)

</details>

---

[← Variance of the number of fixed points](variance-of-the-number-of-fixed-points.md) · [Probability index](../../README.md) · [Averaging correlated noise →](averaging-correlated-noise.md)
