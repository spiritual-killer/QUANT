# Error decomposition by numbers

**ML & DL** › [Generalisation, bias–variance & validation](../README.md) › **Medium** · problem 7 of 100  
Thinking moves: [Decompose into simpler parts](../../../thinking-moves.md#move-dec)

<div class="ascent-progress"></div>

## Problem

For a regression model at a test point, the noise variance is 1.0, the squared bias is 0.5 and the variance is 0.3. What is the expected test MSE, and which parts can you reduce?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

$E[(y-\hat f)^2]=\sigma^2+\text{Bias}^2+\text{Var}$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Noise is in the labels themselves.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$1.8$; you can reduce bias and variance, but not the noise of 1.0.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$1+0.5+0.3=1.8$. The noise is a floor no model can beat (the Bayes error). Bias here is larger than variance, so you'd add capacity before adding regularisation. The decomposition follows from expanding the square, since the cross terms vanish in expectation.

### The thinking move

Know the irreducible floor before optimising.

### The trap

Promising to drive test MSE below the noise level.

### Variation

If an ensemble of 10 independent models halves the variance... what is it? (Ensembling reduces only variance: $1+0.5+0.15=1.65$, and with correlation it's less of a gain.)

</details>

---

[← Reading learning curves](reading-learning-curves.md) · [ML & DL index](../../README.md) · [Double descent →](../hard/double-descent.md)
