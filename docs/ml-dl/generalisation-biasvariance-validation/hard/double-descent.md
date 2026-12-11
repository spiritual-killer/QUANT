# Double descent

**ML & DL** › [Generalisation, bias–variance & validation](../README.md) › **Hard** · problem 8 of 100  
Thinking moves: [Linear-algebra structure](../../../thinking-moves.md#move-lina) · [Diagnosis & experiment design](../../../thinking-moves.md#move-diag)

<div class="ascent-progress"></div>

## Problem

As you increase the number of parameters $p$ in a linear model (random features) with $n$ samples, test error first falls, then spikes near $p=n$, then falls again. Explain the spike and the second descent.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Think about the condition number of $X$ when it's nearly square.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Which interpolating solution does gradient descent pick when $p>n$?

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Near $p=n$ the model barely interpolates, so the smallest singular value of the design is tiny and the weights blow up on noise. For $p\gg n$ the minimum-norm interpolant spreads the fit across many directions, so variance falls again.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

At $p\approx n$ there is exactly one interpolating solution, and fitting noise requires huge coefficients along nearly singular directions, so variance explodes. Past the threshold there are many interpolants, and the minimum-norm one (which gradient descent from zero converges to) has small norm. Extra parameters act as implicit regularisation. Classical "U-shaped" intuition assumes you count parameters; what matters is the norm of the solution.

### The thinking move

Effective complexity = the norm of the chosen solution, not the parameter count.

### The trap

Concluding that more parameters always overfit.

### Variation

How does explicit ridge regularisation change the curve? (An optimally tuned ridge removes the spike.)

</details>

---

[← Error decomposition by numbers](../medium/error-decomposition-by-numbers.md) · [ML & DL index](../../README.md) · [Best of 100 on the test set →](best-of-100-on-the-test-set.md)
