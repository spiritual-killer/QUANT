# Entropy versus Huffman for a die

**Miscellaneous** › [Information & coding](../README.md) › **Hard** · problem 20 of 20  
Thinking moves: [Information & search](../../../thinking-moves.md#move-info)

<div class="ascent-progress"></div>

## Problem

What is the entropy of a fair six-sided die roll, in bits? What is the expected length of an optimal prefix (Huffman) code for a single roll, and why is it larger?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Build the Huffman tree by repeatedly merging the two least probable nodes.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Six equal leaves give lengths 2, 2, 3, 3, 3, 3.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Entropy $\log_26\approx2.585$ bits; Huffman average $16/6\approx2.667$ bits (code lengths 2, 2, 3, 3, 3, 3). Integer code lengths can't match a non-integer entropy for one symbol.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The entropy is the lower bound on the average code length, and Huffman is optimal among symbol-by-symbol prefix codes, but it's within 1 bit of the entropy, not equal to it, when probabilities aren't powers of 1/2. Coding blocks of rolls together (or using arithmetic coding) approaches 2.585 bits per roll. Entropy is the limit; practical codes approach it by working on blocks.

### The thinking move

Entropy as the lower bound; blocks to approach it.

### The trap

Claiming a single roll can be encoded in 2.585 bits.

### Variation

Code 5 rolls at once as a number in $0..7775$. Bits per roll? ($\lceil\log_27776\rceil/5=13/5=2.6$)

</details>

---

[← Nine balls, one heavy](../medium/nine-balls-one-heavy.md) · [Miscellaneous index](../../README.md)
