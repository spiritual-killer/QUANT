# Stacking small kernels

**ML & DL** › [Architectures: CNNs, sequence models & transformers](../README.md) › **Easy** · problem 82 of 100  
Thinking moves: [Decompose into simpler parts](../../../thinking-moves.md#move-dec)

<div class="ascent-progress"></div>

## Problem

What is the receptive field of three stacked $3\times3$ convolutions (stride 1)? Compare their parameters with one $7\times7$ convolution, both with $C$ channels in and out.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Each $3\times3$ layer grows the receptive field by 2.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$3\times9C^2$ against $49C^2$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Receptive field $7\times7$. Parameters: $27C^2$ versus $49C^2$.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The receptive field grows $3\to5\to7$. The stack uses 45% fewer parameters and adds two extra non-linearities, so it's both cheaper and more expressive, the VGG insight. Depth with small kernels beats wide kernels.

### The thinking move

Factorise large operations into compositions of small ones.

### The trap

Assuming you need large kernels for large context.

### Variation

What's the receptive field of five stacked $3\times3$ convs with stride 2 in each? ($1+2(1+2+4+8+16)=63$)

</details>

---

[← Convolution shapes and parameters](convolution-shapes-and-parameters.md) · [ML & DL index](../../README.md) · [Why scale attention by √d? →](why-scale-attention-by-d.md)
