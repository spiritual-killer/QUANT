# Multi-head attention parameters

**ML & DL** › [Architectures: CNNs, sequence models & transformers](../README.md) › **Medium** · problem 85 of 100  
Thinking moves: [Decompose into simpler parts](../../../thinking-moves.md#move-dec)

<div class="ascent-progress"></div>

## Problem

How many parameters are in a multi-head self-attention layer with $d_{\text{model}}=512$ and 8 heads (ignoring biases)? Does the number of heads change it?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

The Q, K, V and output projections are each $d\times d$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Heads split $d$ into $h$ chunks of $d/h$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$4\cdot512^2=1{,}048{,}576$; the number of heads doesn't change it.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

There are four $512\times512$ matrices. More heads means each head works in a smaller subspace, with the same total parameters and FLOPs. Heads let the model attend to several relations at once at no extra parameter cost.

### The thinking move

Parameter accounting; heads repartition, they don't add.

### The trap

Multiplying by the number of heads.

### Variation

With grouped-query attention (8 query heads, 2 KV heads), how many parameters? ($2\cdot512^2+2\cdot512\cdot128=655{,}360$)

</details>

---

[← Quadratic attention cost](quadratic-attention-cost.md) · [ML & DL index](../../README.md) · [The KV cache →](the-kv-cache.md)
