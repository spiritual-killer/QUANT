# Meeting at the café

**Probability** › [Continuous & geometric probability](../README.md) › **Easy** · problem 31 of 100  
Thinking moves: [Geometry & pictures](../../../thinking-moves.md#move-geo)

<div class="ascent-progress"></div>

## Problem

Two friends each arrive at a café at a uniformly random time between 12:00 and 13:00, independently. Each waits 15 minutes and then leaves. What is the probability they meet?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Plot the two arrival times as a point in the unit square.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

They meet iff $|X-Y|\le1/4$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$7/16$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The failure region is two corner triangles, each with legs $3/4$, with total area $(3/4)^2=9/16$. So $P(\text{meet})=1-9/16=7/16$. For continuous uniform variables, probability is area: draw the region and compute.

### The thinking move

Geometric probability: turn the event into a shape.

### The trap

Answering 1/4 by thinking linearly.

### Variation

How long must each wait for $P(\text{meet})=1/2$? ($1-1/\sqrt2\approx0.29$ hours, about 17.6 minutes.)

</details>

---

[← Capture–recapture](../../discrete-distributions/hard/capturerecapture.md) · [Probability index](../../README.md) · [Points in a quarter disc →](points-in-a-quarter-disc.md)
