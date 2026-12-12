# Chapter 4. Differentiation of Functions of Several Variables

## 4.0. Introduction


![Americans use (and lose) millions of golf balls a year, which keeps golf ball manufacturers in business. In this chapter, we study a profit model and learn methods for calculating optimal production levels for a typical golf ball manufacturing company. (credit: modification of work by oatsy40, Flickr)](images/CNX_Calc_Figure_14_00_001.jpg)

In Introduction to Applications of Derivatives, we studied how to determine the maximum and minimum of a function of one variable over a closed interval. This function might represent the temperature over a given time interval, the position of a car as a function of time, or the altitude of a jet plane as it travels from New York to San Francisco. In each of these examples, the function has one independent variable.

Suppose, however, that we have a quantity that depends on more than one variable. For example, temperature can depend on location and the time of day, or a company’s profit model might depend on the number of units sold and the amount of money spent on advertising. In this chapter, we look at a company that produces golf balls. We develop a profit model and, under various restrictions, we find that the optimal level of production and advertising dollars spent determines the maximum possible profit. Depending on the nature of the restrictions, both the method of solution and the solution itself changes (see [Section 4.7](chapter_04.md#47-maximaminima-problems)).

When dealing with a function of more than one independent variable, several questions naturally arise. For example, how do we calculate limits of functions of more than one variable? The definition of *derivative* we used before involved a limit. Does the new definition of derivative involve limits as well? Do the rules of differentiation apply in this context? Can we find relative extrema of functions using derivatives? All these questions are answered in this chapter.


## 4.1. Functions of Several Variables


**Learning Objectives.**

- Recognize a function of two variables and identify its domain and range.
- Sketch a graph of a function of two variables.
- Sketch several traces or level curves of a function of two variables.
- Recognize a function of three or more variables and identify its level surfaces.

Our first step is to explain what a function of more than one variable is, starting with functions of two independent variables. This step includes identifying the domain and range of such functions and learning how to graph them. We also examine ways to relate the graphs of functions in three dimensions to graphs of more familiar planar functions.

### Functions of Two Variables

The definition of a function of two variables is very similar to the definition for a function of one variable. The main difference is that, instead of mapping values of one variable to values of another variable, we map ordered pairs of variables to another variable.

> **Definition.** A *function of two variables* $z=f(x,y)$ maps each ordered pair $(x,y)$ in a subset $D$ of the real plane ${ℝ}^{2}$ to a unique real number $z.$ The set $D$ is called the *domain* of the function. The *range* of $f$ is the set of all real numbers $z$ that has at least one ordered pair $(x,y)\in D$ such that $f(x,y)=z$ as shown in the following figure.

![The domain of a function of two variables consists of ordered pairs $(x,y).$](images/CNX_Calc_Figure_14_01_001.jpg)

Determining the domain of a function of two variables involves taking into account any domain restrictions that may exist. Let’s take a look.

**Example 4.1.** *Domains and Ranges for Functions of Two Variables.* Find the domain and range of each of the following functions:

1. $f(x,y)=3x+5y+2$
2. $g(x,y)=\sqrt{9-{x}^{2}-{y}^{2}}$

**Solution.** 1. This is an example of a linear function in two variables. There are no values or combinations of $x$ and $y$ that cause $f(x,y)$ to be undefined, so the domain of $f$ is ${ℝ}^{2}.$ To determine the range, first pick a value for $z.$ We need to find a solution to the equation $f(x,y)=z,$ or $3x+5y+2=z.$ One such solution can be obtained by first setting $y=0,$ which yields the equation $3x+2=z.$ The solution to this equation is $x=\frac{z-2}{3},$ which gives the ordered pair $(\frac{z-2}{3},0)$ as a solution to the equation $f(x,y)=z$ for any value of $z.$ Therefore, the range of the function is all real numbers, or $ℝ.$
2. For the function $g(x,y)$ to have a real value, the quantity under the square root must be nonnegative:
  $$9-{x}^{2}-{y}^{2}\ge 0.$$
  This inequality can be written in the form
  $${x}^{2}+{y}^{2}\le 9.$$
  Therefore, the domain of $g(x,y)$ is $\{(x,y)\in {ℝ}^{2}|{x}^{2}+{y}^{2}\le 9\}.$ The graph of this set of points can be described as a disk of radius $3$ centered at the origin. The domain includes the boundary circle as shown in the following graph.
  images/CNX_Calc_Figure_14_01_002.jpg
  To determine the range of $g(x,y)=\sqrt{9-{x}^{2}-{y}^{2}}$ we start with a point $({x}_{0},{y}_{0})$ on the boundary of the domain, which is defined by the relation ${x}^{2}+{y}^{2}=9.$ It follows that ${x}_{0}^{2}+{y}_{0}^{2}=9$ and
  $$g({x}_{0},{y}_{0})=\sqrt{9-{x}_{0}^{2}-{y}_{0}^{2}}=\sqrt{9-({x}_{0}^{2}+{y}_{0}^{2})}=\sqrt{9-9}=0.$$
  If ${x}_{0}^{2}+{y}_{0}^{2}=0$ (in other words, ${x}_{0}={y}_{0}=0),$ then
  $$g({x}_{0},{y}_{0})=\sqrt{9-{x}_{0}^{2}-{y}_{0}^{2}}=\sqrt{9-({x}_{0}^{2}+{y}_{0}^{2})}=\sqrt{9-0}=3.$$
  This is the maximum value of the function. Given any value *c* between $0\;\text{and}\;3,$ we can find an entire set of points inside the domain of $g$ such that $g(x,y)=c\text{:}$
  $$\begin{matrix}\sqrt{9-{x}^{2}-{y}^{2}} & = & c\\9-{x}^{2}-{y}^{2} & = & {c}^{2}\\{x}^{2}+{y}^{2} & = & 9-{c}^{2}.\end{matrix}$$
  Because $0<c<3,$ we know $9-{c}^{2}>0.$ The equation ${x}^{2}+{y}^{2}=(9-{c}^{2})$ represents a circle centered at the origin with radius $\sqrt{9-{c}^{2}}.$ For every point $({x}_{0},{y}_{0})$ on this circle, $g({x}_{0},{y}_{0})=c.$ 
  The range of $g$ is $[0,3].$

**Checkpoint 4.1.** Find the domain and range of the function $f(x,y)=\sqrt{36-9{x}^{2}-9{y}^{2}}.$

**Solution.** The domain is the shaded circle defined by the inequality $9{x}^{2}+9{y}^{2}\le 36,$ which has a circle of radius $2$ as its boundary. The range is $[0,6].$

![A circle of radius two with center at the origin. The equation x2 + y2 ≤ 4 is given.](images/CNX_Calc_Figure_14_01_003.jpg)

**Hint.** Determine the set of ordered pairs that do not make the radicand negative.

### Graphing Functions of Two Variables

Suppose we wish to graph the function $z=f(x,y).$ This function has two independent variables $(x\;\text{and}\;y)$ and one dependent variable $(z).$ When graphing a function $y=f(x)$ of one variable, we use the Cartesian plane. We are able to graph any ordered pair $(x,y)$ in the plane, and every point in the plane has an ordered pair $(x,y)$ associated with it. With a function of two variables, each ordered pair $(x,y)$ in the domain of the function is mapped to a real number $z.$ Therefore, the graph of the function $f$ consists of ordered triples $(x,y,z).$ The graph of a function $z=(x,y)$ of two variables is called a *surface*.

To understand more completely the concept of plotting a set of ordered triples to obtain a surface in three-dimensional space, imagine the $(x,y)$ coordinate system laying flat. Then, every point in the domain of the function $f$ has a unique $z\text{-value}$ associated with it. If $z$ is positive, then the graphed point is located above the $\text{xy}\text{-plane,}$ if $z$ is negative, then the graphed point is located below the $\text{xy}\text{-plane}.$ The set of all the graphed points becomes the two-dimensional surface that is the graph of the function $f.$

**Example 4.2.** *Graphing Functions of Two Variables.* Create a graph of each of the following functions:

1. $g(x,y)=\sqrt{9-{x}^{2}-{y}^{2}}$
2. $f(x,y)={x}^{2}+{y}^{2}$

**Solution.** 1. In Example 4.1, we determined that the domain of $g(x,y)=\sqrt{9-{x}^{2}-{y}^{2}}$ is $\{(x,y)\in {ℝ}^{2}|{x}^{2}+{y}^{2}\le 9\}$ and the range is $\{z\in ℝ|0\le z\le 3\}.$ When ${x}^{2}+{y}^{2}=9$ we have $g(x,y)=0.$ Therefore any point on the circle of radius $3$ centered at the origin in the $x,y\text{-plane}$ maps to $z=0$ in ${ℝ}^{3}.$ If ${x}^{2}+{y}^{2}=8,$ then $g(x,y)=1,$ so any point on the circle of radius $2\sqrt{2}$ centered at the origin in the $x,y\text{-plane}$ maps to $z=1$ in ${ℝ}^{3}.$ As ${x}^{2}+{y}^{2}$ gets closer to zero, the value of *z* approaches 3. When ${x}^{2}+{y}^{2}=0,$ then $g(x,y)=3.$ This is the origin in the $x,y\text{-plane}.$ If ${x}^{2}+{y}^{2}$ is equal to any other value between $0\;\text{and}\;9,$ then $g(x,y)$ equals some other constant between $0\;\text{and}\;3.$ The surface described by this function is a hemisphere centered at the origin with radius $3$ as shown in the following graph.
  images/CNX_Calc_Figure_14_01_004.jpg
2. This function also contains the expression ${x}^{2}+{y}^{2}.$ Setting this expression equal to various values starting at zero, we obtain circles of increasing radius. The minimum value of $f(x,y)={x}^{2}+{y}^{2}$ is zero (attained when $x=y=0.).$ When $x=0,$ the function becomes $z={y}^{2},$ and when $y=0,$ then the function becomes $z={x}^{2}.$ These are cross-sections of the graph, and are parabolas. Recall from Introduction to Vectors in Space that the name of the graph of $f(x,y)={x}^{2}+{y}^{2}$ is a *paraboloid*. The graph of $f$ appears in the following graph.
  images/CNX_Calc_Figure_14_01_005.jpg

**Example 4.3.** *Nuts and Bolts.* A profit function for a hardware manufacturer is given by

$$f(x,y)=16-{(x-3)}^{2}-{(y-2)}^{2},$$

where $x$ is the number of nuts sold per month (measured in thousands) and $y$ represents the number of bolts sold per month (measured in thousands). Profit is measured in thousands of dollars. Sketch a graph of this function.

**Solution.** This function is a polynomial function in two variables. The domain of $f$ consists of $(x,y)$ coordinate pairs that yield a nonnegative profit:

$$\begin{matrix}16-{(x-3)}^{2}-{(y-2)}^{2}\ge 0\\{(x-3)}^{2}+{(y-2)}^{2}\le 16.\end{matrix}$$

This is a disk of radius $4$ centered at $(3,2).$ A further restriction is that both $x\;\text{and}\;y$ must be nonnegative. When $x=3$ and $y=2,$ $f(x,y)=16.$ Note that it is possible for either value to be a noninteger; for example, it is possible to sell $2.5$ thousand nuts in a month. The domain, therefore, contains thousands of points, so we can consider all points within the disk. For any $z<16,$ we can solve the equation $f(x,y)=z\text{:}$

$$\begin{matrix}\\16-{(x-3)}^{2}-{(y-2)}^{2} & = & z\\{(x-3)}^{2}+{(y-2)}^{2} & = & 16-z.\end{matrix}$$

Since $z<16,$ we know that $16-z>0,$ so the previous equation describes a circle with radius $\sqrt{16-z}$ centered at the point $(3,2).$ Therefore. the range of $f(x,y)$ is $\{z\in ℝ|z\le 16\}.$ The graph of $f(x,y)$ is also a paraboloid, and this paraboloid points downward as shown.

![The graph of the given function of two variables is also a paraboloid.](images/CNX_Calc_Figure_14_01_006.jpg)

### Level Curves

If hikers walk along rugged trails, they might use a topographical map that shows how steeply the trails change. A topographical map contains curved lines called *contour lines*. Each contour line corresponds to the points on the map that have equal elevation (Figure 4.6). A level curve of a function of two variables $f(x,y)$ is completely analogous to a contour line on a topographical map.

![(a) A topographical map of Devil’s Tower, Wyoming. Lines that are close together indicate very steep terrain. (b) A perspective photo of Devil’s Tower shows just how steep its sides are. Notice the top of the tower has the same shape as the center of the topographical map.](images/CNX_Calc_Figure_14_01_007.jpg)

> **Definition.** Given a function $f(x,y)$ and a number $c$ in the range of $f,\;\text{a}$ *level curve of a function of two variables* for the value $c$ is defined to be the set of points satisfying the equation $f(x,y)=c.$

Returning to the function $g(x,y)=\sqrt{9-{x}^{2}-{y}^{2}},$ we can determine the level curves of this function. The range of $g$ is the closed interval $[0,3].$ First, we choose any number in this closed interval—say, $c=2.$ The level curve corresponding to $c=2$ is described by the equation

$$\sqrt{9-{x}^{2}-{y}^{2}}=2.$$

To simplify, square both sides of this equation:

$$9-{x}^{2}-{y}^{2}=4.$$

Now, multiply both sides of the equation by $-1$ and add $9$ to each side:

$${x}^{2}+{y}^{2}=5.$$

This equation describes a circle centered at the origin with radius $\sqrt{5}.$ Using values of $c$ between $0\;\text{and}\;3$ yields other circles also centered at the origin. If $c=3,$ then the circle has radius $0,$ so it consists solely of the origin. Figure 4.7 is a graph of the level curves of this function corresponding to $c=0,1,2,\;\text{and}\;3.$ Note that in the previous derivation it may be possible that we introduced extra solutions by squaring both sides. This is not the case here because the range of the square root function is nonnegative.

![Level curves of the function $g(x,y)=\sqrt{9-{x}^{2}-{y}^{2}},$ using $c=0,1,2,$ and $3$ $(c=3$ corresponds to the origin).](images/CNX_Calc_Figure_14_01_008.jpg)

A graph of the various level curves of a function is called a *contour map*.

**Example 4.4.** *Making a Contour Map.* Given the function $f(x,y)=\sqrt{8+8x-4y-4{x}^{2}-{y}^{2}},$ find the level curve corresponding to $c=0.$ Then create a contour map for this function. What are the domain and range of $f?$

**Solution.** To find the level curve for $c=0,$ we set $f(x,y)=0$ and solve. This gives

$$0=\sqrt{8+8x-4y-4{x}^{2}-{y}^{2}}.$$

We then square both sides and multiply both sides of the equation by $-1\text{:}$

$$4{x}^{2}+{y}^{2}-8x+4y-8=0.$$

Now, we rearrange the terms, putting the $x$ terms together and the $y$ terms together, and add $8$ to each side:

$$4{x}^{2}-8x+{y}^{2}+4y=8.$$

Next, we group the pairs of terms containing the same variable in parentheses, and factor $4$ from the first pair:

$$4({x}^{2}-2x)+({y}^{2}+4y)=8.$$

Then we complete the square in each pair of parentheses and add the correct value to the right-hand side:

$$4({x}^{2}-2x+1)+({y}^{2}+4y+4)=8+4(1)+4.$$

Next, we factor the left-hand side and simplify the right-hand side:

$$4{(x-1)}^{2}+{(y+2)}^{2}=16.$$

Last, we divide both sides by $16\text{:}$

$$\frac{{(x-1)}^{2}}{4}+\frac{{(y+2)}^{2}}{16}=1.$$

This equation describes an ellipse centered at $(1,-2).$ The graph of this ellipse appears in the following graph.

![Level curve of the function $f(x,y)=\sqrt{8+8x-4y-4{x}^{2}-{y}^{2}}$ corresponding to $c=0.$](images/CNX_Calc_Figure_14_01_009.jpg)

We can repeat the same derivation for values of $c$ less than $4.$ Then, Section 4.1 becomes

$$\frac{4{(x-1)}^{2}}{16-{c}^{2}}+\frac{{(y+2)}^{2}}{16-{c}^{2}}=1$$

for an arbitrary value of $c.$ Figure 4.9 shows a contour map for $f(x,y)$ using the values $c=0,1,2,\;\text{and}\;3.$ When $c=4,$ the level curve is the point $(1,-2).$

![Contour map for the function $f(x,y)=\sqrt{8+8x-4y-4{x}^{2}-{y}^{2}}$ using the values $c=0,1,2,3,\text{and}\;4.$](images/CNX_Calc_Figure_14_01_010.jpg)

$\begin{matrix}\text{Domain:}\left( x,y \right) \text{inside the ellipse} \frac{{(\mathrm{x}-1)}^{2}}{4}+\frac{{(\mathrm{y}+2)}^{2}}{16}=1\\\text{Range:} [0,4)\end{matrix}$

**Checkpoint 4.2.** Find and graph the level curve of the function $g(x,y)={x}^{2}+{y}^{2}-6x+2y$ corresponding to $c=15.$

**Solution.** The equation of the level curve can be written as ${(x-3)}^{2}+{(y+1)}^{2}=25,$ which is a circle with radius $5$ centered at $(3,-1).$

![An circle of radius 5 with center (3, –1).](images/CNX_Calc_Figure_14_01_011.jpg)

**Hint.** First, set $g(x,y)=15$ and then complete the square.

Another useful tool for understanding the *graph of a function of two variables* is called a vertical trace. Level curves are always graphed in the $xy\text{-plane,}$ but as their name implies, vertical traces are graphed in the $xz$- or $yz\text{-planes.}$

> **Definition.** Consider a function $z=f(x,y)$ with domain $D\subseteq {ℝ}^{2}.$ A *vertical trace* of the function can be either the set of points that solves the equation $f(a,y)=z$ for a given constant $x=a$ or $f(x,b)=z$ for a given constant $y=b.$

**Example 4.5.** *Finding Vertical Traces.* Find vertical traces for the function $f(x,y)=\sin  \;x\;\cos  \;y$ corresponding to $x=-\frac{pi}{4},0,\;\text{and}\;\frac{pi}{4},$ and $y=-\frac{pi}{4},0,\;\text{and}\;\frac{pi}{4}.$

**Solution.** First set $x=-\frac{pi}{4}$ in the equation $z=\sin  \;x\;\cos  \;y\text{:}$

$$z=\sin  (-\frac{pi}{4})\cos  \;y=-\frac{\sqrt{2}\;\cos  \;y}{2}\approx -0.7071\;\cos  \;y.$$

This describes a cosine graph in the plane $x=-\frac{pi}{4}.$ The other values of $z$ appear in the following table.

| $c$ | *Vertical Trace for* $x=c$ |
|---|---|
| $-\frac{pi}{4}$ | $z=-\frac{\sqrt{2}\;\cos  \;y}{2}$ |
| $0$ | $z=0$ |
| $\frac{pi}{4}$ | $z=\frac{\sqrt{2}\;\cos  \;y}{2}$ |

In a similar fashion, we can substitute the $y\text{-values}$ in the equation $f(x,y)$ to obtain the traces in the $yz\text{-plane,}$ as listed in the following table.

| $d$ | *Vertical Trace for* $y=d$ |
|---|---|
| $-\frac{pi}{4}$ | $z=\frac{\sqrt{2}\;\sin  \;x}{2}$ |
| $0$ | $z=\sin  \;x$ |
| $\frac{pi}{4}$ | $z=\frac{\sqrt{2}\;\sin  \;x}{2}$ |

The three traces in the $xz\text{-plane}$ are cosine functions; the three traces in the $yz\text{-plane}$ are sine functions. These curves appear in the intersections of the surface with the planes $x=-\frac{pi}{4},x=0,x=\frac{pi}{4}$ and $y=-\frac{pi}{4},y=0,y=\frac{pi}{4}$ as shown in the following figure.

![Vertical traces of the function $f(x,y)$ are cosine curves in the $xz\text{-planes}$ (a) and sine curves in the $yz\text{-planes}$ (b).](images/CNX_Calc_Figure_14_01_014.jpg)

**Checkpoint 4.3.** Determine the equation of the vertical trace of the function $g(x,y)=-{x}^{2}-{y}^{2}+2x+4y-1$ corresponding to $y=3,$ and describe its graph.

**Solution.** $z=3-{(x-1)}^{2}.$ This function describes a parabola opening downward in the plane $y=3.$

**Hint.** Set $y=3$ in the equation $z=-{x}^{2}-{y}^{2}+2x+4y-1$ and complete the square.

Functions of two variables can produce some striking-looking surfaces. The following figure shows two examples.

![Examples of surfaces representing functions of two variables: (a) a combination of a power function and a sine function and (b) a combination of trigonometric, exponential, and logarithmic functions.](images/CNX_Calc_Figure_14_01_015.jpg)

### Functions of More Than Two Variables

So far, we have examined only functions of two variables. However, it is useful to take a brief look at functions of more than two variables. Two such examples are

$$f(x,y,z)={x}^{2}-2xy+{y}^{2}+3yz-{z}^{2}+4x-2y+3x-6\;\text{(a polynomial in three variables)}$$

and

$$g(x,y,t)=({x}^{2}-4xy+{y}^{2})\sin  \;t-(3x+5y)\cos  \;t.$$

In the first function, $(x,y,z)$ represents a point in space, and the function $f$ maps each point in space to a fourth quantity, such as temperature or wind speed. In the second function, $(x,y)$ can represent a point in the plane, and $t$ can represent time. The function might map a point in the plane to a third quantity (for example, pressure) at a given time $t.$ The method for finding the domain of a function of more than two variables is analogous to the method for functions of one or two variables.

**Example 4.6.** *Domains for Functions of Three Variables.* Find the domain of each of the following functions:

1. $f(x,y,z)=\frac{3x-4y+2z}{\sqrt{9-{x}^{2}-{y}^{2}-{z}^{2}}}$
2. $g(x,y,t)=\frac{\sqrt{2t-4}}{{x}^{2}-{y}^{2}}$

**Solution.** 1. For the function $f(x,y,z)=\frac{3x-4y+2z}{\sqrt{9-{x}^{2}-{y}^{2}-{z}^{2}}}$ to be defined (and be a real value), two conditions must hold:
  1. The denominator cannot be zero.
  2. The radicand cannot be negative.
  Combining these conditions leads to the inequality
  $$9-{x}^{2}-{y}^{2}-{z}^{2}>0.$$
  Moving the variables to the other side and reversing the inequality gives the domain as
  $$\text{domain}(f)=\{(x,y,z)\in {ℝ}^{3}|{x}^{2}+{y}^{2}+{z}^{2}<9\},$$
  which describes a ball of radius $3$ centered at the origin. (*Note*: The surface of the ball is not included in this domain.)
2. For the function $g(x,y,t)=\frac{\sqrt{2t-4}}{{x}^{2}-{y}^{2}}$ to be defined (and be a real value), two conditions must hold:
  1. The radicand cannot be negative.
  2. The denominator cannot be zero.
  Since the radicand cannot be negative, this implies $2t-4\ge 0,$ and therefore that $t\ge 2.$ Since the denominator cannot be zero, ${x}^{2}-{y}^{2}\ne 0,$ or ${x}^{2}\ne {y}^{2},$ Which can be rewritten as $y\ne \pm x$, which are the equations of two lines passing through the origin. Therefore, the domain of $g$ is
  $$\text{domain}(g)=\{(x,y,t)|y\ne \pm x,t\ge 2\}.$$

**Checkpoint 4.4.** Find the domain of the function $h(x,y,t)=(3t-6)\sqrt{y-4{x}^{2}+4}.$

**Solution.** $\text{domain}(h)=\{(x,y,t)\in {ℝ}^{3}|y\ge 4{x}^{2}-4\}$

**Hint.** Check for values that make radicands negative or denominators equal to zero.

Functions of two variables have level curves, which are shown as curves in the $xy\text{-plane.}$ However, when the function has three variables, the curves become surfaces, so we can define level surfaces for functions of three variables.

> **Definition.** Given a function $f(x,y,z)$ and a number $c$ in the range of $f,$ a *level surface of a function of three variables* is defined to be the set of points satisfying the equation $f(x,y,z)=c.$

**Example 4.7.** *Finding a Level Surface.* Find the level surface for the function $f(x,y,z)=4{x}^{2}+9{y}^{2}-{z}^{2}$ corresponding to $c=1.$

**Solution.** The level surface is defined by the equation $4{x}^{2}+9{y}^{2}-{z}^{2}=1.$ This equation describes a hyperboloid of one sheet as shown in the following figure.

![A hyperboloid of one sheet with some of its level surfaces.](images/CNX_Calc_Figure_14_01_013.jpg)

**Checkpoint 4.5.** Find an equation of the level surface of the function

$$g(x,y,z)={x}^{2}+{y}^{2}+{z}^{2}-2x+4y-6z$$

corresponding to $c=2,$ and describe the surface, if possible.

**Solution.** ${(x-1)}^{2}+{(y+2)}^{2}+{(z-3)}^{2}=16$ describes a sphere of radius $4$ centered at the point $(1,-2,3).$

**Hint.** Set $g(x,y,z)=c$ and complete the square.

### Key Concepts

- The graph of a function of two variables is a surface in ${ℝ}^{3}$ and can be studied using level curves and vertical traces.
- A set of level curves is called a contour map.

### Key Equations

|  |  |
|---|---|
| **Vertical trace** | $f(a,y)=z$ $x=a$ $f(x,b)=z$ $y=b$ |
| **Level surface of a function of three variables** | $f(x,y,z)=c$ |

### Exercises

For the following exercises, evaluate each function at the indicated values.

**1.** $W(x,y)=4{x}^{2}+{y}^{2}.$ Find $W(2,-1),$ $W(-3,6).$

**Solution.** $17,72$

**2.** $W(x,y)=4{x}^{2}+{y}^{2}.$ Find $W(2+h,3+h).$

**3.** The volume of a right circular cylinder is calculated by a function of two variables, $V(x,y)=pi{x}^{2}y,$ where $x$ is the radius of the right circular cylinder and $y$ represents the height of the cylinder. Evaluate $V(2,5)$ and explain what this means.

**Solution.** $20pi.$ This is the volume when the radius is $2$ and the height is $5.$

**4.** An oxygen tank is constructed of a right cylinder of height $y$ and radius $x$ with two hemispheres of radius $x$ mounted on the top and bottom of the cylinder. Express the volume of the tank as a function of two variables, $x\;\text{and}\;y,$ find $V(10,2),$ and explain what this means.

For the following exercises, find the domain of the function.

**5.** $V(x,y)=4{x}^{2}+{y}^{2}$

**Solution.** All points in the $xy\text{-plane}$

**6.** $f(x,y)=\sqrt{{x}^{2}+{y}^{2}-4}$

**7.** $f(x,y)=4\;\ln  ({y}^{2}-x)$

**Solution.** $x<{y}^{2}$

**8.** $g(x,y)=\sqrt{16-4{x}^{2}-{y}^{2}}$

**9.** $z(x,y)={y}^{2}-{x}^{2}$

**Solution.** All real ordered pairs in the $xy\text{-plane}$ of the form $(a,b)$

**10.** $f(x,y)=\frac{y+2}{{x}^{2}}$

Find the range of the functions.

**11.** $g(x,y)=\sqrt{16-4{x}^{2}-{y}^{2}}$

**Solution.** $\{z|0\le z\le 4\}$

**12.** $V(x,y)=4{x}^{2}+{y}^{2}$

**13.** $z={y}^{2}-{x}^{2}$

**Solution.** The set $ℝ$

For the following exercises, find the level curves of each function at the indicated value of $c$ to visualize the given function.

**14.** $z(x,y)={y}^{2}-{x}^{2},$ $c=1$

**15.** $z(x,y)={y}^{2}-{x}^{2},$ $c=4$

**Solution.** ${y}^{2}-{x}^{2}=4,$ a hyperbola

**16.** $g(x,y)={x}^{2}+{y}^{2};c=4,c=9$

**17.** $g(x,y)=4-x-y;c=0,4$

**Solution.** $4=x+y,$ a line; $x+y=0,$ line through the origin

**18.** $f(x,y)=xy;c=1;c=-1$

**19.** $h(x,y)=2x-y;c=0,-2,2$

**Solution.** $\begin{matrix}2x-y=0, & 2x-y=-2\end{matrix},2x-y=2;$ three lines

**20.** $f(x,y)={x}^{2}-y;c=1,2$

**21.** $g(x,y)=\frac{x}{x+y};c=-1,0,2$

**Solution.** $\frac{x}{x+y}=-1,\frac{x}{x+y}=0,\frac{x}{x+y}=2$

**22.** $g(x,y)={x}^{3}-y;c=-1,0,2$

**23.** $g(x,y)={e}_{}^{xy};c=\frac{1}{2},3$

**Solution.** $\begin{matrix}{e}^{xy}=\frac{1}{2}, & {e}^{xy}=3\end{matrix}$

**24.** $f(x,y)={x}^{2};c=4,9$

**25.** $f(x,y)=xy-x;c=-2,0,2$

**Solution.** $\begin{matrix}xy-x=-2, & xy-x=0,\end{matrix}xy-x=2$

**26.** $h(x,y)=\ln  ({x}^{2}+{y}^{2});c=-1,0,1$

**27.** $g(x,y)=\ln  (\frac{y}{{x}^{2}});c=-2,0,2$

**Solution.** $\begin{matrix}{e}^{-2}{x}^{2}=y, & y={x}^{2},y={e}^{2}{x}^{2}\end{matrix}$

**28.** $z=f(x,y)=\sqrt{{x}^{2}+{y}^{2}},$ $c=3$

**29.** $f(x,y)=\frac{y+2}{{x}^{2}},$ $c=$ any constant

**Solution.** The level curves are parabolas of the form $y=c{x}^{2}-2.$

For the following exercises, find the vertical traces of the functions at the indicated values of $x$ and *y*, and plot the traces.

**30.** $z=4-x-y;x=2$

**31.** $f(x,y)=3x+{y}^{3},x=1$

**Solution.** $z=3+{y}^{3},$ a curve in the $zy\text{-plane}$ with rulings parallel to the $x\text{-axis}$

![A planar version of the function y3 + 3 with results in the z axis and nothing mattering from the x axis.](images/CNX_Calc_Figure_14_01_202.jpg)

**32.** $z=\cos  \sqrt{{x}^{2}+{y}^{2}}$ $x=1$

Find the domain of the following functions.

**33.** $z=\sqrt{100-4{x}^{2}-25{y}^{2}}$

**Solution.** $\frac{{x}^{2}}{25}+\frac{{y}^{2}}{4}\le 1$

**34.** $z=\ln  (x-{y}^{2})$

**35.** $f(x,y,z)=\frac{1}{\sqrt{36-4{x}^{2}-9{y}^{2}-{z}^{2}}}$

**Solution.** $\frac{{x}^{2}}{9}+\frac{{y}^{2}}{4}+\frac{{z}^{2}}{36}<1$

**36.** $f(x,y,z)=\sqrt{49-{x}^{2}-{y}^{2}-{z}^{2}}$

**37.** $f(x,y,z)=\sqrt[3]{16-{x}^{2}-{y}^{2}-{z}^{2}}$

**Solution.** All points in $xyz\text{-space}$

**38.** $f(x,y)=\cos  \sqrt{{x}^{2}+{y}^{2}}$

For the following exercises, plot a graph of the function.

**39.** $z=f(x,y)=\sqrt{{x}^{2}+{y}^{2}}$

**Solution.**

![An upward facing, gently increasing paraboloid.](images/CNX_Calc_Figure_14_01_204.jpg)

**40.** $z={x}^{2}+{y}^{2}$

**41.** Use technology to graph $z={x}^{2}y.$

**Solution.**

![A twisted plane with corners at (1, –1, –1), (–1, –1, –1), (–1, 1, 0.5), and (1, 1, 0.5).](images/CNX_Calc_Figure_14_01_206.jpg)

Sketch the following by finding the level curves. Verify the graph using technology.

**42.** $f(x,y)=\sqrt{4-{x}^{2}-{y}^{2}}$

**43.** $f(x,y)=2-\sqrt{{x}^{2}+{y}^{2}}$

**Solution.**

![A downward facing, gently decreasing paraboloid.](images/CNX_Calc_Figure_14_01_208.jpg)

**44.** $z=1+{e}^{-{x}^{2}-{y}^{2}}$

**45.** $z=\cos  \sqrt{{x}^{2}+{y}^{2}}$

**Solution.**

![A hemisphere in the center with edges then swooping up at the four corners.](images/CNX_Calc_Figure_14_01_210.jpg)

**46.** $z={y}^{2}-{x}^{2}$

**47.** Describe the contour lines for several values of $c$ for $z={x}^{2}+{y}^{2}-2x-2y.$

**Solution.** The contour lines are circles.

Find the level surface for the functions of three variables and describe it.

**48.** $w(x,y,z)=x-2y+z,c=4$

**49.** $w(x,y,z)={x}^{2}+{y}^{2}+{z}^{2},c=9$

**Solution.** ${x}^{2}+{y}^{2}+{z}^{2}=9,$ a sphere of radius $3$

**50.** $w(x,y,z)={x}^{2}+{y}^{2}-{z}^{2},c=-4$

**51.** $w(x,y,z)={x}^{2}+{y}^{2}-{z}^{2},c=4$

**Solution.** ${x}^{2}+{y}^{2}-{z}^{2}=4,$ a hyperboloid of one sheet

**52.** $w(x,y,z)=9{x}^{2}-4{y}^{2}+36{z}^{2},c=0$

For the following exercises, find an equation of the level curve of $f$ that contains the point $P.$

**53.** $f(x,y)=1-4{x}^{2}-{y}^{2},P(0,1)$

**Solution.** $4{x}^{2}+{y}^{2}=1,$

**54.** $g(x,y)={y}^{2}\arctan  \;x,P(1,2)$

**55.** $g(x,y)={e}^{xy}({x}^{2}+{y}^{2}),P(1,0)$

**Solution.** $1={e}^{xy}({x}^{2}+{y}^{2})$

**56.** The strength $E$ of an electric field at point $(x,y,z)$ resulting from an infinitely long charged wire lying along the $z\text{-axis}$ is given by $E(x,y,z)=k\text{/}\sqrt{{x}^{2}+{y}^{2}},$ where $k$ is a positive constant. For simplicity, let $k=1$ and find the equations of the level surfaces for $E=10\;\text{and}\;E=100.$

**57.** A thin plate made of iron is located in the $xy\text{-plane.}$ The temperature $T$ in degrees Celsius at a point $P(x,y)$ is inversely proportional to the square of its distance from the origin. Express $T$ as a function of $x\;\text{and}\;y.$

**Solution.** $T(x,y)=\frac{k}{{x}^{2}+{y}^{2}}$

**58.** Refer to the preceding problem. Using the temperature function found there, determine the proportionality constant if the temperature at point $P(1,2)\;is\;50^\circ \text{C}.$ Use this constant to determine the temperature at point $Q(3,4).$

**59.** Refer to the preceding problem. Find the level curves for $T=40^\circ \text{C and}\;T=100^\circ \text{C},$ and describe what the level curves represent.

**Solution.** ${x}^{2}+{y}^{2}=\frac{k}{40},$ ${x}^{2}+{y}^{2}=\frac{k}{100}.$ The level curves represent circles of radii $\sqrt{10k}\text{/}20$ and $\sqrt{k}\text{/}10$

### Key Terms

- **contour map** — a plot of the various level curves of a given function $f(x,y)$
- **function of two variables** — a function $z=f(x,y)$ that maps each ordered pair $(x,y)$ in a subset $D$ of ${ℝ}^{2}$ to a unique real number $z$
- **graph of a function of two variables** — a set of ordered triples $(x,y,z)$ that satisfies the equation $z=f(x,y)$ plotted in three-dimensional Cartesian space
- **level curve of a function of two variables** — the set of points satisfying the equation $f(x,y)=c$ for some real number $c$ in the range of $f$
- **level surface of a function of three variables** — the set of points satisfying the equation $f(x,y,z)=c$ for some real number $c$ in the range of $f$
- **surface** — the graph of a function of two variables, $z=f(x,y)$
- **vertical trace** — the set of ordered triples $(c,y,z)$ that solves the equation $f(c,y)=z$ for a given constant $x=c$ or the set of ordered triples $(x,d,z)$ that solves the equation $f(x,d)=z$ for a given constant $y=d$


## 4.2. Limits and Continuity


**Learning Objectives.**

- Calculate the limit of a function of two variables.
- Learn how a function of two variables can approach different values at a boundary point, depending on the path of approach.
- State the conditions for continuity of a function of two variables.
- Verify the continuity of a function of two variables at a point.
- Calculate the limit of a function of three or more variables and verify the continuity of the function at a point.

We have now examined functions of more than one variable and seen how to graph them. In this section, we see how to take the limit of a function of more than one variable, and what it means for a function of more than one variable to be continuous at a point in its domain. It turns out these concepts have aspects that just don’t occur with functions of one variable.

### Limit of a Function of Two Variables

Recall from The Limit of a Function the definition of a limit of a function of one variable:

Let $f(x)$ be defined for all $x\ne a$ in an open interval containing $a.$ Let $L$ be a real number. Then

$$\lim_{x\to a}f(x)=L$$

if for every $epsilon>0,$ there exists a $delta>0,$ such that if $0<|x-a|<delta$ for all $x$ in the domain of $f,$ then

$$|f(x)-L|<epsilon.$$

Before we can adapt this definition to define a limit of a function of two variables, we first need to see how to extend the idea of an open interval in one variable to an open interval in two variables.

> **Definition.** Consider a point $(a,b)\in {ℝ}^{2}.$ A *$delta$ disk* centered at point $(a,b)$ is defined to be an open disk of radius $delta$ centered at point $(a,b)$—that is,
> $$\{(x,y)\in {ℝ}^{2}|{(x-a)}^{2}+{(y-b)}^{2}<{delta}^{2}\}$$
> as shown in the following graph.

![A $delta$ disk centered around the point $(2,1).$](images/CNX_Calc_Figure_14_02_001.jpg)

The idea of a $delta$ disk appears in the definition of the limit of a function of two variables. If $delta$ is small, then all the points $(x,y)$ in the $delta$ disk are close to $(a,b).$ This is completely analogous to $x$ being close to $a$ in the definition of a limit of a function of one variable. In one dimension, we express this restriction as

$$a-delta<x<a+delta.$$

In more than one dimension, we use a $delta$ disk.

> **Definition.** Let $f$ be a function of two variables, $x$ and $y.$ The limit of $f(x,y)$ as $(x,y)$ approaches $(a,b)$ is $L,$ written
> $$\lim_{(x,y)\to (a,b)}f(x,y)=L$$
> if for each $epsilon>0$ there exists a small enough $delta>0$ such that for all points $(x,y)$ in a $delta$ disk around $(a,b),$ except possibly for $(a,b)$ itself, the value of $f(x,y)$ is no more than $epsilon$ away from $L$ (Figure 4.14). Using symbols, we write the following: For any $epsilon>0,$ there exists a number $delta>0$ such that
> $$|f(x,y)-L|<epsilon\;\text{whenever}\;0<\sqrt{{(x-a)}^{2}+{(y-b)}^{2}}<delta.$$

![The limit of a function involving two variables requires that $f(x,y)$ be within $epsilon$ of $L$ whenever $(x,y)$ is within $delta$ of $(a,b).$ The smaller the value of $epsilon,$ the smaller the value of $delta.$](images/CNX_Calc_Figure_14_02_002.jpg)

Proving that a limit exists using the definition of a limit of a function of two variables can be challenging. Instead, we use the following theorem, which gives us shortcuts to finding limits. The formulas in this theorem are an extension of the formulas in the limit laws theorem in The Limit Laws.

> **Limit laws for functions of two variables.** Let $f(x,y)$ and $g(x,y)$ be defined for all $(x,y)\ne (a,b)$ in a neighborhood around $(a,b),$ and assume the neighborhood is contained completely inside the domain of $f.$ Assume that $L$ and $M$ are real numbers such that $\lim_{(x,y)\to (a,b)}f(x,y)=L$ and $\lim_{(x,y)\to (a,b)}g(x,y)=M,$ and let $c$ be a constant. Then each of the following statements holds:
> **Constant Law:**
> $$\lim_{(x,y)\to (a,b)}c=c$$
> **Identity Laws:**
> $$\lim_{(x,y)\to (a,b)}x=a$$
> $$\lim_{(x,y)\to (a,b)}y=b$$
> **Sum Law:**
> $$\lim_{(x,y)\to (a,b)}(f(x,y)+g(x,y))=L+M$$
> **Difference Law:**
> $$\lim_{(x,y)\to (a,b)}(f(x,y)-g(x,y))=L-M$$
> **Constant Multiple Law:**
> $$\lim_{(x,y)\to (a,b)}(cf(x,y))=cL$$
> **Product Law:**
> $$\lim_{(x,y)\to (a,b)}(f(x,y)g(x,y))=LM$$
> **Quotient Law:**
> $$\lim_{(x,y)\to (a,b)}\frac{f(x,y)}{g(x,y)}=\frac{L}{M}\;\text{for}\;M\ne 0$$
> **Power Law:**
> $$\lim_{(x,y)\to (a,b)}{(f(x,y))}^{n}={L}^{n}$$
> for any positive integer $n.$
> **Root Law:**
> $$\lim_{(x,y)\to (a,b)}\sqrt[n]{f(x,y)}=\sqrt[n]{L}$$
> for all $L$ if $n$ is odd and positive, and for $L\ge 0$ if $n$ is even and positive provided that $f(x,y)\ge 0$ for all $(x,y)\ne (a,b)$ in neighborhood of $(a,b)$.

The proofs of these properties are similar to those for the limits of functions of one variable. We can apply these laws to finding limits of various functions.

**Example 4.8.** *Finding the Limit of a Function of Two Variables.* Find each of the following limits:

1. $\lim_{(x,y)\to (2,-1)}({x}^{2}-2xy+3{y}^{2}-4x+3y-6)$
2. $\lim_{(x,y)\to (2,-1)}\frac{2x+3y}{4x-3y}$

**Solution.** 1. First use the sum and difference laws to separate the terms:
  $$\begin{matrix}\\\lim_{(x,y)\to (2,-1)}({x}^{2}-2xy+3{y}^{2}-4x+3y-6)\\=(\lim_{(x,y)\to (2,-1)}{x}^{2})-(\lim_{(x,y)\to (2,-1)}2xy)+(\lim_{(x,y)\to (2,-1)}3{y}^{2})-(\lim_{(x,y)\to (2,-1)}4x)\\\;+(\lim_{(x,y)\to (2,-1)}3y)-(\lim_{(x,y)\to (2,-1)}6).\end{matrix}$$
  Next, use the constant multiple law on the second, third, fourth, and fifth limits:
  $$\begin{matrix}\\\\=(\lim_{(x,y)\to (2,-1)}{x}^{2})-2(\lim_{(x,y)\to (2,-1)}xy)+3(\lim_{(x,y)\to (2,-1)}{y}^{2})-4(\lim_{(x,y)\to (2,-1)}x)\\\;+3(\lim_{(x,y)\to (2,-1)}y)-\lim_{(x,y)\to (2,-1)}6.\end{matrix}$$
  Now, use the power law on the first and third limits, and the product law on the second limit:
  $$\begin{matrix}\\\\\\={(\lim_{(x,y)\to (2,-1)}x)}^{2}-2(\lim_{(x,y)\to (2,-1)}x)(\lim_{(x,y)\to (2,-1)}y)+3{(\lim_{(x,y)\to (2,-1)}y)}^{2}\\\;-4(\lim_{(x,y)\to (2,-1)}x)+3(\lim_{(x,y)\to (2,-1)}y)-\lim_{(x,y)\to (2,-1)}6.\end{matrix}$$
  Last, use the identity laws on the first six limits and the constant law on the last limit: 
                  $\begin{matrix}\lim_{(x,y)\to (2,-1)}({x}^{2}-2xy+3{y}^{2}-4x+3y-6) & ={(2)}^{2}-2(2)(-1)+3{(-1)}^{2}-4(2)+3(-1)-6\\ & =-6.\end{matrix}$
2. Before applying the quotient law, we need to verify that the limit of the denominator is nonzero. Using the difference law, constant multiple law, and identity law,
  $$\begin{matrix}\lim_{(x,y)\to (2,-1)}(4x-3y) & =\lim_{(x,y)\to (2,-1)}4x-\lim_{(x,y)\to (2,-1)}3y\\ & =4(\lim_{(x,y)\to (2,-1)}x)-3(\lim_{(x,y)\to (2,-1)}y)\\ & =4(2)-3(-1)=11.\end{matrix}$$
  Since the limit of the denominator is nonzero, the quotient law applies. We now calculate the limit of the numerator using the difference law, constant multiple law, and identity law:
  $$\begin{matrix}\lim_{(x,y)\to (2,-1)}(2x+3y) & =\lim_{(x,y)\to (2,-1)}2x+\lim_{(x,y)\to (2,-1)}3y\\ & =2(\lim_{(x,y)\to (2,-1)}x)+3(\lim_{(x,y)\to (2,-1)}y)\\ & =2(2)+3(-1)\\ & =1.\end{matrix}$$
  Therefore, according to the quotient law we have
  $$\lim_{(x,y)\to (2,-1)}\frac{2x+3y}{4x-3y}=\frac{\lim_{(x,y)\to (2,-1)}(2x+3y)}{\lim_{(x,y)\to (2,-1)}(4x-3y)}=\frac{1}{11}.$$

**Checkpoint 4.6.** Evaluate the following limit:

$$\lim_{(x,y)\to (5,-2)}\sqrt[3]{\frac{{x}^{2}-y}{{y}^{2}+x-1}}.$$

**Solution.** $\lim_{(x,y)\to (5,-2)}\sqrt[3]{\frac{{x}^{2}-y}{{y}^{2}+x-1}}=\frac{3}{2}$

**Hint.** Use the limit laws.

Since we are taking the limit of a function of two variables, the point $(a,b)$ is in ${ℝ}^{2},$ and it is possible to approach this point from an infinite number of directions. Sometimes when calculating a limit, the answer varies depending on the path taken toward $(a,b).$ If this is the case, then the limit fails to exist. In other words, the limit must be unique, regardless of path taken.

**Example 4.9.** *Limits That Fail to Exist.* Show that neither of the following limits exist:

1. $\lim_{(x,y)\to (0,0)}\frac{2xy}{3{x}^{2}+{y}^{2}}$
2. $\lim_{(x,y)\to (0,0)}\frac{4x{y}^{2}}{{x}^{2}+3{y}^{4}}$

**Solution.** 1. The domain of the function $f(x,y)=\frac{2xy}{3{x}^{2}+{y}^{2}}$ consists of all points in the $xy\text{-plane}$ except for the point $(0,0)$ (Figure 4.15). To show that the limit does not exist as $(x,y)$ approaches $(0,0),$ we note that it is impossible to satisfy the definition of a limit of a function of two variables because of the fact that the function takes different values along different lines passing through point $(0,0).$ First, consider the line $y=0$ in the $xy\text{-plane.}$ Substituting $y=0$ into $f(x,y)$ gives
  $$f(x,0)=\frac{2x(0)}{3{x}^{2}+{0}^{2}}=0$$
  for any value of $x.$ Therefore the value of $f$ remains constant for any point on the $x\text{-axis,}$ and as $y$ approaches zero, the function remains fixed at zero. 
                  Next, consider the line $y=x.$ Substituting $y=x$ into $f(x,y)$ gives
  $$f(x,x)=\frac{2x(x)}{3{x}^{2}+{x}^{2}}=\frac{2{x}^{2}}{4{x}^{2}}=\frac{1}{2}.$$
  This is true for any point on the line $y=x.$ If we let $x$ approach zero while staying on this line, the value of the function remains fixed at $\frac{1}{2},$ regardless of how small $x$ is. 
                  Choose a value for $epsilon$ that is less than $1\text{/}2$—say, $1\text{/}4.$ Then, no matter how small a $delta$ disk we draw around $(0,0),$ the values of $f(x,y)$ for points inside that $delta$ disk will include both $0$ and $\frac{1}{2}.$ Therefore, the definition of limit at a point is never satisfied and the limit fails to exist.
  images/CNX_Calc_Figure_14_02_003.jpg
  In a similar fashion to a., we can approach the origin along any straight line passing through the origin. If we try the $x\text{-axis}$ (i.e., $y=0),$ then the function remains fixed at zero. The same is true for the $y\text{-axis.}$ Suppose we approach the origin along a straight line of slope $k.$ The equation of this line is $y=kx.$ Then the limit becomes
  $$\begin{matrix}\lim_{(x,y)\to (0,0)}\frac{4x{y}^{2}}{{x}^{2}+3{y}^{4}} & =\lim_{(x,y)\to (0,0)}\frac{4x{(kx)}^{2}}{{x}^{2}+3{(kx)}^{4}}\\ & =\lim_{(x,y)\to (0,0)}\frac{4{k}^{2}{x}^{3}}{{x}^{2}+3{k}^{4}{x}^{4}}\\ & =\lim_{(x,y)\to (0,0)}\frac{4{k}^{2}x}{1+3{k}^{4}{x}^{2}}\\ & =\frac{\lim_{(x,y)\to (0,0)}(4{k}^{2}x)}{\lim_{(x,y)\to (0,0)}(1+3{k}^{4}{x}^{2})}\\ & =0\end{matrix}$$
  regardless of the value of $k.$ It would seem that the limit is equal to zero. What if we chose a curve passing through the origin instead? For example, we can consider the parabola given by the equation $x={y}^{2}.$ Substituting ${y}^{2}$ in place of $x$ in $f(x,y)$ gives
  $$\begin{matrix}\lim_{(x,y)\to (0,0)}\frac{4x{y}^{2}}{{x}^{2}+3{y}^{4}} & =\lim_{(x,y)\to (0,0)}\frac{4({y}^{2}){y}^{2}}{{({y}^{2})}^{2}+3{y}^{4}}\\ & =\lim_{(x,y)\to (0,0)}\frac{4{y}^{4}}{{y}^{4}+3{y}^{4}}\\ & =\lim_{(x,y)\to (0,0)}1\\ & =1.\end{matrix}$$
  By the same logic in a., it is impossible to find a $delta$ disk around the origin that satisfies the definition of the limit for any value of $epsilon<1.$ Therefore, $\lim_{(x,y)\to (0,0)}\frac{4x{y}^{2}}{{x}^{2}+3{y}^{4}}$ does not exist.

**Checkpoint 4.7.** Show that

$$\lim_{(x,y)\to (2,1)}\frac{(x-2)(y-1)}{{(x-2)}^{2}+{(y-1)}^{2}}$$

does not exist.

**Solution.** If $y=k(x-2)+1,$ then $\lim_{(x,y)\to (2,1)}\frac{(x-2)(y-1)}{{(x-2)}^{2}+{(y-1)}^{2}}=\frac{k}{1+{k}^{2}}.$ Since the answer depends on $k,$ the limit fails to exist.

**Hint.** Pick a line with slope $k$ passing through point $(2,1).$

### Interior Points and Boundary Points

To study continuity and differentiability of a function of two or more variables, we first need to learn some new terminology.

> **Definition.** Let *S* be a subset of ${ℝ}^{2}$ (Figure 4.16).
> 1. A point ${P}_{0}$ is called an *interior point* of $S$ if there is a $delta$ disk centered around ${P}_{0}$ contained completely in $S.$
> 2. A point ${P}_{0}$ is called a *boundary point* of $S$ if every $delta$ disk centered around ${P}_{0}$ contains points both inside and outside $S.$

![In the set $S$ shown, $(-1,1)$ is an interior point and $(2,3)$ is a boundary point.](images/CNX_Calc_Figure_14_02_004.jpg)

> **Definition.** Let *S* be a subset of ${ℝ}^{2}$ (Figure 4.16).
> 1. $S$ is called an *open set* if every point of $S$ is an interior point.
> 2. $S$ is called a *closed set* if it contains all its boundary points.

An example of an open set is a $delta$ disk. If we include the boundary of the disk, then it becomes a closed set. A set that contains some, but not all, of its boundary points is neither open nor closed. For example if we include half the boundary of a $delta$ disk but not the other half, then the set is neither open nor closed.

> **Definition.** Let *S* be a subset of ${ℝ}^{2}$ (Figure 4.16).
> 1. An open set $S$ is a *connected set* if it cannot be represented as the union of two or more disjoint, nonempty open subsets.
> 2. A set $S$ is a *region* if it is open, connected, and nonempty.

The definition of a limit of a function of two variables requires the $delta$ disk to be contained inside the domain of the function. However, if we wish to find the limit of a function at a boundary point of the domain, the $delta\;\text{disk}$ is not contained inside the domain. By definition, some of the points of the $delta\;\text{disk}$ are inside the domain and some are outside. Therefore, we need only consider points that are inside both the $delta$ disk and the domain of the function. This leads to the definition of the limit of a function at a boundary point.

> **Definition.** Let $f$ be a function of two variables, $x$ and $y,$ and suppose $(a,b)$ is on the boundary of the domain of $f.$ Then, the limit of $f(x,y)$ as $(x,y)$ approaches $(a,b)$ is $L,$ written
> $$\lim_{(x,y)\to (a,b)}f(x,y)=L,$$
> if for any $epsilon>0,$ there exists a number $delta>0$ such that for any point $(x,y)$ inside the domain of $f$ and within a suitably small distance positive $delta$ of $(a,b),$ the value of $f(x,y)$ is no more than $epsilon$ away from $L$ (Figure 4.14). Using symbols, we can write: For any $epsilon>0,$ there exists a number $delta>0$ such that
> $$|f(x,y)-L|<epsilon\;\text{whenever}\;0<\sqrt{{(x-a)}^{2}+{(y-b)}^{2}}<delta.$$

**Example 4.10.** *Limit of a Function at a Boundary Point.* Prove $\lim_{(x,y)\to (4,3)}\sqrt{25-{x}^{2}-{y}^{2}}=0.$

**Solution.** The domain of the function $f(x,y)=\sqrt{25-{x}^{2}-{y}^{2}}$ is $\{(x,y)\in {ℝ}^{2}|{x}^{2}+{y}^{2}\le 25\},$ which is a circle of radius $5$ centered at the origin, along with its interior as shown in the following graph.

![Domain of the function $f(x,y)=\sqrt{25-{x}^{2}-{y}^{2}}.$](images/CNX_Calc_Figure_14_02_005.jpg)

We can use the limit laws, which apply to limits at the boundary of domains as well as interior points:

$$\begin{matrix}\lim_{(x,y)\to (4,3)}\sqrt{25-{x}^{2}-{y}^{2}} & =\sqrt{\lim_{(x,y)\to (4,3)}(25-{x}^{2}-{y}^{2})}\\ & =\sqrt{\lim_{(x,y)\to (4,3)}25-\lim_{(x,y)\to (4,3)}{x}^{2}-\lim_{(x,y)\to (4,3)}{y}^{2}}\\ & =\sqrt{25-{4}^{2}-{3}^{2}}\\ & =0.\end{matrix}$$

See the following graph.

![Graph of the function $f(x,y)=\sqrt{25-{x}^{2}-{y}^{2}}.$](images/CNX_Calc_Figure_14_02_006.jpg)

**Checkpoint 4.8.** Evaluate the following limit:

$$\lim_{(x,y)\to (5,-2)}\sqrt{29-{x}^{2}-{y}^{2}}.$$

**Solution.** $\lim_{(x,y)\to (5,-2)}\sqrt{29-{x}^{2}-{y}^{2}}=0$

**Hint.** Determine the domain of $f(x,y)=\sqrt{29-{x}^{2}-{y}^{2}}.$

### Continuity of Functions of Two Variables

In Continuity, we defined the continuity of a function of one variable and saw how it relied on the limit of a function of one variable. In particular, three conditions are necessary for $f(x)$ to be continuous at point $x=a\text{:}$

1. $f(a)$ exists.
2. $\lim_{x\to a}f(x)$ exists.
3. $\lim_{x\to a}f(x)=f(a).$

These three conditions are necessary for continuity of a function of two variables as well.

> **Definition.** A function $f(x,y)$ is continuous at a point $(a,b)$ in its domain if the following conditions are satisfied:
> 1. $f(a,b)$ exists.
> 2. $\lim_{(x,y)\to (a,b)}f(x,y)$ exists.
> 3. $\lim_{(x,y)\to (a,b)}f(x,y)=f(a,b).$

**Example 4.11.** *Demonstrating Continuity for a Function of Two Variables.* Show that the function $f(x,y)=\frac{3x+2y}{x+y+1}$ is continuous at point $(5,-3).$

**Solution.** There are three conditions to be satisfied, per the definition of continuity. In this example, $a=5$ and $b=-3.$

1. $f(a,b)$ exists. This is true because the domain of the function $f$ consists of those ordered pairs for which the denominator is nonzero (i.e., $x+y+1\ne 0).$ Point $(5,-3)$ satisfies this condition. Furthermore,
  $$f(a,b)=f(5,-3)=\frac{3(5)+2(-3)}{5+(-3)+1}=\frac{15-6}{2+1}=3.$$
2. $\lim_{(x,y)\to (a,b)}f(x,y)$ exists. This is also true:
  $$\begin{matrix}\lim_{(x,y)\to (a,b)}f(x,y) & =\lim_{(x,y)\to (5,-3)}\frac{3x+2y}{x+y+1}\\ & =\frac{\lim_{(x,y)\to (5,-3)}(3x+2y)}{\lim_{(x,y)\to (5,-3)}(x+y+1)}\\ & =\frac{15-6}{5-3+1}\\ & =3.\end{matrix}$$
3. $\lim_{(x,y)\to (a,b)}f(x,y)=f(a,b).$ This is true because we have just shown that both sides of this equation equal three.

**Checkpoint 4.9.** Show that the function $f(x,y)=\sqrt{26-2{x}^{2}-{y}^{2}}$ is continuous at point $(2,-3).$

**Solution.** 1. The domain of $f$ contains the ordered pair $(2,-3)$ because $f(a,b)=f(2,-3)=\sqrt{16-2{(2)}^{2}-{(-3)}^{2}}=3$
2. $\lim_{(x,y)\to (a,b)}f(x,y)=3$
3. $\lim_{(x,y)\to (a,b)}f(x,y)=f(a,b)=3$

**Hint.** Use the three-part definition of continuity.

Continuity of a function of any number of variables can also be defined in terms of delta and epsilon. A function of two variables is continuous at a point $({x}_{0},{y}_{0})$ in its domain if for every $epsilon>0$ there exists a $delta>0$ such that, whenever $\sqrt{{(x-{x}_{0})}^{2}+{(y-{y}_{0})}^{2}}<delta$ it is true, $|f(x,y)-f(a,b)|<epsilon.$ This definition can be combined with the formal definition (that is, the *epsilon–delta definition*) of continuity of a function of one variable to prove the following theorems:

> **The Sum of Continuous Functions Is Continuous.** If $f(x,y)$ is continuous at $({x}_{0},{y}_{0}),$ and $g(x,y)$ is continuous at $({x}_{0},{y}_{0}),$ then $f(x,y)+g(x,y)$ is continuous at $({x}_{0},{y}_{0}).$

> **The Product of Continuous Functions Is Continuous.** If $g(x)$ is continuous at ${x}_{0}$ and $h(y)$ is continuous at ${y}_{0},$ then $f(x,y)=g(x)h(y)$ is continuous at $({x}_{0},{y}_{0}).$

> **The Composition of Continuous Functions Is Continuous.** Let $g$ be a function of two variables from a domain $D\subseteq {ℝ}^{2}$ to a range $R\subseteq ℝ.$ Suppose $g$ is continuous at some point $({x}_{0},{y}_{0})\in D$ and define ${z}_{0}=g({x}_{0},{y}_{0}).$ Let $f$ be a function that maps $ℝ$ to $ℝ$ such that ${z}_{0}$ is in the domain of $f.$ Last, assume $f$ is continuous at ${z}_{0}.$ Then $f\circ g$ is continuous at $({x}_{0},{y}_{0})$ as shown in the following figure.

![The composition of two continuous functions is continuous.](images/CNX_Calc_Figure_14_02_007.jpg)

Let’s now use the previous theorems to show continuity of functions in the following examples.

**Example 4.12.** *More Examples of Continuity of a Function of Two Variables.* Show that the functions $f(x,y)=4{x}^{3}{y}^{2}$ and $g(x,y)=\cos  (4{x}^{3}{y}^{2})$ are continuous everywhere.

**Solution.** The polynomials $g(x)=4{x}^{3}$ and $h(y)={y}^{2}$ are continuous at every real number, and therefore by the product of continuous functions theorem, $f(x,y)=4{x}^{3}{y}^{2}$ is continuous at every point $(x,y)$ in the $xy\text{-plane.}$ Since $f(x,y)=4{x}^{3}{y}^{2}$ is continuous at every point $(x,y)$ in the $xy\text{-plane}$ and $g(x)=\cos  \;x$ is continuous at every real number $x,$ the continuity of the composition of functions tells us that $g(x,y)=\cos  (4{x}^{3}{y}^{2})$ is continuous at every point $(x,y)$ in the $xy\text{-plane.}$

**Checkpoint 4.10.** Show that the functions $f(x,y)=2{x}^{2}{y}^{3}+3$ and $g(x,y)={(2{x}^{2}{y}^{3}+3)}^{4}$ are continuous everywhere.

**Solution.** The polynomials $g(x)=2{x}^{2}$ and $h(y)={y}^{3}$ are continuous at every real number; therefore, by the product of continuous functions theorem, $f(x,y)=2{x}^{2}{y}^{3}$ is continuous at every point $(x,y)$ in the $xy\text{-plane.}$ Furthermore, any constant function is continuous everywhere, so $g(x,y)=3$ is continuous at every point $(x,y)$ in the $xy\text{-plane.}$ Therefore, $f(x,y)=2{x}^{2}{y}^{3}+3$ is continuous at every point $(x,y)$ in the $xy\text{-plane.}$ Last, $h(x)={x}^{4}$ is continuous at every real number $x,$ so by the continuity of composite functions theorem $g(x,y)={(2{x}^{2}{y}^{3}+3)}^{4}$ is continuous at every point $(x,y)$ in the $xy\text{-plane.}$

**Hint.** Use the continuity of the sum, product, and composition of two functions.

### Functions of Three or More Variables

The limit of a function of three or more variables occurs readily in applications. For example, suppose we have a function $f(x,y,z)$ that gives the temperature at a physical location $(x,y,z)$ in three dimensions. Or perhaps a function $g(x,y,z,t)$ can indicate air pressure at a location $(x,y,z)$ at time $t.$ How can we take a limit at a point in ${ℝ}^{3}?$ What does it mean to be continuous at a point in four dimensions?

The answers to these questions rely on extending the concept of a $delta$ disk into more than two dimensions. Then, the ideas of the limit of a function of three or more variables and the continuity of a function of three or more variables are very similar to the definitions given earlier for a function of two variables.

> **Definition.** Let $({x}_{0},{y}_{0},{z}_{0})$ be a point in ${ℝ}^{3}.$ Then, a *$delta$ ball* in three dimensions consists of all points in ${ℝ}^{3}$ lying at a distance of less than $delta$ from $({x}_{0},{y}_{0},{z}_{0})$—that is,
> $$\{(x,y,z)\in {ℝ}^{3}|\sqrt{{(x-{x}_{0})}^{2}+{(y-{y}_{0})}^{2}+{(z-{z}_{0})}^{2}}<delta\}.$$
> To define a $delta$ ball in higher dimensions, add additional terms under the radical to correspond to each additional dimension. For example, given a point $P=({w}_{0},{x}_{0},{y}_{0},{z}_{0})$ in ${ℝ}^{4},$ a $delta$ ball around $P$ can be described by
> $$\{(w,x,y,z)\in {ℝ}^{4}|\sqrt{{(w-{w}_{0})}^{2}+{(x-{x}_{0})}^{2}+{(y-{y}_{0})}^{2}+{(z-{z}_{0})}^{2}}<delta\}.$$

To show that a limit of a function of three variables exists at a point $({x}_{0},{y}_{0},{z}_{0}),$ it suffices to show that for any point in a $delta$ ball centered at $({x}_{0},{y}_{0},{z}_{0}),$ the value of the function at that point is arbitrarily close to a fixed value (the limit value). All the limit laws for functions of two variables hold for functions of more than two variables as well.

**Example 4.13.** *Finding the Limit of a Function of Three Variables.* Find $\lim_{(x,y,z)\to (4,1,-3)}\frac{{x}^{2}y-3z}{2x+5y-z}.$

**Solution.** Before we can apply the quotient law, we need to verify that the limit of the denominator is nonzero. Using the difference law, the identity law, and the constant law,

$$\begin{matrix}\lim_{(x,y,z)\to (4,1,-3)}(2x+5y-z) & =2(\lim_{(x,y,z)\to (4,1,-3)}x)+5(\lim_{(x,y,z)\to (4,1,-3)}y)-(\lim_{(x,y,z)\to (4,1,-3)}z)\\ & =2(4)+5(1)-(-3)\\ & =16.\end{matrix}$$

Since this is nonzero, we next find the limit of the numerator. Using the product law, difference law, constant multiple law, and identity law,

$$\begin{matrix}\lim_{(x,y,z)\to (4,1,-3)}({x}^{2}y-3z) & ={(\lim_{(x,y,z)\to (4,1,-3)}x)}^{2}(\lim_{(x,y,z)\to (4,1,-3)}y)-3\lim_{(x,y,z)\to (4,1,-3)}z\\ & =({4}^{2})(1)-3(-3)\\ & =16+9\\ & =25.\end{matrix}$$

Last, applying the quotient law:

$$\begin{matrix}\lim_{(x,y,z)\to (4,1,-3)}\frac{{x}^{2}y-3z}{2x+5y-z} & =\frac{\lim_{(x,y,z)\to (4,1,-3)}({x}^{2}y-3z)}{\lim_{(x,y,z)\to (4,1,-3)}(2x+5y-z)}\\ & =\frac{25}{16}.\end{matrix}$$

**Checkpoint 4.11.** Find $\lim_{(x,y,z)\to (4,-1,3)}\sqrt{13-{x}^{2}-2{y}^{2}+{z}^{2}}.$

**Solution.** $\lim_{(x,y,z)\to (4,-1,3)}\sqrt{13-{x}^{2}-2{y}^{2}+{z}^{2}}=2$

**Hint.** Use the limit laws and the continuity of the composition of functions.

### Key Concepts

- To study limits and continuity for functions of two variables, we use a $delta$ disk centered around a given point.
- A function of several variables has a limit if for any point in a $delta$ ball centered at a point $P,$ the value of the function at that point is arbitrarily close to a fixed value (the limit value).
- The limit laws established for a function of one variable have natural extensions to functions of more than one variable.
- A function of two variables is continuous at a point if the limit exists at that point, the function exists at that point, and the limit and function are equal at that point.

### Exercises

For the following exercises, find the limit of the function.

**1.** $\lim_{(x,y)\to (1,2)}x$

**2.** $\lim_{(x,y)\to (1,2)}\frac{5{x}^{2}y}{{x}^{2}+{y}^{2}}$

**Solution.** 2.0

**3.** Show that the limit $\lim_{(x,y)\to (0,0)}\frac{5{x}^{2}y}{{x}^{2}+{y}^{2}}$ exists and is the same along the paths: $y\text{-axis}$ and $x\text{-axis,}$ and along $y=x.$

For the following exercises, evaluate the limits at the indicated values of $x\;\text{and}\;y.$ If the limit does not exist, state this and explain why the limit does not exist.

**4.** $\lim_{(x,y)\to (0,0)}\frac{4{x}^{2}+10{y}^{2}+4}{4{x}^{2}-10{y}^{2}+6}$

**Solution.** $\frac{2}{3}$

**5.** $\lim_{(x,y)\to (11,13)}\sqrt{\frac{1}{xy}}$

**6.** $\lim_{(x,y)\to (0,1)}\frac{{y}^{2}\sin  \;x}{x}$

**Solution.** $1$

**7.** $\lim_{(x,y)\to (0,0)}\sin  (\frac{{x}^{8}+{y}^{7}}{x-y+10})$

**8.** $\lim_{(x,y)\to (pi\text{/}4,1)}\frac{y\;\tan  \;x}{y+1}$

**Solution.** $\frac{1}{2}$

**9.** $\lim_{(x,y)\to (0,pi\text{/}4)}\frac{\sec  \;x+2}{3x-\tan  \;y}$

**10.** $\lim_{(x,y)\to (2,5)}(\frac{1}{x}-\frac{5}{y})$

**Solution.** $-\frac{1}{2}$

**11.** $\lim_{(x,y)\to (4,4)}x\;\ln  \;y$

**12.** $\lim_{(x,y)\to (4,4)}{e}^{-{x}^{2}-{y}^{2}}$

**Solution.** ${e}^{-32}$

**13.** $\lim_{(x,y)\to (0,0)}\sqrt{9-{x}^{2}-{y}^{2}}$

**14.** $\lim_{(x,y)\to (1,2)}({x}^{2}{y}^{3}-{x}^{3}{y}^{2}+3x+2y)$

**Solution.** $11.0$

**15.** $\lim_{(x,y)\to (pi,pi)}x\;\sin  (\frac{x+y}{4})$

**16.** $\lim_{(x,y)\to (0,0)}\frac{xy+1}{{x}^{2}+{y}^{2}+1}$

**Solution.** $1.0$

**17.** $\lim_{(x,y)\to (0,0)}\frac{{x}^{2}+{y}^{2}}{\sqrt{{x}^{2}+{y}^{2}+1}-1}$

**18.** $\lim_{(x,y)\to (0,0)}\ln  ({x}^{2}+{y}^{2})$

**Solution.** The limit does not exist because when $x$ and $y$ both approach zero, the function approaches $\ln  \;0,$ which is undefined (approaches negative infinity).

For the following exercises, complete the statement.

**19.** A point $({x}_{0},{y}_{0})$ in a plane region $R$ is an interior point of $R$ if _________________.

**20.** A point $({x}_{0},{y}_{0})$ in a plane region $R$ is called a boundary point of $R$ if ___________.

**Solution.** every open disk centered at $({x}_{0},{y}_{0})$ contains points inside $R$ and outside $R$

For the following exercises, use algebraic techniques to evaluate the limit.

**21.** $\lim_{(x,y)\to (2,1)}\frac{x-y-1}{\sqrt{x-y}-1}$

**22.** $\lim_{(x,y)\to (0,0)}\frac{{x}^{4}-4{y}^{4}}{{x}^{2}+2{y}^{2}}$

**Solution.** $0.0$

**23.** $\lim_{(x,y)\to (0,0)}\frac{{x}^{3}-{y}^{3}}{x-y}$

**24.** $\lim_{(x,y)\to (0,0)}\frac{{x}^{2}-xy}{\sqrt{x}-\sqrt{y}}$

**Solution.** $0.00$

For the following exercises, evaluate the limits of the functions of three variables.

**25.** $\lim_{(x,y,z)\to (1,2,3)}\frac{x{z}^{2}-{y}^{2}z}{xyz-1}$

**26.** $\lim_{(x,y,z)\to (0,0,0)}\frac{{x}^{2}-{y}^{2}-{z}^{2}}{{x}^{2}+{y}^{2}-{z}^{2}}$

**Solution.** The limit does not exist.

For the following exercises, evaluate the limit of the function by determining the value the function approaches along the indicated paths. If the limit does not exist, explain why not.

**27.** $\lim_{(x,y)\to (0,0)}\frac{xy+{y}^{3}}{{x}^{2}+{y}^{2}}$

1. Along the $x\text{-axis}$ $(y=0)$
2. Along the $y\text{-axis}$ $(x=0)$
3. Along the path $y=2x$

**28.** Evaluate $\lim_{(x,y)\to (0,0)}\frac{xy+{y}^{3}}{{x}^{2}+{y}^{2}}$ using the results of previous problem.

**Solution.** The limit does not exist. The function approaches two different values along different paths.

**29.** $\lim_{(x,y)\to (0,0)}\frac{{x}^{2}y}{{x}^{4}+{y}^{2}}$

1. Along the *x*-axis $(y=0)$
2. Along the *y*-axis $(x=0)$
3. Along the path $y={x}^{2}$

**30.** Evaluate $\lim_{(x,y)\to (0,0)}\frac{{x}^{2}y}{{x}^{4}+{y}^{2}}$ using the results of previous problem.

**Solution.** The limit does not exist because the function approaches two different values along the paths.

Discuss the continuity of the following functions. Find the largest region in the $xy\text{-plane}$ in which the following functions are continuous.

**31.** $f(x,y)=\sin  (xy)$

**32.** $f(x,y)=\ln  (x+y)$

**Solution.** The function $f$ is continuous in the region $y>-x.$

**33.** $f(x,y)={e}^{3xy}$

**34.** $f(x,y)=\frac{1}{xy}$

**Solution.** The function $f$ is continuous on the set $R=\left\{ \left( x,y \right)|x\ne 0,y\ne 0 \right\}$

For the following two exercises, determine the region in which the function is continuous. Explain your answer.

**35.** $f(x,y)=\frac{{x}^{2}y}{{x}^{2}+{y}^{2}}$

**36.** $f(x,y)=\frac{\sin  ({x}^{2}+{y}^{2})}{{x}^{2}+{y}^{2}}$

**Solution.** The function is discontinuous at $(0,0)$ since $(0,0)$ is not in the domain.

**37.** Determine whether $f\left( x,y \right)$ is continuous at $\left( 0,0 \right)$. $f(x,y)=\{\begin{matrix}\frac{{x}^{2}y}{{x}^{2}+{y}^{2}} & \text{if}\;(x,y)\ne (0,0)\\0 & \text{if}\;(x,y)=(0,0)\end{matrix}\}$

**38.** Determine whether $g(x,y)=\frac{{x}^{2}-{y}^{2}}{{x}^{2}+{y}^{2}}$ is continuous at $(0,0).$

**Solution.** The function is discontinuous at $(0,0).$ The limit at $(0,0)$ fails to exist and $g(0,0)$ does not exist.

**39.** Create a plot using graphing software to determine where the limit does not exist. Find where in the coordinate plane $f(x,y)=\frac{1}{{x}^{2}-y}$ is continuous.

**40.** Determine the region of the $xy\text{-plane}$ in which the function $g(x,y)=\arctan  (\frac{x{y}^{2}}{x+y})$ is continuous. Use technology to support your conclusion.

**Solution.** Since the function $\arctan  \;x$ is continuous over $(-\infty ,\infty ),$ $g(x,y)=\arctan  (\frac{x{y}^{2}}{x+y})$ is continuous where $z=\frac{x{y}^{2}}{x+y}$ is continuous. The inner function $z$ is continuous on all points of the $xy\text{-plane}$ except where $y=-x.$ Thus, $g(x,y)=\arctan  (\frac{x{y}^{2}}{x+y})$ is continuous on all points of the coordinate plane *except* at points at which $y=-x.$

**41.** Determine the region of the $xy\text{-plane}$ in which $f(x,y)=\ln  ({x}^{2}+{y}^{2}-1)$ is continuous. Use technology to support your conclusion. (*Hint*: Choose the range of values for $x\;\text{and}\;y$ carefully!)

**42.** At what points in space is $g(x,y,z)={x}^{2}+{y}^{2}-2{z}^{2}$ continuous?

**Solution.** All points $P(x,y,z)$ in space

**43.** At what points in space is $g(x,y,z)=\frac{1}{{x}^{2}+{z}^{2}-1}$ continuous?

**44.** Show that $\lim_{(x,y)\to (0,0)}\frac{1}{{x}^{2}+{y}^{2}}$ does not exist at $(0,0)$ by plotting the graph of the function.

**Solution.** The graph increases without bound as $x\;\text{and}\;y$ both approach zero.

![On xyz space, there is a shape drawn that decreases to 0 as x and y increase or decrease but that increases greatly closer to the origin. It increases to such an extent that the graph is cut off above z = 10, which coincides with a circle of radius 0.6 around (0, 0, 10).](images/CNX_Calc_Figure_14_02_201.jpg)

**45.** **[T]** Evaluate $\lim_{(x,y)\to (0,0)}\frac{-x{y}^{2}}{{x}^{2}+{y}^{4}}$ by plotting the function using a CAS. Determine analytically the limit along the path $x={y}^{2}.$

**46.** **[T]**

1. Use a CAS to draw a contour map of $z=\sqrt{9-{x}^{2}-{y}^{2}}.$
2. What is the name of the geometric shape of the level curves?
3. Give the general equation of the level curves.
4. What is the maximum value of $z?$
5. What is the domain of the function?
6. What is the range of the function?

**Solution.** a.

![A series of five concentric circles, with radii 3, 2.75, 2.5, 2.2, and 1.75. The areas between the circles are colored, with the darkest color between the circles of radii 3 and 2.75.](images/CNX_Calc_Figure_14_02_203.jpg)

b. The level curves are circles centered at $(0,0)$ with radius $9-c.$ c. ${x}^{2}+{y}^{2}=9-c$ d. $z=3$ e. $\{(x,y)\in {ℝ}^{2}|{x}^{2}+{y}^{2}\le 9\}$ f. $\{z|0\le z\le 3\}$

**47.** *True or False*: If we evaluate $\lim_{(x,y)\to (0,0)}f(x)$ along several paths and each time the limit is $1,$ we can conclude that $\lim_{(x,y)\to (0,0)}f(x)=1.$

**48.** Use polar coordinates to find $\lim_{(x,y)\to (0,0)}\frac{\sin  \sqrt{{x}^{2}+{y}^{2}}}{\sqrt{{x}^{2}+{y}^{2}}}.$ You can also find the limit using L’Hôpital’s rule.

**Solution.** $1.0$

**49.** Use polar coordinates to find $\lim_{(x,y)\to (0,0)}\cos  ({x}^{2}+{y}^{2}).$

**50.** Discuss the continuity of $f(g(x,y))$ where $f(t)=1\text{/}t$ and $g(x,y)=2x-5y.$

**Solution.** $f(g(x,y))$ is continuous at all points $(x,y)$ that are not on the line $2x-5y=0.$

**51.** Given $f(x,y)={x}^{2}-4y,$ find $\lim_{h\to 0}\frac{f(x+h,y)-f(x,y)}{h}.$

**52.** Given $f(x,y)={x}^{2}-4y,$ find $\lim_{h\to 0}\frac{f(1+h,y)-f(1,y)}{h}.$

**Solution.** $2.0$

### Key Terms

- **boundary point** — a point ${P}_{0}$ of $R$ is a boundary point if every $delta$ disk centered around ${P}_{0}$ contains points both inside and outside $R$
- **closed set** — a set $S$ that contains all its boundary points
- **connected set** — an open set $S$ that cannot be represented as the union of two or more disjoint, nonempty open subsets
- **$delta$ disk** — an open disk of radius $delta$ centered at point $(a,b)$
- **$delta$ ball** — all points in ${ℝ}^{3}$ lying at a distance of less than $delta$ from $({x}_{0},{y}_{0},{z}_{0})$
- **interior point** — a point ${P}_{0}$ of $R$ is a boundary point if there is a $delta$ disk centered around ${P}_{0}$ contained completely in $R$
- **open set** — a set $S$ that contains none of its boundary points
- **region** — an open, connected, nonempty subset of ${ℝ}^{2}$


## 4.3. Partial Derivatives


**Learning Objectives.**

- Calculate the partial derivatives of a function of two variables.
- Calculate the partial derivatives of a function of more than two variables.
- Determine the higher-order derivatives of a function of two variables.
- Explain the meaning of a partial differential equation and give an example.

Now that we have examined limits and continuity of functions of two variables, we can proceed to study derivatives. Finding derivatives of functions of two variables is the key concept in this chapter, with as many applications in mathematics, science, and engineering as differentiation of single-variable functions. However, we have already seen that limits and continuity of multivariable functions have new issues and require new terminology and ideas to deal with them. This carries over into differentiation as well.

### Derivatives of a Function of Two Variables

When studying derivatives of functions of one variable, we found that one interpretation of the derivative is an instantaneous rate of change of $y$ as a function of $x.$ Leibniz notation for the derivative is $dy\text{/}dx,$ which implies that $y$ is the dependent variable and $x$ is the independent variable. For a function $z=f(x,y)$ of two variables, $x$ and $y$ are the independent variables and $z$ is the dependent variable. This raises two questions right away: How do we adapt Leibniz notation for functions of two variables? Also, what is an interpretation of the derivative? The answer lies in partial derivatives.

> **Definition.** Let $f(x,y)$ be a function of two variables. Then the *partial derivative* of $f$ with respect to $x,$ written as $\partial f\text{/}\partial x,$ or ${f}_{x},$ is defined as
> $$\frac{\partial f}{\partial x}=\lim_{h\to 0}\frac{f(x+h,y)-f(x,y)}{h}.$$
> The partial derivative of $f$ with respect to $y,$ written as $\partial f\text{/}\partial y,$ or ${f}_{y},$ is defined as
> $$\frac{\partial f}{\partial y}=\lim_{k\to 0}\frac{f(x,y+k)-f(x,y)}{k}.$$

This definition shows two differences already. First, the notation changes, in the sense that we still use a version of Leibniz notation, but the $d$ in the original notation is replaced with the symbol $\partial .$ (This rounded $\text{“d”}$ is usually called “partial,” so $\partial f\text{/}\partial x$ is spoken as the “partial of $f$ with respect to $x\text{.”})$ This is the first hint that we are dealing with partial derivatives. Second, we now have two different derivatives we can take, since there are two different independent variables. Depending on which variable we choose, we can come up with different partial derivatives altogether, and often do.

**Example 4.14.** *Calculating Partial Derivatives from the Definition.* Use the definition of the partial derivative as a limit to calculate $\partial f\text{/}\partial x$ and $\partial f\text{/}\partial y$ for the function

$$f(x,y)={x}^{2}-3xy+2{y}^{2}-4x+5y-12.$$

**Solution.** First, calculate $f(x+h,y).$

$$\begin{matrix}f(x+h,y) & ={(x+h)}^{2}-3(x+h)y+2{y}^{2}-4(x+h)+5y-12\\ & ={x}^{2}+2xh+{h}^{2}-3xy-3hy+2{y}^{2}-4x-4h+5y-12.\end{matrix}$$

Next, substitute this into Section 4.3 and simplify:

$$\begin{matrix}\frac{\partial f}{\partial x} & =\lim_{h\to 0}\frac{f(x+h,y)-f(x,y)}{h}\\ & =\lim_{h\to 0}\frac{({x}^{2}+2xh+{h}^{2}-3xy-3hy+2{y}^{2}-4x-4h+5y-12)-({x}^{2}-3xy+2{y}^{2}-4x+5y-12)}{h}\\ & =\lim_{h\to 0}\frac{{x}^{2}+2xh+{h}^{2}-3xy-3hy+2{y}^{2}-4x-4h+5y-12-{x}^{2}+3xy-2{y}^{2}+4x-5y+12}{h}\\ & =\lim_{h\to 0}\frac{2xh+{h}^{2}-3hy-4h}{h}\\ & =\lim_{h\to 0}\frac{h(2x+h-3y-4)}{h}\\ & =\lim_{h\to 0}(2x+h-3y-4)\\ & =2x-3y-4.\end{matrix}$$

To calculate $\frac{\partial f}{\partial y},$ first calculate $f(x,y+k)\text{:}$

$$\begin{matrix}f(x,y+k) & ={x}^{2}-3x(y+k)+2{(y+k)}^{2}-4x+5(y+k)-12\\ & ={x}^{2}-3xy-3xk+2{y}^{2}+4yk+2{k}^{2}-4x+5y+5k-12.\end{matrix}$$

Next, substitute this into Section 4.3 and simplify:

$$\begin{matrix}\frac{\partial f}{\partial y} & =\lim_{k\to 0}\frac{f(x,y+k)-f(x,y)}{k}\\ & =\lim_{k\to 0}\frac{({x}^{2}-3xy-3xk+2{y}^{2}+4yk+2{k}^{2}-4x+5y+5k-12)-({x}^{2}-3xy+2{y}^{2}-4x+5y-12)}{k}\\ & =\lim_{k\to 0}\frac{{x}^{2}-3xy-3xk+2{y}^{2}+4yk+2{k}^{2}-4x+5y+5k-12-{x}^{2}+3xy-2{y}^{2}+4x-5y+12}{k}\\ & =\lim_{k\to 0}\frac{-3xk+4yk+2{k}^{2}+5k}{k}\\ & =\lim_{k\to 0}\frac{h(-3x+4y+2k+5)}{k}\\ & =\lim_{k\to 0}(-3x+4y+2k+5)\\ & =-3x+4y+5.\end{matrix}$$

**Checkpoint 4.12.** Use the definition of the partial derivative as a limit to calculate $\partial f\text{/}\partial x$ and $\partial f\text{/}\partial y$ for the function

$$f(x,y)=4{x}^{2}+2xy-{y}^{2}+3x-2y+5.$$

**Solution.** $\frac{\partial f}{\partial x}=8x+2y+3,\;\frac{\partial f}{\partial y}=2x-2y-2$

**Hint.** Use Section 4.3 and Section 4.3 from the definition of partial derivatives.

The idea to keep in mind when calculating partial derivatives is to treat all independent variables, other than the variable with respect to which we are differentiating, as constants. Then proceed to differentiate as with a function of a single variable. To see why this is true, first fix $y$ and define $g(x)=f(x,y)$ as a function of $x.$ Then

$${g}^{\prime }(x)=\lim_{h\to 0}\frac{g(x+h)-g(x)}{h}=\lim_{h\to 0}\frac{f(x+h,y)-f(x,y)}{h}=\frac{\partial f}{\partial x}.$$

The same is true for calculating the partial derivative of $f$ with respect to $y.$ This time, fix $x$ and define $h(y)=f(x,y)$ as a function of $y.$ Then

$${h}^{\prime }(x)=\lim_{k\to 0}\frac{h(x+k)-h(x)}{k}=\lim_{k\to 0}\frac{f(x,y+k)-f(x,y)}{k}=\frac{\partial f}{\partial y}.$$

All differentiation rules from Introduction to Derivatives apply.

**Example 4.15.** *Calculating Partial Derivatives.* Calculate both partial derivatives for the following functions by holding the opposite variable constant then differentiating:

1. $f(x,y)={x}^{2}-3xy+2{y}^{2}-4x+5y-12$
2. $g(x,y)=\sin  ({x}^{2}y-2x+4)$

**Solution.** 1. To calculate $\partial f\text{/}\partial x,$ treat the variable $y$ as a constant. Then differentiate $f(x,y)$ with respect to $x$ using the sum, difference, and power rules:
  $$\begin{matrix}\frac{\partial f}{\partial x} & =\frac{\partial }{\partial x}[{x}^{2}-3xy+2{y}^{2}-4x+5y-12]\\ & =\frac{\partial }{\partial x}[{x}^{2}]-\frac{\partial }{\partial x}[3xy]+\frac{\partial }{\partial x}[2{y}^{2}]-\frac{\partial }{\partial x}[4x]+\frac{\partial }{\partial x}[5y]-\frac{\partial }{\partial x}[12]\\ & =2x-3y+0-4+0-0\\ & =2x-3y-4.\end{matrix}$$
  The derivatives of the third, fifth, and sixth terms are all zero because they do not contain the variable $x,$ so they are treated as constant terms. The derivative of the second term is equal to the coefficient of $x,$ which is $-3y.$ Calculating $\partial f\text{/}\partial y\text{:}$
  $$\begin{matrix}\frac{\partial f}{\partial y} & =\frac{\partial }{\partial y}[{x}^{2}-3xy+2{y}^{2}-4x+5y-12]\\ & =\frac{\partial }{\partial y}[{x}^{2}]-\frac{\partial }{\partial y}[3xy]+\frac{\partial }{\partial y}[2{y}^{2}]-\frac{\partial }{\partial y}[4x]+\frac{\partial }{\partial y}[5y]-\frac{\partial }{\partial y}[12]\\ & =-3x+4y-0+5-0\\ & =-3x+4y+5.\end{matrix}$$
  These are the same answers obtained in Example 4.14.
2. To calculate $\partial g\text{/}\partial x,$ treat the variable *y* as a constant. Then differentiate $g(x,y)$ with respect to *x* using the chain rule and power rule:
  $$\begin{matrix}\frac{\partial g}{\partial x} & =\frac{\partial }{\partial x}[\sin  ({x}^{2}y-2x+4)]\\ & =\cos  ({x}^{2}y-2x+4)\frac{\partial }{\partial x}[{x}^{2}y-2x+4]\\ & =(2xy-2)\cos  ({x}^{2}y-2x+4).\end{matrix}$$
  To calculate $\partial g\text{/}\partial y,$ treat the variable $x$ as a constant. Then differentiate $g(x,y)$ with respect to $y$ using the chain rule and power rule:
  $$\begin{matrix}\frac{\partial g}{\partial y} & =\frac{\partial }{\partial y}[\sin  ({x}^{2}y-2x+4)]\\ & =\cos  ({x}^{2}y-2x+4)\frac{\partial }{\partial y}[{x}^{2}y-2x+4]\\ & ={x}^{2}\cos  ({x}^{2}y-2x+4).\end{matrix}$$

**Checkpoint 4.13.** Calculate $\partial f\text{/}\partial x$ and $\partial f\text{/}\partial y$ for the function $f(x,y)=\tan  ({x}^{3}-3{x}^{2}{y}^{2}+2{y}^{4})$ by holding the opposite variable constant, then differentiating.

**Solution.** $\begin{matrix}\frac{\partial f}{\partial x}=(3{x}^{2}-6x{y}^{2}){\sec  }^{2}({x}^{3}-3{x}^{2}{y}^{2}+2{y}^{4})\\\frac{\partial f}{\partial y}=(-6{x}^{2}y+8{y}^{3}){\sec  }^{2}({x}^{3}-3{x}^{2}{y}^{2}+2{y}^{4})\end{matrix}$

**Hint.** Use Section 4.3 and Section 4.3 from the definition of partial derivatives.

How can we interpret these partial derivatives? Recall that the graph of a function of two variables is a surface in ${ℝ}^{3}.$ If we remove the limit from the definition of the partial derivative with respect to $x,$ the difference quotient remains:

$$\frac{f(x+h,y)-f(x,y)}{h}.$$

This resembles the difference quotient for the derivative of a function of one variable, except for the presence of the $y$ variable. Figure 4.20 illustrates a surface described by an arbitrary function $z=f(x,y).$

![Secant line passing through the points $(x,y,f(x,y))$ and $(x+h,y,f(x+h,y)).$](images/CNX_Calc_Figure_14_03_001.jpg)

In Figure 4.20, the value of $h$ is positive. If we graph $f(x,y)$ and $f(x+h,y)$ for an arbitrary point $(x,y),$ then the slope of the secant line passing through these two points is given by

$$\frac{f(x+h,y)-f(x,y)}{h}.$$

This line is parallel to the $x-z \text{plane.}$ Therefore, the slope of the secant line represents an average rate of change of the function $f$ as we travel parallel to the $x\text{-axis.}$ As $h$ approaches zero, the slope of the secant line approaches the slope of the tangent line.

If we choose to change $y$ instead of $x$ by the same incremental value $h,$ then the secant line is parallel to the $y\text{-axis}$ and so is the tangent line. Therefore, $\partial f\text{/}\partial x$ represents the slope of the tangent line passing through the point $(x,y,f(x,y))$ parallel to the $x\text{-axis}$ and $\partial f\text{/}\partial y$ represents the slope of the tangent line passing through the point $(x,y,f(x,y))$ parallel to the $y\text{-axis}.$ If we wish to find the slope of a tangent line passing through the same point in any other direction, then we need what are called *directional derivatives*, which we discuss in Directional Derivatives and the Gradient.

We now return to the idea of contour maps, which we introduced in Functions of Several Variables. We can use a contour map to estimate partial derivatives of a function $g(x,y).$

**Example 4.16.** *Partial Derivatives from a Contour Map.* Use a contour map to estimate $\partial g\text{/}\partial x$ at the point $(\sqrt{5},0)$ for the function $g(x,y)=\sqrt{9-{x}^{2}-{y}^{2}}.$

**Solution.** The following graph represents a contour map for the function $g(x,y)=\sqrt{9-{x}^{2}-{y}^{2}}.$

![Contour map for the function $g(x,y)=\sqrt{9-{x}^{2}-{y}^{2}},$ using $\text{c}\;=0,1,2,$ and $3$ $(c=3$ corresponds to the origin).](images/CNX_Calc_Figure_14_03_002.jpg)

The inner circle on the contour map corresponds to $c=2$ and the next circle out corresponds to $c=1.$ The first circle is given by the equation $2=\sqrt{9-{x}^{2}-{y}^{2}};$ the second circle is given by the equation $1=\sqrt{9-{x}^{2}-{y}^{2}}.$ The first equation simplifies to ${x}^{2}+{y}^{2}=5$ and the second equation simplifies to ${x}^{2}+{y}^{2}=8.$ The $x\text{-intercept}$ of the first circle is $(\sqrt{5},0)$ and the $x\text{-intercept}$ of the second circle is $(2\sqrt{2},0).$ We can estimate the value of $\partial g\text{/}\partial x$ evaluated at the point $(\sqrt{5},0)$ using the slope formula:

$${\frac{\partial g}{\partial x}|}_{(x,y)=(\sqrt{5},0)}\approx \frac{g(\sqrt{5},0)-g(2\sqrt{2},0)}{\sqrt{5}-2\sqrt{2}}=\frac{2-1}{\sqrt{5}-2\sqrt{2}}=\frac{1}{\sqrt{5}-2\sqrt{2}}\approx -1.688.$$

To calculate the exact value of $\partial g\text{/}\partial x$ evaluated at the point $(\sqrt{5},0),$ we start by finding $\partial g\text{/}\partial x$ using the chain rule. First, we rewrite the function as $g(x,y)=\sqrt{9-{x}^{2}-{y}^{2}}={(9-{x}^{2}-{y}^{2})}^{1\text{/}2}$ and then differentiate with respect to $x$ while holding $y$ constant:

$$\frac{\partial g}{\partial x}=\frac{1}{2}{(9-{x}^{2}-{y}^{2})}^{-1\text{/}2}(-2x)=-\frac{x}{\sqrt{9-{x}^{2}-{y}^{2}}}.$$

Next, we evaluate this expression using $x=\sqrt{5}$ and $y=0\text{:}$

$${\frac{\partial g}{\partial x}|}_{(x,y)=(\sqrt{5},0)}=-\frac{\sqrt{5}}{\sqrt{9-{(\sqrt{5})}^{2}-{(0)}^{2}}}=-\frac{\sqrt{5}}{\sqrt{4}}=-\frac{\sqrt{5}}{2}\approx -1.118.$$

The estimate for the partial derivative corresponds to the slope of the secant line passing through the points $(\sqrt{5},0,g(\sqrt{5},0))$ and $(2\sqrt{2},0,g(2\sqrt{2},0)).$ It represents an approximation to the slope of the tangent line to the surface through the point $(\sqrt{5},0,g(\sqrt{5},0)),$ which is parallel to the $x\text{-axis}.$

**Checkpoint 4.14.** Use a contour map to estimate $\partial f\text{/}\partial y$ at point $(0,\sqrt{2})$ for the function

$$f(x,y)={x}^{2}-{y}^{2}.$$

Compare this with the exact answer.

**Solution.** Using the curves corresponding to $c=-2\;\text{and}\;c=-3,$ we obtain

${\frac{\partial f}{\partial y}|}_{(x,y)=(0,\sqrt{2})}\approx \frac{f(0,\sqrt{3})-f(0,\sqrt{2})}{\sqrt{3}-\sqrt{2}}=\frac{-3-(-2)}{\sqrt{3}-\sqrt{2}}\cdot  \frac{\sqrt{3}+\sqrt{2}}{\sqrt{3}+\sqrt{2}}=-\sqrt{3}-\sqrt{2}\approx -3.146.$

The exact answer is

${\frac{\partial f}{\partial y}|}_{(x,y)=(0,\sqrt{2})}=({-2y|}_{(x,y)=(0,\sqrt{2})}=-2\sqrt{2}\approx -2.828.$

**Hint.** Create a contour map for $f$ using values of $c$ from $-3\;\text{to}\;3.$ Which of these curves passes through point $(0,\sqrt{2})?$

### Functions of More Than Two Variables

Suppose we have a function of three variables, such as $w=f(x,y,z).$ We can calculate partial derivatives of $w$ with respect to any of the independent variables, simply as extensions of the definitions for partial derivatives of functions of two variables.

> **Definition.** Let $f(x,y,z)$ be a function of three variables. Then, the *partial derivative of $f$ with respect to x,* written as $\partial f\text{/}\partial x,$ or ${f}_{x},$ is defined to be
> $$\frac{\partial f}{\partial x}=\lim_{h\to 0}\frac{f(x+h,y,z)-f(x,y,z)}{h}.$$
> The *partial derivative of* $f$ *with respect to* $y,$ written as $\partial f\text{/}\partial y,$ or ${f}_{y},$ is defined to be
> $$\frac{\partial f}{\partial y}=\lim_{k\to 0}\frac{f(x,y+k,z)-f(x,y,z)}{k}.$$
> The *partial derivative of* $f$ *with respect to* $z,$ written as $\partial f\text{/}\partial z,$ or ${f}_{z},$ is defined to be
> $$\frac{\partial f}{\partial z}=\lim_{m\to 0}\frac{f(x,y,z+m)-f(x,y,z)}{m}.$$

We can calculate a partial derivative of a function of three variables using the same idea we used for a function of two variables. For example, if we have a function $f$ of $x,y,\text{and}\;z,$ and we wish to calculate $\partial f\text{/}\partial x,$ then we treat the other two independent variables as if they are constants, then differentiate with respect to $x.$

**Example 4.17.** *Calculating Partial Derivatives for a Function of Three Variables.* Use the limit definition of partial derivatives to calculate $\partial f\text{/}\partial x$ for the function

$$f(x,y,z)={x}^{2}-3xy+2{y}^{2}-4xz+5y{z}^{2}-12x+4y-3z.$$

Then, find $\partial f\text{/}\partial y$ and $\partial f\text{/}\partial z$ by setting the other two variables constant and differentiating accordingly.

**Solution.** We first calculate $\partial f\text{/}\partial x$ using Section 4.3, then we calculate the other two partial derivatives by holding the remaining variables constant. To use the equation to find $\partial f\text{/}\partial x,$ we first need to calculate $f(x+h,y,z)\text{:}$

$$\begin{matrix}f(x+h,y,z) & ={(x+h)}^{2}-3(x+h)y+2{y}^{2}-4(x+h)z+5y{z}^{2}-12(x+h)+4y-3z\\ & ={x}^{2}+2xh+{h}^{2}-3xy-3xh+2{y}^{2}-4xz-4hz+5y{z}^{2}-12x-12h+4y-3z\end{matrix}$$

and recall that $f(x,y,z)={x}^{2}-3xy+2{y}^{2}-4zx+5y{z}^{2}-12x+4y-3z.$ Next, we substitute these two expressions into the equation:

$$\begin{matrix}\frac{\partial f}{\partial x} & =\lim_{h\to 0}[\frac{{x}^{2}+2xh+{h}^{2}-3xy-3hy+2{y}^{2}-4xz-4hz+5y{z}^{2}-12x-12h+4y-3z}{h}\\ & \;-\frac{{x}^{2}-3xy+2{y}^{2}-4xz+5y{z}^{2}-12x+4y-3z}{h}]\\ & =\lim_{h\to 0}[\frac{2xh+{h}^{2}-3hy-4hz-12h}{h}]\\ & =\lim_{h\to 0}[\frac{h(2x+h-3y-4z-12)}{h}]\\ & =\lim_{h\to 0}(2x+h-3y-4z-12)\\ & =2x-3y-4z-12.\end{matrix}$$

Then we find $\partial f\text{/}\partial y$ by holding $x\;\text{and}\;z$ constant. Therefore, any term that does not include the variable $y$ is constant, and its derivative is zero. We can apply the sum, difference, and power rules for functions of one variable:

$$\begin{matrix}\frac{\partial }{\partial y}[{x}^{2}-3xy+2{y}^{2}-4xz+5y{z}^{2}-12x+4y-3z]\\=\frac{\partial }{\partial y}[{x}^{2}]-\frac{\partial }{\partial y}[3xy]+\frac{\partial }{\partial y}[2{y}^{2}]-\frac{\partial }{\partial y}[4xz]+\frac{\partial }{\partial y}[5y{z}^{2}]-\frac{\partial }{\partial y}[12x]+\frac{\partial }{\partial y}[4y]-\frac{\partial }{\partial y}[3z]\\=0-3x+4y-0+5{z}^{2}-0+4-0\\=-3x+4y+5{z}^{2}+4.\end{matrix}$$

To calculate $\partial f\text{/}\partial z,$ we hold *x* and *y* constant and apply the sum, difference, and power rules for functions of one variable:

$$\begin{matrix}\frac{\partial }{\partial z}[{x}^{2}-3xy+2{y}^{2}-4xz+5y{z}^{2}-12x+4y-3z]\\=\frac{\partial }{\partial z}[{x}^{2}]-\frac{\partial }{\partial z}[3xy]+\frac{\partial }{\partial z}[2{y}^{2}]-\frac{\partial }{\partial z}[4xz]+\frac{\partial }{\partial z}[5y{z}^{2}]-\frac{\partial }{\partial z}[12x]+\frac{\partial }{\partial z}[4y]-\frac{\partial }{\partial z}[3z]\\=0-0+0-4x+10yz-0+0-3\\=-4x+10yz-3.\end{matrix}$$

**Checkpoint 4.15.** Use the limit definition of partial derivatives to calculate $\partial f\text{/}\partial x$ for the function

$$f(x,y,z)=2{x}^{2}-4{x}^{2}y+2{y}^{2}+5x{z}^{2}-6x+3z-8.$$

Then find $\partial f\text{/}\partial y$ and $\partial f\text{/}\partial z$ by setting the other two variables constant and differentiating accordingly.

**Solution.** $\frac{\partial f}{\partial x}=4x-8xy+5{z}^{2}-6,\;\frac{\partial f}{\partial y}=-4{x}^{2}+4y,\;\frac{\partial f}{\partial z}=10xz+3$

**Hint.** Use the strategy in the preceding example.

**Example 4.18.** *Calculating Partial Derivatives for a Function of Three Variables.* Calculate the three partial derivatives of the following functions.

1. $f(x,y,z)=\frac{{x}^{2}y-4xz+{y}^{2}}{x-3yz}$
2. $g(x,y,z)=\sin  ({x}^{2}y-z)+\cos  ({x}^{2}-yz)$

**Solution.** In each case, treat all variables as constants except the one whose partial derivative you are calculating.

1. $\begin{matrix}\frac{\partial f}{\partial x} & =\frac{\partial }{\partial x}[\frac{{x}^{2}y-4xz+{y}^{2}}{x-3yz}]\\ & =\frac{\frac{\partial }{\partial x}({x}^{2}y-4xz+{y}^{2})(x-3yz)-({x}^{2}y-4xz+{y}^{2})\frac{\partial }{\partial x}(x-3yz)}{{(x-3yz)}^{2}}\\ & =\frac{(2xy-4z)(x-3yz)-({x}^{2}y-4xz+{y}^{2})(1)}{{(x-3yz)}^{2}}\\ & =\frac{2{x}^{2}y-6x{y}^{2}z-4xz+12y{z}^{2}-{x}^{2}y+4xz-{y}^{2}}{{(x-3yz)}^{2}}\\ & =\frac{{x}^{2}y-6x{y}^{2}z-4xz+12y{z}^{2}+4xz-{y}^{2}}{{(x-3yz)}^{2}}\end{matrix}$ 
$\begin{matrix}\frac{\partial f}{\partial y} & =\frac{\partial }{\partial y}[\frac{{x}^{2}y-4xz+{y}^{2}}{x-3yz}]\\ & =\frac{\frac{\partial }{\partial y}({x}^{2}y-4xz+{y}^{2})(x-3yz)-({x}^{2}y-4xz+{y}^{2})\frac{\partial }{\partial y}(x-3yz)}{{(x-3yz)}^{2}}\\ & =\frac{({x}^{2}+2y)(x-3yz)-({x}^{2}y-4xz+{y}^{2})(-3z)}{{(x-3yz)}^{2}}\\ & =\frac{{x}^{3}-3{x}^{2}yz+2xy-6{y}^{2}z+3{x}^{2}yz-12x{z}^{2}+3{y}^{2}z}{{(x-3yz)}^{2}}\\ & =\frac{{x}^{3}+2xy-3{y}^{2}z-12x{z}^{2}}{{(x-3yz)}^{2}}\end{matrix}$ 
$\begin{matrix}\frac{\partial f}{\partial z} & =\frac{\partial }{\partial z}[\frac{{x}^{2}y-4xz+{y}^{2}}{x-3yz}]\\ & =\frac{\frac{\partial }{\partial z}({x}^{2}y-4xz+{y}^{2})(x-3yz)-({x}^{2}y-4xz+{y}^{2})\frac{\partial }{\partial z}(x-3yz)}{{(x-3yz)}^{2}}\\ & =\frac{(-4x)(x-3yz)-({x}^{2}y-4xz+{y}^{2})(-3y)}{{(x-3yz)}^{2}}\\ & =\frac{-4{x}^{2}+12xyz+3{x}^{2}{y}^{2}-12xyz+3{y}^{3}}{{(x-3yz)}^{2}}\\ & =\frac{-4{x}^{2}+3{x}^{2}{y}^{2}+3{y}^{3}}{{(x-3yz)}^{2}}\end{matrix}$
2. $\begin{matrix}\frac{\partial f}{\partial x} & =\frac{\partial }{\partial x}[\sin  ({x}^{2}y-z)+\cos  ({x}^{2}-yz)]\\ & =(\cos  ({x}^{2}y-z))\frac{\partial }{\partial x}({x}^{2}y-z)-(\sin  ({x}^{2}-yz))\frac{\partial }{\partial x}({x}^{2}-yz)\\ & =2xy\;\cos  ({x}^{2}y-z)-2x\;\sin  ({x}^{2}-yz)\\\frac{\partial f}{\partial y} & =\frac{\partial }{\partial y}[\sin  ({x}^{2}y-z)+\cos  ({x}^{2}-yz)]\\ & =(\cos  ({x}^{2}y-z))\frac{\partial }{\partial y}({x}^{2}y-z)-(\sin  ({x}^{2}-yz))\frac{\partial }{\partial y}({x}^{2}-yz)\\ & ={x}^{2}\cos  ({x}^{2}y-z)+z\;\sin  ({x}^{2}-yz)\\\frac{\partial f}{\partial z} & =\frac{\partial }{\partial z}[\sin  ({x}^{2}y-z)+\cos  ({x}^{2}-yz)]\\ & =(\cos  ({x}^{2}y-z))\frac{\partial }{\partial z}({x}^{2}y-z)-(\sin  ({x}^{2}-yz))\frac{\partial }{\partial z}({x}^{2}-yz)\\ & =-\cos  ({x}^{2}y-z)+y\;\sin  ({x}^{2}-yz)\end{matrix}$

**Checkpoint 4.16.** Calculate $\partial f\text{/}\partial x,$ $\partial f\text{/}\partial y,$ and $\partial f\text{/}\partial z$ for the function $f(x,y,z)=\sec  ({x}^{2}y)-\tan  ({x}^{3}y{z}^{2}).$

**Solution.** $\begin{matrix}\frac{\partial f}{\partial x}=2xy\;\sec  ({x}^{2}y)\tan  ({x}^{2}y)-3{x}^{2}y{z}^{2}{\sec  }^{2}({x}^{3}y{z}^{2})\\\frac{\partial f}{\partial y}={x}^{2}\sec  ({x}^{2}y)\tan  ({x}^{2}y)-{x}^{3}{z}^{2}{\sec  }^{2}({x}^{3}y{z}^{2})\\\frac{\partial f}{\partial z}=-2{x}^{3}yz\;{\sec  }^{2}({x}^{3}y{z}^{2})\end{matrix}$

**Hint.** Use the strategy in the preceding example.

### Higher-Order Partial Derivatives

Consider the function

$$f(x,y)=2{x}^{3}-4x{y}^{2}+5{y}^{3}-6xy+5x-4y+12.$$

Its partial derivatives are

$$\frac{\partial f}{\partial x}=6{x}^{2}-4{y}^{2}-6y+5\;\text{and}\;\frac{\partial f}{\partial y}=-8xy+15{y}^{2}-6x-4.$$

Each of these partial derivatives is a function of two variables, so we can calculate partial derivatives of these functions. Just as with derivatives of single-variable functions, we can call these *second-order derivatives, third-order derivatives*, and so on. In general, they are referred to as *higher-order partial derivatives*. There are four second-order partial derivatives for any function (provided they all exist):

$$\frac{{\partial }^{2}f}{\partial {x}^{2}}=\frac{\partial }{\partial x}[\frac{\partial f}{\partial x}],\;\frac{{\partial }^{2}f}{\partial x\partial y}=\frac{\partial }{\partial x}[\frac{\partial f}{\partial y}],\;\frac{{\partial }^{2}f}{\partial y\partial x}=\frac{\partial }{\partial y}[\frac{\partial f}{\partial x}],\;\frac{{\partial }^{2}f}{\partial {y}^{2}}=\frac{\partial }{\partial y}[\frac{\partial f}{\partial y}].$$

An alternative notation for each is ${f}_{xx},{f}_{yx},{f}_{xy},$ and ${f}_{yy},$ respectively. Higher-order partial derivatives calculated with respect to different variables, such as ${f}_{xy}$ and ${f}_{yx},$ are commonly called *mixed partial derivatives*.

**Example 4.19.** *Calculating Second Partial Derivatives.* Calculate all four second partial derivatives for the function

$$f(x,y)=x{e}^{-3y}+\sin  (2x-5y).$$

**Solution.** To calculate ${\partial }^{2}f\text{/}d{x}^{2}$ and ${\partial }^{2}f\text{/}\partial y\partial x,$ we first calculate $\partial f\text{/}\partial x\text{:}$

$$\frac{\partial f}{\partial x}={e}^{-3y}+2\;\cos  (2x-5y).$$

To calculate ${\partial }^{2}f\text{/}d{x}^{2},$ differentiate $\partial f\text{/}\partial x$ with respect to $x\text{:}$

$$\begin{matrix}\frac{{\partial }^{2}f}{\partial {x}^{2}} & =\frac{\partial }{\partial x}[\frac{\partial f}{\partial x}]\\ & =\frac{\partial }{\partial x}[{e}^{-3y}+2\;\cos  (2x-5y)]\\ & =-4\;\sin  (2x-5y).\end{matrix}$$

To calculate ${\partial }^{2}f\text{/}\partial y\partial x,$ differentiate $\partial f\text{/}\partial x$ with respect to $y\text{:}$

$$\begin{matrix}\frac{{\partial }^{2}f}{\partial y\partial x} & =\frac{\partial }{\partial y}[\frac{\partial f}{\partial x}]\\ & =\frac{\partial }{\partial y}[{e}^{-3y}+2\;\cos  (2x-5y)]\\ & =-3{e}^{-3y}+10\;\sin  (2x-5y).\end{matrix}$$

To calculate ${\partial }^{2}f\text{/}\partial x\partial y$ and ${\partial }^{2}f\text{/}d{y}^{2},$ first calculate $\partial f\text{/}\partial y\text{:}$

$$\frac{\partial f}{\partial y}=-3x{e}^{-3y}-5\;\cos  (2x-5y).$$

To calculate ${\partial }^{2}f\text{/}\partial x\partial y,$ differentiate $\partial f\text{/}\partial y$ with respect to $x\text{:}$

$$\begin{matrix}\frac{{\partial }^{2}f}{\partial x\partial y} & =\frac{\partial }{\partial x}[\frac{\partial f}{\partial y}]\\ & =\frac{\partial }{\partial x}[-3x{e}^{-3y}-5\;\cos  (2x-5y)]\\ & =-3{e}^{-3y}+10\;\sin  (2x-5y).\end{matrix}$$

To calculate ${\partial }^{2}f\text{/}\partial {y}^{2},$ differentiate $\partial f\text{/}\partial y$ with respect to $y\text{:}$

$$\begin{matrix}\frac{{\partial }^{2}f}{\partial {y}^{2}} & =\frac{\partial }{\partial y}[\frac{\partial f}{\partial y}]\\ & =\frac{\partial }{\partial y}[-3x{e}^{-3y}-5\;\cos  (2x-5y)]\\ & =9x{e}^{-3y}-25\;\sin  (2x-5y).\end{matrix}$$

**Checkpoint 4.17.** Calculate all four second partial derivatives for the function

$$f(x,y)=\sin  (3x-2y)+\cos  (x+4y).$$

**Solution.** $\begin{matrix}\frac{{\partial }^{2}f}{\partial {x}^{2}}=-9\;\sin  (3x-2y)-\cos  (x+4y)\\\frac{{\partial }^{2}f}{\partial x\partial y}=6\;\sin  (3x-2y)-4\;\cos  (x+4y)\\\frac{{\partial }^{2}f}{\partial y\partial x}=6\;\sin  (3x-2y)-4\;\cos  (x+4y)\\\frac{{\partial }^{2}f}{\partial {y}^{2}}=-4\;\sin  (3x-2y)-16\;\cos  (x+4y)\end{matrix}$

**Hint.** Follow the same steps as in the previous example.

At this point we should notice that, in both Example 4.19 and the checkpoint, it was true that ${\partial }^{2}f\text{/}\partial x\partial y={\partial }^{2}f\text{/}\partial y\partial x.$ Under certain conditions, this is always true. In fact, it is a direct consequence of the following theorem.

> **Equality of Mixed Partial Derivatives (Clairaut’s Theorem).** Suppose that $f(x,y)$ is defined on an open disk $D$ that contains the point $(a,b).$ If the functions ${f}_{xy}$ and ${f}_{yx}$ are continuous on $D,$ then ${f}_{xy}={f}_{yx}.$

Clairaut’s theorem guarantees that as long as mixed second-order derivatives are continuous, the order in which we choose to differentiate the functions (i.e., which variable goes first, then second, and so on) does not matter. It can be extended to higher-order derivatives as well. The proof of Clairaut’s theorem can be found in most advanced calculus books.

Two other second-order partial derivatives can be calculated for any function $f(x,y).$ The partial derivative ${f}_{xx}$ is equal to the partial derivative of ${f}_{x}$ with respect to $x,$ and ${f}_{yy}$ is equal to the partial derivative of ${f}_{y}$ with respect to $y.$

### Partial Differential Equations

In Introduction to Differential Equations, we studied differential equations in which the unknown function had one independent variable. A *partial differential equation* is an equation that involves an unknown function of more than one independent variable and one or more of its partial derivatives. Examples of partial differential equations are

$${u}_{t}={c}^{2}({u}_{xx}+{u}_{yy})$$

(heat equation in two dimensions)

$${u}_{tt}={c}^{2}({u}_{xx}+{u}_{yy})$$

(wave equation in two dimensions)

$${u}_{xx}+{u}_{yy}=0$$

(Laplace’s equation in two dimensions)

In the first two equations, the unknown function $u$ has three independent variables—$t,x,\;\text{and}\;y$—and $c$ is an arbitrary constant. The independent variables $x\;\text{and}\;y$ are considered to be spatial variables, and the variable $t$ represents time. In Laplace’s equation, the unknown function $u$ has two independent variables $x\;\text{and}\;y.$

**Example 4.20.** *A Solution to the Wave Equation.* Verify that

$$u(x,y,t)=5\;\sin  (3pix)\sin  (4piy)\cos  (10pit)$$

is a solution to the wave equation

$${u}_{tt}=4({u}_{xx}+{u}_{yy}).$$

**Solution.** First, we calculate ${u}_{tt},{u}_{xx},$ and ${u}_{yy}\text{:}$

$$\begin{matrix}{u}_{tt} & = & \frac{\partial }{\partial t}[\frac{\partial u}{\partial t}]\\ & = & \frac{\partial }{\partial t}[5\;\sin  (3pix)\sin  (4piy)(-10pi\;\sin  (10pit))]\\ & = & \frac{\partial }{\partial t}[-50pi\;\sin  (3pix)\sin  (4piy)\sin  (10pit)]\\ & = & -500{pi}^{2}\sin  (3pix)\sin  (4piy)\cos  (10pit)\\{u}_{xx} & = & \frac{\partial }{\partial x}[\frac{\partial u}{\partial x}]\\ & = & \frac{\partial }{\partial x}[15pi\;\cos  (3pix)\sin  (4piy)\cos  (10pit)]\\ & = & -45{pi}^{2}\sin  (3pix)\sin  (4piy)\cos  (10pit)\\{u}_{yy} & = & \frac{\partial }{\partial y}[\frac{\partial u}{\partial y}]\\ & = & \frac{\partial }{\partial y}[5\;\sin  (3pix)(4pi\;\cos  (4piy))\cos  (10pit)]\\ & = & \frac{\partial }{\partial y}[20pi\;\sin  (3pix)\cos  (4piy)\cos  (10pit)]\\ & = & -80{pi}^{2}\sin  (3pix)\sin  (4piy)\cos  (10pit).\end{matrix}$$

Next, we substitute each of these into the right-hand side of Section 4.5 and simplify:

$$\begin{matrix}4({u}_{xx}+{u}_{yy}) & =4(-45{pi}^{2}\sin  (3pix)\sin  (4piy)\cos  (10pit)+-80{pi}^{2}\sin  (3pix)\sin  (4piy)\cos  (10pit))\\ & =4(-125{pi}^{2}\sin  (3pix)\sin  (4piy)\cos  (10pit))\\ & =-500{pi}^{2}\sin  (3pix)\sin  (4piy)\cos  (10pit)\\ & ={u}_{tt}.\end{matrix}$$

This verifies the solution.

**Checkpoint 4.18.** Verify that $u(x,y,t)=2\;\sin  (\frac{x}{3})\sin  (\frac{y}{4}){e}^{-25t\text{/}16}$ is a solution to the heat equation

$${u}_{t}=9({u}_{xx}+{u}_{yy}).$$

**Hint.** Calculate the partial derivatives and substitute into the right-hand side.

Since the solution to the two-dimensional heat equation is a function of three variables, it is not easy to create a visual representation of the solution. We can graph the solution for fixed values of *t*, which amounts to snapshots of the heat distributions at fixed times. These snapshots show how the heat is distributed over a two-dimensional surface as time progresses. The graph of the preceding solution at time $t=0$ appears in the following figure. As time progresses, the extremes level out, approaching zero as *t* approaches infinity.

![A complicated curve in xyz space with many sinusoidally alternating local maxima and minima.](images/CNX_Calc_Figure_14_03_003.jpg)

If we consider the heat equation in one dimension, then it is possible to graph the solution over time. The heat equation in one dimension becomes

$${u}_{t}={c}^{2}{u}_{xx},$$

where ${c}^{2}$ represents the thermal diffusivity of the material in question. A solution of this differential equation can be written in the form

$${u}_{m}(x,t)={e}^{-{pi}^{2}{m}^{2}{c}^{2}t}\sin  (mpix)$$

where $m$ is any positive integer. A graph of this solution using $m=1$ appears in Figure 4.23, where the initial temperature distribution over a wire of length $1$ is given by $u(x,0)=\sin  \;pix.$ Notice that as time progresses, the wire cools off. This is seen because, from left to right, the highest temperature (which occurs in the middle of the wire) decreases and changes color from red to blue.

![Graph of a solution of the heat equation in one dimension over time.](images/CNX_Calc_Figure_14_03_004.jpg)

> **Lord Kelvin and the Age of Earth.**
> ![(a) William Thomson (Lord Kelvin), 1824-1907, was a British physicist and electrical engineer; (b) Kelvin used the heat diffusion equation to estimate the age of Earth (credit: modification of work by NASA).](images/CNX_Calc_Figure_14_03_006.jpg)
> During the late 1800s, the scientists of the new field of geology were coming to the conclusion that Earth must be “millions and millions” of years old. At about the same time, Charles Darwin had published his treatise on evolution. Darwin’s view was that evolution needed many millions of years to take place, and he made a bold claim that the Weald chalk fields, where important fossils were found, were the result of $300$ million years of erosion.
> At that time, eminent physicist William Thomson (Lord Kelvin) used an important partial differential equation, known as the *heat diffusion equation*, to estimate the age of Earth by determining how long it would take Earth to cool from molten rock to what we had at that time. His conclusion was a range of $20\;\text{to}\;400$ million years, but most likely about $50$ million years. For many decades, the proclamations of this irrefutable icon of science did not sit well with geologists or with Darwin.
> > Read Kelvin’s [paper](http://www.openstax.org/l/20_KelEarthAge) on estimating the age of the Earth.
> Kelvin made reasonable assumptions based on what was known in his time, but he also made several assumptions that turned out to be wrong. One incorrect assumption was that Earth is solid and that the cooling was therefore via conduction only, hence justifying the use of the diffusion equation. But the most serious error was a forgivable one—omission of the fact that Earth contains radioactive elements that continually supply heat beneath Earth’s mantle. The discovery of radioactivity came near the end of Kelvin’s life and he acknowledged that his calculation would have to be modified.
> Kelvin used the simple one-dimensional model applied only to Earth’s outer shell, and derived the age from graphs and the roughly known temperature gradient near Earth’s surface. Let’s take a look at a more appropriate version of the diffusion equation in radial coordinates, which has the form
> $$\frac{\partial T}{\partial t}=K[\frac{{\partial }^{2}T}{{\partial }^{2}r}+\frac{2}{r}\;\frac{\partial T}{\partial r}].$$
> Here, $T(r,t)$ is temperature as a function of $r$ (measured from the center of Earth) and time $t.$ $K$ is the heat conductivity—for molten rock, in this case. The standard method of solving such a partial differential equation is by separation of variables, where we express the solution as the product of functions containing each variable separately. In this case, we would write the temperature as
> $$T(r,t)=R(r)f(t).$$
> 1. Substitute this form into Section 4.3 and, noting that $f(t)$ is constant with respect to distance $(r)$ and $R(r)$ is constant with respect to time $(t),$ show that
>   $$\frac{1}{f}\;\frac{\partial f}{\partial t}=\frac{K}{R}[\frac{{\partial }^{2}R}{\partial {r}^{2}}+\frac{2}{r}\;\frac{\partial R}{\partial r}].$$
> 2. This equation represents the separation of variables we want. The left-hand side is only a function of $t$ and the right-hand side is only a function of $r,$ and they must be equal for all values of $r\;\text{and}\;t.$ Therefore, they both must be equal to a constant. Let’s call that constant $-{lambda}^{2}.$ (The convenience of this choice is seen on substitution.) So, we have
>   $$\frac{1}{f}\;\frac{\partial f}{\partial t}=-{lambda}^{2}\;\text{and}\;\frac{K}{R}[\frac{{\partial }^{2}R}{\partial {r}^{2}}+\frac{2}{r}\;\frac{\partial R}{\partial r}]=-{lambda}^{2}.$$
>   Now, we can verify through direct substitution for each equation that the solutions are $f(t)=A{e}^{-{lambda}^{2}t}$ and $R(r)=B(\frac{\sin  \;alphar}{r})+C(\frac{\cos  \;alphar}{r}),$ where $alpha=lambda\text{/}\sqrt{K}.$ Note that $f(t)=A{e}^{+lambda{n}^{2}t}$ is also a valid solution, so we could have chosen $+{lambda}^{2}$ for our constant. Can you see why it would not be valid for this case as time increases?
> 3. Let’s now apply boundary conditions.
>   1. The temperature must be finite at the center of Earth, $r=0.$ Which of the two constants, $B$ or $C,$ must therefore be zero to keep $R$ finite at $r=0?$ (Recall that $\sin  (alphar)\text{/}r\to alpha=$ as $r\to 0,$ but $\cos  (alphar)\text{/}r$ behaves very differently.)
>   2. Kelvin argued that when magma reaches Earth’s surface, it cools very rapidly. A person can often touch the surface within weeks of the flow. Therefore, the surface reached a moderate temperature very early and remained nearly constant at a surface temperature ${T}_{s}.$ For simplicity, let’s set $T=0\;\text{at}\;r={R}_{E}$ and find $alpha$ such that this is the temperature there for all time $t.$ (Kelvin took the value to be $300\;\text{K}\approx 80^\circ \text{F}.$ We can add this $300\;\text{K}$ constant to our solution later.) For this to be true, the sine argument must be zero at $r={R}_{E}.$ Note that $alpha$ has an infinite series of values that satisfies this condition. Each value of $alpha$ represents a valid solution (each with its own value for $A).$ The total or general solution is the sum of all these solutions.
>   3. At $t=0,$ we assume that all of Earth was at an initial hot temperature ${T}_{0}$ (Kelvin took this to be about $7000\;\text{K}.)$ The application of this boundary condition involves the more advanced application of Fourier coefficients. As noted in part b. each value of ${alpha}_{n}$ represents a valid solution, and the general solution is a sum of all these solutions. This results in a series solution:
>     $$T(r,t)=(\frac{{T}_{0}{R}_{\text{E}}}{pi})\sum_{n}\frac{{(-1)}^{n-1}}{n}{e}^{-lambda{n}^{2}t}\frac{\sin  ({alpha}_{n}r)}{r},\text{where}\;{alpha}_{n}=npi\text{/}{R}_{\text{E}}.$$
> Note how the values of ${alpha}_{n}$ come from the boundary condition applied in part b. The term $\frac{-{1}^{n-1}}{n}$ is the constant ${A}_{n}$ for each term in the series, determined from applying the Fourier method. Letting $beta=\frac{pi}{{R}_{\text{E}}},$ examine the first few terms of this solution shown here and note how ${lambda}^{2}$ in the exponential causes the higher terms to decrease quickly as time progresses:
> $$T(r,t)=\frac{{T}_{0}{R}_{\text{E}}}{pir}(\begin{matrix}{e}^{-K{beta}^{2}t}(\sin  \;betar)-\frac{1}{2}{e}^{-4K{beta}^{2}t}(\sin  \;2betar)+\frac{1}{3}{e}^{-9K{beta}^{2}t}(\sin  \;3betar)\\-\frac{1}{4}{e}^{-16K{beta}^{2}t}(\sin  \;4betar)+\frac{1}{5}{e}^{-25K{beta}^{2}t}(\sin  \;5betar)...\end{matrix}).$$
> Near time $t=0,$ many terms of the solution are needed for accuracy. Inserting values for the conductivity $K$ and $beta=pi\text{/}{R}_{\text{E}}$ for time approaching merely thousands of years, only the first few terms make a significant contribution. Kelvin only needed to look at the solution near Earth’s surface (Figure 4.25) and, after a long time, determine what time best yielded the estimated temperature gradient known during his era $(1^\circ \text{F}$ increase per $50\;\text{ft}).$ He simply chose a range of times with a gradient close to this value. In Figure 4.25, the solutions are plotted and scaled, with the $300-\text{K}$ surface temperature added. Note that the center of Earth would be relatively cool. At the time, it was thought Earth must be solid.
> ![Temperature versus radial distance from the center of Earth. (a) Kelvin’s results, plotted to scale. (b) A close-up of the results at a depth of $4.0\;\text{mi}$ below Earth’s surface.](images/CNX_Calc_Figure_14_03_005.jpg)
> **Epilog**
> On May $20,1904,$ physicist Ernest Rutherford spoke at the Royal Institution to announce a revised calculation that included the contribution of radioactivity as a source of Earth’s heat. In Rutherford’s own words:
> “I came into the room, which was half-dark, and presently spotted Lord Kelvin in the audience, and realised that I was in for trouble at the last part of my speech dealing with the age of the Earth, where my views conflicted with his. To my relief, Kelvin fell fast asleep, but as I came to the important point, I saw the old bird sit up, open an eye and cock a baleful glance at me.
> Then a sudden inspiration came, and I said Lord Kelvin had limited the age of the Earth, *provided no new source* [*of heat*] *was discovered*. That prophetic utterance referred to what we are now considering tonight, radium! Behold! The old boy beamed upon me.”
> Rutherford calculated an age for Earth of about $500$ million years. Today’s accepted value of Earth’s age is about $4.6$ billion years.

### Key Concepts

- A partial derivative is a derivative involving a function of more than one independent variable.
- To calculate a partial derivative with respect to a given variable, treat all the other variables as constants and use the usual differentiation rules.
- Higher-order partial derivatives can be calculated in the same way as higher-order derivatives.

### Key Equations

|  |  |
|---|---|
| **Partial derivative of $f$ with respect to $x$** | $\frac{\partial f}{\partial x}=\lim_{h\to 0}\frac{f(x+h,y)-f(x,y)}{h}$ |
| **Partial derivative of $f$ with respect to $y$** | $\frac{\partial f}{\partial y}=\lim_{k\to 0}\frac{f(x,y+k)-f(x,y)}{k}$ |

### Exercises

For the following exercises, calculate the partial derivative using the limit definitions only.

**1.** $\frac{\partial z}{\partial x}$ for $z={x}^{2}-3xy+{y}^{2}$

**2.** $\frac{\partial z}{\partial y}$ for $z={x}^{2}-3xy+{y}^{2}$

**Solution.** $\frac{\partial z}{\partial y}=-3x+2y$

For the following exercises, calculate the sign of the partial derivative using the graph of the surface.

![A partial paraboloid with vertex at the origin and pointing up.](images/CNX_Calc_Figure_14_03_201.jpg)

**3.** ${f}_{x}(1,1)$

**4.** ${f}_{x}(-1,1)$

**Solution.** The sign is negative.

**5.** ${f}_{y}(1,1)$

**6.** ${f}_{x}(0,0)$

**Solution.** The partial derivative is zero at the origin.

For the following exercises, calculate the partial derivatives.

**7.** $\frac{\partial z}{\partial x}$ for $z=\sin  (3x)\cos  (3y)$

**8.** $\frac{\partial z}{\partial y}$ for $z=\sin  (3x)\cos  (3y)$

**Solution.** $\frac{\partial z}{\partial y}=-3\;\sin  (3x)\sin  (3y)$

**9.** $\frac{\partial z}{\partial x}$ and $\frac{\partial z}{\partial y}$ for $z={x}^{8}{e}^{3y}$

**10.** $\frac{\partial z}{\partial x}$ and $\frac{\partial z}{\partial y}$ for $z=\ln  ({x}^{6}+{y}^{4})$

**Solution.** $\frac{\partial z}{\partial x}=\frac{6{x}^{5}}{{x}^{6}+{y}^{4}};\frac{\partial z}{\partial y}=\frac{4{y}^{3}}{{x}^{6}+{y}^{4}}$

**11.** Find ${f}_{y}(x,y)$ for $f(x,y)={e}^{xy}\cos  (x)\sin  (y).$

**12.** Let $z={e}^{xy}.$ Find $\frac{\partial z}{\partial x}$ and $\frac{\partial z}{\partial y}.$

**Solution.** $\frac{\partial z}{\partial x}=y{e}^{xy};\frac{\partial z}{\partial y}=x{e}^{xy}$

**13.** Let $z=\ln  (\frac{x}{y}).$ Find $\frac{\partial z}{\partial x}$ and $\frac{\partial z}{\partial y}.$

**14.** Let $z=\tan  (2x-y).$ Find $\frac{\partial z}{\partial x}$ and $\frac{\partial z}{\partial y}.$

**Solution.** $\frac{\partial z}{\partial x}=2\;{\sec  }^{2}(2x-y),\frac{\partial z}{\partial y}=-{\sec  }^{2}(2x-y)$

**15.** Let $z=\sinh  (2x+3y).$ Find $\frac{\partial z}{\partial x}$ and $\frac{\partial z}{\partial y}.$

**16.** Let $f(x,y)=\arctan  (\frac{y}{x}).$ Evaluate ${f}_{x}(2,-2)$ and ${f}_{y}(2,-2).$

**Solution.** ${f}_{x}(2,-2)=\frac{1}{4}={f}_{y}(2,-2)$

**17.** Let $f(x,y)=\frac{xy}{x-y}.$ Find ${f}_{x}(2,-2)$ and ${f}_{y}(2,-2).$

**18.** Find $\frac{\partial z}{\partial x}$ at $(0,1)$ for $z={e}^{-x}\cos  (y).$ Evaluate the partial derivatives at point $P(0,1).$

**Solution.** $\frac{\partial z}{\partial x}=-\cos  (1)$

**19.** Given $f(x,y,z)={x}^{3}y{z}^{2},$ find $\frac{{\partial }^{2}f}{\partial x\partial y}$ and ${f}_{z}(1,1,1).$

**20.** Given $f(x,y,z)=2\;\sin  (x+y),$ find ${f}_{x}(0,\frac{pi}{2},-4),$ ${f}_{y}(0,\frac{pi}{2},-4),$ and ${f}_{z}(0,\frac{pi}{2},-4).$

**Solution.** $\begin{matrix}{f}_{x}=0, & {f}_{y}=0, & {f}_{z}=0\end{matrix}$

**21.** The area of a parallelogram with adjacent side lengths that are $a\;\text{and}\;b,$ and in which the angle between these two sides is $theta,$ is given by the function $A(a,b,theta)=ba\;\sin  (theta).$ Find the rate of change of the area of the parallelogram with respect to the following:

1. Side *a*
2. Side *b*
3. $\text{Angle}\;theta$

**22.** Express the volume of a right circular cylinder as a function of two variables:

1. its radius $r$ and its height $h.$
2. Show that the rate of change of the volume of the cylinder with respect to its radius is the product of its circumference multiplied by its height.
3. Show that the rate of change of the volume of the cylinder with respect to its height is equal to the area of the circular base.

**Solution.** a. $V(r,h)=pi{r}^{2}h$ b. $\frac{\partial V}{\partial r}=2pirh$ c. $\frac{\partial V}{\partial h}=pi{r}^{2}$

**23.** Calculate $\frac{\partial w}{\partial z}$ for $w=z\;\sin  (x{y}^{2}+2z).$

Find the indicated higher-order partial derivatives.

**24.** ${f}_{xy}$ for $z=\ln  (x-y)$

**Solution.** ${f}_{xy}=\frac{1}{{(x-y)}^{2}}$

**25.** ${f}_{yx}$ for $z=\ln  (x-y)$

**26.** Let $z={x}^{2}+3xy+2{y}^{2}.$ Find $\frac{{\partial }^{2}z}{\partial {x}^{2}}$ and $\frac{{\partial }^{2}z}{\partial {y}^{2}}.$

**Solution.** $\frac{{\partial }^{2}z}{\partial {x}^{2}}=2,\frac{{\partial }^{2}z}{\partial {y}^{2}}=4$

**27.** Given $z={e}^{x}\tan  \;y,$ find $\frac{{\partial }^{2}z}{\partial x\partial y}$ and $\frac{{\partial }^{2}z}{\partial y\partial x}.$

**28.** Given $f(x,y,z)=xyz,$ find ${f}_{xyy},{f}_{yxy},$ and ${f}_{yyx}.$

**Solution.** ${f}_{xyy}={f}_{yxy}={f}_{yyx}=0$

**29.** Given $f(x,y,z)={e}^{-2x}\sin  ({z}^{2}y),$ show that ${f}_{xyy}={f}_{yxy}.$

**30.** Show that $z=\frac{1}{2}({e}^{y}-{e}^{-y})\sin  \;x$ is a solution of the differential equation $\frac{{\partial }^{2}z}{\partial {x}^{2}}+\frac{{\partial }^{2}z}{\partial {y}^{2}}=0.$

**Solution.** $\begin{matrix}\frac{{d}^{2}z}{d{x}^{2}} & = & -\frac{1}{2}({e}^{y}-{e}^{-y})\sin  \;x\\\frac{{d}^{2}z}{d{y}^{2}} & = & \frac{1}{2}({e}^{y}-{e}^{-y})\sin  \;x\\\frac{{d}^{2}z}{d{x}^{2}}+\frac{{d}^{2}z}{d{y}^{2}} & = & 0\end{matrix}$

**31.** Find ${f}_{xx}(x,y)$ for $f(x,y)=\frac{4{x}^{2}}{y}+\frac{{y}^{2}}{2x}.$

**32.** Let $f(x,y,z)={x}^{2}{y}^{3}z-3x{y}^{2}{z}^{3}+5{x}^{2}z-{y}^{3}z.$ Find ${f}_{xyz}.$

**Solution.** ${f}_{xyz}=6{y}^{2}x-18y{z}^{2}$

**33.** Let $F(x,y,z)={x}^{3}y{z}^{2}-2{x}^{2}yz+3xz-2{y}^{3}z.$ Find ${F}_{xyz}.$

**34.** Given $f(x,y)={x}^{2}+x-3xy+{y}^{3}-5,$ find all points at which ${f}_{x}={f}_{y}=0$ simultaneously.

**Solution.** $(\frac{1}{4},\frac{1}{2}),(1,1)$

**35.** Given $f(x,y)=2{x}^{2}+2xy+{y}^{2}+2x-3,$ find all points at which $\frac{\partial f}{\partial x}=0$ and $\frac{\partial f}{\partial y}=0$ simultaneously.

**36.** Given $f(x,y)={y}^{3}-3y{x}^{2}-3{y}^{2}-3{x}^{2}+1,$ find all points on $f$ at which ${f}_{x}={f}_{y}=0$ simultaneously.

**Solution.** $(0,0),(0,2),(\sqrt{3},-1),(-\sqrt{3},-1)$

**37.** Given $f(x,y)=15{x}^{3}-3xy+15{y}^{3},$ find all points at which ${f}_{x}(x,y)={f}_{y}(x,y)=0$ simultaneously.

**38.** Show that $z={e}^{x}\sin  \;y$ satisfies the equation $\frac{{\partial }^{2}z}{\partial {x}^{2}}+\frac{{\partial }^{2}z}{\partial {y}^{2}}=0.$

**Solution.** $\frac{{\partial }^{2}z}{\partial {x}^{2}}+\frac{{\partial }^{2}z}{\partial {y}^{2}}={e}^{x}\sin  (y)-{e}^{x}\sin  \;y=0$

**39.** Show that $f(x,y)=\ln  ({x}^{2}+{y}^{2})$ solves Laplace’s equation $\frac{{\partial }^{2}z}{\partial {x}^{2}}+\frac{{\partial }^{2}z}{\partial {y}^{2}}=0.$

**40.** Show that $z={e}^{-t}\cos  (\frac{x}{c})$ satisfies the heat equation $\frac{\partial z}{\partial t}={c}^{2}\left( \frac{{\partial }^{2}z}{\partial {x}^{2}} \right)$

**Solution.** ${c}^{2}\frac{{\partial }^{2}z}{\partial {x}^{2}}={e}^{-t}\cos  (\frac{x}{c})$

**41.** Find $\lim_{\Delta x\to 0}\frac{f(x+\Delta x\text{,}y)-f(x,y)}{\Delta x}$ for $f(x,y)=-7x-2xy+7y.$

**42.** Find $\lim_{\Delta y\to 0}\frac{f(x,y+\Delta y)-f(x,y)}{\Delta y}$ for $f(x,y)=-7x-2xy+7y.$

**Solution.** $\frac{\partial f}{\partial y}=-2x+7$

**43.** Find $\lim_{\Delta x\to 0}\frac{\Delta f}{\Delta x}=\lim_{\Delta x\to 0}\frac{f(x+\Delta x,y)-f(x,y)}{\Delta x}$ for $f(x,y)={x}^{2}{y}^{2}+xy+y.$

**44.** Find $\lim_{\Delta x\to 0}\frac{\Delta f}{\Delta x}=\lim_{\Delta x\to 0}\frac{f(x+\Delta x,y)-f(x,y)}{\Delta x}$ for $f(x,y)=\sin  (xy).$

**Solution.** $\frac{\partial f}{\partial x}=y\;\cos  \;xy$

**45.** The function $P(T,V)=\frac{nRT}{V}$ gives the pressure at a point in a gas as a function of temperature $T$ and volume $V.$ The letters $n\;\text{and}\;R$ are constants. Find $\frac{\partial P}{\partial V}$ and $\frac{\partial P}{\partial T},$ and explain what these quantities represent.

**46.** The equation for heat flow in the $xy\text{-plane}$ is $\frac{\partial f}{\partial t}=\frac{{\partial }^{2}f}{\partial {x}^{2}}+\frac{{\partial }^{2}f}{\partial {y}^{2}}.$ Show that $f(x,y,t)={e}^{-2t}\sin  \;x\;\sin  \;y$ is a solution.

**47.** The basic wave equation is ${f}_{tt}={f}_{xx}.$ Verify that $f(x,t)=\sin  (x+t)$ and $f(x,t)=\sin  (x-t)$ are solutions.

**48.** The law of cosines can be thought of as a function of three variables. Let $x,y,$ and $theta$ be two sides of any triangle where the angle $theta$ is the included angle between the two sides. Then, $F(x,y,theta)={x}^{2}+{y}^{2}-2xy\;\cos  \;theta$ gives the square of the third side of the triangle. Find $\frac{\partial F}{\partial theta}$ and $\frac{\partial F}{\partial x}$ when $x=2,y=3,$ and $theta=\frac{pi}{6}.$

**Solution.** $\frac{\partial F}{\partial theta}=6,\frac{\partial F}{\partial x}=4-3\sqrt{3}$

**49.** Suppose the sides of a rectangle are changing with respect to time. The first side is changing at a rate of $2$ in./sec whereas the second side is changing at the rate of $4$ in/sec. How fast is the diagonal of the rectangle changing when the first side measures $16$ in. and the second side measures $20$ in.? (Round answer to three decimal places.)

**50.** A Cobb-Douglas production function is $f(x,y)=200{x}^{0.7}{y}^{0.3},$ where $x\;\text{and}\;y$ represent the amount of labor and capital available. Let $x=500$ and $y=1000.$ Find $\frac{\partial f}{\partial x}$ and $\frac{\partial f}{\partial y}$ at these values, which represent the marginal productivity of labor and capital, respectively.

**Solution.** $\frac{\partial f}{\partial x}$ at $(500,1000)=172.36,$ $\frac{\partial f}{\partial y}$ at $(500,1000)=36.93$

**51.** The apparent temperature index is a measure of how the temperature feels, and it is based on two variables: $h,$ which is relative humidity, and $t,$ which is the air temperature.

$A=0.885t-22.4h+1.20th-0.544.$ Find $\frac{\partial A}{\partial t}$ and $\frac{\partial A}{\partial h}$ when $t=20^\circ \text{F}$ and $h=0.90.$

### Key Terms

- **higher-order partial derivatives** — second-order or higher partial derivatives, regardless of whether they are mixed partial derivatives
- **mixed partial derivatives** — second-order or higher partial derivatives, in which at least two of the differentiations are with respect to different variables
- **partial derivative** — a derivative of a function of more than one independent variable in which all the variables but one are held constant
- **partial differential equation** — an equation that involves an unknown function of more than one independent variable and one or more of its partial derivatives


## 4.4. Tangent Planes and Linear Approximations


**Learning Objectives.**

- Determine the equation of a plane tangent to a given surface at a point.
- Use the tangent plane to approximate a function of two variables at a point.
- Explain when a function of two variables is differentiable.
- Use the total differential to approximate the change in a function of two variables.

In this section, we consider the problem of finding the tangent plane to a surface, which is analogous to finding the equation of a tangent line to a curve when the curve is defined by the graph of a function of one variable, $y=f(x).$ The slope of the tangent line at the point $x=a$ is given by $m=f\prime (a);$ what is the slope of a tangent plane? We learned about the equation of a plane in Equations of Lines and Planes in Space; in this section, we see how it can be applied to the problem at hand.

### Tangent Planes

Intuitively, it seems clear that, in a plane, only one line can be tangent to a curve at a point. However, in three-dimensional space, many lines can be tangent to a given point. If these lines lie in the same plane, they determine the tangent plane at that point. A tangent plane at a regular point contains all of the lines tangent to that point. A more intuitive way to think of a tangent plane is to assume the surface is smooth at that point (no corners). Then, a tangent line to the surface at that point in any direction does not have any abrupt changes in slope because the direction changes smoothly.

> **Definition.** Let ${P}_{0}=({x}_{0},{y}_{0},{z}_{0})$ be a point on a surface $S,$ and let $C$ be any curve passing through ${P}_{0}$ and lying entirely in $S.$ If the tangent lines to all such curves $C$ at ${P}_{0}$ lie in the same plane, then this plane is called the *tangent plane* to $S$ at ${P}_{0}$ (Figure 4.26).

![The tangent plane to a surface $S$ at a point ${P}_{0}$ contains all the tangent lines to curves in $S$ that pass through ${P}_{0}.$](images/CNX_Calc_Figure_14_04_004.jpg)

For a tangent plane to a surface to exist at a point on that surface, it is sufficient for the function that defines the surface to be differentiable at that point, defined later in this section. We define the term tangent plane here and then explore the idea intuitively.

> **Definition.** Let $S$ be a surface defined by a differentiable function $z=f(x,y),$ and let ${P}_{0}=({x}_{0},{y}_{0})$ be a point in the domain of $f.$ Then, the equation of the tangent plane to $S$ at ${P}_{0}$ is given by
> $$z=f({x}_{0},{y}_{0})+{f}_{x}({x}_{0},{y}_{0})(x-{x}_{0})+{f}_{y}({x}_{0},{y}_{0})(y-{y}_{0}).$$

To see why this formula is correct, let’s first find two tangent lines to the surface $S.$ The equation of the tangent line to the curve that is represented by the intersection of $S$ with the vertical trace given by $x={x}_{0}$ is $z=f({x}_{0},{y}_{0})+{f}_{y}({x}_{0},{y}_{0})(y-{y}_{0}).$ Similarly, the equation of the tangent line to the curve that is represented by the intersection of $S$ with the vertical trace given by $y={y}_{0}$ is $z=f({x}_{0},{y}_{0})+{f}_{x}({x}_{0},{y}_{0})(x-{x}_{0}).$ A parallel vector to the first tangent line is $\mathbf{a}=\mathbf{j}+{f}_{y}({x}_{0},{y}_{0})\mathbf{k;}$ a parallel vector to the second tangent line is $\mathbf{b}=\mathbf{i}+{f}_{x}({x}_{0},{y}_{0})\mathbf{k}.$ We can take the cross product of these two vectors:

$$\begin{matrix}\mathbf{a}\;\times \;\mathbf{b} & =(\mathbf{j}+{f}_{y}({x}_{0},{y}_{0})\mathbf{k})\;\times \;(\mathbf{i}+{f}_{x}({x}_{0},{y}_{0})\mathbf{k})\\ & =|\begin{matrix}\mathbf{i} & \mathbf{j} & \mathbf{k}\\0 & 1 & {f}_{y}({x}_{0},{y}_{0})\\1 & 0 & {f}_{x}({x}_{0},{y}_{0})\end{matrix}|\\ & ={f}_{x}({x}_{0},{y}_{0})\mathbf{i}+{f}_{y}({x}_{0},{y}_{0})\mathbf{j}-\mathbf{k}.\end{matrix}$$

This vector is perpendicular to both lines and is therefore perpendicular to the tangent plane. We can use this vector as a normal vector to the tangent plane, along with the point ${P}_{0}=({x}_{0},{y}_{0},f({x}_{0},{y}_{0}))$ in the equation for a plane:

$$\begin{matrix}\mathbf{n}\cdot  ((x-{x}_{0})\mathbf{i}+(y-{y}_{0})\mathbf{j}+(z-f({x}_{0},{y}_{0}))\mathbf{k}) & = & 0\\({f}_{x}({x}_{0},{y}_{0})\mathbf{i}+{f}_{y}({x}_{0},{y}_{0})\mathbf{j}\text{-}\mathbf{k})\cdot  ((x-{x}_{0})\mathbf{i}+(y-{y}_{0})\mathbf{j}+(z-f({x}_{0},{y}_{0}))\mathbf{k}) & = & 0\\{f}_{x}({x}_{0},{y}_{0})(x-{x}_{0})+{f}_{y}({x}_{0},{y}_{0})(y-{y}_{0})-(z-f({x}_{0},{y}_{0})) & = & 0.\end{matrix}$$

Solving this equation for $z$ gives Section 4.8.

**Example 4.21.** *Finding a Tangent Plane.* Find an equation of the tangent plane to the surface defined by the function $f(x,y)=2{x}^{2}-3xy+8{y}^{2}+2x-4y+4$ at point $(2,-1).$

**Solution.** First, we must calculate ${f}_{x}(x,y)$ and ${f}_{y}(x,y),$ then use Section 4.8 with ${x}_{0}=2$ and ${y}_{0}=-1\text{:}$

$$\begin{matrix}{f}_{x}(x,y) & = & 4x-3y+2\\{f}_{y}(x,y) & = & -3x+16y-4\\f(2,-1) & = & 2{(2)}^{2}-3(2)(-1)+8{(-1)}^{2}+2(2)-4(-1)+4=34.\\{f}_{x}(2,-1) & = & 4(2)-3(-1)+2=13\\{f}_{y}(2,-1) & = & -3(2)+16(-1)-4=-26.\end{matrix}$$

Then Section 4.8 becomes

$$\begin{matrix}z=f({x}_{0},{y}_{0})+{f}_{x}({x}_{0},{y}_{0})(x-{x}_{0})+{f}_{y}({x}_{0},{y}_{0})(y-{y}_{0})\\z=34+13(x-2)-26(y-(-1))\\z=34+13x-26-26y-26\\z=13x-26y-18.\end{matrix}$$

(See the following figure).

![Calculating the equation of a tangent plane to a given surface at a given point.](images/CNX_Calc_Figure_14_04_005.jpg)

**Checkpoint 4.19.** Find an equation of the tangent plane to the surface defined by the function $f(x,y)={x}^{3}-{x}^{2}y+{y}^{2}-2x+3y-2$ at point $(-1,3).$

**Solution.** $z=7x+8y-3$

**Hint.** First, calculate ${f}_{x}(x,y)$ and ${f}_{y}(x,y),$ then use Section 4.8.

**Example 4.22.** *Finding Another Tangent Plane.* Find an equation of the tangent plane to the surface defined by the function $f(x,y)=\sin  (2x)\cos  (3y)$ at the point $(pi\text{/}3,pi\text{/}4).$

**Solution.** First, calculate ${f}_{x}(x,y)$ and ${f}_{y}(x,y),$ then use Section 4.8 with ${x}_{0}=pi\text{/}3$ and ${y}_{0}=pi\text{/}4\text{:}$

$$\begin{matrix}{f}_{x}(x,y) & = & 2\;\cos  (2x)\cos  (3y)\\{f}_{y}(x,y) & = & -3\;\sin  (2x)\sin  (3y)\\f(\frac{pi}{3},\frac{pi}{4}) & = & \sin  (2(\frac{pi}{3}))\cos  (3(\frac{pi}{4}))=(\frac{\sqrt{3}}{2})(-\frac{\sqrt{2}}{2})=-\frac{\sqrt{6}}{4}\\{f}_{x}(\frac{pi}{3},\frac{pi}{4}) & = & 2\;\cos  (2(\frac{pi}{3}))\cos  (3(\frac{pi}{4}))=2(-\frac{1}{2})(-\frac{\sqrt{2}}{2})=\frac{\sqrt{2}}{2}\\{f}_{y}(\frac{pi}{3},\frac{pi}{4}) & = & -3\;\sin  (2(\frac{pi}{3}))\sin  (3(\frac{pi}{4}))=-3(\frac{\sqrt{3}}{2})(\frac{\sqrt{2}}{2})=-\frac{3\sqrt{6}}{4}.\end{matrix}$$

Then Section 4.8 becomes

$$\begin{matrix}\\z=f({x}_{0},{y}_{0})+{f}_{x}({x}_{0},{y}_{0})(x-{x}_{0})+{f}_{y}({x}_{0},{y}_{0})(y-{y}_{0})\\\\z=-\frac{\sqrt{6}}{4}+\frac{\sqrt{2}}{2}(x-\frac{pi}{3})-\frac{3\sqrt{6}}{4}(y-\frac{pi}{4})\\z=\frac{\sqrt{2}}{2}x-\frac{3\sqrt{6}}{4}y-\frac{\sqrt{6}}{4}-\frac{pi\sqrt{2}}{6}+\frac{3pi\sqrt{6}}{16}.\end{matrix}$$

A tangent plane to a surface does not always exist at every point on the surface. Consider the function

$$f(x,y)=\begin{cases}\frac{xy}{\sqrt{{x}^{2}+{y}^{2}}} & (x,y)\ne (0,0)\\0 & (x,y)=(0,0).\end{cases}$$

The graph of this function follows.

![Graph of a function that does not have a tangent plane at the origin.](images/CNX_Calc_Figure_14_04_001.jpg)

If either $x=0$ or $y=0,$ then $f(x,y)=0,$ so the value of the function does not change on either the *x*- or *y*-axis. Therefore, ${f}_{x}(x,0)={f}_{y}(0,y)=0,$ so as either $x$ or $y$ approach zero, these partial derivatives stay equal to zero. Substituting them into Section 4.8 gives $z=0$ as the equation of the tangent line. However, if we approach the origin from a different direction, we get a different story. For example, suppose we approach the origin along the line $y=x.$ If we put $y=x$ into the original function, it becomes

$$f(x,x)=\frac{x(x)}{\sqrt{{x}^{2}+{(x)}^{2}}}=\frac{{x}^{2}}{\sqrt{2{x}^{2}}}=\frac{|x|}{\sqrt{2}}.$$

When $x>0,$ the slope of this curve is equal to $\sqrt{2}\text{/}2;$ when $x<0,$ the slope of this curve is equal to $-(\sqrt{2}\text{/}2).$ This presents a problem. In the definition of *tangent plane*, we presumed that all tangent lines through point $P$ (in this case, the origin) lay in the same plane. This is clearly not the case here. When we study differentiable functions, we will see that this function is not differentiable at the origin.

### Linear Approximations

Recall from Linear Approximations and Differentials that the formula for the linear approximation of a function $f(x)$ at the point $x=a$ is given by

$$y\approx f(a)+f\prime (a)(x-a).$$

The diagram for the linear approximation of a function of one variable appears in the following graph.

![Linear approximation of a function in one variable.](images/CNX_Calc_Figure_14_04_002.jpg)

The tangent line can be used as an approximation to the function $f(x)$ for values of $x$ reasonably close to $x=a.$ When working with a function of two variables, the tangent line is replaced by a tangent plane, but the approximation idea is much the same.

> **Definition.** Given a function $z=f(x,y)$ with continuous partial derivatives that exist at the point $({x}_{0},{y}_{0}),$ the *linear approximation* of $f$ at the point $({x}_{0},{y}_{0})$ is given by the equation
> $$L(x,y)=f({x}_{0},{y}_{0})+{f}_{x}({x}_{0},{y}_{0})(x-{x}_{0})+{f}_{y}({x}_{0},{y}_{0})(y-{y}_{0}).$$

Notice that this equation also represents the tangent plane to the surface defined by $z=f(x,y)$ at the point $({x}_{0},{y}_{0}).$ The idea behind using a linear approximation is that, if there is a point $({x}_{0},{y}_{0})$ at which the precise value of $f(x,y)$ is known, then for values of $(x,y)$ reasonably close to $({x}_{0},{y}_{0}),$ the linear approximation (i.e., tangent plane) yields a value that is also reasonably close to the exact value of $f(x,y)$ (Figure 4.30). Furthermore the plane that is used to find the linear approximation is also the tangent plane to the surface at the point $({x}_{0},{y}_{0}).$

![Using a tangent plane for linear approximation at a point.](images/CNX_Calc_Figure_14_04_006.jpg)

**Example 4.23.** *Using a Tangent Plane Approximation.* Given the function $f(x,y)=\sqrt{41-4{x}^{2}-{y}^{2}},$ approximate $f(2.1,2.9)$ using point $(2,3)$ for $({x}_{0},{y}_{0}).$ What is the approximate value of $f(2.1,2.9)$ to four decimal places?

**Solution.** To apply Section 4.4, we first must calculate $f({x}_{0},{y}_{0}),$ ${f}_{x}({x}_{0},{y}_{0}),$ and ${f}_{y}({x}_{0},{y}_{0})$ using ${x}_{0}=2$ and ${y}_{0}=3\text{:}$

$$\begin{matrix}f({x}_{0},{y}_{0}) & = & f(2,3)=\sqrt{41-4{(2)}^{2}-{(3)}^{2}}=\sqrt{41-16-9}=\sqrt{16}=4\\{f}_{x}(x,y) & = & -\frac{4x}{\sqrt{41-4{x}^{2}-{y}^{2}}}\;\text{so}\;{f}_{x}({x}_{0},{y}_{0})=-\frac{4(2)}{\sqrt{41-4{(2)}^{2}-{(3)}^{2}}}=-2\\{f}_{y}(x,y) & = & -\frac{y}{\sqrt{41-4{x}^{2}-{y}^{2}}}\;\text{so}\;{f}_{y}({x}_{0},{y}_{0})=-\frac{3}{\sqrt{41-4{(2)}^{2}-{(3)}^{2}}}=-\frac{3}{4}.\end{matrix}$$

Now we substitute these values into Section 4.4:

$$\begin{matrix}L(x,y) & =f({x}_{0},{y}_{0})+{f}_{x}({x}_{0},{y}_{0})(x-{x}_{0})+{f}_{y}({x}_{0},{y}_{0})(y-{y}_{0})\\ & =4-2(x-2)-\frac{3}{4}(y-3)\\ & =\frac{41}{4}-2x-\frac{3}{4}y.\end{matrix}$$

Last, we substitute $x=2.1$ and $y=2.9$ into $L(x,y)\text{:}$

$$L(2.1,2.9)=\frac{41}{4}-2(2.1)-\frac{3}{4}(2.9)=10.25-4.2-2.175=3.875.$$

The approximate value of $f(2.1,2.9)$ to four decimal places is

$$f(2.1,2.9)=\sqrt{41-4{(2.1)}^{2}-{(2.9)}^{2}}=\sqrt{14.95}\approx 3.8665,$$

which corresponds to a $0.2\%$ error in approximation.

**Checkpoint 4.20.** Given the function $f(x,y)={e}^{5-2x+3y},$ approximate $f(4.1,0.9)$ using point $(4,1)$ for $({x}_{0},{y}_{0}).$ What is the approximate value of $f(4.1,0.9)$ to four decimal places?

**Solution.** $L(x,y)=6-2x+3y,$ so $L(4.1,0.9)=6-2(4.1)+3(0.9)=0.5$ $f(4.1,0.9)={e}^{5-2(4.1)+3(0.9)}={e}^{-0.5}\approx 0.6065.$

**Hint.** First calculate $f({x}_{0},{y}_{0}),{f}_{x}({x}_{0},{y}_{0}),\;\text{and}\;{f}_{y}({x}_{0},{y}_{0})$ using ${x}_{0}=4$ and ${y}_{0}=1,$ then use Section 4.4.

### Differentiability

When working with a function $y=f(x)$ of one variable, the function is said to be differentiable at a point $x=a$ if ${f}^{\prime }(a)$ exists. Furthermore, if a function of one variable is differentiable at a point, the graph is “smooth” at that point (i.e., no corners exist) and a tangent line is well-defined at that point.

The idea behind differentiability of a function of two variables is connected to the idea of smoothness at that point. In this case, a surface is considered to be smooth at point $P$ if a tangent plane to the surface exists at that point. If a function is differentiable at a point, then a tangent plane to the surface exists at that point. Recall the formula for a tangent plane at a point $({x}_{0},{y}_{0})$ is given by

$$z=f({x}_{0},{y}_{0})+{f}_{x}({x}_{0},{y}_{0})(x-{x}_{0})+{f}_{y}({x}_{0},{y}_{0})(y-{y}_{0}),$$

For a tangent plane to exist at the point $({x}_{0},{y}_{0}),$ the partial derivatives must therefore exist at that point. However, this is not a sufficient condition for smoothness, as was illustrated in Figure 4.28. In that case, the partial derivatives existed at the origin, but the function also had a corner on the graph at the origin.

> **Definition.** A function $f(x,y)$ is *differentiable* at a point $P({x}_{0},{y}_{0})$ if, for all points $(x,y)$ in a $delta$ disk around $P,$ we can write
> $$f(x,y)=f({x}_{0},{y}_{0})+{f}_{x}({x}_{0},{y}_{0})(x-{x}_{0})+{f}_{y}({x}_{0},{y}_{0})(y-{y}_{0})+E(x,y),$$
> where the error term $E$ satisfies
> $$\lim_{(x,y)\to ({x}_{0},{y}_{0})}\frac{E(x,y)}{\sqrt{{(x-{x}_{0})}^{2}+{(y-{y}_{0})}^{2}}}=0.$$

The last term in Section 4.4 is referred to as the *error term* and it represents how closely the tangent plane comes to the surface in a small neighborhood $(delta$ disk) of point $P.$ For the function $f$ to be differentiable at $P,$ the function must be smooth—that is, the graph of $f$ must be close to the tangent plane for points near $P.$

**Example 4.24.** *Demonstrating Differentiability.* Show that the function $f(x,y)=2{x}^{2}-4y$ is differentiable at point $(2,-3).$

**Solution.** First, we calculate $f({x}_{0},{y}_{0}),{f}_{x}({x}_{0},{y}_{0}),\;\text{and}\;{f}_{y}({x}_{0},{y}_{0})$ using ${x}_{0}=2$ and ${y}_{0}=-3,$ then we use Section 4.4:

$$\begin{matrix}f(2,-3) & = & 2{(2)}^{2}-4(-3)=8+12=20\\{f}_{x}(2,-3) & = & 4(2)=8\\{f}_{y}(2,-3) & = & -4.\end{matrix}$$

Therefore ${m}_{1}=8$ and ${m}_{2}=-4,$ and Section 4.4 becomes

$$\begin{matrix}f(x,y) & = & f(2,-3)+{f}_{x}(2,-3)(x-2)+{f}_{y}(2,-3)(y+3)+E(x,y)\\2{x}^{2}-4y & = & 20+8(x-2)-4(y+3)+E(x,y)\\2{x}^{2}-4y & = & 20+8x-16-4y-12+E(x,y)\\2{x}^{2}-4y & = & 8x-4y-8+E(x,y)\\E(x,y) & = & 2{x}^{2}-8x+8.\end{matrix}$$

Next, we calculate $\lim_{(x,y)\to ({x}_{0},{y}_{0})}\frac{E(x,y)}{\sqrt{{(x-{x}_{0})}^{2}+{(y-{y}_{0})}^{2}}}\text{:}$

$$\begin{matrix}\lim_{(x,y)\to ({x}_{0},{y}_{0})}\frac{E(x,y)}{\sqrt{{(x-{x}_{0})}^{2}+{(y-{y}_{0})}^{2}}} & =\lim_{(x,y)\to (2,-3)}\frac{2{x}^{2}-8x+8}{\sqrt{{(x-2)}^{2}+{(y+3)}^{2}}}\\ & =\lim_{(x,y)\to (2,-3)}\frac{2({x}^{2}-4x+4)}{\sqrt{{(x-2)}^{2}+{(y+3)}^{2}}}\\ & =\lim_{(x,y)\to (2,-3)}\frac{2{(x-2)}^{2}}{\sqrt{{(x-2)}^{2}+{(y+3)}^{2}}}\\ & \le \lim_{(x,y)\to (2,-3)}\frac{2({(x-2)}^{2}+{(y+3)}^{2})}{\sqrt{{(x-2)}^{2}+{(y+3)}^{2}}}\\ & =\lim_{(x,y)\to (2,-3)}2\sqrt{{(x-2)}^{2}+{(y+3)}^{2}}\\ & =0.\end{matrix}$$

Since $E(x,y)\ge 0$ for any value of $x\;\text{or}\;y,$ the original limit must be equal to zero. Therefore, $f(x,y)=2{x}^{2}-4y$ is differentiable at point $(2,-3).$

**Checkpoint 4.21.** Show that the function $f(x,y)=3x-4{y}^{2}$ is differentiable at point $(-1,2).$

**Solution.** $f(-1,2)=-19,\;{f}_{x}(-1,2)=3,{f}_{y}(-1,2)=-16,E(x,y)=-4{(y-2)}^{2}.$

$\begin{matrix}\lim_{(x,y)\to ({x}_{0},{y}_{0})}\frac{E(x,y)}{\sqrt{{(x-{x}_{0})}^{2}+{(y-{y}_{0})}^{2}}} & =\lim_{(x,y)\to (-1,2)}\frac{-4{(y-2)}^{2}}{\sqrt{{(x+1)}^{2}+{(y-2)}^{2}}}\\ & \le \lim_{(x,y)\to (-1,2)}\frac{-4({(x+1)}^{2}+{(y-2)}^{2})}{\sqrt{{(x+1)}^{2}+{(y-2)}^{2}}}\\ & =\lim_{(x,y)\to (-1,2)}-4\sqrt{{(x+1)}^{2}+{(y-2)}^{2}}\\ & =0.\end{matrix}$

**Hint.** First, calculate $f({x}_{0},{y}_{0}),{f}_{x}({x}_{0},{y}_{0}),\;\text{and}\;{f}_{y}({x}_{0},{y}_{0})$ using ${x}_{0}=-1$ and ${y}_{0}=2,$ then use Section 4.4 to find $E(x,y).$ Last, calculate the limit.

The function $f(x,y)=\begin{cases}\frac{xy}{\sqrt{{x}^{2}+{y}^{2}}} & (x,y)\ne (0,0)\\0 & (x,y)=(0,0)\end{cases}$ is not differentiable at the origin. We can see this by calculating the partial derivatives. This function appeared earlier in the section, where we showed that ${f}_{x}(0,0)={f}_{y}(0,0)=0.$ Substituting this information into Section 4.4 using ${x}_{0}=0$ and ${y}_{0}=0,$ we get

$$\begin{matrix}f(x,y) & = & f(0,0)+{f}_{x}(0,0)(x-0)+{f}_{y}(0,0)(y-0)+E(x,y)\\E(x,y) & = & \frac{xy}{\sqrt{{x}^{2}+{y}^{2}}}.\end{matrix}$$

Calculating $\lim_{(x,y)\to ({x}_{0},{y}_{0})}\frac{E(x,y)}{\sqrt{{(x-{x}_{0})}^{2}+{(y-{y}_{0})}^{2}}}$ gives

$$\begin{matrix}\lim_{(x,y)\to ({x}_{0},{y}_{0})}\frac{E(x,y)}{\sqrt{{(x-{x}_{0})}^{2}+{(y-{y}_{0})}^{2}}} & =\lim_{(x,y)\to (0,0)}\frac{\frac{xy}{\sqrt{{x}^{2}+{y}^{2}}}}{\sqrt{{x}^{2}+{y}^{2}}}\\ & =\lim_{(x,y)\to (0,0)}\frac{xy}{{x}^{2}+{y}^{2}}.\end{matrix}$$

Depending on the path taken toward the origin, this limit takes different values. Therefore, the limit does not exist and the function $f$ is not differentiable at the origin as shown in the following figure.

![This function $f(x,y)$ is not differentiable at the origin.](images/CNX_Calc_Figure_14_04_007.jpg)

Differentiability and continuity for functions of two or more variables are connected, the same as for functions of one variable. In fact, with some adjustments of notation, the basic theorem is the same.

> **Differentiability Implies Continuity.** Let $z=f(x,y)$ be a function of two variables with $({x}_{0},{y}_{0})$ in the domain of $f.$ If $f(x,y)$ is differentiable at $({x}_{0},{y}_{0}),$ then $f(x,y)$ is continuous at $({x}_{0},{y}_{0}).$

Section 4.4 shows that if a function is differentiable at a point, then it is continuous there. However, if a function is continuous at a point, then it is not necessarily differentiable at that point. For example,

$$f(x,y)=\begin{cases}\frac{xy}{\sqrt{{x}^{2}+{y}^{2}}} & (x,y)\ne (0,0)\\0 & (x,y)=(0,0)\end{cases}$$

is continuous at the origin, but it is not differentiable at the origin. This observation is also similar to the situation in single-variable calculus.

Section 4.4 further explores the connection between continuity and differentiability at a point. This theorem says that if the function and its partial derivatives are continuous at a point, the function is differentiable.

> **Continuity of First Partials Implies Differentiability.** Let $z=f(x,y)$ be a function of two variables with $({x}_{0},{y}_{0})$ in the domain of $f.$ If $f(x,y),$ ${f}_{x}(x,y),$ and ${f}_{y}(x,y)$ all exist in a neighborhood of $({x}_{0},{y}_{0})$ and are continuous at $({x}_{0},{y}_{0}),$ then $f(x,y)$ is differentiable there.

Recall that earlier we showed that the function

$$f(x,y)=\begin{cases}\frac{xy}{\sqrt{{x}^{2}+{y}^{2}}} & (x,y)\ne (0,0)\\0 & (x,y)=(0,0)\end{cases}$$

was not differentiable at the origin. Let’s calculate the partial derivatives ${f}_{x}$ and ${f}_{y}\text{:}$

$$\frac{\partial f}{\partial x}=\frac{{y}^{3}}{{({x}^{2}+{y}^{2})}^{3\text{/}2}}\;\text{and}\;\frac{\partial f}{\partial y}=\frac{{x}^{3}}{{({x}^{2}+{y}^{2})}^{3\text{/}2}}.$$

The contrapositive of the preceding theorem states that if a function is not differentiable, then at least one of the hypotheses must be false. Let’s explore the condition that ${f}_{x}(0,0)$ must be continuous. For this to be true, it must be true that $\lim_{(x,y)\to (0,0)}{f}_{x}(0,0)={f}_{x}(0,0)\text{:}$

$$\lim_{(x,y)\to (0,0)}{f}_{x}(x,y)=\lim_{(x,y)\to (0,0)}\frac{{y}^{3}}{{({x}^{2}+{y}^{2})}^{3\text{/}2}}.$$

Let $x=ky.$ Then

$$\begin{matrix}\lim_{(x,y)\to (0,0)}\frac{{y}^{3}}{{({x}^{2}+{y}^{2})}^{3\text{/}2}} & =\lim_{y\to 0}\frac{{y}^{3}}{{({(ky)}^{2}+{y}^{2})}^{3\text{/}2}}\\ & =\lim_{y\to 0}\frac{{y}^{3}}{{({k}^{2}{y}^{2}+{y}^{2})}^{3\text{/}2}}\\ & =\lim_{y\to 0}\frac{{y}^{3}}{{|y|}^{3}{({k}^{2}+1)}^{3\text{/}2}}\\ & =\frac{1}{{({k}^{2}+1)}^{3\text{/}2}}\lim_{y\to 0}\frac{|y|}{y}.\end{matrix}$$

If $y>0,$ then this expression equals $1\text{/}{({k}^{2}+1)}^{3\text{/}2};$ if $y<0,$ then it equals $-(1\text{/}{({k}^{2}+1)}^{3\text{/}2}).$ In either case, the value depends on $k,$ so the limit fails to exist.

### Differentials

In Linear Approximations and Differentials we first studied the concept of differentials. The differential of $y,$ written $dy,$ is defined as ${f}^{\prime }(x)dx.$ The differential is used to approximate $\Delta y=f(x+\Delta x)-f(x),$ where $\Delta x=dx.$ Extending this idea to the linear approximation of a function of two variables at the point $({x}_{0},{y}_{0})$ yields the formula for the total differential for a function of two variables.

> **Definition.** Let $z=f(x,y)$ be a function of two variables with $({x}_{0},{y}_{0})$ in the domain of $f,$ and let $\Delta x$ and $\Delta y$ be chosen so that $({x}_{0}+\Delta x,{y}_{0}+\Delta y)$ is also in the domain of $f.$ If $f$ is differentiable at the point $({x}_{0},{y}_{0}),$ then the differentials $dx$ and $dy$ are defined as
> $$dx=\Delta x\;\text{and}\;dy=\Delta y.$$
> The differential $dz,$ also called the *total differential* of $z=f(x,y)$ at $({x}_{0},{y}_{0}),$ is defined as
> $$dz={f}_{x}({x}_{0},{y}_{0})dx+{f}_{y}({x}_{0},{y}_{0})dy.$$

Notice that the symbol $\partial$ is not used to denote the total differential; rather, $d$ appears in front of $z.$ Now, let’s define $\Delta z=f(x+\Delta x,y+\Delta y)-f(x,y).$ We use $dz$ to approximate $\Delta z,$ so

$$\Delta z\approx dz={f}_{x}({x}_{0},{y}_{0})dx+{f}_{y}({x}_{0},{y}_{0})dy.$$

Therefore, the differential is used to approximate the change in the function $z=f({x}_{0},{y}_{0})$ at the point $({x}_{0},{y}_{0})$ for given values of $\Delta x$ and $\Delta y.$ Since $\Delta z=f(x+\Delta x,y+\Delta y)-f(x,y),$ this can be used further to approximate $f(x+\Delta x,y+\Delta y)\text{:}$

$$\begin{matrix}f(x+\Delta x,y+\Delta y) & =f(x,y)+\Delta z\\ & \approx f(x,y)+{f}_{x}({x}_{0},{y}_{0})\Delta x+{f}_{y}({x}_{0},{y}_{0})\Delta y.\end{matrix}$$

See the following figure.

![The linear approximation is calculated via the formula $f(x+\Delta x,y+\Delta y)\approx f(x,y)+{f}_{x}({x}_{0},{y}_{0})\Delta x+{f}_{y}({x}_{0},{y}_{0})\Delta y.$](images/CNX_Calc_Figure_14_04_008.jpg)

One such application of this idea is to determine error propagation. For example, if we are manufacturing a gadget and are off by a certain amount in measuring a given quantity, the differential can be used to estimate the error in the total volume of the gadget.

**Example 4.25.** *Approximation by Differentials.* Find the differential $dz$ of the function $f(x,y)=3{x}^{2}-2xy+{y}^{2}$ and use it to approximate $\Delta z$ at point $(2,-3).$ Use $\Delta x=0.1$ and $\Delta y=-0.05.$ What is the exact value of $\Delta z?$

**Solution.** First, we must calculate $f({x}_{0},{y}_{0}),{f}_{x}({x}_{0},{y}_{0}),\;\text{and}\;{f}_{y}({x}_{0},{y}_{0})$ using ${x}_{0}=2$ and ${y}_{0}=-3\text{:}$

$$\begin{matrix}f({x}_{0},{y}_{0}) & = & f(2,-3)=3{(2)}^{2}-2(2)(-3)+{(-3)}^{2}=12+12+9=33\\{f}_{x}(x,y) & = & 6x-2y\\{f}_{y}(x,y) & = & -2x+2y\\{f}_{x}({x}_{0},{y}_{0}) & = & {f}_{x}(2,-3)=6(2)-2(-3)=12+6=18\\{f}_{y}({x}_{0},{y}_{0}) & = & {f}_{y}(2,-3)=-2(2)+2(-3)=-4-6=-10.\end{matrix}$$

Then, we substitute these quantities into Section 4.4:

$$\begin{matrix}dz={f}_{x}({x}_{0},{y}_{0})dx+{f}_{y}({x}_{0},{y}_{0})dy\\dz=18(0.1)-10(-0.05)=1.8+0.5=2.3.\end{matrix}$$

This is the approximation to $\Delta z=f({x}_{0}+\Delta x,{y}_{0}+\Delta y)-f({x}_{0},{y}_{0}).$ The exact value of $\Delta z$ is given by

$$\begin{matrix}\Delta z & =f({x}_{0}+\Delta x,{y}_{0}+\Delta y)-f({x}_{0},{y}_{0})\\ & =f(2+0.1,-3-0.05)-f(2,-3)\\ & =f(2.1,-3.05)-f(2,-3)\\ & =2.3425.\end{matrix}$$

**Checkpoint 4.22.** Find the differential $dz$ of the function $f(x,y)=4{y}^{2}+{x}^{2}y-2xy$ and use it to approximate $\Delta z$ at point $(1,-1).$ Use $\Delta x=0.03$ and $\Delta y=-0.02.$ What is the exact value of $\Delta z?$

**Solution.** $\begin{matrix}dz & = & 0.18\\\Delta z & = & f(1.03,-1.02)-f(1,-1)=0.180682\end{matrix}$

**Hint.** First, calculate ${f}_{x}({x}_{0},{y}_{0})$ and ${f}_{y}({x}_{0},{y}_{0})$ using ${x}_{0}=1$ and ${y}_{0}=-1,$ then use Section 4.4.

### Differentiability of a Function of Three Variables

All of the preceding results for differentiability of functions of two variables can be generalized to functions of three variables. First, the definition:

> **Definition.** A function $f(x,y,z)$ is differentiable at a point $P({x}_{0},{y}_{0},{z}_{0})$ if for all points $(x,y,z)$ in a $delta$ disk around $P$ we can write
> $$\begin{matrix}f(x,y,z) & =f({x}_{0},{y}_{0},{z}_{0})+{f}_{x}({x}_{0},{y}_{0},{z}_{0})(x-{x}_{0})+{f}_{y}({x}_{0},{y}_{0},{z}_{0})(y-{y}_{0})\\ & \;+{f}_{z}({x}_{0},{y}_{0},{z}_{0})(z-{z}_{0})+E(x,y,z),\end{matrix}$$
> where the error term *E* satisfies
> $$\lim_{(x,y,z)\to ({x}_{0},{y}_{0},{z}_{0})}\frac{E(x,y,z)}{\sqrt{{(x-{x}_{0})}^{2}+{(y-{y}_{0})}^{2}+{(z-{z}_{0})}^{2}}}=0.$$

If a function of three variables is differentiable at a point $({x}_{0},{y}_{0},{z}_{0}),$ then it is continuous there. Furthermore, continuity of first partial derivatives at that point guarantees differentiability.

### Key Concepts

- The analog of a tangent line to a curve is a tangent plane to a surface for functions of two variables.
- Tangent planes can be used to approximate values of functions near known values.
- A function is differentiable at a point if it is ”smooth” at that point (i.e., no corners or discontinuities exist at that point).
- The total differential can be used to approximate the change in a function $z=f({x}_{0},{y}_{0})$ at the point $({x}_{0},{y}_{0})$ for given values of $\Delta x$ and $\Delta y.$

### Key Equations

|  |  |
|---|---|
| **Tangent plane** | $z=f({x}_{0},{y}_{0})+{f}_{x}({x}_{0},{y}_{0})(x-{x}_{0})+{f}_{y}({x}_{0},{y}_{0})(y-{y}_{0})$ |
| **Linear approximation** | $L(x,y)=f({x}_{0},{y}_{0})+{f}_{x}({x}_{0},{y}_{0})(x-{x}_{0})+{f}_{y}({x}_{0},{y}_{0})(y-{y}_{0})$ |
| **Total differential** | $dz={f}_{x}({x}_{0},{y}_{0})dx+{f}_{y}({x}_{0},{y}_{0})dy.$ |
| **Differentiability (two variables)** | $f(x,y)=f({x}_{0},{y}_{0})+{f}_{x}({x}_{0},{y}_{0})(x-{x}_{0})+{f}_{y}({x}_{0},{y}_{0})(y-{y}_{0})+E(x,y),$ $E$ $\lim_{(x,y)\to ({x}_{0},{y}_{0})}\frac{E(x,y)}{\sqrt{{(x-{x}_{0})}^{2}+{(y-{y}_{0})}^{2}}}=0.$ |
| **Differentiability (three variables)** | $\begin{matrix}f(x,y) & =f({x}_{0},{y}_{0},{z}_{0})+{f}_{x}({x}_{0},{y}_{0},{z}_{0})(x-{x}_{0})+{f}_{y}({x}_{0},{y}_{0},{z}_{0})(y-{y}_{0})\\ & \;+{f}_{z}({x}_{0},{y}_{0},{z}_{0})(z-{z}_{0})+E(x,y,z),\end{matrix}$ $E$ $\lim_{(x,y,z)\to ({x}_{0},{y}_{0},{z}_{0})}\frac{E(x,y,z)}{\sqrt{{(x-{x}_{0})}^{2}+{(y-{y}_{0})}^{2}+{(z-{z}_{0})}^{2}}}=0.$ |

### Exercises

For the following exercises, find a unit normal vector to the surface at the indicated point.

**1.** $z=f(x,y)={x}^{3},(2,-1,8)$

**Solution.** $(\frac{\sqrt{145}}{145})(12\mathbf{i}-\mathbf{k})$

**2.** $\ln  (\frac{x}{y-z})=0$ when $x=y=1$

For the following exercises, as a useful review for techniques used in this section, find a normal vector and a tangent vector at point $P.$

**3.** ${x}^{2}+xy+{y}^{2}=3,P(-1,-1)$

**Solution.** Normal vector: $\mathbf{i}+\mathbf{j},$ tangent vector: $\mathbf{i}-\mathbf{j}$

**4.** ${({x}^{2}+{y}^{2})}^{2}=9({x}^{2}-{y}^{2}),P(\sqrt{2},1)$

**5.** $x{y}^{2}-2{x}^{2}+y+5x=6,P(4,2)$

**Solution.** Normal vector: $7\mathbf{i}-17\mathbf{j},$ tangent vector: $17\mathbf{i}+7\mathbf{j}$

**6.** $2{x}^{3}-{x}^{2}{y}^{2}=3x-y-7,P(1,-2)$

**7.** $z{e}^{{x}^{2}-{y}^{2}}-3=0,$ $P(2,2,3)$

**Solution.** $\begin{matrix}\text{Normal vector} & -12\mathbf{i}+12\mathbf{j}-\mathbf{k}\\\text{Tangent vector} & 0\mathbf{i}+\mathbf{j}+12\mathbf{k}\text{or}0\mathbf{i}+\mathbf{j}-12\mathbf{k}\end{matrix}$

For the following exercises, find the equation for the tangent plane to the surface at the indicated point. (*Hint:* Solve for $z$ in terms of $x$ and $y.)$

**8.** $-8x-3y-7z=-19,P(1,-1,2)$

**9.** $z=-9{x}^{2}-3{y}^{2},P(2,1,-39)$

**Solution.** $-36x-6y-z=-39$

**10.** ${x}^{2}+10xyz+{y}^{2}+8{z}^{2}=0,P(-1,-1,-1)$

**11.** $z=\ln  (10{x}^{2}+2{y}^{2}+1),P(0,0,0)$

**Solution.** $z=0$

**12.** $z={e}^{7{x}^{2}+4{y}^{2}},$ $P(0,0,1)$

**13.** $xy+yz+zx=11,P(1,2,3)$

**Solution.** $5x+4y+3z-22=0$

**14.** ${x}^{2}+4{y}^{2}={z}^{2},P(3,2,5)$

**15.** ${x}^{3}+{y}^{3}=3xyz,P(1,2,\frac{3}{2})$

**Solution.** $4x-5y+4z=0$

**16.** $z=axy,P(1,\frac{1}{a},1)$

**17.** $z=\sin  \;x+\sin  \;y+\sin  (x+y),P(0,0,0)$

**Solution.** $2x+2y-z=0$

**18.** $z=h(x,y)=\ln  \sqrt{{x}^{2}+{y}^{2}},P(3,4)$

**19.** $z={x}^{2}-2xy+{y}^{2},P(1,2,1)$

**Solution.** $-2(x-1)+2(y-2)-(z-1)=0$

For the following exercises, find parametric equations for the normal line to the surface at the indicated point. (Recall that to find the equation of a line in space, you need a point on the line, ${P}_{0}({x}_{0,}{y}_{0},{z}_{0}),$ and a vector $\mathbf{n}=\langle a,b,c\rangle$ that is parallel to the line. Then the equation of the line is $x-{x}_{0}=at,y-{y}_{0}=bt,z-{z}_{0}=ct.)$

**20.** $-3x+9y+4z=-4,P(1,-1,2)$

**21.** $z=5{x}^{2}-2{y}^{2},P(2,1,18)$

**Solution.** $x=20t+2,y=-4t+1,z=-t+18$

**22.** ${x}^{2}-8xyz+{y}^{2}+6{z}^{2}=0,P(1,1,1)$

**23.** $z=\ln  (3{x}^{2}+7{y}^{2}+1),P(0,0,0)$

**Solution.** $x=0,y=0,z=t$

**24.** $z={e}^{4{x}^{2}+6{y}^{2}},P(0,0,1)$

**25.** $z={x}^{2}-2xy+{y}^{2}$ at point $P(1,2,1)$

**Solution.** $x-1=2t;\;y-2=-2t;\;z-1=t$

For the following exercises, use the figure shown here.

![A surface in the xyz plane is marked as z = f(x, y). This surface has a tangent plane at (x0, y0, z0), with the corresponding point (x0, y0) marked on the xy plane. Also marked on the xy plane is the point (x0 + Δx, y0 + Δy). From this point, a line is drawn to the surface and three points are marked. The first point is C, which is (x0 + Δx, y0 + Δy, z0), then there is B, which is on the tangent plane, and then there is A, which is on the surface. The distance between B and C is marked df(x0, y0).](images/CNX_Calc_Figure_14_04_201.jpg)

**26.** The length of line segment $AC$ is equal to what mathematical expression?

**27.** The length of line segment $BC$ is equal to what mathematical expression?

**Solution.** The differential of the function $z(x,y)=dz={f}_{x}dx+{f}_{y}dy$

**28.** Using the figure, explain what the length of line segment $AB$ represents.

For the following exercises, complete each task.

**29.** Show that $f(x,y)={e}^{xy}x$ is differentiable at point $(1,0).$

**Solution.** Using the definition of differentiability, we have ${e}^{xy}x\approx x+y.$

**30.** Find the total differential of the function $w={e}^{y}\cos  (x)+{z}^{2}.$

**31.** Show that $f(x,y)={x}^{2}+3y$ is differentiable at every point. In other words, show that $\Delta z=f(x+\Delta x,y+\Delta y)-f(x,y)={f}_{x}\Delta x+{f}_{y}\Delta y+{epsilon}_{1}\Delta x+{epsilon}_{2}\Delta y,$ where both ${epsilon}_{1}$ and ${epsilon}_{2}$ approach zero as $(\Delta x,\Delta y)$ approaches $(0,0).$

**Solution.** $\Delta z=2x\Delta x+3\Delta y+{(\Delta x)}^{2}.$ ${(\Delta x)}^{2}\to 0$ for small $\Delta x$ and $z$ satisfies the definition of differentiability.

**32.** Find the total differential of the function $z=\frac{xy}{y+x}$ where $x$ changes from $10\;\text{to}\;10.5$ and $y$ changes from $15\;\text{to}\;13.$

**33.** Let $z=f(x,y)=x{e}^{y}.$ Compute $\Delta z$ from $P(1,2)$ to $Q(1.05,2.1)$ and then find the approximate change in $z$ from point $P$ to point $Q.$ Recall $\Delta z=f(x+\Delta x,y+\Delta y)-f(x,y),$ and $dz$ and $\Delta z$ are approximately equal.

**Solution.** $\Delta z\approx 1.185422$ and $dz\approx 1.108.$ They are relatively close.

**34.** The volume of a right circular cylinder is given by $V(r,h)=pi{r}^{2}h.$ Find the differential $dV.$ Interpret the formula geometrically.

**35.** See the preceding problem. Use differentials to estimate the volume of aluminum in an enclosed aluminum can with diameter $8.0\;\text{cm}$ and height $12\;\text{cm}$ if the aluminum is $0.04$ cm thick.

**Solution.** $16$ cm³

**36.** Use the differential $dz$ to approximate the change in $z=\sqrt{4-{x}^{2}-{y}^{2}}$ as $(x,y)$ moves from point $(1,1)$ to point $(1.01,0.97).$ Compare this approximation with the actual change in the function.

**37.** Let $z=f(x,y)={x}^{2}+3xy-{y}^{2}.$ Find the exact change in the function and the approximate change in the function as $x$ changes from $2.00\;\text{to}\;2.05$ and $y$ changes from $3.00\;\text{to}\;2.96.$

**Solution.** $\Delta z=$ exact change $=0.6449,$ approximate change is $dz=0.65.$ The two values are close.

**38.** The centripetal acceleration of a particle moving in a circle is given by $a(r,v)=\frac{{v}^{2}}{r},$ where $v$ is the velocity and $r$ is the radius of the circle. Approximate the maximum percent error in measuring the acceleration resulting from errors of $3\%$ in $v$ and $2\%$ in $r.$ (Recall that the percentage error is the ratio of the amount of error over the original amount. So, in this case, the percentage error in $a$ is given by $\frac{da}{a}.)$

**39.** The radius $r$ and height $h$ of a right circular cylinder are measured with possible errors of $4\% \;\text{and}\;5\% ,$ respectively. Approximate the maximum possible percentage error in measuring the volume (Recall that the percentage error is the ratio of the amount of error over the original amount. So, in this case, the percentage error in $V$ is given by $\frac{dV}{V}.)$

**Solution.** $13\% \;\text{or}\;0.13$

**40.** The base radius and height of a right circular cone are measured as $10$ in. and $25$ in., respectively, with a possible error in measurement of as much as $0.1$ in. each. Use differentials to estimate the maximum error in the calculated volume of the cone.

**41.** The electrical resistance $R$ produced by wiring resistors ${R}_{1}$ and ${R}_{2}$ in parallel can be calculated from the formula $\frac{1}{R}=\frac{1}{{R}_{1}}+\frac{1}{{R}_{2}}.$ If ${R}_{1}$ and ${R}_{2}$ are measured to be $7\Omega$ and $6\Omega ,$ respectively, and if these measurements are accurate to within $0.05\Omega ,$ estimate the maximum possible error in computing $R.$ (The symbol $\Omega$ represents an ohm, the unit of electrical resistance.)

**Solution.** $0.025$

**42.** The area of an ellipse with axes of length $2a$ and $2b$ is given by the formula

$A=piab.$ Approximate the percent change in the area when $a$ increases by $2\%$ and $b$ increases by $1.5\% .$

**43.** The period $T$ of a simple pendulum with small oscillations is calculated from the formula $T=2pi\sqrt{\frac{L}{g}},$ where $L$ is the length of the pendulum and $g$ is the acceleration resulting from gravity. Suppose that $L$ and $g$ have errors of, at most, $0.5\%$ and $0.1\% ,$ respectively. Use differentials to approximate the maximum percentage error in the calculated value of $T.$

**Solution.** $0.3\%$

**44.** Electrical power $P$ is given by $P=\frac{{V}^{2}}{R},$ where $V$ is the voltage and $R$ is the resistance. Approximate the maximum percentage error in calculating power if $120$ $V$ is applied to a $2000-\Omega$ resistor and the possible percent errors in measuring $V$ and $R$ are $3\%$ and $4\% ,$ respectively.

For the following exercises, find the linear approximation of each function at the indicated point.

**45.** $f(x,y)=x\sqrt{y},\;P(1,4)$

**Solution.** $2x+\frac{1}{4}y-1$

**46.** $f(x,y)={e}^{x}\cos  \;y;P(0,0)$

**47.** $f(x,y)=\arctan  (x+2y),P(1,0)$

**Solution.** $\frac{1}{2}x+y+\frac{1}{4}pi-\frac{1}{2}$

**48.** $f(x,y)=\sqrt{20-{x}^{2}-7{y}^{2}},\;P(2,1)$

**49.** $f(x,y,z)=\sqrt{{x}^{2}+{y}^{2}+{z}^{2}},\;P(3,2,6)$

**Solution.** $\frac{3}{7}x+\frac{2}{7}y+\frac{6}{7}z$

**50.** **[T]** Find an equation of the tangent plane to the surface $f(x,y)={x}^{2}+{y}^{2}$ at point $(1,2,5),$ and graph the surface and the tangent plane at the point.

**51.** **[T]** Find the equation for the tangent plane to the surface at the indicated point, and graph the surface and the tangent plane: $z=\ln  (10{x}^{2}+2{y}^{2}+1),P(0,0,0).$

**Solution.** $z=0$

![A curved surface is shown with tangent plane at (0, 0, 0). The curved surface looks like the middle part of the bottom of a boat, and the tangent plane is z = 0.](images/CNX_Calc_Figure_14_04_203.jpg)

**52.** **[T]** Find an equation of the tangent plane to the surface $z=f(x,y)=\sin  (x+{y}^{2})$ at point $(\frac{pi}{4},0,\frac{\sqrt{2}}{2}),$ and graph the surface and the tangent plane.

### Key Terms

- **differentiable** — a function $f(x,y,z)$ is differentiable at $({x}_{0},{y}_{0})$ if $f(x,y)$ can be expressed in the form $f(x,y)=f({x}_{0},{y}_{0})+{f}_{x}({x}_{0},{y}_{0})(x-{x}_{0})+{f}_{y}({x}_{0},{y}_{0})(y-{y}_{0})+E(x,y),$ 
where the error term $E(x,y)$ satisfies $\lim_{(x,y)\to ({x}_{0},{y}_{0})}\frac{E(x,y)}{\sqrt{{(x-{x}_{0})}^{2}+{(y-{y}_{0})}^{2}}}=0$
- **linear approximation** — given a function $f(x,y)$ and a tangent plane to the function at a point $({x}_{0},{y}_{0}),$ we can approximate $f(x,y)$ for points near $({x}_{0},{y}_{0})$ using the tangent plane formula
- **tangent plane** — given a function $f(x,y)$ that is differentiable at a point $({x}_{0},{y}_{0}),$ the equation of the tangent plane to the surface $z=f(x,y)$ is given by $z=f({x}_{0},{y}_{0})+{f}_{x}({x}_{0},{y}_{0})(x-{x}_{0})+{f}_{y}({x}_{0},{y}_{0})(y-{y}_{0})$
- **total differential** — the total differential of the function $f(x,y)$ at $({x}_{0},{y}_{0})$ is given by the formula $dz={f}_{x}({x}_{0},{y}_{0})dx+{f}_{y}({x}_{0},{y}_{0})dy$


## 4.5. The Chain Rule


**Learning Objectives.**

- State the chain rules for one or two independent variables.
- Use tree diagrams as an aid to understanding the chain rule for several independent and intermediate variables.
- Perform implicit differentiation of a function of two or more variables.

In single-variable calculus, we found that one of the most useful differentiation rules is the chain rule, which allows us to find the derivative of the composition of two functions. The same thing is true for multivariable calculus, but this time we have to deal with more than one form of the chain rule. In this section, we study extensions of the chain rule and learn how to take derivatives of compositions of functions of more than one variable.

### Chain Rules for One or Two Independent Variables

Recall that the chain rule for the derivative of a composite of two functions can be written in the form

$$\frac{d}{dx}(f(g(x)))=f\prime (g(x))g\prime (x).$$

In this equation, both $f(x)$ and $g(x)$ are functions of one variable. Now suppose that $f$ is a function of two variables and $g$ is a function of one variable. Or perhaps they are both functions of two variables, or even more. How would we calculate the derivative in these cases? The following theorem gives us the answer for the case of one independent variable.

> **Chain Rule for One Independent Variable.** Suppose that $x=g(t)$ and $y=h(t)$ are differentiable functions of $t$ and $z=f(x,y)$ is a differentiable function of $x\;\text{and}\;y.$ Then $z=f(x(t),y(t))$ is a differentiable function of $t$ and
> $$\frac{dz}{dt}=\frac{\partial z}{\partial x}\cdot  \frac{dx}{dt}+\frac{\partial z}{\partial y}\cdot  \frac{dy}{dt},$$
> where the ordinary derivatives are evaluated at $t$ and the partial derivatives are evaluated at $(x,y).$

#### Proof

The proof of this theorem uses the definition of differentiability of a function of two variables. Suppose that *f* is differentiable at the point $P({x}_{0},{y}_{0}),$ where ${x}_{0}=g({t}_{0})$ and ${y}_{0}=h({t}_{0})$ for a fixed value of ${t}_{0}.$ We wish to prove that $z=f(x(t),y(t))$ is differentiable at $t={t}_{0}$ and that Section 4.5 holds at that point as well.

Since $f$ is differentiable at $P,$ we know that

$$z(t)=f(x,y)=f({x}_{0},{y}_{0})+{f}_{x}({x}_{0},{y}_{0})(x-{x}_{0})+{f}_{y}({x}_{0},{y}_{0})(y-{y}_{0})+E(x,y),$$

where $\lim_{(x,y)\to ({x}_{0},{y}_{0})}\frac{E(x,y)}{\sqrt{{(x-{x}_{0})}^{2}+{(y-{y}_{0})}^{2}}}=0.$ We then subtract ${z}_{0}=f({x}_{0},{y}_{0})$ from both sides of this equation:

$$\begin{matrix}z(t)-z({t}_{0}) & =f(x(t),y(t))-f(x({t}_{0}),y({t}_{0}))\\ & ={f}_{x}({x}_{0},{y}_{0})(x(t)-x({t}_{0}))+{f}_{y}({x}_{0},{y}_{0})(y(t)-y({t}_{0}))+E(x(t),y(t)).\end{matrix}$$

Next, we divide both sides by $t-{t}_{0}\text{:}$

$$\frac{z(t)-z({t}_{0})}{t-{t}_{0}}={f}_{x}({x}_{0},{y}_{0})(\frac{x(t)-x({t}_{0})}{t-{t}_{0}})+{f}_{y}({x}_{0},{y}_{0})(\frac{y(t)-y({t}_{0})}{t-{t}_{0}})+\frac{E(x(t),y(t))}{t-{t}_{0}}.$$

Then we take the limit as $t$ approaches ${t}_{0}\text{:}$

$$\begin{matrix}\lim_{t\to {t}_{0}}\frac{z(t)-z({t}_{0})}{t-{t}_{0}} & ={f}_{x}({x}_{0},{y}_{0})\lim_{t\to {t}_{0}}(\frac{x(t)-x({t}_{0})}{t-{t}_{0}})+{f}_{y}({x}_{0},{y}_{0})\lim_{t\to {t}_{0}}(\frac{y(t)-y({t}_{0})}{t-{t}_{0}})\\ & \;+\lim_{t\to {t}_{0}}\frac{E(x(t),y(t))}{t-{t}_{0}}.\end{matrix}$$

The left-hand side of this equation is equal to $dz\text{/}dt,$ which leads to

$$\frac{dz}{dt}={f}_{x}({x}_{0},{y}_{0})\frac{dx}{dt}+{f}_{y}({x}_{0},{y}_{0})\frac{dy}{dt}+\lim_{t\to {t}_{0}}\frac{E(x(t),y(t))}{t-{t}_{0}}.$$

The last term can be rewritten as

$$\begin{matrix}\lim_{t\to {t}_{0}}\frac{E(x(t),y(t))}{t-{t}_{0}} & =\lim_{t\to {t}_{0}}(\frac{E(x,y)}{\sqrt{{(x-{x}_{0})}^{2}+{(y-{y}_{0})}^{2}}}\;\frac{\sqrt{{(x-{x}_{0})}^{2}+{(y-{y}_{0})}^{2}}}{t-{t}_{0}})\\ & =\lim_{t\to {t}_{0}}(\frac{E(x,y)}{\sqrt{{(x-{x}_{0})}^{2}+{(y-{y}_{0})}^{2}}})\lim_{t\to {t}_{0}}(\frac{\sqrt{{(x-{x}_{0})}^{2}+{(y-{y}_{0})}^{2}}}{t-{t}_{0}}).\end{matrix}$$

As $t$ approaches ${t}_{0},$ $(x(t),y(t))$ approaches $(x({t}_{0}),y({t}_{0})),$ so we can rewrite the last product as

$$\lim_{(x,y)\to ({x}_{0},{y}_{0})}(\frac{E(x,y)}{\sqrt{{(x-{x}_{0})}^{2}+{(y-{y}_{0})}^{2}}})\lim_{(x,y)\to ({x}_{0},{y}_{0})}(\frac{\sqrt{{(x-{x}_{0})}^{2}+{(y-{y}_{0})}^{2}}}{t-{t}_{0}}).$$

Since the first limit is equal to zero, we need only show that the second limit is finite:

$$\begin{matrix}\lim_{(x,y)\to ({x}_{0},{y}_{0})}(\frac{\sqrt{{(x-{x}_{0})}^{2}+{(y-{y}_{0})}^{2}}}{t-{t}_{0}}) & =\lim_{(x,y)\to ({x}_{0},{y}_{0})}(\sqrt{\frac{{(x-{x}_{0})}^{2}+{(y-{y}_{0})}^{2}}{{(t-{t}_{0})}^{2}}})\\ & =\lim_{(x,y)\to ({x}_{0},{y}_{0})}(\sqrt{{(\frac{x-{x}_{0}}{t-{t}_{0}})}^{2}+{(\frac{y-{y}_{0}}{t-{t}_{0}})}^{2}})\\ & =\sqrt{{(\lim_{(x,y)\to ({x}_{0},{y}_{0})}(\frac{x-{x}_{0}}{t-{t}_{0}}))}^{2}+{(\lim_{(x,y)\to ({x}_{0},{y}_{0})}(\frac{y-{y}_{0}}{t-{t}_{0}}))}^{2}}.\end{matrix}$$

Since $x(t)$ and $y(t)$ are both differentiable functions of $t,$ both limits inside the last radical exist. Therefore, this value is finite. This proves the chain rule at $t={t}_{0};$ the rest of the theorem follows from the assumption that all functions are differentiable over their entire domains.

□

Closer examination of Section 4.5 reveals an interesting pattern. The first term in the equation is $\frac{\partial f}{\partial x}\cdot  \frac{dx}{dt}$ and the second term is $\frac{\partial f}{\partial y}\cdot  \frac{dy}{dt}.$ Recall that when multiplying fractions, cancelation can be used. If we treat these derivatives as fractions, then each product “simplifies” to something resembling $\partial f\text{/}dt.$ The variables $x\;\text{and}\;y$ that disappear in this simplification are often called *intermediate variables*: they are independent variables for the function $f,$ but are dependent variables for the variable $t.$ Two terms appear on the right-hand side of the formula, and $f$ is a function of two variables. This pattern works with functions of more than two variables as well, as we see later in this section.

**Example 4.26.** *Using the Chain Rule.* Calculate $dz\text{/}dt$ for each of the following functions:

1. $z=f(x,y)=4{x}^{2}+3{y}^{2},x=x(t)=\sin  \;t,y=y(t)=\cos  \;t$
2. $z=f(x,y)=\sqrt{{x}^{2}-{y}^{2}},x=x(t)={e}^{2t},y=y(t)={e}^{-t}$

**Solution.** 1. To use the chain rule, we need four quantities—$\partial z\text{/}\partial x,\partial z\text{/}\partial y,dx\text{/}dt,$ and $dy\text{/}dt\text{:}$
  $$\begin{matrix}\frac{\partial z}{\partial x}=8x &  &  & \frac{\partial z}{\partial y}=6y\\\frac{dx}{dt}=\cos  \;t &  &  & \frac{dy}{dt}=-\sin  \;t\end{matrix}$$
  Now, we substitute each of these into Section 4.5:
  $$\begin{matrix}\frac{dz}{dt} & =\frac{\partial z}{\partial x}\cdot  \frac{dx}{dt}+\frac{\partial z}{\partial y}\cdot  \frac{dy}{dt}\\ & =(8x)(\cos  \;t)+(6y)(-\sin  \;t)\\ & =8x\;\cos  \;t-6y\;\sin  \;t.\end{matrix}$$
  This answer has three variables in it. To reduce it to one variable, use the fact that $x(t)=\sin  \;t\;\text{and}\;y(t)=\cos  \;t.$ We obtain
  $$\begin{matrix}\frac{dz}{dt} & =8x\;\cos  \;t-6y\;\sin  \;t\\ & =8(\sin  \;t)\cos  \;t-6(\cos  \;t)\sin  \;t\\ & =2\;\sin  \;t\;\cos  \;t.\end{matrix}$$
  This derivative can also be calculated by first substituting $x(t)$ and $y(t)$ into $f(x,y),$ then differentiating with respect to $t\text{:}$
  $$\begin{matrix}z & =f(x,y)\\ & =f(x(t),y(t))\\ & =4{(x(t))}^{2}+3{(y(t))}^{2}\\ & =4{\sin  }^{2}t+3{\cos  }^{2}t.\end{matrix}$$
  Then
  $$\begin{matrix}\frac{dz}{dt} & =2(4\;\sin  \;t)(\cos  \;t)+2(3\;\cos  \;t)(-\sin  \;t)\\ & =8\;\sin  \;t\;\cos  \;t-6\;\sin  \;t\;\cos  \;t\\ & =2\;\sin  \;t\;\cos  \;t,\end{matrix}$$
  which is the same solution. However, it may not always be this easy to differentiate in this form.
2. To use the chain rule, we again need four quantities—$\partial z\text{/}\partial x,\partial z\text{/}dy,dx\text{/}dt,$ and $dy\text{/}dt\text{:}$
  $$\begin{matrix}\frac{\partial z}{\partial x}=\frac{x}{\sqrt{{x}^{2}-{y}^{2}}} &  &  & \frac{\partial z}{\partial y}=\frac{-y}{\sqrt{{x}^{2}-{y}^{2}}}\\\frac{dx}{dt}=2{e}^{2t} &  &  & \frac{dy}{dt}=-{e}^{-t}.\end{matrix}$$
  We substitute each of these into Section 4.5:
  $$\begin{matrix}\frac{dz}{dt} & =\frac{\partial z}{\partial x}\cdot  \frac{dx}{dt}+\frac{\partial z}{\partial y}\cdot  \frac{dy}{dt}\\ & =(\frac{x}{\sqrt{{x}^{2}-{y}^{2}}})(2{e}^{2t})+(\frac{-y}{\sqrt{{x}^{2}-{y}^{2}}})(-{e}^{-t})\\ & =\frac{2x{e}^{2t}+y{e}^{-t}}{\sqrt{{x}^{2}-{y}^{2}}}.\end{matrix}$$
  To reduce this to one variable, we use the fact that $x(t)={e}^{2t}$ and $y(t)={e}^{-t}.$ Therefore,
  $$\begin{matrix}\frac{dz}{dt} & =\frac{2x{e}^{2t}+y{e}^{-t}}{\sqrt{{x}^{2}-{y}^{2}}}\\ & =\frac{2({e}^{2t}){e}^{2t}+({e}^{-t}){e}^{-t}}{\sqrt{{e}^{4t}-{e}^{-2t}}}\\ & =\frac{2{e}^{4t}+{e}^{-2t}}{\sqrt{{e}^{4t}-{e}^{-2t}}}.\end{matrix}$$
  To eliminate negative exponents, we multiply the top by ${e}^{2t}$ and the bottom by $\sqrt{{e}^{4t}}\text{:}$
  $$\begin{matrix}\frac{dz}{dt} & =\frac{2{e}^{4t}+{e}^{-2t}}{\sqrt{{e}^{4t}-{e}^{-2t}}}\cdot  \frac{{e}^{2t}}{\sqrt{{e}^{4t}}}\\ & =\frac{2{e}^{6t}+1}{\sqrt{{e}^{8t}-{e}^{2t}}}\\ & =\frac{2{e}^{6t}+1}{\sqrt{{e}^{2t}({e}^{6t}-1)}}\\ & =\frac{2{e}^{6t}+1}{{e}^{t}\sqrt{{e}^{6t}-1}}.\end{matrix}$$
  Again, this derivative can also be calculated by first substituting $x(t)$ and $y(t)$ into $f(x,y),$ then differentiating with respect to $t\text{:}$
  $$\begin{matrix}z & =f(x,y)\\ & =f(x(t),y(t))\\ & =\sqrt{{(x(t))}^{2}-{(y(t))}^{2}}\\ & =\sqrt{{e}^{4t}-{e}^{-2t}}\\ & ={({e}^{4t}-{e}^{-2t})}^{1\text{/}2}.\end{matrix}$$
  Then
  $$\begin{matrix}\frac{dz}{dt} & =\frac{1}{2}{({e}^{4t}-{e}^{-2t})}^{-1\text{/}2}(4{e}^{4t}+2{e}^{-2t})\\ & =\frac{2{e}^{4t}+{e}^{-2t}}{\sqrt{{e}^{4t}-{e}^{-2t}}}.\end{matrix}$$
  This is the same solution.

**Checkpoint 4.23.** Calculate $dz\text{/}dt$ given the following functions. Express the final answer in terms of $t.$

$$z=f(x,y)={x}^{2}-3xy+2{y}^{2},x=x(t)=3\;\sin  \;2t,y=y(t)=4\;\cos  \;2t$$

**Solution.** $\begin{matrix}\frac{dz}{dt} & =\frac{\partial f}{\partial x}\;\frac{dx}{dt}+\frac{\partial f}{\partial y}\;\frac{dy}{dt}\\ & =(2x-3y)(6\;\cos  \;2t)+(-3x+4y)(-8\;\sin  \;2t)\\ & =-92\;\sin  \;2t\;\cos  \;2t-72({\cos  }^{2}2t-{\sin  }^{2}2t)\\ & =-46\;\sin  \;4t-72\;\cos  \;4t.\end{matrix}$

**Hint.** Calculate $\partial z\text{/}\partial x,\partial z\text{/}dy,dx\text{/}dt,$ and $dy\text{/}dt,$ then use Section 4.5.

It is often useful to create a visual representation of Section 4.5 for the chain rule. This is called a *tree diagram* for the chain rule for functions of one variable and it provides a way to remember the formula (Figure 4.33). This diagram can be expanded for functions of more than one variable, as we shall see very shortly.

![Tree diagram for the case $\frac{dz}{dt}=\frac{\partial z}{\partial x}\cdot  \frac{dx}{dt}+\frac{\partial z}{\partial y}\cdot  \frac{dy}{dt}.$](images/CNX_Calc_Figure_14_05_001.jpg)

In this diagram, the leftmost corner corresponds to $z=f(x,y).$ Since $f$ has two independent variables, there are two lines coming from this corner. The upper branch corresponds to the variable $x$ and the lower branch corresponds to the variable $y.$ Since each of these variables is then dependent on one variable $t,$ one branch then comes from $x$ and one branch comes from $y.$ Last, each of the branches on the far right has a label that represents the path traveled to reach that branch. The top branch is reached by following the $x$ branch, then the $t$ branch; therefore, it is labeled $(\partial z\text{/}\partial x)\;\times \;(dx\text{/}dt).$ The bottom branch is similar: first the $y$ branch, then the $t$ branch. This branch is labeled $(\partial z\text{/}\partial y)\;\times \;(dy\text{/}dt).$ To get the formula for $dz\text{/}dt,$ add all the terms that appear on the rightmost side of the diagram. This gives us Section 4.5.

In Section 4.5, $z=f(x,y)$ is a function of $x\;\text{and}\;y,$ and both $x=g(u,v)$ and $y=h(u,v)$ are functions of the independent variables $u\;\text{and}\;v.$

> **Chain Rule for Two Independent Variables.** Suppose $x=g(u,v)$ and $y=h(u,v)$ are differentiable functions of $u$ and $v,$ and $z=f(x,y)$ is a differentiable function of $x\;\text{and}\;y.$ Then, $z=f(g(u,v),h(u,v))$ is a differentiable function of $u\;\text{and}\;v,$ and
> $$\frac{\partial z}{\partial u}=\frac{\partial z}{\partial x}\;\frac{\partial x}{\partial u}+\frac{\partial z}{\partial y}\;\frac{\partial y}{\partial u}$$
> and
> $$\frac{\partial z}{\partial v}=\frac{\partial z}{\partial x}\;\frac{\partial x}{\partial v}+\frac{\partial z}{\partial y}\;\frac{\partial y}{\partial v}.$$

We can draw a tree diagram for each of these formulas as well as follows.

![Tree diagram for $\frac{\partial z}{\partial u}=\frac{\partial z}{\partial x}\cdot  \frac{\partial x}{\partial u}+\frac{\partial z}{\partial y}\cdot  \frac{\partial y}{\partial u}$ and $\frac{\partial z}{\partial v}=\frac{\partial z}{\partial x}\cdot  \frac{\partial x}{\partial v}+\frac{\partial z}{\partial y}\cdot  \frac{\partial y}{\partial v}.$](images/CNX_Calc_Figure_14_05_002.jpg)

To derive the formula for $\partial z\text{/}\partial u,$ start from the left side of the diagram, then follow only the branches that end with $u$ and add the terms that appear at the end of those branches. For the formula for $\partial z\text{/}\partial v,$ follow only the branches that end with $v$ and add the terms that appear at the end of those branches.

There is an important difference between these two chain rule theorems. In Section 4.5, the left-hand side of the formula for the derivative is not a partial derivative, but in Section 4.5 it is. The reason is that, in Section 4.5, $z$ is ultimately a function of $t$ alone, whereas in Section 4.5, $z$ is a function of both $u\;\text{and}\;v.$

**Example 4.27.** *Using the Chain Rule for Two Variables.* Calculate $\partial z\text{/}\partial u$ and $\partial z\text{/}\partial v$ using the following functions:

$$z=f(x,y)=3{x}^{2}-2xy+{y}^{2},x=x(u,v)=3u+2v,y=y(u,v)=4u-v.$$

**Solution.** To implement the chain rule for two variables, we need six partial derivatives—$\partial z\text{/}\partial x,\partial z\text{/}\partial y,\partial x\text{/}\partial u,\partial x\text{/}\partial v,\partial y\text{/}\partial u,$ and $\partial y\text{/}\partial v\text{:}$

$$\begin{matrix}\frac{\partial z}{\partial x}=6x-2y &  &  & \frac{\partial z}{\partial y}=-2x+2y\\\frac{\partial x}{\partial u}=3 &  &  & \frac{\partial x}{\partial v}=2\\\frac{\partial y}{\partial u}=4 &  &  & \frac{\partial y}{\partial v}=-1.\end{matrix}$$

To find $\partial z\text{/}\partial u,$ we use Section 4.5:

$$\begin{matrix}\frac{\partial z}{\partial u} & =\frac{\partial z}{\partial x}\frac{\partial x}{\partial u}+\frac{\partial z}{\partial y}\frac{\partial y}{\partial u}\\ & =3(6x-2y)+4(-2x+2y)\\ & =10x+2y.\end{matrix}$$

Next, we substitute $x(u,v)=3u+2v$ and $y(u,v)=4u-v\text{:}$

$$\begin{matrix}\frac{\partial z}{\partial u} & =10x+2y\\ & =10(3u+2v)+2(4u-v)\\ & =38u+18v.\end{matrix}$$

To find $\partial z\text{/}\partial v,$ we use Section 4.5:

$$\begin{matrix}\frac{\partial z}{\partial v} & =\frac{\partial z}{\partial x}\;\frac{\partial x}{\partial v}+\frac{\partial z}{\partial y}\;\frac{\partial y}{\partial v}\\ & =2(6x-2y)+(-1)(-2x+2y)\\ & =14x-6y.\end{matrix}$$

Then we substitute $x(u,v)=3u+2v$ and $y(u,v)=4u-v\text{:}$

$$\begin{matrix}\frac{\partial z}{\partial v} & =14x-6y\\ & =14(3u+2v)-6(4u-v)\\ & =18u+34v.\end{matrix}$$

**Checkpoint 4.24.** Calculate $\partial z\text{/}\partial u$ and $\partial z\text{/}\partial v$ given the following functions:

$$z=f(x,y)=\frac{2x-y}{x+3y},x(u,v)={e}^{2u}\cos  \;3v,y(u,v)={e}^{2u}\sin  \;3v.$$

**Solution.** $\frac{\partial z}{\partial u}=0,\;\frac{\partial z}{\partial v}=\frac{-21}{{(3\;\sin  \;3v+\cos  \;3v)}^{2}}$

**Hint.** Calculate $\partial z\text{/}\partial x,\partial z\text{/}\partial y,\partial x\text{/}\partial u,\partial x\text{/}\partial v,\partial y\text{/}\partial u,$ and $\partial y\text{/}\partial v,$ then use Section 4.5 and Section 4.5.

### The Generalized Chain Rule

Now that we’ve see how to extend the original chain rule to functions of two variables, it is natural to ask: Can we extend the rule to more than two variables? The answer is yes, as the *generalized chain rule* states.

> **Generalized Chain Rule.** Let $w=f({x}_{1},{x}_{2}\text{,}\dots \text{,}\;{x}_{m})$ be a differentiable function of $m$ independent variables, and for each $i\in \{1\text{,}\dots \text{,}\;m\},$ let ${x}_{i}={x}_{i}({t}_{1},{t}_{2}\text{,}\dots \text{,}\;{t}_{n})$ be a differentiable function of $n$ independent variables. Then
> $$\frac{\partial w}{\partial {t}_{j}}=\frac{\partial w}{\partial {x}_{1}}\;\frac{\partial {x}_{1}}{\partial {t}_{j}}+\frac{\partial w}{\partial {x}_{2}}\;\frac{\partial {x}_{2}}{\partial {t}_{j}}+\cdots +\frac{\partial w}{\partial {x}_{m}}\;\frac{\partial {x}_{m}}{\partial {t}_{j}}$$
> for any $j\in \{1,2\text{,}\dots \text{,}\;n\}.$

In the next example we calculate the derivative of a function of three independent variables in which each of the three variables is dependent on two other variables.

**Example 4.28.** *Using the Generalized Chain Rule.* Calculate $\partial w\text{/}\partial u$ and $\partial w\text{/}\partial v$ using the following functions:

$$\begin{matrix}\\w & = & f(x,y,z)=3{x}^{2}-2xy+4{z}^{2}\\x & = & x(u,v)={e}^{u}\sin  \;v\\y & = & y(u,v)={e}^{u}\cos  \;v\\z & = & z(u,v)={e}^{u}.\end{matrix}$$

**Solution.** The formulas for $\partial w\text{/}\partial u$ and $\partial w\text{/}\partial v$ are

$$\begin{matrix}\frac{\partial w}{\partial u}=\frac{\partial w}{\partial x}\cdot  \frac{\partial x}{\partial u}+\frac{\partial w}{\partial y}\cdot  \frac{\partial y}{\partial u}+\frac{\partial w}{\partial z}\cdot  \frac{\partial z}{\partial u}\\\frac{\partial w}{\partial v}=\frac{\partial w}{\partial x}\cdot  \frac{\partial x}{\partial v}+\frac{\partial w}{\partial y}\cdot  \frac{\partial y}{\partial v}+\frac{\partial w}{\partial z}\cdot  \frac{\partial z}{\partial v}.\end{matrix}$$

Therefore, there are nine different partial derivatives that need to be calculated and substituted. We need to calculate each of them:

$$\begin{matrix}\frac{\partial w}{\partial x} & = & 6x-2y &  &  & \frac{\partial w}{\partial y} & = & -2x &  &  & \frac{\partial w}{\partial z} & = & 8z\\\frac{\partial x}{\partial u} & = & {e}^{u}\sin  \;v &  &  & \frac{\partial y}{\partial u} & = & {e}^{u}\cos  \;v &  &  & \frac{\partial z}{\partial u} & = & {e}^{u}\\\frac{\partial x}{\partial v} & = & {e}^{u}\cos  \;v &  &  & \frac{\partial y}{\partial v} & = & -{e}^{u}\sin  \;v &  &  & \frac{\partial z}{\partial v} & = & 0.\end{matrix}$$

Now, we substitute each of them into the first formula to calculate $\partial w\text{/}\partial u\text{:}$

$$\begin{matrix}\frac{\partial w}{\partial u} & =\frac{\partial w}{\partial x}\cdot  \frac{\partial x}{\partial u}+\frac{\partial w}{\partial y}\cdot  \frac{\partial y}{\partial u}+\frac{\partial w}{\partial z}\cdot  \frac{\partial z}{\partial u}\\ & =(6x-2y){e}^{u}\sin  \;v-2x{e}^{u}\cos  \;v+8z{e}^{u},\end{matrix}$$

then substitute $x(u,v)={e}^{u}\sin  \;v,y(u,v)={e}^{u}\cos  \;v,$ and $z(u,v)={e}^{u}$ into this equation:

$$\begin{matrix}\frac{\partial w}{\partial u} & =(6x-2y){e}^{u}\sin  \;v-2x{e}^{u}\cos  \;v+8z{e}^{u}\\ & =(6{e}^{u}\sin  \;v-2{e}^{u}\cos  \;v){e}^{u}\sin  \;v-2({e}^{u}\sin  \;v){e}^{u}\cos  \;v+8{e}^{2u}\\ & =6{e}^{2u}{\sin  }^{2}v-4{e}^{2u}\sin  \;v\;\cos  \;v+8{e}^{2u}\\ & =2{e}^{2u}(3\;{\sin  }^{2}v-2\;\sin  \;v\;\cos  \;v+4).\end{matrix}$$

Next, we calculate $\partial w\text{/}\partial v\text{:}$

$$\begin{matrix}\frac{\partial w}{\partial v} & =\frac{\partial w}{\partial x}\cdot  \frac{\partial x}{\partial v}+\frac{\partial w}{\partial y}\cdot  \frac{\partial y}{\partial v}+\frac{\partial w}{\partial z}\cdot  \frac{\partial z}{\partial v}\\ & =(6x-2y){e}^{u}\cos  \;v-2x(-{e}^{u}\sin  \;v)+8z(0),\end{matrix}$$

then we substitute $x(u,v)={e}^{u}\sin  \;v,y(u,v)={e}^{u}\cos  \;v,$ and $z(u,v)={e}^{u}$ into this equation:

$$\begin{matrix}\frac{\partial w}{\partial v} & =(6x-2y){e}^{u}\cos  \;v-2x(-{e}^{u}\sin  \;v)\\ & =(6{e}^{u}\sin  \;v-2{e}^{u}\cos  \;v){e}^{u}\cos  \;v+2({e}^{u}\sin  \;v)({e}^{u}\sin  \;v)\\ & =2{e}^{2u}{\sin  }^{2}v+6{e}^{2u}\sin  \;v\;\cos  \;v-2{e}^{2u}{\cos  }^{2}v\\ & =2{e}^{2u}(v+3\sin   \sin  v \cos   \cos  v-v).\end{matrix}$$

**Checkpoint 4.25.** Calculate $\partial w\text{/}\partial u$ and $\partial w\text{/}\partial v$ given the following functions:

$$\begin{matrix}\\\\w & = & f(x,y,z)=\frac{x+2y-4z}{2x-y+3z}\\x & = & x(u,v)={e}^{2u}\cos  \;3v\\y & = & y(u,v)={e}^{2u}\sin  \;3v\\z & = & z(u,v)={e}^{2u}.\end{matrix}$$

**Solution.** $\begin{matrix}\frac{\partial w}{\partial u}=0\\\frac{\partial w}{\partial v}=\frac{15-33\;\sin  \;3v+6\;\cos  \;3v}{{(3+2\;\cos  \;3v-\sin  \;3v)}^{2}}\end{matrix}$

**Hint.** Calculate nine partial derivatives, then use the same formulas from Example 4.28.

**Example 4.29.** *Drawing a Tree Diagram.* Create a tree diagram for the case when

$$w=f(x,y,z),x=x(t,u,v),y=y(t,u,v),z=z(t,u,v)$$

and write out the formulas for the three partial derivatives of $w.$

**Solution.** Starting from the left, the function $f$ has three independent variables: $x,y,\text{and}\;z.$ Therefore, three branches must be emanating from the first node. Each of these three branches also has three branches, for each of the variables $t,u,\;\text{and}\;v.$

![Tree diagram for a function of three variables, each of which is a function of three independent variables.](images/CNX_Calc_Figure_14_05_003.jpg)

The three formulas are

$$\begin{matrix}\frac{\partial w}{\partial t}=\frac{\partial w}{\partial x}\;\frac{\partial x}{\partial t}+\frac{\partial w}{\partial y}\;\frac{\partial y}{\partial t}+\frac{\partial w}{\partial z}\;\frac{\partial z}{\partial t}\\\frac{\partial w}{\partial u}=\frac{\partial w}{\partial x}\;\frac{\partial x}{\partial u}+\frac{\partial w}{\partial y}\;\frac{\partial y}{\partial u}+\frac{\partial w}{\partial z}\;\frac{\partial z}{\partial u}\\\frac{\partial w}{\partial v}=\frac{\partial w}{\partial x}\;\frac{\partial x}{\partial v}+\frac{\partial w}{\partial y}\;\frac{\partial y}{\partial v}+\frac{\partial w}{\partial z}\;\frac{\partial z}{\partial v}.\end{matrix}$$

**Checkpoint 4.26.** Create a tree diagram for the case when

$$w=f(x,y),x=x(t,u,v),y=y(t,u,v)$$

and write out the formulas for the three partial derivatives of $w.$

**Solution.** $\begin{matrix}\frac{\partial w}{\partial t}=\frac{\partial w}{\partial x}\;\frac{\partial x}{\partial t}+\frac{\partial w}{\partial y}\;\frac{\partial y}{\partial t}\\\frac{\partial w}{\partial u}=\frac{\partial w}{\partial x}\;\frac{\partial x}{\partial u}+\frac{\partial w}{\partial y}\;\frac{\partial y}{\partial u}\\\frac{\partial w}{\partial v}=\frac{\partial w}{\partial x}\;\frac{\partial x}{\partial v}+\frac{\partial w}{\partial y}\;\frac{\partial y}{\partial v}\end{matrix}$

![A diagram that starts with w = f(x, y). Along the first branch, it is written ∂w/∂x, then x = x(t, u, v), at which point it breaks into another three subbranches: the first subbranch says t and then ∂w/∂x ∂x/∂t; the second subbranch says u and then ∂w/∂x ∂x/∂u; and the third subbranch says v and then ∂w/∂x ∂x/∂v. Along the second branch, it is written ∂w/∂y, then y = y(t, u, v), at which point it breaks into another three subbranches: the first subbranch says t and then ∂w/∂y ∂y/∂t; the second subbranch says u and then ∂w/∂y ∂y/∂u; and the third subbranch says v and then ∂w/∂y ∂y/∂v.](images/CNX_Calc_Figure_14_05_004.jpg)

**Hint.** Determine the number of branches that emanate from each node in the tree.

### Implicit Differentiation

Recall from Implicit Differentiation that implicit differentiation provides a method for finding $dy\text{/}dx$ when $y$ is defined implicitly as a function of $x.$ The method involves differentiating both sides of the equation defining the function with respect to $x,$ then solving for $dy\text{/}dx.$ Partial derivatives provide an alternative to this method.

Consider the ellipse defined by the equation ${x}^{2}+3{y}^{2}+4y-4=0$ as follows.

![Graph of the ellipse defined by ${x}^{2}+3{y}^{2}+4y-4=0.$](images/CNX_Calc_Figure_14_05_005.jpg)

This equation implicitly defines $y$ as a function of $x.$ As such, we can find the derivative $dy\text{/}dx$ using the method of implicit differentiation:

$$\begin{matrix}\frac{d}{dx}({x}^{2}+3{y}^{2}+4y-4) & = & \frac{d}{dx}(0)\\2x+6y\frac{dy}{dx}+4\frac{dy}{dx} & = & 0\\(6y+4)\frac{dy}{dx} & = & -2x\\\frac{dy}{dx} & = & -\frac{x}{3y+2}.\end{matrix}$$

We can also define a function $z=f(x,y)$ by using the left-hand side of the equation defining the ellipse. Then $f(x,y)={x}^{2}+3{y}^{2}+4y-4.$ The ellipse ${x}^{2}+3{y}^{2}+4y-4=0$ can then be described by the equation $f(x,y)=0.$ Using this function and the following theorem gives us an alternative approach to calculating $dy\text{/}dx.$

> **Implicit Differentiation of a Function of Two or More Variables.** Suppose the function $z=f(x,y)$ defines $y$ implicitly as a function $y=g(x)$ of $x$ via the equation $f(x,y)=0.$ Then
> $$\frac{dy}{dx}=-\frac{\partial f\text{/}\partial x}{\partial f\text{/}\partial y}$$
> provided ${f}_{y}(x,y)\ne 0.$
> If the equation $f(x,y,z)=0$ defines $z$ implicitly as a differentiable function of $x\;\text{and}\;y,$ then
> $$\frac{\partial z}{\partial x}=-\frac{\partial f\text{/}\partial x}{\partial f\text{/}\partial z}\;\text{and}\;\frac{\partial z}{\partial y}=-\frac{\partial f\text{/}\partial y}{\partial f\text{/}\partial z}$$
> as long as ${f}_{z}(x,y,z)\ne 0.$

Section 4.7 is a direct consequence of Section 4.5. In particular, if we assume that $y$ is defined implicitly as a function of $x$ via the equation $f(x,y)=0,$ we can apply the chain rule to find $dy\text{/}dx\text{:}$

$$\begin{matrix}\frac{d}{dx}f(x,y) & = & \frac{d}{dx}(0)\\\frac{\partial f}{\partial x}\cdot  \frac{dx}{dx}+\frac{\partial f}{\partial y}\cdot  \frac{dy}{dx} & = & 0\\\frac{\partial f}{\partial x}+\frac{\partial f}{\partial y}\cdot  \frac{dy}{dx} & = & 0.\end{matrix}$$

Solving this equation for $dy\text{/}dx$ gives Section 4.7. Section 4.5 can be derived in a similar fashion.

Let’s now return to the problem that we started before the previous theorem. Using Section 4.5 and the function $f(x,y)={x}^{2}+3{y}^{2}+4y-4,$ we obtain

$$\begin{matrix}\frac{\partial f}{\partial x}=2x\\\frac{\partial f}{\partial y}=6y+4.\end{matrix}$$

Then Section 4.7 gives

$$\frac{dy}{dx}=-\frac{\partial f\text{/}\partial x}{\partial f\text{/}\partial y}=-\frac{2x}{6y+4}=-\frac{x}{3y+2},$$

which is the same result obtained by the earlier use of implicit differentiation.

**Example 4.30.** *Implicit Differentiation by Partial Derivatives.* 1. Calculate $dy\text{/}dx$ if $y$ is defined implicitly as a function of $x$ via the equation $3{x}^{2}-2xy+{y}^{2}+4x-6y-11=0.$ What is the equation of the tangent line to the graph of this curve at point $(2,1)?$
2. Calculate $\partial z\text{/}\partial x$ and $\partial z\text{/}\partial y,$ given ${x}^{2}{e}^{y}-yz{e}^{x}=0.$

**Solution.** 1. Set $f(x,y)=3{x}^{2}-2xy+{y}^{2}+4x-6y-11=0,$ then calculate ${f}_{x}$ and ${f}_{y}\text{:}$ $\begin{matrix}{f}_{x}=6x-2y+4\\{f}_{y}=-2x+2y-6.\end{matrix}$ 
The derivative is given by
  $$\frac{dy}{dx}=-\frac{\partial f\text{/}\partial x}{\partial f\text{/}\partial y}=-\frac{6x-2y+4}{-2x+2y-6}=\frac{3x-y+2}{x-y+3}.$$
  The slope of the tangent line at point $(2,1)$ is given by
  $${\frac{dy}{dx}|}_{(x,y)=(2,1)}=\frac{3(2)-1+2}{2-1+3}=\frac{7}{4}.$$
  To find an equation of the tangent line, we use the point-slope form (Figure 4.37):
  $$\begin{matrix}y-{y}_{0} & = & m(x-{x}_{0})\\y-1 & = & \frac{7}{4}(x-2)\\y & = & \frac{7}{4}x-\frac{7}{2}+1\\y & = & \frac{7}{4}x-\frac{5}{2}.\end{matrix}$$
  images/CNX_Calc_Figure_14_05_006.jpg
2. We have $f(x,y,z)={x}^{2}{e}^{y}-yz{e}^{x}.$ Therefore,
  $$\begin{matrix}\frac{\partial f}{\partial x}=2x{e}^{y}-yz{e}^{x}\\\frac{\partial f}{\partial y}={x}^{2}{e}^{y}-z{e}^{x}\\\frac{\partial f}{\partial z}=-y{e}^{x}.\end{matrix}$$
  Using Section 4.5,
  $$\begin{matrix}\begin{matrix}\frac{\partial z}{\partial x} & =-\frac{\partial f\text{/}\partial x}{\partial f\text{/}\partial z}\\ & =-\frac{2x{e}^{y}-yz{e}^{x}}{-y{e}^{x}}\\ & =\frac{2x{e}^{y}-yz{e}^{x}}{y{e}^{x}}\end{matrix} &  &  & \text{and} &  &  & \begin{matrix}\frac{\partial z}{\partial y} & =-\frac{\partial f\text{/}\partial y}{\partial f\text{/}\partial z}\\ & =-\frac{{x}^{2}{e}^{y}-z{e}^{x}}{-y{e}^{x}}\\ & =\frac{{x}^{2}{e}^{y}-z{e}^{x}}{y{e}^{x}}.\end{matrix}\end{matrix}$$

**Checkpoint 4.27.** Find $dy\text{/}dx$ if $y$ is defined implicitly as a function of $x$ by the equation ${x}^{2}+xy-{y}^{2}+7x-3y-26=0.$ What is the equation of the tangent line to the graph of this curve at point $(3,-2)?$

**Solution.** $\frac{dy}{dx}={\frac{2x+y+7}{2y-x+3}|}_{(3,-2)}=\frac{2(3)+(-2)+7}{2(-2)-(3)+3}=-\frac{11}{4}$ 
Equation of the tangent line: $y=-\frac{11}{4}x+\frac{25}{4}$

**Hint.** Calculate $\partial f\text{/}dx$ and $\partial f\text{/}dy,$ then use Section 4.7.

### Key Concepts

- The chain rule for functions of more than one variable involves the partial derivatives with respect to all the independent variables.
- Tree diagrams are useful for deriving formulas for the chain rule for functions of more than one variable, where each independent variable also depends on other variables.

### Key Equations

|  |  |
|---|---|
| **Chain rule, one independent variable** | $\frac{dz}{dt}=\frac{\partial z}{\partial x}\cdot  \frac{dx}{dt}+\frac{\partial z}{\partial y}\cdot  \frac{dy}{dt}$ |
| **Chain rule, two independent variables** | $\frac{dz}{du}=\frac{\partial z}{\partial x}\frac{\partial x}{\partial u}+\frac{\partial z}{\partial y}\frac{\partial y}{\partial u}$ $\frac{dz}{dv}=\frac{\partial z}{\partial x}\frac{\partial x}{\partial v}+\frac{\partial z}{\partial y}\frac{\partial y}{\partial v}$ |
| **Generalized chain rule** | $\frac{\partial w}{\partial {t}_{j}}=\frac{\partial w}{\partial {x}_{1}}\;\frac{\partial {x}_{1}}{\partial {t}_{j}}+\frac{\partial w}{\partial {x}_{2}}\;\frac{\partial {x}_{1}}{\partial {t}_{j}}+\cdots +\frac{\partial w}{\partial {x}_{m}}\;\frac{\partial {x}_{m}}{\partial {t}_{j}}$ |

### Exercises

For the following exercises, use the information provided to solve the problem.

**1.** Let $w(x,y,z)=xy\;\cos  \;z,$ where $x=t,y={t}^{2},$ and $z=\arcsin  \;t.$ Find $\frac{dw}{dt}.$

**Solution.** $\frac{dw}{dt}=\frac{3{t}^{2}-4{t}^{4}}{\sqrt{1-{t}^{2}}}$

**2.** Let $w(t,v)={e}^{tv}$ where $t=r+s$ and $v=rs.$ Find $\frac{\partial w}{\partial r}$ and $\frac{\partial w}{\partial s}.$

**3.** If $w=5{x}^{2}+2{y}^{2},x=-3s+t,$ and $y=s-4t,$ find $\frac{\partial w}{\partial s}$ and $\frac{\partial w}{\partial t}.$

**Solution.** $\frac{\partial w}{\partial s}=94s-46t,$ $\frac{\partial w}{\partial t}=-46s+74t$

**4.** If $w=x{y}^{2},x=5\;\cos  (2t),$ and $y=5\;\sin  (2t),$ find $\frac{dw}{dt}.$

**5.** If $f(x,y)=xy,x=r\;\cos  \;theta,$ and $y=r\;\sin  \;theta,$ find $\frac{\partial f}{\partial r}$ and express the answer in terms of $r$ and $theta.$

**Solution.** $\frac{\partial f}{\partial r}=r\;\sin  (2theta)$

**6.** Suppose $f(x,y)=x+y,$ where $x=r\;\cos  \;theta$ and $y=r\;\sin  \;theta.$ Find $\frac{\partial f}{\partial theta}.$

For the following exercises, find $\frac{df}{dt}$ using the chain rule and direct substitution.

**7.** $f(x,y)={x}^{2}+{y}^{2},$ $x=t,y={t}^{2}$

**Solution.** $\frac{df}{dt}=2t+4{t}^{3}$

**8.** $f(x,y)=\sqrt{{x}^{2}+{y}^{2}},y={t}^{2},x=t$

**9.** $f(x,y)=xy,x=1-\sqrt{t},y=1+\sqrt{t}$

**Solution.** $\frac{df}{dt}=-1$

**10.** $f(x,y)=\frac{x}{y},x={e}^{t},y=2{e}^{t}$

**11.** $f(x,y)=\ln  (x+y),$ $x={e}^{t},y={e}^{t}$

**Solution.** $\frac{df}{dt}=1$

**12.** $f(x,y)={x}^{4},$ $x=t,y=t$

**13.** Let $w(x,y,z)={x}^{2}+{y}^{2}+{z}^{2},$ $x=\cos  \;t,y=\sin  \;t,$ and $z={e}^{t}.$ Express $w$ as a function of $t$ and find $\frac{dw}{dt}$ directly. Then, find $\frac{dw}{dt}$ using the chain rule.

**Solution.** $\frac{dw}{dt}=2{e}^{2t}$ in both cases

**14.** Let $z={x}^{2}y,$ where $x={t}^{2}$ and $y={t}^{3}.$ Find $\frac{dz}{dt}.$

**15.** Let $u={e}^{x}\sin  \;y,$ where $x=-ln2t$ and $y=pit.$ Find $\frac{du}{dt}$ when $x=\ln  \;2$ and $y=\frac{pi}{4}.$

**Solution.** $\frac{du}{dt}=\sqrt{2}(pi-4)$

For the following exercises, find $\frac{dy}{dx}$ using partial derivatives.

**16.** $\sin  (6x)+\tan  (8y)+5=0$

**17.** ${x}^{3}+{y}^{2}x-3=0$

**Solution.** $\frac{dy}{dx}=-\frac{3{x}^{2}+{y}^{2}}{2xy}$

**18.** $\sin  (x+y)+\cos  (x-y)=4$

**19.** ${x}^{2}-2xy+{y}^{4}=4$

**Solution.** $\frac{dy}{dx}=\frac{y-x}{-x+2{y}^{3}}$

**20.** $x{e}^{y}+y{e}^{x}-2{x}^{2}y=0$

**21.** ${x}^{2\text{/}3}+{y}^{2\text{/}3}={a}^{2\text{/}3}$

**Solution.** $\frac{dy}{dx}=-\sqrt[3]{\frac{y}{x}}$

**22.** $x\;\cos  (xy)+y\;\cos  \;x=2$

**23.** ${e}^{xy}+y{e}^{y}=1$

**Solution.** $\frac{dy}{dx}=-\frac{y{e}^{xy}}{x{e}^{xy}+{e}^{y}(1+y)}$

**24.** ${x}^{2}{y}^{3}+\cos  \;y=0$

**25.** Find $\frac{dz}{dt}$ using the chain rule where $z=3{x}^{2}{y}^{3},x={t}^{4},$ and $y={t}^{2}.$

**Solution.** $\frac{dz}{dt}=42{t}^{13}$

**26.** Let $z=3\;\cos  \;x-\sin  (xy),x=\frac{1}{t},$ and $y=3t.$ Find $\frac{dz}{dt}.$

**27.** Let $z={e}^{1-xy},x={t}^{1\text{/}3},$ and $y={t}^{3}.$ Find $\frac{dz}{dt}.$

**Solution.** $\frac{dz}{dt}=-\frac{10}{3}{t}^{7\text{/}3}\;\times \;{e}^{1-{t}^{10\text{/}3}}$

**28.** Find $\frac{dz}{dt}$ by the chain rule where $z={\cosh  }^{2}(xy),x=\frac{1}{2}t,$ and $y={e}^{t}.$

**29.** Let $z=\frac{x}{y},x=2\;\cos  \;u,$ and $y=3\;\sin  \;v.$ Find $\frac{\partial z}{\partial u}$ and $\frac{\partial z}{\partial v}.$

**Solution.** $\frac{\partial z}{\partial u}=\frac{-2\;\sin  \;u}{3\;\sin  \;v}$ and $\frac{\partial z}{\partial v}=\frac{-2\;\cos  \;u\;\cos  \;v}{3\;{\sin  }^{2}v}$

**30.** Let $z={e}^{{x}^{2}y},$ where $x=\sqrt{uv}$ and $y=\frac{1}{v}.$ Find $\frac{\partial z}{\partial u}$ and $\frac{\partial z}{\partial v}.$

**31.** If $z=xy{e}^{x\text{/}y},$ $x=r\;\cos  \;theta,$ and $y=r\;\sin  \;theta,$ find $\frac{\partial z}{\partial r}$ and $\frac{\partial z}{\partial theta}$ when $r=2$ and $theta=\frac{pi}{6}.$

**Solution.** $\frac{\partial z}{\partial r}=\sqrt{3}{e}^{\sqrt{3}},$ $\frac{\partial z}{\partial theta}=(2-4\sqrt{3}){e}^{\sqrt{3}}$

**32.** Find $\frac{\partial w}{\partial s}$ if $w=4x+{y}^{2}+{z}^{3},x={e}^{r{s}^{2}},y=\ln  (\frac{r+s}{t}),$ and $z=rs{t}^{2}.$

**33.** If $w=\sin  (xyz),x=1-3t,y={e}^{1-t},$ and $z=4t,$ find $\frac{\partial w}{\partial t}.$

**Solution.** $\frac{\partial w}{\partial t}=\left( -12t{e}^{1-t}\cos \left( (1-3t){e}^{1-t}(-4t) \right)+4t(1-3t){e}^{1-t}\cos \left( (1-3t){e}^{1-t}(-4t) \right)-4(1-3t){e}^{1-t}\cos \left( (1-3t){e}^{1-t}(-4t) \right) \right.$

For the following exercises, use this information: A function $f(x,y)$ is said to be homogeneous of degree $n$ if $f(tx,ty)={t}^{n}f(x,y).$ For all homogeneous functions of degree $n,$ the following equation is true: $x\frac{\partial f}{\partial x}+y\frac{\partial f}{\partial y}=nf(x,y).$ Show that the given function is homogeneous and verify that $x\frac{\partial f}{\partial x}+y\frac{\partial f}{\partial y}=nf(x,y).$

**34.** $f(x,y)=3{x}^{2}+{y}^{2}$

**35.** $f(x,y)=\sqrt{{x}^{2}+{y}^{2}}$

**Solution.** $f(tx,ty)=\sqrt{{t}^{2}{x}^{2}+{t}^{2}{y}^{2}}={t}^{1}f(x,y),$ $\frac{\partial f}{\partial y}=x\frac{1}{2}{({x}^{2}+{y}^{2})}^{-1\text{/}2}\;\times \;2x+y\frac{1}{2}{({x}^{2}+{y}^{2})}^{-1\text{/}2}\;\times \;2y=1f(x,y)$

**36.** $f(x,y)={x}^{2}y-2{y}^{3}$

**37.** The volume of a right circular cylinder is given by $V(x,y)=pi{x}^{2}y,$ where $x$ is the radius of the cylinder and *y* is the cylinder height. Suppose $x$ and $y$ are functions of $t$ given by $x=\frac{1}{2}t$ and $y=\frac{1}{3}t$ so that $x\;\text{and}\;y$ are both increasing with time. How fast is the volume increasing when $x=2$ and $y=\frac{4}{3}?$

**Solution.** $V'=4pi$

**38.** The pressure $P$ of a gas is related to the volume and temperature by the formula $PV=kT,$ where temperature is expressed in kelvins. Express the pressure of the gas as a function of both $V$ and $T.$ Find $\frac{dP}{dt}$ when $k=1,$ $\frac{dV}{dt}=2$ cm³/min, $\frac{dT}{dt}=\frac{1}{2}$ K/min, $V=20$ cm³, and $T=20^\circ \text{F}.$

**39.** The radius of a right circular cone is increasing at $3$ cm/min whereas the height of the cone is decreasing at $2$ cm/min. Find the rate of change of the volume of the cone when the radius is $13$ cm and the height is $18$ cm.

**Solution.** $\frac{dV}{dt}=\frac{1066pi}{3}{\text{cm}}^{3}\text{/}\min$

**40.** The volume of a frustum of a cone is given by the formula $V=\frac{1}{3}piz({x}^{2}+{y}^{2}+xy),$ where $x$ is the radius of the smaller circle, $y$ is the radius of the larger circle, and $z$ is the height of the frustum (see figure). Find the rate of change of the volume of this frustum when $x=10\;\text{in}\text{.,}\;y=12\;\text{in.,}\;\text{and}\;z=18\;\text{in}.$ if $\frac{dz}{dt}=-5,\frac{dx}{dt}=1,\frac{dy}{dt}=1$ (all in/min).

![A conical frustum (that is, a cone with the pointy end cut off) with height x, larger radius y, and smaller radius x.](images/CNX_Calc_Figure_14_05_201.jpg)

**41.** A closed box is in the shape of a rectangular solid with dimensions $x,y,\;\text{and}\;z.$ (Dimensions are in inches.) Suppose each dimension is changing at the rate of $0.5$ in./min. Find the rate of change of the total surface area of the box when $x=2\;\text{in}\text{.,}\;y=3\;\text{in.,}\;\text{and}\;z=1\;\text{in}.$

**Solution.** $\frac{dA}{dt}=12\;\text{in}{.}^{2}\text{/}\min$

**42.** The total resistance in a circuit that has three individual resistances represented by $x,y,$ and $z$ is given by the formula $R(x,y,z)=\frac{xyz}{yz+xz+xy}.$ Suppose at a given time the $x$ resistance is $100\Omega ,$ the *y* resistance is $200\Omega ,$ and the $z$ resistance is $300\Omega .$ Also, suppose the $x$ resistance is changing at a rate of $2\Omega \text{/}\min  ,$ the $y$ resistance is changing at the rate of $1\Omega \text{/}\min  ,$ and the $z$ resistance has no change. Find the rate of change of the total resistance in this circuit at this time.

**43.** The temperature $T$ at a point $(x,y)$ is $T(x,y)$ and is measured using the Celsius scale. A fly crawls so that its position after $t$ seconds is given by $x=\sqrt{1+t}$ and $y=2+\frac{1}{3}t,$ where $x\;\text{and}\;y$ are measured in centimeters. The temperature function satisfies ${T}_{x}(2,3)=4$ and ${T}_{y}(2,3)=3.$ How fast is the temperature increasing on the fly’s path after $3$ sec?

**Solution.** $2^\circ \text{C/sec}$

**44.** The $x\;\text{and}\;y$ components of a fluid moving in two dimensions are given by the following functions: $u(x,y)=2y$ and $v(x,y)=-2x;$ $x\ge 0;y\ge 0.$ The speed of the fluid at the point $(x,y)$ is $s(x,y)=\sqrt{u{(x,y)}^{2}+v{(x,y)}^{2}}.$ Find $\frac{\partial s}{\partial x}$ and $\frac{\partial s}{\partial y}$ using the chain rule.

**45.** Let $u=u(x,y,z),$ where $x=x(w,t),y=y(w,t),z=z(w,t),w=w(r,s),\text{and}\;t=t(r,s).$ Use a tree diagram and the chain rule to find an expression for $\frac{\partial u}{\partial r}.$

**Solution.** $\begin{matrix}\frac{\partial u}{\partial r} & =\frac{\partial u}{\partial x}(\frac{\partial x}{\partial w}\;\frac{\partial w}{\partial r}+\frac{\partial x}{\partial t}\;\frac{\partial t}{\partial r})+\frac{\partial u}{\partial y}(\frac{\partial y}{\partial w}\;\frac{\partial w}{\partial r}+\frac{\partial y}{\partial t}\;\frac{\partial t}{\partial r})\\ & \;+\frac{\partial u}{\partial z}(\frac{\partial z}{\partial w}\;\frac{\partial w}{\partial r}+\frac{\partial z}{\partial t}\;\frac{\partial t}{\partial r})\end{matrix}$

### Key Terms

- **generalized chain rule** — the chain rule extended to functions of more than one independent variable, in which each independent variable may depend on one or more other variables
- **intermediate variable** — given a composition of functions (e.g., $f(x(t),y(t))),$ the intermediate variables are the variables that are independent in the outer function but dependent on other variables as well; in the function $f(x(t),y(t)),$ the variables $x\;\text{and}\;y$ are examples of intermediate variables
- **tree diagram** — illustrates and derives formulas for the generalized chain rule, in which each independent variable is accounted for


## 4.6. Directional Derivatives and the Gradient


**Learning Objectives.**

- Determine the directional derivative in a given direction for a function of two variables.
- Determine the gradient vector of a given real-valued function.
- Explain the significance of the gradient vector with regard to direction of change along a surface.
- Use the gradient to find the tangent to a level curve of a given function.
- Calculate directional derivatives and gradients in three dimensions.

In Partial Derivatives we introduced the partial derivative. A function $z=f(x,y)$ has two partial derivatives: $\partial z\text{/}\partial x$ and $\partial z\text{/}\partial y.$ These derivatives correspond to each of the independent variables and can be interpreted as instantaneous rates of change (that is, as slopes of a tangent line). For example, $\partial z\text{/}\partial x$ represents the slope of a tangent line passing through a given point on the surface defined by $z=f(x,y),$ assuming the tangent line is parallel to the *x*-axis. Similarly, $\partial z\text{/}\partial y$ represents the slope of the tangent line parallel to the $y\text{-axis.}$ Now we consider the possibility of a tangent line parallel to neither axis.

### Directional Derivatives

We start with the graph of a surface defined by the equation $z=f(x,y).$ Given a point $(a,b)$ in the domain of $f,$ we choose a direction to travel from that point. We measure the direction using an angle $theta,$ which is measured counterclockwise in the *x*, *y*-plane, starting at zero from the positive *x*-axis (Figure 4.38). The distance we travel is $h$ and the direction we travel is given by the unit vector $\mathbf{u}=(\cos  \;theta)\mathbf{i}+(\sin  \;theta)\mathbf{j}.$ Therefore, the *z*-coordinate of the second point on the graph is given by $z=f(a+h\;\cos  \;theta,b+h\;\sin  \;theta).$

![Finding the directional derivative at a point on the graph of $z=f(x,y).$ The slope of the blue arrow on the graph indicates the value of the directional derivative at that point.](images/CNX_Calc_Figure_14_06_001.jpg)

We can calculate the slope of the secant line by dividing the difference in $z\text{-values}$ by the length of the line segment connecting the two points in the domain. The length of the line segment is $h.$ Therefore, the slope of the secant line is

$${m}_{\sec  }=\frac{f(a+h\;\cos  \;theta,b+h\;\sin  \;theta)-f(a,b)}{h}.$$

To find the slope of the tangent line in the same direction, we take the limit as $h$ approaches zero.

> **Definition.** Suppose $z=f(x,y)$ is a function of two variables with a domain of $D.$ Let $(a,b)\in D$ and define $\text{u}=\cos  \;theta\mathbf{i}+\sin  \;theta\mathbf{j}.$ Then the *directional derivative* of $f$ in the direction of $\mathbf{u}$ is given by
> $${D}_{\mathbf{u}}f(a,b)=\lim_{h\to 0}\frac{f(a+h\;\cos  \;theta,b+h\;\sin  \;theta)-f(a,b)}{h},$$
> provided the limit exists.

Section 4.6 provides a formal definition of the directional derivative that can be used in many cases to calculate a directional derivative.

**Example 4.31.** *Finding a Directional Derivative from the Definition.* Let $theta=\arccos  (3\text{/}5).$ Find the directional derivative ${D}_{\mathbf{u}}f(x,y)$ of $f(x,y)={x}^{2}-xy+3{y}^{2}$ in the direction of $\text{u}=(\cos  \;theta)\mathbf{i}+(\sin  \;theta)\mathbf{j}.$ What is ${D}_{\mathbf{u}}f(-1,2)?$

**Solution.** First of all, since $\cos  \;theta=3\text{/}5$ and $theta$ is acute, this implies

$$\sin  \;theta=\sqrt{1-{(\frac{3}{5})}^{2}}=\sqrt{\frac{16}{25}}=\frac{4}{5}.$$

Using $f(x,y)={x}^{2}-xy+3{y}^{2},$ we first calculate $f(x+h\;\cos  \;theta,y+h\;\sin  \;theta)\text{:}$

$$\begin{matrix}f(x+h\;\cos  \;theta,y+h\;\sin  \;theta) & ={(x+h\;\cos  \;theta)}^{2}-(x+h\;\cos  \;theta)(y+h\;\sin  \;theta)+3{(y+h\;\sin  \;theta)}^{2}\\ & ={x}^{2}+2xh\;\cos  \;theta+{h}^{2}{\cos  }^{2}theta-xy-xh\;\sin  \;theta-yh\;\cos  \;theta\\ & \;{\text{-h}}^{2}\sin  \;theta\;\cos  \;theta+3{y}^{2}+6yh\;\sin  \;theta+3{h}^{2}{\sin  }^{2}theta\\ & ={x}^{2}+2xh(\frac{3}{5})+\frac{9{h}^{2}}{25}-xy-\frac{4xh}{5}-\frac{3yh}{5}-\frac{12{h}^{2}}{25}+3{y}^{2}\\ & \;+6yh(\frac{4}{5})+3{h}^{2}(\frac{16}{25})\\ & ={x}^{2}-xy+3{y}^{2}+\frac{2xh}{5}+\frac{9{h}^{2}}{5}+\frac{21yh}{5}.\end{matrix}$$

We substitute this expression into Section 4.6:

$$\begin{matrix}{D}_{\mathbf{u}}f(a,b) & =\lim_{h\to 0}\frac{f(a+h\;\cos  \;theta,b+h\;\sin  \;theta)-f(a,b)}{h}\\ & =\lim_{h\to 0}\frac{({x}^{2}-xy+3{y}^{2}+\frac{2xh}{5}+\frac{9{h}^{2}}{5}+\frac{21yh}{5})-({x}^{2}-xy+3{y}^{2})}{h}\\ & =\lim_{h\to 0}\frac{\frac{2xh}{5}+\frac{9{h}^{2}}{5}+\frac{21yh}{5}}{h}\\ & =\lim_{h\to 0}\frac{2x}{5}+\frac{9h}{5}+\frac{21y}{5}\\ & =\frac{2x+21y}{5}.\end{matrix}$$

To calculate ${D}_{\mathbf{u}}f(-1,2),$ we substitute $x=-1$ and $y=2$ into this answer:

$$\begin{matrix}{D}_{\mathbf{u}}f(-1,2) & =\frac{2(-1)+21(2)}{5}\\ & =\frac{-2+42}{5}\\ & =8.\end{matrix}$$

(See the following figure.)

![Finding the directional derivative in a given direction $\mathbf{u}$ at a given point on a surface. The plane is tangent to the surface at the given point $(-1,2,15).$](images/CNX_Calc_Figure_14_06_006.jpg)

Another approach to calculating a directional derivative involves partial derivatives, as outlined in the following theorem.

> **Directional Derivative of a Function of Two Variables.** Let $z=f(x,y)$ be a function of two variables $x\;\text{and}\;y,$ and assume that ${f}_{x}$ and ${f}_{y}$ exist and $f(x, y)$ is differentiable everywhere. Then the directional derivative of $f$ in the direction of $\text{u}=\cos  \;theta\text{i}+\sin  \;theta\text{j}$ is given by
> $${D}_{\mathbf{u}}f(x,y)={f}_{x}(x,y)\cos  \;theta+{f}_{y}(x,y)\sin  \;theta.$$

#### Proof

Section 4.6 states that the directional derivative of *f* in the direction of $\mathbf{u}=\cos  \;theta\mathbf{i}+\sin  \;theta\mathbf{j}$ is given by

$${D}_{\mathbf{u}}f(a,b)=\lim_{t\to 0}\frac{f(a+t\;\cos  \;theta,b+t\;\sin  \;theta)-f(a,b)}{t}.$$

Let $x=a+t\;\cos  \;theta$ and $y=b+t\;\sin  \;theta,$ and define $g(t)=f(x,y).$ Since ${f}_{x}$ and ${f}_{y}$ both exist, and therefore $f$ is differentiable, we can use the chain rule for functions of two variables to calculate ${g}^{\prime }(t)\text{:}$

$$\begin{matrix}{g}^{\prime }(t) & =\frac{\partial \text{f}}{\partial \text{x}}\;\frac{dx}{dt}+\frac{\partial \text{f}}{\partial \text{y}}\;\frac{dy}{dt}\\ & ={f}_{x}(x,y)\cos  \;theta+{f}_{y}(x,y)\sin  \;theta.\end{matrix}$$

If $t=0,$ then $x={x}_{0}(=a)$ and $y={y}_{0}(=b),$ so

$${g}^{\prime }(0)={f}_{x}({x}_{0},{y}_{0})\cos  \;theta+{f}_{y}({x}_{0},{y}_{0})\sin  \;theta.$$

By the definition of ${g}^{\prime }(t),$ it is also true that

$$\begin{matrix}{g}^{\prime }(0) & =\lim_{t\to 0}\frac{g(t)-g(0)}{t}\\ & =\lim_{t\to 0}\frac{f({x}_{0}+t\;\cos  \;theta,{y}_{0}+t\;\sin  \;theta)-f({x}_{0},{y}_{0})}{t}.\end{matrix}$$

Therefore, ${D}_{\mathbf{u}}f({x}_{0},{y}_{0})={f}_{x}(x,y)\cos  \;theta+{f}_{y}(x,y)\sin  \;theta.$

□

**Example 4.32.** *Finding a Directional Derivative: Alternative Method.* Let $theta=\arccos  (3\text{/}5).$ Find the directional derivative ${D}_{\mathbf{u}}f(x,y)$ of $f(x,y)={x}^{2}-xy+3{y}^{2}$ in the direction of $\mathbf{u}=(\cos  \;theta)\mathbf{i}+(\sin  \;theta)\mathbf{j}.$ What is ${D}_{\mathbf{u}}f(-1,2)?$

**Solution.** First, we must calculate the partial derivatives of $f\text{:}$

$$\begin{matrix}{f}_{x}=2x-y\\{f}_{y}=-x+6y,\end{matrix}$$

Then we use Section 4.6 with $theta=\arccos  (3\text{/}5)\text{:}$

$$\begin{matrix}{D}_{\mathbf{u}}f(x,y) & ={f}_{x}(x,y)\cos  \;theta+{f}_{y}(x,y)\sin  \;theta\\ & =(2x-y)\frac{3}{5}+(-x+6y)\frac{4}{5}\\ & =\frac{6x}{5}-\frac{3y}{5}-\frac{4x}{5}+\frac{24y}{5}\\ & =\frac{2x+21y}{5}.\end{matrix}$$

To calculate ${D}_{\mathbf{u}}f(-1,2),$ let $x=-1$ and $y=2\text{:}$

$${D}_{\mathbf{u}}f(-1,2)=\frac{2(-1)+21(2)}{5}=\frac{-2+42}{5}=8.$$

This is the same answer obtained in Example 4.31.

**Checkpoint 4.28.** Find the directional derivative ${D}_{\mathbf{u}}f(x,y)$ of $f(x,y)=3{x}^{2}y-4x{y}^{3}+3{y}^{2}-4x$ in the direction of $\mathbf{u}=(\cos  \;\frac{pi}{3})\mathbf{i}+(\sin  \;\frac{pi}{3})\mathbf{j}$ using Section 4.6. What is ${D}_{\mathbf{u}}f(3,4)?$

**Solution.** $\begin{matrix}\\\\{D}_{\mathbf{u}}f(x,y)=\frac{(6xy-4{y}^{3}-4)(1)}{2}+\frac{(3{x}^{2}-12x{y}^{2}+6y)\sqrt{3}}{2}\\{D}_{\mathbf{u}}f(3,4)=\frac{72-256-4}{2}+\frac{(27-576+24)\sqrt{3}}{2}=-94-\frac{525\sqrt{3}}{2}\end{matrix}$

**Hint.** Calculate the partial derivatives and determine the value of $theta.$

### Gradient

The right-hand side of Section 4.6 is equal to ${f}_{x}(x,y)\cos  \;theta+{f}_{y}(x,y)\sin  \;theta,$ which can be written as the dot product of two vectors. Define the first vector as $\nabla f(x,y)={f}_{x}(x,y)\text{i}+{f}_{y}(x,y)\text{j}$ and the second vector as $\mathbf{u}=(\cos  \;theta)\mathbf{i}+(\sin  \;theta)\mathbf{j}.$ Then the right-hand side of the equation can be written as the dot product of these two vectors:

$${D}_{\mathbf{u}}f(x,y)=\nabla f(x,y)\cdot  \mathbf{u}.$$

The first vector in Section 4.6 has a special name: the gradient of the function $f.$ The symbol $\nabla$ is called *nabla* and the vector $\nabla f$ is read $\text{“del}\;f\text{.”}$

> **Definition.** Let $z=f(x,y)$ be a function of $x\;\text{and}\;y$ such that ${f}_{x}$ and ${f}_{y}$ exist. The vector $\nabla f(x,y)$ is called the *gradient* of $f$ and is defined as
> $$\nabla f(x,y)={f}_{x}(x,y)\mathbf{i}+{f}_{y}(x,y)\mathbf{j}.$$
> The vector $\nabla f(x,y)$ is also written as $\text{“grad}\;f\text{.”}$

If the vector that is given for the direction of the derivative is not a unit vector, then it is only necessary to divide by the norm of the vector. For example, if we wished to find the directional derivative of the function in Example 4.32 in the direction of the vector $\langle -5,12\rangle ,$ we would first divide by its magnitude to get $\mathbf{u}.$ This gives us $\mathbf{u}=\langle -(5\text{/}13),12\text{/}13\rangle .$ Then

$$\begin{matrix}{D}_{\mathbf{u}}f(x,y) & =\nabla f(x,y)\cdot  \mathbf{u}\\ & =-\frac{5}{13}(2x-\frac{77}{12}y)+\frac{12}{13}(-x+6y)\\ & =-\frac{22}{13}x+\frac{17}{13}y.\end{matrix}$$

**Example 4.33.** *Finding Gradients.* Find the gradient $\nabla f(x,y)$ of each of the following functions:

1. $f(x,y)={x}^{2}-xy+3{y}^{2}$
2. $f(x,y)=\sin  \;3x\;\cos  \;3y$

**Solution.** For both parts a. and b., we first calculate the partial derivatives ${f}_{x}$ and ${f}_{y},$ then use Section 4.6.

1. $\begin{matrix}{f}_{x}(x,y) & = & 2x-y\;\text{and}\;{f}_{y}(x,y)=-x+6y,\;\text{so}\\\nabla f(x,y) & = & {f}_{x}(x,y)\mathbf{i}+{f}_{y}(x,y)\mathbf{j}\\ & = & (2x-y)\mathbf{i}+(-x+6y)\mathbf{j.}\end{matrix}$
2. $\begin{matrix}{f}_{x}(x,y) & = & 3\;\cos  \;3x\;\cos  \;3y\;\text{and}\;{f}_{y}(x,y)=-3\;\sin  \;3x\;\sin  \;3y,\;\text{so}\\\nabla f(x,y) & = & {f}_{x}(x,y)\mathbf{i}+{f}_{y}(x,y)\mathbf{j}\\ & = & (3\;\cos  \;3x\;\cos  \;3y)\mathbf{i}-(3\;\sin  \;3x\;\sin  \;3y)\mathbf{j}.\end{matrix}$

**Checkpoint 4.29.** Find the gradient $\nabla f(x,y)$ of $f(x,y)=({x}^{2}-3{y}^{2})\text{/}(2x+y).$

**Solution.** $\nabla f(x,y)=\frac{2{x}^{2}+2xy+6{y}^{2}}{{(2x+y)}^{2}}\mathbf{i}-\frac{{x}^{2}+12xy+3{y}^{2}}{{(2x+y)}^{2}}\mathbf{j}$

**Hint.** Calculate the partial derivatives, then use Section 4.6.

The gradient has some important properties. We have already seen one formula that uses the gradient: the formula for the directional derivative. Recall from The Dot Product that if the angle between two vectors $\mathbf{a}$ and $\mathbf{b}$ is $phi,$ then $\mathbf{a}\cdot  \text{b}=\| \mathbf{a}\| \| \text{b}\| \cos  \;phi.$ Therefore, if the angle between $\nabla f({x}_{0},{y}_{0})$ and $\mathbf{u}=(\cos  \;theta)\mathbf{i}+(\sin  \;theta)\mathbf{j}$ is $phi,$ we have

$${D}_{\mathbf{u}}f({x}_{0},{y}_{0})=\nabla f({x}_{0},{y}_{0})\cdot  \mathbf{u}=\| \nabla f({x}_{0},{y}_{0})\| \| \mathbf{u}\| \cos  \;phi=\| \nabla f({x}_{0},{y}_{0})\| \cos  \;phi.$$

The $\| \mathbf{u}\|$ disappears because $\mathbf{u}$ is a unit vector. Therefore, the directional derivative is equal to the magnitude of the gradient evaluated at $({x}_{0},{y}_{0})$ multiplied by $\cos  \;phi.$ Recall that $\cos  \;phi$ ranges from $-1$ to $1.$ If $phi=0,$ then $\cos  \;phi=1$ and $\nabla f({x}_{0},{y}_{0})$ and $\mathbf{u}$ both point in the same direction. If $phi=pi,$ then $\cos  \;phi=-1$ and $\nabla f({x}_{0},{y}_{0})$ and $\mathbf{u}$ point in opposite directions. In the first case, the value of ${D}_{\text{u}}f({x}_{0},{y}_{0})$ is maximized; in the second case, the value of ${D}_{\text{u}}f({x}_{0},{y}_{0})$ is minimized. If $\nabla f({x}_{0},{y}_{0})=0,$ then ${D}_{\mathbf{u}}f({x}_{0},{y}_{0})=\nabla f({x}_{0},{y}_{0})\cdot  \mathbf{u}=0$ for any vector $\mathbf{u}.$ These three cases are outlined in the following theorem.

> **Properties of the Gradient.** Suppose the function $z=f(x,y)$ is differentiable at $({x}_{0},{y}_{0})$ (Figure 4.40).
> 1. If $\nabla f({x}_{0},{y}_{0})=\mathbf{0},$ then ${D}_{\mathbf{u}}f({x}_{0},{y}_{0})=0$ for any unit vector $\mathbf{u}.$
> 2. If $\nabla f({x}_{0},{y}_{0})\ne \mathbf{0},$ then ${D}_{\mathbf{u}}f({x}_{0},{y}_{0})$ is maximized when $\mathbf{u}$ points in the same direction as $\nabla f({x}_{0},{y}_{0}).$ The maximum value of ${D}_{\mathbf{u}}f({x}_{0},{y}_{0})$ is $\| \nabla f({x}_{0},{y}_{0})\| \text{.}$
> 3. If $\nabla f({x}_{0},{y}_{0})\ne \mathbf{0},$ then ${D}_{\mathbf{u}}f({x}_{0},{y}_{0})$ is minimized when $\mathbf{u}$ points in the opposite direction from $\nabla f({x}_{0},{y}_{0}).$ The minimum value of ${D}_{\mathbf{u}}f({x}_{0},{y}_{0})$ is $-\| \nabla f({x}_{0},{y}_{0})\| \text{.}$

![The gradient indicates the maximum and minimum values of the directional derivative at a point.](images/CNX_Calc_Figure_14_06_007.jpg)

**Example 4.34.** *Finding a Maximum Directional Derivative.* Find the direction for which the directional derivative of $f(x,y)=3{x}^{2}-4xy+2{y}^{2}$ at $(-2,3)$ is a maximum. What is the maximum value?

**Solution.** The maximum value of the directional derivative occurs when $\nabla f$ and the unit vector point in the same direction. Therefore, we start by calculating $\nabla f(x,y)\text{:}$

$$\begin{matrix}{f}_{x}(x,y) & = & 6x-4y\;\text{and}\;{f}_{y}(x,y)=-4x+4y,\;\text{so}\\\nabla f(x,y) & = & {f}_{x}(x,y)\mathbf{i}+{f}_{y}(x,y)\mathbf{j}=(6x-4y)\mathbf{i}+(-4x+4y)\mathbf{j}.\end{matrix}$$

Next, we evaluate the gradient at $(-2,3)\text{:}$

$$\nabla f(-2,3)=(6(-2)-4(3))\mathbf{i}+(-4(-2)+4(3))\mathbf{j}=-24\mathbf{i}+20\mathbf{j}.$$

We need to find a unit vector that points in the same direction as $\nabla f(-2,3),$ so the next step is to divide $\nabla f(-2,3)$ by its magnitude, which is $\sqrt{{(-24)}^{2}+{(20)}^{2}}=\sqrt{976}=4\sqrt{61}.$ Therefore,

$$\frac{\nabla f(-2,3)}{\| \nabla f(-2,3)\| }=\frac{-24}{4\sqrt{61}}\mathbf{i}+\frac{20}{4\sqrt{61}}\mathbf{j}=\frac{-6\sqrt{61}}{61}\mathbf{i}+\frac{5\sqrt{61}}{61}\mathbf{j}.$$

This is the unit vector that points in the same direction as $\nabla f(-2,3).$ To find the angle corresponding to this unit vector, we solve the equations

$$\cos  \;theta=\frac{-6\sqrt{61}}{61}\;\text{and}\;\sin  \;theta=\frac{5\sqrt{61}}{61}$$

for $theta.$ Since cosine is negative and sine is positive, the angle must be in the second quadrant. Therefore, $theta=pi-\arcsin  ((5\sqrt{61})\text{/}61)\approx 2.45\;\text{rad.}$

The maximum value of the directional derivative at $(-2,3)$ is $\| \nabla f(-2,3)\| =4\sqrt{61}$ (see the following figure).

![The maximum value of the directional derivative at $(-2,3)$ is in the direction of the gradient.](images/CNX_Calc_Figure_14_06_008.jpg)

**Checkpoint 4.30.** Find the direction for which the directional derivative of $g(x,y)=4x-xy+2{y}^{2}$ at $(-2,3)$ is a maximum. What is the maximum value?

**Solution.** The gradient of $g$ at $(-2,3)$ is $\nabla g(-2,3)=\mathbf{i}+14\mathbf{j}.$ The unit vector that points in the same direction as $\nabla g(-2,3)$ is $\frac{\nabla g(-2,3)}{\| \nabla g(-2,3)\| }=\frac{1}{\sqrt{197}}\mathbf{i}+\frac{14}{\sqrt{197}}\mathbf{j}=\frac{\sqrt{197}}{197}\mathbf{i}+\frac{14\sqrt{197}}{197}\mathbf{j},$ which gives an angle of $theta=\arcsin  ((14\sqrt{197})\text{/}197)\approx 1.499\;\text{rad}.$ The maximum value of the directional derivative is $\| \nabla g(-2,3)\| =\sqrt{197}.$

**Hint.** Evaluate the gradient of $g$ at point $(-2,3).$

Figure 4.42 shows a portion of the graph of the function $f(x,y)=3+\sin  \;x\;\sin  \;y.$ Given a point $(a,b)$ in the domain of $f,$ the maximum value of the gradient at that point is given by $\| \nabla f(a,b)\| .$ This would equal the rate of greatest ascent if the surface represented a topographical map. If we went in the opposite direction, it would be the rate of greatest descent.

![A typical surface in ${ℝ}^{3}.$ Given a point on the surface, the directional derivative can be calculated using the gradient.](images/CNX_Calc_Figure_14_06_002.jpg)

When using a topographical map, the steepest slope is always in the direction where the contour lines are closest together (see Figure 4.43). This is analogous to the contour map of a function, assuming the level curves are obtained for equally spaced values throughout the range of that function.

![Contour map for the function $f(x,y)={x}^{2}-{y}^{2}$ using level values between $-5$ and $5.$](images/CNX_Calc_Figure_14_06_003.jpg)

### Gradients and Level Curves

Recall that if a curve is defined parametrically by the function pair $(x(t),y(t)),$ then the vector ${x}^{\prime }(t)\mathbf{i}+{y}^{\prime }(t)\mathbf{j}$ is tangent to the curve for every value of $t$ in the domain. Now let’s assume $z=f(x,y)$ is a differentiable function of $x\;\text{and}\;y,$ and $({x}_{0},{y}_{0})$ is in its domain. Let’s suppose further that ${x}_{0}=x({t}_{0})$ and ${y}_{0}=y({t}_{0})$ for some value of $t,$ and consider the level curve $f(x,y)=k.$ Define $g(t)=f(x(t),y(t))$ and calculate ${g}^{\prime }(t)$ on the level curve. By the chain Rule,

$${g}^{\prime }(t)={f}_{x}(x(t),y(t)){x}^{\prime }(t)+{f}_{y}(x(t),y(t)){y}^{\prime }(t).$$

But ${g}^{\prime }(t)=0$ because $g(t)=k$ for all $t.$ Therefore, on the one hand,

$${f}_{x}(x(t),y(t)){x}^{\prime }(t)+{f}_{y}(x(t),y(t)){y}^{\prime }(t)=0;$$

on the other hand,

$${f}_{x}(x(t),y(t)){x}^{\prime }(t)+{f}_{y}(x(t),y(t)){y}^{\prime }(t)=\nabla f(x,y)\cdot  \langle {x}^{\prime }(t),{y}^{\prime }(t)\rangle \text{.}$$

Therefore,

$$\nabla f(x,y)\cdot  \langle {x}^{\prime }(t),{y}^{\prime }(t)\rangle =0.$$

Thus, the dot product of these vectors is equal to zero, which implies they are orthogonal. However, the second vector is tangent to the level curve, which implies the gradient must be normal to the level curve, which gives rise to the following theorem.

> **Gradient Is Normal to the Level Curve.** Suppose the function $z=f(x,y)$ has continuous first-order partial derivatives in an open disk centered at a point $({x}_{0},{y}_{0}).$ If $\nabla f({x}_{0},{y}_{0})\ne \mathbf{0},$ then $\nabla f({x}_{0},{y}_{0})$ is normal to the level curve of $f$ at $({x}_{0},{y}_{0}).$

We can use this theorem to find tangent and normal vectors to level curves of a function.

**Example 4.35.** *Finding Tangents to Level Curves.* For the function $f(x,y)=2{x}^{2}-3xy+8{y}^{2}+2x-4y+4,$ find a tangent vector to the level curve at point $(-2,1).$ Graph the level curve corresponding to $f(x,y)=18$ and draw in $\nabla f(-2,1)$ and a tangent vector.

**Solution.** First, we must calculate $\nabla f(x,y)\text{:}$

$${f}_{x}(x,y)=4x-3y+2\;\text{and}\;{f}_{y}=-3x+16y-4\;\text{so}\;\nabla f(x,y)=(4x-3y+2)\mathbf{i}+(-3x+16y-4)\mathbf{j}.$$

Next, we evaluate $\nabla f(x,y)$ at $(-2,1)\text{:}$

$$\nabla f(-2,1)=(4(-2)-3(1)+2)\mathbf{i}+(-3(-2)+16(1)-4)\mathbf{j}=-9\mathbf{i}+18\mathbf{j}.$$

This vector is orthogonal to the curve at point $(-2,1).$ We can obtain a tangent vector by reversing the components and multiplying either one by $-1.$ Thus, for example, $-18\mathbf{i}-9\mathbf{j}$ is a tangent vector (see the following graph).

![A rotated ellipse with equation f(x, y) = 18. At the point (–2, 1) on the ellipse, there are drawn two arrows, one tangent vector and one normal vector. The normal vector is marked ∇f(–2, 1) and is perpendicular to the tangent vector. Note that the tangent vector is drawn much shorter than it actually is to fit in the figure. The direction is correct, however.](images/CNX_Calc_Figure_14_06_004.jpg)

**Checkpoint 4.31.** For the function $f(x,y)={x}^{2}-2xy+5{y}^{2}+3x-2y+4,$ find the tangent to the level curve at point $(1,1).$ Draw the graph of the level curve corresponding to $f(x,y)=9$ and draw $\nabla f(1,1)$ and a tangent vector.

**Solution.** $\nabla f(x,y)=(2x-2y+3)\mathbf{i}+(-2x+10y-2)\mathbf{j}$ 
$\nabla f(1,1)=3\mathbf{i}+6\mathbf{j}$ 
Tangent vector: $6\mathbf{i}-3\mathbf{j}$ or $-6\mathbf{i}+3\mathbf{j}$

![A rotated ellipse with equation f(x, y) = 8. At the point (1, 1) on the ellipse, there are drawn two arrows, one tangent vector and one normal vector. The normal vector is marked ∇f(1, 1) and is perpendicular to the tangent vector.](images/CNX_Calc_Figure_14_06_005.jpg)

**Hint.** Calculate the gradient at point $(1,1).$

### Three-Dimensional Gradients and Directional Derivatives

The definition of a gradient can be extended to functions of more than two variables.

> **Definition.** Let $w=f(x,y,z)$ be a function of three variables such that ${f}_{x},{f}_{y},\text{and}\;{f}_{z}$ exist. The vector $\nabla f(x,y,z)$ is called the gradient of $f$ and is defined as
> $$\nabla f(x,y,z)={f}_{x}(x,y,z)\mathbf{i}+{f}_{y}(x,y,z)\mathbf{j}+{f}_{z}(x,y,z)\mathbf{k}.$$
> $\nabla f(x,y,z)$ can also be written as $\operatorname{grad}  \;f(x,y,z).$

Calculating the gradient of a function in three variables is very similar to calculating the gradient of a function in two variables. First, we calculate the partial derivatives ${f}_{x},{f}_{y},$ and ${f}_{z},$ and then we use Section 4.6.

**Example 4.36.** *Finding Gradients in Three Dimensions.* Find the gradient $\nabla f(x,y,z)$ of each of the following functions:

1. $f(x,y,z)=5{x}^{2}-2xy+{y}^{2}-4yz+{z}^{2}+3xz$
2. $f(x,y,z)={e}^{-2z}\sin  \;2x\;\cos  \;2y$

**Solution.** For both parts a. and b., we first calculate the partial derivatives ${f}_{x},{f}_{y},$ and ${f}_{z},$ then use Section 4.6.

1. $\begin{matrix}{f}_{x}(x,y,z) & = & 10x-2y+3z,\;{f}_{y}(x,y,z)=-2x+2y-4z\;\text{and}\;{f}_{z}(x,y,z)=3x-4y+2z,\;\text{so}\\\nabla f(x,y,z) & = & {f}_{x}(x,y,z)\mathbf{i}+{f}_{y}(x,y,z)\mathbf{j}+{f}_{z}(x,y,z)\mathbf{k}\\ & = & (10x-2y+3z)\mathbf{i}+(-2x+2y-4z)\mathbf{j}+(3x-4y+2z)\mathbf{k}.\end{matrix}$
2. $\begin{matrix}{f}_{x}(x,y,z) & = & 2{e}^{-2z}\cos  \;2x\;\cos  \;2y,\;{f}_{y}(x,y,z)=-2{e}^{-2z}\sin  \;2x\;\sin  \;2y\;\text{and}\\{f}_{z}(x,y,z) & = & -2{e}^{-2z}\sin  \;2x\;\cos  \;2y,\;\text{so}\\\nabla f(x,y,z) & = & {f}_{x}(x,y,z)\mathbf{i}+{f}_{y}(x,y,z)\mathbf{j}+{f}_{z}(x,y,z)\mathbf{k}\\ & = & (2{e}^{-2z}\cos  \;2x\;\cos  \;2y)\mathbf{i}+(-2{e}^{-2z}\sin  2x \sin  2y)\mathbf{j}+(-2{\mathrm{e}}^{-2\mathrm{z}}\sin  2\mathrm{x} \cos  2\mathrm{y})\mathbf{k}\\ & = & 2{e}^{-2z}(\cos  \;2x\;\cos  \;2y\;\text{i}-\sin  \;2x\;\sin  \;2y\;\text{j}-\sin  \;2x\;\cos  \;2y\;\text{k}).\end{matrix}$

**Checkpoint 4.32.** Find the gradient $\nabla f(x,y,z)$ of $f(x,y,z)=\frac{{x}^{2}-3{y}^{2}+{z}^{2}}{2x+y-4z}.$

**Solution.** $\begin{matrix}\nabla f(x,y,z) & =\frac{2{x}^{2}+2xy+6{y}^{2}-8xz-2{z}^{2}}{{(2x+y-4z)}^{2}}\mathbf{i}-\frac{{x}^{2}+12xy+3{y}^{2}-24yz+{z}^{2}}{{(2x+y-4z)}^{2}}\mathbf{j}\\ & +\frac{4{x}^{2}-12{y}^{2}-4{z}^{2}+4xz+2yz}{{(2x+y-4z)}^{2}}\mathbf{k}.\end{matrix}$

The directional derivative can also be generalized to functions of three variables. To determine a direction in three dimensions, a vector with three components is needed. This vector is a unit vector, and the components of the unit vector are called *directional cosines*. Given a three-dimensional unit vector $\mathbf{u}$ in standard form (i.e., the initial point is at the origin), this vector forms three different angles with the positive $x-,y-,$ and *z-*axes. Let’s call these angles $alpha,beta,$ and $gamma.$ Then the directional cosines are given by $\cos  \;alpha,\cos  \;beta,$ and $\cos  \;gamma.$ These are the components of the unit vector $\mathbf{u};$ since $\mathbf{u}$ is a unit vector, it is true that ${\cos  }^{2}alpha+{\cos  }^{2}beta+{\cos  }^{2}gamma=1.$

> **Definition.** Suppose $w=f(x,y,z)$ is a function of three variables with a domain of $D.$ Let $({x}_{0},{y}_{0},{z}_{0})\in D$ and let $\text{u}=\cos  \;alpha\mathbf{i}+\cos  \;beta\mathbf{j}+\cos  \;gamma\mathbf{k}$ be a unit vector. Then, the directional derivative of $f$ in the direction of $u$ is given by
> $${D}_{\mathbf{u}}f({x}_{0},{y}_{0},{z}_{0})=\lim_{t\to 0}\frac{f({x}_{0}+t\;\cos  \;alpha,{y}_{0}+t\;\cos  \;beta,{z}_{0}+t\;\cos  \;gamma)-f({x}_{0},{y}_{0},{z}_{0})}{t},$$
> provided the limit exists.

We can calculate the directional derivative of a function of three variables by using the gradient, leading to a formula that is analogous to Section 4.6.

> **Directional Derivative of a Function of Three Variables.** Let $f(x,y,z)$ be a differentiable function of three variables and let $\mathbf{u}=\cos  \;alpha\mathbf{i}+\cos  \;beta\mathbf{j}+\cos  \;gamma\mathbf{k}$ be a unit vector. Then, the directional derivative of $f$ in the direction of $\mathbf{u}$ is given by
> $$\begin{matrix}{D}_{\mathbf{u}}f(x,y,z) & =\nabla f(x,y,z)\cdot  \mathbf{u}\\ & ={f}_{x}(x,y,z)\cos  \;alpha+{f}_{y}(x,y,z)\cos  \;beta+{f}_{z}(x,y,z)\cos  \;gamma.\end{matrix}$$

The three angles $alpha,beta,\;\text{and}\;gamma$ determine the unit vector $\mathbf{u}.$ In practice, we can use an arbitrary (nonunit) vector, then divide by its magnitude to obtain a unit vector in the desired direction.

**Example 4.37.** *Finding a Directional Derivative in Three Dimensions.* Calculate ${D}_{\mathbf{u}}f(1,-2,3)$ in the direction of $\text{v}=-\mathbf{i}+2\mathbf{j}+2\mathbf{k}$ for the function

$$f(x,y,z)=5{x}^{2}-2xy+{y}^{2}-4yz+{z}^{2}+3xz.$$

**Solution.** First, we find the magnitude of $\mathbf{v}\text{:}$

$$\| \mathbf{v}\| =\sqrt{{(-1)}^{2}+{(2)}^{2}+{(2)}^{2}}=3.$$

Therefore, $\frac{\mathbf{v}}{\| \mathbf{v}\| }=\frac{-\mathbf{i}+2\mathbf{j}+2\mathbf{k}}{3}=-\frac{1}{3}\mathbf{i}+\frac{2}{3}\mathbf{j}+\frac{2}{3}\mathbf{k}$ is a unit vector in the direction of $\mathbf{v},$ so $\cos  \;alpha=-\frac{1}{3},\cos  \;beta=\frac{2}{3},\;\text{and}\;\cos  \;gamma=\frac{2}{3}.$ Next, we calculate the partial derivatives of $f\text{:}$

$$\begin{matrix}{f}_{x}(x,y,z) & = & 10x-2y+3z\\{f}_{y}(x,y,z) & = & -2x+2y-4z\\{f}_{z}(x,y,z) & = & -4y+2z+3x,\end{matrix}$$

then substitute them into Section 4.6:

$$\begin{matrix}{D}_{\mathbf{u}}f(x,y,z) & ={f}_{x}(x,y,z)\cos  \;alpha+{f}_{y}(x,y,z)\cos  \;beta+{f}_{z}(x,y,z)\cos  \;gamma\\ & =(10x-2y+3z)(-\frac{1}{3})+(-2x+2y-4z)(\frac{2}{3})+(-4y+2z+3x)(\frac{2}{3})\\ & =-\frac{10x}{3}+\frac{2y}{3}-\frac{3z}{3}-\frac{4x}{3}+\frac{4y}{3}-\frac{8z}{3}-\frac{8y}{3}+\frac{4z}{3}+\frac{6x}{3}\\ & =-\frac{8x}{3}-\frac{2y}{3}-\frac{7z}{3}.\end{matrix}$$

Last, to find ${D}_{\mathbf{u}}f(1,-2,3),$ we substitute $x=1,y=-2,\;\text{and}\;z=3\text{:}$

$$\begin{matrix}{D}_{\mathbf{u}}f(1,-2,3) & =-\frac{8(1)}{3}-\frac{2(-2)}{3}-\frac{7(3)}{3}\\ & =-\frac{8}{3}+\frac{4}{3}-\frac{21}{3}\\ & =-\frac{25}{3}.\end{matrix}$$

**Checkpoint 4.33.** Calculate ${D}_{\mathbf{u}}f(x,y,z)$ and ${D}_{\mathbf{u}}f(0,-2,5)$ in the direction of $\text{v}=-3\mathbf{i}+12\mathbf{j}-4\mathbf{k}$ for the function $f(x,y,z)=3{x}^{2}+xy-2{y}^{2}+4yz-{z}^{2}+2xz.$

**Solution.** $\begin{matrix}{D}_{\mathbf{u}}f(x,y,z) & = & -\frac{3}{13}(6x+y+2z)+\frac{12}{13}(x-4y+4z)-\frac{4}{13}(2x+4y-2z)\\{D}_{\mathbf{u}}f(0,-2,5) & = & \frac{384}{13}\end{matrix}$

**Hint.** First, divide $\mathbf{v}$ by its magnitude, calculate the partial derivatives of $f,$ then use Section 4.6.

### Key Concepts

- A directional derivative represents a rate of change of a function in any given direction.
- The gradient can be used in a formula to calculate the directional derivative.
- The gradient indicates the direction of greatest change of a function of more than one variable.

### Key Equations

|  |  |
|---|---|
| **directional derivative (two dimensions)** | ${D}_{\mathbf{u}}f(a,b)=\lim_{h\to 0}\frac{f(a+h\;\cos  \;theta,b+h\;\sin  \;theta)-f(a,b)}{h}$ ${D}_{\mathbf{u}}f(x,y)={f}_{x}(x,y)\cos  \;theta+{f}_{y}(x,y)\sin  \;theta$ |
| **gradient (two dimensions)** | $\nabla f(x,y)={f}_{x}(x,y)\mathbf{i}+{f}_{y}(x,y)\mathbf{j}$ |
| **gradient (three dimensions)** | $\nabla f(x,y,z)={f}_{x}(x,y,z)\mathbf{i}+{f}_{y}(x,y,z)\mathbf{j}+{f}_{z}(x,y,z)\mathbf{k}$ |
| **directional derivative (three dimensions)** | $\begin{matrix}{D}_{\mathbf{u}}f(x,y,z) & =\nabla f(x,y,z)\cdot  \mathbf{u}\\ & ={f}_{x}(x,y,z)\cos  \;alpha+{f}_{y}(x,y,z)\cos  \;beta+{f}_{x}(x,y,z)\cos  \;gamma\end{matrix}$ |

### Exercises

For the following exercises, find the directional derivative using the limit definition only.

**1.** $f(x,y)=5-2{x}^{2}-\frac{1}{2}{y}^{2}$ at point $P(3,4)$ in the direction of $\text{u}=(\cos  \;\frac{pi}{4})\mathbf{i}+(\sin  \;\frac{pi}{4})\mathbf{j}$

**2.** $f(x,y)={y}^{2}\cos  (2x)$ at point $P(\frac{pi}{3},2)$ in the direction of $\text{u}=(\cos  \;\frac{pi}{4})\mathbf{i}+(\sin  \;\frac{pi}{4})\mathbf{j}$

**Solution.** $-2\sqrt{6}-\sqrt{2}$

**3.** Find the directional derivative of $f(x,y)={y}^{2}\sin  (2x)$ at point $P(\frac{pi}{4},2)$ in the direction of $\mathbf{u}=5\mathbf{i}+12\mathbf{j}.$

For the following exercises, find the directional derivative of the function at point $P$ in the direction of $\mathbf{u}$ or $\mathbf{v}$ as appropriate.

**4.** $f(x,y)=xy,$ $P(0,-2),$ $\mathbf{v}=\frac{1}{2}\mathbf{i}+\frac{\sqrt{3}}{2}\mathbf{j}$

**Solution.** $-1$

**5.** $h(x,y)={e}^{x}\sin  \;y,P(1,\frac{pi}{2}),\mathbf{v}=-\mathbf{i}$

**6.** $h(x,y,z)=xyz,P(2,1,1),\mathbf{v}=2\mathbf{i}+\mathbf{j}-\mathbf{k}$

**Solution.** $\frac{2}{\sqrt{6}}$

**7.** $f(x,y)=xy,P(1,1),\mathbf{u}=\langle \frac{\sqrt{2}}{2},\frac{\sqrt{2}}{2}\rangle$

**8.** $f(x,y)={x}^{2}-{y}^{2},\begin{matrix}\mathbf{u}=\langle \frac{\sqrt{3}}{2},\frac{1}{2}\rangle , & P(1,0)\end{matrix}$

**Solution.** $\sqrt{3}$

**9.** $f(x,y)=3x+4y+7,\begin{matrix}\mathbf{u}=\langle \frac{3}{5},\frac{4}{5}\rangle , & P(0,\frac{pi}{2})\end{matrix}$

**10.** $\begin{matrix}f(x,y)={e}^{x}\cos  \;y, & \mathbf{u}=\langle 0,1\rangle , & P=(0,\frac{pi}{2})\end{matrix}$

**Solution.** $-1.0$

**11.** $\begin{matrix}f(x,y)={y}^{10}, & \mathbf{u}=\langle 0,-1\rangle , & P=(1,-1)\end{matrix}$

**12.** $f(x,y)=\ln  ({x}^{2}+{y}^{2}),\begin{matrix}\mathbf{u}=\langle \frac{3}{5},\frac{4}{5}\rangle , & P(1,2)\end{matrix}$

**Solution.** $\frac{22}{25}$

**13.** $f(x,y)={x}^{2}y,\begin{matrix}P(-5,5), & \mathbf{v}=3\mathbf{i}-4\mathbf{j}\end{matrix}$

**14.** $f(x,y,z)={y}^{2}+xz,\begin{matrix}P(1,2,2), & \mathbf{v}=\langle 2,-1,2\rangle \end{matrix}$

**Solution.** $\frac{2}{3}$

For the following exercises, find the directional derivative of the function in the direction of the unit vector $\mathbf{u}=\cos  \;theta\mathbf{i}+\sin  \;theta\mathbf{j}.$

**15.** $f(x,y)={x}^{2}+2{y}^{2},theta=\frac{pi}{6}$

**16.** $f(x,y)=\frac{y}{x+2y},theta=-\frac{pi}{4}$

**Solution.** $\frac{-\sqrt{2}(x+y)}{2{(x+2y)}^{2}}$

**17.** $f(x,y)=\cos  (3x+y),theta=\frac{pi}{4}$

**18.** $w(x,y)=y{e}^{x},theta=\frac{pi}{3}$

**Solution.** $\frac{{e}^{x}(y+\sqrt{3})}{2}$

**19.** $\begin{matrix}f(x,y)=x\;\arctan  (y), & theta=\frac{pi}{2}\end{matrix}$

**20.** $\begin{matrix}f(x,y)=\ln  (x+2y), & theta=\frac{pi}{3}\end{matrix}$

**Solution.** $\frac{1+2\sqrt{3}}{2(x+2y)}$

For the following exercises, find the gradient.

**21.** Find the gradient of $f(x,y)=\frac{14-{x}^{2}-{y}^{2}}{3}.$ Then, find the gradient at point $P(1,2).$

**22.** Find the gradient of $f(x,y,z)=xy+yz+xz$ at point $P(1,2,3).$

**Solution.** $\langle 5,4,3\rangle$

**23.** Find the gradient of $f(x,y,z)$ at $P$ and the directional derivative in the direction of $\mathbf{u}\text{:}$ $f(x,y,z)=\ln  ({x}^{2}+2{y}^{2}+3{z}^{2}),\begin{matrix}P(2,1,4), & \mathbf{u}=\frac{-3}{13}\mathbf{i}-\frac{4}{13}\mathbf{j}-\frac{12}{13}\mathbf{k}\end{matrix}.$

**24.** $f(x,y,z)=4{x}^{5}{y}^{2}{z}^{3},\begin{matrix}P(2,-1,1), & \mathbf{u}=\frac{1}{3}\mathbf{i}+\frac{2}{3}\mathbf{j}-\frac{2}{3}\mathbf{k}\end{matrix}$

**Solution.** $-320$

For the following exercises, find the directional derivative of the function at point $P$ in the direction of $Q.$

**25.** $f(x,y)={x}^{2}+3{y}^{2},\begin{matrix}P(1,1), & Q(4,5)\end{matrix}$

**26.** $f(x,y,z)=\frac{y}{x+z},\begin{matrix}P(2,1,-1), & Q(-1,2,0)\end{matrix}$

**Solution.** $\frac{3}{\sqrt{11}}$

For the following exercises, find the derivative of the function at $P$ in the direction of $\mathbf{u}.$

**27.** $f(x,y)=-7x+2y,\begin{matrix}P(2,-4), & \mathbf{u}=4\mathbf{i}-3\mathbf{j}\end{matrix}$

**28.** $f(x,y)=\ln  (5x+4y),\begin{matrix}P(3,9), & \mathbf{u}=6\mathbf{i}+8\mathbf{j}\end{matrix}$

**Solution.** $\frac{31}{255}$

**29.** **[T]** Use technology to sketch the level curve of $f(x,y)=4x-2y+3$ that passes through $P(1,2)$ and draw the gradient vector at $P.$

**30.** **[T]** Use technology to sketch the level curve of $f(x,y)={x}^{2}+4{y}^{2}$ that passes through $P(-2,0)$ and draw the gradient vector at $P.$

**Solution.**

![The top of half of an ellipse centered at the origin with major axis horizontal and of length 4 and minor axis 2. The point (–2, 0) is marked, and there is an arrow pointing out from it to the left marked –4i.](images/CNX_Calc_Figure_14_06_202.jpg)

For the following exercises, find the gradient vector at the indicated point.

**31.** $f(x,y)=x{y}^{2}-y{x}^{2},P(-1,1)$

**32.** $f(x,y)=x{e}^{y}-\ln  (x),P(3,0)$

**Solution.** $\frac{2}{3}\mathbf{i}+3\mathbf{j}$

**33.** $f(x,y,z)=xy-\ln  (z),P(2,-2,2)$

**34.** $f(x,y,z)=x\sqrt{{y}^{2}+{z}^{2}},P(-2,-1,-1)$

**Solution.** $\sqrt{2}\mathbf{i}+\sqrt{2}\mathbf{j}+\sqrt{2}\mathbf{k}$

For the following exercises, find the derivative of the function.

**35.** $f(x,y)={x}^{2}+xy+{y}^{2}$ at point $(-5,-4)$ in the direction the function increases most rapidly

**36.** $f(x,y)={e}^{xy}$ at point $(6,7)$ in the direction the function increases most rapidly

**Solution.** $1.6({10}^{19})$

**37.** $f(x,y)=\arctan  (\frac{y}{x})$ at point $(-9,9)$ in the direction the function increases most rapidly

**38.** $f(x,y,z)=\ln  (xy+yz+zx)$ at point $(-9,-18,-27)$ in the direction the function increases most rapidly

**Solution.** $\frac{5\sqrt{2}}{99}$

**39.** $f(x,y,z)=\frac{x}{y}+\frac{y}{z}+\frac{z}{x}$ at point $(5,-5,5)$ in the direction the function increases most rapidly

For the following exercises, find the maximum rate of change of $f$ at the given point and the direction in which it occurs.

**40.** $f(x,y)=x{e}^{-y},$ $(1,0)$

**Solution.** $\sqrt{2},\langle 1,-1\rangle$

**41.** $f(x,y)=\sqrt{{x}^{2}+2y},$ $(4,10)$

**42.** $f(x,y)=\cos  (3x+2y),(\frac{pi}{6},-\frac{pi}{8})$

**Solution.** $\sqrt{\frac{13}{2}},\langle -3,-2\rangle$

For the following exercises, find equations of

1. the tangent plane and
2. the normal line to the given surface at the given point.

**43.** The level surface $f(x,y,z)=12$ for $f(x,y,z)=4{x}^{2}-2{y}^{2}+{z}^{2}$ at point $(2,2,2).$

**44.** $f(x,y,z)=xy+yz+xz=3$ at point $(1,1,1)$

**Solution.** a. $x+y+z=3,$ b. $x-1=y-1=z-1$

**45.** $f(x,y,z)=xyz=6$ at point $(1,2,3)$

**46.** $f(x,y,z)=x{e}^{y}\cos  \;z-z=1$ at point $(1,0,0)$

**Solution.** a. $x+y-z=1,$ b. $x-1=y=-z$

For the following exercises, solve the problem.

**47.** The temperature $T$ in a metal sphere is inversely proportional to the distance from the center of the sphere (the origin: $(0,0,0)).$ The temperature at point $(1,2,2)$ is $120^\circ \text{C}.$

1. Find the rate of change of the temperature at point $(1,2,2)$ in the direction toward point $(2,1,3).$
2. Show that, at any point in the sphere, the direction of greatest increase in temperature is given by a vector that points toward the origin.

**48.** The electrical potential (voltage) in a certain region of space is given by the function $V(x,y,z)=5{x}^{2}-3xy+xyz.$

1. Find the rate of change of the voltage at point $(3,4,5)$ in the direction of the vector $\langle 1,1,-1\rangle .$
2. In which direction does the voltage change most rapidly at point $(3,4,5)?$
3. What is the maximum rate of change of the voltage at point $(3,4,5)?$

**Solution.** a. $\frac{32}{\sqrt{3}},$ b. $\langle 38,6,12\rangle ,$ c. $2\sqrt{406}$

**49.** If the electric potential at a point $(x,y)$ in the *xy*-plane is $V(x,y)={e}^{-2x}\cos  (2y),$ then the electric intensity vector at $(x,y)$ is $\mathbf{E}=-\nabla V(x,y).$

1. Find the electric intensity vector at $(\frac{pi}{4},0).$
2. Show that, at each point in the plane, the electric potential decreases most rapidly in the direction of the vector $\mathbf{E}.$

**50.** In two dimensions, the motion of an ideal fluid is governed by a velocity potential $phi.$ The velocity components of the fluid $u$ in the *x-*direction and $v$ in the *y*-direction, are given by $\langle u,v\rangle =\nabla phi.$ Find the velocity components associated with the velocity potential $phi(x,y)=\sin  \;pix\;\sin  \;2piy.$

**Solution.** $\langle u,v\rangle =\langle pi\;\cos  (pix)\sin  (2piy),2pi\;\sin  (pix)\cos  (2piy)\rangle$

### Key Terms

- **directional derivative** — the derivative of a function in the direction of a given unit vector
- **gradient** — the gradient of the function $f(x,y)$ is defined to be $\nabla f(x,y)=(\partial f\text{/}\partial x)\mathbf{i}+(\partial f\text{/}\partial y)\mathbf{j},$ which can be generalized to a function of any number of independent variables


## 4.7. Maxima/Minima Problems


**Learning Objectives.**

- Use partial derivatives to locate critical points for a function of two variables.
- Apply a second derivative test to identify a critical point as a local maximum, local minimum, or saddle point for a function of two variables.
- Examine critical points and boundary points to find absolute maximum and minimum values for a function of two variables.

One of the most useful applications for derivatives of a function of one variable is the determination of maximum and/or minimum values. This application is also important for functions of two or more variables, but as we have seen in earlier sections of this chapter, the introduction of more independent variables leads to more possible outcomes for the calculations. The main ideas of finding critical points and using derivative tests are still valid, but new wrinkles appear when assessing the results.

### Critical Points

For functions of a single variable, we defined critical points as the values of the function when the derivative equals zero or does not exist. For functions of two or more variables, the concept is essentially the same, except for the fact that we are now working with partial derivatives.

> **Definition.** Let $z=f(x,y)$ be a function of two variables that is defined on an open set containing the point $({x}_{0},{y}_{0}).$ The point $({x}_{0},{y}_{0})$ is called a *critical point of a function of two variables* $f$ if one of the two following conditions holds:
> 1. ${f}_{x}({x}_{0},{y}_{0})={f}_{y}({x}_{0},{y}_{0})=0$
> 2. Either ${f}_{x}({x}_{0},{y}_{0})\;\text{or}\;{f}_{y}({x}_{0},{y}_{0})$ does not exist.

**Example 4.38.** *Finding Critical Points.* Find the critical points of each of the following functions:

1. $f(x,y)=\sqrt{4{y}^{2}-9{x}^{2}+24y+36x+36}$
2. $g(x,y)={x}^{2}+2xy-4{y}^{2}+4x-6y+4$

**Solution.** 1. First, we calculate ${f}_{x}(x,y)\;\text{and}\;{f}_{y}(x,y)\text{:}$
  $$\begin{matrix}{f}_{x}(x,y) & = & \frac{1}{2}(-18x+36){(4{y}^{2}-9{x}^{2}+24y+36x+36)}^{-1\text{/}2}\\ & = & \frac{-9x+18}{\sqrt{4{y}^{2}-9{x}^{2}+24y+36x+36}}\\{f}_{y}(x,y) & = & \frac{1}{2}(8y+24){(4{y}^{2}-9{x}^{2}+24y+36x+36)}^{-1\text{/}2}\\ & = & \frac{4y+12}{\sqrt{4{y}^{2}-9{x}^{2}+24y+36x+36}}.\end{matrix}$$
  Next, we set each of these expressions equal to zero:
  $$\begin{matrix}\frac{-9x+18}{\sqrt{4{y}^{2}-9{x}^{2}+24y+36x+36}} & = & 0\\\frac{4y+12}{\sqrt{4{y}^{2}-9{x}^{2}+24y+36x+36}} & = & 0.\end{matrix}$$
  Then, multiply each equation by its common denominator:
  $$\begin{matrix}-9x+18 & = & 0\\4y+12 & = & 0.\end{matrix}$$
  Therefore, $x=2$ and $y=-3,$ so $(2,-3)$ is a critical point of $f.$ 
  We must also check for the possibility that the denominator of each partial derivative can equal zero, thus causing the partial derivative not to exist. Since the denominator is the same in each partial derivative, we need only do this once:
  $$4{y}^{2}-9{x}^{2}+24y+36x+36=0.$$
  This equation represents a hyperbola. We should also note that the domain of $f$ consists of points satisfying the inequality
  $$4{y}^{2}-9{x}^{2}+24y+36x+36\ge 0.$$
  Therefore, any points on the hyperbola are not only critical points, they are also on the boundary of the domain. To put the hyperbola in standard form, we use the method of completing the square:
  $$\begin{matrix}4{y}^{2}-9{x}^{2}+24y+36x+36 & = & 0\\4{y}^{2}-9{x}^{2}+24y+36x & = & -36\\4{y}^{2}+24y-9{x}^{2}+36x & = & -36\\4({y}^{2}+6y)-9({x}^{2}-4x) & = & -36\\4({y}^{2}+6y+9)-9({x}^{2}-4x+4) & = & -36+36-36\\4{(y+3)}^{2}-9{(x-2)}^{2} & = & -36.\end{matrix}$$
  Dividing both sides by $-36$ puts the equation in standard form:
  $$\begin{matrix}\frac{4{(y+3)}^{2}}{-36}-\frac{9{(x-2)}^{2}}{-36} & = & 1\\\frac{{(x-2)}^{2}}{4}-\frac{{(y+3)}^{2}}{9} & = & 1.\end{matrix}$$
  Notice that point $(2,-3)$ is the center of the hyperbola.
2. First, we calculate ${g}_{x}(x,y)\;\text{and}\;{g}_{y}(x,y)\text{:}$
  $$\begin{matrix}{g}_{x}(x,y) & = & 2x+2y+4\\{g}_{y}(x,y) & = & 2x-8y-6.\end{matrix}$$
  Next, we set each of these expressions equal to zero, which gives a system of equations in $x\;\text{and}\;y\text{:}$
  $$\begin{matrix}2x+2y+4 & = & 0\\2x-8y-6 & = & 0.\end{matrix}$$
  Subtracting the second equation from the first gives $10y+10=0,\;\text{so}\;y=-1.$ Substituting this into the first equation gives $2x+2(-1)+4=0,$ so $x=-1.$ Therefore $(-1,-1)$ is a critical point of $g$ (Figure 4.45). There are no points in ${ℝ}^{2}$ that make either partial derivative not exist.
  images/CNX_Calc_Figure_14_07_006.jpg

**Checkpoint 4.34.** Find the critical point of the function $f(x,y)={x}^{3}+2xy-2x-4y.$

**Solution.** $(2,-5)$

**Hint.** Calculate ${f}_{x}(x,y)$ and ${f}_{y}(x,y),$ then set them equal to zero.

The main purpose for determining critical points is to locate relative maxima and minima, as in single-variable calculus. When working with a function of one variable, the definition of a local extremum involves finding an interval around the critical point such that the function value is either greater than or less than all the other function values in that interval. When working with a function of two or more variables, we work with an open disk around the point.

> **Definition.** Let $z=f(x,y)$ be a function of two variables that is defined and continuous on an open set containing the point $({x}_{0},{y}_{0}).$ Then *f* has a *local maximum* at $({x}_{0},{y}_{0})$ if
> $$f({x}_{0},{y}_{0})\ge f(x,y)$$
> for all points $(x,y)$ within some disk centered at $({x}_{0},{y}_{0}).$ The number $f({x}_{0},{y}_{0})$ is called a *local maximum value*. If the preceding inequality holds for every point $(x,y)$ in the domain of $f,$ then $f$ has a *global maximum* (also called an *absolute maximum*) at $({x}_{0},{y}_{0}).$
> The function $f$ has a *local minimum* at $({x}_{0},{y}_{0})$ if
> $$f({x}_{0},{y}_{0})\le f(x,y)$$
> for all points $(x,y)$ within some disk centered at $({x}_{0},{y}_{0}).$ The number $f({x}_{0},{y}_{0})$ is called a *local minimum value*. If the preceding inequality holds for every point $(x,y)$ in the domain of $f,$ then $f$ has a *global minimum* (also called an *absolute minimum*) at $({x}_{0},{y}_{0}).$
> If $f({x}_{0},{y}_{0})$ is either a local maximum or local minimum value, then it is called a *local extremum* (see the following figure).

![The graph of $z=\sqrt{16-{x}^{2}-{y}^{2}}$ has a maximum value when $(x,y)=(0,0).$ It attains its minimum value at the boundary of its domain, which is the circle ${x}^{2}+{y}^{2}=16.$](images/CNX_Calc_Figure_14_07_001.jpg)

In Maxima and Minima, we showed that extrema of functions of one variable occur at critical points. The same is true for functions of more than one variable, as stated in the following theorem.

> **Fermat’s Theorem for Functions of Two Variables.** Let $z=f(x,y)$ be a function of two variables that is defined and continuous on an open set containing the point $({x}_{0},{y}_{0}).$ Suppose ${f}_{x}$ and ${f}_{y}$ each exists at $({x}_{0},{y}_{0}).$ If $f$ has a local extremum at $({x}_{0},{y}_{0}),$ then $({x}_{0},{y}_{0})$ is a critical point of $f.$

### Second Derivative Test

Consider the function $f(x)={x}^{3}.$ This function has a critical point at $x=0,$ since $f\prime (0)=3{(0)}^{2}=0.$ However, $f$ does not have an extreme value at $x=0.$ Therefore, the existence of a critical value at $x={x}_{0}$ does not guarantee a local extremum at $x={x}_{0}.$ The same is true for a function of two or more variables. One way this can happen is at a *saddle point*. An example of a saddle point appears in the following figure.

![Graph of the function $z={x}^{2}-{y}^{2}.$ This graph has a saddle point at the origin.](images/CNX_Calc_Figure_14_07_002.jpg)

In this graph, the origin is a saddle point. This is because the first partial derivatives of $f(x,y)={x}^{2}-{y}^{2}$ are both equal to zero at this point, but it is neither a maximum nor a minimum for the function. Furthermore the vertical trace corresponding to $y=0$ is $z={x}^{2}$ (a parabola opening upward), but the vertical trace corresponding to $x=0$ is $z=-{y}^{2}$ (a parabola opening downward). Therefore, it is both a global maximum for one trace and a global minimum for another.

> **Definition.** Given the function $z=f(x,y),$ the point $({x}_{0},{y}_{0},f({x}_{0},{y}_{0}))$ is a saddle point if both ${f}_{x}({x}_{0},{y}_{0})=0$ and ${f}_{y}({x}_{0},{y}_{0})=0,$ but $f$ does not have a local extremum at $({x}_{0},{y}_{0}).$

The second derivative test for a function of one variable provides a method for determining whether an extremum occurs at a critical point of a function. When extending this result to a function of two variables, an issue arises related to the fact that there are, in fact, four different second-order partial derivatives, although equality of mixed partials reduces this to three. The second derivative test for a function of two variables, stated in the following theorem, uses a *discriminant* $D$ that replaces ${f}^{\prime\prime }({x}_{0})$ in the second derivative test for a function of one variable.

> **Second Derivative Test.** Let $z=f(x,y)$ be a function of two variables for which the first- and second-order partial derivatives are continuous on some disk containing the point $({x}_{0},{y}_{0}).$ Suppose ${f}_{x}({x}_{0},{y}_{0})=0$ and ${f}_{y}({x}_{0},{y}_{0})=0.$ Define the quantity
> $$D={f}_{xx}({x}_{0},{y}_{0}){f}_{yy}({x}_{0},{y}_{0})-{({f}_{xy}({x}_{0},{y}_{0}))}^{2}.$$
> 1. If $D>0$ and ${f}_{xx}({x}_{0},{y}_{0})>0,$ then $f$ has a local minimum at $({x}_{0},{y}_{0}).$
> 2. If $D>0$ and ${f}_{xx}({x}_{0},{y}_{0})<0,$ then $f$ has a local maximum at $({x}_{0},{y}_{0}).$
> 3. If $D<0,$ then $f$ has a saddle point at $({x}_{0},{y}_{0}).$
> 4. If $D=0,$ then the test is inconclusive.
> See Figure 4.48.

![The second derivative test can often determine whether a function of two variables has a local minima (a), a local maxima (b), or a saddle point (c).](images/CNX_Calc_Figure_14_07_007.jpg)

To apply the second derivative test, it is necessary that we first find the critical points of the function. There are several steps involved in the entire procedure, which are outlined in a problem-solving strategy.

> **Using the Second Derivative Test for Functions of Two Variables.** Let $z=f(x,y)$ be a function of two variables for which the first- and second-order partial derivatives are continuous on some disk containing the point $({x}_{0},{y}_{0}).$ To apply the second derivative test to find local extrema, use the following steps:
> 1. Determine the critical points $({x}_{0},{y}_{0})$ of the function $f$ where ${f}_{x}({x}_{0},{y}_{0})={f}_{y}({x}_{0},{y}_{0})=0.$ Discard any points where at least one of the partial derivatives does not exist.
> 2. Calculate the discriminant $D={f}_{xx}({x}_{0},{y}_{0}){f}_{yy}({x}_{0},{y}_{0})-{({f}_{xy}({x}_{0},{y}_{0}))}^{2}$ for each critical point of $f.$
> 3. Apply Section 4.7 to determine whether each critical point is a local maximum, local minimum, or saddle point, or whether the theorem is inconclusive.

**Example 4.39.** *Using the Second Derivative Test.* Find the critical points for each of the following functions, and use the second derivative test to find the local extrema:

1. $f(x,y)=4{x}^{2}+9{y}^{2}+8x-36y+24$
2. $g(x,y)=\frac{1}{3}{x}^{3}+{y}^{2}+2xy-6x-3y+4$

**Solution.** 1. Step $1$ of the problem-solving strategy involves finding the critical points of $f.$ To do this, we first calculate ${f}_{x}(x,y)$ and ${f}_{y}(x,y),$ then set each of them equal to zero:
  $$\begin{matrix}{f}_{x}(x,y) & = & 8x+8\\{f}_{y}(x,y) & = & 18y-36.\end{matrix}$$
  Setting them equal to zero yields the system of equations
  $$\begin{matrix}8x+8 & = & 0\\18y-36 & = & 0.\end{matrix}$$
  The solution to this system is $x=-1$ and $y=2.$ Therefore $(-1,2)$ is a critical point of $f.$ 
  Step 2 of the problem-solving strategy involves calculating $D.$ To do this, we first calculate the second partial derivatives of $f\text{:}$
  $$\begin{matrix}{f}_{xx}(x,y) & = & 8\\{f}_{xy}(x,y) & = & 0\\{f}_{yy}(x,y) & = & 18.\end{matrix}$$
  Therefore, $D={f}_{xx}(-1,2){f}_{yy}(-1,2)-{({f}_{xy}(-1,2))}^{2}=(8)(18)-{(0)}^{2}=144.$ 
  Step 3 states to check the Second Derivative Test for Functions of Two Variables.. Since $D>0$ and ${f}_{xx}(-1,2)>0,$ this corresponds to case 1. Therefore, $f$ has a local minimum at $(-1,2)$ as shown in the following figure.
  images/CNX_Calc_Figure_14_07_008.jpg
2. For step 1, we first calculate ${g}_{x}(x,y)$ and ${g}_{y}(x,y),$ then set each of them equal to zero:
  $$\begin{matrix}{g}_{x}(x,y) & = & {x}^{2}+2y-6\\{g}_{y}(x,y) & = & 2y+2x-3.\end{matrix}$$
  Setting them equal to zero yields the system of equations
  $$\begin{matrix}{x}^{2}+2y-6 & = & 0\\2y+2x-3 & = & 0.\end{matrix}$$
  To solve this system, first solve the second equation for *y.* This gives $y=\frac{3-2x}{2}.$ Substituting this into the first equation gives
  $$\begin{matrix}{x}^{2}+3-2x-6 & = & 0\\{x}^{2}-2x-3 & = & 0\\(x-3)(x+1) & = & 0.\end{matrix}$$
  Therefore, $x=-1$ or $x=3.$ Substituting these values into the equation $y=\frac{3-2x}{2}$ yields the critical points $(-1,\frac{5}{2})$ and $(3,-\frac{3}{2}).$
  Step 2 involves calculating the second partial derivatives of $g\text{:}$
  $$\begin{matrix}{g}_{xx}(x,y) & = & 2x\\{g}_{xy}(x,y) & = & 2\\{g}_{yy}(x,y) & = & 2.\end{matrix}$$
  Then, we find a general formula for $D\text{:}$
  $$\begin{matrix}D & ={g}_{xx}({x}_{0},{y}_{0}){g}_{yy}({x}_{0},{y}_{0})-{({g}_{xy}({x}_{0},{y}_{0}))}^{2}\\ & =(2{x}_{0})(2)-{2}^{2}\\ & =4{x}_{0}-4.\end{matrix}$$
  Next, we substitute each critical point into this formula:
  $$\begin{matrix}D(-1,\frac{5}{2}) & = & (2(-1))(2)-{(2)}^{2}=-4-4=-8\\D(3,-\frac{3}{2}) & = & (2(3))(2)-{(2)}^{2}=12-4=8.\end{matrix}$$
  In step 3, we note that, applying the Second Derivative Test for Functions of Two Variables. to point $(-1,\frac{5}{2})$ leads to case $3,$ which means that $(-1,\frac{5}{2})$ is a saddle point. Applying the theorem to point $(3,-\frac{3}{2})$ leads to case 1, which means that $(3,-\frac{3}{2})$ corresponds to a local minimum as shown in the following figure.
  images/CNX_Calc_Figure_14_07_009.jpg

**Checkpoint 4.35.** Use the second derivative to find the local extrema of the function

$$f(x,y)={x}^{3}+2xy-6x-4{y}^{2}.$$

**Solution.** $(\frac{4}{3},\frac{1}{3})$ is a saddle point, $(-\frac{3}{2},-\frac{3}{8})$ is a local maximum.

**Hint.** Follow the problem-solving strategy for applying the second derivative test.

### Absolute Maxima and Minima

When finding global extrema of functions of one variable on a closed interval, we start by checking the critical values over that interval and then evaluate the function at the endpoints of the interval. When working with a function of two variables, the closed interval is replaced by a closed, bounded set. A set is *bounded* if all the points in that set can be contained within a ball (or disk) of finite radius. First, we need to find the critical points inside the set and calculate the corresponding critical values. Then, it is necessary to find the maximum and minimum value of the function on the boundary of the set. When we have all these values, the largest function value corresponds to the global maximum and the smallest function value corresponds to the absolute minimum. First, however, we need to be assured that such values exist. The following theorem does this.

> **Extreme Value Theorem.** A continuous function $f(x,y)$ on a closed and bounded set $D$ in the plane attains an absolute maximum value at some point of $D$ and an absolute minimum value at some point of $D.$

Now that we know any continuous function $f$ defined on a closed, bounded set attains its extreme values, we need to know how to find them.

> **Finding Extreme Values of a Function of Two Variables.** Assume $z=f(x,y)$ is a differentiable function of two variables defined on a closed, bounded set $D.$ Then $f$ will attain the absolute maximum value and the absolute minimum value, which are, respectively, the largest and smallest values found among the following:
> 1. The values of $f$ at the critical points of $f$ in $D.$
> 2. The values of $f$ on the boundary of $D.$

The proof of this theorem is a direct consequence of the extreme value theorem and Fermat’s theorem. In particular, if either extremum is not located on the boundary of $D,$ then it is located at an interior point of $D.$ But an interior point $({x}_{0},{y}_{0})$ of $D$ that’s an absolute extremum is also a local extremum; hence, $({x}_{0},{y}_{0})$ is a critical point of $f$ by Fermat’s theorem. Therefore the only possible values for the global extrema of $f$ on $D$ are the extreme values of $f$ on the interior or boundary of $D.$

> **Finding Absolute Maximum and Minimum Values.** Let $z=f(x,y)$ be a continuous function of two variables defined on a closed, bounded set $D,$ and assume $f$ is differentiable on $D.$ To find the absolute maximum and minimum values of $f$ on $D,$ do the following:
> 1. Determine the critical points of $f$ in $D.$
> 2. Calculate $f$ at each of these critical points.
> 3. Determine the maximum and minimum values of $f$ on the boundary of its domain.
> 4. The maximum and minimum values of $f$ will occur at one of the values obtained in steps $2\;\text{and}\;3.$

Finding the maximum and minimum values of $f$ on the boundary of $D$ can be challenging. If the boundary is a rectangle or set of straight lines, then it is possible to parameterize the line segments and determine the maxima on each of these segments, as seen in Example 4.40. The same approach can be used for other shapes such as circles and ellipses.

If the boundary of the set $D$ is a more complicated curve defined by a function $g(x,y)=c$ for some constant $c,$ and the first-order partial derivatives of $g$ exist, then the method of Lagrange multipliers can prove useful for determining the extrema of $f$ on the boundary. The method of Lagrange multipliers is introduced in Lagrange Multipliers.

**Example 4.40.** *Finding Absolute Extrema.* Use the problem-solving strategy for finding absolute extrema of a function to determine the absolute extrema of each of the following functions:

1. $f(x,y)={x}^{2}-2xy+4{y}^{2}-4x-2y+24$ on the domain defined by $0\le x\le 4$ and $0\le y\le 2$
2. $g(x,y)={x}^{2}+{y}^{2}+4x-6y$ on the domain defined by ${x}^{2}+{y}^{2}\le 16$

**Solution.** 1. Using the problem-solving strategy, step $1$ involves finding the critical points of $f$ on its domain. Therefore, we first calculate ${f}_{x}(x,y)$ and ${f}_{y}(x,y),$ then set them each equal to zero:
  $$\begin{matrix}{f}_{x}(x,y) & = & 2x-2y-4\\{f}_{y}(x,y) & = & -2x+8y-2.\end{matrix}$$
  Setting them equal to zero yields the system of equations
  $$\begin{matrix}2x-2y-4 & = & 0\\-2x+8y-2 & = & 0.\end{matrix}$$
  The solution to this system is $x=3$ and $y=1.$ Therefore $(3,1)$ is a critical point of $f.$ Calculating $f(3,1)$ gives $f(3,1)=17.$ 
  The next step involves finding the extrema of $f$ on the boundary of its domain. The boundary of its domain consists of four line segments as shown in the following graph:
  images/CNX_Calc_Figure_14_07_003.jpg
  ${L}_{1}$ is the line segment connecting $(0,0)$ and $(4,0),$ and it can be parameterized by the equations $x(t)=t,y(t)=0$ for $0\le t\le 4.$ Define $g(t)=f(x(t),y(t)).$ This gives $g(t)={t}^{2}-4t+24.$ Differentiating *g* leads to ${g}^{\prime }(t)=2t-4.$ Therefore, $g$ has a critical value at $t=2,$ which corresponds to the point $(2,0).$ Calculating $f(2,0)$ gives the *z-*value $20.$ 
  ${L}_{2}$ is the line segment connecting $(4,0)$ and $(4,2),$ and it can be parameterized by the equations $x(t)=4,y(t)=t$ for $0\le t\le 2.$ Again, define $g(t)=f(x(t),y(t)).$ This gives $g(t)=4{t}^{2}-10t+24.$ Then, ${g}^{\prime }(t)=8t-10.$ $g$ has a critical value at $t=\frac{5}{4},$ which corresponds to the point $(4,\frac{5}{4}).$ Calculating $f(4,\frac{5}{4})$ gives the *z-*value $17.75.$ 
  ${L}_{3}$ is the line segment connecting $(0,2)$ and $(4,2),$ and it can be parameterized by the equations $x(t)=t,y(t)=2$ for $0\le t\le 4.$ Again, define $g(t)=f(x(t),y(t)).$ This gives $g(t)={t}^{2}-8t+36.$ The critical value $$ corresponds to the point $(4,2).$ So, calculating $f(4,2)$ gives the *z-*value $20.$ 
  ${L}_{4}$ is the line segment connecting $(0,0)$ and $(0,2),$ and it can be parameterized by the equations $x(t)=0,y(t)=t$ for $0\le t\le 2.$ This time, $g(t)=4{t}^{2}-2t+24$ and the critical value $t=\frac{1}{4}$ correspond to the point $(0,\frac{1}{4}).$ Calculating $f(0,\frac{1}{4})$ gives the *z-*value $23.75.$ 
  We also need to find the values of $f(x,y)$ at the corners of its domain. These corners are located at $(0,0),(4,0),(4,2)\;\text{and}\;(0,2)\text{:}$
  $$\begin{matrix}\\f(0,0) & = & {(0)}^{2}-2(0)(0)+4{(0)}^{2}-4(0)-2(0)+24 & = & 24\\f(4,0) & = & {(4)}^{2}-2(4)(0)+4{(0)}^{2}-4(4)-2(0)+24 & = & 24\\f(4,2) & = & {(4)}^{2}-2(4)(2)+4{(2)}^{2}-4(4)-2(2)+24 & = & 20\\f(0,2) & = & {(0)}^{2}-2(0)(2)+4{(2)}^{2}-4(0)-2(2)+24 & = & 36.\end{matrix}$$
  The absolute maximum value is $36,$ which occurs at $(0,2),$ and the global minimum value is $17,$ which occurs at $(3,1)$ as shown in the following figure.
  images/CNX_Calc_Figure_14_07_010.jpg
2. Using the problem-solving strategy, step $1$ involves finding the critical points of $g$ on its domain. Therefore, we first calculate ${g}_{x}(x,y)$ and ${g}_{y}(x,y),$ then set them each equal to zero:
  $$\begin{matrix}{g}_{x}(x,y) & = & 2x+4\\{g}_{y}(x,y) & = & 2y-6.\end{matrix}$$
  Setting them equal to zero yields the system of equations
  $$\begin{matrix}2x+4 & = & 0\\2y-6 & = & 0.\end{matrix}$$
  The solution to this system is $x=-2$ and $y=3.$ Therefore, $(-2,3)$ is a critical point of $g.$ Calculating $g(-2,3),$ we get
  $$g(-2,3)={(-2)}^{2}+{3}^{2}+4(-2)-6(3)=4+9-8-18=-13.$$
  The next step involves finding the extrema of *g* on the boundary of its domain. The boundary of its domain consists of a circle of radius $4$ centered at the origin as shown in the following graph.
  images/CNX_Calc_Figure_14_07_004.jpg
  The boundary of the domain of $g$ can be parameterized using the functions $x(t)=4\;\cos  \;t,y(t)=4\;\sin  \;t$ for $0\le t\le 2pi.$ Define $h(t)=g(x(t),y(t))\text{:}$
  $$\begin{matrix}h(t) & =g(x(t),y(t))\\ & ={(4\;\cos  \;t)}^{2}+{(4\;\sin  \;t)}^{2}+4(4\;\cos  \;t)-6(4\;\sin  \;t)\\ & =16{\cos  }^{2}\;t+16{\sin  }^{2}\;t+16\;\cos  \;t-24\;\sin  \;t\\ & =16+16\;\cos  \;t-24\;\sin  \;t.\end{matrix}$$
  Setting ${h}^{\prime }(t)=0$ leads to
  $$\begin{matrix}-16\;\sin  \;t-24\;\cos  \;t & = & 0\\-16\;\sin  \;t & = & 24\;\cos  \;t\\\frac{-16\;\sin  \;t}{-16\;\cos  \;t} & = & \frac{24\;\cos  \;t}{-16\;\cos  \;t}\\\tan  \;t & = & -\frac{3}{2}.\end{matrix}$$
  This equation has two solutions over the interval $0\le t\le 2pi.$ One is $t=pi-\arctan  (\frac{3}{2})$ and the other is $t=2pi-\arctan  (\frac{3}{2}).$ For the first angle,
  $$\begin{matrix}\sin  \;t & = & \sin  (pi-\arctan  (\frac{3}{2}))=\sin  (\arctan  (\frac{3}{2}))=\frac{3\sqrt{13}}{13}\\\cos  \;t & = & \cos  (pi-\arctan  (\frac{3}{2}))=-\cos  (\arctan  (\frac{3}{2}))=-\frac{2\sqrt{13}}{13}.\end{matrix}$$
  Therefore, $x(t)=4\;\cos  \;t=-\frac{8\sqrt{13}}{13}$ and $y(t)=4\;\sin  \;t=\frac{12\sqrt{13}}{13},$ so $(-\frac{8\sqrt{13}}{13},\frac{12\sqrt{13}}{13})$ is a critical point on the boundary and
  $$\begin{matrix}g(-\frac{8\sqrt{13}}{13},\frac{12\sqrt{13}}{13}) & ={(-\frac{8\sqrt{13}}{13})}^{2}+{(\frac{12\sqrt{13}}{13})}^{2}+4(-\frac{8\sqrt{13}}{13})-6(\frac{12\sqrt{13}}{13})\\ & =\frac{144}{13}+\frac{64}{13}-\frac{32\sqrt{13}}{13}-\frac{72\sqrt{13}}{13}\\ & =\frac{208-104\sqrt{13}}{13}\approx -12.844.\end{matrix}$$
  For the second angle,
  $$\begin{matrix}\sin  \;t & = & \sin  (2pi-\arctan  (\frac{3}{2}))=-\sin  (\arctan  (\frac{3}{2}))=-\frac{3\sqrt{13}}{13}\\\cos  \;t & = & \cos  (2pi-\arctan  (\frac{3}{2}))=\cos  (\arctan  (\frac{3}{2}))=\frac{2\sqrt{13}}{13}.\end{matrix}$$
  Therefore, $x(t)=4\;\cos  \;t=\frac{8\sqrt{13}}{13}$ and $y(t)=4\;\sin  \;t=-\frac{12\sqrt{13}}{13},$ so $(\frac{8\sqrt{13}}{13},-\frac{12\sqrt{13}}{13})$ is a critical point on the boundary and
  $$\begin{matrix}g(\frac{8\sqrt{13}}{13},-\frac{12\sqrt{13}}{13}) & ={(\frac{8\sqrt{13}}{13})}^{2}+{(-\frac{12\sqrt{13}}{13})}^{2}+4(\frac{8\sqrt{13}}{13})-6(-\frac{12\sqrt{13}}{13})\\ & =\frac{144}{13}+\frac{64}{13}+\frac{32\sqrt{13}}{13}+\frac{72\sqrt{13}}{13}\\ & =\frac{208+104\sqrt{13}}{13}\approx 44.844.\end{matrix}$$
  The absolute minimum of *g* is $-13,$ which is attained at the point $(-2,3),$ which is an interior point of *D*. The absolute maximum of *g* is approximately equal to 44.844, which is attained at the boundary point $(\frac{8\sqrt{13}}{13},-\frac{12\sqrt{13}}{13}).$ These are the absolute extrema of *g* on *D* as shown in the following figure.
  images/CNX_Calc_Figure_14_07_011.jpg

**Checkpoint 4.36.** Use the problem-solving strategy for finding absolute extrema of a function to find the absolute extrema of the function

$$f(x,y)=4{x}^{2}-2xy+6{y}^{2}-8x+2y+3$$

on the domain defined by $0\le x\le 2$ and $-1\le y\le 3.$

**Solution.** The absolute minimum occurs at $(1,0)\text{:}$ $f(1,0)=-1.$

The absolute maximum occurs at $(0,3)\text{:}$ $f(0,3)=63.$

**Hint.** Calculate ${f}_{x}(x,y)$ and ${f}_{y}(x,y),$ and set them equal to zero. Then, calculate $f$ for each critical point and find the extrema of $f$ on the boundary of $D.$

**Example 4.41.** *Chapter Opener: Profitable Golf Balls.* ![(credit: modification of work by oatsy40, Flickr)](images/CNX_Calc_Figure_14_07_014.jpg)

Pro-$\text{T}$ company has developed a profit model that depends on the number *x* of golf balls sold per month (measured in thousands), and the number of hours per month of advertising *y*, according to the function

$$z=f(x,y)=48x+96y-{x}^{2}-2xy-9{y}^{2},$$

where $z$ is measured in thousands of dollars. The maximum number of golf balls that can be produced and sold is $50,000,$ and the maximum number of hours of advertising that can be purchased is $25.$ Find the values of $x$ and $y$ that maximize profit, and find the maximum profit.

**Solution.** Using the problem-solving strategy, step $1$ involves finding the critical points of $f$ on its domain. Therefore, we first calculate ${f}_{x}(x,y)$ and ${f}_{y}(x,y),$ then set them each equal to zero:

$$\begin{matrix}{f}_{x}(x,y) & = & 48-2x-2y\\{f}_{y}(x,y) & = & 96-2x-18y.\end{matrix}$$

Setting them equal to zero yields the system of equations

$$\begin{matrix}48-2x-2y & = & 0\\96-2x-18y & = & 0.\end{matrix}$$

The solution to this system is $x=21$ and $y=3.$ Therefore $(21,3)$ is a critical point of $f.$ Calculating $f(21,3)$ gives $f(21,3)=48(21)+96(3)-{21}^{2}-2(21)(3)-9{(3)}^{2}=648.$

The domain of this function is $0\le x\le 50$ and $0\le y\le 25$ as shown in the following graph.

![Graph of the domain of the function $f(x,y)=48x+96y-{x}^{2}-2xy-9{y}^{2}.$](images/CNX_Calc_Figure_14_07_005.jpg)

${L}_{1}$ is the line segment connecting $(0,0)$ and $(50,0),$ and it can be parameterized by the equations $x(t)=t,y(t)=0$ for $0\le t\le 50.$ We then define $g(t)=f(x(t),y(t))\text{:}$

$$\begin{matrix}g(t) & =f(x(t),y(t))\\ & =f(t,0)\\ & =48t+96(0)-{t}^{2}-2(t)(0)-9{(0)}^{2}\\ & =48t-{t}^{2}.\end{matrix}$$

Setting ${g}^{\prime }(t)=0$ yields the critical point $t=24,$ which corresponds to the point $(24,0)$ in the domain of $f.$ Calculating $f(24,0)$ gives $576.$

${L}_{2}$ is the line segment connecting $$ and $(50,25),$ and it can be parameterized by the equations $x(t)=50,y(t)=t$ for $0\le t\le 25.$ Once again, we define $g(t)=f(x(t),y(t))\text{:}$

$$\begin{matrix}g(t) & =f(x(t),y(t))\\ & =f(50,t)\\ & =48(50)+96t-{50}^{2}-2(50)t-9{t}^{2}\\ & =-9{t}^{2}-4t-100.\end{matrix}$$

This function has a critical point at $t=-\frac{2}{9},$ which corresponds to the point $(50,-\frac{2}{9}).$ This point is not in the domain of $f.$

${L}_{3}$ is the line segment connecting $(0,25)\;\text{and}\;(50,25),$ and it can be parameterized by the equations $x(t)=t,y(t)=25$ for $0\le t\le 50.$ We define $g(t)=f(x(t),y(t))\text{:}$

$$\begin{matrix}g(t) & =f(x(t),y(t))\\ & =f(t,25)\\ & =48t+96(25)-{t}^{2}-2t(25)-9({25}^{2})\\ & =-{t}^{2}-2t-3225.\end{matrix}$$

This function has a critical point at $t=-1,$ which corresponds to the point $(-1,25),$ which is not in the domain.

${L}_{4}$ is the line segment connecting $(0,0)\;\text{to}\;(0,25),$ and it can be parameterized by the equations $x(t)=0,y(t)=t$ for $0\le t\le 25.$ We define $g(t)=f(x(t),y(t))\text{:}$

$$\begin{matrix}g(t) & =f(x(t),y(t))\\ & =f(0,t)\\ & =48(0)+96t-{(0)}^{2}-2(0)t-9{t}^{2}\\ & =96t-{t}^{2}.\end{matrix}$$

This function has a critical point at $t=\frac{16}{3},$ which corresponds to the point $(0,\frac{16}{3}),$ which is on the boundary of the domain. Calculating $f(0,\frac{16}{3})$ gives $256.$

We also need to find the values of $f(x,y)$ at the corners of its domain. These corners are located at $(0,0),(50,0),(50,25)\;\text{and}\;(0,25)\text{:}$

$$\begin{matrix}f(0,0) & = & 48(0)+96(0)-{(0)}^{2}-2(0)(0)-9{(0)}^{2}=0\\f(50,0) & = & 48(50)+96(0)-{(50)}^{2}-2(50)(0)-9{(0)}^{2}=-100\\f(50,25) & = & 48(50)+96(25)-{(50)}^{2}-2(50)(25)-9{(25)}^{2}=-5825\\f(0,25) & = & 48(0)+96(25)-{(0)}^{2}-2(0)(25)-9{(25)}^{2}=-3225.\end{matrix}$$

The maximum critical value is $648,$ which occurs at $(21,3).$ Therefore, a maximum profit of `$`$648,000$ is realized when $21,000$ golf balls are sold and $3$ hours of advertising are purchased per month as shown in the following figure.

![The profit function $f(x,y)$ has a maximum at $(21,3,648).$](images/CNX_Calc_Figure_14_07_012.jpg)

### Key Concepts

- A critical point of the function $f(x,y)$ is any point $({x}_{0},{y}_{0})$ where either ${f}_{x}({x}_{0},{y}_{0})={f}_{y}({x}_{0},{y}_{0})=0,$ or at least one of ${f}_{x}({x}_{0},{y}_{0})$ and ${f}_{y}({x}_{0},{y}_{0})$ do not exist.
- A saddle point is a point $({x}_{0},{y}_{0})$ where ${f}_{x}({x}_{0},{y}_{0})={f}_{y}({x}_{0},{y}_{0})=0,$ but $({x}_{0},{y}_{0})$ is neither a maximum nor a minimum at that point.
- To find extrema of functions of two variables, first find the critical points, then calculate the discriminant and apply the second derivative test.

### Key Equations

|  |  |
|---|---|
| **Discriminant** | $D={f}_{xx}({x}_{0},{y}_{0}){f}_{yy}({x}_{0},{y}_{0})-{({f}_{xy}({x}_{0},{y}_{0}))}^{2}$ |

### Exercises

For the following exercises, find all critical points.

**1.** $f(x,y)=1+{x}^{2}+{y}^{2}$

**2.** $f(x,y)={(3x-2)}^{2}+{(y-4)}^{2}$

**Solution.** $(\frac{2}{3},4)$

**3.** $f(x,y)={x}^{4}+{y}^{4}-16xy$

**4.** $f(x,y)=15{x}^{3}-3xy+15{y}^{3}$

**Solution.** $(0,0)$ $(\frac{1}{15},\frac{1}{15})$

For the following exercises, find the critical points of the function by using algebraic techniques (completing the square) or by examining the form of the equation. Verify your results using the partial derivatives test.

**5.** $f(x,y)=\sqrt{{x}^{2}+{y}^{2}+1}$

**6.** $f(x,y)=-{x}^{2}-5{y}^{2}+8x-10y-13$

**Solution.** Maximum at $(4,-1,8)$

**7.** $f(x,y)={x}^{2}+{y}^{2}+2x-6y+6$

**8.** $f(x,y)=\sqrt{{x}^{2}+{y}^{2}}+1$

**Solution.** Relative minimum at $(0,0,1)$

For the following exercises, use the second derivative test to classify any critical points and determine whether each critical point is a maximum, minimum, saddle point, or none of these.

**9.** $f(x,y)=-{x}^{3}+4xy-2{y}^{2}+1$

**10.** $f(x,y)={x}^{2}{y}^{2}$

**Solution.** The second derivative test fails. Since ${x}^{2}{y}^{2}>0$ for all *x* and *y* different from zero, and ${x}^{2}{y}^{2}=0$ when either *x* or *y* equals zero (or both), then the absolute minimum occurs at $(0,0).$

**11.** $f(x,y)={x}^{2}-6x+{y}^{2}+4y-8$

**12.** $f(x,y)=2xy+3x+4y$

**Solution.** $f(-2,-\frac{3}{2})=-6$ is a saddle point.

**13.** $f(x,y)=8xy(x+y)+7$

**14.** $f(x,y)={x}^{2}+4xy+{y}^{2}$

**Solution.** $f(0,0)=0;$ $(0,0,0)$ is a saddle point.

**15.** $f(x,y)={x}^{3}+{y}^{3}-300x-75y-3$

**16.** $f(x,y)=9-{x}^{4}{y}^{4}$

**Solution.** The only critical point(s) are where both ${f}_{x}=0$ and ${f}_{y}=0$ and that is $f(0, 0)=9$. However, since ${f}_{xx}{f}_{xy}-{\left( {f}_{xy} \right)}^{2}=0$ at the critical point, the Second Derivative Test fails. By graphing, we can see that this point is a local maximum.

**17.** $f(x,y)=7{x}^{2}y+9x{y}^{2}$

**18.** $f(x,y)=3{x}^{2}-2xy+{y}^{2}-8y$

**Solution.** Relative minimum located at $(2,6).$

**19.** $f(x,y)=3{x}^{2}+2xy+{y}^{2}$

**20.** $f(x,y)={y}^{2}+xy+3y+2x+3$

**Solution.** $(1,-2)$ is a saddle point.

**21.** $f(x,y)={x}^{2}+xy+{y}^{2}-3x$

**22.** $f(x,y)={x}^{2}+2{y}^{2}-{x}^{2}y$

**Solution.** $(2,1)$ and $(-2,1)$ are saddle points; $(0,0)$ is a relative minimum.

**23.** $f(x,y)={x}^{2}+y-{e}^{y}$

**24.** $f(x,y)={e}^{-({x}^{2}+{y}^{2}+2x)}$

**Solution.** $(-1,0)$ is a relative maximum.

**25.** $f(x,y)={x}^{2}+xy+{y}^{2}-x-y+1$

**26.** $f(x,y)={x}^{2}+10xy+{y}^{2}$

**Solution.** $(0,0)$ is a saddle point.

**27.** $f(x,y)=-{x}^{2}-5{y}^{2}+10x-30y-62$

**28.** $f(x,y)=120x+120y-xy-{x}^{2}-{y}^{2}$

**Solution.** The relative maximum is at $(40,40).$

**29.** $f(x,y)=2{x}^{2}+2xy+{y}^{2}+2x-3$

**30.** $f(x,y)={x}^{2}+x-3xy+{y}^{3}-5$

**Solution.** $(\frac{1}{4},\frac{1}{2})$ is a saddle point and $(1,1)$ is the relative minimum.

**31.** $f(x,y)=2xy{e}^{-{x}^{2}-{y}^{2}}$

For the following exercises, determine the extreme values and the saddle points. Use a CAS to graph the function.

**32.** **[T]** $f(x,y)=y{e}^{x}-{e}^{y}$

**Solution.** A saddle point is located at $(0,0).$

![A complicated graph that starts near (1, 1, 1), and decreases significantly along the x and y axes, so much so along the y axis that it is cut off. The rest of the graph stays near 0.](images/CNX_Calc_Figure_14_07_201.jpg)

**33.** **[T]** $f(x,y)=x\;\sin  (y)$

**34.** **[T]** $f(x,y)=\sin  (x)\sin  (y),x\in (0,2pi),y\in (0,2pi)$

**Solution.** There is a saddle point at $(pi,pi),$ local maxima at $(\frac{pi}{2},\frac{pi}{2})\;\text{and}\;(\frac{3pi}{2},\frac{3pi}{2}),$ and local minima at $(\frac{pi}{2},\frac{3pi}{2})\;\text{and}\;(\frac{3pi}{2},\frac{pi}{2}).$

![A series of hills and holes alternating through a space with amplitude 1.](images/CNX_Calc_Figure_14_07_203.jpg)

Find the absolute extrema of the given function on the indicated closed and bounded set $R.$

**35.** $f(x,y)=xy-x-3y;$ $R$ is the triangular region with vertices $(0,0),(0,4),\;\text{and}\;(5,0).$

**36.** Find the absolute maximum and minimum values of $f(x,y)={x}^{2}+{y}^{2}-2y+1$ on the region $R=\{(x,y)|{x}^{2}+{y}^{2}\le 4\}.$

**Solution.** $(0,1,0)$ is the absolute minimum and $(0,-2,9)$ is the absolute maximum.

**37.** $f(x,y)={x}^{3}-3xy-{y}^{3}$ on $R=\{(x,y)\text{:}\;-2\le x\le 2,-2\le y\le 2\}$

**38.** $f(x,y)=\frac{-2y}{{x}^{2}+{y}^{2}+1}$ on $R=\{(x,y)\text{:}\;{x}^{2}+{y}^{2}\le 4\}$

**Solution.** There is an absolute minimum at $(0,1,-1)$ and an absolute maximum at $(0,-1,1).$

**39.** Find three positive numbers the sum of which is $27,$ such that the sum of their squares is as small as possible.

**40.** Find the points on the surface ${x}^{2}-yz=5$ that are closest to the origin.

**Solution.** $(\sqrt{5},0,0),(-\sqrt{5},0,0)$

**41.** Find the maximum volume of a rectangular box with three faces in the coordinate planes and a vertex in the first octant on the plane $x+y+z=1.$

**42.** The sum of the length and the girth (perimeter of a cross-section) of a package carried by a delivery service cannot exceed $108$ in. Find the dimensions of the rectangular package of largest volume that can be sent.

**Solution.** $\text{18 by 36 by 18 in}.$

**43.** A cardboard box without a lid is to be made with a volume of $4$ ft³. Find the dimensions of the box that requires the least amount of cardboard.

**44.** Find the point on the surface $f(x,y)={x}^{2}+{y}^{2}+10$ nearest the plane $x+2y-z=0.$ Identify the point on the plane.

**Solution.** $(\frac{1}{2},1,\frac{45}{4})$

**45.** Find the point in the plane $2x-y+2z=16$ that is closest to the origin.

**46.** A company manufactures two types of athletic shoes: jogging shoes and cross-trainers. The total revenue from $x$ jogging shoes and $y$ cross-trainers is given by $R(x,y)=-5{x}^{2}-8{y}^{2}-2xy+42x+102y,$ where $x$ and $y$ are in thousands of units. Find the values of *x* and *y* to maximize the total revenue.

**Solution.** $x=3$ and $y=6$

**47.** A shipping company handles rectangular boxes provided the sum of the length, width, and height of the box does not exceed $96$ in. Find the dimensions of the box that meets this condition and has the largest volume.

**48.** Find the maximum volume of a cylindrical soda can such that the sum of its height and circumference is $120$ cm.

**Solution.** $V=\frac{64,000}{pi}\approx 20,372$ cm³

### Key Terms

- **critical point of a function of two variables** — the point $({x}_{0},{y}_{0})$ is called a critical point of $f(x,y)$ if one of the two following conditions holds: 

${f}_{x}({x}_{0},{y}_{0})={f}_{y}({x}_{0},{y}_{0})=0$
At least one of ${f}_{x}({x}_{0},{y}_{0})$ and ${f}_{y}({x}_{0},{y}_{0})$ do not exist
- **discriminant** — the discriminant of the function $f(x,y)$ is given by the formula $D={f}_{xx}({x}_{0},{y}_{0}){f}_{yy}({x}_{0},{y}_{0})-{({f}_{xy}({x}_{0},{y}_{0}))}^{2}$
- **saddle point** — given the function $z=f(x,y),$ the point $({x}_{0},{y}_{0},f({x}_{0},{y}_{0}))$ is a saddle point if both ${f}_{x}({x}_{0},{y}_{0})=0$ and ${f}_{y}({x}_{0},{y}_{0})=0,$ but $f$ does not have a local extremum at $({x}_{0},{y}_{0})$


## 4.8. Lagrange Multipliers


**Learning Objectives.**

- Use the method of Lagrange multipliers to solve optimization problems with one constraint.
- Use the method of Lagrange multipliers to solve optimization problems with two constraints.

Solving optimization problems for functions of two or more variables can be similar to solving such problems in single-variable calculus. However, techniques for dealing with multiple variables allow us to solve more varied optimization problems for which we need to deal with additional conditions or constraints. In this section, we examine one of the more common and useful methods for solving optimization problems with constraints.

### Lagrange Multipliers

[Section 4.7](chapter_04.md#47-maximaminima-problems) was an applied situation involving maximizing a profit function, subject to certain *constraints*. In that example, the constraints involved a maximum number of golf balls that could be produced and sold in $1$ month $(x),$ and a maximum number of advertising hours that could be purchased per month $(y).$ Suppose these were combined into a budgetary constraint, such as $20x+4y\le 216,$ that took into account the cost of producing the golf balls and the number of advertising hours purchased per month. The goal is, still, to maximize profit, but now there is a different type of constraint on the values of $x$ and $y.$ This constraint, when combined with the profit function $f(x,y)=48x+96y-{x}^{2}-2xy-9{y}^{2},$ is an example of an *optimization problem*, and the function $f(x,y)$ is called the *objective function*. A graph of various level curves of the function $f(x,y)$ follows.

![Graph of level curves of the function $f(x,y)=48x+96y-{x}^{2}-2xy-9{y}^{2}$ corresponding to $c=150,250,350,\;\text{and}\;400.$](images/CNX_Calc_Figure_14_08_001.jpg)

In Figure 4.58, the value $c$ represents different profit levels (i.e., values of the function $f).$ As the value of $c$ increases, the curve shifts to the right. Since our goal is to maximize profit, we want to choose a curve as far to the right as possible. If there was no restriction on the number of golf balls the company could produce, or the number of units of advertising available, then we could produce as many golf balls as we want, and advertise as much as we want, and there would not be a maximum profit for the company. Unfortunately, we have a budgetary constraint that is modeled by the inequality $20x+4y\le 216.$ To see how this constraint interacts with the profit function, Figure 4.59 shows the graph of the line $20x+4y=216$ superimposed on the previous graph.

![Graph of level curves of the function $f(x,y)=48x+96y-{x}^{2}-2xy-9{y}^{2}$ corresponding to $c=150,250,350,\;\text{and}\;395.$ The red graph is the constraint function.](images/CNX_Calc_Figure_14_08_002.jpg)

As mentioned previously, the maximum profit occurs when the level curve is as far to the right as possible. However, the level of production corresponding to this maximum profit must also satisfy the budgetary constraint, so the point at which this profit occurs must also lie on (or to the left of) the red line in Figure 4.59. Inspection of this graph reveals that this point exists where the line is tangent to the level curve of $f.$ Trial and error reveals that this profit level seems to be around $540,$ when $x\approx 10$ and $y\approx 4.$ We return to the solution of this problem later in this section. From a theoretical standpoint, at the point where the profit curve is tangent to the constraint line, the gradient of both of the functions evaluated at that point must point in the same (or opposite) direction. Recall that the gradient of a function of more than one variable is a vector. If two vectors point in the same (or opposite) directions, then one must be a constant multiple of the other. This idea is the basis of the *method of Lagrange multipliers*.

> **Method of Lagrange Multipliers: One Constraint.** Let $f$ and $g$ be functions of two variables with continuous partial derivatives at every point of some open set containing the smooth curve $g(x,y)=0.$ Suppose that $f,$ when restricted to points on the curve $g(x,y)=0,$ has a local extremum at the point $({x}_{0},{y}_{0})$ and that $\nabla g({x}_{0},{y}_{0})\ne 0.$ Then there is a number $lambda$ called a *Lagrange multiplier*, for which
> $$\nabla f({x}_{0},{y}_{0})=lambda\nabla g({x}_{0},{y}_{0}).$$

#### Proof

Assume that a constrained extremum occurs at the point $({x}_{0},{y}_{0}).$ Furthermore, we assume that the equation $g(x,y)=0$ can be smoothly parameterized as

$$x=x(s)\;\text{and}\;y=y(s)$$

where *s* is an arc length parameter with reference point $({x}_{0},{y}_{0})$ at $s=0.$ Therefore, the quantity $z=f(x(s),y(s))$ has a relative maximum or relative minimum at $s=0,$ and this implies that $\frac{dz}{ds}=0$ at that point. From the chain rule,

$$\frac{dz}{ds}=\frac{\partial f}{\partial x}\cdot  \frac{dx}{ds}+\frac{\partial f}{\partial y}\cdot  \frac{dy}{ds}=(\frac{\partial f}{\partial x}\hat{\mathbf{i}}+\frac{\partial f}{\partial y}\hat{\mathbf{j}})\cdot  (\frac{dx}{ds}\hat{\mathbf{i}}+\frac{dy}{ds}\hat{\mathbf{j}})=0,$$

where the derivatives are all evaluated at $s=0.$ However, the first factor in the dot product is the gradient of $f,$ and the second factor is the unit tangent vector $\text{T}(0)$ to the constraint curve. Since the point $({x}_{0},{y}_{0})$ corresponds to $s=0,$ it follows from this equation that

$$\nabla f({x}_{0},{y}_{0})\cdot  \text{T}(0)=0,$$

which implies that the gradient is either $\mathbf{0}$ or is normal to the constraint curve at a constrained relative extremum. However, the constraint curve $g(x,y)=0$ is a level curve for the function $g(x,y)$ so that if $\nabla g({x}_{0},{y}_{0})\ne 0$ then $\nabla g({x}_{0},{y}_{0})$ is normal to this curve at $({x}_{0},{y}_{0})$ It follows, then, that there is some scalar $lambda$ such that

$$\nabla f({x}_{0},{y}_{0})=lambda\nabla g({x}_{0},{y}_{0})$$

□

To apply Section 4.8 to an optimization problem similar to that for the golf ball manufacturer, we need a problem-solving strategy.

> **Steps for Using Lagrange Multipliers.**
> 1. Determine the objective function $f(x,y)$ and the constraint function $g(x,y).$ Does the optimization problem involve maximizing or minimizing the objective function?
> 2. Set up a system of equations using the following template:
>   $$\begin{matrix}\nabla f({x}_{0},{y}_{0}) & = & lambda\nabla g({x}_{0},{y}_{0})\\g({x}_{0},{y}_{0}) & = & 0.\end{matrix}$$
> 3. Solve for ${x}_{0}$ and ${y}_{0}.$
> 4. The largest of the values of $f$ at the solutions found in step $3$ maximizes $f;$ the smallest of those values minimizes $f.$

**Example 4.42.** *Using Lagrange Multipliers.* Use the method of Lagrange multipliers to find the minimum value of $f(x,y)={x}^{2}+4{y}^{2}-2x+8y$ subject to the constraint $x+2y=7.$

**Solution.** Let’s follow the problem-solving strategy:

1. The optimization function is $f(x,y)={x}^{2}+4{y}^{2}-2x+8y.$ To determine the constraint function, we must first subtract $7$ from both sides of the constraint. This gives $x+2y-7=0.$ The constraint function is equal to the left-hand side, so $g(x,y)=x+2y-7.$ The problem asks us to solve for the minimum value of $f,$ subject to the constraint (see the following graph).
  images/CNX_Calc_Figure_14_08_003.jpg
2. We then must calculate the gradients of both *f* and *g*:
  $$\begin{matrix}\nabla f(x,y)=(2x-2)\mathbf{i}+(8y+8)\mathbf{j}\\\nabla g(x,y)=\mathbf{i}+2\mathbf{j}.\end{matrix}$$
  The equation $\nabla f({x}_{0},{y}_{0})=lambda\nabla g({x}_{0},{y}_{0})$ becomes
  $$(2{x}_{0}-2)\mathbf{i}+(8{y}_{0}+8)\mathbf{j}=lambda(\mathbf{i}+2\mathbf{j}),$$
  which can be rewritten as
  $$(2{x}_{0}-2)\mathbf{i}+(8{y}_{0}+8)\mathbf{j}=lambda\mathbf{i}+2lambda\mathbf{j}.$$
  Next, we set the coefficients of $\mathbf{i}\;\text{and}\;\mathbf{j}$ equal to each other:
  $$\begin{matrix}2{x}_{0}-2=lambda\\8{y}_{0}+8=2lambda.\end{matrix}$$
  The equation $g({x}_{0},{y}_{0})=0$ becomes ${x}_{0}+2{y}_{0}-7=0.$ Therefore, the system of equations that needs to be solved is
  $$\begin{matrix}2{x}_{0}-2 & = & lambda\\8{y}_{0}+8 & = & 2lambda\\{x}_{0}+2{y}_{0}-7 & = & 0.\end{matrix}$$
3. This is a linear system of three equations in three variables. We start by solving the second equation for $lambda$ and substituting it into the first equation. This gives $lambda=4{y}_{0}+4,$ so substituting this into the first equation gives
  $$2{x}_{0}-2=4{y}_{0}+4.$$
  Solving this equation for ${x}_{0}$ gives ${x}_{0}=2{y}_{0}+3.$ We then substitute this into the third equation:
  $$\begin{matrix}(2{y}_{0}+3)+2{y}_{0}-7 & = & 0\\4{y}_{0}-4 & = & 0\\{y}_{0} & = & 1.\end{matrix}$$
  Since ${x}_{0}=2{y}_{0}+3,$ this gives ${x}_{0}=5.$
4. Next, we substitute $(5,1)$ into $f(x,y)={x}^{2}+4{y}^{2}-2x+8y,$ gives $f(5,1)={5}^{2}+4{(1)}^{2}-2(5)+8(1)=27.$ To ensure this corresponds to a minimum value on the constraint function, let’s try some other values, such as the intercepts of $g(x,y)=0,$ Which are $(7,0)$ and $(0,3.5).$ We get $f(7,0)=35$ and $f(0,3.5)=77,$ so it appears $f$ has a minimum at $(5,1).$

**Checkpoint 4.37.** Use the method of Lagrange multipliers to find the maximum value of $f(x,y)=9{x}^{2}+36xy-4{y}^{2}-18x-8y$ subject to the constraint $3x+4y=32.$

**Solution.** $f$ has a maximum value of $976$ at the point $(8,2).$

**Hint.** Use the problem-solving strategy for the method of Lagrange multipliers.

Let’s now return to the problem posed at the beginning of the section.

**Example 4.43.** *Golf Balls and Lagrange Multipliers.* The golf ball manufacturer, Pro-T, has developed a profit model that depends on the number $x$ of golf balls sold per month (measured in thousands), and the number of hours per month of advertising *y*, according to the function

$$z=f(x,y)=48x+96y-{x}^{2}-2xy-9{y}^{2},$$

where $z$ is measured in thousands of dollars. The budgetary constraint function relating the cost of the production of thousands golf balls and advertising units is given by $20x+4y=216.$ Find the values of $x$ and $y$ that maximize profit, and find the maximum profit.

**Solution.** Again, we follow the problem-solving strategy:

1. The optimization function is $f(x,y)=48x+96y-{x}^{2}-2xy-9{y}^{2}.$ To determine the constraint function, we first subtract 216 from both sides of the constraint, then divide both sides by $4,$ which gives $5x+y-54=0.$ The constraint function is equal to the left-hand side, so $g(x,y)=5x+y-54.$ The problem asks us to solve for the maximum value of $f,$ subject to this constraint.
2. So, we calculate the gradients of both $f\;\text{and}$ $g\text{:}$
  $$\begin{matrix}\nabla f(x,y)=(48-2x-2y)\mathbf{i}+(96-2x-18y)\mathbf{j}\\\nabla g(x,y)=5\mathbf{i}+\mathbf{j}.\end{matrix}$$
  The equation $\nabla f({x}_{0},{y}_{0})=lambda\nabla g({x}_{0},{y}_{0})$ becomes
  $$(48-2{x}_{0}-2{y}_{0})\mathbf{i}+(96-2{x}_{0}-18{y}_{0})\mathbf{j}=lambda(5\mathbf{i}+\mathbf{j}),$$
  which can be rewritten as
  $$(48-2{x}_{0}-2{y}_{0})\mathbf{i}+(96-2{x}_{0}-18{y}_{0})\mathbf{j}=lambda5\mathbf{i}+lambda\mathbf{j}.$$
  We then set the coefficients of $\mathbf{i}\;\text{and}\;\mathbf{j}$ equal to each other:
  $$\begin{matrix}48-2{x}_{0}-2{y}_{0} & = & 5lambda\\96-2{x}_{0}-18{y}_{0} & = & lambda.\end{matrix}$$
  The equation $g({x}_{0},{y}_{0})=0$ becomes $5{x}_{0}+{y}_{0}-54=0.$ Therefore, the system of equations that needs to be solved is
  $$\begin{matrix}48-2{x}_{0}-2{y}_{0} & = & 5lambda\\96-2{x}_{0}-18{y}_{0} & = & lambda\\5{x}_{0}+{y}_{0}-54 & = & 0.\end{matrix}$$
3. We use the left-hand side of the second equation to replace $lambda$ in the first equation:
  $$\begin{matrix}48-2{x}_{0}-2{y}_{0} & = & 5(96-2{x}_{0}-18{y}_{0})\\48-2{x}_{0}-2{y}_{0} & = & 480-10{x}_{0}-90{y}_{0}\\8{x}_{0} & = & 432-88{y}_{0}\\{x}_{0} & = & 54-11{y}_{0}.\end{matrix}$$
  Then we substitute this into the third equation:
  $$\begin{matrix}5(54-11{y}_{0})+{y}_{0}-54 & = & 0\\270-55{y}_{0}+{y}_{0} & = & 0\\216-54{y}_{0} & = & 0\\{y}_{0} & = & 4.\end{matrix}$$
  Since ${x}_{0}=54-11{y}_{0},$ this gives ${x}_{0}=10.$
4. We then substitute $(10,4)$ into $f(x,y)=48x+96y-{x}^{2}-2xy-9{y}^{2},$ which gives
  $$\begin{matrix}f(10,4) & =48(10)+96(4)-{(10)}^{2}-2(10)(4)-9{(4)}^{2}\\ & =480+384-100-80-144=540.\end{matrix}$$
  Therefore the maximum profit that can be attained, subject to budgetary constraints, is `$`$540,000$ with a production level of $10,000$ golf balls and $4$ hours of advertising bought per month. Let’s check to make sure this truly is a maximum. The endpoints of the line that defines the constraint are $(10.8,0)$ and $(0,54)$ Let’s evaluate $f$ at both of these points:
  $$\begin{matrix}f(10.8,0) & = & 48(10.8)+96(0)-{10.8}^{2}-2(10.8)(0)-9({0}^{2})=401.76\\f(0,54) & = & 48(0)+96(54)-{0}^{2}-2(0)(54)-9({54}^{2})=-21,060.\end{matrix}$$
  The second value represents a loss, since no golf balls are produced. Neither of these values exceed $540,$ so it seems that our extremum is a maximum value of $f.$

**Checkpoint 4.38.** A company has determined that its production level is given by the Cobb-Douglas function $f(x,y)=2.5{x}^{0.45}{y}^{0.55}$ where *x* represents the total number of labor hours in $1$ year and *y* represents the total capital input for the company. Suppose $1$ unit of labor costs `$`$40$ and $1$ unit of capital costs `$`$50.$ Use the method of Lagrange multipliers to find the maximum value of $f(x,y)=2.5{x}^{0.45}{y}^{0.55}$ subject to a budgetary constraint of `$`$500,000$ per year.

**Solution.** A maximum production level of $13890$ occurs with $5625$ labor hours and `$`$5500$ of total capital input.

**Hint.** Use the problem-solving strategy for the method of Lagrange multipliers.

In the case of an optimization function with three variables and a single constraint function, it is possible to use the method of Lagrange multipliers to solve an optimization problem as well. An example of an optimization function with three variables could be the Cobb-Douglas function in the previous example: $f(x,y,z)={x}^{0.2}{y}^{0.4}{z}^{0.4},$ where $x$ represents the cost of labor, $y$ represents capital input, and $z$ represents the cost of advertising. The method is the same as for the method with a function of two variables; the equations to be solved are

$$\begin{matrix}\nabla f(x,y,z) & = & lambda\nabla g(x,y,z)\\g(x,y,z) & = & 0.\end{matrix}$$

**Example 4.44.** *Lagrange Multipliers with a Three-Variable Optimization Function.* Find the minimum of the function $f(x,y,z)={x}^{2}+{y}^{2}+{z}^{2}$ subject to the constraint $x+y+z=1.$

**Solution.** 1. The optimization function is $f(x,y,z)={x}^{2}+{y}^{2}+{z}^{2}.$ To determine the constraint function, we subtract $1$ from each side of the constraint: $x+y+z-1=0$ which gives the constraint function as $g(x,y,z)=x+y+z-1.$
2. Next, we calculate $\nabla f(x,y,z)$ and $\nabla g(x,y,z)\text{:}$
  $$\begin{matrix}\nabla f(x,y,z)=\langle 2x,2y,2z\rangle \\\nabla g(x,y,z)=\langle 1,1,1\rangle \text{.}\end{matrix}$$
  This leads to the equations
  $$\begin{matrix}\langle 2{x}_{0},2{y}_{0},2{z}_{0}\rangle  & = & lambda\langle 1,1,1\rangle \\{x}_{0}+{y}_{0}+{z}_{0}-1 & = & 0\end{matrix}$$
  which can be rewritten in the following form:
  $$\begin{matrix}2{x}_{0} & = & lambda\\2{y}_{0} & = & lambda\\2{z}_{0} & = & lambda\\{x}_{0}+{y}_{0}+{z}_{0}-1 & = & 0.\end{matrix}$$
3. Since each of the first three equations has $lambda$ on the right-hand side, we know that $2{x}_{0}=2{y}_{0}=2{z}_{0}$ and all three variables are equal to each other. Substituting ${y}_{0}={x}_{0}$ and ${z}_{0}={x}_{0}$ into the last equation yields $3{x}_{0}-1=0,$ so ${x}_{0}=\frac{1}{3}$ and ${y}_{0}=\frac{1}{3}$ and ${z}_{0}=\frac{1}{3}$ which corresponds to a critical point on the constraint curve.
4. Then, we evaluate *f* at the point $(\frac{1}{3},\frac{1}{3},\frac{1}{3})\text{:}$
  $$f(\frac{1}{3},\frac{1}{3},\frac{1}{3})={(\frac{1}{3})}^{2}+{(\frac{1}{3})}^{2}+{(\frac{1}{3})}^{2}=\frac{3}{9}=\frac{1}{3}.$$
  Therefore, an extremum of the function is $\frac{1}{3}.$ To verify it is a minimum, choose other points that satisfy the constraint and calculate $f$ at that point. For example,
  $$\begin{matrix}f(1,0,0) & = & {1}^{2}+{0}^{2}+{0}^{2}=1\\f(0,-2,3) & = & {0}^{2}+{(-2)}^{2}+{3}^{2}=13.\end{matrix}$$
  Both of these values are greater than $\frac{1}{3},$ leading us to believe the extremum is a minimum.

**Checkpoint 4.39.** Use the method of Lagrange multipliers to find the minimum value of the function

$$f(x,y,z)=x+y+z$$

subject to the constraint ${x}^{2}+{y}^{2}+{z}^{2}=1.$

**Solution.** $\begin{matrix}f(\frac{\sqrt{3}}{3},\frac{\sqrt{3}}{3},\frac{\sqrt{3}}{3}) & = & \frac{\sqrt{3}}{3}+\frac{\sqrt{3}}{3}+\frac{\sqrt{3}}{3}=\sqrt{3}\\f(-\frac{\sqrt{3}}{3},-\frac{\sqrt{3}}{3},-\frac{\sqrt{3}}{3}) & = & -\frac{\sqrt{3}}{3}-\frac{\sqrt{3}}{3}-\frac{\sqrt{3}}{3}=-\sqrt{3}.\end{matrix}$

**Hint.** Use the problem-solving strategy for the method of Lagrange multipliers with an optimization function of three variables.

### Problems with Two Constraints

The method of Lagrange multipliers can be applied to problems with more than one constraint. In this case the optimization function, $w$ is a function of three variables:

$$w=f(x,y,z)$$

and it is subject to two constraints:

$$g(x,y,z)=0\;\text{and}\;h(x,y,z)=0.$$

There are two Lagrange multipliers, ${lambda}_{1}$ and ${lambda}_{2},$ and the system of equations becomes

$$\begin{matrix}\nabla f({x}_{0},{y}_{0},{z}_{0}) & = & {lambda}_{1}\nabla g({x}_{0},{y}_{0},{z}_{0})+{lambda}_{2}\nabla h({x}_{0},{y}_{0},{z}_{0})\\g({x}_{0},{y}_{0},{z}_{0}) & = & 0\\h({x}_{0},{y}_{0},{z}_{0}) & = & 0.\end{matrix}$$

**Example 4.45.** *Lagrange Multipliers with Two Constraints.* Find the local extreme values of the function

$$f(x,y,z)={x}^{2}+{y}^{2}+{z}^{2}$$

subject to the constraints ${z}^{2}={x}^{2}+{y}^{2}$ and $x+y-z+1=0.$

**Solution.** Let’s follow the problem-solving strategy:

1. The optimization function is $f(x,y,z)={x}^{2}+{y}^{2}+{z}^{2}.$ To determine the constraint functions, we first subtract ${z}^{2}$ from both sides of the first constraint, which gives ${x}^{2}+{y}^{2}-{z}^{2}=0,$ so $g(x,y,z)={x}^{2}+{y}^{2}-{z}^{2}.$ The second constraint function is $h(x,y,z)=x+y-z+1.$
2. We then calculate the gradients of $f,g,\;\text{and}\;h\text{:}$
  $$\begin{matrix}\nabla f(x,y,z)=2x\mathbf{i}+2y\mathbf{j}+2z\mathbf{k}\\\nabla g(x,y,z)=2x\mathbf{i}+2y\mathbf{j}-2z\mathbf{k}\\\nabla h(x,y,z)=\mathbf{i}+\mathbf{j}-\mathbf{k}.\end{matrix}$$
  The equation $\nabla f({x}_{0},{y}_{0},{z}_{0})={lambda}_{1}\nabla g({x}_{0},{y}_{0},{z}_{0})+{lambda}_{2}\nabla h({x}_{0},{y}_{0},{z}_{0})$ becomes
  $$2{x}_{0}\mathbf{i}+2{y}_{0}\mathbf{j}+2{z}_{0}\mathbf{k}={lambda}_{1}(2{x}_{0}\mathbf{i}+2{y}_{0}\mathbf{j}-2{z}_{0}\mathbf{k})+{lambda}_{2}(\mathbf{i}+\mathbf{j}-\mathbf{k}),$$
  which can be rewritten as
  $$2{x}_{0}\mathbf{i}+2{y}_{0}\mathbf{j}+2{z}_{0}\mathbf{k}=(2{lambda}_{1}{x}_{0}+{lambda}_{2})\mathbf{i}+(2{lambda}_{1}{y}_{0}+{lambda}_{2})\mathbf{j}-(2{lambda}_{1}{z}_{0}+{lambda}_{2})\mathbf{k}.$$
  Next, we set the coefficients of $\mathbf{i}\;\text{,}\;\mathbf{j}\text{, and}\;\mathbf{k}$ equal to each other:
  $$\begin{matrix}2{x}_{0}=2{lambda}_{1}{x}_{0}+{lambda}_{2}\\2{y}_{0}=2{lambda}_{1}{y}_{0}+{lambda}_{2}\\2{z}_{0}=-2{lambda}_{1}{z}_{0}-{lambda}_{2}.\end{matrix}$$
  The two equations that arise from the constraints are ${z}_{0}{}^{2}={x}_{0}{}^{2}+{y}_{0}{}^{2}$ and ${x}_{0}+{y}_{0}-{z}_{0}+1=0.$ Combining these equations with the previous three equations gives
  $$\begin{matrix}2{x}_{0} & = & 2{lambda}_{1}{x}_{0}+{lambda}_{2}\\2{y}_{0} & = & 2{lambda}_{1}{y}_{0}+{lambda}_{2}\\2{z}_{0} & = & -2{lambda}_{1}{z}_{0}-{lambda}_{2}\\{z}_{0}{}^{2} & = & {x}_{0}{}^{2}+{y}_{0}{}^{2}\\{x}_{0}+{y}_{0}-{z}_{0}+1 & = & 0.\end{matrix}$$
3. The first three equations contain the variable ${lambda}_{2}.$ Solving the third equation for ${lambda}_{2}$ and replacing into the first and second equations reduces the number of equations to four:
  $$\begin{matrix}2{x}_{0} & = & 2{lambda}_{1}{x}_{0}-2{lambda}_{1}{z}_{0}-2{z}_{0}\\2{y}_{0} & = & 2{lambda}_{1}{y}_{0}-2{lambda}_{1}{z}_{0}-2{z}_{0}\\{z}_{0}{}^{2} & = & {x}_{0}{}^{2}+{y}_{0}{}^{2}\\{x}_{0}+{y}_{0}-{z}_{0}+1 & = & 0.\end{matrix}$$
  Next, we solve the first and second equation for ${lambda}_{1}.$ The first equation gives ${lambda}_{1}=\frac{{x}_{0}+{z}_{0}}{{x}_{0}-{z}_{0}},$ the second equation gives ${lambda}_{1}=\frac{{y}_{0}+{z}_{0}}{{y}_{0}-{z}_{0}}.$ We set the right-hand side of each equation equal to each other and cross-multiply:
  $$\begin{matrix}\frac{{x}_{0}+{z}_{0}}{{x}_{0}-{z}_{0}} & = & \frac{{y}_{0}+{z}_{0}}{{y}_{0}-{z}_{0}}\\({x}_{0}+{z}_{0})({y}_{0}-{z}_{0}) & = & ({x}_{0}-{z}_{0})({y}_{0}+{z}_{0})\\{x}_{0}{y}_{0}-{x}_{0}{z}_{0}+{y}_{0}{z}_{0}-{z}_{0}{}^{2} & = & {x}_{0}{y}_{0}+{x}_{0}{z}_{0}-{y}_{0}{z}_{0}-{z}_{0}2\\2{y}_{0}{z}_{0}-2{x}_{0}{z}_{0} & = & 0\\2{z}_{0}({y}_{0}-{x}_{0}) & = & 0.\end{matrix}.$$
  Therefore, either ${z}_{0}=0$ or ${y}_{0}={x}_{0}.$ If ${z}_{0}=0,$ then the first constraint becomes $0={x}_{0}{}^{2}+{y}_{0}{}^{2}.$ The only real solution to this equation is ${x}_{0}=0$ and ${y}_{0}=0,$ which gives the ordered triple $(0,0,0).$ This point does not satisfy the second constraint, so it is not a solution. 
  Next, we consider ${y}_{0}={x}_{0},$ which reduces the number of equations to three:
  $$\begin{matrix}{y}_{0} & = & {x}_{0}\\{z}_{0}{}^{2} & = & {x}_{0}{}^{2}+{y}_{0}{}^{2}\\{x}_{0}+{y}_{0}-{z}_{0}+1 & = & 0.\end{matrix}$$
  We substitute the first equation into the second and third equations:
  $$\begin{matrix}{z}_{0}{}^{2} & = & {x}_{0}{}^{2}+{x}_{0}{}^{2}\\{x}_{0}+{x}_{0}-{z}_{0}+1 & = & 0.\end{matrix}$$
  Then, we solve the second equation for ${z}_{0},$ which gives ${z}_{0}=2{x}_{0}+1.$ We then substitute this into the first equation,
  $$\begin{matrix}{z}_{0}{}^{2} & = & 2{x}_{0}{}^{2}\\{(2{x}_{0}+1)}^{2} & = & 2{x}_{0}{}^{2}\\4{x}_{0}{}^{2}+4{x}_{0}+1 & = & 2{x}_{0}{}^{2}\\2{x}_{0}{}^{2}+4{x}_{0}+1 & = & 0,\end{matrix}$$
  and use the quadratic formula to solve for ${x}_{0}\text{:}$
  $${x}_{0}=\frac{-4\pm \sqrt{{4}^{2}-4(2)(1)}}{2(2)}=\frac{-4\pm \sqrt{8}}{4}=\frac{-4\pm 2\sqrt{2}}{4}=-1\pm \frac{\sqrt{2}}{2}.$$
  Recall ${y}_{0}={x}_{0},$ so this solves for ${y}_{0}$ as well. Then, ${z}_{0}=2{x}_{0}+1,$ so
  $${z}_{0}=2{x}_{0}+1=2(-1\pm \frac{\sqrt{2}}{2})+1=-2+1\pm \sqrt{2}=-1\pm \sqrt{2}.$$
  Therefore, there are two ordered triplet solutions:
  $$(-1+\frac{\sqrt{2}}{2},-1+\frac{\sqrt{2}}{2},-1+\sqrt{2})\;\text{and}\;(-1-\frac{\sqrt{2}}{2},-1-\frac{\sqrt{2}}{2},-1-\sqrt{2}).$$
4. We substitute $(-1+\frac{\sqrt{2}}{2},-1+\frac{\sqrt{2}}{2},-1+\sqrt{2})$ into $f(x,y,z)={x}^{2}+{y}^{2}+{z}^{2},$ which gives
  $$\begin{matrix}f(-1+\frac{\sqrt{2}}{2},-1+\frac{\sqrt{2}}{2},-1+\sqrt{2}) & ={(-1+\frac{\sqrt{2}}{2})}^{2}+{(-1+\frac{\sqrt{2}}{2})}^{2}+{(-1+\sqrt{2})}^{2}\\ & =(1-\sqrt{2}+\frac{1}{2})+(1-\sqrt{2}+\frac{1}{2})+(1-2\sqrt{2}+2)\\ & =6-4\sqrt{2}.\end{matrix}$$
  Then, we substitute $(-1-\frac{\sqrt{2}}{2},-1-\frac{\sqrt{2}}{2},-1-\sqrt{2})$ into $f(x,y,z)={x}^{2}+{y}^{2}+{z}^{2},$ which gives
  $$\begin{matrix}f(-1-\frac{\sqrt{2}}{2},-1-\frac{\sqrt{2}}{2},-1-\sqrt{2}) & ={(-1-\frac{\sqrt{2}}{2})}^{2}+{(-1-\frac{\sqrt{2}}{2})}^{2}+{(-1-\sqrt{2})}^{2}\\ & =(1+\sqrt{2}+\frac{1}{2})+(1+\sqrt{2}+\frac{1}{2})+(1+2\sqrt{2}+2)\\ & =6+4\sqrt{2}.\end{matrix}$$
  $6+4\sqrt{2}$ and $6-4\sqrt{2}$ are the local extreme values of $f(x,y,z),$ subject to the given constraints.

**Checkpoint 4.40.** Use the method of Lagrange multipliers to find the minimum value of the function

$$f(x,y,z)={x}^{2}+{y}^{2}+{z}^{2}$$

subject to the constraints $2x+y+2z=9$ and $5x+5y+7z=29.$

**Solution.** $f(2,1,2)=9$ is a minimum.

**Hint.** Use the problem-solving strategy for the method of Lagrange multipliers with two constraints.

### Key Concepts

- An objective function combined with one or more constraints is an example of an optimization problem.
- To solve optimization problems, we apply the method of Lagrange multipliers using a four-step problem-solving strategy.

### Key Equations

|  |  |
|---|---|
| **Method of Lagrange multipliers, one constraint** | $\begin{matrix}\nabla f({x}_{0},{y}_{0}) & = & lambda\nabla g({x}_{0},{y}_{0})\\g({x}_{0},{y}_{0}) & = & 0\end{matrix}$ |
| **Method of Lagrange multipliers, two constraints** | $\begin{matrix}\nabla f({x}_{0},{y}_{0},{z}_{0}) & = & {lambda}_{1}\nabla g({x}_{0},{y}_{0},{z}_{0})+{lambda}_{2}\nabla h({x}_{0},{y}_{0},{z}_{0})\\g({x}_{0},{y}_{0},{z}_{0}) & = & 0\\h({x}_{0},{y}_{0},{z}_{0}) & = & 0\end{matrix}$ |

### Exercises

For the following exercises, use the method of Lagrange multipliers to find the maximum and minimum values of the function subject to the given constraints.

**1.** $f(x,y)={x}^{2}y;{x}^{2}+2{y}^{2}=6$

**2.** $f(x,y,z)=xyz,{x}^{2}+2{y}^{2}+3{z}^{2}=6$

**Solution.** maximum: $2\frac{\sqrt{3}}{3},$ minimum: $\frac{-2\sqrt{3}}{3}$

**3.** $f(x,y)=xy;4{x}^{2}+8{y}^{2}=16$

**4.** $f(x,y)=4{x}^{3}+{y}^{2};2{x}^{2}+{y}^{2}=1$

**Solution.** maximum: $(\frac{\sqrt{2}}{2},0,\sqrt{2}),$ minimum: $(\frac{-\sqrt{2}}{2},0,-\sqrt{2})$

**5.** $f(x,y,z)={x}^{2}+{y}^{2}+{z}^{2},{x}^{4}+{y}^{4}+{z}^{4}=1$

**6.** $f(x,y,z)=yz+xy,xy=1,{y}^{2}+{z}^{2}=1$

**Solution.** maximum: $\frac{3}{2},$ minimum = $\frac{1}{2}$

**7.** $f(x,y)={x}^{2}+{y}^{2},{(x-1)}^{2}+4{y}^{2}=4$

**8.** $f(x,y)=4xy,\frac{{x}^{2}}{9}+\frac{{y}^{2}}{16}=1$

**Solution.** maxima: $f(\frac{3\sqrt{2}}{2},2\sqrt{2})=24,$ $f(-\frac{3\sqrt{2}}{2},-2\sqrt{2})=24;$ minima: $f(-\frac{3\sqrt{2}}{2},2\sqrt{2})=-24,$ $f(\frac{3\sqrt{2}}{2},-2\sqrt{2})=-24$

**9.** $f(x,y,z)=x+y+z,\frac{1}{x}+\frac{1}{y}+\frac{1}{z}=1$

**10.** $f(x,y,z)=x+3y-z,{x}^{2}+{y}^{2}+{z}^{2}=4$

**Solution.** maximum: $2\sqrt{11}$ at $f(\frac{2}{\sqrt{11}},\frac{6}{\sqrt{11}},\frac{-2}{\sqrt{11}});$ minimum: $-2\sqrt{11}$ at $f(\frac{-2}{\sqrt{11}},\frac{-6}{\sqrt{11}},\frac{2}{\sqrt{11}})$

**11.** $f(x,y,z)={x}^{2}+{y}^{2}+{z}^{2},xyz=4$

**12.** Minimize $f(x,y)={x}^{2}+{y}^{2}$ on the hyperbola $xy=1.$

**Solution.** $2.0$

**13.** Minimize $f(x,y)=xy$ on the ellipse ${b}^{2}{x}^{2}+{a}^{2}{y}^{2}={a}^{2}{b}^{2}.$

**14.** Maximize $f(x,y,z)=2x+3y+5z$ on the sphere ${x}^{2}+{y}^{2}+{z}^{2}=19.$

**Solution.** $19\sqrt{2}$

**15.** Maximize $\begin{matrix}f(x,y)={x}^{2}-{y}^{2};x>0,y>0;\\g(x,y)=y-{x}^{2}=0\end{matrix}$

**16.** The curve ${x}^{3}-{y}^{3}=1$ is asymptotic to the line $y=x.$ Find the point(s) on the curve ${x}^{3}-{y}^{3}=1$ farthest from the line $y=x.$

**Solution.** $(\frac{1}{\sqrt[3]{2}},\frac{-1}{\sqrt[3]{2}})$

**17.** Maximize $U(x,y)=8{x}^{4\text{/}5}{y}^{1\text{/}5};4x+2y=12$

**18.** Minimize $f(x,y)={x}^{2}+{y}^{2},x+2y-5=0.$

**Solution.** $f(1,2)=5$

**19.** Maximize $f(x,y)=\sqrt{6-{x}^{2}-{y}^{2}},x+y-2=0.$

**20.** Minimize $f(x,y,z)={x}^{2}+{y}^{2}+{z}^{2},x+y+z=1.$

**Solution.** $f(\frac{1}{3},\frac{1}{3},\frac{1}{3})=\frac{1}{3}$

**21.** Minimize $f(x,y)={x}^{2}-{y}^{2}$ subject to the constraint $x-2y+6=0.$

**22.** Minimize $f(x,y,z)={x}^{2}+{y}^{2}+{z}^{2}$ when $x+y+z=9$ and $x+2y+3z=20.$

**Solution.** minimum: $f(2,3,4)=29$

For the next group of exercises, use the method of Lagrange multipliers to solve the following applied problems.

**23.** A pentagon is formed by placing an isosceles triangle on a rectangle, as shown in the diagram. If the perimeter of the pentagon is $10$ in., find the lengths of the sides of the pentagon that will maximize the area of the pentagon.

![A rectangle with an isosceles triangle on top. The side of the isosceles triangle with the two equal angles of size θ overlaps the top length of the rectangle.](images/CNX_Calc_Figure_14_08_201.jpg)

**24.** A rectangular box without a top (a topless box) is to be made from $12$ ft² of cardboard. Find the maximum volume of such a box.

**Solution.** The maximum volume is $4$ ft³. The dimensions are $1\;\times \;2\;\times \;2$ ft.

**25.** Find the minimum and maximum distances between the ellipse ${x}^{2}+xy+2{y}^{2}=1$ and the origin.

**26.** Find the point on the surface ${x}^{2}-2xy+{y}^{2}-x+y=0$ closest to the point $(1,2,-3).$

**Solution.** The point on the surface ${x}^{2}-2xy+{y}^{2}-x+y=0$ closest to the point $(1,2,-3)$ is $\left( \frac{3}{2},\frac{3}{2},-3 \right)$.

**27.** Show that, of all the triangles inscribed in a circle of radius $R$ (see diagram), the equilateral triangle has the largest perimeter.

![A circle with an equilateral triangle drawn inside of it such that each vertex of the triangle touches the circle.](images/CNX_Calc_Figure_14_08_202.jpg)

**28.** Find the minimum distance from point $(0,1)$ to the parabola ${x}^{2}=4y.$

**Solution.** $1.0$

**29.** Find the minimum distance from the parabola $y={x}^{2}$ to point $(0,3).$

**30.** Find the minimum distance from the plane $x+y+z=1$ to point $(2,1,1).$

**Solution.** $\sqrt{3}$

**31.** A large container in the shape of a rectangular solid must have a volume of $480$ m³. The bottom of the container costs `$`5/m² to construct whereas the top and sides cost `$`3/m² to construct. Use Lagrange multipliers to find the dimensions of the container of this size that has the minimum cost.

**32.** Find the point on the line $y=2x+3$ that is closest to point $(4,2).$

**Solution.** $(\frac{2}{5},\frac{19}{5})$

**33.** Find the point on the plane $4x+3y+z=2$ that is closest to the point $(1,-1,1).$

**34.** Find the maximum value of $f(x,y)=\sin  \;x\;\sin  \;y,$ where $x\;\text{and}\;y$ denote the acute angles of a right triangle. Draw the contours of the function using a CAS.

**Solution.** $\frac{1}{2}$

![An alternating series of hills and holes of amplitude 1 across xyz space.](images/CNX_Calc_Figure_14_08_203.jpg)

**35.** A rectangular solid is contained within a tetrahedron with vertices at

$(1,0,0),(0,1,0),(0,0,1),$ and the origin. The base of the box has dimensions $x,y,$ and the height of the box is $z.$ If the sum of $x,y,\;\text{and}\;z$ is 1.0, find the dimensions that maximizes the volume of the rectangular solid.

**36.** **[T]** By investing *x* units of labor and *y* units of capital, a watch manufacturer can produce $P(x,y)=50{x}^{0.4}{y}^{0.6}$ watches. Find the maximum number of watches that can be produced on a budget of `$`$20,000$ if labor costs `$`100/unit and capital costs `$`200/unit. Use a CAS to sketch a contour plot of the function.

**Solution.** Roughly 3365 watches at the critical point $(80,60)$

![A series of curves in the first quadrant, with the first starting near (2, 120), decreasing sharply to near (20, 20), and then decreasing slowly to (120, 5). The next curve starts near (10, 120), decreases sharply to near (40, 40), and then decreases slowly to (120, 20). The next curve starts near (20, 120), decreases sharply to near (60, 60), and then decreases slowly to (120, 40). The next curve starts near (40, 120), decreases to near (80, 80), and then decreases a little slowly to (120, 60). The last curve starts near (60, 120) and decreases rather evenly through (100, 100) to (120, 90).](images/CNX_Calc_Figure_14_08_204.jpg)

### Chapter Review Exercises

For the following exercises, determine whether the statement is *true or false*. Justify your answer with a proof or a counterexample.

**1.** The domain of $f(x,y)={x}^{3}{\sin  }^{-1}(y)$ is $x=$ all real numbers, and $-pi\le y\le pi.$

**2.** If the function $f(x,y)$ and all its second derivatives are continuous everywhere, then ${f}_{xy}={f}_{yx}.$

**Solution.** True, by Clairaut’s theorem

**3.** The linear approximation to the function of $f(x,y)=5{x}^{2}+x\;\tan  (y)$ at $(2,pi)$ is given by $L(x,y)=22+21(x-2)+(y-pi).$

**4.** $(\frac{3}{4},\frac{9}{16})$ is a critical point of $g(x,y)=4{x}^{3}-2{x}^{2}y+{y}^{2}-2.$

**Solution.** False

For the following exercises, sketch the function in one graph and, in a second, sketch several level curves.

**5.** $f(x,y)={e}^{-({x}^{2}+2{y}^{2})}.$

**6.** $f(x,y)=x+4{y}^{2}.$

**Solution.** Answers may vary

For the following exercises, evaluate the following limits, if they exist. If they do not exist, prove it.

**7.** $\lim_{(x,y)\to (1,1)}\frac{4xy}{x-2{y}^{2}}$

**8.** $\lim_{(x,y)\to (0,0)}\frac{4xy}{x-2{y}^{2}}$

**Solution.** Does not exist

For the following exercises, find the largest region of continuity for the function.

**9.** $f(x,y)={x}^{3}{\sin  }^{-1}(y)$

**10.** $g(x,y)=\ln  (4-{x}^{2}-{y}^{2})$

**Solution.** Continuous at all points on the $x,y\text{-plane,}$ except where ${x}^{2}+{y}^{2}>4.$

For the following exercises, find all first derivatives, full or partial, as appropriate.

**11.** $f(x,y)=\sqrt{{x}^{2}-{y}^{2}}$

**12.** $u(x,y)={x}^{4}-3xy+1,x=2t,y={t}^{3}$

**Solution.** $\frac{\partial u}{\partial x}=4{x}^{3}-3y,\frac{\partial u}{\partial y}=-3x,\frac{dx}{dt}=2,\frac{dy}{dt}=3{t}^{2},\frac{du}{dt}=40{t}^{3}$

For the following exercises, find all second partial derivatives.

**13.** $g(t,x)=3{t}^{2}-\sin  (x+t)$

**14.** $h(x,y,z)=\frac{{x}^{3}{e}^{2y}}{z}$

**Solution.** ${h}_{xx}(x,y,z)=\frac{6x{e}^{2y}}{z},$ ${h}_{xy}(x,y,z)=\frac{6{x}^{2}{e}^{2y}}{z},$ ${h}_{xz}(x,y,z)=-\frac{3{x}^{2}{e}^{2y}}{{z}^{2}},$ ${h}_{yx}(x,y,z)=\frac{6{x}^{2}{e}^{2y}}{z},$ ${h}_{yy}(x,y,z)=\frac{4{x}^{3}{e}^{2y}}{z},$ ${h}_{yz}(x,y,z)=-\frac{2{x}^{3}{e}^{2y}}{{z}^{2}},$ ${h}_{zx}(x,y,z)=-\frac{3{x}^{2}{e}^{2y}}{{z}^{2}},$ ${h}_{zy}(x,y,z)=-\frac{2{x}^{3}{e}^{2y}}{{z}^{2}},$ ${h}_{zz}(x,y,z)=\frac{2{x}^{3}{e}^{2y}}{{z}^{3}}$

For the following exercises, find an equation of the tangent plane to the specified surface at the given point.

**15.** $z={x}^{3}-2{y}^{2}+y-1$ at point $(1,1,-1)$

**16.** $z={e}^{x}+\frac{2}{y}$ at point $(0,1,3)$

**Solution.** $z=x-2y+5$

**17.** Approximate $f(x,y)={e}^{{x}^{2}}+\sqrt{y}$ at $(0.1,9.1).$ Write down your linear approximation function $L(x,y).$ How accurate is the approximation to the exact answer, rounded to four digits?

**18.** Find the differential $dz$ of $h(x,y)=4{x}^{2}+2xy-3y$ and approximate $\Delta z$ at the point $(1,-2).$ Let $\Delta x=0.1$ and $\Delta y=0.01.$

**Solution.** $dz=4dx-dy,$ $dz(0.1,0.01)=0.39,$ $\Delta z=0.432$

**19.** Find the directional derivative of $f(x,y)={x}^{2}+6xy-{y}^{2}$ in the direction $\text{v}=\mathbf{i}+4\mathbf{j}.$

**20.** Find the maximal directional derivative magnitude and direction for the function $f(x,y)={x}^{3}+2xy-\cos  (piy)$ at point $(3,0).$

**Solution.** $3\sqrt{85},\langle 27,6\rangle$

For the following exercises, find the gradient.

**21.** $c(x,t)=e{(t-x)}^{2}+3\;\cos  (t)$

**22.** $f(x,y)=\frac{\sqrt{x}+{y}^{2}}{xy}$

**Solution.** $\nabla f(x,y)=-\frac{\sqrt{x}+2{y}^{2}}{2{x}^{2}y}\text{i}+(\frac{1}{x}-\frac{1}{\sqrt{x}{y}^{2}})\text{j}$

For the following exercises, find and classify the critical points.

**23.** $z={x}^{3}-xy+{y}^{2}-1$

For the following exercises, use Lagrange multipliers to find the maximum and minimum values for the functions with the given constraints.

**24.** $f(x,y)={x}^{2}y,{x}^{2}+{y}^{2}=4$

**Solution.** maximum: $\frac{16}{3\sqrt{3}},$ minimum: $-\frac{16}{3\sqrt{3}}$

**25.** $f(x,y)={x}^{2}-{y}^{2},x+6y=4$

**26.** A machinist is constructing a right circular cone out of a block of aluminum. The machine gives an error of $5\%$ in height and $2\%$ in radius. Find the maximum error in the volume of the cone if the machinist creates a cone of height $6$ cm and radius $2$ cm.

**Solution.** $2.3228$ cm³

**27.** A trash compactor is in the shape of a cuboid. Assume the trash compactor is filled with incompressible liquid. The length and width are decreasing at rates of $2$ ft/sec and $3$ ft/sec, respectively. Find the rate at which the liquid level is rising when the length is $14$ ft, the width is $10$ ft, and the height is $4$ ft.

### Key Terms

- **constraint** — an inequality or equation involving one or more variables that is used in an optimization problem; the constraint enforces a limit on the possible solutions for the problem
- **Lagrange multiplier** — the constant (or constants) used in the method of Lagrange multipliers; in the case of one constant, it is represented by the variable $lambda$
- **method of Lagrange multipliers** — a method of solving an optimization problem subject to one or more constraints
- **objective function** — the function that is to be maximized or minimized in an optimization problem
- **optimization problem** — calculation of a maximum or minimum value of a function of several variables, often using Lagrange multipliers

