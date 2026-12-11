# Linear Algebra (through ML)

Linear algebra seen through machine learning: projections and least squares, eigenvectors and PCA, the SVD and low rank, covariance and PSD matrices, and matrix calculus.

**50 problems** · 15 easy · 20 medium · 15 hard

<div class="game-section" data-sec="linear-algebra"></div>

## [Projections & least squares](projections-least-squares/README.md)

| # | Problem | Level | Thinking moves |
|---:|---|---|---|
| 1 | [Project onto the all-ones direction](projections-least-squares/easy/project-onto-the-all-ones-direction.md) | Easy | Linear-algebra structure, Geometry & pictures |
| 2 | [Cosine similarity](projections-least-squares/easy/cosine-similarity.md) | Easy | Geometry & pictures |
| 3 | [Line through the origin](projections-least-squares/easy/line-through-the-origin.md) | Easy | Linear-algebra structure, Calculus & optimality conditions |
| 4 | [The hat matrix](projections-least-squares/medium/the-hat-matrix.md) | Medium | Linear-algebra structure |
| 5 | [Why residuals sum to zero](projections-least-squares/medium/why-residuals-sum-to-zero.md) | Medium | Linear-algebra structure, Geometry & pictures |
| 6 | [Ridge is always solvable](projections-least-squares/medium/ridge-is-always-solvable.md) | Medium | Linear-algebra structure |
| 7 | [Margin as a distance](projections-least-squares/medium/margin-as-a-distance.md) | Medium | Geometry & pictures |
| 8 | [The step size for gradient descent](projections-least-squares/hard/the-step-size-for-gradient-descent.md) | Hard | Linear-algebra structure, Decompose into simpler parts |
| 9 | [Adding a feature never hurts training error](projections-least-squares/hard/adding-a-feature-never-hurts-training-error.md) | Hard | Extremes, bounds & worst case, Geometry & pictures |
| 10 | [Duplicated features under ridge](projections-least-squares/hard/duplicated-features-under-ridge.md) | Hard | Symmetry, Calculus & optimality conditions |

## [Eigenvalues & PCA](eigenvalues-pca/README.md)

| # | Problem | Level | Thinking moves |
|---:|---|---|---|
| 11 | [A symmetric 2×2](eigenvalues-pca/easy/a-symmetric-22.md) | Easy | Linear-algebra structure |
| 12 | [The first principal component](eigenvalues-pca/easy/the-first-principal-component.md) | Easy | Linear-algebra structure |
| 13 | [Trace and determinant checks](eigenvalues-pca/easy/trace-and-determinant-checks.md) | Easy | Linear-algebra structure |
| 14 | [How many components?](eigenvalues-pca/medium/how-many-components.md) | Medium | Linear-algebra structure, Decompose into simpler parts |
| 15 | [Why standardise before PCA?](eigenvalues-pca/medium/why-standardise-before-pca.md) | Medium | Diagnosis & experiment design, Invariants & martingales |
| 16 | [Power iteration speed](eigenvalues-pca/medium/power-iteration-speed.md) | Medium | Linear-algebra structure |
| 17 | [Stationary distribution as an eigenvector](eigenvalues-pca/medium/stationary-distribution-as-an-eigenvector.md) | Medium | Linear-algebra structure |
| 18 | [Rayleigh quotient and PCA](eigenvalues-pca/hard/rayleigh-quotient-and-pca.md) | Hard | Linear-algebra structure, Calculus & optimality conditions |
| 19 | [A rank-one update](eigenvalues-pca/hard/a-rank-one-update.md) | Hard | Linear-algebra structure, Decompose into simpler parts |
| 20 | [Zero eigenvalues of a graph Laplacian](eigenvalues-pca/hard/zero-eigenvalues-of-a-graph-laplacian.md) | Hard | Linear-algebra structure |

## [SVD & low-rank structure](svd-low-rank-structure/README.md)

| # | Problem | Level | Thinking moves |
|---:|---|---|---|
| 21 | [Singular values of a diagonal matrix](svd-low-rank-structure/easy/singular-values-of-a-diagonal-matrix.md) | Easy | Linear-algebra structure |
| 22 | [Storing a low-rank matrix](svd-low-rank-structure/easy/storing-a-low-rank-matrix.md) | Easy | Approximation & scale, Linear-algebra structure |
| 23 | [Frobenius norm from singular values](svd-low-rank-structure/easy/frobenius-norm-from-singular-values.md) | Easy | Linear-algebra structure |
| 24 | [Best rank-one approximation](svd-low-rank-structure/medium/best-rank-one-approximation.md) | Medium | Linear-algebra structure, Extremes, bounds & worst case |
| 25 | [The minimum-norm solution](svd-low-rank-structure/medium/the-minimum-norm-solution.md) | Medium | Linear-algebra structure, Geometry & pictures |
| 26 | [SVD and PCA](svd-low-rank-structure/medium/svd-and-pca.md) | Medium | Linear-algebra structure |
| 27 | [Conditioning in least squares](svd-low-rank-structure/medium/conditioning-in-least-squares.md) | Medium | Linear-algebra structure, Diagnosis & experiment design |
| 28 | [The parameter count of LoRA](svd-low-rank-structure/hard/the-parameter-count-of-lora.md) | Hard | Approximation & scale, Linear-algebra structure |
| 29 | [Degrees of freedom of a low-rank matrix](svd-low-rank-structure/hard/degrees-of-freedom-of-a-low-rank-matrix.md) | Hard | Symmetry, Linear-algebra structure |
| 30 | [Lipschitz bounds for a network](svd-low-rank-structure/hard/lipschitz-bounds-for-a-network.md) | Hard | Extremes, bounds & worst case |

## [Covariance, PSD & quadratic forms](covariance-psd-quadratic-forms/README.md)

| # | Problem | Level | Thinking moves |
|---:|---|---|---|
| 31 | [Is it positive definite?](covariance-psd-quadratic-forms/easy/is-it-positive-definite.md) | Easy | Linear-algebra structure |
| 32 | [Covariance matrices are PSD](covariance-psd-quadratic-forms/easy/covariance-matrices-are-psd.md) | Easy | Linear-algebra structure |
| 33 | [Mahalanobis distance](covariance-psd-quadratic-forms/easy/mahalanobis-distance.md) | Easy | Geometry & pictures, Linear-algebra structure |
| 34 | [Equicorrelation matrices](covariance-psd-quadratic-forms/medium/equicorrelation-matrices.md) | Medium | Linear-algebra structure, Decompose into simpler parts |
| 35 | [Why logistic regression is convex](covariance-psd-quadratic-forms/medium/why-logistic-regression-is-convex.md) | Medium | Calculus & optimality conditions, Linear-algebra structure |
| 36 | [Conditioning a Gaussian](covariance-psd-quadratic-forms/medium/conditioning-a-gaussian.md) | Medium | Decompose into simpler parts, Conditioning & first step |
| 37 | [Sampling correlated normals](covariance-psd-quadratic-forms/medium/sampling-correlated-normals.md) | Medium | Linear-algebra structure |
| 38 | [Is it a kernel?](covariance-psd-quadratic-forms/hard/is-it-a-kernel.md) | Hard | Extremes, bounds & worst case |
| 39 | [Conditional variance via the Schur complement](covariance-psd-quadratic-forms/hard/conditional-variance-via-the-schur-complement.md) | Hard | Conditioning & first step, Linear-algebra structure |
| 40 | [Which matrix to invert?](covariance-psd-quadratic-forms/hard/which-matrix-to-invert.md) | Hard | Linear-algebra structure, Decompose into simpler parts |

## [Matrix calculus for ML](matrix-calculus-for-ml/README.md)

| # | Problem | Level | Thinking moves |
|---:|---|---|---|
| 41 | [Two basic gradients](matrix-calculus-for-ml/easy/two-basic-gradients.md) | Easy | Calculus & optimality conditions |
| 42 | [The least-squares gradient](matrix-calculus-for-ml/easy/the-least-squares-gradient.md) | Easy | Calculus & optimality conditions, Geometry & pictures |
| 43 | [The softmax cross-entropy gradient](matrix-calculus-for-ml/easy/the-softmax-cross-entropy-gradient.md) | Easy | Calculus & optimality conditions |
| 44 | [A linear layer's gradients](matrix-calculus-for-ml/medium/a-linear-layers-gradients.md) | Medium | Calculus & optimality conditions |
| 45 | [The logistic regression gradient](matrix-calculus-for-ml/medium/the-logistic-regression-gradient.md) | Medium | Calculus & optimality conditions |
| 46 | [The Gaussian covariance MLE](matrix-calculus-for-ml/medium/the-gaussian-covariance-mle.md) | Medium | Calculus & optimality conditions |
| 47 | [Ridge in closed form](matrix-calculus-for-ml/medium/ridge-in-closed-form.md) | Medium | Linear-algebra structure, Calculus & optimality conditions |
| 48 | [The softmax Jacobian](matrix-calculus-for-ml/hard/the-softmax-jacobian.md) | Hard | Invariants & martingales, Calculus & optimality conditions |
| 49 | [The trace gradient](matrix-calculus-for-ml/hard/the-trace-gradient.md) | Hard | Calculus & optimality conditions |
| 50 | [Newton's method on a quadratic](matrix-calculus-for-ml/hard/newtons-method-on-a-quadratic.md) | Hard | Calculus & optimality conditions, Linear-algebra structure |

