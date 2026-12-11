# The ELBO identity

**ML & DL** › [Probabilistic ML](../README.md) › **Hard** · problem 39 of 100  
Thinking moves: [Decompose into simpler parts](../../../thinking-moves.md#move-dec) · [Extremes, bounds & worst case](../../../thinking-moves.md#move-ext)

<div class="ascent-progress"></div>

## Problem

Show that $\log p(x)=\text{ELBO}(q)+\text{KL}(q(z)\|p(z\mid x))$, where $\text{ELBO}=E_q[\log p(x,z)-\log q(z)]$. What does maximising the ELBO over $q$ achieve?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Write $\log p(x)=E_q[\log p(x)]$ and insert $p(x)=p(x,z)/p(z\mid x)$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Add and subtract $\log q(z)$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Since KL ≥ 0, the ELBO lower-bounds $\log p(x)$. Maximising it over $q$ minimises the KL to the true posterior; over model parameters it approximately maximises the likelihood.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$\log p(x)=E_q\left[\log\frac{p(x,z)}{q(z)}\right]+E_q\left[\log\frac{q(z)}{p(z\mid x)}\right]$. The left side doesn't depend on $q$, so raising the ELBO must lower the KL. This identity underlies EM (where the KL is set to 0 exactly in the E-step) and VAEs (amortised $q$).

### The thinking move

Insert and decompose: an add-and-subtract identity.

### The trap

Thinking the ELBO equals the likelihood.

### Variation

In EM, what is $q$ set to in the E-step? (The exact posterior $p(z\mid x,\theta_{\text{old}})$.)

</details>

---

[← Forward versus reverse KL](forward-versus-reverse-kl.md) · [ML & DL index](../../README.md) · [Updating a Gaussian mean →](updating-a-gaussian-mean.md)
