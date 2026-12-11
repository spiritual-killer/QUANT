# The blue-eyed islanders

**Brain Teasers** › [Logic & strategy](../README.md) › **Hard** · problem 10 of 30  
Thinking moves: [Recursion & DP](../../../thinking-moves.md#move-rec) · [Invariants & martingales](../../../thinking-moves.md#move-inv)

<div class="ascent-progress"></div>

## Problem

On an island, 100 people have blue eyes; nobody knows their own eye colour, and anyone who deduces they have blue eyes leaves that night. A visitor announces publicly: "At least one of you has blue eyes." What happens?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Solve for 1 blue-eyed person, then 2.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Induction on $n$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

All 100 blue-eyed people leave on the 100th night.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

With 1, she sees no blue eyes and leaves on night 1. With 2, each sees one and waits. When the other doesn't leave on night 1, each deduces a second blue-eyed person (themselves) and both leave on night 2. By induction, $n$ leave on night $n$. The announcement adds *common knowledge*: everyone knew the fact, but not that everyone knew that everyone knew it.

### The thinking move

Induction plus common knowledge.

### The trap

Thinking the announcement adds no information.

### Variation

What do the brown-eyed people do? (They stay: on night 101 they know their eyes aren't blue, but not what colour they are.)

</details>

---

[← 100 prisoners and 100 boxes](100-prisoners-and-100-boxes.md) · [Brain Teasers index](../../README.md) · [Trailing zeros of 100! →](../../numbers-digits/easy/trailing-zeros-of-100.md)
