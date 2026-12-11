# Naive Bayes spam

**ML & DL** › [Probabilistic ML](../README.md) › **Easy** · problem 33 of 100  
Thinking moves: [Bayes & odds](../../../thinking-moves.md#move-bayes)

<div class="ascent-progress"></div>

## Problem

$P(\text{spam})=0.5$. Word A appears in 80% of spam and 10% of ham; word B appears in 50% of spam and 25% of ham. An email contains both words. Under naive Bayes, what is $P(\text{spam})$?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Multiply the likelihood ratios.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$\frac{0.8}{0.1}\cdot\frac{0.5}{0.25}=16$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$16/17\approx0.94$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Prior odds are 1, and the likelihood ratios are 8 and 2, so the posterior odds are 16 and $P=16/17$. Naive Bayes adds log-likelihood ratios, assuming the words are conditionally independent given the class. Correlated words are double-counted, which makes naive Bayes overconfident but often still good at *ranking*.

### The thinking move

Odds × likelihood ratios.

### The trap

Adding probabilities.

### Variation

If words A and B always appear together, what's the correct posterior? (Odds 8: you'd count only one of them.)

</details>

---

[← Gaussian MLE](gaussian-mle.md) · [ML & DL index](../../README.md) · [MAP with a Beta prior →](../medium/map-with-a-beta-prior.md)
