# Thinking moves

Every problem is tagged with the transferable ideas it trains. Working through one move across different subjects is the fastest way to make it automatic.

- [Symmetry](#move-sym) (32)
- [Linearity & indicators](#move-lin) (11)
- [Conditioning & first step](#move-cond) (23)
- [Bayes & odds](#move-bayes) (18)
- [Invariants & martingales](#move-inv) (33)
- [Complement & inclusion–exclusion](#move-comp) (11)
- [Bijections & clever counting](#move-bij) (17)
- [Recursion & DP](#move-rec) (22)
- [Geometry & pictures](#move-geo) (25)
- [Extremes, bounds & worst case](#move-ext) (39)
- [Approximation & scale](#move-approx) (32)
- [Linear-algebra structure](#move-lina) (43)
- [Information & search](#move-info) (12)
- [Diagnosis & experiment design](#move-diag) (41)
- [Calculus & optimality conditions](#move-calc) (38)
- [Decompose into simpler parts](#move-dec) (51)

<a id="move-sym"></a>

## Symmetry

Find a transformation (relabelling, swapping, reflecting) that leaves the problem unchanged, and use it to equate quantities you would otherwise compute.

**Probability:** [Three two-sided cards](probability/conditional-probability-bayes/easy/three-two-sided-cards.md) · [Second draw is red](probability/conditional-probability-bayes/medium/second-draw-is-red.md) · [Cards before the first ace](probability/expectation-indicator-variables/medium/cards-before-the-first-ace.md) · [Local maxima](probability/expectation-indicator-variables/hard/local-maxima.md) · [Triangle containing the centre](probability/continuous-geometric-probability/medium/triangle-containing-the-centre.md) · [Max and min of two uniforms](probability/order-statistics-uniforms/easy/max-and-min-of-two-uniforms.md) · [Second smallest of four](probability/order-statistics-uniforms/easy/second-smallest-of-four.md) · [Distance between two random points](probability/order-statistics-uniforms/medium/distance-between-two-random-points.md) · [The expected range](probability/order-statistics-uniforms/medium/the-expected-range.md) · [Expected max of two normals](probability/order-statistics-uniforms/medium/expected-max-of-two-normals.md) · [The inspection paradox](probability/order-statistics-uniforms/hard/the-inspection-paradox.md) · [Waiting for a bigger value](probability/order-statistics-uniforms/hard/waiting-for-a-bigger-value.md) · [Across the cube](probability/first-step-analysis-patterns/medium/across-the-cube.md) · [The ballot problem](probability/random-walks-ruin-martingales/medium/the-ballot-problem.md) · [Pólya's urn](probability/random-walks-ruin-martingales/medium/polyas-urn.md) · [Correlation of min and max](probability/variance-covariance-correlation/hard/correlation-of-min-and-max.md)

**Combinatorics:** [Even-sized subsets](combinatorics/counting-principles-bijections/easy/even-sized-subsets.md) · [Necklaces up to rotation](combinatorics/combinatorial-probability/hard/necklaces-up-to-rotation.md)

**Linear Algebra (through ML):** [Duplicated features under ridge](linear-algebra/projections-least-squares/hard/duplicated-features-under-ridge.md) · [Degrees of freedom of a low-rank matrix](linear-algebra/svd-low-rank-structure/hard/degrees-of-freedom-of-a-low-rank-matrix.md)

**ML & DL:** [Lasso versus correlated features](ml-dl/linear-logistic-regression/hard/lasso-versus-correlated-features.md) · [Computing AUC by hand](ml-dl/losses-metrics-calibration/medium/computing-auc-by-hand.md) · [Symmetric minima](ml-dl/optimisation-for-learning/medium/symmetric-minima.md) · [Symmetric initialisation](ml-dl/neural-network-fundamentals/hard/symmetric-initialisation.md) · [Why positional encodings?](ml-dl/architectures-cnns-sequence-models-transformers/hard/why-positional-encodings.md) · [Equivariance versus invariance](ml-dl/architectures-cnns-sequence-models-transformers/hard/equivariance-versus-invariance.md)

**Brain Teasers:** [100 prisoners and 100 boxes](brain-teasers/logic-strategy/hard/100-prisoners-and-100-boxes.md) · [Gauss's sum](brain-teasers/numbers-digits/easy/gausss-sum.md) · [Open lockers](brain-teasers/numbers-digits/medium/open-lockers.md) · [Consecutive products plus one](brain-teasers/numbers-digits/hard/consecutive-products-plus-one.md) · [Ants on a stick](brain-teasers/numbers-digits/hard/ants-on-a-stick.md) · [A fair coin from a biased one](brain-teasers/classic-quant-teasers/easy/a-fair-coin-from-a-biased-one.md)

<a id="move-lin"></a>

## Linearity & indicators

Write a count as a sum of 0/1 indicators; expectations add even when the pieces are dependent.

**Probability:** [Hat check](probability/expectation-indicator-variables/easy/hat-check.md) · [Distinct faces in six rolls](probability/expectation-indicator-variables/medium/distinct-faces-in-six-rolls.md) · [Runs in coin flips](probability/expectation-indicator-variables/medium/runs-in-coin-flips.md) · [Collecting all six faces](probability/expectation-indicator-variables/medium/collecting-all-six-faces.md) · [Cards before the first ace](probability/expectation-indicator-variables/medium/cards-before-the-first-ace.md) · [Cycles of a random permutation](probability/expectation-indicator-variables/hard/cycles-of-a-random-permutation.md) · [Local maxima](probability/expectation-indicator-variables/hard/local-maxima.md) · [Sum of uniforms exceeding 1](probability/expectation-indicator-variables/hard/sum-of-uniforms-exceeding-1.md) · [Buffon's needle](probability/continuous-geometric-probability/medium/buffons-needle.md) · [Variance of the number of fixed points](probability/variance-covariance-correlation/medium/variance-of-the-number-of-fixed-points.md)

**ML & DL:** [Dropout at test time](ml-dl/training-deep-networks/easy/dropout-at-test-time.md)

<a id="move-cond"></a>

## Conditioning & first step

Condition on the first event (or the right variable) so the rest of the problem becomes a smaller copy of itself.

**Probability:** [Two children, at least one boy](probability/conditional-probability-bayes/easy/two-children-at-least-one-boy.md) · [Monty Hall with four doors](probability/conditional-probability-bayes/medium/monty-hall-with-four-doors.md) · [Russian roulette with adjacent bullets](probability/conditional-probability-bayes/hard/russian-roulette-with-adjacent-bullets.md) · [Waiting for a six](probability/expectation-indicator-variables/easy/waiting-for-a-six.md) · [Memorylessness](probability/discrete-distributions/easy/memorylessness.md) · [Splitting a Poisson total](probability/discrete-distributions/medium/splitting-a-poisson-total.md) · [A lightbulb that doesn't age](probability/continuous-geometric-probability/easy/a-lightbulb-that-doesnt-age.md) · [Breaking the longer piece](probability/continuous-geometric-probability/hard/breaking-the-longer-piece.md) · [Waiting for HH](probability/first-step-analysis-patterns/easy/waiting-for-hh.md) · [Waiting for HT](probability/first-step-analysis-patterns/easy/waiting-for-ht.md) · [HH versus TH](probability/first-step-analysis-patterns/medium/hh-versus-th.md) · [Two sixes in a row](probability/first-step-analysis-patterns/medium/two-sixes-in-a-row.md) · [Across the cube](probability/first-step-analysis-patterns/medium/across-the-cube.md) · [Penney's game](probability/first-step-analysis-patterns/hard/penneys-game.md) · [Will a winning walk ever lose a dollar?](probability/random-walks-ruin-martingales/hard/will-a-winning-walk-ever-lose-a-dollar.md) · [One reroll](probability/games-betting-optimal-stopping/easy/one-reroll.md) · [Three tries](probability/games-betting-optimal-stopping/easy/three-tries.md) · [Secretary with three candidates](probability/games-betting-optimal-stopping/medium/secretary-with-three-candidates.md)

**Linear Algebra (through ML):** [Conditioning a Gaussian](linear-algebra/covariance-psd-quadratic-forms/medium/conditioning-a-gaussian.md) · [Conditional variance via the Schur complement](linear-algebra/covariance-psd-quadratic-forms/hard/conditional-variance-via-the-schur-complement.md)

**ML & DL:** [Simpson's paradox in evaluation](ml-dl/ml-thought-process-experiment-design/hard/simpsons-paradox-in-evaluation.md)

**Brain Teasers:** [Pirate gold](brain-teasers/logic-strategy/medium/pirate-gold.md) · [The truel](brain-teasers/classic-quant-teasers/hard/the-truel.md)

<a id="move-bayes"></a>

## Bayes & odds

Update beliefs by likelihood ratios: posterior odds = prior odds × likelihood ratio. Watch the base rate.

**Probability:** [The rare disease test](probability/conditional-probability-bayes/easy/the-rare-disease-test.md) · [Three two-sided cards](probability/conditional-probability-bayes/easy/three-two-sided-cards.md) · [Monty Hall with four doors](probability/conditional-probability-bayes/medium/monty-hall-with-four-doors.md) · [Five heads from a suspicious coin](probability/conditional-probability-bayes/medium/five-heads-from-a-suspicious-coin.md) · [The cab witness](probability/conditional-probability-bayes/medium/the-cab-witness.md) · [Testing twice](probability/conditional-probability-bayes/hard/testing-twice.md) · [Aces: "at least one" versus "the ace of spades"](probability/conditional-probability-bayes/hard/aces-at-least-one-versus-the-ace-of-spades.md) · [Laplace's bet](probability/games-betting-optimal-stopping/hard/laplaces-bet.md)

**ML & DL:** [Covariate shift](ml-dl/generalisation-biasvariance-validation/hard/covariate-shift.md) · [Ridge as a Gaussian prior](ml-dl/linear-logistic-regression/medium/ridge-as-a-gaussian-prior.md) · [Thresholds from costs](ml-dl/losses-metrics-calibration/medium/thresholds-from-costs.md) · [Naive Bayes spam](ml-dl/probabilistic-ml/easy/naive-bayes-spam.md) · [MAP with a Beta prior](ml-dl/probabilistic-ml/medium/map-with-a-beta-prior.md) · [Uncertainty away from the data](ml-dl/probabilistic-ml/medium/uncertainty-away-from-the-data.md) · [EM responsibilities](ml-dl/probabilistic-ml/medium/em-responsibilities.md) · [Updating a Gaussian mean](ml-dl/probabilistic-ml/hard/updating-a-gaussian-mean.md)

**Brain Teasers:** [The two-envelope paradox](brain-teasers/classic-quant-teasers/hard/the-two-envelope-paradox.md)

**Miscellaneous:** [Who wants to buy?](miscellaneous/market-making-betting/medium/who-wants-to-buy.md)

<a id="move-inv"></a>

## Invariants & martingales

Find a quantity that never changes (or is fair in expectation); it rules out outcomes or pins down probabilities without enumeration.

**Probability:** [Even number of heads](probability/discrete-distributions/hard/even-number-of-heads.md) · [Sunny or rainy](probability/first-step-analysis-patterns/easy/sunny-or-rainy.md) · [Waiting for HTH](probability/first-step-analysis-patterns/medium/waiting-for-hth.md) · [Fair gambler's ruin](probability/random-walks-ruin-martingales/easy/fair-gamblers-ruin.md) · [Duration of a fair game](probability/random-walks-ruin-martingales/easy/duration-of-a-fair-game.md) · [Ruin with an edge](probability/random-walks-ruin-martingales/medium/ruin-with-an-edge.md) · [Pólya's urn](probability/random-walks-ruin-martingales/medium/polyas-urn.md) · [Exit time from a band](probability/random-walks-ruin-martingales/medium/exit-time-from-a-band.md) · [ABRACADABRA](probability/random-walks-ruin-martingales/hard/abracadabra.md) · [Expected time to gain ten](probability/random-walks-ruin-martingales/hard/expected-time-to-gain-ten.md) · [The red card game](probability/games-betting-optimal-stopping/hard/the-red-card-game.md)

**Combinatorics:** [Chessboard with missing corners](combinatorics/pigeonhole-invariants/medium/chessboard-with-missing-corners.md)

**Linear Algebra (through ML):** [Why standardise before PCA?](linear-algebra/eigenvalues-pca/medium/why-standardise-before-pca.md) · [The softmax Jacobian](linear-algebra/matrix-calculus-for-ml/hard/the-softmax-jacobian.md)

**ML & DL:** [Scaling before ridge](ml-dl/linear-logistic-regression/easy/scaling-before-ridge.md) · [Symmetric initialisation](ml-dl/neural-network-fundamentals/hard/symmetric-initialisation.md) · [Weight decay with normalisation](ml-dl/training-deep-networks/hard/weight-decay-with-normalisation.md) · [The KV cache](ml-dl/architectures-cnns-sequence-models-transformers/medium/the-kv-cache.md) · [Why positional encodings?](ml-dl/architectures-cnns-sequence-models-transformers/hard/why-positional-encodings.md) · [Equivariance versus invariance](ml-dl/architectures-cnns-sequence-models-transformers/hard/equivariance-versus-invariance.md)

**Brain Teasers:** [Measuring 4 litres](brain-teasers/logic-strategy/easy/measuring-4-litres.md) · [Burning ropes](brain-teasers/logic-strategy/easy/burning-ropes.md) · [The blue-eyed islanders](brain-teasers/logic-strategy/hard/the-blue-eyed-islanders.md) · [Last digit of a power](brain-teasers/numbers-digits/easy/last-digit-of-a-power.md) · [Odd handshakes](brain-teasers/numbers-digits/medium/odd-handshakes.md) · [Open lockers](brain-teasers/numbers-digits/medium/open-lockers.md) · [Last two digits of 3^100](brain-teasers/numbers-digits/hard/last-two-digits-of-3100.md) · [Chameleons](brain-teasers/classic-quant-teasers/medium/chameleons.md) · [Hats in a line](brain-teasers/classic-quant-teasers/hard/hats-in-a-line.md)

**Miscellaneous:** [The missing number](miscellaneous/algorithmic-thinking/easy/the-missing-number.md) · [The majority element](miscellaneous/algorithmic-thinking/medium/the-majority-element.md) · [Sampling from a stream](miscellaneous/algorithmic-thinking/medium/sampling-from-a-stream.md) · [Pricing on a binomial tree](miscellaneous/market-making-betting/hard/pricing-on-a-binomial-tree.md)

<a id="move-comp"></a>

## Complement & inclusion–exclusion

Count what you do not want, or add and subtract overlapping cases systematically.

**Probability:** [Two children, at least one boy](probability/conditional-probability-bayes/easy/two-children-at-least-one-boy.md) · [Distinct faces in six rolls](probability/expectation-indicator-variables/medium/distinct-faces-in-six-rolls.md)

**Combinatorics:** [Lattice paths avoiding a point](combinatorics/counting-principles-bijections/medium/lattice-paths-avoiding-a-point.md) · [Derangements of five](combinatorics/stars-bars-and-inclusionexclusion/medium/derangements-of-five.md) · [Bounded solutions](combinatorics/stars-bars-and-inclusionexclusion/medium/bounded-solutions.md) · [Surjections](combinatorics/stars-bars-and-inclusionexclusion/hard/surjections.md) · [Coprime to 30](combinatorics/stars-bars-and-inclusionexclusion/hard/coprime-to-30.md) · [Three dice summing to 10](combinatorics/recursions-catalan-generating-functions/hard/three-dice-summing-to-10.md) · [Committee with a woman](combinatorics/combinatorial-probability/easy/committee-with-a-woman.md) · [The birthday problem](combinatorics/combinatorial-probability/medium/the-birthday-problem.md) · [Bounded distributions](combinatorics/combinatorial-probability/hard/bounded-distributions.md)

<a id="move-bij"></a>

## Bijections & clever counting

Encode objects so that counting them becomes choosing positions, or match two sets one-to-one.

**Probability:** [Aces: "at least one" versus "the ace of spades"](probability/conditional-probability-bayes/hard/aces-at-least-one-versus-the-ace-of-spades.md) · [Exactly three heads](probability/discrete-distributions/easy/exactly-three-heads.md) · [Third head on the fifth flip](probability/discrete-distributions/medium/third-head-on-the-fifth-flip.md) · [Back to zero](probability/random-walks-ruin-martingales/easy/back-to-zero.md) · [The ballot problem](probability/random-walks-ruin-martingales/medium/the-ballot-problem.md) · [Fair odds on a dice bet](probability/games-betting-optimal-stopping/easy/fair-odds-on-a-dice-bet.md)

**Combinatorics:** [Even-sized subsets](combinatorics/counting-principles-bijections/easy/even-sized-subsets.md) · [Arranging BANANA](combinatorics/counting-principles-bijections/easy/arranging-banana.md) · [No two consecutive](combinatorics/counting-principles-bijections/medium/no-two-consecutive.md) · [Non-negative solutions](combinatorics/stars-bars-and-inclusionexclusion/easy/non-negative-solutions.md) · [Positive solutions](combinatorics/stars-bars-and-inclusionexclusion/easy/positive-solutions.md) · [Never below zero](combinatorics/recursions-catalan-generating-functions/hard/never-below-zero.md) · [Full house](combinatorics/combinatorial-probability/easy/full-house.md) · [Exactly one pair](combinatorics/combinatorial-probability/medium/exactly-one-pair.md)

**ML & DL:** [Computing AUC by hand](ml-dl/losses-metrics-calibration/medium/computing-auc-by-hand.md)

**Brain Teasers:** [Odd handshakes](brain-teasers/numbers-digits/medium/odd-handshakes.md) · [Seven outcomes from a die](brain-teasers/classic-quant-teasers/medium/seven-outcomes-from-a-die.md)

<a id="move-rec"></a>

## Recursion & DP

Express the answer for size $n$ through smaller sizes, or work backward from the end.

**Probability:** [Waiting for a six](probability/expectation-indicator-variables/easy/waiting-for-a-six.md) · [Waiting for HH](probability/first-step-analysis-patterns/easy/waiting-for-hh.md) · [Two sixes in a row](probability/first-step-analysis-patterns/medium/two-sixes-in-a-row.md) · [Waiting for HHH](probability/first-step-analysis-patterns/hard/waiting-for-hhh.md) · [Random walk with a wall](probability/first-step-analysis-patterns/hard/random-walk-with-a-wall.md) · [Will a winning walk ever lose a dollar?](probability/random-walks-ruin-martingales/hard/will-a-winning-walk-ever-lose-a-dollar.md) · [Three tries](probability/games-betting-optimal-stopping/easy/three-tries.md) · [Three uniform draws](probability/games-betting-optimal-stopping/medium/three-uniform-draws.md) · [Paying per reroll](probability/games-betting-optimal-stopping/hard/paying-per-reroll.md)

**Combinatorics:** [Binary strings without 11](combinatorics/counting-principles-bijections/hard/binary-strings-without-11.md) · [Climbing stairs](combinatorics/recursions-catalan-generating-functions/easy/climbing-stairs.md) · [Balanced parentheses](combinatorics/recursions-catalan-generating-functions/medium/balanced-parentheses.md) · [Triangulating an octagon](combinatorics/recursions-catalan-generating-functions/medium/triangulating-an-octagon.md)

**ML & DL:** [What momentum does](ml-dl/optimisation-for-learning/easy/what-momentum-does.md) · [Width versus depth](ml-dl/neural-network-fundamentals/medium/width-versus-depth.md) · [Counting linear pieces](ml-dl/neural-network-fundamentals/hard/counting-linear-pieces.md)

**Brain Teasers:** [Pirate gold](brain-teasers/logic-strategy/medium/pirate-gold.md) · [The blue-eyed islanders](brain-teasers/logic-strategy/hard/the-blue-eyed-islanders.md) · [Lily pads](brain-teasers/classic-quant-teasers/medium/lily-pads.md)

**Miscellaneous:** [The k-th largest element](miscellaneous/algorithmic-thinking/medium/the-k-th-largest-element.md) · [Maximum subarray](miscellaneous/algorithmic-thinking/medium/maximum-subarray.md) · [Counting inversions](miscellaneous/algorithmic-thinking/hard/counting-inversions.md)

<a id="move-geo"></a>

## Geometry & pictures

Turn the problem into a shape: probability as area, vectors as arrows, constraints as regions.

**Probability:** [Sum of uniforms exceeding 1](probability/expectation-indicator-variables/hard/sum-of-uniforms-exceeding-1.md) · [Meeting at the café](probability/continuous-geometric-probability/easy/meeting-at-the-cafe.md) · [Points in a quarter disc](probability/continuous-geometric-probability/easy/points-in-a-quarter-disc.md) · [Triangle from a broken stick](probability/continuous-geometric-probability/medium/triangle-from-a-broken-stick.md) · [Triangle containing the centre](probability/continuous-geometric-probability/medium/triangle-containing-the-centre.md) · [Buffon's needle](probability/continuous-geometric-probability/medium/buffons-needle.md) · [Distance to the centre of a disc](probability/continuous-geometric-probability/medium/distance-to-the-centre-of-a-disc.md) · [Breaking the longer piece](probability/continuous-geometric-probability/hard/breaking-the-longer-piece.md) · [All in a semicircle](probability/continuous-geometric-probability/hard/all-in-a-semicircle.md) · [Bertrand's chord paradox](probability/continuous-geometric-probability/hard/bertrands-chord-paradox.md)

**Combinatorics:** [Five points in a square](combinatorics/pigeonhole-invariants/easy/five-points-in-a-square.md)

**Linear Algebra (through ML):** [Project onto the all-ones direction](linear-algebra/projections-least-squares/easy/project-onto-the-all-ones-direction.md) · [Cosine similarity](linear-algebra/projections-least-squares/easy/cosine-similarity.md) · [Why residuals sum to zero](linear-algebra/projections-least-squares/medium/why-residuals-sum-to-zero.md) · [Margin as a distance](linear-algebra/projections-least-squares/medium/margin-as-a-distance.md) · [Adding a feature never hurts training error](linear-algebra/projections-least-squares/hard/adding-a-feature-never-hurts-training-error.md) · [The minimum-norm solution](linear-algebra/svd-low-rank-structure/medium/the-minimum-norm-solution.md) · [Mahalanobis distance](linear-algebra/covariance-psd-quadratic-forms/easy/mahalanobis-distance.md) · [The least-squares gradient](linear-algebra/matrix-calculus-for-ml/easy/the-least-squares-gradient.md)

**ML & DL:** [Why does L1 give zeros?](ml-dl/linear-logistic-regression/easy/why-does-l1-give-zeros.md) · [The curse of dimensionality](ml-dl/trees-ensembles-kernels/medium/the-curse-of-dimensionality.md) · [Gradient clipping](ml-dl/optimisation-for-learning/medium/gradient-clipping.md)

**Brain Teasers:** [Gauss's sum](brain-teasers/numbers-digits/easy/gausss-sum.md) · [Angle at 3:15](brain-teasers/classic-quant-teasers/easy/angle-at-315.md)

**Miscellaneous:** [Golf balls in a school bus](miscellaneous/fermi-estimation/medium/golf-balls-in-a-school-bus.md)

<a id="move-ext"></a>

## Extremes, bounds & worst case

Look at the extreme case, bound the quantity, or design for the adversarial worst case.

**Probability:** [Expected maximum of two dice](probability/expectation-indicator-variables/easy/expected-maximum-of-two-dice.md) · [Most likely number of sixes](probability/discrete-distributions/medium/most-likely-number-of-sixes.md) · [Max and min of two uniforms](probability/order-statistics-uniforms/easy/max-and-min-of-two-uniforms.md) · [All three below a half](probability/order-statistics-uniforms/easy/all-three-below-a-half.md) · [Waiting for a bigger value](probability/order-statistics-uniforms/hard/waiting-for-a-bigger-value.md) · [One reroll](probability/games-betting-optimal-stopping/easy/one-reroll.md) · [Secretary with three candidates](probability/games-betting-optimal-stopping/medium/secretary-with-three-candidates.md) · [Three equally correlated variables](probability/variance-covariance-correlation/medium/three-equally-correlated-variables.md) · [Chebyshev versus reality](probability/limit-theorems-inequalities-estimation/easy/chebyshev-versus-reality.md) · [Markov's inequality](probability/limit-theorems-inequalities-estimation/easy/markovs-inequality.md) · [Jensen's inequality](probability/limit-theorems-inequalities-estimation/medium/jensens-inequality.md) · [Hoeffding's bound](probability/limit-theorems-inequalities-estimation/hard/hoeffdings-bound.md)

**Combinatorics:** [Socks in the dark](combinatorics/pigeonhole-invariants/easy/socks-in-the-dark.md) · [Five points in a square](combinatorics/pigeonhole-invariants/easy/five-points-in-a-square.md) · [Two consecutive among 51](combinatorics/pigeonhole-invariants/medium/two-consecutive-among-51.md) · [One divides another](combinatorics/pigeonhole-invariants/hard/one-divides-another.md) · [Monotone subsequences](combinatorics/pigeonhole-invariants/hard/monotone-subsequences.md)

**Linear Algebra (through ML):** [Adding a feature never hurts training error](linear-algebra/projections-least-squares/hard/adding-a-feature-never-hurts-training-error.md) · [Best rank-one approximation](linear-algebra/svd-low-rank-structure/medium/best-rank-one-approximation.md) · [Lipschitz bounds for a network](linear-algebra/svd-low-rank-structure/hard/lipschitz-bounds-for-a-network.md) · [Is it a kernel?](linear-algebra/covariance-psd-quadratic-forms/hard/is-it-a-kernel.md)

**ML & DL:** [k in k-nearest neighbours](ml-dl/generalisation-biasvariance-validation/medium/k-in-k-nearest-neighbours.md) · [Best of 100 on the test set](ml-dl/generalisation-biasvariance-validation/hard/best-of-100-on-the-test-set.md) · [Separable data and logistic regression](ml-dl/linear-logistic-regression/medium/separable-data-and-logistic-regression.md) · [The price of confidence](ml-dl/losses-metrics-calibration/medium/the-price-of-confidence.md) · [Forward versus reverse KL](ml-dl/probabilistic-ml/hard/forward-versus-reverse-kl.md) · [The ELBO identity](ml-dl/probabilistic-ml/hard/the-elbo-identity.md) · [RBF kernel extremes](ml-dl/trees-ensembles-kernels/hard/rbf-kernel-extremes.md) · [Support vectors and leave-one-out](ml-dl/trees-ensembles-kernels/hard/support-vectors-and-leave-one-out.md) · [Saddles in high dimensions](ml-dl/optimisation-for-learning/hard/saddles-in-high-dimensions.md) · [Vanishing gradients with sigmoids](ml-dl/neural-network-fundamentals/medium/vanishing-gradients-with-sigmoids.md) · [Width versus depth](ml-dl/neural-network-fundamentals/medium/width-versus-depth.md) · [Softmax temperature](ml-dl/neural-network-fundamentals/medium/softmax-temperature.md) · [Counting linear pieces](ml-dl/neural-network-fundamentals/hard/counting-linear-pieces.md) · [Overfitting in backtests](ml-dl/ml-thought-process-experiment-design/hard/overfitting-in-backtests.md)

**Brain Teasers:** [Bridge and torch](brain-teasers/logic-strategy/medium/bridge-and-torch.md) · [25 horses](brain-teasers/logic-strategy/medium/25-horses.md) · [Two eggs, 100 floors](brain-teasers/classic-quant-teasers/medium/two-eggs-100-floors.md)

**Miscellaneous:** [Making a market on a squared die](miscellaneous/market-making-betting/easy/making-a-market-on-a-squared-die.md)

<a id="move-approx"></a>

## Approximation & scale

Get the order of magnitude right: CLT, linearisation, Fermi chains, $1/\sqrt n$ scaling.

**Probability:** [Silent call center](probability/discrete-distributions/easy/silent-call-center.md) · [Exactly half heads](probability/discrete-distributions/medium/exactly-half-heads.md) · [Capture–recapture](probability/discrete-distributions/hard/capturerecapture.md) · [Points in a quarter disc](probability/continuous-geometric-probability/easy/points-in-a-quarter-disc.md) · [Averaging correlated noise](probability/variance-covariance-correlation/medium/averaging-correlated-noise.md) · [Sixty heads](probability/limit-theorems-inequalities-estimation/easy/sixty-heads.md) · [How many samples to estimate a proportion?](probability/limit-theorems-inequalities-estimation/medium/how-many-samples-to-estimate-a-proportion.md) · [Sum of a hundred dice](probability/limit-theorems-inequalities-estimation/medium/sum-of-a-hundred-dice.md) · [The German tank problem](probability/limit-theorems-inequalities-estimation/medium/the-german-tank-problem.md) · [The delta method](probability/limit-theorems-inequalities-estimation/hard/the-delta-method.md) · [Expected people until a shared birthday](probability/limit-theorems-inequalities-estimation/hard/expected-people-until-a-shared-birthday.md)

**Combinatorics:** [The birthday problem](combinatorics/combinatorial-probability/medium/the-birthday-problem.md)

**Linear Algebra (through ML):** [Storing a low-rank matrix](linear-algebra/svd-low-rank-structure/easy/storing-a-low-rank-matrix.md) · [The parameter count of LoRA](linear-algebra/svd-low-rank-structure/hard/the-parameter-count-of-lora.md)

**ML & DL:** [The curse of dimensionality](ml-dl/trees-ensembles-kernels/medium/the-curse-of-dimensionality.md) · [Batch size and gradient noise](ml-dl/optimisation-for-learning/easy/batch-size-and-gradient-noise.md) · [Adam's bias correction](ml-dl/optimisation-for-learning/medium/adams-bias-correction.md) · [The linear scaling rule](ml-dl/optimisation-for-learning/medium/the-linear-scaling-rule.md) · [Saddles in high dimensions](ml-dl/optimisation-for-learning/hard/saddles-in-high-dimensions.md) · [Constant versus decaying learning rates](ml-dl/optimisation-for-learning/hard/constant-versus-decaying-learning-rates.md) · [He initialisation](ml-dl/training-deep-networks/easy/he-initialisation.md) · [Why scale attention by √d?](ml-dl/architectures-cnns-sequence-models-transformers/easy/why-scale-attention-by-d.md) · [Quadratic attention cost](ml-dl/architectures-cnns-sequence-models-transformers/medium/quadratic-attention-cost.md) · [Transformer parameter count](ml-dl/architectures-cnns-sequence-models-transformers/hard/transformer-parameter-count.md) · [Is the A/B lift real?](ml-dl/ml-thought-process-experiment-design/medium/is-the-ab-lift-real.md) · [Planning sample size](ml-dl/ml-thought-process-experiment-design/medium/planning-sample-size.md) · [Is the model really better?](ml-dl/ml-thought-process-experiment-design/hard/is-the-model-really-better.md)

**Miscellaneous:** [Water in an Olympic pool](miscellaneous/fermi-estimation/easy/water-in-an-olympic-pool.md) · [Heartbeats in a lifetime](miscellaneous/fermi-estimation/easy/heartbeats-in-a-lifetime.md) · [Golf balls in a school bus](miscellaneous/fermi-estimation/medium/golf-balls-in-a-school-bus.md) · [Smartphones sold in India per year](miscellaneous/fermi-estimation/medium/smartphones-sold-in-india-per-year.md) · [Atoms in a grain of sand](miscellaneous/fermi-estimation/hard/atoms-in-a-grain-of-sand.md)

<a id="move-lina"></a>

## Linear-algebra structure

Change to the basis where the problem is simple: eigenvectors, singular vectors, projections.

**Probability:** [Sunny or rainy](probability/first-step-analysis-patterns/easy/sunny-or-rainy.md) · [Three equally correlated variables](probability/variance-covariance-correlation/medium/three-equally-correlated-variables.md)

**Linear Algebra (through ML):** [Project onto the all-ones direction](linear-algebra/projections-least-squares/easy/project-onto-the-all-ones-direction.md) · [Line through the origin](linear-algebra/projections-least-squares/easy/line-through-the-origin.md) · [The hat matrix](linear-algebra/projections-least-squares/medium/the-hat-matrix.md) · [Why residuals sum to zero](linear-algebra/projections-least-squares/medium/why-residuals-sum-to-zero.md) · [Ridge is always solvable](linear-algebra/projections-least-squares/medium/ridge-is-always-solvable.md) · [The step size for gradient descent](linear-algebra/projections-least-squares/hard/the-step-size-for-gradient-descent.md) · [A symmetric 2×2](linear-algebra/eigenvalues-pca/easy/a-symmetric-22.md) · [The first principal component](linear-algebra/eigenvalues-pca/easy/the-first-principal-component.md) · [Trace and determinant checks](linear-algebra/eigenvalues-pca/easy/trace-and-determinant-checks.md) · [How many components?](linear-algebra/eigenvalues-pca/medium/how-many-components.md) · [Power iteration speed](linear-algebra/eigenvalues-pca/medium/power-iteration-speed.md) · [Stationary distribution as an eigenvector](linear-algebra/eigenvalues-pca/medium/stationary-distribution-as-an-eigenvector.md) · [Rayleigh quotient and PCA](linear-algebra/eigenvalues-pca/hard/rayleigh-quotient-and-pca.md) · [A rank-one update](linear-algebra/eigenvalues-pca/hard/a-rank-one-update.md) · [Zero eigenvalues of a graph Laplacian](linear-algebra/eigenvalues-pca/hard/zero-eigenvalues-of-a-graph-laplacian.md) · [Singular values of a diagonal matrix](linear-algebra/svd-low-rank-structure/easy/singular-values-of-a-diagonal-matrix.md) · [Storing a low-rank matrix](linear-algebra/svd-low-rank-structure/easy/storing-a-low-rank-matrix.md) · [Frobenius norm from singular values](linear-algebra/svd-low-rank-structure/easy/frobenius-norm-from-singular-values.md) · [Best rank-one approximation](linear-algebra/svd-low-rank-structure/medium/best-rank-one-approximation.md) · [The minimum-norm solution](linear-algebra/svd-low-rank-structure/medium/the-minimum-norm-solution.md) · [SVD and PCA](linear-algebra/svd-low-rank-structure/medium/svd-and-pca.md) · [Conditioning in least squares](linear-algebra/svd-low-rank-structure/medium/conditioning-in-least-squares.md) · [The parameter count of LoRA](linear-algebra/svd-low-rank-structure/hard/the-parameter-count-of-lora.md) · [Degrees of freedom of a low-rank matrix](linear-algebra/svd-low-rank-structure/hard/degrees-of-freedom-of-a-low-rank-matrix.md) · [Is it positive definite?](linear-algebra/covariance-psd-quadratic-forms/easy/is-it-positive-definite.md) · [Covariance matrices are PSD](linear-algebra/covariance-psd-quadratic-forms/easy/covariance-matrices-are-psd.md) · [Mahalanobis distance](linear-algebra/covariance-psd-quadratic-forms/easy/mahalanobis-distance.md) · [Equicorrelation matrices](linear-algebra/covariance-psd-quadratic-forms/medium/equicorrelation-matrices.md) · [Why logistic regression is convex](linear-algebra/covariance-psd-quadratic-forms/medium/why-logistic-regression-is-convex.md) · [Sampling correlated normals](linear-algebra/covariance-psd-quadratic-forms/medium/sampling-correlated-normals.md) · [Conditional variance via the Schur complement](linear-algebra/covariance-psd-quadratic-forms/hard/conditional-variance-via-the-schur-complement.md) · [Which matrix to invert?](linear-algebra/covariance-psd-quadratic-forms/hard/which-matrix-to-invert.md) · [Ridge in closed form](linear-algebra/matrix-calculus-for-ml/medium/ridge-in-closed-form.md) · [Newton's method on a quadratic](linear-algebra/matrix-calculus-for-ml/hard/newtons-method-on-a-quadratic.md)

**ML & DL:** [Double descent](ml-dl/generalisation-biasvariance-validation/hard/double-descent.md) · [Leave-one-out for free](ml-dl/linear-logistic-regression/hard/leave-one-out-for-free.md) · [Uncertainty away from the data](ml-dl/probabilistic-ml/medium/uncertainty-away-from-the-data.md) · [The loss explodes](ml-dl/optimisation-for-learning/easy/the-loss-explodes.md) · [Why non-linearities?](ml-dl/neural-network-fundamentals/easy/why-non-linearities.md) · [Why reverse-mode differentiation?](ml-dl/neural-network-fundamentals/hard/why-reverse-mode-differentiation.md) · [Early stopping as regularisation](ml-dl/training-deep-networks/easy/early-stopping-as-regularisation.md)

<a id="move-info"></a>

## Information & search

Count the outcomes each question can distinguish; split possibilities as evenly as you can.

**ML & DL:** [Gini impurity](ml-dl/trees-ensembles-kernels/easy/gini-impurity.md) · [Information gain](ml-dl/trees-ensembles-kernels/medium/information-gain.md) · [Support vectors and leave-one-out](ml-dl/trees-ensembles-kernels/hard/support-vectors-and-leave-one-out.md)

**Brain Teasers:** [Three switches](brain-teasers/logic-strategy/easy/three-switches.md) · [25 horses](brain-teasers/logic-strategy/medium/25-horses.md) · [Poisoned wine](brain-teasers/logic-strategy/medium/poisoned-wine.md) · [Twelve coins, three weighings](brain-teasers/logic-strategy/hard/twelve-coins-three-weighings.md) · [Hats in a line](brain-teasers/classic-quant-teasers/hard/hats-in-a-line.md)

**Miscellaneous:** [Median of two sorted arrays](miscellaneous/algorithmic-thinking/hard/median-of-two-sorted-arrays.md) · [Twenty questions](miscellaneous/information-coding/easy/twenty-questions.md) · [Nine balls, one heavy](miscellaneous/information-coding/medium/nine-balls-one-heavy.md) · [Entropy versus Huffman for a die](miscellaneous/information-coding/hard/entropy-versus-huffman-for-a-die.md)

<a id="move-diag"></a>

## Diagnosis & experiment design

Ask what could make the evidence misleading: leakage, selection, confounding, multiple comparisons.

**Probability:** [Bertrand's chord paradox](probability/continuous-geometric-probability/hard/bertrands-chord-paradox.md) · [The inspection paradox](probability/order-statistics-uniforms/hard/the-inspection-paradox.md) · [Corr of X and X²](probability/variance-covariance-correlation/hard/corr-of-x-and-x2.md) · [The German tank problem](probability/limit-theorems-inequalities-estimation/medium/the-german-tank-problem.md)

**Linear Algebra (through ML):** [Why standardise before PCA?](linear-algebra/eigenvalues-pca/medium/why-standardise-before-pca.md) · [Conditioning in least squares](linear-algebra/svd-low-rank-structure/medium/conditioning-in-least-squares.md)

**ML & DL:** [Train 1%, validation 15%](ml-dl/generalisation-biasvariance-validation/easy/train-1-validation-15.md) · [Train 20%, validation 21%](ml-dl/generalisation-biasvariance-validation/easy/train-20-validation-21.md) · [Cost of k-fold CV](ml-dl/generalisation-biasvariance-validation/easy/cost-of-k-fold-cv.md) · [Leakage through normalisation](ml-dl/generalisation-biasvariance-validation/medium/leakage-through-normalisation.md) · [k in k-nearest neighbours](ml-dl/generalisation-biasvariance-validation/medium/k-in-k-nearest-neighbours.md) · [Reading learning curves](ml-dl/generalisation-biasvariance-validation/medium/reading-learning-curves.md) · [Double descent](ml-dl/generalisation-biasvariance-validation/hard/double-descent.md) · [Best of 100 on the test set](ml-dl/generalisation-biasvariance-validation/hard/best-of-100-on-the-test-set.md) · [Covariate shift](ml-dl/generalisation-biasvariance-validation/hard/covariate-shift.md) · [Separable data and logistic regression](ml-dl/linear-logistic-regression/medium/separable-data-and-logistic-regression.md) · [Omitted variable bias](ml-dl/linear-logistic-regression/medium/omitted-variable-bias.md) · [Lasso versus correlated features](ml-dl/linear-logistic-regression/hard/lasso-versus-correlated-features.md) · [Precision, recall, F1](ml-dl/losses-metrics-calibration/easy/precision-recall-f1.md) · [The accuracy paradox](ml-dl/losses-metrics-calibration/easy/the-accuracy-paradox.md) · [Is the model calibrated?](ml-dl/losses-metrics-calibration/medium/is-the-model-calibrated.md) · [Gaussian MLE](ml-dl/probabilistic-ml/easy/gaussian-mle.md) · [Forward versus reverse KL](ml-dl/probabilistic-ml/hard/forward-versus-reverse-kl.md) · [The loss explodes](ml-dl/optimisation-for-learning/easy/the-loss-explodes.md) · [Weight decay inside Adam](ml-dl/optimisation-for-learning/hard/weight-decay-inside-adam.md) · [Dead ReLUs](ml-dl/neural-network-fundamentals/easy/dead-relus.md) · [BatchNorm in eval mode](ml-dl/training-deep-networks/medium/batchnorm-in-eval-mode.md) · [LayerNorm in transformers](ml-dl/training-deep-networks/medium/layernorm-in-transformers.md) · [The NaN checklist](ml-dl/training-deep-networks/hard/the-nan-checklist.md) · [Overfit one batch](ml-dl/training-deep-networks/hard/overfit-one-batch.md) · [Great offline, bad online](ml-dl/ml-thought-process-experiment-design/easy/great-offline-bad-online.md) · [Start with a baseline](ml-dl/ml-thought-process-experiment-design/easy/start-with-a-baseline.md) · [Evaluating fraud models](ml-dl/ml-thought-process-experiment-design/easy/evaluating-fraud-models.md) · [Is the A/B lift real?](ml-dl/ml-thought-process-experiment-design/medium/is-the-ab-lift-real.md) · [Cross-validation for time series](ml-dl/ml-thought-process-experiment-design/medium/cross-validation-for-time-series.md) · [A suspiciously important feature](ml-dl/ml-thought-process-experiment-design/medium/a-suspiciously-important-feature.md) · [Simpson's paradox in evaluation](ml-dl/ml-thought-process-experiment-design/hard/simpsons-paradox-in-evaluation.md) · [Overfitting in backtests](ml-dl/ml-thought-process-experiment-design/hard/overfitting-in-backtests.md) · [Is the model really better?](ml-dl/ml-thought-process-experiment-design/hard/is-the-model-really-better.md)

**Brain Teasers:** [Bat and ball](brain-teasers/classic-quant-teasers/easy/bat-and-ball.md) · [The two-envelope paradox](brain-teasers/classic-quant-teasers/hard/the-two-envelope-paradox.md)

<a id="move-calc"></a>

## Calculus & optimality conditions

Set derivatives to zero, compare marginal gains and losses, or read the optimality condition as a statement.

**Probability:** [Capture–recapture](probability/discrete-distributions/hard/capturerecapture.md) · [When to hold in Pig](probability/games-betting-optimal-stopping/medium/when-to-hold-in-pig.md) · [Kelly betting](probability/games-betting-optimal-stopping/medium/kelly-betting.md) · [Paying per reroll](probability/games-betting-optimal-stopping/hard/paying-per-reroll.md) · [The minimum-variance portfolio](probability/variance-covariance-correlation/medium/the-minimum-variance-portfolio.md) · [The delta method](probability/limit-theorems-inequalities-estimation/hard/the-delta-method.md)

**Linear Algebra (through ML):** [Line through the origin](linear-algebra/projections-least-squares/easy/line-through-the-origin.md) · [Duplicated features under ridge](linear-algebra/projections-least-squares/hard/duplicated-features-under-ridge.md) · [Rayleigh quotient and PCA](linear-algebra/eigenvalues-pca/hard/rayleigh-quotient-and-pca.md) · [Why logistic regression is convex](linear-algebra/covariance-psd-quadratic-forms/medium/why-logistic-regression-is-convex.md) · [Two basic gradients](linear-algebra/matrix-calculus-for-ml/easy/two-basic-gradients.md) · [The least-squares gradient](linear-algebra/matrix-calculus-for-ml/easy/the-least-squares-gradient.md) · [The softmax cross-entropy gradient](linear-algebra/matrix-calculus-for-ml/easy/the-softmax-cross-entropy-gradient.md) · [A linear layer's gradients](linear-algebra/matrix-calculus-for-ml/medium/a-linear-layers-gradients.md) · [The logistic regression gradient](linear-algebra/matrix-calculus-for-ml/medium/the-logistic-regression-gradient.md) · [The Gaussian covariance MLE](linear-algebra/matrix-calculus-for-ml/medium/the-gaussian-covariance-mle.md) · [Ridge in closed form](linear-algebra/matrix-calculus-for-ml/medium/ridge-in-closed-form.md) · [The softmax Jacobian](linear-algebra/matrix-calculus-for-ml/hard/the-softmax-jacobian.md) · [The trace gradient](linear-algebra/matrix-calculus-for-ml/hard/the-trace-gradient.md) · [Newton's method on a quadratic](linear-algebra/matrix-calculus-for-ml/hard/newtons-method-on-a-quadratic.md)

**ML & DL:** [Reading a logistic coefficient](ml-dl/linear-logistic-regression/easy/reading-a-logistic-coefficient.md) · [Why does L1 give zeros?](ml-dl/linear-logistic-regression/easy/why-does-l1-give-zeros.md) · [Soft-thresholding](ml-dl/linear-logistic-regression/medium/soft-thresholding.md) · [The best constant predictor](ml-dl/losses-metrics-calibration/easy/the-best-constant-predictor.md) · [Thresholds from costs](ml-dl/losses-metrics-calibration/medium/thresholds-from-costs.md) · [Why not MSE for classification?](ml-dl/losses-metrics-calibration/hard/why-not-mse-for-classification.md) · [The F1-optimal threshold](ml-dl/losses-metrics-calibration/hard/the-f1-optimal-threshold.md) · [Predicting a quantile](ml-dl/losses-metrics-calibration/hard/predicting-a-quantile.md) · [Bernoulli MLE](ml-dl/probabilistic-ml/easy/bernoulli-mle.md) · [Gaussian MLE](ml-dl/probabilistic-ml/easy/gaussian-mle.md) · [Poisson MLE](ml-dl/probabilistic-ml/medium/poisson-mle.md) · [What boosting fits](ml-dl/trees-ensembles-kernels/medium/what-boosting-fits.md) · [Backprop on a single neuron](ml-dl/neural-network-fundamentals/medium/backprop-on-a-single-neuron.md) · [Why reverse-mode differentiation?](ml-dl/neural-network-fundamentals/hard/why-reverse-mode-differentiation.md) · [Why residual connections work](ml-dl/training-deep-networks/medium/why-residual-connections-work.md) · [Label smoothing](ml-dl/training-deep-networks/medium/label-smoothing.md) · [Why LSTMs remember](ml-dl/architectures-cnns-sequence-models-transformers/medium/why-lstms-remember.md)

**Miscellaneous:** [Kelly at 2:1 odds](miscellaneous/market-making-betting/medium/kelly-at-21-odds.md)

<a id="move-dec"></a>

## Decompose into simpler parts

Split the quantity into independent stages, components or terms, and solve each.

**Probability:** [Expected maximum of two dice](probability/expectation-indicator-variables/easy/expected-maximum-of-two-dice.md) · [Collecting all six faces](probability/expectation-indicator-variables/medium/collecting-all-six-faces.md) · [Cycles of a random permutation](probability/expectation-indicator-variables/hard/cycles-of-a-random-permutation.md) · [Splitting a Poisson total](probability/discrete-distributions/medium/splitting-a-poisson-total.md) · [Third head on the fifth flip](probability/discrete-distributions/medium/third-head-on-the-fifth-flip.md) · [Thinned Poisson streams](probability/discrete-distributions/hard/thinned-poisson-streams.md) · [All in a semicircle](probability/continuous-geometric-probability/hard/all-in-a-semicircle.md) · [Distance between two random points](probability/order-statistics-uniforms/medium/distance-between-two-random-points.md) · [Racing exponentials](probability/order-statistics-uniforms/medium/racing-exponentials.md) · [Expected max of two normals](probability/order-statistics-uniforms/medium/expected-max-of-two-normals.md) · [Expected maximum of exponentials](probability/order-statistics-uniforms/hard/expected-maximum-of-exponentials.md) · [Random walk with a wall](probability/first-step-analysis-patterns/hard/random-walk-with-a-wall.md) · [Variance of a die](probability/variance-covariance-correlation/easy/variance-of-a-die.md) · [Variance of a difference](probability/variance-covariance-correlation/easy/variance-of-a-difference.md) · [Variance of a sum with correlation](probability/variance-covariance-correlation/easy/variance-of-a-sum-with-correlation.md) · [Averaging correlated noise](probability/variance-covariance-correlation/medium/averaging-correlated-noise.md) · [Mean absolute difference](probability/variance-covariance-correlation/hard/mean-absolute-difference.md)

**Combinatorics:** [Lattice paths avoiding a point](combinatorics/counting-principles-bijections/medium/lattice-paths-avoiding-a-point.md) · [Couples at a round table](combinatorics/counting-principles-bijections/hard/couples-at-a-round-table.md) · [Making change](combinatorics/recursions-catalan-generating-functions/easy/making-change.md) · [Triangulating an octagon](combinatorics/recursions-catalan-generating-functions/medium/triangulating-an-octagon.md)

**Linear Algebra (through ML):** [The step size for gradient descent](linear-algebra/projections-least-squares/hard/the-step-size-for-gradient-descent.md) · [How many components?](linear-algebra/eigenvalues-pca/medium/how-many-components.md) · [A rank-one update](linear-algebra/eigenvalues-pca/hard/a-rank-one-update.md) · [Equicorrelation matrices](linear-algebra/covariance-psd-quadratic-forms/medium/equicorrelation-matrices.md) · [Conditioning a Gaussian](linear-algebra/covariance-psd-quadratic-forms/medium/conditioning-a-gaussian.md) · [Which matrix to invert?](linear-algebra/covariance-psd-quadratic-forms/hard/which-matrix-to-invert.md)

**ML & DL:** [Train 1%, validation 15%](ml-dl/generalisation-biasvariance-validation/easy/train-1-validation-15.md) · [Error decomposition by numbers](ml-dl/generalisation-biasvariance-validation/medium/error-decomposition-by-numbers.md) · [Soft-thresholding](ml-dl/linear-logistic-regression/medium/soft-thresholding.md) · [Omitted variable bias](ml-dl/linear-logistic-regression/medium/omitted-variable-bias.md) · [Noisy features shrink slopes](ml-dl/linear-logistic-regression/hard/noisy-features-shrink-slopes.md) · [The ELBO identity](ml-dl/probabilistic-ml/hard/the-elbo-identity.md) · [Why random forests subsample features](ml-dl/trees-ensembles-kernels/easy/why-random-forests-subsample-features.md) · [What bagging can't fix](ml-dl/trees-ensembles-kernels/easy/what-bagging-cant-fix.md) · [What boosting fits](ml-dl/trees-ensembles-kernels/medium/what-boosting-fits.md) · [The polynomial kernel's features](ml-dl/trees-ensembles-kernels/medium/the-polynomial-kernels-features.md) · [The random forest variance floor](ml-dl/trees-ensembles-kernels/hard/the-random-forest-variance-floor.md) · [Counting MLP parameters](ml-dl/neural-network-fundamentals/easy/counting-mlp-parameters.md) · [Why residual connections work](ml-dl/training-deep-networks/medium/why-residual-connections-work.md) · [Convolution shapes and parameters](ml-dl/architectures-cnns-sequence-models-transformers/easy/convolution-shapes-and-parameters.md) · [Stacking small kernels](ml-dl/architectures-cnns-sequence-models-transformers/easy/stacking-small-kernels.md) · [Multi-head attention parameters](ml-dl/architectures-cnns-sequence-models-transformers/medium/multi-head-attention-parameters.md) · [Transformer parameter count](ml-dl/architectures-cnns-sequence-models-transformers/hard/transformer-parameter-count.md)

**Brain Teasers:** [100 prisoners and 100 boxes](brain-teasers/logic-strategy/hard/100-prisoners-and-100-boxes.md) · [Trailing zeros of 100!](brain-teasers/numbers-digits/easy/trailing-zeros-of-100.md) · [Squares on a chessboard](brain-teasers/numbers-digits/medium/squares-on-a-chessboard.md) · [Clock hands overlapping](brain-teasers/numbers-digits/medium/clock-hands-overlapping.md)

**Miscellaneous:** [Smartphones sold in India per year](miscellaneous/fermi-estimation/medium/smartphones-sold-in-india-per-year.md) · [Finding a duplicate in constant space](miscellaneous/algorithmic-thinking/easy/finding-a-duplicate-in-constant-space.md) · [Counting inversions](miscellaneous/algorithmic-thinking/hard/counting-inversions.md)

