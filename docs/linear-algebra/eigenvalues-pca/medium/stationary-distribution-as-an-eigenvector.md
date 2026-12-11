# Stationary distribution as an eigenvector

**Linear Algebra (through ML)** › [Eigenvalues & PCA](../README.md) › **Medium** · problem 17 of 50  
Thinking moves: [Linear-algebra structure](../../../thinking-moves.md#move-lina)

<div class="ascent-progress"></div>

## Problem

A two-state Markov chain has transition matrix $P=\begin{pmatrix}0.9&0.1\\0.5&0.5\end{pmatrix}$ (rows sum to 1). Find the stationary distribution as an eigenvector.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Solve $\pi P=\pi$, a left eigenvector with eigenvalue 1.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$0.1\pi_1=0.5\pi_2$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$\pi=(5/6,1/6)$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The left eigenvector for eigenvalue 1 satisfies the flow balance $0.1\pi_1=0.5\pi_2$, so $\pi=(5/6,1/6)$. The other eigenvalue, $0.4$ (from trace $1.4$), sets how fast the chain forgets its start: distance to stationarity shrinks like $0.4^t$.

### The thinking move

Long-run behaviour = top eigenvector; speed = second eigenvalue.

### The trap

Using a right eigenvector, which is the all-ones vector here.

### Variation

What is $P^{100}$, approximately? (Every row is $\pi$.)

</details>

---

[← Power iteration speed](power-iteration-speed.md) · [Linear Algebra (through ML) index](../../README.md) · [Rayleigh quotient and PCA →](../hard/rayleigh-quotient-and-pca.md)
