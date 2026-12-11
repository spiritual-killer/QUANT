# Weight decay with normalisation

**ML & DL** › [Training deep networks](../README.md) › **Hard** · problem 80 of 100  
Thinking moves: [Invariants & martingales](../../../thinking-moves.md#move-inv)

<div class="ascent-progress"></div>

## Problem

For weights followed by BatchNorm, the output is invariant to scaling those weights. Weight decay then can't change the function directly. So what does weight decay do to these layers?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

For a scale-invariant function, how does the gradient scale with $\|w\|$?

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

The angular update per step is roughly $\eta\|g\|/\|w\|\propto\eta/\|w\|^2$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

It shrinks the weight norm, which *raises the effective learning rate* (gradients scale like $1/\|w\|$), keeping training in a noisier, better-regularised regime.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Scale invariance means $\nabla_wL\perp w$ and $\|\nabla L\|\propto1/\|w\|$. Gradient steps tend to grow $\|w\|$, which shrinks the effective step. Weight decay counteracts this, and an equilibrium norm sets the effective learning rate. Here "regularisation" works through optimisation dynamics, not the function class.

### The thinking move

Look for invariances, then ask how hyperparameters act through them.

### The trap

Assuming weight decay restricts capacity in normalised networks.

### Variation

What happens to the effective learning rate if you remove weight decay from these layers? (It decays over training as $\|w\|$ grows.)

</details>

---

[← Overfit one batch](overfit-one-batch.md) · [ML & DL index](../../README.md) · [Convolution shapes and parameters →](../../architectures-cnns-sequence-models-transformers/easy/convolution-shapes-and-parameters.md)
