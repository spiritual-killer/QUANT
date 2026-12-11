# Trace and determinant checks

**Linear Algebra (through ML)** › [Eigenvalues & PCA](../README.md) › **Easy** · problem 13 of 50  
Thinking moves: [Linear-algebra structure](../../../thinking-moves.md#move-lina)

<div class="ascent-progress"></div>

## Problem

Find the eigenvalues of $\begin{pmatrix}4&2\\1&3\end{pmatrix}$ using only its trace and determinant.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

$\lambda_1+\lambda_2=7$ and $\lambda_1\lambda_2=10$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Which two numbers fit?

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$5$ and $2$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The eigenvalues are the roots of $\lambda^2-7\lambda+10=0$, which are 5 and 2. For $2\times2$ matrices, trace and determinant pin down the eigenvalues, a quick check on any hand computation.

### The thinking move

Trace = sum and determinant = product of the eigenvalues.

### The trap

Reading the eigenvalues off the diagonal of a non-triangular matrix.

### Variation

Eigenvalues of $A^2-3A$? ($10$ and $-2$)

</details>

---

[← The first principal component](the-first-principal-component.md) · [Linear Algebra (through ML) index](../../README.md) · [How many components? →](../medium/how-many-components.md)
