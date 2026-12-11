# Second smallest of four

**Probability** › [Order statistics & uniforms](../README.md) › **Easy** · problem 42 of 100  
Thinking moves: [Symmetry](../../../thinking-moves.md#move-sym)

<div class="ascent-progress"></div>

## Problem

Four independent $U(0,1)$ values are drawn. What is the expected value of the second smallest?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Four points create five gaps.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

By symmetry the gaps have equal expected length.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$2/5$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The five gaps are exchangeable with total length 1, so each has mean $1/5$. The second smallest sits after two gaps, so $E=2/5$. In general $E[X_{(k)}]=k/(n+1)$, and $X_{(k)}\sim\text{Beta}(k,n+1-k)$.

### The thinking move

Exchangeable spacings.

### The trap

Answering $2/4$.

### Variation

What is $\text{Var}(X_{(k)})$? (That of $\text{Beta}(k, n+1-k)$: $\frac{k(n+1-k)}{(n+1)^2(n+2)}$.)

</details>

---

[← Max and min of two uniforms](max-and-min-of-two-uniforms.md) · [Probability index](../../README.md) · [All three below a half →](all-three-below-a-half.md)
