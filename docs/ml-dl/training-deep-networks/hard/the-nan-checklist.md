# The NaN checklist

**ML & DL** › [Training deep networks](../README.md) › **Hard** · problem 78 of 100  
Thinking moves: [Diagnosis & experiment design](../../../thinking-moves.md#move-diag)

<div class="ascent-progress"></div>

## Problem

After 2,000 good steps, your loss suddenly becomes NaN. List the diagnostic steps in the order you'd take them.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Is it the data, the numerics or the optimisation?

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

A sudden NaN after stable training often comes from one batch or from a reduced-precision overflow.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

(1) Find the first NaN: log per-layer activation and gradient norms around the event. (2) Check numerics: $\log(0)$, division by zero, softmax overflow, fp16 overflow. (3) Check the data batch for bad values. (4) Lower the learning rate or add clipping. (5) Check for an LR schedule jump or warmup ending.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Bisect: reproduce with the same seed and batch, then find the first operation producing inf or NaN. Typical culprits are an unguarded log or division, overflow in mixed precision (fixed with loss scaling or bf16), or a learning-rate jump. Debugging NaNs is about locating the *first* bad value, not staring at the loss.

### The thinking move

Bisect to the first failure.

### The trap

Restarting with a different seed and hoping.

### Variation

Why does computing log-softmax directly beat log(softmax(z))? (It uses the log-sum-exp trick, avoiding $\log(0)$ from underflow.)

</details>

---

[← Label smoothing](../medium/label-smoothing.md) · [ML & DL index](../../README.md) · [Overfit one batch →](overfit-one-batch.md)
