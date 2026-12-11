# Testing twice

**Probability** › [Conditional probability & Bayes](../README.md) › **Hard** · problem 8 of 100  
Thinking moves: [Bayes & odds](../../../thinking-moves.md#move-bayes)

<div class="ascent-progress"></div>

## Problem

Using the disease test above (1% prevalence, 99% sensitivity, 5% false-positive rate), you test positive twice. Assume the two tests are independent given your true status. What is the probability you are sick?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Work in odds and multiply by the likelihood ratio once per test.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

The likelihood ratio of one positive is $0.99/0.05=19.8$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$\approx 0.80$ (odds $3.96:1$)

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Prior odds are $1:99$. After two positives the odds are $19.8^2/99=392.04/99\approx3.96$, so $P\approx3.96/4.96\approx0.80$. Log-odds add: each test adds $\ln 19.8\approx3$ nats of evidence. This is exactly the update in naive Bayes and logistic regression, where each feature adds its log-likelihood ratio to a running score.

### The thinking move

Log-odds are additive across conditionally independent evidence.

### The trap

Treating the tests as independent when they share a cause, such as the same lab error. Then the second test is worth far less.

### Variation

If the tests were perfectly correlated, what would two positives give you? (Still 1/6.)

</details>

---

[← The cab witness](../medium/the-cab-witness.md) · [Probability index](../../README.md) · [Russian roulette with adjacent bullets →](russian-roulette-with-adjacent-bullets.md)
