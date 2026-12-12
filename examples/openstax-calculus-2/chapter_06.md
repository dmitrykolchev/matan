# Chapter 6. Power Series

## 6.0. Introduction


![If you win a lottery, do you get more money by taking a lump-sum payment or by accepting fixed payments over time? (credit: modification of work by Robert Huffstutter, Flickr)](images/CNX_Calc_Figure_10_00_001.jpg)

When winning a lottery, sometimes an individual has an option of receiving winnings in one lump-sum payment or receiving smaller payments over fixed time intervals. For example, you might have the option of receiving 20 million dollars today or receiving 1.5 million dollars each year for the next 20 years. Which is the better deal? Certainly 1.5 million dollars over 20 years is equivalent to 30 million dollars. However, receiving the 20 million dollars today would allow you to invest the money.

Alternatively, what if you were guaranteed to receive 1 million dollars every year indefinitely (extending to your heirs) or receive 20 million dollars today. Which would be the better deal? To answer these questions, you need to know how to use infinite series to calculate the value of periodic payments over time in terms of today’s dollars (see [Section 6.2](chapter_06.md#62-properties-of-power-series)).

An infinite series of the form $\sum_{n=0}^{\infty }{c}_{n}{x}^{n}$ is known as a power series. Since the terms contain the variable x, power series can be used to define functions. They can be used to represent given functions, but they are also important because they allow us to write functions that cannot be expressed any other way than as “infinite polynomials.” In addition, power series can be easily differentiated and integrated, thus being useful in solving differential equations and integrating complicated functions. An infinite series can also be truncated, resulting in a finite polynomial that we can use to approximate functional values. Power series have applications in a variety of fields, including physics, chemistry, biology, and economics. As we will see in this chapter, representing functions using power series allows us to solve mathematical problems that cannot be solved with other techniques.


## 6.1. Power Series and Functions


**Learning Objectives.**

- Identify a power series and provide examples of them.
- Determine the radius of convergence and interval of convergence of a power series.
- Use a power series to represent a function.

A power series is a type of series with terms involving a variable. More specifically, if the variable is *x*, then all the terms of the series involve powers of *x*. As a result, a power series can be thought of as an infinite polynomial. Power series are used to represent common functions and also to define new functions. In this section we define power series and show how to determine when a power series converges and when it diverges. We also show how to represent certain functions using power series.

### Form of a Power Series

A series of the form

$$\sum_{n=0}^{\infty }{c}_{n}{x}^{n}={c}_{0}+{c}_{1}x+{c}_{2}{x}^{2}+\cdots ,$$

where *x* is a variable and the coefficients *cₙ* are constants, is known as a *power series*. The series

$$1+x+{x}^{2}+\cdots =\sum_{n=0}^{\infty }{x}^{n}$$

is an example of a power series. Since this series is a geometric series with ratio $r=x,$ we know that it converges if $|x|<1$ and diverges if $|x|\ge 1.$

> **Definition.** A series of the form
> $$\sum_{n=0}^{\infty }{c}_{n}{x}^{n}={c}_{0}+{c}_{1}x+{c}_{2}{x}^{2}+\cdots$$
> is a power series centered at $x=0.$ A series of the form
> $$\sum_{n=0}^{\infty }{c}_{n}{(x-a)}^{n}={c}_{0}+{c}_{1}(x-a)+{c}_{2}{(x-a)}^{2}+\cdots$$
> is a power series centered at $x=a.$

To make this definition precise, we stipulate that ${x}^{0}=1$ and ${(x-a)}^{0}=1$ even when $x=0$ and $x=a,$ respectively.

The series

$$\sum_{n=0}^{\infty }\frac{{x}^{n}}{n\text{!}}=1+x+\frac{{x}^{2}}{2\text{!}}+\frac{{x}^{3}}{3\text{!}}+\cdots$$

and

$$\sum_{n=0}^{\infty }n\text{!}{x}^{n}=1+x+2\text{!}{x}^{2}+3\text{!}{x}^{3}+\cdots$$

are both power series centered at $x=0.$ The series

$$\sum_{n=0}^{\infty }\frac{{(x-2)}^{n}}{(n+1){3}^{n}}=1+\frac{x-2}{2\cdot  3}+\frac{{(x-2)}^{2}}{3\cdot  {3}^{2}}+\frac{{(x-2)}^{3}}{4\cdot  {3}^{3}}+\cdots$$

is a power series centered at $x=2.$

### Convergence of a Power Series

Since the terms in a power series involve a variable *x*, the series may converge for certain values of *x* and diverge for other values of *x*. For a power series centered at $x=a,$ the value of the series at $x=a$ is given by ${c}_{0}.$ Therefore, a power series always converges at its center. Some power series converge only at that value of *x*. Most power series, however, converge for more than one value of *x*. In that case, the power series either converges for all real numbers *x* or converges for all *x* in a finite interval. For example, the geometric series $\sum_{n=0}^{\infty }{x}^{n}$ converges for all *x* in the interval $(-1,1),$ but diverges for all *x* outside that interval. We now summarize these three possibilities for a general power series.

> **Convergence of a Power Series.** Consider the power series $\sum_{n=0}^{\infty }{c}_{n}{(x-a)}^{n}.$ The series satisfies exactly one of the following properties:
> 1. The series converges at $x=a$ and diverges for all $x\ne a.$
> 2. The series converges for all real numbers *x*.
> 3. There exists a real number $R>0$ such that the series converges if $|x-a|<R$ and diverges if $|x-a|>R.$ At the values *x* where $|x-a|=R,$ the series may converge or diverge.

#### Proof

Suppose that the power series is centered at $a=0.$ (For a series centered at a value of *a* other than zero, the result follows by letting $y=x-a$ and considering the series $\sum_{n=1}^{\infty }{c}_{n}{y}^{n}.)$ We must first prove the following fact:

If there exists a real number $d\ne 0$ such that $\sum_{n=0}^{\infty }{c}_{n}{d}^{n}$ converges, then the series $\sum_{n=0}^{\infty }{c}_{n}{x}^{n}$ converges absolutely for all *x* such that $|x|<|d|.$

Since $\sum_{n=0}^{\infty }{c}_{n}{d}^{n}$ converges, the *n*th term ${c}_{n}{d}^{n}\to 0$ as $n\to \infty .$ Therefore, there exists an integer *N* such that $|{c}_{n}{d}^{n}|\le 1$ for all $n\ge N.$ Writing

$$|{c}_{n}{x}^{n}|=|{c}_{n}{d}^{n}|{|\frac{x}{d}|}^{n},$$

we conclude that, for all $n\ge N,$

$$|{c}_{n}{x}^{n}|\le {|\frac{x}{d}|}^{n}.$$

The series

$$\sum_{n=N}^{\infty }{|\frac{x}{d}|}^{n}$$

is a geometric series that converges if $|\frac{x}{d}|<1.$ Therefore, by the comparison test, we conclude that $\sum_{n=N}^{\infty }{c}_{n}{x}^{n}$ also converges for $|x|<|d|.$ Since we can add a finite number of terms to a convergent series, we conclude that $\sum_{n=0}^{\infty }{c}_{n}{x}^{n}$ converges for $|x|<|d|.$

With this result, we can now prove the theorem. Consider the series

$$\sum_{n=0}^{\infty }{a}_{n}{x}^{n}$$

and let *S* be the set of real numbers for which the series converges. Suppose that the set $S=\{0\}.$ Then the series falls under case i. Suppose that the set *S* is the set of all real numbers. Then the series falls under case ii. Suppose that $S\ne \{0\}$ and *S* is not the set of real numbers. Then there exists a real number $x*\ne 0$ such that the series does not converge. Thus, the series cannot converge for any *x* such that $|x|>|x*|.$ Therefore, the set *S* must be a bounded set, which means that it must have a smallest upper bound. (This fact follows from the Least Upper Bound Property for the real numbers, which is beyond the scope of this text and is covered in real analysis courses.) Call that smallest upper bound *R*. Since $S\ne \{0\},$ the number $R>0.$ Therefore, the series converges for all *x* such that $|x|<R,$ and the series falls into case iii.

□

If a series $\sum_{n=0}^{\infty }{c}_{n}{(x-a)}^{n}$ falls into case iii. of Section 6.1, then the series converges for all *x* such that $|x-a|<R$ for some $R>0,$ and diverges for all *x* such that $|x-a|>R.$ The series may converge or diverge at the values *x* where $|x-a|=R.$ The set of values *x* for which the series $\sum_{n=0}^{\infty }{c}_{n}{(x-a)}^{n}$ converges is known as the *interval of convergence*. Since the series diverges for all values *x* where $|x-a|>R,$ the length of the interval is 2*R*, and therefore, the radius of the interval is *R*. The value *R* is called the *radius of convergence*. For example, since the series $\sum_{n=0}^{\infty }{x}^{n}$ converges for all values *x* in the interval $(-1,1)$ and diverges for all values *x* such that $|x|\ge 1,$ the interval of convergence of this series is $(-1,1).$ Since the length of the interval is 2, the radius of convergence is 1.

> **Definition.** Consider the power series $\sum_{n=0}^{\infty }{c}_{n}{(x-a)}^{n}.$ The set of real numbers *x* where the series converges is the interval of convergence. If there exists a real number $R>0$ such that the series converges for $|x-a|<R$ and diverges for $|x-a|>R,$ then *R* is the radius of convergence. If the series converges only at $x=a,$ we say the radius of convergence is $R=0.$ If the series converges for all real numbers *x*, we say the radius of convergence is $R=\infty$ (Figure 6.1).

![For a series $\sum_{n=0}^{\infty }{c}_{n}{(x-a)}^{n}$ graph (a) shows a radius of convergence at $R=0,$ graph (b) shows a radius of convergence at $R=\infty ,$ and graph (c) shows a radius of convergence at *R*. For graph (c) we note that the series may or may not converge at the endpoints $x=a+R$ and $x=a-R.$](images/CNX_Calc_Figure_10_01_004.jpg)

To determine the interval of convergence for a power series, we typically apply the ratio test. In Example 6.1, we show the three different possibilities illustrated in Figure 6.1.

**Example 6.1.** *Finding the Interval and Radius of Convergence.* For each of the following series, find the interval and radius of convergence.

1. $\sum_{n=0}^{\infty }\frac{{x}^{n}}{n\text{!}}$
2. $\sum_{n=0}^{\infty }n\text{!}{x}^{n}$
3. $\sum_{n=0}^{\infty }\frac{{(x-2)}^{n}}{(n+1){3}^{n}}$

**Solution.** 1. To check for convergence, apply the ratio test. We have
  $$\begin{matrix}rho & =\lim_{n\to \infty }|\frac{\frac{{x}^{n+1}}{(n+1)\text{!}}}{\frac{{x}^{n}}{n\text{!}}}|\\ & =\lim_{n\to \infty }|\frac{{x}^{n+1}}{(n+1)\text{!}}\cdot  \frac{n\text{!}}{{x}^{n}}|\\ & =\lim_{n\to \infty }|\frac{{x}^{n+1}}{(n+1)\cdot  n\text{!}}\cdot  \frac{n\text{!}}{{x}^{n}}|\\ & =\lim_{n\to \infty }|\frac{x}{n+1}|\\ & =|x|\lim_{n\to \infty }\frac{1}{n+1}\\ & =0<1\end{matrix}$$
  for all values of *x*. Therefore, the series converges for all real numbers *x*. The interval of convergence is $(-\infty ,\infty )$ and the radius of convergence is $R=\infty .$
2. Apply the ratio test. For $x\ne 0,$ we see that
  $$\begin{matrix}rho & =\lim_{n\to \infty }|\frac{(n+1)\text{!}{x}^{n+1}}{n\text{!}{x}^{n}}|\\ & =\lim_{n\to \infty }|(n+1)x|\\ & =|x|\lim_{n\to \infty }(n+1)\\ & =\infty .\end{matrix}$$
  Therefore, the series diverges for all $x\ne 0.$ Since the series is centered at $x=0,$ it must converge there, so the series converges only for $x=0.$ The interval of convergence is the single value $x=0$ and the radius of convergence is $R=0.$
3. In order to apply the ratio test, consider
  $$\begin{matrix}rho & =\lim_{n\to \infty }|\frac{\frac{{(x-2)}^{n+1}}{(n+2){3}^{n+1}}}{\frac{{(x-2)}^{n}}{(n+1){3}^{n}}}|\\ & =\lim_{n\to \infty }|\frac{{(x-2)}^{n+1}}{(n+2){3}^{n+1}}\cdot  \frac{(n+1){3}^{n}}{{(x-2)}^{n}}|\\ & =\lim_{n\to \infty }|\frac{(x-2)(n+1)}{3(n+2)}|\\ & =\frac{|x-2|}{3}.\end{matrix}$$
  The ratio $rho<1$ if $|x-2|<3.$ Since $|x-2|<3$ implies that $-3<x-2<3,$ the series converges absolutely if $-1<x<5.$ The ratio $rho>1$ if $|x-2|>3.$ Therefore, the series diverges if $x<-1$ or $x>5.$ The ratio test is inconclusive if $rho=1.$ The ratio $rho=1$ if and only if $x=-1$ or $x=5.$ We need to test these values of *x* separately. For $x=-1,$ the series is given by
  $$\sum_{n=0}^{\infty }\frac{{(-1)}^{n}}{n+1}=1-\frac{1}{2}+\frac{1}{3}-\frac{1}{4}+\cdots .$$
  Since this is the alternating harmonic series, it converges. Thus, the series converges at $x=-1.$ For $x=5,$ the series is given by
  $$\sum_{n=0}^{\infty }\frac{1}{n+1}=1+\frac{1}{2}+\frac{1}{3}+\frac{1}{4}+\cdots .$$
  This is the harmonic series, which is divergent. Therefore, the power series diverges at $x=5.$ We conclude that the interval of convergence is $[-1,5)$ and the radius of convergence is $R=3.$

**Checkpoint 6.1.** Find the interval and radius of convergence for the series $\sum_{n=1}^{\infty }\frac{{x}^{n}}{\sqrt{n}}.$

**Solution.** The interval of convergence is $[-1,1).$ The radius of convergence is $R=1.$

**Hint.** Apply the ratio test to check for absolute convergence.

### Representing Functions as Power Series

Being able to represent a function by an “infinite polynomial” is a powerful tool. Polynomial functions are the easiest functions to analyze, since they only involve the basic arithmetic operations of addition, subtraction, multiplication, and division. If we can represent a complicated function by an infinite polynomial, we can use the polynomial representation to differentiate or integrate it. In addition, we can use a truncated version of the polynomial expression to approximate values of the function. So, the question is, when can we represent a function by a power series?

Consider again the geometric series

$$1+x+{x}^{2}+{x}^{3}+\cdots =\sum_{n=0}^{\infty }{x}^{n}.$$

Recall that the geometric series

$$a+ar+a{r}^{2}+a{r}^{3}+\cdots$$

converges if and only if $|r|<1.$ In that case, it converges to $\frac{a}{1-r}.$ Therefore, if $|x|<1,$ the series in Example 6.3 converges to $\frac{1}{1-x}$ and we write

$$1+x+{x}^{2}+{x}^{3}+\cdots =\frac{1}{1-x}\;\text{for}\;|x|<1.$$

As a result, we are able to represent the function $f(x)=\frac{1}{1-x}$ by the power series

$$1+x+{x}^{2}+{x}^{3}+\cdots \;\text{when}\;|x|<1.$$

We now show graphically how this series provides a representation for the function $f(x)=\frac{1}{1-x}$ by comparing the graph of *f* with the graphs of several of the partial sums of this infinite series.

**Example 6.2.** *Graphing a Function and Partial Sums of its Power Series.* Sketch a graph of $f(x)=\frac{1}{1-x}$ and the graphs of the corresponding partial sums ${S}_{N}(x)=\sum_{n=0}^{N}{x}^{n}$ for $N=2,4,6$ on the interval $(-1,1).$ Comment on the approximation ${S}_{N}$ as *N* increases.

**Solution.** From the graph in Figure 6.2 you see that as *N* increases, ${S}_{N}$ becomes a better approximation for $f(x)=\frac{1}{1-x}$ for *x* in the interval $(-1,1).$

![The graph shows a function and three approximations of it by partial sums of a power series.](images/CNX_Calc_Figure_10_01_002.jpg)

**Checkpoint 6.2.** Sketch a graph of $f(x)=\frac{1}{1-{x}^{2}}$ and the corresponding partial sums ${S}_{N}(x)=\sum_{n=0}^{N}{x}^{2n}$ for $N=2,4,6$ on the interval $(-1,1).$

**Solution.**

![This figure is the graph of y = 1/(1-x^2), which is a curve concave up, symmetrical about the y axis. Also on this graph are three partial sums of the function, S sub 6, S sub 4, and S sub 2. These curves, in order, gradually become flatter.](images/CNX_Calc_Figure_10_01_003.jpg)

**Hint.** ${S}_{N}(x)=1+{x}^{2}+\cdots +{x}^{2N}=\frac{1-{x}^{2(N+1)}}{1-{x}^{2}}$

Next we consider functions involving an expression similar to the sum of a geometric series and show how to represent these functions using power series.

**Example 6.3.** *Representing a Function with a Power Series.* Use a power series to represent each of the following functions $f.$ Find the interval of convergence.

1. $f(x)=\frac{1}{1+{x}^{3}}$
2. $f(x)=\frac{{x}^{2}}{4-{x}^{2}}$

**Solution.** 1. You should recognize this function *f* as the sum of a geometric series, because
  $$\frac{1}{1+{x}^{3}}=\frac{1}{1-(-{x}^{3})}.$$
  Using the fact that, for $|r|<1,\frac{a}{1-r}$ is the sum of the geometric series
  $$\sum_{n=0}^{\infty }a{r}^{n}=a+ar+a{r}^{2}+\cdots ,$$
  we see that, for $|-{x}^{3}|<1,$
  $$\begin{matrix}\frac{1}{1+{x}^{3}} & =\frac{1}{1-(-{x}^{3})}\\ & =\sum_{n=0}^{\infty }{(-{x}^{3})}^{n}\\ & =1-{x}^{3}+{x}^{6}-{x}^{9}+\cdots .\end{matrix}$$
  Since this series converges if and only if $|-{x}^{3}|<1,$ the interval of convergence is $(-1,1),$ and we have
  $$\frac{1}{1+{x}^{3}}=1-{x}^{3}+{x}^{6}-{x}^{9}+\cdots \;\text{for}\;|x|<1.$$
2. This function is not in the exact form of a sum of a geometric series. However, with a little algebraic manipulation, we can relate *f* to a geometric series. By factoring 4 out of the two terms in the denominator, we obtain
  $$\begin{matrix}\frac{{x}^{2}}{4-{x}^{2}} & =\frac{{x}^{2}}{4(1-\frac{{x}^{2}}{4})}\\ & =\frac{{x}^{2}}{4(1-{(\frac{x}{2})}^{2})}.\end{matrix}$$
  Therefore, we have
  $$\begin{matrix}\frac{{x}^{2}}{4-{x}^{2}} & =\frac{{x}^{2}}{4(1-{(\frac{x}{2})}^{2})}\\ & =\frac{\frac{{x}^{2}}{4}}{1-{(\frac{x}{2})}^{2}}\\ & =\sum_{n=0}^{\infty }\frac{{x}^{2}}{4}{(\frac{x}{2})}^{2n}.\end{matrix}$$
  The series converges as long as $|{(\frac{x}{2})}^{2}|<1$ (note that when $|{(\frac{x}{2})}^{2}|=1$ the series does not converge). Solving this inequality, we conclude that the interval of convergence is $(-2,2)$ and
  $$\begin{matrix}\frac{{x}^{2}}{4-{x}^{2}} & =\sum_{n=0}^{\infty }\frac{{x}^{2n+2}}{{4}^{n+1}}\\ & =\frac{{x}^{2}}{4}+\frac{{x}^{4}}{{4}^{2}}+\frac{{x}^{6}}{{4}^{3}}+\cdots \end{matrix}$$
  for $|x|<2.$

**Checkpoint 6.3.** Represent the function $f(x)=\frac{{x}^{3}}{2-x}$ using a power series and find the interval of convergence.

**Solution.** $\sum_{n=0}^{\infty }\frac{{x}^{n+3}}{{2}^{n+1}}$ with interval of convergence $(-2,2)$

**Hint.** Rewrite *f* in the form $f(x)=\frac{g(x)}{1-h(x)}$ for some functions *g* and *h*.

In the remaining sections of this chapter, we will show ways of deriving power series representations for many other functions, and how we can make use of these representations to evaluate, differentiate, and integrate various functions.

### Key Concepts

- For a power series centered at $x=a,$ one of the following three properties hold:
  1. The power series converges only at $x=a.$ In this case, we say that the radius of convergence is $R=0.$
  2. The power series converges for all real numbers *x*. In this case, we say that the radius of convergence is $R=\infty .$
  3. There is a real number *R* such that the series converges for $|x-a|<R$ and diverges for $|x-a|>R.$ In this case, the radius of convergence is *R*.
- If a power series converges on a finite interval, the series may or may not converge at the endpoints.
- The ratio test may often be used to determine the radius of convergence.
- The geometric series $\sum_{n=0}^{\infty }{x}^{n}=\frac{1}{1-x}$ for $|x|<1$ allows us to represent certain functions using geometric series.

### Key Equations

|  |  |
|---|---|
| **Power series centered at** $\mathbf{x=0}$ | $\sum_{n=0}^{\infty }{c}_{n}{x}^{n}={c}_{0}+{c}_{1}x+{c}_{2}{x}^{2}+\cdots$ |
| **Power series centered at** $\mathbf{x=a}$ | $\sum_{n=0}^{\infty }{c}_{n}{(x-a)}^{n}={c}_{0}+{c}_{1}(x-a)+{c}_{2}{(x-a)}^{2}+\cdots$ |

### Exercises

In the following exercises, state whether each statement is true, or give an example to show that it is false.

**1.** If $\sum_{n=1}^{\infty }{a}_{n}{x}^{n}$ converges, then ${a}_{n}{x}^{n}\to 0$ as $n\to \infty .$

**Solution.** True. If a series converges then its terms tend to zero.

**2.** $\sum_{n=1}^{\infty }{a}_{n}{x}^{n}$ converges at $x=0$ for any real numbers ${a}_{n}.$

**3.** Given any sequence ${a}_{n},$ there is always some $R>0,$ possibly very small, such that $\sum_{n=1}^{\infty }{a}_{n}{x}^{n}$ converges on $(-R,R).$

**Solution.** False. It would imply that ${a}_{n}{x}^{n}\to 0$ for $|x|<R.$ If ${a}_{n}={n}^{n},$ then ${a}_{n}{x}^{n}={(nx)}^{n}$ does not tend to zero for any $x\ne 0.$

**4.** If $\sum_{n=1}^{\infty }{a}_{n}{x}^{n}$ has radius of convergence $R>0$ and if $|{b}_{n}|\le |{a}_{n}|$ for all *n*, then the radius of convergence of $\sum_{n=1}^{\infty }{b}_{n}{x}^{n}$ is greater than or equal to *R*.

**5.** Suppose that $\sum_{n=0}^{\infty }{a}_{n}{(x-3)}^{n}$ converges at $x=6.$ At which of the following points might the series diverge? Use the fact that if $\sum {a}_{n}{(x-c)}^{n}$ converges at *x*, then it converges at any point closer to *c* than *x*.

1. $x=1$
2. $x=2$
3. $x=3$
4. $x=0$
5. $x=5.99$
6. $x=0.000001$

**Solution.** It must converge on $(0,6]$ and hence at: a. $x=1;$ b. $x=2;$ c. $x=3;$ d. $x=0;$ e. $x=5.99;$ and f. $x=0.000001.$

**6.** Suppose that $\sum_{n=0}^{\infty }{a}_{n}{(x+1)}^{n}$ converges at $x=-2.$
At which of the following points must the series also converge? Use the fact that if $\sum {a}_{n}{(x-c)}^{n}$ converges at *x*, then it converges at any point closer to *c* than *x*.

1. $x=2$
2. $x=-1$
3. $x=-3$
4. $x=0$
5. $x=0.99$
6. $x=0.000001$

In the following exercises, suppose that $|\frac{{a}_{n+1}}{{a}_{n}}|\to 1$ as $n\to \infty .$ Find the radius of convergence for each series.

**7.** $\sum_{n=0}^{\infty }{a}_{n}{2}^{n}{x}^{n}$

**Solution.** $|\frac{{a}_{n+1}{2}^{n+1}{x}^{n+1}}{{a}_{n}{2}^{n}{x}^{n}}|=2|x||\frac{{a}_{n+1}}{{a}_{n}}|\to 2|x|$ so $R=\frac{1}{2}$

**8.** $\sum_{n=0}^{\infty }\frac{{a}_{n}{x}^{n}}{{2}^{n}}$

**9.** $\sum_{n=0}^{\infty }\frac{{a}_{n}{pi}^{n}{x}^{n}}{{e}^{n}}$

**Solution.** $|\frac{{a}_{n+1}{(\frac{pi}{e})}^{n+1}{x}^{n+1}}{{a}_{n}{(\frac{pi}{e})}^{n}{x}^{n}}|=\frac{pi|x|}{e}|\frac{{a}_{n+1}}{{a}_{n}}|\to \frac{pi|x|}{e}$ so $R=\frac{e}{pi}$

**10.** $\sum_{n=0}^{\infty }\frac{{a}_{n}{(-1)}^{n}{x}^{n}}{{10}^{n}}$

**11.** $\sum_{n=0}^{\infty }{a}_{n}{(-1)}^{n}{x}^{2n}$

**Solution.** $|\frac{{a}_{n+1}{(-1)}^{n+1}{x}^{2n+2}}{{a}_{n}{(-1)}^{n}{x}^{2n}}|=|{x}^{2}||\frac{{a}_{n+1}}{{a}_{n}}|\to |{x}^{2}|$ so $R=1$

**12.** $\sum_{n=0}^{\infty }{a}_{n}{(-4)}^{n}{x}^{2n}$

In the following exercises, find the radius of convergence *R* and interval of convergence for $\sum {a}_{n}{x}^{n}$ with the given coefficients ${a}_{n}.$

**13.** $\sum_{n=1}^{\infty }\frac{{(2x)}^{n}}{n}$

**Solution.** ${a}_{n}=\frac{{2}^{n}}{n}$ so $\frac{{a}_{n+1}x}{{a}_{n}}\to 2x.$ so $R=\frac{1}{2}.$ When $x=\frac{1}{2}$ the series is harmonic and diverges. When $x=-\frac{1}{2}$ the series is alternating harmonic and converges. The interval of convergence is $I=[-\frac{1}{2},\frac{1}{2}).$

**14.** $\sum_{n=1}^{\infty }{(-1)}^{n}\frac{{x}^{n}}{\sqrt{n}}$

**15.** $\sum_{n=1}^{\infty }\frac{n{x}^{n}}{{2}^{n}}$

**Solution.** ${a}_{n}=\frac{n}{{2}^{n}}$ so $\frac{{a}_{n+1}x}{{a}_{n}}\to \frac{x}{2}$ so $R=2.$ When $x=\pm 2$ the series diverges by the divergence test. The interval of convergence is $I=(-2,2).$

**16.** $\sum_{n=1}^{\infty }\frac{n{x}^{n}}{{e}^{n}}$

**17.** $\sum_{n=1}^{\infty }\frac{{n}^{2}{x}^{n}}{{2}^{n}}$

**Solution.** ${a}_{n}=\frac{{n}^{2}}{{2}^{n}}$ so $R=2.$ When $x=\pm 2$ the series diverges by the divergence test. The interval of convergence is $I=(-2,2).$

**18.** $\sum_{k=1}^{\infty }\frac{{k}^{e}{x}^{k}}{{e}^{k}}$

**19.** $\sum_{k=1}^{\infty }\frac{{pi}^{k}{x}^{k}}{{k}^{pi}}$

**Solution.** ${a}_{k}=\frac{{pi}^{k}}{{k}^{pi}}$ so $R=\frac{1}{pi}.$ When $x=\pm \frac{1}{pi}$ the series is an absolutely convergent *p*-series. The interval of convergence is $I=[-\frac{1}{pi},\frac{1}{pi}].$

**20.** $\sum_{n=1}^{\infty }\frac{{x}^{n}}{n\text{!}}$

**21.** $\sum_{n=1}^{\infty }\frac{{10}^{n}{x}^{n}}{n\text{!}}$

**Solution.** ${a}_{n}=\frac{{10}^{n}}{n\text{!}},\frac{{a}_{n+1}x}{{a}_{n}}=\frac{10x}{n+1}\to 0<1$ so the series converges for all *x* by the ratio test and $I=(-\infty ,\infty ).$

**22.** $\sum_{n=1}^{\infty }{(-1)}^{n}\frac{{x}^{n}}{\ln  \;(2n)}$

In the following exercises, find the radius of convergence of each series.

**23.** $\sum_{k=1}^{\infty }\frac{{(k\text{!})}^{2}{x}^{k}}{(2k)\text{!}}$

**Solution.** ${a}_{k}=\frac{{(k\text{!})}^{2}}{(2k)\text{!}}$ so $\frac{{a}_{k+1}}{{a}_{k}}=\frac{{(k+1)}^{2}}{(2k+2)(2k+1)}\to \frac{1}{4}$ so $R=4$

**24.** $\sum_{n=1}^{\infty }\frac{(2n)\text{!}{x}^{n}}{{n}^{2n}}$

**25.** $\sum_{k=1}^{\infty }\frac{k\text{!}}{1\cdot  3\cdot  5\cdots (2k-1)}{x}^{k}$

**Solution.** ${a}_{k}=\frac{k\text{!}}{1\cdot  3\cdot  5\cdots (2k-1)}$ so $\frac{{a}_{k+1}}{{a}_{k}}=\frac{k+1}{2k+1}\to \frac{1}{2}$ so $R=2$

**26.** $\sum_{k=1}^{\infty }\frac{2\cdot  4\cdot  6\cdots 2k}{(2k)\text{!}}{x}^{k}$

**27.** $\sum_{n=1}^{\infty }\frac{{x}^{n}}{(\begin{matrix}2n\\n\end{matrix})}$ where $(\begin{matrix}n\\k\end{matrix})=\frac{n\text{!}}{k\text{!}(n-k)\text{!}}$

**Solution.** ${a}_{n}=\frac{1}{(\begin{matrix}2n\\n\end{matrix})}$ so $\frac{{a}_{n+1}}{{a}_{n}}=\frac{{((n+1)\text{!})}^{2}}{(2n+2)\text{!}}\;\frac{2n\text{!}}{{(n\text{!})}^{2}}=\frac{{(n+1)}^{2}}{(2n+2)(2n+1)}\to \frac{1}{4}$ so $R=4$

**28.** $\sum_{n=1}^{\infty }{\sin  }^{2}n{x}^{n}$

In the following exercises, use the ratio test to determine the radius of convergence of each series.

**29.** $\sum_{n=1}^{\infty }\frac{{(n\text{!})}^{3}}{(3n)\text{!}}{x}^{n}$

**Solution.** $\frac{{a}_{n+1}}{{a}_{n}}=\frac{{(n+1)}^{3}}{(3n+3)(3n+2)(3n+1)}\to \frac{1}{27}$ so $R=27$

**30.** $\sum_{n=1}^{\infty }\frac{{2}^{3n}{(n\text{!})}^{3}}{(3n)\text{!}}{x}^{n}$

**31.** $\sum_{n=1}^{\infty }\frac{n\text{!}}{{n}^{n}}{x}^{n}$

**Solution.** ${a}_{n}=\frac{n\text{!}}{{n}^{n}}$ so $\frac{{a}_{n+1}}{{a}_{n}}=\frac{(n+1)\text{!}}{n\text{!}}\;\frac{{n}^{n}}{{(n+1)}^{n+1}}={(\frac{n}{n+1})}^{n}\to \frac{1}{e}$ so $R=e$

**32.** $\sum_{n=1}^{\infty }\frac{(2n)\text{!}}{{n}^{2n}}{x}^{n}$

In the following exercises, given that $\frac{1}{1-x}=\sum_{n=0}^{\infty }{x}^{n}$ with convergence in $(-1,1),$ find the power series for each function with the given center *a*, and identify its interval of convergence.

**33.** $f(x)=\frac{1}{x};a=1$ (*Hint:* $\frac{1}{x}=\frac{1}{1-(1-x)})$

**Solution.** $f(x)=\sum_{n=0}^{\infty }{(1-x)}^{n}$ on $I=(0,2)$

**34.** $f(x)=\frac{1}{1-{x}^{2}};a=0$

**35.** $f(x)=\frac{x}{1-{x}^{2}};a=0$

**Solution.** $\sum_{n=0}^{\infty }{x}^{2n+1}$ on $I=(-1,1)$

**36.** $f(x)=\frac{1}{1+{x}^{2}};a=0$

**37.** $f(x)=\frac{{x}^{2}}{1+{x}^{2}};a=0$

**Solution.** $\sum_{n=0}^{\infty }{(-1)}^{n}{x}^{2n+2}$ on $I=(-1,1)$

**38.** $f(x)=\frac{1}{2-x};a=1$

**39.** $f(x)=\frac{1}{1-2x};a=0.$

**Solution.** $\sum_{n=0}^{\infty }{2}^{n}{x}^{n}$ on $(-\frac{1}{2},\frac{1}{2})$

**40.** $f(x)=\frac{1}{1-4{x}^{2}};a=0$

**41.** $f(x)=\frac{{x}^{2}}{1-4{x}^{2}};a=0$

**Solution.** $\sum_{n=0}^{\infty }{4}^{n}{x}^{2n+2}$ on $(-\frac{1}{2},\frac{1}{2})$

**42.** $f(x)=\frac{{x}^{2}}{5-4x+{x}^{2}};a=2$

Use the next exercise to find the radius of convergence of the given series in the subsequent exercises.

**43.** Explain why, if ${|{a}_{n}|}^{1\text{/}n}\to r>0,$ then ${|{a}_{n}{x}^{n}|}^{1\text{/}n}\to |x|r<1$ whenever $|x|<\frac{1}{r}$ and, therefore, the radius of convergence of $\sum_{n=1}^{\infty }{a}_{n}{x}^{n}$ is $R=\frac{1}{r}.$

**Solution.** ${|{a}_{n}{x}^{n}|}^{1\text{/}n}={|{a}_{n}|}^{1\text{/}n}|x|\to |x|r$ as $n\to \infty$ and $|x|r<1$ when $|x|<\frac{1}{r}.$ Therefore, $\sum_{n=1}^{\infty }{a}_{n}{x}^{n}$ converges when $|x|<\frac{1}{r}$ by the *n*th root test.

**44.** $\sum_{n=1}^{\infty }\frac{{x}^{n}}{{n}^{n}}$

**45.** $\sum_{k=1}^{\infty }{(\frac{k-1}{2k+3})}^{k}{x}^{k}$

**Solution.** ${a}_{k}={(\frac{k-1}{2k+3})}^{k}$ so ${({a}_{k})}^{1\text{/}k}\to \frac{1}{2}<1$ so $R=2$

**46.** $\sum_{k=1}^{\infty }{(\frac{2{k}^{2}-1}{{k}^{2}+3})}^{k}{x}^{k}$

**47.** $\sum_{n=1}^{\infty }{a}_{n}={({n}^{1\text{/}n}-1)}^{n}{x}^{n}$

**Solution.** ${a}_{n}={({n}^{1\text{/}n}-1)}^{n}$ so ${({a}_{n})}^{1\text{/}n}\to 0$ so $R=\infty$

**48.** Suppose that $p(x)=\sum_{n=0}^{\infty }{a}_{n}{x}^{n}$ such that ${a}_{n}=0$ if *n* is even. Explain why $p(x)=-p(-x).$

**49.** Suppose that $p(x)=\sum_{n=0}^{\infty }{a}_{n}{x}^{n}$ such that ${a}_{n}=0$ if *n* is odd. Explain why $p(x)=p(-x).$

**Solution.** We can rewrite $p(x)=\sum_{n=0}^{\infty }{a}_{2n+1}{x}^{2n+1}$ and $p(x)=p(-x)$ since only even powers of $x$ remain, $p(x)$ is an even function, for which, by definition $p(x)=p(-x)$.

**50.** Suppose that $p(x)=\sum_{n=0}^{\infty }{a}_{n}{x}^{n}$ converges on $(-1,1].$
Find the interval of convergence of $p(Ax).$

**51.** Suppose that $p(x)=\sum_{n=0}^{\infty }{a}_{n}{x}^{n}$ converges on $(-1,1].$ Find the interval of convergence of $p(2x-1).$

**Solution.** If $x\in [0,1],$ then $y=2x-1\in [-1,1]$ so $p(2x-1)=p(y)=\sum_{n=0}^{\infty }{a}_{n}{y}^{n}$ converges.

In the following exercises, suppose that $p(x)=\sum_{n=0}^{\infty }{a}_{n}{x}^{n}$ satisfies $\lim_{n\to \infty }\frac{{a}_{n+1}}{{a}_{n}}=1$ where ${a}_{n}\ge 0$ for each *n*. State whether each series converges on the full interval $(-1,1),$ or if there is not enough information to draw a conclusion. Use the comparison test when appropriate.

**52.** $\sum_{n=0}^{\infty }{a}_{n}{x}^{2n}$

**53.** $\sum_{n=0}^{\infty }{a}_{2n}{x}^{2n}$

**Solution.** Converges on $(-1,1)$ by the ratio test

**54.** $\sum_{n=0}^{\infty }{a}_{2n}{x}^{n}\;(Hint\text{:}\;x=\pm \sqrt{{x}^{2}})$

**55.** $\sum_{n=0}^{\infty }{a}_{{n}^{2}}{x}^{{n}^{2}}$ (*Hint:* Let ${b}_{k}={a}_{k}$ if $k={n}^{2}$ for some *n*, otherwise ${b}_{k}=0.)$

**Solution.** Consider the series $\sum {b}_{k}{x}^{k}$ where ${b}_{k}={a}_{k}$ if $k={n}^{2}$ and ${b}_{k}=0$ otherwise. Then ${b}_{k}\le {a}_{k}$ and so the series converges on $(-1,1)$ by the comparison test.

**56.** Suppose that $p(x)$ is a polynomial of degree *N*. Find the radius and interval of convergence of $\sum_{n=1}^{\infty }p(n){x}^{n}.$

**57.** **[T]** Plot the graphs of $\frac{1}{1-x}$ and of the partial sums ${S}_{N}=\sum_{n=0}^{N}{x}^{n}$ for $n=10,20,30$ on the interval $[-0.99,0.99].$ Comment on the approximation of $\frac{1}{1-x}$ by ${S}_{N}$ near $x=-1$ and near $x=1$ as *N* increases.

**Solution.**

![This figure is the graph of y = 1/(1-x), which is an increasing curve with vertical asymptote at 1.](images/CNX_Calc_Figure_10_01_201.jpg)

The approximation is more accurate near $x=-1.$ The partial sums follow $\frac{1}{1-x}$ more closely as *N* increases but are never accurate near $x=1$ since the series diverges there.

**58.** **[T]** Plot the graphs of $-\ln  \;(1-x)$ and of the partial sums ${S}_{N}=\sum_{n=1}^{N}\frac{{x}^{n}}{n}$ for $n=10,50,100$ on the interval $[-0.99,0.99].$ Comment on the behavior of the sums near $x=-1$ and near $x=1$ as *N* increases.

**59.** **[T]** Plot the graphs of the partial sums ${S}_{n}=\sum_{n=1}^{N}\frac{{x}^{n}}{{n}^{2}}$ for $n=10,50,100$ on the interval $[-0.99,0.99].$ Comment on the behavior of the sums near $x=-1$ and near $x=1$ as *N* increases.

**Solution.**

![This figure is the graph of y = -ln(1-x) which is an increasing curve passing through the origin.](images/CNX_Calc_Figure_10_01_203.jpg)

The approximation appears to stabilize quickly near both $x=\pm 1.$

**60.** **[T]** Plot the graphs of the partial sums ${S}_{N}=\sum_{n=1}^{N}\sin  \;n{x}^{n}$ for $n=10,50,100$ on the interval $[-0.99,0.99].$ Comment on the behavior of the sums near $x=-1$ and near $x=1$ as *N* increases.

**61.** **[T]** Plot the graphs of the partial sums ${S}_{N}=\sum_{n=0}^{N}{(-1)}^{n}\frac{{x}^{2n+1}}{(2n+1)\text{!}}$ for $n=3,5,10$ on the interval $[-2pi,2pi].$ Comment on how these plots approximate $\sin  \;x$ as *N* increases.

**Solution.**

![This figure is the graph of the partial sums of (-1)^n times x^(2n+1) divided by (2n+1)! For n=3,5,10. The curves approximate the sine curve close to the origin and then separate as the curves move away from the origin.](images/CNX_Calc_Figure_10_01_205.jpg)

The polynomial curves have roots close to those of $\sin  \;x$ up to their degree and then the polynomials diverge from $\sin  \;x.$

**62.** **[T]** Plot the graphs of the partial sums ${S}_{N}=\sum_{n=0}^{N}{(-1)}^{n}\frac{{x}^{2n}}{(2n)\text{!}}$ for $n=3,5,10$ on the interval $[-2pi,2pi].$ Comment on how these plots approximate $\cos  \;x$ as *N* increases.

### Key Terms

- **interval of convergence** — the set of real numbers *x* for which a power series converges
- **power series** — a series of the form $\sum_{n=0}^{\infty }{c}_{n}{x}^{n}$ is a power series centered at $x=0\text{;}$ a series of the form $\sum_{n=0}^{\infty }{c}_{n}{(x-a)}^{n}$ is a power series centered at $x=a$
- **radius of convergence** — if there exists a real number $R>0$ such that a power series centered at $x=a$ converges for $|x-a|<R$ and diverges for $|x-a|>R,$ then *R* is the radius of convergence; if the power series only converges at $x=a,$ the radius of convergence is $R=0\text{;}$ if the power series converges for all real numbers *x*, the radius of convergence is $R=\infty$


## 6.2. Properties of Power Series


**Learning Objectives.**

- Combine power series by addition or subtraction.
- Create a new power series by multiplication by a power of the variable or a constant, or by substitution.
- Multiply two power series together.
- Differentiate and integrate power series term-by-term.

In the preceding section on power series and functions we showed how to represent certain functions using power series. In this section we discuss how power series can be combined, differentiated, or integrated to create new power series. This capability is particularly useful for a couple of reasons. First, it allows us to find power series representations for certain elementary functions, by writing those functions in terms of functions with known power series. For example, given the power series representation for $f(x)=\frac{1}{1-x},$ we can find a power series representation for ${f}^{\prime }(x)=\frac{1}{{(1-x)}^{2}}.$ Second, being able to create power series allows us to define new functions that cannot be written in terms of elementary functions. This capability is particularly useful for solving differential equations for which there is no solution in terms of elementary functions.

### Combining Power Series

If we have two power series with the same interval of convergence, we can add or subtract the two series to create a new power series, also with the same interval of convergence. Similarly, we can multiply a power series by a power of *x* or evaluate a power series at ${x}^{m}$ for a positive integer *m* to create a new power series. Being able to do this allows us to find power series representations for certain functions by using power series representations of other functions. For example, since we know the power series representation for $f(x)=\frac{1}{1-x},$ we can find power series representations for related functions, such as

$$y=\frac{3x}{1-{x}^{2}}\;\text{and}\;y=\frac{1}{(x-1)(x-3)}.$$

In Section 6.2 we state results regarding addition or subtraction of power series, composition of a power series, and multiplication of a power series by a power of the variable. For simplicity, we state the theorem for power series centered at $x=0.$ Similar results hold for power series centered at $x=a.$

> **Combining Power Series.** Suppose that the two power series $\sum_{n=0}^{\infty }{c}_{n}{x}^{n}$ and $\sum_{n=0}^{\infty }{d}_{n}{x}^{n}$ converge to the functions *f* and *g*, respectively, on a common interval *I*.
> 1. The power series $\sum_{n=0}^{\infty }({c}_{n}{x}^{n}\pm {d}_{n}{x}^{n})$ converges to $f\pm g$ on *I*.
> 2. For any integer $m\ge 0$ and any real number *b*, the power series $\sum_{n=0}^{\infty }b{x}^{m}{c}_{n}{x}^{n}$ converges to $b{x}^{m}f(x)$ on *I*.
> 3. For any integer $m\ge 0$ and any real number *b*, the series $\sum_{n=0}^{\infty }{c}_{n}{(b{x}^{m})}^{n}$ converges to $f(b{x}^{m})$ for all *x* such that $b{x}^{m}$ is in *I*.

#### Proof

We prove i. in the case of the series $\sum_{n=0}^{\infty }({c}_{n}{x}^{n}+{d}_{n}{x}^{n}).$ Suppose that $\sum_{n=0}^{\infty }{c}_{n}{x}^{n}$ and $\sum_{n=0}^{\infty }{d}_{n}{x}^{n}$ converge to the functions *f* and *g*, respectively, on the interval *I*. Let *x* be a point in *I* and let ${S}_{N}(x)$ and ${T}_{N}(x)$ denote the *N*th partial sums of the series $\sum_{n=0}^{\infty }{c}_{n}{x}^{n}$ and $\sum_{n=0}^{\infty }{d}_{n}{x}^{n},$ respectively. Then the sequence $\{{S}_{N}(x)\}$ converges to $f(x)$ and the sequence $\{{T}_{N}(x)\}$ converges to $g(x).$ Furthermore, the *N*th partial sum of $\sum_{n=0}^{\infty }({c}_{n}{x}^{n}+{d}_{n}{x}^{n})$ is

$$\begin{matrix}\sum_{n=0}^{N}({c}_{n}{x}^{n}+{d}_{n}{x}^{n}) & =\sum_{n=0}^{N}{c}_{n}{x}^{n}+\sum_{n=0}^{N}{d}_{n}{x}^{n}\\ & ={S}_{N}(x)+{T}_{N}(x).\end{matrix}$$

Because

$$\begin{matrix}\lim_{N\to \infty }({S}_{N}(x)+{T}_{N}(x)) & =\lim_{N\to \infty }{S}_{N}(x)+\lim_{N\to \infty }{T}_{N}(x)\\ & =f(x)+g(x),\end{matrix}$$

we conclude that the series $\sum_{n=0}^{\infty }({c}_{n}{x}^{n}+{d}_{n}{x}^{n})$ converges to $f(x)+g(x) \text{on} I.$

□

We examine products of power series in a later theorem. First, we show several applications of Section 6.2 and how to find the interval of convergence of a power series given the interval of convergence of a related power series.

**Example 6.4.** *Combining Power Series.* Suppose that $\sum_{n=0}^{\infty }{a}_{n}{x}^{n}$ is a power series whose interval of convergence is $(-1,1),$ and suppose that $\sum_{n=0}^{\infty }{b}_{n}{x}^{n}$ is a power series whose interval of convergence is $(-2,2).$

1. Find the interval of convergence of the series $\sum_{n=0}^{\infty }({a}_{n}{x}^{n}+{b}_{n}{x}^{n}).$
2. Find the interval of convergence of the series $\sum_{n=0}^{\infty }{a}_{n}{3}^{n}{x}^{n}.$

**Solution.** 1. Since the interval $(-1,1)$ is a common interval of convergence of the series $\sum_{n=0}^{\infty }{a}_{n}{x}^{n}$ and $\sum_{n=0}^{\infty }{b}_{n}{x}^{n},$ the interval of convergence of the series $\sum_{n=0}^{\infty }({a}_{n}{x}^{n}+{b}_{n}{x}^{n})$ is $(-1,1).$
2. Since $\sum_{n=0}^{\infty }{a}_{n}{x}^{n}$ is a power series centered at zero with radius of convergence 1, it converges for all *x* in the interval $(-1,1).$ By Section 6.2, the series
  $$\sum_{n=0}^{\infty }{a}_{n}{3}^{n}{x}^{n}=\sum_{n=0}^{\infty }{a}_{n}{(3x)}^{n}$$
  converges if 3*x* is in the interval $(-1,1).$ Therefore, the series converges for all *x* in the interval $(-\frac{1}{3},\frac{1}{3}).$

**Checkpoint 6.4.** Suppose that $\sum_{n=0}^{\infty }{a}_{n}{x}^{n}$ has an interval of convergence of $(-1,1).$ Find the interval of convergence of $\sum_{n=0}^{\infty }{a}_{n}{(\frac{x}{2})}^{n}.$

**Solution.** Interval of convergence is $(-2,2).$

**Hint.** Find the values of *x* such that $\frac{x}{2}$ is in the interval $(-1,1).$

In the next example, we show how to use Section 6.2 and the power series for a function *f* to construct power series for functions related to *f*. Specifically, we consider functions related to the function $f(x)=\frac{1}{1-x}$ and we use the fact that

$$\frac{1}{1-x}=\sum_{n=0}^{\infty }{x}^{n}=1+x+{x}^{2}+{x}^{3}+\cdots$$

for $|x|<1.$

**Example 6.5.** *Constructing Power Series from Known Power Series.* Use the power series representation for $f(x)=\frac{1}{1-x}$ combined with Section 6.2 to construct a power series for each of the following functions. Find the interval of convergence of the power series.

1. $f(x)=\frac{3x}{1+{x}^{2}}$
2. $f(x)=\frac{1}{(x-1)(x-3)}$

**Solution.** 1. First write $f(x)$ as
  $$f(x)=3x(\frac{1}{1-(-{x}^{2})}).$$
  Using the power series representation for $f(x)=\frac{1}{1-x}$ and parts ii. and iii. of Section 6.2, we find that a power series representation for *f* is given by
  $$\sum_{n=0}^{\infty }3x{(-{x}^{2})}^{n}=\sum_{n=0}^{\infty }3{(-1)}^{n}{x}^{2n+1}.$$
  Since the interval of convergence of the series for $\frac{1}{1-x}$ is $(-1,1),$ the interval of convergence for this new series is the set of real numbers *x* such that $|{x}^{2}|<1.$ Therefore, the interval of convergence is $(-1,1).$
2. To find the power series representation, use partial fractions to write $f(x)=\frac{1}{(x-1)(x-3)}$ as the sum of two fractions. We have
  $$\begin{matrix}\frac{1}{(x-1)(x-3)} & =\frac{-1\text{/}2}{x-1}+\frac{1\text{/}2}{x-3}\\ & =\frac{1\text{/}2}{1-x}-\frac{1\text{/}2}{3-x}\\ & =\frac{1\text{/}2}{1-x}-\frac{1\text{/}6}{1-\frac{x}{3}}.\end{matrix}$$
  First, using part ii. of Section 6.2, we obtain
  $$\frac{1\text{/}2}{1-x}=\sum_{n=0}^{\infty }\frac{1}{2}{x}^{n}\;\text{for}\;|x|<1.$$
  Then, using parts ii. and iii. of Section 6.2, we have
  $$\frac{1\text{/}6}{1-x\text{/}3}=\sum_{n=0}^{\infty }\frac{1}{6}{(\frac{x}{3})}^{n}\;\text{for}\;|x|<3.$$
  Since we are combining these two power series, the interval of convergence of the difference must be the smaller of these two intervals. Using this fact and part i. of Section 6.2, we have
  $$\frac{1}{(x-1)(x-3)}=\sum_{n=0}^{\infty }(\frac{1}{2}-\frac{1}{6\cdot  {3}^{n}}){x}^{n}$$
  where the interval of convergence is $(-1,1).$

**Checkpoint 6.5.** Use the series for $f(x)=\frac{1}{1-x}$ on $|x|<1$ to construct a series for $\frac{1}{(1-x)(x-2)}.$ Determine the interval of convergence.

**Solution.** $\sum_{n=0}^{\infty }(-1+\frac{1}{{2}^{n+1}}){x}^{n}.$ The interval of convergence is $(-1,1).$

**Hint.** Use partial fractions to rewrite $\frac{1}{(1-x)(x-2)}$ as the difference of two fractions.

In Example 6.5, we showed how to find power series for certain functions. In Example 6.6 we show how to do the opposite: given a power series, determine which function it represents.

**Example 6.6.** *Finding the Function Represented by a Given Power Series.* Consider the power series $\sum_{n=0}^{\infty }{2}^{n}{x}^{n}.$ Find the function *f* represented by this series. Determine the interval of convergence of the series.

**Solution.** Writing the given series as

$$\sum_{n=0}^{\infty }{2}^{n}{x}^{n}=\sum_{n=0}^{\infty }{(2x)}^{n},$$

we can recognize this series as the power series for

$$f(x)=\frac{1}{1-2x}.$$

Since this is a geometric series, the series converges if and only if $|2x|<1.$ Therefore, the interval of convergence is $(-\frac{1}{2},\frac{1}{2}).$

**Checkpoint 6.6.** Find the function represented by the power series $\sum_{n=0}^{\infty }\frac{1}{{3}^{n}}{x}^{n}.$ Determine its interval of convergence.

**Solution.** $f(x)=\frac{3}{3-x}.$ The interval of convergence is $(-3,3).$

**Hint.** Write $\frac{1}{{3}^{n}}{x}^{n}={(\frac{x}{3})}^{n}.$

Recall the questions posed in the chapter opener about which is the better way of receiving payouts from lottery winnings. We now revisit those questions and show how to use series to compare values of payments over time with a lump sum payment today. We will compute how much future payments are worth in terms of today’s dollars, assuming we have the ability to invest winnings and earn interest. The value of future payments in terms of today’s dollars is known as the *present value* of those payments.

**Example 6.7.** *Chapter Opener: Present Value of Future Winnings.* ![(credit: modification of work by Robert Huffstutter, Flickr)](images/CNX_Calc_Figure_10_02_001.jpg)

Suppose you win the lottery and are given the following three options: (1) Receive 20 million dollars today; (2) receive 1.5 million dollars per year over the next 20 years; or (3) receive 1 million dollars per year indefinitely (being passed on to your heirs). Which is the best deal, assuming that the annual interest rate is 5%? We answer this by working through the following sequence of questions.

1. How much is the 1.5 million dollars received annually over the course of 20 years worth in terms of today’s dollars, assuming an annual interest rate of 5%?
2. Use the answer to part a. to find a general formula for the present value of payments of *C* dollars received each year over the next *n* years, assuming an average annual interest rate *r*.
3. Find a formula for the present value if annual payments of *C* dollars continue indefinitely, assuming an average annual interest rate *r*.
4. Use the answer to part c. to determine the present value of 1 million dollars paid annually indefinitely.
5. Use your answers to parts a. and d. to determine which of the three options is best.

**Solution.** 1. Consider the payment of 1.5 million dollars made at the end of the first year. If you were able to receive that payment today instead of one year from now, you could invest that money and earn 5% interest. Therefore, the present value of that money *P*₁ satisfies ${P}_{1}(1+0.05)=1.5\;\text{million dollars}.$ We conclude that
  \[{P}_{1}=\frac{1.5}{1.05}=\]
  `$`\(1.429\;\text{million dollars}\text{.}\)
  Similarly, consider the payment of 1.5 million dollars made at the end of the second year. If you were able to receive that payment today, you could invest that money for two years, earning 5% interest, compounded annually. Therefore, the present value of that money *P*₂ satisfies ${P}_{2}{(1+0.05)}^{2}=1.5\;\text{million dollars}.$ We conclude that
  \[{P}_{2}=\frac{1.5}{{(1.05)}^{2}}=\]
  `$`\(1.361\;\text{million dollars}\text{.}\)
  The value of the future payments today is the sum of the present values ${P}_{1},{P}_{2},\dots ,{P}_{20}$ of each of those annual payments. The present value *Pₖ* satisfies
  $${P}_{k}=\frac{1.5}{{(1.05)}^{k}}.$$
  Therefore,
  $$\begin{matrix}P & =\frac{1.5}{1.05}+\frac{1.5}{{(1.05)}^{2}}+\cdots +\frac{1.5}{{(1.05)}^{20}}\\ & =18.693\;\text{million dollars}\text{.}\end{matrix}$$
2. Using the result from part a. we see that the present value *P* of *C* dollars paid annually over the course of *n* years, assuming an annual interest rate *r*, is given by
  $$P=\frac{C}{1+r}+\frac{C}{{(1+r)}^{2}}+\cdots +\frac{C}{{(1+r)}^{n}}\;\text{dollars}\text{.}$$
3. Using the result from part b. we see that the present value of an annuity that continues indefinitely is given by the infinite series
  $$P=\sum_{n=0}^{\infty }\frac{C}{{(1+r)}^{n+1}}.$$
  We can view the present value as a power series in *r*, which converges as long as $|\frac{1}{1+r}|<1.$ Since $r>0,$ this series converges. Rewriting the series as
  $$P=\frac{C}{(1+r)}\sum_{n=0}^{\infty }{(\frac{1}{1+r})}^{n},$$
  we recognize this series as the power series for
  $$f(r)=\frac{1}{1-(\frac{1}{1+r})}=\frac{1}{(\frac{r}{1+r})}=\frac{1+r}{r}.$$
  We conclude that the present value of this annuity is
  $$P=\frac{C}{1+r}\cdot  \frac{1+r}{r}=\frac{C}{r}.$$
4. From the result to part c. we conclude that the present value *P* of $C=1\;\text{million dollars}$ paid out every year indefinitely, assuming an annual interest rate $r=0.05,$ is given by
  $$P=\frac{1}{0.05}=20\;\text{million dollars}\text{.}$$
5. From part a. we see that receiving `$`1.5 million dollars over the course of 20 years is worth `$`18.693 million dollars in today’s dollars. From part d. we see that receiving `$`1 million dollars per year indefinitely is worth `$`20 million dollars in today’s dollars. Therefore, either receiving a lump-sum payment of `$`20 million dollars today or receiving `$`1 million dollars indefinitely have the same present value.

### Multiplication of Power Series

We can also create new power series by multiplying power series. Being able to multiply two power series provides another way of finding power series representations for functions.

The way we multiply them is similar to how we multiply polynomials. For example, suppose we want to multiply

$$\sum_{n=0}^{\infty }{c}_{n}{x}^{n}={c}_{0}+{c}_{1}x+{c}_{2}{x}^{2}+\cdots$$

and

$$\sum_{n=0}^{\infty }{d}_{n}{x}^{n}={d}_{0}+{d}_{1}x+{d}_{2}{x}^{2}+\cdots .$$

It appears that the product should satisfy

$$\begin{matrix}(\sum_{n=0}^{\infty }{c}_{n}{x}^{n})(\sum_{n=-0}^{\infty }{d}_{n}{x}^{n}) & =({c}_{0}+{c}_{1}x+{c}_{2}{x}^{2}+\cdots )\cdot  ({d}_{0}+{d}_{1}x+{d}_{2}{x}^{2}+\cdots )\\ & ={c}_{0}{d}_{0}+({c}_{1}{d}_{0}+{c}_{0}{d}_{1})\;x+({c}_{2}{d}_{0}+{c}_{1}{d}_{1}+{c}_{0}{d}_{2})\;{x}^{2}+\cdots .\end{matrix}$$

In Section 6.2, we state the main result regarding multiplying power series, showing that if $\sum_{n=0}^{\infty }{c}_{n}{x}^{n}$ and $\sum_{n=0}^{\infty }{d}_{n}{x}^{n}$ converge on a common interval *I*, then we can multiply the series in this way, and the resulting series also converges on the interval *I*.

> **Multiplying Power Series.** Suppose that the power series $\sum_{n=0}^{\infty }{c}_{n}{x}^{n}$ and $\sum_{n=0}^{\infty }{d}_{n}{x}^{n}$ converge to *f* and *g*, respectively, on a common interval *I*. Let
> $$\begin{matrix}{e}_{n} & ={c}_{0}{d}_{n}+{c}_{1}{d}_{n-1}+{c}_{2}{d}_{n-2}+\cdots +{c}_{n-1}{d}_{1}+{c}_{n}{d}_{0}\\ & =\sum_{k=0}^{n}{c}_{k}{d}_{n-k}.\end{matrix}$$
> Then
> $$(\sum_{n=0}^{\infty }{c}_{n}{x}^{n})(\sum_{n=0}^{\infty }{d}_{n}{x}^{n})=\sum_{n=0}^{\infty }{e}_{n}{x}^{n}$$
> and
> $$\sum_{n=0}^{\infty }{e}_{n}{x}^{n}\;\text{converges to}\;f(x)\cdot  g(x)\;\text{on}\;I.$$
> The series $\sum_{n=0}^{\infty }{e}_{n}{x}^{n}$ is known as the Cauchy product of the series $\sum_{n=0}^{\infty }{c}_{n}{x}^{n}$ and $\sum_{n=0}^{\infty }{d}_{n}{x}^{n}.$

We omit the proof of this theorem, as it is beyond the level of this text and is typically covered in a more advanced course. We now provide an example of this theorem by finding the power series representation for

$$f(x)=\frac{1}{(1-x)(1-{x}^{2})}$$

using the power series representations for

$$y=\frac{1}{1-x}\;\text{and}\;y=\frac{1}{1-{x}^{2}}.$$

**Example 6.8.** *Multiplying Power Series.* Multiply the power series representation

$$\begin{matrix}\frac{1}{1-x} & =\sum_{n=0}^{\infty }{x}^{n}\\ & =1+x+{x}^{2}+{x}^{3}+\cdots \end{matrix}$$

for $|x|<1$ with the power series representation

$$\begin{matrix}\frac{1}{1-{x}^{2}} & =\sum_{n=0}^{\infty }{({x}^{2})}^{n}\\ & =1+{x}^{2}+{x}^{4}+{x}^{6}+\cdots \end{matrix}$$

for $|x|<1$ to construct a power series for $f(x)=\frac{1}{(1-x)(1-{x}^{2})}$ on the interval $(-1,1).$

**Solution.** We need to multiply

$$(1+x+{x}^{2}+{x}^{3}+\cdots )(1+{x}^{2}+{x}^{4}+{x}^{6}+\cdots ).$$

Writing out the first several terms, we see that the product is given by

$$\begin{matrix}(1+{x}^{2}+{x}^{4}+{x}^{6}+\cdots )+(x+{x}^{3}+{x}^{5}+{x}^{7}+\cdots )+({x}^{2}+{x}^{4}+{x}^{6}+{x}^{8}+\cdots )+({x}^{3}+{x}^{5}+{x}^{7}+{x}^{9}+\cdots )\\=1+x+(1+1){x}^{2}+(1+1){x}^{3}+(1+1+1){x}^{4}+(1+1+1){x}^{5}+\cdots \\=1+x+2{x}^{2}+2{x}^{3}+3{x}^{4}+3{x}^{5}+\cdots .\end{matrix}$$

Since the series for $y=\frac{1}{1-x}$ and $y=\frac{1}{1-{x}^{2}}$ both converge on the interval $(-1,1),$ the series for the product also converges on the interval $(-1,1).$

**Checkpoint 6.7.** Multiply the series $\frac{1}{1-x}=\sum_{n=0}^{\infty }{x}^{n}$ by itself to construct a series for $\frac{1}{(1-x)(1-x)}.$

**Solution.** $1+2x+3{x}^{2}+4{x}^{3}+\cdots$

**Hint.** Multiply the first few terms of $(1+x+{x}^{2}+{x}^{3}+\cdots )(1+x+{x}^{2}+{x}^{3}+\cdots ).$

### Differentiating and Integrating Power Series

Consider a power series $\sum_{n=0}^{\infty }{c}_{n}{x}^{n}={c}_{0}+{c}_{1}x+{c}_{2}{x}^{2}+\cdots$ that converges on some interval *I*, and let $f$ be the function defined by this series. Here we address two questions about $f.$

- Is $f$ differentiable, and if so, how do we determine the derivative ${f}^{\prime }?$
- How do we evaluate the indefinite integral $\int f(x)\;dx?$

We know that, for a polynomial with a finite number of terms, we can evaluate the derivative by differentiating each term separately. Similarly, we can evaluate the indefinite integral by integrating each term separately. Here we show that we can do the same thing for convergent power series. That is, if

$$f(x)=\sum_{n=0}^{\infty }{c}_{n}{x}^{n}={c}_{0}+{c}_{1}x+{c}_{2}{x}^{2}+\cdots$$

converges on some interval *I*, then

$${f}^{\prime }(x)={c}_{1}+2{c}_{2}x+3{c}_{3}{x}^{2}+\cdots$$

and

$$\int f(x)\;dx=C+{c}_{0}x+{c}_{1}\frac{{x}^{2}}{2}+{c}_{2}\frac{{x}^{3}}{3}+\cdots$$

converges on *I*. As noted below, behavior at the endpoints of the interval must be investigated individually.

Evaluating the derivative and indefinite integral in this way is called *term-by-term differentiation of a power series* and *term-by-term integration of a power series*, respectively. The ability to differentiate and integrate power series term-by-term also allows us to use known power series representations to find power series representations for other functions. For example, given the power series for $f(x)=\frac{1}{1-x},$ we can differentiate term-by-term to find the power series for ${f}^{\prime }(x)=\frac{1}{{(1-x)}^{2}}.$ Similarly, using the power series for $g(x)=\frac{1}{1+x},$ we can integrate term-by-term to find the power series for $G(x)=\ln  \;(1+x),$ an antiderivative of *g*. We show how to do this in Example 6.9 and Example 6.10. First, we state Section 6.2, which provides the main result regarding differentiation and integration of power series.

> **Term-by-Term Differentiation and Integration for Power Series.** Suppose that the power series $\sum_{n=0}^{\infty }{c}_{n}{(x-a)}^{n}$ converges on the interval $(a-R,a+R)$ for some $R>0.$ Let *f* be the function defined by the series
> $$\begin{matrix}f(x) & =\sum_{n=0}^{\infty }{c}_{n}{(x-a)}^{n}\\ & ={c}_{0}+{c}_{1}(x-a)+{c}_{2}{(x-a)}^{2}+{c}_{3}{(x-a)}^{3}+\cdots \end{matrix}$$
> for $|x-a|<R.$ Then *f* is differentiable on the interval $(a-R,a+R)$ and we can find ${f}^{\prime }$ by differentiating the series term-by-term:
> $$\begin{matrix}{f}^{\prime }(x) & =\sum_{n=1}^{\infty }n{c}_{n}{(x-a)}^{n-1}\\ & ={c}_{1}+2{c}_{2}(x-a)+3{c}_{3}{(x-a)}^{2}+\cdots \end{matrix}$$
> for $|x-a|<R.$ Also, to find $\int f(x)\;dx,$ we can integrate the series term-by-term. The resulting series converges on $(a-R,a+R),$ and we have
> $$\begin{matrix}\int f(x)\;dx & =C+\sum_{n=0}^{\infty }{c}_{n}\frac{{(x-a)}^{n+1}}{n+1}\\ & =C+{c}_{0}(x-a)+{c}_{1}\frac{{(x-a)}^{2}}{2}+{c}_{2}\frac{{(x-a)}^{3}}{3}+\cdots \end{matrix}$$
> for $|x-a|<R.$

The proof of this result is beyond the scope of the text and is omitted. Note that although Section 6.2 guarantees the same radius of convergence when a power series is differentiated or integrated term-by-term, it says nothing about what happens at the endpoints. It is possible that the differentiated and integrated power series have different behavior at the endpoints than does the original series. We see this behavior in the next examples.

**Example 6.9.** *Differentiating Power Series.* 1. Use the power series representation
  $$\begin{matrix}f(x) & =\frac{1}{1-x}\\ & =\sum_{n=0}^{\infty }{x}^{n}\\ & =1+x+{x}^{2}+{x}^{3}+\cdots \end{matrix}$$
  for $|x|<1$ to find a power series representation for
  $$g(x)=\frac{1}{{(1-x)}^{2}}$$
  on the interval $(-1,1).$ Determine whether the resulting series converges at the endpoints.
2. Use the result of part a. to evaluate the sum of the series $\sum_{n=0}^{\infty }\frac{n+1}{{4}^{n}}.$

**Solution.** 1. Since $g(x)=\frac{1}{{(1-x)}^{2}}$ is the derivative of $f(x)=\frac{1}{1-x},$ we can find a power series representation for *g* by differentiating the power series for *f* term-by-term. The result is
  $$\begin{matrix}g(x) & =\frac{1}{{(1-x)}^{2}}\\ & =\frac{d}{dx}(\frac{1}{1-x})\\ & =\sum_{n=0}^{\infty }\frac{d}{dx}({x}^{n})\\ & =\frac{d}{dx}(1+x+{x}^{2}+{x}^{3}+\cdots )\\ & =0+1+2x+3{x}^{2}+4{x}^{3}+\cdots \\ & =\sum_{n=0}^{\infty }(n+1){x}^{n}\end{matrix}$$
  for $|x|<1.$ Section 6.2 does not guarantee anything about the behavior of this series at the endpoints. Testing the endpoints by using the divergence test, we find that the series diverges at both endpoints $x=\pm 1.$ Note that this is the same result found in Example 6.8.
2. From part a. we know that
  $$\sum_{n=0}^{\infty }(n+1){x}^{n}=\frac{1}{{(1-x)}^{2}}.$$
  Therefore,
  $$\begin{matrix}\sum_{n=0}^{\infty }\frac{n+1}{{4}^{n}} & =\sum_{n=0}^{\infty }(n+1){(\frac{1}{4})}^{n}\\ & =\frac{1}{{(1-\frac{1}{4})}^{2}}\\ & =\frac{1}{{(\frac{3}{4})}^{2}}\\ & =\frac{16}{9}.\end{matrix}$$

**Checkpoint 6.8.** Differentiate the series $\frac{1}{{(1-x)}^{2}}=\sum_{n=0}^{\infty }(n+1){x}^{n}$ term-by-term to find a power series representation for $\frac{2}{{(1-x)}^{3}}$ on the interval $(-1,1).$

**Solution.** $\sum_{n=0}^{\infty }(n+2)(n+1){x}^{n}$

**Hint.** Write out the first several terms and apply the power rule.

**Example 6.10.** *Integrating Power Series.* For each of the following functions *f*, find a power series representation for *f* by integrating the power series for ${f}^{\prime }$ and find its interval of convergence.

1. $f(x)=\ln  \;(1+x)$
2. $f(x)={\tan  }^{-1}x$

**Solution.** 1. For $f(x)=\ln  \;(1+x),$ the derivative is ${f}^{\prime }(x)=\frac{1}{1+x}.$ We know that
  $$\begin{matrix}\frac{1}{1+x} & =\frac{1}{1-(-x)}\\ & =\sum_{n=0}^{\infty }{(-x)}^{n}\\ & =1-x+{x}^{2}-{x}^{3}+\cdots \end{matrix}$$
  for $|x|<1.$ To find a power series for $f(x)=\ln  \;(1+x),$ we integrate the series term-by-term.
  $$\begin{matrix}\int {f}^{\prime }(x)\;dx & =\int (1-x+{x}^{2}-{x}^{3}+\cdots )\;dx\\ & =C+x-\frac{{x}^{2}}{2}+\frac{{x}^{3}}{3}-\frac{{x}^{4}}{4}+\cdots \end{matrix}$$
  Since $f(x)=\ln  \;(1+x)$ is an antiderivative of $\frac{1}{1+x},$ it remains to solve for the constant *C*. Since $\ln  \;(1+0)=0,$ we have $C=0.$ Therefore, a power series representation for $f(x)=\ln  \;(1+x)$ is
  $$\begin{matrix}\ln  \;(1+x) & =x-\frac{{x}^{2}}{2}+\frac{{x}^{3}}{3}-\frac{{x}^{4}}{4}+\cdots \\ & =\sum_{n=1}^{\infty }{(-1)}^{n+1}\frac{{x}^{n}}{n}\end{matrix}$$
  for $|x|<1.$ Section 6.2 does not guarantee anything about the behavior of this power series at the endpoints. However, checking the endpoints, we find that at $x=1$ the series is the alternating harmonic series, which converges. Also, at $x=-1,$ the series is the harmonic series, which diverges. It is important to note that, even though this series converges at $x=1,$ Section 6.2 does not guarantee that the series actually converges to $\ln  \;(2).$ In fact, the series does converge to $\ln  \;(2),$ but showing this fact requires more advanced techniques. (Abel’s theorem, covered in more advanced texts, deals with this more technical point.) The interval of convergence is $(-1,1].$
2. The derivative of $f(x)={\tan  }^{-1}x$ is ${f}^{\prime }(x)=\frac{1}{1+{x}^{2}}.$ We know that
  $$\begin{matrix}\frac{1}{1+{x}^{2}} & =\frac{1}{1-(-{x}^{2})}\\ & =\sum_{n=0}^{\infty }{(-{x}^{2})}^{n}\\ & =1-{x}^{2}+{x}^{4}-{x}^{6}+\cdots \end{matrix}$$
  for $|x|<1.$ To find a power series for $f(x)={\tan  }^{-1}x,$ we integrate this series term-by-term.
  $$\begin{matrix}\int {f}^{\prime }(x)\;dx & =\int (1-{x}^{2}+{x}^{4}-{x}^{6}+\cdots )\;dx\\ & =C+x-\frac{{x}^{3}}{3}+\frac{{x}^{5}}{5}-\frac{{x}^{7}}{7}+\cdots \end{matrix}$$
  Since ${\tan  }^{-1}(0)=0,$ we have $C=0.$ Therefore, a power series representation for $f(x)={\tan  }^{-1}x$ is
  $$\begin{matrix}{\tan  }^{-1}x & =x-\frac{{x}^{3}}{3}+\frac{{x}^{5}}{5}-\frac{{x}^{7}}{7}+\cdots \\ & =\sum_{n=0}^{\infty }{(-1)}^{n}\frac{{x}^{2n+1}}{2n+1}\end{matrix}$$
  for $|x|<1.$ Again, Section 6.2 does not guarantee anything about the convergence of this series at the endpoints. However, checking the endpoints and using the alternating series test, we find that the series converges at $x=1$ and $x=-1.$ As discussed in part a., using Abel’s theorem, it can be shown that the series actually converges to ${\tan  }^{-1}(1)$ and ${\tan  }^{-1}(-1)$ at $x=1$ and $x=-1,$ respectively. Thus, the interval of convergence is $[-1,1].$

**Checkpoint 6.9.** Integrate the power series $\ln  \;(1+x)=\sum_{n=1}^{\infty }{(-1)}^{n+1}\frac{{x}^{n}}{n}$ term-by-term to evaluate $\int \ln  \;(1+x)\;dx.$

**Solution.** $\sum_{n=2}^{\infty }\frac{{(-1)}^{n}{x}^{n}}{n(n-1)}$

**Hint.** Use the fact that $\frac{{x}^{n+1}}{(n+1)n}$ is an antiderivative of $\frac{{x}^{n}}{n}.$

Up to this point, we have shown several techniques for finding power series representations for functions. However, how do we know that these power series are unique? That is, given a function *f* and a power series for *f* at *a*, is it possible that there is a different power series for *f* at *a* that we could have found if we had used a different technique? The answer to this question is no. This fact should not seem surprising if we think of power series as polynomials with an infinite number of terms. Intuitively, if

$${c}_{0}+{c}_{1}x+{c}_{2}{x}^{2}+\cdots ={d}_{0}+{d}_{1}x+{d}_{2}{x}^{2}+\cdots$$

for all values *x* in some open interval *I* about zero, then the coefficients *cₙ* should equal *dₙ* for $n\ge 0.$ We now state this result formally in Section 6.2.

> **Uniqueness of Power Series.** Let $\sum_{n=0}^{\infty }{c}_{n}{(x-a)}^{n}$ and $\sum_{n=0}^{\infty }{d}_{n}{(x-a)}^{n}$ be two convergent power series such that
> $$\sum_{n=0}^{\infty }{c}_{n}{(x-a)}^{n}=\sum_{n=0}^{\infty }{d}_{n}{(x-a)}^{n}$$
> for all *x* in an open interval containing *a*. Then ${c}_{n}={d}_{n}$ for all $n\ge 0.$

#### Proof

Let

$$\begin{matrix}f(x) & ={c}_{0}+{c}_{1}(x-a)+{c}_{2}{(x-a)}^{2}+{c}_{3}{(x-a)}^{3}+\cdots \\ & ={d}_{0}+{d}_{1}(x-a)+{d}_{2}{(x-a)}^{2}+{d}_{3}{(x-a)}^{3}+\cdots .\end{matrix}$$

Then $f(a)={c}_{0}={d}_{0}.$ By Section 6.2, we can differentiate both series term-by-term. Therefore,

$$\begin{matrix}{f}^{\prime }(x) & ={c}_{1}+2{c}_{2}(x-a)+3{c}_{3}{(x-a)}^{2}+\cdots \\ & ={d}_{1}+2{d}_{2}(x-a)+3{d}_{3}{(x-a)}^{2}+\cdots ,\end{matrix}$$

and thus, ${f}^{\prime }(a)={c}_{1}={d}_{1}.$ Similarly,

$$\begin{matrix}{f}^{\prime\prime }(x) & =2{c}_{2}+3\cdot  2{c}_{3}(x-a)+\cdots \\ & =2{d}_{2}+3\cdot  2{d}_{3}(x-a)+\cdots \end{matrix}$$

implies that ${f}^{\prime\prime }(a)=2{c}_{2}=2{d}_{2},$ and therefore, ${c}_{2}={d}_{2}.$ More generally, for any integer $n\ge 0,{f}^{(n)}(a)=n\text{!}{c}_{n}=n\text{!}{d}_{n},$ and consequently, ${c}_{n}={d}_{n}$ for all $n\ge 0.$

□

In this section we have shown how to find power series representations for certain functions using various algebraic operations, differentiation, or integration. At this point, however, we are still limited as to the functions for which we can find power series representations. Next, we show how to find power series representations for many more functions by introducing Taylor series.

### Key Concepts

- Given two power series $\sum_{n=0}^{\infty }{c}_{n}{x}^{n}$ and $\sum_{n=0}^{\infty }{d}_{n}{x}^{n}$ that converge to functions *f* and *g* on a common interval *I*, the sum and difference of the two series converge to $f\pm g,$ respectively, on *I*. In addition, for any real number *b* and integer $m\ge 0,$ the series $\sum_{n=0}^{\infty }b{x}^{m}{c}_{n}{x}^{n}$ converges to $b{x}^{m}f(x)$ and the series $\sum_{n=0}^{\infty }{c}_{n}{(b{x}^{m})}^{n}$ converges to $f(b{x}^{m})$ whenever *bxᵐ* is in the interval *I*.
- Given two power series that converge on an interval $(-R,R),$ the Cauchy product of the two power series converges on the interval $(-R,R).$
- Given a power series that converges to a function *f* on an interval $(-R,R),$ the series can be differentiated term-by-term and the resulting series converges to ${f}^{\prime }$ on $(-R,R).$ The series can also be integrated term-by-term and the resulting series converges to $\int f(x)\;dx$ on $(-R,R).$

### Exercises

**1.** If $f(x)=\sum_{n=0}^{\infty }\frac{{x}^{n}}{n\text{!}}$ and $g(x)=\sum_{n=0}^{\infty }{(-1)}^{n}\frac{{x}^{n}}{n\text{!}},$ find the power series of $\frac{1}{2}(f(x)+g(x))$ and of $\frac{1}{2}(f(x)-g(x)).$

**Solution.** $\frac{1}{2}(f(x)+g(x))=\sum_{n=0}^{\infty }\frac{{x}^{2n}}{(2n)\text{!}}$ and $\frac{1}{2}(f(x)-g(x))=\sum_{n=0}^{\infty }\frac{{x}^{2n+1}}{(2n+1)\text{!}}.$

**2.** If $C(x)=\sum_{n=0}^{\infty }\frac{{x}^{2n}}{(2n)\text{!}}$ and $S(x)=\sum_{n=0}^{\infty }\frac{{x}^{2n+1}}{(2n+1)\text{!}},$ find the power series of $C(x)+S(x)$ and of $C(x)-S(x).$

In the following exercises, use partial fractions to find the power series of each function.

**3.** $\frac{4}{(x-3)(x+1)}$

**Solution.** $\frac{4}{(x-3)(x+1)}=\frac{1}{x-3}-\frac{1}{x+1}=-\frac{1}{3(1-\frac{x}{3})}-\frac{1}{1-(-x)}=-\frac{1}{3}\sum_{n=0}^{\infty }{(\frac{x}{3})}^{n}-\sum_{n=0}^{\infty }{(-1)}^{n}{x}^{n}=\sum_{n=0}^{\infty }({(-1)}^{n+1}-\frac{1}{{3}^{n+1}}){x}^{n}$

**4.** $\frac{3}{(x+2)(x-1)}$

**5.** $\frac{5}{({x}^{2}+4)({x}^{2}-1)}$

**Solution.** $\frac{5}{({x}^{2}+4)({x}^{2}-1)}=\frac{1}{{x}^{2}-1}-\frac{1}{4}\;\frac{1}{1+{(\frac{x}{2})}^{2}}=-\sum_{n=0}^{\infty }{x}^{2n}-\frac{1}{4}\sum_{n=0}^{\infty }{(-1)}^{n}{(\frac{x}{2})}^{2n}=\sum_{n=0}^{\infty }(-1+(-1){\cdot  }^{n+1}\frac{1}{{2}^{n+2}}){x}^{2n}$

**6.** $\frac{30}{({x}^{2}+1)({x}^{2}-9)}$

In the following exercises, express each series as a rational function.

**7.** $\sum_{n=1}^{\infty }\frac{1}{{x}^{n}}$

**Solution.** $\frac{1}{x}\sum_{n=0}^{\infty }\frac{1}{{x}^{n}}=\frac{1}{x}\;\frac{1}{1-\frac{1}{x}}=\frac{1}{x-1}$

**8.** $\sum_{n=1}^{\infty }\frac{1}{{x}^{2n}}$

**9.** $\sum_{n=1}^{\infty }\frac{1}{{(x-3)}^{2n-1}}$

**Solution.** $\frac{1}{x-3}\;\frac{1}{1-\frac{1}{{(x-3)}^{2}}}=\frac{x-3}{{(x-3)}^{2}-1}$

**10.** $\sum_{n=1}^{\infty }(\frac{1}{{(x-3)}^{2n-1}}-\frac{1}{{(x-2)}^{2n-1}})$

The following exercises explore applications of annuities.

**11.** Calculate the present values *P* of an annuity in which `$`10,000 is to be paid out annually for a period of 20 years, assuming interest rates of $r=0.03,r=0.05,$ and $r=0.07.$

**Solution.** $P={P}_{1}+\cdots +{P}_{20}$ where ${P}_{k}=10,000\frac{1}{{(1+r)}^{k}}.$ Then $P=10,000\sum_{k=1}^{20}\frac{1}{{(1+r)}^{k}}=10,000\frac{1-{(1+r)}^{-20}}{r}.$ When $r=0.03,P\approx 10,000\;\times \;14.8775=148,775.$ When $r=0.05,P\approx 10,000\;\times \;12.4622=124,622.$ When $r=0.07,P\approx 105,940.$

**12.** Calculate the present values *P* of annuities in which `$`9,000 is to be paid out annually perpetually, assuming interest rates of $r=0.03,r=0.05$ and $r=0.07.$

**13.** Calculate the annual payouts *C* to be given for 20 years on annuities having present value `$`100,000 assuming respective interest rates of $r=0.03,r=0.05,$ and $r=0.07.$

**Solution.** In general, $P=\frac{C(1-{(1+r)}^{-N})}{r}$ for *N* years of payouts, or $C=\frac{Pr}{1-{(1+r)}^{-N}}.$ For $N=20$ and $P=100,000,$ one has $C=6721.57$ when $r=0.03;C=8024.26$ when $r=0.05;$ and $C\approx 9439.29$ when $r=0.07.$

**14.** Calculate the annual payouts *C* to be given perpetually on annuities having present value `$`100,000 assuming respective interest rates of $r=0.03,r=0.05,$ and $r=0.07.$

**15.** Suppose that an annuity has a present value $P=1\;\text{million dollars}.$ What interest rate *r* would allow for perpetual annual payouts of `$`50,000?

**Solution.** In general, $P=\frac{C}{r}.$ Thus, $r=\frac{C}{P}=5\;\times \;\frac{{10}^{4}}{{10}^{6}}=0.05.$

**16.** Suppose that an annuity has a present value $P=10\;\text{million dollars}\text{.}$ What interest rate *r* would allow for perpetual annual payouts of `$`100,000?

In the following exercises, express the sum of each power series in terms of geometric series, and then express the sum as a rational function.

**17.** $x+{x}^{2}-{x}^{3}+{x}^{4}+{x}^{5}-{x}^{6}+\cdots$ (*Hint:* Group powers *x*³ᵏ, ${x}^{3k-1},$ and ${x}^{3k-2}.)$

**Solution.** $(x+{x}^{2}-{x}^{3})(1+{x}^{3}+{x}^{6}+\cdots )=\frac{x+{x}^{2}-{x}^{3}}{1-{x}^{3}}$

**18.** $x+{x}^{2}-{x}^{3}-{x}^{4}+{x}^{5}+{x}^{6}-{x}^{7}-{x}^{8}+\cdots$ (*Hint:* Group powers *x*⁴ᵏ, ${x}^{4k-1},$ etc.)

**19.** $x-{x}^{2}-{x}^{3}+{x}^{4}-{x}^{5}-{x}^{6}+{x}^{7}-\cdots$ (*Hint:* Group powers *x*³ᵏ, ${x}^{3k-1},$ and ${x}^{3k-2}.)$

**Solution.** $(x-{x}^{2}-{x}^{3})(1+{x}^{3}+{x}^{6}+\cdots )=\frac{x-{x}^{2}-{x}^{3}}{1-{x}^{3}}$

**20.** $\frac{x}{2}+\frac{{x}^{2}}{4}-\frac{{x}^{3}}{8}+\frac{{x}^{4}}{16}+\frac{{x}^{5}}{32}-\frac{{x}^{6}}{64}+\cdots$ (*Hint:* Group powers ${(\frac{x}{2})}^{3k},{(\frac{x}{2})}^{3k-1},$ and ${(\frac{x}{2})}^{3k-2}.)$

In the following exercises, find the power series of $f(x)g(x)$ given *f* and *g* as defined.

**21.** $f(x)=2\sum_{n=0}^{\infty }{x}^{n},g(x)=\sum_{n=0}^{\infty }n{x}^{n}$

**Solution.** ${a}_{n}=2,{b}_{n}=n$ so ${c}_{n}=\sum_{k=0}^{n}{b}_{k}{a}_{n-k}=2\sum_{k=0}^{n}k=(n)(n+1)$ and $f(x)g(x)=\sum_{n=1}^{\infty }n(n+1){x}^{n}$

**22.** $f(x)=\sum_{n=1}^{\infty }{x}^{n},g(x)=\sum_{n=1}^{\infty }\frac{1}{n}{x}^{n}.$ Express the coefficients of $f(x)g(x)$ in terms of ${H}_{n}=\sum_{k=1}^{n}\frac{1}{k}.$

**23.** $f(x)=g(x)=\sum_{n=1}^{\infty }{(\frac{x}{2})}^{n}$

**Solution.** ${a}_{n}={b}_{n}={2}^{-n}$ so ${c}_{n}=\sum_{k=1}^{n-1}{b}_{k}{a}_{n-k}={2}^{-n}\sum_{k=1}^{n-1}1=\frac{n-1}{{2}^{n}}$ and $f(x)g(x)=\sum_{n=2}^{\infty }(n-1){(\frac{x}{2})}^{n}$

**24.** $f(x)=g(x)=\sum_{n=1}^{\infty }n{x}^{n}$

In the following exercises, differentiate the given series expansion of *f* term-by-term to obtain the corresponding series expansion for the derivative of *f*.

**25.** $f(x)=\frac{1}{1+x}=\sum_{n=0}^{\infty }{(-1)}^{n}{x}^{n}$

**Solution.** The derivative of $f$ is $-\frac{1}{{(1+x)}^{2}}=-\sum_{n=0}^{\infty }{(-1)}^{n}(n+1){x}^{n}.$

**26.** $f(x)=\frac{1}{1-{x}^{2}}=\sum_{n=0}^{\infty }{x}^{2n}$

In the following exercises, integrate the given series expansion of $f$ term-by-term from zero to *x* to obtain the corresponding series expansion for the indefinite integral of $f.$

**27.** $f(x)=\frac{2x}{{(1+{x}^{2})}^{2}}=\sum_{n=1}^{\infty }{(-1)}^{n}(2n){x}^{2n-1}$

**Solution.** The indefinite integral of $f$ is $-\frac{1}{1+{x}^{2}}=\sum_{n=0}^{\infty }{(-1)}^{n}{x}^{2n}.$

**28.** $f(x)=\frac{2x}{1+{x}^{2}}=2\sum_{n=0}^{\infty }{(-1)}^{n}{x}^{2n+1}$

In the following exercises, evaluate each infinite series by identifying it as the value of a derivative or integral of geometric series.

**29.** Evaluate $\sum_{n=1}^{\infty }\frac{n}{{2}^{n}}$ as ${f}^{\prime }(\frac{1}{2})$ where $f(x)=\sum_{n=0}^{\infty }{x}^{n}.$

**Solution.** $f(x)=\sum_{n=0}^{\infty }{x}^{n}=\frac{1}{1-x};{f}^{\prime }(\frac{1}{2})=\sum_{n=1}^{\infty }\frac{n}{{2}^{n-1}}={\frac{d}{dx}{(1-x)}^{-1}|}_{x=1\text{/}2}={\frac{1}{{(1-x)}^{2}}|}_{x=1\text{/}2}=4$ so $\sum_{n=1}^{\infty }\frac{n}{{2}^{n}}=2.$

**30.** Evaluate $\sum_{n=1}^{\infty }\frac{n}{{3}^{n}}$ as ${f}^{\prime }(\frac{1}{3})$ where $f(x)=\sum_{n=0}^{\infty }{x}^{n}.$

**31.** Evaluate $\sum_{n=2}^{\infty }\frac{n(n-1)}{{2}^{n}}$ as ${f}^{\prime\prime }(\frac{1}{2})$ where $f(x)=\sum_{n=0}^{\infty }{x}^{n}.$

**Solution.** $f(x)=\sum_{n=0}^{\infty }{x}^{n}=\frac{1}{1-x};{f}^{\prime\prime }(\frac{1}{2})=\sum_{n=2}^{\infty }\frac{n(n-1)}{{2}^{n-2}}={\frac{{d}^{2}}{d{x}^{2}}{(1-x)}^{-1}|}_{x=1\text{/}2}={\frac{2}{{(1-x)}^{3}}|}_{x=1\text{/}2}=16$ so $\sum_{n=2}^{\infty }\frac{n(n-1)}{{2}^{n}}=4.$

**32.** Evaluate $\sum_{n=0}^{\infty }\frac{{(-1)}^{n}}{2n+1}$ as ${\int }_{0}^{1}f(t)\;dt$ where $f(x)=\sum_{n=0}^{\infty }{(-1)}^{n}{x}^{2n}=\frac{1}{1+{x}^{2}}.$

In the following exercises, given that $\frac{1}{1-x}=\sum_{n=0}^{\infty }{x}^{n},$ use term-by-term differentiation or integration to find power series for each function centered at the given point.

**33.** $f(x)=\ln  \;x$ centered at $x=1$ (*Hint:* $x=1-(1-x))$

**Solution.** $\int \sum {(1-x)}^{n}dx=\int \sum {(-1)}^{n}{(x-1)}^{n}dx=\sum \frac{{(-1)}^{n}{(x-1)}^{n+1}}{n+1}$

**34.** $\ln  \;(1-x)$ at $x=0$

**35.** $\ln  \;(1-{x}^{2})$ at $x=0$

**Solution.** $-{\int }_{t=0}^{{x}^{2}}\frac{1}{1-t}dt=-\sum_{n=0}^{\infty }{\int }_{0}^{{x}^{2}}{t}^{n}dx-\sum_{n=0}^{\infty }\frac{{x}^{2(n+1)}}{n+1}=-\sum_{n=1}^{\infty }\frac{{x}^{2n}}{n}$

**36.** $f(x)=\frac{2x}{{(1-{x}^{2})}^{2}}$ at $x=0$

**37.** $f(x)={\tan  }^{-1}({x}^{2})$ at $x=0$

**Solution.** ${\int }_{0}^{{x}^{2}}\frac{dt}{1+{t}^{2}}=\sum_{n=0}^{\infty }{(-1)}^{n}{\int }_{0}^{{x}^{2}}{t}^{2n}dt={\sum_{n=0}^{\infty }{(-1)}^{n}\frac{{t}^{2n+1}}{2n+1}|}_{t=0}^{{x}^{2}}=\sum_{n=0}^{\infty }{(-1)}^{n}\frac{{x}^{4n+2}}{2n+1}$

**38.** $f(x)=\ln  \;(1+{x}^{2})$ at $x=0$

**39.** $f(x)={\int }_{0}^{x}\ln  \;tdt$ where $\ln  \;(x)=\sum_{n=1}^{\infty }{(-1)}^{n-1}\frac{{(x-1)}^{n}}{n}$

**Solution.** Term-by-term integration gives ${\int }_{0}^{x}\ln  \;tdt=\sum_{n=1}^{\infty }{(-1)}^{n-1}\frac{{(x-1)}^{n+1}}{n(n+1)}=\sum_{n=1}^{\infty }{(-1)}^{n-1}(\frac{1}{n}-\frac{1}{n+1}){(x-1)}^{n+1}=(x-1)\ln  \;x+\sum_{n=2}^{\infty }{(-1)}^{n}\frac{{(x-1)}^{n}}{n}=x\;\ln  \;x-x.$

**40.** **[T]** Evaluate the power series expansion $\ln  \;(1+x)=\sum_{n=1}^{\infty }{(-1)}^{n-1}\frac{{x}^{n}}{n}$ at $x=1$ to show that $\ln  \;(2)$ is the sum of the alternating harmonic series. Use the alternating series test to determine how many terms of the sum are needed to estimate $\ln  \;(2)$ accurate to within 0.001, and find such an approximation.

**41.** **[T]** Subtract the infinite series of $\ln  \;(1-x)$ from $\ln  \;(1+x)$ to get a power series for $\ln  \;(\frac{1+x}{1-x}).$ Evaluate at $x=\frac{1}{3}.$ What is the smallest *N* such that the *N*th partial sum of this series approximates $\ln  \;(2)$ with an error less than 0.001?

**Solution.** We have $\ln  \;(1-x)=-\sum_{n=1}^{\infty }\frac{{x}^{n}}{n}$ so $\ln  \;(1+x)=\sum_{n=1}^{\infty }{(-1)}^{n-1}\frac{{x}^{n}}{n}.$ Thus, $\ln  \;(\frac{1+x}{1-x})=\sum_{n=1}^{\infty }(1+{(-1)}^{n-1})\frac{{x}^{n}}{n}=2\sum_{n=1}^{\infty }\frac{{x}^{2n-1}}{2n-1}.$ When $x=\frac{1}{3}$ we obtain $\ln  \;(2)=2\sum_{n=1}^{\infty }\frac{1}{{3}^{2n-1}(2n-1)}.$ We have $2\sum_{n=1}^{3}\frac{1}{{3}^{2n-1}(2n-1)}=0.69300\dots ,$ while $2\sum_{n=1}^{4}\frac{1}{{3}^{2n-1}(2n-1)}=0.69313\dots$ and $\ln  \;(2)=0.69314\dots ;$ therefore, $N=4.$

In the following exercises, using a substitution if indicated, express each series in terms of elementary functions and find the radius of convergence of the sum.

**42.** $\sum_{k=0}^{\infty }({x}^{k}-{x}^{2k+1})$

**43.** $\sum_{k=1}^{\infty }\frac{{x}^{3k}}{6k}$

**Solution.** $\sum_{k=1}^{\infty }\frac{{x}^{k}}{k}=-\ln  \;(1-x)$ so $\sum_{k=1}^{\infty }\frac{{x}^{3k}}{6k}=-\frac{1}{6}\;\ln  \;(1-{x}^{3}).$ The radius of convergence is equal to 1 by the ratio test.

**44.** $\sum_{k=1}^{\infty }{(1+{x}^{2})}^{-k}$ using $y=\frac{1}{1+{x}^{2}}$

**45.** $\sum_{k=1}^{\infty }{2}^{-kx}$ using $y={2}^{-x}$

**Solution.** If $y={2}^{-x},$ then $\sum_{k=1}^{\infty }{y}^{k}=\frac{y}{1-y}=\frac{{2}^{-x}}{1-{2}^{-x}}=\frac{1}{{2}^{x}-1}.$ If ${a}_{k}={2}^{-kx},$ then $\frac{{a}_{k+1}}{{a}_{k}}={2}^{-x}<1$ when $x>0.$ So the series converges for all $x>0.$

**46.** Show that, up to powers *x*³ and *y*³, $E(x)=\sum_{n=0}^{\infty }\frac{{x}^{n}}{n\text{!}}$ satisfies $E(x+y)=E(x)E(y).$

**47.** Differentiate the series $E(x)=\sum_{n=0}^{\infty }\frac{{x}^{n}}{n\text{!}}$ term-by-term to show that $E(x)$ is equal to its derivative.

**Solution.** Answers will vary.

**48.** Show that if $f(x)=\sum_{n=0}^{\infty }{a}_{n}{x}^{n}$ is a sum of even powers, that is, ${a}_{n}=0$ if *n* is odd, then $F={\int }_{0}^{x}f(t)\;dt$ is a sum of odd powers, while if *f* is a sum of odd powers, then *F* is a sum of even powers.

**49.** **[T]** Suppose that the coefficients *aₙ* of the series $\sum_{n=0}^{\infty }{a}_{n}{x}^{n}$ are defined by the recurrence relation ${a}_{n}=\frac{{a}_{n-1}}{n}+\frac{{a}_{n-2}}{n(n-1)}.$ For ${a}_{0}=0$ and ${a}_{1}=1,$ compute and plot the sums ${S}_{N}=\sum_{n=0}^{N}{a}_{n}{x}^{n}$ for $N=2,3,4,5$ on $[-1,1].$

**Solution.**

![This is a graph of three curves. They are all increasing and become very close as the curves approach x = 0. Then they separate as x moves away from 0.](images/CNX_Calc_Figure_10_02_201.jpg)

The solid curve is *S*₅. The dashed curve is *S*₂, dotted is *S*₃, and dash-dotted is *S*₄

**50.** **[T]** Suppose that the coefficients *aₙ* of the series $\sum_{n=0}^{\infty }{a}_{n}{x}^{n}$ are defined by the recurrence relation ${a}_{n}=\frac{{a}_{n-1}}{\sqrt{n}}-\frac{{a}_{n-2}}{\sqrt{n(n-1)}}.$ For ${a}_{0}=1$ and ${a}_{1}=0,$ compute and plot the sums ${S}_{N}=\sum_{n=0}^{N}{a}_{n}{x}^{n}$ for $N=2,3,4,5$ on $[-1,1].$

**51.** **[T]** Given the power series expansion $\ln  \;(1+x)=\sum_{n=1}^{\infty }{(-1)}^{n-1}\frac{{x}^{n}}{n},$ determine how many terms *N* of the sum evaluated at $x=-1\text{/}2$ are needed to approximate $\ln  \;(2)$ accurate to within 1/1000. Evaluate the corresponding partial sum $\sum_{n=1}^{N}{(-1)}^{n-1}\frac{{x}^{n}}{n}.$

**Solution.** When $x=-\frac{1}{2},-\ln  \;(2)=\ln  \;(\frac{1}{2})=-\sum_{n=1}^{\infty }\frac{1}{n{2}^{n}}.$ Since $\sum_{n=11}^{\infty }\frac{1}{n{2}^{n}}<\sum_{n=11}^{\infty }\frac{1}{{2}^{n}}=\frac{1}{{2}^{10}},$ one has $\sum_{n=1}^{10}\frac{1}{n{2}^{n}}=0.69306\dots$ whereas $\ln  \;(2)=0.69314\dots ;$ therefore, $N=10.$

**52.** **[T]** Given the power series expansion ${\tan  }^{-1}(x)=\sum_{k=0}^{\infty }{(-1)}^{k}\frac{{x}^{2k+1}}{2k+1},$ use the alternating series test to determine how many terms *N* of the sum evaluated at $x=1$ are needed to approximate ${\tan  }^{-1}(1)=\frac{pi}{4}$ accurate to within 1/1000. Evaluate the corresponding partial sum $\sum_{k=0}^{N}{(-1)}^{k}\frac{{x}^{2k+1}}{2k+1}.$

**53.** **[T]** Recall that ${\tan  }^{-1}(\frac{1}{\sqrt{3}})=\frac{pi}{6}.$ Assuming an exact value of $(\frac{1}{\sqrt{3}}),$ estimate $\frac{pi}{6}$ by evaluating partial sums ${S}_{N}(\frac{1}{\sqrt{3}})$ of the power series expansion ${\tan  }^{-1}(x)=\sum_{k=0}^{\infty }{(-1)}^{k}\frac{{x}^{2k+1}}{2k+1}$ at $x=\frac{1}{\sqrt{3}}.$ What is the smallest number *N* such that $6{S}_{N}(\frac{1}{\sqrt{3}})$ approximates *π* accurately to within 0.001? How many terms are needed for accuracy to within 0.00001?

**Solution.** $6{S}_{N}(\frac{1}{\sqrt{3}})=2\sqrt{3}\sum_{n=0}^{N}{(-1)}^{n}\frac{1}{{3}^{n}(2n+1)}.$ One has $pi-6{S}_{4}(\frac{1}{\sqrt{3}})=0.00101\dots$ and $pi-6{S}_{5}(\frac{1}{\sqrt{3}})=0.00028\dots$ so $N=5$ is the smallest partial sum with accuracy to within 0.001. Also, $pi-6{S}_{7}(\frac{1}{\sqrt{3}})=0.00002\dots$ while $pi-6{S}_{8}(\frac{1}{\sqrt{3}})=-0.000007\dots$ so $N=8$ is the smallest *N* to give accuracy to within 0.00001.

### Key Terms

- **term-by-term differentiation of a power series** — a technique for evaluating the derivative of a power series $\sum_{n=0}^{\infty }{c}_{n}{(x-a)}^{n}$ by evaluating the derivative of each term separately to create the new power series $\sum_{n=1}^{\infty }n{c}_{n}{(x-a)}^{n-1}$
- **term-by-term integration of a power series** — a technique for integrating a power series $\sum_{n=0}^{\infty }{c}_{n}{(x-a)}^{n}$ by integrating each term separately to create the new power series $C+\sum_{n=0}^{\infty }{c}_{n}\frac{{(x-a)}^{n+1}}{n+1}$


## 6.3. Taylor and Maclaurin Series


**Learning Objectives.**

- Describe the procedure for finding a Taylor polynomial of a given order for a function.
- Explain the meaning and significance of Taylor’s theorem with remainder.
- Estimate the remainder for a Taylor series approximation of a given function.

In the previous two sections we discussed how to find power series representations for certain types of functions––specifically, functions related to geometric series. Here we discuss power series representations for other types of functions. In particular, we address the following questions: Which functions can be represented by power series and how do we find such representations? If we can find a power series representation for a particular function $f$ and the series converges on some interval, how do we prove that the series actually converges to $f?$

### Overview of Taylor/Maclaurin Series

Consider a function $f$ that has a power series representation at $x=a.$ Then the series has the form

$$\sum_{n=0}^{\infty }{c}_{n}{(x-a)}^{n}={c}_{0}+{c}_{1}(x-a)+{c}_{2}{(x-a)}^{2}+\cdots .$$

What should the coefficients be? For now, we ignore issues of convergence, but instead focus on what the series should be, if one exists. We return to discuss convergence later in this section. If the series Section 6.3 is a representation for $f$ at $x=a,$ we certainly want the series to equal $f(a)$ at $x=a.$ Evaluating the series at $x=a,$ we see that

$$\begin{matrix}\sum_{n=0}^{\infty }{c}_{n}{(x-a)}^{n} & ={c}_{0}+{c}_{1}(a-a)+{c}_{2}{(a-a)}^{2}+\cdots \\ & ={c}_{0}.\end{matrix}$$

Thus, the series equals $f(a)$ if the coefficient ${c}_{0}=f(a).$ In addition, we would like the first derivative of the power series to equal ${f}^{\prime }(a)$ at $x=a.$ Differentiating Section 6.3 term-by-term, we see that

$$\frac{d}{dx}(\sum_{n=0}^{\infty }{c}_{n}{(x-a)}^{n})={c}_{1}+2{c}_{2}(x-a)+3{c}_{3}{(x-a)}^{2}+\cdots .$$

Therefore, at $x=a,$ the derivative is

$$\begin{matrix}\\\\\frac{d}{dx}(\sum_{n=0}^{\infty }{c}_{n}{(x-a)}^{n}) & ={c}_{1}+2{c}_{2}(a-a)+3{c}_{3}{(a-a)}^{2}+\cdots \\ & ={c}_{1}.\end{matrix}$$

Therefore, the derivative of the series equals ${f}^{\prime }(a)$ if the coefficient ${c}_{1}={f}^{\prime }(a).$ Continuing in this way, we look for coefficients *cₙ* such that all the derivatives of the power series Section 6.3 will agree with all the corresponding derivatives of $f$ at $x=a.$ The second and third derivatives of Section 6.3 are given by

$$\frac{{d}^{2}}{d{x}^{2}}(\sum_{n=0}^{\infty }{c}_{n}{(x-a)}^{n})=2{c}_{2}+3\cdot  2{c}_{3}(x-a)+4\cdot  3{c}_{4}{(x-a)}^{2}+\cdots$$

and

$$\frac{{d}^{3}}{d{x}^{3}}(\sum_{n=0}^{\infty }{c}_{n}{(x-a)}^{n})=3\cdot  2{c}_{3}+4\cdot  3\cdot  2{c}_{4}(x-a)+5\cdot  4\cdot  3{c}_{5}{(x-a)}^{2}+\cdots .$$

Therefore, at $x=a,$ the second and third derivatives

$$\begin{matrix}\frac{{d}^{2}}{d{x}^{2}}(\sum_{n=0}^{\infty }{c}_{n}{(x-a)}^{n}) & =2{c}_{2}+3\cdot  2{c}_{3}(a-a)+4\cdot  3{c}_{4}{(a-a)}^{2}+\cdots \\ & =2{c}_{2}\end{matrix}$$

and

$$\begin{matrix}\frac{{d}^{3}}{d{x}^{3}}(\sum_{n=0}^{\infty }{c}_{n}{(x-a)}^{n}) & =3\cdot  2{c}_{3}+4\cdot  3\cdot  2{c}_{4}(a-a)+5\cdot  4\cdot  3{c}_{5}{(a-a)}^{2}+\cdots \\ & =3\cdot  2{c}_{3}\end{matrix}$$

equal ${f}^{\prime\prime }(a)$ and $f\prime\prime\prime (a),$ respectively, if ${c}_{2}=\frac{{f}^{\prime\prime }(a)}{2}$ and ${c}_{3}=\frac{f\prime\prime\prime (a)}{3\cdot  2}.$ More generally, we see that if $f$ has a power series representation at $x=a,$ then the coefficients should be given by ${c}_{n}=\frac{{f}^{(n)}(a)}{n\text{!}}.$ That is, the series should be

$$\sum_{n=0}^{\infty }\frac{{f}^{(n)}(a)}{n\text{!}}{(x-a)}^{n}=f(a)+{f}^{\prime }(a)(x-a)+\frac{{f}^{\prime\prime }(a)}{2\text{!}}{(x-a)}^{2}+\frac{f\prime\prime\prime (a)}{3\text{!}}{(x-a)}^{3}+\cdots .$$

This power series for $f$ is known as the Taylor series for $f$ at $a.$ If $a=0,$ then this series is known as the Maclaurin series for $f.$

> **Definition.** If $f$ has derivatives of all orders at $x=a,$ then the *Taylor series* for the function $f$ at $a$ is
> $$\sum_{n=0}^{\infty }\frac{{f}^{(n)}(a)}{n\text{!}}{(x-a)}^{n}=f(a)+{f}^{\prime }(a)(x-a)+\frac{{f}^{\prime\prime }(a)}{2\text{!}}{(x-a)}^{2}+\cdots +\frac{{f}^{(n)}(a)}{n\text{!}}{(x-a)}^{n}+\cdots .$$
> The Taylor series for $f$ at 0 is known as the *Maclaurin series* for $f.$

Later in this section, we will show examples of finding Taylor series and discuss conditions under which the Taylor series for a function will converge to that function. Here, we state an important result. Recall from [Section 6.2](chapter_06.md#62-properties-of-power-series) that power series representations are unique. Therefore, if a function $f$ has a power series at $a,$ then it must be the Taylor series for $f$ at $a.$

> **Uniqueness of Taylor Series.** If a function $f$ has a power series at *a* that converges to $f$ on some open interval containing *a*, then that power series is the Taylor series for $f$ at *a*.

The proof follows directly from [Section 6.2](chapter_06.md#62-properties-of-power-series).

To determine if a Taylor series converges, we need to look at its sequence of partial sums. These partial sums are finite polynomials, known as *Taylor polynomials*.

> Visit the MacTutor History of Mathematics archive to read brief biographies of [Brook Taylor](http://www.openstax.org/l/20_BTaylor)  and [Colin Maclaurin](http://www.openstax.org/l/20_CMaclaurin)  and how they developed the concepts named after them.

### Taylor Polynomials

The *n*th partial sum of the Taylor series for a function $f$ at $a$ is known as the *n*th Taylor polynomial. For example, the 0th, 1st, 2nd, and 3rd partial sums of the Taylor series are given by

$$\begin{matrix}{p}_{0}(x)=f(a),\\{p}_{1}(x)=f(a)+{f}^{\prime }(a)(x-a),\\{p}_{2}(x)=f(a)+{f}^{\prime }(a)(x-a)+\frac{{f}^{\prime\prime }(a)}{2\text{!}}{(x-a)}^{2},\\{p}_{3}(x)=f(a)+{f}^{\prime }(a)(x-a)+\frac{{f}^{\prime\prime }(a)}{2\text{!}}{(x-a)}^{2}+\frac{f\prime\prime\prime (a)}{3\text{!}}{(x-a)}^{3},\end{matrix}$$

respectively. These partial sums are known as the 0th, 1st, 2nd, and 3rd Taylor polynomials of $f$ at $a,$ respectively. If $a=0,$ then these polynomials are known as *Maclaurin polynomials* for $f.$ We now provide a formal definition of Taylor and Maclaurin polynomials for a function $f.$

> **Definition.** If $f$ has *n* derivatives at $x=a,$ then the *n*th Taylor polynomial for $f$ at $a$ is
> $${p}_{n}(x)=f(a)+{f}^{\prime }(a)(x-a)+\frac{{f}^{\prime\prime }(a)}{2\text{!}}{(x-a)}^{2}+\frac{f\prime\prime\prime (a)}{3\text{!}}{(x-a)}^{3}+\cdots +\frac{{f}^{(n)}(a)}{n\text{!}}{(x-a)}^{n}.$$
> The *n*th Taylor polynomial for $f$ at 0 is known as the *n*th Maclaurin polynomial for $f.$

We now show how to use this definition to find several Taylor polynomials for $f(x)=\ln  \;x$ at $x=1.$

**Example 6.11.** *Finding Taylor Polynomials.* Find the Taylor polynomials ${p}_{0},{p}_{1},{p}_{2}$ and ${p}_{3}$ for $f(x)=\ln  \;x$ at $x=1.$ Use a graphing utility to compare the graph of $f$ with the graphs of ${p}_{0},{p}_{1},{p}_{2}$ and ${p}_{3}.$

**Solution.** To find these Taylor polynomials, we need to evaluate $f$ and its first three derivatives at $x=1.$

$$\begin{matrix}f(x) & = & \ln  \;x &  &  & f(1) & = & 0\\{f}^{\prime }(x) & = & \frac{1}{x} &  &  & {f}^{\prime }(1) & = & 1\\{f}^{\prime\prime }(x) & = & -\frac{1}{{x}^{2}} &  &  & {f}^{\prime\prime }(1) & = & -1\\f\prime\prime\prime (x) & = & \frac{2}{{x}^{3}} &  &  & f\prime\prime\prime (1) & = & 2\end{matrix}$$

Therefore,

$$\begin{matrix}{p}_{0}(x) & = & f(1)=0,\\{p}_{1}(x) & = & f(1)+{f}^{\prime }(1)(x-1)=x-1,\\{p}_{2}(x) & = & f(1)+{f}^{\prime }(1)(x-1)+\frac{{f}^{\prime\prime }(1)}{2}{(x-1)}^{2}=(x-1)-\frac{1}{2}{(x-1)}^{2},\\{p}_{3}(x) & = & f(1)+{f}^{\prime }(1)(x-1)+\frac{{f}^{\prime\prime }(1)}{2}{(x-1)}^{2}+\frac{f\prime\prime\prime (1)}{3\text{!}}{(x-1)}^{3}\\ & = & (x-1)-\frac{1}{2}{(x-1)}^{2}+\frac{1}{3}{(x-1)}^{3}.\end{matrix}$$

The graphs of $y=f(x)$ and the first three Taylor polynomials are shown in Figure 6.4.

![The function $y=\ln  \;x$ and the Taylor polynomials ${p}_{0},{p}_{1},{p}_{2}$ and ${p}_{3}$ at $x=1$ are plotted on this graph.](images/CNX_Calc_Figure_10_03_001.jpg)

**Checkpoint 6.10.** Find the Taylor polynomials ${p}_{0},{p}_{1},{p}_{2}$ and ${p}_{3}$ for $f(x)=\frac{1}{{x}^{2}}$ at $x=1.$

**Solution.** ${p}_{0}(x)=1;\;{p}_{1}(x)=1-2(x-1);\;{p}_{2}(x)=1-2(x-1)+3{(x-1)}^{2};\;{p}_{3}(x)=1-2(x-1)+3{(x-1)}^{2}-4{(x-1)}^{3}$

**Hint.** Find the first three derivatives of $f$ and evaluate them at $x=1.$

We now show how to find Maclaurin polynomials for *eˣ*, $\sin  \;x,$ and $\cos  \;x.$ As stated above, Maclaurin polynomials are Taylor polynomials centered at zero.

**Example 6.12.** *Finding Maclaurin Polynomials.* For each of the following functions, find formulas for the Maclaurin polynomials ${p}_{0},{p}_{1},{p}_{2}$ and ${p}_{3}.$ Find a formula for the *n*th Maclaurin polynomial and write it using sigma notation. Use a graphing utilty to compare the graphs of ${p}_{0},{p}_{1},{p}_{2}$ and ${p}_{3}$ with $f.$

1. $f(x)={e}^{x}$
2. $f(x)=\sin  \;x$
3. $f(x)=\cos  \;x$

**Solution.** 1. Since $f(x)={e}^{x},$ we know that $f(x)={f}^{\prime }(x)={f}^{\prime\prime }(x)=\cdots ={f}^{(n)}(x)={e}^{x}$ for all positive integers *n*. Therefore,
  $$f(0)={f}^{\prime }(0)={f}^{\prime\prime }(0)=\cdots ={f}^{(n)}(0)=1$$
  for all positive integers *n*. Therefore, we have
  $$\begin{matrix}{p}_{0}(x) & = & f(0)=1,\\{p}_{1}(x) & = & f(0)+{f}^{\prime }(0)x=1+x,\\{p}_{2}(x) & = & f(0)+{f}^{\prime }(0)x+\frac{{f}^{\prime\prime }(0)}{2\text{!}}{x}^{2}=1+x+\frac{1}{2}{x}^{2},\\{p}_{3}(x) & = & f(0)+{f}^{\prime }(0)x+\frac{{f}^{\prime\prime }(0)}{2}{x}^{2}+\frac{f\prime\prime\prime (0)}{3\text{!}}{x}^{3}\\ & = & 1+x+\frac{1}{2}{x}^{2}+\frac{1}{3\text{!}}{x}^{3},\\{p}_{n}(x) & = & f(0)+{f}^{\prime }(0)x+\frac{{f}^{\prime\prime }(0)}{2}{x}^{2}+\frac{f\prime\prime\prime (0)}{3\text{!}}{x}^{3}+\cdots +\frac{{f}^{(n)}(0)}{n\text{!}}{x}^{n}\\ & = & 1+x+\frac{{x}^{2}}{2\text{!}}+\frac{{x}^{3}}{3\text{!}}+\cdots +\frac{{x}^{n}}{n\text{!}}\\ & = & \sum_{k=0}^{n}\frac{{x}^{k}}{k\text{!}}.\end{matrix}$$
  The function and the first three Maclaurin polynomials are shown in Figure 6.5.
  images/CNX_Calc_Figure_10_03_002.jpg
2. For $f(x)=\sin  \;x,$ the values of the function and its first four derivatives at $x=0$ are given as follows:
  $$\begin{matrix}f(x) & = & \sin  \;x &  &  & f(0) & = & 0\\{f}^{\prime }(x) & = & \cos  \;x &  &  & {f}^{\prime }(0) & = & 1\\{f}^{\prime\prime }(x) & = & -\sin  \;x &  &  & {f}^{\prime\prime }(0) & = & 0\\f\prime\prime\prime (x) & = & -\cos  \;x &  &  & f\prime\prime\prime (0) & = & -1\\{f}^{(4)}(x) & = & \sin  \;x &  &  & {f}^{(4)}(0) & = & 0.\end{matrix}$$
  Since the fourth derivative is $\sin  \;x,$ the pattern repeats. That is, ${f}^{(2m)}(0)=0$ and ${f}^{(2m+1)}(0)={(-1)}^{m}$ for $m\ge 0.$ Thus, we have
  $$\begin{matrix}{p}_{0}(x)=0,\\{p}_{1}(x)=0+x=x,\\{p}_{2}(x)=0+x+0=x,\\{p}_{3}(x)=0+x+0-\frac{1}{3\text{!}}{x}^{3}=x-\frac{{x}^{3}}{3\text{!}},\\{p}_{4}(x)=0+x+0-\frac{1}{3\text{!}}{x}^{3}+0=x-\frac{{x}^{3}}{3\text{!}},\\{p}_{5}(x)=0+x+0-\frac{1}{3\text{!}}{x}^{3}+0+\frac{1}{5\text{!}}{x}^{5}=x-\frac{{x}^{3}}{3\text{!}}+\frac{{x}^{5}}{5\text{!}},\end{matrix}$$
  and for $m\ge 0,$
  $$\begin{matrix}{p}_{2m+1}(x) & ={p}_{2m+2}(x)\\ & =x-\frac{{x}^{3}}{3\text{!}}+\frac{{x}^{5}}{5\text{!}}-\cdots +{(-1)}^{m}\frac{{x}^{2m+1}}{(2m+1)\text{!}}\\ & =\sum_{k=0}^{m}{(-1)}^{k}\frac{{x}^{2k+1}}{(2k+1)\text{!}}.\end{matrix}$$
  Graphs of the function and its Maclaurin polynomials are shown in Figure 6.6.
  images/CNX_Calc_Figure_09_03_003.jpg
3. For $f(x)=\cos  \;x,$ the values of the function and its first four derivatives at $x=0$ are given as follows:
  $$\begin{matrix}f(x) & = & \cos  \;x &  &  & f(0) & = & 1\\{f}^{\prime }(x) & = & -\sin  \;x &  &  & {f}^{\prime }(0) & = & 0\\{f}^{\prime\prime }(x) & = & -\cos  \;x &  &  & {f}^{\prime\prime }(0) & = & -1\\f\prime\prime\prime (x) & = & \sin  \;x &  &  & f\prime\prime\prime (0) & = & 0\\{f}^{(4)}(x) & = & \cos  \;x &  &  & {f}^{(4)}(0) & = & 1.\end{matrix}$$
  Since the fourth derivative is $\cos  \;x,$ the pattern repeats. In other words, ${f}^{(2m)}(0)={(-1)}^{m}$ and ${f}^{(2m+1)}=0$ for $m\ge 0.$ Therefore,
  $$\begin{matrix}{p}_{0}(x)=1,\\{p}_{1}(x)=1+0=1,\\{p}_{2}(x)=1+0-\frac{1}{2\text{!}}{x}^{2}=1-\frac{{x}^{2}}{2\text{!}},\\{p}_{3}(x)=1+0-\frac{1}{2\text{!}}{x}^{2}+0=1-\frac{{x}^{2}}{2\text{!}},\\{p}_{4}(x)=1+0-\frac{1}{2\text{!}}{x}^{2}+0+\frac{1}{4\text{!}}{x}^{4}=1-\frac{{x}^{2}}{2\text{!}}+\frac{{x}^{4}}{4\text{!}},\\{p}_{5}(x)=1+0-\frac{1}{2\text{!}}{x}^{2}+0+\frac{1}{4\text{!}}{x}^{4}+0=1-\frac{{x}^{2}}{2\text{!}}+\frac{{x}^{4}}{4\text{!}},\end{matrix}$$
  and for $n\ge 0,$
  $$\begin{matrix}{p}_{2m}(x) & ={p}_{2m+1}(x)\\ & =1-\frac{{x}^{2}}{2\text{!}}+\frac{{x}^{4}}{4\text{!}}-\cdots +{(-1)}^{m}\frac{{x}^{2m}}{(2m)\text{!}}\\ & =\sum_{k=0}^{m}{(-1)}^{k}\frac{{x}^{2k}}{(2k)\text{!}}.\end{matrix}$$
  Graphs of the function and the Maclaurin polynomials appear in Figure 6.7.
  images/CNX_Calc_Figure_10_03_004.jpg

**Checkpoint 6.11.** Find formulas for the Maclaurin polynomials ${p}_{0},{p}_{1},{p}_{2}$ and ${p}_{3}$ for $f(x)=\frac{1}{1+x}.$ Find a formula for the *n*th Maclaurin polynomial. Write your answer using sigma notation.

**Solution.** ${p}_{0}(x)=1;\;{p}_{1}(x)=1-x;\;{p}_{2}(x)=1-x+{x}^{2};\;{p}_{3}(x)=1-x+{x}^{2}-{x}^{3};\;{p}_{n}(x)=1-x+{x}^{2}-{x}^{3}+\cdots +{(-1)}^{n}{x}^{n}=\sum_{k=0}^{n}{(-1)}^{k}{x}^{k}$

**Hint.** Evaluate the first four derivatives of $f$ and look for a pattern.

### Taylor’s Theorem with Remainder

Recall that the *n*th Taylor polynomial for a function $f$ at *a* is the *n*th partial sum of the Taylor series for $f$ at *a*. Therefore, to determine if the Taylor series converges, we need to determine whether the sequence of Taylor polynomials $\{{p}_{n}\}$ converges. However, not only do we want to know if the sequence of Taylor polynomials converges, we want to know if it converges to $f.$ To answer this question, we define the remainder ${R}_{n}(x)$ as

$${R}_{n}(x)=f(x)-{p}_{n}(x).$$

For the sequence of Taylor polynomials to converge to $f,$ we need the remainder *Rₙ* to converge to zero. To determine if *Rₙ* converges to zero, we introduce *Taylor’s theorem with remainder*. Not only is this theorem useful in proving that a Taylor series converges to its related function, but it will also allow us to quantify how well the *n*th Taylor polynomial approximates the function.

Here we look for a bound on $|{R}_{n}|.$ Consider the simplest case: $n=0.$ Let *p*₀ be the 0th Taylor polynomial at *a* for a function $f.$ The remainder *R*₀ satisfies

$$\begin{matrix}{R}_{0}(x) & =f(x)-{p}_{0}(x)\\ & =f(x)-f(a).\end{matrix}$$

If $f$ is differentiable on an interval *I* containing *a* and *x*, then by the Mean Value Theorem there exists a real number *c* between *a* and *x* such that $f(x)-f(a)={f}^{\prime }(c)(x-a).$ Therefore,

$${R}_{0}(x)={f}^{\prime }(c)(x-a).$$

Using the Mean Value Theorem in a similar argument, we can show that if $f$ is *n* times differentiable on an interval *I* containing *a* and *x*, then the *n*th remainder *Rₙ* satisfies

$${R}_{n}(x)=\frac{{f}^{(n+1)}(c)}{(n+1)\text{!}}{(x-a)}^{n+1}$$

for some real number *c* between *a* and *x*. It is important to note that the value *c* in the numerator above is not the center *a*, but rather an unknown value *c* between *a* and *x*. This formula allows us to get a bound on the remainder *Rₙ*. If we happen to know that $|{f}^{(n+1)}(x)|$ is bounded by some real number *M* on this interval *I*, then

$$|{R}_{n}(x)|\le \frac{M}{(n+1)\text{!}}{|x-a|}^{n+1}$$

for all *x* in the interval *I*.

We now state Taylor’s theorem, which provides the formal relationship between a function $f$ and its *n*th degree Taylor polynomial ${p}_{n}(x).$ This theorem allows us to bound the error when using a Taylor polynomial to approximate a function value, and will be important in proving that a Taylor series for $f$ converges to $f.$

> **Taylor’s Theorem with Remainder.** Let $f$ be a function that can be differentiated $n+1$ times on an interval *I* containing the real number *a*. Let *pₙ* be the *n*th Taylor polynomial of $f$ at *a* and let
> $${R}_{n}(x)=f(x)-{p}_{n}(x)$$
> be the *n*th remainder. Then for each *x* in the interval *I*, there exists a real number *c* between *a* and *x* such that
> $${R}_{n}(x)=\frac{{f}^{(n+1)}(c)}{(n+1)\text{!}}{(x-a)}^{n+1}.$$
> If there exists a real number *M* such that $|{f}^{(n+1)}(x)|\le M$ for all $x\in I,$ then
> $$|{R}_{n}(x)|\le \frac{M}{(n+1)\text{!}}{|x-a|}^{n+1}$$
> for all *x* in *I*.

#### Proof

Fix a point $x\in I$ and introduce the function *g* such that

$$g(t)=f(x)-f(t)-{f}^{\prime }(t)(x-t)-\frac{{f}^{\prime\prime }(t)}{2\text{!}}{(x-t)}^{2}-\cdots -\frac{{f}^{(n)}(t)}{n\text{!}}{(x-t)}^{n}-{R}_{n}(x)\frac{{(x-t)}^{n+1}}{{(x-a)}^{n+1}}.$$

We claim that *g* satisfies the criteria of Rolle’s theorem. Since *g* is a polynomial function (in *t*), it is a differentiable function. Also, *g* is zero at $t=a$ and $t=x$ because

$$\begin{matrix}g(a) & = & f(x)-f(a)-{f}^{\prime }(a)(x-a)-\frac{{f}^{\prime\prime }(a)}{2\text{!}}{(x-a)}^{2}+\cdots +\frac{{f}^{(n)}(a)}{n\text{!}}{(x-a)}^{n}-{R}_{n}(x)\\ & = & f(x)-{p}_{n}(x)-{R}_{n}(x)\\ & = & 0,\\g(x) & = & f(x)-f(x)-0-\cdots -0\\ & = & 0.\end{matrix}$$

Therefore, *g* satisfies Rolle’s theorem, and consequently, there exists *c* between *a* and *x* such that ${g}^{\prime }(c)=0.$ We now calculate ${g}^{\prime }.$ Using the product rule, we note that

$$\frac{d}{dt}[\frac{{f}^{(n)}(t)}{n\text{!}}{(x-t)}^{n}]=\frac{-{f}^{(n)}(t)}{(n-1)\text{!}}{(x-t)}^{n-1}+\frac{{f}^{(n+1)}(t)}{n\text{!}}{(x-t)}^{n}.$$

Consequently,

$$\begin{matrix}{g}^{\prime }(t) & =-{f}^{\prime }(t)+[{f}^{\prime }(t)-{f}^{\prime\prime }(t)(x-t)]+[{f}^{\prime\prime }(t)(x-t)-\frac{f\prime\prime\prime (t)}{2\text{!}}{(x-t)}^{2}]+\cdots \\ & \;+[\frac{{f}^{(n)}(t)}{(n-1)\text{!}}{(x-t)}^{n-1}-\frac{{f}^{(n+1)}(t)}{n\text{!}}{(x-t)}^{n}]+(n+1){R}_{n}(x)\frac{{(x-t)}^{n}}{{(x-a)}^{n+1}}.\end{matrix}$$

Notice that there is a telescoping effect. Therefore,

$${g}^{\prime }(t)=-\frac{{f}^{(n+1)}(t)}{n\text{!}}{(x-t)}^{n}+(n+1){R}_{n}(x)\frac{{(x-t)}^{n}}{{(x-a)}^{n+1}}.$$

By Rolle’s theorem, we conclude that there exists a number *c* between *a* and *x* such that ${g}^{\prime }(c)=0.$ Since

$${g}^{\prime }(c)=-\frac{{f}^{(n+1)}(c)}{n\text{!}}{(x-c)}^{n}+(n+1){R}_{n}(x)\frac{{(x-c)}^{n}}{{(x-a)}^{n+1}}$$

we conclude that

$$-\frac{{f}^{(n+1)}(c)}{n\text{!}}{(x-c)}^{n}+(n+1){R}_{n}(x)\frac{{(x-c)}^{n}}{{(x-a)}^{n+1}}=0.$$

Adding the first term on the left-hand side to both sides of the equation and dividing both sides of the equation by $\frac{(n+1){(x-c)}^{n}}{{(x-a)}^{n+1}},$ we conclude that

$${R}_{n}(x)=\frac{{f}^{(n+1)}(c)}{(n+1)\text{!}}{(x-a)}^{n+1}$$

as desired. From this fact, it follows that if there exists *M* such that $|{f}^{(n+1)}(x)|\le M$ for all *x* in *I*, then

$$|{R}_{n}(x)|\le \frac{M}{(n+1)\text{!}}{|x-a|}^{n+1}.$$

□

Not only does Taylor’s theorem allow us to prove that a Taylor series converges to a function, but it also allows us to estimate the accuracy of Taylor polynomials in approximating function values. We begin by looking at linear and quadratic approximations of $f(x)=\sqrt[3]{x}$ at $x=8$ and determine how accurate these approximations are at estimating $\sqrt[3]{11}.$

**Example 6.13.** *Using Linear and Quadratic Approximations to Estimate Function Values.* Consider the function $f(x)=\sqrt[3]{x}.$

1. Find the first and second Taylor polynomials for $f$ at $x=8.$ Use a graphing utility to compare these polynomials with $f$ near $x=8.$
2. Use these two polynomials to estimate $\sqrt[3]{11}.$
3. Use Taylor’s theorem to bound the error.

**Solution.** 1. For $f(x)=\sqrt[3]{x},$ the values of the function and its first two derivatives at $x=8$ are as follows:
  $$\begin{matrix}f(x) & = & \sqrt[3]{x} &  &  & f(8) & = & 2\\{f}^{\prime }(x) & = & \frac{1}{3{x}^{2\text{/}3}} &  &  & {f}^{\prime }(8) & = & \frac{1}{12}\\{f}^{\prime\prime }(x) & = & \frac{-2}{9{x}^{5\text{/}3}} &  &  & {f}^{\prime\prime }(8) & = & -\frac{1}{144}.\end{matrix}$$
  Thus, the first and second Taylor polynomials at $x=8$ are given by
  $$\begin{matrix}{p}_{1}(x) & = & f(8)+{f}^{\prime }(8)(x-8)\\ & = & 2+\frac{1}{12}(x-8)\\{p}_{2}(x) & = & f(8)+{f}^{\prime }(8)(x-8)+\frac{{f}^{\prime\prime }(8)}{2\text{!}}{(x-8)}^{2}\\ & = & 2+\frac{1}{12}(x-8)-\frac{1}{288}{(x-8)}^{2}.\end{matrix}$$
  The function and the Taylor polynomials are shown in Figure 6.8.
  images/CNX_Calc_Figure_10_03_005.jpg
2. Using the first Taylor polynomial at $x=8,$ we can estimate
  $$\sqrt[3]{11}\approx {p}_{1}(11)=2+\frac{1}{12}(11-8)=2.25.$$
  Using the second Taylor polynomial at $x=8,$ we obtain
  $$\sqrt[3]{11}\approx {p}_{2}(11)=2+\frac{1}{12}(11-8)-\frac{1}{288}{(11-8)}^{2}=2.21875.$$
3. By Section 6.3, there exists a *c* in the interval $(8,11)$ such that the remainder when approximating $\sqrt[3]{11}$ by the first Taylor polynomial satisfies
  $${R}_{1}(11)=\frac{{f}^{\prime\prime }(c)}{2\text{!}}{(11-8)}^{2}.$$
  We do not know the exact value of *c*, so we find an upper bound on ${R}_{1}(11)$ by determining the maximum value of ${f}^{\prime\prime }$ on the interval $(8,11).$ Since ${f}^{\prime\prime }(x)=-\frac{2}{9{x}^{5\text{/}3}},$ the largest value for $|{f}^{\prime\prime }(x)|$ on that interval occurs at $x=8.$ Using the fact that ${f}^{\prime\prime }(8)=-\frac{1}{144},$ we obtain
  $$|{R}_{1}(11)|\le \frac{1}{144\cdot  2\text{!}}{(11-8)}^{2}=0.03125.$$
  Similarly, to estimate ${R}_{2}(11),$ we use the fact that
  $${R}_{2}(11)=\frac{f\prime\prime\prime (c)}{3\text{!}}{(11-8)}^{3}.$$
  Since $f\prime\prime\prime (x)=\frac{10}{27{x}^{8\text{/}3}},$ the maximum value of $f\prime\prime\prime$ on the interval $(8,11)$ is $f\prime\prime\prime (8)\approx 0.0014468.$ Therefore, we have
  $$|{R}_{2}(11)|\le \frac{0.0011468}{3\text{!}}{(11-8)}^{3}\approx 0.0065104.$$

**Checkpoint 6.12.** Find the first and second Taylor polynomials for $f(x)=\sqrt{x}$ at $x=4.$ Use these polynomials to estimate $\sqrt{6}.$ Use Taylor’s theorem to bound the error.

**Solution.** ${p}_{1}(x)=2+\frac{1}{4}(x-4);{p}_{2}(x)=2+\frac{1}{4}(x-4)-\frac{1}{64}{(x-4)}^{2};\;{p}_{1}(6)=2.5;{p}_{2}(6)=2.4375;$

$|{R}_{1}(6)|\le 0.0625;|{R}_{2}(6)|\le 0.015625$

**Hint.** Evaluate $f(4),{f}^{\prime }(4),$ and ${f}^{\prime\prime }(4).$

**Example 6.14.** *Approximating sin *x* Using Maclaurin Polynomials.* From Example 6.12b., the Maclaurin polynomials for $\sin  \;x$ are given by

$$\begin{matrix}{p}_{2m+1}(x) & ={p}_{2m+2}(x)\\ & =x-\frac{{x}^{3}}{3\text{!}}+\frac{{x}^{5}}{5\text{!}}-\frac{{x}^{7}}{7\text{!}}+\cdots +{(-1)}^{m}\frac{{x}^{2m+1}}{(2m+1)\text{!}}\end{matrix}$$

for $m=0,1,2,\dots .$

1. Use the fifth Maclaurin polynomial for $\sin  \;x$ to approximate $\sin  (\frac{pi}{18})$ and bound the error.
2. For what values of *x* does the fifth Maclaurin polynomial approximate $\sin  \;x$ to within 0.0001?

**Solution.** 1. The fifth Maclaurin polynomial is
  $${p}_{5}(x)=x-\frac{{x}^{3}}{3\text{!}}+\frac{{x}^{5}}{5\text{!}}.$$
  Using this polynomial, we can estimate as follows:
  $$\begin{matrix}\sin  (\frac{pi}{18}) & \approx {p}_{5}(\frac{pi}{18})\\ & =\frac{pi}{18}-\frac{1}{3\text{!}}{(\frac{pi}{18})}^{3}+\frac{1}{5\text{!}}{(\frac{pi}{18})}^{5}\\ & \approx 0.173648.\end{matrix}$$
  To estimate the error, use the fact that the sixth Maclaurin polynomial is ${p}_{6}(x)={p}_{5}(x)$ and calculate a bound on ${R}_{6}(\frac{pi}{18}).$ By Section 6.3, the remainder is
  $${R}_{6}(\frac{pi}{18})=\frac{{f}^{(7)}(c)}{7\text{!}}{(\frac{pi}{18})}^{7}$$
  for some *c* between 0 and $\frac{pi}{18}.$ Using the fact that $|{f}^{(7)}(x)|\le 1$ for all *x*, we find that the magnitude of the error is at most
  $$\frac{1}{7\text{!}}\cdot  {(\frac{pi}{18})}^{7}\le 9.8\;\times \;{10}^{-10}.$$
2. We need to find the values of *x* such that
  $$\frac{1}{7\text{!}}{|x|}^{7}\le 0.0001.$$
  Solving this inequality for *x*, we have that the fifth Maclaurin polynomial gives an estimate to within 0.0001 as long as $|x|<0.907.$

**Checkpoint 6.13.** Use the fourth Maclaurin polynomial for $\cos  \;x$ to approximate $\cos  (\frac{pi}{12}).$

**Solution.** 0.96593

**Hint.** The fourth Maclaurin polynomial is ${p}_{4}(x)=1-\frac{{x}^{2}}{2\text{!}}+\frac{{x}^{4}}{4\text{!}}.$

Now that we are able to bound the remainder ${R}_{n}(x),$ we can use this bound to prove that a Taylor series for $f$ at *a* converges to $f.$

### Representing Functions with Taylor and Maclaurin Series

We now discuss issues of convergence for Taylor series. We begin by showing how to find a Taylor series for a function, and how to find its interval of convergence.

**Example 6.15.** *Finding a Taylor Series.* Find the Taylor series for $f(x)=\frac{1}{x}$ at $x=1.$ Determine the interval of convergence.

**Solution.** For $f(x)=\frac{1}{x},$ the values of the function and its first four derivatives at $x=1$ are

$$\begin{matrix}f(x) & = & \frac{1}{x} &  &  & f(1) & = & 1\\{f}^{\prime }(x) & = & -\frac{1}{{x}^{2}} &  &  & {f}^{\prime }(1) & = & -1\\{f}^{\prime\prime }(x) & = & \frac{2}{{x}^{3}} &  &  & {f}^{\prime\prime }(1) & = & 2\text{!}\\f\prime\prime\prime (x) & = & -\frac{3\cdot  2}{{x}^{4}} &  &  & f\prime\prime\prime (1) & = & -3\text{!}\\{f}^{(4)}(x) & = & \frac{4\cdot  3\cdot  2}{{x}^{5}} &  &  & {f}^{(4)}(1) & = & 4\text{!.}\end{matrix}$$

That is, we have ${f}^{(n)}(1)={(-1)}^{n}n\text{!}$ for all $n\ge 0.$ Therefore, the Taylor series for $f$ at $x=1$ is given by

$$\sum_{n=0}^{\infty }\frac{{f}^{(n)}(1)}{n\text{!}}{(x-1)}^{n}=\sum_{n=0}^{\infty }{(-1)}^{n}{(x-1)}^{n}.$$

To find the interval of convergence, we use the ratio test. We find that

$$\frac{|{a}_{n+1}|}{|{a}_{n}|}=\frac{|{(-1)}^{n+1}{(x-1)}^{n+1}|}{|{(-1)}^{n}{(x-1)}^{n}|}=|x-1|.$$

Thus, the series converges if $|x-1|<1.$ That is, the series converges for $0<x<2.$ Next, we need to check the endpoints. At $x=2,$ we see that

$$\sum_{n=0}^{\infty }{(-1)}^{n}{(2-1)}^{n}=\sum_{n=0}^{\infty }{(-1)}^{n}$$

diverges by the divergence test. Similarly, at $x=0,$

$$\sum_{n=0}^{\infty }{(-1)}^{n}{(0-1)}^{n}=\sum_{n=0}^{\infty }{(-1)}^{2n}=\sum_{n=0}^{\infty }1$$

diverges. Therefore, the interval of convergence is $(0,2).$

**Checkpoint 6.14.** Find the Taylor series for $f(x)=\frac{1}{2x}$ at $x=2$ and determine its interval of convergence.

**Solution.** $\sum_{n=0}^{\infty }\frac{{\left( 2-x \right)}^{n}}{{2}^{n+1}}.$ The interval of convergence is $(0,4).$

**Hint.** ${f}^{(n)}(2)=\frac{{(-1)}^{n}n\text{!}}{{2}^{n+1}}$

We know that the Taylor series found in this example converges on the interval $(0,2),$ but how do we know it actually converges to $f?$ We consider this question in more generality in a moment, but for this example, we can answer this question by writing

$$f(x)=\frac{1}{x}=\frac{1}{1-(1-x)}.$$

That is, $f$ can be represented by the geometric series $\sum_{n=0}^{\infty }{(1-x)}^{n}.$ Since this is a geometric series, it converges to $\frac{1}{x}$ as long as $|1-x|<1.$ Therefore, the Taylor series found in Example 6.15 does converge to $f(x)=\frac{1}{x}$ on $(0,2).$

We now consider the more general question: if a Taylor series for a function $f$ converges on some interval, how can we determine if it actually converges to $f?$ To answer this question, recall that a series converges to a particular value if and only if its sequence of partial sums converges to that value. Given a Taylor series for $f$ at *a*, the *n*th partial sum is given by the *n*th Taylor polynomial *pₙ*. Therefore, to determine if the Taylor series converges to $f,$ we need to determine whether

$$\lim_{n\to \infty }{p}_{n}(x)=f(x).$$

Since the remainder ${R}_{n}(x)=f(x)-{p}_{n}(x),$ the Taylor series converges to $f$ if and only if

$$\lim_{n\to \infty }{R}_{n}(x)=0.$$

We now state this theorem formally.

> **Convergence of Taylor Series.** Suppose that $f$ has derivatives of all orders on an interval *I* containing *a*. Then the Taylor series
> $$\sum_{n=0}^{\infty }\frac{{f}^{(n)}(a)}{n\text{!}}{(x-a)}^{n}$$
> converges to $f(x)$ for all *x* in *I* if and only if
> $$\lim_{n\to \infty }{R}_{n}(x)=0$$
> for all *x* in *I*.

With this theorem, we can prove that a Taylor series for $f$ at *a* converges to $f$ if we can prove that the remainder ${R}_{n}(x)\to 0.$ To prove that ${R}_{n}(x)\to 0,$ we typically use the bound

$$|{R}_{n}(x)|\le \frac{M}{(n+1)\text{!}}{|x-a|}^{n+1}$$

from Taylor’s theorem with remainder.

In the next example, we find the Maclaurin series for *eˣ* and $\sin  \;x$ and show that these series converge to the corresponding functions for all real numbers by proving that the remainders ${R}_{n}(x)\to 0$ for all real numbers *x*.

**Example 6.16.** *Finding Maclaurin Series.* For each of the following functions, find the Maclaurin series and its interval of convergence. Use Section 6.3 to prove that the Maclaurin series for $f$ converges to $f$ on that interval.

1. *eˣ*
2. $\sin  \;x$

**Solution.** 1. Using the *n*th Maclaurin polynomial for *eˣ* found in Example 6.12a., we find that the Maclaurin series for *eˣ* is given by
  $$\sum_{n=0}^{\infty }\frac{{x}^{n}}{n\text{!}}.$$
  To determine the interval of convergence, we use the ratio test. Since
  $$\frac{|{a}_{n+1}|}{|{a}_{n}|}=\frac{{|x|}^{n+1}}{(n+1)\text{!}}\cdot  \frac{n\text{!}}{{|x|}^{n}}=\frac{|x|}{n+1},$$
  we have
  $$\lim_{n\to \infty }\frac{|{a}_{n+1}|}{|{a}_{n}|}=\lim_{n\to \infty }\frac{|x|}{n+1}=0$$
  for all *x*. Therefore, the series converges absolutely for all *x*, and thus, the interval of convergence is $(-\infty ,\infty ).$ To show that the series converges to *eˣ* for all *x*, we use the fact that ${f}^{(n)}(x)={e}^{x}$ for all $n\ge 0$ and *eˣ* is an increasing function on $(-\infty ,\infty ).$ Therefore, for any real number *b*, the maximum value of *eˣ* for all $|x|\le b$ is *eᵇ*. Thus,
  $$|{R}_{n}(x)|\le \frac{{e}^{b}}{(n+1)\text{!}}{|x|}^{n+1}.$$
  Since we just showed that
  $$\sum_{n=0}^{\infty }\frac{|x{|}^{n}}{n\text{!}}$$
  converges for all *x*, by the divergence test, we know that
  $$\lim_{n\to \infty }\frac{{|x|}^{n+1}}{(n+1)\text{!}}=0$$
  for any real number *x*. By combining this fact with the squeeze theorem, the result is $\lim_{n\to \infty }{R}_{n}(x)=0.$
2. Using the *n*th Maclaurin polynomial for $\sin  \;x$ found in Example 6.12b., we find that the Maclaurin series for $\sin  \;x$ is given by
  $$\sum_{n=0}^{\infty }{(-1)}^{n}\frac{{x}^{2n+1}}{(2n+1)\text{!}}.$$
  In order to apply the ratio test, consider
  $$\frac{|{a}_{n+1}|}{|{a}_{n}|}=\frac{{|x|}^{2n+3}}{(2n+3)\text{!}}\cdot  \frac{(2n+1)\text{!}}{{|x|}^{2n+1}}=\frac{{|x|}^{2}}{(2n+3)(2n+2)}.$$
  Since
  $$\lim_{n\to \infty }\frac{{|x|}^{2}}{(2n+3)(2n+2)}=0$$
  for all *x*, we obtain the interval of convergence as $(-\infty ,\infty ).$ To show that the Maclaurin series converges to $\sin  \;x,$ look at ${R}_{n}(x).$ For each *x* there exists a real number *c* between 0 and *x* such that
  $${R}_{n}(x)=\frac{{f}^{(n+1)}(c)}{(n+1)\text{!}}{x}^{n+1}.$$
  Since $|{f}^{(n+1)}(c)|\le 1$ for all integers *n* and all real numbers *c*, we have
  $$|{R}_{n}(x)|\le \frac{{|x|}^{n+1}}{(n+1)\text{!}}$$
  for all real numbers *x*. Using the same idea as in part a., the result is $\lim_{n\to \infty }{R}_{n}(x)=0$ for all *x*, and therefore, the Maclaurin series for $\sin  \;x$ converges to $\sin  \;x$ for all real *x*.

**Checkpoint 6.15.** Find the Maclaurin series for $f(x)=\cos  \;x.$ Use the ratio test to show that the interval of convergence is $(-\infty ,\infty ).$ Show that the Maclaurin series converges to $\cos  \;x$ for all real numbers *x*.

**Solution.** $\sum_{n=0}^{\infty }\frac{{(-1)}^{n}{x}^{2n}}{(2n)\text{!}}$

By the ratio test, the interval of convergence is $(-\infty ,\infty ).$ Since $|{R}_{n}(x)|\le \frac{{|x|}^{n+1}}{(n+1)\text{!}},$ the series converges to $\cos  \;x$ for all real *x*.

**Hint.** Use the Maclaurin polynomials for $\cos  \;x.$

> **Proving that *e* is Irrational.** In this project, we use the Maclaurin polynomials for *eˣ* to prove that *e* is irrational. The proof relies on supposing that *e* is rational and arriving at a contradiction. Therefore, in the following steps, we suppose $e=r\text{/}s$ for some integers *r* and *s* where $s\ne 0.$
> 1. Write the Maclaurin polynomials ${p}_{0}(x),{p}_{1}(x),{p}_{2}(x),{p}_{3}(x),{p}_{4}(x)$ for *eˣ*. Evaluate ${p}_{0}(1),{p}_{1}(1),{p}_{2}(1),{p}_{3}(1),{p}_{4}(1)$ to estimate *e*.
> 2. Let ${R}_{n}(x)$ denote the remainder when using ${p}_{n}(x)$ to estimate *eˣ*. Therefore, ${R}_{n}(x)={e}^{x}-{p}_{n}(x),$ and ${R}_{n}(1)=e-{p}_{n}(1).$ Assuming that $e=\frac{r}{s}$ for integers *r* and *s*, evaluate ${R}_{0}(1),{R}_{1}(1),{R}_{2}(1),{R}_{3}(1),{R}_{4}(1).$
> 3. Using the results from part 2, show that for each remainder ${R}_{0}(1),{R}_{1}(1),{R}_{2}(1),{R}_{3}(1),{R}_{4}(1),$ we can find an integer *k* such that $k{R}_{n}(1)$ is an integer for $n=0,1,2,3,4.$
> 4. Write down the formula for the *n*th Maclaurin polynomial ${p}_{n}(x)$ for *eˣ* and the corresponding remainder ${R}_{n}(x).$ Show that $sn\text{!}{R}_{n}(1)$ is an integer.
> 5. Use Taylor’s theorem to write down an explicit formula for ${R}_{n}(1).$ Conclude that ${R}_{n}(1)\ne 0,$ and therefore, $sn\text{!}{R}_{n}(1)\ne 0.$
> 6. Use Taylor’s theorem to find an estimate on ${R}_{n}(1).$ Use this estimate combined with the result from part 5 to show that $|sn\text{!}{R}_{n}(1)|<\frac{se}{n+1}.$ Conclude that if *n* is large enough, then $|sn\text{!}{R}_{n}(1)|<1.$ Therefore, $sn\text{!}{R}_{n}(1)$ is an integer with magnitude less than 1. Thus, $sn\text{!}{R}_{n}(1)=0.$ But from part 5, we know that $sn\text{!}{R}_{n}(1)\ne 0.$ We have arrived at a contradiction, and consequently, the original supposition that *e* is rational must be false.

### Key Concepts

- Taylor polynomials are used to approximate functions near a value $x=a.$ Maclaurin polynomials are Taylor polynomials at $x=0.$
- The *n*th degree Taylor polynomials for a function $f$ are the partial sums of the Taylor series for $f.$
- If a function $f$ has a power series representation at $x=a,$ then it is given by its Taylor series at $x=a.$
- A Taylor series for $f$ converges to $f$ if and only if $\lim_{n\to \infty }{R}_{n}(x)=0$ where ${R}_{n}(x)=f(x)-{p}_{n}(x).$
- The Taylor series for *eˣ*, $\sin  \;x,$ and $\cos  \;x$ converge to the respective functions for all real *x*.

### Key Equations

|  |  |
|---|---|
| **Taylor series for the function $f$ at the point** $\mathbf{x=a}$ | $\sum_{n=0}^{\infty }\frac{{f}^{(n)}(a)}{n\text{!}}{(x-a)}^{n}=f(a)+{f}^{\prime }(a)(x-a)+\frac{{f}^{\prime\prime }(a)}{2\text{!}}{(x-a)}^{2}+\cdots +\frac{{f}^{(n)}(a)}{n\text{!}}{(x-a)}^{n}+\cdots$ |

### Exercises

In the following exercises, find the Taylor polynomials of degree two approximating the given function centered at the given point.

**1.** $f(x)=1+x+{x}^{2}$ at $a=1$

**2.** $f(x)=1+x+{x}^{2}$ at $a=-1$

**Solution.** $f(-1)=1;{f}^{\prime }(-1)=-1;{f}^{\prime\prime }(-1)=2;f(x)=1-(x+1)+{(x+1)}^{2}$

**3.** $f(x)=\cos  (2x)$ at $a=pi$

**4.** $f(x)=\sin  (2x)$ at $a=\frac{pi}{2}$

**Solution.** ${f}^{\prime }(x)=2\;\cos  (2x);{f}^{\prime\prime }(x)=-4\;\sin  (2x);{p}_{2}(x)=-2(x-\frac{pi}{2})$

**5.** $f(x)=\sqrt{x}$ at $a=4$

**6.** $f(x)=\ln  \;x$ at $a=1$

**Solution.** ${f}^{\prime }(x)=\frac{1}{x};{f}^{\prime\prime }(x)=-\frac{1}{{x}^{2}};{p}_{2}(x)=0+(x-1)-\frac{1}{2}{(x-1)}^{2}$

**7.** $f(x)=\frac{1}{x}$ at $a=1$

**8.** $f(x)={e}^{x}$ at $a=1$

**Solution.** ${p}_{2}(x)=e+e(x-1)+\frac{e}{2}{(x-1)}^{2}$

In the following exercises, verify that the given choice of *n* in the remainder estimate $|{R}_{n}|\le \frac{M}{(n+1)\text{!}}{(x-a)}^{n+1},$ where *M* is the maximum value of $|{f}^{(n+1)}(z)|$ on the interval between *a* and the indicated point, yields $|{R}_{n}|\le \frac{1}{1000}.$ Find the value of the Taylor polynomial *pₙ* of $f$ at the indicated point.  If $\left| \mathbf{R}n \right|$ is not less than $1/1000$, determine what it is.

**9.** **[T]** $\sqrt{10};a=9,n=3$

**10.** **[T]** ${(28)}^{1\text{/}3};a=27,n=1$

**Solution.** $\frac{{d}^{2}}{d{x}^{2}}{x}^{1\text{/}3}=-\frac{2}{9{x}^{5\text{/}3}}\ge -0.00092\dots$ when $x\ge 28$ so the remainder estimate applies to the linear approximation ${x}^{1\text{/}3}\approx {p}_{1}(27)=3+\frac{x-27}{27},$ which gives ${(28)}^{1\text{/}3}\approx 3+\frac{1}{27}=3.\bar{037},$ while ${(28)}^{1\text{/}3}\approx 3.03658.$

**11.** **[T]** $\sin  (6);a=2pi,n=5$

**12.** **[T]** *e*²; $a=0,n=9$

**Solution.** Using the estimate $\frac{{2}^{10}}{10\text{!}}<0.000283$ we can use the Taylor expansion of order 9 to estimate *eˣ* at $x=2.$ as ${e}^{2}\approx {p}_{9}(2)=1+2+\frac{{2}^{2}}{2}+\frac{{2}^{3}}{6}+\cdots +\frac{{2}^{9}}{9\text{!}}=7.3887\dots$ whereas ${e}^{2}\approx 7.3891.$

**13.** **[T]** $\cos  (\frac{pi}{5});a=0,n=4$

**14.** **[T]** $\ln  \;(2);a=1,n=1000$

**Solution.** Since $\frac{{d}^{n}}{d{x}^{n}}(\ln  \;x)={(-1)}^{n-1}\frac{(n-1)\text{!}}{{x}^{n}},{R}_{1000}\approx \frac{1}{1001}.$ One has ${p}_{1000}(1)=\sum_{n=1}^{1000}\frac{{(-1)}^{n-1}}{n}\approx 0.6936$ whereas $\ln  \;(2)\approx 0.6931\cdots .$

**15.** Integrate the approximation $\sin  \;t\approx t-\frac{{t}^{3}}{6}+\frac{{t}^{5}}{120}-\frac{{t}^{7}}{5040}$ evaluated at *πt* to approximate ${\int }_{0}^{1}\frac{\sin  \;pit}{pit}dt.$

**16.** Integrate the approximation ${e}^{x}\approx 1+x+\frac{{x}^{2}}{2}+\cdots +\frac{{x}^{6}}{720}$ evaluated at −*x*² to approximate ${\int }_{0}^{1}{e}^{-{x}^{2}}dx.$

**Solution.** ${\int }_{0}^{1}(1-{x}^{2}+\frac{{x}^{4}}{2}-\frac{{x}^{6}}{6}+\frac{{x}^{8}}{24}-\frac{{x}^{10}}{120}+\frac{{x}^{12}}{720})\;dx$

$=1-\frac{{1}^{3}}{3}+\frac{{1}^{5}}{10}-\frac{{1}^{7}}{42}+\frac{{1}^{9}}{9\cdot  24}-\frac{{1}^{11}}{120\cdot  11}+\frac{{1}^{13}}{720\cdot  13}\approx 0.74683$ whereas ${\int }_{0}^{1}{e}^{-{x}^{2}}dx\approx 0.74682.$

In the following exercises, find the smallest value of *n* such that the remainder estimate $|{R}_{n}|\le \frac{M}{(n+1)\text{!}}{(x-a)}^{n+1},$ where *M* is the maximum value of $|{f}^{(n+1)}(z)|$ on the interval between *a* and the indicated point, yields $|{R}_{n}|\le \frac{1}{1000}$ on the indicated interval.

**17.** $f(x)=\sin  \;x$ on $[-pi,pi],a=0$

**18.** $f(x)=\cos  \;x$ on $[-\frac{pi}{2},\frac{pi}{2}],a=0$

**Solution.** Since ${f}^{(n+1)}(z)$ is $\sin  \;z$ or $\cos  \;z,$ we have $M=1.$ Since $|x-0|\le \frac{pi}{2},$ we seek the smallest *n* such that $\frac{{pi}^{n+1}}{{2}^{n+1}(n+1)\text{!}}\le 0.001.$ The smallest such value is $n=7.$ The remainder estimate is ${R}_{7}\le 0.00092.$

**19.** $f(x)={e}^{-2x}$ on $[-1,1],a=0$

**20.** $f(x)={e}^{-x}$ on $[-3,3],a=0$

**Solution.** Since ${f}^{(n+1)}(z)=\pm {e}^{-z}$ one has $M={e}^{3}.$ Since $|x-0|\le 3,$ one seeks the smallest *n* such that $\frac{{3}^{n+1}{e}^{3}}{(n+1)\text{!}}\le 0.001.$ The smallest such value is $n=14.$ The remainder estimate is ${R}_{14}\le 0.000220.$

In the following exercises, the maximum of the right-hand side of the remainder estimate $|{R}_{1}|\le \frac{\max  |{f}^{\prime\prime }(z)|}{2}{R}^{2}$ on $[a-R,a+R]$ occurs at *a* or $a\pm R.$ Estimate the maximum value of *R* such that $\frac{\max  |{f}^{\prime\prime }(z)|}{2}{R}^{2}\le 0.1$ on $[a-R,a+R]$ by plotting this maximum as a function of *R*.

**21.** **[T]** *eˣ* approximated by $1+x,a=0$

**22.** **[T]** $\sin  \;x$ approximated by *x*, $a=0$

**Solution.**

![This graph has a horizontal line at y=0.2. It also has a curve starting at the origin and concave up. The curve and the line intersect at the ordered pair (0.5966, 0.2).](images/CNX_Calc_Figure_10_03_202.jpg)

Since $\sin  \;x$ is increasing for small *x* and since $\mathrm{si}{n}^{\prime\prime }x=-\sin  \;x,$ the estimate applies whenever ${R}^{2}\sin  (R)\le 0.2,$ which applies up to $R=0.596.$

**23.** **[T]** $\ln  \;x$ approximated by $x-1,a=1$

**24.** **[T]** $\cos  \;x$ approximated by $1,a=0$

**Solution.**

![This graph has a horizontal line at y=0.2. It also has a curve starting at the origin and concave up. The curve and the line intersect at the ordered pair (0.44720, 0.2).](images/CNX_Calc_Figure_10_03_204.jpg)

Since the second derivative of $\cos  \;x$ is $-\cos  \;x$ and since $\cos  \;x$ is decreasing away from $x=0,$ the estimate applies when ${R}^{2}\cos  \;R\le 0.2$ or $R\le 0.447.$

In the following exercises, find the Taylor series of the given function centered at the indicated point.

**25.** ${x}^{4}$ at $a=-1$

**26.** $1+x+{x}^{2}+{x}^{3}$ at $a=-1$

**Solution.** ${(x+1)}^{3}-2{(x+1)}^{2}+2(x+1)$

**27.** $\sin  \;x$ at $a=pi$

**28.** $\cos  \;x$ at $a=2pi$

**Solution.** Values of derivatives are the same as for $x=0$ so $\cos  \;x={\sum_{n=0}^{\infty }(-1)}^{n}\frac{{(x-2pi)}^{2n}}{(2n)\text{!}}$

**29.** $\sin  \;x$ at $x=\frac{pi}{2}$

**30.** $\cos  \;x$ at $x=\frac{pi}{2}$

**Solution.** $\cos  (\frac{pi}{2})=0,-\sin  (\frac{pi}{2})=-1$ so $\cos  \;x=\sum_{n=0}^{\infty }{(-1)}^{n+1}\frac{{(x-\frac{pi}{2})}^{2n+1}}{(2n+1)\text{!}},$ which is also $-\cos  (x-\frac{pi}{2}).$

**31.** ${e}^{x}$ at $a=-1$

**32.** ${e}^{x}$ at $a=1$

**Solution.** The derivatives are ${f}^{(n)}(1)=e$ so ${e}^{x}=e\sum_{n=0}^{\infty }\frac{{(x-1)}^{n}}{n\text{!}}.$

**33.** $\frac{1}{{(x-1)}^{2}}$ at $a=0$ (*Hint:* Differentiate $\frac{1}{1-x}.)$

**34.** $\frac{1}{{(x-1)}^{3}}$ at $a=0$

**Solution.** $\frac{1}{{(x-1)}^{3}}=-(\frac{1}{2})\frac{{d}^{2}}{d{x}^{2}}\;\frac{1}{1-x}=-\sum_{n=0}^{\infty }(\frac{(n+2)(n+1){x}^{n}}{2})$

**35.** $F(x)={\int }_{0}^{x}\cos  (\sqrt{t})\;dt;f(t)=\sum_{n=0}^{\infty }{(-1)}^{n}\frac{{t}^{n}}{(2n)\text{!}}$ at $a=0$ (*Note*: $f$ is the Taylor series of $\cos  (\sqrt{t}).)$

In the following exercises, compute the Taylor series of each function around $x=1.$

**36.** $f(x)=2-x$

**Solution.** $2-x=1-(x-1)$

**37.** $f(x)={x}^{3}$

**38.** $f(x)={(x-2)}^{2}$

**Solution.** ${((x-1)-1)}^{2}={(x-1)}^{2}-2(x-1)+1$

**39.** $f(x)=\ln  \;x$

**40.** $f(x)=\frac{1}{x}$

**Solution.** $\frac{1}{1-(1-x)}=\sum_{n=0}^{\infty }{(-1)}^{n}{(x-1)}^{n}$

**41.** $f(x)=\frac{1}{2x-{x}^{2}}$

**42.** $f(x)=\frac{x}{4x-2{x}^{2}-1}$

**Solution.** $x\sum_{n=0}^{\infty }{2}^{n}{(1-x)}^{2n}=\sum_{n=0}^{\infty }{2}^{n}{(x-1)}^{2n+1}+\sum_{n=0}^{\infty }{2}^{n}{(x-1)}^{2n}$

**43.** $f(x)={e}^{-x}$

**44.** $f(x)={e}^{2x}$

**Solution.** ${e}^{2x}={e}^{2(x-1)+2}={e}^{2}\sum_{n=0}^{\infty }\frac{{2}^{n}{(x-1)}^{n}}{n\text{!}}$

**[T]** In the following exercises, identify the value of *x* such that the given series $\sum_{n=0}^{\infty }{a}_{n}$ is the value of the Maclaurin series of $f(x)$ at $x.$ Approximate the value of $f(x)$ using ${S}_{10}=\sum_{n=0}^{10}{a}_{n}.$

**45.** $\sum_{n=0}^{\infty }\frac{1}{n\text{!}}$

**46.** $\sum_{n=0}^{\infty }\frac{{2}^{n}}{n\text{!}}$

**Solution.** $x={e}^{2};{S}_{10}=\frac{34,913}{4725}\approx 7.3889947$

**47.** $\sum_{n=0}^{\infty }\frac{{(-1)}^{n}{(2pi)}^{2n}}{(2n)\text{!}}$

**48.** $\sum_{n=0}^{\infty }\frac{{(-1)}^{n}{(2pi)}^{2n+1}}{(2n+1)\text{!}}$

**Solution.** $\sin  (2pi)=0;{S}_{10}=8.27\;\times \;{10}^{-5}$

The following exercises make use of the functions ${S}_{5}(x)=x-\frac{{x}^{3}}{6}+\frac{{x}^{5}}{120}$ and ${C}_{4}(x)=1-\frac{{x}^{2}}{2}+\frac{{x}^{4}}{24}$ on $[-pi,pi].$

**49.** **[T]** Plot ${\sin  }^{2}x-{({S}_{5}(x))}^{2}$ on $[-pi,pi].$ Compare the maximum difference with the square of the Taylor remainder estimate for $\sin  \;x.$

**50.** **[T]** Plot ${\cos  }^{2}x-{({C}_{4}(x))}^{2}$ on $[-pi,pi].$ Compare the maximum difference with the square of the Taylor remainder estimate for $\cos  \;x.$

**Solution.**

![This graph has a concave up curve that is symmetrical about the y axis. The lowest point of the graph is the origin with the rest of the curve above the x-axis.](images/CNX_Calc_Figure_10_03_206.jpg)

The difference is small on the interior of the interval but approaches $1$ near the endpoints. The remainder estimate is $|{R}_{4}|=\frac{{pi}^{5}}{120}\approx 2.552.$

**51.** **[T]** Plot $|2{S}_{5}(x){C}_{4}(x)-\sin  (2x)|$ on $[-pi,pi].$

**52.** **[T]** Compare $\frac{{S}_{5}(x)}{{C}_{4}(x)}$ on $[-1,1]$ to $\tan  \;x.$ Compare this with the Taylor remainder estimate for the approximation of $\tan  \;x$ by $x+\frac{{x}^{3}}{3}+\frac{2{x}^{5}}{15}.$

**Solution.**

![This graph has two curves. The solid curve is very flat and close to the x-axis. It passes through the origin. The second curve, a broken line, is concave down and symmetrical about the y-axis. It is very close to the x-axis between -3 and 3.](images/CNX_Calc_Figure_10_03_208.jpg)

The difference is on the order of ${10}^{-4}$ on $[-1,1]$ while the Taylor approximation error is around $0.1$ near $\pm 1.$ The top curve is a plot of ${\tan  }^{2}x-{(\frac{{S}_{5}(x)}{{C}_{4}(x)})}^{2}$ and the lower dashed plot shows ${t}^{2}-{(\frac{{S}_{5}}{{C}_{4}})}^{2}.$

**53.** **[T]** Plot ${e}^{x}-{e}_{4}(x)$ where ${e}_{4}(x)=1+x+\frac{{x}^{2}}{2}+\frac{{x}^{3}}{6}+\frac{{x}^{4}}{24}$ on $[0,2].$ Compare the maximum error with the Taylor remainder estimate.

**54.** (Taylor approximations and root finding.) Recall that Newton’s method ${x}_{n+1}={x}_{n}-\frac{f({x}_{n})}{f\prime ({x}_{n})}$ approximates solutions of $f(x)=0$ near the input ${x}_{0}.$

1. If $f$ and $g$ are inverse functions, explain why a solution of $g(x)=a$ is the value $f(a)\;\text{of}\;f.$
2. Let ${p}_{N}(x)$ be the $N\;\text{th}$ degree Maclaurin polynomial of ${e}^{x}.$ Use Newton’s method to approximate solutions of ${p}_{N}(x)-2=0$ for $N=4,5,6.$
3. Explain why the approximate roots of ${p}_{N}(x)-2=0$ are approximate values of $\ln  \;(2).$

**Solution.** a. Answers will vary. b. The following are the ${x}_{n}$ values after $10$ iterations of Newton’s method to approximation a root of ${p}_{N}(x)-2=0\text{:}$ for $N=4,x=0.6939...;$ for $N=5,x=0.6932...;$ for $N=6,x=0.69315...;.$ (*Note:* $\ln  \;(2)=0.69314...)$ c. Answers will vary.

In the following exercises, use the fact that if $q(x)=\sum_{n=1}^{\infty }{a}_{n}{(x-c)}^{n}$ converges in an interval containing $c,$ then $\lim_{x\to c}q(x)={a}_{0}^{}$ to evaluate each limit using Taylor series.

**55.** $\lim_{x\to 0}\frac{\cos  \;x-1}{{x}^{2}}$

**56.** $\lim_{x\to 0}\frac{\ln  \;(1-{x}^{2})}{{x}^{2}}$

**Solution.** $\frac{\ln  \;(1-{x}^{2})}{{x}^{2}}\to -1$

**57.** $\lim_{x\to 0}\frac{{e}^{{x}^{2}}-{x}^{2}-1}{{x}^{4}}$

**58.** $\lim_{x\to {0}^{+}}\frac{\cos  (\sqrt{x})-1}{2x}$

**Solution.** $\frac{\cos  (\sqrt{x})-1}{2x}\approx \frac{(1-\frac{x}{2}+\frac{{x}^{2}}{4\text{!}}-\cdots )-1}{2x}\to -\frac{1}{4}$

### Key Terms

- **Maclaurin polynomial** — a Taylor polynomial centered at 0; the *n*th Taylor polynomial for $f$ at 0 is the *n*th Maclaurin polynomial for $f$
- **Maclaurin series** — a Taylor series for a function $f$ at $x=0$ is known as a Maclaurin series for $f$
- **Taylor polynomials** — the *n*th Taylor polynomial for $f$ at $x=a$ is ${p}_{n}(x)=f(a)+{f}^{\prime }(a)(x-a)+\frac{{f}^{\prime\prime }(a)}{2\text{!}}{(x-a)}^{2}+\cdots +\frac{{f}^{(n)}(a)}{n\text{!}}{(x-a)}^{n}$
- **Taylor series** — a power series at *a* that converges to a function $f$ on some open interval containing *a*
- **Taylor’s theorem with remainder** — for a function $f$ and the *n*th Taylor polynomial for $f$ at $x=a,$ the remainder ${R}_{n}(x)=f(x)-{p}_{n}(x)$ satisfies ${R}_{n}(x)=\frac{{f}^{(n+1)}(c)}{(n+1)\text{!}}{(x-a)}^{n+1}$ 
for some *c* between *x* and *a*; if there exists an interval *I* containing *a* and a real number *M* such that $|{f}^{(n+1)}(x)|\le M$ for all *x* in *I*, then $|{R}_{n}(x)|\le \frac{M}{(n+1)\text{!}}{|x-a|}^{n+1}$


## 6.4. Working with Taylor Series


**Learning Objectives.**

- Write the terms of the binomial series.
- Recognize the Taylor series expansions of common functions.
- Recognize and apply techniques to find the Taylor series for a function.
- Use Taylor series to solve differential equations.
- Use Taylor series to evaluate nonelementary integrals.

In the preceding section, we defined Taylor series and showed how to find the Taylor series for several common functions by explicitly calculating the coefficients of the Taylor polynomials. In this section we show how to use those Taylor series to derive Taylor series for other functions. We then present two common applications of power series. First, we show how power series can be used to solve differential equations. Second, we show how power series can be used to evaluate integrals when the antiderivative of the integrand cannot be expressed in terms of elementary functions. In one example, we consider $\int {e}^{-{x}^{2}}dx,$ an integral that arises frequently in probability theory.

### The Binomial Series

Our first goal in this section is to determine the Maclaurin series for the function $f(x)={(1+x)}^{r}$ for all real numbers $r.$ The Maclaurin series for this function is known as the *binomial series*. We begin by considering the simplest case: $r$ is a nonnegative integer. We recall that, for $r=0,1,2,3,4,f(x)={(1+x)}^{r}$ can be written as

$$\begin{matrix}\\f(x)={(1+x)}^{0}=1,\\f(x)={(1+x)}^{1}=1+x,\\f(x)={(1+x)}^{2}=1+2x+{x}^{2},\\f(x)={(1+x)}^{3}=1+3x+3{x}^{2}+{x}^{3},\\f(x)={(1+x)}^{4}=1+4x+6{x}^{2}+4{x}^{3}+{x}^{4}.\end{matrix}$$

The expressions on the right-hand side are known as binomial expansions and the coefficients are known as binomial coefficients. More generally, for any nonnegative integer $r,$ the binomial coefficient of ${x}^{n}$ in the binomial expansion of ${(1+x)}^{r}$ is given by

$$(\begin{matrix}r\\n\end{matrix})=\frac{r\text{!}}{n\text{!}(r-n)\text{!}}$$

and

$$\begin{matrix}f(x) & ={(1+x)}^{r}\\ & =(\begin{matrix}r\\0\end{matrix})1+(\begin{matrix}r\\1\end{matrix})x+(\begin{matrix}r\\2\end{matrix}){x}^{2}+(\begin{matrix}r\\3\end{matrix}){x}^{3}+\cdots +(\begin{matrix}r\\r-1\end{matrix}){x}^{r-1}+(\begin{matrix}r\\r\end{matrix}){x}^{r}\\ & =\sum_{n=0}^{r}(\begin{matrix}r\\n\end{matrix}){x}^{n}.\end{matrix}$$

For example, using this formula for $r=5,$ we see that

$$\begin{matrix}f(x) & ={(1+x)}^{5}\\ & =(\begin{matrix}5\\0\end{matrix})1+(\begin{matrix}5\\1\end{matrix})x+(\begin{matrix}5\\2\end{matrix}){x}^{2}+(\begin{matrix}5\\3\end{matrix}){x}^{3}+(\begin{matrix}5\\4\end{matrix}){x}^{4}+(\begin{matrix}5\\5\end{matrix}){x}^{5}\\ & =\frac{5\text{!}}{0\text{!}5\text{!}}1+\frac{5\text{!}}{1\text{!}4\text{!}}x+\frac{5\text{!}}{2\text{!}3\text{!}}{x}^{2}+\frac{5\text{!}}{3\text{!}2\text{!}}{x}^{3}+\frac{5\text{!}}{4\text{!}1\text{!}}{x}^{4}+\frac{5\text{!}}{5\text{!}0\text{!}}{x}^{5}\\ & =1+5x+10{x}^{2}+10{x}^{3}+5{x}^{4}+{x}^{5}.\end{matrix}$$

We now consider the case when the exponent $r$ is any real number, not necessarily a nonnegative integer. If $r$ is not a nonnegative integer, then $f(x)={(1+x)}^{r}$ cannot be written as a finite polynomial. However, we can find a power series for $f.$ Specifically, we look for the Maclaurin series for $f.$ To do this, we find the derivatives of $f$ and evaluate them at $x=0.$

$$\begin{matrix}f(x) & = & {(1+x)}^{r} &  &  & f(0) & = & 1\\{f}^{\prime }(x) & = & r{(1+x)}^{r-1} &  &  & f\prime (0) & = & r\\{f}^{\prime\prime }(x) & = & r(r-1){(1+x)}^{r-2} &  &  & {f}^{\prime\prime }(0) & = & r(r-1)\\f\prime\prime\prime (x) & = & r(r-1)(r-2){(1+x)}^{r-3} &  &  & f\prime\prime\prime (0) & = & r(r-1)(r-2)\\{f}^{(n)}(x) & = & r(r-1)(r-2)\cdots (r-n+1){(1+x)}^{r-n} &  &  & {f}^{(n)}(0) & = & r(r-1)(r-2)\cdots (r-n+1)\end{matrix}$$

We conclude that the coefficients in the binomial series are given by

$$\frac{{f}^{(n)}(0)}{n\text{!}}=\frac{r(r-1)(r-2)\cdots (r-n+1)}{n\text{!}}.$$

We note that if $r$ is a nonnegative integer, then the $(r+1)\text{st}$ derivative ${f}^{(r+1)}$ is the zero function, and the series terminates. In addition, if $r$ is a nonnegative integer, then Section 6.4 for the coefficients agrees with Section 6.4 for the coefficients, and the formula for the binomial series agrees with Section 6.4 for the finite binomial expansion. More generally, to denote the binomial coefficients for any real number $r,$ we define

$$(\begin{matrix}r\\n\end{matrix})=\frac{r(r-1)(r-2)\cdots (r-n+1)}{n\text{!}}.$$

With this notation, we can write the binomial series for ${(1+x)}^{r}$ as

$$\sum_{n=0}^{\infty }(\begin{matrix}r\\n\end{matrix}){x}^{n}=1+rx+\frac{r(r-1)}{2\text{!}}{x}^{2}+\cdots +\frac{r(r-1)\cdots (r-n+1)}{n\text{!}}{x}^{n}+\cdots .$$

We now need to determine the interval of convergence for the binomial series Section 6.4. We apply the ratio test. Consequently, we consider

$$\begin{matrix}\frac{|{a}_{n+1}|}{|{a}_{n}|} & =\frac{|r(r-1)(r-2)\cdots (r-n)|{|x|}^{n+1}}{(n+1)\text{!}}\cdot  \frac{n\text{!}}{|r(r-1)(r-2)\cdots (r-n+1)|{|x|}^{n}}\\ & =\frac{|r-n||x|}{|n+1|}.\end{matrix}$$

Since

$$\lim_{n\to \infty }\frac{|{a}_{n+1}|}{|{a}_{n}|}=|x|<1$$

if and only if $|x|<1,$ we conclude that the interval of convergence for the binomial series is $(-1,1).$ The behavior at the endpoints depends on $r.$ It can be shown that for $r\ge 0$ the series converges at both endpoints; for $-1<r<0,$ the series converges at $x=1$ and diverges at $x=-1;$ and for $r<-1,$ the series diverges at both endpoints. The binomial series does converge to ${(1+x)}^{r}$ in $(-1,1)$ for all real numbers $r,$ but proving this fact by showing that the remainder ${R}_{n}(x)\to 0$ is difficult.

> **Definition.** For any real number $r,$ the Maclaurin series for $f(x)={(1+x)}^{r}$ is the binomial series. It converges to $f$ for $|x|<1,$ and we write
> $$\begin{matrix}{(1+x)}^{r} & =\sum_{n=0}^{\infty }(\begin{matrix}r\\n\end{matrix}){x}^{n}\\ & =1+rx+\frac{r(r-1)}{2\text{!}}{x}^{2}+\cdots +\frac{r(r-1)\cdots (r-n+1)}{n\text{!}}{x}^{n}+\cdots \end{matrix}$$
> for $|x|<1.$

We can use this definition to find the binomial series for $f(x)=\sqrt{1+x}$ and use the series to approximate $\sqrt{1.5}.$

**Example 6.17.** *Finding Binomial Series.* 1. Find the binomial series for $f(x)=\sqrt{1+x}.$
2. Use the third-order Maclaurin polynomial ${p}_{3}(x)$ to estimate $\sqrt{1.5}.$ Use Taylor’s theorem to bound the error. Use a graphing utility to compare the graphs of $f$ and ${p}_{3}.$

**Solution.** 1. Here $r=\frac{1}{2}.$ Using the definition for the binomial series, we obtain
  $$\begin{matrix}\sqrt{1+x} & =1+\frac{1}{2}x+\frac{(1\text{/}2)(-1\text{/}2)}{2\text{!}}{x}^{2}+\frac{(1\text{/}2)(-1\text{/}2)(-3\text{/}2)}{3\text{!}}{x}^{3}+\cdots \\ & =1+\frac{1}{2}x-\frac{1}{2\text{!}}\;\frac{1}{{2}^{2}}{x}^{2}+\frac{1}{3\text{!}}\;\frac{1\cdot  3}{{2}^{3}}{x}^{3}-\cdots +\frac{{(-1)}^{n+1}}{n\text{!}}\;\frac{1\cdot  3\cdot  5\cdots (2n-3)}{{2}^{n}}{x}^{n}+\cdots \\ & =1+\sum_{n=1}^{\infty }\frac{{(-1)}^{n+1}}{n\text{!}}\;\frac{1\cdot  3\cdot  5\cdots (2n-3)}{{2}^{n}}{x}^{n}.\end{matrix}$$
2. From the result in part a. the third-order Maclaurin polynomial is
  $${p}_{3}(x)=1+\frac{1}{2}x-\frac{1}{8}{x}^{2}+\frac{1}{16}{x}^{3}.$$
  Therefore,
  $$\begin{matrix}\sqrt{1.5} & =\sqrt{1+0.5}\\ & \approx 1+\frac{1}{2}(0.5)-\frac{1}{8}{(0.5)}^{2}+\frac{1}{16}{(0.5)}^{3}\\ & \approx 1.2266.\end{matrix}$$
  From Taylor’s theorem, the error satisfies
  $${R}_{3}(0.5)=\frac{{f}^{(4)}(c)}{4\text{!}}{(0.5)}^{4}$$
  for some $c$ between $0$ and $0.5.$ Since ${f}^{(4)}(x)=-\frac{15}{{2}^{4}{(1+x)}^{7\text{/}2}},$ and the maximum value of $|{f}^{(4)}(x)|$ on the interval $(0,0.5)$ occurs at $x=0,$ we have
  $$|{R}_{3}(0.5)|\le \frac{15}{4\text{!}{2}^{4}}{(0.5)}^{4}\approx 0.00244.$$
  The function and the Maclaurin polynomial ${p}_{3}$ are graphed in Figure 6.9.
  images/CNX_Calc_Figure_10_04_001.jpg

**Checkpoint 6.16.** Find the binomial series for $f(x)=\frac{1}{{(1+x)}^{2}}.$

**Solution.** $\sum_{n=0}^{\infty }{(-1)}^{n}(n+1){x}^{n}$

**Hint.** Use the definition of binomial series for $r=-2.$

### Common Functions Expressed as Taylor Series

At this point, we have derived Maclaurin series for exponential, trigonometric, and logarithmic functions, as well as functions of the form $f(x)={(1+x)}^{r}.$ In Section 6.4, we summarize the results of these series. We remark that the convergence of the Maclaurin series for $f(x)=\ln  \;(1+x)$ at the endpoint $x=1$ and the Maclaurin series for $f(x)={\tan  }^{-1}x$ at the endpoints $x=1$ and $x=-1$ relies on a more advanced theorem than we present here. (Refer to Abel’s theorem for a discussion of this more technical point.)

|  |  |  |
|---|---|---|
| $f(x)=\frac{1}{1-x}$ | $\sum_{n=0}^{\infty }{x}^{n}$ | $-1<x<1$ |
| $f(x)={e}^{x}$ | $\sum_{n=0}^{\infty }\frac{{x}^{n}}{n\text{!}}$ | $-\infty <x<\infty$ |
| $f(x)=\sin  \;x$ | $\sum_{n=0}^{\infty }{(-1)}^{n}\frac{{x}^{2n+1}}{(2n+1)\text{!}}$ | $-\infty <x<\infty$ |
| $f(x)=\cos  \;x$ | $\sum_{n=0}^{\infty }{(-1)}^{n}\frac{{x}^{2n}}{(2n)\text{!}}$ | $-\infty <x<\infty$ |
| $f(x)=\ln  \;(1+x)$ | $\sum_{n=1}^{\infty }{(-1)}^{n+1}\frac{{x}^{n}}{n}$ | $-1<x\le 1$ |
| $f(x)={\tan  }^{-1}x$ | $\sum_{n=0}^{\infty }{(-1)}^{n}\frac{{x}^{2n+1}}{2n+1}$ | $-1\le x\le 1$ |
| $f(x)={(1+x)}^{r}$ | $\sum_{n=0}^{\infty }(\begin{matrix}r\\n\end{matrix}){x}^{n}$ | $-1<x<1$ |

Earlier in the chapter, we showed how you could combine power series to create new power series. Here we use these properties, combined with the Maclaurin series in Section 6.4, to create Maclaurin series for other functions.

**Example 6.18.** *Deriving Maclaurin Series from Known Series.* Find the Maclaurin series of each of the following functions by using one of the series listed in Section 6.4.

1. $f(x)=\cos  \sqrt{x}$
2. $f(x)=\sinh  \;x$

**Solution.** 1. Using the Maclaurin series for $\cos  \;x$ we find that the Maclaurin series for $\cos  \sqrt{x}$ is given by
  $$\begin{matrix}\sum_{n=0}^{\infty }\frac{{(-1)}^{n}{(\sqrt{x})}^{2n}}{(2n)\text{!}} & =\sum_{n=0}^{\infty }\frac{{(-1)}^{n}{x}^{n}}{(2n)\text{!}}\\ & =1-\frac{x}{2\text{!}}+\frac{{x}^{2}}{4\text{!}}-\frac{{x}^{3}}{6\text{!}}+\frac{{x}^{4}}{8\text{!}}-\cdots .\end{matrix}$$
  This series converges to $\cos  \sqrt{x}$ for all $x$ in the domain of $\cos  \sqrt{x};$ that is, for all $x\ge 0.$
2. To find the Maclaurin series for $\sinh  \;x,$ we use the fact that
  $$\sinh  \;x=\frac{{e}^{x}-{e}^{-x}}{2}.$$
  Using the Maclaurin series for ${e}^{x},$ we see that the $n\text{th}$ term in the Maclaurin series for $\sinh  \;x$ is given by
  $$\frac{{x}^{n}}{n\text{!}}-\frac{{(-x)}^{n}}{n\text{!}}.$$
  For $n$ even, this term is zero. For $n$ odd, this term is $\frac{2{x}^{n}}{n\text{!}}.$ Therefore, the Maclaurin series for $\sinh  \;x$ has only odd-order terms and is given by
  $$\sum_{n=0}^{\infty }\frac{{x}^{2n+1}}{(2n+1)\text{!}}=x+\frac{{x}^{3}}{3\text{!}}+\frac{{x}^{5}}{5\text{!}}+\cdots .$$

**Checkpoint 6.17.** Find the Maclaurin series for $\sin  ({x}^{2}).$

**Solution.** $\sum_{n=0}^{\infty }\frac{{(-1)}^{n}{x}^{4n+2}}{(2n+1)\text{!}}$

**Hint.** Use the Maclaurin series for $\sin  \;x.$

We also showed previously in this chapter how power series can be differentiated term by term to create a new power series. In Example 6.19, we differentiate the binomial series for $\sqrt{1+x}$ term by term to find the binomial series for $\frac{1}{\sqrt{1+x}}.$ Note that we could construct the binomial series for $\frac{1}{\sqrt{1+x}}$ directly from the definition, but differentiating the binomial series for $\sqrt{1+x}$ is an easier calculation.

**Example 6.19.** *Differentiating a Series to Find a New Series.* Use the binomial series for $\sqrt{1+x}$ to find the binomial series for $\frac{1}{\sqrt{1+x}}.$

**Solution.** The two functions are related by

$$\frac{d}{dx}\sqrt{1+x}=\frac{1}{2\sqrt{1+x}},$$

so the binomial series for $\frac{1}{\sqrt{1+x}}$ is given by

$$\begin{matrix}\frac{1}{\sqrt{1+x}} & =2\frac{d}{dx}\sqrt{1+x}\\ & =1+\sum_{n=1}^{\infty }\frac{{(-1)}^{n}}{n\text{!}}\;\frac{1\cdot  3\cdot  5\cdots (2n-1)}{{2}^{n}}{x}^{n}.\end{matrix}$$

**Checkpoint 6.18.** Find the binomial series for $f(x)=\frac{1}{{(1+x)}^{3\text{/}2}}$

**Solution.** $\sum_{n=1}^{\infty }\frac{{(-1)}^{n}}{n\text{!}}\;\frac{1\cdot  3\cdot  5\cdots (2n-1)}{{2}^{n}}{x}^{n}$

**Hint.** Differentiate the series for $\frac{1}{\sqrt{1+x}}.$

In this example, we differentiated a known Taylor series to construct a Taylor series for another function. The ability to differentiate power series term by term makes them a powerful tool for solving differential equations. We now show how this is accomplished.

### Solving Differential Equations with Power Series

Consider the differential equation

$${y}^{\prime }(x)=y.$$

Recall that this is a first-order separable equation and its solution is $y=C{e}^{x}.$ This equation is easily solved using techniques discussed earlier in the text. For most differential equations, however, we do not yet have analytical tools to solve them. Power series are an extremely useful tool for solving many types of differential equations. In this technique, we look for a solution of the form $y=\sum_{n=0}^{\infty }{c}_{n}{x}^{n}$ and determine what the coefficients would need to be. In the next example, we consider an initial-value problem involving ${y}^{\prime }=y$ to illustrate the technique.

**Example 6.20.** *Power Series Solution of a Differential Equation.* Use power series to solve the initial-value problem

$${y}^{\prime }=y,\;y(0)=3.$$

**Solution.** Suppose that there exists a power series solution

$$y(x)=\sum_{n=0}^{\infty }{c}_{n}{x}^{n}={c}_{0}+{c}_{1}x+{c}_{2}{x}^{2}+{c}_{3}{x}^{3}+{c}_{4}{x}^{4}+\cdots .$$

Differentiating this series term by term, we obtain

$${y}^{\prime }={c}_{1}+2{c}_{2}x+3{c}_{3}{x}^{2}+4{c}_{4}{x}^{3}+\cdots .$$

If *y* satisfies the differential equation, then

$${c}_{0}+{c}_{1}x+{c}_{2}{x}^{2}+{c}_{3}{x}^{3}+\cdots ={c}_{1}+2{c}_{2}x+3{c}_{3}{x}^{2}+4{c}_{3}{x}^{3}+\cdots .$$

Using [Section 6.2](chapter_06.md#62-properties-of-power-series) on the uniqueness of power series representations, we know that these series can only be equal if their coefficients are equal. Therefore,

$$\begin{matrix}{c}_{0}={c}_{1},\\{c}_{1}=2{c}_{2},\\{c}_{2}=3{c}_{3},\\{c}_{3}=4{c}_{4},\\\vdots .\end{matrix}$$

Using the initial condition $y(0)=3$ combined with the power series representation

$$y(x)={c}_{0}+{c}_{1}x+{c}_{2}{x}^{2}+{c}_{3}{x}^{3}+\cdots ,$$

we find that ${c}_{0}=3.$ We are now ready to solve for the rest of the coefficients. Using the fact that ${c}_{0}=3,$ we have

$$\begin{matrix}\\\\{c}_{1}={c}_{0}=3=\frac{3}{1\text{!}},\\{c}_{2}=\frac{{c}_{1}}{2}=\frac{3}{2}=\frac{3}{2\text{!}},\\{c}_{3}=\frac{{c}_{2}}{3}=\frac{3}{3\cdot  2}=\frac{3}{3\text{!}},\\{c}_{4}=\frac{{c}_{3}}{4}=\frac{3}{4\cdot  3\cdot  2}=\frac{3}{4\text{!}}.\end{matrix}$$

Therefore,

$$\begin{matrix}y & =3[1+\frac{1}{1\text{!}}x+\frac{1}{2\text{!}}{x}^{2}+\frac{1}{3\text{!}}{x}^{3}+\frac{1}{4\text{!}}{x}^{4}+\cdots ]\\ & =3\sum_{n=0}^{\infty }\frac{{x}^{n}}{n\text{!}}.\end{matrix}$$

You might recognize

$$\sum_{n=0}^{\infty }\frac{{x}^{n}}{n\text{!}}$$

as the Taylor series for ${e}^{x}.$ Therefore, the solution is $y=3{e}^{x}.$

**Checkpoint 6.19.** Use power series to solve ${y}^{\prime }=2y,\;y(0)=5.$

**Solution.** $y=5{e}^{2x}$

**Hint.** The equations for the first several coefficients ${c}_{n}$ will satisfy ${c}_{0}=2{c}_{1},{c}_{1}=2\cdot  2{c}_{2},{c}_{2}=2\cdot  3{c}_{3}\text{,}\dots \text{.}$ In general, for all $n\ge 0,{c}_{n}=2(n+1){C}_{n+1}.$

We now consider an example involving a differential equation that we cannot solve using previously discussed methods. This differential equation

$${y}^{\prime\prime }-xy=0$$

is known as Airy’s equation. It has many applications in mathematical physics, such as modeling the diffraction of light. Here we show how to solve it using power series.

**Example 6.21.** *Power Series Solution of Airy’s Equation.* Use power series to solve

$${y}^{\prime\prime }-xy=0$$

with the initial conditions $y(0)=a$ and $y\prime (0)=b.$

**Solution.** We look for a solution of the form

$$y=\sum_{n=0}^{\infty }{c}_{n}{x}^{n}={c}_{0}+{c}_{1}x+{c}_{2}{x}^{2}+{c}_{3}{x}^{3}+{c}_{4}{x}^{4}+\cdots .$$

Differentiating this function term by term, we obtain

$$\begin{matrix}{y}^{\prime } & = & {c}_{1}+2{c}_{2}x+3{c}_{3}{x}^{2}+4{c}_{4}{x}^{3}+\cdots ,\\{y}^{\prime\prime } & = & 2\cdot  1{c}_{2}+3\cdot  2{c}_{3}x+4\cdot  3{c}_{4}{x}^{2}+\cdots .\end{matrix}$$

If *y* satisfies the equation ${y}^{\prime\prime }=xy,$ then

$$2\cdot  1{c}_{2}+3\cdot  2{c}_{3}x+4\cdot  3{c}_{4}{x}^{2}+\cdots =x({c}_{0}+{c}_{1}x+{c}_{2}{x}^{2}+{c}_{3}{x}^{3}+\cdots ).$$

Using [Section 6.2](chapter_06.md#62-properties-of-power-series) on the uniqueness of power series representations, we know that coefficients of the same degree must be equal. Therefore,

$$\begin{matrix}2\cdot  1{c}_{2}=0,\\3\cdot  2{c}_{3}={c}_{0},\\4\cdot  3{c}_{4}={c}_{1},\\5\cdot  4{c}_{5}={c}_{2},\\\vdots .\end{matrix}$$

More generally, for $n\ge 3,$ we have $n\cdot  (n-1){c}_{n}={c}_{n-3}.$ In fact, all coefficients can be written in terms of ${c}_{0}$ and ${c}_{1}.$ To see this, first note that ${c}_{2}=0.$ Then

$$\begin{matrix}\\\\{c}_{3}=\frac{{c}_{0}}{3\cdot  2},\\{c}_{4}=\frac{{c}_{1}}{4\cdot  3}.\end{matrix}$$

For ${c}_{5},{c}_{6},{c}_{7},$ we see that

$$\begin{matrix}\\\\{c}_{5}=\frac{{c}_{2}}{5\cdot  4}=0,\\{c}_{6}=\frac{{c}_{3}}{6\cdot  5}=\frac{{c}_{0}}{6\cdot  5\cdot  3\cdot  2},\\{c}_{7}=\frac{{c}_{4}}{7\cdot  6}=\frac{{c}_{1}}{7\cdot  6\cdot  4\cdot  3}.\end{matrix}$$

Therefore, the series solution of the differential equation is given by

$$y={c}_{0}+{c}_{1}x+0\cdot  {x}^{2}+\frac{{c}_{0}}{3\cdot  2}{x}^{3}+\frac{{c}_{1}}{4\cdot  3}{x}^{4}+0\cdot  {x}^{5}+\frac{{c}_{0}}{6\cdot  5\cdot  3\cdot  2}{x}^{6}+\frac{{c}_{1}}{7\cdot  6\cdot  4\cdot  3}{x}^{7}+\cdots .$$

The initial condition $y(0)=a$ implies ${c}_{0}=a.$ Differentiating this series term by term and using the fact that ${y}^{\prime }(0)=b,$ we conclude that ${c}_{1}=b.$ Therefore, the solution of this initial-value problem is

$$y=a(1+\frac{{x}^{3}}{3\cdot  2}+\frac{{x}^{6}}{6\cdot  5\cdot  3\cdot  2}+\cdots )+b(x+\frac{{x}^{4}}{4\cdot  3}+\frac{{x}^{7}}{7\cdot  6\cdot  4\cdot  3}+\cdots ).$$

**Checkpoint 6.20.** Use power series to solve ${y}^{\prime\prime }+{x}^{2}y=0$ with the initial condition $y(0)=a$ and ${y}^{\prime }(0)=b.$

**Solution.** $y=a(1-\frac{{x}^{4}}{3\cdot  4}+\frac{{x}^{8}}{3\cdot  4\cdot  7\cdot  8}-\cdots )+b(x-\frac{{x}^{5}}{4\cdot  5}+\frac{{x}^{9}}{4\cdot  5\cdot  8\cdot  9}-\cdots )$

**Hint.** The coefficients satisfy ${c}_{0}=a,{c}_{1}=b,{c}_{2}=0,{c}_{3}=0,$ and for $n\ge 4,n(n-1){c}_{n}=-{c}_{n-4}.$

### Evaluating Nonelementary Integrals

Solving differential equations is one common application of power series. We now turn to a second application. We show how power series can be used to evaluate integrals involving functions whose antiderivatives cannot be expressed using elementary functions.

One integral that arises often in applications in probability theory is $\int {e}^{-{x}^{2}}dx.$ Unfortunately, the antiderivative of the integrand ${e}^{-{x}^{2}}$ is not an elementary function. By elementary function, we mean a function that can be written using a finite number of algebraic combinations or compositions of exponential, logarithmic, trigonometric, or power functions. We remark that the term “elementary function” is not synonymous with noncomplicated function. For example, the function $f(x)=\sqrt{{x}^{2}-3x}+{e}^{{x}^{3}}-\sin  (5x+4)$ is an elementary function, although not a particularly simple-looking function. Any integral of the form $\int f(x)\;dx$ where the antiderivative of $f$ cannot be written as an elementary function is considered a *nonelementary integral*.

Nonelementary integrals cannot be evaluated using the basic integration techniques discussed earlier. One way to evaluate such integrals is by expressing the integrand as a power series and integrating term by term. We demonstrate this technique by considering $\int {e}^{-{x}^{2}}dx.$

**Example 6.22.** *Using Taylor Series to Evaluate a Definite Integral.* 1. Express $\int {e}^{-{x}^{2}}dx$ as an infinite series.
2. Evaluate ${\int }_{0}^{1}{e}^{-{x}^{2}}dx$ to within an error of $0.01.$

**Solution.** 1. The Maclaurin series for ${e}^{-{x}^{2}}$ is given by
  $$\begin{matrix}{e}^{-{x}^{2}} & =\sum_{n=0}^{\infty }\frac{{(-{x}^{2})}^{n}}{n\text{!}}\\ & =1-{x}^{2}+\frac{{x}^{4}}{2\text{!}}-\frac{{x}^{6}}{3\text{!}}+\cdots +{(-1)}^{n}\frac{{x}^{2n}}{n\text{!}}+\cdots \\ & =\sum_{n=0}^{\infty }{(-1)}^{n}\frac{{x}^{2n}}{n\text{!}}.\end{matrix}$$
  Therefore,
  $$\begin{matrix}\int {e}^{-{x}^{2}}dx & =\int (1-{x}^{2}+\frac{{x}^{4}}{2\text{!}}-\frac{{x}^{6}}{3\text{!}}+\cdots +{(-1)}^{n}\frac{{x}^{2n}}{n\text{!}}+\cdots )\;dx\\ & =C+x-\frac{{x}^{3}}{3}+\frac{{x}^{5}}{5\cdot  2\text{!}}-\frac{{x}^{7}}{7\cdot  3\text{!}}+\cdots +{(-1)}^{n}\frac{{x}^{2n+1}}{(2n+1)n\text{!}}+\cdots .\end{matrix}$$
2. Using the result from part a. we have
  $${\int }_{0}^{1}{e}^{-{x}^{2}}dx=1-\frac{1}{3}+\frac{1}{10}-\frac{1}{42}+\frac{1}{216}-\cdots .$$
  The sum of the first four terms is approximately $0.74.$ By the alternating series test, this estimate is accurate to within an error of less than $\frac{1}{216}\approx 0.0046296<0.01.$

**Checkpoint 6.21.** Express $\int \cos  \sqrt{x}dx$ as an infinite series. Evaluate ${\int }_{0}^{1}\cos  \sqrt{x}dx$ to within an error of $0.01.$

**Solution.** $C+\sum_{n=1}^{\infty }{(-1)}^{n+1}\frac{{x}^{n}}{n(2n-2)\text{!}}$ The definite integral is approximately $0.514$ to within an error of $0.01.$

**Hint.** Use the series found in Example 6.18.

As mentioned above, the integral $\int {e}^{-{x}^{2}}dx$ arises often in probability theory. Specifically, it is used when studying data sets that are normally distributed, meaning the data values lie under a bell-shaped curve. For example, if a set of data values is normally distributed with mean $mu$ and standard deviation $sigma,$ then the probability that a randomly chosen value lies between $x=a$ and $x=b$ is given by

$$\frac{1}{sigma\sqrt{2pi}}{\int }_{a}^{b}{e}^{-{(x-mu)}^{2}\text{/}(2{sigma}^{2})}dx.$$

(See Figure 6.10.)

![If data values are normally distributed with mean $mu$ and standard deviation $sigma,$ the probability that a randomly selected data value is between $a$ and $b$ is the area under the curve $y=\frac{1}{sigma\sqrt{2pi}}{e}^{-{(x-mu)}^{2}\text{/}(2{sigma}^{2})}$ between $x=a$ and $x=b.$](images/CNX_Calc_Figure_10_04_003.jpg)

To simplify this integral, we typically let $z=\frac{x-mu}{sigma}.$ This quantity $z$ is known as the $z$ score of a data value. With this simplification, integral Section 6.4 becomes

$$\frac{1}{\sqrt{2pi}}{\int }_{(a-mu)\text{/}sigma}^{(b-mu)\text{/}sigma}{e}^{-{z}^{2}\text{/}2}dz.$$

In Example 6.23, we show how we can use this integral in calculating probabilities.

**Example 6.23.** *Using Maclaurin Series to Approximate a Probability.* Suppose a set of standardized test scores are normally distributed with mean $mu=100$ and standard deviation $sigma=50.$ Use Section 6.4 and the first six terms in the Maclaurin series for ${e}^{-{x}^{2}\text{/}2}$ to approximate the probability that a randomly selected test score is between $x=100$ and $x=200.$ Use the alternating series test to determine how accurate your approximation is.

**Solution.** Since $mu=100,sigma=50,$ and we are trying to determine the area under the curve from $a=100$ to $b=200,$ integral Section 6.4 becomes

$$\frac{1}{\sqrt{2pi}}{\int }_{0}^{2}{e}^{-{z}^{2}\text{/}2}dz.$$

The Maclaurin series for ${e}^{-{x}^{2}\text{/}2}$ is given by

$$\begin{matrix}{e}^{-{x}^{2}\text{/}2} & =\sum_{n=0}^{\infty }\frac{{(-\frac{{x}^{2}}{2})}^{n}}{n\text{!}}\\ & =1-\frac{{x}^{2}}{{2}^{1}\cdot  1\text{!}}+\frac{{x}^{4}}{{2}^{2}\cdot  2\text{!}}-\frac{{x}^{6}}{{2}^{3}\cdot  3\text{!}}+\cdots +{(-1)}^{n}\frac{{x}^{2n}}{{2}^{n}\cdot  n\text{!}}+\cdots \\ & =\sum_{n=0}^{\infty }{(-1)}^{n}\frac{{x}^{2}{}^{n}}{{2}^{n}\cdot  n\text{!}}.\end{matrix}$$

Therefore,

$$\begin{matrix}\frac{1}{\sqrt{2pi}}\int {e}^{-{z}^{2}\text{/}2}dz & = & \frac{1}{\sqrt{2pi}}\int (1-\frac{{z}^{2}}{{2}^{1}\cdot  1\text{!}}+\frac{{z}^{4}}{{2}^{2}\cdot  2\text{!}}-\frac{{z}^{6}}{{2}^{3}\cdot  3\text{!}}+\cdots +{(-1)}^{n}\frac{{z}^{2n}}{{2}^{n}\cdot  n\text{!}}+\cdots )\;dz\\ & = & \frac{1}{\sqrt{2pi}}(C+z-\frac{{z}^{3}}{3\cdot  {2}^{1}\cdot  1\text{!}}+\frac{{z}^{5}}{5\cdot  {2}^{2}\cdot  2\text{!}}-\frac{{z}^{7}}{7\cdot  {2}^{3}\cdot  3\text{!}}+\cdots +{(-1)}^{n}\frac{{z}^{2n+1}}{(2n+1){2}^{n}\cdot  n\text{!}}+\cdots )\\\frac{1}{\sqrt{2pi}}{\int }_{0}^{2}{e}^{-{z}^{2}\text{/}2}dz & = & \frac{1}{\sqrt{2pi}}(2-\frac{8}{6}+\frac{32}{40}-\frac{128}{336}+\frac{512}{3456}-\frac{{2}^{11}}{11\cdot  {2}^{5}\cdot  5\text{!}}+\cdots ).\end{matrix}$$

Using the first five terms, we estimate that the probability is approximately $0.4922.$ By the alternating series test, we see that this estimate is accurate to within

$$\frac{1}{\sqrt{2pi}}\;\frac{{2}^{13}}{13\cdot  {2}^{6}\cdot  6\text{!}}\approx 0.00546.$$

**Analysis.** If you are familiar with probability theory, you may know that the probability that a data value is within two standard deviations of the mean is approximately $95\% .$ Here we calculated the probability that a data value is between the mean and two standard deviations above the mean, so the estimate should be around $47.5\% .$ The estimate, combined with the bound on the accuracy, falls within this range.

**Checkpoint 6.22.** Use the first five terms of the Maclaurin series for ${e}^{-{x}^{2}\text{/}2}$ to estimate the probability that a randomly selected test score is between $100$ and $150.$ Use the alternating series test to determine the accuracy of this estimate.

**Solution.** The estimate is approximately $0.3414.$ This estimate is accurate to within $0.0000094.$

**Hint.** Evaluate ${\int }_{0}^{1}{e}^{-{z}^{2}\text{/}2}dz$ using the first five terms of the Maclaurin series for ${e}^{-{z}^{2}\text{/}2}.$

Another application in which a nonelementary integral arises involves the period of a pendulum. The integral is

$${\int }_{0}^{pi\text{/}2}\frac{dtheta}{\sqrt{1-{k}^{2}{\sin  }^{2}theta}}.$$

An integral of this form is known as an elliptic integral of the first kind. Elliptic integrals originally arose when trying to calculate the arc length of an ellipse. We now show how to use power series to approximate this integral.

**Example 6.24.** *Period of a Pendulum.* The period of a pendulum is the time it takes for a pendulum to make one complete back-and-forth swing. For a pendulum with length $L$ that makes a maximum angle ${theta}_{\max  }$ with the vertical, its period $T$ is given by

$$T=4\sqrt{\frac{L}{g}}{\int }_{0}^{pi\text{/}2}\frac{dtheta}{\sqrt{1-{k}^{2}{\sin  }^{2}theta}}$$

where $g$ is the acceleration due to gravity and $k=\sin  (\frac{{theta}_{\max  }}{2})$ (see Figure 6.11). (We note that this formula for the period arises from a non-linearized model of a pendulum. In some cases, for simplification, a linearized model is used and $\sin  \;theta$ is approximated by $theta.)$ Use the binomial series

$$\frac{1}{\sqrt{1+x}}=1+\sum_{n=1}^{\infty }\frac{{(-1)}^{n}}{n\text{!}}\;\frac{1\cdot  3\cdot  5\cdots (2n-1)}{{2}^{n}}{x}^{n}$$

to estimate the period of this pendulum. Specifically, approximate the period of the pendulum if

1. you use only the first term in the binomial series, and
2. you use the first two terms in the binomial series.
  images/CNX_Calc_Figure_10_04_002.jpg

**Solution.** We use the binomial series, replacing $x$ with $-{k}^{2}{\sin  }^{2}theta.$ Then we can write the period as

$$T=4\sqrt{\frac{L}{g}}{\int }_{0}^{pi\text{/}2}(1+\frac{1}{2}{k}^{2}{\sin  }^{2}theta+\frac{1\cdot  3}{2\text{!}{2}^{2}}{k}^{4}{\sin  }^{4}theta+\cdots )\;dtheta.$$

1. Using just the first term in the integrand, the first-order estimate is
  $$T\approx 4\sqrt{\frac{L}{g}}{\int }_{0}^{pi\text{/}2}dtheta=2pi\sqrt{\frac{L}{g}}.$$
  If ${theta}_{\max  }$ is small, then $k=\sin  (\frac{{theta}_{\max  }}{2})$ is small. We claim that when $k$ is small, this is a good estimate. To justify this claim, consider
  $${\int }_{0}^{pi\text{/}2}(1+\frac{1}{2}{k}^{2}{\sin  }^{2}theta+\frac{1\cdot  3}{2\text{!}{2}^{2}}{k}^{4}{\sin  }^{4}theta+\cdots )\;dtheta.$$
  Since $|\sin  \;x|\le 1,$ this integral is bounded by
  $${\int }_{0}^{pi\text{/}2}(\frac{1}{2}{k}^{2}+\frac{1.3}{2\text{!}{2}^{2}}{k}^{4}+\cdots )\;dtheta<\frac{pi}{2}(\frac{1}{2}{k}^{2}+\frac{1\cdot  3}{2\text{!}{2}^{2}}{k}^{4}+\cdots ).$$
  Furthermore, it can be shown that each coefficient on the right-hand side is less than $1$ and, therefore, that this expression is bounded by
  $$\frac{pi{k}^{2}}{2}(1+{k}^{2}+{k}^{4}+\cdots )=\frac{pi{k}^{2}}{2}\cdot  \frac{1}{1-{k}^{2}},$$
  which is small for $k$ small.
2. For larger values of ${theta}_{\max  },$ we can approximate $T$ by using more terms in the integrand. By using the first two terms in the integral, we arrive at the estimate
  $$\begin{matrix}T & \approx 4\sqrt{\frac{L}{g}}{\int }_{0}^{pi\text{/}2}(1+\frac{1}{2}{k}^{2}{\sin  }^{2}theta)dtheta\\ & =2pi\sqrt{\frac{L}{g}}(1+\frac{{k}^{2}}{4}).\end{matrix}$$

The applications of Taylor series in this section are intended to highlight their importance. In general, Taylor series are useful because they allow us to represent known functions using polynomials, thus providing us a tool for approximating function values and estimating complicated integrals. In addition, they allow us to define new functions as power series, thus providing us with a powerful tool for solving differential equations.

### Key Concepts

- The binomial series is the Maclaurin series for $f(x)={(1+x)}^{r}.$ It converges for $|x|<1.$
- Taylor series for functions can often be derived by algebraic operations with a known Taylor series or by differentiating or integrating a known Taylor series.
- Power series can be used to solve differential equations.
- Taylor series can be used to help approximate integrals that cannot be evaluated by other means.

### Exercises

In the following exercises, use appropriate substitutions to write down the Maclaurin series for the given binomial.

**1.** ${(1-x)}^{1\text{/}3}$

**2.** ${(1+{x}^{2})}^{-1\text{/}3}$

**Solution.** ${(1+{x}^{2})}^{-1\text{/}3}=\sum_{n=0}^{\infty }(\begin{matrix}-\frac{1}{3}\\n\end{matrix}){x}^{2n}$

**3.** ${(1-x)}^{1.01}$

**4.** ${(1-2x)}^{2\text{/}3}$

**Solution.** ${(1-2x)}^{2\text{/}3}=\sum_{n=0}^{\infty }{(-1)}^{n}{2}^{n}(\begin{matrix}\frac{2}{3}\\n\end{matrix}){x}^{n}$

In the following exercises, use the substitution ${(b+x)}^{r}={(b+a)}^{r}{(1+\frac{x-a}{b+a})}^{r}$ in the binomial expansion to find the Taylor series of each function with the given center.

**5.** $\sqrt{x+2}$ at $a=0$

**6.** $\sqrt{{x}^{2}+2}$ at $a=0$

**Solution.** $\sqrt{2+{x}^{2}}=\sum_{n=0}^{\infty }{2}^{(1\text{/}2)-n}(\begin{matrix}\frac{1}{2}\\n\end{matrix}){x}^{2n};(|{x}^{2}|<2)$

**7.** $\sqrt{x+2}$ at $a=1$

**8.** $\sqrt{2x-{x}^{2}}$ at $a=1$ (*Hint:* $2x-{x}^{2}=1-{(x-1)}^{2})$

**Solution.** $\sqrt{2x-{x}^{2}}=\sqrt{1-{(x-1)}^{2}}$ so $\sqrt{2x-{x}^{2}}=\sum_{n=0}^{\infty }{(-1)}^{n}(\begin{matrix}\frac{1}{2}\\n\end{matrix}){(x-1)}^{2n}$

**9.** ${(x-8)}^{1\text{/}3}$ at $a=9$

**10.** $\sqrt{x}$ at $a=4$

**Solution.** $\sqrt{x}=2\sqrt{1+\frac{x-4}{4}}$ so $\sqrt{x}=\sum_{n=0}^{\infty }{2}^{1-2n}(\begin{matrix}\frac{1}{2}\\n\end{matrix}){(x-4)}^{n}$

**11.** ${x}^{1\text{/}3}$ at $a=27$

**12.** $\sqrt{x}$ at $alpha=9$

**Solution.** $\sqrt{x}=\sum_{n=0}^{\infty }{3}^{1-2n}(\frac{1}{2}n){(x-9)}^{n}$

In the following exercises, use the binomial theorem to estimate each number, computing enough terms to obtain an estimate accurate to an error of at most $1\text{/}1000.$

**13.** **[T]** ${(15)}^{1\text{/}4}$ using ${(16-x)}^{1\text{/}4}$

**14.** **[T]** ${(1001)}^{1\text{/}3}$ using ${(1000+x)}^{1\text{/}3}$

**Solution.** $10{(1+\frac{x}{1000})}^{1\text{/}3}=\sum_{n=0}^{\infty }{10}^{1-3n}(\begin{matrix}\frac{1}{3}\\n\end{matrix}){x}^{n}.$ Using, for example, a fourth-degree estimate at $x=1$ gives $\begin{matrix}{(1001)}^{1\text{/}3} & \approx 10(1+(\begin{matrix}\frac{1}{3}\\1\end{matrix}){10}^{-3}+(\begin{matrix}\frac{1}{3}\\2\end{matrix}){10}^{-6}+(\begin{matrix}\frac{1}{3}\\3\end{matrix}){10}^{-9}+(\begin{matrix}\frac{1}{3}\\4\end{matrix}){10}^{-12})\\ & =10(1+\frac{1}{{3.10}^{3}}-\frac{1}{{9.10}^{6}}+\frac{5}{{81.10}^{9}}-\frac{10}{{243.10}^{12}})=10.00333222...\end{matrix}$ whereas ${(1001)}^{1\text{/}3}=10.00332222839093....$ Two terms would suffice for three-digit accuracy.

In the following exercises, use the binomial approximation $\sqrt{1-x}\approx 1-\frac{x}{2}-\frac{{x}^{2}}{8}-\frac{{x}^{3}}{16}-\frac{5{x}^{4}}{128}-\frac{7{x}^{5}}{256}$ for $|x|<1$ to approximate each number. Compare this value to the value given by a scientific calculator.

**15.** **[T]** $\frac{1}{\sqrt{2}}$ using $x=\frac{1}{2}$ in ${(1-x)}^{1\text{/}2}$

**16.** **[T]** $\sqrt{5}=5\;\times \;\frac{1}{\sqrt{5}}$ using $x=\frac{4}{5}$ in ${(1-x)}^{1\text{/}2}$

**Solution.** The approximation is $2.3152;$ the CAS value is $2.23\dots .$

**17.** **[T]** $\sqrt{3}=\frac{3}{\sqrt{3}}$ using $x=\frac{2}{3}$ in ${(1-x)}^{1\text{/}2}$

**18.** **[T]** $\sqrt{6}$ using $x=\frac{5}{6}$ in ${(1-x)}^{1\text{/}2}$

**Solution.** The approximation is $2.583\dots ;$ the CAS value is $2.449\dots .$

**19.** Integrate the binomial approximation of $\sqrt{1-x}$ to find an approximation of ${\int }_{0}^{x}\sqrt{1-t}dt.$

**20.** **[T]** Recall that the graph of $\sqrt{1-{x}^{2}}$ is an upper semicircle of radius $1.$ Integrate the binomial approximation of $\sqrt{1-{x}^{2}}$ up to order $8$ from $x=-1$ to $x=1$ to estimate $\frac{pi}{2}.$

**Solution.** $\sqrt{1-{x}^{2}}=1-\frac{{x}^{2}}{2}-\frac{{x}^{4}}{8}-\frac{{x}^{6}}{16}-\frac{5{x}^{8}}{128}+\cdots .$ Thus

${\int }_{-1}^{1}\sqrt{1-{x}^{2}}dx=x-\frac{{x}^{3}}{6}-\frac{{x}^{5}}{40}-\frac{{x}^{7}}{7\cdot  16}-\frac{5{x}^{9}}{9\cdot  128}+\cdots {|}_{-1}^{1}\approx 2-\frac{1}{3}-\frac{1}{20}-\frac{1}{56}-\frac{10}{9\cdot  128}+\text{error}=1.590...$ whereas $\frac{pi}{2}=1.570...$

In the following exercises, use the expansion ${(1+x)}^{1\text{/}3}=1+\frac{1}{3}x-\frac{1}{9}{x}^{2}+\frac{5}{81}{x}^{3}-\frac{10}{243}{x}^{4}+\cdots$ to write the first five terms (not necessarily a quartic polynomial) of each expression.

**21.** ${(1+4x)}^{1\text{/}3};a=0$

**22.** ${(1+4x)}^{4\text{/}3};a=0$

**Solution.** $\begin{matrix}{(1+4x)}^{4/3}=(1+4x){(1+4x)}^{1/3}\\=(1+4x)(1+\frac{4x}{3}-\frac{16{x}^{3}}{9}+\frac{320{x}^{3}}{81}-\frac{2560{x}^{4}}{243})\\=1+\frac{16}{3}x+\frac{32}{9}{x}^{2}-\frac{256}{81}{x}^{3}+\frac{1280}{243}{x}^{4}-\frac{10240}{243}{x}^{5}\end{matrix}$

**23.** ${(3+2x)}^{1\text{/}3};a=-1$

**24.** ${({x}^{2}+6x+10)}^{1\text{/}3};a=-3$

**Solution.** ${(1+{(x+3)}^{2})}^{1\text{/}3}=1+\frac{1}{3}{(x+3)}^{2}-\frac{1}{9}{(x+3)}^{4}+\frac{5}{81}{(x+3)}^{6}-\frac{10}{243}{(x+3)}^{8}+\cdots$

**25.** Use ${(1+x)}^{1\text{/}3}=1+\frac{1}{3}x-\frac{1}{9}{x}^{2}+\frac{5}{81}{x}^{3}-\frac{10}{243}{x}^{4}+\cdots$ with $x=1$ to approximate ${2}^{1\text{/}3}.$

**26.** Use the approximation ${(1-x)}^{2\text{/}3}=1-\frac{2x}{3}-\frac{{x}^{2}}{9}-\frac{4{x}^{3}}{81}-\frac{7{x}^{4}}{243}-\frac{14{x}^{5}}{729}+\cdots$ for $|x|<1$ to approximate ${2}^{1\text{/}3}={2.2}^{-2\text{/}3}.$

**Solution.** Twice the approximation is $1.260\dots$ whereas ${2}^{1\text{/}3}=1.2599....$

**27.** Find the $25\text{th}$ derivative of $f(x)={(1+{x}^{2})}^{13}$ at $x=0.$

**28.** Find the $99$ th derivative at $x=0$ of $f(x)={(1+{x}^{4})}^{25}.$

**Solution.** ${f}^{(99)}(0)=0$

In the following exercises, find the Maclaurin series of each function.

**29.** $f(x)=x{e}^{2x}$

**30.** $f(x)={2}^{x}$

**Solution.** $\sum_{n=0}^{\infty }\frac{{(\ln  \;(2)x)}^{n}}{n\text{!}}$

**31.** $f(x)=\frac{\sin  \;x}{x}$

**32.** $f(x)=\frac{\sin  (\sqrt{x})}{\sqrt{x}},\;(x>0),$

**Solution.** For $x>0,\sin  (\sqrt{x})=\sum_{n=0}^{\infty }{(-1)}^{n}\frac{{x}^{(2n+1)\text{/}2}}{\sqrt{x}(2n+1)\text{!}}=\sum_{n=0}^{\infty }{(-1)}^{n}\frac{{x}^{n}}{(2n+1)\text{!}}.$

**33.** $f(x)=\sin  ({x}^{2})$

**34.** $f(x)={e}^{{x}^{3}}$

**Solution.** ${e}^{{x}^{3}}=\sum_{n=0}^{\infty }\frac{{x}^{3n}}{n\text{!}}$

**35.** $f(x)={\cos  }^{2}x$ using the identity ${\cos  }^{2}x=\frac{1}{2}+\frac{1}{2}\;\cos  \;(2x)$

**36.** $f(x)={\sin  }^{2}x$ using the identity ${\sin  }^{2}x=\frac{1}{2}-\frac{1}{2}\;\cos  \;(2x)$

**Solution.** ${\sin  }^{2}x=-\sum_{k=1}^{\infty }\frac{{(-1)}^{k}{2}^{2k-1}{x}^{2k}}{(2k)\text{!}}$

In the following exercises, find the Maclaurin series of $F(x)={\int }_{0}^{x}f(t)\;dt$ by integrating the Maclaurin series of $f$ term by term. If $f$ is not strictly defined at zero, you may substitute the value of the Maclaurin series at zero.

**37.** $F(x)={\int }_{0}^{x}{e}^{-{t}^{2}}dt;f(t)={e}^{-{t}^{2}}=\sum_{n=0}^{\infty }{(-1)}^{n}\frac{{t}^{2n}}{n\text{!}}$

**38.** $F(x)={\tan  }^{-1}x;\;f(t)=\frac{1}{1+{t}^{2}}=\sum_{n=0}^{\infty }{(-1)}^{n}{t}^{2n}$

**Solution.** ${\tan  }^{-1}x=\sum_{k=0}^{\infty }\frac{{(-1)}^{k}{x}^{2k+1}}{2k+1}$

**39.** $F(x)={\tanh  }^{-1}x;\;f(t)=\frac{1}{1-{t}^{2}}=\sum_{n=0}^{\infty }{t}^{2n}$

**40.** $F(x)={\sin  }^{-1}x;\;f(t)=\frac{1}{\sqrt{1-{t}^{2}}}=\sum_{k=0}^{\infty }(\begin{matrix}\frac{1}{2}\\k\end{matrix})\frac{{t}^{2k}}{k\text{!}}$

**Solution.** ${\sin  }^{-1}x=\sum_{n=0}^{\infty }(\begin{matrix}\frac{1}{2}\\n\end{matrix})\frac{{x}^{2n+1}}{(2n+1)n\text{!}}$

**41.** $F(x)={\int }_{0}^{x}\frac{\sin  \;t}{t}dt;\;f(t)=\frac{\sin  \;t}{t}=\sum_{n=0}^{\infty }{(-1)}^{n}\frac{{t}^{2n}}{(2n+1)\text{!}}$

**42.** $F(x)={\int }_{0}^{x}\cos  (\sqrt{t})\;dt;\;f(t)=\sum_{n=0}^{\infty }{(-1)}^{n}\frac{{t}^{n}}{(2n)\text{!}}$

**Solution.** $F(x)=\sum_{n=0}^{\infty }{(-1)}^{n}\frac{{x}^{n+1}}{(n+1)(2n)\text{!}}$

**43.** $F(x)={\int }_{0}^{x}\frac{1-\cos  \;t}{{t}^{2}}dt;\;f(t)=\frac{1-\cos  \;t}{{t}^{2}}=\sum_{n=0}^{\infty }{(-1)}^{n}\frac{{t}^{2n}}{(2n+2)\text{!}}$

**44.** $F(x)={\int }_{0}^{x}\frac{\ln  \;(1+t)}{t}dt;\;f(t)=\sum_{n=0}^{\infty }{(-1)}^{n}\frac{{t}^{n}}{n+1}$

**Solution.** $F(x)=\sum_{n=1}^{\infty }{(-1)}^{n+1}\frac{{x}^{n}}{{n}^{2}}$

In the following exercises, compute at least the first three nonzero terms (not necessarily a quadratic polynomial) of the Maclaurin series of $f.$

**45.** $f(x)=\sin  (x+\frac{pi}{4})=\sin  \;x\;\cos  (\frac{pi}{4})+\cos  \;x\;\sin  (\frac{pi}{4})$

**46.** $f(x)=\tan  \;x$

**Solution.** $x+\frac{{x}^{3}}{3}+\frac{2{x}^{5}}{15}+\cdots$

**47.** $f(x)=\ln  \;(\cos  \;x)$

**48.** $f(x)={e}^{x}\cos  \;x$

**Solution.** $1+x-\frac{{x}^{3}}{3}-\frac{{x}^{4}}{6}+\cdots$

**49.** $f(x)={e}^{\sin  \;x}$

**50.** $f(x)={\sec  }^{2}x$

**Solution.** $1+{x}^{2}+\frac{2{x}^{4}}{3}+\frac{17{x}^{6}}{45}+\cdots$

**51.** $f(x)=\tanh  \;x$

**52.** $f(x)=\frac{\tan  \sqrt{x}}{\sqrt{x}}$ (see expansion for $\tan  \;x)$

**Solution.** Using the expansion for $\tan  \;x$ gives $1+\frac{x}{3}+\frac{2{x}^{2}}{15}.$

In the following exercises, find the radius of convergence of the Maclaurin series of each function.

**53.** $\ln  \;(1+x)$

**54.** $\frac{1}{1+{x}^{2}}$

**Solution.** $\frac{1}{1+{x}^{2}}=\sum_{n=0}^{\infty }{(-1)}^{n}{x}^{2n}$ so $R=1$ by the ratio test.

**55.** ${\tan  }^{-1}x$

**56.** $\ln  \;(1+{x}^{2})$

**Solution.** $\ln  \;(1+{x}^{2})=\sum_{n=1}^{\infty }\frac{{(-1)}^{n-1}}{n}{x}^{2n}$ so $R=1$ by the ratio test.

**57.** Find the Maclaurin series of $\sinh  \;x=\frac{{e}^{x}-{e}^{-x}}{2}.$

**58.** Find the Maclaurin series of $\cosh  \;x=\frac{{e}^{x}+{e}^{-x}}{2}.$

**Solution.** Add series of ${e}^{x}$ and ${e}^{-x}$ term by term. Odd terms cancel and $\cosh  \;x=\sum_{n=0}^{\infty }\frac{{x}^{2n}}{(2n)\text{!}}.$

**59.** Differentiate term by term the Maclaurin series of $\sinh  \;x$ and compare the result with the Maclaurin series of $\cosh  \;x.$

**60.** **[T]** Let ${S}_{n}(x)=\sum_{k=0}^{n}{(-1)}^{k}\frac{{x}^{2k+1}}{(2k+1)\text{!}}$ and ${C}_{n}(x)=\sum_{n=0}^{n}{(-1)}^{k}\frac{{x}^{2k}}{(2k)\text{!}}$ denote the respective Maclaurin polynomials of degree $2n+1$ of $\sin  \;x$ and degree $2n$ of $\cos  \;x.$ Plot the errors $\frac{{S}_{n}(x)}{{C}_{n}(x)}-\tan  \;x$ for $n=1,..,5$ and compare them to $x+\frac{{x}^{3}}{3}+\frac{2{x}^{5}}{15}+\frac{17{x}^{7}}{315}-\tan  \;x$ on $(-\frac{pi}{4},\frac{pi}{4}).$

**Solution.**

![This graph has two curves. The first one is a decreasing function passing through the origin. The second is a broken line which is an increasing function passing through the origin. The two curves are very close around the origin.](images/CNX_Calc_Figure_10_04_201.jpg)

The ratio $\frac{{S}_{n}(x)}{{C}_{n}(x)}$ approximates $\tan  \;x$ better than does ${p}_{7}(x)=x+\frac{{x}^{3}}{3}+\frac{2{x}^{5}}{15}+\frac{17{x}^{7}}{315}$ for $N\ge 3.$ The dashed curves are $\frac{{S}_{n}}{{C}_{n}}-\tan$ for $n=1,2.$ The dotted curve corresponds to $n=3,$ and the dash-dotted curve corresponds to $n=4.$ The solid curve is ${p}_{7}-\tan  \;x.$

**61.** Use the identity $2\;\sin  \;x\;\cos  \;x=\sin  (2x)$ to find the power series expansion of ${\sin  }^{2}x$ at $x=0.$ (*Hint:* Integrate the Maclaurin series of $\sin  (2x)$ term by term.)

**62.** If $y=\sum_{n=0}^{\infty }{a}_{n}{x}^{n},$ find the power series expansions of $x{y}^{\prime }$ and ${x}^{2}{y}^{\prime\prime }.$

**Solution.** By the term-by-term differentiation theorem, ${y}^{\prime }=\sum_{n=1}^{\infty }n{a}_{n}{x}^{n-1}$ so ${y}^{\prime }=\sum_{n=1}^{\infty }n{a}_{n}{x}^{n-1}\;x{y}^{\prime }=\sum_{n=1}^{\infty }n{a}_{n}{x}^{n},$ whereas ${y}^{\prime }=\sum_{n=2}^{\infty }n(n-1){a}_{n}{x}^{n-2}$ so $x{y}^{\prime\prime }=\sum_{n=2}^{\infty }n(n-1){a}_{n}{x}^{n}.$

**63.** **[T]** Suppose that $y=\sum_{k=0}^{\infty }{a}_{k}{x}^{k}$ satisfies ${y}^{\prime }=-2xy$ and $y(0)=0.$ Show that ${a}_{2k+1}=0$ for all $k$ and that ${a}_{2k+2}=\frac{-{a}_{2k}}{k+1}.$ Plot the partial sum ${S}_{20}$ of $y$ on the interval $[-4,4].$

**64.** **[T]** Suppose that a set of standardized test scores is normally distributed with mean $mu=100$ and standard deviation $sigma=10.$ Set up an integral that represents the probability that a test score will be between $90$ and $110$ and use the integral of the degree $10$ Maclaurin polynomial of $\frac{1}{\sqrt{2pi}}{e}^{-{x}^{2}\text{/}2}$ to estimate this probability.

**Solution.** The probability is $p=\frac{1}{\sqrt{2pi}}{\int }_{(a-mu)\text{/}sigma}^{(b-mu)\text{/}sigma}{e}^{-{x}^{2}\text{/}2}dx$ where $a=90$ and $b=100,$ that is, $p=\frac{1}{\sqrt{2pi}}{\int }_{-1}^{1}{e}^{-{x}^{2}\text{/}2}dx=\frac{1}{\sqrt{2pi}}{\int }_{-1}^{1}\sum_{n=0}^{5}{(-1)}^{n}\frac{{x}^{2n}}{{2}^{n}n\text{!}}dx=\frac{2}{\sqrt{2pi}}\sum_{n=0}^{5}{(-1)}^{n}\frac{1}{(2n+1){2}^{n}n\text{!}}\approx 0.6827.$

**65.** **[T]** Suppose that a set of standardized test scores is normally distributed with mean $mu=100$ and standard deviation $sigma=10.$ Set up an integral that represents the probability that a test score will be between $70$ and $130$ and use the integral of the degree $50$ Maclaurin polynomial of $\frac{1}{\sqrt{2pi}}{e}^{-{x}^{2}\text{/}2}$ to estimate this probability.

**66.** **[T]** Suppose that $\sum_{n=0}^{\infty }{a}_{n}{x}^{n}$ converges to a function $f(x)$ such that $f(0)=1,{f}^{\prime }(0)=0,$ and ${f}^{\prime\prime }(x)=-f(x).$ Find a formula for ${a}_{n}$ and plot the partial sum ${S}_{N}$ for $N=20$ on $[-5,5].$

**Solution.**

![This graph is a wave curve symmetrical about the origin. It has a peak at y = 1 above the origin. It has lowest points at -3 and 3.](images/CNX_Calc_Figure_10_04_207.jpg)

As in the previous problem one obtains ${a}_{n}=0$ if $n$ is odd and ${a}_{n}=-(n+2)(n+1){a}_{n+2}$ if $n$ is even, so ${a}_{0}=1$ leads to ${a}_{2n}=\frac{{(-1)}^{n}}{(2n)\text{!}}.$

**67.** **[T]** Suppose that $\sum_{n=0}^{\infty }{a}_{n}{x}^{n}$ converges to a function $f(x)$ such that $f(0)=0,\;{f}^{\prime }(0)=1,$ and ${f}^{\prime\prime }(x)=-f(x).$ Find a formula for ${a}_{n}$ and plot the partial sum ${S}_{N}$ for $N=10$ on $[-5,5].$

**68.** Suppose that $\sum_{n=0}^{\infty }{a}_{n}{x}^{n}$ converges to a function $y$ such that ${y}^{\prime\prime }-{y}^{\prime }+y=0$ where $y(0)=1$ and $y\prime (0)=0.$ Find a formula that relates ${a}_{n+2},{a}_{n+1},$ and ${a}_{n}$ and compute ${a}_{0},...,{a}_{5}.$

**Solution.** ${y}^{\prime\prime }=\sum_{n=0}^{\infty }(n+2)(n+1){a}_{n+2}{x}^{n}$ and ${y}^{\prime }=\sum_{n=0}^{\infty }(n+1){a}_{n+1}{x}^{n}$ so ${y}^{\prime\prime }-{y}^{\prime }+y=0$ implies that $(n+2)(n+1){a}_{n+2}-(n+1){a}_{n+1}+{a}_{n}=0$ or ${a}_{n}=\frac{{a}_{n-1}}{n}-\frac{{a}_{n-2}}{n(n-1)}$ for all $n\cdot  y(0)={a}_{0}=1$ and ${y}^{\prime }(0)={a}_{1}=0,$ so ${a}_{2}=\frac{1}{2},{a}_{3}=\frac{1}{6},{a}_{4}=0,$ and ${a}_{5}=-\frac{1}{120}.$

**69.** Suppose that $\sum_{n=0}^{\infty }{a}_{n}{x}^{n}$ converges to a function $y$ such that ${y}^{\prime\prime }-{y}^{\prime }+y=0$ where $y(0)=0$ and ${y}^{\prime }(0)=1.$ Find a formula that relates ${a}_{n+2},{a}_{n+1},$ and ${a}_{n}$ and compute ${a}_{1},...,{a}_{5}.$

The error in approximating the integral ${\int }_{a}^{b}f(t)\;dt$ by that of a Taylor approximation ${\int }_{a}^{b}{P}_{n}(t)\;dt$ is at most ${\int }_{a}^{b}{R}_{n}(t)\;dt.$ In the following exercises, the Taylor remainder estimate ${R}_{n}\le \frac{M}{(n+1)\text{!}}{|x-a|}^{n+1}$ guarantees that the integral of the Taylor polynomial of the given order approximates the integral of $f$ with an error less than $\frac{1}{10}.$

1. Evaluate the integral of the appropriate Taylor polynomial and verify that it approximates the CAS value with an error less than $\frac{1}{100}.$
2. Compare the accuracy of the polynomial integral estimate with the remainder estimate.

**70.** **[T]** ${\int }_{0}^{pi}\frac{\sin  \;t}{t}dt;{P}_{s}=1-\frac{{x}^{2}}{3\text{!}}+\frac{{x}^{4}}{5\text{!}}-\frac{{x}^{6}}{7\text{!}}+\frac{{x}^{8}}{9\text{!}}$ (You may assume that the absolute value of the ninth derivative of $\frac{\sin  \;t}{t}$ is bounded by $0.1.)$

**Solution.** a. (Proof) b. We have ${R}_{s}\le \frac{0.1}{(9)\text{!}}{pi}^{9}\approx 0.0082<0.01.$ We have ${\int }_{0}^{pi}(1-\frac{{x}^{2}}{3\text{!}}+\frac{{x}^{4}}{5\text{!}}-\frac{{x}^{6}}{7\text{!}}+\frac{{x}^{8}}{9\text{!}})\;dx=pi-\frac{{pi}^{3}}{3\cdot  3\text{!}}+\frac{{pi}^{5}}{5\cdot  5\text{!}}-\frac{{pi}^{7}}{7\cdot  7\text{!}}+\frac{{pi}^{9}}{9\cdot  9\text{!}}=1.852...,$ whereas ${\int }_{0}^{pi}\frac{\sin  \;t}{t}dt=1.85194...,$ so the actual error is approximately $0.00006.$

**71.** **[T]** ${\int }_{0}^{2}{e}^{-{x}^{2}}dx;{p}_{11}=1-{x}^{2}+\frac{{x}^{4}}{2}-\frac{{x}^{6}}{3\text{!}}+\cdots -\frac{{x}^{22}}{11\text{!}}$ (You may assume that the absolute value of the $23\text{rd}$ derivative of ${e}^{-{x}^{2}}$ is less than $2\;\times \;{10}^{14}.)$

The following exercises deal with Fresnel integrals.

**72.** The Fresnel integrals are defined by $C(x)={\int }_{0}^{x}\cos  ({t}^{2})\;dt$ and $S(x)={\int }_{0}^{x}\sin  ({t}^{2})\;dt.$ Compute the power series of $C(x)$ and $S(x)$ and plot the sums ${C}_{N}(x)$ and ${S}_{N}(x)$ of the first $N=50$ nonzero terms on $[0,2pi].$

**Solution.**

![This graph has two curves. The first one is a solid curve labeled Csub50(x). It begins at the origin and is a wave that gradually decreases in amplitude. The highest it reaches is y = 1. The second curve is labeled Ssub50(x). It is a wave that gradually decreases in amplitude. The highest it reaches is 0.9. It is very close to the pattern of the first curve with a slight shift to the right.](images/CNX_Calc_Figure_10_04_204.jpg)

Since $\cos  ({t}^{2})=\sum_{n=0}^{\infty }{(-1)}^{n}\frac{{t}^{4n}}{(2n)\text{!}}$ and $\sin  ({t}^{2})=\sum_{n=0}^{\infty }{(-1)}^{n}\frac{{t}^{4n+2}}{(2n+1)\text{!}},$ one has $S(x)=\sum_{n=0}^{\infty }{(-1)}^{n}\frac{{x}^{4n+3}}{(4n+3)(2n+1)\text{!}}$ and $C(x)=\sum_{n=0}^{\infty }{(-1)}^{n}\frac{{x}^{4n+1}}{(4n+1)(2n)\text{!}}.$ The sums of the first $50$ nonzero terms are plotted below with ${C}_{50}(x)$ the solid curve and ${S}_{50}(x)$ the dashed curve.

**73.** **[T]** The Fresnel integrals are used in design applications for roadways and railways and other applications because of the curvature properties of the curve with coordinates $(C(t),S(t)).$ Plot the curve $({C}_{50},{S}_{50})$ for $0\le t\le 2pi,$ the coordinates of which were computed in the previous exercise.

**74.** Estimate ${\int }_{0}^{1\text{/}4}\sqrt{x-{x}^{2}}dx$ by approximating $\sqrt{1-x}$ using the binomial approximation $1-\frac{x}{2}-\frac{{x}^{2}}{8}-\frac{{x}^{3}}{16}-\frac{5{x}^{4}}{2128}-\frac{7{x}^{5}}{256}.$

**Solution.** ${\int }_{0}^{1\text{/}4}\sqrt{x}(1-\frac{x}{2}-\frac{{x}^{2}}{8}-\frac{{x}^{3}}{16}-\frac{5{x}^{4}}{128}-\frac{7{x}^{5}}{256})\;dx$

$=\frac{2}{3}{2}^{-3}-\frac{1}{2}\;\frac{2}{5}{2}^{-5}-\frac{1}{8}\;\frac{2}{7}{2}^{-7}-\frac{1}{16}\;\frac{2}{9}{2}^{-9}-\frac{5}{128}\;\frac{2}{11}{2}^{-11}-\frac{7}{256}\;\frac{2}{13}{2}^{-13}=0.0767732...$

whereas ${\int }_{0}^{1\text{/}4}\sqrt{x-{x}^{2}}dx=0.076773.$

**75.** **[T]** Use Newton’s approximation of the binomial $\sqrt{1-{x}^{2}}$ to approximate $pi$ as follows. The circle centered at $(\frac{1}{2},0)$ with radius $\frac{1}{2}$ has upper semicircle $y=\sqrt{x}\sqrt{1-x}.$ The sector of this circle bounded by the $x$-axis between $x=0$ and $x=\frac{1}{2}$ and by the line joining $(\frac{1}{4},\frac{\sqrt{3}}{4})$ corresponds to $\frac{1}{6}$ of the circle and has area $\frac{pi}{24}.$ This sector is the union of a right triangle with height $\frac{\sqrt{3}}{4}$ and base $\frac{1}{4}$ and the region below the graph between $x=0$ and $x=\frac{1}{4}.$ To find the area of this region you can write $y=\sqrt{x}\sqrt{1-x}=\sqrt{x}\;\times \;(\text{binomial expansion of}\sqrt{1-x})$ and integrate term by term. Use this approach with the binomial approximation from the previous exercise to estimate $pi.$

**76.** Use the approximation $T\approx 2pi\sqrt{\frac{L}{g}}(1+\frac{{k}^{2}}{4})$ to approximate the period of a pendulum having length $10$ meters and maximum angle ${theta}_{\max  }=\frac{pi}{6}$ where $k=\sin  (\frac{{theta}_{\max  }}{2}).$ Compare this with the small angle estimate $T\approx 2pi\sqrt{\frac{L}{g}}.$

**Solution.** $T\approx 2pi\sqrt{\frac{10}{9.8}}(1+\frac{{\sin  }^{2}(theta\text{/}12)}{4})\approx 6.453$ seconds. The small angle estimate is $T\approx 2pi\sqrt{\frac{10}{9.8}\approx 6.347}.$ The relative error is around $2$ percent.

**77.** Suppose that a pendulum is to have a period of $2$ seconds and a maximum angle of ${theta}_{\max  }=\frac{pi}{6}.$ Use $T\approx 2pi\sqrt{\frac{L}{g}}(1+\frac{{k}^{2}}{4})$ to approximate the desired length of the pendulum. What length is predicted by the small angle estimate $T\approx 2pi\sqrt{\frac{L}{g}}?$

**78.** Evaluate ${\int }_{0}^{pi\text{/}2}{\sin  }^{4}thetadtheta$ in the approximation $T=4\sqrt{\frac{L}{g}}{\int }_{0}^{pi\text{/}2}(1+\frac{1}{2}{k}^{2}{\sin  }^{2}theta+\frac{3}{8}{k}^{4}{\sin  }^{4}theta+\cdots )\;dtheta$ to obtain an improved estimate for $T.$

**Solution.** ${\int }_{0}^{pi\text{/}2}{\sin  }^{4}thetadtheta=\frac{3pi}{16}.$ Hence $T\approx 2pi\sqrt{\frac{L}{g}}(1+\frac{{k}^{2}}{4}+\frac{9}{256}{k}^{4}).$

**79.** **[T]** An equivalent formula for the period of a pendulum with amplitude ${theta}_{\max  }$ is $T({theta}_{\max  })=2\sqrt{2}\sqrt{\frac{L}{g}}{\int }_{0}^{{theta}_{\max  }}\frac{dtheta}{\sqrt{\cos  \;theta}-\cos  ({theta}_{\max  })}$ where $L$ is the pendulum length and $g$ is the gravitational acceleration constant. When ${theta}_{\max  }=\frac{pi}{3}$ we get $\frac{1}{\sqrt{\cos  \;t-1\text{/}2}}\approx \sqrt{2}(1+\frac{{t}^{2}}{2}+\frac{{t}^{4}}{3}+\frac{181{t}^{6}}{720}).$ Integrate this approximation to estimate $T(\frac{pi}{3})$ in terms of $L$ and $g.$ Assuming $g=9.806$ meters per second squared, find an approximate length $L$ such that $T(\frac{pi}{3})=2$ seconds.

### Chapter Review Exercises

*True or False?* In the following exercises, justify your answer with a proof or a counterexample.

**1.** If the radius of convergence for a power series $\sum_{n=0}^{\infty }{a}_{n}{x}^{n}$ is $5,$ then the radius of convergence for the series $\sum_{n=1}^{\infty }n{a}_{n}{x}^{n-1}$ is also $5.$

**Solution.** True

**2.** Power series can be used to show that the derivative of ${e}^{x}\;\text{is}\;{e}^{x}.$ (*Hint:* Recall that ${e}^{x}=\sum_{n=0}^{\infty }\frac{1}{n\text{!}}{x}^{n}.)$

**3.** For small values of $x,\sin  \;x\approx x.$

**Solution.** True

**4.** The radius of convergence for the Maclaurin series of $f(x)={3}^{x}$ is $3.$

In the following exercises, find the radius of convergence and the interval of convergence for the given series.

**5.** $\sum_{n=0}^{\infty }{n}^{2}{(x-1)}^{n}$

**Solution.** ROC: $1;$ IOC: $(0,2)$

**6.** $\sum_{n=0}^{\infty }\frac{{x}^{n}}{{n}^{n}}$

**7.** $\sum_{n=0}^{\infty }\frac{3n{x}^{n}}{{12}^{n}}$

**Solution.** ROC: $12;$ IOC: $(-12,12)$

**8.** $\sum_{n=0}^{\infty }\frac{{2}^{n}}{{e}^{n}}{(x-e)}^{n}$

In the following exercises, find the power series representation for the given function. Determine the radius of convergence and the interval of convergence for that series.

**9.** $f(x)=\frac{{x}^{2}}{x+3}$

**Solution.** $\sum_{n=0}^{\infty }\frac{{(-1)}^{n}}{{3}^{n+1}}{x}^{n+2};$ ROC: $3;$ IOC: $(-3,3)$

**10.** $f(x)=\frac{8x+2}{2{x}^{2}-3x+1}$

In the following exercises, find the power series for the given function using term-by-term differentiation or integration.

**11.** $f(x)={\tan  }^{-1}(2x)$

**Solution.** integration: $\sum_{n=0}^{\infty }\frac{{(-1)}^{n}}{2n+1}{(2x)}^{2n+1}$

**12.** $f(x)=\frac{x}{{(2+{x}^{2})}^{2}}$

In the following exercises, evaluate the Taylor series expansion of degree four for the given function at the specified point. What is the error in the approximation?

**13.** $f(x)={x}^{3}-2{x}^{2}+4,a=-3$

**Solution.** ${p}_{4}(x)={(x+3)}^{3}-11{(x+3)}^{2}+39(x+3)-41;$ exact

**14.** $f(x)={e}^{1\text{/}(4x)},a=4$

In the following exercises, find the Maclaurin series for the given function.

**15.** $f(x)=\cos  (3x)$

**Solution.** $\sum_{n=0}^{\infty }\frac{{(-1)}^{n}{(3x)}^{2n}}{2n\text{!}}$

**16.** $f(x)=\ln  \;(x+1)$

In the following exercises, find the Taylor series at the given value.

**17.** $f(x)=\sin  \;x,a=\frac{pi}{2}$

**Solution.** $\sum_{n=0}^{\infty }\frac{{(-1)}^{n}}{(2n)\text{!}}{(x-\frac{pi}{2})}^{2n}$

**18.** $f(x)=\frac{3}{x},a=1$

In the following exercises, find the Maclaurin series for the given function.

**19.** $f(x)={e}^{-{x}^{2}}-1$

**Solution.** $\sum_{n=1}^{\infty }\frac{{(-1)}^{n}}{n\text{!}}{x}^{2n}$

**20.** $f(x)=\cos  \;x-x\;\sin  \;x$

In the following exercises, find the Maclaurin series for $F(x)={\int }_{0}^{x}f(t)dt$ by integrating the Maclaurin series of $f(x)$ term by term.

**21.** $f(x)=\frac{\sin  \;x}{x}$

**Solution.** $F(x)=\sum_{n=0}^{\infty }\frac{{(-1)}^{n}}{(2n+1)(2n+1)\text{!}}{x}^{2n+1}$

**22.** $f(x)=1-{e}^{x}$

**23.** Use power series to prove Euler’s formula: ${e}^{ix}=\cos  \;x+i\;\sin  \;x$

**Solution.** Answers may vary.

The following exercises consider problems of annuity payments.

**24.** For annuities with a present value of `$`$1$ million, calculate the annual payouts given over $25$ years assuming interest rates of $1\% ,5\% ,\;\text{and}\;10\% .$

**25.** A lottery winner has an annuity that has a present value of `$`$10$ million. What interest rate would they need to live on perpetual annual payments of `$`$250,000?$

**Solution.** $2.5\%$

**26.** Calculate the necessary present value of an annuity in order to support annual payouts of `$`$15,000$ given over $25$ years assuming interest rates of $1\% ,5\% ,\;\text{and}\;10\% .$

### Key Terms

- **binomial series** — the Maclaurin series for $f(x)={(1+x)}^{r};$ it is given by 
${(1+x)}^{r}=\sum_{n=0}^{\infty }(\begin{matrix}r\\n\end{matrix}){x}^{n}=1+rx+\frac{r(r-1)}{2\text{!}}{x}^{2}+\cdots +\frac{r(r-1)\cdots (r-n+1)}{n\text{!}}{x}^{n}+\cdots$ for $|x|<1$
- **nonelementary integral** — an integral for which the antiderivative of the integrand cannot be expressed as an elementary function

