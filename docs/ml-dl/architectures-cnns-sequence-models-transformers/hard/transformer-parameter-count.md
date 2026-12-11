# Transformer parameter count

**ML & DL** › [Architectures: CNNs, sequence models & transformers](../README.md) › **Hard** · problem 88 of 100  
Thinking moves: [Decompose into simpler parts](../../../thinking-moves.md#move-dec) · [Approximation & scale](../../../thinking-moves.md#move-approx)

<div class="ascent-progress"></div>

## Problem

Estimate the parameters of a decoder-only transformer with $L=12$ layers, $d=768$, an MLP of width $4d$, and a vocabulary of 50,257 with 1,024 positions (GPT-2 small).

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Per layer: attention $4d^2$ plus MLP $8d^2$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Embeddings: $V\cdot d+n_{\text{ctx}}\cdot d$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

About 124M: $12Ld^2\approx85$M in the blocks plus about 39M in the embeddings.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$12\cdot12\cdot768^2\approx84.9$M, plus $50257\cdot768+1024\cdot768\approx39.4$M, gives about 124M (the output layer reuses the token embedding). The $12Ld^2$ rule lets you size any transformer in your head.

### The thinking move

Back-of-envelope parameter formulas.

### The trap

Forgetting the embeddings, which dominate small models.

### Variation

Training FLOPs for 10B tokens? (About $6\cdot124\text{M}\cdot10^{10}\approx7.4\times10^{18}$.)

</details>

---

[← Why LSTMs remember](../medium/why-lstms-remember.md) · [ML & DL index](../../README.md) · [Why positional encodings? →](why-positional-encodings.md)
