# Chapter 10. Continuity

The continuity of a function is its behavior on limits, and it leans on
completeness again.

**Definition 10.1 (continuity).** A function $f$ is continuous at a point
$x_0$ if for every sequence $x_n \to x_0$ we have $f(x_n) \to f(x_0)$.
The equivalent formulation: when $|x - x_0| < \delta$ we get
$|f(x) - f(x_0)| < \varepsilon$.

The curve of a continuous function has no breaks — this intuitive property
can be derived strictly, and the first consequence is the intermediate value
theorem.

**Theorem 10.2 (intermediate value).** If $f$ is continuous on the segment
$[a, b]$ and $f(a) < c < f(b)$, then there exists $x \in (a, b)$ with
$f(x) = c$.

*Proof.* Consider the set $A = \{x \in [a, b] : f(x) \le c\}$. It is
nonempty ($a \in A$) and bounded above; by the completeness definition
(Definition 8.4) there is $x^* = \sup A$. Continuity gives $f(x^*) = c$:
to the left of $x^*$ the values do not exceed $c$, to the right they are not
less than $c$, and at the point itself the two-sided limit equals $c$. ∎

**Corollary 10.3.** A function continuous on a segment has a maximum and a
minimum (the Weierstrass theorem), and it is bounded.

**Ex. 10.1.** Prove that the equation $x^3 + x - 1 = 0$ has a root between
$0$ and $1$.

*Solution.* $f(x) = x^3 + x - 1$ is continuous (a sum of continuous
functions); $f(0) = -1 < 0$, $f(1) = 1 > 0$. By Theorem 10.2 a root exists. ∎

> **Historical note.** Bolzano proved Theorem 10.2 in 1817 — one of the
> first strict proofs of analysis; Cauchy formulated it in 1821. The proof
> via the supremum is the modern one, resting on the completeness of
> $\mathbb{R}$.

## How to study this chapter

The proof of Theorem 10.2 is folded in study mode: prove it yourself first,
then compare. The links «Definition 8.4» and «Theorem 10.2» are clickable —
checking the dependencies between chapters with one touch (chapter 5).
