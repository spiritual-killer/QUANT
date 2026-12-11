# Markov's inequality

**Probability** › [Limit theorems, inequalities & estimation](../README.md) › **Easy** · problem 93 of 100  
Thinking moves: [Extremes, bounds & worst case](../../../thinking-moves.md#move-ext)

<div class="ascent-progress"></div>

## Problem

A non-negative random variable has mean 10. What is the best upper bound you can give on $P(X\ge50)$?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

$E[X]\ge50\,P(X\ge50)$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Attained by a two-point distribution.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$0.2$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$P(X\ge a)\le E[X]/a=0.2$. This is tight: put mass 0.2 at 50 and 0.8 at 0. Markov's inequality is the root of all the others: Chebyshev is Markov applied to $(X-\mu)^2$, and Chernoff is Markov applied to $e^{tX}$.

### The thinking move

Markov on a transformed variable generates every tail bound.

### The trap

Thinking you need more information than the mean.

### Variation

What does Markov give for $P(X\ge5)$? (2, which is useless; bounds can be vacuous.)

</details>

---

[← Chebyshev versus reality](chebyshev-versus-reality.md) · [Probability index](../../README.md) · [How many samples to estimate a proportion? →](../medium/how-many-samples-to-estimate-a-proportion.md)
