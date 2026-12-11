# Three uniform draws

**Probability** › [Games, betting & optimal stopping](../README.md) › **Medium** · problem 74 of 100  
Thinking moves: [Recursion & DP](../../../thinking-moves.md#move-rec)

<div class="ascent-progress"></div>

## Problem

You may draw up to 3 independent $U(0,1)$ numbers, stopping whenever you like and keeping the last one drawn. What is your expected payoff under optimal play?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

With one draw left, its value is $1/2$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

If the continuation value is $c$, the value of drawing now is $E[\max(U,c)]=\frac{1+c^2}2$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$89/128\approx0.695$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$v_1=\frac12$, $v_2=\frac{1+1/4}2=\frac58$, $v_3=\frac{1+25/64}2=\frac{89}{128}$. Each stage, stop iff the current draw beats the value of continuing. The map $c\mapsto(1+c^2)/2$ creeps toward 1.

### The thinking move

Thresholds from continuation values.

### The trap

Stopping on anything above 1/2 at every stage.

### Variation

How many draws do you need for a value above 0.8? (6 draws: $v_6\approx0.800$.)

</details>

---

[← Fair odds on a dice bet](../easy/fair-odds-on-a-dice-bet.md) · [Probability index](../../README.md) · [Secretary with three candidates →](secretary-with-three-candidates.md)
