# Gradient clipping

**ML & DL** › [Optimisation for learning](../README.md) › **Medium** · problem 56 of 100  
Thinking moves: [Geometry & pictures](../../../thinking-moves.md#move-geo)

<div class="ascent-progress"></div>

## Problem

A gradient is $g=(3,4)$, and you clip by global norm with threshold 1. What is the clipped gradient, and why clip by global norm instead of per coordinate?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Rescale by $\min(1,\ c/\|g\|)$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$\|g\|=5$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$(0.6,0.8)$. Global-norm clipping preserves the direction.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Scaling by $1/5$ keeps the descent direction and caps the step length. Clipping each coordinate separately (to $[-1,1]$) would give $(1,1)$, a different direction. Clipping protects against rare spikes (for example in RNNs) without changing the typical steps.

### The thinking move

Separate direction from magnitude.

### The trap

Clipping per coordinate and silently changing the optimiser's direction.

### Variation

If gradients are clipped almost every step, what does that suggest? (The threshold is too low, or the learning rate too high: clipping has become the optimiser.)

</details>

---

[← Symmetric minima](symmetric-minima.md) · [ML & DL index](../../README.md) · [The linear scaling rule →](the-linear-scaling-rule.md)
