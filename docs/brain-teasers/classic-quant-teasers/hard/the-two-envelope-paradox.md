# The two-envelope paradox

**Brain Teasers** › [Classic quant teasers](../README.md) › **Hard** · problem 29 of 30  
Thinking moves: [Bayes & odds](../../../thinking-moves.md#move-bayes) · [Diagnosis & experiment design](../../../thinking-moves.md#move-diag)

<div class="ascent-progress"></div>

## Problem

One envelope holds $x$ and the other $2x$. You pick one and see \$100. "The other has \$50 or \$200 with equal probability, so its expected value is \$125, so switch." Since this argument works whatever you see, you'd always switch, which is absurd. Where is the error?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

What prior on $x$ would make "50/50 for every amount" true?

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Can a probability distribution be uniform on all powers of 2?

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Assuming the two possibilities are equally likely for *every* observed amount implies a uniform prior over all amounts, which isn't a valid distribution. With any proper prior, the 50/50 claim fails for some amounts, and switching gains nothing on average.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$P(\text{smaller}\mid\text{see }a)$ depends on the prior density at $a/2$ versus $a$. For it to be 1/2 everywhere you'd need an improper flat prior. With a proper prior, at large amounts you're more likely holding the bigger envelope, and by symmetry the overall expected gain from switching is 0. Paradoxes often hide an impossible probability model.

### The thinking move

Check that the implied probability model exists.

### The trap

Accepting "the other envelope is 50/50" uncritically.

### Variation

Is there a strategy that does better than 50% at picking the larger envelope? (Yes: switch iff the amount is below a random threshold drawn from a continuous distribution.)

</details>

---

[← Hats in a line](hats-in-a-line.md) · [Brain Teasers index](../../README.md) · [The truel →](the-truel.md)
