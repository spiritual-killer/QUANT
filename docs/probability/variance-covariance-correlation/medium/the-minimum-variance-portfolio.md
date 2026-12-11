# The minimum-variance portfolio

**Probability** › [Variance, covariance & correlation](../README.md) › **Medium** · problem 87 of 100  
Thinking moves: [Calculus & optimality conditions](../../../thinking-moves.md#move-calc)

<div class="ascent-progress"></div>

## Problem

Two uncorrelated assets have volatilities 20% and 30%. What weights minimise portfolio variance, and what is the resulting volatility?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Minimise $w^2(0.04)+(1-w)^2(0.09)$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Weights are proportional to $1/\sigma^2$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Weights $9/13$ and $4/13$; volatility $\approx16.6\%$.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$w_1=\frac{0.09}{0.13}=\frac9{13}$, and $\sigma^2=\frac{0.04\cdot0.09}{0.13}$, giving $\sigma\approx0.166$. Inverse-variance weighting beats *both* assets, because independent risks partly cancel. It is the same formula as combining two independent measurements.

### The thinking move

Inverse-variance weighting.

### The trap

Putting everything in the less volatile asset.

### Variation

With correlation 0.5, are the weights still positive? (Yes: $w_1=\frac{0.09-0.03}{0.04+0.09-0.06}=\frac67$.)

</details>

---

[← Averaging correlated noise](averaging-correlated-noise.md) · [Probability index](../../README.md) · [Corr of X and X² →](../hard/corr-of-x-and-x2.md)
