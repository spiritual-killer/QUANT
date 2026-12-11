# Quadratic attention cost

**ML & DL** › [Architectures: CNNs, sequence models & transformers](../README.md) › **Medium** · problem 84 of 100  
Thinking moves: [Approximation & scale](../../../thinking-moves.md#move-approx)

<div class="ascent-progress"></div>

## Problem

Self-attention over a sequence of length $n$ with dimension $d$ costs $O(n^2d)$ time and $O(n^2)$ memory for the scores. How much more score memory does $n=4096$ need than $n=1024$?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

The score matrix is $n\times n$ per head.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$(4096/1024)^2$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$16\times$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Quadrupling the length gives $16\times$ the memory and compute. That's why long context is expensive and why FlashAttention (not storing the full matrix) and sparse or linear attention variants exist. The MLP cost, $O(nd^2)$, grows only linearly in $n$.

### The thinking move

Identify the dominant term in $n$.

### The trap

Assuming cost is linear in sequence length.

### Variation

At what $n$ do the attention score FLOPs equal the MLP FLOPs for $d=4096$? (Roughly when $n\approx8d$, so about 32K tokens, ignoring constants.)

</details>

---

[← Why scale attention by √d?](../easy/why-scale-attention-by-d.md) · [ML & DL index](../../README.md) · [Multi-head attention parameters →](multi-head-attention-parameters.md)
