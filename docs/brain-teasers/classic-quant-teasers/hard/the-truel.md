# The truel

**Brain Teasers** › [Classic quant teasers](../README.md) › **Hard** · problem 30 of 30  
Thinking moves: [Conditioning & first step](../../../thinking-moves.md#move-cond)

<div class="ascent-progress"></div>

## Problem

A, B and C duel in turns A, B, C, A, … Each may shoot at either opponent or into the air. A hits with probability 1/3, B with 2/3, C always hits. What should A do on his first shot?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

What happens if A kills C? If A kills B?

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

If A misses on purpose, whom will B and C target?

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Fire into the air (deliberately miss).

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

If A kills C, B shoots at A next with a 2/3 hit chance, which is bad for A. Killing B lets C kill A for sure. Missing keeps both strong players alive, and they target each other (each is the other's biggest threat). A then gets the first shot in the resulting one-on-one duel. Being the weakest can be an advantage when strong players prioritise each other.

### The thinking move

Think about who threatens whom, not just your own success.

### The trap

Shooting at the strongest opponent.

### Variation

What is A's survival probability with optimal play? (About 0.40.)

</details>

---

[← The two-envelope paradox](the-two-envelope-paradox.md) · [Brain Teasers index](../../README.md)
