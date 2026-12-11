# Variance of a difference

**Probability** › [Variance, covariance & correlation](../README.md) › **Easy** · problem 82 of 100  
Thinking moves: [Decompose into simpler parts](../../../thinking-moves.md#move-dec)

<div class="ascent-progress"></div>

## Problem

$X$ and $Y$ are independent with variances 4 and 9. What is $\text{Var}(X-Y)$?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

$\text{Var}(aX+bY)=a^2\text{Var}X+b^2\text{Var}Y+2ab\,\text{Cov}$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

The minus sign is squared away.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$13$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$\text{Var}(X-Y)=4+9=13$. Variances of independent pieces always add, because uncertainty accumulates whether you add or subtract.

### The thinking move

Variance of linear combinations.

### The trap

Answering 5.

### Variation

If $\text{Corr}(X,Y)=0.5$? ($13-2\cdot0.5\cdot2\cdot3=7$)

</details>

---

[← Variance of a die](variance-of-a-die.md) · [Probability index](../../README.md) · [Variance of a sum with correlation →](variance-of-a-sum-with-correlation.md)
