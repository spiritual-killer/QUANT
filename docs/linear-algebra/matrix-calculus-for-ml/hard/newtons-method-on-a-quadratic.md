# Newton's method on a quadratic

**Linear Algebra (through ML)** › [Matrix calculus for ML](../README.md) › **Hard** · problem 50 of 50  
Thinking moves: [Calculus & optimality conditions](../../../thinking-moves.md#move-calc) · [Linear-algebra structure](../../../thinking-moves.md#move-lina)

<div class="ascent-progress"></div>

## Problem

Show that one Newton step $w\leftarrow w-H^{-1}\nabla f$ exactly minimises any strictly convex quadratic $f(w)=\frac12w^\top Aw-b^\top w$ from any starting point. Why doesn't deep learning use Newton's method?

> Try it on paper first. Open one hint at a time.

<details class="tip" markdown="1">
<summary>Hint 1</summary>

The gradient is $Aw-b$ and the Hessian is $A$.

</details>

<details class="tip" markdown="1">
<summary>Hint 2</summary>

Substitute.

</details>

<details class="note" markdown="1">
<summary>Answer</summary>

$w-A^{-1}(Aw-b)=A^{-1}b$, the exact minimiser. In deep learning the Hessian is huge ($p^2$ entries), expensive to invert, and often indefinite.

</details>

<details class="success" markdown="1">
<summary>Full solution</summary>

### Solution from first principles

The step lands exactly on $A^{-1}b$. Newton rescales each eigendirection by its curvature, removing the condition-number problem. For $10^9$ parameters the Hessian is impossible to store, and near saddle points it has negative eigenvalues that send Newton the wrong way. Practical methods approximate the curvature (Adam's diagonal, K-FAC, L-BFGS).

### The thinking move

Preconditioning = undoing curvature.

### The trap

Assuming Newton always converges, even far from a minimum on non-convex functions.

### Variation

What does a diagonal approximation to the Hessian correspond to? (Per-parameter learning rates, as in Adam.)

</details>

---

[← The trace gradient](the-trace-gradient.md) · [Linear Algebra (through ML) index](../../README.md)
