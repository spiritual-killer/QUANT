# Variance of a die

**Probability** › [Variance, covariance & correlation](../README.md) › **Easy** · problem 81 of 100  
Thinking moves: [Decompose into simpler parts](../../../thinking-moves.md#move-dec)

<div class="ascent-progress"></div>

## Problem

What is the variance of a single fair die roll?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

$\text{Var}=E[X^2]-E[X]^2$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$E[X^2]=91/6$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$35/12\approx2.92$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$\frac{91}6-\left(\frac72\right)^2=\frac{182-147}{12}=\frac{35}{12}$. For a discrete uniform on $1..n$, $\text{Var}=\frac{n^2-1}{12}$, matching the continuous uniform's $L^2/12$.

### The thinking move

The second moment minus the squared mean.

### The trap

Forgetting to square the mean.

### Variation

What is the variance of the sum of 10 dice? (350/12)

</details>

---

[← Laplace's bet](../../games-betting-optimal-stopping/hard/laplaces-bet.md) · [Probability index](../../README.md) · [Variance of a difference →](variance-of-a-difference.md)
