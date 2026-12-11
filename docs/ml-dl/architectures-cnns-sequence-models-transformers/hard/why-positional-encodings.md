# Why positional encodings?

**ML & DL** › [Architectures: CNNs, sequence models & transformers](../README.md) › **Hard** · problem 89 of 100  
Thinking moves: [Symmetry](../../../thinking-moves.md#move-sym) · [Invariants & martingales](../../../thinking-moves.md#move-inv)

<div class="ascent-progress"></div>

## Problem

Show that self-attention without positional information is permutation-equivariant. What would a transformer without positional encodings fail at?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Write attention as $\text{softmax}(QK^\top)V$ and apply a permutation matrix $P$ to the input rows.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$\text{softmax}(PQK^\top P^\top)PV=P\,\text{softmax}(QK^\top)V$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Permuting the input tokens permutes the outputs identically. It can't distinguish word order ("dog bites man" versus "man bites dog").

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Every operation treats tokens as a set, so order information must be injected: sinusoidal or learned absolute positions, or relative schemes like RoPE that make attention depend on $i-j$. Causal masking adds *some* order information in decoders, a subtle point. In general, architectures encode symmetries, and you add what's missing.

### The thinking move

Find what the architecture is invariant or equivariant to.

### The trap

Assuming attention "naturally" knows order.

### Variation

Why does RoPE give relative-position behaviour? (Rotating $q$ and $k$ by angles proportional to position makes $q^\top k$ depend only on the difference in positions.)

</details>

---

[← Transformer parameter count](transformer-parameter-count.md) · [ML & DL index](../../README.md) · [Equivariance versus invariance →](equivariance-versus-invariance.md)
