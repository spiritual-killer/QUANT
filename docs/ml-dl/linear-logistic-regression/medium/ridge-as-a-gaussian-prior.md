# Ridge as a Gaussian prior

**ML & DL** › [Linear & logistic regression](../README.md) › **Medium** · problem 17 of 100  
Thinking moves: [Bayes & odds](../../../thinking-moves.md#move-bayes)

<div class="ascent-progress"></div>

## Problem

Show that ridge regression is MAP estimation under the prior $w\sim N(0,\tau^2I)$ and noise $N(0,\sigma^2)$. What is $\lambda$?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Take the negative log posterior.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$\frac{1}{2\sigma^2}\|y-Xw\|^2+\frac{1}{2\tau^2}\|w\|^2$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$\lambda=\sigma^2/\tau^2$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Multiplying by $2\sigma^2$ gives the ridge objective with $\lambda=\sigma^2/\tau^2$. A strong prior belief that the weights are small (small $\tau$), or noisy data (large $\sigma$), gives heavier shrinkage. Likewise, the lasso corresponds to a Laplace prior.

### The thinking move

Regularisers ↔ priors; loss ↔ likelihood.

### The trap

Thinking regularisation is an ad hoc hack with no statistical meaning.

### Variation

Which prior yields elastic net? (A product of Gaussian and Laplace factors.)

</details>

---

[← Omitted variable bias](omitted-variable-bias.md) · [ML & DL index](../../README.md) · [Lasso versus correlated features →](../hard/lasso-versus-correlated-features.md)
