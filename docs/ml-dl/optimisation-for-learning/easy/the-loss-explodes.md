# The loss explodes

**ML & DL** › [Optimisation for learning](../README.md) › **Easy** · problem 51 of 100  
Thinking moves: [Diagnosis & experiment design](../../../thinking-moves.md#move-diag) · [Linear-algebra structure](../../../thinking-moves.md#move-lina)

<div class="ascent-progress"></div>

## Problem

Your training loss decreases for 50 steps, then jumps up and becomes NaN. What is the most likely cause, and what are the first two things you'd change?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Gradient descent on a quadratic diverges when $\eta>2/\lambda_{\max}$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Curvature can grow during training.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

The learning rate is too high (possibly with exploding gradients). Lower the learning rate, add warmup, and/or clip gradients.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

If the step overshoots along a high-curvature direction, each step amplifies the error and the loss blows up to inf or NaN. Lowering $\eta$, warming up from a small $\eta$ (while curvature and Adam's statistics settle) and clipping all bound the step. Also check numerics: $\log(0)$ or division by zero gives NaN without any divergence.

### The thinking move

Relate instability to step size × curvature.

### The trap

Adding more layers or more data.

### Variation

The loss oscillates but doesn't diverge. What does that suggest? ($\eta$ is near the stability edge; decay it.)

</details>

---

[← Support vectors and leave-one-out](../../trees-ensembles-kernels/hard/support-vectors-and-leave-one-out.md) · [ML & DL index](../../README.md) · [Batch size and gradient noise →](batch-size-and-gradient-noise.md)
