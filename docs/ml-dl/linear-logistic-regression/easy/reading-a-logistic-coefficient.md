# Reading a logistic coefficient

**ML & DL** › [Linear & logistic regression](../README.md) › **Easy** · problem 11 of 100  
Thinking moves: [Calculus & optimality conditions](../../../thinking-moves.md#move-calc)

<div class="ascent-progress"></div>

## Problem

In a logistic regression, the coefficient on "has prior default" is 0.7. Interpret it.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Logistic regression is linear in log-odds.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Exponentiate the coefficient.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Having a prior default multiplies the odds of the outcome by $e^{0.7}\approx2.0$, holding other features fixed.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$\log\frac{p}{1-p}=w^\top x$, so a unit change in a feature adds $w_j$ to the log-odds, which multiplies the odds by $e^{w_j}$. The effect on the *probability* depends on where you start: it's largest near $p=0.5$.

### The thinking move

Work on the scale where the model is linear.

### The trap

Saying "the probability increases by 0.7".

### Variation

At $p=0.1$, what does doubling the odds do to the probability? (About 0.18.)

</details>

---

[← Covariate shift](../../generalisation-biasvariance-validation/hard/covariate-shift.md) · [ML & DL index](../../README.md) · [Why does L1 give zeros? →](why-does-l1-give-zeros.md)
