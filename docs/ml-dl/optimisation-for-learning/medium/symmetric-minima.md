# Symmetric minima

**ML & DL** › [Optimisation for learning](../README.md) › **Medium** · problem 55 of 100  
Thinking moves: [Symmetry](../../../thinking-moves.md#move-sym)

<div class="ascent-progress"></div>

## Problem

Show that a neural network with one hidden layer of $h$ units has at least $h!$ distinct global minima (if it has any). What does this say about convexity?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Swap hidden units 1 and 2 together with their incoming and outgoing weights.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Is the midpoint of two such minima also a minimum?

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Permuting hidden units (with their weights) leaves the function unchanged, so each minimum has $h!$ copies; a convex function's minimisers form a convex set, and these copies don't.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The network computes the same function after any permutation of the hidden units, so the loss is identical. Averaging two permuted copies usually gives a different, worse network, so the minimisers aren't a convex set and the loss isn't convex. Non-convexity here comes from symmetry, and these minima are equally good. The hard part of deep learning is elsewhere.

### The thinking move

Symmetries create equivalent solutions and break convexity.

### The trap

Concluding that non-convex means "bad local minima everywhere".

### Variation

Which other symmetry does ReLU have? (Positive rescaling: multiply incoming weights by $c$ and divide outgoing weights by $c$.)

</details>

---

[← Adam's bias correction](adams-bias-correction.md) · [ML & DL index](../../README.md) · [Gradient clipping →](gradient-clipping.md)
