# Variance of the number of fixed points

**Probability** › [Variance, covariance & correlation](../README.md) › **Medium** · problem 84 of 100  
Thinking moves: [Linearity & indicators](../../../thinking-moves.md#move-lin)

<div class="ascent-progress"></div>

## Problem

A random permutation of $n\ge2$ elements. Let $F$ be the number of fixed points. Find $\text{Var}(F)$.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

$F=\sum I_i$; compute $E[I_iI_j]$ for $i\ne j$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$P(i\text{ and }j\text{ both fixed})=\frac1{n(n-1)}$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$1$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$E[F^2]=\sum E[I_i]+\sum_{i\ne j}E[I_iI_j]=1+n(n-1)\cdot\frac1{n(n-1)}=2$, so $\text{Var}=2-1=1$. The indicators are slightly positively correlated, which exactly offsets the $1-\frac1n$ shrinkage of each indicator's variance. In fact $F\to\text{Pois}(1)$.

### The thinking move

Second moments of indicator sums via pairs.

### The trap

Assuming independence and getting $1-1/n$.

### Variation

What is the limiting $P(F=0)$? ($1/e$)

</details>

---

[← Variance of a sum with correlation](../easy/variance-of-a-sum-with-correlation.md) · [Probability index](../../README.md) · [Three equally correlated variables →](three-equally-correlated-variables.md)
