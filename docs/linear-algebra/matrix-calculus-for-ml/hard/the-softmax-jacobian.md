# The softmax Jacobian

**Linear Algebra (through ML)** › [Matrix calculus for ML](../README.md) › **Hard** · problem 48 of 50  
Thinking moves: [Invariants & martingales](../../../thinking-moves.md#move-inv) · [Calculus & optimality conditions](../../../thinking-moves.md#move-calc)

<div class="ascent-progress"></div>

## Problem

Compute the Jacobian of $p=\text{softmax}(z)$ and find its rank.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

$\partial p_i/\partial z_j=p_i(\mathbb1[i=j]-p_j)$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Apply $J$ to the all-ones vector.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$J=\text{diag}(p)-pp^\top$; rank $n-1$ (when all $p_i>0$).

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$J\mathbf1=p-p(\mathbf 1^\top p)=0$: adding a constant to every logit doesn't change softmax, so one direction is always lost. $J$ is also the covariance of a one-hot sample from $p$, so it is PSD. That's why softmax gradients shrink when $p$ is nearly one-hot: saturation.

### The thinking move

Read invariances off a function (shift-invariance gives a null vector).

### The trap

Thinking the Jacobian is diagonal.

### Variation

Where is the trace of $J$ maximised? (At the uniform $p$, where $\text{tr}J=1-1/n$.)

</details>

---

[← Ridge in closed form](../medium/ridge-in-closed-form.md) · [Linear Algebra (through ML) index](../../README.md) · [The trace gradient →](the-trace-gradient.md)
