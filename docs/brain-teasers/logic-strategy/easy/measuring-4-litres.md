# Measuring 4 litres

**Brain Teasers** › [Logic & strategy](../README.md) › **Easy** · problem 1 of 30  
Thinking moves: [Invariants & martingales](../../../thinking-moves.md#move-inv)

<div class="ascent-progress"></div>

## Problem

You have a 3-litre jug, a 5-litre jug and unlimited water. How do you measure exactly 4 litres?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Which amounts can you create as differences of 5 and 3?

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Get 2 litres first.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Fill 5, pour into 3 (leaves 2), empty 3, pour the 2 into 3, fill 5, top up the 3 (uses 1), leaving 4 in the 5.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Every reachable amount is a combination $5a+3b$, and since $\gcd(3,5)=1$ every integer up to 5 is reachable. Get 2 as $5-3$, store it in the small jug, then $5-1=4$. Think of the jugs as integer arithmetic, not pouring.

### The thinking move

Reduce to number theory (the gcd).

### The trap

Pouring at random without tracking states.

### Variation

With jugs of 6 and 9, can you measure 4? (No: only multiples of $\gcd=3$ are reachable.)

</details>

---

[Brain Teasers index](../../README.md) · [Burning ropes →](burning-ropes.md)
