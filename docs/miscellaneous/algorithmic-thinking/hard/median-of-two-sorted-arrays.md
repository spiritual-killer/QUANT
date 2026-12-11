# Median of two sorted arrays

**Miscellaneous** › [Algorithmic thinking](../README.md) › **Hard** · problem 12 of 20  
Thinking moves: [Information & search](../../../thinking-moves.md#move-info)

<div class="ascent-progress"></div>

## Problem

Given two sorted arrays of sizes $m$ and $n$, find the median of their union in $O(\log\min(m,n))$.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

A median partitions the merged array into equal halves.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

If you choose $i$ elements from $A$ for the left side, you must take $\text{half}-i$ from $B$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Binary-search the partition point in the smaller array so that the left halves have $\lfloor(m+n+1)/2\rfloor$ elements in total and every left element is at most every right element.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

For a candidate $i$, check $A[i-1]\le B[j]$ and $B[j-1]\le A[i]$. If $A[i-1]$ is too large, move $i$ left, otherwise right. Each step halves the range. Search over the *answer's structure* (the partition), not over values.

### The thinking move

Binary search on a monotone feasibility condition.

### The trap

Merging ($O(m+n)$).

### Variation

The $k$-th smallest of the union in $O(\log k)$? (Discard $k/2$ elements from one array each step.)

</details>

---

[← Sampling from a stream](../medium/sampling-from-a-stream.md) · [Miscellaneous index](../../README.md) · [Counting inversions →](counting-inversions.md)
