# The step size for gradient descent

**Linear Algebra (through ML)** › [Projections & least squares](../README.md) › **Hard** · problem 8 of 50  
Thinking moves: [Linear-algebra structure](../../../thinking-moves.md#move-lina) · [Decompose into simpler parts](../../../thinking-moves.md#move-dec)

<div class="ascent-progress"></div>

## Problem

Gradient descent on $f(w)=\frac12\|Xw-y\|^2$ uses $w\leftarrow w-\eta X^\top(Xw-y)$. For which $\eta$ does it converge, and which direction converges slowest?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Write the error $e=w-w^*$ and its update.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$e\leftarrow(I-\eta X^\top X)e$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$0<\eta<2/\lambda_{\max}(X^\top X)$; the slowest direction is the eigenvector with the smallest nonzero eigenvalue.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

In the eigenbasis of $X^\top X$, each error component is multiplied by $1-\eta\lambda_i$ per step. Convergence needs $|1-\eta\lambda_i|<1$ for all $i$, so $\eta<2/\lambda_{\max}$. The slowest factor is $1-\eta\lambda_{\min}$. With $\eta\approx1/\lambda_{\max}$, the rate is about $1-1/\kappa$, so ill-conditioning (large $\kappa$) means slow training. This is why feature scaling and preconditioning (Adam, normalisation layers) help.

### The thinking move

Diagonalise a linear iteration.

### The trap

Increasing the learning rate to "go faster" past $2/\lambda_{\max}$, which diverges.

### Variation

With momentum, how does the dependence on $\kappa$ improve? (From $\kappa$ to about $\sqrt\kappa$.)

</details>

---

[← Margin as a distance](../medium/margin-as-a-distance.md) · [Linear Algebra (through ML) index](../../README.md) · [Adding a feature never hurts training error →](adding-a-feature-never-hurts-training-error.md)
