# Reading learning curves

**ML & DL** › [Generalisation, bias–variance & validation](../README.md) › **Medium** · problem 6 of 100  
Thinking moves: [Diagnosis & experiment design](../../../thinking-moves.md#move-diag)

<div class="ascent-progress"></div>

## Problem

As you add training data, training error rises and validation error falls, and both converge to about 18% while the target is 5%. What does this tell you?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Where do the curves meet?

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

What would high variance look like? (A persistent gap.)

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

High bias: more data won't help; change the model or features.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Converged curves at a high error mean the model class can't represent the solution. Each extra sample adds little once the curves meet. Learning curves tell you whether to buy data or buy capacity before you spend money on either.

### The thinking move

Diagnose by asymptotes and gaps of the learning curves.

### The trap

Collecting 10× more data.

### Variation

What would you expect if you double the model size? (Training error falls; the validation gap may open up, which tells you to regularise.)

</details>

---

[← k in k-nearest neighbours](k-in-k-nearest-neighbours.md) · [ML & DL index](../../README.md) · [Error decomposition by numbers →](error-decomposition-by-numbers.md)
