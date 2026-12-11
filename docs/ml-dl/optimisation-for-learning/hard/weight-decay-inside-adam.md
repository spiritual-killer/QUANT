# Weight decay inside Adam

**ML & DL** › [Optimisation for learning](../README.md) › **Hard** · problem 60 of 100  
Thinking moves: [Diagnosis & experiment design](../../../thinking-moves.md#move-diag)

<div class="ascent-progress"></div>

## Problem

Why is adding $\frac\lambda2\|w\|^2$ to the loss (L2) not the same as weight decay $w\leftarrow w-\eta\lambda w$ when using Adam? Which does AdamW implement?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Write Adam's update with the gradient $g+\lambda w$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Which parameters have large $\hat v$?

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

With Adam the L2 gradient $\lambda w$ is divided by $\sqrt{\hat v}$, so weights with large gradients get less decay. AdamW applies decay directly, decoupled from the adaptive scaling.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

For SGD the two are identical. For Adam, L2 decay is rescaled per parameter by $1/\sqrt{\hat v}$, so frequently updated weights are barely regularised. AdamW's decoupled decay shrinks every weight at the same relative rate, which empirically generalises better and makes $\lambda$ and $\eta$ easier to tune.

### The thinking move

Check whether two "equivalent" regularisers survive a preconditioner.

### The trap

Assuming L2 = weight decay for every optimiser.

### Variation

What happens to the effective decay of a parameter whose gradient is always zero, under Adam + L2? (It gets a large effective decay, since $\hat v$ is tiny: the opposite of what you might want.)

</details>

---

[← Constant versus decaying learning rates](constant-versus-decaying-learning-rates.md) · [ML & DL index](../../README.md) · [Counting MLP parameters →](../../neural-network-fundamentals/easy/counting-mlp-parameters.md)
