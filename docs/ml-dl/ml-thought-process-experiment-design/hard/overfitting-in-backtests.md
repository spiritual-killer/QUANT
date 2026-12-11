# Overfitting in backtests

**ML & DL** › [ML thought process & experiment design](../README.md) › **Hard** · problem 99 of 100  
Thinking moves: [Extremes, bounds & worst case](../../../thinking-moves.md#move-ext) · [Diagnosis & experiment design](../../../thinking-moves.md#move-diag)

<div class="ascent-progress"></div>

## Problem

A researcher tries 200 trading strategies on one year of data, and the best has an annualised Sharpe ratio of 1.5. The standard error of a one-year Sharpe estimate is about 1. Is this evidence of skill?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

The expected maximum of 200 standard normals is about 2.75.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Account for the number of trials.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

No. Under the null (all true Sharpe = 0), the expected best of 200 is about 2.7, so 1.5 is unremarkable.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

With 200 tries, the luckiest strategy shows a Sharpe of about $2.7\times1$ by chance alone. Deflate for multiple testing (Bonferroni or the deflated Sharpe ratio), require out-of-sample confirmation, and prefer economically motivated hypotheses. Selection turns noise into apparent signal.

### The thinking move

Multiple-comparisons correction for searches.

### The trap

Reporting the best backtest as the expected live performance.

### Variation

How many years of data would a true Sharpe of 0.5 need to be significant at 2 SE? (About 16 years.)

</details>

---

[← Simpson's paradox in evaluation](simpsons-paradox-in-evaluation.md) · [ML & DL index](../../README.md) · [Is the model really better? →](is-the-model-really-better.md)
