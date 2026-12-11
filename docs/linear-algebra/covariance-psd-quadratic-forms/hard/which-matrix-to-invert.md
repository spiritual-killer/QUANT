# Which matrix to invert?

**Linear Algebra (through ML)** › [Covariance, PSD & quadratic forms](../README.md) › **Hard** · problem 40 of 50  
Thinking moves: [Linear-algebra structure](../../../thinking-moves.md#move-lina) · [Decompose into simpler parts](../../../thinking-moves.md#move-dec)

<div class="ascent-progress"></div>

## Problem

Ridge regression with $n=100$ samples and $p=100{,}000$ features. Show that $(X^\top X+\lambda I_p)^{-1}X^\top=X^\top(XX^\top+\lambda I_n)^{-1}$, and say why this matters.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Start from $X^\top(XX^\top+\lambda I)=(X^\top X+\lambda I)X^\top$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Multiply on the left and right by the appropriate inverses.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Use the "push-through" identity; invert a $100\times100$ matrix instead of a $10^5\times10^5$ one.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The identity follows by multiplying both sides of $X^\top(XX^\top+\lambda I)=(X^\top X+\lambda I)X^\top$ by the inverses. Computation then depends on $\min(n,p)$. The $n\times n$ matrix $XX^\top$ contains only inner products of samples, and replacing those with a kernel gives kernel ridge regression. This is the kernel trick in disguise.

### The thinking move

Move to whichever dimension is smaller; samples-space = kernel view.

### The trap

Always solving in feature space.

### Variation

What does the prediction for a new point $x$ look like in sample space? ($x^\top X^\top\alpha$ with $\alpha=(XX^\top+\lambda I)^{-1}y$.)

</details>

---

[← Conditional variance via the Schur complement](conditional-variance-via-the-schur-complement.md) · [Linear Algebra (through ML) index](../../README.md) · [Two basic gradients →](../../matrix-calculus-for-ml/easy/two-basic-gradients.md)
