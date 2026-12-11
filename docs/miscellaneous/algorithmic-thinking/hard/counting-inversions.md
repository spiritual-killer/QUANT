# Counting inversions

**Miscellaneous** › [Algorithmic thinking](../README.md) › **Hard** · problem 13 of 20  
Thinking moves: [Recursion & DP](../../../thinking-moves.md#move-rec) · [Decompose into simpler parts](../../../thinking-moves.md#move-dec)

<div class="ascent-progress"></div>

## Problem

Count the pairs $i<j$ with $a_i>a_j$ in $O(n\log n)$. Why does this matter in practice?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Inversions = left–left + right–right + cross pairs.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Cross pairs can be counted during the merge.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Merge sort: when you take an element from the right half during merging, it forms inversions with all remaining left elements. It measures disagreement between rankings (Kendall's tau).

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Recursively count within each half, and count cross inversions while merging: whenever $R[j]<L[i]$, add $|L|-i$. The total is $O(n\log n)$. Divide and conquer works when the "cross" interactions can be counted cheaply during the combine step. Kendall's tau between two rankings is based on the number of inversions.

### The thinking move

Divide and conquer with an efficient combine step.

### The trap

Counting pairs in $O(n^2)$.

### Variation

How many inversions does a random permutation have on average? ($n(n-1)/4$)

</details>

---

[← Median of two sorted arrays](median-of-two-sorted-arrays.md) · [Miscellaneous index](../../README.md) · [Making a market on a squared die →](../../market-making-betting/easy/making-a-market-on-a-squared-die.md)
