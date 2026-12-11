# Buffon's needle

**Probability** › [Continuous & geometric probability](../README.md) › **Medium** · problem 36 of 100  
Thinking moves: [Linearity & indicators](../../../thinking-moves.md#move-lin) · [Geometry & pictures](../../../thinking-moves.md#move-geo)

<div class="ascent-progress"></div>

## Problem

A needle of length 1 is dropped at random onto a floor with parallel lines spaced 1 apart. What is the probability it crosses a line?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Parametrise by the distance of the centre to the nearest line and the angle.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Use linearity: the expected number of crossings is proportional to length.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$2/\pi\approx0.637$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The expected number of crossings is linear in needle length, even for bent needles. A circle of diameter 1 always crosses exactly twice and has length $\pi$, so the constant is $2/\pi$ per unit length. A straight needle of length 1 crosses at most once, so $P=E[\text{crossings}]=2/\pi$. Directly: with the centre's distance $d\sim U(0,\tfrac12)$ and angle $\theta\sim U(0,\tfrac\pi2)$, it crosses iff $d\le\tfrac12\sin\theta$, so $P=\frac2\pi\int_0^{\pi/2}\sin\theta\,d\theta=\frac2\pi$.

### The thinking move

Linearity of expectation for geometric objects (Buffon's noodle).

### The trap

Forgetting the angle distribution, or treating crossings as non-linear in length.

### Variation

What if the needle has length 2? (Expected crossings $4/\pi$; the probability of at least one crossing is smaller than that.)

</details>

---

[← Triangle containing the centre](triangle-containing-the-centre.md) · [Probability index](../../README.md) · [Distance to the centre of a disc →](distance-to-the-centre-of-a-disc.md)
