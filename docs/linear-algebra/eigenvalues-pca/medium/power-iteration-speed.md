# Power iteration speed

**Linear Algebra (through ML)** › [Eigenvalues & PCA](../README.md) › **Medium** · problem 16 of 50  
Thinking moves: [Linear-algebra structure](../../../thinking-moves.md#move-lina)

<div class="ascent-progress"></div>

## Problem

Power iteration $v\leftarrow Av/\|Av\|$ is run on two symmetric matrices, one with eigenvalues $10,9,1$ and one with $10,1,1$. Which converges faster, and by roughly what factor per step does the error shrink?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Expand the starting vector in the eigenbasis.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Components shrink relative to the top one by $(\lambda_i/\lambda_1)^k$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

The second, with error ratio $1/10$ per step; the first shrinks by only $9/10$.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

After $k$ steps the non-top components are scaled by $(\lambda_2/\lambda_1)^k$. With a ratio of 0.9 that takes about 22 steps per factor of 10, against 1 step with a ratio of 0.1. The spectral gap controls convergence. This same gap governs PageRank and the mixing of Markov chains.

### The thinking move

Spectral gap → convergence rate.

### The trap

Thinking matrix size determines speed.

### Variation

How can a shift $A-\mu I$ speed up the first case? (Shifting by $\mu=5$ gives eigenvalues $5,4,-4$, a ratio of $0.8$: modest. Inverse iteration does much better.)

</details>

---

[← Why standardise before PCA?](why-standardise-before-pca.md) · [Linear Algebra (through ML) index](../../README.md) · [Stationary distribution as an eigenvector →](stationary-distribution-as-an-eigenvector.md)
