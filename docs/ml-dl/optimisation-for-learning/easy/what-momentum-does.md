# What momentum does

**ML & DL** › [Optimisation for learning](../README.md) › **Easy** · problem 53 of 100  
Thinking moves: [Recursion & DP](../../../thinking-moves.md#move-rec)

<div class="ascent-progress"></div>

## Problem

SGD with momentum $\beta=0.9$ uses $v\leftarrow\beta v+g$ and $w\leftarrow w-\eta v$. Along a direction with a constant gradient, what is the effective step size once the velocity settles?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

In steady state $v=\beta v+g$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Solve for $v$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$\eta/(1-\beta)=10\eta$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$v=g/(1-\beta)=10g$. Momentum accumulates consistent gradients (fast progress along gentle valleys) and cancels oscillating ones (damping across steep walls). It's a low-pass filter on gradients.

### The thinking move

Steady-state analysis of a recursion.

### The trap

Thinking momentum only "adds inertia" without changing the effective learning rate.

### Variation

With $\beta=0.99$? (100× the step size.)

</details>

---

[← Batch size and gradient noise](batch-size-and-gradient-noise.md) · [ML & DL index](../../README.md) · [Adam's bias correction →](../medium/adams-bias-correction.md)
