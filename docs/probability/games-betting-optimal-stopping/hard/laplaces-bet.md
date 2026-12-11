# Laplace's bet

**Probability** › [Games, betting & optimal stopping](../README.md) › **Hard** · problem 80 of 100  
Thinking moves: [Bayes & odds](../../../thinking-moves.md#move-bayes)

<div class="ascent-progress"></div>

## Problem

A coin has an unknown bias $p$, with prior $U(0,1)$. It shows 3 heads in 3 flips. You are offered an even-money \$1 bet on the next flip being heads. What is the probability of heads, and what is your expected profit?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

The posterior is $\text{Beta}(1+3,1+0)$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Laplace's rule of succession: $\frac{k+1}{n+2}$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$P(H)=4/5$; expected profit $\$0.60$.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The posterior is $\text{Beta}(4,1)$, with mean $4/5$, so the expected profit is $0.8-0.2=0.6$. A uniform prior acts like having seen one head and one tail before you start. That is why you don't jump to $P(H)=1$ after three heads.

### The thinking move

Conjugate updating: pseudo-counts.

### The trap

Using the MLE, $p=1$.

### Variation

After 30 heads in 30 flips? (31/32)

</details>

---

[← Paying per reroll](paying-per-reroll.md) · [Probability index](../../README.md) · [Variance of a die →](../../variance-covariance-correlation/easy/variance-of-a-die.md)
