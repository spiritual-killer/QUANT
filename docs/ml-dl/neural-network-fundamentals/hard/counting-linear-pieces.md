# Counting linear pieces

**ML & DL** › [Neural-network fundamentals](../README.md) › **Hard** · problem 70 of 100  
Thinking moves: [Extremes, bounds & worst case](../../../thinking-moves.md#move-ext) · [Recursion & DP](../../../thinking-moves.md#move-rec)

<div class="ascent-progress"></div>

## Problem

A network $\mathbb R\to\mathbb R$ has one hidden layer of $n$ ReLU units. What is the maximum number of linear pieces? How does this compare with $L$ layers of width 2?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Each ReLU unit adds at most one breakpoint.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Composition can reflect and reuse breakpoints.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

At most $n+1$ pieces; $L$ layers of width 2 can produce $2^L$ (the tent-map construction).

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

In one layer, each unit contributes a kink at $-b_i/w_i$, so there are at most $n$ kinks and $n+1$ pieces. With depth, each layer can fold the line, doubling the pieces. The number of linear regions is one measure of expressivity, and it grows exponentially with depth but only polynomially with width.

### The thinking move

Count kinks or regions to measure expressive power.

### The trap

Assuming parameters and expressivity grow together linearly.

### Variation

For inputs in $\mathbb R^2$ and one layer of $n$ ReLUs, what's the maximum number of regions? ($1+n+\binom n2$, the regions cut by $n$ lines.)

</details>

---

[← Symmetric initialisation](symmetric-initialisation.md) · [ML & DL index](../../README.md) · [He initialisation →](../../training-deep-networks/easy/he-initialisation.md)
