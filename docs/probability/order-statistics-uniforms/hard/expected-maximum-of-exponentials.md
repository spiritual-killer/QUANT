# Expected maximum of exponentials

**Probability** › [Order statistics & uniforms](../README.md) › **Hard** · problem 49 of 100  
Thinking moves: [Decompose into simpler parts](../../../thinking-moves.md#move-dec)

<div class="ascent-progress"></div>

## Problem

$X_1,\dots,X_n$ are iid $\text{Exp}(1)$. Show that $E[\max X_i]=H_n$.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Look at the times between successive "deaths".

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

When $k$ are still alive, the next death comes after $\text{Exp}(k)$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$H_n=1+\frac12+\dots+\frac1n$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

Order the values. The first death waits for the min of $n$ exponentials, which is $\text{Exp}(n)$ with mean $1/n$. By memorylessness the survivors restart, and the next gap has mean $1/(n-1)$, and so on down to 1. Summing gives $E[\max]=\sum_{k=1}^n 1/k$. Memorylessness lets you chop the max into independent stages.

### The thinking move

Memoryless stage decomposition (the Rényi representation).

### The trap

Answering $n$ or $\ln n$ without seeing why.

### Variation

What is $\text{Var}(\max)$? ($\sum 1/k^2\to\pi^2/6$.)

</details>

---

[← The inspection paradox](the-inspection-paradox.md) · [Probability index](../../README.md) · [Waiting for a bigger value →](waiting-for-a-bigger-value.md)
