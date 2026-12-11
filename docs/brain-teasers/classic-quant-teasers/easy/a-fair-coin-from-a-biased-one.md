# A fair coin from a biased one

**Brain Teasers** › [Classic quant teasers](../README.md) › **Easy** · problem 23 of 30  
Thinking moves: [Symmetry](../../../thinking-moves.md#move-sym)

<div class="ascent-progress"></div>

## Problem

You have a coin with unknown bias $p\ne0,1$. How can you simulate a fair coin flip?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Which two outcomes have the same probability?

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$P(HT)=P(TH)=p(1-p)$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Flip twice: HT means heads, TH means tails, and on HH or TT repeat. (Von Neumann's trick.)

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

HT and TH are equally likely whatever $p$ is, so discarding HH and TT leaves a fair choice. The expected number of flips is $1/(p(1-p))$. Exploit symmetry between the orderings of independent events.

### The thinking move

Symmetry of exchangeable outcomes.

### The trap

Flipping once and adjusting by an unknown $p$.

### Variation

Expected flips for $p=0.9$? ($1/0.09\approx11.1$)

</details>

---

[← Bat and ball](bat-and-ball.md) · [Brain Teasers index](../../README.md) · [Two eggs, 100 floors →](../medium/two-eggs-100-floors.md)
