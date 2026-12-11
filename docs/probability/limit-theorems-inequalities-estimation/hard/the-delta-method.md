# The delta method

**Probability** › [Limit theorems, inequalities & estimation](../README.md) › **Hard** · problem 98 of 100  
Thinking moves: [Approximation & scale](../../../thinking-moves.md#move-approx) · [Calculus & optimality conditions](../../../thinking-moves.md#move-calc)

<div class="ascent-progress"></div>

## Problem

$X_1,\dots,X_n$ are iid with mean $\mu>0$ and variance $\sigma^2$. Approximate $\text{Var}(\ln\bar X)$ for large $n$.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Linearise: $\ln\bar X\approx\ln\mu+\frac{\bar X-\mu}{\mu}$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$\text{Var}(\bar X)=\sigma^2/n$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$\dfrac{\sigma^2}{n\mu^2}$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

A first-order Taylor expansion gives $\text{Var}(g(\bar X))\approx g'(\mu)^2\text{Var}(\bar X)=\frac{\sigma^2}{n\mu^2}$. The answer is the squared coefficient of variation divided by $n$: the log turns absolute noise into relative noise. The delta method is "linearise, then propagate variance", which is also how error bars on derived quantities work.

### The thinking move

Linearise smooth functions of averages.

### The trap

Applying it when $\mu\approx0$ or $n$ is small, where the linearisation fails.

### Variation

Approximate $\text{Var}(1/\bar X)$. ($\sigma^2/(n\mu^4)$)

</details>

---

[← The German tank problem](../medium/the-german-tank-problem.md) · [Probability index](../../README.md) · [Expected people until a shared birthday →](expected-people-until-a-shared-birthday.md)
