# The missing number

**Miscellaneous** › [Algorithmic thinking](../README.md) › **Easy** · problem 6 of 20  
Thinking moves: [Invariants & martingales](../../../thinking-moves.md#move-inv)

<div class="ascent-progress"></div>

## Problem

An array contains $n$ distinct numbers from $0..n$ (one is missing). Find the missing number in $O(n)$ time and $O(1)$ extra space.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

What do you know about the complete set?

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

XOR of a value with itself is 0.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Expected sum minus actual sum, $\frac{n(n+1)}2-\sum a_i$, or XOR all indices with all values.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The total of $0..n$ is known, and subtracting the actual sum leaves the missing value. XOR avoids overflow: XOR all of $0..n$ and all of the array, so pairs cancel and the missing number remains. Compare with a known invariant instead of searching.

### The thinking move

Compare with an invariant of the complete set.

### The trap

Sorting ($O(n\log n)$) or using a hash set ($O(n)$ space).

### Variation

Two numbers missing? (Use the sum and the sum of squares, or split by a XOR bit.)

</details>

---

[← Atoms in a grain of sand](../../fermi-estimation/hard/atoms-in-a-grain-of-sand.md) · [Miscellaneous index](../../README.md) · [Finding a duplicate in constant space →](finding-a-duplicate-in-constant-space.md)
