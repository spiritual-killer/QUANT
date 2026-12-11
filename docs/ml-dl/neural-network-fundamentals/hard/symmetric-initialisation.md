# Symmetric initialisation

**ML & DL** › [Neural-network fundamentals](../README.md) › **Hard** · problem 69 of 100  
Thinking moves: [Symmetry](../../../thinking-moves.md#move-sym) · [Invariants & martingales](../../../thinking-moves.md#move-inv)

<div class="ascent-progress"></div>

## Problem

You initialise every weight of an MLP to the same constant. Why does training fail even with a good learning rate?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Compare two hidden units' activations and gradients.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Is anything that distinguishes them ever introduced?

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

All hidden units in a layer compute the same function and receive identical gradients, so they stay identical forever.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

By symmetry, identical units get identical updates, so the layer behaves like a single unit no matter how wide it is. Random initialisation breaks the symmetry so units can specialise. Dropout can break it too, but random initialisation is the standard fix.

### The thinking move

Symmetry is preserved by deterministic dynamics.

### The trap

Thinking constant initialisation is "neutral".

### Variation

Is initialising every bias to zero a problem? (No. Random weights already break the symmetry.)

</details>

---

[← Why reverse-mode differentiation?](why-reverse-mode-differentiation.md) · [ML & DL index](../../README.md) · [Counting linear pieces →](counting-linear-pieces.md)
