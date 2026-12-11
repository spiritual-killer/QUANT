# Storing a low-rank matrix

**Linear Algebra (through ML)** › [SVD & low-rank structure](../README.md) › **Easy** · problem 22 of 50  
Thinking moves: [Approximation & scale](../../../thinking-moves.md#move-approx) · [Linear-algebra structure](../../../thinking-moves.md#move-lina)

<div class="ascent-progress"></div>

## Problem

An $m\times n$ matrix has rank $k$. How many numbers do you need to store it in factored form, and what is the saving for $m=n=1000$, $k=10$?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Rank $k$ means $A=BC$ with $B$ of size $m\times k$ and $C$ of size $k\times n$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Count the entries.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$k(m+n)$, or $k(m+n+1)$ in SVD form: about 20,000 versus 1,000,000.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$k(m+n)=10\cdot2000=20{,}000$, which is 2% of the full matrix. Low rank is a statement about how many independent "patterns" generate all the entries. This is the basis of compression, recommender systems and LoRA.

### The thinking move

Rank = number of underlying factors.

### The trap

Confusing low rank with sparsity.

### Variation

How many numbers does an outer product $uv^\top$ need? ($m+n$)

</details>

---

[← Singular values of a diagonal matrix](singular-values-of-a-diagonal-matrix.md) · [Linear Algebra (through ML) index](../../README.md) · [Frobenius norm from singular values →](frobenius-norm-from-singular-values.md)
