# Jensen's inequality

**Probability** › [Limit theorems, inequalities & estimation](../README.md) › **Medium** · problem 96 of 100  
Thinking moves: [Extremes, bounds & worst case](../../../thinking-moves.md#move-ext)

<div class="ascent-progress"></div>

## Problem

$X$ is uniform on $\{1,2,3\}$. Compare $E[1/X]$ with $1/E[X]$, and explain the direction of the inequality.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Is $1/x$ convex on positive numbers?

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Jensen: $E[f(X)]\ge f(E[X])$ for convex $f$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$E[1/X]=11/18\approx0.611>1/2=1/E[X]$.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$E[1/X]=\frac13(1+\frac12+\frac13)=\frac{11}{18}$. Since $1/x$ is convex, Jensen gives $E[1/X]\ge1/E[X]$. Convexity means the chord lies above the curve, so averaging *after* the transformation lands higher. This is why the average speed over a trip isn't the average of the speeds, and why log-returns understate arithmetic returns.

### The thinking move

Convexity ↔ direction of Jensen's gap.

### The trap

Assuming $E[f(X)]=f(E[X])$ for non-linear $f$.

### Variation

Is $E[\sqrt X]$ larger or smaller than $\sqrt{E X}$? (Smaller; $\sqrt x$ is concave.)

</details>

---

[← Sum of a hundred dice](sum-of-a-hundred-dice.md) · [Probability index](../../README.md) · [The German tank problem →](the-german-tank-problem.md)
