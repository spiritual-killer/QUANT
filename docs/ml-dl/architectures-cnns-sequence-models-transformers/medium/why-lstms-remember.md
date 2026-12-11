# Why LSTMs remember

**ML & DL** › [Architectures: CNNs, sequence models & transformers](../README.md) › **Medium** · problem 87 of 100  
Thinking moves: [Calculus & optimality conditions](../../../thinking-moves.md#move-calc)

<div class="ascent-progress"></div>

## Problem

Why does a vanilla RNN struggle with long dependencies, while an LSTM handles them better?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Compute $\partial c_t/\partial c_{t-1}$ for the LSTM.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Compare with $\partial h_t/\partial h_{t-1}=\text{diag}(\tanh')W$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

An RNN's gradient through time is a product of Jacobians that shrink or explode. The LSTM's cell state updates *additively*, $c_t=f_t\odot c_{t-1}+i_t\odot\tilde c_t$, so with forget gates near 1 gradients pass through nearly unchanged.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The LSTM's derivative is $\text{diag}(f_t)$, which the network can learn to keep near 1, a "constant error carousel". It's the same principle as residual connections: an additive identity path keeps gradients alive.

### The thinking move

Additive state updates preserve gradients.

### The trap

Thinking LSTMs solve long-range memory completely. They still degrade over long spans.

### Variation

Why initialise the forget-gate bias to about 1? (So the model remembers by default early in training.)

</details>

---

[← The KV cache](the-kv-cache.md) · [ML & DL index](../../README.md) · [Transformer parameter count →](../hard/transformer-parameter-count.md)
