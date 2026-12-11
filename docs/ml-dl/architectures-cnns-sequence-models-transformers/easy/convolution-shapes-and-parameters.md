# Convolution shapes and parameters

**ML & DL** › [Architectures: CNNs, sequence models & transformers](../README.md) › **Easy** · problem 81 of 100  
Thinking moves: [Decompose into simpler parts](../../../thinking-moves.md#move-dec)

<div class="ascent-progress"></div>

## Problem

A $32\times32\times3$ image passes through a conv layer with 64 filters of size $3\times3$, stride 1 and padding 1. What is the output shape and the parameter count? What if the stride is 2?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Output size $=\lfloor(n+2p-k)/s\rfloor+1$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Each filter spans all input channels.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Output $32\times32\times64$; parameters $64\cdot3\cdot3\cdot3+64=1792$. Stride 2 gives $16\times16\times64$ with the same parameters.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$(32+2-3)/1+1=32$, and with stride 2, $\lfloor31/2\rfloor+1=16$. The weights are shared across positions, so the parameters don't depend on image size. Convolution encodes locality and translation equivariance, and that's where its efficiency comes from.

### The thinking move

Shape arithmetic plus weight sharing.

### The trap

Forgetting that each filter covers all input channels.

### Variation

The FLOPs (multiply-adds) for the stride-1 layer? ($32\cdot32\cdot64\cdot27\approx1.8$M)

</details>

---

[← Weight decay with normalisation](../../training-deep-networks/hard/weight-decay-with-normalisation.md) · [ML & DL index](../../README.md) · [Stacking small kernels →](stacking-small-kernels.md)
