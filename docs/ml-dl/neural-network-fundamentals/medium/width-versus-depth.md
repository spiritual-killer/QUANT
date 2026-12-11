# Width versus depth

**ML & DL** › [Neural-network fundamentals](../README.md) › **Medium** · problem 66 of 100  
Thinking moves: [Recursion & DP](../../../thinking-moves.md#move-rec) · [Extremes, bounds & worst case](../../../thinking-moves.md#move-ext)

<div class="ascent-progress"></div>

## Problem

One hidden layer can approximate any continuous function on a compact set. Why use depth? Give a concrete example where depth is exponentially more efficient.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Compose the tent map $t(x)=2\min(x,1-x)$ with itself.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

How many linear pieces does $t^{\circ k}$ have?

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Universal approximation may need exponentially many units. Example: a sawtooth with $2^k$ teeth needs about $2^k$ units in one layer, but only $O(k)$ units in depth $O(k)$ by composing a "tent" map.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Each composition doubles the number of oscillations, so $k$ layers of 2 ReLUs make $2^k$ pieces. A one-hidden-layer ReLU net on a 1-D input has at most (units + 1) pieces, so it needs exponentially many units. Depth reuses computation: hierarchical composition is the inductive bias.

### The thinking move

Composition multiplies complexity; addition only adds.

### The trap

Thinking universal approximation means one layer is enough in practice.

### Variation

Which function family do deep nets seem to exploit in real data? (Compositional, hierarchical structure: edges → parts → objects.)

</details>

---

[← Vanishing gradients with sigmoids](vanishing-gradients-with-sigmoids.md) · [ML & DL index](../../README.md) · [Softmax temperature →](softmax-temperature.md)
