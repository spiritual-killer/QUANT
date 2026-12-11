# EM responsibilities

**ML & DL** › [Probabilistic ML](../README.md) › **Medium** · problem 37 of 100  
Thinking moves: [Bayes & odds](../../../thinking-moves.md#move-bayes)

<div class="ascent-progress"></div>

## Problem

A mixture has equal weights and components $N(0,1)$ and $N(4,1)$. What is the responsibility of component 2 for a point at $x=2$, and at $x=3$?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

$r_2\propto\exp(-(x-4)^2/2)$ and $r_1\propto\exp(-x^2/2)$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

The log-ratio is $\frac{x^2-(x-4)^2}{2}=4x-8$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

At $x=2$: $1/2$. At $x=3$: $\frac{1}{1+e^{-4}}\approx0.982$.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

At $x=2$ the log-ratio is 0, so the responsibilities are equal. At $x=3$ it's 4, so $r_2=\sigma(4)\approx0.982$. Responsibilities are a softmax over log-densities: EM's E-step is soft classification, and the M-step refits each component with these weights.

### The thinking move

Posterior class probabilities = softmax of log-likelihoods + log-priors.

### The trap

Hard-assigning points (that's k-means, the zero-variance limit).

### Variation

How does the responsibility change if both variances shrink to 0.25? (The log-ratio quadruples, so $x=3$ gives $\sigma(16)\approx1$: assignments harden toward k-means.)

</details>

---

[← Uncertainty away from the data](uncertainty-away-from-the-data.md) · [ML & DL index](../../README.md) · [Forward versus reverse KL →](../hard/forward-versus-reverse-kl.md)
