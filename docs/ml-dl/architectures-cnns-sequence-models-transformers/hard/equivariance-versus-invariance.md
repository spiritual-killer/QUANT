# Equivariance versus invariance

**ML & DL** › [Architectures: CNNs, sequence models & transformers](../README.md) › **Hard** · problem 90 of 100  
Thinking moves: [Symmetry](../../../thinking-moves.md#move-sym) · [Invariants & martingales](../../../thinking-moves.md#move-inv)

<div class="ascent-progress"></div>

## Problem

You shift an input image by one pixel. What happens to the feature maps of a convolutional layer, and what makes the final classifier (nearly) invariant? Why isn't real-world CNN invariance perfect?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Convolution commutes with translation.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

What does stride 2 do to a 1-pixel shift?

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

The feature maps shift by one pixel (equivariance). Pooling and global averaging give invariance. Strided downsampling breaks exact equivariance (aliasing), so small shifts can change predictions.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Convolution is translation-equivariant by construction, and global pooling discards position to get invariance. But subsampling with stride 2 means a 1-pixel shift isn't a shift on the downsampled grid, so the outputs change. Anti-aliased downsampling restores most of the invariance. Even built-in symmetries can be broken by implementation details.

### The thinking move

Distinguish equivariance (moves with input) from invariance (unchanged), and check each operation.

### The trap

Claiming CNNs are perfectly shift-invariant.

### Variation

Are CNNs rotation-equivariant? (No; that needs group convolutions or augmentation.)

</details>

---

[← Why positional encodings?](why-positional-encodings.md) · [ML & DL index](../../README.md) · [Great offline, bad online →](../../ml-thought-process-experiment-design/easy/great-offline-bad-online.md)
