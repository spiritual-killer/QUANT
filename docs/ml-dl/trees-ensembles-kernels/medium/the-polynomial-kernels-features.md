# The polynomial kernel's features

**ML & DL** › [Trees, ensembles & kernels](../README.md) › **Medium** · problem 47 of 100  
Thinking moves: [Decompose into simpler parts](../../../thinking-moves.md#move-dec)

<div class="ascent-progress"></div>

## Problem

Show that $k(x,y)=(x^\top y+1)^2$ for $x,y\in\mathbb R^2$ is an inner product of explicit features. How many features?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Expand $(x_1y_1+x_2y_2+1)^2$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Match each term to a product $\phi_i(x)\phi_i(y)$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

6 features: $(1,\sqrt2x_1,\sqrt2x_2,x_1^2,x_2^2,\sqrt2x_1x_2)$.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The expansion has 6 distinct monomials, so $\phi$ lives in 6 dimensions. For degree $q$ in $d$ dimensions there are $\binom{d+q}{q}$ features, but the kernel costs only $O(d)$ to compute. The kernel trick buys rich features without paying for their dimension.

### The thinking move

Expand the kernel to reveal its feature map.

### The trap

Thinking kernels are always "infinite-dimensional magic". The polynomial kernel is finite.

### Variation

How many features for degree 3 in 100 dimensions? ($\binom{103}{3}=176{,}851$)

</details>

---

[← The curse of dimensionality](the-curse-of-dimensionality.md) · [ML & DL index](../../README.md) · [The random forest variance floor →](../hard/the-random-forest-variance-floor.md)
