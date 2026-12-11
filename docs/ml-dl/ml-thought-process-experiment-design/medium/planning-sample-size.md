# Planning sample size

**ML & DL** › [ML thought process & experiment design](../README.md) › **Medium** · problem 97 of 100  
Thinking moves: [Approximation & scale](../../../thinking-moves.md#move-approx)

<div class="ascent-progress"></div>

## Problem

You want 80% power to detect a lift from 5.0% to 5.5% conversion at $\alpha=0.05$ (two-sided). Roughly how many users per arm do you need?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

$n\approx\frac{(z_{1-\alpha/2}+z_{1-\beta})^2[p_1(1-p_1)+p_2(1-p_2)]}{\delta^2}$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

$(1.96+0.84)^2\approx7.84$ and $\delta=0.005$.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

About $31{,}000$ per arm.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

$n\approx7.84\cdot(0.0475+0.052)/0.000025\approx31{,}200$. Detectable effects scale like $1/\sqrt n$: halving the detectable lift needs four times the users. Decide this *before* running the test.

### The thinking move

Power analysis.

### The trap

Running a test for a fixed week regardless of the needed sample.

### Variation

With only 10,000 per arm, what is the minimum detectable lift at 80% power? (About 0.86 percentage points.)

</details>

---

[← A suspiciously important feature](a-suspiciously-important-feature.md) · [ML & DL index](../../README.md) · [Simpson's paradox in evaluation →](../hard/simpsons-paradox-in-evaluation.md)
