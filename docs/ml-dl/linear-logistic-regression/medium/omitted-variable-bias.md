# Omitted variable bias

**ML & DL** › [Linear & logistic regression](../README.md) › **Medium** · problem 16 of 100  
Thinking moves: [Decompose into simpler parts](../../../thinking-moves.md#move-dec) · [Diagnosis & experiment design](../../../thinking-moves.md#move-diag)

<div class="ascent-progress"></div>

## Problem

The true model is $y=x+z+\varepsilon$, where $\text{Var}(x)=1$ and $\text{Cov}(x,z)=0.5$. You regress $y$ on $x$ alone. What slope do you get in large samples?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

OLS slope $=\text{Cov}(x,y)/\text{Var}(x)$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$\text{Cov}(x,y)=\text{Var}(x)+\text{Cov}(x,z)$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$1.5$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The slope is $1+0.5=1.5$. The coefficient on $x$ absorbs the part of $z$'s effect that travels with $x$. That's why coefficients aren't causal effects unless the confounders are controlled: a regression slope is a statement about *association given what's in the model*.

### The thinking move

Covariance algebra for regression slopes.

### The trap

Interpreting the slope of 1.5 as the causal effect of $x$.

### Variation

When is there no bias despite the omitted $z$? (When $\text{Cov}(x,z)=0$.)

</details>

---

[← Separable data and logistic regression](separable-data-and-logistic-regression.md) · [ML & DL index](../../README.md) · [Ridge as a Gaussian prior →](ridge-as-a-gaussian-prior.md)
