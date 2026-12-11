# Early stopping as regularisation

**ML & DL** › [Training deep networks](../README.md) › **Easy** · problem 73 of 100  
Thinking moves: [Linear-algebra structure](../../../thinking-moves.md#move-lina)

<div class="ascent-progress"></div>

## Problem

Why does early stopping regularise? For gradient descent on least squares from $w=0$, what does stopping early correspond to?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Which directions does gradient descent fit first?

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Large-singular-value directions converge first.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Stopping early limits how far the weights move from the start. For linear least squares it acts like ridge regression, with $\lambda\approx1/(\eta t)$.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Gradient descent fits strong directions quickly and weak (noisy) ones slowly, so stopping early leaves the weak directions shrunk, just like ridge's spectral filter. The number of steps is a complexity knob, which is why validation curves are U-shaped in training time.

### The thinking move

Optimisation time as an implicit regulariser.

### The trap

Thinking early stopping just "saves time".

### Variation

What's the risk of choosing the stopping point on the test set? (The same selection bias as tuning on test.)

</details>

---

[← Dropout at test time](dropout-at-test-time.md) · [ML & DL index](../../README.md) · [BatchNorm in eval mode →](../medium/batchnorm-in-eval-mode.md)
