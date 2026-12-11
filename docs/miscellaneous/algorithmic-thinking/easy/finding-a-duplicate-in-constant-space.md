# Finding a duplicate in constant space

**Miscellaneous** › [Algorithmic thinking](../README.md) › **Easy** · problem 7 of 20  
Thinking moves: [Decompose into simpler parts](../../../thinking-moves.md#move-dec)

<div class="ascent-progress"></div>

## Problem

An array of $n+1$ integers has values in $1..n$, so some value repeats. Without modifying the array and using $O(1)$ extra space, find a duplicate.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Index → value defines a function on $\{0,\dots,n\}$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Two indices pointing to the same value create a cycle entrance.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Treat $i\to a[i]$ as a linked list and use Floyd's cycle detection; the cycle entrance is the duplicate.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Starting at index 0, follow $i\mapsto a[i]$. Since a value repeats, two nodes point to the same next node: that's where the tail joins the cycle. Floyd's tortoise and hare finds the meeting point, and restarting one pointer from the start finds the entrance in $O(n)$ time. Reframing an array as a graph unlocks graph algorithms.

### The thinking move

Reinterpret the data structure (array → function graph).

### The trap

Sorting in place, which modifies the array.

### Variation

Why does the second phase (moving both pointers one step at a time) find the entrance? (Distance from start to entrance equals distance from meeting point to entrance, modulo the cycle length.)

</details>

---

[← The missing number](the-missing-number.md) · [Miscellaneous index](../../README.md) · [The majority element →](../medium/the-majority-element.md)
