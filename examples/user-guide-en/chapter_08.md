# Chapter 8. Real numbers

All of school thinks a number is a record of digits. Analysis demands a
definition: what is $\mathbb{R}$, the set on which it builds. Defining
$\mathbb{R}$ by listing digits is useless — we will define it by properties,
by axioms.

## 8.1. Field and order axioms

**Definition 8.1 (field).** A set $\mathbb{R}$ with addition and multiplication
is called a field when the standard laws hold: associativity, commutativity,
the existence of zero and unit, of opposite and inverse (except $0$) elements,
distributivity of multiplication over addition.

**Definition 8.2 (order).** On $\mathbb{R}$ there is defined a relation
$\le$ compatible with the operations: $x \le y$ implies $x + z \le y + z$,
and, for $z \ge 0$, $xz \le yz$.

These properties are enough for school algebra of inequalities. They are not
enough for analysis: in $\mathbb{Q}$ they also hold, and limits live there
badly. One property is missing.

## 8.2. Completeness and supremum

**Definition 8.3 (upper bound and supremum).** A set $A \subset \mathbb{R}$
is bounded above if there exists a $b$ with $x \le b$ for all $x \in A$;
such a $b$ is called an upper bound. **The supremum** $\sup A$ is the
smallest of the upper bounds.

**Definition 8.4 (the completeness axiom).** Every nonempty set of real
numbers bounded above has a supremum.

From completeness follow all the working theorems of analysis — the existence
of limits, the continuity of the exponent, the intermediate value theorem
(chapter 10).

> **Remark 8.5 (why $\mathbb{Q}$ is not complete).** In $\mathbb{Q}$ the
> completeness axiom is false: the set $A = \{x \in \mathbb{Q} : x^2 < 2\}$
> is nonempty and bounded above, but a supremum has nowhere to come from —
> $\sqrt{2}$ is not a fraction. Completeness is the property that separates
> $\mathbb{R}$ from $\mathbb{Q}$, and it, not algebra, is responsible for
> limits.

*Proof.* Let us check that $A$ has no smallest upper bound in
$\mathbb{Q}$. Let $q > 0$ and $q^2 < 2$. Put
$q' = \frac{2q+2}{q+2}$; then
$q' - q = \frac{2 - q^2}{q + 2} > 0$ and
$q'^2 - 2 = \frac{2(q^2 - 2)}{(q+2)^2} < 0$:
$q' \in A$ and $q' > q$, so $q$ is not an upper bound. Let
$q^2 > 2$: the number $q$ is an upper bound, but
$q'' = \frac{q^2 + 2}{2q}$ is positive, smaller than $q$ and also an
upper bound: $q$ is not the smallest. The case $q^2 = 2$ in
$\mathbb{Q}$ is impossible (the classical lemma on the incommensurability of
the square's diagonal with its side). ∎

**Ex. 8.1.** Prove that every nonempty set bounded below has an infimum —
apply Definition 8.4 to the set $-A$.

*Solution.* The set $B = \{-x : x \in A\}$ is nonempty and bounded above
(the bound $-a$, where $a$ is a lower bound of $A$). By Definition 8.4
$B$ has a supremum $s$; then $-s$ is the infimum of $A$. ∎

> **Historical note.** The discovery of the incommensurability of the
> square's diagonal with its side destroyed the Pythagorean belief that every
> magnitude is expressed by a ratio of integers. The theory that goes around
> this abyss was built by Eudoxus of Cnidus: compare magnitudes by which
> rational fractions are smaller than them and which are larger. Two
> millennia later Dedekind admitted that his cuts ideologically go back
> precisely to Eudoxus.

## How to study this chapter

In study mode (chapter 6) proofs and «Solutions» are folded: prove the
statement yourself first, then compare. Definitions 8.1–8.4 are clickable in
the cross-reference links of other chapters (chapter 5): finding where a term
is introduced is one click. Write remarks in your own words as annotations
(chapter 7).
