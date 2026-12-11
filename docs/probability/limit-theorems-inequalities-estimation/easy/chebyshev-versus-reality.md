# Chebyshev versus reality

**Probability** › [Limit theorems, inequalities & estimation](../README.md) › **Easy** · problem 92 of 100  
Thinking moves: [Extremes, bounds & worst case](../../../thinking-moves.md#move-ext)

<div class="ascent-progress"></div>

## Problem

Chebyshev's inequality bounds $P(|X-\mu|\ge3\sigma)$ by what? What is the actual value for a normal distribution?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

$P(|X-\mu|\ge k\sigma)\le1/k^2$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Recall the 68-95-99.7 rule.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Bound $1/9\approx11\%$; normal actual $\approx0.27\%$.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Chebyshev gives $1/9$ for *any* distribution with finite variance. For a normal the true value is 0.27%. Chebyshev is tight only for a nasty three-point distribution. Distribution-free bounds pay for their generality with looseness.

### The thinking move

Know when a bound is worst-case.

### The trap

Using Chebyshev as an estimate rather than a bound.

### Variation

Which distribution makes Chebyshev tight at $k=3$? (Mass $1/18$ at $\pm3$ and $8/9$ at 0, with $\sigma=1$.)

</details>

---

[← Sixty heads](sixty-heads.md) · [Probability index](../../README.md) · [Markov's inequality →](markovs-inequality.md)
