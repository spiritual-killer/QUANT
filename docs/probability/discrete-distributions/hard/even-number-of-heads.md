# Even number of heads

**Probability** › [Discrete distributions](../README.md) › **Hard** · problem 29 of 100  
Thinking moves: [Invariants & martingales](../../../thinking-moves.md#move-inv)

<div class="ascent-progress"></div>

## Problem

A coin with $P(H)=p$ is flipped $n$ times. Find a closed form for the probability of an even number of heads.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Consider $E[(-1)^{\#H}]$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$(-1)^{\#H}$ is a product of independent $\pm1$ factors.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$\frac{1+(1-2p)^n}{2}$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$P(\text{even})-P(\text{odd})=E[(-1)^{\#H}]=\prod E[(-1)^{X_i}]=(1-2p)^n$. Adding $P(\text{even})+P(\text{odd})=1$ gives the result. The trick is that $(-1)^{\text{count}}$ turns a sum into a product, which factorises over independent flips. It is a mini generating function evaluated at $-1$.

### The thinking move

Use the parity transform $(-1)^X$ to turn a sum into a product.

### The trap

Summing binomial terms by brute force.

### Variation

What is the probability that the number of sixes in $n$ rolls is even? ($(1+(2/3)^n)/2$)

</details>

---

[← Thinned Poisson streams](thinned-poisson-streams.md) · [Probability index](../../README.md) · [Capture–recapture →](capturerecapture.md)
