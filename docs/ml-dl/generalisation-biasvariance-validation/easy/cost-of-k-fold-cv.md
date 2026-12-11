# Cost of k-fold CV

**ML & DL** › [Generalisation, bias–variance & validation](../README.md) › **Easy** · problem 3 of 100  
Thinking moves: [Diagnosis & experiment design](../../../thinking-moves.md#move-diag)

<div class="ascent-progress"></div>

## Problem

You run 5-fold cross-validation on 1,000 samples. How many models are trained, how many samples does each see, and what final model do you deploy?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Each fold is held out once.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

CV estimates the performance of a *procedure*, not of one fitted model.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

5 models, each trained on 800 samples; deploy a model retrained on all 1,000 (with the chosen hyperparameters).

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Each model trains on 4/5 of the data and is evaluated on the remaining 1/5. Averaging the 5 scores estimates the error of "train this procedure on about 800 points". Then refit on everything. Fewer folds give a pessimistic estimate (less training data per fold), and leave-one-out has low bias but higher variance and cost.

### The thinking move

CV evaluates a pipeline, not a model.

### The trap

Deploying one of the fold models, or averaging the 5 models' weights for non-linear models.

### Variation

Why must feature selection happen *inside* each fold? (Otherwise the held-out fold leaks into the selection, and CV becomes optimistic.)

</details>

---

[← Train 20%, validation 21%](train-20-validation-21.md) · [ML & DL index](../../README.md) · [Leakage through normalisation →](../medium/leakage-through-normalisation.md)
