# The best constant predictor

**ML & DL** › [Losses, metrics & calibration](../README.md) › **Easy** · problem 23 of 100  
Thinking moves: [Calculus & optimality conditions](../../../thinking-moves.md#move-calc)

<div class="ascent-progress"></div>

## Problem

For the data $\{1,2,3,10\}$, which constant minimises MSE, and which minimises MAE?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Differentiate $\sum(y_i-c)^2$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

For $\sum|y_i-c|$, moving $c$ changes the loss by (#points above − #points below).

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

MSE: the mean, $4$. MAE: any median in $[2,3]$, for example $2.5$.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The mean balances squared pulls. The median balances counts, which is why it ignores how extreme the outlier 10 is. The loss you choose decides which summary statistic your model predicts: MSE gives conditional means and MAE gives conditional medians.

### The thinking move

Every loss has a "Bayes-optimal statistic".

### The trap

Using MSE on heavy-tailed targets and wondering why outliers dominate.

### Variation

Which constant minimises the pinball loss at $\tau=0.75$? (The 75th percentile, here any value in $[3,10]$.)

</details>

---

[← The accuracy paradox](the-accuracy-paradox.md) · [ML & DL index](../../README.md) · [Computing AUC by hand →](../medium/computing-auc-by-hand.md)
