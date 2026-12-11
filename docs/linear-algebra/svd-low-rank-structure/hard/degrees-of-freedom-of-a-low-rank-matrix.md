# Degrees of freedom of a low-rank matrix

**Linear Algebra (through ML)** › [SVD & low-rank structure](../README.md) › **Hard** · problem 29 of 50  
Thinking moves: [Symmetry](../../../thinking-moves.md#move-sym) · [Linear-algebra structure](../../../thinking-moves.md#move-lina)

<div class="ascent-progress"></div>

## Problem

How many free parameters does an $m\times n$ matrix of rank exactly $r$ have? Why is this relevant to matrix completion (e.g. recommender systems)?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Count $m\times r$ plus $r\times n$ factors, then subtract the redundancy.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$BC=(BG)(G^{-1}C)$ for any invertible $r\times r$ matrix $G$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$r(m+n-r)$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The factors have $r(m+n)$ entries, but an $r\times r$ invertible change of basis leaves the product unchanged, removing $r^2$ degrees of freedom. So there are $r(m+n-r)$. With far fewer unknowns than entries, you can hope to recover the whole matrix from a modest random sample of entries: of order $r(m+n)\log$ observations.

### The thinking move

Count parameters, then subtract gauge symmetries.

### The trap

Forgetting the $r^2$ redundancy.

### Variation

For $m=n=1000$ and $r=5$, what fraction of the entries are degrees of freedom? (About 1%.)

</details>

---

[← The parameter count of LoRA](the-parameter-count-of-lora.md) · [Linear Algebra (through ML) index](../../README.md) · [Lipschitz bounds for a network →](lipschitz-bounds-for-a-network.md)
