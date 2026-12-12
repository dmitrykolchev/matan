# Chapter 3. Derivatives

## 3.0. Introduction


![The Hennessey Venom GT can go from 0 to 200 mph in 14.51 seconds. (credit: modification of work by Codex41, Flickr)](images/CNX_Calc_Figure_03_00_001.jpg)

The Hennessey Venom GT is one of the fastest cars in the world. In 2014, it reached a record-setting speed of 270.49 mph. It can go from 0 to 200 mph in 14.51 seconds. The techniques in this chapter can be used to calculate the acceleration the Venom achieves in this feat (see [Section 3.1](chapter_03.md#31-defining-the-derivative).)

Calculating velocity and changes in velocity are important uses of calculus, but it is far more widespread than that. Calculus is important in all branches of mathematics, science, and engineering, and it is critical to analysis in business and health as well. In this chapter, we explore one of the main tools of calculus, the derivative, and show convenient ways to calculate derivatives. We apply these rules to a variety of functions in this chapter so that we can then explore applications of these techniques.


## 3.1. Defining the Derivative


**Learning Objectives.**

- Recognize the meaning of the tangent to a curve at a point.
- Calculate the slope of a tangent line.
- Identify the derivative as the limit of a difference quotient.
- Calculate the derivative of a given function at a point.
- Describe the velocity as a rate of change.
- Explain the difference between average velocity and instantaneous velocity.
- Estimate the derivative from a table of values.

Now that we have both a conceptual understanding of a limit and the practical ability to compute limits, we have established the foundation for our study of calculus, the branch of mathematics in which we compute derivatives and integrals. Most mathematicians and historians agree that calculus was developed independently by the Englishman Isaac Newton $\text{(1643}-\text{1727)}$ and the German Gottfried Leibniz $\text{(1646}-\text{1716),}$ whose images appear in Figure 3.1. When we credit Newton and Leibniz with developing calculus, we are really referring to the fact that Newton and Leibniz were the first to understand the relationship between the derivative and the integral. Both mathematicians benefited from the work of predecessors, such as Barrow, Fermat, and Cavalieri. The initial relationship between the two mathematicians appears to have been amicable; however, in later years a bitter controversy erupted over whose work took precedence. Although it seems likely that Newton did, indeed, arrive at the ideas behind calculus first, we are indebted to Leibniz for the notation that we commonly use today.

![Newton and Leibniz are credited with developing calculus independently.](images/CNX_Calc_Figure_03_01_001.jpg)

### Tangent Lines

We begin our study of calculus by revisiting the notion of secant lines and tangent lines. Recall that we used the slope of a secant line to a function at a point $(a,f(a))$ to estimate the rate of change, or the rate at which one variable changes in relation to another variable. We can obtain the slope of the secant by choosing a value of $x$ near $a$ and drawing a line through the points $(a,f(a))$ and $(x,f(x)),$ as shown in Figure 3.2. The slope of this line is given by an equation in the form of a difference quotient:

$${m}_{\sec  }=\frac{f(x)-f(a)}{x-a}.$$

We can also calculate the slope of a secant line to a function at a value *a* by using this equation and replacing $x$ with $a+h,$ where $h$ is a value close to 0. We can then calculate the slope of the line through the points $(a,f(a))$ and $(a+h,f(a+h)).$ In this case, we find the secant line has a slope given by the following difference quotient with increment $h\text{:}$

$${m}_{\sec  }=\frac{f(a+h)-f(a)}{a+h-a}=\frac{f(a+h)-f(a)}{h}.$$

> **Definition.** Let $f$ be a function defined on an interval $I$ containing $a.$ If $x\ne a$ is in $I,$ then
> $$Q=\frac{f(x)-f(a)}{x-a}$$
> is a *difference quotient*.
> Also, if $h\ne 0$ is chosen so that $a+h$ is in $I,$ then
> $$Q=\frac{f(a+h)-f(a)}{h}$$
> is a difference quotient with increment $h.$

> View the development of the [derivative](http://www.openstax.org/l/20_calcapplets) with this applet.

These two expressions for calculating the slope of a secant line are illustrated in Figure 3.2. We will see that each of these two methods for finding the slope of a secant line is of value. Depending on the setting, we can choose one or the other. The primary consideration in our choice usually depends on ease of calculation.

![We can calculate the slope of a secant line in either of two ways.](images/CNX_Calc_Figure_03_01_002.jpg)

In Figure 3.3(a) we see that, as the values of $x$ approach $a,$ the slopes of the secant lines provide better estimates of the rate of change of the function at $a.$ Furthermore, the secant lines themselves approach the tangent line to the function at $a,$ which represents the limit of the secant lines. Similarly, Figure 3.3(b) shows that as the values of $h$ get closer to $0,$ the secant lines also approach the tangent line. The slope of the tangent line at $a$ is the rate of change of the function at $a,$ as shown in Figure 3.3(c).

![The secant lines approach the tangent line (shown in green) as the second point approaches the first.](images/CNX_Calc_Figure_03_01_003.jpg)

> You can use this [site](http://www.openstax.org/l/20_diffmicros) to explore graphs to see if they have a tangent line at a point.

In Figure 3.4 we show the graph of $f(x)=\sqrt{x}$ and its tangent line at $(1,1)$ in a series of tighter intervals about $x=1.$ As the intervals become narrower, the graph of the function and its tangent line appear to coincide, making the values on the tangent line a good approximation to the values of the function for choices of $x$ close to $1.$ In fact, the graph of $f(x)$ itself appears to be locally linear in the immediate vicinity of $x=1.$

![For values of $x$ close to $1,$ the graph of $f(x)=\sqrt{x}$ and its tangent line appear to coincide.](images/CNX_Calc_Figure_03_01_008.jpg)

Formally we may define the tangent line to the graph of a function as follows.

> **Definition.** Let $f(x)$ be a function defined in an open interval containing $a.$ The *tangent line* to $f(x)$ at $a$ is the line passing through the point $(a,f(a))$ having slope
> $${m}_{\tan  }=\lim_{x\to a}\frac{f(x)-f(a)}{x-a}$$
> provided this limit exists.
> Equivalently, we may define the tangent line to $f(x)$ at $a$ to be the line passing through the point $(a,f(a))$ having slope
> $${m}_{\tan  }=\lim_{h\to 0}\frac{f(a+h)-f(a)}{h}$$
> provided this limit exists.

Just as we have used two different expressions to define the slope of a secant line, we use two different forms to define the slope of the tangent line. In this text we use both forms of the definition. As before, the choice of definition will depend on the setting. Now that we have formally defined a tangent line to a function at a point, we can use this definition to find equations of tangent lines.

**Example 3.1.** *Finding a Tangent Line.* Find an equation of the line tangent to the graph of $f(x)={x}^{2}$ at $x=3.$

**Solution.** First find the slope of the tangent line. In this example, use Section 3.1.

$$\begin{matrix}{m}_{\tan  } & =\lim_{x\to 3}\frac{f(x)-f(3)}{x-3} &  &  & \text{Apply the definition.}\\ & =\lim_{x\to 3}\frac{{x}^{2}-9}{x-3} &  &  & \text{Substitute}\;f(x)={x}^{2}\;\text{and}\;f(3)=9.\\ & =\lim_{x\to 3}\frac{(x-3)(x+3)}{x-3}=\lim_{x\to 3}(x+3)=6 &  &  & \text{Factor the numerator to evaluate the limit.}\end{matrix}$$

Next, find a point on the tangent line. Since the line is tangent to the graph of $f(x)$ at $x=3,$ it passes through the point $(3,f(3)).$ We have $f(3)=9,$ so the tangent line passes through the point $(3,9).$

Using the point-slope equation of the line with the slope $m=6$ and the point $(3,9),$ we obtain the line $y-9=6(x-3).$ Simplifying, we have $y=6x-9.$ The graph of $f(x)={x}^{2}$ and its tangent line at $3$ are shown in Figure 3.5.

![The tangent line to $f(x)$ at $x=3.$](images/CNX_Calc_Figure_03_01_005.jpg)

**Example 3.2.** *The Slope of a Tangent Line Revisited.* Use Section 3.5 to find the slope of the line tangent to the graph of $f(x)={x}^{2}$ at $x=3.$

**Solution.** The steps are very similar to Example 3.1. See Section 3.5 for the definition.

$$\begin{matrix}{m}_{\tan  } & =\lim_{h\to 0}\frac{f(3+h)-f(3)}{h} &  &  & \text{Apply the definition.}\\ & =\lim_{h\to 0}\frac{{(3+h)}^{2}-9}{h} &  &  & \text{Substitute}\;f(3+h)={(3+h)}^{2}\;\text{and}\;f(3)=9.\\ & =\lim_{h\to 0}\frac{9+6h+{h}^{2}-9}{h} &  &  & \text{Expand and simplify to evaluate the limit.}\\ & =\lim_{h\to 0}\frac{h(6+h)}{h}=\lim_{h\to 0}(6+h)=6\end{matrix}$$

We obtained the same value for the slope of the tangent line by using the other definition, demonstrating that the formulas can be interchanged.

**Example 3.3.** *Finding the Equation of a Tangent Line.* Find an equation of the line tangent to the graph of $f(x)=1\text{/}x$ at $x=2.$

**Solution.** We can use Section 3.1, but as we have seen, the results are the same if we use Section 3.5.

$$\begin{matrix}{m}_{\tan  } & =\lim_{x\to 2}\frac{f(x)-f(2)}{x-2} &  &  & \text{Apply the definition.}\\ & =\lim_{x\to 2}\frac{\frac{1}{x}-\frac{1}{2}}{x-2} &  &  & \text{Substitute}\;f(x)=\frac{1}{x}\;\text{and}\;f(2)=\frac{1}{2}.\\ & =\lim_{x\to 2}\frac{\frac{1}{x}-\frac{1}{2}}{x-2}\cdot  \frac{2x}{2x} &  &  & \begin{matrix}\text{Multiply numerator and denominator by}\;2x\;\text{to}\\\text{simplify fractions.}\end{matrix}\\ & =\lim_{x\to 2}\frac{(2-x)}{(x-2)(2x)} &  &  & \text{Simplify.}\\ & =\lim_{x\to 2}\frac{-1}{2x} &  &  & \text{Simplify using}\;\frac{2-x}{x-2}=-1,\text{for}\;x\ne 2.\\ & =-\frac{1}{4} &  &  & \text{Evaluate the limit.}\end{matrix}$$

We now know that the slope of the tangent line is $-\frac{1}{4}.$ To find an equation of the tangent line, we also need a point on the line. We know that $f(2)=\frac{1}{2}.$ Since the tangent line passes through the point $(2,\frac{1}{2})$ we can use the point-slope equation of a line to find an equation of the tangent line. Thus the tangent line has the equation $y=-\frac{1}{4}x+1.$ The graphs of $f(x)=\frac{1}{x}$ and $y=-\frac{1}{4}x+1$ are shown in Figure 3.6.

![The line is tangent to $f(x)$ at $x=2.$](images/CNX_Calc_Figure_03_01_006.jpg)

**Checkpoint 3.1.** Find the slope of the line tangent to the graph of $f(x)=\sqrt{x}$ at $x=4.$

**Solution.** $\frac{1}{4}$

**Hint.** Use either Section 3.1 or Section 3.5. Multiply the numerator and the denominator by a conjugate.

### The Derivative of a Function at a Point

The type of limit we compute in order to find the slope of the line tangent to a function at a point occurs in many applications across many disciplines. These applications include velocity and acceleration in physics, marginal profit functions in business, and growth rates in biology. This limit occurs so frequently that we give this value a special name: the *derivative*. The process of finding a derivative is called *differentiation*.

> **Definition.** Let $f(x)$ be a function defined in an open interval containing $a.$ The derivative of the function $f(x)$ at $a,$ denoted by ${f}^{\prime }(a),$ is defined by
> $${f}^{\prime }(a)=\lim_{x\to a}\frac{f(x)-f(a)}{x-a}$$
> provided this limit exists.
> Alternatively, we may also define the derivative of $f(x)$ at $a$ as
> $${f}^{\prime }(a)=\lim_{h\to 0}\frac{f(a+h)-f(a)}{h}.$$

**Example 3.4.** *Estimating a Derivative.* For $f(x)={x}^{2},$ use a table to estimate ${f}^{\prime }(3)$ using Section 3.1.

**Solution.** Create a table using values of $x$ just below $3$ and just above $3.$

| $x$ | $\frac{{x}^{2}-9}{x-3}$ |
|---|---|
| $2.9$ | $5.9$ |
| $2.99$ | $5.99$ |
| $2.999$ | $5.999$ |
| $3.001$ | $6.001$ |
| $3.01$ | $6.01$ |
| $3.1$ | $6.1$ |

After examining the table, we see that a good estimate is ${f}^{\prime }(3)=6.$

**Checkpoint 3.2.** For $f(x)={x}^{2},$ use a table to estimate ${f}^{\prime }(3)$ using Section 3.1.

**Solution.** $6$

**Hint.** Evaluate $\frac{(x+h)-{x}^{2}}{h}$ at $h=-0.1,-0.01,-0.001,0.001,0.01,0.1$

**Example 3.5.** *Finding a Derivative.* For $f(x)=3{x}^{2}-4x+1,$ find ${f}^{\prime }(2)$ by using Section 3.1.

**Solution.** Substitute the given function and value directly into the equation.

$$\begin{matrix}{f}^{\prime }(2) & =\lim_{x\to 2}\frac{f(x)-f(2)}{x-2} &  &  & \text{Apply the definition.}\\ & =\lim_{x\to 2}\frac{(3{x}^{2}-4x+1)-5}{x-2} &  &  & \text{Substitute}\;f(x)=3{x}^{2}-4x+1\;\text{and}\;f(2)=5.\\ & =\lim_{x\to 2}\frac{(x-2)(3x+2)}{x-2} &  &  & \text{Simplify and factor the numerator.}\\ & =\lim_{x\to 2}(3x+2) &  &  & \text{Cancel the common factor.}\\ & =8 &  &  & \text{Evaluate the limit.}\end{matrix}$$

**Example 3.6.** *Revisiting the Derivative.* For $f(x)=3{x}^{2}-4x+1,$ find ${f}^{\prime }(2)$ by using Section 3.1.

**Solution.** Using this equation, we can substitute two values of the function into the equation, and we should get the same value as in Example 3.5.

$$\begin{matrix}{f}^{\prime }(2) & =\lim_{h\to 0}\frac{f(2+h)-f(2)}{h} &  &  & \text{Apply the definition.}\\ & =\lim_{h\to 0}\frac{(3{(2+h)}^{2}-4(2+h)+1)-5}{h} &  &  & \begin{matrix}\text{Substitute}\;f(2)=5\;\text{and}\\f(2+h)=3{(2+h)}^{2}-4(2+h)+1.\end{matrix}\\ & =\lim_{h\to 0}\frac{3{h}^{2}+8h}{h} &  &  & \text{Simplify the numerator.}\\ & =\lim_{h\to 0}\frac{h(3h+8)}{h} &  &  & \text{Factor the numerator.}\\ & =\lim_{h\to 0}(3h+8) &  &  & \text{Cancel the common factor.}\\ & =8 &  &  & \text{Evaluate the limit.}\end{matrix}$$

The results are the same whether we use Section 3.1 or Section 3.1.

**Checkpoint 3.3.** For $f(x)={x}^{2}+3x+2,$ find ${f}^{\prime }(1).$

**Solution.** ${f}^{\prime }(1)=5$

**Hint.** Use either Section 3.1, Section 3.1, or try both. Use either Example 3.3 or Example 3.4 as a guide.

### Velocities and Rates of Change

Now that we can evaluate a derivative, we can use it in velocity applications. Recall that if $s(t)$ is the position of an object moving along a coordinate axis, the average velocity of the object over a time interval $[a,t]$ if $t>a$ or $[t,a]$ if $t<a$ is given by the difference quotient

$${v}_{\text{ave}}=\frac{s(t)-s(a)}{t-a}.$$

As the values of $t$ approach $a,$ the values of ${v}_{\text{ave}}$ approach the value we call the instantaneous velocity at $a.$ That is, instantaneous velocity at $a,$ denoted $v(a),$ is given by

$$v(a)={s}^{\prime }(a)=\lim_{t\to a}\frac{s(t)-s(a)}{t-a}.$$

To better understand the relationship between average velocity and instantaneous velocity, see Figure 3.7. In this figure, the slope of the tangent line (shown in red) is the instantaneous velocity of the object at time $t=a$ whose position at time $t$ is given by the function $s(t).$ The slope of the secant line (shown in green) is the average velocity of the object over the time interval $[a,t].$

![The slope of the secant line is the average velocity over the interval $(a,t).$ The slope of the tangent line is the instantaneous velocity.](images/CNX_Calc_Figure_03_01_007.jpg)

We can use Section 3.1 to calculate the instantaneous velocity, or we can estimate the velocity of a moving object by using a table of values. We can then confirm the estimate by using Section 3.1.

**Example 3.7.** *Estimating Velocity.* A lead weight on a spring is oscillating up and down. Its position at time $t$ with respect to a fixed horizontal line is given by $s(t)=\sin  \;t$ (Figure 3.8). Use a table of values to estimate $v(0).$ Check the estimate by using Section 3.1.

![A lead weight suspended from a spring in vertical oscillatory motion.](images/CNX_Calc_Figure_03_01_010.jpg)

**Solution.** We can estimate the instantaneous velocity at $t=0$ by computing a table of average velocities using values of $t$ approaching $0,$ as shown in Section 3.1.

| $t$ | $\frac{\sin  \;t-\sin  \;0}{t-0}=\frac{\sin  \;t}{t}$ |
|---|---|
| $-0.1$ | $0.998334166$ |
| $-0.01$ | $0.9999833333$ |
| $-0.001$ | $0.999999833$ |
| $0.001$ | $0.999999833$ |
| $0.01$ | $0.9999833333$ |
| $0.1$ | $0.998334166$ |

From the table we see that the average velocity over the time interval $[-0.1,0]$ is $0.998334166,$ the average velocity over the time interval $[-0.01,0]$ is $0.9999833333,$ and so forth. Using this table of values, it appears that a good estimate is $v(0)=1.$

By using Section 3.1, we can see that

$$v(0)={s}^{\prime }(0)=\lim_{t\to 0}\frac{\sin  \;t-\sin  \;0}{t-0}=\lim_{t\to 0}\frac{\sin  \;t}{t}=1.$$

Thus, in fact, $v(0)=1.$

**Checkpoint 3.4.** A rock is dropped from a height of $64$ feet. Its height above ground at time $t$ seconds later is given by $s(t)=-16{t}^{2}+64,0\le t\le 2.$ Find its instantaneous velocity $1$ second after it is dropped, using Section 3.1.

**Solution.** $-32$ ft/s

**Hint.** $v(t)={s}^{\prime }(t).$ Follow the earlier examples of the derivative using Section 3.1.

As we have seen throughout this section, the slope of a tangent line to a function and instantaneous velocity are related concepts. Each is calculated by computing a derivative and each measures the instantaneous rate of change of a function, or the rate of change of a function at any point along the function.

> **Definition.** The *instantaneous rate of change* of a function $f(x)$ at a value $a$ is its derivative ${f}^{\prime }(a).$

**Example 3.8.** *Chapter Opener: Estimating Rate of Change of Velocity.* ![(credit: modification of work by Codex41, Flickr)](images/CNX_Calc_Figure_03_01_009.jpg)

Reaching a top speed of $270.49$ mph, the Hennessey Venom GT is one of the fastest cars in the world. In tests it went from $0$ to $60$ mph in $3.05$ seconds, from $0\;\text{to}\;100$ mph in $5.88$ seconds, from $0\;\text{to}\;200$ mph in $14.51$ seconds, and from $0\;\text{to}\;229.9$ mph in $19.96$ seconds. Use this data to draw a conclusion about the rate of change of velocity (that is, its acceleration) as it approaches $229.9$ mph. Does the rate at which the car is accelerating appear to be increasing, decreasing, or constant?

**Solution.** First observe that $60$ mph = $88$ ft/s, $100$ mph $\approx 146.67$ ft/s, $200$ mph $\approx 293.33$ ft/s, and $229.9$ mph $\approx 337.19$ ft/s. We can summarize the information in a table.

| $t$ | $v(t)$ |
|---|---|
| $0$ | $0$ |
| $3.05$ | $88$ |
| $5.88$ | $146.67$ |
| $14.51$ | $293.33$ |
| $19.96$ | $337.19$ |

Now compute the average acceleration of the car in feet per second per second on intervals of the form $[t,19.96]$ as $t$ approaches $19.96,$ as shown in the following table.

| $t$ | $\frac{v(t)-v(19.96)}{t-19.96}=\frac{v(t)-337.19}{t-19.96}$ |
|---|---|
| $0.0$ | $16.89$ |
| $3.05$ | $14.74$ |
| $5.88$ | $13.53$ |
| $14.51$ | $8.05$ |

The rate at which the car is accelerating is decreasing as its velocity approaches $229.9$ mph $\text{(}337.19$ ft/s).

**Example 3.9.** *Rate of Change of Temperature.* A homeowner sets the thermostat so that the temperature in the house begins to drop from $70^\circ \text{F}$ at $9$ p.m., reaches a low of $60^\circ$ during the night, and rises back to $70^\circ$ by $7$ a.m. the next morning. Suppose that the temperature in the house is given by $T(t)=0.4{t}^{2}-4t+70$ for $0\le t\le 10,$ where $t$ is the number of hours past $9$ p.m. Find the instantaneous rate of change of the temperature at midnight.

**Solution.** Since midnight is $3$ hours past $9$ p.m., we want to compute ${T}^{\prime }(3).$ Refer to Section 3.1.

$$\begin{matrix}{T}^{\prime }(3) & =\lim_{t\to 3}\frac{T(t)-T(3)}{t-3} &  &  & \text{Apply the definition.}\\ & =\lim_{t\to 3}\frac{0.4{t}^{2}-4t+70-61.6}{t-3} &  &  & \begin{matrix}\text{Substitute}\;T(t)=0.4{t}^{2}-4t+70\;\text{and}\\T(3)=61.6.\end{matrix}\\ & =\lim_{t\to 3}\frac{0.4{t}^{2}-4t+8.4}{t-3} &  &  & \text{Simplify.}\\ & =\lim_{t\to 3}\frac{0.4(t-3)(t-7)}{t-3} &  &  & =\lim_{t\to 3}\frac{0.4(t-3)(t-7)}{t-3}\\ & =\lim_{t\to 3}0.4(t-7) &  &  & \text{Cancel.}\\ & =-1.6 &  &  & \text{Evaluate the limit.}\end{matrix}$$

The instantaneous rate of change of the temperature at midnight is $-1.6^\circ \text{F}$ per hour.

**Example 3.10.** *Rate of Change of Profit.* A toy company can sell $x$ electronic gaming systems at a price of $p=-0.01x+400$ dollars per gaming system. The cost of manufacturing $x$ systems is given by $C(x)=100x+10,000$ dollars. Find the rate of change of profit when $10,000$ games are produced. Should the toy company increase or decrease production?

**Solution.** The profit $P(x)$ earned by producing $x$ gaming systems is $R(x)-C(x),$ where $R(x)$ is the revenue obtained from the sale of $x$ games. Since the company can sell $x$ games at $p=-0.01x+400$ per game,

$$R(x)=xp=x(-0.01x+400)=-0.01{x}^{2}+400x.$$

Consequently,

$$P(x)=-0.01{x}^{2}+300x-10,000.$$

Therefore, evaluating the rate of change of profit gives

$$\begin{matrix}{P}^{\prime }(10000) & =\lim_{x\to 10000}\frac{P(x)-P(10000)}{x-10000}\\ & =\lim_{x\to 10000}\frac{-0.01{x}^{2}+300x-10000-1990000}{x-10000}\\ & =\lim_{x\to 10000}\frac{-0.01{x}^{2}+300x-2000000}{x-10000}\\ & =100.\end{matrix}$$

Since the rate of change of profit ${P}^{\prime }(10,000)>0$ and $P(10,000)>0,$ the company should increase production.

**Checkpoint 3.5.** A coffee shop determines that the daily profit on scones obtained by charging $s$ dollars per scone is $P(s)=-20{s}^{2}+150s-10.$ The coffee shop currently charges `$`$3.25$ per scone. Find ${P}^{\prime }(3.25),$ the rate of change of profit when the price is `$`$3.25$ and decide whether or not the coffee shop should consider raising or lowering its prices on scones.

**Solution.** ${P}^{\prime }(3.25)=20>0;$ raise prices

**Hint.** Use Example 3.10 for a guide.

### Key Concepts

- The slope of the tangent line to a curve measures the instantaneous rate of change of a curve. We can calculate it by finding the limit of the difference quotient or the difference quotient with increment $h.$
- The derivative of a function $f(x)$ at a value $a$ is found using either of the definitions for the slope of the tangent line.
- Velocity is the rate of change of position. As such, the velocity $v(t)$ at time $t$ is the derivative of the position $s(t)$ at time $t.$ Average velocity is given by
  $${v}_{\text{ave}}=\frac{s(t)-s(a)}{t-a}.$$
  Instantaneous velocity is given by
  $$v(a)={s}^{\prime }(a)=\lim_{t\to a}\frac{s(t)-s(a)}{t-a}.$$
- We may estimate a derivative by using a table of values.

### Key Equations

|  |  |
|---|---|
| **Difference quotient** | $Q=\frac{f(x)-f(a)}{x-a}$ |
| **Difference quotient with increment** $h$ | $Q=\frac{f(a+h)-f(a)}{a+h-a}=\frac{f(a+h)-f(a)}{h}$ |
| **Slope of tangent line** | ${m}_{\tan  }=\lim_{x\to a}\frac{f(x)-f(a)}{x-a}$ ${m}_{\tan  }=\lim_{h\to 0}\frac{f(a+h)-f(a)}{h}$ |
| **Derivative of** $f(x)$ **at** $a$ | ${f}^{\prime }(a)=\lim_{x\to a}\frac{f(x)-f(a)}{x-a}$ ${f}^{\prime }(a)=\lim_{h\to 0}\frac{f(a+h)-f(a)}{h}$ |
| **Average velocity** | ${v}_{a\text{ve}}=\frac{s(t)-s(a)}{t-a}$ |
| **Instantaneous velocity** | $v(a)={s}^{\prime }(a)=\lim_{t\to a}\frac{s(t)-s(a)}{t-a}$ |

### Exercises

For the following exercises, use Section 3.1 to find the slope of the secant line between the values ${x}_{1}$ and ${x}_{2}$ for each function $y=f(x).$

**1.** $f(x)=4x+7;{x}_{1}=2,{x}_{2}=5$

**Solution.** $4$

**2.** $f(x)=8x-3;{x}_{1}=-1,{x}_{2}=3$

**3.** $f(x)={x}^{2}+2x+1;{x}_{1}=3,{x}_{2}=3.5$

**Solution.** $8.5$

**4.** $f(x)=-{x}^{2}+x+2;{x}_{1}=0.5,{x}_{2}=1.5$

**5.** $f(x)=\frac{4}{3x-1};{x}_{1}=1,{x}_{2}=3$

**Solution.** $-\frac{3}{4}$

**6.** $f(x)=\frac{x-7}{2x+1};{x}_{1}=0,{x}_{2}=2$

**7.** $f(x)=\sqrt{x};{x}_{1}=1,{x}_{2}=16$

**Solution.** $0.2$

**8.** $f(x)=\sqrt{x-9};{x}_{1}=10,{x}_{2}=13$

**9.** $f(x)={x}^{1\text{/}3}+1;{x}_{1}=0,{x}_{2}=8$

**Solution.** $0.25$

**10.** $f(x)=6{x}^{2\text{/}3}+2{x}^{1\text{/}3};{x}_{1}=1,{x}_{2}=27$

For the following functions,

1. use Section 3.5 to find the slope of the tangent line ${m}_{\tan  }={f}^{\prime }(a),$ and
2. find an equation of the tangent line to $f$ at $x=a.$

**11.** $f(x)=3-4x,a=2$

**Solution.** a. $-4$ b. $y=3-4x$

**12.** $f(x)=\frac{x}{5}+6,a=-1$

**13.** $f(x)={x}^{2}+x,a=1$

**Solution.** a. $3$ b. $y=3x-1$

**14.** $f(x)=1-x-{x}^{2},a=0$

**15.** $f(x)=\frac{7}{x},a=3$

**Solution.** a. $\frac{-7}{9}$ b. $y=\frac{-7}{9}x+\frac{14}{3}$

**16.** $f(x)=\sqrt{x+8},a=1$

**17.** $f(x)=2-3{x}^{2},a=-2$

**Solution.** a. $12$ b. $y=12x+14$

**18.** $f(x)=\frac{-3}{x-1},a=4$

**19.** $f(x)=\frac{2}{x+3},a=-4$

**Solution.** a. $-2$ b. $y=-2x-10$

**20.** $f(x)=\frac{3}{{x}^{2}},a=3$

For the following functions $y=f(x),$ find ${f}^{\prime }(a)$ using Section 3.1.

**21.** $f(x)=5x+4,a=-1$

**Solution.** $5$

**22.** $f(x)=-7x+1,a=3$

**23.** $f(x)={x}^{2}+9x,a=2$

**Solution.** $13$

**24.** $f(x)=3{x}^{2}-x+2,a=1$

**25.** $f(x)=\sqrt{x},a=4$

**Solution.** $\frac{1}{4}$

**26.** $f(x)=\sqrt{x-2},a=6$

**27.** $f(x)=\frac{1}{x},a=2$

**Solution.** $-\frac{1}{4}$

**28.** $f(x)=\frac{1}{x-3},a=-1$

**29.** $f(x)=\frac{1}{{x}^{3}},a=1$

**Solution.** $-3$

**30.** $f(x)=\frac{1}{\sqrt{x}},a=4$

For the following exercises, given the function $y=f(x),$

1. find the slope of the secant line $PQ$ for each point $Q(x,f(x))$ with $x$ value given in the table.
2. Use the answers from a. to estimate the value of the slope of the tangent line at $P.$
3. Use the answer from b. to find an equation of the tangent line to $f$ at point $P.$

**31.** **[T]** $f(x)={x}^{2}+3x+4,P(1,8)$ (Round to $6$ decimal places.)

| *x* | ${m}_{PQ}$ | *x* | ${m}_{PQ}$ |
|---|---|---|---|
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |

**Solution.** a. $\text{(i)}\;5.100000,$ $\text{(ii)}\;5.010000,$ $\text{(iii)}\;5.001000,$ $\text{(iv)}\;5.000100,$ $\text{(v)}\;5.000010,$ $\text{(vi)}\;5.000001,$ $\text{(vii)}\;4.900000,$ $\text{(viii)}\;4.990000,$ $\text{(ix)}\;4.999000,$ $\text{(x)}\;4.999900,$ $\text{(xi)}\;4.999990,$ $\text{(x)}\;4.999999$ b. ${m}_{\tan  }=5$ c. $y=5x+3$

**32.** **[T]** $f(x)=\frac{x+1}{{x}^{2}-1},P(0,-1)$

| *x* | ${m}_{PQ}$ | *x* | ${m}_{PQ}$ |
|---|---|---|---|
|  |  | $-0.1$ |  |
|  |  | $-0.01$ |  |
|  |  | $-0.001$ |  |
|  |  | $-0.0001$ |  |
|  |  | $-0.00001$ |  |
|  |  | $-0.000001$ |  |

**33.** **[T]** $f(x)=10{e}^{0.5x},P(0,10)$ (Round to $4$ decimal places.)

| *x* | ${m}_{PQ}$ |
|---|---|
| $-0.1$ |  |
| $-0.01$ |  |
| $-0.001$ |  |
| $-0.0001$ |  |
| $-0.00001$ |  |
|  |  |

**Solution.** a. $\text{(i)}\;4.8771,$ $\text{(ii)}\;4.9875\;\text{(iii)}\;4.9988,$ $\text{(iv)}\;4.9999,$ $\text{(v)}\;4.9999,$ $\text{(vi)}\;4.9999$ b. ${m}_{\tan  }=5$ c. $y=5x+10$

**34.** **[T]** $f(x)=\tan  \;(x),P(pi,0)$

| *x* | ${m}_{PQ}$ |
|---|---|
|  |  |
|  |  |
|  |  |
|  |  |
|  |  |
|  |  |

**[T]** For the following position functions $y=s(t),$ an object is moving along a straight line, where $t$ is in seconds and $s$ is in meters. Find

1. the simplified expression for the average velocity from $t=2$ to $t=2+h;$
2. the average velocity between $t=2$ and $t=2+h,$ where $\text{(i)}\;h=0.1,$ $\text{(ii)}\;h=0.01,$ $\text{(iii)}\;h=0.001,$ and $\text{(iv)}\;h=0.0001;$ and
3. use the answer from a. to estimate the instantaneous velocity at $t=2$ second.

**35.** $s(t)=\frac{1}{3}t+5$

**Solution.** a. $\frac{1}{3};$ b. $\text{(i)}\;0.\overset{-}{3}$ m/s, $\text{(ii)}\;0.\overset{-}{3}$ m/s, $\text{(iii)}\;0.\overset{-}{3}$ m/s, $\text{(iv)}\;0.\overset{-}{3}$ m/s; c. $0.\overset{-}{3}=\frac{1}{3}$ m/s

**36.** $s(t)={t}^{2}-2t$

**37.** $s(t)=2{t}^{3}+3$

**Solution.** a. $2({h}^{2}+6h+12);$ b. $\text{(i)}\;25.22$ m/s, $\text{(ii)}\;24.12$ m/s, $\text{(iii)}\;24.01$ m/s, $\text{(iv)}\;24$ m/s; c. $24$ m/s

**38.** $s(t)=\frac{16}{{t}^{2}}-\frac{4}{t}$

**39.** Use the following graph to evaluate a. ${f}^{\prime }(1)$ and b. ${f}^{\prime }(6).$

![This graph shows two connected line segments: one going from (1, 0) to (4, 6) and the other going from (4, 6) to (8, 8).](images/CNX_Calc_Figure_03_01_201.jpg)

**Solution.** a. $1.25;$ b. $0.5$

**40.** Use the following graph to evaluate a. ${f}^{\prime }(-3)$ and b. ${f}^{\prime }(1.5).$

![This graph shows two connected line segments: one going from (−4, 3) to (1, 3) and the other going from (1, 3) to (1.5, 4).](images/CNX_Calc_Figure_03_01_202.jpg)

For the following exercises, use the limit definition of derivative to show that the derivative does not exist at $x=a$ for each of the given functions.

**41.** $f(x)={x}^{1\text{/}3},x=0$

**Solution.** $\lim_{x\to {0}^{-}}\frac{{x}^{1\text{/}3}-0}{x-0}=\lim_{x\to {0}^{-}}\frac{1}{{x}^{2\text{/}3}}=\infty$

**42.** $f(x)={x}^{2\text{/}3},x=0$

**43.** $f(x)=\begin{cases}1,x<1\\x,x\ge 1\end{cases},x=1$

**Solution.** $\lim_{x\to {1}^{-}}\frac{1-1}{x-1}=0\ne 1=\lim_{x\to {1}^{+}}\frac{x-1}{x-1}$

**44.** $f(x)=\frac{|x|}{x},x=0$

**45.** **[T]** The position in feet of a race car along a straight track after $t$ seconds is modeled by the function $s(t)=8{t}^{2}-\frac{1}{16}{t}^{3}.$

1. Find the average velocity of the vehicle over the following time intervals to four decimal places:
  1. [4, 4.1]
  2. [4, 4.01]
  3. [4, 4.001]
  4. [4, 4.0001]
2. Use a. to draw a conclusion about the instantaneous velocity of the vehicle at $t=4$ seconds.

**Solution.** a. $\text{(i)}\;61.7244$ ft/s, $\text{(ii)}\;61.0725$ ft/s $\text{(iii)}\;61.0072$ ft/s $\text{(iv)}\;61.0007$ ft/s b. At $4$ seconds the race car is traveling at a rate/velocity of $61$ ft/s.

**46.** **[T]** The distance in feet that a ball rolls down an incline is modeled by the function $s(t)=14{t}^{2},$ where *t* is seconds after the ball begins rolling.

1. Find the average velocity of the ball over the following time intervals:
  1. [5, 5.1]
  2. [5, 5.01]
  3. [5, 5.001]
  4. [5, 5.0001]
2. Use the answers from a. to draw a conclusion about the instantaneous velocity of the ball at $t=5$ seconds.

**47.** Two vehicles start out traveling side by side along a straight road. Their position functions, shown in the following graph, are given by $s=f(t)$ and $s=g(t),$ where $s$ is measured in feet and $t$ is measured in seconds.

![Two functions s = g(t) and s = f(t) are graphed. The first function s = g(t) starts at (0, 0) and arcs upward through roughly (2, 1) to (4, 4). The second function s = f(t) is a straight line passing through (0, 0) and (4, 4).](images/CNX_Calc_Figure_03_01_203.jpg)

1. Which vehicle has traveled farther at $t=2$ seconds?
2. What is the approximate velocity of each vehicle at $t=3$ seconds?
3. Which vehicle is traveling faster at $t=4$ seconds?
4. What is true about the positions of the vehicles at $t=4$ seconds?

**Solution.** a. The vehicle represented by $f(t),$ because it has traveled $2$ feet, whereas $g(t)$ has traveled $1$ foot. b. The velocity of $f(t)$ is constant at $1$ ft/s, while the velocity of $g(t)$ is approximately $2$ ft/s. c. The vehicle represented by $g(t),$ with a velocity of approximately $4$ ft/s. d. Both have traveled $4$ feet in $4$ seconds.

**48.** **[T]** The total cost $C(x),$ in hundreds of dollars, to produce $x$ thousand jars of mayonnaise is given by $C(x)=0.000003{x}^{3}+4x+300.$

1. Calculate the average cost per jar over the following intervals:
  1. [100, 100.1]
  2. [100, 100.01]
  3. [100, 100.001]
  4. [100, 100.0001]
2. Use the answers from a. to estimate the average cost to produce $100,000$ jars of mayonnaise.

**49.** **[T]** For the function $f(x)={x}^{3}-2{x}^{2}-11x+12,$ do the following.

1. Use a graphing calculator to graph *f* in an appropriate viewing window.
2. Use the ZOOM feature on the calculator to approximate the two values of $x=a$ for which ${m}_{\tan  }={f}^{\prime }(a)=0.$

**Solution.** a.

![The function starts in the third quadrant, passes through the x axis at x = −3, increases to a maximum around y = 20, decreases and passes through the x axis at x = 1, continues decreasing to a minimum around y = −13, and then increases through the x axis at x = 4, after which it continues increasing.](images/CNX_Calc_Figure_03_01_204.jpg)

b. $a\approx -1.361,2.694$

**50.** **[T]** For the function $f(x)=\frac{x}{1+{x}^{2}},$ do the following.

1. Use a graphing calculator to graph $f$ in an appropriate viewing window.
2. Use the ZOOM feature on the calculator to approximate the values of $x=a$ for which ${m}_{\tan  }={f}^{\prime }(a)=0.$

**51.** Suppose that $N(x)$ computes the number of gallons of gas used by a vehicle traveling $x$ miles. Suppose the vehicle gets $30$ mpg.

1. Find a mathematical expression for $N(x).$
2. What is $N(100\text{)?}$ Explain the physical meaning.
3. What is ${N}^{\prime }(100)?$ Explain the physical meaning.

**Solution.** a. $N(x)=\frac{x}{30}$ b. $\sim 3.3$ gallons. When the vehicle travels $100$ miles, it has used $3.3$ gallons of gas. c. $\frac{1}{30}.$ The rate of gas consumption in gallons per mile that the vehicle is achieving after having traveled $100$ miles.

**52.** **[T]** For the function $f(x)={x}^{4}-5{x}^{2}+4,$ do the following.

1. Use a graphing calculator to graph $f$ in an appropriate viewing window.
2. Use the $\text{nDeriv}$ function, which numerically finds the derivative, on a graphing calculator to estimate ${f}^{\prime }(-2),{f}^{\prime }(-0.5),{f}^{\prime }(1.7),$ and ${f}^{\prime }(2.718).$

**53.** **[T]** For the function $f(x)=\frac{{x}^{2}}{{x}^{2}+1},$ do the following.

1. Use a graphing calculator to graph $f$ in an appropriate viewing window.
2. Use the $\text{nDeriv}$ function on a graphing calculator to find ${f}^{\prime }(-4),{f}^{\prime }(-2),{f}^{\prime }(2),$ and ${f}^{\prime }(4).$

**Solution.** a.

![The function starts in the second quadrant and gently decreases, touches the origin, and then it increases gently.](images/CNX_Calc_Figure_03_01_207.jpg)

b. $-0.028,-0.16,0.16,0.028$

### Key Terms

- **derivative** — the slope of the tangent line to a function at a point, calculated by taking the limit of the difference quotient, is the derivative
- **difference quotient** — of a function $f(x)$ at $a$ is given by 
$\frac{f(a+h)-f(a)}{h}\;\text{or}\;\frac{f(x)-f(a)}{x-a}$
- **differentiation** — the process of taking a derivative
- **instantaneous rate of change** — the rate of change of a function at any point along the function $a,$ also called ${f}^{\prime }(a),$ or the derivative of the function at $a$


## 3.2. The Derivative as a Function


**Learning Objectives.**

- Define the derivative function of a given function.
- Graph a derivative function from the graph of a given function.
- State the connection between derivatives and continuity.
- Describe three conditions for when a function does not have a derivative.
- Explain the meaning of a higher-order derivative.

As we have seen, the derivative of a function at a given point gives us the rate of change or slope of the tangent line to the function at that point. If we differentiate a position function at a given time, we obtain the velocity at that time. It seems reasonable to conclude that knowing the derivative of the function at every point would produce valuable information about the behavior of the function. However, the process of finding the derivative at even a handful of values using the techniques of the preceding section would quickly become quite tedious. In this section we define the derivative function and learn a process for finding it.

### Derivative Functions

The derivative function gives the derivative of a function at each point in the domain of the original function for which the derivative is defined. We can formally define a derivative function as follows.

> **Definition.** Let $f$ be a function. The *derivative function*, denoted by ${f}^{\prime },$ is the function whose domain consists of those values of $x$ such that the following limit exists:
> $${f}^{\prime }(x)=\lim_{h\to 0}\frac{f(x+h)-f(x)}{h}.$$

A function $f(x)$ is said to be *differentiable at $a$* if
${f}^{\prime }(a)$ exists. More generally, a function is said to be *differentiable on $S$* if it is differentiable at every point in an open set $S,$ and a *differentiable function* is one in which ${f}^{\prime }(x)$ exists on its domain.

In the next few examples we use Section 3.2 to find the derivative of a function.

**Example 3.11.** *Finding the Derivative of a Square-Root Function.* Find the derivative of $f(x)=\sqrt{x}.$

**Solution.** Start directly with the definition of the derivative function. Use [Section 3.1](chapter_03.md#31-defining-the-derivative).

$$\begin{matrix}{f}^{\prime }(x) & =\lim_{h\to 0}\frac{\sqrt{x+h}-\sqrt{x}}{h} &  &  & \begin{matrix}\text{Substitute}\;f(x+h)=\sqrt{x+h}\;\text{and}\;f(x)=\sqrt{x}\\\text{into}\;{f}^{\prime }(x)=\lim_{h\to 0}\frac{f(x+h)-f(x)}{h}.\end{matrix}\\ & =\lim_{h\to 0}\frac{\sqrt{x+h}-\sqrt{x}}{h}\cdot  \frac{\sqrt{x+h}+\sqrt{x}}{\sqrt{x+h}+\sqrt{x}} &  &  & \begin{matrix}\text{Multiply numerator and denominator by}\\\sqrt{x+h}+\sqrt{x}\;\text{without distributing in the}\\\text{denominator.}\end{matrix}\\ & =\lim_{h\to 0}\frac{h}{h(\sqrt{x+h}+\sqrt{x})} &  &  & \text{Multiply the numerators and simplify.}\\ & =\lim_{h\to 0}\frac{1}{(\sqrt{x+h}+\sqrt{x})} &  &  & \text{Cancel the}\;h.\\ & =\frac{1}{2\sqrt{x}} &  &  & \text{Evaluate the limit.}\end{matrix}$$

**Example 3.12.** *Finding the Derivative of a Quadratic Function.* Find the derivative of the function $f(x)={x}^{2}-2x.$

**Solution.** Follow the same procedure here, but without having to multiply by the conjugate.

$$\begin{matrix}{f}^{\prime }(x) & =\lim_{h\to 0}\frac{({(x+h)}^{2}-2(x+h))-({x}^{2}-2x)}{h} &  &  & \begin{matrix}\text{Substitute}\;f(x+h)={(x+h)}^{2}-2(x+h)\;\text{and}\\f(x)={x}^{2}-2x\;\text{into}\\{f}^{\prime }(x)=\lim_{h\to 0}\frac{f(x+h)-f(x)}{h}.\end{matrix}\\ & =\lim_{h\to 0}\frac{{x}^{2}+2xh+{h}^{2}-2x-2h-{x}^{2}+2x}{h} &  &  & \text{Expand}\;{(x+h)}^{2}-2(x+h).\\ & =\lim_{h\to 0}\frac{2xh-2h+{h}^{2}}{h} &  &  & \text{Simplify.}\\ & =\lim_{h\to 0}\frac{h(2x-2+h)}{h} &  &  & \text{Factor out}\;h\;\text{from the numerator.}\\ & =\lim_{h\to 0}(2x-2+h) &  &  & \text{Cancel the common factor of}\;h.\\ & =2x-2 &  &  & \text{Evaluate the limit.}\end{matrix}$$

**Checkpoint 3.6.** Find the derivative of $f(x)={x}^{2}.$

**Solution.** ${f}^{\prime }(x)=2x$

**Hint.** Use Section 3.2 and follow the example.

We use a variety of different notations to express the derivative of a function. In Example 3.12 we showed that if $f(x)={x}^{2}-2x,$ then ${f}^{\prime }(x)=2x-2.$ If we had expressed this function in the form $y={x}^{2}-2x,$ we could have expressed the derivative as ${y}^{\prime }=2x-2$ or $\frac{dy}{dx}=2x-2.$ We could have conveyed the same information by writing $\frac{d}{dx}({x}^{2}-2x)=2x-2.$ Thus, for the function $y=f(x),$ each of the following notations represents the derivative of $f(x)\text{:}$

$${f}^{\prime }(x),\;\frac{dy}{dx},\;{y}^{\prime },\;\frac{d}{dx}(f(x)).$$

In place of ${f}^{\prime }(a)$ we may also use $\frac{dy}{dx}|\begin{matrix}\\{}_{x=a}\end{matrix}$ Use of the $\frac{dy}{dx}$ notation (called Leibniz notation) is quite common in engineering and physics. To understand this notation better, recall that the derivative of a function at a point is the limit of the slopes of secant lines as the secant lines approach the tangent line. The slopes of these secant lines are often expressed in the form $\frac{\Delta y}{\Delta x}$ where $\Delta y$ is the difference in the $y$ values corresponding to the difference in the $x$ values, which are expressed as $\Delta x$ (Figure 3.10). Thus the derivative, which can be thought of as the instantaneous rate of change of $y$ with respect to $x,$ is expressed as

$$\frac{dy}{dx}=\lim_{\Delta x\to 0}\frac{\Delta y}{\Delta x}.$$

![The derivative is expressed as $\frac{dy}{dx}=\lim_{\Delta x\to 0}\frac{\Delta y}{\Delta x}.$](images/CNX_Calc_Figure_03_02_001.jpg)

### Graphing a Derivative

We have already discussed how to graph a function, so given the equation of a function or the equation of a derivative function, we could graph it. Given both, we would expect to see a correspondence between the graphs of these two functions, since ${f}^{\prime }(x)$ gives the rate of change of a function $f(x)$ (or slope of the tangent line to $f(x)).$

In Example 3.11 we found that for $f(x)=\sqrt{x},{f}^{'}(x)=\frac{1}{2\sqrt{x}}.$ If we graph these functions on the same axes, as in Figure 3.11, we can use the graphs to understand the relationship between these two functions. First, we notice that $f(x)$ is increasing over its entire domain, which means that the slopes of its tangent lines at all points are positive. Consequently, we expect ${f}^{\prime }(x)>0$ for all values of $x$ in its domain. Furthermore, as $x$ increases, the slopes of the tangent lines to $f(x)$ are decreasing and we expect to see a corresponding decrease in ${f}^{\prime }(x).$ We also observe that $f\prime (0)$ is undefined and that $\lim_{x\to {0}^{+}}{f}^{\prime }(x)=\text{+}\infty ,$ corresponding to a vertical tangent to $f(x)$ at $0.$

![The derivative ${f}^{\prime }(x)$ is positive everywhere because the function $f(x)$ is increasing.](images/CNX_Calc_Figure_03_02_002.jpg)

In Example 3.12 we found that for $f(x)={x}^{2}-2x,{f}^{\prime }(x)=2x-2.$ The graphs of these functions are shown in Figure 3.12. Observe that $f(x)$ is decreasing for $x<1.$ For these same values of $x,{f}^{\prime }(x)<0.$ For values of $x>1,f(x)$ is increasing and ${f}^{\prime }(x)>0.$ Also, $f(x)$ has a horizontal tangent at $x=1$ and ${f}^{\prime }(1)=0.$

![The derivative ${f}^{\prime }(x)<0$ where the function $f(x)$ is decreasing and ${f}^{\prime }(x)>0$ where $f(x)$ is increasing. The derivative is zero where the function has a horizontal tangent.](images/CNX_Calc_Figure_03_02_003.jpg)

**Example 3.13.** *Sketching a Derivative Using a Function.* Use the following graph of $f(x)$ to sketch a graph of ${f}^{\prime }(x).$

![The function f(x) is roughly sinusoidal, starting at (−4, 3), decreasing to a local minimum at (−2, 2), then increasing to a local maximum at (3, 6), and getting cut off at (7, 2).](images/CNX_Calc_Figure_03_02_004.jpg)

**Solution.** The solution is shown in the following graph. Observe that $f(x)$ is increasing and ${f}^{\prime }(x)>0$ on $(-2,3).$ Also, $f(x)$ is decreasing and ${f}^{\prime }(x)<0$ on $(-\infty ,-2)$ and on $(3,\text{+}\infty ).$ Also note that $f(x)$ has horizontal tangents at $-2$ and $3,$ and ${f}^{\prime }(-2)=0$ and ${f}^{\prime }(3)=0.$

![Two functions are graphed here: f(x) and f’(x). The function f(x) is the same as the above graph, that is, roughly sinusoidal, starting at (−4, 3), decreasing to a local minimum at (−2, 2), then increasing to a local maximum at (3, 6), and getting cut off at (7, 2). The function f’(x) is an downward-facing parabola with vertex near (0.5, 1.75), y-intercept (0, 1.5), and x-intercepts (−1.9, 0) and (3, 0).](images/CNX_Calc_Figure_03_02_005.jpg)

**Checkpoint 3.7.** Sketch the graph of $f(x)={x}^{2}-4.$ On what interval is the graph of ${f}^{\prime }(x)$ above the $x$-axis?

**Solution.** $(0,\text{+}\infty )$

**Hint.** The graph of ${f}^{\prime }(x)$ is positive where $f(x)$ is increasing.

### Derivatives and Continuity

Now that we can graph a derivative, let’s examine the behavior of the graphs. First, we consider the relationship between differentiability and continuity. We will see that if a function is differentiable at a point, it must be continuous there; however, a function that is continuous at a point need not be differentiable at that point. In fact, a function may be continuous at a point and fail to be differentiable at the point for one of several reasons.

> **Differentiability Implies Continuity.** Let $f(x)$ be a function and $a$ be in its domain. If $f(x)$ is differentiable at $a,$ then $f$ is continuous at $a.$

#### Proof

If $f(x)$ is differentiable at $a,$ then ${f}^{\prime }(a)$ exists and

$${f}^{\prime }(a)=\lim_{x\to a}\frac{f(x)-f(a)}{x-a}.$$

We want to show that $f(x)$ is continuous at $a$ by showing that $\lim_{x\to a}f(x)=f(a).$ Thus,

$$\begin{matrix}\lim_{x\to a}f(x) & =\lim_{x\to a}(f(x)-f(a)+f(a)) &  &  & \\ & =\lim_{x\to a}(\frac{f(x)-f(a)}{x-a}\cdot  (x-a)+f(a)) &  &  & \text{Multiply and divide}\;f(x)-f(a)\;\text{by}\;x-a.\\ & =(\lim_{x\to a}\frac{f(x)-f(a)}{x-a})\cdot  (\lim_{x\to a}(x-a))+\lim_{x\to a}f(a) &  &  & \\ & =f\prime (a)\cdot  0+f(a) &  &  & \\ & =f(a). &  &  & \end{matrix}$$

Therefore, since $f(a)$ is defined and $\lim_{x\to a}f(x)=f(a),$ we conclude that $f$ is continuous at $a.$

□

We have just proven that differentiability implies continuity, but now we consider whether continuity implies differentiability. To determine an answer to this question, we examine the function $f(x)=|x|.$ This function is continuous everywhere; however, ${f}^{\prime }(0)$ is undefined. This observation leads us to believe that continuity does not imply differentiability. Let’s explore further. For $f(x)=|x|,$

$${f}^{\prime }(0)=\lim_{x\to 0}\frac{f(x)-f(0)}{x-0}=\lim_{x\to 0}\frac{|x|-|0|}{x-0}=\lim_{x\to 0}\frac{|x|}{x}.$$

This limit does not exist because

$$\lim_{x\to {0}^{-}}\frac{|x|}{x}=-1\;\text{and}\;\lim_{x\to {0}^{+}}\frac{|x|}{x}=1.$$

See Figure 3.13.

![The function $f(x)=|x|$ is continuous at $0$ but is not differentiable at $0.$](images/CNX_Calc_Figure_03_02_006.jpg)

Let’s consider some additional situations in which a continuous function fails to be differentiable. Consider the function $f(x)=\sqrt[3]{x}\text{:}$

$${f}^{\prime }(0)=\lim_{x\to 0}\frac{\sqrt[3]{x}-0}{x-0}=\lim_{x\to 0}\frac{1}{\sqrt[3]{{x}^{2}}}=\text{+}\infty .$$

Thus ${f}^{\prime }(0)$ does not exist. A quick look at the graph of $f(x)=\sqrt[3]{x}$ clarifies the situation. The function has a vertical tangent line at $0$ (Figure 3.14).

![The function $f(x)=\sqrt(3){x}$ has a vertical tangent at $x=0.$ It is continuous at $0$ but is not differentiable at $0.$](images/CNX_Calc_Figure_03_02_007.jpg)

The function $f(x)=\begin{cases}x\;\sin  \;(\frac{1}{x})\;\text{if}\;x\ne 0\\0\;\text{if}\;x=0\end{cases}$ also has a derivative that exhibits interesting behavior at $0.$ We see that

$${f}^{\prime }(0)=\lim_{x\to 0}\frac{x\;\sin  \;(1\text{/}x)-0}{x-0}=\lim_{x\to 0}\sin  \;(\frac{1}{x}).$$

This limit does not exist, essentially because the slopes of the secant lines continuously change direction as they approach zero (Figure 3.15).

![The function $f(x)=\begin{cases}x\;\sin  \;(\frac{1}{x})\;\text{if}\;x\ne 0\\0\;\text{if}\;x=0\end{cases}$ is not differentiable at $0.$](images/CNX_Calc_Figure_03_02_008.jpg)

In summary:

1. We observe that if a function is not continuous, it cannot be differentiable, since every differentiable function must be continuous. However, if a function is continuous, it may still fail to be differentiable.
2. We saw that $f(x)=|x|$ failed to be differentiable at $0$ because the limit of the slopes of the tangent lines on the left and right were not the same. Visually, this resulted in a sharp corner on the graph of the function at $0.$ From this we conclude that in order to be differentiable at a point, a function must be “smooth” at that point.
3. As we saw in the example of $f(x)=\sqrt[3]{x},$ a function fails to be differentiable at a point where there is a vertical tangent line.
4. As we saw with $f(x)=\begin{cases}x\;\sin  \;(\frac{1}{x})\;\text{if}\;x\ne 0\\0\;\text{if}\;x=0\end{cases}$ a function may fail to be differentiable at a point in more complicated ways as well.

**Example 3.14.** *A Piecewise Function that is Continuous and Differentiable.* A toy company wants to design a track for a toy car that starts out along a parabolic curve and then converts to a straight line (Figure 3.16). The function that describes the track is to have the form $f(x)=\begin{cases}\frac{1}{10}{x}^{2}+bx+c\;\text{if}\;x<-10\\-\frac{1}{4}x+\frac{5}{2}\;\text{if}\;x\ge -10\end{cases}$ where $x$ and $f(x)$ are in inches. For the car to move smoothly along the track, the function $f(x)$ must be both continuous and differentiable at $-10.$ Find values of $b$ and $c$ that make $f(x)$ both continuous and differentiable.

![For the car to move smoothly along the track, the function must be both continuous and differentiable.](images/CNX_Calc_Figure_03_02_009.jpg)

**Solution.** For the function to be continuous at $x=-10,\lim_{x\to {-10}^{-}}f(x)=f(-10).$ Thus, since

$$\lim_{x\to -{10}^{-}}f(x)=\frac{1}{10}{(-10)}^{2}-10b+c=10-10b+c$$

and $f(-10)=5,$ we must have $10-10b+c=5.$ Equivalently, we have $c=10b-5.$

For the function to be differentiable at $-10,$

$${f}^{\prime }(-10)=\lim_{x\to -10}\frac{f(x)-f(-10)}{x+10}$$

must exist. Since $f(x)$ is defined using different rules on the right and the left, we must evaluate this limit from the right and the left and then set them equal to each other:

$$\begin{matrix}\lim_{x\to -{10}^{-}}\frac{f(x)-f(-10)}{x+10} & =\lim_{x\to -{10}^{-}}\frac{\frac{1}{10}{x}^{2}+bx+c-5}{x+10} &  &  & \\ & =\lim_{x\to -{10}^{-}}\frac{\frac{1}{10}{x}^{2}+bx+(10b-5)-5}{x+10} &  &  & \text{Substitute}\;c=10b-5.\\ & =\lim_{x\to -{10}^{-}}\frac{{x}^{2}-100+10bx+100b}{10(x+10)} &  &  & \text{Multiply numerator and denominator by 10.}\\ & =\lim_{x\to -{10}^{-}}\frac{(x+10)(x-10+10b)}{10(x+10)} &  &  & \text{Factor by grouping.}\\ & =b-2. &  &  & \end{matrix}$$

We also have

$$\begin{matrix}\lim_{x\to -{10}^{+}}\frac{f(x)-f(-10)}{x+10} & =\lim_{x\to -{10}^{+}}\frac{-\frac{1}{4}x+\frac{5}{2}-5}{x+10}\\ & =\lim_{x\to -{10}^{+}}\frac{-(x+10)}{4(x+10)}\\ & =-\frac{1}{4}.\end{matrix}$$

This gives us $b-2=-\frac{1}{4}.$ Thus $b=\frac{7}{4}$ and $c=10(\frac{7}{4})-5=\frac{25}{2}.$

**Checkpoint 3.8.** Find values of $a$ and $b$ that make $f(x)=\begin{cases}ax+b\;\text{if}\;x<3\\{x}^{2}\;\text{if}\;x\ge 3\end{cases}$ both continuous and differentiable at $3.$

**Solution.** $a=6$ and $b=-9$

**Hint.** Use Example 3.14 as a guide.

### Higher-Order Derivatives

The derivative of a function is itself a function, so we can find the derivative of a derivative. For example, the derivative of a position function is the rate of change of position, or velocity. The derivative of velocity is the rate of change of velocity, which is acceleration. The new function obtained by differentiating the derivative is called the second derivative. Furthermore, we can continue to take derivatives to obtain the third derivative, fourth derivative, and so on. Collectively, these are referred to as *higher-order derivatives*. The notation for the higher-order derivatives of $y=f(x)$ can be expressed in any of the following forms:

$${f}^{\prime\prime }(x),\;f\prime\prime\prime (x),{f}^{(4)}(x)\text{,}\dots ,{f}^{(n)}(x)$$

$${y}^{\prime\prime }(x),y\prime\prime\prime (x),{y}^{(4)}(x)\text{,}\dots ,{y}^{(n)}(x)$$

$$\frac{{d}^{2}y}{d{x}^{2}},\frac{{d}^{3}y}{d{x}^{3}},\frac{{d}^{4}y}{d{x}^{4}}\text{,}\dots ,\frac{{d}^{n}y}{d{x}^{n}}.$$

It is interesting to note that the notation for $\frac{{d}^{2}y}{d{x}^{2}}$ may be viewed as an attempt to express $\frac{d}{dx}(\frac{dy}{dx})$ more compactly. Analogously, $\frac{d}{dx}(\frac{d}{dx}(\frac{dy}{dx}))=\frac{d}{dx}(\frac{{d}^{2}y}{d{x}^{2}})=\frac{{d}^{3}y}{d{x}^{3}}.$

**Example 3.15.** *Finding a Second Derivative.* For $f(x)=2{x}^{2}-3x+1,$ find ${f}^{\prime\prime }(x).$

**Solution.** First find ${f}^{\prime }(x).$

$$\begin{matrix}{f}^{\prime }(x) & =\lim_{h\to 0}\frac{(2{(x+h)}^{2}-3(x+h)+1)-(2{x}^{2}-3x+1)}{h} &  &  & \begin{matrix}\text{Substitute}\;f(x)=2{x}^{2}-3x+1\\\text{and}\\f(x+h)=2{(x+h)}^{2}-3(x+h)+1\\\text{into}\;{f}^{\prime }(x)=\lim_{h\to 0}\frac{f(x+h)-f(x)}{h}.\end{matrix}\\ & =\lim_{h\to 0}\frac{4xh+2{h}^{2}-3h}{h} &  &  & \text{Simplify the numerator.}\\ & =\lim_{h\to 0}(4x+2h-3) &  &  & \begin{matrix}\text{Factor out the}\;h\;\text{in the numerator}\\\text{and cancel with the}\;h\;\text{in the}\\\text{denominator.}\end{matrix}\\ & =4x-3 &  &  & \text{Take the limit.}\end{matrix}$$

Next, find ${f}^{\prime\prime }(x)$ by taking the derivative of ${f}^{\prime }(x)=4x-3.$

$$\begin{matrix}{f}^{\prime\prime }(x) & =\lim_{h\to 0}\frac{{f}^{\prime }(x+h)-{f}^{\prime }(x)}{h} &  &  & \begin{matrix}\text{Use}\;{f}^{\prime }(x)=\lim_{h\to 0}\frac{f(x+h)-f(x)}{h}\;\text{with}\;{f}^{\prime }(x)\;\text{in}\\\text{place of}\;f(x).\end{matrix}\\ & =\lim_{h\to 0}\frac{(4(x+h)-3)-(4x-3)}{h} &  &  & \begin{matrix}\text{Substitute}\;{f}^{\prime }(x+h)=4(x+h)-3\;\text{and}\\{f}^{\prime }(x)=4x-3.\end{matrix}\\ & =\lim_{h\to 0}4 &  &  & \text{Simplify.}\\ & =4 &  &  & \text{Take the limit.}\end{matrix}$$

**Checkpoint 3.9.** Find ${f}^{\prime\prime }(x)$ for $f(x)={x}^{2}.$

**Solution.** ${f}^{\prime\prime }(x)=2$

**Hint.** We found ${f}^{\prime }(x)=2x$ in a previous checkpoint. Use Section 3.2 to find the derivative of ${f}^{\prime }(x)$

**Example 3.16.** *Finding Acceleration.* The position of a particle along a coordinate axis at time $t$ (in seconds) is given by $s(t)=3{t}^{2}-4t+1$ (in meters). Find the function that describes its acceleration at time $t.$

**Solution.** Since $v(t)={s}^{\prime }(t)$ and $a(t)={v}^{\prime }(t)={s}^{\prime\prime }(t),$ we begin by finding the derivative of $s(t):$

$$\begin{matrix}{s}^{\prime }(t) & =\lim_{h\to 0}\frac{s(t+h)-s(t)}{h}\\ & =\lim_{h\to 0}\frac{3{(t+h)}^{2}-4(t+h)+1-(3{t}^{2}-4t+1)}{h}\\ & =6t-4.\end{matrix}$$

Next,

$$\begin{matrix}{s}^{\prime\prime }(t) & =\lim_{h\to 0}\frac{{s}^{\prime }(t+h)-{s}^{\prime }(t)}{h}\\ & =\lim_{h\to 0}\frac{6(t+h)-4-(6t-4)}{h}\\ & =6.\end{matrix}$$

Thus, $a=6{\;\text{m/s}}^{2}.$

**Checkpoint 3.10.** For $s(t)={t}^{3},$ find $a(t).$

**Solution.** $a(t)=6t$

**Hint.** Use Example 3.13 as a guide.

### Key Concepts

- The derivative of a function $f(x)$ is the function whose value at $x$ is ${f}^{\prime }(x).$
- The graph of a derivative of a function $f(x)$ is related to the graph of $f(x).$ Where $f(x)$ has a tangent line with positive slope, ${f}^{\prime }(x)>0.$ Where $f(x)$ has a tangent line with negative slope, ${f}^{\prime }(x)<0.$ Where $f(x)$ has a horizontal tangent line, ${f}^{\prime }(x)=0.$
- If a function is differentiable at a point, then it is continuous at that point. A function is not differentiable at a point if it is not continuous at the point, if it has a vertical tangent line at the point, or if the graph has a sharp corner or cusp.
- Higher-order derivatives are derivatives of derivatives, from the second derivative to the $n\text{th}$ derivative.

### Key Equations

|  |  |
|---|---|
| **The derivative function** | ${f}^{\prime }(x)=\lim_{h\to 0}\frac{f(x+h)-f(x)}{h}$ |

### Exercises

For the following exercises, use the definition of a derivative to find ${f}^{\prime }(x).$

**1.** $f(x)=6$

**2.** $f(x)=2-3x$

**Solution.** $-3$

**3.** $f(x)=\frac{2x}{7}+1$

**4.** $f(x)=4{x}^{2}$

**Solution.** $8x$

**5.** $f(x)=5x-{x}^{2}$

**6.** $f(x)=\sqrt{2x}$

**Solution.** $\frac{1}{\sqrt{2x}}$

**7.** $f(x)=\sqrt{x-6}$

**8.** $f(x)=\frac{9}{x}$

**Solution.** $\frac{-9}{{x}^{2}}$

**9.** $f(x)=x+\frac{1}{x}$

**10.** $f(x)=\frac{1}{\sqrt{x}}$

**Solution.** $\frac{-1}{2{x}^{3\text{/}2}}$

For the following exercises, use the graph of $y=f(x)$ to sketch the graph of its derivative ${f}^{\prime }(x).$

**11.** ![The function f(x) starts at (−2, 20) and decreases to pass through the origin and achieve a local minimum at roughly (0.5, −1). Then, it increases and passes through (1, 0) and achieves a local maximum at (2.25, 2) before decreasing again through (3, 0) to (4, −20).](images/CNX_Calc_Figure_03_02_201.jpg)

**12.** ![The function f(x) starts at (−1.5, 20) and decreases to pass through (0, 10), where it appears to have a derivative of 0. Then it further decreases, passing through (1.7, 0) and achieving a minimum at (3, −17), at which point it increases rapidly through (3.8, 0) to (4, 20).](images/CNX_Calc_Figure_03_02_203.jpg)

**Solution.**

![The function starts in the third quadrant and increases to touch the origin, then decreases to a minimum at (2, −16), before increasing through the x axis at x = 3, after which it continues increasing.](images/CNX_Calc_Figure_03_02_204.jpg)

**13.** ![The function f(x) starts at (−2.25, −20) and increases rapidly to pass through (−2, 0) before achieving a local maximum at (−1.4, 8). Then the function decreases to the origin. The graph is symmetric about the y-axis, so the graph increases to (1.4, 8) before decreasing through (2, 0) and heading on down to (2.25, −20).](images/CNX_Calc_Figure_03_02_205.jpg)

**14.** ![The function f(x) starts at (−3, −1) and increases to pass through (−1.5, 0) and achieve a local minimum at (1, 0). Then, it decreases and passes through (1.5, 0) and continues decreasing to (3, −1).](images/CNX_Calc_Figure_03_02_207.jpg)

**Solution.**

![The function starts at (−3, 0), increases to a maximum at (−1.5, 1), decreases through the origin and to a minimum at (1.5, −1), and then increases to the x axis at x = 3.](images/CNX_Calc_Figure_03_02_208.jpg)

For the following exercises, the given limit represents the derivative of a function $y=f(x)$ at $x=a.$ Find $f(x)$ and $a.$

**15.** $\lim_{h\to 0}\frac{{(1+h)}^{2\text{/}3}-1}{h}$

**16.** $\lim_{h\to 0}\frac{[3{(2+h)}^{2}+2]-14}{h}$

**Solution.** $f(x)=3{x}^{2}+2,a=2$

**17.** $\lim_{h\to 0}\frac{\cos  \;(pi+h)+1}{h}$

**18.** $\lim_{h\to 0}\frac{{(2+h)}^{4}-16}{h}$

**Solution.** $f(x)={x}^{4},a=2$

**19.** $\lim_{h\to 0}\frac{[2{(3+h)}^{2}-(3+h)]-15}{h}$

**20.** $\lim_{h\to 0}\frac{{e}^{h}-1}{h}$

**Solution.** $f(x)={e}^{x},a=0$

For the following functions,

1. sketch the graph and
2. use the definition of a derivative to show that the function is not differentiable at $x=1.$

**21.** $f(x)=\begin{cases}2\sqrt{x},0\le x\le 1\\3x-1,x>1\end{cases}$

**22.** $f(x)=\begin{cases}3,x<1\\3x,x\ge 1\end{cases}$

**Solution.** a.

![The function is linear at y = 3 until it reaches (1, 3), at which point it increases as a line with slope 3.](images/CNX_Calc_Figure_03_02_210.jpg)

b. $\lim_{h\to {0}^{-}}\frac{f(1+h)-f(1)}{h}=\lim_{h\to {0}^{-}}\frac{3-3}{h}=0$ $\lim_{h\to {0}^{+}}\frac{f(1+h)-f(1)}{h}=\lim_{h\to {0}^{+}}\frac{3(1+h)-3(1)}{h}=\lim_{h\to {0}^{+}}\frac{3h}{h}=3$ $\lim_{h\to {0}^{-}}\frac{f(1+h)-f(1)}{h}\ne \lim_{h\to {0}^{+}}\frac{f(1+h)-f(1)}{h}$, so $\lim_{h\to 0}\frac{f(1+h)-f(1)}{h}$ does not exist.

**23.** $f(x)=\begin{cases}-{x}^{2}+2,x\le 1\\x,x>1\end{cases}$

**24.** $f(x)=\begin{cases}2x,x\le 1\\\frac{2}{x},x>1\end{cases}$

**Solution.** a.

![The function starts in the third quadrant as a straight line and passes through the origin with slope 2; then at (1, 2) it decreases convexly as 2/x.](images/CNX_Calc_Figure_03_02_212.jpg)

b. $\lim_{h\to {0}^{-}}\frac{f(1+h)-f(1)}{h}=\lim_{h\to {0}^{-}}\frac{2(1+h)-2}{h}=\lim_{h\to {0}^{-}}\frac{2h}{h}=\lim_{h\to {0}^{-}}2=2$ $\begin{matrix}\lim_{h\to {0}^{+}}\frac{f(1+h)-f(1)}{h} & =\lim_{h\to {0}^{+}}\frac{\frac{2}{1+h}-\frac{2}{1}}{h}\\ & =\lim_{h\to {0}^{+}}\frac{\frac{2-2(1+h)}{1+h}}{h}\\ & =\lim_{h\to {0}^{+}}\frac{-2h}{h(1+h)}\\ & =\lim_{h\to {0}^{+}}\frac{-2}{1+h}\\ & =-2\end{matrix}$ $\lim_{h\to {0}^{-}}\frac{f(1+h)-f(1)}{h}\ne \lim_{h\to {0}^{+}}\frac{f(1+h)-f(1)}{h}$, so $\lim_{h\to 0}\frac{f(1+h)-f(1)}{h}$ does not exist.

For the following graphs,

1. determine for which values of $x=a$ the $\lim_{x\to a}f(x)$ exists but $f$ is not continuous at $x=a,$ and
2. determine for which values of $x=a$ the function is continuous but not differentiable at $x=a.$

**25.** ![The function starts at (−6, 2) and increases to a maximum at (−5.3, 4) before stopping at (−4, 3) inclusive. Then it starts again at (−4, −2) before increasing slowly through (−2.25, 0), passing through (−1, 4), hitting a local maximum at (−0.1, 5.3) and decreasing to (2, −1) inclusive. Then it starts again at (2, 5), increases to (2.6, 6), and then decreases to (4.5, −3), with a discontinuity at (4, 2).](images/CNX_Calc_Figure_03_02_213.jpg)

**26.** ![The function starts at (−3, −1) and increases to and stops at a local maximum at (−1, 3) inclusive. Then it starts again at (−1, 1) before increasing quickly to and stopping at a local maximum (0, 4) inclusive. Then it starts again at (0, 3) and decreases linearly to (1, 1), at which point there is a discontinuity and the value of this function at x = 1 is 2. The function continues from (1, 1) and increases linearly to (2, 3.5) before decreasing linearly to (3, 2).](images/CNX_Calc_Figure_03_02_214.jpg)

**Solution.** a. $x=1,$ b. $x=2$

**27.** Use the graph of $f(x)$ shown to evaluate a. ${f}^{\prime }(-0.5),$ b. ${f}^{\prime }(0),$ c. ${f}^{\prime }(1),$ d. ${f}^{\prime }(2),$ and e. ${f}^{\prime }(3),$ if it exists.

![The function starts at (−3, 0) and increases linearly to a local maximum at (0, 3). Then it decreases linearly to (2, 1), at which point it increases linearly to (4, 5).](images/CNX_Calc_Figure_03_02_215.jpg)

For the following functions, use ${f}^{\prime\prime }(x)=\lim_{h\to 0}\frac{{f}^{\prime }(x+h)-{f}^{\prime }(x)}{h}$ to find ${f}^{\prime\prime }(x).$

**28.** $f(x)=2-3x$

**Solution.** $0$

**29.** $f(x)=4{x}^{2}$

**30.** $f(x)=x+\frac{1}{x}$

**Solution.** $\frac{2}{{x}^{3}}$

For the following exercises, use a calculator to graph $f(x).$ Determine the function ${f}^{\prime }(x),$ then use a calculator to graph ${f}^{\prime }(x).$

**31.** **[T]** $f(x)=-\frac{5}{x}$

**32.** **[T]** $f(x)=3{x}^{2}+2x+4.$

**Solution.** ${f}^{\prime }(x)=6x+2$

![The function f(x) is graphed as an upward facing parabola with y intercept 4. The function f’(x) is graphed as a straight line with y intercept 2 and slope 6.](images/CNX_Calc_Figure_03_02_217.jpg)

**33.** **[T]** $f(x)=\sqrt{x}+3x$

**34.** **[T]** $f(x)=\frac{1}{\sqrt{2x}}$

**Solution.** ${f}^{\prime }(x)=-\frac{1}{{(2x)}^{3\text{/}2}}$

![The function f(x) is in the first quadrant and has asymptotes at x = 0 and y = 0. The function f’(x) is in the fourth quadrant and has asymptotes at x = 0 and y = 0.](images/CNX_Calc_Figure_03_02_219.jpg)

**35.** **[T]** $f(x)=1+x+\frac{1}{x}$

**36.** **[T]** $f(x)={x}^{3}+1$

**Solution.** ${f}^{\prime }(x)=3{x}^{2}$

![The function f(x) starts is the graph of the cubic function shifted up by 1. The function f’(x) is the graph of a parabola that is slightly steeper than the normal squared function.](images/CNX_Calc_Figure_03_02_221.jpg)

For the following exercises, describe what the two expressions represent in terms of each of the given situations. Be sure to include units.

1. $\frac{f(x+h)-f(x)}{h}$
2. ${f}^{\prime }(x)=\lim_{h\to 0}\frac{f(x+h)-f(x)}{h}$

**37.** $P(x)$ denotes the population of a city at time $x$ in years.

**38.** $C(x)$ denotes the total amount of money (in thousands of dollars) spent on concessions by $x$ customers at an amusement park.

**Solution.** a. Average rate at which customers spent on concessions in thousands per customer. b. Rate (in thousands per customer) at which $x$ customers spent money on concessions in thousands per customer.

**39.** $R(x)$ denotes the total cost (in thousands of dollars) of manufacturing $x$ clock radios.

**40.** $g(x)$ denotes the grade (in percentage points) received on a test, given $x$ hours of studying.

**Solution.** a. Average grade received on the test with an average study time between two values. b. Rate (in percentage points per hour) at which the grade on the test increased or decreased for a given average study time of $x$ hours.

**41.** $B(x)$ denotes the cost (in dollars) of a sociology textbook at university bookstores in the United States in $x$ years since $1990.$

**42.** $p(x)$ denotes atmospheric pressure in Torrs at an altitude of $x$ feet.

**Solution.** a. Average change of atmospheric pressure between two different altitudes. b. Rate (torr per foot) at which atmospheric pressure is increasing or decreasing at $x$ feet.

**43.** Sketch the graph of a function $y=f(x)$ with all of the following properties:

1. ${f}^{\prime }(x)>0$ for $-2\le x<1$
2. ${f}^{\prime }(2)=0$
3. ${f}^{\prime }(x)>0$ for $x>2$
4. $f(2)=2$ and $f(0)=1$
5. $\lim_{x\to -\infty }f(x)=0$ and $\lim_{x\to \infty }f(x)=\infty$
6. ${f}^{\prime }(1)$ does not exist.

**44.** Suppose temperature $T$ in degrees Fahrenheit at a height $x$ in feet above the ground is given by $y=T(x).$

1. Give a physical interpretation, with units, of ${T}^{\prime }(x).$
2. If we know that ${T}^{\prime }(1000)=-0.1,$ explain the physical meaning.

**Solution.** a. The rate (in degrees per foot) at which temperature is increasing or decreasing for a given height $x.$ b. The rate of change of temperature as altitude changes at $1000$ feet is $-0.1$ degrees per foot.

**45.** Suppose the total profit of a company is $y=P(x)$ thousand dollars when $x$ units of an item are sold.

1. What does $\frac{P(b)-P(a)}{b-a}$ for $0<a<b$ measure, and what are the units?
2. What does ${P}^{\prime }(x)$ measure, and what are the units?
3. Suppose that ${P}^{\prime }(30)=5,$ what is the approximate change in profit if the number of items sold increases from $30\;\text{to}\;31?$

**46.** The graph in the following figure models the number of people $N(t)$ who have come down with the flu $t$ weeks after its initial outbreak in a town with a population of $50,000$ citizens.

1. Describe what ${N}^{\prime }(t)$ represents and how it behaves as $t$ increases.
2. What does the derivative tell us about how this town is affected by the flu outbreak?

![The function starts at (0, 3000) and increases quickly to an asymptote at y = 50000.](images/CNX_Calc_Figure_03_02_223.jpg)

**Solution.** a. The rate at which the number of people who have come down with the flu is changing $t$ weeks after the initial outbreak. b. The rate is increasing sharply up to the third week, at which point it slows down and then becomes constant.

For the following exercises, use the following table, which shows the height $h$ of the Saturn $\text{V}$ rocket for the Apollo $11$ mission $t$ seconds after launch.

|  |  |
|---|---|
| $0$ | $0$ |
| $1$ | $2$ |
| $2$ | $4$ |
| $3$ | $13$ |
| $4$ | $25$ |
| $5$ | $32$ |

**47.** What is the physical meaning of ${h}^{\prime }(t)?$ What are the units?

**48.** **[T]** Construct a table of values for ${h}^{\prime }(t)$ and graph both $h(t)$ and ${h}^{\prime }(t)$ on the same graph. (*Hint:* for *interior points*, estimate both the left limit and right limit and average them. An interior point of an interval I is an element of I which is not an endpoint of I.)

**Solution.**

|  | ${h}^{\prime }(t)\;\text{(m/s)}$ |
|---|---|
| $0$ | $2$ |
| $1$ | $2$ |
| $2$ | $5.5$ |
| $3$ | $10.5$ |
| $4$ | $9.5$ |
| $5$ | $7$ |

**49.** **[T]** The best linear fit to the data is given by $H(t)=7.229t-4.905,$ where $H$ is the height of the rocket (in meters) and $t$ is the time elapsed since takeoff. From this equation, determine ${H}^{\prime }(t).$ Graph $H(t)$ with the given data and, on a separate coordinate plane, graph ${H}^{\prime }(t).$

**50.** **[T]** The best quadratic fit to the data is given by $G(t)=1.429{t}^{2}+0.0857t-0.1429,$ where $G$ is the height of the rocket (in meters) and $t$ is the time elapsed since takeoff. From this equation, determine ${G}^{\prime }(t).$ Graph $G(t)$ with the given data and, on a separate coordinate plane, graph ${G}^{\prime }(t).$

**Solution.** ${G}^{\prime }(t)=2.858t+0.0857$

![This graph has the points (0, 0), (1, 2), (2, 4), (3, 13), (4, 25), and (5, 32). There is a quadratic line fit to the points with y intercept near 0.](images/CNX_Calc_Figure_03_02_229.jpg)

![This graph has a straight line with y intercept near 0 and slope slightly less than 3.](images/CNX_Calc_Figure_03_02_230.jpg)

**51.** **[T]** The best cubic fit to the data is given by $F(t)=0.2037{t}^{3}+2.956{t}^{2}-2.705t+0.4683,$ where $F$ is the height of the rocket (in m) and $t$ is the time elapsed since take off. From this equation, determine ${F}^{\prime }(t).$ Graph $F(t)$ with the given data and, on a separate coordinate plane, graph ${F}^{\prime }(t).$ Does the linear, quadratic, or cubic function fit the data best?

**52.** Using the best linear, quadratic, and cubic fits to the data, determine what ${H}^{\prime\prime }(t),{G}^{\prime\prime }(t)\;\text{and}\;{F}^{\prime\prime }(t)$ are. What are the physical meanings of ${H}^{\prime\prime }(t),{G}^{\prime\prime }(t)\;\text{and}\;{F}^{\prime\prime }(t),$ and what are their units?

**Solution.** ${H}^{\prime\prime }(t)=0,{G}^{\prime\prime }(t)=2.858\;\text{and}\;{f}^{\prime\prime }(t)=1.222t+5.912$ represent the acceleration of the rocket, with units of meters per second squared $({\text{m/s}}^{2}).$

### Key Terms

- **derivative function** — gives the derivative of a function at each point in the domain of the original function for which the derivative is defined
- **differentiable at ***a***** — a function for which ${f}^{\prime }(a)$ exists is differentiable at $a$
- **differentiable on ***S***** — a function for which ${f}^{\prime }(x)$ exists for each $x$ in the open set $S$ is differentiable on $S$
- **differentiable function** — a function for which ${f}^{\prime }(x)$ exists is a differentiable function
- **higher-order derivative** — a derivative of a derivative, from the second derivative to the *n*th derivative, is called a higher-order derivative


## 3.3. Differentiation Rules


**Learning Objectives.**

- State the constant, constant multiple, and power rules.
- Apply the sum and difference rules to combine derivatives.
- Use the product rule for finding the derivative of a product of functions.
- Use the quotient rule for finding the derivative of a quotient of functions.
- Extend the power rule to functions with negative exponents.
- Combine the differentiation rules to find the derivative of a polynomial or rational function.

Finding derivatives of functions by using the definition of the derivative can be a lengthy and, for certain functions, a rather challenging process. For example, previously we found that $\frac{d}{dx}(\sqrt{x})=\frac{1}{2\sqrt{x}}$ by using a process that involved multiplying an expression by a conjugate prior to evaluating a limit. The process that we could use to evaluate $\frac{d}{dx}(\sqrt[3]{x})$ using the definition, while similar, is more complicated. In this section, we develop rules for finding derivatives that allow us to bypass this process. We begin with the basics.

### The Basic Rules

The functions $f(x)=c$ and $g(x)={x}^{n}$ where $n$ is a positive integer are the building blocks from which all polynomials and rational functions are constructed. To find derivatives of polynomials and rational functions efficiently without resorting to the limit definition of the derivative, we must first develop formulas for differentiating these basic functions.

#### The Constant Rule

We first apply the limit definition of the derivative to find the derivative of the constant function, $f(x)=c.$ For this function, both $f(x)=c$ and $f(x+h)=c,$ so we obtain the following result:

$$\begin{matrix}{f}^{\prime }(x) & =\lim_{h\to 0}\frac{f(x+h)-f(x)}{h}\\ & =\lim_{h\to 0}\frac{c-c}{h}\\ & =\lim_{h\to 0}\frac{0}{h}\\ & =\lim_{h\to 0}0=0.\end{matrix}$$

The rule for differentiating constant functions is called the *constant rule*. It states that the derivative of a constant function is zero; that is, since a constant function is a horizontal line, the slope, or the rate of change, of a constant function is $0.$ We restate this rule in the following theorem.

> **The Constant Rule.** Let $c$ be a constant.
> If $f(x)=c,$ then ${f}^{\prime }(x)=0.$
> Alternatively, we may express this rule as
> $$\frac{d}{dx}(c)=0.$$

**Example 3.17.** *Applying the Constant Rule.* Find the derivative of $f(x)=8.$

**Solution.** This is just a one-step application of the rule:

$${f}^{\prime }(x)=0.$$

**Checkpoint 3.11.** Find the derivative of $g(x)=-3.$

**Solution.** 0

**Hint.** Use the preceding example as a guide.

### The Power Rule

We have shown that

$$\frac{d}{dx}({x}^{2})=2x\;\text{and}\;\frac{d}{dx}({x}^{1\text{/}2})=\frac{1}{2}{x}^{-1\text{/}2}.$$

At this point, you might see a pattern beginning to develop for derivatives of the form $\frac{d}{dx}({x}^{n}).$ We continue our examination of derivative formulas by differentiating power functions of the form $f(x)={x}^{n}$ where $n$ is a positive integer. We develop formulas for derivatives of this type of function in stages, beginning with positive integer powers. Before stating and proving the general rule for derivatives of functions of this form, we take a look at a specific case, $\frac{d}{dx}({x}^{3}).$ As we go through this derivation, note that the technique used in this case is essentially the same as the technique used to prove the general case.

**Example 3.18.** *Differentiating ${x}^{3}$.* Find $\frac{d}{dx}({x}^{3}).$

**Solution.** $$\begin{matrix}\frac{d}{dx}({x}^{3}) & =\lim_{h\to 0}\frac{{(x+h)}^{3}-{x}^{3}}{h} &  &  & \\ & =\lim_{h\to 0}\frac{{x}^{3}+3{x}^{2}h+3x{h}^{2}+{h}^{3}-{x}^{3}}{h} &  &  & \begin{matrix}\text{Notice that the first term in the expansion of}\\{(x+h)}^{3}\;\text{is}\;{x}^{3}\;\text{and the second term is}\;3{x}^{2}h.\;\text{All}\\\text{other terms contain powers of}\;h\;\text{that are two or}\\\text{greater.}\end{matrix}\\ & =\lim_{h\to 0}\frac{3{x}^{2}h+3x{h}^{2}+{h}^{3}}{h} &  &  & \begin{matrix}\text{In this step the}\;{x}^{3}\;\text{terms have been cancelled,}\\\text{leaving only terms containing}\;h.\end{matrix}\\ & =\lim_{h\to 0}\frac{h(3{x}^{2}+3xh+{h}^{2})}{h} &  &  & \text{Factor out the common factor of}\;h.\\ & =\lim_{h\to 0}(3{x}^{2}+3xh+{h}^{2}) &  &  & \begin{matrix}\text{After cancelling the common factor of}\;h,\text{the}\\\text{only term not containing}\;h\;\text{is}\;3{x}^{2}.\end{matrix}\\ & =3{x}^{2} &  &  & \text{Let}\;h\;\text{go to 0.}\end{matrix}$$

**Checkpoint 3.12.** Find $\frac{d}{dx}({x}^{4}).$

**Solution.** $4{x}^{3}$

**Hint.** Use ${(x+h)}^{4}={x}^{4}+4{x}^{3}h+6{x}^{2}{h}^{2}+4x{h}^{3}+{h}^{4}$ and follow the procedure outlined in the preceding example.

As we shall see, the procedure for finding the derivative of the general form $f(x)={x}^{n}$ is very similar. Although it is often unwise to draw general conclusions from specific examples, we note that when we differentiate $f(x)={x}^{3},$ the power on $x$ becomes the coefficient of ${x}^{2}$ in the derivative and the power on $x$ in the derivative decreases by 1. The following theorem states that the *power rule* holds for all positive integer powers of $x.$ We will eventually extend this result to negative integer powers. Later, we will see that this rule may also be extended first to rational powers of $x$ and then to arbitrary powers of $x.$ Be aware, however, that this rule does not apply to functions in which a constant is raised to a variable power, such as $f(x)={3}^{x}.$

> **The Power Rule.** Let $n$ be a positive integer. If $f(x)={x}^{n},$ then
> $${f}^{\prime }(x)=n{x}^{n-1}.$$
> Alternatively, we may express this rule as
> $$\frac{d}{dx}{x}^{n}=n{x}^{n-1}.$$

#### Proof

For $f(x)={x}^{n}$ where $n$ is a positive integer, we have

$${f}^{\prime }(x)=\lim_{h\to 0}\frac{{(x+h)}^{n}-{x}^{n}}{h}.$$

$$\text{Since}\;{(x+h)}^{n}={x}^{n}+n{x}^{n-1}h+(\begin{matrix}n\\2\end{matrix})\;{x}^{n-2}{h}^{2}+(\begin{matrix}n\\3\end{matrix})\;{x}^{n-3}{h}^{3}+\dots +nx{h}^{n-1}+{h}^{n},$$

we see that

$${(x+h)}^{n}-{x}^{n}=n{x}^{n-1}h+(\begin{matrix}n\\2\end{matrix})\;{x}^{n-2}{h}^{2}+(\begin{matrix}n\\3\end{matrix})\;{x}^{n-3}{h}^{3}+\dots +nx{h}^{n-1}+{h}^{n}.$$

Next, divide both sides by *h*:

$$\frac{{(x+h)}^{n}-{x}^{n}}{h}=\frac{n{x}^{n-1}h+(\begin{matrix}n\\2\end{matrix})\;{x}^{n-2}{h}^{2}+(\begin{matrix}n\\3\end{matrix})\;{x}^{n-3}{h}^{3}+\dots +nx{h}^{n-1}+{h}^{n}}{h}.$$

Thus,

$$\frac{{(x+h)}^{n}-{x}^{n}}{h}=n{x}^{n-1}+(\begin{matrix}n\\2\end{matrix})\;{x}^{n-2}h+(\begin{matrix}n\\3\end{matrix})\;{x}^{n-3}{h}^{2}+\dots +nx{h}^{n-2}+{h}^{n-1}.$$

Finally,

$$\begin{matrix}{f}^{\prime }(x) & =\lim_{h\to 0}(n{x}^{n-1}+(\begin{matrix}n\\2\end{matrix})\;{x}^{n-2}h+(\begin{matrix}n\\3\end{matrix})\;{x}^{n-3}{h}^{2}+\dots +nx{h}^{n-2}+{h}^{n-1})\\ & =n{x}^{n-1}.\end{matrix}$$

□

**Example 3.19.** *Applying the Power Rule.* Find the derivative of the function $f(x)={x}^{10}$ by applying the power rule.

**Solution.** Using the power rule with $n=10,$ we obtain

$$f\prime (x)=10{x}^{10-1}=10{x}^{9}.$$

**Checkpoint 3.13.** Find the derivative of $f(x)={x}^{7}.$

**Solution.** ${f}^{\prime }(x)=7{x}^{6}$

**Hint.** Use the power rule with $n=7.$

### The Sum, Difference, and Constant Multiple Rules

We find our next differentiation rules by looking at derivatives of sums, differences, and constant multiples of functions. Just as when we work with functions, there are rules that make it easier to find derivatives of functions that we add, subtract, or multiply by a constant. These rules are summarized in the following theorem.

> **Sum, Difference, and Constant Multiple Rules.** Let $f(x)$ and $g(x)$ be differentiable functions and $k$ be a constant. Then each of the following equations holds.
> *Sum Rule*. The derivative of the sum of a function $f$ and a function $g$ is the same as the sum of the derivative of $f$ and the derivative of $g.$
> $$\frac{d}{dx}(f(x)+g(x))=\frac{d}{dx}(f(x))+\frac{d}{dx}(g(x));$$
> that is,
> $$\text{for}\;j(x)=f(x)+g(x),{j}^{\prime }(x)={f}^{\prime }(x)+{g}^{\prime }(x).$$
> *Difference Rule*. The derivative of the difference of a function *f* and a function *g* is the same as the difference of the derivative of *f* and the derivative of $g\text{:}$
> $$\frac{d}{dx}(f(x)-g(x))=\frac{d}{dx}(f(x))-\frac{d}{dx}(g(x));$$
> that is,
> $$\text{for}\;j(x)=f(x)-g(x),{j}^{\prime }(x)={f}^{\prime }(x)-{g}^{\prime }(x).$$
> *Constant Multiple Rule*. The derivative of a constant *k* multiplied by a function *f* is the same as the constant multiplied by the derivative: $$
> $$\frac{d}{dx}(kf(x))=k\frac{d}{dx}(f(x));$$
> that is,
> $$\text{for}\;j(x)=kf(x),{j}^{\prime }(x)=k{f}^{\prime }(x).$$

#### Proof

We provide only the proof of the sum rule here. The rest follow in a similar manner.

For differentiable functions $f(x)$ and $g(x),$ we set $j(x)=f(x)+g(x).$ Using the limit definition of the derivative we have

$${j}^{\prime }(x)=\lim_{h\to 0}\frac{j(x+h)-j(x)}{h}.$$

By substituting $j(x+h)=f(x+h)+g(x+h)$ and $j(x)=f(x)+g(x),$ we obtain

$${j}^{\prime }(x)=\lim_{h\to 0}\frac{(f(x+h)+g(x+h))-(f(x)+g(x))}{h}.$$

Rearranging and regrouping the terms, we have

$${j}^{\prime }(x)=\lim_{h\to 0}(\frac{f(x+h)-f(x)}{h}+\frac{g(x+h)-g(x)}{h}).$$

We now apply the sum law for limits and the definition of the derivative to obtain

$${j}^{\prime }(x)=\lim_{h\to 0}(\frac{f(x+h)-f(x)}{h})+\lim_{h\to 0}(\frac{g(x+h)-g(x)}{h})={f}^{\prime }(x)+{g}^{\prime }(x).$$

□

**Example 3.20.** *Applying the Constant Multiple Rule.* Find the derivative of $g(x)=3{x}^{2}$ and compare it to the derivative of $f(x)={x}^{2}.$

**Solution.** We use the power rule directly:

$${g}^{\prime }(x)=\frac{d}{dx}(3{x}^{2})=3\frac{d}{dx}({x}^{2})=3(2x)=6x.$$

Since $f(x)={x}^{2}$ has derivative ${f}^{\prime }(x)=2x,$ we see that the derivative of $g(x)$ is 3 times the derivative of $f(x).$ This relationship is illustrated in Figure 3.17.

![The derivative of $g(x)$ is 3 times the derivative of $f(x).$](images/CNX_Calc_Figure_03_03_001.jpg)

**Example 3.21.** *Applying Basic Derivative Rules.* Find the derivative of $f(x)=2{x}^{5}+7.$

**Solution.** We begin by applying the rule for differentiating the sum of two functions, followed by the rules for differentiating constant multiples of functions and the rule for differentiating powers. To better understand the sequence in which the differentiation rules are applied, we use Leibniz notation throughout the solution:

$$\begin{matrix}{f}^{\prime }(x) & =\frac{d}{dx}(2{x}^{5}+7) &  &  & \\ & =\frac{d}{dx}(2{x}^{5})+\frac{d}{dx}(7) &  &  & \text{Apply the sum rule.}\\ & =2\frac{d}{dx}({x}^{5})+\frac{d}{dx}(7) &  &  & \text{Apply the constant multiple rule.}\\ & =2(5{x}^{4})+0 &  &  & \text{Apply the power rule and the constant rule.}\\ & =10{x}^{4}. &  &  & \text{Simplify.}\end{matrix}$$

**Checkpoint 3.14.** Find the derivative of $f(x)=2{x}^{3}-6{x}^{2}+3.$

**Solution.** ${f}^{\prime }(x)=6{x}^{2}-12x.$

**Hint.** Use the preceding example as a guide.

**Example 3.22.** *Finding the Equation of a Tangent Line.* Find an equation of the line tangent to the graph of $f(x)={x}^{2}-4x+6$ at $x=1.$

**Solution.** To find an equation of the tangent line, we need a point and a slope. To find the point, compute

$$f(1)={1}^{2}-4(1)+6=3.$$

This gives us the point $(1,3).$ Since the slope of the tangent line at 1 is ${f}^{\prime }(1),$ we must first find ${f}^{\prime }(x).$ Using the definition of a derivative, we have

$${f}^{\prime }(x)=2x-4$$

so the slope of the tangent line is ${f}^{\prime }(1)=-2.$ Using the point-slope formula, we see that the equation of the tangent line is

$$y-3=-2(x-1).$$

Putting the equation of the line in slope-intercept form, we obtain

$$y=-2x+5.$$

**Checkpoint 3.15.** Find an equation of the line tangent to the graph of $f(x)=3{x}^{2}-11$ at $x=2.$ Use the point-slope form.

**Solution.** $y=12x-23$

**Hint.** Use the preceding example as a guide.

### The Product Rule

Now that we have examined the basic rules, we can begin looking at some of the more advanced rules. The first one examines the derivative of the product of two functions. Although it might be tempting to assume that the derivative of the product is the product of the derivatives, similar to the sum and difference rules, the *product rule* does not follow this pattern. To see why we cannot use this pattern, consider the function $f(x)={x}^{2},$ whose derivative is ${f}^{\prime }(x)=2x$ and not $\frac{d}{dx}(x)\cdot  \frac{d}{dx}(x)=1\cdot  1=1.$

> **Product Rule.** Let $f(x)$ and $g(x)$ be differentiable functions. Then
> $$\frac{d}{dx}(f(x)g(x))=\frac{d}{dx}(f(x))\cdot  g(x)+\frac{d}{dx}(g(x))\cdot  f(x).$$
> That is,
> $$\text{if}\;j(x)=f(x)g(x),\text{then}\;{j}^{\prime }(x)={f}^{\prime }(x)g(x)+{g}^{\prime }(x)f(x).$$
> This means that the derivative of a product of two functions is the derivative of the first function times the second function plus the derivative of the second function times the first function.

#### Proof

We begin by assuming that $f(x)$ and $g(x)$ are differentiable functions. At a key point in this proof we need to use the fact that, since $g(x)$ is differentiable, it is also continuous. In particular, we use the fact that since $g(x)$ is continuous, $\lim_{h\to 0}g(x+h)=g(x).$

By applying the limit definition of the derivative to $j(x)=f(x)g(x),$ we obtain

$${j}^{\prime }(x)=\lim_{h\to 0}\frac{f(x+h)g(x+h)-f(x)g(x)}{h}.$$

By adding and subtracting $f(x)g(x+h)$ in the numerator, we have

$${j}^{\prime }(x)=\lim_{h\to 0}\frac{f(x+h)g(x+h)-f(x)g(x+h)+f(x)g(x+h)-f(x)g(x)}{h}.$$

After breaking apart this quotient and applying the sum law for limits, the derivative becomes

$${j}^{\prime }(x)=\lim_{h\to 0}(\frac{f(x+h)g(x+h)-f(x)g(x+h)}{h})+\lim_{h\to 0}(\frac{f(x)g(x+h)-f(x)g(x)}{h}).$$

Rearranging, we obtain

$${j}^{\prime }(x)=\lim_{h\to 0}(\frac{f(x+h)-f(x)}{h}\cdot  g(x+h))+\lim_{h\to 0}(\frac{g(x+h)-g(x)}{h}\cdot  f(x)).$$

By using the continuity of $g(x),$ the definition of the derivatives of $f(x)$ and $g(x),$ and applying the limit laws, we arrive at the product rule,

$${j}^{\prime }(x)={f}^{\prime }(x)g(x)+{g}^{\prime }(x)f(x).$$

□

**Example 3.23.** *Applying the Product Rule to Functions at a Point.* For $j(x)=f(x)g(x),$ use the product rule to find ${j}^{\prime }(2)$ if $f(2)=3,{f}^{\prime }(2)=-4,g(2)=1,$ and ${g}^{\prime }(2)=6.$

**Solution.** Since $j(x)=f(x)g(x),{j}^{\prime }(x)={f}^{\prime }(x)g(x)+{g}^{\prime }(x)f(x),$ and hence

$${j}^{\prime }(2)={f}^{\prime }(2)g(2)+{g}^{\prime }(2)f(2)=(-4)(1)+(6)(3)=14.$$

**Example 3.24.** *Applying the Product Rule to Binomials.* For $j(x)=({x}^{2}+2)(3{x}^{3}-5x),$ find ${j}^{\prime }(x)$ by applying the product rule. Check the result by first finding the product and then differentiating.

**Solution.** If we set $f(x)={x}^{2}+2$ and $g(x)=3{x}^{3}-5x,$ then ${f}^{\prime }(x)=2x$ and ${g}^{\prime }(x)=9{x}^{2}-5.$ Thus,

$${j}^{\prime }(x)={f}^{\prime }(x)g(x)+{g}^{\prime }(x)f(x)=(2x)(3{x}^{3}-5x)+(9{x}^{2}-5)({x}^{2}+2).$$

Simplifying, we have

$${j}^{\prime }(x)=15{x}^{4}+3{x}^{2}-10.$$

To check, we see that $j(x)=3{x}^{5}+{x}^{3}-10x$ and, consequently, ${j}^{\prime }(x)=15{x}^{4}+3{x}^{2}-10.$

**Checkpoint 3.16.** Use the product rule to obtain the derivative of $j(x)=2{x}^{5}(4{x}^{2}+x).$

**Solution.** ${j}^{\prime }(x)=10{x}^{4}(4{x}^{2}+x)+(8x+1)(2{x}^{5})=56{x}^{6}+12{x}^{5}.$

**Hint.** Set $f(x)=2{x}^{5}$ and $g(x)=4{x}^{2}+x$ and use the preceding example as a guide.

### The Quotient Rule

Having developed and practiced the product rule, we now consider differentiating quotients of functions. As we see in the following theorem, the derivative of the quotient is not the quotient of the derivatives; rather, it is the derivative of the function in the numerator times the function in the denominator minus the derivative of the function in the denominator times the function in the numerator, all divided by the square of the function in the denominator. In order to better grasp why we cannot simply take the quotient of the derivatives, keep in mind that

$$\frac{d}{dx}({x}^{2})=2x,\text{not}\;\frac{\frac{d}{dx}({x}^{3})}{\frac{d}{dx}(x)}=\frac{3{x}^{2}}{1}=3{x}^{2}.$$

> **The Quotient Rule.** Let $f(x)$ and $g(x)$ be differentiable functions. Then
> $$\frac{d}{dx}(\frac{f(x)}{g(x)})=\frac{\frac{d}{dx}(f(x))\cdot  g(x)-\frac{d}{dx}(g(x))\cdot  f(x)}{{(g(x))}^{2}}.$$
> That is,
> $$\text{if}\;j(x)=\frac{f(x)}{g(x)},\text{then}\;{j}^{\prime }(x)=\frac{{f}^{\prime }(x)g(x)-{g}^{\prime }(x)f(x)}{{(g(x))}^{2}}.$$

The proof of the *quotient rule* is very similar to the proof of the product rule, so it is omitted here. Instead, we apply this new rule for finding derivatives in the next example.

**Example 3.25.** *Applying the Quotient Rule.* Use the quotient rule to find the derivative of $k(x)=\frac{5{x}^{2}}{4x+3}.$

**Solution.** Let $f(x)=5{x}^{2}$ and $g(x)=4x+3.$ Thus, ${f}^{\prime }(x)=10x$ and ${g}^{\prime }(x)=4.$ Substituting into the quotient rule, we have

$${k}^{\prime }(x)=\frac{{f}^{\prime }(x)g(x)-{g}^{\prime }(x)f(x)}{{(g(x))}^{2}}=\frac{10x(4x+3)-4(5{x}^{2})}{{(4x+3)}^{2}}.$$

Simplifying, we obtain

$${k}^{\prime }(x)=\frac{20{x}^{2}+30x}{{(4x+3)}^{2}}.$$

**Checkpoint 3.17.** Find the derivative of $h(x)=\frac{3x+1}{4x-3}.$

**Solution.** ${k}^{\prime }(x)=-\frac{13}{{(4x-3)}^{2}}.$

**Hint.** Apply the quotient rule with $f(x)=3x+1$ and $g(x)=4x-3.$

It is now possible to use the quotient rule to extend the power rule to find derivatives of functions of the form ${x}^{k}$ where $k$ is a negative integer.

> **Extended Power Rule.** If $k$ is a negative integer, then
> $$\frac{d}{dx}({x}^{k})=k{x}^{k-1}.$$

#### Proof

If $k$ is a negative integer, we may set $n=-k,$ so that *n* is a positive integer with $k=-n.$ Since for each positive integer $n,{x}^{-n}=\frac{1}{{x}^{n}},$ we may now apply the quotient rule by setting $f(x)=1$ and $g(x)={x}^{n}.$ In this case, ${f}^{\prime }(x)=0$ and ${g}^{\prime }(x)=n{x}^{n-1}.$ Thus,

$$\frac{d}{dx}({x}^{-n})=\frac{0({x}^{n})-1(n{x}^{n-1})}{{({x}^{n})}^{2}}.$$

Simplifying, we see that

$$\frac{d}{dx}({x}^{-n})=\frac{-n{x}^{n-1}}{{x}^{2n}}=-n{x}^{(n-1)-2n}=-n{x}^{-n-1}.$$

Finally, observe that since $k=-n,$ by substituting we have

$$\frac{d}{dx}({x}^{k})=k{x}^{k-1}.$$

□

**Example 3.26.** *Using the Extended Power Rule.* Find $\frac{d}{dx}({x}^{-4}).$

**Solution.** By applying the extended power rule with $k=-4,$ we obtain

$$\frac{d}{dx}({x}^{-4})=-4{x}^{-4-1}=-4{x}^{-5}.$$

**Example 3.27.** *Using the Extended Power Rule and the Constant Multiple Rule.* Use the extended power rule and the constant multiple rule to find the derivative of $f(x)=\frac{6}{{x}^{2}}.$

**Solution.** It may seem tempting to use the quotient rule to find this derivative, and it would certainly not be incorrect to do so. However, it is far easier to differentiate this function by first rewriting it as $f(x)=6{x}^{-2}.$

$$\begin{matrix}{f}^{\prime }(x) & =\frac{d}{dx}(\frac{6}{{x}^{2}})=\frac{d}{dx}(6{x}^{-2}) &  &  & \text{Rewrite}\;\frac{6}{{x}^{2}}\;\text{as}\;6{x}^{-2}.\\ & =6\frac{d}{dx}({x}^{-2}) &  &  & \text{Apply the constant multiple rule.}\\ & =6(-2{x}^{-3}) &  &  & \text{Use the extended power rule to differentiate}\;{x}^{-2}.\\ & =-12{x}^{-3} &  &  & \text{Simplify.}\end{matrix}$$

**Checkpoint 3.18.** Find the derivative of $g(x)=\frac{1}{{x}^{7}}$ using the extended power rule.

**Solution.** ${g}^{\prime }(x)=-7{x}^{-8}.$

**Hint.** Rewrite $g(x)=\frac{1}{{x}^{7}}={x}^{-7}.$ Use the extended power rule with $k=-7.$

### Combining Differentiation Rules

As we have seen throughout the examples in this section, it seldom happens that we are called on to apply just one differentiation rule to find the derivative of a given function. At this point, by combining the differentiation rules, we may find the derivatives of any polynomial or rational function. Later on we will encounter more complex combinations of differentiation rules. A good rule of thumb to use when applying several rules is to apply the rules in reverse of the order in which we would evaluate the function.

**Example 3.28.** *Combining Differentiation Rules.* For $k(x)=3h(x)+{x}^{2}g(x),$ find ${k}^{\prime }(x).$

**Solution.** Finding this derivative requires the sum rule, the constant multiple rule, and the product rule.

$$\begin{matrix}{k}^{\prime }(x) & =\frac{d}{dx}(3h(x)+{x}^{2}g(x))=\frac{d}{dx}(3h(x))+\frac{d}{dx}({x}^{2}g(x)) &  &  & \text{Apply the sum rule.}\\ & =3\frac{d}{dx}(h(x))+(\frac{d}{dx}({x}^{2})g(x)+\frac{d}{dx}(g(x)){x}^{2}) &  &  & \begin{matrix}\text{Apply the constant multiple rule to}\\\text{differentiate}\;3h(x)\;\text{and the product}\\\text{rule to differentiate}\;{x}^{2}g(x).\end{matrix}\\ & =3{h}^{'}(x)+2xg(x)+{x}^{2}{g}^{'}(x) &  &  & \end{matrix}$$

**Example 3.29.** *Extending the Product Rule.* For $k(x)=f(x)g(x)h(x),$ express ${k}^{\prime }(x)$ in terms of $f(x),g(x),h(x),$ and their derivatives.

**Solution.** We can think of the function $k(x)$ as the product of the function $f(x)g(x)$ and the function $h(x).$ That is, $k(x)=(f(x)g(x))\cdot  h(x).$ Thus,

$$\begin{matrix}{k}^{\prime }(x) & =\frac{d}{dx}(f(x)g(x))\cdot  h(x)+\frac{d}{dx}(h(x))\cdot  (f(x)g(x)) &  &  & \begin{matrix}\text{Apply the product rule to the product}\\\text{of}\;f(x)g(x)\;\text{and}\;h(x).\end{matrix}\\ & =({f}^{\prime }(x)g(x)+{g}^{\prime }(x)f(x))h(x)+{h}^{\prime }(x)f(x)g(x) &  &  & \text{Apply the product rule to}\;f(x)g(x).\\ & ={f}^{\prime }(x)g(x)h(x)+f(x){g}^{\prime }(x)h(x)+f(x)g(x){h}^{\prime }(x). &  &  & \text{Simplify.}\end{matrix}$$

**Example 3.30.** *Combining the Quotient Rule and the Product Rule.* For $h(x)=\frac{2{x}^{3}k(x)}{3x+2},$ find ${h}^{\prime }(x).$

**Solution.** This procedure is typical for finding the derivative of a rational function.

$$\begin{matrix}{h}^{'}(x) & =\frac{\frac{d}{dx}(2{x}^{3}k(x))\cdot  (3x+2)-\frac{d}{dx}(3x+2)\cdot  (2{x}^{3}k(x))}{{(3x+2)}^{2}} &  &  & \text{Apply the quotient rule.} & \;\\ & =\frac{(6{x}^{2}k(x)+{k}^{'}(x)\cdot  2{x}^{3})(3x+2)-3(2{x}^{3}k(x))}{{(3x+2)}^{2}} &  &  & \begin{matrix}\text{Apply the product rule to find}\\\frac{d}{dx}(2{x}^{3}k(x)).\;\text{Use}\;\frac{d}{dx}(3x+2)=3.\end{matrix} & \;\\ & =\frac{-6{x}^{3}k(x)+18{x}^{3}k(x)+12{x}^{2}k(x)+6{x}^{4}{k}^{'}(x)+4{x}^{3}{k}^{'}(x)}{{(3x+2)}^{2}} &  &  & \text{Simplify.} & \;\\ & =\frac{12k\left( x \right)\left( {x}^{3}+{x}^{2} \right)+2k'\left( x \right)\left( 3{x}^{4}+2{x}^{3} \right)}{{\left( 3x+2 \right)}^{2}} & \; & \; & \; & \;\end{matrix}$$

**Checkpoint 3.19.** Find $\frac{d}{dx}(3f(x)-2g(x)).$

**Solution.** $3{f}^{\prime }(x)-2{g}^{\prime }(x).$

**Hint.** Apply the difference rule and the constant multiple rule.

**Example 3.31.** *Determining Where a Function Has a Horizontal Tangent.* Determine the values of $x$ for which $f(x)={x}^{3}-7{x}^{2}+8x+1$ has a horizontal tangent line.

**Solution.** To find the values of $x$ for which $f(x)$ has a horizontal tangent line, we must solve ${f}^{\prime }(x)=0.$ Since

$${f}^{\prime }(x)=3{x}^{2}-14x+8=(3x-2)(x-4),$$

we must solve $(3x-2)(x-4)=0.$ Thus we see that the function has horizontal tangent lines at $x=\frac{2}{3}$ and $x=4$ as shown in the following graph.

![This function has horizontal tangent lines at *x* = 2/3 and *x* = 4.](images/CNX_Calc_Figure_03_03_002.jpg)

**Example 3.32.** *Finding a Velocity.* The position of an object on a coordinate axis at time $t$ is given by $s(t)=\frac{t}{{t}^{2}+1}.$ What is the initial velocity of the object?

**Solution.** Since the initial velocity is $v(0)={s}^{\prime }(0),$ begin by finding ${s}^{\prime }(t)$ by applying the quotient rule:

$${s}^{\prime }(t)=\frac{1({t}^{2}+1)-2t(t)}{{({t}^{2}+1)}^{2}}=\frac{1-{t}^{2}}{{({t}^{2}+1)}^{2}}.$$

After evaluating, we see that $v(0)=1.$

**Checkpoint 3.20.** Find the values of $x$ for which the graph of $f(x)=4{x}^{2}-3x+2$ has a tangent line parallel to the line $y=2x+3.$

**Solution.** $\frac{5}{8}$

**Hint.** Solve ${f}^{\prime }(x)=2.$

> **Formula One Grandstands.** Formula One car races can be very exciting to watch and attract a lot of spectators. Formula One track designers have to ensure sufficient grandstand space is available around the track to accommodate these viewers. However, car racing can be dangerous, and safety considerations are paramount. The grandstands must be placed where spectators will not be in danger should a driver lose control of a car (Figure 3.19).
> ![The grandstand next to a straightaway of the Circuit de Barcelona-Catalunya race track, located where the spectators are not in danger.](images/CNX_Calc_Figure_03_03_003.jpg)
> Safety is especially a concern on turns. If a driver does not slow down enough before entering the turn, the car may slide off the racetrack. Normally, this just results in a wider turn, which slows the driver down. But if the driver loses control completely, the car may fly off the track entirely, on a path tangent to the curve of the racetrack.
> Suppose you are designing a new Formula One track. One section of the track can be modeled by the function $f(x)={x}^{3}+3{x}^{2}+x$ (Figure 3.20). The current plan calls for grandstands to be built along the first straightaway and around a portion of the first curve. The plans call for the front corner of the grandstand to be located at the point $(-1.9,2.8).$ We want to determine whether this location puts the spectators in danger if a driver loses control of the car.
> ![(a) One section of the racetrack can be modeled by the function $f(x)={x}^{3}+3{x}^{2}+x.$ (b) The front corner of the grandstand is located at $(-1.9,2.8).$](images/CNX_Calc_Figure_03_03_004.jpg)
> 1. Physicists have determined that drivers are most likely to lose control of their cars as they are coming into a turn, at the point where the slope of the tangent line is 1. Find the $(x,y)$ coordinates of this point near the turn.
> 2. Find an equation of the tangent line to the curve at this point.
> 3. To determine whether the spectators are in danger in this scenario, find the *x*-coordinate of the point where the tangent line crosses the line $y=2.8.$ Is this point safely to the right of the grandstand? Or are the spectators in danger?
> 4. What if a driver loses control earlier than the physicists project? Suppose a driver loses control at the point $(-2.5,0.625).$ What is the slope of the tangent line at this point?
> 5. If a driver loses control as described in part 4, are the spectators safe?
> 6. Should you proceed with the current design for the grandstand, or should the grandstands be moved?

### Key Concepts

- The derivative of a constant function is zero.
- The derivative of a power function is a function in which the power on $x$ becomes the coefficient of the term and the power on $x$ in the derivative decreases by 1.
- The derivative of a constant *c* multiplied by a function *f* is the same as the constant multiplied by the derivative.
- The derivative of the sum of a function *f* and a function *g* is the same as the sum of the derivative of *f* and the derivative of *g.*
- The derivative of the difference of a function *f* and a function *g* is the same as the difference of the derivative of *f* and the derivative of *g.*
- The derivative of a product of two functions is the derivative of the first function times the second function plus the derivative of the second function times the first function.
- The derivative of the quotient of two functions is the derivative of the first function times the second function minus the derivative of the second function times the first function, all divided by the square of the second function.
- We used the limit definition of the derivative to develop formulas that allow us to find derivatives without resorting to the definition of the derivative. These formulas can be used singly or in combination with each other.

### Exercises

For the following exercises, find ${f}^{\prime }(x)$ for each function.

**1.** $f(x)={x}^{7}+10$

**2.** $f(x)=5{x}^{3}-x+1$

**Solution.** ${f}^{\prime }(x)=15{x}^{2}-1$

**3.** $f(x)=4{x}^{2}-7x$

**4.** $f(x)=8{x}^{4}+9{x}^{2}-1$

**Solution.** ${f}^{\prime }(x)=32{x}^{3}+18x$

**5.** $f(x)={x}^{4}+\frac{2}{x}$

**6.** $f(x)=3x(18{x}^{4}+\frac{13}{x+1})$

**Solution.** ${f}^{\prime }(x)=270{x}^{4}+\frac{39}{{(x+1)}^{2}}$

**7.** $f(x)=(x+2)(2{x}^{2}-3)$

**8.** $f(x)={x}^{2}(\frac{2}{{x}^{2}}+\frac{5}{{x}^{3}})$

**Solution.** ${f}^{\prime }(x)=\frac{-5}{{x}^{2}}$

**9.** $f(x)=\frac{{x}^{3}+2{x}^{2}-4}{3}$

**10.** $f(x)=\frac{4{x}^{3}-2x+1}{{x}^{2}}$

**Solution.** ${f}^{\prime }(x)=\frac{4{x}^{4}+2{x}^{2}-2x}{{x}^{4}}$

**11.** $f(x)=\frac{{x}^{2}+4}{{x}^{2}-4}$

**12.** $f(x)=\frac{x+9}{{x}^{2}-7x+1}$

**Solution.** ${f}^{\prime }(x)=\frac{-{x}^{2}-18x+64}{{({x}^{2}-7x+1)}^{2}}$

For the following exercises, find an equation of the tangent line $T(x)$ to the graph of the given function at the indicated point. Use a graphing calculator to graph the function and the tangent line.

**13.** **[T]** $y=3{x}^{2}+4x+1$ at $(0,1)$

**14.** **[T]** $y=\frac{2}{{x}^{2}}+1$ at $(1,3)$

**Solution.**

![The graph y is a slightly curving line with y intercept at 1. The line T(x) is straight with y intercept 3 and slope 1/2.](images/CNX_Calc_Figure_03_03_202.jpg)

$T(x)=-4x+7$

**15.** **[T]** $y=\frac{2x}{x-1}$ at $(-1,1)$

**16.** **[T]** $y=\frac{2}{x}-\frac{3}{{x}^{2}}$ at $(1,-1)$

**Solution.**

![The graph y is a two crescents with the crescent in the third quadrant sloping gently from (−3, −1) to (−1, −5) and the other crescent sloping more sharply from (0.8, −5) to (3, 0.2). The straight line T(x) is drawn through (0, −5) with slope 4.](images/CNX_Calc_Figure_03_03_204.jpg)

$T(x)=4x-5$

For the following exercises, assume that $f(x)$ and $g(x)$ are both differentiable functions for all $x.$ Find the derivative of each of the functions $h(x).$

**17.** $h(x)=4f(x)+\frac{g(x)}{7}$

**18.** $h(x)={x}^{3}f(x)$

**Solution.** ${h}^{\prime }(x)=3{x}^{2}f(x)+{x}^{3}{f}^{\prime }(x)$

**19.** $h(x)=\frac{f(x)g(x)}{2}$

**20.** $h(x)=\frac{3f(x)}{g(x)+2}$

**Solution.** ${h}^{\prime }(x)=\frac{3{f}^{\prime }(x)(g(x)+2)-3f(x){g}^{\prime }(x)}{{(g(x)+2)}^{2}}$

For the following exercises, assume that $f(x)$ and $g(x)$ are both differentiable functions with values as given in the following table. Use the following table to calculate the following derivatives.

|  |  |  |  |  |
|---|---|---|---|---|
| **$x$** | $1$ | $2$ | $3$ | $4$ |
| **$f(x)$** | $3$ | $5$ | $-2$ | $0$ |
| **$g(x)$** | $2$ | $3$ | $-4$ | $6$ |
| **${f}^{\prime }(x)$** | $-1$ | $7$ | $8$ | $-3$ |
| **${g}^{\prime }(x)$** | $4$ | $1$ | $2$ | $9$ |

**21.** Find ${h}^{\prime }(1)$ if $h(x)=xf(x)+4g(x).$

**22.** Find ${h}^{\prime }(2)$ if $h(x)=\frac{f(x)}{g(x)}.$

**Solution.** $\frac{16}{9}$

**23.** Find ${h}^{\prime }(3)$ if $h(x)=2x+f(x)g(x).$

**24.** Find ${h}^{\prime }(4)$ if $h(x)=\frac{1}{x}+\frac{g(x)}{f(x)}.$

**Solution.** Undefined

For the following exercises, use the following figure to find the indicated derivatives, if they exist.

![Two functions are graphed: f(x) and g(x). The function f(x) starts at (−1, 5) and decreases linearly to (3, 1) at which point it increases linearly to (5, 3). The function g(x) starts at the origin, increases linearly to (2.5, 2.5), and then remains constant at y = 2.5.](images/CNX_Calc_Figure_03_03_205.jpg)

**25.** Let $h(x)=f(x)+g(x).$ Find

1. ${h}^{\prime }(1),$
2. ${h}^{\prime }(3),$ and
3. ${h}^{\prime }(4).$

**26.** Let $h(x)=f(x)g(x).$ Find

1. ${h}^{\prime }(1),$
2. ${h}^{\prime }(3),$ and
3. ${h}^{\prime }(4).$

**Solution.** a. $2,$ b. does not exist, c. $2.5$

**27.** Let $h(x)=\frac{f(x)}{g(x)}.$ Find

1. ${h}^{\prime }(1),$
2. ${h}^{\prime }(3),$ and
3. ${h}^{\prime }(4).$

For the following exercises,

1. evaluate ${f}^{\prime }(a),$ and
2. graph the function $f(x)$ and the tangent line at $x=a.$

**28.** **[T]** $f(x)=2{x}^{3}+3x-{x}^{2},a=2$

**Solution.** a. 23, b. $y=23x-28$

![The graph is a slightly deformed cubic function passing through the origin. The tangent line is drawn through (0, −28) with slope 23.](images/CNX_Calc_Figure_03_03_206.jpg)

**29.** **[T]** $f(x)=\frac{1}{x}-{x}^{2},a=1$

**30.** **[T]** $f(x)={x}^{2}-{x}^{12}+3x+2,a=0$

**Solution.** a. 3, b. $y=3x+2$

![The graph starts in the third quadrant, increases quickly and passes through the x axis near −0.9, then increases at a lower rate, passes through (0, 2), increases to (1, 5), and then decreases quickly and passes through the x axis near 1.2.](images/CNX_Calc_Figure_03_03_208.jpg)

**31.** **[T]** $f(x)=\frac{1}{x}-{x}^{2},a=-1$

**32.** Find an equation of the tangent line to the graph of $f(x)=2{x}^{3}+4{x}^{2}-5x-3$ at $x=-1.$

**Solution.** $y=-7x-3$

**33.** Find an equation of the tangent line to the graph of $f(x)={x}^{2}+\frac{4}{x}-10$ at $x=8.$

**34.** Find an equation of the tangent line to the graph of $f(x)=(3x-{x}^{2})(3-x-{x}^{2})$ at $x=1.$

**Solution.** $y=-5x+7$

**35.** Find the point on the graph of $f(x)={x}^{3}$ such that the tangent line at that point has an $x$ intercept of 6.

**36.** Find an equation of the line passing through the point $P(3,3)$ and tangent to the graph of $f(x)=\frac{6}{x-1}.$

**Solution.** $y=-\frac{3}{2}x+\frac{15}{2}$

**37.** Determine all points on the graph of $f(x)={x}^{3}+{x}^{2}-x-1$ for which

1. the tangent line is horizontal
2. the tangent line has a slope of $-1.$

**38.** Find a quadratic polynomial such that $f(1)=5,{f}^{\prime }(1)=3$ and ${f}^{\prime\prime }(1)=-6.$

**Solution.** $y=-3{x}^{2}+9x-1$

**39.** A car driving along a freeway with traffic has traveled $s(t)={t}^{3}-6{t}^{2}+9t$ meters in $t$ seconds.

1. Determine the time in seconds when the velocity of the car is 0.
2. Determine the acceleration of the car when the velocity is 0.

**40.** **[T]** A herring swimming along a straight line has traveled $s(t)=\frac{{t}^{2}}{{t}^{2}+2}$ feet in $t$ seconds.

Determine the velocity of the herring when it has traveled 3 seconds.

**Solution.** $\frac{12}{121}$ or 0.0992 ft/s

**41.** The population in millions of arctic flounder in the Atlantic Ocean is modeled by the function $P(t)=\frac{8t+3}{0.2{t}^{2}+1},$ where $t$ is measured in years.

1. Determine the initial flounder population.
2. Determine ${P}^{\prime }(10)$ and briefly interpret the result.

**42.** **[T]** The concentration of antibiotic in the bloodstream $t$ hours after being injected is given by the function $C(t)=\frac{2{t}^{2}+t}{{t}^{3}+50},$ where $C$ is measured in milligrams per liter of blood.

1. Find the rate of change of $C(t).$
2. Determine the rate of change for $t=8,12,24,$ and $36.$
3. Briefly describe what seems to be occurring as the number of hours increases.

**Solution.** a. $\frac{-2{t}^{4}-2{t}^{3}+200t+50}{{({t}^{3}+50)}^{2}}$ b. $-0.02395$ mg/L-hr, −0.01344 mg/L-hr, −0.003566 mg/L-hr, −0.001579 mg/L-hr c. The rate at which the concentration of drug in the bloodstream decreases is slowing to 0 as time increases.

**43.** A book publisher has a cost function given by $C(x)=\frac{{x}^{3}+2x+3}{{x}^{2}},$ where *x* is the number of copies of a book in thousands and *C* is the cost, per book, measured in dollars. Evaluate ${C}^{\prime }(2)$ and explain its meaning.

**44.** **[T]** According to Newton’s law of universal gravitation, the force $F$ between two bodies of constant mass ${m}_{1}$ and ${m}_{2}$ is given by the formula $F=\frac{G{m}_{1}{m}_{2}}{{d}^{2}},$ where $G$ is the gravitational constant and $d$ is the distance between the bodies.

1. Suppose that $G,{m}_{1},\text{and}\;{m}_{2}$ are constants. Find the rate of change of force $F$ with respect to distance $d.$
2. Find the rate of change of force $F$ with gravitational constant $G=6.67\;\times \;{10}^{-11}$ ${\text{Nm}}^{2}\text{/}{\text{kg}}^{2},$ on two bodies 10 meters apart, each with a mass of 1000 kilograms.

**Solution.** a. $F\prime (d)=\frac{-2G{m}_{1}{m}_{2}}{{d}^{3}}$ b. $-1.33\;\times \;{10}^{-7}$ N/m

### Key Terms

- **constant multiple rule** — the derivative of a constant *c* multiplied by a function *f* is the same as the constant multiplied by the derivative: $\frac{d}{dx}(cf(x))=c{f}^{\prime }(x)$
- **constant rule** — the derivative of a constant function is zero: $\frac{d}{dx}(c)=0,$ where *c* is a constant
- **difference rule** — the derivative of the difference of a function *f* and a function *g* is the same as the difference of the derivative of *f* and the derivative of *g*: $\frac{d}{dx}(f(x)-g(x))={f}^{\prime }(x)-{g}^{\prime }(x)$
- **power rule** — the derivative of a power function is a function in which the power on $x$ becomes the coefficient of the term and the power on $x$ in the derivative decreases by 1: If $n$ is an integer, then $\frac{d}{dx}{x}^{n}=n{x}^{n-1}$
- **product rule** — the derivative of a product of two functions is the derivative of the first function times the second function plus the derivative of the second function times the first function: $\frac{d}{dx}(f(x)g(x))={f}^{\prime }(x)g(x)+{g}^{\prime }(x)f(x)$
- **quotient rule** — the derivative of the quotient of two functions is the derivative of the first function times the second function minus the derivative of the second function times the first function, all divided by the square of the second function: $\frac{d}{dx}(\frac{f(x)}{g(x)})=\frac{{f}^{\prime }(x)g(x)-{g}^{\prime }(x)f(x)}{{(g(x))}^{2}}$
- **sum rule** — the derivative of the sum of a function *f* and a function *g* is the same as the sum of the derivative of *f* and the derivative of *g*: $\frac{d}{dx}(f(x)+g(x))={f}^{\prime }(x)+{g}^{\prime }(x)$


## 3.4. Derivatives as Rates of Change


**Learning Objectives.**

- Determine a new value of a quantity from the old value and the amount of change.
- Calculate the average rate of change and explain how it differs from the instantaneous rate of change.
- Apply rates of change to displacement, velocity, and acceleration of an object moving along a straight line.
- Predict the future population from the present value and the population growth rate.
- Use derivatives to calculate marginal cost and revenue in a business situation.

In this section we look at some applications of the derivative by focusing on the interpretation of the derivative as the rate of change of a function. These applications include *acceleration* and velocity in physics, *population growth rates* in biology, and marginal functions in economics.

### Amount of Change Formula

One application for derivatives is to estimate an unknown value of a function at a point by using a known value of a function at some given point together with its rate of change at the given point. If $f(x)$ is a function defined on an interval $[a,a+h],$ then the *amount of change* of $f(x)$ over the interval is the change in the $y$ values of the function over that interval and is given by

$$f(a+h)-f(a).$$

The *average rate of change* of the function $f$ over that same interval is the ratio of the amount of change over that interval to the corresponding change in the $x$ values. It is given by

$$\frac{f(a+h)-f(a)}{h}.$$

As we already know, the instantaneous rate of change of $f(x)$ at $a$ is its derivative

$${f}^{\prime }(a)=\lim_{h\to 0}\frac{f(a+h)-f(a)}{h}.$$

For small enough values of $h,{f}^{\prime }(a)\approx \frac{f(a+h)-f(a)}{h}.$ We can then solve for $f(a+h)$ to get the amount of change formula:

$$f(a+h)\approx f(a)+{f}^{\prime }(a)h.$$

We can use this formula if we know only $f(a)$ and ${f}^{\prime }(a)$ and wish to estimate the value of $f(a+h).$ For example, we may use the current population of a city and the rate at which it is growing to estimate its population in the near future. As we can see in Figure 3.21, we are approximating $f(a+h)$ by the $y$ coordinate at $a+h$ on the line tangent to $f(x)$ at $x=a.$ Observe that the accuracy of this estimate depends on the value of $h$ as well as the value of ${f}^{\prime }(a).$

![The new value of a changed quantity equals the original value plus the rate of change times the interval of change: $f(a+h)\approx f(a)+{f}^{\prime }(a)h.$](images/CNX_Calc_Figure_03_04_001.jpg)

> Here is an interesting [demonstration](http://www.openstax.org/l/20_chainrule) of rate of change.

**Example 3.33.** *Estimating the Value of a Function.* If $f(3)=2$ and ${f}^{\prime }(3)=5,$ estimate $f(3.2).$

**Solution.** Begin by finding $h.$ We have $h=3.2-3=0.2.$ Thus,

$$f(3.2)=f(3+0.2)\approx f(3)+(0.2){f}^{\prime }(3)=2+0.2(5)=3.$$

**Checkpoint 3.21.** Given $f(10)=-5$ and ${f}^{\prime }(10)=6,$ estimate $f(10.1).$

**Solution.** $-4.4$

**Hint.** Use the same process as in the preceding example.

### Motion along a Line

Another use for the derivative is to analyze motion along a line. We have described velocity as the rate of change of position. If we take the derivative of the velocity, we can find the acceleration, or the rate of change of velocity. It is also important to introduce the idea of *speed*, which is the magnitude of velocity. Thus, we can state the following mathematical definitions.

> **Definition.** Let $s(t)$ be a function giving the position of an object at time $t.$
> The velocity of the object at time $t$ is given by $v(t)={s}^{\prime }(t).$
> The speed of the object at time $t$ is given by $|v(t)|.$
> The acceleration of the object at $t$ is given by $a(t)={v}^{\prime }(t)={s}^{\prime\prime }(t).$

**Example 3.34.** *Comparing Instantaneous Velocity and Average Velocity.* A ball is dropped from a height of 64 feet. Its height above ground (in feet) $t$ seconds later is given by $s(t)=-16{t}^{2}+64.$

![On the Cartesian coordinate plane, the function s(t) = −16t2 + 64 is graphed. This function starts at (0, 64) and decreases to (0, 2).](images/CNX_Calc_Figure_03_04_002.jpg)

1. What is the instantaneous velocity of the ball when it hits the ground?
2. What is the average velocity during its fall?

**Solution.** The first thing to do is determine how long it takes the ball to reach the ground. To do this, set $s(t)=0.$ Solving $-16{t}^{2}+64=0,$ we get $t=2,$ so it take 2 seconds for the ball to reach the ground.

1. The instantaneous velocity of the ball as it strikes the ground is $v(2).$ Since $v(t)={s}^{\prime }(t)=-32t,$ we obtain $v(t)=-64\;\text{ft/s}.$
2. The average velocity of the ball during its fall is
  $${v}_{ave}=\frac{s(2)-s(0)}{2-0}=\frac{0-64}{2}=-32\;\text{ft/s}.$$

**Example 3.35.** *Interpreting the Relationship between $v(t)$ and $a(t)$.* A particle moves along a coordinate axis in the positive direction to the right. Its position at time $t$ is given by $s(t)={t}^{3}-4t+2.$ Find $v(1)$ and $a(1)$ and use these values to answer the following questions.

1. Is the particle moving from left to right or from right to left at time $t=1?$
2. Is the particle speeding up or slowing down at time $t=1?$

**Solution.** Begin by finding $v(t)$ and $a(t).$

$v(t)={s}^{\prime }(t)=3{t}^{2}-4$

  and $a(t)={v}^{\prime }(t)={s}^{\prime\prime }(t)=6t.$

Evaluating these functions at $t=1,$ we obtain $v(1)=-1$ and $a(1)=6.$

1. Because $v(1)<0,$ the particle is moving from right to left.
2. Because $v(1)<0$ and $a(1)>0,$ velocity and acceleration are acting in opposite directions. In other words, the particle is being accelerated in the direction opposite the direction in which it is traveling, causing $|v(t)|$ to decrease. The particle is slowing down.

**Example 3.36.** *Position and Velocity.* The position of a particle moving along a coordinate axis is given by $s(t)={t}^{3}-9{t}^{2}+24t+4,t\ge 0.$

1. Find $v(t).$
2. At what time(s) is the particle at rest?
3. On what time intervals is the particle moving from left to right? From right to left?
4. Use the information obtained to sketch the path of the particle along a coordinate axis.

**Solution.** 1. The velocity is the derivative of the position function:
  $$v(t)={s}^{\prime }(t)=3{t}^{2}-18t+24.$$
2. The particle is at rest when $v(t)=0,$ so set $3{t}^{2}-18t+24=0.$ Factoring the left-hand side of the equation produces $3(t-2)(t-4)=0.$ Solving, we find that the particle is at rest at $t=2$ and $t=4.$
3. The particle is moving from left to right when $v(t)>0$ and from right to left when $v(t)<0.$ Figure 3.22 gives the analysis of the sign of $v(t)$ for $t\ge 0,$ but it does not represent the axis along which the particle is moving.
  images/CNX_Calc_Figure_03_04_003.jpg
  Since $3{t}^{2}-18t+24>0$ on $[0,2)\cup (4,\text{+}\infty ),$ the particle is moving from left to right on these intervals. 
  Since $3{t}^{2}-18t+24<0$ on $(2,4),$ the particle is moving from right to left on this interval.
4. Before we can sketch the graph of the particle, we need to know its position at the time it starts moving $(t=0)$ and at the times that it changes direction $(t=2,4).$ We have $s(0)=4,s(2)=24,$ and $s(4)=20.$ This means that the particle begins on the coordinate axis at 4 and changes direction at 24 and 20 on the coordinate axis. The path of the particle is shown on a coordinate axis in Figure 3.23.
  images/CNX_Calc_Figure_03_04_005.jpg

**Checkpoint 3.22.** A particle moves along a coordinate axis. Its position at time $t$ is given by $s(t)={t}^{2}-5t+1.$ Is the particle moving from right to left or from left to right at time $t=3?$

**Solution.** left to right

**Hint.** Find $v(3)$ and look at the sign.

### Population Change

In addition to analyzing velocity, speed, acceleration, and position, we can use derivatives to analyze various types of populations, including those as diverse as bacteria colonies and cities. We can use a current population, together with a growth rate, to estimate the size of a population in the future. The population growth rate is the rate of change of a population and consequently can be represented by the derivative of the size of the population.

> **Definition.** If $P(t)$ is the number of entities present in a population, then the population growth rate of $P(t)$ is defined to be ${P}^{\prime }(t).$

**Example 3.37.** *Estimating a Population.* The population of a city is tripling every 5 years. If its current population is 10,000, what will be its approximate population 2 years from now?

**Solution.** Let $P(t)$ be the population (in thousands) $t$ years from now. Thus, we know that $P(0)=10$ and based on the information, we anticipate $P(5)=30.$ Now estimate ${P}^{\prime }(0),$ the current growth rate, using

$${P}^{\prime }(0)\approx \frac{P(5)-P(0)}{5-0}=\frac{30-10}{5}=4.$$

By applying Section 3.4 to $P(t),$ we can estimate the population 2 years from now by writing

$$P(2)\approx P(0)+(2){P}^{\prime }(0)\approx 10+2(4)=18;$$

thus, in 2 years the population will be 18,000.

**Checkpoint 3.23.** The current population of a mosquito colony is known to be 3,000; that is, $P(0)=3,000.$ If ${P}^{\prime }(0)=100,$ estimate the size of the population in 3 days, where $t$ is measured in days.

**Solution.** 3,300

**Hint.** Use $P(3)\approx P(0)+3{P}^{\prime }(0).$

### Changes in Cost and Revenue

In addition to analyzing motion along a line and population growth, derivatives are useful in analyzing changes in cost, revenue, and profit. The concept of a marginal function is common in the fields of business and economics and implies the use of derivatives. The marginal cost is the derivative of the cost function. The marginal revenue is the derivative of the revenue function. The marginal profit is the derivative of the profit function, which is based on the cost function and the revenue function.

> **Definition.** If $C(x)$ is the cost of producing *x* items, then the *marginal cost* $MC(x)$ is $MC(x)={C}^{\prime }(x).$
> If $R(x)$ is the revenue obtained from selling $x$ items, then the marginal revenue $MR(x)$ is $MR(x)={R}^{\prime }(x).$
> If $P(x)=R(x)-C(x)$ is the profit obtained from selling *x* items, then the *marginal profit* $MP(x)$ is defined to be $MP(x)={P}^{\prime }(x)=MR(x)-MC(x)={R}^{\prime }(x)-{C}^{\prime }(x).$

We can roughly approximate

$$MC(x)={C}^{\prime }(x)=\lim_{h\to 0}\frac{C(x+h)-C(x)}{h}$$

by choosing an appropriate value for $h.$ Since *x* represents objects, a reasonable and small value for $h$ is 1. Thus, by substituting $h=1,$ we get the approximation $MC(x)={C}^{\prime }(x)\approx C(x+1)-C(x).$ Consequently, ${C}^{\prime }(x)$ for a given value of $x$ can be thought of as the change in cost associated with producing one additional item. In a similar way, $MR(x)={R}^{\prime }(x)$ approximates the revenue obtained by selling one additional item, and $MP(x)={P}^{\prime }(x)$ approximates the profit obtained by producing and selling one additional item.

**Example 3.38.** *Applying Marginal Revenue.* Assume that the number of barbeque dinners that can be sold, $x,$ can be related to the price charged, $p,$ by the equation $p(x)=9-0.03x,0\le x\le 300.$

In this case, the revenue in dollars obtained by selling $x$ barbeque dinners is given by

$$R(x)=xp(x)=x(9-0.03x)=-0.03{x}^{2}+9x\;\text{for}\;0\le x\le 300.$$

Use the marginal revenue function to estimate the revenue obtained from selling the 101st barbeque dinner. Compare this to the actual revenue obtained from the sale of this dinner.

**Solution.** First, find the marginal revenue function: $MR(x)={R}^{\prime }(x)=-0.06x+9.$

Next, use ${R}^{\prime }(100)$ to approximate $R(101)-R(100),$ the revenue obtained from the sale of the 101st dinner. Since ${R}^{\prime }(100)=3,$ the revenue obtained from the sale of the 101st dinner is approximately `$`3.

The actual revenue obtained from the sale of the 101st dinner is

\[R(101)-R(100)=602.97-600=2.97,\text{or}\;\]
`$`\(2.97.\)

The marginal revenue is a fairly good estimate in this case and has the advantage of being easy to compute.

**Checkpoint 3.24.** Suppose that the profit obtained from the sale of $x$ fish-fry dinners is given by $P(x)=-0.03{x}^{2}+8x-50.$ Use the marginal profit function to estimate the profit from the sale of the 101st fish-fry dinner.

**Solution.** `$`2

**Hint.** Use ${P}^{\prime }(100)$ to approximate $P(101)-P(100).$

### Key Concepts

- Using $f(a+h)\approx f(a)+{f}^{\prime }(a)h,$ it is possible to estimate $f(a+h)$ given ${f}^{\prime }(a)$ and $f(a).$
- The rate of change of position is velocity, and the rate of change of velocity is acceleration. Speed is the absolute value, or magnitude, of velocity.
- The population growth rate and the present population can be used to predict the size of a future population.
- Marginal cost, marginal revenue, and marginal profit functions can be used to predict, respectively, the cost of producing one more item, the revenue obtained by selling one more item, and the profit obtained by producing and selling one more item.

### Exercises

For the following exercises, the given functions represent the position of a particle traveling along a horizontal line; $t\ge 0$.

1. Find the velocity and acceleration functions.
2. Determine the time intervals when the object is slowing down or speeding up.

**1.** $s(t)=2{t}^{3}-3{t}^{2}-12t+8$

**2.** $s(t)=2{t}^{3}-15{t}^{2}+36t-10$

**Solution.** a. $v(t)=6{t}^{2}-30t+36,a(t)=12t-30;$ b. speeds up $(2,2.5)\cup (3,\infty ),$ slows down $(0,2)\cup (2.5,3)$

**3.** $s(t)=\frac{t}{1+{t}^{2}}$

**4.** A model rocket is fired vertically upward from the ground. The distance $s$ in feet that the rocket travels from the ground after $t$ seconds is given by $s(t)=-16{t}^{2}+560t.$

1. Find the velocity of the rocket 3 seconds after being fired.
2. Find the acceleration of the rocket 3 seconds after being fired.

**Solution.** a. $464{\;\text{ft/s}}^{2}$ b. $-32{\;\text{ft/s}}^{2}$

**5.** A ball is thrown downward with a speed of 8 ft/s from the top of a 64-foot-tall building. After *t* seconds, its height above the ground is given by $s(t)=-16{t}^{2}-8t+64.$

1. Determine how long it takes for the ball to hit the ground.
2. Determine the velocity of the ball when it hits the ground.

**6.** The position function $s(t)={t}^{2}-3t-4$ represents the position of the back of a car backing out of a driveway and then driving in a straight line, where $s$ is in feet and $t$ is in seconds. In this case, $s(t)=0$ represents the time at which the back of the car is at the garage door, so $s(0)=-4$ is the starting position of the car, 4 feet inside the garage.

1. Determine the velocity of the car when $s(t)=0.$
2. Determine the velocity of the car when $s(t)=14.$

**Solution.** a. 5 ft/s b. 9 ft/s

**7.** The position of a hummingbird flying along a straight line in $t$ seconds is given by $s(t)=3{t}^{3}-7t$ meters.

1. Determine the velocity of the bird at $t=1$ sec.
2. Determine the acceleration of the bird at $t=1$ sec.
3. Determine the acceleration of the bird when the velocity equals 0.

**8.** A potato is launched vertically upward with an initial velocity of 100 ft/s from a potato gun at the top of an 85-foot-tall building. The position of the potato relative to the ground after $t$ seconds is given by $s(t)=-16{t}^{2}+100t+85.$

1. Find the velocity of the potato after $0.5\;\text{s}$ and $5.75\;\text{s}.$
2. Find the speed of the potato at 0.5 s and 5.75 s.
3. Determine when the potato reaches its maximum height.
4. Find the acceleration of the potato at 0.5 s and 1.5 s.
5. Determine how long the potato is in the air.
6. Determine the velocity of the potato upon hitting the ground.

**Solution.** a. 84 ft/s, −84 ft/s b. 84 ft/s c. $\frac{25}{8}\;\text{s}$ d. $-32{\;\text{ft/s}}^{2}$ in both cases e. $\frac{1}{8}(25+\sqrt{965})\;\text{s}$ f. $-4\sqrt{965}\;\text{ft/s}$

**9.** The position function $s(t)={t}^{3}-8t$ gives the position in miles of a freight train where east is the positive direction and $t$ is measured in hours.

1. Determine the direction the train is traveling when $s(t)=0.$
2. Determine the direction the train is traveling when $a(t)=0.$
3. Determine the time intervals when the train is slowing down or speeding up.

**10.** The following graph shows the position $y=s(t)$ of an object moving along a straight line.

![On the Cartesian coordinate plane, a function is graphed that is part of a parabola from the origin to (2, 2) with maximum at (1.5, 2.25). Then the function is constant until (5, 2), at which points becomes a parabola again, decreasing to a minimum at (6, 1) and then increasing to (7, 2).](images/CNX_Calc_Figure_03_04_201.jpg)

1. Use the graph of the position function to determine the time intervals when the velocity is positive, negative, or zero.
2. Sketch the graph of the velocity function.
3. Use the graph of the velocity function to determine the time intervals when the acceleration is positive, negative, or zero.
4. Determine the time intervals when the object is speeding up or slowing down.

**Solution.** a. Velocity is positive on $(0,1.5)\cup (6,7),$ negative on $(1.5,2)\cup (5,6),$ and zero on $(2,5).$ b.

![The graph is a straight line from (0, 2) to (2, −1), then is discontinuous with a straight line from (2, 0) to (5, 0), and then is discontinuous with a straight line from (5, −4) to (7, 4).](images/CNX_Calc_Figure_03_04_202.jpg)

c. Acceleration is positive on $(5,7),$ negative on $(0,2),$ and zero on $(2,5).$ d. The object is speeding up on $(6,7)\cup (1.5,2)$ and slowing down on $(0,1.5)\cup (5,6).$

**11.** The cost function, in dollars, of a company that manufactures food processors is given by $C(x)=200+\frac{7}{x}+\frac{{x}^{2}}{7},$ where $x$ is the number of food processors manufactured.

1. Find the marginal cost function.
2. Use the marginal cost function to estimate the cost of manufacturing the thirteenth food processor.
3. Find the actual cost of manufacturing the thirteenth food processor.

**12.** The price $p$ (in dollars) and the demand $x$ for a certain digital clock radio is given by the price–demand function $p=10-0.001x.$

1. Find the revenue function $R(x).$
2. Find the marginal revenue function.
3. Find the marginal revenue at $x=2000$ and $5000.$

**Solution.** a. $R(x)=10x-0.001{x}^{2}$ b. ${R}^{\prime }(x)=10-0.002x$ c. `$`6 per item, `$`0 per item

**13.** **[T]** A profit is earned when revenue exceeds cost. Suppose the profit function for a skateboard manufacturer is given by $P(x)=30x-0.3{x}^{2}-250,$ where $x$ is the number of skateboards sold.

1. Find the exact profit from the sale of the thirtieth skateboard.
2. Find the marginal profit function and use it to estimate the profit from the sale of the thirtieth skateboard.

**14.** **[T]** In general, the profit function is the difference between the revenue and cost functions: $P(x)=R(x)-C(x).$

Suppose the price-demand and cost functions for the production of cordless drills is given respectively by $p=143-0.03x$ and $C(x)=75,000+65x,$ where $x$ is the number of cordless drills that are sold at a price of $p$ dollars per drill and $C(x)$ is the cost of producing $x$ cordless drills.

1. Find the marginal cost function.
2. Find the revenue and marginal revenue functions.
3. Find ${R}^{\prime }(1000)$ and ${R}^{\prime }(4000).$ Interpret the results.
4. Find the profit and marginal profit functions.
5. Find ${P}^{\prime }(1000)$ and ${P}^{\prime }(4000).$ Interpret the results.

**Solution.** a. ${C}^{\prime }(x)=65$ b. $R(x)=143x-0.03{x}^{2},{R}^{\prime }(x)=143-0.06x$ c. $83,-97.$ At a production level of 1000 cordless drills, revenue is increasing at a rate of `$`83 per drill; at a production level of 4000 cordless drills, revenue is decreasing at a rate of `$`97 per drill. d. $P(x)=-0.03{x}^{2}+78x-75000,{P}^{\prime }(x)=-0.06x+78$ e. $18,-162.$ At a production level of 1000 cordless drills, profit is increasing at a rate of `$`18 per drill; at a production level of 4000 cordless drills, profit is decreasing at a rate of `$`162 per drill.

**15.** A small town in Ohio commissioned an actuarial firm to conduct a study that modeled the rate of change of the town’s population. The study found that the town’s population (measured in thousands of people) can be modeled by the function $P(t)=-\frac{1}{3}{t}^{3}+64t+3000,$ where $t$ is measured in years.

1. Find the rate of change function ${P}^{\prime }(t)$ of the population function.
2. Find ${P}^{\prime }(1),{P}^{\prime }(2),{P}^{\prime }(3),$ and ${P}^{\prime }(4).$ Interpret what the results mean for the town.
3. Find ${P}^{\prime\prime }(1),{P}^{\prime\prime }(2),{P}^{\prime\prime }(3),$ and ${P}^{\prime\prime }(4).$ Interpret what the results mean for the town’s population.

**16.** **[T]** A culture of bacteria grows in number according to the function $N(t)=3000(1+\frac{4t}{{t}^{2}+100}),$ where $t$ is measured in hours.

1. Find the rate of change of the number of bacteria.
2. Find ${N}^{\prime }(0),{N}^{\prime }(10),{N}^{\prime }(20),$ and ${N}^{\prime }(30).$
3. Interpret the results in (b).
4. Find ${N}^{\prime\prime }(0),{N}^{\prime\prime }(10),{N}^{\prime\prime }(20),$ and ${N}^{\prime\prime }(30).$ Interpret what the answers imply about the bacteria population growth.

**Solution.** a. ${N}^{\prime }(t)=3000(\frac{-4{t}^{2}+400}{{({t}^{2}+100)}^{2}})$ b. $120,0,-14.4,-9.6$ c. The bacteria population increases from time 0 to 10 hours; afterwards, the bacteria population decreases. d. $0,-6,0.384,0.432.$ The rate at which the bacteria is increasing is decreasing during the first 10 hours. Afterwards, the bacteria population is decreasing at a decreasing rate.

**17.** The centripetal force of an object of mass $m$ is given by $F(r)=\frac{m{v}^{2}}{r},$ where $v$ is the speed of rotation and $r$ is the distance from the center of rotation.

1. Find the rate of change of centripetal force with respect to the distance from the center of rotation.
2. Find the rate of change of centripetal force of an object with mass 1000 kilograms, velocity of 13.89 m/s, and a distance from the center of rotation of 200 meters.

The following questions concern the population (in millions) of London by decade in the 19th century, which is listed in the following table.

**18.** **[T]**

1. Using a calculator or a computer program, find the best-fit linear function to measure the population.
2. Find the derivative of the equation in a. and explain its physical meaning.
3. Find the second derivative of the equation and explain its physical meaning.

**Solution.** a. $P(t)=0.03983+0.4280$ b. ${P}^{\prime }(t)=0.03983.$ The population is increasing. c. ${P}^{\prime\prime }(t)=0.$ The rate at which the population is increasing is constant.

**19.** **[T]**

1. Using a calculator or a computer program, find the best-fit quadratic curve through the data.
2. Find the derivative of the equation and explain its physical meaning.
3. Find the second derivative of the equation and explain its physical meaning.

For the following exercises, consider an astronaut on a large planet in another galaxy. To learn more about the composition of this planet, the astronaut drops an electronic sensor into a deep trench. The sensor transmits its vertical position every second in relation to the astronaut’s position. The summary of the falling sensor data is displayed in the following table.

**20.** **[T]**

1. Using a calculator or computer program, find the best-fit quadratic curve to the data.
2. Find the derivative of the position function and explain its physical meaning.
3. Find the second derivative of the position function and explain its physical meaning.

**Solution.** a. $p(t)=-0.6071{x}^{2}+0.4357x-0.3571$ b. ${p}^{\prime }(t)=-1.214x+0.4357.$ This is the velocity of the sensor. c. ${p}^{\prime\prime }(t)=-1.214.$ This is the acceleration of the sensor; it is a constant acceleration downward.

**21.** **[T]**

1. Using a calculator or computer program, find the best-fit cubic curve to the data.
2. Find the derivative of the position function and explain its physical meaning.
3. Find the second derivative of the position function and explain its physical meaning.
4. Using the result from c. explain why a cubic function is not a good choice for this problem.

The following problems deal with the Holling type I, II, and III equations. These equations describe the ecological event of growth of a predator population given the amount of prey available for consumption.

**22.** **[T]** The Holling type I equation is described by $f(x)=ax,$ where $x$ is the amount of prey available and $a>0$ is the rate at which the predator meets the prey for consumption.

1. Graph the Holling type I equation, given $a=0.5.$
2. Determine the first derivative of the Holling type I equation and explain physically what the derivative implies.
3. Determine the second derivative of the Holling type I equation and explain physically what the derivative implies.
4. Using the interpretations from b. and c. explain why the Holling type I equation may not be realistic.

**Solution.** a.

![The graph is a straight line drawn through the origin with slope 1/2.](images/CNX_Calc_Figure_03_04_203.jpg)

b. ${f}^{\prime }(x)=a.$ The more increase in prey, the more growth for predators. c. ${f}^{\prime\prime }(x)=0.$ As the amount of prey increases, the rate at which the predator population growth increases is constant. d. This equation assumes that if there is more prey, the predator is able to increase consumption linearly. This assumption is unphysical because we would expect there to be some saturation point at which there is too much prey for the predator to consume adequately.

**23.** **[T]** The Holling type II equation is described by $f(x)=\frac{ax}{n+x},$ where $x$ is the amount of prey available and $a>0$ is the maximum consumption rate of the predator.

1. Graph the Holling type II equation given $a=0.5$ and $n=5.$ What are the differences between the Holling type I and II equations?
2. Take the first derivative of the Holling type II equation and interpret the physical meaning of the derivative.
3. Show that $f(n)=\frac{1}{2}a$ and interpret the meaning of the parameter $n.$
4. Find and interpret the meaning of the second derivative. What makes the Holling type II function more realistic than the Holling type I function?

**24.** **[T]** The Holling type III equation is described by $f(x)=\frac{a{x}^{2}}{{n}^{2}+{x}^{2}},$ where $x$ is the amount of prey available and $a>0$ is the maximum consumption rate of the predator.

1. Graph the Holling type III equation given $a=0.5$ and $n=5.$ What are the differences between the Holling type II and III equations?
2. Take the first derivative of the Holling type III equation and interpret the physical meaning of the derivative.
3. Find and interpret the meaning of the second derivative (it may help to graph the second derivative).
4. What additional ecological phenomena does the Holling type III function describe compared with the Holling type II function?

**Solution.** a.

![The graph increases from the origin quickly at first and then slowly to (10, 0.4).](images/CNX_Calc_Figure_03_04_205.jpg)

b. ${f}^{\prime }(x)=\frac{2ax{n}^{2}}{{({n}^{2}+{x}^{2})}^{2}}.$ When the amount of prey increases, the predator growth increases. c. ${f}^{\prime\prime }(x)=\frac{2a{n}^{2}({n}^{2}-3{x}^{2})}{{({n}^{2}+{x}^{2})}^{3}}.$ When the amount of prey is extremely small, the rate at which predator growth is increasing is increasing, but when the amount of prey reaches above a certain threshold, the rate at which predator growth is increasing begins to decrease. d. At lower levels of prey, the prey is more easily able to avoid detection by the predator, so fewer prey individuals are consumed, resulting in less predator growth.

**25.** **[T]** The populations of the snowshoe hare (in thousands) and the lynx (in hundreds) collected over 7 years from 1937 to 1943 are shown in the following table. The snowshoe hare is the primary prey of the lynx.

1. Graph the data points and determine which Holling-type function fits the data best.
2. Using the meanings of the parameters $a$ and $n,$ determine values for those parameters by examining a graph of the data. Recall that $n$ measures what prey value results in the half-maximum of the predator value.
3. Plot the resulting Holling-type I, II, and III functions on top of the data. Was the result from part a. correct?

### Key Terms

- **acceleration** — is the rate of change of the velocity, that is, the derivative of velocity
- **amount of change** — the amount of a function $f(x)$ over an interval $[x,x+h]$ is $f(x+h)-f(x)$
- **average rate of change** — is a function $f(x)$ over an interval $[x,x+h]$ is $\frac{f(a+h)-f(a)}{h}$
- **marginal cost** — is the derivative of the cost function, or the approximate cost of producing one more item
- **marginal revenue** — is the derivative of the revenue function, or the approximate revenue obtained by selling one more item
- **marginal profit** — is the derivative of the profit function, or the approximate profit obtained by producing and selling one more item
- **population growth rate** — is the derivative of the population with respect to time
- **speed** — is the absolute value of velocity, that is, $|v(t)|$ is the speed of an object at time $t$ whose velocity is given by $v(t)$


## 3.5. Derivatives of Trigonometric Functions


**Learning Objectives.**

- Find the derivatives of the sine and cosine function.
- Find the derivatives of the standard trigonometric functions.
- Calculate the higher-order derivatives of the sine and cosine.

One of the most important types of motion in physics is simple harmonic motion, which is associated with such systems as an object with mass oscillating on a spring. Simple harmonic motion can be described by using either sine or cosine functions. In this section we expand our knowledge of derivative formulas to include derivatives of these and other trigonometric functions. We begin with the derivatives of the sine and cosine functions and then use them to obtain formulas for the derivatives of the remaining four trigonometric functions. Being able to calculate the derivatives of the sine and cosine functions will enable us to find the velocity and acceleration of simple harmonic motion.

### Derivatives of the Sine and Cosine Functions

We begin our exploration of the derivative for the sine function by using the formula to make a reasonable guess at its derivative. Recall that for a function $f(x),$

$${f}^{\prime }(x)=\lim_{h\to 0}\frac{f(x+h)-f(x)}{h}.$$

Consequently, for values of $h$ very close to 0, ${f}^{\prime }(x)\approx \frac{f(x+h)-f(x)}{h}.$ We see that by using $h=0.01,$

$$\frac{d}{dx}(\sin  \;x)\approx \frac{\sin  \;(x+0.01)-\sin  \;x}{0.01}$$

By setting $D(x)=\frac{\sin  \;(x+0.01)-\sin  \;x}{0.01}$ and using a graphing utility, we can get a graph of an approximation to the derivative of $\sin  \;x$ (Figure 3.24).

![The graph of the function $D(x)$ looks a lot like a cosine curve.](images/CNX_Calc_Figure_03_05_001.jpg)

Upon inspection, the graph of $D(x)$ appears to be very close to the graph of the cosine function. Indeed, we will show that

$$\frac{d}{dx}(\sin  \;x)=\cos  \;x.$$

If we were to follow the same steps to approximate the derivative of the cosine function, we would find that

$$\frac{d}{dx}(\cos  \;x)=-\sin  \;x.$$

> **The Derivatives of sin *x* and cos *x*.** The derivative of the sine function is the cosine and the derivative of the cosine function is the negative sine.
> $$\frac{d}{dx}(\sin  \;x)=\cos  \;x$$
> $$\frac{d}{dx}(\cos  \;x)=-\sin  \;x$$

#### Proof

Because the proofs for $\frac{d}{dx}(\sin  \;x)=\cos  \;x$ and $\frac{d}{dx}(\cos  \;x)=-\sin  \;x$ use similar techniques, we provide only the proof for $\frac{d}{dx}(\sin  \;x)=\cos  \;x.$ Before beginning, recall two important trigonometric limits we learned in Introduction to Limits:

$$\lim_{h\to 0}\frac{\sin  \;h}{h}=1\;\text{and}\;\lim_{h\to 0}\frac{\cos  \;h-1}{h}=0.$$

The graphs of $y=\frac{(\sin  \;h)}{h}$ and $y=\frac{(\cos  \;h-1)}{h}$ are shown in Figure 3.25.

![These graphs show two important limits needed to establish the derivative formulas for the sine and cosine functions.](images/CNX_Calc_Figure_03_05_002.jpg)

We also recall the following trigonometric identity for the sine of the sum of two angles:

$$\sin  \;(x+h)=\sin  \;x\;\cos  \;h+\cos  \;x\;\sin  \;h.$$

Now that we have gathered all the necessary equations and identities, we proceed with the proof.

$$\begin{matrix}\frac{d}{dx}\;\sin  \;x & =\lim_{h\to 0}\frac{\sin  \;(x+h)-\sin  \;x}{h} &  &  & \text{Apply the definition}\;\text{of the derivative.}\\ & =\lim_{h\to 0}\frac{\sin  \;x\;\cos  \;h+\cos  \;x\;\sin  \;h-\sin  \;x}{h} &  &  & \text{Use trig identity for the sine of the sum of two angles.}\\ & =\lim_{h\to 0}(\frac{\sin  \;x\;\cos  \;h-\sin  \;x}{h}+\frac{\cos  \;x\;\sin  \;h}{h}) &  &  & \text{Regroup.}\\ & =\lim_{h\to 0}(\sin  \;x(\frac{\cos  \;h-1}{h})+\cos  \;x(\frac{\sin  \;h}{h})) &  &  & \text{Factor out}\;\sin  \;x\;\text{and}\;\cos  \;x.\\ & =\sin  \;x\cdot  0+\cos  \;x\cdot  1 &  &  & \text{Apply trig limit formulas.}\\ & =\cos  \;x &  &  & \text{Simplify.}\end{matrix}$$

□

Figure 3.26 shows the relationship between the graph of $f(x)=\sin  \;x$ and its derivative ${f}^{\prime }(x)=\cos  \;x.$ Notice that at the points where $f(x)=\sin  \;x$ has a horizontal tangent, its derivative ${f}^{\prime }(x)=\cos  \;x$ takes on the value zero. We also see that where $f(x)=\sin  \;x$ is increasing, ${f}^{\prime }(x)=\cos  \;x>0$ and where $f(x)=\sin  \;x$ is decreasing, ${f}^{\prime }(x)=\cos  \;x<0.$

![Where $f(x)$ has a maximum or a minimum, $f\prime (x)=0$ that is, $f\prime (x)=0$ where $f(x)$ has a horizontal tangent. These points are noted with dots on the graphs.](images/CNX_Calc_Figure_03_05_003.jpg)

**Example 3.39.** *Differentiating a Function Containing sin *x*.* Find the derivative of $f(x)=5{x}^{3}\sin  \;x.$

**Solution.** Using the product rule, we have

$$\begin{matrix}f\prime (x) & =\frac{d}{dx}(5{x}^{3})\cdot  \sin  \;x+\frac{d}{dx}(\sin  \;x)\cdot  5{x}^{3}\\ & =15{x}^{2}\cdot  \sin  \;x+\cos  \;x\cdot  5{x}^{3}.\end{matrix}$$

After simplifying, we obtain

$${f}^{\prime }(x)=15{x}^{2}\sin  \;x+5{x}^{3}\cos  \;x.$$

**Checkpoint 3.25.** Find the derivative of $f(x)=\sin  \;x\;\cos  \;x.$

**Solution.** ${f}^{\prime }(x)={\cos  }^{2}x-{\sin  }^{2}x$

**Hint.** Don’t forget to use the product rule.

**Example 3.40.** *Finding the Derivative of a Function Containing cos *x*.* Find the derivative of $g(x)=\frac{\cos  \;x}{4{x}^{2}}.$

**Solution.** By applying the quotient rule, we have

$${g}^{\prime }(x)=\frac{(-\sin  \;x)4{x}^{2}-8x(\cos  \;x)}{{(4{x}^{2})}^{2}}.$$

Simplifying, we obtain

$$\begin{matrix}{g}^{\prime }(x) & =\frac{-4{x}^{2}\sin  \;x-8x\;\cos  \;x}{16{x}^{4}}\\ & =\frac{-x\;\sin  \;x-2\;\cos  \;x}{4{x}^{3}}.\end{matrix}$$

**Checkpoint 3.26.** Find the derivative of $f(x)=\frac{x}{\cos  \;x}.$

**Solution.** $\frac{\cos  \;x+x\;\sin  \;x}{{\cos  }^{2}x}$

**Hint.** Use the quotient rule.

**Example 3.41.** *An Application to Velocity.* A particle moves along a coordinate axis in such a way that its position at time $t$ is given by $s(t)=2\;\sin  \;t-t$ for $0\le t\le 2pi.$ At what times is the particle at rest?

**Solution.** To determine when the particle is at rest, set ${s}^{\prime }(t)=v(t)=0.$ Begin by finding ${s}^{\prime }(t).$ We obtain

$${s}^{\prime }(t)=2\;\cos  \;t-1,$$

so we must solve

$$2\;\cos  \;t-1=0\;\text{for}\;0\le t\le 2pi.$$

The solutions to this equation are $t=\frac{pi}{3}$ and $t=\frac{5pi}{3}.$ Thus the particle is at rest at times $t=\frac{pi}{3}$ and $t=\frac{5pi}{3}.$

**Checkpoint 3.27.** A particle moves along a coordinate axis. Its position at time $t$ is given by $s(t)=\sqrt{3}t+2\;\cos  \;t$ for $0\le t\le 2pi.$ At what times is the particle at rest?

**Solution.** $t=\frac{pi}{3},t=\frac{2pi}{3}$

**Hint.** Use the previous example as a guide.

### Derivatives of Other Trigonometric Functions

Since the remaining four trigonometric functions may be expressed as quotients involving sine, cosine, or both, we can use the quotient rule to find formulas for their derivatives.

**Example 3.42.** *The Derivative of the Tangent Function.* Find the derivative of $f(x)=\tan  \;x.$

**Solution.** Start by expressing $\tan  \;x$ as the quotient of $\sin  \;x$ and $\cos  \;x:$

$$f(x)=\tan  \;x=\frac{\sin  \;x}{\cos  \;x}.$$

Now apply the quotient rule to obtain

$${f}^{\prime }(x)=\frac{\cos  \;x\;\cos  \;x-(-\sin  \;x)\sin  \;x}{{(\cos  \;x)}^{2}}.$$

Simplifying, we obtain

$${f}^{\prime }(x)=\frac{{\cos  }^{2}x+{\;\sin  }^{2}x}{{\cos  }^{2}x}.$$

Recognizing that ${\cos  }^{2}x+{\sin  }^{2}x=1,$ by the Pythagorean theorem, we now have

$${f}^{\prime }(x)=\frac{1}{{\cos  }^{2}x}.$$

Finally, use the identity $\sec  \;x=\frac{1}{\cos  \;x}$ to obtain

$${f}^{\prime }(x)={\sec  }^{2}x.$$

**Checkpoint 3.28.** Find the derivative of $f(x)=\cot  \;x.$

**Solution.** ${f}^{\prime }(x)=-{\csc  }^{2}x$

**Hint.** Rewrite $\cot  \;x$ as $\frac{\cos  \;x}{\sin  \;x}$ and use the quotient rule.

The derivatives of the remaining trigonometric functions may be obtained by using similar techniques. We provide these formulas in the following theorem.

> **Derivatives of $\tan  \;x,\cot  \;x,\sec  \;x,$ and $\csc  \;x$.** The derivatives of the remaining trigonometric functions are as follows:
> $$\frac{d}{dx}(\tan  \;x)={\sec  }^{2}x$$
> $$\;\frac{d}{dx}(\cot  \;x)=-{\csc  }^{2}x$$
> $$\;\frac{d}{dx}(\sec  \;x)=\sec  \;x\;\tan  \;x$$
> $$\;\frac{d}{dx}(\csc  \;x)=-\csc  \;x\;\cot  \;x.$$

**Example 3.43.** *Finding the Equation of a Tangent Line.* Find the equation of a line tangent to the graph of $f(x)=\cot  \;x$ at $x=\frac{\pi }{4}.$

**Solution.** To find an equation of the tangent line, we need a point and a slope at that point. To find the point, compute

$$f(\frac{pi}{4})=\cot  \;\frac{pi}{4}=1.$$

Thus the tangent line passes through the point $(\frac{pi}{4},1).$ Next, find the slope by finding the derivative of $f(x)=\cot  \;x$ and evaluating it at $\frac{pi}{4}\text{:}$

$${f}^{\prime }(x)=-{\csc  }^{2}x\;\text{and}\;{f}^{\prime }(\frac{pi}{4})=-{\csc  }^{2}(\frac{pi}{4})=-2.$$

Using the point-slope equation of the line, we obtain

$$y-1=-2(x-\frac{pi}{4})$$

or equivalently,

$$y=-2x+1+\frac{pi}{2}.$$

**Example 3.44.** *Finding the Derivative of Trigonometric Functions.* Find the derivative of $f(x)=\csc  \;x+x\;\tan  \;x.$

**Solution.** To find this derivative, we must use both the sum rule and the product rule. Using the sum rule, we find

$${f}^{\prime }(x)=\frac{d}{dx}(\csc  \;x)+\frac{d}{dx}(x\;\tan  \;x).$$

In the first term, $\frac{d}{dx}(\csc  \;x)=-\csc  \;x\;\cot  \;x,$ and by applying the product rule to the second term we obtain

$$\frac{d}{dx}(x\;\tan  \;x)=(1)(\tan  \;x)+({\sec  }^{2}x)(x).$$

Therefore, we have

$${f}^{\prime }(x)=-\csc  \;x\;\cot  \;x+\tan  \;x+x\;{\sec  }^{2}x.$$

**Checkpoint 3.29.** Find the derivative of $f(x)=2\;\tan  \;x-3\;\cot  \;x.$

**Solution.** ${f}^{\prime }(x)=2\;{\sec  }^{2}x+3\;{\csc  }^{2}x$

**Hint.** Use the rule for differentiating a constant multiple and the rule for differentiating a difference of two functions.

**Checkpoint 3.30.** Find the slope of the line tangent to the graph of $f(x)=\tan  \;x$ at $x=\frac{pi}{6}.$

**Solution.** $\frac{4}{3}$

**Hint.** Evaluate the derivative at $x=\frac{pi}{6}.$

### Higher-Order Derivatives

The higher-order derivatives of $\sin  \;x$ and $\cos  \;x$ follow a repeating pattern. By following the pattern, we can find any higher-order derivative of $\sin  \;x$ and $\cos  \;x.$

**Example 3.45.** *Finding Higher-Order Derivatives of $y=\sin  \;x$.* Find the first four derivatives of $y=\sin  \;x.$

**Solution.** Each step in the chain is straightforward:

$$\begin{matrix}y & = & \sin  \;x\\\frac{dy}{dx} & = & \cos  \;x\\\frac{{d}^{2}y}{d{x}^{2}} & = & -\sin  \;x\\\frac{{d}^{3}y}{d{x}^{3}} & = & -\cos  \;x\\\frac{{d}^{4}y}{d{x}^{4}} & = & \sin  \;x.\end{matrix}$$

**Analysis.** Once we recognize the pattern of derivatives, we can find any higher-order derivative by determining the step in the pattern to which it corresponds. For example, every fourth derivative of sin *x* equals sin *x*, so

$$\begin{matrix}\frac{{d}^{4}}{d{x}^{4}}(\sin  \;x)=\frac{{d}^{8}}{d{x}^{8}}(\sin  \;x)=\frac{{d}^{12}}{d{x}^{12}}(\sin  \;x)=\dots =\frac{{d}^{4n}}{d{x}^{4n}}(\sin  \;x)=\sin  \;x\\\frac{{d}^{5}}{d{x}^{5}}(\sin  \;x)=\frac{{d}^{9}}{d{x}^{9}}(\sin  \;x)=\frac{{d}^{13}}{d{x}^{13}}(\sin  \;x)=\dots =\frac{{d}^{4n+1}}{d{x}^{4n+1}}(\sin  \;x)=\cos  \;x.\end{matrix}$$

**Checkpoint 3.31.** For $y=\cos  \;x,$ find $\frac{{d}^{4}y}{d{x}^{4}}.$

**Solution.** $\cos  \;x$

**Hint.** See the previous example.

**Example 3.46.** *Using the Pattern for Higher-Order Derivatives of $y=\sin  \;x$.* Find $\frac{{d}^{74}}{d{x}^{74}}(\sin  \;x).$

**Solution.** We can see right away that for the 74th derivative of $\sin  \;x,74=4(18)+2,$ so

$$\frac{{d}^{74}}{d{x}^{74}}(\sin  \;x)=\frac{{d}^{72+2}}{d{x}^{72+2}}(\sin  \;x)=\frac{{d}^{2}}{d{x}^{2}}(\sin  \;x)=-\sin  \;x.$$

**Checkpoint 3.32.** For $y=\sin  \;x,$ find $\frac{{d}^{59}}{d{x}^{59}}(\sin  \;x).$

**Solution.** $-\cos  \;x$

**Hint.** $\frac{{d}^{59}}{d{x}^{59}}(\sin  \;x)=\frac{{d}^{4\cdot  14+3}}{d{x}^{4\cdot  14+3}}(\sin  \;x)$

**Example 3.47.** *An Application to Acceleration.* A particle moves along a coordinate axis in such a way that its position at time $t$ is given by $s(t)=2-\sin  \;t.$ Find $v(pi\text{/}4)$ and $a(pi\text{/}4).$ Compare these values and decide whether the particle is speeding up or slowing down.

**Solution.** First find $v(t)={s}^{\prime }(t)\text{:}$

$$v(t)={s}^{\prime }(t)=-\cos  \;t.$$

Thus,

$$v(\frac{pi}{4})=-\frac{1}{\sqrt{2}}.$$

Next, find $a(t)={v}^{\prime }(t).$ Thus, $a(t)={v}^{\prime }(t)=\sin  \;t$ and we have

$$a(\frac{pi}{4})=\frac{1}{\sqrt{2}}.$$

Since $v(\frac{pi}{4})=-\frac{1}{\sqrt{2}}<0$ and $a(\frac{pi}{4})=\frac{1}{\sqrt{2}}>0,$ we see that velocity and acceleration are acting in opposite directions; that is, the object is being accelerated in the direction opposite to the direction in which it is travelling. Consequently, the particle is slowing down.

**Checkpoint 3.33.** A block attached to a spring is moving vertically. Its position at time $t$ is given by $s(t)=2\;\sin  \;t.$ Find $v(\frac{5pi}{6})$ and $a(\frac{5pi}{6}).$ Compare these values and decide whether the block is speeding up or slowing down.

**Solution.** $v(\frac{5pi}{6})=-\sqrt{3}<0$ and $a(\frac{5pi}{6})=-1<0.$ The block is speeding up.

**Hint.** Use Example 3.47 as a guide.

### Key Concepts

- We can find the derivatives of sin *x* and cos *x* by using the definition of derivative and the limit formulas found earlier. The results are
  $$\frac{d}{dx}\;\sin  \;x=\cos  \;x\;\frac{d}{dx}\;\cos  \;x=-\sin  \;x.$$
- With these two formulas, we can determine the derivatives of all six basic trigonometric functions.

### Key Equations

|  |  |
|---|---|
| **Derivative of sine function** | $\frac{d}{dx}(\sin  \;x)=\cos  \;x$ |
| **Derivative of cosine function** | $\frac{d}{dx}(\cos  \;x)=-\sin  \;x$ |
| **Derivative of tangent function** | $\frac{d}{dx}(\tan  \;x)={\sec  }^{2}x$ |
| **Derivative of cotangent function** | $\frac{d}{dx}(\cot  \;x)=-{\csc  }^{2}x$ |
| **Derivative of secant function** | $\frac{d}{dx}(\sec  \;x)=\sec  \;x\;\tan  \;x$ |
| **Derivative of cosecant function** | $\frac{d}{dx}(\csc  \;x)=-\csc  \;x\;\cot  \;x$ |

### Exercises

For the following exercises, find $\frac{dy}{dx}$ for the given functions.

**1.** $y={x}^{2}-\sec  \;x+1$

**Solution.** $\frac{dy}{dx}=2x-\sec  \;x\;\tan  \;x$

**2.** $y=3\;\csc  \;x+\frac{5}{x}$

**3.** $y={x}^{2}\cot  \;x$

**Solution.** $\frac{dy}{dx}=2x\;\cot  \;x-{x}^{2}{\csc  }^{2}x$

**4.** $y=x-{x}^{3}\sin  \;x$

**5.** $y=\frac{\sec  \;x}{x}$

**Solution.** $\frac{dy}{dx}=\frac{x\;\sec  \;x\;\tan  \;x-\sec  \;x}{{x}^{2}}$

**6.** $y=\sin  \;x\;\tan  \;x$

**7.** $y=(x+\cos  \;x)(1-\sin  \;x)$

**Solution.** $\frac{dy}{dx}=(1-\sin  \;x)(1-\sin  \;x)-\cos  \;x(x+\cos  \;x)$

**8.** $y=\frac{\tan  \;x}{1-\sec  \;x}$

**9.** $y=\frac{1-\cot  \;x}{1+\cot  \;x}$

**Solution.** $\frac{dy}{dx}=\frac{2\;{\csc  }^{2}x}{{(1+\cot  \;x)}^{2}}$

**10.** $y=\cos  \;x(1+\csc  \;x)$

For the following exercises, find an equation of the tangent line to each of the given functions at the indicated values of $x.$ Then use a calculator to graph both the function and the tangent line to ensure the equation for the tangent line is correct.

**11.** **[T]** $f(x)=-\sin  \;x,x=0$

**Solution.** $y=-x$

![The graph shows negative sin(x) and the straight line T(x) with slope −1 and y intercept 0.](images/CNX_Calc_Figure_03_05_201.jpg)

**12.** **[T]** $f(x)=\csc  \;x,x=\frac{pi}{2}$

**13.** **[T]** $f(x)=1+\cos  \;x,x=\frac{3pi}{2}$

**Solution.** $y=x+\frac{2-3pi}{2}$

![The graph shows the cosine function shifted up one and has the straight line T(x) with slope 1 and y intercept (2 – 3π)/2.](images/CNX_Calc_Figure_03_05_203.jpg)

**14.** **[T]** $f(x)=\sec  \;x,x=\frac{pi}{4}$

**15.** **[T]** $f(x)={x}^{2}-\tan  \;x,\;x=0$

**Solution.** $y=-x$

![The graph shows the function as starting at (−1, 3), decreasing to the origin, continuing to slowly decrease to about (1, −0.5), at which point it decreases very quickly.](images/CNX_Calc_Figure_03_05_205.jpg)

**16.** **[T]** $f(x)=5\;\cot  \;x,\;x=\frac{pi}{4}$

For the following exercises, find $\frac{{d}^{2}y}{d{x}^{2}}$ for the given functions.

**17.** $y=x\;\sin  \;x-\cos  \;x$

**Solution.** $3\;\cos  \;x-x\;\sin  \;x$

**18.** $y=\sin  \;x\;\cos  \;x$

**19.** $y=x-\frac{1}{2}\;\sin  \;x$

**Solution.** $\frac{1}{2}\;\sin  \;x$

**20.** $y=\frac{1}{x}+\tan  \;x$

**21.** $y=2\;\csc  \;x$

**Solution.** $2\csc  \;x({\csc  }^{2}x+{\cot  }^{2}x)$

**22.** $y={\sec  }^{2}x$

**23.** Find all $x$ values on the graph of $f(x)=-3\;\sin  \;x\;\cos  \;x$ where the tangent line is horizontal.

**Solution.** $\frac{(2n+1)pi}{4},\text{where}\;n\;\text{is an integer}$

**24.** Find all $x$ values on the graph of $f(x)=x-2\;\cos  \;x$ for $0<x<2pi$ where the tangent line has slope 2.

**25.** Let $f(x)=\cot  \;x.$ Determine the points on the graph of $f$ for $0<x<2pi$ where the tangent line(s) is (are) parallel to the line $y=-2x.$

**Solution.** $(\frac{pi}{4}, 1), (\frac{3pi}{4}, -1), (\frac{5\mathrm{π}}{4}, 1), (\frac{7\mathrm{π}}{4}, -1)$

**26.** **[T]** A mass on a spring bounces up and down in simple harmonic motion, modeled by the function $s(t)=-6\;\cos  \;t$ where $s$ is measured in inches and $t$ is measured in seconds. Find the rate at which the spring is oscillating at $t=5$ s.

**27.** Let the position of a swinging pendulum in simple harmonic motion be given by $s(t)=a\;\cos  \;t+b\;\sin  \;t$ where $a$ and $b$ are constants, $t$ measures time in seconds, and $s$ measures position in centimeters. If the position is 0 cm and the velocity is 3 cm/s when $t=0$, find the values of $a$ and $b$.

**Solution.** $a=0,b=3$

**28.** After a diver jumps off a diving board, the edge of the board oscillates with position given by $s(t)=-5\;\cos  \;t$ cm at $t$ seconds after the jump.

1. Sketch one period of the position function for $t\ge 0.$
2. Find the velocity function.
3. Sketch one period of the velocity function for $t\ge 0.$
4. Determine the times when the velocity is 0 over one period.
5. Find the acceleration function.
6. Sketch one period of the acceleration function for $t\ge 0.$

**29.** The number of hamburgers sold at a fast-food restaurant in Pasadena, California, is given by $y=10+5\;\sin  \;x$ where $y$ is the number of hamburgers sold and $x$ represents the number of hours after the restaurant opened at 11 a.m. until 11 p.m., when the store closes. Find $y\prime$ and determine the intervals where the number of burgers being sold is increasing.

**Solution.** ${y}^{\prime }=5\;\cos  \;(x),$ increasing on $(0,\frac{pi}{2}),(\frac{3pi}{2},\frac{5pi}{2}),$ and $(\frac{7pi}{2},12)$

**30.** **[T]** The amount of rainfall per month in Phoenix, Arizona, can be approximated by $y(t)=0.5+0.3\;\cos  \;t,$ where $t$ is months since January. Find ${y}^{\prime }$ and use a calculator to determine the intervals where the amount of rain falling is decreasing.

For the following exercises, use the quotient rule to derive the given equations.

**31.** $\frac{d}{dx}(\cot  \;x)=-{\csc  }^{2}x$

**32.** $\frac{d}{dx}(\sec  \;x)=\sec  \;x\;\tan  \;x$

**33.** $\frac{d}{dx}(\csc  \;x)=-\csc  \;x\;\cot  \;x$

**34.** Use the definition of derivative and the identity

$\cos  \;(x+h)=\cos  \;x\;\cos  \;h-\sin  \;x\;\sin  \;h$ to prove that $\frac{d(\cos  \;x)}{dx}=-\sin  \;x.$

For the following exercises, find the requested higher-order derivative for the given functions.

**35.** $\frac{{d}^{3}y}{d{x}^{3}}$ of $y=3\;\cos  \;x$

**Solution.** $3\;\sin  \;x$

**36.** $\frac{{d}^{2}y}{d{x}^{2}}$ of $y=3\;\sin  \;x+{x}^{2}\cos  \;x$

**37.** $\frac{{d}^{4}y}{d{x}^{4}}$ of $y=5\;\cos  \;x$

**Solution.** $5\;\cos  \;x$

**38.** $\frac{{d}^{2}y}{d{x}^{2}}$ of $y=\sec  \;x+\cot  \;x$

**39.** $\frac{{d}^{3}y}{d{x}^{3}}$ of $y={x}^{10}-\sec  \;x$

**Solution.** $720{x}^{7}-5\;\tan  \;(x){\sec  }^{3}(x)-{\tan  }^{3}(x)\;\sec  \;(x)$


## 3.6. The Chain Rule


**Learning Objectives.**

- State the chain rule for the composition of two functions.
- Apply the chain rule together with the power rule.
- Apply the chain rule and the product/quotient rules correctly in combination when both are necessary.
- Recognize the chain rule for a composition of three or more functions.
- Describe the proof of the chain rule.

We have seen the techniques for differentiating basic functions $({x}^{n},\sin  \;x,\cos  \;x,\text{etc}.)$ as well as sums, differences, products, quotients, and constant multiples of these functions. However, these techniques do not allow us to differentiate compositions of functions, such as $h(x)=\sin  ({x}^{3})$ or $k(x)=\sqrt{3{x}^{2}+1}.$ In this section, we study the rule for finding the derivative of the composition of two or more functions.

### Deriving the Chain Rule

When we have a function that is a composition of two or more functions, we could use all of the techniques we have already learned to differentiate it. However, using all of those techniques to break down a function into simpler parts that we are able to differentiate can get cumbersome. Instead, we use the *chain rule*, which states that the derivative of a composite function is the derivative of the outer function evaluated at the inner function times the derivative of the inner function.

To put this rule into context, let’s take a look at an example: $h(x)=\sin  \;({x}^{3}).$ We can think of the derivative of this function with respect to *x* as the rate of change of $\sin  ({x}^{3})$ relative to the change in $x.$ Consequently, we want to know how $\sin  ({x}^{3})$ changes as $x$ changes. We can think of this event as a chain reaction: As $x$ changes, ${x}^{3}$ changes, which leads to a change in $\sin  \;({x}^{3}).$ This chain reaction gives us hints as to what is involved in computing the derivative of $\;\sin  ({x}^{3}).$ First of all, a change in $x$ forcing a change in ${x}^{3}$ suggests that somehow the derivative of ${x}^{3}$ is involved. In addition, the change in ${x}^{3}$ forcing a change in $\sin  ({x}^{3})$ suggests that the derivative of $\sin  (u)$ with respect to $u,$ where $u={x}^{3},$ is also part of the final derivative.

We can take a more formal look at the derivative of $h(x)=\sin  \;({x}^{3})$ by setting up the limit that would give us the derivative at a specific value $a$ in the domain of $h(x)=\sin  \;({x}^{3}).$

$${h}^{\prime }(a)=\lim_{x\to a}\frac{\sin  \;({x}^{3})-\sin  ({a}^{3})}{x-a}.$$

This expression does not seem particularly helpful; however, we can modify it by multiplying and dividing by the expression ${x}^{3}-{a}^{3}$ to obtain

$${h}^{\prime }(a)=\lim_{x\to a}\frac{\sin  \;({x}^{3})-\sin  ({a}^{3})}{{x}^{3}-{a}^{3}}\cdot  \frac{{x}^{3}-{a}^{3}}{x-a}.$$

From the definition of the derivative, we can see that the second factor is the derivative of ${x}^{3}$ at $x=a.$ That is,

$$\lim_{x\to a}\frac{{x}^{3}-{a}^{3}}{x-a}=\frac{d}{dx}{({x}^{3})}_{x=a}=3{a}^{2}.$$

However, it might be a little more challenging to recognize that the first term is also a derivative. We can see this by letting $u={x}^{3}$ and observing that as $x\to a,u\to {a}^{3}\text{:}$

$$\begin{matrix}\lim_{x\to a}\frac{\sin  \;({x}^{3})-\sin  \;({a}^{3})}{{x}^{3}-{a}^{3}} & =\lim_{u\to {a}^{3}}\frac{\sin  \;u-\sin  \;({a}^{3})}{u-{a}^{3}}\\ & =\frac{d}{du}{(\sin  \;u)}_{u={a}^{3}}\\ & =\cos  \;({a}^{3}).\end{matrix}$$

Thus, ${h}^{\prime }(a)=\cos  ({a}^{3})\cdot  3{a}^{2}.$

In other words, if $h(x)=\sin  \;({x}^{3}),$ then ${h}^{\prime }(x)=\cos  \;({x}^{3})\cdot  3{x}^{2}.$ Thus, if we think of $h(x)=\sin  ({x}^{3})$ as the composition $(f\circ g)(x)=f(g(x))$ where $f(x)=$ sin $x$ and $g(x)={x}^{3},$ then the derivative of $h(x)=\sin  ({x}^{3})$ is the product of the derivative of $g(x)={x}^{3}$ and the derivative of the function $f(x)=\sin  \;x$ evaluated at the function $g(x)={x}^{3}.$ At this point, we anticipate that for $h(x)=\sin  \;(g(x)),$ it is quite likely that ${h}^{\prime }(x)=\cos  (g(x)){g}^{\prime }(x).$ As we determined above, this is the case for $h(x)=\sin  \;({x}^{3}).$

Now that we have derived a special case of the chain rule, we state the general case and then apply it in a general form to other composite functions. An informal proof is provided at the end of the section.

> **Rule: The Chain Rule.** Let $f$ and $g$ be functions. For all *x* in the domain of $g$ for which $g$ is differentiable at *x* and $f$ is differentiable at $g(x),$ the derivative of the composite function
> $$h(x)=(f\circ g)(x)=f(g(x))$$
> is given by
> $${h}^{\prime }(x)={f}^{\prime }(g(x)){g}^{\prime }(x).$$
> Alternatively, if $y$ is a function of $u,$ and $u$ is a function of $x,$ then
> $$\frac{dy}{dx}=\frac{dy}{du}\cdot  \frac{du}{dx}.$$

> Watch an [animation](http://www.openstax.org/l/20_chainrule2) of the chain rule.

> **Applying the Chain Rule.**
> 1. To differentiate $h(x)=f(g(x)),$ begin by identifying $f(x)$ and $g(x).$
> 2. Find $f\prime (x)$ and evaluate it at $g(x)$ to obtain ${f}^{\prime }(g(x)).$
> 3. Find ${g}^{\prime }(x).$
> 4. Write ${h}^{\prime }(x)={f}^{\prime }(g(x))\cdot  {g}^{\prime }(x).$
> *Note*: When applying the chain rule to the composition of two or more functions, keep in mind that we work our way from the outside function in. It is also useful to remember that the derivative of the composition of two functions can be thought of as having two parts; the derivative of the composition of three functions has three parts; and so on. Also, remember that we never evaluate a derivative at a derivative.

### The Chain and Power Rules Combined

We can now apply the chain rule to composite functions, but note that we often need to use it with other rules. For example, to find derivatives of functions of the form $h(x)={(g(x))}^{n},$ we need to use the chain rule combined with the power rule. To do so, we can think of $h(x)={(g(x))}^{n}$ as $f(g(x))$ where $f(x)={x}^{n}.$ Then ${f}^{\prime }(x)=n{x}^{n-1}.$ Thus, ${f}^{\prime }(g(x))=n{(g(x))}^{n-1}.$ This leads us to the derivative of a power function using the chain rule,

$${h}^{\prime }(x)=n{(g(x))}^{n-1}{g}^{\prime }(x)$$

> **Rule: Power Rule for Composition of Functions.** For all values of *x* for which the derivative is defined, if
> $$h(x)={(g(x))}^{n}.$$
> Then
> $${h}^{\prime }(x)=n{(g(x))}^{n-1}{g}^{\prime }(x).$$

**Example 3.48.** *Using the Chain and Power Rules.* Find the derivative of $h(x)=\frac{1}{{(3{x}^{2}+1)}^{2}}.$

**Solution.** First, rewrite $h(x)=\frac{1}{{(3{x}^{2}+1)}^{2}}={(3{x}^{2}+1)}^{-2}.$

Applying the power rule with $g(x)=3{x}^{2}+1,$ we have

$${h}^{\prime }(x)=-2{(3{x}^{2}+1)}^{-3}(6x).$$

Rewriting back to the original form gives us

$${h}^{\prime }(x)=\frac{-12x}{{(3{x}^{2}+1)}^{3}}.$$

**Checkpoint 3.34.** Find the derivative of $h(x)={(2{x}^{3}+2x-1)}^{4}.$

**Solution.** ${h}^{\prime }(x)=4{(2{x}^{3}+2x-1)}^{3}(6{x}^{2}+2)=8(3{x}^{2}+1){(2{x}^{3}+2x-1)}^{3}$

**Hint.** Use Section 3.6 with $g(x)=2{x}^{3}+2x-1$

**Example 3.49.** *Using the Chain and Power Rules with a Trigonometric Function.* Find the derivative of $h(x)={\sin  }^{3}x.$

**Solution.** First recall that ${\sin  }^{3}x={(\sin  \;x)}^{3},$ so we can rewrite $h(x)={\sin  }^{3}x$ as $h(x)={(\sin  \;x)}^{3}.$

Applying the power rule with $g(x)=\sin  \;x,$ we obtain

$${h}^{\prime }(x)=3{(\sin  \;x)}^{2}\cos  \;x=3\;{\sin  }^{2}x\;\cos  \;x.$$

**Example 3.50.** *Finding the Equation of a Tangent Line.* Find the equation of a line tangent to the graph of $h(x)=\frac{1}{{(3x-5)}^{2}}$ at $x=2.$

**Solution.** Because we are finding an equation of a line, we need a point. The *x*-coordinate of the point is 2. To find the *y*-coordinate, substitute 2 into $h(x).$ Since $h(2)=\frac{1}{{(3(2)-5)}^{2}}=1,$ the point is $(2,1).$

For the slope, we need ${h}^{\prime }(2).$ To find ${h}^{\prime }(x),$ first we rewrite $h(x)={(3x-5)}^{-2}$ and apply the power rule to obtain

$${h}^{\prime }(x)=-2{(3x-5)}^{-3}(3)=-6{(3x-5)}^{-3}.$$

By substituting, we have ${h}^{\prime }(2)=-6{(3(2)-5)}^{-3}=-6.$ Therefore, the line has equation $y-1=-6(x-2).$ Rewriting, the equation of the line is $y=-6x+13.$

**Checkpoint 3.35.** Find an equation of the line tangent to the graph of $f(x)={({x}^{2}-2)}^{3}$ at $x=-2.$

**Solution.** $y=-48x-88$

**Hint.** Use the preceding example as a guide.

### Combining the Chain Rule with Other Rules

Now that we can combine the chain rule and the power rule, we examine how to combine the chain rule with the other rules we have learned. In particular, we can use it with the formulas for the derivatives of trigonometric functions or with the product rule.

**Example 3.51.** *Using the Chain Rule on a General Cosine Function.* Find the derivative of $h(x)=\cos  \;(g(x)).$

**Solution.** Think of $h(x)=\cos  (g(x))$ as $f(g(x))$ where $f(x)=\cos  \;x.$ Since ${f}^{\prime }(x)=-\sin  \;x.$ we have ${f}^{\prime }(g(x))=-\sin  \;(g(x)).$ Then we do the following calculation.

$$\begin{matrix}{h}^{\prime }(x) & ={f}^{\prime }(g(x)){g}^{\prime }(x) &  &  & \text{Apply the chain rule.}\\ & =-\sin  \;(g(x)){g}^{\prime }(x) &  &  & \text{Substitute}\;{f}^{\prime }(g(x))=-\sin  \;(g(x)).\end{matrix}$$

Thus, the derivative of $h(x)=\cos  \;(g(x))$ is given by ${h}^{\prime }(x)=-\sin  \;(g(x)){g}^{\prime }(x).$

In the following example we apply the rule that we have just derived.

**Example 3.52.** *Using the Chain Rule on a Cosine Function.* Find the derivative of $h(x)=\cos  \;(5{x}^{2}).$

**Solution.** Let $g(x)=5{x}^{2}.$ Then ${g}^{\prime }(x)=10x.$ Using the result from the previous example,

$$\begin{matrix}{h}^{\prime }(x) & =-\sin  \;(5{x}^{2})\cdot  10x\\ & =-10x\;\sin  \;(5{x}^{2}).\end{matrix}$$

**Example 3.53.** *Using the Chain Rule on Another Trigonometric Function.* Find the derivative of $h(x)=\sec  \;(4{x}^{5}+2x).$

**Solution.** Apply the chain rule to $h(x)=\sec  \;(g(x))$ to obtain

$${h}^{\prime }(x)=\sec  (g(x))\;\tan  \;(g(x)){g}^{\prime }(x).$$

In this problem, $g(x)=4{x}^{5}+2x,$ so we have ${g}^{\prime }(x)=20{x}^{4}+2.$ Therefore, we obtain

$$\begin{matrix}{h}^{\prime }(x) & =\sec  \;(4{x}^{5}+2x)\;\tan  \;(4{x}^{5}+2x)(20{x}^{4}+2)\\ & =(20{x}^{4}+2)\sec  \;(4{x}^{5}+2x)\;\tan  \;(4{x}^{5}+2x).\end{matrix}$$

**Checkpoint 3.36.** Find the derivative of $h(x)=\sin  (7x+2).$

**Solution.** ${h}^{\prime }(x)=7\;\cos  \;(7x+2)$

**Hint.** Apply the chain rule to $h(x)=\sin  \;g(x)$ first and then use $g(x)=7x+2.$

At this point we provide a list of derivative formulas that may be obtained by applying the chain rule in conjunction with the formulas for derivatives of trigonometric functions. Their derivations are similar to those used in Example 3.51 and Example 3.53. For convenience, formulas are also given in Leibniz’s notation, which some students find easier to remember. (We discuss the chain rule using Leibniz’s notation at the end of this section.) It is not absolutely necessary to memorize these as separate formulas as they are all applications of the chain rule to previously learned formulas.

> **Using the Chain Rule with Trigonometric Functions.** For all values of $x$ for which the derivative is defined,
> $$\begin{matrix}\frac{d}{dx}(\sin  (g(x)))\;=\cos  \;(g(x))g\prime (x) &  &  & \frac{d}{dx}\;\sin  \;u\;=\cos  \;u\frac{du}{dx}\\\frac{d}{dx}(\cos  (g(x)))\;=-\sin  \;(g(x))g\prime (x) &  &  & \frac{d}{dx}\;\cos  \;u\;=-\sin  \;u\frac{du}{dx}\\\frac{d}{dx}(\tan  (g(x)))\;={\sec  }^{2}(g(x))g\prime (x) &  &  & \frac{d}{dx}\;\tan  \;u\;={\sec  }^{2}u\frac{du}{dx}\\\frac{d}{dx}(\cot  (g(x)))\;=-{\csc  }^{2}(g(x))g\prime (x) &  &  & \frac{d}{dx}\;\cot  \;u\;=-{\csc  }^{2}u\frac{du}{dx}\\\frac{d}{dx}(\sec  (g(x)))\;=\sec  (g(x))\;\tan  \;(g(x))g\prime (x) &  &  & \frac{d}{dx}\;\sec  \;u\;=\sec  \;u\;\tan  \;u\frac{du}{dx}\\\frac{d}{dx}(\csc  (g(x)))\;=-\csc  (g(x))\cot  \;(g(x))g\prime (x) &  &  & \frac{d}{dx}\;\csc  \;u\;=-\csc  \;u\;\cot  \;u\frac{du}{dx}.\end{matrix}$$

**Example 3.54.** *Combining the Chain Rule with the Product Rule.* Find the derivative of $h(x)={(2x+1)}^{5}{(3x-2)}^{7}.$

**Solution.** First apply the product rule, then apply the chain rule to each term of the product.

$$\begin{matrix}{h}^{\prime }(x) & =\frac{d}{dx}({(2x+1)}^{5})\cdot  {(3x-2)}^{7}+\frac{d}{dx}({(3x-2)}^{7})\cdot  {(2x+1)}^{5} &  &  & \text{Apply the product rule.}\\ & =5{(2x+1)}^{4}\cdot  2\cdot  {(3x-2)}^{7}+7{(3x-2)}^{6}\cdot  3\cdot  {(2x+1)}^{5} &  &  & \text{Apply the chain rule.}\\ & =10{(2x+1)}^{4}{(3x-2)}^{7}+21{(3x-2)}^{6}{(2x+1)}^{5} &  &  & \text{Simplify.}\\ & ={(2x+1)}^{4}{(3x-2)}^{6}(10(3x-2)+21(2x+1)) &  &  & \text{Factor out}\;{(2x+1)}^{4}{(3x-2)}^{6}.\\ & ={(2x+1)}^{4}{(3x-2)}^{6}(72x+1) &  &  & \text{Simplify.}\end{matrix}$$

**Checkpoint 3.37.** Find the derivative of $h(x)=\frac{x}{{(2x+3)}^{3}}.$

**Solution.** ${h}^{\prime }(x)=\frac{3-4x}{{(2x+3)}^{4}}$

**Hint.** Start out by applying the quotient rule. Remember to use the chain rule to differentiate the denominator.

### Composites of Three or More Functions

We can now combine the chain rule with other rules for differentiating functions, but when we are differentiating the composition of three or more functions, we need to apply the chain rule more than once. If we look at this situation in general terms, we can generate a formula, but we do not need to remember it, as we can simply apply the chain rule multiple times.

In general terms, first we let

$$k(x)=h(f(g(x))).$$

Then, applying the chain rule once we obtain

$${k}^{\prime }(x)=\frac{d}{dx}(h(f(g(x)))=h\prime (f(g(x)))\cdot  \frac{d}{dx}f((g(x))).$$

Applying the chain rule again, we obtain

$${k}^{\prime }(x)={h}^{\prime }(f(g(x)){f}^{\prime }(g(x)){g}^{\prime }(x)).$$

> **Rule: Chain Rule for a Composition of Three Functions.** For all values of *x* for which the function is differentiable, if
> $$k(x)=h(f(g(x))),$$
> then
> $${k}^{\prime }(x)={h}^{\prime }(f(g(x))){f}^{\prime }(g(x)){g}^{\prime }(x).$$
> In other words, we are applying the chain rule twice.

Notice that the derivative of the composition of three functions has three parts. (Similarly, the derivative of the composition of four functions has four parts, and so on.) Also, *remember, we can always work from the outside in, taking one derivative at a time.*

**Example 3.55.** *Differentiating a Composite of Three Functions.* Find the derivative of $k(x)={\cos  }^{4}({7x}^{2}+1).$

**Solution.** First, rewrite $k(x)$ as

$$k(x)={(\cos  \;(7{x}^{2}+1))}^{4}.$$

Then apply the power rule several times.

$$\begin{matrix}{k}^{\prime }(x) & =4{(\cos  \;(7{x}^{2}+1))}^{3}(\frac{d}{dx}\cos  \;(7{x}^{2}+1)) &  &  & \text{Apply the chain rule.}\\ & =4{(\cos  \;(7{x}^{2}+1))}^{3}(-\sin  \;(7{x}^{2}+1))(\frac{d}{dx}(7{x}^{2}+1)) &  &  & \text{Apply the chain rule.}\\ & =4{(\cos  \;(7{x}^{2}+1))}^{3}(-\sin  \;(7{x}^{2}+1))(14x) &  &  & \text{Apply the chain rule.}\\ & =-56x\;\sin  \;(7{x}^{2}+1){\cos  }^{3}(7{x}^{2}+1) &  &  & \text{Simplify.}\end{matrix}$$

**Checkpoint 3.38.** Find the derivative of $h(x)={\sin  }^{6}({x}^{3}).$

**Solution.** ${h}^{\prime }(x)=18{x}^{2}{\sin  }^{5}({x}^{3})\;\cos  \;({x}^{3})$

**Hint.** Rewrite $h(x)={\sin  }^{6}({x}^{3})={(\sin  ({x}^{3}))}^{6}$ and use Example 3.55 as a guide.

**Example 3.56.** *Using the Chain Rule in a Velocity Problem.* A particle moves along a coordinate axis. Its position at time *t* is given by $s(t)=\sin  \;(2t)+\cos  \;(3t).$ What is the velocity of the particle at time $t=\frac{pi}{6}?$

**Solution.** To find $v(t),$ the velocity of the particle at time $t,$ we must differentiate $s(t).$ Thus,

$$v(t)={s}^{\prime }(t)=2\;\cos  \;(2t)-3\;\sin  \;(3t).$$

Substituting $t=\frac{pi}{6}$ into $v(t),$ we obtain $v(\frac{pi}{6})=-2.$

**Checkpoint 3.39.** A particle moves along a coordinate axis. Its position at time $t$ is given by $s(t)=\sin  (4t).$ Find its acceleration at time $t.$

**Solution.** $a(t)=-16\;\sin  (4t)$

**Hint.** Acceleration is the second derivative of position.

#### Proof

At this point, we present a very informal proof of the chain rule. For simplicity’s sake we ignore certain issues: For example, we assume that $g(x)\ne g(a)$ for $x\ne a$ in some open interval containing $a.$ We begin by applying the limit definition of the derivative to the function $h(x)$ to obtain ${h}^{\prime }(a)\text{:}$

$${h}^{\prime }(a)=\lim_{x\to a}\frac{f(g(x))-f(g(a))}{x-a}.$$

Rewriting, we obtain

$${h}^{\prime }(a)=\lim_{x\to a}\frac{f(g(x))-f(g(a))}{g(x)-g(a)}\cdot  \frac{g(x)-g(a)}{x-a}.$$

Although it is clear that

$$\lim_{x\to a}\frac{g(x)-g(a)}{x-a}={g}^{\prime }(a),$$

it is not obvious that

$$\lim_{x\to a}\frac{f(g(x))-f(g(a))}{g(x)-g(a)}={f}^{\prime }(g(a)).$$

To see that this is true, first recall that since *g* is differentiable at $a,g$ is also continuous at $a.$ Thus,

$$\lim_{x\to a}g(x)=g(a).$$

Next, make the substitution $y=g(x)$ and $b=g(a)$ and use change of variables in the limit to obtain

$$\lim_{x\to a}\frac{f(g(x))-f(g(a))}{g(x)-g(a)}=\lim_{y\to b}\frac{f(y)-f(b)}{y-b}={f}^{\prime }(b)={f}^{\prime }(g(a)).$$

Finally,

$${h}^{\prime }(a)=\lim_{x\to a}\frac{f(g(x))-f(g(a))}{g(x)-g(a)}\cdot  \frac{g(x)-g(a)}{x-a}={f}^{\prime }(g(a)){g}^{\prime }(a).$$

□

**Example 3.57.** *Using the Chain Rule with Functional Values.* Let $h(x)=f(g(x)).$ If $g(1)=4,{g}^{\prime }(1)=3,$ and ${f}^{\prime }(4)=7,$ find ${h}^{\prime }(1).$

**Solution.** Use the chain rule, then substitute.

$$\begin{matrix}{h}^{\prime }(1) & ={f}^{\prime }(g(1)){g}^{\prime }(1) &  &  & \text{Apply the chain rule.}\\ & ={f}^{\prime }(4)\cdot  3 &  &  & \text{Substitute}\;g(1)=4\;\text{and}\;{g}^{\prime }(1)=3.\\ & =7\cdot  3 &  &  & \text{Substitute}\;f\prime (4)=7.\\ & =21 &  &  & \text{Simplify.}\end{matrix}$$

**Checkpoint 3.40.** Given $h(x)=f(g(x)).$ If $g(2)=-3,{g}^{\prime }(2)=4,$ and ${f}^{\prime }(-3)=7,$ find ${h}^{\prime }(2).$

**Solution.** $28$

**Hint.** Follow Example 3.56.

### The Chain Rule Using Leibniz’s Notation

As with other derivatives that we have seen, we can express the chain rule using Leibniz’s notation. This notation for the chain rule is used heavily in physics applications.

$\text{For}\;h(x)=f(g(x)),$ let $u=g(x)$ and $y=h(x)=f(u).$ Thus,

$${h}^{\prime }(x)=\frac{dy}{dx},{f}^{\prime }(g(x))={f}^{\prime }(u)=\frac{dy}{du}\;\text{and}\;{g}^{\prime }(x)=\frac{du}{dx}.$$

Consequently,

$$\frac{dy}{dx}={h}^{\prime }(x)={f}^{\prime }(g(x)){g}^{\prime }(x)=\frac{dy}{du}\cdot  \frac{du}{dx}.$$

> **Rule: Chain Rule Using Leibniz’s Notation.** If $y$ is a function of $u,$ and $u$ is a function of $x,$ then
> $$\frac{dy}{dx}=\frac{dy}{du}\cdot  \frac{du}{dx}.$$

**Example 3.58.** *Taking a Derivative Using Leibniz’s Notation, Example 1.* Find the derivative of $y={(\frac{x}{3x+2})}^{5}.$

**Solution.** First, let $u=\frac{x}{3x+2}.$ Thus, $y={u}^{5}.$ Next, find $\frac{du}{dx}$ and $\frac{dy}{du}.$ Using the quotient rule,

$$\frac{du}{dx}=\frac{2}{{(3x+2)}^{2}}$$

and

$$\frac{dy}{du}=5{u}^{4}.$$

Finally, we put it all together.

$$\begin{matrix}\frac{dy}{dx} & =\frac{dy}{du}\cdot  \frac{du}{dx} &  &  & \text{Apply the chain rule.}\\ & =5{u}^{4}\cdot  \frac{2}{{(3x+2)}^{2}} &  &  & \text{Substitute}\;\frac{dy}{du}=5{u}^{4}\;\text{and}\;\frac{du}{dx}=\frac{2}{{(3x+2)}^{2}}.\\ & =5{(\frac{x}{3x+2})}^{4}\cdot  \frac{2}{{(3x+2)}^{2}} &  &  & \text{Substitute}\;u=\frac{x}{3x+2}.\\ & =\frac{10{x}^{4}}{{(3x+2)}^{6}} &  &  & \text{Simplify.}\end{matrix}$$

It is important to remember that, when using the Leibniz form of the chain rule, the final answer must be expressed entirely in terms of the original variable given in the problem.

**Example 3.59.** *Taking a Derivative Using Leibniz’s Notation, Example 2.* Find the derivative of $y=\tan  \;(4{x}^{2}-3x+1).$

**Solution.** First, let $u=4{x}^{2}-3x+1.$ Then $y=\tan  \;u.$ Next, find $\frac{du}{dx}$ and $\frac{dy}{du}\text{:}$

$$\frac{du}{dx}=8x-3\;\text{and}\;\frac{dy}{du}={\sec  }^{2}u.$$

Finally, we put it all together.

$$\begin{matrix}\frac{dy}{dx} & =\frac{dy}{du}\cdot  \frac{du}{dx} &  &  & \text{Apply the chain rule.}\\ & ={\sec  }^{2}u\cdot  (8x-3) &  &  & \text{Use}\;\frac{du}{dx}=8x-3\;\text{and}\;\frac{dy}{du}={\sec  }^{2}u.\\ & ={\sec  }^{2}(4{x}^{2}-3x+1)\cdot  (8x-3) &  &  & \text{Substitute}\;u=4{x}^{2}-3x+1.\end{matrix}$$

**Checkpoint 3.41.** Use Leibniz’s notation to find the derivative of $y=\cos  \;({x}^{3}).$ Make sure that the final answer is expressed entirely in terms of the variable $x.$

**Solution.** $\frac{dy}{dx}=-3{x}^{2}\sin  \;({x}^{3})$

**Hint.** Let $u={x}^{3}.$

### Key Concepts

- The chain rule allows us to differentiate compositions of two or more functions. It states that for $h(x)=f(g(x)),$
  $${h}^{\prime }(x)={f}^{\prime }(g(x)){g}^{\prime }(x).$$
  In Leibniz’s notation this rule takes the form
  $$\frac{dy}{dx}=\frac{dy}{du}\cdot  \frac{du}{dx}.$$
- We can use the chain rule with other rules that we have learned, and we can derive formulas for some of them.
- The chain rule combines with the power rule to form a new rule:
  $$\text{If}\;h(x)={(g(x))}^{n},\text{then}\;{h}^{\prime }(x)=n{(g(x))}^{n-1}{g}^{\prime }(x).$$
- When applied to the composition of three functions, the chain rule can be expressed as follows: If $h(x)=f(g(k(x))),$ then ${h}^{\prime }(x)={f}^{\prime }(g(k(x)){g}^{\prime }(k(x)){k}^{\prime }(x).$

### Key Equations

|  |  |
|---|---|
| **The chain rule** | ${h}^{\prime }(x)={f}^{\prime }(g(x)){g}^{\prime }(x)$ |
| **The power rule for functions** | ${h}^{\prime }(x)=n{(g(x))}^{n-1}{g}^{\prime }(x)$ |

### Exercises

For the following exercises, given $y=f(u)$ and $u=g(x),$ find $\frac{dy}{dx}$ by using Leibniz’s notation for the chain rule: $\frac{dy}{dx}=\frac{dy}{du}\;\frac{du}{dx}.$

**1.** $y=3u-6,u=2{x}^{2}$

**2.** $y=6{u}^{3},u=7x-4$

**Solution.** $18{u}^{2}\cdot  7=18{(7x-4)}^{2}\cdot  7$

**3.** $y=\sin  \;u,u=5x-1$

**4.** $y=\cos  \;u,u=\frac{-x}{8}$

**Solution.** $-\sin  \;u\cdot  \frac{-1}{8}=-\sin  \;(\frac{-x}{8})\cdot  \frac{-1}{8}$

**5.** $y=\tan  \;u,u=9x+2$

**6.** $y=\sqrt{4u+3},u={x}^{2}-6x$

**Solution.** $\frac{8x-24}{2\sqrt{4u+3}}=\frac{4x-12}{\sqrt{4{x}^{2}-24x+3}}$

For each of the following exercises,

1. decompose each function in the form $y=f(u)$ and $u=g(x),$ and
2. find $\frac{dy}{dx}$ as a function of $x.$

**7.** $y={(3x-2)}^{6}$

**8.** $y={(3{x}^{2}+1)}^{3}$

**Solution.** a. $u=3{x}^{2}+1;$ b. $18x{(3{x}^{2}+1)}^{2}$

**9.** $y={\sin  }^{5}(x)$

**10.** $y={(\frac{x}{7}+\frac{7}{x})}^{7}$

**Solution.** a. $f(u)={u}^{7},u=\frac{x}{7}+\frac{7}{x};$ b. $7{(\frac{x}{7}+\frac{7}{x})}^{6}\cdot  (\frac{1}{7}-\frac{7}{{x}^{2}})$

**11.** $y=\tan  \;(\sec  \;x)$

**12.** $y=\csc  \;(pix+1)$

**Solution.** a. $f(u)=\csc  \;u,u=pix+1;$ b. $-pi\;\csc  \;(pix+1)\cdot  \cot  \;(pix+1)$

**13.** $y={\cot  }^{2}x$

**14.** $y=-6\;{(\sin  x)}^{-3}$

**Solution.** a. $f(u)=-6{u}^{-3},u=\sin  \;x,$ b. $18\;{(\sin  )}^{-4}x\cdot  \cos  \;x$

For the following exercises, find $\frac{dy}{dx}$ for each function.

**15.** $y={(3{x}^{2}+3x-1)}^{4}$

**16.** $y={(5-2x)}^{-2}$

**Solution.** $\frac{4}{{(5-2x)}^{3}}$

**17.** $y={\cos  }^{3}(pix)$

**18.** $y={(2{x}^{3}-{x}^{2}+6x+1)}^{3}$

**Solution.** $6{(2{x}^{3}-{x}^{2}+6x+1)}^{2}(3{x}^{2}-x+3)$

**19.** $y=\frac{1}{{\sin  }^{2}(x)}$

**20.** $y={(\tan  \;x+\sin  \;x)}^{-3}$

**Solution.** $-3{(\tan  \;x+\sin  \;x)}^{-4}\cdot  ({\sec  }^{2}x+\cos  \;x)$

**21.** $y={x}^{2}{\cos  }^{4}x$

**22.** $y=\sin  \;(\cos  \;7x)$

**Solution.** $-7\;\cos  \;(\cos  \;7x)\cdot  \sin  \;7x$

**23.** $y=\sqrt{6+\sec  \;pi{x}^{2}}$

**24.** $y={\cot  }^{3}(4x+1)$

**Solution.** $-12\;{\cot  }^{2}(4x+1)\cdot  {\csc  }^{2}(4x+1)$

**25.** Let $y={[f(x)]}^{2}$ and suppose that ${f}^{\prime }(1)=4$ and $\frac{dy}{dx}=10$ for $x=1.$ Find $f(1).$

**26.** Let $y={(f(x)+5{x}^{2})}^{4}$ and suppose that $f(-1)=-4$ and $\frac{dy}{dx}=3$ when $x=-1.$ Find ${f}^{\prime }(-1)$

**Solution.** $10\frac{3}{4}$

**27.** Let $y={(f(u)+3x)}^{2}$ and $u={x}^{3}-2x.$ If $f(4)=6$ and $\frac{dy}{dx}=18$ when $x=2,$ find ${f}^{\prime }(4).$

**28.** **[T]** Find an equation of the tangent line to $y=-\sin  \;(\frac{x}{2})$ at the origin. Use a calculator to graph the function and the tangent line together.

**Solution.** $y=\frac{-1}{2}x$

**29.** **[T]** Find an equation of the tangent line to $y={(3x+\frac{1}{x})}^{2}$ at the point $(1,16).$ Use a calculator to graph the function and the tangent line together.

**30.** Find the $x$-coordinates at which the tangent line to $y={(x-\frac{6}{x})}^{8}$ is horizontal.

**Solution.** $x=\pm \sqrt{6}$

**31.** **[T]** Find an equation of the line that is normal to $g(theta)={\sin  }^{2}(pitheta)$ at the point $(\frac{1}{4},\frac{1}{2}).$ Use a calculator to graph the function and the normal line together.

For the following exercises, use the information in the following table to find ${h}^{\prime }(a)$ at the given value for $a.$

| $x$ | $f(x)$ | $f\prime (x)$ | $g(x)$ | $g\prime (x)$ |
|---|---|---|---|---|
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |

**32.** $h(x)=f(g(x));a=0$

**Solution.** 10

**33.** $h(x)=g(f(x));a=0$

**34.** $h(x)={({x}^{4}+g(x))}^{-2};a=1$

**Solution.** $-\frac{1}{8}$

**35.** $h(x)={(\frac{f(x)}{g(x)})}^{2};a=3$

**36.** $h(x)=f(x+f(x));a=1$

**Solution.** $-4$

**37.** $h(x)={(1+g(x))}^{3};a=2$

**38.** $h(x)=g(2+f({x}^{2}));a=1$

**Solution.** $-12$

**39.** $h(x)=f(g(\sin  \;x));a=0$

**40.** **[T]** The position function of a freight train is given by $s(t)=100{(t+1)}^{-2},$ with $s$ in meters and $t$ in seconds. At time $t=6$ s, find the train’s

1. velocity and
2. acceleration.
3. Using a. and b. is the train speeding up or slowing down?

**Solution.** a. $-\frac{200}{343}$ m/s, b. $\frac{600}{2401}$ m/s², c. The train is slowing down since velocity and acceleration have opposite signs.

**41.** **[T]** A mass hanging from a vertical spring is in simple harmonic motion as given by the following position function, where $t$ is measured in seconds and $s$ is in inches:

$s(t)=-3\;\cos  \;(pit+\frac{pi}{4}).$

1. Determine the position of the spring at $t=1.5$ s.
2. Find the velocity of the spring at $t=1.5$ s.

**42.** **[T]** The total cost to produce $x$ boxes of Thin Mint Girl Scout cookies is $C$ dollars, where $C=0.0001{x}^{3}-0.02{x}^{2}+3x+300.$ In $t$ weeks production is estimated to be $x=1600+100t$ boxes.

1. Find the marginal cost ${C}^{\prime }(x).$
2. Use Leibniz’s notation for the chain rule, $\frac{dC}{dt}=\frac{dC}{dx}\cdot  \frac{dx}{dt},$ to find the rate with respect to time $t$ that the cost is changing.
3. Use b. to determine how fast costs are increasing when $t=2$ weeks. Include units with the answer.

**Solution.** a. ${C}^{\prime }(x)=0.0003{x}^{2}-0.04x+3$ b. $\frac{dC}{dt}=100\cdot  (0.0003{x}^{2}-0.04x+3)$ c. Approximately `$`90,300 per week

**43.** **[T]** The formula for the area of a circle is $A=pi{r}^{2},$ where $r$ is the radius of the circle. Suppose a circle is expanding, meaning that both the area $A$ and the radius $r$ (in inches) are expanding.

1. Suppose $r=2-\frac{100}{{(t+7)}^{2}}$ where $t$ is time in seconds. Use the chain rule $\frac{dA}{dt}=\frac{dA}{dr}\cdot  \frac{dr}{dt}$ to find the rate at which the area is expanding.
2. Use a. to find the rate at which the area is expanding at $t=4$ s.

**44.** **[T]** The formula for the volume of a sphere is $S=\frac{4}{3}pi{r}^{3},$ where $r$ (in feet) is the radius of the sphere. Suppose a spherical snowball is melting in the sun.

1. Suppose $r=\frac{1}{{(t+1)}^{2}}-\frac{1}{12}$ where $t$ is time in minutes. Use the chain rule $\frac{dS}{dt}=\frac{dS}{dr}\cdot  \frac{dr}{dt}$ to find the rate at which the snowball is melting.
2. Use a. to find the rate at which the volume is changing at $t=1$ min.

**Solution.** a. $\frac{dS}{dt}=-\frac{8pi{r}^{2}}{{(t+1)}^{3}}$ b. The volume is decreasing at a rate of $-\frac{pi}{36}$ ft³/min.

**45.** **[T]** The daily temperature in degrees Fahrenheit of Phoenix in the summer can be modeled by the function $T(x)=94-10\;\cos  [\frac{pi}{12}(x-2)],$ where $x$ is hours after midnight. Find the rate at which the temperature is changing at 4 p.m.

**46.** **[T]** The depth (in feet) of water at a dock changes with the rise and fall of tides. The depth is modeled by the function $D(t)=5\;\sin  \;(\frac{pi}{6}t-\frac{7pi}{6})+8,$ where $t$ is the number of hours after midnight. Find the rate at which the depth is changing at 6 a.m.

**Solution.** $~2.3$ ft/hr

### Key Terms

- **chain rule** — the chain rule defines the derivative of a composite function as the derivative of the outer function evaluated at the inner function times the derivative of the inner function


## 3.7. Derivatives of Inverse Functions


**Learning Objectives.**

- Calculate the derivative of an inverse function.
- Recognize the derivatives of the standard inverse trigonometric functions.

In this section we explore the relationship between the derivative of a function and the derivative of its inverse. For functions whose derivatives we already know, we can use this relationship to find derivatives of inverses without having to use the limit definition of the derivative. In particular, we will apply the formula for derivatives of inverse functions to trigonometric functions. This formula may also be used to extend the power rule to rational exponents.

### The Derivative of an Inverse Function

We begin by considering a function and its inverse. If $f(x)$ is both invertible and differentiable, it seems reasonable that the inverse of $f(x)$ is also differentiable. Figure 3.27 shows the relationship between a function $f(x)$ and its inverse ${f}^{-1}(x).$ Look at the point $(a,{f}^{-1}(a))$ on the graph of ${f}^{-1}(x)$ having a tangent line with a slope of ${({f}^{-1})}^{\prime }(a)=\frac{p}{q}.$ This point corresponds to a point $({f}^{-1}(a),a)$ on the graph of $f(x)$ having a tangent line with a slope of ${f}^{\prime }({f}^{-1}(a))=\frac{q}{p}.$ Thus, if ${f}^{-1}(x)$ is differentiable at $a,$ then it must be the case that

$${({f}^{-1})}^{\prime }(a)=\frac{1}{{f}^{\prime }({f}^{-1}(a))}.$$

![The tangent lines of a function and its inverse are related; so, too, are the derivatives of these functions.](images/CNX_Calc_Figure_03_07_001.jpg)

We may also derive the formula for the derivative of the inverse by first recalling that $x=f({f}^{-1}(x)).$ Then by differentiating both sides of this equation (using the chain rule on the right), we obtain

$$1={f}^{\prime }({f}^{-1}(x))({f}^{-1}{)}^{\prime }(x).$$

Solving for $({f}^{-1}{)}^{\prime }(x),$ we obtain

$${({f}^{-1})}^{\prime }(x)=\frac{1}{{f}^{\prime }({f}^{-1}(x))}.$$

We summarize this result in the following theorem.

> **Inverse Function Theorem.** Let $f(x)$ be a function that is both invertible and differentiable. Let $y={f}^{-1}(x)$ be the inverse of $f(x).$ For all $x$ satisfying ${f}^{\prime }({f}^{-1}(x))\ne 0,$
> $$\frac{dy}{dx}=\frac{d}{dx}({f}^{-1}(x))={({f}^{-1})}^{\prime }(x)=\frac{1}{{f}^{\prime }({f}^{-1}(x))}.$$
> Alternatively, if $y=g(x)$ is the inverse of $f(x),$ then
> $$g'(x)=\frac{1}{{f}^{\prime }(g(x))}.$$

**Example 3.60.** *Applying the Inverse Function Theorem.* Use the inverse function theorem to find the derivative of $g(x)=\frac{x+2}{x}.$ Compare the resulting derivative to that obtained by differentiating the function directly.

**Solution.** The inverse of $g(x)=\frac{x+2}{x}$ is $f(x)=\frac{2}{x-1}.$ Since ${g}^{\prime }(x)=\frac{1}{{f}^{\prime }(g(x))},$ begin by finding ${f}^{\prime }(x).$ Thus,

$${f}^{\prime }(x)=\frac{-2}{{(x-1)}^{2}}\;\text{and}\;{f}^{\prime }(g(x))=\frac{-2}{{(g(x)-1)}^{2}}=\frac{-2}{{(\frac{x+2}{x}-1)}^{2}}=-\frac{{x}^{2}}{2}.$$

Finally,

$${g}^{\prime }(x)=\frac{1}{{f}^{\prime }(g(x))}=-\frac{2}{{x}^{2}}.$$

We can verify that this is the correct derivative by applying the quotient rule to $g(x)$ to obtain

$${g}^{\prime }(x)=-\frac{2}{{x}^{2}}.$$

**Checkpoint 3.42.** Use the inverse function theorem to find the derivative of $g(x)=\frac{1}{x+2}.$ Compare the result obtained by differentiating $g(x)$ directly.

**Solution.** ${g}^{\prime }(x)=-\frac{1}{{(x+2)}^{2}}$

**Hint.** Use the preceding example as a guide.

**Example 3.61.** *Applying the Inverse Function Theorem.* Use the inverse function theorem to find the derivative of $g(x)=\sqrt[3]{x}.$

**Solution.** The function $g(x)=\sqrt[3]{x}$ is the inverse of the function $f(x)={x}^{3}.$ Since ${g}^{\prime }(x)=\frac{1}{{f}^{\prime }(g(x))},$ begin by finding ${f}^{\prime }(x).$ Thus,

$${f}^{\prime }(x)=3{x}^{2}\;\text{and}\;{f}^{\prime }(g(x))=3{(\sqrt[3]{x})}^{2}=3{x}^{2\text{/}3}.$$

Finally,

$${g}^{\prime }(x)=\frac{1}{3{x}^{2\text{/}3}}=\frac{1}{3}{x}^{-2\text{/}3}.$$

**Checkpoint 3.43.** Find the derivative of $g(x)=\sqrt[5]{x}$ by applying the inverse function theorem.

**Solution.** $g(x)=\frac{1}{5}{x}^{-4\text{/}5}$

**Hint.** $g(x)$ is the inverse of $f(x)={x}^{5}.$

From the previous example, we see that we can use the inverse function theorem to extend the power rule to exponents of the form $\frac{1}{n},$ where $n$ is a positive integer. This extension will ultimately allow us to differentiate ${x}^{q},$ where $q$ is any rational number.

> **Extending the Power Rule to Rational Exponents.** The power rule may be extended to rational exponents. That is, if $n$ is a positive integer, then
> $$\frac{d}{dx}({x}^{1\text{/}n})=\frac{1}{n}{x}^{(1\text{/}n)-1}.$$
> Also, if $n$ is a positive integer and $m$ is an arbitrary integer, then
> $$\frac{d}{dx}({x}^{m\text{/}n})=\frac{m}{n}{x}^{(m\text{/}n)-1}.$$

#### Proof

The function $g(x)={x}^{1\text{/}n}$ is the inverse of the function $f(x)={x}^{n}.$ Since ${g}^{\prime }(x)=\frac{1}{{f}^{\prime }(g(x))},$ begin by finding ${f}^{\prime }(x).$ Thus,

$${f}^{\prime }(x)=n{x}^{n-1}\;\text{and}\;{f}^{\prime }(g(x))=n{({x}^{1\text{/}n})}^{n-1}=n{x}^{(n-1)\text{/}n}.$$

Finally,

$${g}^{\prime }(x)=\frac{1}{n{x}^{(n-1)\text{/}n}}=\frac{1}{n}{x}^{(1-n)\text{/}n}=\frac{1}{n}{x}^{(1\text{/}n)-1}.$$

To differentiate ${x}^{m\text{/}n}$ we must rewrite it as ${({x}^{1\text{/}n})}^{m}$ and apply the chain rule. Thus,

$$\frac{d}{dx}({x}^{m\text{/}n})=\frac{d}{dx}({({x}^{1\text{/}n})}^{m})=m{({x}^{1\text{/}n})}^{m-1}\cdot  \frac{1}{n}{x}^{(1\text{/}n)-1}=\frac{m}{n}{x}^{(m\text{/}n)-1}.$$

□

**Example 3.62.** *Applying the Power Rule to a Rational Power.* Find an equation of the line tangent to the graph of $y={x}^{2\text{/}3}$ at $x=8.$

**Solution.** First find $\frac{dy}{dx}$ and evaluate it at $x=8.$ Since

$$\frac{dy}{dx}=\frac{2}{3}{x}^{-1\text{/}3}\;\text{and}\;\frac{dy}{dx}|\begin{matrix}\\{}_{x=8}\end{matrix}=\frac{1}{3}$$

the slope of the tangent line to the graph at $x=8$ is $\frac{1}{3}.$

Substituting $x=8$ into the original function, we obtain $y=4.$ Thus, the tangent line passes through the point $(8,4).$ Substituting into the point-slope formula for a line, we obtain the tangent line

$$y=\frac{1}{3}x+\frac{4}{3}.$$

**Checkpoint 3.44.** Find the derivative of $s(t)=\sqrt{2t+1}.$

**Solution.** ${s}^{\prime }(t)={(2t+1)}^{-1\text{/}2}$

**Hint.** Use the chain rule.

### Derivatives of Inverse Trigonometric Functions

We now turn our attention to finding derivatives of inverse trigonometric functions. These derivatives will prove invaluable in the study of integration later in this text. The derivatives of inverse trigonometric functions are quite surprising in that their derivatives are actually algebraic functions. Previously, derivatives of algebraic functions have proven to be algebraic functions and derivatives of trigonometric functions have been shown to be trigonometric functions. Here, for the first time, we see that the derivative of a function need not be of the same type as the original function.

**Example 3.63.** *Derivative of the Inverse Sine Function.* Use the inverse function theorem to find the derivative of $g(x)={\sin  }^{-1}x.$

**Solution.** Since for $x$ in the interval $[-\frac{pi}{2},\frac{pi}{2}],f(x)=\sin  \;x$ is the inverse of $g(x)={\sin  }^{-1}x,$ begin by finding ${f}^{\prime }(x).$ Since

$${f}^{\prime }(x)=\cos  \;x\;\text{and}\;{f}^{\prime }(g(x))=\cos  \;({\sin  }^{-1}x)=\sqrt{1-{x}^{2}},$$

we see that

$${g}^{\prime }(x)=\frac{d}{dx}({\sin  }^{-1}x)=\frac{1}{{f}^{\prime }(g(x))}=\frac{1}{\sqrt{1-{x}^{2}}}.$$

**Analysis.** To see that $\cos  \;({\sin  }^{-1}x)=\sqrt{1-{x}^{2}},$ consider the following argument. Set ${\sin  }^{-1}x=theta.$ In this case, $\sin  \;theta=x$ where $-\frac{pi}{2}\le theta\le \frac{pi}{2}.$ We begin by considering the case where $0<theta<\frac{pi}{2}.$ Since $theta$ is an acute angle, we may construct a right triangle having acute angle $theta,$ a hypotenuse of length $1$ and the side opposite angle $theta$ having length $x.$ From the Pythagorean theorem, the side adjacent to angle $theta$ has length $\sqrt{1-{x}^{2}}.$ This triangle is shown in Figure 3.28. Using the triangle, we see that $\cos  \;({\sin  }^{-1}x)=\cos  \;theta=\sqrt{1-{x}^{2}}.$

![Using a right triangle having acute angle $theta,$ a hypotenuse of length $1,$ and the side opposite angle $theta$ having length $x,$ we can see that $\cos  \;({\sin  }^{-1}x)=\cos  \;theta=\sqrt{1-{x}^{2}}.$](images/CNX_Calc_Figure_03_07_002.jpg)

In the case where $-\frac{pi}{2}<theta<0,$ we make the observation that $0<-theta<\frac{pi}{2}$ and hence

$$\cos  \;({\sin  }^{-1}x)=\cos  \;theta=\cos  \;(-theta)=\sqrt{1-{x}^{2}}.$$

Now if $theta=\frac{pi}{2}$ or $theta=-\frac{pi}{2},x=1$ or $x=-1,$ and since in either case $\cos  \;theta=0$ and $\sqrt{1-{x}^{2}}=0,$ we have

$$\cos  \;({\sin  }^{-1}x)=\cos  \;theta=\sqrt{1-{x}^{2}}.$$

Finally, if $theta=0$, $x=0$ and $\cos  \;theta=\sqrt{1-0}=1$.

Consequently, in all cases, $\cos  \;({\sin  }^{-1}x)=\sqrt{1-{x}^{2}}.$

**Example 3.64.** *Applying the Chain Rule to the Inverse Sine Function.* Apply the chain rule to the formula derived in Example 3.61 to find the derivative of $h(x)={\sin  }^{-1}(g(x))$ and use this result to find the derivative of $h(x)={\sin  }^{-1}(2{x}^{3}).$

**Solution.** Applying the chain rule to $h(x)={\sin  }^{-1}(g(x)),$ we have

$${h}^{\prime }(x)=\frac{1}{\sqrt{1-{(g(x))}^{2}}}{g}^{\prime }(x).$$

Now let $g(x)=2{x}^{3},$ so ${g}^{\prime }(x)=6{x}^{2}.$ Substituting into the previous result, we obtain

$$\begin{matrix}{h}^{\prime }(x) & =\frac{1}{\sqrt{1-4{x}^{6}}}\cdot  6{x}^{2}\\ & =\frac{6{x}^{2}}{\sqrt{1-4{x}^{6}}}.\end{matrix}$$

**Checkpoint 3.45.** Use the inverse function theorem to find the derivative of $g(x)={\tan  }^{-1}x.$

**Solution.** ${g}^{\prime }(x)=\frac{1}{1+{x}^{2}}$

**Hint.** The inverse of $g(x)$ is $f(x)=\tan  \;x.$ Use Example 3.61 as a guide.

The derivatives of the remaining inverse trigonometric functions may also be found by using the inverse function theorem. These formulas are provided in the following theorem.

> **Derivatives of Inverse Trigonometric Functions.**
> $$\;\frac{d}{dx}\;{\sin  }^{-1}x=\frac{1}{\sqrt{1-{x}^{2}}}$$
> $$\;\frac{d}{dx}\;{\cos  }^{-1}x=\frac{-1}{\sqrt{1-{x}^{2}}}$$
> $$\frac{d}{dx}\;{\tan  }^{-1}x=\frac{1}{1+{x}^{2}}$$
> $$\;\frac{d}{dx}{\cot  }^{-1}x=\frac{-1}{1+{x}^{2}}$$
> $$\;\frac{d}{dx}\;{\sec  }^{-1}x=\frac{1}{|x|\sqrt{{x}^{2}-1}}$$
> $$\;\frac{d}{dx}\;{\csc  }^{-1}x=\frac{-1}{|x|\sqrt{{x}^{2}-1}}$$

**Example 3.65.** *Applying Differentiation Formulas to an Inverse Tangent Function.* Find the derivative of $f(x)={\tan  }^{-1}({x}^{2}).$

**Solution.** Let $g(x)={x}^{2},$ so ${g}^{\prime }(x)=2x.$ Substituting into Section 3.7, we obtain

$${f}^{\prime }(x)=\frac{1}{1+{({x}^{2})}^{2}}\cdot  (2x).$$

Simplifying, we have

$${f}^{\prime }(x)=\frac{2x}{1+{x}^{4}}.$$

**Example 3.66.** *Applying Differentiation Formulas to an Inverse Sine Function.* Find the derivative of $h(x)={x}^{2}{\sin  }^{-1}x.$

**Solution.** By applying the product rule, we have

$${h}^{\prime }(x)=2x\;{\sin  }^{-1}x+\frac{1}{\sqrt{1-{x}^{2}}}\cdot  {x}^{2}.$$

**Checkpoint 3.46.** Find the derivative of $h(x)={\cos  }^{-1}(3x-1).$

**Solution.** ${h}^{\prime }(x)=\frac{-3}{\sqrt{6x-9{x}^{2}}}$

**Hint.** Use Section 3.7. with $g(x)=3x-1$

**Example 3.67.** *Applying the Inverse Tangent Function.* The position of a particle at time $t$ is given by $s(t)={\tan  }^{-1}(\frac{1}{t})$ for $t\ge \frac{1}{2}.$ Find the velocity of the particle at time $t=1.$

**Solution.** Begin by differentiating $s(t)$ in order to find $v(t).$ Thus,

$$v(t)={s}^{\prime }(t)=\frac{1}{1+{(\frac{1}{t})}^{2}}\cdot  \frac{-1}{{t}^{2}}.$$

Simplifying, we have

$$v(t)=-\frac{1}{{t}^{2}+1}.$$

Thus, $v(1)=-\frac{1}{2}.$

**Checkpoint 3.47.** Find an equation of the line tangent to the graph of $f(x)={\sin  }^{-1}x$ at $x=0.$

**Solution.** $y=x$

**Hint.** ${f}^{\prime }(0)$ is the slope of the tangent line.

### Key Concepts

- The inverse function theorem allows us to compute derivatives of inverse functions without using the limit definition of the derivative.
- We can use the inverse function theorem to develop differentiation formulas for the inverse trigonometric functions.

### Key Equations

|  |  |
|---|---|
| **Inverse function theorem** | ${({f}^{-1})}^{\prime }(x)=\frac{1}{{f}^{\prime }({f}^{-1}(x))}$ ${f}^{\prime }({f}^{-1}(x))\ne 0$ $f(x)$ |
| **Power rule with rational exponents** | $\frac{d}{dx}({x}^{m\text{/}n})=\frac{m}{n}{x}^{(m\text{/}n)-1}.$ |
| **Derivative of inverse sine function** | $\frac{d}{dx}\;{\sin  }^{-1}x=\frac{1}{\sqrt{1-{(x)}^{2}}}$ |
| **Derivative of inverse cosine function** | $\frac{d}{dx}\;{\cos  }^{-1}x=\frac{-1}{\sqrt{1-{(x)}^{2}}}$ |
| **Derivative of inverse tangent function** | $\frac{d}{dx}\;{\tan  }^{-1}x=\frac{1}{1+{(x)}^{2}}$ |
| **Derivative of inverse cotangent function** | $\frac{d}{dx}\;{\cot  }^{-1}x=\frac{-1}{1+{(x)}^{2}}$ |
| **Derivative of inverse secant function** | $\frac{d}{dx}\;{\sec  }^{-1}x=\frac{1}{\|x\|\sqrt{{(x)}^{2}-1}}$ |
| **Derivative of inverse cosecant function** | $\frac{d}{dx}\;{\csc  }^{-1}x=\frac{-1}{\|x\|\sqrt{{(x)}^{2}-1}}$ |

### Exercises

For the following exercises, use the graph of $y=f(x)$ to

1. sketch the graph of $y={f}^{-1}(x),$ and
2. use part a. to estimate ${({f}^{-1})}^{\prime }(1).$

**1.** ![A straight line passing through (0, −3) and (3, 3).](images/CNX_Calc_Figure_03_07_201.jpg)

**2.** ![A curved line starting at (−2, 0) and passing through (−1, 1) and (2, 2).](images/CNX_Calc_Figure_03_07_203.jpg)

**Solution.** a.

![A curved line starting at (−3, 0) and passing through (−2, 1) and (1, 2). There is another curved line that is symmetric with this about the line x = y. That is, it starts at (0, −3) and passes through (1, −2) and (2, 1).](images/CNX_Calc_Figure_03_07_204.jpg)

b. ${({f}^{-1})}^{\prime }(1)~2$

**3.** ![A curved line starting at (4, 0) and passing through (0, 1) and (−1, 4).](images/CNX_Calc_Figure_03_07_205.jpg)

**4.** ![A quarter circle starting at (0, 4) and ending at (4, 0).](images/CNX_Calc_Figure_03_07_207.jpg)

**Solution.** a.

![A quarter circle starting at (0, 4) and ending at (4, 0).](images/CNX_Calc_Figure_03_07_208.jpg)

b. $\begin{matrix}y'=\frac{-x}{\sqrt{16-{x}^{2}}}\\y'\left( 1 \right)=\frac{-1}{\sqrt{16-1}}=\frac{-1}{\sqrt{15}}\end{matrix}$

For the following exercises, use the functions $y=f(x)$ to find

1. $\frac{df}{dx}$ at $x=a$ and
2. $x={f}^{-1}(y).$
3. Then use part b. to find $\frac{d{f}^{-1}}{dy}$ at $y=f(a).$

**5.** $f(x)=6x-1,x=-2$

**6.** $f(x)=2{x}^{3}-3,x=1$

**Solution.** a. 6, b. $x={f}^{-1}(y)={(\frac{y+3}{2})}^{1\text{/}3},$ c. $\frac{1}{6}$

**7.** $f(x)=9-{x}^{2},0\le x\le 3,x=2$

**8.** $f(x)=\sin  \;x,x=0$

**Solution.** a. $1,$ b. $x={f}^{-1}(y)={\sin  }^{-1}y,$ c. $1$

For each of the following functions, find ${({f}^{-1})}^{\prime }(a).$

**9.** $f(x)={x}^{2}+3x+2,x\ge -\frac{3}{2},a=2$

**10.** $f(x)={x}^{3}+2x+3,a=0$

**Solution.** $\frac{1}{5}$

**11.** $f(x)=x+\sqrt{x},a=2$

**12.** $f(x)=x-\frac{2}{x},x<0,a=1$

**Solution.** $\frac{1}{3}$

**13.** $f(x)=x+\sin  \;x,a=0$

**14.** $f(x)=\tan  \;x+3{x}^{2},a=0; 0 < x < pi/2$

**Solution.** $1$

For each of the given functions $y=f(x),$

1. find the slope of the tangent line to its inverse function ${f}^{-1}$ at the indicated point $P,$ and
2. find an equation of the tangent line to the graph of ${f}^{-1}$ at the indicated point.

**15.** $f(x)=\frac{4}{1+{x}^{2}},P(2,1)$

**16.** $f(x)=\sqrt{x-4},P(2,8)$

**Solution.** a. $4,$ b. $y=4x$

**17.** $f(x)={({x}^{3}+1)}^{4},P(16,1)$

**18.** $f(x)=-{x}^{3}-x+2,P(-8,2)$

**Solution.** a. $-\frac{1}{13},$ b. $y=-\frac{1}{13}x+\frac{18}{13}$

**19.** $f(x)={x}^{5}+3{x}^{3}-4x-8,P(-8,1)$

For the following exercises, find $\frac{dy}{dx}$ for the given function.

**20.** $y={\sin  }^{-1}({x}^{2})$

**Solution.** $\frac{2x}{\sqrt{1-{x}^{4}}}$

**21.** $y={\cos  }^{-1}(\sqrt{x})$

**22.** $y={\sec  }^{-1}(\frac{1}{x})$

**Solution.** $\frac{-1}{\sqrt{1-{x}^{2}}}$

**23.** $y=\sqrt{{\csc  }^{-1}x}$

**24.** $y={(1+{\tan  }^{-1}x)}^{3}$

**Solution.** $\frac{3{(1+{\tan  }^{-1}x)}^{2}}{1+{x}^{2}}$

**25.** $y={\cos  }^{-1}(2x)\cdot  {\sin  }^{-1}(2x)$

**26.** $y=\frac{1}{{\tan  }^{-1}(x)}$

**Solution.** $\frac{-1}{(1+{x}^{2}){({\tan  }^{-1}x)}^{2}}$

**27.** $y={\sec  }^{-1}(-x)$

**28.** $y={\cot  }^{-1}\sqrt{4-{x}^{2}}$

**Solution.** $\frac{x}{(5-{x}^{2})\sqrt{4-{x}^{2}}}$

**29.** $y=x\cdot  {\csc  }^{-1}x$

For the following exercises, use the given values to find ${({f}^{-1})}^{\prime }(a).$

**30.** $f(pi)=0,f\prime (pi)=-1,a=0$

**Solution.** $-1$

**31.** $f(6)=2,{f}^{\prime }(6)=\frac{1}{3},a=2$

**32.** $f(\frac{1}{3})=-8,f\prime (\frac{1}{3})=2,a=-8$

**Solution.** $\frac{1}{2}$

**33.** $f(\sqrt{3})=\frac{1}{2},f\prime (\sqrt{3})=\frac{2}{3},a=\frac{1}{2}$

**34.** $f(1)=-3,f\prime (1)=10,a=-3$

**Solution.** $\frac{1}{10}$

**35.** $f(1)=0,f\prime (1)=-2,a=0$

**36.** **[T]** The position of a moving hockey puck after $t$ seconds is $s(t)={\tan  }^{-1}t$ where $s$ is in meters.

1. Find the velocity of the hockey puck at any time $t.$
2. Find the acceleration of the puck at any time $t.$
3. Evaluate a. and b. for $t=2,4,$ and $6$ seconds.
4. What conclusion can be drawn from the results in c.?

**Solution.** a. $v(t)=\frac{1}{1+{t}^{2}}$ b. $a(t)=\frac{-2t}{{(1+{t}^{2})}^{2}}$ c. $(a)0.2,0.06,0.03;(b)-0.16,-0.028,-0.0088$ d. The hockey puck is decelerating/slowing down at 2, 4, and 6 seconds.

**37.** **[T]** A building that is 225 feet tall casts a shadow of various lengths $x$ as the day goes by. An angle of elevation $theta$ is formed by lines from the top and bottom of the building to the tip of the shadow, as seen in the following figure. Find the rate of change of the angle of elevation $\frac{dtheta}{dx}$ when $x=272$ feet.

![A building is shown with height 225 ft. A triangle is made with the building height as the opposite side from the angle θ. The adjacent side has length x.](images/CNX_Calc_Figure_03_07_209.jpg)

**38.** **[T]** A pole stands 75 feet tall. An angle $theta$ is formed when wires of various lengths of $x$ feet are attached from the ground to the top of the pole, as shown in the following figure. Find the rate of change of the angle $\frac{dtheta}{dx}$ when a wire of length 90 feet is attached.

![A flagpole is shown with height 75 ft. A triangle is made with the flagpole height as the opposite side from the angle θ. The hypotenuse has length x.](images/CNX_Calc_Figure_03_07_210.jpg)

**Solution.** $-0.0168$ radians per foot

**39.** **[T]** A television camera at ground level is 2000 feet away from the launching pad of a space rocket that is set to take off vertically, as seen in the following figure. The angle of elevation of the camera can be found by $theta={\tan  }^{-1}(\frac{x}{2000}),$ where $x$ is the height of the rocket. Find the rate of change of the angle of elevation after launch when the camera and the rocket are 5000 feet apart.

![A rocket is shown with in the air with the distance from its nose to the ground being x. A triangle is made with the rocket height as the opposite side from the angle θ. The adjacent side has length 2000.](images/CNX_Calc_Figure_03_07_211.jpg)

**40.** **[T]** A local movie theater with a 30-foot-high screen that is 10 feet above a person’s eye level when seated has a viewing angle $theta$ (in radians) given by $theta={\cot  }^{-1}\frac{x}{40}-{\cot  }^{-1}\frac{x}{10},$

where $x$ is the distance in feet away from the movie screen that the person is sitting, as shown in the following figure.

![A person is shown with a right triangle coming from their eye (the right angle being on the opposite side from the eye), with height 10 and base x. There is a line drawn from the eye to the top of the screen, which makes an angle θ with the triangle’s hypotenuse. The screen has a height of 30.](images/CNX_Calc_Figure_03_07_212.jpg)

1. Find $\frac{dtheta}{dx}.$
2. Evaluate $\frac{dtheta}{dx}$ for $x=5,10,15,$ and 20.
3. Interpret the results in b..
4. Evaluate $\frac{dtheta}{dx}$ for $x=25,30,35,$ and 40
5. Interpret the results in d. At what distance $x$ should the person sit to maximize his or her viewing angle?

**Solution.** a. $\frac{dtheta}{dx}=\frac{10}{100+{x}^{2}}-\frac{40}{1600+{x}^{2}}$ b. $\frac{18}{325},\frac{9}{340},\frac{42}{4745},0$ c. As a person moves farther away from the screen, the viewing angle is increasing, which implies that as he or she moves farther away, his or her screen vision is widening. d. $-\frac{54}{12905},-\frac{3}{500},-\frac{198}{29945},-\frac{9}{1360}$ e. As the person moves beyond 20 feet from the screen, the viewing angle is decreasing. The optimal distance the person should stand for maximizing the viewing angle is 20 feet.


## 3.8. Implicit Differentiation


**Learning Objectives.**

- Find the derivative of a complicated function by using implicit differentiation.
- Use implicit differentiation to determine the equation of a tangent line.

We have already studied how to find equations of tangent lines to functions and the rate of change of a function at a specific point. In all these cases we had the explicit equation for the function and differentiated these functions explicitly. Suppose instead that we want to determine the equation of a tangent line to an arbitrary curve or the rate of change of an arbitrary curve at a point. In this section, we solve these problems by finding the derivatives of functions that define $y$ implicitly in terms of $x.$

### Implicit Differentiation

In most discussions of math, if the dependent variable $y$ is a function of the independent variable $x,$ we express *y* in terms of $x.$ If this is the case, we say that $y$ is an explicit function of $x.$ For example, when we write the equation $y={x}^{2}+1,$ we are defining *y* explicitly in terms of $x.$ On the other hand, if the relationship between the function $y$ and the variable $x$ is expressed by an equation where $y$ is not expressed entirely in terms of $x,$ we say that the equation defines *y* implicitly in terms of $x.$ For example, the equation $y-{x}^{2}=1$ defines the function $y={x}^{2}+1$ implicitly.

Implicit differentiation allows us to find slopes of tangents to curves that are clearly not functions (they fail the vertical line test). We are using the idea that portions of $y$ are functions that satisfy the given equation, but that $y$ is not actually a function of $x.$

In general, an equation defines a function implicitly if the function satisfies that equation. An equation may define many different functions implicitly. For example, the functions

$y=\sqrt{25-{x}^{2}}, y=-\sqrt{25-{x}^{2}},$ and $y=\begin{cases}\sqrt{25-{x}^{2}}\;\text{if}-5<x<0\\-\sqrt{25-{x}^{2}}\;\text{if}\;0<x<25\end{cases},$ which are illustrated in Figure 3.29, are just three of the many functions defined implicitly by the equation ${x}^{2}+{y}^{2}=25.$

![The equation ${x}^{2}+{y}^{2}=25$ defines many functions implicitly.](images/CNX_Calc_Figure_03_08_001.jpg)

If we want to find the slope of the line tangent to the graph of ${x}^{2}+{y}^{2}=25$ at the point $(3,4),$ we could evaluate the derivative of the function $y=\sqrt{25-{x}^{2}}$ at $x=3.$ On the other hand, if we want the slope of the tangent line at the point $(3,-4),$ we could use the derivative of $y=-\sqrt{25-{x}^{2}}.$ However, it is not always easy to solve for a function defined implicitly by an equation. Fortunately, the technique of *implicit differentiation* allows us to find the derivative of an implicitly defined function without ever solving for the function explicitly. The process of finding $\frac{dy}{dx}$ using implicit differentiation is described in the following problem-solving strategy.

> **Implicit Differentiation.** To perform implicit differentiation on an equation that defines a function $y$ implicitly in terms of a variable $x,$ use the following steps:
> 1. Take the derivative of both sides of the equation. Keep in mind that *y* is a function of *x*. Consequently, whereas $\frac{d}{dx}(\sin  \;x)=\cos  \;x,\frac{d}{dx}(\sin  \;y)=\cos  \;y\frac{dy}{dx}$ because we must use the chain rule to differentiate $\sin  \;y$ with respect to $x.$
> 2. Rewrite the equation so that all terms containing $\frac{dy}{dx}$ are on the left and all terms that do not contain $\frac{dy}{dx}$ are on the right.
> 3. Factor out $\frac{dy}{dx}$ on the left.
> 4. Solve for $\frac{dy}{dx}$ by dividing both sides of the equation by an appropriate algebraic expression.

**Example 3.68.** *Using Implicit Differentiation.* Assuming that $y$ is defined implicitly by the equation ${x}^{2}+{y}^{2}=25,$ find $\frac{dy}{dx}.$

**Solution.** Follow the steps in the problem-solving strategy.

$$\begin{matrix}\frac{d}{dx}({x}^{2}+{y}^{2}) & = & \frac{d}{dx}(25) &  &  & \text{Step 1. Differentiate both sides of the equation.}\\\frac{d}{dx}({x}^{2})+\frac{d}{dx}({y}^{2}) & = & 0 &  &  & \begin{matrix}\text{Step 1.1. Use the sum rule on the left.}\\\text{On the right}\;\frac{d}{dx}(25)=0.\end{matrix}\\2x+2y\frac{dy}{dx} & = & 0 &  &  & \begin{matrix}\text{Step 1.2. Take the derivatives, so}\;\frac{d}{dx}({x}^{2})=2x\\\text{and}\;\frac{d}{dx}({y}^{2})=2y\frac{dy}{dx}.\end{matrix}\\2y\frac{dy}{dx} & = & -2x &  &  & \begin{matrix}\text{Step 2. Keep the terms with}\;\frac{dy}{dx}\;\text{on the left.}\\\text{Move the remaining terms to the right.}\end{matrix}\\\frac{dy}{dx} & = & -\frac{x}{y} &  &  & \begin{matrix}\text{Step 4. Divide both sides of the equation by}\\2y.\;\text{(Step 3 does not apply in this case.)}\end{matrix}\end{matrix}$$

**Analysis.** Note that the resulting expression for $\frac{dy}{dx}$ is in terms of both the independent variable $x$ and the dependent variable $y.$ Although in some cases it may be possible to express $\frac{dy}{dx}$ in terms of $x$ only, it is generally not possible to do so.

**Example 3.69.** *Using Implicit Differentiation and the Product Rule.* Assuming that $y$ is defined implicitly by the equation ${x}^{3}\;\sin  \;y+y=4x+3,$ find $\frac{dy}{dx}.$

**Solution.** $$\begin{matrix}\frac{d}{dx}({x}^{3}\sin  \;y+y) & = & \frac{d}{dx}(4x+3) &  &  & \text{Step 1: Differentiate both sides of the equation.}\\\frac{d}{dx}({x}^{3}\sin  \;y)+\frac{d}{dx}(y) & = & 4 &  &  & \begin{matrix}\text{Step 1.1: Apply the sum rule on the left.}\\\text{On the right,}\;\frac{d}{dx}(4x+3)=4.\end{matrix}\\(\frac{d}{dx}({x}^{3})\cdot  \sin  \;y+\frac{d}{dx}(\sin  \;y)\cdot  {x}^{3})+\frac{dy}{dx} & = & 4 &  &  & \begin{matrix}\text{Step 1.2: Use the product rule to find}\\\frac{d}{dx}({x}^{3}\sin  \;y).\;\text{Observe that}\;\frac{d}{dx}(y)=\frac{dy}{dx}.\end{matrix}\\3{x}^{2}\sin  \;y+(\cos  \;y\frac{dy}{dx})\cdot  {x}^{3}+\frac{dy}{dx} & = & 4 &  &  & \begin{matrix}\text{Step 1.3: We know}\;\frac{d}{dx}({x}^{3})=3{x}^{2}.\;\text{Use the}\\\text{chain rule to obtain}\;\frac{d}{dx}(\sin  \;y)=\cos  \;y\frac{dy}{dx}.\end{matrix}\\{\text{x}}^{3}\cos  \;y\frac{dy}{dx}+\frac{dy}{dx} & = & 4-3{x}^{2}\sin  \;y &  &  & \begin{matrix}\text{Step 2: Keep all terms containing}\;\frac{dy}{dx}\;\text{on the}\\\text{left. Move all other terms to the right.}\end{matrix}\\\frac{dy}{dx}({\text{x}}^{3}\cos  \;y+1) & = & 4-3{x}^{2}\sin  \;y &  &  & \text{Step 3: Factor out}\;\frac{dy}{dx}\;\text{on the left.}\\\frac{dy}{dx} & = & \frac{4-3{x}^{2}\sin  \;y}{{x}^{3}\cos  \;y+1} &  &  & \begin{matrix}\text{Step 4: Solve for}\;\frac{dy}{dx}\;\text{by dividing both sides of}\\\text{the equation by}\;{\text{x}}^{3}\cos  \;y+1.\end{matrix}\end{matrix}$$

**Example 3.70.** *Using Implicit Differentiation to Find a Second Derivative.* Find $\frac{{d}^{2}y}{d{x}^{2}}$ if ${x}^{2}+{y}^{2}=25.$

**Solution.** In Example 3.68, we showed that $\frac{dy}{dx}=-\frac{x}{y}.$ We can take the derivative of both sides of this equation to find $\frac{{d}^{2}y}{d{x}^{2}}.$

$$\begin{matrix}\frac{{d}^{2}y}{d{x}^{2}} & =\frac{d}{dx}(-\frac{x}{y}) &  &  & \text{Differentiate both sides of}\;\frac{dy}{dx}=-\frac{x}{y}.\\ & =-\frac{(1\cdot  y-x\frac{dy}{dx})}{{y}^{2}} &  &  & \text{Use the quotient rule to find}\;\frac{d}{dy}(-\frac{x}{y}).\\ & =\frac{-y+x\frac{dy}{dx}}{{y}^{2}} &  &  & \text{Simplify.}\\ & =\frac{-y+x(-\frac{x}{y})}{{y}^{2}} &  &  & \text{Substitute}\;\frac{dy}{dx}=-\frac{x}{y}.\\ & =\frac{-{y}^{2}-{x}^{2}}{{y}^{3}} &  &  & \text{Simplify.}\end{matrix}$$

At this point we have found an expression for $\frac{{d}^{2}y}{d{x}^{2}}.$ If we choose, we can simplify the expression further by recalling that ${x}^{2}+{y}^{2}=25$ and making this substitution in the numerator to obtain $\frac{{d}^{2}y}{d{x}^{2}}=-\frac{25}{{y}^{3}}.$

**Checkpoint 3.48.** Find $\frac{dy}{dx}$ for $y$ defined implicitly by the equation $4{x}^{5}+\tan  \;y={y}^{2}+5x.$

**Solution.** $\frac{dy}{dx}=\frac{5-20{x}^{4}}{{\sec  }^{2}y-2y}$

**Hint.** Follow the problem solving strategy, remembering to apply the chain rule to differentiate $\tan$ and ${y}^{2}.$

### Finding Tangent Lines Implicitly

Now that we have seen the technique of implicit differentiation, we can apply it to the problem of finding equations of tangent lines to curves described by equations.

**Example 3.71.** *Finding a Tangent Line to a Circle.* Find an equation of the line tangent to the curve ${x}^{2}+{y}^{2}=25$ at the point $(3,-4).$

**Solution.** Although we could find this equation without using implicit differentiation, using that method makes it much easier. In Example 3.68, we found $\frac{dy}{dx}=-\frac{x}{y}.$

The slope of the tangent line is found by substituting $(3,-4)$ into this expression. Consequently, the slope of the tangent line is $\frac{dy}{dx}|\begin{matrix}\\{}_{(3,-4)}\end{matrix}=-\frac{3}{-4}=\frac{3}{4}.$

Using the point $(3,-4)$ and the slope $\frac{3}{4}$ in the point-slope equation of the line, we obtain the equation $y=\frac{3}{4}x-\frac{25}{4}$ (Figure 3.30).

![The line $y=\frac{3}{4}x-\frac{25}{4}$ is tangent to ${x}^{2}+{y}^{2}=25$ at the point (3, −4).](images/CNX_Calc_Figure_03_08_002.jpg)

**Example 3.72.** *Finding the Equation of the Tangent Line to a Curve.* Find an equation of the line tangent to the graph of ${y}^{3}+{x}^{3}-3xy=0$ at the point $(\frac{3}{2},\frac{3}{2})$ (Figure 3.31). This curve is known as the folium (or leaf) of Descartes.

![Finding the tangent line to the folium of Descartes at $(\frac{3}{2},\frac{3}{2}).$](images/CNX_Calc_Figure_03_08_003.jpg)

**Solution.** Begin by finding $\frac{dy}{dx}.$

$$\begin{matrix}\frac{d}{dx}({y}^{3}+{x}^{3}-3xy) & = & \frac{d}{dx}(0)\\3{y}^{2}\frac{dy}{dx}+3{x}^{2}-(3y+\frac{dy}{dx}3x) & = & 0\\\frac{dy}{dx} & = & \frac{3y-3{x}^{2}}{3{y}^{2}-3x}.\end{matrix}$$

Next, substitute $(\frac{3}{2},\frac{3}{2})$ into $\frac{dy}{dx}=\frac{3y-3{x}^{2}}{3{y}^{2}-3x}$ to find the slope of the tangent line:

$$\frac{dy}{dx}|\begin{matrix}\\{}_{(\frac{3}{2},\frac{3}{2})}\end{matrix}=-1.$$

Finally, substitute into the point-slope equation of the line to obtain

$$y=-x+3.$$

**Example 3.73.** *Applying Implicit Differentiation.* In a simple video game, a rocket travels in an elliptical orbit whose path is described by the equation $4{x}^{2}+25{y}^{2}=100.$ The rocket can fire missiles along lines tangent to its path. The object of the game is to destroy an incoming asteroid traveling along the positive *x*-axis toward $(0,0).$ If the rocket fires a missile when it is located at $(3,\frac{8}{5}),$ where will it intersect the *x*-axis?

**Solution.** To solve this problem, we must determine where the line tangent to the graph of

$4{x}^{2}+25{y}^{2}=100$ at $(3,\frac{8}{5})$ intersects the *x*-axis. Begin by finding $\frac{dy}{dx}$ implicitly.

Differentiating, we have

$$8x+50y\frac{dy}{dx}=0.$$

Solving for $\frac{dy}{dx},$ we have

$$\frac{dy}{dx}=-\frac{4x}{25y}.$$

The slope of the tangent line is $\frac{dy}{dx}|{}_{(3,\frac{8}{5})}=-\frac{3}{10}.$ The equation of the tangent line is $y=-\frac{3}{10}x+\frac{5}{2}.$ To determine where the line intersects the *x*-axis, solve $0=-\frac{3}{10}x+\frac{5}{2}.$ The solution is $x=\frac{25}{3}.$ The missile intersects the *x*-axis at the point $(\frac{25}{3},0).$

**Checkpoint 3.49.** Find an equation of the line tangent to the hyperbola ${x}^{2}-{y}^{2}=16$ at the point $(5,3).$

**Solution.** $y=\frac{5}{3}x-\frac{16}{3}$

**Hint.** $\frac{dy}{dx}=\frac{x}{y}$

### Key Concepts

- We use implicit differentiation to find derivatives of implicitly defined functions (functions defined by equations).
- By using implicit differentiation, we can find the equation of a tangent line to the graph of a curve.

### Exercises

For the following exercises, use implicit differentiation to find $\frac{dy}{dx}.$

**1.** ${x}^{2}-{y}^{2}=4$

**2.** $6{x}^{2}+3{y}^{2}=12$

**Solution.** $\frac{dy}{dx}=\frac{-2x}{y}$

**3.** ${x}^{2}y=y-7$

**4.** $3{x}^{3}+9x{y}^{2}=5{x}^{3}$

**Solution.** $\frac{dy}{dx}=\frac{x}{3y}-\frac{y}{2x}$

**5.** $xy-\cos  \;(xy)=1$

**6.** $y\sqrt{x+4}=xy+8$

**Solution.** $\frac{dy}{dx}=\frac{y-\frac{y}{2\sqrt{x+4}}}{\sqrt{x+4}-x}$

**7.** $-xy-2=\frac{x}{7}$

**8.** $y\;\sin  \;(xy)={y}^{2}-2$

**Solution.** $\frac{dy}{dx}=\frac{{y}^{2}\cos  \;(xy)}{2y-\sin  \;(xy)-xy\;\cos  \;(xy)}$

**9.** ${(xy)}^{2}+3x={y}^{2}$

**10.** ${x}^{3}y+x{y}^{3}=-8$

**Solution.** $\frac{dy}{dx}=\frac{-3{x}^{2}y-{y}^{3}}{{x}^{3}+3x{y}^{2}}$

For the following exercises, find an equation of the tangent line to the graph of the given equation at the indicated point. Use a calculator or computer software to graph the function and the tangent line.

**11.** **[T]** ${x}^{4}y-x{y}^{3}=-2,(-1,-1)$

**12.** **[T]** ${x}^{2}{y}^{2}+5xy=14,(2,1)$

**Solution.**

![The graph has a crescent in each of the four quadrants. There is a straight line marked T(x) with slope −1/2 and y intercept 2.](images/CNX_Calc_Figure_03_08_202.jpg)

$y=\frac{-1}{2}x+2$

**13.** **[T]** $\tan  \;(xy)=y,(\frac{pi}{4},1)$

**14.** **[T]** $x{y}^{2}+\sin  \;(piy)-2{x}^{2}=10,(2,-3)$

**Solution.**

![The graph has two curves, one in the first quadrant and one in the fourth quadrant. They are symmetric about the x axis. The curve in the first quadrant goes from (0.3, 5) to (1.5, 3.5) to (5, 4). There is a straight line marked T(x) with slope 1/(π + 12) and y intercept −(3π + 38)/(π + 12).](images/CNX_Calc_Figure_03_08_204.jpg)

$y=\frac{1}{pi+12}x-\frac{3pi+38}{pi+12}$

**15.** **[T]** $\frac{x}{y}+5x-7=-\frac{3}{4}y,(1,2)$

**16.** **[T]** $xy+\sin  \;(x)=1,(\frac{pi}{2},0)$

**Solution.**

![The graph starts in the third quadrant near (−5, 0), remains near 0 until x = −4, at which point it decreases until it reaches near (0, −5). There is an asymptote at x = 0. The graph begins again near (0, 5) decreases to (1, 0) and then increases a little bit before decreasing to be near (5, 0). There is a straight line marked T(x) that coincides with y = 0.](images/CNX_Calc_Figure_03_08_206.jpg)

$y=0$

**17.** **[T]** The graph of a folium of Descartes with equation $2{x}^{3}+2{y}^{3}-9xy=0$ is given in the following graph.

![A folium is graphed which has equation 2x3 + 2y3 – 9xy = 0. It crosses over itself at (0, 0).](images/CNX_Calc_Figure_03_08_207.jpg)

1. Find an equation of the tangent line at the point $(2,1).$ Graph the tangent line along with the folium.
2. Find an equation of the normal line to the tangent line in a. at the point $(2,1).$

**18.** For the equation ${x}^{2}+2xy-3{y}^{2}=0,$

1. Find an equation of the normal to the tangent line at the point $(1,1).$
2. At what other point does the normal line in a. intersect the graph of the equation?

**Solution.** a. $y=-x+2$ b. $(3,-1)$

**19.** Find all points on the graph of ${y}^{3}-27y={x}^{2}-90$ at which the tangent line is vertical.

**20.** For the equation ${x}^{2}+xy+{y}^{2}=7,$

1. Find the $x$-intercept(s).
2. Find the slope of the tangent line(s) at the *x*-intercept(s).
3. What does the value(s) in b. indicate about the tangent line(s)?

**Solution.** a. $(\pm \sqrt{7},0)$ b. $-2$ c. They are parallel since the slope is the same at both intercepts.

**21.** Find an equation of the tangent line to the graph of the equation ${\sin  }^{-1}x+{\sin  }^{-1}y=\frac{pi}{6}$ at the point $(0,\frac{1}{2}).$

**22.** Find an equation of the tangent line to the graph of the equation ${\tan  }^{-1}(x+y)={x}^{2}+\frac{pi}{4}$ at the point $(0,1).$

**Solution.** $y=-x+1$

**23.** Find ${y}^{\prime }$ and ${y}^{\prime\prime }$ for ${x}^{2}+6xy-2{y}^{2}=3.$

**24.** **[T]** The number of cell phones produced when $x$ dollars is spent on labor and $y$ dollars is spent on capital invested by a manufacturer can be modeled by the equation $60{x}^{3\text{/}4}{y}^{1\text{/}4}=3240.$

1. Find $\frac{dy}{dx}$ and evaluate at the point $(81,16).$
2. Interpret the result of a.

**Solution.** a. $-0.5926$ b. When `$`81 is spent on labor and `$`16 is spent on capital, the amount spent on capital is decreasing by `$`0.5926 per `$`1 spent on labor.

**25.** **[T]** The number of cars produced when $x$ dollars is spent on labor and $y$ dollars is spent on capital invested by a manufacturer can be modeled by the equation $30{x}^{1\text{/}3}{y}^{2\text{/}3}=360.$

(Both $x$ and $y$ are measured in thousands of dollars.)

1. Find $\frac{dy}{dx}$ and evaluate at the point $(27,8).$
2. Interpret the result of a.

**26.** The volume of a right circular cone of radius $x$ and height $y$ is given by $V=\frac{1}{3}pi{x}^{2}y.$ Suppose that the volume of the cone is a constant. Find $\frac{dy}{dx}$ when $x=4$ and $y=16.$

**Solution.** $-8$

For the following exercises, consider a closed rectangular box with a square base with side $x$ and height $y.$

**27.** Find an equation for the surface area of the rectangular box, $S(x,y).$

**28.** If the surface area of the rectangular box is 78 square feet, find $\frac{dy}{dx}$ when $x=3$ feet and $y=5$ feet.

**Solution.** $-2.67$

For the following exercises, use implicit differentiation to determine ${y}^{\prime }.$ Does the answer agree with the formulas we have previously determined?

**29.** $x=\sin  \;y$

**30.** $x=\cos  \;y$

**Solution.** ${y}^{\prime }=-\frac{1}{\sqrt{1-{x}^{2}}}$

**31.** $x=\tan  \;y$

### Key Terms

- **implicit differentiation** — is a technique for computing $\frac{dy}{dx}$ for a function defined by an equation, accomplished by differentiating both sides of the equation (remembering to treat the variable $y$ as a function) and solving for $\frac{dy}{dx}$


## 3.9. Derivatives of Exponential and Logarithmic Functions


**Learning Objectives.**

- Find the derivative of exponential functions.
- Find the derivative of logarithmic functions.
- Use logarithmic differentiation to determine the derivative of a function.

So far, we have learned how to differentiate a variety of functions, including trigonometric, inverse, and implicit functions. In this section, we explore derivatives of exponential and logarithmic functions. As we discussed in Introduction to Functions and Graphs, exponential functions play an important role in modeling population growth and the decay of radioactive materials. Logarithmic functions can help rescale large quantities and are particularly helpful for rewriting complicated expressions.

### Derivative of the Exponential Function

Just as when we found the derivatives of other functions, we can find the derivatives of exponential and logarithmic functions using formulas. As we develop these formulas, we need to make certain basic assumptions. The proofs that these assumptions hold are beyond the scope of this course.

First of all, we begin with the assumption that the function $B(x)={b}^{x},b>0,$ is defined for every real number and is continuous. In previous courses, the values of exponential functions for all rational numbers were defined—beginning with the definition of ${b}^{n},$ where $n$ is a positive integer—as the product of $b$ multiplied by itself $n$ times. Later, we defined ${b}^{0}=1,{b}^{-n}=\frac{1}{{b}^{n}},$ for a positive integer $n,$ and ${b}^{s\text{/}t}=(\sqrt[t]{b}{)}^{s}$ for positive integers $s$ and $t.$ These definitions leave open the question of the value of ${b}^{r}$ where $r$ is an arbitrary real number. By assuming the *continuity* of $B(x)={b}^{x},b>0,$ we may interpret ${b}^{r}$ as $\lim_{x\to r}{b}^{x}$ where the values of $x$ as we take the limit are rational. For example, we may view ${4}^{pi}$ as the number satisfying

$$\begin{matrix}{4}^{3}<{4}^{pi}<{4}^{4},{4}^{3.1}<{4}^{pi}<{4}^{3.2},{4}^{3.14}<{4}^{pi}<{4}^{3.15},\\{4}^{3.141}<{4}^{pi}<{4}^{3.142},{4}^{3.1415}<{4}^{pi}<{4}^{3.1416}\text{,}\dots .\end{matrix}$$

As we see in the following table, ${4}^{pi}\approx 77.88.$

| $x$ | ${4}^{x}$ | $x$ | ${4}^{x}$ |
|---|---|---|---|
| $3$ |  | $3.141593$ |  |
| $3.1$ |  | $3.1416$ |  |
| $3.14$ |  | $3.142$ |  |
| $3.141$ |  | $3.15$ |  |
| $3.1415$ |  | $3.2$ |  |
| $3.14159$ |  | $4$ |  |

We also assume that for $B(x)={b}^{x},b>0,$ the value ${B}^{\prime }(0)$ of the derivative exists. In this section, we show that by making this one additional assumption, it is possible to prove that the function $B(x)$ is differentiable everywhere.

We make one final assumption: that there is a unique value of $b>0$ for which ${B}^{\prime }(0)=1.$ We define $e$ to be this unique value, as we did in Introduction to Functions and Graphs. Figure 3.32 provides graphs of the functions $y={2}^{x},y={3}^{x},y={2.7}^{x},$ and $y={2.8}^{x}.$ A visual estimate of the slopes of the tangent lines to these functions at 0 provides evidence that the value of *e* lies somewhere between 2.7 and 2.8. The function $E(x)={e}^{x}$ is called the *natural exponential function*. Its inverse, $L(x)={\log  }_{e}x=\ln  \;x$ is called the *natural logarithmic function*.

![The graph of $E(x)={e}^{x}$ is between $y={2}^{x}$ and $y={3}^{x}.$](images/CNX_Calc_Figure_03_09_001.jpg)

For a better estimate of $e,$ we may construct a table of estimates of ${B}^{\prime }(0)$ for functions of the form $B(x)={b}^{x}.$ Before doing this, recall that

$${B}^{\prime }(0)=\lim_{x\to 0}\frac{{b}^{x}-{b}^{0}}{x-0}=\lim_{x\to 0}\frac{{b}^{x}-1}{x}\approx \frac{{b}^{x}-1}{x}$$

for values of $x$ very close to zero. For our estimates, we choose $x=0.00001$ and $x=-0.00001$ to obtain the estimate

$$\frac{{b}^{-0.00001}-1}{-0.00001}<{B}^{\prime }(0)<\frac{{b}^{0.00001}-1}{0.00001}.$$

See the following table.

| $b$ | $\frac{{b}^{-0.00001}-1}{-0.00001}<{B}^{\prime }(0)<\frac{{b}^{0.00001}-1}{0.00001}$ | $b$ | $\frac{{b}^{-0.00001}-1}{-0.00001}<{B}^{\prime }(0)<\frac{{b}^{0.00001}-1}{0.00001}$ |
|---|---|---|---|
| $2$ | $0.693145<{B}^{\prime }(0)<0.69315$ | $2.7183$ | $1.000002<{B}^{\prime }(0)<1.000012$ |
| $2.7$ | $0.993247<{B}^{\prime }(0)<0.993257$ | $2.719$ | $1.000259<{B}^{\prime }(0)<1.000269$ |
| $2.71$ | $0.996944<{B}^{\prime }(0)<0.996954$ | $2.72$ | $1.000627<{B}^{\prime }(0)<1.000637$ |
| $2.718$ | $0.999891<{B}^{\prime }(0)<0.999901$ | $2.8$ | $1.029614<{B}^{\prime }(0)<1.029625$ |
| $2.7182$ | $0.999965<{B}^{\prime }(0)<0.999975$ | $3$ | $1.098606<{B}^{\prime }(0)<1.098618$ |

The evidence from the table suggests that $2.7182<e<2.7183.$

The graph of $E(x)={e}^{x}$ together with the line $y=x+1$ are shown in Figure 3.33. This line is tangent to the graph of $E(x)={e}^{x}$ at $x=0.$

![The tangent line to $E(x)={e}^{x}$ at $x=0$ has slope 1.](images/CNX_Calc_Figure_03_09_002.jpg)

Now that we have laid out our basic assumptions, we begin our investigation by exploring the derivative of $B(x)={b}^{x},b>0.$ Recall that we have assumed that ${B}^{\prime }(0)$ exists. By applying the limit definition to the derivative we conclude that

$${B}^{\prime }(0)=\lim_{h\to 0}\frac{{b}^{0+h}-{b}^{0}}{h}=\lim_{h\to 0}\frac{{b}^{h}-1}{h}.$$

Turning to ${B}^{\prime }(x),$ we obtain the following.

$$\begin{matrix}{B}^{\prime }(x) & =\lim_{h\to 0}\frac{{b}^{x+h}-{b}^{x}}{h} &  &  & \text{Apply the limit definition of the derivative.}\\ & =\lim_{h\to 0}\frac{{b}^{x}{b}^{h}-{b}^{x}}{h} &  &  & \text{Note that}\;{b}^{x+h}={b}^{x}{b}^{h}.\\ & =\lim_{h\to 0}\frac{{b}^{x}({b}^{h}-1)}{h} &  &  & \text{Factor out}\;{b}^{x}.\\ & ={b}^{x}\lim_{h\to 0}\frac{{b}^{h}-1}{h} &  &  & \text{Apply a property of limits.}\\ & ={b}^{x}{B}^{\prime }(0) &  &  & \text{Use}\;{B}^{\prime }(0)=\lim_{h\to 0}\frac{{b}^{0+h}-{b}^{0}}{h}=\lim_{h\to 0}\frac{{b}^{h}-1}{h}.\end{matrix}$$

We see that on the basis of the assumption that $B(x)={b}^{x}$ is differentiable at $0,B(x)$ is not only differentiable everywhere, but its derivative is

$${B}^{\prime }(x)={b}^{x}{B}^{\prime }(0).$$

For $E(x)={e}^{x},{E}^{\prime }(0)=1.$ Thus, we have ${E}^{\prime }(x)={e}^{x}.$ (The value of ${B}^{\prime }(0)$ for an arbitrary function of the form $B(x)={b}^{x},b>0,$ will be derived later.)

> **Derivative of the Natural Exponential Function.** Let $E(x)={e}^{x}$ be the natural exponential function. Then
> $${E}^{\prime }(x)={e}^{x}.$$
> In general,
> $$\frac{d}{dx}({e}^{g(x)})={e}^{g(x)}{g}^{\prime }(x).$$

**Example 3.74.** *Derivative of an Exponential Function.* Find the derivative of $f(x)={e}^{\tan  (2x)}.$

**Solution.** Using the derivative formula and the chain rule,

$$\begin{matrix}{f}^{\prime }(x) & ={e}^{\tan  \;(2x)}\frac{d}{dx}(\tan  \;(2x))\\ & ={e}^{\tan  (2x)}{\sec  }^{2}(2x)\cdot  2.\end{matrix}$$

**Example 3.75.** *Combining Differentiation Rules.* Find the derivative of $y=\frac{{e}^{{x}^{2}}}{x}.$

**Solution.** Use the derivative of the natural exponential function, the quotient rule, and the chain rule.

$$\begin{matrix}{y}^{\prime } & =\frac{({e}^{{x}^{2}}\cdot  2)x\cdot  x-1\cdot  {e}^{{x}^{2}}}{{x}^{2}} &  &  & \text{Apply the quotient rule.}\\ & =\frac{{e}^{{x}^{2}}(2{x}^{2}-1)}{{x}^{2}} &  &  & \text{Simplify.}\end{matrix}$$

**Checkpoint 3.50.** Find the derivative of $h(x)=x{e}^{2x}.$

**Solution.** ${h}^{\prime }(x)={e}^{2x}+2x{e}^{2x}$

**Hint.** Don’t forget to use the product rule.

**Example 3.76.** *Applying the Natural Exponential Function.* A colony of mosquitoes has an initial population of 1000. After $t$ days, the population is given by $A(t)=1000{e}^{0.3t}.$ Show that the ratio of the rate of change of the population, ${A}^{\prime }(t),$ to the population, $A(t)$ is constant.

**Solution.** First find ${A}^{\prime }(t).$ By using the chain rule, we have ${A}^{\prime }(t)=300{e}^{0.3t}.$ Thus, the ratio of the rate of change of the population to the population is given by

$$\frac{{A}^{'}(t)}{A(t)}=\frac{300{e}^{0.3t}}{1000{e}^{0.3t}}=0.3.$$

The ratio of the rate of change of the population to the population is the constant 0.3.

**Checkpoint 3.51.** If $A(t)=1000{e}^{0.3t}$ describes the mosquito population after $t$ days, as in the preceding example, what is the rate of change of $A(t)$ after 4 days?

**Solution.** 996

**Hint.** Find ${A}^{\prime }(4).$

### Derivative of the Logarithmic Function

Now that we have the derivative of the natural exponential function, we can use implicit differentiation to find the derivative of its inverse, the natural logarithmic function.

> **The Derivative of the Natural Logarithmic Function.** If $x>0$ and $y=\ln  \;x,$ then
> $$\frac{dy}{dx}=\frac{1}{x}.$$
> More generally, let $g(x)$ be a differentiable function. For all values of $x$ for which $g(x)>0,$ the derivative of $h(x)=\ln  \;(g(x))$ is given by
> $${h}^{\prime }(x)=\frac{1}{g(x)}{g}^{\prime }(x).$$

#### Proof

If $x>0$ and $y=\ln  \;x,$ then ${e}^{y}=x.$ Differentiating both sides of this equation results in the equation

$${e}^{y}\frac{dy}{dx}=1.$$

Solving for $\frac{dy}{dx}$ yields

$$\frac{dy}{dx}=\frac{1}{{e}^{y}}.$$

Finally, we substitute $x={e}^{y}$ to obtain

$$\frac{dy}{dx}=\frac{1}{x}.$$

We may also derive this result by applying the inverse function theorem, as follows. Since $y=g(x)=\ln  \;x$ is the inverse of $f(x)={e}^{x},$ by applying the inverse function theorem we have

$$\frac{dy}{dx}=\frac{1}{{f}^{\prime }(g(x))}=\frac{1}{{e}^{\ln  \;x}}=\frac{1}{x}.$$

Using this result and applying the chain rule to $h(x)=\ln  \;(g(x))$ yields

$${h}^{\prime }(x)=\frac{1}{g(x)}{g}^{\prime }(x).$$

□

The graph of $y=\ln  \;x$ and its derivative $\frac{dy}{dx}=\frac{1}{x}$ are shown in Figure 3.34.

![$\text{The function}\;y=\ln  \;x$ is increasing on $(0,\text{+}\infty ).$ Its derivative $y\prime =\frac{1}{x}$ is greater than zero on $(0,\text{+}\infty ).$](images/CNX_Calc_Figure_03_09_003.jpg)

**Example 3.77.** *Taking a Derivative of a Natural Logarithm.* Find the derivative of $f(x)=\ln  \;({x}^{3}+3x-4).$

**Solution.** Use Section 3.9 directly.

$$\begin{matrix}{f}^{\prime }(x) & =\frac{1}{{x}^{3}+3x-4}\cdot  (3{x}^{2}+3) &  &  & \text{Use}\;g(x)={x}^{3}+3x-4\;\text{in}\;{h}^{\prime }(x)=\frac{1}{g(x)}{g}^{\prime }(x).\\ & =\frac{3{x}^{2}+3}{{x}^{3}+3x-4} &  &  & \text{Rewrite.}\end{matrix}$$

**Example 3.78.** *Using Properties of Logarithms in a Derivative.* Find the derivative of $f(x)=\ln  \;(\frac{{x}^{2}\sin  \;x}{2x+1}).$

**Solution.** At first glance, taking this derivative appears rather complicated. However, by using the properties of logarithms prior to finding the derivative, we can make the problem much simpler.

$$\begin{matrix}f(x) & = & \ln  \;(\frac{{x}^{2}\sin  \;x}{2x+1})=2\;\ln  \;x+\ln  \;(\sin  \;x)-\ln  \;(2x+1) &  &  & \text{Apply properties of logarithms.}\\{f}^{\prime }(x) & = & \frac{2}{x}+\cot  \;x-\frac{2}{2x+1} &  &  & \text{Apply sum rule and}\;{h}^{\prime }(x)=\frac{1}{g(x)}{g}^{\prime }(x).\end{matrix}$$

**Checkpoint 3.52.** Differentiate: $f(x)=\ln  {(3x+2)}^{5}.$

**Solution.** ${f}^{\prime }(x)=\frac{15}{3x+2}$

**Hint.** Use a property of logarithms to simplify before taking the derivative.

Now that we can differentiate the natural logarithmic function, we can use this result to find the derivatives of $y=lo{g}_{b}x$ and $y={b}^{x}$ for $b>0,b\ne 1.$

> **Derivatives of General Exponential and Logarithmic Functions.** Let $b>0,b\ne 1,$ and let $g(x)$ be a differentiable function.
> 1. If, $y={\log  }_{b}x,$ then
>   $$\frac{dy}{dx}=\frac{1}{x\;\ln  \;b}.$$
>   More generally, if $h(x)={\log  }_{b}(g(x)),$ then for all values of *x* for which $g(x)>0,$
>   $${h}^{\prime }(x)=\frac{{g}^{\prime }(x)}{g(x)\;\ln  \;b}.$$
> 2. If $y={b}^{x},$ then
>   $$\frac{dy}{dx}={b}^{x}\ln  \;b.$$
>   More generally, if $h(x)={b}^{g(x)},$ then
>   $${h}^{\prime }(x)={b}^{g(x)}g\prime (x)\;\ln  \;b.$$

#### Proof

If $y={\log  }_{b}x,$ then ${b}^{y}=x.$ It follows that $\ln  \;({b}^{y})=\ln  \;x.$ Thus $y\;\ln  \;b=\ln  \;x.$ Solving for $y,$ we have $y=\frac{\ln  \;x}{\ln  \;b}.$ Differentiating and keeping in mind that $\ln  \;b$ is a constant, we see that

$$\frac{dy}{dx}=\frac{1}{x\;\ln  \;b}.$$

The derivative in Section 3.9 now follows from the chain rule.

If $y={b}^{x},$ then $\ln  \;y=x\;\ln  \;b.$ Using implicit differentiation, again keeping in mind that $\ln  \;b$ is constant, it follows that $\frac{1}{y}\;\frac{dy}{dx}=\ln  \;b.$ Solving for $\frac{dy}{dx}$ and substituting $y={b}^{x},$ we see that

$$\frac{dy}{dx}=y\;\ln  \;b={b}^{x}\ln  \;b.$$

The more general derivative (Section 3.9) follows from the chain rule.

□

**Example 3.79.** *Applying Derivative Formulas.* Find the derivative of $h(x)=\frac{{3}^{x}}{{3}^{x}+2}.$

**Solution.** Use the quotient rule and Section 3.9.

$$\begin{matrix}{h}^{\prime }(x) & =\frac{{3}^{x}\;\ln  \;3({3}^{x}+2)-{3}^{x}\;\ln  \;3({3}^{x})}{{({3}^{x}+2)}^{2}} &  &  & \text{Apply the quotient rule.}\\ & =\frac{2\cdot  {3}^{x}\;\ln  \;3}{{({3}^{x}+2)}^{2}} &  &  & \text{Simplify.}\end{matrix}$$

**Example 3.80.** *Finding the Slope of a Tangent Line.* Find the slope of the line tangent to the graph of $y={\log  }_{2}(3x+1)$ at $x=1.$

**Solution.** To find the slope, we must evaluate $\frac{dy}{dx}$ at $x=1.$ Using Section 3.9, we see that

$$\frac{dy}{dx}=\frac{3}{(3x+1)\;\ln  \;2}.$$

By evaluating the derivative at $x=1,$ we see that the tangent line has slope

$$\frac{dy}{dx}|\begin{matrix}\\{}_{x=1}\end{matrix}=\frac{3}{4\;\ln  \;2}=\frac{3}{\;\ln  \;16}.$$

**Checkpoint 3.53.** Find the slope for the line tangent to $y={3}^{x}$ at $x=2.$

**Solution.** $9\;\ln  \;(3)$

**Hint.** Evaluate the derivative at $x=2.$

### Logarithmic Differentiation

At this point, we can take derivatives of functions of the form $y={(g(x))}^{n}$ for certain values of $n,$ as well as functions of the form $y={b}^{g(x)},$ where $b>0$ and $b\ne 1.$ Unfortunately, we still do not know the derivatives of functions such as $y={x}^{x}$ or $y={x}^{pi}.$ These functions require a technique called *logarithmic differentiation*, which allows us to differentiate any function of the form $h(x)=g{(x)}^{f(x)}.$ It can also be used to convert a very complex differentiation problem into a simpler one, such as finding the derivative of $y=\frac{x\sqrt{2x+1}}{{e}^{x}{\sin  }^{3}x}.$ We outline this technique in the following problem-solving strategy.

> **Using Logarithmic Differentiation.**
> 1. To differentiate $y=h(x)$ using logarithmic differentiation, take the natural logarithm of both sides of the equation to obtain $\ln  \;y=\ln  \;(h(x)).$
> 2. Use properties of logarithms to expand $\ln  \;(h(x))$ as much as possible.
> 3. Differentiate both sides of the equation. On the left we will have $\frac{1}{y}\;\frac{dy}{dx}.$
> 4. Multiply both sides of the equation by $y$ to solve for $\frac{dy}{dx}.$
> 5. Replace $y$ by $h(x).$

**Example 3.81.** *Using Logarithmic Differentiation.* Find the derivative of $y={(2{x}^{4}+1)}^{\tan  \;x}.$

**Solution.** Use logarithmic differentiation to find this derivative.

$$\begin{matrix}\ln  \;y & = & \ln  {(2{x}^{4}+1)}^{\tan  \;x} &  &  & \text{Step 1. Take the natural logarithm of both sides.}\\\ln  \;y & = & \tan  \;x\;\ln  \;(2{x}^{4}+1) &  &  & \text{Step 2. Expand using properties of logarithms.}\\\frac{1}{y}\;\frac{dy}{dx} & = & {\sec  }^{2}x\;\ln  \;(2{x}^{4}+1)+\frac{8{x}^{3}}{2{x}^{4}+1}\cdot  \tan  \;x &  &  & \begin{matrix}\text{Step 3. Differentiate both sides. Use the}\\\text{product rule on the right.}\end{matrix}\\\frac{dy}{dx} & = & y\cdot  ({\sec  }^{2}x\;\ln  \;(2{x}^{4}+1)+\frac{8{x}^{3}}{2{x}^{4}+1}\cdot  \tan  \;x) &  &  & \text{Step 4. Multiply by}\;y\;\text{on both sides.}\\\frac{dy}{dx} & = & {(2{x}^{4}+1)}^{\tan  \;x}({\sec  }^{2}x\;\ln  \;(2{x}^{4}+1)+\frac{8{x}^{3}}{2{x}^{4}+1}\cdot  \tan  \;x) &  &  & \text{Step 5. Substitute}\;y={(2{x}^{4}+1)}^{\tan  \;x}.\end{matrix}$$

**Example 3.82.** *Using Logarithmic Differentiation.* Find the derivative of $y=\frac{x\sqrt{2x+1}}{{e}^{x}{\sin  }^{3}x}.$

**Solution.** This problem really makes use of the properties of logarithms and the differentiation rules given in this chapter.

$$\begin{matrix}\ln  \;y & = & \ln  \;\frac{x\sqrt{2x+1}}{{e}^{x}{\sin  }^{3}x} &  &  & \text{Step 1. Take the natural logarithm of both sides.}\\\ln  \;y & = & \ln  \;x+\frac{1}{2}\;\ln  \;(2x+1)-x\;\ln  \;e-3\;\ln  \;\sin  \;x &  &  & \text{Step 2. Expand using properties of logarithms.}\\\frac{1}{y}\;\frac{dy}{dx} & = & \frac{1}{x}+\frac{1}{2x+1}-1-3\frac{\cos  \;x}{\sin  \;x} &  &  & \text{Step 3. Differentiate both sides.}\\\frac{dy}{dx} & = & y(\frac{1}{x}+\frac{1}{2x+1}-1-3\;\cot  \;x) &  &  & \text{Step 4. Multiply by}\;y\;\text{on both sides.}\\\frac{dy}{dx} & = & \frac{x\sqrt{2x+1}}{{e}^{x}{\sin  }^{3}x}(\frac{1}{x}+\frac{1}{2x+1}-1-3\;\cot  \;x) &  &  & \text{Step 5. Substitute}\;y=\frac{x\sqrt{2x+1}}{{e}^{x}{\sin  }^{3}x}.\end{matrix}$$

**Example 3.83.** *Extending the Power Rule.* Find the derivative of $y={x}^{r}$ where $r$ is an arbitrary real number.

**Solution.** The process is the same as in Example 3.82, though with fewer complications.

$$\begin{matrix}\ln  \;y & = & \ln  {x}^{r} &  &  & \text{Step 1. Take the natural logarithm of both sides.}\\\ln  \;y & = & r\;\ln  \;x &  &  & \text{Step 2. Expand using properties of logarithms.}\\\frac{1}{y}\;\frac{dy}{dx} & = & r\frac{1}{x} &  &  & \text{Step 3. Differentiate both sides.}\\\frac{dy}{dx} & = & y\frac{r}{x} &  &  & \text{Step 4. Multiply by}\;y\;\text{on both sides.}\\\frac{dy}{dx} & = & {x}^{r}\frac{r}{x} &  &  & \text{Step 5. Substitute}\;y={x}^{r}.\\\frac{dy}{dx} & = & r{x}^{r-1} &  &  & \text{Simplify.}\end{matrix}$$

**Checkpoint 3.54.** Use logarithmic differentiation to find the derivative of $y={x}^{x}.$

**Solution.** $\frac{dy}{dx}={x}^{x}(1+\ln  \;x)$

**Hint.** Follow the problem solving strategy.

**Checkpoint 3.55.** Find the derivative of $y={(\tan  \;x)}^{pi}.$

**Solution.** ${y}^{\prime }=pi{(\tan  \;x)}^{pi-1}{\sec  }^{2}x$

**Hint.** Use the result from Example 3.83.

### Key Concepts

- On the basis of the assumption that the exponential function $y={b}^{x},b>0$ is continuous everywhere and differentiable at 0, this function is differentiable everywhere and there is a formula for its derivative.
- We can use a formula to find the derivative of $y=\ln  \;x,$ and the relationship ${\log  }_{b}x=\frac{\ln  \;x}{\ln  \;b}$ allows us to extend our differentiation formulas to include logarithms with arbitrary bases.
- Logarithmic differentiation allows us to differentiate functions of the form $y=g{(x)}^{f(x)}$ or very complex functions by taking the natural logarithm of both sides and exploiting the properties of logarithms before differentiating.

### Key Equations

|  |  |
|---|---|
| **Derivative of the natural exponential function** | $\frac{d}{dx}({e}^{g(x)})={e}^{g(x)}{g}^{\prime }(x)$ |
| **Derivative of the natural logarithmic function** | $\frac{d}{dx}(\ln  \;g(x))=\frac{1}{g(x)}{g}^{\prime }(x)$ |
| **Derivative of the general exponential function** | $\frac{d}{dx}({b}^{g(x)})={b}^{g(x)}{g}^{\prime }(x)\;\ln  \;b$ |
| **Derivative of the general logarithmic function** | $\frac{d}{dx}({\log  }_{b}g(x))=\frac{{g}^{\prime }(x)}{g(x)\;\ln  \;b}$ |

### Exercises

For the following exercises, find ${f}^{\prime }(x)$ for each function.

**1.** $f(x)={x}^{2}{e}^{x}$

**Solution.** $2x{e}^{x}+{x}^{2}{e}^{x}$

**2.** $f(x)=\frac{{e}^{-x}}{x}$

**3.** $f(x)={e}^{{x}^{3}\ln  \;x}$

**Solution.** ${e}^{{x}^{3}\ln  \;x}(3{x}^{2}\ln  \;x+{x}^{2})$

**4.** $f(x)=\sqrt{{e}^{2x}+2x}$

**5.** $f(x)=\frac{{e}^{x}-{e}^{-x}}{{e}^{x}+{e}^{-x}}$

**Solution.** $\frac{4}{{({e}^{x}+{e}^{-x})}^{2}}$

**6.** $f(x)=\frac{{10}^{x}}{\ln  \;10}$

**7.** $f(x)={2}^{4x}+4{x}^{2}$

**Solution.** ${2}^{4x+2}\cdot  \ln  \;2+8x$

**8.** $f(x)={3}^{\sin  \;3\text{x}}$

**9.** $f(x)={x}^{pi}\cdot  {pi}^{x}$

**Solution.** $pi{x}^{pi-1}\cdot  {pi}^{x}+{x}^{pi}\cdot  {pi}^{x}\ln  \;pi$

**10.** $f(x)=\ln  \;(4{x}^{3}+x)$

**11.** $f(x)=\ln  \sqrt{5x-7}$

**Solution.** $\frac{5}{2(5x-7)}$

**12.** $f(x)={x}^{2}\ln  \;9x$

**13.** $f(x)=\log  \;(\sec  \;x)$

**Solution.** $\frac{\tan  \;x}{\ln  \;10}$

**14.** $f(x)={\log  }_{7}{(6{x}^{4}+3)}^{5}$

**15.** $f(x)={2}^{x}\cdot  {\log  }_{3}{7}^{{x}^{2}-4}$

**Solution.** ${2}^{x}\cdot  \ln  \;2\cdot  {\log  }_{3}{7}^{{x}^{2}-4}+{2}^{x}\cdot  \frac{2x\;\ln  \;7}{\ln  \;3}$

For the following exercises, use logarithmic differentiation to find $\frac{dy}{dx}.$

**16.** $y={x}^{\sqrt{x}}$

**17.** $y={(\sin  \;2x)}^{4x}$

**Solution.** ${(\sin  \;2x)}^{4x}[4\cdot  \ln  \;(\sin  \;2x)+8x\cdot  \cot  \;2x]$

**18.** $y={(\ln  \;x)}^{\ln  \;x}$

**19.** $y={x}^{{\log  }_{2}x}$

**Solution.** ${x}^{{\log  }_{2}x}\cdot  \frac{2\;\ln  \;x}{x\;\ln  \;2}$

**20.** $y={({x}^{2}-1)}^{\ln  \;x}$

**21.** $y={x}^{\cot  \;x}$

**Solution.** ${x}^{\cot  \;x}\cdot  [-{\csc  }^{2}x\cdot  \ln  \;x+\frac{\cot  \;x}{x}]$

**22.** $y=\frac{x+11}{\sqrt[3]{{x}^{2}-4}}$

**23.** $y={x}^{-1\text{/}2}{({x}^{2}+3)}^{2\text{/}3}{(3x-4)}^{4}$

**Solution.** ${x}^{-1\text{/}2}{({x}^{2}+3)}^{2\text{/}3}{(3x-4)}^{4}\cdot  [\frac{-1}{2x}+\frac{4x}{3({x}^{2}+3)}+\frac{12}{3x-4}]$

**24.** **[T]** Find an equation of the tangent line to the graph of $f(x)=4x{e}^{({x}^{2}-1)}$ at the point where

$x=-1.$ Graph both the function and the tangent line.

**25.** **[T]** Find an equation of the line that is normal to the graph of $f(x)=x\cdot  {5}^{x}$ at the point where $x=1.$ Graph both the function and the normal line.

**Solution.**

![The function starts at (−3, 0), decreases slightly and then increases through the origin and increases to (1.25, 10). There is a straight line marked T(x) with slope −1/(5 + 5 ln 5) and y intercept 5 + 1/(5 + 5 ln 5).](images/CNX_Calc_Figure_03_09_202.jpg)

$y=\frac{-1}{5+5\;\ln  \;5}x+(5+\frac{1}{5+5\;\ln  \;5})$

**26.** **[T]** Find an equation of the tangent line to the graph of ${x}^{3}-x\;\ln  \;y+{y}^{3}=2x+5$ at the point (2, 1). (*Hint*: Use implicit differentiation to find $\frac{dy}{dx}.)$ Graph both the curve and the tangent line.

**27.** Consider the function $y={x}^{1\text{/}x}$ for $x>0.$

1. Determine the points on the graph where the tangent line is horizontal.
2. Determine the points on the graph where ${y}^{\prime }>0$ and those where ${y}^{\prime }<0.$

**Solution.** a. $x=e~2.718$ b. $y' > 0 \text{on} (0, e); y' < 0 \text{on} (e, \infty )$

**28.** The formula $I(t)=\frac{\sin  \;t}{{e}^{t}}$ is the formula for a decaying alternating current.

1. Complete the following table with the appropriate values.
  | $t$ | $\frac{\sin  \;t}{{e}^{t}}$ |
  |---|---|
  |  |  |
  | $\frac{pi}{2}$ |  |
  | $pi$ |  |
  | $\frac{3pi}{2}$ |  |
  | $2pi$ |  |
  | $\frac{5pi}{2}$ |  |
  | $3pi$ |  |
  | $\frac{7pi}{2}$ |  |
  | $4pi$ |  |
2. Using only the values in the table, determine where the tangent line to the graph of $I(t)$ is horizontal.

**29.** **[T]** The population of Toledo, Ohio, in 2000 was approximately 500,000. Assume the population is increasing at a rate of 5% per year.

1. Write the exponential function that relates the total population as a function of $t.$
2. Use a. to determine the rate at which the population is increasing in $t$ years.
3. Use b. to determine the rate at which the population is increasing in 10 years.

**Solution.** a. $P=500,000{(1.05)}^{t}$ individuals b. ${P}^{\prime }(t)=24395\cdot  {(1.05)}^{t}$ individuals per year c. $39,737$ individuals per year

**30.** **[T]** An isotope of the element erbium has a half-life of approximately 12 hours. Initially there are 9 grams of the isotope present.

1. Write the exponential function that relates the amount of substance remaining as a function of $t,$ measured in hours.
2. Use a. to determine the rate at which the substance is decaying in $t$ hours.
3. Use b. to determine the rate of decay at $t=4$ hours.

**31.** **[T]** The number of cases of influenza in New York City from the beginning of 1960 to the beginning of 1964 is modeled by the function

$N(t)=5.3{e}^{0.093{t}^{2}-0.87t},(0\le t\le 4),$
where $N(t)$ gives the number of cases (in thousands) and *t* is measured in years, with $t=0$ corresponding to the beginning of 1960.

1. Show work that evaluates $N(0)$ and $N(4).$ Briefly describe what these values indicate about the disease in New York City.
2. Show work that evaluates ${N}^{\prime }(0)$ and ${N}^{\prime }(3).$ Briefly describe what these values indicate about the disease in New York City.

**Solution.** a. At the beginning of 1960 there were 5.3 thousand cases of the disease in New York City. At the beginning of 1964 there were approximately 723 cases of the disease in the United States. b. At the beginning of 1960 the number of cases of the disease was decreasing at rate of $-4.611$ thousand per year; at the beginning of 1963, the number of cases of the disease was decreasing at a rate of $-0.2808$ thousand per year.

**32.** **[T]** The *relative rate of change* of a differentiable function $y=f(x)$ is given by $\frac{100\cdot  {f}^{\prime }(x)}{f(x)}\% .$ One model for population growth is a Gompertz growth function, given by $P(x)=a{e}^{-b\cdot  {e}^{-cx}}$ where $a,b,$ and $c$ are constants.

1. Find the relative rate of change formula for the generic Gompertz function.
2. Use a. to find the relative rate of change of a population in $x=20$ months when $a=204,b=0.0198,$ and $c=0.15.$
3. Briefly interpret what the result of b. means.

For the following exercises, use the population of New York City from 1790 to 1860, given in the following table.

**33.** **[T]** Using a computer program or a calculator, fit a growth curve to the data of the form $p=a{b}^{t}.$

**Solution.** $p=35741{(1.045)}^{t}$

**34.** **[T]** Using the exponential best fit for the data, write a table containing the derivatives evaluated at each year.

**35.** **[T]** Using the exponential best fit for the data, write a table containing the second derivatives evaluated at each year.

**Solution.**

|  | ${P}^{\prime\prime }$ |
|---|---|
|  |  |
|  |  |
|  |  |
|  |  |
|  |  |
|  |  |
|  |  |
|  |  |

**36.** **[T]** Using the tables of first and second derivatives and the best fit, answer the following questions:

1. Will the model be accurate in predicting the future population of New York City? Why or why not?
2. Estimate the population in 2010. Was the prediction correct from a.?

### Chapter Review Exercises

*True or False*? Justify the answer with a proof or a counterexample.

**1.** Every function has a derivative.

**Solution.** False.

**2.** A continuous function has a continuous derivative.

**3.** A continuous function has a derivative.

**Solution.** False

**4.** If a function is differentiable, it is continuous.

Use the limit definition of the derivative to exactly evaluate the derivative.

**5.** $f(x)=\sqrt{x+4}$

**Solution.** $\frac{1}{2\sqrt{x+4}}$

**6.** $f(x)=\frac{3}{x}$

Find the derivatives of the following functions.

**7.** $f(x)=3{x}^{3}-\frac{4}{{x}^{2}}$

**Solution.** $9{x}^{2}+\frac{8}{{x}^{3}}$

**8.** $f(x)={(4-{x}^{2})}^{3}$

**9.** $f(x)={e}^{\sin  \;x}$

**Solution.** ${e}^{\sin  \;x}\cos  \;x$

**10.** $f(x)=\ln  \;(x+2)$

**11.** $f(x)={x}^{2}\cos  \;x+x\;\tan  \;(x)$

**Solution.** $x\;{\sec  }^{2}(x)+2x\;\cos  \;(x)+\tan  \;(x)-{x}^{2}\sin  \;(x)$

**12.** $f(x)=\sqrt{3{x}^{2}+2}$

**13.** $f(x)=\frac{x}{4}\;{\sin  }^{-1}(x)$

**Solution.** $\frac{1}{4}(\frac{x}{\sqrt{1-{x}^{2}}}+{\sin  }^{-1}(x))$

**14.** ${x}^{2}y=(y+2)+xy\;\sin  \;(x)$

Find the following derivatives of various orders.

**15.** First derivative of $y=x\;\ln  \;(x)\;\cos  \;x$

**Solution.** $\cos  \;x\cdot  (\ln  \;x+1)-x\;\ln  \;(x)\;\sin  \;x$

**16.** Third derivative of $y={(3x+2)}^{2}$

**17.** Second derivative of $y={4}^{x}+{x}^{2}\sin  \;(x)$

**Solution.** ${4}^{x}{(\ln  \;4)}^{2}+2\;\sin  \;x+4x\;\cos  \;x-{x}^{2}\sin  \;x$

Find an equation of the tangent line to the following equations at the specified point.

**18.** $y={\cos  }^{-1}(x)+x$ at $x=0$

**19.** $y=x+{e}^{x}-\frac{1}{x}$ at $x=1$

**Solution.** $T=(2+e)x-2$

Draw the derivative for the following graphs.

**20.** ![The function begins at (−3, 0.5) and decreases to a local minimum at (−2.3, −2). Then the function increases through (−1.5, 0) and slows its increase through (0, 2). It then slowly increases to a local maximum at (2.3, 6) before decreasing to (3, 3).](images/CNX_Calc_Figure_03_09_204.jpg)

**21.** ![The function decreases linearly from (−1, 4) to the origin, at which point it increases as x2, passing through (1, 1) and (2, 4).](images/CNX_Calc_Figure_03_09_206.jpg)

**Solution.**

![The function is the straight line y = −4 until x = 0, at which point it becomes a straight line starting at the origin with slope 2. There is no value assigned for this function at x = 0.](images/CNX_Calc_Figure_03_09_207.jpg)

The following questions concern the water level in Ocean City, New Jersey, in January, which can be approximated by $w(t)=1.9+2.9\;\cos  \;(\frac{pi}{6}t),$ where *t* is measured in hours after midnight, and the height is measured in feet.

**22.** Find and graph the derivative. What is the physical meaning?

**23.** Find ${w}^{\prime }(3).$ What is the physical meaning of this value?

**Solution.** ${w}^{\prime }(3)=-\frac{2.9pi}{6}.$ At 3 a.m. the tide is decreasing at a rate of 1.518 ft/hr.

The following questions consider the wind speeds of Hurricane Katrina, which affected New Orleans, Louisiana, in August 2005. The data are displayed in a table.

**24.** Using the table, estimate the derivative of the wind speed at hour 39. What is the physical meaning?

**25.** Estimate the derivative of the wind speed at hour 83. What is the physical meaning?

**Solution.** $-7.5.$ The wind speed is decreasing at a rate of 7.5 mph/hr

### Key Terms

- **logarithmic differentiation** — is a technique that allows us to differentiate a function by first taking the natural logarithm of both sides of an equation, applying properties of logarithms to simplify the equation, and differentiating implicitly

