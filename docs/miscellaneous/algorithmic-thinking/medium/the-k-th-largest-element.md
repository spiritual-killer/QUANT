# The k-th largest element

**Miscellaneous** › [Algorithmic thinking](../README.md) › **Medium** · problem 9 of 20  
Thinking moves: [Recursion & DP](../../../thinking-moves.md#move-rec)

<div class="ascent-progress"></div>

## Problem

Find the $k$-th largest element of an unsorted array in expected $O(n)$ time.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

After partitioning, you know the pivot's exact rank.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

You only need one side.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Quickselect: partition around a random pivot and recurse only into the side containing rank $k$.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Partitioning costs $O(n)$, and recursing into one side of expected size about $3n/4$ or less gives the geometric sum $n+\frac34n+\dots=O(n)$. A random pivot avoids adversarial worst cases (median-of-medians gives worst-case $O(n)$). Throw away the parts you provably don't need.

### The thinking move

Prune and recurse (decrease and conquer).

### The trap

Sorting fully when only one order statistic is needed.

### Variation

To get the top $k$ in sorted order for streaming data? (Keep a min-heap of size $k$: $O(n\log k)$.)

</details>

---

[← The majority element](the-majority-element.md) · [Miscellaneous index](../../README.md) · [Maximum subarray →](maximum-subarray.md)
