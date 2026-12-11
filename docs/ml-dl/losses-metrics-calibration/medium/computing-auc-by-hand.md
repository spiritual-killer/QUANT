# Computing AUC by hand

**ML & DL** › [Losses, metrics & calibration](../README.md) › **Medium** · problem 24 of 100  
Thinking moves: [Bijections & clever counting](../../../thinking-moves.md#move-bij) · [Symmetry](../../../thinking-moves.md#move-sym)

<div class="ascent-progress"></div>

## Problem

Positives have scores $\{0.9, 0.6\}$ and negatives $\{0.7, 0.2\}$. Compute ROC-AUC and interpret it.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Compare every (positive, negative) pair.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

There are 4 pairs.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$3/4$: the probability that a random positive outranks a random negative.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The pairs (0.9,0.7), (0.9,0.2) and (0.6,0.2) are correctly ordered, and (0.6,0.7) is not, so AUC $=3/4$. AUC is a ranking metric (the Mann–Whitney statistic): it ignores calibration and thresholds entirely.

### The thinking move

AUC = pairwise ranking accuracy.

### The trap

Thinking AUC measures accuracy at the 0.5 threshold.

### Variation

If you square all the scores, does AUC change? (No; any monotone transform preserves the ranking.)

</details>

---

[← The best constant predictor](../easy/the-best-constant-predictor.md) · [ML & DL index](../../README.md) · [The price of confidence →](the-price-of-confidence.md)
