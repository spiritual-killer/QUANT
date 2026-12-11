# Poisoned wine

**Brain Teasers** › [Logic & strategy](../README.md) › **Medium** · problem 6 of 30  
Thinking moves: [Information & search](../../../thinking-moves.md#move-info)

<div class="ascent-progress"></div>

## Problem

One of 1,000 bottles is poisoned. Testers die exactly 24 hours after drinking poison. You have 24 hours. What is the minimum number of testers needed?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Each tester gives one bit: dead or alive.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$2^{10}=1024\ge1000$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$10$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Number the bottles in binary. Tester $k$ drinks from every bottle whose $k$-th bit is 1. The set of dead testers spells out the poisoned bottle's number. Design measurements so that each outcome pattern identifies a unique hypothesis.

### The thinking move

Information: $\lceil\log_2(\text{hypotheses})\rceil$ bits.

### The trap

One tester per bottle.

### Variation

If you have 48 hours (two rounds), how many testers suffice? (7, since each tester has 3 outcomes, $3^7\ge1000$.)

</details>

---

[← 25 horses](25-horses.md) · [Brain Teasers index](../../README.md) · [Pirate gold →](pirate-gold.md)
