# Conditioning a Gaussian

**Linear Algebra (through ML)** › [Covariance, PSD & quadratic forms](../README.md) › **Medium** · problem 36 of 50  
Thinking moves: [Decompose into simpler parts](../../../thinking-moves.md#move-dec) · [Conditioning & first step](../../../thinking-moves.md#move-cond)

<div class="ascent-progress"></div>

## Problem

$(X,Y)$ is bivariate standard normal with correlation $\rho$. Find $E[Y\mid X=x]$ and $\text{Var}(Y\mid X=x)$, and interpret.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Write $Y=\rho X+\sqrt{1-\rho^2}Z$ with $Z$ independent of $X$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Given $X=x$, only $Z$ is random.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$E[Y\mid X=x]=\rho x$; $\text{Var}=1-\rho^2$.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The decomposition gives both answers immediately. The regression line has slope $\rho$, which is less than 1 in absolute value: regression to the mean. The leftover variance $1-\rho^2$ is the fraction $R^2$ doesn't explain.

### The thinking move

Decompose a variable into a part explained by $X$ plus independent noise.

### The trap

Expecting $E[Y\mid X=2]=2$ when $\rho<1$.

### Variation

What is $E[X\mid Y=y]$? ($\rho y$; regression isn't symmetric in the sense of inverting the slope.)

</details>

---

[← Why logistic regression is convex](why-logistic-regression-is-convex.md) · [Linear Algebra (through ML) index](../../README.md) · [Sampling correlated normals →](sampling-correlated-normals.md)
