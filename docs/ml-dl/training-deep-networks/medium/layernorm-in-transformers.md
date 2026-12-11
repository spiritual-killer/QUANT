# LayerNorm in transformers

**ML & DL** › [Training deep networks](../README.md) › **Medium** · problem 75 of 100  
Thinking moves: [Diagnosis & experiment design](../../../thinking-moves.md#move-diag)

<div class="ascent-progress"></div>

## Problem

Why do transformers use LayerNorm instead of BatchNorm?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Over which axis does each one compute statistics?

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

What are the "batch statistics" at inference time with one sequence?

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

LayerNorm normalises each token's features independently of the batch, so it works with variable sequence lengths, padding, small batches and autoregressive inference.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

BatchNorm couples examples through batch statistics, which is awkward with padding, varying lengths and token-by-token generation. LayerNorm (or RMSNorm) normalises over the feature dimension within each token, which is identical in training and inference.

### The thinking move

Choose the normalisation axis that has stable statistics.

### The trap

Thinking the choice is arbitrary.

### Variation

How does RMSNorm differ from LayerNorm? (It skips mean-centring and divides by the RMS only.)

</details>

---

[← BatchNorm in eval mode](batchnorm-in-eval-mode.md) · [ML & DL index](../../README.md) · [Why residual connections work →](why-residual-connections-work.md)
