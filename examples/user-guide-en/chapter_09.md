# Chapter 9. Sequences and limits

A limit is the first concept for which completeness was built. A numeric
sequence $a_1, a_2, \ldots$; its members are rational fractions, and we
demand that they converge to a number of $\mathbb{R}$.

## 9.1. The definition of a limit

**Definition 9.1 (limit).** A number $a$ is called the limit of the sequence
$(a_n)$ if for every $\varepsilon > 0$ there is an index $N$ such that for
all $n \ge N$ the inequality $|a_n - a| < \varepsilon$ holds. They say:
$a_n \to a$.

This $\varepsilon$-$N$ definition is a working tool: to prove convergence you
must be able to build $N$ from $\varepsilon$; to show divergence — the ability
to negate.

**Theorem 9.2 (uniqueness of the limit).** A sequence has at most one limit.

*Proof.* Let $a_n \to a$ and $a_n \to b$. For
$\varepsilon = \frac{|a - b|}{2} > 0$ the indices $N_1$ and $N_2$ from
the definition give, at $n \ge \max(N_1, N_2)$:
$|a_n - a| < \varepsilon$ and $|a_n - b| < \varepsilon$. By the triangle
inequality:
$|a - b| \le |a - a_n| + |a_n - b| < 2\varepsilon = |a - b|$ — a
contradiction. Hence $a = b$. ∎

**Example 9.3.** $a_n = \frac{1}{n} \to 0$: given $\varepsilon$ take
$N = \left\lceil \frac{1}{\varepsilon} \right\rceil$.

**Ex. 9.1.** Prove that $a_n = 0{,}\underbrace{99\ldots9}_{n} \to 1$
(that is, $a_n = 1 - \frac{1}{10^n}$). Find $N$ from $\varepsilon$.

*Solution.* $|a_n - 1| = \frac{1}{10^n} < \varepsilon$ when
$n > \log_{10} \frac{1}{\varepsilon}$; take
$N = \left\lfloor \log_{10} \frac{1}{\varepsilon} \right\rfloor + 1$. ∎

## 9.2. The Cauchy criterion

The definition of a limit requires knowing the limit in advance. The Cauchy
criterion describes convergence only through the sequence itself.

**Definition 9.4 (fundamental sequence).** $(a_n)$ is fundamental if for
every $\varepsilon > 0$ there is an $N$ such that for all $m, n \ge N$ the
inequality $|a_n - a_m| < \varepsilon$ holds.

**Theorem 9.5 (Cauchy criterion).** A sequence converges if and only if it
is fundamental.

*Proof.* Convergence gives fundamentality at once:
$|a_n - a_m| \le |a_n - a| + |a - a_m| < 2\varepsilon$. Conversely: a
fundamental sequence is bounded — at $\varepsilon = 1$ all members from
indices $n \ge N$ lie in the interval $(a_N - 1, a_N + 1)$, and a finite
initial segment is always bounded. Denote by $S$ the set of all members of
the sequence: it is nonempty and bounded, so by the completeness definition
(Definition 8.4) there exists $a = \sup S$. Fix $\varepsilon$ and the index
$N$ from fundamentality. For $n \ge N$ we have $a_n \le a$, and it remains
to check $a \le a_n + \varepsilon$. The number $a$ is the supremum of the
union of the initial segment and the tail; the tail (members with indices
$\ge N$) does not exceed $a_n + \varepsilon$ by fundamentality, and the
members of the initial segment also differ from $a_n$ by less than
$\varepsilon$ by the same fundamentality. Hence $a \le a_n + \varepsilon$,
that is $|a_n - a| \le \varepsilon$ for all $n \ge N$: $a_n \to a$. ∎

> **Remark 9.6 (where $\mathbb{Q}$ breaks).** The decimal approximations of
> $\sqrt{2}$ form a fundamental sequence of $\mathbb{Q}$ with no limit in
> $\mathbb{Q}$. The Cauchy criterion is the key to constructing
> $\mathbb{R}$: the limits of fundamental sequences are added to
> $\mathbb{Q}$.

**Ex. 9.2.** Check that the sequence of sums
$s_n = \sum_{k=1}^n \frac{1}{k^2}$ is fundamental (estimate
$|s_n - s_m|$ through the series).

*Solution.* For $m > n \ge N$:
$|s_m - s_n| = \sum_{k=n+1}^m \frac{1}{k^2} \le \sum_{k=n+1}^\infty \frac{1}{k^2} \le \frac{1}{n}$;
given $\varepsilon$ take $N = \left\lceil \frac{1}{\varepsilon} \right\rceil$. ∎

## How to study this chapter

Folded proofs (chapter 6) are the training ground: state the uniqueness
theorem yourself before expanding. The link «Definition 8.4» is clickable
(chapter 5). Keep your own $\varepsilon$-$N$ sketches as annotations
(chapter 7).
