# Points in a quarter disc

**Probability** › [Continuous & geometric probability](../README.md) › **Easy** · problem 32 of 100  
Thinking moves: [Geometry & pictures](../../../thinking-moves.md#move-geo) · [Approximation & scale](../../../thinking-moves.md#move-approx)

<div class="ascent-progress"></div>

## Problem

A point is chosen uniformly in the unit square $[0,1]^2$. What is $P(x^2+y^2<1)$, and how could you use this to estimate $\pi$?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

The region is a quarter of the unit disc.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Monte Carlo: the fraction of hits times 4.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$\pi/4$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The quarter disc has area $\pi/4$, so $P=\pi/4$. Throwing $n$ random points and multiplying the hit fraction by 4 estimates $\pi$ with standard error $4\sqrt{p(1-p)/n}\approx1.64/\sqrt n$. This is the simplest Monte Carlo integral: probability equals volume.

### The thinking move

Probability = area; Monte Carlo = sampling an area.

### The trap

Forgetting the $1/\sqrt n$ convergence when asked "how many points?".

### Variation

How many points do you need for $\pi$ to two decimal places with 95% confidence? (About 400,000, since $1.96\cdot1.64/\sqrt n\le0.005$.)

</details>

---

[← Meeting at the café](meeting-at-the-cafe.md) · [Probability index](../../README.md) · [A lightbulb that doesn't age →](a-lightbulb-that-doesnt-age.md)
