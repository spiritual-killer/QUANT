# Best of 100 on the test set

**ML & DL** › [Generalisation, bias–variance & validation](../README.md) › **Hard** · problem 9 of 100  
Thinking moves: [Extremes, bounds & worst case](../../../thinking-moves.md#move-ext) · [Diagnosis & experiment design](../../../thinking-moves.md#move-diag)

<div class="ascent-progress"></div>

## Problem

You evaluate 100 model variants, each with true accuracy 80%, on a fixed test set of 1,000 examples, and report the best. Roughly what accuracy do you expect to report?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

The standard error of one accuracy estimate is $\sqrt{0.8\cdot0.2/1000}\approx1.26\%$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

The expected max of 100 standard normals is about 2.5.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

About $83\%$ (80% plus about $2.5\times$ the 1.26% standard error).

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Each estimate is noisy, and taking the max selects the luckiest: $80\%+2.5\times1.26\%\approx83.2\%$. Correlation between the models' errors reduces the inflation, but the bias is real. Hold out a final, untouched test set, or correct for the number of trials. The same effect inflates backtest Sharpe ratios.

### The thinking move

Selection bias from multiple comparisons: the max of noise is not zero.

### The trap

Reporting the best test score as the expected deployment accuracy.

### Variation

How much would 10,000 test examples reduce the inflation? (By $\sqrt{10}$: to about +1%.)

</details>

---

[← Double descent](double-descent.md) · [ML & DL index](../../README.md) · [Covariate shift →](covariate-shift.md)
