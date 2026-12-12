# Chapter 3. Vector-Valued Functions

## 3.0. Introduction


![Halley’s Comet appeared in view of Earth in 1986 and will appear again in 2061.](images/CNX_Calc_Figure_13_00_001.jpg)

In 1705, using Sir Isaac Newton’s new laws of motion, the astronomer Edmond Halley made a prediction. He stated that comets that had appeared in 1531, 1607, and 1682 were actually the same comet and that it would reappear in 1758. Halley was proved to be correct, although he did not live to see it. However, the comet was later named in his honor.

Halley’s Comet follows an elliptical path through the solar system, with the Sun appearing at one focus of the ellipse. This motion is predicted by Johannes Kepler’s first law of planetary motion, which we mentioned briefly in the Introduction to Parametric Equations and Polar Coordinates. In [Section 3.4](chapter_03.md#34-motion-in-space), we show how to use Kepler’s third law of planetary motion along with the calculus of vector-valued functions to find the average distance of Halley’s Comet from the Sun.

Vector-valued functions provide a useful method for studying various curves both in the plane and in three-dimensional space. We can apply this concept to calculate the velocity, acceleration, arc length, and curvature of an object’s trajectory. In this chapter, we examine these methods and show how they are used.


## 3.1. Vector-Valued Functions and Space Curves


**Learning Objectives.**

- Write the general equation of a vector-valued function in component form and unit-vector form.
- Recognize parametric equations for a space curve.
- Describe the shape of a helix and write its equation.
- Define the limit of a vector-valued function.

Our study of vector-valued functions combines ideas from our earlier examination of single-variable calculus with our description of vectors in three dimensions from the preceding chapter. In this section we extend concepts from earlier chapters and also examine new ideas concerning curves in three-dimensional space. These definitions and theorems support the presentation of material in the rest of this chapter and also in the remaining chapters of the text.

### Definition of a Vector-Valued Function

Our first step in studying the calculus of vector-valued functions is to define what exactly a vector-valued function is. We can then look at graphs of vector-valued functions and see how they define curves in both two and three dimensions.

> **Definition.** A *vector-valued function* is a function of the form
> $$\mathbf{\text{r}}(t)=f(t)\;\mathbf{\text{i}}+g(t)\;\mathbf{\text{j}}\;\text{or}\;\mathbf{\text{r}}(t)=f(t)\;\mathbf{\text{i}}+g(t)\;\mathbf{\text{j}}+h(t)\;\mathbf{\text{k}},$$
> where the *component functions* *f, g,* and *h*, are real-valued functions of the parameter *t.* Vector-valued functions are also written in the form
> $$\mathbf{\text{r}}(t)=\langle f(t),g(t)\rangle \;\text{or}\;\mathbf{\text{r}}(t)=\langle f(t),g(t),h(t)\rangle .$$
> In both cases, the first form of the function defines a two-dimensional vector-valued function; the second form describes a three-dimensional vector-valued function.

The parameter *t* can lie between two real numbers: $a\le t\le b.$ Another possibility is that the value of *t* might take on all real numbers. Last, the component functions themselves may have domain restrictions that enforce restrictions on the value of *t.* We often use *t* as a parameter because *t* can represent time.

**Example 3.1.** *Evaluating Vector-Valued Functions and Determining Domains.* For each of the following vector-valued functions, evaluate $\mathbf{\text{r}}(0),\;\mathbf{\text{r}}(\frac{pi}{2}),\text{and}\;\mathbf{\text{r}}(\frac{2pi}{3}).$ Do any of these functions have domain restrictions?

1. $\mathbf{\text{r}}(t)=4\;\cos  \;t\;\mathbf{\text{i}}+3\;\sin  \;t\;\mathbf{\text{j}}$
2. $\mathbf{\text{r}}(t)=3\;\tan  \;t\;\mathbf{\text{i}}+4\;\sec  \;t\;\mathbf{\text{j}}+5t\;\mathbf{\text{k}}$

**Solution.** 1. To calculate each of the function values, substitute the appropriate value of *t* into the function:
  $$\begin{matrix}\mathbf{\text{r}}(0) & = & 4\;\cos  (0)\;\mathbf{\text{i}}+3\;\sin  (0)\;\mathbf{\text{j}}\\ & = & 4\;\mathbf{\text{i}}+0\;\mathbf{\text{j}}=4\;\mathbf{\text{i}}\\\mathbf{\text{r}}(\frac{pi}{2}) & = & 4\;\cos  (\frac{pi}{2})\;\mathbf{\text{i}}+3\;\sin  (\frac{pi}{2})\;\mathbf{\text{j}}\\ & = & 0\;\mathbf{\text{i}}+3\;\mathbf{\text{j}}=3\;\mathbf{\text{j}}\\\mathbf{\text{r}}(\frac{2pi}{3}) & = & 4\;\cos  (\frac{2pi}{3})\;\mathbf{\text{i}}+3\;\sin  (\frac{2pi}{3})\;\mathbf{\text{j}}\\ & = & 4(-\frac{1}{2})\;\mathbf{\text{i}}+3(\frac{\sqrt{3}}{2})\;\mathbf{\text{j}}=-2\;\mathbf{\text{i}}+\frac{3\sqrt{3}}{2}\;\mathbf{\text{j}}.\end{matrix}$$
  To determine whether this function has any domain restrictions, consider the component functions separately. The first component function is $f(t)=4\;\cos  \;t$ and the second component function is $g(t)=3\;\sin  \;t.$ Neither of these functions has a domain restriction, so the domain of $\mathbf{\text{r}}(t)=4\;\cos  \;t\;\mathbf{\text{i}}+3\;\sin  \;t\;\mathbf{\text{j}}$ is all real numbers.
2. To calculate each of the function values, substitute the appropriate value of *t* into the function:
  $$\begin{matrix}\;\mathbf{\text{r}}(0) & = & 3\;\tan  (0)\;\mathbf{\text{i}}+4\;\sec  (0)\;\mathbf{\text{j}}+5(0)\;\mathbf{\text{k}}\\ & = & 0\;\mathbf{\text{i}}+4\;\mathbf{\text{j}}+0\;\mathbf{\text{k}}=4\;\mathbf{\text{j}}\\\;\mathbf{\text{r}}(\frac{pi}{2}) & = & 3\;\tan  (\frac{pi}{2})\;\mathbf{\text{i}}+4\;\sec  (\frac{pi}{2})\;\mathbf{\text{j}}+5(\frac{pi}{2})\;\mathbf{\text{k}},\text{which does not exist}\\\;\mathbf{\text{r}}(\frac{2pi}{3}) & = & 3\;\tan  (\frac{2pi}{3})\;\mathbf{\text{i}}+4\;\sec  (\frac{2pi}{3})\;\mathbf{\text{j}}+5(\frac{2pi}{3})\;\mathbf{\text{k}}\\ & = & 3(-\sqrt{3})\;\mathbf{\text{i}}+4(-2)\;\mathbf{\text{j}}+\frac{10pi}{3}\;\mathbf{\text{k}}\\ & = & -3\sqrt{3}\;\mathbf{\text{i}}-8\;\mathbf{\text{j}}+\frac{10pi}{3}\;\mathbf{\text{k}}.\end{matrix}$$
  To determine whether this function has any domain restrictions, consider the component functions separately. The first component function is $f(t)=3\;\tan  \;t,$ the second component function is $g(t)=4\;\sec  \;t,$ and the third component function is $h(t)=5t.$ The first two functions are not defined for odd multiples of $pi\text{/}2,$ so the function is not defined for odd multiples of $pi\text{/}2.$ Therefore, $\text{dom}(\;\mathbf{\text{r}}(t))=\{t\;|t\ne \frac{(2n+1)pi}{2}\},$ where *n* is any integer.

**Checkpoint 3.1.** For the vector-valued function $\mathbf{\text{r}}(t)=({t}^{2}-3t)\;\mathbf{\text{i}}+(4t+1)\;\mathbf{\text{j}},$ evaluate $\mathbf{\text{r}}(0),\;\mathbf{\text{r}}(1),\text{and}\;\mathbf{\text{r}}(-4).$ Does this function have any domain restrictions?

**Solution.** $\mathbf{\text{r}}(0)=\mathbf{\text{j}},\;\mathbf{\text{r}}(1)=-2\;\mathbf{\text{i}}+5\;\mathbf{\text{j}},\;\mathbf{\text{r}}(-4)=28\;\mathbf{\text{i}}-15\;\mathbf{\text{j}}$

The domain of $\mathbf{\text{r}}(t)=({t}^{2}-3t)\;\mathbf{\text{i}}+(4t+1)\;\mathbf{\text{j}}$ is all real numbers.

**Hint.** Substitute the appropriate values of *t* into the function.

Example 3.1 illustrates an important concept. The domain of a vector-valued function consists of real numbers. The domain can be all real numbers or a subset of the real numbers. The range of a vector-valued function consists of vectors. Each real number in the domain of a vector-valued function is mapped to either a two- or a three-dimensional vector.

### Graphing Vector-Valued Functions

Recall that a plane vector consists of two quantities: direction and magnitude. Given any point in the plane (the *initial point*), if we move in a specific direction for a specific distance, we arrive at a second point. This represents the *terminal point* of the vector. We calculate the components of the vector by subtracting the coordinates of the initial point from the coordinates of the terminal point.

A vector is considered to be in *standard position* if the initial point is located at the origin. When graphing a vector-valued function, we typically graph the vectors in the domain of the function in standard position, because doing so guarantees the uniqueness of the graph. This convention applies to the graphs of three-dimensional vector-valued functions as well. The graph of a vector-valued function of the form $\mathbf{\text{r}}(t)=f(t)\;\mathbf{\text{i}}+g(t)\;\mathbf{\text{j}}$ consists of the set of all $(t,\;\mathbf{\text{r}}(t)),$ and the path it traces is called a *plane curve*. The graph of a vector-valued function of the form $\mathbf{\text{r}}(t)=f(t)\;\mathbf{\text{i}}+g(t)\;\mathbf{\text{j}}+h(t)\;\mathbf{\text{k}}$ consists of the set of all $(t,\;\mathbf{\text{r}}(t)),$ and the path it traces is called a *space curve*. Any representation of a plane curve or space curve using a vector-valued function is called a *vector parameterization* of the curve.

**Example 3.2.** *Graphing a Vector-Valued Function.* Create a graph of each of the following vector-valued functions:

1. The plane curve represented by $\mathbf{\text{r}}(t)=4\;\cos  \;t\;\mathbf{\text{i}}+3\;\sin  \;t\;\mathbf{\text{j}},$ $0\le t\le 2pi$
2. The plane curve represented by $\mathbf{\text{r}}(t)=4\;\cos  \;2t\text{i}+3\;\sin  \;2\;t\text{j},$ $0\le t\le pi$
3. The space curve represented by $\text{r}(t)=4\cos  \;t\;\text{i}+4\sin  \;t\;\text{j}+t\;\text{k},$ $0\le t\le 4pi$

**Solution.** 1. As with any graph, we start with a table of values. We then graph each of the vectors in the second column of the table in standard position and connect the terminal points of each vector to form a curve (Figure 3.1). This curve turns out to be an ellipse centered at the origin.
  |  |  |  |  |
  |---|---|---|---|
  | *t* | $\mathbf{\text{r}}(t)$ | *t* | $\mathbf{\text{r}}(t)$ |
  |  | $4\;\mathbf{\text{i}}$ | $pi$ | $-4\;\mathbf{\text{i}}$ |
  | $\frac{pi}{4}$ | $2\sqrt{2}\;\mathbf{\text{i}}+\frac{3\sqrt{2}}{2}\;\mathbf{\text{j}}$ | $\frac{5pi}{4}$ | $-2\sqrt{2}\;\mathbf{\text{i}}-\frac{3\sqrt{2}}{2}\;\mathbf{\text{j}}$ |
  | $\frac{pi}{2}$ | $3\;\mathbf{\text{j}}$ | $\frac{3pi}{2}$ | $-3\;\mathbf{\text{j}}$ |
  | $\frac{3pi}{4}$ | $-2\sqrt{2}\;\mathbf{\text{i}}+\frac{3\sqrt{2}}{2}\;\mathbf{\text{j}}$ | $\frac{7pi}{4}$ | $2\sqrt{2}\;\mathbf{\text{i}}-\frac{3\sqrt{2}}{2}\;\mathbf{\text{j}}$ |
  | $2pi$ | $4\;\mathbf{\text{i}}$ |  |  |
  images/CNX_Calc_Figure_13_01_001.jpg
2. The table of values for $\text{r}(t)=4\cos  \;2t\text{i}+3\;\sin  \;2\;t\text{j},$ $0\le t\le pi$ is as follows:
  |  |  |  |  |
  |---|---|---|---|
  | *t* | $\mathbf{\text{r}}(t)$ | *t* | $\mathbf{\text{r}}(t)$ |
  |  | $4\;\mathbf{\text{i}}$ | $\frac{pi}{2}$ | $-4\;\mathbf{\text{i}}$ |
  | $\frac{pi}{8}$ | $2\sqrt{2}\;\mathbf{\text{i}}+\frac{3\sqrt{2}}{2}\;\mathbf{\text{j}}$ | $\frac{5pi}{8}$ | $-2\sqrt{2}\;\mathbf{\text{i}}-\frac{3\sqrt{2}}{2}\;\mathbf{\text{j}}$ |
  | $\frac{pi}{4}$ | $3\;\mathbf{\text{j}}$ | $\frac{3pi}{4}$ | $-3\;\mathbf{\text{j}}$ |
  | $\frac{3pi}{8}$ | $-2\sqrt{2}\;\mathbf{\text{i}}+\frac{3\sqrt{2}}{2}\;\mathbf{\text{j}}$ | $\frac{7pi}{8}$ | $2\sqrt{2}\;\mathbf{\text{i}}-\frac{3\sqrt{2}}{2}\;\mathbf{\text{j}}$ |
  |  |  | $pi$ | $4\;\mathbf{\text{i}}$ |
  The graph of this curve is also an ellipse centered at the origin.
  images/CNX_Calc_Figure_13_01_002.jpg
3. We go through the same procedure for a three-dimensional vector function.
  |  |  |  |  |
  |---|---|---|---|
  | *t* | $\mathbf{\text{r}}(t)$ | *t* | $\mathbf{\text{r}}(t)$ |
  |  | $4\;\mathbf{\text{i}}$ | $pi$ | $-4\;\mathbf{\text{j}}+pi\;\mathbf{\text{k}}$ |
  | $\frac{pi}{4}$ | $2\sqrt{2}\;\mathbf{\text{i}}+2\sqrt{2}\;\mathbf{\text{j}}+\frac{pi}{4}\;\mathbf{\text{k}}$ | $\frac{5pi}{4}$ | $-2\sqrt{2}\;\mathbf{\text{i}}-2\sqrt{2}\;\mathbf{\text{j}}+\frac{5pi}{4}\;\mathbf{\text{k}}$ |
  | $\frac{pi}{2}$ | $4\;\mathbf{\text{j}}+\frac{pi}{2}\;\mathbf{\text{k}}$ | $\frac{3pi}{2}$ | $-4\;\mathbf{\text{j}}+\frac{3pi}{2}\;\mathbf{\text{k}}$ |
  | $\frac{3pi}{4}$ | $-2\sqrt{2}\;\mathbf{\text{i}}+2\sqrt{2}\;\mathbf{\text{j}}+\frac{3pi}{4}\;\mathbf{\text{k}}$ | $\frac{7pi}{4}$ | $2\sqrt{2}\;\mathbf{\text{i}}-2\sqrt{2}\;\mathbf{\text{j}}+\frac{7pi}{4}\;\mathbf{\text{k}}$ |
  | $2pi$ | $4\;\mathbf{\text{i}}+2pi\;\mathbf{\text{k}}$ |  |  |
  The values then repeat themselves, except for the fact that the coefficient of k is always increasing (Figure 3.3). This curve is called a *helix*. Notice that if the **k** component is eliminated, then the function becomes $\mathbf{\text{r}}(t)=\cos  \;t\;\mathbf{\text{i}}+\sin  \;t\;\mathbf{\text{j}},$ which is a unit circle centered at the origin.
  images/CNX_Calc_Figure_13_01_003.jpg

You may notice that the graphs in parts a. and b. are identical. This happens because the function describing curve b is a so-called *reparameterization* of the function describing curve a. In fact, any curve has an infinite number of reparameterizations; for example, we can replace *t* with $2t$ in any of the three previous curves without changing the shape of the curve. The interval over which *t* is defined may change, but that is all. We return to this idea later in this chapter when we study arc-length parameterization.

As mentioned, the name of the shape of the curve of the graph in Example 3.2c. is a *helix* (Figure 3.3). The curve resembles a spring, with a circular cross-section looking down along the *z*-axis. It is possible for a helix to be elliptical in cross-section as well. For example, the vector-valued function $\mathbf{\text{r}}(t)=4\;\cos  \;t\;\mathbf{\text{i}}+3\;\sin  \;t\;\mathbf{\text{j}}+t\;\mathbf{\text{k}}$ describes an elliptical helix. The projection of this helix into the $x,y\text{-plane}$ is an ellipse. Last, the arrows in the graph of this helix indicate the orientation of the curve as *t* progresses from 0 to $4pi.$

**Checkpoint 3.2.** Create a graph of the vector-valued function $\mathbf{\text{r}}(t)=({t}^{2}-1)\;\mathbf{\text{i}}+(2t-3)\;\mathbf{\text{j}},$ $0\le t\le 3.$

**Solution.**

![This figure is a graph of the function r(t) = (t^2-1)i + (2t-3)j, for the values of t from 0 to 3. The curve begins in the 3rd quadrant at the ordered pair (-1,-3) and increases up through the 1st quadrant. It is increasing and has arrows on the curve representing orientation to the right.](images/CNX_Calc_Figure_13_01_004.jpg)

**Hint.** Start by making a table of values, then graph the vectors for each value of *t*.

At this point, you may notice a similarity between vector-valued functions and parameterized curves. Indeed, given a vector-valued function $\mathbf{\text{r}}(t)=f(t)\;\mathbf{\text{i}}+g(t)\;\mathbf{\text{j}},$ we can define $x=f(t)$ and $y=g(t).$ If a restriction exists on the values of *t* (for example, *t* is restricted to the interval $[a,b]$ for some constants $a<b),$ then this restriction is enforced on the parameter. The graph of the parameterized function would then agree with the graph of the vector-valued function, except that the vector-valued graph would represent vectors rather than points. Since we can parameterize a curve defined by a function $y=f(x),$ it is also possible to represent an arbitrary plane curve by a vector-valued function.

### Limits and Continuity of a Vector-Valued Function

We now take a look at the *limit of a vector-valued function*. This is important to understand to study the calculus of vector-valued functions.

> **Definition.** A vector-valued function **r** approaches the limit **L** as *t* approaches *a,* written
> $$\lim_{t\to a}\;\mathbf{\text{r}}(t)=\mathbf{\text{L}},$$
> provided
> $$\lim_{t\to a}||\;\mathbf{\text{r}}(t)-\mathbf{\text{L}}||=0.$$

This is a rigorous definition of the limit of a vector-valued function. In practice, we use the following theorem:

> **Limit of a Vector-Valued Function.** Let *f, g,* and *h* be functions of *t.* Then the limit of the vector-valued function $\mathbf{\text{r}}(t)=f(t)\;\mathbf{\text{i}}+g(t)\;\mathbf{\text{j}}$ as *t* approaches *a* is given by
> $$\lim_{t\to a}\;\mathbf{\text{r}}(t)=[\lim_{t\to a}f(t)]\;\mathbf{\text{i}}+[\lim_{t\to a}g(t)]\;\mathbf{\text{j}},$$
> provided the limits $\lim_{t\to a}f(t)\;\text{and}\;\lim_{t\to a}g(t)$ exist. Similarly, the limit of the vector-valued function $\mathbf{\text{r}}(t)=f(t)\;\mathbf{\text{i}}+g(t)\;\mathbf{\text{j}}+h(t)\;\mathbf{\text{k}}$ as *t* approaches *a* is given by
> $$\lim_{t\to a}\;\mathbf{\text{r}}(t)=[\lim_{t\to a}f(t)]\;\mathbf{\text{i}}+[\lim_{t\to a}g(t)]\;\mathbf{\text{j}}+[\lim_{t\to a}h(t)]\;\mathbf{\text{k}},$$
> provided the limits $\lim_{t\to a}f(t),\;\lim_{t\to a}g(t)\text{and}\;\lim_{t\to a}h(t)$ exist.

In the following example, we show how to calculate the limit of a vector-valued function.

**Example 3.3.** *Evaluating the Limit of a Vector-Valued Function.* For each of the following vector-valued functions, calculate $\lim_{t\to 3}\;\mathbf{\text{r}}(t)$ for

1. $\mathbf{\text{r}}(t)=({t}^{2}-3t+4)\;\mathbf{\text{i}}+(4t+3)\;\mathbf{\text{j}}$
2. $\mathbf{\text{r}}(t)=\frac{2t-4}{t+1}\;\mathbf{\text{i}}+\frac{t}{{t}^{2}+1}\;\mathbf{\text{j}}+(4t-3)\;\mathbf{\text{k}}$

**Solution.** 1. Use Section 3.1 and substitute the value $t=3$ into the two component expressions:
  $$\begin{matrix}\lim_{t\to 3}\;\mathbf{\text{r}}(t) & =\lim_{t\to 3}[({t}^{2}-3t+4)\;\mathbf{\text{i}}+(4t+3)\;\mathbf{\text{j}}]\\ & =[\lim_{t\to 3}({t}^{2}-3t+4)]\;\mathbf{\text{i}}+[\lim_{t\to 3}(4t+3)]\;\mathbf{\text{j}}\\ & =4\;\mathbf{\text{i}}+15\;\mathbf{\text{j}}.\end{matrix}$$
2. Use Section 3.1 and substitute the value $t=3$ into the three component expressions:
  $$\begin{matrix}\lim_{t\to 3}\;\mathbf{\text{r}}(t) & =\lim_{t\to 3}(\frac{2t-4}{t+1}\;\mathbf{\text{i}}+\frac{t}{{t}^{2}+1}\;\mathbf{\text{j}}+(4t-3)\;\mathbf{\text{k}})\\ & =[\lim_{t\to 3}(\frac{2t-4}{t+1})]\;\mathbf{\text{i}}+[\lim_{t\to 3}(\frac{t}{{t}^{2}+1})]\;\mathbf{\text{j}}+[\lim_{t\to 3}(4t-3)]\;\mathbf{\text{k}}\\ & =\frac{1}{2}\;\mathbf{\text{i}}+\frac{3}{10}\;\mathbf{\text{j}}+9\;\mathbf{\text{k}}.\end{matrix}$$

**Checkpoint 3.3.** Calculate $\lim_{t\to -2}\;\mathbf{\text{r}}(t)$ for the function $\mathbf{\text{r}}(t)=\sqrt{{t}^{2}-3t-1}\;\mathbf{\text{i}}+(4t+3)\;\mathbf{\text{j}}+\sin  \;\frac{(t+1)pi}{2}\;\mathbf{\text{k}}.$

**Solution.** $\lim_{t\to -2}\;\mathbf{\text{r}}(t)=3\;\mathbf{\text{i}}-5\;\mathbf{\text{j}}-\mathbf{\text{k}}$

**Hint.** Use Section 3.1 from the preceding theorem.

Now that we know how to calculate the limit of a vector-valued function, we can define continuity at a point for such a function.

> **Definition.** Let *f, g,* and *h* be functions of *t.* Then, the vector-valued function $\mathbf{\text{r}}(t)=f(t)\;\mathbf{\text{i}}+g(t)\;\mathbf{\text{j}}$ is continuous at point $t=a$ if the following three conditions hold:
> 1. $\mathbf{\text{r}}(a)$ exists
> 2. $\lim_{t\to a}\;\mathbf{\text{r}}(t)$ exists
> 3. $\lim_{t\to a}\;\mathbf{\text{r}}(t)=\mathbf{\text{r}}(a)$
> Similarly, the vector-valued function $\mathbf{\text{r}}(t)=f(t)\;\mathbf{\text{i}}+g(t)\;\mathbf{\text{j}}+h(t)\;\mathbf{\text{k}}$ is continuous at point $t=a$ if the following three conditions hold:
> 1. $\mathbf{\text{r}}(a)$ exists
> 2. $\lim_{t\to a}\;\mathbf{\text{r}}(t)$ exists
> 3. $\lim_{t\to a}\;\mathbf{\text{r}}(t)=\mathbf{\text{r}}(a)$

### Key Concepts

- A vector-valued function is a function of the form $\mathbf{\text{r}}(t)=f(t)\;\mathbf{\text{i}}+g(t)\;\mathbf{\text{j}}$ or $\mathbf{\text{r}}(t)=f(t)\;\mathbf{\text{i}}+g(t)\;\mathbf{\text{j}}+h(t)\;\mathbf{\text{k}},$ where the component functions *f, g,* and *h* are real-valued functions of the parameter *t*.
- The graph of a vector-valued function of the form $\mathbf{\text{r}}(t)=f(t)\;\mathbf{\text{i}}+g(t)\;\mathbf{\text{j}}$ is called a *plane curve*. The graph of a vector-valued function of the form $\mathbf{\text{r}}(t)=f(t)\;\mathbf{\text{i}}+g(t)\;\mathbf{\text{j}}+h(t)\;\mathbf{\text{k}}$ is called a *space curve*.
- It is possible to represent an arbitrary plane curve by a vector-valued function.
- To calculate the limit of a vector-valued function, calculate the limits of the component functions separately.

### Key Equations

|  |  |
|---|---|
| **Vector-valued function** | $\mathbf{\text{r}}(t)=f(t)\;\mathbf{\text{i}}+g(t)\;\mathbf{\text{j}}\;\text{or}\;\mathbf{\text{r}}(t)=f(t)\;\mathbf{\text{i}}+g(t)\;\mathbf{\text{j}}+h(t)\;\mathbf{\text{k}},\;\text{or}\;\mathbf{\text{r}}(t)=\langle f(t),g(t)\rangle \;\text{or}\;\mathbf{\text{r}}(t)=\langle f(t),g(t),h(t)\rangle$ |
| **Limit of a vector-valued function** | $\lim_{t\to a}\;\mathbf{\text{r}}(t)=[\lim_{t\to a}f(t)]\;\mathbf{\text{i}}+[\lim_{t\to a}g(t)]\;\mathbf{\text{j}}\;\text{or}\;\lim_{t\to a}\;\mathbf{\text{r}}(t)=[\lim_{t\to a}f(t)]\;\mathbf{\text{i}}+[\lim_{t\to a}g(t)]\;\mathbf{\text{j}}+[\lim_{t\to a}h(t)]\;\mathbf{\text{k}}$ |

### Exercises

**1.** Give the component functions $x=f(t)$ and $y=g(t)$ for the vector-valued function $\mathbf{\text{r}}(t)=3\;\sec  \;t\;\mathbf{\text{i}}+2\;\tan  \;t\;\mathbf{\text{j}}.$

**Solution.** $f(t)=3\;\sec  \;t,g(t)=2\;\tan  \;t$

**2.** Given $\mathbf{\text{r}}(t)=3\;\sec  \;t\;\mathbf{\text{i}}+2\;\tan  \;t\;\mathbf{\text{j}},$ find the following values (if possible).

1. $\mathbf{\text{r}}(\frac{pi}{4})$
2. $\mathbf{\text{r}}(pi)$
3. $\mathbf{\text{r}}(\frac{pi}{2})$

**3.** Sketch the curve of the vector-valued function $\mathbf{\text{r}}(t)=3\;\sec  \;t\;\mathbf{\text{i}}+2\;\tan  \;t\;\mathbf{\text{j}}$ and give the orientation of the curve. Sketch asymptotes as a guide to the graph.

**Solution.**

![This figure is the graph of the function r(t) = 3sect i + 2tant j. The graph has two slant asymptotes. They are diagonal and pass through the origin. The curve has two parts, one to the left of the y-axis with a hyperbolic bend. Also, there is a second part of the curve to the right of the y-axis with a hyperbolic bend. The orientation is represented by arrows on the curve. Both curves have orientation that is rising.](images/CNX_Calc_Figure_13_01_201.jpg)

**4.** Evaluate $\lim_{t\to 0}\langle {e}^{t}\;,\frac{\sin  \;t}{t}\;,{e}^{-t}\rangle .$

**5.** Given the vector-valued function $\mathbf{\text{r}}(t)=\langle \cos  \;t,\sin  \;t\rangle ,$ find the following values:

1. $\lim_{t\to \frac{pi}{3}}\;\mathbf{\text{r}}(t)$
2. $\mathbf{\text{r}}(\frac{pi}{3})$
3. Is $\mathbf{\text{r}}(t)$ continuous at $t=\frac{pi}{3}?$
4. Graph $\mathbf{\text{r}}(t).$

**Solution.** a. $\langle \frac{1}{2},\frac{\sqrt{3}}{2}\rangle ,$ b. $\langle \frac{1}{2},\frac{\sqrt{3}}{2}\rangle ,$ c. Yes, the limit as *t* approaches $pi\text{/}3$ is equal to $\mathbf{\text{r}}(pi\text{/}3),$ d.

![This figure is a graph of a circle centered at the origin. The circle has radius of 1 and has counter-clockwise orientation with arrows representing the orientation.](images/CNX_Calc_Figure_13_01_202.jpg)

**6.** Given the vector-valued function $\mathbf{\text{r}}(t)=\langle t,{t}^{2}+1\rangle ,$ find the following values:

1. $\lim_{t\to -3}\;\mathbf{\text{r}}(t)$
2. $\mathbf{\text{r}}(-3)$
3. Is $\mathbf{\text{r}}(t)$ continuous at $t=-3?$
4. $\mathbf{\text{r}}(t+2)-\mathbf{\text{r}}(t)$

**7.** Let $\mathbf{\text{r}}(t)={e}^{t}\;\mathbf{\text{i}}+\sin  \;t\;\mathbf{\text{j}}+\ln  \;t\;\mathbf{\text{k}}.$ Find the following values:

1. $\mathbf{\text{r}}(\frac{pi}{4})$
2. $\lim_{t\to pi\text{/}4}\;\mathbf{\text{r}}(t)$
3. Is $\mathbf{\text{r}}(t)$ continuous at $t=\frac{pi}{4}?$

**Solution.** a. $\langle {e}^{pi\text{/}4},\frac{\sqrt{2}}{2},\ln  (\frac{pi}{4})\rangle ;$ b. $\langle {e}^{pi\text{/}4},\frac{\sqrt{2}}{2},\ln  (\frac{pi}{4})\rangle ;$ c. Yes

Find the limit of the following vector-valued functions at the indicated value of *t*.

**8.** $\lim_{t\to 4}\langle \sqrt{t-3},\frac{\sqrt{t}-2}{t-4},\tan  (\frac{pi}{t})\rangle$

**9.** $\lim_{t\to pi\text{/}2}\;\mathbf{\text{r}}(t)$ for $\mathbf{\text{r}}(t)={e}^{t}\;\mathbf{\text{i}}+\sin  \;t\;\mathbf{\text{j}}+\ln  \;t\;\mathbf{\text{k}}$

**Solution.** $\langle {e}^{pi\text{/}2},1,\ln  (\frac{pi}{2})\rangle$

**10.** $\lim_{t\to \infty }\langle {e}^{-2t},\frac{2t+3}{3t-1},\arctan  (2t)\rangle$

**11.** $\lim_{t\to {e}^{2}}\langle t\;\ln  (t),\frac{\ln  \;t}{{t}^{2}},\sqrt{\ln  \;({t}^{2})}\rangle$

**Solution.** $2{e}^{2}\;\mathbf{\text{i}}+\frac{2}{{e}^{4}}\;\mathbf{\text{j}}+2\;\mathbf{\text{k}}$

**12.** $\lim_{t\to pi\text{/}6}\langle {\cos  }^{2}t,{\sin  }^{2}t,1\rangle$

**13.** $\lim_{t\to \infty }\;\mathbf{\text{r}}(t)$ for $\mathbf{\text{r}}(t)=2{e}^{-t}\;\mathbf{\text{i}}+{e}^{-t}\;\mathbf{\text{j}}+\ln  (t-1)\;\mathbf{\text{k}}$

**Solution.** The limit does not exist because the limit of $\ln  (t-1)$ as *t* approaches infinity does not exist.

**14.** Describe the curve defined by the vector-valued function $\mathbf{\text{r}}(t)=(1+t)\;\mathbf{\text{i}}+(2+5t)\;\mathbf{\text{j}}+(-1+6t)\;\mathbf{\text{k}}.$

Find the domain of the vector-valued functions.

**15.** Domain: $\mathbf{\text{r}}(t)=\langle {t}^{2},\tan  \;t,\ln  \;t\rangle$

**Solution.** $t>0,t\ne (2k+1)\frac{pi}{2},$ where k is an integer

**16.** Domain: $\mathbf{\text{r}}(t)=\langle {t}^{2},\sqrt{t-3},\frac{3}{2t+1}\rangle$

**17.** Domain: $\mathbf{\text{r}}(t)=\langle \csc  (t),\frac{1}{\sqrt{t-3}},\ln  (t-2)\rangle$

**Solution.** $t>3,t\ne npi,$ where *n* is an integer

Let $\mathbf{\text{r}}(t)=\langle \cos  \;t,t,\sin  \;t\rangle$ and use it to answer the following questions.

**18.** For what values of *t* is $\mathbf{\text{r}}(t)$ continuous?

**19.** Sketch the graph of $\mathbf{\text{r}}(t).$

**Solution.**

![This figure has two graphs. The first graph is labeled “cross section” and is a circle centered at the origin with radius of 1. It has counter-clockwise orientation. The section graph is labeled “side view” and is a 3 dimensional helix. The helix has counterclockwise orientation.](images/CNX_Calc_Figure_13_01_203.jpg)

**20.** Find the domain of $\mathbf{\text{r}}(t)=2{e}^{-t}\;\mathbf{\text{i}}+{e}^{-t}\;\mathbf{\text{j}}+\ln  (t-1)\;\mathbf{\text{k}}.$

**21.** For what values of *t* is $\mathbf{\text{r}}(t)=2{e}^{-t}\;\mathbf{\text{i}}+{e}^{-t}\;\mathbf{\text{j}}+\ln  (t-1)\;\mathbf{\text{k}}$ continuous?

**Solution.** All *t* such that $t\in (1,\infty )$

Eliminate the parameter *t*, write the equation in Cartesian coordinates, then sketch the graphs of the vector-valued functions.

**22.** $\mathbf{\text{r}}(t)=2t\;\mathbf{\text{i}}+{t}^{2}\;\mathbf{\text{j}}$ (*Hint:* Let $x=2t$ and $y={t}^{2}.$ Solve the first equation for *x* in terms of *t* and substitute this result into the second equation.)

**23.** $\mathbf{\text{r}}(t)={t}^{3}\;\mathbf{\text{i}}+2t\;\mathbf{\text{j}}$

**Solution.** $y=2\sqrt[3]{x},$ a variation of the cube-root function

![This figure is the graph of y = 2 times the cube root of x. It is an increasing function passing through the origin. The curve becomes more vertical near the origin. It has orientation to the right represented with arrows on the curve.](images/CNX_Calc_Figure_13_01_205.jpg)

**24.** $\mathbf{\text{r}}(t)=2(\sinh  \;t)\;\mathbf{\text{i}}+2(\cosh  \;t)\;\mathbf{\text{j}},t>0$

**25.** $\mathbf{\text{r}}(t)=3(\cos  \;t)\;\mathbf{\text{i}}+3(\sin  \;t)\;\mathbf{\text{j}}$

**Solution.** ${x}^{2}+{y}^{2}=9,$ a circle centered at $(0,0)$ with radius 3, and a counterclockwise orientation

![This figure is the graph of x^2 + y^2 = 9. It is a circle centered at the origin with radius 3. It has orientation counter-clockwise represented with arrows on the curve.](images/CNX_Calc_Figure_13_01_207.jpg)

**26.** $\mathbf{\text{r}}(t)=\langle 3\;\sin  \;t,3\;\cos  \;t\rangle$

Use a graphing utility to sketch each of the following vector-valued functions:

**27.** **[T]** $\text{r}(t)=\left( 2\;{\cos  }^{2}\;t \right)\;\text{i}+(2-\sqrt{t})\;\text{j}$

**Solution.**

![This figure is the graph of r(t) = 2cost^2 i + (2 – the square root of t) j. The curve spirals in the first quadrant, touching the y-axis. As the curve gets closer to the x-axis, the spirals become tighter. It has the look of a spring being compressed. The arrows on the curve represent orientation going downward.](images/CNX_Calc_Figure_13_01_208.jpg)

**28.** **[T]** $\mathbf{\text{r}}(t)=\langle {e}^{\cos  (3t)},{e}^{-\sin  (t)}\rangle$

**29.** **[T]** $\mathbf{\text{r}}(t)=\langle 2-\sin  (2t),3+2\;\cos  \;t\rangle$

**Solution.**

![This figure has two graphs. The first is 3 dimensional and is a curve making a figure eight on its side inside of a box. The box represents the first octant. The second graph is 2 dimensional. It represents the same curve from a “view in the yt plane”. The horizontal axis is labeled “t”. The curve is connected and crosses over itself in the first quadrant resembling a figure eight.](images/CNX_Calc_Figure_13_01_210.jpg)

Find a vector-valued function that traces out the given curve in the indicated direction.

**30.** $4{x}^{2}+9{y}^{2}=36;$ clockwise and counterclockwise

**31.** $\mathbf{\text{r}}(t)=\langle t,{t}^{2}\rangle ;$ from left to right

**Solution.** For left to right, $y={x}^{2},$ where t increases

**32.** The line through *P* and *Q* where *P* is $(1,4,-2)$ and *Q* is $(3,9,6)$

Consider the curve described by the vector-valued function $\mathbf{\text{r}}(t)=(50{e}^{-t}\cos  \;t)\;\mathbf{\text{i}}+(50{e}^{-t}\sin  \;t)\;\mathbf{\text{j}}+(5-5{e}^{-t})\;\mathbf{\text{k}}.$

**33.** What is the initial point of the path corresponding to $\mathbf{\text{r}}(0)?$

**Solution.** $(50,0,0)$

**34.** What is $\lim_{t\to \infty }\;\mathbf{\text{r}}(t)?$

**35.** **[T]** Use technology to sketch the curve.

**Solution.**

![This figure is a graph in the 3 dimensional coordinate system. It is a curve starting at the middle of the box and curving towards the upper left corner The box represents an octant of the coordinate system.](images/CNX_Calc_Figure_13_01_211.jpg)

**36.** Eliminate the parameter *t* to show that $z=5-\frac{r}{10}$ where ${r}^{2}={x}^{2}+{y}^{2}.$

**37.** **[T]** Let $r(t)=\cos  \;t\;\mathbf{\text{i}}+\sin  \;t\;\mathbf{\text{j}}+0.3\;\sin  (2t)\;\mathbf{\text{k}}.$ Use technology to graph the curve (called the *roller-coaster curve*) over the interval $[0,2pi).$ Choose at least two views to determine the peaks and valleys.

**Solution.**

![This figure has two graphs. The first is 3 dimensional and is a connected curve with counter-clockwise orientation inside of a box. The second graph is 3 dimensional. It represents the same curve from different view of the box. From the side of the box the curve is connected and has depth to it.](images/CNX_Calc_Figure_13_01_212.jpg)

**38.** **[T]** Use the result of the preceding problem to construct an equation of a roller coaster with a steep drop from the peak and steep incline from the “valley.” Then, use technology to graph the equation.

**39.** Use the results of the preceding two problems to construct an equation of a path of a roller coaster with more than two turning points (peaks and valleys).

**Solution.** One possibility is $r(t)=\cos  \;t\;\mathbf{\text{i}}+\sin  \;t\;\mathbf{\text{j}}+\sin  (4t)\;\mathbf{\text{k}}.$ By increasing the coefficient of *t* in the third component, the number of turning points will increase.

![This figure is a 3 dimensional graph. It is a connected curve inside of a box. The curve has orientation. As the orientation travels around the curve, it does go up and down in depth.](images/CNX_Calc_Figure_13_01_214.jpg)

**40.** 1. Graph the curve $\mathbf{\text{r}}(t)=(4+\cos  (18t))\cos  (t)\;\mathbf{\text{i}}+(4+\cos  (18t)\sin  (t))\;\mathbf{\text{j}}+0.3\;\sin  (18t)\;\mathbf{\text{k}}$ using two viewing angles of your choice to see the overall shape of the curve.
2. Does the curve resemble a “slinky”?
3. What changes to the equation should be made to increase the number of coils of the slinky?

### Key Terms

- **component functions** — the component functions of the vector-valued function $\mathbf{\text{r}}(t)=f(t)\;\mathbf{\text{i}}+g(t)\;\mathbf{\text{j}}$ are $f(t)$ and $g(t),$ and the component functions of the vector-valued function $\mathbf{\text{r}}(t)=f(t)\;\mathbf{\text{i}}+g(t)\;\mathbf{\text{j}}+h(t)\;\mathbf{\text{k}}$ are $f(t),$ $g(t)$ and $h(t)$
- **helix** — a three-dimensional curve in the shape of a spiral
- **limit of a vector-valued function** — a vector-valued function $\mathbf{\text{r}}(t)$ has a limit **L** as *t* approaches *a* if $\lim_{t\to a}|\;\mathbf{\text{r}}(t)-\mathbf{\text{L}}|=0$
- **plane curve** — the set of ordered pairs $(f(t),g(t))$ together with their defining parametric equations $x=f(t)$ and $y=g(t)$
- **reparameterization** — an alternative parameterization of a given vector-valued function
- **space curve** — the set of ordered triples $(f(t),g(t),h(t))$ together with their defining parametric equations $x=f(t),$ $y=g(t)$ and $z=h(t)$
- **vector parameterization** — any representation of a plane or space curve using a vector-valued function
- **vector-valued function** — a function of the form $\mathbf{\text{r}}(t)=f(t)\;\mathbf{\text{i}}+g(t)\;\mathbf{\text{j}}$ or $\mathbf{\text{r}}(t)=f(t)\;\mathbf{\text{i}}+g(t)\;\mathbf{\text{j}}+h(t)\;\mathbf{\text{k}},$ where the component functions *f, g,* and *h* are real-valued functions of the parameter *t*


## 3.2. Calculus of Vector-Valued Functions


**Learning Objectives.**

- Write an expression for the derivative of a vector-valued function.
- Find the tangent vector at a point for a given position vector.
- Find the unit tangent vector at a point for a given position vector and explain its significance.
- Calculate the definite integral of a vector-valued function.

To study the calculus of vector-valued functions, we follow a similar path to the one we took in studying real-valued functions. First, we define the derivative, then we examine applications of the derivative, then we move on to defining integrals. However, we will find some interesting new ideas along the way as a result of the vector nature of these functions and the properties of space curves.

### Derivatives of Vector-Valued Functions

Now that we have seen what a vector-valued function is and how to take its limit, the next step is to learn how to differentiate a vector-valued function. The definition of the derivative of a vector-valued function is nearly identical to the definition of a real-valued function of one variable. However, because the range of a vector-valued function consists of vectors, the same is true for the range of the derivative of a vector-valued function.

> **Definition.** The *derivative of a vector-valued function* $\mathbf{\text{r}}(t)$ is
> $$\mathbf{{r}^{\prime }}(t)=\lim_{\Delta t\to 0}\frac{\mathbf{\text{r}}(t+\Delta t)-\mathbf{\text{r}}(t)}{\Delta t},$$
> provided the limit exists. If $\mathbf{{r}^{\prime }}(t)$ exists, then **r** is differentiable at *t.* If $\mathbf{{r}^{\prime }}(t)$ exists for all *t* in an open interval $(a,b),$ then **r** is differentiable over the interval $(a,b).$ For the function to be differentiable over the closed interval $[a,b],$ the following two limits must exist as well:
> $$\mathbf{{r}^{\prime }}(a)=\lim_{\Delta t\to {0}^{+}}\frac{\mathbf{\text{r}}(a+\Delta t)-\mathbf{\text{r}}(a)}{\Delta t}\;\text{and}\;\mathbf{{r}^{\prime }}(b)=\lim_{\Delta t\to {0}^{-}}\frac{\mathbf{\text{r}}(b+\Delta t)-\mathbf{\text{r}}(b)}{\Delta t}.$$

Many of the rules for calculating derivatives of real-valued functions can be applied to calculating the derivatives of vector-valued functions as well. Recall that the derivative of a real-valued function can be interpreted as the slope of a tangent line or the instantaneous rate of change of the function. The derivative of a vector-valued function can be understood to be an instantaneous rate of change as well; for example, when the function represents the position of an object at a given point in time, the derivative represents its velocity at that same point in time.

We now demonstrate taking the derivative of a vector-valued function.

**Example 3.4.** *Finding the Derivative of a Vector-Valued Function.* Use the definition to calculate the derivative of the function

$$\mathbf{\text{r}}(t)=(3t+4)\;\mathbf{\text{i}}+({t}^{2}-4t+3)\;\mathbf{\text{j}}.$$

**Solution.** Let’s use Section 3.2:

$$\begin{matrix}\mathbf{{r}^{\prime }}(t) & =\lim_{\Delta t\to 0}\frac{\mathbf{\text{r}}(t+\Delta t)-\mathbf{\text{r}}(t)}{\Delta t}\\ & =\lim_{\Delta t\to 0}\frac{[(3(t+\Delta t)+4)\;\mathbf{\text{i}}+({(t+\Delta t)}^{2}-4(t+\Delta t)+3)\;\mathbf{\text{j}}]-[(3t+4)\;\mathbf{\text{i}}+({t}^{2}-4t+3)\;\mathbf{\text{j}}]}{\Delta t}\\ & =\lim_{\Delta t\to 0}\frac{(3t+3\Delta t+4)\;\mathbf{\text{i}}-(3t+4)\;\mathbf{\text{i}}+({t}^{2}+2t\Delta t+{(\Delta t)}^{2}-4t-4\Delta t+3)\;\mathbf{\text{j}}-({t}^{2}-4t+3)\;\mathbf{\text{j}}}{\Delta t}\\ & =\lim_{\Delta t\to 0}\frac{(3\Delta t)\;\mathbf{\text{i}}+(2t\Delta t+{(\Delta t)}^{2}-4\Delta t)\;\mathbf{\text{j}}}{\Delta t}\\ & =\lim_{\Delta t\to 0}(3\;\mathbf{\text{i}}+(2t+\Delta t-4)\;\mathbf{\text{j}})\\ & =3\;\mathbf{\text{i}}+(2t-4)\;\mathbf{\text{j}}.\end{matrix}$$

**Checkpoint 3.4.** Use the definition to calculate the derivative of the function $\mathbf{\text{r}}(t)=(2{t}^{2}+3)\;\mathbf{\text{i}}+(5t-6)\;\mathbf{\text{j}}.$

**Solution.** $\mathbf{{r}^{\prime }}(t)=4t\;\mathbf{\text{i}}+5\;\mathbf{\text{j}}$

**Hint.** Use Section 3.2.

Notice that in the calculations in Example 3.4, we could also obtain the answer by first calculating the derivative of each component function, then putting these derivatives back into the vector-valued function. This is always true for calculating the derivative of a vector-valued function, whether it is in two or three dimensions. We state this in the following theorem. The proof of this theorem follows directly from the definitions of the limit of a vector-valued function and the derivative of a vector-valued function.

> **Differentiation of Vector-Valued Functions.** Let *f, g,* and *h* be differentiable functions of *t.*
> 1. If $\mathbf{\text{r}}(t)=f(t)\;\mathbf{\text{i}}+g(t)\;\mathbf{\text{j}},$ then $\mathbf{{r}^{\prime }}(t)={f}^{\prime }(t)\;\mathbf{\text{i}}+{g}^{\prime }(t)\;\mathbf{\text{j}}.$
> 2. If $\mathbf{\text{r}}(t)=f(t)\;\mathbf{\text{i}}+g(t)\;\mathbf{\text{j}}+h(t)\;\mathbf{\text{k}},$ then $\mathbf{{r}^{\prime }}(t)={f}^{\prime }(t)\;\mathbf{\text{i}}+{g}^{\prime }(t)\;\mathbf{\text{j}}+{h}^{\prime }(t)\;\mathbf{\text{k}}.$

**Example 3.5.** *Calculating the Derivative of Vector-Valued Functions.* Use Section 3.2 to calculate the derivative of each of the following functions.

1. $\mathbf{\text{r}}(t)=(6t+8)\;\mathbf{\text{i}}+(4{t}^{2}+2t-3)\;\mathbf{\text{j}}$
2. $\mathbf{\text{r}}(t)=3\;\cos  \;t\;\mathbf{\text{i}}+4\;\sin  \;t\;\mathbf{\text{j}}$
3. $\mathbf{\text{r}}(t)={e}^{t}\sin  \;t\;\mathbf{\text{i}}+{e}^{t}\cos  \;t\;\mathbf{\text{j}}-{e}^{2t}\;\mathbf{\text{k}}$

**Solution.** We use Section 3.2 and what we know about differentiating functions of one variable.

1. The first component of $\mathbf{\text{r}}(t)=(6t+8)\;\mathbf{\text{i}}+(4{t}^{2}+2t-3)\;\mathbf{\text{j}}$ is $f(t)=6t+8.$ The second component is $g(t)=4{t}^{2}+2t-3.$ We have ${f}^{\prime }(t)=6$ and ${g}^{\prime }(t)=8t+2,$ so the theorem gives $\mathbf{{r}^{\prime }}(t)=6\;\mathbf{\text{i}}+(8t+2)\;\mathbf{\text{j}}.$
2. The first component is $f(t)=3\;\cos  \;t$ and the second component is $g(t)=4\;\sin  \;t.$ We have ${f}^{\prime }(t)=-3\;\sin  \;t$ and ${g}^{\prime }(t)=4\;\cos  \;t,$ so we obtain $\mathbf{{r}^{\prime }}(t)=-3\;\sin  \;t\;\mathbf{\text{i}}+4\;\cos  \;t\;\mathbf{\text{j}}.$
3. The first component of $\mathbf{\text{r}}(t)={e}^{t}\sin  \;t\;\mathbf{\text{i}}+{e}^{t}\cos  \;t\;\mathbf{\text{j}}-{e}^{2t}\;\mathbf{\text{k}}$ is $f(t)={e}^{t}\sin  \;t,$ the second component is $g(t)={e}^{t}\cos  \;t,$ and the third component is $h(t)=-{e}^{2t}.$ We have ${f}^{\prime }(t)={e}^{t}(\sin  \;t+\cos  \;t),$ ${g}^{\prime }(t)={e}^{t}(\cos  \;t-\sin  \;t),$ and ${h}^{\prime }(t)=-2{e}^{2t},$ so the theorem gives $\mathbf{{r}^{\prime }}(t)={e}^{t}(\sin  \;t+\cos  \;t)\;\mathbf{\text{i}}+{e}^{t}(\cos  \;t-\sin  \;t)\;\mathbf{\text{j}}-2{e}^{2t}\;\mathbf{\text{k}}.$

**Checkpoint 3.5.** Calculate the derivative of the function

$$\mathbf{\text{r}}(t)=(t\;\ln  \;t)\;\mathbf{\text{i}}+(5{e}^{t})\;\mathbf{\text{j}}+(\cos  \;t-\sin  \;t)\;\mathbf{\text{k}}.$$

**Solution.** $\mathbf{{r}^{\prime }}(t)=(1+\ln  \;t)\;\mathbf{\text{i}}+5{e}^{t}\;\mathbf{\text{j}}-(\sin  \;t+\cos  \;t)\;\mathbf{\text{k}}$

**Hint.** Identify the component functions and use Section 3.2.

We can extend to vector-valued functions the properties of the derivative that we presented in the Introduction to Derivatives. In particular, the constant multiple rule, the sum and difference rules, the product rule, and the chain rule all extend to vector-valued functions. However, in the case of the product rule, there are actually three extensions: (1) for a real-valued function multiplied by a vector-valued function, (2) for the dot product of two vector-valued functions, and (3) for the cross product of two vector-valued functions.

> **Properties of the Derivative of Vector-Valued Functions.** Let **r** and **u** be differentiable vector-valued functions of *t*, let *f* be a differentiable real-valued function of *t,* and let *c* be a scalar.
> $$\begin{matrix}\text{i.} &  & \frac{d}{dt}[c\;\mathbf{\text{r}}(t)] & = & c\;\mathbf{{r}^{\prime }}(t) &  & \text{Scalar multiple}\\\text{ii.} &  & \frac{d}{dt}[\;\mathbf{\text{r}}(t)\pm \;\mathbf{\text{u}}(t)] & = & \mathbf{{r}^{\prime }}(t)\pm \;\mathbf{{u}^{\prime }}(t) &  & \text{Sum and difference}\\\text{iii.} &  & \frac{d}{dt}[f(t)\;\mathbf{\text{u}}(t)] & = & {f}^{\prime }(t)\;\mathbf{\text{u}}(t)+f(t)\;\mathbf{{u}^{\prime }}(t) &  & \text{Scalar product}\\\text{iv.} &  & \frac{d}{dt}[\;\mathbf{\text{r}}(t)\cdot  \;\mathbf{\text{u}}(t)] & = & \mathbf{{r}^{\prime }}(t)\cdot  \;\mathbf{\text{u}}(t)+\;\mathbf{\text{r}}(t)\cdot  \;\mathbf{{u}^{\prime }}(t) &  & \text{Dot product}\\\text{v.} &  & \frac{d}{dt}[\;\mathbf{\text{r}}(t)\;\times \;\mathbf{\text{u}}(t)] & = & \mathbf{{r}^{\prime }}(t)\;\times \;\mathbf{\text{u}}(t)+\;\mathbf{\text{r}}(t)\;\times \;\mathbf{{u}^{\prime }}(t) &  & \text{Cross product}\\\text{vi.} &  & \frac{d}{dt}[\;\mathbf{\text{r}}(f(t))] & = & \mathbf{{r}^{\prime }}(f(t))\cdot  {f}^{\prime }(t) &  & \text{Chain rule}\\\text{vii.} &  & \text{If}\;\mathbf{\text{r}}(t)\cdot  \;\mathbf{\text{r}}(t) & = & c,\;\text{then}\;\mathbf{\text{r}}(t)\cdot  \;\mathbf{{r}^{\prime }}(t)=0. &  & \end{matrix}$$

#### Proof

The proofs of the first two properties follow directly from the definition of the derivative of a vector-valued function. The third property can be derived from the first two properties, along with the product rule from the Introduction to Derivatives. Let $\mathbf{\text{u}}(t)=g(t)\;\mathbf{\text{i}}+h(t)\;\mathbf{\text{j}}.$ Then

$$\begin{matrix}\frac{d}{dt}[f(t)\;\mathbf{\text{u}}(t)] & =\frac{d}{dt}[f(t)(g(t)\;\mathbf{\text{i}}+h(t)\;\mathbf{\text{j}})]\\ & =\frac{d}{dt}[f(t)g(t)\;\mathbf{\text{i}}+f(t)h(t)\;\mathbf{\text{j}}]\\ & =\frac{d}{dt}[f(t)g(t)]\;\mathbf{\text{i}}+\frac{d}{dt}[f(t)h(t)]\;\mathbf{\text{j}}\\ & =({f}^{\prime }(t)g(t)+f(t){g}^{\prime }(t))\;\mathbf{\text{i}}+({f}^{\prime }(t)h(t)+f(t){h}^{\prime }(t))\;\mathbf{\text{j}}\\ & ={f}^{\prime }(t)\;\mathbf{\text{u}}(t)+f(t)\;\mathbf{{u}^{\prime }}(t).\end{matrix}$$

To prove property iv. let $\mathbf{\text{r}}(t)={f}_{1}(t)\;\mathbf{\text{i}}+{g}_{1}(t)\;\mathbf{\text{j}}$ and $\mathbf{\text{u}}(t)={f}_{2}(t)\;\mathbf{\text{i}}+{g}_{2}(t)\;\mathbf{\text{j}}.$ Then

$$\begin{matrix}\frac{d}{dt}[\;\mathbf{\text{r}}(t)\cdot  \;\mathbf{\text{u}}(t)] & =\frac{d}{dt}[{f}_{1}(t){f}_{2}(t)+{g}_{1}(t){g}_{2}(t)]\\ & ={f}_{1}{}^{\prime }(t){f}_{2}(t)+{f}_{1}(t){f}_{2}{}^{\prime }(t)+{g}_{1}{}^{\prime }(t){g}_{2}(t)+{g}_{1}(t){g}_{2}{}^{\prime }(t)\\ & ={f}_{1}{}^{\prime }(t){f}_{2}(t)+{g}_{1}{}^{\prime }(t){g}_{2}(t)+{f}_{1}(t){f}_{2}{}^{\prime }(t)+{g}_{1}(t){g}_{2}{}^{\prime }(t)\\ & =({f}_{1}{}^{\prime }\;\mathbf{\text{i}}+{g}_{1}{}^{\prime }\;\mathbf{\text{j}})\cdot  ({f}_{2}\;\mathbf{\text{i}}+{g}_{2}\;\mathbf{\text{j}})+({f}_{1}\;\mathbf{\text{i}}+{g}_{1}\;\mathbf{\text{j}})\cdot  ({f}_{2}{}^{\prime }\;\mathbf{\text{i}}+{g}_{2}{}^{\prime }\;\mathbf{\text{j}})\\ & =\mathbf{{r}^{\prime }}(t)\cdot  \;\mathbf{\text{u}}(t)+\;\mathbf{\text{r}}(t)\cdot  \;\mathbf{{u}^{\prime }}(t).\end{matrix}$$

The proof of property v. is similar to that of property iv. Property vi. can be proved using the chain rule. Last, property vii. follows from property iv:

$$\begin{matrix}\frac{d}{dt}[\;\mathbf{\text{r}}(t)\cdot  \;\mathbf{\text{r}}(t)] & = & \frac{d}{dt}[c]\\\mathbf{{r}^{\prime }}(t)\cdot  \;\mathbf{\text{r}}(t)+\;\mathbf{\text{r}}(t)\cdot  \;\mathbf{{r}^{\prime }}(t) & = & 0\\2\;\mathbf{\text{r}}(t)\cdot  \;\mathbf{{r}^{\prime }}(t) & = & 0\\\mathbf{\text{r}}(t)\cdot  \;\mathbf{{r}^{\prime }}(t) & = & 0.\end{matrix}$$

□

Now for some examples using these properties.

**Example 3.6.** *Using the Properties of Derivatives of Vector-Valued Functions.* Given the vector-valued functions

$$\mathbf{\text{r}}(t)=(6t+8)\;\mathbf{\text{i}}+(4{t}^{2}+2t-3)\;\mathbf{\text{j}}+5t\;\mathbf{\text{k}}$$

and

$$\mathbf{\text{u}}(t)=({t}^{2}-3)\;\mathbf{\text{i}}+(2t+4)\;\mathbf{\text{j}}+({t}^{3}-3t)\;\mathbf{\text{k}},$$

calculate each of the following derivatives using the properties of the derivative of vector-valued functions.

1. $\frac{d}{dt}[\;\mathbf{\text{r}}(t)\cdot  \;\mathbf{\text{u}}(t)]$
2. $\frac{d}{dt}[\;\mathbf{\text{u}}(t)\;\times \;\mathbf{{u}^{\prime }}(t)]$

**Solution.** 1. We have $\mathbf{{r}^{\prime }}(t)=6\;\mathbf{\text{i}}+(8t+2)\;\mathbf{\text{j}}+5\;\mathbf{\text{k}}$ and $\mathbf{{u}^{\prime }}(t)=2t\;\mathbf{\text{i}}+2\;\mathbf{\text{j}}+(3{t}^{2}-3)\;\mathbf{\text{k}}.$ Therefore, according to property iv.:
  $$\begin{matrix}\frac{d}{dt}[\;\mathbf{\text{r}}(t)\cdot  \;\mathbf{\text{u}}(t)] & =\mathbf{{r}^{\prime }}(t)\cdot  \;\mathbf{\text{u}}(t)+\;\mathbf{\text{r}}(t)\cdot  \;\mathbf{{u}^{\prime }}(t)\\ & =(6\;\mathbf{\text{i}}+(8t+2)\;\mathbf{\text{j}}+5\;\mathbf{\text{k}})\cdot  (({t}^{2}-3)\;\mathbf{\text{i}}+(2t+4)\;\mathbf{\text{j}}+({t}^{3}-3t)\;\mathbf{\text{k}})\\ & \;+((6t+8)\;\mathbf{\text{i}}+(4{t}^{2}+2t-3)\;\mathbf{\text{j}}+5t\;\mathbf{\text{k}})\cdot  (2t\;\mathbf{\text{i}}+2\;\mathbf{\text{j}}+(3{t}^{2}-3)\;\mathbf{\text{k}})\\ & =6({t}^{2}-3)+(8t+2)(2t+4)+5({t}^{3}-3t)\\ & \;+2t(6t+8)+2(4{t}^{2}+2t-3)+5t(3{t}^{2}-3)\\ & =20{t}^{3}+42{t}^{2}+26t-16.\end{matrix}$$
2. First, we need to adapt property v. for this problem:
  $$\frac{d}{dt}[\;\mathbf{\text{u}}(t)\;\times \;\mathbf{{u}^{\prime }}(t)]=\mathbf{{u}^{\prime }}(t)\;\times \;\mathbf{{u}^{\prime }}(t)+\;\mathbf{\text{u}}(t)\;\times \;\mathbf{\text{u}\prime\prime }(t).$$
  Recall that the cross product of any vector with itself is zero. Furthermore, $\mathbf{\text{u}\prime\prime }(t)$ represents the second derivative of $\mathbf{\text{u}}(t)\text{:}$
  $$\mathbf{\text{u}\prime\prime }(t)=\frac{d}{dt}[\;\mathbf{{u}^{\prime }}(t)]=\frac{d}{dt}[2t\;\mathbf{\text{i}}+2\;\mathbf{\text{j}}+(3{t}^{2}-3)\;\mathbf{\text{k}}]=2\;\mathbf{\text{i}}+6t\;\mathbf{\text{k}}.$$
  Therefore,
  $$\begin{matrix}\frac{d}{dt}[\;\mathbf{\text{u}}(t)\;\times \;\mathbf{{u}^{\prime }}(t)] & =\mathbf{0}+(({t}^{2}-3)\;\mathbf{\text{i}}+(2t+4)\;\mathbf{\text{j}}+({t}^{3}-3t)\;\mathbf{\text{k}})\;\times \;(2\;\mathbf{\text{i}}+6t\;\mathbf{\text{k}})\\ & =|\begin{matrix}\mathbf{\text{i}} & \mathbf{\text{j}} & \mathbf{\text{k}}\\{t}^{2}-3 & 2t+4 & {t}^{3}-3t\\2 & 0 & 6t\end{matrix}|\\ & =6t(2t+4)\;\mathbf{\text{i}}-(6t({t}^{2}-3)-2({t}^{3}-3t))\;\mathbf{\text{j}}-2(2t+4)\;\mathbf{\text{k}}\\ & =(12{t}^{2}+24t)\;\mathbf{\text{i}}+(12t-4{t}^{3})\;\mathbf{\text{j}}-(4t+8)\;\mathbf{\text{k}}.\end{matrix}$$

**Checkpoint 3.6.** Given the vector-valued functions $\mathbf{\text{r}}(t)=\cos  \;t\;\mathbf{\text{i}}+\sin  \;t\;\mathbf{\text{j}}-{e}^{2t}\;\mathbf{\text{k}}$ and $\mathbf{\text{u}}(t)=t\;\mathbf{\text{i}}+\sin  \;t\;\mathbf{\text{j}}+\cos  \;t\;\mathbf{\text{k}},$ calculate $\frac{d}{dt}[\;\mathbf{\text{r}}(t)\cdot  \;\mathbf{{r}^{\prime }}(t)]$ and $\frac{d}{dt}[\;\mathbf{\text{u}}(t)\;\times \;\mathbf{\text{r}}(t)].$

**Solution.** $\frac{d}{dt}[\;\mathbf{\text{r}}(t)\cdot  \;\mathbf{{r}^{\prime }}(t)]=8{e}^{4t}$

$\begin{matrix}\frac{d}{dt}[\;\mathbf{\text{u}}(t)\;\times \;\mathbf{\text{r}}(t)]\\=-({e}^{2t}(\cos  \;t+2\;\sin  \;t)+\cos  \;2t)\;\mathbf{\text{i}}+({e}^{2t}(2t+1)-\sin  \;2t)\;\mathbf{\text{j}}+(t\;\cos  \;t+\sin  \;t-\cos  \;2t)\;\mathbf{\text{k}}\end{matrix}$

**Hint.** Follow the same steps as in Example 3.6.

### Tangent Vectors and Unit Tangent Vectors

Recall from the Introduction to Derivatives that the derivative at a point can be interpreted as the slope of the tangent line to the graph at that point. In the case of a vector-valued function, the derivative provides a tangent vector to the curve represented by the function. Consider the vector-valued function $\mathbf{\text{r}}(t)=\cos  \;t\;\mathbf{\text{i}}+\sin  \;t\;\mathbf{\text{j}}.$ The derivative of this function is $\mathbf{{r}^{\prime }}(t)=-\sin  \;t\;\mathbf{\text{i}}+\cos  \;t\;\mathbf{\text{j}}.$ If we substitute the value $t=pi\text{/}6$ into both functions we get

$$\mathbf{\text{r}}(\frac{pi}{6})=\frac{\sqrt{3}}{2}\;\mathbf{\text{i}}+\frac{1}{2}\;\mathbf{\text{j}}\;\text{and}\;\mathbf{{r}^{\prime }}(\frac{pi}{6})=-\frac{1}{2}\;\mathbf{\text{i}}+\frac{\sqrt{3}}{2}\;\mathbf{\text{j}}.$$

The graph of this function appears in Figure 3.4, along with the vectors $\mathbf{\text{r}}(\frac{pi}{6})$ and $\mathbf{{r}^{\prime }}(\frac{pi}{6}).$

![The tangent line at a point is calculated from the derivative of the vector-valued function $\mathbf{\text{r}}(t).$](images/CNX_Calc_Figure_13_02_001.jpg)

Notice that the vector $\mathbf{{r}^{\prime }}(\frac{pi}{6})$ is tangent to the circle at the point corresponding to $t=pi\text{/}6.$ This is an example of a *tangent vector* to the plane curve defined by $\mathbf{\text{r}}(t)=\cos  \;t\;\mathbf{\text{i}}+\sin  \;t\;\mathbf{\text{j}}.$

> **Definition.** Let C be a curve defined by a vector-valued function **r,** and assume that $\mathbf{{r}^{\prime }}(t)$ exists when $t={t}_{0}.$ A tangent vector **v** at $t={t}_{0}$ is any vector such that, when the tail of the vector is placed at point $\mathbf{\text{r}}({t}_{0})$ on the graph, vector **v** is tangent to curve *C.* Vector $\mathbf{{r}^{\prime }}({t}_{0})$ is an example of a tangent vector at point $t={t}_{0}.$ Furthermore, assume that $\mathbf{{r}^{\prime }}(t)\ne \;\mathbf{0}.$ The *principal unit tangent vector* at *t* is defined to be
> $$\mathbf{\text{T}}(t)=\frac{\mathbf{{r}^{\prime }}(t)}{\| \;\mathbf{{r}^{\prime }}(t)\| },$$
> provided $\| \;\mathbf{{r}^{\prime }}(t)\| \ne 0.$

The unit tangent vector is exactly what it sounds like: a unit vector that is tangent to the curve. To calculate a unit tangent vector, first find the derivative $\mathbf{{r}^{\prime }}(t).$ Second, calculate the magnitude of the derivative. The third step is to divide the derivative by its magnitude.

**Example 3.7.** *Finding a Unit Tangent Vector.* Find the unit tangent vector for each of the following vector-valued functions:

1. $\mathbf{\text{r}}(t)=\cos  \;t\;\mathbf{\text{i}}+\sin  \;t\;\mathbf{\text{j}}$
2. $\mathbf{\text{u}}(t)=(3{t}^{2}+2t)\;\mathbf{\text{i}}+(2-4{t}^{3})\;\mathbf{\text{j}}+(6t+5)\;\mathbf{\text{k}}$

**Solution.** 1. $\begin{matrix}\text{First step:} & \mathbf{{r}^{\prime }}(t) & = & -sin\;t\;\mathbf{\text{i}}+\cos  \;t\;\mathbf{\text{j}}\\\text{Second step:} & \| \;\mathbf{{r}^{\prime }}(t)\|  & = & \sqrt{{(-\sin  \;t)}^{2}+{(\cos  \;t)}^{2}}=1\\\text{Third step:} & \mathbf{\text{T}}(t) & = & \frac{\mathbf{{r}^{\prime }}(t)}{\| \;\mathbf{{r}^{\prime }}(t)\| }=\frac{\text{-sin}\;t\;\mathbf{\text{i}}+\cos  \;t\;\mathbf{\text{j}}}{1}=\text{-sin}\;t\;\mathbf{\text{i}}+\cos  \;t\;\mathbf{\text{j}}\end{matrix}$
2. $\begin{matrix}\text{First step:} & \mathbf{{u}^{\prime }}(t) & = & (6t+2)\;\mathbf{\text{i}}-12{t}^{2}\;\mathbf{\text{j}}+6\;\mathbf{\text{k}}\\\text{Second step:} & \| \;\mathbf{{u}^{\prime }}(t)\|  & = & \sqrt{{(6t+2)}^{2}+{(-12{t}^{2})}^{2}+{6}^{2}}\\ &  & = & \sqrt{144{t}^{4}+36{t}^{2}+24t+40}\\ &  & = & 2\sqrt{36{t}^{4}+9{t}^{2}+6t+10}\\\text{Third step:} & \mathbf{\text{T}}(t) & = & \frac{\mathbf{{u}^{\prime }}(t)}{\| \;\mathbf{{u}^{\prime }}(t)\| }=\frac{(6t+2)\;\mathbf{\text{i}}-12{t}^{2}\;\mathbf{\text{j}}+6\;\mathbf{\text{k}}}{2\sqrt{36{t}^{4}+9{t}^{2}+6t+10}}\\ &  & = & \frac{3t+1}{\sqrt{36{t}^{4}+9{t}^{2}+6t+10}}\;\mathbf{\text{i}}-\frac{6{t}^{2}}{\sqrt{36{t}^{4}+9{t}^{2}+6t+10}}\;\mathbf{\text{j}}+\frac{3}{\sqrt{36{t}^{4}+9{t}^{2}+6t+10}}\;\mathbf{\text{k}}\end{matrix}$

**Checkpoint 3.7.** Find the unit tangent vector for the vector-valued function

$$\mathbf{\text{r}}(t)=({t}^{2}-3)\;\mathbf{\text{i}}+(2t+1)\;\mathbf{\text{j}}+(t-2)\;\mathbf{\text{k}}.$$

**Solution.** $\mathbf{\text{T}}(t)=\frac{2t}{\sqrt{4{t}^{2}+5}}\;\mathbf{\text{i}}+\frac{2}{\sqrt{4{t}^{2}+5}}\;\mathbf{\text{j}}+\frac{1}{\sqrt{4{t}^{2}+5}}\;\mathbf{\text{k}}$

**Hint.** Follow the same steps as in Example 3.7.

### Integrals of Vector-Valued Functions

We introduced antiderivatives of real-valued functions in Antiderivatives and definite integrals of real-valued functions in The Definite Integral. Each of these concepts can be extended to vector-valued functions. Also, just as we can calculate the derivative of a vector-valued function by differentiating the component functions separately, we can calculate the antiderivative in the same manner. Furthermore, the Fundamental Theorem of Calculus applies to vector-valued functions as well.

The antiderivative of a vector-valued function appears in applications. For example, if a vector-valued function represents the velocity of an object at time *t*, then its antiderivative represents position. Or, if the function represents the acceleration of the object at a given time, then the antiderivative represents its velocity.

> **Definition.** Let *f, g,* and *h* be integrable real-valued functions over the closed interval $[a,b].$
> 1. The *indefinite integral of a vector-valued function* $\mathbf{\text{r}}(t)=f(t)\;\mathbf{\text{i}}+g(t)\;\mathbf{\text{j}}$ is
>   $$\int [f(t)\;\mathbf{\text{i}}+g(t)\;\mathbf{\text{j}}]dt=[\;\int f(t)dt]\;\mathbf{\text{i}}+[\;\int g(t)dt]\;\mathbf{\text{j}}.$$
>   The *definite integral of a vector-valued function* is
>   $${\int }_{a}^{b}[f(t)\;\mathbf{\text{i}}+g(t)\;\mathbf{\text{j}}]dt=[\;{\int }_{a}^{b}f(t)dt]\;\mathbf{\text{i}}+[\;{\int }_{a}^{b}g(t)dt]\;\mathbf{\text{j}}.$$
> 2. The indefinite integral of a vector-valued function $\mathbf{\text{r}}(t)=f(t)\;\mathbf{\text{i}}+g(t)\;\mathbf{\text{j}}+h(t)\;\mathbf{\text{k}}$ is
>   $$\int [f(t)\;\mathbf{\text{i}}+g(t)\;\mathbf{\text{j}}+h(t)\;\mathbf{\text{k}}]dt=[\;\int f(t)dt]\;\mathbf{\text{i}}+[\;\int g(t)dt]\;\mathbf{\text{j}}+[\;\int h(t)dt]\;\mathbf{\text{k}}.$$
>   The definite integral of the vector-valued function is
>   $${\int }_{a}^{b}[f(t)\;\mathbf{\text{i}}+g(t)\;\mathbf{\text{j}}+h(t)\;\mathbf{\text{k}}]dt=[\;{\int }_{a}^{b}f(t)dt]\;\mathbf{\text{i}}+[\;{\int }_{a}^{b}g(t)dt]\;\mathbf{\text{j}}+[\;{\int }_{a}^{b}h(t)dt]\;\mathbf{\text{k}}.$$

Since the indefinite integral of a vector-valued function involves indefinite integrals of the component functions, each of these component integrals contains an integration constant. They can all be different. For example, in the two-dimensional case, we can have

$$\int f(t)dt=F(t)+{C}_{1}\;\text{and}\;\int g(t)dt=G(t)+{C}_{2},$$

where *F* and *G* are antiderivatives of *f* and *g,* respectively. Then

$$\begin{matrix}\int [f(t)\;\mathbf{\text{i}}+g(t)\;\mathbf{\text{j}}]dt & =[\;\int f(t)dt]\;\mathbf{\text{i}}+[\;\int g(t)dt]\;\mathbf{\text{j}}\\ & =(F(t)+{C}_{1})\;\mathbf{\text{i}}+(G(t)+{C}_{2})\;\mathbf{\text{j}}\\ & =F(t)\;\mathbf{\text{i}}+G(t)\;\mathbf{\text{j}}+{C}_{1}\;\mathbf{\text{i}}+{C}_{2}\;\mathbf{\text{j}}\\ & =F(t)\;\mathbf{\text{i}}+G(t)\;\mathbf{\text{j}}+\;\mathbf{\text{C}},\end{matrix}$$

where $\mathbf{\text{C}}={C}_{1}\;\mathbf{\text{i}}+{C}_{2}\;\mathbf{\text{j}}.$ Therefore, the integration constant becomes a constant vector.

**Example 3.8.** *Integrating Vector-Valued Functions.* Calculate each of the following integrals:

1. $\int [(3{t}^{2}+2t)\;\mathbf{\text{i}}+(3t-6)\;\mathbf{\text{j}}+(6{t}^{3}+5{t}^{2}-4)\;\mathbf{\text{k}}]\;dt$
2. $\int [\langle t,{t}^{2},{t}^{3}\rangle \;\times \;\langle {t}^{3},{t}^{2},t\rangle ]\;dt$
3. ${\int }_{0}^{pi\text{/}3}[\sin  \;2t\;\mathbf{\text{i}}+\tan  \;t\;\mathbf{\text{j}}+{e}^{-2t}\;\mathbf{\text{k}}]\;dt$

**Solution.** 1. We use the first part of the definition of the integral of a space curve:
  $$\begin{matrix}\int [(3{t}^{2}+2t)\;\mathbf{\text{i}}+(3t-6)\;\mathbf{\text{j}}+(6{t}^{3}+5{t}^{2}-4)\;\mathbf{\text{k}}]dt\\\\\;=[\;\int 3{t}^{2}+2t\;dt]\;\mathbf{\text{i}}+[\;\int 3t-6dt]\;\mathbf{\text{j}}+[\;\int 6{t}^{3}+5{t}^{2}-4dt]\;\mathbf{\text{k}}\\\;=({t}^{3}+{t}^{2})\;\mathbf{\text{i}}+(\frac{3}{2}{t}^{2}-6t)\;\mathbf{\text{j}}+(\frac{3}{2}{t}^{4}+\frac{5}{3}{t}^{3}-4t)\;\mathbf{\text{k}}+\;\mathbf{\text{C}}.\end{matrix}$$
2. First calculate $\langle t,{t}^{2},{t}^{3}\rangle \;\times \;\langle {t}^{3},{t}^{2},t\rangle \text{:}$
  $$\begin{matrix}\langle t,{t}^{2},{t}^{3}\rangle \;\times \;\langle {t}^{3},{t}^{2},t\rangle  & =|\begin{matrix}\mathbf{\text{i}} & \mathbf{\text{j}} & \mathbf{\text{k}}\\t & {t}^{2} & {t}^{3}\\{t}^{3} & {t}^{2} & t\end{matrix}|\\ & =({t}^{2}(t)-{t}^{3}({t}^{2}))\;\mathbf{\text{i}}-({t}^{2}-{t}^{3}({t}^{3}))\;\mathbf{\text{j}}+(t({t}^{2})-{t}^{2}({t}^{3}))\;\mathbf{\text{k}}\\ & =({t}^{3}-{t}^{5})\;\mathbf{\text{i}}+({t}^{6}-{t}^{2})\;\mathbf{\text{j}}+({t}^{3}-{t}^{5})\;\mathbf{\text{k}}.\end{matrix}$$
  Next, substitute this back into the integral and integrate:
  $$\begin{matrix}\int [\langle t,{t}^{2},{t}^{3}\rangle \;\times \;\langle {t}^{3},{t}^{2},t\rangle ]dt & =\int ({t}^{3}-{t}^{5})\;\mathbf{\text{i}}+({t}^{6}-{t}^{2})\;\mathbf{\text{j}}+({t}^{3}-{t}^{5})\;\mathbf{\text{k}}\;dt\\ & =(\frac{{t}^{4}}{4}-\frac{{t}^{6}}{6})\;\mathbf{\text{i}}+(\frac{{t}^{7}}{7}-\frac{{t}^{3}}{3})\;\mathbf{\text{j}}+(\frac{{t}^{4}}{4}-\frac{{t}^{6}}{6})\;\mathbf{\text{k}}+\;\mathbf{\text{C}}.\end{matrix}$$
3. Use the second part of the definition of the integral of a space curve:
  $$\begin{matrix}{\int }_{0}^{pi\text{/}3}[\sin  \;2t\;\mathbf{\text{i}}+\tan  \;t\;\mathbf{\text{j}}+{e}^{-2t}\;\mathbf{\text{k}}]dt\\\\=[\;{\int }_{0}^{pi\text{/}3}\sin  \;2tdt]\;\mathbf{\text{i}}+[\;{\int }_{0}^{pi\text{/}3}\tan  \;tdt]\;\mathbf{\text{j}}+[\;{\int }_{0}^{pi\text{/}3}{e}^{-2t}dt]\;\mathbf{\text{k}}\\={(-\frac{1}{2}\cos  \;2t)|}_{0}^{pi\text{/}3}\;\mathbf{\text{i}}-{(\ln  (\cos  \;t))|}_{0}^{pi\text{/}3}\;\mathbf{\text{j}}-{(\frac{1}{2}{e}^{-2t})|}_{0}^{pi\text{/}3}\;\mathbf{\text{k}}\\=(-\frac{1}{2}\cos  \;\frac{2pi}{3}+\frac{1}{2}\cos  \;0)\;\mathbf{\text{i}}-(\ln  (\cos  \;\frac{pi}{3})-\ln  (\cos  \;0))\;\mathbf{\text{j}}-(\frac{1}{2}{e}^{-2pi\text{/}3}-\frac{1}{2}{e}^{-2(0)})\;\mathbf{\text{k}}\\=(\frac{1}{4}+\frac{1}{2})\;\mathbf{\text{i}}-(-\ln  \;2)\;\mathbf{\text{j}}-(\frac{1}{2}{e}^{-2pi\text{/}3}-\frac{1}{2})\;\mathbf{\text{k}}\\=\frac{3}{4}\;\mathbf{\text{i}}+(\ln  \;2)\;\mathbf{\text{j}}+(\frac{1}{2}-\frac{1}{2}{e}^{-2pi\text{/}3})\;\mathbf{\text{k}}.\end{matrix}$$

**Checkpoint 3.8.** Calculate the following integral:

$${\int }_{1}^{3}[(2t+4)\;\mathbf{\text{i}}+(3{t}^{2}-4t)\;\mathbf{\text{j}}]dt.$$

**Solution.** ${\int }_{1}^{3}[(2t+4)\;\mathbf{\text{i}}+(3{t}^{2}-4t)\;\mathbf{\text{j}}]dt=16\;\mathbf{\text{i}}+10\;\mathbf{\text{j}}$

**Hint.** Use the definition of the definite integral of a plane curve.

### Key Concepts

- To calculate the derivative of a vector-valued function, calculate the derivatives of the component functions, then put them back into a new vector-valued function.
- Many of the properties of differentiation from the Introduction to Derivatives also apply to vector-valued functions.
- The derivative of a vector-valued function $\mathbf{\text{r}}(t)$ is also a tangent vector to the curve. The unit tangent vector $\mathbf{\text{T}}(t)$ is calculated by dividing the derivative of a vector-valued function by its magnitude.
- The antiderivative of a vector-valued function is found by finding the antiderivatives of the component functions, then putting them back together in a vector-valued function.
- The definite integral of a vector-valued function is found by finding the definite integrals of the component functions, then putting them back together in a vector-valued function.

### Key Equations

|  |  |
|---|---|
| **Derivative of a vector-valued function** | $\mathbf{{r}^{\prime }}(t)=\lim_{\Delta t\to 0}\frac{\mathbf{\text{r}}(t+\Delta t)-\mathbf{\text{r}}(t)}{\Delta t}$ |
| **Principal unit tangent vector** | $\mathbf{\text{T}}(t)=\frac{\mathbf{{r}^{\prime }}(t)}{\\| \;\mathbf{{r}^{\prime }}(t)\\| }$ |
| **Indefinite integral of a vector-valued function** | $\int [f(t)\;\mathbf{\text{i}}+g(t)\;\mathbf{\text{j}}+h(t)\;\mathbf{\text{k}}]dt=[\;\int f(t)dt]\;\mathbf{\text{i}}+[\;\int g(t)dt]\;\mathbf{\text{j}}+[\;\int h(t)dt]\;\mathbf{\text{k}}$ |
| **Definite integral of a vector-valued function** | ${\int }_{a}^{b}[f(t)\;\mathbf{\text{i}}+g(t)\;\mathbf{\text{j}}+h(t)\;\mathbf{\text{k}}]dt=[\;{\int }_{a}^{b}f(t)dt]\;\mathbf{\text{i}}+[\;{\int }_{a}^{b}g(t)dt]\;\mathbf{\text{j}}+[\;{\int }_{a}^{b}h(t)dt]\;\mathbf{\text{k}}$ |

### Exercises

Compute the derivatives of the vector-valued functions.

**1.** $\mathbf{\text{r}}(t)={t}^{3}\;\mathbf{\text{i}}+3{t}^{2}\;\mathbf{\text{j}}+\frac{{t}^{3}}{6}\;\mathbf{\text{k}}$

**Solution.** $\langle 3{t}^{2},6t,\frac{1}{2}{t}^{2}\rangle$

**2.** $\mathbf{\text{r}}(t)=\sin  (t)\;\mathbf{\text{i}}+\cos  (t)\;\mathbf{\text{j}}+{e}^{t}\;\mathbf{\text{k}}$

**3.** $\mathbf{\text{r}}(t)={e}^{-t}\;\mathbf{\text{i}}+\sin  (3t)\;\mathbf{\text{j}}+10\sqrt{t}\;\mathbf{\text{k}}.$ A sketch of the graph is shown here. Notice the varying periodic nature of the graph.

![This figure is a 3 dimensional graph. It is a curve inside of a box. The curve starts at the bottom of the box and spirals around the middle, with upward orientation.](images/CNX_Calc_Figure_13_02_202.jpg)

**Solution.** $\langle -{e}^{-t},3\;\cos  (3t),\frac{5}{\sqrt{t}}\rangle$

**4.** $\mathbf{\text{r}}(t)={e}^{t}\;\mathbf{\text{i}}+2{e}^{t}\;\mathbf{\text{j}}+\;\mathbf{\text{k}}$

**5.** $\mathbf{\text{r}}(t)=\mathbf{\text{i}}+\;\mathbf{\text{j}}+\;\mathbf{\text{k}}$

**Solution.** $\langle 0,0,0\rangle$

**6.** $\mathbf{\text{r}}(t)=t{e}^{t}\;\mathbf{\text{i}}+t\;\ln  (t)\;\mathbf{\text{j}}+\sin  (3t)\;\mathbf{\text{k}}$

**7.** $\mathbf{\text{r}}(t)=\frac{1}{t+1}\;\mathbf{\text{i}}+\arctan  (t)\;\mathbf{\text{j}}+\ln  \;{t}^{3}\;\mathbf{\text{k}}$

**Solution.** $\langle \frac{-1}{{(t+1)}^{2}},\frac{1}{1+{t}^{2}},\frac{3}{t}\rangle$

**8.** $\mathbf{\text{r}}(t)=\tan  (2t)\;\mathbf{\text{i}}+\sec  (2t)\;\mathbf{\text{j}}+{\sin  }^{2}(t)\;\mathbf{\text{k}}$

**9.** $\mathbf{\text{r}}(t)=3\;\mathbf{\text{i}}+4\;\sin  (3t)\;\mathbf{\text{j}}+t\;\cos  (t)\;\mathbf{\text{k}}$

**Solution.** $\langle 0,12\;\cos  (3t),\cos  \;t-t\;\sin  \;t\rangle$

**10.** $\mathbf{\text{r}}(t)={t}^{2}\;\mathbf{\text{i}}+t{e}^{-2t}\;\mathbf{\text{j}}-5{e}^{-4t}\;\mathbf{\text{k}}$

For the following problems, find a tangent vector at the indicated value of *t*.

**11.** $\mathbf{\text{r}}(t)=t\;\mathbf{\text{i}}+\sin  (2t)\;\mathbf{\text{j}}+\cos  (3t)\;\mathbf{\text{k}};t=\frac{pi}{3}$

**Solution.** $\langle 1,-1,0\rangle$

**12.** $\mathbf{\text{r}}(t)=3{t}^{3}\;\mathbf{\text{i}}+2{t}^{2}\;\mathbf{\text{j}}+\frac{1}{t}\;\mathbf{\text{k}};t=1$

**13.** $\mathbf{\text{r}}(t)=3{e}^{t}\;\mathbf{\text{i}}+2{e}^{-3t}\;\mathbf{\text{j}}+4{e}^{2t}\;\mathbf{\text{k}};$ $t=\ln  (2)$

**Solution.** $\langle 6,-\frac{3}{4},32\rangle$

**14.** $\mathbf{\text{r}}(t)=\cos  (2t)\;\mathbf{\text{i}}+2\;\sin  \;t\;\mathbf{\text{j}}+{t}^{2}\;\mathbf{\text{k}};t=\frac{pi}{2}$

Find the unit tangent vector for the following parameterized curves.

**15.** $\mathbf{\text{r}}(t)=6\;\mathbf{\text{i}}+\cos  (3t)\;\mathbf{\text{j}}+3\;\sin  (4t)\;\mathbf{\text{k}},$ $0\le t<2pi$ . Two views of this curve are presented here:

![This figure has two graphs. The first graph is inside a 3 dimensional box. It has a lattice-look to the graph in the middle of the box, crossing over itself. The second graph is the same as the first, with a different position of the box for a different perspective of the lattice-looking curve.](images/CNX_Calc_Figure_13_02_203.jpg)

**Solution.** $\frac{1}{\sqrt{9\;{\sin  }^{2}(3t)+144\;{\cos  }^{2}(4t)}}\langle 0,-3\;\sin  (3t),12\;\cos  (4t)\rangle$

**16.** $\mathbf{\text{r}}(t)=\cos  \;t\;\mathbf{\text{i}}+\sin  \;t\;\mathbf{\text{j}}+\sin  \;t\;\mathbf{\text{k}},$ $0\le t<2pi.$

**17.** $\mathbf{\text{r}}(t)=3\;\cos  (4t)\;\mathbf{\text{i}}+3\;\sin  (4t)\;\mathbf{\text{j}}+5t\;\mathbf{\text{k}},1\le t\le 2$

**Solution.** $\mathbf{\text{T}}(t)=\frac{-12}{13}\sin  (4t)\;\mathbf{\text{i}}+\frac{12}{13}\cos  (4t)\;\mathbf{\text{j}}+\frac{5}{13}\;\mathbf{\text{k}}$

**18.** $\mathbf{\text{r}}(t)=t\;\mathbf{\text{i}}+3t\;\mathbf{\text{j}}+{t}^{2}\;\mathbf{\text{k}}$

Let $\mathbf{\text{r}}(t)=t\;\mathbf{\text{i}}+{t}^{2}\;\mathbf{\text{j}}-{t}^{4}\;\mathbf{\text{k}}$ and $\mathbf{\text{s}}(t)=\sin  (t)\;\mathbf{\text{i}}+{e}^{t}\;\mathbf{\text{j}}+\cos  (t)\;\mathbf{\text{k}}.$ Here is the graph of the function:

![This figure is a 3 dimensional graph. It is inside of a box. The box represents an octant. The curve in the graph starts at the lower left corner of the box and bends upward and out towards the other end of the box.](images/CNX_Calc_Figure_13_02_204.jpg)

Find the following.

**19.** $\frac{d}{dt}[\mathbf{\text{r}}({t}^{2})]$

**Solution.** $\langle 2t,4{t}^{3},-8{t}^{7}\rangle$

**20.** $\frac{d}{dt}[{t}^{2}\cdot  \mathbf{\text{s}}(t)]$

**21.** $\frac{d}{dt}[\mathbf{\text{r}}(t)\cdot  \mathbf{\text{s}}(t)]$

**Solution.** $\sin  (t)+2t{e}^{t}-4{t}^{3}\cos  (t)+t\;\cos  (t)+{t}^{2}{e}^{t}+{t}^{4}\sin  (t)$

**22.** Compute the first, second, and third derivatives of $\mathbf{\text{r}}(t)=3t\;\mathbf{\text{i}}+6\;\ln  (t)\;\mathbf{\text{j}}+5{e}^{-3t}\;\mathbf{\text{k}}.$

**23.** Find $\mathbf{\text{r}}\prime (t)\cdot  \;\mathbf{\text{r}}\prime\prime (t)\;\text{for}\;\mathbf{\text{r}}(t)=-3{t}^{5}\;\mathbf{\text{i}}+5t\;\mathbf{\text{j}}+2{t}^{2}\;\mathbf{\text{k}}.$

**Solution.** $900{t}^{7}+16t$

**24.** The acceleration function, initial velocity, and initial position of a particle are 
$\mathbf{\text{a}}(t)=-5\;\cos  \;t\;\mathbf{\text{i}}-5\;\sin  \;t\;\mathbf{\text{j}},\;\mathbf{\text{v}}(0)=9\;\mathbf{\text{i}}+2\;\mathbf{\text{j}},\;\text{and}\;\mathbf{\text{r}}(0)=5\;\mathbf{\text{i}}.$ 
Find $\mathbf{\text{v}}(t)\;\text{and}\;\mathbf{\text{r}}(t).$

**25.** The position vector of a particle is $\mathbf{\text{r}}(t)=5\;\sec  (2t)\;\mathbf{\text{i}}-4\;\tan  (t)\;\mathbf{\text{j}}+7{t}^{2}\;\mathbf{\text{k}}.$

1. Graph the position function and display a view of the graph that illustrates the asymptotic behavior of the function.
2. Find the velocity as *t* approaches but is not equal to $pi\text{/}4$ (if it exists).

**Solution.** 1. images/CNX_Calc_Figure_13_02_205.jpg
2. Undefined or infinite

**26.** Find the velocity and the speed of a particle with the position function $\mathbf{\text{r}}(t)=(\frac{2t-1}{2t+1})\;\mathbf{\text{i}}+\ln  (1-4{t}^{2})\;\mathbf{\text{j}}.$ The speed of a particle is the magnitude of the velocity and is represented by $\| {r}^{'}(t)\| .$

A particle moves on a circular path of radius *b* according to the function $\mathbf{\text{r}}(t)=b\;\cos  (omegat)\;\mathbf{\text{i}}+b\;\sin  (omegat)\;\mathbf{\text{j}},$ where $omega$ is the angular velocity, $dtheta\text{/}dt.$

![This figure is the graph of a circle centered at the origin with radius of 3. The orientation of the circle is counter-clockwise. Also, in the fourth quadrant there are two vectors. The first starts on the circle and terminates at the origin. The second vector is tangent at the same point in the fourth quadrant towards the x-axis.](images/CNX_Calc_Figure_13_02_201.jpg)

**27.** Find the velocity function and show that $\mathbf{\text{v}}(t)$ is always orthogonal to $\mathbf{\text{r}}(t).$

**Solution.** $\mathbf{\text{r}}'(t)=-bomega\;\sin  (omegat)\;\mathbf{\text{i}}+bomega\;\cos  (omegat)\;\mathbf{\text{j}}.$ To show orthogonality, note that $\mathbf{\text{r}}'(t)\cdot  \;\mathbf{\text{r}}(t)=0.$

**28.** Show that the speed of the particle is proportional to the angular velocity.

**29.** Evaluate $\frac{d}{dt}[\;\mathbf{\text{u}}(t)\;\times \;\mathbf{{u}^{\prime }}(t)]$ given $\mathbf{\text{u}}(t)={t}^{2}\;\mathbf{\text{i}}-2t\;\mathbf{\text{j}}+\;\mathbf{\text{k}}.$

**Solution.** $0\;\mathbf{\text{i}}+2\;\mathbf{\text{j}}+4t\;\mathbf{\text{k}}$

**30.** Find the antiderivative of $\mathbf{\text{r}}'(t)=\cos  (2t)\;\mathbf{\text{i}}-2\;\sin  \;t\;\mathbf{\text{j}}+\frac{1}{1+{t}^{2}}\;\mathbf{\text{k}}$ that satisfies the initial condition $\mathbf{\text{r}}(0)=3\;\mathbf{\text{i}}-2\;\mathbf{\text{j}}+\;\mathbf{\text{k}}.$

**31.** Evaluate ${\int }_{0}^{3}\| t\;\mathbf{\text{i}}+{t}^{2}\;\mathbf{\text{j}}\| dt.$

**Solution.** $\frac{1}{3}({10}^{3\text{/}2}-1)$

**32.** An object starts from rest at point $P(1,2,0)$ and moves with an acceleration of $\mathbf{\text{a}}(t)=\mathbf{\text{j}}+2\;\mathbf{\text{k}},$ where $\| \;\mathbf{\text{a}}(t)\|$ is measured in feet per second per second. Find the location of the object after $t=2$ sec.

**33.** Show that if the speed of a particle traveling along a curve represented by a vector-valued function is constant, then the velocity function is always perpendicular to the acceleration function.

**Solution.** $\begin{matrix}\| \;\mathbf{\text{v}}(t)\|  & = & k\\\mathbf{\text{v}}(t)\cdot  \;\mathbf{\text{v}}(t) & = & k\\\frac{d}{dt}(\;\mathbf{\text{v}}(t)\cdot  \;\mathbf{\text{v}}(t)) & = & \frac{d}{dt}k=0\\\mathbf{\text{v}}(t)\cdot  \;\mathbf{\text{v}}'(t)+\;\mathbf{\text{v}}'(t)\cdot  \;\mathbf{\text{v}}(t) & = & 0\\2\;\mathbf{\text{v}}(t)\cdot  \;\mathbf{\text{v}}'(t) & = & 0\\\mathbf{\text{v}}(t)\cdot  \;\mathbf{\text{v}}'(t) & = & 0.\end{matrix}$ 
The last statement implies that the velocity and acceleration are perpendicular or orthogonal.

**34.** Given $\mathbf{\text{r}}(t)=t\;\mathbf{\text{i}}+3t\;\mathbf{\text{j}}+{t}^{2}\;\mathbf{\text{k}}$ and $\mathbf{\text{u}}(t)=4t\;\mathbf{\text{i}}+{t}^{2}\;\mathbf{\text{j}}+{t}^{3}\;\mathbf{\text{k}},$ find $\frac{d}{dt}(\;\mathbf{\text{r}}(t)\;\times \;\mathbf{\text{u}}(t)).$

**35.** Given $\mathbf{\text{r}}(t)=\langle t+\cos  \;t,t-\sin  \;t\rangle ,$ find the velocity and the speed at any time.

**Solution.** $\mathbf{\text{v}}(t)=\langle 1-\sin  \;t,1-\cos  \;t\rangle ,$ $\text{speed}\;=\| \;\mathbf{\text{v}}(t)\| =\sqrt{3-2(\sin  \;t+\cos  \;t)}$

**36.** Find the velocity vector for the function $\mathbf{\text{r}}(t)=\langle {e}^{t},{e}^{-t},0\rangle .$

**37.** Find an equation of the tangent line to the curve $\mathbf{\text{r}}(t)=\langle {e}^{t},{e}^{-t},0\rangle$ at $t=0.$

**Solution.** $x=t+1,y=-t+1,z=0$

**38.** Describe and sketch the curve represented by the vector-valued function $\mathbf{\text{r}}(t)=\langle 6t,6t-{t}^{2}\rangle .$

**39.** Locate the highest point on the curve $\mathbf{\text{r}}(t)=\langle 6t,6t-{t}^{2}\rangle$ and give the value of the function at this point.

**Solution.** $\mathbf{\text{r}}(t)=\langle 18,9\rangle$ at $t=3$

The position vector for a particle is $\mathbf{\text{r}}(t)=t\;\mathbf{\text{i}}+{t}^{2}\;\mathbf{\text{j}}+{t}^{3}\;\mathbf{\text{k}}.$ The graph is shown here:

![This figure is the graph of a curve in 3 dimensions. The curve is inside of a box. The box represents an octant. The curve begins at the bottom of the box to the left and curves upward to the top right corner.](images/CNX_Calc_Figure_13_02_207.jpg)

**40.** Find the velocity vector at any time.

**41.** Find the speed of the particle at time $t=2$ sec.

**Solution.** $\sqrt{161}$

**42.** Find the acceleration at time $t=2$ sec.

A particle travels along the path of a helix with the equation $\mathbf{\text{r}}(t)=\cos  (t)\;\mathbf{\text{i}}+\sin  (t)\;\mathbf{\text{j}}+t\;\mathbf{\text{k}}.$ See the graph presented here:

![This figure is the graph of a curve in 3 dimensions. The curve is inside of a box. The box represents an octant. The curve is a helix and begins at the bottom of the box to the right and spirals upward.](images/CNX_Calc_Figure_13_02_208.jpg)

Find the following:

**43.** Velocity of the particle at any time

**Solution.** $\mathbf{\text{v}}(t)=\langle -\sin  \;t,\cos  \;t,1\rangle$

**44.** Speed of the particle at any time

**45.** Acceleration of the particle at any time

**Solution.** $\mathbf{\text{a}}(t)=-\cos  \;t\;\mathbf{\text{i}}-\sin  \;t\;\mathbf{\text{j}}+0\;\mathbf{\text{j}}$

**46.** Find the unit tangent vector for the helix.

A particle travels along the path of an ellipse with the equation $\mathbf{\text{r}}(t)=\cos  \;t\;\mathbf{\text{i}}+2\;\sin  \;t\;\mathbf{\text{j}}+0\;\mathbf{\text{k}}.$ Find the following:

**47.** Velocity of the particle

**Solution.** $\mathbf{\text{v}}(t)=\langle -\sin  \;t,2\;\cos  \;t,0\rangle$

**48.** Speed of the particle at $t=\frac{pi}{4}$

**49.** Acceleration of the particle at $t=\frac{pi}{4}$

**Solution.** $\mathbf{\text{a}}(t)=\langle -\frac{\sqrt{2}}{2},-\sqrt{2},0\rangle$

Given the vector-valued function $\mathbf{\text{r}}(t)=\langle \tan  \;t,\sec  \;t,0\rangle$ (graph is shown here), find the following:

![This figure is the graph of a curve in 3 dimensions. The curve is inside of a box. The box represents an octant. The curve has asymptotes that are the diagonals of the box. The curve is hyperbolic.](images/CNX_Calc_Figure_13_02_209.jpg)

**50.** Velocity

**51.** Speed

**Solution.** $\| \;\mathbf{\text{v}}(t)\| =\sqrt{{\sec  }^{4}t+{\sec  }^{2}t\;{\tan  }^{2}t}=\sqrt{{\sec  }^{2}t({\sec  }^{2}t+{\tan  }^{2}t)}$

**52.** Acceleration

**53.** Find the minimum speed of a particle traveling along the curve $\mathbf{\text{r}}(t)=\langle t+\cos  \;t,t-\sin  \;t\rangle$ $t\in [0,2pi).$

**Solution.** $\sqrt{3-2\sqrt{2}}$

Given $\mathbf{\text{r}}(t)=t\;\mathbf{\text{i}}+2\;\sin  \;t\;\mathbf{\text{j}}+2\;\cos  \;t\;\mathbf{\text{k}}$ and $\mathbf{\text{u}}(t)=\frac{1}{t}\;\mathbf{\text{i}}+2\;\sin  \;t\;\mathbf{\text{j}}+2\;\cos  \;t\;\mathbf{\text{k}},$ find the following:

**54.** $\mathbf{\text{r}}(t)\;\times \;\mathbf{\text{u}}(t)$

**55.** $\frac{d}{dt}(\;\mathbf{\text{r}}(t)\;\times \;\mathbf{\text{u}}(t))$

**Solution.** $\langle 0,2\;\sin  \;t(t-\frac{1}{t})-2\;\cos  \;t(1+\frac{1}{{t}^{2}}),2\;\sin  \;t(1+\frac{1}{{t}^{2}})+2\;\cos  \;t(t-\frac{2}{t})\rangle$

**56.** Now, use the product rule for the derivative of the cross product of two vectors and show this result is the same as the answer for the preceding problem.

Find the unit tangent vector **T**(*t*) for the following vector-valued functions.

**57.** $\mathbf{\text{r}}(t)=\langle t,\frac{1}{t}\rangle .$ The graph is shown here:

![This figure is the graph of a hyperbolic curve. The y-axis is a vertical asymptote and the x-axis is the horizontal asymptote.](images/CNX_Calc_Figure_13_02_210.jpg)

**Solution.** $\mathbf{\text{T}}(t)=\langle \frac{{t}^{2}}{\sqrt{{t}^{4}+1}},\frac{-1}{\sqrt{{t}^{4}+1}}\rangle$

**58.** $\mathbf{\text{r}}(t)=\langle t\;\cos  \;t,t\;\sin  \;t\rangle$

**59.** $\mathbf{\text{r}}(t)=\langle t+1,2t+1,2t+2\rangle$

**Solution.** $\mathbf{\text{T}}(t)=\frac{1}{3}\langle 1,2,2\rangle$

Evaluate the following integrals:

**60.** $\int ({e}^{t}\;\mathbf{\text{i}}+\sin  \;t\;\mathbf{\text{j}}+\frac{1}{2t-1}\;\mathbf{\text{k}})dt$

**61.** ${\int }_{0}^{1}\;\mathbf{\text{r}}(t)dt,$ where $\mathbf{\text{r}}(t)=\langle \sqrt[3]{t},\frac{1}{t+1},{e}^{-t}\rangle$

**Solution.** $\frac{3}{4}\;\text{i}+ln(2)\;\text{j}+(1-\frac{1}{e})\;\text{k}$

### Key Terms

- **definite integral of a vector-valued function** — the vector obtained by calculating the definite integral of each of the component functions of a given vector-valued function, then using the results as the components of the resulting function
- **derivative of a vector-valued function** — the derivative of a vector-valued function $\mathbf{\text{r}}(t)$ is $\mathbf{{r}^{\prime }}(t)=\lim_{\Delta t\to 0}\frac{\mathbf{\text{r}}(t+\Delta t)-\mathbf{\text{r}}(t)}{\Delta t},$ provided the limit exists
- **indefinite integral of a vector-valued function** — a vector-valued function with a derivative that is equal to a given vector-valued function
- **principal unit tangent vector** — a unit vector tangent to a curve *C*
- **tangent vector** — to $\mathbf{\text{r}}(t)$ at $t={t}_{0}$ any vector **v** such that, when the tail of the vector is placed at point $\mathbf{\text{r}}({t}_{0})$ on the graph, vector **v** is tangent to curve *C*


## 3.3. Arc Length and Curvature


**Learning Objectives.**

- Determine the length of a particle’s path in space by using the arc-length function.
- Explain the meaning of the curvature of a curve in space and state its formula.
- Describe the meaning of the normal and binormal vectors of a curve in space.

In this section, we study formulas related to curves in both two and three dimensions, and see how they are related to various properties of the same curve. For example, suppose a vector-valued function describes the motion of a particle in space. We would like to determine how far the particle has traveled over a given time interval, which can be described by the arc length of the path it follows. Or, suppose that the vector-valued function describes a road we are building and we want to determine how sharply the road curves at a given point. This is described by the curvature of the function at that point. We explore each of these concepts in this section.

### Arc Length for Vector Functions

We have seen how a vector-valued function describes a curve in either two or three dimensions. Recall [Section 1.2](chapter_01.md#12-calculus-of-parametric-curves), which states that the formula for the arc length of a curve defined by the parametric functions $x=x(t),y=y(t),{t}_{1}\le t\le {t}_{2}$ is given by

$$s={\int }_{{t}_{1}}^{{t}_{2}}\sqrt{{({x}^{\prime }(t))}^{2}+{({y}^{\prime }(t))}^{2}}dt.$$

In a similar fashion, if we define a smooth curve using a vector-valued function $\mathbf{\text{r}}(t)=f(t)\;\mathbf{\text{i}}+g(t)\;\mathbf{\text{j}},$ where $a\le t\le b,$ the arc length is given by the formula

$$s={\int }_{a}^{b}\sqrt{{({f}^{\prime }(t))}^{2}+{({g}^{\prime }(t))}^{2}}dt.$$

In three dimensions, if the vector-valued function is described by $\mathbf{\text{r}}(t)=f(t)\;\mathbf{\text{i}}+g(t)\;\mathbf{\text{j}}+h(t)\;\mathbf{\text{k}}$ over the same interval $a\le t\le b,$ the arc length is given by

$$s={\int }_{a}^{b}\sqrt{{({f}^{\prime }(t))}^{2}+{({g}^{\prime }(t))}^{2}+{({h}^{\prime }(t))}^{2}}dt.$$

> **Arc-Length Formulas.**
> 1. *Plane curve*: Given a smooth curve *C* defined by the function $\mathbf{\text{r}}(t)=f(t)\;\mathbf{\text{i}}+g(t)\;\mathbf{\text{j}},$ where *t* lies within the interval $[a,b],$ the arc length of *C* over the interval is
>   $$s={\int }_{a}^{b}\sqrt{\;{[{f}^{\prime }(t)]}^{2}+{[{g}^{\prime }(t)]}^{2}}dt={\int }_{a}^{b}\| \mathbf{{r}^{\prime }}(t)\| \;dt.$$
> 2. *Space curve*: Given a smooth curve *C* defined by the function $\mathbf{\text{r}}(t)=f(t)\;\mathbf{\text{i}}+g(t)\;\mathbf{\text{j}}+h(t)\;\mathbf{\text{k}},$ where *t* lies within the interval $[a,b],$ the arc length of *C* over the interval is
>   $$s={\int }_{a}^{b}\sqrt{\;{[{f}^{\prime }(t)]}^{2}+{[{g}^{\prime }(t)]}^{2}+{[{h}^{\prime }(t)]}^{2}}dt={\int }_{a}^{b}\| \mathbf{{r}^{\prime }}(t)\| \;dt.$$

The two formulas are very similar; they differ only in the fact that a space curve has three component functions instead of two. Note that the formulas are defined for smooth curves: curves where the vector-valued function $\mathbf{\text{r}}(t)$ is continuously differentiable with a non-zero derivative. The smoothness condition guarantees that the curve has no cusps (or corners) that could make the formula problematic.

**Example 3.9.** *Finding the Arc Length.* Calculate the arc length for each of the following vector-valued functions:

1. $\mathbf{\text{r}}(t)=(3t-2)\;\mathbf{\text{i}}+(4t+5)\;\mathbf{\text{j}},1\le t\le 5$
2. $\mathbf{\text{r}}(t)=\langle t\;\cos  \;t,t\;\sin  \;t,2t\rangle ,0\le t\le 2pi$

**Solution.** 1. Using Section 3.3, $\mathbf{{r}^{\prime }}(t)=3\mathbf{\text{i}}+4\mathbf{\text{j}},$ so
  $$\begin{matrix}s & ={\int }_{a}^{b}\| \mathbf{{r}^{\prime }}(t)\| \;dt\\ & ={\int }_{a}^{5}\sqrt{{3}^{2}+{4}^{2}}dt\\ & ={\int }_{1}^{5}5\;dt={5t|}_{1}^{5}=20.\end{matrix}$$
2. Using Section 3.3, $\mathbf{{r}^{\prime }}(t)=\langle \cos  \;t-t\;\sin  \;t,\sin  \;t+t\;\cos  \;t,2\rangle ,$ so
  $$\begin{matrix}s & ={\int }_{a}^{b}\| \mathbf{{r}^{\prime }}(t)\| \;dt\\ & ={\int }_{0}^{2pi}\sqrt{{(\cos  \;t-t\;\sin  \;t)}^{2}+{(\sin  \;t+t\;\cos  \;t)}^{2}+{2}^{2}}dt\\ & ={\int }_{0}^{2pi}\sqrt{({\cos  }^{2}t-2t\;\sin  \;t\;\cos  \;t+{t}^{2}{\sin  }^{2}t)+({\sin  }^{2}t+2t\;\sin  \;t\;\cos  \;t+{t}^{2}{\cos  }^{2}t)+4}\;dt\\ & ={\int }_{0}^{2pi}\sqrt{{\cos  }^{2}t+{\sin  }^{2}t+{t}^{2}({\cos  }^{2}t+{\sin  }^{2}t)+4}\;dt\\ & ={\int }_{0}^{2pi}\sqrt{{t}^{2}+5}\;dt.\end{matrix}$$
  Here we can use a table integration formula
  $$\int \sqrt{{u}^{2}+{a}^{2}}\;du=\frac{u}{2}\sqrt{{u}^{2}+{a}^{2}}+\frac{{a}^{2}}{2}\ln  \;|u+\sqrt{{u}^{2}+{a}^{2}}|+C,$$
  so we obtain
  $$\begin{matrix}{\int }_{0}^{2pi}\sqrt{{t}^{2}+5}\;dt & =\frac{1}{2}{(t\sqrt{{t}^{2}+5}+5\;\ln  \;|t+\sqrt{{t}^{2}+5}|)}_{0}^{2pi}\\ & =\frac{1}{2}(2pi\sqrt{4{pi}^{2}+5}+5\;\ln  \;(2pi+\sqrt{4{pi}^{2}+5}))-\frac{5}{2}\;\ln  \;\sqrt{5}\\ & \approx 25.343.\end{matrix}$$

**Checkpoint 3.9.** Calculate the arc length of the parameterized curve

$$\mathbf{\text{r}}(t)=\langle 2{t}^{2}+1,2{t}^{2}-1,{t}^{3}\rangle ,0\le t\le 3.$$

**Solution.** $\mathbf{{r}^{\prime }}(t)=\langle 4t,4t,3{t}^{2}\rangle ,$ so $s=\frac{1}{27}({113}^{3\text{/}2}-{32}^{3\text{/}2})\approx 37.785$

**Hint.** Use Section 3.3.

We now return to the helix introduced earlier in this chapter. A vector-valued function that describes a helix can be written in the form

$$\mathbf{\text{r}}(t)=R\;\cos  (\frac{2piNt}{h})\;\mathbf{\text{i}}+R\;\sin  (\frac{2piNt}{h})\;\mathbf{\text{j}}+t\;\mathbf{\text{k}},\;0\le t\le h,$$

where *R* represents the radius of the helix, *h* represents the height (distance between two consecutive turns), and the helix completes *N* turns. Let’s derive a formula for the arc length of this helix using Section 3.3. First of all,

$$\mathbf{{r}^{\prime }}(t)=-\frac{2piNR}{h}\sin  (\frac{2piNt}{h})\;\mathbf{\text{i}}+\frac{2piNR}{h}\cos  (\frac{2piNt}{h})\;\mathbf{\text{j}}+\mathbf{\text{k}}.$$

Therefore,

$$\begin{matrix}s & ={\int }_{a}^{b}\| \mathbf{{r}^{\prime }}(t)\| \;dt\\ & ={\int }_{0}^{h}\sqrt{{(-\frac{2piNR}{h}\sin  (\frac{2piNt}{h}))}^{2}+{(\frac{2piNR}{h}\cos  (\frac{2piNt}{h}))}^{2}+{1}^{2}}dt\\ & ={\int }_{0}^{h}\sqrt{\frac{4{pi}^{2}{N}^{2}{R}^{2}}{{h}^{2}}({\sin  }^{2}(\frac{2piNt}{h})+{\cos  }^{2}(\frac{2piNt}{h}))+1}dt\\ & ={\int }_{0}^{h}\sqrt{\frac{4{pi}^{2}{N}^{2}{R}^{2}}{{h}^{2}}+1}dt\\ & ={[t\sqrt{\frac{4{pi}^{2}{N}^{2}{R}^{2}}{{h}^{2}}+1}]}_{0}^{h}\\ & =h\sqrt{\frac{4{pi}^{2}{N}^{2}{R}^{2}+{h}^{2}}{{h}^{2}}}\\ & =\sqrt{4{pi}^{2}{N}^{2}{R}^{2}+{h}^{2}}.\end{matrix}$$

This gives a formula for the length of a wire needed to form a helix with *N* turns that has radius *R* and height *h.*

### Arc-Length Parameterization

We now have a formula for the arc length of a curve defined by a vector-valued function. Let’s take this one step further and examine what an *arc-length function* is.

If a vector-valued function represents the position of a particle in space as a function of time, then the arc-length function measures how far that particle travels as a function of time. The formula for the arc-length function follows directly from the formula for arc length:

$$s(t)={\int }_{a}^{t}\sqrt{{({f}^{\prime }(u))}^{2}+{({g}^{\prime }(u))}^{2}+{({h}^{\prime }(u))}^{2}}du.$$

If the curve is in two dimensions, then only two terms appear under the square root inside the integral. The reason for using the independent variable *u* is to distinguish between time and the variable of integration. Since $s(t)$ measures distance traveled as a function of time, ${s}^{\prime }(t)$ measures the speed of the particle at any given time. Since we have a formula for $s(t)$ in Section 3.3, we can differentiate both sides of the equation:

$$\begin{matrix}{s}^{\prime }(t) & =\frac{d}{dt}[{\int }_{a}^{t}\sqrt{{({f}^{\prime }(u))}^{2}+{({g}^{\prime }(u))}^{2}+{({h}^{\prime }(u))}^{2}}du]\\ & =\frac{d}{dt}[{\int }_{a}^{t}\| \mathbf{{r}^{\prime }}(u)\| \;du]\\ & =\| \mathbf{{r}^{\prime }}(t)\| .\end{matrix}$$

If we assume that $\mathbf{\text{r}}(t)$ defines a smooth curve, then the arc length is always increasing, so ${s}^{\prime }(t)>0$ for $t>a.$ Last, if $\mathbf{\text{r}}(t)$ is a curve on which $\| \mathbf{{r}^{\prime }}(t)\| =1$ for all *t*, then

$$s(t)={\int }_{a}^{t}\| \mathbf{{r}^{\prime }}(u)\| \;du={\int }_{a}^{t}1\;du=t-a,$$

which means that *t* represents the arc length as long as $a=0.$

> **Arc-Length Function.** Let $\mathbf{\text{r}}(t)$ describe a smooth curve for $t\ge a.$ Then the arc-length function is given by
> $$s(t)={\int }_{a}^{t}\| \mathbf{{r}^{\prime }}(u)\| \;du.$$
> Furthermore, $\frac{ds}{dt}=\| \mathbf{{r}^{\prime }}(t)\| >0.$ If $\| \mathbf{{r}^{\prime }}(t)\| =1$ for all $t\ge a,$ then the parameter *t* represents the arc length from the starting point at $t=a.$

A useful application of this theorem is to find an alternative parameterization of a given curve, called an *arc-length parameterization*. Recall that any vector-valued function can be reparameterized via a change of variables. For example, if we have a function $\mathbf{\text{r}}(t)=\langle 3\;\cos  \;t,3\;\sin  \;t\rangle ,0\le t\le 2pi$ that parameterizes a circle of radius 3, we can change the parameter from *t* to $4t,$ obtaining a new parameterization $\mathbf{\text{r}}(t)=\langle 3\;\cos  \;4t,3\;\sin  \;4t\rangle .$ The new parameterization still defines a circle of radius 3, but now we need only use the values $0\le t\le pi\text{/}2$ to traverse the circle once.

Suppose that we find the arc-length function $s(t)$ and are able to solve this function for *t* as a function of *s.* We can then reparameterize the original function $\mathbf{\text{r}}(t)$ by substituting the expression for *t* back into $\mathbf{\text{r}}(t).$ The vector-valued function is now written in terms of the parameter *s.* Since the variable *s* represents the arc length, we call this an *arc-length parameterization* of the original function $\mathbf{\text{r}}(t).$ One advantage of finding the arc-length parameterization is that the distance traveled along the curve starting from $s=0$ is now equal to the parameter *s.* The arc-length parameterization also appears in the context of curvature (which we examine later in this section) and line integrals, which we study in the Introduction to Vector Calculus.

**Example 3.10.** *Finding an Arc-Length Parameterization.* Find the arc-length parameterization for each of the following curves:

1. $\mathbf{\text{r}}(t)=4\;\cos  \;t\;\mathbf{\text{i}}+4\;\sin  \;t\;\mathbf{\text{j}},t\ge 0$
2. $\mathbf{\text{r}}(t)=\langle t+3,\;2t-4,2t\rangle ,t\ge 3$

**Solution.** 1. First we find the arc-length function using Section 3.3:
  $$\begin{matrix}s(t) & ={\int }_{a}^{t}\| \mathbf{{r}^{\prime }}(u)\| \;du\\ & ={\int }_{0}^{t}\| \langle -4\;\sin  \;u,4\;\cos  \;u\rangle \| \;du\\ & ={\int }_{0}^{t}\sqrt{{(-4\;\sin  \;u)}^{2}+{(4\;\cos  \;u)}^{2}}\;du\\ & ={\int }_{0}^{t}\sqrt{16\;{\sin  }^{2}u+16\;{\cos  }^{2}u}\;du\\ & ={\int }_{0}^{t}4\;du=4t,\end{matrix}$$
  which gives the relationship between the arc length *s* and the parameter *t* as $s=4t;$ so, $t=s\text{/}4.$ Next we replace the variable *t* in the original function $\mathbf{\text{r}}(t)=4\;\cos  \;t\;\mathbf{\text{i}}+4\;\sin  \;t\;\mathbf{\text{j}}$ with the expression $s\text{/}4$ to obtain
  $$\mathbf{\text{r}}(t)=4\;\cos  (\frac{s}{4})\;\mathbf{\text{i}}+4\;\sin  (\frac{s}{4})\;\mathbf{\text{j}}\text{.}$$
  This is the arc-length parameterization of $\mathbf{\text{r}}(t).$ Since the original restriction on *t* was given by $t\ge 0,$ the restriction on *s* becomes $s\text{/}4\ge 0,$ or $s\ge 0.$
2. The arc-length function is given by Section 3.3:
  $$\begin{matrix}s(t) & ={\int }_{a}^{t}\| \mathbf{{r}^{\prime }}(u)\| \;du\\ & ={\int }_{3}^{t}\| \langle 1,2,2\rangle \| \;du\\ & ={\int }_{3}^{t}\sqrt{{1}^{2}+{2}^{2}+{2}^{2}}\;du\\ & ={\int }_{3}^{t}3\;du\\ & =3t-9.\end{matrix}$$
  Therefore, the relationship between the arc length *s* and the parameter *t* is $s=3t-9,$ so $t=\frac{s}{3}+3.$ Substituting this into the original function $\mathbf{\text{r}}(t)=\langle t+3,\;2t-4,2t\rangle$ yields
  $$\mathbf{\text{r}}(s)=\langle (\frac{s}{3}+3)+3,\;2(\frac{s}{3}+3)-4,2(\frac{s}{3}+3)\rangle =\langle \frac{s}{3}+6,\;\frac{2s}{3}+2,\frac{2s}{3}+6\rangle .$$
  This is an arc-length parameterization of $\mathbf{\text{r}}(t).$ The original restriction on the parameter $t$ was $t\ge 3,$ so the restriction on *s* is $(s\text{/}3)+3\ge 3,$ or $s\ge 0.$

**Checkpoint 3.10.** Find the arc-length function for the helix

$$\mathbf{\text{r}}(t)=\langle 3\;\cos  \;t,3\;\sin  \;t,4t\rangle ,t\ge 0.$$

Then, use the relationship between the arc length and the parameter *t* to find an arc-length parameterization of $\mathbf{\text{r}}(t).$

**Solution.** $s=5t,$ or $t=s\text{/}5.$ Substituting this into $\mathbf{\text{r}}(t)=\langle 3\;\cos  \;t,3\;\sin  \;t,4t\rangle$ gives

$\mathbf{\text{r}}(s)=\langle 3\;\cos  (\frac{s}{5}),\;3\;\sin  (\frac{s}{5}),\frac{4s}{5}\rangle ,s\ge 0.$

**Hint.** Start by finding the arc-length function.

### Curvature

An important topic related to arc length is curvature. The concept of curvature provides a way to measure how sharply a smooth curve turns. A circle has constant curvature. The smaller the radius of the circle, the greater the curvature.

Think of driving down a road. Suppose the road lies on an arc of a large circle. In this case you would barely have to turn the wheel to stay on the road. Now suppose the radius is smaller. In this case you would need to turn more sharply to stay on the road. In the case of a curve other than a circle, it is often useful first to inscribe a circle to the curve at a given point so that it is tangent to the curve at that point and “hugs” the curve as closely as possible in a neighborhood of the point (Figure 3.5). The curvature of the graph at that point is then defined to be the same as the curvature of the inscribed circle.

![The graph represents the curvature of a function $y=f(x).$ The sharper the turn in the graph, the greater the curvature, and the smaller the radius of the inscribed circle.](images/CNX_Calc_Figure_13_03_001.jpg)

> **Definition.** Let *C* be a smooth curve in the plane or in space given by $\mathbf{\text{r}}(s),$ where $s$ is the arc-length parameter. The *curvature* $kappa$ at *s* is
> $$kappa=\| \frac{d\;\mathbf{\text{T}}}{ds}\| =\| \mathbf{{T}^{\prime }}(s)\| .$$

> Visit this [website](http://www.openstax.org/l/20_spacecurve) for more information about the curvature of a space curve.

The formula in the definition of curvature is not very useful in terms of calculation. In particular, recall that $\mathbf{\text{T}}(t)$ represents the unit tangent vector to a given vector-valued function $\mathbf{\text{r}}(t),$ and the formula for $\mathbf{\text{T}}(t)$ is $\mathbf{\text{T}}(t)=\frac{\mathbf{{r}^{\prime }}(t)}{\| \mathbf{{r}^{\prime }}(t)\| }.$ To use the formula for curvature, it is first necessary to express $\mathbf{\text{r}}(t)$ in terms of the arc-length parameter *s*, then find the unit tangent vector $\mathbf{\text{T}}(s)$ for the function $\mathbf{\text{r}}(s),$ then take the derivative of $\mathbf{\text{T}}(s)$ with respect to *s.* This is a tedious process. Fortunately, there are equivalent formulas for curvature.

> **Alternative Formulas for Curvature.** If *C* is a smooth curve given by $\mathbf{\text{r}}(t),$ then the curvature $kappa$ of *C* at *t* is given by
> $$kappa=\frac{\| \mathbf{{T}^{\prime }}(t)\| }{\| \mathbf{{r}^{\prime }}(t)\| }.$$
> If *C* is a three-dimensional curve, then the curvature can be given by the formula
> $$kappa=\frac{\| \mathbf{{r}^{\prime }}(t)\;\times \;\mathbf{{r}^{\prime\prime }}(t)\| }{{\| \mathbf{{r}^{\prime }}(t)\| }^{3}}.$$
> If *C* is the graph of a function $y=f(x)$ and both ${y}^{\prime }$ and ${y}^{\prime\prime }$ exist, then the curvature $kappa$ at point $(x,y)$ is given by
> $$kappa=\frac{|{y}^{\prime\prime }|}{{[1+{({y}^{\prime })}^{2}]}^{3\text{/}2}}.$$

#### Proof

The first formula follows directly from the chain rule:

$$\frac{d\mathbf{\text{T}}}{dt}=\frac{d\mathbf{\text{T}}}{ds}\;\frac{ds}{dt},$$

where *s* is the arc length along the curve *C.* Dividing both sides by $ds\text{/}dt,$ and taking the magnitude of both sides gives

$$\| \frac{d\mathbf{\text{T}}}{ds}\| =\| \frac{\mathbf{{T}^{\prime }}(t)}{\frac{ds}{dt}}\| .$$

Since $ds\text{/}dt=\| \mathbf{{r}^{\prime }}(t)\| ,$ this gives the formula for the curvature $kappa$ of a curve *C* in terms of any parameterization of *C*:

$$kappa=\frac{\| \mathbf{{T}^{\prime }}(t)\| }{\| \mathbf{{r}^{\prime }}(t)\| }.$$

In the case of a three-dimensional curve, we start with the formulas $\mathbf{\text{T}}(t)=(\mathbf{{r}^{\prime }}(t))\text{/}\| \mathbf{{r}^{\prime }}(t)\|$ and $ds\text{/}dt=\| \mathbf{{r}^{\prime }}(t)\| .$ Therefore, $\mathbf{{r}^{\prime }}(t)=(ds\text{/}dt)\;\mathbf{\text{T}}(t).$ We can take the derivative of this function using the scalar product formula:

$$\mathbf{{r}^{\prime\prime }}(t)=\frac{{d}^{2}s}{d{t}^{2}}\mathbf{\text{T}}(t)+\frac{ds}{dt}\mathbf{{T}^{\prime }}(t).$$

Using these last two equations we get

$$\begin{matrix}\mathbf{{r}^{\prime }}(t)\;\times \;\mathbf{{r}^{\prime\prime }}(t) & =\frac{ds}{dt}\mathbf{\text{T}}(t)\;\times \;(\frac{{d}^{2}s}{d{t}^{2}}\mathbf{\text{T}}(t)+\frac{ds}{dt}\mathbf{{T}^{\prime }}(t))\\ & =\frac{ds}{dt}\;\frac{{d}^{2}s}{d{t}^{2}}\mathbf{\text{T}}(t)\;\times \;\mathbf{\text{T}}(t)+{(\frac{ds}{dt})}^{2}\mathbf{\text{T}}(t)\;\times \;\mathbf{{T}^{\prime }}(t).\end{matrix}$$

Since $\mathbf{\text{T}}(t)\;\times \;\mathbf{\text{T}}(t)=\mathbf{0},$ this reduces to

$$\mathbf{{r}^{\prime }}(t)\;\times \;\mathbf{{r}^{\prime\prime }}(t)={(\frac{ds}{dt})}^{2}\mathbf{\text{T}}(t)\;\times \;\mathbf{{T}^{\prime }}(t).$$

Because $\mathbf{T}(t)$ is a unit vector, $\| \mathbf{T}(t)\| =1$ for all values of $t$. So, 
$\mathbf{T}\left( t \right)\cdot  \mathbf{T}\left( t \right)=$
  ${\| \mathbf{T}(t)\| }^{2}=1$.

By Section 3.3, we have

$$0=\frac{d}{dt}(\mathbf{T}(t)\cdot \mathbf{T}(t))=\mathbf{{T}^{\prime }}(t)\cdot \mathbf{T}(t)+\mathbf{T}(t)\cdot \mathbf{{T}^{\prime }}(t)=2\mathbf{{T}^{\prime }}(t)\cdot \mathbf{T}(t).$$

Therefore, $\mathbf{{T}^{\prime }}\cdot \mathbf{T}=0$ showing that $\mathbf{T}$ and $\mathbf{{T}^{\prime }}$ are perpendicular. This means that

$$\| \mathbf{T}\times \mathbf{{T}^{\prime }}\| =\| \mathbf{T}\| . \| \mathbf{{T}^{\prime }}\| \sin  \frac{\mathrm{π}}{2}\text{=}\| {\mathbf{T}}^{'}\| \text{, so}$$

$$\| {\mathbf{r}}^{'}(t)\;\times \;{\mathbf{r}}^{\prime\prime }(t)\| ={(\frac{ds}{dt})}^{2}\| {\mathbf{T}}^{'}(t)\| .$$

Now we solve this equation for $\| \mathbf{{T}^{\prime }}(t)\|$ and use the fact that $ds\text{/}dt=\| \mathbf{{r}^{\prime }}(t)\| \text{:}$

$$\| \mathbf{{T}^{\prime }}(t)\| =\frac{\| \mathbf{{r}^{\prime }}(t)\;\times \;\mathbf{{r}^{\prime\prime }}(t)\| }{{\| \mathbf{{r}^{\prime }}(t)\| }^{2}}.$$

Then, we divide both sides by $\| \mathbf{{r}^{\prime }}(t)\| .$ This gives

$$kappa=\frac{\| \mathbf{{T}^{\prime }}(t)\| }{\| \mathbf{{r}^{\prime }}(t)\| }=\frac{\| \mathbf{{r}^{\prime }}(t)\;\times \;\mathbf{{r}^{\prime\prime }}(t)\| }{{\| \mathbf{{r}^{\prime }}(t)\| }^{3}}.$$

This proves Section 3.3. To prove Section 3.3, we start with the assumption that curve *C* is defined by the function $y=f(x).$ Then, we can define $\mathbf{\text{r}}(t)=x\;\mathbf{\text{i}}+f(x)\;\mathbf{\text{j}}+0\;\mathbf{\text{k}}.$ Using the previous formula for curvature:

$$\begin{matrix}\mathbf{{r}^{\prime }}(t) & =\mathbf{\text{i}}+{f}^{\prime }(x)\;\mathbf{\text{j}}\\\mathbf{{r}^{\prime\prime }}(t) & ={f}^{\prime\prime }(x)\;\mathbf{\text{j}}\\\mathbf{{r}^{\prime }}(t)\;\times \;\mathbf{{r}^{\prime\prime }}(t) & =|\begin{matrix}\mathbf{\text{i}} & \mathbf{\text{j}} & \mathbf{\text{k}}\\1 & {f}^{\prime }(x) & 0\\0 & {f}^{\prime\prime }(x) & 0\end{matrix}|={f}^{\prime\prime }(x)\;\mathbf{\text{k}}.\end{matrix}$$

Therefore,

$$kappa=\frac{\| \mathbf{{r}^{\prime }}(t)\;\times \;\mathbf{{r}^{\prime\prime }}(t)\| }{{\| \mathbf{{r}^{\prime }}(t)\| }^{3}}=\frac{|{f}^{\prime\prime }(x)|}{{(1+[{({f}^{\prime }(x))}^{2}])}^{3\text{/}2}}.$$

□

**Example 3.11.** *Finding Curvature.* Find the curvature for each of the following curves at the given point:

1. $\mathbf{\text{r}}(t)=4\;\cos  \;t\;\mathbf{\text{i}}+4\;\sin  \;t\;\mathbf{\text{j}}+3t\;\mathbf{\text{k}},t=\frac{4pi}{3}$
2. $f(x)=\sqrt{4x-{x}^{2}},x=2$

**Solution.** 1. This function describes a helix.
  images/CNX_Calc_Figure_13_03_002.jpg
  The curvature of the helix at $t=(4pi)\text{/}3$ can be found by using Section 3.3. First, calculate $\mathbf{\text{T}}(t)\text{:}$
  $$\begin{matrix}\mathbf{\text{T}}(t) & =\frac{\mathbf{{r}^{\prime }}(t)}{\| \mathbf{{r}^{\prime }}(t)\| }\\ & =\frac{\langle -4\;\sin  \;t,4\;\cos  \;t,3\rangle }{\sqrt{{(-4\;\sin  \;t)}^{2}+{(4\;\cos  \;t)}^{2}+{3}^{2}}}\\ & =\langle -\frac{4}{5}\sin  \;t,\frac{4}{5}\cos  \;t,\frac{3}{5}\rangle .\end{matrix}$$
  Next, calculate $\mathbf{{T}^{\prime }}(t)\text{:}$
  $$\mathbf{{T}^{\prime }}(t)=\langle -\frac{4}{5}\cos  \;t,-\frac{4}{5}\sin  \;t,0\rangle .$$
  Last, apply Section 3.3:
  $$\begin{matrix}kappa & =\frac{\| \mathbf{{T}^{\prime }}(t)\| }{\| \mathbf{{r}^{\prime }}(t)\| }=\frac{\| \langle -\frac{4}{5}\cos  \;t,-\frac{4}{5}\sin  \;t,0\rangle \| }{\| \langle -4\;\sin  \;t,4\;\cos  \;t,3\rangle \| }\\ & =\frac{\sqrt{{(-\frac{4}{5}\cos  \;t)}^{2}+{(-\frac{4}{5}\sin  \;t)}^{2}+{0}^{2}}}{\sqrt{{(-4\;\sin  \;t)}^{2}+{(4\;\cos  \;t)}^{2}+{3}^{2}}}\\ & =\frac{4\text{/}5}{5}=\frac{4}{25}.\end{matrix}$$
  The curvature of this helix is constant at all points on the helix.
2. This function describes a semicircle.
  images/CNX_Calc_Figure_13_03_003.jpg
  To find the curvature of this graph, we must use Section 3.3. First, we calculate ${y}^{\prime }$ and ${y}^{\prime\prime }\text{:}$
  $$\begin{matrix}y & =\sqrt{4x-{x}^{2}}={(4x-{x}^{2})}^{1\text{/}2}\\{y}^{\prime } & =\frac{1}{2}{(4x-{x}^{2})}^{-1\text{/}2}(4-2x)=(2-x){(4x-{x}^{2})}^{-1\text{/}2}\\{y}^{\prime\prime } & =-{(4x-{x}^{2})}^{-1\text{/}2}+(2-x)(-\frac{1}{2}){(4x-{x}^{2})}^{-3\text{/}2}(4-2x)\\ & =-\frac{4x-{x}^{2}}{{(4x-{x}^{2})}^{3\text{/}2}}-\frac{{(2-x)}^{2}}{{(4x-{x}^{2})}^{3\text{/}2}}\\ & =\frac{{x}^{2}-4x-(4-4x+{x}^{2})}{{(4x-{x}^{2})}^{3\text{/}2}}\\ & =-\frac{4}{{(4x-{x}^{2})}^{3\text{/}2}}.\end{matrix}$$
  Then, we apply Section 3.3:
  $$\begin{matrix}kappa & =\frac{|{y}^{\prime\prime }|}{{[1+{({y}^{\prime })}^{2}]}^{3\text{/}2}}\\ & =\frac{|-\frac{4}{{(4x-{x}^{2})}^{3\text{/}2}}|}{{[1+{((2-x){(4x-{x}^{2})}^{-1\text{/}2})}^{2}]}^{3\text{/}2}}=\frac{|\frac{4}{{(4x-{x}^{2})}^{3\text{/}2}}|}{{[1+\frac{{(2-x)}^{2}}{4x-{x}^{2}}]}^{3\text{/}2}}\\ & =\frac{|\frac{4}{{(4x-{x}^{2})}^{3\text{/}2}}|}{{[\frac{4x-{x}^{2}+{x}^{2}-4x+4}{4x-{x}^{2}}]}^{3\text{/}2}}=|\frac{4}{{(4x-{x}^{2})}^{3\text{/}2}}|\cdot  \frac{{(4x-{x}^{2})}^{3\text{/}2}}{8}\\ & =\frac{1}{2}.\end{matrix}$$
  The curvature of this circle is equal to the reciprocal of its radius.

**Checkpoint 3.11.** Find the curvature of the curve defined by the function

$$y=3{x}^{2}-2x+4$$

at the point $x=2.$

**Solution.** $kappa=\frac{6}{{101}^{3\text{/}2}}\approx 0.0059$

**Hint.** Use Section 3.3.

### The Normal and Binormal Vectors

We have seen that the derivative $\mathbf{{r}^{\prime }}(t)$ of a vector-valued function is a tangent vector to the curve defined by $\mathbf{\text{r}}(t),$ and the unit tangent vector $\mathbf{\text{T}}(t)$ can be calculated by dividing $\mathbf{{r}^{\prime }}(t)$ by its magnitude. When studying motion in three dimensions, two other vectors are useful in describing the motion of a particle along a path in space: the *principal unit normal vector* and the *binormal vector*.

> **Definition.** Let *C* be a three-dimensional *smooth* curve represented by **r** over an open interval *I.* If $\mathbf{{T}^{\prime }}(t)\ne \mathbf{0},$ then the principal unit normal vector at *t* is defined to be
> $$\mathbf{\text{N}}(t)=\frac{\mathbf{{T}^{\prime }}(t)}{\| \mathbf{{T}^{\prime }}(t)\| }.$$
> The binormal vector at *t* is defined as
> $$\mathbf{\text{B}}(t)=\mathbf{\text{T}}(t)\;\times \;\mathbf{\text{N}}(t),$$
> where $\mathbf{\text{T}}(t)$ is the unit tangent vector.

Note that, by definition, the binormal vector is orthogonal to both the unit tangent vector and the normal vector. Furthermore, $\mathbf{\text{B}}(t)$ is always a unit vector. This can be shown using the formula for the magnitude of a cross product

$$\| \mathbf{\text{B}}(t)\| =\| \mathbf{\text{T}}(t)\;\times \;\mathbf{\text{N}}(t)\| =\| \mathbf{\text{T}}(t)\| \| \mathbf{\text{N}}(t)\| \sin  \;theta,$$

where $theta$ is the angle between $\mathbf{\text{T}}(t)$ and $\mathbf{\text{N}}(t).$ Since $\mathbf{\text{N}}(t)$ is the derivative of a unit vector, property (vii) of the derivative of a vector-valued function tells us that $\mathbf{\text{T}}(t)$ and $\mathbf{\text{N}}(t)$ are orthogonal to each other, so $theta=pi\text{/}2.$ Furthermore, they are both unit vectors, so their magnitude is 1. Therefore, $\| \mathbf{\text{T}}(t)\| \| \mathbf{\text{N}}(t)\| \sin  \;theta=(1)(1)\sin  (pi\text{/}2)=1$ and $\mathbf{\text{B}}(t)$ is a unit vector.

The principal unit normal vector can be challenging to calculate because the unit tangent vector involves a quotient, and this quotient often has a square root in the denominator. In the three-dimensional case, finding the cross product of the unit tangent vector and the unit normal vector can be even more cumbersome. Fortunately, we have alternative formulas for finding these two vectors, and they are presented in Motion in Space.

**Example 3.12.** *Finding the Principal Unit Normal Vector and Binormal Vector.* For each of the following vector-valued functions, find the principal unit normal vector. Then, if possible, find the binormal vector.

1. $\mathbf{\text{r}}(t)=4\;\cos  \;t\;\mathbf{\text{i}}-4\;\sin  \;t\;\mathbf{\text{j}}$
2. $\mathbf{\text{r}}(t)=(6t+2)\;\mathbf{\text{i}}+5{t}^{2}\;\mathbf{\text{j}}-8t\;\mathbf{\text{k}}$

**Solution.** 1. This function describes a circle.
  images/CNX_Calc_Figure_13_03_004.jpg
  To find the principal unit normal vector, we first must find the unit tangent vector $\mathbf{\text{T}}(t)\text{:}$
  $$\begin{matrix}\mathbf{\text{T}}(t) & =\frac{\mathbf{{r}^{\prime }}(t)}{\| \mathbf{{r}^{\prime }}(t)\| }\\ & =\frac{-4\;\sin  \;t\;\mathbf{\text{i}}-4\;\cos  \;t\;\mathbf{\text{j}}}{\sqrt{{(-4\;\sin  \;t)}^{2}+{(-4\;\cos  \;t)}^{2}}}\\ & =\frac{-4\;\sin  \;t\;\mathbf{\text{i}}-4\;\cos  \;t\;\mathbf{\text{j}}}{\sqrt{16\;{\sin  }^{2}t+16\;{\cos  }^{2}t}}\\ & =\frac{-4\;\sin  \;t\;\mathbf{\text{i}}-4\;\cos  \;t\;\mathbf{\text{j}}}{\sqrt{16({\sin  }^{2}t+{\cos  }^{2}t)}}\\ & =\frac{-4\;\sin  \;t\;\mathbf{\text{i}}-4\;\cos  \;t\;\mathbf{\text{j}}}{4}\\ & =-\sin  \;t\;\mathbf{\text{i}}-\cos  \;t\;\mathbf{\text{j}}.\end{matrix}$$
  Next, we use Section 3.3:
  $$\begin{matrix}\mathbf{\text{N}}(t) & =\frac{\mathbf{{T}^{\prime }}(t)}{\| \mathbf{{T}^{\prime }}(t)\| }\\ & =\frac{-\cos  \;t\;\mathbf{\text{i}}+\sin  \;t\;\mathbf{\text{j}}}{\sqrt{{(-\cos  \;t)}^{2}+{(\sin  \;t)}^{2}}}\\ & =\frac{-\cos  \;t\;\mathbf{\text{i}}+\sin  \;t\;\mathbf{\text{j}}}{\sqrt{{\cos  }^{2}t+{\sin  }^{2}t}}\\ & =-\cos  \;t\;\mathbf{\text{i}}+\sin  \;t\;\mathbf{\text{j}}.\end{matrix}$$
  Notice that the unit tangent vector and the principal unit normal vector are orthogonal to each other for all values of *t*:
  $$\begin{matrix}\mathbf{\text{T}}(t)\cdot  \mathbf{\text{N}}(t) & =\langle -\sin  \;t,-\cos  \;t\rangle \cdot  \langle -\cos  \;t,\sin  \;t\rangle \\ & =\sin  \;t\;\cos  \;t-\cos  \;t\;\sin  \;t\\ & =0.\end{matrix}$$
  Furthermore, the principal unit normal vector points toward the center of the circle from every point on the circle. Since $\mathbf{\text{r}}(t)$ defines a curve in two dimensions, we cannot calculate the binormal vector.
  images/CNX_Calc_Figure_13_03_005.jpg
2. This function looks like this:
  images/CNX_Calc_Figure_13_03_011.jpg
  To find the principal unit normal vector, we first find the unit tangent vector $\mathbf{\text{T}}(t)\text{:}$
  $$\begin{matrix}\mathbf{\text{T}}(t) & =\frac{\mathbf{{r}^{\prime }}(t)}{\| \mathbf{{r}^{\prime }}(t)\| }\\ & =\frac{6\;\mathbf{\text{i}}+10t\;\mathbf{\text{j}}-8\;\mathbf{\text{k}}}{\sqrt{{6}^{2}+{(10t)}^{2}+{(-8)}^{2}}}\\ & =\frac{6\;\mathbf{\text{i}}+10t\;\mathbf{\text{j}}-8\;\mathbf{\text{k}}}{\sqrt{36+100{t}^{2}+64}}\\ & =\frac{6\;\mathbf{\text{i}}+10t\;\mathbf{\text{j}}-8\mathbf{\text{k}}}{\sqrt{100({t}^{2}+1)}}\\ & =\frac{3\;\mathbf{\text{i}}+5t\;\mathbf{\text{j}}-4\mathbf{\text{k}}}{5\sqrt{{t}^{2}+1}}\\ & =\frac{3}{5}{({t}^{2}+1)}^{-1\text{/}2}\mathbf{\text{i}}+t{({t}^{2}+1)}^{-1\text{/}2}\mathbf{\text{j}}-\frac{4}{5}{({t}^{2}+1)}^{-1\text{/}2}\mathbf{\text{k}}.\end{matrix}$$
  Next, we calculate $\mathbf{{T}^{\prime }}(t)$ and $\| \mathbf{{T}^{\prime }}(t)\| \text{:}$
  $$\begin{matrix}\mathbf{{T}^{\prime }}(t) & =\frac{3}{5}(-\frac{1}{2}){({t}^{2}+1)}^{-3\text{/}2}(2t)\;\mathbf{\text{i}}+({({t}^{2}+1)}^{-1\text{/}2}-t(\frac{1}{2}){({t}^{2}+1)}^{-3\text{/}2}(2t))\;\mathbf{\text{j}}\\ & \;-\frac{4}{5}(-\frac{1}{2}){({t}^{2}+1)}^{-3\text{/}2}(2t)\;\mathbf{\text{k}}\\ & =-\frac{3t}{5{({t}^{2}+1)}^{3\text{/}2}}\mathbf{\text{i}}+\frac{1}{{({t}^{2}+1)}^{3\text{/}2}}\mathbf{\text{j}}+\frac{4t}{5{({t}^{2}+1)}^{3\text{/}2}}\mathbf{\text{k}}\\\| \mathbf{{T}^{\prime }}(t)\|  & =\sqrt{{(-\frac{3t}{5{({t}^{2}+1)}^{3\text{/}2}})}^{2}+{(-\frac{1}{{({t}^{2}+1)}^{3\text{/}2}})}^{2}+{(\frac{4t}{5{({t}^{2}+1)}^{3\text{/}2}})}^{2}}\\ & =\sqrt{\frac{9{t}^{2}}{25{({t}^{2}+1)}^{3}}+\frac{1}{{({t}^{2}+1)}^{3}}+\frac{16{t}^{2}}{25{({t}^{2}+1)}^{3}}}\\ & =\sqrt{\frac{25{t}^{2}+25}{25{({t}^{2}+1)}^{3}}}\\ & =\sqrt{\frac{1}{{({t}^{2}+1)}^{2}}}\\ & =\frac{1}{{t}^{2}+1}.\end{matrix}$$
  Therefore, according to Section 3.3:
  $$\begin{matrix}\mathbf{\text{N}}(t) & =\frac{\mathbf{{T}^{\prime }}(t)}{\| \mathbf{{T}^{\prime }}(t)\| }\\ & =(-\frac{3t}{5{({t}^{2}+1)}^{3\text{/}2}}\mathbf{\text{i}}+\frac{1}{{({t}^{2}+1)}^{3\text{/}2}}\mathbf{\text{j}}+\frac{4t}{5{({t}^{2}+1)}^{3\text{/}2}}\mathbf{\text{k}})({t}^{2}+1)\\ & =-\frac{3t}{5{({t}^{2}+1)}^{1\text{/}2}}\mathbf{\text{i}}+\frac{5}{5{({t}^{2}+1)}^{1\text{/}2}}\mathbf{\text{j}}+\frac{4t}{5{({t}^{2}+1)}^{1\text{/}2}}\mathbf{\text{k}}\\ & =-\frac{3t\;\mathbf{\text{i}}-5\mathbf{\text{j}}-4t\;\mathbf{\text{k}}}{5\sqrt{{t}^{2}+1}}.\end{matrix}$$
  Once again, the unit tangent vector and the principal unit normal vector are orthogonal to each other for all values of *t*:
  $$\begin{matrix}\mathbf{\text{T}}(t)\cdot  \mathbf{\text{N}}(t) & =(\frac{3\;\mathbf{\text{i}}+5t\;\mathbf{\text{j}}-4\mathbf{\text{k}}}{5\sqrt{{t}^{2}+1}})\cdot  (-\frac{3t\;\mathbf{\text{i}}-5\mathbf{\text{j}}-4t\;\mathbf{\text{k}}}{5\sqrt{{t}^{2}+1}})\\ & =\frac{3(-3t)-5t(-5)-4(4t)}{5\sqrt{{t}^{2}+1}}\\ & =\frac{-9t+25t-16t}{5\sqrt{{t}^{2}+1}}\\ & =0.\end{matrix}$$
  Last, since $\mathbf{\text{r}}(t)$ represents a three-dimensional curve, we can calculate the binormal vector using Section 3.3:
  $$\begin{matrix}\text{B}(t) & =\text{T}(t)\;\times \;\text{N}(t)\\ & =|\begin{matrix}\mathbf{\text{i}} & \mathbf{\text{j}} & \mathbf{\text{k}}\\\frac{3}{5\sqrt{{t}^{2}+1}} & +\frac{5t}{5\sqrt{{t}^{2}+1}} & -\frac{4}{5\sqrt{{t}^{2}+1}}\\-\frac{3t}{5\sqrt{{t}^{2}+1}} & +\frac{5}{5\sqrt{{t}^{2}+1}} & \frac{4t}{5\sqrt{{t}^{2}+1}}\end{matrix}|\\ & =((+\frac{5t}{5\sqrt{{t}^{2}+1}})(\frac{4t}{5\sqrt{{t}^{2}+1}})-(-\frac{4}{5\sqrt{{t}^{2}+1}})(+\frac{5}{5\sqrt{{t}^{2}+1}}))\;\text{i}\\ & \;+((\frac{3}{5\sqrt{{t}^{2}+1}})(\frac{4t}{5\sqrt{{t}^{2}+1}})-(-\frac{4}{5\sqrt{{t}^{2}+1}})(-\frac{3t}{5\sqrt{{t}^{2}+1}}))\;\text{j}\\ & \;+((\frac{3}{5\sqrt{{t}^{2}+1}})(+\frac{5}{5\sqrt{{t}^{2}+1}})-(+\frac{5t}{5\sqrt{{t}^{2}+1}})(-\frac{3t}{5\sqrt{{t}^{2}+1}}))\;\text{k}\\ & =(\frac{20{t}^{2}+20}{25({t}^{2}+1)})\;\text{i}+(\frac{-15-15{t}^{2}}{25({t}^{2}+1)})\;\text{k}\\ & =20(\frac{{t}^{2}+1}{25({t}^{2}+1)})\;\text{i+}15(\frac{{t}^{2}+1}{25({t}^{2}+1)})\;\text{k}\\ & =\frac{4}{5}\text{i+}\frac{3}{5}\text{k}.\end{matrix}$$

**Checkpoint 3.12.** Find the unit normal vector for the vector-valued function $\mathbf{\text{r}}(t)=({t}^{2}-3t)\;\mathbf{\text{i}}+(4t+1)\;\mathbf{\text{j}}$ and evaluate it at $t=2.$

**Solution.** $\mathbf{\text{N}}(2)=\frac{\sqrt{2}}{2}(\mathbf{\text{i}}-\mathbf{\text{j}})$

**Hint.** First, find $\mathbf{\text{T}}(t),$ then use Section 3.3.

For any smooth curve in three dimensions that is defined by a vector-valued function, we now have formulas for the unit tangent vector **T**, the unit normal vector **N**, and the binormal vector **B**. The unit normal vector and the binormal vector form a plane that is perpendicular to the curve at any point on the curve, called the *normal plane*. In addition, these three vectors form a frame of reference in three-dimensional space called the *Frenet frame of reference* (also called the **TNB** frame) (Figure 3.6). Last, the plane determined by the vectors **T** and **N** forms the osculating plane of *C* at any point *P* on the curve.

![This figure depicts a Frenet frame of reference. At every point *P* on a three-dimensional curve, the unit tangent, unit normal, and binormal vectors form a three-dimensional frame of reference.](images/CNX_Calc_Figure_13_03_006.jpg)

Suppose we form a circle in the osculating plane of *C* at point *P* on the curve. Assume that the circle has the same curvature as the curve does at point *P* and let the circle have radius *r.* Then, the curvature of the circle is given by $1\text{/}r.$ We call *r* the *radius of curvature* of the curve, and it is equal to the reciprocal of the curvature. If this circle lies on the concave side of the curve and is tangent to the curve at point *P,* then this circle is called the *osculating circle* of *C* at *P*, as shown in the following figure.

![In this osculating circle, the circle is tangent to curve *C* at point *P* and shares the same curvature.](images/CNX_Calc_Figure_13_03_007.jpg)

> For more information on osculating circles, see this [demonstration](http://www.openstax.org/l/20_OsculCircle1) on curvature and torsion, this [article](http://www.openstax.org/l/20_OsculCircle3) on osculating circles, and this [discussion](http://www.openstax.org/l/20_OsculCircle2) of Serret formulas.

To find the equation of an osculating circle in two dimensions, we need find only the center and radius of the circle.

**Example 3.13.** *Finding the Equation of an Osculating Circle.* Find an equation of the osculating circle of the curve defined by the function $y={x}^{3}-3x+1$ at $x=1.$

**Solution.** Figure 3.8 shows the graph of $y={x}^{3}-3x+1.$

![We want to find the osculating circle of this graph at the point where $t=1.$](images/CNX_Calc_Figure_13_03_008.jpg)

First, let’s calculate the curvature at $x=1\text{:}$

$$kappa=\frac{|{f}^{\prime\prime }(x)|}{{(1+{[{f}^{\prime }(x)]}^{2})}^{3\text{/}2}}=\frac{|6x|}{{(1+{[3{x}^{2}-3]}^{2})}^{3\text{/}2}}.$$

This gives $kappa=6.$ Therefore, the radius of the osculating circle is given by $R=\frac{1}{kappa}=\frac{1}{6}.$ Next, we then calculate the coordinates of the center of the circle. When $x=1,$ the slope of the tangent line is zero. Therefore, the center of the osculating circle is directly above the point on the graph with coordinates $(1,-1).$ The center is located at $(1,-\frac{5}{6}).$ The formula for a circle with radius *r* and center $(h,k)$ is given by ${(x-h)}^{2}+{(y-k)}^{2}={r}^{2}.$ Therefore, the equation of the osculating circle is ${(x-1)}^{2}+{(y+\frac{5}{6})}^{2}=\frac{1}{36}.$ The graph and its osculating circle appears in the following graph.

![The osculating circle has radius $R=1\text{/}6.$](images/CNX_Calc_Figure_13_03_009.jpg)

**Checkpoint 3.13.** Find an equation of the osculating circle of the curve defined by the vector-valued function $y=2{x}^{2}-4x+5$ at $x=1.$

**Solution.** $kappa=\frac{4}{{[1+{(4x-4)}^{2}]}^{3\text{/}2}}$

At the point $x=1,$ the curvature is equal to 4. Therefore, the radius of the osculating circle is $\frac{1}{4}.$

A graph of this function appears next:

![This figure is the graph of the function y = 2x^2-4x+5. The curve is a parabola opening up with vertex at (1, 3).](images/CNX_Calc_Figure_13_03_010.jpg)

The vertex of this parabola is located at the point $(1,3).$ Furthermore, the center of the osculating circle is directly above the vertex. Therefore, the coordinates of the center are $(1,\frac{13}{4}).$ The equation of the osculating circle is

${(x-1)}^{2}+{(y-\frac{13}{4})}^{2}=\frac{1}{16}.$

**Hint.** Use Section 3.3 to find the curvature of the graph, then draw a graph of the function around $x=1$ to help visualize the circle in relation to the graph.

### Key Concepts

- The arc-length function for a vector-valued function is calculated using the integral formula $s(t)={\int }_{a}^{t}\| \mathbf{{r}^{\prime }}(u)\| \;du.$ This formula is valid in both two and three dimensions.
- The curvature of a curve at a point in either two or three dimensions is defined to be the curvature of the inscribed circle at that point. The arc-length parameterization is used in the definition of curvature.
- There are several different formulas for curvature. The curvature of a circle is equal to the reciprocal of its radius.
- The principal unit normal vector at *t* is defined to be
  $$\mathbf{\text{N}}(t)=\frac{\mathbf{{T}^{\prime }}(t)}{\| \mathbf{{T}^{\prime }}(t)\| }.$$
- The binormal vector at *t* is defined as $\mathbf{\text{B}}(t)=\mathbf{\text{T}}(t)\;\times \;\mathbf{\text{N}}(t),$ where $\mathbf{\text{T}}(t)$ is the unit tangent vector.
- The Frenet frame of reference is formed by the unit tangent vector, the principal unit normal vector, and the binormal vector.
- The osculating circle is tangent to a curve at a point and has the same curvature as the tangent curve at that point.

### Key Equations

|  |  |
|---|---|
| **Arc length of space curve** | $s={\int }_{a}^{b}\sqrt{\;{[{f}^{\prime }(t)]}^{2}+{[{g}^{\prime }(t)]}^{2}+{[{h}^{\prime }(t)]}^{2}}\;dt={\int }_{a}^{b}\\| \mathbf{{r}^{\prime }}(t)\\| dt$ |
| **Arc-length function** | $s(t)={\int }_{a}^{t}\sqrt{{({f}^{\prime }(u))}^{2}+{({g}^{\prime }(u))}^{2}+{({h}^{\prime }(u))}^{2}}du\;\text{or}\;s(t)={\int }_{a}^{t}\\| \mathbf{{r}^{\prime }}(u)\\| \;du$ |
| **Curvature** | $kappa=\frac{\\| \mathbf{{T}^{\prime }}(t)\\| }{\\| \mathbf{{r}^{\prime }}(t)\\| }\;\text{or}\;kappa=\frac{\\| \mathbf{{r}^{\prime }}(t)\;\times \;\mathbf{{r}^{\prime\prime }}(t)\\| }{{\\| \mathbf{{r}^{\prime }}(t)\\| }^{3}}\;\text{or}\;kappa=\frac{\|{y}^{\prime\prime }\|}{{[1+{({y}^{\prime })}^{2}]}^{3\text{/}2}}$ |
| **Principal unit normal vector** | $\mathbf{\text{N}}(t)=\frac{\mathbf{{T}^{\prime }}(t)}{\\| \mathbf{{T}^{\prime }}(t)\\| }$ |
| **Binormal vector** | $\mathbf{\text{B}}(t)=\mathbf{\text{T}}(t)\;\times \;\mathbf{\text{N}}(t)$ |

### Exercises

Find the arc length of the curve on the given interval.

**1.** $\mathbf{\text{r}}(t)={t}^{2}\mathbf{\text{i}}+14t\mathbf{\text{j}},\;0\le t\le 7.$ This portion of the graph is shown here:

![This figure is the graph of a curve beginning at the origin and increasing.](images/CNX_Calc_Figure_13_03_203.jpg)

**2.** $\mathbf{\text{r}}(t)={t}^{2}\mathbf{\text{i}}+(2{t}^{2}+1)\mathbf{\text{j}},\;1\le t\le 3$

**Solution.** $8\sqrt{5}$

**3.** $\mathbf{\text{r}}(t)=\langle 2\;\sin  \;t,5t,2\;\cos  \;t\rangle ,0\le t\le pi.$ This portion of the graph is shown here:

![This figure is the graph of a curve in 3 dimensions. It is inside of a box. The box represents an octant. The curve begins in the upper right corner of the box and bends through the box to the other side.](images/CNX_Calc_Figure_13_03_204.jpg)

**4.** $\mathbf{\text{r}}(t)=\langle {t}^{2}+1,4{t}^{3}+3\rangle ,\;-1\le t\le 0$

**Solution.** $\frac{1}{54}({37}^{3\text{/}2}-1)$

**5.** $\mathbf{\text{r}}(t)=\langle {e}^{-t}\cos  \;t,{e}^{-t}\sin  \;t\rangle$ over the interval $[0,\frac{pi}{2}].$ Here is the portion of the graph on the indicated interval:

![This figure is the graph of a curve in the first quadrant. It begins approximately at 0.20 on the y axis and increases to approximately where x = 0.3. Then the curve decreases, meeting the x-axis at 1.0.](images/CNX_Calc_Figure_13_03_205.jpg)

**6.** Find the length of one turn of the helix given by $\mathbf{\text{r}}(t)=\frac{1}{2}\cos  \;t\mathbf{\text{i}}+\frac{1}{2}\sin  \;t\mathbf{\text{j}}+\sqrt{\frac{3}{4}}\;t\;\mathbf{\text{k}}.$

**Solution.** Length $=2pi$

**7.** Find the arc length of the vector-valued function $\mathbf{\text{r}}(t)=-t\mathbf{\text{i}}+4t\mathbf{\text{j}}+3t\mathbf{\text{k}}$ over $[0,1].$

**8.** A particle travels once around a circle with the equation of motion $\mathbf{\text{r}}(t)=3\;\cos  \;t\mathbf{\text{i}}+3\;\sin  \;t\mathbf{\text{j}}+0\mathbf{\text{k}}.$ Find the distance traveled around the circle by the particle.

**Solution.** $6pi$

**9.** Set up an integral to find the circumference of the ellipse with the equation $\mathbf{\text{r}}(t)=\cos  \;t\mathbf{\text{i}}+2\;\sin  \;t\mathbf{\text{j}}+0\mathbf{\text{k}}.$

**10.** Find the length of the curve $\mathbf{\text{r}}(t)=\langle \sqrt{2}t,{e}^{t},{e}^{-t}\rangle$ over the interval $0\le t\le 1.$ The graph is shown here:

![This figure is the graph of a curve in 3 dimensions. It is inside of a box. The box represents an octant. The curve begins in the upper left corner of the box and bends through the box to the bottom of the other side.](images/CNX_Calc_Figure_13_03_206.jpg)

**Solution.** $e-\frac{1}{e}$

**11.** Find the length of the curve $\mathbf{\text{r}}(t)=\langle 2\;\sin  \;t,5t,2\;\cos  \;t\rangle$ for $t\in [-10,10].$

**12.** The position function for a particle is $\mathbf{\text{r}}(t)=a\;\cos  (omegat)\mathbf{\text{i}}+b\;\sin  (omegat)\mathbf{\text{j}}.$ Find the unit tangent vector and the unit normal vector at $t=0.$

**Solution.** $\mathbf{\text{T}}(0)=\mathbf{\text{j}},$ $\mathbf{\text{N}}(0)=-\mathbf{\text{i}}$

**13.** Given $\mathbf{\text{r}}(t)=a\;\cos  (omegat)\mathbf{\text{i}}+b\;\sin  (omegat)\mathbf{\text{j}},$ find the binormal vector $\mathbf{\text{B}}(0).$

**14.** Given $\mathbf{\text{r}}(t)=\langle 2{e}^{t},{e}^{t}\cos  \;t,{e}^{t}\sin  \;t\rangle ,$ determine the tangent vector $\mathbf{\text{T}}(t).$

**Solution.** $\mathbf{\text{T}}(t)=\langle \frac{2}{\sqrt{6}},\frac{\cos  \;t-\sin  \;t}{\sqrt{6}},\frac{\cos  \;t+\sin  \;t}{\sqrt{6}}\rangle$

**15.** Given $\mathbf{\text{r}}(t)=\langle 2{e}^{t},{e}^{t}\cos  \;t,{e}^{t}\sin  \;t\rangle ,$ determine the unit tangent vector $\mathbf{\text{T}}(t)$ evaluated at $t=0.$

**16.** Given $\mathbf{\text{r}}(t)=\langle 2{e}^{t},{e}^{t}\cos  \;t,{e}^{t}\sin  \;t\rangle ,$ find the unit normal vector $\mathbf{\text{N}}(t)$ evaluated at $t=0,$ $\mathbf{\text{N}}(0).$

**Solution.** $\text{N}\left( 0 \right)=\langle 0,-\frac{\sqrt{2}}{2},\frac{\sqrt{2}}{2}\rangle$

**17.** Given $\mathbf{\text{r}}(t)=\langle 2{e}^{t},{e}^{t}\cos  \;t,{e}^{t}\sin  \;t\rangle ,$ find the unit binormal vector evaluated at $t=0.$

**18.** Given $\mathbf{\text{r}}(t)=t\mathbf{\text{i}}+{t}^{2}\mathbf{\text{j}}+t\mathbf{\text{k}},$ find the unit tangent vector $\mathbf{\text{T}}(t).$ The graph is shown here:

![This figure is the graph of a curve in 3 dimensions. It is inside of a box. The box represents an octant. The curve begins in the bottom left corner of the box and bends through the box to the upper left side.](images/CNX_Calc_Figure_13_03_207.jpg)

**Solution.** $\mathbf{\text{T}}(t)=\frac{1}{\sqrt{4{t}^{2}+2}}<1,2t,1>$

**19.** Find the unit tangent vector $\mathbf{\text{T}}(t)$ and unit normal vector $\mathbf{\text{N}}(t)$ at $t=0$ for the plane curve $\mathbf{\text{r}}(t)=\langle {t}^{3}-4t,5{t}^{2}-2\rangle .$ The graph is shown here:

![This figure is the graph of a curve above the x-axis. The curve decreases in the second quadrant, passes through the y-axis at y=20. Then it intersects the origin. The curve loops at the origin, increasing back through y=20 into the first quadrant.](images/CNX_Calc_Figure_13_03_208.jpg)

**20.** Find the unit tangent vector $\mathbf{\text{T}}(t)$ for $\mathbf{\text{r}}(t)=3t\mathbf{\text{i}}+5{t}^{2}\mathbf{\text{j}}+2t\mathbf{\text{k}}$

**Solution.** $\mathbf{\text{T}}(t)=\frac{1}{\sqrt{100{t}^{2}+13}}(3\mathbf{\text{i}}+10t\mathbf{\text{j}}+2\mathbf{\text{k}})$

**21.** Find the principal normal vector to the curve $\mathbf{\text{r}}(t)=\langle 6\;\cos  \;t,6\;\sin  \;t\rangle$ at the point determined by $t=pi\text{/}3.$

**22.** Find $\mathbf{\text{T}}(t)$ for the curve $\mathbf{\text{r}}(t)=({t}^{3}-4t)\;\mathbf{\text{i}}+(5{t}^{2}-2)\;\mathbf{\text{j}}.$

**Solution.** $\mathbf{\text{T}}(t)=\frac{1}{\sqrt{9{t}^{4}+76{t}^{2}+16}}([3{t}^{2}-4]\mathbf{\text{i}}+10t\mathbf{\text{j}})$

**23.** Find $\mathbf{\text{N}}(t)$ for the curve $\mathbf{\text{r}}(t)=({t}^{3}-4t)\;\mathbf{\text{i}}+(5{t}^{2}-2)\;\mathbf{\text{j}}.$

**24.** Find the unit normal vector $\mathbf{\text{N}}(t)$ for $\mathbf{\text{r}}(t)=\langle 2\;\sin  \;t,5t,2\;\cos  \;t\rangle .$

**Solution.** $\mathbf{\text{N}}(t)=\langle -\sin  \;t,0,-\cos  \;t\rangle$

**25.** Find the unit tangent vector $\mathbf{\text{T}}(t)$ for $\mathbf{\text{r}}(t)=\langle 2\;\sin  \;t,5t,2\;\cos  \;t\rangle .$

**26.** Find the arc-length function $s(t)$ for the line segment given by $\mathbf{\text{r}}(t)=\langle 3-3t,4t\rangle .$ Write *r* as a parameter of *s.*

**Solution.** Arc-length function: $s(t)=5t;$ r as a parameter of *s*: $\mathbf{\text{r}}(s)=(3-\frac{3s}{5})\;\mathbf{\text{i}}+\frac{4s}{5}\mathbf{\text{j}}$

**27.** Parameterize the helix $\mathbf{\text{r}}(t)=\cos  \;t\mathbf{\text{i}}+\sin  \;t\mathbf{\text{j}}+t\mathbf{\text{k}}$ using the arc-length parameter *s*, from $t=0.$

**28.** Parameterize the curve using the arc-length parameter *s*, at the point at which $t=0$ for $\mathbf{\text{r}}(t)={e}^{t}\sin  \;t\mathbf{\text{i}}+{e}^{t}\cos  \;t\mathbf{\text{j}}.$

**Solution.** $\mathbf{\text{r}}(s)=(1+\frac{s}{\sqrt{2}})\;\sin  (\ln  (1+\frac{s}{\sqrt{2}}))\;\mathbf{\text{i}}+(1+\frac{s}{\sqrt{2}})\;\cos  [\ln  (1+\frac{s}{\sqrt{2}})]\mathbf{\text{j}}$

**29.** Find the curvature of the curve $\mathbf{\text{r}}(t)=5\;\cos  \;t\mathbf{\text{i}}+4\;\sin  \;t\mathbf{\text{j}}$ at $t=pi\text{/}3.$ (*Note:* The graph is an ellipse.)

![This figure is the graph of an ellipse. The ellipse is oval along the x-axis. It is centered at the origin and intersects the y-axis at -4 and 4.](images/CNX_Calc_Figure_13_03_209.jpg)

**30.** Find the *x*-coordinate at which the curvature of the curve $y=1\text{/}x$ is a maximum value.

**Solution.** The maximum value of the curvature occurs at $x=1.$

**31.** Find the curvature of the curve $\mathbf{\text{r}}(t)=5\;\cos  \;t\mathbf{\text{i}}+5\;\sin  \;t\mathbf{\text{j}}.$ Does the curvature depend upon the parameter *t*?

**32.** Find the curvature $kappa$ for the curve $y=x-\frac{1}{4}{x}^{2}$ at the point $x=2.$

**Solution.** $\frac{1}{2}$

**33.** Find the curvature $kappa$ for the curve $y=\frac{1}{3}{x}^{3}$ at the point $x=1.$

**34.** Find the curvature $kappa$ of the curve $\mathbf{\text{r}}(t)=t\mathbf{\text{i}}+6{t}^{2}\mathbf{\text{j}}+4t\;\mathbf{\text{k}}.$ The graph is shown here:

![This figure is the graph of a curve in 3 dimensions. It is inside of a box. The box represents an octant. The curve has a parabolic shape in the middle of the box.](images/CNX_Calc_Figure_13_03_210.jpg)

**Solution.** $kappa\approx \frac{49.477}{{(17+144{t}^{2})}^{3\text{/}2}}$

**35.** Find the curvature of $\mathbf{\text{r}}(t)=\langle 2\;\sin  \;t,5t,2\;\cos  \;t\rangle .$

**36.** Find the curvature of $\mathbf{\text{r}}(t)=\sqrt{2}t\mathbf{\text{i}}+{e}^{t}\mathbf{\text{j}}+{e}^{-t}\mathbf{\text{k}}$ at point $P(0,1,1).$

**Solution.** $\frac{1}{2\sqrt{2}}$

**37.** At what point does the curve $y={e}^{x}$ have maximum curvature?

**38.** What happens to the curvature as $x\to \infty$ for the curve $y={e}^{x}?$

**Solution.** The curvature approaches zero.

**39.** Find the point of maximum curvature on the curve $y=\ln  \;x.$

**40.** Find the equations of the normal plane and the osculating plane of the curve $\mathbf{\text{r}}(t)=\langle 2\;\sin  (3t),t,2\;\cos  (3t)\rangle$ at point $(0,pi,-2).$

**Solution.** $y=6x+pi$ and $x+6y=6pi$

**41.** Find equations of the osculating circles of the ellipse $4{y}^{2}+9{x}^{2}=36$ at the points $(2,0)$ and $(0,3).$

**42.** Find the equation for the osculating plane at point $t=pi\text{/}4$ on the curve $\mathbf{\text{r}}(t)=\cos  (2t)\mathbf{\text{i}}+\sin  (2t)\mathbf{\text{j}}+t\mathbf{\text{k}}.$

**Solution.** $x+2z=\frac{pi}{2}$

**43.** Find the radius of curvature of $6y={x}^{3}$ at the point $(2,\frac{4}{3}).$

**44.** Find the curvature at each point $(x,y)$ on the hyperbola $\mathbf{\text{r}}(t)=\langle a\;\cosh  (t),b\;\sinh  (t)\rangle .$

**Solution.** $\frac{{a}^{4}{b}^{4}}{{({b}^{4}{x}^{2}+{a}^{4}{y}^{2})}^{3\text{/}2}}$

**45.** Calculate the curvature of the circular helix $\mathbf{\text{r}}(t)=r\;\sin  (t)\mathbf{\text{i}}+r\;\cos  (t)\mathbf{\text{j}}+t\;\mathbf{\text{k}}.$

**46.** Find the radius of curvature of $y=\ln  (x+1)$ at point $(2,\ln  \;3).$

**Solution.** $\frac{10\sqrt{10}}{3}$

**47.** Find the radius of curvature of the hyperbola $xy=1$ at point $(1,1).$

A particle moves along the plane curve C described by $\mathbf{\text{r}}(t)=t\mathbf{\text{i}}+{t}^{2}\mathbf{\text{j}}.$ Solve the following problems.

**48.** Find the length of the curve over the interval $[0,2].$

**Solution.** $\frac{1}{4}\ln \left( \sqrt{17}+4 \right)+\sqrt{17}\approx 4.647$

**49.** Find the curvature of the plane curve at $t=0,1,2.$

**50.** Describe the curvature as *t* increases from $t=0$ to $t=2.$

**Solution.** The curvature is decreasing over this interval.

The surface of a large cup is formed by revolving the graph of the function $y=0.25{x}^{1.6}$ from $x=0$ to $x=5$ about the *y*-axis (measured in centimeters).

**51.** **[T]** Use technology to graph the surface.

**52.** Find the curvature $kappa$ of the generating curve as a function of *x.*

**Solution.** $kappa=\frac{6}{{x}^{2\text{/}5}(25+4{x}^{6\text{/}5})}$

**53.** **[T]** Use technology to graph the curvature function.

### Key Terms

- **arc-length function** — a function $s(t)$ that describes the arc length of curve *C* as a function of *t*
- **arc-length parameterization** — a reparameterization of a vector-valued function in which the parameter is equal to the arc length
- **binormal vector** — a unit vector orthogonal to the unit tangent vector and the unit normal vector
- **curvature** — the derivative of the unit tangent vector with respect to the arc-length parameter
- **Frenet frame of reference** — (TNB frame) a frame of reference in three-dimensional space formed by the unit tangent vector, the unit normal vector, and the binormal vector
- **normal plane** — a plane that is perpendicular to a curve at any point on the curve
- **osculating circle** — a circle that is tangent to a curve *C* at a point *P* and that shares the same curvature
- **osculating plane** — the plane determined by the unit tangent and the unit normal vector
- **principal unit normal vector** — a vector orthogonal to the unit tangent vector, given by the formula $\frac{\mathbf{{T}^{\prime }}(t)}{\| \mathbf{{T}^{\prime }}(t)\| }$
- **radius of curvature** — the reciprocal of the curvature
- **smooth** — curves where the vector-valued function $\mathbf{\text{r}}(t)$ is differentiable with a non-zero derivative


## 3.4. Motion in Space


**Learning Objectives.**

- Describe the velocity and acceleration vectors of a particle moving in space.
- Explain the tangential and normal components of acceleration.
- State Kepler’s laws of planetary motion.

We have now seen how to describe curves in the plane and in space, and how to determine their properties, such as arc length and curvature. All of this leads to the main goal of this chapter, which is the description of motion along plane curves and space curves. We now have all the tools we need; in this section, we put these ideas together and look at how to use them.

### Motion Vectors in the Plane and in Space

Our starting point is using vector-valued functions to represent the position of an object as a function of time. All of the following material can be applied either to curves in the plane or to space curves. For example, when we look at the orbit of the planets, the curves defining these orbits all lie in a plane because they are elliptical. However, a particle traveling along a helix moves on a curve in three dimensions.

> **Definition.** Let $\mathbf{\text{r}}(t)$ be a twice-differentiable vector-valued function of the parameter *t* that represents the position of an object as a function of time. The *velocity vector* $\mathbf{\text{v}}(t)$ of the object is given by
> $$\text{Velocity}=\mathbf{\text{v}}(t)=\mathbf{{r}^{\prime }}(t).$$
> The *acceleration vector* $\mathbf{\text{a}}(t)$ is defined to be
> $$\text{Acceleration}=\mathbf{\text{a}}(t)=\mathbf{{v}^{\prime }}(t)=\mathbf{\text{r}\prime\prime }(t).$$
> The *speed* is defined to be
> $$\text{Speed}=v(t)=\| \mathbf{\text{v}}(t)\| =\| \mathbf{{r}^{\prime }}(t)\| =\frac{ds}{dt}.$$

Since $\mathbf{\text{r}}(t)$ can be in either two or three dimensions, these vector-valued functions can have either two or three components. In two dimensions, we define $\mathbf{\text{r}}(t)=x(t)\;\mathbf{\text{i}}+y(t)\;\mathbf{\text{j}}$ and in three dimensions $\mathbf{\text{r}}(t)=x(t)\;\mathbf{\text{i}}+y(t)\;\mathbf{\text{j}}+z(t)\;\mathbf{\text{k}}.$ Then the velocity, acceleration, and speed can be written as shown in the following table.

| **Quantity** | **Two Dimensions** | **Three Dimensions** |
|---|---|---|
|  | $\mathbf{\text{r}}(t)=x(t)\;\mathbf{\text{i}}+y(t)\;\mathbf{\text{j}}$ | $\mathbf{\text{r}}(t)=x(t)\;\mathbf{\text{i}}+y(t)\;\mathbf{\text{j}}+z(t)\;\mathbf{\text{k}}$ |
|  | $\mathbf{\text{v}}(t)={x}^{\prime }(t)\;\mathbf{\text{i}}+{y}^{\prime }(t)\;\mathbf{\text{j}}$ | $\mathbf{\text{v}}(t)={x}^{\prime }(t)\;\mathbf{\text{i}}+{y}^{\prime }(t)\;\mathbf{\text{j}}+{z}^{\prime }(t)\;\mathbf{\text{k}}$ |
|  | $\mathbf{\text{a}}(t)={x}^{\prime\prime }(t)\;\mathbf{\text{i}}+{y}^{\prime\prime }(t)\;\mathbf{\text{j}}$ | $\mathbf{\text{a}}(t)={x}^{\prime\prime }(t)\;\mathbf{\text{i}}+{y}^{\prime\prime }(t)\;\mathbf{\text{j}}+{z}^{\prime\prime }(t)\;\mathbf{\text{k}}$ |
|  | $v(t)=\sqrt{{({x}^{\prime }(t))}^{2}+{({y}^{\prime }(t))}^{2}}$ | $v(t)=\sqrt{{({x}^{\prime }(t))}^{2}+{({y}^{\prime }(t))}^{2}+{({z}^{\prime }(t))}^{2}}$ |

**Example 3.14.** *Studying Motion Along a Parabola.* A particle moves in a parabolic path defined by the vector-valued function $\mathbf{\text{r}}(t)={t}^{2}\mathbf{\text{i}}+\sqrt{5-{t}^{2}}\mathbf{\text{j}},$ where *t* measures time in seconds.

1. Find the velocity, acceleration, and speed as functions of time.
2. Sketch the curve along with the velocity vector at time $t=1.$

**Solution.** 1. We use Section 3.4, Section 3.4, and Section 3.4:
  $$\begin{matrix}\mathbf{\text{v}}(t) & = & \mathbf{{r}^{\prime }}(t)=2t\;\mathbf{\text{i}}-\frac{t}{\sqrt{5-{t}^{2}}}\mathbf{\text{j}}\\\mathbf{\text{a}}(t) & = & \mathbf{{v}^{\prime }}(t)=2\mathbf{\text{i}}-5{(5-{t}^{2})}^{-\frac{3}{2}}\mathbf{\text{j}}\\v(t) & = & \| \mathbf{{r}^{\prime }}(t)\| \\ & = & \sqrt{{(2t)}^{2}+{(-\frac{t}{\sqrt{5-{t}^{2}}})}^{2}}\\ & = & \sqrt{4{t}^{2}+\frac{{t}^{2}}{5-{t}^{2}}}\\ & = & \sqrt{\frac{21{t}^{2}-4{t}^{4}}{5-{t}^{2}}}.\end{matrix}$$
2. The graph of $\mathbf{\text{r}}(t)={t}^{2}\mathbf{\text{i}}+\sqrt{5-{t}^{2}}\mathbf{\text{j}}$ is a portion of a parabola (Figure 3.10). The velocity vector at $t=1$ is
  $$\mathbf{\text{v}}(1)=\mathbf{{r}^{\prime }}(1)=2(1)\;\mathbf{\text{i}}-\frac{1}{\sqrt{5-{(1)}^{2}}}\mathbf{\text{j}}=2\mathbf{\text{i}}-\frac{1}{2}\mathbf{\text{j}}$$
  and the acceleration vector at $t=1$ is
  $$\mathbf{\text{a}}(1)=\mathbf{{v}^{\prime }}(1)=2\mathbf{\text{i}}-5{(5-{(1)}^{2})}^{-3\text{/}2}\mathbf{\text{j}}=2\mathbf{\text{i}}-\frac{5}{8}\mathbf{\text{j}}.$$
  Notice that the velocity vector is tangent to the path, as is always the case.
  images/CNX_Calc_Figure_13_04_001.jpg

**Checkpoint 3.14.** A particle moves in a path defined by the vector-valued function $\mathbf{\text{r}}(t)=({t}^{2}-3t)\;\mathbf{\text{i}}+(2t-4)\;\mathbf{\text{j}}+(t+2)\mathbf{\text{k}},$ where *t* measures time in seconds and where distance is measured in feet. Find the velocity, acceleration, and speed as functions of time.

**Solution.** $\begin{matrix}\mathbf{\text{v}}(t)=\mathbf{{r}^{\prime }}(t)=(2t-3)\;\mathbf{\text{i}}+2\mathbf{\text{j}}+\mathbf{\text{k}}\\\mathbf{\text{a}}(t)=\mathbf{{v}^{\prime }}(t)=2\mathbf{\text{i}}\\v(t)=\| \mathbf{{r}^{\prime }}(t)\| =\sqrt{{(2t-3)}^{2}+{2}^{2}+{1}^{2}}=\sqrt{4{t}^{2}-12t+14}\end{matrix}$

The units for velocity and speed are feet per second, and the units for acceleration are feet per second squared.

**Hint.** Use Section 3.4, Section 3.4, and Section 3.4.

To gain a better understanding of the velocity and acceleration vectors, imagine you are driving along a curvy road. If you do not turn the steering wheel, you would continue in a straight line and run off the road. The speed at which you are traveling when you run off the road, coupled with the direction, gives a vector representing your velocity, as illustrated in the following figure.

![At each point along a road traveled by a car, the velocity vector of the car is tangent to the path traveled by the car.](images/CNX_Calc_Figure_13_04_002.jpg)

However, the fact that you must turn the steering wheel to stay on the road indicates that your velocity is always changing (even if your speed is not) because your *direction* is constantly changing to keep you on the road. As you turn to the right, your acceleration vector also points to the right. As you turn to the left, your acceleration vector points to the left. This indicates that your velocity and acceleration vectors are constantly changing, regardless of whether your actual speed varies (Figure 3.12).

![The dashed line represents the trajectory of an object (a car, for example). The acceleration vector points toward the inside of the turn at all times.](images/CNX_Calc_Figure_13_04_003.jpg)

### Components of the Acceleration Vector

We can combine some of the concepts discussed in Arc Length and Curvature with the acceleration vector to gain a deeper understanding of how this vector relates to motion in the plane and in space. Recall that the unit tangent vector **T** and the unit normal vector **N** form an osculating plane at any point *P* on the curve defined by a vector-valued function $\mathbf{\text{r}}(t).$ The following theorem shows that the acceleration vector $\mathbf{\text{a}}(t)$ lies in the osculating plane and can be written as a linear combination of the unit tangent and the unit normal vectors.

> **The Plane of the Acceleration Vector.** The acceleration vector $\mathbf{\text{a}}(t)$ of an object moving along a curve traced out by a twice-differentiable function $\mathbf{\text{r}}(t)$ lies in the plane formed by the unit tangent vector $\mathbf{\text{T}}(t)$ and the principal unit normal vector $\mathbf{\text{N}}(t)$ to *C.* Furthermore,
> $$\mathbf{\text{a}}(t)={v}^{\prime }(t)\;\mathbf{\text{T}}(t)+{[v(t)]}^{2}kappa\;\mathbf{\text{N}}(t).$$
> Here, $v(t)$ is the speed of the object and $kappa$ is the curvature of *C* traced out by $\mathbf{\text{r}}(t).$

#### Proof

Because $\mathbf{\text{v}}(t)=\mathbf{{r}^{\prime }}(t)$ and $\mathbf{\text{T}}(t)=\frac{\mathbf{{r}^{\prime }}(t)}{\| \mathbf{{r}^{\prime }}(t)\| },$ we have $\mathbf{\text{v}}(t)=\| \mathbf{{r}^{\prime }}(t)\| \mathbf{\text{T}}(t)=v(t)\;\mathbf{\text{T}}(t).$ Now we differentiate this equation:

$$\mathbf{\text{a}}(t)=\mathbf{{v}^{\prime }}(t)=\frac{d}{dt}(v(t)\;\mathbf{\text{T}}(t))={v}^{\prime }(t)\;\mathbf{\text{T}}(t)+v(t)\;\mathbf{{T}^{\prime }}(t).$$

Since $\mathbf{\text{N}}(t)=\frac{\mathbf{{T}^{\prime }}(t)}{\| \mathbf{{T}^{\prime }}(t)\| },$ we know $\mathbf{{T}^{\prime }}(t)=\| \mathbf{{T}^{\prime }}(t)\| \mathbf{\text{N}}(t),$ so

$$\mathbf{\text{a}}(t)={v}^{\prime }(t)\;\mathbf{\text{T}}(t)+v(t)\| \mathbf{{T}^{\prime }}(t)\| \mathbf{\text{N}}(t).$$

A formula for curvature is $kappa=\frac{\| \mathbf{{T}^{\prime }}(t)\| }{\| \mathbf{{r}^{\prime }}(t)\| },$ so $\| \mathbf{{T}^{\prime }}(t)\| =kappa\| \mathbf{{r}^{\prime }}(t)\| =kappav(t).$ This gives $\mathbf{\text{a}}(t)={v}^{\prime }(t)\;\mathbf{\text{T}}(t)+kappa{(v(t))}^{2}\mathbf{\text{N}}(t).$

□

The coefficients of $\mathbf{\text{T}}(t)$ and $\mathbf{\text{N}}(t)$ are referred to as the *tangential component of acceleration* and the *normal component of acceleration*, respectively. We write ${a}_{\mathbf{\text{T}}}$ to denote the tangential component and ${a}_{\mathbf{\text{N}}}$ to denote the normal component.

> **Tangential and Normal Components of Acceleration.** Let $\mathbf{\text{r}}(t)$ be a vector-valued function that denotes the position of an object as a function of time. Then $\mathbf{\text{a}}(t)=\mathbf{\text{r}\prime\prime }(t)$ is the acceleration vector. The tangential and normal components of acceleration ${a}_{\mathbf{\text{T}}}$ and ${a}_{\mathbf{\text{N}}}$ are given by the formulas
> $${a}_{\mathbf{\text{T}}}=\mathbf{\text{a}}\cdot  \mathbf{\text{T}}=\frac{\mathbf{\text{v}}\cdot  \mathbf{\text{a}}}{\| \mathbf{\text{v}}\| }$$
> and
> $${a}_{\mathbf{\text{N}}}=\mathbf{\text{a}}\cdot  \mathbf{\text{N}}=\frac{\| \mathbf{\text{v}}\;\times \;\mathbf{\text{a}}\| }{\| \mathbf{\text{v}}\| }=\sqrt{{\| \mathbf{\text{a}}\| }^{2}-{a}_{\mathbf{\text{T}}}^{2}}.$$
> These components are related by the formula
> $$\mathbf{\text{a}}(t)={a}_{\mathbf{\text{T}}}\mathbf{\text{T}}(t)+{a}_{\mathbf{\text{N}}}\mathbf{\text{N}}(t).$$
> Here $\mathbf{\text{T}}(t)$ is the unit tangent vector to the curve defined by $\mathbf{\text{r}}(t),$ and $\mathbf{\text{N}}(t)$ is the unit normal vector to the curve defined by $\mathbf{\text{r}}(t).$

The normal component of acceleration is also called the *centripetal component of acceleration* or sometimes the *radial component of acceleration*. To understand centripetal acceleration, suppose you are traveling in a car on a circular track at a constant speed. Then, as we saw earlier, the acceleration vector points toward the center of the track at all times. As a rider in the car, you feel a pull toward the *outside* of the track because you are constantly turning. This sensation acts in the opposite direction of centripetal acceleration. The same holds true for noncircular paths. The reason is that your body tends to travel in a straight line and resists the force resulting from acceleration that push it toward the side. Note that at point *B* in Figure 3.13 the acceleration vector is pointing backward. This is because the car is decelerating as it goes into the curve.

![The tangential and normal components of acceleration can be used to describe the acceleration vector.](images/CNX_Calc_Figure_13_04_004.jpg)

The tangential and normal unit vectors at any given point on the curve provide a frame of reference at that point. The tangential and normal components of acceleration are the projections of the acceleration vector onto **T** and **N**, respectively.

**Example 3.15.** *Finding Components of Acceleration.* A particle moves in a path defined by the vector-valued function $\mathbf{\text{r}}(t)={t}^{2}\mathbf{\text{i}}+(2t-3)\;\mathbf{\text{j}}+(3{t}^{2}-3t)\;\mathbf{\text{k}},$ where *t* measures time in seconds and distance is measured in feet.

1. Find ${a}_{\mathbf{\text{T}}}$ and ${a}_{\mathbf{\text{N}}}$ as functions of *t*.
2. Find ${a}_{\mathbf{\text{T}}}$ and ${a}_{\mathbf{\text{N}}}$ at time $t=2.$

**Solution.** 1. Let’s start with Section 3.4:
  $$\begin{matrix}\mathbf{\text{v}}(t) & = & \mathbf{{r}^{\prime }}(t)=2t\;\mathbf{\text{i}}+2\mathbf{\text{j}}+(6t-3)\;\mathbf{\text{k}}\\\mathbf{\text{a}}(t) & = & \mathbf{{v}^{\prime }}(t)=2\mathbf{\text{i}}+6\mathbf{\text{k}}\\{a}_{\mathbf{\text{T}}} & = & \frac{\mathbf{\text{v}}\cdot  \mathbf{\text{a}}}{\| \mathbf{\text{v}}\| }\\ & = & \frac{(2t\;\mathbf{\text{i}}+2\mathbf{\text{j}}+(6t-3)\;\mathbf{\text{k}})\cdot  (2\mathbf{\text{i}}+6\mathbf{\text{k}})}{\| 2t\;\mathbf{\text{i}}+2\mathbf{\text{j}}+(6t-3)\;\mathbf{\text{k}}\| }\\ & = & \frac{4t+6(6t-3)}{\sqrt{{(2t)}^{2}+{2}^{2}+{(6t-3)}^{2}}}\\ & = & \frac{40t-18}{\sqrt{40{t}^{2}-36t+13}}.\end{matrix}$$
  Then we apply Section 3.4:
  $$\begin{matrix}{a}_{\mathbf{\text{N}}} & =\sqrt{{\| \mathbf{\text{a}}\| }^{2}-{a\;\mathbf{\text{T}}}^{2}}\\ & =\sqrt{{\| 2\mathbf{\text{i}}+6\mathbf{\text{k}}\| }^{2}-{(\frac{40t-18}{\sqrt{40{t}^{2}-36t+13}})}^{2}}\\ & =\sqrt{4+36-\frac{{(40t-18)}^{2}}{40{t}^{2}-36t+13}}\\ & =\sqrt{\frac{40(40{t}^{2}-36t+13)-(1600{t}^{2}-1440t+324)}{40{t}^{2}-36t+13}}\\ & =\sqrt{\frac{196}{40{t}^{2}-36t+13}}\\ & =\frac{14}{\sqrt{40{t}^{2}-36t+13}}.\end{matrix}$$
2. We must evaluate each of the answers from part a. at $t=2\text{:}$
  $$\begin{matrix}{a}_{\mathbf{\text{T}}}(2) & = & \frac{40(2)-18}{\sqrt{40{(2)}^{2}-36(2)+13}}\\ & = & \frac{80-18}{\sqrt{160-72+13}}=\frac{62}{\sqrt{101}}\\{a}_{\mathbf{\text{N}}}(2) & = & \frac{14}{\sqrt{40{(2)}^{2}-36(2)+13}}\\ & = & \frac{14}{\sqrt{160-72+13}}=\frac{14}{\sqrt{101}}.\end{matrix}$$
  The units of acceleration are feet per second squared, as are the units of the normal and tangential components of acceleration.

**Checkpoint 3.15.** An object moves in a path defined by the vector-valued function $\mathbf{\text{r}}(t)=4t\;\mathbf{\text{i}}+{t}^{2}\mathbf{\text{j}},$ where *t* measures time in seconds.

1. Find ${a}_{\mathbf{\text{T}}}$ and ${a}_{\mathbf{\text{N}}}$ as functions of *t*.
2. Find ${a}_{\mathbf{\text{T}}}$ and ${a}_{\mathbf{\text{N}}}$ at time $t=-3.$

**Solution.** 1. $\begin{matrix}\text{v}(t) & = & {\mathbf{r}}^{'}(t)=4\text{i}+2t\;\text{j}\\\text{a}(t) & = & {\mathbf{v}}^{'}(t)=2\text{j}\\{a}_{\mathbf{\text{T}}} & = & \frac{2t}{\sqrt{{t}^{2}+4}},{a}_{\mathbf{\text{N}}}=\frac{4}{\sqrt{4+{t}^{2}}}\end{matrix}$
2. ${a}_{\mathbf{\text{T}}}(-3)=-\frac{6\sqrt{13}}{13},{a}_{\mathbf{\text{N}}}=\frac{4\sqrt{13}}{13}$

**Hint.** Use Section 3.4 and Section 3.4.

### Projectile Motion

Now let’s look at an application of vector functions. In particular, let’s consider the effect of gravity on the motion of an object as it travels through the air, and how it determines the resulting trajectory of that object. In the following, we ignore the effect of air resistance. This situation, with an object moving with an initial velocity but with no forces acting on it other than gravity, is known as *projectile motion*. It describes the motion of objects from golf balls to baseballs, and from arrows to cannonballs.

First we need to choose a coordinate system. If we are standing at the origin of this coordinate system, then we choose the positive *y*-axis to be up, the negative *y-*axis to be down, and the positive *x-*axis to be forward (i.e., away from the thrower of the object). The effect of gravity is in a downward direction, so Newton’s second law tells us that the force on the object resulting from gravity is equal to the mass of the object times the acceleration resulting from to gravity, or ${F}_{g}=mg,$ where ${F}_{g}$ represents the force from gravity and *g* represents the acceleration resulting from gravity at Earth’s surface. The value of *g* in the English system of measurement is approximately 32 ft/sec² and it is approximately 9.8 m/sec² in the metric system. This is the only force acting on the object. Since gravity acts in a downward direction, we can write the force resulting from gravity in the form ${F}_{g}=-mg\;\mathbf{\text{j}},$ as shown in the following figure.

![An object is falling under the influence of gravity.](images/CNX_Calc_Figure_13_04_005.jpg)

> Visit this [website](http://www.openstax.org/l/20_projectile) for a video showing projectile motion.

Newton’s second law also tells us that $F=m\;\mathbf{\text{a}},$ where **a** represents the acceleration vector of the object. This force must be equal to the force of gravity at all times, so we therefore know that

$$\begin{matrix}F & = & {F}_{g}\\m\;\mathbf{\text{a}} & = & -mg\;\mathbf{\text{j}}\\\mathbf{\text{a}} & = & -g\;\mathbf{\text{j}}.\end{matrix}$$

Now we use the fact that the acceleration vector is the first derivative of the velocity vector. Therefore, we can rewrite the last equation in the form

$$\mathbf{{v}^{\prime }}(t)=-g\;\mathbf{\text{j}}.$$

By taking the antiderivative of each side of this equation we obtain

$$\begin{matrix}\mathbf{\text{v}}(t) & =\int -g\;\mathbf{\text{j}}dt\\ & =-gt\;\mathbf{\text{j}}+{\mathbf{\text{C}}}_{1}\end{matrix}$$

for some constant vector ${\mathbf{\text{C}}}_{1}.$ To determine the value of this vector, we can use the velocity of the object at a fixed time, say at time $t=0.$ We call this velocity the *initial velocity*: $\mathbf{\text{v}}(0)={\mathbf{\text{v}}}_{0}.$ Therefore, $\mathbf{\text{v}}(0)=-g(0)\;\mathbf{\text{j}}+{\mathbf{\text{C}}}_{1}={\mathbf{\text{v}}}_{0}$ and ${\mathbf{\text{C}}}_{1}={\mathbf{\text{v}}}_{0}.$ This gives the velocity vector as $\mathbf{\text{v}}(t)=-gt\;\mathbf{\text{j}}+{\mathbf{\text{v}}}_{0}.$

Next we use the fact that velocity $\mathbf{\text{v}}(t)$ is the derivative of position $\mathbf{\text{s}}(t).$ This gives the equation

$$\mathbf{{s}^{\prime }}(t)=-gt\;\mathbf{\text{j}}+{\mathbf{\text{v}}}_{0}.$$

Taking the antiderivative of both sides of this equation leads to

$$\begin{matrix}\mathbf{\text{s}}(t) & =\int -gt\;\mathbf{\text{j}}+{\mathbf{\text{v}}}_{0}dt\\ & =-\frac{1}{2}g{t}^{2}\mathbf{\text{j}}+{\mathbf{\text{v}}}_{0}t+{\mathbf{\text{C}}}_{2},\end{matrix}$$

with another unknown constant vector ${\mathbf{\text{C}}}_{2}.$ To determine the value of ${\mathbf{\text{C}}}_{2},$ we can use the position of the object at a given time, say at time $t=0.$ We call this position the *initial position*: $\mathbf{\text{s}}(0)={\mathbf{\text{s}}}_{0}.$ Therefore, $\mathbf{\text{s}}(0)=-(1\text{/}2)g{(0)}^{2}\mathbf{\text{j}}+{\mathbf{\text{v}}}_{0}(0)+{\mathbf{\text{C}}}_{2}={\mathbf{\text{s}}}_{0}$ and ${\mathbf{\text{C}}}_{2}={\mathbf{\text{s}}}_{0}.$ This gives the position of the object at any time as

$$\mathbf{\text{s}}(t)=-\frac{1}{2}g{t}^{2}\mathbf{\text{j}}+{\mathbf{\text{v}}}_{0}t+{\mathbf{\text{s}}}_{0}.$$

Let’s take a closer look at the initial velocity and initial position. In particular, suppose the object is thrown upward from the origin at an angle $theta$ to the horizontal, with initial speed ${v}_{0}.$ How can we modify the previous result to reflect this scenario? First, we can assume it is thrown from the origin. If not, then we can move the origin to the point from where it is thrown. Therefore, ${\mathbf{\text{s}}}_{0}=\mathbf{0},$ as shown in the following figure.

![Projectile motion when the object is thrown upward at an angle $theta.$ The horizontal motion is at constant velocity and the vertical motion is at constant acceleration.](images/CNX_Calc_Figure_13_04_006.jpg)

We can rewrite the initial velocity vector in the form ${\mathbf{\text{v}}}_{0}={v}_{0}\cos  \;theta\;\mathbf{\text{i}}+{v}_{0}\sin  \;theta\;\mathbf{\text{j}}.$ Then the equation for the position function $\mathbf{\text{s}}(t)$ becomes

$$\begin{matrix}\mathbf{\text{s}}(t) & =-\frac{1}{2}g{t}^{2}\;\mathbf{\text{j}}+{v}_{0}t\;\cos  \;theta\;\mathbf{\text{i}}+{v}_{0}t\;\sin  \;theta\;\mathbf{\text{j}}\\ & ={v}_{0}t\;\cos  \;theta\;\mathbf{\text{i}}+{v}_{0}t\;\sin  \;theta\;\mathbf{\text{j}}-\frac{1}{2}g{t}^{2}\;\mathbf{\text{j}}\\ & ={v}_{0}t\;\cos  \;theta\;\mathbf{\text{i}}+({v}_{0}t\;\sin  \;theta\;-\frac{1}{2}g{t}^{2})\;\mathbf{\text{j}}.\end{matrix}$$

The coefficient of **i** represents the horizontal component of $\mathbf{\text{s}}(t)$ and is the horizontal distance of the object from the origin at time *t.* The maximum value of the horizontal distance (measured at the same initial and final altitude) is called the range *R*. The coefficient of **j** represents the vertical component of $\mathbf{\text{s}}(t)$ and is the altitude of the object at time *t.* The maximum value of the vertical distance is the height *H*.

**Example 3.16.** *Motion of a Cannonball.* During an Independence Day celebration, a cannonball is fired from a cannon on a cliff toward the water. The cannon is aimed at an angle of 30° above horizontal and the initial speed of the cannonball is $600\;\text{ft/sec}\text{.}$ The cliff is 100 ft above the water (Figure 3.16).

1. Find the maximum height of the cannonball.
2. How long will it take for the cannonball to splash into the sea?
3. How far out to sea will the cannonball hit the water?
  images/CNX_Calc_Figure_13_04_007.jpg

**Solution.** We use the equation

$$\mathbf{\text{s}}(t)={v}_{0}t\;\cos  \;theta\;\mathbf{\text{i}}+({v}_{0}t\;\sin  \;theta-\frac{1}{2}g{t}^{2})\;\mathbf{\text{j}}$$

with $theta=30^\circ ,$ $g=32{\;\text{ft/sec}}^{2},$ and ${v}_{0}=600$ ft/sec. Then the position equation becomes

$$\begin{matrix}\mathbf{\text{s}}(t) & =600t(\cos  \;30)\;\mathbf{\text{i}}+(600t\;\sin  \;30-\frac{1}{2}(32){t}^{2})\;\mathbf{\text{j}}\\ & =300t\sqrt{3}\mathbf{\text{i}}+(300t-16{t}^{2})\;\mathbf{\text{j}}.\end{matrix}$$

1. The cannonball reaches its maximum height when the vertical component of its velocity is zero, because the cannonball is neither rising nor falling at that point. The velocity vector is
  $$\begin{matrix}\mathbf{\text{v}}(t) & =\mathbf{{s}^{\prime }}(t)\\ & =300\sqrt{3}\mathbf{\text{i}}+(300-32t)\;\mathbf{\text{j}}.\end{matrix}$$
  Therefore, the vertical component of velocity is given by the expression $300-32t.$ Setting this expression equal to zero and solving for *t* gives $t=9.375$ sec. The height of the cannonball at this time is given by the vertical component of the position vector, evaluated at $t=9.375.$
  $$\begin{matrix}\mathbf{\text{s}}(9.375) & =300(9.375)\sqrt{3}\mathbf{\text{i}}+(300(9.375)-16{(9.375)}^{2})\;\mathbf{\text{j}}\\ & =4871.39\mathbf{\text{i}}+1406.25\mathbf{\text{j}}\end{matrix}$$
  Therefore, the maximum height of the cannonball is 1406.39 ft above the cannon, or 1506.39 ft above sea level.
2. When the cannonball lands in the water, it is 100 ft below the cannon. Therefore, the vertical component of the position vector is equal to $-100.$ Setting the vertical component of $\mathbf{\text{s}}(t)$ equal to $-100$ and solving, we obtain
  $$\begin{matrix}\\300t-16{t}^{2} & = & -100\\16{t}^{2}-300t-100 & = & 0\\4{t}^{2}-75t-25 & = & 0\\t & = & \frac{75\pm \sqrt{{(-75)}^{2}-4(4)(-25)}}{2(4)}\\ & = & \frac{75\pm \sqrt{6025}}{8}\\ & = & \frac{75\pm 5\sqrt{241}}{8}.\end{matrix}$$
  The positive value of *t* that solves this equation is approximately 19.08. Therefore, the cannonball hits the water after approximately 19.08 sec.
3. To find the distance out to sea, we simply substitute the answer from part (b) into $\mathbf{\text{s}}(t)\text{:}$
  $$\begin{matrix}\mathbf{\text{s}}(19.08) & =300(19.08)\sqrt{3}\mathbf{\text{i}}+(300(19.08)-16{(19.08)}^{2})\;\mathbf{\text{j}}\\ & =9914.26\;\mathbf{\text{i}}-100.7424\;\mathbf{\text{j}}.\end{matrix}$$
  Therefore, the ball hits the water about 9914.26 ft away from the base of the cliff. Notice that the vertical component of the position vector is very close to $-100,$ which tells us that the ball just hit the water. Note that 9914.26 feet is not the true range of the cannon since the cannonball lands in the ocean at a location below the cannon. The range of the cannon would be determined by finding how far out the cannonball is when its height is 100 ft above the water (the same as the altitude of the cannon).

**Checkpoint 3.16.** An archer fires an arrow at an angle of 40° above the horizontal with an initial speed of 98 m/sec. The height of the archer is 171.5 cm. Find the horizontal distance the arrow travels before it hits the ground.

**Solution.** 967.15 m

**Hint.** The equation for the position vector needs to account for the height of the archer in meters.

One final question remains: In general, what is the maximum distance a projectile can travel, given its initial speed? To determine this distance, we assume the projectile is fired from ground level and we wish it to return to ground level. In other words, we want to determine an equation for the range. In this case, the equation of projectile motion is

$$\mathbf{\text{s}}(t)={v}_{0}t\;\cos  \;theta\;\mathbf{\text{i}}+({v}_{0}t\;\sin  \;theta-\frac{1}{2}g{t}^{2})\;\mathbf{\text{j}}.$$

Setting the second component equal to zero and solving for *t* yields

$$\begin{matrix}\\{v}_{0}t\;\sin  \;theta-\frac{1}{2}g{t}^{2} & = & 0\\t({v}_{0}\sin  \;theta-\frac{1}{2}gt) & = & 0.\end{matrix}$$

Therefore, either $t=0$ or $t=\frac{2{v}_{0}\sin  \;theta}{g}.$ We are interested in the second value of *t*, so we substitute this into $\mathbf{\text{s}}(t),$ which gives

$$\begin{matrix}\mathbf{\text{s}}(\frac{2{v}_{0}\sin  \;theta}{g}) & ={v}_{0}(\frac{2{v}_{0}\sin  \;theta}{g})\cos  \;theta\;\mathbf{\text{i}}+({v}_{0}(\frac{2{v}_{0}\sin  \;theta}{g})\sin  \;theta-\frac{1}{2}g{(\frac{2{v}_{0}\sin  \;theta}{g})}^{2})\;\mathbf{\text{j}}\\ & =(\frac{2{v}_{0}^{2}\sin  \;theta\;\cos  \;theta}{g})\;\mathbf{\text{i}}\\ & =\frac{{v}_{0}^{2}\sin  \;2theta}{g}\mathbf{\text{i}}.\end{matrix}$$

Thus, the expression for the range of a projectile fired at an angle $theta$ is

$$R=\frac{{v}_{0}^{2}\sin  \;2theta}{g}\mathbf{\text{i}}.$$

The only variable in this expression is $theta.$ To maximize the distance traveled, take the derivative of the coefficient of **i** with respect to $theta$ and set it equal to zero:

$$\begin{matrix}\\\\\frac{d}{dtheta}(\frac{{v}_{0}^{2}\sin  \;2theta}{g}) & = & 0\\\frac{2{v}_{0}^{2}\cos  \;2theta}{g} & = & 0\\theta & = & 45^\circ .\end{matrix}$$

This value of $theta$ is the smallest positive value that makes the derivative equal to zero. Therefore, in the absence of air resistance, the best angle to fire a projectile (to maximize the range) is at a $45^\circ$ angle. The distance it travels is given by

$$\mathbf{\text{s}}(\frac{2{v}_{0}\sin  \;45}{g})=\frac{{v}_{0}^{2}\sin  \;90}{g}\mathbf{\text{i}}=\frac{{v}_{0}^{2}}{g}\mathbf{\text{j}}.$$

Therefore, the range for an angle of $45^\circ$ is ${v}_{0}^{2}\text{/}g.$

### Kepler’s Laws

During the early 1600s, Johannes Kepler was able to use the amazingly accurate data from his mentor Tycho Brahe to formulate his three laws of planetary motion, now known as *Kepler’s laws of planetary motion*. These laws also apply to other objects in the solar system in orbit around the Sun, such as comets (e.g., Halley’s comet) and asteroids. Variations of these laws apply to satellites in orbit around Earth.

> **Kepler’s Laws of Planetary Motion.**
> 1. The path of any planet about the Sun is elliptical in shape, with the center of the Sun located at one focus of the ellipse (the law of ellipses).
> 2. A line drawn from the center of the Sun to the center of a planet sweeps out equal areas in equal time intervals (the law of equal areas) (Figure 3.17).
> 3. The ratio of the squares of the periods of any two planets is equal to the ratio of the cubes of the lengths of their semimajor orbital axes (the law of harmonies).

![Kepler’s first and second laws are pictured here. The Sun is located at a focus of the elliptical orbit of any planet. Furthermore, the shaded areas are all equal, assuming that the amount of time measured as the planet moves is the same for each region.](images/CNX_Calc_Figure_13_04_008.jpg)

Kepler’s third law is especially useful when using appropriate units. In particular, *1 astronomical unit* is defined to be the average distance from Earth to the Sun, and is now recognized to be 149,597,870,700 m or, approximately 93,000,000 mi. We therefore write 1 A.U. = 93,000,000 mi. Since the time it takes for Earth to orbit the Sun is 1 year, we use Earth years for units of time. Then, substituting 1 year for the period of Earth and 1 A.U. for the average distance to the Sun, Kepler’s third law can be written as

$${T}_{p}^{2}={D}_{p}^{3}$$

for any planet in the solar system, where ${T}_{P}$ is the period of that planet measured in Earth years and ${D}_{P}$ is the average distance from that planet to the Sun measured in astronomical units. Therefore, if we know the average distance from a planet to the Sun (in astronomical units), we can then calculate the length of its year (in Earth years), and vice versa.

Kepler’s laws were formulated based on observations from Brahe; however, they were not proved formally until Sir Isaac Newton was able to apply calculus. Furthermore, Newton was able to generalize Kepler’s third law to other orbital systems, such as a moon orbiting around a planet. Kepler’s original third law only applies to objects orbiting the Sun.

#### Proof

Let’s now prove Kepler’s first law using the calculus of vector-valued functions. First we need a coordinate system. Let’s place the Sun at the origin of the coordinate system and let the vector-valued function $\mathbf{\text{r}}(t)$ represent the location of a planet as a function of time. Newton proved Kepler’s law using his second law of motion and his law of universal gravitation. Newton’s second law of motion can be written as $\mathbf{\text{F}}=m\;\mathbf{\text{a}},$ where **F** represents the net force acting on the planet. His law of universal gravitation can be written in the form $\mathbf{\text{F}}=-\frac{GmM}{{\| \mathbf{\text{r}}\| }^{2}}\cdot  \frac{\mathbf{\text{r}}}{\| \mathbf{\text{r}}\| },$ which indicates that the force resulting from the gravitational attraction of the Sun points back toward the Sun, and has magnitude $\frac{GmM}{{\| \mathbf{\text{r}}\| }^{2}}$ (Figure 3.18).

![The gravitational force between Earth and the Sun is equal to the mass of the earth times its acceleration.](images/CNX_Calc_Figure_13_04_009.jpg)

Setting these two forces equal to each other, and using the fact that $\mathbf{\text{a}}(t)=\mathbf{{v}^{\prime }}(t),$ we obtain

$$m\;\mathbf{{v}^{\prime }}(t)=-\frac{GmM}{{\| \mathbf{\text{r}}\| }^{2}}\cdot  \frac{\mathbf{\text{r}}}{\| \mathbf{\text{r}}\| },$$

which can be rewritten as

$$\frac{d\;\mathbf{\text{v}}}{dt}=-\frac{GM}{{\| \mathbf{\text{r}}\| }^{3}}\mathbf{\text{r}}.$$

This equation shows that the vectors $d\;\mathbf{\text{v}}\text{/}dt$ and **r** are parallel to each other, so $d\;\mathbf{\text{v}}\text{/}dt\;\times \;\mathbf{\text{r}}=\mathbf{0}.$ Next, let’s differentiate $\mathbf{\text{r}}\;\times \;\mathbf{\text{v}}$ with respect to time:

$$\frac{d}{dt}(\mathbf{\text{r}}\;\times \;\mathbf{\text{v}})=\frac{d\;\mathbf{\text{r}}}{dt}\;\times \;\mathbf{\text{v}}+\mathbf{\text{r}}\;\times \;\frac{d\;\mathbf{\text{v}}}{dt}=\mathbf{\text{v}}\;\times \;\mathbf{\text{v}}+\mathbf{0}=\mathbf{0}.$$

This proves that $\mathbf{\text{r}}\;\times \;\mathbf{\text{v}}$ is a constant vector, which we call **C**. Since $\mathbf{\text{r}}$ and **v** are both perpendicular to **C** for all values of *t*, they must lie in a plane perpendicular to **C**. Therefore, the motion of the planet lies in a plane.

Next we calculate the expression $d\;\mathbf{\text{v}}\text{/}dt\;\times \;\mathbf{\text{C}}\text{:}$

$$\frac{d\;\mathbf{\text{v}}}{dt}\;\times \;\mathbf{\text{C}}=-\frac{GM}{{\| \mathbf{\text{r}}\| }^{3}}\mathbf{\text{r}}\;\times \;(\mathbf{\text{r}}\;\times \;\mathbf{\text{v}})=-\frac{GM}{{\| \mathbf{\text{r}}\| }^{3}}[(\mathbf{\text{r}}\cdot  \mathbf{\text{v}})\;\mathbf{\text{r}}-(\mathbf{\text{r}}\cdot  \mathbf{\text{r}})\;\mathbf{\text{v}}].$$

The last equality in Section 3.4 is from the triple cross product formula.

We need an expression for $\mathbf{\text{r}}\cdot  \mathbf{\text{v}}.$ To calculate this, we differentiate $\mathbf{\text{r}}\cdot  \mathbf{\text{r}}$ with respect to time:

$$\frac{d}{dt}(\mathbf{\text{r}}\cdot  \mathbf{\text{r}})=\frac{d\;\mathbf{\text{r}}}{dt}\cdot  \mathbf{\text{r}}+\mathbf{\text{r}}\cdot  \frac{d\;\mathbf{\text{r}}}{dt}=2\mathbf{\text{r}}\cdot  \frac{d\;\mathbf{\text{r}}}{dt}=2\mathbf{\text{r}}\cdot  \mathbf{\text{v}}.$$

Since $\mathbf{\text{r}}\cdot  \mathbf{\text{r}}={\| \mathbf{\text{r}}\| }^{2},$ we also have

$$\frac{d}{dt}(\mathbf{\text{r}}\cdot  \mathbf{\text{r}})=\frac{d}{dt}{\| \mathbf{\text{r}}\| }^{2}=2\| \mathbf{\text{r}}\| \frac{d}{dt}\| \mathbf{\text{r}}\| .$$

Combining Section 3.4 and Section 3.4, we get

$$\begin{matrix}2\mathbf{\text{r}}\cdot  \mathbf{\text{v}} & = & 2\| \mathbf{\text{r}}\| \frac{d}{dt}\| \mathbf{\text{r}}\| \\\mathbf{\text{r}}\cdot  \mathbf{\text{v}} & = & \| \mathbf{\text{r}}\| \frac{d}{dt}\| \mathbf{\text{r}}\| .\end{matrix}$$

Substituting this into Section 3.4 gives us

$$\begin{matrix}\frac{d\;\mathbf{\text{v}}}{dt}\;\times \;\mathbf{\text{C}} & =-\frac{GM}{{\| \mathbf{\text{r}}\| }^{3}}[(\mathbf{\text{r}}\cdot  \mathbf{\text{v}})\;\mathbf{\text{r}}-(\mathbf{\text{r}}\cdot  \mathbf{\text{r}})\;\mathbf{\text{v}}]\\ & =-\frac{GM}{{\| \mathbf{\text{r}}\| }^{3}}[\| \mathbf{\text{r}}\| (\frac{d}{dt}\| \mathbf{\text{r}}\| )\;\mathbf{\text{r}}-{\| \mathbf{\text{r}}\| }^{2}\mathbf{\text{v}}]\\ & =-GM[\frac{1}{{\| \mathbf{\text{r}}\| }^{2}}(\frac{d}{dt}\| \mathbf{\text{r}}\| )\;\mathbf{\text{r}}-\frac{1}{\| \mathbf{\text{r}}\| }\mathbf{\text{v}}]\\ & =GM[\frac{\mathbf{\text{v}}}{\| \mathbf{\text{r}}\| }-\frac{\mathbf{\text{r}}}{{\| \mathbf{\text{r}}\| }^{2}}(\frac{d}{dt}\| \mathbf{\text{r}}\| )].\end{matrix}$$

However,

$$\begin{matrix}\frac{d}{dt}\;\frac{\mathbf{\text{r}}}{\| \mathbf{\text{r}}\| } & =\frac{\frac{d}{dt}(\mathbf{\text{r}})\| \mathbf{\text{r}}\| -\mathbf{\text{r}}\frac{d}{dt}\| \mathbf{\text{r}}\| }{{\| \mathbf{\text{r}}\| }^{2}}\\ & =\frac{\frac{d\;\mathbf{\text{r}}}{dt}}{\| \mathbf{\text{r}}\| }-\frac{\mathbf{\text{r}}}{{\| \mathbf{\text{r}}\| }^{2}}\;\frac{d}{dt}\| \mathbf{\text{r}}\| \\ & =\frac{\mathbf{\text{v}}}{\| \mathbf{\text{r}}\| }-\frac{\mathbf{\text{r}}}{{\| \mathbf{\text{r}}\| }^{2}}\;\frac{d}{dt}\| \mathbf{\text{r}}\| .\end{matrix}$$

Therefore, Section 3.4 becomes

$$\frac{d\;\mathbf{\text{v}}}{dt}\;\times \;\mathbf{\text{C}}=GM(\frac{d}{dt}\;\frac{\mathbf{\text{r}}}{\| \mathbf{\text{r}}\| }).$$

Since **C** is a constant vector, we can integrate both sides and obtain

$$\mathbf{\text{v}}\;\times \;\mathbf{\text{C}}=GM\frac{\mathbf{\text{r}}}{\| \mathbf{\text{r}}\| }+\mathbf{\text{D}},$$

where **D** is a constant vector. Our goal is to solve for $\| \mathbf{\text{r}}\| .$ Let’s start by calculating $\mathbf{\text{r}}\cdot  (\mathbf{\text{v}}\;\times \;\mathbf{\text{C}})\text{:}$

$$\mathbf{\text{r}}\cdot  (\mathbf{\text{v}}\;\times \;\mathbf{\text{C}})=\mathbf{\text{r}}\cdot  (GM\frac{\mathbf{\text{r}}}{\| \mathbf{\text{r}}\| }+\mathbf{\text{D}})=GM\frac{{\| \mathbf{\text{r}}\| }^{2}}{\| \mathbf{\text{r}}\| }+\mathbf{\text{r}}\cdot  \mathbf{\text{D}}=GM\| \mathbf{\text{r}}\| +\mathbf{\text{r}}\cdot  \mathbf{\text{D}}.$$

However, $\mathbf{\text{r}}\cdot  (\mathbf{\text{v}}\;\times \;\mathbf{\text{C}})=(\mathbf{\text{r}}\;\times \;\mathbf{\text{v}})\cdot  \mathbf{\text{C}},$ so

$$(\mathbf{\text{r}}\;\times \;\mathbf{\text{v}})\cdot  \mathbf{\text{C}}=GM\| \mathbf{\text{r}}\| +\mathbf{\text{r}}\cdot  \mathbf{\text{D}}.$$

Since $\mathbf{\text{r}}\;\times \;\mathbf{\text{v}}=\mathbf{\text{C}},$ we have

$${\| \mathbf{\text{C}}\| }^{2}=GM\| \mathbf{\text{r}}\| +\mathbf{\text{r}}\cdot  \mathbf{\text{D}}.$$

Note that $\mathbf{\text{r}}\cdot  \mathbf{\text{D}}=\| \mathbf{\text{r}}\| \| \mathbf{\text{D}}\| \cos  \;theta,$ where $theta$ is the angle between **r** and **D.** Therefore,

$${\| \mathbf{\text{C}}\| }^{2}=GM\| \mathbf{\text{r}}\| +\| \mathbf{\text{r}}\| \| \mathbf{\text{D}}\| \cos  \;theta.$$

Solving for $\| \mathbf{\text{r}}\| ,$

$$\| \mathbf{\text{r}}\| =\frac{{\| \mathbf{\text{C}}\| }^{2}}{GM+\| \mathbf{\text{D}}\| \cos  \;theta}=\frac{{\| \mathbf{\text{C}}\| }^{2}}{GM}(\frac{1}{1+e\;\cos  \;theta}),$$

where $e=\| \mathbf{\text{D}}\| \text{/}GM.$ This is the polar equation of a conic with a focus at the origin, which we set up to be the Sun. It is a hyperbola if $e>1,$ a parabola if $e=1,$ or an ellipse if $e<1.$ Since planets have closed orbits, the only possibility is an ellipse. However, at this point it should be mentioned that hyperbolic comets do exist. These are objects that are merely passing through the solar system at speeds too great to be trapped into orbit around the Sun. As they pass close enough to the Sun, the gravitational field of the Sun deflects the trajectory enough so the path becomes hyperbolic.

□

**Example 3.17.** *Using Kepler’s Third Law for Nonheliocentric Orbits.* Kepler’s third law of planetary motion can be modified to the case of one object in orbit around an object other than the Sun, such as the Moon around the Earth. In this case, Kepler’s third law becomes

$${P}^{2}=\frac{4{pi}^{2}{a}^{3}}{G(m+M)},$$

where *m* is the mass of the Moon and *M* is the mass of Earth, *a* represents the length of the major axis of the elliptical orbit, and *P* represents the period.

Given that the mass of the Moon is 
	$7.35\;\times \;{10}^{22}\;\text{kg,}$ the mass of Earth is 
	$5.97\;\times \;{10}^{24}\;\text{kg,}$ 
	$G=6.67\;\times \;{10}^{-11}{\text{m}}^{3}\text{/}\text{kg}\cdot  {\sec  }^{2},$ and the period of the moon is 27.3 days, let’s find the length of the major axis of the orbit of the Moon around Earth.

**Solution.** It is important to be consistent with units. Since the universal gravitational constant contains seconds in the units, we need to use seconds for the period of the Moon as well:

$$27.3\;\text{days}\;\times \;\frac{24\;\text{hr}}{1\;\text{day}}\;\times \;\frac{3600\;\sec  }{1\;\text{hour}}=2,358,720\;\sec  \text{.}$$

Substitute all the data into Section 3.4 and solve for *a:*

$$\begin{matrix}{(2,358,720\;\sec  )}^{2} & = & \frac{4{pi}^{2}{a}^{3}}{(6.67\;\times \;{10}^{-11}\;\frac{{\text{m}}^{3}}{\text{kg}\cdot  \;{\sec  }^{2}})(7.35\;x\;{10}^{22}\text{kg}+5.97\;x\;{10}^{24}\text{kg})}\\5.563\;\times \;{10}^{12} & = & \frac{4{pi}^{2}{a}^{3}}{(6.67\;\times \;{10}^{-11}\;{\text{m}}^{3})(6.04\;x\;{10}^{24})}\\(5.563\;\times \;{10}^{12})(6.67\;\times \;{10}^{-11}\;{\text{m}}^{3})(6.04\;\times \;{10}^{24}) & = & 4{pi}^{2}{a}^{3}\\{a}^{3} & = & \frac{2.241\;\times \;{10}^{27}}{4{pi}^{2}}{\text{m}}^{3}\\a & = & 3.84\;\times \;{10}^{8}\text{m}\\ & \approx  & 384,000\;\text{km.}\end{matrix}$$

**Analysis.** According to solarsystem.nasa.gov, the actual average distance from the Moon to Earth is 384,400 km. This is calculated using reflectors left on the Moon by Apollo astronauts back in the 1960s.

**Checkpoint 3.17.** Titan is the largest moon of Saturn. The mass of Titan is approximately $1.35\;\times \;{10}^{23}$ kg. The mass of Saturn is approximately $5.68\;\times \;{10}^{26}$ kg. Titan takes approximately 16 days to orbit Saturn. Use this information, along with the universal gravitation constant $G=6.67\;\times \;{10}^{-11}{\text{m}}^{3}\text{/}\text{kg}\cdot  {\sec  }^{2}$ to estimate the distance from Titan to Saturn.

**Solution.** $a=1.224\;\times \;{10}^{9}\text{m}\approx 1,224,000\;\text{km}$

**Hint.** Make sure your units agree, then use Section 3.4.

**Example 3.18.** *Chapter Opener: Halley’s Comet.* ![This is a picture of Halley’s Comet. It is a bright ball of light towards the right of the picture with a tail of trailing light. There are also stars throughout the picture.](images/CNX_Calc_Figure_13_04_010.jpg)

We now return to the chapter opener, which discusses the motion of Halley’s comet around the Sun. Kepler’s first law states that Halley’s comet follows an elliptical path around the Sun, with the Sun as one focus of the ellipse. The period of Halley’s comet is approximately 76.1 years, depending on how closely it passes by Jupiter and Saturn as it passes through the outer solar system. Let’s use $T=76.1$ years. What is the average distance of Halley’s comet from the Sun?

**Solution.** Using the equation ${T}^{2}={D}^{3}$ with $T=76.1,$ we obtain ${D}^{3}=5791.21,$ so $D\approx 17.96$ A.U. This comes out to approximately $1.67\;\times \;{10}^{9}$ mi.

A natural question to ask is: What are the maximum (aphelion) and minimum (perihelion) distances from Halley’s Comet to the Sun? The eccentricity of the orbit of Halley’s Comet is 0.967 (Source: http://nssdc.gsfc.nasa.gov/planetary/factsheet/cometfact.html). Recall that the formula for the eccentricity of an ellipse is $e=c\text{/}a,$ where *a* is the length of the semimajor axis and *c* is the distance from the center to either focus. Therefore, $0.967=c\text{/}17.96$ and $c\approx 17.37$ A.U. Subtracting this from *a* gives the perihelion distance $p=a-c=17.96-17.37=0.59$ A.U. According to the National Space Science Data Center (Source: http://nssdc.gsfc.nasa.gov/planetary/factsheet/cometfact.html), the perihelion distance for Halley’s comet is 0.587 A.U. To calculate the aphelion distance, we add

$$P=a+c=17.96+17.37=35.33\;\text{A}\text{.U}\text{.}$$

This is approximately $3.3\;\times \;{10}^{9}$ mi. The average distance from Pluto to the Sun is 39.5 A.U. (Source: http://www.oarval.org/furthest.htm), so it would appear that Halley’s Comet stays just within the orbit of Pluto.

> **Navigating a Banked Turn.** How fast can a racecar travel through a circular turn without skidding and hitting the wall? The answer could depend on several factors:
> - The weight of the car;
> - The friction between the tires and the road;
> - The radius of the circle;
> - The “steepness” of the turn.
> In this project we investigate this question for NASCAR racecars at the Bristol Motor Speedway in Tennessee. Before considering this track in particular, we use vector functions to develop the mathematics and physics necessary for answering questions such as this.
> A car of mass *m* moves with constant angular speed $omega$ around a circular curve of radius *R* (Figure 3.19). The curve is banked at an angle $theta.$ If the height of the car off the ground is *h*, then the position of the car at time *t* is given by the function $r(t)=\langle R\;\cos  (omegat),R\;\sin  (omegat),h\rangle .$
> ![Views of a race car moving around a track.](images/CNX_Calc_Figure_13_01_005.jpg)
> 1. Find the velocity function $\mathbf{\text{v}}(t)$ of the car. Show that **v** is tangent to the circular curve. This means that, without a force to keep the car on the curve, the car will shoot off of it.
> 2. Show that the speed of the car is $omegaR.$ Use this to show that $(2pir)\text{/}|\mathbf{\text{v}}|=(2pi)\text{/}omega.$
> 3. Find the acceleration **a**. Show that this vector points toward the center of the circle and that $|\mathbf{\text{a}}|=R{omega}^{2}.$
> 4. The force required to produce this circular motion is called the *centripetal force*, and it is denoted **F**cₑₙₜ. This force points toward the center of the circle (not toward the ground). Show that $|{\mathbf{\text{F}}}_{\text{cent}}|=(m{|\mathbf{\text{v}}|}^{2})\text{/}R.$ 
> As the car moves around the curve, three forces act on it: gravity, the force exerted by the road (this force is perpendicular to the ground), and the friction force (Figure 3.20). Because describing the frictional force generated by the tires and the road is complex, we use a standard approximation for the frictional force. Assume that $|\mathbf{\text{f}}|=mu|\mathbf{\text{N}}|$ for some positive constant $mu.$ The constant $mu$ is called the *coefficient of friction*.
>   images/CNX_Calc_Figure_13_01_006.jpg
>   Let ${v}_{\max  }$ denote the maximum speed the car can attain through the curve without skidding. In other words, ${v}_{\max  }$ is the fastest speed at which the car can navigate the turn. When the car is traveling at this speed, the magnitude of the centripetal force is
>   $$|{\mathbf{\text{F}}}_{\text{cent}}|=\frac{m{v}_{\max  }^{2}}{R}.$$
>   The next three questions deal with developing a formula that relates the speed ${v}_{\max  }$ to the banking angle $theta.$
> 5. Show that $|\mathbf{\text{N}}|\;\cos  \;theta=mg+|\mathbf{\text{f}}|\;\sin  \;theta.$ Conclude that $|\mathbf{\text{N}}|=(mg)\text{/}(\cos  \;theta-mu\;\sin  \;theta).$
> 6. The centripetal force is the sum of the forces in the horizontal direction, since the centripetal force points toward the center of the circular curve. Show that
>   $$|{\mathbf{\text{F}}}_{\text{cent}|}=|\mathbf{\text{N}}|\;\sin  \;theta+|\mathbf{\text{f}}|\;\cos  \;theta.$$
>   Conclude that
>   $$|{\mathbf{\text{F}}}_{\text{cent}|}=\frac{\sin  \;theta+mu\;\cos  \;theta}{\cos  \;theta-mu\;\sin  \;theta}mg.$$
> 7. Show that ${\text{v}}_{\max  }^{2}=((\sin  \;theta+mu\;\cos  \;theta)\text{/}(\cos  \;theta-mu\;\sin  \;theta))gR.$ Conclude that the maximum speed does not actually depend on the mass of the car. 
> Now that we have a formula relating the maximum speed of the car and the banking angle, we are in a position to answer the questions like the one posed at the beginning of the project. 
> The Bristol Motor Speedway is a NASCAR short track in Bristol, Tennessee. The track has the approximate shape shown in Figure 3.21. Each end of the track is approximately semicircular, so when cars make turns they are traveling along an approximately circular curve. If a car takes the inside track and speeds along the bottom of turn 1, the car travels along a semicircle of radius approximately 211 ft with a banking angle of 24°. If the car decides to take the outside track and speeds along the top of turn 1, then the car travels along a semicircle with a banking angle of 28°. (The track has variable angle banking.)
> ![At the Bristol Motor Speedway, Bristol, Tennessee (a), the turns have an inner radius of about 211 ft and a width of 40 ft (b). (credit: part (a) photo by Raniel Diaz, Flickr)](images/CNX_Calc_Figure_13_01_007.jpg)
> The coefficient of friction for a normal tire in dry conditions is approximately 0.7. Therefore, we assume the coefficient for a NASCAR tire in dry conditions is approximately 0.98.
> Before answering the following questions, note that it is easier to do computations in terms of feet and seconds, and then convert the answers to miles per hour as a final step.
> 1. In dry conditions, how fast can the car travel through the bottom of the turn without skidding?
> 2. In dry conditions, how fast can the car travel through the top of the turn without skidding?
> 3. In wet conditions, the coefficient of friction can become as low as 0.1. If this is the case, how fast can the car travel through the bottom of the turn without skidding?
> 4. Suppose the measured speed of a car going along the outside edge of the turn is 105 mph. Estimate the coefficient of friction for the car’s tires.

### Key Concepts

- If $\mathbf{\text{r}}(t)$ represents the position of an object at time *t*, then $\mathbf{\text{r}}\prime (t)$ represents the velocity and $\mathbf{\text{r}\prime\prime }(t)$ represents the acceleration of the object at time *t.* The magnitude of the velocity vector is speed.
- The acceleration vector always points toward the concave side of the curve defined by $\mathbf{\text{r}}(t).$ The tangential and normal components of acceleration ${a}_{\mathbf{\text{T}}}$ and ${a}_{\mathbf{\text{N}}}$ are the projections of the acceleration vector onto the unit tangent and unit normal vectors to the curve.
- Kepler’s three laws of planetary motion describe the motion of objects in orbit around the Sun. His third law can be modified to describe motion of objects in orbit around other celestial objects as well.
- Newton was able to use his law of universal gravitation in conjunction with his second law of motion and calculus to prove Kepler’s three laws.

### Key Equations

|  |  |
|---|---|
| **Velocity** | $\mathbf{\text{v}}(t)=\mathbf{{r}^{\prime }}(t)$ |
| **Acceleration** | $\mathbf{\text{a}}(t)=\mathbf{{v}^{\prime }}(t)=\mathbf{\text{r}\prime\prime }(t)$ |
| **Speed** | $v(t)=\\| \mathbf{\text{v}}(t)\\| =\\| \mathbf{{r}^{\prime }}(t)\\| =\frac{ds}{dt}$ |
| **Tangential component of acceleration** | ${a}_{\mathbf{\text{T}}}=\mathbf{\text{a}}\cdot  \mathbf{\text{T}}=\frac{\mathbf{\text{v}}\cdot  \mathbf{\text{a}}}{\\| \mathbf{\text{v}}\\| }$ |
| **Normal component of acceleration** | ${a}_{\mathbf{\text{N}}}=\mathbf{\text{a}}\cdot  \mathbf{\text{N}}=\frac{\\| \mathbf{\text{v}}\;\times \;\mathbf{\text{a}}\\| }{\\| \mathbf{\text{v}}\\| }=\sqrt{{\\| \mathbf{\text{a}}\\| }^{2}-{a\;}_{\mathbf{\text{T}}}^{2}}$ |

### Exercises

**1.** Given $\mathbf{\text{r}}(t)=(3{t}^{2}-2)\mathbf{\text{i}}+(2t-\sin  (t))\mathbf{\text{j}},$ find the velocity of a particle moving along this curve.

![This figure is a curve in the xy plane. The curve begins in the fourth quadrant towards the y-axis, intersects below 0 to the x axis, then bends around to intersect the positive y-axis and increasing through the first quadrant.](images/CNX_Calc_Figure_13_04_205.jpg)

**Solution.** $\mathbf{\text{v}}(t)=(6t)\mathbf{\text{i}}+(2-\cos  (t))\mathbf{\text{j}}$

**2.** Given $\mathbf{\text{r}}(t)=(3{t}^{2}-2)\mathbf{\text{i}}+(2t-\sin  (t))\mathbf{\text{j}},$ find the acceleration vector of a particle moving along the curve in the preceding exercise.

Given the following position functions, find the velocity, acceleration, and speed in terms of the parameter *t*.

**3.** $\mathbf{\text{r}}(t)=\langle 3\;\cos  \;t,3\;\sin  \;t,{t}^{2}\rangle$

**Solution.** $\mathbf{\text{v}}(t)=\langle -3\;\sin  \;t,3\;\cos  \;t,2t\rangle ,$ $\mathbf{\text{a}}(t)=\langle -3\;\cos  \;t,-3\;\sin  \;t,2\rangle ,$ $\text{speed}=\sqrt{9+4{t}^{2}}$

**4.** $\mathbf{\text{r}}(t)={e}^{-t}\mathbf{\text{i}}+{t}^{2}\mathbf{\text{j}}+\tan  \;t\;\mathbf{\text{k}}$

**5.** $\mathbf{\text{r}}(t)=2\;\cos  \;t\;\mathbf{\text{j}}+3\;\sin  \;t\;\mathbf{\text{k}}.$

**Solution.** $\mathbf{v}(t)=-2\sin \;t\;\mathbf{j}+3\;\cos \;t\;\mathbf{k},$ $\mathbf{\text{a}}(t)=-2\;\cos  \;t\;\mathbf{\text{j}}-3\;\sin  \;t\;\mathbf{\text{k}},$ $\text{speed}=\sqrt{4\;{\sin  }^{2}t+9{\cos  }^{2}t}$

Find the velocity, acceleration, and speed of a particle with the given position function.

**6.** $\mathbf{\text{r}}(t)=\langle {t}^{2}-1,t\rangle$

**7.** $\mathbf{\text{r}}(t)=\langle {e}^{t},{e}^{-t}\rangle$. The graph is shown here:

![This figure is a curve in 3 dimensions. It is inside of a box. The box represents an octant. The curve begins in the bottom of the box, from the lower left, and bends through the box to the other side, in the lower right.](images/CNX_Calc_Figure_13_04_207.jpg)

**Solution.** $\mathbf{\text{v}}(t)={e}^{t}\mathbf{\text{i}}-{e}^{-t}\mathbf{\text{j}},$ $\mathbf{\text{a}}(t)={e}^{t}\mathbf{\text{i}}+{e}^{-t}\mathbf{\text{j}},$ speed = $\| \mathbf{\text{v}}(t)\| =\sqrt{{e}^{2t}+{e}^{-2t}}$

**8.** $\mathbf{\text{r}}(t)=\langle \sin  \;t,t,\cos  \;t\rangle .$

**9.** The position function of an object is given by $\mathbf{\text{r}}(t)=\langle {t}^{2},5t,{t}^{2}-16t\rangle .$ At what time is the speed a minimum?

**Solution.** $t=4$

**10.** Let $\mathbf{\text{r}}(t)=r\;\cosh  (omegat)\mathbf{\text{i}}+r\;\sinh  (omegat)\mathbf{\text{j}}.$ Find the velocity and acceleration vectors and show that the acceleration is proportional to $\mathbf{\text{r}}(t).$

Consider the motion of a point on the circumference of a rolling circle. As the circle rolls, it generates the cycloid $\mathbf{\text{r}}(t)=(omegat-\sin  (omegat))\;\mathbf{\text{i}}+(1-\cos  (omegat))\;\mathbf{\text{j}},$ where $omega$ is the angular velocity of the circle:

![This figure is a curve in the first octant. It is semicircles connected representing humps. It begins at the origin and touches the x axis at 4pi, and 8pi.](images/CNX_Calc_Figure_13_04_201.jpg)

**11.** Find the equations for the velocity, acceleration, and speed of the particle at any time.

**Solution.** $\mathbf{\text{v}}(t)=(omega-omega\;\cos  (omegat))\;\mathbf{\text{i}}+(omega\;\sin  (omegat))\;\mathbf{\text{j}},$ $\mathbf{\text{a}}(t)=({omega}^{2}\sin  (omegat))\;\mathbf{\text{i}}+({omega}^{2}\cos  (omegat))\;\mathbf{\text{j}},$ $\text{speed}=\sqrt{{omega}^{2}-2{omega}^{2}\cos  (omegat)+{omega}^{2}{\cos  }^{2}(omegat)+{omega}^{2}{\sin  }^{2}(omegat)}\;\text{=}\;\sqrt{2{omega}^{2}(1-\cos  (omegat))}$

A person on a hang glider is spiraling upward as a result of the rapidly rising air on a path having position vector $\mathbf{\text{r}}(t)=(3\;\cos  \;t)\mathbf{\text{i}}+(3\;\sin  \;t)\mathbf{\text{j}}+{t}^{2}\mathbf{\text{k}}.$ The path is similar to that of a helix, although it is not a helix. The graph is shown here:

![This figure is a curve in 3 dimensions. It is inside of a box. The box represents an octant. The curve is connected in the box, from the lower left, and bends through the box to the upper right.](images/CNX_Calc_Figure_13_04_208.jpg)

Find the following quantities:

**12.** The velocity and acceleration vectors

**13.** The glider’s speed at any time

**Solution.** $\| \mathbf{\text{v}}(t)\| =\sqrt{9+4{t}^{2}}$

**14.** The times, if any, at which the glider’s acceleration is orthogonal to its velocity

Given that $\mathbf{\text{r}}(t)=\langle {e}^{-5t}\sin  \;t,{e}^{-5t}\cos  \;t,4{e}^{-5t}\rangle$ is the position vector of a moving particle, find the following quantities:

**15.** The velocity of the particle

**Solution.** $\mathbf{\text{v}}(t)=\langle {e}^{-5t}(\cos  \;t-5\;\sin  \;t),-{e}^{-5t}(\sin  \;t+5\;\cos  \;t),-20{e}^{-5t}\rangle$

**16.** The speed of the particle

**17.** The acceleration of the particle

**Solution.** $\mathbf{\text{a}}(t)={\langle e}^{-5t}(-\sin  \;t-5\;\cos  \;t)-5{e}^{-5t}(\cos  \;t-5\;\sin  \;t),$ $-{e}^{-5t}(\cos  \;t-5\;\sin  \;t)+5{e}^{-5t}(\sin  \;t+5\;\cos  \;t),100{e}^{-5t}\rangle$

**18.** Find the maximum speed of a point on the circumference of an automobile tire of radius 1 ft when the automobile is traveling at 55 mph.

A projectile is shot in the air from ground level with an initial velocity of 500 m/sec at an angle of 60° with the horizontal. The graph is shown here:

![This figure is a curve in the fourth quadrant. The curve is decreasing. It begins at the origin and decreases into the fourth quadrant. Answer the following questions.](images/CNX_Calc_Figure_13_04_209.jpg)

**19.** At what time does the projectile reach maximum height?

**Solution.** 44.185 sec

**20.** What is the approximate maximum height of the projectile?

**21.** At what time is the maximum range of the projectile attained?

**Solution.** $t=88.37$ sec

**22.** What is the maximum range?

**23.** What is the total flight time of the projectile?

**Solution.** 88.37 sec

A projectile is fired at a height of 1.5 m above the ground with an initial velocity of 100 m/sec and at an angle of 30° above the horizontal. Use this information to answer the following questions:

**24.** Determine the maximum height of the projectile.

**25.** Determine the range of the projectile.

**Solution.** The range is approximately 886.29 m.

**26.** A golf ball is hit in a horizontal direction off the top edge of a building that is 100 ft tall. How fast must the ball be launched to land 450 ft away?

**27.** A projectile is fired from ground level at an angle of 8° with the horizontal. The projectile is to have a range of 50 m. Find the minimum velocity necessary to achieve this range.

**Solution.** $\mathbf{\text{v}}=42.16$ m/sec

**28.** Prove that an object moving in a straight line at a constant speed has an acceleration of zero.

**29.** The acceleration of an object is given by $\mathbf{\text{a}}(t)=t\;\mathbf{\text{j}}+t\;\mathbf{\text{k}}.$ The velocity at $t=1$ sec is $\mathbf{\text{v}}(1)=5\mathbf{\text{j}}$ and the position of the object at $t=1$ sec is $\mathbf{\text{r}}(1)=0\mathbf{\text{i}}+0\mathbf{\text{j}}+0\mathbf{\text{k}}.$ Find the object’s position at any time.

**Solution.** $\mathbf{\text{r}}(t)=0\mathbf{\text{i}}+(\frac{1}{6}{t}^{3}+4.5t-\frac{14}{3})\;\mathbf{\text{j}}+(\frac{{t}^{3}}{6}-\frac{1}{2}t+\frac{1}{3})\;\mathbf{\text{k}}$

**30.** Find $\mathbf{\text{r}}(t)$ given that $\mathbf{\text{a}}(t)=-32\mathbf{\text{j}},$ $\mathbf{\text{v}}(0)=600\sqrt{3}\mathbf{\text{i}}+600\mathbf{\text{j}},$ and $\mathbf{\text{r}}(0)=\mathbf{0}.$

**31.** Find the tangential and normal components of acceleration for $\mathbf{\text{r}}(t)=a\;\cos  (omegat)\mathbf{\text{i}}+a\;\sin  (omegat)\mathbf{\text{j}}$ at $t=0.$

**Solution.** ${a}_{T}=0,$ ${a}_{N}=a{omega}^{2}$

**32.** Given $\mathbf{\text{r}}(t)={t}^{2}\mathbf{\text{i}}+2t\;\mathbf{\text{j}}$ and $t=1,$ find the tangential and normal components of acceleration.

For each of the following problems, find the tangential and normal components of acceleration.

**33.** $\mathbf{\text{r}}(t)=\langle {e}^{t}\cos  \;t,{e}^{t}\sin  \;t,{e}^{t}\rangle .$ The graph is shown here:

![This figure is a curve in 3 dimensions. It is inside of a box. The box represents an octant. The curve begins in the bottom of the box, from the lower left, and bends through the box to the other side, in the upper left.](images/CNX_Calc_Figure_13_04_210.jpg)

**Solution.** ${a}_{T}=\sqrt{3}{e}^{t},$ ${a}_{N}=\sqrt{2}{e}^{t}$

**34.** $\mathbf{\text{r}}(t)=\langle \cos  (2t),\sin  (2t),1\rangle$

**35.** $\mathbf{\text{r}}(t)=\langle 2t,{t}^{2},\frac{{t}^{3}}{3}\rangle$

**Solution.** ${a}_{T}=2t,$ ${a}_{N}=2$

**36.** $\mathbf{\text{r}}(t)=\langle \frac{2}{3}{(1+t)}^{3\text{/}2},\frac{2}{3}{(1-t)}^{3\text{/}2},\sqrt{2}t\rangle$

**37.** $\mathbf{\text{r}}(t)=\langle 6t,3{t}^{2},2{t}^{3}\rangle$

**Solution.** ${a}_{T}\frac{6t+12{t}^{3}}{\sqrt{1+{t}^{4}+{t}^{2}}},$ ${a}_{N}=6\sqrt{\frac{1+4{t}^{2}+{t}^{4}}{1+{t}^{2}+{t}^{4}}}$

**38.** $\mathbf{\text{r}}(t)={t}^{2}\mathbf{\text{i}}+{t}^{2}\mathbf{\text{j}}+{t}^{3}\mathbf{\text{k}}$

**39.** $\mathbf{\text{r}}(t)=3\;\cos  (2pit)\;\mathbf{\text{i}}+3\;\sin  (2pit)\;\mathbf{\text{j}}$

**Solution.** ${a}_{T}=0,$ ${a}_{N}=12{pi}^{2}$

**40.** Find the position vector-valued function $\mathbf{\text{r}}(t),$ given that $\mathbf{\text{a}}(t)=\mathbf{\text{i}}+{e}^{t}\mathbf{\text{j}},$ $\mathbf{\text{v}}(0)=2\mathbf{\text{j}},$ and $\mathbf{\text{r}}(0)=2\mathbf{\text{i}}.$

**41.** The force on a particle is given by $\mathbf{\text{f}}(t)=(\cos  \;t)\;\mathbf{\text{i}}+(\sin  \;t)\;\mathbf{\text{j}}.$ The particle is located at point $(c,0)$ at $t=0.$ The initial velocity of the particle is given by $\mathbf{\text{v}}(0)={v}_{0}\mathbf{\text{j}}.$ Find the path of the particle of mass **m**. (Recall, $\mathbf{\text{F}}=m\cdot  \mathbf{\text{a}}.)$

**Solution.** $\mathbf{\text{r}}(t)=(\frac{-1}{m}\cos  \;t+c+\frac{1}{m})\;\mathbf{\text{i}}+(\frac{-\sin  \;t}{m}+({v}_{0}+\frac{1}{m})t)\;\mathbf{\text{j}}$

**42.** An automobile that weighs 2700 lb makes a turn on a flat road while traveling at 56 ft/sec. If the radius of the turn is 70 ft, what is the required frictional force to keep the car from skidding?

**43.** Using Kepler’s laws, it can be shown that ${v}_{0}=\sqrt{\frac{2GM}{{r}_{0}}}$ is the minimum speed needed when $theta=0$ so that an object will escape from the pull of a central force resulting from mass *M*. Use this result to find the minimum speed when $theta=0$ for a space capsule to escape from the gravitational pull of Earth if the probe is at an altitude of 300 km above Earth’s surface.

**Solution.** 10.94 km/sec

**44.** Find the time in years it takes the dwarf planet Pluto to make one orbit about the Sun given that $a=39.5$ A.U.

Suppose that the position function for an object in three dimensions is given by the equation $\mathbf{\text{r}}(t)=t\;\cos  (t)\mathbf{\text{i}}+t\;\sin  (t)\mathbf{\text{j}}+3t\;\mathbf{\text{k}}.$

**45.** Show that the particle moves on a circular cone.

**46.** Find the angle between the velocity and acceleration vectors when $t=1.5.$

**47.** Find the tangential and normal components of acceleration when $t=1.5.$

**Solution.** ${a}_{T}=0.43\;{\text{m/sec}}^{2},$ ${a}_{N}=2.46\;{\text{m/sec}}^{2}$

### Chapter Review Exercises

*True or False*? Justify your answer with a proof or a counterexample.

**1.** A parametric equation that passes through points P and Q can be given by $\mathbf{\text{r}}(t)=\langle {t}^{2},3t+1,t-2\rangle ,$ where $P(1,4,-1)$ and $Q(16,11,2).$

**2.** $\frac{d}{dt}[\mathbf{\text{u}}(t)\;\times \;\mathbf{\text{u}}(t)]=2\mathbf{{\text{u}}^{\prime }}(t)\;\times \;\mathbf{\text{u}}(t)$

**Solution.** False, $\frac{d}{dt}[\mathbf{\text{u}}(t)\;\times \;\mathbf{\text{u}}(t)]=0$

**3.** The curvature of a circle of radius $r$ is constant everywhere. Furthermore, the curvature is equal to $1\text{/}r.$

**4.** The speed of a particle with a position function $\mathbf{\text{r}}(t)$ is $(\mathbf{{\text{r}}^{\prime }}(t))\text{/}(|\mathbf{{\text{r}}^{\prime }}(t)|).$

**Solution.** False, it is $|\mathbf{{\text{r}}^{\prime }}(t)|$

Find the domains of the vector-valued functions.

**5.** $\mathbf{\text{r}}(t)=\langle \sin  (t),\ln  (t),\sqrt{t}\rangle$

**6.** $\mathbf{\text{r}}(t)=\langle {e}^{t},\frac{1}{\sqrt{4-t}},\sec  (t)\rangle$

**Solution.** $t<4,$ $t\ne \frac{npi}{2}$

Sketch the curves for the following vector equations. Use a calculator if needed.

**7.** **[T]** $\mathbf{\text{r}}(t)=\langle {t}^{2},{t}^{3}\rangle$

**8.** **[T]** $\mathbf{\text{r}}(t)=\langle \sin  (20t){e}^{-t},\cos  (20t){e}^{-t},{e}^{-t}\rangle$

**Solution.**

![This figure is a curve in 3 dimensions. It is inside of a box. The box represents an octant. The curve begins in the center of the bottom of the box and spirals to the top of the box, increasing radius as it goes.](images/CNX_Calc_Figure_13_04_204.jpg)

Find a vector function that describes the following curves.

**9.** Intersection of the cylinder ${x}^{2}+{y}^{2}=4$ with the plane $x+z=6$

**10.** Intersection of the cone $z=\sqrt{{x}^{2}+{y}^{2}}$ and plane $z=y-4$

**Solution.** $\mathbf{\text{r}}(t)=\langle t,2-\frac{{t}^{2}}{8},-2-\frac{{t}^{2}}{8}\rangle$

Find the derivatives of $\mathbf{\text{u}}(t),$ $\mathbf{{\text{u}}^{\prime }}(t),$ $\mathbf{{\text{u}}^{\prime }}(t)\;\times \;\mathbf{\text{u}}(t),$ $\mathbf{\text{u}}(t)\;\times \;\mathbf{{\text{u}}^{\prime }}(t),$ and $\mathbf{\text{u}}(t)\cdot  \mathbf{{\text{u}}^{\prime }}(t).$ Find the unit tangent vector.

**11.** $\mathbf{\text{u}}(t)=\langle {e}^{t},{e}^{-t}\rangle$

**12.** $\mathbf{\text{u}}(t)=\langle {t}^{2},2t+6,4{t}^{5}-12\rangle$

**Solution.** $\mathbf{{\text{u}}^{\prime }}(t)=\langle 2t,2,20{t}^{4}\rangle ,$ $\mathbf{\text{u}\prime\prime }(t)=\langle 2,0,80{t}^{3}\rangle ,$ $\frac{d}{dt}[\mathbf{{\text{u}}^{\prime }}(t)\;\times \;\mathbf{\text{u}}(t)]=\langle -480{t}^{3}-160{t}^{4},24+75{t}^{2},12+4t\rangle ,$ $\frac{d}{dt}[\mathbf{\text{u}}(t)\;\times \;\mathbf{{\text{u}}^{\prime }}(t)]=\langle 480{t}^{3}+160{t}^{4},-24-75{t}^{2},-12-4t\rangle ,$ $\frac{d}{dt}[\mathbf{\text{u}}(t)\cdot  \mathbf{{\text{u}}^{\prime }}(t)]=720{t}^{8}-9600{t}^{3}+6{t}^{2}+4,$ unit tangent vector: $\mathbf{\text{T}}(t)=\frac{2t}{\sqrt{400{t}^{8}+4{t}^{2}+4}}\;\mathbf{\text{i}}+\frac{2}{\sqrt{400{t}^{8}+4{t}^{2}+4}}\;\mathbf{\text{j}}+\frac{20{t}^{4}}{\sqrt{400{t}^{8}+4{t}^{2}+4}}\;\mathbf{\text{k}}$

Evaluate the following integrals.

**13.** $\int (\tan  (t)\sec  (t)\mathbf{\text{i}}-t{e}^{3t}\mathbf{\text{j}})dt$

**14.** $\int_{1}^{4}\mathbf{\text{u}}(t)dt,$ with $\mathbf{\text{u}}(t)=\langle \frac{\ln  (t)}{t},\frac{1}{\sqrt{t}},\sin  (\frac{tpi}{4})\rangle$

**Solution.** $\frac{\ln  {(4)}^{2}}{2}\mathbf{\text{i}}+2\mathbf{\text{j}}+\frac{2(2+\sqrt{2})}{pi}\mathbf{\text{k}}$

Find the length for the following curves.

**15.** $\mathbf{\text{r}}(t)=\langle 3t,4\;\cos  (t),4\;\sin  (t)\rangle$ for $1\le t\le 4$

**16.** $\mathbf{\text{r}}(t)=2\mathbf{\text{i}}+\text{t}\;\mathbf{\text{j}}+3{t}^{2}\mathbf{\text{k}}$ for $0\le t\le 1$

**Solution.** $\frac{\sqrt{37}}{2}+\frac{1}{12}{\sinh  }^{-1}(6)$

Reparameterize the following functions with respect to their arc length measured from $t=0$ in direction of increasing $t.$

**17.** $\mathbf{\text{r}}(t)=2t\;\mathbf{\text{i}}+(4t-5)\mathbf{\text{j}}+(1-3t)\mathbf{\text{k}}$

**18.** $\mathbf{\text{r}}(t)=\cos  (2t)\mathbf{\text{i}}+8t\;\mathbf{\text{j}}-\sin  (2t)\mathbf{\text{k}}$

**Solution.** $\mathbf{\text{r}}(t(s))=\cos  (\frac{2s}{\sqrt{68}})\mathbf{\text{i}}+\frac{8s}{\sqrt{68}}\mathbf{\text{j}}-\sin  (\frac{2s}{\sqrt{68}})\mathbf{\text{k}}$

Find the curvature for the following vector functions.

**19.** $\mathbf{\text{r}}(t)=(2\;\sin  \;t)\mathbf{\text{i}}-4t\;\mathbf{\text{j}}+(2\;\cos  \;t)\mathbf{\text{k}}$

**20.** $\mathbf{\text{r}}(t)=\sqrt{2}{e}^{t}\mathbf{\text{i}}+\sqrt{2}{e}^{-t}\mathbf{\text{j}}+2t\;\mathbf{\text{k}}$

**Solution.** $\frac{{e}^{2t}}{{({e}^{2t}+1)}^{2}}$

**21.** Find the unit tangent vector, the unit normal vector, and the binormal vector for $\mathbf{\text{r}}(t)=2\;\cos  \;t\;\mathbf{\text{i}}+3t\;\mathbf{\text{j}}+2\;\sin  \;t\;\mathbf{\text{k}}.$

**22.** Find the tangential and normal acceleration components with the position vector $\mathbf{\text{r}}(t)=\langle \cos  \;t,\sin  \;t,{e}^{t}\rangle .$

**Solution.** ${a}_{T}=\frac{{e}^{2t}}{\sqrt{1+{e}^{2t}}},$ ${a}_{N}=\frac{\sqrt{2{e}^{2t}+1}}{\sqrt{1+{e}^{2t}}}$

**23.** A Ferris wheel car is moving at a constant speed $v$ and has a constant radius $r.$ Find the tangential and normal acceleration of the Ferris wheel car.

**24.** The position of a particle is given by $\mathbf{\text{r}}(t)=\langle {t}^{2},\ln  (t),\sin  (pit)\rangle ,$ where $t$ is measured in seconds and $\mathbf{\text{r}}$ is measured in meters. Find the velocity, acceleration, and speed functions. What are the position, velocity, speed, and acceleration of the particle at 1 sec?

**Solution.** $\mathbf{\text{v}}(t)=\langle 2t,\frac{1}{t},pi\cos  (pit)\rangle$ m/sec, $\mathbf{\text{a}}(t)=\langle 2,-\frac{1}{{t}^{2}},-{pi}^{2}\sin  (pit)\rangle {\;\text{m/sec}}^{2},$ $\text{speed}=\sqrt{4{t}^{2}+\frac{1}{{t}^{2}}+{{pi}^{2}\cos  }^{2}(pit)}$ m/sec; at $t=1,$ $\mathbf{\text{r}}(1)=\langle 1,0,0\rangle$ m, $\mathbf{\text{v}}(1)=\langle 2,1,-pi\rangle$ m/sec, $\mathbf{\text{a}}(1)=\langle 2,-1,0\rangle$ m/sec², and $\text{speed}=\sqrt{5+{pi}^{2}}$ m/sec

The following problems consider launching a cannonball out of a cannon. The cannonball is shot out of the cannon with an angle $theta$ and initial velocity ${\text{v}}_{0}.$ The only force acting on the cannonball is gravity, so we begin with a constant acceleration $\mathbf{\text{a}}(t)=-g\;\mathbf{\text{j}}.$

**25.** Find the velocity vector function $\mathbf{\text{v}}(t).$

**26.** Find the position vector $\mathbf{\text{r}}(t)$ and the parametric representation for the position.

**Solution.** $\mathbf{\text{r}}(t)={\text{v}}_{0}t-\frac{g}{2}{t}^{2}\;\mathbf{\text{j}},$ $\mathbf{\text{r}}(t)=\langle {\text{v}}_{0}(\cos  \;theta)t,{\text{v}}_{0}(\sin  \;theta)t,-\frac{g}{2}{t}^{2}\rangle$

**27.** At what angle do you need to fire the cannonball for the horizontal distance to be greatest? What is the total distance it would travel?

### Key Terms

- **acceleration vector** — the second derivative of the position vector
- **Kepler’s laws of planetary motion** — three laws governing the motion of planets, asteroids, and comets in orbit around the Sun
- **normal component of acceleration** — the coefficient of the unit normal vector **N** when the acceleration vector is written as a linear combination of $\mathbf{\text{T}}$ and $\mathbf{\text{N}}$
- **projectile motion** — motion of an object with an initial velocity but no force acting on it other than gravity
- **tangential component of acceleration** — the coefficient of the unit tangent vector **T** when the acceleration vector is written as a linear combination of $\mathbf{\text{T}}$ and $\mathbf{\text{N}}$
- **velocity vector** — the derivative of the position vector

