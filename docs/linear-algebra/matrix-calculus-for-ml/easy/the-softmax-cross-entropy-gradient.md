# The softmax cross-entropy gradient

**Linear Algebra (through ML)** › [Matrix calculus for ML](../README.md) › **Easy** · problem 43 of 50  
Thinking moves: [Calculus & optimality conditions](../../../thinking-moves.md#move-calc)

<div class="ascent-progress"></div>

## Problem

For logits $z$, $p=\text{softmax}(z)$ and one-hot target $y$, show that $\nabla_z\big(-\sum y_k\log p_k\big)=p-y$.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

$-\log p_c=-z_c+\log\sum_j e^{z_j}$ for the true class $c$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

The derivative of log-sum-exp is softmax.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$p-y$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$\partial_{z_k}=-\mathbb 1[k=c]+p_k$. The gradient is "prediction minus truth", the same form as linear regression's residual and logistic regression's $p-y$. That's no coincidence: they are all generalised linear models with canonical links.

### The thinking move

Simplify before differentiating (log-sum-exp).

### The trap

Differentiating through softmax and log separately and getting lost in the Jacobian.

### Variation

With label smoothing ($y$ = 0.9 on the true class, spread elsewhere)? (Still $p-y$ with the smoothed $y$.)

</details>

---

[← The least-squares gradient](the-least-squares-gradient.md) · [Linear Algebra (through ML) index](../../README.md) · [A linear layer's gradients →](../medium/a-linear-layers-gradients.md)
