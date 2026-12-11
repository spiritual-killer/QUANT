# Why scale attention by √d?

**ML & DL** › [Architectures: CNNs, sequence models & transformers](../README.md) › **Easy** · problem 83 of 100  
Thinking moves: [Approximation & scale](../../../thinking-moves.md#move-approx)

<div class="ascent-progress"></div>

## Problem

In attention, why divide $q^\top k$ by $\sqrt{d_k}$?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

The variance of a sum of $d_k$ products of independent unit-variance terms.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

What does softmax do with huge logits?

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

For random $q,k$ with unit-variance entries, $\text{Var}(q^\top k)=d_k$. Scaling keeps the logits at unit variance so the softmax doesn't saturate.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Without scaling, logits grow like $\sqrt{d_k}$, the softmax becomes nearly one-hot, and its gradients vanish. Dividing by $\sqrt{d_k}$ keeps training stable as the dimension changes. It's the same variance bookkeeping as initialisation.

### The thinking move

Normalise sums of $d$ random terms by $\sqrt d$.

### The trap

Thinking the scaling is for numerical overflow only.

### Variation

What is the softmax entropy roughly for $n$ keys with iid unit-variance logits? (Close to $\log n$ minus a small constant: soft attention.)

</details>

---

[← Stacking small kernels](stacking-small-kernels.md) · [ML & DL index](../../README.md) · [Quadratic attention cost →](../medium/quadratic-attention-cost.md)
