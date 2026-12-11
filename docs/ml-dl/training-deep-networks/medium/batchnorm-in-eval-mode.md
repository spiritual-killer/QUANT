# BatchNorm in eval mode

**ML & DL** › [Training deep networks](../README.md) › **Medium** · problem 74 of 100  
Thinking moves: [Diagnosis & experiment design](../../../thinking-moves.md#move-diag)

<div class="ascent-progress"></div>

## Problem

Your model predicts sensibly in training but gives garbage when you run inference one example at a time. It uses BatchNorm. What is the bug?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

What mean and variance does BN use in each mode?

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

What is the variance of a single example?

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

The model is still in training mode, so BatchNorm normalises with the statistics of a batch of size 1. Switch to eval mode, which uses the running averages.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

In training, BN uses the batch mean and variance. In eval, it uses running averages collected during training. With batch size 1 in train mode, every feature is normalised to 0, and predictions collapse. Many silent bugs come from layers that behave differently in train and eval (dropout too).

### The thinking move

List the components with train/eval asymmetry.

### The trap

Retraining the model instead of checking its mode.

### Variation

Why does BN struggle with very small batch sizes even during training? (Noisy batch statistics; GroupNorm or LayerNorm avoid this.)

</details>

---

[← Early stopping as regularisation](../easy/early-stopping-as-regularisation.md) · [ML & DL index](../../README.md) · [LayerNorm in transformers →](layernorm-in-transformers.md)
