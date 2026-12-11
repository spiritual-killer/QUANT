# Maximum subarray

**Miscellaneous** › [Algorithmic thinking](../README.md) › **Medium** · problem 10 of 20  
Thinking moves: [Recursion & DP](../../../thinking-moves.md#move-rec)

<div class="ascent-progress"></div>

## Problem

Find the contiguous subarray with the largest sum in $O(n)$.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

What's the best subarray that *ends* at position $i$?

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Either extend the previous best or start fresh.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Kadane: $\text{best\_ending\_here}=\max(a_i,\ \text{best\_ending\_here}+a_i)$, and track the overall max.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The optimal subarray ending at $i$ extends the one ending at $i-1$ only if that one has a positive sum. This is dynamic programming with an $O(1)$ state. Define the subproblem "ending at $i$" to make the recursion local. Applied to daily price changes, it finds the best buy–sell window.

### The thinking move

Pick the right DP state (ends at $i$).

### The trap

Checking all $O(n^2)$ subarrays.

### Variation

Best single buy and sell given prices? (Track the minimum price so far: max of price minus min-so-far.)

</details>

---

[← The k-th largest element](the-k-th-largest-element.md) · [Miscellaneous index](../../README.md) · [Sampling from a stream →](sampling-from-a-stream.md)
