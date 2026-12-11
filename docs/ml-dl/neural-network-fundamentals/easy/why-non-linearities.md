# Why non-linearities?

**ML & DL** › [Neural-network fundamentals](../README.md) › **Easy** · problem 62 of 100  
Thinking moves: [Linear-algebra structure](../../../thinking-moves.md#move-lina)

<div class="ascent-progress"></div>

## Problem

Why does a deep network with no activation functions have no more expressive power than a single linear layer?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Multiply the matrices.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

What changes with a non-linearity in between?

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

A composition of linear maps is linear: $W_3W_2W_1x=Wx$.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Stacking linear layers just multiplies the matrices into one. Non-linearities let layers bend and fold space, so later layers can combine features non-linearly. Deep linear nets *are* interesting for optimisation dynamics, but not for expressiveness.

### The thinking move

Collapse compositions to their simplest form.

### The trap

Thinking depth alone adds power.

### Variation

Is a deep linear network's loss convex in its weights? (No, even though the function class is linear.)

</details>

---

[← Counting MLP parameters](counting-mlp-parameters.md) · [ML & DL index](../../README.md) · [Dead ReLUs →](dead-relus.md)
