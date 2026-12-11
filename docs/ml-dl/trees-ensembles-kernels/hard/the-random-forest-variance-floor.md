# The random forest variance floor

**ML & DL** › [Trees, ensembles & kernels](../README.md) › **Hard** · problem 48 of 100  
Thinking moves: [Decompose into simpler parts](../../../thinking-moves.md#move-dec)

<div class="ascent-progress"></div>

## Problem

Each tree has prediction variance $\sigma^2$, and any two trees have correlation $\rho$. What is the variance of an average of $B$ trees, and its limit as $B\to\infty$?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

$\text{Var}\left(\frac1B\sum T_b\right)=\frac{1}{B^2}\left(B\sigma^2+B(B-1)\rho\sigma^2\right)$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Simplify.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$\rho\sigma^2+\frac{1-\rho}{B}\sigma^2\to\rho\sigma^2$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Adding trees removes only the independent part. The common part $\rho\sigma^2$ stays. Hyperparameters that lower $\rho$ (feature subsampling, bootstrapping) matter more than a huge $B$. The same formula limits diversification in portfolios.

### The thinking move

Separate shared from idiosyncratic variance.

### The trap

Believing a forest of 10,000 trees has no variance.

### Variation

With $\rho=0.3$, how many trees get within 5% of the floor? (About $B=47$, since $0.7/B\le0.015$.)

</details>

---

[← The polynomial kernel's features](../medium/the-polynomial-kernels-features.md) · [ML & DL index](../../README.md) · [RBF kernel extremes →](rbf-kernel-extremes.md)
