# The least-squares gradient

**Linear Algebra (through ML)** › [Matrix calculus for ML](../README.md) › **Easy** · problem 42 of 50  
Thinking moves: [Calculus & optimality conditions](../../../thinking-moves.md#move-calc) · [Geometry & pictures](../../../thinking-moves.md#move-geo)

<div class="ascent-progress"></div>

## Problem

Find $\nabla_w\frac12\|Xw-y\|^2$ and set it to zero to get the normal equations.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Chain rule: the outer function is $\frac12\|r\|^2$ and the inner is $r=Xw-y$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

The Jacobian of $r$ is $X$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$X^\top(Xw-y)$; so $X^\top Xw=X^\top y$.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$\nabla=X^\top r$. Setting it to zero says the residual is orthogonal to the columns: calculus and geometry agree. Each gradient step moves $w$ by a weighted sum of the data points, with weights given by their errors.

### The thinking move

The chain rule with Jacobians.

### The trap

Getting the transpose on the wrong side and mismatching shapes. Always check shapes.

### Variation

Add $\frac\lambda2\|w\|^2$. (The solution becomes $w=(X^\top X+\lambda I)^{-1}X^\top y$.)

</details>

---

[← Two basic gradients](two-basic-gradients.md) · [Linear Algebra (through ML) index](../../README.md) · [The softmax cross-entropy gradient →](the-softmax-cross-entropy-gradient.md)
