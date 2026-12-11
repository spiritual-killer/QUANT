# Precision, recall, F1

**ML & DL** › [Losses, metrics & calibration](../README.md) › **Easy** · problem 21 of 100  
Thinking moves: [Diagnosis & experiment design](../../../thinking-moves.md#move-diag)

<div class="ascent-progress"></div>

## Problem

A classifier has TP = 40, FP = 10, FN = 20. Compute precision, recall and F1.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Precision $=\frac{TP}{TP+FP}$ and recall $=\frac{TP}{TP+FN}$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

F1 is the harmonic mean.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Precision $0.8$, recall $\approx0.667$, F1 $\approx0.727$.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$P=40/50$, $R=40/60$ and $F_1=\frac{2PR}{P+R}=\frac{2\cdot0.8\cdot0.667}{1.467}\approx0.727$. The harmonic mean punishes imbalance: you can't hide a terrible recall behind a perfect precision.

### The thinking move

Know the denominators: precision asks "of my alarms", recall asks "of the real cases".

### The trap

Using TN in precision or recall.

### Variation

What is F1 for a classifier that flags everything, when 5% are positive? ($2\cdot0.05\cdot1/1.05\approx0.095$)

</details>

---

[← Noisy features shrink slopes](../../linear-logistic-regression/hard/noisy-features-shrink-slopes.md) · [ML & DL index](../../README.md) · [The accuracy paradox →](the-accuracy-paradox.md)
