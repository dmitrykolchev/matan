# Chapter 5. Sequences and Series

## 5.0. Introduction


![The Koch snowflake is constructed by using an iterative process. Starting with an equilateral triangle, at each step of the process the middle third of each line segment is removed and replaced with an equilateral triangle pointing outward.](images/CNX_Calc_Figure_08_00_002.jpg)

The Koch snowflake is constructed from an infinite number of nonoverlapping equilateral triangles. Consequently, we can express its area as a sum of infinitely many terms. How do we add an infinite number of terms? Can a sum of an infinite number of terms be finite? To answer these questions, we need to introduce the concept of an infinite series, a sum with infinitely many terms. Having defined the necessary tools, we will be able to calculate the area of the Koch snowflake (see [Section 5.2](chapter_05.md#52-infinite-series)).

The topic of infinite series may seem unrelated to differential and integral calculus. In fact, an infinite series whose terms involve powers of a variable is a powerful tool that we can use to express functions as “infinite polynomials.” We can use infinite series to evaluate complicated functions, approximate definite integrals, and create new functions. In addition, infinite series are used to solve differential equations that model physical behavior, from tiny electronic circuits to Earth-orbiting satellites.


## 5.1. Sequences


**Learning Objectives.**

- Find the formula for the general term of a sequence.
- Calculate the limit of a sequence if it exists.
- Determine the convergence or divergence of a given sequence.

In this section, we introduce sequences and define what it means for a sequence to converge or diverge. We show how to find limits of sequences that converge, often by using the properties of limits for functions discussed earlier. We close this section with the Monotone Convergence Theorem, a tool we can use to prove that certain types of sequences converge.

### Terminology of Sequences

To work with this new topic, we need some new terms and definitions. First, an infinite sequence is an ordered list of numbers of the form

$${a}_{1},{a}_{2},{a}_{3}\text{,}\dots ,{a}_{n}\text{,}\dots \;\text{.}$$

Each of the numbers in the sequence is called a term. The symbol $n$ is called the index variable for the sequence. We use the notation

$${\{{a}_{n}\}}_{n=1}^{\infty },\;\text{or simply}\;\{{a}_{n}\},$$

to denote this sequence. A similar notation is used for sets, but a sequence is an ordered list, whereas a set is not ordered. Because a particular number ${a}_{n}$ exists for each positive integer $n,$ we can also define a sequence as a function whose domain is the set of positive integers.

Let’s consider the infinite, ordered list

$$2,4,8,16,32\text{,}\dots \;.$$

This is a sequence in which the first, second, and third terms are given by ${a}_{1}=2,$ ${a}_{2}=4,$ and ${a}_{3}=8.$ You can probably see that the terms in this sequence have the following pattern:

$${a}_{1}={2}^{1},\;{a}_{2}={2}^{2},\;{a}_{3}={2}^{3},\;{a}_{4}={2}^{4},\;\text{and}\;{a}_{5}={2}^{5}.$$

Assuming this pattern continues, we can write the $n\text{th}$ term in the sequence by the explicit formula ${a}_{n}={2}^{n}.$ Using this notation, we can write this sequence as

$${\{{2}^{n}\}}_{n=1}^{\infty }\;\text{or}\;\{{2}^{n}\}.$$

Alternatively, we can describe this sequence in a different way. Since each term is twice the previous term, this sequence can be defined recursively by expressing the $n\text{th}$ term ${a}_{n}$ in terms of the previous term ${a}_{n-1}.$ In particular, we can define this sequence as the sequence $\{{a}_{n}\}$ where ${a}_{1}=2$ and for all $n\ge 2,$ each term ${a}_{n}$ is defined by the *recurrence relation*${a}_{n}=2{a}_{n-1}.$

> **Definition.** An *infinite sequence*$\{{a}_{n}\}$ is an ordered list of numbers of the form
> $${a}_{1},{a}_{2}\text{,}\dots ,{a}_{n}\text{,}\dots \;\text{.}$$
> The subscript $n$ is called the *index variable* of the sequence. Each number ${a}_{n}$ is a *term* of the sequence. Sometimes sequences are defined by *explicit formulas*, in which case ${a}_{n}=f(n)$ for some function $f(n)$ defined over the positive integers. In other cases, sequences are defined by using a *recurrence relation*. In a recurrence relation, one term (or more) of the sequence is given explicitly, and subsequent terms are defined in terms of earlier terms in the sequence.

Note that the index does not have to start at $n=1$ but could start with other integers. For example, a sequence given by the explicit formula ${a}_{n}=f(n)$ could start at $n=0,$ in which case the sequence would be

$${a}_{0},{a}_{1},{a}_{2}\text{,}\dots \;\text{.}$$

Similarly, for a sequence defined by a recurrence relation, the term ${a}_{0}$ may be given explicitly, and the terms ${a}_{n}$ for $n\ge 1$ may be defined in terms of ${a}_{n-1}.$ Since a sequence $\{{a}_{n}\}$ has exactly one value for each positive integer $n,$ it can be described as a function whose domain is the set of positive integers. As a result, it makes sense to discuss the graph of a sequence. The graph of a sequence $\{{a}_{n}\}$ consists of all points $(n,{a}_{n})$ for all positive integers $n.$ Figure 5.1 shows the graph of $\{{2}^{n}\}.$

![The plotted points are a graph of the sequence $\{{2}^{n}\}.$](images/CNX_Calc_Figure_09_01_001.jpg)

Two types of sequences occur often and are given special names: arithmetic sequences and geometric sequences. In an *arithmetic sequence*, the *difference* between every pair of consecutive terms is the same. For example, consider the sequence

$$3,7,11,15,19\text{,}\dots \;\text{.}$$

You can see that the difference between every consecutive pair of terms is $4.$ Assuming that this pattern continues, this sequence is an arithmetic sequence. It can be described by using the recurrence relation

$$\begin{cases}{a}_{1}=3\\{a}_{n}={a}_{n-1}+4\;\text{for}\;n\ge 2.\end{cases}$$

Note that

$$\begin{matrix}{a}_{2}=3+4\\{a}_{3}=3+4+4=3+2\cdot  4\\{a}_{4}=3+4+4+4=3+3\cdot  4.\end{matrix}$$

Thus the sequence can also be described using the explicit formula

$$\begin{matrix}{a}_{n} & =3+4(n-1)\\ & =4n-1.\end{matrix}$$

In general, an arithmetic sequence is any sequence of the form ${a}_{n}=cn+b.$

In a *geometric sequence*, the *ratio* of every pair of consecutive terms is the same. For example, consider the sequence

$$2,-\frac{2}{3},\frac{2}{9},-\frac{2}{27},\frac{2}{81}\text{,}\dots \;\text{.}$$

We see that the ratio of any term to the preceding term is $-\frac{1}{3}.$ Assuming this pattern continues, this sequence is a geometric sequence. It can be defined recursively as

$$\begin{matrix}\\{a}_{1}=2\\{a}_{n}=-\frac{1}{3}\cdot  {a}_{n-1}\;\text{for}\;n\ge 2.\end{matrix}$$

Alternatively, since

$$\begin{matrix}\\\\{a}_{2}=-\frac{1}{3}\cdot  2\\{a}_{3}=(-\frac{1}{3})(-\frac{1}{3})(2)={(-\frac{1}{3})}^{2}\cdot  2\\{a}_{4}=(-\frac{1}{3})(-\frac{1}{3})(-\frac{1}{3})(2)={(-\frac{1}{3})}^{3}\cdot  2,\end{matrix}$$

we see that the sequence can be described by using the explicit formula

$${a}_{n}=2{(-\frac{1}{3})}^{n-1}.$$

The sequence $\{{2}^{n}\}$ that we discussed earlier is a geometric sequence, where the ratio of any term to the previous term is $2.$ In general, a geometric sequence is any sequence of the form ${a}_{n}=c{r}^{n}.$

**Example 5.1.** *Finding Explicit Formulas.* For each of the following sequences, find an explicit formula for the $n\text{th}$ term of the sequence.

1. $-\frac{1}{2},\frac{2}{3},-\frac{3}{4},\frac{4}{5},-\frac{5}{6}\text{,}\dots$
2. $\frac{3}{4},\frac{9}{7},\frac{27}{10},\frac{81}{13},\frac{243}{16}\text{,}\dots$

**Solution.** 1. First, note that the sequence is alternating from negative to positive. The odd terms in the sequence are negative, and the even terms are positive. Therefore, the $n\text{th}$ term includes a factor of ${(-1)}^{n}.$ Next, consider the sequence of numerators $\{1,2,3\text{,}\dots \}$ and the sequence of denominators $\{2,3,4\text{,}\dots \}.$ We can see that both of these sequences are arithmetic sequences. The $n\text{th}$ term in the sequence of numerators is $n,$ and the $n\text{th}$ term in the sequence of denominators is $n+1.$ Therefore, the sequence can be described by the explicit formula
  $${a}_{n}=\frac{{(-1)}^{n}n}{n+1}.$$
2. The sequence of numerators $3,9,27,81,243\text{,}\dots$ is a geometric sequence. The numerator of the $n\text{th}$ term is ${3}^{n}$ The sequence of denominators $4,7,10,13,16\text{,}\dots$ is an arithmetic sequence. The denominator of the $n\text{th}$ term is $4+3(n-1)=3n+1.$ Therefore, we can describe the sequence by the explicit formula ${a}_{n}=\frac{{3}^{n}}{3n+1}.$

**Checkpoint 5.1.** Find an explicit formula for the $n\text{th}$ term of the sequence $\{\frac{1}{5},-\frac{1}{7},\frac{1}{9},-\frac{1}{11}\text{,}\dots \}.$

**Solution.** ${a}_{n}=\frac{{(-1)}^{n+1}}{3+2n}$

**Hint.** The denominators form an arithmetic sequence.

**Example 5.2.** *Defined by Recurrence Relations.* For each of the following recursively defined sequences, find an explicit formula for the sequence.

1. ${a}_{1}=2,$ ${a}_{n}=-3{a}_{n-1}$ for $n\ge 2$
2. ${a}_{1}=\frac{1}{2},$ ${a}_{n}={a}_{n-1}+{(\frac{1}{2})}^{n}$ for $n\ge 2$

**Solution.** 1. Writing out the first few terms, we have
  $$\begin{matrix}{a}_{1}=2\\{a}_{2}=-3{a}_{1}=-3(2)\\{a}_{3}=-3{a}_{2}={(-3)}^{2}2\\{a}_{4}=-3{a}_{3}={(-3)}^{3}2.\end{matrix}$$
  In general,
  $${a}_{n}=2{(-3)}^{n-1}.$$
2. Write out the first few terms:
  $$\begin{matrix}\\\\{a}_{1}=\frac{1}{2}\\{a}_{2}={a}_{1}+{(\frac{1}{2})}^{2}=\frac{1}{2}+\frac{1}{4}=\frac{3}{4}\\{a}_{3}={a}_{2}+{(\frac{1}{2})}^{3}=\frac{3}{4}+\frac{1}{8}=\frac{7}{8}\\{a}_{4}={a}_{3}+{(\frac{1}{2})}^{4}=\frac{7}{8}+\frac{1}{16}=\frac{15}{16}.\end{matrix}$$
  From this pattern, we derive the explicit formula
  $${a}_{n}=\frac{{2}^{n}-1}{{2}^{n}}=1-\frac{1}{{2}^{n}}.$$

**Checkpoint 5.2.** Find an explicit formula for the sequence defined recursively such that ${a}_{1}=-4$ and ${a}_{n}={a}_{n-1}+6.$

**Solution.** ${a}_{n}=6n-10$

**Hint.** This is an arithmetic sequence.

### Limit of a Sequence

A fundamental question that arises regarding infinite sequences is the behavior of the terms as $n$ gets larger. Since a sequence is a function defined on the positive integers, it makes sense to discuss the limit of the terms as $n\to \infty .$ For example, consider the following four sequences and their different behaviors as $n\to \infty$ (see Figure 5.2):

1. $\{1+3n\}=\{4,7,10,13\text{,}\dots \}.$ The terms $1+3n$ become arbitrarily large as $n\to \infty .$ In this case, we say that $1+3n\to \infty$ as $n\to \infty .$
2. $\{1-{(\frac{1}{2})}^{n}\}=\{\frac{1}{2},\frac{3}{4},\frac{7}{8},\frac{15}{16}\text{,}\dots \}.$ The terms $1-{(\frac{1}{2})}^{n}\to 1$ as $n\to \infty .$
3. $\{{(-1)}^{n}\}=\{-1,1,-1,1\text{,}\dots \}.$ The terms alternate but do not approach one single value as $n\to \infty .$
4. $\{\frac{{(-1)}^{n}}{n}\}=\{-1,\frac{1}{2},-\frac{1}{3},\frac{1}{4}\text{,}\dots \}.$ The terms alternate for this sequence as well, but $\frac{{(-1)}^{n}}{n}\to 0$ as $n\to \infty .$

![(a) The terms in the sequence become arbitrarily large as $n\to \infty .$ (b) The terms in the sequence approach $1$ as $n\to \infty .$ (c) The terms in the sequence alternate between $1$ and $-1$ as $n\to \infty .$ (d) The terms in the sequence alternate between positive and negative values but approach $0$ as $n\to \infty .$](images/CNX_Calc_Figure_09_01_002.jpg)

From these examples, we see several possibilities for the behavior of the terms of a sequence as $n\to \infty .$ In two of the sequences, the terms approach a finite number as $n\to \infty .$ In the other two sequences, the terms do not. If the terms of a sequence approach a finite number $L$ as $n\to \infty ,$ we say that the sequence is a convergent sequence and the real number $L$ is the limit of the sequence. We can give an informal definition here.

> **Definition.** Given a sequence $\{{a}_{n}\},$ if the terms ${a}_{n}$ become arbitrarily close to a finite number $L$ as $n$ becomes sufficiently large, we say $\{{a}_{n}\}$ is a *convergent sequence* and $L$ is the *limit of the sequence*. In this case, we write
> $$\lim_{n\to \infty }{a}_{n}=L.$$
> If a sequence $\{{a}_{n}\}$ is not convergent, we say it is a *divergent sequence*.

From Figure 5.2, we see that the terms in the sequence $\{1-{(\frac{1}{2})}^{n}\}$ are becoming arbitrarily close to $1$ as $n$ becomes very large. We conclude that $\{1-{(\frac{1}{2})}^{n}\}$ is a convergent sequence and its limit is $1.$ In contrast, from Figure 5.2, we see that the terms in the sequence $1+3n$ are not approaching a finite number as $n$ becomes larger. We say that $\{1+3n\}$ is a divergent sequence.

In the informal definition for the limit of a sequence, we used the terms “arbitrarily close” and “sufficiently large.” Although these phrases help illustrate the meaning of a converging sequence, they are somewhat vague. To be more precise, we now present the more formal definition of limit for a sequence and show these ideas graphically in Figure 5.3.

> **Definition.** A sequence $\{{a}_{n}\}$ converges to a real number $L$ if for all $epsilon>0,$ there exists an integer $N$ such that $|{a}_{n}-L|<epsilon$ if $n\ge N.$ The number $L$ is the limit of the sequence and we write
> $$\lim_{n\to \infty }{a}_{n}=L\;or\;{a}_{n}\to L.$$
> In this case, we say the sequence $\{{a}_{n}\}$ is a convergent sequence. If a sequence does not converge, it is a divergent sequence, and we say the limit does not exist.

We remark that the convergence or divergence of a sequence $\{{a}_{n}\}$ depends only on what happens to the terms ${a}_{n}$ as $n\to \infty .$ Therefore, if a finite number of terms ${b}_{1},{b}_{2}\text{,}\dots ,{b}_{N}$ are placed before ${a}_{1}$ to create a new sequence

$${b}_{1},{b}_{2}\text{,}\dots ,{b}_{N},{a}_{1},{a}_{2}\text{,}\dots ,$$

this new sequence will converge if $\{{a}_{n}\}$ converges and diverge if $\{{a}_{n}\}$ diverges. Further, if the sequence $\{{a}_{n}\}$ converges to $L,$ this new sequence will also converge to $L.$

![As $n$ increases, the terms ${a}_{n}$ become closer to $L.$ For values of $n\ge N,$ the distance between each point $(n,{a}_{n})$ and the line $y=L$ is less than $epsilon.$](images/CNX_Calc_Figure_09_01_003.jpg)

As defined above, if a sequence does not converge, it is said to be a divergent sequence. For example, the sequences $\{1+3n\}$ and $\{{(-1)}^{n}\}$ shown in Figure 5.3 diverge. However, different sequences can diverge in different ways. The sequence $\{{(-1)}^{n}\}$ diverges because the terms alternate between $1$ and $-1,$ but do not approach one value as $n\to \infty .$ On the other hand, the sequence $\{1+3n\}$ diverges because the terms $1+3n\to \infty$ as $n\to \infty .$ We say the sequence $\{1+3n\}$ diverges to infinity and write $\lim_{n\to \infty }(1+3n)=\infty .$ It is important to recognize that this notation does not imply the limit of the sequence $\{1+3n\}$ exists. The sequence is, in fact, divergent. Writing that the limit is infinity is intended only to provide more information about why the sequence is divergent. A sequence can also diverge to negative infinity. For example, the sequence $\{-5n+2\}$ diverges to negative infinity because $-5n+2\to -\infty$ as $n\to \infty .$ We write this as $\lim_{n\to \infty }(-5n+2)=-\infty .$

Because a sequence is a function whose domain is the set of positive integers, we can use properties of limits of functions to determine whether a sequence converges. For example, consider a sequence $\{{a}_{n}\}$ and a related function $f$ defined on all positive real numbers such that $f(n)={a}_{n}$ for all integers $n\ge 1.$ Since the domain of the sequence is a subset of the domain of $f,$ if $\lim_{x\to \infty }f(x)$ exists, then the sequence converges and has the same limit. For example, consider the sequence $\{\frac{1}{n}\}$ and the related function $f(x)=\frac{1}{x}.$ Since the function $f$ defined on all real numbers $x>0$ satisfies $f(x)=\frac{1}{x}\to 0$ as $x\to \infty ,$ the sequence $\{\frac{1}{n}\}$ must satisfy $\frac{1}{n}\to 0$ as $n\to \infty .$

> **Limit of a Sequence Defined by a Function.** Consider a sequence $\{{a}_{n}\}$ such that ${a}_{n}=f(n)$ for all $n\ge 1.$ If there exists a real number $L$ such that
> $$\lim_{x\to \infty }f(x)=L,$$
> then $\{{a}_{n}\}$ converges and
> $$\lim_{n\to \infty }{a}_{n}=L.$$

We can use this theorem to evaluate $\lim_{n\to \infty }{r}^{n}$ for $0\le r\le 1.$ For example, consider the sequence $\{{(1\text{/}2)}^{n}\}$ and the related exponential function $f(x)={(1\text{/}2)}^{x}.$ Since $\lim_{x\to \infty }{(1\text{/}2)}^{x}=0,$ we conclude that the sequence $\{{(1\text{/}2)}^{n}\}$ converges and its limit is $0.$ Similarly, for any real number $r$ such that $0\le r<1,$ $\lim_{x\to \infty }{r}^{x}=0,$ and therefore the sequence $\{{r}^{n}\}$ converges. On the other hand, if $r=1,$ then $\lim_{x\to \infty }{r}^{x}=1,$ and therefore the limit of the sequence $\{{1}^{n}\}$ is $1.$ If $r>1,$ $\lim_{x\to \infty }{r}^{x}=\infty ,$ and therefore we cannot apply this theorem. However, in this case, just as the function ${r}^{x}$ grows without bound as $n\to \infty ,$ the terms ${r}^{n}$ in the sequence become arbitrarily large as $n\to \infty ,$ and we conclude that the sequence $\{{r}^{n}\}$ diverges to infinity if $r>1.$

We summarize these results regarding the geometric sequence $\{{r}^{n}\}\text{:}$

$$\begin{matrix}{r}^{n}\to 0\;\text{if}\;0<r<1\\{r}^{n}\to 1\;\text{if}\;r=1\\{r}^{n}\to \infty \;\text{if}\;r>1.\end{matrix}$$

Later in this section we consider the case when $r<0.$

We now consider slightly more complicated sequences. For example, consider the sequence $\{{(2\text{/}3)}^{n}+{(1\text{/}4)}^{n}\}.$ The terms in this sequence are more complicated than other sequences we have discussed, but luckily the limit of this sequence is determined by the limits of the two sequences $\{{(2\text{/}3)}^{n}\}$ and $\{{(1\text{/}4)}^{n}\}.$ As we describe in the following algebraic limit laws, since $\{{(2\text{/}3)}^{n}\}$ and ${\{1\text{/}4)}^{n}\}$ both converge to $0,$ the sequence $\{{(2\text{/}3)}^{n}+{(1\text{/}4)}^{n}\}$ converges to $0+0=0.$ Just as we were able to evaluate a limit involving an algebraic combination of functions $f$ and $g$ by looking at the limits of $f$ and $g$ (see Introduction to Limits), we are able to evaluate the limit of a sequence whose terms are algebraic combinations of ${a}_{n}$ and ${b}_{n}$ by evaluating the limits of $\{{a}_{n}\}$ and $\{{b}_{n}\}.$

> **Algebraic Limit Laws.** Given sequences $\{{a}_{n}\}$ and $\{{b}_{n}\}$ and any real number $c,$ if there exist constants $A$ and $B$ such that $\lim_{n\to \infty }{a}_{n}=A$ and $\lim_{n\to \infty }{b}_{n}=B,$ then
> 1. $\lim_{n\to \infty }c=c$
> 2. $\lim_{n\to \infty }c{a}_{n}=c\lim_{n\to \infty }{a}_{n}=cA$
> 3. $\lim_{n\to \infty }({a}_{n}\pm {b}_{n})=\lim_{n\to \infty }{a}_{n}\pm \lim_{n\to \infty }{b}_{n}=A\pm B$
> 4. $\lim_{\text{n}\to \infty }({a}_{n}\cdot  {b}_{n})=(\lim_{n\to \infty }{a}_{n})\cdot  (\lim_{n\to \infty }{b}_{n})=A\cdot  B$
> 5. $\lim_{n\to \infty }(\frac{{a}_{n}}{{b}_{n}})=\frac{\lim_{n\to \infty }{a}_{n}}{\lim_{n\to \infty }{b}_{n}}=\frac{A}{B},$ provided $B\ne 0$ and each ${b}_{n}\ne 0.$

#### Proof

We prove part iii.

Let $varepsilon>0.$ Since $\lim_{n\to \infty }{a}_{n}=A,$ there exists a constant positive integer ${N}_{1}$ such that
$|{a}_{n}-A|<\frac{epsilon}{2}$
 for all $n\ge {N}_{1}.$ Since $\lim_{n\to \infty }{b}_{n}=B,$ there exists a constant ${N}_{2}$ such that $|{b}_{n}-B|<epsilon\text{/}2$ for all $n\ge {N}_{2}.$ Let $N$ be the larger of ${N}_{1}$ and ${N}_{2}.$ Therefore, for all $n\ge N,$

$|({a}_{n}+{b}_{n})-(A+B)|\le |{a}_{n}-A|+|{b}_{n}-B|<\frac{epsilon}{2}+\frac{epsilon}{2}=epsilon.$

□

The algebraic limit laws allow us to evaluate limits for many sequences. For example, consider the sequence $\{\frac{1}{{n}^{2}}\}.$ As shown earlier, $\lim_{n\to \infty }1\text{/}n=0.$ Similarly, for any positive integer $k,$ we can conclude that

$$\lim_{n\to \infty }\frac{1}{{n}^{k}}=0.$$

In the next example, we make use of this fact along with the limit laws to evaluate limits for other sequences.

**Example 5.3.** *Determining Convergence and Finding Limits.* For each of the following sequences, determine whether or not the sequence converges. If it converges, find its limit.

1. $\{5-\frac{3}{{n}^{2}}\}$
2. $\{\frac{3{n}^{4}-7{n}^{2}+5}{6-4{n}^{4}}\}$
3. $\{\frac{{2}^{n}}{{n}^{2}}\}$
4. $\{{(1+\frac{4}{n})}^{n}\}$

**Solution.** 1. We know that $1\text{/}n\to 0.$ Using this fact, we conclude that
  $$\lim_{n\to \infty }\frac{1}{{n}^{2}}=\lim_{n\to \infty }(\frac{1}{n}).\lim_{n\to \infty }(\frac{1}{n})=0.$$
  Therefore,
  $$\lim_{n\to \infty }(5-\frac{3}{{n}^{2}})=\lim_{n\to \infty }5-3\lim_{n\to \infty }\frac{1}{{n}^{2}}=5-3\cdot  0=5.$$
  The sequence converges and its limit is $5.$
2. By factoring ${n}^{4}$ out of the numerator and denominator and using the limit laws above, we have
  $$\begin{matrix}\lim_{n\to \infty }\frac{3{n}^{4}-7{n}^{2}+5}{6-4{n}^{4}} & =\lim_{n\to \infty }\frac{3-\frac{7}{{n}^{2}}+\frac{5}{{n}^{4}}}{\frac{6}{{n}^{4}}-4}\\ & =\frac{\lim_{n\to \infty }(3-\frac{7}{{n}^{2}}+\frac{5}{{n}^{4}})}{\lim_{n\to \infty }(\frac{6}{{n}^{4}}-4)}\\ & =\frac{(\lim_{n\to \infty }(3)-\lim_{n\to \infty }\frac{7}{{n}^{2}}+\lim_{n\to \infty }\frac{5}{{n}^{4}})}{(\lim_{n\to \infty }\frac{6}{{n}^{4}}-\lim_{n\to \infty }(4))}\\ & =\frac{(\lim_{n\to \infty }(3)-7\cdot  \lim_{n\to \infty }\frac{1}{{n}^{2}}+5\cdot  \lim_{n\to \infty }\frac{1}{{n}^{4}})}{(6\cdot  \lim_{n\to \infty }\frac{1}{{n}^{4}}-\lim_{n\to \infty }(4))}\\ & =\frac{3-7\cdot  0+5\cdot  0}{6\cdot  0-4}=-\frac{3}{4}.\end{matrix}$$
  The sequence converges and its limit is $-3\text{/}4.$
3. Consider the related function $f(x)={2}^{x}\text{/}{x}^{2}$ defined on all real numbers $x>0.$ Since ${2}^{x}\to \infty$ and ${x}^{2}\to \infty$ as $x\to \infty ,$ apply L’Hôpital’s rule and write
  $$\begin{matrix}\lim_{x\to \infty }\frac{{2}^{x}}{{x}^{2}} & =\lim_{x\to \infty }\frac{{2}^{x}\ln  \;2}{2x} &  &  & \text{Take the derivatives of the numerator and denominator.}\\ & =\lim_{x\to \infty }\frac{{2}^{x}{(\ln  \;2)}^{2}}{2} &  &  & \text{Take the derivatives again.}\\ & =\infty . &  &  & \end{matrix}$$
  We conclude that the sequence diverges.
4. Consider the function $f(x)={(1+\frac{4}{x})}^{x}$ defined on all real numbers $x>0.$ This function has the indeterminate form ${1}^{\infty }$ as $x\to \infty .$ Let
  $$y=\lim_{x\to \infty }{(1+\frac{4}{x})}^{x}.$$
  Now taking the natural logarithm of both sides of the equation, we obtain
  $$\ln  (y)=\ln  [\lim_{x\to \infty }{(1+\frac{4}{x})}^{x}].$$
  Since the function $f(x)=\ln  \;x$ is continuous on its domain, we can interchange the limit and the natural logarithm. Therefore,
  $$\ln  (y)=\lim_{x\to \infty }[\ln  {(1+\frac{4}{x})}^{x}].$$
  Using properties of logarithms, we write
  $$\lim_{x\to \infty }[\ln  {(1+\frac{4}{x})}^{x}]=\lim_{x\to \infty }x\;\ln  (1+\frac{4}{x}).$$
  Since the right-hand side of this equation has the indeterminate form $\infty \cdot  0,$ rewrite it as a fraction to apply L’Hôpital’s rule. Write
  $$\lim_{x\to \infty }x\;\ln  (1+\frac{4}{x})=\lim_{x\to \infty }\frac{\ln  (1+4\text{/}x)}{1\text{/}x}.$$
  Since the right-hand side is now in the indeterminate form $0\text{/}0,$ we are able to apply L’Hôpital’s rule. We conclude that
  $$\lim_{x\to \infty }\frac{\ln  (1+4\text{/}x)}{1\text{/}x}=\lim_{x\to \infty }\frac{4}{1+4\text{/}x}=4.$$
  Therefore, $\ln  (y)=4$ and $y={e}^{4}.$ Therefore, since $\lim_{x\to \infty }{(1+\frac{4}{x})}^{x}={e}^{4},$ we can conclude that the sequence $\{{(1+\frac{4}{n})}^{n}\}$ converges to ${e}^{4}.$

**Checkpoint 5.3.** Consider the sequence $\{(5{n}^{2}+1)\text{/}{e}^{n}\}.$ Determine whether or not the sequence converges. If it converges, find its limit.

**Solution.** The sequence converges, and its limit is $0.$

**Hint.** Use L’Hôpital’s rule.

Recall that if $f$ is a continuous function at a value $L,$ then $f(x)\to f(L)$ as $x\to L.$ This idea applies to sequences as well. Suppose a sequence ${a}_{n}\to L,$ and a function $f$ is continuous at $L.$ Then $f({a}_{n})\to f(L).$ This property often enables us to find limits for complicated sequences. For example, consider the sequence $\sqrt{5-\frac{3}{{n}^{2}}}.$ From Example 5.3a. we know the sequence $5-\frac{3}{{n}^{2}}\to 5.$ Since $\sqrt{x}$ is a continuous function at $x=5,$

$$\lim_{n\to \infty }\sqrt{5-\frac{3}{{n}^{2}}}=\sqrt{\lim_{n\to \infty }(5-\frac{3}{{n}^{2}})}=\sqrt{5}.$$

> **Continuous Functions Defined on Convergent Sequences.** Consider a sequence $\{{a}_{n}\}$ and suppose there exists a real number $L$ such that the sequence $\{{a}_{n}\}$ converges to $L.$ Suppose $f$ is a continuous function at $L.$ Then there exists an integer $N$ such that $f$ is defined at all values ${a}_{n}$ for $n\ge N,$ and the sequence $\{f({a}_{n})\}$ converges to $f(L)$ (Figure 5.4).

#### Proof

Let $varepsilon>0.$ Since $f$ is continuous at $L,$ there exists $delta>0$ such that $|f(x)-f(L)|<epsilon$ if $|x-L|<delta.$ Since the sequence $\{{a}_{n}\}$ converges to $L,$ there exists $N$ such that $|{a}_{n}-L|<delta$ for all $n\ge N.$ Therefore, for all $n\ge N,$ $|{a}_{n}-L|<delta,$ which implies $|f({a}_{n})-f(L)|<epsilon.$ We conclude that the sequence $\{f({a}_{n})\}$ converges to $f(L).$

□

![Because $f$ is a continuous function as the inputs ${a}_{1},{a}_{2},{a}_{3}\text{,}\dots$ approach $L,$ the outputs $f({a}_{1}),f({a}_{2}),f({a}_{3})\text{,}\dots$ approach $f(L).$](images/CNX_Calc_Figure_09_01_006.jpg)

**Example 5.4.** *Limits Involving Continuous Functions Defined on Convergent Sequences.* Determine whether the sequence $\{\cos  (3\text{/}{n}^{2})\}$ converges. If it converges, find its limit.

**Solution.** Since the sequence $\{3\text{/}{n}^{2}\}$ converges to $0$ and $\cos  \;x$ is continuous at $x=0,$ we can conclude that the sequence $\{\cos  (3\text{/}{n}^{2})\}$ converges and

$$\lim_{n\to \infty }\cos  (\frac{3}{{n}^{2}})=\cos  (0)=1.$$

**Checkpoint 5.4.** Determine if the sequence $\{\sqrt{\frac{2n+1}{3n+5}}\}$ converges. If it converges, find its limit.

**Solution.** The sequence converges, and its limit is $\sqrt{2\text{/}3}.$

**Hint.** Consider the sequence $\{\frac{2n+1}{3n+5}\}.$

Another theorem involving limits of sequences is an extension of the Squeeze Theorem for limits discussed in Introduction to Limits.

> **Squeeze Theorem for Sequences.** Consider sequences $\{{a}_{n}\},$ $\{{b}_{n}\},$ and $\{{c}_{n}\}.$ Suppose there exists an integer $N$ such that
> $${a}_{n}\le {b}_{n}\le {c}_{n}\;\text{for all}\;n\ge N.$$
> If there exists a real number $L$ such that
> $$\lim_{n\to \infty }{a}_{n}=L=\lim_{n\to \infty }{c}_{n},$$
> then $\{{b}_{n}\}$ converges and $\lim_{n\to \infty }{b}_{n}=L$ (Figure 5.5).

#### Proof

Let $epsilon>0.$ Since the sequence $\{{a}_{n}\}$ converges to $L,$ there exists an integer ${N}_{1}$ such that $|{a}_{n}-L|<epsilon$ for all $n\ge {N}_{1}.$ Similarly, since $\{{c}_{n}\}$ converges to $L,$ there exists an integer ${N}_{2}$ such that $|{c}_{n}-L|<epsilon$ for all $n\ge {N}_{2}.$ By assumption, there exists an integer $N$ such that ${a}_{n}\le {b}_{n}\le {c}_{n}$ for all $n\ge N.$ Let $M$ be the largest of ${N}_{1},{N}_{2},$ and $N.$ We must show that $|{b}_{n}-L|<epsilon$ for all $n\ge M.$ For all $n\ge M,$

$$-epsilon<-|{a}_{n}-L|\le {a}_{n}-L\le {b}_{n}-L\le {c}_{n}-L\le |{c}_{n}-L|<epsilon.$$

Therefore, $-epsilon<{b}_{n}-L<epsilon,$ and we conclude that $|{b}_{n}-L|<epsilon$ for all $n\ge M,$ and we conclude that the sequence $\{{b}_{n}\}$ converges to $L.$

□

![Each term ${b}_{n}$ satisfies ${a}_{n}\le {b}_{n}\le {c}_{n}$ and the sequences $\{{a}_{n}\}$ and $\{{c}_{n}\}$ converge to the same limit, so the sequence $\{{b}_{n}\}$ must converge to the same limit as well.](images/CNX_Calc_Figure_09_01_007.jpg)

**Example 5.5.** *Using the Squeeze Theorem.* Use the Squeeze Theorem to find the limit of each of the following sequences.

1. $\{\frac{\cos  \;n}{{n}^{2}}\}$
2. $\{{(-\frac{1}{2})}^{n}\}$

**Solution.** 1. Since $-1\le \cos  \;n\le 1$ for all integers $n,$ we have
  $$-\frac{1}{{n}^{2}}\le \frac{\cos  \;n}{{n}^{2}}\le \frac{1}{{n}^{2}}.$$
  Since $-1\text{/}{n}^{2}\to 0$ and $1\text{/}{n}^{2}\to 0,$ we conclude that $\cos  \;n\text{/}{n}^{2}\to 0$ as well.
2. Since
  $$-\frac{1}{{2}^{n}}\le {(-\frac{1}{2})}^{n}\le \frac{1}{{2}^{n}}$$
  for all positive integers $n,$ $-1\text{/}{2}^{n}\to 0$ and $1\text{/}{2}^{n}\to 0,$ we can conclude that ${(-1\text{/}2)}^{n}\to 0.$

**Checkpoint 5.5.** Find $\lim_{n\to \infty }\frac{2n-\sin  \;n}{n}.$

**Solution.** $2$

**Hint.** Use the fact that $-1\le \sin  \;n\le 1.$

Using the idea from Example 5.5b. we conclude that ${r}^{n}\to 0$ for any real number $r$ such that $-1<r<0.$ If $r<-1,$ the sequence $\{{r}^{n}\}$ diverges because the terms oscillate and become arbitrarily large in magnitude. If $r=-1,$ the sequence $\{{r}^{n}\}=\{{(-1)}^{n}\}$ diverges, as discussed earlier. Here is a summary of the properties for geometric sequences.

$${r}^{n}\to 0\;\text{if}\;|r|<1$$

$${r}^{n}\to 1\;\text{if}\;r=1$$

$${r}^{n}\to \infty \;\text{if}\;r>1$$

$$\{{r}^{n}\}\;\text{diverges if}\;r\le -1$$

### Bounded Sequences

We now turn our attention to one of the most important theorems involving sequences: the Monotone Convergence Theorem. Before stating the theorem, we need to introduce some terminology and motivation. We begin by defining what it means for a sequence to be bounded.

> **Definition.** A sequence $\{{a}_{n}\}$ is *bounded above* if there exists a real number $M$ such that
> $${a}_{n}\le M$$
> for all positive integers $n.$
> A sequence $\{{a}_{n}\}$ is *bounded below* if there exists a real number $M$ such that
> $$M\le {a}_{n}$$
> for all positive integers $n.$
> A sequence $\{{a}_{n}\}$ is a *bounded sequence* if it is bounded above and bounded below.
> If a sequence is not bounded, it is an *unbounded sequence*.

For example, the sequence $\{1\text{/}n\}$ is bounded above because $1\text{/}n\le 1$ for all positive integers $n.$ It is also bounded below because $1\text{/}n\ge 0$ for all positive integers *n.* Therefore, $\{1\text{/}n\}$ is a bounded sequence. On the other hand, consider the sequence $\{{2}^{n}\}.$ Because ${2}^{n}\ge 2$ for all $n\ge 1,$ the sequence is bounded below. However, the sequence is not bounded above. Therefore, $\{{2}^{n}\}$ is an unbounded sequence.

We now discuss the relationship between boundedness and convergence. Suppose a sequence $\{{a}_{n}\}$ is unbounded. Then it is not bounded above, or not bounded below, or both. In either case, there are terms ${a}_{n}$ that are arbitrarily large in magnitude as $n$ gets larger. As a result, the sequence $\{{a}_{n}\}$ cannot converge. Therefore, being bounded is a necessary condition for a sequence to converge.

> **Convergent Sequences Are Bounded.** If a sequence $\{{a}_{n}\}$ converges, then it is bounded.

Note that a sequence being bounded is not a sufficient condition for a sequence to converge. For example, the sequence $\{{(-1)}^{n}\}$ is bounded, but the sequence diverges because the sequence oscillates between $1$ and $-1$ and never approaches a finite number. We now discuss a sufficient (but not necessary) condition for a bounded sequence to converge.

Consider a bounded sequence $\{{a}_{n}\}.$ Suppose the sequence $\{{a}_{n}\}$ is increasing. That is, ${a}_{1}\le {a}_{2}\le {a}_{3}\dots .$ Since the sequence is increasing, the terms are not oscillating. Therefore, there are two possibilities. The sequence could diverge to infinity, or it could converge. However, since the sequence is bounded, it is bounded above and the sequence cannot diverge to infinity. We conclude that $\{{a}_{n}\}$ converges. For example, consider the sequence

$$\{\frac{1}{2},\frac{2}{3},\frac{3}{4},\frac{4}{5}\text{,}\dots \}.$$

Since this sequence is increasing and bounded above, it converges. Next, consider the sequence

$$\{2,0,3,0,4,0,1,-\frac{1}{2},-\frac{1}{3},-\frac{1}{4}\text{,}\dots \}.$$

Even though the sequence is not increasing for all values of $n,$ we see that $-1\text{/}2<-1\text{/}3<-1\text{/}4<\cdots .$ Therefore, starting with the eighth term, ${a}_{8}=-1\text{/}2,$ the sequence is increasing. In this case, we say the sequence is *eventually* increasing. Since the sequence is bounded above, it converges. It is also true that if a sequence is decreasing (or eventually decreasing) and bounded below, it also converges.

> **Definition.** A sequence $\{{a}_{n}\}$ is increasing for all $n\ge {n}_{0}$ if
> $${a}_{n}\le {a}_{n+1}\;\text{for all}\;n\ge {n}_{0}.$$
> A sequence $\{{a}_{n}\}$ is decreasing for all $n\ge {n}_{0}$ if
> $${a}_{n}\ge {a}_{n+1}\;\text{for all}\;n\ge {n}_{0}.$$
> A sequence $\{{a}_{n}\}$ is a *monotone sequence* for all $n\ge {n}_{0}$ if it is increasing for all $n\ge {n}_{0}$ or decreasing for all $n\ge {n}_{0}.$

We now have the necessary definitions to state the Monotone Convergence Theorem, which gives a sufficient condition for convergence of a sequence.

> **Monotone Convergence Theorem.** If $\{{a}_{n}\}$ is a bounded sequence and there exists a positive integer ${n}_{0}$ such that $\{{a}_{n}\}$ is monotone for all $n\ge {n}_{0},$ then $\{{a}_{n}\}$ converges.

The proof of this theorem is beyond the scope of this text. Instead, we provide a graph to show intuitively why this theorem makes sense (Figure 5.6).

![Since the sequence $\{{a}_{n}\}$ is increasing and bounded above, it must converge.](images/CNX_Calc_Figure_09_01_008.jpg)

In the following example, we show how the Monotone Convergence Theorem can be used to prove convergence of a sequence.

**Example 5.6.** *Using the Monotone Convergence Theorem.* For each of the following sequences, use the Monotone Convergence Theorem to show the sequence converges and find its limit.

1. $\{\frac{{4}^{n}}{n\text{!}}\}$
2. $\{{a}_{n}\}$ defined recursively such that
  $${a}_{1}=2\;\text{and}\;{a}_{n+1}=\frac{{a}_{n}}{2}+\frac{1}{2{a}_{n}}\;\text{for all}\;n\ge 2.$$

**Solution.** 1. Writing out the first few terms, we see that
  $$\{\frac{{4}^{n}}{n\text{!}}\}=\{4,8,\frac{32}{3},\frac{32}{3},\frac{128}{15}\text{,}\dots \}.$$
  At first, the terms increase. However, after the third term, the terms decrease. In fact, the terms decrease for all $n\ge 3.$ We can show this as follows.
  $${a}_{n+1}=\frac{{4}^{n+1}}{(n+1)\text{!}}=\frac{4}{n+1}\cdot  \frac{{4}^{n}}{n\text{!}}=\frac{4}{n+1}\cdot  {a}_{n}\le {a}_{n}\;if\;n\ge 3.$$
  Therefore, the sequence is decreasing for all $n\ge 3.$ Further, the sequence is bounded below by $0$ because ${4}^{n}\text{/}n\text{!}\ge 0$ for all positive integers $n.$ Therefore, by the Monotone Convergence Theorem, the sequence converges. 
  To find the limit, we use the fact that the sequence converges and let $L=\lim_{n\to \infty }{a}_{n}.$ Now note this important observation. Consider $\lim_{n\to \infty }{a}_{n+1}.$ Since
  $$\{{a}_{n+1}\}=\{{a}_{2,}{a}_{3},{a}_{4}\text{,}\dots \},$$
  the only difference between the sequences $\{{a}_{n+1}\}$ and $\{{a}_{n}\}$ is that $\{{a}_{n+1}\}$ omits the first term. Since a finite number of terms does not affect the convergence of a sequence,
  $$\lim_{n\to \infty }{a}_{n+1}=\lim_{n\to \infty }{a}_{n}=L.$$
  Combining this fact with the equation
  $${a}_{n+1}=\frac{4}{n+1}{a}_{n}$$
  and taking the limit of both sides of the equation
  $$\lim_{n\to \infty }{a}_{n+1}=\lim_{n\to \infty }\frac{4}{n+1}{a}_{n},$$
  we can conclude that
  $$L=0\cdot  L=0.$$
2. Writing out the first several terms,
  $$\{2,\frac{5}{4},\frac{41}{40},\frac{3281}{3280}\text{,}\dots \}.$$
  we can conjecture that the sequence is decreasing and bounded below by $1.$ To show that the sequence is bounded below by $1,$ we can show that
  $$\frac{{a}_{n}}{2}+\frac{1}{2{a}_{n}}\ge 1.$$
  To show this, first rewrite
  $$\frac{{a}_{n}}{2}+\frac{1}{2{a}_{n}}=\frac{{a}_{n}^{2}+1}{2{a}_{n}}.$$
  Since ${a}_{1}>0$ and ${a}_{2}$ is defined as a sum of positive terms, ${a}_{2}>0.$ Similarly, all terms ${a}_{n}>0.$ Therefore,
  $$\frac{{a}_{n}^{2}+1}{2{a}_{n}}\ge 1$$
  if and only if
  $${a}_{n}^{2}+1\ge 2{a}_{n}.$$
  Rewriting the inequality ${a}_{n}^{2}+1\ge 2{a}_{n}$ as ${a}_{n}^{2}-2{a}_{n}+1\ge 0,$ and using the fact that
  $${a}_{n}^{2}-2{a}_{n}+1={({a}_{n}-1)}^{2}\ge 0$$
  because the square of any real number is nonnegative, we can conclude that
  $$\frac{{a}_{n}}{2}+\frac{1}{2{a}_{n}}\ge 1.$$
  To show that the sequence is decreasing, we must show that ${a}_{n+1}\le {a}_{n}$ for all $n\ge 1.$ Since $1\le {a}_{n}^{2},$ it follows that
  $${a}_{n}^{2}+1\le 2{a}_{n}^{2}.$$
  Dividing both sides by $2{a}_{n},$ we obtain
  $$\frac{{a}_{n}}{2}+\frac{1}{2{a}_{n}}\le {a}_{n}.$$
  Using the definition of ${a}_{n+1},$ we conclude that
  $${a}_{n+1}=\frac{{a}_{n}}{2}+\frac{1}{2{a}_{n}}\le {a}_{n}.$$
  Since $\{{a}_{n}\}$ is bounded below and decreasing, by the Monotone Convergence Theorem, it converges. 
  To find the limit, let $L=\lim_{n\to \infty }{a}_{n}.$ Then using the recurrence relation and the fact that $\lim_{n\to \infty }{a}_{n}=\lim_{n\to \infty }{a}_{n+1},$ we have
  $$\lim_{n\to \infty }{a}_{n+1}=\lim_{n\to \infty }(\frac{{a}_{n}}{2}+\frac{1}{2{a}_{n}}),$$
  and therefore
  $$L=\frac{L}{2}+\frac{1}{2L}.$$
  Multiplying both sides of this equation by $2L,$ we arrive at the equation
  $$2{L}^{2}={L}^{2}+1.$$
  Solving this equation for $L,$ we conclude that ${L}^{2}=1,$ which implies $L=\pm 1.$ Since all the terms are positive, the limit $L=1.$

**Checkpoint 5.6.** Consider the sequence $\{{a}_{n}\}$ defined recursively such that ${a}_{1}=1,$ ${a}_{n}={a}_{n-1}\text{/}2.$ Use the Monotone Convergence Theorem to show that this sequence converges and find its limit.

**Solution.** $0.$

**Hint.** Show the sequence is decreasing and bounded below.

> **Fibonacci Numbers.** The Fibonacci numbers are defined recursively by the sequence $\{{F}_{n}\}$ where ${F}_{0}=0,$ ${F}_{1}=1$ and for $n\ge 2,$
> $${F}_{n}={F}_{n-1}+{F}_{n-2}.$$
> Here we look at properties of the Fibonacci numbers.
> 1. Write out the first twenty Fibonacci numbers.
> 2. Find a closed formula for the Fibonacci sequence by using the following steps.
>   1. Consider the recursively defined sequence $\{{x}_{n}\}$ where ${x}_{o}=c$ and ${x}_{n+1}=a{x}_{n}.$ Show that this sequence can be described by the closed formula ${x}_{n}=c{a}^{n}$ for all $n\ge 0.$
>   2. Using the result from part a. as motivation, look for a solution of the equation
>     $${F}_{n}={F}_{n-1}+{F}_{n-2}$$
>     of the form ${F}_{n}=c{lambda}^{n}.$ Determine what two values for $lambda$ will allow ${F}_{n}$ to satisfy this equation.
>   3. Consider the two solutions from part b.: ${lambda}_{1}$ and ${lambda}_{2}.$ Let ${F}_{n}={c}_{1}{lambda}_{1}{}^{n}+{c}_{2}{lambda}_{2}{}^{n}.$ Use the initial conditions ${F}_{0}$ and ${F}_{1}$ to determine the values for the constants ${c}_{1}$ and ${c}_{2}$ and write the closed formula ${F}_{n}.$
> 3. Use the answer in 2 c. to show that
>   $$\lim_{n\to \infty }\frac{{F}_{n+1}}{{F}_{n}}=\frac{1+\sqrt{5}}{2}.$$
>   The number $varphi=(1+\sqrt{5})\text{/}2$ is known as the golden ratio (Figure 5.7 and Figure 5.8).
>   images/CNX_Calc_Figure_09_01_004.jpg
>   images/CNX_Calc_Figure_09_01_005.jpg

### Key Concepts

- To determine the convergence of a sequence given by an explicit formula ${a}_{n}=f(n),$ we use the properties of limits for functions.
- If $\{{a}_{n}\}$ and $\{{b}_{n}\}$ are convergent sequences that converge to $A$ and $B,$ respectively, and $c$ is any real number, then the sequence $\{c{a}_{n}\}$ converges to $c\cdot  A,$ the sequences $\{{a}_{n}\pm {b}_{n}\}$ converge to $A\pm B,$ the sequence $\{{a}_{n}\cdot  {b}_{n}\}$ converges to $A\cdot  B,$ and the sequence $\{{a}_{n}\text{/}{b}_{n}\}$ converges to $A\text{/}B,$ provided $B\ne 0.$
- If a sequence is bounded and monotone, then it converges, but not all convergent sequences are monotone.
- If a sequence is unbounded, it diverges, but not all divergent sequences are unbounded.
- The geometric sequence $\{{r}^{n}\}$ converges if and only if $|r|<1$ or $r=1.$

### Exercises

Find the first six terms of each of the following sequences, starting with $n=1.$

**1.** ${a}_{n}=1+{(-1)}^{n}$ for $n\ge 1$

**Solution.** ${a}_{n}=0$ if $n$ is odd and ${a}_{n}=2$ if $n$ is even

**2.** ${a}_{n}={n}^{2}-1$ for $n\ge 1$

**3.** ${a}_{1}=1$ and ${a}_{n}={a}_{n-1}+n$ for $n\ge 2$

**Solution.** $\{{a}_{n}\}=\{1,3,6,10,15,21\text{,}\dots \}$

**4.** ${a}_{1}=1,$ ${a}_{2}=1$ and ${a}_{n+2}={a}_{n}+{a}_{n+1}$ for $n\ge 1$

**5.** Find an explicit formula for ${a}_{n}$ where ${a}_{1}=1$ and ${a}_{n}={a}_{n-1}+n$ for $n\ge 2.$

**Solution.** ${a}_{n}=\frac{n(n+1)}{2}$

**6.** Find a formula ${a}_{n}$ for the $n\text{th}$ term of the arithmetic sequence whose first term is ${a}_{1}=1$ such that ${a}_{n+1}-{a}_{n}=17$ for $n\ge 1.$

**7.** Find a formula ${a}_{n}$ for the $n\text{th}$ term of the arithmetic sequence whose first term is ${a}_{1}=-3$ such that ${a}_{n+1}-{a}_{n}=4$ for $n\ge 1.$

**Solution.** ${a}_{n}=4n-7$

**8.** Find a formula ${a}_{n}$ for the $n\text{th}$ term of the geometric sequence whose first term is ${a}_{1}=1$ such that $\frac{{a}_{n+1}}{{a}_{n}}=10$ for $n\ge 1.$

**9.** Find a formula ${a}_{n}$ for the $n\text{th}$ term of the geometric sequence whose first term is ${a}_{1}=3$ such that $\frac{{a}_{n+1}}{{a}_{n}}=1\text{/}10$ for $n\ge 1.$

**Solution.** ${a}_{n}={3.10}^{1-n}={30.10}^{-n}$

**10.** Find an explicit formula for the $n\text{th}$ term of the sequence whose first several terms are $\{0,3,8,15,24,35,48,63,80,99\text{,}\dots \}.$ (*Hint:* First add one to each term.)

**11.** Find an explicit formula for the $n\text{th}$ term of the sequence satisfying ${a}_{1}=0$ and ${a}_{n}=2{a}_{n-1}+1$ for $n\ge 2.$

**Solution.** ${a}_{n}={2}^{n-1}-1$

Find a formula for the general term ${a}_{n}$ of each of the following sequences.

**12.** $\{1,0,-1,0,1,0,-1,0\text{,}\dots \}$ (*Hint:* Find where $\sin  \;x$ takes these values)

**13.** $\{1,-1\text{/}3,1\text{/}5,-1\text{/}7\text{,}\dots \}$

**Solution.** ${a}_{n}=\frac{{(-1)}^{n-1}}{2n-1}$

Find a function $f(n)$ that identifies the $n\text{th}$ term ${a}_{n}$ of the following recursively defined sequences, as ${a}_{n}=f(n).$

**14.** ${a}_{1}=1$ and ${a}_{n+1}=-{a}_{n}$ for $n\ge 1$

**15.** ${a}_{1}=2$ and ${a}_{n+1}=2{a}_{n}$ for $n\ge 1$

**Solution.** $f(n)={2}^{n}$

**16.** ${a}_{1}=1$ and ${a}_{n+1}=(n+1){a}_{n}$ for $n\ge 1$

**17.** ${a}_{1}=2$ and ${a}_{n+1}=(n+1){a}_{n}\text{/}2$ for $n\ge 1$

**Solution.** $f(n)=n\text{!}\text{/}{2}^{n-2}$

**18.** ${a}_{1}=1$ and ${a}_{n+1}={a}_{n}\text{/}{2}^{n}$ for $n\ge 1$

Plot the first $N$ terms of each sequence. State whether the graphical evidence suggests that the sequence converges or diverges.

**19.** **[T]** ${a}_{1}=1,$ ${a}_{2}=2,$ and for $n\ge 2,$ ${a}_{n}=\frac{1}{2}({a}_{n-1}+{a}_{n-2});$ $N=30$

**Solution.** Terms oscillate above and below $5\text{/}3$ and appear to converge to $5\text{/}3.$

![This is a graph of an oscillating sequence. Terms oscillate above and below 5/3 and seem to converge to 5/3.](images/CNX_Calc_Figure_09_01_203.jpg)

**20.** **[T]** ${a}_{1}=1,$ ${a}_{2}=2,$ ${a}_{3}=3$ and for $n\ge 4,$ ${a}_{n}=\frac{1}{3}({a}_{n-1}+{a}_{n-2}+{a}_{n-3}),$ $N=30$

**21.** **[T]** ${a}_{1}=1,$ ${a}_{2}=2,$ and for $n\ge 3,$ ${a}_{n}=\sqrt{{a}_{n-1}{a}_{n-2}};$ $N=30$

**Solution.** Terms oscillate above and below $y\approx 1.57...$ and appear to converge to a limit.

![This is a graph of the oscillating sequence. Terms oscillate above and below y = 1.57 and seem to converse to 1.57.](images/CNX_Calc_Figure_09_01_205.jpg)

**22.** **[T]** ${a}_{1}=1,$ ${a}_{2}=2,$ ${a}_{3}=3,$ and for $n\ge 4,$ ${a}_{n}=\sqrt{{a}_{n-1}{a}_{n-2}{a}_{n-3}};$ $N=30$

Suppose that $\lim_{n\to \infty }{a}_{n}=1,$ $\lim_{n\to \infty }{b}_{n}=-1,$ and $0<-{b}_{n}<{a}_{n}$ for all $n.$ Evaluate each of the following limits, or state that the limit does not exist, or state that there is not enough information to determine whether the limit exists.

**23.** $\lim_{n\to \infty }(3{a}_{n}-4{b}_{n})$

**Solution.** $7$

**24.** $\lim_{n\to \infty }(\frac{1}{2}{b}_{n}-\frac{1}{2}{a}_{n})$

**25.** $\lim_{n\to \infty }\frac{{a}_{n}+{b}_{n}}{{a}_{n}-{b}_{n}}$

**Solution.** $0$

**26.** $\lim_{n\to \infty }\frac{{a}_{n}-{b}_{n}}{{a}_{n}+{b}_{n}}$

Find the limit of each of the following sequences, using L’Hôpital’s rule when appropriate.

**27.** $\frac{{n}^{2}}{{2}^{n}}$

**Solution.** $0$

**28.** $\frac{{(n-1)}^{2}}{{(n+1)}^{2}}$

**29.** $\frac{\sqrt{n}}{\sqrt{n+1}}$

**Solution.** $1$

**30.** ${n}^{1\text{/}n}$ (*Hint:* ${n}^{1\text{/}n}={e}^{\frac{1}{n}\;\ln  \;n})$

For each of the following sequences, whose $n\text{th}$ terms are indicated, state whether the sequence is bounded and whether it is eventually monotone, increasing, or decreasing.

**31.** $n\text{/}{2}^{n},$ $n\ge 2$

**Solution.** bounded, decreasing for $n\ge 2$

**32.** $\ln  (1+\frac{1}{n})$

**33.** $\sin  \;n$

**Solution.** bounded, not monotone

**34.** $\cos  ({n}^{2})$

**35.** ${n}^{1\text{/}n},$ $n\ge 3$

**Solution.** bounded, decreasing

**36.** ${n}^{-1\text{/}n},$ $n\ge 3$

**37.** $\tan  \;n$

**Solution.** not monotone, not bounded

**38.** Determine whether the sequence defined as follows has a limit. If it does, find the limit.

${a}_{1}=\sqrt{2},$ ${a}_{2}=\sqrt{2\sqrt{2}},$ ${a}_{3}=\sqrt{2\sqrt{2\sqrt{2}}}$ etc.

**39.** Determine whether the sequence defined as follows has a limit. If it does, find the limit.

${a}_{1}=3,$ ${a}_{n}=\sqrt{2{a}_{n-1}},$ $n=2,3\text{,}\dots .$

**Solution.** ${a}_{n}$ is decreasing and bounded below by $2.$ The limit $a$ must satisfy $a=\sqrt{2a}$ so $a=2,$ independent of the initial value.

Use the Squeeze Theorem to find the limit of each of the following sequences.

**40.** $n\;\sin  (1\text{/}n)$

**41.** $\frac{\cos  (1\text{/}n)-1}{1\text{/}n}$

**Solution.** $0$

**42.** ${a}_{n}=\frac{n\text{!}}{{n}^{n}}$

**43.** ${a}_{n}=\sin  \;n\;\sin  (1\text{/}n)$

**Solution.** $0:|\sin  \;x|\le |x|$ and $|\sin  \;x|\le 1$ so $-\frac{1}{n}\le {a}_{n}\le \frac{1}{n}).$

For the following sequences, plot the first $25$ terms of the sequence and state whether the graphical evidence suggests that the sequence converges or diverges.

**44.** **[T]** ${a}_{n}=\sin  \;n$

**45.** **[T]** ${a}_{n}=\cos  \;n$

**Solution.** Graph oscillates and suggests no limit.

![This is a graph that oscillates between 1 and -1 from 0 to 25 on the x axis. There appears to be no limit.](images/CNX_Calc_Figure_09_01_202.jpg)

Determine the limit of the sequence or show that the sequence diverges. If it converges, find its limit.

**46.** ${a}_{n}={\tan  }^{-1}({n}^{2})$

**47.** ${a}_{n}={(2n)}^{1\text{/}n}-{n}^{1\text{/}n}$

**Solution.** ${n}^{1\text{/}n}\to 1$ and ${2}^{1\text{/}n}\to 1,$ so ${a}_{n}\to 0$

**48.** ${a}_{n}=\frac{\ln  ({n}^{2})}{\ln  (2n)}$

**49.** ${a}_{n}={(1-\frac{2}{n})}^{n}$

**Solution.** Since ${(1+1\text{/}n)}^{n}\to e,$ one has ${(1-2\text{/}n)}^{n}\approx {(1+k)}^{-2k}\to {e}^{-2}$ as $k\to \infty .$

**50.** ${a}_{n}=\ln  (\frac{n+2}{{n}^{2}-3})$

**51.** ${a}_{n}=\frac{{2}^{n}+{3}^{n}}{{4}^{n}}$

**Solution.** ${2}^{n}+{3}^{n}\le 2\cdot  {3}^{n}$ and ${3}^{n}\text{/}{4}^{n}\to 0$ as $n\to \infty ,$ so ${a}_{n}\to 0$ as $n\to \infty .$

**52.** ${a}_{n}=\frac{{(1000)}^{n}}{n\text{!}}$

**53.** ${a}_{n}=\frac{{(n\text{!})}^{2}}{(2n)\text{!}}$

**Solution.** $\frac{{a}_{n+1}}{{a}_{n}}=n\text{!}\text{/}(n+1)(n+2)\cdots \;(2n)$ $=\frac{1\cdot  2\cdot  3\cdots n}{(n+1)(n+2)\cdots \;(2n)}<1\text{/}{2}^{n}.$ In particular, ${a}_{n+1}\text{/}{a}_{n}\le 1\text{/}2,$ so ${a}_{n}\to 0$ as $n\to \infty .$

Newton’s method seeks to approximate a solution $f(x)=0$ that starts with an initial approximation ${x}_{0}$ and successively defines a sequence ${x}_{n+1}={x}_{n}-\frac{f({x}_{n})}{{f}^{\prime }({x}_{n})}.$ For the given choice of $f$ and ${x}_{0},$ write out the formula for ${x}_{n+1}.$ If the sequence appears to converge, give an exact formula for the solution $x,$ then identify the limit $x$ accurate to four decimal places and the smallest $n$ such that ${x}_{n}$ agrees with $x$ up to four decimal places.

**54.** **[T]** $f(x)={x}^{2}-2,$ ${x}_{0}=1$

**55.** **[T]** $f(x)={(x-1)}^{2}-2,$ ${x}_{0}=2$

**Solution.** ${x}_{n+1}={x}_{n}-({({x}_{n}-1)}^{2}-2)\text{/}2({x}_{n}-1);$ $x=1+\sqrt{2},$ $x\approx 2.4142,$ $n=5$

**56.** **[T]** $f(x)={e}^{x}-2,$ ${x}_{0}=1$

**57.** **[T]** $f(x)=\ln  \;x-1,$ ${x}_{0}=2$

**Solution.** ${x}_{n+1}={x}_{n}-{x}_{n}(\ln  ({x}_{n})-1);$ $x=e,$ $x\approx 2.7183,$ $n=5$

**58.** **[T]** Suppose you start with one liter of vinegar and repeatedly remove $0.1\;\text{L,}$ replace with water, mix, and repeat.

1. Find a formula for the concentration after $n$ steps.
2. After how many steps does the mixture contain less than $10\%$ vinegar?

**59.** **[T]** A lake initially contains $2000$ fish. Suppose that in the absence of predators or other causes of removal, the fish population increases by $6\%$ each month. However, factoring in all causes, $150$ fish are lost each month.

1. Explain why the fish population after $n$ months is modeled by ${P}_{n}=1.06{P}_{n-1}-150$ with ${P}_{0}=2000.$
2. How many fish will be in the pond after one year?

**Solution.** a. Without losses, the population would obey ${P}_{n}=1.06{P}_{n-1}.$ The subtraction of $150$ accounts for fish losses. b. After $12$ months, we have ${P}_{12}\approx 1494.$

**60.** **[T]** A bank account earns $5\%$ interest compounded monthly. Suppose that `$`$1000$ is initially deposited into the account, but that `$`$10$ is withdrawn each month.

1. Show that the amount in the account after $n$ months is ${A}_{n}=(1+.05\text{/}12){A}_{n-1}-10;$ ${A}_{0}=1000.$
2. How much money will be in the account after $1$ year?
3. Is the amount increasing or decreasing?
4. Suppose that instead of `$`$10,$ a fixed amount $d$ dollars is withdrawn each month. Find a value of $d$ such that the amount in the account after each month remains `$`$1000.$
5. What happens if $d$ is greater than this amount?

**61.** **[T]** A student takes out a college loan of `$`$10,000$ at an annual percentage rate of $6\% ,$ compounded monthly.

1. If the student makes payments of `$`$100$ per month, how much does the student owe after $12$ months?
2. After how many months will the loan be paid off?

**Solution.** a. The student owes `$`$9383$ after $12$ months. b. The loan will be paid in full after $139$ months or eleven and a half years.

**62.** **[T]** Consider a series combining geometric growth and arithmetic decrease. Let ${a}_{1}=1.$ Fix $a>1$ and $0<b<a.$ Set ${a}_{n+1}=a.{a}_{n}-b.$ Find a formula for ${a}_{n+1}$ in terms of ${a}^{n},$ $a,$ and $b$ and a relationship between $a$ and $b$ such that ${a}_{n}$ converges.

**63.** **[T]** The binary representation $x=0.{b}_{1}{b}_{2}{b}_{3}...$ of a number $x$ between $0$ and $1$ can be defined as follows. Let ${b}_{1}=0$ if $x<1\text{/}2$ and ${b}_{1}=1$ if $1\text{/}2\le x<1.$ Let ${x}_{1}=2x-{b}_{1}.$ Let ${b}_{2}=0$ if ${x}_{1}<1\text{/}2$ and ${b}_{2}=1$ if $1\text{/}2\le x<1.$ Let ${x}_{2}=2{x}_{1}-{b}_{2}$ and in general, ${x}_{n}=2{x}_{n-1}-{b}_{n}$ and ${b}_{n-1}=0$ if ${x}_{n}<1\text{/}2$ and ${b}_{n-1}=1$ if $1\text{/}2\le {x}_{n}<1.$ Find the binary expansion of $1\text{/}3.$

**Solution.** ${b}_{1}=0,$ ${x}_{1}=2\text{/}3,$ ${b}_{2}=1,$ ${x}_{2}=4\text{/}3-1=1\text{/}3,$ so the pattern repeats, and $1\text{/}3=0.010101\dots .$

**64.** **[T]** To find an approximation for $pi,$ set ${a}_{0}=\sqrt{2+1},$ ${a}_{1}=\sqrt{2+{a}_{0}},$ and, in general, ${a}_{n+1}=\sqrt{2+{a}_{n}}.$ Finally, set ${p}_{n}={3.2}^{n+1}\sqrt{2-{a}_{n}}.$ Find the first ten terms of ${p}_{n}$ and compare the values to $pi.$

For the following two exercises, assume that you have access to a computer program or Internet source that can generate a list of zeros and ones of any desired length. Pseudorandom number generators (PRNGs) play an important role in simulating random noise in physical systems by creating sequences of zeros and ones that appear like the result of flipping a coin repeatedly. One of the simplest types of PRNGs recursively defines a random-looking sequence of $N$ integers ${a}_{1},{a}_{2}\text{,}\dots ,{a}_{N}$ by fixing two special integers $K$ and $M$ and letting ${a}_{n+1}$ be the remainder after dividing $K.{a}_{n}$ into $M,$ then creates a bit sequence of zeros and ones whose $n\text{th}$ term ${b}_{n}$ is equal to one if ${a}_{n}$ is odd and equal to zero if ${a}_{n}$ is even. If the bits ${b}_{n}$ are pseudorandom, then the behavior of their average $({b}_{1}+{b}_{2}+\cdots +{b}_{N})\text{/}N$ should be similar to behavior of averages of truly randomly generated bits.

**65.** **[T]** Starting with $K=16,807$ and $M=2,147,483,647,$ using ten different starting values of ${a}_{1},$ compute sequences of bits ${b}_{n}$ up to $n=1000,$ and compare their averages to ten such sequences generated by a random bit generator.

**Solution.** For the starting values ${a}_{1}=1,$ ${a}_{2}=2\text{,}\dots ,$ ${a}_{1}=10,$ the corresponding bit averages calculated by the method indicated are $0.5220,$ $0.5000,$ $0.4960,$ $0.4870,$ $0.4860,$ $0.4680,$ $0.5130,$ $0.5210,$ $0.5040,$ and $0.4840.$ Here is an example of ten corresponding averages of strings of $1000$ bits generated by a random number generator: $0.4880,$ $0.4870,$ $0.5150,$ $0.5490,$ $0.5130,$ $0.5180,$ $0.4860,$ $0.5030,$ $0.5050,$ $0.4980.$ There is no real pattern in either type of average. The random-number-generated averages range between $0.4860$ and $0.5490,$ a range of $0.0630,$ whereas the calculated PRNG bit averages range between $0.4680$ and $0.5220,$ a range of $0.0540.$

**66.** **[T]** Find the first $1000$ digits of $pi$ using either a computer program or Internet resource. Create a bit sequence ${b}_{n}$ by letting ${b}_{n}=1$ if the $n\text{th}$ digit of $pi$ is odd and ${b}_{n}=0$ if the $n\text{th}$ digit of $pi$ is even. Compute the average value of ${b}_{n}$ and the average value of ${d}_{n}=|{b}_{n+1}-{b}_{n}|,$ $n=1\text{,...},999.$ Does the sequence ${b}_{n}$ appear random? Do the differences between successive elements of ${b}_{n}$ appear random?

### Key Terms

- **arithmetic sequence** — a sequence in which the difference between every pair of consecutive terms is the same is called an arithmetic sequence
- **bounded above** — a sequence $\{{a}_{n}\}$ is bounded above if there exists a constant $M$ such that ${a}_{n}\le M$ for all positive integers $n$
- **bounded below** — a sequence $\{{a}_{n}\}$ is bounded below if there exists a constant $M$ such that $M\le {a}_{n}$ for all positive integers $n$
- **bounded sequence** — a sequence $\{{a}_{n}\}$ is bounded if there exists a constant $M$ such that $|{a}_{n}|\le M$ for all positive integers $n$
- **convergent sequence** — a convergent sequence is a sequence $\{{a}_{n}\}$ for which there exists a real number $L$ such that ${a}_{n}$ is arbitrarily close to $L$ as long as $n$ is sufficiently large
- **divergent sequence** — a sequence that is not convergent is divergent
- **explicit formula** — a sequence may be defined by an explicit formula such that ${a}_{n}=f(n)$
- **geometric sequence** — a sequence $\{{a}_{n}\}$ in which the ratio ${a}_{n+1}\text{/}{a}_{n}$ is the same for all positive integers $n$ is called a geometric sequence
- **index variable** — the subscript used to define the terms in a sequence is called the index
- **limit of a sequence** — the real number $L$ to which a sequence converges is called the limit of the sequence
- **monotone sequence** — an increasing or decreasing sequence
- **recurrence relation** — a recurrence relation is a relationship in which a term ${a}_{n}$ in a sequence is defined in terms of earlier terms in the sequence
- **sequence** — an ordered list of numbers of the form ${a}_{1},{a}_{2},{a}_{3}\text{,}\dots$ is a sequence
- **term** — the number ${a}_{n}$ in the sequence $\{{a}_{n}\}$ is called the $n\text{th}$ term of the sequence
- **unbounded sequence** — a sequence that is not bounded is called unbounded


## 5.2. Infinite Series


**Learning Objectives.**

- Explain the meaning of the sum of an infinite series.
- Calculate the sum of a geometric series.
- Evaluate a telescoping series.

We have seen that a sequence is an ordered set of terms. If you add these terms together, you get a series. In this section we define an infinite series and show how series are related to sequences. We also define what it means for a series to converge or diverge. We introduce one of the most important types of series: the geometric series. We will use geometric series in the next chapter to write certain functions as polynomials with an infinite number of terms. This process is important because it allows us to evaluate, differentiate, and integrate complicated functions by using polynomials that are easier to handle. We also discuss the harmonic series, arguably the most interesting divergent series because it just fails to converge.

### Sums and Series

An infinite series is a sum of infinitely many terms and is written in the form

$$\sum_{n=1}^{\infty }{a}_{n}={a}_{1}+{a}_{2}+{a}_{3}+\cdots .$$

But what does this mean? We cannot add an infinite number of terms in the same way we can add a finite number of terms. Instead, the value of an infinite series is defined in terms of the *limit* of partial sums. A partial sum of an infinite series is a finite sum of the form

$$\sum_{n=1}^{k}{a}_{n}={a}_{1}+{a}_{2}+{a}_{3}+\cdots +{a}_{k}.$$

To see how we use partial sums to evaluate infinite series, consider the following example. Suppose oil is seeping into a lake such that $1000$ gallons enters the lake the first week. During the second week, an additional $500$ gallons of oil enters the lake. The third week, $250$ more gallons enters the lake. Assume this pattern continues such that each week half as much oil enters the lake as did the previous week. If this continues forever, what can we say about the amount of oil in the lake? Will the amount of oil continue to get arbitrarily large, or is it possible that it approaches some finite amount? To answer this question, we look at the amount of oil in the lake after $k$ weeks. Letting ${S}_{k}$ denote the amount of oil in the lake (measured in thousands of gallons) after $k$ weeks, we see that

$$\begin{matrix}{S}_{1}=1\\{S}_{2}=1+0.5=1+\frac{1}{2}\\{S}_{3}=1+0.5+0.25=1+\frac{1}{2}+\frac{1}{4}\\{S}_{4}=1+0.5+0.25+0.125=1+\frac{1}{2}+\frac{1}{4}+\frac{1}{8}\\{S}_{5}=1+0.5+0.25+0.125+0.0625=1+\frac{1}{2}+\frac{1}{4}+\frac{1}{8}+\frac{1}{16}.\end{matrix}$$

Looking at this pattern, we see that the amount of oil in the lake (in thousands of gallons) after $k$ weeks is

$${S}_{k}=1+\frac{1}{2}+\frac{1}{4}+\frac{1}{8}+\frac{1}{16}+\cdots +\frac{1}{{2}^{k-1}}=\sum_{n=1}^{k}{(\frac{1}{2})}^{n-1}.$$

We are interested in what happens as $k\to \infty .$ Symbolically, the amount of oil in the lake as $k\to \infty$ is given by the infinite series

$$\sum_{n=1}^{\infty }{(\frac{1}{2})}^{n-1}=1+\frac{1}{2}+\frac{1}{4}+\frac{1}{8}+\frac{1}{16}+\cdots .$$

At the same time, as $k\to \infty ,$ the amount of oil in the lake can be calculated by evaluating $\lim_{k\to \infty }{S}_{k}.$ Therefore, the behavior of the infinite series can be determined by looking at the behavior of the sequence of partial sums $\{{S}_{k}\}.$ If the sequence of partial sums $\{{S}_{k}\}$ converges, we say that the infinite series converges, and its sum is given by $\lim_{k\to \infty }{S}_{k}.$ If the sequence $\{{S}_{k}\}$ diverges, we say the infinite series diverges. We now turn our attention to determining the limit of this sequence $\{{S}_{k}\}.$

First, simplifying some of these partial sums, we see that

$$\begin{matrix}{S}_{1}=1\\{S}_{2}=1+\frac{1}{2}=\frac{3}{2}\\{S}_{3}=1+\frac{1}{2}+\frac{1}{4}=\frac{7}{4}\\{S}_{4}=1+\frac{1}{2}+\frac{1}{4}+\frac{1}{8}=\frac{15}{8}\\{S}_{5}=1+\frac{1}{2}+\frac{1}{4}+\frac{1}{8}+\frac{1}{16}=\frac{31}{16}.\end{matrix}$$

Plotting some of these values in Figure 5.9, it appears that the sequence $\{{S}_{k}\}$ could be approaching 2.

![The graph shows the sequence of partial sums $\{{S}_{k}\}.$ It appears that the sequence is approaching the value $2.$](images/CNX_Calc_Figure_09_02_001.jpg)

Let’s look for more convincing evidence. In the following table, we list the values of ${S}_{k}$ for several values of $k.$

|  |  |  |  |  |
|---|---|---|---|---|
| $k$ | $5$ | $10$ | $15$ | $20$ |
| ${S}_{k}$ | $1.9375$ | $1.998$ | $1.999939$ | $1.999998$ |

These data supply more evidence suggesting that the sequence $\{{S}_{k}\}$ converges to $2.$ Later we will provide an analytic argument that can be used to prove that $\lim_{k\to \infty }{S}_{k}=2.$ For now, we rely on the numerical and graphical data to convince ourselves that the sequence of partial sums does actually converge to $2.$ Since this sequence of partial sums converges to $2,$ we say the infinite series converges to $2$ and write

$$\sum_{n=1}^{\infty }{(\frac{1}{2})}^{n-1}=2.$$

Returning to the question about the oil in the lake, since this infinite series converges to $2,$ we conclude that the amount of oil in the lake will get arbitrarily close to $2000$ gallons as the amount of time gets sufficiently large.

This series is an example of a geometric series. We discuss geometric series in more detail later in this section. First, we summarize what it means for an infinite series to converge.

> **Definition.** An *infinite series* is an expression of the form
> $$\sum_{n=1}^{\infty }{a}_{n}={a}_{1}+{a}_{2}+{a}_{3}+\cdots .$$
> For each positive integer $k,$ the sum
> $${S}_{k}=\sum_{n=1}^{k}{a}_{n}={a}_{1}+{a}_{2}+{a}_{3}+\cdots +{a}_{k}$$
> is called the $k\text{th}$ *partial sum* of the infinite series. The partial sums form a sequence $\{{S}_{k}\}.$ If the sequence of partial sums converges to a real number $S,$ the infinite series converges. If we can describe the *convergence of a series* to $S,$ we call $S$ the sum of the series, and we write
> $$\sum_{n=1}^{\infty }{a}_{n}=S.$$
> If the sequence of partial sums diverges, we have the *divergence of a series*.

Note that the index for a series need not begin with $n=1$ but can begin with any value. For example, the series

$${\sum_{n=1}^{\infty }(\frac{1}{2})}^{n-1}$$

can also be written as

$${\sum_{n=0}^{\infty }(\frac{1}{2})}^{n}\;\text{or}\;{\sum_{n=5}^{\infty }(\frac{1}{2})}^{n-5}.$$

Often it is convenient for the index to begin at $1,$ so if for some reason it begins at a different value, we can reindex by making a change of variables. For example, consider the series

$$\sum_{n=2}^{\infty }\frac{1}{{n}^{2}}.$$

By introducing the variable $m=n-1,$ so that $n=m+1,$ we can rewrite the series as

$$\sum_{m=1}^{\infty }\frac{1}{{(m+1)}^{2}}.$$

**Example 5.7.** *Evaluating Limits of Sequences of Partial Sums.* For each of the following series, use the sequence of partial sums to determine whether the series converges or diverges.

1. $\sum_{n=1}^{\infty }\frac{n}{n+1}$
2. $\sum_{n=1}^{\infty }{(-1)}^{n}$
3. $\sum_{n=1}^{\infty }\frac{1}{n(n+1)}$

**Solution.** 1. The sequence of partial sums $\{{S}_{k}\}$ satisfies
  $$\begin{matrix}{S}_{1}=\frac{1}{2}\\{S}_{2}=\frac{1}{2}+\frac{2}{3}\\{S}_{3}=\frac{1}{2}+\frac{2}{3}+\frac{3}{4}\\{S}_{4}=\frac{1}{2}+\frac{2}{3}+\frac{3}{4}+\frac{4}{5}.\end{matrix}$$
  Notice that each term added is greater than $1\text{/}2.$ As a result, we see that
  $$\begin{matrix}{S}_{1}=\frac{1}{2}\\{S}_{2}=\frac{1}{2}+\frac{2}{3}>\frac{1}{2}+\frac{1}{2}=2(\frac{1}{2})\\{S}_{3}=\frac{1}{2}+\frac{2}{3}+\frac{3}{4}>\frac{1}{2}+\frac{1}{2}+\frac{1}{2}=3(\frac{1}{2})\\{S}_{4}=\frac{1}{2}+\frac{2}{3}+\frac{3}{4}+\frac{4}{5}>\frac{1}{2}+\frac{1}{2}+\frac{1}{2}+\frac{1}{2}=4(\frac{1}{2}).\end{matrix}$$
  From this pattern we can see that ${S}_{k}>k(\frac{1}{2})$ for every integer $k.$ Therefore, $\{{S}_{k}\}$ is unbounded and consequently, diverges. Therefore, the infinite series $\sum_{n=1}^{\infty }n\text{/}(n+1)$ diverges.
2. The sequence of partial sums $\{{S}_{k}\}$ satisfies
  $$\begin{matrix}{S}_{1}=-1\\{S}_{2}=-1+1=0\\{S}_{3}=-1+1-1=-1\\{S}_{4}=-1+1-1+1=0.\end{matrix}$$
  From this pattern we can see the sequence of partial sums is
  $$\{{S}_{k}\}=\{-1,0,-1,0\text{,}\dots \}.$$
  Since this sequence diverges, the infinite series $\sum_{n=1}^{\infty }{(-1)}^{n}$ diverges.
3. The sequence of partial sums $\{{S}_{k}\}$ satisfies
  $$\begin{matrix}{S}_{1}=\frac{1}{1\cdot  2}=\frac{1}{2}\\{S}_{2}=\frac{1}{1\cdot  2}+\frac{1}{2\cdot  3}=\frac{1}{2}+\frac{1}{6}=\frac{2}{3}\\{S}_{3}=\frac{1}{1\cdot  2}+\frac{1}{2\cdot  3}+\frac{1}{3\cdot  4}=\frac{1}{2}+\frac{1}{6}+\frac{1}{12}=\frac{3}{4}\\{S}_{4}=\frac{1}{1\cdot  2}+\frac{1}{2\cdot  3}+\frac{1}{3\cdot  4}+\frac{1}{4\cdot  5}=\frac{4}{5}\\{S}_{5}=\frac{1}{1\cdot  2}+\frac{1}{2\cdot  3}+\frac{1}{3\cdot  4}+\frac{1}{4\cdot  5}+\frac{1}{5\cdot  6}=\frac{5}{6}.\end{matrix}$$
  From this pattern, we can see that the $k\text{th}$ partial sum is given by the explicit formula
  $${S}_{k}=\frac{k}{k+1}.$$
  Since $k\text{/}(k+1)\to 1,$ we conclude that the sequence of partial sums converges, and therefore the infinite series converges to $1.$ We have
  $$\sum_{n=1}^{\infty }\frac{1}{n(n+1)}=1.$$

**Checkpoint 5.7.** Determine whether the series $\sum_{n=1}^{\infty }(n+1)\text{/}n$ converges or diverges.

**Solution.** The series diverges because the $k\text{th}$ partial sum ${S}_{k}>k.$

**Hint.** Look at the sequence of partial sums.

#### The Harmonic Series

A useful series to know about is the *harmonic series*. The harmonic series is defined as

$$\sum_{n=1}^{\infty }\frac{1}{n}=1+\frac{1}{2}+\frac{1}{3}+\frac{1}{4}+\cdots .$$

This series is interesting because it diverges, but it diverges very slowly. By this we mean that the terms in the sequence of partial sums $\{{S}_{k}\}$ approach infinity, but do so very slowly. We will show that the series diverges, but first we illustrate the slow growth of the terms in the sequence $\{{S}_{k}\}$ in the following table.

|  |  |  |  |  |  |  |
|---|---|---|---|---|---|---|
| $k$ | $10$ | $100$ | $1000$ | $10,000$ | $100,000$ | $1,000,000$ |
| ${S}_{k}$ | $2.92897$ | $5.18738$ | $7.48547$ | $9.78761$ | $12.09015$ | $14.39273$ |

Even after $1,000,000$ terms, the partial sum is still relatively small. From this table, it is not clear that this series actually diverges. However, we can show analytically that the sequence of partial sums diverges, and therefore the series diverges.

To show that the sequence of partial sums diverges, we show that the sequence of partial sums is unbounded. We begin by writing the first several partial sums:

$$\begin{matrix}{S}_{1}=1\\{S}_{2}=1+\frac{1}{2}\\{S}_{3}=1+\frac{1}{2}+\frac{1}{3}\\{S}_{4}=1+\frac{1}{2}+\frac{1}{3}+\frac{1}{4}.\end{matrix}$$

Notice that for the last two terms in ${S}_{4},$

$$\frac{1}{3}+\frac{1}{4}>\frac{1}{4}+\frac{1}{4}.$$

Therefore, we conclude that

$${S}_{4}>1+\frac{1}{2}+(\frac{1}{4}+\frac{1}{4})=1+\frac{1}{2}+\frac{1}{2}=1+2(\frac{1}{2}).$$

Using the same idea for ${S}_{8},$ we see that

$$\begin{matrix}{S}_{8} & =1+\frac{1}{2}+\frac{1}{3}+\frac{1}{4}+\frac{1}{5}+\frac{1}{6}+\frac{1}{7}+\frac{1}{8}>1+\frac{1}{2}+(\frac{1}{4}+\frac{1}{4})+(\frac{1}{8}+\frac{1}{8}+\frac{1}{8}+\frac{1}{8})\\ & =1+\frac{1}{2}+\frac{1}{2}+\frac{1}{2}=1+3(\frac{1}{2}).\end{matrix}$$

From this pattern, we see that ${S}_{1}=1,$ ${S}_{2}=1+1\text{/}2,$ ${S}_{4}>1+2(1\text{/}2),$ and ${S}_{8}>1+3(1\text{/}2).$ More generally, it can be shown that ${S}_{{2}^{j}}>1+j(1\text{/}2)$ for all $j>1.$ Since $1+j(1\text{/}2)\to \infty ,$ we conclude that the sequence $\{{S}_{k}\}$ is unbounded and therefore diverges. In the previous section, we stated that convergent sequences are bounded. Consequently, since $\{{S}_{k}\}$ is unbounded, it diverges. Thus, the harmonic series diverges.

#### Algebraic Properties of Convergent Series

Since the sum of a convergent infinite series is defined as a limit of a sequence, the algebraic properties for series listed below follow directly from the algebraic properties for sequences.

> **Algebraic Properties of Convergent Series.** Let $\sum_{n=1}^{\infty }{a}_{n}$ and $\sum_{n=1}^{\infty }{b}_{n}$ be convergent series. Then the following algebraic properties hold.
> 1. The series $\sum_{n=1}^{\infty }({a}_{n}+{b}_{n})$ converges and $\sum_{n=1}^{\infty }({a}_{n}+{b}_{n})=\sum_{n=1}^{\infty }{a}_{n}+\sum_{n=1}^{\infty }{b}_{n}.$ (Sum Rule)
> 2. The series $\sum_{n=1}^{\infty }({a}_{n}-{b}_{n})$ converges and $\sum_{n=1}^{\infty }({a}_{n}-{b}_{n})=\sum_{n=1}^{\infty }{a}_{n}-\sum_{n=1}^{\infty }{b}_{n}.$ (Difference Rule)
> 3. For any real number $c,$ the series $\sum_{n=1}^{\infty }c{a}_{n}$ converges and $\sum_{n=1}^{\infty }c{a}_{n}=c\sum_{n=1}^{\infty }{a}_{n}.$ (Constant Multiple Rule)

**Example 5.8.** *Using Algebraic Properties of Convergent Series.* Evaluate

$$\sum_{n=1}^{\infty }[\frac{3}{n(n+1)}+{(\frac{1}{2})}^{n-2}].$$

**Solution.** We showed earlier that

$$\sum_{n=1}^{\infty }\frac{1}{n(n+1)}=1$$

and

$$\sum_{n=1}^{\infty }{(\frac{1}{2})}^{n-1}=2.$$

Since both of those series converge, we can apply the properties of Section 5.2 to evaluate

$$\sum_{n=1}^{\infty }[\frac{3}{n(n+1)}+{(\frac{1}{2})}^{n-2}].$$

Using the sum rule, write

$$\sum_{n=1}^{\infty }[\frac{3}{n(n+1)}+{(\frac{1}{2})}^{n-2}]=\sum_{n=1}^{\infty }\frac{3}{n(n+1)}\overset{\infty }{\underset{n=1}{+\sum }}{(\frac{1}{2})}^{n-2}.$$

Then, using the constant multiple rule and the sums above, we can conclude that

$$\begin{matrix}\sum_{n=1}^{\infty }\frac{3}{n(n+1)}+\sum_{n=1}^{\infty }{(\frac{1}{2})}^{n-2} & =3\sum_{n=1}^{\infty }\frac{1}{n(n+1)}+{(\frac{1}{2})}^{-1}\sum_{n=1}^{\infty }{(\frac{1}{2})}^{n-1}\\ & =3(1)+{(\frac{1}{2})}^{-1}(2)=3+2(2)=7.\end{matrix}$$

**Checkpoint 5.8.** Evaluate $\sum_{n=1}^{\infty }\frac{5}{{2}^{n-1}}.$

**Solution.** $10.$

**Hint.** Rewrite as $\sum_{n=1}^{\infty }5{(\frac{1}{2})}^{n-1}.$

#### Geometric Series

A *geometric series* is any series that we can write in the form

$$a+ar+a{r}^{2}+a{r}^{3}+\cdots =\sum_{n=1}^{\infty }a{r}^{n-1}.$$

Because the ratio of each term in this series to the previous term is *r*, the number *r* is called the ratio. We refer to *a* as the initial term because it is the first term in the series. For example, the series

$$\sum_{n=1}^{\infty }{(\frac{1}{2})}^{n-1}=1+\frac{1}{2}+\frac{1}{4}+\frac{1}{8}+\cdots$$

is a geometric series with initial term $a=1$ and ratio $r=1\text{/}2.$

In general, when does a geometric series converge? Consider the geometric series

$$\sum_{n=1}^{\infty }a{r}^{n-1}$$

when $a>0.$ Its sequence of partial sums $\{{S}_{k}\}$ is given by

$${S}_{k}=\sum_{n=1}^{k}a{r}^{n-1}=a+ar+a{r}^{2}+\cdots +a{r}^{k-1}.$$

Consider the case when $r=1.$ In that case,

$${S}_{k}=a+a(1)+a{(1)}^{2}+\cdots +a{(1)}^{k-1}=ak.$$

Since $a>0,$ we know $ak\to \infty$ as $k\to \infty .$ Therefore, the sequence of partial sums is unbounded and thus diverges. Consequently, the infinite series diverges for $r=1.$ For $r\ne 1,$ to find the limit of $\{{S}_{k}\},$ multiply Section 5.2 by $1-r.$ Doing so, we see that

$$\begin{matrix}(1-r){S}_{k} & =a(1-r)(1+r+{r}^{2}+{r}^{3}+\cdots +{r}^{k-1})\\ & =a[(1+r+{r}^{2}+{r}^{3}+\cdots +{r}^{k-1})-(r+{r}^{2}+{r}^{3}+\cdots +{r}^{k})]\\ & =a(1-{r}^{k}).\end{matrix}$$

All the other terms cancel out.

Therefore,

$${S}_{k}=\frac{a(1-{r}^{k})}{1-r}\;\text{for}\;r\ne 1.$$

From our discussion in the previous section, we know that the geometric sequence ${r}^{k}\to 0$ if $|r|<1$ and that ${r}^{k}$ diverges if $|r|>1$ or $r=\pm 1.$ Therefore, for $|r|<1,$ ${S}_{k}\to a\text{/}(1-r)$ and we have

$$\sum_{n=1}^{\infty }a{r}^{n-1}=\frac{a}{1-r}\;\text{if}\;|r|<1.$$

If $|r|\ge 1,$ ${S}_{k}$ diverges, and therefore

$$\sum_{n=1}^{\infty }a{r}^{n-1}\text{diverges if}\;|r|\ge 1.$$

> **Definition.** A geometric series is a series of the form
> $$\sum_{n=1}^{\infty }a{r}^{n-1}=a+ar+a{r}^{2}+a{r}^{3}+\cdots .$$
> If $|r|<1,$ the series converges, and
> $$\sum_{n=1}^{\infty }a{r}^{n-1}=\frac{a}{1-r}\;\text{for}\;|r|<1.$$
> If $|r|\ge 1,$ the series diverges.

Geometric series sometimes appear in slightly different forms. For example, sometimes the index begins at a value other than $n=1$ or the exponent involves a linear expression for $n$ other than $n-1.$ As long as we can rewrite the series in the form given by Section 5.2, it is a geometric series. For example, consider the series

$$\sum_{n=0}^{\infty }{(\frac{2}{3})}^{n+2}.$$

To see that this is a geometric series, we write out the first several terms:

$$\begin{matrix}\sum_{n=0}^{\infty }{(\frac{2}{3})}^{n+2} & ={(\frac{2}{3})}^{2}+{(\frac{2}{3})}^{3}+{(\frac{2}{3})}^{4}+\cdots \\ & =\frac{4}{9}+\frac{4}{9}\cdot  (\frac{2}{3})+\frac{4}{9}\cdot  {(\frac{2}{3})}^{2}+\cdots .\end{matrix}$$

We see that the initial term is $a=4\text{/}9$ and the ratio is $r=2\text{/}3.$ Therefore, the series can be written as

$$\sum_{n=1}^{\infty }\frac{4}{9}\cdot  {(\frac{2}{3})}^{n-1}.$$

Since $r=2\text{/}3<1,$ this series converges, and its sum is given by

$$\sum_{n=1}^{\infty }\frac{4}{9}\cdot  {(\frac{2}{3})}^{n-1}=\frac{4\text{/}9}{1-2\text{/}3}=\frac{4}{3}.$$

**Example 5.9.** *Determining Convergence or Divergence of a Geometric Series.* Determine whether each of the following geometric series converges or diverges, and if it converges, find its sum.

1. $\sum_{n=1}^{\infty }\frac{{(-3)}^{n+1}}{{4}^{n-1}}$
2. $\sum_{n=1}^{\infty }{e}^{2n}$

**Solution.** 1. Writing out the first several terms in the series, we have
  $$\begin{matrix}\sum_{n=1}^{\infty }\frac{{(-3)}^{n+1}}{{4}^{n-1}} & =\frac{{(-3)}^{2}}{{4}^{0}}+\frac{{(-3)}^{3}}{4}+\frac{{(-3)}^{4}}{{4}^{2}}+\cdots \\ & ={(-3)}^{2}+{(-3)}^{2}\cdot  (\frac{-3}{4})+{(-3)}^{2}\cdot  {(\frac{-3}{4})}^{2}+\cdots \\ & =9+9\cdot  (\frac{-3}{4})+9\cdot  {(\frac{-3}{4})}^{2}+\cdots .\end{matrix}$$
  The initial term $a=9$ and the ratio $r=-3\text{/}4.$ Since $|r|=3\text{/}4<1,$ the series converges to
  $$\frac{9}{1-(-3\text{/}4)}=\frac{9}{7\text{/}4}=\frac{36}{7}.$$
2. Writing this series as
  $${e}^{2}\sum_{n=1}^{\infty }{({e}^{2})}^{n-1}$$
  we can see that this is a geometric series where $r={e}^{2}>1.$ Therefore, the series diverges.

**Checkpoint 5.9.** Determine whether the series $\sum_{n=1}^{\infty }{(\frac{-2}{5})}^{n-1}$ converges or diverges. If it converges, find its sum.

**Solution.** $5\text{/}7$

**Hint.** $r=-2\text{/}5$

We now turn our attention to a nice application of geometric series. We show how they can be used to write repeating decimals as fractions of integers.

**Example 5.10.** *Writing Repeating Decimals as Fractions of Integers.* Use a geometric series to write $3.\overset{-}{26}$ as a fraction of integers.

**Solution.** Since $3.\overset{-}{26}=3.262626\dots ,$ first we write

$$\begin{matrix}3.262626\dots  & =3+\frac{26}{100}+\frac{26}{10,000}+\frac{26}{1,000,000}+\cdots \\ & =3+\frac{26}{{10}^{2}}+\frac{26}{{10}^{4}}+\frac{26}{{10}^{6}}+\cdots .\end{matrix}$$

Ignoring the term 3, the rest of this expression is a geometric series with initial term $a=26\text{/}{10}^{2}$ and ratio $r=1\text{/}{10}^{2}.$ Therefore, the sum of this series is

$$\frac{26\text{/}{10}^{2}}{1-(1\text{/}{10}^{2})}=\frac{26\text{/}{10}^{2}}{99\text{/}{10}^{2}}=\frac{26}{99}.$$

Thus,

$$3.262626\dots =3+\frac{26}{99}=\frac{323}{99}.$$

**Checkpoint 5.10.** Write $5.2\overset{-}{7}$ as a fraction of integers.

**Solution.** $475\text{/}90$

**Hint.** By expressing this number as a series, find a geometric series with initial term $a=7\text{/}100$ and ratio $r=1\text{/}10.$

**Example 5.11.** *Chapter Opener: Finding the Area of the Koch Snowflake.* Define a sequence of figures $\{{F}_{n}\}$ recursively as follows (Figure 5.10). Let ${F}_{0}$ be an equilateral triangle with sides of length $1.$ For $n\ge 1,$ let ${F}_{n}$ be the curve created by removing the middle third of each side of ${F}_{n-1}$ and replacing it with an equilateral triangle pointing outward. The limiting figure as $n\to \infty$ is known as Koch’s snowflake.

![The first four figures, ${F}_{0},{F}_{1},{F}_{2},\text{and}\;{F}_{3},$ in the construction of the Koch snowflake.](images/CNX_Calc_Figure_08_00_003.jpg)

1. Find the length ${L}_{n}$ of the perimeter of ${F}_{n}.$ Evaluate $\lim_{n\to \infty }{L}_{n}$ to find the length of the perimeter of Koch’s snowflake.
2. Find the area ${A}_{n}$ of figure ${F}_{n}.$ Evaluate $\lim_{n\to \infty }{A}_{n}$ to find the area of Koch’s snowflake.

**Solution.** 1. Let ${N}_{n}$ denote the number of sides of figure ${F}_{n}.$ Since ${F}_{0}$ is a triangle, ${N}_{0}=3.$ Let ${l}_{n}$ denote the length of each side of ${F}_{n}.$ Since ${F}_{0}$ is an equilateral triangle with sides of length ${l}_{0}=1,$ we now need to determine ${N}_{1}$ and ${l}_{1}.$ Since ${F}_{1}$ is created by removing the middle third of each side and replacing that line segment with two line segments, for each side of ${F}_{0},$ we get four sides in ${F}_{1}.$ Therefore, the number of sides for ${F}_{1}$ is
  $${N}_{1}=4\cdot  3.$$
  Since the length of each of these new line segments is $1\text{/}3$ the length of the line segments in ${F}_{0},$ the length of the line segments for ${F}_{1}$ is given by
  $${l}_{1}=\frac{1}{3}\cdot  1=\frac{1}{3}.$$
  Similarly, for ${F}_{2},$ since the middle third of each side of ${F}_{1}$ is removed and replaced with two line segments, the number of sides in ${F}_{2}$ is given by
  $${N}_{2}=4{N}_{1}=4(4\cdot  3)={4}^{2}\cdot  3.$$
  Since the length of each of these sides is $1\text{/}3$ the length of the sides of ${F}_{1},$ the length of each side of figure ${F}_{2}$ is given by
  $${l}_{2}=\frac{1}{3}\cdot  {l}_{1}=\frac{1}{3}\cdot  \frac{1}{3}={(\frac{1}{3})}^{2}.$$
  More generally, since ${F}_{n}$ is created by removing the middle third of each side of ${F}_{n-1}$ and replacing that line segment with two line segments of length $\frac{1}{3}{l}_{n-1}$ in the shape of an equilateral triangle, we know that ${N}_{n}=4{N}_{n-1}$ and ${l}_{n}=\frac{{l}_{n-1}}{3}.$ Therefore, the number of sides of figure ${F}_{n}$ is
  $${N}_{n}={4}^{n}\cdot  3$$
  and the length of each side is
  $${l}_{n}={(\frac{1}{3})}^{n}.$$
  Therefore, to calculate the perimeter of ${F}_{n},$ we multiply the number of sides ${N}_{n}$ and the length of each side ${l}_{n}.$ We conclude that the perimeter of ${F}_{n}$ is given by
  $${L}_{n}={N}_{n}\cdot  {l}_{n}=3\cdot  {(\frac{4}{3})}^{n}.$$
  Therefore, the length of the perimeter of Koch’s snowflake is
  $$L=\lim_{n\to \infty }{L}_{n}=\infty .$$
2. Let ${T}_{n}$ denote the area of each new triangle created when forming ${F}_{n}.$ For $n=0,$ ${T}_{0}$ is the area of the original equilateral triangle. Therefore, ${T}_{0}={A}_{0}=\sqrt{3}\text{/}4.$ For $n\ge 1,$ since the lengths of the sides of the new triangle are $1\text{/}3$ the length of the sides of ${F}_{n-1},$ we have
  $${T}_{n}={(\frac{1}{3})}^{2}{T}_{n-1}=\frac{1}{9}\cdot  {T}_{n-1}.$$
  Therefore, ${T}_{n}={(\frac{1}{9})}^{n}\cdot  \frac{\sqrt{3}}{4}.$ Since a new triangle is formed on each side of ${F}_{n-1},$
  $$\begin{matrix}{A}_{n} & ={A}_{n-1}+{N}_{n-1}\cdot  {T}_{n}\\ & ={A}_{n-1}+(3\cdot  {4}^{n-1})\cdot  {(\frac{1}{9})}^{n}\cdot  \frac{\sqrt{3}}{4}\\ & ={A}_{n-1}+\frac{3}{4}\cdot  {(\frac{4}{9})}^{n}\cdot  \frac{\sqrt{3}}{4}.\end{matrix}$$
  Writing out the first few terms ${A}_{0},{A}_{1},{A}_{2},$ we see that
  $$\begin{matrix}\\{A}_{0}=\frac{\sqrt{3}}{4}\\{A}_{1}={A}_{0}+\frac{3}{4}\cdot  (\frac{4}{9})\cdot  \frac{\sqrt{3}}{4}=\frac{\sqrt{3}}{4}+\frac{3}{4}\cdot  (\frac{4}{9})\cdot  \frac{\sqrt{3}}{4}=\frac{\sqrt{3}}{4}[1+\frac{3}{4}\cdot  (\frac{4}{9})]\\{A}_{2}={A}_{1}+\frac{3}{4}\cdot  {(\frac{4}{9})}^{2}\cdot  \frac{\sqrt{3}}{4}=\frac{\sqrt{3}}{4}[1+\frac{3}{4}\cdot  (\frac{4}{9})]+\frac{3}{4}\cdot  {(\frac{4}{9})}^{2}\cdot  \frac{\sqrt{3}}{4}=\frac{\sqrt{3}}{4}[1+\frac{3}{4}\cdot  (\frac{4}{9})+\frac{3}{4}\cdot  {(\frac{4}{9})}^{2}].\end{matrix}$$
  More generally,
  $${A}_{n}=\frac{\sqrt{3}}{4}[1+\frac{3}{4}(\frac{4}{9}+{(\frac{4}{9})}^{2}+\cdots +{(\frac{4}{9})}^{n})].$$
  Factoring $4\text{/}9$ out of each term inside the inner parentheses, we rewrite our expression as
  $${A}_{n}=\frac{\sqrt{3}}{4}[1+\frac{1}{3}(1+\frac{4}{9}+{(\frac{4}{9})}^{2}+\cdots +{(\frac{4}{9})}^{n-1})].$$
  The expression $1+(\frac{4}{9})+{(\frac{4}{9})}^{2}+\cdots +{(\frac{4}{9})}^{n-1}$ is a geometric sum. As shown earlier, this sum satisfies
  $$1+\frac{4}{9}+{(\frac{4}{9})}^{2}+\cdots +{(\frac{4}{9})}^{n-1}=\frac{1-{(4\text{/}9)}^{n}}{1-(4\text{/}9)}.$$
  Substituting this expression into the expression above and simplifying, we conclude that
  $$\begin{matrix}{A}_{n} & =\frac{\sqrt{3}}{4}[1+\frac{1}{3}(\frac{1-{(4\text{/}9)}^{n}}{1-(4\text{/}9)})]\\ & =\frac{\sqrt{3}}{4}[\frac{8}{5}-\frac{3}{5}{(\frac{4}{9})}^{n}].\end{matrix}$$
  Therefore, the area of Koch’s snowflake is
  $$A=\lim_{n\to \infty }{A}_{n}=\frac{2\sqrt{3}}{5}.$$

**Analysis.** The Koch snowflake is interesting because it has finite area, yet infinite perimeter. Although at first this may seem impossible, recall that you have seen similar examples earlier in the text. For example, consider the region bounded by the curve $y=1\text{/}{x}^{2}$ and the $x$-axis on the interval $[1,\infty ).$ Since the improper integral

$${\int }_{1}^{\infty }\frac{1}{{x}^{2}}dx$$

converges, the area of this region is finite, even though the perimeter is infinite.

### Telescoping Series

Consider the series $\sum_{n=1}^{\infty }\frac{1}{n(n+1)}.$ We discussed this series in Example 5.7, showing that the series converges by writing out the first several partial sums ${S}_{1},{S}_{2}\text{,}\dots ,{S}_{6}$ and noticing that they are all of the form ${S}_{k}=\frac{k}{k+1}.$ Here we use a different technique to show that this series converges. By using partial fractions, we can write

$$\frac{1}{n(n+1)}=\frac{1}{n}-\frac{1}{n+1}.$$

Therefore, the series can be written as

$$\sum_{n=1}^{\infty }[\frac{1}{n}-\frac{1}{n+1}]=(1-\frac{1}{2})+(\frac{1}{2}-\frac{1}{3})+(\frac{1}{3}-\frac{1}{4})+\cdots .$$

Writing out the first several terms in the sequence of partial sums $\{{S}_{k}\},$ we see that

$$\begin{matrix}{S}_{1}=1-\frac{1}{2}\\{S}_{2}=(1-\frac{1}{2})+(\frac{1}{2}-\frac{1}{3})=1-\frac{1}{3}\\{S}_{3}=(1-\frac{1}{2})+(\frac{1}{2}-\frac{1}{3})+(\frac{1}{3}-\frac{1}{4})=1-\frac{1}{4}.\end{matrix}$$

In general,

$${S}_{k}=(1-\frac{1}{2})+(\frac{1}{2}-\frac{1}{3})+(\frac{1}{3}-\frac{1}{4})+\cdots +(\frac{1}{k}-\frac{1}{k+1})=1-\frac{1}{k+1}.$$

We notice that the middle terms cancel each other out, leaving only the first and last terms. In a sense, the series collapses like a spyglass with tubes that disappear into each other to shorten the telescope. For this reason, we call a series that has this property a telescoping series. For this series, since ${S}_{k}=1-1\text{/}(k+1)$ and $1\text{/}(k+1)\to 0$ as $k\to \infty ,$ the sequence of partial sums converges to $1,$ and therefore the series converges to $1.$

> **Definition.** A *telescoping series* is a series in which most of the terms cancel in each of the partial sums, leaving only some of the first terms and some of the last terms.

For example, any series of the form

$$\sum_{n=1}^{\infty }[{b}_{n}-{b}_{n+1}]=({b}_{1}-{b}_{2})+({b}_{2}-{b}_{3})+({b}_{3}-{b}_{4})+\cdots$$

is a telescoping series. We can see this by writing out some of the partial sums. In particular, we see that

$$\begin{matrix}{S}_{1}={b}_{1}-{b}_{2}\\{S}_{2}=({b}_{1}-{b}_{2})+({b}_{2}-{b}_{3})={b}_{1}-{b}_{3}\\{S}_{3}=({b}_{1}-{b}_{2})+({b}_{2}-{b}_{3})+({b}_{3}-{b}_{4})={b}_{1}-{b}_{4}.\end{matrix}$$

In general, the *k*th partial sum of this series is

$${S}_{k}={b}_{1}-{b}_{k+1}.$$

Since the *k*th partial sum can be simplified to the difference of these two terms, the sequence of partial sums $\{{S}_{k}\}$ will converge if and only if the sequence $\{{b}_{k+1}\}$ converges. Moreover, if the sequence ${b}_{k+1}$ converges to some finite number $B,$ then the sequence of partial sums converges to ${b}_{1}-B,$ and therefore

$$\sum_{n=1}^{\infty }[{b}_{n}-{b}_{n+1}]={b}_{1}-B.$$

In the next example, we show how to use these ideas to analyze a telescoping series of this form.

**Example 5.12.** *Evaluating a Telescoping Series.* Determine whether the telescoping series

$$\sum_{n=1}^{\infty }[\cos  (\frac{1}{n})-\cos  (\frac{1}{n+1})]$$

converges or diverges. If it converges, find its sum.

**Solution.** By writing out terms in the sequence of partial sums, we can see that

$$\begin{matrix}{S}_{1} & = & \cos  (1)-\cos  (\frac{1}{2})\\{S}_{2} & = & (\cos  (1)-\cos  (\frac{1}{2}))+(\cos  (\frac{1}{2})-\cos  (\frac{1}{3}))=\cos  (1)-\cos  (\frac{1}{3})\\{S}_{3} & = & (\cos  (1)-\cos  (\frac{1}{2}))+(\cos  (\frac{1}{2})-\cos  (\frac{1}{3}))+(\cos  (\frac{1}{3})-\cos  (\frac{1}{4}))\\ & = & \cos  (1)-\cos  (\frac{1}{4}).\end{matrix}$$

In general,

$${S}_{k}=\cos  (1)-\cos  (\frac{1}{k+1}).$$

Since $1\text{/}(k+1)\to 0$ as $k\to \infty$ and $\cos  \;x$ is a continuous function, $\cos  (1\text{/}(k+1))\to \cos  (0)=1.$ Therefore, we conclude that ${S}_{k}\to \cos  (1)-1.$ The telescoping series converges and the sum is given by

$$\sum_{n=1}^{\infty }[\cos  (\frac{1}{n})-\cos  (\frac{1}{n+1})]=\cos  (1)-1.$$

**Checkpoint 5.11.** Determine whether $\sum_{n=1}^{\infty }[{e}^{1\text{/}n}-{e}^{1\text{/}(n+1)}]$ converges or diverges. If it converges, find its sum.

**Solution.** $e-1$

**Hint.** Write out the sequence of partial sums to see which terms cancel.

> **Euler’s Constant.** We have shown that the harmonic series $\sum_{n=1}^{\infty }\frac{1}{n}$ diverges. Here we investigate the behavior of the partial sums ${S}_{k}$ as $k\to \infty .$ In particular, we show that they behave like the natural logarithm function by showing that there exists a constant $gamma$ such that
> $$\sum_{n=1}^{k}\frac{1}{n}-\ln  \;k\to gamma\;\text{as}\;k\to \infty .$$
> This constant $gamma$ is known as Euler’s constant.
> 1. Let ${T}_{k}=\sum_{n=1}^{k}\frac{1}{n}-\ln  \;k.$ Evaluate ${T}_{k}$ for various values of $k.$
> 2. For ${T}_{k}$ as defined in part 1. show that the sequence $\{{T}_{k}\}$ converges by using the following steps.
>   1. Show that the sequence $\{{T}_{k}\}$ is monotone decreasing. (*Hint:* Show that $\ln  (1+1\text{/}k)>1\text{/}(k+1)$.)
>   2. Show that the sequence $\{{T}_{k}\}$ is bounded below by zero. (*Hint:* Express $\ln  \;k$ as a definite integral.)
>   3. Use the Monotone Convergence Theorem to conclude that the sequence $\{{T}_{k}\}$ converges. The limit $gamma$ is Euler’s constant.
> 3. Now estimate how far ${T}_{k}$ is from $gamma$ for a given integer $k.$ Prove that for $k\ge 1,$ $0<{T}_{k}-gamma\le 1\text{/}k$ by using the following steps.
>   1. Show that $\ln  (k+1)-\ln  \;k<1\text{/}k.$
>   2. Use the result from part a. to show that for any integer $k,$
>     $${T}_{k}-{T}_{k+1}<\frac{1}{k}-\frac{1}{k+1}.$$
>   3. For any integers $k$ and $j$ such that $j>k,$ express ${T}_{k}-{T}_{j}$ as a telescoping sum by writing
>     $${T}_{k}-{T}_{j}=({T}_{k}-{T}_{k+1})+({T}_{k+1}-{T}_{k+2})+({T}_{k+2}-{T}_{k+3})+\cdots +({T}_{j-1}-{T}_{j}).$$
>     Use the result from part b. combined with this telescoping sum to conclude that
>     $${T}_{k}-{T}_{j}<\frac{1}{k}-\frac{1}{j}.$$
>   4. Apply the limit to both sides of the inequality in part c. to conclude that
>     $${T}_{k}-gamma\le \frac{1}{k}.$$
>   5. Estimate $gamma$ to an accuracy of within $0.001.$

### Key Concepts

- Given the infinite series
  $$\sum_{n=1}^{\infty }{a}_{n}={a}_{1}+{a}_{2}+{a}_{3}+\cdots$$
  and the corresponding sequence of partial sums $\{{S}_{k}\}$ where
  $${S}_{k}=\sum_{n=1}^{k}{a}_{n}={a}_{1}+{a}_{2}+{a}_{3}+\cdots +{a}_{k},$$
  the series converges if and only if the sequence $\{{S}_{k}\}$ converges.
- The geometric series $\sum_{n=1}^{\infty }a{r}^{n-1}$ converges if $|r|<1$ and diverges if $|r|\ge 1.$ For $|r|<1,$
  $$\sum_{n=1}^{\infty }a{r}^{n-1}=\frac{a}{1-r}.$$
- The harmonic series
  $$\sum_{n=1}^{\infty }\frac{1}{n}=1+\frac{1}{2}+\frac{1}{3}+\cdots$$
  diverges.
- A series of the form $\sum_{n=1}^{\infty }[{b}_{n}-{b}_{n+1}]=[{b}_{1}-{b}_{2}]+[{b}_{2}-{b}_{3}]+[{b}_{3}-{b}_{4}]+\cdots +[{b}_{n}-{b}_{n+1}]+\cdots$ 
is a telescoping series. The $k\text{th}$ partial sum of this series is given by ${S}_{k}={b}_{1}-{b}_{k+1}.$ The series will converge if and only if $\lim_{k\to \infty }{b}_{k+1}$ exists. In that case,
  $$\sum_{n=1}^{\infty }[{b}_{n}-{b}_{n+1}]={b}_{1}-\lim_{k\to \infty }({b}_{k+1}).$$

### Key Equations

|  |  |
|---|---|
| **Harmonic series** | $\sum_{n=1}^{\infty }\frac{1}{n}=1+\frac{1}{2}+\frac{1}{3}+\frac{1}{4}+\cdots$ |
| **Sum of a geometric series** | $\sum_{n=1}^{\infty }a{r}^{n-1}=\frac{a}{1-r}\;\text{for}\;\|r\|<1$ |

### Exercises

Using sigma notation, write the following expressions as infinite series.

**1.** $1+\frac{1}{2}+\frac{1}{3}+\frac{1}{4}+\cdots$

**Solution.** $\sum_{n=1}^{\infty }\frac{1}{n}$

**2.** $1-1+1-1+\cdots$

**3.** $1-\frac{1}{2}+\frac{1}{3}-\frac{1}{4}+...$

**Solution.** $\sum_{n=1}^{\infty }\frac{{(-1)}^{n-1}}{n}$

**4.** $\sin  \;1+\sin  \;\frac{1}{2}+\sin  \;\frac{1}{3}+\sin  \;\frac{1}{4}+\cdots$

Compute the first four partial sums ${S}_{1}\text{,}\dots ,{S}_{4}$ for the series having $n\text{th}$ term ${a}_{n}$ starting with $n=1$ as follows.

**5.** ${a}_{n}=n$

**Solution.** $1,3,6,10$

**6.** ${a}_{n}=1\text{/}n$

**7.** ${a}_{n}=\sin  (npi\text{/}2)$

**Solution.** $1,1,0,0$

**8.** ${a}_{n}={(-1)}^{n}$

In the following exercises, compute the general term ${a}_{n}$ of the series with the given partial sum ${S}_{n}.$ If the sequence of partial sums converges, find its limit $S.$

**9.** ${S}_{n}=1-\frac{1}{n},$ $n\ge 2$

**Solution.** ${a}_{n}={S}_{n}-{S}_{n-1}=\frac{1}{n-1}-\frac{1}{n}.$ Series converges to $S=1.$

**10.** ${S}_{n}=\frac{n(n+1)}{2},$ $n\ge 1$

**11.** ${S}_{n}=\sqrt{n},n\ge 2$

**Solution.** ${a}_{n}={S}_{n}-{S}_{n-1}=\sqrt{n}-\sqrt{n-1}=\frac{1}{\sqrt{n-1}+\sqrt{n}}.$ Series diverges because partial sums are unbounded.

**12.** ${S}_{n}=2-(n+2)\text{/}{2}^{n},n\ge 1$

For each of the following series, use the sequence of partial sums to determine whether the series converges or diverges.

**13.** $\sum_{n=1}^{\infty }\frac{n}{n+2}$

**Solution.** ${S}_{1}=1\text{/}3,$ ${S}_{2}=1\text{/}3+2\text{/}4>1\text{/}3+1\text{/}3=2\text{/}3,$ ${S}_{3}=1\text{/}3+2\text{/}4+3\text{/}5>3\cdot  (1\text{/}3)=1.$ In general ${S}_{k}>k\text{/}3.$ Series diverges.

**14.** $\sum_{n=1}^{\infty }(1-{(-1)}^{n}))$

**15.** $\sum_{n=1}^{\infty }\frac{1}{(n+1)(n+2)}$ (*Hint:* Use a partial fraction decomposition like that for $\sum_{n=1}^{\infty }\frac{1}{n(n+1)}.)$

**Solution.** $\begin{matrix}{S}_{1}=1\text{/}(2.3)=1\text{/}6=2\text{/}3-1\text{/}2,\\{S}_{2}=1\text{/}(2.3)+1\text{/}(3.4)=2\text{/}12+1\text{/}12=1\text{/}4=3\text{/}4-1\text{/}2,\\{S}_{3}=1\text{/}(2.3)+1\text{/}(3.4)+1\text{/}(4.5)=10\text{/}60+5\text{/}60+3\text{/}60=3\text{/}10=4\text{/}5-1\text{/}2,\\{S}_{4}=1\text{/}(2.3)+1\text{/}(3.4)+1\text{/}(4.5)+1\text{/}(5.6)=10\text{/}60+5\text{/}60+3\text{/}60+2\text{/}60=1\text{/}3=5\text{/}6-1\text{/}2.\end{matrix}$

The pattern is ${S}_{k}=(k+1)\text{/}(k+2)-1\text{/}2$ and the series converges to $1\text{/}2.$

**16.** $\sum_{n=1}^{\infty }\frac{1}{2n+1}$ (*Hint:* Follow the reasoning for $\sum_{n=1}^{\infty }\frac{1}{n}.)$

Suppose that $\sum_{n=1}^{\infty }{a}_{n}=1,$ that $\sum_{n=1}^{\infty }{b}_{n}=-1,$ that ${a}_{1}=2,$ and ${b}_{1}=-3.$ Find the sum of the indicated series.

**17.** $\sum_{n=1}^{\infty }({a}_{n}+{b}_{n})$

**Solution.** $0$

**18.** $\sum_{n=1}^{\infty }({a}_{n}-2{b}_{n})$

**19.** $\sum_{n=2}^{\infty }({a}_{n}-{b}_{n})$

**Solution.** $-3$

**20.** $\sum_{n=1}^{\infty }(3{a}_{n+1}-4{b}_{n+1})$

State whether the given series converges and explain why.

**21.** $\sum_{n=1}^{\infty }\frac{1}{n+1000}$ (*Hint:* Rewrite using a change of index.)

**Solution.** diverges, $\sum_{n=1001}^{\infty }\frac{1}{n}$

**22.** $\sum_{n=1}^{\infty }\frac{1}{n+{10}^{80}}$ (*Hint:* Rewrite using a change of index.)

**23.** $1+\frac{1}{10}+\frac{1}{100}+\frac{1}{1000}+\cdots$

**Solution.** convergent geometric series, $r=1\text{/}10<1$

**24.** $1+\frac{e}{pi}+\frac{{e}^{2}}{{pi}^{2}}+\frac{{e}^{3}}{{pi}^{3}}+\cdots$

**25.** $1+\frac{pi}{{e}^{2}}+\frac{{pi}^{2}}{{e}^{4}}+\frac{{pi}^{3}}{{e}^{6}}+\frac{{pi}^{4}}{{e}^{8}}+\cdots$

**Solution.** convergent geometric series, $r=pi\text{/}{e}^{2}<1$

**26.** $1-\sqrt{\frac{pi}{3}}+\sqrt{\frac{{pi}^{2}}{9}}-\sqrt{\frac{{pi}^{3}}{27}}+\cdots$

For ${a}_{n}$ as follows, write the sum as a geometric series of the form $\sum_{n=1}^{\infty }a{r}^{n}.$ State whether the series converges and if it does, find the value of $\sum {a}_{n}.$

**27.** ${a}_{1}=-1$ and ${a}_{n}\text{/}{a}_{n+1}=-5$ for $n\ge 1.$

**Solution.** $\sum_{n=1}^{\infty }5\cdot  {(-1\text{/}5)}^{n},$ converges to $-5\text{/}6$

**28.** ${a}_{1}=2$ and ${a}_{n}\text{/}{a}_{n+1}=1\text{/}2$ for $n\ge 1.$

**29.** ${a}_{1}=10$ and ${a}_{n}\text{/}{a}_{n+1}=10$ for $n\ge 1.$

**Solution.** $\sum_{n=1}^{\infty }100\cdot  {(1\text{/}10)}^{n},$ converges to $100\text{/}9$

**30.** ${a}_{1}=1\text{/}10$ and ${a}_{n}\text{/}{a}_{n+1}=-10$ for $n\ge 1.$

Use the identity $\frac{1}{1-y}=\sum_{n=0}^{\infty }{y}^{n}$ to express the function as a geometric series in the indicated term.

**31.** $\frac{x}{1+x}$ in $x$

**Solution.** $x\sum_{n=0}^{\infty }{(-x)}^{n}=\sum_{n=1}^{\infty }{(-1)}^{n-1}{x}^{n}$

**32.** $\frac{\sqrt{x}}{1-{x}^{3\text{/}2}}$ in $\sqrt{x}$

**33.** $\frac{1}{1+{\sin  }^{2}x}$ in $\sin  \;x$

**Solution.** $\sum_{n=0}^{\infty }{(-1)}^{n}{\sin  }^{2n}(x)$

**34.** ${\sec  }^{2}x$ in $\sin  \;x$

Evaluate the following telescoping series or state whether the series diverges.

**35.** $\sum_{n=1}^{\infty }{2}^{1\text{/}n}-{2}^{1\text{/}(n+1)}$

**Solution.** ${S}_{k}=2-{2}^{1\text{/}(k+1)}\to 1$ as $k\to \infty .$

**36.** $\sum_{n=1}^{\infty }\frac{1}{{n}^{13}}-\frac{1}{{(n+1)}^{13}}$

**37.** $\sum_{n=1}^{\infty }(\sqrt{n}-\sqrt{n+1})$

**Solution.** ${S}_{k}=1-\sqrt{k+1}$ diverges

**38.** $\sum_{n=1}^{\infty }(\sin  \;n-\sin  (n+1))$

Express the following series as a telescoping sum and evaluate its *n*th partial sum.

**39.** $\sum_{n=1}^{\infty }\ln  (\frac{n}{n+1})$

**Solution.** $\sum_{n=1}^{\infty }\ln  \;n-\ln  (n+1),{S}_{k}=-\ln  (k+1)$

**40.** $\sum_{n=1}^{\infty }\frac{2n+1}{{({n}^{2}+n)}^{2}}$ (*Hint:* Factor denominator and use partial fractions.)

**41.** $\sum_{n=2}^{\infty }\frac{\ln  (1{+}_{n}^{1})}{\ln  \;n\;\ln  (n+1)}$

**Solution.** ${a}_{n}=\frac{1}{\ln  \;n}-\frac{1}{\ln  (n+1)}$ and ${S}_{k}=\frac{1}{\ln  (2)}-\frac{1}{\ln  (k+1)}\to \frac{1}{\ln  (2)}$

**42.** $\sum_{n=1}^{\infty }\frac{(n+2)}{n(n+1){2}^{n+1}}$ (*Hint:* Look at $1\text{/}(n{2}^{n}).)$

A general telescoping series is one in which all but the first few terms cancel out after summing a given number of successive terms.

**43.** Let ${a}_{n}=f(n)-2f(n+1)+f(n+2),$ in which $f(n)\to 0$ as $n\to \infty .$ Find $\sum_{n=1}^{\infty }{a}_{n}.$

**Solution.** $\sum_{n=1}^{\infty }{a}_{n}=f(1)-f(2)$

**44.** ${a}_{n}=f(n)-f(n+1)-f(n+2)+f(n+3),$ in which $f(n)\to 0$ as $n\to \infty .$ Find $\sum_{n=1}^{\infty }{a}_{n}.$

**45.** Suppose that ${a}_{n}={c}_{0}f(n)+{c}_{1}f(n+1)+{c}_{2}f(n+2)+{c}_{3}f(n+3)+{c}_{4}f(n+4),$ where $f(n)\to 0$ as $n\to \infty .$ Find a condition on the coefficients ${c}_{0}\text{,}\dots ,{c}_{4}$ that make this a general telescoping series.

**Solution.** ${c}_{0}+{c}_{1}+{c}_{2}+{c}_{3}+{c}_{4}=0$

**46.** Evaluate $\sum_{n=1}^{\infty }\frac{1}{n(n+1)(n+2)}$ (*Hint:* $\frac{1}{n(n+1)(n+2)}=\frac{1}{2n}-\frac{1}{n+1}+\frac{1}{2(n+2)})$

**47.** Evaluate $\sum_{n=2}^{\infty }\frac{2}{{n}^{3}-n}.$

**Solution.** $\frac{2}{{n}^{3}-1}=\frac{1}{n-1}-\frac{2}{n}+\frac{1}{n+1},$ ${S}_{n}=(1-1+1\text{/}3)+(1\text{/}2-2\text{/}3+1\text{/}4)$ $+(1\text{/}3-2\text{/}4+1\text{/}5)+(1\text{/}4-2\text{/}5+1\text{/}6)+\cdots =1\text{/}2$

**48.** Find a formula for $\sum_{n=1}^{\infty }\frac{1}{n(n+N)}$ where $N$ is a positive integer.

**49.** **[T]** Define a sequence ${t}_{k}=\sum_{n=1}^{k-1}(1\text{/}n)-\ln  \;k.$ Use the graph of $1\text{/}x$ to verify that ${t}_{k}$ is increasing. Plot ${t}_{k}$ for $k=1\dots 100$ and state whether it appears that the sequence converges.

**Solution.** ${t}_{k}$ converges to $0.57721\dots {t}_{k}$ is a sum of rectangles of height $1\text{/}k$ over the interval $[k,k+1]$ which lie above the graph of $1\text{/}x.$

![This is a graph of a sequence in quadrant one that begins close to 0 and appears to converge to 0.57721.](images/CNX_Calc_Figure_09_02_206.jpg)

**50.** **[T]** Suppose that $N$ equal uniform rectangular blocks are stacked one on top of the other, allowing for some overhang. Archimedes’ law of the lever implies that the stack of $N$ blocks is stable as long as the center of mass of the top $(N-1)$ blocks lies at the edge of the bottom block. Let $x$ denote the position of the edge of the bottom block, and think of its position as relative to the center of the next-to-bottom block. This implies that $(N-1)x=(\frac{1}{2}-x)$ or $x=1\text{/}(2N).$ Use this expression to compute the maximum overhang (the position of the edge of the top block over the edge of the bottom block.) See the following figure.

![This is a diagram of the edge of a table with several blocks stacked on the edge. Each block is pushed slightly to the right, and over the edge of the table. An arrow is drawn with arrowheads at both ends from the edge of the table to a line drawn down from the edge of the highest block.](images/CNX_Calc_Figure_09_02_201.jpg)

Each of the following infinite series converges to the given multiple of $pi$ or $1\text{/}pi.$

In each case, find the minimum value of $N$ such that the $N\text{th}$ partial sum of the series accurately approximates the left-hand side to the given number of decimal places, and give the desired approximate value. Up to $15$ decimals place, $pi=3.141592653589793....$

**51.** **[T]** $pi=-3+\sum_{n=1}^{\infty }\frac{n{2}^{n}n{\text{!}}^{2}}{(2n)\text{!}},$ error $<0.0001$

**Solution.** $N=22,$ ${S}_{N}=6.1415$

**52.** **[T]** $\frac{pi}{2}=\sum_{k=0}^{\infty }\frac{k\text{!}}{(2k+1)\text{!}\text{!}}=\sum_{k=0}^{\infty }\frac{{2}^{k}k{\text{!}}^{2}}{(2k+1)\text{!}},$ error $<{10}^{-4}$

**53.** **[T]** $\frac{9801}{2pi}=\frac{\sqrt{2}}{9801}\sum_{k=0}^{\infty }\frac{(4k)\text{!}(1103+26390k)}{{(k\text{!})}^{4}{396}^{4k}},$ error $<{10}^{-12}$

**Solution.** $N=3,$ ${S}_{N}=1.559877597243667...$

**54.** **[T]** $\frac{1}{12pi}=\sum_{k=0}^{\infty }\frac{{(-1)}^{k}(6k)\text{!}(13591409+545140134k)}{(3k)\text{!}{(k\text{!})}^{3}{640320}^{3k+3\text{/}2}},$ error $<{10}^{-15}$

**55.** **[T]** A fair coin is one that has probability $1\text{/}2$ of coming up heads when flipped.

1. What is the probability that a fair coin will come up tails $n$ times in a row?
2. Find the probability that a coin comes up heads for the first time on the last of an even number of coin flips.

**Solution.** a. The probability of any given ordered sequence of outcomes for $n$ coin flips is $1\text{/}{2}^{n}.$ b. The probability of coming up heads for the first time on the $n$ th flip is the probability of the sequence $TT\dots TH$ which is $1\text{/}{2}^{n}.$ The probability of coming up heads for the first time on an even flip is $\sum_{n=1}^{\infty }1\text{/}{2}^{2n}$ or $1\text{/}3.$

**56.** **[T]** Find the probability that a fair coin is flipped a multiple of three times before coming up heads.

**57.** **[T]** Find the probability that a fair coin will come up heads for the second time after an even number of flips.

**Solution.** $5\text{/}9$

**58.** **[T]** Find a series that expresses the probability that a fair coin will come up heads for the second time on a multiple of three flips.

**59.** **[T]** The expected number of times that a fair coin will come up heads is defined as the sum over $n=1,2\text{,}\dots$ of $n$ times the probability that the coin will come up heads exactly $n$ times in a row, or $n\text{/}{2}^{n+1}.$ Compute the expected number of consecutive times that a fair coin will come up heads.

**Solution.** $E=\sum_{n=1}^{\infty }n\text{/}{2}^{n+1}=1,$ as can be shown using summation by parts

**60.** **[T]** A person deposits `$`$10$ at the beginning of each quarter into a bank account that earns $4\%$ annual interest compounded quarterly (four times a year).

1. Show that the interest accumulated after $n$ quarters is `$`$10(\frac{{1.01}^{n+1}-1}{0.01}-n).$
2. Find the first eight terms of the sequence.
3. How much interest has accumulated after $2$ years?

**61.** **[T]** Suppose that the amount of a drug in a patient’s system diminishes by a multiplicative factor $r<1$ each hour. Suppose that a new dose is administered every $N$ hours. Find an expression that gives the amount $A(n)$ in the patient’s system after $n$ hours for each $n$ in terms of the dosage $d$ and the ratio $r.$ (*Hint:* Write $n=mN+k,$ where $0\le k<N,$ and sum over values from the different doses administered.)

**Solution.** The part of the first dose after $n$ hours is $d{r}^{n},$ the part of the second dose is $d{r}^{n-N},$ and, in general, the part remaining of the $m\text{th}$ dose is $d{r}^{n-mN},$ so

$A(n)=\sum_{l=0}^{m}d{r}^{n-lN}=\sum_{l=0}^{m}d{r}^{k+(m-l)N}=\sum_{q=0}^{m}d{r}^{k+qN}=d{r}^{k}\sum_{q=0}^{m}{r}^{Nq}=d{r}^{k}\frac{1-{r}^{(m+1)N}}{1-{r}^{N}},n=k+mN.$

**62.** **[T]** A certain drug is effective for an average patient only if there is at least $1$ mg per kg in the patient’s system, while it is safe only if there is at most $2$ mg per kg in an average patient’s system. Suppose that the amount in a patient’s system diminishes by a multiplicative factor of $0.9$ each hour after a dose is administered. Find the maximum interval $N$ of hours between doses, and corresponding dose range $d$ (in mg/kg) for this $N$ that will enable use of the drug to be both safe and effective in the long term.

**63.** Suppose that ${a}_{n}\ge 0$ is a sequence of numbers. Explain why the sequence of partial sums of ${a}_{n}$ is increasing.

**Solution.** ${S}_{N+1}={a}_{N+1}+{S}_{N}\ge {S}_{N}$

**64.** **[T]** Suppose that ${a}_{n}$ is a sequence of positive numbers and the sequence ${S}_{n}$ of partial sums of ${a}_{n}$ is bounded above. Explain why $\sum_{n=1}^{\infty }{a}_{n}$ converges. Does the conclusion remain true if we remove the hypothesis ${a}_{n}\ge 0\text{?}$

**65.** **[T]** Suppose that ${a}_{1}={S}_{1}=1$ and that, for given numbers $S>1$ and $0<k<1,$ one defines ${a}_{n+1}=k(S-{S}_{n})$ and ${S}_{n+1}={a}_{n+1}+{S}_{n}.$ Does ${S}_{n}$ converge? If so, to what? (*Hint:* First argue that ${S}_{n}<S$ for all $n$ and ${S}_{n}$ is increasing.)

**Solution.** Since $S>1,$ ${a}_{2}>0,$ and since $k<1,$ ${S}_{2}=1+{a}_{2}<1+(S-1)=S.$ If ${S}_{n}>S$ for some *n*, then there is a smallest *n*. For this *n*, $S>{S}_{n-1},$ so ${S}_{n}={S}_{n-1}+k(S-{S}_{n-1})$ $=kS+(1-k){S}_{n-1}<S,$ a contradiction. Thus ${S}_{n}<S$ and ${a}_{n+1}>0$ for all *n*, so ${S}_{n}$ is increasing and bounded by $S.$ Let ${S}_{\ast }=\lim  \;{S}_{n}.$ If ${S}_{\ast }<S,$ then $delta=k(S-{S}_{\ast })>0,$ but we can find *n* such that ${S}_{*}-{S}_{n}<delta\text{/}2,$ which implies that ${S}_{n+1}={S}_{n}+k(S-{S}_{n})$ $>{S}_{*}+delta\text{/}2,$ contradicting that ${S}_{n}$ is increasing to ${S}_{\ast }.$ Thus ${S}_{n}\to S.$

**66.** **[T]** A version of von Bertalanffy growth can be used to estimate the age of an individual in a homogeneous species from its length if the annual increase in year $n+1$ satisfies ${a}_{n+1}=k(S-{S}_{n}),$ with ${S}_{n}$ as the length at year $n,$ $S$ as a limiting length, and $k$ as a relative growth constant. If ${S}_{1}=3,$ $S=9,$ and $k=1\text{/}2,$ numerically estimate the smallest value of $n$ such that ${S}_{n}\ge 8.$ Note that ${S}_{n+1}={S}_{n}+{a}_{n+1}.$ Find the corresponding $n$ when $k=1\text{/}4.$

**67.** **[T]** Suppose that $\sum_{n=1}^{\infty }{a}_{n}$ is a convergent series of positive terms. Explain why $\lim_{N\to \infty }\sum_{n=N+1}^{\infty }{a}_{n}=0.$

**Solution.** Let ${S}_{k}=\sum_{n=1}^{k}{a}_{n}$ and ${S}_{k}\to L.$ Then ${S}_{k}$ eventually becomes arbitrarily close to $L,$ which means that $L-{S}_{N}=\sum_{n=N+1}^{\infty }{a}_{n}$ becomes arbitrarily small as $N\to \infty .$

**68.** **[T]** Find the length of the dashed zig-zag path in the following figure.

![This is a triangle drawn in quadrant 1 with vertices at (1, 1), (0, 0), and (1, 0). The zigzag line is drawn starting at (1, 0) and goes to the middle of the hypotenuse at (0.5, 0.5), point (1, 0.5), up to point (0.75, 0.75), across to point (1, 0.75), and so on until it converges on the top vertex.](images/CNX_Calc_Figure_08_02_202-7c1e.jpg)

**69.** **[T]** Find the total length of the dashed path in the following figure.

![This is a triangle drawn in quadrant 1 with vertices at (1, 1), (0, 0), and (1, 0). The zigzag line is drawn starting at (0.5, 0) and goes to the middle of the hypotenuse, the midpoint between that point and the vertical leg, the midpoint of the upper half of the hypotenuse, the midpoint between that point and the vertical leg, and so on until it converges on the top vertex.](images/CNX_Calc_Figure_09_02_203.jpg)

**Solution.** $L=(1+\frac{1}{2})\sum_{n=1}^{\infty }1\text{/}{2}^{n}=\frac{3}{2}.$

**70.** **[T]** The Sierpinski triangle is obtained from a triangle by deleting the middle fourth as indicated in the first step, by deleting the middle fourths of the remaining three congruent triangles in the second step, and in general deleting the middle fourths of the remaining triangles in each successive step. Assuming that the original triangle is shown in the figure, find the areas of the remaining parts of the original triangle after $N$ steps and find the total length of all of the boundary triangles after $N$ steps.

![A geometric fractal pattern, resembling a Sierpinski triangle, is shown within a right-angled triangle on an x-y coordinate plane. Shaded regions highlight the intricate self-similar design.](images/CNX_Calc_Figure_08_02_204-4134.jpg)

**71.** **[T]** The Sierpinski gasket is obtained by dividing the unit square into nine equal sub-squares, removing the middle square, then doing the same at each stage to the remaining sub-squares. The figure shows the remaining set after four iterations. Compute the total area removed after $N$ stages, and compute the length the total perimeter of the remaining set after $N$ stages.

![This is a black square with many smaller squares removed from it, leaving behind blank spaces in a pattern of squares. There are four iterations of the removal process. At the first, the central 1/9 square area is removed. Each side is 1/3 of that of the next larger square. Next, eight smaller squares are removed around this one. Eight smaller squares are removed from around each of those – 64 in total. Eight even smaller ones are removed from around each of those 64.](images/CNX_Calc_Figure_09_02_205.jpg)

**Solution.** At stage one a square of area $1\text{/}9$ is removed, at stage $2$ one removes $8$ squares of area $1\text{/}{9}^{2},$ at stage three one removes ${8}^{2}$ squares of area $1\text{/}{9}^{3},$ and so on. The total removed area after $N$ stages is $\sum_{n=0}^{N-1}{8}^{N}\text{/}{9}^{N+1}=\frac{1}{8}(1-{(8\text{/}9)}^{N})\text{/}(1-8\text{/}9)\to 1$

as $N\to \infty .$ The total perimeter is $4+4\sum_{n=0}{8}^{N}\text{/}{3}^{N+1}\to \infty .$

### Key Terms

- **convergence of a series** — a series converges if the sequence of partial sums for that series converges
- **divergence of a series** — a series diverges if the sequence of partial sums for that series diverges
- **geometric series** — a geometric series is a series that can be written in the form 
$\sum_{n=1}^{\infty }a{r}^{n-1}=a+ar+a{r}^{2}+a{r}^{3}+\cdots$
- **harmonic series** — the harmonic series takes the form 
$\sum_{n=1}^{\infty }\frac{1}{n}=1+\frac{1}{2}+\frac{1}{3}+\cdots$
- **infinite series** — an infinite series is an expression of the form 
${a}_{1}+{a}_{2}+{a}_{3}+\cdots =\sum_{n=1}^{\infty }{a}_{n}$
- **partial sum** — the $k\text{th}$ partial sum of the infinite series $\sum_{n=1}^{\infty }{a}_{n}$ is the finite sum 
${S}_{k}=\sum_{n=1}^{k}{a}_{n}={a}_{1}+{a}_{2}+{a}_{3}+\cdots +{a}_{k}$
- **telescoping series** — a telescoping series is one in which most of the terms cancel in each of the partial sums


## 5.3. The Divergence and Integral Tests


**Learning Objectives.**

- Use the divergence test to demonstrate that a series diverges.
- Use the integral test to determine the convergence of a series.
- Estimate the value of a series by finding bounds on its remainder term.

In the previous section, we determined the convergence or divergence of several series by explicitly calculating the limit of the sequence of partial sums $\{{S}_{k}\}.$ In practice, explicitly calculating this limit can be difficult or impossible. Luckily, several tests exist that allow us to determine convergence or divergence for many types of series. In this section, we discuss two of these tests: the divergence test and the integral test. We will examine several other tests in the rest of this chapter and then summarize how and when to use them.

### Divergence Test

A series $\sum_{n=1}^{\infty }{a}_{n}$ being convergent is equivalent to the convergence of the sequence of partial sums (${S}_{k}$) as $k\to \infty .$

To verify this, notice that from the algebraic properties,

$$\lim_{k\to \infty }{a}_{k}=\lim_{k\to \infty }({S}_{k}-{S}_{k-1})=\lim_{k\to \infty }{S}_{k}-\lim_{k\to \infty }{S}_{k-1}=S-S=0.$$

Therefore, if $\sum_{n=1}^{\infty }{a}_{n}$ converges, the $n\text{th}$ term ${a}_{n}\to 0$ as $n\to \infty .$ An important consequence of this fact is the following statement:

$$\text{If}\;{a}_{n}\nrightarrow  0\;\text{as}\;n\to \infty ,\sum_{n=1}^{\infty }{a}_{n}\;\text{diverges}.$$

This test is known as the *divergence test* because it provides a way of proving that a series diverges.

> **Divergence Test.** If $\lim_{n\to \infty }{a}_{n}=c\ne 0$ or $\lim_{n\to \infty }{a}_{n}$ does not exist, then the series $\sum_{n=1}^{\infty }{a}_{n}$ diverges.

It is important to note that the converse of this theorem is not true. That is, if $\lim_{n\to \infty }{a}_{n}=0,$ we cannot make any conclusion about the convergence of $\sum_{n=1}^{\infty }{a}_{n}.$ For example, $\lim_{n\to \infty }(1\text{/}n)=0,$ but the harmonic series $\sum_{n=1}^{\infty }1\text{/}n$ diverges. In this section and the remaining sections of this chapter, we show many more examples of such series. Consequently, although we can use the divergence test to show that a series diverges, we cannot use it to prove that a series converges. Specifically, if ${a}_{n}\to 0,$ the divergence test is inconclusive.

**Example 5.13.** *Using the divergence test.* For each of the following series, apply the divergence test. If the divergence test proves that the series diverges, state so. Otherwise, indicate that the divergence test is inconclusive.

1. $\sum_{n=1}^{\infty }\frac{n}{3n-1}$
2. $\sum_{n=1}^{\infty }\frac{1}{{n}^{3}}$
3. $\sum_{n=1}^{\infty }{e}^{1\text{/}{n}^{2}}$

**Solution.** 1. Since $n\text{/}(3n-1)\to 1\text{/}3\ne 0,$ by the divergence test, we can conclude that
  $$\sum_{n=1}^{\infty }\frac{n}{3n-1}$$
  diverges.
2. Since $1\text{/}{n}^{3}\to 0,$ the divergence test is inconclusive.
3. Since ${e}^{1\text{/}{n}^{2}}\to 1\ne 0,$ by the divergence test, the series
  $$\sum_{n=1}^{\infty }{e}^{1\text{/}{n}^{2}}$$
  diverges.

**Checkpoint 5.12.** What does the divergence test tell us about the series $\sum_{n=1}^{\infty }\cos  (1\text{/}{n}^{2})\text{?}$

**Solution.** The series diverges.

**Hint.** Look at $\lim_{n\to \infty }\cos  (1\text{/}{n}^{2}).$

### Integral Test

In the previous section, we proved that the harmonic series diverges by looking at the sequence of partial sums $\{{S}_{k}\}$ and showing that ${S}_{{2}^{k}}>1+k\text{/}2$ for all positive integers $k.$ In this section we use a different technique to prove the divergence of the harmonic series. This technique is important because it is used to prove the divergence or convergence of many other series. This test, called the *integral test*, compares an infinite sum to an improper integral. It is important to note that this test can only be applied when we are considering a series whose terms are all positive.

To illustrate how the integral test works, use the harmonic series as an example. In Figure 5.11, we depict the harmonic series by sketching a sequence of rectangles with areas $1,1\text{/}2,1\text{/}3,1\text{/}4\text{,}\dots$ along with the function $f(x)=1\text{/}x.$ From the graph, we see that

$$\sum_{n=1}^{k}\frac{1}{n}=1+\frac{1}{2}+\frac{1}{3}+\cdots +\frac{1}{k}>{\int }_{1}^{k+1}\frac{1}{x}dx.$$

Therefore, for each $k,$ the $k\text{th}$ partial sum ${S}_{k}$ satisfies

$${S}_{k}=\sum_{n=1}^{k}\frac{1}{n}>{\int }_{1}^{k+1}\frac{1}{x}dx=\ln  \;x\;{|}_{1}^{k+1}=\ln  (k+1)-\ln  (1)=\ln  (k+1).$$

Since $\lim_{k\to \infty }\ln  (k+1)=\infty ,$ we see that the sequence of partial sums $\{{S}_{k}\}$ is unbounded. Therefore, $\{{S}_{k}\}$ diverges, and, consequently, the series $\sum_{n=1}^{\infty }\frac{1}{n}$ also diverges.

![The sum of the areas of the rectangles is greater than the area between the curve $f(x)=1\text{/}x$ and the $x$-axis for $x\ge 1.$ Since the area bounded by the curve is infinite (as calculated by an improper integral), the sum of the areas of the rectangles is also infinite.](images/CNX_Calc_Figure_09_03_001.jpg)

Now consider the series $\sum_{n=1}^{\infty }1\text{/}{n}^{2}.$ We show how an integral can be used to prove that this series converges. In Figure 5.12, we sketch a sequence of rectangles with areas $1,1\text{/}{2}^{2},1\text{/}{3}^{2}\text{,}\dots$ along with the function $f(x)=1\text{/}{x}^{2}.$ From the graph we see that

$$\sum_{n=1}^{k}\frac{1}{{n}^{2}}=1+\frac{1}{{2}^{2}}+\frac{1}{{3}^{2}}+\cdots +\frac{1}{{k}^{2}}<1+{\int }_{1}^{k}\frac{1}{{x}^{2}}dx.$$

Therefore, for each $k,$ the $k\text{th}$ partial sum ${S}_{k}$ satisfies

$${S}_{k}=\sum_{n=1}^{k}\frac{1}{{n}^{2}}<1+{\int }_{1}^{k}\frac{1}{{x}^{2}}dx=1-{\frac{1}{x}|}_{1}^{k}=1-\frac{1}{k}+1=2-\frac{1}{k}<2.$$

We conclude that the sequence of partial sums $\{{S}_{k}\}$ is bounded. We also see that $\{{S}_{k}\}$ is an increasing sequence:

$${S}_{k}={S}_{k-1}+\frac{1}{{k}^{2}}\;\text{for}\;k\ge 2.$$

Since $\{{S}_{k}\}$ is increasing and bounded, by the Monotone Convergence Theorem, it converges. Therefore, the series $\sum_{n=1}^{\infty }1\text{/}{n}^{2}$ converges.

![The sum of the areas of the rectangles is less than the sum of the area of the first rectangle and the area between the curve $f(x)=1\text{/}{x}^{2}$ and the $x$-axis for $x\ge 1.$ Since the area bounded by the curve is finite, the sum of the areas of the rectangles is also finite.](images/CNX_Calc_Figure_09_03_004.jpg)

We can extend this idea to prove convergence or divergence for many different series. Suppose $\sum_{n=1}^{\infty }{a}_{n}$ is a series with positive terms ${a}_{n}$ such that there exists a continuous, positive, decreasing function $f$ where $f(n)={a}_{n}$ for all positive integers. Then, as in Figure 6.6(a), for any integer $k,$ the $k\text{th}$ partial sum ${S}_{k}$ satisfies

$${S}_{k}={a}_{1}+{a}_{2}+{a}_{3}+\cdots +{a}_{k}<{a}_{1}+{\int }_{1}^{k}f(x)dx<{a}_{1}+{\int }_{1}^{\infty }f(x)dx.$$

Therefore, if ${\int }_{1}^{\infty }f(x)dx$ converges, then the sequence of partial sums $\{{S}_{k}\}$ is bounded. Since $\{{S}_{k}\}$ is an increasing sequence, if it is also a bounded sequence, then by the Monotone Convergence Theorem, it converges. We conclude that if ${\int }_{1}^{\infty }f(x)dx$ converges, then the series $\sum_{n=1}^{\infty }{a}_{n}$ also converges. On the other hand, from Figure 6.6(b), for any integer $k,$ the $k\text{th}$ partial sum ${S}_{k}$ satisfies

$${S}_{k}={a}_{1}+{a}_{2}+{a}_{3}+\cdots +{a}_{k}>{\int }_{1}^{k+1}f(x)dx.$$

If $\lim_{k\to \infty }{\int }_{1}^{k+1}f(x)dx=\infty ,$ then $\{{S}_{k}\}$ is an unbounded sequence and therefore diverges. As a result, the series $\sum_{n=1}^{\infty }{a}_{n}$ also diverges. We conclude that if ${\int }_{1}^{\infty }f(x)dx$ diverges, then $\sum_{n=1}^{\infty }{a}_{n}$ diverges.

![(a) If we can inscribe rectangles inside a region bounded by a curve $y=f(x)$ and the $x$-axis, and the area bounded by those curves for $x\ge 1$ is finite, then the sum of the areas of the rectangles is also finite. (b) If a set of rectangles circumscribes the region bounded by $y=f(x)$ and the $x$ axis for $x\ge 1$ and the region has infinite area, then the sum of the areas of the rectangles is also infinite.](images/CNX_Calc_Figure_09_03_002.jpg)

> **Integral Test.** Suppose $\sum_{n=1}^{\infty }{a}_{n}$ is a series with positive terms ${a}_{n}.$ Suppose there exists a function $f$ and a positive integer $N$ such that the following three conditions are satisfied:
> 1. $f$ is continuous,
> 2. $f$ is decreasing, and
> 3. $f(n)={a}_{n}$ for all integers $n\ge N.$ 
> Then
>   $$\sum_{n=1}^{\infty }{a}_{n}\text{and}{\int }_{N}^{\infty }f(x)dx$$
>   both converge or both diverge (see Figure 6.6).

Although convergence of ${\int }_{N}^{\infty }f(x)dx$ implies convergence of the related series $\sum_{n=1}^{\infty }{a}_{n},$ it does not imply that the value of the integral and the series are the same. They may be different, and often are. For example,

$$\sum_{n=1}^{\infty }{(\frac{1}{e})}^{n}=\frac{1}{e}+{(\frac{1}{e})}^{2}+{(\frac{1}{e})}^{3}+\cdots$$

is a geometric series with initial term $a=1\text{/}e$ and ratio $r=1\text{/}e,$ which converges to

$$\frac{1\text{/}e}{1-(1\text{/}e)}=\frac{1\text{/}e}{(e-1)\text{/}e}=\frac{1}{e-1}.$$

However, the related integral ${\int }_{1}^{\infty }{(1\text{/}e)}^{x}dx$ satisfies

$${\int }_{1}^{\infty }{(\frac{1}{e})}^{x}dx={\int }_{1}^{\infty }{e}^{-x}dx=\lim_{b\to \infty }{\int }_{1}^{b}{e}^{-x}dx=\lim_{b\to \infty }-{e}^{-x}{|}_{1}^{b}=\lim_{b\to \infty }[-{e}^{-b}+{e}^{-1}]=\frac{1}{e}.$$

**Example 5.14.** *Using the Integral Test.* For each of the following series, use the integral test to determine whether the series converges or diverges. Assume that all conditions for the integral test are met.

1. $\sum_{n=1}^{\infty }1\text{/}{n}^{3}$
2. $\sum_{n=1}^{\infty }1\text{/}\sqrt{2n-1}$

**Solution.** 1. Compare
  $$\sum_{n=1}^{\infty }\frac{1}{{n}^{3}}\;\text{and}\;{\int }_{1}^{\infty }\frac{1}{{x}^{3}}dx.$$
  We have
  $${\int }_{1}^{\infty }\frac{1}{{x}^{3}}dx=\lim_{b\to \infty }{\int }_{1}^{b}\frac{1}{{x}^{3}}dx=\lim_{b\to \infty }[-\frac{1}{2{x}^{2}}{|}_{1}^{b}]=\lim_{b\to \infty }[-\frac{1}{2{b}^{2}}+\frac{1}{2}]=\frac{1}{2}.$$
  Thus the integral ${\int }_{1}^{\infty }1\text{/}{x}^{3}dx$ converges, and therefore so does the series
  $$\sum_{n=1}^{\infty }\frac{1}{{n}^{3}}.$$
2. Compare
  $$\sum_{n=1}^{\infty }\frac{1}{\sqrt{2n-1}}\;\text{and}\;{\int }_{1}^{\infty }\frac{1}{\sqrt{2x-1}}dx.$$
  Since
  $$\begin{matrix}{\int }_{1}^{\infty }\frac{1}{\sqrt{2x-1}}dx & =\lim_{b\to \infty }{\int }_{1}^{b}\frac{1}{\sqrt{2x-1}}dx=\lim_{b\to \infty }\sqrt{2x-1}{|}_{1}^{b}\\ & =\lim_{b\to \infty }[\sqrt{2b-1}-1]=\infty ,\end{matrix}$$
  the integral ${\int }_{1}^{\infty }1\text{/}\sqrt{2x-1}\;dx$ diverges, and therefore
  $$\sum_{n=1}^{\infty }\frac{1}{\sqrt{2n-1}}$$
  diverges.

**Checkpoint 5.13.** Use the integral test to determine whether the series $\sum_{n=1}^{\infty }\frac{n}{3{n}^{2}+1}$ converges or diverges.

**Solution.** The series diverges.

**Hint.** Compare to the integral ${\int }_{1}^{\infty }\frac{x}{3{x}^{2}+1}dx.$

### The *p*-Series

The harmonic series $\sum_{n=1}^{\infty }1\text{/}n$ and the series $\sum_{n=1}^{\infty }1\text{/}{n}^{2}$ are both examples of a type of series called a *p*-series.

> **Definition.** For any real number $p,$ the series
> $$\sum_{n=1}^{\infty }\frac{1}{{n}^{p}}$$
> is called a *p*-series.

We know the *p*-series converges if $p=2$ and diverges if $p=1.$ What about other values of $p\text{?}$ In general, it is difficult, if not impossible, to compute the exact value of most $p$-series. However, we can use the tests presented thus far to prove whether a $p$-series converges or diverges.

If $p<0,$ then $1\text{/}{n}^{p}\to \infty ,$ and if $p=0,$ then $1\text{/}{n}^{p}\to 1.$ Therefore, by the divergence test,

$$\sum_{n=1}^{\infty }1\text{/}{n}^{p}\;\text{diverges if}\;p\le 0.$$

If $p>0,$ then $f(x)=1\text{/}{x}^{p}$ is a positive, continuous, decreasing function. Therefore, for $p>0,$ we use the integral test, comparing

$$\sum_{n=1}^{\infty }\frac{1}{{n}^{p}}\;\text{and}\;{\int }_{1}^{\infty }\frac{1}{{x}^{p}}dx.$$

We have already considered the case when $p=1.$ Here we consider the case when $p>0,p\ne 1.$ For this case,

$${\int }_{1}^{\infty }\frac{1}{{x}^{p}}dx=\lim_{b\to \infty }{\int }_{1}^{b}\frac{1}{{x}^{p}}dx=\lim_{b\to \infty }\frac{1}{1-p}{x}^{1-p}{|}_{1}^{b}=\lim_{b\to \infty }\frac{1}{1-p}[{b}^{1-p}-1].$$

Because

$${b}^{1-p}\to 0\;\text{if}\;p>1\;\text{and}\;{b}^{1-p}\to \infty \;\text{if}\;p<1,$$

we conclude that

$${\int }_{1}^{\infty }\frac{1}{{x}^{p}}dx=\begin{cases}\frac{1}{p-1}\;\text{if}\;p>1\\\infty \;\text{if}\;p\le 1\end{cases}$$

Therefore, $\sum_{n=1}^{\infty }1\text{/}{n}^{p}$ converges if $p>1$ and diverges if $0<p<1.$

In summary,

$$\sum_{n=1}^{\infty }\frac{1}{{n}^{p}}\;\begin{cases}\text{converges if}\;p>1\\\text{diverges if}\;p\le 1\end{cases}.$$

**Example 5.15.** *Testing for Convergence of *p*-series.* For each of the following series, determine whether it converges or diverges.

1. $\sum_{n=1}^{\infty }\frac{1}{{n}^{4}}$
2. $\sum_{n=1}^{\infty }\frac{1}{{n}^{2\text{/}3}}$

**Solution.** 1. This is a *p*-series with $p=4>1,$ so the series converges.
2. Since $p=2\text{/}3<1,$ the series diverges.

**Checkpoint 5.14.** Does the series $\sum_{n=1}^{\infty }\frac{1}{{n}^{5\text{/}4}}$ converge or diverge?

**Solution.** The series converges.

**Hint.** $p=5\text{/}4$

### Estimating the Value of a Series

Suppose we know that a series $\sum_{n=1}^{\infty }{a}_{n}$ converges and we want to estimate the sum of that series. Certainly we can approximate that sum using any finite sum $\sum_{n=1}^{N}{a}_{n}$ where $N$ is any positive integer. The question we address here is, for a convergent series $\sum_{n=1}^{\infty }{a}_{n},$ how good is the approximation $\sum_{n=1}^{N}{a}_{n}\text{?}$ More specifically, if we let

$${R}_{N}=\sum_{n=1}^{\infty }{a}_{n}-\sum_{n=1}^{N}{a}_{n}$$

be the remainder when the sum of an infinite series is approximated by the $N\text{th}$ partial sum, how large is ${R}_{N}\text{?}$ For some types of series, we are able to use the ideas from the integral test to estimate ${R}_{N}.$

> **Remainder Estimate from the Integral Test.** Suppose $\sum_{n=1}^{\infty }{a}_{n}$ is a convergent series with positive terms. Suppose there exists a function $f$ satisfying the following three conditions:
> 1. $f$ is continuous,
> 2. $f$ is decreasing, and
> 3. $f(n)={a}_{n}$ for all integers $n\ge 1.$
> Let ${S}_{N}$ be the *N*th partial sum of $\sum_{n=1}^{\infty }{a}_{n}.$ For all positive integers $N,$
> $${S}_{N}+{\int }_{N+1}^{\infty }f(x)dx<\sum_{n=1}^{\infty }{a}_{n}<{S}_{N}+{\int }_{N}^{\infty }f(x)dx.$$
> In other words, the remainder ${R}_{N}=\sum_{n=1}^{\infty }{a}_{n}-{S}_{N}=\sum_{n=N+1}^{\infty }{a}_{n}$ satisfies the following estimate:
> $${\int }_{N+1}^{\infty }f(x)dx<{R}_{N}<{\int }_{N}^{\infty }f(x)dx.$$
> This is known as the *remainder estimate*.

We illustrate Section 5.3 in Figure 5.14. In particular, by representing the remainder ${R}_{N}={a}_{N+1}+{a}_{N+2}+{a}_{N+3}+\cdots$ as the sum of areas of rectangles, we see that the area of those rectangles is bounded above by ${\int }_{N}^{\infty }f(x)dx$ and bounded below by ${\int }_{N+1}^{\infty }f(x)dx.$ In other words,

$${R}_{N}={a}_{N+1}+{a}_{N+2}+{a}_{N+3}+\cdots >{\int }_{N+1}^{\infty }f(x)dx$$

and

$${R}_{N}={a}_{N+1}+{a}_{N+2}+{a}_{N+3}+\cdots <{\int }_{N}^{\infty }f(x)dx.$$

We conclude that

$${\int }_{N+1}^{\infty }f(x)dx<{R}_{N}<{\int }_{N}^{\infty }f(x)dx.$$

Since

$$\sum_{n=1}^{\infty }{a}_{n}={S}_{N}+{R}_{N},$$

where ${S}_{N}$ is the $N\text{th}$ partial sum, we conclude that

$${S}_{N}+{\int }_{N+1}^{\infty }f(x)dx<\sum_{n=1}^{\infty }{a}_{n}<{S}_{N}+{\int }_{N}^{\infty }f(x)dx.$$

![Given a continuous, positive, decreasing function $f$ and a sequence of positive terms ${a}_{n}$ such that ${a}_{n}=f(n)$ for all positive integers $n,$ (a) the areas ${a}_{N+1}+{a}_{N+2}+{a}_{N+3}+\cdots <{\int }_{N}^{\infty }f(x)dx,$ or (b) the areas ${a}_{N+1}+{a}_{N+2}+{a}_{N+3}+\cdots >{\int }_{N+1}^{\infty }f(x)dx.$ Therefore, the integral is either an overestimate or an underestimate of the error.](images/CNX_Calc_Figure_09_03_003_5_15.jpg)

**Example 5.16.** *Estimating the Value of a Series.* Consider the series $\sum_{n=1}^{\infty }1\text{/}{n}^{3}.$

1. Calculate ${S}_{10}=\sum_{n=1}^{10}1\text{/}{n}^{3}$ and estimate the error.
2. Determine the least value of $N$ necessary such that ${S}_{N}$ will estimate $\sum_{n=1}^{\infty }1\text{/}{n}^{3}$ to within $0.001.$

**Solution.** 1. Using a calculating utility, we have
  $${S}_{10}=1+\frac{1}{{2}^{3}}+\frac{1}{{3}^{3}}+\frac{1}{{4}^{3}}+\cdots +\frac{1}{{10}^{3}}\approx 1.19753.$$
  By the remainder estimate, we know
  $${R}_{N}<{\int }_{N}^{\infty }\frac{1}{{x}^{3}}dx.$$
  We have
  $${\int }_{10}^{\infty }\frac{1}{{x}^{3}}dx=\lim_{b\to \infty }{\int }_{10}^{b}\frac{1}{{x}^{3}}dx=\lim_{b\to \infty }[-\frac{1}{2{x}^{2}}{]}_{N}^{b}=\lim_{b\to \infty }[-\frac{1}{2{b}^{2}}+\frac{1}{2{N}^{2}}]=\frac{1}{2{N}^{2}}.$$
  Therefore, the error is ${R}_{10}<1\text{/}2{(10)}^{2}=0.005.$
2. Find $N$ such that ${R}_{N}<0.001.$ In part a. we showed that ${R}_{N}<1\text{/}\left( 2{N}^{2} \right).$ Therefore, the remainder ${R}_{N}<0.001$ as long as $1\text{/}\left( 2{N}^{2} \right)<0.001.$ That is, we need $2{N}^{2}>1000.$ Solving this inequality for $N,$ we see that we need $N>22.36.$ To ensure that the remainder is within the desired amount, we need to round up to the nearest integer. Therefore, the minimum necessary value is $N=23.$

**Checkpoint 5.15.** For $\sum_{n=1}^{\infty }\frac{1}{{n}^{4}},$ calculate ${S}_{5}$ and estimate the error ${R}_{5}.$

**Solution.** ${S}_{5}\approx 1.09035,$ ${R}_{5}<0.00267$

**Hint.** Use the remainder estimate ${R}_{N}<{\int }_{N}^{\infty }1\text{/}{x}^{4}dx.$

### Key Concepts

- If $\lim_{n\to \infty }{a}_{n}\ne 0,$ then the series $\sum_{n=1}^{\infty }{a}_{n}$ diverges.
- If $\lim_{n\to \infty }{a}_{n}=0,$ the series $\sum_{n=1}^{\infty }{a}_{n}$ may converge or diverge.
- If $\sum_{n=1}^{\infty }{a}_{n}$ is a series with positive terms ${a}_{n}$ and $f$ is a continuous, decreasing function such that $f(n)={a}_{n}$ for all positive integers $n,$ then
  $$\sum_{n=1}^{\infty }{a}_{n}\text{and}{\int }_{1}^{\infty }f(x)dx$$
  either both converge or both diverge. Furthermore, if $\sum_{n=1}^{\infty }{a}_{n}$ converges, then the $N\text{th}$ partial sum approximation ${S}_{N}$ is accurate up to an error ${R}_{N}$ where ${\int }_{N+1}^{\infty }f(x)dx<{R}_{N}<{\int }_{N}^{\infty }f(x)dx.$
- The *p*-series $\sum_{n=1}^{\infty }1\text{/}{n}^{p}$ converges if $p>1$ and diverges if $p\le 1.$

### Key Equations

|  |  |
|---|---|
| **Divergence test** | $\text{If}\;{a}_{n}\nrightarrow  0\;\text{as}\;n\to \infty ,\sum_{n=1}^{\infty }{a}_{n}\;\text{diverges}.$ |
| ***p*-series** | $\sum_{n=1}^{\infty }\frac{1}{{n}^{p}}\begin{cases}\text{converges if}\;p>1\\\text{diverges if}\;p\le 1\end{cases}$ |
| **Remainder estimate from the integral test** | ${\int }_{N+1}^{\infty }f(x)dx<{R}_{N}<{\int }_{N}^{\infty }f(x)dx$ |

### Exercises

For each of the following series, if the divergence test applies, either state that $\lim_{n\to \infty }{a}_{n}$ does not exist or find $\lim_{n\to \infty }{a}_{n}.$ If the divergence test does not apply, state why.

**1.** ${a}_{n}=\frac{n}{n+2}$

**2.** ${a}_{n}=\frac{n}{5{n}^{2}-3}$

**Solution.** $\lim_{n\to \infty }{a}_{n}=0.$ Divergence test does not apply.

**3.** ${a}_{n}=\frac{n}{\sqrt{3{n}^{2}+2n+1}}$

**4.** ${a}_{n}=\frac{(2n+1)(n-1)}{{(n+1)}^{2}}$

**Solution.** $\lim_{n\to \infty }{a}_{n}=2.$ Series diverges.

**5.** ${a}_{n}=\frac{{(2n+1)}^{2n}}{{(3{n}^{2}+1)}^{n}}$

**6.** ${a}_{n}=\frac{{2}^{n}}{{3}^{n\text{/}2}}$

**Solution.** $\lim_{n\to \infty }{a}_{n}=\infty$ (does not exist). Series diverges.

**7.** ${a}_{n}=\frac{{2}^{n}+{3}^{n}}{{10}^{n\text{/}2}}$

**8.** ${a}_{n}={e}^{-2\text{/}n}$

**Solution.** $\lim_{n\to \infty }{a}_{n}=1.$ Series diverges.

**9.** ${a}_{n}=\cos  \;n$

**10.** ${a}_{n}=\tan  \;n$

**Solution.** $\lim_{n\to \infty }{a}_{n}$ does not exist. Series diverges.

**11.** ${a}_{n}=\frac{1-{\cos  }^{2}(1\text{/}n)}{{\sin  }^{2}(2\text{/}n)}$

**12.** ${a}_{n}={(1-\frac{1}{n})}^{2n}$

**Solution.** $\lim_{n\to \infty }{a}_{n}=1\text{/}{e}^{2}.$ Series diverges.

**13.** ${a}_{n}=\frac{\ln  \;n}{n}$

**14.** ${a}_{n}=\frac{{(\ln  \;n)}^{2}}{\sqrt{n}}$

**Solution.** $\lim_{n\to \infty }{a}_{n}=0.$ Divergence test does not apply.

State whether the given $p$-series converges.

**15.** $\sum_{n=1}^{\infty }\frac{1}{\sqrt{n}}$

**16.** $\sum_{n=1}^{\infty }\frac{1}{n\sqrt{n}}$

**Solution.** Series converges, $p>1.$

**17.** $\sum_{n=1}^{\infty }\frac{1}{\sqrt[3]{{n}^{2}}}$

**18.** $\sum_{n=1}^{\infty }\frac{1}{\sqrt[3]{{n}^{4}}}$

**Solution.** Series converges, $p=4\text{/}3>1.$

**19.** $\sum_{n=1}^{\infty }\frac{{n}^{e}}{{n}^{pi}}$

**20.** $\sum_{n=1}^{\infty }\frac{{n}^{pi}}{{n}^{2e}}$

**Solution.** Series converges, $p=2e-pi>1.$

Use the integral test to determine whether the following sums converge.

**21.** $\sum_{n=1}^{\infty }\frac{1}{\sqrt{n+5}}$

**22.** $\sum_{n=1}^{\infty }\frac{1}{\sqrt[3]{n+5}}$

**Solution.** Series diverges by comparison with ${\int }_{1}^{\infty }\frac{dx}{{(x+5)}^{1\text{/}3}}.$

**23.** $\sum_{n=2}^{\infty }\frac{1}{n\;\ln  \;n}$

**24.** $\sum_{n=1}^{\infty }\frac{n}{1+{n}^{2}}$

**Solution.** Series diverges by comparison with ${\int }_{1}^{\infty }\frac{x}{1+{x}^{2}}dx.$

**25.** $\sum_{n=1}^{\infty }\frac{{e}^{n}}{1+{e}^{2n}}$

**26.** $\sum_{n=1}^{\infty }\frac{2n}{1+{n}^{4}}$

**Solution.** Series converges by comparison with ${\int }_{1}^{\infty }\frac{2x}{1+{x}^{4}}dx.$

**27.** $\sum_{n=2}^{\infty }\frac{1}{n\;{\ln  }^{2}n}$

Express the following sums as $p$-series and determine whether each converges.

**28.** $\sum_{n=1}^{\infty }{2}^{-\ln  \;n}$ (*Hint:* ${2}^{-\ln  \;n}=1\text{/}{n}^{\ln  \;2}$.)

**Solution.** ${2}^{-\ln  \;n}=1\text{/}{n}^{\ln  \;2}.$ Since $\ln  \;2<1,$ diverges by $p$-series.

**29.** $\sum_{n=1}^{\infty }{3}^{-\ln  \;n}$ (*Hint:* ${3}^{-\ln  \;n}=1\text{/}{n}^{\ln  \;3}$.)

**30.** $\sum_{n=1}^{\infty }n{2}^{-2\;\ln  \;n}$

**Solution.** ${2}^{-2\;\ln  \;n}=1\text{/}{n}^{2\;\ln  \;2}.$ Since $2\;\ln  \;2-1<1,$ diverges by $p$-series.

**31.** $\sum_{n=1}^{\infty }n{3}^{-2\;\ln  \;n}$

Use the estimate ${R}_{N}\le {\int }_{N}^{\infty }f(t)dt$ to find a bound for the remainder ${R}_{N}=\sum_{n=1}^{\infty }{a}_{n}-\sum_{n=1}^{N}{a}_{n}$ where ${a}_{n}=f(n).$

**32.** $\sum_{n=1}^{1000}\frac{1}{{n}^{2}}$

**Solution.** ${R}_{1000}\le {\int }_{1000}^{\infty }\frac{dt}{{t}^{2}}=-\frac{1}{t}{|}_{1000}^{\infty }=0.001$

**33.** $\sum_{n=1}^{1000}\frac{1}{{n}^{3}}$

**34.** $\sum_{n=1}^{1000}\frac{1}{1+{n}^{2}}$

**Solution.** ${R}_{1000}\le {\int }_{1000}^{\infty }\frac{dt}{1+{t}^{2}}={\tan  }^{-1}\infty -{\tan  }^{-1}(1000)=pi\text{/}2-{\tan  }^{-1}(1000)\approx 0.000999$

**35.** $\sum_{n=1}^{100}n\text{/}{2}^{n}$

**[T]** Find the minimum value of $N$ such that the remainder estimate ${\int }_{N+1}^{\infty }f<{R}_{N}<{\int }_{N}^{\infty }f$ guarantees that $\sum_{n=1}^{N}{a}_{n}$ estimates $\sum_{n=1}^{\infty }{a}_{n},$ accurate to within the given error.

**36.** ${a}_{n}=\frac{1}{{n}^{2}},$ error $<{10}^{-4}$

**Solution.** ${R}_{N}<{\int }_{N}^{\infty }\frac{dx}{{x}^{2}}=1\text{/}N,N>{10}^{4}$

**37.** ${a}_{n}=\frac{1}{{n}^{1.1}},$ error $<{10}^{-4}$

**38.** ${a}_{n}=\frac{1}{{n}^{1.01}},$ error $<{10}^{-4}$

**Solution.** ${R}_{N}<{\int }_{N}^{\infty }\frac{dx}{{x}^{1.01}}=100{N}^{-0.01},N>{10}^{600}$

**39.** ${a}_{n}=\frac{1}{n\;{\ln  }^{2}n},$ error $<{10}^{-3}$

**40.** ${a}_{n}=\frac{1}{1+{n}^{2}},$ error $<{10}^{-3}$

**Solution.** ${R}_{N}<{\int }_{N}^{\infty }\frac{dx}{1+{x}^{2}}=pi\text{/}2-{\tan  }^{-1}(N),N>\tan  (pi\text{/}2-{10}^{-3})\approx 1000$

In the following exercises, find a value of $N$ such that ${R}_{N}$ is smaller than the desired error. Compute the corresponding sum $\sum_{n=1}^{N}{a}_{n}$ and compare it to the given estimate of the infinite series.

**41.** ${a}_{n}=\frac{1}{{n}^{11}},$ error $<{10}^{-4},$ $\sum_{n=1}^{\infty }\frac{1}{{n}^{11}}=1.000494\dots$

**42.** ${a}_{n}=\frac{1}{{e}^{n}},$ error $<{10}^{-5},$ $\sum_{n=1}^{\infty }\frac{1}{{e}^{n}}=\frac{1}{e-1}=0.581976\dots$

**Solution.** ${R}_{N}<{\int }_{N}^{\infty }\frac{dx}{{e}^{x}}={e}^{-N},N>5\;\ln  \;(10),$ okay if $N=12;\sum_{n=1}^{12}{e}^{-n}=0.581973....$ Estimate agrees with $1\text{/}(e-1)$ to five decimal places.

**43.** ${a}_{n}=\frac{n}{{e}^{{n}^{2}}},$ error $<{10}^{-5},$ $\sum_{n=1}^{\infty }n\text{/}{e}^{{n}^{2}}=0.40488139857\dots$

**44.** ${a}_{n}=1\text{/}{n}^{4},$ error $<{10}^{-4},$ $\sum_{n=1}^{\infty }1\text{/}{n}^{4}={pi}^{4}\text{/}90=1.08232...$

**Solution.** ${R}_{N}<{\int }_{N}^{\infty }dx\text{/}{x}^{4}=1\text{/}3{N}^{3},N>{({10}^{4}/3)}^{1\text{/}3},$ okay if $N=15;$

$\sum_{n=1}^{15}1\text{/}{n}^{4}=1.08226\dots .$ Estimate agrees with the sum to three decimal places.

**45.** ${a}_{n}=1\text{/}{n}^{6},$ error $<{10}^{-6},$ $\sum_{n=1}^{\infty }1\text{/}{n}^{6}={pi}^{6}\text{/}945=1.01734306...,$

**46.** Find the limit as $n\to \infty$ of $\frac{1}{n}+\frac{1}{n+1}+\cdots +\frac{1}{2n}.$ (*Hint:* Compare to ${\int }_{n}^{2n}\frac{1}{t}dt.\text{)}$

**Solution.** $\ln  (2)$

**47.** Find the limit as $n\to \infty$ of $\frac{1}{n}+\frac{1}{n+1}+\cdots +\frac{1}{3n}$

The next few exercises are intended to give a sense of applications in which partial sums of the harmonic series arise.

**48.** In certain applications of probability, such as the so-called Watterson estimator for predicting mutation rates in population genetics, it is important to have an accurate estimate of the number ${H}_{k}=(1+\frac{1}{2}+\frac{1}{3}+\cdots +\frac{1}{k}).$ Recall that ${T}_{k}={H}_{k}-\ln  \;k$ is decreasing. Compute $T=\lim_{k\to \infty }{T}_{k}$ to four decimal places. (*Hint:* $\frac{1}{k+1}<{\int }_{k}^{k+1}\frac{1}{x}dx$.)

**Solution.** $T=0.5772...$

**49.** **[T]** Complete sampling with replacement, sometimes called the *coupon collector’s problem*, is phrased as follows: Suppose you have $N$ unique items in a bin. At each step, an item is chosen at random, identified, and put back in the bin. The problem asks what is the expected number of steps $E(N)$ that it takes to draw each unique item at least once. It turns out that $E(N)=N$. ${H}_{N}=N(1+\frac{1}{2}+\frac{1}{3}+\cdots +\frac{1}{N})$. Find $E(N)$ for $N=10,20,\text{and}\;50$.

**50.** **[T]** The simplest way to shuffle cards is to take the top card and insert it at a random place in the deck, called top random insertion, and then repeat. We will consider a deck to be randomly shuffled once enough top random insertions have been made that the card originally at the bottom has reached the top and then been randomly inserted. If the deck has $n$ cards, then the probability that the insertion will be below the card initially at the bottom (call this card $B)$ is $1\text{/}n.$ Thus the expected number of top random insertions before $B$ is no longer at the bottom is *n*. Once one card is below $B,$ there are two places below $B$ and the probability that a randomly inserted card will fall below $B$ is $2\text{/}n.$ The expected number of top random insertions before this happens is $n\text{/}2.$ The two cards below $B$ are now in random order. Continuing this way, find a formula for the expected number of top random insertions needed to consider the deck to be randomly shuffled.

**Solution.** The expected number of random insertions to get $B$ to the top is $n+n\text{/}2+n\text{/}3+\cdots +n\text{/}(n-1).$ Then one more insertion puts $B$ back in at random. Thus, the expected number of shuffles to randomize the deck is $n(1+1\text{/}2+\cdots +1\text{/}n).$

**51.** Suppose a scooter can travel $100$ km on a full tank of fuel. Assuming that fuel can be transferred from one scooter to another but can only be carried in the tank, present a procedure that will enable one of the scooters to travel $100{H}_{N}$ km, where ${H}_{N}=1+1\text{/}2+\cdots +1\text{/}N.$

**52.** Show that for the remainder estimate to apply on $[N,\infty )$ it is sufficient that $f(x)$ be decreasing on $[N,\infty ),$ but $f$ need not be decreasing on $[1,\infty ).$

**Solution.** Set ${b}_{n}={a}_{n+N}$ and $g(t)=f(t+N)$ such that $f$ is decreasing on $[t,\infty ).$

**53.** **[T]** Use the remainder estimate and integration by parts to approximate $\sum_{n=1}^{\infty }n\text{/}{e}^{n}$ within an error smaller than $0.0001.$

**54.** Does $\sum_{n=2}^{\infty }\frac{1}{n{(\ln  \;n)}^{p}}$ converge if $p$ is large enough? If so, for which $p\text{?}$

**Solution.** The series converges for $p>1$ by integral test using change of variable.

**55.** **[T]** Suppose a computer can sum one million terms per second of the divergent series $\sum_{n=1}^{N}\frac{1}{n}.$ Use the integral test to approximate how many seconds it will take to add up enough terms for the partial sum to exceed $100.$

**56.** **[T]** A fast computer can sum one million terms per second of the divergent series $\sum_{n=2}^{N}\frac{1}{n\;\ln  \;n}.$ Use the integral test to approximate how many seconds it will take to add up enough terms for the partial sum to exceed $100.$

**Solution.** $N={e}^{{e}^{100}}\approx {e}^{{10}^{43}}$ terms are needed.

### Key Terms

- **divergence test** — if $\lim_{n\to \infty }{a}_{n}\ne 0,$ then the series $\sum_{n=1}^{\infty }{a}_{n}$ diverges
- **integral test** — for a series $\sum_{n=1}^{\infty }{a}_{n}$ with positive terms ${a}_{n},$ if there exists a continuous, decreasing function $f$ such that $f(n)={a}_{n}$ for all positive integers $n,$ then 
$\sum_{n=1}^{\infty }{a}_{n}\text{and}{\int }_{1}^{\infty }f(x)dx$ 
either both converge or both diverge
- ***p*-series** — a series of the form $\sum_{n=1}^{\infty }1\text{/}{n}^{p}$
- **remainder estimate** — for a series $\sum_{n=1}^{\infty }{a}_{n}$ with positive terms ${a}_{n}$ and a continuous, decreasing function $f$ such that $f(n)={a}_{n}$ for all positive integers $n,$ the remainder ${R}_{N}=\sum_{n=1}^{\infty }{a}_{n}-\sum_{n=1}^{N}{a}_{n}$ satisfies the following estimate: 
${\int }_{N+1}^{\infty }f(x)dx<{R}_{N}<{\int }_{N}^{\infty }f(x)dx$


## 5.4. Comparison Tests


**Learning Objectives.**

- Use the comparison test to test a series for convergence.
- Use the limit comparison test to determine convergence of a series.

We have seen that the integral test allows us to determine the convergence or divergence of a series by comparing it to a related improper integral. In this section, we show how to use comparison tests to determine the convergence or divergence of a series by comparing it to a series whose convergence or divergence is known. Typically these tests are used to determine convergence of series that are similar to geometric series or *p*-series.

### Comparison Test

In the preceding two sections, we discussed two large classes of series: geometric series and *p*-series. We know exactly when these series converge and when they diverge. Here we show how to use the convergence or divergence of these series to prove convergence or divergence for other series, using a method called the *comparison test*.

For example, consider the series

$$\sum_{n=1}^{\infty }\frac{1}{{n}^{2}+1}.$$

This series looks similar to the convergent series

$$\sum_{n=1}^{\infty }\frac{1}{{n}^{2}}.$$

Since the terms in each of the series are positive, the sequence of partial sums for each series is monotone increasing. Furthermore, since

$$0<\frac{1}{{n}^{2}+1}<\frac{1}{{n}^{2}}$$

for all positive integers $n,$ the $k\text{th}$ partial sum ${S}_{k}$ of $\sum_{n=1}^{\infty }\frac{1}{{n}^{2}+1}$ satisfies

$${S}_{k}=\sum_{n=1}^{k}\frac{1}{{n}^{2}+1}<\sum_{n=1}^{k}\frac{1}{{n}^{2}}<\sum_{n=1}^{\infty }\frac{1}{{n}^{2}}.$$

(See Figure 5.15(a) and Section 5.4.) Since the series on the right converges, the sequence $\{{S}_{k}\}$ is bounded above. We conclude that $\{{S}_{k}\}$ is a monotone increasing sequence that is bounded above. Therefore, by the Monotone Convergence Theorem, $\{{S}_{k}\}$ converges, and thus

$$\sum_{n=1}^{\infty }\frac{1}{{n}^{2}+1}$$

converges.

Similarly, consider the series

$$\sum_{n=1}^{\infty }\frac{1}{n-1\text{/}2}.$$

This series looks similar to the divergent series

$$\sum_{n=1}^{\infty }\frac{1}{n}.$$

The sequence of partial sums for each series is monotone increasing and

$$\frac{1}{n-1\text{/}2}>\frac{1}{n}>0$$

for every positive integer $n.$ Therefore, the $k\text{th}$ partial sum ${S}_{k}$ of $\sum_{n=1}^{\infty }\frac{1}{n-1\text{/}2}$ satisfies

$${S}_{k}=\sum_{n=1}^{k}\frac{1}{n-1\text{/}2}>\sum_{n=1}^{k}\frac{1}{n}.$$

(See Figure 5.15(b) and Section 5.4.) Since the series $\sum_{n=1}^{\infty }1\text{/}n\;$ diverges to infinity, the sequence of partial sums $\sum_{n=1}^{k}1\text{/}n$ is unbounded. Consequently, $\{{S}_{k}\}$ is an unbounded sequence, and therefore diverges. We conclude that

$$\sum_{n=1}^{\infty }\frac{1}{n-1\text{/}2}\;$$

diverges.

![(a) Each of the partial sums for the given series is less than the corresponding partial sum for the converging $p-\text{series}.$ (b) Each of the partial sums for the given series is greater than the corresponding partial sum for the diverging harmonic series.](images/CNX_Calc_Figure_09_04_001.jpg)

| $k$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ |
|---|---|---|---|---|---|---|---|---|
| $\sum_{n=1}^{k}\frac{1}{{n}^{2}+1}$ | $0.5$ | $0.7$ | $0.8$ | $0.8588$ | $0.8973$ | $0.9243$ | $0.9443$ | $0.9597$ |
| $\sum_{n=1}^{k}\frac{1}{{n}^{2}}$ | $1$ | $\begin{matrix}1.25\end{matrix}$ | $1.3611$ | $1.4236$ | $1.4636$ | $1.4914$ | $1.5118$ | $1.5274$ |

| $k$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ |
|---|---|---|---|---|---|---|---|---|
| $\sum_{n=1}^{k}\frac{1}{n-1\text{/}2}$ | $2$ | $2.6667$ | $3.0667$ | $3.3524$ | $3.5746$ | $3.7564$ | $3.9103$ | $4.0436$ |
| $\sum_{n=1}^{k}\frac{1}{n}$ | $1$ | $1.5$ | $\begin{matrix}1.8333\end{matrix}$ | $2.0933$ | $2.2833$ | $2.45$ | $2.5929$ | $2.7179$ |

> **Comparison Test.**
> 1. Suppose there exists an integer $N$ such that $0\le {a}_{n}\le {b}_{n}$ for all $n\ge N.$ If $\sum_{n=1}^{\infty }{b}_{n}$ converges, then $\sum_{n=1}^{\infty }{a}_{n}$ converges.
> 2. Suppose there exists an integer $N$ such that ${a}_{n}\ge {b}_{n}\ge 0$ for all $n\ge N.$ If $\sum_{n=1}^{\infty }{b}_{n}$ diverges, then $\sum_{n=1}^{\infty }{a}_{n}$ diverges.

#### Proof

We prove part i. The proof of part ii. is the contrapositive of part i. Let $\{{S}_{k}\}$ be the sequence of partial sums associated with $\sum_{n=1}^{\infty }{a}_{n},$ and let $L=\sum_{n=1}^{\infty }{b}_{n}.$ Since the terms ${a}_{n}\ge 0,$

$${S}_{k}={a}_{1}+{a}_{2}+\cdots +{a}_{k}\le {a}_{1}+{a}_{2}+\cdots +{a}_{k}+{a}_{k+1}={S}_{k+1}.$$

Therefore, the sequence of partial sums is increasing. Further, since ${a}_{n}\le {b}_{n}$ for all $n\ge N,$ then

$$\sum_{n=N}^{k}{a}_{n}\le \sum_{n=N}^{k}{b}_{n}\le \sum_{n=1}^{\infty }{b}_{n}=L.$$

Therefore, for all $k\ge 1,$

$${S}_{k}=({a}_{1}+{a}_{2}+\cdots +{a}_{N-1})+\sum_{n=N}^{k}{a}_{n}\le ({a}_{1}+{a}_{2}+\cdots +{a}_{N-1})+L.$$

Since ${a}_{1}+{a}_{2}+\cdots +{a}_{N-1}$ is a finite number, we conclude that the sequence $\{{S}_{k}\}$ is bounded above. Therefore, $\{{S}_{k}\}$ is an increasing sequence that is bounded above. By the Monotone Convergence Theorem, we conclude that $\{{S}_{k}\}$ converges, and therefore the series $\sum_{n=1}^{\infty }{a}_{n}$ converges.

□

To use the comparison test to determine the convergence or divergence of a series $\sum_{n=1}^{\infty }{a}_{n},$ it is necessary to find a suitable series with which to compare it. Since we know the convergence properties of geometric series and *p*-series, these series are often used. If there exists an integer $N$ such that for all $n\ge N,$ each term ${a}_{n}$ is less than each corresponding term of a known convergent series, then $\sum_{n=1}^{\infty }{a}_{n}$ converges. Similarly, if there exists an integer $N$ such that for all $n\ge N,$ each term ${a}_{n}$ is greater than each corresponding term of a known divergent series, then $\sum_{n=1}^{\infty }{a}_{n}$ diverges.

**Example 5.17.** *Using the Comparison Test.* For each of the following series, use the comparison test to determine whether the series converges or diverges.

1. $\sum_{n=1}^{\infty }\frac{1}{{n}^{3}+3n+1}$
2. $\sum_{n=1}^{\infty }\frac{1}{{2}^{n}+1}$
3. $\sum_{n=2}^{\infty }\frac{1}{\ln  (n)}$

**Solution.** 1. Compare to $\sum_{n=1}^{\infty }\frac{1}{{n}^{3}}$ Since $\sum_{n=1}^{\infty }\frac{1}{{n}^{3}}$ is a *p*-series with $p=3,$ it converges. Further,
  $$\frac{1}{{n}^{3}+3n+1}<\frac{1}{{n}^{3}}$$
  for every positive integer $n.$ Therefore, we can conclude that $\sum_{n=1}^{\infty }\frac{1}{{n}^{3}+3n+1}$ converges.
2. Compare to $\sum_{n=1}^{\infty }{(\frac{1}{2})}^{n}.$ Since $\sum_{n=1}^{\infty }{(\frac{1}{2})}^{n}$ is a geometric series with $r=1\text{/}2$ and $|1\text{/}2|<1,$ it converges. Also,
  $$\frac{1}{{2}^{n}+1}<\frac{1}{{2}^{n}}$$
  for every positive integer $n.$ Therefore, we see that $\sum_{n=1}^{\infty }\frac{1}{{2}^{n}+1}$ converges.
3. Compare to $\sum_{n=2}^{\infty }\frac{1}{n}.$ Since
  $$\frac{1}{\ln  (n)}>\frac{1}{n}$$
  for every integer $n\ge 2$ and $\sum_{n=2}^{\infty }1\text{/}n$ diverges, we have that $\sum_{n=2}^{\infty }\frac{1}{\ln  (n)}$ diverges.

**Checkpoint 5.16.** Use the comparison test to determine if the series $\sum_{n=1}^{\infty }\frac{n}{{n}^{3}+n+1}$ converges or diverges.

**Solution.** The series converges.

**Hint.** Find a value $p$ such that $\frac{n}{{n}^{3}+n+1}\le \frac{1}{{n}^{p}}.$

### Limit Comparison Test

The comparison test works nicely if we can find a comparable series satisfying the hypothesis of the test. However, sometimes finding an appropriate series can be difficult. Consider the series

$$\sum_{n=2}^{\infty }\frac{1}{{n}^{2}-1}.$$

It is natural to compare this series with the convergent series

$$\sum_{n=2}^{\infty }\frac{1}{{n}^{2}}.$$

However, this series does not satisfy the hypothesis necessary to use the comparison test because

$$\frac{1}{{n}^{2}-1}>\frac{1}{{n}^{2}}$$

for all integers $n\ge 2.$ Although we could look for a different series with which to compare $\sum_{n=2}^{\infty }1\text{/}({n}^{2}-1),$ instead we show how we can use the *limit comparison test* to compare

$$\sum_{n=2}^{\infty }\frac{1}{{n}^{2}-1}\;\text{and}\;\sum_{n=2}^{\infty }\frac{1}{{n}^{2}}.$$

Let us examine the idea behind the limit comparison test. Consider two series $\sum_{n=1}^{\infty }{a}_{n}$ and $\sum_{n=1}^{\infty }{b}_{n}.$ with positive terms ${a}_{n}\;\text{and}\;{b}_{n}$ and evaluate

$$\lim_{n\to \infty }\frac{{a}_{n}}{{b}_{n}}.$$

If

$$\lim_{n\to \infty }\frac{{a}_{n}}{{b}_{n}}=L\ne 0,$$

then, for $n$ sufficiently large, ${a}_{n}\approx L{b}_{n}.$ Therefore, either both series converge or both series diverge. For the series $\sum_{n=2}^{\infty }1\text{/}({n}^{2}-1)$ and $\sum_{n=2}^{\infty }1\text{/}{n}^{2},$ we see that

$$\lim_{n\to \infty }\frac{1\text{/}({n}^{2}-1)}{1\text{/}{n}^{2}}=\lim_{n\to \infty }\;\frac{{n}^{2}}{{n}^{2}-1}=1.$$

Since $\sum_{n=2}^{\infty }1\text{/}{n}^{2}$ converges, we conclude that

$$\sum_{n=2}^{\infty }\frac{1}{{n}^{2}-1}\;$$

converges.

The limit comparison test can be used in two other cases. Suppose

$$\lim_{n\to \infty }\frac{{a}_{n}}{{b}_{n}}=0.$$

In this case, $\{{a}_{n}\text{/}{b}_{n}\}$ is a bounded sequence. As a result, there exists a constant $M$ such that ${a}_{n}\le M{b}_{n}.$ Therefore, if $\sum_{n=1}^{\infty }{b}_{n}$ converges, then $\sum_{n=1}^{\infty }{a}_{n}$ converges. On the other hand, suppose

$$\lim_{n\to \infty }\frac{{a}_{n}}{{b}_{n}}=\infty .$$

In this case, $\{{a}_{n}\text{/}{b}_{n}\}$ is an unbounded sequence. Therefore, for every constant $M$ there exists an integer $N$ such that ${a}_{n}\ge M{b}_{n}$ for all $n\ge N.$ Therefore, if $\sum_{n=1}^{\infty }{b}_{n}$ diverges, then $\sum_{n=1}^{\infty }{a}_{n}$ diverges as well.

> **Limit Comparison Test.** Let ${a}_{n},\;{b}_{n}\ge 0$ for all $n\ge 1.$
> 1. If $\lim_{n\to \infty }{a}_{n}\text{/}{b}_{n}=L\ne 0,$ then $\sum_{n=1}^{\infty }{a}_{n}$ and $\sum_{n=1}^{\infty }{b}_{n}$ both converge or both diverge.
> 2. If $\lim_{n\to \infty }{a}_{n}\text{/}{b}_{n}=0$ and $\sum_{n=1}^{\infty }{b}_{n}$ converges, then $\sum_{n=1}^{\infty }{a}_{n}$ converges.
> 3. If $\lim_{n\to \infty }{a}_{n}\text{/}{b}_{n}=\infty$ and $\sum_{n=1}^{\infty }{b}_{n}$ diverges, then $\sum_{n=1}^{\infty }{a}_{n}$ diverges.

Note that if ${a}_{n}\text{/}{b}_{n}\to 0$ and $\sum_{n=1}^{\infty }{b}_{n}$ diverges, the limit comparison test gives no information. Similarly, if ${a}_{n}\text{/}{b}_{n}\to \infty$ and $\sum_{n=1}^{\infty }{b}_{n}$ converges, the test also provides no information. For example, consider the two series $\sum_{n=1}^{\infty }1\text{/}\sqrt{n}$ and $\sum_{n=1}^{\infty }1\text{/}{n}^{2}.$ These series are both *p*-series with $p=1\text{/}2$ and $p=2,$ respectively. Since $p=1\text{/}2<1,$ the series $\sum_{n=1}^{\infty }1\text{/}\sqrt{n}$ diverges. On the other hand, since $p=2>1,$ the series $\sum_{n=1}^{\infty }1\text{/}{n}^{2}$ converges. However, suppose we attempted to apply the limit comparison test, using the convergent $p-\text{series}$ $\sum_{n=1}^{\infty }1\text{/}{n}^{3}$ as our comparison series. First, we see that

$$\frac{1\text{/}\sqrt{n}}{1\text{/}{n}^{3}}=\frac{{n}^{3}}{\sqrt{n}}={n}^{5\text{/}2}\to \infty \;\text{as}\;n\to \infty .$$

Similarly, we see that

$$\frac{1\text{/}{n}^{2}}{1\text{/}{n}^{3}}=n\to \infty \;\text{as}\;n\to \infty .$$

Therefore, if ${a}_{n}\text{/}{b}_{n}\to \infty$ when $\sum_{n=1}^{\infty }{b}_{n}$ converges, we do not gain any information on the convergence or divergence of $\sum_{n=1}^{\infty }{a}_{n}.$

**Example 5.18.** *Using the Limit Comparison Test.* For each of the following series, use the limit comparison test to determine whether the series converges or diverges. If the test does not apply, say so.

1. $\sum_{n=1}^{\infty }\frac{1}{\sqrt{n}+1}$
2. $\sum_{n=1}^{\infty }\frac{{2}^{n}+1}{{3}^{n}}$
3. $\sum_{n=1}^{\infty }\frac{\ln  (n)}{{n}^{2}}$

**Solution.** 1. Compare this series to $\sum_{n=1}^{\infty }\frac{1}{\sqrt{n}}.$ Calculate
  $$\lim_{n\to \infty }\;\frac{1\text{/}(\sqrt{n}+1)}{1\text{/}\sqrt{n}}=\lim_{n\to \infty }\begin{matrix}\frac{\sqrt{n}}{\sqrt{n}+1}\\\;\end{matrix}=\lim_{n\to \infty }\;\frac{1}{1+1\text{/}\sqrt{n}}=1.$$
  By the limit comparison test, since $\sum_{n=1}^{\infty }\frac{1}{\sqrt{n}}$ diverges, then $\sum_{n=1}^{\infty }\frac{1}{\sqrt{n}+1}$ diverges.
2. Compare this series to $\sum_{n=1}^{\infty }{(\frac{2}{3})}^{n}.$ We see that
  $$\lim_{n\to \infty }\frac{({2}^{n}+1)\text{/}{3}^{n}}{{2}^{n}\text{/}{3}^{n}}=\lim_{n\to \infty }\frac{{2}^{n}+1}{{3}^{n}}\cdot  \frac{{3}^{n}}{{2}^{n}}=\lim_{n\to \infty }\frac{{2}^{n}+1}{{2}^{n}}=\lim_{n\to \infty }[1+{(\frac{1}{2})}^{n}]=1.$$
  Therefore,
  $$\lim_{n\to \infty }\frac{({2}^{n}+1)\text{/}{3}^{n}}{{2}^{n}\text{/}{3}^{n}}=1.$$
  Since $\sum_{n=1}^{\infty }{(\frac{2}{3})}^{n}$ converges, we conclude that $\sum_{n=1}^{\infty }\frac{{2}^{n}+1}{{3}^{n}}$ converges.
3. Since $\ln  \;n<n,$ compare with $\sum_{n=1}^{\infty }\frac{1}{n}.$ We see that
  $$\lim_{n\to \infty }\frac{\ln  \;n\text{/}{n}^{2}}{1\text{/}n}=\lim_{n\to \infty }\frac{\ln  \;n}{{n}^{2}}\cdot  \frac{n}{1}=\lim_{n\to \infty }\frac{\ln  \;n}{n}.$$
  In order to evaluate $\lim_{n\to \infty }\ln  \;n\text{/}n,$ evaluate the limit as $x\to \infty$ of the real-valued function $\ln  (x)\text{/}x.$ These two limits are equal, and making this change allows us to use L’Hôpital’s rule. We obtain
  $$\lim_{x\to \infty }\frac{\ln  \;x}{x}=\lim_{x\to \infty }\frac{1}{x}=0.$$
  Therefore, $\lim_{n\to \infty }\ln  \;n\text{/}n=0,$ and, consequently,
  $$\lim_{n\to \infty }\frac{\ln  \;n\text{/}{n}^{2}}{1\text{/}n}=0.$$
  Since the limit is $0$ but $\sum_{n=1}^{\infty }\frac{1}{n}$ diverges, the limit comparison test does not provide any information. 
  Compare with $\sum_{n=1}^{\infty }\frac{1}{{n}^{2}}$ instead. In this case,
  $$\lim_{n\to \infty }\frac{\ln  \;n\text{/}{n}^{2}}{1\text{/}{n}^{2}}=\lim_{n\to \infty }\frac{\ln  \;n}{{n}^{2}}\cdot  \frac{{n}^{2}}{1}=\lim_{n\to \infty }\ln  \;n=\infty .$$
  Since the limit is $\infty$ but $\sum_{n=1}^{\infty }\frac{1}{{n}^{2}}$ converges, the test still does not provide any information. 
  So now we try a series between the two we already tried. Choosing the series $\sum_{n=1}^{\infty }\frac{1}{{n}^{3\text{/}2}},$ we see that
  $$\lim_{n\to \infty }\frac{\ln  \;n\text{/}{n}^{2}}{1\text{/}{n}^{3\text{/}2}}=\lim_{n\to \infty }\frac{\ln  \;n}{{n}^{2}}\cdot  \frac{{n}^{3\text{/}2}}{1}=\lim_{n\to \infty }\frac{\ln  \;n}{\sqrt{n}}.$$
  As above, in order to evaluate $\lim_{n\to \infty }\ln  \;n\text{/}\sqrt{n},$ evaluate the limit as $x\to \infty$ of the real-valued function $\ln  \;x\text{/}\sqrt{x}.$ Using L’Hôpital’s rule,
  $$\lim_{x\to \infty }\frac{\ln  \;x}{\sqrt{x}}=\lim_{x\to \infty }\frac{2\sqrt{x}}{x}=\lim_{x\to \infty }\frac{2}{\sqrt{x}}=0.$$
  Since the limit is $0$ and $\sum_{n=1}^{\infty }\frac{1}{{n}^{3\text{/}2}}$ converges, we can conclude that $\sum_{n=1}^{\infty }\frac{\ln  \;n}{{n}^{2}}$ converges.

**Checkpoint 5.17.** Use the limit comparison test to determine whether the series $\sum_{n=1}^{\infty }\frac{{5}^{n}}{{3}^{n}+2}$ converges or diverges.

**Solution.** The series diverges.

**Hint.** Compare with a geometric series.

### Key Concepts

- The comparison tests are used to determine convergence or divergence of series with positive terms.
- When using the comparison tests, a series $\sum_{n=1}^{\infty }{a}_{n}$ is often compared to a geometric or *p*-series.

### Exercises

Use the comparison test to determine whether the following series converge.

**1.** $\sum_{n=1}^{\infty }{a}_{n}$ where ${a}_{n}=\frac{2}{n(n+1)}$

**2.** $\sum_{n=1}^{\infty }{a}_{n}$ where ${a}_{n}=\frac{1}{n(n+1\text{/}2)}$

**Solution.** Converges by comparison with $1\text{/}{n}^{2}.$

**3.** $\sum_{n=1}^{\infty }\frac{1}{2(n+1)}$

**4.** $\sum_{n=2}^{\infty }\frac{1}{2\left( n-1 \right)}$

**Solution.** The sum is one half times a harmonic series, which diverges.

**5.** $\sum_{n=2}^{\infty }\frac{1}{{(n\;\ln  \;n)}^{2}}$

**6.** $\sum_{n=1}^{\infty }\frac{n\text{!}}{(n+2)\text{!}}$

**Solution.** ${a}_{n}=1\text{/}(n+1)(n+2)<1\text{/}{n}^{2}.$ Converges by comparison with *p*-series, $p=2.$

**7.** $\sum_{n=1}^{\infty }\frac{1}{n\text{!}}$

**8.** $\sum_{n=1}^{\infty }\frac{\sin  (1\text{/}n)}{{n}^{2}}$

**Solution.** $\sin  (1\text{/}n)\le 1\text{/}n,$ so converges by comparison with *p*-series, $p=2.$

**9.** $\sum_{n=1}^{\infty }\frac{{\sin  }^{2}n}{{n}^{2}}$

**10.** $\sum_{n=1}^{\infty }\frac{\sin  (1\text{/}n)}{(\sqrt{n}{)}^{3}}$

**Solution.** $\sin  (1\text{/}n)\le 1,$ so converges by comparison with *p*-series, $p=3\text{/}2.$

**11.** $\sum_{n=1}^{\infty }\frac{{n}^{1.2}-1}{{n}^{2.3}+1}$

**12.** $\sum_{n=1}^{\infty }\frac{\sqrt{n+1}-\sqrt{n}}{n}$

**Solution.** Since $\sqrt{n+1}-\sqrt{n}=1\text{/}(\sqrt{n+1/2}+\sqrt{n})\le 2\text{/}\sqrt{n},$ series converges by comparison with *p*-series for $p=1.5.$

**13.** $\sum_{n=1}^{\infty }\frac{\sqrt[4]{n}}{\sqrt[3]{{n}^{4}+{n}^{2}}}$

Use the limit comparison test to determine whether each of the following series converges or diverges.

**14.** $\sum_{n=1}^{\infty }{(\frac{\ln  \;n}{n})}^{2}$

**Solution.** Converges by limit comparison with *p*-series for $p>1.$

**15.** $\sum_{n=1}^{\infty }{(\frac{\ln  \;n}{{n}^{0.6}})}^{2}$

**16.** $\sum_{n=1}^{\infty }\frac{\ln  (1+\frac{1}{n})}{n}$

**Solution.** Converges by limit comparison with *p*-series, $p=2.$

**17.** $\sum_{n=1}^{\infty }\ln  (1+\frac{1}{{n}^{2}})$

**18.** $\sum_{n=1}^{\infty }\frac{1}{{4}^{n}-{3}^{n}}$

**Solution.** Converges by limit comparison with ${4}^{-n}.$

**19.** $\sum_{n=1}^{\infty }\frac{1}{{n}^{2}-n\;\sin  \;n}$

**20.** $\sum_{n=1}^{\infty }\frac{1}{{e}^{(1.1)n}-{3}^{n}}$

**Solution.** Converges by limit comparison with $1\text{/}{e}^{1.1n}.$

**21.** $\sum_{n=1}^{\infty }\frac{1}{{e}^{(1.01)n}-{3}^{n}}$

**22.** $\sum_{n=1}^{\infty }\frac{1}{{n}^{1+1\text{/}n}}$

**Solution.** Diverges by limit comparison with harmonic series.

**23.** $\sum_{n=1}^{\infty }\frac{1}{{2}^{1+1\text{/}n}{n}^{1+1\text{/}n}}$

**24.** $\sum_{n=1}^{\infty }(\frac{1}{n}-\sin  (\frac{1}{n}))$

**Solution.** Converges by limit comparison with *p*-series, $p=3.$

**25.** $\sum_{n=1}^{\infty }(1-\cos  (\frac{1}{n}))$

**26.** $\sum_{n=1}^{\infty }\frac{1}{n}(\frac{pi}{2}-{\tan  }^{-1}n)$

**Solution.** Converges by limit comparison with *p*-series, $p=2.$

**27.** $\sum_{n=1}^{\infty }{(1-\frac{1}{n})}^{n}$ (*Hint:*${(1-\frac{1}{n})}^{n}\to 1\text{/}e.)$

**28.** $\sum_{n=1}^{\infty }(1-{e}^{-1\text{/}n})$ (*Hint:*$1\text{/}e\approx {(1-1\text{/}n)}^{n},$ so $1-{e}^{-1\text{/}n}\approx 1\text{/}n.)$

**Solution.** Diverges by limit comparison with $1\text{/}n.$

**29.** Does $\sum_{n=2}^{\infty }\frac{1}{{(\ln  \;n)}^{p}}$ converge if $p$ is large enough? If so, for which $p\text{?}$

**30.** Does $\sum_{n=1}^{\infty }{(\frac{(\ln  \;n)}{n})}^{p}$ converge if $p$ is large enough? If so, for which $p\text{?}$

**Solution.** Converges for $p>1$ by comparison with a $p$ series for slightly smaller $p.$

**31.** For which $p$ does the series $\sum_{n=1}^{\infty }{2}^{pn}\text{/}{3}^{n}$ converge?

**32.** For which $p>0$ does the series $\sum_{n=1}^{\infty }\frac{{n}^{p}}{{2}^{n}}$ converge?

**Solution.** Converges for all $p>0.$

**33.** For which $r>0$ does the series $\sum_{n=1}^{\infty }\frac{{r}^{{n}^{2}}}{{2}^{n}}$ converge?

**34.** For which $r>0$ does the series $\sum_{n=1}^{\infty }\frac{{2}^{n}}{{r}^{{n}^{2}}}$ converge?

**Solution.** Converges for all $r>1.$ If $r>1$ then ${r}^{n}>4,$ say, once $n>\ln  (2)\text{/}\ln  (r)$ and then the series converges by limit comparison with a geometric series with ratio $1\text{/}2.$

**35.** Find all values of $p$ and $q$ such that $\sum_{n=1}^{\infty }\frac{{n}^{p}}{{(n\text{!})}^{q}}$ converges.

**36.** Does $\sum_{n=1}^{\infty }\frac{{\sin  }^{2}(npi\text{/}2)}{n}$ converge or diverge? Explain.

**Solution.** The numerator is equal to $1$ when $n$ is odd and $0$ when $n$ is even, so the series can be rewritten $\sum_{n=1}^{\infty }\frac{1}{2n-1},$ which diverges by limit comparison with the harmonic series.

**37.** Explain why, for each $n,$ at least one of $\{|\sin  \;n|,|\sin  (n+1)|\text{,...},|\sin  \;n+6|\}$ is larger than $1\text{/}2.$ Use this relation to test convergence of $\sum_{n=1}^{\infty }\frac{|\sin  \;n|}{\sqrt{n}}.$

**38.** Suppose that ${a}_{n}\ge 0$ and ${b}_{n}\ge 0$ and that $\sum_{n=1}^{\infty }{a}^{2}{}_{n}$ and $\sum_{n=1}^{\infty }{b}^{2}{}_{n}$ converge. Prove that $\sum_{n=1}^{\infty }{a}_{n}{b}_{n}$ converges and $\sum_{n=1}^{\infty }{a}_{n}\;{b}_{n}\le \frac{1}{2}(\sum_{n=1}^{\infty }{a}_{n}^{2}+\sum_{n=1}^{\infty }{b}_{n}^{2}).$

**Solution.** ${(a-b)}^{2}={a}^{2}-2ab+{b}^{2}$ or ${a}^{2}+{b}^{2}\ge 2ab,$ so convergence follows from comparison of $2{a}_{n}{b}_{n}$ with ${a}^{2}{}_{n}+{b}^{2}{}_{n}.$ Since the partial sums on the left are bounded by those on the right, the inequality holds for the infinite series.

**39.** Does $\sum_{n=1}^{\infty }{2}^{-\ln  \;\ln  \;n}$ converge? (*Hint:* Write ${2}^{\ln  \;\ln  \;n}$ as a power of $\ln  \;n.)$

**40.** Does $\sum_{n=1}^{\infty }{(\ln  \;n)}^{-\ln  \;n}$ converge? (*Hint:* Use $n={e}^{\ln  (n)}$ to compare to a $p-\text{series}\text{.})$

**Solution.** ${(\ln  \;n)}^{-\ln  \;n}={e}^{-\ln  (n)\ln  \;\ln  (n)}.$ If $n$ is sufficiently large, then $\ln  \;\ln  \;n>2,$ so ${(\ln  \;n)}^{-\ln  \;n}<1\text{/}{n}^{2},$ and the series converges by comparison to a $p-\text{series}\text{.}$

**41.** Does $\sum_{n=2}^{\infty }{(\ln  \;n)}^{-\ln  \;\ln  \;n}$ converge? (*Hint:* Compare ${a}_{n}$ to $1\text{/}n.)$

**42.** Show that if ${a}_{n}\ge 0$ and $\sum_{n=1}^{\infty }{a}_{n}$ converges, then $\sum_{n=1}^{\infty }{a}^{2}{}_{n}$ converges. If $\sum_{n=1}^{\infty }{a}^{2}{}_{n}$ converges, does $\sum_{n=1}^{\infty }{a}_{n}$ necessarily converge?

**Solution.** ${a}_{n}\to 0,$ so ${a}^{2}{}_{n}\le |{a}_{n}|$ for large $n.$ Convergence follows from limit comparison. $\sum 1\text{/}{n}^{2}$ converges, but $\sum 1\text{/}n$ does not, so the fact that $\sum_{n=1}^{\infty }{a}^{2}{}_{n}$ converges does not imply that $\sum_{n=1}^{\infty }{a}_{n}$ converges.

**43.** Suppose that ${a}_{n}>0$ for all $n$ and that $\sum_{n=1}^{\infty }{a}_{n}$ converges. Suppose that ${b}_{n}$ is an arbitrary sequence of zeros and ones. Does $\sum_{n=1}^{\infty }{a}_{n}{b}_{n}$ necessarily converge?

**44.** Suppose that ${a}_{n}>0$ for all $n$ and that $\sum_{n=1}^{\infty }{a}_{n}$ diverges. Suppose that ${b}_{n}$ is an arbitrary sequence of zeros and ones with infinitely many terms equal to one. Does $\sum_{n=1}^{\infty }{a}_{n}{b}_{n}$ necessarily diverge?

**Solution.** No. $\sum_{n=1}^{\infty }1\text{/}n$ diverges. Let ${b}_{k}=0$ unless $k={n}^{2}$ for some $n.$ Then $\sum_{k}{b}_{k}\text{/}k=\sum 1\text{/}{k}^{2}$ converges.

**45.** Complete the details of the following argument: If $\sum_{n=1}^{\infty }\frac{1}{n}$ converges to a finite sum $s,$ then $\frac{1}{2}s=\frac{1}{2}+\frac{1}{4}+\frac{1}{6}+\cdots$ and $s-\frac{1}{2}s=1+\frac{1}{3}+\frac{1}{5}+\cdots .$ Why does this lead to a contradiction?

**46.** Show that if ${a}_{n}\ge 0$ and $\sum_{n=1}^{\infty }{a}^{2}{}_{n}$ converges, then $\sum_{n=1}^{\infty }{\sin  }^{2}({a}_{n})$ converges.

**Solution.** $|\sin  \;t|\le |t|,$ so the result follows from the comparison test.

**47.** Suppose that ${a}_{n}\text{/}{b}_{n}\to 0$ in the comparison test, where ${a}_{n}\ge 0$ and ${b}_{n}\ge 0.$ Prove that if $\sum {b}_{n}$ converges, then $\sum {a}_{n}$ converges.

**48.** Let ${b}_{n}$ be an infinite sequence of zeros and ones. What is the largest possible value of $x=\sum_{n=1}^{\infty }{b}_{n}\text{/}{2}^{n}\text{?}$

**Solution.** By the comparison test, $x=\sum_{n=1}^{\infty }{b}_{n}\text{/}{2}^{n}\le \sum_{n=1}^{\infty }1\text{/}{2}^{n}=1.$

**49.** Let ${d}_{n}$ be an infinite sequence of digits, meaning ${d}_{n}$ takes values in $\{0,\;1\text{,}\dots ,9\}.$ What is the largest possible value of $x=\sum_{n=1}^{\infty }{d}_{n}\text{/}{10}^{n}$ that converges?

**50.** Explain why, if $x>1\text{/}2,$ then $x$ cannot be written $x=\sum_{n=2}^{\infty }\frac{{b}_{n}}{{2}^{n}}({b}_{n}=0\;\text{or}\;1,\;{b}_{1}=0).$

**Solution.** If ${b}_{1}=0,$ then, by comparison, $x\le \sum_{n=2}^{\infty }1\text{/}{2}^{n}=1\text{/}2.$

**51.** **[T]** Evelyn has a perfect balancing scale, an unlimited number of $1\;\text{-kg}$ weights, and one each of $1\text{/}2\;\text{-kg},\;1\text{/}4\;\text{-kg},\;1\text{/}8\;\text{-kg},$ and so on weights. She wishes to weigh a meteorite of unspecified origin to arbitrary precision. Assuming the scale is big enough, can she do it? What does this have to do with infinite series?

**52.** **[T]** Robert wants to know his body mass to arbitrary precision. He has a big balancing scale that works perfectly, an unlimited collection of $1\;\text{-kg}$ weights, and nine each of $0.1\;\text{-kg,}$ $0.01\;\text{-kg},\;0.001\;\text{-kg,}$ and so on weights. Assuming the scale is big enough, can he do this? What does this have to do with infinite series?

**Solution.** Yes. Keep adding $1\;\text{-kg}$ weights until the balance tips to the side with the weights. If it balances perfectly, with Robert standing on the other side, stop. Otherwise, remove one of the $1\;\text{-kg}$ weights, and add $0.1\;\text{-kg}$ weights one at a time. If it balances after adding some of these, stop. Otherwise if it tips to the weights, remove the last $0.1\;\text{-kg}$ weight. Start adding $0.01\;\text{-kg}$ weights. If it balances, stop. If it tips to the side with the weights, remove the last $0.01\;\text{-kg}$ weight that was added. Continue in this way for the $0.001\;\text{-kg}$ weights, and so on. After a finite number of steps, one has a finite series of the form $A+\sum_{n=1}^{N}{s}_{n}\text{/}{10}^{n}$ where $A$ is the number of full kg weights and ${d}_{n}$ is the number of $1\text{/}{10}^{n}\;\text{-kg}$ weights that were added. If at some state this series is Robert’s exact weight, the process will stop. Otherwise it represents the $N\text{th}$ partial sum of an infinite series that gives Robert’s exact weight, and the error of this sum is at most $1\text{/}{10}^{N}.$

**53.** The series $\sum_{n=1}^{\infty }\frac{1}{2n}$ is half the harmonic series and hence diverges. It is obtained from the harmonic series by deleting all terms in which $n$ is odd. Let $m>1$ be fixed. Show, more generally, that deleting all terms $1\text{/}n$ where $n=mk$ for some integer $k$ also results in a divergent series.

**54.** In view of the previous exercise, it may be surprising that a subseries of the harmonic series in which about one in every five terms is deleted might converge. A *depleted harmonic series* is a series obtained from $\sum_{n=1}^{\infty }\frac{1}{n}$ by removing any term $1\text{/}n$ if a given digit, say $9,$ appears in the decimal expansion of $n.$ Argue that this depleted harmonic series converges by answering the following questions.

1. How many whole numbers $n$ have $d$ digits?
2. How many $d\text{-digit}$ whole numbers $h(d).$ do not contain $9$ as one or more of their digits?
3. What is the smallest $d\text{-digit}$ number $m(d)\text{?}$
4. Explain why the deleted harmonic series is bounded by $\sum_{d=1}^{\infty }\frac{h(d)}{m(d)}.$
5. Show that $\sum_{d=1}^{\infty }\frac{h(d)}{m(d)}$ converges.

**Solution.** a. ${10}^{d}-{10}^{d-1}<{10}^{d}$ b. $h(d)<{9}^{d}$ c. $m(d)={10}^{d-1}+1$ d. Group the terms in the deleted harmonic series together by number of digits. $h(d)$ bounds the number of terms, and each term is at most $1\text{/}m(d).$ $\sum_{d=1}^{\infty }h(d)\text{/}m(d)\le \sum_{d=1}^{\infty }{9}^{d}\text{/}{(10)}^{d-1}\le 90.$ One can actually use comparison to estimate the value to smaller than $80.$ The actual value is smaller than $23.$

**55.** Suppose that a sequence of numbers ${a}_{n}>0$ has the property that ${a}_{1}=1$ and ${a}_{n+1}=\frac{1}{n+1}{S}_{n},$ where ${S}_{n}={a}_{1}+\cdots +{a}_{n}.$ Can you determine whether $\sum_{n=1}^{\infty }{a}_{n}$ converges? (*Hint:* ${S}_{n}$ is monotone.)

**56.** Suppose that a sequence of numbers ${a}_{n}>0$ has the property that ${a}_{1}=1$ and ${a}_{n+1}=\frac{1}{{(n+1)}^{2}}{S}_{n},$ where ${S}_{n}={a}_{1}+\cdots +{a}_{n}.$ Can you determine whether $\sum_{n=1}^{\infty }{a}_{n}$ converges? (*Hint:* ${S}_{2}={a}_{2}+{a}_{1}={a}_{2}+{S}_{1}={a}_{2}+1=1+1\text{/}4=(1+1\text{/}4){S}_{1},$ ${S}_{3}=\frac{1}{{3}^{2}}{S}_{2}+{S}_{2}=(1+1\text{/}9){S}_{2}=(1+1\text{/}9)(1+1\text{/}4){S}_{1},$ etc. Look at $\ln  ({S}_{n}),$ and use $\ln  (1+t)\le t,$ $t>0.)$

**Solution.** Continuing the hint gives ${S}_{N}=(1+1\text{/}{N}^{2})(1+1\text{/}{(N-1)}^{2}\dots (1+1\text{/}4)).$ Then $\ln  ({S}_{N})=\ln  (1+1\text{/}{N}^{2})+\ln  (1+1\text{/}{(N-1)}^{2})+\cdots +\ln  (1+1\text{/}4).$ Since $\ln  (1+t)$ is bounded by a constant times $t,$ when $0<t<1$ one has $\ln  ({S}_{N})\le C\sum_{n=1}^{N}\frac{1}{{n}^{2}},$ which converges by comparison to the *p*-series for $p=2.$

### Key Terms

- **comparison test** — if $0\le {a}_{n}\le {b}_{n}$ for all $n\ge N$ and $\sum_{n=1}^{\infty }{b}_{n}$ converges, then $\sum_{n=1}^{\infty }{a}_{n}$ converges; if ${a}_{n}\ge {b}_{n}\ge 0$ for all $n\ge N$ and $\sum_{n=1}^{\infty }{b}_{n}$ diverges, then $\sum_{n=1}^{\infty }{a}_{n}$ diverges
- **limit comparison test** — suppose ${a}_{n},\;{b}_{n}\ge 0$ for all $n\ge 1.$ If $\lim_{n\to \infty }{a}_{n}\text{/}{b}_{n}\to L\ne 0,$ then $\sum_{n=1}^{\infty }{a}_{n}$ and $\sum_{n=1}^{\infty }{b}_{n}$ both converge or both diverge; if $\lim_{n\to \infty }{a}_{n}\text{/}{b}_{n}\to 0$ and $\sum_{n=1}^{\infty }{b}_{n}$ converges, then $\sum_{n=1}^{\infty }{a}_{n}$ converges. If $\lim_{n\to \infty }{a}_{n}\text{/}{b}_{n}\to \infty ,$ and $\sum_{n=1}^{\infty }{b}_{n}$ diverges, then $\sum_{n=1}^{\infty }{a}_{n}$ diverges


## 5.5. Alternating Series


**Learning Objectives.**

- Use the alternating series test to test an alternating series for convergence.
- Estimate the sum of an alternating series.
- Explain the meaning of absolute convergence and conditional convergence.

So far in this chapter, we have primarily discussed series with positive terms. In this section we introduce alternating series—those series whose terms alternate in sign. We will show in a later chapter that these series often arise when studying power series. After defining alternating series, we introduce the alternating series test to determine whether such a series converges.

### The Alternating Series Test

A series whose terms alternate between positive and negative values is an *alternating series*. For example, the series

$$\sum_{n=1}^{\infty }{(-\frac{1}{2})}^{n}=-\frac{1}{2}+\frac{1}{4}-\frac{1}{8}+\frac{1}{16}-\cdots$$

and

$$\sum_{n=1}^{\infty }\frac{{(-1)}^{n+1}}{n}=1-\frac{1}{2}+\frac{1}{3}-\frac{1}{4}+\cdots$$

are both alternating series.

> **Definition.** Any series whose terms alternate between positive and negative values is called an alternating series. An alternating series can be written in the form
> $$\sum_{n=1}^{\infty }{(-1)}^{n+1}{b}_{n}={b}_{1}-{b}_{2}+{b}_{3}-{b}_{4}+\cdots$$
> or
> $$\sum_{n=1}^{\infty }{(-1)}^{n}{b}_{n}=-{b}_{1}+{b}_{2}-{b}_{3}+{b}_{4}-\cdots$$
> Where ${b}_{n}>0$ for all positive integers *n*.

Series (1), shown in Section 5.5, is a geometric series. Since $|r|=|-1\text{/}2|<1,$ the series converges. Series (2), shown in Section 5.5, is called the alternating harmonic series. We will show that whereas the harmonic series diverges, the alternating harmonic series converges.

To prove this, we look at the sequence of partial sums $\{{S}_{k}\}$ (Figure 5.16).

#### Proof

Consider the odd terms ${S}_{2k+1}$ for $k\ge 0.$ Since $1\text{/}(2k+1)<1\text{/}2k,$

$${S}_{2k+1}={S}_{2k-1}-\frac{1}{2k}+\frac{1}{2k+1}<{S}_{2k-1}.$$

Therefore, $\{{S}_{2k+1}\}$ is a decreasing sequence. Also,

$${S}_{2k+1}=(1-\frac{1}{2})+(\frac{1}{3}-\frac{1}{4})+\cdots +(\frac{1}{2k-1}-\frac{1}{2k})+\frac{1}{2k+1}>0.$$

Therefore, $\{{S}_{2k+1}\}$ is bounded below. Since $\{{S}_{2k+1}\}$ is a decreasing sequence that is bounded below, by the Monotone Convergence Theorem, $\{{S}_{2k+1}\}$ converges. Similarly, the even terms $\{{S}_{2k}\}$ form an increasing sequence that is bounded above because

$${S}_{2k}={S}_{2k-2}+\frac{1}{2k-1}-\frac{1}{2k}>{S}_{2k-2}$$

and

$${S}_{2k}=1+(-\frac{1}{2}+\frac{1}{3})+\cdots +(-\frac{1}{2k-2}+\frac{1}{2k-1})-\frac{1}{2k}<1.$$

Therefore, by the Monotone Convergence Theorem, the sequence $\{{S}_{2k}\}$ also converges. Since

$${S}_{2k+1}={S}_{2k}+\frac{1}{2k+1},$$

we know that

$$\lim_{k\to \infty }{S}_{2k+1}=\lim_{k\to \infty }{S}_{2k}+\lim_{k\to \infty }\frac{1}{2k+1}.$$

Letting $S=\lim_{k\to \infty }{S}_{2k+1}$ and using the fact that $1\text{/}(2k+1)\to 0,$ we conclude that $\lim_{k\to \infty }{S}_{2k}=S.$ Since the odd terms and the even terms in the sequence of partial sums converge to the same limit $S,$ it can be shown that the sequence of partial sums converges to $S,$ and therefore the alternating harmonic series converges to $S.$

It can also be shown that $S=\ln  \;2,$ and we can write

$$\sum_{n=1}^{\infty }\frac{{(-1)}^{n+1}}{n}=1-\frac{1}{2}+\frac{1}{3}-\frac{1}{4}+\cdots =\ln  (2).$$

![For the alternating harmonic series, the odd terms ${S}_{2k+1}$ in the sequence of partial sums are decreasing and bounded below. The even terms ${S}_{2k}$ are increasing and bounded above.](images/CNX_Calc_Figure_09_05_001.jpg)

□

More generally, any alternating series of form (3) (Section 5.5) or (4) (Section 5.5) converges as long as ${b}_{1}\ge {b}_{2}\ge {b}_{3}\ge \cdots$ and ${b}_{n}\to 0$ (Figure 5.17). The proof is similar to the proof for the alternating harmonic series.

![For an alternating series ${b}_{1}-{b}_{2}+{b}_{3}-\cdots$ in which ${b}_{1}>{b}_{2}>{b}_{3}>\cdots ,$ the odd terms ${S}_{2k+1}$ in the sequence of partial sums are decreasing and bounded below. The even terms ${S}_{2k}$ are increasing and bounded above.](images/CNX_Calc_Figure_09_05_002.jpg)

> **Alternating Series Test.** An alternating series of the form
> $$\sum_{n=1}^{\infty }{(-1)}^{n+1}{b}_{n}\;\text{or}\;\sum_{n=1}^{\infty }{(-1)}^{n}{b}_{n}$$
> converges if
> 1. $0<{b}_{n+1}\le {b}_{n}$ for all $n\ge 1$ and
> 2. $\lim_{n\to \infty }{b}_{n}=0.$
> This is known as the *alternating series test*.

We remark that this theorem is true more generally as long as there exists some integer $N$ such that $0<{b}_{n+1}\le {b}_{n}$ for all $n\ge N.$

**Example 5.19.** *Convergence of Alternating Series.* For each of the following alternating series, determine whether the series converges or diverges.

1. $\sum_{n=1}^{\infty }{(-1)}^{n+1}\text{/}{n}^{2}$
2. $\sum_{n=1}^{\infty }{(-1)}^{n+1}n\text{/}(n+1)$

**Solution.** 1. Since 
$\frac{1}{{(n+1)}^{2}}<\frac{1}{{n}^{2}}\;\text{and}\;\frac{1}{{n}^{2}}\to 0,$ 
the series converges.
2. Since $n\text{/}(n+1)\nrightarrow  0$ as $n\to \infty ,$ we cannot apply the alternating series test. Instead, we use the *n*th term test for divergence. Since 
$\lim_{n\to \infty }\frac{{(-1)}^{n+1}n}{n+1}\ne 0,$ 
the series diverges.

**Checkpoint 5.18.** Determine whether the series $\sum_{n=1}^{\infty }{(-1)}^{n+1}n\text{/}{2}^{n}$ converges or diverges.

**Solution.** The series converges.

**Hint.** Is $\{n\text{/}{2}^{n}\}$ decreasing? What is $\lim_{n\to \infty }n\text{/}{2}^{n}\text{?}$

### Remainder of an Alternating Series

It is difficult to explicitly calculate the sum of most alternating series, so typically the sum is approximated by using a partial sum. When doing so, we are interested in the amount of error in our approximation. Consider an alternating series

$$\sum_{n=1}^{\infty }{(-1)}^{n+1}{b}_{n}$$

satisfying the hypotheses of the alternating series test. Let $S$ denote the sum of this series and $\{{S}_{k}\}$ be the corresponding sequence of partial sums. From Figure 5.17, we see that for any integer $N\ge 1,$ the remainder ${R}_{N}$ satisfies

$$|{R}_{N}|=|S-{S}_{N}|\le |{S}_{N+1}-{S}_{N}|={b}_{n+1}.$$

> **Remainders in Alternating Series.** Consider an alternating series of the form
> $$\sum_{n=1}^{\infty }{(-1)}^{n+1}{b}_{n}\text{or}\sum_{n=1}^{\infty }{(-1)}^{n}{b}_{n}$$
> that satisfies the hypotheses of the alternating series test. Let $S$ denote the sum of the series and ${S}_{N}$ denote the $N\text{th}$ partial sum. For any integer $N\ge 1,$ the remainder ${R}_{N}=S-{S}_{N}$ satisfies
> $$|{R}_{N}|\le {b}_{N+1}.$$

In other words, if the conditions of the alternating series test apply, then the error in approximating the infinite series by the $N\text{th}$ partial sum ${S}_{N}$ is in magnitude at most the size of the next term ${b}_{N+1}.$

**Example 5.20.** *Estimating the Remainder of an Alternating Series.* Consider the alternating series

$$\sum_{n=1}^{\infty }\frac{{(-1)}^{n+1}}{{n}^{2}}.$$

Use the remainder estimate to determine a bound on the error ${R}_{10}$ if we approximate the sum of the series by the partial sum ${S}_{10}.$

**Solution.** From the theorem stated above,

$|{R}_{10}|\le {b}_{11}=\frac{1}{{11}^{2}}\approx 0.008265.$

**Checkpoint 5.19.** Find a bound for ${R}_{20}$ when approximating $\sum_{n=1}^{\infty }{(-1)}^{n+1}\text{/}n$ by ${S}_{20}.$

**Solution.** $0.04762$

**Hint.** $|{R}_{20}|\le {b}_{21}$

### Absolute and Conditional Convergence

Consider a series $\sum_{n=1}^{\infty }{a}_{n}$ and the related series $\sum_{n=1}^{\infty }|{a}_{n}|.$ Here we discuss possibilities for the relationship between the convergence of these two series. For example, consider the alternating harmonic series $\sum_{n=1}^{\infty }{(-1)}^{n+1}\text{/}n.$ The series whose terms are the absolute value of these terms is the harmonic series, since $\sum_{n=1}^{\infty }|{(-1)}^{n+1}\text{/}n|=\sum_{n=1}^{\infty }1\text{/}n.$ Since the alternating harmonic series converges, but the harmonic series diverges, we say the alternating harmonic series exhibits conditional convergence.

By comparison, consider the series $\sum_{n=1}^{\infty }{(-1)}^{n+1}\text{/}{n}^{2}.$ The series whose terms are the absolute values of the terms of this series is the series $\sum_{n=1}^{\infty }1\text{/}{n}^{2}.$ Since both of these series converge, we say the series $\sum_{n=1}^{\infty }{(-1)}^{n+1}\text{/}{n}^{2}$ exhibits absolute convergence.

> **Definition.** A series $\sum_{n=1}^{\infty }{a}_{n}$ exhibits *absolute convergence* if $\sum_{n=1}^{\infty }|{a}_{n}|$ converges. A series $\sum_{n=1}^{\infty }{a}_{n}$ exhibits *conditional convergence* if $\sum_{n=1}^{\infty }{a}_{n}$ converges but $\sum_{n=1}^{\infty }|{a}_{n}|$ diverges.

As shown by the alternating harmonic series, a series $\sum_{n=1}^{\infty }{a}_{n}$ may converge, but $\sum_{n=1}^{\infty }|{a}_{n}|$ may diverge. In the following theorem, however, we show that if $\sum_{n=1}^{\infty }|{a}_{n}|$ converges, then $\sum_{n=1}^{\infty }{a}_{n}$ converges.

> **Absolute Convergence Implies Convergence.** If $\sum_{n=1}^{\infty }|{a}_{n}|$ converges, then $\sum_{n=1}^{\infty }{a}_{n}$ converges.

#### Proof

Suppose that $\sum_{n=1}^{\infty }|{a}_{n}|$ converges. We show this by using the fact that ${a}_{n}=|{a}_{n}|$ or ${a}_{n}=-|{a}_{n}|$ and therefore $|{a}_{n}|+{a}_{n}=2|{a}_{n}|$ or $|{a}_{n}|+{a}_{n}=0.$ Therefore, $0\le |{a}_{n}|+{a}_{n}\le 2|{a}_{n}|.$ Consequently, by the comparison test, since $2\sum_{n=1}^{\infty }|{a}_{n}|$ converges, the series

$$\sum_{n=1}^{\infty }(|{a}_{n}|+{a}_{n})$$

converges. By using the algebraic properties for convergent series, we conclude that

$$\sum_{n=1}^{\infty }{a}_{n}=\sum_{n=1}^{\infty }(|{a}_{n}|+{a}_{n})-\sum_{n=1}^{\infty }|{a}_{n}|$$

converges.

□

**Example 5.21.** *Absolute versus Conditional Convergence.* For each of the following series, determine whether the series converges absolutely, converges conditionally, or diverges.

1. $\sum_{n=1}^{\infty }{(-1)}^{n+1}\text{/}(3n+1)$
2. $\sum_{n=1}^{\infty }\cos  (n)\text{/}{n}^{2}$

**Solution.** 1. We can see that
  $$\sum_{n=1}^{\infty }|\frac{{(-1)}^{n+1}}{3n+1}|=\sum_{n=1}^{\infty }\frac{1}{3n+1}$$
  diverges by using the limit comparison test with the harmonic series.
  $$\lim_{n\to \infty }\frac{1\text{/}(3n+1)}{1\text{/}n}=\frac{1}{3}$$
  Thus, applying Theorem 5.13, the series cannot converge absolutely. Moreover, because of the alternating series test, we can see that the series converges.
  $$\frac{1}{3(n+1)+1}<\frac{1}{3n+1}\;\text{and}\;\frac{1}{3n+1}\to 0,$$
  We can conclude that $\sum_{n=1}^{\infty }{(-1)}^{n+1}\text{/}(3n+1)$ converges conditionally.
2. Noting that $|\cos  \;n|\le 1,$ to determine whether the series converges absolutely, compare
  $$\sum_{n=1}^{\infty }|\frac{\cos  \;n}{{n}^{2}}|$$
  with the series $\sum_{n=1}^{\infty }1\text{/}{n}^{2}.$ Since $\sum_{n=1}^{\infty }1\text{/}{n}^{2}$ converges, by the comparison test, $\sum_{n=1}^{\infty }|\cos  \;n\text{/}{n}^{2}|$ converges, and therefore $\sum_{n=1}^{\infty }\cos  \;n\text{/}{n}^{2}$ converges absolutely.

**Checkpoint 5.20.** Determine whether the series $\sum_{n=1}^{\infty }{(-1)}^{n+1}n\text{/}(2{n}^{3}+1)$ converges absolutely, converges conditionally, or diverges.

**Solution.** The series converges absolutely.

**Hint.** Check for absolute convergence first.

To see the difference between absolute and conditional convergence, look at what happens when we *rearrange* the terms of the alternating harmonic series $\sum_{n=1}^{\infty }{(-1)}^{n+1}\text{/}n.$ We show that we can rearrange the terms so that the new series diverges. Certainly if we rearrange the terms of a finite sum, the sum does not change. When we work with an infinite sum, however, interesting things can happen.

Begin by adding enough of the positive terms to produce a sum that is larger than some real number $M>0.$ For example, let $M=10,$ and find an integer $k$ such that

$$1+\frac{1}{3}+\frac{1}{5}+\cdots +\frac{1}{2k-1}>10.$$

(We can do this because the series $\sum_{n=1}^{\infty }1\text{/}(2n-1)$ diverges to infinity.) Then subtract $1\text{/}2.$ Then add more positive terms until the sum reaches 100. That is, find another integer $j>k$ such that

$$1+\frac{1}{3}+\cdots +\frac{1}{2k-1}-\frac{1}{2}+\frac{1}{2k+1}+\cdots +\frac{1}{2j+1}>100.$$

Then subtract $1\text{/}4.$ Continuing in this way, we have found a way of rearranging the terms in the alternating harmonic series so that the sequence of partial sums for the rearranged series is unbounded and therefore diverges.

The terms in the alternating harmonic series can also be rearranged so that the new series converges to a different value. In Example 5.22, we show how to rearrange the terms to create a new series that converges to $3\;\ln  (2)\text{/}2.$ We point out that the alternating harmonic series can be rearranged to create a series that converges to any real number $r;$ however, the proof of that fact is beyond the scope of this text.

In general, any series $\sum_{n=1}^{\infty }{a}_{n}$ that converges conditionally can be rearranged so that the new series diverges or converges to a different real number. A series that converges absolutely does not have this property. For any series $\sum_{n=1}^{\infty }{a}_{n}$ that converges absolutely, the value of $\sum_{n=1}^{\infty }{a}_{n}$ is the same for any rearrangement of the terms. This result is known as the Riemann Rearrangement Theorem, which is beyond the scope of this book.

**Example 5.22.** *Rearranging Series.* Use the fact that

$$1-\frac{1}{2}+\frac{1}{3}-\frac{1}{4}+\frac{1}{5}-\cdots =\ln  \;2$$

to rearrange the terms in the alternating harmonic series so the sum of the rearranged series is $3\;\ln  (2)\text{/}2.$

**Solution.** Let

$$\sum_{n=1}^{\infty }{a}_{n}=1-\frac{1}{2}+\frac{1}{3}-\frac{1}{4}+\frac{1}{5}-\frac{1}{6}+\frac{1}{7}-\frac{1}{8}+\cdots .$$

Since $\sum_{n=1}^{\infty }{a}_{n}=\ln  (2),$ by the algebraic properties of convergent series,

$$\sum_{n=1}^{\infty }\frac{1}{2}{a}_{n}=\frac{1}{2}-\frac{1}{4}+\frac{1}{6}-\frac{1}{8}+\cdots =\frac{1}{2}\sum_{n=1}^{\infty }{a}_{n}=\frac{\ln  \;2}{2}.$$

Now introduce the series $\sum_{n=1}^{\infty }{b}_{n}$ such that for all $n\ge 1,$ ${b}_{2n-1}=0$ and ${b}_{2n}={a}_{n}\text{/}2.$ Then

$$\sum_{n=1}^{\infty }{b}_{n}=0+\frac{1}{2}+0-\frac{1}{4}+0+\frac{1}{6}+0-\frac{1}{8}+\cdots =\frac{\ln  \;2}{2}.$$

Then using the algebraic limit properties of convergent series, since $\sum_{n=1}^{\infty }{a}_{n}$ and $\sum_{n=1}^{\infty }{b}_{n}$ converge, the series $\sum_{n=1}^{\infty }({a}_{n}+{b}_{n})$ converges and

$$\sum_{n=1}^{\infty }({a}_{n}+{b}_{n})=\sum_{n=1}^{\infty }{a}_{n}+\sum_{n=1}^{\infty }{b}_{n}=\ln  \;2+\frac{\ln  \;2}{2}=\frac{3\;\ln  \;2}{2}.$$

Now adding the corresponding terms, ${a}_{n}$ and ${b}_{n},$ we see that

$$\begin{matrix}\sum_{n=1}^{\infty }({a}_{n}+{b}_{n}) & =(1+0)+(-\frac{1}{2}+\frac{1}{2})+(\frac{1}{3}+0)+(-\frac{1}{4}-\frac{1}{4})+(\frac{1}{5}+0)+(-\frac{1}{6}+\frac{1}{6})\\\; & \;\\ & \;+(\frac{1}{7}+0)+(-\frac{1}{8}-\frac{1}{8})+\cdots \\ & =1+\frac{1}{3}-\frac{1}{2}+\frac{1}{5}+\frac{1}{7}-\frac{1}{4}+\cdots .\end{matrix}$$

We notice that the series on the right side of the equal sign is a rearrangement of the alternating harmonic series. Since $\sum_{n=1}^{\infty }({a}_{n}+{b}_{n})=3\;\ln  (2)\text{/}2,$ we conclude that

$$1+\frac{1}{3}-\frac{1}{2}+\frac{1}{5}+\frac{1}{7}-\frac{1}{4}+\cdots =\frac{3\;\ln  (2)}{2}.$$

Therefore, we have found a rearrangement of the alternating harmonic series having the desired property.

##### Key Concepts

- For an alternating series $\sum_{n=1}^{\infty }{(-1)}^{n+1}{b}_{n},$ if ${b}_{k+1}\le {b}_{k}$ for all $k$ and ${b}_{k}\to 0$ as $k\to \infty ,$ the alternating series converges.
- If $\sum_{n=1}^{\infty }|{a}_{n}|$ converges, then $\sum_{n=1}^{\infty }{a}_{n}$ converges.

##### Key Equations

|  |  |
|---|---|
| **Alternating series** | $\sum_{n=1}^{\infty }{(-1)}^{n+1}{b}_{n}={b}_{1}-{b}_{2}+{b}_{3}-{b}_{4}+\cdots \;\text{or}$ $\sum_{n=1}^{\infty }{(-1)}^{n}{b}_{n}=-{b}_{1}+{b}_{2}-{b}_{3}+{b}_{4}-\cdots$ |

### Exercises

State whether each of the following series converges absolutely, conditionally, or not at all.

**1.** $\sum_{n=1}^{\infty }{(-1)}^{n+1}\frac{n}{n+3}$

**2.** $\sum_{n=1}^{\infty }{(-1)}^{n+1}\frac{\sqrt{n}+1}{\sqrt{n}+3}$

**Solution.** Does not converge by divergence test. Terms do not tend to zero.

**3.** $\sum_{n=1}^{\infty }{(-1)}^{n+1}\frac{1}{\sqrt{n+3}}$

**4.** $\sum_{n=1}^{\infty }{(-1)}^{n+1}\frac{\sqrt{n+3}}{n}$

**Solution.** Converges conditionally by alternating series test, since $\sqrt{n+3}\text{/}n$ is decreasing. Does not converge absolutely by comparison with *p*-series, $p=1\text{/}2.$

**5.** $\sum_{n=1}^{\infty }{(-1)}^{n+1}\frac{1}{n\text{!}}$

**6.** $\sum_{n=1}^{\infty }{(-1)}^{n+1}\frac{{3}^{n}}{n\text{!}}$

**Solution.** Converges absolutely by limit comparison to ${3}^{n}\text{/}{4}^{n},$ for example.

**7.** $\sum_{n=1}^{\infty }{(-1)}^{n+1}{(\frac{n-1}{n})}^{n}$

**8.** $\sum_{n=1}^{\infty }{(-1)}^{n+1}{(\frac{n+1}{n})}^{n}$

**Solution.** Diverges by divergence test since $\lim_{n\to \infty }|{a}_{n}|=e.$

**9.** $\sum_{n=1}^{\infty }{(-1)}^{n+1}{\sin  }^{2}n$

**10.** $\sum_{n=1}^{\infty }{(-1)}^{n+1}{\cos  }^{2}n$

**Solution.** Does not converge. Terms do not tend to zero.

**11.** $\sum_{n=1}^{\infty }{(-1)}^{n+1}{\sin  }^{2}(1\text{/}n)$

**12.** $\sum_{n=1}^{\infty }{(-1)}^{n+1}{\cos  }^{2}(1\text{/}n)$

**Solution.** $\lim_{n\to \infty }{\cos  }^{2}(1\text{/}n)=1.$ Diverges by divergence test.

**13.** $\sum_{n=1}^{\infty }{(-1)}^{n+1}\ln  (1\text{/}n)$

**14.** $\sum_{n=1}^{\infty }{(-1)}^{n+1}\ln  (1+\frac{1}{n})$

**Solution.** Converges by alternating series test.

**15.** $\sum_{n=1}^{\infty }{(-1)}^{n+1}\frac{{n}^{2}}{1+{n}^{4}}$

**16.** $\sum_{n=1}^{\infty }{(-1)}^{n+1}\frac{{n}^{e}}{1+{n}^{pi}}$

**Solution.** Converges conditionally by alternating series test. Does not converge absolutely by limit comparison with *p*-series, $p=pi-e$

**17.** $\sum_{n=1}^{\infty }{(-1)}^{n+1}{2}^{1\text{/}n}$

**18.** $\sum_{n=1}^{\infty }{(-1)}^{n+1}{n}^{1\text{/}n}$

**Solution.** Diverges; terms do not tend to zero.

**19.** $\sum_{n=1}^{\infty }{(-1)}^{n}(1-{n}^{1\text{/}n})$ (*Hint:* ${n}^{1\text{/}n}\approx 1+\ln  (n)\text{/}n$ for large $n.)$

**20.** $\sum_{n=1}^{\infty }{(-1)}^{n+1}n(1-\cos  (\frac{1}{n}))$ (*Hint:* $\cos  (1\text{/}n)\approx 1-1\text{/}{n}^{2}$ for large $n.)$

**Solution.** Converges by alternating series test. Does not converge absolutely by limit comparison with harmonic series.

**21.** $\sum_{n=1}^{\infty }{(-1)}^{n+1}(\sqrt{n+1}-\sqrt{n})$ (*Hint:* Rationalize the numerator.)

**22.** $\sum_{n=1}^{\infty }{(-1)}^{n+1}(\frac{1}{\sqrt{n}}-\frac{1}{\sqrt{n+1}})$ (*Hint:* Find common denominator then rationalize numerator.)

**Solution.** Converges absolutely by limit comparison with *p*-series, $p=3\text{/}2,$ after applying the hint.

**23.** $\sum_{n=1}^{\infty }{(-1)}^{n+1}(\ln  (n+1)-\ln  \;n)$

**24.** $\sum_{n=1}^{\infty }{(-1)}^{n+1}n({\tan  }^{-1}(n+1)-{\tan  }^{-1}n)$ (*Hint:* Use Mean Value Theorem.)

**Solution.** Converges by alternating series test since $n({\tan  }^{-1}(n+1)-{\tan  }^{-1}n)$ is decreasing to zero for large $n.$ Does not converge absolutely by limit comparison with harmonic series after applying hint.

**25.** $\sum_{n=1}^{\infty }{(-1)}^{n+1}({(n+1)}^{2}-{n}^{2})$

**26.** $\sum_{n=1}^{\infty }{(-1)}^{n+1}(\frac{1}{n}-\frac{1}{n+1})$

**Solution.** Converges absolutely, since ${a}_{n}=\frac{1}{n}-\frac{1}{n+1}$ are terms of a telescoping series.

**27.** $\sum_{n=1}^{\infty }\frac{\cos  (npi)}{n}$

**28.** $\sum_{n=1}^{\infty }\frac{\cos  (npi)}{{n}^{1\text{/}n}}$

**Solution.** Terms do not tend to zero. Series diverges by divergence test.

**29.** $\sum_{n=1}^{\infty }\frac{1}{n}\;\sin  \;(\frac{npi}{2})$

**30.** $\sum_{n=1}^{\infty }\sin  (npi\text{/}2)\sin  (1\text{/}n)$

**Solution.** Converges by alternating series test. Does not converge absolutely by limit comparison with harmonic series.

In each of the following problems, use the estimate $|{R}_{N}|\le {b}_{N+1}$ to find a value of $N$ that guarantees that the sum of the first $N$ terms of the alternating series $\sum_{n=1}^{\infty }{(-1)}^{n+1}{b}_{n}$ differs from the infinite sum by at most the given error. Calculate the partial sum ${S}_{N}$ for this $N.$

**31.** **[T]** ${b}_{n}=1\text{/}n,$ error $<{10}^{-5}$

**32.** **[T]** ${b}_{n}=1\text{/}\ln  (n),$ $n\ge 2,$ error $<{10}^{-1}$

**Solution.** $\ln  (N+1)>10,$ $N+1>{e}^{10},$ $N\ge 22026;$ ${S}_{22026}=-0.9743\dots$

**33.** **[T]** ${b}_{n}=1\text{/}\sqrt{n},$ error $<{10}^{-3}$

**34.** **[T]** ${b}_{n}=1\text{/}{2}^{n},$ error $<{10}^{-6}$

**Solution.** ${2}^{N+1}>{10}^{6}$ or $N+1>6\;\ln  (10)\text{/}\ln  (2)=19.93.$ or $N\ge 19;$ ${S}_{19}=0.333333969\dots$

**35.** **[T]** ${b}_{n}=\ln  (1+\frac{1}{n}),$ error $<{10}^{-3}$

**36.** **[T]** ${b}_{n}=1\text{/}{n}^{2},$ error $<{10}^{-6}$

**Solution.** ${(N+1)}^{2}>{10}^{6}$ or $N>999;$ ${S}_{1000}\approx 0.822466.$

For the following exercises, indicate whether each of the following statements is true or false. If the statement is false, provide an example in which it is false.

**37.** If ${b}_{n}\ge 0$ is decreasing and $\lim_{n\to \infty }{b}_{n}=0,$ then $\sum_{n=1}^{\infty }({b}_{2n-1}-{b}_{2n})$ converges absolutely.

**38.** If ${b}_{n}\ge 0$ is decreasing, then $\sum_{n=1}^{\infty }({b}_{2n-1}-{b}_{2n})$ converges absolutely.

**Solution.** True. ${b}_{n}$ need not tend to zero since if ${c}_{n}={b}_{n}-\lim  \;{b}_{n},$ then ${c}_{2n-1}-{c}_{2n}={b}_{2n-1}-{b}_{2n}.$

**39.** If ${b}_{n}\ge 0$ and $\lim_{n\to \infty }{b}_{n}=0$ then $\sum_{n=1}^{\infty }(\frac{1}{2}({b}_{3n-2}+{b}_{3n-1})-{b}_{3n})$ converges.

**40.** If ${b}_{n}\ge 0$ is decreasing and $\sum_{n=1}^{\infty }({b}_{3n-2}+{b}_{3n-1}-{b}_{3n})$ converges then $\sum_{n=1}^{\infty }{b}_{3n-2}$ converges.

**Solution.** True. ${b}_{3n-1}-{b}_{3n}\ge 0,$ so convergence of $\sum {b}_{3n-2}$ follows from the comparison test.

**41.** If ${b}_{n}\ge 0$ is decreasing and $\sum_{n=1}^{\infty }{(-1)}^{n-1}{b}_{n}$ converges conditionally but not absolutely, then ${b}_{n}$ does not tend to zero.

**42.** Let ${a}_{n}^{+}={a}_{n}$ if ${a}_{n}\ge 0$ and ${a}_{n}^{-}=-{a}_{n}$ if ${a}_{n}<0.$ (Also, ${a}_{n}^{+}=0\;\text{if}\;{a}_{n}<0$ and ${a}_{n}^{-}=0\;\text{if}\;{a}_{n}\ge 0.)$ If $\sum_{n=1}^{\infty }{a}_{n}$ converges conditionally but not absolutely, then neither $\sum_{n=1}^{\infty }{a}_{n}^{+}$ nor $\sum_{n=1}^{\infty }{a}_{n}^{-}$ converge.

**Solution.** True. If one converges, then so must the other, implying absolute convergence.

**43.** Suppose that ${a}_{n}$ is a sequence of positive real numbers and that $\sum_{n=1}^{\infty }{a}_{n}$ converges.

Suppose that ${b}_{n}$ is an arbitrary sequence of ones and minus ones. Does $\sum_{n=1}^{\infty }{a}_{n}{b}_{n}$ necessarily converge?

**44.** Suppose that ${a}_{n}$ is a sequence such that $\sum_{n=1}^{\infty }{a}_{n}{b}_{n}$ converges for every possible sequence ${b}_{n}$ of zeros and ones. Does $\sum_{n=1}^{\infty }{a}_{n}$ converge absolutely?

**Solution.** Yes. Take ${b}_{n}=1$ if ${a}_{n}\ge 0$ and ${b}_{n}=0$ if ${a}_{n}<0.$ Then $\sum_{n=1}^{\infty }{a}_{n}{b}_{n}=\sum_{n:{a}_{n}\ge 0}{a}_{n}$ converges. Similarly, one can show $\sum_{n:{a}_{n}<0}{a}_{n}$ converges. Since both series converge, the series must converge absolutely.

The following series do not satisfy the hypotheses of the alternating series test as stated.

In each case, state which hypothesis is not satisfied. State whether the series converges absolutely.

**45.** $\sum_{n=1}^{\infty }{(-1)}^{n+1}\frac{{\sin  }^{2}n}{n}$

**46.** $\sum_{n=1}^{\infty }{(-1)}^{n+1}\frac{{\cos  }^{2}n}{n}$

**Solution.** Not decreasing. Does not converge absolutely.

**47.** $1+\frac{1}{2}-\frac{1}{3}-\frac{1}{4}+\frac{1}{5}+\frac{1}{6}-\frac{1}{7}-\frac{1}{8}+\cdots$

**48.** $1+\frac{1}{2}-\frac{1}{3}+\frac{1}{4}+\frac{1}{5}-\frac{1}{6}+\frac{1}{7}+\frac{1}{8}-\frac{1}{9}+\cdots$

**Solution.** Not alternating. Can be expressed as $\sum_{n=1}^{\infty }(\frac{1}{3n-2}+\frac{1}{3n-1}-\frac{1}{3n}),$ which diverges by comparison with $\sum \frac{1}{3n-2}.$

**49.** Show that the alternating series $1-\frac{1}{2}+\frac{1}{2}-\frac{1}{4}+\frac{1}{3}-\frac{1}{6}+\frac{1}{4}-\frac{1}{8}+\cdots$ does

not converge. What hypothesis of the alternating series test is not met?

**50.** Suppose that $\sum {a}_{n}$ converges absolutely. Show that the series consisting of the positive terms ${a}_{n}$ also converges.

**Solution.** Let ${a}^{+}{}_{n}={a}_{n}$ if ${a}_{n}\ge 0$ and ${a}^{+}{}_{n}=0$ if ${a}_{n}<0.$ Then ${a}^{+}{}_{n}\le |{a}_{n}|$ for all $n$ so the sequence of partial sums of ${a}^{+}{}_{n}$ is increasing and bounded above by the sequence of partial sums of $|{a}_{n}|,$ which converges; hence, $\sum_{n=1}^{\infty }{a}^{+}{}_{n}$ converges.

**51.** Show that the alternating series $\frac{2}{3}-\frac{3}{5}+\frac{4}{7}-\frac{5}{9}+\cdots$ does not converge. What hypothesis of the alternating series test is not met?

**52.** The formula $\cos  \;theta=1-\frac{{theta}^{2}}{2\text{!}}+\frac{{theta}^{4}}{4\text{!}}-\frac{{theta}^{6}}{6\text{!}}+\cdots$ will be derived in the next chapter. Use the remainder $|{R}_{N}|\le {b}_{N+1}$ to find a bound for the error in estimating $\cos  \;theta$ by the fifth partial sum $1-{theta}^{2}\text{/}2\text{!}+{theta}^{4}\text{/}4\text{!}-{theta}^{6}\text{/}6\text{!}+{theta}^{8}\text{/}8\text{!}$ for $theta=1,$ $theta=pi\text{/}6,$ and $theta=pi.$

**Solution.** For $N=5$ one has $|{R}_{N}|{b}_{6}={theta}^{10}\text{/}10\text{!}.$ When $theta=1,$ ${R}_{5}\le 1\text{/}10\text{!}\approx 2.75\;\times \;{10}^{-7}.$ When $theta=pi\text{/}6,$ ${R}_{5}\le {(pi\text{/}6)}^{10}\text{/}10\text{!}\approx 4.26\;\times \;{10}^{-10}.$ When $theta=pi,$ ${R}_{5}\le {pi}^{10}\text{/}10\text{!}=0.0258.$

**53.** The formula $\sin  \;theta=theta-\frac{{theta}^{3}}{3\text{!}}+\frac{{theta}^{5}}{5\text{!}}-\frac{{theta}^{7}}{7\text{!}}+\cdots$ will be derived in the next chapter. Use the remainder $|{R}_{N}|\le {b}_{N+1}$ to find a bound for the error in estimating $\sin  \;theta$ by the fifth partial sum $theta-{theta}^{3}\text{/}3\text{!}+{theta}^{5}\text{/}5\text{!}-{theta}^{7}\text{/}7\text{!}+{theta}^{9}\text{/}9\text{!}$ for $theta=1,$ $theta=pi\text{/}6,$ and $theta=pi.$

**54.** How many terms in $\cos  \;theta=1-\frac{{theta}^{2}}{2\text{!}}+\frac{{theta}^{4}}{4\text{!}}-\frac{{theta}^{6}}{6\text{!}}+\cdots$ are needed to approximate $\cos  \;1$ accurate to an error of at most $0.00001\text{?}$

**Solution.** Let ${b}_{n}=1\text{/}(2n-2)\text{!}.$ Then ${R}_{N}\le 1\text{/}(2N)\text{!}<0.00001$ when $(2N)\text{!}>{10}^{5}$ or $N=5$ and $1-\frac{1}{2\text{!}}+\frac{1}{4\text{!}}-\frac{1}{6\text{!}}+\frac{1}{8\text{!}}=0.540325\dots ,$ whereas $\cos  \;1=0.5403023\dots$

**55.** How many terms in $\sin  \;theta=theta-\frac{{theta}^{3}}{3\text{!}}+\frac{{theta}^{5}}{5\text{!}}-\frac{{theta}^{7}}{7\text{!}}+\cdots$ are needed to approximate $\sin  \;1$ accurate to an error of at most $0.00001\text{?}$

**56.** Sometimes the alternating series $\sum_{n=1}^{\infty }{(-1)}^{n-1}{b}_{n}$ converges to a certain fraction of an absolutely convergent series $\sum_{n=1}^{\infty }{b}_{n}$ at a faster rate. Given that $\sum_{n=1}^{\infty }\frac{1}{{n}^{2}}=\frac{{pi}^{2}}{6},$ find $12=1-\frac{1}{{2}^{2}}+\frac{1}{{3}^{2}}-\frac{1}{{4}^{2}}+\cdots .$ Which of the series $6\sum_{n=1}^{\infty }\frac{1}{{n}^{2}}$ and $S\sum_{n=1}^{\infty }\frac{{(-1)}^{n-1}}{{n}^{2}}$ gives a better estimation of ${pi}^{2}$ using $1000$ terms?

**Solution.** Let $T=\sum \frac{1}{{n}^{2}}.$ Then $T-S=\frac{1}{2}T,$ so $S=T\text{/}2.$ $\sqrt{6\;\times \;\sum_{n=1}^{1000}1\text{/}{n}^{2}}=3.140638\dots ;$ $\sqrt{12\;\times \;\sum_{n=1}^{1000}{(-1)}^{n-1}\text{/}{n}^{2}}=3.141591\dots ;$

$pi=3.141592\dots .$ The alternating series is more accurate for $1000$ terms.

The following alternating series converge to given multiples of $pi.$ Find the value of $N$ predicted by the remainder estimate such that the $N\text{th}$ partial sum of the series accurately approximates the left-hand side to within the given error. Find the minimum $N$ for which the error bound holds, and give the desired approximate value in each case. Up to $15$ decimals places, $pi=3.141592653589793\dots .$

**57.** **[T]** $\frac{pi}{4}=\sum_{n=0}^{\infty }\frac{{(-1)}^{n}}{2n+1},$ error $<0.0001$

**58.** **[T]** $\frac{pi}{\sqrt{12}}=\sum_{k=0}^{\infty }\frac{{(-3)}^{-k}}{2k+1},$ error $<0.0001$

**Solution.** $N=6,$ ${S}_{N}=0.9068$

**59.** **[T]** The series $\sum_{n=0}^{\infty }\frac{\sin  (x+pin)}{x+pin}$ plays an important role in signal processing. Show that $\sum_{n=0}^{\infty }\frac{\sin  (x+pin)}{x+pin}$ converges whenever $0<x<pi.$ (*Hint:* Use the formula for the sine of a sum of angles.)

**60.** **[T]** If $\sum_{n=1}^{N}{(-1)}^{n-1}\frac{1}{n}\to \ln  \;2,$ what is $1+\frac{1}{3}+\frac{1}{5}-\frac{1}{2}-\frac{1}{4}-\frac{1}{6}+\frac{1}{7}+\frac{1}{9}+\frac{1}{11}-\frac{1}{8}-\frac{1}{10}-\frac{1}{12}+\cdots \text{?}$

**Solution.** $\ln  (2).$ The $3n\text{th}$ partial sum is the same as that for the alternating harmonic series.

**61.** **[T]** Plot the series $\sum_{n=1}^{100}\frac{\cos  (2pinx)}{n}$ for $0\le x<1.$ Explain why $\sum_{n=1}^{100}\frac{\cos  (2pinx)}{n}$ diverges when $x=0,1.$ How does the series behave for other $x\text{?}$

**62.** **[T]** Plot the series $\sum_{n=1}^{100}\frac{\sin  (2pinx)}{n}$ for $0\le x<1$ and comment on its behavior

**Solution.** The series jumps rapidly near the endpoints. For $x$ away from the endpoints, the graph looks like $pi(1\text{/}2-x).$

![This shows a function in quadrants 1 and 4 that begins at (0, 0), sharply increases to just below 1.5 close to the y axis, decreases linearly, crosses the x axis at 0.5, continues to decrease linearly, and sharply increases just before 1 to 0.](images/CNX_Calc_Figure_09_05_202.jpg)

**63.** **[T]** Plot the series $\sum_{n=1}^{100}\frac{\cos  (2pinx)}{{n}^{2}}$ for $0\le x<1$ and describe its graph.

**64.** **[T]** The alternating harmonic series converges because of cancellation among its terms. Its sum is known because the cancellation can be described explicitly. A random harmonic series is one of the form $\sum_{n=1}^{\infty }\frac{{S}_{n}}{n},$ where ${s}_{n}$ is a randomly generated sequence of $\pm 1\text{'s}$ in which the values $\pm 1$ are equally likely to occur. Use a random number generator to produce $1000$ random $\pm 1\text{s}$ and plot the partial sums ${S}_{N}=\sum_{n=1}^{N}\frac{{s}_{n}}{n}$ of your random harmonic sequence for $N=1$ to $1000.$ Compare to a plot of the first $1000$ partial sums of the harmonic series.

**Solution.** Here is a typical result. The top curve consists of partial sums of the harmonic series. The bottom curve plots partial sums of a random harmonic series.

![This shows two curves. The top is an increasing concave down curve. The bottom is a jagged, random harmonic series plot that stays close to 0.](images/CNX_Calc_Figure_09_05_204.jpg)

**65.** **[T]** Estimates of $\sum_{n=1}^{\infty }\frac{1}{{n}^{2}}$ can be *accelerated* by writing its partial sums as $\sum_{n=1}^{N}\frac{1}{{n}^{2}}=\sum_{n=1}^{N}\frac{1}{n(n+1)}+\sum_{n=1}^{N}\frac{1}{{n}^{2}(n+1)}$ and recalling that $\sum_{n=1}^{N}\frac{1}{n(n+1)}=1-\frac{1}{N+1}$ converges to one as $N\to \infty .$ Compare the estimate of ${pi}^{2}\text{/}6$ using the sums $\sum_{n=1}^{1000}\frac{1}{{n}^{2}}$ with the estimate using $1+\sum_{n=1}^{1000}\frac{1}{{n}^{2}(n+1)}.$

**66.** **[T]** The *Euler transform* rewrites $S=\sum_{n=0}^{\infty }{(-1)}^{n}{b}_{n}$ as $S=\sum_{n=0}^{\infty }{(-1)}^{n}{2}^{-n-1}\sum_{m=0}^{n}(\begin{matrix}n\\m\end{matrix}){b}_{n-m}.$ For the alternating harmonic series, it takes the form $\ln  (2)=\sum_{n=1}^{\infty }\frac{{(-1)}^{n-1}}{n}=\sum_{n=1}^{\infty }\frac{1}{n{2}^{n}}.$ Compute partial sums of $\sum_{n=1}^{\infty }\frac{1}{n{2}^{n}}$ until they approximate $\ln  (2)$ accurate to within $0.0001.$ How many terms are needed? Compare this answer to the number of terms of the alternating harmonic series are needed to estimate $\ln  (2).$

**Solution.** By the alternating series test, $|{S}_{n}-S|\le {b}_{n+1},$ so one needs ${10}^{4}$ terms of the alternating harmonic series to estimate $\ln  (2)$ to within $0.0001.$ The first $10$ partial sums of the series $\sum_{n=1}^{\infty }\frac{1}{n{2}^{n}}$ are (up to four decimals) $0.5000,0.6250,0.6667,0.6823,0.6885,0.6911,0.6923,0.6928,0.6930,0.6931$ and the tenth partial sum is within $0.0001$ of $\ln  (2)=0.6931\dots .$

**67.** **[T]** In the text it was stated that a conditionally convergent series can be rearranged to converge to any number. Here is a slightly simpler, but similar, fact. If ${a}_{n}\ge 0$ is such that ${a}_{n}\to 0$ as $n\to \infty$ but $\sum_{n=1}^{\infty }{a}_{n}$ diverges, then, given any number $A$ there is a sequence ${s}_{n}$ of $\pm 1\text{'s}$ such that $\sum_{n=1}^{\infty }{a}_{n}{s}_{n}\to A.$ Show this for $A>0$ as follows.

1. Recursively define ${s}_{n}$ by ${s}_{n}=1$ if ${S}_{n-1}=\sum_{k=1}^{n-1}{a}_{k}{s}_{k}<A$ and ${s}_{n}=-1$ otherwise.
2. Explain why eventually ${S}_{n}\ge A,$ and for any $m$ larger than this $n,$ $A-{a}_{m}\le {S}_{m}\le A+{a}_{m}.$
3. Explain why this implies that ${S}_{n}\to A$ as $n\to \infty .$

### Key Terms

- **absolute convergence** — if the series $\sum_{n=1}^{\infty }|{a}_{n}|$ converges, the series $\sum_{n=1}^{\infty }{a}_{n}$ is said to converge absolutely
- **alternating series** — a series of the form $\sum_{n=1}^{\infty }{(-1)}^{n+1}{b}_{n}$ or $\sum_{n=1}^{\infty }{(-1)}^{n}{b}_{n},$ where ${b}_{n}\ge 0,$ is called an alternating series
- **alternating series test** — for an alternating series of either form, if ${b}_{n+1}\le {b}_{n}$ for all integers $n\ge 1$ and ${b}_{n}\to 0,$ then an alternating series converges
- **conditional convergence** — if the series $\sum_{n=1}^{\infty }{a}_{n}$ converges, but the series $\sum_{n=1}^{\infty }|{a}_{n}|$ diverges, the series $\sum_{n=1}^{\infty }{a}_{n}$ is said to converge conditionally


## 5.6. Ratio and Root Tests


**Learning Objectives.**

- Use the ratio test to determine absolute convergence of a series.
- Use the root test to determine absolute convergence of a series.
- Describe a strategy for testing the convergence of a given series.

In this section, we prove the last two series convergence tests: the ratio test and the root test. These tests are particularly nice because they do not require us to find a comparable series. The ratio test will be especially useful in the discussion of power series in the next chapter.

Throughout this chapter, we have seen that no single convergence test works for all series. Therefore, at the end of this section we discuss a strategy for choosing which convergence test to use for a given series.

### Ratio Test

Consider a series $\sum_{n=1}^{\infty }{a}_{n}.$ From our earlier discussion and examples, we know that $\lim_{n\to \infty }{a}_{n}=0$ is not a sufficient condition for the series to converge. Not only do we need ${a}_{n}\to 0,$ but we need ${a}_{n}\to 0$ quickly enough. For example, consider the series $\sum_{n=1}^{\infty }1\text{/}n$ and the series $\sum_{n=1}^{\infty }1\text{/}{n}^{2}.$ We know that $1\text{/}n\to 0$ and $1\text{/}{n}^{2}\to 0.$ However, only the series $\sum_{n=1}^{\infty }1\text{/}{n}^{2}$ converges. The series $\sum_{n=1}^{\infty }1\text{/}n$ diverges because the terms in the sequence $\{1\text{/}n\}$ do not approach zero fast enough as $n\to \infty .$ Here we introduce the *ratio test*, which provides a way of measuring how fast the terms of a series approach zero.

> **Ratio Test.** Let $\sum_{n=1}^{\infty }{a}_{n}$ be a series with nonzero terms. Let
> $$rho=\lim_{n\to \infty }|\frac{{a}_{n+1}}{{a}_{n}}|.$$
> 1. If $0\le rho<1,$ then $\sum_{n=1}^{\infty }{a}_{n}$ converges absolutely.
> 2. If $rho>1$ or $rho=\infty ,$ then $\sum_{n=1}^{\infty }{a}_{n}$ diverges.
> 3. If $rho=1,$ the test does not provide any information.

#### Proof

Let $\sum_{n=1}^{\infty }{a}_{n}$ be a series with nonzero terms.

We begin with the proof of part i. In this case, $rho=\lim_{n\to \infty }|\frac{{a}_{n+1}}{{a}_{n}}|<1.$ Since $0\le rho<1,$ there exists $R$ such that $0\le rho<R<1.$ Let $epsilon=R-rho>0.$ By the definition of limit of a sequence, there exists some integer $N$ such that

$$||\frac{{a}_{n+1}}{{a}_{n}}|-rho|<epsilon\;\text{for all}\;n\ge N.$$

Therefore,

$$|\frac{{a}_{n+1}}{{a}_{n}}|<rho+epsilon=R\;\text{for all}\;n\ge N$$

and, thus,

$$\begin{matrix}|{a}_{N+1}|<R|{a}_{N}|\\|{a}_{N+2}|<R|{a}_{N+1}|<{R}^{2}|{a}_{N}|\\|{a}_{N+3}|<R|{a}_{N+2}|<{R}^{2}|{a}_{N+1}|<{R}^{3}|{a}_{N}|\\|{a}_{N+4}|<R|{a}_{N+3}|<{R}^{2}|{a}_{N+2}|<{R}^{3}|{a}_{N+1}|<{R}^{4}|{a}_{N}|\\\vdots .\end{matrix}$$

Since $R<1,$ the geometric series

$$R|{a}_{N}|+{R}^{2}|{a}_{N}|+{R}^{3}|{a}_{N}|+\cdots$$

converges. Given the inequalities above, we can apply the comparison test and conclude that the series

$$|{a}_{N+1}|+|{a}_{N+2}|+|{a}_{N+3}|+|{a}_{N+4}|+\cdots$$

converges. Therefore, since

$$\sum_{n=1}^{\infty }|{a}_{n}|=\sum_{n=1}^{N}|{a}_{n}|+\sum_{n=N+1}^{\infty }|{a}_{n}|$$

where $\sum_{n=1}^{N}|{a}_{n}|$ is a finite sum and $\sum_{n=N+1}^{\infty }|{a}_{n}|$ converges, we conclude that $\sum_{n=1}^{\infty }|{a}_{n}|$ converges.

For part ii.

Now suppose $rho=\left| \frac{{a}_{n+1}}{{a}_{n}} \right|>1$.

There exists some $N$ such that $\left| \frac{{a}_{n+1}}{{a}_{n}} \right|>1$ for all $n\ge N$.

Then $\left| {a}_{n-} \right|>\left| {a}_{n} \right|$.

Now because $\left| {a}_{n-} \right|>\left| {a}_{n} \right|$ for all $n\ge N$, we know that $\left| {a}_{n} \right|\ne 0$.

It follows that $\left| {a}_{n} \right|\ne 0$.

By the divergence test, the series $\sum_{n=1}^{\infty }{a}_{n}$ diverges.

$$|{a}_{N+1}|+|{a}_{N+2}|+|{a}_{N+3}|+\cdots$$

diverges, and therefore the series $\sum_{n=1}^{\infty }|{a}_{n}|$ diverges.

For part iii. we show that the test does not provide any information if $rho=1$ by considering the $p-\text{series}$ $\sum_{n=1}^{\infty }1\text{/}{n}^{p}.$ For any real number $p,$

$$rho=\lim_{n\to \infty }\frac{1\text{/}{(n+1)}^{p}}{1\text{/}{n}^{p}}=\lim_{n\to \infty }\frac{{n}^{p}}{{(n+1)}^{p}}=1.$$

However, we know that if $p\le 1,$ the $p-\text{series}$ $\sum_{n=1}^{\infty }1\text{/}{n}^{p}$ diverges, whereas $\sum_{n=1}^{\infty }1\text{/}{n}^{p}$ converges if $p>1.$

□

The ratio test is particularly useful for series whose terms contain factorials or exponentials, where the ratio of terms simplifies the expression. The ratio test is convenient because it does not require us to find a comparative series. The drawback is that the test sometimes does not provide any information regarding convergence.

**Example 5.23.** *Using the Ratio Test.* For each of the following series, use the ratio test to determine whether the series converges or diverges.

1. $\sum_{n=1}^{\infty }\frac{{2}^{n}}{n\text{!}}$
2. $\sum_{n=1}^{\infty }\frac{{n}^{n}}{n\text{!}}$
3. $\sum_{n=1}^{\infty }\frac{{(-1)}^{n}{(n\text{!})}^{2}}{(2n)\text{!}}$

**Solution.** 1. From the ratio test, we can see that
  $$rho=\lim_{n\to \infty }\frac{{2}^{n+1}\text{/}(n+1)\text{!}}{{2}^{n}\text{/}n\text{!}}=\lim_{n\to \infty }\frac{{2}^{n+1}}{(n+1)\text{!}}\cdot  \frac{n\text{!}}{{2}^{n}}.$$
  Since $(n+1)\text{!}=(n+1)\cdot  n\text{!},$
  $$rho=\lim_{n\to \infty }\frac{2}{n+1}=0.$$
  Since $rho<1,$ the series converges.
2. We can see that
  $$\begin{matrix}rho & =\lim_{n\to \infty }\frac{{(n+1)}^{n+1}\text{/}(n+1)\text{!}}{{n}^{n}\text{/}n\text{!}}\\ & =\lim_{n\to \infty }\frac{{(n+1)}^{n+1}}{(n+1)\text{!}}\cdot  \frac{n\text{!}}{{n}^{n}}\\ & =\lim_{n\to \infty }{(\frac{n+1}{n})}^{n}=\lim_{n\to \infty }{(1+\frac{1}{n})}^{n}=e.\end{matrix}$$
  Since $rho>1,$ the series diverges.
3. Since
  $$\begin{matrix}|\frac{{(-1)}^{n+1}{((n+1)\text{!})}^{2}\text{/}(2(n+1))\text{!}}{{(-1)}^{n}{(n\text{!})}^{2}\text{/}(2n)\text{!}}| & =\frac{(n+1)\text{!}(n+1)\text{!}}{(2n+2)\text{!}}\cdot  \frac{(2n)\text{!}}{n\text{!}n\text{!}}\\ & =\frac{(n+1)(n+1)}{(2n+2)(2n+1)}\end{matrix}$$
  we see that
  $$rho=\lim_{n\to \infty }\frac{(n+1)(n+1)}{(2n+2)(2n+1)}=\frac{1}{4}.$$
  Since $rho<1,$ the series converges.

**Checkpoint 5.21.** Use the ratio test to determine whether the series $\sum_{n=1}^{\infty }\frac{{n}^{3}}{{3}^{n}}$ converges or diverges.

**Solution.** The series converges.

**Hint.** Evaluate $\lim_{n\to \infty }\frac{{(n+1)}^{3}}{{3}^{n+1}}\cdot  \frac{{3}^{n}}{{n}^{3}}.$

#### Root Test

The approach of the *root test* is similar to that of the ratio test. Consider a series $\sum_{n=1}^{\infty }{a}_{n}$ such that $\lim_{n\to \infty }\sqrt[n]{|{a}_{n}|}=rho$ for some real number $rho.$ Then for $N$ sufficiently large, $|{a}_{N}|\approx {rho}^{N}.$ Therefore, we can approximate $\sum_{n=N}^{\infty }|{a}_{n}|$ by writing

$$|{a}_{N}|+|{a}_{N+1}|+|{a}_{N+2}|+\cdots \approx {rho}^{N}+{rho}^{N+1}+{rho}^{N+2}+\cdots .$$

The expression on the right-hand side is a geometric series. As in the ratio test, the series $\sum_{n=1}^{\infty }{a}_{n}$ converges absolutely if $0\le rho<1$ and the series diverges if $rho\ge 1.$ If $rho=1,$ the test does not provide any information. For example, for any *p*-series, $\sum_{n=1}^{\infty }1\text{/}{n}^{p},$ we see that

$$rho=\lim_{n\to \infty }\sqrt[n]{|\frac{1}{{n}^{p}}|}=\lim_{n\to \infty }\frac{1}{{n}^{p\text{/}n}}.$$

To evaluate this limit, we use the natural logarithm function. Doing so, we see that

$$\ln  \;rho=\ln  (\lim_{n\to \infty }\frac{1}{{n}^{p\text{/}n}})=\lim_{n\to \infty }\ln  {(\frac{1}{n})}^{p\text{/}n}=\lim_{n\to \infty }\frac{p}{n}\cdot  \ln  (\frac{1}{n})=\lim_{n\to \infty }\frac{p\;\ln  (1\text{/}n)}{n}.$$

Using L’Hôpital’s rule, it follows that $\ln  \;rho=0,$ and therefore $rho=1$ for all $p.$ However, we know that the *p*-series only converges if $p>1$ and diverges if $p<1.$

> **Root Test.** Consider the series $\sum_{n=1}^{\infty }{a}_{n}.$ Let
> $$rho=\lim_{n\to \infty }\sqrt[n]{|{a}_{n}|}.$$
> 1. If $0\le rho<1,$ then $\sum_{n=1}^{\infty }{a}_{n}$ converges absolutely.
> 2. If $rho>1$ or $rho=\infty ,$ then $\sum_{n=1}^{\infty }{a}_{n}$ diverges.
> 3. If $rho=1,$ the test does not provide any information.

The root test is useful for series whose terms involve exponentials. In particular, for a series whose terms ${a}_{n}$ satisfy $|{a}_{n}|={b}_{n}^{n},$ then $\sqrt[n]{|{a}_{n}|}={b}_{n}$ and we need only evaluate $\lim_{n\to \infty }{b}_{n}.$

**Example 5.24.** *Using the Root Test.* For each of the following series, use the root test to determine whether the series converges or diverges.

1. $\sum_{n=1}^{\infty }\frac{{({n}^{2}+3n)}^{n}}{{(4{n}^{2}+5)}^{n}}$
2. $\sum_{n=2}^{\infty }\frac{{n}^{n}}{{(\ln  (n))}^{n}}$

**Solution.** 1. To apply the root test, we compute
  $$rho=\lim_{n\to \infty }\sqrt[n]{{({n}^{2}+3n)}^{n}\text{/}{(4{n}^{2}+5)}^{n}}=\lim_{n\to \infty }\frac{{n}^{2}+3n}{4{n}^{2}+5}=\frac{1}{4}.$$
  Since $rho<1,$ the series converges absolutely.
2. We have
  $$rho=\lim_{n\to \infty }\sqrt[n]{{n}^{n}\text{/}{(\ln  \;n)}^{n}}=\lim_{n\to \infty }\frac{n}{\ln  \;n}=\infty \;\text{by L’Hôpital’s rule}.$$
  Since $rho=\infty ,$ the series diverges.

**Checkpoint 5.22.** Use the root test to determine whether the series $\sum_{n=1}^{\infty }1\text{/}{n}^{n}$ converges or diverges.

**Solution.** The series converges.

**Hint.** Evaluate $\lim_{n\to \infty }\sqrt[n]{1\text{/}{n}^{n}}$ using L’Hôpital’s rule.

### Choosing a Convergence Test

At this point, we have a long list of convergence tests. However, not all tests can be used for all series. When given a series, we must determine which test is the best to use. Here is a strategy for finding the best test to apply.

> **Choosing a Convergence Test for a Series.** Consider a series $\sum_{n=1}^{\infty }{a}_{n}.$ In the steps below, we outline a strategy for determining whether the series converges.
> 1. Is $\sum_{n=1}^{\infty }{a}_{n}$ a familiar series? For example, is it the harmonic series (which diverges) or the alternating harmonic series (which converges)? Is it a $p-\text{series}$ or geometric series? If so, check the power $p$ or the ratio $r$ to determine if the series converges.
> 2. Is it an alternating series? Are we interested in absolute convergence or just convergence? If we are just interested in whether the series converges, apply the alternating series test. If we are interested in absolute convergence, proceed to step $3,$ considering the series of absolute values $\sum_{n=1}^{\infty }|{a}_{n}|.$
> 3. Is the series similar to a $p-\text{series}$ or geometric series? If so, try the comparison test or limit comparison test.
> 4. Do the terms in the series contain a factorial or power? If the terms are powers such that ${a}_{n}={b}_{n}^{n},$ try the root test first. Otherwise, try the ratio test first.
> 5. Use the divergence test. If this test does not provide any information, try the integral test.

> Visit this [website](http://www.openstax.org/l/20_series2) for more information on testing series for convergence, plus general information on sequences and series.

**Example 5.25.** *Using Convergence Tests.* For each of the following series, determine which convergence test is the best to use and explain why. Then determine if the series converges or diverges. If the series is an alternating series, determine whether it converges absolutely, converges conditionally, or diverges.

1. $\sum_{n=1}^{\infty }\frac{{n}^{2}+2n}{{n}^{3}+3{n}^{2}+1}$
2. $\sum_{n=1}^{\infty }\frac{{(-1)}^{n+1}(3n+1)}{n\text{!}}$
3. $\sum_{n=1}^{\infty }\frac{{e}^{n}}{{n}^{3}}$
4. $\sum_{n=1}^{\infty }\frac{{3}^{n}}{{(n+1)}^{n}}$

**Solution.** 1. Step 1. The series is not a $p-\text{series}$ or geometric series. 
Step 2. The series is not alternating. 
Step 3. For large values of $n,$ we approximate the series by the expression
  $$\frac{{n}^{2}+2n}{{n}^{3}+3{n}^{2}+1}\approx \frac{{n}^{2}}{{n}^{3}}=\frac{1}{n}.$$
  Therefore, it seems reasonable to apply the comparison test or limit comparison test using the series $\sum_{n=1}^{\infty }1\text{/}n.$ Using the limit comparison test, we see that
  $$\lim_{n\to \infty }\frac{({n}^{2}+2n)\text{/}({n}^{3}+3{n}^{2}+1)}{1\text{/}n}=\lim_{n\to \infty }\frac{{n}^{3}+2{n}^{2}}{{n}^{3}+3{n}^{2}+1}=1.$$
  Since the series $\sum_{n=1}^{\infty }1\text{/}n$ diverges, this series diverges as well.
2. Step 1.The series is not a familiar series. 
Step 2. The series is alternating. Since we are interested in absolute convergence, consider the series
  $$\sum_{n=1}^{\infty }\frac{3n}{(n+1)\text{!}}.$$
  Step 3. The series is not similar to a *p*-series or geometric series. 
  Step 4. Since each term contains a factorial, apply the ratio test. We see that
  $$\lim_{n\to \infty }\frac{(3(n+1))\text{/}(n+1)\text{!}}{(3n+1)\text{/}n\text{!}}=\lim_{n\to \infty }\frac{3n+3}{(n+1)\text{!}}\cdot  \frac{n\text{!}}{3n+1}=\lim_{n\to \infty }\frac{3n+3}{(n+1)(3n+1)}=0.$$
  Therefore, this series converges, and we conclude that the original series converges absolutely, and thus converges.
3. Step 1. The series is not a familiar series. 
Step 2. It is not an alternating series. 
Step 3. There is no obvious series with which to compare this series. 
Step 4. There is no factorial. There is a power, but it is not an ideal situation for the root test. 
Step 5. To apply the divergence test, we calculate that
  $$\lim_{n\to \infty }\frac{{e}^{n}}{{n}^{3}}=\infty .$$
  Therefore, by the divergence test, the series diverges.
4. Step 1. This series is not a familiar series. 
Step 2. It is not an alternating series. 
Step 3. There is no obvious series with which to compare this series. 
Step 4. Since each term is a power of $n,$ we can apply the root test. Since
  $$\lim_{n\to \infty }\sqrt[n]{{(\frac{3}{n+1})}^{n}}=\lim_{n\to \infty }\frac{3}{n+1}=0,$$
  by the root test, we conclude that the series converges.

**Checkpoint 5.23.** For the series $\sum_{n=1}^{\infty }\frac{{2}^{n}}{{3}^{n}+n},$ determine which convergence test is the best to use and explain why.

**Solution.** The comparison test because ${2}^{n}\text{/}({3}^{n}+n)<{2}^{n}\text{/}{3}^{n}$ for all positive integers $n.$ The limit comparison test could also be used.

**Hint.** The series is similar to the geometric series $\sum_{n=1}^{\infty }{(\frac{2}{3})}^{n}.$

In Section 5.6, we summarize the convergence tests and when each can be applied. Note that while the comparison test, limit comparison test, and integral test require the series $\sum_{n=1}^{\infty }{a}_{n}$ to have nonnegative terms, if $\sum_{n=1}^{\infty }{a}_{n}$ has negative terms, these tests can be applied to $\sum_{n=1}^{\infty }|{a}_{n}|$ to test for absolute convergence.

|  |  |  |
|---|---|---|
| **Divergence Test** $\sum_{n=1}^{\infty }{a}_{n},$ $\lim_{n\to \infty }{a}_{n}.$ | $\lim_{n\to \infty }{a}_{n}=0,$ |  |
| $\lim_{n\to \infty }{a}_{n}\ne 0,$ |  |  |
| **Geometric Series** $\sum_{n=1}^{\infty }a{r}^{n-1}$ | $\|r\|<1,$ $a\text{/}(1-r).$ | $a+ar+a{r}^{2}+\cdots ,$ $a$ $r$ |
| $\|r\|\ge 1,$ |  |  |
| ***p*-Series** $\sum_{n=1}^{\infty }\frac{1}{{n}^{p}}$ | $p>1,$ | $p=1,$ $\sum_{n=1}^{\infty }1\text{/}n.$ |
| $p\le 1,$ |  |  |
| **Comparison Test** $\sum_{n=1}^{\infty }{a}_{n}$ $\sum_{n=1}^{\infty }{b}_{n}.$ | ${a}_{n}\le {b}_{n}$ $n\ge N$ $\sum_{n=1}^{\infty }{b}_{n}$ $\sum_{n=1}^{\infty }{a}_{n}$ | $p$ |
| ${a}_{n}\ge {b}_{n}$ $n\ge N$ $\sum_{n=1}^{\infty }{b}_{n}$ $\sum_{n=1}^{\infty }{a}_{n}$ |  |  |
| **Limit Comparison Test** $\sum_{n=1}^{\infty }{a}_{n}$ $\sum_{n=1}^{\infty }{b}_{n}$ $L=\lim_{n\to \infty }\frac{{a}_{n}}{{b}_{n}}.$ | $L$ $L\ne 0,$ $\sum_{n=1}^{\infty }{a}_{n}$ $\sum_{n=1}^{\infty }{b}_{n}$ | $p$ |
| $L=0$ $\sum_{n=1}^{\infty }{b}_{n}$ $\sum_{n=1}^{\infty }{a}_{n}$ |  |  |
| $L=\infty$ $\sum_{n=1}^{\infty }{b}_{n}$ $\sum_{n=1}^{\infty }{a}_{n}$ |  |  |
| **Integral Test** $f$ ${a}_{n}=f(n)$ $n\ge N,$ ${\int }_{N}^{\infty }f(x)dx.$ | ${\int }_{N}^{\infty }f(x)dx$ $\sum_{n=1}^{\infty }{a}_{n}$ | $f$ |
| **Alternating Series** $\sum_{n=1}^{\infty }{(-1)}^{n+1}{b}_{n}\;\text{or}\;\sum_{n=1}^{\infty }{(-1)}^{n}{b}_{n}$ | ${b}_{n+1}\le {b}_{n}$ $n\ge 1$ ${b}_{n}\to 0,$ |  |
| **Ratio Test** $\sum_{n=1}^{\infty }{a}_{n}$ $rho=\lim_{n\to \infty }\|\frac{{a}_{n+1}}{{a}_{n}}\|.$ | $0\le rho<1,$ |  |
| $rho>1\;\text{or}\;rho=\infty ,$ |  |  |
| $rho=1,$ |  |  |
| **Root Test** $\sum_{n=1}^{\infty }{a}_{n},$ $rho=\lim_{n\to \infty }\sqrt[n]{\|{a}_{n}\|}.$ | $0\le rho<1,$ | $\|{a}_{n}\|={b}_{n}^{n}.$ |
| $rho>1\;\text{or}\;rho=\infty ,$ |  |  |
| $rho=1,$ |  |  |

> **Series Converging to $pi$ and $1\text{/}pi$.** Dozens of series exist that converge to $pi$ or an algebraic expression containing $pi.$ Here we look at several examples and compare their rates of convergence. By rate of convergence, we mean the number of terms necessary for a partial sum to be within a certain amount of the actual value. The series representations of $pi$ in the first two examples can be explained using Maclaurin series, which are discussed in the next chapter. The third example relies on material beyond the scope of this text.
> 1. The series
>   $$pi=4\sum_{n=1}^{\infty }\frac{{(-1)}^{n+1}}{2n-1}=4-\frac{4}{3}+\frac{4}{5}-\frac{4}{7}+\frac{4}{9}-\cdots$$
>   was discovered by Gregory and Leibniz in the late $1600\text{s}\text{.}$ This result follows from the Maclaurin series for $f(x)={\tan  }^{-1}x.$ We will discuss this series in the next chapter.
>   1. Prove that this series converges.
>   2. Evaluate the partial sums ${S}_{n}$ for $n=10,20,50,100.$
>   3. Use the remainder estimate for alternating series to get a bound on the error ${R}_{n}.$
>   4. What is the smallest value of $N$ that guarantees $|{R}_{N}|<0.01\text{?}$ Evaluate ${S}_{N}.$
> 2. The series
>   $$\begin{matrix}pi & =6\sum_{n=0}^{\infty }\frac{(2n)\text{!}}{{2}^{4n+1}{(n\text{!})}^{2}(2n+1)}\\ & =6(\frac{1}{2}+\frac{1}{2\cdot  3}{(\frac{1}{2})}^{3}+\frac{1\cdot  3}{2\cdot  4\cdot  5}\cdot  {(\frac{1}{2})}^{5}+\frac{1\cdot  3\cdot  5}{2\cdot  4\cdot  6\cdot  7}{(\frac{1}{2})}^{7}+\cdots )\end{matrix}$$
>   has been attributed to Newton in the late $1600\text{s}\text{.}$ The proof of this result uses the Maclaurin series for $f(x)={\sin  }^{-1}x.$
>   1. Prove that the series converges.
>   2. Evaluate the partial sums ${S}_{n}$ for $n=5,10,20.$
>   3. Compare ${S}_{n}$ to $pi$ for $n=5,10,20$ and discuss the number of correct decimal places.
> 3. The series
>   $$\frac{1}{pi}=\frac{\sqrt{8}}{9801}\sum_{n=0}^{\infty }\frac{(4n)\text{!}(1103+26390n)}{{(n\text{!})}^{4}{396}^{4n}}$$
>   was discovered by Ramanujan in the early $1900\text{s}\text{.}$ William Gosper, Jr., used this series to calculate $pi$ to an accuracy of more than $17$ million digits in the $\text{mid-}1980\text{s}\text{.}$ At the time, that was a world record. Since that time, this series and others by Ramanujan have led mathematicians to find many other series representations for $pi$ and $1\text{/}pi.$
>   1. Prove that this series converges.
>   2. Evaluate the first term in this series. Compare this number with the value of $pi$ from a calculating utility. To how many decimal places do these two numbers agree? What if we add the first two terms in the series?
>   3. Investigate the life of Srinivasa Ramanujan $(1887-1920)$ and write a brief summary. Ramanujan is one of the most fascinating stories in the history of mathematics. He was basically self-taught, with no formal training in mathematics, yet he contributed in highly original ways to many advanced areas of mathematics.

### Key Concepts

- For the ratio test, we consider
  $$rho=\lim_{n\to \infty }|\frac{{a}_{n+1}}{{a}_{n}}|.$$
  If $rho<1,$ the series $\sum_{n=1}^{\infty }{a}_{n}$ converges absolutely. If $rho>1,$ the series diverges. If $rho=1,$ the test does not provide any information. This test is useful for series whose terms involve factorials.
- For the root test, we consider
  $$rho=\lim_{n\to \infty }\sqrt[n]{|{a}_{n}|}.$$
  If $rho<1,$ the series $\sum_{n=1}^{\infty }{a}_{n}$ converges absolutely. If $rho>1,$ the series diverges. If $rho=1,$ the test does not provide any information. The root test is useful for series whose terms involve powers.
- For a series that is similar to a geometric series or $p-\text{series,}$ consider one of the comparison tests.

### Exercises

Use the ratio test to determine whether $\sum_{n=1}^{\infty }{a}_{n}$ converges, where ${a}_{n}$ is given in the following problems. State if the ratio test is inconclusive.

**1.** ${a}_{n}=1\text{/}n\text{!}$

**Solution.** ${a}_{n+1}\text{/}{a}_{n}\to 0.$ Converges.

**2.** ${a}_{n}={10}^{n}\text{/}n\text{!}$

**3.** ${a}_{n}={n}^{2}\text{/}{2}^{n}$

**Solution.** $\frac{{a}_{n+1}}{{a}_{n}}=\frac{1}{2}{(\frac{n+1}{n})}^{2}\to 1\text{/}2<1.$ Converges.

**4.** ${a}_{n}={n}^{10}\text{/}{2}^{n}$

**5.** $\sum_{n=1}^{\infty }\frac{{(n\text{!})}^{3}}{(3n)\text{!}}$

**Solution.** $\frac{{a}_{n+1}}{{a}_{n}}\to 1\text{/}27<1.$ Converges.

**6.** $\sum_{n=1}^{\infty }\frac{{2}^{3n}{(n\text{!})}^{3}}{(3n)\text{!}}$

**7.** $\sum_{n=1}^{\infty }\frac{(2n)\text{!}}{{n}^{2n}}$

**Solution.** $\frac{{a}_{n+1}}{{a}_{n}}\to 4\text{/}{e}^{2}<1.$ Converges.

**8.** $\sum_{n=1}^{\infty }\frac{(2n)\text{!}}{{(2n)}^{n}}$

**9.** $\sum_{n=1}^{\infty }\frac{n\text{!}}{{(n\text{/}e)}^{n}}$

**Solution.** $\frac{{a}_{n+1}}{{a}_{n}}\to 1.$ Ratio test is inconclusive.

**10.** $\sum_{n=1}^{\infty }\frac{(2n)\text{!}}{{(n\text{/}e)}^{2n}}$

**11.** $\sum_{n=1}^{\infty }\frac{{({2}^{n}n\text{!})}^{2}}{{(2n)}^{2n}}$

**Solution.** $\frac{{a}_{n}}{{a}_{n+1}}\to 1\text{/}{e}^{2}.$ Converges.

Use the root test to determine whether $\sum_{n=1}^{\infty }{a}_{n}$ converges, where ${a}_{n}$ is as follows.

**12.** ${a}_{k}={(\frac{k-1}{2k+3})}^{k}$

**13.** ${a}_{k}={(\frac{2{k}^{2}-1}{{k}^{2}+3})}^{k}$

**Solution.** ${({a}_{k})}^{1\text{/}k}\to 2>1.$ Diverges.

**14.** ${a}_{n}=\frac{{(\ln  \;n)}^{2n}}{{n}^{n}}$

**15.** ${a}_{n}=n\text{/}{2}^{n}$

**Solution.** ${({a}_{n})}^{1\text{/}n}\to 1\text{/}2<1.$ Converges.

**16.** ${a}_{n}=n\text{/}{e}^{n}$

**17.** ${a}_{k}=\frac{{k}^{e}}{{e}^{k}}$

**Solution.** ${({a}_{k})}^{1\text{/}k}\to 1\text{/}e<1.$ Converges.

**18.** ${a}_{k}=\frac{{pi}^{k}}{{k}^{pi}}$

**19.** ${a}_{n}={(\frac{1}{e}+\frac{1}{n})}^{n}$

**Solution.** ${a}_{n}^{1\text{/}n}=\frac{1}{e}+\frac{1}{n}\to \frac{1}{e}<1.$ Converges.

**20.** ${a}_{k}=\frac{1}{{(1+\ln  \;k)}^{k}}$

For this exercise, let n start at 2.

**21.** ${a}_{n}=\frac{{(\ln  (1+\ln  \;n))}^{n}}{{(\ln  \;n)}^{n}}$

**Solution.** ${a}_{n}^{1\text{/}n}=\frac{(\ln  (1+\ln  \;n))}{(\ln  \;n)}\to 0$ by L’Hôpital’s rule. Converges.

In the following exercises, use either the ratio test or the root test as appropriate to determine whether the series $\sum_{k=1}^{\infty }{a}_{k}$ with given terms ${a}_{k}$ converges, or state if the test is inconclusive.

**22.** ${a}_{k}=\frac{k\text{!}}{1\cdot  3\cdot  5\cdots (2k-1)}$

**23.** ${a}_{k}=\frac{2\cdot  4\cdot  6\cdots 2k}{(2k)\text{!}}$

**Solution.** $\frac{{a}_{k+1}}{{a}_{k}}=\frac{1}{2k+1}\to 0.$ Converges by ratio test.

**24.** ${a}_{k}=\frac{1\cdot  4\cdot  7\cdots (3k-2)}{{3}^{k}k\text{!}}$

**25.** ${a}_{n}={(1-\frac{1}{n})}^{{n}^{2}}$

**Solution.** ${({a}_{n})}^{1\text{/}n}\to 1\text{/}e.$ Converges by root test.

**26.** ${a}_{k}={(\frac{1}{k+1}+\frac{1}{k+2}+\cdots +\frac{1}{2k})}^{k}$ (*Hint:* Compare ${a}_{k}^{1\text{/}k}$ to ${\int }_{k}^{2k}\frac{dt}{t}.)$

**27.** ${a}_{k}={(\frac{1}{k+1}+\frac{1}{k+2}+\cdots +\frac{1}{3k})}^{k}$

**Solution.** ${a}_{k}^{1\text{/}k}\to \ln  (3)>1.$ Diverges by root test.

**28.** ${a}_{n}={({n}^{1\text{/}n}-1)}^{n}$

Use the ratio test to determine whether $\sum_{n=1}^{\infty }{a}_{n}$ converges, or state if the ratio test is inconclusive.

**29.** $\sum_{n=1}^{\infty }\frac{{3}^{{n}^{2}}}{{2}^{{n}^{3}}}$

**Solution.** $\frac{{a}_{n+1}}{{a}_{n}}=$ $\frac{{3}^{2n+1}}{{2}^{3{n}^{2}+3n+1}}\to 0.$ Converge.

**30.** $\sum_{n=1}^{\infty }\frac{{2}^{{n}^{2}}}{{n}^{n}n\text{!}}$

Use the root and limit comparison tests to determine whether $\sum_{n=1}^{\infty }{a}_{n}$ converges.

**31.** ${a}_{n}=1\text{/}{x}_{n}^{n}$ where ${x}_{n+1}=\frac{1}{2}{x}_{n}+\frac{1}{{x}_{n}},$ ${x}_{1}=1$ (*Hint:* Find limit of $\{{x}_{n}\}.)$

**Solution.** Converges by root test and limit comparison test since ${x}_{n}\to \sqrt{2}.$

In the following exercises, use an appropriate test to determine whether the series converges.

**32.** $\sum_{n=1}^{\infty }\frac{(n+1)}{{n}^{3}+{n}^{2}+n+1}$

**33.** $\sum_{n=1}^{\infty }\frac{{(-1)}^{n+1}(n+1)}{{n}^{3}+3{n}^{2}+3n+1}$

**Solution.** Converges absolutely by limit comparison with $p-\text{series,}$ $p=2.$

**34.** $\sum_{n=1}^{\infty }\frac{{(n+1)}^{2}}{{n}^{3}+{(1.1)}^{n}}$

**35.** $\sum_{n=1}^{\infty }\frac{{(n-1)}^{n}}{{(n+1)}^{n}}$

**Solution.** $\lim_{n\to \infty }{a}_{n}=1\text{/}{e}^{2}\ne 0.$ Series diverges.

**36.** ${a}_{n}={(1+\frac{1}{{n}^{2}})}^{n}$ (*Hint:* ${(1+\frac{1}{{n}^{2}})}^{{n}^{2}}\approx e.)$

**37.** ${a}_{k}=1\text{/}{2}^{{\sin  }^{2}k}$

**Solution.** Terms do not tend to zero: ${a}_{k}\ge 1\text{/}2,$ since ${\sin  }^{2}x\le 1.$

**38.** ${a}_{k}={2}^{-\sin  (1\text{/}k)}$

**39.** ${a}_{n}=1\text{/}(\begin{matrix}n+2\\n\end{matrix})$ where $(\begin{matrix}n\\k\end{matrix})=\frac{n\text{!}}{k\text{!}(n-k)\text{!}}$

**Solution.** ${a}_{n}=\frac{2}{(n+1)(n+2)},$ which converges by comparison with $p-\text{series}$ for $p=2.$

**40.** ${a}_{k}=1\text{/}(\begin{matrix}2k\\k\end{matrix})$

**41.** ${a}_{k}={2}^{k}\text{/}(\begin{matrix}3k\\k\end{matrix})$

**Solution.** ${a}_{k}=\frac{{2}^{k}1\cdot  2\cdots k}{(2k+1)(2k+2)\cdots 3k}\le {(2\text{/}3)}^{k}$ converges by comparison with geometric series.

**42.** ${a}_{k}={(\frac{k}{k+\ln  \;k})}^{k}$ (*Hint:* ${a}_{k}={(1+\frac{\ln  \;k}{k})}^{-(k\text{/}\ln  \;k)\ln  \;k}\approx {e}^{-\ln  \;k}.)$

**43.** ${a}_{k}={(\frac{k}{k+\ln  \;k})}^{2k}$ (*Hint:* ${a}_{k}={(1+\frac{\ln  \;k}{k})}^{-(k\text{/}\ln  \;k)\;\ln  \;{k}^{2}}.)$

**Solution.** ${a}_{k}\approx {e}^{-\ln  \;{k}^{2}}=1\text{/}{k}^{2}.$ Series converges by limit comparison with $p-\text{series,}$ $p=2.$

The following series converge by the ratio test. Use summation by parts, $\sum_{k=1}^{n}{a}_{k}({b}_{k+1}-{b}_{k})=[{a}_{n+1}{b}_{n+1}-{a}_{1}{b}_{1}]-\sum_{k=1}^{n}{b}_{k+1}({a}_{k+1}-{a}_{k}),$ to find the sum of the given series.

**44.** $\sum_{k=1}^{\infty }\frac{k}{{2}^{k}}$ (*Hint:* Take ${a}_{k}=k$ and ${b}_{k}={2}^{1-k}.)$

**45.** $\sum_{k=1}^{\infty }\frac{k}{{c}^{k}},$ where $c>1$ (*Hint:* Take ${a}_{k}=k$ and ${b}_{k}={c}^{1-k}\text{/}(c-1).)$

**Solution.** If ${b}_{k}={c}^{1-k}\text{/}(c-1)$ and ${a}_{k}=k,$ then ${b}_{k+1}-{b}_{k}=-{c}^{-k}$ and $\sum_{n=1}^{\infty }\frac{k}{{c}^{k}}={a}_{1}{b}_{1}+\frac{1}{c-1}\sum_{k=1}^{\infty }{c}^{-k}=\frac{c}{{(c-1)}^{2}}.$

**46.** $\sum_{n=1}^{\infty }\frac{{n}^{2}}{{2}^{n}}$

**47.** $\sum_{n=1}^{\infty }\frac{{(n+1)}^{2}}{{2}^{n}}$

**Solution.** $6+4+1=11$

The *k*th term of each of the following series has a factor ${x}^{k}.$ Find the range of $x$ for which the ratio test implies that the series converges.

**48.** $\sum_{k=1}^{\infty }\frac{{x}^{k}}{{k}^{2}}$

**49.** $\sum_{k=1}^{\infty }\frac{{x}^{2k}}{{k}^{2}}$

**Solution.** $|x|\le 1$

**50.** $\sum_{k=1}^{\infty }\frac{{x}^{2k}}{{3}^{k}}$

**51.** $\sum_{k=1}^{\infty }\frac{{x}^{k}}{k\text{!}}$

**Solution.** $|x|<\infty$

**52.** Does there exist a number $p$ such that $\sum_{n=1}^{\infty }\frac{{2}^{n}}{{n}^{p}}$ converges?

**53.** Let $0<r<1.$ For which real numbers $p$ does $\sum_{n=1}^{\infty }{n}^{p}{r}^{n}$ converge?

**Solution.** All real numbers $p$ by the ratio test.

**54.** Suppose that $\lim_{n\to \infty }|\frac{{a}_{n+1}}{{a}_{n}}|=p.$ For which values of $p$ must $\sum_{n=1}^{\infty }{2}^{n}{a}_{n}$ converge?

**55.** Suppose that $\lim_{n\to \infty }|\frac{{a}_{n+1}}{{a}_{n}}|=p.$ For which values of $r>0$ is $\sum_{n=1}^{\infty }{r}^{n}{a}_{n}$ guaranteed to converge?

**Solution.** $r<1\text{/}p$

**56.** Suppose that $|\frac{{a}_{n+1}}{{a}_{n}}|\le {(n+1)}^{p}$ for all $n=1,2\text{,}\dots$ where $p$ is a fixed real number. For which values of $p$ is $\sum_{n=1}^{\infty }n\text{!}\;{a}_{n}$ guaranteed to converge?

**57.** For which values of $r>0,$ if any, does $\sum_{n=1}^{\infty }{r}^{\sqrt{n}}$ converge? (*Hint:* $\sum_{n=1}^{\infty }{a}_{n}=\sum_{k=1}^{\infty }\sum_{n={k}^{2}}^{{(k+1)}^{2}-1}{a}_{n}.)$

**Solution.** $0<r<1.$ Note that the ratio and root tests are inconclusive. Using the hint, there are $2k$ terms ${r}^{\sqrt{n}}$ for ${k}^{2}\le n<{(k+1)}^{2},$ and for $r<1$ each term is at least ${r}^{k}.$ Thus, $\sum_{n=1}^{\infty }{r}^{\sqrt{n}}=\sum_{k=1}^{\infty }\sum_{n={k}^{2}}^{{(k+1)}^{2}-1}{r}^{\sqrt{n}}$ $\ge \sum_{k=1}^{\infty }2k{r}^{k},$ which converges by the ratio test for $r<1.$ For $r\ge 1$ the series diverges by the divergence test.

**58.** Suppose that $|\frac{{a}_{n+2}}{{a}_{n}}|\le r<1$ for all $n.$ Can you conclude that $\sum_{n=1}^{\infty }{a}_{n}$ converges?

**59.** Let ${a}_{n}={2}^{-[n\text{/}2]}$ where $[x]$ is the greatest integer less than or equal to $x.$ Determine whether $\sum_{n=1}^{\infty }{a}_{n}$ converges and justify your answer.

**Solution.** One has ${a}_{1}=1,$ ${a}_{2}={a}_{3}=1\text{/}2\text{,}\dots \;{a}_{2n}={a}_{2n+1}=1\text{/}{2}^{n}.$ The ratio test does not apply because ${a}_{n+1}\text{/}{a}_{n}=1$ if $n$ is even. However, ${a}_{n+2}\text{/}{a}_{n}=1\text{/}2,$ so the series converges according to the previous exercise. Of course, the series is just a duplicated geometric series.

The following *advanced* exercises use a generalized ratio test to determine convergence of some series that arise in particular applications when tests in this chapter, including the ratio and root test, are not powerful enough to determine their convergence. The test states that if $\lim_{n\to \infty }\frac{{a}_{2n}}{{a}_{n}}<1\text{/}2,$ then $\sum {a}_{n}$ converges, while if $\lim_{n\to \infty }\frac{{a}_{2n+1}}{{a}_{n}}>1\text{/}2,$ then $\sum {a}_{n}$ diverges.

**60.** Let ${a}_{n}=\frac{1}{4}\;\frac{3}{6}\;\frac{5}{8}\cdots \frac{2n-1}{2n+2}=\frac{1\cdot  3\cdot  5\cdots (2n-1)}{{2}^{n}(n+1)\text{!}}.$ Explain why the ratio test cannot determine convergence of $\sum_{n=1}^{\infty }{a}_{n}.$ Use the fact that $1-1\text{/}(4k)$ is increasing $k$ to estimate $\lim_{n\to \infty }\frac{{a}_{2n}}{{a}_{n}}.$

**61.** Let ${a}_{n}=\frac{1}{1+x}\;\frac{2}{2+x}\cdots \frac{n}{n+x}\;\frac{1}{n}=\frac{(n-1)\text{!}}{(1+x)(2+x)\cdots (n+x)}.$ Show that ${a}_{2n}\text{/}{a}_{n}\le {e}^{-x\text{/}2}\text{/}2.$ For which $x>0$ does the generalized ratio test imply convergence of $\sum_{n=1}^{\infty }{a}_{n}\text{?}$ (*Hint:* Write $2{a}_{2n}\text{/}{a}_{n}$ as a product of $n$ factors each smaller than $1\text{/}(1+x\text{/}(2n)).)$

**Solution.** ${a}_{2n}\text{/}{a}_{n}=\frac{1}{2}\cdot  \frac{n+1}{n+1+x}\;\frac{n+2}{n+2+x}\cdots \frac{2n}{2n+x}.$ The inverse of the $k\text{th}$ factor is $(n+k+x)\text{/}(n+k)>1+x\text{/}(2n)$ so the product is less than ${(1+x\text{/}(2n))}^{-n}\approx {e}^{-x\text{/}2}.$ Thus for $x>0,$ $\frac{{a}_{2n}}{{a}_{n}}\le \frac{1}{2}{e}^{-x\text{/}2}.$ The series converges for $x>0.$

**62.** Let ${a}_{n}=\frac{{n}^{\ln  \;n}}{{(\ln  \;n)}^{n}}.$ Show that $\frac{{a}_{2n}}{{a}_{n}}\to 0$ as $n\to \infty .$

### Chapter Review Exercises

*True or False?* Justify your answer with a proof or a counterexample.

**1.** If $\lim_{n\to \infty }{a}_{n}=0,$ then $\sum_{n=1}^{\infty }{a}_{n}$ converges.

**Solution.** false

**2.** If $\lim_{n\to \infty }{a}_{n}\ne 0,$ then $\sum_{n=1}^{\infty }{a}_{n}$ diverges.

**3.** If $\sum_{n=1}^{\infty }|{a}_{n}|$ converges, then $\sum_{n=1}^{\infty }{a}_{n}$ converges.

**Solution.** true

**4.** If $\sum_{n=1}^{\infty }{2}^{n}{a}_{n}$ converges, then $\sum_{n=1}^{\infty }{(-2)}^{n}{a}_{n}$ converges.

Is the sequence bounded, monotone, and convergent or divergent? If it is convergent, find the limit.

**5.** ${a}_{n}=\frac{3+{n}^{2}}{1-n}$

**Solution.** unbounded, not monotone, divergent

**6.** ${a}_{n}=\ln  (\frac{1}{n})$

**7.** ${a}_{n}=\frac{\ln  (n+1)}{\sqrt{n+1}}$

**Solution.** bounded, monotone, convergent, $0$

**8.** ${a}_{n}=\frac{{2}^{n+1}}{{5}^{n}}$

**9.** ${a}_{n}=\frac{\ln  (\cos  \;n)}{n}$

**Solution.** unbounded, not monotone, divergent

Is the series convergent or divergent?

**10.** $\sum_{n=1}^{\infty }\frac{1}{{n}^{2}+5n+4}$

**11.** $\sum_{n=1}^{\infty }\ln  (\frac{n+1}{n})$

**Solution.** diverges

**12.** $\sum_{n=1}^{\infty }\frac{{2}^{n}}{{n}^{4}}$

**13.** $\sum_{n=1}^{\infty }\frac{{e}^{n}}{n\text{!}}$

**Solution.** converges

**14.** $\sum_{n=1}^{\infty }{n}^{-(n+1\text{/}n)}$

Is the series convergent or divergent? If convergent, is it absolutely convergent?

**15.** $\sum_{n=1}^{\infty }\frac{{(-1)}^{n}}{\sqrt{n}}$

**Solution.** converges, but not absolutely

**16.** $\sum_{n=1}^{\infty }\frac{{(-1)}^{n}n\text{!}}{{3}^{n}}$

**17.** $\sum_{n=1}^{\infty }\frac{{(-1)}^{n}n\text{!}}{{n}^{n}}$

**Solution.** converges absolutely

**18.** $\sum_{n=1}^{\infty }\sin  (\frac{npi}{2})$

**19.** $\sum_{n=1}^{\infty }\cos  (pin){e}^{-n}$

**Solution.** converges absolutely

Evaluate

**20.** $\sum_{n=1}^{\infty }\frac{{2}^{n+4}}{{7}^{n}}$

**21.** $\sum_{n=1}^{\infty }\frac{1}{(n+1)(n+2)}$

**Solution.** $\frac{1}{2}$

**22.** A legend from India tells that a mathematician invented chess for a king. The king enjoyed the game so much he allowed the mathematician to demand any payment. The mathematician asked for one grain of rice for the first square on the chessboard, two grains of rice for the second square on the chessboard, four grains of rice for the third square on the chessboard, and so on. Find an exact expression for the total payment (in grains of rice) requested by the mathematician. Assuming there are $30,000$ grains of rice in $1$ pound, and $2000$ pounds in $1$ ton, how many tons of rice did the mathematician attempt to receive?

The following problems consider a simple population model of the housefly, which can be exhibited by the recursive formula ${x}_{n+1}=b{x}_{n},$ where ${x}_{n}$ is the population of houseflies at generation $n,$ and $b$ is the average number of offspring per housefly who survive to the next generation. Assume a starting population ${x}_{0}.$

**23.** Find $\lim_{n\to \infty }{x}_{n}$ if $b>1,$ $b<1,$ and $b=1.$

**Solution.** $\infty ,$ $0,$ ${x}_{0}$

**24.** Find an expression for ${S}_{n}=\sum_{i=0}^{n}{x}_{i}$ in terms of $b$ and ${x}_{0}.$ What does it physically represent?

**25.** If $b=\frac{3}{4}$ and ${x}_{0}=100,$ find ${S}_{10}$ and $\lim_{n\to \infty }{S}_{n}$

**Solution.** ${S}_{10}\approx 383,$ $\lim_{n\to \infty }{S}_{n}=400$

**26.** For what values of $b$ will the series converge and diverge? What does the series converge to?

### Key Terms

- **ratio test** — for a series $\sum_{n=1}^{\infty }{a}_{n}$ with nonzero terms, let $rho=\lim_{n\to \infty }|{a}_{n+1}\text{/}{a}_{n}|;$ if $0\le rho<1,$ the series converges absolutely; if $rho>1,$ the series diverges; if $rho=1,$ the test is inconclusive
- **root test** — for a series $\sum_{n=1}^{\infty }{a}_{n},$ let $rho=\lim_{n\to \infty }\sqrt[n]{|{a}_{n}|};$ if $0\le rho<1,$ the series converges absolutely; if $rho>1,$ the series diverges; if $rho=1,$ the test is inconclusive

