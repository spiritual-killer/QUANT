# Three switches

**Brain Teasers** › [Logic & strategy](../README.md) › **Easy** · problem 3 of 30  
Thinking moves: [Information & search](../../../thinking-moves.md#move-info)

<div class="ascent-progress"></div>

## Problem

Three switches outside a closed room control one bulb inside. You may flip switches as you like, but enter the room only once. How do you identify the switch?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

A bulb has more than one observable property.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Use time and heat.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Turn switch 1 on for a few minutes, turn it off, turn switch 2 on, enter. Lit means 2; dark but warm means 1; dark and cold means 3.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

One visit gives a 2-valued observation (on or off) if you look only at light, which isn't enough for 3 cases. Heat adds a second bit. Look for extra information channels to increase the number of distinguishable outcomes.

### The thinking move

Count outcomes: you need at least as many observable states as hypotheses.

### The trap

Trying to solve it with on/off alone.

### Variation

With 4 switches? (Four states: switch 1 on for a while then off (off, warm); switch 2 on for a while and left on (on, warm); switch 3 flipped on just before entering (on, cold); switch 4 untouched (off, cold).)

</details>

---

[← Burning ropes](burning-ropes.md) · [Brain Teasers index](../../README.md) · [Bridge and torch →](../medium/bridge-and-torch.md)
