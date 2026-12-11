# Monty Hall with four doors

**Probability** › [Conditional probability & Bayes](../README.md) › **Medium** · problem 4 of 100  
Thinking moves: [Conditioning & first step](../../../thinking-moves.md#move-cond) · [Bayes & odds](../../../thinking-moves.md#move-bayes)

<div class="ascent-progress"></div>

## Problem

There are four doors: one hides a car, three hide goats. You pick a door. The host, who knows where the car is, opens one of the other doors that hides a goat. You then switch to one of the two remaining closed doors, chosen at random. What is your probability of winning? Compare with staying.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Split on whether your first pick was the car.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

If your pick was a goat, where is the car after the host opens a door?

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Switching wins with probability $3/8$; staying wins with probability $1/4$.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Your first pick is the car with probability $1/4$, and then switching always loses. With probability $3/4$ your pick is a goat. The car is then behind one of the other three doors, the host removes one goat, and the car is behind one of the two doors you might switch to, so you find it with probability $1/2$. Switching wins with probability $3/4\cdot1/2=3/8 > 1/4$. The host's action is information: he can never open the car door, so his choice concentrates probability onto the doors he *didn't* open.

### The thinking move

Condition on your initial choice, then trace what the host's constrained action reveals.

### The trap

Thinking that after a door opens, all closed doors are equally likely.

### Variation

With $n$ doors and the host opening $k$ goat doors, switching wins with probability $\frac{n-1}{n(n-k-1)}$.

</details>

---

[← Three two-sided cards](../easy/three-two-sided-cards.md) · [Probability index](../../README.md) · [Five heads from a suspicious coin →](five-heads-from-a-suspicious-coin.md)
