# Softmax temperature

**ML & DL** › [Neural-network fundamentals](../README.md) › **Medium** · problem 67 of 100  
Thinking moves: [Extremes, bounds & worst case](../../../thinking-moves.md#move-ext)

<div class="ascent-progress"></div>

## Problem

What happens to $\text{softmax}(z/T)$ as $T\to0$ and as $T\to\infty$? Where is temperature used in practice?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Divide all the logits by a tiny number. What dominates?

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Divide by a huge number. What happens to the differences?

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$T\to0$: one-hot on the argmax. $T\to\infty$: uniform. Used in sampling from language models, knowledge distillation and calibration.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Low temperature amplifies differences (greedy, deterministic), and high temperature flattens them (diverse, random). Distillation uses $T>1$ to expose the teacher's "dark knowledge" about non-maximal classes. Temperature scaling fixes overconfidence without changing the argmax.

### The thinking move

A scale parameter interpolates between max and uniform.

### The trap

Thinking temperature changes which class is most likely. It never does.

### Variation

Is $\text{softmax}(z/T)$ invariant to adding a constant to $z$? (Yes.)

</details>

---

[← Width versus depth](width-versus-depth.md) · [ML & DL index](../../README.md) · [Why reverse-mode differentiation? →](../hard/why-reverse-mode-differentiation.md)
