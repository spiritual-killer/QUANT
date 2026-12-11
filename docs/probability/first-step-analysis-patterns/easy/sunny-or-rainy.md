# Sunny or rainy

**Probability** › [First-step analysis & patterns](../README.md) › **Easy** · problem 53 of 100  
Thinking moves: [Invariants & martingales](../../../thinking-moves.md#move-inv) · [Linear-algebra structure](../../../thinking-moves.md#move-lina)

<div class="ascent-progress"></div>

## Problem

Weather follows a Markov chain: after a sunny day the next is sunny with probability 0.8; after a rainy day the next is rainy with probability 0.6. What fraction of days are sunny in the long run?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

In steady state, flow from sunny to rainy equals flow back.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$\pi_S\cdot0.2=\pi_R\cdot0.4$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$2/3$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Balancing the flows gives $\pi_S/\pi_R=0.4/0.2=2$, so $\pi_S=2/3$. For a two-state chain the stationary distribution is just a balance of the two leaving rates.

### The thinking move

Balance equations: in steady state, flow in = flow out.

### The trap

Averaging 0.8 and 0.4.

### Variation

What is the expected length of a rainy spell? (2.5 days.)

</details>

---

[← Waiting for HT](waiting-for-ht.md) · [Probability index](../../README.md) · [HH versus TH →](../medium/hh-versus-th.md)
