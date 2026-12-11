# Golf balls in a school bus

**Miscellaneous** › [Fermi estimation](../README.md) › **Medium** · problem 3 of 20  
Thinking moves: [Approximation & scale](../../../thinking-moves.md#move-approx) · [Geometry & pictures](../../../thinking-moves.md#move-geo)

<div class="ascent-progress"></div>

## Problem

Roughly how many golf balls fit inside a school bus?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Bus interior about $10\times2.5\times2$ m; golf ball diameter about 4.3 cm.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Random packing fills about 64% of the space.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

Of order $5\times10^5$ (anything from $10^5$ to $10^6$ with good reasoning).

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The bus is about 50 m³, or $5\times10^7$ cm³. A ball is about 42 cm³. With 64% packing, $5\times10^7\cdot0.64/42\approx7.6\times10^5$. Subtract seats and you get about $5\times10^5$. Say where the biggest uncertainty is (the volume taken by seats) and how it moves the answer.

### The thinking move

Volume ratio × packing fraction.

### The trap

Ignoring the packing fraction or the seats entirely.

### Variation

Grains of rice in a 1 kg bag? (About 50,000, at roughly 20 mg each.)

</details>

---

[← Heartbeats in a lifetime](../easy/heartbeats-in-a-lifetime.md) · [Miscellaneous index](../../README.md) · [Smartphones sold in India per year →](smartphones-sold-in-india-per-year.md)
