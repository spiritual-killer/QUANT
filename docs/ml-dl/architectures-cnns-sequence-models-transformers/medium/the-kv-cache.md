# The KV cache

**ML & DL** › [Architectures: CNNs, sequence models & transformers](../README.md) › **Medium** · problem 86 of 100  
Thinking moves: [Invariants & martingales](../../../thinking-moves.md#move-inv)

<div class="ascent-progress"></div>

## Problem

When generating token $t$ autoregressively, what does the KV cache store, and how does it change the per-token compute? What does it cost?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

With causal masking, do earlier tokens' keys and values change when new tokens arrive?

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

What would you recompute without the cache?

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

It stores the keys and values of all previous tokens for every layer, so each new token computes only its own Q, K and V and attends over $t$ cached entries: $O(t)$ instead of recomputing $O(t^2)$. It costs memory proportional to layers × $t$ × $d$.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Causal masking means past representations never depend on future tokens, so their K and V can be reused. The cache trades memory for compute, and at long contexts its memory becomes the bottleneck. That motivates multi-query and grouped-query attention.

### The thinking move

Reuse what causality guarantees won't change.

### The trap

Thinking the cache works for bidirectional encoders during generation.

### Variation

The KV cache size for 32 layers, $d=4096$, 8K tokens, fp16? ($2\cdot32\cdot4096\cdot8192\cdot2$ bytes $\approx4.3$ GB)

</details>

---

[← Multi-head attention parameters](multi-head-attention-parameters.md) · [ML & DL index](../../README.md) · [Why LSTMs remember →](why-lstms-remember.md)
