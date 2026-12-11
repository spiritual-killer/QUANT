# Why not MSE for classification?

**ML & DL** › [Losses, metrics & calibration](../README.md) › **Hard** · problem 28 of 100  
Thinking moves: [Calculus & optimality conditions](../../../thinking-moves.md#move-calc)

<div class="ascent-progress"></div>

## Problem

For a sigmoid output $p=\sigma(z)$, compare the gradient with respect to $z$ of MSE $\frac12(p-y)^2$ and of cross-entropy. Why does cross-entropy train better?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Apply the chain rule through $\sigma'(z)=p(1-p)$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Evaluate both when $y=1$ and $p=0.01$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

MSE: $(p-y)p(1-p)$, which vanishes when $p$ saturates even if it's wrong. Cross-entropy: $p-y$, which stays large when confidently wrong.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

At $y=1$, $p=0.01$, MSE's gradient is about $-0.0098$, almost nothing, while cross-entropy's is $-0.99$. The log in cross-entropy cancels the sigmoid's flattening. Loss and output non-linearity should be designed as a pair.

### The thinking move

Check gradients at the failure point (confidently wrong).

### The trap

Picking a loss by how it looks rather than by its gradients.

### Variation

Which loss pairs naturally with a linear output? (MSE, giving the gradient $\hat y-y$.)

</details>

---

[← Is the model calibrated?](../medium/is-the-model-calibrated.md) · [ML & DL index](../../README.md) · [The F1-optimal threshold →](the-f1-optimal-threshold.md)
