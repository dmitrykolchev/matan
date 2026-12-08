# Chapter 11. The derivative

**Definition 11.1 (derivative).** The derivative of a function $f$ at a point
$x_0$ is the limit $f'(x_0) = \lim_{h \to 0} \frac{f(x_0 + h) - f(x_0)}{h}$,
if this limit exists.

Geometrically the derivative is the slope of the tangent: the slope of the
secant when the second point is brought to the first. In the picture, the
curve $y = \frac{x^2}{2}$, the point $x_0$ and three dashed secants drawn
through it; as the second point approaches, their slopes converge to the
slope of the blue tangent — to $f'(x_0)$.

![Secants and the tangent](images/gs-slope.png)

**Theorem 11.2 (on the derivative and continuity).** If $f$ has a derivative
at $x_0$, then $f$ is continuous at $x_0$.

*Proof.*
$f(x_0 + h) - f(x_0) = \frac{f(x_0+h) - f(x_0)}{h} \cdot h$.
The first factor tends to $f'(x_0)$ by Definition 11.1, the second — to
zero; the product tends to zero, so $f(x_0 + h) \to f(x_0)$. ∎

> **Remark 11.3 (the converse).** Continuity does not imply a derivative:
> $|x|$ is continuous at zero, but has no derivative there — the left and
> right limits of the difference quotient are $-1$ and $1$.

The basic rules (linearity, product, chain) are derived straight from the
definition; for example, from Definition 11.1: $(x^n)' = n x^{n-1}$.

**Ex. 11.1.** Find the derivative of $f(x) = x^2$ by the definition and the
slope of the tangent at the point $x = 2$.

*Solution.*
$\frac{(x+h)^2 - x^2}{h} = \frac{2xh + h^2}{h} = 2x + h \to 2x$;
$f'(2) = 4$. The tangent at $x = 2$ has slope $4$. ∎

## How to study this chapter

Open the image full screen by click (chapter 4) and examine the secant; mark
mastered rules in the checklist (chapter 4); check the folded exercise
solutions after solving yourself (chapter 6).

- [ ] Derive $(x^3)' = 3x^2$ from Definition 11.1
- [ ] Give an example of a continuous function without a derivative
- [ ] Explain the tangent in one annotation
