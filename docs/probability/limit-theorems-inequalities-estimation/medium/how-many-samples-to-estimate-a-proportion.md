# How many samples to estimate a proportion?

**Probability** › [Limit theorems, inequalities & estimation](../README.md) › **Medium** · problem 94 of 100  
Thinking moves: [Approximation & scale](../../../thinking-moves.md#move-approx)

<div class="ascent-progress"></div>

## Problem

You want to estimate a proportion $p$ to within $\pm0.01$ with 95% confidence. How many independent samples do you need in the worst case?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

The worst case is $p=1/2$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$1.96\sqrt{p(1-p)/n}\le0.01$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

About $9{,}604$ (roughly 10,000).

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$n\ge\left(\frac{1.96\cdot0.5}{0.01}\right)^2=9604$. Precision scales as $1/\sqrt n$: halving the error needs four times the data. That is why polls of about 1,000 people give ±3%.

### The thinking move

Invert the standard error formula.

### The trap

Thinking 100 samples give 1% precision.

### Variation

If you know $p\approx0.05$? (About 1,825.)

</details>

---

[← Markov's inequality](../easy/markovs-inequality.md) · [Probability index](../../README.md) · [Sum of a hundred dice →](sum-of-a-hundred-dice.md)
