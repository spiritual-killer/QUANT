# When to hold in Pig

**Probability** › [Games, betting & optimal stopping](../README.md) › **Medium** · problem 76 of 100  
Thinking moves: [Calculus & optimality conditions](../../../thinking-moves.md#move-calc)

<div class="ascent-progress"></div>

## Problem

In the dice game Pig, each roll of 2 to 6 adds to your turn total, but a 1 wipes out the turn total and ends your turn. To maximise the *expected points per turn*, at what turn total should you stop rolling?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Compare the expected gain of one more roll with its expected loss.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Gain: $\frac56\cdot4$. Loss: $\frac16\cdot t$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Stop at 20.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Another roll adds 4 on average with probability $5/6$ and loses the current total $t$ with probability $1/6$. Roll iff $\frac{20}6>\frac t6$, that is, $t<20$. This is a marginal analysis: compare one more step with stopping now, which is optimal here because the problem is "monotone" (once stopping is better, it stays better).

### The thinking move

Marginal (one-step look-ahead) analysis.

### The trap

Holding much earlier out of loss aversion.

### Variation

Is "hold at 20" optimal for *winning* the game? (No. Near the end it depends on the scores.)

</details>

---

[← Secretary with three candidates](secretary-with-three-candidates.md) · [Probability index](../../README.md) · [Kelly betting →](kelly-betting.md)
