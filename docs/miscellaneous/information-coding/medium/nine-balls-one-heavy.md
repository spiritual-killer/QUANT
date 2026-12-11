# Nine balls, one heavy

**Miscellaneous** › [Information & coding](../README.md) › **Medium** · problem 19 of 20  
Thinking moves: [Information & search](../../../thinking-moves.md#move-info)

<div class="ascent-progress"></div>

## Problem

Nine balls look identical; one is heavier. With a balance scale, what is the minimum number of weighings to find it?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Each weighing has 3 outcomes.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Weigh 3 against 3.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$2$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

3 against 3: if one side is heavy, the heavy ball is among those 3, otherwise among the 3 left out. Then 1 against 1 among the remaining 3 finishes. With 3 outcomes per weighing, $\lceil\log_39\rceil=2$. Using all outcomes, including "balanced", is the whole trick.

### The thinking move

Ternary search: split into three equal groups.

### The trap

Splitting into two halves (4 vs 4), which wastes the balanced outcome.

### Variation

How many balls can you handle with 3 weighings? (27)

</details>

---

[← Twenty questions](../easy/twenty-questions.md) · [Miscellaneous index](../../README.md) · [Entropy versus Huffman for a die →](../hard/entropy-versus-huffman-for-a-die.md)
