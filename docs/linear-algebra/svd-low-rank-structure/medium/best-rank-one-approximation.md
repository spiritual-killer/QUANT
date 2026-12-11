# Best rank-one approximation

**Linear Algebra (through ML)** › [SVD & low-rank structure](../README.md) › **Medium** · problem 24 of 50  
Thinking moves: [Linear-algebra structure](../../../thinking-moves.md#move-lina) · [Extremes, bounds & worst case](../../../thinking-moves.md#move-ext)

<div class="ascent-progress"></div>

## Problem

A matrix has singular values $5,3,1$. What is the error of its best rank-1 approximation in spectral norm and in Frobenius norm?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Eckart–Young: keep the top singular triplets.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

The error is what you drop.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Spectral $3$; Frobenius $\sqrt{10}$.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The best rank-$k$ approximation is the truncated SVD. Its spectral error is $\sigma_{k+1}=3$, and its Frobenius error is $\sqrt{3^2+1^2}=\sqrt{10}$. Truncation is optimal because singular directions are orthogonal: no combination of kept and dropped parts does better.

### The thinking move

Eckart–Young.

### The trap

Thinking rank-1 approximation means keeping the largest entries.

### Variation

What fraction of the Frobenius energy does the rank-1 approximation keep? ($25/35\approx71\%$)

</details>

---

[← Frobenius norm from singular values](../easy/frobenius-norm-from-singular-values.md) · [Linear Algebra (through ML) index](../../README.md) · [The minimum-norm solution →](the-minimum-norm-solution.md)
