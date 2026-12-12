# Chapter 2. Limits

## 2.0. Introduction


![The vision of human exploration by the National Aeronautics and Space Administration (NASA) to distant parts of the universe illustrates the idea of space travel at high speeds. But, is there a limit to how fast a spacecraft can go? (credit: NASA)](images/CNX_Calc_Figure_02_00_001.jpg)

Science fiction writers often imagine spaceships that can travel to far-off planets in distant galaxies. However, back in 1905, Albert Einstein showed that a limit exists to how fast any object can travel. The problem is that the faster an object moves, the more mass it attains (in the form of energy), according to the equation

$$m=\frac{{m}_{0}}{\sqrt{1-\frac{{v}^{2}}{{c}^{2}}}},$$

where *m*₀ is the object’s mass at rest, *v* is its speed, and *c* is the speed of light. What is this speed limit? (We explore this problem further in [Section 2.2](chapter_02.md#22-the-limit-of-a-function).)

The idea of a limit is central to all of calculus. We begin this chapter by examining why limits are so important. Then, we go on to describe how to find the limit of a function at a given point. Not all functions have limits at all points, and we discuss what this means and how we can tell if a function does or does not have a limit at a particular value. This chapter has been created in an informal, intuitive fashion, but this is not always enough if we need to prove a mathematical statement involving limits. The last section of this chapter presents the more precise definition of a limit and shows how to prove whether a function has a limit.


## 2.1. A Preview of Calculus


**Learning Objectives.**

- Describe the tangent problem and how it led to the idea of a derivative.
- Explain how the idea of a limit is involved in solving the tangent problem.
- Recognize a tangent to a curve at a point as the limit of secant lines.
- Identify instantaneous velocity as the limit of average velocity over a small time interval.
- Describe the area problem and how it was solved by the integral.
- Explain how the idea of a limit is involved in solving the area problem.
- Recognize how the ideas of limit, derivative, and integral led to the studies of infinite series and multivariable calculus.

As we embark on our study of calculus, we shall see how its development arose from common solutions to practical problems in areas such as engineering physics—like the space travel problem posed in the chapter opener. Two key problems led to the initial formulation of calculus: (1) the tangent problem, or how to determine the slope of a line tangent to a curve at a point; and (2) the area problem, or how to determine the area under a curve.

### The Tangent Problem and Differential Calculus

Rate of change is one of the most critical concepts in calculus. We begin our investigation of rates of change by looking at the graphs of the three lines $f(x)=-2x-3,g(x)=\frac{1}{2}x+1,$ and $h(x)=2,$ shown in Figure 2.1.

![The rate of change of a linear function is constant in each of these three graphs, with the constant determined by the slope.](images/CNX_Calc_Figure_02_01_001.jpg)

As we move from left to right along the graph of $f(x)=-2x-3,$ we see that the graph decreases at a constant rate. For every 1 unit we move to the right along the *x*-axis, the *y*-coordinate decreases by 2 units. This rate of change is determined by the slope (−2) of the line. Similarly, the slope of 1/2 in the function $g(x)$ tells us that for every change in *x* of 1 unit there is a corresponding change in *y* of 1/2 unit. The function $h(x)=2$ has a slope of zero, indicating that the values of the function remain constant. We see that the slope of each linear function indicates the rate of change of the function.

Compare the graphs of these three functions with the graph of $k(x)={x}^{2}$ (Figure 2.2). The graph of $k(x)={x}^{2}$ starts from the left by decreasing rapidly, then begins to decrease more slowly and level off, and then finally begins to increase—slowly at first, followed by an increasing rate of increase as it moves toward the right. Unlike a linear function, no single number represents the rate of change for this function. We quite naturally ask: How do we measure the rate of change of a nonlinear function?

![The function $k(x)={x}^{2}$ does not have a constant rate of change.](images/CNX_Calc_Figure_02_01_002.jpg)

We can approximate the rate of change of a function $f(x)$ at a point $(a,f(a))$ on its graph by taking another point $(x,f(x))$ on the graph of $f(x),$ drawing a line through the two points, and calculating the slope of the resulting line. Such a line is called a *secant* line. Figure 2.3 shows a secant line to a function $f(x)$ at a point $(a,f(a)).$

![The slope of a secant line through a point $(a,f(a))$ estimates the rate of change of the function at the point $(a,f(a)).$](images/CNX_Calc_Figure_02_01_003.jpg)

We formally define a secant line as follows:

> **Definition.** The **secant** to the function $f(x)$ through the points $(a,f(a))$ and $(x,f(x))$ is the line passing through these points. Its slope is given by
> $${m}_{\sec  }=\frac{f(x)-f(a)}{x-a}.$$

The accuracy of approximating the rate of change of the function with a secant line depends on how close *x* is to *a*. As we see in Figure 2.4, if *x* is closer to *a*, the slope of the secant line is a better measure of the rate of change of $f(x)$ at *a*.

![As *x* gets closer to *a*, the slope of the secant line becomes a better approximation to the rate of change of the function $f(x)$ at *a*.](images/CNX_Calc_Figure_02_01_004.jpg)

The secant lines themselves approach a line that is called the *tangent* to the function $f(x)$ at *a* (Figure 2.5). The slope of the tangent line to the graph at *a* measures the rate of change of the function at *a*. This value also represents the derivative of the function $f(x)$ at *a*, or the rate of change of the function at *a*. This derivative is denoted by ${f}^{\prime }(a).$ *Differential calculus* is the field of calculus concerned with the study of derivatives and their applications.

> For an interactive demonstration of the slope of a secant line that you can manipulate yourself, visit this applet (*Note:* this site requires a Java browser plugin): [Math Insight](http://www.openstax.org/l/20_mathinsight).

![Solving the Tangent Problem: As *x* approaches *a*, the secant lines approach the tangent line.](images/CNX_Calc_Figure_02_01_005.jpg)

Example 2.1 illustrates how to find slopes of secant lines. These slopes estimate the slope of the tangent line or, equivalently, the rate of change of the function at the point at which the slopes are calculated.

**Example 2.1.** *Finding Slopes of Secant Lines.* Estimate the slope of the tangent line (rate of change) to $f(x)={x}^{2}$ at $x=1$ by finding slopes of secant lines through $(1,1)$ and each of the following points on the graph of $f(x)={x}^{2}.$

1. $(2,4)$
2. $(\frac{3}{2},\frac{9}{4})$

**Solution.** Use the formula for the slope of a secant line from the definition.

1. ${m}_{\sec  }=\frac{4-1}{2-1}=3$
2. ${m}_{\sec  }=\frac{\frac{9}{4}-1}{\frac{3}{2}-1}=\frac{5}{2}=2.5$

The point in part b. is closer to the point $(1,1),$ so the slope of 2.5 is closer to the slope of the tangent line. A good estimate for the slope of the tangent would be in the range of 2 to 2.5 (Figure 2.6).

![The secant lines to $f(x)={x}^{2}$ at $(1,1)$ through (a) $(2,4)$ and (b) $(\frac{3}{2},\frac{9}{4})$ provide successively closer approximations to the tangent line to $f(x)={x}^{2}$ at $(1,1).$](images/CNX_Calc_Figure_02_01_011.jpg)

**Checkpoint 2.1.** Estimate the slope of the tangent line (rate of change) to $f(x)={x}^{2}$ at $x=1$ by finding the slope of the secant line through $(1,1)$ and the point $(\frac{5}{4},\frac{25}{16})$ on the graph of $f(x)={x}^{2}.$

**Solution.** 2.25

**Hint.** Use Example 2.1 and Figure 2.6 as a solving guide.

We continue our investigation by exploring a related question. Keeping in mind that velocity may be thought of as the rate of change of position, suppose that we have a function, $s(t),$ that gives the position of an object along a coordinate axis at any given time *t*. Can we use these same ideas to create a reasonable definition of the instantaneous velocity at a given time $t=a?$ We start by approximating the instantaneous velocity with an average velocity. First, recall that the speed of an object traveling at a constant rate is the ratio of the distance traveled to the length of time it has traveled. We define the *average velocity* of an object over a time period to be the change in its position divided by the length of the time period.

> **Definition.** Let $s(t)$ be the position of an object moving along a coordinate axis at time *t*. The **average velocity** of the object over a time interval $[a,t]$ where $a<t$ (or $[t,a]$ if $t<a)$ is
> $${v}_{\text{ave}}=\frac{s(t)-s(a)}{t-a}.$$

As *t* is chosen closer to *a*, the average velocity becomes closer to the instantaneous velocity. Note that finding the average velocity of a position function over a time interval is essentially the same as finding the slope of a secant line to a function. Furthermore, to find the slope of a tangent line at a point *a*, we let the *x*-values approach *a* in the slope of the secant line. Similarly, to find the instantaneous velocity at time *a*, we let the *t*-values approach *a* in the average velocity. This process of letting *x* or *t* approach *a* in an expression is called taking a *limit*. Thus, we may define the *instantaneous velocity* as follows.

> **Definition.** For a position function $s(t),$ the **instantaneous velocity** at a time $t=a$ is the value that the average velocities approach on intervals of the form $[a,t]$ and $[t,a]$ as the values of *t* become closer to *a*, provided such a value exists.

Example 2.2 illustrates this concept of limits and average velocity.

**Example 2.2.** *Finding Average Velocity.* A rock is dropped from a height of 64 ft. It is determined that its height (in feet) above ground *t* seconds later (for $0\le t\le 2)$ is given by $s(t)=-16{t}^{2}+64.$ Find the average velocity of the rock over each of the given time intervals. Use this information to guess the instantaneous velocity of the rock at time $t=0.5.$

1. $[0.49,0.5]$
2. $[0.5,0.51]$

**Solution.** Substitute the data into the formula for the definition of average velocity.

1. ${v}_{\text{ave}}=\frac{s(0.5)-s(0.49)}{0.5-0.49}=-15.84$
2. ${v}_{\text{ave}}=\frac{s(0.51)-s(0.5)}{0.51-0.5}=-16.16$

The instantaneous velocity is somewhere between −15.84 and −16.16 ft/sec. A good guess might be −16 ft/sec.

**Checkpoint 2.2.** An object moves along a coordinate axis so that its position at time *t* is given by $s(t)={t}^{3}.$ Estimate its instantaneous velocity at time $t=2$ by computing its average velocity over the time interval $[2,2.001].$

**Solution.** 12.006001

**Hint.** Use ${v}_{\text{ave}}=\frac{s(2.001)-s(2)}{2.001-2}.$

### The Area Problem and Integral Calculus

We now turn our attention to a classic question from calculus. Many quantities in physics—for example, quantities of work—may be interpreted as the area under a curve. This leads us to ask the question: How can we find the area between the graph of a function and the *x*-axis over an interval (Figure 2.7)?

![The Area Problem: How do we find the area of the shaded region?](images/CNX_Calc_Figure_02_01_006.jpg)

As in the answer to our previous questions on velocity, we first try to approximate the solution. We approximate the area by dividing up the interval $[a,b]$ into smaller intervals in the shape of rectangles. The approximation of the area comes from adding up the areas of these rectangles (Figure 2.8).

![The area of the region under the curve is approximated by summing the areas of thin rectangles.](images/CNX_Calc_Figure_02_01_007.jpg)

As the widths of the rectangles become smaller (approach zero), the sums of the areas of the rectangles approach the area between the graph of $f(x)$ and the *x*-axis over the interval $[a,b].$ Once again, we find ourselves taking a limit. Limits of this type serve as a basis for the definition of the definite integral. *Integral calculus* is the study of integrals and their applications.

**Example 2.3.** *Estimation Using Rectangles.* Estimate the area between the *x*-axis and the graph of $f(x)={x}^{2}+1$ over the interval $[0,3]$ by using the three rectangles shown in Figure 2.9.

![The area of the region under the curve of $f(x)={x}^{2}+1$ can be estimated using rectangles.](images/CNX_Calc_Figure_02_01_008.jpg)

**Solution.** The areas of the three rectangles are 1 unit², 2 unit², and 5 unit². Using these rectangles, our area estimate is 8 unit².

**Checkpoint 2.3.** Estimate the area between the *x*-axis and the graph of $f(x)={x}^{2}+1$ over the interval $[0,3]$ by using the three rectangles shown here:

![A graph of the same parabola f(x) = x^2 + 1, but with a different shading strategy over the interval (0,3). This time, the shaded rectangles are given the height of the taller corner that could intersect with the function. As such, the rectangles go higher than the height of the function.](images/CNX_Calc_Figure_02_01_009.jpg)

**Solution.** 17 unit²

**Hint.** Use Example 2.3 as a guide.

### Other Aspects of Calculus

So far, we have studied functions of one variable only. Such functions can be represented visually using graphs in two dimensions; however, there is no good reason to restrict our investigation to two dimensions. Suppose, for example, that instead of determining the velocity of an object moving along a coordinate axis, we want to determine the velocity of a rock fired from a catapult at a given time, or of an airplane moving in three dimensions. We might want to graph real-value functions of two variables or determine volumes of solids of the type shown in Figure 2.10. These are only a few of the types of questions that can be asked and answered using *multivariable calculus*. Informally, multivariable calculus can be characterized as the study of the calculus of functions of two or more variables. However, before exploring these and other ideas, we must first lay a foundation for the study of calculus in one variable by exploring the concept of a limit.

![We can use multivariable calculus to find the volume between a surface defined by a function of two variables and a plane.](images/CNX_Calc_Figure_02_01_010.jpg)

### Key Concepts

- Differential calculus arose from trying to solve the problem of determining the slope of a line tangent to a curve at a point. The slope of the tangent line indicates the rate of change of the function, also called the *derivative*. Calculating a derivative requires finding a limit.
- Integral calculus arose from trying to solve the problem of finding the area of a region between the graph of a function and the *x*-axis. We can approximate the area by dividing it into thin rectangles and summing the areas of these rectangles. This summation leads to the value of a function called the *integral*. The integral is also calculated by finding a limit and, in fact, is related to the derivative of a function.
- Multivariable calculus enables us to solve problems in three-dimensional space, including determining motion in space and finding volumes of solids.

### Key Equations

|  |  |
|---|---|
| **Slope of a Secant Line** | ${m}_{\sec  }=\frac{f(x)-f(a)}{x-a}$ |
| **Average Velocity over Interval** $[a,t]$ | ${v}_{\text{ave}}=\frac{s(t)-s(a)}{t-a}$ |

### Exercises

For the following exercises, points $P(1,2)$ and $Q(x,y)$ are on the graph of the function $f(x)={x}^{2}+1.$

**1.** **[T]** Complete the following table with the appropriate values: *y*-coordinate of *Q*, the point $Q(x,y),$ and the slope of the secant line passing through points *P* and *Q*. Round your answer to eight significant digits.

| *x* | *y* | $Q(x,y)$ | *m* ₛₑc |
|---|---|---|---|
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |

**Solution.** a. 2.2100000; b. 2.0201000; c. 2.0020010; d. 2.0002000; e. (1.1000000, 2.2100000); f. (1.0100000, 2.0201000); g. (1.0010000, 2.0020010); h. (1.0001000, 2.0002000); i. 2.1000000; j. 2.0100000; k. 2.0010000; l. 2.0001000

**2.** Use the values in the right column of the table in the preceding exercise to guess the value of the slope of the line tangent to *f* at $x=1.$

**3.** Use the value in the preceding exercise to find an equation of the tangent line at point *P*. Graph $f(x)$ and the tangent line.

**Solution.** $y=2x$

For the following exercises, points $P(1,1)$ and $Q(x,y)$ are on the graph of the function $f(x)={x}^{3}.$

**4.** **[T]** Complete the following table with the appropriate values: *y*-coordinate of *Q*, the point $Q(x,y),$ and the slope of the secant line passing through points *P* and *Q*. Round your answer to eight significant digits.

| *x* | *y* | $Q(x,y)$ | *m* ₛₑc |
|---|---|---|---|
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |

**5.** Use the values in the right column of the table in the preceding exercise to guess the value of the slope of the tangent line to *f* at $x=1.$

**Solution.** 3

**6.** Use the value in the preceding exercise to find an equation of the tangent line at point *P*. Graph $f(x)$ and the tangent line.

For the following exercises, points $P(4,2)$ and $Q(x,y)$ are on the graph of the function $f(x)=\sqrt{x}.$

**7.** **[T]** Complete the following table with the appropriate values: *y*-coordinate of *Q*, the point $Q(x,y),$ and the slope of the secant line passing through points *P* and *Q*. Round your answer to eight significant digits.

| *x* | *y* | $Q(x,y)$ | *m* ₛₑc |
|---|---|---|---|
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |

**Solution.** a. 2.0248457; b. 2.0024984; c. 2.0002500; d. 2.0000250; e. (4.1000000,2.0248457); f. (4.0100000,2.0024984); g. (4.0010000,2.0002500); h. (4.00010000,2.0000250); i. 0.24845673; j. 0.24984395; k. 0.24998438; l. 0.24999844

**8.** Use the values in the right column of the table in the preceding exercise to guess the value of the slope of the tangent line to *f* at $x=4.$

**9.** Use the value in the preceding exercise to find an equation of the tangent line at point *P*.

**Solution.** $y=\frac{x}{4}+1$

For the following exercises, points $P(1.5,0)$ and $Q(phi,y)$ are on the graph of the function $f(phi)=\cos  \;(piphi).$

**10.** **[T]** Complete the following table with the appropriate values: *y*-coordinate of *Q*, the point $Q(phi,y),$ and the slope of the secant line passing through points *P* and *Q*. Round your answer to eight significant digits.

| *φ* | *y* | $Q(phi,y)$ | *m* ₛₑc |
|---|---|---|---|
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |

**11.** Use the values in the right column of the table in the preceding exercise to guess the value of the slope of the tangent line to *f* at $phi=1.5.$

**Solution.** *π*

**12.** Use the value in the preceding exercise to find an equation of the tangent line at point *P*.

For the following exercises, points $P(-1,-1)$ and $Q(x,y)$ are on the graph of the function $f(x)=\frac{1}{x}.$

**13.** **[T]** Complete the following table with the appropriate values: *y*-coordinate of *Q*, the point $Q(x,y),$ and the slope of the secant line passing through points *P* and *Q*. Round your answer to eight significant digits.

| *x* | *y* | $Q(x,y)$ | *m* ₛₑc |
|---|---|---|---|
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |

**Solution.** a. −0.95238095; b. −0.99009901; c. −0.99502488; d. −0.99900100; e. (−1;.0500000,−0;.95238095); f. (−1;.0100000,−0;.9909901); g. (−1;.0050000,−0;.99502488); h. (1.0010000,−0;.99900100); i. −0.95238095; j. −0.99009901; k. −0.99502488; l. −0.99900100

**14.** Use the values in the right column of the table in the preceding exercise to guess the value of the slope of the line tangent to *f* at $x=-1.$

**15.** Use the value in the preceding exercise to find an equation of the tangent line at point *P*.

**Solution.** $y=-x-2$

For the following exercises, the position function of a ball dropped from the top of a 200-meter tall building is given by $s(t)=200-4.9{t}^{2},$ where position *s* is measured in meters and time *t* is measured in seconds. Round your answer to eight significant digits.

**16.** **[T]** Compute the average velocity of the ball over the given time intervals.

1. $[4.99,5]$
2. $[5,5.01]$
3. $[4.999,5]$
4. $[5,5.001]$

**17.** Use the preceding exercise to guess the instantaneous velocity of the ball at $t=5$ sec.

**Solution.** −49 m/sec (velocity of the ball is 49 m/sec downward)

For the following exercises, consider a stone tossed into the air from ground level with an initial velocity of 15 m/sec. Its height in meters at time *t* seconds is $h(t)=15t-4.9{t}^{2}.$

**18.** **[T]** Compute the average velocity of the stone over the given time intervals.

1. $[1,1.05]$
2. $[1,1.01]$
3. $[1,1.005]$
4. $[1,1.001]$

**19.** Use the preceding exercise to guess the instantaneous velocity of the stone at $t=1$ sec.

**Solution.** 5.2 m/sec

For the following exercises, consider a rocket shot into the air that then returns to Earth. The height of the rocket in meters is given by $h(t)=600+78.4t-4.9{t}^{2},$ where *t* is measured in seconds.

**20.** **[T]** Compute the average velocity of the rocket over the given time intervals.

1. $[9,9.01]$
2. $[8.99,9]$
3. $[9,9.001]$
4. $[8.999,9]$

**21.** Use the preceding exercise to guess the instantaneous velocity of the rocket at $t=9$ sec.

**Solution.** −9.8 m/sec

For the following exercises, consider an athlete running a 40-m dash. The position of the athlete is given by $d(t)=\frac{{t}^{3}}{6}+4t,$ where *d* is the position in meters and *t* is the time elapsed, measured in seconds.

**22.** **[T]** Compute the average velocity of the runner over the given time intervals.

1. $[1.95,2.05]$
2. $[1.995,2.005]$
3. $[1.9995,2.0005]$
4. $[2,2.00001]$

**23.** Use the preceding exercise to guess the instantaneous velocity of the runner at $t=2$ sec.

**Solution.** 6 m/sec

For the following exercises, consider the function $f(x)=|x|.$

**24.** Sketch the graph of *f* over the interval $[-1,2]$ and shade the region above the *x*-axis.

**25.** Use the preceding exercise to find the aproximate value of the area between the *x*-axis and the graph of *f* over the interval $[-1,2]$ using rectangles. For the rectangles, use the square units, and approximate both above and below the lines. Use geometry to find the exact answer.

**Solution.** Under, 1 unit²; over: 4 unit². The exact area of the two triangles is $\frac{1}{2}(1)(1)+\frac{1}{2}(2)(2)=2.5{\;\text{units}}^{2}.$

For the following exercises, consider the function $f(x)=\sqrt{1-{x}^{2}}.$ (*Hint*: This is the upper half of a circle of radius 1 positioned at $(0,0)\text{.)}$

**26.** Sketch the graph of *f* over the interval $[-1,1].$

**27.** Use the preceding exercise to find the aproximate area between the *x*-axis and the graph of *f* over the interval $[-1,1]$ using rectangles. For the rectangles, use squares 0.4 by 0.4 units, and approximate both above and below the lines. Use geometry to find the exact answer.

**Solution.** Under, 0.96 unit²; over, 1.92 unit². The exact area of the semicircle with radius 1 is $\frac{pi{(1)}^{2}}{2}=\frac{pi}{2}$ unit².

For the following exercises, consider the function $f(x)=-{x}^{2}+1.$

**28.** Sketch the graph of *f* over the interval $[-1,1].$

**29.** Approximate the area of the region between the *x*-axis and the graph of *f* over the interval $[-1,1].$

**Solution.** Approximately 1.3333333 unit²

### Key Terms

- **average velocity** — the change in an object’s position divided by the length of a time period; the average velocity of an object over a time interval $[t,a]$ (if $t<a$ or $[a,t]$ if $t>a)$, with a position given by $s(t),$ that is ${v}_{\text{ave}}=\frac{s(t)-s(a)}{t-a}$
- **differential calculus** — the field of calculus concerned with the study of derivatives and their applications
- **instantaneous velocity** — The instantaneous velocity of an object with a position function that is given by $s(t)$ is the value that the average velocities on intervals of the form $[t,a]$ and $[a,t]$ approach as the values of *t* move closer to $a,$ provided such a value exists
- **integral calculus** — the study of integrals and their applications
- **limit** — the process of letting *x* or *t* approach *a* in an expression; the limit of a function $f(x)$ as *x* approaches *a* is the value that $f(x)$ approaches as *x* approaches *a*
- **multivariable calculus** — the study of the calculus of functions of two or more variables
- **secant** — A secant line to a function $f(x)$ at *a* is a line through the point $(a,f(a))$ and another point on the function; the slope of the secant line is given by ${m}_{\sec  }=\frac{f(x)-f(a)}{x-a}$
- **tangent** — A tangent line to the graph of a function at a point $(a,f(a))$ is the line that secant lines through $(a,f(a))$ approach as they are taken through points on the function with *x*-values that approach *a*; the slope of the tangent line to a graph at *a* measures the rate of change of the function at *a*


## 2.2. The Limit of a Function


**Learning Objectives.**

- Using correct notation, describe the limit of a function.
- Use a table of values to estimate the limit of a function or to identify when the limit does not exist.
- Use a graph to estimate the limit of a function or to identify when the limit does not exist.
- Define one-sided limits and provide examples.
- Explain the relationship between one-sided and two-sided limits.
- Using correct notation, describe an infinite limit.
- Define a vertical asymptote.

The concept of a limit or limiting process, essential to the understanding of calculus, has been around for thousands of years. In fact, early mathematicians used a limiting process to obtain better and better approximations of areas of circles. Yet, the formal definition of a limit—as we know and understand it today—did not appear until the late 19th century. We therefore begin our quest to understand limits, as our mathematical ancestors did, by using an intuitive approach. At the end of this chapter, armed with a conceptual understanding of limits, we examine the formal definition of a limit.

We begin our exploration of limits by taking a look at the graphs of the functions

$$f(x)=\frac{{x}^{2}-4}{x-2},\;g(x)=\frac{|x-2|}{x-2},\;\text{and}\;h(x)=\frac{1}{{(x-2)}^{2}},$$

which are shown in Figure 2.11. In particular, let’s focus our attention on the behavior of each graph at and around $x=2.$

![These graphs show the behavior of three different functions around $x=2.$](images/CNX_Calc_Figure_02_02_001.jpg)

Each of the three functions is undefined at $x=2,$ but if we make this statement and no other, we give a very incomplete picture of how each function behaves in the vicinity of $x=2.$ To express the behavior of each graph in the vicinity of 2 more completely, we need to introduce the concept of a limit.

### Intuitive Definition of a Limit

Let’s first take a closer look at how the function $f(x)=({x}^{2}-4)\text{/}(x-2)$ behaves around $x=2$ in Figure 2.11. As the values of *x* approach 2 from either side of 2, the values of $y=f(x)$ approach 4. Mathematically, we say that the limit of $f(x)$ as *x* approaches 2 is 4. Symbolically, we express this limit as

$$\lim_{x\to 2}f(x)=4.$$

From this very brief informal look at one limit, let’s start to develop an *intuitive definition of the limit*. We can think of the limit of a function at a number *a* as being the one real number *L* that the functional values approach as the *x*-values approach *a,* provided such a real number *L* exists. Stated more carefully, we have the following definition:

> **Definition.** Let $f(x)$ be a function defined at all values in an open interval containing *a*, with the possible exception of *a* itself, and let *L* be a real number. If *all* values of the function $f(x)$ approach the real number *L* as the values of $x(\ne a)$ approach the number *a*, then we say that the limit of $f(x)$ as *x* approaches *a* is *L*. (More succinct, as *x* gets closer to *a*, $f(x)$ gets closer and stays close to *L*.) Symbolically, we express this idea as
> $$\lim_{x\to a}f(x)=L.$$

We can estimate limits by constructing tables of functional values and by looking at their graphs. This process is described in the following Problem-Solving Strategy.

> **Evaluating a Limit Using a Table of Functional Values.**
> 1. To evaluate $\lim_{x\to a}f(x),$ we begin by completing a table of functional values. We should choose two sets of *x*-values—one set of values approaching *a* and less than *a*, and another set of values approaching *a* and greater than *a*. Section 2.2 demonstrates what your tables might look like.
>   | *x* | $f(x)$ |  | *x* | $f(x)$ |
>   |---|---|---|---|---|
>   | $a-0.1$ | $f(a-0.1)$ |  | $a+0.1$ | $f(a+0.1)$ |
>   | $a-0.01$ | $f(a-0.01)$ | $a+0.01$ | $f(a+0.01)$ |  |
>   | $a-0.001$ | $f(a-0.001)$ | $a+0.001$ | $f(a+0.001)$ |  |
>   | $a-0.0001$ | $f(a-0.0001)$ | $a+0.0001$ | $f(a+0.0001)$ |  |
>   |  |  |  |  |  |
> 2. Next, let’s look at the values in each of the $f(x)$ columns and determine whether the values seem to be approaching a single value as we move down each column. In our columns, we look at the sequence $f(a-0.1),f(a-0.01),f(a-0.001).,f(a-0.0001),$ and so on, and $f(a+0.1),f(a+0.01),f(a+0.001),f(a+0.0001),$ and so on. (*Note*: Although we have chosen the *x*-values $a\pm 0.1,a\pm 0.01,a\pm 0.001,a\pm 0.0001,$ and so forth, and these values will probably work nearly every time, on very rare occasions we may need to modify our choices.)
> 3. If both columns approach a common *y*-value *L*, we state $\lim_{x\to a}f(x)=L.$ We can use the following strategy to confirm the result obtained from the table or as an alternative method for estimating a limit.
> 4. Using a graphing calculator or computer software that allows us to graph functions, we can plot the function $f(x),$ making sure the functional values of $f(x)$ for *x*-values near *a* are in our window. We can use the trace feature to move along the graph of the function and watch the *y*-value readout as the *x*-values approach *a*. If the *y*-values approach *L* as our *x*-values approach *a* from both directions, then $\lim_{x\to a}f(x)=L.$ We may need to zoom in on our graph and repeat this process several times.

We apply this Problem-Solving Strategy to compute a limit in Example 2.4.

**Example 2.4.** *Evaluating a Limit Using a Table of Functional Values 1.* Evaluate $\lim_{x\to 0}\frac{\sin  \;x}{x}$ using a table of functional values.

**Solution.** We have calculated the values of $f(x)=(\sin  \;x)\text{/}x$ for the values of *x* listed in Section 2.2.

| *x* | $\frac{\sin  \;x}{x}$ |  | *x* | $\frac{\sin  \;x}{x}$ |
|---|---|---|---|---|
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |

*Note*: The values in this table were obtained using a calculator and using all the places given in the calculator output.

As we read down each $\frac{(\sin  \;x)}{x}$ column, we see that the values in each column appear to be approaching one. Thus, it is fairly reasonable to conclude that $\lim_{x\to 0}\frac{\sin  \;x}{x}=1.$ A calculator or computer-generated graph of $f(x)=\frac{(\sin  \;x)}{x}$ would be similar to that shown in Figure 2.12, and it confirms our estimate.

![The graph of $f(x)=(\sin  \;x)\text{/}x$ confirms the estimate from Section 2.2.](images/CNX_Calc_Figure_02_02_003.jpg)

**Example 2.5.** *Evaluating a Limit Using a Table of Functional Values 2.* Evaluate $\lim_{x\to 4}\frac{\sqrt{x}-2}{x-4}$ using a table of functional values.

**Solution.** As before, we use a table—in this case, Section 2.2—to list the values of the function for the given values of *x*.

| *x* | $\frac{\sqrt{x}-2}{x-4}$ |  | *x* | $\frac{\sqrt{x}-2}{x-4}$ |
|---|---|---|---|---|
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |

After inspecting this table, we see that the functional values less than 4 appear to be decreasing toward 0.25 whereas the functional values greater than 4 appear to be increasing toward 0.25. We conclude that $\lim_{x\to 4}\frac{\sqrt{x}-2}{x-4}=0.25.$ We confirm this estimate using the graph of $f(x)=\frac{\sqrt{x}-2}{x-4}$ shown in Figure 2.13.

![The graph of $f(x)=\frac{\sqrt{x}-2}{x-4}$ confirms the estimate from Section 2.2.](images/CNX_Calc_Figure_02_02_004.jpg)

**Checkpoint 2.4.** Estimate $\lim_{x\to 1}\frac{\frac{1}{x}-1}{x-1}$ using a table of functional values. Use a graph to confirm your estimate.

**Solution.** $\lim_{x\to 1}\frac{\frac{1}{x}-1}{x-1}=-1$

**Hint.** Use 0.9, 0.99, 0.999, 0.9999, 0.99999 and 1.1, 1.01, 1.001, 1.0001, 1.00001 as your table values.

At this point, we see from Example 2.4 and Example 2.5 that it may be just as easy, if not easier, to estimate a limit of a function by inspecting its graph as it is to estimate the limit by using a table of functional values. In Example 2.6, we evaluate a limit exclusively by looking at a graph rather than by using a table of functional values.

**Example 2.6.** *Evaluating a Limit Using a Graph.* For $g(x)$ shown in Figure 2.14, evaluate $\lim_{x\to -1}g(x).$

![The graph of $g(x)$ includes one value not on a smooth curve.](images/CNX_Calc_Figure_02_02_006.jpg)

**Solution.** Despite the fact that $g(-1)=4,$ as the *x*-values approach −1 from either side, the $g(x)$ values approach 3. Therefore, $\lim_{x\to -1}g(x)=3.$ Note that we can determine this limit without even knowing the algebraic expression of the function.

Based on Example 2.6, we make the following observation: It is possible for the limit of a function to exist at a point, and for the function to be defined at this point, but the limit of the function and the value of the function at the point may be different.

**Checkpoint 2.5.** Use the graph of $h(x)$ in Figure 2.15 to evaluate $\lim_{x\to 2}h(x),$ if possible.

![A graph of the function h(x), which is a parabola graphed over (-2.5, 5). There is an open circle where the vertex should be at the point (2,-1).](images/CNX_Calc_Figure_02_02_007.jpg)

**Solution.** $\lim_{x\to 2}h(x)=-1.$

**Hint.** What *y*-value does the function approach as the *x*-values approach 2?

Looking at a table of functional values or looking at the graph of a function provides us with useful insight into the value of the limit of a function at a given point. However, these techniques rely too much on guesswork. We eventually need to develop alternative methods of evaluating limits. These new methods are more algebraic in nature and we explore them in the next section; however, at this point we introduce two special limits that are foundational to the techniques to come.

> **Two Important Limits.** Let *a* be a real number and *c* be a constant.
> 1. $$\lim_{x\to a}x=a$$
> 2. $$\lim_{x\to a}c=c$$

We can make the following observations about these two limits.

1. For the first limit, observe that as *x* approaches *a*, so does $f(x),$ because $f(x)=x.$ Consequently, $\lim_{x\to a}x=a.$
2. For the second limit, consider Section 2.2.

| *x* | $f(x)=c$ |  | *x* | $f(x)=c$ |
|---|---|---|---|---|
| $a-0.1$ | *c* |  | $a+0.1$ | *c* |
| $a-0.01$ | *c* | $a+0.01$ | *c* |  |
| $a-0.001$ | *c* | $a+0.001$ | *c* |  |
| $a-0.0001$ | *c* | $a+0.0001$ | *c* |  |

Observe that for all values of *x* (regardless of whether they are approaching *a*), the values $f(x)$ remain constant at *c*. We have no choice but to conclude $\lim_{x\to a}c=c.$

### The Existence of a Limit

As we consider the limit in the next example, keep in mind that for the limit of a function to exist at a point, the functional values must approach a single real-number value at that point. If the functional values do not approach a single value, then the limit does not exist.

**Example 2.7.** *Evaluating a Limit That Fails to Exist.* Evaluate $\lim_{x\to 0}\sin  \;(1\text{/}\text{x})$ using a table of values.

**Solution.** Section 2.2 lists values for the function $\sin  (1\text{/}x)$ for the given values of *x*.

| *x* | $\sin  (\frac{1}{x})$ |  | *x* | $\sin  (\frac{1}{x})$ |
|---|---|---|---|---|
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |

After examining the table of functional values, we can see that the *y*-values do not seem to approach any one single value. It appears the limit does not exist. Before drawing this conclusion, let’s take a more systematic approach. Take the following sequence of *x*-values approaching 0:

$$\frac{2}{pi},\frac{2}{3pi},\frac{2}{5pi},\frac{2}{7pi},\frac{2}{9pi},\frac{2}{11pi}\text{,}\dots \text{.}$$

The corresponding *y*-values are

$$1,-1,1,-1,1,-1\text{,}\dots \text{.}$$

At this point we can indeed conclude that $\lim_{x\to 0}\sin  \;(1\text{/}\text{x})$ does not exist. (Mathematicians frequently abbreviate “does not exist” as DNE. Thus, we would write $\lim_{x\to 0}\sin  \;(1\text{/}\text{x})$ DNE.) The graph of $f(x)=\sin  \;(1\text{/}x)$ is shown in Figure 2.16 and it gives a clearer picture of the behavior of $\sin  (1\text{/}x)$ as *x* approaches 0. You can see that $\sin  (1\text{/}\text{x})$ oscillates ever more wildly between −1 and 1 as *x* approaches 0.

![The graph of $f(x)=\sin  (1\text{/}x)$ oscillates rapidly between −1 and 1 as *x* approaches 0.](images/CNX_Calc_Figure_02_02_008.jpg)

**Checkpoint 2.6.** Use a table of functional values to evaluate $\lim_{x\to 2}\frac{|{x}^{2}-4|}{x-2},$ if possible.

**Solution.** $\lim_{x\to 2}\frac{|{x}^{2}-4|}{x-2}$ does not exist.

**Hint.** Use *x*-values 1.9, 1.99, 1.999, 1.9999, 1.9999 and 2.1, 2.01, 2.001, 2.0001, 2.00001 in your table.

### One-Sided Limits

Sometimes indicating that the limit of a function fails to exist at a point does not provide us with enough information about the behavior of the function at that particular point. To see this, we now revisit the function $g(x)=|x-2|\text{/}(x-2)$ introduced at the beginning of the section (see Figure 2.11(b)). As we pick values of *x* close to 2, $g(x)$ does not approach a single value, so the limit as *x* approaches 2 does not exist—that is, $\lim_{x\to 2}g(x)$ DNE. However, this statement alone does not give us a complete picture of the behavior of the function around the *x*-value 2. To provide a more accurate description, we introduce the idea of a *one-sided limit*. For all values to the left of 2 (or *the negative side of* 2), $g(x)=-1.$ Thus, as *x* approaches 2 from the left, $g(x)$ approaches −1. Mathematically, we say that the limit as *x* approaches 2 from the left is −1. Symbolically, we express this idea as

$$\lim_{x\to {2}^{-}}g(x)=-1.$$

Similarly, as *x* approaches 2 from the right (or *from the positive side*), $g(x)$ approaches 1. Symbolically, we express this idea as

$$\lim_{x\to {2}^{+}}g(x)=1.$$

We can now present an informal definition of one-sided limits.

> **Definition.** We define two types of **one-sided limits**.
> *Limit from the left:* Let $f(x)$ be a function defined at all values in an open interval of the form (*c*, *a*), and let *L* be a real number. If the values of the function $f(x)$ approach the real number *L* as the values of *x* (where $x<\text{a}\text{)}$ approach the number *a*, then we say that *L* is the limit of $f(x)$ as *x* approaches a from the left. Symbolically, we express this idea as
> $$\lim_{x\to {a}^{-}}f(x)=L.$$
> *Limit from the right:* Let $f(x)$ be a function defined at all values in an open interval of the form $(a,c),$ and let *L* be a real number. If the values of the function $f(x)$ approach the real number L as the values of *x* (where $x>\text{a}\text{)}$ approach the number *a*, then we say that *L* is the limit of $f(x)$ as *x* approaches *a* from the right. Symbolically, we express this idea as
> $$\lim_{x\to {a}^{+}}f(x)=L.$$

**Example 2.8.** *Evaluating One-Sided Limits.* For the function $f(x)=\begin{cases}x+1 & \text{if}\;x<2\\{x}^{2}-4 & \text{if}\;x\ge 2\end{cases},$ evaluate each of the following limits.

1. $\lim_{x\to {2}^{-}}f(x)$
2. $\lim_{x\to {2}^{+}}f(x)$

**Solution.** We can use tables of functional values again Section 2.2. Observe that for values of *x* less than 2, we use $f(x)=x+1$ and for values of *x* greater than 2, we use $f(x)={x}^{2}-4.$

| *x* | $f(x)=x+1$ |  | *x* | $f(x)={x}^{2}-4$ |
|---|---|---|---|---|
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |

Based on this table, we can conclude that a. $\lim_{x\to {2}^{-}}f(x)=3$ and b. $\lim_{x\to {2}^{+}}f(x)=0.$ Therefore, the (two-sided) limit of $f(x)$ does not exist at $x=2.$ Figure 2.17 shows a graph of $f(x)$ and reinforces our conclusion about these limits.

![The graph of $f(x)=\begin{cases}x+1\;\text{if}\;x<2\\{x}^{2}-4\;\text{if}\;x\ge 2\end{cases}$ has a break at $x=2.$](images/CNX_Calc_Figure_02_02_010.jpg)

**Checkpoint 2.7.** Use a table of functional values to estimate the following limits, if possible.

1. $\lim_{x\to {2}^{-}}\frac{|{x}^{2}-4|}{x-2}$
2. $\lim_{x\to {2}^{+}}\frac{|{x}^{2}-4|}{x-2}$

**Solution.** a. $\lim_{x\to {2}^{-}}\frac{|{x}^{2}-4|}{x-2}=-4;$ b. $\lim_{x\to {2}^{+}}\frac{|{x}^{2}-4|}{x-2}=4$

**Hint.** 1. Use *x*-values 1.9, 1.99, 1.999, 1.9999, 1.9999 to estimate $\lim_{x\to {2}^{-}}\frac{|{x}^{2}-4|}{x-2}.$
2. Use *x*-values 2.1, 2.01, 2.001, 2.0001, 2.00001 to estimate $\lim_{x\to {2}^{+}}\frac{|{x}^{2}-4|}{x-2}.$ 
(These tables are available from a previous Checkpoint problem.)

Let us now consider the relationship between the limit of a function at a point and the limits from the right and left at that point. It seems clear that if the limit from the right and the limit from the left have a common value, then that common value is the limit of the function at that point. Similarly, if the limit from the left and the limit from the right take on different values, the limit of the function does not exist. These conclusions are summarized in Section 2.2.

> **Relating One-Sided and Two-Sided Limits.** Let $f(x)$ be a function defined at all values in an open interval containing *a*, with the possible exception of *a* itself, and let *L* be a real number. Then,
> $$\lim_{x\to a}f(x)=L\;\text{if and only if}\;\lim_{x\to {a}^{-}}f(x)=L\;\text{and}\;\lim_{x\to {a}^{+}}f(x)=L.$$

### Infinite Limits

Evaluating the limit of a function at a point or evaluating the limit of a function from the right and left at a point helps us to characterize the behavior of a function around a given value. As we shall see, we can also describe the behavior of functions that do not have finite limits.

We now turn our attention to $h(x)=1\text{/}{(x-2)}^{2},$ the third and final function introduced at the beginning of this section (see Figure 2.11(c)). From its graph we see that as the values of *x* approach 2, the values of $h(x)=1\text{/}{(x-2)}^{2}$ become larger and larger and, in fact, become infinite. Mathematically, we say that the limit of $h(x)$ as *x* approaches 2 is positive infinity. Symbolically, we express this idea as

$$\lim_{x\to 2}h(x)=\text{+}\infty .$$

More generally, we define *infinite limits* as follows:

> **Definition.** We define three types of **infinite limits**.
> *Infinite limits from the left:* Let $f(x)$ be a function defined at all values in an open interval of the form $(b,a).$
> 1. If the values of $f(x)$ increase without bound as the values of *x* (where $x<\text{a}\text{)}$ approach the number *a*, then we say that the limit as *x* approaches *a* from the left is positive infinity and we write
>   $$\lim_{x\to {a}^{-}}f(x)=\text{+}\infty .$$
> 2. If the values of $f(x)$ decrease without bound as the values of *x* (where $x<\text{a}\text{)}$ approach the number *a*, then we say that the limit as *x* approaches *a* from the left is negative infinity and we write
>   $$\lim_{x\to {a}^{-}}f(x)=-\infty .$$
> *Infinite limits from the right*: Let $f(x)$ be a function defined at all values in an open interval of the form $(a,c).$
> 1. If the values of $f(x)$ increase without bound as the values of *x* (where $x>\text{a}\text{)}$ approach the number *a*, then we say that the limit as *x* approaches *a* from the right is positive infinity and we write
>   $$\lim_{x\to {a}^{+}}f(x)=\text{+}\infty .$$
> 2. If the values of $f(x)$ decrease without bound as the values of *x* (where $x>\text{a}\text{)}$ approach the number *a*, then we say that the limit as *x* approaches *a* from the right is negative infinity and we write
>   $$\lim_{x\to {a}^{+}}f(x)=-\infty .$$
> *Two-sided infinite limit:* Let $f(x)$ be defined for all $x\ne a$ in an open interval containing *a*.
> 1. If the values of $f(x)$ increase without bound as the values of *x* (where $x\ne \text{a}\text{)}$ approach the number *a*, then we say that the limit as *x* approaches *a* is positive infinity and we write
>   $$\lim_{x\to a}f(x)=\text{+}\infty .$$
> 2. If the values of $f(x)$ decrease without bound as the values of *x* (where $x\ne \text{a}\text{)}$ approach the number *a*, then we say that the limit as *x* approaches *a* is negative infinity and we write
>   $$\lim_{x\to a}f(x)=-\infty .$$

It is important to understand that when we write statements such as $\lim_{x\to a}f(x)=\text{+}\infty$ or $\lim_{x\to a}f(x)=-\infty$ we are describing the behavior of the function, as we have just defined it. We are not asserting that a limit exists. For the limit of a function $f(x)$ to exist at *a*, it must approach a real number *L* as *x* approaches *a*. That said, if, for example, $\lim_{x\to a}f(x)=\text{+}\infty ,$ we always write $\lim_{x\to a}f(x)=\text{+}\infty$ rather than $\lim_{x\to a}f(x)$ DNE.

**Example 2.9.** *Recognizing an Infinite Limit.* Evaluate each of the following limits, if possible. Use a table of functional values and graph $f(x)=1\text{/}x$ to confirm your conclusion.

1. $\lim_{x\to {0}^{-}}\frac{1}{x}$
2. $\lim_{x\to {0}^{+}}\frac{1}{x}$
3. $\lim_{x\to 0}\frac{1}{x}$

**Solution.** Begin by constructing a table of functional values.

| *x* | $\frac{1}{x}$ |  | *x* | $\frac{1}{x}$ |
|---|---|---|---|---|
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |

1. The values of $1\text{/}x$ decrease without bound as *x* approaches 0 from the left. We conclude that
  $$\lim_{x\to {0}^{-}}\frac{1}{x}=-\infty .$$
2. The values of $1\text{/}x$ increase without bound as *x* approaches 0 from the right. We conclude that
  $$\lim_{x\to {0}^{+}}\frac{1}{x}=\text{+}\infty .$$
3. Since $\lim_{x\to {0}^{-}}\frac{1}{x}=-\infty$ and $\lim_{x\to {0}^{+}}\frac{1}{x}=\text{+}\infty$ have different values, we conclude that
  $$\lim_{x\to 0}\frac{1}{x}\;\text{DNE.}$$

The graph of $f(x)=1\text{/}x$ in Figure 2.18 confirms these conclusions.

![The graph of $f(x)=1\text{/}x$ confirms that the limit as *x* approaches 0 does not exist.](images/CNX_Calc_Figure_02_02_012.jpg)

**Checkpoint 2.8.** Evaluate each of the following limits, if possible. Use a table of functional values and graph $f(x)=1\text{/}{x}^{2}$ to confirm your conclusion.

1. $\lim_{x\to {0}^{-}}\frac{1}{{x}^{2}}$
2. $\lim_{x\to {0}^{+}}\frac{1}{{x}^{2}}$
3. $\lim_{x\to 0}\frac{1}{{x}^{2}}$

**Solution.** a. $\lim_{x\to {0}^{-}}\frac{1}{{x}^{2}}=\text{+}\infty ;$ b. $\lim_{x\to {0}^{+}}\frac{1}{{x}^{2}}=\text{+}\infty ;$ c. $\lim_{x\to 0}\frac{1}{{x}^{2}}=\text{+}\infty$

**Hint.** Follow the procedures from Example 2.9.

It is useful to point out that functions of the form $f(x)=1\text{/}{(x-a)}^{n},$ where *n* is a positive integer, have infinite limits as *x* approaches *a* from either the left or right (Figure 2.19). These limits are summarized in Section 2.2.

![The function $f(x)=1\text{/}{(x-a)}^{n}$ has infinite limits at *a*.](images/CNX_Calc_Figure_02_02_014.jpg)

> **Infinite Limits from Positive Integers.** If *n* is a positive even integer, then
> $$\lim_{x\to a}\frac{1}{{(x-a)}^{n}}=\text{+}\infty .$$
> If *n* is a positive odd integer, then
> $$\lim_{x\to {a}^{+}}\frac{1}{{(x-a)}^{n}}=\text{+}\infty$$
> and
> $$\lim_{x\to {a}^{-}}\frac{1}{{(x-a)}^{n}}=-\infty .$$

We should also point out that in the graphs of $f(x)=1\text{/}{(x-a)}^{n},$ points on the graph having *x*-coordinates very near to *a* are very close to the vertical line $x=a.$ That is, as *x* approaches *a*, the points on the graph of $f(x)$ are closer to the line $x=a.$ The line $x=a$ is called a *vertical asymptote* of the graph. We formally define a vertical asymptote as follows:

> **Definition.** Let $f(x)$ be a function. If any of the following conditions hold, then the line $x=a$ is a **vertical asymptote** of $f(x).$
> $$\begin{matrix}\lim_{x\to {a}^{-}}f(x) & = & \text{+}\infty \;\text{or}\;\text{-}\infty \\\lim_{x\to {a}^{+}}f(x) & = & \text{+}\infty \;\text{or}\;\text{-}\infty \\ & \;\text{or} & \\\lim_{x\to a}f(x) & = & \text{+}\infty \;\text{or}\;\text{-}\infty \end{matrix}$$

**Example 2.10.** *Finding a Vertical Asymptote.* Evaluate each of the following limits using Section 2.2. Identify any vertical asymptotes of the function $f(x)=1\text{/}{(x+3)}^{4}.$

1. $\lim_{x\to {-3}^{-}}\frac{1}{{(x+3)}^{4}}$
2. $\lim_{x\to {-3}^{+}}\frac{1}{{(x+3)}^{4}}$
3. $\lim_{x\to -3}\frac{1}{{(x+3)}^{4}}$

**Solution.** We can use Section 2.2 directly.

1. $\lim_{x\to {-3}^{-}}\frac{1}{{(x+3)}^{4}}=\text{+}\infty$
2. $\lim_{x\to {-3}^{+}}\frac{1}{{(x+3)}^{4}}=\text{+}\infty$
3. $\lim_{x\to -3}\frac{1}{{(x+3)}^{4}}=\text{+}\infty$

The function $f(x)=1\text{/}{(x+3)}^{4}$ has a vertical asymptote of $x=-3.$

**Checkpoint 2.9.** Evaluate each of the following limits. Identify any vertical asymptotes of the function $f(x)=\frac{1}{{(x-2)}^{3}}.$

1. $\lim_{x\to {2}^{-}}\frac{1}{{(x-2)}^{3}}$
2. $\lim_{x\to {2}^{+}}\frac{1}{{(x-2)}^{3}}$
3. $\lim_{x\to 2}\frac{1}{{(x-2)}^{3}}$

**Solution.** a. $\lim_{x\to {2}^{-}}\frac{1}{{(x-2)}^{3}}=-\infty ;$ b. $\lim_{x\to {2}^{+}}\frac{1}{{(x-2)}^{3}}=\text{+}\infty ;$ c. $\lim_{x\to 2}\frac{1}{{(x-2)}^{3}}$ DNE. The line $x=2$ is the vertical asymptote of $f(x)=1\text{/}{(x-2)}^{3}.$

**Hint.** Use Section 2.2.

In the next example we put our knowledge of various types of limits to use to analyze the behavior of a function at several different points.

**Example 2.11.** *Behavior of a Function at Different Points.* Use the graph of $f(x)$ in Figure 2.20 to determine each of the following values:

1. $\lim_{x\to {-4}^{-}}f(x);\lim_{x\to {-4}^{+}}f(x);\lim_{x\to -4}f(x);f(-4)$
2. $\lim_{x\to {-2}^{-}}f(x);\lim_{x\to {-2}^{+}}f(x);\lim_{x\to -2}f(x);f(-2)$
3. $\lim_{x\to {1}^{-}}f(x);\lim_{x\to {1}^{+}}f(x);\lim_{x\to 1}f(x);f(1)$
4. $\lim_{x\to {3}^{-}}f(x);\lim_{x\to {3}^{+}}f(x);\lim_{x\to 3}f(x);f(3)$

![The graph shows $f(x).$](images/CNX_Calc_Figure_02_02_015.jpg)

**Solution.** Using Section 2.2 and the graph for reference, we arrive at the following values:

1. $\lim_{x\to {-4}^{-}}f(x)=0;\lim_{x\to {-4}^{+}}f(x)=0;\lim_{x\to -4}f(x)=0;f(-4)=0$
2. $\lim_{x\to {-2}^{-}}f(x)=3.;\lim_{x\to {-2}^{+}}f(x)=3;\lim_{x\to -2}f(x)=3;f(-2)$ is undefined
3. $\lim_{x\to {1}^{-}}f(x)=6;\lim_{x\to {1}^{+}}f(x)=3;\lim_{x\to 1}f(x)$ DNE; $f(1)=6$
4. $\lim_{x\to {3}^{-}}f(x)=-\infty ;\lim_{x\to {3}^{+}}f(x)=-\infty ;\lim_{x\to 3}f(x)=-\infty ;f(3)$ is undefined

**Checkpoint 2.10.** Evaluate $\lim_{x\to 1}f(x)$ for $f(x)$ shown here:

![A graph of a piecewise function. The first segment curves from the third quadrant to the first, crossing through the second quadrant. Where the endpoint would be in the first quadrant is an open circle. The second segment starts at a closed circle a few units below the open circle. It curves down from quadrant one to quadrant four.](images/CNX_Calc_Figure_02_02_016.jpg)

**Solution.** Does not exist.

**Hint.** Compare the limit from the right with the limit from the left.

**Example 2.12.** *Chapter Opener: Einstein’s Equation.* ![(credit: NASA)](images/CNX_Calc_Figure_02_02_018.jpg)

In the chapter opener we mentioned briefly how Albert Einstein showed that a limit exists to how fast any object can travel. Given Einstein’s equation for the mass of a moving object, what is the value of this bound?

**Solution.** Our starting point is Einstein’s equation for the mass of a moving object,

$$m=\frac{{m}_{0}}{\sqrt{1-\frac{{v}^{2}}{{c}^{2}}}},$$

where ${m}_{0}$ is the object’s mass at rest, *v* is its speed, and *c* is the speed of light. To see how the mass changes at high speeds, we can graph the ratio of masses $m\text{/}{m}_{0}$ as a function of the ratio of speeds, $v\text{/}c$ (Figure 2.22).

![This graph shows the ratio of masses as a function of the ratio of speeds in Einstein’s equation for the mass of a moving object.](images/CNX_Calc_Figure_02_02_017.jpg)

We can see that as the ratio of speeds approaches 1—that is, as the speed of the object approaches the speed of light—the ratio of masses increases without bound. In other words, the function has a vertical asymptote at $v\text{/}c=1.$ We can try a few values of this ratio to test this idea.

| $\frac{v}{c}$ | $\sqrt{1-\frac{{v}^{2}}{{c}^{2}}}$ | $\frac{m}{{m}_{0}}$ |
|---|---|---|
|  |  |  |
|  |  |  |
|  |  |  |

Thus, according to Section 2.2, if an object with mass 100 kg is traveling at 0.9999*c*, its mass becomes 7071 kg. Since no object can have an infinite mass, we conclude that no object can travel at or more than the speed of light.

### Key Concepts

- A table of values or graph may be used to estimate a limit.
- If the limit of a function at a point does not exist, it is still possible that the limits from the left and right at that point may exist.
- If the limits of a function from the left and right exist and are equal, then the limit of the function is that common value.
- We may use limits to describe infinite behavior of a function at a point.

### Key Equations

|  |  |
|---|---|
| **Intuitive Definition of the Limit** | $\lim_{x\to a}f(x)=L$ |
| **Two Important Limits** | $\lim_{x\to a}x=a\;\lim_{x\to a}c=c$ |
| **One-Sided Limits** | $\lim_{x\to {a}^{-}}f(x)=L\;\lim_{x\to {a}^{+}}f(x)=L$ |
| **Infinite Limits from the Left** | $\lim_{x\to {a}^{-}}f(x)=\text{+}\infty \;\lim_{x\to {a}^{-}}f(x)=-\infty$ |
| **Infinite Limits from the Right** | $\lim_{x\to {a}^{+}}f(x)=\text{+}\infty \;\lim_{x\to {a}^{+}}f(x)=-\infty$ |
| **Two-Sided Infinite Limits** | $\lim_{x\to a}f(x)=\text{+}\infty :\lim_{x\to {a}^{-}}f(x)=\text{+}\infty$ $\lim_{x\to {a}^{+}}f(x)=\text{+}\infty$ $\lim_{x\to a}f(x)=-\infty :\lim_{x\to {a}^{-}}f(x)=-\infty$ $\lim_{x\to {a}^{+}}f(x)=-\infty$ |

### Exercises

For the following exercises, consider the function $f(x)=\frac{{x}^{2}-1}{|x-1|}.$

**1.** **[T]** Complete the following table for the function. Round your solutions to four decimal places.

| *x* | $f(x)$ |  | *x* | $f(x)$ |
|---|---|---|---|---|
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |

**2.** What do your results in the preceding exercise indicate about the two-sided limit $\lim_{x\to 1}f(x)?$ Explain your response.

**Solution.** $\lim_{x\to 1}f(x)$ does not exist because $\lim_{x\to {1}^{-}}f(x)=-2\ne \lim_{x\to {1}^{+}}f(x)=2.$

For the following exercises, consider the function $f(x)={(1+x)}^{1\text{/}x}.$

**3.** **[T]** Make a table showing the values of *f* for $x=-0.01,-0.001,-0.0001,-0.00001$ and for $x=0.01,0.001,0.0001,0.00001.$ Round your solutions to five decimal places.

| *x* | $f(x)$ |  | *x* | $f(x)$ |
|---|---|---|---|---|
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |

**4.** What does the table of values in the preceding exercise indicate about the function $f(x)={(1+x)}^{1\text{/}x}?$

**Solution.** $\lim_{x\to 0}{(1+x)}^{1\text{/}x}=2.7183$

**5.** To which mathematical constant does the limit in the preceding exercise appear to be getting closer?

In the following exercises, use the given values to set up a table to evaluate the limits. Round your solutions to eight decimal places.

**6.** **[T]** $\lim_{x\to 0}\frac{\sin  \;2x}{x};\;\pm 0.1,\pm 0.01,\pm 0.001,\pm .0001$

| *x* | $\frac{\sin  \;2x}{x}$ |  | *x* | $\frac{\sin  \;2x}{x}$ |
|---|---|---|---|---|
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |

**Solution.** a. 1.98669331; b. 1.99986667; c. 1.99999867; d. 1.99999999; e. 1.98669331; f. 1.99986667; g. 1.99999867; h. 1.99999999; $\lim_{x\to 0}\frac{\sin  \;2x}{x}=2$

**7.** **[T]** $\lim_{x\to 0}\frac{\sin  \;3x}{x}$ ±0.1, ±0.01, ±0.001, ±0.0001

| *X* | $\frac{\sin  \;3x}{x}$ |  | *x* | $\frac{\sin  \;3x}{x}$ |
|---|---|---|---|---|
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |

**8.** Use the preceding two exercises to conjecture (guess) the value of the following limit: $\lim_{x\to 0}\frac{\sin  \;ax}{x}$ for *a*, a positive real value.

**Solution.** $\lim_{x\to 0}\frac{\sin  \;ax}{x}=a$

**[T]** In the following exercises, set up a table of values to find the indicated limit. Round to eight digits.

**9.** $\lim_{x\to 2}\frac{{x}^{2}-4}{{x}^{2}+x-6}$

| *x* | $\frac{{x}^{2}-4}{{x}^{2}+x-6}$ |  | *x* | $\frac{{x}^{2}-4}{{x}^{2}+x-6}$ |
|---|---|---|---|---|
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |

**10.** $\lim_{x\to 1}(1-2x)$

| *x* | $1-2x$ |  | *x* | $1-2x$ |
|---|---|---|---|---|
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |

**Solution.** a. −0.80000000; b. −0.98000000; c. −0.99800000; d. −0.99980000; e. −1.2000000; f. −1.0200000; g. −1.0020000; h. −1.0002000; $\lim_{x\to 1}(1-2x)=-1$

**11.** $\lim_{x\to 0}\frac{5}{1-{e}^{1\text{/}x}}$

| *x* | $\frac{5}{1-{e}^{1\text{/}x}}$ |  | *x* | $\frac{5}{1-{e}^{1\text{/}x}}$ |
|---|---|---|---|---|
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |

**12.** $\lim_{z\to 0}\frac{z-1}{{z}^{2}(z+3)}$

| *z* | $\frac{z-1}{{z}^{2}(z+3)}$ |  | *z* | $\frac{z-1}{{z}^{2}(z+3)}$ |
|---|---|---|---|---|
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |

**Solution.** a. −37.931934; b. −3377.9264; c. −333,777.93; d. −33,337,778; e. −29.032258; f. −3289.0365; g. −332,889.04; h. −33,328,889 $\lim_{x\to 0}\frac{z-1}{{z}^{2}(z+3)}=-\infty$

**13.** $\lim_{t\to {0}^{+}}\frac{\cos  \;t}{t}$

| *t* | $\frac{\cos  \;t}{t}$ |
|---|---|
|  |  |
|  |  |
|  |  |
|  |  |

**14.** $\lim_{x\to 2}\frac{1-\frac{2}{x}}{{x}^{2}-4}$

| *x* | $\frac{1-\frac{2}{x}}{{x}^{2}-4}$ |  | *x* | $\frac{1-\frac{2}{x}}{{x}^{2}-4}$ |
|---|---|---|---|---|
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |

**Solution.** a. 0.13495277; b. 0.12594300; c. 0.12509381; d. 0.12500938; e. 0.11614402; f. 0.12406794; g. 0.12490631; h. 0.12499063; $\therefore \lim_{x\to 2}\frac{1-\frac{2}{x}}{{x}^{2}-4}=0.1250=\frac{1}{8}$

**[T]** In the following exercises, set up a table of values and round to eight significant digits. Based on the table of values, make a guess about what the limit is. Then, use a calculator to graph the function and determine the limit. Was the conjecture correct? If not, why does the method of tables fail?

**15.** $\lim_{theta\to 0}\sin  \;(\frac{pi}{theta})$

| *θ* | $\sin  \;(\frac{pi}{theta})$ |  | *θ* | $\sin  \;(\frac{pi}{theta})$ |
|---|---|---|---|---|
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |

**16.** $\lim_{alpha\to {0}^{+}}\frac{1}{alpha}\;\cos  \;(\frac{pi}{alpha})$

| $alpha$ | $\frac{1}{alpha}\;\cos  \;(\frac{pi}{alpha})$ |
|---|---|
|  |  |
|  |  |
|  |  |
|  |  |

**Solution.** a. 10.00000; b. 100.00000; c. 1000.0000; d. 10,000.000; Guess: $\lim_{alpha\to {0}^{+}}\frac{1}{alpha}\;\cos  \;(\frac{pi}{alpha})=\infty ,$ actual: DNE

![A graph of the function (1/alpha) * cos (pi / alpha), which oscillates gently until the interval (-.2, .2), where it oscillates rapidly, going to infinity and negative infinity as it approaches the y axis.](images/CNX_Calc_Figure_02_02_214.jpg)

In the following exercises, consider the graph of the function $y=f(x)$ shown here. Which of the statements about $y=f(x)$ are true and which are false? Explain why a statement is false.

![A graph of a piecewise function with three segments and a point. The first segment is a curve opening upward with vertex at (-8, -6). This vertex is an open circle, and there is a closed circle instead at (-8, -3).  The segment ends at (-2,3), where there is a closed circle. The second segment stretches up asymptotically to infinity along x=-2, changes direction to increasing at about (0,1.25), increases until about (2.25, 3), and decreases until (6,2), where there is an open circle. The last segment starts at (6,5), increases slightly, and then decreases into quadrant four, crossing the x axis at (10,0). All of the changes in direction are smooth curves.](images/CNX_Calc_Figure_02_02_201.jpg)

**17.** $\lim_{x\to 10}f(x)=0$

**18.** $\lim_{x\to {-2}^{+}}f(x)=3$

**Solution.** False; $\lim_{x\to {-2}^{+}}f(x)=\text{+}\infty$

**19.** $\lim_{x\to -8}f(x)=f(-8)$

**20.** $\lim_{x\to 6}f(x)=5$

**Solution.** False; $\lim_{x\to 6}f(x)$ DNE since $\lim_{x\to {6}^{-}}f(x)=2$ and $\lim_{x\to {6}^{+}}f(x)=5.$

In the following exercises, use the following graph of the function $y=f(x)$ to find the values, if possible. Estimate when necessary.

![A graph of a piecewise function with two segments. The first segment exists for x <=1, and the second segment exists for x > 1. The first segment is linear with a slope of 1 and goes through the origin. Its endpoint is a closed circle at (1,1). The second segment is also linear with a slope of -1. It begins with the open circle at (1,2).](images/CNX_Calc_Figure_02_02_202.jpg)

**21.** $\lim_{x\to {1}^{-}}f(x)$

**22.** $\lim_{x\to {1}^{+}}f(x)$

**Solution.** 2

**23.** $\lim_{x\to 1}f(x)$

**24.** $\lim_{x\to 2}f(x)$

**Solution.** 1

**25.** $f(1)$

In the following exercises, use the graph of the function $y=f(x)$ shown here to find the values, if possible. Estimate when necessary.

![A graph of a piecewise function with two segments. The first is a linear function for x < 0. There is an open circle at (0,1), and its slope is -1. The second segment is the right half of a parabola opening upward. Its vertex is a closed circle at (0, -4), and it goes through the point (2,0).](images/CNX_Calc_Figure_02_02_203.jpg)

**26.** $\lim_{x\to {0}^{-}}f(x)$

**Solution.** 1

**27.** $\lim_{x\to {0}^{+}}f(x)$

**28.** $\lim_{x\to 0}f(x)$

**Solution.** DNE

**29.** $\lim_{x\to 2}f(x)$

In the following exercises, use the graph of the function $y=f(x)$ shown here to find the values, if possible. Estimate when necessary.

![A graph of a piecewise function with three segments, all linear. The first exists for x < -2, has a slope of 1, and ends at the open circle at (-2, 0). The second exists over the interval (-2, 2), has a slope of -1, goes through the origin, and has closed circles at its endpoints (-2, 2) and (2,-2). The third exists for x>2, has a slope of 1, and begins at the open circle (2,2).](images/CNX_Calc_Figure_02_02_204.jpg)

**30.** $\lim_{x\to {-2}^{-}}f(x)$

**Solution.** 0

**31.** $\lim_{x\to {-2}^{+}}f(x)$

**32.** $\lim_{x\to -2}f(x)$

**Solution.** DNE

**33.** $\lim_{x\to {2}^{-}}f(x)$

**34.** $\lim_{x\to {2}^{+}}f(x)$

**Solution.** 2

**35.** $\lim_{x\to 2}f(x)$

In the following exercises, use the graph of the function $y=g(x)$ shown here to find the values, if possible. Estimate when necessary.

![A graph of a piecewise function with two segments. The first exists for x>=0 and is the left half of an upward opening parabola with vertex at the closed circle (0,3). The second exists for x>0 and is the right half of a downward opening parabola with vertex at the open circle (0,0).](images/CNX_Calc_Figure_02_02_205.jpg)

**36.** $\lim_{x\to {0}^{-}}g(x)$

**Solution.** 3

**37.** $\lim_{x\to {0}^{+}}g(x)$

**38.** $\lim_{x\to 0}g(x)$

**Solution.** DNE

In the following exercises, use the graph of the function $y=h(x)$ shown here to find the values, if possible. Estimate when necessary.

![A graph of a function with two curves approaching 0 from quadrant 1 and quadrant 3. The curve in quadrant one appears to be the top half of a parabola opening to the right of the y axis along the x axis with vertex at the origin. The curve in quadrant three appears to be the left half of a parabola opening downward with vertex at the origin.](images/CNX_Calc_Figure_02_02_206.jpg)

**39.** $\lim_{x\to {0}^{-}}h(x)$

**40.** $\lim_{x\to {0}^{+}}h(x)$

**Solution.** 0

**41.** $\lim_{x\to 0}h(x)$

In the following exercises, use the graph of the function $y=f(x)$ shown here to find the values, if possible. Estimate when necessary.

![A graph with a curve and a point. The point is a closed circle at (0,-2). The curve is part of an upward opening parabola with vertex at (1,-1). It exists for x > 0, and there is a closed circle at the origin.](images/CNX_Calc_Figure_02_02_207.jpg)

**42.** $\lim_{x\to {0}^{-}}f(x)$

**Solution.** −2

**43.** $\lim_{x\to {0}^{+}}f(x)$

**44.** $\lim_{x\to 0}f(x)$

**Solution.** DNE

**45.** $\lim_{x\to 1}f(x)$

**46.** $\lim_{x\to 2}f(x)$

**Solution.** 0

In the following exercises, sketch the graph of a function with the given properties.

**47.** $\lim_{x\to 2}f(x)=1,\lim_{x\to {4}^{-}}f(x)=3,\lim_{x\to {4}^{+}}f(x)=6,f(4)$ is not defined.

**48.** $As x\to -\infty  , f(x)\to 0,\lim_{x\to {-1}^{-}}f(x)=-\infty ,$ $\lim_{x\to {-1}^{+}}f(x)=\infty ,\lim_{x\to 0}f(x)=f(0),f(0)=1, As x\to \infty , f(x)\to -\infty$

**Solution.** Answers may vary.

![A graph of a piecewise function with two segments. The first segment is in quadrant three and asymptotically goes to negative infinity along the y axis and 0 along the x axis. The second segment consists of two curves. The first appears to be the left half of an upward opening parabola with vertex at (0,1). The second appears to be the right half of a downward opening parabola with vertex at (0,1) as well.](images/CNX_Calc_Figure_02_02_209.jpg)

**49.** $As x\to -\infty , f(x)\to 2,\lim_{x\to {3}^{-}}f(x)=-\infty ,$ $\lim_{x\to {3}^{+}}f(x)=\infty , As x\to \infty , f(x)\to 2,f(0)=\frac{-1}{3}$

**50.** $As x\to -\infty , f(x)\to 2,\lim_{x\to -2}f(x)=-\infty ,$ $As x\to \infty , f(x)\to 2,f(0)=0$

**Solution.** Answers may vary.

![A graph containing two curves. The first goes to 2 asymptotically along y=2 and to negative infinity along x = -2. The second goes to negative infinity along x=-2 and to 2 along y=2.](images/CNX_Calc_Figure_02_02_211.jpg)

**51.** $As x\to -\infty , f(x)\to 0,\lim_{x\to {-1}^{-}}f(x)=\infty ,\lim_{x\to {-1}^{+}}f(x)=-\infty ,$ $f(0)=-1,\lim_{x\to {1}^{-}}f(x)=-\infty ,\lim_{x\to {1}^{+}}f(x)=\infty , As x\to \infty , f(x)\to 0$

**52.** Shock waves arise in many physical applications, ranging from supernovas to detonation waves. A graph of the density of a shock wave with respect to distance, *x*, is shown here. We are mainly interested in the location of the front of the shock, labeled ${x}_{\text{SF}}$ in the diagram.

![A graph in quadrant one of the density of a shockwave with three labeled points: p1 and p2 on the y axis, with p1 > p2, and xsf on the x axis. It consists of y= p1 from 0 to xsf, x = xsf from y= p1 to y=p2, and y=p2 for values greater than or equal to xsf.](images/CNX_Calc_Figure_02_02_215.jpg)

1. Evaluate $\lim_{x\to {x}_{SF}{}^{+}}rho(x).$
2. Evaluate $\lim_{x\to {x}_{SF}{}^{-}}rho(x).$
3. Evaluate $\lim_{x\to {x}_{SF}}rho(x).$ Explain the physical meanings behind your answers.

**Solution.** a. ${rho}_{2}$ b. ${rho}_{1}$ c. DNE unless ${rho}_{1}={rho}_{2}.$ As you approach ${x}_{\text{SF}}$ from the left, you are in the high-density area of the shock. When you approach from the right, you have not experienced the “shock” yet and are at a lower density.

**53.** A track coach uses a camera with a fast shutter to estimate the position of a runner with respect to time. A table of the values of position of the athlete versus time is given here, where *x* is the position in meters of the runner and *t* is time in seconds. What is $\lim_{t\to 2}x(t)?$ What does it mean physically?

| *t* **(sec)** | *x* **(m)** |
|---|---|
|  |  |
|  |  |
|  |  |
|  |  |
|  |  |
|  |  |

### Key Terms

- **infinite limit** — A function has an infinite limit at a point *a* if it either increases or decreases without bound as it approaches *a*
- **intuitive definition of the limit** — If all values of the function $f(x)$ approach the real number *L* as the values of $x(\ne a)$ approach *a*, $f(x)$ approaches *L*
- **one-sided limit** — A one-sided limit of a function is a limit taken from either the left or the right
- **vertical asymptote** — A function has a vertical asymptote at $x=a$ if the limit as *x* approaches *a* from the right or left is infinite


## 2.3. The Limit Laws


**Learning Objectives.**

- Recognize the basic limit laws.
- Use the limit laws to evaluate the limit of a function.
- Evaluate the limit of a function by factoring.
- Use the limit laws to evaluate the limit of a polynomial or rational function.
- Evaluate the limit of a function by factoring or by using conjugates.
- Evaluate the limit of a function by using the squeeze theorem.

In the previous section, we evaluated limits by looking at graphs or by constructing a table of values. In this section, we establish laws for calculating limits and learn how to apply these laws. In the Student Project at the end of this section, you have the opportunity to apply these limit laws to derive the formula for the area of a circle by adapting a method devised by the Greek mathematician Archimedes. We begin by restating two useful limit results from the previous section. These two results, together with the limit laws, serve as a foundation for calculating many limits.

### Evaluating Limits with the Limit Laws

The first two limit laws were stated in [Section 2.2](chapter_02.md#22-the-limit-of-a-function) and we repeat them here. These basic results, together with the other limit laws, allow us to evaluate limits of many algebraic functions.

> **Basic Limit Results.** For any real number *a* and any constant *c*,
> 1. $$\lim_{x\to a}x=a$$
> 2. $$\lim_{x\to a}c=c$$

**Example 2.13.** *Evaluating a Basic Limit.* Evaluate each of the following limits using Section 2.3.

1. $\lim_{x\to 2}x$
2. $\lim_{x\to 2}5$

**Solution.** 1. The limit of *x* as *x* approaches *a* is *a*: $\lim_{x\to 2}x=2.$
2. The limit of a constant is that constant: $\lim_{x\to 2}5=5.$

We now take a look at the *limit laws*, the individual properties of limits. The proofs that these laws hold are omitted here.

> **Limit Laws.** Let $f(x)$ and $g(x)$ be defined for all $x\ne a$ over some open interval containing *a*. Assume that *L* and *M* are real numbers such that $\lim_{x\to a}f(x)=L$ and $\lim_{x\to a}g(x)=M.$ Let *c* be a constant. Then, each of the following statements holds:
> *Sum law for limits*: $\lim_{x\to a}(f(x)+g(x))=\lim_{x\to a}f(x)+\lim_{x\to a}g(x)=L+M$
> *Difference law for limits*: $\lim_{x\to a}(f(x)-g(x))=\lim_{x\to a}f(x)-\lim_{x\to a}g(x)=L-M$
> *Constant multiple law for limits*: $\lim_{x\to a}cf(x)=c\cdot  \lim_{x\to a}f(x)=cL$
> *Product law for limits*: $\lim_{x\to a}(f(x)\cdot  g(x))=\lim_{x\to a}f(x)\cdot  \lim_{x\to a}g(x)=L\cdot  M$
> *Quotient law for limits*: $\lim_{x\to a}\frac{f(x)}{g(x)}=\frac{\lim_{x\to a}f(x)}{\lim_{x\to a}g(x)}=\frac{L}{M}$ for $M\ne 0$
> *Power law for limits*: $\lim_{x\to a}{(f(x))}^{n}={(\lim_{x\to a}f(x))}^{n}={L}^{n}$ for every positive integer *n*.
> *Root law for limits*: $\lim_{x\to a}\sqrt[n]{f(x)}=\sqrt[n]{\lim_{x\to a}f(x)}=\sqrt[n]{L}$ for all *L* if *n* is odd and for $L\ge 0$ if *n* is even and $f(x)\ge 0$.

We now practice applying these limit laws to evaluate a limit.

**Example 2.14.** *Evaluating a Limit Using Limit Laws.* Use the limit laws to evaluate $\lim_{x\to -3}(4x+2).$

**Solution.** Let’s apply the limit laws one step at a time to be sure we understand how they work. We need to keep in mind the requirement that, at each application of a limit law, the new limits must exist for the limit law to be applied.

$\begin{matrix}\lim_{x\to -3}(4x+2) & =\lim_{x\to -3}4x+\lim_{x\to -3}2 &  &  & \text{Apply the sum law.}\\ & =4\cdot  \lim_{x\to -3}x+\lim_{x\to -3}2 &  &  & \text{Apply the constant multiple law.}\\ & =4\cdot  (-3)+2=-10. &  &  & \text{Apply the basic limit results and simplify.}\end{matrix}$

**Example 2.15.** *Using Limit Laws Repeatedly.* Use the limit laws to evaluate $\lim_{x\to 2}\frac{2{x}^{2}-3x+1}{{x}^{3}+4}.$

**Solution.** To find this limit, we need to apply the limit laws several times. Again, we need to keep in mind that as we rewrite the limit in terms of other limits, each new limit must exist for the limit law to be applied.

$\begin{matrix}\\\\\lim_{x\to 2}\frac{2{x}^{2}-3x+1}{{x}^{3}+4} & =\frac{\lim_{x\to 2}(2{x}^{2}-3x+1)}{\lim_{x\to 2}({x}^{3}+4)} &  &  & \text{Apply the quotient law, making sure that.}\;{(2)}^{3}+4\ne 0\\ & =\frac{2\cdot  \lim_{x\to 2}{x}^{2}-3\cdot  \lim_{x\to 2}x+\lim_{x\to 2}1}{\lim_{x\to 2}{x}^{3}+\lim_{x\to 2}4} &  &  & \text{Apply the sum law and constant multiple law.}\\ & =\frac{2\cdot  {(\lim_{x\to 2}x)}^{2}-3\cdot  \lim_{x\to 2}x+\lim_{x\to 2}1}{{(\lim_{x\to 2}x)}^{3}+\lim_{x\to 2}4} &  &  & \text{Apply the power law.}\\ & =\frac{2(4)-3(2)+1}{{(2)}^{3}+4}=\frac{1}{4}. &  &  & \text{Apply the basic limit laws and simplify.}\end{matrix}$

**Checkpoint 2.11.** Use the limit laws to evaluate $\lim_{x\to 6}(2x-1)\sqrt{x+4}.$ In each step, indicate the limit law applied.

**Solution.** $11\sqrt{10}$

**Hint.** Begin by applying the product law.

### Limits of Polynomial and Rational Functions

By now you have probably noticed that, in each of the previous examples, it has been the case that $\lim_{x\to a}f(x)=f(a).$ This is not always true, but it does hold for all polynomials for any choice of *a* and for all rational functions at all values of *a* for which the rational function is defined.

> **Limits of Polynomial and Rational Functions.** Let $p(x)$ and $q(x)$ be polynomial functions. Let *a* be a real number. Then,
> $$\lim_{x\to a}p(x)=p(a)$$
> $$\lim_{x\to a}\frac{p(x)}{q(x)}=\frac{p(a)}{q(a)}\;\text{when}\;q(a)\ne 0.$$

To see that this theorem holds, consider the polynomial $p(x)={c}_{n}{x}^{n}+{c}_{n-1}{x}^{n-1}+\cdots +{c}_{1}x+{c}_{0}.$ By applying the sum, constant multiple, and power laws, we end up with

$$\begin{matrix}\lim_{x\to a}p(x) & =\lim_{x\to a}({c}_{n}{x}^{n}+{c}_{n-1}{x}^{n-1}+\cdots +{c}_{1}x+{c}_{0})\\ & ={c}_{n}{(\lim_{x\to a}x)}^{n}+{c}_{n-1}{(\lim_{x\to a}x)}^{n-1}+\cdots +{c}_{1}(\lim_{x\to a}x)+\lim_{x\to a}{c}_{0}\\ & ={c}_{n}{a}^{n}+{c}_{n-1}{a}^{n-1}+\cdots +{c}_{1}a+{c}_{0}\\ & =p(a).\end{matrix}$$

It now follows from the quotient law that if $p(x)$ and $q(x)$ are polynomials for which $q(a)\ne 0,$ then

$$\lim_{x\to a}\frac{p(x)}{q(x)}=\frac{p(a)}{q(a)}.$$

Example 2.16 applies this result.

**Example 2.16.** *Evaluating a Limit of a Rational Function.* Evaluate the $\lim_{x\to 3}\frac{2{x}^{2}-3x+1}{5x+4}.$

**Solution.** Since 3 is in the domain of the rational function $f(x)=\frac{2{x}^{2}-3x+1}{5x+4},$ we can calculate the limit by substituting 3 for *x* into the function. Thus,

$$\lim_{x\to 3}\frac{2{x}^{2}-3x+1}{5x+4}=\frac{10}{19}.$$

**Checkpoint 2.12.** Evaluate $\lim_{x\to -2}(3{x}^{3}-2x+7).$

**Solution.** −13;

**Hint.** Use Section 2.3

### Additional Limit Evaluation Techniques

As we have seen, we may evaluate easily the limits of polynomials and limits of some (but not all) rational functions by direct substitution. However, as we saw in the introductory section on limits, it is certainly possible for $\lim_{x\to a}f(x)$ to exist when $f(a)$ is undefined. The following observation allows us to evaluate many limits of this type:

If for all $x\ne a,f(x)=g(x)$ over some open interval containing *a*, then $\lim_{x\to a}f(x)=\lim_{x\to a}g(x).$

To understand this idea better, consider the limit $\lim_{x\to 1}\frac{{x}^{2}-1}{x-1}.$

The function

$$\begin{matrix}f(x) & =\frac{{x}^{2}-1}{x-1}\\ & =\frac{(x-1)(x+1)}{x-1}\end{matrix}$$

and the function $g(x)=x+1$ are identical for all values of $x\ne 1.$ The graphs of these two functions are shown in Figure 2.23.

![The graphs of $f(x)$ and $g(x)$ are identical for all $x\ne 1.$ Their limits at 1 are equal.](images/CNX_Calc_Figure_02_03_001.jpg)

We see that

$$\begin{matrix}\lim_{x\to 1}\frac{{x}^{2}-1}{x-1} & =\lim_{x\to 1}\frac{(x-1)(x+1)}{x-1}\\ & =\lim_{x\to 1}(x+1)\\ & =2.\end{matrix}$$

The limit has the form $\lim_{x\to a}\frac{f(x)}{g(x)},$ where $\lim_{x\to a}f(x)=0$ and $\lim_{x\to a}g(x)=0.$ (In this case, we say that $f(x)\text{/}g(x)$ has the indeterminate form $0\text{/}0\text{.)}$ The following Problem-Solving Strategy provides a general outline for evaluating limits of this type.

> **Calculating a Limit When $f(x)\text{/}g(x)$ has the Indeterminate Form 0/0.**
> 1. First, we need to make sure that our function has the appropriate form and cannot be evaluated immediately using the limit laws.
> 2. We then need to find a function that is equal to $h(x)=f(x)\text{/}g(x)$ for all $x\ne a$ over some interval containing *a*. To do this, we may need to try one or more of the following steps:
>   1. If $f(x)$ and $g(x)$ are polynomials, we should factor each function and cancel out any common factors.
>   2. If the numerator or denominator contains a difference involving a square root, we should try multiplying the numerator and denominator by the conjugate of the expression involving the square root.
>   3. If $f(x)\text{/}g(x)$ is a complex fraction, we begin by simplifying it.
> 3. Last, we apply the limit laws.

The next examples demonstrate the use of this Problem-Solving Strategy. Example 2.17 illustrates the factor-and-cancel technique; Example 2.18 shows multiplying by a conjugate. In Example 2.19, we look at simplifying a complex fraction.

**Example 2.17.** *Evaluating a Limit by Factoring and Canceling.* Evaluate $\lim_{x\to 3}\frac{{x}^{2}-3x}{2{x}^{2}-5x-3}.$

**Solution.** **Step 1.** The function $f(x)=\frac{{x}^{2}-3x}{2{x}^{2}-5x-3}$ is undefined for $x=3.$ In fact, if we substitute 3 into the function we get $0\text{/}0,$ which is indeterminate. Factoring and canceling is a good strategy:

$$\lim_{x\to 3}\frac{{x}^{2}-3x}{2{x}^{2}-5x-3}=\lim_{x\to 3}\frac{x(x-3)}{(x-3)(2x+1)}$$

**Step 2.** For all $x\ne 3,\frac{{x}^{2}-3x}{2{x}^{2}-5x-3}=\frac{x}{2x+1}.$ Therefore,

$$\lim_{x\to 3}\frac{x(x-3)}{(x-3)(2x+1)}=\lim_{x\to 3}\frac{x}{2x+1}.$$

**Step 3.** Evaluate using the limit laws:

$$\lim_{x\to 3}\frac{x}{2x+1}=\frac{3}{7}.$$

**Checkpoint 2.13.** Evaluate $\lim_{x\to -3}\frac{{x}^{2}+4x+3}{{x}^{2}-9}.$

**Solution.** $\frac{1}{3}$

**Hint.** Follow the steps in the Problem-Solving Strategy and Example 2.17.

**Example 2.18.** *Evaluating a Limit by Multiplying by a Conjugate.* Evaluate $\lim_{x\to -1}\frac{\sqrt{x+2}-1}{x+1}.$

**Solution.** **Step 1.** $\frac{\sqrt{x+2}-1}{x+1}$ has the form $0\text{/}0$ at −1. Let’s begin by multiplying by $\sqrt{x+2}+1,$ the conjugate of $\sqrt{x+2}-1,$ on the numerator and denominator:

$$\lim_{x\to -1}\frac{\sqrt{x+2}-1}{x+1}=\lim_{x\to -1}\frac{\sqrt{x+2}-1}{x+1}\cdot  \frac{\sqrt{x+2}+1}{\sqrt{x+2}+1}.$$

**Step 2.** We then multiply out the numerator. We don’t multiply out the denominator because we are hoping that the $(x+1)$ in the denominator cancels out in the end:

$$=\lim_{x\to -1}\frac{x+1}{(x+1)(\sqrt{x+2}+1)}.$$

**Step 3.** Then we cancel:

$$=\lim_{x\to -1}\frac{1}{\sqrt{x+2}+1}.$$

**Step 4.** Last, we apply the limit laws:

$$\lim_{x\to -1}\frac{1}{\sqrt{x+2}+1}=\frac{1}{2}.$$

**Checkpoint 2.14.** Evaluate $\lim_{x\to 5}\frac{\sqrt{x-1}-2}{x-5}.$

**Solution.** $\frac{1}{4}$

**Hint.** Follow the steps in the Problem-Solving Strategy and Example 2.18.

**Example 2.19.** *Evaluating a Limit by Simplifying a Complex Fraction.* Evaluate $\lim_{x\to 1}\frac{\frac{1}{x+1}-\frac{1}{2}}{x-1}.$

**Solution.** **Step 1.** $\frac{\frac{1}{x+1}-\frac{1}{2}}{x-1}$ has the form $0\text{/}0$ at 1. We simplify the algebraic fraction by multiplying by $2(x+1)\text{/}2(x+1):$

$$\lim_{x\to 1}\frac{\frac{1}{x+1}-\frac{1}{2}}{x-1}=\lim_{x\to 1}\frac{\frac{1}{x+1}-\frac{1}{2}}{x-1}\cdot  \frac{2(x+1)}{2(x+1)}.$$

**Step 2.** Next, we multiply through the numerators. Do not multiply the denominators because we want to be able to cancel the factor $(x-1)\text{:}$

$$=\lim_{x\to 1}\frac{2-(x+1)}{2(x-1)(x+1)}.$$

**Step 3.** Then, we simplify the numerator:

$$=\lim_{x\to 1}\frac{-x+1}{2(x-1)(x+1)}.$$

**Step 4.** Now we factor out −1 from the numerator:

$$=\lim_{x\to 1}\frac{-(x-1)}{2(x-1)(x+1)}.$$

**Step 5.** Then, we cancel the common factors of $(x-1)\text{:}$

$$=\lim_{x\to 1}\frac{-1}{2(x+1)}.$$

**Step 6.** Last, we evaluate using the limit laws:

$$\lim_{x\to 1}\frac{-1}{2(x+1)}=-\frac{1}{4}.$$

**Checkpoint 2.15.** Evaluate $\lim_{x\to -3}\frac{\frac{1}{x+2}+1}{x+3}.$

**Solution.** −1;

**Hint.** Follow the steps in the Problem-Solving Strategy and Example 2.19.

Example 2.20 does not fall neatly into any of the patterns established in the previous examples. However, with a little creativity, we can still use these same techniques.

**Example 2.20.** *Evaluating a Limit When the Limit Laws Do Not Apply.* Evaluate $\lim_{x\to 0}(\frac{1}{x}+\frac{5}{x(x-5)}).$

**Solution.** Both $1\text{/}x$ and $5\text{/}x(x-5)$ fail to have a limit at zero. Since neither of the two functions has a limit at zero, we cannot apply the sum law for limits; we must use a different strategy. In this case, we find the limit by performing addition and then applying one of our previous strategies. Observe that

$$\;\begin{matrix}\frac{1}{x}+\frac{5}{x(x-5)} & =\frac{x-5+5}{x(x-5)}\\ & =\frac{x}{x(x-5)}.\end{matrix}$$

Thus,

$$\begin{matrix}\lim_{x\to 0}(\frac{1}{x}+\frac{5}{x(x-5)}) & =\lim_{x\to 0}\frac{x}{x(x-5)}\\ & =\lim_{x\to 0}\frac{1}{x-5}\\ & =-\frac{1}{5}.\end{matrix}$$

**Checkpoint 2.16.** Evaluate $\lim_{x\to 3}(\frac{1}{x-3}-\frac{4}{{x}^{2}-2x-3}).$

**Solution.** $\frac{1}{4}$

**Hint.** Use the same technique as Example 2.20. Don’t forget to factor ${x}^{2}-2x-3$ before getting a common denominator.

Let’s now revisit one-sided limits. Simple modifications in the limit laws allow us to apply them to one-sided limits. For example, to apply the limit laws to a limit of the form $\lim_{x\to {a}^{-}}h(x),$ we require the function $h(x)$ to be defined over an open interval of the form $(b,a);$ for a limit of the form $\lim_{x\to {a}^{+}}h(x),$ we require the function $h(x)$ to be defined over an open interval of the form $(a,c).$ Example 2.21 illustrates this point.

**Example 2.21.** *Evaluating a One-Sided Limit Using the Limit Laws.* Evaluate each of the following limits, if possible.

1. $\lim_{x\to {3}^{-}}\sqrt{x-3}$
2. $\lim_{x\to {3}^{+}}\sqrt{x-3}$

**Solution.** Figure 2.24 illustrates the function $f(x)=\sqrt{x-3}$ and aids in our understanding of these limits.

![The graph shows the function $f(x)=\sqrt{x-3}.$](images/CNX_Calc_Figure_02_03_002.jpg)

1. The function $f(x)=\sqrt{x-3}$ is defined over the interval $[3,\text{+}\infty ).$ Since this function is not defined to the left of 3, we cannot apply the limit laws to compute $\lim_{x\to {3}^{-}}\sqrt{x-3}.$ In fact, since $f(x)=\sqrt{x-3}$ is undefined to the left of 3, $\lim_{x\to {3}^{-}}\sqrt{x-3}$ does not exist.
2. Since $f(x)=\sqrt{x-3}$ is defined to the right of 3, the limit laws do apply to $\lim_{x\to {3}^{+}}\sqrt{x-3}.$ By applying these limit laws we obtain $\lim_{x\to {3}^{+}}\sqrt{x-3}=0.$

In Example 2.22 we look at one-sided limits of a piecewise-defined function and use these limits to draw a conclusion about a two-sided limit of the same function.

**Example 2.22.** *Evaluating a Two-Sided Limit Using the Limit Laws.* For $f(x)=\begin{cases}4x-3 & \text{if}\;x<2\\{(x-3)}^{2} & \text{if}\;x\ge 2\end{cases},$ evaluate each of the following limits:

1. $\lim_{x\to {2}^{-}}f(x)$
2. $\lim_{x\to {2}^{+}}f(x)$
3. $\lim_{x\to 2}f(x)$

**Solution.** Figure 2.25 illustrates the function $f(x)$ and aids in our understanding of these limits.

![This graph shows a function $f(x).$](images/CNX_Calc_Figure_02_03_003.jpg)

1. Since $f(x)=4x-3$ for all *x* in $(-\infty ,2),$ replace $f(x)$ in the limit with $4x-3$ and apply the limit laws:
  $$\lim_{x\to {2}^{-}}f(x)=\lim_{x\to {2}^{-}}(4x-3)=5.$$
2. Since $f(x)={(x-3)}^{2}$ for all *x* in $(2,\text{+}\infty ),$ replace $f(x)$ in the limit with ${(x-3)}^{2}$ and apply the limit laws:
  $$\lim_{x\to {2}^{+}}f(x)=\lim_{x\to {2}^{+}}{(x-3)}^{2}=1.$$
3. Since $\lim_{x\to {2}^{-}}f(x)=5$ and $\lim_{x\to {2}^{+}}f(x)=1,$ we conclude that $\lim_{x\to 2}f(x)$ does not exist.

**Checkpoint 2.17.** Graph $f(x)=\begin{cases}-x-2\;\text{if}\;x<-1\\2\;\text{if}\;x=-1\\{x}^{3}\;\text{if}\;x>-1\end{cases}$ and evaluate $\lim_{x\to {-1}^{-}}f(x).$

**Solution.**

![The graph of a piecewise function with three segments. The first is a linear function, -x-2, for x<-1. The x intercept is at (-2,0), and there is an open circle at (-1,-1). The next segment is simply the point (-1, 2). The third segment is the function x^3 for x > -1, which crossed the x axis and y axis at the origin.](images/CNX_Calc_Figure_02_03_004.jpg)

$\lim_{x\to {-1}^{-}}f(x)=-1$

**Hint.** Use the method in Example 2.22 to evaluate the limit.

We now turn our attention to evaluating a limit of the form $\lim_{x\to a}\frac{f(x)}{g(x)},$ where $\lim_{x\to a}f(x)=K,$ where $K\ne 0$ and $\lim_{x\to a}g(x)=0.$ That is, $f(x)\text{/}g(x)$ has the form $K\text{/}0,K\ne 0$ at *a*.

**Example 2.23.** *Evaluating a Limit of the Form $K\text{/}0,K\ne 0$ Using the Limit Laws.* Evaluate $\lim_{x\to {2}^{-}}\frac{x-3}{{x}^{2}-2x}.$

**Solution.** **Step 1.** After substituting in $x=2,$ we see that this limit has the form $-1\text{/}0.$ That is, as *x* approaches 2 from the left, the numerator approaches −1; and the denominator approaches 0. Consequently, the magnitude of $\frac{x-3}{x(x-2)}$ becomes infinite. To get a better idea of what the limit is, we need to factor the denominator:

$$\lim_{x\to {2}^{-}}\frac{x-3}{{x}^{2}-2x}=\lim_{x\to {2}^{-}}\frac{x-3}{x(x-2)}.$$

**Step 2.** Since $x-2$ is the only part of the denominator that is zero when 2 is substituted, we then separate $1\text{/}(x-2)$ from the rest of the function:

$$=\lim_{x\to {2}^{-}}\frac{x-3}{x}\cdot  \frac{1}{x-2}.$$

**Step 3.** $\lim_{x\to {2}^{-}}\frac{x-3}{x}=-\frac{1}{2}$ and $\lim_{x\to {2}^{-}}\frac{1}{x-2}=-\infty .$ Therefore, the product of $(x-3)\text{/}x$ and $1\text{/}(x-2)$ has a limit of $\text{+}\infty \text{:}$

$$\lim_{x\to {2}^{-}}\frac{x-3}{{x}^{2}-2x}=\text{+}\infty .$$

**Checkpoint 2.18.** Evaluate $\lim_{x\to 1}\frac{x+2}{{(x-1)}^{2}}.$

**Solution.** +∞

**Hint.** Use the methods from Example 2.23.

### The Squeeze Theorem

The techniques we have developed thus far work very well for algebraic functions, but we are still unable to evaluate limits of very basic trigonometric functions. The next theorem, called the *squeeze theorem*, proves very useful for establishing basic trigonometric limits. This theorem allows us to calculate limits by “squeezing” a function, with a limit at a point *a* that is unknown, between two functions having a common known limit at *a*. Figure 2.26 illustrates this idea.

![The Squeeze Theorem applies when $f(x)\le g(x)\le h(x)$ and $\lim_{x\to a}f(x)=\lim_{x\to a}h(x).$](images/CNX_Calc_Figure_02_03_005.jpg)

> **The Squeeze Theorem.** Let $f(x),g(x),$ and $h(x)$ be defined for all $x\ne a$ over an open interval containing *a*. If
> $$f(x)\le g(x)\le h(x)$$
> for all $x\ne a$ in an open interval containing *a* and
> $$\lim_{x\to a}f(x)=L=\lim_{x\to a}h(x)$$
> where *L* is a real number, then $\lim_{x\to a}g(x)=L.$

**Example 2.24.** *Applying the Squeeze Theorem.* Apply the squeeze theorem to evaluate $\lim_{x\to 0}x\;\cos  \;x.$

**Solution.** Because $-1\le \cos  \;x\le 1$ for all *x*, we have $-|x|\le x\;\cos  \;x\le |x|$.
Since $\lim_{x\to 0}(-|x|)=0=\lim_{x\to 0}|x|,$ from the squeeze theorem, we obtain $\lim_{x\to 0}x\;\cos  \;x=0.$
The graphs of $f(x)=-|x|,g(x)=x\;\cos  \;x,$ and $h(x)=|x|$ are shown in Figure 2.27.

![The graphs of $f(x),g(x),$ and $h(x)$ are shown around the point $x=0.$](images/CNX_Calc_Figure_02_03_006.jpg)

**Checkpoint 2.19.** Use the squeeze theorem to evaluate $\lim_{x\to 0}{x}^{2}\sin  \frac{1}{x}.$

**Solution.** 0

**Hint.** Use the fact that $-{x}^{2}\le {x}^{2}\sin  \;(1\text{/}x)\le {x}^{2}$ to help you find two functions such that ${x}^{2}\sin  \;(1\text{/}x)$ is squeezed between them.

We now use the squeeze theorem to tackle several very important limits. Although this discussion is somewhat lengthy, these limits prove invaluable for the development of the material in both the next section and the next chapter. The first of these limits is $\lim_{theta\to 0}\sin  \;theta.$ Consider the unit circle shown in Figure 2.28. In the figure, we see that $\sin  \;theta$ is the *y*-coordinate on the unit circle and it corresponds to the line segment shown in blue. The radian measure of angle *θ* is the length of the arc it subtends on the unit circle. Therefore, we see that for $0<theta<\frac{pi}{2},0<\sin  \;theta<theta.$

![The sine function is shown as a line on the unit circle.](images/CNX_Calc_Figure_02_03_007.jpg)

Because $\lim_{theta\to {0}^{+}}0=0$ and $\lim_{theta\to {0}^{+}}theta=0,$ by using the squeeze theorem we conclude that

$$\lim_{theta\to {0}^{+}}\sin  \;theta=0.$$

To see that $\lim_{theta\to {0}^{-}}\sin  \;theta=0$ as well, observe that for $-\frac{pi}{2}<theta<0,0<-theta<\frac{pi}{2}$ and hence, $0<\sin  \;(-theta)<-theta.$ Consequently, $0<-\sin  \;theta<-theta.$ It follows that $0>\sin  \;theta>theta.$ An application of the squeeze theorem produces the desired limit. Thus, since $\lim_{theta\to {0}^{+}}\sin  \;theta=0$ and $\lim_{theta\to {0}^{-}}\sin  \;theta=0,$

$$\lim_{theta\to 0}\;\sin  \;theta=0.$$

Next, using the identity $\cos  \;theta=\sqrt{1-{\sin  }^{2}theta}$ for $-\frac{pi}{2}<theta<\frac{pi}{2},$ we see that

$$\lim_{theta\to 0}\;\cos  \;theta=\lim_{theta\to 0}\sqrt{1-{\sin  }^{2}theta}=1.$$

We now take a look at a limit that plays an important role in later chapters—namely, $\lim_{theta\to 0}\frac{\sin  \;theta}{theta}.$ To evaluate this limit, we use the unit circle in Figure 2.29. Notice that this figure adds one additional triangle to Figure 2.29. We see that the length of the side opposite angle *θ* in this new triangle is $\tan  \;theta.$ Thus, we see that for $0<theta<\frac{pi}{2},\sin  \;theta<theta<\tan  \;theta.$

![The sine and tangent functions are shown as lines on the unit circle.](images/CNX_Calc_Figure_02_03_008.jpg)

By dividing by $\sin  \;theta$ in all parts of the inequality, we obtain

$$1<\frac{theta}{\sin  \;theta}<\frac{1}{\cos  \;theta}.$$

Equivalently, we have

$$1>\frac{\sin  \;theta}{theta}>\cos  \;theta.$$

Since $\lim_{theta\to {0}^{+}}1=1=\lim_{theta\to {0}^{+}}\cos  \;theta,$ we conclude that $\lim_{theta\to {0}^{+}}\frac{\sin  \;theta}{theta}=1.$ By applying a manipulation similar to that used in demonstrating that $\lim_{theta\to {0}^{-}}\sin  \;theta=0,$ we can show that $\lim_{theta\to {0}^{-}}\frac{\sin  \;theta}{theta}=1.$ Thus,

$$\lim_{theta\to 0}\frac{\sin  \;theta}{theta}=1.$$

In Example 2.25 we use this limit to establish $\lim_{theta\to 0}\frac{1-\cos  \;theta}{theta}=0.$ This limit also proves useful in later chapters.

**Example 2.25.** *Evaluating an Important Trigonometric Limit.* Evaluate $\lim_{theta\to 0}\frac{1-\cos  \;theta}{theta}.$

**Solution.** In the first step, we multiply by the conjugate so that we can use a trigonometric identity to convert the cosine in the numerator to a sine:

$$\begin{matrix}\lim_{theta\to 0}\frac{1-\cos  \;theta}{theta} & =\lim_{theta\to 0}\frac{1-\cos  \;theta}{theta}\cdot  \frac{1+\cos  \;theta}{1+\cos  \;theta}\\ & =\lim_{theta\to 0}\frac{1-{\cos  }^{2}theta}{theta(1+\cos  \;theta)}\\ & =\lim_{theta\to 0}\frac{{\sin  }^{2}theta}{theta(1+\cos  \;theta)}\\ & =\lim_{theta\to 0}\frac{\sin  \;theta}{theta}\cdot  \frac{\sin  \;theta}{1+\cos  \;theta}\\ & =1\cdot  \frac{0}{2}=0.\end{matrix}$$

Therefore,

$$\lim_{theta\to 0}\frac{1-\cos  \;theta}{theta}=0.$$

**Checkpoint 2.20.** Evaluate $\lim_{theta\to 0}\frac{1-\cos  \;theta}{\sin  \;theta}.$

**Solution.** 0

**Hint.** Multiply numerator and denominator by $1+\cos  \;theta.$

> **Deriving the Formula for the Area of a Circle.** Some of the geometric formulas we take for granted today were first derived by methods that anticipate some of the methods of calculus. The Greek mathematician Archimedes (ca. 287−212; BCE) was particularly inventive, using polygons inscribed within circles to approximate the area of the circle as the number of sides of the polygon increased. He never came up with the idea of a limit, but we can use this idea to see what his geometric constructions could have predicted about the limit.
> We can estimate the area of a circle by computing the area of an inscribed regular polygon. Think of the regular polygon as being made up of *n* triangles. By taking the limit as the vertex angle of these triangles goes to zero, you can obtain the area of the circle. To see this, carry out the following steps:
> 1. Express the height *h* and the base *b* of the isosceles triangle in Figure 2.30 in terms of $theta$ and *r*.
>   images/CNX_Calc_Figure_02_03_009.jpg
> 2. Using the expressions that you obtained in step 1, express the area of the isosceles triangle in terms of *θ* and *r*. (Substitute $(1\;\text{/}\;2)\;\sin  \;theta$ for $\sin  (theta\;\text{/}\;2)\;\cos  (theta\;\text{/}\;2)$ in your expression.)
> 3. If an *n*-sided regular polygon is inscribed in a circle of radius *r*, find a relationship between *θ* and *n*. Solve this for *n*. Keep in mind there are 2*π* radians in a circle. (Use radians, not degrees.)
> 4. Find an expression for the area of the *n*-sided polygon in terms of *r* and *θ*.
> 5. To find a formula for the area of the circle, find the limit of the expression in step 4 as *θ* goes to zero. (*Hint:* $\lim_{theta\to 0}\frac{(\sin  \;theta)}{theta}=1\text{).}$
> The technique of estimating areas of regions by using polygons is revisited in Introduction to Integration.

### Key Concepts

- The limit laws allow us to evaluate limits of functions without having to go through step-by-step processes each time.
- For polynomials and rational functions, $\lim_{x\to a}f(x)=f(a).$
- You can evaluate the limit of a function by factoring and canceling, by multiplying by a conjugate, or by simplifying a complex fraction.
- The squeeze theorem allows you to find the limit of a function if the function is always greater than one function and less than another function with limits that are known.

### Key Equations

|  |  |
|---|---|
| **Basic Limit Results** | $\lim_{x\to a}x=a\;\lim_{x\to a}c=c$ |
| **Important Limits** | $\lim_{theta\to 0}\sin  \;theta=0$ $\lim_{theta\to 0}\cos  \;theta=1$ $\lim_{theta\to 0}\frac{\sin  \;theta}{theta}=1$ $\lim_{theta\to 0}\frac{1-\cos  \;theta}{theta}=0$ |

### Exercises

In the following exercises, use the limit laws to evaluate each limit. Justify each step by indicating the appropriate limit law(s).

**1.** $\lim_{x\to 0}(4{x}^{2}-2x+3)$

**Solution.** Use constant multiple law and difference law: $\lim_{x\to 0}(4{x}^{2}-2x+3)=4\lim_{x\to 0}{x}^{2}-2\lim_{x\to 0}x+\lim_{x\to 0}3=3$

**2.** $\lim_{x\to 1}\frac{{x}^{3}+3{x}^{2}+5}{4-7x}$

**3.** $\lim_{x\to -2}\sqrt{{x}^{2}-6x+3}$

**Solution.** Use root law: $\lim_{x\to -2}\sqrt{{x}^{2}-6x+3}=\sqrt{\lim_{x\to -2}({x}^{2}-6x+3)}=\sqrt{19}$

**4.** $\lim_{x\to -1}{(9x+1)}^{2}$

In the following exercises, use direct substitution to evaluate each limit.

**5.** $\lim_{x\to 7}{x}^{2}$

**Solution.** 49

**6.** $\lim_{x\to -2}(4{x}^{2}-1)$

**7.** $\lim_{x\to 0}\frac{1}{1+\sin  \;x}$

**Solution.** 1

**8.** $\lim_{x\to 2}{e}^{2x-{x}^{2}}$

**9.** $\lim_{x\to 1}\frac{2-7x}{x+6}$

**Solution.** $-\frac{5}{7}$

**10.** $\lim_{x\to 3}\ln  {e}^{3x}$

In the following exercises, use direct substitution to show that each limit leads to the indeterminate form $0\text{/}0.$ Then, evaluate the limit.

**11.** $\lim_{x\to 4}\frac{{x}^{2}-16}{x-4}$

**Solution.** $\lim_{x\to 4}\frac{{x}^{2}-16}{x-4}=\frac{16-16}{4-4}=\frac{0}{0};$ then, $\lim_{x\to 4}\frac{{x}^{2}-16}{x-4}=\lim_{x\to 4}\frac{(x+4)(x-4)}{x-4}=8$

**12.** $\lim_{x\to 2}\frac{x-2}{{x}^{2}-2x}$

**13.** $\lim_{x\to 6}\frac{3x-18}{2x-12}$

**Solution.** $\lim_{x\to 6}\frac{3x-18}{2x-12}=\frac{18-18}{12-12}=\frac{0}{0};$ then, $\lim_{x\to 6}\frac{3x-18}{2x-12}=\lim_{x\to 6}\frac{3(x-6)}{2(x-6)}=\frac{3}{2}$

**14.** $\lim_{h\to 0}\frac{{(1+h)}^{2}-1}{h}$

**15.** $\lim_{t\to 9}\frac{t-9}{\sqrt{t}-3}$

**Solution.** $\lim_{x\to 9}\frac{t-9}{\sqrt{t}-3}=\frac{9-9}{3-3}=\frac{0}{0};$ then, $\lim_{t\to 9}\frac{t-9}{\sqrt{t}-3}=\lim_{t\to 9}\frac{t-9}{\sqrt{t}-3}\frac{\sqrt{t}+3}{\sqrt{t}+3}=\lim_{t\to 9}(\sqrt{t}+3)=6$

**16.** $\lim_{h\to 0}\frac{\frac{1}{a+h}-\frac{1}{a}}{h},$ where *a* is a non-zero real-valued constant

**17.** $\lim_{theta\to pi}\frac{\sin  \;theta}{\tan  \;theta}$

**Solution.** $\lim_{theta\to pi}\frac{\sin  \;theta}{\tan  \;theta}=\frac{\sin  \;pi}{\tan  \;pi}=\frac{0}{0};$ then, $\lim_{theta\to pi}\frac{\sin  \;theta}{\tan  \;theta}=\lim_{theta\to pi}\frac{\sin  \;theta}{\frac{\sin  \;theta}{\cos  \;theta}}=\lim_{theta\to pi}\cos  \;theta=-1$

**18.** $\lim_{x\to 1}\frac{{x}^{3}-1}{{x}^{2}-1}$

**19.** $\lim_{x\to 1\text{/}2}\frac{2{x}^{2}+3x-2}{2x-1}$

**Solution.** $\lim_{x\to 1\text{/}2}\frac{2{x}^{2}+3x-2}{2x-1}=\frac{\frac{1}{2}+\frac{3}{2}-2}{1-1}=\frac{0}{0};$ then, $\lim_{x\to 1\text{/}2}\frac{2{x}^{2}+3x-2}{2x-1}=\lim_{x\to 1\text{/}2}\frac{(2x-1)(x+2)}{2x-1}=\frac{5}{2}$

**20.** $\lim_{x\to -3}\frac{\sqrt{x+4}-1}{x+3}$

In the following exercises, use direct substitution to obtain an undefined expression. Then, use the method of Example 2.23 to simplify the function to help determine the limit.

**21.** $\lim_{x\to {-2}^{-}}\frac{2{x}^{2}+7x-4}{{x}^{2}+x-2}$

**Solution.** −∞

**22.** $\lim_{x\to {-2}^{+}}\frac{2{x}^{2}+7x-4}{{x}^{2}+x-2}$

**23.** $\lim_{x\to {1}^{-}}\frac{2{x}^{2}+7x-4}{{x}^{2}+x-2}$

**Solution.** −∞

**24.** $\lim_{x\to {1}^{+}}\frac{2{x}^{2}+7x-4}{{x}^{2}+x-2}$

In the following exercises, assume that $\lim_{x\to 6}f(x)=4,\lim_{x\to 6}g(x)=9,$ and $\lim_{x\to 6}h(x)=6.$ Use these three facts and the limit laws to evaluate each limit.

**25.** $\lim_{x\to 6}2f(x)g(x)$

**Solution.** $\lim_{x\to 6}2f(x)g(x)=2\lim_{x\to 6}f(x)\lim_{x\to 6}g(x)=72$

**26.** $\lim_{x\to 6}\frac{g(x)-1}{f(x)}$

**27.** $\lim_{x\to 6}(f(x)+\frac{1}{3}g(x))$

**Solution.** $\lim_{x\to 6}(f(x)+\frac{1}{3}g(x))=\lim_{x\to 6}f(x)+\frac{1}{3}\lim_{x\to 6}g(x)=7$

**28.** $\lim_{x\to 6}\frac{{(h(x))}^{3}}{2}$

**29.** $\lim_{x\to 6}\sqrt{g(x)-f(x)}$

**Solution.** $\lim_{x\to 6}\sqrt{g(x)-f(x)}=\sqrt{\lim_{x\to 6}g(x)-\lim_{x\to 6}f(x)}=\sqrt{5}$

**30.** $\lim_{x\to 6}x\cdot  h(x)$

**31.** $\lim_{x\to 6}[(x+1)\cdot  f(x)]$

**Solution.** $\lim_{x\to 6}[(x+1)f(x)]=(\lim_{x\to 6}(x+1))(\lim_{x\to 6}f(x))=28$

**32.** $\lim_{x\to 6}(f(x)\cdot  g(x)-h(x))$

**[T]** In the following exercises, use a calculator to draw the graph of each piecewise-defined function and study the graph to evaluate the given limits.

**33.** $f(x)=\begin{cases}{x}^{2}, & x\le 3\\x+4, & x>3\end{cases}$

1. $\lim_{x\to {3}^{-}}f(x)$
2. $\lim_{x\to {3}^{+}}f(x)$

**Solution.**

![The graph of a piecewise function with two segments. The first is the parabola x^2, which exists for x<=3. The vertex is at the origin, it opens upward, and there is a closed circle at the endpoint (3,9). The second segment is the line x+4, which is a linear function existing for x > 3. There is an open circle at (3, 7), and the slope is 1.](images/CNX_Calc_Figure_02_03_202.jpg)

a. 9; b. 7

**34.** $g(x)=\begin{cases}{x}^{3}-1, & x\le 0\\1, & x>0\end{cases}$

1. $\lim_{x\to {0}^{-}}g(x)$
2. $\lim_{x\to {0}^{+}}g(x)$

**35.** $h(x)=\begin{cases}{x}^{2}-2x+1, & x<2\\3-x, & x\ge 2\end{cases}$

1. $\lim_{x\to {2}^{-}}h(x)$
2. $\lim_{x\to {2}^{+}}h(x)$

**Solution.**

![The graph of a piecewise function with two segments. The first segment is the parabola x^2 – 2x + 1, for x < 2. It opens upward and has a vertex at (1,0). The second segment is the line 3-x for x>= 2. It has a slope of -1 and an x intercept at (3,0).](images/CNX_Calc_Figure_02_03_204.jpg)

a. 1; b. 1

In the following exercises, use the following graphs and the limit laws to evaluate each limit.

![Two graphs of piecewise functions. The upper is f(x), which has two linear segments. The first is a line with negative slope existing for x < -3. It goes toward the point (-3,0) at x= -3. The next has increasing slope and goes to the point (-3,-2) at x=-3. It exists for x > -3. Other key points are (0, 1), (-5,2), (1,2), (-7, 4), and (-9,6). The lower piecewise function has a linear segment and a curved segment. The linear segment exists for x < -3 and has decreasing slope. It goes to (-3,-2) at x=-3. The curved segment appears to be the right half of a downward opening parabola. It goes to the vertex point (-3,2) at x=-3. It crosses the y axis a little below y=-2. Other key points are (0, -7/3), (-5,0), (1,-5), (-7, 2), and (-9, 4).](images/CNX_Calc_Figure_02_03_201.jpg)

**36.** $\lim_{x\to {-3}^{+}}(f(x)+g(x))$

**37.** $\lim_{x\to {-3}^{-}}(f(x)-3g(x))$

**Solution.** $\lim_{x\to {-3}^{-}}(f(x)-3g(x))=\lim_{x\to {-3}^{-}}f(x)-3\lim_{x\to {-3}^{-}}g(x)=0+6=6$

**38.** $\lim_{x\to 0}\frac{f(x)g(x)}{3}$

**39.** $\lim_{x\to -5}\frac{2+g(x)}{f(x)}$

**Solution.** $\lim_{x\to -5}\frac{2+g(x)}{f(x)}=\frac{2+(\lim_{x\to -5}g(x))}{\lim_{x\to -5}f(x)}=\frac{2+0}{2}=1$

**40.** $\lim_{x\to 1}{(f(x))}^{2}$

**41.** $\lim_{x\to 1}\sqrt[3]{f(x)-g(x)}$

**Solution.** $\lim_{x\to 1}\sqrt[3]{f(x)-g(x)}=\sqrt[3]{\lim_{x\to 1}f(x)-\lim_{x\to 1}g(x)}=\sqrt[3]{2+5}=\sqrt[3]{7}$

**42.** $\lim_{x\to -7}(x\cdot  g(x))$

**43.** $\lim_{x\to -9}[x\cdot  f(x)+2\cdot  g(x)]$

**Solution.** $\lim_{x\to -9}(xf(x)+2g(x))=(\lim_{x\to -9}x)(\lim_{x\to -9}f(x))+2\lim_{x\to -9}(g(x))=(-9)(6)+2(4)=-46$

For the following problems, evaluate the limit using the squeeze theorem. Use a calculator to graph the functions $f(x),g(x),$ and $h(x)$ when possible.

**44.** **[T]** True or False? If $2x-1\le g(x)\le {x}^{2}-2x+3,$ then $\lim_{x\to 2}g(x)=0.$

**45.** **[T]** $\lim_{theta\to 0}{theta}^{2}\cos  \;(\frac{1}{theta})$

**Solution.** The limit is zero.

![The graph of three functions over the domain (-1,1), colored red, green, and blue as follows: red: theta^2, green: theta^2 * cos (1/theta), and blue: - (theta^2). The red and blue functions open upwards and downwards respectively as parabolas with vertices at the origin. The green function is trapped between the two.](images/CNX_Calc_Figure_02_03_206.jpg)

**46.** $\lim_{x\to 0}f(x),$ where $f(x)=\begin{cases}0, & x\;\text{rational}\\{x}^{2}, & x\;\text{irrational}\end{cases}$

**47.** **[T]** In physics, the magnitude of an electric field generated by a point charge at a distance *r* in vacuum is governed by Coulomb’s law: $E(r)=\frac{q}{4pi{epsilon}_{0}{r}^{2}},$ where *E* represents the magnitude of the electric field, *q* is the charge of the particle, *r* is the distance between the particle and where the strength of the field is measured, and $\frac{1}{4pi{epsilon}_{0}}$ is Coulomb’s constant: $8.988\;\times \;{10}^{9}\;\text{N}\cdot  {\text{m}}^{2}\text{/}{\text{C}}^{2}.$

1. Use a graphing calculator to graph $E(r)$ given that the charge of the particle is $q={10}^{-10}.$
2. Evaluate $\lim_{r\to {0}^{+}}E(r).$ What is the physical meaning of this quantity? Is it physically relevant? Why are you evaluating from the right?

**Solution.** a.

![A graph of a function with two curves. The first is in quadrant two and curves asymptotically to infinity along the y axis and to 0 along the x axis as x goes to negative infinity. The second is in quadrant one and curves asymptotically to infinity along the y axis and to 0 along the x axis as x goes to infinity.](images/CNX_Calc_Figure_02_03_207.jpg)

b. ∞. The magnitude of the electric field as you approach the particle *q* becomes infinite. It does not make physical sense to evaluate negative distance.

**48.** **[T]** The density of an object is given by its mass divided by its volume: $rho=m\text{/}V.$

1. Use a calculator to plot the volume as a function of density $(V=m\text{/}rho),$ assuming you are examining something of mass 8 kg ($m=8\text{).}$
2. Evaluate $\lim_{rho\to {0}^{+}}V(rho)$ and explain the physical meaning.

### Key Terms

- **constant multiple law for limits** — the limit law $\lim_{x\to a}cf(x)=c\cdot  \lim_{x\to a}f(x)=cL$
- **difference law for limits** — the limit law $\lim_{x\to a}(f(x)-g(x))=\lim_{x\to a}f(x)-\lim_{x\to a}g(x)=L-M$
- **limit laws** — the individual properties of limits; for each of the individual laws, let $f(x)$ and $g(x)$ be defined for all $x\ne a$ over some open interval containing *a*; assume that *L* and *M* are real numbers so that $\lim_{x\to a}f(x)=L$ and $\lim_{x\to a}g(x)=M;$ let *c* be a constant
- **power law for limits** — the limit law $\lim_{x\to a}{(f(x))}^{n}={(\lim_{x\to a}f(x))}^{n}={L}^{n}$ for every positive integer *n*
- **product law for limits** — the limit law $\lim_{x\to a}(f(x)\cdot  g(x))=\lim_{x\to a}f(x)\cdot  \lim_{x\to a}g(x)=L\cdot  M$
- **quotient law for limits** — the limit law $\lim_{x\to a}\frac{f(x)}{g(x)}=\frac{\lim_{x\to a}f(x)}{\lim_{x\to a}g(x)}=\frac{L}{M}$ for $M\ne 0$
- **root law for limits** — the limit law $\lim_{x\to a}\sqrt[n]{f(x)}=\sqrt[n]{\lim_{x\to a}f(x)}=\sqrt[n]{L}$ for all *L* if *n* is odd and for $L\ge 0$ if *n* is even
- **squeeze theorem** — states that if $f(x)\le g(x)\le h(x)$ for all $x\ne a$ over an open interval containing *a* and $\lim_{x\to a}f(x)=L=\lim_{x\to a}h(x)$ where *L* is a real number, then $\lim_{x\to a}g(x)=L$
- **sum law for limits** — The limit law $\lim_{x\to a}(f(x)+g(x))=\lim_{x\to a}f(x)+\lim_{x\to a}g(x)=L+M$


## 2.4. Continuity


**Learning Objectives.**

- Explain the three conditions for continuity at a point.
- Describe three kinds of discontinuities.
- Define continuity on an interval.
- State the theorem for limits of composite functions.
- Provide an example of the intermediate value theorem.

Many functions have the property that their graphs can be traced with a pencil without lifting the pencil from the page. Such functions are called *continuous*. Other functions have points at which a break in the graph occurs, but satisfy this property over intervals contained in their domains. They are continuous on these intervals and are said to have a *discontinuity at a point* where a break occurs.

We begin our investigation of continuity by exploring what it means for a function to have *continuity at a point*. Intuitively, a function is continuous at a particular point if there is no break in its graph at that point.

### Continuity at a Point

Before we look at a formal definition of what it means for a function to be continuous at a point, let’s consider various functions that fail to meet our intuitive notion of what it means to be continuous at a point. We then create a list of conditions that prevent such failures.

Our first function of interest is shown in Figure 2.31. We see that the graph of $f(x)$ has a hole at *a*. In fact, $f(a)$ is undefined. At the very least, for $f(x)$ to be continuous at *a*, we need the following condition:

$$\text{i.}\;f(a)\;\text{is defined.}$$

![The function $f(x)$ is not continuous at *a* because $f(a)$ is undefined.](images/CNX_Calc_Figure_02_04_001.jpg)

However, as we see in Figure 2.32, this condition alone is insufficient to guarantee continuity at the point *a*. Although $f(a)$ is defined, the function has a gap at *a*. In this example, the gap exists because $\lim_{x\to a}f(x)$ does not exist. We must add another condition for continuity at *a*—namely,

$$\text{ii.}\;\lim_{x\to a}f(x)\;\text{exists.}$$

![The function $f(x)$ is not continuous at *a* because $\lim_{x\to a}f(x)$ does not exist.](images/CNX_Calc_Figure_02_04_002.jpg)

However, as we see in Figure 2.33, these two conditions by themselves do not guarantee continuity at a point. The function in this figure satisfies both of our first two conditions, but is still not continuous at *a*. We must add a third condition to our list:

$$\text{iii.}\;\lim_{x\to a}f(x)=f(a).$$

![The function $f(x)$ is not continuous at *a* because $\lim_{x\to a}f(x)\ne f(a).$](images/CNX_Calc_Figure_02_04_003.jpg)

Now we put our list of conditions together and form a definition of continuity at a point.

> **Definition.** A function $f(x)$ is *continuous at a point* *a* if and only if the following three conditions are satisfied:
> 1. $f(a)$ is defined
> 2. $\lim_{x\to a}f(x)$ exists
> 3. $\lim_{x\to a}f(x)=f(a)$
> A function is *discontinuous at a point* *a* if it fails to be continuous at *a*.

The following procedure can be used to analyze the continuity of a function at a point using this definition.

> **Determining Continuity at a Point.**
> 1. Check to see if $f(a)$ is defined. If $f(a)$ is undefined, we need go no further. The function is not continuous at *a*. If $f(a)$ is defined, continue to step 2.
> 2. Compute $\lim_{x\to a}f(x).$ In some cases, we may need to do this by first computing $\lim_{x\to {a}^{-}}f(x)$ and $\lim_{x\to {a}^{+}}f(x).$ If $\lim_{x\to a}f(x)$ does not exist (that is, it is not a real number), then the function is not continuous at *a* and the problem is solved. If $\lim_{x\to a}f(x)$ exists, then continue to step 3.
> 3. Compare $f(a)$ and $\lim_{x\to a}f(x).$ If $\lim_{x\to a}f(x)\ne f(a),$ then the function is not continuous at *a*. If $\lim_{x\to a}f(x)=f(a),$ then the function is continuous at *a*.

The next three examples demonstrate how to apply this definition to determine whether a function is continuous at a given point. These examples illustrate situations in which each of the conditions for continuity in the definition succeed or fail.

**Example 2.26.** *Determining Continuity at a Point, Condition 1.* Using the definition, determine whether the function $f(x)=\frac{{x}^{2}-4}{x-2}$ is continuous at $x=2.$ Justify the conclusion.

**Solution.** Let’s begin by trying to calculate $f(2).$ We can see that $f(2)=0\text{/}0,$ which is undefined. Therefore, $f(x)=\frac{{x}^{2}-4}{x-2}$ is discontinuous at 2 because $f(2)$ is undefined. The graph of $f(x)$ is shown in Figure 2.34.

![The function $f(x)$ is discontinuous at 2 because $f(2)$ is undefined.](images/CNX_Calc_Figure_02_04_004.jpg)

**Example 2.27.** *Determining Continuity at a Point, Condition 2.* Using the definition, determine whether the function $f(x)=\begin{cases}-{x}^{2}+4 & \text{if}\;x\le 3\\4x-8 & \text{if}\;x>3\end{cases}$ is continuous at $x=3.$ Justify the conclusion.

**Solution.** Let’s begin by trying to calculate $f(3).$

$$f(3)=-({3}^{2})+4=-5.$$

Thus, $f(3)$ is defined. Next, we calculate $\lim_{x\to 3}f(x).$ To do this, we must compute $\lim_{x\to {3}^{-}}f(x)$ and $\lim_{x\to {3}^{+}}f(x)\text{:}$

$$\lim_{x\to {3}^{-}}f(x)=-({3}^{2})+4=-5$$

and

$$\lim_{x\to {3}^{+}}f(x)=4(3)-8=4.$$

Therefore, $\lim_{x\to 3}f(x)$ does not exist. Thus, $f(x)$ is not continuous at 3. The graph of $f(x)$ is shown in Figure 2.35.

![The function $f(x)$ is not continuous at 3 because $\lim_{x\to 3}f(x)$ does not exist.](images/CNX_Calc_Figure_02_04_005.jpg)

**Example 2.28.** *Determining Continuity at a Point, Condition 3.* Using the definition, determine whether the function $f(x)=\begin{cases}\frac{\sin  \;x}{x} & \text{if}\;x\ne 0\\1 & \text{if}\;x=0\end{cases}$ is continuous at $x=0.$

**Solution.** First, observe that

$$f(0)=1.$$

Next,

$$\lim_{x\to 0}f(x)=\lim_{x\to 0}\frac{\sin  \;x}{x}=1.$$

Last, compare $f(0)$ and $\lim_{x\to 0}f(x).$ We see that

$$f(0)=1=\lim_{x\to 0}f(x).$$

Since all three of the conditions in the definition of continuity are satisfied, $f(x)$ is continuous at $x=0.$

**Checkpoint 2.21.** Using the definition, determine whether the function $f(x)=\begin{cases}2x+1 & \text{if}\;x<1\\2 & \text{if}\;x=1\\-x+4 & \text{if}\;x>1\end{cases}$ is continuous at $x=1.$ If the function is not continuous at 1, indicate the condition for continuity at a point that fails to hold.

**Solution.** *f* is not continuous at 1 because $f(1)=2\ne 3=\lim_{x\to 1}f(x).$

**Hint.** Check each condition of the definition.

By applying the definition of continuity and previously established theorems concerning the evaluation of limits, we can state the following theorem.

> **Continuity of Polynomials and Rational Functions.** Polynomials and rational functions are continuous at every point in their domains.

#### Proof

Previously, we showed that if $p(x)$ and $q(x)$ are polynomials, $\lim_{x\to a}p(x)=p(a)$ for every polynomial $p(x)$ and $\lim_{x\to a}\frac{p(x)}{q(x)}=\frac{p(a)}{q(a)}$ as long as $q(a)\ne 0.$ Therefore, polynomials and rational functions are continuous on their domains.

□

We now apply Section 5.5 to determine the points at which a given rational function is continuous.

**Example 2.29.** *Continuity of a Rational Function.* For what values of *x* is $f(x)=\frac{x+1}{x-5}$ continuous?

**Solution.** The rational function $f(x)=\frac{x+1}{x-5}$ is continuous for every value of *x* except $x=5.$

**Checkpoint 2.22.** For what values of *x* is $f(x)=3{x}^{4}-4{x}^{2}$ continuous?

**Solution.** $f(x)$ is continuous at every real number.

**Hint.** Use Section 5.5

### Types of Discontinuities

As we have seen in Example 2.26 and Example 2.27, discontinuities take on several different appearances. We classify the types of discontinuities we have seen thus far as removable discontinuities, infinite discontinuities, or jump discontinuities. Intuitively, a *removable discontinuity* is a discontinuity for which there is a hole in the graph, a *jump discontinuity* is a noninfinite discontinuity for which the sections of the function do not meet up, and an *infinite discontinuity* is a discontinuity located at a vertical asymptote. Figure 2.36 illustrates the differences in these types of discontinuities. Although these terms provide a handy way of describing three common types of discontinuities, keep in mind that not all discontinuities fit neatly into these categories.

![Discontinuities are classified as (a) removable, (b) jump, or (c) infinite.](images/CNX_Calc_Figure_02_04_006.jpg)

These three discontinuities are formally defined as follows:

> **Definition.** If $f(x)$ is discontinuous at *a*, then
> 1. $f$ has a **removable discontinuity** at *a* if $\lim_{x\to a}f(x)$ exists. (Note: When we state that $\lim_{x\to a}f(x)$ exists, we mean that $\lim_{x\to a}f(x)=L,$ where *L* is a real number.)
> 2. $f$ has a **jump discontinuity** at *a* if $\lim_{x\to {a}^{-}}f(x)$ and $\lim_{x\to {a}^{+}}f(x)$ both exist, but $\lim_{x\to {a}^{-}}f(x)\ne \lim_{x\to {a}^{+}}f(x).$ (Note: When we state that $\lim_{x\to {a}^{-}}f(x)$ and $\lim_{x\to {a}^{+}}f(x)$ both exist, we mean that both are real-valued and that neither take on the values ±∞.)
> 3. $f$ has an **infinite discontinuity** at *a* if $\lim_{x\to {a}^{-}}f(x)=\pm \infty$ and/or $\lim_{x\to {a}^{+}}f(x)=\pm \infty .$

**Example 2.30.** *Classifying a Discontinuity.* In Example 2.26, we showed that $f(x)=\frac{{x}^{2}-4}{x-2}$ is discontinuous at $x=2.$ Classify this discontinuity as removable, jump, or infinite.

**Solution.** To classify the discontinuity at 2 we must evaluate $\lim_{x\to 2}f(x)\text{:}$

$$\begin{matrix}\lim_{x\to 2}f(x) & =\lim_{x\to 2}\frac{{x}^{2}-4}{x-2}\\ & =\lim_{x\to 2}\frac{(x-2)(x+2)}{x-2}\\ & =\lim_{x\to 2}(x+2)\\ & =4.\end{matrix}$$

Since *f* is discontinuous at 2 and $\lim_{x\to 2}f(x)$ exists, *f* has a removable discontinuity at $x=2.$

**Example 2.31.** *Classifying a Discontinuity.* In Example 2.27, we showed that $f(x)=\begin{cases}-{x}^{2}+4 & \text{if}\;x\le 3\\4x-8 & \text{if}\;x>3\end{cases}$ is discontinuous at $x=3.$ Classify this discontinuity as removable, jump, or infinite.

**Solution.** Earlier, we showed that *f* is discontinuous at 3 because $\lim_{x\to 3}f(x)$ does not exist. However, since $\lim_{x\to {3}^{-}}f(x)=-5$ and $\lim_{x\to {3}^{+}}f(x)=4$ both exist, we conclude that the function has a jump discontinuity at 3.

**Example 2.32.** *Classifying a Discontinuity.* Determine whether $f(x)=\frac{x+2}{x+1}$ is continuous at −1. If the function is discontinuous at −1, classify the discontinuity as removable, jump, or infinite.

**Solution.** The function value $f(-1)$ is undefined. Therefore, the function is not continuous at −1. To determine the type of discontinuity, we must determine the limit at −1. We see that $\lim_{x\to {-1}^{-}}\frac{x+2}{x+1}=-\infty$ and $\lim_{x\to {-1}^{+}}\frac{x+2}{x+1}=\text{+}\infty .$ Therefore, the function has an infinite discontinuity at −1.

**Checkpoint 2.23.** For $f(x)=\begin{cases}{x}^{2} & \text{if}\;x\ne 1\\3 & \text{if}\;x=1\end{cases},$ decide whether *f* is continuous at 1. If *f* is not continuous at 1, classify the discontinuity as removable, jump, or infinite.

**Solution.** Discontinuous at 1; removable

**Hint.** Follow the steps in Section 2.4. If the function is discontinuous at 1, look at $\lim_{x\to 1}f(x)$ and use the definition to determine the type of discontinuity.

### Continuity over an Interval

Now that we have explored the concept of continuity at a point, we extend that idea to *continuity over an interval*. As we develop this idea for different types of intervals, it may be useful to keep in mind the intuitive idea that a function is continuous over an interval if we can use a pencil to trace the function between any two points in the interval without lifting the pencil from the paper. In preparation for defining continuity on an interval, we begin by looking at the definition of what it means for a function to be continuous from the right at a point and continuous from the left at a point.

> **Continuity from the Right and from the Left.** A function $f(x)$ is said to be *continuous from the right* at *a* if $\lim_{x\to {a}^{+}}f(x)=f(a).$
> A function $f(x)$ is said to be *continuous from the left* at *a* if $\lim_{x\to {a}^{-}}f(x)=f(a).$

A function is continuous over an open interval if it is continuous at every point in the interval. A function $f(x)$ is continuous over a closed interval of the form $[a,b]$ if it is continuous at every point in $(a,b)$ and is continuous from the right at *a* and is continuous from the left at *b*. Analogously, a function $f(x)$ is continuous over an interval of the form $(a,b]$ if it is continuous over $(a,b)$ and is continuous from the left at *b*. Continuity over other types of intervals are defined in a similar fashion.

Requiring that $\lim_{x\to {a}^{+}}f(x)=f(a)$ and $\lim_{x\to {b}^{-}}f(x)=f(b)$ ensures that we can trace the graph of the function from the point $(a,f(a))$ to the point $(b,f(b))$ without lifting the pencil. If, for example, $\lim_{x\to {a}^{+}}f(x)\ne f(a),$ we would need to lift our pencil to jump from $f(a)$ to the graph of the rest of the function over $(a,b].$

**Example 2.33.** *Continuity on an Interval.* State the interval(s) over which the function $f(x)=\frac{x-1}{{x}^{2}+2x}$ is continuous.

**Solution.** Since $f(x)=\frac{x-1}{{x}^{2}+2x}$ is a rational function, it is continuous at every point in its domain. The domain of $f(x)$ is the set $(-\infty ,-2)\cup (-2,0)\cup (0,\text{+}\infty ).$ Thus, $f(x)$ is continuous over each of the intervals $(-\infty ,-2),(-2,0),$ and $(0,\text{+}\infty ).$

**Example 2.34.** *Continuity over an Interval.* State the interval(s) over which the function $f(x)=\sqrt{4-{x}^{2}}$ is continuous.

**Solution.** From the limit laws, we know that $\lim_{x\to a}\sqrt[]{4-{x}^{2}}=\sqrt{4-{a}^{2}}$ for all values of *a* in $(-2,2).$ We also know that $\lim_{x\to {-2}^{+}}\sqrt{4-{x}^{2}}=0$ exists and $\lim_{x\to {2}^{-}}\sqrt{4-{x}^{2}}=0$ exists. Therefore, $f(x)$ is continuous over the interval $[-2,2].$

**Checkpoint 2.24.** State the interval(s) over which the function $f(x)=\sqrt{x+3}$ is continuous.

**Solution.** $[-3,\text{+}\infty )$

**Hint.** Use Example 2.34 as a guide for solving.

The Section 2.4 allows us to expand our ability to compute limits. In particular, this theorem ultimately allows us to demonstrate that trigonometric functions are continuous over their domains.

> **Composite Function Theorem.** If $f(x)$ is continuous at *L* and $\lim_{x\to a}\;g(x)=L,$ then
> $$\lim_{x\to a}\;f(g(x))=f(\lim_{x\to a}\;g(x))=f(L).$$

Before we move on to Example 2.35, recall that earlier, in the section on limit laws, we showed $\lim_{x\to 0}\;\cos  \;x=1=\cos  \;(0).$ Consequently, we know that $f(x)=\cos  \;x$ is continuous at 0. In Example 2.35 we see how to combine this result with the composite function theorem.

**Example 2.35.** *Limit of a Composite Cosine Function.* Evaluate $\lim_{x\to pi\text{/}2}\cos  \;(x-\frac{pi}{2}).$

**Solution.** The given function is a composite of $\cos  \;x$ and $x-\frac{pi}{2}.$ Since $\lim_{x\to pi\text{/}2}(x-\frac{pi}{2})=0$ and $\cos  \;x$ is continuous at 0, we may apply the composite function theorem. Thus,

$$\lim_{x\to pi\text{/}2}\cos  \;(x-\frac{pi}{2})=\cos  \;(\lim_{x\to pi\text{/}2}(x-\frac{pi}{2}))=\cos  \;(0)=1.$$

**Checkpoint 2.25.** Evaluate $\lim_{x\to pi}\sin  \;(x-pi).$

**Solution.** 0

**Hint.** $f(x)=\sin  \;x$ is continuous at 0. Use Example 2.35 as a guide.

The proof of the next theorem uses the composite function theorem as well as the continuity of $f(x)=\sin  \;x$ and $g(x)=\cos  \;x$ at the point 0 to show that trigonometric functions are continuous over their entire domains.

> **Continuity of Trigonometric Functions.** Trigonometric functions are continuous over their entire domains.

### Proof

We begin by demonstrating that $\cos  \;x$ is continuous at every real number. To do this, we must show that $\lim_{x\to a}\cos  \;x=\cos  \;a$ for all values of *a*.

$\begin{matrix}\lim_{x\to a}\cos  \;x & =\lim_{x\to a}\cos  \;((x-a)+a) &  &  & \text{rewrite}\;x=x-a+a\\ & =\lim_{x\to a}(\cos  \;(x-a)\;\cos  \;a-\sin  \;(x-a)\;\sin  \;a) &  &  & \text{apply the identity for the cosine of the sum of two angles}\\ & =\cos  \;(\lim_{x\to a}(x-a))\;\cos  \;a-\sin  \;(\lim_{x\to a}(x-a))\;\sin  \;a &  &  & \lim_{x\to a}(x-a)=0,\;\text{and}\;\sin  \;x\;\text{and}\;\cos  \;x\;\text{are continuous at 0}\\ & =\cos  \;(0)\;\cos  \;a-\sin  \;(0)\;\sin  \;a &  &  & \text{evaluate cos(0) and sin(0) and simplify}\\ & =1\cdot  \cos  \;a-0\cdot  \sin  \;a=\cos  \;a.\end{matrix}$

The proof that $\sin  \;x$ is continuous at every real number is analogous. Because the remaining trigonometric functions may be expressed in terms of $\sin  \;x$ and $\cos  \;x,$ their continuity follows from the quotient limit law.

□

As you can see, the composite function theorem is invaluable in demonstrating the continuity of trigonometric functions. As we continue our study of calculus, we revisit this theorem many times.

### The Intermediate Value Theorem

Functions that are continuous over intervals of the form $[a,b],$ where *a* and *b* are real numbers, exhibit many useful properties. Throughout our study of calculus, we will encounter many powerful theorems concerning such functions. The first of these theorems is the *Intermediate Value Theorem*.

> **The Intermediate Value Theorem.** Let *f* be continuous over a closed, bounded interval $[a,b].$ If *z* is any real number between $f(a)$ and $f(b),$ then there is a number *c* in $[a,b]$ satisfying $f(c)=z$ in Figure 2.37.
> ![There is a number $c\in (a,b)$ that satisfies $f(c)=z.$](images/CNX_Calc_Figure_02_04_007.jpg)

**Example 2.36.** *Application of the Intermediate Value Theorem.* Show that $f(x)=x-\cos  \;x$ has at least one zero.

**Solution.** Since $f(x)=x-\cos  \;x$ is continuous over $(-\infty ,\text{+}\infty ),$ it is continuous over any closed interval of the form $[a,b].$ If you can find an interval $[a,b]$ such that $f(a)$ and $f(b)$ have opposite signs, you can use the Intermediate Value Theorem to conclude there must be a real number *c* in $(a,b)$ that satisfies $f(c)=0.$ Note that

$$f(0)=0-\cos  \;(0)=-1<0$$

and

$$f(\frac{pi}{2})=\frac{pi}{2}-\cos  \frac{pi}{2}=\frac{pi}{2}>0.$$

Using the Intermediate Value Theorem, we can see that there must be a real number *c* in $[0,pi\text{/}2]$ that satisfies $f(c)=0.$ Therefore, $f(x)=x-\cos  \;x$ has at least one zero.

**Example 2.37.** *When Can You Apply the Intermediate Value Theorem?.* If $f(x)$ is continuous over $[0,2],f(0)>0$ and $f(2)>0,$ can we use the Intermediate Value Theorem to conclude that $f(x)$ has no zeros in the interval $[0,2\text{]?}$ Explain.

**Solution.** No. The Intermediate Value Theorem only allows us to conclude that we can find a value between $f(0)$ and $f(2);$ it doesn’t allow us to conclude that we can’t find other values. To see this more clearly, consider the function $f(x)={(x-1)}^{2}.$ It satisfies $f(0)=1>0,f(2)=1>0,$ and $f(1)=0.$

**Example 2.38.** *When Can You Apply the Intermediate Value Theorem?.* For $f(x)=1\text{/}x,f(-1)=-1<0$ and $f(1)=1>0.$ Can we conclude that $f(x)$ has a zero in the interval $[-1,1]?$

**Solution.** No. The function is not continuous over $[-1,1].$ The Intermediate Value Theorem does not apply here.

**Checkpoint 2.26.** Show that $f(x)={x}^{3}-{x}^{2}-3x+1$ has a zero over the interval $[0,1].$

**Solution.** $f(0)=1>0,f(1)=-2<0;f(x)$ is continuous over $[0,1].$ It must have a zero on this interval.

**Hint.** Find $f(0)$ and $f(1).$ Apply the Intermediate Value Theorem.

### Key Concepts

- For a function to be continuous at a point, it must be defined at that point, its limit must exist at the point, and the value of the function at that point must equal the value of the limit at that point.
- Discontinuities may be classified as removable, jump, or infinite.
- A function is continuous over an open interval if it is continuous at every point in the interval. It is continuous over a closed interval if it is continuous at every point in its interior and is continuous at its endpoints.
- The composite function theorem states: If $f(x)$ is continuous at *L* and $\lim_{x\to a}g(x)=L,$ then $\lim_{x\to a}f(g(x))=f(\lim_{x\to a}g(x))=f(L).$
- The Intermediate Value Theorem guarantees that if a function is continuous over a closed interval, then the function takes on every value between the values at its endpoints.

### Exercises

For the following exercises, determine the point(s), if any, at which each function is discontinuous. Classify any discontinuity as jump, removable, infinite, or other.

**1.** $f(x)=\frac{1}{\sqrt{x}}$

**Solution.** The function is defined for all *x* in the interval $(0,\infty ).$

**2.** $f(x)=\frac{2}{{x}^{2}+1}$

**3.** $f(x)=\frac{x}{{x}^{2}-x}$

**Solution.** Removable discontinuity at $x=0;$ infinite discontinuity at $x=1$

**4.** $g(t)={t}^{-1}+1$

**5.** $f(x)=\frac{5}{{e}^{x}-2}$

**Solution.** Infinite discontinuity at $x=\ln  \;2$

**6.** $f(x)=\frac{|x-2|}{x-2}$

**7.** $H(x)=\tan  \;2x$

**Solution.** Infinite discontinuities at $x=\frac{(2k+1)pi}{4},$ for $k=0,\pm 1,\pm 2,\pm 3\text{,}\dots$

**8.** $f(t)=\frac{t+3}{{t}^{2}+5t+6}$

For the following exercises, decide if the function continuous at the given point. If it is discontinuous, what type of discontinuity is it?

**9.** $f(x)=\frac{2{x}^{2}-5x+3}{x-1}$ at $x=1$

**Solution.** No. It is a removable discontinuity.

**10.** $h(theta)=\frac{\sin  \;theta-\cos  \;theta}{\tan  \;theta}$ at $theta=pi$

**11.** $g(u)=\begin{cases}\frac{6{u}^{2}+u-2}{2u-1} & \text{if}\;u\ne \frac{1}{2}\\\frac{7}{2} & \text{if}\;u=\frac{1}{2}\end{cases},$ at $u=\frac{1}{2}$

**Solution.** Yes. It is continuous.

**12.** $f(y)=\frac{\sin  \;(piy)}{\tan  \;(piy)},$ at $y=1$

**13.** $f(x)=\begin{cases}{x}^{2}-{e}^{x} & \text{if}\;x<0\\x-1 & \text{if}\;x\ge 0\end{cases},$ at $x=0$

**Solution.** Yes. It is continuous.

**14.** $f(x)=\begin{cases}x\;\sin  \;(x)\;\text{if}\;x\le pi\\x\;\tan  \;(x)\;\text{if}\;x>pi\end{cases},$ at $x=pi$

In the following exercises, find the value(s) of *k* that makes each function continuous over the given interval.

**15.** $f(x)=\begin{cases}3x+2, & x<k\\2x-3, & k\le x\le 8\end{cases}$

**Solution.** $k=-5$

**16.** $f(theta)=\begin{cases}\sin  \;theta, & 0\le theta<\frac{pi}{2}\\\cos  \;(theta+k), & \frac{pi}{2}\le theta\le pi\end{cases}$

**17.** $f(x)=\begin{cases}\frac{{x}^{2}+3x+2}{x+2}, & x\ne -2\\k, & x=-2\end{cases}$

**Solution.** $k=-1$

**18.** $f(x)=\begin{cases}{e}^{kx}, & 0\le x<4\\x+3, & 4\le x\le 8\end{cases}$

**19.** $f(x)=\begin{cases}\sqrt{kx}, & 0\le x\le 3\\x+1, & 3<x\le 10\end{cases}$

**Solution.** $k=\frac{16}{3}$

In the following exercises, use the Intermediate Value Theorem (IVT).

**20.** Let $h(x)=\begin{cases}3{x}^{2}-4, & x\le 2\\5+4x, & x>2\end{cases}$ Over the interval $[0,4],$ there is no value of *x* such that $h(x)=10,$ although $h(0)<10$ and $h(4)>10.$ Explain why this does not contradict the IVT.

**21.** A particle moving along a line has at each time *t* a position function $s(t),$ which is continuous. Assume $s(2)=5$ and $s(5)=2.$ Another particle moves such that its position is given by $h(t)=s(t)-t.$ Explain why there must be a value *c* for $2<c<5$ such that $h(c)=0.$

**Solution.** Since both *s* and $y=t$ are continuous everywhere, then $h(t)=s(t)-t$ is continuous everywhere and, in particular, it is continuous over the closed interval $[2,5].$ Also, $h(2)=3>0$ and $h(5)=-3<0.$ Therefore, by the IVT, there is a value $x=c$ such that $h(c)=0.$

**22.** **[T]** Use the statement “The cosine of *t* is equal to *t* cubed.”

1. Write a mathematical equation of the statement.
2. Prove that the equation in part a. has at least one real solution.
3. Use a calculator to find an interval of length 0.01 that contains a solution.

**23.** Apply the IVT to determine whether ${2}^{x}={x}^{3}$ has a solution in one of the intervals $[1.25,1.375]$ or $[1.375,1.5].$ Briefly explain your response for each interval.

**Solution.** The function $f(x)={2}^{x}-{x}^{3}$ is continuous over the interval $[1.25,1.375]$ and has opposite signs at the endpoints.

**24.** Consider the graph of the function $y=f(x)$ shown in the following graph.

![A diagram illustrating the intermediate value theorem. There is a generic continuous curved function shown over the interval (a,b). The points fa. and fb. are marked, and dotted lines are drawn from a, b, fa., and fb. to the points (a, fa.) and (b, fb.).  A third point, c, is plotted between a and b. Since the function is continuous, there is a value for fc. along the curve, and a line is drawn from c to (c, fc.) and from (c, fc.) to fc., which is labeled as z on the y axis.](images/CNX_Calc_Figure_02_04_201.jpg)

1. Find all values for which the function is discontinuous.
2. For each value in part a., state why the formal definition of continuity does not apply.
3. Classify each discontinuity as either jump, removable, or infinite.

**25.** Let $f(x)=\begin{cases}3x,x>1\\{x}^{3},x<1\end{cases}.$

1. Sketch the graph of *f*.
2. Is it possible to find a value *k* such that $f(1)=k,$ which makes $f(x)$ continuous for all real numbers? Briefly explain.

**Solution.** a.

![A graph of the given piecewise function containing two segments. The first, x^3, exists for x < 1 and ends with an open circle at (1,1). The second, 3x, exists for x > 1. It beings with an open circle at (1,3).](images/CNX_Calc_Figure_02_04_202.jpg)

b. It is not possible to redefine $f(1)$ since the discontinuity is a jump discontinuity.

**26.** Let $f(x)=\frac{{x}^{4}-1}{{x}^{2}-1}$ for $x\ne -1,1.$

1. Sketch the graph of *f*.
2. Is it possible to find values ${k}_{1}$ and ${k}_{2}$ such that $f(-1)={k}_{1}$ and $f(1)={k}_{2},$ and that makes $f(x)$ continuous for all real numbers? Briefly explain.

**27.** Sketch the graph of a function $y=f(x)$ with properties i. through vi.

1. The domain of *f* is $(-\infty ,\text{+}\infty ).$
2. *f* has an infinite discontinuity at $x=-6.$
3. $f(-6)=3$
4. $\lim_{x\to {-3}^{-}}f(x)=\lim_{x\to {-3}^{+}}f(x)=2$
5. $f(-3)=3$
6. *f* is left continuous but not right continuous at $x=3.$

**Solution.** Answers may vary; see the following example:

![A graph of a piecewise function with several segments. The first is an increasing line that exists for x < -8. It ends at an open circle at (-8,-8). The second is an increasing curve that exists from -8 <= x < -6. It begins with a closed circle at (-8, 0 ) and goes to infinity as x goes to -6 from the left. The third is a closed circle at the point (-6, 3). The fourth is a line that exists from -6 < x <= 3. It begins with an open circle at (-6, 2) and ends with a closed circle at (3,2). The fifth is an increasing line starting with an open circle at (3,3). It exists for x > 3.](images/CNX_Calc_Figure_02_04_207.jpg)

**28.** Sketch the graph of a function $y=f(x)$ with properties i. through iv.

1. The domain of *f* is $[0,5].$
2. $\lim_{x\to {1}^{+}}f(x)$ and $\lim_{x\to {1}^{-}}f(x)$ exist and are equal.
3. $f(x)$ is left continuous but not continuous at $x=2,$ and right continuous but not continuous at $x=3.$
4. $f(x)$ has a removable discontinuity at $x=1,$ a jump discontinuity at $x=2,$ and the following limits hold: $\lim_{x\to {3}^{-}}f(x)=-\infty$ and $\lim_{x\to {3}^{+}}f(x)=2.$

In the following exercises, suppose $y=f(x)$ is defined for all *x*. For each description, sketch a graph with the indicated property.

**29.** Discontinuous at $x=1$ with $\lim_{x\to -1}f(x)=-1$ and $\lim_{x\to 2}f(x)=4$

**Solution.** Answers may vary; see the following example:

![The graph of a piecewise function with two parts. The first part is an increasing curve that exists for x < 1. It ends at (1,1). The second part is an increasing line that exists for x > 1. It begins at (1,3).](images/CNX_Calc_Figure_02_04_205.jpg)

**30.** Discontinuous at $x=2$ but continuous elsewhere with $\lim_{x\to 0}f(x)=\frac{1}{2}$

Determine whether each of the given statements is true. Justify your response with an explanation or counterexample.

**31.** $f(t)=\frac{2}{{e}^{t}-{e}^{-t}}$ is continuous everywhere.

**Solution.** False. It is continuous over $(-\infty ,0)\cup (0,\infty ).$

**32.** If the left- and right-hand limits of $f(x)$ as $x\to a$ exist and are equal, then *f* cannot be discontinuous at $x=a.$

**33.** If a function is not continuous at a point, then it is not defined at that point.

**Solution.** False. Consider $f(x)=\begin{cases}x\;\text{if}\;x\ne 0\\4\;\text{if}\;x=0\end{cases}.$

**34.** According to the IVT, $\cos  \;x-\sin  \;x-x=2$ has a solution over the interval $[-1,1].$

**35.** If $f(x)$ is continuous such that $f(a)$ and $f(b)$ have opposite signs, then $f(x)=0$ has exactly one solution in $[a,b].$

**Solution.** False. IVT only says that there is at least one solution; it does not guarantee that there is exactly one. Consider $f(x)=\cos  \;(x)$ on $[-pi,2pi].$

**36.** The function $f(x)=\frac{{x}^{2}-4x+3}{{x}^{2}-1}$ is continuous over the interval $[0,3].$

**37.** If $f(x)$ is continuous everywhere and $f(a),f(b)>0,$ then there is no root of $f(x)$ in the interval $[a,b].$

**Solution.** False. The IVT does *not* work in reverse! Consider ${(x-1)}^{2}$ over the interval $[-2,2].$

**[T]** The following problems consider the scalar form of Coulomb’s law, which describes the electrostatic force between two point charges, such as electrons. It is given by the equation $F(r)={k}_{e}\frac{|{q}_{1}{q}_{2}|}{{r}^{2}},$ where ${k}_{e}$ is Coulomb’s constant, ${q}_{i}$ are the magnitudes of the charges of the two particles, and *r* is the distance between the two particles.

**38.** To simplify the calculation of a model with many interacting particles, after some threshold value $r=R,$ we approximate *F* as zero.

1. Explain the physical reasoning behind this assumption.
2. What is the force equation?
3. Evaluate the force *F* using both Coulomb’s law and our approximation, assuming two protons with a charge magnitude of $1.6022\;\times \;{10}^{-19}\;\text{coulombs (C)},$ and the Coulomb constant ${k}_{e}=8.988\;\times \;{10}^{9}{\text{Nm}}^{2}\text{/}{\text{C}}^{2}$ are 1 m apart. Also, assume $R<1\;\text{m}.$ How much inaccuracy does our approximation generate? Is our approximation reasonable?
4. Is there any finite value of *R* for which this system remains continuous at *R*?

**39.** Instead of making the force 0 at *R*, instead we let the force be 10−²⁰ for $r\ge R.$ Assume two protons, which have a magnitude of charge $1.6022\;\times \;{10}^{-19}\;\text{C},$ and the Coulomb constant ${k}_{e}=8.988\;\times \;{10}^{9}{\text{Nm}}^{2}\text{/}{\text{C}}^{2}.$ Is there a value *R* that can make this system continuous? If so, find it.

**Solution.** $R=0.0001519\;\text{m}$

Recall the discussion on spacecraft from the chapter opener. The following problems consider a rocket launch from Earth’s surface. The force of gravity on the rocket is given by $F(d)=-mk\text{/}{d}^{2},$ where *m* is the mass of the rocket, *d* is the distance of the rocket from the center of Earth, and *k* is a constant.

**40.** **[T]** Determine the value and units of *k* given that the mass of the rocket is 3 million kg. (*Hint*: The distance from the center of Earth to its surface is 6378 km.)

**41.** **[T]** After a certain distance *D* has passed, the gravitational effect of Earth becomes quite negligible, so we can approximate the force function by $F(d)=\begin{cases}-\frac{mk}{{d}^{2}} & \text{if}\;d<D\\10,000 & \text{if}\;d\ge D\end{cases}.$ Using the value of k found in the previous exercise, find the necessary condition *D* such that the force function remains continuous.

**Solution.** $D=345,826\;\text{km}$

**42.** As the rocket travels away from Earth’s surface, there is a distance *D* where the rocket sheds some of its mass, since it no longer needs the excess fuel storage. We can write this function as $F(d)=\begin{cases}-\frac{{m}_{1}k}{{d}^{2}}\;\text{if}\;d<D\\-\frac{{m}_{2}k}{{d}^{2}}\;\text{if}\;d\ge D\end{cases}.$ Is there a *D* value such that this function is continuous, assuming ${m}_{1}\ne {m}_{2}?$

Prove the following functions are continuous everywhere

**43.** $f(theta)=\sin  \;theta$

**Solution.** For all values of $a,f(a)$ is defined, $\lim_{theta\to a}f(theta)$ exists, and $\lim_{theta\to a}f(theta)=f(a).$ Therefore, $f(theta)$ is continuous everywhere.

**44.** $g(x)=|x|$

**45.** Where is $f(x)=\begin{cases}0\;\text{if}\;x\;\text{is irrational}\\1\;\text{if}\;x\;\text{is rational}\end{cases}$ continuous?

**Solution.** Nowhere

### Key Terms

- **continuity at a point** — A function $f(x)$ is continuous at a point *a* if and only if the following three conditions are satisfied: (1) $f(a)$ is defined, (2) $\lim_{x\to a}f(x)$ exists, and (3) $\lim_{x\to a}f(x)=f(a)$
- **continuity from the left** — A function is continuous from the left at *b* if $\lim_{x\to {b}^{-}}f(x)=f(b)$
- **continuity from the right** — A function is continuous from the right at *a* if $\lim_{x\to {a}^{+}}f(x)=f(a)$
- **continuity over an interval** — a function that can be traced with a pencil without lifting the pencil; a function is continuous over an open interval if it is continuous at every point in the interval; a function $f(x)$ is continuous over a closed interval of the form $[a,b]$ if it is continuous at every point in $(a,b),$ and it is continuous from the right at *a* and from the left at *b*
- **discontinuity at a point** — A function is discontinuous at a point or has a discontinuity at a point if it is not continuous at the point
- **infinite discontinuity** — An infinite discontinuity occurs at a point *a* if $\lim_{x\to {a}^{-}}f(x)=\pm \infty$ or $\lim_{x\to {a}^{+}}f(x)=\pm \infty$
- **Intermediate Value Theorem** — Let *f* be continuous over a closed bounded interval $[\text{a},\text{b}];$ if *z* is any real number between $f(a)$ and $f(b),$ then there is a number *c* in $[a,b]$ satisfying $f(c)=z$
- **jump discontinuity** — A jump discontinuity occurs at a point *a* if $\lim_{x\to {a}^{-}}f(x)$ and $\lim_{x\to {a}^{+}}f(x)$ both exist, but $\lim_{x\to {a}^{-}}f(x)\ne \lim_{x\to {a}^{+}}f(x)$
- **removable discontinuity** — A removable discontinuity occurs at a point *a* if $f(x)$ is discontinuous at *a*, but $\lim_{x\to a}f(x)$ exists


## 2.5. The Precise Definition of a Limit


**Learning Objectives.**

- Describe the epsilon-delta definition of a limit.
- Apply the epsilon-delta definition to find the limit of a function.
- Describe the epsilon-delta definitions of one-sided limits and infinite limits.
- Use the epsilon-delta definition to prove the limit laws.

By now you have progressed from the very informal definition of a limit in the introduction of this chapter to the intuitive understanding of a limit. At this point, you should have a very strong intuitive sense of what the limit of a function means and how you can find it. In this section, we convert this intuitive idea of a limit into a formal definition using precise mathematical language. The formal definition of a limit is quite possibly one of the most challenging definitions you will encounter early in your study of calculus; however, it is well worth any effort you make to reconcile it with your intuitive notion of a limit. Understanding this definition is the key that opens the door to a better understanding of calculus.

### Quantifying Closeness

Before stating the formal definition of a limit, we must introduce a few preliminary ideas. Recall that the distance between two points *a* and *b* on a number line is given by $|a-b|.$

- The statement $|f(x)-L|<epsilon$ may be interpreted as: *The distance between $f(x)$ and L is less than ε.*
- The statement $0<|x-a|<delta$ may be interpreted as: $x\ne a$ *and the distance between x and a is less than δ.*

It is also important to look at the following equivalences for absolute value:

- The statement $|f(x)-L|<epsilon$ is equivalent to the statement $L-epsilon<f(x)<L+epsilon.$
- The statement $0<|x-a|<delta$ is equivalent to the statement $a-delta<x<a+delta$ and $x\ne a.$

With these clarifications, we can state the formal *epsilon-delta definition of the limit*.

> **Definition.** Let $f(x)$ be defined for all $x\ne a$ over an open interval containing *a*. Let *L* be a real number. Then
> $$\lim_{x\to a}f(x)=L$$
> if, for every $epsilon>0,$ there exists a $delta>0,$ such that if $0<|x-a|<delta,$ then $|f(x)-L|<epsilon.$

This definition may seem rather complex from a mathematical point of view, but it becomes easier to understand if we break it down phrase by phrase. The statement itself involves something called a *universal quantifier* (for every $epsilon>0\text{),}$ an *existential quantifier* (there exists a $delta>0\text{),}$ and, last, a *conditional statement* (if $0<|x-a|<delta,$ then $|f(x)-L|<epsilon\text{).}$ Let’s take a look at Section 2.5, which breaks down the definition and translates each part.

|  |  |
|---|---|
| $epsilon>0,$ | *ε* *L* |
| $delta>0,$ | $delta$ *a* |
|  |  |
| $0<\|x-a\|<delta,$ $\|f(x)-L\|<epsilon.$ | *x* $delta$ *a* $x\ne a,$ $f(x)$ *ε* *L* |

We can get a better handle on this definition by looking at the definition geometrically. Figure 2.38 shows possible values of $delta$ for various choices of $epsilon>0$ for a given function $f(x),$ a number *a*, and a limit *L* at *a*. Notice that as we choose smaller values of *ε* (the distance between the function and the limit), we can always find a $delta$ small enough so that if we have chosen an *x* value within $delta$ of *a*, then the value of $f(x)$ is within *ε* of the limit *L*.

![These graphs show possible values of $delta$, given successively smaller choices of *ε*.](images/CNX_Calc_Figure_02_05_001.jpg)

> Visit the following applet to experiment with finding values of $delta$ for selected values of *ε*:
> - [The epsilon-delta definition of limit](http://www.openstax.org/l/20_epsilondelt)

Example 2.39 shows how you can use this definition to prove a statement about the limit of a specific function at a specified value.

**Example 2.39.** *Proving a Statement about the Limit of a Specific Function.* Prove that $\lim_{x\to 1}(2x+1)=3.$

**Solution.** Let $epsilon>0.$

The first part of the definition begins “For every $epsilon>0\text{.”}$ This means we must prove that whatever follows is true no matter what positive value of *ε* is chosen. By stating “Let $epsilon>0\text{,”}$ we signal our intent to do so.

Choose $delta=\frac{epsilon}{2}.$

The definition continues with “there exists a $delta>0.$” The phrase “there exists” in a mathematical statement is always a signal for a scavenger hunt. In other words, we must go and find $delta.$ So, where exactly did $delta=epsilon\text{/}2$ come from? There are two basic approaches to tracking down $delta.$ One method is purely algebraic and the other is geometric.

We begin by tackling the problem from an algebraic point of view. Since ultimately we want $|(2x+1)-3|<epsilon,$ we begin by manipulating this expression: $|(2x+1)-3|<epsilon$ is equivalent to $|2x-2|<epsilon,$ which in turn is equivalent to $|2||x-1|<epsilon.$ Last, this is equivalent to $|x-1|<epsilon\text{/}2.$ Thus, it would seem that $delta=epsilon\text{/}2$ is appropriate.

We may also find $delta$ through geometric methods. Figure 2.39 demonstrates how this is done.

![This graph shows how we find $delta$ geometrically.](images/CNX_Calc_Figure_02_05_002.jpg)

Assume $0<|x-1|<delta.$ When $delta$ has been chosen, our goal is to show that if $0<|x-1|<delta,$ then $|(2x+1)-3|<epsilon.$ To prove any statement of the form “If this, then that,” we begin by assuming “this” and trying to get “that.”

Thus,

$\begin{matrix}|(2x+1)-3| & =|2x-2| &  &  & \text{property of absolute value}\\ & =|2(x-1)|\\ & =|2||x-1| &  &  & |2|=2\\ & =2|x-1| &  &  & \\ & <2\cdot  delta &  &  & \text{here’s where we use the assumption that}\;0<|x-1|<delta\\ & =2\cdot  \frac{epsilon}{2}=epsilon &  &  & \text{here’s where we use our choice of}\;delta=epsilon\text{/}2\end{matrix}$

**Analysis.** In this part of the proof, we started with $|(2x+1)-3|$ and used our assumption $0<|x-1|<delta$ in a key part of the chain of inequalities to get $|(2x+1)-3|$ to be less than *ε*. We could just as easily have manipulated the assumed inequality $0<|x-1|<delta$ to arrive at $|(2x+1)-3|<epsilon$ as follows:

$\begin{matrix}0<|x-1|<delta & \Rightarrow |x-1|<delta\\ & \Rightarrow -delta<x-1<delta\\ & \Rightarrow -\frac{epsilon}{2}<x-1<\frac{epsilon}{2}\\ & \Rightarrow -epsilon<2x-2<epsilon\\ & \Rightarrow |2x-2|<epsilon\\ & \Rightarrow |(2x+1)-3|<epsilon.\end{matrix}$

Therefore, $\lim_{x\to 1}(2x+1)=3.$ (Having completed the proof, we state what we have accomplished.)

After removing all the remarks, here is a final version of the proof:

Let $epsilon>0.$

Choose $delta=epsilon\text{/}2.$

Assume $0<|x-1|<delta.$

Thus,

$\begin{matrix}|(2x+1)-3| & =|2x-2|\\ & =|2(x-1)|\\ & =|2||x-1|\\ & =2|x-1|\\ & <2\cdot  delta\\ & =2\cdot  \frac{epsilon}{2}\\ & =epsilon.\end{matrix}$

Therefore, $\lim_{x\to 1}(2x+1)=3.$

The following Problem-Solving Strategy summarizes the type of proof we worked out in Example 2.39.

> **Proving That $\lim_{x\to a}f(x)=L$ for a Specific Function $f(x)$.**
> 1. Let’s begin the proof with the following statement: Let $epsilon>0.$
> 2. Next, we need to obtain a value for $delta.$ After we have obtained this value, we make the following statement, filling in the blank with our choice of $delta$: Choose $delta=\text{\_\_\_\_\_\_\_.}$
> 3. The next statement in the proof should be (at this point, we fill in our given value for *a*): 
> Assume $0<|x-a|<delta.$
> 4. Next, based on this assumption, we need to show that $|f(x)-L|<epsilon,$ where $f(x)$ and *L* are our function $f(x)$ and our limit *L*. At some point, we need to use $0<|x-a|<delta.$
> 5. We conclude our proof with the statement: Therefore, $\lim_{x\to a}f(x)=L.$

**Example 2.40.** *Proving a Statement about a Limit.* Complete the proof that $\lim_{x\to -1}(4x+1)=-3$ by filling in the blanks.

Let _____.

Choose $delta=\text{\_\_\_\_\_\_\_.}$

Assume $0<|x-\_\_\_\_\_\_\_\text{|}<delta.$

Thus, $|\text{\_\_\_\_\_\_\_\_}-\text{\_\_\_\_\_\_\_\_}|=\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_epsilon.$

**Solution.** We begin by filling in the blanks where the choices are specified by the definition. Thus, we have

Let $epsilon>0.$

Choose $delta=\text{\_\_\_\_\_\_\_.}$

Assume $0<|x-(-1)|<delta.$ (or equivalently, $0<|x+1|<delta\text{.)}$

Thus, $|(4x+1)-(-3)|=|4x+4|=|4||x+1|<4delta\text{\_\_\_\_\_\_\_}epsilon.$

Focusing on the final line of the proof, we see that we should choose $delta=\frac{epsilon}{4}.$

We now complete the final write-up of the proof:

Let $epsilon>0.$

Choose $delta=\frac{epsilon}{4}.$

Assume $0<|x-(-1)|<delta$ (or equivalently, $0<|x+1|<delta\text{.)}$

Thus, $|(4x+1)-(-3)|=|4x+4|=|4||x+1|<4delta=4(epsilon\text{/}4)=epsilon.$

**Checkpoint 2.27.** Complete the proof that $\lim_{x\to 2}(3x-2)=4$ by filling in the blanks.

Let _______.

Choose $delta=\text{\_\_\_\_\_\_\_}.$

Assume $0<|x-\text{\_\_\_\_}|<\text{\_\_\_\_}.$

Thus,

$|\text{\_\_\_\_\_\_\_}-\text{\_\_\_\_}|=\text{\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_}epsilon.$

Therefore, $\lim_{x\to 2}(3x-2)=4.$

**Solution.** Let $epsilon>0;$ choose $delta=\frac{epsilon}{3};$ assume $0<|x-2|<delta.$

Thus, $|(3x-2)-4|=|3x-6|=|3|\cdot  |x-2|<3\cdot  delta=3\cdot  (epsilon\text{/}3)=epsilon.$

Therefore, $\lim_{x\to 2}3x-2=4.$

**Hint.** Follow the outline in the Problem-Solving Strategy that we worked out in full in Example 2.40.

In Example 2.39 and Example 2.40, the proofs were fairly straightforward, since the functions with which we were working were linear. In Example 2.41, we see how to modify the proof to accommodate a nonlinear function.

**Example 2.41.** *Proving a Statement about the Limit of a Specific Function (Geometric Approach).* Prove that $\lim_{x\to 2}{x}^{2}=4.$

**Solution.** 1. Let $epsilon>0.$ The first part of the definition begins “For every $epsilon>0\text{,”}$ so we must prove that whatever follows is true no matter what positive value of *ε* is chosen. By stating “Let $epsilon>0\text{,”}$ we signal our intent to do so.
2. Without loss of generality, assume $epsilon\le 4.$ Two questions present themselves: Why do we want $epsilon\le 4$ and why is it okay to make this assumption? In answer to the first question: Later on, in the process of solving for $delta,$ we will discover that $delta$ involves the quantity $\sqrt{4-epsilon}.$ Consequently, we need $epsilon\le 4.$ In answer to the second question: If we can find $delta>0$ that “works” for $epsilon\le 4,$ then it will “work” for any $epsilon>4$ as well. Keep in mind that, although it is always okay to put an upper bound on *ε*, it is never okay to put a lower bound (other than zero) on *ε*.
3. Choose $delta=\min  \{2-\sqrt{4-epsilon},\sqrt{4+epsilon}-2\}.$ Figure 2.40 shows how we made this choice of $delta.$
  images/CNX_Calc_Figure_02_05_003.jpg
4. We must show: If $0<|x-2|<delta,$ then $|{x}^{2}-4|<epsilon,$ so we must begin by assuming
  $$0<|x-2|<delta.$$
  We don’t really need $0<|x-2|$ (in other words, $x\ne 2)$ for this proof. Since $0<|x-2|<delta\Rightarrow |x-2|<delta,$ it is okay to drop $0<|x-2|.$
  $$|x-2|<delta.$$
  Hence,
  $$-delta<x-2<delta.$$
  Recall that $delta=\min  \{2-\sqrt{4-epsilon},\sqrt{4+epsilon}-2\}.$ Thus, $delta\le 2-\sqrt{4-epsilon}$ and consequently $-(2-\sqrt{4-epsilon})\le -delta.$ We also use $delta\le \sqrt{4+epsilon}-2$ here. We might ask at this point: Why did we substitute $2-\sqrt{4-epsilon}$ for $delta$ on the left-hand side of the inequality and $\sqrt{4+epsilon}-2$ on the right-hand side of the inequality? If we look at Figure 2.40, we see that $2-\sqrt{4-epsilon}$ corresponds to the distance on the left of 2 on the *x*-axis and $\sqrt{4+epsilon}-2$ corresponds to the distance on the right. Thus,
  $$-(2-\sqrt{4-epsilon})\le -delta<x-2<delta\le \sqrt{4+epsilon}-2.$$
  We simplify the expression on the left:
  $$-2+\sqrt{4-epsilon}<x-2<\sqrt{4+epsilon}-2.$$
  Then, we add 2 to all parts of the inequality:
  $$\sqrt{4-epsilon}<x<\sqrt{4+epsilon}.$$
  We square all parts of the inequality. It is okay to do so, since all parts of the inequality are positive:
  $$4-epsilon<{x}^{2}<4+epsilon.$$
  We subtract 4 from all parts of the inequality:
  $$-epsilon<{x}^{2}-4<epsilon.$$
  Last,
  $$|{x}^{2}-4|<epsilon.$$
5. Therefore,
  $$\lim_{x\to 2}{x}^{2}=4.$$

**Checkpoint 2.28.** Find δ corresponding to $epsilon>0$ for a proof that $\lim_{x\to 9}\sqrt{x}=3.$

**Solution.** Choose $delta=\min  \{9-{(3-epsilon)}^{2},{(3+epsilon)}^{2}-9\}.$

**Hint.** Draw a graph similar to the one in Example 2.41.

The geometric approach to proving that the limit of a function takes on a specific value works quite well for some functions. Also, the insight into the formal definition of the limit that this method provides is invaluable. However, we may also approach limit proofs from a purely algebraic point of view. In many cases, an algebraic approach may not only provide us with additional insight into the definition, it may prove to be simpler as well. Furthermore, an algebraic approach is the primary tool used in proofs of statements about limits. For Example 2.42, we take on a purely algebraic approach.

**Example 2.42.** *Proving a Statement about the Limit of a Specific Function (Algebraic Approach).* Prove that $\lim_{x\to -1}({x}^{2}-2x+3)=6.$

**Solution.** Let’s use our outline from the Problem-Solving Strategy:

1. Let $epsilon>0.$
2. Choose $delta=\min  \{1,epsilon\text{/}5\}.$ This choice of $delta$ may appear odd at first glance, but it was obtained by taking a look at our ultimate desired inequality: $|({x}^{2}-2x+3)-6|<epsilon.$ This inequality is equivalent to $|x+1|\cdot  |x-3|<epsilon.$ At this point, the temptation simply to choose $delta=\frac{epsilon}{x-3}$ is very strong. Unfortunately, our choice of $delta$ must depend on *ε* only and no other variable. If we can replace $|x-3|$ by a numerical value, our problem can be resolved. This is the place where assuming $delta\le 1$ comes into play. The choice of $delta\le 1$ here is arbitrary. We could have just as easily used any other positive number. In some proofs, greater care in this choice may be necessary. Now, since $delta\le 1$ and $|x+1|<delta\le 1,$ we are able to show that $|x-3|<5.$ Consequently, $|x+1|\cdot  |x-3|<|x+1|\cdot  5.$ At this point we realize that we also need $delta\le epsilon\text{/}5.$ Thus, we choose $delta=\min  \{1,epsilon\text{/}5\}.$
3. Assume $0<|x+1|<delta.$ Thus,
  $$|x+1|<1\;\text{and}\;|x+1|<\frac{epsilon}{5}.$$
  Since $|x+1|<1,$ we may conclude that $-1<x+1<1.$ Thus, by subtracting 4 from all parts of the inequality, we obtain $-5<x-3<-3.$ Consequently, $|x-3|<5.$ This gives us
  $$|({x}^{2}-2x+3)-6|=|x+1|\cdot  |x-3|<\frac{epsilon}{5}\cdot  5=epsilon.$$
  Therefore,
  $$\lim_{x\to -1}({x}^{2}-2x+3)=6.$$

**Checkpoint 2.29.** Complete the proof that $\lim_{x\to 1}{x}^{2}=1.$

Let $epsilon>0;$ choose $delta=\min  \{1,epsilon\text{/}3\};$ assume $0<|x-1|<delta.$

Since $|x-1|<1,$ we may conclude that $-1<x-1<1.$ Thus, $1<x+1<3.$ Hence, $|x+1|<3.$

**Solution.** $|{x}^{2}-1|=|x-1|\cdot  |x+1|<epsilon\text{/}3\cdot  3=epsilon$

**Hint.** Use Example 2.42 as a guide.

You will find that, in general, the more complex a function, the more likely it is that the algebraic approach is the easiest to apply. The algebraic approach is also more useful in proving statements about limits.

### Proving Limit Laws

We now demonstrate how to use the epsilon-delta definition of a limit to construct a rigorous proof of one of the limit laws. The *triangle inequality* is used at a key point of the proof, so we first review this key property of absolute value.

> **Definition.** The **triangle inequality** states that if *a* and *b* are any real numbers, then $|a+b|\le |a|+|b|.$

#### Proof

We prove the following limit law: If $\lim_{x\to a}f(x)=L$ and $\lim_{x\to a}g(x)=M,$ then $\lim_{x\to a}(f(x)+g(x))=L+M.$

Let $epsilon>0.$

Choose ${delta}_{1}>0$ so that if $0<|x-a|<{delta}_{1},$ then $|f(x)-L|<epsilon\text{/}2.$

Choose ${delta}_{2}>0$ so that if $0<|x-a|<{delta}_{2},$ then $|g(x)-M|<epsilon\text{/}2.$

Choose $delta=\min  \{{delta}_{1},{delta}_{2}\}.$

Assume $0<|x-a|<delta.$

Thus,

$$0<|x-a|<{delta}_{1}\;\text{and}\;0<|x-a|<{delta}_{2}.$$

Hence,

$$\begin{matrix}|(f(x)+g(x))-(L+M)| & =|(f(x)-L)+(g(x)-M)|\\ & \le |f(x)-L|+|g(x)-M|\\ & <\frac{epsilon}{2}+\frac{epsilon}{2}=epsilon.\end{matrix}$$

□

We now explore what it means for a limit not to exist. The limit $\lim_{x\to a}f(x)$ does not exist if there is no real number *L* for which $\lim_{x\to a}f(x)=L.$ Thus, for all real numbers *L*, $\lim_{x\to a}f(x)\ne L.$ To understand what this means, we look at each part of the definition of $\lim_{x\to a}f(x)=L$ together with its opposite. A translation of the definition is given in Section 2.5.

| **Definition** | **Opposite** |
|---|---|
| $epsilon>0,$ | $epsilon>0$ |
| $delta>0,$ | $delta>0,$ |
| $0<\|x-a\|<delta,$ $\|f(x)-L\|<epsilon.$ | *x* $0<\|x-a\|<delta$ $\|f(x)-L\|\ge epsilon.$ |

Finally, we may state what it means for a limit not to exist. The limit $\lim_{x\to a}f(x)$ does not exist if for every real number *L*, there exists a real number $epsilon>0$ so that for all $delta>0,$ there is an *x* satisfying $0<|x-a|<delta,$ so that $|f(x)-L|\ge epsilon.$ Let’s apply this in Example 2.43 to show that a limit does not exist.

**Example 2.43.** *Showing That a Limit Does Not Exist.* Show that $\lim_{x\to 0}\frac{|x|}{x}$ does not exist. The graph of $f(x)=|x|\text{/}x$ is shown here:

![A graph of a function with two segments. The first exists for x<0, and it is a line with no slope that ends at the y axis in an open circle at (0,-1). The second exists for x>0, and it is a line with no slope that begins at the y axis in an open circle (1,0).](images/CNX_Calc_Figure_02_05_006.jpg)

**Solution.** Suppose that *L* is a candidate for a limit. Choose $epsilon=1\text{/}2.$

Let $delta>0.$ Either $L\ge 0$ or $L<0.$ If $L\ge 0,$ then let $x=-delta\text{/}2.$ Thus,

$$|x-0|=|-\frac{delta}{2}-0|=\frac{delta}{2}<delta$$

and

$$|\frac{|-\frac{delta}{2}|}{-\frac{delta}{2}}-L|=|-1-L|=L+1\ge 1>\frac{1}{2}=epsilon.$$

On the other hand, if $L<0,$ then let $x=delta\text{/}2.$ Thus,

$$|x-0|=|\frac{delta}{2}-0|=\frac{delta}{2}<delta$$

and

$$|\frac{|\frac{delta}{2}|}{\frac{delta}{2}}-L|=|1-L|=|L|+1\ge 1>\frac{1}{2}=epsilon.$$

Thus, for any value of *L*, $\lim_{x\to 0}\frac{|x|}{x}\ne L.$

### One-Sided and Infinite Limits

Just as we first gained an intuitive understanding of limits and then moved on to a more rigorous definition of a limit, we now revisit one-sided limits. To do this, we modify the epsilon-delta definition of a limit to give formal epsilon-delta definitions for limits from the right and left at a point. These definitions only require slight modifications from the definition of the limit. In the definition of the limit from the right, the inequality $0<x-a<delta$ replaces $0<|x-a|<delta,$ which ensures that we only consider values of *x* that are greater than (to the right of) *a*. Similarly, in the definition of the limit from the left, the inequality $-delta<x-a<0$ replaces $0<|x-a|<delta,$ which ensures that we only consider values of *x* that are less than (to the left of) *a*.

> **Definition.** **Limit from the Right:** Let $f(x)$ be defined over an open interval of the form $(a,b)$ where $a<b.$ Then,
> $$\lim_{x\to {a}^{+}}f(x)=L$$
> if for every $epsilon>0,$ there exists a $delta>0$ such that if $0<x-a<delta,$ then $|f(x)-L|<epsilon.$
> **Limit from the Left:** Let $f(x)$ be defined over an open interval of the form $(b,a)$ where $b<a.$ Then,
> $$\lim_{x\to {a}^{-}}f(x)=L$$
> if for every $epsilon>0,$ there exists a $delta>0$ such that if $-delta<x-a<0,$ then $|f(x)-L|<epsilon.$

**Example 2.44.** *Proving a Statement about a Limit From the Right.* Prove that $\lim_{x\to {4}^{+}}\sqrt{x-4}=0.$

**Solution.** Let $epsilon>0.$

Choose $delta={epsilon}^{2}.$ Since we ultimately want $|\sqrt{x-4}-0|<epsilon,$ we manipulate this inequality to get $\sqrt{x-4}<epsilon$ or, equivalently, $0<x-4<{epsilon}^{2},$ making $delta={epsilon}^{2}$ a clear choice. We may also determine $delta$ geometrically, as shown in Figure 2.41.

![This graph shows how we find δ for the proof in Example 2.44.](images/CNX_Calc_Figure_02_05_004.jpg)

Assume $0<x-4<delta.$ Thus, $0<x-4<{epsilon}^{2}.$ Hence, $0<\sqrt{x-4}<epsilon.$ Finally, $|\sqrt{x-4}-0|<epsilon.$

Therefore, $\lim_{x\to {4}^{+}}\sqrt{x-4}=0.$

**Checkpoint 2.30.** Find $delta$ corresponding to *ε* for a proof that $\lim_{x\to {1}^{-}}\sqrt{1-x}=0.$

**Solution.** $delta={epsilon}^{2}$

**Hint.** Sketch the graph and use Example 2.44 as a solving guide.

We conclude the process of converting our intuitive ideas of various types of limits to rigorous formal definitions by pursuing a formal definition of infinite limits. To have $\lim_{x\to a}f(x)=\text{+}\infty ,$ we want the values of the function $f(x)$ to get larger and larger as *x* approaches *a*. Instead of the requirement that $|f(x)-L|<epsilon$ for arbitrarily small *ε* when $0<|x-a|<delta$ for small enough $delta,$ we want $f(x)>M$ for arbitrarily large positive *M* when $0<|x-a|<delta$ for small enough $delta.$ Figure 2.42 illustrates this idea by showing the value of $delta$ for successively larger values of *M*.

![These graphs plot values of $delta$ for *M* to show that $\lim_{x\to a}f(x)=\text{+}\infty .$](images/CNX_Calc_Figure_02_05_005.jpg)

> **Definition.** Let $f(x)$ be defined for all $x\ne a$ in an open interval containing *a*. Then, we have an infinite limit
> $$\lim_{x\to a}f(x)=\text{+}\infty$$
> if for every $M>0,$ there exists $delta>0$ such that if $0<|x-a|<delta,$ then $f(x)>M.$
> Let $f(x)$ be defined for all $x\ne a$ in an open interval containing *a*. Then, we have a negative infinite limit
> $$\lim_{x\to a}f(x)=-\infty$$
> if for every $M>0,$ there exists $delta>0$ such that if $0<|x-a|<delta,$ then $f(x)<-M.$

### Key Concepts

- The intuitive notion of a limit may be converted into a rigorous mathematical definition known as the *epsilon-delta definition of the limit*.
- The epsilon-delta definition may be used to prove statements about limits.
- The epsilon-delta definition of a limit may be modified to define one-sided limits.

### Exercises

In the following exercises, write the appropriate $epsilon$-$delta$ definition for each of the given statements.

**1.** $\lim_{x\to a}f(x)=N$

**2.** $\lim_{t\to b}g(t)=M$

**Solution.** For every $epsilon>0,$ there exists a $delta>0,$ so that if $0<|t-b|<delta,$ then $|g(t)-M|<epsilon$

**3.** $\lim_{x\to c}h(x)=L$

**4.** $\lim_{x\to a}phi(x)=A$

**Solution.** For every $epsilon>0,$ there exists a $delta>0,$ so that if $0<|x-a|<delta,$ then $|phi(x)-A|<epsilon$

The following graph of the function *f* satisfies $\lim_{x\to 2}f(x)=2.$ In the following exercises, determine a value of $delta>0$ that satisfies each statement.

![A function drawn in quadrant one for x > 0. It is an increasing concave up function, with points approximately (0,0), (1, .5), (2,2), and (3,4).](images/CNX_Calc_Figure_02_05_204.jpg)

**5.** If $0<|x-2|<delta,$ then $|f(x)-2|<1.$

**6.** If $0<|x-2|<delta,$ then $|f(x)-2|<0.5.$

**Solution.** $delta\le 0.25$

The following graph of the function *f* satisfies $\lim_{x\to 3}f(x)=-1.$ In the following exercises, determine a value of $delta>0$ that satisfies each statement.

![A graph of a decreasing linear function, with points (0,2), (1,1), (2,0), (3,-1), (4,-2), and so on for x >= 0.](images/CNX_Calc_Figure_02_05_205.jpg)

**7.** If $0<|x-3|<delta,$ then $|f(x)+1|<1.$

**8.** If $0<|x-3|<delta,$ then $|f(x)+1|<2.$

**Solution.** $delta\le 2$

The following graph of the function *f* satisfies $\lim_{x\to 3}f(x)=2.$ In the following exercises, for each value of *ε*, find a value of $delta>0$ such that the precise definition of limit holds true.

![A graph of an increasing linear function intersecting the x axis at about (2.25, 0) and going through the points (3,2) and, approximately, (1,-5) and (4,5).](images/CNX_Calc_Figure_02_05_206.jpg)

**9.** $epsilon=1.5$

**10.** $epsilon=3$

**Solution.** $delta\le 1$

**[T]** In the following exercises, use a graphing calculator to find a number $delta$ such that the statements hold true.

**11.** $|\sin  \;(2x)-\frac{1}{2}|<0.1,$ whenever $|x-\frac{pi}{12}|<delta$

**12.** $|\sqrt{x-4}-2|<0.1,\;\text{whenever}\;|x-8|<delta$

**Solution.** $delta<0.3900$

In the following exercises, use the precise definition of limit to prove the given limits.

**13.** $\lim_{x\to 2}(5x+8)=18$

**14.** $\lim_{x\to 3}\frac{{x}^{2}-9}{x-3}=6$

**Solution.** Let $delta=epsilon.$ If $0<|x-3|<epsilon,$ then $|x+3-6|=|x-3|<epsilon.$

**15.** $\lim_{x\to 2}\frac{2{x}^{2}-3x-2}{x-2}=5$

**16.** $\lim_{x\to 0}{x}^{4}=0$

**Solution.** Let $delta=\sqrt[4]{epsilon}.$ If $0<|x|<\sqrt[4]{epsilon},$ then $|{x}^{4}|={x}^{4}<epsilon.$

**17.** $\lim_{x\to 2}({x}^{2}+2x)=8$

In the following exercises, use the precise definition of limit to prove the given one-sided limits.

**18.** $\lim_{x\to {5}^{-}}\sqrt{5-x}=0$

**Solution.** Let $delta={epsilon}^{2}.$ If $5-{epsilon}^{2}<x<5,$ then $|\sqrt{5-x}|=\sqrt{5-x}<epsilon.$

**19.** $\lim_{x\to {0}^{+}}f(x)=-2,\;\text{where}\;f(x)=\begin{cases}8x-3,\;\text{if}\;x<0\\4x-2,\;\text{if}\;x\ge 0\end{cases}.$

**20.** $\lim_{x\to {1}^{-}}f(x)=3,\;\text{where}\;f(x)=\begin{cases}5x-2,\;\text{if}\;x<1\\7x-1,\;\text{if}\;x\ge 1\end{cases}.$

**Solution.** Let $delta=epsilon\text{/}5.$ If $1-epsilon\text{/}5<x<1,$ then $|f(x)-3|=5x-5<epsilon.$

In the following exercises, use the precise definition of limit to prove the given infinite limits.

**21.** $\lim_{x\to 0}\frac{1}{{x}^{2}}=\infty$

**22.** $\lim_{x\to -1}\frac{3}{{(x+1)}^{2}}=\infty$

**Solution.** Let $delta=\sqrt{\frac{3}{M}}.$ If $0<|x+1|<\sqrt{\frac{3}{M}},$ then $f(x)=\frac{3}{{(x+1)}^{2}}>M.$

**23.** $\lim_{x\to 2}-\frac{1}{{(x-2)}^{2}}=-\infty$

**24.** An engineer is using a machine to cut a flat square of Aerogel of area 144 cm². If there is a maximum error tolerance in the area of 8 cm², how accurately must the engineer cut on the side, assuming all sides have the same length? How do these numbers relate to $delta,$ *ε*, *a*, and *L*?

**Solution.** The engineer must cut within 0.328 cm of 12 cm on each side; $epsilon=8,delta=0.328,a=12,L=144$

**25.** Use the precise definition of limit to prove that the following limit does not exist: $\lim_{x\to 1}\frac{|x-1|}{x-1}.$

**26.** Using precise definitions of limits, prove that $\lim_{x\to 0}f(x)$ does not exist, given that $f(x)$ is the ceiling function. (*Hint*: Try any $delta<1\text{.)}$

**Solution.** Answers may vary.

**27.** Using precise definitions of limits, prove that $\lim_{x\to 0}f(x)$ does not exist: $f(x)=\begin{cases}1\;\text{if}\;x\;\text{is rational}\\0\;\text{if}\;x\;\text{is irrational}\end{cases}.$ (*Hint*: Think about how you can always choose a rational number $0<r<d,$ but $|f(r)-0|=1\text{.)}$

**28.** Using precise definitions of limits, determine $\lim_{x\to 0}f(x)$ for $f(x)=\begin{cases}x\;\text{if}\;x\;\text{is rational}\\0\;\text{if}\;x\;\text{is irrational}\end{cases}.$ (*Hint*: Break into two cases, *x* rational and *x* irrational.)

**Solution.** 0

**29.** Using the function from the previous exercise, use the precise definition of limits to show that $\lim_{x\to a}f(x)$ does not exist for $a\ne 0.$

For the following exercises, suppose that $\lim_{x\to a}f(x)=L$ and $\lim_{x\to a}g(x)=M$ both exist. Use the precise definition of limits to prove the following limit laws:

**30.** $\lim_{x\to a}(f(x)+g(x))=L+M$

**Solution.** $\begin{matrix}\lim_{x\to a}\left( f\left( x \right) \right)+\lim_{x\to a}\left( g\left( x \right) \right)\\=L+M\end{matrix}$

**31.** $\lim_{x\to a}[cf(x)]=cL$ for any real constant *c* (*Hint*: Consider two cases: $c=0$ and $c\ne 0\text{.)}$

**32.** $\lim_{x\to a}[f(x)g(x)]=LM.$ (*Hint*: $|f(x)g(x)-LM|=$ $|f(x)g(x)-f(x)M+f(x)M-LM|\le |f(x)||g(x)-M|+|M||f(x)-L|\text{.)}$

**Solution.** Answers may vary.

### Chapter Review Exercises

*True or False*. In the following exercises, justify your answer with a proof or a counterexample.

**1.** A function has to be continuous at $x=a$ if the $\lim_{x\to a}f(x)$ exists.

**2.** The limit $\lim_{x\to 0}\frac{\sin  \;x}{x}$ does not exist because substituting $x=0$ produces the undefined expression $\frac{0}{0}.$

**Solution.** False

**3.** If there is a vertical asymptote at $x=a$ for the function $f(x),$ then *f* is undefined at the point $x=a.$

**4.** If $\lim_{x\to a}f(x)$ does not exist, then *f* is undefined at the point $x=a.$

**Solution.** False. A removable discontinuity is possible.

**5.** Using the graph, find each limit or explain why the limit does not exist.

1. $\lim_{x\to -1}f(x)$
2. $\lim_{x\to 1}f(x)$
3. $\lim_{x\to {0}^{+}}f(x)$
4. $\lim_{x\to 2}f(x)$

![A graph of a piecewise function with several segments. The first is a decreasing concave up curve existing for x < -1. It ends at an open circle at (-1, 1). The second is an increasing linear function starting at (-1, -2) and ending at (0,-1). The third is an increasing concave down curve existing from an open circle at (0,0) to an open circle at (1,1). The fourth is a closed circle at (1,-1). The fifth is a line with no slope existing for x > 1, starting at the open circle at (1,1).](images/CNX_Calc_Figure_02_05_207.jpg)

In the following exercises, evaluate the limit algebraically or explain why the limit does not exist.

**6.** $\lim_{x\to 2}\frac{2{x}^{2}-3x-2}{x-2}$

**Solution.** 5

**7.** $\lim_{x\to 0}3{x}^{2}-2x+4$

**8.** $\lim_{x\to 3}\frac{{x}^{3}-2{x}^{2}-1}{3x-2}$

**Solution.** $8\text{/}7$

**9.** $\lim_{x\to pi\text{/}2}\frac{\cot  \;x}{\cos  \;x}$

**10.** $\lim_{x\to -5}\frac{{x}^{2}+25}{x+5}$

**Solution.** DNE

**11.** $\lim_{x\to 2}\frac{3{x}^{2}-2x-8}{{x}^{2}-4}$

**12.** $\lim_{x\to 1}\frac{{x}^{2}-1}{{x}^{3}-1}$

**Solution.** $2\text{/}3$

**13.** $\lim_{x\to 1}\frac{{x}^{2}-1}{\sqrt{x}-1}$

**14.** $\lim_{x\to 4}\frac{4-x}{\sqrt{x}-2}$

**Solution.** −4;

**15.** $\lim_{x\to 4}\frac{1}{\sqrt{x}-2}$

In the following exercises, use the squeeze theorem to prove the limit.

**16.** $\lim_{x\to 0}{x}^{2}\cos  \;(2pix)=0$

**Solution.** Since $-1\le \cos  (2pix)\le 1,$ then $-{x}^{2}\le {x}^{2}\cos  (2pix)\le {x}^{2}.$ Since $\lim_{x\to 0}{x}^{2}=0=\lim_{x\to 0}-{x}^{2},$ it follows that $\lim_{x\to 0}{x}^{2}\cos  \;(2pix)=0.$

**17.** $\lim_{x\to 0}{x}^{3}\sin  \;(\frac{pi}{x})=0$

**18.** Determine the domain such that the function $f(x)=\sqrt{x-2}+x{e}^{x}$ is continuous over its domain.

**Solution.** $[2,\infty )$

In the following exercises, determine the value of *c* such that the function remains continuous. Draw your resulting function to ensure it is continuous.

**19.** $f(x)=\begin{cases}{x}^{2}+1,x>c\\2x,x\le c\end{cases}$

**20.** $f(x)=\begin{cases}\sqrt{x+1},x>-1\\{x}^{2}+c,x\le -1\end{cases}$

**Solution.** $c=-1$

In the following exercises, use the precise definition of limit to prove the limit.

**21.** $\lim_{x\to 1}(8x+16)=24$

**22.** $\lim_{x\to 0}{x}^{3}=0$

**Solution.** $delta=\sqrt[3]{epsilon}$

**23.** A ball is thrown into the air and the vertical position is given by $x(t)=-4.9{t}^{2}+25t+5.$ Use the Intermediate Value Theorem to show that the ball must land on the ground sometime between 5 sec and 6 sec after the throw.

**24.** A particle moving along a line has a displacement according to the function $x(t)={t}^{2}-2t+4,$ where *x* is measured in meters and *t* is measured in seconds. Find the average velocity over the time period $t=[0,2].$

**Solution.** $0\;\text{m}\text{/}\sec$

**25.** From the previous exercises, estimate the instantaneous velocity at $t=2$ by checking the average velocity within $t=0.01\;\sec  \text{.}$

### Key Terms

- **epsilon-delta definition of the limit** — $\lim_{x\to a}f(x)=L$ if for every $epsilon>0,$ there exists a $delta>0$ such that if $0<|x-a|<delta,$ then $|f(x)-L|<epsilon$
- **triangle inequality** — If *a* and *b* are any real numbers, then $|a+b|\le |a|+|b|$

