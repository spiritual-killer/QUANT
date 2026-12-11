# Ruin with an edge

**Probability** › [Random walks, ruin & martingales](../README.md) › **Medium** · problem 64 of 100  
Thinking moves: [Invariants & martingales](../../../thinking-moves.md#move-inv)

<div class="ascent-progress"></div>

## Problem

You start with \$2 and bet \$1 repeatedly, winning each bet with probability 0.6. What is the probability you reach \$4 before going broke?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

$(q/p)^{S_t}$ is a martingale.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Here $q/p=2/3$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$9/13$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$P(\text{reach }N)=\frac{1-(q/p)^k}{1-(q/p)^N}=\frac{1-4/9}{1-16/81}=\frac{5/9}{65/81}=\frac9{13}$. The exponential martingale "re-weights" positions so that the biased walk becomes fair, and optional stopping then works as before.

### The thinking move

Find a function of the state that is a martingale.

### The trap

Using $k/N$ from the fair case.

### Variation

With an infinite target, what is $P(\text{ruin})$? ($(q/p)^2=4/9$)

</details>

---

[← Back to zero](../easy/back-to-zero.md) · [Probability index](../../README.md) · [The ballot problem →](the-ballot-problem.md)
