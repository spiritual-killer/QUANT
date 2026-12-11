# The majority element

**Miscellaneous** › [Algorithmic thinking](../README.md) › **Medium** · problem 8 of 20  
Thinking moves: [Invariants & martingales](../../../thinking-moves.md#move-inv)

<div class="ascent-progress"></div>

## Problem

An array has an element that appears more than $n/2$ times. Find it in $O(n)$ time and $O(1)$ space.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Pair each majority element with a different element and cancel.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Can the majority be fully cancelled?

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Boyer–Moore voting: keep a candidate and a counter; increment on a match, decrement otherwise, and replace the candidate when the counter hits 0.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Each decrement cancels one majority element against one other element. Since the majority is more than half, it survives all cancellations. Think of a voting war of attrition. If a majority isn't guaranteed, verify with a second pass.

### The thinking move

Pairwise cancellation.

### The trap

Using a hash map with $O(n)$ space.

### Variation

Find all elements appearing more than $n/3$ times. (Keep two candidates and two counters.)

</details>

---

[← Finding a duplicate in constant space](../easy/finding-a-duplicate-in-constant-space.md) · [Miscellaneous index](../../README.md) · [The k-th largest element →](the-k-th-largest-element.md)
