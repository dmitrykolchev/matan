# Chapter 5. Multiple Integration

## 5.0. Introduction


![The City of Arts and Sciences in Valencia, Spain, has a unique structure along an axis of just two kilometers that was formerly the bed of the River Turia. The l’Hemisfèric has an IMAX cinema with three systems of modern digital projections onto a concave screen of 900 square meters. An oval roof over 100 meters long has been made to look like a huge human eye that comes alive and opens up to the world as the “Eye of Wisdom.” (credit: modification of work by Javier Yaya Tur, Wikimedia Commons)](images/CNX_Calc_Figure_15_00_001.jpg)

In this chapter we extend the concept of a definite integral of a single variable to double and triple integrals of functions of two and three variables, respectively. We examine applications involving integration to compute volumes, masses, and centroids of more general regions. We will also see how the use of other coordinate systems (such as polar, cylindrical, and spherical coordinates) makes it simpler to compute multiple integrals over some types of regions and functions. As an example, we will use polar coordinates to find the volume of structures such as l’Hemisfèric. (See [Section 5.5](chapter_05.md#55-triple-integrals-in-cylindrical-and-spherical-coordinates).)

In the preceding chapter, we discussed differential calculus with multiple independent variables. Now we examine integral calculus in multiple dimensions. Just as a partial derivative allows us to differentiate a function with respect to one variable while holding the other variables constant, we will see that an iterated integral allows us to integrate a function with respect to one variable while holding the other variables constant.


## 5.1. Double Integrals over Rectangular Regions


**Learning Objectives.**

- Recognize when a function of two variables is integrable over a rectangular region.
- Recognize and use some of the properties of double integrals.
- Evaluate a double integral over a rectangular region by writing it as an iterated integral.
- Use a double integral to calculate the area of a region, volume under a surface, or average value of a function over a plane region.

In this section we investigate double integrals and show how we can use them to find the volume of a solid over a rectangular region in the $xy$-plane. Many of the properties of double integrals are similar to those we have already discussed for single integrals.

### Volumes and Double Integrals

We begin by considering the space above a rectangular region *R*. Consider a continuous function $f(x,y)\ge 0$ of two variables defined on the closed rectangle *R*:

$$R=[a,b]\;\times \;[c,d]=\{(x,y)\in {ℝ}^{2}|a\le x\le b,c\le y\le d\}$$

Here $[a,b]\;\times \;[c,d]$ denotes the Cartesian product of the two closed intervals $[a,b]$ and $[c,d].$ It consists of rectangular pairs $(x,y)$ such that $a\le x\le b$ and $c\le y\le d.$ The graph of $f$ represents a surface above the $xy$-plane with equation $z=f(x,y)$ where $z$ is the height of the surface at the point $(x,y).$ Let $S$ be the solid that lies above $R$ and under the graph of $f$ (Figure 5.1). The base of the solid is the rectangle $R$ in the $xy$-plane. We want to find the volume $V$ of the solid $S.$

![The graph of $f(x,y)$ over the rectangle $R$ in the $xy$-plane is a curved surface.](images/CNX_Calc_Figure_15_01_001.jpg)

We divide the region $R$ into small rectangles ${R}_{ij},$ each with area $\Delta A$ and with sides $\Delta x$ and $\Delta y$ (Figure 5.2). We do this by dividing the interval $[a,b]$ into $m$ subintervals and dividing the interval $[c,d]$ into $n$ subintervals. Hence $\Delta x=\frac{b-a}{m},$ $\Delta y=\frac{d-c}{n},$ and $\Delta A=\Delta x\Delta y.$

![Rectangle $R$ is divided into small rectangles ${R}_{ij},$ each with area $\Delta A.$](images/CNX_Calc_Figure_15_01_002.jpg)

The volume of a thin rectangular box above ${R}_{ij}$ is $f({x}_{ij}^{*},{y}_{ij}^{*})\Delta A,$ where $({x}_{ij}^{*},{y}_{ij}^{*})$ is an arbitrary sample point in each ${R}_{ij}$ as shown in the following figure.

![A thin rectangular box above ${R}_{ij}$ with height $f({x}_{ij}^{*},{y}_{ij}^{*}).$](images/CNX_Calc_Figure_15_01_003.jpg)

Using the same idea for all the subrectangles, we obtain an approximate volume of the solid $S$ as $V\approx \sum_{i=1}^{m}\sum_{j=1}^{n}f({x}_{ij}^{*},{y}_{ij}^{*})\Delta A.$ This sum is known as a *double Riemann sum* and can be used to approximate the value of the volume of the solid. Here the double sum means that for each subrectangle we evaluate the function at the chosen point, multiply by the area of each rectangle, and then add all the results.

As we have seen in the single-variable case, we obtain a better approximation to the actual volume if *m* and *n* become larger.

$$V=\lim_{m,n\to \infty }\sum_{i=1}^{m}\sum_{j=1}^{n}f({x}_{ij}^{*},{y}_{ij}^{*})\Delta A\;\text{or}\;V=\lim_{\Delta x,\Delta y\to 0}\sum_{i=1}^{m}\sum_{j=1}^{n}f({x}_{ij}^{*},{y}_{ij}^{*})\Delta A.$$

Note that the sum approaches a limit in either case and the limit is the volume of the solid with the base *R*. Now we are ready to define the double integral.

> **Definition.** The *double integral* of the function $f(x,y)$ over the rectangular region $R$ in the $xy$-plane is defined as
> $$\iint_{R}f(x,y)dA=\lim_{m,n\to \infty }\sum_{i=1}^{m}\sum_{j=1}^{n}f({x}_{ij}^{*},{y}_{ij}^{*})\Delta A.$$

If $f(x,y)\ge 0,$ then the volume *V* of the solid *S*, which lies above $R$ in the $xy$-plane and under the graph of *f*, is the double integral of the function $f(x,y)$ over the rectangle $R.$ If the function is ever negative, then the double integral can be considered a “signed” volume in a manner similar to the way we defined net signed area in The Definite Integral.

**Example 5.1.** *Setting up a Double Integral and Approximating It by Double Sums.* Consider the function $z=f(x,y)=3{x}^{2}-y$ over the rectangular region $R=[0,2]\;\times \;[0,2]$ (Figure 5.4).

1. Set up a double integral for finding the value of the signed volume of the solid *S* that lies above $R$ and “under” the graph of $f.$
2. Divide *R* into four squares with $m=n=2,$ and choose the sample point as the upper right corner point of each square $(1,1),(2,1),(1,2),$ and $(2,2)$ (Figure 5.5) to approximate the signed volume of the solid *S* that lies above $R$ and “under” the graph of $f.$
3. Divide *R* into four squares with $m=n=2,$ and choose the sample point as the midpoint of each square: $(1\text{/}2,1\text{/}2),(3\text{/}2,1\text{/}2),(1\text{/}2,3\text{/}2),\text{and}\;(3\text{/}2,3\text{/}2)$ to approximate the signed volume.
  images/CNX_Calc_Figure_15_01_004.jpg

**Solution.** 1. As we can see, the function $z=f(x,y)=3{x}^{2}-{y}^{}$ is both above and below the plane. To find the signed volume of *S*, we need to divide the region *R* into small rectangles ${R}_{ij},$ each with area $\Delta A$ and with sides $\Delta x$ and $\Delta y,$ and choose $({x}_{ij}^{*},{y}_{ij}^{*})$ as sample points in each ${R}_{ij}.$ Hence, a double integral is set up as
  $$V=\iint_{R}(3{x}^{2}-y)dA=\lim_{m,n\to \infty }\sum_{i=1}^{m}\sum_{j=1}^{n}[3{({x}_{ij}^{*})}^{2}-{y}_{ij}^{*}]\Delta A.$$
2. Approximating the signed volume using a Riemann sum with $m=n=2$ we have $\Delta A=\Delta x\Delta y=1\;\times \;1=1.$ Also, the sample points are (1, 1), (2, 1), (1, 2), and (2, 2) as shown in the following figure.
  images/CNX_Calc_Figure_15_01_005.jpg
  Hence,
  $$\begin{matrix}V & =\sum_{i=1}^{2}\sum_{j=1}^{2}f({x}_{ij}^{*},{y}_{ij}^{*})\Delta A\\ & =\sum_{i=1}^{2}(f({x}_{i1}^{*},{y}_{i1}^{*})+f({x}_{i2}^{*},{y}_{i2}^{*}))\Delta A\\ & =f({x}_{11}^{*},{y}_{11}^{*})\Delta A+f({x}_{21}^{*},{y}_{21}^{*})\Delta A+f({x}_{12}^{*},{y}_{12}^{*})\Delta A+f({x}_{22}^{*},{y}_{22}^{*})\Delta A\\ & =f(1,1)(1)+f(2,1)(1)+f(1,2)(1)+f(2,2)(1)\\ & =\left( 3-1 \right)(1)+(12-1)(1)+(3-2)(1)+(12-2)(1)\\ & =2 + 11 + 1 + 10 = 24\end{matrix}$$
3. Approximating the signed volume using a Riemann sum with $m=n=2,$ we have $\Delta A=\Delta x\Delta y=1\;\times \;1=1.$ In this case the sample points are (1/2, 1/2), (3/2, 1/2), (1/2, 3/2), and (3/2, 3/2). 
Hence
  $$\begin{matrix}V & =\sum_{i=1}^{2}\sum_{j=1}^{2}f({x}_{ij}^{*},{y}_{ij}^{*})\Delta A\\ & =f({x}_{11}^{*},{y}_{11}^{*})\Delta A+f({x}_{21}^{*},{y}_{21}^{*})\Delta A+f({x}_{12}^{*},{y}_{12}^{*})\Delta A+f({x}_{22}^{*},{y}_{22}^{*})\Delta A\\ & =f(\frac{1}{2},\frac{1}{2})(1)+f(\frac{3}{2},\frac{1}{2})(1)+f(\frac{1}{2},\frac{3}{2})(1)+f(\frac{3}{2},\frac{3}{2})(1)\\ & =(\frac{3}{4}-\frac{1}{2})(1)+(\frac{27}{4}-\frac{1}{2})(1)+(\frac{3}{4}-\frac{3}{2})(1)+(\frac{27}{4}-\frac{3}{2})(1)\\ & =\frac{1}{4}+\frac{25}{4}+(-\frac{3}{4})+\frac{21}{4}=\frac{44}{4}=11\end{matrix}$$

**Analysis.** Notice that the approximate answers differ due to the choices of the sample points. In either case, we are introducing some error because we are using only a few sample points. Thus, we need to investigate how we can achieve an accurate answer.

**Checkpoint 5.1.** Use the same function $z=f(x,y)=3{x}^{2}-{y}^{}$ over the rectangular region $R=[0,2]\;\times \;[0,2].$

Divide *R* into the same four squares with $m=n=2,$ and choose the sample points as the upper left corner point of each square $(0,1),(1,1),(0,2),$ and $(1,2)$ (Figure 5.5) to approximate the signed volume of the solid *S* that lies above $R$ and “under” the graph of $f.$

**Solution.** $V=\sum_{i=1}^{2}\sum_{j=1}^{2}f({x}_{ij}^{*},{y}_{ij}^{*})\Delta A=0$

**Hint.** Follow the steps of the previous example.

Note that we developed the concept of double integral using a rectangular region *R*. This concept can be extended to any general region. However, when a region is not rectangular, the subrectangles may not all fit perfectly into *R*, particularly if the base area is curved. We examine this situation in more detail in the next section, where we study regions that are not always rectangular and subrectangles may not fit perfectly in the region *R*. Also, the heights may not be exact if the surface $z=f(x,y)$ is curved. However, the errors on the sides and the height where the pieces may not fit perfectly within the solid *S* approach 0 as *m* and *n* approach infinity. Also, the double integral of the function $z=f(x,y)$ exists provided that the function $f$ is not too discontinuous. If the function is bounded and continuous over *R* except on a finite number of smooth curves, then the double integral exists and we say that $f$ is integrable over *R*.

Since $\Delta A=\Delta x\Delta y=\Delta y\Delta x,$ we can express $dA$ as $dx\;dy$ or $dy\;dx.$ This means that, when we are using rectangular coordinates, the double integral over a region $R$ denoted by $\iint_{R}f(x,y)dA$ can be written as $\iint_{R}f(x,y)dx\;dy$ or $\iint_{R}f(x,y)dy\;dx.$

Now let’s list some of the properties that can be helpful to compute double integrals.

### Properties of Double Integrals

The properties of double integrals are very helpful when computing them or otherwise working with them. We list here six properties of double integrals. Properties 1 and 2 are referred to as the linearity of the integral, property 3 is the additivity of the integral, property 4 is the monotonicity of the integral, and property 5 is used to find the bounds of the integral. Property 6 is used if $f(x,y)$ is a product of two functions $g(x)$ and $h(y).$

> **Properties of Double Integrals.** Assume that the functions $f(x,y)$ and $g(x,y)$ are integrable over the rectangular region *R*; *S* and *T* are subregions of *R*; and assume that *m* and *M* are real numbers.
> 1. The sum $f(x,y)+g(x,y)$ is integrable and
>   $$\iint_{R}[f(x,y)+g(x,y)]dA=\iint_{R}f(x,y)dA+\iint_{R}g(x,y)dA.$$
> 2. If *c* is a constant, then $cf(x,y)$ is integrable and
>   $$\iint_{R}cf(x,y)dA=c\iint_{R}f(x,y)dA.$$
> 3. If $R=S\cup T$ and $S\cap T=\emptyset$ except an overlap on the boundaries, then
>   $$\iint_{R}f(x,y)dA=\iint_{S}f(x,y)dA+\iint_{T}f(x,y)dA.$$
> 4. If $f(x,y)\ge g(x,y)$ for $(x,y)$ in $R,$ then
>   $$\iint_{R}f(x,y)dA\ge \iint_{R}g(x,y)dA.$$
> 5. If $m\le f(x,y)\le M,$ then
>   $$m\;\times \;A(R)\le \iint_{R}f(x,y)dA\le M\;\times \;A(R).$$
> 6. In the case where $f(x,y)$ can be factored as a product of a function $g(x)$ of $x$ only and a function $h(y)$ of $y$ only, then over the region $R=\{(x,y)|a\le x\le b,c\le y\le d\},$ the double integral can be written as
>   $$\iint_{R}f(x,y)dA=({\int }_{a}^{b}g(x)dx)({\int }_{c}^{d}h(y)dy).$$

These properties are used in the evaluation of double integrals, as we will see later. We will become skilled in using these properties once we become familiar with the computational tools of double integrals. So let’s get to that now.

### Iterated Integrals

So far, we have seen how to set up a double integral and how to obtain an approximate value for it. We can also imagine that evaluating double integrals by using the definition can be a very lengthy process if we choose larger values for $m$ and $n.$ Therefore, we need a practical and convenient technique for computing double integrals. In other words, we need to learn how to compute double integrals without employing the definition that uses limits and double sums.

The basic idea is that the evaluation becomes easier if we can break a double integral into single integrals by integrating first with respect to one variable and then with respect to the other. The key tool we need is called an iterated integral.

> **Definition.** Assume $a,b,c,$ and $d$ are real numbers. We define an *iterated integral* for a function $f(x,y)$ over the rectangular region $R$ $=[a,b]\;\times \;[c,d]$ as
> 1. $$\int_{a}^{b}\;\int_{c}^{d}f(x,y)dy\;dx=\int_{a}^{b}[\int_{c}^{d}f(x,y)dy]dx$$
> 2. $$\int_{c}^{d}\;\int_{a}^{b}f(x,y)dx\;dy=\int_{c}^{d}[\int_{a}^{b}f(x,y)dx]dy.$$

The notation $\int_{a}^{b}[\int_{c}^{d}f(x,y)dy]dx$ means that we integrate $f(x,y)$ with respect to *y* while holding *x* constant. Similarly, the notation $\int_{c}^{d}[\int_{a}^{b}f(x,y)dx]dy$ means that we integrate $f(x,y)$ with respect to *x* while holding *y* constant. The fact that double integrals can be split into iterated integrals is expressed in Fubini’s theorem. Think of this theorem as an essential tool for evaluating double integrals.

> **Fubini’s Theorem.** Suppose that $f(x,y)$ is a function of two variables that is continuous over a rectangular region $R=\{(x,y)\in {ℝ}^{2}|a\le x\le b,\text{c}\le \text{y}\le \text{d}\}.$ Then we see from Figure 5.6 that the double integral of $f$ over the region equals an iterated integral,
> $$\iint_{R}f(x,y)dA=\iint_{R}f(x,y)dx\;dy=\int_{a}^{b}\;\int_{c}^{d}f(x,y)dy\;dx=\int_{c}^{d}\;\int_{a}^{b}f(x,y)dx\;dy.$$
> More generally, *Fubini’s theorem* is true if $f$ is bounded on $R$ and $f$ is discontinuous only on a finite number of continuous curves. In other words, $f$ has to be integrable over $R.$

![(a) Integrating first with respect to $y$ and then with respect to $x$ to find the area $A(x)$ and then the volume *V*; (b) integrating first with respect to $x$ and then with respect to $y$ to find the area $A(y)$ and then the volume *V*.](images/CNX_Calc_Figure_15_01_006.jpg)

**Example 5.2.** *Using Fubini’s Theorem.* Use Fubini’s theorem to compute the double integral $\iint_{R}f(x,y)dA$ where $f(x,y)=x$ and $R=[0,2]\;\times \;[0,1].$

**Solution.** Fubini’s theorem offers an easier way to evaluate the double integral by the use of an iterated integral. Note how the boundary values of the region *R* become the upper and lower limits of integration.

$$\begin{matrix}\iint_{R}f(x,y)dA & =\iint_{R}f(x,y)dx\;dy\\ & ={\int }_{y=0}^{y=1}{\int }_{x=0}^{x=2}x\;dx\;dy\\ & ={\int }_{y=0}^{y=1}[{\frac{{x}^{2}}{2}|}_{x=0}^{x=2}]dy\\ & ={\int }_{y=0}^{y=1}2dy={2y|}_{y=0}^{y=1}=2.\end{matrix}$$

The double integration in this example is simple enough to use Fubini’s theorem directly, allowing us to convert a double integral into an iterated integral. Consequently, we are now ready to convert all double integrals to iterated integrals and demonstrate how the properties listed earlier can help us evaluate double integrals when the function $f(x,y)$ is more complex. Note that the order of integration can be changed (see Example 5.7).

**Example 5.3.** *Illustrating Properties i and ii.* Evaluate the double integral $\iint_{R}(xy-3x{y}^{2})dA$ where $R=\{(x,y)|0\le x\le 2,1\le y\le 2\}.$

**Solution.** This function has two pieces: one piece is $xy$ and the other is $3x{y}^{2}.$ Also, the second piece has a constant $3.$ Notice how we use properties i and ii to help evaluate the double integral.

$$\begin{matrix}\\\\\\\\\;\iint_{R}(xy-3x{y}^{2})dA &  &  & \\=\iint_{R}xy\;dA+\iint_{R}(-3x{y}^{2})dA &  &  & \text{Property i: Integral of a sum is the sum of the integrals.}\\={\int }_{y=1}^{y=2}{\int }_{x=0}^{x=2}xy\;dx\;dy-{\int }_{y=1}^{y=2}{\int }_{x=0}^{x=2}3x{y}^{2}dx\;dy &  &  & \text{Convert double integrals to iterated integrals.}\\={\int }_{y=1}^{y=2}{(\frac{{x}^{2}}{2}y)|}_{x=0}^{x=2}dy-3{\int }_{y=1}^{y=2}{(\frac{{x}^{2}}{2}{y}^{2})|}_{x=0}^{x=2}dy &  &  & \text{Integrate with respect to}\;x,\text{holding}\;y\;\text{constant.}\\={\int }_{y=1}^{y=2}2y\;dy-{\int }_{y=1}^{y=2}6{y}^{2}dy &  &  & \text{Property ii: Placing the constant before the integral.}\\=2{\int }_{1}^{2}y\;dy-6{\int }_{1}^{2}{y}^{2}dy &  &  & \text{Integrate with respect to}\;y.\\={2\frac{{y}^{2}}{2}|}_{1}^{2}-{6\frac{{y}^{3}}{3}|}_{1}^{2} &  &  & \\={{y}^{2}|}_{1}^{2}-{2{y}^{3}|}_{1}^{2} &  &  & \\=(4-1)-2(8-1) &  &  & \\=3-2(7)=3-14=-11.\end{matrix}$$

**Example 5.4.** *Illustrating Property v..* Over the region $R=\{(x,y)|1\le x\le 3,1\le y\le 2\},$ we have $2\le {x}^{2}+{y}^{2}\le 13.$ Find a lower and an upper bound for the integral $\iint_{R}({x}^{2}+{y}^{2})dA.$

**Solution.** For a lower bound, integrate the constant function 2 over the region $R.$ For an upper bound, integrate the constant function 13 over the region $R.$

$$\begin{matrix}{\int }_{1}^{2}{\int }_{1}^{3}2dx\;dy & = & {\int }_{1}^{2}[{2x|}_{1}^{3}]dy={\int }_{1}^{2}2(2)dy={4y|}_{1}^{2}=4(2-1)=4\\{\int }_{1}^{2}{\int }_{1}^{3}13dx\;dy & = & {\int }_{1}^{2}[{13x|}_{1}^{3}]dy={\int }_{1}^{2}13(2)dy={26y|}_{1}^{2}=26(2-1)=26.\end{matrix}$$

Hence, we obtain $4\le \iint_{R}({x}^{2}+{y}^{2})dA\le 26.$

**Example 5.5.** *Illustrating Property vi.* Evaluate the integral $\iint_{R}{e}^{y}\cos  \;x\;dA$ over the region $R=\{(x,y)|0\le x\le \frac{pi}{2},0\le y\le 1\}.$

**Solution.** This is a great example for property vi because the function $f(x,y)$ is clearly the product of two single-variable functions ${e}^{y}$ and $\cos  \;x.$ Thus we can split the integral into two parts and then integrate each one as a single-variable integration problem.

$$\begin{matrix}\iint_{R}{e}^{y}\cos  \;x\;dA & ={\int }_{0}^{1}{\int }_{0}^{pi\text{/}2}{e}^{y}\cos  \;x\;dx\;dy\\ & =({\int }_{0}^{1}{e}^{y}dy)({\int }_{0}^{pi\text{/}2}\cos  \;x\;dx)\\ & =({{e}^{y}|}_{0}^{1})({\sin  \;x|}_{0}^{pi\text{/}2})\\ & =e-1.\end{matrix}$$

**Checkpoint 5.2.** 1. Use the properties of the double integral and Fubini’s theorem to evaluate the integral
  $${\int }_{0}^{1}{\int }_{-1}^{3}(3-x+4y)dy\;dx.$$
2. Show that $0\le \iint_{R}\sin  \;pix\;\cos  \;piy\;dA\le \frac{1}{32}$ where $R=\left[ 0,\frac{1}{4} \right]\times \left[ \frac{1}{4},\frac{1}{2} \right].$

**Solution.** a. 26 b. Answers may vary.

**Hint.** Use properties i. and ii. and evaluate the iterated integral, and then use property v.

As we mentioned before, when we are using rectangular coordinates, the double integral over a region $R$ denoted by $\iint_{R}f(x,y)dA$ can be written as $\iint_{R}f(x,y)dx\;dy$ or $\iint_{R}f(x,y)dy\;dx.$ The next example shows that the results are the same regardless of which order of integration we choose.

**Example 5.6.** *Evaluating an Iterated Integral in Two Ways.* Let’s return to the function $f(x,y)=3{x}^{2}-y$ from Example 5.1, this time over the rectangular region $R=[0,2]\;\times \;[0,3].$ Use Fubini’s theorem to evaluate $\iint_{R}f(x,y)dA$ in two different ways:

1. First integrate with respect to *y* and then with respect to *x*;
2. First integrate with respect to *x* and then with respect to *y*.

**Solution.** Figure 5.6 shows how the calculation works in two different ways.

1. First integrate with respect to *y* and then integrate with respect to *x*:
  $$\begin{matrix}\iint_{R}f(x,y)dA & ={\int }_{x=0}^{x=2}{\int }_{y=0}^{y=3}(3{x}^{2}-y)dy\;dx\\ & ={\int }_{x=0}^{x=2}(\int_{y=0}^{y=3}(3{x}^{2}-y)dy)dx={\int }_{x=0}^{x=2}[{3{x}^{2}y-\frac{{y}^{2}}{2}|}_{y=0}^{y=3}]dx\\ & ={\int }_{x=0}^{x=2}(9{x}^{2}-\frac{9}{2})dx={3{x}^{3}-\frac{9}{2}x|}_{x=0}^{x=2}=15.\end{matrix}$$
2. First integrate with respect to *x* and then integrate with respect to *y*:
  $$\begin{matrix}\iint_{R}f(x,y)dA & ={\int }_{y=0}^{y=3}{\int }_{x=0}^{x=2}(3{x}^{2}-y)dx\;dy\\ & ={\int }_{y=0}^{y=3}({\int }_{x=0}^{x=2}(3{x}^{2}-y)dx)dy={\int }_{y=0}^{y=3}[{{x}^{3}-xy|}_{x=0}^{x=2}]dy\\ & ={\int }_{y=0}^{y=3}(8-2y)dy={8y-{y}^{2}|}_{y=0}^{y=3}=15.\end{matrix}$$

**Analysis.** With either order of integration, the double integral gives us an answer of 15. We might wish to interpret this answer as a volume in cubic units of the solid $S$ below the function $f(x,y)=3{x}^{2}-y$ over the region $R=[0,2]\;\times \;[0,3].$ However, remember that the interpretation of a double integral as a (non-signed) volume works only when the integrand $f$ is a nonnegative function over the base region $R.$

**Checkpoint 5.3.** Evaluate ${\int }_{y=-3}^{y=2}{\int }_{x=3}^{x=5}(2-3{x}^{2}+{y}^{2})dx\;dy.$

**Solution.** $-\frac{1340}{3}$

**Hint.** Use Fubini’s theorem.

In the next example we see that it can actually be beneficial to switch the order of integration to make the computation easier. We will come back to this idea several times in this chapter.

**Example 5.7.** *Switching the Order of Integration.* Consider the double integral $\iint_{R}x\;\sin  (xy)dA$ over the region $R=\{(x,y)|0\le x\le pi,1\le y\le 2\}$ (Figure 5.7).

1. Express the double integral in two different ways.
2. Analyze whether evaluating the double integral in one way is easier than the other and why.
3. Evaluate the integral.
  images/CNX_Calc_Figure_15_01_007.jpg

**Solution.** 1. We can express $\iint_{R}x\;\sin  (xy)dA$ in the following two ways: first by integrating with respect to $y$ and then with respect to $x;$ second by integrating with respect to $x$ and then with respect to $y.$
  $$\begin{matrix}\\\\\\\\\;\iint_{R}x\;\sin  (xy)dA &  &  & \\=\int_{x=0}^{x=pi}\;\int_{y=1}^{y=2}x\;\sin  (xy)dy\;dx &  &  & \text{Integrate first with respect to}\;y.\\=\int_{y=1}^{y=2}\;\int_{x=0}^{x=pi}x\;\sin  (xy)dx\;dy &  &  & \text{Integrate first with respect to}\;x.\end{matrix}$$
2. If we want to integrate with respect to *y* first and then integrate with respect to $x,$ we see that we can use the substitution $u=xy,$ which gives $du=x\;dy.$ Hence the inner integral is simply $\int \sin  \;u\;du$ and we can change the limits to be functions of *x*,
  $$\iint_{R}x\;\sin  (xy)dA=\int_{x=0}^{x=pi}\;\int_{y=1}^{y=2}x\;\sin  (xy)dy\;dx=\int_{x=0}^{x=pi}[\int_{u=x}^{u=2x}\sin  (u)du]dx.$$
  However, integrating with respect to $x$ first and then integrating with respect to $y$ requires integration by parts for the inner integral, with $u=x$ and $dv=\sin  (xy)dx.$ 
  Then $du=dx$ and $v=-\frac{\cos  (xy)}{y},$ so
  $$\iint_{R}x\;\sin  (xy)dA=\int_{y=1}^{y=2}\;\int_{x=0}^{x=pi}x\;\sin  (xy)dx\;dy=\int_{y=1}^{y=2}[-{\frac{x\;\cos  (xy)}{y}|}_{x=0}^{x=pi}+\frac{1}{y}\int_{x=0}^{x=pi}\cos  (xy)dx]dy.$$
  Since the evaluation is getting complicated, we will only do the computation that is easier to do, which is clearly the first method.
3. Evaluate the double integral using the easier way.
  $$\begin{matrix}\iint_{R}x\;\sin  (xy)dA & =\int_{x=0}^{x=pi}\;\int_{y=1}^{y=2}x\;\sin  (xy)dy\;dx\\ & =\int_{x=0}^{x=pi}[\int_{u=x}^{u=2x}\sin  (u)du]dx=\int_{x=0}^{x=pi}[{-\cos  \;u|}_{u=x}^{u=2x}]dx=\int_{x=0}^{x=pi}(-\cos  \;2x+\cos  \;x)dx\\ & ={-\frac{1}{2}\sin  \;2x+\sin  \;x|}_{x=0}^{x=pi}=0.\end{matrix}$$

**Checkpoint 5.4.** Evaluate the integral $\iint_{R}x{e}^{xy}dA$ where $R=[0,1]\;\times \;[0,\ln  \;5].$

**Solution.** $\frac{4-\ln  \;5}{\ln  \;5}$

**Hint.** Integrate with respect to $y$ first.

### Applications of Double Integrals

Double integrals are very useful for finding the area of a region bounded by curves of functions. We describe this situation in more detail in the next section. However, if the region is a rectangular shape, we can find its area by integrating the constant function $f(x,y)=1$ over the region $R.$

> **Definition.** The area of the region $R$ is given by $A(R)=\iint_{R}1dA.$

This definition makes sense because using $f(x,y)=1$ and evaluating the integral make it a product of length and width. Let’s check this formula with an example and see how this works.

**Example 5.8.** *Finding Area Using a Double Integral.* Find the area of the region $R=\{(x,y)|0\le x\le 3,0\le y\le 2\}$ by using a double integral, that is, by integrating 1 over the region $R.$

**Solution.** The region is rectangular with length 3 and width 2, so we know that the area is 6. We get the same answer when we use a double integral:

$$A(R)=\int_{0}^{2}\;\int_{0}^{3}1dx\;dy=\int_{0}^{2}[{x|}_{0}^{3}]dy=\int_{0}^{2}3dy=3\int_{0}^{2}dy=3{y|}_{0}^{2}=3(2)=6.$$

We have already seen how double integrals can be used to find the volume of a solid bounded above by a function $f(x,y)$ over a region $R$ provided $f(x,y)\ge 0$ for all $(x,y)$ in $R.$ Here is another example to illustrate this concept.

**Example 5.9.** *Volume of an Elliptic Paraboloid.* Find the volume $V$ of the solid $S$ that is bounded by the elliptic paraboloid $2{x}^{2}+{y}^{2}+z=27,$ the planes $x=3$ and $y=3,$ and the three coordinate planes.

**Solution.** First notice the graph of the surface $z=27-2{x}^{2}-{y}^{2}$ in Figure 5.8(a) and above the square region ${R}_{1}=[-3,3]\;\times \;[-3,3].$ However, we need the volume of the solid bounded by the elliptic paraboloid $2{x}^{2}+{y}^{2}+z=27,$ the planes $x=3$ and $y=3,$ and the three coordinate planes.

![(a) The surface $z=27-2{x}^{2}-{y}^{2}$ above the square region ${R}_{1}=(-3,3)\;\times \;(-3,3).$ (b) The solid *S* lies under the surface $z=27-2{x}^{2}-{y}^{2}$ above the square region ${R}_{2}=(0,3)\;\times \;(0,3).$](images/CNX_Calc_Figure_15_01_008.jpg)

Now let’s look at the graph of the surface in Figure 5.8(b). We determine the volume *V* by evaluating the double integral over ${R}_{2}\text{:}$

$$\begin{matrix}V & =\iint_{R}z\;dA=\iint_{R}(27-2{x}^{2}-{y}^{2})dA &  &  & \\ & =\int_{y=0}^{y=3}\;\int_{x=0}^{x=3}(27-2{x}^{2}-{y}^{2})dx\;dy &  &  & \text{Convert to iterated integral.}\\ & =\int_{y=0}^{y=3}{[27x-\frac{2}{3}{x}^{3}-{y}^{2}x]|}_{x=0}^{x=3}dy &  &  & \text{Integrate with respect to}\;x.\\ & =\int_{y=0}^{y=3}(63-3{y}^{2})dy=63y-{{y}^{3}|}_{y=0}^{y=3}=162. &  &  & \end{matrix}$$

**Checkpoint 5.5.** Find the volume of the solid bounded above by the graph of $f(x,y)=xy\;\sin  ({x}^{2}y)$ and below by the $xy$-plane on the rectangular region $R=[0,1]\;\times \;[0,pi].$

**Solution.** $\frac{pi}{2}$

**Hint.** Graph the function, set up the integral, and use an iterated integral.

Recall that we defined the average value of a function of one variable on an interval $[a,b]$ as

$${f}_{\text{ave}}=\frac{1}{b-a}\int_{a}^{b}f(x)dx.$$

Similarly, we can define the average value of a function of two variables over a region *R*. The main difference is that we divide by an area instead of the width of an interval.

> **Definition.** The average value of a function of two variables over a region $R$ is
> $${f}_{\text{ave}}=\frac{1}{\text{Area}\;R}\iint_{R}f(x,y)dA.$$

In the next example we find the average value of a function over a rectangular region. This is a good example of obtaining useful information for an integration by making individual measurements over a grid, instead of trying to find an algebraic expression for a function.

**Example 5.10.** *Calculating Average Storm Rainfall.* The weather map in Figure 5.9 shows an unusually moist storm system associated with the remnants of Hurricane Karl, which dumped 4–8 inches (100–200 mm) of rain in some parts of the Midwest on September 22–23, 2010. The area of rainfall measured 300 miles east to west and 250 miles north to south. Estimate the average rainfall over the entire area in those two days.

![Effects of Hurricane Karl, which dumped 4–8 inches (100–200 mm) of rain in some parts of southwest Wisconsin, southern Minnesota, and southeast South Dakota over a span of 300 miles east to west and 250 miles north to south.](images/CNX_Calc_Figure_15_01_009.jpg)

**Solution.** Place the origin at the southwest corner of the map so that all the values can be considered as being in the first quadrant and hence all are positive. Now divide the entire map into six rectangles $(m=3\;\text{and}\;n=2),$ as shown in Figure 5.10. Assume $f(x,y)$ denotes the storm rainfall in inches at a point approximately $x$ miles to the east of the origin and *y* miles to the north of the origin. Let $R$ represent the entire area of $250\;\times \;300=75000$ square miles. Then the area of each subrectangle is

$$\Delta A=\frac{1}{6}(75,000)=12,500.$$

Assume $({x}_{ij}^{*},{y}_{ij}^{*})$ are approximately the midpoints of each subrectangle ${R}_{ij}.$ Note the color-coded region at each of these points, and estimate the rainfall. The rainfall at each of these points can be estimated as:

At $(x{*}_{11},y{*}_{11})$ the rainfall is 0.08.

At $(x{*}_{21},y{*}_{21})$ the rainfall is 0.08.

At $(x{*}_{31},y{*}_{31})$ the rainfall is 0.01.

At $(x{*}_{12},y{*}_{12})$ the rainfall is 1.70.

At $(x{*}_{22},y{*}_{22})$ the rainfall is 1.74.

At $(x{*}_{32},y{*}_{32})$ the rainfall is 3.00.

![Storm rainfall with rectangular axes and showing the midpoints of each subrectangle.](images/CNX_Calc_Figure_15_01_011.jpg)

According to our definition, the average storm rainfall in the entire area during those two days was

$$\begin{matrix}{f}_{\text{ave}} & =\frac{1}{\text{Area}\;R}\iint_{R}f(x,y)dx\;dy=\frac{1}{75000}\iint_{R}f(x,y)dx\;dy\\ & \approx \frac{1}{75,000}\sum_{i=1}^{3}\sum_{j=1}^{2}f({x}_{ij}^{*},{y}_{ij}^{*})\Delta A\\ & \approx \frac{1}{75,000}[f({x}_{11}^{*},{y}_{11}^{*})\Delta A+f({x}_{21}^{*},{y}_{21}^{*})\Delta A\\ & \;+f({x}_{31}^{*},{y}_{31}^{*})\Delta A+f({x}_{12}^{*},{y}_{12}^{*})\Delta A+f({x}_{22}^{*},{y}_{22}^{*})\Delta A+f({x}_{32}^{*},{y}_{32}^{*})\Delta A]\\ & \approx \frac{1}{75,000}[0.08+0.08+0.01+1.70+1.74+3.00]\Delta A\\ & \approx \frac{1}{75,000}[0.08+0.08+0.01+1.70+1.74+3.00]12500\\ & \approx \frac{5}{30}[0.08+0.08+0.01+1.70+1.74+3.00]\\ & \approx 1.10.\end{matrix}$$

During September 22–23, 2010 this area had an average storm rainfall of approximately 1.10 inches.

**Checkpoint 5.6.** A contour map is shown for a function $f(x,y)$ on the rectangle $R=[-3,6]\;\times \;[-1,4].$

![A contour map is shown with the highest point being about 18 and centered near (4, negative 1). From this point, the values decrease to 16, 14, 12, 10, 8, and 6 roughly every 0.5 to 1 distance. The lowest point is negative four near (negative 3, 4). There is a local minimum of 2 near (negative 1, 0).](images/CNX_Calc_Figure_15_01_010.jpg)

1. Use the midpoint rule with $m=3$ and $n=2$ to estimate the value of $\iint_{R}f(x,y)dA.$
2. Estimate the average value of the function $f(x,y).$

**Solution.** Answers to both parts a. and b. may vary.

**Hint.** Divide the region into six rectangles, and use the contour lines to estimate the values for $f(x,y).$

### Key Concepts

- We can use a double Riemann sum to approximate the volume of a solid bounded above by a function of two variables over a rectangular region. By taking the limit, this becomes a double integral representing the volume of the solid.
- Properties of double integral are useful to simplify computation and find bounds on their values.
- We can use Fubini’s theorem to write and evaluate a double integral as an iterated integral.
- Double integrals are used to calculate the area of a region, the volume under a surface, and the average value of a function of two variables over a rectangular region.

### Key Equations

|  |  |
|---|---|
| **Double integral** | $\iint_{R}f(x,y)dA=\lim_{m,n\to \infty }\sum_{i=1}^{m}\sum_{j=1}^{n}f({x}_{ij}^{*},{y}_{ij}^{*})\Delta A$ |
| **Iterated integral** | ${\int }_{a}^{b}{\int }_{c}^{d}f(x,y)dx\;dy={\int }_{a}^{b}[{\int }_{c}^{d}f(x,y)dy]dx$ ${\int }_{c}^{d}{\int }_{b}^{a}f(x,y)dx\;dy={\int }_{c}^{d}[{\int }_{a}^{b}f(x,y)dx]dy$ |
| **Average value of a function of two variables** | ${f}_{\text{ave}}=\frac{1}{\text{Area}\;R}\iint_{R}f(x,y)dx\;dy$ |

### Exercises

In the following exercises, use the midpoint rule with $m=4$ and $n=2$ to estimate the volume of the solid bounded by the surface $z=f(x,y),$ the vertical planes $x=1,$ $x=2,$ $y=1,$ and $y=2,$ and the horizontal plane $z=0.$

**1.** $f(x,y)=4x+2y+8xy$

**Solution.** 27.

**2.** $f(x,y)=16{x}^{2}+\frac{y}{2}$

In the following exercises, estimate ${\iint }_{R}f\left( x,y \right)dA$ by using a Riemann sum with $m=n=2$ and the sample points to be the lower left corners of the subrectangles of the partition.

**3.** $f(x,y)=\sin  \;x-\cos  \;y,$ $R=[0,pi]\;\times \;[0,pi]$

**Solution.** 0.

**4.** $f(x,y)=\cos  \;x+\cos  \;y,$ $R=[0,pi]\;\times \;[0,\frac{pi}{2}]$

**5.** Use the midpoint rule with $m=n=2$ to estimate $\iint_{R}f(x,y)dA,$ where the values of the function *f* on $R=[8,10]\;\times \;[9,11]$ are given in the following table.

|  |  |  |  |  |  |
|---|---|---|---|---|---|
|  | ***y*** |  |  |  |  |
| ***x*** |  |  |  |  |  |
|  |  |  |  |  |  |
|  |  |  |  |  |  |
|  |  |  |  |  |  |
|  |  |  |  |  |  |
|  |  |  |  |  |  |

**Solution.** 21.3.

**6.** The values of the function *f* on the rectangle $R=[0,2]\;\times \;[7,9]$ are given in the following table. Estimate the double integral $\iint_{R}f(x,y)dA$ by using a Riemann sum with $m=n=2.$ Select the sample points to be the upper right corners of the subsquares of *R*.

|  |  |  |  |
|---|---|---|---|
|  | ${y}_{0}=7$ | ${y}_{1}=8$ | ${y}_{2}=9$ |
| ${x}_{0}=0$ |  |  |  |
| ${x}_{1}=1$ |  |  |  |
| ${x}_{2}=2$ |  |  |  |

**7.** The depth of a children’s 4-ft by 4-ft swimming pool, measured at 1-ft intervals, is given in the following table.

1. Estimate the volume of water in the swimming pool by using a Riemann sum with $m=n=2.$ Select the sample points using the midpoint rule on $R=[0,4]\;\times \;[0,4].$
2. Approximate the average depth of the swimming pool.
  |  |  |  |  |  |  |
  |---|---|---|---|---|---|
  |  | ***y*** |  |  |  |  |
  | ***x*** |  |  |  |  |  |
  |  |  |  |  |  |  |
  |  |  |  |  |  |  |
  |  |  |  |  |  |  |
  |  |  |  |  |  |  |
  |  |  |  |  |  |  |

**Solution.** a. 28 ${\text{ft}}^{3}$ b. 1.75 ft.

**8.** The depth of a 3-ft by 3-ft hole in the ground, measured at 1-ft intervals, is given in the following table.

1. Estimate the volume of the hole by using a Riemann sum with $m=n=3$ and the sample points to be the upper left corners of the subsquares of *R*.
2. Approximate the average depth of the hole.
  |  |  |  |  |  |
  |---|---|---|---|---|
  |  | ***y*** |  |  |  |
  | ***x*** |  |  |  |  |
  |  |  |  |  |  |
  |  |  |  |  |  |
  |  |  |  |  |  |
  |  |  |  |  |  |

**9.** The level curves $f(x,y)=k$ of the function *f* are given in the following graph, where *k* is a constant.

1. Apply the midpoint rule with $m=n=2$ to estimate the double integral $\iint_{R}f(x,y)dA,$ where $R=[0.2,1]\;\times \;[0,0.8].$
2. Estimate the average value of the function *f* on *R*.
  images/CNX_Calc_Figure_15_01_201.jpg

**Solution.** a. $0.112$ b. ${f}_{\text{ave}}\simeq 0.175;$ here $f(0.4,0.2)\simeq 0.1,$ $f(0.4,0.6)\simeq -0.2,$ $f(0.8,0.2)\simeq 0.6,$ and $f(0.8,0.6)\simeq 0.2.$

**10.** The level curves $f(x,y)=k$ of the function *f* are given in the following graph, where *k* is a constant.

1. Apply the midpoint rule with $m=n=2$ to estimate the double integral $\iint_{R}f(x,y)dA,$ where $R=[0.1,0.5]\;\times \;[0.1,0.5].$
2. Estimate the average value of the function *f* on *R*.
  images/CNX_Calc_Figure_15_01_202.jpg

**11.** The solid lying under the surface $z=\sqrt{4-{y}^{2}}$ and above the rectangular region $R=[0,2]\;\times \;[0,2]$ is illustrated in the following graph. Evaluate the double integral $\iint_{R}f(x,y)dA,$ where $f(x,y)=\sqrt{4-{y}^{2}},$ by finding the volume of the corresponding solid.

![A quarter cylinder with center along the x axis and with radius 2. It has height 2 as shown.](images/CNX_Calc_Figure_15_01_203.jpg)

**Solution.** $2pi.$

**12.** The solid lying under the plane $z=y+4$ and above the rectangular region $R=[0,2]\;\times \;[0,4]$ is illustrated in the following graph. Evaluate the double integral $\iint_{R}f(x,y)dA,$ where $f(x,y)=y+4,$ by finding the volume of the corresponding solid.

![In xyz space, a shape is created with sides given by y = 0, x = 0, y = 4, x = 2, z = 0, and the plane the runs from z = 4 along the y axis to z = 8 along the plane formed by y = 4.](images/CNX_Calc_Figure_15_01_204.jpg)

In the following exercises, calculate the integrals by interchanging the order of integration.

**13.** $\int_{-1}^{1}(\int_{-2}^{2}(2x+3y+5)dx)dy$

**Solution.** 40.

**14.** $\int_{0}^{2}(\int_{0}^{1}(x+2{e}^{y}-3)dx)dy$

**15.** $\int_{1}^{27}(\int_{1}^{2}(\sqrt[3]{x}+\sqrt[3]{y})dy)dx$

**Solution.** $\frac{81}{2}+39\sqrt[3]{2}.$

**16.** $\int_{1}^{16}(\int_{1}^{8}(\sqrt[4]{x}+2\sqrt[3]{y})dy)dx$

**17.** $\int_{\ln  \;2}^{\ln  \;3}(\int_{0}^{\mathrm{l}}{e}^{x+y}dy)dx$

**Solution.** $e-1.$

**18.** $\int_{0}^{2}(\int_{0}^{1}{3}^{x+y}dy)dx$

**19.** $\int_{1}^{6}(\int_{2}^{9}\frac{\sqrt{y}}{{x}^{2}}dy)dx$

**Solution.** $15-\frac{10\sqrt{2}}{9}.$

**20.** $\int_{1}^{9}(\int_{4}^{2}\frac{\sqrt{x}}{{y}^{2}}dy)dx$

In the following exercises, evaluate the iterated integrals by choosing the order of integration.

**21.** $\int_{0}^{pi}\;\int_{0}^{pi\text{/}2}\sin  (2x)\cos  (3y)dx\;dy$

**Solution.** 0.

**22.** $\int_{pi\text{/}12}^{pi\text{/}8}\;\int_{pi\text{/}4}^{pi\text{/}3}[\cot  \;x+\tan  (2y)]dx\;dy$

**23.** $\int_{1}^{e}\;\int_{1}^{e}[\frac{1}{x}\sin  (\ln  \;x)+\frac{1}{y}\cos  (\ln  \;y)]dx\;dy$

**Solution.** $(e-1)(1+\sin  \;1-\cos  \;1).$

**24.** $\int_{1}^{e}\;\int_{1}^{e}\frac{\sin  (\ln  \;x)\cos  (\ln  \;y)}{xy}dx\;dy$

**25.** $\int_{1}^{2}\;\int_{1}^{2}(\frac{\ln  \;y}{x}+\frac{x}{2y+1})dy\;dx$

**Solution.** $\frac{3}{4}\ln  (\frac{5}{3})+2\;{\ln  }^{2}2-\ln  \;2.$

**26.** $\int_{1}^{e}\;\int_{1}^{2}{x}^{2}\ln  (x)dy\;dx$

**27.** $\int_{1}^{\sqrt{3}}\;\int_{1}^{2}y\;\arctan  (\frac{1}{x})dy\;dx$

**Solution.** $\frac{1}{8}[(2\sqrt{3}-3)pi+6\;\ln  \;2].$

**28.** $\int_{0}^{1}\;\int_{0}^{1\text{/}2}(\arcsin  \;x+\arcsin  \;y)dy\;dx$

**29.** $\int_{0}^{1}\;\int_{1}^{2}x{e}^{x+4y}dy\;dx$

**Solution.** $\frac{1}{4}{e}^{4}({e}^{4}-1).$

**30.** $\int_{1}^{2}\;\int_{0}^{1}x{e}^{x-y}dy\;dx$

**31.** $\int_{1}^{e}\;\int_{1}^{e}(\frac{\ln  \;y}{\sqrt{y}}+\frac{\ln  \;x}{\sqrt{x}})dy\;dx$

**Solution.** $4(e-1)(2-\sqrt{e}).$

**32.** $\int_{1}^{e}\;\int_{1}^{e}(\frac{x\;\ln  \;y}{\sqrt{y}}+\frac{y\;\ln  \;x}{\sqrt{x}})dy\;dx$

**33.** $\int_{0}^{1}\;\int_{1}^{2}(\frac{x}{{x}^{2}+{y}^{2}})dy\;dx$

**Solution.** $-\frac{pi}{4}+\ln  (\frac{5}{4})-\frac{1}{2}\ln  \;2+\arctan  \;2.$

**34.** $\int_{0}^{1}\;\int_{1}^{2}\frac{y}{x+{y}^{2}}dy\;dx$

In the following exercises, find the average value of the function over the given rectangles.

**35.** $f(x,y)=-x+2y,$ $R=[0,1]\;\times \;[0,1]$

**Solution.** $\frac{1}{2}.$

**36.** $f(x,y)={x}^{4}+2{y}^{3},$ $R=[1,2]\;\times \;[2,3]$

**37.** $f(x,y)=\sinh  \;x+\sinh  \;y,$ $R=[0,1]\;\times \;[0,2]$

**Solution.** $\frac{1}{2}\left( 2\;\cosh  \;1+\cosh  \;2-3 \right).$

**38.** $f(x,y)=\arctan  (xy),$ $R=[0,1]\;\times \;[0,1]$

**39.** Let *f* and *g* be two continuous functions such that $0\le {m}_{1}\le f(x)\le {M}_{1}$ for any $x\in [a,b]$ and $0\le {m}_{2}\le g(y)\le {M}_{2}$ for any $y\in [c,d].$ Show that the following inequality is true:

${m}_{1}{m}_{2}(b-a)(d-c)\le \int_{a}^{b}\;\int_{c}^{d}f(x)g(y)dy\;dx\le {M}_{1}{M}_{2}(b-a)(d-c).$

In the following exercises, use property v. of double integrals and the answer from the preceding exercise to show that the following inequalities are true.

**40.** $\frac{1}{{e}^{2}}\le \iint_{R}{e}^{-{x}^{2}-{y}^{2}}dA\le 1,$ where $R=[0,1]\;\times \;[0,1]$

**41.** $\frac{{pi}^{2}}{144}\le \iint_{R}\sin  \;x\;\cos  \;y\;dA\le \frac{{pi}^{2}}{48},$ where $R=[\frac{pi}{6},\frac{pi}{3}]\;\times \;[\frac{pi}{6},\frac{pi}{3}]$

**42.** $0\le \iint_{R}{e}^{-y}\cos  \;x\;dA\le {\left( \frac{pi}{2} \right)}^{2},$ where $R=[0,\frac{pi}{2}]\;\times \;[0,\frac{pi}{2}]$

**43.** $0\le \iint_{R}(\ln  \;x)(\ln  \;y)dA\le {(e-1)}^{2},$ where $R=[1,e]\;\times \;[1,e]$

**44.** Let *f* and *g* be two continuous functions such that $0\le {m}_{1}\le f(x)\le {M}_{1}$ for any $x\in [a,b]$ and $0\le {m}_{2}\le g(y)\le {M}_{2}$ for any $y\in [c,d].$ Show that the following inequality is true:

$({m}_{1}+{m}_{2})(b-a)(d-c)\le \int_{a}^{b}\;\int_{c}^{d}[f(x)+g(y)]dy\;dx\le ({M}_{1}+{M}_{2})(b-a)(d-c).$

In the following exercises, use property v. of double integrals and the answer from the preceding exercise to show that the following inequalities are true.

**45.** $\frac{2}{e}\le \iint_{R}({e}^{-{x}^{2}}+{e}^{-{y}^{2}})dA\le 2,$ where $R=[0,1]\;\times \;[0,1]$

**46.** $\frac{{pi}^{2}}{36}\le \iint_{R}(\sin  \;x+\cos  \;y)dA\le \frac{{pi}^{2}\sqrt{3}}{36},$ where $R=[\frac{pi}{6},\frac{pi}{3}]\;\times \;[\frac{pi}{6},\frac{pi}{3}]$

**47.** $\frac{{pi}^{2}}{4}{e}^{\frac{-pi}{2}}\le \iint_{R}(\cos  \;x+{e}^{-y})dA\le \frac{{pi}^{2}}{2},$ where $R=[0,\frac{pi}{2}]\;\times \;[0,\frac{pi}{2}]$

**48.** $0\le \iint_{R}(\ln   x+\ln  \;y)dA\le 2{\left( e-1 \right)}^{2},$ where $R=[1,e]\;\times \;[1,e]$

In the following exercises, the function *f* is given in terms of double integrals.

1. Determine the explicit form of the function *f*.
2. Find the volume of the solid under the surface $z=f(x,y)$ and above the region *R*.
3. Find the average value of the function *f* on *R*.
4. Use a computer algebra system (CAS) to plot $z=f(x,y)$ and $z={f}_{\text{ave}}$ in the same system of coordinates.

**49.** **[T]** $f(x,y)=\int_{0}^{y}\;\int_{0}^{x}(xs+yt)ds\;dt,$ where $(x,y)\in R=[0,1]\;\times \;[0,1]$

**Solution.** a. $f(x,y)=\frac{1}{2}xy({x}^{2}+{y}^{2})$ b. $V=\int_{0}^{1}\;\int_{0}^{1}f(x,y)dx\;dy=\frac{1}{8}$ c. ${f}_{\text{ave}}=\frac{1}{8};$ 
d.

![In xyz space, a plane is formed at z = 1/8, and there is another shape that starts at the origin, increases through the plane in a line roughly running from (1, 0.25, 0.125) to (0.25, 1, 0.125), and then rapidly increases to (1, 1, 1).](images/CNX_Calc_Figure_15_01_205.jpg)

**50.** **[T]** $f(x,y)=\int_{0}^{x}\;\int_{0}^{y}[\cos  (s)+\cos  (t)]dt\;ds,$ where $(x,y)\in R=[0,3]\;\times \;[0,3]$

**51.** Show that if *f* and *g* are continuous on $[a,b]$ and $[c,d],$ respectively, then

$\int_{a}^{b}\;\int_{c}^{d}[f(x)+g(y)]dy\;dx=(d-c)\int_{a}^{b}f(x)dx$

$\;+\int_{a}^{b}\;\int_{c}^{d}g(y)dy\;dx=(b-a)\int_{c}^{d}g(y)dy+\int_{c}^{d}\;\int_{a}^{b}f(x)dx\;dy.$

**52.** Show that $\int_{a}^{b}\;\int_{c}^{d}yf(x)+xg(y)dy\;dx=\frac{1}{2}({d}^{2}-{c}^{2})(\int_{a}^{b}f(x)dx)+\frac{1}{2}({b}^{2}-{a}^{2})(\int_{c}^{d}g(y)dy).$

**53.** **[T]** Consider the function $f(x,y)={e}^{-{x}^{2}-{y}^{2}},$ where $(x,y)\in R=[-1,1]\;\times \;[-1,1].$

1. Use the midpoint rule with $m=n=2,4\text{,}\dots \text{,}\;10$ to estimate the double integral $I=\iint_{R}{e}^{-{x}^{2}-{y}^{2}}dA.$ Round your answers to the nearest hundredths.
2. For $m=n=2,$ find the average value of *f* over the region *R*. Round your answer to the nearest hundredths.
3. Use a CAS to graph in the same coordinate system the solid whose volume is given by $\iint_{R}{e}^{-{x}^{2}-{y}^{2}}dA$ and the plane $z={f}_{\text{ave}}.$

**Solution.** a. For $m=n=2,$ $I=4{e}^{-0.5}\approx 2.43$ b. ${f}_{\text{ave}}={e}^{-0.5}\simeq 0.61;$ 
c.

![In xyz space, a plane is formed at z = 0.61, and there is another shape with maximum roughly at (0, 0, 0.92), which decreases along all the sides to the points (plus or minus 1, plus or minus 1, 0.12).](images/CNX_Calc_Figure_15_01_207.jpg)

**54.** **[T]** Consider the function $f(x,y)=\sin  ({x}^{2})\cos  ({y}^{2}),$ where $(x,y)\in R=[-1,1]\;\times \;[-1,1].$

1. Use the midpoint rule with $m=n=2,4\text{,}\dots \text{,}\;10$ to estimate the double integral $I=\iint_{R}\sin  ({x}^{2})\cos  ({y}^{2})dA.$ Round your answers to the nearest hundredths.
2. For $m=n=2,$ find the average value of *f* over the region *R.* Round your answer to the nearest hundredths.
3. Use a CAS to graph in the same coordinate system the solid whose volume is given by $\iint_{R}\sin  ({x}^{2})\cos  ({y}^{2})dA$ and the plane $z={f}_{\text{ave}}.$

In the following exercises, the functions ${f}_{n}$ are given, where $n\ge 1$ is a natural number.

1. Find the volume of the solids ${S}_{n}$ under the surfaces $z={f}_{n}(x,y)$ and above the region *R*.
2. Determine the limit of the volumes of the solids ${S}_{n}$ as *n* increases without bound.

**55.** ${f}_{n}(x,y)={x}^{n}+{y}^{n}+xy,(x,y)\in R=[0,1]\;\times \;[0,1]$

**Solution.** a. $\frac{2}{n+1}+\frac{1}{4}$ b. $\frac{1}{4}$

**56.** ${f}_{n}(x,y)=\frac{1}{{x}^{n}}+\frac{1}{{y}^{n}},(x,y)\in R=[1,2]\;\times \;[1,2]$

**57.** Show that the average value of a function *f* on a rectangular region $R=[a,b]\;\times \;[c,d]$ is ${f}_{\text{ave}}\approx \frac{1}{mn}\sum_{i=1}^{m}\sum_{j=1}^{n}f({x}_{ij}^{*},{y}_{ij}^{*}),$ where $({x}_{ij}^{*},{y}_{ij}^{*})$ are the sample points of the partition of *R*, where $1\le i\le m$ and $1\le j\le n.$

**58.** Use the midpoint rule with $m=n$ to show that the average value of a function *f* on a rectangular region $R=[a,b]\;\times \;[c,d]$ is approximated by

$${f}_{\text{ave}}\approx \frac{1}{{n}^{2}}\sum_{i,j=1}^{n}f(\frac{1}{2}({x}_{i-1}+{x}_{i}),\frac{1}{2}({y}_{j-1}+{y}_{j})).$$

**59.** An isotherm map is a chart connecting points having the same temperature at a given time for a given period of time. Use the preceding exercise and apply the midpoint rule with $m=n=2$ to find the average temperature over the region given in the following figure.

![A contour map showing surface temperature in degrees Fahrenheit. Given the map, the midpoint rule would give rectangles with values 71, 72, 40, and 43.](images/CNX_Calc_Figure_15_01_209.jpg)

**Solution.** $56.5^\circ$ F; here $f({x}_{1}^{*},{y}_{1}^{*})=71,$ $f({x}_{2}^{*},{y}_{1}^{*})=72,$ $f({x}_{1}^{*},{y}_{2}^{*})=40,$ $f({x}_{2}^{*},{y}_{2}^{*})=43,$ where ${x}_{i}^{*}$ and ${y}_{j}^{*}$ are the midpoints of the subintervals of the partitions of $[a,b]$ and $[c,d],$ respectively.

### Key Terms

- **double integral** — of the function $f(x,y)$ over the region $R$ in the $xy$-plane is defined as the limit of a double Riemann sum, $\iint_{R}f(x,y)dA=\lim_{m,n\to \infty }\sum_{i=1}^{m}\sum_{j=1}^{n}f({x}_{ij}^{*},{y}_{ij}^{*})\Delta A.$
- **double Riemann sum** — of the function $f(x,y)$ over a rectangular region $R$ is $\sum_{i=1}^{m}\sum_{j=1}^{n}f({x}_{ij}^{*},{y}_{ij}^{*})\Delta A$ where $R$ is divided into smaller subrectangles ${R}_{ij}$ and $({x}_{ij}^{*},{y}_{ij}^{*})$ is an arbitrary point in ${R}_{ij}$
- **Fubini’s theorem** — if $f(x,y)$ is a function of two variables that is continuous over a rectangular region $R=\{(x,y)\in {ℝ}^{2}|a\le x\le b,c\le y\le d\},$ then the double integral of $f$ over the region equals an iterated integral, 
  $\iint_{R}f(x,y)dy\;dx={\int }_{a}^{b}{\int }_{c}^{d}f(x,y)dx\;dy={\int }_{c}^{d}{\int }_{a}^{b}f(x,y)dx\;dy$
- **iterated integral** — for a function $f(x,y)$ over the region $R$ is

${\int }_{a}^{b}{\int }_{c}^{d}f(x,y)dx\;dy={\int }_{a}^{b}[{\int }_{c}^{d}f(x,y)dy]dx,$
${\int }_{c}^{d}{\int }_{b}^{a}f(x,y)dx\;dy={\int }_{c}^{d}[{\int }_{a}^{b}f(x,y)dx]dy,$

where $a,b,c,$ and $d$ are any real numbers and $R=[a,b]\;\times \;[c,d]$


## 5.2. Double Integrals over General Regions


**Learning Objectives.**

- Recognize when a function of two variables is integrable over a general region.
- Evaluate a double integral by computing an iterated integral over a region bounded by two vertical lines and two functions of $x,$ or two horizontal lines and two functions of $y.$
- Simplify the calculation of an iterated integral by changing the order of integration.
- Use double integrals to calculate the volume of a region between two surfaces or the area of a plane region.
- Solve problems involving double improper integrals.

In Double Integrals over Rectangular Regions, we studied the concept of double integrals and examined the tools needed to compute them. We learned techniques and properties to integrate functions of two variables over rectangular regions. We also discussed several applications, such as finding the volume bounded above by a function over a rectangular region, finding area by integration, and calculating the average value of a function of two variables.

In this section we consider double integrals of functions defined over a general bounded region $D$ on the plane. Most of the previous results hold in this situation as well, but some techniques need to be extended to cover this more general case.

### General Regions of Integration

An example of a general bounded region $D$ on a plane is shown in Figure 5.11. Since $D$ is bounded on the plane, there must exist a rectangular region $R$ on the same plane that encloses the region $D,$ that is, a rectangular region $R$ exists such that $D$ is a subset of $R(D\subseteq R).$

![For a region $D$ that is a subset of $R,$ we can define a function $g(x,y)$ to equal $f(x,y)$ at every point in $D$ and $0$ at every point of $R$ not in $D.$](images/CNX_Calc_Figure_15_02_001.jpg)

Suppose $z=f(x,y)$ is defined on a general planar bounded region $D$ as in Figure 5.11. In order to develop double integrals of $f$ over $D,$ we extend the definition of the function to include all points on the rectangular region $R$ and then use the concepts and tools from the preceding section. But how do we extend the definition of $f$ to include all the points on $R?$ We do this by defining a new function $g(x,y)$ on $R$ as follows:

$$g(x,y)=\begin{cases}f(x,y) & \text{if}\;(x,y)\;\text{is in}\;D\\0 & \text{if}\;(x,y)\;\text{is in}\;R\;\text{but not in}\;D\end{cases}$$

Note that we might have some technical difficulties if the boundary of $D$ is complicated. So we assume the boundary to be a piecewise smooth and continuous simple closed curve. Also, since all the results developed in Double Integrals over Rectangular Regions used an integrable function $f(x,y),$ we must be careful about $g(x,y)$ and verify that $g(x,y)$ is an integrable function over the rectangular region $R.$ This happens as long as the region $D$ is bounded by simple closed curves. For now we will concentrate on the descriptions of the regions rather than the function and extend our theory appropriately for integration.

We consider two types of planar bounded regions.

> **Definition.** A region $D$ in the $(x,y)$-plane is of *Type I* if it lies between two vertical lines and the graphs of two continuous functions ${g}_{1}(x)$ and ${g}_{2}(x).$ That is (Figure 5.12),
> $$D=\{(x,y)|a\le x\le b,{g}_{1}(x)\le y\le {g}_{2}(x)\}.$$
> A region $D$ in the $xy$ plane is of *Type II* if it lies between two horizontal lines and the graphs of two continuous functions ${h}_{1}(y)\;\text{and}\;{h}_{2}(y).$ That is (Figure 5.13),
> $$D=\{(x,y)|c\le y\le d,{h}_{1}(y)\le x\le {h}_{2}(y)\}.$$

![A Type I region lies between two vertical lines and the graphs of two functions of $x.$](images/CNX_Calc_Figure_15_02_002.jpg)

![A Type II region lies between two horizontal lines and the graphs of two functions of $y.$](images/CNX_Calc_Figure_15_02_003.jpg)

**Example 5.11.** *Describing a Region as Type I and Also as Type II.* Consider the region in the first quadrant between the functions $y=\sqrt{x}$ and $y={x}^{3}$ (Figure 5.14). Describe the region first as Type I and then as Type II.

![Region $D$ can be described as Type I or as Type II.](images/CNX_Calc_Figure_15_02_004.jpg)

**Solution.** When describing a region as Type I, we need to identify the function that lies above the region and the function that lies below the region. Here, region $D$ is bounded above by $y=\sqrt{x}$ and below by $y={x}^{3}$ in the interval for $x\;\text{in}\;[0,1].$ Hence, as Type I, $D$ is described as the set $\{(x,y)|0\le x\le 1,{x}^{3}\le y\le \sqrt{x}\}.$

However, when describing a region as Type II, we need to identify the function that lies on the left of the region and the function that lies on the right of the region. Here, the region $D$ is bounded on the left by $x={y}^{2}$ and on the right by $x=\sqrt[3]{y}$ in the interval for *y* in $[0,1].$ Hence, as Type II, $D$ is described as the set $\{(x,y)|0\le y\le 1,{y}^{2}\le x\le \sqrt[3]{y}\}.$

**Checkpoint 5.7.** Consider the region in the first quadrant between the functions $y=2x$ and $y={x}^{2}.$ Describe the region first as Type I and then as Type II.

**Solution.** Type I and Type II are expressed as $\{(x,y)|0\le x\le 2,{x}^{2}\le y\le 2x\}$ and $\{(x,y)|0\le y\le 4,\frac{1}{2}y\le x\le \sqrt{y}\},$ respectively.

**Hint.** Graph the functions, and draw vertical and horizontal lines.

### Double Integrals over Nonrectangular Regions

To develop the concept and tools for evaluation of a double integral over a general, nonrectangular region, we need to first understand the region and be able to express it as Type I or Type II or a combination of both. Without understanding the regions, we will not be able to decide the limits of integrations in double integrals. As a first step, let us look at the following theorem.

> **Double Integrals over Nonrectangular Regions.** Suppose $g(x,y)$ is the extension to the rectangle $R$ of the integrable function $f(x,y)$ defined on the region $D$, where $D$ is inside $R$. Sample regions are as shown in Figure 5.11. Then $g(x,y)$ is integrable and we define the double integral of $f(x,y)$ over $D$ by
> $$\iint_{D}f(x,y)dA=\iint_{R}g(x,y)dA.$$

The right-hand side of this equation is what we have seen before, so this theorem is reasonable because $R$ is a rectangle and $\iint_{R}g(x,y)dA$ has been discussed in the preceding section. Also, the equality works because the values of $g(x,y)$ are $0$ for any point $(x,y)$ that lies outside $D,$ and hence these points do not add anything to the integral. However, it is important that the rectangle $R$ contains the region $D.$

As a matter of fact, if the region $D$ is bounded by smooth curves on a plane and we are able to describe it as Type I or Type II or a mix of both, then we can use the following theorem and not have to find a rectangle $R$ containing the region.

> **Fubini’s Theorem (Strong Form).** For a function $f(x,y)$ that is continuous on a region $D$ of Type I, we have
> $$\iint_{D}f(x,y)dA=\iint_{D}f(x,y)dy\;dx=\int_{a}^{b}[\int_{{g}_{1}(x)}^{{g}_{2}(x)}f(x,y)dy]dx.$$
> Similarly, for a function $f(x,y)$ that is continuous on a region $D$ of Type II, we have
> $$\iint_{D}f(x,y)dA=\iint_{D}f(x,y)dx\;dy=\int_{c}^{d}[\int_{{h}_{1}(y)}^{{h}_{2}(y)}f(x,y)dx]dy.$$

The integral in each of these expressions is an iterated integral, similar to those we have seen before. Notice that, in the inner integral in the first expression, we integrate $f(x,y)$ with $x$ being held constant and the limits of integration being ${g}_{1}(x)\;\text{and}\;{g}_{2}(x).$ In the inner integral in the second expression, we integrate $f(x,y)$ with $y$ being held constant and the limits of integration are ${h}_{1}(y)\;\text{and}\;{h}_{2}(y).$

**Example 5.12.** *Evaluating an Iterated Integral over a Type I Region.* Evaluate the integral $\iint_{D}{x}^{2}{e}^{xy}dA$ where $D$ is shown in Figure 5.15.

**Solution.** First construct the region $D$ as a Type I region (Figure 5.15). Here $D=\{(x,y)|0\le x\le 2,\frac{1}{2}x\le y\le 1\}.$ Then we have

$$\iint_{D}{x}^{2}{e}^{xy}dA=\int_{x=0}^{x=2}\;\int_{y=1\text{/}2x}^{y=1}{x}^{2}{e}^{xy}dy\;dx.$$

![We can express region $D$ as a Type I region and integrate from $y=\frac{1}{2}x$ to $y=1,$ between the lines $x=0\;\text{and}\;x=2.$](images/CNX_Calc_Figure_15_02_005.jpg)

Therefore, we have

$$\begin{matrix}\int_{x=0}^{x=2}\;\int_{y=\frac{1}{2}x}^{y=1}{x}^{2}{e}^{xy}dy\;dx & =\int_{x=0}^{x=2}[\int_{y=1\text{/}2x}^{y=1}{x}^{2}{e}^{xy}dy]dx &  &  & \text{Iterated integral for a Type I region.}\\ & =\int_{x=0}^{x=2}{[{x}^{2}\frac{{e}^{xy}}{x}]|}_{y=1\text{/}2x}^{y=1}dx &  &  & \begin{matrix}\text{Integrate with respect to}\;y\;\text{using}\\u\text{-substitution with}\;u=xy\;\text{where}\;x\;\text{is held}\\\text{constant.}\end{matrix}\\ & =\int_{x=0}^{x=2}[x{e}^{x}-x{e}^{{x}^{2}\text{/}2}]dx &  &  & \begin{matrix}\text{Integrate with respect to}\;x\;\text{using}\\u\text{-substitution with}\;u=\frac{1}{2}{x}^{2}.\end{matrix}\\ & ={[x{e}^{x}-{e}^{x}-{e}^{\frac{1}{2}{x}^{2}}]|}_{x=0}^{x=2}=2 &  &  & \end{matrix}$$

In Example 5.12, we could have looked at the region in another way, such as $D=\{(x,y)|0\le y\le 1,0\le x\le 2y\}$ (Figure 5.16).

![A triangle marked D drawn with lines x = 2y and y = 1, with vertices (0, 0), (2, 1), and (0, 1). Here there is a pair of red arrows reaching horizontally from one edge to the other.](images/CNX_Calc_Figure_15_02_006.jpg)

This is a Type II region and the integral would then look like

$$\iint_{D}{x}^{2}{e}^{xy}dA=\int_{y=0}^{y=1}\;\int_{x=0}^{x=2y}{x}^{2}{e}^{xy}dx\;dy.$$

However, if we integrate first with respect to $x,$ this integral is lengthy to compute because we have to use integration by parts twice.

**Example 5.13.** *Evaluating an Iterated Integral over a Type II Region.* Evaluate the integral $\iint_{D}(3{x}^{2}+{y}^{2})dA$ where $=\{(x,y)|-2\le y\le 3,{y}^{2}-3\le x\le y+3\}.$

**Solution.** Notice that $D$ can be seen as either a Type I or a Type II region, as shown in Figure 5.17. However, in this case describing $D$ as Type $\text{I}$ is more complicated than describing it as Type II. Therefore, we use $D$ as a Type II region for the integration.

![The region $D$ in this example can be either (a) Type I or (b) Type II.](images/CNX_Calc_Figure_15_02_007.jpg)

Choosing this order of integration, we have

$$\begin{matrix}\iint_{D}(3{x}^{2}+{y}^{2})dA & =\int_{y=-2}^{y=3}\;\int_{x={y}^{2}-3}^{x=y+3}(3{x}^{2}+{y}^{2})dx\;dy &  &  & \text{Iterated integral, Type II region.}\\ & ={\int_{y=-2}^{y=3}({x}^{3}+x{y}^{2})|}_{{y}^{2}-3}^{y+3}dy &  &  & \text{Integrate with respect to}\;x.\\ & =\int_{y=-2}^{y=3}({(y+3)}^{3}+(y+3){y}^{2}-{({y}^{2}-3)}^{3}-({y}^{2}-3){y}^{2})dy &  &  & \\ & =\int_{-2}^{3}(54+27y-12{y}^{2}+2{y}^{3}+8{y}^{4}-{y}^{6})dy &  &  & \text{Integrate with respect to}\;y.\\ & ={[54y+\frac{27{y}^{2}}{2}-4{y}^{3}+\frac{{y}^{4}}{2}+\frac{8{y}^{5}}{5}-\frac{{y}^{7}}{7}]|}_{-2}^{3} &  &  & \\ & =\frac{2375}{7}. &  &  & \end{matrix}$$

**Checkpoint 5.8.** Sketch the region $D$ and evaluate the iterated integral $\iint_{D}xy\;dy\;dx$ where $D$ is the region bounded by the curves $y=\cos  \;x$ and $y=\sin  \;x$ in the interval $[-3pi\text{/}4,pi\text{/}4].$

**Solution.** $pi\text{/}4$

**Hint.** Express $D$ as a Type I region, and integrate with respect to $y$ first.

Recall from Double Integrals over Rectangular Regions the properties of double integrals. As we have seen from the examples here, all these properties are also valid for a function defined on a nonrectangular bounded region on a plane. In particular, property $3$ states:

If $R=S\cup T$ and $S\cap T=\emptyset$ except at their boundaries, then

$$\iint_{R}f(x,y)dA=\iint_{S}f(x,y)dA+\iint_{T}f(x,y)dA.$$

Similarly, we have the following property of double integrals over a nonrectangular bounded region on a plane.

> **Decomposing Regions into Smaller Regions.** Suppose the region $D$ can be expressed as $D={D}_{1}\cup {D}_{2}$ where ${D}_{1}$ and ${D}_{2}$ do not overlap except at their boundaries. Then
> $$\iint_{D}f(x,y)dA=\iint_{{D}_{1}}f(x,y)dA+\iint_{{D}_{2}}f(x,y)dA.$$

This theorem is particularly useful for nonrectangular regions because it allows us to split a region into a union of regions of Type I and Type II. Then we can compute the double integral on each piece in a convenient way, as in the next example.

**Example 5.14.** *Decomposing Regions.* Express the region $D$ shown in Figure 5.18 as a union of regions of Type I or Type II, and evaluate the integral

$$\iint_{D}(2x+5y)dA.$$

![This region can be decomposed into a union of three regions of Type I or Type II.](images/CNX_Calc_Figure_15_02_008.jpg)

**Solution.** The region $D$ is not easy to decompose into any one type; it is actually a combination of different types. So we can write it as a union of three regions ${D}_{1},{D}_{2},\text{and}\;{D}_{3}$ where, ${D}_{1}=\{(x,y)|-2\le x\le 0,0\le y\le {(x+2)}^{2}\},$ ${D}_{2}=\{(x,y)|0\le y\le 4,0\le x\le (y-\frac{1}{16}{y}^{3})\},$ ${D}_{3}=\left\{ \left( x,y \right)-4\le y\le 0,-2\le x\le y-\frac{{y}^{3}}{16} \right\}.$ These regions are illustrated more clearly in Figure 5.19.

![Breaking the region into three subregions makes it easier to set up the integration.](images/CNX_Calc_Figure_15_02_009.jpg)

Here ${D}_{1}$ is Type $\text{I}$ and ${D}_{2}$ and ${D}_{3}$ are both of Type II. Hence,

$$\begin{matrix}\iint_{D}(2x+5y)dA & =\iint_{{D}_{1}}(2x+5y)dA+\iint_{{D}_{2}}(2x+5y)dA+\iint_{{D}_{3}}(2x+5y)dA\\ & =\int_{x=-2}^{x=0}\;\int_{y=0}^{y={(x+2)}^{2}}(2x+5y)dy\;dx+\int_{y=0}^{y=4}\;\int_{x=0}^{x=y-(1\text{/}16){y}^{3}}(2+5y)dx\;dy+\int_{y=-4}^{y=0}\;\int_{x=-2}^{x=y-(1\text{/}16){y}^{3}}(2x+5y)dx\;dy\\ & =\int_{x=-2}^{x=0}[\frac{1}{2}{(2+x)}^{2}(20+24x+5{x}^{2})]dx+\int_{y=0}^{y=4}[\frac{1}{256}{y}^{6}-\frac{7}{16}{y}^{4}+6{y}^{2}]dy\\ & \;+\int_{y=-4}^{y=0}[\frac{1}{256}{y}^{6}-\frac{7}{16}{y}^{4}+6{y}^{2}+10y-4]dy\\ & =\frac{40}{3}+\frac{1664}{35}-\frac{1696}{35}=\frac{1304}{105}.\end{matrix}$$

Now we could redo this example using a union of two Type II regions (see the Checkpoint).

**Checkpoint 5.9.** Consider the region bounded by the curves $y=\ln  \;x$ and $y={e}^{x}$ in the interval $[1,2].$ Decompose the region into smaller regions of Type II.

**Solution.** $\{(x,y)|0\le y\le \ln 2,1\le x\le {e}^{y}\}\cup \{(x,y)|\ln 2\le y\le e,1\le x\le 2\}\cup \{(x,y)|e\le y\le {e}^{2},\ln  \;y\le x\le 2\}$

**Hint.** Sketch the region, and split it into three regions to set it up.

**Checkpoint 5.10.** Redo Example 5.14 using a union of two Type II regions.

**Solution.** Same as in the example shown.

**Hint.** $\{(x,y)|0\le y\le 4,2+\sqrt{y}\le x\le (y-\frac{1}{16}{y}^{3})\}\cup \{(x,y)|-4\le y\le 0,-2\le x\le (y-\frac{1}{16}{y}^{3})\}$

### Changing the Order of Integration

As we have already seen when we evaluate an iterated integral, sometimes one order of integration leads to a computation that is significantly simpler than the other order of integration. Sometimes the order of integration does not matter, but it is important to learn to recognize when a change in order will simplify our work.

**Example 5.15.** *Changing the Order of Integration.* Reverse the order of integration in the iterated integral $\int_{x=0}^{x=\sqrt{2}}\;\int_{y=0}^{y=2-{x}^{2}}x{e}^{{x}^{2}}dy\;dx.$ Then evaluate the new iterated integral.

**Solution.** The region as presented is of Type I. To reverse the order of integration, we must first express the region as Type II. Refer to Figure 5.20.

![Converting a region from Type I to Type II.](images/CNX_Calc_Figure_15_02_010.jpg)

We can see from the limits of integration that the region is bounded above by $y=2-{x}^{2}$ and below by $y=0,$ where $x$ is in the interval $[0,\sqrt{2}].$ By reversing the order, we have the region bounded on the left by $x=0$ and on the right by $x=\sqrt{2-y}$ where $y$ is in the interval $[0,2].$ We solved $y=2-{x}^{2}$ in terms of $x$ to obtain $x=\sqrt{2-y}.$

Hence

$$\begin{matrix}\int_{0}^{\sqrt{2}}\;\int_{0}^{2-{x}^{2}}x{e}^{{x}^{2}}dy\;dx & =\int_{0}^{2}\;\int_{0}^{\sqrt{2-y}}x{e}^{{x}^{2}}dx\;dy &  &  & \begin{matrix}\text{Reverse the order of}\\\text{integration then use}\\\text{substitution.}\end{matrix}\\ & =\int_{0}^{2}[\frac{1}{2}{{{e}^{x}}^{2}|}_{0}^{\sqrt{2-y}}]dy=\int_{0}^{2}\frac{1}{2}({e}^{2-y}-1)dy={-\frac{1}{2}({e}^{2-y}+y)|}_{0}^{2} &  &  & \\ & =\frac{1}{2}({e}^{2}-3). &  &  & \end{matrix}$$

**Example 5.16.** *Evaluating an Iterated Integral by Reversing the Order of Integration.* Consider the iterated integral $\iint_{R}f(x,y)dx\;dy$ where $z=f(x,y)=x-2y$ over a triangular region $R$ that has sides on $x=0,y=0,$ and the line $x+y=1.$ Sketch the region, and then evaluate the iterated integral by

1. integrating first with respect to $y$ and then
2. integrating first with respect to $x.$

**Solution.** A sketch of the region appears in Figure 5.21.

![A triangular region $R$ for integrating in two ways.](images/CNX_Calc_Figure_15_02_011.jpg)

We can complete this integration in two different ways.

1. One way to look at it is by first integrating $y$ from $y=0\;\text{to}\;y=1-x$ vertically and then integrating $x$ from $x=0\;\text{to}\;x=1\text{:}$
  $$\begin{matrix}\iint_{R}f(x,y)dx\;dy & =\int_{x=0}^{x=1}\;\int_{y=0}^{y=1-x}(x-2y)dy\;dx=\int_{x=0}^{x=1}{[xy-{y}^{2}]}_{y=0}^{y=1-x}dx\\ & =\int_{x=0}^{x=1}[x(1-x)-{(1-x)}^{2}]dx=\int_{x=0}^{x=1}[-1+3x-2{x}^{2}]dx={[-x+\frac{3}{2}{x}^{2}-\frac{2}{3}{x}^{3}]}_{x=0}^{x=1}=-\frac{1}{6}.\end{matrix}$$
2. The other way to do this problem is by first integrating $x$ from $x=0\;\text{to}\;x=1-y$ horizontally and then integrating $y$ from $y=0\;\text{to}\;y=1\text{:}$
  $$\begin{matrix}\iint_{R}f(x,y)dx\;dy & =\int_{y=0}^{y=1}\;\int_{x=0}^{x=1-y}(x-2y)dx\;dy=\int_{y=0}^{y=1}{[\frac{1}{2}{x}^{2}-2xy]}_{x=0}^{x=1-y}dy\\ & =\int_{y=0}^{y=1}[\frac{1}{2}{(1-y)}^{2}-2y(1-y)]dy=\int_{y=0}^{y=1}[\frac{1}{2}-3y+\frac{5}{2}{y}^{2}]dy\\ & ={[\frac{1}{2}y-\frac{3}{2}{y}^{2}+\frac{5}{6}{y}^{3}]}_{y=0}^{y=1}=-\frac{1}{6}.\end{matrix}$$

**Checkpoint 5.11.** Evaluate the iterated integral $\iint_{D}({x}^{2}+{y}^{2})dA$ over the region $D$ in the first quadrant between the functions $y=2x$ and $y={x}^{2}.$ Evaluate the iterated integral by integrating first with respect to $y$ and then integrating first with resect to $x.$

**Solution.** $\frac{216}{35}$

**Hint.** Sketch the region and follow Example 5.16.

### Calculating Volumes, Areas, and Average Values

We can use double integrals over general regions to compute volumes, areas, and average values. The methods are the same as those in Double Integrals over Rectangular Regions, but without the restriction to a rectangular region, we can now solve a wider variety of problems.

**Example 5.17.** *Finding the Volume of a Tetrahedron.* Find the volume of the solid bounded by the planes $x=0,y=0,z=0,$ and $2x+3y+z=6.$

**Solution.** The solid is a tetrahedron with the base on the $xy$-plane and a height $z=6-2x-3y.$ The base is the region $D$ bounded by the lines, $x=0,y=0$ and $2x+3y=6$ where $z=0$ (Figure 5.22). Note that we can consider the region $D$ as Type I or as Type II, and we can integrate in both ways.

![A tetrahedron consisting of the three coordinate planes and the plane $z=6-2x-3y,$ with the base bound by $x=0,y=0,$ and $2x+3y=6.$](images/CNX_Calc_Figure_15_02_012.jpg)

First, consider $D$ as a Type I region, and hence $D=\{(x,y)|0\le x\le 3,0\le y\le 2-\frac{2}{3}x\}.$

Therefore, the volume is

$$\begin{matrix}V & =\int_{x=0}^{x=3}\;\int_{y=0}^{y=2-(2x\text{/}3)}(6-2x-3y)dy\;dx=\int_{x=0}^{x=3}[{(6y-2xy-\frac{3}{2}{y}^{2})|}_{y=0}^{y=2-(2x\text{/}3)}]dx\\ & =\int_{x=0}^{x=3}[\frac{2}{3}{(x-3)}^{2}]dx=6.\end{matrix}$$

Now consider $D$ as a Type II region, so $D=\{(x,y)|0\le y\le 2,0\le x\le 3-\frac{3}{2}y\}.$ In this calculation, the volume is

$$\begin{matrix}V & =\int_{y=0}^{y=2}\;\int_{x=0}^{x=3-(3y\text{/}2)}(6-2x-3y)dx\;dy=\int_{y=0}^{y=2}[{(6x-{x}^{2}-3xy)|}_{x=0}^{x=3-(3y\text{/}2)}]dy\\ & =\int_{y=0}^{y=2}[\frac{9}{4}{(y-2)}^{2}]dy=6.\end{matrix}$$

Therefore, the volume is $6$ cubic units.

**Checkpoint 5.12.** Find the volume of the solid bounded above by $f(x,y)=10-2x+y$ over the region enclosed by the curves $y=0$ and $y={e}^{x},$ where $x$ is in the interval $[0,1].$

**Solution.** $\frac{{e}^{2}}{4}+10e-\frac{49}{4}$ cubic units

**Hint.** Sketch the region, and describe it as Type I.

Finding the area of a rectangular region is easy, but finding the area of a nonrectangular region is not so easy. As we have seen, we can use double integrals to find a rectangular area. As a matter of fact, this comes in very handy for finding the area of a general nonrectangular region, as stated in the next definition.

> **Definition.** The area of a plane-bounded region $D$ is defined as the double integral $\iint_{D}1dA.$

We have already seen how to find areas in terms of single integration. Here we are seeing another way of finding areas by using double integrals, which can be very useful, as we will see in the later sections of this chapter.

**Example 5.18.** *Finding the Area of a Region.* Find the area of the region bounded below by the curve $y={x}^{2}$ and above by the line $y=2x$ in the first quadrant (Figure 5.23).

![The region bounded by $y={x}^{2}$ and $y=2x.$](images/CNX_Calc_Figure_15_02_013.jpg)

**Solution.** We just have to integrate the constant function $f(x,y)=1$ over the region. Thus, the area $A$ of the bounded region is $\int_{x=0}^{x=2}\;\int_{y={x}^{2}}^{y=2x}dy\;dx$ or $\int_{y=0}^{x=4}\;\int_{x=y\text{/}2}^{x=\sqrt{y}}dx\;dy\text{:}$

$$A=\iint_{D}1dx\;dy=\int_{x=0}^{x=2}\;\int_{y={x}^{2}}^{y=2x}1dy\;dx=\int_{x=0}^{x=2}[{y|}_{y={x}^{2}}^{y=2x}]dx=\int_{x=0}^{x=2}(2x-{x}^{2})dx={{x}^{2}-\frac{{x}^{3}}{3}|}_{0}^{2}=\frac{4}{3}.$$

**Checkpoint 5.13.** Find the area of a region bounded above by the curve $y={x}^{3}$ and below by $y=0$ over the interval $[0,3].$

**Solution.** $\frac{81}{4}$ square units

**Hint.** Sketch the region.

We can also use a double integral to find the average value of a function over a general region. The definition is a direct extension of the earlier formula.

> **Definition.** If $f(x,y)$ is integrable over a plane-bounded region $D$ with positive area $A(D),$ then the average value of the function is
> $${f}_{ave}=\frac{1}{A(D)}\iint_{D}f(x,y)dA.$$
> Note that the area is $A(D)=\iint_{D}1dA.$

**Example 5.19.** *Finding an Average Value.* Find the average value of the function $f(x,y)=7x{y}^{2}$ on the region bounded by the line $x=y$ and the curve $x=\sqrt{y}$ (Figure 5.24).

![The region bounded by $x=y$ and $x=\sqrt{y}.$](images/CNX_Calc_Figure_15_02_014.jpg)

**Solution.** First find the area $A(D)$ where the region $D$ is given by the figure. We have

$$A(D)=\iint_{D}1dA=\int_{y=0}^{y=1}\;\int_{x=y}^{x=\sqrt{y}}1dx\;dy=\int_{y=0}^{y=1}[{x|}_{x=y}^{x=\sqrt{y}}]dy=\int_{y=0}^{y=1}(\sqrt{y}-y)dy=\frac{2}{3}{y}^{3\text{/}2}-{\frac{{y}^{2}}{2}|}_{0}^{1}=\frac{1}{6}.$$

Then the average value of the given function over this region is

$$\begin{matrix}{f}_{ave} & =\frac{1}{A(D)}\iint_{D}f(x,y)dA=\frac{1}{A(D)}\int_{y=0}^{y=1}\;\int_{x=y}^{x=\sqrt{y}}7x{y}^{2}dx\;dy=\frac{1}{1\text{/}6}\int_{y=0}^{y=1}[{\frac{7}{2}{x}^{2}{y}^{2}|}_{x=y}^{x=\sqrt{y}}]dy\\ & =6\int_{y=0}^{y=1}[\frac{7}{2}{y}^{2}(y-{y}^{2})]dy=6\int_{y=0}^{y=1}[\frac{7}{2}({y}^{3}-{y}^{4})]dy=\frac{42}{2}{(\frac{{y}^{4}}{4}-\frac{{y}^{5}}{5})|}_{0}^{1}=\frac{42}{40}=\frac{21}{20}.\end{matrix}$$

**Checkpoint 5.14.** Find the average value of the function $f(x,y)=xy$ over the triangle with vertices $(0,0),(1,0)\;\text{and}\;(1,3).$

**Solution.** $\frac{3}{4}$

**Hint.** Express the line joining $(0,0)$ and $(1,3)$ as a function $y=g(x).$

### Improper Double Integrals

An *improper double integral* is an integral $\iint_{D}f\;dA$ where either $D$ is an unbounded region or $f$ is an unbounded function. For example, $D=\{(x,y)||x-y|\ge 2\}$ is an unbounded region, and the function $f(x,y)=1\text{/}(1-{x}^{2}-2{y}^{2})$ over the ellipse ${x}^{2}+2{y}^{2}\le 1$ is an unbounded function. Hence, both of the following integrals are improper integrals:

1. $\iint_{D}xy\;dA$ where $D=\{(x,y)||x-y|\ge 2\};$
2. $\iint_{D}\frac{1}{1-{x}^{2}-2{y}^{2}}dA$ where $D=\{(x,y)|{x}^{2}+2{y}^{2}\le 1\}.$

In this section we would like to deal with improper integrals of functions over rectangles or simple regions such that $f$ has only finitely many discontinuities. Not all such improper integrals can be evaluated; however, a form of Fubini’s theorem does apply for some types of improper integrals.

> **Fubini’s Theorem for Improper Integrals.** If $D$ is a bounded rectangle or simple region in the plane defined by $\{(x,y)\text{:}\;a\le x\le b,g(x)\le y\le h(x)\}$ and also by $\{(x,y)\text{:}\;c\le y\le d,j(y)\le x\le k(y)\}$ and $f$ is a nonnegative function on $D$ with finitely many discontinuities in the interior of $D,$ then
> $$\iint_{D}f\;dA=\int_{x=a}^{x=b}\;\int_{y=g(x)}^{y=h(x)}f(x,y)dy\;dx=\int_{y=c}^{y=d}\;\int_{x=j(y)}^{x=k(y)}f(x,y)dx\;dy.$$

It is very important to note that we required that the function be nonnegative on $D$ for the theorem to work. We consider only the case where the function has finitely many discontinuities inside $D.$

**Example 5.20.** *Evaluating a Double Improper Integral.* Consider the function $f(x,y)=\frac{{e}^{y}}{y}$ over the region $D=\{(x,y)\text{:}\;0\le x\le 1,x\le y\le \sqrt{x}\}.$

Notice that the function is nonnegative and continuous at all points on $D$ except $(0,0).$ Use Fubini’s theorem to evaluate the improper integral.

**Solution.** First we plot the region $D$ (Figure 5.25); then we express it in another way.

![The function $f$ is continuous at all points of the region $D$ except $(0,0).$](images/CNX_Calc_Figure_15_02_015.jpg)

The other way to express the same region $D$ is

$$D=\{(x,y)\text{:}\;0\le y\le 1,{y}^{2}\le x\le y\}.$$

Thus we can use Fubini’s theorem for improper integrals and evaluate the integral as

$$\int_{y=0}^{y=1}\;\int_{x={y}^{2}}^{x=y}\frac{{e}^{y}}{y}dx\;dy.$$

Therefore, we have

$$\int_{y=0}^{y=1}\;\int_{x={y}^{2}}^{x=y}\frac{{e}^{y}}{y}dx\;dy=\int_{y=0}^{y=1}\frac{{e}^{y}}{y}{x|}_{x={y}^{2}}^{x=y}dy=\int_{y=0}^{y=1}\frac{{e}^{y}}{y}(y-{y}^{2})dy=\int_{0}^{1}({e}^{y}-y{e}^{y})dy=e-2.$$

As mentioned before, we also have an improper integral if the region of integration is unbounded. Suppose now that the function $f$ is continuous in an unbounded rectangle $R.$

> **Improper Integrals on an Unbounded Region.** If $R$ is an unbounded rectangle such as $R=\{(x,y)\text{:}\;a\le x<\infty ,c\le y<\infty \},$ then when the limit exists, we have $\iint_{R}f(x,y)dA=\lim_{(b,d)\to (\infty ,\infty )}\int_{a}^{b}(\int_{c}^{d}f(x,y)dy)dx=\lim_{(b,d)\to (\infty ,\infty )}\int_{c}^{d}(\int_{a}^{b}f(x,y)dx)dy.$

The following example shows how this theorem can be used in certain cases of improper integrals.

**Example 5.21.** *Evaluating a Double Improper Integral.* Evaluate the integral $\iint_{R}xy{e}^{-{x}^{2}-{y}^{2}}dA$ where $R$ is the first quadrant of the plane.

**Solution.** The region $R$ is the first quadrant of the plane, which is unbounded. So

$$\begin{matrix}\iint_{R}xy{e}^{-{x}^{2}-{y}^{2}}dA & =\lim_{(b,d)\to (\infty ,\infty )}\int_{x=0}^{x=b}(\int_{y=0}^{y=d}xy{e}^{-{x}^{2}-{y}^{2}}dy)dx=\lim_{(b,d)\to (\infty ,\infty )}\int_{y=0}^{y=d}(\int_{x=0}^{x=b}xy{e}^{-{x}^{2}-{y}^{2}}dx)dy\\ & =\lim_{(b,d)\to (\infty ,\infty )}\frac{1}{4}(1-{e}^{-{b}^{2}})(1-{e}^{-{d}^{2}})=\frac{1}{4}\end{matrix}$$

Thus, $\iint_{R}xy{e}^{-{x}^{2}-{y}^{2}}dA$ is convergent and the value is $\frac{1}{4}.$

**Checkpoint 5.15.** Evaluate the improper integral $\iint_{D}\frac{y}{\sqrt{1-{x}^{2}-{y}^{2}}}dA$ where $D=\{(x,y)|x\ge 0,y\ge 0,{x}^{2}+{y}^{2}\le 1\}.$

**Solution.** $\frac{pi}{4}$

**Hint.** Notice that the integral is nonnegative and discontinuous on ${x}^{2}+{y}^{2}=1.$ Express the region $D$ as $D=\{(x,y)\text{:}\;0\le x\le 1,0\le y\le \sqrt{1-{x}^{2}}\}$ and integrate using the method of substitution.

In some situations in probability theory, we can gain insight into a problem when we are able to use double integrals over general regions. Before we go over an example with a double integral, we need to set a few definitions and become familiar with some important properties.

> **Definition.** Consider a pair of continuous random variables $X$ and $Y,$ such as the birthdays of two people or the number of sunny and rainy days in a month. The joint density function $f$ of $X$ and $Y$ satisfies the probability that $(X,Y)$ lies in a certain region $D\text{:}$
> $$P((X,Y)\in D)=\iint_{D}f(x,y)dA.$$
> Since the probabilities can never be negative and must lie between $0$ and $1,$ the joint density function satisfies the following inequality and equation:
> $$f(x,y)\ge 0\;\text{and}\;\iint_{{R}^{2}}f(x,y)dA=1.$$

> **Definition.** The variables $X$ and $Y$ are said to be independent random variables if their joint density function is the product of their individual density functions:
> $$f(x,y)={f}_{1}(x){f}_{2}(y).$$

**Example 5.22.** *Application to Probability.* At Sydney’s Restaurant, customers must wait an average of $15$ minutes for a table. From the time they are seated until they have finished their meal requires an additional $40$ minutes, on average. What is the probability that a customer spends less than an hour and a half at the diner, assuming that waiting for a table and completing the meal are independent events?

**Solution.** Waiting times are mathematically modeled by exponential density functions, with $m$ being the average waiting time, as

$$f(t)=\begin{cases}0 & \text{if}\;t<0,\\\frac{1}{m}{e}^{-t\text{/}m} & \text{if}\;t\ge 0.\end{cases}$$

If $X$ and $Y$ are random variables for ‘waiting for a table’ and ‘completing the meal,’ then the probability density functions are, respectively,

$${f}_{1}(x)=\begin{cases}0 & \text{if}\;x<0,\\\frac{1}{15}{e}^{-x\text{/}15} & \text{if}\;x\ge 0.\end{cases}\;\text{and}\;{f}_{2}(y)=\begin{cases}0 & \text{if}\;y<0,\\\frac{1}{40}{e}^{-y\text{/}40} & \text{if}\;y\ge 0.\end{cases}$$

Clearly, the events are independent and hence the joint density function is the product of the individual functions

$$f(x,y)={f}_{1}(x){f}_{2}(y)=\begin{cases}0 & \text{if}\;x<0\;\text{or}\;y<0,\\\frac{1}{600}{e}^{-x\text{/}15}{e}^{-y\text{/}60} & \text{if}\;x,y\ge 0.\end{cases}$$

We want to find the probability that the combined time $X+Y$ is less than $90$ minutes. In terms of geometry, it means that the region $D$ is in the first quadrant bounded by the line $x+y=90$ (Figure 5.26).

![The region of integration for a joint probability density function.](images/CNX_Calc_Figure_15_02_016.jpg)

Hence, the probability that $(X,Y)$ is in the region $D$ is

$$P(X+Y\le 90)=P((X,Y)\in D)=\iint_{D}f(x,y)dA=\iint_{D}\frac{1}{600}{e}^{-x\text{/}15}{e}^{-y\text{/}40}dA.$$

Since $x+y=90$ is the same as $y=90-x,$ we have a region of Type I, so

$$\begin{matrix}D & = & \{(x,y)|0\le x\le 90,0\le y\le 90-x\},\\P(X+Y\le 90) & = & \begin{matrix}\frac{1}{600} & \int_{x=0}^{x=90}\int_{y=0}^{y=90-x}{e}^{-x\text{/}15}{e}^{-y\text{/}40}dy dx\end{matrix}\\ & = & \begin{matrix}\frac{1}{600} & \int_{x=0}^{x=90}\int_{y=0}^{y=90-x}{e}^{-(x\text{/}15+y\text{/}40)}dy dx=0.8328.\end{matrix}\end{matrix}$$

Thus, there is an $83.28\%$ chance that a customer spends less than an hour and a half at the restaurant.

Another important application in probability that can involve improper double integrals is the calculation of expected values. First we define this concept and then show an example of a calculation.

> **Definition.** In probability theory, we denote the expected values $E(X)$ and $E(Y),$ respectively, as the most likely outcomes of the events. The expected values $E(X)$ and $E(Y)$ are given by
> $$E(X)=\iint_{S}xf(x,y)dA\;\text{and}\;E(Y)=\iint_{S}yf(x,y)dA,$$
> where $S$ is the sample space of the random variables $X$ and $Y.$

**Example 5.23.** *Finding Expected Value.* Find the expected time for the events ‘waiting for a table’ and ‘completing the meal’ in Example 5.22.

**Solution.** Using the first quadrant of the rectangular coordinate plane as the sample space, we have improper integrals for $E(X)$ and $E(Y).$ The expected time for a table is

$$\begin{matrix}E(X) & =\iint_{S}x\frac{1}{600}{e}^{-x\text{/}15}{e}^{-y\text{/}40}dA=\frac{1}{600}\int_{x=0}^{x=\infty }\;\int_{y=0}^{y=\infty }x{e}^{-x\text{/}15}{e}^{-y\text{/}40}dA\\ & =\frac{1}{600}\lim_{(a,b)\to (\infty ,\infty )}\int_{x=0}^{x=a}\;\int_{y=0}^{y=b}x{e}^{-x\text{/}15}{e}^{-y\text{/}40}dx\;dy\\ & =\frac{1}{600}(\lim_{a\to \infty }\int_{x=0}^{x=a}x{e}^{-x\text{/}15}dx)(\lim_{b\to \infty }\int_{y=0}^{y=b}{e}^{-y\text{/}40}dy)\\ & =\frac{1}{600}({(\lim_{a\to \infty }(-15{e}^{-x\text{/}15}(x+15)))|}_{x=0}^{x=a})({(\lim_{b\to \infty }(-40{e}^{-y\text{/}40}))|}_{y=0}^{y=b})\\ & =\frac{1}{600}(\lim_{a\to \infty }(-15{e}^{-a\text{/}15}(x+15)+225))(\lim_{b\to \infty }(-40{e}^{-b\text{/}40}+40))\\ & =\frac{1}{600}(225)(40)\\ & =15.\end{matrix}$$

A similar calculation shows that $E(Y)=40.$ This means that the expected values of the two random events are the average waiting time and the average dining time, respectively.

**Checkpoint 5.16.** The joint density function for two random variables $X$ and $Y$ is given by

$$f(x,y)=\begin{matrix}\frac{1}{16250}({x}^{2}+{y}^{2}) & \text{if}\;0\le x\le 15,0\le y\le 10\\0 & \text{otherwise}\end{matrix}$$

Find the probability that $X$ is at most $10$ and $Y$ is at least $5.$

**Solution.** $\frac{11}{39}\approx 0.282$

**Hint.** Compute the probability $P(X\le 10,Y\ge 5)=\int_{x=-\infty }^{10}\;\int_{y=5}^{y=10}\frac{1}{6000}({x}^{2}+{y}^{2})dy\;dx.$

### Key Concepts

- A general bounded region $D$ on the plane is a region that can be enclosed inside a rectangular region. We can use this idea to define a double integral over a general bounded region.
- To evaluate an iterated integral of a function over a general nonrectangular region, we sketch the region and express it as a Type I or as a Type II region or as a union of several Type I or Type II regions that overlap only on their boundaries.
- We can use double integrals to find volumes, areas, and average values of a function over general regions, similarly to calculations over rectangular regions.
- We can use Fubini’s theorem for improper integrals to evaluate some types of improper integrals.

### Key Equations

|  |  |
|---|---|
| **Iterated integral over a Type I region** | $\iint_{D}f(x,y)dA=\iint_{D}f(x,y)dy\;dx=\int_{a}^{b}[\int_{{g}_{1}(x)}^{{g}_{2}(x)}f(x,y)dy]dx$ |
| **Iterated integral over a Type II region** | $\iint_{D}f(x,y)dA=\iint_{D}f(x,y)dx\;dy=\int_{c}^{d}[\int_{{h}_{1}(y)}^{{h}_{2}(y)}f(x,y)dx]dy$ |

### Exercises

In the following exercises, specify whether the region is of Type I or Type II.

**1.** The region $D$ bounded by $y={x}^{3},$ $y={x}^{3}+1,$ $x=0,$ and $x=1$ as given in the following figure.

![A region is bounded by y = 1 + x cubed, y = x cubed, x = 0, and x = 1.](images/CNX_Calc_Figure_15_02_201.jpg)

**2.** Find the average value of the function $f(x,y)=3xy$ on the region graphed in the previous exercise.

**Solution.** $\frac{27}{20}$

**3.** Find the area of the region $D$ given in the previous exercise.

**4.** The region $D$ bounded by $y=\sin  \;x,y=1+\sin  \;x,x=0,\;\text{and}\;x=\frac{pi}{2}$ as given in the following figure.

![A region is bounded by y = 1 + sin x, y = sin x, x = 0, and x = pi/2.](images/CNX_Calc_Figure_15_02_202.jpg)

**Solution.** Type I but not Type II

**5.** Find the average value of the function $f(x,y)=\cos  \;x$ on the region graphed in the previous exercise.

**6.** Find the area of the region $D$ given in the previous exercise.

**Solution.** $\frac{pi}{2}$

**7.** The region $D$ bounded by $x={y}^{2}-1$ and $x=\sqrt{1-{y}^{2}}$ as given in the following figure.

![A region is bounded by x = negative 1 + y squared and x = the square root of the quantity (1 minus y squared).](images/CNX_Calc_Figure_15_02_203.jpg)

**8.** Find the volume of the solid under the graph of the function $f(x,y)=xy+1$ and above the region in the figure in the previous exercise.

**Solution.** $\frac{1}{6}(8+3pi)$

**9.** The region $D$ bounded by $y=0,x=-10+y,\;\text{and}\;x=10-y$ as given in the following figure.

![A region is bounded by x = negative 10 + y, x = 10 minus y, and y = 0.](images/CNX_Calc_Figure_15_02_204.jpg)

**10.** Find the signed volume of the solid under the graph of the function $f(x,y)=x+y$ and above the region in the figure from the previous exercise.

**Solution.** $\frac{1000}{3}$

**11.** The region $D$ bounded by $y=0,x=y-1,$ $x=\frac{pi}{2}$ as given in the following figure.

![A region is bounded by x = pi/2, y = 0, and x = negative 1 + y.](images/CNX_Calc_Figure_15_02_205.jpg)

**12.** The region $D$ bounded by $y=0$ and $y={x}^{2}-1$ as given in the following figure.

![A region is bounded by y = 0 and y = negative 1 + x squared.](images/CNX_Calc_Figure_15_02_206.jpg)

**Solution.** Type I and Type II

**13.** Let $D$ be the region bounded by the curve $y=2-{x}^{2}$ and below the equations $y=x,y=-x,$ Explain why $D$ is neither of Type I nor II.

**14.** Let $D$ be the region bounded above by the curve of the equation $y=4-{x}^{2}$ and below by $y=\cos  x$ and the $x$-axis. Explain why $D$ is neither of Type I nor II.

**Solution.** The region $D$ is not of Type I: it does not lie between two vertical lines and the graphs of two continuous functions ${g}_{1}(x)$ and ${g}_{2}(x).$ The region $D$ is not of Type II: it does not lie between two horizontal lines and the graphs of two continuous functions ${h}_{1}(y)$ and ${h}_{2}(y).$

In the following exercises, evaluate the double integral $\iint_{D}f(x,y)dA$ over the region $D.$

**15.** $f(x,y)=2x+5y$ and $D=\{(x,y)|0\le x\le 1,{x}^{3}\le y\le {x}^{3}+1\}$

**16.** $f(x,y)=1$ and $D=\{(x,y)|0\le x\le \frac{pi}{2},\sin  \;x\le y\le 1+\sin  \;x\}$

**Solution.** $\frac{pi}{2}$

**17.** $f(x,y)=2$ and $D=\{(x,y)|0\le y\le 1,y-1\le x\le \arccos  \;y\}$

**18.** $f(x,y)=xy$ and $D=\{(x,y)|-1\le y\le 1,{y}^{2}-1\le x\le \sqrt{1-{y}^{2}}\}$

**Solution.** $0$

**19.** $f(x,y)=\sin  \;y$ and $D$ is the triangular region with vertices $(0,0),(0,3),\;\text{and}\;(3,0)$

**20.** $f(x,y)=-x+1$ and $D$ is the triangular region with vertices $(0,0),(0,2),\;\text{and}\;(2,2)$

**Solution.** $\frac{2}{3}$

Evaluate the iterated integrals.

**21.** $\int_{0}^{1}\;\int_{2x}^{3x}(x+{y}^{2})dy\;dx$

**22.** $\int_{0}^{1}\;\int_{2\sqrt{x}}^{2\sqrt{x}+1}(xy+1)dy\;dx$

**Solution.** $\frac{41}{20}$

**23.** $\int_{e}^{{e}^{2}}\;\int_{\ln  \;u}^{2}(v+\ln  \;u)dv\;du$

**24.** $\int_{1}^{2}\;\int_{-{u}^{2}-1}^{-u}(8uv)dv\;du$

**Solution.** $-63$

**25.** $\int_{0}^{1}\;\int_{-\sqrt{1-{y}^{2}}}^{\sqrt{1-{y}^{2}}}(2x+4{x}^{3})dx\;dy$

**26.** $\int_{0}^{1\text{/}2}\;\int_{-\sqrt{1-4{y}^{2}}}^{\sqrt{1-4{y}^{2}}}4dx\;dy$

**Solution.** $pi$

**27.** Let $D$ be the region in the first quadrant bounded by $y=1-{x}^{2},y=4-{x}^{2},$ and the $x$- and $y$-axes.

1. Show that $\iint_{D}x\;dA=\int_{0}^{1}\;\int_{1-{x}^{2}}^{4-{x}^{2}}x\;dy\;dx+\int_{1}^{2}\;\int_{0}^{4-{x}^{2}}x\;dy\;dx$ by dividing the region $D$ into two regions of Type I.
2. Evaluate the integral $\iint_{D}x\;dA.$

**28.** Let $D$ be the region bounded by $y=1,$ $y=x,$ $y=\ln  \;x,$ and the $x$-axis.

1. Show that $\iint_{D}y\;dA=\int_{0}^{1}\;\int_{0}^{x}y\;dy\;dx+\int_{1}^{e}\;\int_{\ln  \;x}^{1}y\;dy\;dx$ by dividing $D$ into two regions of Type I.
2. Evaluate the integral $\iint_{D}y\;dA.$

**Solution.** a. Answers may vary; b. $\frac{2}{3}$

**29.** 1. Show that $\iint_{D}{y}^{2}dA=\int_{-1}^{0}\;\int_{-x}^{2-{x}^{2}}{y}^{2}dy\;dx+\int_{0}^{1}\;\int_{x}^{2-{x}^{2}}{y}^{2}dy\;dx$ by dividing the region $D$ into two regions of Type I, where $D=\{(x,y)|y\ge x,y\ge -x,y\le 2-{x}^{2}\}.$
2. Evaluate the integral $\iint_{D}{y}^{2}dA.$

**30.** Let $D$ be the region bounded by $y={x}^{2},y=x+2,$ and $y=-x.$

1. Show that $\iint_{D}x\;dA=\int_{0}^{1}\;\int_{-y}^{\sqrt{y}}x\;dx\;dy+\int_{1}^{4}\;\int_{y-2}^{\sqrt{y}}x\;dx\;dy$ by dividing the region $D$ into two regions of Type II, where $D=\{(x,y)|y\ge {x}^{2},y\ge -x,y\le x+2\}.$
2. Evaluate the integral $\iint_{D}x\;dA.$

**Solution.** a. Answers may vary; b. $\frac{7}{3}$

**31.** The region $D$ bounded by $x=0,y={x}^{5}+1,$ and $y=3-{x}^{2}$ is shown in the following figure. Find the area $A(D)$ of the region $D.$

![A region is bounded by y = 1 + x to the fifth power, y = 3 minus x squared, and x = 0.](images/CNX_Calc_Figure_15_02_207.jpg)

**32.** The region $D$ bounded by $y=\cos  \;x,y=4+\cos  \;x,$ and $x=\pm \frac{pi}{3}$ is shown in the following figure. Find the area $A(D)$ of the region $D.$

![A region is bounded by y = cos x, y = 4 + cos x, x = negative 1, and x = 1.](images/CNX_Calc_Figure_15_02_208.jpg)

**Solution.** $\frac{8pi}{3}$

**33.** Find the area $A(D)$ of the region $D=\{(x,y)|y\ge 1-{x}^{2},y\le 4-{x}^{2},y\ge 0,x\ge 0\}.$

**34.** Let $D$ be the region bounded by $y=1,y=x,y=\ln  \;x,$ and the $x$-axis. Find the area $A(D)$ of the region $D.$

**Solution.** $e-\frac{3}{2}$

**35.** Find the average value of the function $f(x,y)=\sin  \;y$ on the triangular region with vertices $(0,0),(0,3),$ and $(3,0).$

**36.** Find the average value of the function $f(x,y)=-x+1$ on the triangular region with vertices $(0,0),(0,2),$ and $(2,2).$

**Solution.** $\frac{1}{3}$

In the following exercises, change the order of integration and evaluate the integral.

**37.** $\int_{-1}^{pi\text{/}2}\;\int_{0}^{x+1}\sin  \;x\;dy\;dx$

**38.** $\int_{0}^{1}\;\int_{x-1}^{1-x}x\;dy\;dx$

**Solution.** $\int_{0}^{1}\;\int_{x-1}^{1-x}x\;dy\;dx=\int_{-1}^{0}\;\int_{0}^{y+1}x\;dx\;dy+\int_{0}^{1}\;\int_{0}^{1-y}x\;dxdy=\frac{1}{3}$

**39.** $\int_{-1}^{0}\;\int_{-\sqrt{y+1}}^{\sqrt{y+1}}{y}^{2}dx\;dy$

**40.** $\int_{\text{-1}}^{1}\;\int_{-\sqrt{1-{y}^{2}}}^{\sqrt{1-{y}^{2}}}y\;dx\;dy$

**Solution.** $\int_{\text{-1}}^{1}\;\int_{-\sqrt{1-{y}^{2}}}^{\sqrt{1-{y}^{2}}}y\;dx\;dy=\int_{\text{-1}}^{1}\;\int_{-\sqrt{1-{x}^{2}}}^{\sqrt{1-{x}^{2}}}y\;dy\;dx=0$

**41.** The region $D$ is shown in the following figure. Evaluate the double integral $\iint_{D}({x}^{2}+y)dA$ by using the easier order of integration.

![A region is bounded by y = negative 4 + x squared and y = 4 minus x squared.](images/CNX_Calc_Figure_15_02_209.jpg)

**42.** The region $D$ is given in the following figure. Evaluate the double integral $\iint_{D}({x}^{2}-{y}^{2})dA$ by using the easier order of integration.

![A region is bounded by y to the fourth power = 1 minus x and y to the fourth power = 1 + x.](images/CNX_Calc_Figure_15_02_210.jpg)

**Solution.** $\iint_{D}({x}^{2}-{y}^{2})dA=\int_{-1}^{1}\;\int_{{y}^{4}-1}^{1-{y}^{4}}({x}^{2}-{y}^{2})dx\;dy=\frac{464}{4095}$

**43.** Find the volume of the solid under the surface $z=2x+{y}^{2}$ and above the region bounded by $y={x}^{5}$ and $y=x.$

**44.** Find the volume in the first octant of the solid under the plane $z=3x+y$ and above the region determined by $y={x}^{7}$ and $y=x.$

**Solution.** $\frac{4}{5}$

**45.** Find the volume of the solid under the plane $z=x-y$ and above the region bounded by $x=\tan  \;y,x=-\tan  \;y,$ and $x=1.$

**46.** Find the volume of the solid under the surface $z={x}^{3}$ and above the plane region bounded by $x=\sin  \;y,x=-\sin  \;y,$ and $x=1$

 for values of $y$ between $y=\frac{-\pi }{2}\;\text{and}\;y=\frac{\pi }{2}$

**Solution.** $\frac{5pi}{32}$

**47.** Let $g$ be a positive, increasing, and differentiable function on the interval $[a,b].$ Show that the volume of the solid under the surface $z=g\prime (x)$ and above the region bounded by $y=0,$ $y=g(x),$ $x=a,$ and $x=b$ is given by $\frac{1}{2}({g}^{2}(b)-{g}^{2}(a)).$

**48.** Let $g$ be a positive, increasing, and differentiable function on the interval $[a,b],$ and let $k$ be a positive real number. Show that the volume of the solid under the surface $z=g\prime (x)$ and above the region bounded by $y=g(x),y=g(x)+k,x=a,$ and $x=b$ is given by $k(g(b)-g(a)).$

**49.** Find the volume of the solid situated in the first octant and determined by the planes $z=2,$ $z=0,x+y=1,x=0,\;\text{and}\;y=0.$

**50.** Find the volume of the solid situated in the first octant and bounded by the planes $x+2y=1,$ $x=0,y=0,z=4,\;\text{and}\;z=0.$

**Solution.** $1$

**51.** Find the volume of the solid bounded by the planes $x+y=1,x-y=1,x=0,z=0,$ and $z=10.$

**52.** Find the volume of the solid bounded by the planes $x+y=1,x-y=1,x+y=-1,$ $x-y=-1,z=1\;\text{and}\;z=0.$

**Solution.** $2$

**53.** Let ${S}_{1}$ and ${S}_{2}$ be the solids situated in the first octant under the planes $x+y+z=1$ and $x+y+2z=1,$ respectively, and let $S$ be the solid situated between ${S}_{1},{S}_{2},x=0,\;\text{and}\;y=0.$

1. Find the volume of the solid ${S}_{1}.$
2. Find the volume of the solid ${S}_{2}.$
3. Find the volume of the solid $S$ by subtracting the volumes of the solids ${S}_{1}\;\text{and}\;{S}_{2}.$

**54.** Let ${S}_{1}\;\text{and}\;{S}_{2}$ be the solids situated in the first octant under the planes $2x+2y+z=2$ and $x+y+z=1,$ respectively, and let $S$ be the solid situated between ${S}_{1},{S}_{2},x=0,\;\text{and}\;y=0.$

1. Find the volume of the solid ${S}_{1}.$
2. Find the volume of the solid ${S}_{2}.$
3. Find the volume of the solid $S$ by subtracting the volumes of the solids ${S}_{1}\;\text{and}\;{S}_{2}.$

**Solution.** a. $\frac{1}{3};$ b. $\frac{1}{6};$ c. $\frac{1}{6}$

**55.** Let ${S}_{1}\;\text{and}\;{S}_{2}$ be the solids situated in the first octant under the plane $x+y+z=2$ and under the sphere ${x}^{2}+{y}^{2}+{z}^{2}=4,$ respectively. If the volume of the solid ${S}_{2}$ is $\frac{4pi}{3},$ determine the volume of the solid $S$ situated between ${S}_{1}$ and ${S}_{2}$ by subtracting the volumes of these solids.

**56.** Consider the plane $x + y + z = 2$ and the cylinder ${x}^{2} + {y}^{2} =  4$in the first octant.

1. Find the volume under the plane.
2. Find the volume inside the cylinder under the plane $z = 2$.
3. Find the volume above the plane, inside the cylinder, and below the plane $z = 2$.

**Solution.** a. $\frac{4}{3};$ b. $2pi;$ c. $\frac{6pi-4}{3}$

**57.** **[T]** The following figure shows the region $D$ bounded by the curves $y=\sin  \;x,$ $x=0,$ and $y={x}^{4}.$ Use a graphing calculator or CAS to find the $x$-coordinates of the intersection points of the curves and to determine the area of the region $D.$ Round your answers to six decimal places.

![A region is bounded by y = sin x, y = x to the fourth power, and x = 0.](images/CNX_Calc_Figure_15_02_211.jpg)

**58.** **[T]** The region $D$ bounded by the curves $y=\cos  \;x,x=0,\;\text{and}\;y={x}^{3}$ is shown in the following figure. Use a graphing calculator or CAS to find the *x*-coordinates of the intersection points of the curves and to determine the area of the region $D.$ Round your answers to six decimal places.

![A region is bounded by y = cos x, y = x cubed, and x = 0.](images/CNX_Calc_Figure_15_02_212.jpg)

**Solution.** $0\;\text{and}\;0.865474;$ $A(D)=0.621135$

**59.** Suppose that $(X,Y)$ is the outcome of an experiment that must occur in a particular region $S$ in the $xy$-plane. In this context, the region $S$ is called the sample space of the experiment and $X\;\text{and}\;Y$ are random variables. If $D$ is a region included in $S,$ then the probability of $(X,Y)$ being in $D$ is defined as $P[(X,Y)\in D]=\iint_{D}p(x,y)dx\;dy,$ where $p(x,y)$ is the joint probability density of the experiment. Here, $p(x,y)$ is a nonnegative function for which $\iint_{S}p(x,y)dx\;dy=1.$ Assume that a point $(X,Y)$ is chosen arbitrarily in the square $[0,3]\;\times \;[0,3]$ with the probability density

$p(x,y)=\begin{cases}\frac{1}{9} & (x,y)\in [0,3]\;\times \;[0,3],\\0 & \text{otherwise}\text{.}\end{cases}$

Find the probability that the point $(X,Y)$ is inside the unit square and interpret the result.

**60.** Consider $X\;\text{and}\;Y$ two random variables of probability densities ${p}_{1}(x)$ and ${p}_{2}(y),$ respectively. The random variables $X\;\text{and}\;Y$ are said to be independent if their joint density function is given by $p(x,y)={p}_{1}(x){p}_{2}(y).$ At a drive-thru restaurant, customers spend, on average, $3$ minutes placing their orders and an additional $5$ minutes paying for and picking up their meals. Assume that placing the order and paying for/picking up the meal are two independent events $X$ and $Y.$ If the waiting times are modeled by the exponential probability densities

$\begin{matrix}{p}_{1}(x)=\begin{cases}\frac{1}{3}{e}^{-x\text{/}3} & x\ge 0,\\0 & \text{otherwise,}\end{cases} &  &  & \text{and} &  &  & {p}_{2}(y)=\begin{cases}\frac{1}{5}{e}^{-y\text{/}5} & y\ge 0,\\0 & \text{otherwise,}\end{cases}\end{matrix}$

respectively, the probability that a customer will spend less than 6 minutes in the drive-thru line is given by $P[X+Y\le 6]=\iint_{D}p(x,y)dx\;dy,$ where $D=\{(x,y)\}|x\ge 0,y\ge 0,x+y\le 6\}.$ Find $P[X+Y\le 6]$ and interpret the result.

**Solution.** $P[X+Y\le 6]=1+\frac{3}{2{e}^{2}}-\frac{5}{{e}^{6\text{/}5}}\approx 0.45;$ there is a $45\%$ chance that a customer will spend $6$ minutes in the drive-thru line.

**61.** **[T]** The Reuleaux triangle consists of an equilateral triangle and three regions, each of them bounded by a side of the triangle and an arc of a circle of radius *s* centered at the opposite vertex of the triangle. Show that the area of the Reuleaux triangle in the following figure of side length $s$ is $\frac{{s}^{2}}{2}(pi-\sqrt{3}).$

![An equilateral triangle with additional regions consisting of three arcs of a circle with radius equal to the length of the side of the triangle. These arcs connect two adjacent vertices, and the radius is taken from the opposite vertex.](images/CNX_Calc_Figure_15_02_213.jpg)

**62.** **[T]** Show that the area of the lunes of Alhazen, the two blue lunes in the following figure, is the same as the area of the right triangle *ABC*. The outer boundaries of the lunes are semicircles of diameters $AB\;\text{and}\;BC,$ respectively, and the inner boundaries are formed by the circumcircle of the triangle $ABC.$

![A right triangle with points A, B, and C. Point B has the right angle. There are two lunes drawn from A to B and from B to C with outer diameters AB and AC, respectively, and with the inner boundaries formed by the circumcircle of the triangle ABC.](images/CNX_Calc_Figure_15_02_214.jpg)

### Key Terms

- **improper double integral** — a double integral over an unbounded region or of an unbounded function
- **Type I** — a region $D$ in the $xy$-plane is Type I if it lies between two vertical lines and the graphs of two continuous functions ${g}_{1}(x)$ and ${g}_{2}(x)$
- **Type II** — a region $D$ in the $xy$-plane is Type II if it lies between two horizontal lines and the graphs of two continuous functions ${h}_{1}(y)\;\text{and}\;{h}_{2}(y)$


## 5.3. Double Integrals in Polar Coordinates


**Learning Objectives.**

- Recognize the format of a double integral over a polar rectangular region.
- Evaluate a double integral in polar coordinates by using an iterated integral.
- Recognize the format of a double integral over a general polar region.
- Use double integrals in polar coordinates to calculate areas and volumes.

Double integrals are sometimes much easier to evaluate if we change rectangular coordinates to polar coordinates. However, before we describe how to make this change, we need to establish the concept of a double integral in a polar rectangular region.

### Polar Rectangular Regions of Integration

When we defined the double integral for a continuous function in rectangular coordinates—say, $g$ over a region $R$ in the $xy$-plane—we divided $R$ into subrectangles with sides parallel to the coordinate axes. These sides have either constant $x$-values and/or constant $y$-values. In polar coordinates, the shape we work with is a *polar rectangle*, whose sides have constant $r$-values and/or constant $theta$-values. This means we can describe a polar rectangle as in Figure 5.27(a), with $R=\{(r,theta)|a\le r\le b,alpha\le theta\le beta\}.$

In this section, we are looking to integrate over polar rectangles. Consider a function $f(r,theta)$ over a polar rectangle $R.$ We divide the interval $[a,b]$ into $m$ subintervals $[{r}_{i-1},{r}_{i}]$ of length $\Delta r=(b-a)\text{/}m$ and divide the interval $[alpha,beta]$ into $n$ subintervals $[{theta}_{j-1},{theta}_{j}]$ of width $\Delta theta=(beta-alpha)\text{/}n.$ This means that the circles $r={r}_{i}$ and rays $theta={theta}_{j}$ for $1\le i\le m$ and $1\le j\le n$ divide the polar rectangle $R$ into smaller polar subrectangles ${R}_{ij}$ (Figure 5.27(b)).

![(a) A polar rectangle $R$ (b) divided into subrectangles ${R}_{ij}.$ (c) Close-up of a subrectangle.](images/CNX_Calc_Figure_15_03_001.jpg)

As before, we need to find the area $\Delta A$ of the polar subrectangle ${R}_{ij}$ and the “polar” volume of the thin box above ${R}_{ij}.$ Recall that, in a circle of radius $r,$ the length $s$ of an arc subtended by a central angle of $theta$ radians is $s=rtheta.$ Notice that the polar rectangle ${R}_{ij}$ looks a lot like a trapezoid with parallel sides ${r}_{i-1}\Delta theta$ and ${r}_{i}\Delta theta$ and with a width $\Delta r.$ Hence the area of the polar subrectangle ${R}_{ij}$ is

$$\Delta A=\frac{1}{2}\Delta r({r}_{i-1}\Delta theta+{r}_{i}\Delta theta).$$

Simplifying and letting ${r}_{ij}^{*}=\frac{1}{2}({r}_{i-1}+{r}_{i}),$ we have $\Delta A={r}_{ij}^{*}\Delta r\Delta theta.$ Therefore, the polar volume of the thin box above ${R}_{ij}$ (Figure 5.28) is

$$f({r}_{ij}^{*},{theta}_{ij}^{*})\Delta A=f({r}_{ij}^{*},{theta}_{ij}^{*}){r}_{ij}^{*}\Delta r\Delta theta.$$

![Finding the volume of the thin box above polar rectangle ${R}_{ij}.$](images/CNX_Calc_Figure_15_03_002.jpg)

Using the same idea for all the subrectangles and summing the volumes of the rectangular boxes, we obtain a double Riemann sum as

$$\sum_{i=1}^{m}\sum_{j=1}^{n}f({r}_{ij}^{*},{theta}_{ij}^{*}){r}_{ij}^{*}\Delta r\Delta theta.$$

As we have seen before, we obtain a better approximation to the polar volume of the solid above the region $R$ when we let $m$ and $n$ become larger. Hence, we define the polar volume as the limit of the double Riemann sum,

$$V=\lim_{m,n\to \infty }\sum_{i=1}^{m}\sum_{j=1}^{n}f({r}_{ij}^{*},{theta}_{ij}^{*}){r}_{ij}^{*}\Delta r\Delta theta.$$

This becomes the expression for the double integral.

> **Definition.** The double integral of the function $f(r,theta)$ over the polar rectangular region $R$ in the $rtheta$-plane is defined as
> $$\iint_{R}f(r,theta)dA=\lim_{m,n\to \infty }\sum_{i=1}^{m}\sum_{j=1}^{n}f({r}_{ij}^{*},{theta}_{ij}^{*})\Delta A=\lim_{m,n\to \infty }\sum_{i=1}^{m}\sum_{j=1}^{n}f({r}_{ij}^{*},{theta}_{ij}^{*}){r}_{ij}^{*}\Delta r\Delta theta.$$

Again, just as in Double Integrals over Rectangular Regions, the double integral over a polar rectangular region can be expressed as an iterated integral in polar coordinates. Hence,

$$\iint_{R}f(r,theta)dA=\iint_{R}f(r,theta)r\;dr\;dtheta=\int_{theta=alpha}^{theta=beta}\;\int_{r=a}^{r=b}f(r,theta)r\;dr\;dtheta.$$

Notice that the expression for $dA$ is replaced by $r\;dr\;dtheta$ when working in polar coordinates. Another way to look at the polar double integral is to change the double integral in rectangular coordinates by substitution. When the function $f$ is given in terms of $x$ and $y,$ using $x=r\;\cos  \;theta,y=r\;\sin  \;theta,\;\text{and}\;dA=r\;dr\;dtheta$ changes it to

$$\iint_{R}f(x,y)dA=\iint_{R}f(r\;\cos  \;theta,r\;\sin  \;theta)r\;dr\;dtheta.$$

Note that all the properties listed in Double Integrals over Rectangular Regions for the double integral in rectangular coordinates hold true for the double integral in polar coordinates as well, so we can use them without hesitation.

**Example 5.24.** *Sketching a Polar Rectangular Region.* Sketch the polar rectangular region $R=\{(r,theta)|1\le r\le 3,0\le theta\le pi\}.$

**Solution.** As we can see from Figure 5.29, $r=1$ and $r=3$ are circles of radius $1\;\text{and}\;3$ and $0\le theta\le pi$ covers the entire top half of the plane. Hence the region $R$ looks like a semicircular band.

![The polar region $\text{R}$ lies between two semicircles.](images/CNX_Calc_Figure_15_03_003.jpg)

Now that we have sketched a polar rectangular region, let us demonstrate how to evaluate a double integral over this region by using polar coordinates.

**Example 5.25.** *Evaluating a Double Integral over a Polar Rectangular Region.* Evaluate the integral $\iint_{R}3x\;dA$ over the region $R=\{(r,theta)|1\le r\le 2,0\le theta\le pi\}.$

**Solution.** First we sketch a figure similar to Figure 5.29 but with outer radius $2.$ From the figure we can see that we have

$$\begin{matrix}\iint_{R}3x\;dA & =\int_{theta=0}^{theta=pi}\;\int_{r=1}^{r=2}3r\;\cos  \;thetar\;dr\;dtheta &  &  & \begin{matrix}\text{Use an iterated integral with correct limits}\\\text{of integration.}\end{matrix}\\ & =\int_{theta=0}^{theta=pi}\cos  \;theta[{{r}^{3}|}_{r=1}^{r=2}]dtheta &  &  & \text{Integrate first with respect to}\;r.\\ & =\int_{theta=0}^{theta=pi}7\;\cos  \;theta\;dtheta={7\;\sin  \;theta|}_{theta=0}^{theta=pi}=0. &  &  & \end{matrix}$$

**Checkpoint 5.17.** Sketch the region $R=\{(r,theta)|1\le r\le 2,-\frac{pi}{2}\le theta\le \frac{pi}{2}\},$ and evaluate $\iint_{R}x\;dA.$

**Solution.** $\frac{14}{3}$

**Hint.** Follow the steps in Example 5.25.

**Example 5.26.** *Evaluating a Double Integral by Converting from Rectangular Coordinates.* Evaluate the integral $\iint_{R}(1-{x}^{2}-{y}^{2})dA$ where $R$ is the unit disk on the $xy$-plane.

**Solution.** The region $R$ is a unit disk, so we can describe it as $R=\{(r,theta)|0\le r\le 1,0\le theta\le 2pi\}.$

Using the conversion $x=r\;\cos  \;theta,y=r\;\sin  \;theta,$ and $dA=r\;dr\;dtheta,$ we have

$$\begin{matrix}\iint_{R}(1-{x}^{2}-{y}^{2})dA & =\int_{0}^{2pi}\;\int_{0}^{1}(1-{r}^{2})r\;dr\;dtheta=\int_{0}^{2pi}\;\int_{0}^{1}(r-{r}^{3})dr\;dtheta\\ & =\int_{0}^{2pi}{[\frac{{r}^{2}}{2}-\frac{{r}^{4}}{4}]}_{0}^{1}dtheta=\int_{0}^{2pi}\frac{1}{4}dtheta=\frac{pi}{2}.\end{matrix}$$

**Example 5.27.** *Evaluating a Double Integral by Converting from Rectangular Coordinates.* Evaluate the integral $\iint_{R}(x+y)dA$ where $R=\{(x,y)|1\le {x}^{2}+{y}^{2}\le 4,x\le 0\}.$

**Solution.** We can see that $R$ is an annular region that can be converted to polar coordinates and described as $R=\{(r,theta)|1\le r\le 2,\frac{pi}{2}\le theta\le \frac{3pi}{2}\}$ (see the following graph).

![The annular region of integration $R.$](images/CNX_Calc_Figure_15_03_004.jpg)

Hence, using the conversion $x=r\;\cos  \;theta,y=r\;\sin  \;theta,$ and $dA=r\;dr\;dtheta,$ we have

$$\begin{matrix}\iint_{R}(x+y)dA & =\int_{theta=pi\text{/}2}^{theta=3pi\text{/}2}\;\int_{r=1}^{r=2}(r\;\cos  \;theta+r\;\sin  \;theta)r\;dr\;dtheta\\ & =(\int_{r=1}^{r=2}{r}^{2}dr)(\int_{pi\text{/}2}^{3pi\text{/}2}(\cos  \;theta+\sin  \;theta)dtheta)\\ & ={[\frac{{r}^{3}}{3}]}_{1}^{2}{[\sin  \;theta-\cos  \;theta]|}_{pi\text{/}2}^{3pi\text{/}2}\\ & =-\frac{14}{3}.\end{matrix}$$

**Checkpoint 5.18.** Evaluate the integral $\iint_{R}(4-{x}^{2}-{y}^{2})dA$ where $R$ is the circle of radius $2$ on the $xy$-plane.

**Solution.** $8pi$

**Hint.** Follow the steps in the previous example.

### General Polar Regions of Integration

To evaluate the double integral of a continuous function by iterated integrals over general polar regions, we consider two types of regions, analogous to Type I and Type II as discussed for rectangular coordinates in Double Integrals over General Regions. It is more common to write polar equations as $r=f(theta)$ than $theta=f(r),$ so we describe a general polar region as $D=\{(r,theta)|alpha\le theta\le beta,{h}_{1}(theta)\le r\le {h}_{2}(theta)\}$ (see the following figure).

![A general polar region between $alpha\le theta\le beta$ and ${h}_{1}(theta)\le r\le {h}_{2}(theta).$](images/CNX_Calc_Figure_15_03_005.jpg)

> **Double Integrals over General Polar Regions.** If $f(r,theta)$ is continuous on a general polar region $D$ as described above, then
> $$\iint_{D}f(r,theta)r\;dr\;dtheta=\int_{theta=alpha}^{theta=beta}\;\int_{r={h}_{1}(theta)}^{r={h}_{2}(theta)}f(r,theta)r\;dr\;dtheta$$

**Example 5.28.** *Evaluating a Double Integral over a General Polar Region.* Evaluate the integral $\iint_{D}{r}^{2} \cdot   \sin  theta \cdot   r\;dr\;dtheta$ where $D$ is the region bounded by the polar axis and the upper half of the cardioid $r=1+\cos  \;theta.$

**Solution.** We can describe the region $D$ as $\{(r,theta)|0\le theta\le pi,0\le r\le 1+\cos  \;theta\}$ as shown in the following figure.

![The region $D$ is the top half of a cardioid.](images/CNX_Calc_Figure_15_03_006.jpg)

Hence, we have

$$\begin{matrix}\iint_{D}{r}^{2} \cdot   \sin  theta \cdot   r\;dr\;dtheta & =\int_{theta=0}^{theta=pi}\;\int_{r=0}^{r=1+\cos  theta}{r}^{3}  \cdot   \sin  theta\;dr\;dtheta\\ & =\frac{1}{4}\int_{theta=0}^{theta=pi}{[{r}^{4}]}_{r=0}^{r=1+\cos  \;theta}\sin  \;theta\;dtheta\\ & =\frac{1}{4}\int_{theta=0}^{theta=pi}{(1+\cos  \;theta)}^{4}\sin  \;theta\;dtheta\\ & =-\frac{1}{4}{[\frac{{(1+\cos  \;theta)}^{5}}{5}]}_{0}^{pi}=\frac{8}{5}.\end{matrix}$$

**Checkpoint 5.19.** Evaluate the integral

$$\iint_{D}{r}^{2}{\sin  }^{2}\left( 2theta \right)r\;dr\;dtheta\;\text{where}\;D=\{(r,theta)|-\frac{\mathrm{π}}{4}\le theta\le \frac{\mathrm{π}}{4}, 0\le r\le 2\sqrt{\cos  \;2theta}\}.$$

**Solution.** $pi\text{/}4$

**Hint.** Graph the region and follow the steps in the previous example.

### Polar Areas and Volumes

As in rectangular coordinates, if a solid $S$ is bounded by the surface $z=f(r,theta),$ as well as by the surfaces $r=a,r=b,theta=alpha,$ and $theta=beta,$ we can find the volume $V$ of $S$ by double integration, as

$$V=\iint_{R}f(r,theta)r\;dr\;dtheta=\int_{theta=alpha}^{theta=beta}\;\int_{r=a}^{r=b}f(r,theta)r\;dr\;dtheta.$$

If the base of the solid can be described as $D=\{(r,theta)|alpha\le theta\le beta,{h}_{1}(theta)\le r\le {h}_{2}(theta)\},$ then the double integral for the volume becomes

$$V=\iint_{D}f(r,theta)r\;dr\;dtheta=\int_{theta=alpha}^{theta=beta}\;\int_{r={h}_{1}(theta)}^{r={h}_{2}(theta)}f(r,theta)r\;dr\;dtheta.$$

We illustrate this idea with some examples.

**Example 5.29.** *Finding a Volume Using a Double Integral.* Find the volume of the solid that lies under the paraboloid $z=1-{x}^{2}-{y}^{2}$ and above the unit disk on the $xy$-plane (see the following figure).

![The paraboloid $z=1-{x}^{2}-{y}^{2}$.](images/CNX_Calc_Figure_15_03_007.jpg)

**Solution.** By the method of double integration, we can see that the volume is the iterated integral of the form $\iint_{R}(1-{x}^{2}-{y}^{2})dA$ where $R=\{(r,theta)|0\le r\le 1,0\le theta\le 2pi\}.$

This integration was shown before in Example 5.26, so the volume is $\frac{pi}{2}$ cubic units.

**Example 5.30.** *Finding a Volume Using Double Integration.* Find the volume of the solid that lies under the paraboloid $z=4-{x}^{2}-{y}^{2}$ and above the disk ${(x-1)}^{2}+{y}^{2}=1$ on the $xy$-plane. See the paraboloid in Figure 5.34 intersecting the cylinder ${(x-1)}^{2}+{y}^{2}=1$ above the $xy$-plane.

![Finding the volume of a solid with a paraboloid cap and a circular base.](images/CNX_Calc_Figure_15_03_008.jpg)

**Solution.** First change the disk ${(x-1)}^{2}+{y}^{2}=1$ to polar coordinates. Expanding the square term, we have ${x}^{2}-2x+1+{y}^{2}=1.$ Then simplify to get ${x}^{2}+{y}^{2}=2x,$ which in polar coordinates becomes ${r}^{2}=2r\;\cos  \;theta$ and then either $r=0$ or $r=2\;\cos  \;theta.$ Similarly, the equation of the paraboloid changes to $z=4-{r}^{2}.$ Therefore we can describe the disk ${(x-1)}^{2}+{y}^{2}=1$ on the $xy$-plane as the region

$$D=\{(r,theta)|-\frac{pi}{2}\le theta\le \frac{pi}{2},0\le r\le 2\;\cos  \;theta\}.$$

Hence the volume of the solid below the paraboloid $z=4-{x}^{2}-{y}^{2}$ and above $r=2\;\cos  \;theta$ is

$$\begin{matrix}V & =\iint_{D}f(r,theta)r\;dr\;dtheta=\int_{theta=-\frac{pi}{2}}^{theta=\frac{pi}{2}}\;\int_{r=0}^{r=2\;\cos  \;theta}(4-{r}^{2})r\;dr\;dtheta\\ & =\int_{theta=-\frac{pi}{2}}^{theta=\frac{pi}{2}}[4\frac{{r}^{2}}{2}-{\frac{{r}^{4}}{4}|}_{0}^{2\;\cos  \;theta}]dtheta\\ & =\int_{-\frac{pi}{2}}^{\frac{pi}{2}}[8\;{\cos  }^{2}theta-4\;{\cos  }^{4}theta]dtheta={[\frac{5}{2}theta+\sin  \;\text{2}theta-\frac{1}{8}\sin  \;\text{4}theta]}_{-\frac{pi}{2}}^{\frac{pi}{2}}=\frac{5}{2}pi.\end{matrix}$$

Notice in the next example that integration is not always easy with polar coordinates. Complexity of integration depends on the function and also on the region over which we need to perform the integration. If the region has a more natural expression in polar coordinates or if $f$ has a simpler antiderivative in polar coordinates, then the change in polar coordinates is appropriate; otherwise, use rectangular coordinates.

**Example 5.31.** *Finding a Volume Using a Double Integral.* Find the volume of the region that lies under the paraboloid $z={x}^{2}+{y}^{2}$ and above the triangle enclosed by the lines $y=x,x=0,$ and $x+y=2$ in the $xy$-plane (Figure 5.35).

**Solution.** First examine the region over which we need to set up the double integral and the accompanying paraboloid.

![Finding the volume of a solid under a paraboloid and above a given triangle.](images/CNX_Calc_Figure_15_03_009.jpg)

The region $D$ is $\{(x,y)|0\le x\le 1,x\le y\le 2-x\}.$ Converting the lines $y=x,x=0,$ and $x+y=2$ in the $xy$-plane to functions of $r$ and $theta,$ we have $theta=pi\text{/}4,$ $theta=pi\text{/}2,$ and $r=2\text{/}(\cos  \;theta+\sin  \;theta),$ respectively. Graphing the region on the $xy$-plane, we see that it looks like $D=\{(r,theta)|pi\text{/}4\le theta\le pi\text{/}2,0\le r\le 2\text{/}(\cos  \;theta+\sin  \;theta)\}.$ Now converting the equation of the surface gives $z={x}^{2}+{y}^{2}={r}^{2}.$ Therefore, the volume of the solid is given by the double integral

$$\begin{matrix}V & =\iint_{D}f(r,theta)r\;dr\;dtheta=\int_{theta=pi\text{/}4}^{theta=pi\text{/}2}\;\int_{r=0}^{r=2\text{/}(\cos  \;theta+\sin  \;theta)}{r}^{2}r\;dr\;dtheta={\int_{pi\text{/}4}^{pi\text{/}2}[\frac{{r}^{4}}{4}]}_{0}^{2\text{/}(\cos  \;theta+\sin  \;theta)}dtheta\\ & =\frac{1}{4}{\int_{pi\text{/}4}^{pi\text{/}2}(\frac{2}{\cos  \;theta+\sin  \;theta})}^{4}dtheta=\frac{16}{4}{\int_{pi\text{/}4}^{pi\text{/}2}(\frac{1}{\cos  \;theta+\sin  \;theta})}^{4}dtheta=4{\int_{pi\text{/}4}^{pi\text{/}2}(\frac{1}{\cos  \;theta+\sin  \;theta})}^{4}dtheta.\end{matrix}$$

As you can see, this integral is very complicated. So, we can instead evaluate this double integral in rectangular coordinates as

$$V=\int_{0}^{1}\;\int_{x}^{2-x}({x}^{2}+{y}^{2})dy\;dx.$$

Evaluating gives

$$\begin{matrix}V & =\int_{0}^{1}\;\int_{x}^{2-x}({x}^{2}+{y}^{2})dy\;dx={\int_{0}^{1}[{x}^{2}y+\frac{{y}^{3}}{3}]|}_{x}^{2-x}dx\\ & =\int_{0}^{1}\frac{8}{3}-4x+4{x}^{2}-\frac{8{x}^{3}}{3}dx\\ & ={[\frac{8x}{3}-2{x}^{2}+\frac{4{x}^{3}}{3}-\frac{2{x}^{4}}{3}]|}_{0}^{1}=\frac{4}{3}.\end{matrix}$$

To answer the question of how the formulas for the volumes of different standard solids such as a sphere, a cone, or a cylinder are found, we want to demonstrate an example and find the volume of an arbitrary cone.

**Example 5.32.** *Finding a Volume Using a Double Integral.* Use polar coordinates to find the volume inside the cone $z=2-\sqrt{{x}^{2}+{y}^{2}}$ and above the $xy\text{-plane}\text{.}$

**Solution.** The region $D$ for the integration is the base of the cone, which appears to be a circle on the $xy\text{-plane}$ (see the following figure).

![Finding the volume of a solid inside the cone and above the $xy$-plane.](images/CNX_Calc_Figure_15_03_010.jpg)

We find an equation of the circle by setting $z=0\text{:}$

$$\begin{matrix}0 & = & 2-\sqrt{{x}^{2}+{y}^{2}}\\2 & = & \sqrt{{x}^{2}+{y}^{2}}\\{x}^{2}+{y}^{2} & = & 4.\end{matrix}$$

This means the radius of the circle is $2,$ so for the integration we have $0\le theta\le 2pi$ and $0\le r\le 2.$ Substituting $x=r\;\cos  \;theta$ and $y=r\;\sin  \;theta$ in the equation $z=2-\sqrt{{x}^{2}+{y}^{2}}$ we have $z=2-r.$ Therefore, the volume of the cone is

$\int_{theta=0}^{theta=2pi}\;\int_{r=0}^{r=2}(2-r)r\;dr\;dtheta=2pi\frac{4}{3}=\frac{8pi}{3}$ cubic units.

**Analysis.** Note that if we were to find the volume of an arbitrary cone with radius $a$ units and height $h$ units, then the equation of the cone would be $z=h-\frac{h}{a}\sqrt{{x}^{2}+{y}^{2}}.$

We can still use Figure 5.36 and set up the integral as $\int_{theta=0}^{theta=2pi}\;\int_{r=0}^{r=a}(h-\frac{h}{a}r)r\;dr\;dtheta.$

Evaluating the integral, we get $\frac{1}{3}pi{a}^{2}h.$

**Checkpoint 5.20.** Use polar coordinates to find an iterated integral for finding the volume of the solid enclosed by the paraboloids $z={x}^{2}+{y}^{2}$ and $z=16-{x}^{2}-{y}^{2}.$

**Solution.** $V=\int_{0}^{2pi}\;\int_{0}^{2\sqrt{2}}(16-2{r}^{2})r\;dr\;dtheta=64pi$ cubic units

**Hint.** Sketching the graphs can help.

As with rectangular coordinates, we can also use polar coordinates to find areas of certain regions using a double integral. As before, we need to understand the region whose area we want to compute. Sketching a graph and identifying the region can be helpful to realize the limits of integration. Generally, the area formula in double integration will look like

$$\text{Area}\;A=\int_{alpha}^{beta}\;\int_{{h}_{1}(theta)}^{{h}_{2}(theta)}1r\;dr\;dtheta.$$

**Example 5.33.** *Finding an Area Using a Double Integral in Polar Coordinates.* Evaluate the area bounded by the curve $r=\cos  \;4theta.$

**Solution.** Sketching the graph of the function $r=\cos  \;4theta$ reveals that it is a polar rose with eight petals (see the following figure).

![Finding the area of a polar rose with eight petals.](images/CNX_Calc_Figure_15_03_011.jpg)

Using symmetry, we can see that we need to find the area of one petal and then multiply it by $8.$ Notice that the values of $theta$ for which the graph passes through the origin are the zeros of the function $\cos  \;4theta,$ and these are odd multiples of $pi\text{/}8.$ Thus, one of the petals corresponds to the values of $theta$ in the interval $[-pi\text{/}8,pi\text{/}8].$ Therefore, the area bounded by the curve $r=\cos  \;4theta$ is

$$\begin{matrix}A & =8\int_{theta=-pi\text{/}8}^{theta=pi\text{/}8}\;\int_{r=0}^{r=\cos  \;4theta}1r\;dr\;dtheta\\ & =8\int_{-pi\text{/}8}^{pi\text{/}8}[\frac{1}{2}{{r}^{2}|}_{0}^{\cos  \;4theta}]dtheta=8\int_{-pi\text{/}8}^{pi\text{/}8}\frac{1}{2}{\cos  }^{2}4theta\;dtheta=8[\frac{1}{4}theta+{\frac{1}{16}\sin  \;4theta\;\cos  \;4theta|}_{-pi\text{/}8}^{pi\text{/}8}]=8[\frac{pi}{16}]=\frac{pi}{2}.\end{matrix}$$

**Example 5.34.** *Finding Area Between Two Polar Curves.* Find the area enclosed by the circle $r=3\;\cos  \;theta$ and the cardioid $r=1+\cos  \;theta.$

**Solution.** First and foremost, sketch the graphs of the region (Figure 5.38).

![Finding the area enclosed by both a circle and a cardioid.](images/CNX_Calc_Figure_15_03_012.jpg)

We can from see the symmetry of the graph that we need to find the points of intersection. Setting the two equations equal to each other gives

$$3\;\cos  \;theta=1+\cos  \;theta.$$

One of the points of intersection is $theta=pi\text{/}3.$ The area above the polar axis consists of two parts, with one part defined by the cardioid from $theta=0$ to $theta=pi\text{/}3$ and the other part defined by the circle from $theta=pi\text{/}3$ to $theta=pi\text{/}2.$ By symmetry, the total area is twice the area above the polar axis. Thus, we have

$$A=2[\int_{theta=0}^{theta=pi\text{/}3}\;\int_{r=0}^{r=1+\cos  \;theta}1r\;dr\;dtheta+\int_{theta=pi\text{/}3}^{theta=pi\text{/}2}\;\int_{r=0}^{r=3\;\cos  \;theta}1r\;dr\;dtheta].$$

Evaluating each piece separately, we find that the area is

$$A=2(\frac{1}{4}pi+\frac{9}{16}\sqrt{3}+\frac{3}{8}pi-\frac{9}{16}\sqrt{3})=2(\frac{5}{8}pi)=\frac{5}{4}pi\;\text{square units}\text{.}$$

**Checkpoint 5.21.** Find the area enclosed inside the cardioid $r=3-3\;\sin  \;theta$ and outside the cardioid $r=1+\sin  \;theta.$

**Solution.** $A=2\int_{-pi\text{/}2}^{pi\text{/}6}\;\int_{1+\sin  \;theta}^{3-3\;\sin  \;theta}r\;dr\;dtheta=8pi+9\sqrt{3}$

**Hint.** Sketch the graph, and solve for the points of intersection.

**Example 5.35.** *Evaluating an Improper Double Integral in Polar Coordinates.* Evaluate the integral $\iint_{{ℝ}^{2}}{e}^{-10({x}^{2}+{y}^{2})}dx\;dy.$

**Solution.** This is an improper integral because we are integrating over an unbounded region ${ℝ}^{2}.$ In polar coordinates, the entire plane ${ℝ}^{2}$ can be seen as $0\le theta\le 2pi,$ $0\le r<\infty .$

Using the changes of variables from rectangular coordinates to polar coordinates, we have

$$\begin{matrix}\iint_{{ℝ}^{2}}{e}^{-10({x}^{2}+{y}^{2})}dx\;dy & =\int_{theta=0}^{theta=2pi}\;\int_{r=0}^{r=\infty }{e}^{-10{r}^{2}}r\;dr\;dtheta=\int_{theta=0}^{theta=2pi}(\lim_{a\to \infty }\int_{r=0}^{r=a}{e}^{-10{r}^{2}}r\;dr)dtheta\\ & =(\int_{theta=0}^{theta=2pi}dtheta)(\lim_{a\to \infty }\int_{r=0}^{r=a}{e}^{-10{r}^{2}}r\;dr)\\ & =2pi(\lim_{a\to \infty }\int_{r=0}^{r=a}{e}^{-10{r}^{2}}r\;dr)\\ & =2pi\lim_{a\to \infty }(-\frac{1}{20})({{e}^{-10{r}^{2}}|}_{0}^{a})\\ & =2pi(-\frac{1}{20})\lim_{a\to \infty }({e}^{-10{a}^{2}}-1)\\ & =\frac{pi}{10}.\end{matrix}$$

**Checkpoint 5.22.** Evaluate the integral $\iint_{{ℝ}^{2}}{e}^{-4({x}^{2}+{y}^{2})}dx\;dy.$

**Solution.** $\frac{pi}{4}$

**Hint.** Convert to the polar coordinate system.

### Key Concepts

- To apply a double integral to a situation with circular symmetry, it is often convenient to use a double integral in polar coordinates. We can apply these double integrals over a polar rectangular region or a general polar region, using an iterated integral similar to those used with rectangular double integrals.
- The area $dA$ in polar coordinates becomes $r\;dr\;dtheta.$
- Use $x=r\;\cos  \;theta,$ $y=r\;\sin  \;theta,$ and $dA=r\;dr\;dtheta$ to convert an integral in rectangular coordinates to an integral in polar coordinates.
- Use ${r}^{2}={x}^{2}+{y}^{2}$ and $theta={\tan  }^{-1}(\frac{y}{x})$ to convert an integral in polar coordinates to an integral in rectangular coordinates, if needed.
- To find the volume in polar coordinates bounded above by a surface $z=f(r,theta)$ over a region on the $xy$-plane, use a double integral in polar coordinates.

### Key Equations

|  |  |
|---|---|
| **Double integral over a polar rectangular region $R$** | $\iint_{R}f(r,theta)dA=\lim_{m,n\to \infty }\sum_{i=1}^{m}\sum_{j=1}^{n}f({r}_{ij}*,{theta}_{ij}*)DeltaA=\lim_{m,n\to \infty }\sum_{i=1}^{m}\sum_{j=1}^{n}f({r}_{ij}*,{theta}_{ij}*){r}_{ij}*DeltarDeltatheta$ |
| **Double integral over a general polar region** | $\iint_{D}f(r,theta)r\;dr\;dtheta=\int_{theta=alpha}^{theta=beta}\;\int_{r={h}_{1}(theta)}^{r={h}_{2}(theta)}f(r,theta)r\;dr\;dtheta$ |

### Exercises

In the following exercises, express the region $D$ in polar coordinates.

**1.** $D$ is the region of the disk of radius $2$ centered at the origin that lies in the first quadrant.

**2.** $D$ is the region between the circles of radius $4$ and radius $5$ centered at the origin that lies in the second quadrant.

**Solution.** $D=\{(r,theta)|4\le r\le 5,\frac{pi}{2}\le theta\le pi\}$

**3.** $D$ is the region bounded by the $y$-axis and $x=\sqrt{1-{y}^{2}}.$

**4.** $D$ is the region bounded by the $x$-axis and $y=\sqrt{2-{x}^{2}}.$

**Solution.** $D=\{(r,theta)|0\le r\le \sqrt{2},0\le theta\le pi\}$

**5.** $D=\{(x,y)|{x}^{2}+{y}^{2}\le 4x\}$

**6.** $D=\{(x,y)|{x}^{2}+{y}^{2}\le 4y\}$

**Solution.** $D=\{(r,theta)|0\le r\le 4\;\sin  \;theta,0\le theta\le pi\}$

In the following exercises, the graph of the polar rectangular region $D$ is given. Express $D$ in polar coordinates.

**7.** ![Half an annulus D is drawn in the first and second quadrants with inner radius 3 and outer radius 5.](images/CNX_Calc_Figure_15_03_201.jpg)

**8.** ![A sector of an annulus D is drawn between theta = pi/4 and theta = pi/2 with inner radius 3 and outer radius 5.](images/CNX_Calc_Figure_15_03_202.jpg)

**Solution.** $D=\{(r,theta)|3\le r\le 5,\frac{pi}{4}\le theta\le \frac{pi}{2}\}$

**9.** ![Half of an annulus D is drawn between theta = pi/4 and theta = 5 pi/4 with inner radius 3 and outer radius 5.](images/CNX_Calc_Figure_15_03_203.jpg)

**10.** ![A sector of an annulus D is drawn between theta = 3 pi/4 and theta = 5 pi/4 with inner radius 3 and outer radius 5.](images/CNX_Calc_Figure_15_03_204.jpg)

**Solution.** $D=\{(r,theta)|3\le r\le 5,\frac{3pi}{4}\le theta\le \frac{5pi}{4}\}$

**11.** In the following graph, the region $D$ is situated below $y=x$ and is bounded by $x=1,x=5,$ and $y=0.$

![A region D is given that is bounded by y = 0, x = 1, x = 5, and y = x, that is, a right triangle with a corner cut off.](images/CNX_Calc_Figure_15_03_205.jpg)

**12.** In the following graph, the region $D$ is bounded by $y=x$ and $y={x}^{2}.$

![A region D is drawn between y = x and y = x squared, which looks like a deformed lens, with the bulbous part below the straight part.](images/CNX_Calc_Figure_15_03_206.jpg)

**Solution.** $D=\{(r,theta)|0\le r\le \tan  \;theta\;\sec  \;theta,0\le theta\le \frac{pi}{4}\}$

In the following exercises, evaluate the double integral $\iint_{R}f(x,y)dA$ over the polar rectangular region $D.$

**13.** $f(x,y)={x}^{2}+{y}^{2},D=\{(r,theta)|3\le r\le 5,0\le theta\le 2pi\}$

**14.** $f(x,y)=x+y,\;\;D=\{(r,theta)|3\le r\le 5,0\le theta\le 2pi\}$

**Solution.** $0$

**15.** $f(x,y)={x}^{2}+xy,D=\{(r,theta)|1\le r\le 2,pi\le theta\le 2pi\}$

**16.** $f(x,y)={x}^{4}+{y}^{4},D=\{(r,theta)|1\le r\le 2,\frac{3pi}{2}\le theta\le 2pi\}$

**Solution.** $\frac{63pi}{16}$

**17.** $f(x,y)=\sqrt[3]{{x}^{2}+{y}^{2}},$ where $D=\{(r,theta)|0\le r\le 1,\frac{pi}{2}\le theta\le pi\}.$

**18.** $f(x,y)={x}^{4}+2{x}^{2}{y}^{2}+{y}^{4},$ where $D=\{(r,theta)|3\le r\le 4,\frac{pi}{3}\le theta\le \frac{2pi}{3}\}.$

**Solution.** $\frac{3367pi}{18}$

**19.** $f(x,y)=\sin  (\arctan  \;\frac{y}{x}),$ where $D=\{(r,theta)|1\le r\le 2,\frac{pi}{6}\le theta\le \frac{pi}{3}\}$

**20.** $f(x,y)=\arctan  (\frac{y}{x}),$ where $D=\{(r,theta)|2\le r\le 3,\frac{pi}{4}\le theta\le \frac{pi}{3}\}$

**Solution.** $\frac{35{pi}^{2}}{576}$

**21.** $\iint_{D}{e}^{{x}^{2}+{y}^{2}}[1+2\;\arctan  (\frac{y}{x})]dA\text{,}\;D=\{(r,theta)|1\le r\le 2,\frac{pi}{6}\le theta\le \frac{pi}{3}\}$

**22.** $\iint_{D}({e}^{{x}^{2}+{y}^{2}}+{x}^{4}+2{x}^{2}{y}^{2}+{y}^{4})\arctan  (\frac{y}{x})dA\text{,}\;D=\{(r,theta)|1\le r\le 2,\frac{pi}{4}\le theta\le \frac{pi}{3}\}$

**Solution.** $\frac{7{\mathrm{π}}^{2}}{576}\left( 21-{e}^{2}+{e}^{4} \right)$

In the following exercises, the integrals have been converted to polar coordinates. Verify that the identities are true and choose the easiest way to evaluate the integrals, in rectangular or polar coordinates.

**23.** $\int_{1}^{2}\;\int_{0}^{x}({x}^{2}+{y}^{2})dy\;dx=\int_{0}^{\frac{pi}{4}}\;\int_{\sec  \;theta}^{2\;\sec  \;theta}{r}^{3}dr\;dtheta$

**24.** $\int_{2}^{3}\;\int_{0}^{x}\frac{x}{\sqrt{{x}^{2}+{y}^{2}}}dy\;dx=\int_{0}^{pi\text{/}4}\;\int_{2\;\sec  \;theta}^{3\sec  \;theta}r\;\cos  \;theta\;dr\;dtheta$

**Solution.** $\frac{5}{2}\ln  (1+\sqrt{2})$

**25.** $\int_{0}^{1}\;\int_{{x}^{2}}^{x}\frac{1}{\sqrt{{x}^{2}+{y}^{2}}}dy\;dx=\int_{0}^{pi\text{/}4}\;\int_{0}^{\tan  \;theta\;\sec  \;theta}dr\;dtheta$

**26.** $\int_{0}^{1}\;\int_{{x}^{2}}^{x}\frac{y}{\sqrt{{x}^{2}+{y}^{2}}}dy\;dx=\int_{0}^{pi\text{/}4}\;\int_{0}^{\tan  \;theta\;\sec  \;theta}r\;\sin  \;theta\;dr\;dtheta$

**Solution.** $\frac{1}{6}(2-\sqrt{2})$

In the following exercises, convert the integrals to polar coordinates and evaluate them.

**27.** $\int_{0}^{3}\;\int_{0}^{\sqrt{9-{y}^{2}}}({x}^{2}+{y}^{2})dx\;dy$

**28.** $\int_{0}^{2}\;\int_{-\sqrt{4-{y}^{2}}}^{\sqrt{4-{y}^{2}}}{({x}^{2}+{y}^{2})}^{2}dx\;dy$

**Solution.** $\int_{0}^{pi}\;\int_{0}^{2}{r}^{5}dr\;dtheta=\frac{32pi}{3}$

**29.** $\int_{0}^{1}\;\int_{0}^{\sqrt{1-{x}^{2}}}(x+y)dy\;dx$

**30.** $\int_{0}^{4}\;\int_{-\sqrt{16-{x}^{2}}}^{\sqrt{16-{x}^{2}}}\sin  ({x}^{2}+{y}^{2})dy\;dx$

**Solution.** $\int_{-pi\text{/}2}^{pi\text{/}2}\;\int_{0}^{4}r\;\sin  ({r}^{2})dr\;dtheta=pi\;{\sin  }^{2}8$

**31.** Evaluate the integral $\iint_{D}r\;dA$ where $D$ is the region bounded by the polar axis and the upper half of the cardioid $r=1+\cos  \;theta.$

**32.** Find the area of the region $D$ bounded by the polar axis and the upper half of the cardioid $r=1+\cos  \;theta.$

**Solution.** $\frac{3pi}{4}$

**33.** Evaluate the integral $\iint_{D}\;dA,$ where $D$ is the region bounded by the part of the four-leaved rose $r=\sin  \;2theta$ situated in the first quadrant (see the following figure).

![A region D is drawn in the first quadrant petal of the four petal rose given by r = sin (2 theta).](images/CNX_Calc_Figure_15_03_207.jpg)

**34.** Find the total area of the region enclosed by the four-leaved rose $r=\sin  \;2theta$ (see the figure in the previous exercise).

**Solution.** $\frac{pi}{2}$

**35.** Find the area of the region $D,$ which is the region bounded by $y=\sqrt{4-{x}^{2}},$ $x=\sqrt{3},$ $x=2,$ and $y=0.$

**36.** Find the area of the region $D,$ which is the region inside the disk ${x}^{2}+{y}^{2}\le 4$ and to the right of the line $x=1.$

**Solution.** $\frac{1}{3}(4pi-3\sqrt{3})$

**37.** Determine the average value of the function $f(x,y)={x}^{2}+{y}^{2}$ over the region $D$ bounded by the polar curve $r=\cos  \;2theta,$ where $-\frac{pi}{4}\le theta\le \frac{pi}{4}$ (see the following graph).

![The first/fourth-quadrant petal of the four-petal rose given by r = cos (2 theta) is shown.](images/CNX_Calc_Figure_15_03_208.jpg)

**38.** Determine the average value of the function $f(x,y)=\sqrt{{x}^{2}+{y}^{2}}$ over the region $D$ bounded by the polar curve $r=3\;\sin  \;2theta,$ where $0\le theta\le \frac{pi}{2}$ (see the following graph).

![The first-quadrant petal of the four-petal rose given by r = 3sin (2 theta) is shown.](images/CNX_Calc_Figure_15_03_209.jpg)

**Solution.** $\frac{16}{3pi}$

**39.** Find the volume of the solid situated in the first octant and bounded by the paraboloid $z=1-4{x}^{2}-4{y}^{2}$ and the planes $x=0,y=0,$ and $z=0.$

**40.** Find the volume of the solid bounded by the paraboloid $z=2-9{x}^{2}-9{y}^{2}$ and the plane $z=1.$

**Solution.** $\frac{pi}{18}$

**41.** 1. Find the volume of the solid ${S}_{1}$ bounded by the cylinder ${x}^{2}+{y}^{2}=1$ and the planes $z=0$ and $z=1.$
2. Find the volume of the solid ${S}_{2}$ outside the double cone ${z}^{2}={x}^{2}+{y}^{2},$ inside the cylinder ${x}^{2}+{y}^{2}=1,$ and above the plane $z=0.$
3. Find the volume of the solid inside the cone ${z}^{2}={x}^{2}+{y}^{2}$ and below the plane $z=1$ by subtracting the volumes of the solids ${S}_{1}$ and ${S}_{2}.$

**42.** 1. Find the volume of the solid ${S}_{1}$ inside the unit sphere ${x}^{2}+{y}^{2}+{z}^{2}=1$ and above the plane $z=0.$
2. Find the volume of the solid ${S}_{2}$ inside the double cone ${(z-1)}^{2}={x}^{2}+{y}^{2}$ and above the plane $z=0.$
3. Find the volume of the solid outside the double cone ${(z-1)}^{2}={x}^{2}+{y}^{2}$ and inside the sphere ${x}^{2}+{y}^{2}+{z}^{2}=1.$

**Solution.** a. $\frac{2pi}{3};$ b. $\frac{pi}{3};$ c. $\frac{pi}{3}$

For the following two exercises, consider a spherical ring, which is a sphere with a cylindrical hole cut so that the axis of the cylinder passes through the center of the sphere (see the following figure).

![A spherical ring is shown, that is, a sphere with a cylindrical hole going all the way through it.](images/CNX_Calc_Figure_15_03_210.jpg)

**43.** If the sphere has radius $4$ and the cylinder has radius $2,$ find the volume of the spherical ring.

**44.** A cylindrical hole of diameter $6$ cm is bored through a sphere of radius $5$ cm such that the axis of the cylinder passes through the center of the sphere. Find the volume of the resulting spherical ring.

**Solution.** $\frac{256pi}{3}\;{\text{cm}}^{3}$

**45.** Find the volume of the solid that lies under the double cone ${z}^{2}=4{x}^{2}+4{y}^{2},$ inside the cylinder ${x}^{2}+{y}^{2}=x,$ and above the plane $z=0.$

**46.** Find the volume of the solid that lies under the paraboloid $z={x}^{2}+{y}^{2},$ inside the cylinder ${x}^{2}+{y}^{2}=x,$ and above the plane $z=0.$

**Solution.** $\frac{3pi}{32}$

**47.** Find the volume of the solid that lies under the plane $x+y+z=10$ and above the disk ${x}^{2}+{y}^{2}=4x.$

**48.** Find the volume of the solid that lies under the plane $2x+y+2z=8$ and above the unit disk ${x}^{2}+{y}^{2}=1.$

**Solution.** $4pi$

**49.** A radial function $f$ is a function whose value at each point depends only on the distance between that point and the origin of the system of coordinates; that is, $f(x,y)=g(r),$ where $r=\sqrt{{x}^{2}+{y}^{2}}.$ Show that if $f$ is a continuous radial function, then $\iint_{D}f(x,y)dA=({theta}_{2}-{theta}_{1})[G({R}_{2})-G({R}_{1})],$ where $G\prime (r)=rg(r)$ and $(x,y)\in D=\{(r,theta)|{R}_{1}\le r\le {R}_{2},{theta}_{1}\le theta\le {theta}_{2}\},$ with $0\le {R}_{1}<{R}_{2}$ and $0\le {theta}_{1}<{theta}_{2}\le 2pi.$

**50.** Use the information from the preceding exercise to calculate the integral $\iint_{D}{({x}^{2}+{y}^{2})}^{3}dA,$ where $D$ is the unit disk.

**Solution.** $\frac{pi}{4}$

**51.** Let $f(x,y)=\frac{F\prime (r)}{r}$ be a continuous radial function defined on the annular region $D=\{(r,theta)|{R}_{1}\le r\le {R}_{2},0\le theta\le 2pi\},$ where $r=\sqrt{{x}^{2}+{y}^{2}},$ $0<{R}_{1}<{R}_{2},$ and $F$ is a differentiable function. Show that $\iint_{D}f(x,y)dA=2pi[F({R}_{2})-F({R}_{1})].$

**52.** Apply the preceding exercise to calculate the integral $\iint_{D}\frac{{e}^{\sqrt{{x}^{2}+{y}^{2}}}}{\sqrt{{x}^{2}+{y}^{2}}}dx\;dy,$ where $D$ is the annular region between the circles of radii $1$ and $2$ situated in the third quadrant.

**Solution.** $\frac{1}{2}pie(e-1)$

**53.** Let $f$ be a continuous function that can be expressed in polar coordinates as a product of a function of $r$ only and a function of $theta$ only; that is, $f(x,y)=h(theta),$ where $(x,y)\in D=\{(r,theta)|{R}_{1}\le r\le {R}_{2},{theta}_{1}\le theta\le {theta}_{2}\},$ with $0\le {R}_{1}<{R}_{2}$ and $0\le {theta}_{1}<{theta}_{2}\le 2pi.$ Show that $\iint_{D}f(x,y)dA=\frac{1}{2}({R}_{2}^{2}-{R}_{1}^{2})[H({theta}_{2})-H({theta}_{1})],$ where $H$ is an antiderivative of $h.$

**54.** Apply the preceding exercise to calculate the integral $\iint_{D}\frac{{y}^{2}}{{x}^{2}}dA,$ where $D=\{(r,theta)|1\le r\le 2,\frac{pi}{6}\le theta\le \frac{pi}{3}\}.$

**Solution.** $\sqrt{3}-\frac{pi}{4}$

**55.** Let $f$ be a continuous function that can be expressed in polar coordinates as a product of a function of $r$ only and function of $theta$ only; that is, $f(x,y)=g(r)h(theta),$ where $(x,y)\in D=\{(r,theta)|{R}_{1}\le r\le {R}_{2},{theta}_{1}\le theta\le {theta}_{2}\}$ with $0\le {R}_{1}<{R}_{2}$ and $0\le {theta}_{1}<{theta}_{2}\le 2pi.$ Show that $\iint_{D}f(x,y)dA=[G({R}_{2})-G({R}_{1})]\;[H({theta}_{2})-H({theta}_{1})],$ where $G(r)$ and $H(theta)$ are antiderivatives of $rg(r)$ and $h(theta)$, respectively.

**56.** Evaluate $\iint_{D}\arctan  (\frac{y}{x})\sqrt{{x}^{2}+{y}^{2}}dA,$ where $D=\{(r,theta)|2\le r\le 3,\frac{pi}{4}\le theta\le \frac{pi}{3}\}.$

**Solution.** $\frac{133{\mathrm{π}}^{2}}{864}$

**57.** A spherical cap is the region of a sphere that lies above or below a given plane.

1. Show that the volume of the spherical cap in the figure below is $\frac{1}{6}pih(3{a}^{2}+{h}^{2}).$
  images/CNX_Calc_Figure_15_03_211.jpg
2. A spherical segment is the solid defined by intersecting a sphere with two parallel planes. If the distance between the planes is $h,$ show that the volume of the spherical segment in the figure below is $\frac{1}{6}pih(3{a}^{2}+3{b}^{2}+{h}^{2}).$
  images/CNX_Calc_Figure_15_03_212.jpg

**58.** In statistics, the joint density for two independent, normally distributed events with a mean $mu=0$ and a standard distribution $sigma$ is defined by $p(x,y)=\frac{1}{2pi{sigma}^{2}}{e}^{-\frac{{x}^{2}+{y}^{2}}{2{sigma}^{2}}}.$ Consider $(X,Y),$ the Cartesian coordinates of a ball in the resting position after it was released from a position on the *z*-axis toward the $xy$-plane. Assume that the coordinates of the ball are independently normally distributed with a mean $mu=0$ and a standard deviation of $sigma$ (in feet). The probability that the ball will stop no more than $a$ feet from the origin is given by $P[{X}^{2}+{Y}^{2}\le {a}^{2}]=\iint_{D}p(x,y)dy\;dx,$ where $D$ is the disk of radius *a* centered at the origin. Show that $P[{X}^{2}+{Y}^{2}\le {a}^{2}]=1-{e}^{-{a}^{2}\text{/}2{sigma}^{2}}.$

**59.** The double improper integral $\int_{-\infty }^{\infty }\;\int_{-\infty }^{\infty }{e}^{-({x}^{2}+{y}^{2})\text{/}2}dy\;dx$ may be defined as the limit value of the double integrals $\iint_{{D}_{a}}{e}^{-({x}^{2}+{y}^{2})\text{/}2}dA$ over disks ${D}_{a}$ of radii *a* centered at the origin, as *a* increases without bound; that is, $\int_{-\infty }^{\infty }\;\int_{-\infty }^{\infty }{e}^{-({x}^{2}+{y}^{2})\text{/}2}dy\;dx=\lim_{a\to \infty }\iint_{{D}_{a}}{e}^{-({x}^{2}+{y}^{2})\text{/}2}dA.$

1. Use polar coordinates to show that $\int_{-\infty }^{\infty }\;\int_{-\infty }^{\infty }{e}^{-({x}^{2}+{y}^{2})\text{/}2}dy\;dx=2pi.$
2. Show that $\int_{-\infty }^{\infty }{e}^{-{x}^{2}\text{/}2}dx=\sqrt{2pi},$ by using the relation $\int_{-\infty }^{\infty }\;\int_{-\infty }^{\infty }{e}^{-({x}^{2}+{y}^{2})\text{/}2}dy\;dx=(\int_{-\infty }^{\infty }{e}^{-{x}^{2}\text{/}2}dx)(\int_{-\infty }^{\infty }{e}^{-{y}^{2}\text{/}2}dy).$

### Key Terms

- **polar rectangle** — the region enclosed between the circles $r=a$ and $r=b$ and the angles $theta=alpha$ and $theta=beta;$ it is described as $R=\{(r,theta)|a\le r\le b,alpha\le theta\le beta\}$


## 5.4. Triple Integrals


**Learning Objectives.**

- Recognize when a function of three variables is integrable over a rectangular box.
- Evaluate a triple integral by expressing it as an iterated integral.
- Recognize when a function of three variables is integrable over a closed and bounded region.
- Simplify a calculation by changing the order of integration of a triple integral.
- Calculate the average value of a function of three variables.

In Double Integrals over Rectangular Regions, we discussed the double integral of a function $f(x,y)$ of two variables over a rectangular region in the plane. In this section we define the triple integral of a function $f(x,y,z)$ of three variables over a rectangular solid box in space, ${ℝ}^{3}.$ Later in this section we extend the definition to more general regions in ${ℝ}^{3}.$

### Integrable Functions of Three Variables

We can define a rectangular box $B$ in ${ℝ}^{3}$ as $B=\{(x,y,z)|a\le x\le b,c\le y\le d,e\le z\le f\}.$ We follow a similar procedure to what we did in Double Integrals over Rectangular Regions. We divide the interval $[a,b]$ into $l$ subintervals $[{x}_{i-1},{x}_{i}]$ of equal length $\Delta x=\frac{b-a}{l},$ divide the interval $[c,d]$ into $m$ subintervals $[{y}_{j-1},{y}_{j}]$ of equal length $\Delta y=\frac{d-c}{m},$ and divide the interval $[e,f]$ into $n$ subintervals $[{z}_{k-1},{z}_{k}]$ of equal length $\Delta z=\frac{f-e}{n}.$ Then the rectangular box $B$ is subdivided into $lmn$ subboxes ${B}_{ijk}=[{x}_{i-1},{x}_{i}]\;\times \;[{y}_{j-1},{y}_{j}]\;\times \;[{z}_{k-1},{z}_{k}],$ as shown in Figure 5.39.

![A rectangular box in ${ℝ}^{3}$ divided into subboxes by planes parallel to the coordinate planes.](images/CNX_Calc_Figure_15_04_001.jpg)

For each $i,j,\;\text{and}\;k,$ consider a sample point $({x}_{ijk}^{*},{y}_{ijk}^{*},{z}_{ijk}^{*})$ in each sub-box ${B}_{ijk}.$ We see that its volume is $\Delta V=\Delta x\Delta y\Delta z.$ Form the triple Riemann sum

$$\sum_{i=1}^{l}\sum_{j=1}^{m}\sum_{k=1}^{n}f({x}_{ijk}^{*},{y}_{ijk}^{*},{z}_{ijk}^{*})\Delta x\Delta y\Delta z.$$

We define the triple integral in terms of the limit of a triple Riemann sum, as we did for the double integral in terms of a double Riemann sum.

> **Definition.** The *triple integral* of a function $f(x,y,z)$ over a rectangular box $B$ is defined as
> $$\lim_{l,m,n\to \infty }\sum_{i=1}^{l}\sum_{j=1}^{m}\sum_{k=1}^{n}f({x}_{ijk}^{*},{y}_{ijk}^{*},{z}_{ijk}^{*})\Delta x\Delta y\Delta z=\iiint_{B}f(x,y,z)dV$$
> if this limit exists.

When the triple integral exists on $B,$ the function $f(x,y,z)$ is said to be integrable on $B.$ Also, the triple integral exists if $f(x,y,z)$ is continuous on $B.$ Therefore, we will use continuous functions for our examples. However, continuity is sufficient but not necessary; in other words, $f$ is bounded on $B$ and continuous except possibly on the boundary of $B.$ The sample point $({x}_{ijk}^{*},{y}_{ijk}^{*},{z}_{ijk}^{*})$ can be any point in the rectangular sub-box ${B}_{ijk}$ and all the properties of a double integral apply to a triple integral. Just as the double integral has many practical applications, the triple integral also has many applications, which we discuss in later sections.

Now that we have developed the concept of the triple integral, we need to know how to compute it. Just as in the case of the double integral, we can have an iterated triple integral, and consequently, a version of Fubini’s thereom for triple integrals exists.

> **Fubini’s Theorem for Triple Integrals.** If $f(x,y,z)$ is continuous on a rectangular box $B=[a,b]\;\times \;[c,d]\;\times \;[r,s],$ then
> $$\iiint_{B}f(x,y,z)dV=\int_{r}^{s}\;\int_{c}^{d}\;\int_{a}^{b}f(x,y,z)dx\;dy\;dz.$$
> This integral is also equal to any of the other five possible orderings for the iterated triple integral.

For $a,b,c,d,r,$ and $s$ real numbers, the iterated triple integral can be expressed in six different orderings:

$$\begin{matrix}\int_{r}^{s}\;\int_{c}^{d}\;\int_{a}^{b}f(x,y,z)dx\;dy\;dz & =\int_{r}^{s}(\;\int_{c}^{d}(\;\int_{a}^{b}f(x,y,z)dx)dy)dz=\int_{c}^{d}(\;\int_{r}^{s}(\;\int_{a}^{b}f(x,y,z)dx)dz)dy\\ & =\int_{a}^{b}(\;\int_{r}^{s}(\;\int_{c}^{d}f(x,y,z)dy)dz)dx=\int_{r}^{s}(\;\int_{a}^{b}(\;\int_{c}^{d}f(x,y,z)dy)dx)dz\\ & =\int_{c}^{d}(\;\int_{a}^{b}(\;\int_{r}^{s}f(x,y,z)dz)dx)dy=\int_{a}^{b}(\;\int_{c}^{d}(\;\int_{r}^{s}f(x,y,z)dz)dy)dx.\end{matrix}$$

For a rectangular box, the order of integration does not make any significant difference in the level of difficulty in computation. We compute triple integrals using Fubini’s Theorem rather than using the Riemann sum definition. We follow the order of integration in the same way as we did for double integrals (that is, from inside to outside).

**Example 5.36.** *Evaluating a Triple Integral.* Evaluate the triple integral ${\int }_{z=0}^{z=1}{\int }_{y=2}^{y=4}{\int }_{x=-1}^{x=5}(x+y{z}^{2})dx\;dy\;dz.$

**Solution.** The order of integration is specified in the problem, so integrate with respect to $x$ first, then *y*, and then $z.$

$$\begin{matrix}\\\\\\\\\;{\int }_{z=0}^{z=1}{\int }_{y=2}^{y=4}{\int }_{x=-1}^{x=5}(x+y{z}^{2})dx\;dy\;dz &  &  & \\={\int }_{z=0}^{z=1}{\int }_{y=2}^{y=4}[{\frac{{x}^{2}}{2}+xy{z}^{2}|}_{x=-1}^{x=5}]dy\;dz &  &  & \text{Integrate with respect to}\;x.\\={\int }_{z=0}^{z=1}{\int }_{y=2}^{y=4}[12+6y{z}^{2}]dy\;dz &  &  & \text{Evaluate.}\\={\int }_{z=0}^{z=1}[{12y+6\frac{{y}^{2}}{2}{z}^{2}|}_{y=2}^{y=4}]dz &  &  & \text{Integrate with respect to}\;y.\\={\int }_{z=0}^{z=1}[24+36{z}^{2}]dz &  &  & \text{Evaluate.}\\={[24z+36\frac{{z}^{3}}{3}]}_{z=0}^{z=1}=36. &  &  & \text{Integrate with respect to}\;z.\end{matrix}$$

**Example 5.37.** *Evaluating a Triple Integral.* Evaluate the triple integral $\iiint_{B}{x}^{2}yz\;dV$ where $B=\{(x,y,z)|-2\le x\le 1,0\le y\le 3,1\le z\le 5\}$ as shown in the following figure.

![Evaluating a triple integral over a given rectangular box.](images/CNX_Calc_Figure_15_04_002.jpg)

**Solution.** The order is not specified, but we can use the iterated integral in any order without changing the level of difficulty. Choose, say, to integrate *y* first, then *x*, and then *z*.

$\begin{matrix}\iiint_{B}{x}^{2}yz\;dV & =\int_{1}^{5}\;\int_{-2}^{1}\;\int_{0}^{3}[{x}^{2}yz]dy\;dx\;dz=\int_{1}^{5}\;\int_{-2}^{1}[{{x}^{2}\frac{{y}^{2}}{2}z|}_{0}^{3}]dx\;dz\\ & =\int_{1}^{5}\;\int_{-2}^{1}\frac{9}{2}{x}^{2}z\;dx\;dz=\int_{1}^{5}[{\frac{9}{2}\frac{{x}^{3}}{3}z|}_{-2}^{1}]dz=\int_{1}^{5}\frac{27}{2}z\;dz={\frac{27}{2}\frac{{z}^{2}}{2}|}_{1}^{5}=162.\end{matrix}$

Now try to integrate in a different order just to see that we get the same answer. Choose to integrate with respect to $x$ first, then $z,$ and then $y.$

$$\begin{matrix}\iiint_{B}{x}^{2}yz\;dV & =\int_{0}^{3}\;\int_{1}^{5}\;\int_{-2}^{1}[{x}^{2}yz]dx\;dz\;dy=\int_{0}^{3}\;\int_{1}^{5}[{\frac{{x}^{3}}{3}yz|}_{-2}^{1}]dz\;dy\\ & =\int_{0}^{3}\;\int_{1}^{5}3yz\;dz\;dy=\int_{0}^{3}[{3y\frac{{z}^{2}}{2}|}_{1}^{5}]dy=\int_{0}^{3}36y\;dy={36\frac{{y}^{2}}{2}|}_{0}^{3}=18(9-0)=162.\end{matrix}$$

**Checkpoint 5.23.** Evaluate the triple integral $\iiint_{B}z\;\sin  \;x\;\cos  \;y\;dV$ where $B=\{(x,y,z)|0\le x\le pi,\frac{3pi}{2}\le y\le 2pi,1\le z\le 3\}.$

**Solution.** $\iiint_{B}z\;\sin  \;x\;\cos  \;y\;dV=8$

**Hint.** Follow the steps in the previous example.

### Triple Integrals over a General Bounded Region

We now expand the definition of the triple integral to compute a triple integral over a more general bounded region $E$ in ${ℝ}^{3}.$ The general bounded regions we will consider are of three types. First, let $D$ be the bounded region that is a projection of $E$ onto the $xy$-plane. Suppose the region $E$ in ${ℝ}^{3}$ has the form

$$E=\{(x,y,z)|(x,y)\in D,{u}_{1}(x,y)\le z\le {u}_{2}(x,y)\}$$

for two functions $z={u}_{1}(x,y)$ and $z={u}_{2}(x,y),$ such that ${u}_{1}(x,y)\le {u}_{2}(x,y)$ for all $(x,y)$ in $D$ as shown in the following figure.

![We can describe region $E$ as the space between ${u}_{1}(x,y)$ and ${u}_{2}(x,y)$ above the projection $D$ of $E$ onto the $xy$-plane.](images/CNX_Calc_Figure_15_04_003.jpg)

> **Triple Integral over a General Region.** The triple integral of a continuous function $f(x,y,z)$ over a general three-dimensional region
> $$E=\{(x,y,z)|(x,y)\in D,{u}_{1}(x,y)\le z\le {u}_{2}(x,y)\}$$
> in ${ℝ}^{3},$ where $D$ is the projection of $E$ onto the $xy$-plane, is
> $$\iiint_{E}f(x,y,z)dV=\iint_{D}[\int_{{u}_{1}(x,y)}^{{u}_{2}(x,y)}f(x,y,z)dz]dA.$$

Similarly, we can consider a general bounded region $D$ in the $xz$-plane and two functions $y={u}_{1}(x,z)$ and $y={u}_{2}(x,z)$ such that ${u}_{1}(x,z)\le {u}_{2}(x,z)$ for all $(x,z)$ in $D.$ Then we can describe the solid region $E$ in ${ℝ}^{3}$ as

$$E=\{(x,y,z)|(x,z)\in D,{u}_{1}(x,z)\le y\le {u}_{2}(x,z)\}$$

where $D$ is the projection of $E$ onto the $xz$-plane and the triple integral is

$$\iiint_{E}f(x,y,z)dV=\iint_{D}[\int_{{u}_{1}(x,z)}^{{u}_{2}(x,z)}f(x,y,z)dy]dA.$$

Finally, if $D$ is a general bounded region in the $yz$-plane and we have two functions $x={u}_{1}(y,z)$ and $x={u}_{2}(y,z)$ such that ${u}_{1}(y,z)\le {u}_{2}(y,z)$ for all $(y,z)$ in $D,$ then the solid region $E$ in ${ℝ}^{3}$ can be described as

$$E=\{(x,y,z)|(y,z)\in D,{u}_{1}(y,z)\le x\le {u}_{2}(y,z)\}$$

where $D$ is the projection of $E$ onto the $yz$-plane and the triple integral is

$$\iiint_{E}f(x,y,z)dV=\iint_{D}[\int_{{u}_{1}(y,z)}^{{u}_{2}(y,z)}f(x,y,z)dx]dA.$$

Note that the region $D$ in any of the planes may be of Type I or Type II as described in Double Integrals over General Regions. If $D$ in the $xy$-plane is of Type I (Figure 5.42), then

$$E=\{(x,y,z)|a\le x\le b,{g}_{1}(x)\le y\le {g}_{2}(x),{u}_{1}(x,y)\le z\le {u}_{2}(x,y)\}.$$

![A box $E$ where the projection $D$ in the $xy$-plane is of Type I.](images/CNX_Calc_Figure_15_04_004.jpg)

Then the triple integral becomes

$$\iiint_{E}f(x,y,z)dV=\int_{a}^{b}\;\int_{{g}_{1}(x)}^{{g}_{2}(x)}\;\int_{{u}_{1}(x,y)}^{{u}_{2}(x,y)}f(x,y,z)dz\;dy\;dx.$$

If $D$ in the $xy$-plane is of Type II (Figure 5.43), then

$$E=\{(x,y,z)|c\le y\le d,{h}_{1}(y)\le x\le {h}_{2}(y),{u}_{1}(x,y)\le z\le {u}_{2}(x,y)\}.$$

![A box $E$ where the projection $D$ in the $xy$-plane is of Type II.](images/CNX_Calc_Figure_15_04_005.jpg)

Then the triple integral becomes

$$\iiint_{E}f(x,y,z)dV={\int }_{y=c}^{y=d}{\int }_{x={h}_{1}(y)}^{x={h}_{2}(y)}{\int }_{z={u}_{1}(x,y)}^{z={u}_{2}(x,y)}f(x,y,z)dz\;dx\;dy.$$

**Example 5.38.** *Evaluating a Triple Integral over a General Bounded Region.* Evaluate the triple integral of the function $f(x,y,z)=5x-3y$ over the solid tetrahedron bounded by the planes $x=0,y=0,z=0,$ and $x+y+z=1.$

**Solution.** Figure 5.44 shows the solid tetrahedron $E$ and its projection $D$ on the $xy$-plane.

![The solid $E$ has a projection $D$ on the $xy$-plane of Type I.](images/CNX_Calc_Figure_15_04_006.jpg)

We can describe the solid region tetrahedron as

$$E=\{(x,y,z)|0\le x\le 1,0\le y\le 1-x,0\le z\le 1-x-y\}.$$

Hence, the triple integral is

$$\iiint_{E}f(x,y,z)dV={\int }_{x=0}^{x=1}{\int }_{y=0}^{y=1-x}{\int }_{z=0}^{z=1-x-y}(5x-3y)dz\;dy\;dx.$$

To simplify the calculation, first evaluate the integral ${\int }_{z=0}^{z=1-x-y}(5x-3y)dz.$ We have

$${\int }_{z=0}^{z=1-x-y}(5x-3y)dz=(5x-3y)(1-x-y).$$

Now evaluate the integral ${\int }_{y=0}^{y=1-x}(5x-3y)(1-x-y)dy,$ obtaining

$${\int }_{y=0}^{y=1-x}(5x-3y)(1-x-y)dy=\frac{1}{2}{(x-1)}^{2}(6x-1).$$

Finally, evaluate

$${\int }_{x=0}^{x=1}\frac{1}{2}{(x-1)}^{2}(6x-1)dx=\frac{1}{12}.$$

Putting it all together, we have

$$\iiint_{E}f(x,y,z)dV={\int }_{x=0}^{x=1}{\int }_{y=0}^{y=1-x}{\int }_{z=0}^{z=1-x-y}(5x-3y)dz\;dy\;dx=\frac{1}{12}.$$

Just as we used the double integral $\iint_{D}1dA$ to find the area of a general bounded region $D,$ we can use $\iiint_{E}1dV$ to find the volume of a general solid bounded region $E.$ The next example illustrates the method.

**Example 5.39.** *Finding a Volume by Evaluating a Triple Integral.* Find the volume of a right pyramid that has the square base in the $xy$-plane $[-1,1]\;\times \;[-1,1]$ and vertex at the point $(0,0,1)$ as shown in the following figure.

![Finding the volume of a pyramid with a square base.](images/CNX_Calc_Figure_15_04_007.jpg)

**Solution.** In this pyramid the value of $z$ changes from $0\;\text{to}\;1,$ and at each height $z,$ the cross section of the pyramid for any value of $z$ is the square $[-1+z,1-z]\;\times \;[-1+z,1-z].$ Hence, the volume of the pyramid is $\iiint_{E}1dV$ where

$$E=\{(x,y,z)|0\le z\le 1,-1+z\le y\le 1-z,-1+z\le x\le 1-z\}.$$

Thus, we have

$$\iiint_{E}1dV={\int }_{z=0}^{z=1}{\int }_{y=-1+z}^{y=1-z}{\int }_{x=-1+z}^{x=1-z}1dx\;dy\;dz={\int }_{z=0}^{z=1}{\int }_{y=-1+z}^{y=1-z}(2-2z)dy\;dz={\int }_{z=0}^{z=1}{(2-2z)}^{2}dz=\frac{4}{3}.$$

Hence, the volume of the pyramid is $\frac{4}{3}$ cubic units.

**Checkpoint 5.24.** Consider the solid sphere $E=\{(x,y,z)|{x}^{2}+{y}^{2}+{z}^{2}\le 9\}.$ Write the triple integral $\iiint_{E}f(x,y,z)dV$ for an arbitrary function $f$ as an iterated integral. Then evaluate this triple integral with $f(x,y,z)=1.$ Notice that this gives the volume of a sphere using a triple integral.

**Solution.** $\iiint_{E}1dV={\int }_{x=-3}^{x=3}{\int }_{y=-\sqrt{9-{x}^{2}}}^{y=\sqrt{9-{x}^{2}}}{\int }_{z=-\sqrt{9-{x}^{2}-{y}^{2}}}^{z=\sqrt{9-{x}^{2}-{y}^{2}}}1dz\;dy\;dx=36pi.$

**Hint.** Follow the steps in the previous example. Use symmetry.

### Changing the Order of Integration

As we have already seen in double integrals over general bounded regions, changing the order of the integration is done quite often to simplify the computation. With a triple integral over a rectangular box, the order of integration does not change the level of difficulty of the calculation. However, with a triple integral over a general bounded region, choosing an appropriate order of integration can simplify the computation quite a bit. Sometimes making the change to polar coordinates can also be very helpful. We demonstrate two examples here.

**Example 5.40.** *Changing the Order of Integration.* Consider the iterated integral

$$\int_{x=0}^{x=1}\;\int_{y=0}^{y={x}^{2}}\;\int_{z=0}^{z={{y}^{2}}^{}}f(x,y,z)dz\;dy\;dx.$$

The order of integration here is first with respect to *z*, then *y*, and then *x*. Express this integral by changing the order of integration to be first with respect to *x*, then *z*, and then $y.$ Verify that the value of the integral is the same if we let $f(x,y,z)=xyz.$

**Solution.** The best way to do this is to sketch the region $E$ and its projections onto each of the three coordinate planes. Thus, let

$$E=\{(x,y,z)|0\le x\le 1,0\le y\le {x}^{2},0\le z\le {y}^{2}\}.$$

and

$$\int_{x=0}^{x=1}\;\int_{y=0}^{y={x}^{2}}\;\int_{z=0}^{z={y}^{2}}f(x,y,z)dz\;dy\;dx=\iiint_{E}f(x,y,z)dV.$$

We need to express this triple integral as

$$\int_{y=c}^{y=d}\;\int_{z={v}_{1}(y)}^{z={v}_{2}(y)}\;\int_{x={u}_{1}(y,z)}^{x={u}_{2}(y,z)}f(x,y,z)dx\;dz\;dy.$$

Knowing the region $E$ we can draw the following projections (Figure 5.46):

on the $xy$-plane is ${D}_{1}=\{(x,y)|0\le x\le 1,0\le y\le {x}^{2}\}=\{(x,y)|0\le y\le 1,\sqrt{y}\le x\le 1\},$

on the $yz$-plane is ${D}_{2}=\{(y,z)|0\le y\le 1,0\le z\le {y}^{2}\},$ and

on the $xz$-plane is ${D}_{3}=\{(x,z)|0\le x\le 1,0\le z\le {x}^{4}\}.$

![The three cross sections of $E$ on the three coordinate planes.](images/CNX_Calc_Figure_15_04_008.jpg)

Now we can describe the same region $E$ as $\{(x,y,z)|0\le y\le 1,0\le z\le {y}^{2},\sqrt{y}\le x\le 1\},$ and consequently, the triple integral becomes

$$\int_{y=c}^{y=d}\;\int_{z={v}_{1}(y)}^{z={v}_{2}(y)}\;\int_{x={u}_{1}(y,z)}^{x={u}_{2}(y,z)}f(x,y,z)dx\;dz\;dy=\int_{y=0}^{y=1}\;\int_{z=0}^{z={y}^{2}}\;\int_{x=\sqrt{y}}^{x=1}f(x,y,z)dx\;dz\;dy.$$

Now assume that $f(x,y,z)=xyz$ in each of the integrals. Then we have

$$\begin{matrix}\\\\\\\\\\\;\int_{x=0}^{x=1}\;\int_{y=0}^{y={x}^{2}}\;\int_{z=0}^{z={y}^{2}}xyz\;dz\;dy\;dx\\=\int_{x=0}^{x=1}\;\int_{y=0}^{y={x}^{2}}[{xy\frac{{z}^{2}}{2}|}_{z=0}^{z={y}^{2}}]dy\;dx=\int_{x=0}^{x=1}\;\int_{y=0}^{y={x}^{2}}(x\frac{{y}^{5}}{2})dy\;dx=\int_{x=0}^{x=1}[{x\frac{{y}^{6}}{12}|}_{y=0}^{y={x}^{2}}]dx=\int_{x=0}^{x=1}\frac{{x}^{13}}{12}dx=\frac{1}{168},\\\;\int_{y=0}^{y=1}\;\int_{z=0}^{z={y}^{2}}\;\int_{x=\sqrt{y}}^{x=1}xyz\;dx\;dz\;dy\\=\int_{y=0}^{y=1}\;\int_{z=0}^{z={y}^{2}}[{yz\frac{{x}^{2}}{2}|}_{\sqrt{y}}^{1}]dz\;dy\\=\int_{y=0}^{y=1}\;\int_{z=0}^{z={y}^{2}}(\frac{yz}{2}-\frac{{y}^{2}z}{2})dz\;dy=\int_{y=0}^{y=1}[{\frac{y{z}^{2}}{4}-\frac{{y}^{2}{z}^{2}}{4}|}_{z=0}^{z={y}^{2}}]dy=\int_{y=0}^{y=1}(\frac{{y}^{5}}{4}-\frac{{y}^{6}}{4})dy=\frac{1}{168}.\end{matrix}$$

The answers match.

**Checkpoint 5.25.** Write five different iterated integrals equal to the given integral

$$\int_{z=0}^{z=4}\;\int_{y=0}^{y=4-z}\;\int_{x=0}^{x=\sqrt{y}}f(x,y,z)dx\;dy\;dz.$$

**Solution.** (i) $\int_{z=0}^{z=4}\;\int_{x=0}^{x=\sqrt{4-z}}\;\int_{y={x}^{2}}^{y=4-z}f(x,y,z)dy\;dx\;dz,$ (ii) $\int_{y=0}^{y=4}\;\int_{z=0}^{z=4-y}\;\int_{x=0}^{x=\sqrt{y}}f(x,y,z)dx\;dz\;dy,$ (iii) $\int_{y=0}^{y=4}\;\int_{x=0}^{x=\sqrt{y}}\;\int_{z=0}^{z=4-y}f(x,y,z)dz\;dx\;dy,$ (iv) $\int_{x=0}^{x=2}\;\int_{y={x}^{2}}^{y=4}\;\int_{z=0}^{z=4-y}f(x,y,z)dz\;dy\;dx,$ (v) $\int_{x=0}^{x=2}\;\int_{z=0}^{z=4-{x}^{2}}\;\int_{y={x}^{2}}^{y=4-z}f(x,y,z)dy\;dz\;dx$

**Hint.** Follow the steps in the previous example, using the region $E$ as $\{(x,y,z)|0\le z\le 4,0\le y\le 4-z,0\le x\le \sqrt{y}\},$ and describe and sketch the projections onto each of the three planes, five different times.

**Example 5.41.** *Changing Integration Order and Coordinate Systems.* Evaluate the triple integral $\iiint_{E}\sqrt{{x}^{2}+{z}^{2}}dV,$ where $E$ is the region bounded by the paraboloid $y={x}^{2}+{z}^{2}$ (Figure 5.47) and the plane $y=4.$

![Integrating a triple integral over a paraboloid.](images/CNX_Calc_Figure_15_04_009.jpg)

**Solution.** The projection of the solid region $E$ onto the $xy$-plane is the region bounded above by $y=4$ and below by the parabola $y={x}^{2}$ as shown.

![Cross section in the $xy$-plane of the paraboloid in Figure 5.47.](images/CNX_Calc_Figure_15_04_010.jpg)

Thus, we have

$$E=\{(x,y,z)|-2\le x\le 2,{x}^{2}\le y\le 4,-\sqrt{y-{x}^{2}}\le z\le \sqrt{y-{x}^{2}}\}.$$

The triple integral becomes

$$\iiint_{E}\sqrt{{x}^{2}+{z}^{2}}dV=\int_{x=-2}^{x=2}\;\int_{y={x}^{2}}^{y=4}\;\int_{z=-\sqrt{y-{x}^{2}}}^{z=\sqrt{y-{x}^{2}}}\sqrt{{x}^{2}+{z}^{2}}dz\;dy\;dx.$$

This expression is difficult to compute, so consider the projection of $E$ onto the $xz$-plane. This is a circular disc ${x}^{2}+{z}^{2}\le 4.$ So we obtain

$$\iiint_{E}\sqrt{{x}^{2}+{z}^{2}}dV=\int_{x=-2}^{x=2}\;\int_{y={x}^{2}}^{y=4}\;\int_{z=-\sqrt{y-{x}^{2}}}^{z=\sqrt{y-{x}^{2}}}\sqrt{{x}^{2}+{z}^{2}}dz\;dy\;dx=\int_{x=-2}^{x=2}\;\int_{z=-\sqrt{4-{x}^{2}}}^{z=\sqrt{4-{x}^{2}}}\;\int_{y={x}^{2}+{z}^{2}}^{y=4}\sqrt{{x}^{2}+{z}^{2}}dy\;dz\;dx.$$

Here the order of integration changes from being first with respect to $z,$ then $y,$ and then $x$ to being first with respect to $y,$ then to $z,$ and then to $x.$ It will soon be clear how this change can be beneficial for computation. We have

$$\int_{x=-2}^{x=2}\;\int_{z=-\sqrt{4-{x}^{2}}}^{z=\sqrt{4-{x}^{2}}}\;\int_{y={x}^{2}+{z}^{2}}^{y=4}\sqrt{{x}^{2}+{z}^{2}}dy\;dz\;dx=\int_{x=-2}^{x=2}\;\int_{z=-\sqrt{4-{x}^{2}}}^{z=\sqrt{4-{x}^{2}}}(4-{x}^{2}-{z}^{2})\sqrt{{x}^{2}+{z}^{2}}dz\;dx.$$

Now use the polar substitution $x=r\;\cos  \;theta,z=r\;\sin  \;theta,$ and $dz\;dx=r\;dr\;dtheta$ in the $xz$-plane. This is essentially the same thing as when we used polar coordinates in the $xy$-plane, except we are replacing $y$ by $z.$ Consequently the limits of integration change and we have, by using ${r}^{2}={x}^{2}+{z}^{2},$

$$\begin{matrix}\int_{x=-2}^{x=2}\;\int_{z=-\sqrt{4-{x}^{2}}}^{z=\sqrt{4-{x}^{2}}}(4-{x}^{2}-{z}^{2})\sqrt{{x}^{2}+{z}^{2}}dz\;dx & =\int_{theta=0}^{theta=2pi}\;\int_{r=0}^{r=2}(4-{r}^{2})rr\;dr\;dtheta\\ & =\int_{0}^{2pi}[{\frac{4{r}^{3}}{3}-\frac{{r}^{5}}{5}|}_{0}^{2}]dtheta=\int_{0}^{2pi}\frac{64}{15}dtheta=\frac{128pi}{15}.\end{matrix}$$

### Average Value of a Function of Three Variables

Recall that we found the average value of a function of two variables by evaluating the double integral over a region on the plane and then dividing by the area of the region. Similarly, we can find the average value of a function in three variables by evaluating the triple integral over a solid region and then dividing by the volume of the solid.

> **Average Value of a Function of Three Variables.** If $f(x,y,z)$ is integrable over a solid bounded region $E$ with positive volume $V(E),$ then the average value of the function is
> $${f}_{\text{ave}}=\frac{1}{V(E)}\iiint_{E}f(x,y,z)dV.$$
> Note that the volume is $V(E)=\iiint_{E}1dV.$

**Example 5.42.** *Finding an Average Temperature.* The temperature at a point $(x,y,z)$ of a solid $E$ bounded by the coordinate planes and the plane $x+y+z=1$ is $T(x,y,z)=(xy+8z+20)^\circ \text{C}\text{.}$ Find the average temperature over the solid.

**Solution.** Use the theorem given above and the triple integral to find the numerator and the denominator. Then do the division. Notice that the plane $x+y+z=1$ has intercepts $(1,0,0),(0,1,0),$ and $(0,0,1).$ The region $E$ looks like

$$E=\{(x,y,z)|0\le x\le 1,0\le y\le 1-x,0\le z\le 1-x-y\}.$$

Hence the triple integral of the temperature is

$$\iiint_{E}f(x,y,z)dV=\int_{x=0}^{x=1}\;\int_{y=0}^{y=1-x}\;\int_{z=0}^{z=1-x-y}(xy+8z+20)dz\;dy\;dx=\frac{147}{40}.$$

The volume evaluation is $V(E)=\iiint_{E}1dV=\int_{x=0}^{x=1}\;\int_{y=0}^{y=1-x}\;\int_{z=0}^{z=1-x-y}1dz\;dy\;dx=\frac{1}{6}.$

Hence the average value is ${T}_{\text{ave}}=\frac{147\text{/}40}{1\text{/}6}=\frac{6(147)}{40}=\frac{441}{20}$ degrees Celsius.

**Checkpoint 5.26.** Find the average value of the function $f(x,y,z)=xyz$ over the cube with sides of length $4$ units in the first octant with one vertex at the origin and edges parallel to the coordinate axes.

**Solution.** ${f}_{\text{ave}}=8$

**Hint.** Follow the steps in the previous example.

### Key Concepts

- To compute a triple integral we use Fubini’s theorem, which states that if $f(x,y,z)$ is continuous on a rectangular box $B=[a,b]\;\times \;[c,d]\;\times \;[e,f],$ then
  $$\iiint_{B}f(x,y,z)dV=\int_{e}^{f}\;\int_{c}^{d}\;\int_{a}^{b}f(x,y,z)dx\;dy\;dz$$
  and is also equal to any of the other five possible orderings for the iterated triple integral.
- To compute the volume of a general solid bounded region $E$ we use the triple integral
  $$V(E)=\iiint_{E}1dV.$$
- Interchanging the order of the iterated integrals does not change the answer. As a matter of fact, interchanging the order of integration can help simplify the computation.
- To compute the average value of a function over a general three-dimensional region, we use
  $${f}_{\text{ave}}=\frac{1}{V(E)}\iiint_{E}f(x,y,z)dV.$$

### Key Equations

|  |  |
|---|---|
| **Triple integral** | $\lim_{l,m,n\to \infty }\sum_{i=1}^{l}\sum_{j=1}^{m}\sum_{k=1}^{n}f({x}_{ijk}^{*},{y}_{ijk}^{*},{z}_{ijk}^{*})\Delta x\Delta y\Delta z=\iiint_{B}f(x,y,z)dV$ |

### Exercises

In the following exercises, evaluate the triple integrals over the rectangular solid box $B.$

**1.** $\iiint_{B}(2x+3{y}^{2}+4{z}^{3})dV,$ where $B=\{(x,y,z)|0\le x\le 1,0\le y\le 2,0\le z\le 3\}$

**Solution.** $192$

**2.** $\iiint_{B}(xy+yz+xz)dV,$ where $B=\{(x,y,z)|1\le x\le 2,0\le y\le 2,1\le z\le 3\}$

**3.** $\iiint_{B}(x\;\cos  \;y+z)dV,$ where $B=\{(x,y,z)|0\le x\le 1,0\le y\le pi,-1\le z\le 1\}$

**Solution.** $0$

**4.** $\iiint_{B}(z\;\sin  \;x+{y}^{2})dV,$ where $B=\{(x,y,z)|0\le x\le pi,0\le y\le 1,-1\le z\le 2\}$

In the following exercises, change the order of integration by integrating first with respect to $z,$ then $x,$ then $y.$

**5.** $\int_{0}^{1}\;\int_{1}^{2}\;\int_{2}^{3}({x}^{2}+\ln  \;y+z)dx\;dy\;dz$

**Solution.** $\int_{1}^{2}\;\int_{2}^{3}\;\int_{0}^{1}({x}^{2}+\ln  \;y+z)dz\;dx\;dy=\frac{35}{6}+2\;\ln  \;2$

**6.** $\int_{-1}^{1}\;\int_{0}^{3}\;\int_{0}^{1}(z{e}^{x}+2y)dx\;dy\;dz$

**7.** $\int_{-1}^{2}\;\int_{1}^{3}\;\int_{0}^{4}({x}^{2}z+\frac{1}{y})dx\;dy\;dz$

**Solution.** $\int_{1}^{3}\;\int_{0}^{4}\;\int_{-1}^{2}({x}^{2}z+\frac{1}{y})dz\;dx\;dy=64+12\;\ln  \;3$

**8.** $\int_{1}^{2}\;\int_{-2}^{-1}\;\int_{0}^{1}\frac{x+y}{z}dx\;dy\;dz$

**9.** Let $F,G,\;\text{and}\;H$ be continuous functions on $[a,b],[c,d],$ and $[e,f],$ respectively, where $a,b,c,d,e,\;\text{and}\;f$ are real numbers such that $a<b,c<d,\;\text{and}\;e<f.$ Show that

$$\int_{a}^{b}\;\int_{c}^{d}\;\int_{e}^{f}F(x)G(y)H(z)dz\;dy\;dx=(\int_{a}^{b}F(x)dx)(\int_{c}^{d}G(y)dy)(\int_{e}^{f}H(z)dz).$$

**10.** Let $F,G,\;\text{and}\;H$ be differential functions on $[a,b],[c,d],$ and $[e,f],$ respectively, where $a,b,c,d,e,\;\text{and}\;f$ are real numbers such that $a<b,c<d,\;\text{and}\;e<f.$ Show that

$$\int_{a}^{b}\;\int_{c}^{d}\;\int_{e}^{f}{F}^{\prime }(x){G}^{\prime }(y){H}^{\prime }(z)dz\;dy\;dx=[F(b)-F(a)]\;[G(d)-G(c)]\;[H(f)-H(e)].$$

In the following exercises, evaluate the triple integrals over the bounded region $E=\{(x,y,z)|a\le x\le b,{h}_{1}(x)\le y\le {h}_{2}(x),e\le z\le f\}.$

**11.** $\iiint_{E}(2x+5y+7z)dV,$ where $E=\{(x,y,z)|0\le x\le 1,0\le y\le -x+1,1\le z\le 2\}$

**Solution.** $\frac{77}{12}$

**12.** $\iiint_{E}(y\;\ln  \;x+z)dV,$ where $E=\{(x,y,z)|1\le x\le e,0\le y\le \ln  \;x,0\le z\le 1\}$

**13.** $\iiint_{E}(\sin  \;x+\sin  \;y)dV,$ where $E=\{(x,y,z)|0\le x\le \frac{pi}{2},-\cos  \;x\le y\le \cos  \;x,-1\le z\le 1\}$

**Solution.** $2$

**14.** $\iiint_{E}(xy+yz+xz)dV,$ where $E=\{(x,y,z)|0\le x\le 1,-{x}^{2}\le y\le {x}^{2},0\le z\le 1\}$

In the following exercises, evaluate the triple integrals over the indicated bounded region $E.$

**15.** $\iiint_{E}(x+2yz)dV,$ where $E=\{(x,y,z)|0\le x\le 1,0\le y\le x,0\le z\le 5-x-y\}$

**Solution.** $\frac{439}{120}$

**16.** $\iiint_{E}({x}^{3}+{y}^{3}+{z}^{3})dV,$ where $E=\{(x,y,z)|0\le x\le 2,0\le y\le 2x,0\le z\le 4-x-y\}$

**17.** $\iiint_{E}y\;dV,$ where $E=\{(x,y,z)|-1\le x\le 1,-\sqrt{1-{x}^{2}}\le y\le \sqrt{1-{x}^{2}},0\le z\le 1-{x}^{2}-{y}^{2}\}$

**Solution.** $0$

**18.** $\iiint_{E}x\;dV,$ where $E=\{(x,y,z)|-2\le x\le 2,-\sqrt{4-{x}^{2}}\le y\le \sqrt{4-{x}^{2}},0\le z\le 4-{x}^{2}-{y}^{2}\}$

In the following exercises, evaluate the triple integrals over the bounded region $E$ of the form $E=\{(x,y,z)|{g}_{1}(y)\le x\le {g}_{2}(y),c\le y\le d,e\le z\le f\}.$

**19.** $\iiint_{E}{x}^{2}dV,$ where $E=\{(x,y,z)|1-{y}^{2}\le x\le {y}^{2}-1,-1\le y\le 1,1\le z\le 2\}$

**Solution.** $-\frac{64}{105}$

**20.** $\iiint_{E}(\sin  \;x+y)dV,$ where $E=\{(x,y,z)|-{y}^{4}\le x\le {y}^{4},0\le y\le 2,0\le z\le 4\}$

**21.** $\iiint_{E}(x-yz)dV,$ where $E=\{(x,y,z)|-{y}^{6}\le x\le \sqrt{y},0\le y\le 1,-1\le z\le 1\}$

**Solution.** $\frac{11}{26}$

**22.** $\iiint_{E}zdV,$ where $E=\{(x,y,z)|2-2y\le x\le 2+\sqrt{y},0\le y\le 1,2\le z\le 3\}$

In the following exercises, evaluate the triple integrals over the bounded region

$$E=\{(x,y,z)|{g}_{1}(y)\le x\le {g}_{2}(y),c\le y\le d,{u}_{1}(x,y)\le z\le {u}_{2}(x,y)\}.$$

**23.** $\iiint_{E}zdV,$ where $E=\{(x,y,z)|-y\le x\le y,0\le y\le 1,0\le z\le 1-{x}^{4}-{y}^{4}\}$

**Solution.** $\frac{113}{450}$

**24.** $\iiint_{E}(xz+1)dV,$ where $E=\{(x,y,z)|0\le x\le \sqrt{y},0\le y\le 2,0\le z\le 1-{x}^{2}-{y}^{2}\}$

**25.** $\iiint_{E}(x-z)dV,$ where $E=\{(x,y,z)|-\sqrt{1-{y}^{2}}\le x\le 0,0\le y\le \frac{1}{2},0\le z\le 1-{x}^{2}-{y}^{2}\}$

**Solution.** $\frac{-609-216\sqrt{3}-80\mathrm{π}}{5760}\approx -0.21431$

**26.** $\iiint_{E}(x+y)dV,$ where $E=\{(x,y,z)|0\le x\le \sqrt{1-{y}^{2}},0\le y\le 1,0\le z\le 1-x\}$

In the following exercises, evaluate the triple integrals over the bounded region

$E=\{(x,y,z)|(x,y)\in D,{u}_{1}(x,y)\le z\le {u}_{2}(x,y)\},$ where $D$ is the projection of $E$ onto the $xy$-plane.

**27.** $\iint_{D}(\int_{1}^{2}(x+z)dz)dA,$ where $D=\{(x,y)|{x}^{2}+{y}^{2}\le 1\}$

**Solution.** $\frac{3pi}{2}$

**28.** $\iint_{D}(\int_{1}^{3}x(z+1)dz)dA,$ where $D=\{(x,y)|{x}^{2}-{y}^{2}\ge 1,1\le x\le \sqrt{5}\}$

**29.** $\iint_{D}(\int_{0}^{10-x-y}(x+2z)dz)dA,$ where $D=\{(x,y)|y\ge 0,x\ge 0,x+y\le 10\}$

**Solution.** $1250$

**30.** $\iint_{D}(\int_{0}^{4{x}^{2}+4{y}^{2}}y\;dz)dA,$ where $D=\{(x,y)|{x}^{2}+{y}^{2}\le 4,y\ge 1,x\ge 0\}$

**31.** The solid $E$ bounded by ${y}^{2}+{z}^{2}=9,z=0,x=0,$ and $x=5$ is shown in the following figure. Evaluate the integral $\iiint_{E}z\;dV$ by integrating first with respect to $z,$ then $y,\;\text{and then}\;x.$

![A solid arching shape that reaches its maximum along the y axis with z = 3. The shape reach zero at y = plus or minus 3, and the graph is truncated at x = 0 and 5.](images/CNX_Calc_Figure_15_04_201.jpg)

**Solution.** $\int_{0}^{5}\;\int_{-3}^{3}\;\int_{0}^{\sqrt{9-{y}^{2}}}z\;dz\;dy\;dx=90$

**32.** The solid $E$ bounded by $y=\sqrt{x},$ $x=4,$ $y=0,$ $z=-2$, and $z=1$ is given in the following figure. Evaluate the integral $\iiint_{E}xyz\;dV$ by integrating first with respect to $x,$ then $y,$ and then $z.$

![A quarter section of an oval cylinder with z from negative 2 to positive 1. The solid is bounded by y = 0 and x = 4, and the top of the shape runs from (0, 0, 1) to (4, 2, 1) in a gentle arc.](images/CNX_Calc_Figure_15_04_202.jpg)

**33.** **[T]** The volume of a solid $E$ is given by the integral $\int_{-2}^{0}\;\int_{x}^{0}\;\int_{0}^{{x}^{2}+{y}^{2}}dz\;dy\;dx.$ Use a computer algebra system (CAS) to graph $E$ and find its volume. Round your answer to two decimal places.

**Solution.** $V=5.33$

![A complex shape that starts at the origin and reaches its maximum at (negative 2, negative 2, 8). The shape is truncated by the x = y plane, the x = 0 plane, the y = negative 2 plane, the z = 0 plane, and a complex triangular-like shape with curved edges and sides (negative 2, negative 2, 8), (0, 0, 0), and (0, negative 2, 4).](images/CNX_Calc_Figure_15_04_203.jpg)

**34.** **[T]** The volume of a solid $E$ is given by the integral $\int_{-1}^{0}\;\int_{-{x}^{2}}^{0}\;\int_{0}^{1+\sqrt{{x}^{2}+{y}^{2}}}dz\;dy\;dx.$ Use a CAS to graph $E$ and find its volume $V.$ Round your answer to two decimal places.

In the following exercises, use two circular permutations of the variables $x,y,\;\text{and}\;z$ to write new integrals whose values equal the value of the original integral. A circular permutation of $x,y,\;\text{and}\;z$ is the arrangement of the numbers in one of the following orders: $y,z,\;\text{and}\;x\;\text{or}\;z,x,\;\text{and}\;y.$

**35.** $\int_{0}^{1}\;\int_{1}^{3}\;\int_{2}^{4}({x}^{2}{z}^{2}+1)dx\;dy\;dz$

**Solution.** $\int_{0}^{1}\;\int_{1}^{3}\;\int_{2}^{4}({y}^{2}{z}^{2}+1)dz\;dx\;dy;$ $\int_{0}^{1}\;\int_{1}^{3}\;\int_{2}^{4}({x}^{2}{y}^{2}+1)dy\;dz\;dx$

**36.** $\int_{1}^{3}\;\int_{0}^{1}\;\int_{0}^{\text{-y}+1}(2y+5z+7x)dz\;dy\;dx$

**37.** $\int_{0}^{1}\;\int_{-y}^{y}\;\int_{0}^{1-{x}^{4}-{y}^{4}}{e}^{x}\;dz\;dx\;dy$

**Solution.** $\int_{0}^{1}\;\int_{\text{-z}}^{z}\;\int_{0}^{1-{y}^{4}-{z}^{4}}{e}^{x}\;dx\;dy\;dz; \int_{0}^{1}\;\int_{\text{-x}}^{x}\;\int_{0}^{1-{z}^{4}-{x}^{4}}\ln  z\;dy\;dz\;dx$

**38.** $\int_{-1}^{1}\;\int_{0}^{1}\;\int_{-{y}^{6}}^{\sqrt{y}}(x+yz)dx\;dy\;dz$

**39.** Set up the integral that gives the volume of the solid $E$ bounded by ${y}^{2}={x}^{2}+{z}^{2}$ and $y=a,$ where $a>0$ and $y \ge  0$

**Solution.** $V=\int_{-a}^{a}\;\int_{-\sqrt{{a}^{2}-{z}^{2}}}^{\sqrt{{a}^{2}-{z}^{2}}}\int_{\sqrt{{x}^{2}+{z}^{2}}}^{a}dy\;dx\;dz$

**40.** Set up the integral that gives the volume of the solid $E$ bounded by $x={y}^{2}+{z}^{2}$ and $x={a}^{2},$ where $a>0.$

**41.** Find the average value of the function $f(x,y,z)=x+y+z$ over the parallelepiped determined by $x=0,x=1,y=0,y=3,z=0,$ and $z=5.$

**Solution.** $\frac{9}{2}$

**42.** Find the average value of the function $f(x,y,z)=xyz$ over the solid $E=[0,1]\;\times \;[0,1]\;\times \;[0,1]$ situated in the first octant.

**43.** Find the volume of the solid $E$ that lies under the plane $x+y+z=9$ and whose projection onto the $xy$-plane is bounded by $x=\sqrt{y-1},x=0,$ and $x+y=7.$

**Solution.** $\frac{156}{5}$

**44.** Find the volume of the solid *E* that lies under the plane $2x+y+z=8$ and whose projection onto the $xy$-plane is bounded by $x={\sin  }^{-1}y,y=0,$ and $x=\frac{pi}{2}.$

**45.** Consider the pyramid with the base in the $xy$-plane of $[-2,2]\;\times \;[-2,2]$ and the vertex at the point $(0,0,8).$

1. Show that the equations of the planes of the lateral faces of the pyramid are $4y+z=8,$ $4y-z=-8,$ $4x+z=8,$ and $-4x+z=8.$
2. Find the volume of the pyramid.

**Solution.** a. Answers may vary; b. $\frac{128}{3}$

**46.** Consider the pyramid with the base in the $xy$-plane of $[-3,3]\;\times \;[-3,3]$ and the vertex at the point $(0,0,9).$

1. Show that the equations of the planes of the side faces of the pyramid are $3x+z=9,-3x+z=9,-3y+z=9,\text{and}3y+z=9$
2. Find the volume of the pyramid.

**47.** The solid $E$ bounded by the sphere of equation ${x}^{2}+{y}^{2}+{z}^{2}={r}^{2}$ with $r>0$ and located in the first octant is represented in the following figure.

![The eighth of a sphere of radius 2 with center at the origin for positive x, y, and z.](images/CNX_Calc_Figure_15_04_205.jpg)

1. Write the triple integral that gives the volume of $E$ by integrating first with respect to $z,$ then with $y,$ and then with $x.$
2. Rewrite the integral in part a. as an equivalent integral in five other orders.

**Solution.** a. $\int_{0}^{r}\;\int_{0}^{\sqrt{{r}^{2}-{x}^{2}}}\;\int_{0}^{\sqrt{{r}^{2}-{x}^{2}-{y}^{2}}}dz\;dy\;dx;$ b. $\int_{0}^{r}\;\int_{0}^{\sqrt{{r}^{2}-{y}^{2}}}\;\int_{0}^{\sqrt{{r}^{2}-{x}^{2}-{y}^{2}}}dz\;dx\;dy,$ $\int_{0}^{r}\;\int_{0}^{\sqrt{{r}^{2}-{z}^{2}}}\;\int_{0}^{\sqrt{{r}^{2}-{x}^{2}-{z}^{2}}}dy\;dx\;dz,$ $\int_{0}^{r}\;\int_{0}^{\sqrt{{r}^{2}-{x}^{2}}}\;\int_{0}^{\sqrt{{r}^{2}-{x}^{2}-{z}^{2}}}dy\;dz\;dx,$ $\int_{0}^{r}\;\int_{0}^{\sqrt{{r}^{2}-{z}^{2}}}\;\int_{0}^{\sqrt{{r}^{2}-{y}^{2}-{z}^{2}}}dx\;dy\;dz,$ $\int_{0}^{r}\;\int_{0}^{\sqrt{{r}^{2}-{y}^{2}}}\;\int_{0}^{\sqrt{{r}^{2}-{y}^{2}-{z}^{2}}}dx\;dz\;dy$

**48.** The solid $E$ bounded by the equation $9{x}^{2}+4{y}^{2}+{z}^{2}=1$ and located in the first octant is represented in the following figure.

![In the first octant, a complex shape is shown that is roughly a solid ovoid with center the origin, height 1, width 0.5, and length 0.35.](images/CNX_Calc_Figure_15_04_206.jpg)

1. Write the triple integral that gives the volume of $E$ by integrating first with respect to $z,$ then with $y,$ and then with $x.$
2. Rewrite the integral in part a. as an equivalent integral in five other orders.

**49.** Find the volume of the prism with vertices $(0,0,0),(2,0,0),(2,3,0),$ $(0,3,0),(0,0,1),\;\text{and}\;(2,0,1).$

**Solution.** $3$

**50.** Find the volume of the prism with vertices $(0,0,0),(4,0,0),(4,6,0),$ $(0,6,0),(0,0,1),\;\text{and}\;(4,0,1).$

**51.** The solid $E$ bounded by $z=10-2x-y$ and situated in the first octant is given in the following figure. Find the volume of the solid.

![A tetrahedron bounded by the x y, y z, and x z planes and a triangle with vertices (0, 0, 10), (5, 0, 0), and (0, 10, 0).](images/CNX_Calc_Figure_15_04_207.jpg)

**Solution.** $\frac{250}{3}$

**52.** The solid $E$ bounded by $z=1-{x}^{2}$ and $y=5$ and situated in the first octant is given in the following figure. Find the volume of the solid.

![A complex shape in the first octant with height 1, width 5, and length 1. The shape appears to be a slightly deformed quarter of a cylinder of radius 1 and width 5.](images/CNX_Calc_Figure_15_04_208.jpg)

**53.** The midpoint rule for the triple integral $\iiint_{B}f(x,y,z)dV$ over the rectangular solid box $B$ is a generalization of the midpoint rule for double integrals. The region $B$ is divided into subboxes of equal sizes and the integral is approximated by the triple Riemann sum $\sum_{i=1}^{l}\sum_{j=1}^{m}\sum_{k=1}^{n}f(\overset{-}{{x}_{i}},\overset{-}{{y}_{j}},\overset{-}{{z}_{k}})\Delta V,$ where $(\overset{-}{{x}_{i}},\overset{-}{{y}_{j}},\overset{-}{{z}_{k}})$ is the center of the box ${B}_{ijk}$ and $\Delta V$ is the volume of each subbox. Apply the midpoint rule to approximate $\iiint_{B}{x}^{2}dV$ over the solid $B=\{(x,y,z)|0\le x\le 1,0\le y\le 1,0\le z\le 1\}$ by using a partition of eight cubes of equal size. Round your answer to three decimal places.

**Solution.** $\frac{5}{16}\approx 0.313$

**54.** **[T]**

1. Apply the midpoint rule to approximate $\iiint_{B}{e}^{-{x}^{2}}dV$ over the solid $B=\{(x,y,z)|0\le x\le 1,0\le y\le 1,0\le z\le 1\}$ by using a partition of eight cubes of equal size. Round your answer to three decimal places.
2. Use a CAS to improve the above integral approximation in the case of a partition of ${n}^{3}$ cubes of equal size, where $n=3,4\text{,}\dots \text{,}\;10.$

**55.** Suppose that the temperature in degrees Celsius at a point $(x,y,z)$ of a solid $E$ bounded by the coordinate planes and $x+y+z=5$ is $T(x,y,z)=xz+5z+10.$ Find the average temperature over the solid.

**Solution.** $\frac{35}{2}$

**56.** Suppose that the temperature in degrees Fahrenheit at a point $(x,y,z)$ of a solid $E$ bounded by the coordinate planes and $x+y+z=5$ is $T(x,y,z)=x+y+xy.$ Find the average temperature over the solid.

**57.** Show that the volume of a right square pyramid of height $h$ and side length $a$ is $v=\frac{h{a}^{2}}{3}$ by using triple integrals.

**58.** Show that the volume of a regular right hexagonal prism of edge length $a$ is $\frac{3{a}^{3}\sqrt{3}}{2}$ by using triple integrals.

**59.** Show that the volume of a regular right hexagonal pyramid of edge length $a$ is $\frac{{a}^{3}\sqrt{3}}{2}$ by using triple integrals.

**60.** If the charge density at an arbitrary point $(x,y,z)$ of a solid $E$ is given by the function $rho(x,y,z),$ then the total charge inside the solid is defined as the triple integral $\iiint_{E}rho(x,y,z)dV.$ Assume that the charge density of the solid $E$ enclosed by the paraboloids $x=5-{y}^{2}-{z}^{2}$ and $x={y}^{2}+{z}^{2}-5$ is equal to the distance from an arbitrary point of $E$ to the origin. Set up the integral that gives the total charge inside the solid $E.$

### Key Terms

- **triple integral** — the triple integral of a continuous function $f(x,y,z)$ over a rectangular solid box $B$ is the limit of a Riemann sum for a function of three variables, if this limit exists


## 5.5. Triple Integrals in Cylindrical and Spherical Coordinates


**Learning Objectives.**

- Evaluate a triple integral by changing to cylindrical coordinates.
- Evaluate a triple integral by changing to spherical coordinates.

Earlier in this chapter we showed how to convert a double integral in rectangular coordinates into a double integral in polar coordinates in order to deal more conveniently with problems involving circular symmetry. A similar situation occurs with triple integrals, but here we need to distinguish between cylindrical symmetry and spherical symmetry. In this section we convert triple integrals in rectangular coordinates into a triple integral in either cylindrical or spherical coordinates.

Also recall the chapter opener, which showed the opera house l’Hemisphèric in Valencia, Spain. It has four sections with one of the sections being a theater in a five-story-high sphere (ball) under an oval roof as long as a football field. Inside is an IMAX screen that changes the sphere into a planetarium with a sky full of $9000$ twinkling stars. Using triple integrals in spherical coordinates, we can find the volumes of different geometric shapes like these.

### Review of Cylindrical Coordinates

As we have seen earlier, in two-dimensional space ${ℝ}^{2},$ a point with rectangular coordinates $(x,y)$ can be identified with $(r,theta)$ in polar coordinates and vice versa, where $x=r\;\cos  \;theta,$ $y=r\;\sin  \;theta,$ ${r}^{2}={x}^{2}+{y}^{2}$ and $\tan  \;theta=(\frac{y}{x})$ are the relationships between the variables.

In three-dimensional space ${ℝ}^{3},$ a point with rectangular coordinates $(x,y,z)$ can be identified with cylindrical coordinates $(r,theta,z)$ and vice versa. We can use these same conversion relationships, adding $z$ as the vertical distance to the point from the $xy$-plane as shown in the following figure.

![Cylindrical coordinates are similar to polar coordinates with a vertical $z$ coordinate added.](images/CNX_Calc_Figure_15_05_001.jpg)

To convert from rectangular to cylindrical coordinates, we use the conversion $x=r\;\cos  \;theta$ and $y=r\;\sin  \;theta.$ To convert from cylindrical to rectangular coordinates, we use ${r}^{2}={x}^{2}+{y}^{2}$ and $\tan  theta=\frac{y}{x}.$ The $z$-coordinate remains the same in both cases.

In the two-dimensional plane with a rectangular coordinate system, when we say $x=k$ (constant) we mean an unbounded vertical line parallel to the $y$-axis and when $y=l$ (constant) we mean an unbounded horizontal line parallel to the $x$-axis. With the polar coordinate system, when we say $r=c$ (constant), we mean a circle of radius $c$ units and when $theta=alpha$ (constant) we mean an infinite ray making an angle $alpha$ with the positive $x$-axis.

Similarly, in three-dimensional space with rectangular coordinates $(x,y,z),$ the equations $x=k,y=l,$ and $z=m,$ where $k,l,$ and
$m$ are constants, represent unbounded planes parallel to the $yz$-plane, $xz$-plane and $xy$-plane, respectively. With cylindrical coordinates
$(r,theta,z),$ by $r=c,theta=alpha,$ and $z=m,$ where $c,alpha,$ and $m$ are constants, we mean an unbounded vertical cylinder with the $z$-axis as its radial axis; a plane making a constant angle $alpha$ with the $xz$-plane; and an unbounded horizontal plane parallel to the $xy$-plane, respectively. This means that the circular cylinder ${x}^{2}+{y}^{2}={c}^{2}$ in rectangular coordinates can be represented simply as $r=c$ in cylindrical coordinates. (Refer to Cylindrical and Spherical Coordinates for more review.)

### Integration in Cylindrical Coordinates

Triple integrals can often be more readily evaluated by using cylindrical coordinates instead of rectangular coordinates. Some common equations of surfaces in rectangular coordinates along with corresponding equations in cylindrical coordinates are listed in Section 5.5. These equations will become handy as we proceed with solving problems using triple integrals.

|  |  |  |  |  |
|---|---|---|---|---|
|  | ${x}^{2}+{y}^{2}={c}^{2}$ | ${z}^{2}={c}^{2}({x}^{2}+{y}^{2})$ | ${x}^{2}+{y}^{2}+{z}^{2}={c}^{2}$ | $z=c({x}^{2}+{y}^{2})$ |
|  | $r=c$ | $z=cr$ | ${r}^{2}+{z}^{2}={c}^{2}$ | $z=c{r}^{2}$ |

As before, we start with the simplest bounded region $B$ in ${ℝ}^{3},$ to describe in cylindrical coordinates, in the form of a cylindrical box, $B=\{(r,theta,z)|a\le r\le b,alpha\le theta\le beta,c\le z\le d\}$ (Figure 5.50). Suppose we divide each interval into $l,m\;\text{and}\;n$ subdivisions such that $\Delta r=\frac{b-a}{l},\Delta theta=\frac{beta-alpha}{m},$ and $\Delta z=\frac{d-c}{n}.$ Then we can state the following definition for a triple integral in cylindrical coordinates.

![A cylindrical box $B$ described by cylindrical coordinates.](images/CNX_Calc_Figure_15_05_002.jpg)

> **Definition.** Consider the cylindrical box (expressed in cylindrical coordinates)
> $$B=\{(r,theta,z)|a\le r\le b,alpha\le theta\le beta,c\le z\le d\}.$$
> If the function $f(r,theta,z)$ is continuous on $B$ and if $({r}_{ijk}^{*},{theta}_{ijk}^{*},{z}_{ijk}^{*})$ is any sample point in the cylindrical subbox ${B}_{ijk}=[{r}_{i-1},{r}_{i}]\;\times \;[{theta}_{j-1},{theta}_{j}]\;\times \;[{z}_{k-1},{z}_{k}]$ (Figure 5.50), then we can define the *triple integral in cylindrical coordinates* as the limit of a triple Riemann sum, provided the following limit exists:
> $$\lim_{l,m,n\to \infty }\sum_{i=1}^{l}\sum_{j=1}^{m}\sum_{k=1}^{n}f({r}_{ijk}^{*},{theta}_{ijk}^{*},{z}_{ijk}^{*}){r}_{ijk}^{*}\Delta r\Delta theta\Delta z.$$

Note that if $g(x,y,z)$ is the function in rectangular coordinates and the box $B$ is expressed in rectangular coordinates, then the triple integral $\iiint_{B}g(x,y,z)dV$ is equal to the triple integral $\iiint_{B}g(r\;\cos  \;theta,r\;\sin  \;theta,z)r\;dr\;dtheta\;dz$ and we have

$$\iiint_{B}g(x,y,z)dV=\iiint_{B}g(r\;\cos  \;theta,r\;\sin  \;theta,z)r\;dr\;dtheta\;dz=\iiint_{B}f(r,theta,z)r\;dr\;dtheta\;dz.$$

As mentioned in the preceding section, all the properties of a double integral work well in triple integrals, whether in rectangular coordinates or cylindrical coordinates. They also hold for iterated integrals. To reiterate, in cylindrical coordinates, Fubini’s theorem takes the following form:

> **Fubini’s Theorem in Cylindrical Coordinates.** Suppose that $g(x,y,z)$ is continuous on a portion of a circular cylinder $B,$ which when described in cylindrical coordinates looks like $B=\{(r,theta,z)|a\le r\le b,alpha\le theta\le beta,c\le z\le d\}.$
> Then $g(x,y,z)=g(r\;\cos  \;theta,r\;\sin  \;theta,z)=f(r,theta,z)$ and
> $$\iiint_{B}g(x,y,z)dV=\int_{c}^{d}\;\int_{alpha}^{beta}\;\int_{a}^{b}f(r,theta,z)r\;dr\;dtheta\;dz.$$

The iterated integral may be replaced equivalently by any one of the other five iterated integrals obtained by integrating with respect to the three variables in other orders.

Cylindrical coordinate systems work well for solids that are symmetric around an axis, such as cylinders and cones. Let us look at some examples before we define the triple integral in cylindrical coordinates on general cylindrical regions.

**Example 5.43.** *Evaluating a Triple Integral over a Cylindrical Box.* Evaluate the triple integral $\iiint_{B}(zr\;\sin  \;theta)r\;dr\;dtheta\;dz$ where the cylindrical box $B$ is $B=\{(r,theta,z)|0\le r\le 2,0\le theta\le pi\text{/}2,0\le z\le 4\}.$

**Solution.** As stated in Fubini’s theorem, we can write the triple integral as the iterated integral

$$\iiint_{B}(zr\;\sin  \;theta)r\;dr\;dtheta\;dz={\int }_{theta=0}^{theta=pi\text{/}2}{\int }_{r=0}^{r=2}{\int }_{z=0}^{z=4}(zr\;\sin  \;theta)r\;dz\;dr\;dtheta.$$

The evaluation of the iterated integral is straightforward. Each variable in the integral is independent of the others, so we can integrate each variable separately and multiply the results together. This makes the computation much easier:

$$\begin{matrix}\\\\\\\\\;{\int }_{theta=0}^{theta=pi\text{/}2}{\int }_{r=0}^{r=2}{\int }_{z=0}^{z=4}(zr\;\sin  \;theta)r\;dz\;dr\;dtheta\\=({\int }_{0}^{pi\text{/}2}\sin  \;theta\;dtheta)({\int }_{0}^{2}{r}^{2}dr)({\int }_{0}^{4}z\;dz)=({-\cos  \;theta|}_{0}^{pi\text{/}2})({\frac{{r}^{3}}{3}|}_{0}^{2})({\frac{{z}^{2}}{2}|}_{0}^{4})=\frac{64}{3}.\end{matrix}$$

**Checkpoint 5.27.** Evaluate the triple integral $\int_{theta=0}^{theta=pi}\;\int_{r=0}^{r=1}\;\int_{z=0}^{z=4}(rz\;\sin  \;theta)rdzdrdtheta.$

**Solution.** $\frac{16}{3}$

**Hint.** Follow the same steps as in the previous example.

If the cylindrical region over which we have to integrate is a general solid, we look at the projections onto the coordinate planes. Hence the triple integral of a continuous function $f(r,theta,z)$ over a general solid region $E=\{(r,theta,z)|(r,theta)\in D,{u}_{1}(r,theta)\le z\le {u}_{2}(r,theta)\}$ in ${ℝ}^{3},$ where $D$ is the projection of $E$ onto the $rtheta$-plane, is

$$\iiint_{E}f(r,theta,z)r\;dr\;dtheta\;dz=\iint_{D}[\int_{{u}_{1}(r,theta)}^{{u}_{2}(r,theta)}f(r,theta,z)dz]r\;dr\;dtheta.$$

In particular, if $D=\{(r,theta)|{g}_{1}(theta)\le r\le {g}_{2}(theta),alpha\le theta\le beta\},$ then we have

$$\iiint_{E}f(r,theta,z)r\;dr\;dtheta=\int_{theta=alpha}^{theta=beta}\;\int_{r={g}_{1}(theta)}^{r={g}_{2}(theta)}\;\int_{z={u}_{1}(r,theta)}^{z={u}_{2}(r,theta)}f(r,theta,z)r\;dz\;dr\;dtheta.$$

Similar formulas exist for projections onto the other coordinate planes. We can use polar coordinates in those planes if necessary.

**Example 5.44.** *Setting up a Triple Integral in Cylindrical Coordinates over a General Region.* Consider the region $E$ inside the right circular cylinder with equation $r=2\;\sin  \;theta,$ bounded below by the $rtheta$-plane and bounded above by the sphere with radius $4$ centered at the origin (Figure 5.51). Set up a triple integral over this region with a function $f(r,theta,z)$ in cylindrical coordinates.

![Setting up a triple integral in cylindrical coordinates over a cylindrical region.](images/CNX_Calc_Figure_15_05_003.jpg)

**Solution.** First, identify that the equation for the sphere is ${r}^{2}+{z}^{2}=16.$ We can see that the limits for $z$ are from $0$ to $z=\sqrt{16-{r}^{2}}.$ Then the limits for $r$ are from $0$ to $r=2\;\sin  \;theta.$ Finally, the limits for $theta$ are from $0$ to $pi.$ Hence the region is

$$E=\{(r,theta,z)|0\le theta\le pi,0\le r\le 2\;\sin  \;theta,0\le z\le \sqrt{16-{r}^{2}}\}.$$

Therefore, the triple integral is

$$\iiint_{E}f(r,theta,z)r\;dz\;dr\;dtheta=\int_{theta=0}^{theta=pi}\;\int_{r=0}^{r=2\;\sin  \;theta}\;\int_{z=0}^{z=\sqrt{16-{r}^{2}}}f(r,theta,z)r\;dz\;dr\;dtheta.$$

**Checkpoint 5.28.** Consider the region $E$ inside the right circular cylinder with equation $r=2\;\sin  \;theta,$ bounded below by the $rtheta$-plane and bounded above by $z=4-y.$ Set up a triple integral with a function $f(r,theta,z)$ in cylindrical coordinates.

**Solution.** $\iiint_{E}f(r,theta,z)r\;dz\;dr\;dtheta=\int_{theta=0}^{theta=pi}\;\int_{r=0}^{r=2\;\sin  \;theta}\;\int_{z=0}^{z=4-r\;\sin  \;theta}f(r,theta,z)r\;dz\;dr\;dtheta.$

**Hint.** Analyze the region, and draw a sketch.

**Example 5.45.** *Setting up a Triple Integral in Two Ways.* Let $E$ be the region bounded below by the cone $z=\sqrt{{x}^{2}+{y}^{2}}$ and above by the paraboloid $z=2-{x}^{2}-{y}^{2}.$ (Figure 5.52). Set up a triple integral in cylindrical coordinates to find the volume of the region, using the following orders of integration:

1. $dz\;dr\;dtheta$
2. $dr\;dz\;dtheta.$
  images/CNX_Calc_Figure_15_05_004.jpg

**Solution.** 1. The cone is of radius 1 where it meets the paraboloid. Since $z=2-{x}^{2}-{y}^{2}=2-{r}^{2}$ and $z=\sqrt{{x}^{2}+{y}^{2}}=r$ (assuming $r$ is nonnegative), we have $2-{r}^{2}=r.$ Solving, we have ${r}^{2}+r-2=(r+2)(r-1)=0.$ Since $r\ge 0,$ we have $r=1.$ Therefore $z=1.$ So the intersection of these two surfaces is a circle of radius $1$ in the plane $z=1.$ The cone is the lower bound for $z$ and the paraboloid is the upper bound. The projection of the region onto the $xy$-plane is the circle of radius $1$ centered at the origin. 
Thus, we can describe the region as
  $$E=\{(r,theta,z)|0\le theta\le 2pi,0\le r\le 1,r\le z\le 2-{r}^{2}\}.$$
  Hence the integral for the volume is
  $$V=\int_{theta=0}^{theta=2pi}\;\int_{r=0}^{r=1}\;\int_{z=r}^{z=2-{r}^{2}}r\;dz\;dr\;dtheta.$$
2. We can also write the cone surface as $r=z$ and the paraboloid as ${r}^{2}=2-z.$ The lower bound for $r$ is zero, but the upper bound is sometimes the cone and the other times it is the paraboloid. The plane $z=1$ divides the region into two regions. Then the region can be described as
  $$\begin{matrix}E & =\{(r,theta,z)|0\le theta\le 2pi,0\le z\le 1,0\le r\le z\}\\ & \cup \{(r,theta,z)|0\le theta\le 2pi,1\le z\le 2,0\le r\le \sqrt{2-z}\}.\end{matrix}$$
  Now the integral for the volume becomes
  $$V=\int_{theta=0}^{theta=2pi}\;\int_{z=0}^{z=1}\;\int_{r=0}^{r=z}r\;dr\;dz\;dtheta+\int_{theta=0}^{theta=2pi}\;\int_{z=1}^{z=2}\;\int_{r=0}^{r=\sqrt{2-z}}r\;dr\;dz\;dtheta.$$

**Checkpoint 5.29.** Redo the previous example with the order of integration $dtheta\;dz\;dr.$

**Solution.** $E=\{(r,theta,z)|0\le theta\le 2pi,0\le z\le 1,z\le r\le 2-{z}^{2}\}$ and $V=\int_{r=0}^{r=1}\;\int_{z=r}^{z=2-{r}^{2}}\;\int_{theta=0}^{theta=2pi}r\;dtheta\;dz\;dr.$

**Hint.** Note that $theta$ is independent of $r$ and $z.$

**Example 5.46.** *Finding a Volume with Triple Integrals in Two Ways.* Let *E* be the region bounded below by the $rtheta$-plane, above by the sphere ${x}^{2}+{y}^{2}+{z}^{2}=4,$ and on the sides by the cylinder ${x}^{2}+{y}^{2}=1$ (Figure 5.53). Set up a triple integral in cylindrical coordinates to find the volume of the region using the following orders of integration, and in each case find the volume and check that the answers are the same:

1. $dz\;dr\;dtheta$
2. $dr\;dz\;dtheta.$
  images/CNX_Calc_Figure_15_05_005.jpg

**Solution.** 1. Note that the equation for the sphere is
  $${x}^{2}+{y}^{2}+{z}^{2}=4\;\text{or}\;{r}^{2}+{z}^{2}=4$$
  and the equation for the cylinder is
  $${x}^{2}+{y}^{2}=1\;\text{or}\;{r}^{2}=1.$$
  Thus, we have for the region $E$
  $$E=\{(r,theta,z)|0\le z\le \sqrt{4-{r}^{2}},0\le r\le 1,0\le theta\le 2pi\}$$
  Hence the integral for the volume is
  $$\begin{matrix}V(E) & =\int_{theta=0}^{theta=2pi}\;\int_{r=0}^{r=1}\;\int_{z=0}^{z=\sqrt{4-{r}^{2}}}r\;dz\;dr\;dtheta\\ & =\int_{theta=0}^{theta=2pi}\;\int_{r=0}^{r=1}[{rz|}_{z=0}^{z=\sqrt{4-{r}^{2}}}]dr\;dtheta=\int_{theta=0}^{theta=2pi}\;\int_{r=0}^{r=1}(r\sqrt{4-{r}^{2}})dr\;dtheta\\ & =\int_{0}^{2pi}(\frac{8}{3}-\sqrt{3})dtheta=2pi(\frac{8}{3}-\sqrt{3})\;\text{cubic units}\text{.}\end{matrix}$$
2. Since the sphere is ${x}^{2}+{y}^{2}+{z}^{2}=4,$ which is ${r}^{2}+{z}^{2}=4,$ and the cylinder is ${x}^{2}+{y}^{2}=1,$ which is ${r}^{2}=1,$ we have $1+{z}^{2}=4,$ that is, ${z}^{2}=3.$ Thus we have two regions, since the sphere and the cylinder intersect at $(1,\sqrt{3})$ in the $rz$-plane
  $${E}_{1}=\{(r,theta,z)|0\le r\le \sqrt{4-{z}^{2}},\sqrt{3}\le z\le 2,0\le theta\le 2pi\}$$
  and
  $${E}_{2}=\{(r,theta,z)|0\le r\le 1,0\le z\le \sqrt{3},0\le theta\le 2pi\}.$$
  Hence the integral for the volume is
  $$\begin{matrix}V(E) & =\int_{theta=0}^{theta=2pi}\;\int_{z=\sqrt{3}}^{z=2}\;\int_{r=0}^{r=\sqrt{4-{r}^{2}}}r\;dr\;dz\;dtheta+\int_{theta=0}^{theta=2pi}\;\int_{z=0}^{z=\sqrt{3}}\;\int_{r=0}^{r=1}r\;dr\;dz\;dtheta\\ & =\sqrt{3}pi+(\frac{16}{3}-3\sqrt{3})pi=2pi(\frac{8}{3}-\sqrt{3})\;\text{cubic units}.\end{matrix}$$

**Checkpoint 5.30.** Redo the previous example with the order of integration $dtheta\;dz\;dr.$

**Solution.** ${E}_{2}=\{(r,theta,z)|0\le theta\le 2pi,0\le r\le 1,r\le z\le \sqrt{4-{r}^{2}}\}$ and $V=\int_{r=0}^{r=1}\;\int_{z=r}^{z=\sqrt{4-{r}^{2}}}\;\int_{theta=0}^{theta=2pi}r\;dtheta\;dz\;dr.$

**Hint.** A figure can be helpful. Note that $theta$ is independent of $r$ and $z.$

### Review of Spherical Coordinates

In three-dimensional space ${ℝ}^{3}$ in the spherical coordinate system, we specify a point $P$ by its distance $rho$ from the origin, the polar angle $theta$ from the positive $x\text{-axis}$ (same as in the cylindrical coordinate system), and the angle $phi$ from the positive $z\text{-axis}$ and the line $OP$ (Figure 5.54). Note that $rho\ge 0$ and $0\le phi\le pi.$ (Refer to Cylindrical and Spherical Coordinates for a review.) Spherical coordinates are useful for triple integrals over regions that are symmetric with respect to the origin.

![The spherical coordinate system locates points with two angles and a distance from the origin.](images/CNX_Calc_Figure_15_05_006.jpg)

Recall the relationships that connect rectangular coordinates with spherical coordinates.

From spherical coordinates to rectangular coordinates:

$$x=rho\;\sin  \;phi\;\cos  \;theta,y=rho\;\sin  \;phi\;\sin  \;theta,\;\text{and}\;z=rho\;\cos  \;phi.$$

From rectangular coordinates to spherical coordinates:

$${rho}^{2}={x}^{2}+{y}^{2}+{z}^{2},\tan  \;theta=\frac{y}{x},phi=\arccos  (\frac{z}{\sqrt{{x}^{2}+{y}^{2}+{z}^{2}}}).$$

Other relationships that are important to know for conversions are

$$\begin{matrix}\bullet  &  & r=rho\;\sin  \;phi &  &  & \\\bullet  &  & theta=theta &  &  & \begin{matrix}\text{These equations are used to convert from}\\\text{spherical coordinates to cylindrical coordinates}\end{matrix}\\\bullet  &  & z=rho\;\cos  \;phi &  &  & \end{matrix}$$

and

$$\begin{matrix}\\\\\bullet  &  & rho=\sqrt{{r}^{2}+{z}^{2}} &  &  & \\\bullet  &  & theta=theta &  &  & \begin{matrix}\text{These equations are used to convert from}\\\text{cylindrical coordinates to spherical}\\\text{coordinates.}\end{matrix}\\\bullet  &  & phi=\arccos  (\frac{z}{\sqrt{{r}^{2}+{z}^{2}}}) &  &  & \end{matrix}$$

The following figure shows a few solid regions that are convenient to express in spherical coordinates.

![Spherical coordinates are especially convenient for working with solids bounded by these types of surfaces. (The letter $c$ indicates a constant.)](images/CNX_Calc_Figure_15_05_007.jpg)

### Integration in Spherical Coordinates

We now establish a triple integral in the spherical coordinate system, as we did before in the cylindrical coordinate system. Let the function $f(rho,theta,phi)$ be continuous in a bounded spherical box, $B=\{(rho,theta,phi)|a\le rho\le b,alpha\le theta\le beta,gamma\le phi\le psi\}.$ We then divide each interval into $l,m\;\text{and}\;n$ subdivisions such that $\Delta rho=\frac{b-a}{l},\Delta theta=\frac{beta-alpha}{m},\Delta phi=\frac{psi-gamma}{n}.$

Now we can illustrate the following theorem for triple integrals in spherical coordinates with $({rho}_{ijk}^{*},{theta}_{ijk}^{*},{phi}_{ijk}^{*})$ being any sample point in the spherical subbox ${B}_{ijk}.$ For the volume element of the subbox $\Delta V$ in spherical coordinates, we have $\Delta V=(\Delta rho)(rho\Delta phi)(rho\;\sin  \;phi\Delta theta),,$ as shown in the following figure.

![The volume element of a box in spherical coordinates.](images/CNX_Calc_Figure_15_05_008.jpg)

> **Definition.** The *triple integral in spherical coordinates* is the limit of a triple Riemann sum,
> $$\lim_{l,m,n\to \infty }\sum_{i=1}^{l}\sum_{j=1}^{m}\sum_{k=1}^{n}f({rho}_{ijk}^{*},{theta}_{ijk}^{*},{phi}_{ijk}^{*}){({rho}_{ijk}^{*})}^{2}\sin  \;{phi}_{ijk}^{*}\Delta rho\Delta theta\Delta phi$$
> provided the limit exists.

As with the other multiple integrals we have examined, all the properties work similarly for a triple integral in the spherical coordinate system, and so do the iterated integrals. Fubini’s theorem takes the following form.

> **Fubini’s Theorem for Spherical Coordinates.** If $f(rho,theta,phi)$ is continuous on a spherical solid box $B=[a,b]\;\times \;[alpha,beta]\;\times \;[gamma,psi],$ then
> $$\iiint_{B}f(rho,theta,phi){rho}^{2}\sin  \;phi\;drho\;dphi\;dtheta=\int_{theta=alpha}^{theta=beta} \int_{phi=gamma}^{phi=psi}\;\int_{rho=a}^{rho=b}f(rho,theta,phi){rho}^{2}\sin  \;phi\;drho\;dphi\;dtheta.$$
> This iterated integral may be replaced by other iterated integrals by integrating with respect to the three variables in other orders.

As stated before, spherical coordinate systems work well for solids that are symmetric around a point, such as spheres and cones. Let us look at some examples before we consider triple integrals in spherical coordinates on general spherical regions.

**Example 5.47.** *Evaluating a Triple Integral in Spherical Coordinates.* Evaluate the iterated triple integral $\int_{theta=0}^{theta=2pi}\;\int_{phi=0}^{phi=pi\text{/}2}\;\int_{p=0}^{rho=1}{rho}^{2}\sin  \;phi\;drho\;dphi\;dtheta.$

**Solution.** As before, in this case the variables in the iterated integral are actually independent of each other and hence we can integrate each piece and multiply:

$$\int_{0}^{2pi}\;\int_{0}^{pi\text{/}2}\;\int_{0}^{1}{rho}^{2}\sin  \;phi\;drho\;dphi\;dtheta=\int_{0}^{2pi}dtheta\int_{0}^{pi\text{/}2}\sin  \;phi\;dphi\int_{0}^{1}{rho}^{2}drho=(2pi)(1)(\frac{1}{3})=\frac{2pi}{3}.$$

The concept of triple integration in spherical coordinates can be extended to integration over a general solid, using the projections onto the coordinate planes. Note that $dV$ and $dA$ mean the increments in volume and area, respectively. The variables $V$ and $A$ are used as the variables for integration to express the integrals.

The triple integral of a continuous function $f(rho,theta,phi)$ over a general solid region

$$E=\{(rho,theta,phi)|(rho,theta)\in D,{u}_{1}(rho,theta)\le phi\le {u}_{2}(rho,theta)\}$$

in ${ℝ}^{3},$ where $D$ is the projection of $E$ onto the $rhotheta$-plane, is

$$\iiint_{E}f(rho,theta,phi)dV=\iint_{D}[\int_{{u}_{1}(rho,theta)}^{{u}_{2}(rho,theta)}f(rho,theta,phi)dphi]dA.$$

In particular, if $D=\{(rho,theta)|{g}_{1}(theta)\le rho\le {g}_{2}(theta),alpha\le theta\le beta\},$ then we have

$$\iiint_{E}f(rho,theta,phi)dV=\int_{alpha}^{beta}\;\int_{{g}_{1}(theta)}^{{g}_{2}(theta)}\;\int_{{u}_{1}(rho,theta)}^{{u}_{2}(rho,theta)}f(rho,theta,phi){rho}^{2}\sin  \;phi\;dphi\;drho\;dtheta.$$

Similar formulas occur for projections onto the other coordinate planes.

**Example 5.48.** *Setting up a Triple Integral in Spherical Coordinates.* Set up an integral for the volume of the region bounded by the cone $z=\sqrt{3({x}^{2}+{y}^{2})}$ and the hemisphere $z=\sqrt{4-{x}^{2}-{y}^{2}}$ (see the figure below).

![A region bounded below by a cone and above by a hemisphere.](images/CNX_Calc_Figure_15_05_009.jpg)

**Solution.** Using the conversion formulas from rectangular coordinates to spherical coordinates, we have:

For the cone: $z=\sqrt{3({x}^{2}+{y}^{2})}$ or $rho\;\cos  \;phi=\sqrt{3}rho\;\sin  \;phi$ or $\tan  \;phi=\frac{1}{\sqrt{3}}$ or $phi=\frac{pi}{6}.$

For the sphere: $z=\sqrt{4-{x}^{2}-{y}^{2}}$ or ${z}^{2}={x}^{2}+{y}^{2}=4$ or ${rho}^{2}=4$ or $rho=2.$

Thus, the triple integral for the volume is $V(E)=\int_{theta=0}^{theta=2pi}\;\int_{phi=0}^{phi=pi\text{/}6}\;\int_{rho=0}^{rho=2}{rho}^{2}\sin  \;phi\;drho\;dphi\;dtheta.$

**Checkpoint 5.31.** Set up a triple integral for the volume of the solid region bounded above by the sphere $rho=2$ and bounded below by the cone $phi=pi\text{/}3.$

**Solution.** $V(E)=\int_{theta=0}^{theta=2pi}\;\int_{varphi=0}^{phi=pi\text{/}3}\;\int_{rho=0}^{rho=2}{rho}^{2}\sin  \;phi\;drho\;dphi\;dtheta$

**Hint.** Follow the steps of the previous example.

**Example 5.49.** *Interchanging Order of Integration in Spherical Coordinates.* Let $E$ be the region bounded below by the cone $z=\sqrt{{x}^{2}+{y}^{2}}$ and above by the sphere $z={x}^{2}+{y}^{2}+{z}^{2}$ (Figure 5.58). Set up a triple integral in spherical coordinates and find the volume of the region using the following orders of integration:

1. $drho\;dtheta\;dtheta,$
2. $dphi\;drho\;dtheta.$
  images/CNX_Calc_Figure_15_05_010.jpg

**Solution.** 1. Use the conversion formulas to write the equations of the sphere and cone in spherical coordinates. 
For the sphere:
  $$\begin{matrix}{x}^{2}+{y}^{2}+{z}^{2} & = & z\\{rho}^{2} & = & rho\;\cos  \;phi\\rho & = & \cos  \;phi.\end{matrix}$$
  For the cone:
  $$\begin{matrix}z & = & \sqrt{{x}^{2}+{y}^{2}}\\rho\;\cos  \;phi & = & \sqrt{{rho}^{2}{\sin  }^{2}phi\;{\cos  }^{2}\theta +{rho}^{2}{\sin  }^{2}phi\;{\sin  }^{2}\theta }\\rho\;\cos  \;phi & = & \sqrt{{rho}^{2}{\sin  }^{2}phi({\cos  }^{2}\theta +{\sin  }^{2}\theta )}\\rho\;\cos  \;phi & = & rho\;\sin  \;phi\\\cos  \;phi & = & \sin  \;phi\\phi & = & pi\text{/}4.\end{matrix}$$
  Hence the integral for the volume of the solid region $E$ becomes
  $$V(E)=\int_{theta=0}^{theta=2pi}\;\int_{phi=0}^{phi=pi\text{/}4}\;\int_{rho=0}^{rho=\cos  \;phi}{rho}^{2}\sin  \;phi\;drho\;dphi\;dtheta.$$
2. Consider the $phirho$-plane. Note that the ranges for $phi$ and $rho$ (from part a.) are
  $$\begin{matrix}0\le phi\le pi\text{/}4\\0\le rho\le \cos  \;phi.\end{matrix}$$
  The curve $rho=\cos  \;phi$ meets the line $phi=pi\text{/}4$ at the point $(pi\text{/}4,\sqrt{2}\text{/}2).$ Thus, to change the order of integration, we need to use two pieces:
  $$\begin{matrix}\begin{matrix}0\le rho\le \sqrt{2}\text{/}2\\0\le phi\le pi\text{/}4\end{matrix} &  &  & \text{and} &  &  & \begin{matrix}\sqrt{2}\text{/}2 & \le  & rho\le 1\\0 & \le  & phi\le {\cos  }^{-1}rho.\end{matrix}\end{matrix}$$
  Hence the integral for the volume of the solid region $E$ becomes
  $$V(E)=\int_{theta=0}^{theta=2pi}\;\int_{rho=0}^{rho=\sqrt{2}\text{/}2}\;\int_{phi=0}^{phi=pi\text{/}4}{rho}^{2}\sin  \;phi\;dphi\;drho\;dtheta+\int_{theta=0}^{theta=2pi}\;\int_{rho=\sqrt{2}\text{/}2}^{rho=1}\;\int_{phi=0}^{phi={\cos  }^{-1}rho}{rho}^{2}\sin  \;phi\;dphi\;drho\;dtheta.$$
  In each case, the integration results in $V(E)=\frac{pi}{8}.$

Before we end this section, we present a couple of examples that can illustrate the conversion from rectangular coordinates to cylindrical coordinates and from rectangular coordinates to spherical coordinates.

**Example 5.50.** *Converting from Rectangular Coordinates to Cylindrical Coordinates.* Convert the following integral into cylindrical coordinates:

$$\int_{y=-1}^{y=1}\;\int_{x=0}^{x=\sqrt{1-{y}^{2}}}\;\int_{z={x}^{2}+{y}^{2}}^{z=\sqrt{{x}^{2}+{y}^{2}}}xyz\;dz\;dx\;dy.$$

**Solution.** The ranges of the variables are

$$\begin{matrix}-1 & \le  & y\le 1\\0 & \le  & x\le \sqrt{1-{y}^{2}}\\{x}^{2}+{y}^{2} & \le  & z\le \sqrt{{x}^{2}+{y}^{2}}.\end{matrix}$$

The first two inequalities describe the right half of a circle of radius $1.$ Therefore, the ranges for $theta$ and $r$ are

$$-\frac{pi}{2}\le theta\le \frac{pi}{2}\;\text{and}\;0\le r\le 1.$$

The limits of $z$ are ${r}^{2}\le z\le r,$ hence

$$\int_{y=-1}^{y=1}\;\int_{x=0}^{x=\sqrt{1-{y}^{2}}}\;\int_{z={x}^{2}+{y}^{2}}^{z=\sqrt{{x}^{2}+{y}^{2}}}xyz\;dz\;dx\;dy=\int_{theta=-pi\text{/}2}^{theta=pi\text{/}2}\;\int_{r=0}^{r=1}\;\int_{z={r}^{2}}^{z=r}r(r\;\cos  \;theta)(r\;\sin  \;theta)z\;dz\;dr\;dtheta.$$

**Example 5.51.** *Converting from Rectangular Coordinates to Spherical Coordinates.* Convert the following integral into spherical coordinates:

$$\int_{y=0}^{y=3}\;\int_{x=0}^{x=\sqrt{9-{y}^{2}}}\;\int_{z=\sqrt{{x}^{2}+{y}^{2}}}^{z=\sqrt{18-{x}^{2}-{y}^{2}}}({x}^{2}+{y}^{2}+{z}^{2})dz\;dx\;dy.$$

**Solution.** The ranges of the variables are

$$\begin{matrix}0 & \le  & y\le 3\\0 & \le  & x\le \sqrt{9-{y}^{2}}\\\sqrt{{x}^{2}+{y}^{2}} & \le  & z\le \sqrt{18-{x}^{2}-{y}^{2}}.\end{matrix}$$

The first two ranges of variables describe a quarter disk in the first quadrant of the $xy$-plane. Hence the range for $theta$ is $0\le theta\le \frac{pi}{2}.$

The lower bound $z=\sqrt{{x}^{2}+{y}^{2}}$ is the upper half of a cone and the upper bound $z=\sqrt{18-{x}^{2}-{y}^{2}}$ is the upper half of a sphere. Therefore, we have $0\le rho\le \sqrt{18},$ which is $0\le rho\le 3\sqrt{2}.$

For the ranges of $phi,$ we need to find where the cone and the sphere intersect, so solve the equation

$$\begin{matrix}{r}^{2}+{z}^{2} & = & 18\\{(\sqrt{{x}^{2}+{y}^{2}})}^{2}+{z}^{2} & = & 18\\{z}^{2}+{z}^{2} & = & 18\\2{z}^{2} & = & 18\\{z}^{2} & = & 9\\z & = & 3.\end{matrix}$$

This gives

$$\begin{matrix}3\sqrt{2}\;\cos  \;phi & = & 3\\\cos  \;phi & = & \frac{1}{\sqrt{2}}\\phi & = & \frac{pi}{4}.\end{matrix}$$

Putting this together, we obtain

$$\int_{y=0}^{y=3}\;\int_{x=0}^{x=\sqrt{9-{y}^{2}}}\;\int_{z=\sqrt{{x}^{2}+{y}^{2}}}^{z=\sqrt{18-{x}^{2}-{y}^{2}}}({x}^{2}+{y}^{2}+{z}^{2})dz\;dx\;dy=\int_{phi=0}^{phi=pi\text{/}4}\;\int_{theta=0}^{theta=pi\text{/}2}\;\int_{rho=0}^{rho=3\sqrt{2}}{rho}^{4}\sin  \;phi\;drho\;dtheta\;dphi.$$

**Checkpoint 5.32.** Use rectangular, cylindrical, and spherical coordinates to set up triple integrals for finding the volume of the region inside the sphere ${x}^{2}+{y}^{2}+{z}^{2}=4$ but outside the cylinder ${x}^{2}+{y}^{2}=1.$

![A sphere with equation x squared + y squared + z squared = 4, and within it, a cylinder with equation x squared + y squared = 1.](images/CNX_Calc_Figure_15_05_011.jpg)

**Solution.** Rectangular: $\int_{x=-2}^{x=2}\;\int_{y=-\sqrt{4-{x}^{2}}}^{y=\sqrt{4-{x}^{2}}}\;\int_{z=-\sqrt{4-{x}^{2}-{y}^{2}}}^{z=\sqrt{4-{x}^{2}-{y}^{2}}}dz\;dy\;dx-\int_{x=-1}^{x=1}\;\int_{y=-\sqrt{1-{x}^{2}}}^{y=\sqrt{1-{x}^{2}}}\;\int_{z=-\sqrt{4-{x}^{2}-{y}^{2}}}^{z=\sqrt{4-{x}^{2}-{y}^{2}}}dz\;dy\;dx.$ 
Cylindrical: $\int_{theta=0}^{theta=2pi}\;\int_{r=1}^{r=2}\;\int_{z=-\sqrt{4-{r}^{2}}}^{z=\sqrt{4-{r}^{2}}}r\;dz\;dr\;dtheta.$ 
Spherical: $\int_{phi=pi\text{/}6}^{phi=5pi\text{/}6}\;\int_{theta=0}^{theta=2pi}\;\int_{rho=\csc  \;phi}^{rho=2}{rho}^{2}\sin  \;phi\;drho\;dtheta\;dphi.$

Now that we are familiar with the spherical coordinate system, let’s find the volume of some known geometric figures, such as spheres and ellipsoids.

**Example 5.52.** *Chapter Opener: Finding the Volume of l’Hemisphèric.* Find the volume of the spherical planetarium in l’Hemisphèric in Valencia, Spain, which is five stories tall and has a radius of approximately $50$ ft, using the equation ${x}^{2}+{y}^{2}+{z}^{2}={r}^{2}.$

![(credit: modification of work by Javier Yaya Tur, Wikimedia Commons)](images/CNX_Calc_Figure_15_05_012.jpg)

**Solution.** We calculate the volume of the ball in the first octant, where $x\ge 0,y\ge 0,$ and $z\ge 0,$ using spherical coordinates, and then multiply the result by $8$ for symmetry. Since we consider the region $D$ as the first octant in the integral, the ranges of the variables are

$$0\le phi\le \frac{pi}{2},0\le rho\le r,0\le theta\le \frac{pi}{2}.$$

Therefore,

$$\begin{matrix}V & =\iiint_{D}dx\;dy\;dz=8\int_{theta=0}^{theta=pi\text{/}2}\;\int_{rho=0}^{rho=r}\;\int_{phi=0}^{phi=pi\text{/}2}{rho}^{2}\sin  \;theta\;dphi\;drho\;dtheta\\ & =8\int_{phi=0}^{phi=pi\text{/}2}dphi\int_{rho=0}^{rho=r}{rho}^{2}drho\int_{theta=0}^{theta=pi\text{/}2}\sin  \;theta\;dtheta\\ & =8(\frac{pi}{2})(\frac{{r}^{3}}{3})(1)\\ & =\frac{4}{3}pi{r}^{3}.\end{matrix}$$

This exactly matches with what we knew. So for a sphere with a radius of approximately $50$ ft, the volume is $\frac{4}{3}pi{(50)}^{3}\approx 523,600{\;\text{ft}}^{3}.$

For the next example we find the volume of an ellipsoid.

**Example 5.53.** *Finding the Volume of an Ellipsoid.* Find the volume of the ellipsoid $\frac{{x}^{2}}{{a}^{2}}+\frac{{y}^{2}}{{b}^{2}}+\frac{{z}^{2}}{{c}^{2}}=1.$

**Solution.** We again use symmetry and evaluate the volume of the ellipsoid using spherical coordinates. As before, we use the first octant $x\ge 0,y\ge 0,$ and $z\ge 0$ and then multiply the result by $8.$

In this case the ranges of the variables are

$$0\le phi\le \frac{pi}{2},0,0\le rho\le 1,\;\text{and}\;0\le theta\le \frac{pi}{2}.$$

Also, we need to change the rectangular to spherical coordinates in this way:

$$x=arho\;\cos  \;phi\;\sin  \;theta,y=brho\;\sin  \;phi\;\sin  \;theta,\;\text{and}\;z=crho\;\cos  \;theta.$$

Then the volume of the ellipsoid becomes

$$\begin{matrix}V & =\iiint_{D}dx\;dy\;dz\\ & =8\int_{theta=0}^{theta=pi\text{/}2}\;\int_{rho=0}^{rho=1}\;\int_{phi=0}^{phi=pi\text{/}2}abc{rho}^{2}\sin  \;theta\;dphi\;drho\;dtheta\\ & =8abc\int_{phi=0}^{phi=pi\text{/}2}dphi\int_{rho=0}^{rho=1}{rho}^{2}drho\int_{theta=0}^{theta=pi\text{/}2}\sin  \;theta\;dtheta\\ & =8abc(\frac{pi}{2})(\frac{1}{3})(1)\\ & =\frac{4}{3}piabc.\end{matrix}$$

**Example 5.54.** *Finding the Volume of the Space Inside an Ellipsoid and Outside a Sphere.* Find the volume of the space inside the ellipsoid $\frac{{x}^{2}}{{75}^{2}}+\frac{{y}^{2}}{{80}^{2}}+\frac{{z}^{2}}{{90}^{2}}=1$ and outside the sphere ${x}^{2}+{y}^{2}+{z}^{2}={50}^{2}.$

**Solution.** This problem is directly related to the l’Hemisphèric structure. The volume of space inside the ellipsoid and outside the sphere might be useful to find the expense of heating or cooling that space. We can use the preceding two examples for the volume of the sphere and ellipsoid and then substract.

First we find the volume of the ellipsoid using $a=75\;\text{ft,}$ $b=80\;\text{ft,}$ and $c=90\;\text{ft}$ in the result from Example 5.53. Hence the volume of the ellipsoid is

$${V}_{\text{ellipsoid}}=\frac{4}{3}pi(75)(80)(90)\approx 2,262,000{\;\text{ft}}^{3}.$$

From Example 5.52, the volume of the sphere is

$${V}_{\text{sphere}}\approx 523,600{\;\text{ft}}^{3}.$$

Therefore, the volume of the space inside the ellipsoid $\frac{{x}^{2}}{{75}^{2}}+\frac{{y}^{2}}{{80}^{2}}+\frac{{z}^{2}}{{90}^{2}}=1$ and outside the sphere ${x}^{2}+{y}^{2}+{z}^{2}={50}^{2}$ is approximately

$${V}_{\text{Hemisferic}}={V}_{\text{ellipsoid}}-{V}_{\text{sphere}}=1,738,400{\;\text{ft}}^{3}.$$

> **Hot air balloons.** Hot air ballooning is a relaxing, peaceful pastime that many people enjoy. Many balloonist gatherings take place around the world, such as the Albuquerque International Balloon Fiesta. The Albuquerque event is the largest hot air balloon festival in the world, with over $500$ balloons participating each year.
> ![Balloons lift off at the $2001$ Albuquerque International Balloon Fiesta. (credit: David Herrera, Flickr)](images/CNX_Calc_Figure_15_05_013.jpg)
> As the name implies, hot air balloons use hot air to generate lift. (Hot air is less dense than cooler air, so the balloon floats as long as the hot air stays hot.) The heat is generated by a propane burner suspended below the opening of the basket. Once the balloon takes off, the pilot controls the altitude of the balloon, either by using the burner to heat the air and ascend or by using a vent near the top of the balloon to release heated air and descend. The pilot has very little control over where the balloon goes, however—balloons are at the mercy of the winds. The uncertainty over where we will end up is one of the reasons balloonists are attracted to the sport.
> In this project we use triple integrals to learn more about hot air balloons. We model the balloon in two pieces. The top of the balloon is modeled by a half sphere of radius $28$ feet. The bottom of the balloon is modeled by a frustum of a cone (think of an ice cream cone with the pointy end cut off). The radius of the large end of the frustum is $28$ feet and the radius of the small end of the frustum is $6$ feet. A graph of our balloon model and a cross-sectional diagram showing the dimensions are shown in the following figure.
> ![(a) Use a half sphere to model the top part of the balloon and a frustum of a cone to model the bottom part of the balloon. (b) A cross section of the balloon showing its dimensions.](images/CNX_Calc_Figure_15_05_014.jpg)
> We first want to find the volume of the balloon. If we look at the top part and the bottom part of the balloon separately, we see that they are geometric solids with known volume formulas. However, it is still worthwhile to set up and evaluate the integrals we would need to find the volume. If we calculate the volume using integration, we can use the known volume formulas to check our answers. This will help ensure that we have the integrals set up correctly for the later, more complicated stages of the project.
> 1. Find the volume of the balloon in two ways.
>   1. Use triple integrals to calculate the volume. Consider each part of the balloon separately. (Consider using spherical coordinates for the top part and cylindrical coordinates for the bottom part.)
>   2. Verify the answer using the formulas for the volume of a sphere, $V=\frac{4}{3}pi{r}^{3},$ and for the volume of a cone, $V=\frac{1}{3}pi{r}^{2}h.$
>   In reality, calculating the temperature at a point inside the balloon is a tremendously complicated endeavor. In fact, an entire branch of physics (thermodynamics) is devoted to studying heat and temperature. For the purposes of this project, however, we are going to make some simplifying assumptions about how temperature varies from point to point within the balloon. Assume that just prior to liftoff, the temperature (in degrees Fahrenheit) of the air inside the balloon varies according to the function
>   $${T}_{0}(r,theta,z)=\frac{z-r}{10}+210.$$
> 2. What is the average temperature of the air in the balloon just prior to liftoff? (Again, look at each part of the balloon separately, and do not forget to convert the function into spherical coordinates when looking at the top part of the balloon.) 
> Now the pilot activates the burner for $10$ seconds. This action affects the temperature in a $12$-foot-wide column $20$ feet high, directly above the burner. A cross section of the balloon depicting this column in shown in the following figure.
>   images/CNX_Calc_Figure_15_05_015.jpg
>   Assume that after the pilot activates the burner for $10$ seconds, the temperature of the air in the column described above *increases* according to the formula
>   $$H(r,theta,z)=-2z-48.$$
>   Then the temperature of the air in the column is given by
>   $${T}_{1}(r,theta,z)=\frac{z-r}{10}+210+(-2z-48),$$
>   while the temperature in the remainder of the balloon is still given by
>   $${T}_{0}(r,theta,z)=\frac{z-r}{10}+210.$$
> 3. Find the average temperature of the air in the balloon after the pilot has activated the burner for $10$ seconds.

### Key Concepts

- To evaluate a triple integral in cylindrical coordinates, use the iterated integral
  $$\int_{theta=alpha}^{theta=beta}\;\int_{r={g}_{1}(theta)}^{r={g}_{2}(theta)}\;\int_{z={u}_{1}(r,theta)}^{z={u}_{2}(r,theta)}f(r,theta,z)r\;dz\;dr\;dtheta.$$
- To evaluate a triple integral in spherical coordinates, use the iterated integral
  $$\int_{theta=alpha}^{theta=beta}\;\int_{rho={g}_{1}(theta)}^{rho={g}_{2}(theta)}\;\int_{phi={u}_{1}(r,theta)}^{phi={u}_{2}(r,theta)}f(rho,theta,phi){rho}^{2}\sin  \;phi\;dphi\;drho\;dtheta.$$

### Key Equations

|  |  |
|---|---|
| **Triple integral in cylindrical coordinates** | $\iiint_{B}g(x,y,z)dV=\iiint_{B}g(r\;\cos  \;theta,r\;\sin  \;theta,z)r\;dr\;dtheta\;dz=\iiint_{B}f(r,theta,z)r\;dr\;dtheta\;dz$ |
| **Triple integral in spherical coordinates** | $\iiint_{B}f(rho,theta,phi){rho}^{2}\sin  \;phi\;drho\;dphi\;dtheta=\int_{phi=gamma}^{phi=psi}\;\int_{theta=alpha}^{theta=beta}\;\int_{rho=a}^{rho=b}f(rho,theta,phi){rho}^{2}\sin  \;phi\;drho\;dphi\;dtheta$ |

### Exercises

In the following exercises, evaluate the triple integrals $\iiint_{B}f(x,y,z)dV$ over the solid $B.$

**1.** $f(x,y,z)=z,$ $B=\{(x,y,z)|{x}^{2}+{y}^{2}\le 9,x\ge 0,y\ge 0,0\le z\le 1\}$

![A quarter section of a cylinder with height 1 and radius 3.](images/CNX_Calc_Figure_15_05_201.jpg)

**Solution.** $\frac{9pi}{8}$

**2.** $f(x,y,z)=x{z}^{2},$ $B=\{(x,y,z)|{x}^{2}+{y}^{2}\le 16,x\ge 0,y\le 0,-1\le z\le 1\}$

**3.** $f(x,y,z)=xy,$ $B=\{(x,y,z)|{x}^{2}+{y}^{2}\le 1,x\ge 0,y\ge 0,x\le y,-1\le z\le 1\}$

![A wedge with radius 1, height 1, and angle pi/4.](images/CNX_Calc_Figure_15_05_202.jpg)

**Solution.** $\frac{1}{8}$

**4.** $f(x,y,z)={x}^{2}+{y}^{2},$ $B=\{(x,y,z)|{x}^{2}+{y}^{2}\le 4,x\ge 0,x\le y,0\le z\le 3\}$

**5.** $f(x,y,z)={e}^{\sqrt{{x}^{2}+{y}^{2}}},$ $B=\{(x,y,z)|1\le {x}^{2}+{y}^{2}\le 4,y\le 0,x\le y\sqrt{3},2\le z\le 3\}$

**Solution.** $\frac{pi{e}^{2}}{6}$

**6.** $f(x,y,z)=\sqrt{{x}^{2}+{y}^{2}},$ $B=\{(x,y,z)|1\le {x}^{2}+{y}^{2}\le 9,y\le 0,0\le z\le 1\}$

**7.** 1. Let $B$ be a cylindrical shell with inner radius $a,$ outer radius $b,$ and height $c,$ where $0<a<b$ and $c>0.$ Assume that a function $F$ defined on $B$ can be expressed in cylindrical coordinates as $F(x,y,z)=f(r)+h(z),$ where $f$ and $h$ are differentiable functions. If $\int_{a}^{b}\tilde{f}(r)dr=0$ and $\tilde{h}(0)=0,$ where $\tilde{f}$ and $\tilde{h}$ are antiderivatives of $f$ and $h,$ respectively, show that
  $$\iiint_{B}F(x,y,z)dV=2pic(b\tilde{f}(b)-a\tilde{f}(a))+pi({b}^{2}-{a}^{2})\tilde{h}(c).$$
2. Use the previous result to show that $\iiint_{B}(z+\sin  \sqrt{{x}^{2}+{y}^{2}})dx\;dy\;dz=6{pi}^{2}(pi-2),$ where $B$ is a cylindrical shell with inner radius $pi,$ outer radius $2pi,$ and height $2.$

**8.** 1. Let $B$ be a cylindrical shell with inner radius $a,$ outer radius $b,$ and height $c,$ where $0<a<b$ and $c>0.$ Assume that a function $F$ defined on $B$ can be expressed in cylindrical coordinates as $F(x,y,z)=f(r)g(theta)h(z),$ where $f,g,\;\text{and}\;h$ are differentiable functions. If $\int_{a}^{b}\tilde{f}(r)dr=0,$ where $\tilde{f}$ is an antiderivative of $f,$ show that
  $$\iiint_{B}F(x,y,z)dV=[b\tilde{f}(b)-a\tilde{f}(a)]\;[\tilde{g}(2pi)-\tilde{g}(0)]\;[\tilde{h}(c)-\tilde{h}(0)],$$
  where $\tilde{g}$ and $\tilde{h}$ are antiderivatives of $g$ and $h,$ respectively.
2. Use the previous result to show that $\iiint_{B}z\;\sin  \sqrt{{x}^{2}+{y}^{2}}dx\;dy\;dz=-12{pi}^{2},$ where $B$ is a cylindrical shell with inner radius $pi,$ outer radius $2pi,$ and height $2.$

In the following exercises, the boundaries of the solid $E$ are given in cylindrical coordinates. Let $f (r,theta,z)$ be the corresponding function in cylindrical coordinates.

1. Define the region in cylindrical coordinates.
2. Convert the integral $\iiint_{Ε}g(x,y,z)dV$ to cylindrical coordinates.

**9.** $E$ is inside the right circular cylinder $r=4\;\sin  \;theta,$ above the $rtheta$-plane, and inside the sphere ${r}^{2}+{z}^{2}=16.$

**Solution.** a. $E=\{(r,theta,z)|0\le theta\le pi,0\le r\le 4\;\sin  \;theta,0\le z\le \sqrt{16-{r}^{2}}\};$ b. $\int_{0}^{pi}\;\int_{0}^{4\;\sin  \;theta}\;\int_{0}^{\sqrt{16-{r}^{2}}}f(r,theta,z)r\;dz\;dr\;dtheta$

**10.** $E$ is inside the right circular cylinder $r=\cos  \;theta,$ above the $rtheta$-plane, and inside the sphere ${r}^{2}+{z}^{2}=9.$

**11.** $E$ is located in the first octant and is bounded by the circular paraboloid $z=9-3{r}^{2},$ the cylinder $r=\sqrt{3},$ and the plane $r(\cos  \;theta+\sin  \;theta)=20-z.$

**Solution.** a. $E=\{(r,theta,z)|0\le theta\le \frac{pi}{2},0\le r\le \sqrt{3},9-3{r}^{2}\le z\le 20-r(\cos  \;theta+\sin  \;theta)\};$ b. $\int_{0}^{pi\text{/}2}\;\int_{0}^{\sqrt{3}}\;\int_{9-3{r}^{2}}^{20-r(\cos  \;theta+\sin  \;theta)}f(r,theta,z)r\;dz\;dr\;dtheta$

**12.** $E$ is located in the first octant outside the circular paraboloid $z=10-2{r}^{2}$ and inside the cylinder $r=\sqrt{5}$ and is bounded also by the planes $z=20$ and $theta=\frac{pi}{4}.$

In the following exercises, the function $g$ and region $E$ are given in rectangular coordinates.

1. Express the region $Ε$ and the function $g$ in cylindrical coordinates. Let $f(r,theta,z)$ be the corresponding function in cylindrical coordinates.
2. Convert the integral $\iiint_{E}g(x,y,z)dV$ to cylindrical coordinates and evaluate it.

**13.** $g(x,y,z)=\frac{1}{x+3},$ $E=\{(x,y,z)|0\le {x}^{2}+{y}^{2}\le 9,x\ge 0,y\ge 0,0\le z\le x+3\}$

**Solution.** a. $E=\{(r,theta,z)|0\le r\le 3,0\le theta\le \frac{pi}{2},0\le z\le r\;\cos  \;theta+3\},$ $f(r,theta,z)=\frac{1}{r\;\cos  \;theta+3};$ b. $\int_{0}^{3}\;\int_{0}^{pi\text{/}2}\;\int_{0}^{r\;\cos  \;theta+3}\frac{r}{r\;\cos  \;theta+3}dz\;dtheta\;dr=\frac{9pi}{4}$

**14.** $g(x,y,z)={x}^{2}+{y}^{2},$ $E=\{(x,y,z)|0\le {x}^{2}+{y}^{2}\le 4,y\ge 0,0\le z\le 3-x\}$

**15.** $g(x,y,z)=x,$ $E=\{(x,y,z)|1\le {y}^{2}+{z}^{2}\le 9,0\le x\le 9-{y}^{2}-{z}^{2}\}$

**Solution.** a. $y=r\;\cos  \;theta,z=r\;\sin  \;theta,x=z,$ $E=\{(r,theta,z)|1\le r\le 3,0\le theta\le 2pi,0\le z\le 9-{r}^{2}\},f(r,theta,z)=z;$ b. $\int_{1}^{3}\;\int_{0}^{2pi}\;\int_{0}^{9-{r}^{2}}zr\;dz\;dtheta\;dr=\frac{256pi}{3}$

**16.** $g(x,y,z)=y,$ $E=\{(x,y,z)|1\le {x}^{2}+{z}^{2}\le 9,0\le y\le 9-{x}^{2}-{z}^{2}\}$

In the following exercises, find the volume of the solid $E$ whose boundaries are given in rectangular coordinates.

**17.** $E$ is above the $xy$-plane, inside the cylinder ${x}^{2}+{y}^{2}=1,$ and below the plane $z=1.$

**Solution.** $pi$

**18.** $E$ is below the plane $z=1$ and inside the paraboloid $z={x}^{2}+{y}^{2}.$

**19.** $E$ is bounded by the circular cone $z=\sqrt{{x}^{2}+{y}^{2}}$ and $z=1.$

**Solution.** $\frac{pi}{3}$

**20.** $E$ is located above the $xy$-plane, below $z=1,$ outside the one-sheeted hyperboloid ${x}^{2}+{y}^{2}-{z}^{2}=1,$ and inside the cylinder ${x}^{2}+{y}^{2}=2.$

**21.** $E$ is located inside the cylinder ${x}^{2}+{y}^{2}=1$ and between the circular paraboloids $z=1-{x}^{2}-{y}^{2}$ and $z={x}^{2}+{y}^{2}.$

**Solution.** $\frac{pi}{4}$

**22.** $E$ is located inside the sphere ${x}^{2}+{y}^{2}+{z}^{2}=1,$ above the $xy$-plane, and inside the circular cone $z=\sqrt{{x}^{2}+{y}^{2}}.$

**23.** $E$ is located inside the circular cone ${x}^{2}+{y}^{2}={(z-1)}^{2}$ and between the planes $z=0$ and $z=2.$

**Solution.** $\frac{2pi}{3}$

**24.** $E$ is located inside the cylinder ${x}^{2}+{y}^{2}=1$, above the circular cone $z=1-\sqrt{{x}^{2}+{y}^{2}}$, and below the circular paraboloid  $z=1+{x}^{2}+{y}^{2}$, and between the planes $z=0$ and $z=2$.

**25.** **[T]** Use a computer algebra system (CAS) to graph the solid whose volume is given by the iterated integral in cylindrical coordinates $\int_{-pi\text{/}2}^{pi\text{/}2}\;\int_{0}^{1}\;\int_{{r}^{2}}^{r}r\;dz\;dr\;dtheta.$ Find the volume $V$ of the solid. Round your answer to four decimal places.

**Solution.** $V=\frac{pi}{12}\approx 0.2618$

![A quarter section of an ellipsoid with width 2, height 1, and depth 1.](images/CNX_Calc_Figure_15_05_203.jpg)

**26.** **[T]** Use a CAS to graph the solid whose volume is given by the iterated integral in cylindrical coordinates $\int_{0}^{pi\text{/}2}\;\int_{0}^{1}\;\int_{{r}^{4}}^{r}r\;dz\;dr\;dtheta.$ Find the volume $V$ of the solid Round your answer to four decimal places.

**27.** Convert the integral $\int_{0}^{1}\;\int_{-\sqrt{1-{y}^{2}}}^{\sqrt{1-{y}^{2}}}\;\int_{{x}^{2}+{y}^{2}}^{\sqrt{{x}^{2}+{y}^{2}}}xz\;dz\;dx\;dy$ into an integral in cylindrical coordinates.

**Solution.** $\int_{0}^{1}\;\int_{0}^{pi}\;\int_{{r}^{2}}^{r}z{r}^{2}\cos  \;theta\;dz\;dtheta\;dr$

**28.** Convert the integral $\int_{0}^{2}\;\int_{0}^{y}\;\int_{0}^{1}(xy+z)dz\;dx\;dy$ into an integral in cylindrical coordinates.

In the following exercises, evaluate the triple integral $\iiint_{B}f(x,y,z)dV$ over the solid $B.$

**29.** $f(x,y,z)=1,$ $B=\{(x,y,z)|{x}^{2}+{y}^{2}+{z}^{2}\le 90,z\ge 0\}$

![A filled-in half-sphere with radius 3 times the square root of 10.](images/CNX_Calc_Figure_15_05_205.jpg)

**Solution.** $180pi\sqrt{10}$

**30.** $f(x,y,z)=1-\sqrt{{x}^{2}+{y}^{2}+{z}^{2}},$ $B=\{(x,y,z)|{x}^{2}+{y}^{2}+{z}^{2}\le 9,y\ge 0,z\ge 0\}$

![A quarter section of an ovoid with height 8, width 8 and length 18.](images/CNX_Calc_Figure_15_05_206.jpg)

**31.** $f(x,y,z)=\sqrt{{x}^{2}+{y}^{2}},$ $B$ is bounded above by the half-sphere ${x}^{2}+{y}^{2}+{z}^{2}=9$ with $z\ge 0$ and below by the cone ${z}^{2}={x}^{2}+{y}^{2}.$

**Solution.** $\frac{81pi(pi-2)}{16}$

**32.** $f(x,y,z)=z,$ $B$ is bounded above by the half-sphere ${x}^{2}+{y}^{2}+{z}^{2}=16$ with $z\ge 0$ and below by the cone ${z}^{2}={x}^{2}+{y}^{2}.$

**33.** Show that if $F(rho,theta,phi)=f(rho)g(theta)h(phi)$ is a continuous function on the spherical box $B=\{(rho,theta,phi)|a\le rho\le b,alpha\le theta\le beta,gamma\le phi\le psi\},$ then

$$\iiint_{B}F\;dV=(\int_{a}^{b}{rho}^{2}f(rho)dr)(\int_{alpha}^{beta}g(theta)dtheta)(\int_{gamma}^{psi}h(phi)\sin  \;phi\;dphi).$$

**34.** 1. A function $F$ is said to have spherical symmetry if it depends on the distance to the origin only, that is, it can be expressed in spherical coordinates as $F(x,y,z)=f(rho),$ where $rho=\sqrt{{x}^{2}+{y}^{2}+{z}^{2}}.$ Show that
  $$\iiint_{B}F(x,y,z)dV=2pi\int_{a}^{b}{rho}^{2}f(rho)drho,$$
  where $B$ is the region between the upper concentric hemispheres of radii $a$ and $b$ centered at the origin, with $0<a<b$ and $F$ a spherical function defined on $B.$
2. Use the previous result to show that $\iiint_{B}({x}^{2}+{y}^{2}+{z}^{2})\sqrt{{x}^{2}+{y}^{2}+{z}^{2}}\;dV=21pi,$ where
  $$B=\{(x,y,z)|1\le {x}^{2}+{y}^{2}+{z}^{2}\le 2,z\ge 0\}.$$

**35.** 1. Let $B$ be the region between the upper concentric hemispheres of radii *a* and *b* centered at the origin and situated in the first octant, where $0<a<b.$ Consider *F* a function defined on *B* whose form in spherical coordinates $(rho,theta,phi)$ is $F(x,y,z)=f(rho)\cos  \;phi.$ Show that if $g(a)=g(b)=0$ and $\int_{a}^{b}h(rho)drho=0,$ then
  $$\iiint_{B}F(x,y,z)dV=\frac{{pi}^{2}}{4}[ah(a)-bh(b)],$$
  where $g$ is an antiderivative of $f$ and $h$ is an antiderivative of $g.$
2. Use the previous result to show that $\iiint_{B}\frac{z\;\cos  \sqrt{{x}^{2}+{y}^{2}+{z}^{2}}}{\sqrt{{x}^{2}+{y}^{2}+{z}^{2}}}dV=\frac{3{pi}^{2}}{2},$ where $B$ is the region between the upper concentric hemispheres of radii $pi$ and $2pi$ centered at the origin and situated in the first octant.

In the following exercises, the function $g$ and region $E$ are given in rectangular coordinates.

1. Express the region $E$ and the function $g$ in spherical coordinates. Let $f(rho, theta, phi)$ be the corresponding function in spherical coordinates
2. Convert the integral $\iiint_{E}g(x,y,z)dV$ to spherical coordinates and evaluate it.

**36.** $g(x,y,z)=z;$ $E=\{(x,y,z)|0\le {x}^{2}+{y}^{2}+{z}^{2}\le 1,z\ge 0\}$

**37.** $g(x,y,z)=x+y;$ $E=\{(x,y,z)|1\le {x}^{2}+{y}^{2}+{z}^{2}\le 4,z\ge 0,y\ge 0\}$

**Solution.** a. $f(rho,theta,phi)=rho\;\sin  \;phi(\cos  \;theta+\sin  \;theta),$ $E=\{(rho,theta,phi)|1\le rho\le 2,0\le theta\le pi,0\le phi\le \frac{pi}{2}\};$ b. $\int_{0}^{pi}\;\int_{0}^{pi\text{/}2}\;\int_{1}^{2}{rho}^{3}{\sin  }^{2}\;phi\left( \cos  theta+\sin  theta \right)=\frac{15pi}{8}$

**38.** $g(x,y,z)=2xy;$ $E=\{(x,y,z)|\sqrt{{x}^{2}+{y}^{2}}\le z\le \sqrt{1-{x}^{2}-{y}^{2}},x\ge 0,y\ge 0\}$

**39.** $g(x,y,z)=z;$ $E=\{(x,y,z)|{x}^{2}+{y}^{2}+{z}^{2}-2z\le 0,\sqrt{{x}^{2}+{y}^{2}}\le z\}$

**Solution.** a. $f(rho,theta,phi)=rho\;\cos  \;phi;$ $E=\{(rho,theta,phi)|0\le rho\le 2\;\cos  \;phi,0\le theta\le 2pi,0\le phi\le \frac{pi}{4}\};$ b. $\int_{0}^{2pi}\;\int_{0}^{pi\text{/}4}\;\int_{0}^{2\;\cos  \;phi}{rho}^{3}\sin  \;phi\cos  \;phi\;drho\;dphi\;dtheta=\frac{7pi}{6}$

In the following exercises, find the volume of the solid $E$ whose boundaries are given in rectangular coordinates.

**40.** $E=\{(x,y,z)|\sqrt{{x}^{2}+{y}^{2}}\le z\le \sqrt{16-{x}^{2}-{y}^{2}},x\ge 0,y\ge 0\}$

**41.** $E=\{(x,y,z)|{x}^{2}+{y}^{2}+{z}^{2}-2z\le 0,\sqrt{{x}^{2}+{y}^{2}}\le z\}$

**Solution.** $pi$

**42.** Use spherical coordinates to find the volume of the solid situated inside the sphere $rho=1$ and outside the sphere $rho=\cos  \;phi,$ with $phi\in [0,\frac{pi}{2}].$

**43.** Use spherical coordinates to find the volume of the ball $rho\le 3$ that is situated between the cones $phi=\frac{pi}{4}\;\text{and}\;phi=\frac{pi}{3}.$

**Solution.** $9pi(\sqrt{2}-1)$

**44.** Convert the integral $\int_{-4}^{4}\;\int_{-\sqrt{16-{y}^{2}}}^{\sqrt{16-{y}^{2}}}\;\int_{-\sqrt{16-{x}^{2}-{y}^{2}}}^{\sqrt{16-{x}^{2}-{y}^{2}}}({x}^{2}+{y}^{2}+{z}^{2})dz\;dx\;dy$ into an integral in spherical coordinates.

**45.** Convert the integral $\int_{0}^{4}\;\int_{0}^{\sqrt{16-{x}^{2}}}\;\int_{-\sqrt{16-{x}^{2}-{y}^{2}}}^{\sqrt{16-{x}^{2}-{y}^{2}}}{({x}^{2}+{y}^{2}+{z}^{2})}^{2}dz\;dy\;dx$ into an integral in spherical coordinates.

**Solution.** $\int_{0}^{pi\text{/}2}\;\int_{0}^{pi}\;\int_{0}^{4}{rho}^{6}\sin  \;phi\;drho\;dphi\;dtheta$

**46.** Convert the integral $\int_{-2\sqrt{2}}^{2\sqrt{2}}\;\int_{-\sqrt{8-{x}^{2}}}^{\sqrt{8-{x}^{2}}}\;\int_{\sqrt{{x}^{2}+{y}^{2}}}^{\sqrt{16-{x}^{2}-{y}^{2}}}dz\;dy\;dx$ into an integral in spherical coordinates and evaluate it.

**47.** **[T]** Use a CAS to graph the solid whose volume is given by the iterated integral in spherical coordinates $\int_{pi\text{/}2}^{pi}\;\int_{5pi\text{/}6}^{pi\text{/}6}\;\int_{0}^{2}{rho}^{2}\sin  \;phi\;drho\;dphi\;dtheta.$ Find the volume $V$ of the solid. Round your answer to three decimal places.

**Solution.** $V=\frac{4pi\sqrt{3}}{3}\approx 7.255$

![A quarter section of an ellipsoid with width 2, height 2, and depth 1](images/CNX_Calc_Figure_15_05_208.jpg)

**48.** **[T]** Use a CAS to graph the solid whose volume is given by the iterated integral in spherical coordinates as $\int_{0}^{2pi}\;\int_{pi\text{/}4}^{3pi\text{/}4}\;\int_{0}^{1}{rho}^{2}\sin  \;phi\;drho\;dphi\;dtheta.$ Find the volume $V$ of the solid. Round your answer to three decimal places.

**49.** **[T]** Use a CAS to evaluate the integral $\iiint_{E}({x}^{2}+{y}^{2})dV$ where $E$ lies above the paraboloid $z={x}^{2}+{y}^{2}$ and below the plane $z=3y.$

**Solution.** $\frac{243pi}{32}$

**50.** **[T]**

1. Evaluate the integral $\iiint_{E}{e}^{\sqrt{{x}^{2}+{y}^{2}+{z}^{2}}}dV,$ where $E$ is bounded by the spheres $4{x}^{2}+4{y}^{2}+4{z}^{2}=1$ and ${x}^{2}+{y}^{2}+{z}^{2}=1.$
2. Use a CAS to find an approximation of the previous integral. Round your answer to two decimal places.

**51.** Express the volume of the solid inside the sphere ${x}^{2}+{y}^{2}+{z}^{2}=16$ and outside the cylinder ${x}^{2}+{y}^{2}=4$ as triple integrals in cylindrical coordinates and spherical coordinates.

**Solution.** $\int_{0}^{2pi}\;\int_{2}^{4}\;\int_{-\sqrt{16-{r}^{2}}}^{\sqrt{16-{r}^{2}}}r\;dz\;dr\;dtheta;$ $\int_{pi\text{/}6}^{5pi\text{/}6}\;\int_{0}^{2pi}\;\int_{2\;\csc  \;phi}^{4}{rho}^{2}\sin  \;phi\;drho\;dtheta\;dphi$

**52.** Express the volume of the solid inside the sphere ${x}^{2}+{y}^{2}+{z}^{2}=16$ and outside the cylinder ${x}^{2}+{y}^{2}=4$ that is located in the first octant as triple integrals in cylindrical coordinates and spherical coordinates.

**53.** The power emitted by an antenna has a power density per unit volume given in spherical coordinates by

$p(rho,theta,phi)=\frac{{P}_{0}}{{rho}^{2}}{\cos  }^{2}theta\;{\sin  }^{4}phi,$where ${P}_{0}$ is a constant with units in watts. The total power within a sphere $B$ of radius $r$ meters is defined as $P=\iiint_{B}p(rho,theta,phi)dV.$ Find the total power $P$ within a sphere of radius 20 meters.

**Solution.** $P=\frac{64{P}_{0}pi}{3}$ watts

**54.** Use the preceding exercise to find the total power within a sphere $B$ of radius 5 meters when the power density per unit volume is given by $p(rho,theta,phi)=\frac{30}{{rho}^{2}}{\cos  }^{2}theta\;{\sin  }^{4}phi.$

**55.** A charge cloud contained in a sphere $B$ of radius *r* centimeters centered at the origin has its charge density given by $q(x,y,z)=k\sqrt{{x}^{2}+{y}^{2}+{z}^{2}}\frac{mu\;\text{C}}{{\text{cm}}^{3}},$ where $k>0.$ The total charge contained in $B$ is given by $Q=\iiint_{B}q(x,y,z)dV.$ Find the total charge $Q.$

**Solution.** $Q=k{r}^{4}pimuC$

**56.** Use the preceding exercise to find the total charge cloud contained in the unit sphere if the charge density is $q(x,y,z)=20\sqrt{{x}^{2}+{y}^{2}+{z}^{2}}\frac{mu\;\text{C}}{{\text{cm}}^{3}}.$

### Key Terms

- **triple integral in cylindrical coordinates** — the limit of a triple Riemann sum, provided the following limit exists: 
$\lim_{l,m,n\to \infty }\sum_{i=1}^{l}\sum_{j=1}^{m}\sum_{k=1}^{n}f({r}_{ijk}^{*},{theta}_{ijk}^{*},{z}_{ijk}^{*}){r}_{ijk}^{*}\Delta r\Delta theta\Delta z$
- **triple integral in spherical coordinates** — the limit of a triple Riemann sum, provided the following limit exists: 
$\lim_{l,m,n\to \infty }\sum_{i=1}^{l}\sum_{j=1}^{m}\sum_{k=1}^{n}f({rho}_{ijk}^{*},{theta}_{ijk}^{*},{phi}_{ijk}^{*}){({rho}_{ijk}^{*})}^{2}\sin  \;phi\Delta rho\Delta theta\Delta phi$


## 5.6. Calculating Centers of Mass and Moments of Inertia


**Learning Objectives.**

- Use double integrals to locate the center of mass of a two-dimensional object.
- Use double integrals to find the moment of inertia of a two-dimensional object.
- Use triple integrals to locate the center of mass of a three-dimensional object.

We have already discussed a few applications of multiple integrals, such as finding areas, volumes, and the average value of a function over a bounded region. In this section we develop computational techniques for finding the center of mass and moments of inertia of several types of physical objects, using double integrals for a lamina (flat plate) and triple integrals for a three-dimensional object with variable density. The density is usually considered to be a constant number when the lamina or the object is homogeneous; that is, the object has uniform density.

### Center of Mass in Two Dimensions

The center of mass is also known as the center of gravity if the object is in a uniform gravitational field. If the object has uniform density, the center of mass is the geometric center of the object, which is called the centroid. Figure 5.63 shows a point $P$ as the center of mass of a lamina. The lamina is perfectly balanced about its center of mass.

![A lamina is perfectly balanced on a spindle if the lamina’s center of mass sits on the spindle.](images/CNX_Calc_Figure_15_06_001.jpg)

To find the coordinates of the center of mass $P(\overset{-}{x},\overset{-}{y})$ of a lamina, we need to find the moment ${M}_{x}$ of the lamina about the $x\text{-axis}$ and the moment ${M}_{y}$ about the $y\text{-axis}\text{.}$ We also need to find the mass $m$ of the lamina. Then

$$\overset{-}{x}=\frac{{M}_{y}}{m}\;\text{and}\;\overset{-}{y}=\frac{{M}_{x}}{m}.$$

Refer to Moments and Centers of Mass for the definitions and the methods of single integration to find the center of mass of a one-dimensional object (for example, a thin rod). We are going to use a similar idea here except that the object is a two-dimensional lamina and we use a double integral.

If we allow a constant density function, then $\overset{-}{x}=\frac{{M}_{y}}{m}\;\text{and}\;\overset{-}{y}=\frac{{M}_{x}}{m}$ give the *centroid* of the lamina.

Suppose that the lamina occupies a region $R$ in the $xy\text{-plane},$ and let $rho(x,y)$ be its density (in units of mass per unit area) at any point $(x,y).$ Hence, $rho(x,y)=\lim_{\Delta A\to 0}\frac{\Delta m}{\Delta A},$ where $\Delta m$ and $\Delta A$ are the mass and area of a small rectangle containing the point $(x,y)$ and the limit is taken as the dimensions of the rectangle go to $0$ (see the following figure).

![The density of a lamina at a point is the limit of its mass per area in a small rectangle about the point as the area goes to zero.](images/CNX_Calc_Figure_15_06_002.jpg)

Just as before, we divide the region $R$ into tiny rectangles ${R}_{ij}$ with area $\Delta A$ and choose $({x}_{ij}^{*},{y}_{ij}^{*})$ as sample points. Then the mass ${m}_{ij}$ of each ${R}_{ij}$ is equal to $rho({x}_{ij}^{*},{y}_{ij}^{*})\Delta A$ (Figure 5.65). Let $k$ and $l$ be the number of subintervals in $x$ and $y,$ respectively. Also, note that the shape might not always be rectangular but the limit works anyway, as seen in previous sections.

![Subdividing the lamina into tiny rectangles ${R}_{ij},$ each containing a sample point $({x}_{ij}^{*},{y}_{ij}^{*}).$](images/CNX_Calc_Figure_15_06_003.jpg)

Hence, the mass of the lamina is

$$m=\lim_{k,l\to \infty }\sum_{i=1}^{k}\sum_{j=1}^{l}{m}_{ij}=\lim_{k,l\to \infty }\sum_{i=1}^{k}\sum_{j=1}^{l}rho({x}_{ij}^{*},{y}_{ij}^{*})\Delta A=\iint_{R}rho(x,y)dA.$$

Let’s see an example now of finding the total mass of a triangular lamina.

**Example 5.55.** *Finding the Total Mass of a Lamina.* Consider a triangular lamina $R$ with vertices $(0,0),(0,3),$ $(3,0)$ and with density $rho(x,y)=xy{\;\text{kg/m}}^{2}.$ Find the total mass.

**Solution.** A sketch of the region $R$ is always helpful, as shown in the following figure.

![A lamina in the $xy\text{-plane}$ with density $rho(x,y)=xy.$](images/CNX_Calc_Figure_15_06_004.jpg)

Using the expression developed for mass, we see that

$$\begin{matrix}m & =\iint_{R}dm=\iint_{R}rho(x,y)dA=\int_{x=0}^{x=3}\;\int_{y=0}^{y=3-x}xy\;dy\;dx=\int_{x=0}^{x=3}[{x\frac{{y}^{2}}{2}|}_{y=0}^{y=3-x}]dx\\ & =\int_{x=0}^{x=3}\frac{1}{2}x{(3-x)}^{2}dx={[\frac{9{x}^{2}}{4}-{x}^{3}+\frac{{x}^{4}}{8}]|}_{x=0}^{x=3}\\ & =\frac{27}{8}.\end{matrix}$$

The computation is straightforward, giving the answer $m=\frac{27}{8}\;\text{kg}\text{.}$

**Checkpoint 5.33.** Consider the same region $R$ as in the previous example, and use the density function $rho(x,y)=\sqrt{xy}.$ Find the total mass. *Hint:* Use trigonometric substitution $\sqrt{x}=\sqrt{3}\sin theta$ and then use the power reducing formulas for trigonometric functions.

**Solution.** $\frac{9pi}{8}\;\text{kg}$

Now that we have established the expression for mass, we have the tools we need for calculating moments and centers of mass. The moment ${M}_{x}$ about the $x\text{-axis}$ for $R$ is the limit of the sums of moments of the regions ${R}_{ij}$ about the $x\text{-axis}\text{.}$ Hence

$${M}_{x}=\lim_{k,l\to \infty }\sum_{i=1}^{k}\sum_{j=1}^{l}({y}_{{}_{ij}}^{*}){m}_{ij}=\lim_{k,l\to \infty }\sum_{i=1}^{k}\sum_{j=1}^{l}({y}_{{}_{ij}}^{*})rho({x}_{{}_{ij}}^{*},{y}_{{}_{ij}}^{*})\Delta A=\iint_{R}yrho(x,y)dA.$$

Similarly, the moment ${M}_{y}$ about the $y\text{-axis}$ for $R$ is the limit of the sums of moments of the regions ${R}_{ij}$ about the $y\text{-axis}\text{.}$ Hence

$${M}_{y}=\lim_{k,l\to \infty }\sum_{i=1}^{k}\sum_{j=1}^{l}({x}_{{}_{ij}}^{*}){m}_{ij}=\lim_{k,l\to \infty }\sum_{i=1}^{k}\sum_{j=1}^{l}({y}_{{}_{ij}}^{*})rho({x}_{{}_{ij}}^{*},{y}_{{}_{ij}}^{*})\Delta A=\iint_{R}xrho(x,y)dA.$$

**Example 5.56.** *Finding Moments.* Consider the same triangular lamina $R$ with vertices $(0,0),(0,3),\;(3,0)$ and with density $rho(x,y)=xy.$ Find the moments ${M}_{x}$ and ${M}_{y}.$

**Solution.** Use double integrals for each moment and compute their values:

$${M}_{x}=\iint_{R}yrho(x,y)dA=\int_{x=0}^{x=3}\;\int_{y=0}^{y=3-x}x{y}^{2}\;dy\;dx=\frac{81}{20},$$

$${M}_{y}=\iint_{R}xrho(x,y)dA=\int_{x=0}^{x=3}\;\int_{y=0}^{y=3-x}{x}^{2}\;yd\;y\;dx=\frac{81}{20}.$$

The computation is quite straightforward.

**Checkpoint 5.34.** Consider the same lamina $R$ as above, and use the density function $rho(x,y)=\sqrt{xy}.$ Find the moments ${M}_{x}$ and ${M}_{y}.$

**Solution.** ${M}_{x}=\frac{81pi}{64}$ and ${M}_{y}=\frac{81pi}{64}$

Finally we are ready to restate the expressions for the center of mass in terms of integrals. We denote the *x*-coordinate of the center of mass by $\overset{-}{x}$ and the *y*-coordinate by $\overset{-}{y}.$ Specifically,

$$\overset{-}{x}=\frac{{M}_{y}}{m}=\frac{\iint_{R}xrho(x,y)dA}{\iint_{R}rho(x,y)dA}\;\text{and}\;\overset{-}{y}=\frac{{M}_{x}}{m}\;=\frac{\iint_{R}yrho(x,y)dA}{\iint_{R}rho(x,y)dA}.$$

**Example 5.57.** *Finding the Center of Mass.* Again consider the same triangular region $R$ with vertices $(0,0),(0,3),$ $(3,0)$ and with density function $rho(x,y)=xy.$ Find the center of mass.

**Solution.** Using the formulas we developed, we have

$$\overset{-}{x}=\frac{{M}_{y}}{m}=\frac{\iint_{R}xrho(x,y)dA}{\iint_{R}rho(x,y)dA}=\frac{81\text{/}20}{27\text{/}8}=\frac{6}{5},$$

$$\overset{-}{y}=\frac{{M}_{x}}{m}=\frac{\iint_{R}yrho(x,y)dA}{\iint_{R}rho(x,y)dA}=\frac{81\text{/}20}{27\text{/}8}=\frac{6}{5}.$$

Therefore, the center of mass is the point $(\frac{6}{5},\frac{6}{5}).$

**Analysis.** If we choose the density $rho(x,y)$ instead to be uniform throughout the region (i.e., constant), such as the value 1 (any constant will do), then we can compute the centroid,

$$\begin{matrix}\\\\\\\\{x}_{c}=\frac{{M}_{y}}{m}=\frac{\iint_{R}x\;dA}{\iint_{R}dA}=\frac{9\text{/}2}{9\text{/}2}=1,\\{y}_{c}=\frac{{M}_{x}}{m}\;=\frac{\iint_{R}y\;dA}{\iint_{R}dA}=\frac{9\text{/}2}{9\text{/}2}=1.\end{matrix}$$

Notice that the center of mass $(\frac{6}{5},\frac{6}{5})$ is not exactly the same as the centroid $(1,1)$ of the triangular region. This is due to the variable density of $R.$ If the density is constant, then we just use $rho(x,y)=c$ (constant). This value cancels out from the formulas, so for a constant density, the center of mass coincides with the centroid of the lamina.

**Checkpoint 5.35.** Again use the same region $R$ as above and the density function $rho(x,y)=\sqrt{xy}.$ Find the center of mass.

**Solution.** $\overset{-}{x}=\frac{{M}_{y}}{m}=\frac{81pi\text{/}64}{9pi\text{/}8}=\frac{9}{8}$ and $\overset{-}{y}=\frac{{M}_{x}}{m}=\frac{81pi\text{/}64}{9pi\text{/}8}=\frac{9}{8}.$

Once again, based on the comments at the end of Example 5.57, we have expressions for the centroid of a region on the plane:

$${x}_{c}=\frac{{M}_{y}}{m}=\frac{\iint_{R}x\;dA}{\iint_{R}dA}\;\text{and}\;{y}_{c}=\frac{{M}_{x}}{m}\;\frac{\iint_{R}y\;dA}{\iint_{R}dA}.$$

We should use these formulas and verify the centroid of the triangular region $R$ referred to in the last three examples.

**Example 5.58.** *Finding Mass, Moments, and Center of Mass.* Find the mass, moments, and the center of mass of the lamina of density $rho(x,y)=x+y$ occupying the region $R$ under the curve $y={x}^{2}$ in the interval $0\le x\le 2$ (see the following figure).

![Locating the center of mass of a lamina $R$ with density $rho(x,y)=x+y.$](images/CNX_Calc_Figure_15_06_005.jpg)

**Solution.** First we compute the mass $m.$ We need to describe the region between the graph of $y={x}^{2}$ and the vertical lines $x=0$ and $x=2\text{:}$

$$\begin{matrix}m & =\iint_{R}dm=\iint_{R}rho(x,y)dA=\int_{x=0}^{x=2}\;\int_{y=0}^{y={x}^{2}}(x+y)dy\;dx=\int_{x=0}^{x=2}[{xy+\frac{{y}^{2}}{2}|}_{y=0}^{y={x}^{2}}]dx\\ & =\int_{x=0}^{x=2}[{x}^{3}+\frac{{x}^{4}}{2}]dx={[\frac{{x}^{4}}{4}+\frac{{x}^{5}}{10}]|}_{x=0}^{x=2}=\frac{36}{5}.\end{matrix}$$

Now compute the moments ${M}_{x}$ and ${M}_{y}\text{:}$

$${M}_{x}=\iint_{R}yrho(x,y)dA=\int_{x=0}^{x=2}\;\int_{y=0}^{y={x}^{2}}y(x+y)dy\;dx=\frac{80}{7},$$

$${M}_{y}=\iint_{R}xrho(x,y)dA=\int_{x=0}^{x=2}\;\int_{y=0}^{y={x}^{2}}x(x+y)dy\;dx=\frac{176}{15}.$$

Finally, evaluate the center of mass,

$$\begin{matrix}\\\\\\\overset{-}{x}=\frac{{M}_{y}}{m}=\frac{\iint_{R}xrho(x,y)dA}{\iint_{R}rho(x,y)dA}=\frac{176\text{/}15}{36\text{/}5}=\frac{44}{27},\\\overset{-}{y}=\frac{{M}_{x}}{m}=\frac{\iint_{R}yrho(x,y)dA}{\iint_{R}rho(x,y)dA}=\frac{80\text{/}7}{36\text{/}5}=\frac{100}{63}.\end{matrix}$$

Hence the center of mass is $(\overset{-}{x},\overset{-}{y})=(\frac{44}{27},\frac{100}{63}).$

**Checkpoint 5.36.** Calculate the mass, moments, and the center of mass of the region between the curves $y=x$ and $y={x}^{2}$ with the density function $rho(x,y)=x$ in the interval $0\le x\le 1.$

**Solution.** $\overset{-}{x}=\frac{{M}_{y}}{m}=\frac{1\text{/}20}{1\text{/}12}=\frac{3}{5}$ and $\overset{-}{y}=\frac{{M}_{x}}{m}=\frac{1\text{/}24}{1\text{/}12}=\frac{1}{2}$

**Example 5.59.** *Finding a Centroid.* Find the centroid of the region under the curve $y={e}^{x}$ over the interval $1\le x\le 3$ (see the following figure).

![Finding a centroid of a region below the curve $y={e}^{x}.$](images/CNX_Calc_Figure_15_06_006.jpg)

**Solution.** To compute the centroid, we assume that the density function is constant and hence it cancels out:

$$\begin{matrix}\\\\\\\\{x}_{c}=\frac{{M}_{y}}{m}=\frac{\iint_{R}x\;dA}{\iint_{R}dA}\;\text{and}\;{y}_{c}=\frac{{M}_{x}}{m}=\frac{\iint_{R}y\;dA}{\iint_{R}dA},\\{x}_{c}=\frac{{M}_{y}}{m}=\frac{\iint_{R}x\;dA}{\iint_{R}dA}=\frac{\int_{x=1}^{x=3}\;\int_{y=0}^{y={e}^{x}}x\;dy\;dx}{\int_{x=1}^{x=3}\;\int_{y=0}^{y={e}^{x}}dy\;dx}=\frac{\int_{x=1}^{x=3}x{e}^{x}dx}{\int_{x=1}^{x=3}{e}^{x}dx}=\frac{2{e}^{3}}{{e}^{3}-e}=\frac{2{e}^{2}}{{e}^{2}-1},\\{y}_{c}=\frac{{M}_{x}}{m}=\frac{\iint_{R}y\;dA}{\iint_{R}dA}=\frac{\int_{x=1}^{x=3}\;\int_{y=0}^{y={e}^{x}}y\;dy\;dx}{\int_{x=1}^{x=3}\;\int_{y=0}^{y={e}^{x}}dy\;dx}=\frac{\int_{x=1}^{x=3}\frac{{e}^{2x}}{2}dx}{\int_{x=1}^{x=3}{e}^{x}dx}=\frac{\frac{1}{4}{e}^{2}({e}^{4}-1)}{e({e}^{2}-1)}=\frac{1}{4}e({e}^{2}+1).\end{matrix}$$

Thus the centroid of the region is

$$({x}_{c},{y}_{c})=(\frac{2{e}^{2}}{{e}^{2}-1},\frac{1}{4}e({e}^{2}+1)).$$

**Checkpoint 5.37.** Calculate the centroid of the region between the curves $y=x$ and $y=\sqrt{x}$ with uniform density in the interval $0\le x\le 1.$

**Solution.** ${x}_{c}=\frac{{M}_{y}}{m}=\frac{1\text{/}15}{1\text{/}6}=\frac{2}{5}\;\text{and}\;{y}_{c}=\frac{{M}_{x}}{m}=\frac{1\text{/}12}{1\text{/}6}=\frac{1}{2}$

### Moments of Inertia

For a clear understanding of how to calculate moments of inertia using double integrals, we need to go back to the general definition of moments and centers of mass in Section 6.6 of Volume 1. The moment of inertia of a particle of mass $m$ about an axis is $m{r}^{2},$ where $r$ is the distance of the particle from the axis. We can see from Figure 5.65 that the moment of inertia of the subrectangle ${R}_{ij}$ about the $x\text{-axis}$ is ${({y}_{ij}^{*})}^{2}rho({x}_{ij}^{*},{y}_{ij}^{*})\Delta A.$ Similarly, the moment of inertia of the subrectangle ${R}_{ij}$ about the $y\text{-axis}$ is ${({x}_{ij}^{*})}^{2}rho({x}_{ij}^{*},{y}_{ij}^{*})\Delta A.$ The moment of inertia is related to the rotation of the mass; specifically, it measures the tendency of the mass to resist a change in rotational motion about an axis.

The moment of inertia ${I}_{x}$ about the $x\text{-axis}$ for the region $R$ is the limit of the sum of moments of inertia of the regions ${R}_{ij}$ about the $x\text{-axis}\text{.}$ Hence

$${I}_{x}=\lim_{k,l\to \infty }{\sum_{i=1}^{k}\sum_{j=1}^{l}({y}_{ij}^{*})}^{2}{m}_{ij}=\lim_{k,l\to \infty }{\sum_{i=1}^{k}\sum_{j=1}^{l}({y}_{ij}^{*})}^{2}rho({x}_{ij}^{*},{y}_{ij}^{*})\Delta A=\iint_{R}{y}^{2}rho(x,y)dA.$$

Similarly, the moment of inertia ${I}_{y}$ about the $y\text{-axis}$ for $R$ is the limit of the sum of moments of inertia of the regions ${R}_{ij}$ about the $y\text{-axis}\text{.}$ Hence

$${I}_{y}=\lim_{k,l\to \infty }{\sum_{i=1}^{k}\sum_{j=1}^{l}({x}_{ij}^{*})}^{2}{m}_{ij}=\lim_{k,l\to \infty }{\sum_{i=1}^{k}\sum_{j=1}^{l}({x}_{ij}^{*})}^{2}rho({x}_{ij}^{*},{y}_{ij}^{*})\Delta A=\iint_{R}{x}^{2}rho(x,y)dA.$$

Sometimes, we need to find the moment of inertia of an object about the origin, which is known as the polar moment of inertia. We denote this by ${I}_{0}$ and obtain it by adding the moments of inertia ${I}_{x}$ and ${I}_{y}.$ Hence

$${I}_{0}={I}_{x}+{I}_{y}=\iint_{R}({x}^{2}+{y}^{2})rho(x,y)dA.$$

All these expressions can be written in polar coordinates by substituting $x=r\;\cos  \;theta,$ $y=r\;\sin  \;theta,$ and $dA=r\;dr\;dtheta.$ For example, ${I}_{0}=\iint_{R}{r}^{2}rho(r\;\cos  \;theta,r\;\sin  \;theta)dA.$

**Example 5.60.** *Finding Moments of Inertia for a Triangular Lamina.* Use the triangular region $R$ with vertices $(0,0),(2,2),$ and $(2,0)$ and with density $rho(x,y)=xy$ as in previous examples. Find the moments of inertia.

**Solution.** Using the expressions established above for the moments of inertia, we have

$$\begin{matrix}{I}_{x} & = & \iint_{R}{y}^{2}rho(x,y)dA=\int_{x=0}^{x=2}\;\int_{y=0}^{y=x}x{y}^{3}dy\;dx=\frac{8}{3},\\{I}_{y} & = & \iint_{R}{x}^{2}rho(x,y)dA=\int_{x=0}^{x=2}\;\int_{y=0}^{y=x}{x}^{3}y\;dy\;dx=\frac{16}{3},\\{I}_{0} & = & \iint_{R}({x}^{2}+{y}^{2})rho(x,y)dA=\int_{0}^{2}\;\int_{0}^{x}({x}^{2}+{y}^{2})xy\;dy\;dx\\ & = & {I}_{x}+{I}_{y}=8.\end{matrix}$$

**Checkpoint 5.38.** Again use the same region $R$ as above and the density function $rho(x,y)=\sqrt{xy}.$ Find the moments of inertia.

**Solution.** ${I}_{x}=\int_{x=0}^{x=2}\;\int_{y=0}^{y=x}{y}^{2}\sqrt{xy}\;dy\;dx=\frac{64}{35}$ and ${I}_{y}=\int_{x=0}^{x=2}\;\int_{y=0}^{y=x}{x}^{2}\sqrt{xy}\;dy\;dx=\frac{64}{35}.$ Also, ${I}_{0}=\int_{x=0}^{x=2}\;\int_{y=0}^{y=x}({x}^{2}+{y}^{2})\sqrt{xy}\;dy\;dx=\frac{128}{35}.$

As mentioned earlier, the moment of inertia of a particle of mass $m$ about an axis is $m{r}^{2}$ where $r$ is the distance of the particle from the axis, also known as the *radius of gyration*.

Hence the radii of gyration with respect to the $x\text{-axis,}$ the $y\text{-axis,}$ and the origin are

$${R}_{x}=\sqrt{\frac{{I}_{x}}{m}},{R}_{y}=\sqrt{\frac{{I}_{y}}{m}},\text{and}\;{R}_{0}=\sqrt{\frac{{I}_{0}}{m}},$$

respectively. In each case, the radius of gyration tells us how far (perpendicular distance) from the axis of rotation the entire mass of an object might be concentrated. The moments of an object are useful for finding information on the balance and torque of the object about an axis, but radii of gyration are used to describe the distribution of mass around its centroidal axis. There are many applications in engineering and physics. Sometimes it is necessary to find the radius of gyration, as in the next example.

**Example 5.61.** *Finding the Radius of Gyration for a Triangular Lamina.* Consider the same triangular lamina $R$ with vertices $(0,0),(2,2),$ and $(2,0)$ and with density $rho(x,y)=xy$ as in previous examples. Find the radii of gyration with respect to the $x\text{-axis,}$ the $y\text{-axis,}$ and the origin.

**Solution.** If we compute the mass of this region we find that $m=2.$ We found the moments of inertia of this lamina in Example 5.58. From these data, the radii of gyration with respect to the $x\text{-axis,}$ $y\text{-axis,}$ and the origin are, respectively,

$$\begin{matrix}{R}_{x} & = & \sqrt{\frac{{I}_{x}}{m}}=\sqrt{\frac{8\text{/}3}{2}}=\sqrt{\frac{8}{6}}=\frac{2\sqrt{3}}{3},\\{R}_{y} & = & \sqrt{\frac{{I}_{y}}{m}}=\sqrt{\frac{16\text{/}3}{2}}=\sqrt{\frac{8}{3}}=\frac{2\sqrt{6}}{3},\\{R}_{0} & = & \sqrt{\frac{{I}_{0}}{m}}=\sqrt{\frac{8}{2}}=\sqrt{4}=2.\end{matrix}$$

**Checkpoint 5.39.** Use the same region $R$ from Example 5.61 and the density function $rho(x,y)=\sqrt{xy}.$ Find the radii of gyration with respect to the $x\text{-axis,}$ the $y\text{-axis,}$ and the origin.

**Solution.** ${R}_{x}=\frac{6\sqrt{35}}{35},$ ${R}_{y}=\frac{6\sqrt{35}}{35},$ and ${R}_{0}=\frac{6\sqrt{70}}{35}.$

**Hint.** Follow the steps shown in the previous example.

### Center of Mass and Moments of Inertia in Three Dimensions

All the expressions of double integrals discussed so far can be modified to become triple integrals.

> **Definition.** If we have a solid object $Q$ with a density function $rho(x,y,z)$ at any point $(x,y,z)$ in space, then its mass is
> $$m=\iiint_{Q}rho(x,y,z)dV.$$
> Its moments about the $xy\text{-plane,}$ the $xz\text{-plane,}$ and the $yz\text{-plane}$ are
> $$\begin{matrix}{M}_{xy}=\iiint_{Q}zrho(x,y,z)dV,\;{M}_{xz}=\iiint_{Q}yrho(x,y,z)dV,\\{M}_{yz}=\iiint_{Q}xrho(x,y,z)dV.\end{matrix}$$
> If the center of mass of the object is the point $(\overset{-}{x},\overset{-}{y},\overset{-}{z}),$ then
> $$\overset{-}{x}=\frac{{M}_{yz}}{m},\;\overset{-}{y}=\frac{{M}_{xz}}{m},\overset{-}{z}=\frac{{M}_{xy}}{m}.$$
> Also, if the solid object is homogeneous (with constant density), then the center of mass becomes the centroid of the solid. Finally, the moments of inertia about the $yz\text{-plane,}$ the $xz\text{-plane,}$ and the $xy\text{-plane}$ are
> $$\begin{matrix}\\{I}_{x}=\iiint_{Q}({y}^{2}+{z}^{2})rho(x,y,z)dV,\\{I}_{y}=\iiint_{Q}({x}^{2}+{z}^{2})rho(x,y,z)dV,\\{I}_{z}=\iiint_{Q}({x}^{2}+{y}^{2})rho(x,y,z)dV.\end{matrix}$$

**Example 5.62.** *Finding the Mass of a Solid.* Suppose that $Q$ is a solid region bounded by $x+2y+3z=6$ and the coordinate planes and has density $rho(x,y,z)={x}^{2}yz.$ Find the total mass.

**Solution.** The region $Q$ is a tetrahedron (Figure 5.69) meeting the axes at the points $(6,0,0),(0,3,0),$ and $(0,0,2).$ To find the limits of integration, let $z=0$ in the slanted plane $z=\frac{1}{3}(6-x-2y).$ Then for $x$ and $y$ find the projection of $Q$ onto the $xy\text{-plane,}$ which is bounded by the axes and the line $x+2y=6.$ Hence the mass is

$$m=\iiint_{Q}rho(x,y,z)dV=\int_{x=0}^{x=6}\;\int_{y=0}^{y=1\text{/}2(6-x)}\;\int_{z=0}^{z=1\text{/}3(6-x-2y)}{x}^{2}yz\;dz\;dy\;dx=\frac{108}{35}\approx 3.086.$$

![Finding the mass of a three-dimensional solid $Q.$](images/CNX_Calc_Figure_15_06_007.jpg)

**Checkpoint 5.40.** Consider the same region $Q$ (Figure 5.69), and use the density function $rho(x,y,z)=x{y}^{2}z.$ Find the mass.

**Solution.** $\frac{54}{35}=1.543$

**Hint.** Follow the steps in the previous example.

**Example 5.63.** *Finding the Center of Mass of a Solid.* Suppose $Q$ is a solid region bounded by the plane $x+2y+3z=6$ and the coordinate planes with density $rho(x,y,z)={x}^{2}yz$ (see Figure 5.69). Find the center of mass using decimal approximation. Use the mass found in Example 5.62

**Solution.** We have used this tetrahedron before and know the limits of integration, so we can proceed to the computations right away. First, we need to find the moments about the $xy\text{-plane,}$ the $xz\text{-plane,}$ and the $yz\text{-plane:}$

$$\begin{matrix}\\\\\\{M}_{xy}=\iiint_{Q}zrho(x,y,z)dV=\int_{x=0}^{x=6}\;\int_{y=0}^{y=1\text{/}2(6-x)}\;\int_{z=0}^{z=1\text{/}3(6-x-2y)}{x}^{2}y{z}^{2}dz\;dy\;dx=\frac{54}{35}\approx 1.543,\\{M}_{xz}=\iiint_{Q}yrho(x,y,z)dV=\int_{x=0}^{x=6}\;\int_{y=0}^{y=1\text{/}2(6-x)}\;\int_{z=0}^{z=1\text{/}3(6-x-2y)}{x}^{2}{y}^{2}z\;dz\;dy\;dx=\frac{81}{35}\approx 2.314,\\{M}_{yz}=\iiint_{Q}xrho(x,y,z)dV=\int_{x=0}^{x=6}\;\int_{y=0}^{y=1\text{/}2(6-x)}\;\int_{z=0}^{z=1\text{/}3(6-x-2y)}{x}^{3}yz\;dz\;dy\;dx=\frac{243}{35}\approx 6.943.\end{matrix}$$

Hence the center of mass is

$$\begin{matrix}\\\\\\\overset{-}{x}=\frac{{M}_{yz}}{m},\overset{-}{y}=\frac{{M}_{xz}}{m},\overset{-}{z}=\frac{{M}_{xy}}{m},\\\overset{-}{x}=\frac{{M}_{yz}}{m}=\frac{243\text{/}35}{108\text{/}35}=\frac{243}{108}=2.25,\\\overset{-}{y}=\frac{{M}_{xz}}{m}=\frac{81\text{/}35}{108\text{/}35}=\frac{81}{108}=0.75,\\\overset{-}{z}=\frac{{M}_{xy}}{m}=\frac{54\text{/}35}{108\text{/}35}=\frac{54}{108}=0.5.\end{matrix}$$

The center of mass for the tetrahedron $Q$ is the point $(2.25,0.75,0.5).$

**Checkpoint 5.41.** Consider the same region $Q$ (Figure 5.69) and use the density function $rho(x,y,z)=x{y}^{2}z.$ Find the center of mass.

**Solution.** $(\frac{3}{2},\frac{9}{8},\frac{1}{2})$

**Hint.** Check that ${M}_{xy}=\frac{27}{35},$ ${M}_{xz}=\frac{243}{140},$ and ${M}_{yz}=\frac{81}{35}.$ Then use $m$ from a previous checkpoint question.

We conclude this section with an example of finding moments of inertia ${I}_{x},{I}_{y},$ and ${I}_{z}.$

**Example 5.64.** *Finding the Moments of Inertia of a Solid.* Suppose that $Q$ is a solid region and is bounded by $x+2y+3z=6$ and the coordinate planes with density $rho(x,y,z)={x}^{2}yz$ (see Figure 5.69). Find the moments of inertia of the tetrahedron $Q$ about the $yz\text{-plane,}$ the $xz\text{-plane,}$ and the $xy\text{-plane}\text{.}$

**Solution.** Once again, we can almost immediately write the limits of integration and hence we can quickly proceed to evaluating the moments of inertia. Using the formula stated before, the moments of inertia of the tetrahedron $Q$ about the $xy\text{-plane,}$ the $xz\text{-plane,}$ and the $yz\text{-plane}$ are

$$\begin{matrix}\\{I}_{x}=\iiint_{Q}({y}^{2}+{z}^{2})rho(x,y,z)dV,\\{I}_{y}=\iiint_{Q}({x}^{2}+{z}^{2})rho(x,y,z)dV,\end{matrix}$$

and

$${I}_{z}=\iiint_{Q}({x}^{2}+{y}^{2})rho(x,y,z)dV\;\text{with}\;rho(x,y,z)={x}^{2}yz.$$

Proceeding with the computations, we have

$$\begin{matrix}\\\\\\\\\\\\{I}_{x}=\iiint_{Q}({y}^{2}+{z}^{2}){x}^{2}yz\;dV=\int_{x=0}^{x=6}\;\int_{y=0}^{y=\frac{1}{2}(6-x)}\;\int_{z=0}^{z=\frac{1}{3}(6-x-2y)}({y}^{2}+{z}^{2}){x}^{2}yz\;dz\;dy\;dx=\frac{117}{35}\approx 3.343,\\{I}_{y}=\iiint_{Q}({x}^{2}+{z}^{2}){x}^{2}yz\;dV=\int_{x=0}^{x=6}\;\int_{y=0}^{y=\frac{1}{2}(6-x)}\;\int_{z=0}^{z=\frac{1}{3}(6-x-2y)}({x}^{2}+{z}^{2}){x}^{2}yz\;dz\;dy\;dx=\frac{684}{35}\approx 19.543,\\{I}_{z}=\iiint_{Q}({x}^{2}+{y}^{2}){x}^{2}yz\;dV=\int_{x=0}^{x=6}\;\int_{y=0}^{y=\frac{1}{2}(6-x)}\;\int_{z=0}^{z=\frac{1}{3}(6-x-2y)}({x}^{2}+{y}^{2}){x}^{2}yz\;dz\;dy\;dx=\frac{729}{35}\approx 20.829.\end{matrix}$$

Thus, the moments of inertia of the tetrahedron $Q$ about the $yz\text{-plane,}$ the $xz\text{-plane,}$ and the $xy\text{-plane}$ are $117\text{/}35,684\text{/}35,\text{and}\;729\text{/}35,$ respectively.

**Checkpoint 5.42.** Consider the same region $Q$ (Figure 5.69), and use the density function $rho(x,y,z)=x{y}^{2}z.$ Find the moments of inertia about the three coordinate planes.

**Solution.** The moments of inertia of the tetrahedron $Q$ about the $yz\text{-plane,}$ the $xz\text{-plane,}$ and the $xy\text{-plane}$ are $99\text{/}35,36\text{/}7,\text{and}\;243\text{/}35,$ respectively.

### Key Concepts

Finding the mass, center of mass, moments, and moments of inertia in double integrals:

- For a lamina $R$ with a density function $rho(x,y)$ at any point $(x,y)$ in the plane, the mass is $m=\iint_{R}rho(x,y)dA.$
- The moments about the $x\text{-axis}$ and $y\text{-axis}$ are
  $${M}_{x}=\iint_{R}yrho(x,y)dA\;\text{and}\;{M}_{y}=\iint_{R}xrho(x,y)dA.$$
- The center of mass is given by $\overset{-}{x}=\frac{{M}_{y}}{m},\overset{-}{y}=\frac{{M}_{x}}{m}.$
- The center of mass becomes the centroid of the plane when the density is constant.
- The moments of inertia about the $x-\text{axis,}$ $y-\text{axis,}$ and the origin are
  $${I}_{x}=\iint_{R}{y}^{2}rho(x,y)dA,\;\;{I}_{y}=\iint_{R}{x}^{2}rho(x,y)dA,\;\text{and}\;{I}_{0}={I}_{x}+{I}_{y}=\iint_{R}({x}^{2}+{y}^{2})rho(x,y)dA.$$

Finding the mass, center of mass, moments, and moments of inertia in triple integrals:

- For a solid object $Q$ with a density function $rho(x,y,z)$ at any point $(x,y,z)$ in space, the mass is $m=\iiint_{Q}rho(x,y,z)dV.$
- The moments about the $xy\text{-plane,}$ the $xz\text{-plane,}$ and the $yz\text{-plane}$ are
  $${M}_{xy}=\iiint_{Q}zrho(x,y,z)dV,\;{M}_{xz}=\iiint_{Q}yrho(x,y,z)dV,\;{M}_{yz}=\iiint_{Q}xrho(x,y,z)dV.$$
- The center of mass is given by $\overset{-}{x}=\frac{{M}_{yz}}{m},\overset{-}{y}=\frac{{M}_{xz}}{m},\overset{-}{z}=\frac{{M}_{xy}}{m}.$
- The center of mass becomes the centroid of the solid when the density is constant.
- The moments of inertia about the $yz\text{-plane,}$ the $xz\text{-plane,}$ and the $xy\text{-plane}$ are
  $$\begin{matrix}\\{I}_{x}=\iiint_{Q}({y}^{2}+{z}^{2})rho(x,y,z)dV,{I}_{y}=\iiint_{Q}({x}^{2}+{z}^{2})rho(x,y,z)dV,\\{I}_{z}=\iiint_{Q}({x}^{2}+{y}^{2})rho(x,y,z)dV.\end{matrix}$$

### Key Equations

|  |  |
|---|---|
| **Mass of a lamina** | $m=\lim_{k,l\to \infty }\sum_{i=1}^{k}\sum_{j=1}^{l}{m}_{ij}=\lim_{k,l\to \infty }\sum_{i=1}^{k}\sum_{j=1}^{l}rho({x}_{ij}^{*},{y}_{ij}^{*})\Delta A=\iint_{R}rho(x,y)dA$ |
| **Moment about the *x*-axis** | ${M}_{x}=\lim_{k,l\to \infty }\sum_{i=1}^{k}\sum_{j=1}^{l}({y}_{ij}^{*}){m}_{ij}=\lim_{k,l\to \infty }\sum_{i=1}^{k}\sum_{j=1}^{l}({y}_{ij}^{*})rho({x}_{ij}^{*},{y}_{ij}^{*})\Delta A=\iint_{R}yrho(x,y)dA$ |
| **Moment about the *y*-axis** | ${M}_{y}=\lim_{k,l\to \infty }\sum_{i=1}^{k}\sum_{j=1}^{l}({x}_{ij}^{*}){m}_{ij}=\lim_{k,l\to \infty }\sum_{i=1}^{k}\sum_{j=1}^{l}({x}_{ij}^{*})rho({x}_{ij}^{*},{y}_{ij}^{*})\Delta A=\iint_{R}xrho(x,y)dA$ |
| **Center of mass of a lamina** | $\overset{-}{x}=\frac{{M}_{y}}{m}=\frac{\iint_{R}xrho(x,y)dA}{\iint_{R}rho(x,y)dA}$ $\overset{-}{y}=\frac{{M}_{x}}{m}=\frac{\iint_{R}yrho(x,y)dA}{\iint_{R}rho(x,y)dA}$ |

### Exercises

In the following exercises, the region $R$ occupied by a lamina is shown in a graph. Find the mass of $R$ with the density function $rho.$

**1.** $R$ is the triangular region with vertices $(0,0),(0,3),$ and $(6,0);rho(x,y)=xy.$

![A right triangle bounded by the x and y axes and the line y = negative x/2 + 3.](images/CNX_Calc_Figure_15_06_201.jpg)

**Solution.** $\frac{27}{2}$

**2.** $R$ is the triangular region with vertices $(0,0),(1,1),$ $(0,5);rho(x,y)=x+y.$

![A triangle bounded by the y axis, the line x = y, and the line y = negative 4x + 5.](images/CNX_Calc_Figure_15_06_202.jpg)

**3.** $R$ is the rectangular region with vertices $(0,0),(0,3),(6,3),$ and $(6,0);$ $rho(x,y)=\sqrt{xy}.$

![A rectangle bounded by the x and y axes and the lines x = 6 and y = 3.](images/CNX_Calc_Figure_15_06_203.jpg)

**Solution.** $24\sqrt{2}$

**4.** $R$ is the rectangular region with vertices $(0,1),(0,3),(3,3),$ and $(3,1);$ $rho(x,y)={x}^{2}y.$

![A rectangle bounded by the y axis, the lines y = 1 and 3, and the line x = 3.](images/CNX_Calc_Figure_15_06_204.jpg)

**5.** $R$ is the trapezoidal region determined by the lines $y=-\frac{1}{4}x+\frac{5}{2},y=0,y=2,$ and $x=0;$ $rho(x,y)=3xy.$

![A trapezoid bounded by the x and y axes, the line y = 2, and the line y = negative x/4 + 2.5.](images/CNX_Calc_Figure_15_06_205.jpg)

**Solution.** $76$

**6.** $R$ is the trapezoidal region determined by the lines $y=0,y=1,y=x,$ and $y=-x+3;rho(x,y)=2x+y.$

![A trapezoid bounded by the x axis, the line y = 1, the line y = x, and the line y = negative x + 3.](images/CNX_Calc_Figure_15_06_206.jpg)

**7.** $R$ is the disk of radius $2$ centered at $(1,2);$ $rho(x,y)={x}^{2}+{y}^{2}-2x-4y+5.$

![A circle with radius 2 centered at (1, 2), which is tangent to the x axis at (1, 0).](images/CNX_Calc_Figure_15_06_207.jpg)

**Solution.** $8pi$

**8.** $R$ is the unit disk; $rho(x,y)=3{x}^{4}+6{x}^{2}{y}^{2}+3{y}^{4}.$

![A circle with radius 1 and center the origin.](images/CNX_Calc_Figure_15_06_208.jpg)

**9.** $R$ is the region enclosed by the ellipse ${x}^{2}+4{y}^{2}=1;rho(x,y)=1.$

![An ellipse with center the origin, major axis 2, and minor axis 0.5.](images/CNX_Calc_Figure_15_06_209.jpg)

**Solution.** $\frac{pi}{2}$

**10.** $R=\{(x,y)|9{x}^{2}+{y}^{2}\le 1,x\ge 0,y\ge 0\};$ $rho(x,y)=\sqrt{9{x}^{2}+{y}^{2}}.$

![The quarter section of an ellipse in the first quadrant with center the origin, major axis 2, and minor axis roughly 0.64.](images/CNX_Calc_Figure_15_06_210.jpg)

**11.** $R$ is the region bounded by $y=x,y=-x,y=x+2,y=-x+2;$ $rho(x,y)=1.$

![A square with side length square root of 2 rotated 45 degrees, with corners at the origin, (2, 0), (1, 1), and (negative 1, 1).](images/CNX_Calc_Figure_15_06_211.jpg)

**Solution.** $2$

**12.** $R$ is the region bounded by $y=\frac{1}{x},y=\frac{2}{x},y=1,$ and $y=2;rho(x,y)=4(x+y).$

![A complex region between 2 and 1 that sweeps down and to the right with boundaries y = 1/x and y = 2/x.](images/CNX_Calc_Figure_15_06_212.jpg)

In the following exercises, consider a lamina occupying the region $R$ and having the density function $rho$ given in the preceding group of exercises. Use a computer algebra system (CAS) to answer the following questions.

1. Find the moments ${M}_{x}$ and ${M}_{y}$ about the $x\text{-axis}$ and $y\text{-axis,}$ respectively.
2. Calculate and plot the center of mass of the lamina.
3. **[T]** Use a CAS to locate the center of mass on the graph of $R.$

**13.** **[T]** $R$ is the triangular region with vertices $(0,0),(0,3),$ and $(6,0);rho(x,y)=xy.$

**Solution.** a. ${M}_{x}=\frac{81}{5},{M}_{y}=\frac{162}{5};$ b. $\overset{-}{x}=\frac{12}{5},\overset{-}{y}=\frac{6}{5};$ 
c.

![A triangular region R bounded by the x and y axes and the line y = negative x/2 + 3, with a point marked at (12/5, 6/5).](images/CNX_Calc_Figure_15_06_213.jpg)

**14.** **[T]** $R$ is the triangular region with vertices $(0,0),(1,1),\text{and}\;(0,5);rho(x,y)=x+y.$

**15.** **[T]** $R$ is the rectangular region with vertices $(0,0),(0,3),(6,3),\text{and}\;(6,0);$ $rho(x,y)=\sqrt{xy}.$

**Solution.** a. ${M}_{x}=\frac{216\sqrt{2}}{5},{M}_{y}=\frac{432\sqrt{2}}{5};$ b. $\overset{-}{x}=\frac{18}{5},\overset{-}{y}=\frac{9}{5};$ 
c.

![A rectangle R bounded by the x and y axes and the lines x = 6 and y = 3 with point marked (18/5, 9/5).](images/CNX_Calc_Figure_15_06_215.jpg)

**16.** **[T]** $R$ is the rectangular region with vertices $(0,1),(0,3),(3,3),\text{and}\;(3,1);$ $rho(x,y)={x}^{2}y.$

**17.** **[T]** $R$ is the trapezoidal region determined by the lines $y=-\frac{1}{4}x+\frac{5}{2},y=0,$ $y=2,\text{and}\;x=0;$ $rho(x,y)=3xy.$

**Solution.** a. ${M}_{x}=\frac{368}{5},{M}_{y}=\frac{1552}{5};$ b. $\overset{-}{x}=\frac{388}{95},\overset{-}{y}=\frac{92}{95};$ 
c.

![A trapezoid R bounded by the x and y axes, the line y = 2, and the line y = negative x/4 + 2.5 with the point marked (92/95, 388/95).](images/CNX_Calc_Figure_15_06_217.jpg)

**18.** **[T]** $R$ is the trapezoidal region determined by the lines $y=0,y=1,y=x,$ and $y=-x+3;rho(x,y)=2x+y.$

**19.** **[T]** $R$ is the disk of radius $2$ centered at $(1,2);$ $rho(x,y)={x}^{2}+{y}^{2}-2x-4y+5.$

**Solution.** a. ${M}_{x}=16pi,{M}_{y}=8pi;$ b. $\overset{-}{x}=1,\overset{-}{y}=2;$ 
c.

![A circle with radius 2 centered at (1, 2), which is tangent to the x axis at (1, 0) and has pointed marked at the center (1, 2).](images/CNX_Calc_Figure_15_06_219.jpg)

**20.** **[T]** $R$ is the unit disk; $rho(x,y)=3{x}^{4}+6{x}^{2}{y}^{2}+3{y}^{4}.$

**21.** **[T]** $R$ is the region enclosed by the ellipse ${x}^{2}+4{y}^{2}=1;rho(x,y)=1.$

**Solution.** a. ${M}_{x}=0,{M}_{y}=0;$ b. $\overset{-}{x}=0,\overset{-}{y}=0;$ 
c.

![An ellipse R with center the origin, major axis 2, and minor axis 0.5, with point marked at the origin.](images/CNX_Calc_Figure_15_06_221.jpg)

**22.** **[T]** $R=\{(x,y)|9{x}^{2}+{y}^{2}\le 1,x\ge 0,y\ge 0\};$ $rho(x,y)=\sqrt{9{x}^{2}+{y}^{2}}.$

**23.** **[T]** $R$ is the region bounded by $y=x,y=-x,y=x+2,$ and $y=-x+2;$ $rho(x,y)=1.$

**Solution.** a. ${M}_{x}=2,{M}_{y}=0;$ b. $\overset{-}{x}=0,\overset{-}{y}=1;$ 
c.

![A square R with side length square root of 2 rotated 45 degrees, with corners at the origin, (2, 0), (1, 1), and (negative 1, 1). A point is marked at (0, 1).](images/CNX_Calc_Figure_15_06_223.jpg)

**24.** **[T]** $R$ is the region bounded by $y=\frac{1}{x},$ $y=\frac{2}{x},y=1,\text{and}\;y=2;$ $rho(x,y)=4(x+y).$

In the following exercises, consider a lamina occupying the region $R$ and having the density function $rho$ given in the first two groups of Exercises.

1. Find the moments of inertia ${I}_{x},{I}_{y},$ and ${I}_{0}$ about the $x\text{-axis},$ $y\text{-axis},$ and origin, respectively.
2. Find the radii of gyration with respect to the $x\text{-axis},$ $y\text{-axis},$ and origin, respectively.

**25.** $R$ is the triangular region with vertices $(0,0),(0,3),$ and $(6,0);rho(x,y)=xy.$

**Solution.** a. ${I}_{x}=\frac{243}{10},{I}_{y}=\frac{486}{5},\text{and}\;{I}_{0}=\frac{243}{2};$ b. ${R}_{x}=\frac{3\sqrt{5}}{5},{R}_{y}=\frac{6\sqrt{5}}{5},\text{and}\;{R}_{0}=3$

**26.** $R$ is the triangular region with vertices $(0,0),(1,1),$ and $(0,5);rho(x,y)=x+y.$

**27.** $R$ is the rectangular region with vertices $(0,0),(0,3),(6,3),$ and $(6,0);rho(x,y)=\sqrt{xy}.$

**Solution.** a. ${I}_{x}=\frac{648\sqrt{2}}{7},{I}_{y}=\frac{2592\sqrt{2}}{7},\text{and}\;{I}_{0}=\frac{3240\sqrt{2}}{7};$ b. ${R}_{y}=\frac{3\sqrt{21}}{7},{R}_{x}=\frac{6\sqrt{21}}{7},\text{and}\;{R}_{0}=\frac{3\sqrt{105}}{7}$

**28.** $R$ is the rectangular region with vertices $(0,1),(0,3),(3,3),$ and $(3,1);rho(x,y)={x}^{2}y.$

**29.** $R$ is the trapezoidal region determined by the lines $y=-\frac{1}{4}x+\frac{5}{2},y=0,y=2,$ and $x=0;rho(x,y)=3xy.$

**Solution.** a. ${I}_{x}=88,{I}_{y}=1560,\text{and}\;{I}_{0}=1648;$ b. ${R}_{x}=\frac{\sqrt{418}}{19},{R}_{y}=\frac{\sqrt{7410}}{19},$ and ${R}_{0}=\frac{2\sqrt{1957}}{19}$

**30.** $R$ is the trapezoidal region determined by the lines $y=0,y=1,y=x,$ and $y=-x+3;rho(x,y)=2x+y.$

**31.** $R$ is the disk of radius $2$ centered at $(1,2);$ $rho(x,y)={x}^{2}+{y}^{2}-2x-4y+5.$

**Solution.** a. ${I}_{x}=\frac{128pi}{3},{I}_{y}=\frac{56pi}{3},\text{and}\;{I}_{0}=\frac{184pi}{3};$ b. ${R}_{x}=\frac{4\sqrt{3}}{3},{R}_{y}=\frac{\sqrt{21}}{3},$ and ${R}_{0}=\frac{\sqrt{69}}{3}$

**32.** $R$ is the unit disk; $rho(x,y)=3{x}^{4}+6{x}^{2}{y}^{2}+3{y}^{4}.$

**33.** $R$ is the region enclosed by the ellipse ${x}^{2}+4{y}^{2}=1;rho(x,y)=1.$

**Solution.** a. ${I}_{x}=\frac{pi}{32},{I}_{y}=\frac{pi}{8},\text{and}\;{I}_{0}=\frac{5pi}{32};$ b. ${R}_{x}=\frac{1}{4},{R}_{y}=\frac{1}{2},\text{and}\;{R}_{0}=\frac{\sqrt{5}}{4}$

**34.** $R=\{(x,y)|9{x}^{2}+{y}^{2}\le 1,x\ge 0,y\ge 0\};rho(x,y)=\sqrt{9{x}^{2}+{y}^{2}}.$

**35.** $R$ is the region bounded by $y=x,y=-x,y=x+2,\text{and}\;y=-x+2;$ $rho(x,y)=1.$

**Solution.** a. ${I}_{x}=\frac{7}{3},{I}_{y}=\frac{1}{3},\text{and}\;{I}_{0}=\frac{8}{3};$ b. ${R}_{x}=\frac{\sqrt{42}}{6},{R}_{y}=\frac{\sqrt{6}}{6},\text{and}\;{R}_{0}=\frac{2\sqrt{3}}{3}$

**36.** $R$ is the region bounded by $y=\frac{1}{x},y=\frac{2}{x},y=1,\text{and}\;y=2;rho(x,y)=4(x+y).$

**37.** Let $Q$ be the solid unit cube. Find the mass of the solid if its density $rho$ is equal to the square of the distance of an arbitrary point of $Q$ to the $xy\text{-plane}.$

**Solution.** $m=\frac{1}{3}$

**38.** Let $Q$ be the solid unit hemisphere. Find the mass of the solid if its density $rho$ is equal to the distance of an arbitrary point of $Q$ to the origin.

**39.** The solid $Q$ of constant density $1$ is situated inside the sphere ${x}^{2}+{y}^{2}+{z}^{2}=16$ and outside the sphere ${x}^{2}+{y}^{2}+{z}^{2}=1.$ Show that the center of mass of the solid is not located within the solid.

**40.** Find the mass of the solid $Q=\{(x,y,z)|1\le {x}^{2}+{z}^{2}\le 25,y\le 1-{x}^{2}-{z}^{2}\}$ whose density is $rho(x,y,z)=k,$ where $k>0.$

**41.** **[T]** The solid $Q=\{(x,y,z)|{x}^{2}+{y}^{2}\le 9,0\le z\le 1,x\ge 0,y\ge 0\}$ has density equal to the distance to the $xy\text{-plane}\text{.}$ Use a CAS to answer the following questions.

1. Find the mass of $Q.$
2. Find the moments ${M}_{xy},{M}_{xz},\text{and}\;{M}_{yz}$ about the $xy\text{-plane,}$ $xz\text{-plane,}$ and $yz\text{-plane,}$ respectively.
3. Find the center of mass of $Q.$
4. Graph $Q$ and locate its center of mass.

**Solution.** a. $m=\frac{9pi}{8};$ b. ${M}_{xy}=\frac{3pi}{4},{M}_{xz}=\frac{9}{2},{M}_{yz}=\frac{9}{2};$ c. $\overset{-}{x}=\frac{4}{pi},\overset{-}{y}=\frac{4}{pi},\overset{-}{z}=\frac{2}{3};$ d. the solid $Q$ and its center of mass are shown in the following figure.

![A quarter cylinder in the first quadrant with height 1 and radius 3. A point is marked at (9/(2 pi), 9/(2 pi), 2/3).](images/CNX_Calc_Figure_15_06_225.jpg)

**42.** Consider the solid $Q=\{(x,y,z)|0\le x\le 1,0\le y\le 2,0\le z\le 3\}$ with the density function $rho(x,y,z)=x+y+1.$

1. Find the mass of $Q.$
2. Find the moments ${M}_{xy},{M}_{xz},\text{and}\;{M}_{yz}$ about the $xy\text{-plane,}$ $xz\text{-plane,}$ and $yz\text{-plane,}$ respectively.
3. Find the center of mass of $Q.$

**43.** **[T]** The solid $Q$ has the mass given by the triple integral $\int_{-1}^{1}\;\int_{0}^{\frac{pi}{4}}\;\int_{0}^{1}{r}^{2}dr\;dtheta\;dz.$ Use a CAS to answer the following questions.

1. Show that the center of mass of $Q$ is located in the $xy\text{-plane.}$
2. Graph $Q$ and locate its center of mass.

**Solution.** a. $\overset{-}{x}=\frac{3\sqrt{2}}{2pi},\overset{-}{y}=\frac{3(2-\sqrt{2})}{2pi},\overset{-}{z}=0;$ b. the solid $Q$ and its center of mass are shown in the following figure.

![A wedge from a cylinder in the first quadrant with height 2, radius 1, and angle roughly 45 degrees. A point is marked at (3 times the square root of 2/(2 pi), 3 times (2 minus the square root of 2)/(2 pi), 0).](images/CNX_Calc_Figure_15_06_226.jpg)

**44.** The solid $Q$ is bounded by the planes $x+4y+z=8,x=0,y=0,\text{and}\;z=0.$ Its density at any point is equal to the distance to the $xz\text{-plane}\text{.}$ Find the moment of inertia ${I}_{y}$ of the solid about the $xz\text{-plane}\text{.}$

**45.** The solid $Q$ is bounded by the planes $x+y+z=3,$ $x=0,y=0,$ and $z=0.$ Its density is $rho(x,y,z)=x+ay,$ where $a>0.$ Show that the center of mass of the solid is located in the plane $z=\frac{3}{5}$ for any value of $a.$

**46.** Let $Q$ be the solid situated outside the sphere ${x}^{2}+{y}^{2}+{z}^{2}=z$ and inside the upper hemisphere ${x}^{2}+{y}^{2}+{z}^{2}={R}^{2},$ where $R>1.$ If the density of the solid is $rho(x,y,z)=\frac{1}{\sqrt{{x}^{2}+{y}^{2}+{z}^{2}}},$ find $R$ such that the mass of the solid is $\frac{7pi}{2}.$

**47.** The mass of a solid $Q$ is given by $\int_{0}^{2\sqrt{2}}\;\int_{0}^{\sqrt{8-{x}^{2}}}\;\int_{\sqrt{{x}^{2}+{y}^{2}}}^{\sqrt{16-{x}^{2}-{y}^{2}}}{({x}^{2}+{y}^{2}+{z}^{2})}^{n}dz\;dy\;dx,$ where $n$ is an integer. Determine $n$ such that the mass of the solid is $(2-\sqrt{2})pi.$

**Solution.** $n=-1$

**48.** Let $Q$ be the solid above the cone ${x}^{2}+{y}^{2}={z}^{2}$ and below the sphere ${x}^{2}+{y}^{2}+{z}^{2}-4kz=0.$ Its density is a constant $k>0.$ Find $k$ such that the center of mass of the solid is situated $7$ units from the origin.

**49.** The solid $Q=\{(x,y,z)|0\le {x}^{2}+{y}^{2}\le 16,x\ge 0,y\ge 0,0\le z\le x\}$ has the density $rho(x,y,z)=k.$ Show that the moment ${M}_{xy}$ about the $xy\text{-plane}$ is half of the moment ${M}_{yz}$ about the $yz\text{-plane}\text{.}$

**50.** The solid $Q$ is bounded by the cylinder ${x}^{2}+{y}^{2}={a}^{2},$ the paraboloid ${b}^{2}-z={x}^{2}+{y}^{2},$ and the $xy\text{-plane,}$ where $0<a<b.$ Find the mass of the solid if its density is given by $rho(x,y,z)=\sqrt{{x}^{2}+{y}^{2}}.$

**51.** Let $Q$ be a solid of constant density $k,$ where $k>0,$ that is located in the first octant, inside the circular cone ${x}^{2}+{y}^{2}=9{(z-1)}^{2},$ and above the plane $z=0.$ Show that the moment ${M}_{xy}$ about the $xy\text{-plane}$ is the same as the moment ${M}_{yz}$ about the $yz\text{-plane}\text{.}$

**52.** The solid $Q$ has the mass given by the triple integral $\int_{0}^{1}\;\int_{0}^{pi\text{/}2}\;\int_{0}^{{r}^{2}}({r}^{4}+r)dz\;dtheta\;dr.$

1. Find the density of the solid in rectangular coordinates.
2. Find the moment ${M}_{xy}$ about the $xy\text{-plane}\text{.}$

**53.** The solid $Q$ has the moment of inertia ${I}_{x}$ about the $yz\text{-plane}$ given by the triple integral $\int_{0}^{2}\;\int_{-\sqrt{4-{y}^{2}}}^{\sqrt{4-{y}^{2}}}\;\int_{\frac{1}{2}({x}^{2}+{y}^{2})}^{\sqrt{{x}^{2}+{y}^{2}}}({y}^{2}+{z}^{2})({x}^{2}+{y}^{2})dz\;dx\;dy.$

1. Find the density of $Q.$
2. Find the moment of inertia ${I}_{z}$ about the $xy\text{-plane.}$

**Solution.** a. $rho(x,y,z)={x}^{2}+{y}^{2};$ b. $\frac{16pi}{7}$

**54.** The solid $Q$ has the mass given by the triple integral $\int_{0}^{pi\text{/}4}\;\int_{0}^{2\;\sec  \;theta}\;\int_{0}^{1}({r}^{3}\cos  \;theta\;\sin  \;theta+2r)dz\;dr\;dtheta.$

1. Find the density of the solid in rectangular coordinates.
2. Find the moment ${M}_{xz}$ about the $xz\text{-plane.}$

**55.** Let $Q$ be the solid bounded by the $xy\text{-plane},$ the cylinder ${x}^{2}+{y}^{2}={a}^{2},$ and the plane $z=1,$ where $a>1$ is a real number. Find the moment ${M}_{xy}$ of the solid about the $xy\text{-plane}$ if its density given in cylindrical coordinates is $rho(r,theta,z)=\frac{{d}^{2}f}{d{r}^{2}}(r),$ where $f$ is a differentiable function with the first and second derivatives continuous and differentiable on $(0,a).$

**Solution.** ${M}_{xy}=pi(f(0)-f(a)+a{f}^{\prime }(a))$

**56.** A solid $Q$ has a volume given by $\iint_{D}\int_{a}^{b}dz\;dA,$ where $D$ is the projection of the solid onto the $xy\text{-plane}$ and $a<b$ are real numbers, and its density does not depend on the variable $z.$ Show that its center of mass lies in the plane $z=\frac{a+b}{2}.$

**57.** Consider the solid enclosed by the cylinder ${x}^{2}+{z}^{2}={a}^{2}$ and the planes $y=b$ and $y=c,$ where $a>0$ and $b<c$ are real numbers. The density of $Q$ is given by $rho(x,y,z)=f\prime (y),$ where $f$ is a differential function whose derivative is continuous on $(b,c).$ Show that if $f(b)=f(c),$ then the moment of inertia about the $xz\text{-plane}$ of $Q$ is null.

**58.** **[T]** The average density of a solid $Q$ is defined as ${rho}_{ave}=\frac{1}{V(Q)}\iiint_{Q}rho(x,y,z)dV=\frac{m}{V(Q)},$ where $V(Q)$ and $m$ are the volume and the mass of $Q,$ respectively. If the density of the unit ball centered at the origin is $rho(x,y,z)={e}^{-{x}^{2}-{y}^{2}-{z}^{2}},$ use a CAS to find its average density. Round your answer to three decimal places.

**59.** Show that the moments of inertia ${I}_{x},{I}_{y},\text{and}\;{I}_{z}$ about the $yz\text{-plane,}$ $xz\text{-plane,}$ and $xy\text{-plane,}$ respectively, of the unit ball centered at the origin whose density is $rho(x,y,z)={e}^{-{x}^{2}-{y}^{2}-{z}^{2}}$ are the same. Round your answer to two decimal places.

**Solution.** ${I}_{x}={I}_{y}={I}_{z}\simeq 0.84$

### Key Terms

- **radius of gyration** — the distance between the rotational axis of the object and the point where the entire mass of the object can be concentrated and have the same moment of inertia


## 5.7. Change of Variables in Multiple Integrals


**Learning Objectives.**

- Determine the image of a region under a given transformation of variables.
- Compute the Jacobian of a given transformation.
- Evaluate a double integral using a change of variables.
- Evaluate a triple integral using a change of variables.

Recall from Substitution Rule the method of integration by substitution. When evaluating an integral such as ${\int }_{2}^{3}x{({x}^{2}-4)}^{5}dx,$ we substitute $u=g(x)={x}^{2}-4.$ Then $du=2x\;dx$ or $x\;dx=\frac{1}{2}du$ and the limits change to $u=g(2)={2}^{2}-4=0$ and $u=g(3)=9-4=5.$ Thus the integral becomes ${\int }_{0}^{5}\frac{1}{2}{u}^{5}du$ and this integral is much simpler to evaluate. In other words, when solving integration problems, we make appropriate substitutions to obtain an integral that becomes much simpler than the original integral.

We also used this idea when we transformed double integrals in rectangular coordinates to polar coordinates and transformed triple integrals in rectangular coordinates to cylindrical or spherical coordinates to make the computations simpler. More generally,

$$\int_{a}^{b}f(x)dx=\int_{c}^{d}f(g(u))g\prime (u)du,$$

Where $x=g(u),dx=g\prime (u)du,$ and $u=c$ and $u=d$ satisfy $c={g}^{-1}(a)$ and $d={g}^{-1}(b).$

A similar result occurs in double integrals when we substitute $x=h(r,theta)=r\;\cos  \;theta,$ $y=g(r,theta)=r\;\sin  \;theta,$ and $dA=dx\;dy=r\;dr\;dtheta.$ Then we get

$$\iint_{R}f(x,y)dA=\iint_{S}f(r\;\cos  \;theta,r\;\sin  \;theta)r\;dr\;dtheta$$

where the domain $R$ is replaced by the domain $S$ in polar coordinates. Generally, the function that we use to change the variables to make the integration simpler is called a *transformation* or mapping.

### Planar Transformations

A *planar transformation* $T$ is a function that transforms a region $G$ in one plane into a region $R$ in another plane by a change of variables. Both $G$ and $R$ are subsets of ${ℝ}^{2}.$ For example, Figure 5.70 shows a region $G$ in the $uv\text{-plane}$ transformed into a region $R$ in the $xy\text{-plane}$ by the change of variables $x=g(u,v)$ and $y=h(u,v),$ or sometimes we write $x=x(u,v)$ and $y=y(u,v).$ We shall typically assume that each of these functions has continuous first partial derivatives, which means ${g}_{u},{g}_{v},{h}_{u},$ and ${h}_{v}$ exist and are also continuous. The need for this requirement will become clear soon.

![The transformation of a region $G$ in the $uv\text{-plane}$ into a region $R$ in the $xy\text{-plane}.$](images/CNX_Calc_Figure_15_07_001.jpg)

> **Definition.** A transformation $T\text{:}\;G\to R,$ defined as $T(u,v)=(x,y),$ is said to be a *one-to-one transformation* if no two points map to the same image point.

To show that $T$ is a one-to-one transformation, we assume $T({u}_{1},{v}_{1})=T({u}_{2},{v}_{2})$ and show that as a consequence we obtain $({u}_{1},{v}_{1})=({u}_{2},{v}_{2}).$ If the transformation $T$ is one-to-one in the domain $G,$ then the inverse ${T}^{-1}$ exists with the domain $R$ such that ${T}^{-1}\circ T$ and $T\circ {T}^{-1}$ are identity functions.

Figure 5.70 shows the mapping $T(u,v)=(x,y)$ where $x$ and $y$ are related to $u$ and $v$ by the equations $x=g(u,v)$ and $y=h(u,v).$ The region $G$ is the domain of $T$ and the region $R$ is the range of $T,$ also known as the *image* of $G$ under the transformation $T.$

**Example 5.65.** *Determining How the Transformation Works.* Suppose a transformation $T$ is defined as $T(r,theta)=(x,y)$ where $x=r\;\cos  \;theta,y=r\;\sin  \;theta.$ Find the image of the polar rectangle $G=\{(r,theta)|0<r\le 1,0\le theta\le pi\text{/}2\}$ in the $rtheta\text{-plane}$ to a region $R$ in the $xy\text{-plane}\text{.}$ Show that $T$ is a one-to-one transformation in $G$ and find ${T}^{-1}(x,y).$

**Solution.** Since $r$ varies from 0 to 1 in the $rtheta\text{-plane},$ we have a circular disc of radius 0 to 1 in the $xy\text{-plane}\text{.}$ Because $theta$ varies from 0 to $pi\text{/2}$ in the $rtheta\text{-plane},$ we end up getting a quarter circle of radius $1$ in the first quadrant of the $xy\text{-plane}$ (Figure 5.71). Hence $R$ is a quarter circle bounded by ${x}^{2}+{y}^{2}=1$ in the first quadrant.

![A rectangle in the $rtheta\text{-plane}$ is mapped into a quarter circle in the $xy\text{-plane}\text{.}$](images/CNX_Calc_Figure_15_07_002.jpg)

In order to show that $T$ is a one-to-one transformation, assume $T({r}_{1},{theta}_{1})=T({r}_{2},{theta}_{2})$ and show as a consequence that $({r}_{1},{theta}_{1})=({r}_{2},{theta}_{2}).$ In this case, we have

$$\begin{matrix}T({r}_{1},{theta}_{1}) & = & T({r}_{2},{theta}_{2}),\\({x}_{1},{y}_{1}) & = & ({x}_{2},{y}_{2}),\\({r}_{1}\cos  \;{theta}_{1},{r}_{1}\sin  \;{theta}_{1}) & = & ({r}_{2}\cos  \;{theta}_{2},{r}_{2}\sin  \;{theta}_{2}),\\{r}_{1}\cos  \;{theta}_{1} & = & {r}_{2}\cos  \;{theta}_{2}\\{r}_{1}\sin  \;{theta}_{1} & = & {r}_{2}\sin  \;{theta}_{2}\end{matrix}$$

Dividing, we obtain

$$\begin{matrix}\frac{{r}_{1}\cos  \;{theta}_{1}}{{r}_{1}\sin  \;{theta}_{1}} & = & \frac{{r}_{2}\cos  \;{theta}_{2}}{{r}_{2}\sin  \;{theta}_{2}}\\\frac{\cos  \;{theta}_{1}}{\sin  \;{theta}_{1}} & = & \frac{\cos  \;{theta}_{2}}{\sin  \;{theta}_{2}}\\\cot  \;{theta}_{1} & = & \cot  \;{theta}_{2}\\{theta}_{1} & = & {theta}_{2}\end{matrix}$$

since the cotangent function is one-one function in the interval $0\le theta\le pi\text{/}2.$ Also, since $0<r\le 1,$ we have ${r}_{1}={r}_{2},{theta}_{1}={theta}_{2}.$ Therefore, $({r}_{1},{theta}_{1})=({r}_{2},{theta}_{2})$ and $T$ is a one-to-one transformation from $G$ into $R.$

To find ${T}^{-1}(x,y)$ solve for $r,theta$ in terms of $x,y.$ We already know that ${r}^{2}={x}^{2}+{y}^{2}$ and $\tan  \;theta=\frac{y}{x}.$ Thus ${T}^{-1}(x,y)=(r,theta)$ is defined as $r=\sqrt{{x}^{2}+{y}^{2}}$ and $theta={\tan  }^{-1}(\frac{y}{x}).$

**Example 5.66.** *Finding the Image under $T$.* Let the transformation $T$ be defined by $T(u,v)=(x,y)$ where $x={u}^{2}-{v}^{2}$ and $y=uv.$ Find the image of the triangle in the $uv\text{-plane}$ with vertices $(0,0),(0,1),$ and $(1,1).$

**Solution.** The triangle and its image are shown in Figure 5.72. To understand how the sides of the triangle transform, call the side that joins $(0,0)$ and $(0,1)$ side $A,$ the side that joins $(0,0)$ and $(1,1)$ side $B,$ and the side that joins $(1,1)$ and $(0,1)$ side $C.$

![A triangular region in the $uv\text{-plane}$ is transformed into an image in the $xy\text{-plane}\text{.}$](images/CNX_Calc_Figure_15_07_003.jpg)

For the side $A\text{:}\;u=0,0\le v\le 1$ transforms to $x=-{v}^{2},y=0$ so this is the side $A\prime$ that joins $(-1,0)$ and $(0,0).$

For the side $B\text{:}\;u=v,0\le u\le 1$ transforms to $x=0,y={u}^{2}$ so this is the side ${B}^{\prime }$ that joins $(0,0)$ and $(0,1).$

For the side $C\text{:}\;0\le u\le 1,v=1$ transforms to $x={u}^{2}-1,y=u$ (hence $x={y}^{2}-1)$ so this is the side ${C}^{\prime }$ that makes the upper half of the parabolic arc joining $(-1,0)$ and $(0,1).$

All the points in the entire region of the triangle in the $uv\text{-plane}$ are mapped inside the parabolic region in the $xy\text{-plane}\text{.}$

**Checkpoint 5.43.** Let a transformation $T$ be defined as $T(u,v)=(x,y)$ where $x=u+v,y=3v.$ Find the image of the rectangle $G=\{(u,v)\text{:}\;0\le u\le 1,0\le v\le 2\}$ from the $uv\text{-plane}$ after the transformation into a region $R$ in the $xy\text{-plane}\text{.}$ Show that $T$ is a one-to-one transformation and find ${T}^{-1}(x,y).$

**Solution.** ${T}^{-1}(x,y)=(u,v)$ where $u=\frac{3x-y}{3}$ and $v=\frac{y}{3}$

**Hint.** Follow the steps of Example 5.65.

### Jacobians

Recall that we mentioned near the beginning of this section that each of the component functions must have continuous first partial derivatives, which means that ${g}_{u},{g}_{v},{h}_{u},$ and ${h}_{v}$ exist and are also continuous. A transformation that has this property is called a ${C}^{1}$ transformation (here $C$ denotes continuous). Let $T(u,v)=(g(u,v),h(u,v)),$ where $x=g(u,v)$ and $y=h(u,v),$ be a one-to-one ${C}^{1}$ transformation. We want to see how it transforms a small rectangular region $S,$ $\Delta u$ units by $\Delta v$ units, in the $uv\text{-plane}$ (see the following figure).

![A small rectangle $S$ in the $uv\text{-plane}$ is transformed into a region $R$ in the $xy\text{-plane}\text{.}$](images/CNX_Calc_Figure_15_07_004.jpg)

Since $x=g(u,v)$ and $y=h(u,v),$ we have the position vector $\mathbf{r}(u,v)=g(u,v)\mathbf{i}+h(u,v)\mathbf{j}$ of the image of the point $(u,v).$ Suppose that $({u}_{0},{v}_{0})$ is the coordinate of the point at the lower left corner that mapped to $({x}_{0},{y}_{0})=T({u}_{0},{v}_{0}).$ The line $v={v}_{0}$ maps to the image curve with vector function $\text{r}(u,{v}_{0}),$ and the tangent vector at $({x}_{0},{y}_{0})$ to the image curve is

$${\mathbf{r}}_{u}={g}_{u}({u}_{0},{v}_{0})\mathbf{i}+{h}_{u}({u}_{0},{v}_{0})\mathbf{j}=\frac{\partial x}{\partial u}\mathbf{i}+\frac{\partial y}{\partial u}\mathbf{j}.$$

Similarly, the line $u={u}_{0}$ maps to the image curve with vector function $\mathbf{r}({u}_{0},v),$ and the tangent vector at $({x}_{0},{y}_{0})$ to the image curve is

$${\mathbf{r}}_{v}={g}_{v}({u}_{0},{v}_{0})\mathbf{i}+{h}_{v}({u}_{0},{v}_{0})\mathbf{j}=\frac{\partial x}{\partial v}\mathbf{i}+\frac{\partial y}{\partial v}\mathbf{j}.$$

Now, note that

$${\mathbf{r}}_{u}=\lim_{\Delta u\to 0}\frac{\mathbf{r}({u}_{0}+\Delta u,{v}_{0})-\mathbf{r}({u}_{0},{v}_{0})}{\Delta u}\;\text{so}\;\mathbf{r}({u}_{0}+\Delta u,{v}_{0})-\mathbf{r}({u}_{0},{v}_{0})\approx \Delta u{\mathbf{r}}_{u}.$$

Similarly,

$${\mathbf{r}}_{v}=\lim_{\Delta v\to 0}\frac{\mathbf{r}({u}_{0},{v}_{0}+\Delta v)-\mathbf{r}({u}_{0},{v}_{0})}{\Delta v}\;\text{so}\;\mathbf{r}({u}_{0},{v}_{0}+\Delta v)-\mathbf{r}({u}_{0},{v}_{0})\approx \Delta v{\mathbf{r}}_{v}.$$

This allows us to estimate the area $\Delta A$ of the image $R$ by finding the area of the parallelogram formed by the sides $\Delta v{\mathbf{r}}_{v}$ and $\Delta u{\mathbf{r}}_{u}.$ By using the cross product of these two vectors by adding the **k** component as $0,$ the area $\Delta A$ of the image $R$ (refer to The Cross Product) is approximately $\mathbf{||\Delta {ur}_{u}\;\times \;\Delta {vr}_{v}||}=\mathbf{||{r}_{u}\;\times \;{r}_{v}||}\Delta u\Delta v.$ In determinant form, the cross product is

$${\mathbf{r}}_{u}\;\times \;{\mathbf{r}}_{v}=|\begin{matrix}\mathbf{i} &  & \mathbf{j} &  & \mathbf{k}\\\frac{\partial x}{\partial u} &  & \frac{\partial y}{\partial u} &  & 0\\\frac{\partial x}{\partial v} &  & \frac{\partial y}{\partial v} &  & 0\end{matrix}|=|\begin{matrix}\frac{\partial x}{\partial u} &  & \frac{\partial y}{\partial u}\\\frac{\partial x}{\partial v} &  & \frac{\partial y}{\partial v}\end{matrix}|\mathbf{k}=(\frac{\partial x}{\partial u}\;\frac{\partial y}{\partial v}-\frac{\partial x}{\partial v}\;\frac{\partial y}{\partial u})\mathbf{k}.$$

Since $\mathbf{||k||}=1,$ we have $\Delta A\approx \mathbf{||{r}_{u}\;\times \;{r}_{v}||}\Delta u\Delta v=(\frac{\partial x}{\partial u}\;\frac{\partial y}{\partial v}-\frac{\partial x}{\partial v}\;\frac{\partial y}{\partial u})\Delta u\Delta v.$

> **Definition.** The *Jacobian* of the ${C}^{1}$ transformation $T(u,v)=(g(u,v),h(u,v))$ is denoted by $J(u,v)$ and is defined by the $2\;\times \;2$ determinant
> $$J(u,v)=|\frac{\partial (x,y)}{\partial (u,v)}|=|\begin{matrix}\frac{\partial x}{\partial u} &  & \frac{\partial y}{\partial u}\\\frac{\partial x}{\partial v} &  & \frac{\partial y}{\partial v}\end{matrix}|=(\frac{\partial x}{\partial u}\;\frac{\partial y}{\partial v}-\frac{\partial x}{\partial v}\;\frac{\partial y}{\partial u}).$$

Using the definition, we have

$$\Delta A\approx J(u,v)\Delta u\Delta v=|\frac{\partial (x,y)}{\partial (u,v)}|\Delta u\Delta v.$$

Note that the Jacobian is frequently denoted simply by

$$J(u,v)=\frac{\partial (x,y)}{\partial (u,v)}.$$

Note also that

$$|\begin{matrix}\frac{\partial x}{\partial u} &  & \frac{\partial y}{\partial u}\\\frac{\partial x}{\partial v} &  & \frac{\partial y}{\partial v}\end{matrix}|=(\frac{\partial x}{\partial u}\;\frac{\partial y}{\partial v}-\frac{\partial x}{\partial v}\;\frac{\partial y}{\partial u})=|\begin{matrix}\frac{\partial x}{\partial u} &  & \frac{\partial x}{\partial v}\\\frac{\partial y}{\partial u} &  & \frac{\partial y}{\partial v}\end{matrix}|.$$

Hence the notation $J(u,v)=\frac{\partial (x,y)}{\partial (u,v)}$ suggests that we can write the Jacobian determinant with partials of $x$ in the first row and partials of $y$ in the second row.

**Example 5.67.** *Finding the Jacobian.* Find the Jacobian of the transformation given in Example 5.65.

**Solution.** The transformation in the example is $T(r,theta)=(r\;\cos  \;theta,r\;\sin  \;theta)$ where $x=r\;\cos  \;theta$ and $y=r\;\sin  \;theta.$ Thus the Jacobian is

$$\begin{matrix}J(r,theta) & =\frac{\partial (x,y)}{\partial (r,theta)}=|\begin{matrix}\frac{\partial x}{\partial r} &  & \frac{\partial x}{\partial theta}\\\frac{\partial y}{\partial r} &  & \frac{\partial y}{\partial theta}\end{matrix}|=|\begin{matrix}\cos  \;theta &  & -r\;\sin  \;theta\\\sin  \;theta &  & r\;\cos  \;theta\end{matrix}|\\ & =r\;{\cos  }^{2}theta+r\;{\sin  }^{2}theta=r({\cos  }^{2}theta+{\sin  }^{2}theta)=r.\end{matrix}$$

**Example 5.68.** *Finding the Jacobian.* Find the Jacobian of the transformation given in Example 5.66.

**Solution.** The transformation in the example is $T(u,v)=({u}^{2}-{v}^{2},uv)$ where $x={u}^{2}-{v}^{2}$ and $y=uv.$ Thus the Jacobian is

$$J(u,v)=\frac{\partial (x,y)}{\partial (u,v)}=|\begin{matrix}\frac{\partial x}{\partial u} &  & \frac{\partial x}{\partial v}\\\frac{\partial y}{\partial u} &  & \frac{\partial y}{\partial v}\end{matrix}|=|\begin{matrix}2u &  & -2v\\v &  & u\end{matrix}|=2{u}^{2}+2{v}^{2}.$$

**Checkpoint 5.44.** Find the Jacobian of the transformation: $T(u,v)=(u+v,2v).$

**Solution.** $J(u,v)=\frac{\partial (x,y)}{\partial (u,v)}=|\begin{matrix}\frac{\partial x}{\partial u} &  & \frac{\partial x}{\partial v}\\\frac{\partial y}{\partial u} &  & \frac{\partial y}{\partial v}\end{matrix}|=|\begin{matrix}1 &  & 1\\0 &  & 2\end{matrix}|=2$

**Hint.** Follow the steps in the previous two examples.

### Change of Variables for Double Integrals

We have already seen that, under the change of variables $T(u,v)=(x,y)$ where $x=g(u,v)$ and $y=h(u,v),$ a small region $\Delta A$ in the $xy\text{-plane}$ is related to the area formed by the product $\Delta u\Delta v$ in the $uv\text{-plane}$ by the approximation

$$\Delta A\approx J(u,v)\Delta u,\Delta v.$$

Now let’s go back to the definition of double integral for a minute:

$$\iint_{R}f(x,y)dA=\lim_{m,n\to \infty }\sum_{i=1}^{m}\sum_{j=1}^{n}f({x}_{ij},{y}_{ij})\Delta A.$$

Referring to Figure 5.74, observe that we divided the region $S$ in the $uv\text{-plane}$ into small subrectangles ${S}_{ij}$ and we let the subrectangles ${R}_{ij}$ in the $xy\text{-plane}$ be the images of ${S}_{ij}$ under the transformation $T(u,v)=(x,y).$

![The subrectangles ${S}_{ij}$ in the $uv\text{-plane}$ transform into subrectangles ${R}_{ij}$ in the $xy\text{-plane}\text{.}$](images/CNX_Calc_Figure_15_07_005.jpg)

Then the double integral becomes

$$\iint_{R}f(x,y)dA=\lim_{m,n\to \infty }\sum_{i=1}^{m}\sum_{j=1}^{n}f({x}_{ij},{y}_{ij})\Delta A=\lim_{m,n\to \infty }\sum_{i=1}^{m}\sum_{j=1}^{n}f(g({u}_{ij},{v}_{ij}),h({u}_{ij},{v}_{ij}))|J({u}_{ij},{v}_{ij})|\Delta u\Delta v.$$

Notice this is exactly the double Riemann sum for the integral

$$\iint_{S}f(g(u,v),h(u,v))|\frac{\partial (x,y)}{\partial (u,v)}|du\;dv.$$

> **Change of Variables for Double Integrals.** Let $T(u,v)=(x,y)$ where $x=g(u,v)$ and $y=h(u,v)$ be a one-to-one ${C}^{1}$ transformation, with a nonzero Jacobian on the interior of the region $S$ in the $uv\text{-plane;}$ it maps $S$ into the region $R$ in the $xy\text{-plane}\text{.}$ If $f$ is continuous on $R,$ then
> $$\iint_{R}f(x,y)dA=\iint_{S}f(g(u,v),h(u,v))|\frac{\partial (x,y)}{\partial (u,v)}|du\;dv.$$

With this theorem for double integrals, we can change the variables from $(x,y)$ to $(u,v)$ in a double integral simply by replacing

$$dA=dx\;dy=|\frac{\partial (x,y)}{\partial (u,v)}|du\;dv$$

when we use the substitutions $x=g(u,v)$ and $y=h(u,v)$ and then change the limits of integration accordingly. This change of variables often makes any computations much simpler.

**Example 5.69.** *Changing Variables from Rectangular to Polar Coordinates.* Consider the integral

$$\int_{0}^{2}\;\int_{0}^{\sqrt{2x-{x}^{2}}}\sqrt{{x}^{2}+{y}^{2}}\;dy\;dx.$$

Use the change of variables $x=r\;\cos  \;theta$ and $y=r\;\sin  \;theta,$ and find the resulting integral.

**Solution.** First we need to find the region of integration. This region is bounded below by $y=0$ and above by $y=\sqrt{2x-{x}^{2}}$ (see the following figure).

![Changing a region from rectangular to polar coordinates.](images/CNX_Calc_Figure_15_07_006.jpg)

Squaring and collecting terms, we find that the region is the upper half of the circle ${x}^{2}+{y}^{2}-2x=0,$ that is, ${y}^{2}+{(x-1)}^{2}=1.$ In polar coordinates, the circle is $r=2\;\cos  \;theta$ so the region of integration in polar coordinates is bounded by $0\le r\le 2 \cos  \;theta$ and $0\le theta\le \frac{pi}{2}.$

The Jacobian is $J(r,theta)=r,$ as shown in Example 5.67. Since $r\ge 0,$ we have $|J(r,theta)|=r.$

The integrand $\sqrt{{x}^{2}+{y}^{2}}$ changes to $r$ in polar coordinates, so the double iterated integral is

$$\int_{0}^{2}\;\int_{0}^{\sqrt{2x-{x}^{2}}}\sqrt{{x}^{2}+{y}^{2}}dy\;dx=\int_{0}^{pi\text{/}2}\;\int_{0}^{2\;\cos  \;theta}r|J(r,theta)|dr\;dtheta=\int_{0}^{pi\text{/}2}\;\int_{0}^{2\;\cos  \;theta}{r}^{2}dr\;dtheta.$$

**Checkpoint 5.45.** Considering the integral $\int_{0}^{1}\;\int_{0}^{\sqrt{1-{x}^{2}}}({x}^{2}+{y}^{2})dy\;dx,$ use the change of variables $x=r\;\cos  \;theta$ and $y=r\;\sin  \;theta,$ and find the resulting integral.

**Solution.** $\int_{0}^{pi\text{/}2}\;\int_{0}^{1}{r}^{3}dr\;dtheta$

**Hint.** Follow the steps in the previous example.

Notice in the next example that the region over which we are to integrate may suggest a suitable transformation for the integration. This is a common and important situation.

**Example 5.70.** *Changing Variables.* Consider the integral $\iint_{R}(x-y)dy\;dx,$ where $R$ is the parallelogram joining the points $(1,2),$ $(3,4),(4,3),$ and $(6,5)$ (Figure 5.76). Make appropriate changes of variables, and write the resulting integral.

![The region of integration for the given integral.](images/CNX_Calc_Figure_15_07_007.jpg)

**Solution.** First, we need to understand the region over which we are to integrate. The sides of the parallelogram are $x-y+1=0,x-y-1=0,$ $x-3y+5=0,\text{and}\;x-3y+9=0$ (Figure 5.77). Another way to look at them is $x-y=-1,x-y=1,$ $x-3y=-5,$ and $x-3y=-9.$

Clearly the parallelogram is bounded by the lines $y=x+1,y=x-1,y=\frac{1}{3}(x+5),$ and $y=\frac{1}{3}(x+9).$

Notice that if we were to make $u=x-y$ and $v=x-3y,$ then the limits on the integral would be $-1\le u\le 1$ and $-9\le v\le -5.$

To solve for $x$ and $y,$ we multiply the first equation by $3$ and subtract the second equation, $3u-v=(3x-3y)-(x-3y)=2x.$ Then we have $x=\frac{3u-v}{2}.$ Moreover, if we simply subtract the second equation from the first, we get $u-v=(x-y)-(x-3y)=2y$ and $y=\frac{u-v}{2}.$

![A parallelogram in the $xy\text{-plane}$ that we want to transform by a change in variables.](images/CNX_Calc_Figure_15_07_008.jpg)

Thus, we can choose the transformation

$$T(u,v)=(\frac{3u-v}{2},\frac{u-v}{2})$$

and compute the Jacobian $J(u,v).$ We have

$$J(u,v)=\frac{\partial (x,y)}{\partial (u,v)}=|\begin{matrix}\frac{\partial x}{\partial u} &  & \frac{\partial x}{\partial v}\\\frac{\partial y}{\partial u} &  & \frac{\partial y}{\partial v}\end{matrix}|=|\begin{matrix}3\text{/}2 &  & -1\text{/}2\\1\text{/}2 &  & -1\text{/}2\end{matrix}|=-\frac{3}{4}+\frac{1}{4}=-\frac{1}{2}.$$

Therefore, $|J(u,v)|=\frac{1}{2}.$ Also, the original integrand becomes

$$x-y=\frac{1}{2}[3u-v-u+v]=\frac{1}{2}[3u-u]=\frac{1}{2}[2u]=u.$$

Therefore, by the use of the transformation $T,$ the integral changes to

$$\iint_{R}(x-y)dy\;dx=\int_{-9}^{-5}\;\int_{-1}^{1}J(u,v)u\;du\;dv=\int_{-9}^{-5}\;\int_{-1}^{1}(\frac{1}{2})u\;du\;dv,$$

which is much simpler to compute. In fact, it is easily found to be zero. And this is just one example of why we transform integrals like this.

**Checkpoint 5.46.** Make appropriate changes of variables in the integral $\iint_{R}\frac{4}{{(x-y)}^{2}}dy\;dx,$ where $R$ is the trapezoid bounded by the lines $x-y=2,x-y=4,x=0,\text{and}\;y=0.$ Write the resulting integral.

**Solution.** $x=\frac{1}{2}(v+u)$ and $y=\frac{1}{2}(v-u)$ and $\int_{2}^{4}\;\int_{-u}^{u}\frac{4}{{u}^{2}}(\frac{1}{2})dv\;du.$

**Hint.** Follow the steps in the previous example.

We are ready to give a problem-solving strategy for change of variables.

> **Change of Variables.**
> 1. Sketch the region given by the problem in the $xy\text{-plane}$ and then write the equations of the curves that form the boundary.
> 2. Depending on the region or the integrand, choose the transformations $x=g(u,v)$ and $y=h(u,v).$
> 3. Determine the new limits of integration in the $uv\text{-plane}\text{.}$
> 4. Find the Jacobian $J(u,v).$
> 5. In the integrand, replace the variables to obtain the new integrand.
> 6. Replace $dy\;dx$ or $dx\;dy,$ whichever occurs, by $J(u,v)du\;dv.$

In the next example, we find a substitution that makes the integrand much simpler to compute.

**Example 5.71.** *Evaluating an Integral.* Using the change of variables $u=x-y$ and $v=x+y,$ evaluate the integral

$$\iint_{R}(x-y){e}^{{x}^{2}-{y}^{2}}dA,$$

where $R$ is the region bounded by the lines $x+y=1$ and $x+y=3$ and the curves ${x}^{2}-{y}^{2}=-1$ and ${x}^{2}-{y}^{2}=1$ (see the first region in Figure 5.78).

**Solution.** As before, first find the region $R$ and picture the transformation so it becomes easier to obtain the limits of integration after the transformations are made (Figure 5.78).

![Transforming the region $R$ into the region $S$ to simplify the computation of an integral.](images/CNX_Calc_Figure_15_07_009.jpg)

Given $u=x-y$ and $v=x+y,$ we have $x=\frac{u+v}{2}$ and $y=\frac{v-u}{2}$ and hence the transformation to use is $T(u,v)=(\frac{u+v}{2},\frac{v-u}{2}).$ The lines $x+y=1$ and $x+y=3$ become $v=1$ and $v=3,$ respectively. The curves ${x}^{2}-{y}^{2}=1$ and ${x}^{2}-{y}^{2}=-1$ become $uv=1$ and $uv=-1,$ respectively.

Thus we can describe the region $S$ (see the second region Figure 5.78) as

$$S=\{(u,v)|1\le v\le 3,\frac{-1}{v}\le u\le \frac{1}{v}\}.$$

The Jacobian for this transformation is

$$J(u,v)=\frac{\partial (x,y)}{\partial (u,v)}=|\begin{matrix}\frac{\partial x}{\partial u} &  & \frac{\partial x}{\partial v}\\\frac{\partial y}{\partial u} &  & \frac{\partial y}{\partial v}\end{matrix}|=|\begin{matrix}1\text{/}2 &  & -1\text{/}2\\1\text{/}2 &  & 1\text{/}2\end{matrix}|=\frac{1}{2}.$$

Therefore, by using the transformation $T,$ the integral changes to

$$\iint_{R}(x-y){e}^{{x}^{2}-{y}^{2}}dA=\frac{1}{2}\int_{1}^{3}\;\int_{-1\text{/}v}^{1\text{/}v}u{e}^{uv}du\;dv.$$

Doing the evaluation, we have

$$\frac{1}{2}\int_{1}^{3}\;\int_{-1\text{/}v}^{1\text{/}v}u{e}^{uv}du\;dv=\frac{2}{3e}\approx 0.245.$$

**Checkpoint 5.47.** Using the substitutions $x=v$ and $y=\sqrt{u+v},$ evaluate the integral $\iint_{R}y\;\sin  ({y}^{2}-x)dA$ where $R$ is the region bounded by the lines $y=\sqrt{x},x=2,\text{and}\;y=0.$

**Solution.** $\frac{1}{2}(\sin  \;2-2)$

**Hint.** Sketch a picture and find the limits of integration.

### Change of Variables for Triple Integrals

Changing variables in triple integrals works in exactly the same way. Cylindrical and spherical coordinate substitutions are special cases of this method, which we demonstrate here.

Suppose that $G$ is a region in $uvw\text{-space}$ and is mapped to $D$ in $xyz\text{-space}$ (Figure 5.79) by a one-to-one ${C}^{1}$ transformation $T(u,v,w)=(x,y,z)$ where $x=g(u,v,w),$ $y=h(u,v,w),$ and $z=k(u,v,w).$

![A region $G$ in $uvw\text{-space}$ mapped to a region $D$ in $xyz\text{-space}.$](images/CNX_Calc_Figure_15_07_010.jpg)

Then any function $F(x,y,z)$ defined on $D$ can be thought of as another function $H(u,v,w)$ that is defined on $G\text{:}$

$$F(x,y,z)=F(g(u,v,w),h(u,v,w),k(u,v,w))=H(u,v,w).$$

Now we need to define the Jacobian for three variables.

> **Definition.** The Jacobian determinant $J(u,v,w)$ in three variables is defined as follows:
> $$J(u,v,w)=|\begin{matrix}\frac{\partial x}{\partial u} &  & \frac{\partial y}{\partial u} &  & \frac{\partial z}{\partial u}\\\frac{\partial x}{\partial v} &  & \frac{\partial y}{\partial v} &  & \frac{\partial z}{\partial v}\\\frac{\partial x}{\partial w} &  & \frac{\partial y}{\partial w} &  & \frac{\partial z}{\partial w}\end{matrix}|.$$
> This is also the same as
> $$J(u,v,w)=|\begin{matrix}\frac{\partial x}{\partial u} &  & \frac{\partial x}{\partial v} &  & \frac{\partial x}{\partial w}\\\frac{\partial y}{\partial u} &  & \frac{\partial y}{\partial v} &  & \frac{\partial y}{\partial w}\\\frac{\partial z}{\partial u} &  & \frac{\partial z}{\partial v} &  & \frac{\partial z}{\partial w}\end{matrix}|.$$
> The Jacobian can also be simply denoted as $\frac{\partial (x,y,z)}{\partial (u,v,w)}.$

With the transformations and the Jacobian for three variables, we are ready to establish the theorem that describes change of variables for triple integrals.

> **Change of Variables for Triple Integrals.** Let $T(u,v,w)=(x,y,z)$ where $x=g(u,v,w),y=h(u,v,w),$ and $z=k(u,v,w),$ be a one-to-one ${C}^{1}$ transformation, with a nonzero Jacobian, that maps the region $G$ in the $uvw\text{-space}$ into the region $R$ in the $xyz\text{-space}\text{.}$ As in the two-dimensional case, if $F$ is continuous on $R,$ then
> $$\begin{matrix}\iiint_{R}F(x,y,z)dV & =\iiint_{G}F(g(u,v,w),h(u,v,w),k(u,v,w))|\frac{\partial (x,y,z)}{\partial (u,v,w)}|du\;dv\;dw\\ & =\iiint_{G}H(u,v,w)|J(u,v,w)|du\;dv\;dw.\end{matrix}$$

Let us now see how changes in triple integrals for cylindrical and spherical coordinates are affected by this theorem. We expect to obtain the same formulas as in Triple Integrals in Cylindrical and Spherical Coordinates.

**Example 5.72.** *Obtaining Formulas in Triple Integrals for Cylindrical and Spherical Coordinates.* Derive the formula in triple integrals for

1. cylindrical and
2. spherical coordinates.

**Solution.** 1. For cylindrical coordinates, the transformation is $T(r,theta,z)=(x,y,z)$ from the Cartesian $rthetaz\text{-plane}$ to the Cartesian $xyz\text{-plane}$ (Figure 5.80). Here $x=r\;\cos  \;theta,$ $y=r\;\sin  \;theta,$ and $z=z.$ The Jacobian for the transformation is
  $$\begin{matrix}J(r,theta,z) & =\frac{\partial (x,y,z)}{\partial (r,theta,z)}=|\begin{matrix}\frac{\partial x}{\partial r} &  & \frac{\partial x}{\partial theta} &  & \frac{\partial x}{\partial z}\\\frac{\partial y}{\partial r} &  & \frac{\partial y}{\partial theta} &  & \frac{\partial y}{\partial z}\\\frac{\partial z}{\partial r} &  & \frac{\partial z}{\partial theta} &  & \frac{\partial z}{\partial z}\end{matrix}|\\ & =|\begin{matrix}\cos  \;theta &  & -r\;\sin  \;theta &  & 0\\\sin  \;theta &  & r\;\cos  \;theta &  & 0\\0 &  & 0 &  & 1\end{matrix}|=r\;{\cos  }^{2}theta+r\;{\sin  }^{2}theta=r({\cos  }^{2}theta+{\sin  }^{2}theta)=r.\end{matrix}$$
  We know that $r\ge 0,$ so $|J(r,theta,z)|=r.$ Then the triple integral is
  $$\iiint_{D}f(x,y,z)dV=\iiint_{G}f(r\;\cos  \;theta,r\;\sin  \;theta,z)r\;dr\;dtheta\;dz.$$
  images/CNX_Calc_Figure_15_07_011.jpg
2. For spherical coordinates, the transformation is $T(rho,theta,phi)=(x,y,z)$ from the Cartesian $pthetaphi\text{-plane}$ to the Cartesian $xyz\text{-plane}$ (Figure 5.81). Here $x=rho\;\sin  \;phi\;\cos  \;theta,$ $y=rho\;\sin  \;phi\;\sin  \;theta,$ and $z=rho\;\cos  \;phi.$ The Jacobian for the transformation is
  $$J(rho,theta,phi)=\frac{\partial (x,y,z)}{\partial (rho,theta,phi)}=|\begin{matrix}\frac{\partial x}{\partial rho} &  & \frac{\partial x}{\partial theta} &  & \frac{\partial x}{\partial phi}\\\frac{\partial y}{\partial rho} &  & \frac{\partial y}{\partial theta} &  & \frac{\partial y}{\partial phi}\\\frac{\partial z}{\partial rho} &  & \frac{\partial z}{\partial theta} &  & \frac{\partial z}{\partial phi}\end{matrix}|=|\begin{matrix}\sin  \;phi\;\cos  \;theta &  & rho\;\sin  \;phi\;\sin  \;theta &  & rho\;\cos  \;phi\;\cos  \;theta\\\sin  \;phi\;\sin  \;theta &  & rho\;\sin  \;phi\;\cos  \;theta &  & rho\;\cos  \;phi\;\sin  \;theta\\\cos  \;varphi &  & 0 &  & -rho\;\sin  \;phi\end{matrix}|.$$
  Expanding the determinant with respect to the third row:
  $$\begin{matrix}\\\\=\cos  \;phi|\begin{matrix}-rho\;\sin  \;phi\;\sin  \;theta &  & rho\;\cos  \;phi\;\cos  \;theta\\rho\;\sin  \;phi\;\sin  \;theta &  & rho\;\cos  \;phi\;\sin  \;theta\end{matrix}|-rho\;\sin  \;phi|\begin{matrix}\sin  \;phi\;\cos  \;theta &  & -rho\;\sin  \;phi\;\sin  \;theta\\\sin  \;phi\;\sin  \;theta &  & rho\;\sin  \;phi\;\cos  \;theta\end{matrix}|\\=\cos  \;phi(-{rho}^{2}\sin  \;phi\;\cos  \;phi\;{\sin  }^{2}theta-{rho}^{2}\sin  \;phi\;\cos  \;phi\;{\cos  }^{2}theta)\\\;-rho\;\sin  \;phi(rho\;{\sin  }^{2}phi\;{\cos  }^{2}theta+rho\;{\sin  }^{2}phi\;{\sin  }^{2}theta)\\=-{rho}^{2}\sin  \;phi\;{\cos  }^{2}phi({\sin  }^{2}theta+{\cos  }^{2}theta)-{rho}^{2}\sin  \;phi\;{\sin  }^{2}phi({\sin  }^{2}theta+{\cos  }^{2}theta)\\=-{rho}^{2}\sin  \;phi\;{\cos  }^{2}phi-{rho}^{2}\sin  \;phi\;{\sin  }^{2}phi\\=-{rho}^{2}\sin  \;phi({\cos  }^{2}phi+{\sin  }^{2}phi)=-{rho}^{2}\sin  \;phi.\end{matrix}$$
  Since $0\le phi\le pi,$ we must have $\sin  \;phi\ge 0.$ Thus $|J(rho,theta,phi)|=|-{rho}^{2}\sin  \;phi|={rho}^{2}\sin  \;phi.$
  images/CNX_Calc_Figure_15_07_012.jpg
  Then the triple integral becomes
  $$\iiint_{D}f(x,y,z)dV=\iiint_{G}f(rho\;\sin  \;phi\;\cos  \;theta,rho\;\sin  \;phi\;\sin  \;theta,rho\;\cos  \;phi){rho}^{2}\sin  \;phi\;drho\;dphi\;dtheta.$$

Let’s try another example with a different substitution.

**Example 5.73.** *Evaluating a Triple Integral with a Change of Variables.* Evaluate the triple integral

$$\int_{0}^{3}\;\int_{0}^{4}\;\int_{y\text{/}2}^{(y\text{/}2)+1}(x+\frac{z}{3})dx\;dy\;dz$$

in $xyz\text{-space}$ by using the transformation

$$u=(2x-y)\text{/}2,v=y\text{/}2,\text{and}\;w=z\text{/}3.$$

Then integrate over an appropriate region in $uvw\text{-space}\text{.}$

**Solution.** As before, some kind of sketch of the region $G$ in $xyz\text{-space}$ over which we have to perform the integration can help identify the region $D$ in $uvw\text{-space}$ (Figure 5.82). Clearly $G$ in $xyz\text{-space}$ is bounded by the planes $x=y\text{/}2,x=(y\text{/}2)+1,y=0,$ $y=4,$ $z=0,\text{and}\;z=4.$ We also know that we have to use $u=(2x-y)\text{/}2,v=y\text{/}2,\text{and}\;w=z\text{/}3$ for the transformations. We need to solve for $x,y,\text{and}\;z.$ Here we find that $x=u+v,$ $y=2v,$ and $z=3w.$

Using elementary algebra, we can find the corresponding surfaces for the region $G$ and the limits of integration in $uvw\text{-space}\text{.}$ It is convenient to list these equations in a table.

| $xyz$ $D$ | $uvw$ $G$ | $uvw$ |
|---|---|---|
| $x=y\text{/}2$ | $u+v=2v\text{/}2=v$ | $u=0$ |
| $x=y\text{/}2$ | $u+v=(2v\text{/}2)+1=v+1$ | $u=1$ |
| $y=0$ | $2v=0$ | $v=0$ |
| $y=4$ | $2v=4$ | $v=2$ |
| $z=0$ | $3w=0$ | $w=0$ |
| $z=3$ | $3w=3$ | $w=1$ |

![The region $G$ in $uvw\text{-space}$ is transformed to region $D$ in $xyz\text{-space}\text{.}$](images/CNX_Calc_Figure_15_07_013.jpg)

Now we can calculate the Jacobian for the transformation:

$$J(u,v,w)=|\begin{matrix}\frac{\partial x}{\partial u} &  & \frac{\partial x}{\partial v} &  & \frac{\partial x}{\partial w}\\\frac{\partial y}{\partial u} &  & \frac{\partial y}{\partial v} &  & \frac{\partial y}{\partial w}\\\frac{\partial z}{\partial u} &  & \frac{\partial z}{\partial v} &  & \frac{\partial z}{\partial w}\end{matrix}|=|\begin{matrix}1 &  & 1 &  & 0\\0 &  & 2 &  & 0\\0 &  & 0 &  & 3\end{matrix}|=6.$$

The function to be integrated becomes

$$f(x,y,z)=x+\frac{z}{3}=u+v+\frac{3w}{3}=u+v+w.$$

We are now ready to put everything together and complete the problem.

$$\begin{matrix}\\\\\\\\\;\int_{0}^{3}\;\int_{0}^{4}\;\int_{y\text{/}2}^{(y\text{/}2)+1}(x+\frac{z}{3})dx\;dy\;dz\\\\=\int_{0}^{1}\;\int_{0}^{2}\;\int_{0}^{1}(u+v+w)|J(u,v,w)|du\;dv\;dw=\int_{0}^{1}\;\int_{0}^{2}\;\int_{0}^{1}(u+v+w)|6|du\;dv\;dw\\=6\int_{0}^{1}\;\int_{0}^{2}\;\int_{0}^{1}(u+v+w)du\;dv\;dw=6{\int_{0}^{1}\;\int_{0}^{2}[\frac{{u}^{2}}{2}+vu+wu]}_{0}^{1}dv\;dw\\=6\int_{0}^{1}\;\int_{0}^{2}(\frac{1}{2}+v+w)dv\;dw=6{\int_{0}^{1}[\frac{1}{2}v+\frac{{v}^{2}}{2}+wv]}_{0}^{2}dw\\=6\int_{0}^{1}(3+2w)dw=6{[3w+{w}^{2}]}_{0}^{1}=24.\end{matrix}$$

**Checkpoint 5.48.** Let $D$ be the region in $xyz\text{-space}$ defined by $1\le x\le 2,0\le xy\le 2,\text{and}\;0\le z\le 1.$

Evaluate $\iiint_{D}({x}^{2}y+3xyz)dx\;dy\;dz$ by using the transformation $u=x,v=xy,$ and $w=3z.$

**Solution.** $\int_{0}^{3}\;\int_{0}^{2}\;\int_{1}^{2}(\frac{v}{3}+\frac{vw}{3u})du\;dv\;dw=2+\ln  \;8$

**Hint.** Make a table for each surface of the regions and decide on the limits, as shown in the example.

### Key Concepts

- A transformation $T$ is a function that transforms a region $G$ in one plane (space) into a region $R$ in another plane (space) by a change of variables.
- A transformation $T:G\to R$ defined as $T(u,v)=(x,y)$ $(\text{or}\;T(u,v,w)=(x,y,z))$ is said to be a one-to-one transformation if no two points map to the same image point.
- If $f$ is continuous on $R,$ then $\iint_{R}f(x,y)dA=\iint_{S}f(g(u,v),h(u,v))|\frac{\partial (x,y)}{\partial (u,v)}|du\;dv.$
- If $F$ is continuous on $R,$ then
  $$\begin{matrix}\iiint_{R}F(x,y,z)dV & =\iiint_{G}F(g(u,v,w),h(u,v,w),k(u,v,w))|\frac{\partial (x,y,z)}{\partial (u,v,w)}|du\;dv\;dw\\ & =\iiint_{G}H(u,v,w)|J(u,v,w)|du\;dv\;dw.\end{matrix}$$

### Exercises

In the following exercises, the function $T:S\to R,T(u,v)=(x,y)$ on the region $S=\{(u,v)|0\le u\le 1,0\le v\le 1\}$ bounded by the unit square is given, where $R\subset {ℝ}^{2}$ is the image of $S$ under $T.$

1. Justify that the function $T$ is a ${C}^{1}$ transformation.
2. Find the images of the vertices of the unit square $S$ through the function $T.$
3. Determine the image $R$ of the unit square $S$ and graph it.

**1.** $x=2u,y=3v$

**2.** $x=\frac{u}{2},y=\frac{v}{3}$

**Solution.** a. $T(u,v)=(g(u,v),h(u,v)),x=g(u,v)=\frac{u}{2}$ and $y=h(u,v)=\frac{v}{3}.$ The functions $g$ and $h$ are continuous and differentiable, and the partial derivatives ${g}_{u}(u,v)=\frac{1}{2},$ ${g}_{v}(u,v)=0,{h}_{u}(u,v)=0\;\text{and}\;{h}_{v}(u,v)=\frac{1}{3}$ are continuous on $S;$ b. $T(0,0)=(0,0),$ $T(1,0)=(\frac{1}{2},0),T(0,1)=(0,\frac{1}{3}),$ and $T(1,1)=(\frac{1}{2},\frac{1}{3});$ c. $R$ is the rectangle of vertices $(0,0),(\frac{1}{2},0),(\frac{1}{2},\frac{1}{3}),\text{and}\;(0,\frac{1}{3})$ in the $xy\text{-plane;}$ the following figure.

![A rectangle with one corner at the origin, horizontal length 0.5, and vertical height 0.34.](images/CNX_Calc_Figure_15_07_202.jpg)

**3.** $x=u-v,y=u+v$

**4.** $x=2u-v,y=u+2v$

**Solution.** a. $T(u,v)=(g(u,v),h(u,v)),x=g(u,v)=2u-v,$ and $y=h(u,v)=u+2v.$ The functions $g$ and $h$ are continuous and differentiable, and the partial derivatives ${g}_{u}(u,v)=2,$ ${g}_{v}(u,v)=-1,$ ${h}_{u}(u,v)=1,$ and ${h}_{v}(u,v)=2$ are continuous on $S;$ b. $T(0,0)=(0,0),$ $T(1,0)=(2,1),$ $T(0,1)=(-1,2),$ and $T(1,1)=(1,3);$ c. $R$ is the sqaure of vertices $(0,0),(2,1),(1,3),\text{and}\;(-1,2)$ in the $xy\text{-plane;}$ see the following figure.

![A square of side length square root of 5 with one corner at the origin and another at (2, 1).](images/CNX_Calc_Figure_15_07_204.jpg)

**5.** $x={u}^{2},y={v}^{2}$

**6.** $x={u}^{3},y={v}^{3}$

**Solution.** a. $T(u,v)=(g(u,v),h(u,v)),x=g(u,v)={u}^{3},$ and $y=h(u,v)={v}^{3}.$ The functions $g$ and $h$ are continuous and differentiable, and the partial derivatives ${g}_{u}(u,v)=3{u}^{2},$ ${g}_{v}(u,v)=0,$ ${h}_{u}(u,v)=0,$ and ${h}_{v}(u,v)=3{v}^{2}$ are continuous on $S;$ b. $T(0,0)=(0,0),$ $T(1,0)=(1,0),$ $T(0,1)=(0,1),$ and $T(1,1)=(1,1);$ c. $R$ is the unit square in the $xy\text{-plane;}$ see the following figure.

![A Cartesian coordinate graph with axes ranging from 0 to 1 on both x (horizontal) and y (vertical) axes, displaying an empty plot area with no data or functions presented.](images/CNX_Calc_Figure_15_07_205.jpg)

In the following exercises, determine whether the transformations $T:S\to R$ are one-to-one or not.

**7.** $x={u}^{2},y={v}^{2},\text{where}\;S$ is the rectangle of vertices $(-1,0),(1,0),(1,1),\text{and}\;(-1,1).$

**8.** $x={u}^{4},y={u}^{2}+v,\text{where}\;S$ is the triangle of vertices $(-2,0),(2,0),\text{and}\;(0,2).$

**Solution.** $T$ is not one-to-one: two points of $S$ have the same image. Indeed, $T(-2,0)=T(2,0)=(16,4).$

**9.** $x=2u,y=3v,\text{where}\;S$ is the square of vertices $(-1,1),(-1,-1),(1,-1),\text{and}\;(1,1).$

**10.** $T(u,v)=(2u-v,u),$ where $S$ is the triangle of vertices $(-1,1),(-1,-1),\text{and}\;(1,-1).$

**Solution.** $T$ is one-to-one: We argue by contradiction. $T({u}_{1},{v}_{1})=T({u}_{2},{v}_{2})$ implies $2{u}_{1}-{v}_{1}=2{u}_{2}-{v}_{2}$ and ${u}_{1}={u}_{2}.$ Thus, ${u}_{1}={u}_{2}$ and ${v}_{1}={v}_{2}.$

**11.** $x=u+v+w,y=u+v,z=w,$ where $S=R={ℝ}^{3}.$

**12.** $x={u}^{2}+v+w,y={u}^{2}+v,z=w,$ where $S=R={ℝ}^{3}.$

**Solution.** $T$ is not one-to-one: $T(1,v,w)=(-1,v,w)$

In the following exercises, the transformations $T:S\to R$ are one-to-one. Find their related inverse transformations ${T}^{-1}:R\to S.$

**13.** $x=4u,y=5v,$ where $S=R={ℝ}^{2}.$

**14.** $x=u+2v,y=-u+v,$ where $S=R={ℝ}^{2}.$

**Solution.** $u=\frac{x-2y}{3},v=\frac{x+y}{3}$

**15.** $x={e}^{2u+v},y={e}^{u-v},$ where $S={ℝ}^{2}$ and $R=\{(x,y)|x>0,y>0\}$

**16.** $x=\ln  \;u,y=\ln  (uv),$ where $S=\{(u,v)|u>0,v>0\}$ and $R={ℝ}^{2}.$

**Solution.** $u={e}^{x},v={e}^{-x+y}$

**17.** $x=u+v+w,y=3v,z=2w,$ where $S=R={ℝ}^{3}.$

**18.** $x=u+v,y=v+w,z=u+w,$ where $S=R={ℝ}^{3}.$

**Solution.** $u=\frac{x-y+z}{2},v=\frac{x+y-z}{2},w=\frac{-x+y+z}{2}$

In the following exercises, the transformation $T:S\to R,T(u,v)=(x,y)$ and the region $R\subset {ℝ}^{2}$ are given. Find the region $S\subset {ℝ}^{2}.$

**19.** $x=au,y=bv,R=\{(x,y)|{x}^{2}+{y}^{2}\le {a}^{2}{b}^{2}\},$ where $a,b>0$

**20.** $x=au,y=bv,R=\{(x,y)|\frac{{x}^{2}}{{a}^{2}}+\frac{{y}^{2}}{{b}^{2}}\le 1\},$ where $a,b>0$

**Solution.** $S=\{(u,v)|{u}^{2}+{v}^{2}\le 1\}$

**21.** $x=\frac{u}{a},y=\frac{v}{b},z=\frac{w}{c},$ $R=\{(x,y)|{x}^{2}+{y}^{2}+{z}^{2}\le 1\},$ where $a,b,c>0$

**22.** $x=au,y=bv,z=cw,R=\{(x,y)|\frac{{x}^{2}}{{a}^{2}}-\frac{{y}^{2}}{{b}^{2}}-\frac{{z}^{2}}{{c}^{2}}\le 1,z>0\},$ where $a,b,c>0$

**Solution.** $R=\{(u,v,w)|{u}^{2}-{v}^{2}-{w}^{2}\le 1,w>0\}$

In the following exercises, find the Jacobian $J$ of the transformation.

**23.** $x=u+2v,y=-u+v$

**24.** $x=\frac{{u}^{3}}{2},y=\frac{v}{{u}^{2}}$

**Solution.** $\frac{3}{2}$

**25.** $x={e}^{2u-v},y={e}^{u+v}$

**26.** $x=u{e}^{v},y={e}^{-v}$

**Solution.** $-1$

**27.** $x=u\;\cos  ({e}^{v}),y=u\;\sin  ({e}^{v})$

**28.** $x=v\;\sin  ({u}^{2}),y=v\;\cos  ({u}^{2})$

**Solution.** $2uv$

**29.** $x=u\;\cosh  \;v,y=u\;\sinh  \;v,z=w$

**30.** $x=v\;\cosh  (\frac{1}{u}),y=v\;\sinh  (\frac{1}{u}),z=u+{w}^{2}$

**Solution.** $\frac{2vw}{{u}^{2}}\text{or}\frac{2w\left( u+{w}^{2} \right)}{{u}^{2}}$

**31.** $x=u+v,y=v+w,z=u$

**32.** $x=u-v,y=u+v,z=u+v+w$

**Solution.** $2$

**33.** The triangular region $R$ with the vertices $(0,0),(1,1),\text{and}\;(1,2)$ is shown in the following figure.

![A triangle with corners at the origin, (1, 1), and (1, 2).](images/CNX_Calc_Figure_15_07_206.jpg)

1. Find a transformation $T:S\to R,$ $T(u,v)=(x,y)=(au+bv,cu+dv),$ where $a,b,c,$ and $d$ are real numbers with $ad-bc\ne 0$ such that ${T}^{-1}(0,0)=(0,0),{T}^{-1}(1,1)=(1,0),$ and ${T}^{-1}(1,2)=(0,1).$
2. Use the transformation $T$ to find the area $A(R)$ of the region $R.$

**34.** The triangular region $R$ with the vertices $(0,0),(2,0),\text{and}\;(1,3)$ is shown in the following figure.

![A triangle with corners at the origin, (2, 0), and (1, 3).](images/CNX_Calc_Figure_15_07_207.jpg)

1. Find a transformation $T:S\to R,$ $T(u,v)=(x,y)=(au+bv,cu+dv),$ where $a,b,c$ and $d$ are real numbers with $ad-bc\ne 0$ such that ${T}^{-1}(0,0)=(0,0),$ ${T}^{-1}(2,0)=(1,0),$ and ${T}^{-1}(1,3)=(0,1).$
2. Use the transformation $T$ to find the area $A(R)$ of the region $R.$

**Solution.** a. $T(u,v)=(2u+v,3v);$ b. The area of $R$ is $A(R)=\int_{0}^{3}\;\int_{y\text{/}3}^{(6-y)\text{/}3}dx\;dy=\int_{0}^{1}\;\int_{0}^{1-u}|\frac{\partial (x,y)}{\partial (u,v)}|dv\;du=\int_{0}^{1}\;\int_{0}^{1-u}6dv\;du=3.$

In the following exercises, use the transformation $u=y-x,v=y,$ to evaluate the integrals on the parallelogram $R$ of vertices $(0,0),(1,0),(2,1),\text{and}\;(1,1)$ shown in the following figure.

![A rhombus with corners at the origin, (1, 0), (1, 1), and (2, 1).](images/CNX_Calc_Figure_15_07_208.jpg)

**35.** $\iint_{R}(y-x)dA$

**36.** $\iint_{R}({y}^{2}-xy)dA$

**Solution.** $-\frac{1}{4}$

In the following exercises, use the transformation $y-x=u,x+y=v$ to evaluate the integrals on the square $R$ determined by the lines $y=x,y=-x+2,y=x+2,$ and $y=-x$ shown in the following figure.

![A square with side lengths square root of 2 rotated 45 degrees with one corner at the origin and another at (1, 1).](images/CNX_Calc_Figure_15_07_209.jpg)

**37.** $\iint_{R}{e}^{x+y}dA$

**38.** $\iint_{R}\sin  (x-y)dA$

**Solution.** $-1+\cos  \;2$

In the following exercises, use the transformation $x=u,5y=v$ to evaluate the integrals on the region $R$ bounded by the ellipse ${x}^{2}+25{y}^{2}=1$ shown in the following figure.

![An ellipse with center at the origin, major axis 2, and minor 0.4.](images/CNX_Calc_Figure_15_07_210.jpg)

**39.** $\iint_{R}\sqrt{{x}^{2}+25{y}^{2}}\;dA$

**40.** ${\iint_{R}({x}^{2}+25{y}^{2})}^{2}dA$

**Solution.** $\frac{pi}{15}$

In the following exercises, use the transformation $u=x+y,v=x-y$ to evaluate the integrals on the trapezoidal region $R$ determined by the points $(1,0),(2,0),(0,2\text{)},\text{and}\;(0,1)$ shown in the following figure.

![A trapezoid with corners at (1, 0), (0, 1), (0, 2), and (2, 0).](images/CNX_Calc_Figure_15_07_211.jpg)

**41.** $\iint_{R}({x}^{2}-2xy+{y}^{2}){e}^{x+y}dA$

**42.** $\iint_{R}({x}^{3}+3{x}^{2}y+3x{y}^{2}+{y}^{3})dA$

**Solution.** $\frac{31}{5}$

**43.** The circular annulus sector $R$ bounded by the circles $4{x}^{2}+4{y}^{2}=1$ and $9{x}^{2}+9{y}^{2}=64,$ the line $x=y\sqrt{3},$ and the $y\text{-axis}$ is shown in the following figure. Find a transformation $T$ from a rectangular region $S$ in the $rtheta\text{-plane}$ to the region $R$ in the $xy\text{-plane.}$ Graph $S.$

![In the first quadrant, a section of an annulus described by an inner radius of 0.5, outer radius slightly more than 2.5, and center the origin. There is a line dividing this annulus that comes from approximately a 30 degree angle. The portion corresponding to 60 degrees is shaded.](images/CNX_Calc_Figure_15_07_212.jpg)

**44.** The solid $R$ bounded by the circular cylinder ${x}^{2}+{y}^{2}=9$ and the planes $z=0,z=1,$ $x=0,\text{and}\;y=0$ is shown in the following figure. Find a transformation $T$ from a cylindrical box $S$ in $rthetaz\text{-space}$ to the solid $R$ in $xyz\text{-space}.$

![A quarter of a cylinder with height 1 and radius 3. The center axis is the z axis.](images/CNX_Calc_Figure_15_07_214.jpg)

**Solution.** $T(r,theta,z)=(r\;\cos  \;theta,r\;\sin  \;theta,z);S=[0,3]\;\times \;[0,\frac{pi}{2}]\;\times \;[0,1]$ in the $rthetaz\text{-space}$

**45.** Show that $\iint_{R}f(\sqrt{\frac{{x}^{2}}{3}+\frac{{y}^{2}}{3}})dA=2pi\sqrt{15}\int_{0}^{1}f(rho)rho\;drho,$ where $f$ is a continuous function on $[0,1]$ and $R$ is the region bounded by the ellipse $5{x}^{2}+3{y}^{2}=15.$

**46.** Show that $\iiint_{R}f(\sqrt{16{x}^{2}+4{y}^{2}+{z}^{2}})dV=\frac{pi}{2}\int_{0}^{1}f(rho){rho}^{2}drho,$ where $f$ is a continuous function on $[0,1]$ and $R$ is the region bounded by the ellipsoid $16{x}^{2}+4{y}^{2}+{z}^{2}=1.$

**47.** **[T]** Find the area of the region bounded by the curves $xy=1,xy=3,y=2x,$ and $y=3x$ by using the transformation $u=xy$ and $v=\frac{y}{x}.$ Use a computer algebra system (CAS) to graph the boundary curves of the region $R.$

**48.** **[T]** Find the area of the region bounded by the curves $xy=2,xy=3,y=x,$ and $y=2x$ by using the transformation $u=xy$ and $v=\frac{y}{x}.$

**Solution.** The area of the region is $\frac{\ln 2}{2}.$ A graph of the region is:

![Four lines are drawn, namely, y = 3, y = 2, y = 3/(x squared), and y = 2/(x squared). The lines y = 3 and y = 2 are parallel to each other. The lines y = 3/(x squared) and y = 2/(x squared) are curves that run somewhat parallel to each other.](images/CNX_Calc_Figure_15_07_216.jpg)

**49.** Evaluate the triple integral $\int_{0}^{1}\;\int_{1}^{2}\;\int_{z}^{z+1}(y+1)dx\;dy\;dz$ by using the transformation $u=x-z,$ $v=3y,\text{and}\;w=\frac{z}{2}.$

**50.** Evaluate the triple integral $\int_{0}^{2}\;\int_{4}^{6}\;\int_{3z}^{3z+2}(5-4y)dx\;dz\;dy$ by using the transformation $u=x-3z,v=4y,\text{and}\;w=z.$

**Solution.** $8$

**51.** A transformation $T:{ℝ}^{2}\to {ℝ}^{2},T(u,v)=(x,y)$ of the form $x=au+bv,y=cu+dv,$ where $a,b,c,\text{and}\;d$ are real numbers, is called linear. Show that a linear transformation for which $ad-bc\ne 0$ maps parallelograms to parallelograms.

**52.** The transformation ${T}_{theta}:{ℝ}^{2}\to {ℝ}^{2},{T}_{theta}(u,v)=(x,y),$ where $x=u\;\cos  \;theta-v\;\sin  \;theta,$ $y=u\;\sin  \;theta+v\;\cos  \;theta,$ is called a rotation of angle $theta.$ Show that the inverse transformation of ${T}_{theta}$ satisfies ${T}_{theta}{}^{-1}={T}_{-theta},$ where ${T}_{-theta}$ is the rotation of angle $-theta.$

**53.** **[T]** Use the results of the previous exercise to find the region $S$ in the $uv\text{-plane}$ whose image through a rotation of angle $\frac{pi}{4}$ is the region $R$ enclosed by the ellipse ${x}^{2}+4{y}^{2}=1.$ Use a CAS to answer the following questions.

1. Graph the region $S.$
2. Evaluate the integral $\iint_{S}{e}^{-2uv}du\;dv.$ Round your answer to two decimal places.

**54.** **[T]** The transformations ${T}_{i}:{ℝ}^{2}\to {ℝ}^{2},$ $i=1\text{,}\dots \text{,}\;4,$ defined by ${T}_{1}(u,v)=(u,-v),$ ${T}_{2}(u,v)=(-u,v),{T}_{3}(u,v)=(-u,-v),$ and ${T}_{4}(u,v)=(v,u)$ are called reflections about the $x\text{-axis},y\text{-axis},$ origin, and the line $y=x,$ respectively.

1. Find the image of the region $S=\{(u,v)|{u}^{2}+{v}^{2}-2u-4v+1\le 0\}$ in the $xy\text{-plane}$ through the transformation ${T}_{1}\circ {T}_{2}\circ {T}_{3}\circ {T}_{4}.$
2. Use a CAS to graph the image of $S.$
3. Evaluate the integral $\iint_{S}\sin  ({u}^{2})du\;dv$ by using a CAS. Round your answer to two decimal places.

**Solution.** a. $R=\{(x,y)|{y}^{2}+{x}^{2}-2y-4x+1\le 0\};$ b. $R$ is graphed in the following figure;

![A circle with radius 2 and center (2, 1).](images/CNX_Calc_Figure_15_07_218.jpg)

c. $3.16$

**55.** **[T]** The transformation ${T}_{k,1,1}:{ℝ}^{3}\to {ℝ}^{3},{T}_{k,1,1}(u,v,w)=(x,y,z)$ of the form $x=ku,$ $y=v,z=w,$ where $k\ne 1$ is a positive real number, is called a stretch if $k>1$ and a compression if $0<k<1$ in the $x\text{-direction}\text{.}$ Use a CAS to evaluate the integral $\iiint_{S}{e}^{-(4{x}^{2}+9{y}^{2}+25{z}^{2})}dx\;dy\;dz$ on the solid $S=\{(x,y,z)|4{x}^{2}+9{y}^{2}+25{z}^{2}\le 1\}$ by considering the compression ${T}_{2,3,5}(u,v,w)=(x,y,z)$ defined by $x=\frac{u}{2},y=\frac{v}{3},$ and $z=\frac{w}{5}.$ Round your answer to four decimal places.

**56.** **[T]** The transformation ${T}_{a,0}:{ℝ}^{2}\to {ℝ}^{2},{T}_{a,0}(u,v)=(u+av,v),$ where $a\ne 0$ is a real number, is called a shear in the $x\text{-direction}\text{.}$ The transformation, ${T}_{0,b}:{ℝ}^{2}\to {ℝ}^{2},{T}_{0,b}(u,v)=(u,bu+v),$ where $b\ne 0$ is a real number, is called a shear in the $y\text{-direction}\text{.}$

1. Find transformations ${T}_{0,2}\circ {T}_{3,0}.$
2. Find the image $R$ of the trapezoidal region $S$ bounded by $u=0,v=0,v=1,$ and $v=2-u$ through the transformation ${T}_{0,2}\circ {T}_{3,0}.$
3. Use a CAS to graph the image $R$ in the $xy\text{-plane}\text{.}$
4. Find the area of the region $R$ by using the area of region $S.$

**Solution.** a. ${T}_{0,2}\circ {T}_{3,0}(u,v)=(u+3v,2u+7v);$ b. The image $R$ is the quadrilateral of vertices $(0,0),(3,7),(2,4),\text{and}\;(4,9);$ c. $S$ is graphed in the following figure;

![A four-sided figure with points the origin, (2, 4), (4, 9), and (3, 7).](images/CNX_Calc_Figure_15_07_219.jpg)

d. $\frac{3}{2}$

**57.** Use the transformation, $x=au,y=av,z=cw$ and spherical coordinates to show that the volume of a region bounded by the spheroid $\frac{{x}^{2}+{y}^{2}}{{a}^{2}}+\frac{{z}^{2}}{{c}^{2}}=1$ is $\frac{4pi{a}^{2}c}{3}.$

**58.** Find the volume of a football whose shape is a spheroid $\frac{{x}^{2}+{y}^{2}}{{a}^{2}}+\frac{{z}^{2}}{{c}^{2}}=1$ whose length from tip to tip is $11$ inches and circumference at the center is $22$ inches. Round your answer to two decimal places.

**Solution.** $\frac{2662}{3pi}\simeq 282.45{\;\text{in}}^{3}$

**59.** **[T]** Lamé ovals (or superellipses) are plane curves of equations ${(\frac{x}{a})}^{n}+{(\frac{y}{b})}^{n}=1,$ where *a*, *b*, and *n* are positive real numbers.

1. Use a CAS to graph the regions $R$ bounded by Lamé ovals for $a=1,b=2,n=4$ and $n=6,$ respectively.
2. Find the transformations that map the region $R$ bounded by the Lamé oval ${x}^{4}+{y}^{4}=1,$ also called a squircle and graphed in the following figure, into the unit disk.
  images/CNX_Calc_Figure_15_07_220.jpg
3. Use a CAS to find an approximation of the area $A(R)$ of the region $R$ bounded by ${x}^{4}+{y}^{4}=1.$ Round your answer to two decimal places.

**60.** **[T]** Lamé ovals have been consistently used by designers and architects. For instance, Gerald Robinson, a Canadian architect, has designed a parking garage in a shopping center in Peterborough, Ontario, in the shape of a superellipse of the equation ${(\frac{x}{a})}^{n}+{(\frac{y}{b})}^{n}=1$ with $\frac{a}{b}=\frac{9}{7}$ and $n=e.$ Use a CAS to find an approximation of the area of the parking garage in the case $a=900$ yards, $b=700$ yards, and $n=2.72$.

**Solution.** $A(R)=2,177,216 {\text{yd}}^{2}$

### Chapter Review Exercises

*True or False?* Justify your answer with a proof or a counterexample.

**1.** $\int_{a}^{b}\;\int_{c}^{d}f(x,y)dy\;dx=\int_{c}^{d}\;\int_{a}^{b}f(x,y)dy\;dx$

**2.** Fubini’s theorem can be extended to three dimensions, as long as $f$ is continuous in all variables.

**Solution.** True.

**3.** The integral $\int_{0}^{2pi}\;\int_{0}^{1}\;\int_{r}^{1}dz\;dr\;dtheta$ represents the volume of a right cone.

**4.** The Jacobian of the transformation $x={u}^{2}-2v,y=3v-2uv$ is given by $-4{u}^{2}+6u+4v.$

**Solution.** False.

Evaluate the following integrals.

**5.** $\iint_{R}(5{x}^{3}{y}^{2}-{y}^{2})dA,R=\{(x,y)|0\le x\le 2,1\le y\le 4\}$

**6.** $\iint_{D}\frac{y}{3{x}^{2}+1}dA,D=\{(x,y)|0\le x\le 1,-x\le y\le x\}$

**Solution.** 0

**7.** $\iint_{D}\sin  ({x}^{2}+{y}^{2})dA$ where $D$ is a disk of radius $2$ centered at the origin

**8.** $\int_{0}^{1}\;\int_{y}^{1}xy{e}^{{x}^{2}}dx\;dy$

**Solution.** $\frac{1}{4}$

**9.** $\int_{-1}^{1}\;\int_{0}^{z}\;\int_{0}^{x-z}6dy\;dx\;dz$

**10.** $\iiint_{R}3y\;dV,$ where $R=\{(x,y,z)|0\le x\le 1,0\le y\le x,0\le z\le \sqrt{9-{y}^{2}}\}$

**Solution.** 1.475

**11.** $\int_{0}^{2}\;\int_{0}^{2pi}\;\int_{r}^{1}r\;dz\;dtheta\;dr$

**12.** $\int_{0}^{2pi}\;\int_{0}^{pi\text{/}2}\;\int_{1}^{3}{rho}^{2}\sin  (phi)drho\;dphi\;dtheta$

**Solution.** $\frac{52}{3}pi$

**13.** $\int_{0}^{1}\;\int_{-\sqrt{1-{x}^{2}}}^{\sqrt{1-{x}^{2}}}\;\int_{-\sqrt{1-{x}^{2}-{y}^{2}}}^{\sqrt{1-{x}^{2}-{y}^{2}}}dz\;dy\;dx$

For the following problems, find the specified area or volume.

**14.** The area of region enclosed by one petal of $r=\cos  (4theta).$

**Solution.** $\frac{pi}{16}$

**15.** The volume of the solid that lies between the paraboloid $z=2{x}^{2}+2{y}^{2}$ and the plane $z=8.$

**16.** The volume of the solid bounded by the cylinder ${x}^{2}+{y}^{2}=16$ and from $z=1$ and $z+x=2.$

**Solution.** $16pi\approx 50.265$

**17.** The volume of the intersection between two spheres of radius 1, the top whose center is $(0,0,0.25)$ and the bottom, which is centered at $(0,0,0).$

For the following problems, find the center of mass of the region.

**18.** $rho(x,y)=xy$ on the circle with radius $1$ in the first quadrant only.

**Solution.** $(\frac{8}{15},\frac{8}{15})$

**19.** $rho(x,y)=(y+1)\sqrt{x}$ in the region bounded by $y={e}^{x},$ $y=0,$ and $x=1.$

**20.** $rho(x,y,z)=z$ on the inverted cone with radius $2$ and height $2.$

**Solution.** $(0,0,\frac{4}{5})$

**21.** The volume an ice cream cone that is given by the solid above $z=\sqrt{({x}^{2}+{y}^{2})}$ and below ${z}^{2}+{x}^{2}+{y}^{2}=z.$

The following problems examine Mount Holly in the state of Michigan. Mount Holly is a landfill that was converted into a ski resort. The shape of Mount Holly can be approximated by a right circular cone of height $1100$ ft and radius $6000$ ft.

**22.** If the compacted trash used to build Mount Holly on average has a density $400{\;\text{lb/ft}}^{3},$ find the amount of work required to build the mountain.

**Solution.** $1.452pi\;\times \;{10}^{15}$ ft-lb

**23.** In reality, it is very likely that the trash at the bottom of Mount Holly has become more compacted with all the weight of the above trash. Consider a density function with respect to height: the density at the top of the mountain is still density $400{\;\text{lb/ft}}^{3}$ and the density increases. Every $100$ feet deeper, the density doubles. What is the total weight of Mount Holly?

The following problems consider the temperature and density of Earth’s layers.

**24.** **[T]** The temperature of Earth’s layers is exhibited in the table below. Use your calculator to fit a polynomial of degree $3$ to the temperature along the radius of the Earth. Then find the average temperature of Earth. (*Hint*: begin at $0$ in the inner core and increase outward toward the surface)

|  |  | $^\circ C$ |
|---|---|---|
|  |  |  |
|  |  |  |
|  |  |  |
|  |  |  |
|  |  |  |
|  |  |  |

**Solution.** $y=-1.238\;\times \;{10}^{-7}{x}^{3}+0.001196{x}^{2}-3.666x+7208;$ average temperature approximately ${2800}^{^\circ }C$

**25.** **[T]** The density of Earth’s layers is displayed in the table below. Using your calculator or a computer program, find the best-fit quadratic equation to the density. Using this equation, find the total mass of Earth.

|  |  |  |
|---|---|---|
|  | $0$ | $12.95$ |
|  | $1228$ | $11.05$ |
|  | $3488$ | $5.00$ |
|  | $6338$ | $3.90$ |
|  | $6378$ | $2.55$ |

The following problems concern the Theorem of Pappus (see Moments and Centers of Mass for a refresher), a method for calculating volume using centroids. Assuming a region $R,$ when you revolve around the $x\text{-axis}$ the volume is given by ${V}_{x}=2piA\overset{-}{\left| y \right|},$ and when you revolve around the $\text{y-axis}$ the volume is given by ${V}_{y}=2piA\left| \overset{-}{x} \right|,$ where $A$ is the area of $R.$ Consider the region bounded by ${x}^{2}+{y}^{2}=1$ and above $y=x+1.$

**26.** Find the volume when you revolve the region around the $x\text{-axis.}$

**Solution.** $\frac{pi}{3}$

**27.** Find the volume when you revolve the region around the $y\text{-axis.}$

### Key Terms

- **Jacobian** — the Jacobian $J(u,v)$ in two variables is a $2\;\times \;2$ determinant: 
$J(u,v)=|\begin{matrix}\frac{\partial x}{\partial u} &  & \frac{\partial y}{\partial u}\\\frac{\partial x}{\partial v} &  & \frac{\partial y}{\partial v}\end{matrix}|;$ 
the Jacobian $J(u,v,w)$ in three variables is a $3\;\times \;3$ determinant: 
$J(u,v,w)=|\begin{matrix}\frac{\partial x}{\partial u} &  & \frac{\partial y}{\partial u} &  & \frac{\partial z}{\partial u}\\\frac{\partial x}{\partial v} &  & \frac{\partial y}{\partial v} &  & \frac{\partial z}{\partial v}\\\frac{\partial x}{\partial w} &  & \frac{\partial y}{\partial w} &  & \frac{\partial z}{\partial w}\end{matrix}|$
- **one-to-one transformation** — a transformation $T:G\to R$ defined as $T(u,v)=(x,y)$ is said to be one-to-one if no two points map to the same image point
- **planar transformation** — a function $T$ that transforms a region $G$ in one plane into a region $R$ in another plane by a change of variables
- **transformation** — a function that transforms a region $G$ in one plane into a region $R$ in another plane by a change of variables

