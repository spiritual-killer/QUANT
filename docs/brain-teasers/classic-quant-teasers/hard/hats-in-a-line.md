# Hats in a line

**Brain Teasers** › [Classic quant teasers](../README.md) › **Hard** · problem 28 of 30  
Thinking moves: [Invariants & martingales](../../../thinking-moves.md#move-inv) · [Information & search](../../../thinking-moves.md#move-info)

<div class="ascent-progress"></div>

## Problem

100 prisoners stand in a line, each wearing a black or white hat. Each sees all hats in front of them, but not their own or those behind. Starting from the back, each says one colour (everyone hears). How many can be guaranteed to survive, and how?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

The first speaker can't be helped, but can broadcast one bit.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Use parity.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

99. The last prisoner announces the parity of black hats he sees ("black" = odd); everyone else deduces their own hat from that parity plus the hats they see and hear.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The first speaker encodes the parity of the black hats in front of him. Each later prisoner knows the hats ahead (seen) and behind (heard), so they can compute their own colour from the parity. One bit of shared information, cleverly chosen, saves everyone else.

### The thinking move

Parity / checksum encoding.

### The trap

Pairing prisoners, which saves only about 50%.

### Variation

With $k$ colours? (Use the sum mod $k$, again saving all but one.)

</details>

---

[← Chameleons](../medium/chameleons.md) · [Brain Teasers index](../../README.md) · [The two-envelope paradox →](the-two-envelope-paradox.md)
