# Margin as a distance

**Linear Algebra (through ML)** › [Projections & least squares](../README.md) › **Medium** · problem 7 of 50  
Thinking moves: [Geometry & pictures](../../../thinking-moves.md#move-geo)

<div class="ascent-progress"></div>

## Problem

Find the distance from the origin to the hyperplane $3x_1+4x_2-5=0$. How does this relate to the SVM margin?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

The distance from $x_0$ is $\frac{|w^\top x_0+b|}{\|w\|}$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$\|w\|=5$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$1$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$|{-5}|/5=1$. The SVM scales $w$ so that the closest points satisfy $|w^\top x+b|=1$, which makes the margin $1/\|w\|$. Maximising the margin is therefore minimising $\|w\|$: a geometric goal becomes a norm penalty.

### The thinking move

Normalise by $\|w\|$ to turn a score into a distance.

### The trap

Forgetting to divide by $\|w\|$.

### Variation

Distance between the parallel planes $w^\top x+b=\pm1$? ($2/\|w\|$)

</details>

---

[← Ridge is always solvable](ridge-is-always-solvable.md) · [Linear Algebra (through ML) index](../../README.md) · [The step size for gradient descent →](../hard/the-step-size-for-gradient-descent.md)
