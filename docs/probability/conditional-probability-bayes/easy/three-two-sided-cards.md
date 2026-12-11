# Three two-sided cards

**Probability** › [Conditional probability & Bayes](../README.md) › **Easy** · problem 3 of 100  
Thinking moves: [Bayes & odds](../../../thinking-moves.md#move-bayes) · [Symmetry](../../../thinking-moves.md#move-sym)

<div class="ascent-progress"></div>

## Problem

Three cards: one red on both sides, one blue on both sides, one red on one side and blue on the other. A card is drawn at random and placed on a table; its top face is red. What is the probability that the bottom face is also red?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Count *faces*, not cards.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

There are three red faces you could be looking at. On how many of them is the other side red?

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$2/3$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

All six faces are equally likely to be on top. Three of them are red, and two of those three belong to the red-red card. So the answer is $2/3$. The intuitive "1/2" treats the two possible cards as equally likely. But the red-red card is twice as likely to show red as the mixed card, and Bayes weights the cards by how likely each is to produce what you saw.

### The thinking move

Pick the right equally likely unit (faces, not cards).

### The trap

Saying 1/2 because "it's one of two cards".

### Variation

Add a fourth card that is red on both sides. Now what? (4/5)

</details>

---

[← The rare disease test](the-rare-disease-test.md) · [Probability index](../../README.md) · [Monty Hall with four doors →](../medium/monty-hall-with-four-doors.md)
