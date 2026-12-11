# The rare disease test

**Probability** › [Conditional probability & Bayes](../README.md) › **Easy** · problem 2 of 100  
Thinking moves: [Bayes & odds](../../../thinking-moves.md#move-bayes)

<div class="ascent-progress"></div>

## Problem

A disease affects 1% of people. A test detects it 99% of the time when present, but also gives a positive result for 5% of healthy people. You test positive. What is the probability you have the disease?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Imagine 10,000 people and count the true and false positives.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Compare the 99 true positives with the false positives from the 9,900 healthy people.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$1/6 \approx 16.7\%$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Of 10,000 people, 100 are sick and 99 of them test positive. Of the 9,900 healthy people, 5% (495) also test positive. So $P(\text{sick}\mid +)=99/(99+495)=99/594=1/6$. From first principles, Bayes' rule is just counting where the positives come from. The base rate is tiny, so even a small false-positive rate produces far more false alarms than true cases.

### The thinking move

Natural frequencies: turn probabilities into counts of a big population.

### The trap

Confusing $P(+\mid\text{sick})=0.99$ with $P(\text{sick}\mid +)$ (the prosecutor's fallacy).

### Variation

What prevalence would make a positive result 50/50? (About 4.8%, where $0.99p = 0.05(1-p)$.)

</details>

---

[← Two children, at least one boy](two-children-at-least-one-boy.md) · [Probability index](../../README.md) · [Three two-sided cards →](three-two-sided-cards.md)
