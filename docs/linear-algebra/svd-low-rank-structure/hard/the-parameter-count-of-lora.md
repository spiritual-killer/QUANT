# The parameter count of LoRA

**Linear Algebra (through ML)** › [SVD & low-rank structure](../README.md) › **Hard** · problem 28 of 50  
Thinking moves: [Approximation & scale](../../../thinking-moves.md#move-approx) · [Linear-algebra structure](../../../thinking-moves.md#move-lina)

<div class="ascent-progress"></div>

## Problem

A $4096\times4096$ weight matrix is fine-tuned with a rank-8 update $\Delta W=BA$, where $B$ is $4096\times8$ and $A$ is $8\times4096$. How many trainable parameters is that, as a fraction of a full update? Why might a low-rank update be enough?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

$r(d+k)$ against $dk$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Think about which directions the fine-tuning task needs to change.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$65{,}536$ parameters, about $0.39\%$ of $16.8$M.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$8\cdot8192=65{,}536$ against $4096^2\approx16.8$M. Empirically, fine-tuning updates have low "intrinsic rank": a task shifts the model along a few directions, and a rank-$r$ update can represent any change confined to an $r$-dimensional subspace of inputs and outputs. LoRA restricts the search to that small space, which cuts memory and acts as a regulariser.

### The thinking move

Count parameters in factored form; ask what structure the task really needs.

### The trap

Thinking rank 8 means only 8 parameters.

### Variation

What is the rank of $\Delta W$ if $B$ and $A$ are both initialised to zero? (0. That's why one of them is initialised randomly.)

</details>

---

[← Conditioning in least squares](../medium/conditioning-in-least-squares.md) · [Linear Algebra (through ML) index](../../README.md) · [Degrees of freedom of a low-rank matrix →](degrees-of-freedom-of-a-low-rank-matrix.md)
