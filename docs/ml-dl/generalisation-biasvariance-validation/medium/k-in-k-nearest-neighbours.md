# k in k-nearest neighbours

**ML & DL** › [Generalisation, bias–variance & validation](../README.md) › **Medium** · problem 5 of 100  
Thinking moves: [Extremes, bounds & worst case](../../../thinking-moves.md#move-ext) · [Diagnosis & experiment design](../../../thinking-moves.md#move-diag)

<div class="ascent-progress"></div>

## Problem

How do bias and variance change as $k$ grows in k-NN? What is the training error at $k=1$ and why is it meaningless?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

At $k=1$, what is the nearest neighbour of a training point?

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

At $k=n$, what does the classifier predict?

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

As $k$ grows, bias rises and variance falls. At $k=1$ training error is 0 (each point is its own neighbour), which says nothing about generalisation.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Small $k$ gives jagged, noise-chasing boundaries (low bias, high variance). Large $k$ averages over big neighbourhoods, and at $k=n$ it predicts the majority class everywhere (high bias, zero variance). Choose $k$ by cross-validation. Model complexity isn't just parameter count: $k$ acts like an inverse complexity knob.

### The thinking move

Identify the complexity knob and its extremes.

### The trap

Picking $k$ by training error.

### Variation

What is the effective number of parameters of k-NN? (About $n/k$, one per neighbourhood.)

</details>

---

[← Leakage through normalisation](leakage-through-normalisation.md) · [ML & DL index](../../README.md) · [Reading learning curves →](reading-learning-curves.md)
