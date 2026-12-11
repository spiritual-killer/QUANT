# Constant versus decaying learning rates

**ML & DL** › [Optimisation for learning](../README.md) › **Hard** · problem 59 of 100  
Thinking moves: [Approximation & scale](../../../thinking-moves.md#move-approx)

<div class="ascent-progress"></div>

## Problem

For SGD on a strongly convex problem, what happens with a constant learning rate, and what schedule gives convergence to the exact minimum?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Near the optimum the true gradient is small but the noise isn't.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

The steady state balances contraction ($\eta\mu$) against injected noise ($\eta^2\sigma^2$).

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Constant $\eta$ converges to a noise ball of radius about $\eta\sigma^2$ around the optimum; you need decay such as $\eta_t\propto1/t$ (with $\sum\eta_t=\infty$ and $\sum\eta_t^2<\infty$).

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

At stationarity, $E\|w-w^*\|^2\approx\frac{\eta\sigma^2}{2\mu}$, so a constant step leaves you bouncing. Decaying steps shrink the noise ball while still covering infinite total distance. In deep learning, step-decay or cosine schedules exploit exactly this: fast progress first, then annealing to settle.

### The thinking move

Balance signal against noise at steady state.

### The trap

Expecting constant-step SGD to converge exactly.

### Variation

What does the loss curve do at a step decay of the learning rate? (A sudden drop, as the noise ball shrinks.)

</details>

---

[← Saddles in high dimensions](saddles-in-high-dimensions.md) · [ML & DL index](../../README.md) · [Weight decay inside Adam →](weight-decay-inside-adam.md)
