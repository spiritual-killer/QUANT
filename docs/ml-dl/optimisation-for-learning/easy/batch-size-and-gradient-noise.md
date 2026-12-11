# Batch size and gradient noise

**ML & DL** › [Optimisation for learning](../README.md) › **Easy** · problem 52 of 100  
Thinking moves: [Approximation & scale](../../../thinking-moves.md#move-approx)

<div class="ascent-progress"></div>

## Problem

How does the variance of the minibatch gradient depend on the batch size $B$? If you quadruple $B$, by how much does the standard deviation of the gradient noise shrink?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

The minibatch gradient is an average of $B$ per-example gradients.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

The variance of a mean of iid terms is $\sigma^2/B$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Variance $\propto1/B$; quadrupling $B$ halves the standard deviation.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Averaging $B$ independent per-example gradients divides the variance by $B$. Larger batches give cleaner gradients but cost proportionally more compute per step, and past a "critical batch size" the extra precision buys little.

### The thinking move

Averaging reduces noise as $1/\sqrt B$.

### The trap

Expecting a $B\times$ larger batch to train $B\times$ faster.

### Variation

With $4\times$ the batch size, how should the SGD learning rate change, as a first approximation? (Up to about $4\times$: the linear scaling rule.)

</details>

---

[← The loss explodes](the-loss-explodes.md) · [ML & DL index](../../README.md) · [What momentum does →](what-momentum-does.md)
