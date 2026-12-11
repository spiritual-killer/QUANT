# Aces: "at least one" versus "the ace of spades"

**Probability** › [Conditional probability & Bayes](../README.md) › **Hard** · problem 10 of 100  
Thinking moves: [Bayes & odds](../../../thinking-moves.md#move-bayes) · [Bijections & clever counting](../../../thinking-moves.md#move-bij)

<div class="ascent-progress"></div>

## Problem

Take a four-card deck: A♠, A♥, 2♣, 2♦. You are dealt two cards at random. (a) Given that your hand contains at least one ace, what is $P(\text{both aces})$? (b) Given that your hand contains the ace of spades, what is $P(\text{both aces})$?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

List all $\binom42=6$ hands.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Count the hands consistent with each piece of information.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

(a) $1/5$ (b) $1/3$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The six hands are AA, A♠2♣, A♠2♦, A♥2♣, A♥2♦, 22. (a) "At least one ace" leaves 5 hands, of which 1 is AA, so $1/5$. (b) "Has A♠" leaves 3 hands, of which 1 is AA, so $1/3$. The more *specific* fact rules out more non-AA hands relative to the AA hand: AA contains A♠ for sure, while a one-ace hand contains it only half the time.

### The thinking move

Ask "how likely is this exact report under each hypothesis?", and remember that specific information has a different likelihood.

### The trap

Assuming any information about an ace has the same effect.

### Variation

Connect this to the two-children "born on Tuesday" puzzle.

</details>

---

[← Russian roulette with adjacent bullets](russian-roulette-with-adjacent-bullets.md) · [Probability index](../../README.md) · [Waiting for a six →](../../expectation-indicator-variables/easy/waiting-for-a-six.md)
