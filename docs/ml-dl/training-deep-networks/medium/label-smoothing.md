# Label smoothing

**ML & DL** › [Training deep networks](../README.md) › **Medium** · problem 77 of 100  
Thinking moves: [Calculus & optimality conditions](../../../thinking-moves.md#move-calc)

<div class="ascent-progress"></div>

## Problem

With 10 classes and label smoothing $\varepsilon=0.1$, what is the target distribution for a true class, and what does it change about the trained model?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Mix the one-hot target with uniform: $(1-\varepsilon)y+\varepsilon/K$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

With a soft target, is an infinite logit optimal?

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$0.91$ on the true class and $0.01$ on each other class. It discourages extreme logits, which improves calibration and sometimes generalisation.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

With one-hot targets, cross-entropy keeps pushing the true logit toward infinity. With smoothed targets the optimum has finite logit gaps, which limits overconfidence. The cost is that the representation can lose information about which wrong classes are similar, a known drawback for distillation.

### The thinking move

Change the target to change the optimum.

### The trap

Thinking label smoothing only adds noise.

### Variation

At the optimum with smoothing, what is the predicted probability of the true class? (0.91, matching the target.)

</details>

---

[← Why residual connections work](why-residual-connections-work.md) · [ML & DL index](../../README.md) · [The NaN checklist →](../hard/the-nan-checklist.md)
