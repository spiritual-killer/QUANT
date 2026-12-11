# The minimum-norm solution

**Linear Algebra (through ML)** › [SVD & low-rank structure](../README.md) › **Medium** · problem 25 of 50  
Thinking moves: [Linear-algebra structure](../../../thinking-moves.md#move-lina) · [Geometry & pictures](../../../thinking-moves.md#move-geo)

<div class="ascent-progress"></div>

## Problem

Solve $x_1+x_2=2$ with the pseudoinverse. Which solution does it pick, and why?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

$A=(1\ 1)$ and $A^+=A^\top(AA^\top)^{-1}$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$AA^\top=2$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$(1,1)$, the minimum-norm solution.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$x=A^\top(AA^\top)^{-1}b=(1,1)^\top\cdot\frac22=(1,1)$. Among infinitely many solutions, the pseudoinverse chooses the one with no component in the null space, which is the shortest one. Gradient descent from zero on an underdetermined least-squares problem converges to the same point: this is *implicit regularisation*.

### The thinking move

The pseudoinverse = row-space solution = minimum norm.

### The trap

Thinking the pseudoinverse picks an arbitrary solution.

### Variation

What does the pseudoinverse give for an overdetermined, inconsistent system? (The least-squares solution.)

</details>

---

[← Best rank-one approximation](best-rank-one-approximation.md) · [Linear Algebra (through ML) index](../../README.md) · [SVD and PCA →](svd-and-pca.md)
