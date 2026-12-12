# Chapter 6. Applications of Integration

## 6.0. Introduction


![Hoover Dam is one of the United States’ iconic landmarks, and provides irrigation and hydroelectric power for millions of people in the southwest United States. (credit: modification of work by Lynn Betts, Wikimedia)](images/CNX_Calc_Figure_06_00_001.jpg)

The Hoover Dam is an engineering marvel. When Lake Mead, the reservoir behind the dam, is full, the dam withstands a great deal of force. However, water levels in the lake vary considerably as a result of droughts and varying water demands. Later in this chapter, we use definite integrals to calculate the force exerted on the dam when the reservoir is full and we examine how changing water levels affect that force (see [Section 6.5](chapter_06.md#65-physical-applications)).

Hydrostatic force is only one of the many applications of definite integrals we explore in this chapter. From geometric applications such as surface area and volume, to physical applications such as mass and work, to growth and decay models, definite integrals are a powerful tool to help us understand and model the world around us.


## 6.1. Areas between Curves


**Learning Objectives.**

- Determine the area of a region between two curves by integrating with respect to the independent variable.
- Find the area of a compound region.
- Determine the area of a region between two curves by integrating with respect to the dependent variable.

In Introduction to Integration, we developed the concept of the definite integral to calculate the area below a curve on a given interval. In this section, we expand that idea to calculate the area of more complex regions. We start by finding the area between two curves that are functions of $x,$ beginning with the simple case in which one function value is always greater than the other. We then look at cases when the graphs of the functions cross. Last, we consider how to calculate the area between two curves that are functions of $y.$

### Area of a Region between Two Curves

Let $f(x)$ and $g(x)$ be continuous functions over an interval $[a,b]$ such that $f(x)\ge g(x)$ on $[a,b].$ We want to find the area between the graphs of the functions, as shown in the following figure.

![The area between the graphs of two functions, $f(x)$ and $g(x),$ on the interval $(a,b).$](images/CNX_Calc_Figure_06_01_001.jpg)

As we did before, we are going to partition the interval on the $x\text{-axis}$ and approximate the area between the graphs of the functions with rectangles. So, for $i=0,1,2\text{,}\dots ,n,$ let $P=\{{x}_{i}\}$ be a regular partition of $[a,b].$ Then, for $i=1,2\text{,}\dots ,n,$ choose a point ${x}_{i}^{*}\in [{x}_{i-1},{x}_{i}],$ and on each interval $[{x}_{i-1},{x}_{i}]$ construct a rectangle that extends vertically from $g({x}_{i}^{*})$ to $f({x}_{i}^{*}).$ Figure 6.2(a) shows the rectangles when ${x}_{i}^{*}$ is selected to be the left endpoint of the interval and $n=10.$ Figure 6.2(b) shows a representative rectangle in detail.

> Use this [calculator](http://www.openstax.org/l/20_CurveCalc) to learn more about the areas between two curves.

![(a)We can approximate the area between the graphs of two functions, $f(x)$ and $g(x),$ with rectangles. (b) The area of a typical rectangle goes from one curve to the other.](images/CNX_Calc_Figure_06_01_002.jpg)

The height of each individual rectangle is $f({x}_{i}^{*})-g({x}_{i}^{*})$ and the width of each rectangle is $\Delta x.$ Adding the areas of all the rectangles, we see that the area between the curves is approximated by

$$A\approx \sum_{i=1}^{n}[f({x}_{i}^{*})-g({x}_{i}^{*})]\Delta x.$$

This is a Riemann sum, so we take the limit as $n\to \infty$ and we get

$$A=\lim_{n\to \infty }\sum_{i=1}^{n}[f({x}_{i}^{*})-g({x}_{i}^{*})]\Delta x={\int }_{a}^{b}[f(x)-g(x)]dx.$$

These findings are summarized in the following theorem.

> **Finding the Area between Two Curves.** Let $f(x)$ and $g(x)$ be continuous functions such that $f(x)\ge g(x)$ over an interval $[a,b].$ Let $R$ denote the region bounded above by the graph of $f(x),$ below by the graph of $g(x),$ and on the left and right by the lines $x=a$ and $x=b,$ respectively. Then, the area of $R$ is given by
> $$A={\int }_{a}^{b}[f(x)-g(x)]dx.$$

We apply this theorem in the following example.

**Example 6.1.** *Finding the Area of a Region between Two Curves 1.* If *R* is the region bounded above by the graph of the function $f(x)=x+4$ and below by the graph of the function $g(x)=3-\frac{x}{2}$ over the interval $[1,4],$ find the area of region $R.$

**Solution.** The region is depicted in the following figure.

![A region between two curves is shown where one curve is always greater than the other.](images/CNX_Calc_Figure_06_01_003.jpg)

We have

$$\begin{matrix}A & ={\int }_{a}^{b}[f(x)-g(x)]dx\\ & ={\int }_{1}^{4}[(x+4)-(3-\frac{x}{2})]dx={\int }_{1}^{4}[\frac{3x}{2}+1]dx\\ & ={[\frac{3{x}^{2}}{4}+x]\;|}_{1}^{4}=(16-\frac{7}{4})=\frac{57}{4}.\end{matrix}$$

The area of the region is $\frac{57}{4}\;{\text{units}}^{2}.$

**Checkpoint 6.1.** If $R$ is the region bounded by the graphs of the functions $f(x)=\frac{x}{2}+5$ and $g(x)=x+\frac{1}{2}$ over the interval $[1,5],$ find the area of region $R.$

**Solution.** $12$ units²

**Hint.** Graph the functions to determine which function’s graph forms the upper bound and which forms the lower bound, then follow the process used in Example 6.1.

In Example 6.1, we defined the interval of interest as part of the problem statement. Quite often, though, we want to define our interval of interest based on where the graphs of the two functions intersect. This is illustrated in the following example.

**Example 6.2.** *Finding the Area of a Region between Two Curves 2.* If $R$ is the region bounded above by the graph of the function $f(x)=9-{(x\text{/}2)}^{2}$ and below by the graph of the function $g(x)=6-x,$ find the area of region $R.$

**Solution.** The region is depicted in the following figure.

![This graph shows the region below the graph of $f(x)$ and above the graph of $g(x).$](images/CNX_Calc_Figure_06_01_004.jpg)

We first need to compute where the graphs of the functions intersect. Setting $f(x)=g(x),$ we get

$$\begin{matrix}f(x) & = & g(x)\\\\9-{(\frac{x}{2})}^{2} & = & 6-x\\9-\frac{{x}^{2}}{4} & = & 6-x\\36-{x}^{2} & = & 24-4x\\{x}^{2}-4x-12 & = & 0\\(x-6)(x+2) & = & 0.\end{matrix}$$

The graphs of the functions intersect when $x=6$ or $x=-2,$ so we want to integrate from $-2$ to $6.$ Since $f(x)\ge g(x)$ for $-2\le x\le 6,$ we obtain

$$\begin{matrix}A & ={\int }_{a}^{b}[f(x)-g(x)]dx\\ & ={\int }_{-2}^{6}[9-{(\frac{x}{2})}^{2}-(6-x)]dx={\int }_{-2}^{6}[3-\frac{{x}^{2}}{4}+x]dx\\ & ={[3x-\frac{{x}^{3}}{12}+\frac{{x}^{2}}{2}]\;|}_{-2}^{6}=\frac{64}{3}.\end{matrix}$$

The area of the region is $64\text{/}3$ units².

**Checkpoint 6.2.** If *R* is the region bounded above by the graph of the function $f(x)=x$ and below by the graph of the function $g(x)={x}^{4},$ find the area of region $R.$

**Solution.** $\frac{3}{10}$ unit²

**Hint.** Use the process from Example 6.2.

### Areas of Compound Regions

So far, we have required $f(x)\ge g(x)$ over the entire interval of interest, but what if we want to look at regions bounded by the graphs of functions that cross one another? In that case, we modify the process we just developed by using the absolute value function.

> **Finding the Area of a Region between Curves That Cross.** Let $f(x)$ and $g(x)$ be continuous functions over an interval $[a,b].$ Let $R$ denote the region between the graphs of $f(x)$ and $g(x),$ and be bounded on the left and right by the lines $x=a$ and $x=b,$ respectively. Then, the area of $R$ is given by
> $$A={\int }_{a}^{b}|f(x)-g(x)|dx.$$

In practice, applying this theorem requires us to break up the interval $[a,b]$ and evaluate several integrals, depending on which of the function values is greater over a given part of the interval. We study this process in the following example.

**Example 6.3.** *Finding the Area of a Region Bounded by Functions That Cross.* If *R* is the region between the graphs of the functions $f(x)=\sin  \;x$ and $g(x)=\cos  \;x$ over the interval $[0,pi],$ find the area of region $R.$

**Solution.** The region is depicted in the following figure.

![The region between two curves can be broken into two sub-regions.](images/CNX_Calc_Figure_06_01_005.jpg)

The graphs of the functions intersect at $x=pi\text{/}4.$ For $x\in [0,pi\text{/}4],$ $\cos  \;x\ge \sin  \;x,$ so

$$|f(x)-g(x)|=|\sin  \;x-\cos  \;x|=\cos  \;x-\sin  \;x.$$

On the other hand, for $x\in [pi\text{/}4,pi],$ $\sin  \;x\ge \cos  \;x,$ so

$$|f(x)-g(x)|=|\sin  \;x-\cos  \;x|=\sin  \;x-\cos  \;x.$$

Then

$$\begin{matrix}A & ={\int }_{a}^{b}|f(x)-g(x)|dx\\ & ={\int }_{0}^{pi}|\sin  \;x-\cos  \;x|dx={\int }_{0}^{pi\text{/}4}(\cos  \;x-\sin  \;x)dx+{\int }_{pi\text{/}4}^{pi}(\sin  \;x-\cos  \;x)dx\\ & ={[\sin  \;x+\cos  \;x]\;|}_{0}^{pi\text{/}4}+{[-\cos  \;x-\sin  \;x]\;|}_{pi\text{/}4}^{pi}\\ & =(\sqrt{2}-1)+(1+\sqrt{2})=2\sqrt{2}.\end{matrix}$$

The area of the region is $2\sqrt{2}$ units².

**Checkpoint 6.3.** If *R* is the region between the graphs of the functions $f(x)=\sin  \;x$ and $g(x)=\cos  \;x$ over the interval $[pi\text{/}2,2pi],$ find the area of region $R.$

**Solution.** $2+2\sqrt{2}$ units²

**Hint.** The two curves intersect at $x=(5pi)\text{/}4.$

**Example 6.4.** *Finding the Area of a Complex Region.* Consider the region depicted in Figure 6.6. Find the area of $R.$

![Two integrals are required to calculate the area of this region.](images/CNX_Calc_Figure_06_01_006.jpg)

**Solution.** As with Example 6.3, we need to divide the interval into two pieces. The graphs of the functions intersect at $x=1$ (set $f(x)=g(x)$ and solve for *x*), so we evaluate two separate integrals: one over the interval $[0,1]$ and one over the interval $[1,2].$

Over the interval $[0,1],$ the region is bounded above by $f(x)={x}^{2}$ and below by the *x*-axis, so we have

$${A}_{1}={\int }_{0}^{1}{x}^{2}dx={\frac{{x}^{3}}{3}\;|}_{0}^{1}=\frac{1}{3}.$$

Over the interval $[1,2],$ the region is bounded above by $g(x)=2-x$ and below by the $x\text{-axis,}$ so we have

$${A}_{2}={\int }_{1}^{2}(2-x)dx={[2x-\frac{{x}^{2}}{2}]\;|}_{1}^{2}=\frac{1}{2}.$$

Adding these areas together, we obtain

$$A={A}_{1}+{A}_{2}=\frac{1}{3}+\frac{1}{2}=\frac{5}{6}.$$

The area of the region is $5\text{/}6$ units².

**Checkpoint 6.4.** Consider the region depicted in the following figure. Find the area of $R.$

![This figure is has two graphs in the first quadrant. They are the functions f(x) = squareroot of x and g(x)= 3/2 – x/2. In between these graphs is a shaded region, bounded to the left by f(x) and to the right by g(x). All of which is above the x-axis. The shaded area is between x=0 and x=3.](images/CNX_Calc_Figure_06_01_007.jpg)

**Solution.** $\frac{5}{3}$ units²

**Hint.** The two curves intersect at $x=1.$

### Regions Defined with Respect to *y*

In Example 6.4, we had to evaluate two separate integrals to calculate the area of the region. However, there is another approach that requires only one integral. What if we treat the curves as functions of $y,$ instead of as functions of $x?$ Review Figure 6.6. Note that the left graph, shown in red, is represented by the function $y=f(x)={x}^{2}.$ We could just as easily solve this for $x$ and represent the curve by the function $x=v(y)=\sqrt{y}.$ (Note that $x=-\sqrt{y}$ is also a valid representation of the function $y=f(x)={x}^{2}$ as a function of $y.$ However, based on the graph, it is clear we are interested in the positive square root.) Similarly, the right graph is represented by the function $y=g(x)=2-x,$ but could just as easily be represented by the function $x=u(y)=2-y.$ When the graphs are represented as functions of $y,$ we see the region is bounded on the left by the graph of one function and on the right by the graph of the other function. Therefore, if we integrate with respect to $y,$ we need to evaluate one integral only. Let’s develop a formula for this type of integration.

Let $u(y)$ and $v(y)$ be continuous functions over an interval $[c,d]$ such that $u(y)\ge v(y)$ for all $y\in [c,d].$ We want to find the area between the graphs of the functions, as shown in the following figure.

![We can find the area between the graphs of two functions, $u(y)$ and $v(y).$](images/CNX_Calc_Figure_06_01_008.jpg)

This time, we are going to partition the interval on the $y\text{-axis}$ and use horizontal rectangles to approximate the area between the functions. So, for $i=0,1,2\text{,}\dots ,n,$ let $Q=\{{y}_{i}\}$ be a regular partition of $[c,d].$ Then, for $i=1,2\text{,}\dots ,n,$ choose a point ${y}_{i}^{*}\in [{y}_{i-1},{y}_{i}],$ then over each interval $[{y}_{i-1},{y}_{i}]$ construct a rectangle that extends horizontally from $v({y}_{i}^{*})$ to $u({y}_{i}^{*}).$ Figure 6.8(a) shows the rectangles when ${y}_{i}^{*}$ is selected to be the lower endpoint of the interval and $n=10.$ Figure 6.8(b) shows a representative rectangle in detail.

![(a) Approximating the area between the graphs of two functions, $u(y)$ and $v(y),$ with rectangles. (b) The area of a typical rectangle.](images/CNX_Calc_Figure_06_01_009.jpg)

The height of each individual rectangle is $\Delta y$ and the width of each rectangle is $u({y}_{i}^{*})-v({y}_{i}^{*}).$ Therefore, the area between the curves is approximately

$$A\approx \sum_{i=1}^{n}[u({y}_{i}^{*})-v({y}_{i}^{*})]\Delta y.$$

This is a Riemann sum, so we take the limit as $n\to \infty ,$ obtaining

$$A=\lim_{n\to \infty }\sum_{i=1}^{n}[u({y}_{i}^{*})-v({y}_{i}^{*})]\Delta y={\int }_{c}^{d}[u(y)-v(y)]dy.$$

These findings are summarized in the following theorem.

> **Finding the Area between Two Curves, Integrating along the *y*-axis.** Let $u(y)$ and $v(y)$ be continuous functions such that $u(y)\ge v(y)$ for all $y\in [c,d].$ Let $R$ denote the region bounded on the right by the graph of $u(y),$ on the left by the graph of $v(y),$ and above and below by the lines $y=d$ and $y=c,$ respectively. Then, the area of $R$ is given by
> $$A={\int }_{c}^{d}[u(y)-v(y)]dy.$$

**Example 6.5.** *Integrating with Respect to *y*.* Let’s revisit Example 6.4, only this time let’s integrate with respect to $y.$ Let $R$ be the region depicted in Figure 6.9. Find the area of $R$ by integrating with respect to $y.$

![The area of region $R$ can be calculated using one integral only when the curves are treated as functions of $y.$](images/CNX_Calc_Figure_06_01_010.jpg)

**Solution.** We must first express the graphs as functions of $y.$ As we saw at the beginning of this section, the curve on the left can be represented by the function $x=v(y)=\sqrt{y},$ and the curve on the right can be represented by the function $x=u(y)=2-y.$

Now we have to determine the limits of integration. The region is bounded below by the *x*-axis, so the lower limit of integration is $y=0.$ The upper limit of integration is determined by the point where the two graphs intersect, which is the point $(1,1),$ so the upper limit of integration is $y=1.$ Thus, we have $[c,d]=[0,1].$

Calculating the area of the region, we get

$$\begin{matrix}A & ={\int }_{c}^{d}[u(y)-v(y)]dy\\ & ={\int }_{0}^{1}[(2-y)-\sqrt{y}]dy={[2y-\frac{{y}^{2}}{2}-\frac{2}{3}{y}^{3\text{/}2}]\;|}_{0}^{1}\\ & =\frac{5}{6}.\end{matrix}$$

The area of the region is $5\text{/}6$ units².

**Checkpoint 6.5.** Let’s revisit the checkpoint associated with Example 6.4, only this time, let’s integrate with respect to $y.$ Let $R$ be the region depicted in the following figure. Find the area of $R$ by integrating with respect to $y.$

![This figure is has two graphs in the first quadrant. They are the functions f(x) = squareroot of x and g(x)= 3/2 – x/2. In between these graphs is a shaded region, bounded to the left by f(x) and to the right by g(x). All of which is above the x-axis. The shaded area is between x=0 and x=3.](images/CNX_Calc_Figure_06_01_011.jpg)

**Solution.** $\frac{5}{3}$ units²

**Hint.** Follow the process from the previous example.

### Key Concepts

- Just as definite integrals can be used to find the area under a curve, they can also be used to find the area between two curves.
- To find the area between two curves defined by functions, integrate the difference of the functions.
- If the graphs of the functions cross, or if the region is complex, use the absolute value of the difference of the functions. In this case, it may be necessary to evaluate two or more integrals and add the results to find the area of the region.
- Sometimes it can be easier to integrate with respect to *y* to find the area. The principles are the same regardless of which variable is used as the variable of integration.

### Key Equations

|  |  |
|---|---|
| **Area between two curves, integrating on the *x*-axis** | $A={\int }_{a}^{b}[f(x)-g(x)]dx$ |
| **Area between two curves, integrating on the *y*-axis** | $A={\int }_{c}^{d}[u(y)-v(y)]dy$ |

### Exercises

For the following exercises, determine the area of the region between the two curves in the given figure by integrating over the $x\text{-axis}\text{.}$

**1.** $y={x}^{2}-3\;\text{and}\;y=1$

![This figure is has two graphs. They are the functions f(x) = x^2-3and g(x)=1. In between these graphs is a shaded region, bounded above by g(x) and below by f(x). The shaded area is between x=-2 and x=2.](images/CNX_Calc_Figure_06_01_201.jpg)

**Solution.** $\frac{32}{3}$

**2.** $y={x}^{2}\;\text{and}\;y=3x+4$

![This figure is has two graphs. They are the functions f(x) = x^2 and g(x)= 3x+4. In between these graphs is a shaded region, bounded above by g(x) and below by g(x).](images/CNX_Calc_Figure_06_01_202.jpg)

For the following exercises, split the region between the two curves into two smaller regions, then determine the area by integrating over the $x\text{-axis}.$ Note that you will have two integrals to solve.

**3.** $y={x}^{3}$ and $y={x}^{2}+x$

![This figure is has two graphs. They are the functions f(x) = x^3 and g(x)= x^2+x. These graphs intersect twice. The regions between the intersections are shaded. The first region is bounded above by f(x) and below by g(x). The second region is bounded above by g(x) and below by f(x).](images/CNX_Calc_Figure_06_01_203.jpg)

**Solution.** $\frac{13}{12}$

**4.** $y=\cos  \;theta$ and $y=0.5,$ for $0\le theta\le pi$

![This figure is has two graphs. They are the functions f(theta) = cos(theta) and g(theta)= 0.5. These graphs intersect twice. The regions between the intersections are shaded. The first region is bounded above by f(theta) and below by g(theta). The second region is bounded above by g(theta) and below by f(theta).](images/CNX_Calc_Figure_06_01_204.jpg)

For the following exercises, determine the area of the region between the two curves by integrating over the $y\text{-axis}.$

**5.** $x={y}^{2}\;\text{and}\;x=9$

![This figure is has two graphs. They are the equations x=y^2 and x=9. The region between the graphs is shaded. It is horizontal, between the y-axis and the line x=9.](images/CNX_Calc_Figure_06_01_205.jpg)

**Solution.** $36$

**6.** $y=x\;\text{and}\;x={y}^{2}$

![This figure is has two graphs. They are the equations y=x and x=y^2. The region between the graphs is shaded, bounded above by x=y^2 and below by y=x.](images/CNX_Calc_Figure_06_01_206.jpg)

For the following exercises, graph the equations and shade the area of the region between the curves. Determine its area by integrating over the $x\text{-axis}.$

**7.** $y={x}^{2}\;\text{and}\;y=-{x}^{2}+18x$

**Solution.**

![This figure is has two graphs. They are the functions f(x)=x^2 and g(x)=-x^2+18x. The region between the graphs is shaded, bounded above by g(x) and below by f(x). It is in the first quadrant.](images/CNX_Calc_Figure_06_01_207.jpg)

243 square units

**8.** $y=\frac{1}{x},y=\frac{1}{{x}^{2}},\;\text{and}\;x=3$

**9.** $y=\cos  \;x$ and $y={\cos  }^{2}x$ on $x=[-pi,pi]$

**Solution.**

![This figure is has two graphs. They are the functions y=cos(x) and y=cos^2(x). The graphs are periodic and resemble waves. There are four regions created by intersections of the curves. The areas are shaded.](images/CNX_Calc_Figure_06_01_209.jpg)

4

**10.** $y={e}^{x},y={e}^{2x-1},\;\text{and}\;x=0$

**11.** $y={e}^{x},y={e}^{-x},x=-1\;\text{and}\;x=1$

**Solution.**

![This figure is has two graphs. They are the functions f(x)=e^x and g(x)=e^-x. There are two shaded regions. In the second quadrant the region is bounded by x=-1, g(x) above and f(x) below. The second region is in the first quadrant and is bounded by f(x) above, g(x) below, and x=1.](images/CNX_Calc_Figure_06_01_211.jpg)

$\frac{2{(e-1)}^{2}}{e}$

**12.** $y=e,y={e}^{x},\;\text{and}\;y={e}^{-x}$

**13.** $y=|x|\;\text{and}\;y={x}^{2}$

**Solution.**

![This figure is has two graphs. They are the functions f(x)=x^2 and g(x)=absolute value of x. There are two shaded regions. The first region is in the second quadrant and is between g(x) above and f(x) below. The second region is in the first quadrant and is bounded above by g(x) and below by f(x).](images/CNX_Calc_Figure_06_01_213.jpg)

$\frac{1}{3}$

For the following exercises, graph the equations and shade the area of the region between the curves. If necessary, break the region into sub-regions to determine its entire area.

**14.** $y=\sin  (pix),y=2x,\;\text{and}\;x>0$

**15.** $y=12-x,y=\sqrt{x},\;\text{and}\;y=1$

**Solution.**

![This figure is has three graphs. They are the functions f(x)=squareroot of x, y=12-x, and y=1. The region between the graphs is shaded, bounded above and to the left by f(x), above and to the right by the line y=12-x, and below by the line y=1. It is in the first quadrant.](images/CNX_Calc_Figure_06_01_215.jpg)

$\frac{34}{3}$

**16.** $y=\sin  \;x$ and $y=\cos  \;x$ over $x=[-pi,pi]$

**17.** $y={x}^{3}\;\text{and}\;y={x}^{2}-2x$ over $x=[-1,1]$

**Solution.**

![This figure is has two graphs. They are the functions f(x)=x^3 and g(x)=x^2-2x. There are two shaded regions between the graphs. The first region is bounded to the left by the line x=-2, above by g(x) and below by f(x). The second region is bounded above by f(x), below by g(x) and to the right by the line x=2.](images/CNX_Calc_Figure_06_01_217.jpg)

$\frac{5}{2}$

**18.** $y={x}^{2}+9\;\text{and}\;y=10+2x$ over $x=[-1,3]$

**19.** $y={x}^{3}+3x$ and $y=4x$

**Solution.**

![This figure is has two graphs. They are the functions f(x)=x^3+3x and g(x)=4x. There are two shaded regions between the graphs. The first region is bounded above by f(x) and below by g(x). The second region is bounded above by g(x), below by f(x).](images/CNX_Calc_Figure_06_01_219.jpg)

$\frac{1}{2}$

For the following exercises, graph the equations and shade the area of the region between the curves. Determine its area by integrating over the $y\text{-axis}.$

**20.** $x={y}^{3}\;\text{and}\;x=3y-2$

**21.** $x=2y\;\text{and}\;x={y}^{3}-y$

**Solution.**

![This figure is has two graphs. They are the equations x=2y and x=y^3-y. The graphs intersect in the third quadrant and again in the first quadrant forming two closed regions in between them.](images/CNX_Calc_Figure_06_01_221.jpg)

$\frac{9}{2}$

**22.** $x=-3+{y}^{2}\;\text{and}\;x=y-{y}^{2}$

**23.** ${y}^{2}=x\;\text{and}\;x=y+2$

**Solution.**

![This figure is has two graphs. They are the equations x=y+2 and y^2=x. The graphs intersect, forming a region in between them](images/CNX_Calc_Figure_06_01_223.jpg)

$\frac{9}{2}$

**24.** $x=|y|\;\text{and}\;2x=-{y}^{2}+2$

**25.** $x=\sin  \;y,x=\cos  (2y),y=pi\text{/}2,\text{and}\;y=-pi\text{/}2$

**Solution.**

![This figure is has two graphs. They are the equations x=cos(y) and x=sin(y). The graphs intersect, forming two regions bounded above by the line y=pi/2 and below by the line y=-pi/2.](images/CNX_Calc_Figure_06_01_225.jpg)

$\frac{3\sqrt{3}}{2}$

For the following exercises, graph the equations and shade the area of the region between the curves. Determine its area by integrating over the *x*-axis or *y*-axis, whichever seems more convenient.

**26.** $x={y}^{4}\text{and}\;x={y}^{5}$

**27.** $y=x{e}^{x},y={e}^{x},x=0,\;\text{and}\;x=1$

**Solution.**

![This figure is has two graphs. They are the equations y=xe^x and y=e^x. The graphs intersect, forming a region in between them in the first quadrant.](images/CNX_Calc_Figure_06_01_227.jpg)

$e-2$

**28.** $y={x}^{6}\text{and}\;y={x}^{4}$

**29.** $x={y}^{3}+2{y}^{2}+1\;\text{and}\;x=-{y}^{2}+1$

**Solution.**

![This figure is has two graphs. They are the equations x=-y^2+1 and x=y^3+2y^2. The graphs intersect, forming two regions in between them.](images/CNX_Calc_Figure_06_01_229.jpg)

$\frac{27}{4}$

**30.** $y=|x|\;\text{and}\;y={x}^{2}-1$

**31.** $y=4-3x\;\text{and}\;y=\frac{1}{x}$

**Solution.**

![This figure is has two graphs. They are the equations y=4-3x and y=1/x. The graphs intersect, having region between them shaded. The region is in the first quadrant.](images/CNX_Calc_Figure_06_01_231.jpg)

$\frac{4}{3}-\ln  (3)$

**32.** $y=\sin  \;x,x=-pi\text{/}6,x=pi\text{/}6,\text{and}\;y={\cos  }^{3}x$

**33.** $y={x}^{2}-3x+2\;\text{and}\;y={x}^{3}-2{x}^{2}-x+2$

**Solution.**

![This figure is has two graphs. They are the equations y=x^2-3x+2 and y=x^3-2x^2-x+2. The graphs intersect, having region between them shaded.](images/CNX_Calc_Figure_06_01_233.jpg)

$\frac{1}{2}$

**34.** $y=2\;{\cos  }^{3}(3x),y=-1,x=\frac{pi}{4},\;\text{and}\;x=-\frac{pi}{4}$

**35.** $y+{y}^{3}=x\;\text{and}\;2y=x$

**Solution.**

![This figure is has two graphs. They are the equations 2y=x and y+y^3=x. The graphs intersect, forming two regions. The regions are shaded.](images/CNX_Calc_Figure_06_01_235.jpg)

$\frac{1}{2}$

**36.** $y=\sqrt{1-{x}^{2}}\;\text{and}\;y={x}^{2}-1$

**37.** $y={\cos  }^{-1}x,y={\sin  }^{-1}x,x=-1,\;\text{and}\;x=1$

**Solution.**

![This figure is has two graphs. They are the equations y=arccos(x) and y=arcsin (x). The graphs intersect, forming two regions. The first region is bounded to the left by x=-1. The second region is bounded to the right by x=1. Both regions are shaded.](images/CNX_Calc_Figure_06_01_237.jpg)

$-2(\sqrt{2}-pi)$

For the following exercises, find the exact area of the region bounded by the given equations if possible. If you are unable to determine the intersection points analytically, use a calculator to approximate the intersection points with three decimal places and determine the approximate area of the region.

**38.** **[T]** $x={e}^{y}\;\text{and}\;y=x-2$

**39.** **[T]** $y={x}^{2}\;\text{and}\;y=\sqrt{1-{x}^{2}}$

**Solution.** $1.067$

**40.** **[T]** $y=3{x}^{2}+8x+9\;\text{and}\;3y=x+24$

**41.** **[T]** $x=\sqrt{4-{y}^{2}}\;\text{and}\;{y}^{2}=1+{x}^{2}$

**Solution.** $1.605$

**42.** **[T]** ${x}^{2}={y}^{3}\;\text{and}\;x=3y$

**43.** **[T]** $y={\sin  }^{3}x+2,y=\tan  \;x,x=-1.5,\;\text{and}\;x=1.5$

**Solution.** $7.523$

**44.** **[T]** $y=\sqrt{1-{x}^{2}}\;\text{and}\;{y}^{2}={x}^{2}$

**45.** **[T]** $y=\sqrt{1-{x}^{2}}\;\text{and}\;y={x}^{2}+2x+1$

**Solution.** $\frac{3pi-4}{12}$

**46.** **[T]** $x=4-{y}^{2}\;\text{and}\;x=1+3y+{y}^{2}$

**47.** **[T]** $y=\cos  \;x,y={e}^{x},x=-pi,\;\text{and}\;x=0$

**Solution.** $1.429$

**48.** The largest triangle with a base on the $x\text{-axis}$ that fits inside the upper half of the unit circle ${y}^{2}+{x}^{2}=1$ is given by $y=1+x$ and $y=1-x.$ See the following figure. What is the area inside the semicircle but outside the triangle?

![This figure is has the graph of a circle with center at the origin and radius of 1. There is a triangle inscribed with base on the x-axis from -1 to 1 and the third corner at the point y=1.](images/CNX_Calc_Figure_06_01_238.jpg)

**49.** A factory selling cell phones has a marginal cost function $C(x)=0.01{x}^{2}-3x+229,$ where $x$ represents the number of cell phones, $C$ is the marginal cost, in dollars, of selling $x$ phones, and a marginal revenue function given by $R(x)=429-2x$, where $R$ is the revenue, in dollars, earned by selling $x$ cell phonesFind the area between the graphs of these curves and $x=0.$ What does this area represent?

**Solution.** `$`$33,333.33$ total profit for $200$ cell phones sold

**50.** An amusement park has a marginal cost function $C(x)=1000{e}^{-x}+5,$ where $x$ represents the number of tickets sold, and a marginal revenue function given by $R(x)=60-0.1x.$ Find the total profit generated when selling $550$ tickets. Use a calculator to determine intersection points, if necessary, to two decimal places.

**51.** The tortoise versus the hare: The speed of the hare is given by the sinusoidal function $H(t)=1-\cos  ((pit)\text{/}2)$ whereas the speed of the tortoise is $T(t) = 0.1032t$ where $t$ is time measured in hours and the speed is measured in miles per hour. Find the area between the curves from time $t=0$ to the first time after one hour when the tortoise and hare are traveling at the same speed. What does it represent? Use a calculator to determine the intersection points, if necessary, accurate to three decimal places.

**Solution.** $3.32$ mi represents how far ahead the hare is from the tortoise

**52.** The tortoise versus the hare: The speed of the hare is given by the sinusoidal function $H(t)=(1\text{/}2)-(1\text{/}2)\cos  (2pit)$ whereas the speed of the tortoise is $T(t)=\sqrt{t},$ where $t$ is time measured in hours and speed is measured in kilometers per hour. If the race is over in $1$ hour, who won the race and by how much? Use a calculator to determine the intersection points, if necessary, accurate to three decimal places.

For the following exercises, find the area between the curves by integrating with respect to $x$ and then with respect to $y.$ Is one method easier than the other? Do you obtain the same answer?

**53.** $y={x}^{2}+2x+1\;\text{and}\;y=-{x}^{2}-3x+4$

**Solution.** $\frac{343}{24}$

**54.** $y={x}^{4}\text{and}\;x={y}^{5}$

**55.** $x={y}^{2}-2\;\text{and}\;x=2y$

**Solution.** $4\sqrt{3}$

For the following exercises, solve using calculus, then check your answer with geometry.

**56.** Determine the equations for the sides of the square that touches the unit circle on all four sides, as seen in the following figure. Find the area between the perimeter of this square and the unit circle. Is there another way to solve this without using calculus?

![This figure is the graph of a circle centered at the origin with radius of 1. There is a circumscribed square around the circle.](images/CNX_Calc_Figure_06_01_239.jpg)

**57.** Find the area between the perimeter of the unit circle and the triangle created from $y=2x+1,y=1-2x$ and $y=-\frac{3}{5},$ as seen in the following figure. Is there a way to solve this without using calculus?

![This figure is the graph of a circle centered at the origin with radius of 1. There are three lines intersecting the circle. The lines intersect the circle at three points to form a triangle within the circle.](images/CNX_Calc_Figure_06_01_240.jpg)

**Solution.** $pi-\frac{32}{25}$


## 6.2. Determining Volumes by Slicing


**Learning Objectives.**

- Determine the volume of a solid by integrating a cross-section (the slicing method).
- Find the volume of a solid of revolution using the disk method.
- Find the volume of a solid of revolution with a cavity using the washer method.

In the preceding section, we used definite integrals to find the area between two curves. In this section, we use definite integrals to find volumes of three-dimensional solids. We consider three approaches—slicing, disks, and washers—for finding these volumes, depending on the characteristics of the solid.

### Volume and the Slicing Method

Just as area is the numerical measure of a two-dimensional region, volume is the numerical measure of a three-dimensional solid. Most of us have computed volumes of solids by using basic geometric formulas. The volume of a rectangular solid, for example, can be computed by multiplying length, width, and height: $V=lwh.$ The formulas for the volume of a sphere $(V=\frac{4}{3}pi{r}^{3}),$ a cone $(V=\frac{1}{3}pi{r}^{2}h),$ and a pyramid $(V=\frac{1}{3}Ah)$ have also been introduced. Although some of these formulas were derived using geometry alone, all these formulas can be obtained by using integration.

We can also calculate the volume of a cylinder. Although most of us think of a cylinder as having a circular base, such as a soup can or a metal rod, in mathematics the word *cylinder* has a more general meaning. To discuss cylinders in this more general context, we first need to define some vocabulary.

We define the *cross-section* of a solid to be the intersection of a plane with the solid. A *cylinder* is defined as any solid that can be generated by translating a plane region along a line perpendicular to the region, called the *axis* of the cylinder. Thus, all cross-sections perpendicular to the axis of a cylinder are identical. The solid shown in Figure 6.10 is an example of a cylinder with a noncircular base. To calculate the volume of a cylinder, then, we simply multiply the area of the cross-section by the height of the cylinder: $V=A\cdot  h.$ In the case of a right circular cylinder (soup can), this becomes $V=pi{r}^{2}h.$

![Each cross-section of a particular cylinder is identical to the others.](images/CNX_Calc_Figure_06_02_001.jpg)

If a solid does not have a constant cross-section (and it is not one of the other basic solids), we may not have a formula for its volume. In this case, we can use a definite integral to calculate the volume of the solid. We do this by slicing the solid into pieces, estimating the volume of each slice, and then adding those estimated volumes together. The slices should all be parallel to one another, and when we put all the slices together, we should get the whole solid. Consider, for example, the solid *S* shown in Figure 6.11, extending along the $x\text{-axis}\text{.}$

![A solid with a varying cross-section.](images/CNX_Calc_Figure_06_02_002.jpg)

We want to divide $S$ into slices perpendicular to the $x\text{-axis}\text{.}$ As we see later in the chapter, there may be times when we want to slice the solid in some other direction—say, with slices perpendicular to the *y*-axis. The decision of which way to slice the solid is very important. If we make the wrong choice, the computations can get quite messy. Later in the chapter, we examine some of these situations in detail and look at how to decide which way to slice the solid. For the purposes of this section, however, we use slices perpendicular to the $x\text{-axis}\text{.}$

Because the cross-sectional area is not constant, we let $A(x)$ represent the area of the cross-section at point $x.$ Now let $P=\{{x}_{0},{x}_{1}\dots ,{X}_{n}\}$ be a regular partition of $[a,b],$ and for $i=1,2\text{,}\dots n,$ let ${S}_{i}$ represent the slice of $S$ stretching from ${x}_{i-1}\text{to}\;{x}_{i}.$ The following figure shows the sliced solid with $n=3.$

![The solid $S$ has been divided into three slices perpendicular to the $x\text{-axis}.$](images/CNX_Calc_Figure_06_02_003.jpg)

Finally, for $i=1,2\text{,}\dots n,$ let ${x}_{i}^{*}$ be an arbitrary point in $[{x}_{i-1},{x}_{i}].$ Then the volume of slice ${S}_{i}$ can be estimated by $V({S}_{i})\approx A({x}_{i}^{*})\Delta x.$ Adding these approximations together, we see the volume of the entire solid $S$ can be approximated by

$$V(S)\approx \sum_{i=1}^{n}A({x}_{i}^{*})\Delta x.$$

By now, we can recognize this as a Riemann sum, and our next step is to take the limit as $n\to \infty .$ Then we have

$$V(S)=\lim_{n\to \infty }\sum_{i=1}^{n}A({x}_{i}^{*})\Delta x=\int_{a}^{b}A(x)dx.$$

The technique we have just described is called the *slicing method*. To apply it, we use the following strategy.

> **Finding Volumes by the Slicing Method.**
> 1. Examine the solid and determine the shape of a cross-section of the solid. It is often helpful to draw a picture if one is not provided.
> 2. Determine a formula for the area of the cross-section.
> 3. Integrate the area formula over the appropriate interval to get the volume.

Recall that in this section, we assume the slices are perpendicular to the $x\text{-axis}\text{.}$ Therefore, the area formula is in terms of *x* and the limits of integration lie on the $x\text{-axis}\text{.}$ However, the problem-solving strategy shown here is valid regardless of how we choose to slice the solid.

**Example 6.6.** *Deriving the Formula for the Volume of a Pyramid.* We know from geometry that the formula for the volume of a pyramid is $V=\frac{1}{3}Ah.$ If the pyramid has a square base, this becomes $V=\frac{1}{3}{a}^{2}h,$ where $a$ denotes the length of one side of the base. We are going to use the slicing method to derive this formula.

**Solution.** We want to apply the slicing method to a pyramid with a square base. To set up the integral, consider the pyramid shown in Figure 6.13, oriented along the $x\text{-axis}\text{.}$

![(a) A pyramid with a square base is oriented along the *x*-axis. (b) A two-dimensional view of the pyramid is seen from the side.](images/CNX_Calc_Figure_06_02_004.jpg)

We first want to determine the shape of a cross-section of the pyramid. We know the base is a square, so the cross-sections are squares as well (step 1). Now we want to determine a formula for the area of one of these cross-sectional squares. Looking at Figure 6.13(b), and using a proportion, since these are similar triangles, we have

$$\frac{s}{a}=\frac{x}{h}\;\text{or}\;s=\frac{ax}{h}.$$

Therefore, the area of one of the cross-sectional squares is

$$A(x)={s}^{2}={(\frac{ax}{h})}^{2}(\text{step}\;2).$$

Then we find the volume of the pyramid by integrating from $0\;\text{to}\;h$ (step $3)\text{:}$

$$\begin{matrix}V & =\int_{0}^{h}A(x)dx\\ & =\int_{0}^{h}{(\frac{ax}{h})}^{2}dx=\frac{{a}^{2}}{{h}^{2}}\int_{0}^{h}{x}^{2}dx\\ & ={[\frac{{a}^{2}}{{h}^{2}}(\frac{1}{3}{x}^{3})]\;|}_{0}^{h}=\frac{1}{3}{a}^{2}h.\end{matrix}$$

This is the formula we were looking for.

**Checkpoint 6.6.** Use the slicing method to derive the formula $V=\frac{1}{3}pi{r}^{2}h$ for the volume of a circular cone.

**Hint.** Use similar triangles, as in Example 6.6.

### Solids of Revolution

If a region in a plane is revolved around a line in that plane, the resulting solid is called a *solid of revolution*, as shown in the following figure.

![(a) This is the region that is revolved around the *x*-axis. (b) As the region begins to revolve around the axis, it sweeps out a solid of revolution. (c) This is the solid that results when the revolution is complete.](images/CNX_Calc_Figure_06_02_005.jpg)

Solids of revolution are common in mechanical applications, such as machine parts produced by a lathe. We spend the rest of this section looking at solids of this type. The next example uses the slicing method to calculate the volume of a solid of revolution.

> Use an online [integral calculator](http://www.openstax.org/l/20_IntCalc2) to learn more.

**Example 6.7.** *Using the Slicing Method to find the Volume of a Solid of Revolution.* Use the slicing method to find the volume of the solid of revolution bounded by the graphs of $f(x)={x}^{2}-4x+5,x=1,\;\text{and}\;x=4,$ and rotated about the $x\text{-axis}\text{.}$

**Solution.** Using the problem-solving strategy, we first sketch the graph of the quadratic function over the interval $[1,4]$ as shown in the following figure.

![A region used to produce a solid of revolution.](images/CNX_Calc_Figure_06_02_006.jpg)

Next, revolve the region around the *x*-axis, as shown in the following figure.

![Two views, (a) and (b), of the solid of revolution produced by revolving the region in Figure 6.15 about the $x\text{-axis}\text{.}$](images/CNX_Calc_Figure_06_02_007.jpg)

Since the solid was formed by revolving the region around the $x\text{-axis,}$ the cross-sections are circles (step 1). The area of the cross-section, then, is the area of a circle, and the radius of the circle is given by $f(x).$ Use the formula for the area of the circle:

$$A(x)=pi{r}^{2}=pi{[f(x)]}^{2}=pi{({x}^{2}-4x+5)}^{2}\;\text{(step 2)}.$$

The volume, then, is (step 3)

$$\begin{matrix}V & =\int_{a}^{b}A(x)dx\\ & ={\int }_{1}^{4}pi{({x}^{2}-4x+5)}^{2}dx=pi{\int }_{1}^{4}({x}^{4}-8{x}^{3}+26{x}^{2}-40x+25)dx\\ & ={pi(\frac{{x}^{5}}{5}-2{x}^{4}+\frac{26{x}^{3}}{3}-20{x}^{2}+25x)|}_{1}^{4}=\frac{78}{5}pi.\end{matrix}$$

The volume is $78pi\text{/}5.$

**Checkpoint 6.7.** Use the method of slicing to find the volume of the solid of revolution formed by revolving the region between the graph of the function $f(x)=1\text{/}x$ and the $x\text{-axis}$ over the interval $[1,2]$ around the $x\text{-axis}\text{.}$ See the following figure.

![This figure has two graphs. The first graph is the curve f(x)=1/x. It is a decreasing curve, above the x-axis in the first quadrant. The graph has a shaded region under the curve between x=1 and x=2. The second graph is the curve f(x)=1/x in the first quadrant. Also, underneath this graph, there is a solid between x=1 and x=2 that has been formed by rotating the region from the first graph around the x-axis.](images/CNX_Calc_Figure_06_02_008.jpg)

**Solution.** $\frac{pi}{2}$

**Hint.** Use the problem-solving strategy presented earlier and follow Example 6.7 to help with step 2.

### The Disk Method

When we use the slicing method with solids of revolution, it is often called the *disk method* because, for solids of revolution, the slices used to over approximate the volume of the solid are disks. To see this, consider the solid of revolution generated by revolving the region between the graph of the function $f(x)={(x-1)}^{2}+1$ and the $x\text{-axis}$ over the interval $[-1,3]$ around the $x\text{-axis}\text{.}$ The graph of the function and a representative disk are shown in Figure 6.17(a) and (b). The region of revolution and the resulting solid are shown in Figure 6.17(c) and (d).

![(a) A thin rectangle for approximating the area under a curve. (b) A representative disk formed by revolving the rectangle about the $x\text{-axis}\text{.}$ (c) The region under the curve is revolved about the $x\text{-axis},$ resulting in (d) the solid of revolution.](images/CNX_Calc_Figure_06_02_009.jpg)

We already used the formal Riemann sum development of the volume formula when we developed the slicing method. We know that

$$V={\int }_{a}^{b}A(x)dx.$$

The only difference with the disk method is that we know the formula for the cross-sectional area ahead of time; it is the area of a circle. This gives the following rule.

> **Rule: The Disk Method.** Let $f(x)$ be continuous and nonnegative. Define $R$ as the region bounded above by the graph of $f(x),$ below by the $x\text{-axis,}$ on the left by the line $x=a,$ and on the right by the line $x=b.$ Then, the volume of the solid of revolution formed by revolving $R$ around the $x\text{-axis}$ is given by
> $$V={\int }_{a}^{b}pi{[f(x)]}^{2}dx.$$

The volume of the solid we have been studying (Figure 6.17) is given by

$$\begin{matrix}V & ={\int }_{a}^{b}pi{[f(x)]}^{2}dx\\ & ={\int }_{-1}^{3}pi{[{(x-1)}^{2}+1]}^{2}dx=pi{\int }_{-1}^{3}[{(x-1)}^{4}+2{(x-1)}^{2}+1]dx\\ & =pi{[\frac{1}{5}{(x-1)}^{5}+\frac{2}{3}{(x-1)}^{3}+x]\;|}_{-1}^{3}=pi[(\frac{32}{5}+\frac{16}{3}+3)-(-\frac{32}{5}-\frac{16}{3}-1)]=\frac{412pi}{15}\;{\text{units}}^{3}.\end{matrix}$$

Let’s look at some examples.

**Example 6.8.** *Using the Disk Method to Find the Volume of a Solid of Revolution 1.* Use the disk method to find the volume of the solid of revolution generated by rotating the region between the graph of $f(x)=\sqrt{x}$ and the $x\text{-axis}$ over the interval $[1,4]$ around the $x\text{-axis}\text{.}$

**Solution.** The graphs of the function and the solid of revolution are shown in the following figure.

![(a) The function $f(x)=\sqrt{x}$ over the interval $(1,4).$ (b) The solid of revolution obtained by revolving the region under the graph of $f(x)$ about the $x\text{-axis}.$](images/CNX_Calc_Figure_06_02_010.jpg)

We have

$$\begin{matrix}V & ={\int }_{a}^{b}pi{[f(x)]}^{2}dx\\ & ={\int }_{1}^{4}pi{[\sqrt{x}]}^{2}dx=pi{\int }_{1}^{4}x\;dx\\ & ={\frac{pi}{2}{x}^{2}|}_{1}^{4}=\frac{15pi}{2}.\end{matrix}$$

The volume is $(15pi)\text{/}2$ units³.

**Checkpoint 6.8.** Use the disk method to find the volume of the solid of revolution generated by rotating the region between the graph of $f(x)=\sqrt{4-x}$ and the $x\text{-axis}$ over the interval $[0,\;4]$ around the $x\text{-axis}\text{.}$

**Solution.** $8pi$ units³

**Hint.** Use the procedure from Example 6.8.

So far, our examples have all concerned regions revolved around the $x\text{-axis,}$ but we can generate a solid of revolution by revolving a plane region around any horizontal or vertical line. In the next example, we look at a solid of revolution that has been generated by revolving a region around the $y\text{-axis}\text{.}$ The mechanics of the disk method are nearly the same as when the $x\text{-axis}$ is the axis of revolution, but we express the function in terms of $y$ and we integrate with respect to *y* as well. This is summarized in the following rule.

> **Rule: The Disk Method for Solids of Revolution around the *y*-axis.** Let $g(y)$ be continuous and nonnegative. Define $Q$ as the region bounded on the right by the graph of $g(y),$ on the left by the $y\text{-axis,}$ below by the line $y=c,$ and above by the line $y=d.$ Then, the volume of the solid of revolution formed by revolving $Q$ around the $y\text{-axis}$ is given by
> $$V={\int }_{c}^{d}pi{[g(y)]}^{2}dy.$$

The next example shows how this rule works in practice.

**Example 6.9.** *Using the Disk Method to Find the Volume of a Solid of Revolution 2.* Let $R$ be the region bounded by the graph of $g(y)=\sqrt{4-y}$ and the $y\text{-axis}$ over the $y\text{-axis}$ interval $[0,4].$ Use the disk method to find the volume of the solid of revolution generated by rotating $R$ around the $y\text{-axis}\text{.}$

**Solution.** Figure 6.19 shows the function and a representative disk that can be used to estimate the volume. Notice that since we are revolving the function around the $y\text{-axis,}$ the disks are horizontal, rather than vertical.

![(a) Shown is a thin rectangle between the curve of the function $g(y)=\sqrt{4-y}$ and the $y\text{-axis}\text{.}$ (b) The rectangle forms a representative disk after revolution around the $y\text{-axis}\text{.}$](images/CNX_Calc_Figure_06_02_011.jpg)

The region to be revolved and the full solid of revolution are depicted in the following figure.

![(a) The region to the left of the function $g(y)=\sqrt{4-y}$ over the $y\text{-axis}$ interval $(0,4).$ (b) The solid of revolution formed by revolving the region about the $y\text{-axis}\text{.}$](images/CNX_Calc_Figure_06_02_012.jpg)

To find the volume, we integrate with respect to $y.$ We obtain

$$\begin{matrix}V & ={\int }_{c}^{d}pi{[g(y)]}^{2}dy\\ & ={\int }_{0}^{4}pi{[\sqrt{4-y}]}^{2}dy=pi{\int }_{0}^{4}(4-y)dy\\ & ={pi[4y-\frac{{y}^{2}}{2}]\;|}_{0}^{4}=8pi.\end{matrix}$$

The volume is $8pi$ units³.

**Checkpoint 6.9.** Use the disk method to find the volume of the solid of revolution generated by rotating the region between the graph of $g(y)=y$ and the $y\text{-axis}$ over the interval $[1,4]$ around the $y\text{-axis}\text{.}$

**Solution.** $21pi$ units³

**Hint.** Use the procedure from Example 6.9.

### The Washer Method

Some solids of revolution have cavities in the middle; they are not solid all the way to the axis of revolution. Sometimes, this is just a result of the way the region of revolution is shaped with respect to the axis of revolution. In other cases, cavities arise when the region of revolution is defined as the region between the graphs of two functions. A third way this can happen is when an axis of revolution other than the $x\text{-axis}$ or $y\text{-axis}$ is selected.

When the solid of revolution has a cavity in the middle, the slices used to approximate the volume are not disks, but washers (disks with holes in the center). For example, consider the region bounded above by the graph of the function $f(x)=\sqrt{x}$ and below by the graph of the function $g(x)=1$ over the interval $[1,4].$ When this region is revolved around the $x\text{-axis,}$ the result is a solid with a cavity in the middle, and the slices are washers. The graph of the function and a representative washer are shown in Figure 6.21(a) and (b). The region of revolution and the resulting solid are shown in Figure 6.21(c) and (d).

![(a) A thin rectangle in the region between two curves. (b) A representative washer formed by revolving the rectangle about the $x\text{-axis}.$ (c) The region between the curves over the given interval. (d) The resulting solid of revolution.](images/CNX_Calc_Figure_06_02_013.jpg)

The cross-sectional area, then, is the area of the outer circle less the area of the inner circle. In this case,

$$A(x)=pi{(\sqrt{x})}^{2}-pi{(1)}^{2}=pi(x-1).$$

Then the volume of the solid is

$$\begin{matrix}V & ={\int }_{a}^{b}A(x)dx\\ & ={\int }_{1}^{4}pi(x-1)dx={pi[\frac{{x}^{2}}{2}-x]\;|}_{1}^{4}=\frac{9}{2}pi\;{\text{units}}^{3}.\end{matrix}$$

Generalizing this process gives the *washer method*.

> **Rule: The Washer Method.** Suppose $f(x)$ and $g(x)$ are continuous, nonnegative functions such that $f(x)\ge g(x)$ over $[a,b].$ Let $R$ denote the region bounded above by the graph of $f(x),$ below by the graph of $g(x),$ on the left by the line $x=a,$ and on the right by the line $x=b.$ Then, the volume of the solid of revolution formed by revolving $R$ around the $x\text{-axis}$ is given by
> $$V={\int }_{a}^{b}pi[{(f(x))}^{2}-{(g(x))}^{2}]dx.$$

**Example 6.10.** *Using the Washer Method.* Find the volume of a solid of revolution formed by revolving the region bounded above by the graph of $f(x)=x$ and below by the graph of $g(x)=1\text{/}x$ over the interval $[1,4]$ around the $x\text{-axis}\text{.}$

**Solution.** The graphs of the functions and the solid of revolution are shown in the following figure.

![(a) The region between the graphs of the functions $f(x)=x$ and $g(x)=1\text{/}x$ over the interval $(1,4).$ (b) Revolving the region about the $x\text{-axis}$ generates a solid of revolution with a cavity in the middle.](images/CNX_Calc_Figure_06_02_014.jpg)

We have

$$\begin{matrix}V & ={\int }_{a}^{b}pi[{(f(x))}^{2}-{(g(x))}^{2}]dx\\ & =pi{\int }_{1}^{4}[{x}^{2}-{(\frac{1}{x})}^{2}]dx\;\;={pi[\frac{{x}^{3}}{3}+\frac{1}{x}]\;|}_{1}^{4}=\frac{81pi}{4}\;{\text{units}}^{3}.\end{matrix}$$

**Checkpoint 6.10.** Find the volume of a solid of revolution formed by revolving the region bounded by the graphs of $f(x)=\sqrt{x}$ and $g(x)=1\text{/}x$ over the interval $[1,3]$ around the $x\text{-axis}\text{.}$

**Solution.** $\frac{10pi}{3}$ units³

**Hint.** Graph the functions to determine which graph forms the upper bound and which graph forms the lower bound, then use the procedure from Example 6.10.

As with the disk method, we can also apply the washer method to solids of revolution that result from revolving a region around the *y*-axis. In this case, the following rule applies.

> **Rule: The Washer Method for Solids of Revolution around the *y*-axis.** Suppose $u(y)$ and $v(y)$ are continuous, nonnegative functions such that $v(y)\le u(y)$ for $y\in [c,d].$ Let $Q$ denote the region bounded on the right by the graph of $u(y),$ on the left by the graph of $v(y),$ below by the line $y=c,$ and above by the line $y=d.$ Then, the volume of the solid of revolution formed by revolving $Q$ around the $y\text{-axis}$ is given by
> $$V={\int }_{c}^{d}pi[{(u(y))}^{2}-{(v(y))}^{2}]dy.$$

Rather than looking at an example of the washer method with the $y\text{-axis}$ as the axis of revolution, we now consider an example in which the axis of revolution is a line other than one of the two coordinate axes. The same general method applies, but you may have to visualize just how to describe the cross-sectional area of the volume.

**Example 6.11.** *The Washer Method with a Different Axis of Revolution.* Find the volume of a solid of revolution formed by revolving the region bounded above by $f(x)=4-x$ and below by the $x\text{-axis}$ over the interval $[0,4]$ around the line $y=-2.$

**Solution.** The graph of the region and the solid of revolution are shown in the following figure.

![(a) The region between the graph of the function $f(x)=4-x$ and the $x\text{-axis}$ over the interval $(0,4).$ (b) Revolving the region about the line $y=-2$ generates a solid of revolution with a cylindrical hole through its middle.](images/CNX_Calc_Figure_06_02_015.jpg)

We can’t apply the volume formula to this problem directly because the axis of revolution is not one of the coordinate axes. However, we still know that the area of the cross-section is the area of the outer circle less the area of the inner circle. Looking at the graph of the function, we see the radius of the outer circle is given by $f(x)+2,$ which simplifies to

$$f(x)+2=(4-x)+2=6-x.$$

The radius of the inner circle is $g(x)=2.$ Therefore, we have

$$\begin{matrix}V & ={\int }_{0}^{4}pi[{(6-x)}^{2}-{(2)}^{2}]dx\\ & =pi{\int }_{0}^{4}({x}^{2}-12x+32)dx\;\;={pi[\frac{{x}^{3}}{3}-6{x}^{2}+32x]\;|}_{0}^{4}=\frac{160pi}{3}\;{\text{units}}^{3}.\end{matrix}$$

**Checkpoint 6.11.** Find the volume of a solid of revolution formed by revolving the region bounded above by the graph of $f(x)=x+2$ and below by the $x\text{-axis}$ over the interval $[0,3]$ around the line $y=-1.$

**Solution.** $60pi$ units³

**Hint.** Use the procedure from Example 6.11.

### Key Concepts

- Definite integrals can be used to find the volumes of solids. Using the slicing method, we can find a volume by integrating the cross-sectional area.
- For solids of revolution, the volume slices are often disks and the cross-sections are circles. The method of disks involves applying the method of slicing in the particular case in which the cross-sections are circles, and using the formula for the area of a circle.
- If a solid of revolution has a cavity in the center, the volume slices are washers. With the method of washers, the area of the inner circle is subtracted from the area of the outer circle before integrating.

### Key Equations

|  |  |
|---|---|
| **Disk Method along the *x*-axis** | $V={\int }_{a}^{b}pi{[f(x)]}^{2}dx$ |
| **Disk Method along the *y*-axis** | $V={\int }_{c}^{d}pi{[g(y)]}^{2}dy$ |
| **Washer Method** | $V={\int }_{a}^{b}pi[{(f(x))}^{2}-{(g(x))}^{2}]dx$ |

### Exercises

**1.** Derive the formula for the volume of a sphere using the slicing method.

**2.** Use the slicing method to derive the formula for the volume of a cone.

**3.** Use the slicing method to derive the formula for the volume of a tetrahedron with side length $a.$

**4.** Use the disk method to derive the formula for the volume of a trapezoidal cylinder.

**5.** Explain when you would use the disk method versus the washer method. When are they interchangeable?

For the following exercises, draw a typical slice and find the volume using the slicing method for the given volume.

**6.** A pyramid with height 6 units and square base of side 2 units, as pictured here.

![This figure is a pyramid with base width of 2 and height of 6 units.](images/CNX_Calc_Figure_06_02_201.jpg)

**Solution.** 8 units³

**7.** A pyramid with height 4 units and a rectangular base with length 2 units and width 3 units, as pictured here.

![This figure is a pyramid with base width of 2, length of 3, and height of 4 units.](images/CNX_Calc_Figure_06_02_202.jpg)

**8.** A tetrahedron with a base side of 4 units, as seen here.

![This figure is an equilateral triangle with side length of 4 units.](images/CNX_Calc_Figure_06_02_203.jpg)

**Solution.** $\frac{32}{3\sqrt{2}}$ units³

**9.** A pyramid with height 5 units, and an isosceles triangular base with lengths of 6 units and 8 units, as seen here.

![This figure is a pyramid with a triangular base. The view is of the base. The sides of the triangle measure 6 units, 8 units, and 8 units. The height of the pyramid is 5 units.](images/CNX_Calc_Figure_06_02_204.jpg)

**10.** A cone of radius $r$ and height $h$ has a smaller cone of radius $r\text{/}2$ and height $h\text{/}2$ removed from the top, as seen here. The resulting solid is called a *frustum*.

![This figure is a 3-dimensional graph of an upside down cone. The cone is inside of a rectangular prism that represents the xyz coordinate system. the radius of the bottom of the cone is “r” and the radius of the top of the cone is labeled “r/2”.](images/CNX_Calc_Figure_06_02_205.jpg)

**Solution.** $\frac{7}{24}pi{r}^{2}h$ units³

For the following exercises, draw an outline of the solid and find the volume using the slicing method.

**11.** The base is a circle of radius $a.$ The slices perpendicular to the base are squares.

**12.** The base is a triangle with vertices $(0,0),(1,0),$ and $(0,1).$ Slices perpendicular to the *x*-axis are semicircles.

**Solution.**

![This figure shows the x-axis and the y-axis with a line starting on the x-axis at (1,0) and ending on the y-axis at (0,1). Perpendicular to the xy-plane are 4 shaded semi-circles with their diameters beginning on the x-axis and ending on the line, decreasing in size away from the origin.](images/CNX_Calc_Figure_06_02_208.jpg)

$\frac{pi}{24}$ units³

**13.** The base is the region under the parabola $y=1-{x}^{2}$ in the first quadrant. Slices perpendicular to the *xy*-plane and parallel to the y-axis are squares.

**14.** The base is the region under the parabola $y=1-{x}^{2}$ and above the $x\text{-axis}\text{.}$ Slices perpendicular to the $y\text{-axis}$ are squares.

**Solution.**

![This figure shows the x-axis and the y-axis in 3-dimensional perspective. On the graph above the x-axis is a parabola, which has its vertex at y=1 and x-intercepts at (-1,0) and (1,0). There are 3 square shaded regions perpendicular to the x y plane, which touch the parabola on either side, decreasing in size away from the origin.](images/CNX_Calc_Figure_06_02_210.jpg)

$2$ units³

**15.** The base is the region enclosed by $y={x}^{2}$ and $y=9.$ Slices perpendicular to the *x*-axis are right isosceles triangles. The intersection of one of these slices and the base is the leg of the triangle.

**16.** The base is the area between $y=x$ and $y={x}^{2}.$ Slices perpendicular to the *x*-axis are semicircles.

**Solution.**

![This figure is a graph with the x and y axes diagonal to show 3-dimensional perspective. On the first quadrant of the graph are the curves y=x, a line, and y=x^2, a parabola. They intersect at the origin and at (1,1). Several semicircular-shaped shaded regions are perpendicular to the x y plane, which go from the parabola to the line and perpendicular to the line.](images/CNX_Calc_Figure_06_02_251.jpg)

$\frac{pi}{240}$ units³

For the following exercises, draw the region bounded by the curves. Then, use the disk method to find the volume when the region is rotated around the *x*-axis.

**17.** $x+y=8,x=0,\;\text{and}\;y=0$

**18.** $y=2{x}^{2},x=0,x=4,\;\text{and}\;y=0$

**Solution.**

![This figure is a graph in the first quadrant. It is a shaded region bounded above by the curve y=2x^2, below by the x-axis, and to the right by the vertical line x=4.](images/CNX_Calc_Figure_06_02_213.jpg)

$\frac{4096pi}{5}$ units³

**19.** $y={e}^{x}+1,x=0,x=1,\;\text{and}\;y=0$

**20.** $y={x}^{4},x=0,\;\text{and}\;y=1\text{for}\;x\ge 0$

**Solution.**

![This figure is a graph in the first quadrant. It is a shaded region bounded above by the line y=1, below by the curve y=x^4, and to the left by the y-axis.](images/CNX_Calc_Figure_06_02_215.jpg)

$\frac{8pi}{9}$ units³

**21.** $y=\sqrt{x},x=0,x=4,\;\text{and}\;y=0$

**22.** $y=\sin  \;x,y=\cos  \;x,\;\text{and}\;x=0$

**Solution.**

![This figure is a shaded region bounded above by the curve y=cos(x), below to the left by the y-axis and below to the right by y=sin(x). The shaded region is in the first quadrant.](images/CNX_Calc_Figure_06_02_217.jpg)

$\frac{pi}{2}$ units³

**23.** $y=\frac{1}{x},x=2,\;\text{and}\;y=3$

**24.** ${x}^{2}-{y}^{2}=9\;\text{and}\;x+y=9,y=0\;\text{and}\;x=0$

**Solution.**

![This figure is a graph in the first quadrant. It is a shaded region bounded above by the line x + y=9, below by the x-axis, to the left by the y-axis, and to the left by the curve x^2-y^2=9.](images/CNX_Calc_Figure_06_02_219.jpg)

$207pi$ units³

For the following exercises, draw the region bounded by the curves. Then, find the volume when the region is rotated around the *y*-axis.

**25.** $y=4-\frac{1}{2}x,x=0,\;\text{and}\;y=0$

**26.** $y=2{x}^{3},x=0,x=1,\;\text{and}\;y=0$

**Solution.**

![This figure is a graph in the first quadrant. It is a shaded region bounded above by the curve y=2x^3, below by the x-axis, and to the right by the line x=1.](images/CNX_Calc_Figure_06_02_221.jpg)

$\frac{4pi}{5}$ units³

**27.** $y=3{x}^{2},x=0,\;\text{and}\;y=3$

**28.** $y=\sqrt{4-{x}^{2}},y=0,\;\text{and}\;x=0$

**Solution.**

![This figure is a graph in the first quadrant. It is a quarter of a circle with center at the origin and radius of 2. It is shaded on the inside.](images/CNX_Calc_Figure_06_02_223.jpg)

$\frac{16pi}{3}$ units³

**29.** $y=\frac{1}{\sqrt{x+1}},x=0,\;x=3,\;\text{and}\;y=0$

**30.** $x=\sec  (y)\;\text{and}\;y=\frac{pi}{4},\;y=0\;\text{and}\;x=0$

**Solution.**

![This figure is a graph in the first quadrant. It is a shaded region bounded above by the line y=pi/4, to the right by the curve x=sec(y), below by the x-axis, and to the left by the y-axis.](images/CNX_Calc_Figure_06_02_225.jpg)

$pi$ units³

**31.** $y=\frac{1}{x+1},x=0,\;,\;x=2,\;\text{and}\;y=0$

**32.** $y=4-x,y=x,\;\text{and}\;x=0$

**Solution.**

![This figure is a graph in the first quadrant. It is a shaded triangle bounded above by the line y=4-x, below by the line y=x, and to the left by the y-axis.](images/CNX_Calc_Figure_06_02_227.jpg)

$\frac{16pi}{3}$ units³

For the following exercises, draw the region bounded by the curves. Then, find the volume when the region is rotated around the *x*-axis.

**33.** $y=x+2,y=x+6,x=0,\;\text{and}\;x=5$

**34.** $y={x}^{2}\;\text{and}\;y=x+2$

**Solution.**

![This figure is a graph above the x-axis. It is a shaded region bounded above by the line y=x+2, and below by the parabola y=x^2.](images/CNX_Calc_Figure_06_02_229.jpg)

$\frac{72pi}{5}$ units³

**35.** ${x}^{2}={y}^{3}\;\text{and}\;{x}^{3}={y}^{2}$

**36.** $y=4-{x}^{2}\;\text{and}\;y=2-x$

**Solution.**

![This figure is a shaded region bounded above by the curve y=4-x^2 and below by the line y=2-x.](images/CNX_Calc_Figure_06_02_231.jpg)

$\frac{108pi}{5}$ units³

**37.** **[T]** $y=\cos  \;x,y={e}^{-x},x=0,\;\text{and}\;x=1.2927$

**38.** $y=\sqrt{x}\;\text{and}\;y={x}^{2}$

**Solution.**

![This figure is a graph in the first quadrant. It is a shaded region bounded above by the curve y=squareroot(x), below by the curve y=x^2.](images/CNX_Calc_Figure_06_02_233.jpg)

$\frac{3pi}{10}$ units³

**39.** $y=\sin  \;x\text{,}\;y=5\;\sin  \;x,x=0\;\text{and}\;x=pi$

**40.** $y=\sqrt{1+{x}^{2}}\;\text{and}\;y=\sqrt{4-{x}^{2}}$

**Solution.**

![This figure is a shaded region bounded above by the curve y=squareroot(4-x^2) and, below by the curve y=squareroot(1+x^2).](images/CNX_Calc_Figure_06_02_235.jpg)

$2\sqrt{6}pi$ units³

For the following exercises, draw the region bounded by the curves. Then, use the washer method to find the volume when the region is revolved around the *y*-axis.

**41.** $y=\sqrt{x},x=4,\;\text{and}\;y=0$

**42.** $y=x+2,y=2x-1,\;\text{and}\;x=0$

**Solution.**

![This figure is a graph in the first quadrant. It is a shaded region bounded above by the line y=x+2, below by the line y=2x-1, and to the left by the y-axis.](images/CNX_Calc_Figure_06_02_237.jpg)

$9pi$ units³

**43.** $y=\sqrt[3]{x}\;\text{and}\;y={x}^{3}$

**44.** $x={e}^{2y},x={y}^{2},y=0,\;\text{and}\;y=\ln  (2)$

**Solution.**

![This figure is a graph in the first quadrant. It is a shaded region bounded above by the curve y=ln(2), below by the x-axis, to the left by the curve x=y^2, and to the right by the curve x=e^(2y).](images/CNX_Calc_Figure_06_02_240.jpg)

$\frac{pi}{20}(75-4\;{\ln  }^{5}(2))$ units³

**45.** $x=\sqrt{9-{y}^{2}},x={e}^{-y},y=0,\;\text{and}\;y=3$

**46.** Yogurt containers can be shaped like frustums. Rotate the line $y=\frac{1}{m}x$ around the *y*-axis to find the volume between $y=a\;\text{and}\;y=b.$

![This figure has two parts. The first part is a solid cone. The base of the cone is wider than the top. It is shown in a 3-dimensional box. Underneath the cone is an image of a yogurt container with the same shape as the figure.](images/CNX_Calc_Figure_06_02_242.jpg)

**Solution.** $\frac{{m}^{2}pi}{3}({b}^{3}-{a}^{3})$ units³

**47.** Rotate the ellipse $({x}^{2}\text{/}{a}^{2})+({y}^{2}\text{/}{b}^{2})=1$ around the *x*-axis to approximate the volume of a football, as seen here.

![This figure has an oval that is approximately equal to the image of a football.](images/CNX_Calc_Figure_06_02_243.jpg)

**48.** Rotate the ellipse $({x}^{2}\text{/}{a}^{2})+({y}^{2}\text{/}{b}^{2})=1$ around the *y*-axis to approximate the volume of a football.

**Solution.** $\frac{4{a}^{2}bpi}{3}$ units³

**49.** A better approximation of the volume of a football is given by the solid that comes from rotating $y=\sin  \;x$ around the *x*-axis from $x=0$ to $x=pi.$ What is the volume of this football approximation, as seen here?

![This figure has a 3-dimensional oval shape. It is inside of a box parallel to the x axis on the bottom front edge of the box. The y-axis is vertical to the solid.](images/CNX_Calc_Figure_06_02_244.jpg)

**50.** What is the volume of the Bundt cake that comes from rotating $y=\sin  \;x$ around the *y*-axis from $x=0$ to $x=pi?$

![This figure is a graph of a 3-dimensional solid. It is round, bigger towards the bottom. It has a hole in the center that progressively gets smaller towards the bottom. Next to the graph is an image of a bundt cake, resembling the solid.](images/CNX_Calc_Figure_06_02_245.jpg)

**Solution.** $2{pi}^{2}$ units³

For the following exercises, find the volume of the solid described.

**51.** The base is the region between $y=x$ and $y={x}^{2}.$ Slices perpendicular to the *x*-axis are semicircles.

**52.** The base is the region enclosed by the generic ellipse $({x}^{2}\text{/}{a}^{2})+({y}^{2}\text{/}{b}^{2})=1.$ Slices perpendicular to the *x*-axis are semicircles.

**Solution.** $\frac{2a{b}^{2}pi}{3}$ units³

**53.** Bore a hole of radius $a$ down the axis of a right cone of height $b$ and radius $b$ through the base of the cone as seen here.

![This figure is an upside down cone. It has a radius of the top as “b”, center at “a”, and height as “b”.](images/CNX_Calc_Figure_06_02_246.jpg)

**54.** Find the volume common to two spheres of radius $r$ with centers that are $2h$ apart, as shown here.

![This figure has two circles that intersect. Both circles have radius “r”. There is a line segment from one center to the other. In the middle of the intersection of the circles is point “h”. It is on the line segment.](images/CNX_Calc_Figure_06_02_247.jpg)

**Solution.** $V=\frac{2\mathrm{π}}{3}(2r+h){\left( r-h \right)}^{2}$ units³

**55.** Find the volume of a spherical cap of height $h$ and radius $r$ where $h<r,$ as seen here.

![This figure a portion of a sphere. This spherical cap has radius “r” and height “h”.](images/CNX_Calc_Figure_06_02_248.jpg)

**56.** Find the volume of a sphere of radius $R$ with a cap of height $h$ removed from the top, as seen here.

![This figure is a sphere with a top portion removed. The radius of the sphere is “R”. The distance from the center to where the top portion is removed is “R-h”.](images/CNX_Calc_Figure_06_02_249.jpg)

**Solution.** $\frac{pi}{3}(h+R){(h-2R)}^{2}$ units³

### Key Terms

- **cross-section** — the intersection of a plane and a solid object
- **disk method** — a special case of the slicing method used with solids of revolution when the slices are disks
- **slicing method** — a method of calculating the volume of a solid that involves cutting the solid into pieces, estimating the volume of each piece, then adding these estimates to arrive at an estimate of the total volume; as the number of slices goes to infinity, this estimate becomes an integral that gives the exact value of the volume
- **solid of revolution** — a solid generated by revolving a region in a plane around a line in that plane
- **washer method** — a special case of the slicing method used with solids of revolution when the slices are washers


## 6.3. Volumes of Revolution: Cylindrical Shells


**Learning Objectives.**

- Calculate the volume of a solid of revolution by using the method of cylindrical shells.
- Compare the different methods for calculating a volume of revolution.

In this section, we examine the method of cylindrical shells, the final method for finding the volume of a solid of revolution. We can use this method on the same kinds of solids as the disk method or the washer method; however, with the disk and washer methods, we integrate along the coordinate axis parallel to the axis of revolution. With the method of cylindrical shells, we integrate along the coordinate axis *perpendicular* to the axis of revolution. The ability to choose which variable of integration we want to use can be a significant advantage with more complicated functions. Also, the specific geometry of the solid sometimes makes the method of using cylindrical shells more appealing than using the washer method. In the last part of this section, we review all the methods for finding volume that we have studied and lay out some guidelines to help you determine which method to use in a given situation.

### The Method of Cylindrical Shells

Again, we are working with a solid of revolution. As before, we define a region $R,$ bounded above by the graph of a function $y=f(x),$ below by the $x\text{-axis,}$ and on the left and right by the lines $x=a$ and $x=b,$ respectively, as shown in Figure 6.24(a). We then revolve this region around the *y*-axis, as shown in Figure 6.24(b). Note that this is different from what we have done before. Previously, regions defined in terms of functions of $x$ were revolved around the $x\text{-axis}$ or a line parallel to it.

![(a) A region bounded by the graph of a function of $x.$ (b) The solid of revolution formed when the region is revolved around the $y\text{-axis}\text{.}$](images/CNX_Calc_Figure_06_03_001.jpg)

As we have done many times before, partition the interval $[a,b]$ using a regular partition, $P=\{{x}_{0},{x}_{1}\text{,}\dots ,{x}_{n}\}$ and, for $i=1,2\text{,}\dots ,n,$ choose a point ${x}_{i}^{*}\in [{x}_{i-1},{x}_{i}].$ Then, construct a rectangle over the interval $[{x}_{i-1},{x}_{i}]$ of height $f({x}_{i}^{*})$ and width $\Delta x.$ A representative rectangle is shown in Figure 6.25(a). When that rectangle is revolved around the *y*-axis, instead of a disk or a washer, we get a cylindrical shell, as shown in the following figure.

![(a) A representative rectangle. (b) When this rectangle is revolved around the $y\text{-axis},$ the result is a cylindrical shell. (c) When we put all the shells together, we get an approximation of the original solid.](images/CNX_Calc_Figure_06_03_002.jpg)

To calculate the volume of this shell, consider Figure 6.26.

![Calculating the volume of the shell.](images/CNX_Calc_Figure_06_03_003.jpg)

The shell is a cylinder, so its volume is the cross-sectional area multiplied by the height of the cylinder. The cross-sections are annuli (ring-shaped regions—essentially, circles with a hole in the center), with outer radius ${x}_{i}$ and inner radius ${x}_{i-1}.$ Thus, the cross-sectional area is $pi{x}_{i}^{2}-pi{x}_{i-1}^{2}.$ The height of the cylinder is $f({x}_{i}^{*}).$ Then the volume of the shell is

$$\begin{matrix}{V}_{\text{shell}} & =f({x}_{i}^{*})(pi{x}_{i}^{2}-pi{x}_{i-1}^{2})\\ & =pif({x}_{i}^{*})({x}_{i}^{2}-{x}_{i-1}^{2})\\ & =pif({x}_{i}^{*})({x}_{i}+{x}_{i-1})({x}_{i}-{x}_{i-1})\\ & =2pif({x}_{i}^{*})(\frac{{x}_{i}+{x}_{i-1}}{2})({x}_{i}-{x}_{i-1}).\end{matrix}$$

Note that ${x}_{i}-{x}_{i-1}=\Delta x,$ so we have

$${V}_{\text{shell}}=2pif({x}_{i}^{*})(\frac{{x}_{i}+{x}_{i-1}}{2})\Delta x.$$

Furthermore, $\frac{{x}_{i}+{x}_{i-1}}{2}$ is both the midpoint of the interval $[{x}_{i-1},{x}_{i}]$ and the average radius of the shell, and we can approximate this by ${x}_{i}^{*}.$ We then have

$${V}_{\text{shell}}\approx 2pif({x}_{i}^{*}){x}_{i}^{*}\Delta x.$$

Another way to think of this is to think of making a vertical cut in the shell and then opening it up to form a flat plate (Figure 6.27).

![(a) Make a vertical cut in a representative shell. (b) Open the shell up to form a flat plate.](images/CNX_Calc_Figure_06_03_012.jpg)

In reality, the outer radius of the shell is greater than the inner radius, and hence the back edge of the plate would be slightly longer than the front edge of the plate. However, we can approximate the flattened shell by a flat plate of height $f({x}_{i}^{*}),$ width $2pi{x}_{i}^{*},$ and thickness $\Delta x$ (Figure 6.27). The volume of the shell, then, is approximately the volume of the flat plate. Multiplying the height, width, and depth of the plate, we get

$${V}_{\text{shell}}\approx f({x}_{i}^{*})(2pi{x}_{i}^{*})\Delta x,$$

which is the same formula we had before.

To calculate the volume of the entire solid, we then add the volumes of all the shells and obtain

$$V\approx \sum_{i=1}^{n}(2pi{x}_{i}^{*}f({x}_{i}^{*})\Delta x).$$

Here we have another Riemann sum, this time for the function $2pixf(x).$ Taking the limit as $n\to \infty$ gives us

$$V=\lim_{n\to \infty }\sum_{i=1}^{n}(2pi{x}_{i}^{*}f({x}_{i}^{*})\Delta x)={\int }_{a}^{b}(2pixf(x))dx.$$

This leads to the following rule for the *method of cylindrical shells.*

> **Rule: The Method of Cylindrical Shells.** Let $f(x)$ be continuous and nonnegative. Define $R$ as the region bounded above by the graph of $f(x),$ below by the $x\text{-axis},$ on the left by the line $x=a,$ and on the right by the line $x=b.$ Then the volume of the solid of revolution formed by revolving $R$ around the *y*-axis is given by
> $$V={\int }_{a}^{b}(2pixf(x))dx.$$

Now let’s consider an example.

**Example 6.12.** *The Method of Cylindrical Shells 1.* Define $R$ as the region bounded above by the graph of $f(x)=1\text{/}x$ and below by the $x\text{-axis}$ over the interval $[1,3].$ Find the volume of the solid of revolution formed by revolving $R$ around the $y\text{-axis}.$

**Solution.** First we must graph the region $R$ and the associated solid of revolution, as shown in the following figure.

![(a) The region $R$ under the graph of $f(x)=1\text{/}x$ over the interval $(1,3).$ (b) The solid of revolution generated by revolving $R$ about the $y\text{-axis}.$](images/CNX_Calc_Figure_06_03_004.jpg)

Then the volume of the solid is given by

$$\begin{matrix}V & ={\int }_{a}^{b}(2pixf(x))dx\\ & ={\int }_{1}^{3}(2pix(\frac{1}{x}))dx\\ & ={\int }_{1}^{3}2pi\;dx={2pix|}_{1}^{3}=4pi\;{\text{units}}^{3}\text{.}\end{matrix}$$

**Checkpoint 6.12.** Define *R* as the region bounded above by the graph of $f(x)={x}^{2}$ and below by the *x*-axis over the interval $[1,2].$ Find the volume of the solid of revolution formed by revolving $R$ around the $y\text{-axis}.$

**Solution.** $\frac{15pi}{2}$ units³

**Hint.** Use the procedure from Example 6.12.

**Example 6.13.** *The Method of Cylindrical Shells 2.* Define *R* as the region bounded above by the graph of $f(x)=2x-{x}^{2}$ and below by the $x\text{-axis}$ over the interval $[0,2].$ Find the volume of the solid of revolution formed by revolving $R$ around the $y\text{-axis}.$

**Solution.** First graph the region $R$ and the associated solid of revolution, as shown in the following figure.

![(a) The region $R$ under the graph of $f(x)=2x-{x}^{2}$ over the interval $(0,2).$ (b) The volume of revolution obtained by revolving $R$ about the $y\text{-axis}.$](images/CNX_Calc_Figure_06_03_005.jpg)

Then the volume of the solid is given by

$$\begin{matrix}V & ={\int }_{a}^{b}(2pixf(x))dx\\ & ={\int }_{0}^{2}(2pix(2x-{x}^{2}))dx=2pi{\int }_{0}^{2}(2{x}^{2}-{x}^{3})dx\\ & ={2pi[\frac{2{x}^{3}}{3}-\frac{{x}^{4}}{4}]\;|}_{0}^{2}=\frac{8pi}{3}\;{\text{units}}^{3}\text{.}\end{matrix}$$

**Checkpoint 6.13.** Define $R$ as the region bounded above by the graph of $f(x)=3x-{x}^{2}$ and below by the $x\text{-axis}$ over the interval $[0,2].$ Find the volume of the solid of revolution formed by revolving $R$ around the $y\text{-axis}.$

**Solution.** $8pi$ units³

**Hint.** Use the process from Example 6.13.

As with the disk method and the washer method, we can use the method of cylindrical shells with solids of revolution, revolved around the $x\text{-axis},$ when we want to integrate with respect to $y.$ The analogous rule for this type of solid is given here.

> **Rule: The Method of Cylindrical Shells for Solids of Revolution around the *x*-axis.** Let $g(y)$ be continuous and nonnegative. Define $Q$ as the region bounded on the right by the graph of $g(y),$ on the left by the $y\text{-axis},$ below by the line $y=c,$ and above by the line $y=d.$ Then, the volume of the solid of revolution formed by revolving $Q$ around the $x\text{-axis}$ is given by
> $$V={\int }_{c}^{d}(2piyg(y))dy.$$

**Example 6.14.** *The Method of Cylindrical Shells for a Solid Revolved around the *x*-axis.* Define $Q$ as the region bounded on the right by the graph of $g(y)=2\sqrt{y}$ and on the left by the $y\text{-axis}$ for $y\in [0,4].$ Find the volume of the solid of revolution formed by revolving $Q$ around the *x*-axis.

**Solution.** First, we need to graph the region $Q$ and the associated solid of revolution, as shown in the following figure.

![(a) The region $Q$ to the left of the function $g(y)$ over the interval $(0,4).$ (b) The solid of revolution generated by revolving $Q$ around the $x\text{-axis}.$](images/CNX_Calc_Figure_06_03_006.jpg)

Label the shaded region $Q.$ Then the volume of the solid is given by

$$\begin{matrix}V & ={\int }_{c}^{d}(2piyg(y))dy\\ & ={\int }_{0}^{4}(2piy(2\sqrt{y}))dy=4pi{\int }_{0}^{4}{y}^{3\text{/}2}dy\\ & ={4pi[\frac{2{y}^{5\text{/}2}}{5}]\;|}_{0}^{4}=\frac{256pi}{5}\;{\text{units}}^{3}\text{.}\end{matrix}$$

**Checkpoint 6.14.** Define $Q$ as the region bounded on the right by the graph of $g(y)=3\text{/}y$ and on the left by the $y\text{-axis}$ for $y\in [1,3].$ Find the volume of the solid of revolution formed by revolving $Q$ around the $x\text{-axis}.$

**Solution.** $12pi$ units³

**Hint.** Use the process from Example 6.14.

For the next example, we look at a solid of revolution for which the graph of a function is revolved around a line other than one of the two coordinate axes. To set this up, we need to revisit the development of the method of cylindrical shells. Recall that we found the volume of one of the shells to be given by

$$\begin{matrix}{V}_{\text{shell}} & =f({x}_{i}^{*})(pi{x}_{i}^{2}-pi{x}_{i-1}^{2})\\ & =pif({x}_{i}^{*})({x}_{i}^{2}-{x}_{i-1}^{2})\\ & =pif({x}_{i}^{*})({x}_{i}+{x}_{i-1})({x}_{i}-{x}_{i-1})\\ & =2pif({x}_{i}^{*})(\frac{{x}_{i}+{x}_{i-1}}{2})({x}_{i}-{x}_{i-1}).\end{matrix}$$

This was based on a shell with an outer radius of ${x}_{i}$ and an inner radius of ${x}_{i-1}.$ If, however, we rotate the region around a line other than the $y\text{-axis},$ we have a different outer and inner radius. Suppose, for example, that we rotate the region around the line $x=-k,$ where $k$ is some positive constant. Then, the outer radius of the shell is ${x}_{i}+k$ and the inner radius of the shell is ${x}_{i-1}+k.$ Substituting these terms into the expression for volume, we see that when a plane region is rotated around the line $x=-k,$ the volume of a shell is given by

$$\begin{matrix}{V}_{\text{shell}} & =2pif({x}_{i}^{*})(\frac{({x}_{i}+k)+({x}_{i-1}+k)}{2})(({x}_{i}+k)-({x}_{i-1}+k))\\ & =2pif({x}_{i}^{*})((\frac{{x}_{i}+{x}_{i-1}}{2})+k)\Delta x.\end{matrix}$$

As before, we notice that $\frac{{x}_{i}+{x}_{i-1}}{2}$ is the midpoint of the interval $[{x}_{i-1},{x}_{i}]$ and can be approximated by ${x}_{i}^{*}.$ Then, the approximate volume of the shell is

$${V}_{\text{shell}}\approx 2pi({x}_{i}^{*}+k)f({x}_{i}^{*})\Delta x.$$

The remainder of the development proceeds as before, and we see that

$$V={\int }_{a}^{b}(2pi(x+k)f(x))dx.$$

We could also rotate the region around other horizontal or vertical lines, such as a vertical line in the right half plane. In each case, the volume formula must be adjusted accordingly. Specifically, the $x\text{-term}$ in the integral must be replaced with an expression representing the radius of a shell. To see how this works, consider the following example.

**Example 6.15.** *A Region of Revolution Revolved around a Line.* Define $R$ as the region bounded above by the graph of $f(x)=x$ and below by the $x\text{-axis}$ over the interval $[1,2].$ Find the volume of the solid of revolution formed by revolving $R$ around the line $x=-1.$

**Solution.** First, graph the region $R$ and the associated solid of revolution, as shown in the following figure.

![(a) The region $R$ between the graph of $f(x)$ and the $x\text{-axis}$ over the interval $(1,2).$ (b) The solid of revolution generated by revolving $R$ around the line $x=-1.$](images/CNX_Calc_Figure_06_03_007.jpg)

Note that the radius of a shell is given by $x+1.$ Then the volume of the solid is given by

$$\begin{matrix}V & ={\int }_{1}^{2}(2pi(x+1)f(x))dx\\ & ={\int }_{1}^{2}(2pi(x+1)x)dx=2pi{\int }_{1}^{2}({x}^{2}+x)dx\\ & ={2pi[\frac{{x}^{3}}{3}+\frac{{x}^{2}}{2}]\;|}_{1}^{2}=\frac{23pi}{3}\;{\text{units}}^{3}\text{.}\end{matrix}$$

**Checkpoint 6.15.** Define $R$ as the region bounded above by the graph of $f(x)={x}^{2}$ and below by the $x\text{-axis}$ over the interval $[0,1].$ Find the volume of the solid of revolution formed by revolving $R$ around the line $x=-2.$

**Solution.** $\frac{11pi}{6}$ units³

**Hint.** Use the process from Example 6.15.

For our final example in this section, let’s look at the volume of a solid of revolution for which the region of revolution is bounded by the graphs of two functions.

**Example 6.16.** *A Region of Revolution Bounded by the Graphs of Two Functions.* Define $R$ as the region bounded above by the graph of the function $f(x)=\sqrt{x}$ and below by the graph of the function $g(x)=1\text{/}x$ over the interval $[1,4].$ Find the volume of the solid of revolution generated by revolving $R$ around the $y\text{-axis}.$

**Solution.** First, graph the region $R$ and the associated solid of revolution, as shown in the following figure.

![(a) The region $R$ between the graph of $f(x)$ and the graph of $g(x)$ over the interval $(1,4).$ (b) The solid of revolution generated by revolving $R$ around the $y\text{-axis}.$](images/CNX_Calc_Figure_06_03_008.jpg)

Note that the axis of revolution is the $y\text{-axis},$ so the radius of a shell is given simply by $x.$ We don’t need to make any adjustments to the *x*-term of our integrand. The height of a shell, though, is given by $f(x)-g(x),$ so in this case we need to adjust the $f(x)$ term of the integrand. Then the volume of the solid is given by

$$\begin{matrix}V & ={\int }_{1}^{4}(2pix(f(x)-g(x)))dx\\ & ={\int }_{1}^{4}(2pix(\sqrt{x}-\frac{1}{x}))dx=2pi{\int }_{1}^{4}({x}^{3\text{/}2}-1)dx\\ & ={2pi[\frac{2{x}^{5\text{/}2}}{5}-x]\;|}_{1}^{4}=\frac{94pi}{5}\;{\text{units}}^{3}.\end{matrix}$$

**Checkpoint 6.16.** Define $R$ as the region bounded above by the graph of $f(x)=x$ and below by the graph of $g(x)={x}^{2}$ over the interval $[0,1].$ Find the volume of the solid of revolution formed by revolving $R$ around the $y\text{-axis}.$

**Solution.** $\frac{pi}{6}$ units³

**Hint.** Use the process from Example 6.16.

### Which Method Should We Use?

We have studied several methods for finding the volume of a solid of revolution, but how do we know which method to use? It often comes down to a choice of which integral is easiest to evaluate. Figure 6.33 describes the different approaches for solids of revolution around the $x\text{-axis}.$ It’s up to you to develop the analogous table for solids of revolution around the $y\text{-axis}.$

![This figure is a table comparing the different methods for finding volumes of solids of revolution. The columns in the table are labeled “comparison”, “disk method”, “washer method”, and “shell method”. The rows are labeled “volume formula”, “solid”, “interval to partition”, “rectangles”, “typical region”, and “rectangle”. In the disk method column, the formula is given as the definite integral from a to b of pi times (f(x))^2. The solid has no cavity in the center, the partition is (a,b), rectangles are vertical, and the typical region is a shaded region above the x-axis and below the curve of f(x). In the washer method column, the formula is given as the definite integral from a to b of pi times (f(x))^2-(g(x))^2. The solid has a cavity in the center, the partition is (a,b), rectangles are vertical, and the typical region is a shaded region above the curve of g(x) and below the curve of f(x). In the shell method column, the formula is given as the definite integral from c to d of 2pi times yg(y). The solid is with or without a cavity in the center, the partition is (c,d) rectangles are horizontal, and the typical region is a shaded region above the x-axis and below the curve of g(y).](images/CNX_Calc_Figure_06_03_009.jpg)

Let’s take a look at a couple of additional problems and decide on the best approach to take for solving them.

**Example 6.17.** *Selecting the Best Method.* For each of the following problems, select the best method to find the volume of a solid of revolution generated by revolving the given region around the $x\text{-axis},$ and set up the integral to find the volume (do not evaluate the integral).

1. The region bounded by the graphs of $y=x,$ $y=2-x,$ and the $x\text{-axis}.$
2. The region bounded by the graphs of $y=4x-{x}^{2}$ and the $x\text{-axis}.$

**Solution.** 1. First, sketch the region and the solid of revolution as shown.
  images/CNX_Calc_Figure_06_03_010.jpg
  Looking at the region, if we want to integrate with respect to $x,$ we would have to break the integral into two pieces, because we have different functions bounding the region over $[0,1]$ and $[1,2].$ In this case, using the disk method, we would have
  $$V={\int }_{0}^{1}(pi{x}^{2})dx+{\int }_{1}^{2}(pi{(2-x)}^{2})dx.$$
  If we used the shell method instead, we would use functions of $y$ to represent the curves, producing
  $$\begin{matrix}V & ={\int }_{0}^{1}(2piy[(2-y)-y])dy\\ & ={\int }_{0}^{1}(2piy[2-2y])dy.\end{matrix}$$
  Neither of these integrals is particularly onerous, but since the shell method requires only one integral, and the integrand requires less simplification, we should probably go with the shell method in this case.
2. First, sketch the region and the solid of revolution as shown.
  images/CNX_Calc_Figure_06_03_011.jpg
  Looking at the region, it would be problematic to define a horizontal rectangle; the region is bounded on the left and right by the same function. Therefore, we can dismiss the method of shells. The solid has no cavity in the middle, so we can use the method of disks. Then
  $$V={\int }_{0}^{4}pi{(4x-{x}^{2})}^{2}dx.$$

**Checkpoint 6.17.** Select the best method to find the volume of a solid of revolution generated by revolving the given region around the $x\text{-axis},$ and set up the integral to find the volume (do not evaluate the integral): the region bounded by the graphs of $y=2-{x}^{2}$ and $y={x}^{2}.$

**Solution.** Use the method of washers; $V={\int }_{-1}^{1}pi[{(2-{x}^{2})}^{2}-{({x}^{2})}^{2}]dx$

**Hint.** Sketch the region and use Figure 6.33 to decide which integral is easiest to evaluate.

### Key Concepts

- The method of cylindrical shells is another method for using a definite integral to calculate the volume of a solid of revolution. This method is sometimes preferable to either the method of disks or the method of washers because we integrate with respect to the other variable. In some cases, one integral is substantially more complicated than the other.
- The geometry of the functions and the difficulty of the integration are the main factors in deciding which integration method to use.

### Key Equations

|  |  |
|---|---|
| **Method of Cylindrical Shells** | $V={\int }_{a}^{b}(2pixf(x))dx$ |

### Exercises

For the following exercises, find the volume generated when the region between the two curves is rotated around the given axis. Use both the shell method and the washer method. Use technology to graph the functions and draw a typical slice by hand.

**1.** **[T]** Bounded by the curves $y=3x,x=0,$ and $y=3$ rotated around the $y\text{-axis}.$

**2.** **[T]** Bounded by the curves $y=3x,y=0,\;\text{and}\;x=3$ rotated around the $y\text{-axis}.$

**Solution.**

![This figure is a graph in the first quadrant. It is the line y=3x. Under the line and above the x-axis there is a shaded region. The region is bounded to the right at x=3.](images/CNX_Calc_Figure_06_03_202.jpg)

$54pi$ units³

**3.** **[T]** Bounded by the curves $y=3x,y=0,\;\text{and}\;y=3$ rotated around the $x\text{-axis}.$

**4.** **[T]** Bounded by the curves $y=3x,y=0,\;\text{and}\;x=3$ rotated around the $x\text{-axis}.$

**Solution.**

![This figure is a graph in the first quadrant. It is the line y=3x. Under the line and above the x-axis there is a shaded region. The region is bounded to the right at x=3.](images/CNX_Calc_Figure_06_03_204.jpg)

$81pi$ units³

**5.** **[T]** Bounded by the curves $y=2{x}^{3},y=0,\;\text{and}\;x=2$ rotated around the $y\text{-axis}.$

**6.** **[T]** Bounded by the curves $y=2{x}^{3},y=0,\;\text{and}\;x=2$ rotated around the $x\text{-axis}.$

**Solution.**

![This figure is a graph in the first quadrant. It is the increasing curve y=2x^3. Under the curve and above the x-axis there is a shaded region. The region is bounded to the right at x=2.](images/CNX_Calc_Figure_06_03_206.jpg)

$\frac{512pi}{7}$ units³

For the following exercises, use shells to find the volumes of the given solids. Note that the rotated regions lie between the curve and the $x\text{-axis}$ and are rotated around the $y\text{-axis}.$

**7.** $y=1-{x}^{2},x=0,\;\text{and}\;x=1$

**8.** $y=5{x}^{3},x=0,\;\text{and}\;x=1$

**Solution.** $2pi$ units³

**9.** $y=\frac{1}{x},x=1,\;\text{and}\;x=100$

**10.** $y=\sqrt{1-{x}^{2}},x=0,\;\text{and}\;x=1$

**Solution.** $\frac{2pi}{3}$ units³

**11.** $y=\frac{1}{1+{x}^{2}},x=0,\;\text{and}\;x=3$

**12.** $y=\sin  {x}^{2},x=0,\;\text{and}\;x=\sqrt{pi}$

**Solution.** $2pi$ units³

**13.** $y=\frac{1}{\sqrt{1-{x}^{2}}},x=0,\;\text{and}\;x=\frac{1}{2}$

**14.** $y=\sqrt{x},x=0,\;\text{and}\;x=1$

**Solution.** $\frac{4pi}{5}$ units³

**15.** $y={(1+{x}^{2})}^{3},x=0,\;\text{and}\;x=1$

**16.** $y=5{x}^{3}-2{x}^{4},x=0,\;\text{and}\;x=2$

**Solution.** $\frac{64pi}{3}$ units³

For the following exercises, use shells to find the volume generated by rotating the regions between the given curve and $y=0$ around the $x\text{-axis}.$

**17.** $y=\sqrt{1-{x}^{2}},x=0,\;x=1$ and the *x*-axis

**18.** $y={x}^{2},x=0,\;x=2$ and the *x*-axis

**Solution.** $\frac{32pi}{5}$ units³

**19.** $y=\frac{{x}^{3}}{2},\;x=0,\;x=2,$ and the *x*-axis

**20.** $y=\frac{2}{{x}^{2}},\;x=1,\;x=2,$ and the *x*-axis

**Solution.** $\frac{7pi}{6}$

**21.** $x=\frac{1}{1+{y}^{2}},y=4$

**22.** $x=\frac{1+{y}^{2}}{y},y=1,\;y=4,$  and the *y*-axis

**Solution.** $48pi$

**23.** $x=\sqrt{4-{y}^{2}}\text{,}x=0\text{,}y=0$

**24.** $x={y}^{3}-2{y}^{2},\;x=0,\;x=9$

**Solution.** $\frac{308pi}{5}$

**25.** $x=\sqrt{y}+1,\;x=1,\;x=3,$  and the *x*-axis

**26.** $x=\sqrt[3]{27y}\text{and}\;x=\frac{3y}{4}$

**Solution.** $\frac{512pi}{7}$

For the following exercises, find the volume generated when the region between the curves is rotated around the given axis.

**27.** $y=3-x,y=0,x=0,\;\text{and}\;x=2$ rotated around the $y\text{-axis}.$

**28.** $y={x}^{3},x=0,\;\text{and}\;y=8$ rotated around the $y\text{-axis}.$

**Solution.** $\frac{96pi}{5}$

**29.** $y={x}^{2},y=x,$ rotated around the $y\text{-axis}.$

**30.** $y=\sqrt{x},y=0,\;\text{and}\;x=1$ rotated around the line $x=2.$

**Solution.** $\frac{28pi}{15}$ units³

**31.** $y=\frac{1}{4-x},x=1,\;x=2\;\text{and}\;y=0$ rotated around the line $x=4.$

**32.** $y=\sqrt{x}\;\text{and}\;y={x}^{2}$ rotated around the $y\text{-axis}.$

**Solution.** $\frac{3pi}{10}$ units³

**33.** $y=\sqrt{x}\;\text{and}\;y={x}^{2}$ rotated around the line $x=2.$

**34.** $x={y}^{3},x=\frac{1}{y},x=1,\;\text{and}\;x=2$ rotated around the $x\text{-axis}.$

**Solution.** $\mathrm{π}\left( \frac{6\cdot  {2}^{2/3}}{5}-\frac{11}{10} \right)=\frac{\mathrm{π}}{10}\left( 12\cdot  {2}^{2/3}-11 \right)\approx 2.5286$ units³

**35.** $x={y}^{2}\;\text{and}\;y=x$ rotated around the line $y=2.$

**36.** **[T]** Left of $x=\sin  (piy),$ right of $y=x,$ around the $y\text{-axis}.$

**Solution.** $0.9876$ units³

For the following exercises, use technology to graph the region. Determine which method you think would be easiest to use to calculate the volume generated when the function is rotated around the specified axis. Then, use your chosen method to find the volume.

**37.** **[T]** $y={x}^{2}$ and $y=4x$ rotated around the $y\text{-axis}.$

**38.** **[T]** $y=\cos  (pix),y=\sin  (pix),x=\frac{1}{4},\;\text{and}\;x=\frac{5}{4}$ rotated around the $y\text{-axis}.$ This exercise requires advanced technique. You may use technology to perform the integration.

**Solution.**

![This figure is a graph. On the graph are two curves, y=cos(pi times x) and y=sin(pi times x). They are periodic curves resembling waves. The curves intersect in the first quadrant and also the fourth quadrant. The region between the two points of intersection is shaded.](images/CNX_Calc_Figure_06_03_208.jpg)

$3\sqrt{2}$ units³

**39.** **[T]** $y={x}^{2}-2x,x=2,\;\text{and}\;x=4$ rotated around the $y\text{-axis}.$

**40.** **[T]** $y={x}^{2}-2x,x=2,\;\text{and}\;x=4$ rotated around the $x\text{-axis}.$

**Solution.**

![This figure is a graph in the first quadrant. It is the parabola y=x^2-2x. . Under the curve and above the x-axis there is a shaded region. The region begins at x=2 and is bounded to the right at x=4.](images/CNX_Calc_Figure_06_03_210.jpg)

$\frac{496pi}{15}$ units³

**41.** **[T]** $y=3{x}^{3}-2,y=x,\;\text{and}\;x=2$ rotated around the $x\text{-axis}.$

**42.** **[T]** $y=3{x}^{3}-2,y=x,\;\text{and}\;x=2$ rotated around the $y\text{-axis}.$

**Solution.**

![This figure is a graph in the first quadrant. There are two curves on the graph. The first curve is y=3x^2-2 and the second curve is y=x. Between the curves there is a shaded region. The region begins at x=1 and is bounded to the right at x=2.](images/CNX_Calc_Figure_06_03_212.jpg)

$\frac{398pi}{15}$ units³

**43.** **[T]** $x=\sin  (pi{y}^{2})$ and $x=\sqrt{2}y$ rotated around the $x\text{-axis}.$

**44.** **[T]** $x={y}^{2},x={y}^{2}-2y+1,\;\text{and}\;x=2$ rotated around the $y\text{-axis}.$

**Solution.**

![This figure is a graph. There are two curves on the graph. The first curve is x=y^2-2y+1 and is a parabola opening to the right. The second curve is x=y^2 and is a parabola opening to the right. Between the curves there is a shaded region. The shaded region is bounded to the right at x=2.](images/CNX_Calc_Figure_06_03_214.jpg)

$15.9074$ units³

For the following exercises, use the method of shells to approximate the volumes of some common objects, which are pictured in accompanying figures.

**45.** Use the method of shells to find the volume of a sphere of radius $r.$

![This figure has two images. The first is a circle with radius r. The second is a basketball.](images/CNX_Calc_Figure_06_03_217.jpg)

**46.** Use the method of shells to find the volume of a cone with radius $r$ and height $h.$

![This figure has two images. The first is an upside-down cone with radius r and height h. The second is an ice cream cone.](images/CNX_Calc_Figure_06_03_218.jpg)

**Solution.** $\frac{1}{3}pi{r}^{2}h$ units³

**47.** Use the method of shells to find the volume of an ellipsoid $({x}^{2}\text{/}{a}^{2})+({y}^{2}\text{/}{b}^{2})=1$ rotated around the $x\text{-axis}.$

![This figure has two images. The first is an ellipse with a the horizontal distance from the center to the edge and b the vertical distance from the center to the top edge. The second is a watermelon.](images/CNX_Calc_Figure_06_03_219.jpg)

**48.** Use the method of shells to find the volume of a cylinder with radius $r$ and height $h.$

![This figure has two images. The first is a cylinder with radius r and height h. The second is a cylindrical candle.](images/CNX_Calc_Figure_06_03_220.jpg)

**Solution.** $pi{r}^{2}h$ units³

**49.** Use the method of shells to find the volume of the donut created when the circle ${x}^{2}+{y}^{2}=4$ is rotated around the line $x=4.$

![This figure has two images. The first has two ellipses, one inside of the other. The radius of the path between them is 2 units. The second is a doughnut.](images/CNX_Calc_Figure_06_03_221.jpg)

**50.** Consider the region enclosed by the graphs of $y=f(x),y=1+f(x),x=0,y=0,$ and $x=a>0.$ What is the volume of the solid generated when this region is rotated around the $y\text{-axis}?$ Assume that the function is defined over the interval $[0,a].$

**Solution.** $pi{a}^{2}$ units³

**51.** Consider the function $y=f(x),$ which decreases from $f(0)=b$ to $f(1)=0.$ Set up the integrals for determining the volume, using both the shell method and the disk method, of the solid generated when this region, with $x=0$ and $y=0,$ is rotated around the $y\text{-axis}.$ Prove that both methods approximate the same volume. Which method is easier to apply? (*Hint:* Since $f(x)$ is one-to-one, there exists an inverse ${f}^{-1}(y).)$

### Key Terms

- **method of cylindrical shells** — a method of calculating the volume of a solid of revolution by dividing the solid into nested cylindrical shells; this method is different from the methods of disks or washers in that we integrate with respect to the opposite variable


## 6.4. Arc Length of a Curve and Surface Area


**Learning Objectives.**

- Determine the length of a curve, $y=f(x),$ between two points.
- Determine the length of a curve, $x=g(y),$ between two points.
- Find the surface area of a solid of revolution.

In this section, we use definite integrals to find the arc length of a curve. We can think of *arc length* as the distance you would travel if you were walking along the path of the curve. Many real-world applications involve arc length. If a rocket is launched along a parabolic path, we might want to know how far the rocket travels. Or, if a curve on a map represents a road, we might want to know how far we have to drive to reach our destination.

We begin by calculating the arc length of curves defined as functions of $x,$ then we examine the same process for curves defined as functions of $y.$ (The process is identical, with the roles of $x$ and $y$ reversed.) The techniques we use to find arc length can be extended to find the surface area of a surface of revolution, and we close the section with an examination of this concept.

### Arc Length of the Curve *y* = *f*(*x*)

In previous applications of integration, we required the function $f(x)$ to be integrable, or at most continuous. However, for calculating arc length we have a more stringent requirement for $f(x).$ Here, we require $f(x)$ to be differentiable, and furthermore we require its derivative, ${f}^{\prime }(x),$ to be continuous. Functions like this, which have continuous derivatives, are called *smooth*. (This property comes up again in later chapters.)

Let $f(x)$ be a smooth function defined over $[a,b].$ We want to calculate the length of the curve from the point $(a,f(a))$ to the point $(b,f(b)).$ We start by using line segments to approximate the length of the curve. For $i=0,\;1,2\text{,}\dots ,n,$ let $P=\{{x}_{i}\}$ be a regular partition of $[a,b].$ Then, for $i=1,2\text{,}\dots ,n,$ construct a line segment from the point $({x}_{i-1},f({x}_{i-1}))$ to the point $({x}_{i},f({x}_{i})).$ Although it might seem logical to use either horizontal or vertical line segments, we want our line segments to approximate the curve as closely as possible. Figure 6.36 depicts this construct for $n=5.$

![We can approximate the length of a curve by adding line segments.](images/CNX_Calc_Figure_06_04_001.jpg)

To help us find the length of each line segment, we look at the change in vertical distance as well as the change in horizontal distance over each interval. Because we have used a regular partition, the change in horizontal distance over each interval is given by $\Delta x.$ The change in vertical distance varies from interval to interval, though, so we use $\Delta {y}_{i}=f({x}_{i})-f({x}_{i-1})$ to represent the change in vertical distance over the interval $[{x}_{i-1},{x}_{i}],$ as shown in Figure 6.37. Note that some (or all) $\Delta {y}_{i}$ may be negative.

![A representative line segment approximates the curve over the interval $({x}_{i-1},{x}_{i}).$](images/CNX_Calc_Figure_06_04_002.jpg)

By the Pythagorean theorem, the length of the line segment is $\sqrt{{(\Delta x)}^{2}+{(\Delta {y}_{i})}^{2}}.$ We can also write this as $\Delta x\sqrt{1+{((\Delta {y}_{i})\text{/}(\Delta x))}^{2}}.$ Now, by the Mean Value Theorem, there is a point ${x}_{i}^{*}\in [{x}_{i-1},{x}_{i}]$ such that ${f}^{\prime }({x}_{i}^{*})=(\Delta {y}_{i})\text{/}(\Delta x).$ Then the length of the line segment is given by $\Delta x\sqrt{1+{[{f}^{\prime }({x}_{i}^{*})]}^{2}}.$ Adding up the lengths of all the line segments, we get

$$\text{Arc Length}\;\approx \sum_{i=1}^{n}\sqrt{1+{[{f}^{\prime }({x}_{i}^{*})]}^{2}}\;\Delta x.$$

This is a Riemann sum. Taking the limit as $n\to \infty ,$ we have

$$\text{Arc Length}=\lim_{n\to \infty }\sum_{i=1}^{n}\sqrt{1+{[{f}^{\prime }({x}_{i}^{*})]}^{2}}\;\Delta x={\int }_{a}^{b}\sqrt{1+{[{f}^{\prime }(x)]}^{2}}\;dx.$$

We summarize these findings in the following theorem.

> **Arc Length for *y* = *f*(*x*).** Let $f(x)$ be a smooth function over the interval $[a,b].$ Then the arc length of the portion of the graph of $f(x)$ from the point $(a,f(a))$ to the point $(b,\;f(b))$ is given by
> $$\text{Arc Length}={\int }_{a}^{b}\sqrt{1+{[{f}^{\prime }(x)]}^{2}}\;dx.$$

Note that we are integrating an expression involving ${f}^{\prime }(x),$ so we need to be sure ${f}^{\prime }(x)$ is integrable. This is why we require $f(x)$ to be smooth. The following example shows how to apply the theorem.

**Example 6.18.** *Calculating the Arc Length of a Function of *x*.* Let $f(x)=2{x}^{3\text{/}2}.$ Calculate the arc length of the graph of $f(x)$ over the interval $[0,1].$ Round the answer to three decimal places.

**Solution.** We have ${f}^{\prime }(x)=3{x}^{1\text{/}2},$ so ${[{f}^{\prime }(x)]}^{2}=9x.$ Then, the arc length is

$$\begin{matrix}\text{Arc Length} & ={\int }_{a}^{b}\sqrt{1+{[{f}^{\prime }(x)]}^{2}}\;dx\\ & ={\int }_{0}^{1}\sqrt{1+9x}\;dx.\end{matrix}$$

Substitute $u=1+9x.$ Then, $du=9\;dx.$ When $x=0,$ then $u=1,$ and when $x=1,$ then $u=10.$ Thus,

$$\begin{matrix}\text{Arc Length} & ={\int }_{0}^{1}\sqrt{1+9x}\;dx\\ & =\frac{1}{9}{\int }_{0}^{1}\sqrt{1+9x}9dx=\frac{1}{9}{\int }_{1}^{10}\sqrt{u}\;du\\ & ={\frac{1}{9}\cdot  \frac{2}{3}{u}^{3\text{/}2}|}_{1}^{10}=\frac{2}{27}[10\sqrt{10}-1]\approx 2.268\;\text{units}.\end{matrix}$$

**Checkpoint 6.18.** Let $f(x)=(4\text{/}3){x}^{3\text{/}2}.$ Calculate the arc length of the graph of $f(x)$ over the interval $[0,1].$ Round the answer to three decimal places.

**Solution.** $\frac{1}{6}(5\sqrt{5}-1)\approx 1.697$

**Hint.** Use the process from the previous example. Don’t forget to change the limits of integration.

Although it is nice to have a formula for calculating arc length, this particular theorem can generate expressions that are difficult to integrate. We study some techniques for integration in Introduction to Techniques of Integration. In some cases, we may have to use a computer or calculator to approximate the value of the integral.

**Example 6.19.** *Using a Computer or Calculator to Determine the Arc Length of a Function of *x*.* Let $f(x)={x}^{2}.$ Calculate the arc length of the graph of $f(x)$ over the interval $[1,3].$

**Solution.** We have ${f}^{\prime }(x)=2x,$ so ${[{f}^{\prime }(x)]}^{2}=4{x}^{2}.$ Then the arc length is given by

$$\text{Arc Length}={\int }_{a}^{b}\sqrt{1+{[{f}^{\prime }(x)]}^{2}}\;dx={\int }_{1}^{3}\sqrt{1+4{x}^{2}}\;dx.$$

Using a computer to approximate the value of this integral, we get

$${\int }_{1}^{3}\sqrt{1+4{x}^{2}}\;dx\approx 8.26815.$$

**Checkpoint 6.19.** Let $f(x)=\sin  \;x.$ Calculate the arc length of the graph of $f(x)$ over the interval $[0,pi].$ Use a computer or calculator to approximate the value of the integral.

**Solution.** $\text{Arc Length}\approx 3.8202$

**Hint.** Use the process from the previous example.

### Arc Length of the Curve *x* = *g*(*y*)

We have just seen how to approximate the length of a curve with line segments. If we want to find the arc length of the graph of a function of $y,$ we can repeat the same process, except we partition the $y\text{-axis}$ instead of the $x\text{-axis}.$ Figure 6.38 shows a representative line segment.

![A representative line segment over the interval $({y}_{i-1},{y}_{i}).$](images/CNX_Calc_Figure_06_04_003.jpg)

Then the length of the line segment is $\sqrt{{(\Delta y)}^{2}+{(\Delta {x}_{i})}^{2}},$ which can also be written as $\Delta y\sqrt{1+{((\Delta {x}_{i})\text{/}(\Delta y))}^{2}}.$ If we now follow the same development we did earlier, we get a formula for arc length of a function $x=g(y).$

> **Arc Length for *x* = *g*(*y*).** Let $g(y)$ be a smooth function over a $y$ interval $[c,d].$ Then, the arc length of the graph of $g(y)$ from the point $(g(d), d)$ to the point $(g(c), c)$ is given by
> $$\text{Arc Length}={\int }_{c}^{d}\sqrt{1+{[{g}^{\prime }(y)]}^{2}}\;dy.$$

**Example 6.20.** *Calculating the Arc Length of a Function of *y*.* Let $g(y)=3{y}^{3}.$ Calculate the arc length of the graph of $g(y)$ over the interval $[1,2].$

**Solution.** We have ${g}^{\prime }(y)=9{y}^{2},$ so ${[{g}^{\prime }(y)]}^{2}=81{y}^{4}.$ Then the arc length is

$$\text{Arc Length}={\int }_{c}^{d}\sqrt{1+{[{g}^{\prime }(y)]}^{2}}\;dy={\int }_{1}^{2}\sqrt{1+81{y}^{4}}\;dy.$$

Using a computer to approximate the value of this integral, we obtain

$${\int }_{1}^{2}\sqrt{1+81{y}^{4}}\;dy\approx 21.0277.$$

**Checkpoint 6.20.** Let $g(y)=1\text{/}y.$ Calculate the arc length of the graph of $g(y)$ over the interval $[1,4].$ Use a computer or calculator to approximate the value of the integral.

**Solution.** $\text{Arc Length}=3.15018$

**Hint.** Use the process from the previous example.

### Area of a Surface of Revolution

The concepts we used to find the arc length of a curve can be extended to find the surface area of a surface of revolution. *Surface area* is the total area of the outer layer of an object. For objects such as cubes or bricks, the surface area of the object is the sum of the areas of all of its faces. For curved surfaces, the situation is a little more complex. Let $f(x)$ be a nonnegative smooth function over the interval $[a,b].$ We wish to find the surface area of the surface of revolution created by revolving the graph of $y=f(x)$ around the $x\text{-axis}$ as shown in the following figure.

![(a) A curve representing the function $f(x).$ (b) The surface of revolution formed by revolving the graph of $f(x)$ around the $x\text{-axis}.$](images/CNX_Calc_Figure_06_04_004.jpg)

As we have done many times before, we are going to partition the interval $[a,b]$ and approximate the surface area by calculating the surface area of simpler shapes. We start by using line segments to approximate the curve, as we did earlier in this section. For $i=0,1,2\text{,}\dots ,n,$ let $P=\{{x}_{i}\}$ be a regular partition of $[a,b].$ Then, for $i=1,2\text{,}\dots ,n,$ construct a line segment from the point $({x}_{i-1},f({x}_{i-1}))$ to the point $({x}_{i},f({x}_{i})).$ Now, revolve these line segments around the $x\text{-axis}$ to generate an approximation of the surface of revolution as shown in the following figure.

![(a) Approximating $f(x)$ with line segments. (b) The surface of revolution formed by revolving the line segments around the $x\text{-axis}.$](images/CNX_Calc_Figure_06_04_005.jpg)

Notice that when each line segment is revolved around the axis, it produces a band. These bands are actually pieces of cones (think of an ice cream cone with the pointy end cut off). A piece of a cone like this is called a *frustum* of a cone.

To find the surface area of the band, we need to find the lateral surface area, $S,$ of the frustum (the area of just the slanted outside surface of the frustum, not including the areas of the top or bottom faces). Let ${r}_{1}$ and ${r}_{2}$ be the radii of the wide end and the narrow end of the frustum, respectively, and let $l$ be the slant height of the frustum as shown in the following figure.

![A frustum of a cone can approximate a small part of surface area.](images/CNX_Calc_Figure_06_04_006.jpg)

We know the lateral surface area of a cone is given by

$$\text{Lateral Surface Area}=pirs,$$

where $r$ is the radius of the base of the cone and $s$ is the slant height (see the following figure).

![The lateral surface area of the cone is given by $pirs.$](images/CNX_Calc_Figure_06_04_007.jpg)

Since a frustum can be thought of as a piece of a cone, the lateral surface area of the frustum is given by the lateral surface area of the whole cone less the lateral surface area of the smaller cone (the pointy tip) that was cut off (see the following figure).

![Calculating the lateral surface area of a frustum of a cone.](images/CNX_Calc_Figure_06_04_008.jpg)

The cross-sections of the small cone and the large cone are similar triangles, so we see that

$$\frac{{r}_{2}}{{r}_{1}}=\frac{s-l}{s}.$$

Solving for $s,$ we get

$$\begin{matrix}\frac{{r}_{2}}{{r}_{1}} & = & \frac{s-l}{s}\\{r}_{2}s & = & {r}_{1}(s-l)\\{r}_{2}s & = & {r}_{1}s-{r}_{1}l\\{r}_{1}l & = & {r}_{1}s-{r}_{2}s\\{r}_{1}l & = & ({r}_{1}-{r}_{2})s\end{matrix}$$

Then the lateral surface area (SA) of the frustum is

$$\begin{matrix}S & =\;\text{(Lateral SA of large cone)}-\text{(Lateral SA of small cone)}\\ & =pi{r}_{1}s-pi{r}_{2}(s-l)\\ & =pi{r}_{1}s-pi{r}_{2}s+pi{r}_{2}l\\ & =pi({r}_{1}-{r}_{2})s+pi{r}_{2}l\\ & =pi{r}_{1}l+pi{r}_{2}l\\ & =pi({r}_{1}+{r}_{2})l.\end{matrix}$$

Let’s now use this formula to calculate the surface area of each of the bands formed by revolving the line segments around the $x\text{-axis}\text{.}$ A representative band is shown in the following figure.

![A representative band used for determining surface area.](images/CNX_Calc_Figure_06_04_009.jpg)

Note that the slant height of this frustum is just the length of the line segment used to generate it. So, applying the surface area formula, we have

$$\begin{matrix}S & =pi({r}_{1}+{r}_{2})l\\ & =pi(f({x}_{i-1})+f({x}_{i}))\sqrt{\Delta {x}^{2}+{(\Delta {y}_{i})}^{2}}\\ & =pi(f({x}_{i-1})+f({x}_{i}))\Delta x\sqrt{1+{(\frac{\Delta {y}_{i}}{\Delta x})}^{2}}.\end{matrix}$$

Now, as we did in the development of the arc length formula, we apply the Mean Value Theorem to select ${x}_{i}^{*}\in [{x}_{i-1},{x}_{i}]$ such that ${f}^{\prime }({x}_{i}^{*})=(\Delta {y}_{i})\text{/}\Delta x.$ This gives us

$$S=pi(f({x}_{i-1})+f({x}_{i}))\Delta x\sqrt{1+{({f}^{\prime }({x}_{i}^{*}))}^{2}}.$$

Furthermore, since $f(x)$ is continuous, by the Intermediate Value Theorem, there is a point ${x}_{i}^{**}\in [{x}_{i-1},{x}_{i}]$ such that $f({x}_{i}^{**})=(1\text{/}2)[f({x}_{i-1})+f({x}_{i})],$ so we get

$$S=2pif({x}_{i}^{**})\Delta x\sqrt{1+{({f}^{\prime }({x}_{i}^{*}))}^{2}}.$$

Then the approximate surface area of the whole surface of revolution is given by

$$\text{Surface Area}\approx \sum_{i=1}^{n}2pif({x}_{i}^{**})\Delta x\sqrt{1+{({f}^{\prime }({x}_{i}^{*}))}^{2}}.$$

This *almost* looks like a Riemann sum, except we have functions evaluated at two different points, ${x}_{i}^{*}$ and ${x}_{i}^{**},$ over the interval $[{x}_{i-1},{x}_{i}].$ Although we do not examine the details here, it turns out that because $f(x)$ is smooth, if we let $n\to \infty ,$ the limit works the same as a Riemann sum even with the two different evaluation points. This makes sense intuitively. Both ${x}_{i}^{*}$ and ${x}_{i}^{**}$ are in the interval $[{x}_{i-1},{x}_{i}],$ so it makes sense that as $n\to \infty ,$ both ${x}_{i}^{*}$ and ${x}_{i}^{**}$ approach $x.$ Those of you who are interested in the details should consult an advanced calculus text.

Taking the limit as $n\to \infty ,$ we get

$$\text{Surface Area}=\lim_{n\to \infty }\sum_{i=1}^{n}2pif({x}_{i}^{**})\Delta x\sqrt{1+{({f}^{\prime }({x}_{i}^{*}))}^{2}}={\int }_{a}^{b}(2pif(x)\sqrt{1+{({f}^{\prime }(x))}^{2}})dx.$$

As with arc length, we can conduct a similar development for functions of $y$ to get a formula for the surface area of surfaces of revolution about the $y\text{-axis}.$ These findings are summarized in the following theorem.

> **Surface Area of a Surface of Revolution.** Let $f(x)$ be a nonnegative smooth function over the interval $[a,b].$ Then, the surface area of the surface of revolution formed by revolving the graph of $f(x)$ around the *x*-axis is given by
> $$\text{Surface Area}={\int }_{a}^{b}(2pif(x)\sqrt{1+{({f}^{\prime }(x))}^{2}})dx.$$
> Similarly, let $g(y)$ be a nonnegative smooth function over the interval $[c,d].$ Then, the surface area of the surface of revolution formed by revolving the graph of $g(y)$ around the $y\text{-axis}$ is given by
> $$\text{Surface Area}={\int }_{c}^{d}(2pig(y)\sqrt{1+{({g}^{\prime }(y))}^{2}})dy.$$

**Example 6.21.** *Calculating the Surface Area of a Surface of Revolution 1.* Let $f(x)=\sqrt{x}$ over the interval $[1,4].$ Find the surface area of the surface generated by revolving the graph of $f(x)$ around the $x\text{-axis}.$ Round the answer to three decimal places.

**Solution.** The graph of $f(x)$ and the surface of rotation are shown in the following figure.

![(a) The graph of $f(x).$ (b) The surface of revolution.](images/CNX_Calc_Figure_06_04_010.jpg)

We have $f(x)=\sqrt{x}.$ Then, ${f}^{\prime }(x)=1\text{/}(2\sqrt{x})$ and ${({f}^{\prime }(x))}^{2}=1\text{/}(4x).$ Then,

$$\begin{matrix}\text{Surface Area} & ={\int }_{a}^{b}(2pif(x)\sqrt{1+{({f}^{\prime }(x))}^{2}})dx\\ & ={\int }_{1}^{4}(2pi\sqrt{x}\sqrt{1+\frac{1}{4x}})dx\\ & ={\int }_{1}^{4}(2pi\sqrt{x+\frac{1}{4}})dx.\end{matrix}$$

Let $u=x+1\text{/}4.$ Then, $du=dx.$ When $x=1,$ $u=5\text{/}4,$ and when $x=4,$ $u=17\text{/}4.$ This gives us

$$\begin{matrix}{\int }_{1}^{4}(2pi\sqrt{x+\frac{1}{4}})dx & ={\int }_{5\text{/}4}^{17\text{/}4}2pi\sqrt{u}\;du\\ & =2pi{[\frac{2}{3}{u}^{3\text{/}2}]\;|}_{5\text{/}4}^{17\text{/}4}=\frac{pi}{6}[17\sqrt{17}-5\sqrt{5}]\approx 30.846.\end{matrix}$$

**Checkpoint 6.21.** Let $f(x)=\sqrt{1-x}$ over the interval $[0,1\text{/}2].$ Find the surface area of the surface generated by revolving the graph of $f(x)$ around the $x\text{-axis}.$ Round the answer to three decimal places.

**Solution.** $\frac{pi}{6}(5\sqrt{5}-3\sqrt{3})\approx 3.133$

**Hint.** Use the process from the previous example.

**Example 6.22.** *Calculating the Surface Area of a Surface of Revolution 2.* Let $f(x)=y=\sqrt[3]{3x}.$ Consider the portion of the curve where $0\le y\le 2.$ Find the surface area of the surface generated by revolving the graph of $f(x)$ around the $y\text{-axis}.$

**Solution.** Notice that we are revolving the curve around the $y\text{-axis},$ and the interval is in terms of $y,$ so we want to rewrite the function as a function of *y*. We get $x=g(y)=(1\text{/}3){y}^{3}.$ The graph of $g(y)$ and the surface of rotation are shown in the following figure.

![(a) The graph of $g(y).$ (b) The surface of revolution.](images/CNX_Calc_Figure_06_04_011.jpg)

We have $g(y)=(1\text{/}3){y}^{3},$ so ${g}^{\prime }(y)={y}^{2}$ and ${({g}^{\prime }(y))}^{2}={y}^{4}.$ Then

$$\begin{matrix}\text{Surface Area} & ={\int }_{c}^{d}(2pig(y)\sqrt{1+{({g}^{\prime }(y))}^{2}})dy\\ & ={\int }_{0}^{2}(2pi(\frac{1}{3}{y}^{3})\sqrt{1+{y}^{4}})dy\\ & =\frac{2pi}{3}{\int }_{0}^{2}({y}^{3}\sqrt{1+{y}^{4}})dy.\end{matrix}$$

Let $u={y}^{4}+1.$ Then $du=4{y}^{3}dy.$ When $y=0,$ $u=1,$ and when $y=2,$ $u=17.$ Then

$$\begin{matrix}\frac{2pi}{3}{\int }_{0}^{2}({y}^{3}\sqrt{1+{y}^{4}})dy & =\frac{2pi}{3}{\int }_{1}^{17}\frac{1}{4}\sqrt{u}du\\ & =\frac{pi}{6}{[\frac{2}{3}{u}^{3\text{/}2}]\;|}_{1}^{17}=\frac{pi}{9}[{(17)}^{3\text{/}2}-1]\approx 24.118.\end{matrix}$$

**Checkpoint 6.22.** Let $g(y)=\sqrt{9-{y}^{2}}$ over the interval $y\in [0,2].$ Find the surface area of the surface generated by revolving the graph of $g(y)$ around the $y\text{-axis}.$

**Solution.** $12pi$

**Hint.** Use the process from the previous example.

### Key Concepts

- The arc length of a curve can be calculated using a definite integral.
- The arc length is first approximated using line segments, which generates a Riemann sum. Taking a limit then gives us the definite integral formula. The same process can be applied to functions of $y.$
- The concepts used to calculate the arc length can be generalized to find the surface area of a surface of revolution.
- The integrals generated by both the arc length and surface area formulas are often difficult to evaluate. It may be necessary to use a computer or calculator to approximate the values of the integrals.

### Key Equations

|  |  |
|---|---|
| **Arc Length of a Function of *x*** | $\text{Arc Length}={\int }_{a}^{b}\sqrt{1+{[{f}^{\prime }(x)]}^{2}}\;dx$ |
| **Arc Length of a Function of *y*** | $\text{Arc Length}={\int }_{c}^{d}\sqrt{1+{[{g}^{\prime }(y)]}^{2}}\;dy$ |
| **Surface Area of a Function of *x*** | $\text{Surface Area}={\int }_{a}^{b}(2pif(x)\sqrt{1+{({f}^{\prime }(x))}^{2}})dx$ |

### Exercises

For the following exercises, find the length of the functions over the given interval.

**1.** $y=5x\;\text{from}\;x=0\;\text{to}\;x=2$

**Solution.** $2\sqrt{26}$

**2.** $y=-\frac{1}{2}x+25\;\text{from}\;x=1\;\text{to}\;x=4$

**3.** $x=4y\;\text{from}\;y=-1\;\text{to}\;y=1$

**Solution.** $2\sqrt{17}$

**4.** Pick an arbitrary linear function $x=g(y)$ over any interval of your choice $({y}_{1},{y}_{2}).$ Determine the length of the function and then prove the length is correct by using geometry.

**5.** Find the surface area of the volume generated when the curve $y=\sqrt{x}$ revolves around the $x\text{-axis}$ from $(1,1)$ to $(4,2),$ as seen here.

![This figure is a surface. It has been formed by rotating the curve y=squareroot(x) about the x-axis. The surface is inside of a cube to show 3-dimensions.](images/CNX_Calc_Figure_06_04_201.jpg)

**Solution.** $\frac{pi}{6}(17\sqrt{17}-5\sqrt{5})$

**6.** Find the surface area of the volume generated when the curve $y={x}^{2}$ revolves around the $y\text{-axis}$ from $(1,\;1)$ to $(3,9).$

![This figure is a surface. It has an elliptical shape to the top, forming a “bowl”.](images/CNX_Calc_Figure_06_04_202.jpg)

For the following exercises, find the lengths of the functions of $x$ over the given interval. If you cannot evaluate the integral exactly, use technology to approximate it.

**7.** $y={x}^{3\text{/}2}$ from $(0,0)\;\text{to}\;(1,1)$

**Solution.** $\frac{13\sqrt{13}-8}{27}$

**8.** $y={x}^{2\text{/}3}$ from $(1,1)\;\text{to}\;(8,4)$

**9.** $y=\frac{1}{3}{({x}^{2}+2)}^{3\text{/}2}$ from $x=0\;\text{to}\;x=1$

**Solution.** $\frac{4}{3}$

**10.** $y=\frac{1}{3}{({x}^{2}-2)}^{3\text{/}2}$ from $x=2$ to $x=4$

**11.** **[T]** $y={e}^{x}$ on $x=0$ to $x=1$

**Solution.** $2.0035$

**12.** $y=\frac{{x}^{3}}{3}+\frac{1}{4x}$ from $x=1\;\text{to}\;x=3$

**13.** $y=\frac{{x}^{4}}{4}+\frac{1}{8{x}^{2}}$ from $x=1\;\text{to}\;x=2$

**Solution.** $\frac{123}{32}$

**14.** $y=\frac{2{x}^{3\text{/}2}}{3}-\frac{{x}^{1\text{/}2}}{2}$ from $x=1\;\text{to}\;x=4$

**15.** $y=\frac{1}{27}{(9{x}^{2}+6)}^{3\text{/}2}$ from $x=0\;\text{to}\;x=2$

**Solution.** $10$

**16.** **[T]** $y=\sin  \;x$ on $x=0\;\text{to}\;x=pi$

For the following exercises, find the lengths of the functions of $y$ over the given interval. If you cannot evaluate the integral exactly, use technology to approximate it.

**17.** $y=\frac{5-3x}{4}$ from $y=0$ to $y=4$

**Solution.** $\frac{20}{3}$

**18.** $x=\frac{1}{2}({e}^{y}+{e}^{-y})$ from $y=-1\;\text{to}\;y=1$

**19.** $x=5{y}^{3\text{/}2}$ from $y=0$ to $y=1$

**Solution.** $\frac{1}{675}(229\sqrt{229}-8)$

**20.** **[T]** $x={y}^{2}$ from $y=0$ to $y=1$

**21.** $x=\sqrt{y}$ from $y=0\;\text{to}\;y=1$

**Solution.** $\frac{1}{8}(4\sqrt{5}+\ln  (9+4\sqrt{5}))$

**22.** $x=\frac{2}{3}{({y}^{2}+1)}^{3\text{/}2}$ from $y=1$ to $y=3$

**23.** **[T]** $x=\tan  \;y$ from $y=0$ to $y=\frac{3}{4}$

**Solution.** $1.201$

**24.** **[T]** $x={\cos  }^{2}y$ from $y=-\frac{pi}{2}$ to $y=\frac{pi}{2}$

**25.** **[T]** $x={4}^{y}$ from $y=0\;\text{to}\;y=2$

**Solution.** $15.2341$

**26.** **[T]** $x=\ln  (y)$ on $y=\frac{1}{e}$ to $y=e$

For the following exercises, find the surface area of the volume generated when the following curves revolve around the $x\text{-axis}.$ If you cannot evaluate the integral exactly, use your calculator to approximate it.

**27.** $y=\sqrt{x}$ from $x=2$ to $x=6$

**Solution.** $\frac{49pi}{3}$

**28.** $y={x}^{3}$ from $x=0$ to $x=1$

**29.** $y=7x$ from $x=-1\;\text{to}\;x=1$

**Solution.** $70pi\sqrt{2}$

**30.** **[T]** $y=\frac{1}{{x}^{2}}$ from $x=1\;\text{to}\;x=3$

**31.** $y=\sqrt{4-{x}^{2}}$ from $x=0\;\text{to}\;x=2$

**Solution.** $8pi$

**32.** $y=\sqrt{4-{x}^{2}}$ from $x=-1\;\text{to}\;x=1$

**33.** $y=5x$ from $x=1\;\text{to}\;x=5$

**Solution.** $120pi\sqrt{26}$

**34.** **[T]** $y=\tan  \;x$ from $x=-\frac{pi}{4}\;\text{to}\;x=\frac{pi}{4}$

For the following exercises, find the surface area of the volume generated when the following curves revolve around the $y\text{-axis}\text{.}$ If you cannot evaluate the integral exactly, use your calculator to approximate it.

**35.** $y={x}^{2}$ from $x=0\;\text{to}\;x=2$

**Solution.** $\frac{pi}{6}(17\sqrt{17}-1)$

**36.** $y=\frac{1}{2}{x}^{2}+\frac{1}{2}$ from $x=0\;\text{to}\;x=1$

**37.** $y=x+1$ from $x=0\;\text{to}\;x=3$

**Solution.** $9\sqrt{2}pi$

**38.** **[T]** $y=\frac{1}{x}$ from $x=\frac{1}{2}$ to $x=1$

**39.** $y=\sqrt[3]{x}$ from $x=1\;\text{to}\;x=27$

**Solution.** $\frac{10\sqrt{10}pi}{27}(73\sqrt{73}-1)$

**40.** **[T]** $y=3{x}^{4}$ from $x=0$ to $x=1$

**41.** **[T]** $y=\frac{1}{\sqrt{x}}$ from $x=1$ to $x=3$

**Solution.** $25.645$

**42.** **[T]** $y=\cos  \;x$ from $x=0$ to $x=\frac{pi}{2}$

**43.** The base of a lamp is constructed by revolving a quarter circle $y=\sqrt{2x-{x}^{2}}$ around the $y\text{-axis}$ from $x=1$ to $x=2,$ as seen here. Create an integral for the surface area of this curve and compute it.

![This figure is a surface. It is half of a torus created by rotating the curve y=squareroot(2x-x^2) about the x-axis.](images/CNX_Calc_Figure_06_04_203.jpg)

**Solution.** $\mathrm{π}(2+\mathrm{π})$

**44.** A light bulb is a sphere with radius $1\text{/}2$ in. with the bottom sliced off to fit exactly onto a cylinder of radius $1\text{/}4$ in. and length $1\text{/}3$ in., as seen here. The sphere is cut off at the bottom to fit exactly onto the cylinder, so the radius of the cut is $1\text{/}4$ in. Find the surface area (not including the top or bottom of the cylinder).

![This figure has two images. The first is a sphere on top of a cylinder. The second is a lightbulb.](images/CNX_Calc_Figure_06_04_204.jpg)

**45.** **[T]** A lampshade is constructed by rotating $y=1\text{/}x$ around the $x\text{-axis}$ from $y=1$ to $y=2,$ as seen here. Determine how much material you would need to construct this lampshade—that is, the surface area—accurate to four decimal places.

![This figure has two images. The first is similar to a frustum of a cone with edges bending inwards. The second is a lamp shade.](images/CNX_Calc_Figure_06_04_205.jpg)

**Solution.** $10.5017$

**46.** **[T]** An anchor drags behind a boat according to the function $y=24{e}^{-x\text{/}2}-24,$ where $y$ represents the depth beneath the boat and $x$ is the horizontal distance of the anchor from the back of the boat. If the anchor is $23$ ft below the boat, how much rope do you have to pull to reach the anchor? Round your answer to three decimal places.

**47.** **[T]** You are building a bridge that will span $10$ ft. You intend to add decorative rope in the shape of $y=5|\sin  ((xpi)\text{/}5)|,$ where $x$ is the distance in feet from one end of the bridge. Find out how much rope you need to buy, measured in a whole number of feet.

**Solution.** $24$ ft

For the following exercises, find the exact arc length for the following problems over the given interval.

**48.** $y=\ln  (\sin  \;x)$ from $x=pi\text{/}4$ to $x=(3pi)\text{/}4.$ (*Hint:* Recall trigonometric identities.)

**49.** **[T]** Draw graphs of $y={x}^{2},$ $y={x}^{6},$ and $y={x}^{10}.$ For $y={x}^{n},$ as $n$ increases, formulate a prediction on the arc length from $(0,0)$ to $(1,1).$ Now, compute the lengths of these three functions and determine whether your prediction is correct.

**Solution.** $2$

**50.** Compare the lengths of the parabola $x={y}^{2}$ and the line $x=by$ from $(0,0)\;\text{to}\;({b}^{2},b)$ as $b$ increases. What do you notice?

**51.** Solve for the length of $x={y}^{2}$ from $(0,0)\;\text{to}\;(1,1).$ Show that $x=(1\text{/}2){y}^{2}$ from $(0,0)$ to $(2,\;2)$ is twice as long. Graph both functions and explain why this is so.

**Solution.** Answers may vary

**52.** **[T]** Which is longer between $(1,\;1)$ and $(2,1\text{/}2)\text{:}$ the hyperbola $y=1\text{/}x$ or the graph of $x+2y=3?$

**53.** Explain why the surface area is infinite when $y=1\text{/}x$ is rotated around the $x\text{-axis}$ for $1\le x<\infty ,$ but the volume is finite.

**Solution.** For more information, look up Gabriel’s Horn.

### Key Terms

- **arc length** — the arc length of a curve can be thought of as the distance a person would travel along the path of the curve
- **frustum** — a portion of a cone; a frustum is constructed by cutting the cone with a plane parallel to the base
- **surface area** — the surface area of a solid is the total area of the outer layer of the object; for objects such as cubes or bricks, the surface area of the object is the sum of the areas of all of its faces


## 6.5. Physical Applications


**Learning Objectives.**

- Determine the mass of a one-dimensional object from its linear density function.
- Determine the mass of a two-dimensional circular object from its radial density function.
- Calculate the work done by a variable force acting along a line.
- Calculate the work done in pumping a liquid from one height to another.
- Find the hydrostatic force against a submerged vertical plate.

In this section, we examine some physical applications of integration. Let’s begin with a look at calculating mass from a density function. We then turn our attention to work, and close the section with a study of hydrostatic force.

### Mass and Density

We can use integration to develop a formula for calculating mass based on a density function. First we consider a thin rod or wire. Orient the rod so it aligns with the $x\text{-axis,}$ with the left end of the rod at $x=a$ and the right end of the rod at $x=b$ (Figure 6.47). Note that although we depict the rod with some thickness in the figures, for mathematical purposes we assume the rod is thin enough to be treated as a one-dimensional object.

![We can calculate the mass of a thin rod oriented along the $x\text{-axis}$ by integrating its density function.](images/CNX_Calc_Figure_06_05_001.jpg)

If the rod has constant density $rho,$ given in terms of mass per unit length, then the mass of the rod is just the product of the density and the length of the rod: $(b-a)rho.$ If the density of the rod is not constant, however, the problem becomes a little more challenging. When the density of the rod varies from point to point, we use a linear *density function*, $rho(x),$ to denote the density of the rod at any point, $x.$ Let $rho(x)$ be an integrable linear density function. Now, for $i=0,1,2\text{,}\dots ,n$ let $P=\{{x}_{i}\}$ be a regular partition of the interval $[a,b],$ and for $i=1,2\text{,}\dots ,n$ choose an arbitrary point ${x}_{i}^{*}\in [{x}_{i-1},{x}_{i}].$ Figure 6.48 shows a representative segment of the rod.

![A representative segment of the rod.](images/CNX_Calc_Figure_06_05_002.jpg)

The mass ${m}_{i}$ of the segment of the rod from ${x}_{i-1}$ to ${x}_{i}$ is approximated by

$${m}_{i}\approx rho({x}_{i}^{*})({x}_{i}-{x}_{i-1})=rho({x}_{i}^{*})\Delta x.$$

Adding the masses of all the segments gives us an approximation for the mass of the entire rod:

$$m=\sum_{i=1}^{n}{m}_{i}\approx \sum_{i=1}^{n}rho({x}_{i}^{*})\Delta x.$$

This is a Riemann sum. Taking the limit as $n\to \infty ,$ we get an expression for the exact mass of the rod:

$$m=\lim_{n\to \infty }\sum_{i=1}^{n}rho({x}_{i}^{*})\Delta x={\int }_{a}^{b}rho(x)dx.$$

We state this result in the following theorem.

> **Mass–Density Formula of a One-Dimensional Object.** Given a thin rod oriented along the $x\text{-axis}$ over the interval $[a,b],$ let $rho(x)$ denote a linear density function giving the density of the rod at a point *x* in the interval. Then the mass of the rod is given by
> $$m={\int }_{a}^{b}rho(x)dx.$$

We apply this theorem in the next example.

**Example 6.23.** *Calculating Mass from Linear Density.* Consider a thin rod oriented on the *x*-axis over the interval $[pi\text{/}2,pi].$ If the density of the rod is given by $rho(x)=\sin  \;x,$ what is the mass of the rod?

**Solution.** Applying Section 6.6 directly, we have

$$m={\int }_{a}^{b}rho(x)dx={\int }_{pi\text{/}2}^{pi}\sin  \;x\;dx={-\cos  \;x|}_{pi\text{/}2}^{pi}=1.$$

**Checkpoint 6.23.** Consider a thin rod oriented on the *x*-axis over the interval $[1,3].$ If the density of the rod is given by $rho(x)=2{x}^{2}+3,$ what is the mass of the rod?

**Solution.** $70\text{/}3$

**Hint.** Use the process from the previous example.

We now extend this concept to find the mass of a two-dimensional disk of radius $r.$ As with the rod we looked at in the one-dimensional case, here we assume the disk is thin enough that, for mathematical purposes, we can treat it as a two-dimensional object. We assume the density is given in terms of mass per unit area (called *area density*), and further assume the density varies only along the disk’s radius (called *radial density*). We orient the disk in the $xy\text{-plane,}$ with the center at the origin. Then, the density of the disk can be treated as a function of $x,$ denoted $rho(x).$ We assume $rho(x)$ is integrable. Because density is a function of $x,$ we partition the interval from $[0,r]$ along the $x\text{-axis}.$ For $i=0,1,2\text{,}\dots ,n,$ let $P=\{{x}_{i}\}$ be a regular partition of the interval $[0,r],$ and for $i=1,2\text{,}\dots ,n,$ choose an arbitrary point ${x}_{i}^{*}\in [{x}_{i-1},{x}_{i}].$ Now, use the partition to break up the disk into thin (two-dimensional) washers. A disk and a representative washer are depicted in the following figure.

![(a) A thin disk in the *xy*-plane. (b) A representative washer.](images/CNX_Calc_Figure_06_05_003.jpg)

We now approximate the density and area of the washer to calculate an approximate mass, ${m}_{i}.$ Note that the area of the washer is given by

$$\begin{matrix}{A}_{i} & =pi{({x}_{i})}^{2}-pi{({x}_{i-1})}^{2}\\ & =pi[{x}_{i}^{2}-{x}_{i-1}^{2}]\\ & =pi({x}_{i}+{x}_{i-1})({x}_{i}-{x}_{i-1})\\ & =pi({x}_{i}+{x}_{i-1})\Delta x.\end{matrix}$$

You may recall that we had an expression similar to this when we were computing volumes by shells. As we did there, we use ${x}_{i}^{*}\approx ({x}_{i}+{x}_{i-1})\text{/}2$ to approximate the average radius of the washer. We obtain

$${A}_{i}=pi({x}_{i}+{x}_{i-1})\Delta x\approx 2pi{x}_{i}^{*}\Delta x.$$

Using $rho({x}_{i}^{*})$ to approximate the density of the washer, we approximate the mass of the washer by

$${m}_{i}\approx 2pi{x}_{i}^{*}rho({x}_{i}^{*})\Delta x.$$

Adding up the masses of the washers, we see the mass $m$ of the entire disk is approximated by

$$m=\sum_{i=1}^{n}{m}_{i}\approx \sum_{i=1}^{n}2pi{x}_{i}^{*}rho({x}_{i}^{*})\Delta x.$$

We again recognize this as a Riemann sum, and take the limit as $n\to \infty .$ This gives us

$$m=\lim_{n\to \infty }\sum_{i=1}^{n}2pi{x}_{i}^{*}rho({x}_{i}^{*})\Delta x={\int }_{0}^{r}2pixrho(x)dx.$$

We summarize these findings in the following theorem.

> **Mass–Density Formula of a Circular Object.** Let $rho(x)$ be an integrable function representing the radial density of a disk of radius $r.$ Then the mass of the disk is given by
> $$m={\int }_{0}^{r}2pixrho(x)dx.$$

**Example 6.24.** *Calculating Mass from Radial Density.* Let $rho(x)=\sqrt{x}$ represent the radial density of a disk. Calculate the mass of a disk of radius 4.

**Solution.** Applying the formula, we find

$$\begin{matrix}m & ={\int }_{0}^{r}2pixrho(x)dx\\ & ={\int }_{0}^{4}2pix\sqrt{x}dx=2pi{\int }_{0}^{4}{x}^{3\text{/}2}dx\\ & =2pi{\frac{2}{5}{x}^{5\text{/}2}|}_{0}^{4}=\frac{4pi}{5}[32]=\frac{128pi}{5}.\end{matrix}$$

**Checkpoint 6.24.** Let $rho(x)=3x+2$ represent the radial density of a disk. Calculate the mass of a disk of radius 2.

**Solution.** $24pi$

**Hint.** Use the process from the previous example.

### Work Done by a Force

We now consider work. In physics, work is related to force, which is often intuitively defined as a push or pull on an object. When a force moves an object, we say the force does work on the object. In other words, work can be thought of as the amount of energy it takes to move an object. According to physics, when we have a constant force, work can be expressed as the product of force and distance.

In the English system, the unit of force is the pound and the unit of distance is the foot, so work is given in foot-pounds. In the metric system, kilograms and meters are used. One newton is the force needed to accelerate $1$ kilogram of mass at the rate of $1$ m/sec². Thus, the most common unit of work is the newton-meter. This same unit is also called the *joule*. Both are defined as kilograms times meters squared over seconds squared $(\text{kg}\cdot  {\text{m}}^{2}\text{/}{\text{s}}^{2}).$

When we have a constant force, things are pretty easy. It is rare, however, for a force to be constant. The work done to compress (or elongate) a spring, for example, varies depending on how far the spring has already been compressed (or stretched). We look at springs in more detail later in this section.

Suppose we have a variable force $F(x)$ that moves an object in a positive direction along the *x*-axis from point $a$ to point $b.$ To calculate the work done, we partition the interval $[a,b]$ and estimate the work done over each subinterval. So, for $i=0,1,2\text{,}\dots ,n,$ let $P=\{{x}_{i}\}$ be a regular partition of the interval $[a,b],$ and for $i=1,2\text{,}\dots ,n,$ choose an arbitrary point ${x}_{i}^{*}\in [{x}_{i-1},{x}_{i}].$ To calculate the work done to move an object from point ${x}_{i-1}$ to point ${x}_{i},$ we assume the force is roughly constant over the interval, and use $F({x}_{i}^{*})$ to approximate the force. The work done over the interval $[{x}_{i-1},{x}_{i}],$ then, is given by

$${W}_{i}\approx F({x}_{i}^{*})({x}_{i}-{x}_{i-1})=F({x}_{i}^{*})\Delta x.$$

Therefore, the work done over the interval $[a,b]$ is approximately

$$W=\sum_{i=1}^{n}{W}_{i}\approx \sum_{i=1}^{n}F({x}_{i}^{*})\Delta x.$$

Taking the limit of this expression as $n\to \infty$ gives us the exact value for work:

$$W=\lim_{n\to \infty }\sum_{i=1}^{n}F({x}_{i}^{*})\Delta x={\int }_{a}^{b}F(x)dx.$$

Thus, we can define work as follows.

> **Definition.** If a variable force $F(x)$ moves an object in a positive direction along the *x*-axis from point *a* to point *b*, then the *work* done on the object is
> $$W={\int }_{a}^{b}F(x)dx.$$

Note that if *F* is constant, the integral evaluates to $F\cdot  (b-a)=F\cdot  d,$ which is the formula we stated at the beginning of this section.

Now let’s look at the specific example of the work done to compress or elongate a spring. Consider a block attached to a horizontal spring. The block moves back and forth as the spring stretches and compresses. Although in the real world we would have to account for the force of friction between the block and the surface on which it is resting, we ignore friction here and assume the block is resting on a frictionless surface. When the spring is at its natural length (at rest), the system is said to be at equilibrium. In this state, the spring is neither elongated nor compressed, and in this equilibrium position the block does not move until some force is introduced. We orient the system such that $x=0$ corresponds to the equilibrium position (see the following figure).

![A block attached to a horizontal spring at equilibrium, compressed, and elongated.](images/CNX_Calc_Figure_06_05_004.jpg)

According to *Hooke’s law*, the force required to compress or stretch a spring from an equilibrium position is given by $F(x)=kx,$ for some constant $k.$ The value of $k$ depends on the physical characteristics of the spring. The constant $k$ is called the *spring constant* and is always positive. We can use this information to calculate the work done to compress or elongate a spring, as shown in the following example.

**Example 6.25.** *The Work Required to Stretch or Compress a Spring.* Suppose it takes a force of $10$ N (in the negative direction) to compress a spring $0.2$ m from the equilibrium position. How much work is done to stretch the spring $0.5$ m from the equilibrium position?

**Solution.** First find the spring constant, $k.$ When $x=-0.2,$ we know $F(x)=-10,$ so

$$\begin{matrix}F(x) & = & kx\\-10 & = & k(-0.2)\\k & = & 50\end{matrix}$$

and $F(x)=50x.$ Then, to calculate work, we integrate the force function, obtaining

$$W={\int }_{a}^{b}F(x)dx={\int }_{0}^{0.5}50x\;dx={25{x}^{2}|}_{0}^{0.5}=6.25.$$

The work done to stretch the spring is $6.25$ J.

**Checkpoint 6.25.** Suppose it takes a force of $8$ lb to stretch a spring $6$ in. from the equilibrium position. How much work is done to stretch the spring $1$ ft from the equilibrium position?

**Solution.** $8$ ft-lb

**Hint.** Use the process from the previous example. Be careful with units.

### Work Done in Pumping

Consider the work done to pump water (or some other liquid) out of a tank. Pumping problems are a little more complicated than spring problems because many of the calculations depend on the shape and size of the tank. In addition, instead of being concerned about the work done to move a single mass, we are looking at the work done to move a volume of water, and it takes more work to move the water from the bottom of the tank than it does to move the water from the top of the tank.

We examine the process in the context of a cylindrical tank, then look at a couple of examples using tanks of different shapes. Assume a cylindrical tank of radius $4$ m and height $10$ m is filled to a depth of 8 m. How much work does it take to pump all the water over the top edge of the tank?

The first thing we need to do is define a frame of reference. We let $x$ represent the vertical distance below the top of the tank. That is, we orient the $x\text{-axis}$ vertically, with the origin at the top of the tank and the downward direction being positive (see the following figure).

![How much work is needed to empty a tank partially filled with water?](images/CNX_Calc_Figure_06_05_005.jpg)

Using this coordinate system, the water extends from $x=2$ to $x=10.$ Therefore, we partition the interval $[2,\;10]$ and look at the work required to lift each individual “layer” of water. So, for $i=0,1,2\text{,}\dots ,n,$ let $P=\{{x}_{i}\}$ be a regular partition of the interval $[2,\;10],$ and for $i=1,2\text{,}\dots ,n,$ choose an arbitrary point ${x}_{i}^{*}\in [{x}_{i-1},{x}_{i}].$ Figure 6.52 shows a representative layer.

![A representative layer of water.](images/CNX_Calc_Figure_06_05_006.jpg)

In pumping problems, the force required to lift the water to the top of the tank is the force required to overcome gravity, so it is equal to the weight of the water. Given that the weight-density of water is $9800$ N/m³, or $62.4$ lb/ft³, calculating the volume of each layer gives us the weight. In this case, we have

$$V=pi{(4)}^{2}\Delta x=16pi\Delta x.$$

Then, the force needed to lift each layer is

$$F=9800\cdot  16pi\Delta x=156,800pi\Delta x.$$

Note that this step becomes a little more difficult if we have a noncylindrical tank. We look at a noncylindrical tank in the next example.

We also need to know the distance the water must be lifted. Based on our choice of coordinate systems, we can use ${x}_{i}^{*}$ as an approximation of the distance the layer must be lifted. Then the work to lift the $i\text{th}$ layer of water ${W}_{i}$ is approximately

$${W}_{i}\approx 156,800pi{x}_{i}^{*}\Delta x.$$

Adding the work for each layer, we see the approximate work to empty the tank is given by

$$W=\sum_{i=1}^{n}{W}_{i}\approx \sum_{i=1}^{n}156,800pi{x}_{i}^{*}\Delta x.$$

This is a Riemann sum, so taking the limit as $n\to \infty ,$ we get

$$\begin{matrix}W & =\lim_{n\to \infty }\sum_{i=1}^{n}156,800pi{x}_{i}^{*}\Delta x\\ & =156,800pi{\int }_{2}^{10}xdx\\ & =156,800pi{[\frac{{x}^{2}}{2}]\;|}_{2}^{10}=7,526,400pi\approx 23,644,883.\end{matrix}$$

The work required to empty the tank is approximately 23,650,000 J.

For pumping problems, the calculations vary depending on the shape of the tank or container. The following problem-solving strategy lays out a step-by-step process for solving pumping problems.

> **Solving Pumping Problems.**
> 1. Sketch a picture of the tank and select an appropriate frame of reference.
> 2. Calculate the volume of a representative layer of water.
> 3. Multiply the volume by the weight-density of water to get the force.
> 4. Calculate the distance the layer of water must be lifted.
> 5. Multiply the force and distance to get an estimate of the work needed to lift the layer of water.
> 6. Sum the work required to lift all the layers. This expression is an estimate of the work required to pump out the desired amount of water, and it is in the form of a Riemann sum.
> 7. Take the limit as $n\to \infty$ and evaluate the resulting integral to get the exact work required to pump out the desired amount of water.

We now apply this problem-solving strategy in an example with a noncylindrical tank.

**Example 6.26.** *A Pumping Problem with a Noncylindrical Tank.* Assume a tank in the shape of an inverted cone, with height $12$ ft and base radius $4$ ft. The tank is full to start with, and water is pumped over the upper edge of the tank until the height of the water remaining in the tank is $4$ ft. How much work is required to pump out that amount of water?

**Solution.** The tank is depicted in Figure 6.53. As we did in the example with the cylindrical tank, we orient the $x\text{-axis}$ vertically, with the origin at the top of the tank and the downward direction being positive (step 1).

![A water tank in the shape of an inverted cone.](images/CNX_Calc_Figure_06_05_007.jpg)

The tank starts out full and ends with $4$ ft of water left, so, based on our chosen frame of reference, we need to partition the interval $[0,8].$ Then, for $i=0,1,2\text{,}\dots ,n,$ let $P=\{{x}_{i}\}$ be a regular partition of the interval $[0,8],$ and for $i=1,2\text{,}\dots ,n,$ choose an arbitrary point ${x}_{i}^{*}\in [{x}_{i-1},{x}_{i}].$ We can approximate the volume of a layer by using a disk, then use similar triangles to find the radius of the disk (see the following figure).

![Using similar triangles to express the radius of a disk of water.](images/CNX_Calc_Figure_06_05_008.jpg)

From properties of similar triangles, we have

$$\begin{matrix}\frac{{r}_{i}}{12-{x}_{i}^{*}} & = & \frac{4}{12}=\frac{1}{3}\\3{r}_{i} & = & 12-{x}_{i}^{*}\\{r}_{i} & = & \frac{12-{x}_{i}^{*}}{3}\\ & = & 4-\frac{{x}_{i}^{*}}{3}.\end{matrix}$$

Then the volume of the disk is

$${V}_{i}=pi{(4-\frac{{x}_{i}^{*}}{3})}^{2}\Delta x\;\text{(step 2).}$$

The weight-density of water is $62.4$ lb/ft³, so the force needed to lift each layer is approximately

$${F}_{i}\approx 62.4pi{(4-\frac{{x}_{i}^{*}}{3})}^{2}\Delta x\;\text{(step 3).}$$

Based on the diagram, the distance the water must be lifted is approximately ${x}_{i}^{*}$ feet (step 4), so the approximate work needed to lift the layer is

$${W}_{i}\approx 62.4pi{x}_{i}^{*}{(4-\frac{{x}_{i}^{*}}{3})}^{2}\Delta x\;\text{(step 5).}$$

Summing the work required to lift all the layers, we get an approximate value of the total work:

$$W=\sum_{i=1}^{n}{W}_{i}\approx \sum_{i=1}^{n}62.4pi{x}_{i}^{*}{(4-\frac{{x}_{i}^{*}}{3})}^{2}\Delta x\;\text{(step 6).}$$

Taking the limit as $n\to \infty ,$ we obtain

$$\begin{matrix}W & =\lim_{n\to \infty }\sum_{i=1}^{n}62.4pi{x}_{i}^{*}{(4-\frac{{x}_{i}^{*}}{3})}^{2}\Delta x\\ & ={\int }_{0}^{8}62.4pix{(4-\frac{x}{3})}^{2}dx\\ & =62.4pi{\int }_{0}^{8}x(16-\frac{8x}{3}+\frac{{x}^{2}}{9})dx=62.4pi{\int }_{0}^{8}(16x-\frac{8{x}^{2}}{3}+\frac{{x}^{3}}{9})dx\\ & =62.4pi{[8{x}^{2}-\frac{8{x}^{3}}{9}+\frac{{x}^{4}}{36}]\;|}_{0}^{8}=10,649.6pi\approx 33,456.7.\end{matrix}$$

It takes approximately $33,450$ ft-lb of work to empty the tank to the desired level.

**Checkpoint 6.26.** A tank is in the shape of an inverted cone, with height $10$ ft and base radius 6 ft. The tank is filled to a depth of 8 ft to start with, and water is pumped over the upper edge of the tank until 3 ft of water remain in the tank. How much work is required to pump out that amount of water?

**Solution.** Approximately $43,255.2$ ft-lb

**Hint.** Use the process from the previous example.

### Hydrostatic Force and Pressure

In this last section, we look at the force and pressure exerted on an object submerged in a liquid. In the English system, force is measured in pounds. In the metric system, it is measured in newtons. Pressure is force per unit area, so in the English system we have pounds per square foot (or, perhaps more commonly, pounds per square inch, denoted psi). In the metric system we have newtons per square meter, also called *pascals*.

Let’s begin with the simple case of a plate of area $A$ submerged horizontally in water at a depth *s* (Figure 6.55). Then, the force exerted on the plate is simply the weight of the water above it, which is given by $F=rhoAs,$ where $rho$ is the weight density of water (weight per unit volume). To find the *hydrostatic pressure*—that is, the pressure exerted by water on a submerged object—we divide the force by the area. So the pressure is $p=F\text{/}A=rhos.$

![A plate submerged horizontally in water.](images/CNX_Calc_Figure_06_05_009.jpg)

By Pascal’s principle, the pressure at a given depth is the same in all directions, so it does not matter if the plate is submerged horizontally or vertically. So, as long as we know the depth, we know the pressure. We can apply Pascal’s principle to find the force exerted on surfaces, such as dams, that are oriented vertically. We cannot apply the formula $F=rhoAs$ directly, because the depth varies from point to point on a vertically oriented surface. So, as we have done many times before, we form a partition, a Riemann sum, and, ultimately, a definite integral to calculate the force.

Suppose a thin plate is submerged in water. We choose our frame of reference such that the *x*-axis is oriented vertically, with the downward direction being positive, and point $x=0$ corresponding to a logical reference point. Let $s(x)$ denote the depth at point *x*. Note we often let $x=0$ correspond to the surface of the water. In this case, depth at any point is simply given by $s(x)=x.$ However, in some cases we may want to select a different reference point for $x=0,$ so we proceed with the development in the more general case. Last, let $w(x)$ denote the width of the plate at the point $x.$

Assume the top edge of the plate is at point $x=a$ and the bottom edge of the plate is at point $x=b.$ Then, for $i=0,1,2\text{,}\dots ,n,$ let $P=\{{x}_{i}\}$ be a regular partition of the interval $[a,b],$ and for $i=1,2\text{,}\dots ,n,$ choose an arbitrary point ${x}_{i}^{*}\in [{x}_{i-1},{x}_{i}].$ The partition divides the plate into several thin, rectangular strips (see the following figure).

![A thin plate submerged vertically in water.](images/CNX_Calc_Figure_06_05_010.jpg)

Let’s now estimate the force on a representative strip. If the strip is thin enough, we can treat it as if it is at a constant depth, $s({x}_{i}^{*}).$ We then have

$${F}_{i}=rhoAs=rho[w({x}_{i}^{*})\Delta x]s({x}_{i}^{*}).$$

Adding the forces, we get an estimate for the force on the plate:

$$F\approx \sum_{i=1}^{n}{F}_{i}=\sum_{i=1}^{n}rho[w({x}_{i}^{*})\Delta x]s({x}_{i}^{*}).$$

This is a Riemann sum, so taking the limit gives us the exact force. We obtain

$$F=\lim_{n\to \infty }\sum_{i=1}^{n}rho[w({x}_{i}^{*})\Delta x]s({x}_{i}^{*})={\int }_{a}^{b}rhow(x)s(x)dx.$$

Evaluating this integral gives us the force on the plate. We summarize this in the following problem-solving strategy.

> **Finding Hydrostatic Force.**
> 1. Sketch a picture and select an appropriate frame of reference. (Note that if we select a frame of reference other than the one used earlier, we may have to adjust Section 6.5 accordingly.)
> 2. Determine the depth and width functions, $s(x)$ and $w(x).$
> 3. Determine the weight-density of whatever liquid with which you are working. The weight-density of water is $62.4$ lb/ft³, or 9800 N/m³.
> 4. Use the equation to calculate the total force.

**Example 6.27.** *Finding Hydrostatic Force.* A water trough 15 ft long has ends shaped like inverted isosceles triangles, with base 8 ft and height 3 ft. Find the force on one end of the trough if the trough is full of water.

**Solution.** Figure 6.57 shows the trough and a more detailed view of one end.

![(a) A water trough with a triangular cross-section. (b) Dimensions of one end of the water trough.](images/CNX_Calc_Figure_06_05_011.jpg)

Select a frame of reference with the $x\text{-axis}$ oriented vertically and the downward direction being positive. Select the top of the trough as the point corresponding to $x=0$ (step 1). The depth function, then, is $s(x)=x.$ Using similar triangles, we see that $w(x)=8-(8\text{/}3)x$ (step 2). Now, the weight density of water is $62.4$ lb/ft³ (step 3), so applying Section 6.5, we obtain

$$\begin{matrix}F & ={\int }_{a}^{b}rhow(x)s(x)dx\\ & ={\int }_{0}^{3}62.4(8-\frac{8}{3}x)x\;dx=62.4{\int }_{0}^{3}(8x-\frac{8}{3}{x}^{2})dx\\ & =62.4{[4{x}^{2}-\frac{8}{9}{x}^{3}]\;|}_{0}^{3}=748.8.\end{matrix}$$

The water exerts a force of 748.8 lb on the end of the trough (step 4).

**Checkpoint 6.27.** A water trough 12 m long has ends shaped like inverted isosceles triangles, with base 6 m and height 4 m. Find the force on one end of the trough if the trough is full of water.

**Solution.** $156,800$ N

**Hint.** Follow the problem-solving strategy and the process from the previous example.

**Example 6.28.** *Chapter Opener: Finding Hydrostatic Force.* We now return our attention to the Hoover Dam, mentioned at the beginning of this chapter. The actual dam is arched, rather than flat, but we are going to make some simplifying assumptions to help us with the calculations. Assume the face of the Hoover Dam is shaped like an isosceles trapezoid with lower base $750$ ft, upper base $1250$ ft, and height $750$ ft (see the following figure).

![This figure has two images. The first is a picture of a dam. The second image beside the dam is a trapezoidal figure representing the dimensions of the dam. The top is 1250 feet, the bottom is 750 feet. The height is 750 feet.](images/CNX_Calc_Figure_06_05_012.jpg)

When the reservoir is full, Lake Mead’s maximum depth is about 530 ft, and the surface of the lake is about 10 ft below the top of the dam (see the following figure).

![A simplified model of the Hoover Dam with assumed dimensions.](images/CNX_Calc_Figure_06_05_013.jpg)

1. Find the force on the face of the dam when the reservoir is full.
2. The southwest United States has been experiencing a drought, and the surface of Lake Mead is about 125 ft below where it would be if the reservoir were full. What is the force on the face of the dam under these circumstances?

**Solution.** 1. We begin by establishing a frame of reference. As usual, we choose to orient the $x\text{-axis}$ vertically, with the downward direction being positive. This time, however, we are going to let $x=0$ represent the top of the dam, rather than the surface of the water. When the reservoir is full, the surface of the water is $10$ ft below the top of the dam, so $s(x)=x-10$ (see the following figure).
  images/CNX_Calc_Figure_06_05_014.jpg
  To find the width function, we again turn to similar triangles as shown in the figure below.
  images/CNX_Calc_Figure_06_05_015.jpg
  From the figure, we see that $w(x)=750+2r.$ Using properties of similar triangles, we get $r=250-(1\text{/}3)x.$ Thus,
  $$w(x)=1250-\frac{2}{3}x\;\text{(step 2).}$$
  Using a weight-density of $62.4$ lb/ft³ (step 3) and applying Section 6.5, we get
  $$\begin{matrix}F & ={\int }_{a}^{b}rhow(x)s(x)dx\\ & ={\int }_{10}^{540}62.4(1250-\frac{2}{3}x)(x-10)dx=62.4{\int }_{10}^{540}-\frac{2}{3}[{x}^{2}-1885x+18750]dx\\ & =-62.4(\frac{2}{3}){[\frac{{x}^{3}}{3}-\frac{1885{x}^{2}}{2}+18750x]\;|}_{10}^{540}\approx 8,832,245,000\;\text{lb}=4,416,122.5\;\text{t}\text{.}\end{matrix}$$
  Note the change from pounds to tons $(2000$ lb = $1$ ton) (step 4).
2. Notice that the drought changes our depth function, $s(x),$ and our limits of integration. We have $s(x)=x-135.$ The lower limit of integration is $135.$ The upper limit remains $540.$ Evaluating the integral, we get

$$\begin{matrix}F & ={\int }_{a}^{b}rhow(x)s(x)dx\\ & ={\int }_{135}^{540}62.4(1250-\frac{2}{3}x)(x-135)dx\\ & =-62.4(\frac{2}{3}){\int }_{135}^{540}(x-1875)(x-135)dx=-62.4(\frac{2}{3}){\int }_{135}^{540}({x}^{2}-2010x+253125)dx\\ & =-62.4(\frac{2}{3}){[\frac{{x}^{3}}{3}-1005{x}^{2}+253125x]\;|}_{135}^{540}\approx 5,015,230,000\;\text{lb}=\;2,507,615\;\text{t}\text{.}\end{matrix}$$

**Checkpoint 6.28.** When the reservoir is at its average level, the surface of the water is about 50 ft below where it would be if the reservoir were full. What is the force on the face of the dam under these circumstances?

**Solution.** Approximately 7,164,520,000 lb or 3,582,260 t

**Hint.** Change the depth function, $s(x),$ and the limits of integration.

> To learn more about Hoover Dam, see this [article](http://www.openstax.org/l/20_HooverDam) published by the History Channel.

### Key Concepts

- Several physical applications of the definite integral are common in engineering and physics.
- Definite integrals can be used to determine the mass of an object if its density function is known.
- Work can also be calculated from integrating a force function, or when counteracting the force of gravity, as in a pumping problem.
- Definite integrals can also be used to calculate the force exerted on an object submerged in a liquid.

### Key Equations

|  |  |
|---|---|
| **Mass of a one-dimensional object** | $m={\int }_{a}^{b}rho(x)dx$ |
| **Mass of a circular object** | $m={\int }_{0}^{r}2pixrho(x)dx$ |
| **Work done on an object** | $W={\int }_{a}^{b}F(x)dx$ |
| **Hydrostatic force on a plate** | $F={\int }_{a}^{b}rhow(x)s(x)dx$ |

### Exercises

For the following exercises, find the work done.

**1.** Find the work done when a constant force $F=12$ lb moves a chair from $x=0.9$ to $x=1.1$ ft.

**2.** How much work is done when a person lifts a $50$ lb box of comics onto a truck that is $3$ ft off the ground?

**Solution.** $150$ ft-lb

**3.** What is the work done lifting a $20$ kg child from the floor to a height of $2$ m? (Note that a mass of$1$ kg weighs $9.8$ N near the surface of the Earth.)

**4.** Find the work done when you push a box along the floor $2$ m, when you apply a constant force of $F=100\;\text{N}.$

**Solution.** $200\;\text{J}$

**5.** Compute the work done for a force $F=12\text{/}{x}^{2}$ N from $x=1$ to $x=2$ m.

**6.** What is the work done moving a particle from $x=0$ to $x=1$ m if the force acting on it is $F=3{x}^{2}$ N?

**Solution.** $1$ J

For the following exercises, find the mass of the one-dimensional object.

**7.** A wire that is $2$ ft long (starting at $x=0)$ and has a density function of $rho(x)={x}^{2}+2x$ lb/ft

**8.** A car antenna that is $3$ ft long (starting at $x=0)$ and has a density function of $rho(x)=3x+2$ lb/ft

**Solution.** $\frac{39}{2}$

**9.** A metal rod that is $8$ in. long (starting at $x=0)$ and has a density function of $rho(x)={e}^{\left( 1\text{/}2 \right)x}$ lb/in.

**10.** A pencil that is $4$ in. long (starting at $x=2)$ and has a density function of $rho(x)=5\text{/}x$ oz/in.

**Solution.** $\ln  (243)$

**11.** A ruler that is $12$ in. long (starting at $x=5)$ and has a density function of $rho(x)=\ln  (x)+(1\text{/}2){x}^{2}$ oz/in.

For the following exercises, find the mass of the two-dimensional object that is centered at the origin.

**12.** An oversized hockey puck of radius $2$ in. with density function $rho(x)={x}^{3}-2x+5$

**Solution.** $\frac{332pi}{15}$

**13.** A frisbee of radius $6$ in. with density function $rho(x)={e}^{-x}$

**14.** A plate of radius $10$ in. with density function $rho(x)=1+\cos  (pix)$

**Solution.** $100pi$

**15.** A jar lid of radius $3$ in. with density function $rho(x)=\ln  (x+1)$

**16.** A disk of radius $5$ cm with density function $rho(x)=\sqrt{3x}$

**Solution.** $20pi\sqrt{15}$

**17.** A $12$-in. spring is stretched to $15$ in. by a force of $75$ lb. What is the spring constant?

**18.** A spring has a natural length of $10$ cm. It takes $2$ J to stretch the spring to $15$ cm. How much work would it take to stretch the spring from $15$ cm to $20$ cm?

**Solution.** $6$ J

**19.** A $1$-m spring requires $10$ J to stretch the spring to $1.1$ m. How much work would it take to stretch the spring from $1$ m to $1.2$ m?

**20.** A spring requires $5$ J to stretch the spring from $8$ cm to $12$ cm, and an additional $4$ J to stretch the spring from $12$ cm to $14$ cm. What is the natural length of the spring?

**Solution.** $5$ cm

**21.** A shock absorber is compressed 1 in. by a weight of 1 t. What is the spring constant?

**22.** A force of $F=20x-{x}^{3}$ N stretches a nonlinear spring by $x$ meters. What work is required to stretch the spring from $x=0$ to $x=2$ m?

**Solution.** $36$ J

**23.** Find the work done by winding up a hanging cable of length $100$ ft and weight-density $5$ lb/ft.

**24.** For the cable in the preceding exercise, how much work is done to lift the cable $50$ ft?

**Solution.** $18,750$ ft-lb

**25.** For the cable in the preceding exercise, how much additional work is done by hanging a $200$ lb weight at the end of the cable?

**26.** **[T]** A pyramid of height $500$ ft has a square base $800$ ft by $800$ ft. Find the area $A$ at height $h.$ If the rock used to build the pyramid weighs approximately $w=100\;{\text{lb/ft}}^{3},$ how much work did it take to lift all the rock?

**Solution.** Weight $=\frac{32}{3}\;\times \;{10}^{9}\;\text{lb}$

Work $=\frac{4}{3}\;\times \;{10}^{12}\;\text{ft-lb}$

**27.** **[T]** For the pyramid in the preceding exercise, assume there were $1000$ workers each working $10$ hours a day, $5$ days a week, $50$ weeks a year. If the workers, on average, lifted 10 100 lb rocks $2$ ft/hr, how long did it take to build the pyramid?

**28.** **[T]** The force of gravity on a mass $m$ is $F=-((GMm)\text{/}{x}^{2})$ newtons. For a rocket of mass $m=1000\;\text{kg},$ compute the work to lift the rocket from $x=6400$ to $x=6500$ km. State your answers with three significant figures. (*Note*: $G=6.67\;\times \;{10}^{-11}\;{\text{N m}}^{2}\text{/}{\text{kg}}^{2}$ and $M=6\;\times \;{10}^{24}\;\text{kg}\text{.})$

**Solution.** $9.71\;\times \;{10}^{8}\;\text{N m}$

**29.** **[T]** For the rocket in the preceding exercise, find the work to lift the rocket from $x=6400$ to $x=\infty .$

**30.** **[T]** A rectangular dam is $40$ ft high and $60$ ft wide. Assume the weight density of water is 62.5 lbs/ft³. Compute the total force $F$ on the dam when

1. the surface of the water is at the top of the dam and
2. the surface of the water is halfway down the dam.

**Solution.** a. $3,000,000$ lb, b. $750,000$ lbs

**31.** **[T]** Find the work required to pump all the water out of a cylinder that has a circular base of radius $5$ ft and height $200$ ft. Use the fact that the density of water is $62$ lb/ft³.

**32.** **[T]** Find the work required to pump all the water out of the cylinder in the preceding exercise if the cylinder is only half full.

**Solution.** $23.25pi$ million ft-lb

**33.** **[T]** How much work is required to pump out a swimming pool if the area of the base is $800$ ft², the water is $4$ ft deep, and the top is $1$ ft above the water level? Assume that the density of water is $62$ lb/ft³.

**34.** A cylinder of depth $H$ and cross-sectional area $A$ stands full of water at density $rho.$ Compute the work to pump all the water to the top.

**Solution.** $\frac{Arho{H}^{2}}{2}$

**35.** For the cylinder in the preceding exercise, compute the work to pump all the water to the top if the cylinder is only half full.

**36.** A cone-shaped tank has a cross-sectional area that increases with its depth: $A=(pi{r}^{2}{h}^{2})\text{/}{H}^{3}.$ Show that the work to empty it is half the work for a cylinder with the same height and base.

**Solution.** Answers may vary

### Key Terms

- **density function** — a density function describes how mass is distributed throughout an object; it can be a linear density, expressed in terms of mass per unit length; an area density, expressed in terms of mass per unit area; or a volume density, expressed in terms of mass per unit volume; weight-density is also used to describe weight (rather than mass) per unit volume
- **Hooke’s law** — this law states that the force required to compress (or elongate) a spring is proportional to the distance the spring has been compressed (or stretched) from equilibrium; in other words, $F=kx,$ where $k$ is a constant
- **hydrostatic pressure** — the pressure exerted by water on a submerged object
- **work** — the amount of energy it takes to move an object; in physics, when a force is constant, work is expressed as the product of force and distance


## 6.6. Moments and Centers of Mass


**Learning Objectives.**

- Find the center of mass of objects distributed along a line.
- Locate the center of mass of a thin plate.
- Use symmetry to help locate the centroid of a thin plate.
- Apply the theorem of Pappus for volume.

In this section, we consider centers of mass (also called *centroids*, under certain conditions) and moments. The basic idea of the center of mass is the notion of a balancing point. Many of us have seen performers who spin plates on the ends of sticks. The performers try to keep several of them spinning without allowing any of them to drop. If we look at a single plate (without spinning it), there is a sweet spot on the plate where it balances perfectly on the stick. If we put the stick anywhere other than that sweet spot, the plate does not balance and it falls to the ground. (That is why performers spin the plates; the spin helps keep the plates from falling even if the stick is not exactly in the right place.) Mathematically, that sweet spot is called the *center of mass of the plate*.

In this section, we first examine these concepts in a one-dimensional context, then expand our development to consider centers of mass of two-dimensional regions and symmetry. Last, we use centroids to find the volume of certain solids by applying the theorem of Pappus.

### Center of Mass and Moments

Let’s begin by looking at the center of mass in a one-dimensional context. Consider a long, thin wire or rod of negligible mass resting on a fulcrum, as shown in Figure 6.61(a). Now suppose we place objects having masses ${m}_{1}$ and ${m}_{2}$ at distances ${d}_{1}$ and ${d}_{2}$ from the fulcrum, respectively, as shown in Figure 6.61(b).

![(a) A thin rod rests on a fulcrum. (b) Masses are placed on the rod.](images/CNX_Calc_Figure_06_06_001.jpg)

The most common real-life example of a system like this is a playground seesaw, or teeter-totter, with children of different weights sitting at different distances from the center. On a seesaw, if one child sits at each end, the heavier child sinks down and the lighter child is lifted into the air. If the heavier child slides in toward the center, though, the seesaw balances. Applying this concept to the masses on the rod, we note that the masses balance each other if and only if ${m}_{1}{d}_{1}={m}_{2}{d}_{2}.$

In the seesaw example, we balanced the system by moving the masses (children) with respect to the fulcrum. However, we are really interested in systems in which the masses are not allowed to move, and instead we balance the system by moving the fulcrum. Suppose we have two point masses, ${m}_{1}$ and ${m}_{2},$ located on a number line at points ${x}_{1}$ and ${x}_{2},$ respectively (Figure 6.62). The center of mass, $\overset{-}{x},$ is the point where the fulcrum should be placed to make the system balance.

![The center of mass $\overset{-}{x}$ is the balance point of the system.](images/CNX_Calc_Figure_06_06_002.jpg)

Thus, we have

$$\begin{matrix}{m}_{1}|\overset{-}{x}-{x}_{1}| & = & {m}_{2}|{x}_{2}-\overset{-}{x}|\\{m}_{1}(\overset{-}{x}-{x}_{1}) & = & {m}_{2}({x}_{2}-\overset{-}{x})\\{m}_{1}\overset{-}{x}-{m}_{1}{x}_{1} & = & {m}_{2}{x}_{2}-{m}_{2}\overset{-}{x}\\\overset{-}{x}({m}_{1}+{m}_{2}) & = & {m}_{1}{x}_{1}+{m}_{2}{x}_{2}\\\overset{-}{x} & = & \frac{{m}_{1}{x}_{1}+{m}_{2}{x}_{2}}{{m}_{1}+{m}_{2}}.\end{matrix}$$

The expression in the numerator, ${m}_{1}{x}_{1}+{m}_{2}{x}_{2},$ is called the *first moment of the system with respect to the origin.* If the context is clear, we often drop the word *first* and just refer to this expression as the *moment* of the system. The expression in the denominator, ${m}_{1}+{m}_{2},$ is the total mass of the system. Thus, the *center of mass* of the system is the point at which the total mass of the system could be concentrated without changing the moment.

This idea is not limited just to two point masses. In general, if *n* masses, ${m}_{1},{m}_{2}\text{,}\dots ,{m}_{n},$ are placed on a number line at points ${x}_{1},{x}_{2}\text{,}\dots ,{x}_{n},$ respectively, then the center of mass of the system is given by

$$\overset{-}{x}=\frac{\sum_{i=1}^{n}{m}_{i}{x}_{i}}{\sum_{i=1}^{n}{m}_{i}}.$$

> **Center of Mass of Objects on a Line.** Let ${m}_{1},{m}_{2}\text{,}\dots ,{m}_{n}$ be point masses placed on a number line at points ${x}_{1},{x}_{2}\text{,}\dots ,{x}_{n},$ respectively, and let $m=\sum_{i=1}^{n}{m}_{i}$ denote the total mass of the system. Then, the moment of the system with respect to the origin is given by
> $$M=\sum_{i=1}^{n}{m}_{i}{x}_{i}$$
> and the center of mass of the system is given by
> $$\overset{-}{x}=\frac{M}{m}.$$

We apply this theorem in the following example.

**Example 6.29.** *Finding the Center of Mass of Objects along a Line.* Suppose four point masses are placed on a number line as follows:

$$\begin{matrix}{m}_{1}=30\;\text{kg,}\;\text{placed at}\;{x}_{1}=-2\;\text{m} &  &  & {m}_{2}=5\;\text{kg,}\;\text{placed at}\;{x}_{2}=3\;\text{m}\\{m}_{3}=10\;\text{kg,}\;\text{placed at}\;{x}_{3}=6\;\text{m} &  &  & {m}_{4}=15\;\text{kg,}\;\text{placed at}\;{x}_{4}=-3\;\text{m}.\end{matrix}$$

Find the moment of the system with respect to the origin and find the center of mass of the system.

**Solution.** First, we need to calculate the moment of the system:

$$\begin{matrix}M & =\sum_{i=1}^{4}{m}_{i}{x}_{i}\\ & =-60+15+60-45=-30.\end{matrix}$$

Now, to find the center of mass, we need the total mass of the system:

$$\begin{matrix}m & =\sum_{i=1}^{4}{m}_{i}\\ & =30+5+10+15=60\;\text{kg}\text{.}\end{matrix}$$

Then we have

$$\overset{-}{x}=\frac{M}{m}=\frac{-30}{60}=-\frac{1}{2}.$$

The center of mass is located 1/2 m to the left of the origin.

**Checkpoint 6.29.** Suppose four point masses are placed on a number line as follows:

$$\begin{matrix}{m}_{1}=12\;\text{kg,}\;\text{placed at}\;{x}_{1}=-4\;\text{m} &  &  & {m}_{2}=12\;\text{kg,}\;\text{placed at}\;{x}_{2}=4\;\text{m}\\{m}_{3}=30\;\text{kg,}\;\text{placed at}\;{x}_{3}=2\;\text{m} &  &  & {m}_{4}=6\;\text{kg,}\;\text{placed at}\;{x}_{4}=-6\;\text{m}.\end{matrix}$$

Find the moment of the system with respect to the origin and find the center of mass of the system.

**Solution.** $M=24,\overset{-}{x}=\frac{2}{5}\;\text{m}$

**Hint.** Use the process from the previous example.

We can generalize this concept to find the center of mass of a system of point masses in a plane. Let ${m}_{1}$ be a point mass located at point $({x}_{1},{y}_{1})$ in the plane. Then the moment ${M}_{x}$ of the mass with respect to the *x*-axis is given by ${M}_{x}={m}_{1}{y}_{1}.$ Similarly, the moment ${M}_{y}$ with respect to the *y*-axis is given by ${M}_{y}={m}_{1}{x}_{1}.$ Notice that the *x*-coordinate of the point is used to calculate the moment with respect to the *y*-axis, and vice versa. The reason is that the *x*-coordinate gives the distance from the point mass to the *y*-axis, and the *y*-coordinate gives the distance to the *x*-axis (see the following figure).

![Point mass ${m}_{1}$ is located at point $({x}_{1},{y}_{1})$ in the plane.](images/CNX_Calc_Figure_06_06_003.jpg)

If we have several point masses in the *xy*-plane, we can use the moments with respect to the *x*- and *y*-axes to calculate the *x*- and *y*-coordinates of the center of mass of the system.

> **Center of Mass of Objects in a Plane.** Let ${m}_{1},{m}_{2}\text{,}\dots ,{m}_{n}$ be point masses located in the *xy*-plane at points $({x}_{1},{y}_{1}),({x}_{2},{y}_{2})\text{,}\dots ,({x}_{n},{y}_{n}),$ respectively, and let $m=\sum_{i=1}^{n}{m}_{i}$ denote the total mass of the system. Then the moments ${M}_{x}$ and ${M}_{y}$ of the system with respect to the *x*- and *y*-axes, respectively, are given by
> $${M}_{x}=\sum_{i=1}^{n}{m}_{i}{y}_{i}\;\text{and}\;{M}_{y}=\sum_{i=1}^{n}{m}_{i}{x}_{i}.$$
> Also, the coordinates of the center of mass $(\overset{-}{x},\overset{-}{y})$ of the system are
> $$\overset{-}{x}=\frac{{M}_{y}}{m}\;\text{and}\;\overset{-}{y}=\frac{{M}_{x}}{m}.$$

The next example demonstrates how to apply this theorem.

**Example 6.30.** *Finding the Center of Mass of Objects in a Plane.* Suppose three point masses are placed in the *xy*-plane as follows (assume coordinates are given in meters):

$$\begin{matrix}{m}_{1}=2\;\text{kg, placed at}\;(-1,3),\\{m}_{2}=6\;\text{kg, placed at}\;(1,1),\\{m}_{3}=4\;\text{kg, placed at}\;(2,-2).\end{matrix}$$

Find the center of mass of the system.

**Solution.** First we calculate the total mass of the system:

$$m=\sum_{i=1}^{3}{m}_{i}=2+6+4=12\;\text{kg}\text{.}$$

Next we find the moments with respect to the *x*- and *y*-axes:

$$\begin{matrix}\\\\{M}_{y}=\sum_{i=1}^{3}{m}_{i}{x}_{i}=-2+6+8=12,\\{M}_{x}=\sum_{i=1}^{3}{m}_{i}{y}_{i}=6+6-8=4.\end{matrix}$$

Then we have

$$\overset{-}{x}=\frac{{M}_{y}}{m}=\frac{12}{12}=1\;\text{and}\;\overset{-}{y}=\frac{{M}_{x}}{m}=\frac{4}{12}=\frac{1}{3}.$$

The center of mass of the system is $(1,1\text{/}3),$ in meters.

**Checkpoint 6.30.** Suppose three point masses are placed on a number line as follows (assume coordinates are given in meters):

$$\begin{matrix}{m}_{1}=5\;\text{kg, placed at}\;(-2,-3),\\{m}_{2}=3\;\text{kg, placed at}\;(2,3),\\{m}_{3}=2\;\text{kg, placed at}\;(-3,-2).\end{matrix}$$

Find the center of mass of the system.

**Solution.** $(-1,-1)$ m

**Hint.** Use the process from the previous example.

### Center of Mass of Thin Plates

So far we have looked at systems of point masses on a line and in a plane. Now, instead of having the mass of a system concentrated at discrete points, we want to look at systems in which the mass of the system is distributed continuously across a thin sheet of material. For our purposes, we assume the sheet is thin enough that it can be treated as if it is two-dimensional. Such a sheet is called a *lamina*. Next we develop techniques to find the center of mass of a lamina. In this section, we also assume the density of the lamina is constant.

Laminas are often represented by a two-dimensional region in a plane. The geometric center of such a region is called its *centroid*. Since we have assumed the density of the lamina is constant, the center of mass of the lamina depends only on the shape of the corresponding region in the plane; it does not depend on the density. In this case, the center of mass of the lamina corresponds to the centroid of the delineated region in the plane. As with systems of point masses, we need to find the total mass of the lamina, as well as the moments of the lamina with respect to the *x*- and *y*-axes.

We first consider a lamina in the shape of a rectangle. Recall that the center of mass of a lamina is the point where the lamina balances. For a rectangle, that point is both the horizontal and vertical center of the rectangle. Based on this understanding, it is clear that the center of mass of a rectangular lamina is the point where the diagonals intersect, which is a result of the *symmetry principle*, and it is stated here without proof.

> **The Symmetry Principle.** If a region *R* is symmetric about a line *l*, then the centroid of *R* lies on *l*.

Let’s turn to more general laminas. Suppose we have a lamina bounded above by the graph of a continuous function $f(x),$ below by the *x*-axis, and on the left and right by the lines $x=a$ and $x=b,$ respectively, as shown in the following figure.

![A region in the plane representing a lamina.](images/CNX_Calc_Figure_06_06_004.jpg)

As with systems of point masses, to find the center of mass of the lamina, we need to find the total mass of the lamina, as well as the moments of the lamina with respect to the *x*- and *y*-axes. As we have done many times before, we approximate these quantities by partitioning the interval $[a,b]$ and constructing rectangles.

For $i=0,1,2\text{,}\dots ,n,$ let $P=\{{x}_{i}\}$ be a regular partition of $[a,b].$ Recall that we can choose any point within the interval $[{x}_{i-1},{x}_{i}]$ as our ${x}_{i}^{*}.$ In this case, we want ${x}_{i}^{*}$ to be the *x*-coordinate of the centroid of our rectangles. Thus, for $i=1,2\text{,}\dots ,n,$ we select ${x}_{i}^{*}\in [{x}_{i-1},{x}_{i}]$ such that ${x}_{i}^{*}$ is the midpoint of the interval. That is, ${x}_{i}^{*}=({x}_{i-1}+{x}_{i})\text{/}2.$ Now, for $i=1,2\text{,}\dots ,n,$ construct a rectangle of height $f({x}_{i}^{*})$ on $[{x}_{i-1},{x}_{i}].$ The center of mass of this rectangle is $({x}_{i}^{*},(f({x}_{i}^{*}))\text{/}2),$ as shown in the following figure.

![A representative rectangle of the lamina.](images/CNX_Calc_Figure_06_06_005.jpg)

Next, we need to find the total mass of the rectangle. Let $rho$ represent the density of the lamina (note that $rho$ is a constant). In this case, $rho$ is expressed in terms of mass per unit area. Thus, to find the total mass of the rectangle, we multiply the area of the rectangle by $rho.$ Then, the mass of the rectangle is given by $rhof({x}_{i}^{*})\Delta x.$

To get the approximate mass of the lamina, we add the masses of all the rectangles to get

$$m\approx \sum_{i=1}^{n}rhof({x}_{i}^{*})\Delta x.$$

This is a Riemann sum. Taking the limit as $n\to \infty$ gives the exact mass of the lamina:

$$m=\lim_{n\to \infty }\sum_{i=1}^{n}rhof({x}_{i}^{*})\Delta x=rho{\int }_{a}^{b}f(x)dx.$$

Next, we calculate the moment of the lamina with respect to the *x*-axis. Returning to the representative rectangle, recall its center of mass is $({x}_{i}^{*},(f({x}_{i}^{*}))\text{/}2).$ Recall also that treating the rectangle as if it is a point mass located at the center of mass does not change the moment. Thus, the moment of the rectangle with respect to the *x*-axis is given by the mass of the rectangle, $rhof({x}_{i}^{*})\Delta x,$ multiplied by the distance from the center of mass to the *x*-axis: $(f({x}_{i}^{*}))\text{/}2.$ Therefore, the moment with respect to the *x*-axis of the rectangle is $rho({[f({x}_{i}^{*})]}^{2}\text{/}2)\Delta x.$ Adding the moments of the rectangles and taking the limit of the resulting Riemann sum, we see that the moment of the lamina with respect to the *x*-axis is

$${M}_{x}=\lim_{n\to \infty }\sum_{i=1}^{n}rho\frac{{[f({x}_{i}^{*})]}^{2}}{2}\Delta x=rho{\int }_{a}^{b}\frac{{[f(x)]}^{2}}{2}dx.$$

We derive the moment with respect to the *y*-axis similarly, noting that the distance from the center of mass of the rectangle to the *y*-axis is ${x}_{i}^{*}.$ Then the moment of the lamina with respect to the *y*-axis is given by

$${M}_{y}=\lim_{n\to \infty }\sum_{i=1}^{n}rho{x}_{i}^{*}f({x}_{i}^{*})\Delta x=rho{\int }_{a}^{b}xf(x)dx.$$

We find the coordinates of the center of mass by dividing the moments by the total mass to give $\overset{-}{x}={M}_{y}\text{/}m\;\text{and}\;\overset{-}{y}={M}_{x}\text{/}m.$ If we look closely at the expressions for ${M}_{x},{M}_{y},\;\text{and}\;m,$ we notice that the constant $rho$ cancels out when $\overset{-}{x}$ and $\overset{-}{y}$ are calculated.

We summarize these findings in the following theorem.

> **Center of Mass of a Thin Plate in the *xy*-Plane.** Let *R* denote a region bounded above by the graph of a continuous function $f(x),$ below by the *x*-axis, and on the left and right by the lines $x=a$ and $x=b,$ respectively. Let $rho$ denote the density of the associated lamina. Then we can make the following statements:
> 1. The mass of the lamina is
>   $$m=rho{\int }_{a}^{b}f(x)dx.$$
> 2. The moments ${M}_{x}$ and ${M}_{y}$ of the lamina with respect to the *x*- and *y*-axes, respectively, are
>   $${M}_{x}=rho{\int }_{a}^{b}\frac{{[f(x)]}^{2}}{2}dx\;\text{and}\;{M}_{y}=rho{\int }_{a}^{b}xf(x)dx.$$
> 3. The coordinates of the center of mass $(\overset{-}{x},\overset{-}{y})$ are
>   $$\overset{-}{x}=\frac{{M}_{y}}{m}\;\text{and}\;\overset{-}{y}=\frac{{M}_{x}}{m}.$$

In the next example, we use this theorem to find the center of mass of a lamina.

**Example 6.31.** *Finding the Center of Mass of a Lamina.* Let *R* be the region bounded above by the graph of the function $f(x)=\sqrt{x}$ and below by the *x*-axis over the interval $[0,4].$ Find the centroid of the region.

**Solution.** The region is depicted in the following figure.

![Finding the center of mass of a lamina.](images/CNX_Calc_Figure_06_06_006.jpg)

Since we are only asked for the centroid of the region, rather than the mass or moments of the associated lamina, we know the density constant $rho$ cancels out of the calculations eventually. Therefore, for the sake of convenience, let’s assume $rho=1.$

First, we need to calculate the total mass:

$$\begin{matrix}m & =rho{\int }_{a}^{b}f(x)dx={\int }_{0}^{4}\sqrt{x}\;dx\\ & ={\frac{2}{3}{x}^{3\text{/}2}|}_{0}^{4}=\frac{2}{3}[8-0]=\frac{16}{3}.\end{matrix}$$

Next, we compute the moments:

$$\begin{matrix}{M}_{x} & =rho{\int }_{a}^{b}\frac{{[f(x)]}^{2}}{2}dx\\ & ={\int }_{0}^{4}\frac{x}{2}dx={\frac{1}{4}{x}^{2}|}_{0}^{4}=4\end{matrix}$$

and

$$\begin{matrix}{M}_{y} & =rho{\int }_{a}^{b}xf(x)dx\\ & ={\int }_{0}^{4}x\sqrt{x}dx={\int }_{0}^{4}{x}^{3\text{/}2}dx\\ & ={\frac{2}{5}{x}^{5\text{/}2}|}_{0}^{4}=\frac{2}{5}[32-0]=\frac{64}{5}.\end{matrix}$$

Thus, we have

$$\overset{-}{x}=\frac{{M}_{y}}{m}=\frac{64\text{/}5}{16\text{/}3}=\frac{64}{5}\cdot  \frac{3}{16}=\frac{12}{5}\;\text{and}\;\overset{-}{y}=\frac{{M}_{x}}{m}=\frac{4}{16\text{/}3}=4\cdot  \frac{3}{16}=\frac{3}{4}.$$

The centroid of the region is $(12\text{/}5,3\text{/}4).$

**Checkpoint 6.31.** Let *R* be the region bounded above by the graph of the function $f(x)={x}^{2}$ and below by the *x*-axis over the interval $[0,2].$ Find the centroid of the region.

**Solution.** The centroid of the region is $(3\text{/}2,6\text{/}5).$

**Hint.** Use the process from the previous example.

We can adapt this approach to find centroids of more complex regions as well. Suppose our region is bounded above by the graph of a continuous function $f(x),$ as before, but now, instead of having the lower bound for the region be the *x*-axis, suppose the region is bounded below by the graph of a second continuous function, $g(x),$ as shown in the following figure.

![A region between two functions.](images/CNX_Calc_Figure_06_06_007.jpg)

Again, we partition the interval $[a,b]$ and construct rectangles. A representative rectangle is shown in the following figure.

![A representative rectangle of the region between two functions.](images/CNX_Calc_Figure_06_06_008.jpg)

Note that the centroid of this rectangle is $({x}_{i}^{*},(f({x}_{i}^{*})+g({x}_{i}^{*}))\text{/}2).$ We won’t go through all the details of the Riemann sum development, but let’s look at some of the key steps. In the development of the formulas for the mass of the lamina and the moment with respect to the *y*-axis, the height of each rectangle is given by $f({x}_{i}^{*})-g({x}_{i}^{*}),$ which leads to the expression $f(x)-g(x)$ in the integrands.

In the development of the formula for the moment with respect to the *x*-axis, the moment of each rectangle is found by multiplying the area of the rectangle, $rho[f({x}_{i}^{*})-g({x}_{i}^{*})]\Delta x,$ by the distance of the centroid from the *x*-axis, $(f({x}_{i}^{*})+g({x}_{i}^{*}))\text{/}2,$ which gives $rho(1\text{/}2)\{{[f({x}_{i}^{*})]}^{2}-{[g({x}_{i}^{*})]}^{2}\}\Delta x.$ Summarizing these findings, we arrive at the following theorem.

> **Center of Mass of a Lamina Bounded by Two Functions.** Let *R* denote a region bounded above by the graph of a continuous function $f(x),$ below by the graph of the continuous function $g(x),$ and on the left and right by the lines $x=a$ and $x=b,$ respectively. Let $rho$ denote the density of the associated lamina. Then we can make the following statements:
> 1. The mass of the lamina is
>   $$m=rho{\int }_{a}^{b}[f(x)-g(x)]dx.$$
> 2. The moments ${M}_{x}$ and ${M}_{y}$ of the lamina with respect to the *x*- and *y*-axes, respectively, are
>   $${M}_{x}=rho{\int }_{a}^{b}\frac{1}{2}({[f(x)]}^{2}-{[g(x)]}^{2})dx\;\text{and}\;{M}_{y}=rho{\int }_{a}^{b}x[f(x)-g(x)]dx.$$
> 3. The coordinates of the center of mass $(\overset{-}{x},\overset{-}{y})$ are
>   $$\overset{-}{x}=\frac{{M}_{y}}{m}\;\text{and}\;\overset{-}{y}=\frac{{M}_{x}}{m}.$$

We illustrate this theorem in the following example.

**Example 6.32.** *Finding the Centroid of a Region Bounded by Two Functions.* Let *R* be the region bounded above by the graph of the function $f(x)=1-{x}^{2}$ and below by the graph of the function $g(x)=x-1.$ Find the centroid of the region.

**Solution.** The region is depicted in the following figure.

![Finding the centroid of a region between two curves.](images/CNX_Calc_Figure_06_06_009.jpg)

The graphs of the functions intersect at $(-2,-3)$ and $(1,0),$ so we integrate from −2 to 1. Once again, for the sake of convenience, assume $rho=1.$

First, we need to calculate the total mass:

$$\begin{matrix}m & =rho{\int }_{a}^{b}[f(x)-g(x)]dx\\ & ={\int }_{-2}^{1}[1-{x}^{2}-(x-1)]dx={\int }_{-2}^{1}(2-{x}^{2}-x)dx\\ & ={[2x-\frac{1}{3}{x}^{3}-\frac{1}{2}{x}^{2}]\;|}_{-2}^{1}=[2-\frac{1}{3}-\frac{1}{2}]-[-4+\frac{8}{3}-2]=\frac{9}{2}.\end{matrix}$$

Next, we compute the moments:

$$\begin{matrix}{M}_{x} & =rho{\int }_{a}^{b}\frac{1}{2}({[f(x)]}^{2}-{[g(x)]}^{2})dx\\ & =\frac{1}{2}{\int }_{-2}^{1}({(1-{x}^{2})}^{2}-{(x-1)}^{2})dx=\frac{1}{2}{\int }_{-2}^{1}({x}^{4}-3{x}^{2}+2x)dx\\ & =\frac{1}{2}{[\frac{{x}^{5}}{5}-{x}^{3}+{x}^{2}]\;|}_{-2}^{1}=-\frac{27}{10}\end{matrix}$$

and

$$\begin{matrix}{M}_{y} & =rho{\int }_{a}^{b}x[f(x)-g(x)]dx\\ & ={\int }_{-2}^{1}x[(1-{x}^{2})-(x-1)]dx={\int }_{-2}^{1}x[2-{x}^{2}-x]dx\\={\int }_{-2}^{1}(2x-{x}^{3}-{x}^{2})dx & \;\\ & ={[{x}^{2}-\frac{{x}^{4}}{4}-\frac{{x}^{3}}{3}]\;|}_{-2}^{1}=-\frac{9}{4}.\end{matrix}$$

Therefore, we have

$$\overset{-}{x}=\frac{{M}_{y}}{m}=-\frac{9}{4}\cdot  \frac{2}{9}=-\frac{1}{2}\;\text{and}\;\overset{-}{y}=\frac{{M}_{x}}{m}=-\frac{27}{10}\cdot  \frac{2}{9}=-\frac{3}{5}.$$

The centroid of the region is $(-(1\text{/}2),-(3\text{/}5)).$

**Checkpoint 6.32.** Let *R* be the region bounded above by the graph of the function $f(x)=6-{x}^{2}$ and below by the graph of the function $g(x)=3-2x.$ Find the centroid of the region.

**Solution.** The centroid of the region is $(1,13\text{/}5).$

**Hint.** Use the process from the previous example.

### The Symmetry Principle

We stated the symmetry principle earlier, when we were looking at the centroid of a rectangle. The symmetry principle can be a great help when finding centroids of regions that are symmetric. Consider the following example.

**Example 6.33.** *Finding the Centroid of a Symmetric Region.* Let *R* be the region bounded above by the graph of the function $f(x)=4-{x}^{2}$ and below by the *x*-axis. Find the centroid of the region.

**Solution.** The region is depicted in the following figure.

![We can use the symmetry principle to help find the centroid of a symmetric region.](images/CNX_Calc_Figure_06_06_010.jpg)

The region is symmetric with respect to the *y*-axis. Therefore, the *x*-coordinate of the centroid is zero. We need only calculate $\overset{-}{y}.$ Once again, for the sake of convenience, assume $rho=1.$

First, we calculate the total mass:

$$\begin{matrix}m & =rho{\int }_{a}^{b}f(x)dx\\ & ={\int }_{-2}^{2}(4-{x}^{2})dx\\ & ={[4x-\frac{{x}^{3}}{3}]\;|}_{-2}^{2}=\frac{32}{3}.\end{matrix}$$

Next, we calculate the moments. We only need ${M}_{x}\text{:}$

$$\begin{matrix}{M}_{x} & =rho{\int }_{a}^{b}\frac{{[f(x)]}^{2}}{2}dx\\ & =\frac{1}{2}{\int }_{-2}^{2}{[4-{x}^{2}]}^{2}dx=\frac{1}{2}{\int }_{-2}^{2}(16-8{x}^{2}+{x}^{4})dx\\ & =\frac{1}{2}{[\frac{{x}^{5}}{5}-\frac{8{x}^{3}}{3}+16x]\;|}_{-2}^{2}=\frac{256}{15}.\end{matrix}$$

Then we have

$$\overset{-}{y}=\frac{{M}_{x}}{m}=\frac{256}{15}\cdot  \frac{3}{32}=\frac{8}{5}.$$

The centroid of the region is $(0,8\text{/}5).$

**Checkpoint 6.33.** Let *R* be the region bounded above by the graph of the function $f(x)=1-{x}^{2}$ and below by *x*-axis. Find the centroid of the region.

**Solution.** The centroid of the region is $(0,2\text{/}5).$

**Hint.** Use the process from the previous example.

> **The Grand Canyon Skywalk.** The Grand Canyon Skywalk opened to the public on March 28, 2007. This engineering marvel is a horseshoe-shaped observation platform suspended 4000 ft above the Colorado River on the West Rim of the Grand Canyon. Its crystal-clear glass floor allows stunning views of the canyon below (see the following figure).
> ![The Grand Canyon Skywalk offers magnificent views of the canyon. (credit: 10da_ralta, Wikimedia Commons)](images/CNX_Calc_Figure_06_06_011.jpg)
> The Skywalk is a cantilever design, meaning that the observation platform extends over the rim of the canyon, with no visible means of support below it. Despite the lack of visible support posts or struts, cantilever structures are engineered to be very stable and the Skywalk is no exception. The observation platform is attached firmly to support posts that extend 46 ft down into bedrock. The structure was built to withstand 100-mph winds and an 8.0-magnitude earthquake within 50 mi, and is capable of supporting more than 70,000,000 lb.
> One factor affecting the stability of the Skywalk is the center of gravity of the structure. We are going to calculate the center of gravity of the Skywalk, and examine how the center of gravity changes when tourists walk out onto the observation platform.
> The observation platform is U-shaped. The legs of the U are 10 ft wide and begin on land, under the visitors’ center, 48 ft from the edge of the canyon. The platform extends 70 ft over the edge of the canyon.
> To calculate the center of mass of the structure, we treat it as a lamina and use a two-dimensional region in the *xy*-plane to represent the platform. We begin by dividing the region into three subregions so we can consider each subregion separately. The first region, denoted ${R}_{1},$ consists of the curved part of the U. We model ${R}_{1}$ as a semicircular annulus, with inner radius 25 ft and outer radius 35 ft, centered at the origin (see the following figure).
> ![We model the Skywalk with three sub-regions.](images/CNX_Calc_Figure_06_06_012.jpg)
> The legs of the platform, extending 35 ft between ${R}_{1}$ and the canyon wall, comprise the second sub-region, ${R}_{2}.$ Last, the ends of the legs, which extend 48 ft under the visitor center, comprise the third sub-region, ${R}_{3}.$ Assume the density of the lamina is constant and assume the total weight of the platform is 1,200,000 lb (not including the weight of the visitor center; we will consider that later). Use $g=32\;{\text{ft/sec}}^{2}.$
> 1. Compute the area of each of the three sub-regions. Note that the areas of regions ${R}_{2}$ and ${R}_{3}$ should include the areas of the legs only, not the open space between them. Round answers to the nearest square foot.
> 2. Determine the mass associated with each of the three sub-regions.
> 3. Calculate the center of mass of each of the three sub-regions.
> 4. Now, treat each of the three sub-regions as a point mass located at the center of mass of the corresponding sub-region. Using this representation, calculate the center of mass of the entire platform.
> 5. Assume the visitor center weighs 2,200,000 lb, with a center of mass corresponding to the center of mass of ${R}_{3}.$ Treating the visitor center as a point mass, recalculate the center of mass of the system. How does the center of mass change?
> 6. Although the Skywalk was built to limit the number of people on the observation platform to 120, the platform is capable of supporting up to 800 people weighing 200 lb each. If all 800 people were allowed on the platform, and all of them went to the farthest end of the platform, how would the center of gravity of the system be affected? (Include the visitor center in the calculations and represent the people by a point mass located at the farthest edge of the platform, 70 ft from the canyon wall.)

### Theorem of Pappus

This section ends with a discussion of the *theorem of Pappus for volume*, which allows us to find the volume of particular kinds of solids by using the centroid. (There is also a theorem of Pappus for surface area, but it is much less useful than the theorem for volume.)

> **Theorem of Pappus for Volume.** Let *R* be a region in the plane and let *l* be a line in the plane that does not intersect *R*. Then the volume of the solid of revolution formed by revolving *R* around *l* is equal to the area of *R* multiplied by the distance *d* traveled by the centroid of *R.*

#### Proof

We can prove the case when the region is bounded above by the graph of a function $f(x)$ and below by the graph of a function $g(x)$ over an interval $[a,b],$ and for which the axis of revolution is the *y*-axis. In this case, the area of the region is $A={\int }_{a}^{b}[f(x)-g(x)]dx.$ Since the axis of rotation is the *y*-axis, the distance traveled by the centroid of the region depends only on the *x*-coordinate of the centroid, $\overset{-}{x},$ which is

$$\overset{-}{x}=\frac{{M}_{y}}{m},$$

where

$$m=rho{\int }_{a}^{b}[f(x)-g(x)]dx\;\text{and}\;{M}_{y}=rho{\int }_{a}^{b}x[f(x)-g(x)]dx.$$

Then,

$$d=2pi\frac{rho{\int }_{a}^{b}x[f(x)-g(x)]dx}{rho{\int }_{a}^{b}[f(x)-g(x)]dx}$$

and thus

$$d\cdot  A=2pi{\int }_{a}^{b}x[f(x)-g(x)]dx.$$

However, using the method of cylindrical shells, we have

$$V=2pi{\int }_{a}^{b}x[f(x)-g(x)]dx.$$

So,

$$V=d\cdot  A$$

and the proof is complete.

□

**Example 6.34.** *Using the Theorem of Pappus for Volume.* Let *R* be a circle of radius 2 centered at $(4,0).$ Use the theorem of Pappus for volume to find the volume of the torus generated by revolving *R* around the *y*-axis.

**Solution.** The region and torus are depicted in the following figure.

![Determining the volume of a torus by using the theorem of Pappus. (a) A circular region *R* in the plane; (b) the torus generated by revolving *R* about the *y*-axis.](images/CNX_Calc_Figure_06_06_013.jpg)

The region *R* is a circle of radius 2, so the area of *R* is $A=4pi$ units². By the symmetry principle, the centroid of *R* is the center of the circle. The centroid travels around the *y*-axis in a circular path of radius 4, so the centroid travels $d=8pi$ units. Then, the volume of the torus is $A\cdot  d=32{pi}^{2}$ units³.

**Checkpoint 6.34.** Let *R* be a circle of radius 1 centered at $(3,0).$ Use the theorem of Pappus for volume to find the volume of the torus generated by revolving *R* around the *y*-axis.

**Solution.** $6{pi}^{2}$ units³

**Hint.** Use the process from the previous example.

### Key Concepts

- Mathematically, the center of mass of a system is the point at which the total mass of the system could be concentrated without changing the moment. Loosely speaking, the center of mass can be thought of as the balancing point of the system.
- For point masses distributed along a number line, the moment of the system with respect to the origin is $M=\sum_{i=1}^{n}{m}_{i}{x}_{i}.$ For point masses distributed in a plane, the moments of the system with respect to the *x*- and *y*-axes, respectively, are ${M}_{x}=\sum_{i=1}^{n}{m}_{i}{y}_{i}$ and ${M}_{y}=\sum_{i=1}^{n}{m}_{i}{x}_{i},$ respectively.
- For a lamina bounded above by a function $f(x),$ the moments of the system with respect to the *x*- and *y*-axes, respectively, are ${M}_{x}=rho{\int }_{a}^{b}\frac{{[f(x)]}^{2}}{2}dx$ and ${M}_{y}=rho{\int }_{a}^{b}xf(x)dx.$
- The *x*- and *y*-coordinates of the center of mass can be found by dividing the moments around the *y*-axis and around the *x*-axis, respectively, by the total mass. The symmetry principle says that if a region is symmetric with respect to a line, then the centroid of the region lies on the line.
- The theorem of Pappus for volume says that if a region is revolved around an external axis, the volume of the resulting solid is equal to the area of the region multiplied by the distance traveled by the centroid of the region.

### Key Equations

|  |  |
|---|---|
| **Mass of a lamina** | $m=rho{\int }_{a}^{b}f(x)dx$ |
| **Moments of a lamina** | ${M}_{x}=rho{\int }_{a}^{b}\frac{{[f(x)]}^{2}}{2}dx\;\text{and}\;{M}_{y}=rho{\int }_{a}^{b}xf(x)dx$ |
| **Center of mass of a lamina** | $\overset{-}{x}=\frac{{M}_{y}}{m}\;\text{and}\;\overset{-}{y}=\frac{{M}_{x}}{m}$ |

### Exercises

For the following exercises, calculate the center of mass for the collection of masses given.

**1.** ${m}_{1}=2$ at ${x}_{1}=1$ and ${m}_{2}=4$ at ${x}_{2}=2$

**2.** ${m}_{1}=1$ at ${x}_{1}=-1$ and ${m}_{2}=3$ at ${x}_{2}=2$

**Solution.** $\frac{5}{4}$

**3.** $m=3$ at $x=0,1,2,6$

**4.** Unit masses at $(x,y)=(1,0),(0,1),(1,1)$

**Solution.** $(\frac{2}{3},\frac{2}{3})$

**5.** ${m}_{1}=1$ at $(1,0)$ and ${m}_{2}=4$ at $(0,1)$

**6.** ${m}_{1}=1$ at $(1,0)$ and ${m}_{2}=3$ at $(2,2)$

**Solution.** $(\frac{7}{4},\frac{3}{2})$

For the following exercises, compute the center of mass $\overset{-}{x}.$

**7.** $rho=1$ for $x\in (-1,3)$

**8.** $rho={x}^{2}$ for $x\in (0,L)$

**Solution.** $\frac{3L}{4}$

**9.** $rho=1$ for $x\in (0,1)$ and $rho=2$ for $x\in (1,2)$

**10.** $rho=\sin  \;x$ for $x\in (0,pi)$

**Solution.** $\frac{pi}{2}$

**11.** $rho=\cos  \;x$ for $x\in (0,\frac{pi}{2})$

**12.** $rho={e}^{x}$ for $x\in (0,2)$

**Solution.** $\frac{{e}^{2}+1}{{e}^{2}-1}$

**13.** $rho={x}^{3}+x{e}^{-x}$ for $x\in (0,1)$

**14.** $rho=x\;\sin  \;x$ for $x\in (0,pi)$

**Solution.** $\frac{{pi}^{2}-4}{pi}$

**15.** $rho=\sqrt{x}$ for $x\in (1,4)$

**16.** $rho=\ln  \;x$ for $x\in (1,e)$

**Solution.** $\frac{1}{4}(1+{e}^{2})$

For the following exercises, compute the center of mass $(\overset{-}{x},\overset{-}{y}).$ Use symmetry to help locate the center of mass whenever possible.

**17.** $rho=7$ in the square $0\le x\le 1,$ $0\le y\le 1$

**18.** $rho=3$ in the triangle with vertices $(0,0),$ $(a,0),$ and $(0,b)$

**Solution.** $(\frac{a}{3},\frac{b}{3})$

**19.** $rho=2$ for the region bounded by $y=\cos  (x),$ $y=-\cos  (x),$ $x=-\frac{pi}{2},$ and $x=\frac{pi}{2}$

For the following exercises, use a calculator to draw the region, then compute the center of mass $(\overset{-}{x},\overset{-}{y}).$ Use symmetry to help locate the center of mass whenever possible.

**20.** **[T]** The region bounded by $y=\cos  (2x),$ $x=-\frac{pi}{4},$ and $x=\frac{pi}{4}$

**Solution.** $(0,\frac{pi}{8})$

**21.** **[T]** The region between $y=2{x}^{2},$ $y=0,$ $x=0,$ and $x=1$

**22.** **[T]** The region between $y=\frac{5}{4}{x}^{2}$ and $y=5$

**Solution.** $(0,3)$

**23.** **[T]** Region between $y=\sqrt{x},$ $y=\ln  (x),$ $x=1,$ and $x=4$

**24.** **[T]** The region bounded by $y=0,$ $\frac{{x}^{2}}{4}+\frac{{y}^{2}}{9}=1$

**Solution.** $(0,\frac{4}{pi})$

**25.** **[T]** The region bounded by $y=0,$ $x=0,$ and $\frac{{x}^{2}}{4}+\frac{{y}^{2}}{9}=1$

**26.** **[T]** The region bounded by $y={x}^{2}$ and $y={x}^{4}$ in the first quadrant

**Solution.** $(\frac{5}{8},\frac{1}{3})$

For the following exercises, use the theorem of Pappus to determine the volume of the shape.

**27.** Rotating $y=mx$ around the $x$-axis between $x=0$ and $x=1$

**28.** Rotating $y=mx$ around the $y$-axis between $x=0$ and $x=1$

**Solution.** $\frac{2mpi}{3}$

**29.** A general cone created by rotating a triangle with vertices $(0,0),$ $(a,0),$ and $(0,b)$ around the $y$-axis. Does your answer agree with the volume of a cone?

**30.** A general cylinder created by rotating a rectangle with vertices $(0,0),$ $(a,0),(0,b),$ and $(a,b)$ around the $y$-axis. Does your answer agree with the volume of a cylinder?

**Solution.** $pi{a}^{2}b$

**31.** A sphere created by rotating a semicircle with radius $a$ around the $y$-axis. Does your answer agree with the volume of a sphere?

For the following exercises, use a calculator to draw the region enclosed by the curve. Find the area $M$ and the centroid $(\overset{-}{x},\overset{-}{y})$ for the given shapes. Use symmetry to help locate the center of mass whenever possible.

**32.** **[T]** Quarter-circle: $y=\sqrt{1-{x}^{2}},$ $y=0,$ and $x=0$

**Solution.** $(\frac{4}{3pi},\frac{4}{3pi})$

**33.** **[T]** Triangle: $y=x,$ $y=2-x,$ and $y=0$

**34.** **[T]** Lens: $y={x}^{2}$ and $y=x$

**Solution.** $(\frac{1}{2},\frac{2}{5})$

**35.** **[T]** Ring: ${y}^{2}+{x}^{2}=1$ and ${y}^{2}+{x}^{2}=4$

**36.** **[T]** Half-ring: ${y}^{2}+{x}^{2}=1,$ ${y}^{2}+{x}^{2}=4,$ and $y=0$

**Solution.** $(0,\frac{28}{9pi})$

**37.** Find the generalized center of mass in the sliver between $y={x}^{a}$ and $y={x}^{b}$ with $a>b.$ Then, use the Pappus theorem to find the volume of the solid generated when revolving around the *y*-axis.

**38.** Find the generalized center of mass between $y={a}^{2}-{x}^{2},$ $x=0,$ and $y=0.$ Then, use the Pappus theorem to find the volume of the solid generated when revolving around the *y*-axis.

**Solution.** Center of mass: $(\frac{3a}{8},\frac{2{a}^{2}}{5}),$ volume: $\frac{pi{a}^{4}}{2}$

**39.** Find the generalized center of mass between $y=b\;\sin  (ax),$ $x=0,$ and $x=\frac{pi}{a}.$ Then, use the Pappus theorem to find the volume of the solid generated when revolving around the *y*-axis.

**40.** Use the theorem of Pappus to find the volume of a torus (pictured here). Assume that a disk of radius $a$ is positioned with the left end of the circle at $x=b,$ $b>0,$ and is rotated around the *y*-axis.

![This figure is a torus. It has inner radius of b. Inside of the torus is a cross section that is a circle. The circle has radius a.](images/CNX_Calc_Figure_06_06_201.jpg)

**Solution.** Volume: $2{pi}^{2}{a}^{2}(b+a)$

**41.** Find the center of mass $(\overset{-}{x},\overset{-}{y})$ for a thin wire along the semicircle $y=\sqrt{1-{x}^{2}}$ with unit mass. (*Hint:* Use the theorem of Pappus.)

### Key Terms

- **center of mass** — the point at which the total mass of the system could be concentrated without changing the moment
- **centroid** — the centroid of a region is the geometric center of the region; laminas are often represented by regions in the plane; if the lamina has a constant density, the center of mass of the lamina depends only on the shape of the corresponding planar region; in this case, the center of mass of the lamina corresponds to the centroid of the representative region
- **lamina** — a thin sheet of material; laminas are thin enough that, for mathematical purposes, they can be treated as if they are two-dimensional
- **moment** — if *n* masses are arranged on a number line, the moment of the system with respect to the origin is given by $M=\sum_{i=1}^{n}{m}_{i}{x}_{i};$ if, instead, we consider a region in the plane, bounded above by a function $f(x)$ over an interval $[a,b],$ then the moments of the region with respect to the *x*- and *y*-axes are given by ${M}_{x}=rho{\int }_{a}^{b}\frac{{[f(x)]}^{2}}{2}dx$ and ${M}_{y}=rho{\int }_{a}^{b}xf(x)dx,$ respectively
- **symmetry principle** — the symmetry principle states that if a region *R* is symmetric about a line *l*, then the centroid of *R* lies on *l*
- **theorem of Pappus for volume** — this theorem states that the volume of a solid of revolution formed by revolving a region around an external axis is equal to the area of the region multiplied by the distance traveled by the centroid of the region


## 6.7. Integrals, Exponential Functions, and Logarithms


**Learning Objectives.**

- Write the definition of the natural logarithm as an integral.
- Recognize the derivative of the natural logarithm.
- Integrate functions involving the natural logarithmic function.
- Define the number $e$ through an integral.
- Recognize the derivative and integral of the exponential function.
- Prove properties of logarithms and exponential functions using integrals.
- Express general logarithmic and exponential functions in terms of natural logarithms and exponentials.

We already examined exponential functions and logarithms in earlier chapters. However, we glossed over some key details in the previous discussions. For example, we did not study how to treat exponential functions with exponents that are irrational. The definition of the number *e* is another area where the previous development was somewhat incomplete. We now have the tools to deal with these concepts in a more mathematically rigorous way, and we do so in this section.

For purposes of this section, assume we have not yet defined the natural logarithm, the number *e*, or any of the integration and differentiation formulas associated with these functions. By the end of the section, we will have studied these concepts in a mathematically rigorous way (and we will see they are consistent with the concepts we learned earlier).

We begin the section by defining the natural logarithm in terms of an integral. This definition forms the foundation for the section. From this definition, we derive differentiation formulas, define the number $e,$ and expand these concepts to logarithms and exponential functions of any base.

### The Natural Logarithm as an Integral

Recall the power rule for integrals:

$$\int {x}^{n}dx=\frac{{x}^{n+1}}{n+1}+C,\;n\ne -1.$$

Clearly, this does not work when $n=-1,$ as it would force us to divide by zero. So, what do we do with $\int \frac{1}{x}dx?$ Recall from the Fundamental Theorem of Calculus that ${\int }_{1}^{x}\frac{1}{t}dt$ is an antiderivative of $1\text{/}x.$ Therefore, we can make the following definition.

> **Definition.** For $x>0,$ define the natural logarithm function by
> $$\ln  \;x={\int }_{1}^{x}\frac{1}{t}dt.$$

For $x>1,$ this is just the area under the curve $y=1\text{/}t$ from $1$ to $x.$ For $x<1,$ we have ${\int }_{1}^{x}\frac{1}{t}dt=-{\int }_{x}^{1}\frac{1}{t}dt,$ so in this case it is the negative of the area under the curve from $x\;\text{to}\;1$ (see the following figure).

![(a) When $x>1,$ the natural logarithm is the area under the curve $y=1\text{/}t$ from $1\;\text{to}\;x.$ (b) When $x<1,$ the natural logarithm is the negative of the area under the curve from $x$ to $1.$](images/CNX_Calc_Figure_06_07_001.jpg)

Notice that $\ln  \;1=0.$ Furthermore, the function $y=1\text{/}t>0$ for $x>0.$ Therefore, by the properties of integrals, it is clear that $\ln  \;x$ is increasing for $x>0.$

### Properties of the Natural Logarithm

Because of the way we defined the natural logarithm, the following differentiation formula falls out immediately as a result of to the Fundamental Theorem of Calculus.

> **Derivative of the Natural Logarithm.** For $x>0,$ the derivative of the natural logarithm is given by
> $$\frac{d}{dx}\ln  \;x=\frac{1}{x}.$$

> **Corollary to the Derivative of the Natural Logarithm.** The function $\ln  \;x$ is differentiable; therefore, it is continuous.

A graph of $\ln  \;x$ is shown in Figure 6.75. Notice that it is continuous throughout its domain of $(0,\infty ).$

![The graph of $f(x)=\ln  \;x$ shows that it is a continuous function.](images/CNX_Calc_Figure_06_07_002.jpg)

**Example 6.35.** *Calculating Derivatives of Natural Logarithms.* Calculate the following derivatives:

1. $\frac{d}{dx}\ln  (5{x}^{3}-2)$
2. $\frac{d}{dx}{(\ln  (3x))}^{2}$

**Solution.** We need to apply the chain rule in both cases.

1. $\frac{d}{dx}\ln  (5{x}^{3}-2)=\frac{15{x}^{2}}{5{x}^{3}-2}$
2. $\frac{d}{dx}{(\ln  (3x))}^{2}=\frac{2(\ln  (3x))\cdot  3}{3x}=\frac{2(\ln  (3x))}{x}$

**Checkpoint 6.35.** Calculate the following derivatives:

1. $\frac{d}{dx}\ln  (2{x}^{2}+x)$
2. $\frac{d}{dx}{(\ln  ({x}^{3}))}^{2}$

**Solution.** 1. $\frac{d}{dx}\ln  (2{x}^{2}+x)=\frac{4x+1}{2{x}^{2}+x}$
2. $\frac{d}{dx}{(\ln  ({x}^{3}))}^{2}=\frac{6\;\ln  ({x}^{3})}{x}$

**Hint.** Apply the differentiation formula just provided and use the chain rule as necessary.

Note that if we use the absolute value function and create a new function $\ln  \;|x|,$ we can extend the domain of the natural logarithm to include $x<0.$ Then $(d\text{/}(dx))\ln  \;|x|=1\text{/}x.$ This gives rise to the familiar integration formula.

> **Integral of (1/*u*) *du*.** The natural logarithm is the antiderivative of the function $f(u)=1\text{/}u\text{:}$
> $$\int \frac{1}{u}du=\ln  \;|u|+C.$$

**Example 6.36.** *Calculating Integrals Involving Natural Logarithms.* Calculate the integral $\int \frac{x}{{x}^{2}+4}dx.$

**Solution.** Using $u$-substitution, let $u={x}^{2}+4.$ Then $du=2x\;dx$ and we have

$$\int \frac{x}{{x}^{2}+4}dx=\frac{1}{2}\int \frac{1}{u}du=\frac{1}{2}\ln  \;|u|+C=\frac{1}{2}\ln  \;|{x}^{2}+4|+C=\frac{1}{2}\ln  ({x}^{2}+4)+C.$$

**Checkpoint 6.36.** Calculate the integral $\int \frac{{x}^{2}}{{x}^{3}+6}dx.$

**Solution.** $\int \frac{{x}^{2}}{{x}^{3}+6}dx=\frac{1}{3}\ln  \;|{x}^{3}+6|+C$

**Hint.** Apply the integration formula provided earlier and use *u*-substitution as necessary.

Although we have called our function a “logarithm,” we have not actually proved that any of the properties of logarithms hold for this function. We do so here.

> **Properties of the Natural Logarithm.** If $a,b>0$ and $r$ is a rational number, then
> 1. $\ln  \;1=0$
> 2. $\ln  (ab)=\ln  \;a+\ln  \;b$
> 3. $\ln  (\frac{a}{b})=\ln  \;a-\ln  \;b$
> 4. $\ln  ({a}^{r})=r\;\ln  \;a$

#### Proof

i. By definition, $\ln  \;1={\int }_{1}^{1}\frac{1}{t}dt=0.$

ii. We have

$$\ln  (ab)={\int }_{1}^{ab}\frac{1}{t}dt={\int }_{1}^{a}\frac{1}{t}dt+{\int }_{a}^{ab}\frac{1}{t}dt.$$

Use $u\text{-substitution}$ on the last integral in this expression. Let $u=t\text{/}a.$ Then $du=(1\text{/}a)dt.$ Furthermore, when $t=a,u=1,$ and when $t=ab,u=b.$ So we get

$$\ln  (ab)={\int }_{1}^{a}\frac{1}{t}dt+{\int }_{a}^{ab}\frac{1}{t}dt={\int }_{1}^{a}\frac{1}{t}dt+{\int }_{a}^{ab}\frac{a}{t}\cdot  \frac{1}{a}dt={\int }_{1}^{a}\frac{1}{t}dt+{\int }_{1}^{b}\frac{1}{u}du=\ln  \;a+\ln  \;b.$$

iv. Note that

$$\frac{d}{dx}\ln  ({x}^{r})=\frac{r{x}^{r-1}}{{x}^{r}}=\frac{r}{x}.$$

Furthermore,

$$\frac{d}{dx}(r\;\ln  \;x)=\frac{r}{x}.$$

Since the derivatives of these two functions are the same, by the Fundamental Theorem of Calculus, they must differ by a constant. So we have

$$\ln  ({x}^{r})=r\;\ln  \;x+C$$

for some constant $C.$ Taking $x=1,$ we get

$$\begin{matrix}\ln  ({1}^{r}) & = & r\;\ln  (1)+C\\0 & = & r(0)+C\\C & = & 0.\end{matrix}$$

Thus $\ln  ({x}^{r})=r\;\ln  \;x$ and the proof is complete. Note that we can extend this property to irrational values of $r$ later in this section. 
Part iii. follows from parts ii. and iv. and the proof is left to you.

□

**Example 6.37.** *Using Properties of Logarithms.* Use properties of logarithms to simplify the following expression into a single logarithm:

$$\ln  \;9-2\;\ln  \;3+\ln  (\frac{1}{3}).$$

**Solution.** We have

$$\ln  \;9-2\;\ln  \;3+\ln  (\frac{1}{3})=\ln  ({3}^{2})-2\;\ln  \;3+\ln  ({3}^{-1})=2\;\ln  \;3-2\;\ln  \;3-\ln  \;3=-\ln  \;3.$$

**Checkpoint 6.37.** Use properties of logarithms to simplify the following expression into a single logarithm:

$$\ln  \;8-\ln  \;2-\ln  (\frac{1}{4}).$$

**Solution.** $4\;\ln  \;2$

**Hint.** Apply the properties of logarithms.

### Defining the Number *e*

Now that we have the natural logarithm defined, we can use that function to define the number $e.$

> **Definition.** The number $e$ is defined to be the real number such that
> $$\ln  \;e=1.$$

To put it another way, the area under the curve $y=1\text{/}t$ between $t=1$ and $t=e$ is $1$ (Figure 6.76). The proof that such a number exists and is unique is left to you. (*Hint*: Use the Intermediate Value Theorem to prove existence and the fact that $\ln  \;x$ is increasing to prove uniqueness.)

![The area under the curve from $1$ to $e$ is equal to one.](images/CNX_Calc_Figure_06_07_003.jpg)

The number $e$ can be shown to be irrational, although we won’t do so here (see the Student Project in Taylor and Maclaurin Series). Its approximate value is given by

$$e\approx 2.71828182846.$$

### The Exponential Function

We now turn our attention to the function ${e}^{x}.$ Note that the natural logarithm is one-to-one and therefore has an inverse function. For now, we denote this inverse function by $\exp  \;x.$ Then,

$$\exp  (\ln  \;x)=x\;\text{for}\;x>0\;\text{and}\;\ln  (\exp  \;x)=x\;\text{for all}\;x.$$

The following figure shows the graphs of $\exp  \;x$ and $\ln  \;x.$

![The graphs of $\ln  \;x$ and $\exp  \;x.$](images/CNX_Calc_Figure_06_07_004.jpg)

We hypothesize that $\exp  \;x={e}^{x}.$ For rational values of $x,$ this is easy to show. If $x$ is rational, then we have $\ln  ({e}^{x})=x\;\ln  \;e=x.$ Thus, when $x$ is rational, ${e}^{x}=\exp  \;x.$ For irrational values of $x,$ we simply define ${e}^{x}$ as the inverse function of $\ln  \;x.$

> **Definition.** For any real number $x,$ define $y={e}^{x}$ to be the number for which
> $$\ln  \;y=\ln  ({e}^{x})=x.$$

Then we have ${e}^{x}=\exp  (x)$ for all $x,$ and thus

$${e}^{\ln  \;x}=x\;\text{for}\;x>0\;\text{and}\;\ln  ({e}^{x})=x$$

for all $x.$

### Properties of the Exponential Function

Since the exponential function was defined in terms of an inverse function, and not in terms of a power of $e,$ we must verify that the usual laws of exponents hold for the function ${e}^{x}.$

> **Properties of the Exponential Function.** If $p$ and $q$ are any real numbers and $r$ is a rational number, then
> 1. ${e}^{p}{e}^{q}={e}^{p+q}$
> 2. $\frac{{e}^{p}}{{e}^{q}}={e}^{p-q}$
> 3. ${({e}^{p})}^{r}={e}^{pr}$

#### Proof

Note that if $p$ and $q$ are rational, the properties hold. However, if $p$ or $q$ are irrational, we must apply the inverse function definition of ${e}^{x}$ and verify the properties. Only the first property is verified here; the other two are left to you. We have

$$\ln  ({e}^{p}{e}^{q})=\ln  ({e}^{p})+\ln  ({e}^{q})=p+q=\ln  ({e}^{p+q}).$$

Since $\ln  \;x$ is one-to-one, then

$${e}^{p}{e}^{q}={e}^{p+q}.$$

□

As with part iv. of the logarithm properties, we can extend property iii. to irrational values of $r,$ and we do so by the end of the section.

We also want to verify the differentiation formula for the function $y={e}^{x}.$ To do this, we need to use implicit differentiation. Let $y={e}^{x}.$ Then

$$\begin{matrix}\ln  \;y & = & x\\\frac{d}{dx}\ln  \;y & = & \frac{d}{dx}x\\\frac{1}{y}\;\frac{dy}{dx} & = & 1\\\frac{dy}{dx} & = & y.\end{matrix}$$

Thus, we see

$$\frac{d}{dx}{e}^{x}={e}^{x}$$

as desired, which leads immediately to the integration formula

$$\int {e}^{x}dx={e}^{x}+C.$$

We apply these formulas in the following examples.

**Example 6.38.** *Using Properties of Exponential Functions.* Evaluate the following derivatives:

1. $\frac{d}{dt}{e}^{3t}{e}^{{t}^{2}}$
2. $\frac{d}{dx}{e}^{3{x}^{2}}$

**Solution.** We apply the chain rule as necessary.

1. $\frac{d}{dt}{e}^{3t}{e}^{{t}^{2}}=\frac{d}{dt}{e}^{3t+{t}^{2}}={e}^{3t+{t}^{2}}(3+2t)$
2. $\frac{d}{dx}{e}^{3{x}^{2}}={e}^{3{x}^{2}}6x$

**Checkpoint 6.38.** Evaluate the following derivatives:

1. $\frac{d}{dx}(\frac{{e}^{{x}^{2}}}{{e}^{5x}})$
2. $\frac{d}{dt}{({e}^{2t})}^{3}$

**Solution.** 1. $\frac{d}{dx}(\frac{{e}^{{x}^{2}}}{{e}^{5x}})={e}^{{x}^{2}-5x}(2x-5)$
2. $\frac{d}{dt}{({e}^{2t})}^{3}=6{e}^{6t}$

**Hint.** Use the properties of exponential functions and the chain rule as necessary.

**Example 6.39.** *Using Properties of Exponential Functions.* Evaluate the following integral: $\int 2x{e}^{-{x}^{2}}dx.$

**Solution.** Using $u$-substitution, let $u=-{x}^{2}.$ Then $du=-2x\;dx,$ and we have

$$\int 2x{e}^{-{x}^{2}}dx=-\int {e}^{u}du=-{e}^{u}+C=-{e}^{-{x}^{2}}+C.$$

**Checkpoint 6.39.** Evaluate the following integral: $\int \frac{4}{{e}^{3x}}dx.$

**Solution.** $\int \frac{4}{{e}^{3x}}dx=-\frac{4}{3}{e}^{-3x}+C$

**Hint.** Use the properties of exponential functions and $u\text{-substitution}$ as necessary.

### General Logarithmic and Exponential Functions

We close this section by looking at exponential functions and logarithms with bases other than $e.$ Exponential functions are functions of the form $f(x)={a}^{x}.$ Note that unless $a=e,$ we still do not have a mathematically rigorous definition of these functions for irrational exponents. Let’s rectify that here by defining the function $f(x)={a}^{x}$ in terms of the exponential function ${e}^{x}.$ We then examine logarithms with bases other than $e$ as inverse functions of exponential functions.

> **Definition.** For any $a>0,$ and for any real number $x,$ define $y={a}^{x}$ as follows:
> $$y={a}^{x}={e}^{x\;\ln  \;a}.$$

Now ${a}^{x}$ is defined rigorously for all values of *x*. This definition also allows us to generalize property iv. of logarithms and property iii. of exponential functions to apply to both rational and irrational values of $r.$ It is straightforward to show that properties of exponents hold for general exponential functions defined in this way.

Let’s now apply this definition to calculate a differentiation formula for ${a}^{x}.$ We have

$$\frac{d}{dx}{a}^{x}=\frac{d}{dx}{e}^{x\;\ln  \;a}={e}^{x\;\ln  \;a}\ln  \;a={a}^{x}\ln  \;a.$$

The corresponding integration formula follows immediately.

> **Derivatives and Integrals Involving General Exponential Functions.** Let $a>0.$ Then,
> $$\frac{d}{dx}{a}^{x}={a}^{x}\ln  \;a$$
> and
> $$\int {a}^{x}dx=\frac{1}{\ln  \;a}{a}^{x}+C.$$

If $a\ne 1,$ then the function ${a}^{x}$ is one-to-one and has a well-defined inverse. Its inverse is denoted by ${\log  }_{a}x.$ Then,

$$y={\log  }_{a}x\;\text{if and only if}\;x={a}^{y}.$$

Note that general logarithm functions can be written in terms of the natural logarithm. Let $y={\log  }_{a}x.$ Then, $x={a}^{y}.$ Taking the natural logarithm of both sides of this second equation, we get

$$\begin{matrix}\ln  \;x & = & \ln  ({a}^{y})\\\ln  \;x & = & y\;\ln  \;a\\y & = & \frac{\ln  \;x}{\ln  \;a}\\{\log  }_{a}x & = & \frac{\ln  \;x}{\ln  \;a}.\end{matrix}$$

Thus, we see that all logarithmic functions are constant multiples of one another. Next, we use this formula to find a differentiation formula for a logarithm with base $a.$ Again, let $y={\log  }_{a}x.$ Then,

$$\begin{matrix}\frac{dy}{dx} & =\frac{d}{dx}({\log  }_{a}x)\\ & =\frac{d}{dx}(\frac{\ln  \;x}{\ln  \;a})\\ & =(\frac{1}{\ln  \;a})\frac{d}{dx}(\ln  \;x)\\ & =\frac{1}{\ln  \;a}\cdot  \frac{1}{x}\\ & =\frac{1}{x\;\ln  \;a}.\end{matrix}$$

> **Derivatives of General Logarithm Functions.** Let $a>0.$ Then,
> $$\frac{d}{dx}{\log  }_{a}x=\frac{1}{x\;\ln  \;a}.$$

**Example 6.40.** *Calculating Derivatives of General Exponential and Logarithm Functions.* Evaluate the following derivatives:

1. $\frac{d}{dt}({4}^{t}\cdot  {2}^{{t}^{2}})$
2. $\frac{d}{dx}{\log  }_{8}(7{x}^{2}+4)$

**Solution.** We need to apply the chain rule as necessary.

1. $\frac{d}{dt}({4}^{t}\cdot  {2}^{{t}^{2}})=\frac{d}{dt}({2}^{2t}\cdot  {2}^{{t}^{2}})=\frac{d}{dt}({2}^{2t+{t}^{2}})={2}^{2t+{t}^{2}}\ln  (2)(2+2t)$
2. $\frac{d}{dx}{\log  }_{8}(7{x}^{2}+4)=\frac{1}{(7{x}^{2}+4)(\ln  \;8)}(14x)$

**Checkpoint 6.40.** Evaluate the following derivatives:

1. $\frac{d}{dt}\;{4}^{{t}^{4}}$
2. $\frac{d}{dx}{\log  }_{3}(\sqrt{{x}^{2}+1})$

**Solution.** 1. $\frac{d}{dt}{4}^{{t}^{4}}={4}^{{t}^{4}}(\ln  \;4)(4{t}^{3})$
2. $\frac{d}{dx}{\log  }_{3}(\sqrt{{x}^{2}+1})=\frac{x}{(\ln  \;3)({x}^{2}+1)}$

**Hint.** Use the formulas and apply the chain rule as necessary.

**Example 6.41.** *Integrating General Exponential Functions.* Evaluate the following integral: $\int \frac{3}{{2}^{3x}}dx.$

**Solution.** Use $u\text{-substitution}$ and let $u=-3x.$ Then $du=-3dx$ and we have

$$\int \frac{3}{{2}^{3x}}dx=\int 3\cdot  {2}^{-3x}dx=-\int {2}^{u}du=-\frac{1}{\ln  \;2}{2}^{u}+C=-\frac{1}{\ln  \;2}{2}^{-3x}+C.$$

**Checkpoint 6.41.** Evaluate the following integral: $\int {x}^{2}{2}^{{x}^{3}}dx.$

**Solution.** $\int {x}^{2}{2}^{{x}^{3}}dx=\frac{1}{3\;\ln  \;2}{2}^{{x}^{3}}+C$

**Hint.** Use the properties of exponential functions and $u\text{-substitution}$ as necessary.

### Key Concepts

- The earlier treatment of logarithms and exponential functions did not define the functions precisely and formally. This section develops the concepts in a mathematically rigorous way.
- The cornerstone of the development is the definition of the natural logarithm in terms of an integral.
- The function ${e}^{x}$ is then defined as the inverse of the natural logarithm.
- General exponential functions are defined in terms of ${e}^{x},$ and the corresponding inverse functions are general logarithms.
- Familiar properties of logarithms and exponents still hold in this more rigorous context.

### Key Equations

|  |  |
|---|---|
| **Natural logarithm function** | $\ln  \;x={\int }_{1}^{x}\frac{1}{t}dt$ |
| **Exponential function** $y={e}^{x}$ | $\ln  \;y=\ln  ({e}^{x})=x$ |

### Exercises

For the following exercises, find the derivative $\frac{dy}{dx}.$

**1.** $y=\ln  (2x)$

**Solution.** $\frac{1}{x}$

**2.** $y=\ln  (2x+1)$

**3.** $y=\frac{1}{\ln  \;x}$

**Solution.** $-\frac{1}{x{(\ln  \;x)}^{2}}$

For the following exercises, find the indefinite integral.

**4.** $\int \frac{dt}{3t}$

**5.** $\int \frac{dx}{1+x}$

**Solution.** $\ln  (x+1)+C$

For the following exercises, find the derivative $dy\text{/}dx.$ (You can use a calculator to plot the function and the derivative to confirm that it is correct.)

**6.** **[T]** $y=\frac{\ln  (x)}{x}$

**7.** **[T]** $y=x\;\ln  (x)$

**Solution.** $\ln  (x)+1$

**8.** **[T]** $y={\log  }_{10}x$

**9.** **[T]** $y=\ln  (\sin  \;x)$

**Solution.** $\cot  (x)$

**10.** **[T]** $y=\ln  (\ln  \;x)$

**11.** **[T]** $y=7\;\ln  (4x)$

**Solution.** $\frac{7}{x}$

**12.** **[T]** $y=\ln  ({(4x)}^{7})$

**13.** **[T]** $y=\ln  (\tan  \;x)$

**Solution.** $\csc  (x)\sec  \;x$

**14.** **[T]** $y=\ln  (\tan  (3x))$

**15.** **[T]** $y=\ln  ({\cos  }^{2}x)$

**Solution.** $-2\;\tan  \;x$

For the following exercises, find the definite or indefinite integral.

**16.** ${\int }_{0}^{1}\frac{dx}{3+x}$

**17.** ${\int }_{0}^{1}\frac{dt}{3+2t}$

**Solution.** $\frac{1}{2}\ln  (\frac{5}{3})$

**18.** ${\int }_{0}^{2}\frac{x\;dx}{{x}^{2}+1}$

**19.** ${\int }_{0}^{2}\frac{{x}^{3}dx}{{x}^{2}+1}$

**Solution.** $2-\frac{1}{2}\ln  (5)$

**20.** ${\int }_{2}^{e}\frac{dx}{x\;\ln  \;x}$

**21.** ${\int }_{2}^{e}\frac{dx}{{x\;(\ln  \;x)}^{2}}$

**Solution.** $\frac{1}{\ln  (2)}-1$

**22.** $\int \frac{\cos  \;x\;dx}{\sin  \;x}$

**23.** ${\int }_{0}^{pi\text{/}4}\tan  \;x\;dx$

**Solution.** $\frac{1}{2}\ln  (2)$

**24.** $\int \cot  (3x)dx$

**25.** $\int \frac{{(\ln  \;x)}^{2}dx}{x}$

**Solution.** $\frac{1}{3}{(\ln  \;x)}^{3}$

For the following exercises, compute $dy\text{/}dx$ by differentiating $\ln  \;y.$

**26.** $y=\sqrt{{x}^{2}+1}$

**27.** $y=\sqrt{{x}^{2}+1}\sqrt{{x}^{2}-1}$

**Solution.** $\frac{2{x}^{3}}{\sqrt{{x}^{2}+1}\sqrt{{x}^{2}-1}}$

**28.** $y={e}^{\sin  \;x}$

**29.** $y={x}^{-1\text{/}x}$

**Solution.** ${x}^{-2-(1\text{/}x)}(\ln  \;x-1)$

**30.** $y={e}^{(ex)}$

**31.** $y={x}^{e}$

**Solution.** $e{x}^{e-1}$

**32.** $y={x}^{(ex)}$

**33.** $y=\sqrt{x}\;\sqrt[3]{x}\;\sqrt[6]{x}$

**Solution.** $1$

**34.** $y={x}^{-1\text{/}\ln  \;x}$

**35.** $y={e}^{-\ln  \;x}$

**Solution.** $-\frac{1}{{x}^{2}}$

For the following exercises, evaluate by any method.

**36.** ${\int }_{5}^{10}\frac{dt}{t}-{\int }_{5x}^{10x}\frac{dt}{t}$

**37.** ${\int }_{1}^{{e}^{pi}}\frac{dx}{x}+{\int }_{-2}^{-1}\frac{dx}{x}$

**Solution.** $pi-\ln  (2)$

**38.** $\frac{d}{dx}{\int }_{x}^{1}\frac{dt}{t}$

**39.** $\frac{d}{dx}{\int }_{x}^{{x}^{2}}\frac{dt}{t}$

**Solution.** $\frac{1}{x}$

**40.** $\frac{d}{dx}\ln  (\sec  \;x+\tan  \;x)$

For the following exercises, use the function $\ln  \;x.$ If you are unable to find intersection points analytically, use a calculator.

**41.** Find the area of the region enclosed by $x=1$ and $y=5$ above $y=\ln  \;x.$

**Solution.** ${e}^{5}-6\;{\text{units}}^{2}$

**42.** **[T]** Find the arc length of $\ln  \;x$ from $x=1$ to $x=2.$

**43.** Find the area between $\ln  \;x$ and the *x*-axis from $x=1\;\text{to}\;x=2.$

**Solution.** $\ln  (4)-1\;{\text{units}}^{2}$

**44.** Find the volume of the shape created when rotating this curve from $x=1\;\text{to}\;x=2$ around the *x*-axis, as pictured here.

![This figure is a surface. It has been generated by revolving the curve ln x about the x-axis. The surface is inside of a cube showing it is 3-dimensinal.](images/CNX_Calc_Figure_06_07_201.jpg)

**45.** **[T]** Find the surface area of the shape created when rotating the curve in the previous exercise from $x=1$ to $x=2$ around the *x*-axis.

**Solution.** $2.8656$

If you are unable to find intersection points analytically in the following exercises, use a calculator.

**46.** Find the area of the hyperbolic quarter-circle enclosed by $x=2\;\text{and}\;y=2$ above $y=1\text{/}x.$

**47.** **[T]** Find the arc length of $y=1\text{/}x$ from $x=1\;\text{to}\;x=4.$

**Solution.** $3.1502$

**48.** Find the area under $y=1\text{/}x$ and above the *x*-axis from $x=1\;\text{to}\;x=4.$

For the following exercises, verify the derivatives and antiderivatives.

**49.** $\frac{d}{dx}\ln  (x+\sqrt{{x}^{2}+1})=\frac{1}{\sqrt{1+{x}^{2}}}$

**50.** $\frac{d}{dx}\ln  (\frac{x-a}{x+a})=\frac{2a}{({x}^{2}-{a}^{2})}$

**51.** $\frac{d}{dx}\ln  (\frac{1+\sqrt{1-{x}^{2}}}{x})=-\frac{1}{x\sqrt{1-{x}^{2}}}$

**52.** $\frac{d}{dx}\ln  (x+\sqrt{{x}^{2}-{a}^{2}})=\frac{1}{\sqrt{{x}^{2}-{a}^{2}}}$

**53.** $\int \frac{dx}{x\;\ln  (x)\ln  (\ln  \;x)}=\ln  (\ln  (\ln  \;x))+C$


## 6.8. Exponential Growth and Decay


**Learning Objectives.**

- Use the exponential growth model in applications, including population growth and compound interest.
- Explain the concept of doubling time.
- Use the exponential decay model in applications, including radioactive decay and Newton’s law of cooling.
- Explain the concept of half-life.

One of the most prevalent applications of exponential functions involves growth and decay models. Exponential growth and decay show up in a host of natural applications. From population growth and continuously compounded interest to radioactive decay and Newton’s law of cooling, exponential functions are ubiquitous in nature. In this section, we examine exponential growth and decay in the context of some of these applications.

### Exponential Growth Model

Many systems exhibit exponential growth. These systems follow a model of the form $y={y}_{0}{e}^{kt},$ where ${y}_{0}$ represents the initial state of the system and $k$ is a positive constant, called the *growth constant*. Notice that in an exponential growth model, we have

$${y}^{\prime }=k{y}_{0}{e}^{kt}=ky.$$

That is, the rate of growth is proportional to the current function value. This is a key feature of exponential growth. Section 6.8 involves derivatives and is called a *differential equation.* We learn more about differential equations in Introduction to Differential Equations.

> **Rule: Exponential Growth Model.** Systems that exhibit *exponential growth* increase according to the mathematical model
> $$y={y}_{0}{e}^{kt},$$
> where ${y}_{0}$ represents the initial state of the system and $k>0$ is a constant, called the *growth constant*.

Population growth is a common example of exponential growth. Consider a population of bacteria, for instance. It seems plausible that the rate of population growth would be proportional to the size of the population. After all, the more bacteria there are to reproduce, the faster the population grows. Figure 6.78 and Section 6.8 represent the growth of a population of bacteria with an initial population of $200$ bacteria and a growth constant of $0.02.$ Notice that after only $2$ hours $(120$ minutes), the population is $10$ times its original size!

![An example of exponential growth for bacteria.](images/CNX_Calc_Figure_06_08_001.jpg)

| **Time (min)** | **Population Size (no. of bacteria)** |
|---|---|
| $10$ | $244$ |
| $20$ | $298$ |
| $30$ | $364$ |
| $40$ | $445$ |
| $50$ | $544$ |
| $60$ | $664$ |
| $70$ | $811$ |
| $80$ | $991$ |
| $90$ | $1210$ |
| $100$ | $1478$ |
| $110$ | $1805$ |
| $120$ | $2205$ |

Note that we are using a continuous function to model what is inherently discrete behavior. At any given time, the real-world population contains a whole number of bacteria, although the model takes on noninteger values. When using exponential growth models, we must always be careful to interpret the function values in the context of the phenomenon we are modeling.

**Example 6.42.** *Population Growth.* Consider the population of bacteria described earlier. This population grows according to the function $f(t)=200{e}^{0.02t},$ where *t* is measured in minutes. How many bacteria are present in the population after $5$ hours $(300$ minutes)? When does the population reach $100,000$ bacteria?

**Solution.** We have $f(t)=200{e}^{0.02t}.$ Then

$$f(300)=200{e}^{0.02(300)}\approx 80,686.$$

There are $80,686$ bacteria in the population after $5$ hours.

To find when the population reaches $100,000$ bacteria, we solve the equation

$$\begin{matrix}100,000 & = & 200{e}^{0.02t}\\500 & = & {e}^{0.02t}\\\ln  \;500 & = & 0.02t\\t & = & \frac{\ln  \;500}{0.02}\approx 310.73.\end{matrix}$$

The population reaches $100,000$ bacteria after $310.73$ minutes.

**Checkpoint 6.42.** Consider a population of bacteria that grows according to the function $f(t)=500{e}^{0.05t},$ where $t$ is measured in minutes. How many bacteria are present in the population after 4 hours? When does the population reach $100$ million bacteria?

**Solution.** There are $81,377,396$ bacteria in the population after $4$ hours. The population reaches $100$ million bacteria after $244.12$ minutes.

**Hint.** Use the process from the previous example.

Let’s now turn our attention to a financial application: compound interest. Interest that is not compounded is called *simple interest*. Simple interest is paid once, at the end of the specified time period (usually $1$ year). So, if we put `$`$1000$ in a savings account earning $2\%$ simple interest per year, then at the end of the year we have

\[1000(1+0.02)=\]
`$`\(1020.\)

Compound interest is paid multiple times per year, depending on the compounding period. Therefore, if the bank compounds the interest every $6$ months, it credits half of the year’s interest to the account after $6$ months. During the second half of the year, the account earns interest not only on the initial `$`$1000,$ but also on the interest earned during the first half of the year. Mathematically speaking, at the end of the year, we have

\[1000{(1+\frac{0.02}{2})}^{2}=\]
`$`\(1020.10.\)

Similarly, if the interest is compounded every $4$ months, we have

\[1000{(1+\frac{0.02}{3})}^{3}=\]
`$`\(1020.13,\)

and if the interest is compounded daily $(365$ times per year), we have `$`$1020.20.$ If we extend this concept, so that the interest is compounded continuously, after $t$ years we have

$$1000\lim_{n\to \infty }{(1+\frac{0.02}{n})}^{nt}.$$

Now let’s manipulate this expression so that we have an exponential growth function. Recall that the number $e$ can be expressed as a limit:

$$e=\lim_{m\to \infty }{(1+\frac{1}{m})}^{m}.$$

Based on this, we want the expression inside the parentheses to have the form $(1+1\text{/}m).$ Let $n=0.02m.$ Note that as $n\to \infty ,$ $m\to \infty$ as well. Then we get

$$1000\lim_{n\to \infty }{(1+\frac{0.02}{n})}^{nt}=1000\lim_{m\to \infty }{(1+\frac{0.02}{0.02m})}^{0.02mt}=1000{[\lim_{m\to \infty }{(1+\frac{1}{m})}^{m}]}^{0.02t}.$$

We recognize the limit inside the brackets as the number $e.$ So, the balance in our bank account after $t$ years is given by $1000{e}^{0.02t}.$ Generalizing this concept, we see that if a bank account with an initial balance of `$`$P$ earns interest at a rate of $r\% ,$ compounded continuously, then the balance of the account after $t$ years is

$$\text{Balance}=P{e}^{rt}.$$

**Example 6.43.** *Compound Interest.* A 25-year-old student is offered an opportunity to invest some money in a retirement account that pays $5\%$ annual interest compounded continuously. How much does the student need to invest today to have `$`$1$ million when she retires at age $65?$ What if she could earn $6\%$ annual interest compounded continuously instead?

**Solution.** We have

$$\begin{matrix}1,000,000 & = & P{e}^{0.05(40)}\\P & = & 135,335.28.\end{matrix}$$

She must invest `$`$135,335.28$ at $5\%$ interest.

If, instead, she is able to earn $6\% ,$ then the equation becomes

$$\begin{matrix}1,000,000 & = & P{e}^{0.06(40)}\\P & = & 90,717.95.\end{matrix}$$

In this case, she needs to invest only `$`$90,717.95.$ This is roughly two-thirds the amount she needs to invest at $5\% .$ The fact that the interest is compounded continuously greatly magnifies the effect of the $1\%$ increase in interest rate.

**Checkpoint 6.43.** Suppose instead of investing at age $25$, the student waits until age $35.$ How much would she have to invest at $5\% ?$ At $6\% ?$

**Solution.** At $5\%$ interest, she must invest `$`$223,130.16.$ At $6\%$ interest, she must invest `$`$165,298.89.$

**Hint.** Use the process from the previous example.

If a quantity grows exponentially, the time it takes for the quantity to double remains constant. In other words, it takes the same amount of time for a population of bacteria to grow from $100$ to $200$ bacteria as it does to grow from $10,000$ to $20,000$ bacteria. This time is called the doubling time. To calculate the doubling time, we want to know when the quantity reaches twice its original size. So we have

$$\begin{matrix}2{y}_{0} & = & {y}_{0}{e}^{kt}\\2 & = & {e}^{kt}\\\ln  \;2 & = & kt\\t & = & \frac{\ln  \;2}{k}.\end{matrix}$$

> **Definition.** If a quantity grows exponentially, the *doubling time* is the amount of time it takes the quantity to double. It is given by
> $$\text{Doubling time}\;=\frac{\ln  \;2}{k}.$$

**Example 6.44.** *Using the Doubling Time.* Assume a population of fish grows exponentially. A pond is stocked initially with $500$ fish. After $6$ months, there are $1000$ fish in the pond. The owner will allow his friends and neighbors to fish on his pond after the fish population reaches $10,000.$ When will the owner’s friends be allowed to fish?

**Solution.** We know it takes the population of fish $6$ months to double in size. So, if *t* represents time in months, by the doubling-time formula, we have $6=(\ln  \;2)\text{/}k.$ Then, $k=(\ln  \;2)\text{/}6.$ Thus, the population is given by $y=500{e}^{((\ln  \;2)\text{/}6)t}.$ To figure out when the population reaches $10,000$ fish, we must solve the following equation:

$$\begin{matrix}10,000 & = & 500{e}^{(\ln  \;2\text{/}6)t}\\20 & = & {e}^{(\ln  \;2\text{/}6)t}\\\ln  \;20 & = & (\frac{\ln  \;2}{6})t\\t & = & \frac{6(\ln  \;20)}{\ln  \;2}\approx 25.93.\end{matrix}$$

The owner’s friends have to wait $25.93$ months (a little more than $2$ years) to fish in the pond.

**Checkpoint 6.44.** Suppose it takes $9$ months for the fish population in Example 6.44 to reach $1000$ fish. Under these circumstances, how long do the owner’s friends have to wait?

**Solution.** $38.90$ months

**Hint.** Use the process from the previous example.

### Exponential Decay Model

Exponential functions can also be used to model populations that shrink (from disease, for example), or chemical compounds that break down over time. We say that such systems exhibit exponential decay, rather than exponential growth. The model is nearly the same, except there is a negative sign in the exponent. Thus, for some positive constant $k,$ we have $y={y}_{0}{e}^{-kt}.$

As with exponential growth, there is a differential equation associated with exponential decay. We have

$${y}^{\prime }=-k{y}_{0}{e}^{-kt}=-ky.$$

> **Rule: Exponential Decay Model.** Systems that exhibit *exponential decay* behave according to the model
> $$y={y}_{0}{e}^{-kt},$$
> where ${y}_{0}$ represents the initial state of the system and $k>0$ is a constant, called the *decay constant*.

The following figure shows a graph of a representative exponential decay function.

![An example of exponential decay.](images/CNX_Calc_Figure_06_08_002.jpg)

Let’s look at a physical application of exponential decay. Newton’s law of cooling says that an object cools at a rate proportional to the difference between the temperature of the object and the temperature of the surroundings. In other words, if $T$ represents the temperature of the object and ${T}_{a}$ represents the ambient temperature in a room, then

$${T}^{\prime }=-k(T-{T}_{a}).$$

Note that this is not quite the right model for exponential decay. We want the derivative to be proportional to the function, and this expression has the additional ${T}_{a}$ term. Fortunately, we can make a change of variables that resolves this issue. Let $y(t)=T(t)-{T}_{a}.$ Then ${y}^{\prime }(t)={T}^{\prime }(t)-0={T}^{\prime }(t),$ and our equation becomes

$${y}^{\prime }=-ky.$$

From our previous work, we know this relationship between *y* and its derivative leads to exponential decay. Thus,

$$y={y}_{0}{e}^{-kt},$$

and we see that

$$\begin{matrix}T-{T}_{a} & = & ({T}_{0}-{T}_{a}){e}^{-kt}\\T & = & ({T}_{0}-{T}_{a}){e}^{-kt}+{T}_{a}\end{matrix}$$

where ${T}_{0}$ represents the initial temperature. Let’s apply this formula in the following example.

**Example 6.45.** *Newton’s Law of Cooling.* According to experienced baristas, the optimal temperature to serve coffee is between $155^\circ \text{F}$ and $175^\circ \text{F}.$ Suppose coffee is poured at a temperature of $200^\circ \text{F},$ and after $2$ minutes in a $70^\circ \text{F}$ room it has cooled to $180^\circ \text{F}.$ When is the coffee first cool enough to serve? When is the coffee too cold to serve? Round answers to the nearest half minute.

**Solution.** We have

$$\begin{matrix}T & = & ({T}_{0}-{T}_{a}){e}^{-kt}+{T}_{a}\\180 & = & (200-70){e}^{-k(2)}+70\\110 & = & 130{e}^{-2k}\\\frac{11}{13} & = & {e}^{-2k}\\\ln  \;\frac{11}{13} & = & -2k\\\ln  \;11-\ln  \;13 & = & -2k\\k & = & \frac{\ln  \;13-\ln  \;11}{2}.\end{matrix}$$

Then, the model is

$$T=130{e}^{(\frac{\ln  \;11-\ln  \;13}{2})t}+70.$$

The coffee reaches $175^\circ \text{F}$ when

$$\begin{matrix}175 & = & 130{e}^{(\frac{\ln  \;11-\ln  \;13}{2})t}+70\\105 & = & 130{e}^{(\frac{\ln  \;11-\ln  \;13}{2})t}\\\frac{21}{26} & = & {e}^{(\frac{\ln  \;11-\ln  \;13}{2})t}\\\ln  \;\frac{21}{26} & = & \frac{\ln  \;11-\ln  \;13}{2}t\\\ln  \;21-\ln  \;26 & = & \frac{\ln  \;11-\ln  \;13}{2}t\\t & = & \frac{2(\ln  \;21-\ln  \;26)}{\ln  \;11-\ln  \;13}\approx 2.56.\end{matrix}$$

The coffee can be served about $2.5$ minutes after it is poured. The coffee reaches $155^\circ \text{F}$ at

$$\begin{matrix}155 & = & 130{e}^{(\frac{\ln  \;11-\ln  \;13}{2})t}+70\\85 & = & 130{e}^{(\frac{\ln  \;11-\ln  \;13}{2})t}\\\frac{17}{26} & = & {e}^{(\frac{\ln  \;11-\ln  \;13}{2})t}\\\ln  \;17-\ln  \;26 & = & (\frac{\ln  \;11-\ln  \;13}{2})t\\t & = & \frac{2(\ln  \;17-\ln  \;26)}{\ln  \;11-\ln  \;13}\approx 5.09.\end{matrix}$$

The coffee is too cold to be served about $5$ minutes after it is poured.

**Checkpoint 6.45.** Suppose the room is warmer $(75^\circ \text{F})$ and, after $2$ minutes, the coffee has cooled only to $185^\circ \text{F}.$ When is the coffee first cool enough to serve? When is the coffee be too cold to serve? Round answers to the nearest half minute.

**Solution.** The coffee is first cool enough to serve about $3.5$ minutes after it is poured. The coffee is too cold to serve about $7$ minutes after it is poured.

**Hint.** Use the process from the previous example.

Just as systems exhibiting exponential growth have a constant doubling time, systems exhibiting exponential decay have a constant half-life. To calculate the half-life, we want to know when the quantity reaches half its original size. Therefore, we have

$$\begin{matrix}\frac{{y}_{0}}{2} & = & {y}_{0}{e}^{-kt}\\\frac{1}{2} & = & {e}^{-kt}\\-\ln  \;2 & = & -kt\\t & = & \frac{\ln  \;2}{k}.\end{matrix}$$

*Note*: This is the same expression we came up with for doubling time.

> **Definition.** If a quantity decays exponentially, the *half-life* is the amount of time it takes the quantity to be reduced by half. It is given by
> $$\text{Half-life}=\frac{\ln  \;2}{k}.$$

**Example 6.46.** *Radiocarbon Dating.* One of the most common applications of an exponential decay model is carbon dating. $\text{Carbon-}14$ decays (emits a radioactive particle) at a regular and consistent exponential rate. Therefore, if we know how much carbon was originally present in an object and how much carbon remains, we can determine the age of the object. The half-life of $\text{carbon-}14$ is approximately $5730$ years—meaning, after that many years, half the material has converted from the original $\text{carbon-}14$ to the new nonradioactive $\text{nitrogen-}14.$ If we have $100$ g $\text{carbon-}14$ today, how much is left in $50$ years? If an artifact that originally contained $100$ g of carbon now contains $10$ g of carbon, how old is it? Round the answer to the nearest hundred years.

**Solution.** We have

$$\begin{matrix}5730 & = & \frac{\ln  \;2}{k}\\k & = & \frac{\ln  \;2}{5730}.\end{matrix}$$

So, the model says

$$y=100{e}^{-(\ln  \;2\text{/}5730)t}.$$

In $50$ years, we have

$$\begin{matrix}y & = & 100{e}^{-(\ln  \;2\text{/}5730)(50)}\\ & \approx  & 99.40.\end{matrix}$$

Therefore, in $50$ years, $99.40$ g of $\text{carbon-}14$ remains.

To determine the age of the artifact, we must solve

$$\begin{matrix}10 & = & 100{e}^{-(\ln  \;2\text{/}5730)t}\\\frac{1}{10} & = & {e}^{-(\ln  \;2\text{/}5730)t}\\t & \approx  & 19035.\end{matrix}$$

The artifact is about $19,000$ years old.

**Checkpoint 6.46.** If we have $100$ g of $\text{carbon-}14,$ how much is left after $500$ years? If an artifact that originally contained $100$ g of carbon now contains $20g$ of carbon, how old is it? Round the answer to the nearest hundred years.

**Solution.** A total of $94.13$ g of carbon remains. The artifact is approximately $13,300$ years old.

**Hint.** Use the process from the previous example.

### Key Concepts

- Exponential growth and exponential decay are two of the most common applications of exponential functions.
- Systems that exhibit exponential growth follow a model of the form $y={y}_{0}{e}^{kt}.$
- In exponential growth, the rate of growth is proportional to the quantity present. In other words, ${y}^{\prime }=ky.$
- Systems that exhibit exponential growth have a constant doubling time, which is given by $(\ln  \;2)\text{/}k.$
- Systems that exhibit exponential decay follow a model of the form $y={y}_{0}{e}^{-kt}.$
- Systems that exhibit exponential decay have a constant half-life, which is given by $(\ln  \;2)\text{/}k.$

### Exercises

*True or False*? If true, prove it. If false, find the true answer.

**1.** The doubling time for $y={e}^{ct}$ is $(\ln  \;(2))\text{/}(\ln  \;(c)).$

**2.** If you invest `$`$500,$ an annual rate of interest of $3\%$ yields more money in the first year than a $2.5\%$ continuous rate of interest.

**Solution.** True

**3.** If you leave a $100^\circ \text{C}$ pot of tea at room temperature $(25^\circ \text{C})$ and an identical pot in the refrigerator $(5^\circ \text{C}),$ with $k=0.02,$ the tea in the refrigerator reaches a drinkable temperature $(70^\circ \text{C})$ more than $5$ minutes before the tea at room temperature.

**4.** If given a half-life of *t* years, the constant $k$ for $y={e}^{kt}$ is calculated by $k=\ln  \;(1\text{/}2)\text{/}t.$

**Solution.** True; $k=\frac{\ln  \;(2)}{t}$

For the following exercises, use $y={y}_{0}{e}^{kt}.$

**5.** If a culture of bacteria doubles in $3$ hours, how many hours does it take to multiply by $10?$

**6.** If bacteria increase by a factor of $10$ in $10$ hours, how many hours does it take to increase by $100?$

**Solution.** $20$ hours

**7.** How old is a skull that contains one-fifth as much radiocarbon as a modern skull? Note that the half-life of radiocarbon is $5730$ years.

**8.** If a relic contains $90\%$ as much radiocarbon as new material, can it have come from the time of Christ (approximately $2000$ years ago)? Note that the half-life of radiocarbon is $5730$ years.

**Solution.** No. The relic is approximately $871$ years old.

**9.** The population of Cairo grew from $5$ million to $10$ million in $20$ years. Use an exponential model to find when the population was $8$ million.

**10.** The populations of New York and Los Angeles are growing at $1\%$ and $1.4\%$ a year, respectively. Starting from $8$ million (New York) and $6$ million (Los Angeles), when are the populations equal? Round your answer to a whole number of years.

**Solution.** $73$ years

**11.** Suppose the value of `$`$1$ in Japanese yen decreases at $2\%$ per year. Starting from `$`$1=\text{¥} 250,$ when will `$`$1=\text{¥} 1?$

**12.** The effect of advertising decays exponentially. If $40\%$ of the population remembers a new product after $3$ days, how long will $20\%$ remember it?

**Solution.** $5$ days $6$ hours $27$ minutes

**13.** If $y=1000$ at $t=3$ and $y=3000$ at $t=4,$ what was ${y}_{0}$ at $t=0?$

**14.** If $y=100$ at $t=4$ and $y=10$ at $t=8,$ when does $y=1?$

**Solution.** $12$

**15.** If a bank offers annual interest of $7.5\%$ or continuous interest of $7.25\% ,$ which has a better annual yield?

**16.** What continuous interest rate has the same yield as an annual rate of $9\% ?$

**Solution.** $8.618\%$

**17.** If you deposit `$`$5000$ at $8\%$ annual interest, how many years can you withdraw `$`$500$ (starting after the first year) without running out of money?

**18.** You are trying to save `$`$50,000$ in $20$ years for college tuition for your child. If interest is a continuous $10\% ,$ how much do you need to invest initially?

**Solution.** `$`$6766.76$

**19.** You are cooling a turkey that was taken out of the oven with an internal temperature of $165^\circ \text{F}.$ After $10$ minutes of resting the turkey in a $70^\circ \text{F}$ apartment, the temperature has reached $155^\circ \text{F}\text{.}$ What is the temperature of the turkey $20$ minutes after taking it out of the oven?

**20.** You are trying to thaw some vegetables that are at a temperature of $1^\circ \text{F}\text{.}$ To thaw vegetables safely, you must put them in the refrigerator, which has an ambient temperature of $44^\circ \text{F}.$ You check on your vegetables $2$ hours after putting them in the refrigerator to find that they are now $12^\circ \text{F}\text{.}$ Plot the resulting temperature curve and use it to determine when the vegetables reach $33^\circ \text{F}\text{.}$

**Solution.** $9$ hours $13$ minutes

**21.** You are an archaeologist and are given a bone that is claimed to be from a Tyrannosaurus Rex. You know these dinosaurs lived during the Cretaceous Era $(146$ million years to $65$ million years ago), and you find by radiocarbon dating that there is $0.000001\%$ the amount of radiocarbon. Is this bone from the Cretaceous?

**22.** The spent fuel of a nuclear reactor contains plutonium-239, which has a half-life of $24,000$ years. If $1$ barrel containing $10\;\text{kg}$ of plutonium-239 is sealed, how many years must pass until only $10g$ of plutonium-239 is left?

**Solution.** $239,179$ years

For the next set of exercises, use the following table, which features the world population by decade.

|  |  |
|---|---|
| $0$ | $2,556$ |
| $10$ | $3,039$ |
| $20$ | $3,706$ |
| $30$ | $4,453$ |
| $40$ | $5,279$ |
| $50$ | $6,083$ |
| $60$ | $6,849$ |

**23.** **[T]** The best-fit exponential curve to the data of the form $P(t)=a{e}^{bt}$ is given by $P(t)=2686{e}^{0.01604t}.$ Use a graphing calculator to graph the data and the exponential curve together.

**24.** **[T]** Find and graph the derivative ${y}^{\prime }$ of your equation. Where is it increasing and what is the meaning of this increase?

**Solution.** $P\prime (t)=43{e}^{0.01604t}.$ The population is always increasing.

**25.** **[T]** Find and graph the second derivative of your equation. Where is it increasing and what is the meaning of this increase?

**26.** **[T]** Find the predicted date when the population reaches $10$ billion. Using your previous answers about the first and second derivatives, explain why exponential growth is unsuccessful in predicting the future.

**Solution.** The population reaches $10$ billion people in $2032.$

For the next set of exercises, use the following table, which shows the population of San Francisco during the 19th century.

| **Years since 1850** | **Population (thousands)** |
|---|---|
| $0$ | $21.00$ |
| $10$ | $56.80$ |
| $20$ | $149.5$ |
| $30$ | $234.0$ |

**27.** **[T]** The best-fit exponential curve to the data of the form $P(t)=a{e}^{bt}$ is given by $P(t)=35.26{e}^{0.06407t}.$ Use a graphing calculator to graph the data and the exponential curve together.

**28.** **[T]** Find and graph the derivative ${y}^{\prime }$ of your equation. Where is it increasing? What is the meaning of this increase? Is there a value where the increase is maximal?

**Solution.** $P\prime (t)=2.259{e}^{0.06407t}.$ The population is always increasing.

**29.** **[T]** Find and graph the second derivative of your equation. Where is it increasing? What is the meaning of this increase?

### Key Terms

- **doubling time** — if a quantity grows exponentially, the doubling time is the amount of time it takes the quantity to double, and is given by $(\ln  \;2)\text{/}k$
- **exponential decay** — systems that exhibit exponential decay follow a model of the form $y={y}_{0}{e}^{-kt}$
- **exponential growth** — systems that exhibit exponential growth follow a model of the form $y={y}_{0}{e}^{kt}$
- **half-life** — if a quantity decays exponentially, the half-life is the amount of time it takes the quantity to be reduced by half. It is given by $(\ln  \;2)\text{/}k$


## 6.9. Calculus of the Hyperbolic Functions


**Learning Objectives.**

- Apply the formulas for derivatives and integrals of the hyperbolic functions.
- Apply the formulas for the derivatives of the inverse hyperbolic functions and their associated integrals.
- Describe the common applied conditions of a catenary curve.

We were introduced to hyperbolic functions in Introduction to Functions and Graphs, along with some of their basic properties. In this section, we look at differentiation and integration formulas for the hyperbolic functions and their inverses.

### Derivatives and Integrals of the Hyperbolic Functions

Recall that the hyperbolic sine and hyperbolic cosine are defined as

$$\sinh  \;x=\frac{{e}^{x}-{e}^{-x}}{2}\;\text{and}\;\cosh  \;x=\frac{{e}^{x}+{e}^{-x}}{2}.$$

The other hyperbolic functions are then defined in terms of $\sinh  \;x$ and $\cosh  \;x.$ The graphs of the hyperbolic functions are shown in the following figure.

![Graphs of the hyperbolic functions.](images/CNX_Calc_Figure_06_09_001.jpg)

It is easy to develop differentiation formulas for the hyperbolic functions. For example, looking at $\sinh  \;x$ we have

$$\begin{matrix}\frac{d}{dx}(\sinh  \;x) & =\frac{d}{dx}(\frac{{e}^{x}-{e}^{-x}}{2})\\ & =\frac{1}{2}[\frac{d}{dx}({e}^{x})-\frac{d}{dx}({e}^{-x})]\\ & =\frac{1}{2}[{e}^{x}+{e}^{-x}]=\cosh  \;x.\end{matrix}$$

Similarly, $(d\text{/}dx)\cosh  \;x=\sinh  \;x.$ We summarize the differentiation formulas for the hyperbolic functions in the following table.

| $f(x)$ | $\frac{d}{dx}f(x)$ |
|---|---|
| $\sinh  \;x$ | $\cosh  \;x$ |
| $\cosh  \;x$ | $\sinh  \;x$ |
| $\tanh  \;x$ | ${\operatorname{sech}  }^{2}\;x$ |
| $\coth  \;x$ | $-{\operatorname{csch}  }^{2}\;x$ |
| $\operatorname{sech}  \;x$ | $-\operatorname{sech}  \;x\;\tanh  \;x$ |
| $\operatorname{csch}  \;x$ | $-\operatorname{csch}  \;x\;\coth  \;x$ |

Let’s take a moment to compare the derivatives of the hyperbolic functions with the derivatives of the standard trigonometric functions. There are a lot of similarities, but differences as well. For example, the derivatives of the sine functions match: $(d\text{/}dx)\sin  \;x=\cos  \;x$ and $(d\text{/}dx)\sinh  \;x=\cosh  \;x.$ The derivatives of the cosine functions, however, differ in sign: $(d\text{/}dx)\cos  \;x=-\sin  \;x,$ but $(d\text{/}dx)\cosh  \;x=\sinh  \;x.$ As we continue our examination of the hyperbolic functions, we must be mindful of their similarities and differences to the standard trigonometric functions.

These differentiation formulas for the hyperbolic functions lead directly to the following integral formulas.

$$\begin{matrix}\int \sinh  \;u\;du & = & \cosh  \;u+C &  &  & \int {\operatorname{csch}  }^{2}\;u\;du & = & -\coth  \;u+C\\\int \cosh  \;u\;du & = & \sinh  \;u+C &  &  & \int \operatorname{sech}  \;u\;\tanh  \;u\;du & = & -\operatorname{sech}  \;u+C\\\int {\operatorname{sech}  }^{2}u\;du & = & \tanh  \;u+C &  &  & \int \operatorname{csch}  \;u\;\coth  \;u\;du & = & -\operatorname{csch}  \;u+C\end{matrix}$$

**Example 6.47.** *Differentiating Hyperbolic Functions.* Evaluate the following derivatives:

1. $\frac{d}{dx}(\sinh  ({x}^{2}))$
2. $\frac{d}{dx}{(\cosh  \;x)}^{2}$

**Solution.** Using the formulas in Section 6.9 and the chain rule, we get

1. $\frac{d}{dx}(\sinh  ({x}^{2}))=\cosh  ({x}^{2})\cdot  2x$
2. $\frac{d}{dx}{(\cosh  \;x)}^{2}=2\;\cosh  \;x\;\sinh  \;x$

**Checkpoint 6.47.** Evaluate the following derivatives:

1. $\frac{d}{dx}(\tanh  ({x}^{2}+3x))$
2. $\frac{d}{dx}(\frac{1}{{(\sinh  \;x)}^{2}})$

**Solution.** 1. $\frac{d}{dx}(\tanh  ({x}^{2}+3x))=({\operatorname{sech}  }^{2}({x}^{2}+3x))(2x+3)$
2. $\frac{d}{dx}(\frac{1}{{(\sinh  \;x)}^{2}})=\frac{d}{dx}{(\sinh  \;x)}^{-2}=-2{(\sinh  \;x)}^{-3}\cosh  \;x$

**Hint.** Use the formulas in Section 6.9 and apply the chain rule as necessary.

**Example 6.48.** *Integrals Involving Hyperbolic Functions.* Evaluate the following integrals:

1. $\int x\;\cosh  ({x}^{2})dx$
2. $\int \tanh  \;x\;dx$

**Solution.** We can use *u*-substitution in both cases.

1. Let $u={x}^{2}.$ Then, $du=2x\;dx$ and
  $$\int x\;\cosh  ({x}^{2})dx=\int \frac{1}{2}\cosh  \;u\;du=\frac{1}{2}\sinh  \;u+C=\frac{1}{2}\sinh  ({x}^{2})+C.$$
2. Let $u=\cosh  \;x.$ Then, $du=\sinh  \;x\;dx$ and
  $$\int \tanh  \;x\;dx=\int \frac{\sinh  \;x}{\cosh  \;x}dx=\int \frac{1}{u}du=\ln  |u|+C=\ln  |\cosh  \;x|+C.$$
  Note that $\cosh  \;x>0$ for all $x,$ so we can eliminate the absolute value signs and obtain
  $$\int \tanh  \;x\;dx=\ln  (\cosh  \;x)+C.$$

**Checkpoint 6.48.** Evaluate the following integrals:

1. $\int {\sinh  }^{3}x\;\cosh  \;x\;dx$
2. $\int {\operatorname{sech}  }^{2}(3x)dx$

**Solution.** 1. $\int {\sinh  }^{3}x\;\cosh  \;x\;dx=\frac{{\sinh  }^{4}x}{4}+C$
2. $\int {\operatorname{sech}  }^{2}(3x)dx=\frac{\tanh  (3x)}{3}+C$

**Hint.** Use the formulas above and apply *u*-substitution as necessary.

### Calculus of Inverse Hyperbolic Functions

Looking at the graphs of the hyperbolic functions, we see that with appropriate range restrictions, they all have inverses. Most of the necessary range restrictions can be discerned by close examination of the graphs. The domains and ranges of the inverse hyperbolic functions are summarized in the following table.

|  |  |  |
|---|---|---|
| ${\sinh  }^{-1}x$ | $(-\infty ,\infty )$ | $(-\infty ,\infty )$ |
| ${\cosh  }^{-1}x$ | $[1,\infty )$ | $[0,\infty )$ |
| ${\tanh  }^{-1}x$ | $(-1,1)$ | $(-\infty ,\infty )$ |
| ${\coth  }^{-1}x$ | $(-\infty ,-1)\cup (1,\infty )$ | $(-\infty ,0)\cup (0,\infty )$ |
| ${\operatorname{sech}  }^{-1}x$ | $(0\text{, 1}]$ | $[0,\infty )$ |
| ${\operatorname{csch}  }^{-1}x$ | $(-\infty ,0)\cup (0,\infty )$ | $(-\infty ,0)\cup (0,\infty )$ |

The graphs of the inverse hyperbolic functions are shown in the following figure.

![Graphs of the inverse hyperbolic functions.](images/CNX_Calc_Figure_06_09_002.jpg)

To find the derivatives of the inverse functions, we use implicit differentiation. We have

$$\begin{matrix}y & = & {\sinh  }^{-1}\;x\\\sinh  \;y & = & x\\\frac{d}{dx}\sinh  \;y & = & \frac{d}{dx}x\\\cosh  \;y\frac{dy}{dx} & = & 1.\end{matrix}$$

Recall that ${\cosh  }^{2}y-{\sinh  }^{2}y=1,$ so $\cosh  \;y=\sqrt{1+{\sinh  }^{2}y}.$ Then,

$$\frac{dy}{dx}=\frac{1}{\cosh  \;y}=\frac{1}{\sqrt{1+{\sinh  }^{2}y}}=\frac{1}{\sqrt{1+{x}^{2}}}.$$

We can derive differentiation formulas for the other inverse hyperbolic functions in a similar fashion. These differentiation formulas are summarized in the following table.

| $f(x)$ | $\frac{d}{dx}f(x)$ |
|---|---|
| ${\sinh  }^{-1}x$ | $\frac{1}{\sqrt{1+{x}^{2}}}$ |
| ${\cosh  }^{-1}x$ | $\frac{1}{\sqrt{{x}^{2}-1}}$ |
| ${\tanh  }^{-1}x$ | $\frac{1}{1-{x}^{2}}$ |
| ${\coth  }^{-1}x$ | $\frac{1}{1-{x}^{2}}$ |
| ${\operatorname{sech}  }^{-1}x$ | $\frac{-1}{x\sqrt{1-{x}^{2}}}$ |
| ${\operatorname{csch}  }^{-1}x$ | $\frac{-1}{\|x\|\sqrt{1+{x}^{2}}}$ |

Note that the derivatives of ${\tanh  }^{-1}\;x$ and ${\coth  }^{-1}\;x$ are the same. Thus, when we integrate $1\text{/}(1-{x}^{2}),$ we need to select the proper antiderivative based on the domain of the functions and the values of $x.$ Integration formulas involving the inverse hyperbolic functions are summarized as follows.

$$\begin{matrix}\int \frac{1}{\sqrt{1+{u}^{2}}}du & = & {\sinh  }^{-1}u+C &  &  & \int \frac{1}{u\sqrt{1-{u}^{2}}}du & = & -{\operatorname{sech}  }^{-1}|u|+C\\\int \frac{1}{\sqrt{{u}^{2}-1}}du & = & {\cosh  }^{-1}u+C &  &  & \int \frac{1}{u\sqrt{1+{u}^{2}}}du & = & -{\operatorname{csch}  }^{-1}|u|+C\\\int \frac{1}{1-{u}^{2}}du & = & \begin{cases}{\tanh  }^{-1}u+C\;\text{if}\;|u|<1\\{\coth  }^{-1}u+C\;\text{if}\;|u|>1\end{cases} &  &  &  &  & \end{matrix}$$

**Example 6.49.** *Differentiating Inverse Hyperbolic Functions.* Evaluate the following derivatives:

1. $\frac{d}{dx}({\sinh  }^{-1}(\frac{x}{3}))$
2. $\frac{d}{dx}{({\tanh  }^{-1}x)}^{2}$

**Solution.** Using the formulas in Section 6.9 and the chain rule, we obtain the following results:

1. $\frac{d}{dx}({\sinh  }^{-1}(\frac{x}{3}))=\frac{1}{3\sqrt{1+\frac{{x}^{2}}{9}}}=\frac{1}{\sqrt{9+{x}^{2}}}$
2. $\frac{d}{dx}{({\tanh  }^{-1}x)}^{2}=\frac{2({\tanh  }^{-1}x)}{1-{x}^{2}}$

**Checkpoint 6.49.** Evaluate the following derivatives:

1. $\frac{d}{dx}({\cosh  }^{-1}(3x))$
2. $\frac{d}{dx}{({\coth  }^{-1}x)}^{3}$

**Solution.** 1. $\frac{d}{dx}({\cosh  }^{-1}(3x))=\frac{3}{\sqrt{9{x}^{2}-1}}$
2. $\frac{d}{dx}{({\coth  }^{-1}x)}^{3}=\frac{3{({\coth  }^{-1}x)}^{2}}{1-{x}^{2}}$

**Hint.** Use the formulas in Section 6.9 and apply the chain rule as necessary.

**Example 6.50.** *Integrals Involving Inverse Hyperbolic Functions.* Evaluate the following integrals:

1. $\int \frac{1}{\sqrt{4{x}^{2}-1}}dx$
2. $\int \frac{1}{2x\sqrt{1-9{x}^{2}}}dx$

**Solution.** We can use $u\text{-substitution}$ in both cases.

1. Let $u=2x.$ Then, $du=2dx$ and we have
  $$\int \frac{1}{\sqrt{4{x}^{2}-1}}dx=\int \frac{1}{2\sqrt{{u}^{2}-1}}du=\frac{1}{2}{\cosh  }^{-1}u+C=\frac{1}{2}{\cosh  }^{-1}(2x)+C.$$
2. Let $u=3x.$ Then, $du=3dx$ and we obtain
  $$\int \frac{1}{2x\sqrt{1-9{x}^{2}}}dx=\frac{1}{2}\int \frac{1}{u\sqrt{1-{u}^{2}}}du=-\frac{1}{2}{\operatorname{sech}  }^{-1}|u|+C=-\frac{1}{2}{\operatorname{sech}  }^{-1}|3x|+C.$$

**Checkpoint 6.50.** Evaluate the following integrals:

1. $\int \frac{1}{\sqrt{{x}^{2}-4}}dx,\;\;x>2$
2. $\int \frac{1}{\sqrt{1-{e}^{2x}}}dx$

**Solution.** 1. $\int \frac{1}{\sqrt{{x}^{2}-4}}dx={\cosh  }^{-1}(\frac{x}{2})+C$
2. $\int \frac{1}{\sqrt{1-{e}^{2x}}}dx=-{\operatorname{sech}  }^{-1}({e}^{x})+C$

**Hint.** Use the formulas above and apply $u\text{-substitution}$ as necessary.

### Applications

One physical application of hyperbolic functions involves hanging cables. If a cable of uniform density is suspended between two supports without any load other than its own weight, the cable forms a curve called a *catenary*. High-voltage power lines, chains hanging between two posts, and strands of a spider’s web all form catenaries. The following figure shows chains hanging from a row of posts.

![Chains between these posts take the shape of a catenary. (credit: modification of work by OKFoundryCompany, Flickr)](images/CNX_Calc_Figure_06_09_003.jpg)

Hyperbolic functions can be used to model catenaries. Specifically, functions of the form $y=a\;\cosh  (x\text{/}a)$ are catenaries. Figure 6.83 shows the graph of $y=2\;\cosh  (x\text{/}2).$

![A hyperbolic cosine function forms the shape of a catenary.](images/CNX_Calc_Figure_06_09_004.jpg)

**Example 6.51.** *Using a Catenary to Find the Length of a Cable.* Assume a hanging cable has the shape $10\;\cosh  (x\text{/}10)$ for $-15\le x\le 15,$ where $x$ is measured in feet. Determine the length of the cable (in feet).

**Solution.** Recall from Section $2.4$ that the formula for arc length is

$$\text{Arc Length}={\int }_{a}^{b}\sqrt{1+{[{f}^{\prime }(x)]}^{2}}\;dx.$$

We have $f(x)=10\;\cosh  (x\text{/}10),$ so ${f}^{\prime }(x)=\sinh  (x\text{/}10).$ Then

$$\begin{matrix}\text{Arc Length} & ={\int }_{a}^{b}\sqrt{1+{[{f}^{\prime }(x)]}^{2}}\;dx\\ & ={\int }_{-15}^{15}\sqrt{1+{\sinh  }^{2}(\frac{x}{10})}\;dx.\end{matrix}$$

Now recall that $1+{\sinh  }^{2}x={\cosh  }^{2}x,$ so we have

$$\begin{matrix}\text{Arc Length} & ={\int }_{-15}^{15}\sqrt{1+{\sinh  }^{2}(\frac{x}{10})}\;dx\\ & ={\int }_{-15}^{15}\cosh  (\frac{x}{10})dx\\ & =10\;\sinh  {(\frac{x}{10})|}_{-15}^{15}=10[\sinh  (\frac{3}{2})-\sinh  (-\frac{3}{2})]=20\;\sinh  (\frac{3}{2})\\ & \approx 42.586\;\text{ft}\text{.}\end{matrix}$$

**Checkpoint 6.51.** Assume a hanging cable has the shape $15\;\cosh  (x\text{/}15)$ for $-20\le x\le 20.$ Determine the length of the cable (in feet).

**Solution.** $52.95\;\text{ft}$

**Hint.** Use the procedure from the previous example.

### Key Concepts

- Hyperbolic functions are defined in terms of exponential functions.
- Term-by-term differentiation yields differentiation formulas for the hyperbolic functions. These differentiation formulas give rise, in turn, to integration formulas.
- With appropriate range restrictions, the hyperbolic functions all have inverses.
- Implicit differentiation yields differentiation formulas for the inverse hyperbolic functions, which in turn give rise to integration formulas.
- The most common physical applications of hyperbolic functions are calculations involving catenaries.

### Exercises

**1.** **[T]** Find expressions for $\cosh  \;x+\sinh  \;x$ and $\cosh  \;x-\sinh  \;x.$ Use a calculator to graph these functions and ensure your expression is correct.

**Solution.** ${e}^{x}\;\text{and}\;{e}^{-x}$

**2.** From the definitions of $\cosh  (x)$ and $\sinh  (x),$ find their antiderivatives.

**3.** Show that $\cosh  (x)$ and $\sinh  (x)$ satisfy ${y}^{\prime\prime }=y.$

**Solution.** Answers may vary

**4.** Use the quotient rule to verify that $\tanh  (x)\prime ={\operatorname{sech}  }^{2}(x).$

**5.** Derive ${\cosh  }^{2}(x)+{\sinh  }^{2}(x)=\cosh  (2x)$ from the definition.

**Solution.** Answers may vary

**6.** Take the derivative of the previous expression to find an expression for $\sinh  (2x).$

**7.** Prove $\sinh  (x+y)=\sinh  (x)\cosh  (y)+\cosh  (x)\sinh  (y)$ by changing the expression to exponentials.

**Solution.** Answers may vary

**8.** Take the derivative of the previous expression to find an expression for $\cosh  (x+y).$

For the following exercises, find the derivatives of the given functions and graph along with the function to ensure your answer is correct.

**9.** **[T]** $\cosh  (3x+1)$

**Solution.** $3\;\sinh  (3x+1)$

**10.** **[T]** $\sinh  ({x}^{2})$

**11.** **[T]** $\frac{1}{\cosh  (x)}$

**Solution.** $-\tanh  (x)\operatorname{sech}  (x)$

**12.** **[T]** $\sinh  (\ln  (x))$

**13.** **[T]** ${\cosh  }^{2}(x)+{\sinh  }^{2}(x)$

**Solution.** $4\;\cosh  (x)\sinh  (x)$

**14.** **[T]** ${\cosh  }^{2}(x)-{\sinh  }^{2}(x)$

**15.** **[T]** $\tanh  (\sqrt{{x}^{2}+1})$

**Solution.** $\frac{x\;{\operatorname{sech}  }^{2}(\sqrt{{x}^{2}+1})}{\sqrt{{x}^{2}+1}}$

**16.** **[T]** $\frac{1+\tanh  (x)}{1-\tanh  (x)}$

**17.** **[T]** ${\sinh  }^{6}(x)$

**Solution.** $6\;{\sinh  }^{5}(x)\cosh  (x)$

**18.** **[T]** $\ln  (\operatorname{sech}  (x)+\tanh  (x))$

For the following exercises, find the antiderivatives for the given functions.

**19.** $\cosh  (2x+1)$

**Solution.** $\frac{1}{2}\sinh  (2x+1)+C$

**20.** $\tanh  (3x+2)$

**21.** $x\;\cosh  ({x}^{2})$

**Solution.** $\frac{1}{2}\sinh  ({x}^{2})+C$

**22.** $3{x}^{3}\tanh  ({x}^{4})$

**23.** ${\cosh  }^{2}(x)\sinh  (x)$

**Solution.** $\frac{1}{3}{\cosh  }^{3}(x)+C$

**24.** ${\tanh  }^{2}(x){\operatorname{sech}  }^{2}(x)$

**25.** $\frac{\sinh  (x)}{1+\cosh  (x)}$

**Solution.** $\ln  (1+\cosh  (x))+C$

**26.** $\coth  (x)$

**27.** $\cosh  (x)+\sinh  (x)$

**Solution.** $\cosh  (x)+\sinh  (x)+C$

**28.** ${(\cosh  (x)+\sinh  (x))}^{n}$

For the following exercises, find the derivatives for the functions.

**29.** ${\tanh  }^{-1}(4x)$

**Solution.** $\frac{4}{1-16{x}^{2}}$

**30.** ${\sinh  }^{-1}({x}^{2})$

**31.** ${\sinh  }^{-1}(\cosh  (x))$

**Solution.** $\frac{\sinh  (x)}{\sqrt{{\cosh  }^{2}(x)+1}}$

**32.** ${\cosh  }^{-1}({x}^{3})$

**33.** ${\tanh  }^{-1}(\cos  (x))$

**Solution.** $-\csc  (x)$

**34.** ${e}^{{\sinh  }^{-1}(x)}$

**35.** $\ln  ({\tanh  }^{-1}(x))$

**Solution.** $-\frac{1}{({x}^{2}-1){\tanh  }^{-1}(x)}$

For the following exercises, find the antiderivatives for the functions.

**36.** $\int \frac{dx}{4-{x}^{2}}$

**37.** $\int \frac{dx}{{a}^{2}-{x}^{2}}$

**Solution.** $\frac{1}{a}{\tanh  }^{-1}(\frac{x}{a})+C$

**38.** $\int \frac{dx}{\sqrt{{x}^{2}+1}}$

**39.** $\int \frac{x\;dx}{\sqrt{{x}^{2}+1}}$

**Solution.** $\sqrt{{x}^{2}+1}+C$

**40.** $\int -\frac{dx}{x\sqrt{1-{x}^{2}}}$

**41.** $\int \frac{{e}^{x}}{\sqrt{{e}^{2x}-1}}dx$

**Solution.** ${\cosh  }^{-1}({e}^{x})+C$

**42.** $\int -\frac{2x}{{x}^{4}-1}dx$

For the following exercises, use the fact that a falling body with friction equal to velocity squared obeys the equation $dv\text{/}dt=g-{v}^{2}.$

**43.** Show that $v(t)=\sqrt{g}\;\tanh  ((\sqrt{g})t)$ satisfies this equation.

**Solution.** Answers may vary

**44.** Derive the previous expression for $v(t)$ by integrating $\frac{dv}{g-{v}^{2}}=dt.$

**45.** **[T]** Estimate how far a body has fallen in $12$ seconds by finding the area underneath the curve of $v(t).$

**Solution.** $37.30$

For the following exercises, use this scenario: A cable hanging under its own weight has a slope $S=dy\text{/}dx$ that satisfies $dS\text{/}dx=c\sqrt{1+{S}^{2}}.$ The constant $c$ is the ratio of cable density to tension.

**46.** Show that $S=\sinh  (cx)$ satisfies this equation.

**47.** Integrate $dy\text{/}dx=\sinh  (cx)$ to find the cable height $y(x)$ if $y(0)=1\text{/}c.$

**Solution.** $y=\frac{1}{c}\cosh  (cx)$

**48.** Sketch the cable and determine how far down it sags at $x=0.$

For the following exercises, solve each problem.

**49.** **[T]** A chain hangs from two posts $2$ m apart to form a catenary described by the equation $y=2\;\cosh  (x\text{/}2)-1.$ Find the slope of the catenary at the left fence post.

**Solution.** $-0.521095$

**50.** **[T]** A chain hangs from two posts four meters apart to form a catenary described by the equation $y=4\;\cosh  (x\text{/}4)-3.$ Find the total length of the catenary (arc length).

**51.** **[T]** A high-voltage power line is a catenary described by $y=10\;\cosh  (x\text{/}10).$ Find the ratio of the area under the catenary to its arc length. What do you notice?

**Solution.** $10$

**52.** A telephone line is a catenary described by $y=a\;\cosh  (x\text{/}a).$ Find the ratio of the area under the catenary to its arc length. Does this confirm your answer for the previous question?

**53.** Prove the formula for the derivative of $y={\sinh  }^{-1}(x)$ by differentiating $x=\sinh  (y).$ (*Hint:* Use hyperbolic trigonometric identities.)

**54.** Prove the formula for the derivative of $y={\cosh  }^{-1}(x)$ by differentiating $x=\cosh  (y).$

(*Hint:* Use hyperbolic trigonometric identities.)

**55.** Prove the formula for the derivative of $y={\operatorname{sech}  }^{-1}(x)$ by differentiating $x=\operatorname{sech}  (y).$ (*Hint:* Use hyperbolic trigonometric identities.)

**56.** Prove that ${(\cosh  (x)+\sinh  (x))}^{n}=\cosh  (nx)+\sinh  (nx).$

**57.** Prove the expression for ${\sinh  }^{-1}(x).$ Multiply $x=\sinh  (y)=(1\text{/}2)({e}^{y}-{e}^{-y})$ by $2{e}^{y}$ and solve for $y.$ Does your expression match the textbook?

**58.** Prove the expression for ${\cosh  }^{-1}(x).$ Multiply $x=\cosh  (y)=(1\text{/}2)({e}^{y}+{e}^{-y})$ by $2{e}^{y}$ and solve for $y.$ Does your expression match the textbook?

### Chapter Review Exercises

*True or False?* Justify your answer with a proof or a counterexample.

**1.** The amount of work to pump the water out of a half-full cylinder is half the amount of work to pump the water out of the full cylinder.

**Solution.** False

**2.** If the force is constant, the amount of work to move an object from $x=a$ to $x=b$ is $F(b-a).$

**3.** The disk method can be used in any situation in which the washer method is successful at finding the volume of a solid of revolution.

**Solution.** False

**4.** If the half-life of $\text{seaborgium-}266$ is $360$ ms, then $k=(\ln  (2))\text{/}360.$

For the following exercises, use the requested method to determine the volume of the solid.

**5.** The volume that has a base of the ellipse ${x}^{2}\text{/}4+{y}^{2}\text{/}9=1$ and cross-sections of an equilateral triangle perpendicular to the $y\text{-axis}\text{.}$ Use the method of slicing.

**Solution.** $16\sqrt{3} {units}^{3}$

**6.** The region bounded by the curve $y = {x}^{2} - x$ and the *x*-axis from $x=1\;\text{to}\;x=4,$ rotated around the *y*-axis using the washer method

**7.** $x={y}^{2}$ and $x=3y$ rotated around the *y*-axis using the washer method

**Solution.** $\frac{162pi}{5}$

**8.** $x=2{y}^{2}-{y}^{3},x=0,\;\text{and}\;y=0$ rotated around the *x*-axis using cylindrical shells

For the following exercises, find

1. the area of the region,
2. the volume of the solid when rotated around the *x*-axis, and
3. the volume of the solid when rotated around the *y*-axis. Use whichever method seems most appropriate to you.

**9.** $y={x}^{3},x=0,y=0,\;\text{and}\;x=2$

**Solution.** a. $4,$ b. $\frac{128pi}{7},$ c. $\frac{64pi}{5}$

**10.** $y={x}^{2}-x\;\text{and}\;x=0$

**11.** **[T]** $y=\ln  (x)+2\;\text{and}\;y=x$

**Solution.** a. $1.949,$ b. $21.952,$ c. $17.099$

**12.** $y={x}^{2}$ and $y=\sqrt{x}$

**13.** $y=5+x,$ $y={x}^{2},$ $x=0,$ and $x=1$

**Solution.** a. $\frac{31}{6},$ b. $\frac{452pi}{15},$ c. $\frac{31pi}{6}$

**14.** Below ${x}^{2}+{y}^{2}=1$ and above $y=1-x$

**15.** Find the mass of $rho=\frac{1}{{x}^{2}+1}$ on a disk centered at the origin with radius $4.$

**Solution.** $\mathrm{π}\ln  17$

**16.** Find the center of mass for $rho={\tan  }^{2}x$ on $x\in (-\frac{pi}{4},\frac{pi}{4}).$

**17.** Find the mass and the center of mass of $rho=1$ on the region bounded by $y={x}^{5}$ and $y=\sqrt{x}.$

**Solution.** Mass: $\frac{1}{2},$ center of mass: $(\frac{18}{35},\frac{9}{22})$

For the following exercises, find the requested arc lengths.

**18.** The length of $x$ for $y=\cosh  (x)$ from $x=0\;\text{to}\;x=2.$

**19.** The length of $y$ for $x=3-\sqrt{y}$ from $y=0$ to $y=4$

**Solution.** $\sqrt{17}+\frac{1}{8}\ln  (33+8\sqrt{17})$

For the following exercises, find the surface area and volume when the given curves are revolved around the specified axis.

**20.** The shape created by revolving the region between $y=4+x,$ $y=3-x,$ $x=0,$ and $x=2$ rotated around the *y*-axis.

**21.** The loudspeaker created by revolving $y=1\text{/}x$ from $x=1$ to $x=4$ around the *x*-axis.

**Solution.** Volume: $\frac{3pi}{4},$ surface area: $pi(\sqrt{2}-{\sinh  }^{-1}(1)+{\sinh  }^{-1}(16)-\frac{\sqrt{257}}{16})$

**22.** For this exercise, consider the Karun-3 dam in Iran. Its shape can be approximated as an inverted isosceles triangle spanning across the river, with height 205 m and width (across the top of the dam) 388 m. Assume the current depth of the water is 180 m. The density of water is 1000 kg/m³. Find the total force on the wall of the dam.

**23.** You are a crime scene investigator attempting to determine the time of death of a victim. It is noon and $45^\circ \text{F}$ outside and the temperature of the body is $78^\circ \text{F}.$ You know the cooling constant is $k=0.00824^\circ \text{F/min}\text{.}$ When did the victim die, assuming that a human’s temperature is $98^\circ \text{F}$
?

**Solution.** 11:02 a.m.

For the following exercise, consider the stock market crash in $1929$ in the United States. The table lists the Dow Jones industrial average per year leading up to the crash.

|  |  |
|---|---|
| $1$ | $63.90$ |
| $3$ | $100$ |
| $5$ | $110$ |
| $7$ | $160$ |
| $9$ | $381.17$ |

**24.** **[T]** The best-fit exponential curve to these data is given by $y=40.71+{1.224}^{x}.$ Why do you think the gains of the market were unsustainable? Use first and second derivatives to help justify your answer. What would this model predict the Dow Jones industrial average to be in $2014$
?

For the following exercises, consider the catenoid, the only solid of revolution that has a minimal surface, or zero mean curvature. A catenoid in nature can be found when stretching soap between two rings.

**25.** Find the volume of the catenoid $y=\cosh  (x)$ from $x=-1\;\text{to}\;x=1$ that is created by rotating this curve around the $x\text{-axis},$ as shown here.

![This figure is an image of a catenoid. It has been formed by rotating a catenary curve about a vertical axis.](images/CNX_Calc_Figure_06_09_202.jpg)

**Solution.** $pi(1+\sinh  (1)\cosh  (1))$

**26.** Find surface area of the catenoid $y=\cosh  (x)$ from $x=-1$ to $x=1$ that is created by rotating this curve around the $x\;\text{-axis.}$

### Key Terms

- **catenary** — a curve in the shape of the function $y=a\;\cosh  (x\text{/}a)$ is a catenary; a cable of uniform density suspended between two supports assumes the shape of a catenary

