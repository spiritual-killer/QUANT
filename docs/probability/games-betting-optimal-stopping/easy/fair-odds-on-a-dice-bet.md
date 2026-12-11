# Fair odds on a dice bet

**Probability** › [Games, betting & optimal stopping](../README.md) › **Easy** · problem 73 of 100  
Thinking moves: [Bijections & clever counting](../../../thinking-moves.md#move-bij)

<div class="ascent-progress"></div>

## Problem

You bet that the sum of two dice is greater than 7. What odds should you be offered for the bet to be fair?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Count outcomes with sum 8 to 12.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

There are $5+4+3+2+1=15$ of them.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$7:5$ against ($21:15$)

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$P(\text{sum}>7)=15/36$, so the odds against are $21:15=7:5$. To be fair, a \$5 stake should win \$7. Odds and probabilities are the same information: $p=\frac{\text{for}}{\text{for}+\text{against}}$.

### The thinking move

Convert probability ↔ odds.

### The trap

Thinking it's even money because 7 is "in the middle".

### Variation

What about "the sum is at least 7"? (Odds 15:21 against, that is, 7:5 in your favour.)

</details>

---

[← Three tries](three-tries.md) · [Probability index](../../README.md) · [Three uniform draws →](../medium/three-uniform-draws.md)
