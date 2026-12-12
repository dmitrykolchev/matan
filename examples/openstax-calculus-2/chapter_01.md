# Chapter 1. Integration

## 1.0. Introduction


![Iceboating is a popular winter sport in parts of the northern United States and Europe. (credit: modification of work by Carter Brown, Flickr)](images/CNX_Calc_Figure_05_00_001.jpg)

Iceboats are a common sight on the lakes of Wisconsin and Minnesota on winter weekends. Iceboats are similar to sailboats, but they are fitted with runners, or “skates,” and are designed to run over the ice, rather than on water. Iceboats can move very quickly, and many ice boating enthusiasts are drawn to the sport because of the speed. Top iceboat racers can attain speeds up to five times the wind speed. If we know how fast an iceboat is moving, we can use integration to determine how far it travels. We revisit this question later in the chapter (see [Section 1.4](chapter_01.md#14-integration-formulas-and-the-net-change-theorem)).

Determining distance from velocity is just one of many applications of integration. In fact, integrals are used in a wide variety of mechanical and physical applications. In this chapter, we first introduce the theory behind integration and use integrals to calculate areas. From there, we develop the Fundamental Theorem of Calculus, which relates differentiation and integration. We then study some basic integration techniques and briefly examine some applications.


## 1.1. Approximating Areas


**Learning Objectives.**

- Use sigma (summation) notation to calculate sums and powers of integers.
- Use the sum of rectangular areas to approximate the area under a curve.
- Use Riemann sums to approximate area.

Archimedes was fascinated with calculating the areas of various shapes—in other words, the amount of space enclosed by the shape. He used a process that has come to be known as the *method of exhaustion*, which used smaller and smaller shapes, the areas of which could be calculated exactly, to fill an irregular region and thereby obtain closer and closer approximations to the total area. In this process, an area bounded by curves is filled with rectangles, triangles, and shapes with exact area formulas. These areas are then summed to approximate the area of the curved region.

In this section, we develop techniques to approximate the area between a curve, defined by a function $f(x),$ and the *x*-axis on a closed interval $[a,b].$ Like Archimedes, we first approximate the area under the curve using shapes of known area (namely, rectangles). By using smaller and smaller rectangles, we get closer and closer approximations to the area. Taking a limit allows us to calculate the exact area under the curve.

Let’s start by introducing some notation to make the calculations easier. We then consider the case when $f(x)$ is continuous and nonnegative. Later in the chapter, we relax some of these restrictions and develop techniques that apply in more general cases.

### Sigma (Summation) Notation

As mentioned, we will use shapes of known area to approximate the area of an irregular region bounded by curves. This process often requires adding up long strings of numbers. To make it easier to write down these lengthy sums, we look at some new notation here, called *sigma notation* (also known as *summation notation*). The Greek capital letter $Sigma,$ sigma, is used to express long sums of values in a compact form. For example, if we want to add all the integers from 1 to 20 without sigma notation, we have to write

$$1+2+3+4+5+6+7+8+9+10+11+12+13+14+15+16+17+18+19+20.$$

We could probably skip writing a couple of terms and write

$$1+2+3+4+\cdots +19+20,$$

which is better, but still cumbersome. With sigma notation, we write this sum as

$$\sum_{i=1}^{20}i,$$

which is much more compact.

Typically, sigma notation is presented in the form

$$\sum_{i=1}^{n}{a}_{i}$$

where ${a}_{i}$ describes the terms to be added, and the *i* is called the *index*. Each term is evaluated, then we sum all the values, beginning with the value when $i=1$ and ending with the value when $i=n.$ For example, an expression like $\sum_{i=2}^{7}{s}_{i}$ is interpreted as ${s}_{2}+{s}_{3}+{s}_{4}+{s}_{5}+{s}_{6}+{s}_{7}.$ Note that the index is used only to keep track of the terms to be added; it does not factor into the calculation of the sum itself. The index is therefore called a *dummy variable*. We can use any letter we like for the index. Typically, mathematicians use *i*, *j*, *k*, *m*, and *n* for indices.

Let’s try a couple of examples of using sigma notation.

**Example 1.1.** *Using Sigma Notation.* 1. Write in sigma notation and evaluate the sum of terms ${3}^{i}$ for $i=1,2,3,4,5.$
2. Write the sum in sigma notation:
  $$1+\frac{1}{4}+\frac{1}{9}+\frac{1}{16}+\frac{1}{25}.$$

**Solution.** 1. Write
  $$\begin{matrix}\sum_{i=1}^{5}{3}^{i} & =3+{3}^{2}+{3}^{3}+{3}^{4}+{3}^{5}\\ & =363.\end{matrix}$$
2. The denominator of each term is a perfect square. Using sigma notation, this sum can be written as $\sum_{i=1}^{5}\frac{1}{{i}^{2}}.$

**Checkpoint 1.1.** Write in sigma notation and evaluate the sum of terms 2*ⁱ* for $i=3,4,5,6.$

**Solution.** $\sum_{i=3}^{6}{2}^{i}={2}^{3}+{2}^{4}+{2}^{5}+{2}^{6}=120$

**Hint.** Use the solving steps in Example 1.1 as a guide.

The properties associated with the summation process are given in the following rule.

> **Rule: Properties of Sigma Notation.** Let ${a}_{1},{a}_{2}\text{,}\dots \text{,}\;{a}_{n}$ and ${b}_{1},{b}_{2}\text{,}\dots \text{,}\;{b}_{n}$ represent two sequences of terms and let *c* be a constant. The following properties hold for all positive integers *n* and for integers *m*, with $1\le m\le n.$
> 1. $$\sum_{i=1}^{n}c=nc$$
> 2. $$\sum_{i=1}^{n}c{a}_{i}=c\sum_{i=1}^{n}{a}_{i}$$
> 3. $$\sum_{i=1}^{n}({a}_{i}+{b}_{i})=\sum_{i=1}^{n}{a}_{i}+\sum_{i=1}^{n}{b}_{i}$$
> 4. $$\sum_{i=1}^{n}({a}_{i}-{b}_{i})=\sum_{i=1}^{n}{a}_{i}-\sum_{i=1}^{n}{b}_{i}$$
> 5. $$\sum_{i=1}^{n}{a}_{i}=\sum_{i=1}^{m}{a}_{i}+\sum_{i=m+1}^{n}{a}_{i}$$

#### Proof

We prove properties 2. and 3. here, and leave proof of the other properties to the Exercises.

2. We have

$$\begin{matrix}\sum_{i=1}^{n}c{a}_{i} & =c{a}_{1}+c{a}_{2}+c{a}_{3}+\cdots +c{a}_{n}\\ & =c({a}_{1}+{a}_{2}+{a}_{3}+\cdots +{a}_{n})\\\\\\ & =c\sum_{i=1}^{n}{a}_{i}.\end{matrix}$$

3. We have

$$\begin{matrix}\sum_{i=1}^{n}({a}_{i}+{b}_{i}) & =({a}_{1}+{b}_{1})+({a}_{2}+{b}_{2})+({a}_{3}+{b}_{3})+\cdots +({a}_{n}+{b}_{n})\\ & =({a}_{1}+{a}_{2}+{a}_{3}+\cdots +{a}_{n})+({b}_{1}+{b}_{2}+{b}_{3}+\cdots +{b}_{n})\\\\\\ & =\sum_{i=1}^{n}{a}_{i}+\sum_{i=1}^{n}{b}_{i}.\end{matrix}$$

□

A few more formulas for frequently found functions simplify the summation process further. These are shown in the next rule, for *sums and powers of integers*, and we use them in the next set of examples.

> **Rule: Sums and Powers of Integers.**
> 1. The sum of *n* integers is given by
>   $$\sum_{i=1}^{n}i=1+2+\cdots +n=\frac{n(n+1)}{2}.$$
> 2. The sum of consecutive integers squared is given by
>   $$\sum_{i=1}^{n}{i}^{2}={1}^{2}+{2}^{2}+\cdots +{n}^{2}=\frac{n(n+1)(2n+1)}{6}.$$
> 3. The sum of consecutive integers cubed is given by
>   $$\sum_{i=1}^{n}{i}^{3}={1}^{3}+{2}^{3}+\cdots +{n}^{3}=\frac{{n}^{2}{(n+1)}^{2}}{4}.$$

**Example 1.2.** *Evaluation Using Sigma Notation.* Write using sigma notation and evaluate:

1. The sum of the terms ${(i-3)}^{2}$ for $i=1,2\text{,}\dots \text{,}\;200.$
2. The sum of the terms $({i}^{3}-{i}^{2})$ for $i=1,2,3,4,5,6.$

**Solution.** 1. Multiplying out ${(i-3)}^{2},$ we can break the expression into three terms.
  $$\begin{matrix}\sum_{i=1}^{200}{(i-3)}^{2} & =\sum_{i=1}^{200}({i}^{2}-6i+9)\\\\\\ & =\sum_{i=1}^{200}{i}^{2}-\sum_{i=1}^{200}6i+\sum_{i=1}^{200}9\\ & =\sum_{i=1}^{200}{i}^{2}-6\sum_{i=1}^{200}i+\sum_{i=1}^{200}9\\ & =\frac{200(200+1)(400+1)}{6}-6[\frac{200(200+1)}{2}]+9(200)\\ & =2,686,700-120,600+1800\\ & =2,567,900\end{matrix}$$
2. Use sigma notation property iv. and the rules for the sum of squared terms and the sum of cubed terms.
  $$\begin{matrix}\sum_{i=1}^{6}({i}^{3}-{i}^{2}) & =\sum_{i=1}^{6}{i}^{3}-\sum_{i=1}^{6}{i}^{2}\\\\\\\\ & =\frac{{6}^{2}{(6+1)}^{2}}{4}-\frac{6(6+1)(2(6)+1)}{6}\\ & =\frac{1764}{4}-\frac{546}{6}\\ & =350\end{matrix}$$

**Checkpoint 1.2.** Find the sum of the values of $4+3i$ for $i=1,2\text{,}\dots \text{,}\;100.$

**Solution.** 15,550

**Hint.** Use the properties of sigma notation to solve the problem.

**Example 1.3.** *Finding the Sum of the Function Values.* Find the sum of the values of $f(x)={x}^{3}$ over the integers $1,2,3\text{,}\dots \text{,}\;10.$

**Solution.** Using the formula, we have

$$\begin{matrix}\sum_{i=1}^{10}{i}^{3} & =\frac{{(10)}^{2}{(10+1)}^{2}}{4}\\\\ & =\frac{100(121)}{4}\\ & =3025.\end{matrix}$$

**Checkpoint 1.3.** Evaluate the sum indicated by the notation $\sum_{k=1}^{20}(2k+1).$

**Solution.** 440

**Hint.** Use the rule on sum and powers of integers.

### Approximating Area

Now that we have the necessary notation, we return to the problem at hand: approximating the area under a curve. Let $f(x)$ be a continuous, nonnegative function defined on the closed interval $[a,b].$ We want to approximate the area *A* bounded by $f(x)$ above, the *x*-axis below, the line $x=a$ on the left, and the line $x=b$ on the right (Figure 1.1).

![An area (shaded region) bounded by the curve $f(x)$ at top, the *x*-axis at bottom, the line $x=a$ to the left, and the line $x=b$ at right.](images/CNX_Calc_Figure_05_01_017.jpg)

How do we approximate the area under this curve? The approach is a geometric one. By dividing a region into many small shapes that have known area formulas, we can sum these areas and obtain a reasonable estimate of the true area. We begin by dividing the interval $[a,b]$ into *n* subintervals of equal width, $\frac{b-a}{n}.$ We do this by selecting equally spaced points ${x}_{0},{x}_{1},{x}_{2}\text{,}\dots \text{,}\;{x}_{n}$ with ${x}_{0}=a,{x}_{n}=b,$ and

$${x}_{i}-{x}_{i-1}=\frac{b-a}{n}$$

for $i=1,2,3\text{,}\dots \text{,}\;n.$

We denote the width of each subinterval with the notation Δ*x*, so $\Delta x=\frac{b-a}{n}$ and

$${x}_{i}={x}_{0}+i\Delta x$$

for $i=1,2,3\text{,}\dots \text{,}\;n.$ This notion of dividing an interval $[a,b]$ into subintervals by selecting points from within the interval is used quite often in approximating the area under a curve, so let’s define some relevant terminology.

> **Definition.** A set of points $P=\{{x}_{i}\}$ for $i=0,1,2\text{,}\dots \text{,}\;n$ with $a={x}_{0}<{x}_{1}<{x}_{2}<\cdots <{x}_{n}=b,$ which divides the interval $[a,b]$ into subintervals of the form $[{x}_{0},{x}_{1}],[{x}_{1},{x}_{2}]\text{,}\dots \text{,}\;[{x}_{n-1},{x}_{n}]$ is called a *partition* of $[a,b].$ If the subintervals all have the same width, the set of points forms a *regular partition* of the interval $[a,b].$

We can use this regular partition as the basis of a method for estimating the area under the curve. We next examine two methods: the left-endpoint approximation and the right-endpoint approximation.

> **Rule: Left-Endpoint Approximation.** On each subinterval $[{x}_{i-1},{x}_{i}]$ (for $i=1,2,3\text{,}\dots \text{,}\;n),$ construct a rectangle with width Δ*x* and height equal to $f({x}_{i-1}),$ which is the function value at the left endpoint of the subinterval. Then the area of this rectangle is $f({x}_{i-1})\Delta x.$ Adding the areas of all these rectangles, we get an approximate value for *A* (Figure 1.2). We use the notation *Lₙ* to denote that this is a *left-endpoint approximation* of *A* using *n* subintervals.
> $$\begin{matrix}A\approx {L}_{n} & =f({x}_{0})\Delta x+f({x}_{1})\Delta x+\cdots +f({x}_{n-1})\Delta x\\\\\\\\ & =\sum_{i=1}^{n}f({x}_{i-1})\Delta x\end{matrix}$$

![In the left-endpoint approximation of area under a curve, the height of each rectangle is determined by the function value at the left of each subinterval.](images/CNX_Calc_Figure_05_01_001.jpg)

The second method for approximating area under a curve is the right-endpoint approximation. It is almost the same as the left-endpoint approximation, but now the heights of the rectangles are determined by the function values at the right of each subinterval.

> **Rule: Right-Endpoint Approximation.** Construct a rectangle on each subinterval $[{x}_{i-1},{x}_{i}],$ only this time the height of the rectangle is determined by the function value $f({x}_{i})$ at the right endpoint of the subinterval. Then, the area of each rectangle is $f({x}_{i})\Delta x$ and the approximation for *A* is given by
> $$\begin{matrix}A\approx {R}_{n} & =f({x}_{1})\Delta x+f({x}_{2})\Delta x+\cdots +f({x}_{n})\Delta x\\\\\\\\ & =\sum_{i=1}^{n}f({x}_{i})\Delta x.\end{matrix}$$
> The notation ${R}_{n}$ indicates this is a *right-endpoint approximation* for *A* (Figure 1.3).

![In the right-endpoint approximation of area under a curve, the height of each rectangle is determined by the function value at the right of each subinterval. Note that the right-endpoint approximation differs from the left-endpoint approximation in Figure 1.2.](images/CNX_Calc_Figure_05_01_002.jpg)

The graphs in Figure 1.4 represent the curve $f(x)=\frac{{x}^{2}}{2}.$ In graph (a) we divide the region represented by the interval $[0,3]$ into six subintervals, each of width 0.5. Thus, $\Delta x=0.5.$ We then form six rectangles by drawing vertical lines perpendicular to ${x}_{i-1},$ the left endpoint of each subinterval. We determine the height of each rectangle by calculating $f({x}_{i-1})$ for $i=1,2,3,4,5,6.$ The intervals are $[0,0.5],[0.5,1],[1,1.5],[1.5,2],[2,2.5],[2.5,3].$ We find the area of each rectangle by multiplying the height by the width. Then, the sum of the rectangular areas approximates the area between $f(x)$ and the *x*-axis. When the left endpoints are used to calculate height, we have a left-endpoint approximation. Thus,

$$\begin{matrix}\\\\A\approx {L}_{6} & =\sum_{i=1}^{6}f({x}_{i-1})\Delta x=f({x}_{0})\Delta x+f({x}_{1})\Delta x+f({x}_{2})\Delta x+f({x}_{3})\Delta x+f({x}_{4})\Delta x+f({x}_{5})\Delta x\\ & =f(0)0.5+f(0.5)0.5+f(1)0.5+f(1.5)0.5+f(2)0.5+f(2.5)0.5\\ & =(0)0.5+(0.125)0.5+(0.5)0.5+(1.125)0.5+(2)0.5+(3.125)0.5\\ & =0+0.0625+0.25+0.5625+1+1.5625\\ & =3.4375.\end{matrix}$$

![Methods of approximating the area under a curve by using (a) the left endpoints and (b) the right endpoints.](images/CNX_Calc_Figure_05_01_003.jpg)

In Figure 1.4(b), we draw vertical lines perpendicular to ${x}_{i}$ such that ${x}_{i}$ is the right endpoint of each subinterval, and calculate $f({x}_{i})$ for $i=1,2,3,4,5,6.$ We multiply each $f({x}_{i})$ by Δ*x* to find the rectangular areas, and then add them. This is a right-endpoint approximation of the area under $f(x).$ Thus,

$$\begin{matrix}\\\\A\approx {R}_{6} & =\sum_{i=1}^{6}f({x}_{i})\Delta x=f({x}_{1})\Delta x+f({x}_{2})\Delta x+f({x}_{3})\Delta x+f({x}_{4})\Delta x+f({x}_{5})\Delta x+f({x}_{6})\Delta x\\ & =f(0.5)0.5+f(1)0.5+f(1.5)0.5+f(2)0.5+f(2.5)0.5+f(3)0.5\\ & =(0.125)0.5+(0.5)0.5+(1.125)0.5+(2)0.5+(3.125)0.5+(4.5)0.5\\ & =0.0625+0.25+0.5625+1+1.5625+2.25\\ & =5.6875.\end{matrix}$$

**Example 1.4.** *Approximating the Area Under a Curve.* Use both left-endpoint and right-endpoint approximations to approximate the area under the curve of $f(x)={x}^{2}$ on the interval $[0,2];$ use $n=4.$

**Solution.** First, divide the interval $[0,2]$ into *n* equal subintervals. Using $n=4,\Delta x=\frac{(2-0)}{4}=0.5.$ This is the width of each rectangle. The intervals $[0,0.5],[0.5,1],[1,1.5],[1.5,2]$ are shown in Figure 1.5. Using a left-endpoint approximation, the heights are $f(0)=0,f(0.5)=0.25,f(1)=1,f(1.5)=2.25.$ Then,

$$\begin{matrix}{L}_{4} & =f({x}_{0})\Delta x+f({x}_{1})\Delta x+f({x}_{2})\Delta x+f({x}_{3})\Delta x\\ & =0(0.5)+0.25(0.5)+1(0.5)+2.25(0.5)\\ & =1.75.\end{matrix}$$

![The graph shows the left-endpoint approximation of the area under $f(x)={x}^{2}$ from 0 to 2.](images/CNX_Calc_Figure_05_01_010.jpg)

The right-endpoint approximation is shown in Figure 1.6. The intervals are the same, $\Delta x=0.5,$ but now use the right endpoint to calculate the height of the rectangles. We have

$$\begin{matrix}{R}_{4} & =f({x}_{1})\Delta x+f({x}_{2})\Delta x+f({x}_{3})\Delta x+f({x}_{4})\Delta x\\ & =0.25(0.5)+1(0.5)+2.25(0.5)+4(0.5)\\ & =3.75.\end{matrix}$$

![The graph shows the right-endpoint approximation of the area under $f(x)={x}^{2}$ from 0 to 2.](images/CNX_Calc_Figure_05_01_011.jpg)

The left-endpoint approximation is 1.75; the right-endpoint approximation is 3.75.

**Checkpoint 1.4.** Sketch left-endpoint and right-endpoint approximations for $f(x)=\frac{1}{x}$ on $[1,2];$ use $n=4.$ Approximate the area using both methods.

**Solution.** The left-endpoint approximation is 0.7595. The right-endpoint approximation is 0.6345.

![Two graphs side by side showing the left-endpoint approximation ad right-endpoint approximation of the area under the curve f(x) = 1/x from 1 to 2 with endpoints spaced evenly at .25 units. The heights of the left-endpoint approximation one are determined by the values of the function at the left endpoints, and the height of the right-endpoint approximation one are determined by the values of the function at the right endpoints.](images/CNX_Calc_Figure_05_01_012.jpg)

**Hint.** Follow the solving strategy in Example 1.4 step-by-step.

Looking at Figure 1.4 and the graphs in Example 1.4, we can see that when we use a small number of intervals, neither the left-endpoint approximation nor the right-endpoint approximation is a particularly accurate estimate of the area under the curve. However, it seems logical that if we increase the number of points in our partition, our estimate of *A* will improve. We will have more rectangles, but each rectangle will be thinner, so we will be able to fit the rectangles to the curve more precisely.

We can demonstrate the improved approximation obtained through smaller intervals with an example. Let’s explore the idea of increasing *n*, first in a left-endpoint approximation with four rectangles, then eight rectangles, and finally 32 rectangles. Then, let’s do the same thing in a right-endpoint approximation, using the same sets of intervals, of the same curved region. Figure 1.7 shows the area of the region under the curve $f(x)={(x-1)}^{3}+4$ on the interval $[0,2]$ using a left-endpoint approximation where $n=4.$ The width of each rectangle is

$$\Delta x=\frac{2-0}{4}=\frac{1}{2}.$$

The area is approximated by the summed areas of the rectangles, or

$$\begin{matrix}{L}_{4} & =f(0)(0.5)+f(0.5)(0.5)+f(1)(0.5)+f(1.5)0.5\\ & =7.5.\end{matrix}$$

![With a left-endpoint approximation and dividing the region from *a* to *b* into four equal intervals, the area under the curve is approximately equal to the sum of the areas of the rectangles.](images/CNX_Calc_Figure_05_01_004.jpg)

Figure 1.8 shows the same curve divided into eight subintervals. Comparing the graph with four rectangles in Figure 1.7 with this graph with eight rectangles, we can see there appears to be less white space under the curve when $n=8.$ This white space is area under the curve we are unable to include using our approximation. The area of the rectangles is

$$\begin{matrix}{L}_{8} & =f(0)(0.25)+f(0.25)(0.25)+f(0.5)(0.25)+f(0.75)(0.25)\\ & \;+f(1)(0.25)+f(1.25)(0.25)+f(1.5)(0.25)+f(1.75)(0.25)\\ & =7.75.\end{matrix}$$

![The region under the curve is divided into $n=8$ rectangular areas of equal width for a left-endpoint approximation.](images/CNX_Calc_Figure_05_01_005.jpg)

The graph in Figure 1.9 shows the same function with 32 rectangles inscribed under the curve. There appears to be little white space left. The area occupied by the rectangles is

$$\begin{matrix}{L}_{32} & =f(0)(0.0625)+f(0.0625)(0.0625)+f(0.125)(0.0625)+\cdots +f(1.9375)(0.0625)\\ & =7.9375.\end{matrix}$$

![Here, 32 rectangles are inscribed under the curve for a left-endpoint approximation.](images/CNX_Calc_Figure_05_01_006.jpg)

We can carry out a similar process for the right-endpoint approximation method. A right-endpoint approximation of the same curve, using four rectangles (Figure 1.10), yields an area

$$\begin{matrix}{R}_{4} & =f(0.5)(0.5)+f(1)(0.5)+f(1.5)(0.5)+f(2)(0.5)\\ & =8.5.\end{matrix}$$

![Now we divide the area under the curve into four equal subintervals for a right-endpoint approximation.](images/CNX_Calc_Figure_05_01_007.jpg)

Dividing the region over the interval $[0,2]$ into eight rectangles results in $\Delta x=\frac{2-0}{8}=0.25.$ The graph is shown in Figure 1.11. The area is

$$\begin{matrix}{R}_{8} & =f(0.25)(0.25)+f(0.5)(0.25)+f(0.75)(0.25)+f(1)(0.25)\\ & \;+f(1.25)(0.25)+f(1.5)(0.25)+f(1.75)(0.25)+f(2)(0.25)\\ & =8.25.\end{matrix}$$

![Here we use right-endpoint approximation for a region divided into eight equal subintervals.](images/CNX_Calc_Figure_05_01_008.jpg)

Last, the right-endpoint approximation with $n=32$ is close to the actual area (Figure 1.12). The area is approximately

$$\begin{matrix}{R}_{32} & =f(0.0625)(0.0625)+f(0.125)(0.0625)+f(0.1875)(0.0625)+\cdots +f(2)(0.0625)\\ & =8.0625.\end{matrix}$$

![The region is divided into 32 equal subintervals for a right-endpoint approximation.](images/CNX_Calc_Figure_05_01_009.jpg)

Based on these figures and calculations, it appears we are on the right track; the rectangles appear to approximate the area under the curve better as *n* gets larger. Furthermore, as *n* increases, both the left-endpoint and right-endpoint approximations appear to approach an area of 8 square units. Section 1.1 shows a numerical comparison of the left- and right-endpoint methods. The idea that the approximations of the area under the curve get better and better as *n* gets larger and larger is very important, and we now explore this idea in more detail.

| *n* | *Lₙ* | *Rₙ* |
|---|---|---|
| $n=4$ |  |  |
| $n=8$ |  |  |
| $n=32$ |  |  |

### Forming Riemann Sums

So far we have been using rectangles to approximate the area under a curve. The heights of these rectangles have been determined by evaluating the function at either the right or left endpoints of the subinterval $[{x}_{i-1},{x}_{i}].$ In reality, there is no reason to restrict evaluation of the function to one of these two points only. We could evaluate the function at any point ${x}_{i}^{*}$ in the subinterval $[{x}_{i-1},{x}_{i}],$ and use $f({x}_{i}^{*})$ as the height of our rectangle. This gives us an estimate for the area of the form

$$A\approx \sum_{i=1}^{n}f({x}_{i}^{*})\Delta x.$$

A sum of this form is called a Riemann sum, named for the 19th-century mathematician Bernhard Riemann, who developed the idea.

> **Definition.** Let $f(x)$ be defined on a closed interval $[a,b]$ and let *P* be a regular partition of $[a,b].$ Let Δ*x* be the width of each subinterval $[{x}_{i-1},{x}_{i}]$ and for each *i*, let ${x}_{i}^{*}$ be any point in $[{x}_{i-1},{x}_{i}].$ A *Riemann sum* is defined for $f(x)$ as
> $$\sum_{i=1}^{n}f({x}_{i}^{*})\Delta x.$$

Recall that with the left- and right-endpoint approximations, the estimates seem to get better and better as *n* get larger and larger. The same thing happens with Riemann sums. Riemann sums give better approximations for larger values of *n*. We are now ready to define the area under a curve in terms of Riemann sums.

> **Definition.** Let $f(x)$ be a continuous, nonnegative function on an interval $[a,b],$ and let $\sum_{i=1}^{n}f({x}_{i}^{*})\Delta x$ be a Riemann sum for $f(x).$ Then, the *area under the curve* $y=f(x)$ on $[a,b]$ is given by
> $$A=\lim_{n\to \infty }\sum_{i=1}^{n}f({x}_{i}^{*})\Delta x.$$

> See a [graphical demonstration](http://www.openstax.org/l/20_riemannsums) of the construction of a Riemann sum.

Some subtleties here are worth discussing. First, note that taking the limit of a sum is a little different from taking the limit of a function $f(x)$ as *x* goes to infinity. Limits of sums are discussed in detail in the chapter on Sequences and Series; however, for now we can assume that the computational techniques we used to compute limits of functions can also be used to calculate limits of sums.

Second, we must consider what to do if the expression converges to different limits for different choices of $\{{x}_{i}^{*}\}.$ Fortunately, this does not happen. Although the proof is beyond the scope of this text, it can be shown that if $f(x)$ is continuous on the closed interval $[a,b],$ then $\lim_{n\to \infty }\sum_{i=1}^{n}f({x}_{i}^{*})\Delta x$ exists and is unique (in other words, it does not depend on the choice of $\{{x}_{i}^{*}\}\text{).}$

We look at some examples shortly. But, before we do, let’s take a moment and talk about some specific choices for $\{{x}_{i}^{*}\}.$ Although any choice for $\{{x}_{i}^{*}\}$ gives us an estimate of the area under the curve, we don’t necessarily know whether that estimate is too high (overestimate) or too low (underestimate). If it is important to know whether our estimate is high or low, we can select our value for $\{{x}_{i}^{*}\}$ to guarantee one result or the other.

If we want an overestimate, for example, we can choose $\{{x}_{i}^{*}\}$ such that for $i=1,2,3\text{,}\dots \text{,}\;n,f({x}_{i}^{*})\ge f(x)$ for all $x\in [{x}_{i-1},{x}_{i}].$ In other words, we choose $\{{x}_{i}^{*}\}$ so that for $i=1,2,3\text{,}\dots \text{,}\;n,f({x}_{i}^{*})$ is the maximum function value on the interval $[{x}_{i-1},{x}_{i}].$ If we select $\{{x}_{i}^{*}\}$ in this way, then the Riemann sum $\sum_{i=1}^{n}f({x}_{i}^{*})\Delta x$ is called an *upper sum*. Similarly, if we want an underestimate, we can choose $\{{x}_{i}^{*}\}$ so that for $i=1,2,3\text{,}\dots \text{,}\;n,f({x}_{i}^{*})$ is the minimum function value on the interval $[{x}_{i-1},{x}_{i}].$ In this case, the associated Riemann sum is called a *lower sum*. Note that if $f(x)$ is either increasing or decreasing throughout the interval $[a,b],$ then the maximum and minimum values of the function occur at the endpoints of the subintervals, so the upper and lower sums are just the same as the left- and right-endpoint approximations.

**Example 1.5.** *Finding Lower and Upper Sums.* Find a lower sum for $f(x)=10-{x}^{2}$ on $[1,2];$ let $n=4$ subintervals.

**Solution.** With $n=4$ over the interval $[1,2],\Delta x=\frac{1}{4}.$ We can list the intervals as $[1,1.25],[1.25,1.5],[1.5,1.75],[1.75,2].$ Because the function is decreasing over the interval $[1,2],$ Figure 1.13 shows that a lower sum is obtained by using the right endpoints.

![The graph of $f(x)=10-{x}^{2}$ is set up for a right-endpoint approximation of the area bounded by the curve and the *x*-axis on $(1,2),$ and it shows a lower sum.](images/CNX_Calc_Figure_05_01_014.jpg)

The Riemann sum is

$$\begin{matrix}\sum_{k=1}^{4}(10-{{x}_{k}}^{2})(0.25) & =0.25[10-{(1.25)}^{2}+10-{(1.5)}^{2}+10-{(1.75)}^{2}+10-{(2)}^{2}]\\ & =0.25[8.4375+7.75+6.9375+6]\\ & =7.28.\end{matrix}$$

The area of 7.28 is a lower sum and an underestimate.

**Checkpoint 1.5.** 1. Find an upper sum for $f(x)=10-{x}^{2}$ on $[1,2];$ let $n=4.$
2. Sketch the approximation.

**Solution.** 1. $\text{Upper sum}=8.0313.$
2. images/CNX_Calc_Figure_05_01_015.jpg

**Hint.** $f(x)$ is decreasing on $[1,2],$ so the maximum function values occur at the left endpoints of the subintervals.

**Example 1.6.** *Finding Lower and Upper Sums for $f(x)=\sin  \;x$.* Find a lower sum for $f(x)=\sin  \;x$ over the interval $[a,b]=[0,\frac{pi}{2}];$ let $n=6.$

**Solution.** Let’s first look at the graph in Figure 1.14 to get a better idea of the area of interest.

![The graph of $y=\sin  \;x$ is divided into six regions: $\Delta x=\frac{pi\text{/}2}{6}=\frac{pi}{12}.$](images/CNX_Calc_Figure_05_01_016.jpg)

The intervals are $[0,\frac{pi}{12}],[\frac{pi}{12},\frac{pi}{6}],[\frac{pi}{6},\frac{pi}{4}],[\frac{pi}{4},\frac{pi}{3}],[\frac{pi}{3},\frac{5pi}{12}],$ and $[\frac{5pi}{12},\frac{pi}{2}].$ Note that $f(x)=\sin  \;x$ is increasing on the interval $[0,\frac{pi}{2}],$ so a left-endpoint approximation gives us the lower sum. A left-endpoint approximation is the Riemann sum $\sum_{i=0}^{5}\sin  \;{x}_{i}(\frac{pi}{12}).$ We have

$$\begin{matrix}A & \approx \sin  (0)(\frac{pi}{12})+\sin  (\frac{pi}{12})(\frac{pi}{12})+\sin  (\frac{pi}{6})(\frac{pi}{12})+\sin  (\frac{pi}{4})(\frac{pi}{12})+\sin  (\frac{pi}{3})(\frac{pi}{12})+\sin  (\frac{5pi}{12})(\frac{pi}{12})\\ & =0.863.\end{matrix}$$

**Checkpoint 1.6.** Using the function $f(x)=\sin  \;x$ over the interval $[0,\frac{pi}{2}],$ find an upper sum; let $n=6.$

**Solution.** $A\approx 1.125$

**Hint.** Follow the steps from Example 1.6.

### Key Concepts

- The use of sigma (summation) notation of the form $\sum_{i=1}^{n}{a}_{i}$ is useful for expressing long sums of values in compact form.
- For a continuous function defined over an interval $[a,b],$ the process of dividing the interval into *n* equal parts, extending a rectangle to the graph of the function, calculating the areas of the series of rectangles, and then summing the areas yields an approximation of the area of that region.
- The width of each rectangle is $\Delta x=\frac{b-a}{n}.$
- Riemann sums are expressions of the form $\sum_{i=1}^{n}f({x}_{i}^{*})\Delta x,$ and can be used to estimate the area under the curve $y=f(x).$ Left- and right-endpoint approximations are special kinds of Riemann sums where the values of $\{{x}_{i}^{*}\}$ are chosen to be the left or right endpoints of the subintervals, respectively.
- Riemann sums allow for much flexibility in choosing the set of points $\{{x}_{i}^{*}\}$ at which the function is evaluated, often with an eye to obtaining a lower sum or an upper sum.

### Key Equations

|  |  |
|---|---|
| **Properties of Sigma Notation** | $\sum_{i=1}^{n}c=nc$ $\sum_{i=1}^{n}c{a}_{i}=c\sum_{i=1}^{n}{a}_{i}$ $\sum_{i=1}^{n}({a}_{i}+{b}_{i})=\sum_{i=1}^{n}{a}_{i}+\sum_{i=1}^{n}{b}_{i}$ $\sum_{i=1}^{n}({a}_{i}-{b}_{i})=\sum_{i=1}^{n}{a}_{i}-\sum_{i=1}^{n}{b}_{i}$ $\sum_{i=1}^{n}{a}_{i}=\sum_{i=1}^{m}{a}_{i}+\sum_{i=m+1}^{n}{a}_{i}$ |
| **Sums and Powers of Integers** | $\sum_{i=1}^{n}i=1+2+\cdots +n=\frac{n(n+1)}{2}$ $\sum_{i=1}^{n}{i}^{2}={1}^{2}+{2}^{2}+\cdots +{n}^{2}=\frac{n(n+1)(2n+1)}{6}$ $\sum_{i=0}^{n}{i}^{3}={1}^{3}+{2}^{3}+\cdots +{n}^{3}=\frac{{n}^{2}{(n+1)}^{2}}{4}$ |
| **Left-Endpoint Approximation** | $A\approx {L}_{n}=f({x}_{0})\Delta x+f({x}_{1})\Delta x+\cdots +f({x}_{n-1})\Delta x=\sum_{i=1}^{n}f({x}_{i-1})\Delta x$ |
| **Right-Endpoint Approximation** | $A\approx {R}_{n}=f({x}_{1})\Delta x+f({x}_{2})\Delta x+\cdots +f({x}_{n})\Delta x=\sum_{i=1}^{n}f({x}_{i})\Delta x$ |

### Exercises

**1.** State whether the given sums are equal or unequal.

1. $\sum_{i=1}^{10}i$ and $\sum_{k=1}^{10}k$
2. $\sum_{i=1}^{10}i$ and $\sum_{i=6}^{15}(i-5)$
3. $\sum_{i=1}^{10}i(i-1)$ and $\sum_{j=0}^{9}(j+1)j$
4. $\sum_{i=1}^{10}i(i-1)$ and $\sum_{k=1}^{10}({k}^{2}-k)$

**Solution.** a. They are equal; both represent the sum of the first 10 whole numbers. b. They are equal; both represent the sum of the first 10 whole numbers. c. They are equal by substituting $j=i-1.$ d. They are equal; the first sum factors the terms of the second.

In the following exercises, use the rules for sums of powers of integers to compute the sums.

**2.** $\sum_{i=5}^{10}i$

**3.** $\sum_{i=5}^{10}{i}^{2}$

**Solution.** $385-30=355$

Suppose that $\sum_{i=1}^{100}{a}_{i}=15$ and $\sum_{i=1}^{100}{b}_{i}=-12.$ In the following exercises, compute the sums.

**4.** $\sum_{i=1}^{100}({a}_{i}+{b}_{i})$

**5.** $\sum_{i=1}^{100}({a}_{i}-{b}_{i})$

**Solution.** $15-(-12)=27$

**6.** $\sum_{i=1}^{100}(3{a}_{i}-4{b}_{i})$

**7.** $\sum_{i=1}^{100}(5{a}_{i}+4{b}_{i})$

**Solution.** $5(15)+4(-12)=27$

In the following exercises, use summation properties and formulas to rewrite and evaluate the sums.

**8.** $\sum_{k=1}^{20}100({k}^{2}-5k+1)$

**9.** $\sum_{j=1}^{50}({j}^{2}-2j)$

**Solution.** $\sum_{j=1}^{50}{j}^{2}-2\sum_{j=1}^{50}j=\frac{(50)(51)(101)}{6}-\frac{2(50)(51)}{2}=40,375$

**10.** $\sum_{j=11}^{20}({j}^{2}-10j)$

**11.** $\sum_{k=1}^{25}[{(2k)}^{2}-100k]$

**Solution.** $4\sum_{k=1}^{25}{k}^{2}-100\sum_{k=1}^{25}k=\frac{4(25)(26)(51)}{6}-50(25)(26)=-10,400$

Let ${L}_{n}$ denote the left-endpoint sum using *n* subintervals and let ${R}_{n}$ denote the corresponding right-endpoint sum. In the following exercises, compute the indicated left and right sums for the given functions on the indicated interval.

**12.** *L*₄ for $f(x)=\frac{1}{x-1}$ on $[2,3]$

**13.** *R*₄ for $g(x)=\cos  (pix)$ on $[0,1]$

**Solution.** ${R}_{4}=-0.25$

**14.** *L*₆ for $f(x)=\frac{1}{x(x-1)}$ on $[2,5]$

**15.** *R*₆ for $f(x)=\frac{1}{x(x-1)}$ on $[2,5]$

**Solution.** ${R}_{6}=0.372$

**16.** *R*₄ for $\frac{1}{{x}^{2}+1}$ on $[-2,2]$

**17.** *L*₄ for $\frac{1}{{x}^{2}+1}$ on $[-2,2]$

**Solution.** ${L}_{4}=2.20$

**18.** *R*₈ for ${x}^{2}-2x+1$ on $[0,2]$

**19.** *L*₈ for ${x}^{2}-2x+1$ on $[0,2]$

**Solution.** ${L}_{8}=0.6875$

**20.** Compute the left and right Riemann sums—*L*₄ and *R*₄, respectively—for $f(x)=(2-|x|)$ on $[-2,2].$ Compute their average value and compare it with the area under the graph of *f*.

**21.** Compute the left and right Riemann sums—*L*₆ and *R*₆, respectively—for $f(x)=(3-|3-x|)$ on $[0,6].$ Compute their average value and compare it with the area under the graph of *f*.

**Solution.** ${L}_{6}=9.000={R}_{6}.$ The graph of *f* is a triangle with area 9.

**22.** Compute the left and right Riemann sums—*L*₄ and *R*₄, respectively—for $f(x)=\sqrt{4-{x}^{2}}$ on $[-2,2]$ and compare their values.

**23.** Compute the left and right Riemann sums—*L*₆ and *R*₆, respectively—for $f(x)=\sqrt{9-{(x-3)}^{2}}$ on $[0,6]$ and compare their values.

**Solution.** ${L}_{6}=13.12899={R}_{6}.$ They are equal.

Express the following endpoint sums in sigma notation but do not evaluate them.

**24.** *L*₃₀ for $f(x)={x}^{2}$ on $[1,2]$

**25.** *L*₁₀ for $f(x)=\sqrt{4-{x}^{2}}$ on $[-2,2]$

**Solution.** ${L}_{10}=\frac{4}{10}\sum_{i=1}^{10}\sqrt{4-(-2+4\frac{(i-1)}{10}{)}^{2}}$

**26.** *R*₂₀ for $f(x)=\sin  \;x$ on $[0,pi]$

**27.** *R*₁₀₀ for $\ln  \;x$ on $[1,e]$

**Solution.** ${R}_{100}=\frac{e-1}{100}\sum_{i=1}^{100}\ln  (1+(e-1)\frac{i}{100})$

In the following exercises, graph the function then use a calculator or a computer program to evaluate the following left and right endpoint sums. If the two agree, say "neither."

**28.** **[T]** *L*₁₀₀ and *R*₁₀₀ for $y={x}^{2}-x+3$ on the interval $[-1,1]$

**29.** **[T]** *L*₁₀₀ and *R*₁₀₀ for $y={x}^{2}$ on the interval $[0,1]$

**Solution.**

![A graph of the given function on the interval (0, 1). It is set up for a left endpoint approximation and is an underestimate because the function is increasing. Ten rectangles are shown for visual clarity, but this behavior persists for more rectangles.](images/CNX_Calc_Figure_05_01_207.jpg)

${R}_{100}=0.33835,{L}_{100}=0.32835.$ The plot shows that the left Riemann sum is an underestimate because the function is increasing. Similarly, the right Riemann sum is an overestimate. The area lies between the left and right Riemann sums. Ten rectangles are shown for visual clarity. This behavior persists for more rectangles.

**30.** **[T]** *L*₅₀ and *R*₅₀ for $y=\frac{x+1}{{x}^{2}-1}$ on the interval $[2,4]$

**31.** **[T]** *L*₁₀₀ and *R*₁₀₀ for $y={x}^{3}+2$ on the interval $[-1,1]$

**Solution.**

![A graph of the given function over (-1,1) set up for a left endpoint approximation. It is an underestimate since the function is increasing. Ten rectangles are shown for visual clarity, but this behavior persists for more rectangles.](images/CNX_Calc_Figure_05_01_209.jpg)

${L}_{100}=3.980,{R}_{100}=4.020,{R}_{100}>{L}_{100}.$ The left endpoint sum is an underestimate because the function is increasing. Similarly, a right endpoint approximation is an overestimate. The area lies between the left and right endpoint estimates.

**32.** **[T]** *L*₅₀ and *R*₅₀ for $y=\tan  (x)$ on the interval $[0,\frac{pi}{4}]$

**33.** **[T]** *L*₁₀₀ and *R*₁₀₀ for $y={e}^{2x}$ on the interval $[-1,1]$

**Solution.**

![A graph of the given function over the interval -1 to 1 set up for a left endpoint approximation. It is an underestimate since the function is increasing. Ten rectangles are shown for isual clarity, but this behavior persists for more rectangles.](images/CNX_Calc_Figure_05_01_211.jpg)

${L}_{100}=3.555,{R}_{100}=3.700$ The plot shows that the left Riemann sum is an underestimate because the function is increasing. Ten rectangles are shown for visual clarity. This behavior persists for more rectangles.

**34.** Let *tⱼ* denote the time that it took Tejay van Garteren to ride the *j*th stage of the Tour de France in 2014. If there were a total of 21 stages, interpret $\sum_{j=1}^{21}{t}_{j}.$

**35.** Let ${r}_{j}$ denote the total rainfall in Portland on the *j*th day of the year in 2009. Interpret $\sum_{j=1}^{31}{r}_{j}.$

**Solution.** The sum represents the cumulative rainfall in January 2009.

**36.** Let ${d}_{j}$ denote the hours of daylight and ${delta}_{j}$ denote the increase in the hours of daylight from day $j-1$ to day *j* in Fargo, North Dakota, on the *j*th day of the year. Interpret ${d}_{1}+\sum_{j=2}^{365}{delta}_{j}.$

**37.** To help get in shape, Joe gets a new pair of running shoes. If Joe runs 1 mi each day in week 1 and adds $\frac{1}{10}$ mi to his daily routine each week, what is the total mileage on Joe’s shoes after 25 weeks?

**Solution.** The total mileage is $7\;\times \;\sum_{i=1}^{25}(1+\frac{(i-1)}{10})=7\;\times \;25+\frac{7}{10}\;\times \;12\;\times \;25=385\;\text{mi}.$

**38.** The following table gives approximate values of the average annual atmospheric rate of increase in carbon dioxide (CO₂) each decade since 1960, in parts per million (ppm). Estimate the total increase in atmospheric CO₂ between 1964 and 2013.

**39.** The following table gives the approximate increase in sea level in inches over 20 years starting in the given year. Estimate the net change in mean sea level from 1870 to 2010.

**Solution.** Add the numbers to get 8.1-in. net increase.

**40.** The following table gives the approximate increase in dollars in the average price of a gallon of gas per decade since 1950. If the average price of a gallon of gas in 2010 was `$`2.60, what was the average price of a gallon of gas in 1950?

**41.** The following table gives the percent growth of the U.S. population beginning in July of the year indicated. If the U.S. population was 281,421,906 in July 2000, estimate the U.S. population in July 2010.

(*Hint:* To obtain the population in July 2001, multiply the population in July 2000 by 1.0112 to get 284,573,831.)

**Solution.** 309,389,957

In the following exercises, estimate the areas under the curves by computing the left Riemann sums, *L*₈.

**42.** ![A graph of a function that increases linearly with a slope of 1 from (0,1) to (3,4). It curves from (3,4) to (5,4), changing direction from increasing to decreasing at (4,5). Finally, it decreases linearly with a slope of 1 from (5,4) to (8,1).](images/CNX_Calc_Figure_05_01_201.jpg)

**43.** ![The graph of a smooth curve going through the points (0,3), (1,2), (2,1), (3,2), (4,3), (5,4), (6,5), (7,4), and (8,3).](images/CNX_Calc_Figure_05_01_202.jpg)

**Solution.** ${L}_{8}=3+2+1+2+3+4+5+4=24$

**44.** ![The graph of a smooth curve going through the points (0,0), (1,1), (2,2), (3,1), (4,3), (5,2), (6,4), (7,5), and (8,7).](images/CNX_Calc_Figure_05_01_203.jpg)

**45.** ![The graph of a smooth curve going through the points (0, 3), (1, 5), (2, 7), (3, 6), (4, 8), (5, 6), (6, 5), (7, 4), and (8, 6).](images/CNX_Calc_Figure_05_01_204.jpg)

**Solution.** ${L}_{8}=3+5+7+6+8+6+5+4=44$

**46.** **[T]** Use a computer algebra system to compute the Riemann sum, ${L}_{N},$ for $N=10,30,50$ for $f(x)=\sqrt{1-{x}^{2}}$ on $[-1,1].$

**47.** **[T]** Use a computer algebra system to compute the Riemann sum, *LN*, for $N=10,30,50$ for $f(x)=\frac{1}{\sqrt{1+{x}^{2}}}$ on $[-1,1].$

**Solution.** ${L}_{10}\approx 1.7604,{L}_{30}\approx 1.7625,{L}_{50}\approx 1.76265$

**48.** **[T]** Use a computer algebra system to compute the Riemann sum, *LN*, for $N=10,30,50$ for $f(x)={\sin  }^{2}x$ on $[0,2pi].$ Compare these estimates with *π*.

In the following exercises, use a calculator or a computer program to evaluate the endpoint sums *RN* and *LN* for $N=1,10,100.$ How do these estimates compare with the exact answers, which you can find via geometry?

**49.** **[T]** $y=\cos  (pix)$ on the interval $[0,1]$

**Solution.** ${R}_{1}=-1,{L}_{1}=1,{R}_{10}=-0.1,{L}_{10}=0.1,{L}_{100}=0.01,$ and ${R}_{100}=-0.01.$ By symmetry of the graph, the exact area is zero.

**50.** **[T]** $y=3x+2$ on the interval $[3,5]$

In the following exercises, use a calculator or a computer program to evaluate the endpoint sums *RN* and *LN* for $N=1,10,100.$

**51.** **[T]** $y={x}^{4}-5{x}^{2}+4$ on the interval $[-2,2],$ which has an exact area of $\frac{32}{15}$

**Solution.** ${R}_{1}=0,{L}_{1}=0,{R}_{10}=2.4499,{L}_{10}=2.4499,{R}_{100}=2.1365,{L}_{100}=2.1365$

**52.** **[T]** $y=\ln  \;x$ on the interval $[1,2],$ which has an exact area of $2\;\ln  (2)-1$

**53.** Explain why, if $f(a)\ge 0$ and *f* is increasing on $[a,b],$ that the left endpoint estimate is a lower bound for the area below the graph of *f* on $[a,b].$

**Solution.** If $[c,d]$ is a subinterval of $[a,b]$ under one of the left-endpoint sum rectangles, then the area of the rectangle contributing to the left-endpoint estimate is $f(c)(d-c).$ But, $f(c)\le f(x)$ for $c\le x\le d,$ so the area under the graph of *f* between *c* and *d* is $f(c)(d-c)$ plus the area below the graph of *f* but above the horizontal line segment at height $f(c),$ which is positive. As this is true for each left-endpoint sum interval, it follows that the left Riemann sum is less than or equal to the area below the graph of *f* on $[a,b].$

**54.** Explain why, if $f(b)\ge 0$ and *f* is decreasing on $[a,b],$ that the left endpoint estimate is an upper bound for the area below the graph of *f* on $[a,b].$

**55.** Show that, in general, ${R}_{N}-{L}_{N}=(b-a)\;\times \;\frac{f(b)-f(a)}{N}.$

**Solution.** ${L}_{N}=\frac{b-a}{N}\sum_{i=1}^{N}f(a+(b-a)\frac{i-1}{N})=\frac{b-a}{N}\sum_{i=0}^{N-1}f(a+(b-a)\frac{i}{N})$ and ${R}_{N}=\frac{b-a}{N}\sum_{i=1}^{N}f(a+(b-a)\frac{i}{N}).$ The left sum has a term corresponding to $i=0$ and the right sum has a term corresponding to $i=N.$ In ${R}_{N}-{L}_{N},$ any term corresponding to $i=1,2\text{,}\dots \text{,}\;N-1$ occurs once with a plus sign and once with a minus sign, so each such term cancels and one is left with ${R}_{N}-{L}_{N}=\frac{b-a}{N}(f(a+(b-a))\frac{N}{N})-(f(a)+(b-a)\frac{0}{N})=\frac{b-a}{N}(f(b)-f(a)).$

**56.** Explain why, if *f* is increasing on $[a,b],$ the error between either *LN* or *RN* and the area *A* below the graph of *f* is at most $(b-a)\frac{f(b)-f(a)}{N}.$

**57.** For each of the three graphs:

1. Obtain a lower bound $L(A)$ for the area enclosed by the curve by adding the areas of the squares *enclosed completely* by the curve.
2. Obtain an upper bound $U(A)$ for the area by adding to $L(A)$ the areas $B(A)$ of the squares *enclosed partially* by the curve.
  images/CNX_Calc_Figure_05_01_212.jpg

**Solution.** Graph 1: a. $L(A)=0,B(A)=20;$ b. $U(A)=20.$ Graph 2: a. $L(A)=9;$ b. $B(A)=11,U(A)=20.$ Graph 3: a. $L(A)=11.0;$ b. $B(A)=4.5,U(A)=15.5.$

**58.** In the previous exercise, explain why $L(A)$ gets no smaller while $U(A)$ gets no larger as the squares are subdivided into four boxes of equal area.

**59.** A unit circle is made up of *n* wedges equivalent to the inner wedge in the figure. The base of the inner triangle is 1 unit and its height is 
$\sin  (\frac{2pi}{n}).$ The base of the outer triangle is 
$B=\cos  (\frac{pi}{n})+\sin  (\frac{pi}{n})\tan  (\frac{pi}{n})$ and the height is $H=B\;\sin  (\frac{2pi}{n}).$ Use this information to argue that the area of a unit circle is equal to *π*.

![A wedge of a circle cut at an acute angle theta = 2pi / n. Several extra lines are drawn. The first is a line A connecting the ends of the two radii, creating a triangle. The second is another line B parallel to the A, connecting the radii a few units in from each endpoint. A concentric curve C connects the endpoints of B and is tangent to A near its midpoint. The area between this curve C and the edge of the circle is shaded in pink, and the rest of the wedge is purple. A final concentric curve is drawn very close to angle theta.](images/CNX_Calc_Figure_05_01_213.jpg)

**Solution.** Let *A* be the area of the unit circle. The circle encloses *n* congruent triangles each of area $\frac{\sin  (\frac{2pi}{n})}{2},$ so $\frac{n}{2}\sin  (\frac{2pi}{n})\le A.$ Similarly, the circle is contained inside *n* congruent triangles each of area $\frac{BH}{2}=\frac{1}{2}{\left( \cos \left( \frac{\mathrm{π}}{n} \right)+\sin \left( \frac{\mathrm{π}}{n} \right)\tan \left( \frac{\mathrm{π}}{n} \right) \right)}^{2}\sin \left( \frac{2\mathrm{π}}{n} \right),$ so $A\le \frac{n}{2}\sin  (\frac{2pi}{n})(\cos  (\frac{pi}{n})+\sin  (\frac{pi}{n})\tan  {(\frac{pi}{n}))}^{2}.$ As $n\to \infty ,\frac{n}{2}\sin  (\frac{2pi}{n})=\frac{\;\sin  (\frac{2pi}{n})}{(\frac{2}{n})}Α\to pi,$ so we conclude $pi\le A.$ Also, as $n\to \infty ,\cos  (\frac{pi}{n})+\sin  (\frac{pi}{n})\tan  (\frac{pi}{n})\to 1,$ so we also have $A\le pi.$ By the squeeze theorem for limits, we conclude that $A=pi.$

### Key Terms

- **left-endpoint approximation** — an approximation of the area under a curve computed by using the left endpoint of each subinterval to calculate the height of the vertical sides of each rectangle
- **lower sum** — a sum obtained by using the minimum value of $f(x)$ on each subinterval
- **partition** — a set of points that divides an interval into subintervals
- **regular partition** — a partition in which the subintervals all have the same width
- **riemann sum** — an estimate of the area under the curve of the form $A\approx \sum_{i=1}^{n}f({x}_{i}^{*})\Delta x$
- **right-endpoint approximation** — the right-endpoint approximation is an approximation of the area of the rectangles under a curve using the right endpoint of each subinterval to construct the vertical sides of each rectangle
- **sigma notation** — (also, **summation notation**) the Greek letter sigma (Σ) indicates addition of the values; the values of the index above and below the sigma indicate where to begin the summation and where to end it
- **upper sum** — a sum obtained by using the maximum value of $f(x)$ on each subinterval


## 1.2. The Definite Integral


**Learning Objectives.**

- State the definition of the definite integral.
- Explain the terms integrand, limits of integration, and variable of integration.
- Explain when a function is integrable.
- Describe the relationship between the definite integral and net area.
- Use geometry and the properties of definite integrals to evaluate them.
- Calculate the average value of a function.

In the preceding section we defined the area under a curve in terms of Riemann sums:

$$A=\lim_{n\to \infty }\sum_{i=1}^{n}f({x}_{i}^{*})\Delta x.$$

However, this definition came with restrictions. We required $f(x)$ to be continuous and nonnegative. Unfortunately, real-world problems don’t always meet these restrictions. In this section, we look at how to apply the concept of the area under the curve to a broader set of functions through the use of the definite integral.

### Definition and Notation

The definite integral generalizes the concept of the area under a curve. We lift the requirements that $f(x)$ be continuous and nonnegative, and define the definite integral as follows.

> **Definition.** If $f(x)$ is a function defined on an interval $[a,b],$ the *definite integral* of *f* from *a* to *b* is given by
> $${\int }_{a}^{b}f(x)dx=\lim_{n\to \infty }\sum_{i=1}^{n}f({x}_{i}^{*})\Delta x,$$
> provided the limit exists. If this limit exists, the function $f(x)$ is said to be integrable on $[a,b],$ or is an *integrable function*.

The integral symbol in the previous definition should look familiar. We have seen similar notation in the chapter on Applications of Derivatives, where we used the indefinite integral symbol (without the *a* and *b* above and below) to represent an antiderivative. Although the notation for indefinite integrals may look similar to the notation for a definite integral, they are not the same. A definite integral is a number. An indefinite integral is a family of functions. Later in this chapter we examine how these concepts are related. However, close attention should always be paid to notation so we know whether we’re working with a definite integral or an indefinite integral.

Integral notation goes back to the late seventeenth century and is one of the contributions of Gottfried Wilhelm Leibniz, who is often considered to be the codiscoverer of calculus, along with Isaac Newton. The integration symbol ∫ is an elongated S, suggesting sigma or summation. On a definite integral, above and below the summation symbol are the boundaries of the interval, $[a,b].$ The numbers *a* and *b* are *x*-values and are called the *limits of integration*; specifically, *a* is the lower limit and *b* is the upper limit. To clarify, we are using the word *limit* in two different ways in the context of the definite integral. First, we talk about the limit of a sum as $n\to \infty .$ Second, the boundaries of the region are called the *limits of integration*.

We call the function $f(x)$ the *integrand*, and the *dx* indicates that $f(x)$ is a function with respect to *x*, called the *variable of integration*. Note that, like the index in a sum, the variable of integration is a dummy variable, and has no impact on the computation of the integral. We could use any variable we like as the variable of integration:

$${\int }_{a}^{b}f(x)dx={\int }_{a}^{b}f(t)dt={\int }_{a}^{b}f(u)du$$

Previously, we discussed the fact that if $f(x)$ is continuous on $[a,b],$ then the limit $\lim_{n\to \infty }\sum_{i=1}^{n}f({x}_{i}^{*})\Delta x$ exists and is unique. This leads to the following theorem, which we state without proof.

> **Continuous Functions Are Integrable.** If $f(x)$ is continuous on $[a,b],$ then *f* is integrable on $[a,b].$

Functions that are not continuous on $[a,b]$ may still be integrable, depending on the nature of the discontinuities. For example, functions continuous on a closed interval, apart from a finite number of jump discontinuities, are integrable.

It is also worth noting here that we have retained the use of a regular partition in the Riemann sums. This restriction is not strictly necessary. Any partition can be used to form a Riemann sum. However, if a nonregular partition is used to define the definite integral, it is not sufficient to take the limit as the number of subintervals goes to infinity. Instead, we must take the limit as the width of the largest subinterval goes to zero. This introduces a little more complex notation in our limits and makes the calculations more difficult without really gaining much additional insight, so we stick with regular partitions for the Riemann sums.

**Example 1.7.** *Evaluating an Integral Using the Definition.* Use the definition of the definite integral to evaluate ${\int }_{0}^{2}{x}^{2}dx.$ Use a right-endpoint approximation to generate the Riemann sum.

**Solution.** We first want to set up a Riemann sum. Based on the limits of integration, we have $a=0$ and $b=2.$ For $i=0,1,2\text{,}\dots \text{,}\;n,$ let $P=\{{x}_{i}\}$ be a regular partition of $[0,2].$ Then

$$\Delta x=\frac{b-a}{n}=\frac{2}{n}.$$

Since we are using a right-endpoint approximation to generate Riemann sums, for each *i*, we need to calculate the function value at the right endpoint of the interval $[{x}_{i-1},{x}_{i}].$ The right endpoint of the interval is ${x}_{i},$ and since *P* is a regular partition,

$${x}_{i}={x}_{0}+i\Delta x=0+i[\frac{2}{n}]=\frac{2i}{n}.$$

Thus, the function value at the right endpoint of the interval is

$$f({x}_{i})={x}_{i}^{2}={(\frac{2i}{n})}^{2}=\frac{4{i}^{2}}{{n}^{2}}.$$

Then the Riemann sum takes the form

$$\sum_{i=1}^{n}f({x}_{i})\Delta x=\sum_{i=1}^{n}(\frac{4{i}^{2}}{{n}^{2}})\frac{2}{n}=\sum_{i=1}^{n}\frac{8{i}^{2}}{{n}^{3}}=\frac{8}{{n}^{3}}\sum_{i=1}^{n}{i}^{2}.$$

Using the summation formula for $\sum_{i=1}^{n}{i}^{2},$ we have

$$\begin{matrix}\sum_{i=1}^{n}f({x}_{i})\Delta x & =\frac{8}{{n}^{3}}\sum_{i=1}^{n}{i}^{2}\\\\\\\\ & =\frac{8}{{n}^{3}}[\frac{n(n+1)(2n+1)}{6}]\\ & =\frac{8}{{n}^{3}}[\frac{2{n}^{3}+3{n}^{2}+n}{6}]\\ & =\frac{16{n}^{3}+24{n}^{2}+8n}{6{n}^{3}}\\ & =\frac{8}{3}+\frac{4}{n}+\frac{8}{6{n}^{2}}.\end{matrix}$$

Now, to calculate the definite integral, we need to take the limit as $n\to \infty .$ We get

$$\begin{matrix}{\int }_{0}^{2}{x}^{2}dx & =\lim_{n\to \infty }\sum_{i=1}^{n}f({x}_{i})\Delta x\\\\\\ & =\lim_{n\to \infty }(\frac{8}{3}+\frac{4}{n}+\frac{8}{6{n}^{2}})\\ & =\lim_{n\to \infty }(\frac{8}{3})+\lim_{n\to \infty }(\frac{4}{n})+\lim_{n\to \infty }(\frac{8}{6{n}^{2}})\\ & =\frac{8}{3}+0+0=\frac{8}{3}.\end{matrix}$$

**Checkpoint 1.7.** Use the definition of the definite integral to evaluate ${\int }_{0}^{3}(2x-1)dx.$ Use a right-endpoint approximation to generate the Riemann sum.

**Solution.** 6

**Hint.** Use the solving strategy from Section 1.3.

### Evaluating Definite Integrals

Evaluating definite integrals this way can be quite tedious because of the complexity of the calculations. Later in this chapter we develop techniques for evaluating definite integrals *without* taking limits of Riemann sums. However, for now, we can rely on the fact that definite integrals represent the area under the curve, and we can evaluate definite integrals by using geometric formulas to calculate that area. We do this to confirm that definite integrals do, indeed, represent areas, so we can then discuss what to do in the case of a curve of a function dropping below the *x*-axis.

**Example 1.8.** *Using Geometric Formulas to Calculate Definite Integrals.* Use the formula for the area of a circle to evaluate ${\int }_{3}^{6}\sqrt{9-{(x-3)}^{2}}dx.$

**Solution.** The function describes a semicircle with radius 3. To find

$${\int }_{3}^{6}\sqrt{9-{(x-3)}^{2}}dx,$$

we want to find the area under the curve over the interval $[3,6].$ The formula for the area of a circle is $A=pi{r}^{2}.$ The area of a semicircle is just one-half the area of a circle, or $A=(\frac{1}{2})pi{r}^{2}.$ The shaded area in Figure 1.15 covers one-half of the semicircle, or $A=(\frac{1}{4})pi{r}^{2}.$ Thus,

$$\begin{matrix}\\\\{\int }_{3}^{6}\sqrt{9-{(x-3)}^{2}} & =\frac{1}{4}pi{(3)}^{2}\\ & =\frac{9}{4}pi\\ & \approx 7.069.\end{matrix}$$

![The value of the integral of the function $f(x)$ over the interval $(3,6)$ is the area of the shaded region.](images/CNX_Calc_Figure_05_02_009.jpg)

**Checkpoint 1.8.** Use the formula for the area of a trapezoid to evaluate ${\int }_{2}^{4}(2x+3)dx.$

**Solution.** 18 square units

**Hint.** Graph the function $f(x)$ and calculate the area under the function on the interval $[2,4].$

### Area and the Definite Integral

When we defined the definite integral, we lifted the requirement that $f(x)$ be nonnegative. But how do we interpret “the area under the curve” when $f(x)$ is negative?

#### Net Signed Area

Let us return to the Riemann sum. Consider, for example, the function $f(x)=2-2{x}^{2}$ (shown in Figure 1.16) on the interval $[0,2].$ Use $n=8$ and choose $\{{x}_{i}^{*}\text{\}}$ as the left endpoint of each interval. Construct a rectangle on each subinterval of height $f({x}_{i}^{*})$ and width Δ*x*. When $f({x}_{i}^{*})$ is positive, the product $f({x}_{i}^{*})\Delta x$ represents the area of the rectangle, as before. When $f({x}_{i}^{*})$ is negative, however, the product $f({x}_{i}^{*})\Delta x$ represents the *negative* of the area of the rectangle. The Riemann sum then becomes

$$\sum_{i=1}^{8}f({x}_{i}^{*})\Delta x=(\text{Area of rectangles above the}\;x\text{-axis})-(\text{Area of rectangles below the}\;x\text{-axis})$$

![For a function that is partly negative, the Riemann sum is the area of the rectangles above the *x*-axis less the area of the rectangles below the *x*-axis.](images/CNX_Calc_Figure_05_02_003.jpg)

Taking the limit as $n\to \infty ,$ the Riemann sum approaches the area between the curve above the *x*-axis and the *x*-axis, less the area between the curve below the *x*-axis and the *x*-axis, as shown in Figure 1.17. Then,

$$\begin{matrix}{\int }_{0}^{2}f(x)dx & =\lim_{n\to \infty }\sum_{i=1}^{n}f({c}_{i})\Delta x\\ & ={A}_{1}-{A}_{2}.\end{matrix}$$

The quantity ${A}_{1}-{A}_{2}$ is called the *net signed area*.

![In the limit, the definite integral equals area *A*₁ less area *A*₂, or the net signed area.](images/CNX_Calc_Figure_05_02_002.jpg)

Notice that net signed area can be positive, negative, or zero. If the area above the *x*-axis is larger, the net signed area is positive. If the area below the *x*-axis is larger, the net signed area is negative. If the areas above and below the *x*-axis are equal, the net signed area is zero.

**Example 1.9.** *Finding the Net Signed Area.* Find the net signed area between the curve of the function $f(x)=2x$ and the *x*-axis over the interval $[-3,3].$

**Solution.** The function produces a straight line that forms two triangles: one from $x=-3$ to $x=0$ and the other from $x=0$ to $x=3$ (Figure 1.18). Using the geometric formula for the area of a triangle, $A=\frac{1}{2}bh,$ the area of triangle *A*₁, above the axis, is

$${A}_{1}=\frac{1}{2}3(6)=9,$$

where 3 is the base and $2(3)=6$ is the height. The area of triangle *A*₂, below the axis, is

$${A}_{2}=\frac{1}{2}(3)(6)=9,$$

where 3 is the base and 6 is the height. Thus, the net area is

$${\int }_{-3}^{3}2xdx={A}_{1}-{A}_{2}=9-9=0.$$

![The area above the curve and below the *x*-axis equals the area below the curve and above the *x*-axis.](images/CNX_Calc_Figure_05_02_005.jpg)

**Analysis.** If *A*₁ is the area above the *x*-axis and *A*₂ is the area below the *x*-axis, then the net area is ${A}_{1}-{A}_{2}.$ Since the areas of the two triangles are equal, the net area is zero.

**Checkpoint 1.9.** Find the net signed area of $f(x)=x-2$ over the interval $[0,6],$ illustrated in the following image.

![A graph of an increasing line going through (-2,-4), (0,-2), (2,0), (4,2) and (6,4). The area above the curve in quadrant four is shaded blue and labeled A2, and the area under the curve and to the left of x=6 in quadrant one is shaded and labeled A1.](images/CNX_Calc_Figure_05_02_006.jpg)

**Solution.** 6

**Hint.** Use the solving method described in Example 1.9.

#### Total Area

One application of the definite integral is finding displacement when given a velocity function. If $v(t)$ represents the velocity of an object as a function of time, then the area under the curve tells us how far the object is from its original position. This is a very important application of the definite integral, and we examine it in more detail later in the chapter. For now, we’re just going to look at some basics to get a feel for how this works by studying constant velocities.

When velocity is a constant, the area under the curve is just velocity times time. This idea is already very familiar. If a car travels away from its starting position in a straight line at a speed of 70 mph for 2 hours, then it is 140 mi away from its original position (Figure 1.19). Using integral notation, we have

$${\int }_{0}^{2}70dt=140.$$

![The area under the curve $v(t)=70$ tells us how far the car is from its starting point at a given time.](images/CNX_Calc_Figure_05_02_015.jpg)

In the context of displacement, net signed area allows us to take direction into account. If a car travels straight north at a speed of 60 mph for 2 hours, it is 120 mi north of its starting position. If the car then turns around and travels south at a speed of 40 mph for 3 hours, it will be back at it starting position (Figure 1.20). Again, using integral notation, we have

$$\begin{matrix}{\int }_{0}^{2}60dt+{\int }_{2}^{5}-40dt & =120-120\\ & =0.\end{matrix}$$

In this case the displacement is zero.

![The area above the axis and the area below the axis are equal, so the net signed area is zero.](images/CNX_Calc_Figure_05_02_016.jpg)

Suppose we want to know how far the car travels overall, regardless of direction. In this case, we want to know the area between the curve and the *x*-axis, regardless of whether that area is above or below the axis. This is called the *total area*.

Graphically, it is easiest to think of calculating total area by adding the areas above the axis and the areas below the axis (rather than subtracting the areas below the axis, as we did with net signed area). To accomplish this mathematically, we use the absolute value function. Thus, the total distance traveled by the car is

$$\begin{matrix}{\int }_{0}^{2}|60|dt+{\int }_{2}^{5}|-40|dt & ={\int }_{0}^{2}60dt+{\int }_{2}^{5}40dt\\ & =120+120\\ & =240.\end{matrix}$$

Bringing these ideas together formally, we state the following definitions.

> **Definition.** Let $f(x)$ be an integrable function defined on an interval $[a,b].$ Let *A*₁ represent the area between $f(x)$ and the *x*-axis that lies *above* the axis and let *A*₂ represent the area between $f(x)$ and the *x*-axis that lies *below* the axis. Then, the **net signed area** between $f(x)$ and the *x*-axis is given by
> $${\int }_{a}^{b}f(x)dx={A}_{1}-{A}_{2}.$$
> The **total area** between $f(x)$ and the *x*-axis is given by
> $${\int }_{a}^{b}|f(x)|dx={A}_{1}+{A}_{2}.$$

**Example 1.10.** *Finding the Total Area.* Find the total area between $f(x)=x-2$ and the *x*-axis over the interval $[0,6].$

**Solution.** Calculate the *x*-intercept as $(2,0)$ (set $y=0,$ solve for *x*). To find the total area, take the area below the *x*-axis over the subinterval $[0,2]$ and add it to the area above the *x*-axis on the subinterval $[2,6]$ (Figure 1.21).

![The total area between the line and the x-axis over $(0,6)$ is *A*₂ plus *A*₁.](images/CNX_Calc_Figure_05_02_008.jpg)

We have

$${\int }_{0}^{6}|(x-2)|dx={A}_{2}+{A}_{1}.$$

Then, using the formula for the area of a triangle, we obtain

$${A}_{2}=\frac{1}{2}bh=\frac{1}{2}\cdot  2\cdot  2=2$$

$${A}_{1}=\frac{1}{2}bh=\frac{1}{2}\cdot  4\cdot  4=8.$$

The total area, then, is

$${A}_{1}+{A}_{2}=8+2=10.$$

**Checkpoint 1.10.** Find the total area between the function $f(x)=2x$ and the *x*-axis over the interval $[-3,3].$

**Solution.** 18

**Hint.** Review the solving strategy in Example 1.10.

### Properties of the Definite Integral

The properties of indefinite integrals apply to definite integrals as well. Definite integrals also have properties that relate to the limits of integration. These properties, along with the rules of integration that we examine later in this chapter, help us manipulate expressions to evaluate definite integrals.

> **Rule: Properties of the Definite Integral.**
> 1. $${\int }_{a}^{a}f(x)dx=0$$
>   If the limits of integration are the same, the integral is just a line and contains no area.
> 2. $${\int }_{b}^{a}f(x)dx=-{\int }_{a}^{b}f(x)dx$$
>   If the limits are reversed, then place a negative sign in front of the integral.
> 3. $${\int }_{a}^{b}[f(x)+g(x)]dx={\int }_{a}^{b}f(x)dx+{\int }_{a}^{b}g(x)dx$$
>   The integral of a sum is the sum of the integrals.
> 4. $${\int }_{a}^{b}[f(x)-g(x)]dx={\int }_{a}^{b}f(x)dx-{\int }_{a}^{b}g(x)dx$$
>   The integral of a difference is the difference of the integrals.
> 5. $${\int }_{a}^{b}cf(x)dx=c{\int }_{a}^{b}f(x)dx$$
>   for constant *c*. The integral of the product of a constant and a function is equal to the constant multiplied by the integral of the function.
> 6. $${\int }_{a}^{b}f(x)dx={\int }_{a}^{c}f(x)dx+{\int }_{c}^{b}f(x)dx$$
>   Although this formula normally applies when *c* is between *a* and *b*, the formula holds for all values of *a*, *b*, and *c*, provided $f(x)$ is integrable on the largest interval.

**Example 1.11.** *Using the Properties of the Definite Integral.* Use the properties of the definite integral to express the definite integral of $f(x)=-3{x}^{3}+2x+2$ over the interval $[-2,1]$ as the sum of three definite integrals.

**Solution.** Using integral notation, we have ${\int }_{-2}^{1}(-3{x}^{3}+2x+2)dx.$ We apply properties 3. and 5. to get

$$\begin{matrix}{\int }_{-2}^{1}(-3{x}^{3}+2x+2)dx & ={\int }_{-2}^{1}-3{x}^{3}dx+{\int }_{-2}^{1}2xdx+{\int }_{-2}^{1}2dx\\ & =-3{\int }_{-2}^{1}{x}^{3}dx+2{\int }_{-2}^{1}xdx+{\int }_{-2}^{1}2dx.\end{matrix}$$

**Checkpoint 1.11.** Use the properties of the definite integral to express the definite integral of $f(x)=6{x}^{3}-4{x}^{2}+2x-3$ over the interval $[1,3]$ as the sum of four definite integrals.

**Solution.** $6{\int }_{1}^{3}{x}^{3}dx-4{\int }_{1}^{3}{x}^{2}dx+2{\int }_{1}^{3}xdx-{\int }_{1}^{3}3dx$

**Hint.** Use the solving strategy from Example 1.11 and the properties of definite integrals.

**Example 1.12.** *Using the Properties of the Definite Integral.* If it is known that ${\int }_{0}^{8}f(x)dx=10$ and ${\int }_{0}^{5}f(x)dx=5,$ find the value of ${\int }_{5}^{8}f(x)dx.$

**Solution.** By property 6.,

$${\int }_{a}^{b}f(x)dx={\int }_{a}^{c}f(x)dx+{\int }_{c}^{b}f(x)dx.$$

Thus,

$$\begin{matrix}{\int }_{0}^{8}f(x)dx & = & {\int }_{0}^{5}f(x)dx+{\int }_{5}^{8}f(x)dx\\10 & = & 5+{\int }_{5}^{8}f(x)dx\\5 & = & {\int }_{5}^{8}f(x)dx.\end{matrix}$$

**Checkpoint 1.12.** If it is known that ${\int }_{1}^{5}f(x)dx=-3$ and ${\int }_{2}^{5}f(x)dx=4,$ find the value of ${\int }_{1}^{2}f(x)dx.$

**Solution.** −7

**Hint.** Use the solving strategy from Example 1.12 and the rule on properties of definite integrals.

#### Comparison Properties of Integrals

A picture can sometimes tell us more about a function than the results of computations. Comparing functions by their graphs as well as by their algebraic expressions can often give new insight into the process of integration. Intuitively, we might say that if a function $f(x)$ is above another function $g(x),$ then the area between $f(x)$ and the *x*-axis is greater than the area between $g(x)$ and the *x*-axis. This is true depending on the interval over which the comparison is made. The properties of definite integrals are valid whether $a<b,a=b,$ or $a>b.$ The following properties, however, concern only the case $a\le b,$ and are used when we want to compare the sizes of integrals.

> **Comparison Theorem.**
> 1. If $f(x)\ge 0$ for $a\le x\le b,$ then
>   $${\int }_{a}^{b}f(x)dx\ge 0.$$
> 2. If $f(x)\ge g(x)$ for $a\le x\le b,$ then
>   $${\int }_{a}^{b}f(x)dx\ge {\int }_{a}^{b}g(x)dx.$$
> 3. If *m* and *M* are constants such that $m\le f(x)\le M$ for $a\le x\le b,$ then
>   $$\begin{matrix}m(b-a) & \le {\int }_{a}^{b}f(x)dx\\ & \le M(b-a).\end{matrix}$$

**Example 1.13.** *Comparing Two Functions over a Given Interval.* Compare $f(x)=\sqrt{1+{x}^{2}}$ and $g(x)=\sqrt{1+x}$ over the interval $[0,1].$

**Solution.** Graphing these functions is necessary to understand how they compare over the interval $[0,1].$ Initially, when graphed on a graphing calculator, $f(x)$ appears to be above $g(x)$ everywhere. However, on the interval $[0,1],$ the graphs appear to be on top of each other. We need to zoom in to see that, on the interval $[0,1],g(x)$ is above $f(x).$ The two functions intersect at $x=0$ and $x=1$ (Figure 1.22).

![(a) The function $f(x)$ appears above the function $g(x)$ except over the interval $(0,1)$ (b) Viewing the same graph with a greater zoom shows this more clearly.](images/CNX_Calc_Figure_05_02_011.jpg)

We can see from the graph that over the interval $[0,1],g(x)\ge f(x).$ Comparing the integrals over the specified interval $[0,1],$ we also see that ${\int }_{0}^{1}g(x)dx\ge {\int }_{0}^{1}f(x)dx$ (Figure 1.23). The thin, red-shaded area shows just how much difference there is between these two integrals over the interval $[0,1].$

![(a) The graph shows that over the interval $(0,1),g(x)\ge f(x),$ where equality holds only at the endpoints of the interval. (b) Viewing the same graph with a greater zoom shows this more clearly.](images/CNX_Calc_Figure_05_02_012.jpg)

### Average Value of a Function

We often need to find the average of a set of numbers, such as an average test grade. Suppose you received the following test scores in your algebra class: 89, 90, 56, 78, 100, and 69. Your semester grade is your average of test scores and you want to know what grade to expect. We can find the average by adding all the scores and dividing by the number of scores. In this case, there are six test scores. Thus,

$$\frac{89+90+56+78+100+69}{6}=\frac{482}{6}\approx 80.33.$$

Therefore, your average test grade is approximately 80.33, which translates to a B− at most schools.

Suppose, however, that we have a function $v(t)$ that gives us the speed of an object at any time *t*, and we want to find the object’s average speed. The function $v(t)$ takes on an infinite number of values, so we can’t use the process just described. Fortunately, we can use a definite integral to find the average value of a function such as this.

Let $f(x)$ be continuous over the interval $[a,b]$ and let $[a,b]$ be divided into *n* subintervals of width $\Delta x=(b-a)\text{/}n.$ Choose a representative ${x}_{i}^{*}$ in each subinterval and calculate $f({x}_{i}^{*})$ for $i=1,2\text{,}\dots \text{,}\;n.$ In other words, consider each $f({x}_{i}^{*})$ as a sampling of the function over each subinterval. The average value of the function may then be approximated as

$$\frac{f({x}_{1}^{*})+f({x}_{2}^{*})+\cdots +f({x}_{n}^{*})}{n},$$

which is basically the same expression used to calculate the average of discrete values.

But we know $\Delta x=\frac{b-a}{n},$ so $n=\frac{b-a}{\Delta x},$ and we get

$$\frac{f({x}_{1}^{*})+f({x}_{2}^{*})+\cdots +f({x}_{n}^{*})}{n}=\frac{f({x}_{1}^{*})+f({x}_{2}^{*})+\cdots +f({x}_{n}^{*})}{\frac{(b-a)}{\Delta x}}.$$

Following through with the algebra, the numerator is a sum that is represented as $\sum_{i=1}^{n}f({x}_{i}^{*}),$ and we are dividing by a fraction. To divide by a fraction, invert the denominator and multiply. Thus, an approximate value for the average value of the function is given by

$$\begin{matrix}\frac{\sum_{i=1}^{n}f({x}_{i}^{*})}{\frac{(b-a)}{\Delta x}} & =(\frac{\Delta x}{b-a})\sum_{i=1}^{n}f({x}_{i}^{*})\\\\ & =(\frac{1}{b-a})\sum_{i=1}^{n}f({x}_{i}^{*})\Delta x.\end{matrix}$$

This is a Riemann sum. Then, to get the *exact* average value, take the limit as *n* goes to infinity. Thus, the average value of a function is given by

$$\frac{1}{b-a}\lim_{n\to \infty }\sum_{i=1}^{n}f({x}_{i})\Delta x=\frac{1}{b-a}{\int }_{a}^{b}f(x)dx.$$

> **Definition.** Let $f(x)$ be continuous over the interval $[a,b].$ Then, the *average value of the function* $f(x)$ (or *f*ₐᵥₑ) on $[a,b]$ is given by
> $${f}_{\text{ave}}=\frac{1}{b-a}{\int }_{a}^{b}f(x)dx.$$

**Example 1.14.** *Finding the Average Value of a Linear Function.* Find the average value of $f(x)=x+1$ over the interval $[0,5].$

**Solution.** First, graph the function on the stated interval, as shown in Figure 1.24.

![The graph shows the area under the function $f(x)=x+1$ over $(0,5).$](images/CNX_Calc_Figure_05_02_017.jpg)

The region is a trapezoid lying on its side, so we can use the area formula for a trapezoid $A=\frac{1}{2}h(a+b),$ where *h* represents height, and *a* and *b* represent the two parallel sides. Then,

$$\begin{matrix}{\int }_{0}^{5}x+1dx & =\frac{1}{2}h(a+b)\\ & =\frac{1}{2}\cdot  5\cdot  (1+6)\\ & =\frac{35}{2}.\end{matrix}$$

Thus the average value of the function is

$$\frac{1}{5-0}{\int }_{0}^{5}x+1dx=\frac{1}{5}\cdot  \frac{35}{2}=\frac{7}{2}.$$

**Checkpoint 1.13.** Find the average value of $f(x)=6-2x$ over the interval $[0,3].$

**Solution.** 3

**Hint.** Use the average value formula, and use geometry to evaluate the integral.

### Key Concepts

- The definite integral can be used to calculate net signed area, which is the area above the *x*-axis less the area below the *x*-axis. Net signed area can be positive, negative, or zero.
- The component parts of the definite integral are the integrand, the variable of integration, and the limits of integration.
- Continuous functions on a closed interval are integrable. Functions that are not continuous may still be integrable, depending on the nature of the discontinuities.
- The properties of definite integrals can be used to evaluate integrals.
- The area under the curve of many functions can be calculated using geometric formulas.
- The average value of a function can be calculated using definite integrals.

### Key Equations

|  |  |
|---|---|
| **Definite Integral** | ${\int }_{a}^{b}f(x)dx=\lim_{n\to \infty }\sum_{i=1}^{n}f({x}_{i}^{*})\Delta x$ |
| **Properties of the Definite Integral** | ${\int }_{a}^{a}f(x)dx=0$ ${\int }_{b}^{a}f(x)dx=-{\int }_{a}^{b}f(x)dx$ ${\int }_{a}^{b}[f(x)+g(x)]dx={\int }_{a}^{b}f(x)dx+{\int }_{a}^{b}g(x)dx$ ${\int }_{a}^{b}[f(x)-g(x)]dx={\int }_{a}^{b}f(x)dx-{\int }_{a}^{b}g(x)dx$ ${\int }_{a}^{b}cf(x)dx=c{\int }_{a}^{b}f(x)$ *c* ${\int }_{a}^{b}f(x)dx={\int }_{a}^{c}f(x)dx+{\int }_{c}^{b}f(x)dx$ |

### Exercises

In the following exercises, express the limits as integrals.

**1.** $\lim_{n\to \infty }\sum_{i=1}^{n}({x}_{i}^{*})\Delta x$ over $[1,3]$

**2.** $\lim_{n\to \infty }\sum_{i=1}^{n}(5{({x}_{i}^{*})}^{2}-3{({x}_{i}^{*})}^{3})\Delta x$ over $[0,2]$

**Solution.** ${\int }_{0}^{2}(5{x}^{2}-3{x}^{3})dx$

**3.** $\lim_{n\to \infty }\sum_{i=1}^{n}{\sin  }^{2}(2pi{x}_{i}^{*})\Delta x$ over $[0,1]$

**4.** $\lim_{n\to \infty }\sum_{i=1}^{n}{\cos  }^{2}(2pi{x}_{i}^{*})\Delta x$ over $[0,1]$

**Solution.** ${\int }_{0}^{1}{\cos  }^{2}(2pix)dx$

In the following exercises, given *Lₙ* or *Rₙ* as indicated, express their limits as $n\to \infty$ as definite integrals, identifying the correct intervals.

**5.** ${L}_{n}=\frac{1}{n}\sum_{i=1}^{n}\frac{i-1}{n}$

**6.** ${R}_{n}=\frac{1}{n}\sum_{i=1}^{n}\frac{i}{n}$

**Solution.** ${\int }_{0}^{1}xdx$

**7.** ${L}_{n}=\frac{2}{n}\sum_{i=1}^{n}(1+2\frac{i-1}{n})$

**8.** ${R}_{n}=\frac{3}{n}\sum_{i=1}^{n}(3+3\frac{i}{n})$

**Solution.** ${\int }_{3}^{6}xdx$

**9.** ${L}_{n}=\frac{2pi}{n}\sum_{i=1}^{n}2pi\frac{i-1}{n}\cos  (2pi\frac{i-1}{n})$

**10.** ${R}_{n}=\frac{1}{n}\sum_{i=1}^{n}(1+\frac{i}{n})\log  ({(1+\frac{i}{n})}^{2})$

**Solution.** ${\int }_{1}^{2}x\;\log  ({x}^{2})dx$

In the following exercises, evaluate the integrals of the functions graphed using the formulas for areas of triangles and circles, and subtracting the areas below the *x*-axis.

**11.** ![A graph containing the upper half of three circles on the x axis. The first has center at (1,0) and radius one. It corresponds to the function sqrt(2x – x^2) over (0,2). The second has center at (4,0) and radius two. It corresponds to the function sqrt(-12 + 8x – x^2) over (2,6). The last has center at (9,0) and radius three. It corresponds to the function sqrt(-72 + 18x – x^2) over (6,12). All three semi circles are shaded – the area under the curve and above the x axis.](images/CNX_Calc_Figure_05_02_201.jpg)

**12.** ![A graph of three isosceles triangles corresponding to the functions 1 - |x-1| over (0,2), 2 - |x-4| over (2,4), and 3 - |x-9| over (6,12). The first triangle has endpoints at (0,0), (2,0), and (1,1). The second triangle has endpoints at (2,0), (6,0), and (4,2). The last has endpoints at (6,0), (12,0), and (9,3). All three are shaded.](images/CNX_Calc_Figure_05_02_202.jpg)

**Solution.** $1+2\cdot  2+3\cdot  3=14$

**13.** ![A graph with three parts. The first is the upper half of a circle with center at (1, 0) and radius 1, which corresponds to the function sqrt(2x – x^2) over (0,2). The second is a triangle with endpoints at (2, 0), (6, 0), and (4, -2), which corresponds to the function |x-4| - 2 over (2, 6). The last is the upper half of a circle with center at (9, 0) and radius 3, which corresponds to the function sqrt(-72 + 18x – x^2) over (6,12). All three are shaded.](images/CNX_Calc_Figure_05_02_203.jpg)

**14.** ![A graph of three shaded triangles. The first has endpoints at (0, 0), (2, 0), and (1, 1) and corresponds to the function 1 - |x-1| over (0, 2). The second has endpoints at (2, 0), (6, 0), and (4, -2) and corresponds to the function |x-4| - 2 over (2, 6). The third has endpoints at (6, 0), (12, 0), and (9, 3) and corresponds to the function 3 - |x-9| over (6, 12).](images/CNX_Calc_Figure_05_02_204.jpg)

**Solution.** $1-4+9=6$

**15.** ![A graph with three shaded parts. The first is the upper half of a circle with center at (1, 0) and radius one. It corresponds to the function sqrt(2x – x^2) over (0, 2). The second is the lower half of a circle with center at (4, 0) and radius two, which corresponds to the function -sqrt(-12 + 8x – x^2) over (2, 6). The last is the upper half of a circle with center at (9, 0) and radius three. It corresponds to the function sqrt(-72 + 18x – x^2) over (6, 12).](images/CNX_Calc_Figure_05_02_205.jpg)

**16.** ![A graph with three shaded parts. The first is a triangle with endpoints at (0, 0), (2, 0), and (1, 1), which corresponds to the function 1 - |x-1| over (0, 2) in quadrant 1. The second is the lower half of a circle with center at (4, 0) and radius two, which corresponds to the function –sqrt(-12 + 8x – x^2) over (2, 6). The last is a triangle with endpoints at (6, 0), (12, 0), and (9, 3), which corresponds to the function 3 - |x-9| over (6, 12).](images/CNX_Calc_Figure_05_02_206.jpg)

**Solution.** $1-2pi+9=10-2pi$

In the following exercises, evaluate the integral using area formulas.

**17.** ${\int }_{0}^{3}(3-x)dx$

**18.** ${\int }_{2}^{3}(3-x)dx$

**Solution.** The integral is the area of the triangle, $\frac{1}{2}$

**19.** ${\int }_{-3}^{3}(3-|x|)dx$

**20.** ${\int }_{0}^{6}(3-|x-3|)dx$

**Solution.** The integral is the area of the triangle, 9.

**21.** ${\int }_{-2}^{2}\sqrt{4-{x}^{2}}dx$

**22.** ${\int }_{1}^{5}\sqrt{4-{(x-3)}^{2}}dx$

**Solution.** The integral is the area $\frac{1}{2}pi{r}^{2}=2pi.$

**23.** ${\int }_{0}^{12}\sqrt{36-{(x-6)}^{2}}dx$

**24.** ${\int }_{-2}^{3}(3-|x|)dx$

**Solution.** The integral is the area of the “big” triangle less the “missing” triangle, $9-\frac{1}{2}.$

In the following exercises, use averages of values at the left (*L*) and right (*R*) endpoints to compute the integrals of the piecewise linear functions with graphs that pass through the given list of points over the indicated intervals.

**25.** $\{(0,0),(2,1),(4,3),(5,0),(6,0),(8,3)\}$ over $[0,8]$

**26.** $\{(0,2),(1,0),(3,5),(5,5),(6,2),(8,0)\}$ over $[0,8]$

**Solution.** $L=2+0+10+5+4=21,R=0+10+10+2+0=22,\frac{L+R}{2}=21.5$

**27.** $\{(-4,-4),(-2,0),(0,-2),(3,3),(4,3)\}$ over $[-4,4]$

**28.** $\{(-4,0),(-2,2),(0,0),(1,2),(3,2),(4,0)\}$ over $[-4,4]$

**Solution.** $L=0+4+0+4+2=10,R=4+0+2+4+0=10,\frac{L+R}{2}=10$

Suppose that ${\int }_{0}^{4}f(x)dx=5$ and ${\int }_{0}^{2}f(x)dx=-3,$ and ${\int }_{0}^{4}g(x)dx=-1$ and ${\int }_{0}^{2}g(x)dx=2.$ In the following exercises, compute the integrals.

**29.** ${\int }_{0}^{4}(f(x)+g(x))dx$

**30.** ${\int }_{2}^{4}(f(x)+g(x))dx$

**Solution.** ${\int }_{2}^{4}f(x)dx+{\int }_{2}^{4}g(x)dx=8-3=5$

**31.** ${\int }_{0}^{2}(f(x)-g(x))dx$

**32.** ${\int }_{2}^{4}(f(x)-g(x))dx$

**Solution.** ${\int }_{2}^{4}f(x)dx-{\int }_{2}^{4}g(x)dx=8+3=11$

**33.** ${\int }_{0}^{2}(3f(x)-4g(x))dx$

**34.** ${\int }_{2}^{4}(4f(x)-3g(x))dx$

**Solution.** $4{\int }_{2}^{4}f(x)dx-3{\int }_{2}^{4}g(x)dx=32+9=41$

In the following exercises, use the identity ${\int }_{-A}^{A}f(x)dx={\int }_{-A}^{0}f(x)dx+{\int }_{0}^{A}f(x)dx$ to compute the integrals.

**35.** ${\int }_{-pi}^{pi}\frac{\sin  \;t}{1+{t}^{2}}dt$ $\text{(}Hint\text{:}\;\sin  (-t)=-\sin  (t)\text{)}$

**36.** ${\int }_{-\sqrt{pi}}^{\sqrt{pi}}\frac{t}{1+\cos  \;t}dt$

**Solution.** The integrand is odd; the integral is zero.

In the following exercises, find the net signed area between $f(x)$ and the x-axis.

**37.** ${\int }_{1}^{3}(2-x)dx$ (*Hint:* Look at the graph of *f*.)

**38.** ${\int }_{2}^{4}{(x-3)}^{3}dx$ (*Hint:* Look at the graph of *f*.)

**Solution.** The integrand is antisymmetric with respect to $x=3.$ The integral is zero.

In the following exercises, given that ${\int }_{0}^{1}xdx=\frac{1}{2},{\int }_{0}^{1}{x}^{2}dx=\frac{1}{3},$ and ${\int }_{0}^{1}{x}^{3}dx=\frac{1}{4},$ compute the integrals.

**39.** ${\int }_{0}^{1}(1+x+{x}^{2}+{x}^{3})dx$

**40.** ${\int }_{0}^{1}(1-x+{x}^{2}-{x}^{3})dx$

**Solution.** $1-\frac{1}{2}+\frac{1}{3}-\frac{1}{4}=\frac{7}{12}$

**41.** ${\int }_{0}^{1}{(1-x)}^{2}dx$

**42.** ${\int }_{0}^{1}{(1-2x)}^{3}dx$

**Solution.** ${\int }_{0}^{1}(1-6x+12{x}^{2}-8{x}^{3})dx=(x-3{x}^{2}+4{x}^{3}-2{x}^{4})=(1-3+4-2)(0-0+0-0)=0$

**43.** ${\int }_{0}^{1}(6x-\frac{4}{3}{x}^{2})dx$

**44.** ${\int }_{0}^{1}(7-5{x}^{3})dx$

**Solution.** $7-\frac{5}{4}=\frac{23}{4}$

In the following exercises, use the comparison theorem.

**45.** Show that ${\int }_{0}^{3}({x}^{2}-6x+9)dx\ge 0.$

**46.** Show that ${\int }_{-2}^{3}(x-3)(x+2)dx\le 0.$

**Solution.** The integrand is negative over $[-2,3].$

**47.** Show that ${\int }_{0}^{1}\sqrt{1+{x}^{3}}dx\le {\int }_{0}^{1}\sqrt{1+{x}^{2}}dx.$

**48.** Show that ${\int }_{1}^{2}\sqrt{1+x}dx\le {\int }_{1}^{2}\sqrt{1+{x}^{2}}dx.$

**Solution.** $x\le {x}^{2}$ over $[1,2],$ so $\sqrt{1+x}\le \sqrt{1+{x}^{2}}$ over $[1,2].$

**49.** Show that ${\int }_{0}^{pi\text{/}2}\sin  \;tdt\ge \frac{pi}{4}.$ $\text{(}Hint\text{:}\;\sin  \;t\ge \frac{2t}{pi}$ over $[0,\frac{pi}{2}]\text{)}$

**50.** Show that ${\int }_{-pi\text{/}4}^{pi\text{/}4}\cos  \;tdt\ge pi\sqrt{2}\text{/}4.$

**Solution.** $\cos  (t)\ge \frac{\sqrt{2}}{2}.$ Multiply by the length of the interval to get the inequality.

In the following exercises, find the average value *f*ₐᵥₑ of *f* between *a* and *b*, and find a point *c*, where $f(c)={f}_{\text{ave}}.$

**51.** $f(x)={x}^{2},a=-1,b=1$

**52.** $f(x)={x}^{5},a=-1,b=1$

**Solution.** ${f}_{\text{ave}}=0;c=0$

**53.** $f(x)=\sqrt{4-{x}^{2}},a=0,b=2$

**54.** $f(x)=(3-|x|),a=-3,b=3$

**Solution.** $\frac{3}{2}$ when $c=\pm \frac{3}{2}$

**55.** $f(x)=\sin  \;x,a=0,b=2pi$

**56.** $f(x)=\cos  \;x,a=0,b=2pi$

**Solution.** ${f}_{\text{ave}}=0;c=\frac{pi}{2},\frac{3pi}{2}$

In the following exercises, approximate the average value using Riemann sums *L*₁₀₀ and *R*₁₀₀. How does your answer compare with the exact given answer?

**57.** **[T]** $y=\ln  (x)$ over the interval $[1,4];$ the exact solution is $\frac{\ln  (256)}{3}-3.$

**58.** **[T]** $y={e}^{x\text{/}2}$ over the interval $[0,1];$ the exact solution is $2(\sqrt{e}-1).$

**Solution.** ${L}_{100}=1.294,{R}_{100}=1.301;$ the exact average is between these values.

**59.** **[T]** $y=\tan  \;x$ over the interval $[0,\frac{pi}{4}];$ the exact solution is $\frac{2\;\ln  (2)}{pi}.$

**60.** **[T]** $y=\frac{x+1}{\sqrt{4-{x}^{2}}}$ over the interval $[-1,1];$ the exact solution is $\frac{pi}{6}.$

**Solution.** ${L}_{100}\;\times \;(\frac{1}{2})=0.5178,{R}_{100}\;\times \;(\frac{1}{2})=0.5294$

In the following exercises, compute the average value using the left Riemann sums *LN* for $N=1,10,100.$ How does the accuracy compare with the given exact value?

**61.** **[T]** $y={x}^{2}-4$ over the interval $[0,2];$ the exact solution is $-\frac{8}{3}.$

**62.** **[T]** $y=x{e}^{{x}^{2}}$ over the interval $[0,2];$ the exact solution is $\frac{1}{4}({e}^{4}-1).$

**Solution.** ${L}_{1}=0,{L}_{10}\;\times \;(\frac{1}{2})=8.743493,{L}_{100}\;\times \;(\frac{1}{2})=12.861728.$ The exact answer $\approx 26.799,$ so *L*₁₀₀ is not accurate.

**63.** **[T]** $y={(\frac{1}{2})}^{x}$ over the interval $[0,4];$ the exact solution is $\frac{15}{64\;\ln  (2)}.$

**64.** **[T]** $y=x\;\sin  ({x}^{2})$ over the interval $[-pi,0];$ the exact solution is $\frac{\cos  ({pi}^{2})-1}{2pi}.$

**Solution.** ${L}_{1}\;\times \;(\frac{1}{pi})=1.352,{L}_{10}\;\times \;(\frac{1}{pi})=-0.1837,{L}_{100}\;\times \;(\frac{1}{pi})=-0.2956.$ The exact answer $\approx -0.303,$ so *L*₁₀₀ is not accurate to first decimal.

**65.** Suppose that $A={\int }_{0}^{2pi}{\sin  }^{2}tdt$ and $B={\int }_{0}^{2pi}{\cos  }^{2}tdt.$ Show that $A+B=2pi$ and $A=B\text{.}$

**66.** Suppose that $A={\int }_{-pi\text{/}4}^{pi\text{/}4}{\sec  }^{2}tdt=pi$ and $B={\int }_{-pi\text{/}4}^{pi\text{/}4}{\tan  }^{2}tdt.$ Show that $A-B=\frac{pi}{2}.$

**Solution.** Use ${\tan  }^{2}theta+1={\sec  }^{2}theta.$ Then, $B-A={\int }_{-pi\text{/}4}^{pi\text{/}4}1dx=\frac{pi}{2}.$

**67.** Show that the average value of ${\sin  }^{2}t$ over $[0,2pi]$ is equal to 1/2 Without further calculation, determine whether the average value of ${\sin  }^{2}t$ over $[0,pi]$ is also equal to 1/2.

**68.** Show that the average value of ${\cos  }^{2}t$ over $[0,2pi]$ is equal to $1\text{/}2.$ Without further calculation, determine whether the average value of ${\cos  }^{2}(t)$ over $[0,pi]$ is also equal to $1\text{/}2.$

**Solution.** ${\int }_{0}^{2pi}{\cos  }^{2}tdt=pi,$ so divide by the length 2*π* of the interval. ${\cos  }^{2}t$ has period *π*, so yes, it is true.

**69.** Explain why the graphs of a quadratic function (parabola) $p(x)$ and a linear function $ℓ(x)$ can intersect in at most two points. Suppose that $p(a)=ℓ(a)$ and $p(b)=ℓ(b),$ and that ${\int }_{a}^{b}p(t)dt>{\int }_{a}^{b}ℓ(t)dt.$ Explain why ${\int }_{c}^{d}p(t)>{\int }_{c}^{d}ℓ(t)dt$ whenever $a\le c<d\le b.$

**70.** Suppose that parabola $p(x)=a{x}^{2}+bx+c$ opens downward $(a<0)$ and has a vertex of $y=\frac{-b}{2a}>0.$ For which interval $[A,B]$ is ${\int }_{A}^{B}(a{x}^{2}+bx+c)dx$ as large as possible?

**Solution.** The integral is maximized when one uses the largest interval on which *p* is nonnegative. Thus, $A=\frac{-b-\sqrt{{b}^{2}-4ac}}{2a}$ and $B=\frac{-b+\sqrt{{b}^{2}-4ac}}{2a}.$

**71.** Suppose $[a,b]$ can be subdivided into subintervals $a={a}_{0}<{a}_{1}<{a}_{2}<\cdots <{a}_{N}=b$ such that either $f\ge 0$ over $[{a}_{i-1},{a}_{i}]$ or $f\le 0$ over $[{a}_{i-1},{a}_{i}].$ Set ${A}_{i}={\int }_{{a}_{i-1}}^{{a}_{i}}f(t)dt.$

1. Explain why ${\int }_{a}^{b}f(t)dt={A}_{1}+{A}_{2}+\cdots +{A}_{N}.$
2. Then, explain why $|{\int }_{a}^{b}f(t)dt|\le {\int }_{a}^{b}|f(t)|dt.$

**72.** Suppose *f* and *g* are continuous functions such that ${\int }_{c}^{d}f(t)dt\le {\int }_{c}^{d}g(t)dt$ for every subinterval $[c,d]$ of $[a,b].$ Explain why $f(x)\le g(x)$ for all values of *x*.

**Solution.** If $f({t}_{0})>g({t}_{0})$ for some ${t}_{0}\in [a,b],$ then since $f-g$ is continuous, there is an interval containing *t*₀ such that $f(t)>g(t)$ over the interval $[c,d],$ and then ${\int }_{d}^{d}f(t)dt>{\int }_{c}^{d}g(t)dt$ over this interval.

**73.** Suppose the average value of *f* over $[a,b]$ is 1 and the average value of *f* over $[b,c]$ is 1 where $a<c<b.$ Show that the average value of *f* over $[a,c]$ is also 1.

**74.** Suppose that $[a,b]$ can be partitioned. taking $a={a}_{0}<{a}_{1}<\cdots <{a}_{N}=b$ such that the average value of *f* over each subinterval $[{a}_{i-1},{a}_{i}]=1$ is equal to 1 for each $i=1\text{,}\dots \text{,}\;N.$ Explain why the average value of *f* over $[a,b]$ is also equal to 1.

**Solution.** The integral of *f* over an interval is the same as the integral of the average of *f* over that interval. Thus, $\begin{matrix}{\int }_{a}^{b}f(t)dt={\int }_{{a}_{0}}^{{a}_{1}}f(t)dt+{\int }_{{a}_{1}}^{{a}_{2}}f(t)dt+\cdots +{\int }_{{a}_{N+1}}^{{a}_{N}}f(t)dt={\int }_{{a}_{0}}^{{a}_{1}}1dt+{\int }_{{a}_{1}}^{{a}_{2}}1dt+\cdots +{\int }_{{a}_{N+1}}^{{a}_{N}}1dt\\=({a}_{1}-{a}_{0})+({a}_{2}-{a}_{1})+\cdots +({a}_{N}-{a}_{N-1})={a}_{N}-{a}_{0}=b-a.\end{matrix}$ Dividing through by $b-a$ gives the desired identity.

**75.** Suppose that for each *i* such that $1\le i\le N$ one has ${\int }_{i-1}^{i}f(t)dt=i.$ Show that ${\int }_{0}^{N}f(t)dt=\frac{N(N+1)}{2}.$

**76.** Suppose that for each *i* such that $1\le i\le N$ one has ${\int }_{i-1}^{i}f(t)dt={i}^{2}.$ Show that ${\int }_{0}^{N}f(t)dt=\frac{N(N+1)(2N+1)}{6}.$

**Solution.** ${\int }_{0}^{N}f(t)dt=\sum_{i=1}^{N}{\int }_{i-1}^{i}f(t)dt=\sum_{i=1}^{N}{i}^{2}=\frac{N(N+1)(2N+1)}{6}$

**77.** **[T]** Compute the left and right Riemann sums *L*₁₀ and *R*₁₀ and their average $\frac{{L}_{10}+{R}_{10}}{2}$ for $f(t)={t}^{2}$ over $[0,1].$ Given that ${\int }_{0}^{1}{t}^{2}dt=0.\overset{-}{33},$ to how many decimal places is $\frac{{L}_{10}+{R}_{10}}{2}$ accurate?

**78.** **[T]** Compute the left and right Riemann sums, *L*₁₀ and *R*₁₀, and their average $\frac{{L}_{10}+{R}_{10}}{2}$ for $f(t)=(4-{t}^{2})$ over $[1,2].$ Given that ${\int }_{1}^{2}(4-{t}^{2})dt=1.\overset{-}{66},$ to how many decimal places is $\frac{{L}_{10}+{R}_{10}}{2}$ accurate?

**Solution.** ${L}_{10}=1.815,{R}_{10}=1.515,\frac{{L}_{10}+{R}_{10}}{2}=1.665,$ so the estimate is accurate to two decimal places.

**79.** If ${\int }_{1}^{5}\sqrt{1+{t}^{4}}dt=41.7133...,$ what is ${\int }_{1}^{5}\sqrt{1+{u}^{4}}du?$

**80.** Estimate ${\int }_{0}^{1}tdt$ using the left and right endpoint sums, each with a single rectangle. How does the average of these left and right endpoint sums compare with the actual value ${\int }_{0}^{1}tdt?$

**Solution.** The average is $1\text{/}2,$ which is equal to the integral in this case.

**81.** Estimate ${\int }_{0}^{1}tdt$ by comparison with the area of a single rectangle with height equal to the value of *t* at the midpoint $t=\frac{1}{2}.$ How does this midpoint estimate compare with the actual value ${\int }_{0}^{1}tdt?$

**82.** From the graph of $\sin  (2pix)$ shown:

1. Explain why ${\int }_{0}^{1}\sin  (2pit)dt=0.$
2. Explain why, in general, ${\int }_{a}^{a+1}\sin  (2pit)dt=0$ for any value of *a*.
  images/CNX_Calc_Figure_05_02_207.jpg

**Solution.** a. The graph is antisymmetric with respect to $t=\frac{1}{2}$ over $[0,1],$ so the average value is zero. b. For any value of *a*, the graph between $[a,a+1]$ is a shift of the graph over $[0,1],$ so the net areas above and below the axis do not change and the average remains zero.

**83.** If *f* is 1-periodic $(f(t+1)=f(t)),$ odd, and integrable over $[0,1],$ is it always true that ${\int }_{0}^{1}f(t)dt=0?$

**84.** If *f* is 1-periodic and ${\int }_{0}^{1}f(t)dt=A,$ is it necessarily true that ${\int }_{a}^{1+a}f(t)dt=A$ for all *A*?

**Solution.** Yes, the integral over any interval of length 1 is the same.

### Key Terms

- **average value of a function** — (or ***f*ₐᵥₑ**) the average value of a function on an interval can be found by calculating the definite integral of the function and dividing that value by the length of the interval
- **definite integral** — a primary operation of calculus; the area between the curve and the *x*-axis over a given interval is a definite integral
- **integrable function** — a function is integrable if the limit defining the integral exists; in other words, if the limit of the Riemann sums as *n* goes to infinity exists
- **integrand** — the function to the right of the integration symbol; the integrand includes the function being integrated
- **limits of integration** — these values appear near the top and bottom of the integral sign and define the interval over which the function should be integrated
- **net signed area** — the area between a function and the *x*-axis such that the area below the *x*-axis is subtracted from the area above the *x*-axis; the result is the same as the definite integral of the function
- **total area** — total area between a function and the *x*-axis is calculated by adding the area above the *x*-axis and the area below the *x*-axis; the result is the same as the definite integral of the absolute value of the function
- **variable of integration** — indicates which variable you are integrating with respect to; if it is *x*, then the function in the integrand is followed by *dx*


## 1.3. The Fundamental Theorem of Calculus


**Learning Objectives.**

- Describe the meaning of the Mean Value Theorem for Integrals.
- State the meaning of the Fundamental Theorem of Calculus, Part 1.
- Use the Fundamental Theorem of Calculus, Part 1, to evaluate derivatives of integrals.
- State the meaning of the Fundamental Theorem of Calculus, Part 2.
- Use the Fundamental Theorem of Calculus, Part 2, to evaluate definite integrals.
- Explain the relationship between differentiation and integration.

In the previous two sections, we looked at the definite integral and its relationship to the area under the curve of a function. Unfortunately, so far, the only tools we have available to calculate the value of a definite integral are geometric area formulas and limits of Riemann sums, and both approaches are extremely cumbersome. In this section we look at some more powerful and useful techniques for evaluating definite integrals.

These new techniques rely on the relationship between differentiation and integration. This relationship was discovered and explored by both Sir Isaac Newton and Gottfried Wilhelm Leibniz (among others) during the late 1600s and early 1700s, and it is codified in what we now call the *Fundamental Theorem of Calculus*, which has two parts that we examine in this section. Its very name indicates how central this theorem is to the entire development of calculus.

> Isaac Newton’s contributions to mathematics and physics changed the way we look at the world. The relationships he discovered, codified as Newton’s laws and the law of universal gravitation, are still taught as foundational material in physics today, and his calculus has spawned entire fields of mathematics. To learn more, read a [brief biography](http://www.openstax.org/l/20_newtonbio) of Newton with multimedia clips.

Before we get to this crucial theorem, however, let’s examine another important theorem, the Mean Value Theorem for Integrals, which is needed to prove the Fundamental Theorem of Calculus.

### The Mean Value Theorem for Integrals

The *Mean Value Theorem for Integrals* states that a continuous function on a closed interval takes on its average value at some point in that interval. The theorem guarantees that if $f(x)$ is continuous, a point *c* exists in an interval $[a,b]$ such that the value of the function at *c* is equal to the average value of $f(x)$ over $[a,b].$ We state this theorem mathematically with the help of the formula for the average value of a function that we presented at the end of the preceding section.

> **The Mean Value Theorem for Integrals.** If $f(x)$ is continuous over an interval $[a,b],$ then there is at least one point $c\in [a,b]$ such that
> $$f(c)=\frac{1}{b-a}{\int }_{a}^{b}f(x)dx.$$
> This formula can also be stated as
> $${\int }_{a}^{b}f(x)dx=f(c)(b-a).$$

#### Proof

Since $f(x)$ is continuous on $[a,b],$ by the extreme value theorem (see Maxima and Minima), it assumes minimum and maximum values—*m* and *M*, respectively—on $[a,b].$ Then, for all *x* in $[a,b],$ we have $m\le f(x)\le M.$ Therefore, by the comparison theorem (see The Definite Integral), we have

$$m(b-a)\le {\int }_{a}^{b}f(x)dx\le M(b-a).$$

Dividing by $b-a$ gives us

$$m\le \frac{1}{b-a}{\int }_{a}^{b}f(x)dx\le M.$$

Since $\frac{1}{b-a}{\int }_{a}^{b}f(x)dx$ is a number between *m* and *M*, and since $f(x)$ is continuous and assumes the values *m* and *M* over $[a,b],$ by the Intermediate Value Theorem (see Continuity), there is a number *c* over $[a,b]$ such that

$$f(c)=\frac{1}{b-a}{\int }_{a}^{b}f(x)dx,$$

and the proof is complete.

□

**Example 1.15.** *Finding the Average Value of a Function.* Find the average value of the function $f(x)=8-2x$ over the interval $[0,4]$ and find *c* such that $f(c)$ equals the average value of the function over $[0,4].$

**Solution.** The formula states the mean value of $f(x)$ is given by

$$\frac{1}{4-0}{\int }_{0}^{4}(8-2x)dx.$$

We can see in Figure 1.25 that the function represents a straight line and forms a right triangle bounded by the *x*- and *y*-axes. The area of the triangle is $A=\frac{1}{2}(\text{base})(\text{height}).$ We have

$$A=\frac{1}{2}(4)(8)=16.$$

The average value is found by multiplying the area by $1\text{/}(4-0).$ Thus, the average value of the function is

$$\frac{1}{4}(16)=4.$$

Set the average value equal to $f(c)$ and solve for *c*.

$$\begin{matrix}8-2c & = & 4\\c & = & 2\end{matrix}$$

At $c=2,f(2)=4.$

![By the Mean Value Theorem, the continuous function $f(x)$ takes on its average value at *c* at least once over a closed interval.](images/CNX_Calc_Figure_05_03_002.jpg)

**Checkpoint 1.14.** Find the average value of the function $f(x)=\frac{x}{2}$ over the interval $[0,6]$ and find *c* such that $f(c)$ equals the average value of the function over $[0,6].$

**Solution.** $\text{Average value}=1.5;c=3$

**Hint.** Use the procedures from Section 1.6 to solve the problem

**Example 1.16.** *Finding the Point Where a Function Takes on Its Average Value.* Given ${\int }_{0}^{3}{x}^{2}dx=9,$ find *c* such that $f(c)$ equals the average value of $f(x)={x}^{2}$ over $[0,3].$

**Solution.** We are looking for the value of *c* such that

$$f(c)=\frac{1}{3-0}{\int }_{0}^{3}{x}^{2}dx=\frac{1}{3}(9)=3.$$

Replacing $f(c)$ with *c*², we have

$$\begin{matrix}{c}^{2} & = & 3\\c & = & \pm \sqrt{3}.\end{matrix}$$

Since $-\sqrt{3}$ is outside the interval, take only the positive value. Thus, $c=\sqrt{3}$ (Figure 1.26).

![Over the interval $(0,3),$ the function $f(x)={x}^{2}$ takes on its average value at $c=\sqrt{3}.$](images/CNX_Calc_Figure_05_03_003.jpg)

**Checkpoint 1.15.** Given ${\int }_{0}^{3}(2{x}^{2}-1)dx=15,$ find *c* such that $f(c)$ equals the average value of $f(x)=2{x}^{2}-1$ over $[0,3].$

**Solution.** $c=\sqrt{3}$

**Hint.** Use the procedures from Example 1.16 to solve the problem.

### Fundamental Theorem of Calculus Part 1: Integrals and Antiderivatives

As mentioned earlier, the Fundamental Theorem of Calculus is an extremely powerful theorem that establishes the relationship between differentiation and integration, and gives us a way to evaluate definite integrals without using Riemann sums or calculating areas. The theorem is comprised of two parts, the first of which, the *Fundamental Theorem of Calculus, Part 1*, is stated here. Part 1 establishes the relationship between differentiation and integration.

> **Fundamental Theorem of Calculus, Part 1.** If $f(x)$ is continuous over an interval $[a,b],$ and the function $F(x)$ is defined by
> $$F(x)={\int }_{a}^{x}f(t)dt,$$
> then ${F}^{\prime }\text{(}x)=f(x)$ over $(a,b).$

Before we delve into the proof, a couple of subtleties are worth mentioning here. First, a comment on the notation. Note that we have defined a function, $F(x),$ as the definite integral of another function, $f(t),$ from the point *a* to the point *x*. At first glance, this is confusing, because we have said several times that a definite integral is a number, and here it looks like it’s a function. The key here is to notice that for any particular value of *x*, the definite integral is a number. So the function $F(x)$ returns a number (the value of the definite integral) for each value of *x*.

Second, it is worth commenting on some of the key implications of this theorem. There is a reason it is called the *Fundamental* Theorem of Calculus. Not only does it establish a relationship between integration and differentiation, but also it guarantees that any integrable function has an antiderivative.

#### Proof

Applying the definition of the derivative, we have

$$\begin{matrix}\\\\\\{F}^{\prime }\text{(}x) & =\lim_{h\to 0}\;\frac{F(x+h)-F(x)}{h}\\\\ & =\lim_{h\to 0}\;\frac{1}{h}[{\int }_{a}^{x+h}f(t)dt-{\int }_{a}^{x}f(t)dt]\\ & =\lim_{h\to 0}\;\frac{1}{h}[{\int }_{a}^{x+h}f(t)dt+{\int }_{x}^{a}f(t)dt]\\ & =\lim_{h\to 0}\;\frac{1}{h}{\int }_{x}^{x+h}f(t)dt.\end{matrix}$$

Looking carefully at this last expression, we see $\frac{1}{h}{\int }_{x}^{x+h}f(t)dt$ is just the average value of the function $f(x)$ over the interval $[x,x+h].$ Therefore, by Section 1.3, there is some number *c* in $[x,x+h]$ such that

$$\frac{1}{h}{\int }_{x}^{x+h}f(x)dx=f(c).$$

In addition, since *c* is between *x* and *x* + *h*, *c* approaches *x* as *h* approaches zero. Also, since $f(x)$ is continuous, we have $\lim_{h\to 0}f(c)=\lim_{c\to x}f(c)=f(x).$ Putting all these pieces together, we have

$$\begin{matrix}\\{F}^{\prime }\text{(}x) & =\lim_{h\to 0}\;\frac{1}{h}{\int }_{x}^{x+h}f(x)dx\\ & =\lim_{h\to 0}f(c)\\ & =f(x),\end{matrix}$$

and the proof is complete.

□

**Example 1.17.** *Finding a Derivative with the Fundamental Theorem of Calculus.* Use the Section 1.6 to find the derivative of

$$g(x)={\int }_{1}^{x}\frac{1}{{t}^{3}+1}dt.$$

**Solution.** According to the Fundamental Theorem of Calculus, the derivative is given by

$${g}^{\prime }\text{(}x)=\frac{1}{{x}^{3}+1}.$$

**Checkpoint 1.16.** Use the Fundamental Theorem of Calculus, Part 1 to find the derivative of $g(r)={\int }_{0}^{r}\sqrt{{x}^{2}+4}dx.$

**Solution.** ${g}^{\prime }\text{(}r)=\sqrt{{r}^{2}+4}$

**Hint.** Follow the procedures from Example 1.17 to solve the problem.

**Example 1.18.** *Using the Fundamental Theorem and the Chain Rule to Calculate Derivatives.* Let $F(x)={\int }_{1}^{\sqrt{x}}\sin  \;tdt.$ Find ${F}^{\prime }\text{(}x).$

**Solution.** Letting $u(x)=\sqrt{x},$ we have $F(x)={\int }_{1}^{u(x)}\sin  \;tdt.$ Thus, by the Fundamental Theorem of Calculus and the chain rule,

$$\begin{matrix}\\{F}^{\prime }\text{(}x) & =\sin  (u(x))\frac{du}{dx}\\ & =\sin  (u(x))\cdot  (\frac{1}{2}{x}^{-1\text{/}2})\\ & =\frac{\sin  \sqrt{x}}{2\sqrt{x}}.\end{matrix}$$

**Checkpoint 1.17.** Let $F(x)={\int }_{1}^{{x}^{3}}\cos  \;tdt.$ Find ${F}^{\prime }\text{(}x).$

**Solution.** ${F}^{\prime }\text{(}x)=3{x}^{2}\cos  {x}^{3}$

**Hint.** Use the chain rule to solve the problem.

**Example 1.19.** *Using the Fundamental Theorem of Calculus with Two Variable Limits of Integration.* Let $F(x)={\int }_{x}^{2x}{t}^{3}dt.$ Find ${F}^{\prime }\text{(}x).$

**Solution.** We have $F(x)={\int }_{x}^{2x}{t}^{3}dt.$ Both limits of integration are variable, so we need to split this into two integrals. We get

$$\begin{matrix}\\F(x) & ={\int }_{x}^{2x}{t}^{3}dt\\ & ={\int }_{x}^{0}{t}^{3}dt+{\int }_{0}^{2x}{t}^{3}dt\\ & =-{\int }_{0}^{x}{t}^{3}dt+{\int }_{0}^{2x}{t}^{3}dt.\end{matrix}$$

Differentiating the first term, we obtain

$$\frac{d}{dx}[-{\int }_{0}^{x}{t}^{3}dt]=-{x}^{3}.$$

Differentiating the second term, we first let $u(x)=2x.$ Then,

$$\begin{matrix}\\\frac{d}{dx}[{\int }_{0}^{2x}{t}^{3}dt] & =\frac{d}{dx}[{\int }_{0}^{u(x)}{t}^{3}dt]\\ & ={(u(x))}^{3}\frac{du}{dx}\\ & ={(2x)}^{3}\cdot  2\\ & =16{x}^{3}.\end{matrix}$$

Thus,

$$\begin{matrix}\\\\{F}^{\prime }\text{(}x) & =\frac{d}{dx}[-{\int }_{0}^{x}{t}^{3}dt]+\frac{d}{dx}[{\int }_{0}^{2x}{t}^{3}dt]\\ & =-{x}^{3}+16{x}^{3}\\ & =15{x}^{3}.\end{matrix}$$

**Checkpoint 1.18.** Let $F(x)={\int }_{x}^{{x}^{2}}\cos  \;tdt.$ Find ${F}^{\prime }\text{(}x).$

**Solution.** ${F}^{\prime }\text{(}x)=2x\;\cos  {x}^{2}-\cos  \;x$

**Hint.** Use the procedures from Example 1.19 to solve the problem.

### Fundamental Theorem of Calculus, Part 2: The Evaluation Theorem

The Fundamental Theorem of Calculus, Part 2, is perhaps the most important theorem in calculus. After tireless efforts by mathematicians for approximately 500 years, new techniques emerged that provided scientists with the necessary tools to explain many phenomena. Using calculus, astronomers could finally determine distances in space and map planetary orbits. Everyday financial problems such as calculating marginal costs or predicting total profit could now be handled with simplicity and accuracy. Engineers could calculate the bending strength of materials or the three-dimensional motion of objects. Our view of the world was forever changed with calculus.

After finding approximate areas by adding the areas of *n* rectangles, the application of this theorem is straightforward by comparison. It almost seems too simple that the area of an entire curved region can be calculated by just evaluating an antiderivative at the first and last endpoints of an interval.

> **The Fundamental Theorem of Calculus, Part 2.** If *f* is continuous over the interval $[a,b]$ and $F(x)$ is any antiderivative of $f(x),$ then
> $${\int }_{a}^{b}f(x)dx=F(b)-F(a).$$

We often see the notation ${F(x)|}_{a}^{b}$ to denote the expression $F(b)-F(a).$ We use this vertical bar and associated limits *a* and *b* to indicate that we should evaluate the function $F(x)$ at the upper limit (in this case, *b*), and subtract the value of the function $F(x)$ evaluated at the lower limit (in this case, *a*).

The *Fundamental Theorem of Calculus, Part 2* (also known as the *evaluation theorem*) states that if we can find an antiderivative for the integrand, then we can evaluate the definite integral by evaluating the antiderivative at the endpoints of the interval and subtracting.

#### Proof

Let $P=\{{x}_{i}\},i=0,1\text{,}\dots \text{,}\;n$ be a regular partition of $[a,b].$ Then, we can write

$$\begin{matrix}F(b)-F(a) & =F({x}_{n})-F({x}_{0})\\ & =[F({x}_{n})-F({x}_{n-1})]+[F({x}_{n-1})-F({x}_{n-2})]+\dots +[F({x}_{1})-F({x}_{0})]\\\\ & =\sum_{i=1}^{n}[F({x}_{i})-F({x}_{i-1})].\end{matrix}$$

Now, we know *F* is an antiderivative of *f* over $[a,b],$ so by the Mean Value Theorem (see The Mean Value Theorem) for $i=0,1\text{,}\dots \text{,}\;n$ we can find ${c}_{i}$ in $[{x}_{i-1},{x}_{i}]$ such that

$$F({x}_{i})-F({x}_{i-1})={F}^{\prime }\text{(}{c}_{i})({x}_{i}-{x}_{i-1})=f({c}_{i})\Delta x.$$

Then, substituting into the previous equation, we have

$$F(b)-F(a)=\sum_{i=1}^{n}f({c}_{i})\Delta x.$$

Taking the limit of both sides as $n\to \infty ,$ we obtain

$$\begin{matrix}\\\\F(b)-F(a) & =\lim_{n\to \infty }\sum_{i=1}^{n}f({c}_{i})\Delta x\\ & ={\int }_{a}^{b}f(x)dx.\end{matrix}$$

□

**Example 1.20.** *Evaluating an Integral with the Fundamental Theorem of Calculus.* Use Section 1.3 to evaluate

$${\int }_{-2}^{2}({t}^{2}-4)dt.$$

**Solution.** Recall the power rule for Antiderivatives:

$$\text{If}\;y={x}^{n},\int {x}^{n}dx=\frac{{x}^{n+1}}{n+1}+C.$$

Use this rule to find the antiderivative of the function and then apply the theorem. We have

$$\begin{matrix}{\int }_{-2}^{2}({t}^{2}-4)dt & =\frac{{t}^{3}}{3}-{4t|}_{-2}^{2}\\\\\\ & =[\frac{{(2)}^{3}}{3}-4(2)]-[\frac{{(-2)}^{3}}{3}-4(-2)]\\ & =(\frac{8}{3}-8)-(-\frac{8}{3}+8)\\ & =\frac{8}{3}-8+\frac{8}{3}-8\\ & =\frac{16}{3}-16\\ & =-\frac{32}{3}.\end{matrix}$$

**Analysis.** Notice that we did not include the “+ *C*” term when we wrote the antiderivative. The reason is that, according to the Fundamental Theorem of Calculus, Part 2, *any* antiderivative works. So, for convenience, we chose the antiderivative with $C=0.$ If we had chosen another antiderivative, the constant term would have canceled out. This always happens when evaluating a definite integral.

The region of the area we just calculated is depicted in Figure 1.27. Note that the region between the curve and the *x*-axis is all below the *x*-axis. Area is always positive, but a definite integral can still produce a negative number (a net signed area). For example, if this were a profit function, a negative number indicates the company is operating at a loss over the given interval.

![The evaluation of a definite integral can produce a negative value, even though area is always positive.](images/CNX_Calc_Figure_05_03_004.jpg)

**Example 1.21.** *Evaluating a Definite Integral Using the Fundamental Theorem of Calculus, Part 2.* Evaluate the following integral using the Fundamental Theorem of Calculus, Part 2:

$${\int }_{1}^{9}\frac{x-1}{\sqrt{x}}dx.$$

**Solution.** First, eliminate the radical by rewriting the integral using rational exponents. Then, separate the numerator terms by writing each one over the denominator:

$${\int }_{1}^{9}\frac{x-1}{{x}^{1\text{/}2}}dx={\int }_{1}^{9}(\frac{x}{{x}^{1\text{/}2}}-\frac{1}{{x}^{1\text{/}2}})dx\text{.}$$

Use the properties of exponents to simplify:

$${\int }_{1}^{9}(\frac{x}{{x}^{1\text{/}2}}-\frac{1}{{x}^{1\text{/}2}})dx={\int }_{1}^{9}({x}^{1\text{/}2}-{x}^{-1\text{/}2})dx\text{.}$$

Now, integrate using the power rule:

$$\begin{matrix}\\\\{\int }_{1}^{9}({x}^{1\text{/}2}-{x}^{-1\text{/}2})dx & ={(\frac{{x}^{3\text{/}2}}{\frac{3}{2}}-\frac{{x}^{1\text{/}2}}{\frac{1}{2}})|}_{1}^{9}\\\\ & =[\frac{{(9)}^{3\text{/}2}}{\frac{3}{2}}-\frac{{(9)}^{1\text{/}2}}{\frac{1}{2}}]-[\frac{{(1)}^{3\text{/}2}}{\frac{3}{2}}-\frac{{(1)}^{1\text{/}2}}{\frac{1}{2}}]\\ & =[\frac{2}{3}(27)-2(3)]-[\frac{2}{3}(1)-2(1)]\\ & =18-6-\frac{2}{3}+2\\ & =\frac{40}{3}.\end{matrix}$$

See Figure 1.28.

![The area under the curve from $x=1$ to $x=9$ can be calculated by evaluating a definite integral.](images/CNX_Calc_Figure_05_03_005.jpg)

**Checkpoint 1.19.** Use Section 1.3 to evaluate ${\int }_{1}^{2}{x}^{-4}dx.$

**Solution.** $\frac{7}{24}$

**Hint.** Use the power rule.

**Example 1.22.** *A Roller-Skating Race.* James and Kathy are racing on roller skates. They race along a long, straight track, and whoever has gone the farthest after 5 sec wins a prize. If James can skate at a velocity of $f(t)=5+2t$ ft/sec and Kathy can skate at a velocity of $g(t)=10+\cos  (\frac{pi}{2}t)$ ft/sec, who is going to win the race?

**Solution.** We need to integrate both functions over the interval $[0,5]$ and see which value is bigger. For James, we want to calculate

$${\int }_{0}^{5}(5+2t)dt.$$

Using the power rule, we have

$$\begin{matrix}{\int }_{0}^{5}(5+2t)dt & ={(5t+{t}^{2})|}_{0}^{5}\\ & =(25+25)=50.\end{matrix}$$

Thus, James has skated 50 ft after 5 sec. Turning now to Kathy, we want to calculate

$${\int }_{0}^{5}10+\cos  (\frac{pi}{2}t)dt.$$

We know $\sin  \;t$ is an antiderivative of $\cos  \;t,$ so it is reasonable to expect that an antiderivative of $\cos  (\frac{pi}{2}t)$ would involve $\sin  (\frac{pi}{2}t).$ However, when we differentiate $\sin  (\frac{pi}{2}t),$ we get $\frac{pi}{2}\cos  (\frac{pi}{2}t)$ as a result of the chain rule, so we have to account for this additional coefficient when we integrate. We obtain

$$\begin{matrix}{\int }_{0}^{5}10+\cos  (\frac{pi}{2}t)dt & ={(10t+\frac{2}{pi}\sin  (\frac{pi}{2}t))|}_{0}^{5}\\ & =(50+\frac{2}{pi})-(0-\frac{2}{pi}\sin  \;0)\\ & \approx 50.6.\end{matrix}$$

Kathy has skated approximately 50.6 ft after 5 sec. Kathy wins, but not by much!

**Checkpoint 1.20.** Suppose James and Kathy have a rematch, but this time the official stops the contest after only 3 sec. Does this change the outcome?

**Solution.** Kathy still wins, but by a much larger margin: James skates 24 ft in 3 sec, but Kathy skates 29.3634 ft in 3 sec.

**Hint.** Change the limits of integration from those in Example 1.22.

> **A Parachutist in Free Fall.**
> ![Skydivers can adjust the velocity of their dive by changing the position of their body during the free fall. (credit: Jeremy T. Lock)](images/CNX_Calc_Figure_05_03_006.jpg)
> Julie is an avid skydiver. She has more than 300 jumps under her belt and has mastered the art of making adjustments to her body position in the air to control how fast she falls. If she arches her back and points her belly toward the ground, she reaches a terminal velocity of approximately 120 mph (176 ft/sec). If, instead, she orients her body with her head straight down, she falls faster, reaching a terminal velocity of 150 mph (220 ft/sec).
> Since Julie will be moving (falling) in a downward direction, we assume the downward direction is positive to simplify our calculations. Julie executes her jumps from an altitude of 12,500 ft. After she exits the aircraft, she immediately starts falling at a velocity given by $v(t)=32t.$ She continues to accelerate according to this velocity function until she reaches terminal velocity. After she reaches terminal velocity, her speed remains constant until she pulls her ripcord and slows down to land.
> On her first jump of the day, Julie orients herself in the slower “belly down” position (terminal velocity is 176 ft/sec). Using this information, answer the following questions.
> 1. How long after she exits the aircraft does Julie reach terminal velocity?
> 2. Based on your answer to question 1, set up an expression involving one or more integrals that represents the distance Julie falls after 30 sec.
> 3. If Julie pulls her ripcord at an altitude of 3000 ft, how long does she spend in a free fall?
> 4. Julie pulls her ripcord at 3000 ft. It takes 5 sec for her parachute to open completely and for her to slow down, during which time she falls another 400 ft. After her canopy is fully open, her speed is reduced to 16 ft/sec. Find the total time Julie spends in the air, from the time she leaves the airplane until the time her feet touch the ground. 
> On Julie’s second jump of the day, she decides she wants to fall a little faster and orients herself in the “head down” position. Her terminal velocity in this position is 220 ft/sec. Answer these questions based on this velocity:
> 5. How long does it take Julie to reach terminal velocity in this case?
> 6. Before pulling her ripcord, Julie reorients her body in the “belly down” position so she is not moving quite as fast when her parachute opens. If she begins this maneuver at an altitude of 4000 ft, how long does she spend in a free fall before beginning the reorientation? 
> Some jumpers wear “wingsuits” (see Figure 1.30). These suits have fabric panels between the arms and legs and allow the wearer to glide around in a free fall, much like a flying squirrel. (Indeed, the suits are sometimes called “flying squirrel suits.”) When wearing these suits, terminal velocity can be reduced to about 30 mph (44 ft/sec), allowing the wearers a much longer time in the air. Wingsuit flyers still use parachutes to land; although the vertical velocities are within the margin of safety, horizontal velocities can exceed 70 mph, much too fast to land safely.
> ![The fabric panels on the arms and legs of a wingsuit work to reduce the vertical velocity of a skydiver’s fall. (credit: Richard Schneider)](images/CNX_Calc_Figure_05_03_007.jpg)
> Answer the following question based on the velocity in a wingsuit.
> 1. If Julie dons a wingsuit before her third jump of the day, and she pulls her ripcord at an altitude of 3000 ft, how long does she get to spend gliding around in the air?

### Key Concepts

- The Mean Value Theorem for Integrals states that for a continuous function over a closed interval, there is a value *c* such that $f(c)$ equals the average value of the function. See Section 1.3.
- The Fundamental Theorem of Calculus, Part 1 shows the relationship between the derivative and the integral. See Section 1.6.
- The Fundamental Theorem of Calculus, Part 2 is a formula for evaluating a definite integral in terms of an antiderivative of its integrand. The total area under a curve can be found using this formula. See Section 1.3.

### Key Equations

|  |  |
|---|---|
| **Mean Value Theorem for Integrals** | $f(x)$ $[a,b],$ $c\in [a,b]$ $f(c)=\frac{1}{b-a}{\int }_{a}^{b}f(x)dx.$ |
| **Fundamental Theorem of Calculus Part 1** | $f(x)$ $[a,b],$ $F(x)$ $F(x)={\int }_{a}^{x}f(t)dt,$ ${F}^{\prime }\text{(}x)=f(x).$ |
| **Fundamental Theorem of Calculus Part 2** | *f* $[a,b]$ $F(x)$ $f(x),$ ${\int }_{a}^{b}f(x)dx=F(b)-F(a).$ |

### Exercises

**1.** Consider two athletes running at variable speeds ${v}_{1}(t)$ and ${v}_{2}(t).$ The runners start and finish a race at exactly the same time. Explain why the two runners must be going the same speed at some point.

**2.** Two mountain climbers start their climb at base camp, taking two different routes, one steeper than the other, and arrive at the peak at exactly the same time. Is it necessarily true that, at some point, both climbers increased in altitude at the same rate?

**Solution.** Yes. It is implied by the Mean Value Theorem for Integrals.

**3.** To get on a certain toll road a driver has to take a card that lists the mile entrance point. The card also has a timestamp. When going to pay the toll at the exit, the driver is surprised to receive a speeding ticket along with the toll. Explain how this can happen.

**4.** Set $F(x)={\int }_{1}^{x}(1-t)dt.$ Find ${F}^{\prime }\text{(}2)$ and the average value of ${F}^{\prime }$ over $[1,2].$

**Solution.** ${F}^{\prime }\text{(}2)=-1;$ average value of ${F}^{\prime }$ over $[1,2]$ is $-1\text{/}2.$

In the following exercises, use the Fundamental Theorem of Calculus, Part 1, to find each derivative.

**5.** $\frac{d}{dx}{\int }_{1}^{x}{e}^{-{t}^{2}}dt$

**6.** $\frac{d}{dx}{\int }_{1}^{x}{e}^{\cos  \;t}dt$

**Solution.** ${e}^{\cos  \;x}$

**7.** $\frac{d}{dx}{\int }_{3}^{x}\sqrt{9-{y}^{2}}dy$

**8.** $\frac{d}{dx}{\int }_{3}^{x}\frac{ds}{\sqrt{16-{s}^{2}}}$

**Solution.** $\frac{1}{\sqrt{16-{x}^{2}}}$

**9.** $\frac{d}{dx}{\int }_{x}^{2x}tdt$

**10.** $\frac{d}{dx}{\int }_{0}^{\sqrt{x}}tdt$

**Solution.** $\sqrt{x}\frac{d}{dx}\sqrt{x}=\frac{1}{2}$

**11.** $\frac{d}{dx}{\int }_{0}^{\sin  \;x}\sqrt{1-{t}^{2}}dt$

**12.** $\frac{d}{dx}{\int }_{\cos  \;x}^{1}\sqrt{1-{t}^{2}}dt$

**Solution.** $-\sqrt{1-{\cos  }^{2}x}\frac{d}{dx}\cos  \;x=|\sin  \;x|\sin  \;x$

**13.** $\frac{d}{dx}{\int }_{1}^{\sqrt{x}}\frac{{t}^{2}}{1+{t}^{4}}dt$

**14.** $\frac{d}{dx}{\int }_{1}^{{x}^{2}}\frac{\sqrt{t}}{1+t}dt$

**Solution.** $2x\frac{|x|}{1+{x}^{2}}$

**15.** $\frac{d}{dx}{\int }_{0}^{\ln  \;x}{e}^{t}dt$

**16.** $\frac{d}{dx}{\int }_{1}^{{e}^{x}}\ln  {u}^{2}du$

**Solution.** $\ln  ({e}^{2x})\frac{d}{dx}{e}^{x}=2x{e}^{x}$

**17.** The graph of $y={\int }_{0}^{x}f(t)dt,$ where *f* is a piecewise constant function, is shown here.

![A function with linear segments which goes through the points (0, 0), (1, 3), (2, 2), (3, 0), (4, 3), (5, 3), and (6, 2). The area under the function and above the x axis is shaded.](images/CNX_Calc_Figure_05_03_202.jpg)

1. Over which intervals is *f* positive? Over which intervals is it negative? Over which intervals, if any, is it equal to zero?
2. What are the maximum and minimum values of *f*?
3. What is the average value of *f*?

**18.** The graph of $y={\int }_{0}^{x}f(t)dt,$ where *f* is a piecewise constant function, is shown here.

![A graph of a function with linear segments that goes through the points (0, 0), (1, -1), (2, 1), (3, 1), (4, -2), (5, -2), and (6, 0). The area over the function but under the x axis over the interval (0, 1.5) and (3.25, 6) is shaded. The area under the function but over the x axis over the interval (1.5, 3.25) is shaded.](images/CNX_Calc_Figure_05_03_203.jpg)

1. Over which intervals is *f* positive? Over which intervals is it negative? Over which intervals, if any, is it equal to zero?
2. What are the maximum and minimum values of *f*?
3. What is the average value of *f*?

**Solution.** a. *f* is positive over $(1,2)$ and $(5,6),$ negative over $(0,1)$ and $(3,4),$ and zero over $(2,3)$ and $(4,5).$ b. The maximum value is 2 and the minimum is −3. c. The average value is 0.

**19.** The graph of $y={\int }_{0}^{x}ℓ(t)dt,$ where *ℓ* is a piecewise linear function, is shown here.

![A graph of a function which goes through the points (0, 0), (1, -1), (2, 1), (3, 3), (4, 3.5), (5, 4), and (6, 2). The area over the function and under the x axis over (0, 1.8) is shaded, and the area under the function and over the x axis is shaded.](images/CNX_Calc_Figure_05_03_204.jpg)

1. Over which intervals is *ℓ* positive? Over which intervals is it negative? Over which, if any, is it zero?
2. Over which intervals is *ℓ* increasing? Over which is it decreasing? Over which, if any, is it constant?
3. What is the average value of *ℓ*?

**20.** The graph of $y={\int }_{0}^{x}ℓ(t)dt,$ where *ℓ* is a piecewise linear function, is shown here.

![A graph of a function that goes through the points (0, 0), (1, 1), (2, 0), (3, -1), (4.5, 0), (5, 1), and (6, 2). The area under the function and over the x axis over the intervals (0, 2) and (4.5, 6) is shaded. The area over the function and under the x axis over the interval (2, 2.5) is shaded.](images/CNX_Calc_Figure_05_03_205.jpg)

1. Over which intervals is *ℓ* positive? Over which intervals is it negative? Over which, if any, is it zero?
2. Over which intervals is *ℓ* increasing? Over which is it decreasing? Over which intervals, if any, is it constant?
3. What is the average value of *ℓ*?

**Solution.** a. *ℓ* is positive over $(0,1)$ and $(3,6),$ and negative over $(1,3).$ b. It is increasing over $(0,1)$ and $(3,5),$ and it is constant over $(1,3)$ and $(5,6).$ c. Its average value is $\frac{1}{3}.$

In the following exercises, use a calculator to estimate the area under the curve by computing *T*₁₀, the average of the left- and right-endpoint Riemann sums using $N=10$ rectangles. Then, using the Fundamental Theorem of Calculus, Part 2, determine the exact area.

**21.** **[T]** $y={x}^{2}$ over $[0,4]$

**22.** **[T]** $y={x}^{3}+6{x}^{2}+x-5$ over $[-4,2]$

**Solution.** ${T}_{10}=49.08,{\int }_{-4}^{2}({x}^{3}+6{x}^{2}+x-5)dx=48$

**23.** **[T]** $y=\sqrt{{x}^{3}}$ over $[0,6]$

**24.** **[T]** $y=\sqrt{x}+{x}^{2}$ over $[1,9]$

**Solution.** ${T}_{10}=260.836,{\int }_{1}^{9}(\sqrt{x}+{x}^{2})dx=260$

**25.** **[T]** $\int (\cos  \;x-\sin  \;x)dx$ over $[0,pi]$

**26.** **[T]** $\int \frac{4}{{x}^{2}}dx$ over $[1,4]$

**Solution.** ${T}_{10}=3.058,{\int }_{1}^{4}\frac{4}{{x}^{2}}dx=3$

In the following exercises, evaluate each definite integral using the Fundamental Theorem of Calculus, Part 2.

**27.** ${\int }_{-1}^{2}({x}^{2}-3x)dx$

**28.** ${\int }_{-2}^{3}({x}^{2}+3x-5)dx$

**Solution.** $F(x)=\frac{{x}^{3}}{3}+\frac{3{x}^{2}}{2}-5x,F(3)-F(-2)=-\frac{35}{6}$

**29.** ${\int }_{-2}^{3}(t+2)(t-3)dt$

**30.** ${\int }_{2}^{3}({t}^{2}-9)(4-{t}^{2})dt$

**Solution.** $F(x)=-\frac{{t}^{5}}{5}+\frac{13{t}^{3}}{3}-36t,F(3)-F(2)=\frac{62}{15}$

**31.** ${\int }_{1}^{2}{x}^{9}dx$

**32.** ${\int }_{0}^{1}{x}^{99}dx$

**Solution.** $F(x)=\frac{{x}^{100}}{100},F(1)-F(0)=\frac{1}{100}$

**33.** ${\int }_{4}^{8}(4{t}^{5\text{/}2}-3{t}^{3\text{/}2})dt$

**34.** ${\int }_{1\text{/}4}^{4}({x}^{2}-\frac{1}{{x}^{2}})dx$

**Solution.** $F(x)=\frac{{x}^{3}}{3}+\frac{1}{x},F(4)-F(\frac{1}{4})=\frac{1125}{64}$

**35.** ${\int }_{1}^{2}\frac{2}{{x}^{3}}dx$

**36.** ${\int }_{1}^{4}\frac{1}{2\sqrt{x}}dx$

**Solution.** $F(x)=\sqrt{x},F(4)-F(1)=1$

**37.** ${\int }_{1}^{4}\frac{2-\sqrt{t}}{{t}^{2}}dt$

**38.** ${\int }_{1}^{16}\frac{dt}{{t}^{1\text{/}4}}$

**Solution.** $F(x)=\frac{4}{3}{t}^{3\text{/}4},F(16)-F(1)=\frac{28}{3}$

**39.** ${\int }_{0}^{2pi}\cos  \;thetadtheta$

**40.** ${\int }_{0}^{pi\text{/}2}\sin  \;thetadtheta$

**Solution.** $F(x)=-\cos  \;x,F(\frac{pi}{2})-F(0)=1$

**41.** ${\int }_{0}^{pi\text{/}4}{\sec  }^{2}thetadtheta$

**42.** ${\int }_{0}^{pi\text{/}4}\sec  \;theta\;\tan  \;thetadtheta$

**Solution.** $F(x)=\sec  \;x,F(\frac{pi}{4})-F(0)=\sqrt{2}-1$

**43.** ${\int }_{pi\text{/}3}^{pi\text{/}4}\csc  \;theta\;\cot  \;thetadtheta$

**44.** ${\int }_{pi\text{/}4}^{pi\text{/}2}{\csc  }^{2}thetadtheta$

**Solution.** $F(x)=-\cot  (x),F(\frac{pi}{2})-F(\frac{pi}{4})=1$

**45.** ${\int }_{1}^{2}(\frac{1}{{t}^{2}}-\frac{1}{{t}^{3}})dt$

**46.** ${\int }_{-2}^{-1}(\frac{1}{{t}^{2}}-\frac{1}{{t}^{3}})dt$

**Solution.** $F(t)=-\frac{1}{t}+\frac{1}{2{t}^{2}},F(-1)-F(-2)=\frac{7}{8}$

In the following exercises, use the evaluation theorem to express the integral as a function $F(x).$

**47.** ${\int }_{a}^{x}{t}^{2}dt$

**48.** ${\int }_{1}^{x}{e}^{t}dt$

**Solution.** $F(x)={e}^{x}-e$

**49.** ${\int }_{0}^{x}\cos  \;tdt$

**50.** ${\int }_{-x}^{x}\sin  \;tdt$

**Solution.** $F(x)=0$

In the following exercises, identify the roots of the integrand to remove absolute values, then evaluate using the Fundamental Theorem of Calculus, Part 2.

**51.** ${\int }_{-2}^{3}|x|dx$

**52.** ${\int }_{-2}^{4}|{t}^{2}-2t-3|dt$

**Solution.** ${\int }_{-2}^{-1}({t}^{2}-2t-3)dt-{\int }_{-1}^{3}({t}^{2}-2t-3)dt+{\int }_{3}^{4}({t}^{2}-2t-3)dt=\frac{46}{3}$

**53.** ${\int }_{0}^{pi}|\cos  \;t|dt$

**54.** ${\int }_{-pi\text{/}2}^{pi\text{/}2}|\sin  \;t|dt$

**Solution.** $-{\int }_{-pi\text{/}2}^{0}\sin  \;tdt+{\int }_{0}^{pi\text{/}2}\sin  \;tdt=2$

**55.** Suppose that the number of hours of daylight on a given day in Seattle is modeled by the function $-3.75\;\cos  (\frac{pit}{6})+12.25,$ with *t* given in months and $t=0$ corresponding to the winter solstice.

1. What is the average number of daylight hours in a year?
2. At which times *t*₁ and *t*₂, where $0\le {t}_{1}<{t}_{2}<12,$ do the number of daylight hours equal the average number?
3. Write an integral that expresses the total number of daylight hours in Seattle between ${t}_{1}$ and ${t}_{2}.$
4. Compute the mean hours of daylight in Seattle between ${t}_{1}$ and ${t}_{2},$ where $0\le {t}_{1}<{t}_{2}<12,$ and then between ${t}_{2}$ and ${t}_{1},$ and show that the average of the two is equal to the average day length.

**56.** Suppose the rate of gasoline consumption over the course of a year in the United States can be modeled by a sinusoidal function of the form $(11.21-\cos  (\frac{pit}{6}))\;\times \;{10}^{9}$ gal/mo.

1. What is the average monthly consumption, and for which values of *t* is the rate at time *t* equal to the average rate?
2. What is the number of gallons of gasoline consumed in the United States in a year?
3. Write an integral that expresses the average monthly U.S. gas consumption during the part of the year between the beginning of April $(t=3)$ and the end of September $(t=9\text{).}$

**Solution.** a. The average is $11.21\;\times \;{10}^{9}$ since $\cos  (\frac{pit}{6})$ has period 12 and integral 0 over any period. Consumption is equal to the average when $\cos  (\frac{pit}{6})=0,$ when $t=3,$ and when $t=9.$ b. Total consumption is the average rate times duration: $11.21\;\times \;12\;\times \;{10}^{9}=1.35\;\times \;{10}^{11}$ c. ${10}^{9}(11.21-\frac{1}{6}{\int }_{3}^{9}\cos  (\frac{pit}{6})dt)={10}^{9}(11.21+\frac{2}{pi})=11.84x{10}^{9}$

**57.** Explain why, if *f* is continuous over $[a,b],$ there is at least one point $c\in [a,b]$ such that $f(c)=\frac{1}{b-a}{\int }_{a}^{b}f(t)dt.$

**58.** Explain why, if *f* is continuous over $[a,b]$ and is not equal to a constant, there is at least one point $M\in [a,b]$ such that $f(M)>\frac{1}{b-a}{\int }_{a}^{b}f(t)dt$ and at least one point $m\in [a,b]$ such that $f(m)<\frac{1}{b-a}{\int }_{a}^{b}f(t)dt.$

**Solution.** If *f* is not constant, then its average is strictly smaller than the maximum and larger than the minimum, which are attained over $[a,b]$ by the extreme value theorem.

**59.** Kepler’s first law states that the planets move in elliptical orbits with the Sun at one focus. The closest point of a planetary orbit to the Sun is called the *perihelion* (for Earth, it currently occurs around January 3) and the farthest point is called the *aphelion* (for Earth, it currently occurs around July 4). Kepler’s second law states that planets sweep out equal areas of their elliptical orbits in equal times. Thus, the two arcs indicated in the following figure are swept out in equal times. At what time of year is Earth moving fastest in its orbit? When is it moving slowest?

![A horizontal ellipse with one focus marked. Two equal arcs are marked to the direct left of the focus and on the other side of the ellipse. The wedges formed by the focus and the endpoints of both arcs are shaded in blue.](images/CNX_Calc_Figure_05_03_201.jpg)

**60.** A point on an ellipse with major axis length 2*a* and minor axis length 2*b* has the coordinates $(a\;\cos  \;theta,b\;\sin  \;theta),0\le theta\le 2pi.$

1. Show that the distance from this point to the focus at $(-c,0)$ is $d(theta)=a+c\;\cos  \;theta,$ where $c=\sqrt{{a}^{2}-{b}^{2}}.$
2. Use these coordinates to show that the average distance $\overset{-}{d}$ from a point on the ellipse to the focus at $(-c,0),$ with respect to angle *θ*, is *a*.

**Solution.** a. ${d}^{2}theta={(a\;\cos  \;theta+c)}^{2}+{b}^{2}{\sin  }^{2}theta={a}^{2}+{c}^{2}{\cos  }^{2}theta+2ac\;\cos  \;theta={(a+c\;\cos  \;theta)}^{2};$ b. $\overset{-}{d}=\frac{1}{2pi}{\int }_{0}^{2pi}(a+c\;\cos  \;theta)dtheta=a$

**61.** As implied earlier, according to Kepler’s laws, Earth’s orbit is an ellipse with the Sun at one focus. The perihelion for Earth’s orbit around the Sun is 147,098,290 km and the aphelion is 152,098,232 km.

1. By placing the major axis along the *x*-axis, find the average distance from Earth to the Sun.
2. The classic definition of an astronomical unit (AU) is the distance from Earth to the Sun, and its value was computed as the average of the perihelion and aphelion distances. Is this definition justified?

**62.** The force of gravitational attraction between the Sun and a planet is $F(theta)=\frac{GmM}{{r}^{2}(theta)},$ where *m* is the mass of the planet, *M* is the mass of the Sun, *G* is a universal constant, and $r(theta)$ is the distance between the Sun and the planet when the planet is at an angle *θ* with the major axis of its orbit. Assuming that *M*, *m*, and the ellipse parameters *a* and *b* (half-lengths of the major and minor axes) are given, set up—but do not evaluate—an integral that expresses in terms of $G,m,M,a,b$ the average gravitational force between the Sun and the planet.

**Solution.** Mean gravitational force = $\frac{GmM}{2pi}{\int }_{0}^{2pi}\frac{1}{{(a+\sqrt{{a}^{2}-{b}^{2}}\cos  \;theta)}^{2}}dtheta.$

**63.** The displacement from rest of a mass attached to a spring satisfies the simple harmonic motion equation $x(t)=A\;\cos  (omegat-varphi),$ where $varphi$ is a phase constant, *ω* is the angular frequency, and *A* is the amplitude. Find the average velocity, the average speed (magnitude of velocity), the average displacement, and the average distance from rest (magnitude of displacement) of the mass.

### Key Terms

- **fundamental theorem of calculus** — the theorem, central to the entire development of calculus, that establishes the relationship between differentiation and integration
- **fundamental theorem of calculus, part 1** — uses a definite integral to define an antiderivative of a function
- **fundamental theorem of calculus, part 2** — (also, **evaluation theorem**) we can evaluate a definite integral by evaluating the antiderivative of the integrand at the endpoints of the interval and subtracting
- **mean value theorem for integrals** — guarantees that a point *c* exists such that $f(c)$ is equal to the average value of the function


## 1.4. Integration Formulas and the Net Change Theorem


**Learning Objectives.**

- Apply the basic integration formulas.
- Explain the significance of the net change theorem.
- Use the net change theorem to solve applied problems.
- Apply the integrals of odd and even functions.

In this section, we use some basic integration formulas studied previously to solve some key applied problems. It is important to note that these formulas are presented in terms of *indefinite* integrals. Although definite and indefinite integrals are closely related, there are some key differences to keep in mind. A definite integral is either a number (when the limits of integration are constants) or a single function (when one or both of the limits of integration are variables). An indefinite integral represents a family of functions, all of which differ by a constant. As you become more familiar with integration, you will get a feel for when to use definite integrals and when to use indefinite integrals. You will naturally select the correct approach for a given problem without thinking too much about it. However, until these concepts are cemented in your mind, think carefully about whether you need a definite integral or an indefinite integral and make sure you are using the proper notation based on your choice.

### Basic Integration Formulas

Recall the integration formulas given in the table in Antiderivatives and the rule on properties of definite integrals. Let’s look at a few examples of how to apply these rules.

**Example 1.23.** *Integrating a Function Using the Power Rule.* Use the power rule to integrate the function ${\int }_{1}^{4}\sqrt{t}(1+t)dt.$

**Solution.** The first step is to rewrite the function and simplify it so we can apply the power rule:

$$\begin{matrix}{\int }_{1}^{4}\sqrt{t}(1+t)dt & ={\int }_{1}^{4}{t}^{1\text{/}2}(1+t)dt\\\\ & ={\int }_{1}^{4}({t}^{1\text{/}2}+{t}^{3\text{/}2})dt.\end{matrix}$$

Now apply the power rule:

$$\begin{matrix}{\int }_{1}^{4}({t}^{1\text{/}2}+{t}^{3\text{/}2})dt & ={(\frac{2}{3}{t}^{3\text{/}2}+\frac{2}{5}{t}^{5\text{/}2})|}_{1}^{4}\\ & =[\frac{2}{3}{(4)}^{3\text{/}2}+\frac{2}{5}{(4)}^{5\text{/}2}]-[\frac{2}{3}{(1)}^{3\text{/}2}+\frac{2}{5}{(1)}^{5\text{/}2}]\\ & =\frac{256}{15}.\end{matrix}$$

**Checkpoint 1.21.** Find the definite integral of $f(x)={x}^{2}-3x$ over the interval $[1,3].$

**Solution.** $-\frac{10}{3}$

**Hint.** Follow the process from Section 1.7 to solve the problem.

### The Net Change Theorem

The *net change theorem* considers the integral of a *rate of change*. It says that when a quantity changes, the new value equals the initial value plus the integral of the rate of change of that quantity. The formula can be expressed in two ways. The second is more familiar; it is simply the definite integral.

> **Net Change Theorem.** The new value of a changing quantity equals the initial value plus the integral of the rate of change:
> $$\begin{matrix}\\\\F(b)=F(a)+{\int }_{a}^{b}F\prime (x)dx\\\text{or}\\{\int }_{a}^{b}F\prime (x)dx=F(b)-F(a).\end{matrix}$$

Subtracting $F(a)$ from both sides of the first equation yields the second equation. Since they are equivalent formulas, which one we use depends on the application.

The significance of the net change theorem lies in the results. Net change can be applied to area, distance, and volume, to name only a few applications. Net change accounts for negative quantities automatically without having to write more than one integral. To illustrate, let’s apply the net change theorem to a velocity function in which the result is displacement.

We looked at a simple example of this in The Definite Integral. Suppose a car is moving due north (the positive direction) at 40 mph between 2 p.m. and 4 p.m., then the car moves south at 30 mph between 4 p.m. and 5 p.m. We can graph this motion as shown in Figure 1.31.

![The graph shows speed versus time for the given motion of a car.](images/CNX_Calc_Figure_05_04_002.jpg)

Just as we did before, we can use definite integrals to calculate the net displacement as well as the total distance traveled. The net displacement is given by

$$\begin{matrix}{\int }_{2}^{5}v(t)dt & ={\int }_{2}^{4}40dt+{\int }_{4}^{5}-30dt\\ & =80-30\\ & =50.\end{matrix}$$

Thus, at 5 p.m. the car is 50 mi north of its starting position. The total distance traveled is given by

$$\begin{matrix}\\\\{\int }_{2}^{5}|v(t)|dt & ={\int }_{2}^{4}40dt+{\int }_{4}^{5}30dt\\ & =80+30\\ & =110.\end{matrix}$$

Therefore, between 2 p.m. and 5 p.m., the car traveled a total of 110 mi.

To summarize, net displacement may include both positive and negative values. In other words, the velocity function accounts for both forward distance and backward distance. To find net displacement, integrate the velocity function over the interval. Total distance traveled, on the other hand, is always positive. To find the total distance traveled by an object, regardless of direction, we need to integrate the absolute value of the velocity function.

**Example 1.24.** *Finding Net Displacement.* Given a velocity function $v(t)=3t-5$ (in meters per second) for a particle in motion from time $t=0$ to time $t=3,$ find the net displacement of the particle.

**Solution.** Applying the net change theorem, we have

$$\begin{matrix}{\int }_{0}^{3}(3t-5)dt & =\frac{3{t}^{2}}{2}-5t{|}_{0}^{3}\\\\ & =[\frac{3{(3)}^{2}}{2}-5(3)]-0\\ & =\frac{27}{2}-15\\ & =\frac{27}{2}-\frac{30}{2}\\ & =-\frac{3}{2}.\end{matrix}$$

The net displacement is $-\frac{3}{2}$ m (Figure 1.32).

![The graph shows velocity versus time for a particle moving with a linear velocity function.](images/CNX_Calc_Figure_05_04_003.jpg)

**Example 1.25.** *Finding the Total Distance Traveled.* Use Example 1.24 to find the total distance traveled by a particle according to the velocity function $v(t)=3t-5$ m/sec over a time interval $[0,3].$

**Solution.** The total distance traveled includes both the positive and the negative values. Therefore, we must integrate the absolute value of the velocity function to find the total distance traveled.

To continue with the example, use two integrals to find the total distance. First, find the *t*-intercept of the function, since that is where the division of the interval occurs. Set the equation equal to zero and solve for *t*. Thus,

$$\begin{matrix}3t-5 & = & 0\\3t & = & 5\\t & = & \frac{5}{3}.\end{matrix}$$

The two subintervals are $[0,\frac{5}{3}]$ and $[\frac{5}{3},3].$ To find the total distance traveled, integrate the absolute value of the function. Since the function is negative over the interval $[0,\frac{5}{3}],$ we have $|v(t)|=-v(t)$ over that interval. Over $[\frac{5}{3},3],$ the function is positive, so $|v(t)|=v(t).$ Thus, we have

$$\begin{matrix}\\\\{\int }_{0}^{3}|v(t)|dt & ={\int }_{0}^{5\text{/}3}-v(t)dt+{\int }_{5\text{/}3}^{3}v(t)dt\\\\ & ={\int }_{0}^{5\text{/}3}5-3tdt+{\int }_{5\text{/}3}^{3}3t-5dt\\ & ={(5t-\frac{3{t}^{2}}{2})|}_{0}^{5\text{/}3}+{(\frac{3{t}^{2}}{2}-5t)|}_{5\text{/}3}^{3}\\ & =[5(\frac{5}{3})-\frac{3{(5\text{/}3)}^{2}}{2}]-0+[\frac{27}{2}-15]-[\frac{3{(5\text{/}3)}^{2}}{2}-\frac{25}{3}]\\ & =\frac{25}{3}-\frac{25}{6}+\frac{27}{2}-15-\frac{25}{6}+\frac{25}{3}\\ & =\frac{41}{6}.\end{matrix}$$

So, the total distance traveled is $\frac{41}{6}$ m.

**Checkpoint 1.22.** Find the net displacement and total distance traveled in meters given the velocity function $f(t)=\frac{1}{2}{e}^{t}-2$ over the interval $[0,2].$

**Solution.** Net displacement: $\frac{{e}^{2}-9}{2}\approx -0.8055\;\text{m;}$ total distance traveled: $4\;\ln  \;4-7.5+\frac{{e}^{2}}{2}\approx 1.740$ m

**Hint.** Follow the procedures from Example 1.24 and Example 1.25. Note that $f(t)\le 0$ for $t\le \ln  \;4,$ and $f(t)\ge 0$ for $t\ge \ln  \;4.$

### Applying the Net Change Theorem

The net change theorem can be applied to the flow and consumption of fluids, as shown in Example 1.26.

**Example 1.26.** *How Many Gallons of Gasoline Are Consumed?.* If the motor on a motorboat is started at $t=0$ and the boat consumes gasoline at the rate of $5-0.1{t}^{3}$ gal/hr, how much gasoline is used in the first 2 hours?

**Solution.** Express the problem as a definite integral, integrate, and evaluate using the Fundamental Theorem of Calculus. The limits of integration are the endpoints of the interval $[0,2].$ We have

$${\int }_{0}^{2}(5-0.1{t}^{3})dt=(5t-0.1\frac{{t}^{4}}{4}){{|}^{2}}_{0}\;=[5(2)-0.1\frac{{(2)}^{4}}{4}]-0\;=10-0.4\;=9.6$$

Thus, the motorboat uses 9.6 gal of gas in 2 hours.

**Example 1.27.** *Chapter Opener: Iceboats.* ![(credit: modification of work by Carter Brown, Flickr)](images/CNX_Calc_Figure_05_01_018.jpg)

As we saw at the beginning of the chapter, top iceboat racers ([Chapter 1](chapter_01.md)) can attain speeds of up to five times the wind speed. Andrew is an intermediate iceboater, though, so he attains speeds equal to only twice the wind speed. Suppose Andrew takes his iceboat out one morning when a light 5-mph breeze has been blowing all morning. As Andrew gets his iceboat set up, though, the wind begins to pick up. During his first half hour of iceboating, the wind speed increases according to the function $v(t)=20t+5.$ For the second half hour of Andrew’s outing, the wind remains steady at 15 mph. In other words, the wind speed is given by

$$v(t)=\begin{cases}20t+5 & \text{for} & 0\le t\le \frac{1}{2}\\15 & \text{for} & \frac{1}{2}\le t\le 1.\end{cases}$$

Recalling that Andrew’s iceboat travels at twice the wind speed, and assuming he moves in a straight line away from his starting point, how far is Andrew from his starting point after 1 hour?

**Solution.** To figure out how far Andrew has traveled, we need to integrate his velocity, which is twice the wind speed. Then

Distance $={\int }_{0}^{1}2v(t)dt.$

Substituting the expressions we were given for $v(t),$ we get

$$\begin{matrix}{\int }_{0}^{1}2v(t)dt & ={\int }_{0}^{1\text{/}2}2v(t)dt+{\int }_{1\text{/}2}^{1}2v(t)dt\\ & ={\int }_{0}^{1\text{/}2}2(20t+5)dt+{\int }_{1\text{/}2}^{1}2(15)dt\\ & ={\int }_{0}^{1\text{/}2}(40t+10)dt+{\int }_{1\text{/}2}^{1}30dt\\ & =[20{t}^{2}+10t]{|}_{0}^{1\text{/}2}+[30t]{|}_{1\text{/}2}^{1}\\ & =(\frac{20}{4}+5)-0+(30-15)\\ & =25.\end{matrix}$$

Andrew is 25 mi from his starting point after 1 hour.

**Checkpoint 1.23.** Suppose that, instead of remaining steady during the second half hour of Andrew’s outing, the wind starts to die down according to the function $v(t)=-10t+20.$ In other words, the wind speed is given by

$$v(t)=\begin{cases}20t+5 & \text{for} & 0\le t\le \frac{1}{2}\\-10t+15 & \text{for} & \frac{1}{2}\le t\le 1.\end{cases}$$

Under these conditions, how far from his starting point is Andrew after 1 hour?

**Solution.** 17.5 mi

**Hint.** Don’t forget that Andrew’s iceboat moves twice as fast as the wind.

### Integrating Even and Odd Functions

We saw in Functions and Graphs that an even function is a function in which $f(-x)=f(x)$ for all *x* in the domain—that is, the graph of the curve is unchanged when *x* is replaced with −*x*. The graphs of even functions are symmetric about the *y*-axis. An odd function is one in which $f(-x)=-f(x)$ for all *x* in the domain, and the graph of the function is symmetric about the origin.

Integrals of even functions, when the limits of integration are from −*a* to *a*, involve two equal areas, because they are symmetric about the *y*-axis. Integrals of odd functions, when the limits of integration are similarly $[-a,a],$ evaluate to zero because the areas above and below the *x*-axis are equal.

> **Rule: Integrals of Even and Odd Functions.** For continuous even functions such that $f(-x)=f(x),$
> $${\int }_{-a}^{a}f(x)dx=2{\int }_{0}^{a}f(x)dx.$$
> For continuous odd functions such that $f(-x)=-f(x),$
> $${\int }_{-a}^{a}f(x)dx=0.$$

**Example 1.28.** *Integrating an Even Function.* Integrate the even function ${\int }_{-2}^{2}(3{x}^{8}-2)dx$ and verify that the integration formula for even functions holds.

**Solution.** The symmetry appears in the graphs in Figure 1.34. Graph (a) shows the region below the curve and above the *x*-axis. We have to zoom in to this graph by a huge amount to see the region. Graph (b) shows the region above the curve and below the *x*-axis. The signed area of this region is negative. Both views illustrate the symmetry about the *y*-axis of an even function. We have

$$\begin{matrix}{\int }_{-2}^{2}(3{x}^{8}-2)dx & =(\frac{{x}^{9}}{3}-2x){|}_{-2}^{2}\\\\\\ & =[\frac{{(2)}^{9}}{3}-2(2)]-[\frac{{(-2)}^{9}}{3}-2(-2)]\\ & =(\frac{512}{3}-4)-(-\frac{512}{3}+4)\\ & =\frac{1000}{3}.\end{matrix}$$

To verify the integration formula for even functions, we can calculate the integral from 0 to 2 and double it, then check to make sure we get the same answer.

$$\begin{matrix}{\int }_{0}^{2}(3{x}^{8}-2)dx & =(\frac{{x}^{9}}{3}-2x){|}_{0}^{2}\\\\ & =\frac{512}{3}-4\\ & =\frac{500}{3}\end{matrix}$$

Since $2\cdot  \frac{500}{3}=\frac{1000}{3},$ we have verified the formula for even functions in this particular example.

![Graph (a) shows the positive area between the curve and the *x*-axis, whereas graph (b) shows the negative area between the curve and the *x*-axis. Both views show the symmetry about the *y*-axis.](images/CNX_Calc_Figure_05_04_005.jpg)

**Example 1.29.** *Integrating an Odd Function.* Evaluate the definite integral of the odd function $-5\;\sin  \;x$ over the interval $[-pi,pi].$

**Solution.** The graph is shown in Figure 1.35. We can see the symmetry about the origin by the positive area above the *x*-axis over $[-pi,0],$ and the negative area below the *x*-axis over $[0,pi].$ We have

$$\begin{matrix}{\int }_{-pi}^{pi}-5\;\sin  \;xdx & =-5(-\cos  \;x){|}_{-pi}^{pi}\\\\\\ & =5\;\cos  \;x{|}_{-pi}^{pi}\\ & =[5\;\cos  \;pi]-[5\;\cos  (-pi)]\\ & =-5-(-5)\\ & =0.\end{matrix}$$

![The graph shows areas between a curve and the *x*-axis for an odd function.](images/CNX_Calc_Figure_05_04_006.jpg)

**Checkpoint 1.24.** Integrate the function ${\int }_{-2}^{2}{x}^{4}dx.$

**Solution.** $\frac{64}{5}$

**Hint.** Integrate an even function.

### Key Concepts

- The net change theorem states that when a quantity changes, the final value equals the initial value plus the integral of the rate of change. Net change can be a positive number, a negative number, or zero.
- The area under an even function over a symmetric interval can be calculated by doubling the area over the positive *x*-axis. For an odd function, the integral over a symmetric interval equals zero, because half the area is negative.

### Key Equations

|  |  |
|---|---|
| **Net Change Theorem** | $F(b)=F(a)+{\int }_{a}^{b}F'(x)dx$ ${\int }_{a}^{b}F'(x)dx=F(b)-F(a)$ |

### Exercises

Use basic integration formulas to compute the following antiderivatives or definite integrals.

**1.** $\int (\sqrt{x}-\frac{1}{\sqrt{x}})dx$

**Solution.** $\int (\sqrt{x}-\frac{1}{\sqrt{x}})dx=\int {x}^{1\text{/}2}dx-\int {x}^{-1\text{/}2}dx=\frac{2}{3}{x}^{3\text{/}2}+{C}_{1}-2{x}^{1\text{/}2}+{C}_{2}=\frac{2}{3}{x}^{3\text{/}2}-2{x}^{1\text{/}2}+C$

**2.** $\int ({e}^{2x}-\frac{1}{2}{e}^{x\text{/}2})dx$

**3.** $\int \frac{dx}{2x}$

**Solution.** $\int \frac{dx}{2x}=\frac{1}{2}\ln  |x|+C$

**4.** $\int \frac{x-1}{{x}^{2}}dx$

**5.** ${\int }_{0}^{pi}(\sin  \;x-\cos  \;x)dx$

**Solution.** ${\int }_{0}^{pi}\sin  \;xdx-{\int }_{0}^{pi}\cos  \;xdx=-\cos  \;x{|}_{0}^{pi}-(\sin  \;x){|}_{0}^{pi}=(-(-1)+1)-(0-0)=2$

**6.** ${\int }_{0}^{pi\text{/}2}(x-\sin  \;x)dx$

**7.** Write an integral that expresses the increase in the perimeter $P(s)$ of a square when its side length *s* increases from 2 units to 4 units and evaluate the integral.

**Solution.** $P(s)=4s,$ so $\frac{dP}{ds}=4$ and ${\int }_{2}^{4}4ds=8.$

**8.** Write an integral that quantifies the change in the area $A(s)={s}^{2}$ of a square when the side length doubles from *S* units to 2*S* units and evaluate the integral.

**9.** A regular *N*-gon (an *N*-sided polygon with sides that have equal length *s*, such as a pentagon or hexagon) has perimeter *Ns*. Write an integral that expresses the increase in perimeter of a regular *N*-gon when the length of each side increases from 1 unit to 2 units and evaluate the integral.

**Solution.** ${\int }_{1}^{2}Nds=N$

**10.** The area of a regular pentagon with side length $a>0$ is *pa*² with $p=\frac{1}{4}\sqrt{5\left( 5+2\sqrt{5} \right)}.$ The Pentagon in Washington, DC, has inner sides of length 360 ft and outer sides of length 920 ft. Write an integral to express the area of the roof of the Pentagon according to these dimensions and evaluate this area.

**11.** A dodecahedron is a Platonic solid with a surface that consists of 12 pentagons, each of equal area. By how much does the surface area of a dodecahedron increase as the side length of each pentagon doubles from 1 unit to 2 units?

**Solution.** With *p* as in the previous exercise, each of the 12 pentagons increases in area from 2*p* to 4*p* units so the net increase in the area of the dodecahedron is 36*p* units.

**12.** An icosahedron is a Platonic solid with a surface that consists of 20 equilateral triangles. By how much does the surface area of an icosahedron increase as the side length of each triangle doubles from *a* unit to 2*a* units?

**13.** Write an integral that quantifies the change in the area of the surface of a cube when its side length doubles from *s* unit to 2*s* units and evaluate the integral.

**Solution.** $18{s}^{2}=6{\int }_{s}^{2s}2xdx$

**14.** Write an integral that quantifies the increase in the volume of a cube when the side length doubles from *s* unit to 2*s* units and evaluate the integral.

**15.** Write an integral that quantifies the increase in the surface area of a sphere as its radius doubles from *R* unit to 2*R* units and evaluate the integral.

**Solution.** $12pi{R}^{2}=8pi{\int }_{R}^{2R}rdr$

**16.** Write an integral that quantifies the increase in the volume of a sphere as its radius doubles from *R* unit to 2*R* units and evaluate the integral.

**17.** Suppose that a particle moves along a straight line with velocity $v(t)=4-2t,$ where $0\le t\le 2$ (in meters per second). Find the displacement at time *t* and the total distance traveled up to $t=2.$

**Solution.** $d(t)={\int }_{0}^{t}v(s)ds=4t-{t}^{2}.$ The total distance is $d(2)=4\;\text{m}\text{.}$

**18.** Suppose that a particle moves along a straight line with velocity defined by $v(t)={t}^{2}-3t-18,$ where $0\le t\le 6$ (in meters per second). Find the displacement at time *t* and the total distance traveled up to $t=6.$

**19.** Suppose that a particle moves along a straight line with velocity defined by $v(t)=|2t-6|,$ where $0\le t\le 6$ (in meters per second). Find the displacement at time *t* and the total distance traveled up to $t=6.$

**Solution.** $d(t)={\int }_{0}^{t}v(s)ds.$ For $t<3,d(t)={\int }_{0}^{t}(6-2t)dt=6t-{t}^{2}.$ For $t>3,d(t)=d(3)+{\int }_{3}^{t}(2t-6)dt=9+({t}^{2}-6t){|}_{3}^{6}.$


The total distance is $d(6)=18\;\text{m}\text{.}$

**20.** Suppose that a particle moves along a straight line with acceleration defined by $a(t)=t-3$ (in meters per second per second), where $0\le t\le 6$. Find the velocity $v$ and displacement $d$ at time *t* and the total distance traveled up to $t=6$ if $v(0)=3$ and $d(0)=0.$

**21.** A ball is thrown upward from a height of 1.5 m at an initial speed of 40 m/sec. Acceleration resulting from gravity is −9.8 m/sec². Neglecting air resistance, solve for the velocity $v(t)$ and the height $h(t)$ of the ball *t* seconds after it is thrown and before it returns to the ground.

**Solution.** $v(t)=40-9.8t\text{m/sec};h(t)=1.5+40t-4.9{t}^{2}$ m/s

**22.** A ball is thrown upward from a height of 3 m at an initial speed of 60 m/sec. Acceleration resulting from gravity is −9.8 m/sec². Neglecting air resistance, solve for the velocity $v(t)$ and the height $h(t)$ of the ball *t* seconds after it is thrown and before it returns to the ground.

**23.** The area $A(t)$ of a circular shape is growing at a constant rate. If the area increases from 4*π* units to 9*π* units between times $t=2$ and $t=3,$ find the net change in the radius during that time.

**Solution.** The net increase is 1 unit.

**24.** A spherical balloon is being inflated at a constant rate. If the volume of the balloon changes from 36*π* in.³ to 288*π* in.³ between time $t=30$ and $t=60$ seconds, find the net change in the radius of the balloon during that time.

**25.** Water flows into a conical tank with cross-sectional area *πx*² at height *x* and volume $\frac{pi{x}^{3}}{3}$ up to height *x*. If water flows into the tank at a rate of 1 m³/min, find the height of water in the tank after 5 min. Find the change in height between 5 min and 10 min.

**Solution.** At $t=5,$ the height of water is $x={(\frac{15}{pi})}^{1\text{/}3}\;\text{m}\text{.}.$ The net change in height from $t=5$ to $t=10$ is ${(\frac{30}{pi})}^{1\text{/}3}-{(\frac{15}{pi})}^{1\text{/}3}$ m.

**26.** A horizontal cylindrical tank has cross-sectional area $A(x)=4(6x-{x}^{2}){m}^{2}$ at height *x* meters above the bottom when $x\le 3.$

1. The volume *V* between heights *a* and *b* is ${\int }_{a}^{b}A(x)dx.$ Find the volume at heights between 2 m and 3 m.
2. Suppose that oil is being pumped into the tank at a rate of 50 L/min. Using the chain rule, $\frac{dx}{dt}=\frac{dx}{dV}\;\frac{dV}{dt},$ at how many meters per minute is the height of oil in the tank changing, expressed in terms of *x*, when the height is at *x* meters?
3. How long does it take to fill the tank to 3 m starting from a fill level of 2 m?

**27.** The following table lists the electrical power in gigawatts—the rate at which energy is consumed—used in a certain city for different hours of the day, in a typical 24-hour period, with hour 1 corresponding to midnight to 1 a.m.

Find the total amount of energy in gigawatt-hours (gW-h) consumed by the city in a typical 24-hour period.

**Solution.** The total daily power consumption is estimated as the sum of the hourly power rates, or 911 gW-h.

**28.** The average residential electrical power use (in hundreds of watts) per hour is given in the following table.

1. Compute the average total energy used in a day in kilowatt-hours (kWh).
2. If a ton of coal generates 1842 kWh, how long does it take for an average residence to burn a ton of coal?
3. Explain why the data might fit a plot of the form $p(t)=11.5-7.5\;\sin  (\frac{pit}{12}).$

**29.** The data in the following table are used to estimate the average power output produced by Peter Sagan for each of the last 18 sec of Stage 1 of the 2012 Tour de France.

Estimate the net energy used in kilojoules (kJ), noting that 1W = 1 J/s, and the average power output by Sagan during this time interval.

**Solution.** 17 kJ

**30.** The data in the following table are used to estimate the average power output produced by Peter Sagan for each 15-min interval of Stage 1 of the 2012 Tour de France.

Estimate the net energy used in kilojoules, noting that 1W = 1 J/s.

**31.** The distribution of incomes as of 2012 in the United States in `$`5000 increments is given in the following table. The *k*th row denotes the percentage of households with incomes between `$`$5000xk$ and $5000xk+4999.$ The row $k=40$ contains all households with income between `$`200,000 and `$`250,000.

1. Estimate the percentage of U.S. households in 2012 with incomes less than `$`55,000.
2. What percentage of households had incomes exceeding `$`85,000?
3. Plot the data and try to fit its shape to that of a graph of the form $a(x+c){e}^{-b(x+e)}$ for suitable $a,b,c.$

**Solution.** a. 54.3%; b. 27.00%; c. The curve in the following plot is $2.35(t+3){e}^{-0.15(t+3)}.$

![A graph of the data and a function approximating the data. The function is a very close approximation.](images/CNX_Calc_Figure_05_04_202.jpg)

**32.** Newton’s law of gravity states that the gravitational force exerted by an object of mass *M* and one of mass *m* with centers that are separated by a distance *r* is $F=G\frac{mM}{{r}^{2}},$ with *G* an empirical constant $G=6.67x{10}^{-11}\;{m}^{3}\text{/}(kg\cdot  {s}^{2}).$ The work done by a variable force over an interval $[a,b]$ is defined as $W={\int }_{a}^{b}F(x)dx.$ If Earth has mass $5.97219\;\times \;{10}^{24}$ and radius 6371 km, compute the amount of work to elevate a polar weather satellite of mass 1400 kg to its orbiting altitude of 850 km above Earth.

**33.** For a given motor vehicle, the maximum achievable deceleration from braking is approximately 7 m/sec² on dry concrete. On wet asphalt, it is approximately 2.5 m/sec². Given that 1 mph corresponds to 0.447 m/sec, find the total distance that a car travels in meters on dry concrete after the brakes are applied until it comes to a complete stop if the initial velocity is 67 mph (30 m/sec) or if the initial braking velocity is 56 mph (25 m/sec). Find the corresponding distances if the surface is slippery wet asphalt.

**Solution.** In dry conditions, with initial velocity ${v}_{0}=30$ m/s, $D=64.3$ and, if ${v}_{0}=25,D=44.64.$ In wet conditions, if ${v}_{0}=30,$ and $D=180$ and if ${v}_{0}=25,D=125.$

**34.** John is a 25-year old man who weighs 160 lb. He burns $500-50t$ calories/hr while riding his bike for *t* hours. If an oatmeal cookie has 55 cal and John eats cookies at a rate of 4*t* calories during the *t*th hour, how many net calories has he lost after 3 hours riding his bike?

**35.** Sandra is a 25-year old woman who weighs 120 lb. She burns $300-50t$ cal/hr while walking on her treadmill. Her caloric intake from drinking Gatorade is 100*t* calories/hour during the *t*th hour. What is her net decrease in calories after walking for 3 hours?

**Solution.** 225 cal

**36.** A motor vehicle has a maximum efficiency of 33 mpg at a cruising speed of 40 mph. The efficiency drops at a rate of 0.1 mpg/mph between 40 mph and 50 mph, and at a rate of 0.4 mpg/mph between 50 mph and 80 mph. What is the efficiency in miles per gallon if the car is cruising at 50 mph? What is the efficiency in miles per gallon if the car is cruising at 80 mph? If gasoline costs `$`3.50/gal, what is the cost of fuel to drive 50 mi at 40 mph, at 50 mph, and at 80 mph?

**37.** Although some engines are more efficient at given a horsepower than others, on average, fuel efficiency decreases with horsepower at a rate of $1\text{/}25$ mpg/horsepower. If a typical 50-horsepower engine has an average fuel efficiency of 32 mpg, what is the average fuel efficiency of an engine with the following horsepower: 150, 300, 450?

**Solution.** $E(150)=28,E(300)=22,E(450)=16$

**38.** **[T]** The following table lists the 2013 schedule of federal income tax versus taxable income.

Suppose that Steve just received a `$`10,000 raise. How much of this raise is left after federal taxes if Steve’s salary before receiving the raise was `$`40,000? If it was `$`90,000? If it was `$`385,000?

**39.** **[T]** The following table provides hypothetical data regarding the level of service for a certain highway.

|  |  |  |
|---|---|---|
|  |  |  |
|  |  |  |
|  |  |  |
|  |  |  |
|  | **–** |  |
|  |  |  |

1. Plot vehicles per hour per lane on the *x*-axis and highway speed on the *y*-axis.
2. Compute the average decrease in speed (in miles per hour) per unit increase in congestion (vehicles per hour per lane) as the latter increases from 600 to 1000, from 1000 to 1500, and from 1500 to 2100. Does the decrease in miles per hour depend linearly on the increase in vehicles per hour per lane?
3. Plot minutes per mile (60 times the reciprocal of miles per hour) as a function of vehicles per hour per lane. Is this function linear?

**Solution.** a.

![A plot of the given data, which decreases in a roughly concave down manner from 600 to 2200.](images/CNX_Calc_Figure_05_04_203.jpg)

b. Between 600 and 1000 the average decrease in vehicles per hour per lane is −0.0075. Between 1000 and 1500 it is −0.006 per vehicles per hour per lane, and between 1500 and 2100 it is −0.04 vehicles per hour per lane. c.

![A graph of given data, showing that minutes per mile increases dramatically as wehicles per hour reaches 2000.](images/CNX_Calc_Figure_05_04_204.jpg)

The graph is nonlinear, with minutes per mile increasing dramatically as vehicles per hour per lane reach 2000.

For the next two exercises use the data in the following table, which displays bald eagle populations from 1963 to 2000 in the continental United States.

**40.** **[T]** The graph below plots the quadratic $p(t)=6.48{t}^{2}-80.3\;1t+585.69$ against the data in preceding table, normalized so that $t=0$ corresponds to 1963. Estimate the average number of bald eagles per year present for the 37 years by computing the average value of *p* over $[0,37].$

![A graph of the data and a quadratic function that closely approximates it.](images/CNX_Calc_Figure_05_04_205.jpg)

**41.** **[T]** The graph below plots the cubic $p(t)=0.07{t}^{3}+2.42{t}^{2}-25.63t+521.23$ against the data in the preceding table, normalized so that $t=0$ corresponds to 1963. Estimate the average number of bald eagles per year present for the 37 years by computing the average value of *p* over $[0,37].$

![A graph of the data and a cubic function that closely approximates it.](images/CNX_Calc_Figure_05_04_206.jpg)

**Solution.** $\frac{1}{37}{\int }_{0}^{37}p(t)dt=\frac{0.07{(37)}^{3}}{4}+\frac{2.42{(37)}^{2}}{3}-\frac{25.63(37)}{2}+521.23\approx 2037$

**42.** **[T]** Suppose you go on a road trip and record your speed at every half hour, as compiled in the following table. The best quadratic fit to the data is $q(t)=5{x}^{2}-11x+49\text{,}$ shown in the accompanying graph. Integrate *q* to estimate the total distance driven over the 3 hours.

![A graph of the data and a curve meant to approximate it.](images/CNX_Calc_Figure_05_04_207.jpg)

As a car accelerates, it does not accelerate at a constant rate; rather, the acceleration is variable. For the following exercises, use the following table, which contains the acceleration measured at every second as a driver merges onto a freeway.

As a car accelerates, it does not accelerate at a constant rate; rather, the acceleration is variable. For the next three exercises use the following table, which contains the acceleration measured at every second as a driver merges onto a freeway.

**43.** **[T]** The accompanying graph plots the best quadratic fit, $a(t)=-0.70{t}^{2}+1.44t+10.44,$ to the data from the preceding table. Compute the average value of $a(t)$ to estimate the average acceleration between $t=0$ and $t=5.$

![A graph of the data and a curve that closely approximates the data.](images/CNX_Calc_Figure_05_04_208.jpg)

**Solution.** Average acceleration is $\frac{1}{5}(-\frac{0.7}{3}{t}^{3}+\frac{1.44}{2}{t}^{2}+10.44t){|}_{0}^{5}=\frac{1}{5}(-\frac{0.7}{3}({5}^{3})+\frac{1.44}{2}({5}^{2})+10.44(5))\approx 8.2067$ mph/s.

**44.** **[T]** Using your acceleration equation from the previous exercise, find the corresponding velocity equation. Assuming the initial velocity is 65 mph, find the velocity at time $t=0.$

**45.** **[T]** Using your velocity equation from the previous exercise, find the corresponding distance equation, assuming your initial distance is 0 mi. How far did you travel while you accelerated your car? (*Hint:* You will need to convert time units.)

**Solution.** $s(t)=v(t)dt=\int (-\frac{7}{30}{t}^{3}+0.72{t}^{2}+10.44t+23.967)dt=-\frac{7}{120}{t}^{4}+\frac{0.72}{3}{t}^{3}+\frac{10.44}{2}{t}^{2}+23.967t+C=174.24\;\text{feet}$

**46.** **[T]** The number of hamburgers sold at a restaurant throughout the day is given in the following table, with the accompanying graph plotting the best cubic fit to the data, $b(t)=0.12{t}^{3}-2.13{t}^{2}+12.13t+3.91,$ with $t=0$ corresponding to 9 a.m. and $t=12$ corresponding to 9 p.m. Compute the average value of $b(t)$ to estimate the average number of hamburgers sold per hour.

![A map of the data and a curve meant to approximate the data.](images/CNX_Calc_Figure_05_04_209.jpg)

**47.** **[T]** An athlete runs by a motion detector, which records her speed, as displayed in the following table. The best linear fit to this data, $ℓ(t)=-0.068t+5.14\text{,}$ is shown in the accompanying graph. Use the average value of $ℓ(t)$ between $t=0$ and $t=40$ to estimate the runner’s average speed.

![A graph of the data and a line to approximate the data.](images/CNX_Calc_Figure_05_04_210.jpg)

**Solution.** $\frac{1}{40}{\int }_{0}^{40}(-0.068t+5.14)dt=-\frac{0.068(40)}{2}+5.14=3.78\text{m/sec}$

### Key Terms

- **net change theorem** — if we know the rate of change of a quantity, the net change theorem says the future quantity is equal to the initial quantity plus the integral of the rate of change of the quantity


## 1.5. Substitution


**Learning Objectives.**

- Use substitution to evaluate indefinite integrals.
- Use substitution to evaluate definite integrals.

The Fundamental Theorem of Calculus gave us a method to evaluate integrals without using Riemann sums. The drawback of this method, though, is that we must be able to find an antiderivative, and this is not always easy. In this section we examine a technique, called *integration by substitution*, to help us find antiderivatives. Specifically, this method helps us find antiderivatives when the integrand is the result of a chain-rule derivative.

At first, the approach to the substitution procedure may not appear very obvious. However, it is primarily a visual task—that is, the integrand shows you what to do; it is a matter of recognizing the form of the function. So, what are we supposed to see? We are looking for an integrand of the form $f[g(x)]{g}^{\prime }\text{(}x)dx.$ For example, in the integral $\int {({x}^{2}-3)}^{3}2xdx,$ we have $f(x)={x}^{3},g(x)={x}^{2}-3,$ and $g\prime (x)=2x.$ Then,

$$f[g(x)]{g}^{\prime }\text{(}x)={({x}^{2}-3)}^{3}(2x),$$

and we see that our integrand is in the correct form.

The method is called *substitution* because we substitute part of the integrand with the variable *u* and part of the integrand with *du*. It is also referred to as *change of variables* because we are changing variables to obtain an expression that is easier to work with for applying the integration rules.

> **Substitution with Indefinite Integrals.** Let $u=g(x),$ where ${g}^{\prime }\text{(}x)$ is continuous over an interval, let $f(x)$ be continuous over the corresponding range of *g*, and let $F(x)$ be an antiderivative of $f(x).$ Then,
> $$\begin{matrix}\int f[g(x)]{g}^{\prime }\text{(}x)dx & =\int f(u)du\\ & =F(u)+C\\ & =F(g(x))+C.\end{matrix}$$

### Proof

Let *f*, *g*, *u*, and *F* be as specified in the theorem. Then

$$\begin{matrix}\frac{d}{dx}F(g(x)) & ={F}^{\prime }\text{(}g(x)){g}^{\prime }\text{(}x)\\ & =f[g(x)]{g}^{\prime }\text{(}x).\end{matrix}$$

Integrating both sides with respect to *x*, we see that

$$\int f[g(x)]{g}^{\prime }\text{(}x)dx=F(g(x))+C.$$

If we now substitute $u=g(x),$ and $du=g'(x)dx,$ we get

$$\begin{matrix}\int f[g(x)]{g}^{\prime }\text{(}x)dx & =\int f(u)du\\ & =F(u)+C\\ & =F(g(x))+C.\end{matrix}$$

□

Returning to the problem we looked at originally, we let $u={x}^{2}-3$ and then $du=2xdx.$ Rewrite the integral in terms of *u*:

$$\int {\underset{u}{\underbrace{({x}^{2}-3)}}}^{3}\underset{du}{\underbrace{(2xdx)}}=\int {u}^{3}du.$$

Using the power rule for integrals, we have

$$\int {u}^{3}du=\frac{{u}^{4}}{4}+C.$$

Substitute the original expression for *x* back into the solution:

$$\frac{{u}^{4}}{4}+C=\frac{{({x}^{2}-3)}^{4}}{4}+C.$$

We can generalize the procedure in the following Problem-Solving Strategy.

> **Integration by Substitution.**
> 1. Look carefully at the integrand and select an expression $g(x)$ within the integrand to set equal to *u*. Let’s select $g(x)$ such that ${g}^{\prime }\text{(}x)$ is also part of the integrand.
> 2. Substitute $u=g(x)$ and $du={g}^{\prime }\text{(}x)dx$ into the integral.
> 3. We should now be able to evaluate the integral with respect to *u*. If the integral can’t be evaluated we need to go back and select a different expression to use as *u*.
> 4. Evaluate the integral in terms of *u*.
> 5. Write the result in terms of *x* and the expression $g(x).$

**Example 1.30.** *Using Substitution to Find an Antiderivative.* Use substitution to find the antiderivative  $\int 6x{(3{x}^{2}+4)}^{4}dx.$

**Solution.** The first step is to choose an expression for *u*. We choose $u=3{x}^{2}+4$ because then $du=6xdx,$ and we already have *du* in the integrand. Write the integral in terms of *u*:

$$\int 6x{(3{x}^{2}+4)}^{4}dx=\int {u}^{4}du.$$

Remember that *du* is the derivative of the expression chosen for *u*, regardless of what is inside the integrand. Now we can evaluate the integral with respect to *u*:

$$\begin{matrix}\int {u}^{4}du & =\frac{{u}^{5}}{5}+C\\\\\\ & =\frac{{(3{x}^{2}+4)}^{5}}{5}+C.\end{matrix}$$

**Analysis.** We can check our answer by taking the derivative of the result of integration. We should obtain the integrand. Picking a value for *C* of 1, we let $y=\frac{1}{5}{(3{x}^{2}+4)}^{5}+1.$ We have

$$y=\frac{1}{5}{(3{x}^{2}+4)}^{5}+1,$$

so

$$\begin{matrix}\\{y}^{\prime } & =(\frac{1}{5})5{(3{x}^{2}+4)}^{4}6x\\ & =6x{(3{x}^{2}+4)}^{4}.\end{matrix}$$

This is exactly the expression we started with inside the integrand.

**Checkpoint 1.25.** Use substitution to find the antiderivative  $\int 3{x}^{2}{({x}^{3}-3)}^{2}dx.$

**Solution.** $\int 3{x}^{2}{({x}^{3}-3)}^{2}dx=\frac{1}{3}{({x}^{3}-3)}^{3}+C$

**Hint.** Let $u={x}^{3}-3.$

Sometimes we need to adjust the constants in our integral if they don’t match up exactly with the expressions we are substituting.

**Example 1.31.** *Using Substitution with Alteration.* Use substitution to find  $\int z\sqrt{{z}^{2}-5}dz.$

**Solution.** Rewrite the integral as $\int z{({z}^{2}-5)}^{1\text{/}2}dz.$ Let $u={z}^{2}-5$ and $du=2z\;dz.$ Now we have a problem because $du=2z\;dz$ and the original expression has only $z\;dz.$ We have to alter our expression for *du* or the integral in *u* will be twice as large as it should be. If we multiply both sides of the *du* equation by $\frac{1}{2}.$ we can solve this problem. Thus,

$$\begin{matrix}\\u & ={z}^{2}-5\\du & =2z\;dz\\\frac{1}{2}du & =\frac{1}{2}(2z)dz=z\;dz.\end{matrix}$$

Write the integral in terms of *u*, but pull the $\frac{1}{2}$ outside the integration symbol:

$$\int z{({z}^{2}-5)}^{1\text{/}2}dz=\frac{1}{2}\int {u}^{1\text{/}2}du.$$

Integrate the expression in *u*:

$$\begin{matrix}\\\frac{1}{2}\int {u}^{1\text{/}2}du & =(\frac{1}{2})\frac{{u}^{3\text{/}2}}{\frac{3}{2}}+C\\\\ & =(\frac{1}{2})(\frac{2}{3}){u}^{3\text{/}2}+C\\ & =\frac{1}{3}{u}^{3\text{/}2}+C\\ & =\frac{1}{3}{({z}^{2}-5)}^{3\text{/}2}+C.\end{matrix}$$

**Checkpoint 1.26.** Use substitution to find  $\int {x}^{2}{({x}^{3}+5)}^{9}dx.$

**Solution.** $\frac{{({x}^{3}+5)}^{10}}{30}+C$

**Hint.** Multiply the *du* equation by $\frac{1}{3}.$

**Example 1.32.** *Using Substitution with Integrals of Trigonometric Functions.* Use substitution to evaluate the integral $\int \frac{\sin  \;t}{{\cos  }^{3}t}dt.$

**Solution.** We know the derivative of $\cos  \;t$ is $-\sin  \;t,$ so we set $u=\cos  \;t.$ Then $du=-\sin  \;tdt.$ Substituting into the integral, we have

$$\int \frac{\sin  \;t}{{\cos  }^{3}t}dt=-\int \frac{du}{{u}^{3}}.$$

Evaluating the integral, we get

$$\begin{matrix}\\\\-\int \frac{du}{{u}^{3}} & =-\int {u}^{-3}du\\ & =-(-\frac{1}{2}){u}^{-2}+C.\end{matrix}$$

Putting the answer back in terms of *t*, we get

$$\begin{matrix}\int \frac{\sin  \;t}{{\cos  }^{3}t}dt & =\frac{1}{2{u}^{2}}+C\\\\ & =\frac{1}{2{\cos  }^{2}t}+C.\end{matrix}$$

**Checkpoint 1.27.** Use substitution to evaluate the integral $\int \frac{\cos  \;t}{{\sin  }^{2}t}dt.$

**Solution.** $-\frac{1}{\sin  \;t}+C$

**Hint.** Use the process from Example 1.32 to solve the problem.

Sometimes we need to manipulate an integral in ways that are more complicated than just multiplying or dividing by a constant. We need to eliminate all the expressions within the integrand that are in terms of the original variable. When we are done, *u* should be the only variable in the integrand. In some cases, this means solving for the original variable in terms of *u*. This technique should become clear in the next example.

**Example 1.33.** *Finding an Antiderivative Using *u*-Substitution.* Use substitution to find the antiderivative  $\int \frac{x}{\sqrt{x-1}}dx.$

**Solution.** If we let $u=x-1,$ then $du=dx.$ But this does not account for the *x* in the numerator of the integrand. We need to express *x* in terms of *u*. If $u=x-1,$ then $x=u+1.$ Now we can rewrite the integral in terms of *u*:

$$\begin{matrix}\int \frac{x}{\sqrt{x-1}}dx & =\int \frac{u+1}{\sqrt{u}}du\\\\ & =\int \sqrt{u}+\frac{1}{\sqrt{u}}du\\ & =\int ({u}^{1\text{/}2}+{u}^{-1\text{/}2})du.\end{matrix}$$

Then we integrate in the usual way, replace *u* with the original expression, and factor and simplify the result. Thus,

$$\begin{matrix}\int ({u}^{1\text{/}2}+{u}^{-1\text{/}2})du & =\frac{2}{3}{u}^{3\text{/}2}+2{u}^{1\text{/}2}+C\\\\ & =\frac{2}{3}{(x-1)}^{3\text{/}2}+2{(x-1)}^{1\text{/}2}+C\\ & ={(x-1)}^{1\text{/}2}[\frac{2}{3}(x-1)+2]+C\\ & ={(x-1)}^{1\text{/}2}(\frac{2}{3}x-\frac{2}{3}+\frac{6}{3})+C\\ & ={(x-1)}^{1\text{/}2}(\frac{2}{3}x+\frac{4}{3})+C\\ & =\frac{2}{3}{(x-1)}^{1\text{/}2}(x+2)+C.\end{matrix}$$

**Checkpoint 1.28.** Use substitution to evaluate the indefinite integral $\int {\cos  }^{3}t\;\sin  \;t\;dt.$

**Solution.** $-\frac{{\cos  }^{4}t}{4}+C$

**Hint.** Use the process from Example 1.33 to solve the problem.

### Substitution for Definite Integrals

Substitution can be used with definite integrals, too. However, using substitution to evaluate a definite integral requires a change to the limits of integration. If we change variables in the integrand, the limits of integration change as well.

> **Substitution with Definite Integrals.** Let $u=g(x)$ and let ${g}^{\prime }$ be continuous over an interval $[a,b],$ and let *f* be continuous over the range of $u=g(x).$ Then,
> $${\int }_{a}^{b}f(g(x)){g}^{\prime }\text{(}x)dx={\int }_{g(a)}^{g(b)}f(u)du.$$

Although we will not formally prove this theorem, we justify it with some calculations here. From the substitution rule for indefinite integrals, if $F(x)$ is an antiderivative of $f(x),$ we have

$$\int f(g(x)){g}^{\prime }\text{(}x)dx=F(g(x))+C.$$

Then

$$\begin{matrix}{\int }_{a}^{b}f[g(x)]{g}^{\prime }\text{(}x)dx & ={F(g(x))|}_{x=a}^{x=b}\\ & =F(g(b))-F(g(a))\\ & ={F(u)|}_{u=g(a)}^{u=g(b)}\\\\\\ & ={\int }_{g(a)}^{g(b)}f(u)du,\end{matrix}$$

and we have the desired result.

**Example 1.34.** *Using Substitution to Evaluate a Definite Integral.* Use substitution to evaluate ${\int }_{0}^{1}{x}^{2}{(1+2{x}^{3})}^{5}dx.$

**Solution.** Let $u=1+2{x}^{3},$ so $du=6{x}^{2}dx.$ Since the original function includes one factor of *x*² and $du=6{x}^{2}dx,$ multiply both sides of the *du* equation by $1\text{/}6.$ Then,

$$\begin{matrix}du & = & 6{x}^{2}dx\\\frac{1}{6}du & = & {x}^{2}dx.\end{matrix}$$

To adjust the limits of integration, note that when $x=0,u=1+2(0)=1,$ and when $x=1,u=1+2(1)=3.$ Then

$${\int }_{0}^{1}{x}^{2}{(1+2{x}^{3})}^{5}dx=\frac{1}{6}{\int }_{1}^{3}{u}^{5}du.$$

Evaluating this expression, we get

$$\begin{matrix}\\\\\frac{1}{6}{\int }_{1}^{3}{u}^{5}du & =(\frac{1}{6})(\frac{{u}^{6}}{6}){|}_{1}^{3}\\ & =\frac{1}{36}[{(3)}^{6}-{(1)}^{6}]\\ & =\frac{182}{9}.\end{matrix}$$

**Checkpoint 1.29.** Use substitution to evaluate the definite integral ${\int }_{-1}^{0}y{(2{y}^{2}-3)}^{5}dy.$

**Solution.** $\frac{91}{3}$

**Hint.** Use the steps from Example 1.34 to solve the problem.

**Example 1.35.** *Using Substitution with an Exponential Function.* Use substitution to evaluate ${\int }_{0}^{1}x{e}^{4{x}^{2}+3}dx.$

**Solution.** Let $u=4{x}^{2}+3.$ Then, $du=8xdx.$ To adjust the limits of integration, we note that when $x=0,u=3,$ and when $x=1,u=7.$ So our substitution gives

$$\begin{matrix}{\int }_{0}^{1}x{e}^{4{x}^{2}+3}dx & =\frac{1}{8}{\int }_{3}^{7}{e}^{u}du\\\\ & =\frac{1}{8}{e}^{u}{|}_{3}^{7}\\ & =\frac{{e}^{7}-{e}^{3}}{8}\\ & \approx 134.568.\end{matrix}$$

**Checkpoint 1.30.** Use substitution to evaluate ${\int }_{0}^{1}{x}^{2}\cos  (\frac{pi}{2}{x}^{3})dx.$

**Solution.** $\frac{2}{3pi}\approx 0.2122$

**Hint.** Use the process from Example 1.35 to solve the problem.

Substitution may be only one of the techniques needed to evaluate a definite integral. All of the properties and rules of integration apply independently, and trigonometric functions may need to be rewritten using a trigonometric identity before we can apply substitution. Also, we have the option of replacing the original expression for *u* after we find the antiderivative, which means that we do not have to change the limits of integration. These two approaches are shown in Example 1.36.

**Example 1.36.** *Using Substitution to Evaluate a Trigonometric Integral.* Use substitution to evaluate ${\int }_{0}^{pi\text{/}2}{\cos  }^{2}theta\;dtheta.$

**Solution.** Let us first use a trigonometric identity to rewrite the integral. The trig identity ${\cos  }^{2}theta=\frac{1+\cos  \;2theta}{2}$ allows us to rewrite the integral as

$${\int }_{0}^{pi\text{/}2}{\cos  }^{2}thetadtheta={\int }_{0}^{pi\text{/}2}\frac{1+\cos  \;2theta}{2}dtheta.$$

Then,

$$\begin{matrix}{\int }_{0}^{pi\text{/}2}(\frac{1+\cos  \;2theta}{2})dtheta & ={\int }_{0}^{pi\text{/}2}(\frac{1}{2}+\frac{1}{2}\cos  \;2theta)dtheta\\\\\\ & =\frac{1}{2}{\int }_{0}^{pi\text{/}2}dtheta+\frac{1}{2}{\int }_{0}^{pi\text{/}2}\cos  \;2thetadtheta.\end{matrix}$$

We can evaluate the first integral as it is, but we need to make a substitution to evaluate the second integral. Let $u=2theta.$ Then, $du=2dtheta,$ or $\frac{1}{2}du=dtheta.$ Also, when $theta=0,u=0,$ and when $theta=pi\text{/}2,u=pi.$ Expressing the second integral in terms of *u*, we have

$$\begin{matrix}\\\\\frac{1}{2}{\int }_{0}^{pi\text{/}2}dtheta+\frac{1}{2}{\int }_{0}^{pi\text{/}2}\cos  \;2thetadtheta & =\frac{1}{2}{\int }_{0}^{pi\text{/}2}dtheta+\frac{1}{2}(\frac{1}{2}){\int }_{0}^{pi}\cos  \;udu\\ & =\frac{theta}{2}{|}_{theta=0}^{theta=pi\text{/}2}+\frac{1}{4}\sin  \;u{|}_{u=0}^{u=pi}\\ & =(\frac{pi}{4}-0)+(0-0)=\frac{pi}{4}.\end{matrix}$$

### Key Concepts

- Substitution is a technique that simplifies the integration of functions that are the result of a chain-rule derivative. The term ‘substitution’ refers to changing variables or substituting the variable *u* and *du* for appropriate expressions in the integrand.
- When using substitution for a definite integral, we also have to change the limits of integration.

### Key Equations

|  |  |
|---|---|
| **Substitution with Indefinite Integrals** | $\int f[g(x)]{g}^{\prime }\text{(}x)dx=\int f(u)du=F(u)+C=F(g(x))+C$ |
| **Substitution with Definite Integrals** | ${\int }_{a}^{b}f(g(x))g'(x)dx={\int }_{g(a)}^{g(b)}f(u)du$ |

### Exercises

**1.** Why is *u*-substitution referred to as *change of variable*?

**2.** 2. If $f=g\circ h,$ when reversing the chain rule, $\frac{d}{dx}(g\circ h)(x)={g}^{\prime }\text{(}h(x)){h}^{\prime }\text{(}x),$ should you take $u=g(x)$ or $u=h(x)?$

**Solution.** $u=h(x)$

In the following exercises, verify each identity using differentiation. Then, using the indicated *u*-substitution, identify *f* such that the integral takes the form $\int f(u)du.$

**3.** $\int x\sqrt{x+1}dx=\frac{2}{15}{(x+1)}^{3\text{/}2}(3x-2)+C;u=x+1$

**4.** For $x>1:\int \frac{{x}^{2}}{\sqrt{x-1}}dx=\frac{2}{15}\sqrt{x-1}(3{x}^{2}+4x+8)+C;u=x-1$

**Solution.** $f(u)=\frac{{(u+1)}^{2}}{\sqrt{u}}$

**5.** $\int x\sqrt{4{x}^{2}+9}dx=\frac{1}{12}{(4{x}^{2}+9)}^{3\text{/}2}+C;u=4{x}^{2}+9$

**6.** $\int \frac{x}{\sqrt{4{x}^{2}+9}}dx=\frac{1}{4}\sqrt{4{x}^{2}+9}+C;u=4{x}^{2}+9$

**Solution.** $du=8xdx;f(u)=\frac{1}{8\sqrt{u}}$

**7.** $\int \frac{x}{{(4{x}^{2}+9)}^{2}}dx=-\frac{1}{8(4{x}^{2}+9)};u=4{x}^{2}+9$

In the following exercises, find the antiderivative using the indicated substitution.

**8.** $\int {(x+1)}^{4}dx;u=x+1$

**Solution.** $\frac{1}{5}{(x+1)}^{5}+C$

**9.** $\int {(x-1)}^{5}dx;u=x-1$

**10.** $\int {(2x-3)}^{-7}dx;u=2x-3$

**Solution.** $-\frac{1}{12{(2x-3)}^{6}}+C$

**11.** $\int {(3x-2)}^{-11}dx;u=3x-2$

**12.** $\int \frac{x}{\sqrt{{x}^{2}+1}}dx;u={x}^{2}+1$

**Solution.** $\sqrt{{x}^{2}+1}+C$

**13.** $\int \frac{x}{\sqrt{1-{x}^{2}}}dx;u=1-{x}^{2}$

**14.** $\int (x-1){({x}^{2}-2x)}^{3}dx;u={x}^{2}-2x$

**Solution.** $\frac{1}{8}{({x}^{2}-2x)}^{4}+C$

**15.** $\int ({x}^{2}-2x){({x}^{3}-3{x}^{2})}^{2}dx;u={x}^{3}-3{x}^{2}$

**16.** $\int {\cos  }^{3}thetadtheta;u=\sin  \;theta$ $\text{(}Hint\text{:}\;{\cos  }^{2}theta=1-{\sin  }^{2}theta\text{)}$

**Solution.** $\sin  \;theta-\frac{{\sin  }^{3}theta}{3}+C$

**17.** $\int {\sin  }^{3}thetadtheta;u=\cos  \;theta$ $\text{(}Hint\text{:}\;{\sin  }^{2}theta=1-{\cos  }^{2}theta\text{)}$

In the following exercises, use a suitable change of variables to determine the indefinite integral.

**18.** $\int x{(1-x)}^{99}dx$

**Solution.** $\frac{{(1-x)}^{101}}{101}-\frac{{(1-x)}^{100}}{100}+C$

**19.** $\int t{(1-{t}^{2})}^{10}dt$

**20.** $\int {(11x-7)}^{-3}dx$

**Solution.** $\int {(11x-7)}^{-3}dx=-\frac{1}{22{(11x-7)}^{2}}+C$

**21.** $\int {(7x-11)}^{4}dx$

**22.** $\int {\cos  }^{3}theta\;\sin  \;thetadtheta$

**Solution.** $-\frac{{\cos  }^{4}theta}{4}+C$

**23.** $\int {\sin  }^{7}theta\;\cos  \;thetadtheta$

**24.** $\int {\cos  }^{2}(pit)\sin  (pit)dt$

**Solution.** $-\frac{{\cos  }^{3}(pit)}{3pi}+C$

**25.** $\int {\sin  }^{2}x{\cos  }^{3}xdx$ $\text{(}Hint\text{:}\;{\sin  }^{2}x+{\cos  }^{2}x=1\text{)}$

**26.** $\int t\;\sin  ({t}^{2})\cos  ({t}^{2})dt$

**Solution.** $-\frac{1}{4}\;{\cos  }^{2}({t}^{2})+C$

**27.** $\int {t}^{2}{\cos  }^{2}({t}^{3})\sin  ({t}^{3})dt$

**28.** $\int \frac{{x}^{2}}{{({x}^{3}-3)}^{2}}dx$

**Solution.** $-\frac{1}{3({x}^{3}-3)}+C$

**29.** $\int \frac{{x}^{3}}{\sqrt{1-{x}^{2}}}dx$

**30.** $\int \frac{{y}^{5}}{{(1-{y}^{3})}^{3\text{/}2}}dy$

**Solution.** $-\frac{2({y}^{3}-2)}{3\sqrt{1-{y}^{3}}}+C$

**31.** ${\int \cos  \;theta(1-\cos  \;theta)}^{99}\sin  \;thetadtheta$

**32.** ${\int (1-{\cos  }^{3}theta)}^{10}{\cos  }^{2}theta\;\sin  \;thetadtheta$

**Solution.** $\frac{1}{33}{(1-{\cos  }^{3}theta)}^{11}+C$

**33.** $\int (\cos  \;theta-1){({\cos  }^{2}theta-2\;\cos  \;theta)}^{3}\sin  \;thetadtheta$

**34.** $\int ({\sin  }^{2}theta-2\;\sin  \;theta){({\sin  }^{3}theta-3{\sin  }^{2}theta)}^{3}\cos  \;thetadtheta$

**Solution.** $\frac{1}{12}{({\sin  }^{3}theta-3{\sin  }^{2}theta)}^{4}+C$

In the following exercises, use a calculator to estimate the area under the curve using left Riemann sums with 50 terms, then use substitution to solve for the exact answer.

**35.** **[T]** $y=3{(1-x)}^{2}$ over $[0,2]$

**36.** **[T]** $y=x{(1-{x}^{2})}^{3}$ over $[-1,2]$

**Solution.** ${L}_{50}=-8.5779.$ The exact area is $\frac{-81}{8}$

**37.** **[T]** $y=\sin  \;x{(1-\cos  \;x)}^{2}$ over $[0,pi]$

**38.** **[T]** $y=\frac{x}{{({x}^{2}+1)}^{2}}$ over $[-1,1]$

**Solution.** ${L}_{50}=-0.006399$ … The exact area is 0.

In the following exercises, use a change of variables to evaluate the definite integral.

**39.** ${\int }_{0}^{1}x\sqrt{1-{x}^{2}}dx$

**40.** ${\int }_{0}^{1}\frac{x}{\sqrt{1+{x}^{2}}}dx$

**Solution.** $u=1+{x}^{2},du=2xdx,\frac{1}{2}{\int }_{1}^{2}{u}^{-1\text{/}2}du=\sqrt{2}-1$

**41.** ${\int }_{0}^{2}\frac{t}{\sqrt{5+{t}^{2}}}dt$

**42.** ${\int }_{0}^{1}\frac{{t}^{2}}{\sqrt{1+{t}^{3}}}dt$

**Solution.** $u=1+{t}^{3},du=3{t}^{2}dt,\frac{1}{3}{\int }_{1}^{2}{u}^{-1\text{/}2}du=\frac{2}{3}(\sqrt{2}-1)$

**43.** ${\int }_{0}^{pi\text{/}4}{\sec  }^{2}theta\;\tan  \;thetadtheta$

**44.** ${\int }_{0}^{pi\text{/}4}\frac{\sin  \;theta}{{\cos  }^{4}theta}dtheta$

**Solution.** $u=\cos  \;theta,du=-\sin  \;thetadtheta,{\int }_{1\text{/}\sqrt{2}}^{1}{u}^{-4}du=\frac{1}{3}(2\sqrt{2}-1)$

In the following exercises, evaluate the indefinite integral $\int f(x)dx$ with constant $C=0$ using *u*-substitution. Then, graph the function and the antiderivative over the indicated interval. If possible, estimate a value of *C* that would need to be added to the antiderivative to make it equal to the definite integral $F(x)={\int }_{a}^{x}f(t)dt,$ with *a* the left endpoint of the given interval.

**45.** **[T]** $\int (2x+1){e}^{{x}^{2}+x-6}dx$ over $[-3,2]$

**46.** **[T]** $\int \frac{\cos  (\ln  (2x))}{x}dx$ on $[0,2]$

**Solution.**

![Two graphs. The first shows the function f(x) = cos(ln(2x)) / x, which increases sharply over the approximate interval (0,.25) and then decreases gradually to the x axis. The second shows the function f(x) = sin(ln(2x)), which decreases sharply on the approximate interval (0, .25) and then increases in a gently curve into the first quadrant.](images/CNX_Calc_Figure_05_05_204.jpg)

The antiderivative is $y=\sin  (\ln  (2x)).$ Since the antiderivative is not continuous at $x=0,$ one cannot find a value of *C* that would make $y=\sin  (\ln  (2x))-C$ work as a definite integral.

**47.** **[T]** $\int \frac{3{x}^{2}+2x+1}{\sqrt{{x}^{3}+{x}^{2}+x+4}}dx$ over $[-1,2]$

**48.** **[T]** $\int \frac{\sin  \;x}{{\cos  }^{3}x}dx$ over $[-\frac{pi}{3},\frac{pi}{3}]$

**Solution.**

![Two graphs. The first is the function f(x) = sin(x) / cos(x)^3 over (-5pi/16, 5pi/16). It is an increasing concave down function for values less than zero and an increasing concave up function for values greater than zero. The second is the fuction f(x) = ½ sec(x)^2 over the same interval. It is a wide, concave up curve which decreases for values less than zero and increases for values greater than zero.](images/CNX_Calc_Figure_05_05_206.jpg)

The antiderivative is $y=\frac{1}{2}\;{\sec  }^{2}x.$ You should take $C=-2$ so that $F(-\frac{pi}{3})=0.$

**49.** **[T]** $\int (x+2){e}^{-{x}^{2}-4x+3}dx$ over $[-5,1]$

**50.** **[T]** $\int 3{x}^{2}\sqrt{2{x}^{3}+1}dx$ over $[0,1]$

**Solution.**

![Two graphs. The first shows the function f(x) = 3x^2 * sqrt(2x^3 + 1). It is an increasing concave up curve starting at the origin. The second shows the function f(x) = 1/3 * (2x^3 + 1)^(1/3). It is an increasing concave up curve starting at about 0.3.](images/CNX_Calc_Figure_05_05_208.jpg)

The antiderivative is $y=\frac{1}{3}{(2{x}^{3}+1)}^{3\text{/}2}.$ One should take $C=-\frac{1}{3}.$

**51.** If $h(a)=h(b)$ in ${\int }_{a}^{b}g\prime (h(x))h\prime (x)dx,$ what can you say about the value of the integral?

**52.** Is the substitution $u=1-{x}^{2}$ in the definite integral ${\int }_{0}^{2}\frac{x}{1-{x}^{2}}dx$ okay? If not, why not?

**Solution.** No, because the integrand is discontinuous at $x=1.$

In the following exercises, use a change of variables to show that each definite integral is equal to zero.

**53.** ${\int }_{0}^{pi}{\cos  }^{2}(2theta)\sin  (2theta)dtheta$

**54.** ${\int }_{0}^{\sqrt{pi}}t\;\cos  ({t}^{2})\sin  ({t}^{2})dt$

**Solution.** $u=\sin  ({t}^{2});$ the integral becomes $\frac{1}{2}{\int }_{0}^{0}udu.$

**55.** ${\int }_{0}^{1}(1-2t)dt$

**56.** ${\int }_{0}^{1}\frac{1-2t}{(1+{(t-\frac{1}{2})}^{2})}dt$

**Solution.** $u=(1+{(t-\frac{1}{2})}^{2});$ the integral becomes $-{\int }_{5\text{/}4}^{5\text{/}4}\frac{1}{u}du.$

**57.** ${\int }_{0}^{pi}\sin  ({(t-\frac{pi}{2})}^{3})\cos  (t-\frac{pi}{2})dt$

**58.** ${\int }_{0}^{2}(1-t)\cos  (pit)dt$

**Solution.** $u=1-t;$ the integral becomes $\begin{matrix}{\int }_{1}^{-1}u\;\cos  (pi(1-u))du\\={\int }_{1}^{-1}u[\cos  \;pi\;\cos  \;piu-\sin  \;pi\;\sin  \;piu]du\\=-{\int }_{1}^{-1}u\;\cos  \;piudu\\={\int }_{-1}^{1}u\;\cos  \;piudu=0\end{matrix}$ since the integrand is odd.

**59.** ${\int }_{pi\text{/}4}^{3pi\text{/}4}{\sin  }^{2}t\;\cos  \;tdt$

**60.** Show that the average value of $f(x)$ over an interval $[a,b]$ is the same as the average value of $f(cx)$ over the interval $[\frac{a}{c},\frac{b}{c}]$ for $c>0.$

**Solution.** Setting $u=cx$ and $du=cdx$ gets you $\frac{1}{\frac{b}{c}-\frac{a}{c}}{\int }_{a\text{/}c}^{b\text{/}c}f(cx)dx=\frac{c}{b-a}\;{\int }_{u=a}^{u=b}f(u)\frac{du}{c}=\frac{1}{b-a}{\int }_{a}^{b}f(u)du.$

**61.** Find the area under the graph of $f(t)=\frac{t}{{(1+{t}^{2})}^{a}}$ between $t=0$ and $t=x$ where $a>0$ and $a\ne 1$ is fixed, and evaluate the limit as $x\to \infty .$

**62.** Find the area under the graph of $g(t)=\frac{t}{{(1-{t}^{2})}^{a}}$ between $t=0$ and $t=x,$ where $0<x<1$ and $a>0$ is fixed. Evaluate the limit as $x\to 1.$

**Solution.** ${\int }_{0}^{x}g(t)dt=\frac{1}{2}{\int }_{u=1-{x}^{2}}^{1}\frac{du}{{u}^{a}}=\frac{1}{2(1-a)}{u}^{1-a}{|}_{u=1-{x}^{2}}^{1}=\frac{1}{2(1-a)}(1-{(1-{x}^{2})}^{1-a}).$ As $x\to 1$ the limit is $\frac{1}{2(1-a)}$ if $a<1,$ and the limit diverges to +∞ if $a\ge 1.$

**63.** The area of a semicircle of radius 1 can be expressed as ${\int }_{-1}^{1}\sqrt{1-{x}^{2}}dx.$ Use the substitution $x=\cos  \;t$ to express the area of a semicircle as the integral of a trigonometric function. You do not need to compute the integral.

**64.** The area of the top half of an ellipse with a major axis that is the *x*-axis from $x=-a$ to $x=a$ and with a minor axis that is the *y*-axis from $y=-b$ to $y=b$ can be written as ${\int }_{-a}^{a}b\sqrt{1-\frac{{x}^{2}}{{a}^{2}}}dx.$ Use the substitution $x=a\;\cos  \;t$ to express this area in terms of an integral of a trigonometric function. You do not need to compute the integral.

**Solution.** ${\int }_{t=pi}^{0}b\sqrt{1-{\cos  }^{2}t}\;\times \;(-a\;\sin  \;t)dt={\int }_{t=0}^{pi}ab{\sin  }^{2}tdt$

**65.** **[T]** The following graph is of a function of the form $f(t)=a\;\sin  (nt)+b\;\sin  (mt).$ Estimate the coefficients *a* and *b*, and the frequency parameters *n* and *m*. Use these estimates to approximate ${\int }_{0}^{pi}f(t)dt.$

![A graph of a function of the given form over (0, 2pi), which has six turning points. They are located at just before pi/4, just after pi/2, between 3pi/4 and pi, between pi and 5pi/4, just before 3pi/2, and just after 7pi/4 at about 3, -2, 1, -1, 2, and -3. It begins at the origin and ends at (2pi, 0). It crosses the x axis between pi/4 and pi/2, just before 3pi/4, pi, just after 5pi/4, and between 3pi/2 and 4pi/4.](images/CNX_Calc_Figure_05_05_201.jpg)

**66.** **[T]** The following graph is of a function of the form $f(x)=a\;\cos  (nt)+b\;\cos  (mt).$ Estimate the coefficients *a* and *b* and the frequency parameters *n* and *m*. Use these estimates to approximate ${\int }_{0}^{\frac{pi}{2}}f(t)dt.$

![The graph of a function of the given form over (0, 2pi). It begins at (0,1) and ends at (2pi, 1). It has five turning points, located just after pi/4, between pi/2 and 3pi/4, pi, between 5pi/4 and 3pi/2, and just before 7pi/4 at about -1.5, 2.5, -3, 2.5, and -1. It crosses the x axis between 0 and pi/4, just before pi/2, just after 3pi/4, just before 5pi/4, just after 3pi/2, and between 7pi/4 and 2pi.](images/CNX_Calc_Figure_05_05_202.jpg)

**Solution.** $f(t)=2\;\cos  (3t)-\cos  (2t);{\int }_{0}^{pi}(2\;\cos  (3t)-\cos  (2t))dt=0$

### Key Terms

- **change of variables** — the substitution of a variable, such as *u*, for an expression in the integrand
- **integration by substitution** — a technique for integration that allows integration of functions that are the result of a chain-rule derivative


## 1.6. Integrals Involving Exponential and Logarithmic Functions


**Learning Objectives.**

- Integrate functions involving exponential functions.
- Integrate functions involving logarithmic functions.

Exponential and logarithmic functions are used to model population growth, cell growth, and financial growth, as well as depreciation, radioactive decay, and resource consumption, to name only a few applications. In this section, we explore integration involving exponential and logarithmic functions.

### Integrals of Exponential Functions

The exponential function is perhaps the most efficient function in terms of the operations of calculus. The exponential function, $y={e}^{x},$ is its own derivative and its own integral.

> **Rule: Integrals of Exponential Functions.** Exponential functions can be integrated using the following formulas.
> $$\begin{matrix}\int {e}^{x}dx & = & {e}^{x}+C\\\int {a}^{x}dx & = & \frac{{a}^{x}}{\ln  \;a}+C\end{matrix}$$

**Example 1.37.** *Finding an Antiderivative of an Exponential Function.* Find the antiderivative of the exponential function *e*−ˣ.

**Solution.** Use substitution, setting $u=-x,$ and then $du=-1dx.$ Multiply the *du* equation by −1, so you now have $-du=dx.$ Then,

$$\begin{matrix}\int {e}^{-x}dx & =-\int {e}^{u}du\\\\ & =-{e}^{u}+C\\ & =-{e}^{-x}+C.\end{matrix}$$

**Checkpoint 1.31.** Find the antiderivative of the function using substitution: ${x}^{2}{e}^{-2{x}^{3}}.$

**Solution.** $\int {x}^{2}{e}^{-2{x}^{3}}dx=-\frac{1}{6}{e}^{-2{x}^{3}}+C$

**Hint.** Let *u* equal the exponent on *e*.

A common mistake when dealing with exponential expressions is treating the exponent on *e* the same way we treat exponents in polynomial expressions. We cannot use the power rule for the exponent on *e*. This can be especially confusing when we have both exponentials and polynomials in the same expression, as in the previous checkpoint. In these cases, we should always double-check to make sure we’re using the right rules for the functions we’re integrating.

**Example 1.38.** *Square Root of an Exponential Function.* Find the antiderivative of the exponential function ${e}^{x}\sqrt{1+{e}^{x}}.$

**Solution.** First rewrite the problem using a rational exponent:

$$\int {e}^{x}\sqrt{1+{e}^{x}}dx=\int {e}^{x}{(1+{e}^{x})}^{1\text{/}2}dx.$$

Using substitution, choose $u=1+{e}^{x}.$ Then, $du={e}^{x}dx.$ We have (Figure 1.36)

$$\int {e}^{x}{(1+{e}^{x})}^{1\text{/}2}dx=\int {u}^{1\text{/}2}du.$$

Then

$$\int {u}^{1\text{/}2}du=\frac{{u}^{3\text{/}2}}{3\text{/}2}+C=\frac{2}{3}{u}^{3\text{/}2}+C=\frac{2}{3}{(1+{e}^{x})}^{3\text{/}2}+C.$$

![The graph shows an exponential function times the square root of an exponential function.](images/CNX_Calc_Figure_05_06_001.jpg)

**Checkpoint 1.32.** Find the antiderivative of ${e}^{x}{(3{e}^{x}-2)}^{2}.$

**Solution.** $\int {e}^{x}{(3{e}^{x}-2)}^{2}dx=\frac{1}{9}{(3{e}^{x}-2)}^{3}$

**Hint.** Let $u=3{e}^{x}-2\;u=3{e}^{x}-2.$

**Example 1.39.** *Using Substitution with an Exponential Function.* Use substitution to evaluate the indefinite integral $\int 3{x}^{2}{e}^{2{x}^{3}}dx.$

**Solution.** Here we choose to let *u* equal the expression in the exponent on *e*. Let $u=2{x}^{3}$ and $du=6{x}^{2}dx..$ Again, *du* is off by a constant multiplier; the original function contains a factor of 3*x*², not 6*x*². Multiply both sides of the equation by $\frac{1}{2}$ so that the integrand in *u* equals the integrand in *x*. Thus,

$$\int 3{x}^{2}{e}^{2{x}^{3}}dx=\frac{1}{2}\int {e}^{u}du.$$

Integrate the expression in *u* and then substitute the original expression in *x* back into the *u* integral:

$$\frac{1}{2}\int {e}^{u}du=\frac{1}{2}{e}^{u}+C=\frac{1}{2}{e}^{2{x}^{3}}+C.$$

**Checkpoint 1.33.** Evaluate the indefinite integral $\int 2{x}^{3}{e}^{{x}^{4}}dx.$

**Solution.** $\int 2{x}^{3}{e}^{{x}^{4}}dx=\frac{1}{2}{e}^{{x}^{4}}$

**Hint.** Let $u={x}^{4}.$

As mentioned at the beginning of this section, exponential functions are used in many real-life applications. The number *e* is often associated with compounded or accelerating growth, as we have seen in earlier sections about the derivative. Although the derivative represents a rate of change or a growth rate, the integral represents the total change or the total growth. Let’s look at an example in which integration of an exponential function solves a common business application.

A price–demand function tells us the relationship between the quantity of a product demanded and the price of the product. In general, price decreases as quantity demanded increases. The marginal price–demand function is the derivative of the price–demand function and it tells us how fast the price changes at a given level of production. These functions are used in business to determine the price–elasticity of demand, and to help companies determine whether changing production levels would be profitable.

**Example 1.40.** *Finding a Price–Demand Equation.* Find the price–demand equation for a particular brand of toothpaste at a supermarket chain when the demand is 50 tubes per week at `$`2.35 per tube, given that the marginal price—demand function, ${p}^{\prime }\text{(}x),$ for *x* number of tubes per week, is given as

$$p'(x)=-0.015{e}^{-0.01x}.$$

If the supermarket chain sells 100 tubes per week, what price should it set?

**Solution.** To find the price–demand equation, integrate the marginal price–demand function. First find the antiderivative, then look at the particulars. Thus,

$$\begin{matrix}\\\\p(x) & =\int -0.015{e}^{-0.01x}dx\\ & =-0.015\int {e}^{-0.01x}dx.\end{matrix}$$

Using substitution, let $u=-0.01x$ and $du=-0.01dx.$ Then, divide both sides of the *du* equation by −0.01. This gives

$$\begin{matrix}\frac{-0.015}{-0.01}\int {e}^{u}du & =1.5\int {e}^{u}du\\\\ & =1.5{e}^{u}+C\\ & =1.5{e}^{-0.01x}+C.\end{matrix}$$

The next step is to solve for *C*. We know that when the price is `$`2.35 per tube, the demand is 50 tubes per week. This means

$$\begin{matrix}\\\\p(50) & =1.5{e}^{-0.01(50)}+C\\ & =2.35.\end{matrix}$$

Now, just solve for *C*:

$$\begin{matrix}\\C & =2.35-1.5{e}^{-0.5}\\ & =2.35-0.91\\ & =1.44.\end{matrix}$$

Thus,

$$p(x)=1.5{e}^{-0.01x}+1.44.$$

If the supermarket sells 100 tubes of toothpaste per week, the price would be

$$p(100)=1.5{e}^{-0.01(100)}+1.44=1.5{e}^{-1}+1.44\approx 1.99.$$

The supermarket should charge `$`1.99 per tube if it is selling 100 tubes per week.

**Example 1.41.** *Evaluating a Definite Integral Involving an Exponential Function.* Evaluate the definite integral ${\int }_{1}^{2}{e}^{1-x}dx.$

**Solution.** Again, substitution is the method to use. Let $u=1-x,$ so $du=-1dx$ or $-du=dx.$ Then $\int {e}^{1-x}dx=-\int {e}^{u}du.$ Next, change the limits of integration. Using the equation $u=1-x,$ we have

$$\begin{matrix}u=1-(1)=0\\u=1-(2)=-1.\end{matrix}$$

The integral then becomes

$$\begin{matrix}{\int }_{1}^{2}{e}^{1-x}dx & =-{\int }_{0}^{-1}{e}^{u}du\\\\\\ & ={\int }_{-1}^{0}{e}^{u}du\\ & ={{e}^{u}|}_{-1}^{0}\\ & ={e}^{0}-({e}^{-1})\\ & =-{e}^{-1}+1.\end{matrix}$$

See Figure 1.37.

![The indicated area can be calculated by evaluating a definite integral using substitution.](images/CNX_Calc_Figure_05_06_002.jpg)

**Checkpoint 1.34.** Evaluate ${\int }_{0}^{2}{e}^{2x}dx.$

**Solution.** $\frac{1}{2}{\int }_{0}^{4}{e}^{u}du=\frac{1}{2}({e}^{4}-1)$

**Hint.** Let $u=2x.$

**Example 1.42.** *Growth of Bacteria in a Culture.* Suppose the rate of growth of bacteria in a Petri dish is given by $q(t)={3}^{t},$ where *t* is given in hours and $q(t)$ is given in thousands of bacteria per hour. If a culture starts with 10,000 bacteria, find a function $Q(t)$ that gives the number of bacteria in the Petri dish at any time *t*. How many bacteria are in the dish after 2 hours?

**Solution.** We have

$$Q(t)=\int {3}^{t}dt=\frac{{3}^{t}}{\ln  \;3}+C.$$

Then, at $t=0$ we have $Q(0)=10=\frac{1}{\ln  \;3}+C,$ so $C\approx 9.090$ and we get

$$Q(t)=\frac{{3}^{t}}{\ln  \;3}+9.090.$$

At time $t=2,$ we have

$$Q(2)=\frac{{3}^{2}}{\ln  \;3}+9.090$$

$$=17.282.$$

After 2 hours, there are 17,282 bacteria in the dish.

**Checkpoint 1.35.** From Example 1.42, suppose the bacteria grow at a rate of $q(t)={2}^{t}.$ Assume the culture still starts with 10,000 bacteria. Find $Q(t).$ How many bacteria are in the dish after 3 hours?

**Solution.** $Q(t)=\frac{{2}^{t}}{\ln  \;2}+8.557.$ There are 20,099 bacteria in the dish after 3 hours.

**Hint.** Use the procedure from Example 1.42 to solve the problem.

**Example 1.43.** *Fruit Fly Population Growth.* Suppose a population of fruit flies increases at a rate of $g(t)=2{e}^{0.02t},$ in flies per day. If the initial population of fruit flies is 100 flies, how many flies are in the population after 10 days?

**Solution.** Let $G(t)$ represent the number of flies in the population at time *t*. Applying the net change theorem, we have

$$\begin{matrix}\\\\G(10) & =G(0)+{\int }_{0}^{10}2{e}^{0.02t}dt\\ & =100+{[\frac{2}{0.02}{e}^{0.02t}]|}_{0}^{10}\\ & =100+{[100{e}^{0.02t}]|}_{0}^{10}\\ & =100+100{e}^{0.2}-100\\ & \approx 122.\end{matrix}$$

There are 122 flies in the population after 10 days.

**Checkpoint 1.36.** Suppose the rate of growth of the fly population is given by $g(t)={e}^{0.01t},$ and the initial fly population is 100 flies. How many flies are in the population after 15 days?

**Solution.** There are 116 flies.

**Hint.** Use the process from Example 1.43 to solve the problem.

**Example 1.44.** *Evaluating a Definite Integral Using Substitution.* Evaluate the definite integral using substitution: ${\int }_{1}^{2}\frac{{e}^{1\text{/}x}}{{x}^{2}}dx.$

**Solution.** This problem requires some rewriting to simplify applying the properties. First, rewrite the exponent on *e* as a power of *x*, then bring the *x*² in the denominator up to the numerator using a negative exponent. We have

$${\int }_{1}^{2}\frac{{e}^{1\text{/}x}}{{x}^{2}}dx={\int }_{1}^{2}{e}^{{x}^{-1}}{x}^{-2}dx.$$

Let $u={x}^{-1},$ the exponent on *e*. Then

$$\begin{matrix}du & =-{x}^{-2}dx\\-du & ={x}^{-2}dx.\end{matrix}$$

Bringing the negative sign outside the integral sign, the problem now reads

$$-\int {e}^{u}du.$$

Next, change the limits of integration:

$$\begin{matrix}\\\\u={(1)}^{-1}=1\\u={(2)}^{-1}=\frac{1}{2}.\end{matrix}$$

Notice that now the limits begin with the larger number, meaning we must multiply by −1 and interchange the limits. Thus,

$$\begin{matrix}\\\\\\-{\int }_{1}^{1\text{/}2}{e}^{u}du & ={\int }_{1\text{/}2}^{1}{e}^{u}du\\ & ={e}^{u}{|}_{1\text{/}2}^{1}\\ & =e-{e}^{1\text{/}2}\\ & =e-\sqrt{e}.\end{matrix}$$

**Checkpoint 1.37.** Evaluate the definite integral using substitution: ${\int }_{1}^{2}\frac{1}{{x}^{3}}{e}^{4{x}^{-2}}dx.$

**Solution.** ${\int }_{1}^{2}\frac{1}{{x}^{3}}{e}^{4{x}^{-2}}dx=\frac{1}{8}[{e}^{4}-e]$

**Hint.** Let $u=4{x}^{-2}.$

### Integrals Involving Logarithmic Functions

Integrating functions of the form $f(x)={x}^{-1}$ result in the absolute value of the natural log function, as shown in the following rule. Integral formulas for other logarithmic functions, such as $f(x)=\ln  \;x$ and $f(x)={\log  }_{a}x,$ are also included in the rule.

> **Rule: Integration Formulas Involving Logarithmic Functions.** The following formulas can be used to evaluate integrals involving logarithmic functions.
> $$\begin{matrix}\int {x}^{-1}dx & = & \ln  |x|+C\\\int \ln  \;x\;dx & = & x\;\ln  \;x-x+C=x(\ln  \;x-1)+C\\\int {\log  }_{a}x\;dx & = & \frac{x}{\ln  \;a}(\ln  \;x-1)+C\end{matrix}$$

**Example 1.45.** *Finding an Antiderivative Involving $\ln  \;x$.* Find the antiderivative of the function $\frac{3}{x-10}.$

**Solution.** First factor the 3 outside the integral symbol. Then use the *u*−¹ rule. Thus,

$$\begin{matrix}\int \frac{3}{x-10}dx & =3\int \frac{1}{x-10}dx\\\\\\ & =3\int \frac{du}{u}\\ & =3\;\ln  |u|+C\\ & =3\;\ln  |x-10|+C,x\ne 10.\end{matrix}$$

See Figure 1.38.

![The domain of this function is $x\ne 10.$](images/CNX_Calc_Figure_05_06_003.jpg)

**Checkpoint 1.38.** Find the antiderivative of $\frac{1}{x+2}.$

**Solution.** $\ln  |x+2|+C$

**Hint.** Follow the pattern from Example 1.45 to solve the problem.

**Example 1.46.** *Finding an Antiderivative of a Rational Function.* Find the antiderivative of $\frac{2{x}^{3}+3x}{{x}^{4}+3{x}^{2}}.$

**Solution.** This can be rewritten as $\int (2{x}^{3}+3x){({x}^{4}+3{x}^{2})}^{-1}dx.$ Use substitution. Let $u={x}^{4}+3{x}^{2},$ then $du=4{x}^{3}+6x.$ Alter *du* by factoring out the 2. Thus,

$$\begin{matrix}\\du & = & (4{x}^{3}+6x)dx\\ & = & 2(2{x}^{3}+3x)dx\\\frac{1}{2}\;du & = & (2{x}^{3}+3x)dx.\end{matrix}$$

Rewrite the integrand in *u*:

$$\int (2{x}^{3}+3x){({x}^{4}+3{x}^{2})}^{-1}dx=\frac{1}{2}\int {u}^{-1}du.$$

Then we have

$$\begin{matrix}\frac{1}{2}\int {u}^{-1}du & =\frac{1}{2}\ln  |u|+C\\\\ & =\frac{1}{2}\ln  |{x}^{4}+3{x}^{2}|+C.\end{matrix}$$

**Example 1.47.** *Finding an Antiderivative of a Logarithmic Function.* Find the antiderivative of the log function ${\log  }_{2}x.$

**Solution.** Follow the format in the formula listed in the rule on integration formulas involving logarithmic functions. Based on this format, we have

$$\int {\log  }_{2}xdx=\frac{x}{\ln  \;2}(\ln  \;x-1)+C.$$

**Checkpoint 1.39.** Find the antiderivative of ${\log  }_{3}x.$

**Solution.** $\frac{x}{\ln  \;3}(\ln  \;x-1)+C$

**Hint.** Follow Example 1.47 and refer to the rule on integration formulas involving logarithmic functions.

Example 1.48 is a definite integral of a trigonometric function. With trigonometric functions, we often have to apply a trigonometric property or an identity before we can move forward. Finding the right form of the integrand is usually the key to a smooth integration.

**Example 1.48.** *Evaluating a Definite Integral.* Find the definite integral of ${\int }_{0}^{pi\text{/}2}\frac{\sin  \;x}{1+\cos  \;x}dx.$

**Solution.** We need substitution to evaluate this problem. Let $u=1+\cos  \;x,,$ so $du=-\sin  \;x\;dx.$ Rewrite the integral in terms of *u*, changing the limits of integration as well. Thus,

$$\begin{matrix}u=1+\cos  (0)=2\\u=1+\cos  (\frac{pi}{2})=1.\end{matrix}$$

Then

$$\begin{matrix}{\int }_{0}^{pi\text{/}2}\frac{\sin  \;x}{1+\cos  \;x} & =-{\int }_{2}^{1}{u}^{-1}du\\\\\\ & ={\int }_{1}^{2}{u}^{-1}du\\ & ={\ln  |u||}_{1}^{2}\\ & =[\ln  \;2-\ln  \;1]\\ & =\ln  \;2.\end{matrix}$$

### Key Concepts

- Exponential and logarithmic functions arise in many real-world applications, especially those involving growth and decay.
- Substitution is often used to evaluate integrals involving exponential functions or logarithms.

### Key Equations

|  |  |
|---|---|
| **Integrals of Exponential Functions** | $\int {e}^{x}dx={e}^{x}+C$ $\int {a}^{x}dx=\frac{{a}^{x}}{\ln  \;a}+C$ |
| **Integration Formulas Involving Logarithmic Functions** | $\int {x}^{-1}dx=\ln  \|x\|+C$ $\int \ln  \;x\;dx=x\;\ln  \;x-x+C=x(\ln  \;x-1)+C$ $\int {\log  }_{a}\;x\;dx=\frac{x}{\ln  \;a}(\ln  \;x-1)+C$ |

### Exercises

In the following exercises, compute each indefinite integral.

**1.** $\int {e}^{2x}dx$

**2.** $\int {e}^{-3x}dx$

**Solution.** $\frac{-1}{3}{e}^{-3x}+C$

**3.** $\int {2}^{x}dx$

**4.** $\int {3}^{-x}dx$

**Solution.** $-\frac{{3}^{-x}}{\ln  \;3}+C$

**5.** $\int \frac{1}{2x}dx$

**6.** $\int \frac{2}{x}dx$

**Solution.** $2\ln \left| x \right|+C\text{or}\ln \left( {x}^{2} \right)\text{+C}$

**7.** $\int \frac{1}{{x}^{2}}dx$

**8.** $\int \frac{1}{\sqrt{x}}dx$

**Solution.** $2\sqrt{x}+C$

In the following exercises, find each indefinite integral by using appropriate substitutions.

**9.** $\int \frac{\ln  \;x}{x}dx$

**10.** $\int \frac{dx}{x{(\ln  \;x)}^{2}}$

**Solution.** $-\frac{1}{\ln  \;x}+C$

**11.** $\int \frac{dx}{x\;\ln  \;x}\;(x>1)$

**12.** $\int \frac{dx}{x\;\ln  \;x\;\ln  (\ln  \;x)}$

**Solution.** $\ln  (\ln  (\ln  \;x))+C$

**13.** $\int \tan  \;theta\;dtheta$

**14.** $\int \frac{\cos  \;x-x\;\sin  \;x}{x\;\cos  \;x}dx$

**Solution.** $\ln  (x\;\cos  \;x)+C$

**15.** $\int \frac{\ln  (\sin  \;x)}{\tan  \;x}dx$

**16.** $\int \ln  (\cos  \;x)\tan  \;xdx$

**Solution.** $-\frac{1}{2}{(\ln  (\cos  (x)))}^{2}+C$

**17.** $\int x{e}^{-{x}^{2}}dx$

**18.** $\int {x}^{2}{e}^{-{x}^{3}}dx$

**Solution.** $\frac{-{e}^{-{x}^{3}}}{3}+C$

**19.** $\int {e}^{\sin  \;x}\cos  \;xdx$

**20.** $\int {e}^{\tan  \;x}{\sec  }^{2}xdx$

**Solution.** ${e}^{\tan  \;x}+C$

**21.** $\int {e}^{\ln  \;x}\frac{dx}{x}$

**22.** $\int \frac{{e}^{\ln  (1-t)}}{1-t}dt$

**Solution.** $t+C$

In the following exercises, verify by differentiation that $\int \ln  \;x\;dx=x(\ln  \;x-1)+C,$ then use appropriate changes of variables to compute the integral.

**23.** $\int x \ln  \;xdx$ $\text{(}Hint\text{:}\;\int x \ln  \;xdx=\frac{1}{2}\int x \ln  ({x}^{2})dx)$

**24.** $\int {x}^{2}\text{ln(}{x}^{2})\;dx$

**Solution.** $\frac{2}{9}{x}^{3}(\ln  ({x}^{3})-1)+C$

**25.** $\int \frac{\ln  \;x}{{x}^{2}}dx$ $\text{(}Hint\text{:}\;\text{Set}\;u=\frac{1}{x}\text{.}\text{)}$

**26.** $\int \frac{\ln  \;x}{\sqrt{x}}dx$ $\text{(}Hint\text{:}\;\text{Set}\;u=\sqrt{x}\text{.}\text{)}$

**Solution.** $2\sqrt{x}(\ln  \;x-2)+C$

**27.** Write an integral to express the area under the graph of $y=\frac{1}{t}$ from $t=1$ to *eˣ* and evaluate the integral.

**28.** Write an integral to express the area under the graph of $y={e}^{t}$ between $t=0$ and $t=\ln  \;x,$ and evaluate the integral.

**Solution.** ${\int }_{0}^{\ln  \;x}{e}^{t}dt={e}^{t}{|}_{0}^{\ln  \;x}={e}^{\ln  \;x}-{e}^{0}=x-1$

In the following exercises, use appropriate substitutions to express the trigonometric integrals in terms of compositions with logarithms.

**29.** $\int \tan  (2x)dx$

**30.** $\int \frac{\sin  (3x)-\cos  (3x)}{\sin  (3x)+\cos  (3x)}dx$

**Solution.** $-\frac{1}{3}\ln  \left| \sin  (3x)+\cos  (3x) \right|\text{+C}$

**31.** $\int \frac{x\;\sin  ({x}^{2})}{\cos  ({x}^{2})}dx$

**32.** $\int x\;\csc  ({x}^{2})dx$

**Solution.** $-\frac{1}{2}\ln  |\csc  ({x}^{2})+\cot  ({x}^{2})|+C$

**33.** $\int \ln  (\cos  \;x)\tan  \;x\;dx$

**34.** $\int \ln  (\csc  \;x)\cot  \;xdx$

**Solution.** $-\frac{1}{2}{(\ln  (\csc  \;x))}^{2}+C$

**35.** $\int \frac{{e}^{x}-{e}^{-x}}{{e}^{x}+{e}^{-x}}dx$

In the following exercises, evaluate the definite integral.

**36.** ${\int }_{1}^{2}\frac{1+2x+{x}^{2}}{3x+3{x}^{2}+{x}^{3}}dx$

**Solution.** $\frac{1}{3}\ln  (\frac{26}{7})$

**37.** ${\int }_{0}^{pi\text{/}4}\tan  \;x\;dx$

**38.** ${\int }_{0}^{pi\text{/}3}\frac{\sin  \;x-\cos  \;x}{\sin  \;x+\cos  \;x}dx$

**Solution.** $\ln  (\sqrt{3}-1)$

**39.** ${\int }_{pi\text{/}6}^{pi\text{/}2}\csc  \;xdx$

**40.** ${\int }_{pi\text{/}4}^{pi\text{/}3}\cot  \;xdx$

**Solution.** $\frac{1}{2}\ln  \;\frac{3}{2}$

In the following exercises, integrate using the indicated substitution.

**41.** $\int \frac{x}{x-100}dx;u=x-100$

**42.** $\int \frac{y-1}{y+1}dy;u=y+1$

**Solution.** $y-2\;\ln  |y+1|+C$

**43.** $\int \frac{1-{x}^{2}}{3x-{x}^{3}}dx;u=3x-{x}^{3}$

**44.** $\int \frac{\sin  \;x+\cos  \;x}{\sin  \;x-\cos  \;x}dx;u=\sin  \;x-\cos  \;x$

**Solution.** $\ln  |\sin  \;x-\cos  \;x|+C$

**45.** $\int {e}^{2x}\sqrt{1-{e}^{2x}}dx;u={e}^{2x}$

**46.** $\int \ln  (x)\frac{\sqrt{1-{(\ln  \;x)}^{2}}}{x}dx;u=\ln  \;x$

**Solution.** $-\frac{1}{3}{(1-(\ln  {x)}^{2})}^{3\text{/}2}+C$

In the following exercises, does the right-endpoint approximation overestimate or underestimate the exact area? Calculate the right endpoint estimate *R*₅₀ and solve for the exact area.

**47.** **[T]** $y={e}^{x}$ over $[0,1]$

**48.** **[T]** $y={e}^{-x}$ over $[0,1]$

**Solution.** Exact solution: $\frac{e-1}{e},{R}_{50}=0.6258.$ Since *f* is decreasing, the right endpoint estimate underestimates the area.

**49.** **[T]** $y=\ln  (x)$ over $[1,2]$

**50.** **[T]** $y=\frac{x+1}{{x}^{2}+2x+6}$ over $[0,1]$

**Solution.** Exact solution: $\frac{2\;\ln  (3)-\ln  (6)}{2},{R}_{50}=0.2033.$ Since *f* is increasing, the right endpoint estimate overestimates the area.

**51.** **[T]** $y={2}^{x}$ over $[-1,0]$

**52.** **[T]** $y=-{2}^{-x}$ over $[0,1]$

**Solution.** Exact solution: $-\frac{1}{\ln  (4)},{R}_{50}=-0.7164.$ Since *f* is negative and increasing on the interval, the right-endpoint estimate overestimates the value of the integral, but it underestimates the area of the region (absolute value of the integral).

In the following exercises, $f(x)\ge 0$ for $a\le x\le b.$ Find the area under the graph of $f(x)$ between the given values *a* and *b* by integrating.

**53.** $f(x)=\frac{{\log  }_{10}(x)}{x};a=10,b=100$

**54.** $f(x)=\frac{{\log  }_{2}(x)}{x};a=32,b=64$

**Solution.** $\frac{11}{2}\ln  \;2$

**55.** $f(x)={2}^{-x};a=1,b=2$

**56.** $f(x)={2}^{-x};a=3,b=4$

**Solution.** $\frac{1}{\ln  (65,536)}$

**57.** Find the area under the graph of the function $f(x)=x{e}^{-{x}^{2}}$ between $x=0$ and $x=5.$

**58.** Compute the integral of $f(x)=x{e}^{-{x}^{2}}$ and find the smallest value of *N* such that the area under the graph $f(x)=x{e}^{-{x}^{2}}$ between $x=N$ and $x=N+1$ is, at most, 0.01.

**Solution.** ${\int }_{N}^{N+1}x{e}^{-{x}^{2}}dx=\frac{1}{2}({e}^{-{N}^{2}}-{e}^{-{(N+1)}^{2}}).$ The quantity is less than 0.01 when $N=2.$

**59.** Find the limit, as *N* tends to infinity, of the area under the graph of $f(x)=x{e}^{-{x}^{2}}$ between $x=0$ and $x=N.$

**60.** Show that ${\int }_{a}^{b}\frac{dt}{t}={\int }_{1\text{/}b}^{1\text{/}a}\frac{dt}{t}$ when $0<a\le b.$

**Solution.** ${\int }_{a}^{b}\frac{dx}{x}=\ln  (b)-\ln  (a)=\ln  (\frac{1}{a})-\ln  (\frac{1}{b})={\int }_{1\text{/}b}^{1\text{/}a}\frac{dx}{x}$

**61.** Suppose that $f(x)>0$ for all *x* and that *f* and *g* are differentiable. Use the identity ${f}^{g}={e}^{g\;\ln  \;f}$ and the chain rule to find the derivative of ${f}^{g}.$

**62.** Use the previous exercise to find the antiderivative of $h(x)={x}^{x}(1+\ln  \;x)$ and evaluate ${\int }_{2}^{3}{x}^{x}(1+\ln  \;x)dx.$

**Solution.** 23

**63.** Show that if $c>0,$ then the integral of $1\text{/}x$ from *ac* to *bc* $(0<a<b)$ is the same as the integral of $1\text{/}x$ from *a* to *b*.

The following exercises are intended to derive the fundamental properties of the natural log starting from the *definition* $\ln  (x)={\int }_{1}^{x}\frac{dt}{t},$ using properties of the definite integral and making no further assumptions.

**64.** Use the identity $\ln  (x)={\int }_{1}^{x}\frac{dt}{t}$ to derive the identity $\ln  (\frac{1}{x})=-\ln  \;x.$

**Solution.** We may assume that $x>1,\text{so}\;\frac{1}{x}<1.$ Then, ${\int }_{1}^{1\text{/}x}\frac{dt}{t}.$ Now make the substitution $u=\frac{1}{t},$ so $du=-\frac{dt}{{t}^{2}}$ and $\frac{du}{u}=-\frac{dt}{t},$ and change endpoints: ${\int }_{1}^{1\text{/}x}\frac{dt}{t}=-{\int }_{1}^{x}\frac{du}{u}=-\ln  \;x.$

**65.** Use a change of variable in the integral ${\int }_{1}^{xy}\frac{1}{t}dt$ to show that $\ln  \;xy=\ln  \;x+\ln  \;y\;\text{for}\;x,y>0.$

**66.** Use the identity $\ln  \;x={\int }_{1}^{x}\frac{dt}{t}$ to show that $\ln  (x)$ is an increasing function of *x* on $[0,\infty ),$ and use the previous exercises to show that the range of $\ln  (x)$ is $(-\infty ,\infty ).$ Without any further assumptions, conclude that $\ln  (x)$ has an inverse function defined on $(-\infty ,\infty ).$

**Solution.** Answers will vary.

**67.** Pretend, for the moment, that we do not know that ${e}^{x}$ is the inverse function of $\ln  (x),$ but keep in mind that $\ln  (x)$ has an inverse function defined on $(-\infty ,\infty ).$ Call it *E*. Use the identity $\ln  \;xy=\ln  \;x+\ln  \;y$ to deduce that $E(a+b)=E(a)E(b)$ for any real numbers *a*, *b*.

**68.** Pretend, for the moment, that we do not know that ${e}^{x}$ is the inverse function of $\ln  \;x,$ but keep in mind that $\ln  \;x$ has an inverse function defined on $(-\infty ,\infty ).$ Call it *E*. Show that $E'(t)=E(t).$

**Solution.** $x=E(\ln  (x)).$ Then, $1=\frac{E'(\ln  \;x)}{x}\;\text{or}\;x=E'(\ln  \;x).$ Since any number *t* can be written $t=\ln  \;x$ for some *x*, and for such *t* we have $x=E(t),$ it follows that for any $t,E'(t)=E(t).$

**69.** The sine integral, defined as $S(x)={\int }_{0}^{x}\frac{\sin  \;t}{t}dt$ is an important quantity in engineering. Although it does not have a simple closed formula, it is possible to estimate its behavior for large *x*. Show that for $k\ge 1,|S(2pik)-S(2pi(k+1))|\le \frac{1}{k(2k+1)pi}.$ $\text{(}Hint\text{:}\;\sin  (t+pi)=-\sin  \;t\text{)}$

**70.** **[T]** The normal distribution in probability is given by $p(x)=\frac{1}{sigma\sqrt{2pi}}{e}^{-{(x-mu)}^{2}\text{/}2{sigma}^{2}},$ where *σ* is the standard deviation and *μ* is the average. The *standard normal distribution* in probability, ${p}_{s},$ corresponds to $mu=0\;\text{and}\;sigma=1.$ Compute the right endpoint estimates ${R}_{10}\;\text{and}\;{R}_{100}$ of ${\int }_{-1}^{1}\frac{1}{\sqrt{2pi}}{e}^{-\frac{{x}^{2}}{2}}dx.$

**Solution.** ${R}_{10}=0.6811,{R}_{100}=0.6827$

![A graph of the function f(x) = .5 * ( sqrt(2)*e^(-.5x^2)) / sqrt(pi). It is a downward opening curve that is symmetric across the y axis, crossing at about (0, .4). It approaches 0 as x goes to positive and negative infinity. Between 1 and -1, ten rectangles are drawn for a right endpoint estimate of the area under the curve.](images/CNX_Calc_Figure_05_06_202.jpg)

**71.** **[T]** Compute the right endpoint estimates ${R}_{50}\;\text{and}\;{R}_{100}$ of ${\int }_{-3}^{5}\frac{1}{2\sqrt{2pi}}{e}^{-{(x-1)}^{2}\text{/}8}.$


## 1.7. Integrals Resulting in Inverse Trigonometric Functions


**Learning Objectives.**

- Integrate functions resulting in inverse trigonometric functions

In this section we focus on integrals that result in inverse trigonometric functions. We have worked with these functions before. Recall from Functions and Graphs that trigonometric functions are not one-to-one unless the domains are restricted. When working with inverses of trigonometric functions, we always need to be careful to take these restrictions into account. Also in Derivatives, we developed formulas for derivatives of inverse trigonometric functions. The formulas developed there give rise directly to integration formulas involving inverse trigonometric functions.

### Integrals that Result in Inverse Sine Functions

Let us begin this last section of the chapter with the three formulas. Along with these formulas, we use substitution to evaluate the integrals. We prove the formula for the inverse sine integral.

> **Rule: Integration Formulas Resulting in Inverse Trigonometric Functions.** The following integration formulas yield inverse trigonometric functions. Assume $a>0$:
> 1. $$\int \frac{du}{\sqrt{{a}^{2}-{u}^{2}}}={\sin  }^{-1}\left( \frac{u}{a} \right)\mathrm{+}C$$
> 2. $$\int \frac{du}{{a}^{2}+{u}^{2}}=\frac{1}{a}\;{\tan  }^{-1}\frac{u}{a}+C$$
> 3. $$\int \frac{du}{u\sqrt{{u}^{2}-{a}^{2}}}=\frac{1}{a}\;{\sec  }^{-1}\frac{|u|}{a}+C$$

#### Proof

Let $y={\sin  }^{-1}\frac{x}{a}.$ Then $a\;\sin  \;y=x.$ Now let’s use implicit differentiation. We obtain

$$\begin{matrix}\frac{d}{dx}\;(a\;\sin  \;y) & = & \frac{d}{dx}\;(x)\\\\a\;\cos  \;y\;\frac{dy}{dx} & = & 1\\\frac{dy}{dx} & = & \frac{1}{a\;\cos  \;y}.\end{matrix}$$

For $-\frac{pi}{2}\le y\le \frac{pi}{2},\cos  \;y\ge 0.$ Thus, applying the Pythagorean identity ${\sin  }^{2}y+{\cos  }^{2}y=1,$ we have $\cos  \;y=\sqrt{1-{\sin  }^{2}y}.$ This gives

$$\begin{matrix}\frac{1}{a\;\cos  \;y} & =\frac{1}{a\sqrt{1-{\sin  }^{2}y}}\\\\ & =\frac{1}{\sqrt{{a}^{2}-{a}^{2}{\sin  }^{2}y}}\\ & =\frac{1}{\sqrt{{a}^{2}-{x}^{2}}}.\end{matrix}$$

Then for $-a\le x\le a,$ and generalizing to *u*, we have

$$\int \frac{1}{\sqrt{{a}^{2}-{u}^{2}}}du={\sin  }^{-1}(\frac{u}{a})+C.$$

□

**Example 1.49.** *Evaluating a Definite Integral Using Inverse Trigonometric Functions.* Evaluate the definite integral ${\int }_{0}^{\frac{1}{2}}\frac{dx}{\sqrt{1-{x}^{2}}}.$

**Solution.** We can go directly to the formula for the antiderivative in the rule on integration formulas resulting in inverse trigonometric functions, and then evaluate the definite integral. We have

$$\begin{matrix}\\\\{\int }_{0}^{\frac{1}{2}}\frac{dx}{\sqrt{1-{x}^{2}}} & ={\sin  }^{-1}x{|}_{0}^{\frac{1}{2}}\\ & ={\sin  }^{-1}\frac{1}{2}-{\sin  }^{-1}0\\ & =\frac{pi}{6}-0\\ & =\frac{pi}{6}.\end{matrix}$$

**Checkpoint 1.40.** Evaluate the integral $\int \frac{dx}{\sqrt{1-16{x}^{2}}}.$

**Solution.** $\frac{1}{4}\;{\sin  }^{-1}(4x)+C$

**Hint.** Substitute $u=4x$

**Example 1.50.** *Finding an Antiderivative Involving an Inverse Trigonometric Function.* Evaluate the integral $\int \frac{dx}{\sqrt{4-9{x}^{2}}}.$

**Solution.** Substitute $u=3x.$ Then $du=3dx$ and we have

$$\int \frac{dx}{\sqrt{4-9{x}^{2}}}=\frac{1}{3}\int \frac{du}{\sqrt{4-{u}^{2}}}.$$

Applying the formula with $a=2,$ we obtain

$$\begin{matrix}\int \frac{dx}{\sqrt{4-9{x}^{2}}} & =\frac{1}{3}\int \frac{du}{\sqrt{4-{u}^{2}}}\\\\ & =\frac{1}{3}{\sin  }^{-1}(\frac{u}{2})+C\\ & =\frac{1}{3}{\sin  }^{-1}(\frac{3x}{2})+C.\end{matrix}$$

**Checkpoint 1.41.** Find the indefinite integral using an inverse trigonometric function and substitution for $\int \frac{dx}{\sqrt{9-{x}^{2}}}.$

**Solution.** ${\sin  }^{-1}(\frac{x}{3})+C$

**Hint.** Use the formula in the rule on integration formulas resulting in inverse trigonometric functions.

**Example 1.51.** *Evaluating a Definite Integral.* Evaluate the definite integral ${\int }_{0}^{\sqrt{3}\text{/}2}\frac{du}{\sqrt{1-{u}^{2}}}.$

**Solution.** The format of the problem matches the inverse sine formula. Thus,

$$\begin{matrix}\\\\{\int }_{0}^{\sqrt{3}\text{/}2}\frac{du}{\sqrt{1-{u}^{2}}} & ={\sin  }^{-1}u{|}_{0}^{\sqrt{3}\text{/}2}\\ & =[{\sin  }^{-1}(\frac{\sqrt{3}}{2})]-[{\sin  }^{-1}(0)]\\ & =\frac{pi}{3}.\end{matrix}$$

### Integrals Resulting in Other Inverse Trigonometric Functions

There are six inverse trigonometric functions. However, only three integration formulas are noted in the rule on integration formulas resulting in inverse trigonometric functions because the remaining three are negative versions of the ones we use. The only difference is whether the integrand is positive or negative. Rather than memorizing three more formulas, if the integrand is negative, simply factor out −1 and evaluate the integral using one of the formulas already provided. To close this section, we examine one more formula: the integral resulting in the inverse tangent function.

**Example 1.52.** *Finding an Antiderivative Involving the Inverse Tangent Function.* Evaluate the integral $\int \frac{1}{1+4{x}^{2}}dx.$

**Solution.** Comparing this problem with the formulas stated in the rule on integration formulas resulting in inverse trigonometric functions, the integrand looks similar to the formula for ${\tan  }^{-1}u+C.$ So we use substitution, letting $u=2x,$ then $du=2dx$ and $1\text{/}2du=dx.$ Then, we have

$$\frac{1}{2}\int \frac{1}{1+{u}^{2}}du=\frac{1}{2}\;{\tan  }^{-1}u+C=\frac{1}{2}\;{\tan  }^{-1}(2x)+C.$$

**Checkpoint 1.42.** Use substitution to find the antiderivative  $\int \frac{dx}{25+4{x}^{2}}.$

**Solution.** $\frac{1}{10}\;{\tan  }^{-1}(\frac{2x}{5})+C$

**Hint.** Use the solving strategy from Example 1.52 and the rule on integration formulas resulting in inverse trigonometric functions.

**Example 1.53.** *Applying the Integration Formulas.* Evaluate the integral $\int \frac{1}{9+{x}^{2}}dx.$

**Solution.** Apply the formula with $a=3.$ Then,

$$\int \frac{dx}{9+{x}^{2}}=\frac{1}{3}\;{\tan  }^{-1}(\frac{x}{3})+C.$$

**Checkpoint 1.43.** Evaluate the integral $\int \frac{dx}{16+{x}^{2}}.$

**Solution.** $\frac{1}{4}\;{\tan  }^{-1}(\frac{x}{4})+C$

**Hint.** Follow the steps in Example 1.53.

**Example 1.54.** *Evaluating a Definite Integral.* Evaluate the definite integral ${\int }_{\sqrt{3}\text{/}3}^{\sqrt{3}}\frac{dx}{1+{x}^{2}}.$

**Solution.** Use the formula for the inverse tangent. We have

$$\begin{matrix}\\\\{\int }_{\sqrt{3}\text{/}3}^{\sqrt{3}}\frac{dx}{1+{x}^{2}} & ={\tan  }^{-1}x{|}_{\sqrt{3}\text{/}3}^{\sqrt{3}}\\ & =[{\tan  }^{-1}(\sqrt{3})]-[{\tan  }^{-1}(\frac{\sqrt{3}}{3})]\\ & =\frac{pi}{6}.\end{matrix}$$

**Checkpoint 1.44.** Evaluate the definite integral ${\int }_{0}^{2}\frac{dx}{4+{x}^{2}}.$

**Solution.** $\frac{pi}{8}$

**Hint.** Follow the procedures from Example 1.54 to solve the problem.

### Key Concepts

- Formulas for derivatives of inverse trigonometric functions developed in Derivatives of Exponential and Logarithmic Functions lead directly to integration formulas involving inverse trigonometric functions.
- Use the formulas listed in the rule on integration formulas resulting in inverse trigonometric functions to match up the correct format and make alterations as necessary to solve the problem.
- Substitution is often required to put the integrand in the correct form.

### Key Equations

|  |  |
|---|---|
| **Integrals That Produce Inverse Trigonometric Functions** | $\int \frac{du}{\sqrt{{a}^{2}-{u}^{2}}}={\sin  }^{-1}(\frac{u}{a})+C$ $\int \frac{du}{{a}^{2}+{u}^{2}}=\frac{1}{a}\;{\tan  }^{-1}(\frac{u}{a})+C$ $\int \frac{du}{u\sqrt{{u}^{2}-{a}^{2}}}=\frac{1}{a}\;{\sec  }^{-1}(\frac{u}{a})+C$ |

### Exercises

In the following exercises, evaluate each integral in terms of an inverse trigonometric function.

**1.** ${\int }_{0}^{\sqrt{3}\text{/}2}\frac{dx}{\sqrt{1-{x}^{2}}}$

**Solution.** ${\sin  }^{-1}x{|}_{0}^{\sqrt{3}\text{/}2}=\frac{pi}{3}$

**2.** ${\int }_{-1\text{/}2}^{1\text{/}2}\frac{dx}{\sqrt{1-{x}^{2}}}$

**3.** ${\int }_{\sqrt{3}}^{1}\frac{dx}{1+{x}^{2}}$

**Solution.** ${\tan  }^{-1}x{|}_{\sqrt{3}}^{1}=-\frac{pi}{12}$

**4.** ${\int }_{1\text{/}\sqrt{3}}^{\sqrt{3}}\frac{dx}{1+{x}^{2}}$

**5.** ${\int }_{\frac{2}{\sqrt{3}}}^{\sqrt{2}}\frac{dx}{|x|\sqrt{{x}^{2}-1}}$

**Solution.** ${\sec  }^{-1}{|}_{\frac{2}{\sqrt{3}}}^{\sqrt{2}}=\frac{pi}{4}-\frac{\mathrm{π}}{6}=\frac{\mathrm{π}}{12}$

**6.** ${\int }_{\sqrt{2}}^{2}\frac{dx}{|x|\sqrt{{x}^{2}-1}}$

In the following exercises, find each indefinite integral, using appropriate substitutions.

**7.** $\int \frac{dx}{\sqrt{9-{x}^{2}}}$

**Solution.** ${\sin  }^{-1}(\frac{x}{3})+C$

**8.** $\int \frac{dx}{\sqrt{1-16{x}^{2}}}$

**9.** $\int \frac{dx}{9+{x}^{2}}$

**Solution.** $\frac{1}{3}\;{\tan  }^{-1}(\frac{x}{3})+C$

**10.** $\int \frac{dx}{25+16{x}^{2}}$

**11.** $\int \frac{dx}{|x|\sqrt{{x}^{2}-9}}$

**Solution.** $\frac{1}{3}\;{\sec  }^{-1}(\frac{x}{3})+C$

**12.** $\int \frac{dx}{|x|\sqrt{4{x}^{2}-16}}$

**13.** Explain the relationship $-{\cos  }^{-1}t+C=\int \frac{dt}{\sqrt{1-{t}^{2}}}={\sin  }^{-1}t+C.$ Is it true, in general, that ${\cos  }^{-1}t=-{\sin  }^{-1}t?$

**Solution.** $\cos  (\frac{pi}{2}-theta)=\sin  \;theta.$ So, ${\sin  }^{-1}t=\frac{pi}{2}-{\cos  }^{-1}t.$ They differ by a constant.

**14.** Explain the relationship ${\sec  }^{-1}t+C=\int \frac{dt}{|t|\sqrt{{t}^{2}-1}}=-{\csc  }^{-1}t+C.$ Is it true, in general, that ${\sec  }^{-1}t=-{\csc  }^{-1}t?$

**15.** Explain what is wrong with the following integral: ${\int }_{1}^{2}\frac{dt}{\sqrt{1-{t}^{2}}}.$

**Solution.** $\sqrt{1-{t}^{2}}$ is not defined as a real number when $t>1.$

**16.** Explain what is wrong with the following integral: ${\int }_{-1}^{1}\frac{dt}{|t|\sqrt{{t}^{2}-1}}.$

In the following exercises, solve for the antiderivative $\int f$ of *f* with $C=0,$ then use a calculator to graph *f* and the antiderivative over the given interval $[a,b].$ Identify a value of *C* such that adding *C* to the antiderivative recovers the definite integral $F(x)={\int }_{a}^{x}f(t)dt.$

**17.** **[T]** $\int \frac{1}{\sqrt{9-{x}^{2}}}dx$ over $[-3,3]$

**Solution.**

![Two graphs. The first shows the function f(x) = 1 / sqrt(9 – x^2). It is an upward opening curve symmetric about the y axis, crossing at (0, 1/3). The second shows the function F(x) = arcsin(1/3 x). It is an increasing curve going through the origin.](images/CNX_Calc_Figure_05_07_201.jpg)

The antiderivative is ${\sin  }^{-1}(\frac{x}{3})+C.$ Taking $C=\frac{pi}{2}$ recovers the definite integral.

**18.** **[T]** $\int \frac{9}{9+{x}^{2}}dx$ over $[-6,6]$

**19.** **[T]** $\int \frac{\cos  \;x}{4+{\sin  }^{2}x}dx$ over $[-6,6]$

**Solution.**

![Two graphs. The first shows the function f(x) = cos(x) / (4 + sin(x)^2). It is an oscillating function over (-6, 6) with turning points at roughly (-3, -2.5), (0, .25), and (3, -2.5), where (0,.25) is a local max and the others are local mins. The second shows the function F(x) = .5 * arctan(.5*sin(x)), which also oscillates over (-6,6). It has turning points at roughly (-4.5, .25), (-1.5, -.25), (1.5, .25), and (4.5, -.25).](images/CNX_Calc_Figure_05_07_203.jpg)

The antiderivative is $\frac{1}{2}\;{\tan  }^{-1}(\frac{\sin  \;x}{2})+C.$ Taking $C=\frac{1}{2}\;{\tan  }^{-1}(\frac{\sin  (6)}{2})$ recovers the definite integral.

**20.** **[T]** $\int \frac{{e}^{x}}{1+{e}^{2x}}dx$ over $[-6,6]$

In the following exercises, compute the antiderivative using appropriate substitutions.

**21.** $\int \frac{{\sin  }^{-1}tdt}{\sqrt{1-{t}^{2}}}$

**Solution.** $\frac{1}{2}{({\sin  }^{-1}t)}^{2}+C$

**22.** $\int \frac{dt}{{\sin  }^{-1}t\sqrt{1-{t}^{2}}}$

**23.** $\int \frac{{\tan  }^{-1}(2t)}{1+4{t}^{2}}dt$

**Solution.** $\frac{1}{4}{({\tan  }^{-1}(2t))}^{2}+C$

**24.** $\int \frac{t{\tan  }^{-1}({t}^{2})}{1+{t}^{4}}dt$

**25.** $\int \frac{{\sec  }^{-1}(\frac{t}{2})}{|t|\sqrt{{t}^{2}-4}}dt$

**Solution.** $\frac{1}{4}({\sec  }^{-1}{(\frac{t}{2})}^{2})+C$

**26.** $\int \frac{t{\sec  }^{-1}({t}^{2})}{{t}^{2}\sqrt{{t}^{4}-1}}dt$

In the following exercises, use a calculator to graph the antiderivative $\int f$ with $C=0$ over the given interval $[a,b].$ Approximate a value of *C*, if possible, such that adding *C* to the antiderivative gives the same value as the definite integral $F(x)={\int }_{a}^{x}f(t)dt.$

**27.** **[T]** $\int \frac{1}{x\sqrt{{x}^{2}-4}}dx$ over $[2,6]$

**Solution.**

![A graph of the function f(x) = -.5 * arctan(2 / ( sqrt(x^2 – 4) ) ) in quadrant four. It is an increasing concave down curve with a vertical asymptote at x=2.](images/CNX_Calc_Figure_05_07_205.jpg)

The antiderivative is $\frac{1}{2}\;{\sec  }^{-1}(\frac{x}{2})+C.$ Taking $C=0$ recovers the definite integral over $[2,6].$

**28.** **[T]** $\int \frac{1}{(2x+2)\sqrt{x}}dx$ over $[0,6]$

**29.** **[T]** $\int \frac{(\sin  \;x+x\;\cos  \;x)}{1+{x}^{2}{\sin  }^{2}x}dx$ over $[-6,6]$

**Solution.**

![The graph of f(x) = arctan(x sin(x)) over (-6,6). It has five turning points at roughly (-5, -1.5), (-2,1), (0,0), (2,1), and (5,-1.5).](images/CNX_Calc_Figure_05_07_207.jpg)

The general antiderivative is ${\tan  }^{-1}(x\;\sin  \;x)+C.$ Taking $C=-{\tan  }^{-1}(6\;\sin  (6))$ recovers the definite integral.

**30.** **[T]** $\int \frac{2{e}^{-2x}}{\sqrt{1-{e}^{-4x}}}dx$ over $[0,2]$

**31.** **[T]** $\int \frac{1}{x+x{\ln  }^{2}x}dx$ over $[0,2]$

**Solution.**

![A graph of the function f(x) = arctan(ln(x)) over (0, 2). It is an increasing curve with x-intercept at (1,0).](images/CNX_Calc_Figure_05_07_209.jpg)

The general antiderivative is ${\tan  }^{-1}(\ln  \;x)+C.$ Taking $C=\frac{pi}{2}={\tan  }^{-1}\infty$ recovers the definite integral.

**32.** **[T]** $\int \frac{{\sin  }^{-1}x}{\sqrt{1-{x}^{2}}}dx$ over $[-1,1]$

In the following exercises, compute each integral using appropriate substitutions.

**33.** $\int \frac{{e}^{t}}{\sqrt{1-{e}^{2t}}}dt$

**Solution.** ${\sin  }^{-1}({e}^{t})+C$

**34.** $\int \frac{{e}^{t}}{1+{e}^{2t}}dt$

**35.** $\int \frac{dt}{t\sqrt{1-{\ln  }^{2}t}}$

**Solution.** ${\sin  }^{-1}(\ln  \;t)+C$

**36.** $\int \frac{dt}{t(1+{\ln  }^{2}t)}$

**37.** $\int \frac{{\cos  }^{-1}(2t)}{\sqrt{1-4{t}^{2}}}dt$

**Solution.** $-\frac{1}{4}{({\cos  }^{-1}(2t))}^{2}+C$

**38.** $\int \frac{{e}^{t}{\cos  }^{-1}({e}^{t})}{\sqrt{1-{e}^{2t}}}dt$

In the following exercises, compute each definite integral.

**39.** ${\int }_{0}^{1\text{/}2}\frac{\tan  ({\sin  }^{-1}t)}{\sqrt{1-{t}^{2}}}dt$

**Solution.** $\frac{1}{2}\ln  (\frac{4}{3})$

**40.** ${\int }_{1\text{/}4}^{1\text{/}2}\frac{\tan  ({\cos  }^{-1}t)}{\sqrt{1-{t}^{2}}}dt$

**41.** ${\int }_{0}^{1\text{/}2}\frac{\sin  ({\tan  }^{-1}t)}{1+{t}^{2}}dt$

**Solution.** $1-\frac{2}{\sqrt{5}}$

**42.** ${\int }_{0}^{1\text{/}2}\frac{\cos  ({\tan  }^{-1}t)}{1+{t}^{2}}dt$

**43.** For $A>0,$ compute $I(A)={\int }_{-A}^{A}\frac{dt}{1+{t}^{2}}$ and evaluate $\lim_{A\to \infty }I(A),$ the area under the graph of $\frac{1}{1+{t}^{2}}$ on $[-\infty ,\infty ].$

**Solution.** $2{\tan  }^{-1}(A)\to pi$ as $A\to \infty$

**44.** For $1<B<\infty ,$ compute $I(B)={\int }_{1}^{B}\frac{dt}{t\sqrt{{t}^{2}-1}}$ and evaluate $\lim_{B\to \infty }I(B),$ the area under the graph of $\frac{1}{t\sqrt{{t}^{2}-1}}$ over $[1,\infty ).$

**45.** Use the substitution $u=\sqrt{2}\;\cot  \;x$ and the identity $1+{\cot  }^{2}x={\csc  }^{2}x$ to evaluate $\int \frac{dx}{1+{\cos  }^{2}x}.$ (*Hint:* Multiply the top and bottom of the integrand by ${\csc  }^{2}x.\text{)}$

**Solution.** Using the hint, one has $\int \frac{{\csc  }^{2}x}{{\csc  }^{2}x+{\cot  }^{2}x}dx=\int \frac{{\csc  }^{2}x}{1+2{\cot  }^{2}x}dx.$ Set $u=\sqrt{2}\cot  \;x.$ Then, $du=-\sqrt{2}{\csc  }^{2}x$ and the integral is $-\frac{1}{\sqrt{2}}\int \frac{du}{1+{u}^{2}}=-\frac{1}{\sqrt{2}}{\tan  }^{-1}u+C=\frac{1}{\sqrt{2}}\;{\tan  }^{-1}(\sqrt{2}\cot  \;x)+C.$ If one uses the identity ${\tan  }^{-1}s+{\tan  }^{-1}(\frac{1}{s})=\frac{pi}{2},$ then this can also be written $\frac{1}{\sqrt{2}}\;{\tan  }^{-1}(\frac{\tan  \;x}{\sqrt{2}})+C.$

**46.** **[T]** Approximate the points at which the graphs of $f(x)=2{x}^{2}-1$ and $g(x)={(1+4{x}^{2})}^{-3\text{/}2}$ intersect to four decimal places, and approximate the area between their graphs to three decimal places.

**47.** **[T]** Approximate the points at which the graphs of $f(x)={x}^{2}-1$ and ${g(x)=({x}^{2}+1)}^{\frac{1}{2}}$ intersect to four decimal places, and approximate the area between their graphs to three decimal places.

**Solution.** $x\approx \pm 1.7321.$ The left endpoint estimate with $N=100$ is 4.781 and these decimals persist for $N=500.$

**48.** Use the following graph to prove that ${\int }_{0}^{x}\sqrt{1-{t}^{2}}dt=\frac{1}{2}x\sqrt{1-{x}^{2}}+\frac{1}{2}\;{\sin  }^{-1}x.$

![A diagram containing two shapes, a wedge from a circle shaded in blue on top of a triangle shaded in brown. The triangle’s hypotenuse is one of the radii edges of the wedge of the circle and is 1 unit long. There is a dotted red line forming a rectangle out of part of the wedge and the triangle, with the hypotenuse of the triangle as the diagonal of the rectangle. The curve of the circle is described by the equation sqrt(1-x^2).](images/CNX_Calc_Figure_05_07_211.jpg)

### Chapter Review Exercises

*True or False.* Justify your answer with a proof or a counterexample. Assume all functions $f$ and $g$ are continuous over their domains.

**1.** If $f(x)>0,{f}^{\prime }\text{(}x)>0$ for all $x,$ then the right-hand rule underestimates the integral ${\int }_{a}^{b}f(x).$ Use a graph to justify your answer.

**Solution.** False

**2.** ${\int }_{a}^{b}f{(x)}^{2}dx={\int }_{a}^{b}f(x)dx{\int }_{a}^{b}f(x)dx$

**3.** If $f(x)\le g(x)$ for all $x\in [a,b],$ then ${\int }_{a}^{b}f(x)\le {\int }_{a}^{b}g(x).$

**Solution.** True

**4.** All continuous functions have an antiderivative.

Evaluate the Riemann sums ${L}_{4}\;\text{and}\;{R}_{4}$ for the following functions over the specified interval. Compare your answer with the exact answer, when possible, or use a calculator to determine the answer.

**5.** $y=3{x}^{2}-2x+1$ over $[-1,1]$

**Solution.** ${L}_{4}=5.25,{R}_{4}=3.25,$ exact answer: 4

**6.** $y=\ln  ({x}^{2}+1)$ over $[0,e]$

**7.** $y={x}^{2}\sin  \;x$ over $[0,pi]$

**Solution.** ${L}_{4}=5.364,{R}_{4}=5.364,$ exact answer: 5.870

**8.** $y=\sqrt{x}+\frac{1}{x}$ over $[1,4]$

Evaluate the following integrals.

**9.** ${\int }_{-1}^{1}({x}^{3}-2{x}^{2}+4x)dx$

**Solution.** $-\frac{4}{3}$

**10.** ${\int }_{0}^{4}\frac{3t}{\sqrt{1+6{t}^{2}}}dt$

**11.** ${\int }_{pi\text{/}3}^{pi\text{/}2}2\;\sec  (2theta)\tan  (2theta)dtheta$

**Solution.** 1

**12.** ${\int }_{0}^{pi\text{/}4}{e}^{{\cos  }^{2}x}\sin  \;x\;\cos  x\;dx$

Find the antiderivative.

**13.** $\int \frac{dx}{{(x+4)}^{3}}$

**Solution.** $-\frac{1}{2{(x+4)}^{2}}+C$

**14.** $\int x\;\ln  ({x}^{2})dx$

**15.** $\int \frac{4{x}^{2}}{\sqrt{1-{x}^{6}}}dx$

**Solution.** $\frac{4}{3}\;{\sin  }^{-1}({x}^{3})+C$

**16.** $\int \frac{{e}^{2x}}{1+{e}^{4x}}dx$

Find the derivative.

**17.** $\frac{d}{dt}{\int }_{0}^{t}\frac{\sin  \;x}{\sqrt{1+{x}^{2}}}dx$

**Solution.** $\frac{\sin  \;t}{\sqrt{1+{t}^{2}}}$

**18.** $\frac{d}{dx}{\int }_{1}^{{x}^{3}}\sqrt{4-{t}^{2}}dt$

**19.** $\frac{d}{dx}{\int }_{1}^{\ln  (x)}(4t+{e}^{t})dt$

**Solution.** $4\frac{\ln  \;x}{x}+1$

**20.** $\frac{d}{dx}{\int }_{0}^{\cos  \;x}{e}^{{t}^{2}}dt$

The following problems consider the historic average cost per gigabyte of RAM on a computer.

|  |  |
|---|---|
|  |  |
|  |  |
|  | **−** |
|  |  |
|  |  |
|  |  |
|  |  |

**21.** If the average cost per gigabyte of RAM in 2010 is `$`12, find the average cost per gigabyte of RAM in 1980.

**Solution.** `$`6,328,113

**22.** The average cost per gigabyte of RAM can be approximated by the function $C(t)=8,500,000{(0.65)}^{t},$ where $t$ is measured in years since 1980, and $C$ is cost in US`$`. Find the average cost per gigabyte of RAM for 1980 to 2010.

**23.** Find the average cost of 1GB RAM for 2005 to 2010.

**Solution.** `$`73.36

**24.** The velocity of a bullet from a rifle can be approximated by $v(t)=6400{t}^{2}-6505t+2686,$ where $t$ is seconds after the shot and $v$ is the velocity measured in feet per second. This equation only models the velocity for the first half-second after the shot: $0\le t\le 0.5.$ What is the total distance the bullet travels in 0.5 sec?

**25.** What is the average velocity of the bullet for the first half-second?

**Solution.** $\frac{19117}{12}\text{ft/sec},\text{or}\;1593\;\text{ft/sec}$

