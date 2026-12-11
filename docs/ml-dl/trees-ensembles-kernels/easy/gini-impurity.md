# Gini impurity

**ML & DL** › [Trees, ensembles & kernels](../README.md) › **Easy** · problem 41 of 100  
Thinking moves: [Information & search](../../../thinking-moves.md#move-info)

<div class="ascent-progress"></div>

## Problem

A tree node holds 8 positive and 2 negative examples. What is its Gini impurity, and what is the maximum possible for binary labels?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Gini $=1-\sum_k p_k^2$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$1-(0.64+0.04)$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$0.32$; maximum $0.5$.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Gini is the probability that two random draws from the node disagree. It's 0 for pure nodes and peaks at 0.5 for a 50/50 node. Splits are chosen to reduce the weighted impurity of the children.

### The thinking move

Impurity as "chance of disagreement".

### The trap

Using raw misclassification rate, which is less sensitive to split quality.

### Variation

What is the entropy of the same node? ($H(0.8)\approx0.722$ bits)

</details>

---

[← Updating a Gaussian mean](../../probabilistic-ml/hard/updating-a-gaussian-mean.md) · [ML & DL index](../../README.md) · [Why random forests subsample features →](why-random-forests-subsample-features.md)
