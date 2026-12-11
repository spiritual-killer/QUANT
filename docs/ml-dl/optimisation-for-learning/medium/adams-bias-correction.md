# Adam's bias correction

**ML & DL** › [Optimisation for learning](../README.md) › **Medium** · problem 54 of 100  
Thinking moves: [Approximation & scale](../../../thinking-moves.md#move-approx)

<div class="ascent-progress"></div>

## Problem

Adam keeps $m_t=\beta_1m_{t-1}+(1-\beta_1)g_t$ with $m_0=0$. Why is $m_t$ biased toward zero early on, and what does the correction $\hat m_t=m_t/(1-\beta_1^t)$ give at $t=1$?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Compute $m_1$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$E[m_t]=(1-\beta_1^t)E[g]$ for stationary $g$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Starting from 0 drags the average down; at $t=1$ the correction gives $\hat m_1=g_1$.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$m_1=(1-\beta_1)g_1=0.1g_1$, which is far too small. Dividing by $1-\beta_1^t$ removes the bias. The same applies to the second-moment estimate $v_t$, whose bias would otherwise make early steps *too large* (dividing by a tiny $\sqrt{v}$). That's one reason warmup still helps.

### The thinking move

Debias exponential moving averages that start at zero.

### The trap

Thinking the correction matters for the whole of training. It fades within about $1/(1-\beta)$ steps.

### Variation

How many steps until $\beta_2=0.999$'s correction factor is under 1% away from 1? (About 4,600, since $0.999^t<0.01$.)

</details>

---

[← What momentum does](../easy/what-momentum-does.md) · [ML & DL index](../../README.md) · [Symmetric minima →](symmetric-minima.md)
