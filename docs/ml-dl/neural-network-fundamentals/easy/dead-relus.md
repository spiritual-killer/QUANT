# Dead ReLUs

**ML & DL** › [Neural-network fundamentals](../README.md) › **Easy** · problem 63 of 100  
Thinking moves: [Diagnosis & experiment design](../../../thinking-moves.md#move-diag)

<div class="ascent-progress"></div>

## Problem

What is the derivative of ReLU, and what is a "dead ReLU"? Name two remedies.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

What gradient does a unit get if its pre-activation is always negative?

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

How can a large update cause this?

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

The derivative is 1 for $z>0$ and 0 for $z<0$. A dead unit has $z<0$ on all inputs, so it never gets gradient. Remedies: Leaky ReLU or GELU, careful initialisation or a smaller learning rate, or a positive bias at initialisation.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

A big gradient step can push the bias very negative, after which the unit outputs 0 for every input and its gradient is 0 forever. Leaky variants keep a small slope so units can recover. Check for "always-zero" units when debugging capacity problems.

### The thinking move

Ask which units can still learn: where is the gradient exactly zero?

### The trap

Assuming every unit is active.

### Variation

Roughly what fraction of ReLUs are active at a good initialisation? (About half.)

</details>

---

[← Why non-linearities?](why-non-linearities.md) · [ML & DL index](../../README.md) · [Backprop on a single neuron →](../medium/backprop-on-a-single-neuron.md)
