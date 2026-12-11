# Soft-thresholding

**ML & DL** › [Linear & logistic regression](../README.md) › **Medium** · problem 14 of 100  
Thinking moves: [Calculus & optimality conditions](../../../thinking-moves.md#move-calc) · [Decompose into simpler parts](../../../thinking-moves.md#move-dec)

<div class="ascent-progress"></div>

## Problem

With an orthonormal design ($X^\top X=I$), the lasso $\frac12\|y-Xw\|^2+\lambda\|w\|_1$ has a closed form. With $z=X^\top y=(3,-0.5,1.2)$ and $\lambda=1$, find $w$.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

The problem decouples coordinate by coordinate.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$w_j=\text{sign}(z_j)\max(|z_j|-\lambda,0)$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$w=(2,0,0.2)$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Each coordinate minimises $\frac12(w-z_j)^2+\lambda|w|$, giving soft-thresholding: shrink by $\lambda$, and set to zero if $|z_j|\le\lambda$. Ridge would instead scale every coordinate by $1/(1+\lambda)$. Lasso subtracts, ridge divides.

### The thinking move

Decouple, then solve the 1-D problem.

### The trap

Thinking lasso shrinks proportionally.

### Variation

What is the hard-thresholding ($L_0$) solution here? (Keep $z_j$ if $|z_j|>\sqrt{2\lambda}$: $(3,0,0)$.)

</details>

---

[← Scaling before ridge](../easy/scaling-before-ridge.md) · [ML & DL index](../../README.md) · [Separable data and logistic regression →](separable-data-and-logistic-regression.md)
