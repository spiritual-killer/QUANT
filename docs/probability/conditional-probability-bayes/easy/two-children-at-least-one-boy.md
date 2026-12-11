# Two children, at least one boy

**Probability** › [Conditional probability & Bayes](../README.md) › **Easy** · problem 1 of 100  
Thinking moves: [Complement & inclusion–exclusion](../../../thinking-moves.md#move-comp) · [Conditioning & first step](../../../thinking-moves.md#move-cond)

<div class="ascent-progress"></div>

## Problem

A family has two children. You are told at least one of them is a boy. What is the probability that both are boys? (Assume each child is independently a boy or girl with probability 1/2.)

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

Write out the equally likely sample space for two children.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Conditioning removes outcomes; it does not reweight the survivors.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$1/3$

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The equally likely outcomes are BB, BG, GB, GG. "At least one boy" removes only GG, leaving three equally likely outcomes, of which one is BB. So the answer is $1/3$. From first principles, $P(A\mid B)=P(A\cap B)/P(B)=(1/4)/(3/4)$. The information "at least one" is about the *pair*, not about a specific child, so it doesn't pin down either child.

### The thinking move

Enumerate the sample space, then condition by deleting outcomes.

### The trap

Answering 1/2 by imagining you learned about one *specific* child.

### Variation

If instead you're told the *older* child is a boy, the answer is 1/2. If told "at least one is a boy born on a Tuesday", it is 13/27. Why does an irrelevant-sounding detail move it towards 1/2?

</details>

---

[Probability index](../../README.md) · [The rare disease test →](the-rare-disease-test.md)
