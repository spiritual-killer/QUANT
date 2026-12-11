# Dropout at test time

**ML & DL** › [Training deep networks](../README.md) › **Easy** · problem 72 of 100  
Thinking moves: [Linearity & indicators](../../../thinking-moves.md#move-lin)

<div class="ascent-progress"></div>

## Problem

With inverted dropout ($p=0.5$ drop rate), what do you do to activations at training time and at test time?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Keep the expected activation the same in both modes.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$E[\text{mask}\cdot2x]=x$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Training: zero each unit with probability 0.5 and scale the survivors by 2. Test: use all units with no scaling.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Scaling at training time keeps expectations equal, so the test-time network needs no change. Dropout trains an implicit ensemble of thinned networks, and the test-time network approximates their average.

### The thinking move

Match expectations between train and test.

### The trap

Leaving dropout on at test time, unless you want MC-dropout uncertainty.

### Variation

What happens if you forget the $\times2$ scaling during training? (At test time, activations are twice as large as during training.)

</details>

---

[← He initialisation](he-initialisation.md) · [ML & DL index](../../README.md) · [Early stopping as regularisation →](early-stopping-as-regularisation.md)
