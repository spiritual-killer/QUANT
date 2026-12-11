# Covariate shift

**ML & DL** › [Generalisation, bias–variance & validation](../README.md) › **Hard** · problem 10 of 100  
Thinking moves: [Bayes & odds](../../../thinking-moves.md#move-bayes) · [Diagnosis & experiment design](../../../thinking-moves.md#move-diag)

<div class="ascent-progress"></div>

## Problem

Your model was trained on data where $x\sim p_{\text{train}}$, but at deployment $x\sim p_{\text{test}}$, with the same $p(y\mid x)$. How can you correct the training loss, and what is the main risk?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

$E_{\text{test}}[\ell]=E_{\text{train}}[w(x)\ell]$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

How would you estimate $w$ without densities?

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Weight each training example by $w(x)=p_{\text{test}}(x)/p_{\text{train}}(x)$. The risk is high variance when the weights are extreme (poor overlap).

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Importance weighting makes the training average unbiased for the test risk. Estimate $w$ with a classifier that distinguishes train from test: $w\propto\frac{P(\text{test}\mid x)}{P(\text{train}\mid x)}$. If some test regions have almost no training data, the weights explode and estimates become unreliable. You can't learn about regions you never saw.

### The thinking move

Change of measure.

### The trap

Ignoring support mismatch.

### Variation

What is "label shift" and how does its correction differ? ($p(y)$ changes but $p(x\mid y)$ doesn't; you reweight by class priors.)

</details>

---

[← Best of 100 on the test set](best-of-100-on-the-test-set.md) · [ML & DL index](../../README.md) · [Reading a logistic coefficient →](../../linear-logistic-regression/easy/reading-a-logistic-coefficient.md)
