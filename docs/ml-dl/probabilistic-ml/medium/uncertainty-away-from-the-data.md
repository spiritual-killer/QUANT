# Uncertainty away from the data

**ML & DL** › [Probabilistic ML](../README.md) › **Medium** · problem 36 of 100  
Thinking moves: [Bayes & odds](../../../thinking-moves.md#move-bayes) · [Linear-algebra structure](../../../thinking-moves.md#move-lina)

<div class="ascent-progress"></div>

## Problem

In Bayesian linear regression, why does the predictive variance grow as you move away from the training inputs? Write the predictive variance.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

The posterior covariance is $(\tau^{-2}I+\sigma^{-2}X^\top X)^{-1}$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Where is $X^\top X$ small?

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$\sigma^2_{\text{pred}}(x)=\sigma^2+x^\top\Sigma_wx$, where $\Sigma_w$ is the posterior covariance; directions poorly covered by the data have large posterior variance.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The data constrains the weights only along directions it spans. Inputs far out (or along rare feature combinations) project onto weakly constrained directions, so the parameter uncertainty is amplified. The noise term $\sigma^2$ is the floor. A model that knows what it doesn't know is valuable for exploration and risk.

### The thinking move

Split predictive uncertainty into aleatoric (noise) and epistemic (parameters).

### The trap

Using point-estimate predictions with the noise variance only.

### Variation

In a Gaussian process with an RBF kernel, what does the predictive variance approach far from the data? (The prior variance plus noise.)

</details>

---

[← Poisson MLE](poisson-mle.md) · [ML & DL index](../../README.md) · [EM responsibilities →](em-responsibilities.md)
