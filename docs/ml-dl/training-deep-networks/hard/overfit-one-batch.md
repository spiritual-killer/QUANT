# Overfit one batch

**ML & DL** › [Training deep networks](../README.md) › **Hard** · problem 79 of 100  
Thinking moves: [Diagnosis & experiment design](../../../thinking-moves.md#move-diag)

<div class="ascent-progress"></div>

## Problem

Before a long training run, you try to overfit a single batch of 8 examples. What should happen, and what does it tell you if the loss won't go near zero?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

A big network should easily memorise 8 examples.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

What could stop memorisation?

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

A healthy model drives the loss to about 0 within a few hundred steps. If it can't, there's a bug: wrong labels or loss wiring, a frozen layer, a bad learning rate, data augmentation still on, or a broken gradient path.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

This test separates *can the model learn at all* from *does it generalise*. Failing it points to plumbing (loss and logit mismatch, softmax applied twice, detached tensors, zero learning rate) rather than to modelling. It costs minutes and saves days.

### The thinking move

Test the simplest thing that must work.

### The trap

Debugging generalisation when the model can't even fit 8 examples.

### Variation

The loss plateaus at exactly $\ln(\text{num classes})$. What does that suggest? (Uniform predictions: the gradient isn't reaching the logits.)

</details>

---

[← The NaN checklist](the-nan-checklist.md) · [ML & DL index](../../README.md) · [Weight decay with normalisation →](weight-decay-with-normalisation.md)
