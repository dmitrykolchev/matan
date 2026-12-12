# Chapter 4. Introduction to Differential Equations

## 4.0. Introduction


![The white-tailed deer (*Odocoileus virginianus*) of the eastern United States. Differential equations can be used to study animal populations. (credit: modification of work by Rachel Kramer, Flickr)](images/CNX_Calc_Figure_08_00_001.jpg)

Many real-world phenomena can be modeled mathematically by using differential equations. Population growth, radioactive decay, predator-prey models, and spring-mass systems are four examples of such phenomena. In this chapter we study some of these applications.

Suppose we wish to study a population of deer over time and determine the total number of animals in a given area. We can first observe the population over a period of time, estimate the total number of deer, and then use various assumptions to derive a mathematical model for different scenarios. Some factors that are often considered are environmental impact, threshold population values, and predators. In this chapter we see how differential equations can be used to predict populations over time (see [Section 4.4](chapter_04.md#44-the-logistic-equation)).

Another goal of this chapter is to develop solution techniques for different types of differential equations. As the equations become more complicated, the solution techniques also become more complicated, and in fact an entire course could be dedicated to the study of these equations. In this chapter we study several types of differential equations and their corresponding methods of solution.


## 4.1. Basics of Differential Equations


**Learning Objectives.**

- Identify the order of a differential equation.
- Explain what is meant by a solution to a differential equation.
- Distinguish between the general solution and a particular solution of a differential equation.
- Identify an initial-value problem.
- Identify whether a given function is a solution to a differential equation or an initial-value problem.

Calculus is the mathematics of change, and rates of change are expressed by derivatives. Thus, one of the most common ways to use calculus is to set up an equation containing an unknown function $y=f(x)$ and its derivative, known as a *differential equation*. Solving such equations often provides information about how quantities change and frequently provides insight into how and why the changes occur.

Techniques for solving differential equations can take many different forms, including direct solution, use of graphs, or computer calculations. We introduce the main ideas in this chapter and describe them in a little more detail later in the course. In this section we study what differential equations are, how to verify their solutions, some methods that are used for solving them, and some examples of common and useful equations.

### General Differential Equations

Consider the equation ${y}^{\prime }=3{x}^{2},$ which is an example of a differential equation because it includes a derivative. There is a relationship between the variables $x$ and $y\text{:}\;y$ is an unknown function of $x.$ Furthermore, the left-hand side of the equation is the derivative of $y.$ Therefore we can interpret this equation as follows: Start with some function $y=f(x)$ and take its derivative. The answer must be equal to $3{x}^{2}.$ What function has a derivative that is equal to $3{x}^{2}?$ One such function is $y={x}^{3},$ so this function is considered a *solution to a differential equation*.

> **Definition.** A *differential equation* is an equation involving an unknown function $y=f(x)$ and one or more of its derivatives. A solution to a differential equation is a function $y=f(x)$ that satisfies the differential equation when $f$ and its derivatives are substituted into the equation.

> Go to this [website](http://www.openstax.org/l/20_Differential) to explore more on this topic.

Some examples of differential equations and their solutions appear in Section 4.1.

|  |  |
|---|---|
| $y\prime =2x$ | $y={x}^{2}$ |
| $y\prime +3y=6x+11$ | $y={e}^{-3x}+2x+3$ |
| $y\prime \prime -3y\prime +2y=24{e}^{-2x}$ | $y=3{e}^{x}-4{e}^{2x}+2{e}^{-2x}$ |

Note that a solution to a differential equation is not necessarily unique, primarily because the derivative of a constant is zero. For example, $y={x}^{2}+4$ is also a solution to the first differential equation in Section 4.1. We will return to this idea a little bit later in this section. For now, let’s focus on what it means for a function to be a solution to a differential equation.

**Example 4.1.** *Verifying Solutions of Differential Equations.* Verify that the function $y={e}^{-3x}+2x+3$ is a solution to the differential equation ${y}^{\prime }+3y=6x+11.$

**Solution.** To verify the solution, we first calculate ${y}^{\prime }$ using the chain rule for derivatives. This gives ${y}^{\prime }=-3{e}^{-3x}+2.$ Next we substitute $y$ and ${y}^{\prime }$ into the left-hand side of the differential equation:

$$(-3{e}^{-3x}+2)+3({e}^{-3x}+2x+3).$$

The resulting expression can be simplified by first distributing to eliminate the parentheses, giving

$$-3{e}^{-3x}+2+3{e}^{-3x}+6x+9.$$

Combining like terms leads to the expression $6x+11,$ which is equal to the right-hand side of the differential equation. This result verifies that $y={e}^{-3x}+2x+3$ is a solution of the differential equation.

**Checkpoint 4.1.** Verify that $y=2{e}^{3x}-2x-2$ is a solution to the differential equation ${y}^{\prime }-3y=6x+4.$

**Hint.** First calculate ${y}^{\prime }$ then substitute both ${y}^{\prime }$ and $y$ into the left-hand side.

It is convenient to define characteristics of differential equations that make it easier to talk about them and categorize them. The most basic characteristic of a differential equation is its order.

> **Definition.** The *order of a differential equation* is the highest order of any derivative of the unknown function that appears in the equation.

**Example 4.2.** *Identifying the Order of a Differential Equation.* What is the order of each of the following differential equations?

1. ${y}^{\prime }-4y={x}^{2}-3x+4$
2. ${x}^{2}y\prime\prime\prime -3x{y}^{\prime\prime }+x{y}^{\prime }-3y=\sin  \;x$
3. $\frac{4}{x}{y}^{(4)}-\frac{6}{{x}^{2}}{y}^{\prime\prime }+\frac{12}{{x}^{4}}y={x}^{3}-3{x}^{2}+4x-12$

**Solution.** 1. The highest derivative in the equation is ${y}^{\prime },$ so the order is $1.$
2. The highest derivative in the equation is $y\prime\prime\prime \text{,}$ so the order is $3.$
3. The highest derivative in the equation is ${y}^{(4)},$ so the order is $4.$

**Checkpoint 4.2.** What is the order of the following differential equation?

$$({x}^{4}-3x){y}^{(5)}-(3{x}^{2}+1){y}^{\prime }+3y=\sin  \;x\;\cos  \;x$$

**Solution.** $5$

**Hint.** What is the highest derivative in the equation?

### General and Particular Solutions

We already noted that the differential equation ${y}^{\prime }=2x$ has at least two solutions: $y={x}^{2}$ and $y={x}^{2}+4.$ The only difference between these two solutions is the last term, which is a constant. What if the last term is a different constant? Will this expression still be a solution to the differential equation? In fact, any function of the form $y={x}^{2}+C,$ where $C$ represents any constant, is a solution as well. The reason is that the derivative of ${x}^{2}+C$ is $2x,$ regardless of the value of $C.$ It can be shown that any solution of this differential equation must be of the form $y={x}^{2}+C.$ This is an example of a *general solution* to a differential equation. A graph of some of these solutions is given in Figure 4.1. (*Note*: in this graph we used even integer values for $C$ ranging between $-4$ and $4.$ In fact, there is no restriction on the value of $C;$ it can be an integer or not.)

![Family of solutions to the differential equation ${y}^{\prime }=2x.$](images/CNX_Calc_Figure_08_01_001.jpg)

In this example, we are free to choose any solution we wish; for example, $y={x}^{2}-3$ is a member of the family of solutions to this differential equation. This is called a *particular solution* to the differential equation. A particular solution can often be uniquely identified if we are given additional information about the problem.

**Example 4.3.** *Finding a Particular Solution.* Find the particular solution to the differential equation ${y}^{\prime }=2x$ passing through the point $(2,7).$

**Solution.** Any function of the form $y={x}^{2}+C$ is a solution to this differential equation. To determine the value of $C,$ we substitute the values $x=2$ and $y=7$ into this equation and solve for $C\text{:}$

$$\begin{matrix}\\\\y={x}^{2}+C\\7={2}^{2}+C=4+C\\C=3.\end{matrix}$$

Therefore the particular solution passing through the point $(2,7)$ is $y={x}^{2}+3.$

**Checkpoint 4.3.** Find the particular solution to the differential equation

$${y}^{\prime }=4x+3$$

passing through the point $(1,7),$ given that $y=2{x}^{2}+3x+C$ is a general solution to the differential equation.

**Solution.** $y=2{x}^{2}+3x+2$

**Hint.** First substitute $x=1$ and $y=7$ into the equation, then solve for $C.$

### Initial-Value Problems

Usually a given differential equation has an infinite number of solutions, so it is natural to ask which one we want to use. To choose one solution, more information is needed. Some specific information that can be useful is an *initial value*, which is an ordered pair that is used to find a particular solution.

A differential equation together with one or more initial values is called an *initial-value problem*. The general rule is that the number of initial values needed for an initial-value problem is equal to the order of the differential equation. For example, if we have the differential equation ${y}^{\prime }=2x,$ then $y(3)=7$ is an initial value, and when taken together, these equations form an initial-value problem. The differential equation ${y}^{\prime\prime }-3{y}^{\prime }+2y=4{e}^{x}$ is second order, so we need two initial values. With initial-value problems of order greater than one, the same value should be used for the independent variable. An example of initial values for this second-order equation would be $y(0)=2$ and ${y}^{\prime }(0)=-1.$ These two initial values together with the differential equation form an initial-value problem. These problems are so named because often the independent variable in the unknown function is $t,$ which represents time. Thus, a value of $t=0$ represents the beginning of the problem.

**Example 4.4.** *Verifying a Solution to an Initial-Value Problem.* Verify that the function $y=2{e}^{-2t}+{e}^{t}$ is a solution to the initial-value problem

$${y}^{\prime }+2y=3{e}^{t},\;y(0)=3.$$

**Solution.** For a function to satisfy an initial-value problem, it must satisfy both the differential equation and the initial condition. To show that $y$ satisfies the differential equation, we start by calculating ${y}^{\prime }.$ This gives ${y}^{\prime }=-4{e}^{-2t}+{e}^{t}.$ Next we substitute both $y$ and ${y}^{\prime }$ into the left-hand side of the differential equation and simplify:

$$\begin{matrix}{y}^{\prime }+2y & =(-4{e}^{-2t}+{e}^{t})+2(2{e}^{-2t}+{e}^{t})\\ & =-4{e}^{-2t}+{e}^{t}+4{e}^{-2t}+2{e}^{t}\\ & =3{e}^{t}.\end{matrix}$$

This is equal to the right-hand side of the differential equation, so $y=2{e}^{-2t}+{e}^{t}$ solves the differential equation. Next we calculate $y(0)\text{:}$

$$\begin{matrix}y(0) & =2{e}^{-2(0)}+{e}^{0}\\ & =2+1\\ & =3.\end{matrix}$$

This result verifies the initial value. Therefore the given function satisfies the initial-value problem.

**Checkpoint 4.4.** Verify that $y=3{e}^{2t}+4\;\sin  \;t$ is a solution to the initial-value problem

$${y}^{\prime }-2y=4\;\cos  \;t-8\;\sin  \;t,\;y(0)=3.$$

**Hint.** First verify that $y$ solves the differential equation. Then check the initial value.

In Example 4.4, the initial-value problem consisted of two parts. The first part was the differential equation ${y}^{\prime }+2y=3{e}^{t},$ and the second part was the initial value $y(0)=3.$ These two equations together formed the initial-value problem.

The same is true in general. An initial-value problem consists of two parts: the differential equation and the initial condition. The differential equation has a family of solutions, and the initial condition determines the value of $C.$ The family of solutions to the differential equation in Example 4.4 is given by $y={e}^{t}+C{e}^{-2t}.$ This family of solutions is shown in Figure 4.2, with the particular solution $y={e}^{t}+2{e}^{-2t}$ labeled.

![A family of solutions to the differential equation ${y}^{\prime }+2y=3{e}^{t}.$ The particular solution $y={e}^{t}+2{e}^{-2t}$ is labeled.](images/CNX_Calc_Figure_08_01_002.jpg)

**Example 4.5.** *Solving an Initial-value Problem.* Solve the following initial-value problem:

$${y}^{\prime }=3{e}^{x}+{x}^{2}-4,\;y(0)=5.$$

**Solution.** The first step in solving this initial-value problem is to find a general family of solutions. To do this, we find an antiderivative of both sides of the differential equation

$$\int {y}^{\prime }dx=\int (3{e}^{x}+{x}^{2}-4)\;dx,$$

namely,

$$y+{C}_{1}=3{e}^{x}+\frac{1}{3}{x}^{3}-4x+{C}_{2}.$$

We are able to integrate both sides because the *y* term appears by itself. Notice that there are two integration constants: ${C}_{1}$ and ${C}_{2}.$ Solving Section 4.1 for $y$ gives

$$y=3{e}^{x}+\frac{1}{3}{x}^{3}-4x+{C}_{2}-{C}_{1}.$$

Because ${C}_{1}$ and ${C}_{2}$ are both constants, ${C}_{2}-{C}_{1}$ is also a constant. We can therefore define $C={C}_{2}-{C}_{1},$ which leads to the equation

$$y=3{e}^{x}+\frac{1}{3}{x}^{3}-4x+C.$$

Next we determine the value of $C.$ To do this, we substitute $x=0$ and $y=5$ into Section 4.1 and solve for $C\text{:}$

$$\begin{matrix}\\5 & = & 3{e}^{0}+\frac{1}{3}{0}^{3}-4(0)+C\\5 & = & 3+C\\C & = & 2.\end{matrix}$$

Now we substitute the value $C=2$ into Section 4.1. The solution to the initial-value problem is $y=3{e}^{x}+\frac{1}{3}{x}^{3}-4x+2.$

**Analysis.** The difference between a general solution and a particular solution is that a general solution involves a family of functions, either explicitly or implicitly defined, of the independent variable. The initial value or values determine which particular solution in the family of solutions satisfies the desired conditions.

**Checkpoint 4.5.** Solve the initial-value problem

$${y}^{\prime }={x}^{2}-4x+3-6{e}^{x},\;y(0)=8.$$

**Solution.** $y=\frac{1}{3}{x}^{3}-2{x}^{2}+3x-6{e}^{x}+14$

**Hint.** First take the antiderivative of both sides of the differential equation. Then substitute $x=0$ and $y=8$ into the resulting equation and solve for $C.$

In physics and engineering applications, we often consider the forces acting upon an object, and use this information to understand the resulting motion that may occur. For example, if we start with an object at Earth’s surface, the primary force acting upon that object is gravity. Physicists and engineers can use this information, along with Newton’s second law of motion (in equation form $F=ma,$ where $F$ represents force, $m$ represents mass, and $a$ represents acceleration), to derive an equation that can be solved.

![For a baseball falling in air, the only force acting on it is gravity (neglecting air resistance).](images/CNX_Calc_Figure_08_01_003.jpg)

In Figure 4.3 we assume that the only force acting on a baseball is the force of gravity. This assumption ignores air resistance. (The force due to air resistance is considered in a later discussion.) The acceleration due to gravity at Earth’s surface, $g,$ is approximately $9.8{\;\text{m/s}}^{2}.$ We introduce a frame of reference, where Earth’s surface is at a height of 0 meters. Let $v(t)$ represent the velocity of the object in meters per second. If $v(t)>0,$ the ball is rising, and if $v(t)<0,$ the ball is falling (Figure 4.4).

![Possible velocities for the rising/falling baseball.](images/CNX_Calc_Figure_08_01_004.jpg)

Our goal is to solve for the velocity $v(t)$ at any time $t.$ To do this, we set up an initial-value problem. Suppose the mass of the ball is $m,$ where $m$ is measured in kilograms. We use Newton’s second law, which states that the force acting on an object is equal to its mass times its acceleration $(F=ma).$ Acceleration is the derivative of velocity, so $a(t)={v}^{\prime }(t).$ Therefore the force acting on the baseball is given by $F=m\;{v}^{\prime }(t).$ However, this force must be equal to the force of gravity acting on the object, which (again using Newton’s second law) is given by ${F}_{g}=-mg,$ since this force acts in a downward direction. Therefore we obtain the equation $F={F}_{g},$ which becomes $m\;{v}^{\prime }(t)=-mg.$ Dividing both sides of the equation by $m$ gives the equation

$${v}^{\prime }(t)=-g.$$

Notice that this differential equation remains the same regardless of the mass of the object.

We now need an initial value. Because we are solving for velocity, it makes sense in the context of the problem to assume that we know the *initial velocity*, or the velocity at time $t=0.$ This is denoted by $v(0)={v}_{0}.$

**Example 4.6.** *Velocity of a Moving Baseball.* A baseball is thrown upward from a height of $3$ meters above Earth’s surface with an initial velocity of $10\;\text{m/s},$ and the only force acting on it is gravity. The ball has a mass of $0.15\;\text{kg}$.

1. Find the velocity $v(t)$ of the baseball at time $t.$
2. What is its velocity after $2$ seconds?

**Solution.** 1. From the preceding discussion, the differential equation that applies in this situation is
  $${v}^{\prime }(t)=-g,$$
  where $g=9.8{\;\text{m/s}}^{2}.$ The initial condition is $v(0)={v}_{0},$ where ${v}_{0}=10\;\text{m/s}\text{.}$ Therefore the initial-value problem is ${v}^{\prime }(t)=-9.8{\;\text{m/s}}^{2},v(0)=10\;\text{m/s}\text{.}$ 
  The first step in solving this initial-value problem is to take the antiderivative of both sides of the differential equation. This gives
  $$\begin{matrix}\int {v}^{\prime }(t)\;dt & = & \int -9.8dt\\v(t) & = & -9.8t+C.\end{matrix}$$
  The next step is to solve for $C.$ To do this, substitute $t=0$ and $v(0)=10\text{:}$
  $$\begin{matrix}v(t) & = & -9.8t+C\\v(0) & = & -9.8(0)+C\\10 & = & C.\end{matrix}$$
  Therefore $C=10$ and the velocity function is given by $v(t)=-9.8t+10.$
2. To find the velocity after $2$ seconds, substitute $t=2$ into $v(t).$
  $$\begin{matrix}v(t) & = & -9.8t+10\\v(2) & = & -9.8(2)+10\\v(2) & = & -9.6.\end{matrix}$$
  The units of velocity are meters per second. Since the answer is negative, the object is falling at a speed of $9.6\;\text{m/s}\text{.}$

**Checkpoint 4.6.** Suppose a rock falls from rest from a height of $100$ meters and the only force acting on it is gravity. Find an equation for the velocity $v(t)$ as a function of time, measured in meters per second.

**Solution.** $v(t)=-9.8t$

**Hint.** What is the initial velocity of the rock? Use this with the differential equation in Example 4.6 to form an initial-value problem, then solve for $v(t).$

A natural question to ask after solving this type of problem is how high the object will be above Earth’s surface at a given point in time. Let $s(t)$ denote the height above Earth’s surface of the object, measured in meters. Because velocity is the derivative of position (in this case height), this assumption gives the equation ${s}^{\prime }(t)=v(t).$ An initial value is necessary; in this case the initial height of the object works well. Let the initial height be given by the equation $s(0)={s}_{0}.$ Together these assumptions give the initial-value problem

$${s}^{\prime }(t)=v(t),\;s(0)={s}_{0}.$$

If the velocity function is known, then it is possible to solve for the position function as well.

**Example 4.7.** *Height of a Moving Baseball.* A baseball is thrown upward from a height of $3$ meters above Earth’s surface with an initial velocity of $10\;\text{m/s},$ and the only force acting on it is gravity. The ball has a mass of $0.15$ kilogram.

1. Find the position $s(t)$ of the baseball at time $t.$
2. What is its height after $2$ seconds?

**Solution.** 1. We already know the velocity function for this problem is $v(t)=-9.8t+10.$ The initial height of the baseball is $3$ meters, so ${s}_{0}=3.$ Therefore the initial-value problem for this example is 
To solve the initial-value problem, we first find the antiderivatives:
  $$\begin{matrix}\int {s}^{\prime }(t)\;dt & = & \int -9.8t+10dt\\s(t) & = & -4.9{t}^{2}+10t+C.\end{matrix}$$
  Next we substitute $t=0$ and solve for $C\text{:}$
  $$\begin{matrix}s(t) & = & -4.9{t}^{2}+10t+C\\s(0) & = & -4.9{(0)}^{2}+10(0)+C\\3 & = & C.\end{matrix}$$
  Therefore the position function is $s(t)=-4.9{t}^{2}+10t+3.$
2. The height of the baseball after $2\;\text{s}$ is given by $s(2)\text{:}$
  $$\begin{matrix}s(2) & =-4.9{(2)}^{2}+10(2)+3\\ & =-4.9(4)+23\\ & =3.4.\end{matrix}$$
  Therefore the baseball is $3.4$ meters above Earth’s surface after $2$ seconds. It is worth noting that the mass of the ball cancelled out completely in the process of solving the problem.

### Key Concepts

- A differential equation is an equation involving a function $y=f(x)$ and one or more of its derivatives. A solution is a function $y=f(x)$ that satisfies the differential equation when $f$ and its derivatives are substituted into the equation.
- The order of a differential equation is the highest order of any derivative of the unknown function that appears in the equation.
- A differential equation coupled with an initial value is called an initial-value problem. To solve an initial-value problem, first find the general solution to the differential equation, then determine the value of the constant. Initial-value problems have many applications in science and engineering.

### Exercises

Determine the order of the following differential equations.

**1.** ${y}^{\prime }+y=3{y}^{2}$

**Solution.** $1$

**2.** ${({y}^{\prime })}^{2}={y}^{\prime }+2y$

**3.** $y\prime\prime\prime +{y}^{\prime\prime }{y}^{\prime }=3{x}^{2}$

**Solution.** $3$

**4.** ${y}^{\prime }={y}^{\prime\prime }+3{t}^{2}$

**5.** $\frac{dy}{dt}=t$

**Solution.** $1$

**6.** $\frac{dy}{dx}+\frac{{d}^{2}y}{d{x}^{2}}=3{x}^{4}$

**7.** ${(\frac{dy}{dt})}^{2}+8\frac{dy}{dt}+3y=4t$

**Solution.** $1$

Verify that the following functions are solutions to the given differential equation.

**8.** $y=\frac{{x}^{3}}{3}$ solves ${y}^{\prime }={x}^{2}$

**9.** $y=2{e}^{-x}+x-1$ solves ${y}^{\prime }=x-y$

**10.** $y={e}^{3x}-\frac{{e}^{x}}{2}$ solves ${y}^{\prime }=3y+{e}^{x}$

**11.** $y=\frac{1}{1-x}$ solves ${y}^{\prime }={y}^{2}$

**12.** $y={e}^{{x}^{2}\text{/}2}$ solves ${y}^{\prime }=xy$

**13.** $y=4+\ln  \;x$ solves $x{y}^{\prime }=1$

**14.** $y=3-x+x\;\ln  \;x$ solves ${y}^{\prime }=\ln  \;x$

**15.** $y=2{e}^{x}-x-1$ solves ${y}^{\prime }=y+x$

**16.** $y={e}^{x}+\frac{\sin  \;x}{2}-\frac{\cos  \;x}{2}$ solves ${y}^{\prime }=\cos  \;x+y$

**17.** $y=pi{e}^{-\cos  \;x}$ solves ${y}^{\prime }=y\;\sin  \;x$

Verify the following general solutions and find the particular solution.

**18.** Find the particular solution to the differential equation ${y}^{\prime }=4{x}^{2}$ that passes through $(-3,-30),$ given that $y=C+\frac{4{x}^{3}}{3}$ is a general solution.

**19.** Find the particular solution to the differential equation ${y}^{\prime }=3{x}^{3}$ that passes through $(1,4.75),$ given that $y=C+\frac{3{x}^{4}}{4}$ is a general solution.

**Solution.** $y=4+\frac{3{x}^{4}}{4}$

**20.** Find the particular solution to the differential equation ${y}^{\prime }=3{x}^{2}y$ that passes through $(0,12),$ given that $y=C{e}^{{x}^{3}}$ is a general solution.

**21.** Find the particular solution to the differential equation ${y}^{\prime }=2xy$ that passes through $(0,\frac{1}{2}),$ given that $y=C{e}^{{x}^{2}}$ is a general solution.

**Solution.** $y=\frac{1}{2}{e}^{{x}^{2}}$

**22.** Find the particular solution to the differential equation ${y}^{\prime }={(2xy)}^{2}$ that passes through $(1,-\frac{1}{2}),$ given that $y=-\frac{3}{C+4{x}^{3}}$ is a general solution.

**23.** Find the particular solution to the differential equation ${y}^{\prime }{x}^{2}=y$ that passes through $(1,\frac{2}{e}),$ given that $y=C{e}^{-1\text{/}x}$ is a general solution.

**Solution.** $y=2{e}^{-1\text{/}x}$

**24.** Find the particular solution to the differential equation $8\frac{dx}{dt}=-2\;\cos  (2t)-\cos  (4t)$ that passes through $(pi,pi),$ given that $x=C-\frac{1}{8}\sin  (2t)-\frac{1}{32}\sin  (4t)$ is a general solution.

**25.** Find the particular solution to the differential equation $\frac{du}{dt}=\tan  \;u$ that passes through $(1,\frac{pi}{2}),$ given that $u={\sin  }^{-1}({e}^{C+t})$ is a general solution.

**Solution.** $u={\sin  }^{-1}({e}^{-1+t})$

**26.** Find the particular solution to the differential equation $\frac{dy}{dt}={e}^{(t+y)}$ that passes through $(1,0),$ given that $y=-\ln  (C-{e}^{t})$ is a general solution.

**27.** Find the particular solution to the differential equation ${y}^{\prime }(1-{x}^{2})=1+y$ that passes through $(0,-2),$ given that $y=C\frac{\sqrt{x+1}}{\sqrt{1-x}}-1$ is a general solution.

**Solution.** $y=-\frac{\sqrt{x+1}}{\sqrt{1-x}}-1$

For the following problems, find the general solution to the differential equation.

**28.** ${y}^{\prime }=3x+{e}^{x}$

**29.** ${y}^{\prime }=\ln  \;x+\tan  \;x$

**Solution.** $y=C-x+x\;\ln  \;x-\ln  (\cos  \;x)$

**30.** ${y}^{\prime }=\sin  \;x{e}^{\cos  \;x}$

**31.** ${y}^{\prime }={4}^{x}$

**Solution.** $y=C+\frac{{4}^{x}}{\ln  (4)}$

**32.** ${y}^{\prime }={\sin  }^{-1}(2x)$

**33.** ${y}^{\prime }=2t\sqrt{{t}^{2}+16}$

**Solution.** $y=\frac{2}{3}\sqrt{{t}^{2}+16}({t}^{2}+16)+C$

**34.** ${x}^{\prime }=\coth  \;t+\ln  \;t+3{t}^{2}$

**35.** ${x}^{\prime }=t\sqrt{4+t}$

**Solution.** $x=\frac{2}{15}\sqrt{4+t}(3{t}^{2}+4t-32)+C$

**36.** ${y}^{\prime }=y$

**37.** ${y}^{\prime }=\frac{y}{x}$

**Solution.** $y=Cx$

Solve the following initial-value problems starting from $y(0)=1$ and $y(0)=-1.$ Draw both solutions on the same graph.

**38.** $\frac{dy}{dt}=2t$

**39.** $\frac{dy}{dt}=-t$

**Solution.** $y=1-\frac{{t}^{2}}{2},y=-\frac{{t}^{2}}{2}-1$

**40.** $\frac{dy}{dt}=2y$

**41.** $\frac{dy}{dt}=-y$

**Solution.** $y={e}^{-t},y=-{e}^{-t}$

**42.** $\frac{dy}{dt}=2$

Solve the following initial-value problems starting from ${y}_{0}=10.$ At what time does $y$ increase to $100$ or drop to $1?$

**43.** $\frac{dy}{dt}=4t$

**Solution.** $y=2({t}^{2}+5),t=3\sqrt{5}$

**44.** $\frac{dy}{dt}=4y$

**45.** $\frac{dy}{dt}=-2y$

**Solution.** $y=10{e}^{-2t},t=-\frac{1}{2}\;\ln  \;(\frac{1}{10})$

**46.** $\frac{dy}{dt}={e}^{4t}$

**47.** $\frac{dy}{dt}={e}^{-4t}$

**Solution.** $y=\frac{1}{4}(41-{e}^{-4t}),$ never

Recall that a family of solutions includes solutions to a differential equation that differ by a constant. For the following problems, use your calculator to graph a family of solutions to the given differential equation. Use initial conditions from $y(t=0)=-10$ to $y(t=0)=10$ increasing by $2.$ Is there some critical point where the behavior of the solution begins to change?

**48.** **[T]** ${y}^{\prime }=y(x)$

**49.** **[T]** $x{y}^{\prime }=y$

**Solution.** Solution changes from increasing to decreasing at $y(0)=0$

**50.** **[T]** ${y}^{\prime }={t}^{3}$

**51.** **[T]** ${y}^{\prime }=x+y$ (*Hint:* $y=C{e}^{x}-x-1$ is the general solution)

**Solution.** Solution changes from increasing to decreasing at $y(0)=0$

**52.** **[T]** ${y}^{\prime }=x\;\ln  \;x+\sin  \;x$

**53.** Find the general solution to describe the velocity of a ball of mass $1\;\text{lb}$ that is thrown upward at a rate $a$ ft/sec.

**Solution.** $v(t)=-32t+a$

**54.** In the preceding problem, if the initial velocity of the ball thrown into the air is $a=25$ ft/s, write the particular solution to the velocity of the ball. Solve to find the time when the ball hits the ground.

**55.** You throw two objects with differing masses ${m}_{1}$ and ${m}_{2}$ upward into the air with the same initial velocity $a$ ft/s. What is the difference in their velocity after $1$ second?

**Solution.** $0$ ft/s

**56.** **[T]** You throw a ball of mass $1$ kilogram upward with a velocity of $a=25$ m/s on Mars, where the acceleration of gravity is $g=-3.711$ m/s². Use your calculator to approximate how much longer the ball is in the air on Mars than on Earth, where $g=-9.8m/{s}^{2}$.

**57.** **[T]** For the previous problem, use your calculator to approximate how much higher the ball went on Mars, where $g=-9.8m/{s}^{2}$.

**Solution.** $52.354$ meters

**58.** **[T]** A car on the freeway accelerates according to $a=15\;\cos  (pit),$ where $t$ is measured in hours. Set up and solve the differential equation to determine the velocity of the car if it has an initial speed of $50$ mph. After $40$ minutes of driving, what is the driver’s velocity?

**59.** **[T]** For the car in the preceding problem, find the expression for the distance the car has traveled in time $t,$ assuming an initial distance of $0.$ How long does it take the car to travel $100$ miles? Round your answer to hours and minutes.

**Solution.** $x=50t-\frac{15}{{pi}^{2}}\cos  (pit)+\frac{3}{{pi}^{2}},2$ hours $1$ minute

**60.** **[T]** For the previous problem, find the total distance traveled in the first hour.

**61.** Substitute $y=B{e}^{3t}$ into ${y}^{\prime }-y=8{e}^{3t}$ to find a particular solution.

**Solution.** $y=4{e}^{3t}$

**62.** Substitute $y=a\;\cos  (2t)+b\;\sin  (2t)$ into ${y}^{\prime }+y=4\;\sin  (2t)$ to find a particular solution.

**63.** Substitute $y=a+bt+c{t}^{2}$ into ${y}^{\prime }+y=1+{t}^{2}$ to find a particular solution.

**Solution.** $y=3-2t+{t}^{2}$

**64.** Substitute $y=a{e}^{t}\cos  \;t+b{e}^{t}\sin  \;t$ into ${y}^{\prime }=2{e}^{t}\cos  \;t$ to find a particular solution.

**65.** Solve ${y}^{\prime }={e}^{kt}$ with the initial condition $y(0)=0$ and solve ${y}^{\prime }=1$ with the same initial condition. As $k$ approaches $0,$ what do you notice?

**Solution.** $y=\frac{1}{k}({e}^{kt}-1)$ and $y=x$

### Key Terms

- **differential equation** — an equation involving a function $y=y(x)$ and one or more of its derivatives
- **general solution (or family of solutions)** — the entire set of solutions to a given differential equation
- **initial value(s)** — a value or set of values that a solution of a differential equation satisfies for a fixed value of the independent variable
- **initial velocity** — the velocity at time $t=0$
- **initial-value problem** — a differential equation together with an initial value or values
- **order of a differential equation** — the highest order of any derivative of the unknown function that appears in the equation
- **particular solution** — member of a family of solutions to a differential equation that satisfies a particular initial condition
- **solution to a differential equation** — a function $y=f(x)$ that satisfies a given differential equation


## 4.2. Direction Fields and Numerical Methods


**Learning Objectives.**

- Draw the direction field for a given first-order differential equation.
- Use a direction field to draw a solution curve of a first-order differential equation.
- Use Euler’s Method to approximate the solution to a first-order differential equation.

For the rest of this chapter we will focus on various methods for solving differential equations and analyzing the behavior of the solutions. In some cases it is possible to predict properties of a solution to a differential equation without knowing the actual solution. We will also study numerical methods for solving differential equations, which can be programmed by using various computer languages or even by using a spreadsheet program, such as Microsoft Excel.

### Creating Direction Fields

Direction fields (also called slope fields) are useful for investigating first-order differential equations. In particular, we consider a first-order differential equation of the form

$$y\prime =f(x,y).$$

An applied example of this type of differential equation appears in Newton’s law of cooling, which we will solve explicitly later in this chapter. First, though, let us create a direction field for the differential equation

$${T}^{\prime }(t)=-0.4(T-72).$$

Here $T(t)$ represents the temperature (in degrees Fahrenheit) of an object at time $t,$ and the ambient temperature is $72^\circ \text{F}\text{.}$ Figure 4.5 shows the direction field for this equation.

![Direction field for the differential equation ${T}^{\prime }(t)=-0.4(T-72).$ Two solutions are plotted: one with initial temperature less than $72^\circ \text{F}$ and the other with initial temperature greater than $72^\circ \text{F}\text{.}$](images/CNX_Calc_Figure_08_02_009.jpg)

The idea behind a direction field is the fact that the derivative of a function evaluated at a given point is the slope of the tangent line to the graph of that function at the same point. Other examples of differential equations for which we can create a direction field include

$$\begin{matrix}y\prime =3x+2y-4\\y\prime ={x}^{2}-{y}^{2}\\y\prime =\frac{2x+4}{y-2}.\end{matrix}$$

To create a direction field, we start with the first equation: $y\prime =3x+2y-4.$ We let $({x}_{0},{y}_{0})$ be any ordered pair, and we substitute these numbers into the right-hand side of the differential equation. For example, if we choose $x=1\;\text{and}\;y=2,$ substituting into the right-hand side of the differential equation yields

$$\begin{matrix}{y}^{\prime } & =3x+2y-4\\ & =3(1)+2(2)-4=3.\end{matrix}$$

This tells us that if a solution to the differential equation $y\prime =3x+2y-4$ passes through the point $(1,2),$ then the slope of the solution at that point must equal $3.$ To start creating the direction field, we put a short line segment at the point $(1,2)$ having slope $3.$ We can do this for any point in the domain of the function $f(x,y)=3x+2y-4,$ which consists of all ordered pairs $(x,y)$ in ${ℝ}^{2}.$ Therefore any point in the Cartesian plane has a slope associated with it, assuming that a solution to the differential equation passes through that point. The direction field for the differential equation ${y}^{\prime }=3x+2y-4$ is shown in Figure 4.6.

![Direction field for the differential equation $y\prime =3x+2y-4.$](images/CNX_Calc_Figure_08_02_001.jpg)

We can generate a direction field of this type for any differential equation of the form $y\prime =f(x,y).$

> **Definition.** A *direction field (slope field)* is a mathematical object used to graphically represent solutions to a first-order differential equation. At each point in a direction field, a line segment appears whose slope is equal to the slope of a solution to the differential equation passing through that point.

### Using Direction Fields

We can use a direction field to predict the behavior of solutions to a differential equation without knowing the actual solution. For example, the direction field in Figure 4.6 serves as a guide to the behavior of solutions to the differential equation $y\prime =3x+2y-4.$

To use a direction field, we start by choosing any point in the field. The line segment at that point serves as a signpost telling us what direction to go from there. For example, if a solution to the differential equation passes through the point $(0,1),$ then the slope of the solution passing through that point is given by $y\prime =3(0)+2(1)-4=-2.$ Now let $x$ increase slightly, say to $x=0.1.$ Using the method of linear approximations gives a formula for the approximate value of $y$ for $x=0.1.$ In particular,

$$\begin{matrix}L(x) & ={y}_{0}+{f}^{\prime }({x}_{0})(x-{x}_{0})\\ & =1-2(x-0)\\ & =1-2x.\end{matrix}$$

Substituting $x=0.1$ into $L(x)$ gives an approximate $y$ value of $0.8.$

At this point the slope of the solution changes (again according to the differential equation). We can keep progressing, recalculating the slope of the solution as we take small steps to the right, and watching the behavior of the solution. Figure 4.7 shows a graph of the solution passing through the point $(0,1).$

![Direction field for the differential equation $y\prime =3x+2y-4$ with the solution passing through the point $(0,1).$](images/CNX_Calc_Figure_08_02_002.jpg)

The curve is the graph of the solution to the initial-value problem

$$y\prime =3x+2y-4,\;y(0)=1.$$

This curve is called a *solution curve* passing through the point $(0,1).$ The exact solution to this initial-value problem is

$$y=-\frac{3}{2}x+\frac{5}{4}-\frac{1}{4}{e}^{2x},$$

and the graph of this solution is identical to the curve in Figure 4.7.

**Checkpoint 4.7.** Create a direction field for the differential equation $y\prime ={x}^{2}-{y}^{2}$ and sketch a solution curve passing through the point $(-1,2).$

**Solution.**

![A graph of the direction field for the differential equation y’ = x ^ 2 – y ^ 2. Along y = x and y = -x, the lines are horizontal. On either side of y = x and y = -x, the lines slant and direct solutions along those two functions. The rest of the lines are vertical. The solution going through (-1, 2) is shown. It curves down from about (-2.75, 10), through (-1, 2) and about (0, 1.5), and then up along the diagonal to (10, 10).](images/CNX_Calc_Figure_08_02_003.jpg)

**Hint.** Use $x$ and $y$ values ranging from $-5$ to $5.$ For each coordinate pair, calculate $y\prime$ using the right-hand side of the differential equation.

> Go to this [website](http://www.openstax.org/l/20_SlopeFields) to see more about slope fields.

Now consider the direction field for the differential equation $y\prime =(x-3)({y}^{2}-4),$ shown in Figure 4.8. This direction field has several interesting properties. First of all, at $y=-2$ and $y=2,$ horizontal dashes appear all the way across the graph. This means that if $y=-2,$ then $y\prime =0.$ Substituting this expression into the right-hand side of the differential equation gives

$$\begin{matrix}(x-3)({y}^{2}-4) & =(x-3)((-2{)}^{2}-4)\\ & =(x-3)(0)\\ & =0\\ & =y\prime .\end{matrix}$$

Therefore $y=-2$ is a solution to the differential equation. Similarly, $y=2$ is a solution to the differential equation. These are the only constant-valued solutions to the differential equation, as we can see from the following argument. Suppose $y=k$ is a constant solution to the differential equation. Then ${y}^{\prime }=0.$ Substituting this expression into the differential equation yields $0=(x-3)({k}^{2}-4).$ This equation must be true for all values of $x,$ so the second factor must equal zero. This result yields the equation ${k}^{2}-4=0.$ The solutions to this equation are $k=-2$ and $k=2,$ which are the constant solutions already mentioned. These are called the equilibrium solutions to the differential equation.

![Direction field for the differential equation $y\prime =(x-3)({y}^{2}-4)$ showing two solutions. These solutions are very close together, but one is barely above the equilibrium solution $y=-2$ and the other is barely below the same equilibrium solution.](images/CNX_Calc_Figure_08_02_004.jpg)

> **Definition.** Consider the differential equation $y\prime =f(x,y).$ An *equilibrium solution* is any solution to the differential equation of the form $y=c,$ where $c$ is a constant.

To determine the equilibrium solutions to the differential equation $y\prime =f(x,y),$ set the right-hand side equal to zero. An equilibrium solution of the differential equation is any function of the form $y=k$ such that $f(x,k)=0$ for all values of $x$ in the domain of $f.$

An important characteristic of equilibrium solutions concerns whether or not they approach the line $y=k$ as an asymptote for large values of $x.$

> **Definition.** Consider the differential equation ${y}^{\prime }=f(x,y),$ and assume that all solutions to this differential equation are defined for $x\ge {x}_{0}.$ Let $y=k$ be an equilibrium solution to the differential equation.
> 1. $y=k$ is an *asymptotically stable solution* to the differential equation if there exists $epsilon>0$ such that for any value $c\in (k-epsilon,k+epsilon)$ the solution to the initial-value problem
>   $${y}^{\prime }=f(x,y),\;y({x}_{0})=c$$
>   approaches $k$ as $x$ approaches infinity.
> 2. $y=k$ is an *asymptotically unstable solution* to the differential equation if there exists $epsilon>0$ such that for any value $c\in (k-epsilon,k+epsilon)$ the solution to the initial-value problem
>   $${y}^{\prime }=f(x,y),\;y({x}_{0})=c$$
>   never approaches $k$ as $x$ approaches infinity.
> 3. $y=k$ is an *asymptotically semi-stable solution* to the differential equation if it is neither asymptotically stable nor asymptotically unstable.

Now we return to the differential equation $y\prime =(x-3)({y}^{2}-4),$ with the initial condition $y(0)=0.5.$ The direction field for this initial-value problem, along with the corresponding solution, is shown in Figure 4.9.

![Direction field for the initial-value problem $y\prime =(x-3)({y}^{2}-4),y(0)=0.5.$](images/CNX_Calc_Figure_08_02_005.jpg)

The values of the solution to this initial-value problem stay between $y=-2$ and $y=2,$ which are the equilibrium solutions to the differential equation. However, an initial-value problem starting with $-2<y<2$ can never cross the equilibrium solutions $y=2$ and $y=-2$. Therefore, since ${y}^{2}-4<0$ and for $x>3,y'=(x-3)({y}^{2}-4)<0$, $y$ is decreasing and therefore approaches $y=-2$. Therefore, $y=-2$ is an asymptotically stable solution to the differential equation.

What happens when the initial value is below $y=-2?$ This scenario is illustrated in Figure 4.10, with the initial value $y(0)=-3.$

![Direction field for the initial-value problem $y\prime =(x-3)({y}^{2}-4),\;y(0)=-3.$](images/CNX_Calc_Figure_08_02_006.jpg)

We can see that for initial values $y<-2$ for $x>3,y'=(x-3)({y}^{2}-4)>0$ and $y$ is increasing and therefore approaches $y=-2$. This reaffirms that $y=-2$ is an asymptotically stable solution to the differential equation.

**Example 4.8.** *Stability of an Equilibrium Solution.* Create a direction field for the differential equation $y\prime ={(y-3)}^{2}({y}^{2}+y-2)$ and identify any equilibrium solutions. Classify each of the equilibrium solutions as stable, unstable, or semi-stable.

**Solution.** The direction field is shown in Figure 4.11.

![Direction field for the differential equation $y\prime ={(y-3)}^{2}({y}^{2}+y-2).$](images/CNX_Calc_Figure_08_02_007.jpg)

The equilibrium solutions are $y=-2,y=1,$ and $y=3.$ To classify each of the solutions, look at an arrow directly above or below each of these values. For example, at $y=-2$ the arrows directly below this solution point up, and the arrows directly above the solution point down. Therefore all initial conditions close to $y=-2$ approach $y=-2,$ and the solution is stable. For the solution $y=1,$ all initial conditions above and below $y=1$ are repelled (pushed away) from $y=1,$ so this solution is unstable. The solution $y=3$ is semi-stable, because for initial conditions slightly greater than $3,$ the solution approaches infinity, and for initial conditions slightly less than $3,$ the solution approaches $y=3.$

**Analysis.** It is possible to find the equilibrium solutions to the differential equation by setting the right-hand side equal to zero and solving for $y.$ This approach gives the same equilibrium solutions as those we saw in the direction field.

**Checkpoint 4.8.** Create a direction field for the differential equation $y\prime =(x+5)(y+2)({y}^{2}-4y+4)$ and identify any equilibrium solutions. Classify each of the equilibrium solutions as stable, unstable, or semi-stable.

**Solution.**

![A direction field with arrows pointing to the right at y = -4 and y = 4. The arrows point up for y > -4 and down for y < -4. Close to y = 4, the arrows are more horizontal, but the further away, the more vertical they become.](images/CNX_Calc_Figure_08_02_008.jpg)

The equilibrium solutions are $y=-2$ and $y=2.$ For this equation, $y=-2$ is an unstable equilibrium solution, and $y=2$ is a semi-stable equilibrium solution.

**Hint.** First create the direction field and look for horizontal dashes that go all the way across. Then examine the slope lines directly above and below the equilibrium solutions.

### Euler’s Method

Consider the initial-value problem

$${y}^{\prime }=2x-3,\;y(0)=3.$$

Integrating both sides of the differential equation gives $y={x}^{2}-3x+C,$ and solving for $C$ yields the particular solution $y={x}^{2}-3x+3.$ The solution for this initial-value problem appears as the parabola in Figure 4.12.

![Euler’s Method for the initial-value problem ${y}^{\prime }=2x-3,\;y(0)=3.$](images/CNX_Calc_Figure_08_02_010.jpg)

The red graph consists of line segments that approximate the solution to the initial-value problem. The graph starts at the same initial value of $(0,3).$ Then the slope of the solution at any point is determined by the right-hand side of the differential equation, and the length of the line segment is determined by increasing the $x$ value by $0.5$ each time (the *step size*). This approach is the basis of Euler’s Method.

Before we state Euler’s Method as a theorem, let’s consider another initial-value problem:

$${y}^{\prime }={x}^{2}-{y}^{2},\;y(-1)=2.$$

The idea behind direction fields can also be applied to this problem to study the behavior of its solution. For example, at the point $(-1,2),$ the slope of the solution is given by $y\prime ={(-1)}^{2}-{2}^{2}=-3,$ so the slope of the tangent line to the solution at that point is also equal to $-3.$ Now we define ${x}_{0}=-1$ and ${y}_{0}=2.$ Since the slope of the solution at this point is equal to $-3,$ we can use the method of linear approximation to approximate $y$ near $(-1,2).$

$$L(x)={y}_{0}+{f}^{\prime }({x}_{0})(x-{x}_{0}).$$

Here ${x}_{0}=-1,{y}_{0}=2,$ and ${f}^{\prime }({x}_{0})=-3,$ so the linear approximation becomes

$$\begin{matrix}L(x) & =2-3(x-(-1))\\ & =2-3x-3\\ & =-3x-1.\end{matrix}$$

Now we choose a *step size*. The step size is a small value, typically $0.1$ or less, that serves as an increment for $x;$ it is represented by the variable $h.$ In our example, let $h=0.1.$ Incrementing ${x}_{0}$ by $h$ gives our next $x$ value:

$${x}_{1}={x}_{0}+h=-1+0.1=-0.9.$$

We can substitute ${x}_{1}=-0.9$ into the linear approximation to calculate ${y}_{1}.$

$$\begin{matrix}{y}_{1} & =L({x}_{1})\\ & =-3(-0.9)-1\\ & =1.7.\end{matrix}$$

Therefore the approximate $y$ value for the solution when $x=-0.9$ is $y=1.7.$ We can then repeat the process, using ${x}_{1}=-0.9$ and ${y}_{1}=1.7$ to calculate ${x}_{2}$ and ${y}_{2}.$ The new slope is given by $y\prime ={(-0.9)}^{2}-{(1.7)}^{2}=-2.08.$ First, ${x}_{2}={x}_{1}+h=-0.9+0.1=-0.8.$ Using linear approximation gives

$$\begin{matrix}L(x) & ={y}_{1}+{f}^{\prime }({x}_{1})(x-{x}_{1})\\ & =1.7-2.08(x-(-0.9))\\ & =1.7-2.08x-1.872\\ & =-2.08x-0.172.\end{matrix}$$

Finally, we substitute ${x}_{2}=-0.8$ into the linear approximation to calculate ${y}_{2}.$

$$\begin{matrix}{y}_{2} & =L({x}_{2})\\ & =-2.08{x}_{2}-0.172\\ & =-2.08(-0.8)-0.172\\ & =1.492.\end{matrix}$$

Therefore the approximate value of the solution to the differential equation is $y=1.492$ when $x=-0.8.$

What we have just shown is the idea behind *Euler’s Method*. Repeating these steps gives a list of values for the solution. These values are shown in Section 4.2, rounded off to four decimal places.

|  |  |  |  |  |  |  |
|---|---|---|---|---|---|---|
| $\mathbf{n}$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ |
| $\mathbf{{x}_{n}}$ | $-1$ | $-0.9$ | $-0.8$ | $-0.7$ | $-0.6$ | $-0.5$ |
| $\mathbf{{y}_{n}}$ | $2$ | $1.7$ | $1.492$ | $1.3334$ | $1.2046$ | $1.0955$ |
| $\mathbf{n}$ | $6$ | $7$ | $8$ | $9$ | $10$ |  |
| $\mathbf{{x}_{n}}$ | $-0.4$ | $-0.3$ | $-0.2$ | $-0.1$ | $0$ |  |
| $\mathbf{{y}_{n}}$ | $1.0004$ | $1.9164$ | $1.8414$ | $1.7746$ | $1.7156$ |  |

> **Euler’s Method.** Consider the initial-value problem
> $y\prime =f(x,y),\;y({x}_{0})={y}_{0}.$
> To approximate a solution to this problem using Euler’s method, define
> $$\begin{matrix}{x}_{n}={x}_{0}+nh\\{y}_{n}={y}_{n-1}+hf({x}_{n-1},{y}_{n-1}).\end{matrix}$$
> Here $h>0$ represents the step size and $n$ is an integer, starting with $1.$ The number of steps taken is counted by the variable $n.$

Typically $h$ is a small value, say $0.1$ or $0.05.$ The smaller the value of $h,$ the more calculations are needed. The higher the value of $h,$ the fewer calculations are needed. However, the tradeoff results in a lower degree of accuracy for larger step size, as illustrated in Figure 4.13.

![Euler’s method for the initial-value problem ${y}^{\prime }=2x-3,y(0)=3$ with (a) a step size of $h=0.5;$ and (b) a step size of $h=0.25.$](images/CNX_Calc_Figure_08_02_011.jpg)

**Example 4.9.** *Using Euler’s Method.* Consider the initial-value problem

$${y}^{\prime }=3{x}^{2}-{y}^{2}+1,\;y(0)=2.$$

Use Euler’s method with a step size of $0.1$ to generate a table of values for the solution for values of $x$ between $0$ and $1.$

**Solution.** We are given $h=0.1$ and $f(x,y)=3{x}^{2}-{y}^{2}+1.$ Furthermore, the initial condition $y(0)=2$ gives ${x}_{0}=0$ and ${y}_{0}=2.$ Using Section 4.2 with $n=0,$ we can generate Section 4.2.

|  |  |  |
|---|---|---|
| $n$ | ${x}_{n}$ | ${y}_{n}={y}_{n-1}+hf({x}_{n-1},{y}_{n-1})$ |
| $0$ | $0$ | $2$ |
| $1$ | $0.1$ | ${y}_{1}={y}_{0}+hf({x}_{0},{y}_{0})=1.7$ |
| $2$ | $0.2$ | ${y}_{2}={y}_{1}+hf({x}_{1},{y}_{1})=1.514$ |
| $3$ | $0.3$ | ${y}_{3}={y}_{2}+hf({x}_{2},{y}_{2})=1.3968$ |
| $4$ | $0.4$ | ${y}_{4}={y}_{3}+hf({x}_{3},{y}_{3})=1.3287$ |
| $5$ | $0.5$ | ${y}_{5}={y}_{4}+hf({x}_{4},{y}_{4})=1.3001$ |
| $6$ | $0.6$ | ${y}_{6}={y}_{5}+hf({x}_{5},{y}_{5})=1.3061$ |
| $7$ | $0.7$ | ${y}_{7}={y}_{6}+hf({x}_{6},{y}_{6})=1.3435$ |
| $8$ | $0.8$ | ${y}_{8}={y}_{7}+hf({x}_{7},{y}_{7})=1.4100$ |
| $9$ | $0.9$ | ${y}_{9}={y}_{8}+hf({x}_{8},{y}_{8})=1.5032$ |
| $10$ | $1.0$ | ${y}_{10}={y}_{9}+hf({x}_{9},{y}_{9})=1.6202$ |

With ten calculations, we are able to approximate the values of the solution to the initial-value problem for values of $x$ between $0$ and $1.$

> For more information on [Euler's method](http://www.openstax.org/l/20_EulersMethod) use this applet.

**Checkpoint 4.9.** Consider the initial-value problem

$${y}^{\prime }={x}^{3}+{y}^{2},\;y(1)=-2.$$

Using a step size of $0.1,$ generate a table with approximate values for the solution to the initial-value problem for values of $x$ between $1$ and $2.$

**Solution.**

| $n$ | ${x}_{n}$ | ${y}_{n}={y}_{n-1}+hf({x}_{n-1},{y}_{n-1})$ |
|---|---|---|
| $0$ | $1$ | $-2$ |
| $1$ | $1.1$ | ${y}_{1}={y}_{0}+hf({x}_{0},{y}_{0})=-1.5$ |
| $2$ | $1.2$ | ${y}_{2}={y}_{1}+hf({x}_{1},{y}_{1})=-1.1419$ |
| $3$ | $1.3$ | ${y}_{3}={y}_{2}+hf({x}_{2},{y}_{2})=-0.8387$ |
| $4$ | $1.4$ | ${y}_{4}={y}_{3}+hf({x}_{3},{y}_{3})=-0.5487$ |
| $5$ | $1.5$ | ${y}_{5}={y}_{4}+hf({x}_{4},{y}_{4})=-0.2442$ |
| $6$ | $1.6$ | ${y}_{6}={y}_{5}+hf({x}_{5},{y}_{5})=0.0993$ |
| $7$ | $1.7$ | ${y}_{7}={y}_{6}+hf({x}_{6},{y}_{6})=0.5099$ |
| $8$ | $1.8$ | ${y}_{8}={y}_{7}+hf({x}_{7},{y}_{7})=1.0272$ |
| $9$ | $1.9$ | ${y}_{9}={y}_{8}+hf({x}_{8},{y}_{8})=1.7159$ |
| $10$ | $2$ | ${y}_{10}={y}_{9}+hf({x}_{9},{y}_{9})=2.6962$ |

**Hint.** Start by identifying the value of $h,$ then figure out what $f(x,y)$ is. Then use the formula for Euler’s Method to calculate ${y}_{1},{y}_{2},$ and so on.

> Visit this [website](http://www.openstax.org/l/20_EulerMethod2) for a practical application of the material in this section.

### Key Concepts

- A direction field is a mathematical object used to graphically represent solutions to a first-order differential equation.
- Euler’s Method is a numerical technique that can be used to approximate solutions to a differential equation.

### Key Equations

|  |  |
|---|---|
| **Euler’s Method** | $\begin{matrix}{x}_{n}={x}_{0}+nh\\{y}_{n}={y}_{n-1}+hf({x}_{n-1},{y}_{n-1}),\text{where}\;h\;\text{is the step size}\end{matrix}$ |

### Exercises

For the following problems, use the direction field below from the differential equation $y\prime =-2y.$ Sketch the graph of the solution for the given initial conditions.

![A direction field with horizontal arrows pointing to the right at 0. The arrows above the x axis point down and to the right. The further away from the x axis, the steeper the arrows are, and the closer to the x axis, the flatter the arrows are. Likewise, the arrows below the x axis point up and to the right. The further away from the x axis, the steeper the arrows are, and the closer to the x axis, the flatter the arrows are.](images/CNX_Calc_Figure_08_02_201.jpg)

**1.** $y(0)=1$

**2.** $y(0)=0$

**Solution.**

![A graph of the given direction field with a flat line drawn on the axis. The arrows point up for y < 0 and down for y > 0. The closer they are to the x axis, the more horizontal the arrows are, and the further away they are, the more vertical they become.](images/CNX_Calc_Figure_08_02_203-935c.jpg)

**3.** $y(0)=-1$

**4.** Are there any equilibria? What are their stabilities?

**Solution.** $y=0$ is a stable equilibrium

For the following problems, use the direction field below from the differential equation $y\prime ={y}^{2}-2y.$ Sketch the graph of the solution for the given initial conditions.

![A direction field with horizontal arrows at y = 0 and y = 2. The arrows point up for y > 2 and for y < 0. The arrows point down for 0 < y < 2. The closer the arrows are to these lines, the more horizontal they are, and the further away, the more vertical the arrows are.](images/CNX_Calc_Figure_08_02_205.jpg)

**5.** $y(0)=3$

**6.** $y(0)=1$

**Solution.**

![A direction field with horizontal arrows at y = 0 and y = 2. The arrows point up for y > 2 and for y < 0. The arrows point down for 0 < y < 2. The closer the arrows are to these lines, the more horizontal they are, and the further away, the more vertical the arrows are. A solution is sketched that follows y = 2 in quadrant two, goes through (0, 1), and then follows the x axis.](images/CNX_Calc_Figure_08_02_207.jpg)

**7.** $y(0)=-1$

**8.** Are there any equilibria? What are their stabilities?

**Solution.** $y=0$ is a stable equilibrium and $y=2$ is unstable

Draw the direction field for the following differential equations, then solve the differential equation.

**9.** $y\prime ={t}^{3}$

**10.** $y\prime ={e}^{t}$

**Solution.** General solution is $y={e}^{t}+C$.

![A direction field over the four quadrants. As t goes from 0 to infinity, the arrows become more and more vertical after being horizontal closer to x = 0.](images/CNX_Calc_Figure_08_02_210.jpg)

**11.** $\frac{dy}{dx}={x}^{2}\cos  \;x$

**12.** $\frac{dy}{dt}=t{e}^{t}$

**Solution.** General solution is $y={e}^{t}(t-1)+C$.

![A direction field over (-2, 2) in the x and y axes. The arrows point slightly down and to the right over (-2, 0) and gradually become vertical over (0, 2).](images/CNX_Calc_Figure_08_02_212.jpg)

**13.** $\frac{dx}{dt}=\cosh  (t)$

Draw the directional field for the following differential equations. What can you say about the behavior of the solution? Are there equilibria? What stability do these equilibria have?

**14.** $y\prime ={y}^{2}-1$

**Solution.**

![A direction field with horizontal arrows pointing to the right at y = 1 and y = -1. The arrows point up for y < -1 and y > 1. The arrows point down for -1 < y < 1. The closer the arrows are to these lines, the more horizontal they are, and the further away they are, the more vertical they are.](images/CNX_Calc_Figure_08_02_214.jpg)

**15.** $y\prime =y-x$

**16.** $y\prime =1-{y}^{2}-{x}^{2}$

**Solution.**

![A direction field with arrows pointing down and to the right for nearly all points in (-2, 2) on the x and y axes. Close to the origin, the arrows become more horizontal, point to the upper right, become more horizontal, and then point down to the right again.](images/CNX_Calc_Figure_08_02_216.jpg)

**17.** $y\prime ={t}^{2}\sin  \;y$

**18.** $y\prime =3y+xy$

**Solution.**

![A direction field with horizontal arrows pointing to the right on the x axis and x = -3. Above the x axis and for x < -3, the arrows point down. For x > -3, the arrows point up. Below the x axis and for x < -3, the arrows point up. For x > -3, the arrows point down. The further away from the x axis and x = -3, the arrows become more vertical, and the closer they become, the more horizontal they become.](images/CNX_Calc_Figure_08_02_218.jpg)

Match the direction field with the given differential equations. Explain your selections.

![A direction field with arrows pointing down and to the right in quadrants two and three. After crossing the y axis, the arrows change direction and point up to the right.](images/CNX_Calc_Figure_08_02_219a.jpg)

![A direction field with horizontal arrows pointing to the left in quadrants two and three. In crossing the y axis, the arrows switch and point upward in quadrants one and four.](images/CNX_Calc_Figure_08_02_219b.jpg)

![A direction field with horizontal arrows pointing to the right on the x axis. Above, the arrows point down and to the right, and below, the arrows point up and to the right. The further from the x axis, the more vertical the arrows become.](images/CNX_Calc_Figure_08_02_219c.jpg)

![A direction field with horizontal arrows on the x and y axes. The arrows point down and to the right in quadrants one and three. They point up and to the right in quadrants two and four.](images/CNX_Calc_Figure_08_02_219d.jpg)

![A direction field with arrows pointing up in quadrants two and three, to the right on the y axis, and down in quadrants one and four.](images/CNX_Calc_Figure_08_02_219e.jpg)

**19.** $y\prime =-3y$

**20.** $y\prime =-3t$

**Solution.** E

**21.** $y\prime ={e}^{t}$

**22.** $y\prime =\frac{1}{2}y+t$

**Solution.** A

**23.** $y\prime =-ty$

Match the direction field with the given differential equations. Explain your selections.

![A direction field with horizontal arrows pointing to the right on the x and y axes. In quadrants one and three, the arrows point up, and in quadrants two and four, they point down.](images/CNX_Calc_Figure_08_02_220a.jpg)

![A direction field with horizontal arrows pointing to the right on the x and y axes. In quadrants one and three, the arrows point up and to the right, and in quadrants two and four, the arrows point down and to the right.](images/CNX_Calc_Figure_08_02_220b.jpg)

![A direction field with horizontal arrows pointing to the right on the x and y axes. In quadrants two and three, the arrows point down, and in quadrants one and four, the arrows point up.](images/CNX_Calc_Figure_08_02_220c.jpg)

![A direction field with horizontal arrows pointing to the right on the x axis. The arrows point up and to the right in all quadrants. The closer the arrows are to the x axis, the more horizontal the arrows are, and the further away they are, the more vertical they are.](images/CNX_Calc_Figure_08_02_220d.jpg)

![A direction field with horizontal arrows on the y axis. The arrows are also more horizontal closer to y = 1.5, y = -1.5, and the y axis. For y > 1.5 and x < 0, for y < -1.5 and x < 0, and for -1.5 < y < 1.5 and x > 0-, the arrows point down. For y> 1.5 and x > 0, for y < -1.5, for y < -1.5 and x > 0, and for -1.5 < y < 1.5 and x < 0, the arrows point up.](images/CNX_Calc_Figure_08_02_220e.jpg)

**24.** $y\prime =t\;\sin  \;y$

**Solution.** B

**25.** $y\prime =-t\;\cos  \;y$

**26.** $y\prime =t\;\tan  \;y$

**Solution.** A

**27.** $y\prime ={\sin  }^{2}y$

**28.** $y\prime ={y}^{2}{t}^{3}$

**Solution.** C

Estimate the following solutions using Euler’s method with $n=5$ steps over the interval $t=[0,1].$ If you are able to solve the initial-value problem exactly, compare your solution with the exact solution. If you are unable to solve the initial-value problem, the exact solution will be provided for you to compare with Euler’s method. How accurate is Euler’s method?

**29.** $y\prime =-3y,\;y(0)=1$

**30.** $y\prime ={t}^{2}, y(0) = 2$

**Solution.** $2.24,$ exact: $2$

**31.** ${y}^{\prime }=3t-y,y(0)=1.$ Exact solution is $y=3t+4{e}^{-t}-3$

**32.** ${y}^{\prime }=y+{t}^{2},y(0)=3.$ Exact solution is $y=5{e}^{t}-2-{t}^{2}-2t$

**Solution.** $7.739264,$ exact: $5(e-1)$

**33.** ${y}^{\prime }=2t,y(0)=0$

**34.** **[T]** $y\prime ={e}^{(x+y)},y(0)=-1.$ Exact solution is $y=-\ln  (e+1-{e}^{x})$

**Solution.** $-0.2535$ exact: $0$

**35.** ${y}^{\prime }={y}^{2}\ln  (x+1),y(0)=1.$ Exact solution is $y=-\frac{1}{(x+1)(\ln  (x+1)-1)}$

**36.** ${y}^{\prime }={2}^{x},y(0)=0,$ Exact solution is $y=\frac{{2}^{x}-1}{\ln  (2)}$

**Solution.** $1.345,$ exact: $\frac{1}{\ln  (2)}$

**37.** ${y}^{\prime }=y,y(0)=-1.$ Exact solution is $y=-{e}^{x}.$

**38.** ${y}^{\prime }=-5t,y(0)=-2.$ Exact solution is $y=-\frac{5}{2}{t}^{2}-2$

**Solution.** $-4,$ exact: $-1\text{/}2$

Differential equations can be used to model disease epidemics. In the next set of problems, we examine the change of size of two sub-populations of people living in a city: individuals who are infected and individuals who are susceptible to infection. $S$ represents the size of the susceptible population, and $I$ represents the size of the infected population. We assume that if a susceptible person interacts with an infected person, there is a probability $c$ that the susceptible person will become infected. Each infected person recovers from the infection at a rate $r$ and becomes susceptible again. We consider the case of influenza, where we assume that no one dies from the disease, so we assume that the total population size of the two sub-populations is a constant number, $N.$ The differential equations that model these population sizes are

$$\begin{matrix}S\prime =rI-cSI\;\text{and}\\I\prime =cSI-rI.\end{matrix}$$

Here $c$ represents the contact rate and $r$ is the recovery rate.

**39.** Show that, by our assumption that the total population size is constant $(S+I=N),$ you can reduce the system to a single differential equation in $I\text{:}\;I\prime =c(N-I)I-rI.$

**40.** Assuming the parameters are $c=0.5,N=5,$ and $r=0.5,$ draw the resulting directional field.

**Solution.**

![A direction field with horizontal arrows pointing to the right on the x axis and at y = 4. The arrows below the x axis and above y = 4 point down and to the right. The arrows between the x axis and y = 4 point up and to the right.](images/CNX_Calc_Figure_08_02_221.jpg)

**41.** **[T]** Use computational software or a calculator to compute an approximate
          solution to the initial-value problem $y\prime =ty,\;y(0)=2$ using Euler's Method with a given step size $h.$ Find the solution at $t=1$
          in terms of $h.$
          *Hint*: Here is "pseudo-code" for how to write a computer program to
          perform Euler's Method for $y\prime =f(t,y),y(0)={y}_{0}\text{:}$

- Create function $f(t,y).$
- Define parameters $y(0)={y}_{0},\;t(0)=0,$ step size $h,$ and total number of steps, $N$
- Write a *for* loop:
              
                  *for*
                  $\text{k}=0\;\text{to}\;N$
              
              
                  $\;\text{fn}=\text{f}(\text{t}(\text{k}),\text{y}(\text{k}))$
              
              
                  $\;\text{y}(\text{k+1})=\text{y}(\text{k})+\text{h*fn}$
              
              
                  $\;\text{t}(\text{k+1})=\text{t}(\text{k})+\text{h}$

Refer to your answer for Section 4.2 to solve the following exercises.

**42.** Solve the initial-value problem for the exact solution.

**Solution.** $y\prime =2{e}^{{t}^{2}\text{/}2}$

**43.** Draw the directional field

**44.** Compute using $h=1$

**Solution.** $2$

**45.** Compute using **[T]** $h=0.1$

**46.** Compute using **[T]** $h=0.001$

**Solution.** $3.2756$

**47.** Compute using **[T]** $h=0.0001$

**48.** **[T]** Evaluate the exact solution at $t=1.$ Make a table of errors for the relative error between the Euler’s method solution and the exact solution. How much does the error change? Can you explain?

**Solution.** $2\sqrt{e}$

|  |  |
|---|---|
| $h=0.1$ | $0.3935$ |
| $h=0.01$ | $0.06163$ |
| $h=0.001$ | $0.006612$ |
| $h=0.0001$ | $0.0006661$ |

Consider the initial-value problem $y\prime =-2y,\;y(0)=2.$

**49.** Show that $y=2{e}^{-2x}$ solves this initial-value problem.

**50.** Draw the directional field of this differential equation.

**Solution.**

![A direction field with horizontal arrows pointing to the right on the x axis. Above the x axis, the arrows point down and to the right. Below the x axis, the arrows point up and to the right. The closer the arrows are to the x axis, the more horizontal the arrows are, and the further away they are from the x axis, the more vertical the arrows are.](images/CNX_Calc_Figure_08_02_223.jpg)

**51.** **[T]** By hand or by calculator or computer, approximate the solution using Euler’s Method at $t=10$ using $h=2.$

**52.** **[T]** By calculator or computer, approximate the solution using Euler’s Method at $t=10$ using $h=0.1.$

**Solution.** $4.0741{e}^{-10}$

**53.** **[T]** Plot exact answer and each Euler approximation (for $h=2$ and $h=0.1)$ at each $h$ on the directional field. What do you notice?

### Key Terms

- **asymptotically semi-stable solution** — $y=k$ if it is neither asymptotically stable nor asymptotically unstable
- **asymptotically stable solution** — $y=k$ if there exists $epsilon>0$ such that for any value $c\in (k-epsilon,k+epsilon)$ the solution to the initial-value problem ${y}^{\prime }=f(x,y),\;y({x}_{0})=c$ approaches $k$ as $x$ approaches infinity
- **asymptotically unstable solution** — $y=k$ if there exists $epsilon>0$ such that for any value $c\in (k-epsilon,k+epsilon)$ the solution to the initial-value problem ${y}^{\prime }=f(x,y),\;y({x}_{0})=c$ never approaches $k$ as $x$ approaches infinity
- **direction field (slope field)** — a mathematical object used to graphically represent solutions to a first-order differential equation; at each point in a direction field, a line segment appears whose slope is equal to the slope of a solution to the differential equation passing through that point
- **equilibrium solution** — any solution to the differential equation of the form $y=c,$ where $c$ is a constant
- **Euler’s Method** — a numerical technique used to approximate solutions to an initial-value problem
- **solution curve** — a curve graphed in a direction field that corresponds to the solution to the initial-value problem passing through a given point in the direction field
- **step size** — the increment $h$ that is added to the $x$ value at each step in Euler’s Method


## 4.3. Separable Equations


**Learning Objectives.**

- Use separation of variables to solve a differential equation.
- Solve applications using separation of variables.

We now examine a solution technique for finding exact solutions to a class of differential equations known as separable differential equations. These equations are common in a wide variety of disciplines, including physics, chemistry, and engineering. We illustrate a few applications at the end of the section.

### Separation of Variables

We start with a definition and some examples.

> **Definition.** A *separable differential equation* is any equation that can be written in the form
> $$y\prime =f(x)g(y).$$

The term ‘separable’ refers to the fact that the right-hand side of the equation can be separated into a function of $x$ times a function of $y.$ Examples of separable differential equations include

$$\begin{matrix}\\\\y\prime =({x}^{2}-4)(3y+2)\\y\prime =6{x}^{2}+4x\\y\prime =\sec  \;y+\tan  \;y\\y\prime =xy+3x-2y-6.\end{matrix}$$

The second equation is separable with $f(x)=6{x}^{2}+4x$ and $g(y)=1,$ the third equation is separable with $f(x)=1$ and $g(y)=\sec  \;y+\tan  \;y,$ and the right-hand side of the fourth equation can be factored as $(x-2)(y+3),$ so it is separable as well. The third equation is also called an *autonomous differential equation* because the right-hand side of the equation is a function of $y$ alone. If a differential equation is separable, then it is possible to solve the equation using the method of *separation of variables*.

> **Separation of Variables.**
> 1. Check for any values of $y$ that make $g(y)=0.$ These correspond to constant solutions.
> 2. Rewrite the differential equation in the form $\frac{dy}{g(y)}=f(x)dx.$
> 3. Integrate both sides of the equation.
> 4. Solve the resulting equation for $y$ if possible.
> 5. If an initial condition exists, substitute the appropriate values for $x$ and $y$ into the equation and solve for the constant.
> Note that Step 4. states “Solve the resulting equation for $y$ if possible.” It is not always possible to obtain $y$ as an explicit function of $x.$ Quite often we have to be satisfied with finding $y$ as an implicit function of $x.$

**Example 4.10.** *Using Separation of Variables.* Find a general solution to the differential equation $y\prime =({x}^{2}-4)(3y+2)$ using the method of separation of variables.

**Solution.** Follow the five-step method of separation of variables.

1. In this example, $f(x)={x}^{2}-4$ and $g(y)=3y+2.$ Setting $g(y)=0$ gives $y=-\frac{2}{3}$ as a constant solution.
2. Rewrite the differential equation in the form
  $$\frac{dy}{3y+2}=({x}^{2}-4)dx.$$
3. Integrate both sides of the equation:
  $$\int \frac{dy}{3y+2}=\int ({x}^{2}-4)\;dx.$$
  Let $u=3y+2.$ Then $du=3\frac{dy}{dx}dx,$ so the equation becomes
  $$\begin{matrix}\frac{1}{3}\int \frac{1}{u}du & = & \frac{1}{3}{x}^{3}-4x+C\\\frac{1}{3}\;\ln  |u| & = & \frac{1}{3}{x}^{3}-4x+C\\\frac{1}{3}\;\ln  |3y+2| & = & \frac{1}{3}{x}^{3}-4x+C.\end{matrix}$$
4. To solve this equation for $y,$ first multiply both sides of the equation by $3.$
  $$\ln  |3y+2|={x}^{3}-12x+3C$$
  Now we use some logic in dealing with the constant $C.$ Since $C$ represents an arbitrary constant, $3C$ also represents an arbitrary constant. If we call the second arbitrary constant ${C}_{1},$ the equation becomes
  $$\ln  |3y+2|={x}^{3}-12x+{C}_{1}.$$
  Now exponentiate both sides of the equation (i.e., make each side of the equation the exponent for the base $e).$
  $$\begin{matrix}{e}^{\ln  |3y+2|} & = & {e}^{{x}^{3}-12x+{C}_{1}}\\|3y+2| & = & {e}^{{C}_{1}}{e}^{{x}^{3}-12x}\end{matrix}$$
  Again define a new constant ${C}_{2}={e}^{{c}_{1}}$ (note that ${C}_{2}>0)\text{:}$
  $$|3y+2|={C}_{2}{e}^{{x}^{3}-12x}.$$
  This corresponds to two separate equations: $3y+2={C}_{2}{e}^{{x}^{3}-12x}$ and $3y+2=-{C}_{2}{e}^{{x}^{3}-12x}.$ 
  The solution to either equation can be written in the form $y=\frac{-2\pm {C}_{2}{e}^{{x}^{3}-12x}}{3}.$ 
  Since ${C}_{2}>0,$ it does not matter whether we use plus or minus, so the constant can actually have either sign. Furthermore, the subscript on the constant $C$ is entirely arbitrary, and can be dropped. Therefore the solution can be written as
  $$y=\frac{-2+C{e}^{{x}^{3}-12x}}{3}.$$
5. No initial condition is imposed, so we are finished.

**Checkpoint 4.10.** Use the method of separation of variables to find a general solution to the differential equation $y\prime =2xy+3y-4x-6.$

**Solution.** $y=2+C{e}^{{x}^{2}+3x}$

**Hint.** First factor the right-hand side of the equation by grouping, then use the five-step strategy of separation of variables.

**Example 4.11.** *Solving an Initial-Value Problem.* Using the method of separation of variables, solve the initial-value problem

$$y\prime =(2x+3)({y}^{2}-4),\;y(0)=-1.$$

**Solution.** Follow the five-step method of separation of variables.

1. In this example, $f(x)=2x+3$ and $g(y)={y}^{2}-4.$ Setting $g(y)=0$ gives $y=\pm 2$ as constant solutions.
2. Divide both sides of the equation by ${y}^{2}-4$ and multiply by $dx.$ This gives the equation
  $$\frac{dy}{{y}^{2}-4}=(2x+3)\;dx.$$
3. Next integrate both sides:
  $$\int \frac{1}{{y}^{2}-4}\;dy=\int (2x+3)\;dx.$$
  To evaluate the left-hand side, use the method of partial fraction decomposition. This leads to the identity
  $$\frac{1}{{y}^{2}-4}=\frac{1}{4}(\frac{1}{y-2}-\frac{1}{y+2}).$$
  Then Section 4.3 becomes
  $$\begin{matrix}\frac{1}{4}\int (\frac{1}{y-2}-\frac{1}{y+2})\;dy & = & \int (2x+3)\;dx\\\frac{1}{4}(\ln  |y-2|-\ln  |y+2|) & = & {x}^{2}+3x+C.\end{matrix}$$
  Multiplying both sides of this equation by $4$ and replacing $4C$ with ${C}_{1}$ gives
  $$\begin{matrix}\ln  |y-2|-\ln  |y+2| & = & 4{x}^{2}+12x+{C}_{1}\\\ln  |\frac{y-2}{y+2}| & = & 4{x}^{2}+12x+{C}_{1}.\end{matrix}$$
4. It is possible to solve this equation for *y*. First exponentiate both sides of the equation and define ${C}_{2}={e}^{{C}_{1}}\text{:}$
  $$|\frac{y-2}{y+2}|={C}_{2}{e}^{4{x}^{2}+12x}.$$
  Next we can remove the absolute value and let ${C}_{2}$ be either positive or negative. Then multiply both sides by $y+2.$
  $$\begin{matrix}\\\\y-2={C}_{2}(y+2){e}^{4{x}^{2}+12x}\\y-2={C}_{2}y{e}^{{}^{4{x}^{2}+12x}}+2{C}_{2}{e}^{{}^{4{x}^{2}+12x}}.\end{matrix}$$
  Now collect all terms involving *y* on one side of the equation, and solve for $y\text{:}$
  $$\begin{matrix}y-{C}_{2}y{e}^{4{x}^{2}+12x} & = & 2+2{C}_{2}{e}^{4{x}^{2}+12x}\\y(1-{C}_{2}{e}^{4{x}^{2}+12x}) & = & 2+2{C}_{2}{e}^{4{x}^{2}+12x}\\y & = & \frac{2+2{C}_{2}{e}^{4{x}^{2}+12x}}{1-{C}_{2}{e}^{4{x}^{2}+12x}}.\end{matrix}$$
5. To determine the value of ${C}_{2},$ substitute $x=0$ and $y=-1$ into the general solution. Alternatively, we can put the same values into an earlier equation, namely the equation $\frac{y-2}{y+2}={C}_{2}{e}^{4{x}^{2}+12}.$ This is much easier to solve for ${C}_{2}\text{:}$
  $$\begin{matrix}\frac{y-2}{y+2} & = & {C}_{2}{e}^{4{x}^{2}+12x}\\\frac{-1-2}{-1+2} & = & {C}_{2}{e}^{4{(0)}^{2}+12(0)}\\{C}_{2} & = & -3.\end{matrix}$$
  Therefore the solution to the initial-value problem is
  $$y=\frac{2-6{e}^{4{x}^{2}+12x}}{1+3{e}^{4{x}^{2}+12x}}.$$
  A graph of this solution appears in Figure 4.14.
  images/CNX_Calc_Figure_08_03_001.jpg

**Checkpoint 4.11.** Find the solution to the initial-value problem

$$6y\prime =(2x+1)({y}^{2}-2y-8),\;y(0)=-3$$

using the method of separation of variables.

**Solution.** $y=\frac{4+14{e}^{{x}^{2}+x}}{1-7{e}^{{x}^{2}+x}}$

**Hint.** Follow the steps for separation of variables to solve the initial-value problem.

### Applications of Separation of Variables

Many interesting problems can be described by separable equations. We illustrate two types of problems: solution concentrations and Newton’s law of cooling.

#### Solution concentrations

Consider a tank being filled with a salt solution. We would like to determine the amount of salt present in the tank as a function of time. We can apply the process of separation of variables to solve this problem and similar problems involving solution concentrations.

**Example 4.12.** *Determining Salt Concentration over Time.* A tank containing $100\;\text{L}$ of a brine solution initially has $4\;\text{kg}$ of salt dissolved in the solution. At time $t=0,$ another brine solution flows into the tank at a rate of $2\;\text{L/min}\text{.}$ This brine solution contains a concentration of $0.5\;\text{kg/L}$ of salt. At the same time, a stopcock is opened at the bottom of the tank, allowing the combined solution to flow out at a rate of $2\;\text{L/min},$ so that the level of liquid in the tank remains constant (Figure 4.15). Find the amount of salt in the tank as a function of time (measured in minutes), and find the limiting amount of salt in the tank, assuming that the solution in the tank is well mixed at all times.

![A brine tank with an initial amount of salt solution accepts an input flow and delivers an output flow. How does the amount of salt change with time?](images/CNX_Calc_Figure_08_03_002.jpg)

**Solution.** First we define a function $u(t)$ that represents the amount of salt in kilograms in the tank as a function of time. Then $\frac{du}{dt}$ represents the rate at which the amount of salt in the tank changes as a function of time. Also, $u(0)$ represents the amount of salt in the tank at time $t=0,$ which is $4$ kilograms.

The general setup for the differential equation we will solve is of the form

$$\frac{du}{dt}=\text{INFLOW RATE}-\text{OUTFLOW RATE}.$$

INFLOW RATE represents the rate at which salt enters the tank, and OUTFLOW RATE represents the rate at which salt leaves the tank. Because solution enters the tank at a rate of $2$ L/min, and each liter of solution contains $0.5$ kilogram of salt, every minute $2(0.5)=1\;\text{kilogram}$ of salt enters the tank. Therefore INFLOW RATE = $1.$

To calculate the rate at which salt leaves the tank, we need the concentration of salt in the tank at any point in time. Since the actual amount of salt varies over time, so does the concentration of salt. However, the volume of the solution remains fixed at 100 liters. The number of kilograms of salt in the tank at time $t$ is equal to $u(t).$ Thus, the concentration of salt is $\frac{u(t)}{100}$ kg/L, and the solution leaves the tank at a rate of $2$ L/min. Therefore salt leaves the tank at a rate of $\frac{u(t)}{100}\cdot  2=\frac{u(t)}{50}$ kg/min, and OUTFLOW RATE is equal to $\frac{u(t)}{50}.$ Therefore the differential equation becomes $\frac{du}{dt}=1-\frac{u}{50},$ and the initial condition is $u(0)=4.$ The initial-value problem to be solved is

$$\frac{du}{dt}=1-\frac{u}{50},\;u(0)=4.$$

The differential equation is a separable equation, so we can apply the five-step strategy for solution.

Step 1. Setting $1-\frac{u}{50}=0$ gives $u=50$ as a constant solution. Since the initial amount of salt in the tank is $4$ kilograms, this solution does not apply.

Step 2. Rewrite the equation as

$$\frac{du}{dt}=\frac{50-u}{50}.$$

Then multiply both sides by $dt$ and divide both sides by $50-u\text{:}$

$$\frac{du}{50-u}=\frac{dt}{50}.$$

Step 3. Integrate both sides:

$$\begin{matrix}\int \frac{du}{50-u} & = & \int \frac{dt}{50}\\-\ln  |50-u| & = & \frac{t}{50}+C.\end{matrix}$$

Step 4. Solve for $u(t)\text{:}$

$$\begin{matrix}\ln  |50-u| & = & -\frac{t}{50}-C\\{e}^{\ln  |50-u|} & = & {e}^{-(t\text{/}50)-C}\\|50-u| & = & {C}_{1}{e}^{-t\text{/}50}.\end{matrix}$$

Eliminate the absolute value by allowing the constant to be either positive or negative:

$$50-u={C}_{1}{e}^{-t\text{/}50}.$$

Finally, solve for $u(t)\text{:}$

$$u(t)=50-{C}_{1}{e}^{-t\text{/}50}.$$

Step 5. Solve for ${C}_{1}\text{:}$

$$\begin{matrix}u(0) & = & 50-{C}_{1}{e}^{-0\text{/}50}\\4 & = & 50-{C}_{1}\\{C}_{1} & = & 46.\end{matrix}$$

The solution to the initial value problem is $u(t)=50-46{e}^{-t\text{/}50}.$ To find the limiting amount of salt in the tank, take the limit as $t$ approaches infinity:

$$\begin{matrix}\lim_{t\to \infty }u(t) & =50-46{e}^{-t\text{/}50}\\ & =50-46(0)\\ & =50.\end{matrix}$$

Note that this was the constant solution to the differential equation. If the initial amount of salt in the tank is $50$ kilograms, then it remains constant. If it starts at less than 50 kilograms, then it approaches 50 kilograms over time.

**Checkpoint 4.12.** A tank contains $3$ kilograms of salt dissolved in $75$ liters of water. A salt solution of $0.4\;\text{kg salt/L}$ is pumped into the tank at a rate of $6\;\text{L/min}$ and is drained at the same rate. Solve for the salt concentration at time $t.$ Assume the tank is well mixed at all times.

**Solution.** Initial value problem:

$\frac{du}{dt}=2.4-\frac{2u}{25},\;u(0)=3$

$\text{Solution:}\;u(t)=30-27{e}^{-2t\text{/}25}$ 
  $\text{Concentration:}30-27{e}^{\frac{-2t}{25}}$

**Hint.** Follow the steps in Example 4.12 and determine an expression for INFLOW and OUTFLOW. Formulate an initial-value problem, and then solve it.

#### Newton’s law of cooling

Newton’s law of cooling states that the rate of change of an object’s temperature is proportional to the difference between its own temperature and the ambient temperature (i.e., the temperature of its surroundings). If we let $T(t)$ represent the temperature of an object as a function of time, then $\frac{dT}{dt}$ represents the rate at which that temperature changes. The temperature of the object’s surroundings can be represented by ${T}_{s}.$ Then Newton’s law of cooling can be written in the form

$$\frac{dT}{dt}=k(T(t)-{T}_{s})$$

or simply

$$\frac{dT}{dt}=k(T-{T}_{s}).$$

The temperature of the object at the beginning of any experiment is the initial value for the initial-value problem. We call this temperature ${T}_{0}.$ Therefore the initial-value problem that needs to be solved takes the form

$$\frac{dT}{dt}=k(T-{T}_{s}),\;T(0)={T}_{0},$$

where $k$ is a constant that needs to be either given or determined in the context of the problem. We use these equations in Example 4.13.

**Example 4.13.** *Waiting for a Pizza to Cool.* A pizza is removed from the oven after baking thoroughly, and the temperature of the pizza when it comes out of the oven is $200^\circ \text{F}\text{.}$ The temperature of the kitchen is $75^\circ \text{F},$ and after $1$ minute the temperature of the pizza is $190^\circ \text{F}\text{.}$ We would like to wait until the temperature of the pizza reaches $150^\circ \text{F}$ before cutting and serving it (Figure 4.16). How much longer will we have to wait?

![From Newton’s law of cooling, if the pizza cools $10^\circ \text{F}$ in $1$ minute, how long before it cools to $150^\circ \text{F?}$](images/CNX_Calc_Figure_08_03_003.jpg)

**Solution.** The ambient temperature (surrounding temperature) is $75^\circ \text{F},$ so ${T}_{s}=75.$ The temperature of the pizza when it comes out of the oven is $200^\circ \text{F},$ which is the initial temperature (i.e., initial value), so ${T}_{0}=200.$ Therefore Section 4.3 becomes

$$\frac{dT}{dt}=k(T-75),\;T(0)=200.$$

To solve the differential equation, we use the five-step technique for solving separable equations.

1. Setting the right-hand side equal to zero gives $T=75$ as a constant solution. Since the pizza starts at $200^\circ \text{F},$ this is not the solution we are seeking.
2. Rewrite the differential equation by multiplying both sides by $dt$ and dividing both sides by $T-75\text{:}$
  $$\frac{dT}{T-75}=kdt.$$
3. Integrate both sides:
  $$\begin{matrix}\int \frac{dT}{T-75} & = & \int kdt\\\ln  |T-75| & = & kt+C.\end{matrix}$$
4. Solve for $T$ by first exponentiating both sides:
  $$\begin{matrix}{e}^{\ln  |T-75|} & = & {e}^{kt+C}\\|T-75| & = & {C}_{1}{e}^{kt}\\T-75 & = & {C}_{1}{e}^{kt}\\T(t) & = & 75+{C}_{1}{e}^{kt}.\end{matrix}$$
5. Solve for ${C}_{1}$ by using the initial condition $T(0)=200\text{:}$
  $$\begin{matrix}T(t) & = & 75+{C}_{1}{e}^{kt}\\T(0) & = & 75+{C}_{1}{e}^{k(0)}\\200 & = & 75+{C}_{1}\\{C}_{1} & = & 125.\end{matrix}$$
  Therefore the solution to the initial-value problem is
  $$T(t)=75+125{e}^{kt}.$$
  To determine the value of $k,$ we need to use the fact that after $1$ minute the temperature of the pizza is $190^\circ \text{F}\text{.}$ Therefore $T(1)=190.$ Substituting this information into the solution to the initial-value problem, we have
  $$\begin{matrix}T(t) & = & 75+125{e}^{kt}\\T(1) & = & 190=75+125{e}^{k}\\115 & = & 125{e}^{k}\\\frac{115}{125} & = & \frac{23}{25}={e}^{k}\\\ln  \;{e}^{k} & = & \ln  \;(\frac{23}{25})\\k & = & \;\ln  \;(\frac{23}{25})\approx -.08338\end{matrix}$$
  So now we have $T(t)=75+125{e}^{-.08338t}.$ When is the temperature $150^\circ \text{F?}$ Solving for $t,$ we find
  $$\begin{matrix}T(t) & = & 75+125{e}^{-.08338t}\\150 & = & 75+125{e}^{-.08338t}\\75 & = & 125{e}^{-.08338t}\\\frac{75}{125} & = & \frac{3}{5}={e}^{-.08338t}\\-.08338t & = & \ln  \;\frac{3}{5}\\t & = & \frac{\ln  \left( \frac{3}{5} \right)}{-.08338}\approx 6.12.\end{matrix}$$
  Therefore we need to wait an additional $6.12$ minutes (after the temperature of the pizza reached $200^\circ \text{F}).$ That should be just enough time to finish this calculation.

**Checkpoint 4.13.** A cake is removed from the oven after baking thoroughly, and the temperature of the cake when it comes out of the oven is $450^\circ \text{F}\text{.}$ The temperature of the kitchen is $70^\circ \text{F},$ and after $10$ minutes the temperature of the cake is $330^\circ \text{F}\text{.}$

1. Write the appropriate initial-value problem to describe this situation.
2. Solve the initial-value problem for $T(t).$
3. How long will it take until the temperature of the cake is within $5^\circ \text{F}$ of room temperature?

**Solution.** 1. Initial value problem 
$\frac{dT}{dt}=k(T-70),\;T(0)=450$
2. $T(t)=70+380{e}^{kt}$
3. Approximately $114$ minutes.

**Hint.** Determine the values of ${T}_{s}$ and ${T}_{0}$ then use Section 4.3.

### Key Concepts

- A separable differential equation is any equation that can be written in the form $y\prime =f(x)g(y).$
- The method of separation of variables is used to find the general solution to a separable differential equation.

### Key Equations

|  |  |
|---|---|
| **Separable differential equation** | ${y}^{\prime }=f(x)g(y)$ |
| **Solution concentration** | $\frac{du}{dt}=\text{INFLOW RATE}-\text{OUTFLOW RATE}$ |
| **Newton’s law of cooling** | $\frac{dT}{dt}=k(T-{T}_{s})$ |

### Exercises

Solve the following initial-value problems with the initial condition ${y}_{0}=0$ and graph the solution.

**1.** $\frac{dy}{dt}=y+1$

**Solution.** $y={e}^{t}-1$

**2.** $\frac{dy}{dt}=y-1$

**3.** $\frac{dy}{dt}=-y+1$

**Solution.** $y=1+C{e}^{-t}$

**4.** $\frac{dy}{dt}=-y-1$

Find the general solution to the differential equation.

**5.** ${x}^{2}y\prime =(x+1)y$

**Solution.** $y=Cx{e}^{-1\text{/}x}$

**6.** $y\prime =\tan  (y)x$

**7.** $y\prime =2x{y}^{2}$

**Solution.** $y=\frac{1}{C-{x}^{2}}$

**8.** $\frac{dy}{dt}=y\;\cos  (3t+2)$

**9.** $2x\frac{dy}{dx}={y}^{2}$

**Solution.** $y=-\frac{2}{C+\ln  \;x}$

**10.** $y\prime ={e}^{y}{x}^{2}$

**11.** $(1+x)y\prime =(x+2)(y-1)$

**Solution.** $y=C{e}^{x}(x+1)+1$

**12.** $\frac{dx}{dt}=3{t}^{2}({x}^{2}+4)$

**13.** $t\frac{dy}{dt}=\sqrt{1-{y}^{2}}$

**Solution.** $y=\sin  (\ln  \;t+C)$

**14.** $y\prime ={e}^{x}{e}^{y}$

Find the solution to the initial-value problem.

**15.** $y\prime ={e}^{y-x},y(0)=0$

**Solution.** $y=-\ln  ({e}^{-x})$

**16.** $y\prime ={y}^{2}(x+1),y(0)=2$

**17.** $\frac{dy}{dx}={y}^{3}x{e}^{{x}^{2}},y(0)=1$

**Solution.** $y=\frac{1}{\sqrt{2-{e}^{{x}^{2}}}}$

**18.** $\frac{dy}{dt}={y}^{2}{e}^{x}\sin  (3x),y(0)=1$

**19.** $y\prime =\frac{x}{{\operatorname{sech}  }^{2}y},y(0)=0$

**Solution.** $y={\tanh  }^{-1}(\frac{{x}^{2}}{2})$

**20.** $y\prime =2xy(1+2y),y(0)=-1$

**21.** $\frac{dx}{dt}=\ln  (t)\sqrt{1-{x}^{2}},x(1)=0$

**Solution.** $x=\sin  (1-t+t\;\ln  \;t)$

**22.** $y\prime =3{x}^{2}({y}^{2}+4),y(0)=0$

**23.** $y\prime ={e}^{y}{5}^{x},y(0)=\ln  (\ln  (5))$

**Solution.** $y=\ln  (\ln  (5))-\ln  (2-{5}^{x})$

**24.** $y\prime =-2x\;\tan  (y),y(0)=\frac{pi}{6}$

For the following problems, use a software program or your calculator to generate the directional fields. Solve explicitly and draw solution curves for several initial conditions. Are there some critical initial conditions that change the behavior of the solution?

**25.** **[T]** $y\prime =1-2y$

**Solution.** $y=C{e}^{-2x}+\frac{1}{2}$

![A direction field with horizontal arrows pointing to the right at y = 0.5. Above 0.5, the arrows slope down and to the right and are increasingly vertical the further they are from y = 0.5 Below0.5, the arrows slope up and to the right and are increasingly vertical the further they are from y = 0.5.](images/CNX_Calc_Figure_08_03_201.jpg)

**26.** **[T]** $y\prime ={y}^{2}{x}^{3}$

**27.** **[T]** $y\prime ={y}^{3}{e}^{x}$

**Solution.** $y=\frac{1}{\sqrt{2}\sqrt{C-{e}^{x}}}$

![A direction field with arrows pointing to the right. They are horizontal at the y axis. The further the arrows are from the axis, the more vertical they become. They point up above the x axis and down below the x axis.](images/CNX_Calc_Figure_08_03_203.jpg)

**28.** **[T]** $y\prime ={e}^{y}$

**29.** **[T]** $y\prime =y\;\ln  (x)$

**Solution.** $y=C{e}^{-x}{x}^{x}$

![A direction field with arrows pointing to the right. The arrows are flat on y = 1. The further the arrows are from that, the steeper they become. They point up above that line and down below that line.](images/CNX_Calc_Figure_08_03_205.jpg)

**30.** Most drugs in the bloodstream decay according to the equation $y\prime =cy,$ where $y$ is the concentration of the drug in the bloodstream. If the half-life of a drug is $2$ hours, what fraction of the initial dose remains after $6$ hours?

**31.** A drug is administered intravenously to a patient at a rate $r$ mg/h and is cleared from the body at a rate proportional to the amount of drug still present in the body, $d$. Set up and solve the differential equation, assuming there is no drug initially present in the body.

**Solution.** $y=\frac{r}{d}(1-{e}^{-dt})$

**32.** **[T]** How often should a drug be taken if its dose is $3$ mg, it is cleared at a rate $c=0.1$ mg/h, and $1$ mg is required to be in the bloodstream at all times?

**33.** A tank contains $1$ kilogram of salt dissolved in $100$ liters of water. A salt solution of $0.1$ kg salt/L is pumped into the tank at a rate of $2$ L/min and is drained at the same rate. Solve for the salt concentration at time $t.$ Assume the tank is well mixed.

**Solution.** $y(t)=10-9{e}^{-x\text{/}50}$

**34.** A tank containing $10$ kilograms of salt dissolved in $1000$ liters of water has two salt solutions pumped in. The first solution of $0.2$ kg salt/L is pumped in at a rate of $20$ L/min and the second solution of $0.05$ kg salt/L is pumped in at a rate of $5$ L/min. The tank drains at $25$ L/min. Assume the tank is well mixed. Solve for the salt concentration at time $t.$

**35.** **[T]** For the preceding problem, find how much salt is in the tank $1$ hour after the process begins.

**Solution.** $134.3$ kilograms

**36.** Torricelli’s law states that for a water tank with a hole in the bottom that has a cross-sectional area of ${A}_{H}$ with a height of water $h$ above the bottom of the tank, the rate of change of volume of water flowing from the tank is proportional to the square root of the height of water, according to $\frac{dV}{dt}=-{A}_{H}\sqrt{2gh},$ where $g$ is the acceleration due to gravity. Note that $\frac{dV}{dt}={A}_{T}\frac{dh}{dt},$ where ${A}_{T}$ is the cross-sectional area of the tank. Solve the resulting initial-value problem for the height of water, assuming a tank of radius $24\sqrt{2}$ with a circular hole of radius $2$ ft. The initial height of water is $100$ ft.

**37.** For the preceding problem, determine how long it takes the tank to drain.

**Solution.** $720$ seconds

For the following problems, use Newton’s law of cooling.

**38.** The liquid base of an ice cream has an initial temperature of $200^\circ \text{F}$ before it is placed in a freezer with a constant temperature of $0^\circ \text{F}\text{.}$ After $1$ hour, the temperature of the ice-cream base has decreased to $140^\circ \text{F}\text{.}$ Formulate and solve the initial-value problem to determine the temperature of the ice cream.

**39.** **[T]** The liquid base of an ice cream has an initial temperature of $210^\circ \text{F}$ before it is placed in a freezer with a constant temperature of $20^\circ \text{F}\text{.}$ After $2$ hours, the temperature of the ice-cream base has decreased to $170^\circ \text{F}\text{.}$ At what time will the ice cream be ready to eat? (Assume $30^\circ \text{F}$ is the optimal eating temperature.)

**Solution.** $24$ hours $57$ minutes

**40.** **[T]** You are organizing an ice cream social. The outside temperature is $80^\circ \text{F}$ and the ice cream is at $10^\circ \text{F}\text{.}$ After $10$ minutes, the ice cream temperature has risen by $10^\circ \text{F}\text{.}$ How much longer can you wait before the ice cream melts at $40^\circ \text{F?}$

For Exercises 159—162, assume a cooling constant of $k=-0.125$ and assume time $t$ is in minutes.

**41.** You have a cup of coffee at temperature $70^\circ \text{C}$ and the ambient temperature in the room is $20^\circ \text{C}\text{.}$ Assuming a cooling rate $k\;\text{of}\;0.125,$ write and solve the differential equation to describe the temperature of the coffee with respect to time.

**Solution.** $T(t)=20+50{e}^{-0.125t}$

**42.** **[T]** You have a cup of coffee at temperature $70^\circ \text{C}$ that you put outside, where the ambient temperature is $0^\circ \text{C}\text{.}$ After $5$ minutes, how much colder is the coffee?

**43.** You have a cup of coffee at temperature $70^\circ \text{C}$ and you immediately pour in $1$ part milk to $5$ parts coffee. The milk is initially at temperature $1^\circ \text{C}\text{.}$ Write and solve the differential equation that governs the temperature of this coffee.

**Solution.** $T(t)=20+38.5{e}^{-0.125t}$

**44.** You have a cup of coffee at temperature $70^\circ \text{C},$ which you let cool $10$ minutes before you pour in the same amount of milk at $1^\circ \text{C}$ as in the preceding problem. How does the temperature compare to the previous cup after $10$ minutes?

**45.** Solve the generic problem $y\prime =ay+b$ with initial condition $y(0)=c.$

**Solution.** $y=(c+\frac{b}{a}){e}^{ax}-\frac{b}{a}$

**46.** Prove the basic continual compounded interest equation. Assuming an initial deposit of ${P}_{0}$ and an interest rate of $r,$ set up and solve an equation for continually compounded interest.

**47.** Assume an initial nutrient amount of $I$ kilograms in a tank with $L$ liters. Assume a concentration of $c$ kg/L being pumped in at a rate of $r$ L/min. The tank is well mixed and is drained at a rate of $r$ L/min. Find the equation describing the amount of nutrient in the tank.

**Solution.** $y(t)=cL+(I-cL){e}^{-rt\text{/}L}$

**48.** Leaves accumulate on the forest floor at a rate of $2$ g/cm²/yr and also decompose at a rate of $90\%$ per year. Write a differential equation governing the number of grams of leaf litter per square centimeter of forest floor, assuming at time $0$ there is no leaf litter on the ground. Does this amount approach a steady value? What is that value?

**49.** Leaves accumulate on the forest floor at a rate of $4$ g/cm²/yr. These leaves decompose at a rate of $10\%$ per year. Write a differential equation governing the number of grams of leaf litter per square centimeter of forest floor. Does this amount approach a steady value? What is that value?

**Solution.** $y=40(1-{e}^{-0.1t}),40$ g/cm²

### Key Terms

- **autonomous differential equation** — an equation in which the right-hand side is a function of $y$ alone
- **separable differential equation** — any equation that can be written in the form $y\prime =f(x)g(y)$
- **separation of variables** — a method used to solve a separable differential equation


## 4.4. The Logistic Equation


**Learning Objectives.**

- Describe the concept of environmental carrying capacity in the logistic model of population growth.
- Draw a direction field for a logistic equation and interpret the solution curves.
- Solve a logistic equation and interpret the results.

Differential equations can be used to represent the size of a population as it varies over time. We saw this in an earlier chapter in the section on exponential growth and decay, which is the simplest model. A more realistic model includes other factors that affect the growth of the population. In this section, we study the logistic differential equation and see how it applies to the study of population dynamics in the context of biology.

### Population Growth and Carrying Capacity

To model population growth using a differential equation, we first need to introduce some variables and relevant terms. The variable $t.$ will represent time. The units of time can be hours, days, weeks, months, or even years. Any given problem must specify the units used in that particular problem. The variable $P$ will represent population. Since the population varies over time, it is understood to be a function of time. Therefore we use the notation $P(t)$ for the population as a function of time. If $P(t)$ is a differentiable function, then the first derivative $\frac{dP}{dt}$ represents the instantaneous rate of change of the population as a function of time.

In Exponential Growth and Decay, we studied the exponential growth and decay of populations and radioactive substances. An example of an exponential growth function is $P(t)={P}_{0}{e}^{rt}.$ In this function, $P(t)$ represents the population at time $t,{P}_{0}$ represents the *initial population* (population at time $t=0),$ and the constant $r>0$ is called the *growth rate*. Figure 4.17 shows a graph of $P(t)=100{e}^{0.03t}.$ Here ${P}_{0}=100$ and $r=0.03.$

![An exponential growth model of population.](images/CNX_Calc_Figure_08_04_001.jpg)

We can verify that the function $P(t)={P}_{0}{e}^{rt}$ satisfies the initial-value problem

$$\frac{dP}{dt}=rP,\;P(0)={P}_{0}.$$

This differential equation has an interesting interpretation. The left-hand side represents the rate at which the population increases (or decreases). The right-hand side is equal to a positive constant multiplied by the current population. Therefore the differential equation states that the rate at which the population increases is proportional to the population at that point in time. Furthermore, it states that the constant of proportionality never changes.

One problem with this function is its prediction that as time goes on, the population grows without bound. This is unrealistic in a real-world setting. Various factors limit the rate of growth of a particular population, including birth rate, death rate, food supply, predators, and so on. The growth constant $r$ usually takes into consideration the birth and death rates but none of the other factors, and it can be interpreted as a net (birth minus death) percent growth rate per unit time. A natural question to ask is whether the population growth rate stays constant, or whether it changes over time. Biologists have found that in many biological systems, the population grows until a certain steady-state population is reached. This possibility is not taken into account with exponential growth. However, the concept of carrying capacity allows for the possibility that in a given area, only a certain number of a given organism or animal can thrive without running into resource issues.

> **Definition.** The *carrying capacity* of an organism in a given environment is defined to be the maximum population of that organism that the environment can sustain indefinitely.

We use the variable $K$ to denote the carrying capacity. The growth rate is represented by the variable $r.$ Using these variables, we can define the logistic differential equation.

> **Definition.** Let $K$ represent the carrying capacity for a particular organism in a given environment, and let $r$ be a real number that represents the growth rate. The function $P(t)$ represents the population of this organism as a function of time $t,$ and the constant ${P}_{0}$ represents the initial population (population of the organism at time $t=0).$ Then the *logistic differential equation* is
> $$\frac{dP}{dt}=rP(1-\frac{P}{K})$$

> See this [website](http://www.openstax.org/l/20_logisticEq) for more information on the logistic equation.

The logistic equation was first published by Pierre Verhulst in $1845.$ This differential equation can be coupled with the initial condition $P(0)={P}_{0}$ to form an initial-value problem for $P(t).$

Suppose that the initial population is small relative to the carrying capacity. Then $\frac{P}{K}$ is small, possibly close to zero. Thus, the quantity in parentheses on the right-hand side of Section 4.4 is close to $1,$ and the right-hand side of this equation is close to $rP.$ If $r>0,$ then the population grows rapidly, resembling exponential growth.

However, as the population grows, the ratio $\frac{P}{K}$ also grows, because $K$ is constant. If the population remains below the carrying capacity, then $\frac{P}{K}$ is less than $1,$ so $1-\frac{P}{K}>0.$ Therefore the right-hand side of Section 4.4 is still positive, but the quantity in parentheses gets smaller, and the growth rate decreases as a result. If $P=K$ then the right-hand side is equal to zero, and the population does not change.

Now suppose that the population starts at a value higher than the carrying capacity. Then $\frac{P}{K}>1,$ and $1-\frac{P}{K}<0.$ Then the right-hand side of Section 4.4 is negative, and the population decreases. As long as $P>K,$ the population decreases. It never actually reaches $K$ because $\frac{dP}{dt}$ will get smaller and smaller, but the population approaches the carrying capacity as $t$ approaches infinity. This analysis can be represented visually by way of a phase line. A *phase line* describes the general behavior of a solution to an autonomous differential equation, depending on the initial condition. For the case of a carrying capacity in the logistic equation, the phase line is as shown in Figure 4.18.

![A phase line for the differential equation $\frac{dP}{dt}=rP(1-\frac{P}{K}).$](images/CNX_Calc_Figure_08_04_006.jpg)

This phase line shows that when $P$ is less than zero or greater than $K,$ the population decreases over time. When $P$ is between $0$ and $K,$ the population increases over time.

**Example 4.14.** *Chapter Opener: Examining the Carrying Capacity of a Deer Population.* ![(credit: modification of work by Rachel Kramer, Flickr)](images/CNX_Calc_Figure_08_04_008.jpg)

Let’s consider the population of white-tailed deer (*Odocoileus virginianus*) in the state of Kentucky. The Kentucky Department of Fish and Wildlife Resources (KDFWR) sets guidelines for hunting and fishing in the state. Before the hunting season of $2004,$ it estimated a population of $900,000$ deer. Johnson notes: “A deer population that has plenty to eat and is not hunted by humans or other predators will double every three years.” (George Johnson, “The Problem of Exploding Deer Populations Has No Attractive Solutions,” January $12,2001,$ accessed April 9, 2015, http://www.txtwriter.com/onscience/Articles/deerpops.html.) This observation corresponds to a rate of increase $r=\frac{\ln  (2)}{3}=0.2311,$ so the approximate growth rate is $23.11\%$ per year*.* (This assumes that the population grows exponentially, which is reasonable––at least in the short term––with plentiful food supply and no predators.) The KDFWR also reports deer population densities for $32$ counties in Kentucky, the average of which is approximately $27$ deer per square mile. Suppose this is the deer density for the whole state $(39,732$ square miles). The carrying capacity $K$ is $39,732$ square miles times $27$ deer per square mile, or $1,072,764$ deer*.*

1. For this application, we have ${P}_{0}=900,000,K=1,072,764,$ and $r=0.2311.$ Substitute these values into Section 4.4 and form the initial-value problem.
2. Solve the initial-value problem from part a.
3. According to this model, what will be the population in $3$ years? Recall that the doubling time predicted by Johnson for the deer population was $3$ years. How do these values compare?
4. Suppose the population managed to reach $1,200,000$ deer. What does the logistic equation predict will happen to the population in this scenario?

**Solution.** 1. The initial value problem is 
$\frac{dP}{dt}=0.2311P(1-\frac{P}{1,072,764}),\;P(0)=900,000.$
2. The logistic equation is an autonomous differential equation, so we can use the method of separation of variables. 
Step 1: Setting the right-hand side equal to zero gives $P=0$ and $P=1,072,764.$ This means that if the population starts at zero it will never change, and if it starts at the carrying capacity, it will never change. 
Step 2: Rewrite the differential equation and multiply both sides by:
  $$\begin{matrix}\frac{dP}{dt} & = & 0.2311P(\frac{1,072,764-P}{1,072,764})\\dP & = & 0.2311P(\frac{1,072,764-P}{1,072,764})\;dt.\end{matrix}$$
  Divide both sides by $P(1,072,764-P)\text{:}$
  $$\frac{dP}{P(1,072,764-P)}=\frac{0.2311}{1,072,764}dt.$$
  Step 3: Integrate both sides of the equation using partial fraction decomposition:
  $$\begin{matrix}\int \frac{dP}{P(1,072,764-P)} & = & \int \frac{0.2311}{1,072,764}dt\\\frac{1}{1,072,764}\int (\frac{1}{P}+\frac{1}{1,072,764-P})\;dP & = & \frac{0.2311t}{1,072,764}+C\\\frac{1}{1,072,764}\;(\ln  |P|-\ln  |1,072,764-P|) & = & \frac{0.2311t}{1,072,764}+C.\end{matrix}$$
  Step 4: Multiply both sides by $1,072,764$ and use the quotient rule for logarithms:
  $$\ln  |\frac{P}{1,072,764-P}|=0.2311t+{C}_{1}.$$
  Here ${C}_{1}=1,072,764C.$ Next exponentiate both sides and eliminate the absolute value:
  $$\begin{matrix}{e}^{\ln  |\frac{P}{1,072,764-P}|} & = & {e}^{0.2311t+{C}_{1}}\\|\frac{P}{1,072,764-P}| & = & {C}_{2}{e}^{0.2311t}\\\frac{P}{1,072,764-P} & = & {C}_{2}{e}^{0.2311t}.\end{matrix}$$
  Here ${C}_{2}={e}^{{C}_{1}}$ but after eliminating the absolute value, it can be negative as well. Now solve for:
  $$\begin{matrix}P & = & {C}_{2}{e}^{0.2311t}(1,072,764-P).\\P & = & 1,072,764{C}_{2}{e}^{0.2311t}-{C}_{2}P{e}^{0.2311t}\\P+{C}_{2}P{e}^{0.2311t} & = & 1,072,764{C}_{2}{e}^{0.2311t}\\P(1+{C}_{2}{e}^{0.2311t}) & = & 1,072,764{C}_{2}{e}^{0.2311t}\\P(t) & = & \frac{1,072,764{C}_{2}{e}^{0.2311t}}{1+{C}_{2}{e}^{0.2311t}}.\end{matrix}$$
  Step 5: To determine the value of ${C}_{2},$ it is actually easier to go back a couple of steps to where ${C}_{2}$ was defined. In particular, use the equation
  $$\frac{P}{1,072,764-P}={C}_{2}{e}^{0.2311t}.$$
  The initial condition is $P(0)=900,000.$ Replace $P$ with $900,000$ and $t$ with zero:
  $$\begin{matrix}\frac{P}{1,072,764-P} & = & {C}_{2}{e}^{0.2311t}\\\frac{900,000}{1,072,764-900,000} & = & {C}_{2}{e}^{0.2311(0)}\\\frac{900,000}{172,764} & = & {C}_{2}\\{C}_{2} & = & \frac{25,000}{4,799}\approx 5.209.\end{matrix}$$
  Therefore
  $$\begin{matrix}P(t) & =\frac{1,072,764(\frac{25000}{4799})\;{e}^{0.2311t}}{1+(\frac{25000}{4799})\;{e}^{0.2311t}}\\ & =\frac{1,072,764(25000){e}^{0.2311t}}{4799+25000{e}^{0.2311t}}.\end{matrix}$$
  Dividing the numerator and denominator by $25,000$ gives
  $$P(t)=\frac{1,072,764{e}^{0.2311t}}{0.19196+{e}^{0.2311t}}.$$
  Figure 4.20 is a graph of this equation.
  images/CNX_Calc_Figure_08_04_002.jpg
3. Using this model we can predict the population in $3$ years.
  $$P(3)=\frac{1,072,764{e}^{0.2311(3)}}{0.19196+{e}^{0.2311(3)}}\approx 978,830\;\text{deer}$$
  This is far short of twice the initial population of $900,000.$ Remember that the doubling time is based on the assumption that the growth rate never changes, but the logistic model takes this possibility into account.
4. If the population reached $1,200,000$ deer, then the new initial-value problem would be
  $$\frac{dP}{dt}=0.2311P(1-\frac{P}{1,072,764}),\;P(0)=1,200,000.$$
  The general solution to the differential equation would remain the same.
  $$P(t)=\frac{1,072,764{C}_{2}{e}^{0.2311t}}{1+{C}_{2}{e}^{0.2311t}}$$
  To determine the value of the constant, return to the equation
  $$\frac{P}{1,072,764-P}={C}_{2}{e}^{0.2311t}.$$
  Substituting the values $t=0$ and $P=1,200,000,$ you get
  $$\begin{matrix}{C}_{2}{e}^{0.2311(0)} & = & \frac{1,200,000}{1,072,764-1,200,000}\\{C}_{2} & = & -\frac{100,000}{10,603}\approx -9.431.\end{matrix}$$
  Therefore
  $$\begin{matrix}P(t) & =\frac{1,072,764{C}_{2}{e}^{0.2311t}}{1+{C}_{2}{e}^{0.2311t}}\\ & =\frac{1,072,764(-\frac{100,000}{10,603})\;{e}^{0.2311t}}{1+(-\frac{100,000}{10,603})\;{e}^{0.2311t}}\\ & =-\frac{107,276,400,000{e}^{0.2311t}}{100,000{e}^{0.2311t}-10,603}\\ & \approx \frac{10,117,551{e}^{0.2311t}}{9.43129{e}^{0.2311t}-1}.\end{matrix}$$
  This equation is graphed in Figure 4.21.
  images/CNX_Calc_Figure_08_04_003.jpg

### Solving the Logistic Differential Equation

The logistic differential equation is an autonomous differential equation, so we can use separation of variables to find the general solution, as we just did in Example 4.14.

Step 1: Setting the right-hand side equal to zero leads to $P=0$ and $P=K$ as constant solutions. The first solution indicates that when there are no organisms present, the population will never grow. The second solution indicates that when the population starts at the carrying capacity, it will never change.

Step 2: Rewrite the differential equation in the form

$$\frac{dP}{dt}=\frac{rP(K-P)}{K}.$$

Then multiply both sides by $dt$ and divide both sides by $P(K-P).$ This leads to

$$\frac{dP}{P(K-P)}=\frac{r}{K}dt.$$

Multiply both sides of the equation by $K$ and integrate:

$$\int \frac{K}{P(K-P)}dP=\int rdt.$$

The left-hand side of this equation can be integrated using partial fraction decomposition. We leave it to you to verify that

$$\frac{K}{P(K-P)}=\frac{1}{P}+\frac{1}{K-P}.$$

Then the equation becomes

$$\begin{matrix}\int \frac{1}{P}+\frac{1}{K-P}dP & = & \int rdt\\\ln  |P|-\ln  |K-P| & = & rt+C\\\ln  |\frac{P}{K-P}| & = & rt+C.\end{matrix}$$

Now exponentiate both sides of the equation to eliminate the natural logarithm:

$$\begin{matrix}{e}^{\ln  |\frac{P}{K-P}|} & = & {e}^{rt+C}\\|\frac{P}{K-P}| & = & {e}^{C}{e}^{rt}.\end{matrix}$$

We define ${C}_{1}={e}^{c}$ and, noting that $K,P>0$ and $P<K$, so that $\frac{P}{K-P}>0$ we can drop the absolute value sign, so that the equation becomes

$$\frac{P}{K-P}={C}_{1}{e}^{rt}.$$

To solve this equation for $P(t),$ first multiply both sides by $K-P$ and collect the terms containing $P$ on the left-hand side of the equation:

$$\begin{matrix}P & = & {C}_{1}{e}^{rt}(K-P)\\P & = & {C}_{1}K{e}^{rt}-{C}_{1}P{e}^{rt}\\P+{C}_{1}P{e}^{rt} & = & {C}_{1}K{e}^{rt}.\end{matrix}$$

Next, factor $P$ from the left-hand side and divide both sides by the other factor:

$$\begin{matrix}P(1+{C}_{1}{e}^{rt}) & = & {C}_{1}K{e}^{rt}\\P(t) & = & \frac{{C}_{1}K{e}^{rt}}{1+{C}_{1}{e}^{rt}}.\end{matrix}$$

The last step is to determine the value of ${C}_{1}.$ The easiest way to do this is to substitute $t=0$ and ${P}_{0}$ in place of $P$ in Section 4.4 and solve for ${C}_{1}\text{:}$

$$\begin{matrix}\frac{P}{K-P} & = & {C}_{1}{e}^{rt}\\\frac{{P}_{0}}{K-{P}_{0}} & = & {C}_{1}{e}^{r(0)}\\{C}_{1} & = & \frac{{P}_{0}}{K-{P}_{0}}.\end{matrix}$$

Finally, substitute the expression for ${C}_{1}$ into Section 4.4:

$$P(t)=\frac{{C}_{1}K{e}^{rt}}{1+{C}_{1}{e}^{rt}}=\frac{\frac{{P}_{0}}{K-{P}_{0}}K{e}^{rt}}{1+\frac{{P}_{0}}{K-{P}_{0}}{e}^{rt}}$$

Now multiply the numerator and denominator of the right-hand side by $(K-{P}_{0})$ and simplify:

$$\begin{matrix}P(t) & =\frac{\frac{{P}_{0}}{K-{P}_{0}}K{e}^{rt}}{1+\frac{{P}_{0}}{K-{P}_{0}}{e}^{rt}}\\ & =\frac{\frac{{P}_{0}}{K-{P}_{0}}K{e}^{rt}}{1+\frac{{P}_{0}}{K-{P}_{0}}{e}^{rt}}\cdot  \frac{K-{P}_{0}}{K-{P}_{0}}\\ & =\frac{{P}_{0}K{e}^{rt}}{(K-{P}_{0})+{P}_{0}{e}^{rt}}.\end{matrix}$$

We state this result as a theorem.

> **Solution of the Logistic Differential Equation.** Consider the logistic differential equation subject to an initial population of ${P}_{0}$ with carrying capacity $K$ and growth rate $r.$ The solution to the corresponding initial-value problem is given by
> $$P(t)=\frac{{P}_{0}K{e}^{rt}}{(K-{P}_{0})+{P}_{0}{e}^{rt}}.$$

Now that we have the solution to the initial-value problem, we can choose values for ${P}_{0},r,$ and $K$ and study the solution curve. For example, in Example 4.14 we used the values $r=0.2311,K=1,072,764,$ and an initial population of $900,000$ deer. This leads to the solution

$$\begin{matrix}P(t) & =\frac{{P}_{0}K{e}^{rt}}{(K-{P}_{0})+{P}_{0}{e}^{rt}}\\ & =\frac{900,000(1,072,764){e}^{0.2311t}}{(1,072,764-900,000)+900,000{e}^{0.2311t}}\\ & =\frac{900,000(1,072,764){e}^{0.2311t}}{172,764+900,000{e}^{0.2311t}}.\end{matrix}$$

Dividing top and bottom by $900,000$ gives

$$P(t)=\frac{1,072,764{e}^{0.2311t}}{0.19196+{e}^{0.2311t}}.$$

This is the same as the original solution. The graph of this solution is shown again in blue in Figure 4.22, superimposed over the graph of the exponential growth model with initial population $900,000$ and growth rate $0.2311$ (appearing in green). The red dashed line represents the carrying capacity, and is a horizontal asymptote for the solution to the logistic equation.

![A comparison of exponential versus logistic growth for the same initial population of $900,000$ organisms and growth rate of $23.11\% .$](images/CNX_Calc_Figure_08_04_004.jpg)

Working under the assumption that the population grows according to the logistic differential equation, this graph predicts that approximately $20$ years earlier $(1984),$ the growth of the population was very close to exponential. The net growth rate at that time would have been around $23.1\%$ per year. As time goes on, the two graphs separate. This happens because the population increases, and the logistic differential equation states that the growth rate decreases as the population increases. At the time the population was measured $(2004),$ it was close to carrying capacity, and the population was starting to level off.

The solution to the logistic differential equation has a point of inflection. To find this point, set the second derivative equal to zero:

$$\begin{matrix}P(t) & = & \frac{{P}_{0}K{e}^{rt}}{(K-{P}_{0})+{P}_{0}{e}^{rt}}\\{P}^{\prime }(t) & = & \frac{r{P}_{0}K(K-{P}_{0}){e}^{rt}}{{((K-{P}_{0})+{P}_{0}{e}^{rt})}^{2}}\\{P}^{\prime\prime }(t) & = & \frac{{r}^{2}{P}_{0}K{(K-{P}_{0})}^{2}{e}^{rt}-{r}^{2}{P}_{0}{}^{2}K(K-{P}_{0}){e}^{2rt}}{{((K-{P}_{0})+{P}_{0}{e}^{rt})}^{3}}\\ & = & \frac{{r}^{2}{P}_{0}K(K-{P}_{0}){e}^{rt}((K-{P}_{0})-{P}_{0}{e}^{rt})}{{((K-{P}_{0})+{P}_{0}{e}^{rt})}^{3}}.\end{matrix}$$

Setting the numerator equal to zero,

$${r}^{2}{P}_{0}K(K-{P}_{0}){e}^{rt}((K-{P}_{0})-{P}_{0}{e}^{rt})=0.$$

As long as ${P}_{0}\ne K,$ the entire quantity before and including ${e}^{rt}$ is nonzero, so we can divide it out:

$$(K-{P}_{0})-{P}_{0}{e}^{rt}=0.$$

Solving for $t,$

$$\begin{matrix}{P}_{0}{e}^{rt} & = & K-{P}_{0}\\{e}^{rt} & = & \frac{K-{P}_{0}}{{P}_{0}}\\\ln  \;{e}^{rt} & = & \ln  \;\frac{K-{P}_{0}}{{P}_{0}}\\rt & = & \ln  \;\frac{K-{P}_{0}}{{P}_{0}}\\t & = & \frac{1}{r}\;\ln  \;\frac{K-{P}_{0}}{{P}_{0}}.\end{matrix}$$

Notice that if ${P}_{0}>K,$ then this quantity is undefined, and the graph does not have a point of inflection. In the logistic graph, the point of inflection can be seen as the point where the graph changes from concave up to concave down. This is where the “leveling off” starts to occur, because the net growth rate becomes slower as the population starts to approach the carrying capacity.

**Checkpoint 4.14.** A population of rabbits in a meadow is observed to be $200$ rabbits at time $t=0.$ After a month, the rabbit population is observed to have increased by $4\% .$ Using an initial population of $200$ and a growth rate of $0.04,$ with a carrying capacity of $750$ rabbits,

1. Write the logistic differential equation and initial condition for this model.
2. Draw a slope field for this logistic differential equation, and sketch the solution corresponding to an initial population of $200$ rabbits.
3. Solve the initial-value problem for $P(t).$
4. Use the solution to predict the population after $1$ year.

**Solution.** 1. $\frac{dP}{dt}=0.04(1-\frac{P}{750}),\;P(0)=200$
2. images/CNX_Calc_Figure_08_04_005.jpg
3. $P(t)=\frac{3000{e}^{.04t}}{11+4{e}^{.04t}}$
4. After $12$ months, the population will be $P(12)\approx 278$ rabbits.

**Hint.** First determine the values of $r,\;K,$ and ${P}_{0}.$ Then create the initial-value problem, draw the direction field, and solve the problem.

> **Student Project: Logistic Equation with a Threshold Population.** An improvement to the logistic model includes a *threshold population*. The threshold population is defined to be the minimum population that is necessary for the species to survive. We use the variable $T$ to represent the threshold population. A differential equation that incorporates both the threshold population $T$ and carrying capacity $K$ is
> $$\frac{dP}{dt}=-rP(1-\frac{P}{K})(1-\frac{P}{T})$$
> where $r$ represents the growth rate, as before.
> 1. The threshold population is useful to biologists and can be utilized to determine whether a given species should be placed on the endangered list. A group of Australian researchers say they have determined the threshold population for any species to survive: $5000$ adults. (Catherine Clabby, “A Magic Number,” *American Scientist* 98(1): 24, doi:10.1511/2010.82.24. accessed April 9, 2015, http://www.americanscientist.org/issues/pub/a-magic-number). Therefore we use $T=5000$ as the threshold population in this project. Suppose that the environmental carrying capacity in Montana for elk is $25,000.$ Set up Section 4.4 using the carrying capacity of $25,000$ and threshold population of $5000.$ Assume an annual net growth rate of $18\% .$
> 2. Draw the direction field for the differential equation from step $1,$ along with several solutions for different initial populations. What are the constant solutions of the differential equation? What do these solutions correspond to in the original population model (i.e., in a biological context)?
> 3. What is the limiting population for each initial population you chose in step $2?$ (Hint: use the slope field to see what happens for various initial populations, i.e., look for the horizontal asymptotes of your solutions.)
> 4. This equation can be solved using the method of separation of variables. However, it is very difficult to get the solution as an explicit function of $t.$ Using an initial population of $18,000$ elk, solve the initial-value problem and express the solution as an implicit function of $t,$ or solve the general initial-value problem, finding a solution in terms of $r,K,T,\text{and}\;{P}_{0}.$

### Key Concepts

- When studying population functions, different assumptions—such as exponential growth, logistic growth, or threshold population—lead to different rates of growth.
- The logistic differential equation incorporates the concept of a carrying capacity. This value is a limiting value on the population for any given environment.
- The logistic differential equation can be solved for any positive growth rate, initial population, and carrying capacity.

### Key Equations

|  |  |
|---|---|
| **Logistic differential equation and initial-value problem** | $\frac{dP}{dt}=rP(1-\frac{P}{K}),\;P(0)={P}_{0}$ |
| **Solution to the logistic differential equation/initial-value problem** | $P(t)=\frac{{P}_{0}K{e}^{rt}}{(K-{P}_{0})+{P}_{0}{e}^{rt}}$ |
| **Threshold population model** | $\frac{dP}{dt}=-rP(1-\frac{P}{K})(1-\frac{P}{T})$ |

### Exercises

For the following problems, consider the logistic equation in the form $P\prime =CP-{P}^{2}.$ Draw the directional field and find the stability of the equilibria.

**1.** $C=3$

**2.** $C=0$

**Solution.**

![A direction field with arrows pointing to the right. The arrows are horizontal along the x axis. The arrows point down above the x axis and below the x axis. The further away the arrows are from the x axis, the more vertical the lines become.](images/CNX_Calc_Figure_08_04_202.jpg)

$P=0$ semi-stable

**3.** $C=-3$

**4.** Solve the logistic equation for $C=10$ and an initial condition of $P(0)=2.$

**Solution.** $P=\frac{10{e}^{10x}}{{e}^{10x}+4}$

**5.** Solve the logistic equation for $C=-10$ and an initial condition of $P(0)=2.$

**6.** A population of deer inside a park has a carrying capacity of $200$ and a growth rate of $2\% .$ If the initial population is $50$ deer, what is the population of deer at any given time?

**Solution.** $P(t)=\frac{10000{e}^{0.02t}}{150+50{e}^{0.02t}}$

**7.** A population of frogs in a pond has a growth rate of $5\% .$ If the initial population is $1000$ frogs and the carrying capacity is $6000,$ what is the population of frogs at any given time?

**8.** **[T]** Bacteria grow at a rate of $20\%$ per hour in a petri dish. If there is initially one bacterium and a carrying capacity of $1$ million cells, how long does it take to reach $500,000$ cells?

**Solution.** $69$ hours $5$ minutes

**9.** **[T]** Rabbits in a park have an initial population of $10$ and grow at a rate of $4\%$ per year. If the carrying capacity is $500,$ at what time does the population reach $100$ rabbits?

**10.** **[T]** Two monkeys are placed on an island. After $5$ years, there are $8$ monkeys, and the estimated carrying capacity is $25$ monkeys. When does the population of monkeys reach $16$ monkeys?

**Solution.** $8$ years $11$ months

**11.** **[T]** A butterfly sanctuary is built that can hold $2000$ butterflies, and $400$ butterflies are initially moved in. If after $2$ months there are now $800$ butterflies, when does the population get to $1500$ butterflies?

The following problems consider the logistic equation with an added term for depletion, either through death or emigration.

**12.** **[T]** The population of trout in a pond is given by $P\prime =0.4P(1-\frac{P}{10000})-400,$ where $400$ trout are caught per year. Use your calculator or computer software to draw a directional field and draw a few sample solutions. What do you expect for the behavior?

**Solution.**

![A direction field with arrows down for P < 1,000, pointing up for 1,000 < P < 8,500, and pointing down for P > 8,500. Right above P = 8,500, the arrows point down and to the right.](images/CNX_Calc_Figure_08_04_204.jpg)

**13.** In the preceding problem, what are the stabilities of the equilibria $0<{P}_{1}<{P}_{2}?$

**14.** **[T]** For the preceding problem, use software to generate a directional field for the value $f=400.$ What are the stabilities of the equilibria?

**Solution.**

![A direction field with arrows pointing down and to the right. Around y = 4,000, the arrows are more horizontal. The further the arrows are from this line, the more vertical the arrows become.](images/CNX_Calc_Figure_08_04_205.jpg)

${P}_{1}$ semi-stable

**15.** **[T]** For the preceding problems, use software to generate a directional field for the value $f=600.$ What are the stabilities of the equilibria?

**16.** **[T]** For the preceding problems, consider the case where a certain number of fish are added to the pond, or $f=-200.$ What are the nonnegative equilibria and their stabilities?

**Solution.**

![A direction field with arrows pointing up for P < 10,000 and arrows pointing down for P > 10,000.](images/CNX_Calc_Figure_08_04_207.jpg)

${P}_{2}>0$ stable

It is more likely that the amount of fishing is governed by the current number of fish present, so instead of a constant number of fish being caught, the rate is proportional to the current number of fish present, with proportionality constant $k,$ as

$P\prime =0.4P(1-\frac{P}{10000})-kP.$

**17.** **[T]** For the previous fishing problem, draw a directional field assuming $k=0.1.$ Draw some solutions that exhibit this behavior. What are the equilibria and what are their stabilities?

**18.** **[T]** Use software or a calculator to draw directional fields for $k=0.4.$ What are the nonnegative equilibria and their stabilities?

**Solution.**

![A direction field with arrows pointing to the right at P = 0. Below 0, the arrows point down and to the right. Above 0, the arrows point down and to the right. The further away from 0, the more vertical the arrows become.](images/CNX_Calc_Figure_08_04_208.jpg)

${P}_{1}=0$ is semi-stable

**19.** **[T]** Use software or a calculator to draw directional fields for $k=0.6.$ What are the equilibria and their stabilities?

**20.** Solve this equation, assuming a value of $k=0.05$ and an initial condition of $2000$ fish.

**Solution.** $P\left( t \right)=\frac{3500}{\left( 4+3{e}^{-035t} \right)}$

**21.** Solve this equation, assuming a value of $k=0.05$ and an initial condition of $5000$ fish.

The following problems add in a minimal threshold value for the species to survive, $T,$ which changes the differential equation to $P\prime (t)=rP(1-\frac{P}{K})(1-\frac{T}{P}).$

**22.** Draw the directional field of the threshold logistic equation, assuming $K=10,r=0.1,T=2.$ When does the population survive? When does it go extinct?

**Solution.**

![A direction field with arrows pointing horizontally to the right along y = 2 and y = 10. For P < 2, the arrows point down and to the right. For 2 < P < 10, the arrows point up and to the right. For P > 10, the arrows point down and to the right. The further the arrows are from 2 and 10, the steeper they become, and the closer they are from 2 and 10, the more horizontal the arrows become.](images/CNX_Calc_Figure_08_04_210.jpg)

**23.** For the preceding problem, solve the logistic threshold equation, assuming the initial condition $P(0)={P}_{0}.$

**24.** Bengal tigers in a conservation park have a carrying capacity of $100$ and need a minimum of $10$ to survive. If they grow in population at a rate of $1\%$ per year, with an initial population of $15$ tigers, solve for the number of tigers present.

**Solution.** $P(t)=\frac{850+500{e}^{0.009t}}{85+5{e}^{0.009t}}$

**25.** A forest containing ring-tailed lemurs in Madagascar has the potential to support $5000$ individuals, and the lemur population grows at a rate of $5\%$ per year. A minimum of $500$ individuals is needed for the lemurs to survive. Given an initial population of $600$ lemurs, solve for the population of lemurs.

**26.** The population of Florida panthers in the southwestern tip of Florida has an estimated carrying capacity of $250$ and grows at a rate of $0.25\%$ per year and there must be $25$ for the population to survive. With an initial population of $30$ Florida panthers, how many years will it take to get the Florida panthers off the endangered species list (at least $100)?$

**Solution.** $13$ years months

The following questions consider the Gompertz equation, a modification for logistic growth, which is often used for modeling cancer growth, specifically the number of tumor cells.

**27.** The Gompertz equation is given by $P(t)\prime =alpha\;\ln  \;(\frac{K}{P(t)})P(t).$ Draw the directional fields for this equation assuming all parameters are positive, and given that $K=1.$

**28.** Assume that for a population, $K=1000$ and $alpha=0.05.$ Draw the directional field associated with this differential equation and draw a few solutions. What is the behavior of the population?

**Solution.**

![A direction field with arrows pointing down and to the right for P < 0, up for 0 < P < 1,000, and down for P > 1,000. The further the arrows are from P = 0 and P = 1,000, the more vertical they become, and the closer they are, the more horizontal they are.](images/CNX_Calc_Figure_08_04_212.jpg)

**29.** Solve the Gompertz equation for generic $alpha$ and $K$ and $P(0)={P}_{0}.$

**30.** **[T]** The Gompertz equation has been used to model tumor growth in the human body. Starting from one tumor cell on day $1$ and assuming $alpha=0.1$ and a carrying capacity of $10$ million cells, how long does it take to reach “detection” stage at $5$ million cells?

**Solution.** $31.465$ days

**31.** **[T]** It is estimated that the world human population reached $3$ billion people in $1959$ and $6$ billion in $1999.$ Assuming a carrying capacity of $16$ billion humans, write and solve the differential equation for logistic growth, and determine what year the population reached $7$ billion.

**32.** **[T]** It is estimated that the world human population reached $3$ billion people in $1959$ and $6$ billion in $1999.$ Assuming a carrying capacity of $16$ billion humans, write and solve the differential equation for Gompertz growth, and determine what year the population reached $7$ billion. Was logistic growth or Gompertz growth more accurate, considering world population reached $7$ billion on October $31,2011?$

**Solution.** September $2008$

**33.** Show that the population grows fastest when it reaches half the carrying capacity for the logistic equation $P\prime =rP(1-\frac{P}{K}).$

**34.** When does population increase the fastest in the threshold logistic equation $P\prime (t)=rP(1-\frac{P}{K})(1-\frac{T}{P})?$

**Solution.** $\frac{K+T}{2}$

**35.** When does population increase the fastest for the Gompertz equation $P(t)\prime =alpha\;\ln  \;(\frac{K}{P(t)})P(t)?$

Below is a table of the populations of whooping cranes in the wild from $1940\;\text{to}\;2000.$ The population rebounded from near extinction after conservation efforts began. The following problems consider applying population models to fit the data. Assume a carrying capacity of $10,000$ cranes. Fit the data assuming years since $1940$ (so your initial population at time $0$ would be $22$ cranes).

|  |  |
|---|---|
| $1940(0)$ | $22$ |
| $1950(10)$ | $31$ |
| $1960(20)$ | $36$ |
| $1970(30)$ | $57$ |
| $1980(40)$ | $91$ |
| $1990(50)$ | $159$ |
| $2000(60)$ | $256$ |

**36.** Find the equation and parameter $r$ that best fit the data for the logistic equation.

**Solution.** $r=0.0405$

**37.** Find the equation and parameters $r$ and $T$ that best fit the data for the threshold logistic equation.

**38.** Find the equation and parameter $alpha$ that best fit the data for the Gompertz equation.

**Solution.** $alpha=0.0081$

**39.** Graph all three solutions and the data on the same graph. Which model appears to be most accurate?

**40.** Using the three equations found in the previous problems, estimate the population in $2010$ (year $70$ after conservation). The real population measured at that time was $437.$ Which model is most accurate?

**Solution.** Logistic: $361,$ Threshold: $436,$ Gompertz: $309.$

### Key Terms

- **carrying capacity** — the maximum population of an organism that the environment can sustain indefinitely
- **growth rate** — the constant $r>0$ in the exponential growth function $P(t)={P}_{0}{e}^{rt}$
- **initial population** — the population at time $t=0$
- **logistic differential equation** — a differential equation that incorporates the carrying capacity $K$ and growth rate $r$ into a population model
- **phase line** — a visual representation of the behavior of solutions to an autonomous differential equation subject to various initial conditions
- **threshold population** — the minimum population that is necessary for a species to survive


## 4.5. First-Order Linear Equations


**Learning Objectives.**

- Write a first-order linear differential equation in standard form.
- Find an integrating factor and use it to solve a first-order linear differential equation.
- Solve applied problems involving first-order linear differential equations.

Earlier, we studied an application of a first-order differential equation that involved solving for the velocity of an object. In particular, if a ball is thrown upward with an initial velocity of ${v}_{0}$ ft/s, then an initial-value problem that describes the velocity of the ball after $t$ seconds is given by

$$\frac{dv}{dt}=-32,\;v(0)={v}_{0}.$$

This model assumes that the only force acting on the ball is gravity. Now we add to the problem by allowing for the possibility of air resistance acting on the ball.

Air resistance always acts in the direction opposite to motion. Therefore if an object is rising, air resistance acts in a downward direction. If the object is falling, air resistance acts in an upward direction (Figure 4.23). There is no exact relationship between the velocity of an object and the air resistance acting on it. For very small objects, air resistance is proportional to velocity; that is, the force due to air resistance is numerically equal to some constant $k$ times $v.$ For larger (e.g., baseball-sized) objects, depending on the shape, air resistance can be approximately proportional to the square of the velocity. In fact, air resistance may be proportional to ${v}^{1.5},$ or ${v}^{0.9},$ or some other power of $v.$

![Forces acting on a moving baseball: gravity acts in a downward direction and air resistance acts in a direction opposite to the direction of motion.](images/CNX_Calc_Figure_08_05_001.jpg)

We will work with the linear approximation for air resistance. If we assume $k>0,$ then the expression for the force ${F}_{A}$ due to air resistance is given by ${F}_{A}=-kv.$ Therefore the sum of the forces acting on the object is equal to the sum of the gravitational force and the force due to air resistance. This, in turn, is equal to the mass of the object multiplied by its acceleration at time $t$ (Newton’s second law). This gives us the differential equation

$$m\frac{dv}{dt}=-kv-mg.$$

Finally, we impose an initial condition $v(0)={v}_{0},$ where ${v}_{0}$ is the initial velocity measured in meters per second. This makes $g=9.8{\;\text{m/s}}^{2}.$ The initial-value problem becomes

$$m\frac{dv}{dt}=-kv-mg,\;v(0)={v}_{0}.$$

The differential equation in this initial-value problem is an example of a first-order linear differential equation. (Recall that a differential equation is first-order if the highest-order derivative that appears in the equation is $1.)$ In this section, we study first-order linear equations and examine a method for finding a general solution to these types of equations, as well as solving initial-value problems involving them.

> **Definition.** A first-order differential equation is *linear* if it can be written in the form
> $$a(x){y}^{\prime }+b(x)y=c(x),$$
> where $a(x),b(x),$ and $c(x)$ are arbitrary functions of $x.$

Remember that the unknown function $y$ depends on the variable $x;$ that is, $x$ is the independent variable and $y$ is the dependent variable. Some examples of first-order linear differential equations are

$$\begin{matrix}(3{x}^{2}-4)y\prime +(x-3)y & = & \sin  \;x\\(\sin  \;x)y\prime -(\cos  \;x)y & = & \cot  \;x\\4xy\prime +(3\;\ln  \;x)y & = & {x}^{3}-4x.\end{matrix}$$

Examples of first-order nonlinear differential equations include

$$\begin{matrix}{(y\prime )}^{4}-{(y\prime )}^{3} & = & (3x-2)(y+4)\\4y\prime +3{y}^{3} & = & 4x-5\\{(y\prime )}^{2} & = & \sin  \;y+\cos  \;x.\end{matrix}$$

These equations are nonlinear because of terms like ${({y}^{\prime })}^{4},{y}^{3},$ etc. Due to these terms, it is impossible to put these equations into the same form as Section 4.5.

### Standard Form

Consider the differential equation

$$(3{x}^{2}-4){y}^{\prime }+(x-3)y=\sin  \;x.$$

Our main goal in this section is to derive a solution method for equations of this form. It is useful to have the coefficient of ${y}^{\prime }$ be equal to $1.$ To make this happen, we divide both sides by $3{x}^{2}-4.$

$${y}^{\prime }+(\frac{x-3}{3{x}^{2}-4})\;y=\frac{\sin  \;x}{3{x}^{2}-4}$$

This is called the *standard form* of the differential equation. We will use it later when finding the solution to a general first-order linear differential equation. Returning to Section 4.5, we can divide both sides of the equation by $a(x).$ This leads to the equation

$${y}^{\prime }+\frac{b(x)}{a(x)}y=\frac{c(x)}{a(x)}.$$

Now define $p(x)=\frac{b(x)}{a(x)}$ and $q(x)=\frac{c(x)}{a(x)}.$ Then Section 4.5 becomes

$${y}^{\prime }+p(x)y=q(x).$$

We can write any first-order linear differential equation in this form, and this is referred to as the standard form for a first-order linear differential equation.

**Example 4.15.** *Writing First-Order Linear Equations in Standard Form.* Put each of the following first-order linear differential equations into standard form. Identify $p(x)$ and $q(x)$ for each equation.

1. $y\prime =3x-4y$
2. $\frac{3xy\prime }{4y-3}=2$ (here $x\ne 0)$
3. $y=3y\prime -4{x}^{2}+5$

**Solution.** 1. Add $4y$ to both sides:
  $$y\prime +4y=3x.$$
  In this equation, $p(x)=4$ and $q(x)=3x.$
2. Multiply both sides by $4y-3,$ then subtract $8y$ from each side:
  $$\begin{matrix}\frac{3xy\prime }{4y-3} & = & 2\\3xy\prime  & = & 2(4y-3)\\3xy\prime  & = & 8y-6\\3xy\prime -8y & = & -6.\end{matrix}$$
  Finally, divide both sides by $3x$ to make the coefficient of $y\prime$ equal to $1\text{:}$
  $$y\prime -\frac{8}{3x}y=-\frac{2}{x}.$$
  This is allowable because in the original statement of this problem we assumed that $x\ne 0.$ (If $x=0$ then the original equation becomes $0=2,$ which is clearly a false statement.) 
  In this equation, $p(x)=-\frac{8}{3x}$ and $q(x)=-\frac{2}{x}.$
3. Subtract $y$ from each side and add $4{x}^{2}-5\text{:}$
  $$3y\prime -y=4{x}^{2}-5.$$
  Next divide both sides by $3\text{:}$
  $$y\prime -\frac{1}{3}y=\frac{4}{3}{x}^{2}-\frac{5}{3}.$$
  In this equation, $p(x)=-\frac{1}{3}$ and $q(x)=\frac{4}{3}{x}^{2}-\frac{5}{3}.$

**Checkpoint 4.15.** Put the equation $\frac{(x+3)y\prime }{2x-3y-4}=5$ into standard form and identify $p(x)$ and $q(x).$

**Solution.** $y\prime +\frac{15}{x+3}y=\frac{10x-20}{x+3};p(x)=\frac{15}{x+3}$ and $q(x)=\frac{10x-20}{x+3}$

**Hint.** Multiply both sides by the common denominator, then collect all terms involving $y$ on one side.

### Integrating Factors

We now develop a solution technique for any first-order linear differential equation. We start with the standard form of a first-order linear differential equation:

$$y\prime +p(x)y=q(x).$$

The first term on the left-hand side of Section 4.5 is the derivative of the unknown function, and the second term is the product of a known function with the unknown function. This is somewhat reminiscent of the product rule from the Differentiation Rules section. If we multiply Section 4.5 by a yet-to-be-determined function $mu(x),$ then the equation becomes

$$mu(x){y}^{\prime }+mu(x)p(x)y=mu(x)q(x).$$

The left-hand side Section 4.5 can be matched perfectly to the product rule:

$$\frac{d}{dx}[f(x)g(x)]={f}^{\prime }(x)g(x)+f(x){g}^{\prime }(x).$$

Matching term by term gives $y=f(x),g(x)=mu(x),$ and ${g}^{\prime }(x)=mu(x)p(x).$ Taking the derivative of $g(x)=mu(x)$ and setting it equal to the right-hand side of ${g}^{\prime }(x)=mu(x)p(x)$ leads to

$${mu}^{\prime }(x)=mu(x)p(x).$$

This is a first-order, separable differential equation for $mu(x).$ We know $p(x)$ because it appears in the differential equation we are solving. Separating variables and integrating yields

$$\begin{matrix}\frac{{mu}^{\prime }(x)}{mu(x)} & = & p(x)\\\int \frac{{mu}^{\prime }(x)}{mu(x)}dx & = & \int p(x)\;dx\\\ln  |mu(x)| & = & \int p(x)\;dx+C\\{e}^{\ln  |mu(x)|} & = & {e}^{\int p(x)\;dx+C}\\|mu(x)| & = & {C}_{1}{e}^{\int p(x)\;dx}\\mu(x) & = & {C}_{2}{e}^{\int p(x)\;dx}.\end{matrix}$$

Here ${C}_{2}$ can be an arbitrary (positive or negative) constant. This leads to a general method for solving a first-order linear differential equation. We first multiply both sides of Section 4.5 by the *integrating factor* $mu(x).$ This gives

$$mu(x){y}^{\prime }+mu(x)p(x)y=mu(x)q(x).$$

The left-hand side of Section 4.5 can be rewritten as $\frac{d}{dx}(mu(x)y).$

$$\frac{d}{dx}(mu(x)y)=mu(x)q(x).$$

Next integrate both sides of Section 4.5 with respect to $x.$

$$\begin{matrix}\int \frac{d}{dx}(mu(x)y)\;dx & = & \int mu(x)q(x)\;dx\\mu(x)y & = & \int mu(x)q(x)\;dx.\end{matrix}$$

Divide both sides of Section 4.5 by $mu(x)\text{:}$

$$y=\frac{1}{mu(x)}[\int mu(x)q(x)\;dx+C].$$

Since $mu(x)$ was previously calculated, we are now finished. An important note about the integrating constant $C\text{:}$ It may seem that we are inconsistent in the usage of the integrating constant. However, the integral involving $p(x)$ is necessary in order to find an integrating factor for Section 4.5. Only one integrating factor is needed in order to solve the equation; therefore, it is safe to assign a value for $C$ for this integral. We chose $C=0.$ When calculating the integral inside the brackets in Section 4.5, it is necessary to keep our options open for the value of the integrating constant, because our goal is to find a general family of solutions to Section 4.5. This integrating factor guarantees just that.

> **Solving a First-order Linear Differential Equation.**
> 1. Put the equation into standard form and identify $p(x)$ and $q(x).$
> 2. Calculate the integrating factor $mu(x)={e}^{\int p(x)\;dx}.$
> 3. Multiply both sides of the differential equation by $mu(x).$
> 4. Integrate both sides of the equation obtained in step $3,$ and divide both sides by $mu(x).$
> 5. If there is an initial condition, determine the value of $C.$

**Example 4.16.** *Solving a First-order Linear Equation.* Find a general solution for the differential equation $xy\prime +3y=4{x}^{2}-3x.$ Assume $x>0.$

**Solution.** 1. To put this differential equation into standard form, divide both sides by $x\text{:}$
  $$y\prime +\frac{3}{x}y=4x-3.$$
  Therefore $p(x)=\frac{3}{x}$ and $q(x)=4x-3.$
2. The integrating factor is $mu(x)={e}^{\int (3\text{/}x)\;dx}={e}^{3\;\ln  \;x}={x}^{3}.$
3. Multiplying both sides of the differential equation by $mu(x)$ gives us
  $$\begin{matrix}{x}^{3}{y}^{\prime }+{x}^{3}(\frac{3}{x})y & = & {x}^{3}(4x-3)\\{x}^{3}{y}^{\prime }+3{x}^{2}y & = & 4{x}^{4}-3{x}^{3}\\\frac{d}{dx}({x}^{3}y) & = & 4{x}^{4}-3{x}^{3}.\end{matrix}$$
4. Integrate both sides of the equation.
  $$\begin{matrix}\int \frac{d}{dx}({x}^{3}y)dx & = & \int 4{x}^{4}-3{x}^{3}dx\\{x}^{3}y & = & \frac{4{x}^{5}}{5}-\frac{3{x}^{4}}{4}+C\\y & = & \frac{4{x}^{2}}{5}-\frac{3x}{4}+C{x}^{-3}.\end{matrix}$$
5. There is no initial value, so the problem is complete.

**Analysis.** You may have noticed the condition that was imposed on the differential equation; namely, $x>0.$ For any nonzero value of $C,$ the general solution is not defined at $x=0.$ Furthermore, when $x<0,$ the integrating factor changes. The integrating factor is given by Section 4.5 as $mu(x)={e}^{\int p(x)dx}.$ For this $p(x)$ we get

$${e}^{\int p(x)\;dx=}{e}^{\int (3\text{/}x)dx}={e}^{3\;\ln  |x|}={|x|}^{3},$$

since $x<0.$ The behavior of the general solution changes at $x=0$ largely due to the fact that $p(x)$ is not defined there.

**Checkpoint 4.16.** Find the general solution to the differential equation $(x-2)y\prime +y=3{x}^{2}+2x.$ Assume $x>2.$

**Solution.** $y=\frac{{x}^{3}+{x}^{2}+C}{x-2}$

**Hint.** Use the method outlined in the problem-solving strategy for first-order linear differential equations.

Now we use the same strategy to find the solution to an initial-value problem.

**Example 4.17.** *A First-order Linear Initial-Value Problem.* Solve the initial-value problem

$${y}^{\prime }+3y=2x-1,\;y(0)=3.$$

**Solution.** 1. This differential equation is already in standard form with $p(x)=3$ and $q(x)=2x-1.$
2. The integrating factor is $mu(x)={e}^{\int 3dx}={e}^{3x}.$
3. Multiplying both sides of the differential equation by $mu(x)$ gives
  $$\begin{matrix}{e}^{3x}{y}^{\prime }+3{e}^{3x}y & = & (2x-1){e}^{3x}\\\frac{d}{dx}[y{e}^{3x}] & = & (2x-1){e}^{3x}.\end{matrix}$$
  Integrate both sides of the equation:
  $$\begin{matrix}\int \frac{d}{dx}[y{e}^{3x}]dx & = & \int (2x-1){e}^{3x}dx\\y{e}^{3x} & = & \frac{{e}^{3x}}{3}(2x-1)-\int \frac{2}{3}{e}^{3x}dx\\y{e}^{3x} & = & \frac{{e}^{3x}(2x-1)}{3}-\frac{2{e}^{3x}}{9}+C\\y & = & \frac{2x-1}{3}-\frac{2}{9}+C{e}^{-3x}\\y & = & \frac{2x}{3}-\frac{5}{9}+C{e}^{-3x}.\end{matrix}$$
4. Now substitute $x=0$ and $y=3$ into the general solution and solve for $C\text{:}$
  $$\begin{matrix}y & = & \frac{2}{3}x-\frac{5}{9}+C{e}^{-3x}\\3 & = & \frac{2}{3}(0)-\frac{5}{9}+C{e}^{-3(0)}\\3 & = & -\frac{5}{9}+C\\C & = & \frac{32}{9}.\end{matrix}$$
  Therefore the solution to the initial-value problem is
  $$y=\frac{2}{3}x-\frac{5}{9}+\frac{32}{9}{e}^{-3x}.$$

**Checkpoint 4.17.** Solve the initial-value problem $y\prime -2y=4x+3\;y(0)=-2.$

**Solution.** $y=-2x-\frac{5}{2}+\frac{1}{2}{e}^{2x}$

### Applications of First-order Linear Differential Equations

We look at two different applications of first-order linear differential equations. The first involves air resistance as it relates to objects that are rising or falling; the second involves an electrical circuit. Other applications are numerous, but most are solved in a similar fashion.

#### Free fall with air resistance

We discussed air resistance at the beginning of this section. The next example shows how to apply this concept for a ball in vertical motion. Other factors can affect the force of air resistance, such as the size and shape of the object, but we ignore them here.

**Example 4.18.** *A Ball with Air Resistance.* A racquetball is hit straight upward with an initial velocity of $2$ m/s. The mass of a racquetball is approximately $0.0427$ kg. Air resistance acts on the ball with a force numerically equal to $0.5v,$ where $v$ represents the velocity of the ball at time $t.$

1. Find the velocity of the ball as a function of time.
2. How long does it take for the ball to reach its maximum height?
3. If the ball is hit from an initial height of $1$ meter, how high will it reach?

**Solution.** 1. The mass $m=0.0427\;\text{kg},k=0.5,$ and $g=9.8{\;\text{m/s}}^{2}.$ The initial velocity is ${v}_{0}=2$ m/s. Therefore the initial-value problem is
  $$0.0427\frac{dv}{dt}=-0.5v-0.0427(9.8),\;{v}_{0}=2.$$
  Dividing the differential equation by $0.0427$ gives
  $$\frac{dv}{dt}=-11.7096v-9.8,\;{v}_{0}=2.$$
  The differential equation is linear. Using the problem-solving strategy for linear differential equations: 
  Step 1. Rewrite the differential equation as $\frac{dv}{dt}+11.7096v=-9.8.$ This gives $p(t)=11.7096$ and $q(t)=-9.8$ 
  Step 2. The integrating factor is $mu(t)={e}^{\int 11.7096dt}={e}^{11.7096t}.$ 
  Step 3. Multiply the differential equation by $mu(t)\text{:}$
  $$\begin{matrix}{e}^{11.7096t}\frac{dv}{dt}+11.7096v{e}^{11.7096t} & = & -9.8{e}^{11.7096t}\\\frac{d}{dt}[v{e}^{11.7096t}] & = & -9.8{e}^{11.7096t}.\end{matrix}$$
  Step 4. Integrate both sides:
  $$\begin{matrix}\int \frac{d}{dt}[v{e}^{11.7096t}]\;dt & = & \int -9.8{e}^{11.7096t}dt\\v{e}^{11.7096t} & = & \frac{-9.8}{11.7096}{e}^{11.7096t}+C\\v(t) & = & -0.8369+C{e}^{-11.7096t}.\end{matrix}$$
  Step 5. Solve for $C$ using the initial condition ${v}_{0}=v(0)=2\text{:}$
  $$\begin{matrix}v(t) & = & -0.8369+C{e}^{-11.7096t}\\v(0) & = & -0.8369+C{e}^{-11.7096(0)}\\2 & = & -0.8369+C\\C & = & 2.8369.\end{matrix}$$
  Therefore the solution to the initial-value problem is $v(t)=2.8369{e}^{-11.7096t}-0.8369.$
2. The ball reaches its maximum height when the velocity is equal to zero. The reason is that when the velocity is positive, it is rising, and when it is negative, it is falling. Therefore when it is zero, it is neither rising nor falling, and is at its maximum height:
  $$\begin{matrix}\\2.8369{e}^{-11.7096t}-0.8369 & = & 0\\2.8369{e}^{-11.7096t} & = & 0.8369\\{e}^{-11.7096t} & = & \frac{0.8369}{2.8369}\approx 0.295\\\ln  \;{e}^{-11.7096t} & = & \ln  \;0.295\approx -1.221\\-11.7096t & = & -1.221\\t & \approx  & 0.104.\end{matrix}$$
  Therefore it takes approximately $0.104$ second to reach maximum height.
3. To find the height of the ball as a function of time, use the fact that the derivative of position is velocity, i.e., if $h(t)$ represents the height at time $t,$ then ${h}^{\prime }(t)=v(t).$ Because we know $v(t)$ and the initial height, we can form an initial-value problem:
  $${h}^{\prime }(t)=2.8369{e}^{-11.7096t}-0.8369,\;h(0)=1.$$
  Integrating both sides of the differential equation with respect to $t$ gives
  $$\begin{matrix}\int {h}^{\prime }(t)\;dt & = & \int 2.8369{e}^{-11.7096t}-0.8369dt\\h(t) & = & -\frac{2.8369}{11.7096}{e}^{-11.7096t}-0.8369t+C\\h(t) & = & -0.2423{e}^{-11.7096t}-0.8369t+C.\end{matrix}$$
  Solve for $C$ by using the initial condition:
  $$\begin{matrix}h(t) & = & -0.2423{e}^{-11.7096t}-0.8369t+C\\h(0) & = & -0.2423{e}^{-11.7096(0)}-0.8369(0)+C\\1 & = & -0.2423+C\\C & = & 1.2423.\end{matrix}$$
  Therefore
  $$h(t)=-0.2423{e}^{-11.7096t}-0.8369t+1.2423.$$
  After $0.104$ second, the height is given by 
  $h(0.104)=-0.2423{e}^{-11.7096t}-0.8369t+1.2423\approx 1.0836$ meter.

**Checkpoint 4.18.** The weight of a penny is $2.5$ grams (United States Mint, “Coin Specifications,” accessed April 9, 2015, http://www.usmint.gov/about_the_mint/?action=coin_specifications), and the upper observation deck of the Empire State Building is $369$ meters above the street. Since the penny is a small and relatively smooth object, air resistance acting on the penny is actually quite small. We assume the air resistance is numerically equal to $0.0025v.$ Furthermore, the penny is dropped with no initial velocity imparted to it.

1. Set up an initial-value problem that represents the falling penny.
2. Solve the problem for $v(t).$
3. What is the terminal velocity of the penny (i.e., calculate the limit of the velocity as $t$ approaches infinity)?

**Solution.** 1. $\begin{matrix}\frac{dv}{dt} & = & -v-9.8\\v(0) & = & 0\end{matrix}$
2. $v(t)=9.8({e}^{-t}-1)$
3. $\lim_{t\to \infty }v(t)=\lim_{t\to \infty }(9.8({e}^{-t}-1))=-9.8\;\text{m/s}\approx -21.922\;\text{mph}$

**Hint.** Set up the differential equation the same way as Example 4.15. Remember to convert from grams to kilograms.

#### Electrical Circuits

A source of electromotive force (e.g., a battery or generator) produces a flow of current in a closed circuit, and this current produces a voltage drop across each resistor, inductor, and capacitor in the circuit. Kirchhoff’s Loop Rule states that the sum of the voltage drops across resistors, inductors, and capacitors is equal to the total electromotive force in a closed circuit. We have the following three results:

1. The voltage drop across a resistor is given by
  $${E}_{R}=Ri,$$
  where $R$ is a constant of proportionality called the *resistance,* and $i$ is the current.
2. The voltage drop across an inductor is given by
  $${E}_{L}=L{i}^{\prime },$$
  where $L$ is a constant of proportionality called the *inductance*, and $i$ again denotes the current.
3. The voltage drop across a capacitor is given by
  $${E}_{C}=\frac{1}{C}q,$$

where $C$ is a constant of proportionality called the *capacitance*, and $q$ is the instantaneous charge on the capacitor. The relationship between $i$ and $q$ is $i={q}^{\prime }.$

We use units of volts $(\text{V})$ to measure voltage $E,$ amperes $(\text{A})$ to measure current $i,$ coulombs $(\text{C})$ to measure charge $q,$ ohms $(\Omega )$ to measure resistance $R,$ henrys $(\text{H})$ to measure inductance $L,$ and farads $(\text{F})$ to measure capacitance $C.$ Consider the circuit in Figure 4.24.

![A typical electric circuit, containing a voltage generator $({V}_{S}),$ capacitor $(C),$ inductor $(L),$ and resistor $(R).$](images/CNX_Calc_Figure_08_05_003.jpg)

Applying Kirchhoff’s Loop Rule to this circuit, we let $E$ denote the electromotive force supplied by the voltage generator. Then

$${E}_{L}+{E}_{R}+{E}_{C}=E.$$

Substituting the expressions for ${E}_{L},{E}_{R},$ and ${E}_{C}$ into this equation, we obtain

$$L{i}^{\prime }+Ri+\frac{1}{C}q=E.$$

If there is no capacitor in the circuit, then the equation becomes

$$L{i}^{\prime }+Ri=E.$$

This is a first-order differential equation in $i.$ The circuit is referred to as an $LR$ circuit.

Next, suppose there is no inductor in the circuit, but there is a capacitor and a resistor, so $L=0,R\ne 0,$ and $C\ne 0.$ Then Section 4.5 can be rewritten as

$$R{q}^{\prime }+\frac{1}{C}q=E,$$

which is a first-order linear differential equation. This is referred to as an *RC* circuit. In either case, we can set up and solve an initial-value problem.

**Example 4.19.** *Finding Current in an *RL* Electric Circuit.* A circuit has in series an electromotive force given by $E=50\;\sin  \;20t\;\text{V},$ a resistor of $5\Omega ,$ and an inductor of $0.4\;\text{H}\text{.}$ If the initial current is $0,$ find the current at time $t>0.$

**Solution.** We have a resistor and an inductor in the circuit, so we use Section 4.5. The voltage drop across the resistor is given by ${E}_{R}=Ri=5i.$ The voltage drop across the inductor is given by ${E}_{L}=L{i}^{\prime }=0.4{i}^{\prime }.$ The electromotive force becomes the right-hand side of Section 4.5. Therefore Section 4.5 becomes

$$0.4{i}^{\prime }+5i=50\;\sin  \;20t.$$

Dividing both sides by $0.4$ gives the equation

$${i}^{\prime }+12.5i=125\;\sin  \;20t.$$

Since the initial current is 0, this result gives an initial condition of $i(0)=0.$ We can solve this initial-value problem using the five-step strategy for solving first-order differential equations.

Step 1. Rewrite the differential equation as ${i}^{\prime }+12.5i=125\;\sin  \;20t.$ This gives $p(t)=12.5$ and $q(t)=125\;\sin  \;20t.$

Step 2. The integrating factor is $mu(t)={e}^{\int 12.5dt}={e}^{12.5t}.$

Step 3. Multiply the differential equation by $mu(t)\text{:}$

$$\begin{matrix}{e}^{12.5t}{i}^{\prime }+12.5{e}^{12.5t}i & = & 125{e}^{12.5t}\sin  \;20t\\\frac{d}{dt}\;[i{e}^{12.5t}] & = & 125{e}^{12.5t}\sin  \;20t.\end{matrix}$$

Step 4. Integrate both sides:

$$\begin{matrix}\int \frac{d}{dt}\;[i{e}^{12.5t}]\;dt & = & \int 125{e}^{12.5t}\sin  \;20t\;dt\\i{e}^{12.5t} & = & (\frac{250\;\sin  \;20t-400\;\cos  \;20t}{89})\;{e}^{12.5t}+C\\i(t) & = & \frac{250\;\sin  \;20t-400\;\cos  \;20t}{89}+C{e}^{-12.5t}.\end{matrix}$$

Step 5. Solve for $C$ using the initial condition $v(0)=2\text{:}$

$$\begin{matrix}i(t) & = & \frac{250\;\sin  \;20t-400\;\cos  \;20t}{89}+C{e}^{-12.5t}\\i(0) & = & \frac{250\;\sin  \;20(0)-400\;\cos  \;20(0)}{89}+C{e}^{-12.5(0)}\\0 & = & -\frac{400}{89}+C\\C & = & \frac{400}{89}.\end{matrix}$$

Therefore the solution to the initial-value problem is $i(t)=\frac{250\;\sin  \;20t-400\;\cos  \;20t+400{e}^{-12.5t}}{89}=\frac{250\;\sin  \;20t-400\;\cos  \;20t}{89}+\frac{400{e}^{-12.5t}}{89}.$

The first term can be rewritten as a single cosine function. First, multiply and divide by $\sqrt{{250}^{2}+{400}^{2}}=50\sqrt{89}\text{:}$

$$\begin{matrix}\frac{250\;\sin  \;20t-400\;\cos  \;20t}{89} & =\frac{50\sqrt{89}}{89}(\frac{250\;\sin  \;20t-400\;\cos  \;20t}{50\sqrt{89}})\\ & =-\frac{50\sqrt{89}}{89}(\frac{8\;\cos  \;20t}{\sqrt{89}}-\frac{5\;\sin  \;20t}{\sqrt{89}}).\end{matrix}$$

Next, define $phi$ to be an acute angle such that $\cos  \;phi=\frac{8}{\sqrt{89}}.$ Then $\sin  \;phi=\frac{5}{\sqrt{89}}$ and

$$\begin{matrix}-\frac{50\sqrt{89}}{89}(\frac{8\;\cos  \;20t}{\sqrt{89}}-\frac{5\;\sin  \;20t}{\sqrt{89}}) & =-\frac{50\sqrt{89}}{89}\;(\cos  \;phi\;\cos  \;20t-\sin  \;phi\;\sin  \;20t)\\ & =-\frac{50\sqrt{89}}{89}\cos  (20t+phi).\end{matrix}$$

Therefore the solution can be written as

$$i(t)=-\frac{50\sqrt{89}}{89}\;\cos  \;(20t+phi)+\frac{400{e}^{-12.5t}}{89}.$$

The second term is called the *attenuation* term, because it disappears rapidly as *t* grows larger. The phase shift is given by $phi,$ and the amplitude of the steady-state current is given by $\frac{50\sqrt{89}}{89}.$ The graph of this solution appears in Figure 4.25:

![A graph of the given solution over (0, 6) on the x axis. It is an oscillating function, rapidly going from just below -5 to just above 5.](images/CNX_Calc_Figure_08_05_004.jpg)

**Checkpoint 4.19.** A circuit has in series an electromotive force given by $E=20\;\sin  \;5t$ V, a capacitor with capacitance $0.02\;\text{F},$ and a resistor of $8\;\Omega .$ If the initial charge is $4\;\text{C},$ find the charge at time $t>0.$

**Solution.** Initial-value problem:

$8{q}^{\prime }+\frac{1}{0.02}q=20\;\sin  \;5t,\;q(0)=4$

$q(t)=\frac{10\;\sin  \;5t-8\;\cos  \;5t+172{e}^{-6.25t}}{41}$

**Hint.** Use Section 4.5 for an $RC$ circuit to set up an initial-value problem.

### Key Concepts

- Any first-order linear differential equation can be written in the form $y\prime +p(x)y=q(x).$
- We can use a five-step problem-solving strategy for solving a first-order linear differential equation that may or may not include an initial value.
- Applications of first-order linear differential equations include determining motion of a rising or falling object with air resistance and finding current in an electrical circuit.

### Key Equations

|  |  |
|---|---|
| **standard form** | $y\prime +p(x)y=q(x)$ |
| **integrating factor** | $mu(x)={e}^{\int p(x)\;dx}$ |

### Exercises

Are the following differential equations linear? Explain your reasoning.

**1.** $\frac{dy}{dx}={x}^{2}y+\sin  \;x$

**2.** $\frac{dy}{dt}=ty$

**Solution.** Yes

**3.** $\frac{dy}{dt}+{y}^{2}=x$

**4.** $y\prime ={x}^{3}+{e}^{x}$

**Solution.** Yes

**5.** $y\prime =y+{e}^{y}$

Write the following first-order differential equations in standard form.

**6.** $y\prime ={x}^{3}y+\sin  \;x$

**Solution.** $y\prime -{x}^{3}y=\sin  \;x$

**7.** $y\prime +3y-\ln  \;x=0$

**8.** $-xy\prime =(3x+2)y+x{e}^{x}$

**Solution.** $y\prime +\frac{(3x+2)}{x}y=-{e}^{x}$

**9.** $\frac{dy}{dt}=4y+ty+\tan  \;t$

**10.** $\frac{dy}{dt}=yx(x+1)$

**Solution.** $\frac{dy}{dt}-yx(x+1)=0$

What are the integrating factors for the following differential equations?

**11.** $y\prime =xy+3$

**12.** $y\prime +{e}^{x}y=\sin  \;x$

**Solution.** ${e}^{\left( {e}^{x} \right)}$

**13.** $y\prime =x\;\ln  (x)y+3x$

**14.** $\frac{dy}{dx}=\tanh  (x)y+1$

**Solution.** $-\ln  (\cosh  \;x)$

**15.** $\frac{dy}{dt}+3ty={e}^{t}y$

Solve the following differential equations by using integrating factors.

**16.** $y\prime =3y+2$

**Solution.** $y=C{e}^{3x}-\frac{2}{3}$

**17.** $y\prime =2y-{x}^{2}$

**18.** $xy\prime =3y-6{x}^{2}$

**Solution.** $y=C{x}^{3}+6{x}^{2}$

**19.** $(x+2)y\prime =3x+y$

**20.** $y\prime =3x+xy$

**Solution.** $y=C{e}^{{x}^{2}\text{/}2}-3$

**21.** $xy\prime =x+y$

**22.** $\sin  (x)y\prime =y+2x$

**Solution.** $y=C\;\tan  (\frac{x}{2})-2x+4\;\tan  (\frac{x}{2})\ln  (\sin  (\frac{x}{2}))$

**23.** $y\prime =y+{e}^{x}$

**24.** $xy\prime =3y+{x}^{2}$

**Solution.** $y=C{x}^{3}-{x}^{2}$

**25.** $y\prime +\ln  \;x=\frac{y}{x}$

Solve the following differential equations. Use your calculator to draw a family of solutions. Are there certain initial conditions that change the behavior of the solution?

**26.** **[T]** $(x+2)y\prime =2y-1$

**Solution.** $y=C{(x+2)}^{2}+\frac{1}{2}$

**27.** **[T]** $y\prime =3{e}^{t\text{/}3}-2y$

**28.** **[T]** $xy\prime +\frac{y}{2}=\sin  (3t)$

**Solution.** $y=\frac{C}{\sqrt{x}}+2\;\sin  (3t)$

**29.** **[T]** $xy\prime =2\frac{\cos  \;x}{x}-3y$

**30.** **[T]** $(x+1)y\prime =3y+{x}^{2}+2x+1$

**Solution.** $y=C{(x+1)}^{3}-{x}^{2}-2x-1$

**31.** **[T]** $\sin  (x)y\prime +\cos  (x)y=2x$

**32.** **[T]** $\sqrt{{x}^{2}+1}y\prime =y+2$

**Solution.** $y=C{e}^{{\sinh  }^{-1}x}-2$

**33.** **[T]** ${x}^{3}y\prime +2{x}^{2}y=x+1$

Solve the following initial-value problems by using integrating factors.

**34.** $y\prime +y=x,y(0)=3$

**Solution.** $y=x+4{e}^{-x}-1$

**35.** $y\prime =y+2{x}^{2},y(0)=0$

**36.** $xy\prime =y-3{x}^{3},y(1)=0$

**Solution.** $y=-\frac{3x}{2}({x}^{2}-1)$

**37.** ${x}^{2}y\prime =xy-\ln  \;x,y(1)=1$

**38.** $(1+{x}^{2})y\prime =y-1,y(0)=0$

**Solution.** $y=1-{e}^{{\tan  }^{-1}x}$

**39.** $xy\prime =y+2x\;\ln  \;x,y(1)=5$

**40.** $(2+x)y\prime =y+2+x,y(0)=0$

**Solution.** $y=(x+2)\ln  \;(\frac{x+2}{2})$

**41.** $y'=xy+2x{e}^{\frac{1}{2}{x}^{2}},y(0)=2$

**42.** $\sqrt{x}y\prime =y+2x,y(0)=1$

**Solution.** $y=2{e}^{2\sqrt{x}}-2x-2\sqrt{x}-1$

**43.** $y\prime =2y+x{e}^{x},y(0)=-1$

**44.** A falling object of mass $m$ can reach terminal velocity when the drag force is proportional to its velocity, with proportionality constant $k.$ Set up the differential equation and solve for the velocity given an initial velocity of $0.$

**Solution.** $v(t)=\frac{gm}{k}(1-{e}^{-kt\text{/}m})$

**45.** Using your expression from the preceding problem, what is the terminal velocity? (*Hint:* Examine the limiting behavior; does the velocity approach a value?)

**46.** **[T]** Using your equation for terminal velocity, solve for the distance fallen. How long does it take to fall $5000$ meters if the mass is $100$ kilograms, the acceleration due to gravity is $9.8$ m/s² and the proportionality constant is $4?$

**Solution.** $40.451$ seconds

**47.** A more accurate way to describe terminal velocity is that the drag force is proportional to the square of velocity, with a proportionality constant $k.$ Set up the differential equation and solve for the velocity.

**48.** Using your expression from the preceding problem, what is the terminal velocity? (*Hint:* Examine the limiting behavior: Does the velocity approach a value?)

**Solution.** $\sqrt{\frac{gm}{k}}$

**49.** **[T]** Using your equation for terminal velocity, solve for the distance fallen. How long does it take to fall $5000$ meters if the mass is $100$ kilograms, the acceleration due to gravity is $9.8{\;\text{m/s}}^{2}$ and the proportionality constant is $4?$ Does it take more or less time than your initial estimate?

For the following problems, determine how parameter $a$ affects the solution.

**50.** Solve the generic equation $y\prime =ax+y.$ How does varying $a$ change the behavior?

**Solution.** $y=C{e}^{x}-a(x+1)$

**51.** Solve the generic equation $y\prime =ay+x.$ How does varying $a$ change the behavior?

**52.** Solve the generic equation $y\prime =ax+xy.$ How does varying $a$ change the behavior?

**Solution.** $y=C{e}^{{x}^{2}\text{/}2}-a$

**53.** Solve the generic equation $y\prime =x+axy.$ How does varying $a$ change the behavior?

**54.** Solve $y\prime -y={e}^{kt}$ with the initial condition $y(0)=0.$ As $k$ approaches $1,$ what happens to your formula?

**Solution.** $y=\frac{{e}^{kt}-{e}^{t}}{k-1}$

### Chapter Review Exercises

*True or False?* Justify your answer with a proof or a counterexample.

**1.** The differential equation $y\prime =3{x}^{2}y-\cos  (x){y}^{\prime\prime }$ is linear.

**2.** The differential equation $y\prime =x-y$ is separable.

**Solution.** F

**3.** You can explicitly solve all first-order differential equations by separation or by the method of integrating factors.

**4.** You can determine the behavior of all first-order differential equations using directional fields or Euler’s method.

**Solution.** T

For the following problems, find the general solution to the differential equations.

**5.** ${y}^{\prime }={x}^{2}+3{e}^{x}-2x$

**6.** $y\prime ={2}^{x}+{\cos  }^{-1}x$

**Solution.** $y(x)=\frac{{2}^{x}}{\ln  (2)}+x\;{\cos  }^{-1}x-\sqrt{1-{x}^{2}}+C$

**7.** $y\prime =y({x}^{2}+1)$

**8.** $y\prime ={e}^{-y}\sin  \;x$

**Solution.** $y(x)=\ln  (C-\cos  \;x)$

**9.** $y\prime =3x-2y$

**10.** $y\prime =y\;\ln  \;y$

**Solution.** $y(x)={e}^{{e}^{C+x}}$

For the following problems, find the solution to the initial value problem.

**11.** $y\prime =8x-\ln  \;x-3{x}^{4},y(1)=5$

**12.** $y\prime =3x-\cos  \;x+2,y(0)=4$

**Solution.** $y(x)=4+\frac{3}{2}{x}^{2}+2x-\sin  \;x$

**13.** $xy\prime =y(x-2),y(1)=3$

**14.** $y\prime =3{y}^{2}(x+\cos  \;x),y(0)=-2$

**Solution.** $y(x)=-\frac{2}{1+3({x}^{2}+2\;\sin  \;x)}$

**15.** $(x-1)y\prime =y-2,y(0)=0$

**16.** $y\prime =3y-x+6{x}^{2},y(0)=-1$

**Solution.** $y(x)=-2{x}^{2}-2x-\frac{1}{3}-\frac{2}{3}{e}^{3x}$

For the following problems, draw the directional field associated with the differential equation, then solve the differential equation. Draw a sample solution on the directional field.

**17.** $y\prime =2y-{y}^{2}$

**18.** $y\prime =\frac{1}{x}+\ln  \;x-y,$ for $x>0$

**Solution.**

![A direction field with arrows pointing up and to the right along a logarithmic curve that approaches negative infinity as x goes to zero and increases as x goes to infinity.](images/CNX_Calc_Figure_08_05_202.jpg)

$y(x)=C{e}^{-x}+\ln  \;x$

For the following problems, use Euler’s Method with $n=5$ steps over the interval $t=[0,1].$ Then solve the initial-value problem exactly. How close is your Euler’s Method estimate?

**19.** $y\prime =-4yx,y(0)=1$

**20.** $y\prime ={3}^{x}-2y,y(0)=0$

**Solution.** Euler: $0.6939,$ exact solution: $y(x)=\frac{{3}^{x}-{e}^{-2x}}{2+\ln  (3)}$

For the following problems, set up and solve the differential equations.

**21.** A car drives along a freeway, accelerating according to $a=5\;\sin  (pit),$ where $t$ represents time in minutes. Find the velocity at any time $t,$ assuming the car starts with an initial speed of $60$ mph.

**22.** You throw a ball of mass $2$ kilograms into the air with an upward velocity of $8$ m/s. Find exactly the time the ball will remain in the air, assuming that gravity is given by $g=9.8{\;\text{m/s}}^{2}.$

**Solution.** $\frac{40}{49}$ second

**23.** You drop a ball with a mass of $5$ kilograms out an airplane window at a height of $5000$ m. How long does it take for the ball to reach the ground?

**24.** You drop the same ball of mass $5$ kilograms out of the same airplane window at the same height, except this time you assume a drag force proportional to the ball’s velocity, using a proportionality constant of $3$ and the ball reaches terminal velocity. Solve for the distance fallen as a function of time. How long does it take the ball to reach the ground?

**Solution.** $x(t)=5000+\frac{245}{9}-\frac{49}{3}t-\frac{245}{9}{e}^{-5\text{/}3t},t=307.8$ seconds

**25.** A drug is administered to a patient every $24$ hours and is cleared at a rate proportional to the amount of drug left in the body, with proportionality constant $0.2.$ If the patient needs a baseline level of $5$ mg to be in the bloodstream at all times, how large should the dose be?

**26.** A $1000$-liter tank contains pure water and a solution of $0.2$ kg salt/L is pumped into the tank at a rate of $1$ L/min and is drained at the same rate. Solve for total amount of salt in the tank at time $t.$

**Solution.** $T(t)=200(1-{e}^{-t\text{/}1000})$

**27.** You boil water to make tea. When you pour the water into your teapot, the temperature is $100^\circ \text{C.}$ After $5$ minutes in your $15^\circ \text{C}$ room, the temperature of the tea is $85^\circ \text{C.}$ Solve the equation to determine the temperatures of the tea at time $t.$ How long must you wait until the tea is at a drinkable temperature $(72^\circ \text{C})?$

**28.** The human population (in thousands) of Nevada in $1950$ was roughly $160.$ If the carrying capacity is estimated at $10$ million individuals, and assuming a growth rate of $2\%$ per year, develop a logistic growth model and solve for the population in Nevada at any time (use $1950$ as time = 0). What population does your model predict for $2000?$ How close is your prediction to the true value of $1,998,257?$

**Solution.** $P(t)=\frac{1600000{e}^{0.02t}}{9840+160{e}^{0.02t}}$

**29.** Repeat the previous problem but use Gompertz growth model. Which is more accurate?

### Key Terms

- **integrating factor** — any function $f(x)$ that is multiplied on both sides of a differential equation to make the side involving the unknown function equal to the derivative of a product of two functions
- **linear** — description of a first-order differential equation that can be written in the form $a(x){y}^{\prime }+b(x)y=c(x)$
- **standard form** — the form of a first-order linear differential equation obtained by writing the differential equation in the form $y\prime +p(x)y=q(x)$

