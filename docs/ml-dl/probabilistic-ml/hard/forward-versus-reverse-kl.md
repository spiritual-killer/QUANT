# Forward versus reverse KL

**ML & DL** › [Probabilistic ML](../README.md) › **Hard** · problem 38 of 100  
Thinking moves: [Extremes, bounds & worst case](../../../thinking-moves.md#move-ext) · [Diagnosis & experiment design](../../../thinking-moves.md#move-diag)

<div class="ascent-progress"></div>

## Problem

You approximate a bimodal distribution $p$ with a single Gaussian $q$. How do $\text{KL}(p\|q)$ and $\text{KL}(q\|p)$ behave differently, and which one does variational inference minimise?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Where does each KL blow up?

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$\text{KL}(q\|p)$ is infinite if $q$ puts mass where $p\approx0$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$\text{KL}(p\|q)$ is mass-covering (wide $q$ over both modes). $\text{KL}(q\|p)$ is mode-seeking ($q$ locks onto one mode). VI minimises $\text{KL}(q\|p)$.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$\text{KL}(p\|q)=E_p[\log p/q]$ punishes $q\approx0$ where $p>0$, so $q$ stretches to cover everything. $\text{KL}(q\|p)$ punishes $q>0$ where $p\approx0$, so $q$ hides inside one mode. VI's reverse KL tends to *underestimate* uncertainty, a known pitfall.

### The thinking move

Ask where the integrand explodes.

### The trap

Treating KL as a symmetric distance.

### Variation

Which direction does maximum likelihood minimise? (Forward: $\text{KL}(p_{\text{data}}\|q_\theta)$.)

</details>

---

[← EM responsibilities](../medium/em-responsibilities.md) · [ML & DL index](../../README.md) · [The ELBO identity →](the-elbo-identity.md)
