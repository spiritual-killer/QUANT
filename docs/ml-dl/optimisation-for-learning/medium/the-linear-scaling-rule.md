# The linear scaling rule

**ML & DL** › [Optimisation for learning](../README.md) › **Medium** · problem 57 of 100  
Thinking moves: [Approximation & scale](../../../thinking-moves.md#move-approx)

<div class="ascent-progress"></div>

## Problem

Training works with batch size 256 and learning rate 0.1. You move to batch size 2048. What learning rate should you try first, and why do you also need warmup?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

One step with $8\times$ the batch approximates 8 small steps.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Early in training, the loss surface changes quickly.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

About $0.8$ (scale by 8), with warmup over the first few epochs.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

If the gradient changes little over 8 steps, one big step with $8\eta$ matches 8 small ones. That assumption fails early in training when curvature is high and the weights move fast, so you ramp the learning rate up gradually. The rule also breaks above a critical batch size, where gradient noise is no longer the bottleneck.

### The thinking move

Match "work per epoch" across batch sizes; check where the approximation breaks.

### The trap

Keeping the same learning rate, which makes training slower per epoch.

### Variation

For Adam, the scaling is often closer to what? (Square-root scaling, $\sqrt{8}\times$.)

</details>

---

[← Gradient clipping](gradient-clipping.md) · [ML & DL index](../../README.md) · [Saddles in high dimensions →](../hard/saddles-in-high-dimensions.md)
