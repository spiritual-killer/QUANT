# How many components?

**Linear Algebra (through ML)** › [Eigenvalues & PCA](../README.md) › **Medium** · problem 14 of 50  
Thinking moves: [Linear-algebra structure](../../../thinking-moves.md#move-lina) · [Decompose into simpler parts](../../../thinking-moves.md#move-dec)

<div class="ascent-progress"></div>

## Problem

A covariance matrix has eigenvalues $5,3,1,1$. How many principal components do you need to explain at least 80% of the variance, and what is the reconstruction error (sum of squared residuals per point) using that many?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Total variance is the trace, 10.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

The error from dropping components is the sum of the dropped eigenvalues.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

2 components; error $=1+1=2$ per point on average.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The top two explain $8/10=80\%$, and the error is $1+1=2$. PCA's reconstruction error is the variance in the directions you discard. That's why the scree plot (eigenvalues sorted) is the right diagnostic.

### The thinking move

Variance accounting with eigenvalues.

### The trap

Counting components by eye from loadings instead of eigenvalues.

### Variation

Would standardising the features first change the answer? (Possibly. PCA isn't scale-invariant.)

</details>

---

[← Trace and determinant checks](../easy/trace-and-determinant-checks.md) · [Linear Algebra (through ML) index](../../README.md) · [Why standardise before PCA? →](why-standardise-before-pca.md)
