# Backprop on a single neuron

**ML & DL** › [Neural-network fundamentals](../README.md) › **Medium** · problem 64 of 100  
Thinking moves: [Calculus & optimality conditions](../../../thinking-moves.md#move-calc)

<div class="ascent-progress"></div>

## Problem

$f=\sigma(wx+b)$ with $x=1$, $w=0$, $b=0$ and loss $L=\frac12(f-1)^2$. Compute $\partial L/\partial w$ and $\partial L/\partial b$.

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

$f=\sigma(0)=0.5$, so $\partial L/\partial f=-0.5$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$\sigma'(0)=0.25$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Both equal $-0.125$.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$\partial L/\partial w=(f-1)\cdot\sigma'(z)\cdot x=-0.5\cdot0.25\cdot1=-0.125$, and the same for $b$ (with $x$ replaced by 1). Backprop is the chain rule applied from the loss backward, reusing each intermediate derivative.

### The thinking move

The chain rule, one local derivative at a time.

### The trap

Forgetting the $\sigma'$ factor.

### Variation

One gradient step with $\eta=1$. New $f$? ($w=b=0.125$, so $f=\sigma(0.25)\approx0.562$.)

</details>

---

[← Dead ReLUs](../easy/dead-relus.md) · [ML & DL index](../../README.md) · [Vanishing gradients with sigmoids →](vanishing-gradients-with-sigmoids.md)
