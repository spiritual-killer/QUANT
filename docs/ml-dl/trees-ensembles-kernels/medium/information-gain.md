# Information gain

**ML & DL** › [Trees, ensembles & kernels](../README.md) › **Medium** · problem 44 of 100  
Thinking moves: [Information & search](../../../thinking-moves.md#move-info)

<div class="ascent-progress"></div>

## Problem

A parent node is 50/50 (entropy 1 bit). A split produces two equal-sized children with class ratios 40/10 and 10/40. What is the information gain?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

$H(0.8)=-0.8\log_20.8-0.2\log_20.2$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Both children have the same entropy.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$1-H(0.8)\approx1-0.722=0.278$ bits

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The gain is the parent entropy minus the weighted child entropies: $1-0.722=0.278$. It's the mutual information between the split and the label. Trees greedily choose the split that tells you most about the label.

### The thinking move

Information gain = reduction in uncertainty = mutual information.

### The trap

Forgetting to weight the children by size.

### Variation

What is the gain of a perfect split? (1 bit.)

</details>

---

[← What bagging can't fix](../easy/what-bagging-cant-fix.md) · [ML & DL index](../../README.md) · [What boosting fits →](what-boosting-fits.md)
