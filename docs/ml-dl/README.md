# ML & DL

Machine learning and deep learning reasoning questions with definite answers: generalisation, regression, metrics, probabilistic ML, ensembles and kernels, optimisation, network fundamentals, training, architectures, and experiment design.

**100 problems** · 30 easy · 40 medium · 30 hard

<div class="game-section" data-sec="ml-dl"></div>

## [Generalisation, bias–variance & validation](generalisation-biasvariance-validation/README.md)

| # | Problem | Level | Thinking moves |
|---:|---|---|---|
| 1 | [Train 1%, validation 15%](generalisation-biasvariance-validation/easy/train-1-validation-15.md) | Easy | Diagnosis & experiment design, Decompose into simpler parts |
| 2 | [Train 20%, validation 21%](generalisation-biasvariance-validation/easy/train-20-validation-21.md) | Easy | Diagnosis & experiment design |
| 3 | [Cost of k-fold CV](generalisation-biasvariance-validation/easy/cost-of-k-fold-cv.md) | Easy | Diagnosis & experiment design |
| 4 | [Leakage through normalisation](generalisation-biasvariance-validation/medium/leakage-through-normalisation.md) | Medium | Diagnosis & experiment design |
| 5 | [k in k-nearest neighbours](generalisation-biasvariance-validation/medium/k-in-k-nearest-neighbours.md) | Medium | Extremes, bounds & worst case, Diagnosis & experiment design |
| 6 | [Reading learning curves](generalisation-biasvariance-validation/medium/reading-learning-curves.md) | Medium | Diagnosis & experiment design |
| 7 | [Error decomposition by numbers](generalisation-biasvariance-validation/medium/error-decomposition-by-numbers.md) | Medium | Decompose into simpler parts |
| 8 | [Double descent](generalisation-biasvariance-validation/hard/double-descent.md) | Hard | Linear-algebra structure, Diagnosis & experiment design |
| 9 | [Best of 100 on the test set](generalisation-biasvariance-validation/hard/best-of-100-on-the-test-set.md) | Hard | Extremes, bounds & worst case, Diagnosis & experiment design |
| 10 | [Covariate shift](generalisation-biasvariance-validation/hard/covariate-shift.md) | Hard | Bayes & odds, Diagnosis & experiment design |

## [Linear & logistic regression](linear-logistic-regression/README.md)

| # | Problem | Level | Thinking moves |
|---:|---|---|---|
| 11 | [Reading a logistic coefficient](linear-logistic-regression/easy/reading-a-logistic-coefficient.md) | Easy | Calculus & optimality conditions |
| 12 | [Why does L1 give zeros?](linear-logistic-regression/easy/why-does-l1-give-zeros.md) | Easy | Geometry & pictures, Calculus & optimality conditions |
| 13 | [Scaling before ridge](linear-logistic-regression/easy/scaling-before-ridge.md) | Easy | Invariants & martingales |
| 14 | [Soft-thresholding](linear-logistic-regression/medium/soft-thresholding.md) | Medium | Calculus & optimality conditions, Decompose into simpler parts |
| 15 | [Separable data and logistic regression](linear-logistic-regression/medium/separable-data-and-logistic-regression.md) | Medium | Extremes, bounds & worst case, Diagnosis & experiment design |
| 16 | [Omitted variable bias](linear-logistic-regression/medium/omitted-variable-bias.md) | Medium | Decompose into simpler parts, Diagnosis & experiment design |
| 17 | [Ridge as a Gaussian prior](linear-logistic-regression/medium/ridge-as-a-gaussian-prior.md) | Medium | Bayes & odds |
| 18 | [Lasso versus correlated features](linear-logistic-regression/hard/lasso-versus-correlated-features.md) | Hard | Symmetry, Diagnosis & experiment design |
| 19 | [Leave-one-out for free](linear-logistic-regression/hard/leave-one-out-for-free.md) | Hard | Linear-algebra structure |
| 20 | [Noisy features shrink slopes](linear-logistic-regression/hard/noisy-features-shrink-slopes.md) | Hard | Decompose into simpler parts |

## [Losses, metrics & calibration](losses-metrics-calibration/README.md)

| # | Problem | Level | Thinking moves |
|---:|---|---|---|
| 21 | [Precision, recall, F1](losses-metrics-calibration/easy/precision-recall-f1.md) | Easy | Diagnosis & experiment design |
| 22 | [The accuracy paradox](losses-metrics-calibration/easy/the-accuracy-paradox.md) | Easy | Diagnosis & experiment design |
| 23 | [The best constant predictor](losses-metrics-calibration/easy/the-best-constant-predictor.md) | Easy | Calculus & optimality conditions |
| 24 | [Computing AUC by hand](losses-metrics-calibration/medium/computing-auc-by-hand.md) | Medium | Bijections & clever counting, Symmetry |
| 25 | [The price of confidence](losses-metrics-calibration/medium/the-price-of-confidence.md) | Medium | Extremes, bounds & worst case |
| 26 | [Thresholds from costs](losses-metrics-calibration/medium/thresholds-from-costs.md) | Medium | Calculus & optimality conditions, Bayes & odds |
| 27 | [Is the model calibrated?](losses-metrics-calibration/medium/is-the-model-calibrated.md) | Medium | Diagnosis & experiment design |
| 28 | [Why not MSE for classification?](losses-metrics-calibration/hard/why-not-mse-for-classification.md) | Hard | Calculus & optimality conditions |
| 29 | [The F1-optimal threshold](losses-metrics-calibration/hard/the-f1-optimal-threshold.md) | Hard | Calculus & optimality conditions |
| 30 | [Predicting a quantile](losses-metrics-calibration/hard/predicting-a-quantile.md) | Hard | Calculus & optimality conditions |

## [Probabilistic ML](probabilistic-ml/README.md)

| # | Problem | Level | Thinking moves |
|---:|---|---|---|
| 31 | [Bernoulli MLE](probabilistic-ml/easy/bernoulli-mle.md) | Easy | Calculus & optimality conditions |
| 32 | [Gaussian MLE](probabilistic-ml/easy/gaussian-mle.md) | Easy | Calculus & optimality conditions, Diagnosis & experiment design |
| 33 | [Naive Bayes spam](probabilistic-ml/easy/naive-bayes-spam.md) | Easy | Bayes & odds |
| 34 | [MAP with a Beta prior](probabilistic-ml/medium/map-with-a-beta-prior.md) | Medium | Bayes & odds |
| 35 | [Poisson MLE](probabilistic-ml/medium/poisson-mle.md) | Medium | Calculus & optimality conditions |
| 36 | [Uncertainty away from the data](probabilistic-ml/medium/uncertainty-away-from-the-data.md) | Medium | Bayes & odds, Linear-algebra structure |
| 37 | [EM responsibilities](probabilistic-ml/medium/em-responsibilities.md) | Medium | Bayes & odds |
| 38 | [Forward versus reverse KL](probabilistic-ml/hard/forward-versus-reverse-kl.md) | Hard | Extremes, bounds & worst case, Diagnosis & experiment design |
| 39 | [The ELBO identity](probabilistic-ml/hard/the-elbo-identity.md) | Hard | Decompose into simpler parts, Extremes, bounds & worst case |
| 40 | [Updating a Gaussian mean](probabilistic-ml/hard/updating-a-gaussian-mean.md) | Hard | Bayes & odds |

## [Trees, ensembles & kernels](trees-ensembles-kernels/README.md)

| # | Problem | Level | Thinking moves |
|---:|---|---|---|
| 41 | [Gini impurity](trees-ensembles-kernels/easy/gini-impurity.md) | Easy | Information & search |
| 42 | [Why random forests subsample features](trees-ensembles-kernels/easy/why-random-forests-subsample-features.md) | Easy | Decompose into simpler parts |
| 43 | [What bagging can't fix](trees-ensembles-kernels/easy/what-bagging-cant-fix.md) | Easy | Decompose into simpler parts |
| 44 | [Information gain](trees-ensembles-kernels/medium/information-gain.md) | Medium | Information & search |
| 45 | [What boosting fits](trees-ensembles-kernels/medium/what-boosting-fits.md) | Medium | Calculus & optimality conditions, Decompose into simpler parts |
| 46 | [The curse of dimensionality](trees-ensembles-kernels/medium/the-curse-of-dimensionality.md) | Medium | Geometry & pictures, Approximation & scale |
| 47 | [The polynomial kernel's features](trees-ensembles-kernels/medium/the-polynomial-kernels-features.md) | Medium | Decompose into simpler parts |
| 48 | [The random forest variance floor](trees-ensembles-kernels/hard/the-random-forest-variance-floor.md) | Hard | Decompose into simpler parts |
| 49 | [RBF kernel extremes](trees-ensembles-kernels/hard/rbf-kernel-extremes.md) | Hard | Extremes, bounds & worst case |
| 50 | [Support vectors and leave-one-out](trees-ensembles-kernels/hard/support-vectors-and-leave-one-out.md) | Hard | Extremes, bounds & worst case, Information & search |

## [Optimisation for learning](optimisation-for-learning/README.md)

| # | Problem | Level | Thinking moves |
|---:|---|---|---|
| 51 | [The loss explodes](optimisation-for-learning/easy/the-loss-explodes.md) | Easy | Diagnosis & experiment design, Linear-algebra structure |
| 52 | [Batch size and gradient noise](optimisation-for-learning/easy/batch-size-and-gradient-noise.md) | Easy | Approximation & scale |
| 53 | [What momentum does](optimisation-for-learning/easy/what-momentum-does.md) | Easy | Recursion & DP |
| 54 | [Adam's bias correction](optimisation-for-learning/medium/adams-bias-correction.md) | Medium | Approximation & scale |
| 55 | [Symmetric minima](optimisation-for-learning/medium/symmetric-minima.md) | Medium | Symmetry |
| 56 | [Gradient clipping](optimisation-for-learning/medium/gradient-clipping.md) | Medium | Geometry & pictures |
| 57 | [The linear scaling rule](optimisation-for-learning/medium/the-linear-scaling-rule.md) | Medium | Approximation & scale |
| 58 | [Saddles in high dimensions](optimisation-for-learning/hard/saddles-in-high-dimensions.md) | Hard | Approximation & scale, Extremes, bounds & worst case |
| 59 | [Constant versus decaying learning rates](optimisation-for-learning/hard/constant-versus-decaying-learning-rates.md) | Hard | Approximation & scale |
| 60 | [Weight decay inside Adam](optimisation-for-learning/hard/weight-decay-inside-adam.md) | Hard | Diagnosis & experiment design |

## [Neural-network fundamentals](neural-network-fundamentals/README.md)

| # | Problem | Level | Thinking moves |
|---:|---|---|---|
| 61 | [Counting MLP parameters](neural-network-fundamentals/easy/counting-mlp-parameters.md) | Easy | Decompose into simpler parts |
| 62 | [Why non-linearities?](neural-network-fundamentals/easy/why-non-linearities.md) | Easy | Linear-algebra structure |
| 63 | [Dead ReLUs](neural-network-fundamentals/easy/dead-relus.md) | Easy | Diagnosis & experiment design |
| 64 | [Backprop on a single neuron](neural-network-fundamentals/medium/backprop-on-a-single-neuron.md) | Medium | Calculus & optimality conditions |
| 65 | [Vanishing gradients with sigmoids](neural-network-fundamentals/medium/vanishing-gradients-with-sigmoids.md) | Medium | Extremes, bounds & worst case |
| 66 | [Width versus depth](neural-network-fundamentals/medium/width-versus-depth.md) | Medium | Recursion & DP, Extremes, bounds & worst case |
| 67 | [Softmax temperature](neural-network-fundamentals/medium/softmax-temperature.md) | Medium | Extremes, bounds & worst case |
| 68 | [Why reverse-mode differentiation?](neural-network-fundamentals/hard/why-reverse-mode-differentiation.md) | Hard | Calculus & optimality conditions, Linear-algebra structure |
| 69 | [Symmetric initialisation](neural-network-fundamentals/hard/symmetric-initialisation.md) | Hard | Symmetry, Invariants & martingales |
| 70 | [Counting linear pieces](neural-network-fundamentals/hard/counting-linear-pieces.md) | Hard | Extremes, bounds & worst case, Recursion & DP |

## [Training deep networks](training-deep-networks/README.md)

| # | Problem | Level | Thinking moves |
|---:|---|---|---|
| 71 | [He initialisation](training-deep-networks/easy/he-initialisation.md) | Easy | Approximation & scale |
| 72 | [Dropout at test time](training-deep-networks/easy/dropout-at-test-time.md) | Easy | Linearity & indicators |
| 73 | [Early stopping as regularisation](training-deep-networks/easy/early-stopping-as-regularisation.md) | Easy | Linear-algebra structure |
| 74 | [BatchNorm in eval mode](training-deep-networks/medium/batchnorm-in-eval-mode.md) | Medium | Diagnosis & experiment design |
| 75 | [LayerNorm in transformers](training-deep-networks/medium/layernorm-in-transformers.md) | Medium | Diagnosis & experiment design |
| 76 | [Why residual connections work](training-deep-networks/medium/why-residual-connections-work.md) | Medium | Calculus & optimality conditions, Decompose into simpler parts |
| 77 | [Label smoothing](training-deep-networks/medium/label-smoothing.md) | Medium | Calculus & optimality conditions |
| 78 | [The NaN checklist](training-deep-networks/hard/the-nan-checklist.md) | Hard | Diagnosis & experiment design |
| 79 | [Overfit one batch](training-deep-networks/hard/overfit-one-batch.md) | Hard | Diagnosis & experiment design |
| 80 | [Weight decay with normalisation](training-deep-networks/hard/weight-decay-with-normalisation.md) | Hard | Invariants & martingales |

## [Architectures: CNNs, sequence models & transformers](architectures-cnns-sequence-models-transformers/README.md)

| # | Problem | Level | Thinking moves |
|---:|---|---|---|
| 81 | [Convolution shapes and parameters](architectures-cnns-sequence-models-transformers/easy/convolution-shapes-and-parameters.md) | Easy | Decompose into simpler parts |
| 82 | [Stacking small kernels](architectures-cnns-sequence-models-transformers/easy/stacking-small-kernels.md) | Easy | Decompose into simpler parts |
| 83 | [Why scale attention by √d?](architectures-cnns-sequence-models-transformers/easy/why-scale-attention-by-d.md) | Easy | Approximation & scale |
| 84 | [Quadratic attention cost](architectures-cnns-sequence-models-transformers/medium/quadratic-attention-cost.md) | Medium | Approximation & scale |
| 85 | [Multi-head attention parameters](architectures-cnns-sequence-models-transformers/medium/multi-head-attention-parameters.md) | Medium | Decompose into simpler parts |
| 86 | [The KV cache](architectures-cnns-sequence-models-transformers/medium/the-kv-cache.md) | Medium | Invariants & martingales |
| 87 | [Why LSTMs remember](architectures-cnns-sequence-models-transformers/medium/why-lstms-remember.md) | Medium | Calculus & optimality conditions |
| 88 | [Transformer parameter count](architectures-cnns-sequence-models-transformers/hard/transformer-parameter-count.md) | Hard | Decompose into simpler parts, Approximation & scale |
| 89 | [Why positional encodings?](architectures-cnns-sequence-models-transformers/hard/why-positional-encodings.md) | Hard | Symmetry, Invariants & martingales |
| 90 | [Equivariance versus invariance](architectures-cnns-sequence-models-transformers/hard/equivariance-versus-invariance.md) | Hard | Symmetry, Invariants & martingales |

## [ML thought process & experiment design](ml-thought-process-experiment-design/README.md)

| # | Problem | Level | Thinking moves |
|---:|---|---|---|
| 91 | [Great offline, bad online](ml-thought-process-experiment-design/easy/great-offline-bad-online.md) | Easy | Diagnosis & experiment design |
| 92 | [Start with a baseline](ml-thought-process-experiment-design/easy/start-with-a-baseline.md) | Easy | Diagnosis & experiment design |
| 93 | [Evaluating fraud models](ml-thought-process-experiment-design/easy/evaluating-fraud-models.md) | Easy | Diagnosis & experiment design |
| 94 | [Is the A/B lift real?](ml-thought-process-experiment-design/medium/is-the-ab-lift-real.md) | Medium | Approximation & scale, Diagnosis & experiment design |
| 95 | [Cross-validation for time series](ml-thought-process-experiment-design/medium/cross-validation-for-time-series.md) | Medium | Diagnosis & experiment design |
| 96 | [A suspiciously important feature](ml-thought-process-experiment-design/medium/a-suspiciously-important-feature.md) | Medium | Diagnosis & experiment design |
| 97 | [Planning sample size](ml-thought-process-experiment-design/medium/planning-sample-size.md) | Medium | Approximation & scale |
| 98 | [Simpson's paradox in evaluation](ml-thought-process-experiment-design/hard/simpsons-paradox-in-evaluation.md) | Hard | Diagnosis & experiment design, Conditioning & first step |
| 99 | [Overfitting in backtests](ml-thought-process-experiment-design/hard/overfitting-in-backtests.md) | Hard | Extremes, bounds & worst case, Diagnosis & experiment design |
| 100 | [Is the model really better?](ml-thought-process-experiment-design/hard/is-the-model-really-better.md) | Hard | Diagnosis & experiment design, Approximation & scale |

