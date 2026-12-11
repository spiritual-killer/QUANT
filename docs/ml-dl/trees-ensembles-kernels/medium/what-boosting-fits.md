# What boosting fits

**ML & DL** › [Trees, ensembles & kernels](../README.md) › **Medium** · problem 45 of 100  
Thinking moves: [Calculus & optimality conditions](../../../thinking-moves.md#move-calc) · [Decompose into simpler parts](../../../thinking-moves.md#move-dec)

<div class="ascent-progress"></div>

## Problem

In gradient boosting with squared loss, what target does each new tree fit? With log-loss?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Gradient boosting fits the negative gradient of the loss with respect to the current prediction.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Differentiate $\frac12(y-F)^2$ with respect to $F$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Squared loss: the residuals $y-F(x)$. Log-loss: the pseudo-residuals $y-p(x)$, the negative gradient with respect to the logit.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Each tree is a step of gradient descent in *function space*: it approximates the direction that most reduces the loss at the training points, and the learning rate (shrinkage) takes a small step. That's why boosting reduces bias. It's also why too many rounds without shrinkage overfit.

### The thinking move

Boosting = functional gradient descent.

### The trap

Thinking boosting re-weights points only as in AdaBoost. AdaBoost is the exponential-loss special case.

### Variation

What's the role of the learning rate $\nu=0.1$? (Smaller steps with more trees generalise better: implicit regularisation.)

</details>

---

[← Information gain](information-gain.md) · [ML & DL index](../../README.md) · [The curse of dimensionality →](the-curse-of-dimensionality.md)
