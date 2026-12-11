# A linear layer's gradients

**Linear Algebra (through ML)** › [Matrix calculus for ML](../README.md) › **Medium** · problem 44 of 50  
Thinking moves: [Calculus & optimality conditions](../../../thinking-moves.md#move-calc)

<div class="ascent-progress"></div>

## Problem

A linear layer computes $Y=XW$ with $X$ of size $B\times d$ and $W$ of size $d\times k$. Given $G=\partial L/\partial Y$ ($B\times k$), find $\partial L/\partial W$ and $\partial L/\partial X$.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Shapes must match: which product of $X$, $G$, $W$ has the right shape?

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Check with $B=1$ in coordinates.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$\partial L/\partial W=X^\top G$ ($d\times k$); $\partial L/\partial X=GW^\top$ ($B\times d$).

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Shape-matching gives the answer, and coordinates confirm it: $\partial L/\partial W_{ij}=\sum_b X_{bi}G_{bj}$. Backprop is local: each layer multiplies the incoming gradient by its own Jacobian. The weight gradient is a sum over the batch of outer products (input × error).

### The thinking move

Dimensional analysis as a derivation tool.

### The trap

Forgetting that the batch dimension is summed over in $\partial L/\partial W$.

### Variation

The FLOPs of the backward pass relative to the forward pass for this layer? (About twice, because there are two matrix products.)

</details>

---

[← The softmax cross-entropy gradient](../easy/the-softmax-cross-entropy-gradient.md) · [Linear Algebra (through ML) index](../../README.md) · [The logistic regression gradient →](the-logistic-regression-gradient.md)
