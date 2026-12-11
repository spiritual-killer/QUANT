# Why residual connections work

**ML & DL** › [Training deep networks](../README.md) › **Medium** · problem 76 of 100  
Thinking moves: [Calculus & optimality conditions](../../../thinking-moves.md#move-calc) · [Decompose into simpler parts](../../../thinking-moves.md#move-dec)

<div class="ascent-progress"></div>

## Problem

For a residual block $x_{l+1}=x_l+F(x_l)$, write $\partial L/\partial x_l$ in terms of $\partial L/\partial x_L$, and explain why very deep ResNets train.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Differentiate $x_{l+1}$ with respect to $x_l$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Expand the product: one term is the identity.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$\frac{\partial L}{\partial x_l}=\frac{\partial L}{\partial x_L}\prod_k\left(I+\frac{\partial F_k}{\partial x_k}\right)$, which contains an identity term, so the gradient can't vanish entirely.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The expansion contains a direct path $\frac{\partial L}{\partial x_L}\cdot I$ from every layer to the loss, plus all shorter paths through subsets of blocks. Each block only needs to learn a *correction* to the identity, which is easy to initialise near zero. A ResNet behaves like an ensemble of many shallow paths.

### The thinking move

Additive skip paths make gradients sums, not just products.

### The trap

Thinking residuals mainly add capacity.

### Variation

Why do people initialise the last layer of each residual branch to zero? (So that each block starts as the identity.)

</details>

---

[← LayerNorm in transformers](layernorm-in-transformers.md) · [ML & DL index](../../README.md) · [Label smoothing →](label-smoothing.md)
