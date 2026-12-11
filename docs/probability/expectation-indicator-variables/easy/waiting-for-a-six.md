# Waiting for a six

**Probability** › [Expectation & indicator variables](../README.md) › **Easy** · problem 11 of 100  
Thinking moves: [Conditioning & first step](../../../thinking-moves.md#move-cond) · [Recursion & DP](../../../thinking-moves.md#move-rec)

<div class="ascent-progress"></div>

## Problem

You roll a fair die repeatedly. What is the expected number of rolls until the first six?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Condition on the first roll.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$E = 1 + \frac56 E$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$6$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

After one roll, either you're done (probability 1/6) or you're back where you started. So $E=1+\frac56E$, giving $E=6$. In general a geometric wait with success probability $p$ takes $1/p$ trials on average, because the process has no memory and "starting over" is the same problem.

### The thinking move

First-step analysis with a self-similar remainder.

### The trap

Thinking that after 5 non-sixes a six is "due".

### Variation

What is the expected number of rolls until you have seen both a 5 and a 6? (9)

</details>

---

[← Aces: "at least one" versus "the ace of spades"](../../conditional-probability-bayes/hard/aces-at-least-one-versus-the-ace-of-spades.md) · [Probability index](../../README.md) · [Expected maximum of two dice →](expected-maximum-of-two-dice.md)
