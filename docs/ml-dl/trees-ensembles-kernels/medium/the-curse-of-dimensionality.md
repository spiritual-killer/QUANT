# The curse of dimensionality

**ML & DL** › [Trees, ensembles & kernels](../README.md) › **Medium** · problem 46 of 100  
Thinking moves: [Geometry & pictures](../../../thinking-moves.md#move-geo) · [Approximation & scale](../../../thinking-moves.md#move-approx)

<div class="ascent-progress"></div>

## Problem

Data is uniform in a $d$-dimensional unit hypercube. What edge length does a sub-cube need to contain 1% of the data when $d=10$? What does this imply for k-NN?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

The volume of the sub-cube is $\ell^d$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Solve $\ell^{10}=0.01$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$0.01^{1/10}\approx0.63$. "Local" neighbourhoods span most of each feature's range, so k-NN stops being local.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

To capture 1% of the points you must cover 63% of every axis. In high dimensions, distances concentrate, so nearest and farthest neighbours are almost equally far. Methods relying on local averaging need exponentially more data, unless the data lies on a low-dimensional structure.

### The thinking move

Volume scales as $\ell^d$.

### The trap

Assuming 2-D intuition carries over.

### Variation

For $d=100$? ($0.01^{0.01}\approx0.955$)

</details>

---

[← What boosting fits](what-boosting-fits.md) · [ML & DL index](../../README.md) · [The polynomial kernel's features →](the-polynomial-kernels-features.md)
