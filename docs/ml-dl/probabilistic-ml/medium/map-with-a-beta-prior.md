# MAP with a Beta prior

**ML & DL** › [Probabilistic ML](../README.md) › **Medium** · problem 34 of 100  
Thinking moves: [Bayes & odds](../../../thinking-moves.md#move-bayes)

<div class="ascent-progress"></div>

## Problem

Prior $p\sim\text{Beta}(2,2)$; you see 7 heads in 10 flips. Find the MAP estimate and the posterior mean.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

The posterior is $\text{Beta}(2+7,\,2+3)=\text{Beta}(9,5)$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Mode $\frac{a-1}{a+b-2}$, mean $\frac{a}{a+b}$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

MAP $=8/12=2/3$; posterior mean $=9/14\approx0.643$.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The prior acts like extra pseudo-observations, pulling the estimate toward 0.5. As data grows, the prior's influence fades. MAP is the mode and the posterior mean is the average: they differ for skewed posteriors.

### The thinking move

Conjugate pseudo-counts.

### The trap

Treating MAP as fully Bayesian, which ignores uncertainty.

### Variation

What prior makes MAP equal the MLE? (Uniform, $\text{Beta}(1,1)$.)

</details>

---

[← Naive Bayes spam](../easy/naive-bayes-spam.md) · [ML & DL index](../../README.md) · [Poisson MLE →](poisson-mle.md)
