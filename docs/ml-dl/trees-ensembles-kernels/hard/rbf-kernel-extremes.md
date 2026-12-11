# RBF kernel extremes

**ML & DL** › [Trees, ensembles & kernels](../README.md) › **Hard** · problem 49 of 100  
Thinking moves: [Extremes, bounds & worst case](../../../thinking-moves.md#move-ext)

<div class="ascent-progress"></div>

## Problem

For the RBF kernel $e^{-\gamma\|x-y\|^2}$, what does the Gram matrix look like as $\gamma\to\infty$ and as $\gamma\to0$? What happens to an SVM or kernel ridge model in each limit?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Evaluate the kernel for distinct points in each limit.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Think of $\gamma$ as an inverse squared length-scale.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$\gamma\to\infty$: the Gram matrix tends to $I$, and the model memorises (each point influences only itself). $\gamma\to0$: the Gram matrix tends to all ones, and the model becomes nearly constant or linear (underfits).

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Large $\gamma$ means tiny neighbourhoods: every training point is "far" from every other, so predictions away from the data revert to the prior, like 1-NN overfitting. Small $\gamma$ means huge neighbourhoods: everything looks the same. $\gamma$ is a smoothness or complexity knob, chosen by cross-validation, often together with $C$ or $\lambda$.

### The thinking move

Push hyperparameters to their extremes to understand them.

### The trap

Tuning $\gamma$ and the regularisation independently, when they interact.

### Variation

What's a good starting $\gamma$? (The inverse of the median squared pairwise distance.)

</details>

---

[← The random forest variance floor](the-random-forest-variance-floor.md) · [ML & DL index](../../README.md) · [Support vectors and leave-one-out →](support-vectors-and-leave-one-out.md)
