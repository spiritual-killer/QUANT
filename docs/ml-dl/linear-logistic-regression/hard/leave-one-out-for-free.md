# Leave-one-out for free

**ML & DL** › [Linear & logistic regression](../README.md) › **Hard** · problem 19 of 100  
Thinking moves: [Linear-algebra structure](../../../thinking-moves.md#move-lina)

<div class="ascent-progress"></div>

## Problem

For a linear smoother $\hat y=Hy$ (such as OLS or ridge), show that the leave-one-out residual is $\frac{y_i-\hat y_i}{1-h_{ii}}$, and explain what $h_{ii}$ measures.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

$h_{ii}=\partial\hat y_i/\partial y_i$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Use Sherman–Morrison on $X^\top X-x_ix_i^\top$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$e_i^{(-i)}=e_i/(1-h_{ii})$; $h_{ii}$ is the leverage, the influence of $y_i$ on its own fit.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Removing point $i$ is a rank-one downdate, and the algebra collapses to dividing by $1-h_{ii}$. High-leverage points ($h_{ii}$ near 1) fit themselves almost perfectly, so their in-sample residual hides how badly the model would predict them. LOOCV costs one fit, and the formula shows where the optimism comes from.

### The thinking move

Rank-one updates give closed-form cross-validation.

### The trap

Trusting small residuals at high-leverage points.

### Variation

What is the average leverage? ($p/n$, since $\text{tr}H=p$.)

</details>

---

[← Lasso versus correlated features](lasso-versus-correlated-features.md) · [ML & DL index](../../README.md) · [Noisy features shrink slopes →](noisy-features-shrink-slopes.md)
