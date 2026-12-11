# Why random forests subsample features

**ML & DL** › [Trees, ensembles & kernels](../README.md) › **Easy** · problem 42 of 100  
Thinking moves: [Decompose into simpler parts](../../../thinking-moves.md#move-dec)

<div class="ascent-progress"></div>

## Problem

Bagging trees already reduces variance. Why do random forests also choose a random subset of features at each split?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Variance of an average of $B$ correlated models: $\rho\sigma^2+\frac{1-\rho}B\sigma^2$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

What makes trees correlated?

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

To decorrelate the trees. Averaging correlated trees removes little variance; feature subsampling stops every tree from splitting on the same strong feature.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

With one dominant feature, every bagged tree splits on it first and the trees look alike. Random feature subsets force diversity, which lowers $\rho$ and with it the variance floor $\rho\sigma^2$. Ensembles gain from diversity, not just from number.

### The thinking move

Ensemble variance depends on correlation.

### The trap

Thinking more trees alone keeps reducing error.

### Variation

What happens as the number of features per split, $m$, decreases to 1? (Trees become very diverse but individually weak; bias rises.)

</details>

---

[← Gini impurity](gini-impurity.md) · [ML & DL index](../../README.md) · [What bagging can't fix →](what-bagging-cant-fix.md)
