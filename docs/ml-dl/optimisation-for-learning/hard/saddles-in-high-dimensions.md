# Saddles in high dimensions

**ML & DL** › [Optimisation for learning](../README.md) › **Hard** · problem 58 of 100  
Thinking moves: [Approximation & scale](../../../thinking-moves.md#move-approx) · [Extremes, bounds & worst case](../../../thinking-moves.md#move-ext)

<div class="ascent-progress"></div>

## Problem

At a random critical point of a high-dimensional loss, suppose each Hessian eigenvalue is independently positive or negative with probability 1/2. With $10^6$ parameters, how likely is a local minimum? What does this imply for optimisation?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

A local minimum needs every eigenvalue positive.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Real losses aren't this random, but the trend holds at high loss values.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$2^{-10^6}$, essentially zero: critical points are overwhelmingly saddles. Gradient noise and curvature help escape them, so getting stuck at bad local minima is rarer than intuition suggests.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Under this crude model, minima are exponentially rare among critical points at high loss. Empirically, critical points with high loss tend to have many negative directions, and points with low loss have few. SGD's noise pushes along negative-curvature directions. Optimisation slowdowns come from saddle *plateaus* more than from local minima.

### The thinking move

Reason about dimension: "all of $n$ conditions" becomes improbable fast.

### The trap

Importing 1-D or 2-D intuition about local minima.

### Variation

Why does plain gradient descent slow down near a saddle? (The gradient shrinks near any critical point, so progress depends on small negative curvature.)

</details>

---

[← The linear scaling rule](../medium/the-linear-scaling-rule.md) · [ML & DL index](../../README.md) · [Constant versus decaying learning rates →](constant-versus-decaying-learning-rates.md)
