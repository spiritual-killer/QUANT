# Vanishing gradients with sigmoids

**ML & DL** › [Neural-network fundamentals](../README.md) › **Medium** · problem 65 of 100  
Thinking moves: [Extremes, bounds & worst case](../../../thinking-moves.md#move-ext)

<div class="ascent-progress"></div>

## Problem

A 10-layer network uses sigmoid activations. Bound the factor the gradient picks up from the activations alone, and explain why ReLU helps.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

The maximum of $\sigma'$ is $0.25$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Backprop multiplies one $\sigma'$ per layer.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

At most $0.25^{10}\approx10^{-6}$. ReLU's derivative is 1 on active units, so it doesn't shrink gradients.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Each sigmoid multiplies the gradient by at most 0.25, so early layers barely learn. ReLU passes the gradient unchanged where active. Residual connections add an identity path that avoids repeated multiplication altogether. Gradients through depth are *products*, and products of numbers below 1 vanish exponentially.

### The thinking move

Think of gradients as products along paths.

### The trap

Blaming the learning rate.

### Variation

What does tanh give? (Max derivative 1 at 0, better centred, but still saturating.)

</details>

---

[← Backprop on a single neuron](backprop-on-a-single-neuron.md) · [ML & DL index](../../README.md) · [Width versus depth →](width-versus-depth.md)
