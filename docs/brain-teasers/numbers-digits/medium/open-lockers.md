# Open lockers

**Brain Teasers** › [Numbers & digits](../README.md) › **Medium** · problem 17 of 30  
Thinking moves: [Symmetry](../../../thinking-moves.md#move-sym) · [Invariants & martingales](../../../thinking-moves.md#move-inv)

<div class="ascent-progress"></div>

## Problem

100 lockers start closed. Student $k$ toggles every $k$-th locker, for $k=1$ to $100$. Which lockers end up open?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Locker $n$ is toggled once for each divisor of $n$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

When does a number have an odd number of divisors?

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

The perfect squares: 10 lockers (1, 4, 9, …, 100).

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Divisors come in pairs $(d, n/d)$, except when $d=n/d$, which happens only for squares. So squares are toggled an odd number of times and end open. Pairing exposes parity.

### The thinking move

Pair divisors to determine parity.

### The trap

Simulating all 100 passes.

### Variation

Which lockers are toggled exactly twice? (The primes.)

</details>

---

[← Odd handshakes](odd-handshakes.md) · [Brain Teasers index](../../README.md) · [Consecutive products plus one →](../hard/consecutive-products-plus-one.md)
