# Chapter 1. Functions and Graphs

## 1.0. Introduction


![A portion of the San Andreas Fault in California. Major faults like this are the sites of most of the strongest earthquakes ever recorded. (credit: modification of work by Robb Hannawacker, NPS)](images/CNX_Calc_Figure_01_00_003.jpg)

In the past few years, major earthquakes have occurred in several countries around the world. In January 2010, an earthquake of magnitude 7.3 hit Haiti. A magnitude 9 earthquake shook northeastern Japan in March 2011. In April 2014, an 8.2-magnitude earthquake struck off the coast of northern Chile. What do these numbers mean? In particular, how does a magnitude 9 earthquake compare with an earthquake of magnitude 8.2? Or 7.3? Later in this chapter, we show how logarithmic functions are used to compare the relative intensity of two earthquakes based on the magnitude of each earthquake (see [Section 1.5](chapter_01.md#15-exponential-and-logarithmic-functions)).

Calculus is the mathematics that describes changes in functions. In this chapter, we review all the functions necessary to study calculus. We define polynomial, rational, trigonometric, exponential, and logarithmic functions. We review how to evaluate these functions, and we show the properties of their graphs. We provide examples of equations with terms involving these functions and illustrate the algebraic techniques necessary to solve them. In short, this chapter provides the foundation for the material to come. It is essential to be familiar and comfortable with these ideas before proceeding to the formal introduction of calculus in the next chapter.


## 1.1. Review of Functions


**Learning Objectives.**

- Use functional notation to evaluate a function.
- Determine the domain and range of a function.
- Draw the graph of a function.
- Find the zeros of a function.
- Recognize a function from a table of values.
- Make new functions from two or more given functions.
- Describe the symmetry properties of a function.

In this section, we provide a formal definition of a function and examine several ways in which functions are represented—namely, through tables, formulas, and graphs. We study formal notation and terms related to functions. We also define composition of functions and symmetry properties. Most of this material will be a review for you, but it serves as a handy reference to remind you of some of the algebraic techniques useful for working with functions.

### Functions

Given two sets $A$ and $B,$ a set with elements that are ordered pairs $(x,y),$ where $x$ is an element of $A$ and $y$ is an element of $B,$ is a relation from $A$ to $B.$ A relation from $A$ to $B$ defines a relationship between those two sets. A function is a special type of relation in which each element of the first set is related to exactly one element of the second set. The element of the first set is called the *input*; the element of the second set is called the *output*. Functions are used all the time in mathematics to describe relationships between two sets. For any function, when we know the input, the output is determined, so we say that the output is a function of the input. For example, the area of a square is determined by its side length, so we say that the area (the output) is a function of its side length (the input). The velocity of a ball thrown in the air can be described as a function of the amount of time the ball is in the air. The cost of mailing a package is a function of the weight of the package. Since functions have so many uses, it is important to have precise definitions and terminology to study them.

> **Definition.** A *function* $f$ consists of a set of inputs, a set of outputs, and a rule for assigning each input to exactly one output. The set of inputs is called the *domain* of the function. The set of outputs is called the *range* of the function.

For example, consider the function $f,$ where the domain is the set of all real numbers and the rule is to square the input. Then, the input $x=3$ is assigned to the output ${3}^{2}=9.$ Since every nonnegative real number has a real-value square root, every nonnegative number is an element of the range of this function. Since there is no real number with a square that is negative, the negative real numbers are not elements of the range. We conclude that the range is the set of nonnegative real numbers.

For a general function $f$ with domain $D,$ we often use $x$ to denote the input and $y$ to denote the output associated with $x.$ When doing so, we refer to $x$ as the *independent variable* and $y$ as the *dependent variable*, because it depends on $x.$ Using function notation, we write $y=f(x),$ and we read this equation as $\text{“}y$ equals $f$ of $x.\text{”}$ For the squaring function described earlier, we write $f(x)={x}^{2}.$

The concept of a function can be visualized using Figure 1.1, Figure 1.2, and Figure 1.3.

![A function can be visualized as an input/output device.](images/CNX_Calc_Figure_01_01_001.jpg)

![A function maps every element in the domain to exactly one element in the range. Although each input can be sent to only one output, two different inputs can be sent to the same output.](images/CNX_Calc_Figure_01_01_002.jpg)

![In this case, a graph of a function $f$ has a domain of $\{1,2,3\}$ and a range of $\{1,2\}.$ The independent variable is $x$ and the dependent variable is $y.$](images/CNX_Calc_Figure_01_01_003.jpg)

> Visit this [applet link](http://www.openstax.org/l/grapherrors) to see more about graphs of functions.

We can also visualize a function by plotting points $(x,y)$ in the coordinate plane where $y=f(x).$ The *graph of a function* is the set of all these points. For example, consider the function $f,$ where the domain is the set $D=\{1,2,3\}$ and the rule is $f(x)=3-x.$ In Figure 1.4, we plot a graph of this function.

![Here we see a graph of the function $f$ with domain $\{1,2,3\}$ and rule $f(x)=3-x.$ The graph consists of the points $(x,f(x))$ for all $x$ in the domain.](images/CNX_Calc_Figure_01_01_004.jpg)

Every function has a domain. However, sometimes a function is described by an equation, as in $f(x)={x}^{2},$ with no specific domain given. In this case, the domain is taken to be the set of all real numbers, $x$, for which $f(x)$ is a real number. For example, since any real number can be squared, if no other domain is specified, we consider the domain of $f(x)={x}^{2}$ to be the set of all real numbers. On the other hand, the square root function $f(x)=\sqrt{x}$ gives a real output only if $x$ is nonnegative. Therefore, the domain of the function $f(x)=\sqrt{x}$ is the set of nonnegative real numbers, sometimes called the *natural domain*.

For the functions $f(x)={x}^{2}$ and $f(x)=\sqrt{x},$ the domains are sets with an infinite number of elements. Clearly we cannot list all these elements. When describing a set with an infinite number of elements, it is often helpful to use set-builder or interval notation. When using set-builder notation to describe a subset of all real numbers, denoted $ℝ,$ we write

$$\{x|x\;\text{has some property}\}.$$

We read this as the set of real numbers $x$ such that $x$ has some property. For example, if we were interested in the set of real numbers that are greater than one but less than five, we could denote this set using set-builder notation by writing

$$\{x|1<x<5\}.$$

A set such as this, which contains all numbers greater than $a$ and less than $b,$ can also be denoted using the interval notation $(a,b).$ Therefore,

$$(1,5)=\{x|1<x<5\}.$$

The numbers $1$ and $5$ are called the *endpoints* of this set. If we want to consider the set that includes the endpoints, we would denote this set by writing

$$[1,5]=\{x|1\le x\le 5\}.$$

We can use similar notation if we want to include one of the endpoints, but not the other. To denote the set of nonnegative real numbers, we would use the set-builder notation

$$\{x|0\le x\}.$$

The smallest number in this set is zero, but this set does not have a largest number. Using interval notation, we would use the symbol $\infty ,$ which refers to positive infinity, and we would write the set as

$$[0,\infty )=\{x|0\le x\}.$$

It is important to note that $\infty$ is not a real number. It is used symbolically here to indicate that this set includes all real numbers greater than or equal to zero. Similarly, if we wanted to describe the set of all nonpositive numbers, we could write

$$(-\infty ,0]=\{x|x\le 0\}.$$

Here, the notation $-\infty$ refers to negative infinity, and it indicates that we are including all numbers less than or equal to zero, no matter how small. The set

$$(-\infty ,\infty )=\{x|x\;\text{is any real number}\}$$

refers to the set of all real numbers.

Some functions are defined using different equations for different parts of their domain. These types of functions are known as *piecewise-defined functions*. For example, suppose we want to define a function $f$ with a domain that is the set of all real numbers such that $f(x)=3x+1$ for $x\ge 2$ and $f(x)={x}^{2}$ for $x<2.$ We denote this function by writing

$$f(x)=\begin{cases}3x+1\;x\ge 2\\{x}^{2}\;x<2\end{cases}.$$

When evaluating this function for an input $x,$ the equation to use depends on whether $x\ge 2$ or $x<2.$ For example, since $5>2,$ we use the fact that $f(x)=3x+1$ for $x\ge 2$ and see that $f(5)=3(5)+1=16.$ On the other hand, for $x=-1,$ we use the fact that $f(x)={x}^{2}$ for $x<2$ and see that $f(-1)=1.$

**Example 1.1.** *Evaluating Functions.* For the function $f(x)=3{x}^{2}+2x-1,$ evaluate

1. $f(-2)$
2. $f(\sqrt{2})$
3. $f(a+h)$

**Solution.** Substitute the given value for *x* in the formula for $f(x).$

1. $f(-2)=3{(-2)}^{2}+2(-2)-1=12-4-1=7$
2. $f(\sqrt{2})=3{(\sqrt{2})}^{2}+2\sqrt{2}-1=6+2\sqrt{2}-1=5+2\sqrt{2}$
3. $\begin{matrix}f(a+h)=3{(a+h)}^{2}+2(a+h)-1 & =3({a}^{2}+2ah+{h}^{2})+2a+2h-1\\ & =3{a}^{2}+6ah+3{h}^{2}+2a+2h-1\end{matrix}$

**Checkpoint 1.1.** For $f(x)={x}^{2}-3x+5,$ evaluate $f(1)$ and $f(a+h).$

**Solution.** $f(1)=3$ and $f(a+h)={a}^{2}+2ah+{h}^{2}-3a-3h+5$

**Hint.** Substitute $1$ and $a+h$ for $x$ in the formula for $f(x)\text{.}$

**Example 1.2.** *Finding Domain and Range.* For each of the following functions, determine the i. domain and ii. range.

1. $f(x)={(x-4)}^{2}+5$
2. $f(x)=\sqrt{3x+2}-1$
3. $f(x)=\frac{3}{x-2}$

**Solution.** 1. Consider $f(x)={(x-4)}^{2}+5.$
  1. Since $f(x)={(x-4)}^{2}+5$ is a real number for any real number $x,$ the domain of $f$ is the interval $(-\infty ,\infty ).$
  2. Since ${(x-4)}^{2}\ge 0,$ we know $f(x)={(x-4)}^{2}+5\ge 5.$ Therefore, the range must be a subset of $\{y|y\ge 5\}.$ To show that every element in this set is in the range, we need to show that for a given $y$ in that set, there is a real number $x$ such that $f(x)={(x-4)}^{2}+5=y.$ Solving this equation for $x,$ we see that we need $x$ such that
    $${(x-4)}^{2}=y-5.$$
    This equation is satisfied as long as there exists a real number $x$ such that
    $$x-4=\pm \sqrt{y-5}.$$
    Since $y\ge 5,$ the square root is well-defined. We conclude that for $x=4\pm \sqrt{y-5},f(x)=y,$ and therefore the range is $\{y|y\ge 5\}.$
2. Consider $f(x)=\sqrt{3x+2}-1.$
  1. To find the domain of $f,$ we need the expression $3x+2\ge 0.$ Solving this inequality, we conclude that the domain is $\{x|x\ge -2\text{/}3\}.$
  2. To find the range of $f,$ we note that since $\sqrt{3x+2}\ge 0,f(x)=\sqrt{3x+2}-1\ge -1.$ Therefore, the range of $f$ must be a subset of the set $\{y|y\ge -1\}.$ To show that every element in this set is in the range of $f,$ we need to show that for all $y$ in this set, there exists a real number $x$ in the domain such that $f(x)=y.$ Let $y\ge -1.$ Then, $f(x)=y$ if and only if
    $$\sqrt{3x+2}-1=y.$$
    Solving this equation for $x,$ we see that $x$ must solve the equation
    $$\sqrt{3x+2}=y+1.$$
    Since $y\ge -1,$ such an $x$ could exist. Squaring both sides of this equation, we have $3x+2={(y+1)}^{2}.$ 
    Therefore, we need
    $$3x={(y+1)}^{2}-2,$$
    which implies
    $$x=\frac{1}{3}{(y+1)}^{2}-\frac{2}{3}.$$
    We just need to verify that $x$ is in the domain of $f.$ Since the domain of $f$ consists of all real numbers greater than or equal to $-2\text{/}3,$ and
    $$\frac{1}{3}{(y+1)}^{2}-\frac{2}{3}\ge -\frac{2}{3},$$
    there does exist an $x$ in the domain of $f.$ We conclude that the range of $f$ is $\{y|y\ge -1\}.$
3. Consider $f(x)=3\text{/}(x-2).$
  1. Since $3\text{/}(x-2)$ is defined when the denominator is nonzero, the domain is $\{x|x\ne 2\}.$
  2. To find the range of $f,$ we need to find the values of $y$ such that there exists a real number $x$ in the domain with the property that
    $$\frac{3}{x-2}=y.$$
    Solving this equation for $x,$ we find that
    $$x=\frac{3}{y}+2.$$
    Therefore, as long as $y\ne 0,$ there exists a real number $x$ in the domain such that $f(x)=y.$ Thus, the range is $\{y|y\ne 0\}.$

**Checkpoint 1.2.** Find the domain and range for $f(x)=\sqrt{4-2x}+5.$

**Solution.** Domain = $\{x|x\le 2\},$ range = $\{y|y\ge 5\}$

**Hint.** Use $4-2x\ge 0\text{.}$

### Representing Functions

Typically, a function is represented using one or more of the following tools:

- A table
- A graph
- A formula

We can identify a function in each form, but we can also use them together. For instance, we can plot on a graph the values from a table or create a table from a formula.

#### Tables

Functions described using a *table of values* arise frequently in real-world applications. Consider the following simple example. We can describe temperature on a given day as a function of time of day. Suppose we record the temperature every hour for a 24-hour period starting at midnight. We let our input variable $x$ be the time after midnight, measured in hours, and the output variable $y$ be the temperature $x$ hours after midnight, measured in degrees Fahrenheit. We record our data in Section 1.3.

|  | $\mathbf{(^\circ F)}$ |  | $\mathbf{(^\circ F)}$ |
|---|---|---|---|
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |

We can see from the table that temperature is a function of time, and the temperature decreases, then increases, and then decreases again. However, we cannot get a clear picture of the behavior of the function without graphing it.

#### Graphs

Given a function $f$ described by a table, we can provide a visual picture of the function in the form of a graph. Graphing the temperatures listed in Section 1.3 can give us a better idea of their fluctuation throughout the day. Figure 1.5 shows the plot of the temperature function.

![The graph of the data from Section 1.3 shows temperature as a function of time.](images/CNX_Calc_Figure_01_01_005.jpg)

From the points plotted on the graph in Figure 1.5, we can visualize the general shape of the graph. It is often useful to connect the dots in the graph, which represent the data from the table. In this example, although we cannot make any definitive conclusion regarding what the temperature was at any time for which the temperature was not recorded, given the number of data points collected and the pattern in these points, it is reasonable to suspect that the temperatures at other times followed a similar pattern, as we can see in Figure 1.6.

![Connecting the dots in Figure 1.5 shows the general pattern of the data.](images/CNX_Calc_Figure_01_01_014.jpg)

#### Algebraic Formulas

Sometimes we are not given the values of a function in table form, rather we are given the values in an explicit formula. Formulas arise in many applications. For example, the area of a circle of radius $r$ is given by the formula $A(r)=pi{r}^{2}.$ When an object is thrown upward from the ground with an initial velocity ${v}_{0}$ ft/s, its height above the ground from the time it is thrown until it hits the ground is given by the formula $s(t)=-16{t}^{2}+{v}_{0}t.$ When $P$ dollars are invested in an account at an annual interest rate $r$ compounded continuously, the amount of money after $t$ years is given by the formula $A(t)=P{e}^{rt}.$ Algebraic formulas are important tools to calculate function values. Often we also represent these functions visually in graph form.

Given an algebraic formula for a function $f,$ the graph of $f$ is the set of points $(x,f(x)),$ where $x$ is in the domain of $f$ and $f(x)$ is in the range. To graph a function given by a formula, it is helpful to begin by using the formula to create a table of inputs and outputs. If the domain of $f$ consists of an infinite number of values, we cannot list all of them, but because listing some of the inputs and outputs can be very useful, it is often a good way to begin.

When creating a table of inputs and outputs, we typically check to determine whether zero is an output. Those values of $x$ where $f(x)=0$ are called the *zeros of a function*. For example, the zeros of $f(x)={x}^{2}-4$ are $x=\pm 2.$ The zeros determine where the graph of $f$ intersects the $x$-axis, which gives us more information about the shape of the graph of the function. The graph of a function may never intersect the *x*-axis, or it may intersect multiple (or even infinitely many) times.

Another point of interest is the $y$-intercept, if it exists. The $y$-intercept is given by $(0,f(0)).$

Since a function has exactly one output for each input, the graph of a function can have, at most, one $y$-intercept. If $x=0$ is in the domain of a function $f,$ then $f$ has exactly one $y$-intercept. If $x=0$ is not in the domain of $f,$ then $f$ has no $y$-intercept. Similarly, for any real number $c,$ if $c$ is in the domain of $f,$ there is exactly one output $f(c),$ and the line $x=c$ intersects the graph of $f$ exactly once. On the other hand, if $c$ is not in the domain of $f,f(c)$ is not defined and the line $x=c$ does not intersect the graph of $f.$ This property is summarized in the *vertical line test*.

> **Rule: Vertical Line Test.** Given a function $f,$ every vertical line that may be drawn intersects the graph of $f$ no more than once. If any vertical line intersects a set of points more than once, the set of points does not represent a function.

We can use this test to determine whether a set of plotted points represents the graph of a function (Figure 1.7).

![(a) The set of plotted points represents the graph of a function because every vertical line intersects the set of points, at most, once. (b) The set of plotted points does not represent the graph of a function because some vertical lines intersect the set of points more than once.](images/CNX_Calc_Figure_01_01_006.jpg)

**Example 1.3.** *Finding Zeros and $y$-Intercepts of a Function.* Consider the function $f(x)=-4x+2.$

1. Find all zeros of $f.$
2. Find the $y$-intercept (if any).
3. Sketch a graph of $f.$

**Solution.** 1. To find the zeros, solve $f(x)=-4x+2=0.$ We discover that $f$ has one zero at $x=1\text{/}2.$
2. The $y$-intercept is given by $(0,f(0))=(0,2).$
3. Given that $f$ is a linear function of the form $f(x)=mx+b$ that passes through the points $(1\text{/}2,0)$ and $(0,2),$ we can sketch the graph of $f$ (Figure 1.8).
  images/CNX_Calc_Figure_01_01_007.jpg

**Example 1.4.** *Using Zeros and $y$-Intercepts to Sketch a Graph.* Consider the function $f(x)=\sqrt{x+3}+1.$

1. Find all zeros of $f.$
2. Find the $y$-intercept (if any).
3. Sketch a graph of $f.$

**Solution.** 1. To find the zeros, solve $\sqrt{x+3}+1=0.$ This equation implies $\sqrt{x+3}=-1.$ Since $\sqrt{x+3}\ge 0$ for all $x,$ this equation has no solutions, and therefore $f$ has no zeros.
2. The $y$-intercept is given by $(0,f(0))=(0,\sqrt{3}+1).$
3. To graph this function, we make a table of values. Since we need $x+3\ge 0,$ we need to choose values of $x\ge -3.$ We choose values that make the square-root function easy to evaluate.
  |  |  |  |  |
  |---|---|---|---|
  | $\text{x}$ | $-3$ | $-2$ | $1$ |
  | $\text{f}(\text{x})$ | $1$ | $2$ | $3$ |

Making use of the table and knowing that, since the function is a square root, the graph of $f$ should be similar to the graph of $y=\sqrt{x},$ we sketch the graph (Figure 1.9).

![The graph of $f(x)=\sqrt{x+3}+1$ has a $y$-intercept but no $x$-intercepts.](images/CNX_Calc_Figure_01_01_008.jpg)

**Checkpoint 1.3.** Find the zeros of $f(x)={x}^{3}-5{x}^{2}+6x.$

**Solution.** $x=0,2,3$

**Hint.** Factor the polynomial.

**Example 1.5.** *Finding the Height of a Free-Falling Object.* If a ball is dropped from a height of $100$ ft, its height $s$ at time $t$ is given by the function $s(t)=-16{t}^{2}+100,$ where $s$ is measured in feet and $t$ is measured in seconds. The domain is restricted to the interval $[0,c],$ where $t=0$ is the time when the ball is dropped and $t=c$ is the time when the ball hits the ground.

1. Create a table showing the height $s(t)$ when $t=0,0.5,1,1.5,2,\text{and}\;2.5.$ Using the data from the table, determine the domain for this function. That is, find the time $c$ when the ball hits the ground.
2. Sketch a graph of $s.$

**Solution.** 1. |  |  |  |  |  |  |  |
|---|---|---|---|---|---|---|
| $\text{t}$ | $0$ | $0.5$ | $1$ | $1.5$ | $2$ | $2.5$ |
| $\text{s}(\text{t})$ | $100$ | $96$ | $84$ | $64$ | $36$ | $0$ |
  Since the ball hits the ground when $t=2.5,$ the domain of this function is the interval $[0,2.5].$
2. images/CNX_Calc_Figure_01_01_009.jpg

Note that for this function and the function $f(x)=-4x+2$ graphed in Figure 1.8, the values of $f(x)$ are getting smaller as $x$ is getting larger. A function with this property is said to be decreasing. On the other hand, for the function $f(x)=\sqrt{x+3}+1$ graphed in Figure 1.9, the values of $f(x)$ are getting larger as the values of $x$ are getting larger. A function with this property is said to be increasing. It is important to note, however, that a function can be increasing on some interval or intervals and decreasing over a different interval or intervals. For example, using our temperature function in Figure 1.5, we can see that the function is decreasing on the interval $(0,4),$ increasing on the interval $(4,14),$ and then decreasing on the interval $(14,23).$ We make the idea of a function increasing or decreasing over a particular interval more precise in the next definition.

> **Definition.** We say that a function $f$ is *increasing on the interval $I$* if for all ${x}_{1},{x}_{2}\in I,$
> $$f({x}_{1})\le f({x}_{2})\;\text{when}\;{x}_{1}<{x}_{2}.$$
> We say $f$ is strictly increasing on the interval $I$ if for all ${x}_{1},{x}_{2}\in I,$
> $$f({x}_{1})<f({x}_{2})\;\text{when}\;{x}_{1}<{x}_{2}.$$
> We say that a function $f$ is *decreasing on the interval $I$* if for all ${x}_{1},{x}_{2}\in I,$
> $$f({x}_{1})\ge f({x}_{2})\;\text{if}\;{x}_{1}<{x}_{2}.$$
> We say that a function $f$ is strictly decreasing on the interval $I$ if for all ${x}_{1},{x}_{2}\in I,$
> $$f({x}_{1})>f({x}_{2})\;\text{if}\;{x}_{1}<{x}_{2}.$$

For example, the function $f(x)=3x$ is increasing on the interval $(-\infty ,\infty )$ because $3{x}_{1}<3{x}_{2}$ whenever ${x}_{1}<{x}_{2}.$ On the other hand, the function $f(x)=-{x}^{3}$ is strictly decreasing on the interval $(-\infty ,\infty )$ because $-{x}_{1}^{3}>-{x}_{2}^{3}$ whenever ${x}_{1}<{x}_{2}$ (Figure 1.10).

![(a) The function $f(x)=3x$ is increasing on the interval $(-\infty ,\infty ).$ (b) The function $f(x)=-{x}^{3}$ is decreasing on the interval $(-\infty ,\infty ).$](images/CNX_Calc_Figure_01_01_010.jpg)

### Combining Functions

Now that we have reviewed the basic characteristics of functions, we can see what happens to these properties when we combine functions in different ways, using basic mathematical operations to create new functions. For example, if the cost for a company to manufacture $x$ items is described by the function $C(x)$ and the revenue created by the sale of $x$ items is described by the function $R(x),$ then the profit on the manufacture and sale of $x$ items is defined as $P(x)=R(x)-C(x).$ Using the difference between two functions, we created a new function.

Alternatively, we can create a new function by composing two functions. For example, given the functions $f(x)={x}^{2}$ and $g(x)=3x+1,$ the composite function $f\circ g$ is defined such that

$$(f\circ g)(x)=f(g(x))={(g(x))}^{2}={(3x+1)}^{2}.$$

The composite function $g\circ f$ is defined such that

$$(g\circ f)(x)=g(f(x))=3f(x)+1=3{x}^{2}+1.$$

Note that these two new functions are different from each other.

#### Combining Functions with Mathematical Operators

To combine functions using mathematical operators, we simply write the functions with the operator and simplify. Given two functions $f$ and $g,$ we can define four new functions:

$$\begin{matrix}(f+g)(x)=f(x)+g(x) &  &  & Sum\\(f-g)(x)=f(x)-g(x) &  &  & \text{Difference}\\(f\cdot  g)(x)=f(x)g(x) &  &  & Product\\(\frac{f}{g})(x)=\frac{f(x)}{g(x)}\;\text{for}\;g(x)\ne 0 &  &  & Quotient\end{matrix}$$

**Example 1.6.** *Combining Functions Using Mathematical Operations.* Given the functions $f(x)=2x-3$ and $g(x)={x}^{2}-1,$ find each of the following functions and state its domain.

1. $(f+g)(x)$
2. $(f-g)(x)$
3. $(f\cdot  g)(x)$
4. $(\frac{f}{g})(x)$

**Solution.** 1. $(f+g)(x)=(2x-3)+({x}^{2}-1)={x}^{2}+2x-4.$ The domain of this function is the interval $(-\infty ,\infty ).$
2. $(f-g)(x)=(2x-3)-({x}^{2}-1)=-{x}^{2}+2x-2.$ The domain of this function is the interval $(-\infty ,\infty ).$
3. $(f\cdot  g)(x)=(2x-3)({x}^{2}-1)=2{x}^{3}-3{x}^{2}-2x+3.$ The domain of this function is the interval $(-\infty ,\infty ).$
4. $(\frac{f}{g})(x)=\frac{2x-3}{{x}^{2}-1}.$ The domain of this function is $\{x|x\ne \pm 1\}.$

**Checkpoint 1.4.** For $f(x)={x}^{2}+3$ and $g(x)=2x-5,$ find $(f\text{/}g)(x)$ and state its domain.

**Solution.** $(\frac{f}{g})(x)=\frac{{x}^{2}+3}{2x-5}.$ The domain is $\{x|x\ne \frac{5}{2}\}.$

**Hint.** The new function $(f\text{/}g)(x)$ is a quotient of two functions. For what values of $x$ is the denominator zero?

#### Function Composition

When we compose functions, we take a function of a function. For example, suppose the temperature $T$ on a given day is described as a function of time $t$ (measured in hours after midnight) as in Section 1.3. Suppose the cost $C,$ to heat or cool a building for 1 hour, can be described as a function of the temperature $T.$ Combining these two functions, we can describe the cost of heating or cooling a building as a function of time by evaluating $C(T(t)).$ We have defined a new function, denoted $C\circ T,$ which is defined such that $(C\circ T)(t)=C(T(t))$ for all $t$ in the domain of $T.$ This new function is called a composite function. We note that since cost is a function of temperature and temperature is a function of time, it makes sense to define this new function $(C\circ T)(t).$ It does not make sense to consider $(T\circ C)(t),$ because temperature is not a function of cost.

> **Definition.** Consider the function $f$ with domain $A$ and range $B,$ and the function $g$ with domain $D$ and range $E.$ If $B$ is a subset of $D,$ then the *composite function* $(g\circ f)(x)$ is the function with domain $A$ such that
> $$(g\circ f)(x)=g(f(x)).$$

A composite function $g\circ f$ can be viewed in two steps. First, the function $f$ maps each input $x$ in the domain of $f$ to its output $f(x)$ in the range of $f.$ Second, since the range of $f$ is a subset of the domain of $g,$ the output $f(x)$ is an element in the domain of $g,$ and therefore it is mapped to an output $g(f(x))$ in the range of $g.$ In Figure 1.11, we see a visual image of a composite function.

![For the composite function $g\circ f,$ we have $(g\circ f)(1)=4,(g\circ f)(2)=5,$ and $(g\circ f)(3)=4.$](images/CNX_Calc_Figure_01_01_011.jpg)

**Example 1.7.** *Compositions of Functions Defined by Formulas.* Consider the functions $f(x)={x}^{2}+1$ and $g(x)=1\text{/}x.$

1. Find $(g\circ f)(x)$ and state its domain and range.
2. Evaluate $(g\circ f)(4),(g\circ f)(-1\text{/}2).$
3. Find $(f\circ g)(x)$ and state its domain and range.
4. Evaluate $(f\circ g)(4),(f\circ g)(-1\text{/}2).$

**Solution.** 1. We can find the formula for $(g\circ f)(x)$ in two different ways. We could write
  $$(g\circ f)(x)=g(f(x))=g({x}^{2}+1)=\frac{1}{{x}^{2}+1}.$$
  Alternatively, we could write
  $$(g\circ f)(x)=g(f(x))=\frac{1}{f(x)}=\frac{1}{{x}^{2}+1}.$$
  Since ${x}^{2}+1\ne 0$ for all real numbers $x,$ the domain of $(g\circ f)(x)$ is the set of all real numbers. Since $0<1\text{/}({x}^{2}+1)\le 1,$ the range is, at most, the interval $(0,1].$ To show that the range is this entire interval, we let $y=1\text{/}({x}^{2}+1)$ and solve this equation for $x$ to show that for all $y$ in the interval $(0,1],$ there exists a real number $x$ such that $y=1\text{/}({x}^{2}+1).$ Solving this equation for $x,$ we see that ${x}^{2}+1=1\text{/}y,$ which implies that
  $$x=\pm \sqrt{\frac{1}{y}-1}.$$
  If $y$ is in the interval $(0,1],$ the expression under the radical is nonnegative, and therefore there exists a real number $x$ such that $1\text{/}({x}^{2}+1)=y.$ We conclude that the range of $g\circ f$ is the interval $(0,1].$
2. $(g\circ f)(4)=g(f(4))=g({4}^{2}+1)=g(17)=\frac{1}{17}$ 
$(g\circ f)(-\frac{1}{2})=g(f(-\frac{1}{2}))=g({(-\frac{1}{2})}^{2}+1)=g(\frac{5}{4})=\frac{4}{5}$
3. We can find a formula for $(f\circ g)(x)$ in two ways. First, we could write
  $$(f\circ g)(x)=f(g(x))=f(\frac{1}{x})={(\frac{1}{x})}^{2}+1.$$
  Alternatively, we could write
  $$(f\circ g)(x)=f(g(x))={(g(x))}^{2}+1={(\frac{1}{x})}^{2}+1.$$
  The domain of $f\circ g$ is the set of all real numbers $x$ such that $x\ne 0.$ To find the range of $f,$ we need to find all values $y$ for which there exists a real number $x\ne 0$ such that
  $${(\frac{1}{x})}^{2}+1=y.$$
  Solving this equation for $x,$ we see that we need $x$ to satisfy
  $${(\frac{1}{x})}^{2}=y-1,$$
  which simplifies to
  $$\frac{1}{x}=\pm \sqrt{y-1}.$$
  Finally, we obtain
  $$x=\pm \frac{1}{\sqrt{y-1}}.$$
  Since $1\text{/}\sqrt{y-1}$ is a real number if and only if $y>1,$ the range of $f\circ  g$ is the set $\{y|y>1\}.$
4. $(f\circ g)(4)=f(g(4))=f(\frac{1}{4})={(\frac{1}{4})}^{2}+1=\frac{17}{16}$ 
$(f\circ g)(-\frac{1}{2})=f(g(-\frac{1}{2}))=f(-2)={(-2)}^{2}+1=5$

In Example 1.7, we can see that $(f\circ g)(x)\ne (g\circ f)(x).$ This tells us, in general terms, that the order in which we compose functions matters.

**Checkpoint 1.5.** Let $f(x)=2-5x.$ Let $g(x)=\sqrt{x}.$ Find $(f\circ g)(x).$

**Solution.** $(f\circ g)(x)=2-5\sqrt{x}.$

**Example 1.8.** *Composition of Functions Defined by Tables.* Consider the functions $f$ and $g$ described by Section 1.1 and Section 1.1.

|  |  |  |  |  |  |  |  |  |
|---|---|---|---|---|---|---|---|---|
| $\text{x}$ | $-3$ | $-2$ | $-1$ |  |  |  |  |  |
| $\text{f}(\text{x})$ |  |  |  |  | $-2$ |  | $-2$ |  |

|  |  |  |  |  |  |
|---|---|---|---|---|---|
| $\text{x}$ | $-4$ | $-2$ |  |  |  |
| $\text{g}(\text{x})$ |  |  |  |  |  |

1. Evaluate $(g\circ f)(3),(g\circ f)(0).$
2. State the domain and range of $(g\circ f)(x).$
3. Evaluate $(f\circ f)(3),(f\circ f)(1).$
4. State the domain and range of $(f\circ f)(x).$

**Solution.** 1. $(g\circ f)(3)=g(f(3))=g(-2)=0$ 
$\;(g\circ f)(0)=g(4)=5$
2. The domain of $g\circ f$ is the set $\{-3,-2,-1,0,1,2,3,4\}.$ Since the range of $f$ is the set $\{-2,0,2,4\},$ the range of $g\circ f$ is the set $\{0,3,5\}.$
3. $(f\circ f)(3)=f(f(3))=f(-2)=4$ 
$(f\circ f)(1)=f(f(1))=f(-2)=4$
4. The domain of $f\circ f$ is the set $\{-3,-2,-1,0,1,2,3,4\}.$ Since the range of $f$ is the set $\{-2,0,2,4\},$ the range of $f\circ f$ is the set $\{0,4\}.$

**Example 1.9.** *Application Involving a Composite Function.* A store is advertising a sale of $20\%$ off all merchandise. Caroline has a coupon that entitles her to an additional $15\%$ off any item, including sale merchandise. If Caroline decides to purchase an item with an original price of $x$ dollars, how much will she end up paying if she applies her coupon to the sale price? Solve this problem by using a composite function.

**Solution.** Since the sale price is $20\%$ off the original price, if an item is $x$ dollars, its sale price is given by $f(x)=0.80x.$ Since the coupon entitles an individual to $15\%$ off the price of any item, if an item is $y$ dollars, the price, after applying the coupon, is given by $g(y)=0.85y.$ Therefore, if the price is originally $x$ dollars, its sale price will be $f(x)=0.80x$ and then its final price after the coupon will be $g(f(x))=0.85(0.80x)=0.68x.$

**Checkpoint 1.6.** If items are on sale for $10\%$ off their original price, and a customer has a coupon for an additional $30\%$ off, what will be the final price for an item that is originally $x$ dollars, after applying the coupon to the sale price?

**Solution.** $(g\circ f)(x)=0.63x$

**Hint.** The sale price of an item with an original price of $x$ dollars is $f(x)=0.90x.$ The coupon price for an item that is $y$ dollars is $g(y)=0.70y\text{.}$

### Symmetry of Functions

The graphs of certain functions have symmetry properties that help us understand the function and the shape of its graph. For example, consider the function $f(x)={x}^{4}-2{x}^{2}-3$ shown in Figure 1.12(a). If we take the part of the curve that lies to the right of the *y*-axis and flip it over the *y*-axis, it lays exactly on top of the curve to the left of the *y*-axis. In this case, we say the function has *symmetry about the *y*-axis*. On the other hand, consider the function $f(x)={x}^{3}-4x$ shown in Figure 1.12(b). If we take the graph and rotate it $180^\circ$ about the origin, the new graph will look exactly the same. In this case, we say the function has *symmetry about the origin*.

![(a) A graph that is symmetric about the $y$-axis. (b) A graph that is symmetric about the origin.](images/CNX_Calc_Figure_01_01_012.jpg)

If we are given the graph of a function, it is easy to see whether the graph has one of these symmetry properties. But without a graph, how can we determine algebraically whether a function $f$ has symmetry? Looking at Figure 1.12 again, we see that since $f$ is symmetric about the $y$-axis, if the point $(x,y)$ is on the graph, the point $(-x,y)$ is on the graph. In other words, $f(-x)=f(x).$ If a function $f$ has this property, we say $f$ is an even function, which has symmetry about the *y*-axis. For example, $f(x)={x}^{2}$ is even because

$$f(-x)={(-x)}^{2}={x}^{2}=f(x).$$

In contrast, looking at Figure 1.12 again, if a function $f$ is symmetric about the origin, then whenever the point $(x,y)$ is on the graph, the point $(-x,-y)$ is also on the graph. In other words, $f(-x)=-f(x).$ If $f$ has this property, we say $f$ is an odd function, which has symmetry about the origin. For example, $f(x)={x}^{3}$ is odd because

$$f(-x)={(-x)}^{3}=-{x}^{3}=-f(x).$$

> **Definition.** If $f(x)=f(-x)$ for all $x$ in the domain of $f,$ then $f$ is an *even function*. An even function is symmetric about the *y*-axis.
> If $f(-x)=-f(x)$ for all $x$ in the domain of $f,$ then $f$ is an *odd function*. An odd function is symmetric about the origin.

**Example 1.10.** *Even and Odd Functions.* Determine whether each of the following functions is even, odd, or neither.

1. $f(x)=-5{x}^{4}+7{x}^{2}-2$
2. $f(x)=2{x}^{5}-4x+5$
3. $f(x)=\frac{3x}{{x}^{2}+1}$

**Solution.** To determine whether a function is even or odd, we evaluate $f(-x)$ and compare it to *f*(*x*) and $-f(x).$

1. $f(-x)=-5{(-x)}^{4}+7{(-x)}^{2}-2=-5{x}^{4}+7{x}^{2}-2=f(x).$ Therefore, $f$ is even.
2. $f(-x)=2{(-x)}^{5}-4(-x)+5=-2{x}^{5}+4x+5.$ Now, $f(-x)\ne f(x).$ Furthermore, noting that $-f(x)=-2{x}^{5}+4x-5,$ we see that $f(-x)\ne -f(x).$ Therefore, $f$ is neither even nor odd.
3. $f(-x)=3(-x)\text{/}({(-x)}^{2}+1)=-3x\text{/}({x}^{2}+1)=-[3x\text{/}({x}^{2}+1)]=-f(x).$ Therefore, $f$ is odd.

**Checkpoint 1.7.** Determine whether $f(x)=4{x}^{3}-5x$ is even, odd, or neither.

**Solution.** $f(x)$ is odd.

**Hint.** Compare $f(-x)$ with $f(x)$ and $-f(x)\text{.}$

One symmetric function that arises frequently is the *absolute value function*, written as $|x|.$ The absolute value function is defined as

$$f(x)=\begin{cases}-x,x<0\\x,x\ge 0\end{cases}.$$

Some students describe this function by stating that it “makes everything positive.” By the definition of the absolute value function, we see that if $x<0,$ then $|x|=-x>0,$ and if $x>0,$ then $|x|=x>0.$ However, for $x=0,|x|=0.$ Therefore, it is more accurate to say that for all nonzero inputs, the output is positive, but if $x=0,$ the output $|x|=0.$ We conclude that the range of the absolute value function is $\{y|y\ge 0\}.$ In Figure 1.13, we see that the absolute value function is symmetric about the *y*-axis and is therefore an even function.

![The graph of $f(x)=|x|$ is symmetric about the $y$-axis.](images/CNX_Calc_Figure_01_01_013.jpg)

**Example 1.11.** *Working with the Absolute Value Function.* Find the domain and range of the function $f(x)=2|x-3|+4.$

**Solution.** Since the absolute value function is defined for all real numbers, the domain of this function is $(-\infty ,\infty ).$ Since $|x-3|\ge 0$ for all $x,$ the function $f(x)=2|x-3|+4\ge 4.$ Therefore, the range is, at most, the set $\{y|y\ge 4\}.$ To see that the range is, in fact, this whole set, we need to show that for $y\ge 4$ there exists a real number $x$ such that

$$2|x-3|+4=y.$$

A real number $x$ satisfies this equation as long as

$$|x-3|=\frac{1}{2}(y-4).$$

Since $y\ge 4,$ we know $y-4\ge 0,$ and thus the right-hand side of the equation is nonnegative, so it is possible that there is a solution. Furthermore,

$$|x-3|=\begin{cases}-(x-3)\;\text{if}\;x<3\\x-3\;\text{if}\;x\ge 3\end{cases}.$$

Therefore, we see there are two solutions:

$$x=\pm \frac{1}{2}(y-4)+3.$$

The range of this function is $\{y|y\ge 4\}.$

**Checkpoint 1.8.** For the function $f(x)=|x+2|-4,$ find the domain and range.

**Solution.** Domain = $(-\infty ,\infty ),$ range = $\{y|y\ge -4\}.$

**Hint.** $|x+2|\ge 0$ for all real numbers $x\text{.}$

### Key Concepts

- A function is a mapping from a set of inputs to a set of outputs with exactly one output for each input.
- If no domain is stated for a function $y=f(x),$ the domain is considered to be the set of all real numbers $x$ for which the function is defined.
- When sketching the graph of a function $f,$ each vertical line may intersect the graph, at most, once.
- A function may have any number of zeros, but it has, at most, one *y*-intercept.
- To define the composition $g\circ f,$ the range of $f$ must be contained in the domain of $g.$
- Even functions are symmetric about the $y$-axis whereas odd functions are symmetric about the origin.

### Key Equations

|  |  |
|---|---|
| **Composition of two functions** | $(g\circ f)(x)=g(f(x))$ |
| **Absolute value function** | $f(x)=\begin{cases}-x,x<0\\x,x\ge 0\end{cases}$ |

### Exercises

For the following exercises, (a) determine the domain and the range of each relation, and (b) state whether the relation is a function.

**1.** | $x$ | $y$ | $x$ | $y$ |
|---|---|---|---|
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |

**Solution.** a. Domain = $\{-3,-2,-1,0,1,2,3\},$ range = $\{0,1,4,9\}$ b. Yes, a function

**2.** | $x$ | $y$ | $x$ | $y$ |
|---|---|---|---|
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |

**3.** | $x$ | $y$ | $x$ | $y$ |
|---|---|---|---|
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |

**Solution.** a. Domain = $\{0,1,2,3\},$ range = $\{-3,-2,-1,0,1,2,3\}$ b. No, not a function

**4.** | $x$ | $y$ | $x$ | $y$ |
|---|---|---|---|
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |

**5.** | $x$ | $y$ | $x$ | $y$ |
|---|---|---|---|
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |

**Solution.** a. Domain = $\{3,5,8,10,15,21,33\},$ range = $\{0,1,2,3\}$ b. Yes, a function

**6.** | $x$ | $y$ | $x$ | $y$ |
|---|---|---|---|
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |

For the following exercises, find the values for each function, if they exist, then simplify.

a. $f(0)$ b. $f(1)$ c. $f(3)$ d. $f(-x)$ e. $f(a)$ f. $f(a+h)$

**7.** $f(x)=5x-2$

**Solution.** a. $-2$ b. 3 c. 13 d. $-5x-2$ e. $5a-2$ f. $5a+5h-2$

**8.** $f(x)=4{x}^{2}-3x+1$

**9.** $f(x)=\frac{2}{x}$

**Solution.** a. Undefined b. 2 c. $\frac{2}{3}$ d. $-\frac{2}{x}$ e $\frac{2}{a}$ f. $\frac{2}{a+h}$

**10.** $f(x)=|x-7|+8$

**11.** $f(x)=\sqrt{6x+5}$

**Solution.** a. $\sqrt{5}$ b. $\sqrt{11}$ c. $\sqrt{23}$ d. $\sqrt{-6x+5}$ e. $\sqrt{6a+5}$ f. $\sqrt{6a+6h+5}$

**12.** $f(x)=\frac{x-2}{3x+7}$

**13.** $f(x)=9$

**Solution.** a. 9 b. 9 c. 9 d. 9 e. 9 f. 9

For the following exercises, find the domain, range, and all zeros/intercepts, if any, of the functions.

**14.** $f(x)=\frac{x}{{x}^{2}-16}$

**15.** $g(x)=\sqrt{8x-1}$

**Solution.** $x\ge \frac{1}{8};y\ge 0;x=\frac{1}{8};$ no *y*-intercept

**16.** $h(x)=\frac{3}{{x}^{2}+4}$

**17.** $f(x)=-1+\sqrt{x+2}$

**Solution.** $x\ge -2;y\ge -1;x=-1;y=-1+\sqrt{2}$

**18.** $f(x)=\frac{1}{\sqrt{x-9}}$

**19.** $g(x)=\frac{3}{x-4}$

**Solution.** $x\ne 4;y\ne 0;$ no *x*-intercept; $y=-\frac{3}{4}$

**20.** $f(x)=4|x+5|$

**21.** $g(x)=\sqrt{\frac{7}{x-5}}$

**Solution.** $x>5;y>0;$ no intercepts

For the following exercises, sketch the graph with the aid of the tables given:

**22.** $f(x)={x}^{2}+1$

| $x$ | $y$ | $x$ | $y$ |
|---|---|---|---|
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |

**23.** $f(x)=3x-6$

| $x$ | $y$ | $x$ | $y$ |
|---|---|---|---|
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |

**Solution.**

![An image of a graph. The x axis runs from -3 to 3 and the y axis runs from -3 to 3. The graph is of the function “f(x) = 3x - 6”, which is an increasing straight line. The function has an x intercept at (2, 0) and the y intercept is not shown.](images/CNX_Calc_Figure_01_01_202.jpg)

**24.** $f(x)=\frac{1}{2}x+1$

| $x$ | $y$ | $x$ | $y$ |
|---|---|---|---|
|  | $-\frac{1}{2}$ |  | $\frac{3}{2}$ |
|  |  |  |  |
|  | $\frac{1}{2}$ |  | $\frac{5}{2}$ |
|  |  |  |  |

**25.** $f(x)=2|x|$

| $x$ | $y$ | $x$ | $y$ |
|---|---|---|---|
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |

**Solution.**

![An image of a graph. The x axis runs from -3 to 3 and the y axis runs from -2 to 6. The graph is of the function “f(x) = 2 times the absolute value of x”. The function decreases in a straight line until it hits the origin, then begins to increase in a straight line. The function x intercept and y intercept are at the origin.](images/CNX_Calc_Figure_01_01_204.jpg)

**26.** $f(x)=-{x}^{2}$

| $x$ | $y$ | $x$ | $y$ |
|---|---|---|---|
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |

**27.** $f(x)={x}^{3}$

| $x$ | $y$ | $x$ | $y$ |
|---|---|---|---|
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |

**Solution.**

![An image of a graph. The x axis runs from -3 to 3 and the y axis runs from -27 to 27. The graph is of the function “f(x) = x cubed”. The curved function increases until it hits the origin, where it levels out and then becomes even. After the origin the graph begins to increase again. The x intercept and y intercept are both at the origin.](images/CNX_Calc_Figure_01_01_206.jpg)

For the following exercises, use the vertical line test to determine whether each of the given graphs represents a function. **Assume that a graph continues at both ends if it extends beyond the given grid.** If the graph represents a function, then determine the following for each graph:

1. Domain and range
2. $x$-intercept, if any (estimate where necessary)
3. $y$-intercept, if any (estimate where necessary)
4. The intervals for which the function is increasing
5. The intervals for which the function is decreasing
6. The intervals for which the function is constant
7. Symmetry about any axis and/or the origin
8. Whether the function is even, odd, or neither

**28.** ![An image of a graph. The x axis runs from -5 to 5 and the y axis runs from -5 to 5. The graph is of a relation that is circle, with x intercepts at (-1, 0) and (1, 0) and y intercepts at (0, 1) and (0, -1).](images/CNX_Calc_Figure_01_01_207.jpg)

**29.** ![An image of a graph. The x axis runs from -5 to 5 and the y axis runs from -5 to 5. The graph is of a relation that is curved. The relation decreases until it hits the point (-1, 0), then increases until it hits the point (0, 1), then decreases until it hits the point (1, 0), then increases again.](images/CNX_Calc_Figure_01_01_208.jpg)

**Solution.** Function; a. Domain: all real numbers, range: $y\ge 0$ b. $x=\pm 1$ c. $y=1$ d. $-1<x<0$ and $1<x<\infty$ e. $-\infty <x<-1$ and $0<x<1$ f. Not constant g. *y*-axis h. Even

**30.** ![An image of a graph. The x axis runs from -5 to 5 and the y axis runs from -5 to 5. The graph is of a relation that is a parabola. The curved relation increases until it hits the point (2, 3), then begins to decrease. The approximate x intercepts are at (0.3, 0) and (3.7, 0) and the y intercept is is (-1, 0).](images/CNX_Calc_Figure_01_01_209.jpg)

**31.** ![An image of a graph. The x axis runs from -5 to 5 and the y axis runs from -5 to 5. The graph is of a relation that is curved. The curved relation increases the entire time. The x intercept and y intercept are both at the origin.](images/CNX_Calc_Figure_01_01_217.jpg)

**Solution.** Function; a. Domain: all real numbers, range: $-1.5\le y\le 1.5$ b. $x=0$ c. $y=0$ d. $\text{all real numbers}$ e. None f. Not constant g. Origin h. Odd

**32.** ![An image of a graph. The x axis runs from -5 to 5 and the y axis runs from -5 to 5. The graph is of a relation that is a sideways parabola, opening up to the right. The x intercept and y intercept are both at the origin and the relation has no points to the left of the y axis. The relation includes the points (1, -1) and (1, 1)](images/CNX_Calc_Figure_01_01_211.jpg)

**33.** ![An image of a graph. The x axis runs from -5 to 5 and the y axis runs from -5 to 5. The graph is of a relation that is a horizontal line until the point (-2, -2), then it begins increasing in a straight line until the point (2, 2). After these points, the relation becomes a horizontal line again. The x intercept and y intercept are both at the origin.](images/CNX_Calc_Figure_01_01_212.jpg)

**Solution.** Function; a. Domain: $-\infty <x<\infty ,$ range: $-2\le y\le 2$ b. $x=0$ c. $y=0$ d. $-2<x<2$ e. Not decreasing f. $-\infty <x<-2$ and $2<x<\infty$ g. Origin h. Odd

**34.** ![An image of a graph. The x axis runs from -5 to 5 and the y axis runs from -5 to 5. The graph is of a relation that is a horizontal line until the origin, then it begins increasing in a straight line. The x intercept and y intercept are both at the origin and there are no points below the x axis.](images/CNX_Calc_Figure_01_01_213.jpg)

**35.** ![An image of a graph. The x axis runs from -5 to 5 and the y axis runs from -5 to 5. The graph is of a relation that starts at the point (-4, 4) and is a horizontal line until the point (0, 4), then it begins decreasing in a curved line until it hits the point (4, -4), where the graph ends. The x intercept is approximately at the point (1.2, 0) and y intercept is at the point (0, 4).](images/CNX_Calc_Figure_01_01_214.jpg)

**Solution.** Function; a. Domain: $-4\le x\le 4,$ range: $-4\le y\le 4$ b. $x=1.2$ c. $y=4$ d. Not increasing e. $0<x<4$ f. $-4<x<0$ g. No Symmetry h. Neither

For the following exercises, for each pair of functions, find a. $f+g$ b. $f-g$ c. $f\cdot  g$ d. $f\text{/}g.$ Determine the domain of each of these new functions.

**36.** $f(x)=3x+4,g(x)=x-2$

**37.** $f(x)=x-8,g(x)=5{x}^{2}$

**Solution.** a. $5{x}^{2}+x-8;$ all real numbers b. $-5{x}^{2}+x-8;$ all real numbers c. $5{x}^{3}-40{x}^{2};$ all real numbers d. $\frac{x-8}{5{x}^{2}};\;x\ne 0$

**38.** $f(x)=3{x}^{2}+4x+1,g(x)=x+1$

**39.** $f(x)=9-{x}^{2},g(x)={x}^{2}-2x-3$

**Solution.** a. $-2x+6;$ all real numbers b. $-2{x}^{2}+2x+12;$ all real numbers c. $-{x}^{4}+2{x}^{3}+12{x}^{2}-18x-27;$ all real numbers d. $-\frac{x+3}{x+1};\;x\ne -1,3$

**40.** $f(x)=\sqrt{x},g(x)=x-2$

**41.** $f(x)=6+\frac{1}{x},g(x)=\frac{1}{x}$

**Solution.** a. $6+\frac{2}{x};\;x\ne 0$ b. 6; $x\ne 0$ c. $\frac{6}{x}+\frac{1}{{x}^{2}};\;x\ne 0$ d. $6x+1;\;x\ne 0$

For the following exercises, for each pair of functions, find a. $(f\circ g)(x)$ and b. $(g\circ f)(x)$ Simplify the results. Find the domain of each of the results.

**42.** $f(x)=3x,g(x)=x+5$

**43.** $f(x)=x+4,g(x)=4x-1$

**Solution.** a. $4x+3;$ all real numbers b. $4x+15;$ all real numbers

**44.** $f(x)=2x+4,g(x)={x}^{2}-2$

**45.** $f(x)={x}^{2}+7,g(x)={x}^{2}-3$

**Solution.** a. ${x}^{4}-6{x}^{2}+16;$ all real numbers b. ${x}^{4}+14{x}^{2}+46;$ all real numbers

**46.** $f(x)=\sqrt{x},g(x)=x+9$

**47.** $f(x)=\frac{3}{2x+1},g(x)=\frac{2}{x}$

**Solution.** a. $\frac{3x}{4+x};x\ne 0,-4$ b. $\frac{4x+2}{3};\;x\ne -\frac{1}{2}$

**48.** $f(x)=|x+1|,g(x)={x}^{2}+x-4$

**49.** The table below lists the NBA championship winners for the years 2001 to 2012.

1. Consider the relation in which the domain values are the years 2001 to 2012 and the range is the corresponding winner. Is this relation a function? Explain why or why not.
2. Consider the relation where the domain values are the winners and the range is the corresponding years. Is this relation a function? Explain why or why not.

**Solution.** a. Yes, because there is only one winner for each year. b. No, because there are three teams that won more than once during the years 2001 to 2012.

**50.** **[T]** The area $A$ of a square depends on the length of the side $s.$

1. Write a function $A(s)$ for the area of a square.
2. Find and interpret $A(6.5).$
3. Find the exact and the two-significant-digit approximation to the length of the sides of a square with area 56 square units.

**51.** **[T]** The volume of a cube depends on the length of the sides $s.$

1. Write a function $V(s)$ for the volume of a cube.
2. Find and interpret $V(11.8).$

**Solution.** a. $V(s)={s}^{3}$ b. $V(11.8)\approx 1643;$ a cube of side length 11.8 each has a volume of approximately 1643 cubic units.

**52.** **[T]** A rental car company rents cars for a flat fee of `$`20 and an hourly charge of `$`10.25. Therefore, the total cost $C$ to rent a car is a function of the hours $t$ the car is rented plus the flat fee.

1. Write the formula for the function that models this situation.
2. Find the total cost to rent a car for 2 days and 7 hours.
3. Determine how long the car was rented if the bill is `$`430.

**53.** **[T]** A vehicle has a 20-gal tank and gets 15 mpg. The number of miles *N* that can be driven depends on the amount of gas *x* in the tank.

1. Write a formula that models this situation.
2. Determine the number of miles the vehicle can travel on (i) a full tank of gas and (ii) 3/4 of a tank of gas.
3. Determine the domain and range of the function.
4. Determine how many times the driver had to stop for gas if she has driven a total of 578 mi.

**Solution.** a. $N(x)=15x$ b. i. $N(20)=15(20)=300;$ therefore, the vehicle can travel 300 mi on a full tank of gas. Ii. $N(15)=225;$ therefore, the vehicle can travel 225 mi on 3/4 of a tank of gas. c. Domain: $0\le x\le 20;$ range: $[0,300]$ d. The driver had to stop at least once, given that it takes approximately 39 gal of gas to drive a total of 578 mi.

**54.** **[T]** The volume *V* of a sphere depends on the length of its radius as $V=(4\text{/}3)pi{r}^{3}.$ Because Earth is not a perfect sphere, we can use the *mean radius* when measuring from the center to its surface. The mean radius is the average distance from the physical center to the surface, based on a large number of samples. Find the volume of Earth with mean radius $6.371\;\times \;{10}^{6}$ m.

**55.** **[T]** A certain bacterium grows in culture in a circular region. The radius of the circle, measured in centimeters, is given by $r(t)=6-[5\text{/}({t}^{2}+1)],$ where *t* is time measured in hours since a circle of a 1-cm radius of the bacterium was put into the culture.

1. Express the area of the bacteria as a function of time.
2. Find the exact and approximate area of the bacterial culture in 3 hours.
3. Express the circumference of the bacteria as a function of time.
4. Find the exact and approximate circumference of the bacteria in 3 hours.

**Solution.** a. $A(t)=A(r(t))=pi\cdot  {(6-\frac{5}{{t}^{2}+1})}^{2}$ b. Exact: $\frac{121pi}{4};$ approximately 95 cm² c. $C(t)=C(r(t))=2pi(6-\frac{5}{{t}^{2}+1})$ d. Exact: $11pi;$ approximately 35 cm

**56.** **[T]** An American tourist visits Paris and must convert U.S. dollars to Euros, which can be done using the function $E(x)=0.79x,$ where *x* is the number of U.S. dollars and $E(x)$ is the equivalent number of Euros. Since conversion rates fluctuate, when the tourist returns to the United States 2 weeks later, the conversion from Euros to U.S. dollars is $D(x)=1.245x,$ where *x* is the number of Euros and $D(x)$ is the equivalent number of U.S. dollars.

1. Find the composite function that converts directly from U.S. dollars to U.S. dollars via Euros. Did this tourist lose value in the conversion process?
2. Use (a) to determine how many U.S. dollars the tourist would get back at the end of her trip if she converted an extra `$`200 when she arrived in Paris.

**57.** **[T]** The manager at a skateboard shop pays his workers a monthly salary *S* of `$`750 plus a commission of `$`8.50 for each skateboard they sell.

1. Write a function $y=S(x)$ that models a worker’s monthly salary based on the number of skateboards *x* he or she sells.
2. Find the monthly salary when a worker sells 25, 40, or 55 skateboards.
3. Use the INTERSECT feature on a graphing calculator to determine the number of skateboards that must be sold for a worker to earn a monthly income of `$`1400. (*Hint*: Find the intersection of the function and the line $y=1400\text{.)}$

![An image of a graph. The y axis runs from 0 to 1800 and the x axis runs from 0 to 100. The graph is of the function “y = s(x)”, which is a increasing straight line. The function has a y intercept at (0, 750) and the x intercept is not shown.](images/CNX_Calc_Figure_01_01_215.jpg)

**Solution.** a. $S(x)=8.5x+750$ b. `$`962.50, `$`1090, `$`1217.50 c. 77 skateboards

**58.** **[T]** Use a graphing calculator to graph the half-circle $y=\sqrt{25-{(x-4)}^{2}}.$ Then, use the INTERCEPT feature to find the value of both the $x$- and $y$-intercepts.

![An image of a graph. The y axis runs from -6 to 6 and the x axis runs from -1 to 10. The graph is of the function that is a semi-circle (the top half of a circle). The function has the begins at the point (-1, 0), runs through the point (0, 3), has maximum at the point (4, 5), and ends at the point (9, 0). None of these points are labeled, they are just for reference.](images/CNX_Calc_Figure_01_01_216.jpg)

### Key Terms

- **absolute value function** — $f(x)=\begin{cases}-x,x<0\\x,x\ge 0\end{cases}$
- **composite function** — given two functions $f$ and $g,$ a new function, denoted $g\circ f,$ such that $(g\circ f)(x)=g(f(x))$
- **decreasing on the interval $I$** — a function decreasing on the interval $I$ if, for all ${x}_{1},{x}_{2}\in I,f({x}_{1})\ge f({x}_{2})$ if ${x}_{1}<{x}_{2}$
- **dependent variable** — the output variable for a function
- **domain** — the set of inputs for a function
- **even function** — a function is even if $f(-x)=f(x)$ for all $x$ in the domain of $f$
- **function** — a set of inputs, a set of outputs, and a rule for mapping each input to exactly one output
- **graph of a function** — the set of points $(x,y)$ such that $x$ is in the domain of $f$ and $y=f(x)$
- **increasing on the interval $I$** — a function increasing on the interval $I$ if for all ${x}_{1},{x}_{2}\in I,f({x}_{1})\le f({x}_{2})$ if ${x}_{1}<{x}_{2}$
- **independent variable** — the input variable for a function
- **odd function** — a function is odd if $f(-x)=-f(x)$ for all $x$ in the domain of $f$
- **range** — the set of outputs for a function
- **symmetry about the origin** — the graph of a function $f$ is symmetric about the origin if $(-x,-y)$ is on the graph of $f$ whenever $(x,y)$ is on the graph
- **symmetry about the *y*-axis** — the graph of a function $f$ is symmetric about the $y$-axis if $(-x,y)$ is on the graph of $f$ whenever $(x,y)$ is on the graph
- **table of values** — a table containing a list of inputs and their corresponding outputs
- **vertical line test** — given the graph of a function, every vertical line intersects the graph, at most, once
- **zeros of a function** — when a real number $x$ is a zero of a function $f,f(x)=0$


## 1.2. Basic Classes of Functions


**Learning Objectives.**

- Calculate the slope of a linear function and interpret its meaning.
- Recognize the degree of a polynomial.
- Find the roots of a quadratic polynomial.
- Describe the graphs of basic odd and even polynomial functions.
- Identify a rational function.
- Describe the graphs of power and root functions.
- Explain the difference between algebraic and transcendental functions.
- Graph a piecewise-defined function.
- Sketch the graph of a function that has been shifted, stretched, or reflected from its initial graph position.

We have studied the general characteristics of functions, so now let’s examine some specific classes of functions. We begin by reviewing the basic properties of linear and quadratic functions, and then generalize to include higher-degree polynomials. By combining root functions with polynomials, we can define general algebraic functions and distinguish them from the transcendental functions we examine later in this chapter. We finish the section with examples of piecewise-defined functions and take a look at how to sketch the graph of a function that has been shifted, stretched, or reflected from its initial form.

### Linear Functions and Slope

The easiest type of function to consider is a *linear function*. Linear functions have the form $f(x)=ax+b,$ where $a$ and $b$ are constants. In Figure 1.14, we see examples of linear functions when $a$ is positive, negative, and zero. Note that if $a>0,$ the graph of the line rises as $x$ increases. In other words, $f(x)=ax+b$ is increasing on $\text{(-}\infty \text{, }\infty \text{)}.$ If $a<0,$ the graph of the line falls as $x$ increases. In this case, $f(x)=ax+b$ is decreasing on $\text{(-}\infty \text{, }\infty \text{)}.$ If $a=0,$ the line is horizontal.

![These linear functions are increasing or decreasing on $\text{(-}\infty \text{, }\infty \text{)}$ and one function is a horizontal line.](images/CNX_Calc_Figure_01_02_001.jpg)

As suggested by Figure 1.14, the graph of any linear function is a line. One of the distinguishing features of a line is its slope. The *slope* is the change in $y$ for each unit change in $x.$ The slope measures both the steepness and the direction of a line. If the slope is positive, the line points upward when moving from left to right. If the slope is negative, the line points downward when moving from left to right. If the slope is zero, the line is horizontal. To calculate the slope of a line, we need to determine the ratio of the change in $y$ versus the change in $x.$ To do so, we choose any two points $({x}_{1},{y}_{1})$ and $({x}_{2},{y}_{2})$ on the line and calculate $\frac{{y}_{2}-{y}_{1}}{{x}_{2}-{x}_{1}}.$ In Figure 1.15, we see this ratio is independent of the points chosen.

![For any linear function, the slope $({y}_{2}-{y}_{1})\text{/}({x}_{2}-{x}_{1})$ is independent of the choice of points $({x}_{1},{y}_{1})$ and $({x}_{2},{y}_{2})$ on the line.](images/CNX_Calc_Figure_01_02_021.jpg)

> **Definition.** Consider line $L$ passing through points $({x}_{1},{y}_{1})$ and $({x}_{2},{y}_{2}).$ Let $\Delta y={y}_{2}-{y}_{1}$ and $\Delta x={x}_{2}-{x}_{1}$ denote the changes in $y$ and $x,$ respectively. The **slope** of the line is
> $$m=\frac{{y}_{2}-{y}_{1}}{{x}_{2}-{x}_{1}}=\frac{\Delta y}{\Delta x}.$$

We now examine the relationship between slope and the formula for a linear function. Consider the linear function given by the formula $f(x)=ax+b.$ As discussed earlier, we know the graph of a linear function is given by a line. We can use our definition of slope to calculate the slope of this line. As shown, we can determine the slope by calculating $({y}_{2}-{y}_{1})\text{/}({x}_{2}-{x}_{1})$ for any points $({x}_{1},{y}_{1})$ and $({x}_{2},{y}_{2})$ on the line. Evaluating the function $f$ at $x=0,$ we see that $(0,b)$ is a point on this line. Evaluating this function at $x=1,$ we see that $(1,a+b)$ is also a point on this line. Therefore, the slope of this line is

$$\frac{(a+b)-b}{1-0}=a.$$

We have shown that the coefficient $a$ is the slope of the line. We can conclude that the formula $f(x)=ax+b$ describes a line with slope $a.$ Furthermore, because this line intersects the $y$-axis at the point $(0,b),$ we see that the $y$-intercept for this linear function is $(0,b).$ We conclude that the formula $f(x)=ax+b$ tells us the slope, $a,$ and the $y$-intercept, $(0,b),$ for this line. Since we often use the symbol $m$ to denote the slope of a line, we can write

$$f(x)=mx+b$$

to denote the *slope-intercept form* of a linear function.

Sometimes it is convenient to express a linear function in different ways. For example, suppose the graph of a linear function passes through the point $({x}_{1},{y}_{1})$ and the slope of the line is $m.$ Since any other point $(x,f(x))$ on the graph of $f$ must satisfy the equation

$$m=\frac{f(x)-{y}_{1}}{x-{x}_{1}},$$

this linear function can be expressed by writing

$$f(x)-{y}_{1}=m(x-{x}_{1}).$$

We call this equation the *point-slope equation* for that linear function.

Since every nonvertical line is the graph of a linear function, the points on a nonvertical line can be described using the slope-intercept or point-slope equations. However, a vertical line does not represent the graph of a function and cannot be expressed in either of these forms. Instead, a vertical line is described by the equation $x=k$ for some constant $k.$ Since neither the slope-intercept form nor the point-slope form allows for vertical lines, we use the notation

$$ax+by=c,$$

where $a,b$ are both not zero, to denote the *standard form of a line*.

> **Definition.** Consider a line passing through the point $({x}_{1},{y}_{1})$ with slope $m.$ The equation
> $$y-{y}_{1}=m(x-{x}_{1})$$
> is the **point-slope equation** for that line.
> Consider a line with slope $m$ and $y$-intercept $(0,b).$ The equation
> $$y=mx+b$$
> is an equation for that line in **slope-intercept form**.
> The **standard form of a line** is given by the equation
> $$ax+by=c,$$
> where $a$ and $b$ are not both zero. This form is more general because it allows for a vertical line, $x=k.$

**Example 1.12.** *Finding the Slope and Equations of Lines.* Consider the line passing through the points $(11,-4)$ and $(-4,5),$ as shown in Figure 1.16.

![Finding the equation of a linear function with a graph that is a line between two given points.](images/CNX_Calc_Figure_01_02_002.jpg)

1. Find the slope of the line.
2. Find an equation for this linear function in point-slope form.
3. Find an equation for this linear function in slope-intercept form.

**Solution.** 1. The slope of the line is
  $$m=\frac{{y}_{2}-{y}_{1}}{{x}_{2}-{x}_{1}}=\frac{5-(-4)}{-4-11}=-\frac{9}{15}=-\frac{3}{5}.$$
2. To find an equation for the linear function in point-slope form, use the slope $m=-3\text{/}5$ and choose any point on the line. If we choose the point $(11,-4),$ we get the equation
  $$f(x)+4=-\frac{3}{5}(x-11).$$
3. To find an equation for the linear function in slope-intercept form, solve the equation in part b. for $f(x).$ When we do this, we get the equation
  $$f(x)=-\frac{3}{5}x+\frac{13}{5}.$$

**Checkpoint 1.9.** Consider the line passing through points $(-3,2)$ and $(1,4).$ Find the slope of the line.

Find an equation of that line in point-slope form. Find an equation of that line in slope-intercept form.

**Solution.** $m=1\text{/}2.$ The point-slope form is

$y-4=\frac{1}{2}(x-1).$

The slope-intercept form is

$y=\frac{1}{2}x+\frac{7}{2}.$

**Hint.** The slope $m=\Delta y\text{/}\Delta x\text{.}$

**Example 1.13.** *A Linear Distance Function.* Jessica leaves her house at 5:50 a.m. and goes for a 9-mile run. She returns to her house at 7:08 a.m. Answer the following questions, assuming Jessica runs at a constant pace.

1. Describe the distance $D$ (in miles) Jessica runs as a linear function of her run time $t$ (in minutes).
2. Sketch a graph of $D.$
3. Interpret the meaning of the slope.

**Solution.** 1. At time $t=0,$ Jessica is at her house, so $D(0)=0.$ At time $t=78$ minutes, Jessica has finished running $9$ mi, so $D(78)=9.$ The slope of the linear function is
  $$m=\frac{9-0}{78-0}=\frac{3}{26}.$$
  The $y$-intercept is $(0,0),$ so the equation for this linear function is
  $$D(t)=\frac{3}{26}t.$$
2. To graph $D,$ use the fact that the graph passes through the origin and has slope $m=3\text{/}26.$
  images/CNX_Calc_Figure_01_02_003.jpg
3. The slope $m=3\text{/}26\approx 0.115$ describes the distance (in miles) Jessica runs per minute, or her average velocity.

### Polynomials

A linear function is a special type of a more general class of functions: polynomials. A *polynomial function* is any function that can be written in the form

$$f(x)={a}_{n}{x}^{n}+{a}_{n-1}{x}^{n-1}+\dots +{a}_{1}x+{a}_{0}$$

for some integer $n\ge 0$ and constants ${a}_{n},{a}_{n-1}\text{,}\dots \text{,}{a}_{0},$ where ${a}_{n}\ne 0.$ In the case when $n=0,$ we allow for ${a}_{0}=0;$ if ${a}_{0}=0,$ the function $f(x)=0$ is called the *zero function*. The value $n$ is called the *degree* of the polynomial; the constant ${a}_{n}$ is called the *leading coefficient*. A linear function of the form $f(x)=mx+b$ is a polynomial of degree 1 if $m\ne 0$ and degree 0 if $m=0.$ A polynomial of degree 0 is also called a *constant function*. A polynomial function of degree 2 is called a *quadratic function*. In particular, a quadratic function has the form $f(x)=a{x}^{2}+bx+c,$ where $a\ne 0.$ A polynomial function of degree $3$ is called a *cubic function*.

#### Power Functions

Some polynomial functions are power functions. A *power function* is any function of the form $f(x)=a{x}^{b},$ where $a$ and $b$ are any real numbers. The exponent in a power function can be any real number, but here we consider the case when the exponent is a positive integer. (We consider other cases later.) If the exponent is a positive integer, then $f(x)=a{x}^{n}$ is a polynomial. If $n$ is even, then $f(x)=a{x}^{n}$ is an even function because $f(-\text{x})=a{(-\text{x})}^{n}=a{x}^{n}$ if $n$ is even. If $n$ is odd, then $f(x)=a{x}^{n}$ is an odd function because $f(-\text{x})=a{(-\text{x})}^{n}=-a{x}^{n}$ if $n$ is odd (Figure 1.17).

![(a) For any even integer $n,f(x)=a{x}^{n}$ is an even function. (b) For any odd integer $n,f(x)=a{x}^{n}$ is an odd function.](images/CNX_Calc_Figure_01_02_004.jpg)

#### Behavior at Infinity

To determine the behavior of a function $f$ as the inputs approach infinity, we look at the values $f(x)$ as the inputs, $x,$ become larger. For some functions, the values of $f(x)$ approach a finite number. For example, for the function $f(x)=2+1\text{/}x,$ the values $1\text{/}x$ become closer and closer to zero for all values of $x$ as they get larger and larger. For this function, we say $\text{“}f(x)$ approaches two as $x$ goes to infinity,” and we write $f(x)\to 2$ as $x\to \infty .$ The line $y=2$ is a horizontal asymptote for the function $f(x)=2+1\text{/}x$ because the graph of the function gets closer to the line as $x$ gets larger.

For other functions, the values $f(x)$ may not approach a finite number but instead may become larger for all values of $x$ as they get larger. In that case, we say $\text{“}f(x)$ approaches infinity as $x$ approaches infinity,” and we write $f(x)\to \infty$ as $x\to \infty .$ For example, for the function $f(x)=3{x}^{2},$ the outputs $f(x)$ become larger as the inputs $x$ get larger. We can conclude that the function $f(x)=3{x}^{2}$ approaches infinity as $x$ approaches infinity, and we write $3{x}^{2}\to \infty$ as $x\to \infty .$ The behavior as $x\to -\infty$ and the meaning of $f(x)\to -\infty$ as $x\to \infty$ or $x\to -\infty$ can be defined similarly. We can describe what happens to the values of $f(x)$ as $x\to \infty$ and as $x\to -\infty$ as the *end behavior* of the function.

To understand the end behavior for polynomial functions, we can focus on quadratic and cubic functions. The behavior for higher-degree polynomials can be analyzed similarly. Consider a quadratic function $f(x)=a{x}^{2}+bx+c.$ If $a>0,$ the values $f(x)\to \infty$ as $x\to \pm \infty .$ If $a<0,$ the values $f(x)\to \text{-}\infty$ as $x\to \pm \infty .$ Since the graph of a quadratic function is a parabola, the parabola opens upward if $a>0;$ the parabola opens downward if $a<0.$ (See Figure 1.18(a).)

Now consider a cubic function $f(x)=a{x}^{3}+b{x}^{2}+cx+d.$ If $a>0,$ then $f(x)\to \infty$ as $x\to \infty$ and $f(x)\to \text{-}\infty$ as $x\to \text{-}\infty .$ If $a<0,$ then $f(x)\to \text{-}\infty$ as $x\to \infty$ and $f(x)\to \infty$ as $x\to \text{-}\infty .$ As we can see from both of these graphs, the leading term of the polynomial determines the end behavior. (See Figure 1.18(b).)

![(a) For a quadratic function, if the leading coefficient $a>0,$ the parabola opens upward. If $a<0,$ the parabola opens downward. (b) For a cubic function $f,$ if the leading coefficient $a>0,$ the values $f(x)\to \infty$ as $x\to \infty$ and the values $f(x)\to \text{-}\infty$ as $x\to \text{-}\infty .$ If the leading coefficient $a<0,$ the opposite is true.](images/CNX_Calc_Figure_01_02_005.jpg)

#### Zeros of Polynomial Functions

Another characteristic of the graph of a polynomial function is where it intersects the $x$-axis. To determine where a function $f$ intersects the $x$-axis, we need to solve the equation $f(x)=0$ for *x*. In the case of the linear function $f(x)=mx+b,$ the $x$-intercept is given by solving the equation $mx+b=0.$ In this case, we see that the $x$-intercept is given by $(-\text{b}\text{/}m,0).$ In the case of a quadratic function, finding the $x$-intercept(s) requires finding the zeros of a quadratic equation: $a{x}^{2}+bx+c=0.$ In some cases, it is easy to factor the polynomial $a{x}^{2}+bx+c$ to find the zeros. If not, we make use of the quadratic formula.

> **Rule: The Quadratic Formula.** Consider the quadratic equation
> $$a{x}^{2}+bx+c=0,$$
> where $a\ne 0.$ The solutions of this equation are given by the quadratic formula
> $$x=\frac{-b\pm \sqrt{{b}^{2}-4ac}}{2a}.$$
> If the discriminant ${b}^{2}-4ac>0,$ this formula tells us there are two real numbers that satisfy the quadratic equation. If ${b}^{2}-4ac=0,$ this formula tells us there is only one solution, and it is a real number. If ${b}^{2}-4ac<0,$ no real numbers satisfy the quadratic equation.

In the case of higher-degree polynomials, it may be more complicated to determine where the graph intersects the $x$-axis. In some instances, it is possible to find the $x$-intercepts by factoring the polynomial to find its zeros. In other cases, it is impossible to calculate the exact values of the $x$-intercepts. However, as we see later in the text, in cases such as this, we can use analytical tools to approximate (to a very high degree) where the $x$-intercepts are located. Here we focus on the graphs of polynomials for which we can calculate their zeros explicitly.

**Example 1.14.** *Graphing Polynomial Functions.* For the following functions a. and b., i. describe the behavior of $f(x)$ as $x\to \pm \infty ,$ ii. find all zeros of $f,$ and iii. sketch a graph of $f.$

1. $f(x)=-2{x}^{2}+4x-1$
2. $f(x)={x}^{3}-3{x}^{2}-4x$

**Solution.** 1. The function $f(x)=-2{x}^{2}+4x-1$ is a quadratic function.
  1. Because $a=-2<0,\text{as}\;x\to \pm \infty ,f(x)\to \text{-}\infty \text{.}$
  2. To find the zeros of $f,$ use the quadratic formula. The zeros are
    $$x=\frac{-4\pm \sqrt{{4}^{2}-4(-2)(-1)}}{2(-2)}=\frac{-4\pm \sqrt{8}}{-4}=\frac{-4\pm 2\sqrt{2}}{-4}=\frac{2\pm \sqrt{2}}{2}.$$
  3. To sketch the graph of $f,$ use the information from your previous answers and combine it with the fact that the graph is a parabola opening downward.
    images/CNX_Calc_Figure_01_02_006.jpg
2. The function $f(x)={x}^{3}-3{x}^{2}-4x$ is a cubic function.
  1. Because $a=1>0,\text{as}\;x\to \infty ,f(x)\to \infty .$ As $x\to \text{-}\infty ,f(x)\to \text{-}\infty .$
  2. To find the zeros of $f,$ we need to factor the polynomial. First, when we factor $x$ out of all the terms, we find
    $$f(x)=x({x}^{2}-3x-4).$$
    Then, when we factor the quadratic function ${x}^{2}-3x-4,$ we find
    $$f(x)=x(x-4)(x+1).$$
    Therefore, the zeros of $f$ are $x=0,4,-1.$
  3. Combining the results from parts i. and ii., draw a rough sketch of $f.$
    images/CNX_Calc_Figure_01_02_007.jpg

**Checkpoint 1.10.** Consider the quadratic function $f(x)=3{x}^{2}-6x+2.$ Find the zeros of $f.$ Does the parabola open upward or downward?

**Solution.** The zeros are $x=1\pm \sqrt{3}\text{/}3.$ The parabola opens upward.

**Hint.** Use the quadratic formula.

#### Mathematical Models

A large variety of real-world situations can be described using *mathematical models*. A mathematical model is a method of simulating real-life situations with mathematical equations. Physicists, engineers, economists, and other researchers develop models by combining observation with quantitative data to develop equations, functions, graphs, and other mathematical tools to describe the behavior of various systems accurately. Models are useful because they help predict future outcomes. Examples of mathematical models include the study of population dynamics, investigations of weather patterns, and predictions of product sales.

As an example, let’s consider a mathematical model that a company could use to describe its revenue for the sale of a particular item. The amount of revenue $R$ a company receives for the sale of $n$ items sold at a price of $p$ dollars per item is described by the equation $R=p\cdot  n.$ The company is interested in how the sales change as the price of the item changes. Suppose the data in Section 1.2 show the number of units a company sells as a function of the price per item.

|  |  |  |  |  |  |
|---|---|---|---|---|---|
| $\text{p}$ | $6$ | $8$ | $10$ | $12$ | $14$ |
| $\text{n}$ | $19.4$ | $18.5$ | $16.2$ | $13.8$ | $12.2$ |

In Figure 1.19, we see the graph of the number of units sold (in thousands) as a function of price (in dollars). We note from the shape of the graph that the number of units sold is likely a linear function of price per item, and the data can be closely approximated by the linear function $n=-1.04p+26$ for $0\le p\le 25,$ where $n$ predicts the number of units sold in thousands. Using this linear function, the revenue (in thousands of dollars) can be estimated by the quadratic function

$$R(p)=p\cdot  (-1.04p+26)=-1.04{p}^{2}+26p$$

for $0\le p\le 25.$ In Example 1.15, we use this quadratic function to predict the amount of revenue the company receives depending on the price the company charges per item. Note that we cannot conclude definitively the actual number of units sold for values of $p,$ for which no data are collected. However, given the other data values and the graph shown, it seems reasonable that the number of units sold (in thousands) if the price charged is $p$ dollars may be close to the values predicted by the linear function $n=-1.04p+26.$

![The data collected for the number of items sold as a function of price is roughly linear. We use the linear function $n=-1.04p+26$ to estimate this function.](images/CNX_Calc_Figure_01_02_008.jpg)

**Example 1.15.** *Maximizing Revenue.* A company is interested in predicting the amount of revenue it will receive depending on the price it charges for a particular item. Using the data from Section 1.2, the company arrives at the following quadratic function to model revenue $R$ (in thousands of dollars) as a function of price per item $p\text{:}$

$$R(p)=p\cdot  (-1.04p+26)=-1.04{p}^{2}+26p$$

for $0\le p\le 25.$

1. Predict the revenue if the company sells the item at a price of $p=$`$`\(5\) and $p=$`$`\(17.\)
2. Find the zeros of this function and interpret the meaning of the zeros.
3. Sketch a graph of $R.$
4. Use the graph to determine the value of $p$ that maximizes revenue. Find the maximum revenue.

**Solution.** 1. Evaluating the revenue function at $p=5$ and $p=17,$ we can conclude that
  $$\begin{matrix}\\R(5)=-1.04{(5)}^{2}+26(5)=104,\;\text{so revenue}\;=\;\\R(17)=-1.04{(17)}^{2}+26(17)=141.44,\;\text{so revenue}\;=\;\end{matrix}$$
2. The zeros of this function can be found by solving the equation $-1.04{p}^{2}+26p=0.$ When we factor the quadratic expression, we get $p(-1.04p+26)=0.$ The solutions to this equation are given by $p=0,25.$ For these values of $p,$ the revenue is zero. When $p=$`$`\(0,\) the revenue is zero because the company is giving away its merchandise for free. When $p=$`$`\(25,\) the revenue is zero because the price is too high, and no one will buy any items.
3. Knowing the fact that the function is quadratic, we also know the graph is a parabola. Since the leading coefficient is negative, the parabola opens downward. One property of parabolas is that they are symmetric about the axis, so since the zeros are at $p=0$ and $p=25,$ the parabola must be symmetric about the line halfway between them, or $p=12.5.$
  images/CNX_Calc_Figure_01_02_009.jpg
4. The function is a parabola with zeros at $p=0$ and $p=25,$ and it is symmetric about the line $p=12.5,$ so the maximum revenue occurs at a price of $p=$`$`\(12.50\) per item. At that price, the revenue is $R(p)=-1.04{(12.5)}^{2}+26(12.5)=$`$`\(162,500.\)

### Algebraic Functions

By allowing for quotients and fractional powers in polynomial functions, we create a larger class of functions. An *algebraic function* is one that involves addition, subtraction, multiplication, division, rational powers, and roots. Two types of algebraic functions are rational functions and root functions.

Just as rational numbers are quotients of integers, rational functions are quotients of polynomials. In particular, a *rational function* is any function of the form $f(x)=\frac{p(x)}{q(x)},$ where $p(x)$ and $q(x)$ are polynomials. For example,

$$f(x)=\frac{3x-1}{5x+2}\;\text{and}\;g(x)=\frac{4}{{x}^{2}+1}$$

are rational functions. Notice that $q(x)=1$ is a polynomial function. So, all polynomial functions, $p$, can be considered rational functions because $p(x)=\frac{p(x)}{1}$. A *root function* is a power function of the form $f(x)={x}^{1\text{/}n},$ where $n$ is a positive integer greater than one. For example, $f(x)={x}^{1\text{/}2}=\sqrt{x}$ is the square-root function and $g(x)={x}^{1\text{/}3}=\sqrt[3]{x}$ is the cube-root function. By allowing for compositions of root functions and rational functions, we can create other algebraic functions. For example, $f(x)=\sqrt{4-{x}^{2}}$ is an algebraic function.

**Example 1.16.** *Finding Domain and Range for Algebraic Functions.* For each of the following functions, find the domain and range.

1. $f(x)=\frac{3x-1}{5x+2}$
2. $f(x)=\sqrt{4-{x}^{2}}$

**Solution.** 1. It is not possible to divide by zero, so the domain is the set of real numbers $x$ such that $x\ne -2\text{/}5.$ To find the range, we need to find the values $y$ for which there exists a real number $x$ such that
  $$y=\frac{3x-1}{5x+2}.$$
  When we multiply both sides of this equation by $5x+2,$ we see that $x$ must satisfy the equation
  $$5xy+2y=3x-1.$$
  From this equation, we can see that $x$ must satisfy
  $$2y+1=x(3-5y).$$
  If $y=3\text{/}5,$ this equation has no solution. On the other hand, as long as $y\ne 3\text{/}5,$
  $$x=\frac{2y+1}{3-5y}$$
  satisfies this equation. We can conclude that the range of $f$ is $\{y|y\ne 3\text{/}5\}.$
2. To find the domain of $f$, we need to identify values of $x$ with $4-{x}^{2}\ge 0$. Note that $4-{x}^{2}=0$ when $x=2$ or $x=-2$. Solving $4-{x}^{2}>0$ is equivalent to solving $(2-x)(2+x)>0$. If this inequality is true, then both factors are positive or both are negative.

  Case 1: Both factors are positive.
  $$2-x>0 \text{and} 2+x>0$$
  $$x<2 \text{and} x>-2$$
  So, the expression $4-{x}^{2}$ is positive for all values in the interval $-2<x<2$.
  
    Case 2: Both factors are negative.
  $$2-x<0 \text{and} 2+x<0$$
  $$x>2 \text{and} x<-2$$
  There is no value of $x$ that can satisfy both inequalities.
  
    The domain of the function is $\{x|-2\le x\le 2\}$.
    To identify the range, note that if $-2\le x\le 2$, then $0\le 4-{x}^{2}\le 4$. Therefore, $0\le \sqrt{4-{x}^{2}}\le 2$. The range of $f$ is $\{y|0\le y\le 2\}$.

**Checkpoint 1.11.** Find the domain and range for the function $f(x)=(5x+2)\text{/}(2x-1).$

**Solution.** The domain is the set of real numbers $x$ such that $x\ne 1\text{/}2.$ The range is the set $\{y|y\ne 5\text{/}2\}.$

**Hint.** The denominator cannot be zero. Solve the equation $y=(5x+2)\text{/}(2x-1)$ for $x$ to find the range.

The root functions $f(x)={x}^{1\text{/}n}$ have defining characteristics depending on whether $n$ is odd or even. For all even integers $n\ge 2,$ the domain of $f(x)={x}^{1\text{/}n}$ is the interval $[0,\infty ).$ For all odd integers $n\ge 1,$ the domain of $f(x)={x}^{1\text{/}n}$ is the set of all real numbers. Since ${x}^{1\text{/}n}={-(-\text{x})}^{1\text{/}n}$ for odd integers $n,f(x)={x}^{1\text{/}n}$ is an odd function if $n$ is odd. See the graphs of root functions for different values of $n$ in Figure 1.20.

![(a) If $n$ is even, the domain of $f(x)=\sqrt(n){x}$ is $(0,\infty ).$ (b) If $n$ is odd, the domain of $f(x)=\sqrt(n){x}$ is $(\text{-}\infty ,\infty )$ and the function $f(x)=\sqrt(n){x}$ is an odd function.](images/CNX_Calc_Figure_01_02_022.jpg)

**Example 1.17.** *Finding Domains for Algebraic Functions.* For each of the following functions, determine the domain of the function.

1. $f(x)=\frac{3}{{x}^{2}-1}$
2. $f(x)=\frac{2x+5}{3{x}^{2}+4}$
3. $f(x)=\sqrt{4-3x}$
4. $f(x)=\sqrt[3]{2x-1}$

**Solution.** 1. You cannot divide by zero, so the domain is the set of values $x$ such that ${x}^{2}-1\ne 0.$ Therefore, the domain is $\{x|x\ne \pm 1\}.$
2. You need to determine the values of $x$ for which the denominator is zero. Since $3{x}^{2}+4\ge 4$ for all real numbers $x,$ the denominator is never zero. Therefore, the domain is $(\text{-}\infty ,\infty ).$
3. Since the square root of a negative number is not a real number, the domain is the set of values $x$ for which $4-3x\ge 0.$ Therefore, the domain is $\{x|x\le 4\text{/}3\}.$
4. The cube root is defined for all real numbers, so the domain is the interval $\text{(-}\infty \text{, }\infty \text{).}$

**Checkpoint 1.12.** Find the domain for each of the following functions: $f(x)=(5-2x)\text{/}({x}^{2}+2)$ and $g(x)=\sqrt{5x-1}.$

**Solution.** The domain of $f$ is $\text{(-}\infty \text{, }\infty \text{).}$ The domain of $g$ is $\{x|x\ge 1\text{/}5\}.$

**Hint.** Determine the values of $x$ when the expression in the denominator of $f$ is nonzero, and find the values of $x$ when the expression inside the radical of $g$ is nonnegative.

### Transcendental Functions

Thus far, we have discussed algebraic functions. Some functions, however, cannot be described by basic algebraic operations. These functions are known as *transcendental functions* because they are said to “transcend,” or go beyond, algebra. The most common transcendental functions are trigonometric, exponential, and logarithmic functions. A *trigonometric function* relates the ratios of two sides of a right triangle. They are $\sin x,\cos x,\tan x,\cot x,\sec x,\text{and}\;\csc x.$ (We discuss trigonometric functions later in the chapter.) An exponential function is a function of the form $f(x)={b}^{x},$ where the base $b>0,b\ne 1.$ A *logarithmic function* is a function of the form $f(x)={\log }_{b}(x)$ for some constant $b>0,b\ne 1,$ where ${\log }_{b}(x)=y$ if and only if ${b}^{y}=x.$ (We also discuss exponential and logarithmic functions later in the chapter.)

**Example 1.18.** *Classifying Algebraic and Transcendental Functions.* Classify each of the following functions, a. through c., as algebraic or transcendental.

1. $f(x)=\frac{\sqrt{{x}^{3}+1}}{4x+2}$
2. $f(x)={2}^{{x}^{2}}$
3. $f(x)=\sin  (2x)$

**Solution.** 1. Since this function involves basic algebraic operations only, it is an algebraic function.
2. This function cannot be written as a formula that involves only basic algebraic operations, so it is transcendental. (Note that algebraic functions can only have powers that are rational numbers.)
3. As in part b., this function cannot be written using a formula involving basic algebraic operations only; therefore, this function is transcendental.

**Checkpoint 1.13.** Is $f(x)=x\text{/}2$ an algebraic or a transcendental function?

**Solution.** Algebraic

### Piecewise-Defined Functions

Sometimes a function is defined by different formulas on different parts of its domain. A function with this property is known as a *piecewise-defined function*. The absolute value function is an example of a piecewise-defined function because the formula changes with the sign of $x\text{:}$

$$f(x)=\begin{cases}-x,x<0\\x,x\ge 0\end{cases}.$$

Other piecewise-defined functions may be represented by completely different formulas, depending on the part of the domain in which a point falls. To graph a piecewise-defined function, we graph each part of the function in its respective domain, on the same coordinate system. If the formula for a function is different for $x<a$ and $x>a,$ we need to pay special attention to what happens at $x=a$ when we graph the function. Sometimes the graph needs to include an open or closed circle to indicate the value of the function at $x=a.$ We examine this in the next example.

**Example 1.19.** *Graphing a Piecewise-Defined Function.* Sketch a graph of the following piecewise-defined function:

$$f(x)=\begin{cases}x+3,\;x<1\\{(x-2)}^{2},\;x\ge 1\end{cases}.$$

**Solution.** Graph the linear function $y=x+3$ on the interval $(\text{-}\infty ,1)$ and graph the quadratic function $y={(x-2)}^{2}$ on the interval $[1,\infty ).$ Since the value of the function at $x=1$ is given by the formula $f(x)={(x-2)}^{2},$ we see that $f(1)=1.$ To indicate this on the graph, we draw a closed circle at the point $(1,1).$ The value of the function is given by $f(x)=x+3$ for all $x<1,$ but not at $x=1.$ To indicate this on the graph, we draw an open circle at $(1,4).$

![This piecewise-defined function is linear for $x<1$ and quadratic for $x\ge 1.$](images/CNX_Calc_Figure_01_02_011.jpg)

**Checkpoint 1.14.** Sketch a graph of the function

$$f(x)=\begin{cases}2-x,x\le 2\\x+2,x>2\end{cases}$$

**Solution.**

![An image of a graph. The x axis runs from -6 to 5 and the y axis runs from -2 to 7. The graph is of a function that has two pieces. The first piece is a decreasing line that ends at the closed circle point (2, 0) and has the label “f(x) = 2 - x, for x <= 2. The second piece is an increasing line and begins at the open circle point (2, 4) and has the label “f(x) = x + 2, for x > 2.The function has an x intercept at (2, 0) and a y intercept at (0, 2).](images/CNX_Calc_Figure_01_02_012.jpg)

**Hint.** Graph one linear function for $x\le 2$ and then graph a different linear function for $x>2\text{.}$

**Example 1.20.** *Parking Fees Described by a Piecewise-Defined Function.* In a big city, drivers are charged variable rates for parking in a parking garage. They are charged `$`10 for the first hour or any part of the first hour and an additional `$`2 for each hour or part thereof up to a maximum of `$`30 for the day. The parking garage is open from 6 a.m. to 12 midnight.

1. Write a piecewise-defined function that describes the cost $C$ to park in the parking garage as a function of hours parked $x.$
2. Sketch a graph of this function $C(x).$

**Solution.** 1. Since the parking garage is open 18 hours each day, the domain for this function is $\text{\{}x|0<x\le 18\}.$ The cost to park a car at this parking garage can be described piecewise by the function
  $$C(x)=\begin{cases}10,0<x\le 1\\12,1<x\le 2\\14,2<x\le 3\\16,3<x\le 4\\\vdots \\30,10<x\le 18\end{cases}.$$
2. The graph of the function consists of several horizontal line segments.
  images/CNX_Calc_Figure_01_02_013.jpg

**Checkpoint 1.15.** The cost of mailing a letter is a function of the weight of the letter. Suppose the cost of mailing a letter is $49\text{¢}$ for the first ounce and $21\text{¢}$ for each additional ounce. Write a piecewise-defined function describing the cost $C$ as a function of the weight $x$ for $0<x\le 3,$ where $C$ is measured in cents and $x$ is measured in ounces.

**Solution.** $C(x)=\begin{cases}49,0<x\le 1\\70,1<x\le 2\\91,2<x\le 3\end{cases}$

**Hint.** The piecewise-defined function is constant on the intervals $(0,1],(1,2]\text{,}\dots \text{.}$

### Transformations of Functions

We have seen several cases in which we have added, subtracted, or multiplied constants to form variations of simple functions. In the previous example, for instance, we subtracted 2 from the argument of the function $y={x}^{2}$ to get the function $f(x)={(x-2)}^{2}.$ This subtraction represents a shift of the function $y={x}^{2}$ two units to the right. A shift, horizontally or vertically, is a type of *transformation of a function*. Other transformations include horizontal and vertical scalings, and reflections about the axes.

A vertical shift of a function occurs if we add or subtract the same constant to each output $y.$ For $c>0,$ the graph of $f(x)+c$ is a shift of the graph of $f(x)$ up $c$ units, whereas the graph of $f(x)-c$ is a shift of the graph of $f(x)$ down $c$ units. For example, the graph of the function $f(x)={x}^{2}+4$ is the graph of $y={x}^{2}$ shifted up $4$ units; the graph of the function $f(x)={x}^{2}-4$ is the graph of $y={x}^{2}$ shifted down $4$ units (Figure 1.22).

![(a) For $c>0,$ the graph of $y=f(x)+c$ is a vertical shift up $c$ units of the graph of $y=f(x).$ (b) For $c>0,$ the graph of $y=f(x)-c$ is a vertical shift down $c$ units of the graph of $y=f(x).$](images/CNX_Calc_Figure_01_02_023.jpg)

A horizontal shift of a function occurs if we add or subtract the same constant to each input $x.$ For $c>0,$ the graph of $f(x+c)$ is a shift of the graph of $f(x)$ to the left $c$ units; the graph of $f(x-c)$ is a shift of the graph of $f(x)$ to the right $c$ units. Why does the graph shift left when adding a constant and shift right when subtracting a constant? To answer this question, let’s look at an example.

Consider the function $f(x)=|x+3|$ and evaluate this function at $x-3.$ Since $f(x-3)=|x|$ and $x-3<x,$ the graph of $f(x)=|x+3|$ is the graph of $y=|x|$ shifted left 3 units. Similarly, the graph of $f(x)=|x-3|$ is the graph of $y=|x|$ shifted right $3$ units (Figure 1.23).

![(a) For $c>0,$ the graph of $y=f(x+c)$ is a horizontal shift left $c$ units of the graph of $y=f(x).$ (b) For $c>0,$ the graph of $y=f(x-c)$ is a horizontal shift right $c$ units of the graph of $y=f(x).$](images/CNX_Calc_Figure_01_02_015.jpg)

A vertical scaling of a graph occurs if we multiply all outputs $y$ of a function by the same positive constant. For $c>0,$ the graph of the function $cf(x)$ is the graph of $f(x)$ scaled vertically by a factor of $c.$ If $c>1,$ the values of the outputs for the function $cf(x)$ are larger than the values of the outputs for the function $f(x);$ therefore, the graph has been stretched vertically. If $0<c<1,$ then the outputs of the function $cf(x)$ are smaller, so the graph has been compressed. For example, the graph of the function $f(x)=3{x}^{2}$ is the graph of $y={x}^{2}$ stretched vertically by a factor of 3, whereas the graph of $f(x)={x}^{2}\text{/}3$ is the graph of $y={x}^{2}$ compressed vertically by a factor of $3$ (Figure 1.24).

![(a) If $c>1,$ the graph of $y=cf(x)$ is a vertical stretch of the graph of $y=f(x).$ (b) If $0<c<1,$ the graph of $y=cf(x)$ is a vertical compression of the graph of $y=f(x).$](images/CNX_Calc_Figure_01_02_024.jpg)

The horizontal scaling of a function occurs if we multiply the inputs $x$ by the same positive constant. For $c>0,$ the graph of the function $f(cx)$ is the graph of $f(x)$ scaled horizontally by a factor of $c.$ If $c>1,$ the graph of $f(cx)$ is the graph of $f(x)$ compressed horizontally. If $0<c<1,$ the graph of $f(cx)$ is the graph of $f(x)$ stretched horizontally. For example, consider the function $f(x)=\sqrt{2x}$ and evaluate $f$ at $x\text{/}2.$ Since $f(x\text{/}2)=\sqrt{x},$ the graph of $f(x)=\sqrt{2x}$ is the graph of $y=\sqrt{x}$ compressed horizontally. The graph of $y=\sqrt{x\text{/}2}$ is a horizontal stretch of the graph of $y=\sqrt{x}$ (Figure 1.25).

![(a) If $c>1,$ the graph of $y=f(cx)$ is a horizontal compression of the graph of $y=f(x).$ (b) If $0<c<1,$ the graph of $y=f(cx)$ is a horizontal stretch of the graph of $y=f(x).$](images/CNX_Calc_Figure_01_02_017.jpg)

We have explored what happens to the graph of a function $f$ when we multiply $f$ by a constant $c>0$ to get a new function $cf(x).$ We have also discussed what happens to the graph of a function $f$ when we multiply the independent variable $x$ by $c>0$ to get a new function $f(cx).$ However, we have not addressed what happens to the graph of the function if the constant $c$ is negative. If we have a constant $c<0,$ we can write *c* as a positive number multiplied by $-1;$ but, what kind of transformation do we get when we multiply the function or its argument by $-1?$ When we multiply all the outputs by $-1,$ we get a reflection about the $x$-axis. When we multiply all inputs by $-1,$ we get a reflection about the $y$-axis. For example, the graph of $f(x)=-({x}^{3}+1)$ is the graph of $y=({x}^{3}+1)$ reflected about the $x$-axis. The graph of $f(x)={(-x)}^{3}+1$ is the graph of $y={x}^{3}+1$ reflected about the $y$-axis (Figure 1.26).

![(a) The graph of $y=-f(x)$ is the graph of $y=f(x)$ reflected about the $x$-axis. (b) The graph of $y=f(-x)$ is the graph of $y=f(x)$ reflected about the $y$-axis.](images/CNX_Calc_Figure_01_02_018.jpg)

If the graph of a function consists of more than one transformation of another graph, it is important to transform the graph in the correct order. Given a function $f(x),$ the graph of the related function $y=cf(a(x+b))+d$ can be obtained from the graph of $y=f(x)$ by performing the transformations in the following order.

1. Horizontal shift of the graph of $y=f(x).$ If $b>0,$ shift left. If $b<0,$ shift right.
2. Horizontal scaling of the graph of $y=f(x+b)$ by a factor of $|a|.$ If $a<0,$ reflect the graph about the $y$-axis.
3. Vertical scaling of the graph of $y=f(a(x+b))$ by a factor of $|c|.$ If $c<0,$ reflect the graph about the $x$-axis.
4. Vertical shift of the graph of $y=cf(a(x+b)).$ If $d>0,$ shift up. If $d<0,$ shift down.

We can summarize the different transformations and their related effects on the graph of a function in the following table.

| **Transformation of $f(c>0)$** | **Effect on the graph of** $f$ |
|---|---|
| $f(x)+c$ | $c$ |
| $f(x)-c$ | $c$ |
| $f(x+c)$ | $c$ |
| $f(x-c)$ | $c$ |
| $cf(x)$ | $c>1;$ $0<c<1$ |
| $f(cx)$ | $0<c<1;$ $c>1$ |
| $-f(x)$ | $x$ |
| $f(-x)$ | $y$ |

**Example 1.21.** *Transforming a Function.* For each of the following functions, a. and b., sketch a graph by using a sequence of transformations of a well-known function.

1. $f(x)=-|x+2|-3$
2. $f(x)=3\sqrt{-\text{x}}+1$

**Solution.** 1. Starting with the graph of $y=|x|,$ shift $2$ units to the left, reflect about the $x$-axis, and then shift down 3 units.
  images/CNX_Calc_Figure_01_02_019.jpg
2. Starting with the graph of $y=\sqrt{x},$ reflect about the $y$-axis, stretch the graph vertically by a factor of 3, and move up 1 unit.
  images/CNX_Calc_Figure_01_02_020.jpg

**Checkpoint 1.16.** Describe how the function $f(x)=-{(x+1)}^{2}-4$ can be graphed using the graph of $y={x}^{2}$ and a sequence of transformations.

**Solution.** Shift the graph $y={x}^{2}$ to the left 1 unit, reflect about the $x$-axis, then shift down 4 units.

**Hint.** Use Section 1.2.

### Key Concepts

- The power function $f(x)={x}^{n}$ is an even function if $n$ is even and $n\ne 0,$ and it is an odd function if $n$ is odd.
- The root function $f(x)={x}^{1\text{/}n}$ has the domain $[0,\infty )$ if $n$ is even and the domain $(\text{-}\infty ,\infty )$ if $n$ is odd. If $n$ is odd, then $f(x)={x}^{1\text{/}n}$ is an odd function.
- The domain of the rational function $f(x)=p(x)\text{/}q(x),$ where $p(x)$ and $q(x)$ are polynomial functions, is the set of $x$ such that $q(x)\ne 0.$
- Functions that involve the basic operations of addition, subtraction, multiplication, division, and powers are algebraic functions. All other functions are transcendental. Trigonometric, exponential, and logarithmic functions are examples of transcendental functions.
- A polynomial function $f$ with degree $n\ge 1$ satisfies $f(x)\to \pm \infty$ as $x\to \pm \infty .$ The sign of the output as $x\to \infty$ depends on the sign of the leading coefficient only and on whether $n$ is even or odd.
- Vertical and horizontal shifts, vertical and horizontal scalings, and reflections about the $x$- and $y$-axes are examples of transformations of functions.

### Key Equations

|  |  |
|---|---|
| **Point-slope equation of a line** | $y-{y}_{1}=m(x-{x}_{1})$ |
| **Slope-intercept form of a line** | $y=mx+b$ |
| **Standard form of a line** | $ax+by=c$ |
| **Polynomial function** | $f(x)={a}_{n}{x}^{n}+{a}_{n-1}{x}^{n-1}+\cdots +{a}_{1}x+{a}_{0}$ |

### Exercises

For the following exercises, for each pair of points, a. find the slope of the line passing through the points and b. indicate whether the line is increasing, decreasing, horizontal, or vertical.

**1.** $(-2,4)$ and $(1,1)$

**Solution.** a. −1 b. Decreasing

**2.** $(-1,4)$ and $(3,-1)$

**3.** $(3,5)$ and $(-1,2)$

**Solution.** a. 3/4 b. Increasing

**4.** $(6,4)$ and $(4,-3)$

**5.** $(2,3)$ and $(5,7)$

**Solution.** a. 4/3 b. Increasing

**6.** $(1,9)$ and $(-8,5)$

**7.** $(2,4)$ and $(1,4)$

**Solution.** a. 0 b. Horizontal

**8.** $(1,4)$ and $(1,0)$

For the following exercises, write the equation of the line satisfying the given conditions in slope-intercept form.

**9.** Slope $=-6,$ passes through $(1,3)$

**Solution.** $y=-6x+9$

**10.** Slope $=3,$ passes through $(-3,2)$

**11.** Slope $=\frac{1}{3},$ passes through $(0,4)$

**Solution.** $y=\frac{1}{3}x+4$

**12.** Slope $=\frac{2}{5},\;x$-intercept $=8$

**13.** Passing through $(2,1)$ and $(-2,-1)$

**Solution.** $y=\frac{1}{2}x$

**14.** Passing through $(-3,7)$ and $(1,2)$

**15.** $x$-intercept $=5$ and $y$-intercept $=-3$

**Solution.** $y=\frac{3}{5}x-3$

**16.** $x$-intercept $=-6$ and $y$-intercept $=9$

For the following exercises, for each linear equation, a. give the slope $m$ and $y$-intercept *b*, if any, and b. graph the line.

**17.** $y=2x-3$

**Solution.** a. $(m=2,b=-3)$ b.

![An image of a graph. The x axis runs from -5 to 5 and the y axis runs from -5 to 5. The graph shows an increasing straight line function with a y intercept at (0, -3) and a x intercept at (1.5, 0).](images/CNX_Calc_Figure_01_02_201.jpg)

**18.** $y=-\frac{1}{7}x+1$

**19.** $f(x)=-6x$

**Solution.** a. $(m=-6,b=0)$ b.

![An image of a graph. The x axis runs from -5 to 5 and the y axis runs from -5 to 5. The graph shows a decreasing straight line function with a y intercept and x intercept both at the origin. There is an unlabeled point on the function at (0.5, -3).](images/CNX_Calc_Figure_01_02_203.jpg)

**20.** $f(x)=-5x+4$

**21.** $4y+24=0$

**Solution.** a. $(m=0,b=-6)$ b.

![An image of a graph. The x axis runs from -3 to 3 and the y axis runs from -7 to 1. The graph shows a horizontal straight line function with a y intercept at (0, -6) and no x intercept.](images/CNX_Calc_Figure_01_02_205.jpg)

**22.** $8x-4=0$

**23.** $2x+3y=6$

**Solution.** a. $(m=-\frac{2}{3},b=2)$ b.

![An image of a graph. The x axis runs from -3 to 3 and the y axis runs from -4 to 4. The graph shows a decreasing straight line function with a y intercept at (0, 2) and a x intercept at (3, 0).](images/CNX_Calc_Figure_01_02_207.jpg)

**24.** $6x-5y+15=0$

For the following exercises, for each polynomial, a. find the degree; b. find the zeros, if any; c. find the $y$-intercept(s), if any; d. use the leading coefficient to determine the graph’s end behavior; and e. determine algebraically whether the polynomial is even, odd, or neither.

**25.** $f(x)=2{x}^{2}-3x-5$

**Solution.** a. 2 b. $\frac{5}{2},-1;$ c. −5 d. As $x\to \pm \infty ,y\to \infty$ e. Neither

**26.** $f(x)=-3{x}^{2}+6x$

**27.** $f(x)=\frac{1}{2}{x}^{2}-1$

**Solution.** a. 2 b. $\pm \sqrt{2}$ c. −1 d. As $x\to \pm \infty ,y\to \infty$ e. Even

**28.** $f(x)={x}^{3}+3{x}^{2}-x-3$

**29.** $f(x)=3x-{x}^{3}$

**Solution.** a. 3 b. 0, $\pm \sqrt{3}$ c. 0 d. As $x\to -\infty ,y\to \infty$ and $x\to \infty ,y\to -\infty$ e. Odd

For the following exercises, use the graph of $f(x)={x}^{2}$ to graph each transformed function $g.$

**30.** $g(x)={x}^{2}-1$

**31.** $g(x)={(x+3)}^{2}+1$

**Solution.**

![An image of a graph. The x axis runs from -5 to 5 and the y axis runs from -5 to 5. The graph shows a parabolic function that decreases until the point (-3, 1), then begins increasing. The y intercept is not shown and there are no x intercepts. There are two unplotted points at (-4, 2) and (-2, 2).](images/CNX_Calc_Figure_01_02_210.jpg)

For the following exercises, use the graph of $f(x)=\sqrt{x}$ to graph each transformed function $g.$

**32.** $g(x)=\sqrt{x+2}$

**33.** $g(x)=-\sqrt{x}-1$

**Solution.**

![An image of a graph. The x axis runs from -5 to 20 and the y axis runs from -8 to 2. The graph shows a curved function that begins at the point (0, -1), then begins decreasing. The y intercept is at (0, -1) and there is no x intercept. There is an unplotted point at (9, -4).](images/CNX_Calc_Figure_01_02_212.jpg)

For the following exercises, use the graph of $y=f(x)$ to graph each transformed function $g.$

![An image of a graph. The x axis runs from -5 to 5 and the y axis runs from -5 to 5. The graph shows a function that starts at point (-3, 0), where it begins to increase until the point (-1, 2). After the point (-1, 2), the function becomes a horizontal line and stays that way until the point (1, 2). After the point (1, 2), the function begins to decrease until the point (3, 0), where the function ends.](images/CNX_Calc_Figure_01_02_213.jpg)

**34.** $g(x)=f(x)+1$

**35.** $g(x)=f(x-1)+2$

**Solution.**

![An image of a graph. The x axis runs from -5 to 5 and the y axis runs from -5 to 5. The graph shows a function that starts at point (-2, 2), where it begins to increase until the point (0, 4). After the point (0, 4), the function becomes a horizontal line and stays that way until the point (2, 4). After the point (2, 4), the function begins to decrease until the point (4, 2), where the function ends.](images/CNX_Calc_Figure_01_02_215.jpg)

For the following exercises, for each of the piecewise-defined functions, a. evaluate at the given values of the independent variable and b. sketch the graph.

**36.** $f(x)=\begin{cases}4x+3,x\le 0\\-x+1,x>0\end{cases};\;f(-3);f(0);f(2)$

**37.** $f(x)=\begin{cases}{x}^{2}-3,x<0\\4x-3,x\ge 0\end{cases};\;f(-4);f(0);f(2)$

**Solution.** a. $13,-3,5$ b.

![An image of a graph. The x axis runs from -5 to 5 and the y axis runs from -5 to 5. The graph is of a function that has two pieces. The first piece is a decreasing curve that ends at the point (0, -3). The second piece is an increasing line that begins at the point (0, -3). The function has a x intercepts at the approximate point (1.7, 0) and the point (0.75, 0) and a y intercept at (0, -3).](images/CNX_Calc_Figure_01_02_217.jpg)

**38.** $h(x)=\begin{cases}x+1,x\le 5\\4,x>5\end{cases};\;h(0);h(pi);h(5)$

**39.** $g(x)=\begin{cases}\frac{3}{x-2},x\ne 2\\4,x=2\end{cases};g(0);g(-4);g(2)$

**Solution.** a. $\frac{-3}{2},\frac{-1}{2},4$ b.

![An image of a graph. The x axis runs from -10 to 10 and the y axis runs from -10 to 10. The graph is of a function that begins slightly below the x axis and begins to decrease. As the function approaches the unplotted vertical line of “x = 2”, it decreases at a faster rate but never reaches the line “x = 2”. On the right side of the unplotted line “x = 2”, the function starts at the top of graph and begins decreasing and approaches the unplotted horizontal line “y = 0”, but never reaches “y = 0”. There function also includes a plotted point at (2, 4). There is a y intercept at (0, -1.5) and no x intercept.](images/CNX_Calc_Figure_01_02_219.jpg)

For the following exercises, determine whether the statement is *true or false*. Explain why.

**40.** $f(x)=(4x+1)\text{/}(7x-2)$ is a transcendental function.

**41.** $g(x)=\sqrt[3]{x}$ is an odd root function

**Solution.** True; $n=3$

**42.** A logarithmic function is an algebraic function.

**43.** A function of the form $f(x)={x}^{b},$ where $b$ is a real valued constant, is an exponential function.

**Solution.** False; $f(x)={x}^{b},$ where $b$ is a real-valued constant, is a power function

**44.** The domain of an even root function is all real numbers.

**45.** **[T]** A company purchases some computer equipment for `$`20,500. At the end of a 3-year period, the value of the equipment has decreased linearly to `$`12,300.

1. Find a function $y=V(t)$ that determines the value *V* of the equipment at the end of *t* years.
2. Find and interpret the meaning of the $x$- and $y$-intercepts for this situation.
3. What is the value of the equipment at the end of 5 years?
4. When will the value of the equipment be `$`3000?

**Solution.** a. $V(t)=-2733t+20500$ b. $(0,20,500)$ means that the initial purchase price of the equipment is `$`20,500; $(7.5,0)$ means that in 7.5 years the computer equipment has no value. c. `$`6835 d. In approximately 6.4 years

**46.** **[T]** Total online shopping during the Christmas holidays has increased dramatically during the past 5 years. In 2012 $\text{(}t=0\text{),}$ total online holiday sales were `$`42.3 billion, whereas in 2013 they were `$`48.1 billion.

1. Find a linear function *S* that estimates the total online holiday sales in the year *t*.
2. Interpret the slope of the graph of *S*.
3. Use part a. to predict the year when online shopping during Christmas will reach `$`60 billion.

**47.** **[T]** A family bakery makes cupcakes and sells them at local outdoor festivals. For a music festival, there is a fixed cost of `$`125 to set up a cupcake stand. The owner estimates that it costs `$`0.75 to make each cupcake. The owner is interested in determining the total cost $C$ as a function of number of cupcakes made.

1. Find a linear function that relates cost *C* to *x*, the number of cupcakes made.
2. Find the cost to bake 160 cupcakes.
3. If the owner sells the cupcakes for `$`1.50 apiece, how many cupcakes does she need to sell to start making profit? (*Hint*: Use the INTERSECTION function on a calculator to find this number.)

**Solution.** a. $C=0.75x+125$ b. `$`245 c. 167 cupcakes

**48.** **[T]** A house purchased for `$`250,000 is expected to be worth twice its purchase price in 18 years.

1. Find a linear function that models the price *P* of the house versus the number of years *t* since the original purchase.
2. Interpret the slope of the graph of *P*.
3. Find the price of the house 15 years from when it was originally purchased.

**49.** **[T]** A car was purchased for `$`26,000. The value of the car depreciates by `$`1500 per year.

1. Find a linear function that models the value *V* of the car after *t* years.
2. Find and interpret $V(4).$

**Solution.** a. $V(t)=-1500t+26,000$ b. In 4 years, the value of the car is `$`20,000.

**50.** **[T]** A condominium in an upscale part of the city was purchased for `$`432,000. In 35 years it is worth `$`60,500. Find the rate of depreciation.

**51.** **[T]** The total cost *C* to produce a certain item is modeled by the function $C(x)=10.50x+28,500,$ where *x* is the number of items produced. Determine the cost to produce 175 items.

**Solution.** `$`30,337.50

**52.** **[T]** A professor asks her class to report the amount of time *t* they spent writing two assignments. Most students report that it takes them about 45 minutes to type a four-page assignment and about 1.5 hours to type a nine-page assignment.

1. Find the linear function $y=N(t)$ that models this situation, where $N$ is the number of pages typed and *t* is the time in minutes.
2. Use part a. to determine how many pages can be typed in 2 hours.
3. Use part a. to determine how long it takes to type a 20-page assignment.

**53.** **[T]** The output (as a percent of total capacity) of nuclear power plants in the United States can be modeled by the function $P(t)=1.8576t+68.052,$ where *t* is time in years and $t=0$ corresponds to the beginning of 2000. Use the model to predict the approximate percentage output at the beginning of 2015.

**Solution.** 96% of the total capacity

**54.** **[T]** The admissions office at a public university estimates that 65% of the students offered admission to the class of 2019 will actually enroll.

1. Find the linear function $y=N(x),$ where $N$ is the number of students that actually enroll and $x$ is the number of all students offered admission to the class of 2019.
2. If the university wants the 2019 freshman class size to be 1350, determine how many students should be offered admission.

### Key Terms

- **algebraic function** — a function involving any combination of only the basic operations of addition, subtraction, multiplication, division, powers, and roots applied to an input variable $x$
- **cubic function** — a polynomial of degree 3; that is, a function of the form $f(x)=a{x}^{3}+b{x}^{2}+cx+d,$ where $a\ne 0$
- **degree** — for a polynomial function, the value of the largest exponent of any term
- **linear function** — a function that can be written in the form $f(x)=mx+b$
- **logarithmic function** — a function of the form $f(x)={\log }_{b}(x)$ for some base $b>0,b\ne 1$ such that $y={\log }_{b}(x)$ if and only if ${b}^{y}=x$
- **mathematical model** — A method of simulating real-life situations with mathematical equations
- **piecewise-defined function** — a function that is defined differently on different parts of its domain
- **point-slope equation** — equation of a linear function indicating its slope and a point on the graph of the function
- **polynomial function** — a function of the form $f(x)={a}_{n}{x}^{n}+{a}_{n-1}{x}^{n-1}+\dots +{a}_{1}x+{a}_{0}$
- **power function** — a function of the form $f(x)={x}^{n}$ for any positive integer $n\ge 1$
- **quadratic function** — a polynomial of degree 2; that is, a function of the form $f(x)=a{x}^{2}+bx+c$ where $a\ne 0$
- **rational function** — a function of the form $f(x)=\frac{p(x)}{q(x)},$ where $p(x)$ and $q(x)$ are polynomials
- **root function** — a function of the form $f(x)={x}^{1\text{/}n}$ for any integer $n\ge 2$
- **slope** — the change in *y* for each unit change in *x*
- **slope-intercept form** — equation of a linear function indicating its slope and *y*-intercept
- **transcendental function** — a function that cannot be expressed by a combination of basic arithmetic operations
- **transformation of a function** — a shift, scaling, or reflection of a function


## 1.3. Trigonometric Functions


**Learning Objectives.**

- Convert angle measures between degrees and radians.
- Recognize the triangular and circular definitions of the basic trigonometric functions.
- Write the basic trigonometric identities.
- Identify the graphs and periods of the trigonometric functions.
- Describe the shift of a sine or cosine graph from the equation of the function.

Trigonometric functions are used to model many phenomena, including sound waves, vibrations of strings, alternating electrical current, and the motion of pendulums. In fact, almost any repetitive, or cyclical, motion can be modeled by some combination of trigonometric functions. In this section, we define the six basic trigonometric functions and look at some of the main identities involving these functions.

### Radian Measure

To use trigonometric functions, we first must understand how to measure the angles. Although we can use both radians and degrees, *radians* are a more natural measurement because they are related directly to the unit circle, a circle with radius 1. The radian measure of an angle is defined as follows. Given an angle $theta,$ let $s$ be the length of the corresponding arc on the unit circle (Figure 1.29). We say the angle corresponding to the arc of length 1 has radian measure 1.

![The radian measure of an angle $theta$ is the arc length $s$ of the associated arc on the unit circle.](images/CNX_Calc_Figure_01_03_001.jpg)

Since an angle of $360^\circ$ corresponds to the circumference of a circle, or an arc of length $2pi,$ we conclude that an angle with a degree measure of $360^\circ$ has a radian measure of $2pi.$ Similarly, we see that $180^\circ$ is equivalent to $pi$ radians. Section 1.3 shows the relationship between common degree and radian values.

|  |  |  |  |
|---|---|---|---|
|  |  |  | $2pi\text{/}3$ |
|  | $pi\text{/}6$ |  | $3pi\text{/}4$ |
|  | $pi\text{/}4$ |  | $5pi\text{/}6$ |
|  | $pi\text{/}3$ |  | $pi$ |
|  | $pi\text{/}2$ |  |  |

**Example 1.22.** *Converting between Radians and Degrees.* 1. Express $225^\circ$ using radians.
2. Express $5pi\text{/}3$ rad using degrees.

**Solution.** Use the fact that $180^\circ$ is equivalent to $pi$ radians as a conversion factor: $1=\frac{pi\;\text{rad}}{180^\circ }=\frac{180^\circ }{pi\;\text{rad}}.$

1. $225^\circ =225^\circ \cdot  \frac{pi}{180^\circ }=\frac{5pi}{4}$ rad
2. $\frac{5pi}{3}$ rad = $\frac{5pi}{3}\cdot  \frac{180^\circ }{pi}=300^\circ$

**Checkpoint 1.17.** Express $210^\circ$ using radians. Express $11pi\text{/}6$ rad using degrees.

**Solution.** $7pi\text{/}6;$ 330°

**Hint.** $pi$ radians is equal to $180^\circ \text{.}$

### The Six Basic Trigonometric Functions

Trigonometric functions allow us to use angle measures, in radians or degrees, to find the coordinates of a point on any circle—not only on a unit circle—or to find an angle given a point on a circle. They also define the relationship among the sides and angles of a triangle.

To define the trigonometric functions, first consider the unit circle centered at the origin and a point $P=(x,y)$ on the unit circle. Let $theta$ be an angle with an initial side that lies along the positive $x$-axis and with a terminal side that is the line segment $OP.$ An angle in this position is said to be in *standard position* (Figure 1.30). We can then define the values of the six trigonometric functions for $theta$ in terms of the coordinates $x$ and $y.$

![The angle $theta$ is in standard position. The values of the trigonometric functions for $theta$ are defined in terms of the coordinates $x$ and $y.$](images/CNX_Calc_Figure_01_03_002.jpg)

> **Definition.** Let $P=(x,y)$ be a point on the unit circle centered at the origin $O.$ Let $theta$ be an angle with an initial side along the positive $x$-axis and a terminal side given by the line segment $OP.$ The *trigonometric functions* are then defined as
> $$\begin{matrix}\sin  \;theta=y &  &  & \csc  \;theta=\frac{1}{y}\\\cos  \;theta=x &  &  & \sec  \;theta=\frac{1}{x}\\\tan  \;theta=\frac{y}{x} &  &  & \cot  \;theta=\frac{x}{y}\end{matrix}$$
> If $x=0,\sec  \;theta$ and $\tan  \;theta$ are undefined. If $y=0,$ then $\cot  \;theta$ and $\csc  \;theta$ are undefined.

We can see that for a point $P=(x,y)$ on a circle of radius $r$ with a corresponding angle $theta,$ the coordinates $x$ and $y$ satisfy

$$\begin{matrix}\\\\\cos  \;theta=\frac{x}{r}\\x=r\;\cos  \;theta\end{matrix}$$

$$\begin{matrix}\sin  \;theta=\frac{y}{r}\\y=r\;\sin  \;theta.\end{matrix}$$

The values of the other trigonometric functions can be expressed in terms of $x,y,$ and $r$ (Figure 1.31).

![For a point $P=(x,y)$ on a circle of radius $r,$ the coordinates $x$ and $y$ satisfy $x=r\;\cos  \;theta$ and $y=r\;\sin  \;theta.$](images/CNX_Calc_Figure_01_03_003.jpg)

Section 1.3 shows the values of sine and cosine at the major angles in the first quadrant. From this table, we can determine the values of sine and cosine at the corresponding angles in the other quadrants. The values of the other trigonometric functions are calculated easily from the values of $\sin  \;theta$ and $\cos  \;theta.$

| $theta$ | $\mathbf{sin}\;theta$ | $\mathbf{cos}\;theta$ |
|---|---|---|
| $0$ | $0$ | $1$ |
| $\frac{pi}{6}$ | $\frac{1}{2}$ | $\frac{\sqrt{3}}{2}$ |
| $\frac{pi}{4}$ | $\frac{\sqrt{2}}{2}$ | $\frac{\sqrt{2}}{2}$ |
| $\frac{pi}{3}$ | $\frac{\sqrt{3}}{2}$ | $\frac{1}{2}$ |
| $\frac{pi}{2}$ | $1$ | $0$ |

**Example 1.23.** *Evaluating Trigonometric Functions.* Evaluate each of the following expressions.

1. $\sin  (\frac{2pi}{3})$
2. $\cos  (-\frac{5pi}{6})$
3. $\tan  (\frac{15pi}{4})$

**Solution.** 1. On the unit circle, the angle $theta=\frac{2pi}{3}$ corresponds to the point $(-\frac{1}{2},\frac{\sqrt{3}}{2}).$ Therefore, $\sin  (\frac{2pi}{3})=y=\frac{\sqrt{3}}{2}.$
  images/CNX_Calc_Figure_01_03_004.jpg
2. An angle $theta=-\frac{5pi}{6}$ corresponds to a revolution in the negative direction, as shown. Therefore, $\cos  (-\frac{5pi}{6})=x=-\frac{\sqrt{3}}{2}.$
  images/CNX_Calc_Figure_01_03_005.jpg
3. An angle $theta=\frac{15pi}{4}=2pi+\frac{7pi}{4}.$ Therefore, this angle corresponds to more than one revolution, as shown. Knowing the fact that an angle of $\frac{7pi}{4}$ corresponds to the point $(\frac{\sqrt{2}}{2},-\frac{\sqrt{2}}{2}),$ we can conclude that $\tan  (\frac{15pi}{4})=\frac{y}{x}=-1.$
  images/CNX_Calc_Figure_01_03_006.jpg

**Checkpoint 1.18.** Evaluate $\cos  (3pi\text{/}4)$ and $\sin  (-pi\text{/}6).$

**Solution.** $\cos  (3pi\text{/}4)=-\sqrt{2}\text{/}2;\;\sin  (-pi\text{/}6)=-1\text{/}2$

**Hint.** Look at angles on the unit circle.

As mentioned earlier, the ratios of the side lengths of a right triangle can be expressed in terms of the trigonometric functions evaluated at either of the acute angles of the triangle. Let $theta$ be one of the acute angles. Let $A$ be the length of the adjacent leg, $O$ be the length of the opposite leg, and $H$ be the length of the hypotenuse. By inscribing the triangle into a circle of radius $H,$ as shown in Figure 1.32, we see that $A,H,$ and $O$ satisfy the following relationships with $theta\text{:}$

$$\begin{matrix}\sin  \;theta=\frac{O}{H} &  &  & \csc  \;theta=\frac{H}{O}\\\cos  \;theta=\frac{A}{H} &  &  & \sec  \;theta=\frac{H}{A}\\\tan  \;theta=\frac{O}{A} &  &  & \cot  \;theta=\frac{A}{O}\end{matrix}$$

![By inscribing a right triangle in a circle, we can express the ratios of the side lengths in terms of the trigonometric functions evaluated at $theta.$](images/CNX_Calc_Figure_01_03_007.jpg)

**Example 1.24.** *Constructing a Wooden Ramp.* A wooden ramp is to be built with one end on the ground and the other end at the top of a short staircase. If the top of the staircase is $4$ ft from the ground and the angle between the ground and the ramp is to be $10^\circ ,$ how long does the ramp need to be?

**Solution.** Let $x$ denote the length of the ramp. In the following image, we see that $x$ needs to satisfy the equation $\sin  (10^\circ )=4\text{/}x.$ Solving this equation for $x,$ we see that $x=4\text{/}\sin  (10^\circ )\approx 23.035$ ft.

![An image of a ramp and a staircase. The ramp starts at a point and increases diagonally upwards and to the right at an angle of 10 degrees for x feet. At the end of the ramp, which is 4 feet off the ground, a staircase descends downwards and to the right.](images/CNX_Calc_Figure_01_03_008.jpg)

**Checkpoint 1.19.** A house painter wants to lean a $20$-ft ladder against a house. If the angle between the base of the ladder and the ground is to be $60^\circ ,$ how far from the house should she place the base of the ladder?

**Solution.** $10$ ft

**Hint.** Draw a right triangle with hypotenuse $20\text{.}$

### Trigonometric Identities

A *trigonometric identity* is an equation involving trigonometric functions that is true for all angles $theta$ for which the functions are defined. We can use the identities to help us solve or simplify equations. The main trigonometric identities are listed next.

> **Rule: Trigonometric Identities.** **Reciprocal identities**
> $$\begin{matrix}\cot  \;theta=\frac{1}{\tan  \;theta} &  &  & \\\csc  \;theta=\frac{1}{\sin  \;theta} &  &  & \sec  \;theta=\frac{1}{\cos  \;theta}\end{matrix}$$
> **Ratio identities**
> $$\begin{matrix}\tan  \;theta=\frac{\sin  \;theta}{\cos  \;theta} &  &  & \cot  \;theta=\frac{\cos  \;theta}{\sin  \;theta}\end{matrix}$$
> **Pythagorean identities**
> $${\sin  }^{2}theta+{\cos  }^{2}theta=1\;1+{\tan  }^{2}theta={\sec  }^{2}theta\;1+{\cot  }^{2}theta={\csc  }^{2}theta$$
> **Addition and subtraction formulas**
> $$\sin  (alpha\pm beta)=\sin  \;alpha\;\cos  \;beta\pm \cos  \;alpha\;\sin  \;beta$$
> $$\cos  (alpha\pm beta)=\cos  \;alpha\;\cos  \;beta\mp \sin  \;alpha\;\sin  \;beta$$
> **Double-angle formulas**
> $$\sin  (2theta)=2\;\sin  \;theta\;\cos  \;theta$$
> $$\cos  (2theta)=2{\cos  }^{2}theta-1=1-2{\sin  }^{2}theta={\cos  }^{2}theta-{\sin  }^{2}theta$$

**Example 1.25.** *Solving Trigonometric Equations.* For each of the following equations, use a trigonometric identity to find all solutions.

1. $1+\cos  (2theta)=\cos  \;theta$
2. $\sin  (2theta)=\tan  \;theta$

**Solution.** 1. Using the double-angle formula for $\cos  (2theta),$ we see that $theta$ is a solution of
  $$1+\cos  (2theta)=\cos  \;theta$$
  if and only if
  $$1+2{\cos  }^{2}theta-1=\cos  \;theta,$$
  which is true if and only if
  $$2{\cos  }^{2}theta-\cos  \;theta=0.$$
  To solve this equation, it is important to note that we need to factor the left-hand side and not divide both sides of the equation by $\cos  \;theta.$ The problem with dividing by $\cos  \;theta$ is that it is possible that $\cos  \;theta$ is zero. In fact, if we did divide both sides of the equation by $\cos  \;theta,$ we would miss some of the solutions of the original equation. Factoring the left-hand side of the equation, we see that $theta$ is a solution of this equation if and only if
  $$\cos  \;theta(2\;\cos  \;theta-1)=0.$$
  Since $\cos  \;theta=0$ when
  $$theta=\frac{pi}{2},\frac{pi}{2}\pm pi,\frac{pi}{2}\pm 2pi\text{,}\dots \text{,}$$
  and $\cos  \;theta=1\text{/}2$ when
  $$theta=\frac{pi}{3},\frac{pi}{3}\pm 2pi\text{,}\dots \;\text{or}\;theta=-\frac{pi}{3},-\frac{pi}{3}\pm 2pi\text{,}\dots \text{,}$$
  we conclude that the set of solutions to this equation is
  $$theta=\frac{pi}{2}+npi,theta=\frac{pi}{3}+2npi,\text{and}\;theta=-\frac{pi}{3}+2npi,n=0,\pm 1,\pm 2,\dots .$$
2. Using the double-angle formula for $\sin  (2theta)$ and the ratio identity for $\tan  (theta),$ the equation can be written as
  $$2\;\sin  \;theta\;\cos  \;theta=\frac{\sin  \;theta}{\cos  \;theta}.$$
  To solve this equation, we multiply both sides by $\cos  \;theta$ to eliminate the denominator, and say that if $theta$ satisfies this equation, then $theta$ satisfies the equation
  $$2\;\sin  \;theta{\cos  }^{2}theta-\sin  \;theta=0.$$
  However, we need to be a little careful here. Even if $theta$ satisfies this new equation, it may not satisfy the original equation because, to satisfy the original equation, we would need to be able to divide both sides of the equation by $\cos  \;theta.$ However, if $\cos  \;theta=0,$ we cannot divide both sides of the equation by $\cos  \;theta.$ Therefore, it is possible that we may arrive at extraneous solutions. So, at the end, it is important to check for extraneous solutions. Returning to the equation, it is important that we factor $\sin  \;theta$ out of both terms on the left-hand side instead of dividing both sides of the equation by $\sin  \;theta.$ Factoring the left-hand side of the equation, we can rewrite this equation as
  $$\sin  \;theta(2{\cos  }^{2}theta-1)=0.$$
  Therefore, the solutions are given by the angles $theta$ such that $\sin  \;theta=0$ or ${\cos  }^{2}theta=1\text{/}2.$ The solutions of the first equation are $theta=0,\pm pi,\pm 2pi\text{,}\dots \text{.}$ The solutions of the second equation are $theta=pi\text{/}4,(pi\text{/}4)\pm (pi\text{/}2),(pi\text{/}4)\pm pi\text{,}\dots \text{.}$ After checking for extraneous solutions, the set of solutions to the equation is
  $$theta=npi\;\text{and}\;theta=\frac{pi}{4}+\frac{npi}{2},n=0,\pm 1,\pm 2,\dots .$$

**Checkpoint 1.20.** Find all solutions to the equation $\cos  (2theta)=\sin  \;theta.$

**Solution.** $theta=\frac{3pi}{2}+2npi,\frac{pi}{6}+2npi,\frac{5pi}{6}+2npi$ for $n=0,\pm 1,\pm 2\text{,}\dots$

**Hint.** Use the double-angle formula for cosine.

**Example 1.26.** *Proving a Trigonometric Identity.* Prove the trigonometric identity $1+{\tan  }^{2}theta={\sec  }^{2}theta.$

**Solution.** We start with the identity

$${\sin  }^{2}theta+{\cos  }^{2}theta=1.$$

Dividing both sides of this equation by ${\cos  }^{2}theta,$ we obtain

$$\frac{{\sin  }^{2}theta}{{\cos  }^{2}theta}+1=\frac{1}{{\cos  }^{2}theta}.$$

Since $\sin  \;theta\text{/}\cos  \;theta=\tan  \;theta$ and $1\text{/}\cos  \;theta=\sec  \;theta,$ we conclude that

$${\tan  }^{2}theta+1={\sec  }^{2}theta.$$

**Checkpoint 1.21.** Prove the trigonometric identity $1+{\cot  }^{2}theta={\csc  }^{2}theta.$

**Solution.** $\begin{matrix}1+theta & = & 1+\frac{theta}{theta}\\ & = & \frac{theta}{theta}+\frac{theta}{theta}\\ & = & \frac{theta+theta}{theta}\\ & = & \frac{1}{theta}\\ & = & theta\end{matrix}$

**Hint.** Divide both sides of the identity ${\sin  }^{2}theta+{\cos  }^{2}theta=1$ by ${\sin  }^{2}theta.$

### Graphs and Periods of the Trigonometric Functions

We have seen that as we travel around the unit circle, the values of the trigonometric functions repeat. We can see this pattern in the graphs of the functions. Let $P=(x,y)$ be a point on the unit circle and let $theta$ be the corresponding angle $.$ Since the angle $theta$ and $theta+2pi$ correspond to the same point $P,$ the values of the trigonometric functions at $theta$ and at $theta+2pi$ are the same. Consequently, the trigonometric functions are *periodic functions.* The period of a function $f$ is defined to be the smallest positive value $p$ such that $f(x+p)=f(x)$ for all values $x$ in the domain of $f.$ The sine, cosine, secant, and cosecant functions have a period of $2pi.$ Since the tangent and cotangent functions repeat on an interval of length $pi,$ their period is $pi$ (Figure 1.33).

![The six trigonometric functions are periodic.](images/CNX_Calc_Figure_01_03_013.jpg)

Just as with algebraic functions, we can apply transformations to trigonometric functions. In particular, consider the following function:

$$f(x)=A\;\cos  (B(x-alpha))+C.$$

In Figure 1.34, the constant $alpha$ causes a horizontal or phase shift. The factor $B$ changes the period. This transformed sine function will have a period $2pi\text{/}|B|.$ The factor $A$ results in a vertical stretch by a factor of $|A|.$ We say $|A|$ is the “amplitude of $f.$” The constant $C$ causes a vertical shift.

![A graph of a general cosine function.](images/CNX_Calc_Figure_01_03_010.jpg)

Notice in Figure 1.33 that the graph of $y=\cos  \;x$ is the graph of $y=\sin  \;x$ shifted to the left $pi\text{/}2$ units. Therefore, we can write $\cos  \;x=\sin  (x+pi\text{/}2).$ Similarly, we can view the graph of $y=\sin  \;x$ as the graph of $y=\cos  \;x$ shifted right $pi\text{/}2$ units, and state that $\sin  \;x=\cos  (x-pi\text{/}2).$

A shifted sine curve arises naturally when graphing the number of hours of daylight in a given location as a function of the day of the year. For example, suppose a city reports that June 21 is the longest day of the year with $15.7$ hours and December 21 is the shortest day of the year with $8.3$ hours. It can be shown that the function

$$h(t)=3.7\;\sin  (\frac{2pi}{365}(t-80.5))+12$$

is a model for the number of hours of daylight $h$ as a function of day of the year $t$ (Figure 1.35).

![The hours of daylight as a function of day of the year can be modeled by a shifted sine curve.](images/CNX_Calc_Figure_01_03_011.jpg)

**Example 1.27.** *Sketching the Graph of a Transformed Sine Curve.* Sketch a graph of $f(x)=3\;\sin  (2(x-\frac{pi}{4}))+1.$

**Solution.** This graph is a horizontal compression by a factor of 2, a phase shift to the right by π/4 units, followed by a vertical stretch by a factor of 3, and then a vertical shift by 1 unit. The period of $f$ is $pi.$

![An image of a graph. The x axis runs from -((3 pi)/2) to 2 pi and the y axis runs from -3 to 5. The graph is of the function “f(x) = 3sin(2(x-(pi/4))) + 1”, which is a curved wave function. The function starts decreasing from the point (-((3 pi)/2), 4) until it hits the point (-pi, -2). At this point, the function begins increasing until it hits the point (-(pi/2), 4). After this point, the function begins decreasing until it hits the point (0, -2). After this point, the function increases until it hits the point ((pi/2), 4). After this point, the function decreases until it hits the point (pi, -2). After this point, the function increases until it hits the point (((3 pi)/2), 4). After this point, the function decreases again.](images/CNX_Calc_Figure_01_03_012.jpg)

**Checkpoint 1.22.** Describe the relationship between the graph of $f(x)=3\;\sin  (4x)-5$ and the graph of $y=\sin  (x).$

**Solution.** To graph $f(x)=3\;\sin  (4x)-5,$ the graph of $y=\sin  (x)$ needs to be compressed horizontally by a factor of 4, then stretched vertically by a factor of 3, then shifted down 5 units. The function $f$ will have a period of $pi\text{/}2$ and an amplitude of 3.

**Hint.** The graph of $f$ can be sketched using the graph of $y=\sin  (x)$ and a sequence of three transformations.

### Key Concepts

- Radian measure is defined such that the angle associated with the arc of length 1 on the unit circle has radian measure 1. An angle with a degree measure of $180^\circ$ has a radian measure of $pi$ rad.
- For acute angles $theta,$ the values of the trigonometric functions are defined as ratios of two sides of a right triangle in which one of the acute angles is $theta.$
- For a general angle $theta,$ let $(x,y)$ be a point on a circle of radius $r$ corresponding to this angle $theta.$ The trigonometric functions can be written as ratios involving $x,y,$ and $r.$
- The trigonometric functions are periodic. The sine, cosine, secant, and cosecant functions have period $2pi.$ The tangent and cotangent functions have period $pi.$

### Key Equations

|  |  |
|---|---|
| **Generalized sine function** | $f(x)=A\;\sin  (B(x-alpha))+C$ |

### Exercises

For the following exercises, convert each angle in degrees to radians. Write the answer as a multiple of $pi.$

**1.** $240^\circ$

**Solution.** $\frac{4pi}{3}\;\text{rad}$

**2.** $15^\circ$

**3.** $-60^\circ$

**Solution.** $\frac{-pi}{3}$

**4.** $-225^\circ$

**5.** $330^\circ$

**Solution.** $\frac{11pi}{6}\;\text{rad}$

For the following exercises, convert each angle in radians to degrees.

**6.** $\frac{pi}{2}\;\text{rad}$

**7.** $\frac{7pi}{6}\;\text{rad}$

**Solution.** $210^\circ$

**8.** $\frac{11pi}{2}\;\text{rad}$

**9.** $-3pi\;\text{rad}$

**Solution.** $-540^\circ$

**10.** $\frac{5pi}{12}\;\text{rad}$

Evaluate the following functional values.

**11.** $\cos  (\frac{4pi}{3})$

**Solution.** $-0.5$

**12.** $\tan  (\frac{19pi}{4})$

**13.** $\sin  (-\frac{3pi}{4})$

**Solution.** $-\frac{\sqrt{2}}{2}$

**14.** $\sec  (\frac{pi}{6})$

**15.** $\sin  (\frac{pi}{12})$

**Solution.** $\frac{\sqrt{3}-1}{2\sqrt{2}}$

**16.** $\cos  (\frac{5pi}{12})$

For the following exercises, consider triangle *ABC*, a right triangle with a right angle at *C.* a. Find the missing side of the triangle. b. Find the six trigonometric function values for the angle at *A*. Where necessary, simplify to a fraction or round to three decimal places.

![An image of a triangle. The three corners of the triangle are labeled “A”, “B”, and “C”. Between the corner A and corner C is the side b. Between corner C and corner B is the side a. Between corner B and corner A is the side c. The angle of corner C is marked with a right triangle symbol. The angle of corner A is marked with an angle symbol.](images/CNX_Calc_Figure_01_03_201.jpg)

**17.** $a=4,c=7$

**Solution.** a. $b=5.7$ b. $\sin  \;A=\frac{4}{7},\cos  \;A=\frac{5.7}{7},\tan  \;A=\frac{4}{5.7},\csc  \;A=\frac{7}{4},\sec  \;A=\frac{7}{5.7},\cot  \;A=\frac{5.7}{4}$

**18.** $a=21,c=29$

**19.** $a=85.3,b=125.5$

**Solution.** a. $c=151.7$ b. $\sin  \;A=0.5623,\cos  \;A=0.8273,\tan  \;A=0.6797,\csc  \;A=1.778,\sec  \;A=1.209,\cot  \;A=1.471$

**20.** $b=40,c=41$

**21.** $a=84,b=13$

**Solution.** a. $c=85$ b. $\sin  \;A=\frac{84}{85},\cos  \;A=\frac{13}{85},\tan  \;A=\frac{84}{13},\csc  \;A=\frac{85}{84},\sec  \;A=\frac{85}{13},\cot  \;A=\frac{13}{84}$

**22.** $b=28,c=35$

For the following exercises, $P$ is a point on the unit circle. a. Find the (exact) missing coordinate value of each point and b. find the values of the six trigonometric functions for the angle $theta$ with a terminal side that passes through point $P.$ Rationalize denominators.

**23.** $P(\frac{7}{25},y),y>0$

**Solution.** a. $y=\frac{24}{25}$ b. $\sin  \;theta=\frac{24}{25},\cos  \;theta=\frac{7}{25},\tan  \;theta=\frac{24}{7},\csc  \;theta=\frac{25}{24},\sec  \;theta=\frac{25}{7},\cot  \;theta=\frac{7}{24}$

**24.** $P(\frac{-15}{17},y),y<0$

**25.** $P(x,\frac{\sqrt{7}}{3}),x<0$

**Solution.** a. $x=\frac{-\sqrt{2}}{3}$ b. $\sin  \;theta=\frac{\sqrt{7}}{3},\cos  \;theta=\frac{-\sqrt{2}}{3},\tan  \;theta=\frac{-\sqrt{14}}{2},\csc  \;theta=\frac{3\sqrt{7}}{7},\sec  \;theta=\frac{-3\sqrt{2}}{2},\cot  \;theta=\frac{-\sqrt{14}}{7}$

**26.** $P(x,\frac{-\sqrt{15}}{4}),x>0$

For the following exercises, simplify each expression by writing it in terms of sines and cosines, then simplify. The final answer does not have to be in terms of sine and cosine only.

**27.** ${\tan  }^{2}x+\sin  \;x\;\csc  \;x$

**Solution.** ${\sec  }^{2}x$

**28.** $\sec  \;x\;\sin  \;x\;\cot  \;x$

**29.** $\frac{{\tan  }^{2}x}{{\sec  }^{2}x}$

**Solution.** ${\sin  }^{2}x$

**30.** $\sec  \;x-\cos  \;x$

**31.** ${(1+\tan  \;theta)}^{2}-2\;\tan  \;theta$

**Solution.** ${\sec  }^{2}theta$

**32.** $\sin  \;x(\csc  \;x-\sin  \;x)$

**33.** $\frac{\cos  \;t}{\sin  \;t}+\frac{\sin  \;t}{1+\cos  \;t}$

**Solution.** $\frac{1}{\sin  \;t}(=\csc  \;t)$

**34.** $\frac{1+{\tan  }^{2}alpha}{1+{\cot  }^{2}alpha}$

For the following exercises, verify that each equation is an identity.

**35.** $\frac{\tan  \;theta\;\cot  \;theta}{\csc  \;theta}=\sin  \;theta$

**36.** $\frac{{\sec  }^{2}theta}{\tan  \;theta}=\sec  \;theta\;\csc  \;theta$

**37.** $\frac{\sin  \;t}{\csc  \;t}+\frac{\cos  \;t}{\sec  \;t}=1$

**38.** $\frac{\sin  \;x}{\cos  \;x+1}+\frac{\cos  \;x-1}{\sin  \;x}=0$

**39.** $\cot  \;gamma+\tan  \;gamma=\sec  \;gamma\;\csc  \;gamma$

**40.** ${\sin  }^{2}beta+{\tan  }^{2}beta+{\cos  }^{2}beta={\sec  }^{2}beta$

**41.** $\frac{1}{1-\sin  \;alpha}+\frac{1}{1+\sin  \;alpha}=2{\sec  }^{2}alpha$

**42.** $\frac{\tan  \;theta-\cot  \;theta}{\sin  \;theta\;\cos  \;theta}={\sec  }^{2}theta-{\csc  }^{2}theta$

For the following exercises, solve the trigonometric equations on the interval $0\le theta<2pi.$

**43.** $2\;\sin  \;theta-1=0$

**Solution.** $\{\frac{pi}{6},\frac{5pi}{6}\}$

**44.** $1+\cos  \;theta=\frac{1}{2}$

**45.** $2{\tan  }^{2}theta=2$

**Solution.** $\{\frac{pi}{4},\frac{3pi}{4},\frac{5pi}{4},\frac{7pi}{4}\}$

**46.** $4{\sin  }^{2}theta-2=0$

**47.** $\sqrt{3}\cot  \;theta+1=0$

**Solution.** $\{\frac{2pi}{3},\frac{5pi}{3}\}$

**48.** $3\;\sec  \;theta-2\sqrt{3}=0$

**49.** $2\;\cos  \;theta\;\sin  \;theta=\sin  \;theta$

**Solution.** $\{0,pi,\frac{pi}{3},\frac{5pi}{3}\}$

**50.** ${\csc  }^{2}theta+2\;\csc  \;theta+1=0$

For the following exercises, each graph is of the form $y=A\;\sin  \;Bx$ or $y=A\;\cos  \;Bx,$ where $B>0.$ Write the equation of the graph.

**51.** ![An image of a graph. The x axis runs from -4 to 4 and the y axis runs from -5 to 5. The graph is of a curved wave function that starts at the point (-4, 0) and decreases until the point (-2, 4). After this point the function begins increasing until it hits the point (2, 4). After this point the function begins decreasing again. The x intercepts of the function on this graph are at (-4, 0), (0, 0), and (4, 0). The y intercept is at the origin.](images/CNX_Calc_Figure_01_03_202.jpg)

**Solution.** $y=4\;\sin  (\frac{pi}{4}x)$

**52.** ![An image of a graph. The x axis runs from -4 to 4 and the y axis runs from -5 to 5. The graph is of a curved wave function that starts at the point (-4, -2) and increases until the point (-3, 2). After this point the function decreases until it hits the point (-2, -2). After this point the function increases until it hits the point (-1, 2). After this point the function decreases until it hits the point (0, -2). After this point the function increases until it hits the point (1, 2). After this point the function decreases until it hits the point (2, -2). After this point the function increases until it hits the point (3, 2). After this point the function begins decreasing again. The x intercepts of the function on this graph are at (-3.5, 0), (-2.5, 0), (-1.5, 0), (-0.5, 0), (0.5, 0), (1.5, 0), (2.5, 0), and (3.5, 0). The y intercept is at the (0, -2).](images/CNX_Calc_Figure_01_03_203.jpg)

**53.** ![An image of a graph. The x axis runs from -4 to 4 and the y axis runs from -5 to 5. The graph is of a curved wave function. There are many periods and only a few will be explained. The function begins decreasing at the point (-1, 1) and decreases until the point (-0.5, -1). After this point the function increases until it hits the point (0, 1). After this point the function decreases until it hits the point (0.5, -1). After this point the function increases until it hits the point (1, 1). After this point the function decreases again. The x intercepts of the function on this graph are at (-0.75, 0), (-0.25, 0), (0.25, 0), and (0.75, 0). The y intercept is at (0, 1).](images/CNX_Calc_Figure_01_03_204.jpg)

**Solution.** $y=\cos  (2pix)$

**54.** ![An image of a graph. The x axis runs from -4 to 4 and the y axis runs from -5 to 5. The graph is of a curved wave function. There are many periods and only a few will be explained. The function begins decreasing at the point (-1.25, 0.75) and decreases until the point (-0.75, -0.75). After this point the function increases until it hits the point (0.25, 0.75). After this point the function decreases until it hits the point (0.25, -0.75). After this point the function increases until it hits the point (0.75, 0.75). After this point the function decreases again. The x intercepts of the function on this graph are at (-1, 0), (-0.5, 0), (0, 0), and (0.5, 0). The y intercept is at the origin.](images/CNX_Calc_Figure_01_03_205.jpg)

For the following exercises, find a. the amplitude, b. the period, and c. the phase shift with direction for each function.

**55.** $y=\sin  (x-\frac{pi}{4})$

**Solution.** a. 1 b. $2pi$ c. $\frac{pi}{4}$ units to the right

**56.** $y=3\;\cos  (2x+3)$

**57.** $y=\frac{-1}{2}\sin  (\frac{1}{4}x)$

**Solution.** a. $\frac{1}{2}$ b. $8pi$ c. No phase shift

**58.** $y=2\;\cos  (x-\frac{pi}{3})$

**59.** $y=-3\;\sin  (pix+2)$

**Solution.** a. 3 b. $2$ c. $\frac{2}{pi}$ units to the left

**60.** $y=4\;\cos  (2x-\frac{pi}{2})$

**61.** **[T]** The diameter of a wheel rolling on the ground is 40 in. If the wheel rotates through an angle of $120^\circ ,$ how many inches does it move? Approximate to the nearest whole inch.

**Solution.** Approximately 42 in.

**62.** **[T]** Find the length of the arc intercepted by central angle $theta$ in a circle of radius *r*. Round to the nearest hundredth.

a. $r=12.8$ cm, $theta=\frac{5pi}{6}$ rad b. $r=4.378$ cm, $theta=\frac{7pi}{6}$ rad c. $r=0.964$ cm, $theta=50^\circ$ d. $r=8.55$ cm, $theta=325^\circ$

**63.** **[T]** As a point *P* moves around a circle, the measure of the angle changes. The measure of how fast the angle is changing is called *angular speed*, $omega,$ and is given by $omega=theta\text{/}t,$ where $theta$ is in radians and *t* is time. Find the angular speed for the given data. Round to the nearest thousandth.

a. $theta=\frac{7pi}{4}\text{rad},t=10$ sec b. $theta=\frac{3pi}{5}\text{rad},t=8$ sec c. $theta=\frac{2pi}{9}\text{rad},t=1$ min d. $theta=23.76\;\text{rad,}t=14$ min

**Solution.** a. 0.550 rad/sec b. 0.236 rad/sec c. 0.698 rad/min d. 1.697 rad/min

**64.** **[T]** A total of 250,000 m² of land is needed to build a nuclear power plant. Suppose it is decided that the area on which the power plant is to be built should be circular.

1. Find the radius of the circular land area.
2. If the land area is to form a $45^\circ$ sector of a circle instead of a whole circle, find the length of the curved side.

**65.** **[T]** The area of an isosceles triangle with equal sides of length *x* is

$\frac{1}{2}{x}^{2}\sin  \;theta,$

where $theta$ is the angle formed by the two sides. Find the area of an isosceles triangle with equal sides of length 8 in. and angle $theta=5pi\text{/}12$ rad.

**Solution.** $\approx 30.9{\;\text{in}}^{2}$

**66.** **[T]** A particle travels in a circular path at a constant angular speed $omega.$ The angular speed is modeled by the function $omega=9|\cos  (pit-pi\text{/}12)|.$ Determine the angular speed at $t=9$ sec.

**67.** **[T]** An alternating current for outlets in a home has voltage given by the function

$V(t)=150\;\cos  \;368t,$

where *V* is the voltage in volts at time *t* in seconds.

1. Find the period of the function and interpret its meaning.
2. Determine the number of periods that occur when 1 sec has passed.

**Solution.** a. π/184; the voltage repeats every π/184 sec b. Approximately 59 periods

**68.** **[T]** The number of hours of daylight in a northeast city is modeled by the function

$$N(t)=12+3\;\sin  [\frac{2pi}{365}(t-79)],$$

where *t* is the number of days after January 1.

1. Find the amplitude and period.
2. Determine the number of hours of daylight on the longest day of the year.
3. Determine the number of hours of daylight on the shortest day of the year.
4. Determine the number of hours of daylight 90 days after January 1.
5. Sketch the graph of the function for one period starting on January 1.

**69.** **[T]** Suppose that $T=50+10\;\sin  [\frac{pi}{12}(t-8)]$ is a mathematical model of the temperature (in degrees Fahrenheit) at *t* hours after midnight on a certain day of the week.

1. Determine the amplitude and period.
2. Find the temperature 7 hours after midnight.
3. At what time does $T=60^\circ ?$
4. Sketch the graph of $T$ over $0\le t\le 24.$

**Solution.** a. Amplitude = $10;\text{period}=\;24$ b.  $47.4\;^\circ F$ c. 14 hours later, or 2 p.m. d.

![An image of a graph. The x axis runs from 0 to 365 and is labeled “t, hours after midnight”. The y axis runs from 0 to 20 and is labeled “T, degrees in Fahrenheit”. The graph is of a curved wave function that starts at the approximate point (0, 41.3) and begins decreasing until the point (2, 40). After this point, the function increases until the point (14, 60). After this point, the function begins decreasing again.](images/CNX_Calc_Figure_01_03_207.jpg)

**70.** **[T]** The function $H(t)=8\;\sin  (\frac{pi}{6}t)$ models the height *H* (in feet) of the tide *t* hours after midnight. Assume that $t=0$ is midnight.

1. Find the amplitude and period.
2. Graph the function over one period.
3. What is the height of the tide at 4:30 a.m.?

### Key Terms

- **periodic function** — a function is periodic if it has a repeating pattern as the values of $x$ move from left to right
- **radians** — for a circular arc of length $s$ on a circle of radius 1, the radian measure of the associated angle $theta$ is $s$
- **trigonometric functions** — functions of an angle defined as ratios of the lengths of the sides of a right triangle
- **trigonometric identity** — an equation involving trigonometric functions that is true for all angles $theta$ for which the functions in the equation are defined


## 1.4. Inverse Functions


**Learning Objectives.**

- Determine the conditions for when a function has an inverse.
- Use the horizontal line test to recognize when a function is one-to-one.
- Find the inverse of a given function.
- Draw the graph of an inverse function.
- Evaluate inverse trigonometric functions.

An inverse function reverses the operation done by a particular function. In other words, whatever a function does, the inverse function undoes it. In this section, we define an inverse function formally and state the necessary conditions for an inverse function to exist. We examine how to find an inverse function and study the relationship between the graph of a function and the graph of its inverse. Then we apply these ideas to define and discuss properties of the inverse trigonometric functions.

### Existence of an Inverse Function

We begin with an example. Given a function $f$ and an output $y=f(x),$ we are often interested in finding what value or values $x$ were mapped to $y$ by $f.$ For example, consider the function $f(x)={x}^{3}+4.$ Since any output $y={x}^{3}+4,$ we can solve this equation for $x$ to find that the input is $x=\sqrt[3]{y-4}.$ This equation defines $x$ as a function of $y.$ Denoting this function as ${f}^{-1},$ and writing $x={f}^{-1}(y)=\sqrt[3]{y-4},$ we see that for any $x$ in the domain of $f,{f}^{-1}(f(x))={f}^{-1}({x}^{3}+4)=x.$ Thus, this new function, ${f}^{-1},$ “undid” what the original function $f$ did. A function with this property is called the inverse function of the original function.

> **Definition.** Given a function $f$ with domain $D$ and range $R,$ its *inverse function* (if it exists) is the function ${f}^{-1}$ with domain $R$ and range $D$ such that ${f}^{-1}(y)=x$ if $f(x)=y.$ In other words, for a function $f$ and its inverse ${f}^{-1},$
> $${f}^{-1}(f(x))=x\;\text{for all}\;x\;\text{in}\;D,\text{and}\;f({f}^{-1}(y))=y\;\text{for all}\;y\;\text{in}\;R.$$

Note that ${f}^{-1}$ is read as “f inverse.” Here, the $-1$ is not used as an exponent and ${f}^{-1}(x)\ne 1\text{/}f(x).$ Figure 1.36 shows the relationship between the domain and range of *f* and the domain and range of ${f}^{-1}.$

![Given a function $f$ and its inverse ${f}^{-1},{f}^{-1}(y)=x$ if and only if $f(x)=y.$ The range of $f$ becomes the domain of ${f}^{-1}$ and the domain of $f$ becomes the range of ${f}^{-1}.$](images/CNX_Calc_Figure_01_04_001.jpg)

Recall that a function has exactly one output for each input. Therefore, to define an inverse function, we need to map each input to exactly one output. For example, let’s try to find the inverse function for $f(x)={x}^{2}.$ Solving the equation $y={x}^{2}$ for $x,$ we arrive at the equation $x=\pm \sqrt{y}.$ This equation does not describe $x$ as a function of $y$ because there are two solutions to this equation for every $y>0.$ The problem with trying to find an inverse function for $f(x)={x}^{2}$ is that two inputs are sent to the same output for each output $y>0.$ The function $f(x)={x}^{3}+4$ discussed earlier did not have this problem. For that function, each input was sent to a different output. A function that sends each input to a *different* output is called a one-to-one function.

> **Definition.** We say a $f$ is a *one-to-one function* if $f({x}_{1})\ne f({x}_{2})$ when ${x}_{1}\ne {x}_{2}.$

One way to determine whether a function is one-to-one is by looking at its graph. If a function is one-to-one, then no two inputs can be sent to the same output. Therefore, if we draw a horizontal line anywhere in the $xy$-plane, according to the *horizontal line test*, it cannot intersect the graph more than once. We note that the horizontal line test is different from the vertical line test. The vertical line test determines whether a graph is the graph of a function. The horizontal line test determines whether a function is one-to-one (Figure 1.37).

> **Rule: Horizontal Line Test.** A function $f$ is one-to-one if and only if every horizontal line intersects the graph of $f$ no more than once.

![(a) The function $f(x)={x}^{2}$ is not one-to-one because it fails the horizontal line test. (b) The function $f(x)={x}^{3}$ is one-to-one because it passes the horizontal line test.](images/CNX_Calc_Figure_01_04_002.jpg)

**Example 1.28.** *Determining Whether a Function Is One-to-One.* For each of the following functions, use the horizontal line test to determine whether it is one-to-one.

1. images/CNX_Calc_Figure_01_04_003.jpg
2. images/CNX_Calc_Figure_01_04_004.jpg

**Solution.** 1. Since the horizontal line $y=n$ for any integer $n\ge 0$ intersects the graph more than once, this function is not one-to-one.
  images/CNX_Calc_Figure_01_04_005.jpg
2. Since every horizontal line intersects the graph once (at most), this function is one-to-one.
  images/CNX_Calc_Figure_01_04_006.jpg

**Checkpoint 1.23.** Is the function $f$ graphed in the following image one-to-one?

![An image of a graph. The x axis runs from -3 to 4 and the y axis runs from -3 to 5. The graph is of the function “f(x) = (x cubed) - x” which is a curved function. The function increases, decreases, then increases again. The x intercepts are at the points (-1, 0), (0,0), and (1, 0). The y intercept is at the origin.](images/CNX_Calc_Figure_01_04_007.jpg)

**Solution.** No.

**Hint.** Use the horizontal line test.

### Finding a Function’s Inverse

We can now consider one-to-one functions and show how to find their inverses. Recall that a function maps elements in the domain of $f$ to elements in the range of $f.$ The inverse function maps each element from the range of $f$ back to its corresponding element from the domain of $f.$ Therefore, to find the inverse function of a one-to-one function $f,$ given any $y$ in the range of $f,$ we need to determine which $x$ in the domain of $f$ satisfies $f(x)=y.$ Since $f$ is one-to-one, there is exactly one such value $x.$ We can find that value $x$ by solving the equation $f(x)=y$ for $x.$ Doing so, we are able to write $x$ as a function of $y$ where the domain of this function is the range of $f$ and the range of this new function is the domain of $f.$ Consequently, this function is the inverse of $f,$ and we write $x={f}^{-1}(y).$ Since we typically use the variable $x$ to denote the independent variable and $y$ to denote the dependent variable, we often interchange the roles of $x$ and $y,$ and write $y={f}^{-1}(x).$ Representing the inverse function in this way is also helpful later when we graph a function $f$ and its inverse ${f}^{-1}$ on the same axes.

> **Finding an Inverse Function.**
> 1. Solve the equation $y=f(x)$ for $x.$
> 2. Interchange the variables $x$ and $y$ and write $y={f}^{-1}(x).$

**Example 1.29.** *Finding an Inverse Function.* Find the inverse for the function $f(x)=3x-4.$ State the domain and range of the inverse function. Verify that ${f}^{-1}(f(x))=x.$

**Solution.** Follow the steps outlined in the strategy.

Step 1. If $y=3x-4,$ then $3x=y+4$ and $x=\frac{1}{3}y+\frac{4}{3}.$

Step 2. Rewrite as $y=\frac{1}{3}x+\frac{4}{3}$ and let $y={f}^{-1}(x).$

Therefore, ${f}^{-1}(x)=\frac{1}{3}x+\frac{4}{3}.$

Since the domain of $f$ is $(-\infty ,\infty ),$ the range of ${f}^{-1}$ is $(-\infty ,\infty ).$ Since the range of $f$ is $(-\infty ,\infty ),$ the domain of ${f}^{-1}$ is $(-\infty ,\infty ).$

You can verify that ${f}^{-1}(f(x))=x$ by writing

$${f}^{-1}(f(x))={f}^{-1}(3x-4)=\frac{1}{3}(3x-4)+\frac{4}{3}=x-\frac{4}{3}+\frac{4}{3}=x.$$

Note that for ${f}^{-1}(x)$ to be the inverse of $f(x),$ both ${f}^{-1}(f(x))=x$ and $f({f}^{-1}(x))=x$ for all *x* in the domain of the inside function.

**Checkpoint 1.24.** Find the inverse of the function $f(x)=3x\text{/}(x-2).$ State the domain and range of the inverse function.

**Solution.** ${f}^{-1}(x)=\frac{2x}{x-3}.$ The domain of ${f}^{-1}$ is $\{x|x\ne 3\}.$ The range of ${f}^{-1}$ is $\{y|y\ne 2\}.$

**Hint.** Use the Section 1.4 for finding inverse functions.

#### Graphing Inverse Functions

Let’s consider the relationship between the graph of a function $f$ and the graph of its inverse. Consider the graph of $f$ shown in Figure 1.38 and a point $(a,b)$ on the graph. Since $b=f(a),$ then ${f}^{-1}(b)=a.$ Therefore, when we graph ${f}^{-1},$ the point $(b,a)$ is on the graph. As a result, the graph of ${f}^{-1}$ is a reflection of the graph of $f$ about the line $y=x.$

![(a) The graph of this function $f$ shows point $(a,b)$ on the graph of $f.$ (b) Since $(a,b)$ is on the graph of $f,$ the point $(b,a)$ is on the graph of ${f}^{-1}.$ The graph of ${f}^{-1}$ is a reflection of the graph of $f$ about the line $y=x.$](images/CNX_Calc_Figure_01_04_017.jpg)

**Example 1.30.** *Sketching Graphs of Inverse Functions.* For the graph of $f$ in the following image, sketch a graph of ${f}^{-1}$ by sketching the line $y=x$ and using symmetry. Identify the domain and range of ${f}^{-1}.$

![An image of a graph. The x axis runs from -2 to 2 and the y axis runs from 0 to 2. The graph is of the function “f(x) = square root of (x +2)”, an increasing curved function. The function starts at the point (-2, 0). The x intercept is at (-2, 0) and the y intercept is at the approximate point (0, 1.4).](images/CNX_Calc_Figure_01_04_009.jpg)

**Solution.** Reflect the graph about the line $y=x.$ The domain of ${f}^{-1}$ is $[0,\infty ).$ The range of ${f}^{-1}$ is $[-2,\infty ).$ By using the preceding strategy for finding inverse functions, we can verify that the inverse function is ${f}^{-1}(x)={x}^{2}-2,$ as shown in the graph.

![An image of a graph. The x axis runs from -2 to 2 and the y axis runs from -2 to 2. The graph is of two functions. The first function is “f(x) = square root of (x +2)”, an increasing curved function. The function starts at the point (-2, 0). The x intercept is at (-2, 0) and the y intercept is at the approximate point (0, 1.4). The second function is “f inverse (x) = (x squared) -2”, an increasing curved function that starts at the point (0, -2). The x intercept is at the approximate point (1.4, 0) and the y intercept is at the point (0, -2). In addition to the two functions, there is a diagonal dotted line potted with the equation “y =x”, which shows that “f(x)” and “f inverse (x)” are mirror images about the line “y =x”.](images/CNX_Calc_Figure_01_04_010.jpg)

**Checkpoint 1.25.** Sketch the graph of $f(x)=2x+3$ and the graph of its inverse using the symmetry property of inverse functions.

**Solution.**

![An image of a graph. The x axis runs from -3 to 4 and the y axis runs from -3 to 5. The graph is of two functions. The first function is “f(x) = 2x +3”, an increasing straight line function. The function has an x intercept at (-1.5, 0) and a y intercept at (0, 3). The second function is “f inverse (x) = (x - 3)/2”, an increasing straight line function, which increases at a slower rate than the first function. The function has an x intercept at (3, 0) and a y intercept at (0, -1.5). In addition to the two functions, there is a diagonal dotted line potted with the equation “y =x”, which shows that “f(x)” and “f inverse (x)” are mirror images about the line “y =x”.](images/CNX_Calc_Figure_01_04_011.jpg)

**Hint.** The graphs are symmetric about the line $y=x\text{.}$

#### Restricting Domains

As we have seen, $f(x)={x}^{2}$ does not have an inverse function because it is not one-to-one. However, we can choose a subset of the domain of $f$ such that the function is one-to-one. This subset is called a *restricted domain*. By restricting the domain of $f,$ we can define a new function $g$ such that the domain of $g$ is the restricted domain of $f$ and $g(x)=f(x)$ for all $x$ in the domain of $g.$ Then we can define an inverse function for $g$ on that domain. For example, since $f(x)={x}^{2}$ is one-to-one on the interval $[0,\infty ),$ we can define a new function $g$ such that the domain of $g$ is $[0,\infty )$ and $g(x)={x}^{2}$ for all $x$ in its domain. Since $g$ is a one-to-one function, it has an inverse function, given by the formula ${g}^{-1}(x)=\sqrt{x}.$ On the other hand, the function $f(x)={x}^{2}$ is also one-to-one on the domain $(-\infty ,0].$ Therefore, we could also define a new function $h$ such that the domain of $h$ is $(-\infty ,0]$ and $h(x)={x}^{2}$ for all $x$ in the domain of $h.$ Then $h$ is a one-to-one function and must also have an inverse. Its inverse is given by the formula ${h}^{-1}(x)=-\sqrt{x}$ (Figure 1.39).

![(a) For $g(x)={x}^{2}$ restricted to $(0,\infty ),{g}^{-1}(x)=\sqrt{x}.$ (b) For $h(x)={x}^{2}$ restricted to $(-\infty ,0),{h}^{-1}(x)=-\sqrt{x}.$](images/CNX_Calc_Figure_01_04_012.jpg)

**Example 1.31.** *Restricting the Domain.* Consider the function $f(x)={(x+1)}^{2}.$

1. Sketch the graph of $f$ and use the horizontal line test to show that $f$ is not one-to-one.
2. Show that $f$ is one-to-one on the restricted domain $[-1,\infty ).$ Determine the domain and range for the inverse of $f$ on this restricted domain and find a formula for ${f}^{-1}.$

**Solution.** 1. The graph of $f$ is the graph of $y={x}^{2}$ shifted left 1 unit. Since there exists a horizontal line intersecting the graph more than once, $f$ is not one-to-one.
  images/CNX_Calc_Figure_01_04_013.jpg
2. On the interval $[-1,\infty ),\;f$ is one-to-one.
  images/CNX_Calc_Figure_01_04_014.jpg
  The domain and range of ${f}^{-1}$ are given by the range and domain of $f,$ respectively. Therefore, the domain of ${f}^{-1}$ is $[0,\infty )$ and the range of ${f}^{-1}$ is $[-1,\infty ).$ To find a formula for ${f}^{-1},$ solve the equation $y={(x+1)}^{2}$ for $x.$ If $y={(x+1)}^{2},$ then $x=-1\pm \sqrt{y}.$ Since we are restricting the domain to the interval where $x\ge -1,$ we need $\pm \sqrt{y}\ge 0.$ Therefore, $x=-1+\sqrt{y}.$ Interchanging $x$ and $y,$ we write $y=-1+\sqrt{x}$ and conclude that ${f}^{-1}(x)=-1+\sqrt{x}.$

**Checkpoint 1.26.** Consider $f(x)=1\text{/}{x}^{2}$ restricted to the domain $(-\infty ,0).$ Verify that $f$ is one-to-one on this domain. Determine the domain and range of the inverse of $f$ and find a formula for ${f}^{-1}.$

**Solution.** The domain of ${f}^{-1}$ is $(0,\infty ).$ The range of ${f}^{-1}$ is $(-\infty ,0).$ The inverse function is given by the formula ${f}^{-1}(x)=-1\text{/}\sqrt{x}.$

**Hint.** The domain and range of ${f}^{-1}$ is given by the range and domain of $f,$ respectively. To find ${f}^{-1},$ solve $y=1\text{/}{x}^{2}$ for $x\text{.}$

### Inverse Trigonometric Functions

The six basic trigonometric functions are periodic, and therefore they are not one-to-one. However, if we restrict the domain of a trigonometric function to an interval where it is one-to-one, we can define its inverse. Consider the sine function ([Section 1.3](chapter_01.md#13-trigonometric-functions)). The sine function is one-to-one on an infinite number of intervals, but the standard convention is to restrict the domain to the interval $[-\frac{pi}{2},\frac{pi}{2}].$ By doing so, we define the inverse sine function on the domain $[-1,1]$ such that for any $x$ in the interval $[-1,1],$ the inverse sine function tells us which angle $theta$ in the interval $[-\frac{pi}{2},\frac{pi}{2}]$ satisfies $\sin  \;theta=x.$ Similarly, we can restrict the domains of the other trigonometric functions to define *inverse trigonometric functions*, which are functions that tell us which angle in a certain interval has a specified trigonometric value.

> **Definition.** The inverse sine function, denoted ${\sin  }^{-1}$ or arcsin, and the inverse cosine function, denoted ${\cos  }^{-1}$ or arccos, are defined on the domain $D=\text{\{}x|-1\le x\le 1\}$ as follows:
> $$\begin{matrix}{\sin  }^{-1}(x)=y\;\text{if and only if}\;\sin  (y)=x\;\text{and}\;-\frac{pi}{2}\le y\le \frac{pi}{2};\\{\cos  }^{-1}(x)=y\;\text{if and only if}\;\cos  (y)=x\;\text{and}\;0\le y\le pi.\end{matrix}$$
> The inverse tangent function, denoted ${\tan  }^{-1}$ or arctan, and inverse cotangent function, denoted ${\cot  }^{-1}$ or arccot, are defined on the domain $D=\{x|-\infty <x<\infty \}$ as follows:
> $$\begin{matrix}{\tan  }^{-1}(x)=y\;\text{if and only if}\;\tan  (y)=x\;\text{and}\;-\frac{pi}{2}<y<\frac{pi}{2};\\{\cot  }^{-1}(x)=y\;\text{if and only if}\;\cot  (y)=x\;\text{and}\;0<y<pi.\end{matrix}$$
> The inverse cosecant function, denoted ${\csc  }^{-1}$ or arccsc, and inverse secant function, denoted ${\sec  }^{-1}$ or arcsec, are defined on the domain $D=\{x||x|\ge 1\}$ as follows:
> $$\begin{matrix}{\csc  }^{-1}(x)=y\;\text{if and only if}\;\csc  (y)=x\;\text{and}\;-\frac{pi}{2}\le y\le \frac{pi}{2},y\ne 0;\\{\sec  }^{-1}(x)=y\;\text{if and only if}\;\sec  (y)=x\;\text{and}\;0\le y\le pi,y\ne pi\text{/}2.\end{matrix}$$

To graph the inverse trigonometric functions, we use the graphs of the trigonometric functions restricted to the domains defined earlier and reflect the graphs about the line $y=x$ (Figure 1.40).

![The graph of each of the inverse trigonometric functions is a reflection about the line $y=x$ of the corresponding restricted trigonometric function.](images/CNX_Calc_Figure_01_04_018.jpg)

> Go to the [following site](http://www.openstax.org/l/20_inversefun) for more comparisons of functions and their inverses.

When evaluating an inverse trigonometric function, the output is an angle. For example, to evaluate ${\cos  }^{-1}(\frac{1}{2}),$ we need to find an angle $theta$ such that $\cos  \;theta=\frac{1}{2}.$ Clearly, many angles have this property. However, given the definition of ${\cos  }^{-1},$ we need the angle $theta$ that not only solves this equation, but also lies in the interval $[0,pi].$ We conclude that ${\cos  }^{-1}(\frac{1}{2})=\frac{pi}{3}.$

We now consider a composition of a trigonometric function and its inverse. For example, consider the two expressions $\sin  ({\sin  }^{-1}(\frac{\sqrt{2}}{\;\;2}))$ and ${\sin  }^{-1}(\sin  (pi)).$ For the first one, we simplify as follows:

$$\sin  ({\sin  }^{-1}(\frac{\sqrt{2}}{2}))=\sin  (\frac{pi}{4})=\frac{\sqrt{2}}{2}.$$

For the second one, we have

$${\sin  }^{-1}(\sin  (pi))={\sin  }^{-1}(0)=0.$$

The inverse function is supposed to “undo” the original function, so why isn’t ${\sin  }^{-1}(\sin  (pi))=pi?$ Recalling our definition of inverse functions, a function $f$ and its inverse ${f}^{-1}$ satisfy the conditions $f({f}^{-1}(y))=y$ for all $y$ in the domain of ${f}^{-1}$ and ${f}^{-1}(f(x))=x$ for all $x$ in the domain of $f,$ so what happened here? The issue is that the inverse sine function, ${\sin  }^{-1},$ is the inverse of the *restricted* sine function defined on the domain $[-\frac{pi}{2},\frac{pi}{2}]\text{.}$ Therefore, for $x$ in the interval $[-\frac{pi}{2},\frac{pi}{2}]\text{,}$ it is true that ${\sin  }^{-1}(\sin  \;x)=x.$ However, for values of $x$ outside this interval, the equation does not hold, even though ${\sin  }^{-1}(\sin  \;x)$ is defined for all real numbers $x.$

What about $\sin  ({\sin  }^{-1}y)?$ Does that have a similar issue? The answer is *no*. Since the domain of ${\sin  }^{-1}$ is the interval $[-1,1],$ we conclude that $\sin  ({\sin  }^{-1}y)=y$ if $-1\le y\le 1$ and the expression is not defined for other values of $y.$ To summarize,

$$\sin  ({\sin  }^{-1}y)=y\;\text{if}\;-1\le y\le 1$$

and

$${\sin  }^{-1}(\sin  \;x)=x\;\text{if}\;-\frac{pi}{2}\le x\le \frac{pi}{2}.$$

Similarly, for the cosine function,

$$\cos  ({\cos  }^{-1}y)=y\;\text{if}\;-1\le y\le 1$$

and

$${\cos  }^{-1}(\cos  \;x)=x\;\text{if}\;0\le x\le pi.$$

Similar properties hold for the other trigonometric functions and their inverses.

**Example 1.32.** *Evaluating Expressions Involving Inverse Trigonometric Functions.* Evaluate each of the following expressions.

1. ${\sin  }^{-1}(-\frac{\sqrt{3}}{2})$
2. $\tan  ({\tan  }^{-1}(-\frac{1}{\sqrt{3}}))$
3. ${\cos  }^{-1}(\cos  (\frac{5pi}{4}))$
4. ${\sin  }^{-1}(\cos  (\frac{2pi}{3}))$

**Solution.** 1. Evaluating ${\sin  }^{-1}(-\sqrt{3}\text{/}2)$ is equivalent to finding the angle $theta$ such that $\sin  \;theta=-\sqrt{3}\text{/}2$ and $-pi\text{/}2\le theta\le pi\text{/}2.$ The angle $theta=-pi\text{/}3$ satisfies these two conditions. Therefore, ${\sin  }^{-1}(-\sqrt{3}\text{/}2)=-pi\text{/}3.$
2. First we use the fact that ${\tan  }^{-1}(-1\text{/}\sqrt{3})=-pi\text{/}6.$ Then $\tan  (-pi\text{/}6)=-1\text{/}\sqrt{3}.$ Therefore, $\tan  ({\tan  }^{-1}(-1\text{/}\sqrt{3}))=-1\text{/}\sqrt{3}.$
3. To evaluate ${\cos  }^{-1}(\cos  (5pi\text{/}4)),$ first use the fact that $\cos  (5pi\text{/}4)=-\sqrt{2}\text{/}2.$ Then we need to find the angle $theta$ such that $\cos  (theta)=-\sqrt{2}\text{/}2$ and $0\le theta\le pi.$ Since $3pi\text{/}4$ satisfies both these conditions, we have ${\cos  }^{-1}(\cos  (5pi\text{/}4))={\cos  }^{-1}(-\sqrt{2}\text{/}2)=3pi\text{/}4.$
4. Since $\cos  (2pi\text{/}3)=-1\text{/}2,$ we need to evaluate ${\sin  }^{-1}(-1\text{/}2).$ That is, we need to find the angle $theta$ such that $\sin  (theta)=-1\text{/}2$ and $-pi\text{/}2\le theta\le pi\text{/}2.$ Since $-pi\text{/}6$ satisfies both these conditions, we can conclude that ${\sin  }^{-1}(\cos  (2pi\text{/}3))={\sin  }^{-1}(-1\text{/}2)=-pi\text{/}6.$

> **The Maximum Value of a Function.** In many areas of science, engineering, and mathematics, it is useful to know the maximum value a function can obtain, even if we don’t know its exact value at a given instant. For instance, if we have a function describing the strength of a roof beam, we would want to know the maximum weight the beam can support without breaking. If we have a function that describes the speed of a train, we would want to know its maximum speed before it jumps off the rails. Safe design often depends on knowing maximum values.
> This project describes a simple example of a function with a maximum value that depends on two equation coefficients. We will see that maximum values can depend on several factors other than the independent variable *x*.
> 1. Consider the graph in Figure 1.41 of the function $y=\sin  \;x+\cos  \;x.$ Describe its overall shape. Is it periodic? How do you know?
>   images/CNX_Calc_Figure_01_04_016.jpg
>   Using a graphing calculator or other graphing device, estimate the $x$- and $y$-values of the maximum point for the graph (the first such point where *x* > 0). It may be helpful to express the $x$-value as a multiple of π.
> 2. Now consider other graphs of the form $y=A\;\sin  \;x+B\;\cos  \;x$ for various values of *A* and *B*. Sketch the graph when *A* = 2 and *B* = 1, and find the $x$- and *y*-values for the maximum point. (Remember to express the *x*-value as a multiple of π, if possible.) Has it moved?
> 3. Repeat for *A* = 1, *B* = 2. Is there any relationship to what you found in part (2)?
> 4. Complete the following table, adding a few choices of your own for *A* and *B*:
>   | *A* | *B* | *x* | *y* |  | *A* | *B* | *x* | *y* |
>   |---|---|---|---|---|---|---|---|---|
>   |  |  |  |  |  | $\sqrt{3}$ |  |  |  |
>   |  |  |  |  |  | $\sqrt{3}$ |  |  |  |
>   |  |  |  |  |  |  |  |  |  |
>   |  |  |  |  |  |  |  |  |  |
>   |  |  |  |  |  |  |  |  |  |
>   |  |  |  |  |  |  |  |  |  |
>   |  |  |  |  |  |  |  |  |  |
>   |  |  |  |  |  |  |  |  |  |
> 5. Try to figure out the formula for the *y*-values.
> 6. The formula for the $x$-values is a little harder. The most helpful points from the table are $(1,1),(1,\sqrt{3}),(\sqrt{3},1).$ (*Hint*: Consider inverse trigonometric functions.)
> 7. If you found formulas for parts (5) and (6), show that they work together. That is, substitute the $x$-value formula you found into $y=A\;\sin  \;x+B\;\cos  \;x$ and simplify it to arrive at the $y$-value formula you found.

### Key Concepts

- For a function to have an inverse, the function must be one-to-one. Given the graph of a function, we can determine whether the function is one-to-one by using the horizontal line test.
- If a function is not one-to-one, we can restrict the domain to a smaller domain where the function is one-to-one and then define the inverse of the function on the smaller domain.
- For a function $f$ and its inverse ${f}^{-1},f({f}^{-1}(x))=x$ for all $x$ in the domain of ${f}^{-1}$ and ${f}^{-1}(f(x))=x$ for all $x$ in the domain of $f.$
- Since the trigonometric functions are periodic, we need to restrict their domains to define the inverse trigonometric functions.
- The graph of a function $f$ and its inverse ${f}^{-1}$ are symmetric about the line $y=x.$

### Key Equations

|  |  |
|---|---|
| **Inverse functions** | ${f}^{-1}(f(x))=x\;\text{for all}\;x\;\text{in}\;D,\text{and}\;f({f}^{-1}(y))=y\;\text{for all}\;y\;\text{in}\;R.$ |

### Exercises

For the following exercises, use the horizontal line test to determine whether each of the given graphs is one-to-one.

**1.** ![An image of a graph. The x axis runs from -4 to 4 and the y axis runs from -4 to 4. The graph is of a function that decreases in a straight in until the origin, where it begins to increase in a straight line. The x intercept and y intercept are both at the origin.](images/CNX_Calc_Figure_01_04_201.jpg)

**Solution.** Not one-to-one

**2.** ![An image of a graph. The x axis runs from 0 to 7 and the y axis runs from -4 to 4. The graph is of a function that is always increasing. There is an approximate x intercept at the point (1, 0) and no y intercept shown.](images/CNX_Calc_Figure_01_04_202.jpg)

**3.** ![An image of a graph. The x axis runs from -4 to 4 and the y axis runs from -4 to 4. The graph is of a function that resembles a semi-circle, the top half of a circle. The function starts at the point (-3, 0) and increases until the point (0, 3), where it begins decreasing until it ends at the point (3, 0). The x intercepts are at (-3, 0) and (3, 0). The y intercept is at (0, 3).](images/CNX_Calc_Figure_01_04_203.jpg)

**Solution.** Not one-to-one

**4.** ![An image of a graph. The x axis runs from -4 to 4 and the y axis runs from -4 to 4. The graph is of a curved function. The function increases until it hits the origin, then decreases until it hits the point (2, -4), where it begins to increase again. There are x intercepts at the origin and the point (3, 0). The y intercept is at the origin.](images/CNX_Calc_Figure_01_04_204.jpg)

**5.** ![An image of a graph. The x axis runs from -4 to 4 and the y axis runs from -4 to 4. The graph is of a curved function that is always increasing. The x intercept and y intercept are both at the origin.](images/CNX_Calc_Figure_01_04_205.jpg)

**Solution.** One-to-one

**6.** ![An image of a graph. The x axis runs from -4 to 7 and the y axis runs from -4 to 4. The graph is of a function that increases in a straight line until the approximate point (, 3). After this point, the function becomes a horizontal straight line. The x intercept and y intercept are both at the origin.](images/CNX_Calc_Figure_01_04_206.jpg)

For the following exercises, a. find the inverse function, and b. find the domain and range of the inverse function.

**7.** $f(x)={x}^{2}-4,x\ge 0$

**Solution.** a. ${f}^{-1}(x)=\sqrt{x+4}$ b. Domain $\text{:}\;x\ge -4,\text{range}\text{:}\;y\ge 0$

**8.** $f(x)=\sqrt[3]{x-4}$

**9.** $f(x)={x}^{3}+1$

**Solution.** a. ${f}^{-1}(x)=\sqrt[3]{x-1}$ b. Domain: all real numbers, range: all real numbers

**10.** $f(x)={(x-1)}^{2},x\le 1$

**11.** $f(x)=\sqrt{x-1}$

**Solution.** a. ${f}^{-1}(x)={x}^{2}+1,$ b. Domain: $x\ge 0,$ range: $y\ge 1$

**12.** $f(x)=\frac{1}{x+2}$

For the following exercises, use the graph of $f$ to sketch the graph of its inverse function.

**13.** ![An image of a graph. The x axis runs from -4 to 4 and the y axis runs from -4 to 4. The graph is of an increasing straight line function labeled “f” that is always increasing. The x intercept is at (-2, 0) and y intercept are both at (0, 1).](images/CNX_Calc_Figure_01_04_207.jpg)

**Solution.**

![An image of a graph. The x axis runs from -4 to 4 and the y axis runs from -4 to 4. The graph is of two functions. The first function is an increasing straight line function labeled “f”. The x intercept is at (-2, 0) and y intercept are both at (0, 1). The second function is of an increasing straight line function labeled “f inverse”. The x intercept is at the point (1, 0) and the y intercept is at the point (0, -2).](images/CNX_Calc_Figure_01_04_208.jpg)

**14.** ![An image of a graph. The x axis runs from -4 to 4 and the y axis runs from -4 to 4. The graph is of a curved decreasing function labeled “f”. As the function decreases, it gets approaches the x axis but never touches it. The function does not have an x intercept and the y intercept is (0, 1).](images/CNX_Calc_Figure_01_04_209.jpg)

**15.** ![An image of a graph. The x axis runs from -8 to 8 and the y axis runs from -8 to 8. The graph is of an increasing straight line function labeled “f”. The function starts at the point (0, 1) and increases in straight line until the point (4, 6). After this point, the function continues to increase, but at a slower rate than before, as it approaches the point (8, 8). The function does not have an x intercept and the y intercept is (0, 1).](images/CNX_Calc_Figure_01_04_211.jpg)

**Solution.**

![An image of a graph. The x axis runs from 0 to 8 and the y axis runs from 0 to 8. The graph is of two function. The first function is an increasing straight line function labeled “f”. The function starts at the point (0, 1) and increases in straight line until the point (4, 6). After this point, the function continues to increase, but at a slower rate than before, as it approaches the point (8, 8). The function does not have an x intercept and the y intercept is (0, 1). The second function is an increasing straight line function labeled “f inverse”. The function starts at the point (1, 0) and increases in straight line until the point (6, 4). After this point, the function continues to increase, but at a faster rate than before, as it approaches the point (8, 8). The function does not have an y intercept and the x intercept is (1, 0).](images/CNX_Calc_Figure_01_04_212.jpg)

**16.** ![An image of a graph. The x axis runs from -4 to 4 and the y axis runs from -4 to 4. The graph is of a decreasing curved function labeled “f”, which ends at the origin, which is both the x intercept and y intercept. Another point on the function is (-4, 2).](images/CNX_Calc_Figure_01_04_213.jpg)

For the following exercises, use composition to determine which pairs of functions are inverses.

**17.** $f(x)=8x,g(x)=\frac{x}{8}$

**Solution.** These are inverses.

**18.** $f(x)=8x+3,g(x)=\frac{x-3}{8}$

**19.** $f(x)=5x-7,g(x)=\frac{x+5}{7}$

**Solution.** These are not inverses.

**20.** $f(x)=\frac{2}{3}x+2,g(x)=\frac{3}{2}x+3$

**21.** $f(x)=\frac{1}{x-1},x\ne 1,g(x)=\frac{1}{x}+1,x\ne 0$

**Solution.** These are inverses.

**22.** $f(x)={x}^{3}+1,g(x)={(x-1)}^{1\text{/}3}$

**23.** $f(x)={x}^{2}+2x+1,x\ge -1,\;g(x)=-1+\sqrt{x},x\ge 0$

**Solution.** These are inverses.

**24.** $f(x)=\sqrt{4-{x}^{2}},0\le x\le 2,g(x)=\sqrt{4-{x}^{2}},0\le x\le 2$

For the following exercises, evaluate the functions. Give the exact value.

**25.** ${\tan  }^{-1}(\frac{\sqrt{3}}{3})$

**Solution.** $\frac{pi}{6}$

**26.** ${\cos  }^{-1}(-\frac{\sqrt{2}}{2})$

**27.** ${\cot  }^{-1}(1)$

**Solution.** $\frac{pi}{4}$

**28.** ${\sin  }^{-1}(-1)$

**29.** ${\cos  }^{-1}(\frac{\sqrt{3}}{2})$

**Solution.** $\frac{pi}{6}$

**30.** $\cos  ({\tan  }^{-1}(\sqrt{3}))$

**31.** $\sin  ({\cos  }^{-1}(\frac{\sqrt{2}}{2}))$

**Solution.** $\frac{\sqrt{2}}{2}$

**32.** ${\sin  }^{-1}(\sin  (\frac{pi}{3}))$

**33.** ${\tan  }^{-1}(\tan  (-\frac{pi}{6}))$

**Solution.** $-\frac{pi}{6}$

**34.** The function $C=T(F)=(5\text{/}9)(F-32)$ converts degrees Fahrenheit to degrees Celsius.

1. Find the inverse function $F={T}^{-1}(C)$
2. What is the inverse function used for?

**35.** **[T]** The velocity *V* (in centimeters per second) of blood in an artery at a distance *x* cm from the center of the artery can be modeled by the function $V=f(x)=500(0.04-{x}^{2})$ for $0\le x\le 0.2.$

1. Find $x={f}^{-1}(V).$
2. Interpret what the inverse function is used for.
3. Find the distance from the center of an artery with a velocity of 15 cm/sec, 10 cm/sec, and 5 cm/sec.

**Solution.** a. $x={f}^{-1}(V)=\sqrt{0.04-\frac{V}{500}}$ b. The inverse function determines the distance from the center of the artery at which blood is flowing with velocity *V*. c. 0.1 cm; 0.14 cm; 0.17 cm

**36.** A function that converts dress sizes in the United States to those in Europe is given by $D(x)=2x+24.$

1. Find the European dress sizes that correspond to sizes 6, 8, 10, and 12 in the United States.
2. Find the function that converts European dress sizes to U.S. dress sizes.
3. Use part b. to find the dress sizes in the United States that correspond to 46, 52, 62, and 70.

**37.** **[T]** The cost to remove a toxin from a lake is modeled by the function

$C(p)=75p\text{/}(85-p),$ where $C$ is the cost (in thousands of dollars) and $p$ is the amount of toxin in a small lake (measured in parts per billion [ppb]). This model is valid only when the amount of toxin is less than 85 ppb.

1. Find the cost to remove 25 ppb, 40 ppb, and 50 ppb of the toxin from the lake.
2. Find the inverse function. c. Use part b. to determine how much of the toxin is removed for `$`50,000.

**Solution.** a. `$`31,250, `$`66,667, `$`107,143 b. $(p=\frac{85C}{C+75})$ c. 34 ppb

**38.** **[T]** A race car is accelerating at a velocity given by

$v(t)=\frac{25}{4}t+54,$
where *v* is the velocity (in feet per second) at time *t*.

1. Find the velocity of the car at 10 sec.
2. Find the inverse function.
3. Use part b. to determine how long it takes for the car to reach a speed of 150 ft/sec.

**39.** **[T]** An airplane’s Mach number *M* is the ratio of its speed to the speed of sound. When a plane is flying at a constant altitude, then its Mach angle is given by $mu=2{\sin  }^{-1}(\frac{1}{M}).$

Find the Mach angle (to the nearest degree) for the following Mach numbers.

![An image of a birds eye view of an airplane. Directly in front of the airplane is a sideways “V” shape, with the airplane flying directly into the opening of the “V” shape. The “V” shape is labeled “mach wave”. There are two arrows with labels. The first arrow points from the nose of the airplane to the corner of the “V” shape. This arrow has the label “velocity = v”. The second arrow points diagonally from the nose of the airplane to the edge of the upper portion of the “V” shape. This arrow has the label “speed of sound = a”. Between these two arrows is an angle labeled “Mach angle”. There is also text in the image that reads “mach = M > 1.0”.](images/CNX_Calc_Figure_01_04_215.jpg)

1. $M=1.4$
2. $M=2.8$
3. $M=4.3$

**Solution.** a. $~92^\circ$ b. $~42^\circ$ c. $~27^\circ$

**40.** **[T]** Using $mu=2{\sin  }^{-1}(\frac{1}{M}),$ find the Mach number *M* for the following angles.

1. $mu=\frac{pi}{6}$
2. $mu=\frac{2pi}{7}$
3. $mu=\frac{3pi}{8}$

**41.** **[T]** The average temperature (in degrees Celsius) of a city in the northern United States can be modeled by the function

$T(x)=5+18\;\sin  [\frac{pi}{6}(x-4.6)],$
where $x$ is time in months and $x=1.00$ corresponds to January 1. Determine the day(s) (month and day) when the average temperature is $21^\circ \text{C}.$ Use the integer portion of your answer(s) as the month and calculate the day of the month from the decimal portion.

**Solution.** $x\approx 6.69,8.51;$ so, the temperature occurs on June 21 and August 15

**42.** **[T]** The depth (in feet) of water at a dock changes with the rise and fall of tides. It is modeled by the function

$D(t)=5\;\sin  (\frac{pi}{6}t-\frac{7pi}{6})+8,$
where $t$ is the number of hours after midnight. Determine the first time after midnight when the depth is 11.75 ft.

**43.** **[T]** An object moving in simple harmonic motion is modeled by the function

$s(t)=-6\;\cos  (\frac{pit}{2}),$
where $s$ is measured in inches and $t$ is measured in seconds. Determine the first time when the distance moved is 4.5 in.

**Solution.** $~1.5\;\sec$

**44.** **[T]** A local art gallery has a portrait 3 ft in height that is hung 2.5 ft above the eye level of an average person. The viewing angle $theta$ can be modeled by the function

$theta={\tan  }^{-1}\frac{5.5}{x}-{\tan  }^{-1}\frac{2.5}{x},$
where $x$ is the distance (in feet) from the portrait. Find the viewing angle when a person is 4 ft from the portrait.

**45.** **[T]** Use a calculator to evaluate ${\tan  }^{-1}(\tan  (2.1))$ and ${\cos  }^{-1}(\cos  (2.1)).$ Explain the results of each.

**Solution.** ${\tan  }^{-1}(\tan  (2.1))\approx -1.0416;$ the expression does not equal 2.1 since $2.1>1.57=\frac{pi}{2}$—in other words, it is not in the restricted domain of $\tan  \;x.\;{\cos  }^{-1}(\cos  (2.1))=2.1,$ since 2.1 is in the restricted domain of $\cos  \;x.$

**46.** **[T]** Use a calculator to evaluate $\sin  ({\sin  }^{-1}(-2))$ and $\tan  ({\tan  }^{-1}(-2)).$ Explain the results of each.

### Key Terms

- **horizontal line test** — a function $f$ is one-to-one if and only if every horizontal line intersects the graph of $f,$ at most, once
- **inverse function** — for a function $f,$ the inverse function ${f}^{-1}$ satisfies ${f}^{-1}(y)=x$ if $f(x)=y$
- **inverse trigonometric functions** — the inverses of the trigonometric functions are defined on restricted domains where they are one-to-one functions
- **one-to-one function** — a function $f$ is one-to-one if $f({x}_{1})\ne f({x}_{2})$ if ${x}_{1}\ne {x}_{2}$
- **restricted domain** — a subset of the domain of a function $f$


## 1.5. Exponential and Logarithmic Functions


**Learning Objectives.**

- Identify the form of an exponential function.
- Explain the difference between the graphs of ${x}^{b}$ and ${b}^{x}.$
- Recognize the significance of the number $e.$
- Identify the form of a logarithmic function.
- Explain the relationship between exponential and logarithmic functions.
- Describe how to calculate a logarithm to a different base.
- Identify the hyperbolic functions, their graphs, and basic identities.

In this section we examine exponential and logarithmic functions. We use the properties of these functions to solve equations involving exponential or logarithmic terms, and we study the meaning and importance of the number $e.$ We also define hyperbolic and inverse hyperbolic functions, which involve combinations of exponential and logarithmic functions. (Note that we present alternative definitions of exponential and logarithmic functions in the chapter Applications of Integrations, and prove that the functions have the same properties with either definition.)

### Exponential Functions

Exponential functions arise in many applications. One common example is population growth.

For example, if a population starts with ${P}_{0}$ individuals and then grows at an annual rate of $2\% ,$ its population after 1 year is

$$P(1)={P}_{0}+0.02{P}_{0}={P}_{0}(1+0.02)={P}_{0}(1.02).$$

Its population after 2 years is

$$P(2)=P(1)+0.02P(1)=P(1)(1.02)={P}_{0}{(1.02)}^{2}.$$

In general, its population after $t$ years is

$$P(t)={P}_{0}{(1.02)}^{t},$$

which is an exponential function. More generally, any function of the form $f(x)={b}^{x},$ where $b>0,b\ne 1,$ is an exponential function with *base* $b$ and *exponent* *x*. Exponential functions have constant bases and variable exponents. Note that a function of the form $f(x)={x}^{b}$ for some constant $b$ is not an exponential function but a power function.

To see the difference between an exponential function and a power function, we compare the functions $y={x}^{2}$ and $y={2}^{x}.$ In Section 1.5, we see that both ${2}^{x}$ and ${x}^{2}$ approach infinity as $x\to \infty .$ Eventually, however, ${2}^{x}$ becomes larger than ${x}^{2}$ and grows more rapidly as $x\to \infty .$ In the opposite direction, as $x\to -\infty ,{x}^{2}\to \infty ,$ whereas ${2}^{x}\to 0.$ The line $y=0$ is a horizontal asymptote for $y={2}^{x}.$

|  |  |  |  |  |  |  |  |  |  |  |
|---|---|---|---|---|---|---|---|---|---|---|
| $\text{x}$ | $-3$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
| ${\text{x}}^{2}$ | $9$ | $4$ | $1$ | $0$ | $1$ | $4$ | $9$ | $16$ | $25$ | $36$ |
| ${2}^{\text{x}}$ | $1\text{/}8$ | $1\text{/}4$ | $1\text{/}2$ | $1$ | $2$ | $4$ | $8$ | $16$ | $32$ | $64$ |

In Figure 1.42, we graph both $y={x}^{2}$ and $y={2}^{x}$ to show how the graphs differ.

![Both ${2}^{x}$ and ${x}^{2}$ approach infinity as $x\to \infty ,$ but ${2}^{x}$ grows more rapidly than ${x}^{2}.$ As $x\to -\infty ,{x}^{2}\to \infty ,$ whereas ${2}^{x}\to 0.$](images/CNX_Calc_Figure_01_05_001.jpg)

#### Evaluating Exponential Functions

Recall the properties of exponents: If $x$ is a positive integer, then we define ${b}^{x}=b\cdot  b\cdots b$ (with $x$ factors of $b).$ If $x$ is a negative integer, then $x=-y$ for some positive integer $y,$ and we define ${b}^{x}={b}^{-y}=1\text{/}{b}^{y}.$ Also, ${b}^{0}$ is defined to be $1.$ If $x$ is a rational number, then $x=p\text{/}q,$ where $p$ and $q$ are integers and ${b}^{x}={b}^{p\text{/}q}=\sqrt[q]{{b}^{p}}.$ For example, ${9}^{3\text{/}2}=\sqrt{{9}^{3}}=27.$ However, how is ${b}^{x}$ defined if $x$ is an irrational number? For example, what do we mean by ${2}^{\sqrt{2}}?$ This is too complex a question for us to answer fully right now; however, we can make an approximation. In Section 1.5, we list some rational numbers approaching $\sqrt{2},$ and the values of ${2}^{x}$ for each rational number $x$ are presented as well. We claim that if we choose rational numbers $x$ getting closer and closer to $\sqrt{2},$ the values of ${2}^{x}$ get closer and closer to some number $L.$ We define that number $L$ to be ${2}^{\sqrt{2}}.$

|  |  |  |  |  |  |  |
|---|---|---|---|---|---|---|
| $\text{x}$ | $1.4$ | $1.41$ | $1.414$ | $1.4142$ | $1.41421$ | $1.414213$ |
| ${2}^{\text{x}}$ | $2.639$ | $2.65737$ | $2.66475$ | $2.665119$ | $2.665138$ | $2.665143$ |

**Example 1.33.** *Bacterial Growth.* Suppose a particular population of bacteria is known to double in size every $4$ hours. If a culture starts with $1000$ bacteria, the number of bacteria after $4$ hours is $n(4)=1000\cdot  2.$ The number of bacteria after $8$ hours is $n(8)=n(4)\cdot  2=1000\cdot  {2}^{2}.$ In general, the number of bacteria after $4m$ hours is $n(4m)=1000\cdot  {2}^{m}.$ Letting $t=4m,$ we see that the number of bacteria after $t$ hours is $n(t)=1000\cdot  {2}^{t\text{/}4}.$ Find the number of bacteria after $6$ hours, $10$ hours, and $24$ hours.

**Solution.** The number of bacteria after 6 hours is given by $n(6)=1000\cdot  {2}^{6\text{/}4}\approx 2828$ bacteria. The number of bacteria after $10$ hours is given by $n(10)=1000\cdot  {2}^{10\text{/}4}\approx 5657$ bacteria. The number of bacteria after $24$ hours is given by $n(24)=1000\cdot  {2}^{6}=64,000$ bacteria.

**Checkpoint 1.27.** Given the exponential function $f(x)=100\cdot  {3}^{x\text{/}2},$ evaluate $f(4)$ and $f(10).$

**Solution.** $f(4)=900;f(10)=24,300.$

> Go to [Population Balance](http://www.openstax.org/l/20_exponengrow) for another example of exponential population growth.

#### Graphing Exponential Functions

For any base $b>0,b\ne 1,$ the exponential function $f(x)={b}^{x}$ is defined for all real numbers $x$ and ${b}^{x}>0.$ Therefore, the domain of $f(x)={b}^{x}$ is $(-\infty ,\infty )$ and the range is $(0,\infty ).$ To graph ${b}^{x},$ we note that for $b>1,{b}^{x}$ is increasing on $(-\infty ,\infty )$ and ${b}^{x}\to \infty$ as $x\to \infty ,$ whereas ${b}^{x}\to 0$ as $x\to -\infty .$ On the other hand, if $0<b<1,f(x)={b}^{x}$ is decreasing on $(-\infty ,\infty )$ and ${b}^{x}\to 0$ as $x\to \infty$ whereas ${b}^{x}\to \infty$ as $x\to -\infty$ (Figure 1.43).

![If $b>1,$ then ${b}^{x}$ is increasing on $(-\infty ,\infty ).$ If $0<b<1,$ then ${b}^{x}$ is decreasing on $(-\infty ,\infty ).$](images/CNX_Calc_Figure_01_05_002.jpg)

> Visit this [site](http://www.openstax.org/l/20_inverse) for more exploration of the graphs of exponential functions.

Note that exponential functions satisfy the general laws of exponents. To remind you of these laws, we state them as rules.

> **Rule: Laws of Exponents.** For any constants $a>0,b>0,$ and for all *x* and *y*,
> 1. ${b}^{x}\cdot  {b}^{y}={b}^{x+y}$
> 2. $\frac{{b}^{x}}{{b}^{y}}={b}^{x-y}$
> 3. ${({b}^{x})}^{y}={b}^{xy}$
> 4. ${(ab)}^{x}={a}^{x}{b}^{x}$
> 5. $\frac{{a}^{x}}{{b}^{x}}={(\frac{a}{b})}^{x}$

**Example 1.34.** *Using the Laws of Exponents.* Use the laws of exponents to simplify each of the following expressions.

1. $\frac{{(2{x}^{2\text{/}3})}^{3}}{{(4{x}^{-1\text{/}3})}^{2}}$
2. $\frac{{({x}^{3}{y}^{-1})}^{2}}{{(x{y}^{2})}^{-2}}$

**Solution.** 1. We can simplify as follows:
  $$\frac{{(2{x}^{2\text{/}3})}^{3}}{{(4{x}^{-1\text{/}3})}^{2}}=\frac{{2}^{3}{({x}^{2\text{/}3})}^{3}}{{4}^{2}{({x}^{-1\text{/}3})}^{2}}=\frac{8{x}^{2}}{16{x}^{-2\text{/}3}}=\frac{{x}^{2}{x}^{2\text{/}3}}{2}=\frac{{x}^{8\text{/}3}}{2}.$$
2. We can simplify as follows:
  $$\frac{{({x}^{3}{y}^{-1})}^{2}}{{(x{y}^{2})}^{-2}}=\frac{{({x}^{3})}^{2}{({y}^{-1})}^{2}}{{x}^{-2}{({y}^{2})}^{-2}}=\frac{{x}^{6}{y}^{-2}}{{x}^{-2}{y}^{-4}}={x}^{6}{x}^{2}{y}^{-2}{y}^{4}={x}^{8}{y}^{2}.$$

**Checkpoint 1.28.** Use the laws of exponents to simplify $(6{x}^{-3}{y}^{2})\text{/}(12{x}^{-4}{y}^{5}).$

**Solution.** $x\text{/}(2{y}^{3})$

**Hint.** ${x}^{a}\text{/}{x}^{b}={x}^{a-b}$

### The Number *e*

A special type of exponential function appears frequently in real-world applications. To describe it, consider the following example of exponential growth, which arises from compounding interest in a savings account. Suppose a person invests $P$ dollars in a savings account with an annual interest rate $r,$ compounded annually. The amount of money after 1 year is

$$A(1)=P+rP=P(1+r).$$

The amount of money after $2$ years is

$$A(2)=A(1)+rA(1)=P(1+r)+rP(1+r)=P{(1+r)}^{2}.$$

More generally, the amount after $t$ years is

$$A(t)=P{(1+r)}^{t}.$$

If the money is compounded 2 times per year, the amount of money after half a year is

$$A(\frac{1}{2})=P+(\frac{r}{2})P=P(1+(\frac{r}{2})).$$

The amount of money after $1$ year is

$$A(1)=A(\frac{1}{2})+(\frac{r}{2})A(\frac{1}{2})=P(1+\frac{r}{2})+\frac{r}{2}(P(1+\frac{r}{2}))=P{(1+\frac{r}{2})}^{2}.$$

After $t$ years, the amount of money in the account is

$$A(t)=P{(1+\frac{r}{2})}^{2t}.$$

More generally, if the money is compounded $n$ times per year, the amount of money in the account after $t$ years is given by the function

$$A(t)=P{(1+\frac{r}{n})}^{nt}.$$

What happens as $n\to \infty ?$ To answer this question, we let $m=n\text{/}r$ and write

$${(1+\frac{r}{n})}^{nt}={(1+\frac{1}{m})}^{mrt},$$

and examine the behavior of ${(1+1\text{/}m)}^{m}$ as $m\to \infty ,$ using a table of values (Section 1.5).

|  |  |  |  |  |  |  |
|---|---|---|---|---|---|---|
| $\text{m}$ | $10$ | $100$ | $1000$ | $10,000$ | $100,000$ | $1,000,000$ |
| ${(1+\frac{1}{\text{m}})}^{\text{m}}$ | $2.5937$ | $2.7048$ | $2.71692$ | $2.71815$ | $2.718268$ | $2.718280$ |

Looking at this table, it appears that ${(1+1\text{/}m)}^{m}$ is approaching a number between $2.7$ and $2.8$ as $m\to \infty .$ In fact, ${(1+1\text{/}m)}^{m}$ does approach some number as $m\to \infty .$ We call this *number $e$*. To six decimal places of accuracy,

$$e\approx 2.718282.$$

The letter $e$ was first used to represent this number by the Swiss mathematician Leonhard Euler during the 1720s. Although Euler did not discover the number, he showed many important connections between $e$ and logarithmic functions. We still use the notation $e$ today to honor Euler’s work because it appears in many areas of mathematics and because we can use it in many practical applications.

Returning to our savings account example, we can conclude that if a person puts $P$ dollars in an account at an annual interest rate $r,$ compounded continuously, then $A(t)=P{e}^{rt}.$ This function may be familiar. Since functions involving base $e$ arise often in applications, we call the function $f(x)={e}^{x}$ the *natural exponential function*. Not only is this function interesting because of the definition of the number $e,$ but also, as discussed next, its graph has an important property.

Since $e>1,$ we know ${e}^{x}$ is increasing on $(-\infty ,\infty ).$ In Figure 1.44, we show a graph of $f(x)={e}^{x}$ along with a *tangent line* to the graph of at $x=0.$ We give a precise definition of tangent line in the next chapter; but, informally, we say a tangent line to a graph of $f$ at $x=a$ is a line that passes through the point $(a,f(a))$ and has the same “slope” as $f$ at that point $.$ The function $f(x)={e}^{x}$ is the only exponential function ${b}^{x}$ with tangent line at $x=0$ that has a slope of 1. As we see later in the text, having this property makes the natural exponential function the most simple exponential function to use in many instances.

![The graph of $f(x)={e}^{x}$ has a tangent line with slope $1$ at $x=0.$](images/CNX_Calc_Figure_01_05_003.jpg)

**Example 1.35.** *Compounding Interest.* Suppose `$`$500$ is invested in an account at an annual interest rate of $r=5.5\% ,$ compounded continuously.

1. Let $t$ denote the number of years after the initial investment and $A(t)$ denote the amount of money in the account at time $t.$ Find a formula for $A(t).$
2. Find the amount of money in the account after $10$ years and after $20$ years.

**Solution.** 1. If $P$ dollars are invested in an account at an annual interest rate $r,$ compounded continuously, then $A(t)=P{e}^{rt}.$ Here $P=$`$`\(500\) and $r=0.055.$ Therefore, $A(t)=500{e}^{0.055t}.$
2. After $10$ years, the amount of money in the account is
  \[A(10)=500{e}^{0.055\cdot  10}=500{e}^{0.55}\approx\]
  `$`\(866.63.\)
  After $20$ years, the amount of money in the account is
  \[A(20)=500{e}^{0.055\cdot  20}=500{e}^{1.1}\approx\]
  `$`\(1,502.08.\)

**Checkpoint 1.29.** If `$`$750$ is invested in an account at an annual interest rate of $4\% ,$ compounded continuously, find a formula for the amount of money in the account after $t$ years. Find the amount of money after $30$ years.

**Solution.** $A(t)=750{e}^{0.04t}.$ After $30$ years, there will be approximately `$`$2,490.09.$

**Hint.** $A(t)=P{e}^{rt}\text{.}$

### Logarithmic Functions

Using our understanding of exponential functions, we can discuss their inverses, which are the logarithmic functions. These come in handy when we need to consider any phenomenon that varies over a wide range of values, such as pH in chemistry or decibels in sound levels.

The exponential function $f(x)={b}^{x}$ is one-to-one, with domain $(-\infty ,\infty )$ and range $(0,\infty ).$ Therefore, it has an inverse function, called the *logarithmic function with base* $b.$ For any $b>0,b\ne 1,$ the logarithmic function with base *b*, denoted ${\log  }_{b},$ has domain $(0,\infty )$ and range $(-\infty ,\infty ),$ and satisfies

$${\log  }_{b}(x)=y\;\text{if and only if}\;{b}^{y}=x.$$

For example,

$$\begin{matrix}{\log  }_{2}(8)=3 &  &  & \text{since}\;{2}^{3}=8,\\{\log  }_{10}(\frac{1}{100})=-2 &  &  & \text{since}\;{10}^{-2}=\frac{1}{{10}^{2}}=\frac{1}{100},\\{\log  }_{b}(1)=0 &  &  & \text{since}\;{b}^{0}=1\;\text{for any base}\;b>0.\end{matrix}$$

Furthermore, since $y={\log  }_{b}(x)$ and $y={b}^{x}$ are inverse functions,

$${\log  }_{b}({b}^{x})=x\;\text{and}\;{b}^{{\log  }_{b}(x)}=x.$$

The most commonly used logarithmic function is the function ${\log  }_{e}.$ Since this function uses natural $e$ as its base, it is called the *natural logarithm*. Here we use the notation $\ln  (x)$ or $\ln  \;x$ to mean ${\log  }_{e}(x).$ For example,

$$\ln  (e)={\log  }_{e}(e)=1,\ln  ({e}^{3})={\log  }_{e}({e}^{3})=3,\ln  (1)={\log  }_{e}(1)=0.$$

Since the functions $f(x)={e}^{x}$ and $g(x)=\ln  (x)$ are inverses of each other,

$$\ln  ({e}^{x})=x\;\text{and}\;{e}^{\ln  \;x}=x,$$

and their graphs are symmetric about the line $y=x$ (Figure 1.45).

![The functions $y={e}^{x}$ and $y=\ln  (x)$ are inverses of each other, so their graphs are symmetric about the line $y=x.$](images/CNX_Calc_Figure_01_05_004.jpg)

> At this [site](http://www.openstax.org/l/20_logscale) you can see an example of a base-10 logarithmic scale.

In general, for any base $b>0,b\ne 1,$ the function $g(x)={\log  }_{b}(x)$ is symmetric about the line $y=x$ with the function $f(x)={b}^{x}.$ Using this fact and the graphs of the exponential functions, we graph functions ${\log  }_{b}$ for several values of $b>1$ (Figure 1.46).

![Graphs of $y={\log  }_{b}(x)$ are depicted for $b=2,e,10.$](images/CNX_Calc_Figure_01_05_005.jpg)

Before solving some equations involving exponential and logarithmic functions, let’s review the basic properties of logarithms.

> **Rule: Properties of Logarithms.** If $a,b,c>0,b\ne 1,$ and $r$ is any real number, then
> $$\begin{matrix}1.\;{\log  }_{b}(ac)={\log  }_{b}(a)+{\log  }_{b}(c) &  &  & \text{(Product property)}\\2.\;{\log  }_{b}(\frac{a}{c})={\log  }_{b}(a)-{\log  }_{b}(c) &  &  & \text{(Quotient property)}\\3.\;{\log  }_{b}({a}^{r})=r{\log  }_{b}(a) &  &  & \text{(Power property)}\end{matrix}$$

**Example 1.36.** *Solving Equations Involving Exponential Functions.* Solve each of the following equations for $x.$

1. ${5}^{x}=2$
2. ${e}^{x}+6{e}^{-x}=5$

**Solution.** 1. Applying the natural logarithm function to both sides of the equation, we have
  $$\ln  {5}^{x}=\ln  \;2.$$
  Using the power property of logarithms,
  $$x\;\ln  \;5=\ln  \;2.$$
  Therefore, $x=\ln  \;2\text{/}\ln  \;5.$
2. Multiplying both sides of the equation by ${e}^{x},$ we arrive at the equation
  $${e}^{2x}+6=5{e}^{x}.$$
  Rewriting this equation as
  $${e}^{2x}-5{e}^{x}+6=0,$$
  we can then rewrite it as a quadratic equation in ${e}^{x}\text{:}$
  $${({e}^{x})}^{2}-5({e}^{x})+6=0.$$
  Now we can solve the quadratic equation. Factoring this equation, we obtain
  $$({e}^{x}-3)({e}^{x}-2)=0.$$
  Therefore, the solutions satisfy ${e}^{x}=3$ and ${e}^{x}=2.$ Taking the natural logarithm of both sides gives us the solutions $x=\ln  \;3,\ln  \;2.$

**Checkpoint 1.30.** Solve ${e}^{2x}\text{/}(3+{e}^{2x})=1\text{/}2.$

**Solution.** $x=\frac{\ln  \;3}{2}$

**Hint.** First solve the equation for ${e}^{2x}\text{.}$

**Example 1.37.** *Solving Equations Involving Logarithmic Functions.* Solve each of the following equations for $x.$

1. $\ln  (\frac{1}{x})=4$
2. ${\log  }_{10}\sqrt{x}+{\log  }_{10}x=2$
3. $\ln  (2x)-3\;\ln  ({x}^{2})=0$

**Solution.** 1. By the definition of the natural logarithm function,
  $$\ln  (\frac{1}{x})=4\;\text{if and only if}\;{e}^{4}=\frac{1}{x}.$$
  Therefore, the solution is $x=1\text{/}{e}^{4}.$
2. Using the product and power properties of logarithmic functions, rewrite the left-hand side of the equation as
  $${\log  }_{10}\sqrt{x}+{\log  }_{10}x={\log  }_{10}x\sqrt{x}={\log  }_{10}{x}^{3\text{/}2}=\frac{3}{2}{\log  }_{10}x.$$
  Therefore, the equation can be rewritten as
  $$\frac{3}{2}{\log  }_{10}x=2\;\text{or}\;{\log  }_{10}x=\frac{4}{3}.$$
  The solution is $x={10}^{4\text{/}3}=10\sqrt[3]{10}.$
3. Using the power property of logarithmic functions, we can rewrite the equation as $\ln  (2x)-\ln  ({x}^{6})=0.$ 
Using the quotient property, this becomes
  $$\ln  (\frac{2}{{x}^{5}})=0.$$
  Therefore, $2\text{/}{x}^{5}=1,$ which implies $x=\sqrt[5]{2}.$ We should then check for any extraneous solutions.

**Checkpoint 1.31.** Solve $\ln  ({x}^{3})-4\;\ln  (x)=1.$

**Solution.** $x=\frac{1}{e}$

**Hint.** First use the power property, then use the product property of logarithms.

When evaluating a logarithmic function with a calculator, you may have noticed that the only options are ${\log  }_{10}$ or log, called the *common logarithm*, or *ln*, which is the natural logarithm. However, exponential functions and logarithm functions can be expressed in terms of any desired base $b.$ If you need to use a calculator to evaluate an expression with a different base, you can apply the change-of-base formulas first. Using this change of base, we typically write a given exponential or logarithmic function in terms of the natural exponential and natural logarithmic functions.

> **Rule: Change-of-Base Formulas.** Let $a>0,b>0,$ and $a\ne 1,b\ne 1.$
> 1. ${a}^{x}={b}^{x{\log  }_{b}a}$ for any real number $x.$ 
> If $b=e,$ this equation reduces to ${a}^{x}={e}^{x{\log  }_{e}a}={e}^{x\;\ln  \;a}.$
> 2. ${\log  }_{a}x=\frac{{\log  }_{b}x}{{\log  }_{b}a}$ for any real number $x>0.$ 
> If $b=e,$ this equation reduces to ${\log  }_{a}x=\frac{\ln  \;x}{\ln  \;a}.$

#### Proof

For the first change-of-base formula, we begin by making use of the power property of logarithmic functions. We know that for any base $b>0,b\ne 1,{\log  }_{b}({a}^{x})=x{\log  }_{b}a.$ Therefore,

$${b}^{{\log  }_{b}({a}^{x})}={b}^{x{\log  }_{b}a}.$$

In addition, we know that ${b}^{x}$ and ${\log  }_{b}(x)$ are inverse functions. Therefore,

$${b}^{{\log  }_{b}({a}^{x})}={a}^{x}.$$

Combining these last two equalities, we conclude that ${a}^{x}={b}^{x{\log  }_{b}a}.$

To prove the second property, we show that

$$({\log  }_{b}a)\cdot  ({\log  }_{a}x)={\log  }_{b}x.$$

Let $u={\log  }_{b}a,v={\log  }_{a}x,$ and $w={\log  }_{b}x.$ We will show that $u\cdot  v=w.$ By the definition of logarithmic functions, we know that ${b}^{u}=a,{a}^{v}=x,$ and ${b}^{w}=x.$ From the previous equations, we see that

$${b}^{uv}={({b}^{u})}^{v}={a}^{v}=x={b}^{w}.$$

Therefore, ${b}^{uv}={b}^{w}.$ Since exponential functions are one-to-one, we can conclude that $u\cdot  v=w.$

□

**Example 1.38.** *Changing Bases.* Use a calculating utility to evaluate ${\log  }_{3}7$ with the change-of-base formula presented earlier.

**Solution.** Use the second equation with $a=3$ and $e=3\text{:}$

${\log  }_{3}7=\frac{\ln  \;7}{\ln  \;3}\approx 1.77124.$

**Checkpoint 1.32.** Use the change-of-base formula and a calculating utility to evaluate ${\log  }_{4}6.$

**Solution.** $1.29248$

**Hint.** Use the change of base to rewrite this expression in terms of expressions involving the natural logarithm function.

**Example 1.39.** *Chapter Opener: The Richter Scale for Earthquakes.* ![(credit: modification of work by Robb Hannawacker, NPS)](images/CNX_Calc_Figure_01_05_013.jpg)

In 1935, Charles Richter developed a scale (now known as the *Richter scale*) to measure the magnitude of an earthquake. The scale is a base-10 logarithmic scale, and it can be described as follows: Consider one earthquake with magnitude ${R}_{1}$ on the Richter scale and a second earthquake with magnitude ${R}_{2}$ on the Richter scale. Suppose ${R}_{1}>{R}_{2},$ which means the earthquake of magnitude ${R}_{1}$ is stronger, but how much stronger is it than the other earthquake? A way of measuring the intensity of an earthquake is by using a seismograph to measure the amplitude of the earthquake waves. If ${A}_{1}$ is the amplitude measured for the first earthquake and ${A}_{2}$ is the amplitude measured for the second earthquake, then the amplitudes and magnitudes of the two earthquakes satisfy the following equation:

$${R}_{1}-{R}_{2}={\log  }_{10}(\frac{{A}_{1}}{{A}_{2}}).$$

Consider an earthquake that measures 8 on the Richter scale and an earthquake that measures 7 on the Richter scale. Then,

$$8-7={\log  }_{10}(\frac{{A}_{1}}{{A}_{2}}).$$

Therefore,

$${\log  }_{10}(\frac{{A}_{1}}{{A}_{2}})=1,$$

which implies ${A}_{1}\text{/}{A}_{2}=10$ or ${A}_{1}=10{A}_{2}.$ Since ${A}_{1}$ is 10 times the size of ${A}_{2},$ we say that the first earthquake is 10 times as intense as the second earthquake. On the other hand, if one earthquake measures 8 on the Richter scale and another measures 6, then the relative intensity of the two earthquakes satisfies the equation

$${\log  }_{10}(\frac{{A}_{1}}{{A}_{2}})=8-6=2.$$

Therefore, ${A}_{1}=100{A}_{2}.$ That is, the first earthquake is 100 times more intense than the second earthquake.

How can we use logarithmic functions to compare the relative severity of the magnitude 9 earthquake in Japan in 2011 with the magnitude 7.3 earthquake in Haiti in 2010?

**Solution.** To compare the Japan and Haiti earthquakes, we can use an equation presented earlier:

$9-7.3={\log  }_{10}(\frac{{A}_{1}}{{A}_{2}}).$

Therefore, ${A}_{1}\text{/}{A}_{2}={10}^{1.7},$ and we conclude that the earthquake in Japan was approximately $50$ times more intense than the earthquake in Haiti.

**Checkpoint 1.33.** Compare the relative severity of a magnitude $8.4$ earthquake with a magnitude $7.4$ earthquake.

**Solution.** The magnitude $8.4$ earthquake is roughly $10$ times as severe as the magnitude $7.4$ earthquake.

**Hint.** ${R}_{1}-{R}_{2}={\log  }_{10}({A}_{1}\text{/}{A}_{2})\text{.}$

### Hyperbolic Functions

The hyperbolic functions are defined in terms of certain combinations of ${e}^{x}$ and ${e}^{-x}.$ These functions arise naturally in various engineering and physics applications, including the study of water waves and vibrations of elastic membranes. Another common use for a hyperbolic function is the representation of a hanging chain or cable, also known as a catenary (Figure 1.48). If we introduce a coordinate system so that the low point of the chain lies along the $y$-axis, we can describe the height of the chain in terms of a hyperbolic function. First, we define the *hyperbolic functions*.

![The shape of a strand of silk in a spider’s web can be described in terms of a hyperbolic function. The same shape applies to a chain or cable hanging from two supports with only its own weight. (credit: “Mtpaley”, Wikimedia Commons)](images/CNX_Calc_Figure_01_05_009.jpg)

> **Definition.** **Hyperbolic cosine**
> $$\cosh  \;x=\frac{{e}^{x}+{e}^{-x}}{2}$$
> **Hyperbolic sine**
> $$\sinh  \;x=\frac{{e}^{x}-{e}^{-x}}{2}$$
> **Hyperbolic tangent**
> $$\tanh  \;x=\frac{\sinh  \;x}{\cosh  \;x}=\frac{{e}^{x}-{e}^{-x}}{{e}^{x}+{e}^{-x}}$$
> **Hyperbolic cosecant**
> $$\operatorname{csch}  \;x=\frac{1}{\sinh  \;x}=\frac{2}{{e}^{x}-{e}^{-x}}$$
> **Hyperbolic secant**
> $$\operatorname{sech}  \;x=\frac{1}{\cosh  \;x}=\frac{2}{{e}^{x}+{e}^{-x}}$$
> **Hyperbolic cotangent**
> $$\coth  \;x=\frac{\cosh  \;x}{\sinh  \;x}=\frac{{e}^{x}+{e}^{-x}}{{e}^{x}-{e}^{-x}}$$

The name *cosh* rhymes with “gosh,” whereas the name *sinh* is pronounced “cinch.” *Tanh*, *sech*, *csch*, and *coth* are pronounced “tanch,” “seech,” “coseech,” and “cotanch,” respectively.

Using the definition of $\cosh  (x)$ and principles of physics, it can be shown that the height of a hanging chain, such as the one in Figure 1.48, can be described by the function $h(x)=a\;\cosh  (x\text{/}a)+c$ for certain constants $a$ and $c.$

But why are these functions called *hyperbolic functions*? To answer this question, consider the quantity ${\cosh  }^{2}t-{\sinh  }^{2}t.$ Using the definition of $\cosh$ and $\sinh  ,$ we see that

$${\cosh  }^{2}t-{\sinh  }^{2}t=\frac{{e}^{2t}+2+{e}^{-2t}}{4}-\frac{{e}^{2t}-2+{e}^{-2t}}{4}=1.$$

This identity is the analog of the trigonometric identity ${\cos  }^{2}t+{\sin  }^{2}t=1.$ Here, given a value $t,$ the point $(x,y)=(\cosh  \;t,\sinh  \;t)$ lies on the unit hyperbola ${x}^{2}-{y}^{2}=1$ (Figure 1.49).

![The unit hyperbola ${\cosh  }^{2}t-{\sinh  }^{2}t=1.$](images/CNX_Calc_Figure_01_05_007.jpg)

#### Graphs of Hyperbolic Functions

To graph $\cosh  \;x$ and $\sinh  \;x,$ we make use of the fact that both functions approach $(1\text{/}2){e}^{x}$ as $x\to \infty ,$ since ${e}^{-x}\to 0$ as $x\to \infty .$ As $x\to -\infty ,\cosh  \;x$ approaches $1\text{/}2{e}^{-x},$ whereas $\sinh  \;x$ approaches $-1\text{/}2{e}^{-x}.$ Therefore, using the graphs of $1\text{/}2{e}^{x},1\text{/}2{e}^{-x},$ and $-1\text{/}2{e}^{-x}$ as guides, we graph $\cosh  \;x$ and $\sinh  \;x.$ To graph $\tanh  \;x,$ we use the fact that $\tanh  (0)=0,-1<\tanh  (x)<1$ for all $x,\tanh  \;x\to 1$ as $x\to \infty ,$ and $\tanh  \;x\to -1$ as $x\to -\infty .$ The graphs of the other three hyperbolic functions can be sketched using the graphs of $\cosh  \;x,\sinh  \;x,$ and $\tanh  \;x$ (Figure 1.50).

![The hyperbolic functions involve combinations of ${e}^{x}$ and ${e}^{-x}.$](images/CNX_Calc_Figure_01_05_011.jpg)

#### Identities Involving Hyperbolic Functions

The identity ${\cosh  }^{2}t-{\sinh  }^{2}t,$ shown in Figure 1.49, is one of several identities involving the hyperbolic functions, some of which are listed next. The first four properties follow easily from the definitions of hyperbolic sine and hyperbolic cosine. Except for some differences in signs, most of these properties are analogous to identities for trigonometric functions.

> **Rule: Identities Involving Hyperbolic Functions.**
> 1. $\cosh  (-x)=\cosh  \;x$
> 2. $\sinh  (-x)=-\sinh  \;x$
> 3. $\cosh  \;x+\sinh  \;x={e}^{x}$
> 4. $\cosh  \;x-\sinh  \;x={e}^{-x}$
> 5. ${\cosh  }^{2}x-{\sinh  }^{2}x=1$
> 6. $1-{\tanh  }^{2}x={\operatorname{sech}  }^{2}x$
> 7. ${\coth  }^{2}x-1={\operatorname{csch}  }^{2}x$
> 8. $\sinh  (x\pm y)=\sinh  \;x\;\cosh  \;y\pm \cosh  \;x\;\sinh  \;y$
> 9. $\cosh  (x\pm y)=\cosh  \;x\;\cosh  \;y\pm \sinh  \;x\;\sinh  \;y$

**Example 1.40.** *Evaluating Hyperbolic Functions.* 1. Simplify $\sinh  (5\;\ln  \;x).$
2. If $\sinh  \;x=3\text{/}4,$ find the values of the remaining five hyperbolic functions.

**Solution.** 1. Using the definition of the $\sinh$ function, we write
  $$\sinh  (5\;\ln  \;x)=\frac{{e}^{5\;\ln  \;x}-{e}^{-5\;\ln  \;x}}{2}=\frac{{e}^{\ln  ({x}^{5})}-{e}^{\ln  ({x}^{-5})}}{2}=\frac{{x}^{5}-{x}^{-5}}{2}.$$
2. Using the identity ${\cosh  }^{2}x-{\sinh  }^{2}x=1,$ we see that
  $${\cosh  }^{2}x=1+{(\frac{3}{4})}^{2}=\frac{25}{16}.$$
  Since $\cosh  \;x\ge 1$ for all $x,$ we must have $\cosh  \;x=5\text{/}4.$ Then, using the definitions for the other hyperbolic functions, we conclude that $\tanh  \;x=3\text{/}5,\operatorname{csch}  \;x=4\text{/}3,\operatorname{sech}  \;x=4\text{/}5,$ and $\coth  \;x=5\text{/}3.$

**Checkpoint 1.34.** Simplify $\cosh  (2\;\ln  \;x).$

**Solution.** $({x}^{2}+{x}^{-2})\text{/}2$

**Hint.** Use the definition of the cosh function and the power property of logarithm functions.

#### Inverse Hyperbolic Functions

From the graphs of the hyperbolic functions, we see that all of them are one-to-one except $\cosh  \;x$ and $\operatorname{sech}  \;x.$ If we restrict the domains of these two functions to the interval $[0,\infty ),$ then all the hyperbolic functions are one-to-one, and we can define the *inverse hyperbolic functions*. Since the hyperbolic functions themselves involve exponential functions, the inverse hyperbolic functions involve logarithmic functions.

> **Definition.** **Inverse Hyperbolic Functions**
> $$\begin{matrix}{\sinh  }^{-1}x=\text{arcsinh}\;x=\ln  (x+\sqrt{{x}^{2}+1}) &  &  & {\cosh  }^{-1}x=\text{arccosh}\;x=\ln  (x+\sqrt{{x}^{2}-1})\\{\tanh  }^{-1}x=\text{arctanh}\;x=\frac{1}{2}\ln  (\frac{1+x}{1-x}) &  &  & {\coth  }^{-1}x=\text{arccoth}\;x=\frac{1}{2}\ln  (\frac{x+1}{x-1})\\{\operatorname{sech}  }^{-1}x=\text{arcsech}\;x=\ln  (\frac{1+\sqrt{1-{x}^{2}}}{x}) &  &  & {\operatorname{csch}  }^{-1}x=\text{arccsch}\;x=\ln  (\frac{1}{x}+\frac{\sqrt{1+{x}^{2}}}{|x|})\end{matrix}$$

Let’s look at how to derive the first equation. The others follow similarly. Suppose $y={\sinh  }^{-1}x.$ Then, $x=\sinh  \;y$ and, by the definition of the hyperbolic sine function, $x=\frac{{e}^{y}-{e}^{-y}}{2}.$ Therefore,

$${e}^{y}-2x-{e}^{-y}=0.$$

Multiplying this equation by ${e}^{y},$ we obtain

$${e}^{2y}-2x{e}^{y}-1=0.$$

This can be solved like a quadratic equation, with the solution

$${e}^{y}=\frac{2x\pm \sqrt{4{x}^{2}+4}}{2}=x\pm \sqrt{{x}^{2}+1}.$$

Since ${e}^{y}>0,$ the only solution is the one with the positive sign. Applying the natural logarithm to both sides of the equation, we conclude that

$$y=\ln  (x+\sqrt{{x}^{2}+1}).$$

**Example 1.41.** *Evaluating Inverse Hyperbolic Functions.* Evaluate each of the following expressions.

$${\sinh  }^{-1}(2)$$

$${\tanh  }^{-1}(1\text{/}4)$$

**Solution.** ${\sinh  }^{-1}(2)=\ln  (2+\sqrt{{2}^{2}+1})=\ln  (2+\sqrt{5})\approx 1.4436$

${\tanh  }^{-1}(1\text{/}4)=\frac{1}{2}\ln  (\frac{1+1\text{/}4}{1-1\text{/}4})=\frac{1}{2}\ln  (\frac{5\text{/}4}{3\text{/}4})=\frac{1}{2}\ln  (\frac{5}{3})\approx 0.2554$

**Checkpoint 1.35.** Evaluate ${\tanh  }^{-1}(1\text{/}2).$

**Solution.** $\frac{1}{2}\ln  (3)\approx 0.5493.$

**Hint.** Use the definition of ${\tanh  }^{-1}x$ and simplify.

### Key Concepts

- The exponential function $y={b}^{x}$ is increasing if $b>1$ and decreasing if $0<b<1.$ Its domain is $(-\infty ,\infty )$ and its range is $(0,\infty ).$
- The logarithmic function $y={\log  }_{b}(x)$ is the inverse of $y={b}^{x}.$ Its domain is $(0,\infty )$ and its range is $(-\infty ,\infty ).$
- The natural exponential function is $y={e}^{x}$ and the natural logarithmic function is $y=\ln  \;x={\log  }_{e}x.$
- Given an exponential function or logarithmic function in base $a,$ we can make a change of base to convert this function to any base $b>0,b\ne 1.$ We typically convert to base $e.$
- The hyperbolic functions involve combinations of the exponential functions ${e}^{x}$ and ${e}^{-x}.$ As a result, the inverse hyperbolic functions involve the natural logarithm.

### Exercises

For the following exercises, evaluate the given exponential functions as indicated, accurate to two significant digits after the decimal.

**1.** $f(x)={5}^{x}$ a. $x=3$ b. $x=\frac{1}{2}$ c. $x=\sqrt{2}$

**Solution.** a. 125 b. 2.24 c. 9.74

**2.** $f(x)={(0.3)}^{x}$ a. $x=-1$ b. $x=4$ c. $x=-1.5$

**3.** $f(x)={10}^{x}$ a. $x=-2$ b. $x=4$ c. $x=\frac{5}{3}$

**Solution.** a. 0.01 b. 10,000 c. 46.42

**4.** $f(x)={e}^{x}$ a. $x=2$ b. $x=-3.2$ c. $x=pi$

For the following exercises, match the exponential equation to the correct graph.

1. $y={4}^{-x}$
2. $y={3}^{x-1}$
3. $y={2}^{x+1}$
4. $y={(\frac{1}{2})}^{x}+2$
5. $y=-{3}^{-x}$
6. $y=1-{5}^{x}$

**5.** ![An image of a graph. The x axis runs from -5 to 5 and the y axis runs from -2 to 8. The graph is of a decreasing curved function. The function decreases until it approaches the line “y = 2”, but never touches this line. The y intercept is at the point (0, 3) and there is no x intercept.](images/CNX_Calc_Figure_01_05_201.jpg)

**Solution.** d

**6.** ![An image of a graph. The x axis runs from -4 to 4 and the y axis runs from -9 to 2. The graph is of a function that starts slightly below the line “y = 1” and begins decreasing rapidly in a curve. The x intercept and y intercept are both at the origin.](images/CNX_Calc_Figure_01_05_202.jpg)

**7.** ![An image of a graph. The x axis runs from -5 to 5 and the y axis runs from -5 to 5. The graph is of a curved increasing function that starts slightly above the x axis and begins increasing rapidly. There is no x intercept and the y intercept is at the point (0, (1/3)). Another point of the graph is at (1, 1).](images/CNX_Calc_Figure_01_05_203.jpg)

**Solution.** b

**8.** ![An image of a graph. The x axis runs from -5 to 5 and the y axis runs from -5 to 5. The graph is of a curved decreasing function that decreases until it comes close the x axis without touching it. There is no x intercept and the y intercept is at the point (0, 1). Another point of the graph is at (-1, 4).](images/CNX_Calc_Figure_01_05_204.jpg)

**9.** ![An image of a graph. The x axis runs from -5 to 5 and the y axis runs from -5 to 5. The graph is of a curved increasing function that increases until it comes close the x axis without touching it. There is no x intercept and the y intercept is at the point (0, -1). Another point of the graph is at (-1, -3).](images/CNX_Calc_Figure_01_05_205.jpg)

**Solution.** e

**10.** ![An image of a graph. The x axis runs from -5 to 5 and the y axis runs from -5 to 5. The graph is of a curved increasing function that starts slightly above the x axis and begins increasing rapidly. There is no x intercept and the y intercept is at the point (0, 2). Another point of the graph is at (-1, 1).](images/CNX_Calc_Figure_01_05_206.jpg)

For the following exercises, sketch the graph of the exponential function. Determine the domain, range, and horizontal asymptote.

**11.** $f(x)={e}^{x}+2$

**Solution.** Domain: all real numbers, range: $(2,\infty ),y=2$

![An image of a graph. The x axis runs from -5 to 5 and the y axis runs from -5 to 5. The graph is of a curved increasing function that starts slightly above the line “y = 2” and begins increasing rapidly. There is no x intercept and the y intercept is at the point (0, 3).](images/CNX_Calc_Figure_01_05_207.jpg)

**12.** $f(x)=-{2}^{x}$

**13.** $f(x)={3}^{x+1}$

**Solution.** Domain: all real numbers, range: $(0,\infty ),y=0$

![An image of a graph. The x axis runs from -5 to 5 and the y axis runs from -5 to 5. The graph is of a curved increasing function that starts slightly above the x axis and begins increasing rapidly. There is no x intercept and the y intercept is at the point (0, 3). Another point of the graph is at (-1, 1).](images/CNX_Calc_Figure_01_05_209.jpg)

**14.** $f(x)={4}^{x}-1$

**15.** $f(x)=1-{2}^{-x}$

**Solution.** Domain: all real numbers, range: $(-\infty ,1),y=1$

![An image of a graph. The x axis runs from -5 to 5 and the y axis runs from -5 to 5. The graph is of a curved increasing function that increases until it comes close the line “y = 1” without touching it. There x intercept and the y intercept are both at the origin. Another point of the graph is at (-1, -1).](images/CNX_Calc_Figure_01_05_211.jpg)

**16.** $f(x)={5}^{x+1}+2$

**17.** $f(x)={e}^{-x}-1$

**Solution.** Domain: all real numbers, range: $(-1,\infty ),y=-1$

![An image of a graph. The x axis runs from -5 to 5 and the y axis runs from -5 to 5. The graph is of a curved decreasing function that decreases until it comes close the line “y = -1” without touching it. There x intercept and the y intercept are both at the origin. There is an approximate point on the graph at (-1, 1.7).](images/CNX_Calc_Figure_01_05_213.jpg)

For the following exercises, write the equation in equivalent exponential form.

**18.** ${\log  }_{3}81=4$

**19.** ${\log  }_{8}2=\frac{1}{3}$

**Solution.** ${8}^{1\text{/}3}=2$

**20.** ${\log  }_{5}1=0$

**21.** ${\log  }_{5}25=2$

**Solution.** ${5}^{2}=25$

**22.** $\log  \;0.1=-1$

**23.** $\ln  (\frac{1}{{e}^{3}})=-3$

**Solution.** ${e}^{-3}=\frac{1}{{e}^{3}}$

**24.** ${\log  }_{9}3=0.5$

**25.** $\ln  \;1=0$

**Solution.** ${e}^{0}=1$

For the following exercises, write the equation in equivalent logarithmic form.

**26.** ${2}^{3}=8$

**27.** ${4}^{-2}=\frac{1}{16}$

**Solution.** ${\log  }_{4}(\frac{1}{16})=-2$

**28.** ${10}^{2}=100$

**29.** ${9}^{0}=1$

**Solution.** ${\log  }_{9}1=0$

**30.** ${(\frac{1}{3})}^{3}=\frac{1}{27}$

**31.** $\sqrt[3]{64}=4$

**Solution.** ${\log  }_{64}4=\frac{1}{3}$

**32.** ${e}^{x}=y$

**33.** ${9}^{y}=150$

**Solution.** ${\log  }_{9}150=y$

**34.** ${b}^{3}=45$

**35.** ${4}^{-3\text{/}2}=0.125$

**Solution.** ${\log  }_{4}0.125=-\frac{3}{2}$

For the following exercises, sketch the graph of the logarithmic function. Determine the domain, range, and vertical asymptote.

**36.** $f(x)=3+\ln  \;x$

**37.** $f(x)=\ln  (x-1)$

**Solution.** Domain: $(1,\infty ),$ range: $(-\infty ,\infty ),x=1$

![An image of a graph. The x axis runs from -5 to 5 and the y axis runs from -5 to 5. The graph is of an increasing curved function which starts slightly to the right of the vertical line “x = 1”. There is no y intercept and the x intercept is at the approximate point (2, 0).](images/CNX_Calc_Figure_01_05_215.jpg)

**38.** $f(x)=\ln  (-x)$

**39.** $f(x)=1-\ln  \;x$

**Solution.** Domain: $(0,\infty ),$ range: $(-\infty ,\infty ),x=0$

![An image of a graph. The x axis runs from -1 to 9 and the y axis runs from -5 to 5. The graph is of a decreasing curved function which starts slightly to the right of the y axis. There is no y intercept and the x intercept is at the point (e, 0).](images/CNX_Calc_Figure_01_05_217.jpg)

**40.** $f(x)=\log  \;x-1$

**41.** $f(x)=\ln  (x+1)$

**Solution.** Domain: $(-1,\infty ),$ range: $(-\infty ,\infty ),x=-1$

![An image of a graph. The x axis runs from -5 to 5 and the y axis runs from -5 to 5. The graph is of an increasing curved function which starts slightly to the right of the vertical line “x = -1”. There y intercept and the x intercept are both at the origin.](images/CNX_Calc_Figure_01_05_219.jpg)

For the following exercises, use properties of logarithms to write the expressions as a sum, difference, and/or product of logarithms.

**42.** $\log  {x}^{4}y$

**43.** ${\log  }_{3}\frac{9{a}^{3}}{b}$

**Solution.** $2+3{\log  }_{3}a-{\log  }_{3}b$

**44.** $\ln  \;a\sqrt[3]{b}$

**45.** ${\log  }_{5}\sqrt{125x{y}^{3}}$

**Solution.** $\frac{3}{2}+\frac{1}{2}{\log  }_{5}x+\frac{3}{2}{\log  }_{5}y$

**46.** ${\log  }_{4}\frac{\sqrt[3]{xy}}{64}$

**47.** $\ln  (\frac{6}{\sqrt{{e}^{3}}})$

**Solution.** $-\frac{3}{2}+\ln  \;6$

For the following exercises, solve the exponential equation exactly.

**48.** ${5}^{x}=125$

**49.** ${e}^{3x}-15=0$

**Solution.** $\frac{\ln  \;15}{3}$

**50.** ${8}^{x}=4$

**51.** ${4}^{x+1}-32=0$

**Solution.** $\frac{3}{2}$

**52.** ${3}^{x\text{/}14}=\frac{1}{10}$

**53.** ${10}^{x}=7.21$

**Solution.** $\log  \;7.21$

**54.** $4\cdot  {2}^{3x}-20=0$

**55.** ${7}^{3x-2}=11$

**Solution.** $\frac{2}{3}+\frac{\log  \;11}{3\;\log  \;7}$

For the following exercises, solve the logarithmic equation exactly, if possible.

**56.** ${\log  }_{3}x=0$

**57.** ${\log  }_{5}x=-2$

**Solution.** $x=\frac{1}{25}$

**58.** ${\log  }_{4}(x+5)=0$

**59.** $\log  (2x-7)=0$

**Solution.** $x=4$

**60.** $\ln  \sqrt{x+3}=2$

**61.** ${\log  }_{6}(x+9)+{\log  }_{6}x=2$

**Solution.** $x=3$

**62.** ${\log  }_{4}(x+2)-{\log  }_{4}(x-1)=0$

**63.** $\ln  \;x+\ln  (x-2)=\ln  \;4$

**Solution.** $1+\sqrt{5}$

For the following exercises, use the change-of-base formula and either base 10 or base *e* to evaluate the given expressions. Answer in exact form and in approximate form, rounding to four decimal places.

**64.** ${\log  }_{5}47$

**65.** ${\log  }_{7}82$

**Solution.** $(\frac{\log  \;82}{\log  \;7}\approx 2.2646)$

**66.** ${\log  }_{6}103$

**67.** ${\log  }_{0.5}211$

**Solution.** $(\frac{\log  \;211}{\log  \;0.5}\approx -7.7211)$

**68.** ${\log  }_{2}pi$

**69.** ${\log  }_{0.2}0.452$

**Solution.** $(\frac{\log  \;0.452}{\log  \;0.2}\approx 0.4934)$

**70.** Rewrite the following expressions in terms of exponentials and simplify.

a. $2\;\cosh  (\ln  \;x)$ b. $\cosh  \;4x+\sinh  \;4x$ c. $\cosh  \;2x-\sinh  \;2x$ d. $\ln  (\cosh  \;x+\sinh  \;x)+\ln  (\cosh  \;x-\sinh  \;x)$

**71.** **[T]** The number of bacteria *N* in a culture after *t* days can be modeled by the function $N(t)=1300\cdot  {(2)}^{t\text{/}4}.$ Find the number of bacteria present after 15 days.

**Solution.** $~17,491$

**72.** **[T]** The demand *D* (in millions of barrels) for oil in an oil-rich country is given by the function $D(p)=150\cdot  {(2.7)}^{-0.25p},$ where *p* is the price (in dollars) of a barrel of oil. Find the amount of oil demanded (to the nearest million barrels) when the price is between `$`15 and `$`20.

**73.** **[T]** The amount *A* of a `$`100,000 investment paying continuously and compounded for *t* years is given by $A(t)=100,000\cdot  {e}^{0.055t}.$ Find the amount *A* accumulated in 5 years.

**Solution.** Approximately `$`131,653 is accumulated in 5 years.

**74.** **[T]** An investment is compounded monthly, quarterly, or yearly and is given by the function $A=P{(1+\frac{j}{n})}^{nt},$ where $A$ is the value of the investment at time $t,P$ is the initial principle that was invested, $j$ is the annual interest rate, and $n$ is the number of time the interest is compounded per year. Given a yearly interest rate of 3.5% and an initial principle of `$`100,000, find the amount $A$ accumulated in 5 years for interest that is compounded a. daily, b., monthly, c. quarterly, and d. yearly.

**75.** **[T]** The concentration of hydrogen ions in a substance is denoted by $[{\text{H}}^{+}],$ measured in moles per liter. The pH of a substance is defined by the logarithmic function $\text{pH}=-\log  [{\text{H}}^{+}].$ This function is used to measure the acidity of a substance. The pH of water is 7. A substance with a pH less than 7 is an acid, whereas one that has a pH of more than 7 is a base.

1. Find the pH of the following substances. Round answers to one digit.
2. Determine whether the substance is an acid or a base.
  1. Eggs: $[{\text{H}}^{+}]=1.6\;\times \;{10}^{-8}$ mol/L
  2. Beer: $[{\text{H}}^{+}]=3.16\;\times \;{10}^{-3}$ mol/L
  3. Tomato Juice: $[{\text{H}}^{+}]=7.94\;\times \;{10}^{-5}$ mol/L

**Solution.** i. a. pH = 8 b. Base ii. a. pH = 3 b. Acid iii. a. pH = 4 b. Acid

**76.** **[T]** Iodine-131 is a radioactive substance that decays according to the function $Q(t)={Q}_{0}\cdot  {e}^{-0.08664t},$ where ${Q}_{0}$ is the initial quantity of a sample of the substance and *t* is in days. Determine how long it takes (to the nearest day) for 95% of a quantity to decay.

**77.** **[T]** According to the World Bank, at the end of 2013 ($t=0$
) the U.S. population was 316 million and was increasing according to the following model:

$P(t)=316{e}^{0.0074t},$
where *P* is measured in millions of people and *t* is measured in years after 2013.

1. Based on this model, what will be the population of the United States in 2020?
2. Determine when the U.S. population will be twice what it is in 2013.

**Solution.** a. $~333$ million b. 94 years from 2013, or in 2107

**78.** **[T]** The amount *A* accumulated after 1000 dollars is invested for *t* years at an interest rate of 4% is modeled by the function $A(t)=1000{(1.04)}^{t}.$

1. Find the amount accumulated after 5 years and 10 years.
2. Determine how long it takes for the original investment to triple.

**79.** **[T]** A bacterial colony grown in a lab is known to double in number in 12 hours. Suppose, initially, there are 1000 bacteria present.

1. Use the exponential function $Q={Q}_{0}{e}^{kt}$ to determine the value $k,$ which is the growth rate of the bacteria. Round to four decimal places.
2. Determine approximately how long it takes for 200,000 bacteria to grow.

**Solution.** a. $k\approx 0.0578$ b. $\approx 92$ hours

**80.** **[T]** The rabbit population on a game reserve doubles every 6 months. Suppose there were 120 rabbits initially.

1. Use the exponential function $P={P}_{0}{a}^{t}$ to determine the growth rate constant $a.$ Round to four decimal places.
2. Use the function in part a. to determine approximately how long it takes for the rabbit population to reach 3500.

**81.** **[T]** The 1906 earthquake in San Francisco had a magnitude of 8.3 on the Richter scale. At the same time, in Japan, an earthquake with magnitude 4.9 caused only minor damage. Approximately how much more intense was the San Francisco earthquake than the Japanese earthquake? See the definition of Richter Scale in [Section 1.5](chapter_01.md#15-exponential-and-logarithmic-functions) in this section.

**Solution.** The San Francisco earthquake was ${10}^{3.4}\text{or}\;\approx 2512$ times more intense than the Japanese earthquake.

### Chapter Review Exercises

*True or False*? Justify your answer with a proof or a counterexample.

**1.** A function is always one-to-one.

**2.** $f\circ g=g\circ f,$ assuming *f* and *g* are functions.

**Solution.** False

**3.** A relation that passes the horizontal and vertical line tests is a one-to-one function.

**4.** A relation passing the horizontal line test is a function.

**Solution.** False

For the following problems, state the domain and range of the given functions:

$f={x}^{2}+2x-3,\;g=\ln  (x-5),\;h=\frac{1}{x+4}$

**5.** *h*

**6.** *g*

**Solution.** Domain: $x>5,$ range: all real numbers

**7.** $h\circ f$

**8.** $g\circ f$

**Solution.** Domain: $x>2$ and $x<-4,$ range: all real numbers

Find the degree, *y*-intercept, and zeros for the following polynomial functions.

**9.** $f(x)=2{x}^{2}+9x-5$

**10.** $f(x)={x}^{3}+2{x}^{2}-2x$

**Solution.** Degree of 3, $y$-intercept: 0, zeros: 0, $\sqrt{3}-1,-1-\sqrt{3}$

Simplify the following trigonometric expressions.

**11.** $\frac{{\tan  }^{2}x}{{\sec  }^{2}x}+{\cos  }^{2}x$

**12.** ${\cos  }^{2}x-{\sin  }^{2}x$

**Solution.** $\begin{matrix}{\cos }^{2}x-{\sin }^{2}x=\cos 2x\\=1-2{\sin }^{2}x\\=2{\cos }^{2}x-1\end{matrix}$

Solve the following trigonometric equations on the interval $x=[-2pi,2pi]$ exactly.

**13.** $6{\cos  }^{2}x-3=0$

**14.** ${\sec  }^{2}x-2\;\sec  \;x+1=0$

**Solution.** $0,\pm 2pi$

Solve the following logarithmic equations.

**15.** ${5}^{x}=16$

**16.** ${\log  }_{2}(x+4)=3$

**Solution.** 4

Are the following functions one-to-one over their domain of existence? Does the function have an inverse? If so, find the inverse ${f}^{-1}(x)$ of the function. Justify your answer.

**17.** $f(x)={x}^{2}+2x+1$

**18.** $f(x)=\frac{1}{x}$

**Solution.** One-to-one; yes, the function has an inverse; inverse: ${f}^{-1}(x)=\frac{1}{y}$

For the following problems, determine the largest domain on which the function is one-to-one and find the inverse on that domain.

**19.** $f(x)=\sqrt{9-x}$

**20.** $f(x)={x}^{2}+3x+4$

**Solution.** $x\ge -\frac{3}{2},{f}^{-1}(x)=-\frac{3}{2}+\frac{1}{2}\sqrt{4y-7}$

**21.** A car is racing along a circular track with diameter of 1 mi. A trainer standing in the center of the circle marks his progress every 5 sec. After 5 sec, the trainer has to turn 55° to keep up with the car. How fast is the car traveling?

For the following problems, consider a restaurant owner who wants to sell T-shirts advertising his brand. He recalls that there is a fixed cost and variable cost, although he does not remember the values. He does know that the T-shirt printing company charges `$`440 for 20 shirts and `$`1000 for 100 shirts.

**22.** a. Find the equation $C=f(x)$ that describes the total cost as a function of number of shirts and b. determine how many shirts he must sell to break even if he sells the shirts for `$`10 each.

**Solution.** a. $C(x)=300+7x$ b. 100 shirts

**23.** a. Find the inverse function $x={f}^{-1}(C)$ and describe the meaning of this function. b. Determine how many shirts the owner can buy if he has `$`8000 to spend.

For the following problems, consider the population of Ocean City, New Jersey, which is cyclical by season.

**24.** The population can be modeled by $P(t)=82.5-67.5\;\cos  [(pi\text{/}6)t],$ where $t$ is time in months $(t=0$ represents January 1) and $P$ is population (in thousands). During a year, in what intervals is the population less than 20,000? During what intervals is the population more than 140,000?

**Solution.** The population is less than 20,000 from December 8 through January 23 and more than 140,000 from May 29 through August 2

**25.** In reality, the overall population is most likely increasing or decreasing throughout each year. Let’s reformulate the model as $P(t)=82.5-67.5\;\cos  [(pi\text{/}6)t]+t,$ where $t$ is time in months ($t=0$ represents January 1) and $P$ is population (in thousands). When is the first time the population reaches 200,000?

For the following problems, consider radioactive dating. A human skeleton is found in an archeological dig. Carbon dating is implemented to determine how old the skeleton is by using the equation $y={e}^{rt},$ where $y$ is the ratio of radiocarbon still present in the material, $t$ is the number of years passed, and $r=-0.0001210$ is the decay rate of radiocarbon.

**26.** If the skeleton is expected to be 2000 years old, what percentage of radiocarbon should be present?

**Solution.** 78.51%

**27.** Find the inverse of the carbon-dating equation. What does it mean? If there is 25% radiocarbon, how old is the skeleton?

### Key Terms

- **base** — the number $b$ in the exponential function $f(x)={b}^{x}$ and the logarithmic function $f(x)={\log  }_{b}x$
- **exponent** — the value $x$ in the expression ${b}^{x}$
- **hyperbolic functions** — the functions denoted $\sinh  ,\cosh  ,\tanh  ,\operatorname{csch}  ,\operatorname{sech}  ,$ and $\coth  ,$ which involve certain combinations of ${e}^{x}$ and ${e}^{-x}$
- **inverse hyperbolic functions** — the inverses of the hyperbolic functions where $\cosh$ and $\operatorname{sech}$ are restricted to the domain $[0,\infty );$ each of these functions can be expressed in terms of a composition of the natural logarithm function and an algebraic function
- **natural exponential function** — the function $f(x)={e}^{x}$
- **natural logarithm** — the function $\ln  \;x={\log  }_{e}x$
- **number e** — as $m$ gets larger, the quantity $(1+{(1\text{/}m))}^{m}$ gets closer to some real number; we define that real number to be $e;$ the value of $e$ is approximately $2.718282$

