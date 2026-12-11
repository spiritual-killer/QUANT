# He initialisation

**ML & DL** › [Training deep networks](../README.md) › **Easy** · problem 71 of 100  
Thinking moves: [Approximation & scale](../../../thinking-moves.md#move-approx)

<div class="ascent-progress"></div>

## Problem

For a ReLU layer with fan-in 512, what standard deviation does He initialisation use, and why the factor of 2?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Aim to keep the activation variance constant across layers.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$\text{Var}(\text{out})=\text{fan\_in}\cdot\text{Var}(w)\cdot E[x^2]$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$\sqrt{2/512}=0.0625$. ReLU zeroes about half its inputs, halving the variance, and the 2 compensates.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

With ReLU, $E[\text{ReLU}(z)^2]=\frac12\text{Var}(z)$, so $\text{Var}(w)=2/\text{fan\_in}$ keeps the signal stable. Xavier uses $1/\text{fan\_in}$ (or the average of fan-in and fan-out) for tanh-like activations. Initialisation is variance bookkeeping so that signals neither explode nor vanish at step 0.

### The thinking move

Propagate second moments through layers.

### The trap

Using std 1 for wide layers.

### Variation

What standard deviation for a linear layer with fan-in 512 and no activation? ($\sqrt{1/512}\approx0.044$)

</details>

---

[← Counting linear pieces](../../neural-network-fundamentals/hard/counting-linear-pieces.md) · [ML & DL index](../../README.md) · [Dropout at test time →](dropout-at-test-time.md)
