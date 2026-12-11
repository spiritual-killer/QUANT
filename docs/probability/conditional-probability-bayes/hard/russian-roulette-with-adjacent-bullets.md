# Russian roulette with adjacent bullets

**Probability** › [Conditional probability & Bayes](../README.md) › **Hard** · problem 9 of 100  
Thinking moves: [Conditioning & first step](../../../thinking-moves.md#move-cond)

<div class="ascent-progress"></div>

## Problem

A six-chamber revolver holds two bullets in *adjacent* chambers. The cylinder is spun and your opponent pulls the trigger on an empty chamber. Before your turn, you may have the cylinder spun again or not. Which should you choose, and what is your survival probability?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Given the first chamber was empty, which empty chambers could it have been?

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Only one of the four empty chambers is followed immediately by a bullet.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Don't spin: survival $3/4$ versus $2/3$ with a spin.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Label the chambers in a circle as B B E E E E. The fired chamber was one of the four E's, each equally likely. The next chamber is a bullet only when the fired chamber was the last E before the bullets, so not spinning kills you with probability $1/4$. Spinning gives survival $4/6=2/3$. The empty click tells you something about your *position* in the cylinder, and the bullets' arrangement makes that position informative.

### The thinking move

Condition on structure: the observation narrows down where you are.

### The trap

Assuming the past click is irrelevant, as if each pull were a fresh spin.

### Variation

If the bullets were *not* adjacent (e.g. opposite), should you spin? (Then not spinning survives with probability 1/2 against 2/3 for spinning, so spin.)

</details>

---

[← Testing twice](testing-twice.md) · [Probability index](../../README.md) · [Aces: "at least one" versus "the ace of spades" →](aces-at-least-one-versus-the-ace-of-spades.md)
