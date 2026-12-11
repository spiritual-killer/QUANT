# Why reverse-mode differentiation?

**ML & DL** › [Neural-network fundamentals](../README.md) › **Hard** · problem 68 of 100  
Thinking moves: [Calculus & optimality conditions](../../../thinking-moves.md#move-calc) · [Linear-algebra structure](../../../thinking-moves.md#move-lina)

<div class="ascent-progress"></div>

## Problem

Explain why reverse-mode automatic differentiation (backprop) computes the gradient of a scalar loss with respect to $10^9$ parameters for about the cost of a few forward passes, while forward mode would cost about $10^9$ forward passes.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Forward mode computes a Jacobian-vector product; reverse mode computes a vector-Jacobian product.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Count the inputs and outputs.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Reverse mode propagates one adjoint backward per output (one scalar loss); forward mode propagates one tangent per input direction.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The gradient of $f:\mathbb R^n\to\mathbb R$ needs $n$ JVPs in forward mode but only one VJP in reverse mode. The VJP reuses the forward pass's stored activations (memory cost), and its compute cost is a small constant multiple of the forward pass. That asymmetry is why training huge networks is possible at all.

### The thinking move

Choose the differentiation mode by the shape of the Jacobian.

### The trap

Thinking backprop's cost scales with the number of parameters times the forward cost.

### Variation

When is forward mode better? (Few inputs and many outputs, such as sensitivities of many outputs to a single parameter.)

</details>

---

[← Softmax temperature](../medium/softmax-temperature.md) · [ML & DL index](../../README.md) · [Symmetric initialisation →](symmetric-initialisation.md)
