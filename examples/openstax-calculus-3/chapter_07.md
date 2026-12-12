# Chapter 7. Second-Order Differential Equations

## 7.0. Introduction


![A motorcycle suspension system is an example of a damped spring-mass system. The spring absorbs bumps and keeps the tire in contact with the road. The shock absorber damps the motion so the motorcycle does not continue to bounce after going over each bump. (credit: nSeika, Flickr)](images/CNX_Calc_Figure_17_00_001.jpg)

We have already studied the basics of differential equations, including separable first-order equations. In this chapter, we go a little further and look at second-order equations, which are equations containing second derivatives of the dependent variable. The solution methods we examine are different from those discussed earlier, and the solutions tend to involve trigonometric functions as well as exponential functions. Here we concentrate primarily on second-order equations with constant coefficients.

Such equations have many practical applications. The operation of certain electrical circuits, known as resistor–inductor–capacitor (*RLC*) circuits, can be described by second-order differential equations with constant coefficients. These circuits are found in all kinds of modern electronic devices—from computers to smartphones to televisions. Such circuits can be used to select a range of frequencies from the entire radio wave spectrum, and they are commonly used for tuning AM/FM radios. We look at these circuits more closely in Applications.

Spring-mass systems, such as motorcycle shock absorbers, are a second common application of second-order differential equations. For motocross riders, the suspension systems on their motorcycles are very important. The off-road courses on which they ride often include jumps, and losing control of the motorcycle when landing could cost them the race. The movement of the shock absorber depends on the amount of damping in the system. In this chapter, we model forced and unforced spring-mass systems with varying amounts of damping.


## 7.1. Second-Order Linear Equations


**Learning Objectives.**

- Recognize homogeneous and nonhomogeneous linear differential equations.
- Determine the characteristic equation of a homogeneous linear equation.
- Use the roots of the characteristic equation to find the solution to a homogeneous linear equation.
- Solve initial-value and boundary-value problems involving linear differential equations.

When working with differential equations, usually the goal is to find a solution. In other words, we want to find a function (or functions) that satisfies the differential equation. The technique we use to find these solutions varies, depending on the form of the differential equation with which we are working. Second-order differential equations have several important characteristics that can help us determine which solution method to use. In this section, we examine some of these characteristics and the associated terminology.

### Homogeneous Linear Equations

Consider the second-order differential equation

$$x{y}^{\prime\prime }+2{x}^{2}{y}^{\prime }+5{x}^{3}y=0.$$

Notice that *y* and its derivatives appear in a relatively simple form. They are multiplied by functions of *x*, but are not raised to any powers themselves, nor are they multiplied together. As discussed in Introduction to Differential Equations, first-order equations with similar characteristics are said to be linear. The same is true of second-order equations. Also note that all the terms in this differential equation involve either *y* or one of its derivatives. There are no terms involving only functions of *x*. Equations like this, in which every term contains *y* or one of its derivatives, are called homogeneous.

Not all differential equations are homogeneous. Consider the differential equation

$$x{y}^{\prime\prime }+2{x}^{2}{y}^{\prime }+5{x}^{3}y={x}^{2}.$$

The ${x}^{2}$ term on the right side of the equal sign does not contain *y* or any of its derivatives. Therefore, this differential equation is nonhomogeneous.

> **Definition.** A second-order differential equation is linear if it can be written in the form
> $${a}_{2}(x){y}^{\prime\prime }+{a}_{1}(x){y}^{\prime }+{a}_{0}(x)y=r(x),$$
> where ${a}_{2}(x),$ ${a}_{1}(x),$ ${a}_{0}(x),$ and $r(x)$ are real-valued functions and ${a}_{2}(x)$ is not identically zero. If $r(x)\equiv 0$—in other words, if $r(x)=0$ for every value of *x*—the equation is said to be a *homogeneous linear equation*. If $r(x)\ne 0$ for some value of $x,$ the equation is said to be a *nonhomogeneous linear equation*.

> Visit this [website](http://www.openstax.org/l/20_Secondord) to study more about second-order linear differential equations.

In linear differential equations, $y$ and its derivatives can be raised only to the first power and they may not be multiplied by one another. Terms involving ${y}^{2}$ or $\sqrt{{y}^{\prime }}$ make the equation nonlinear. Functions of $y$ and its derivatives, such as $\sin  \;y$ or ${e}^{{y}^{\prime }},$ are similarly prohibited in linear differential equations.

Note that equations may not always be given in standard form (the form shown in the definition). It can be helpful to rewrite them in that form to decide whether they are linear, or whether a linear equation is homogeneous.

**Example 7.1.** *Classifying Second-Order Equations.* Classify each of the following equations as linear or nonlinear. If the equation is linear, determine further whether it is homogeneous or nonhomogeneous.

1. ${y}^{\prime\prime }+3{x}^{4}{y}^{\prime }+{x}^{2}{y}^{2}={x}^{3}$
2. $(\sin  \;x){y}^{\prime\prime }+(\cos  \;x){y}^{\prime }+3y=0$
3. $4{t}^{2}{x}^{\prime\prime }+3tx{x}^{\prime }+4x=0$
4. $5{y}^{\prime\prime }+y=4{x}^{5}$
5. $(\cos  \;x){y}^{\prime\prime }-\sin  \;{y}^{\prime }+(\sin  \;x)y-\cos  \;x=0$
6. $8t{y}^{\prime\prime }-6{t}^{2}{y}^{\prime }+4ty-3{t}^{2}=0$
7. $\sin  ({x}^{2}){y}^{\prime\prime }-(\cos  \;x){y}^{\prime }+{x}^{2}y={y}^{\prime }-3$
8. ${y}^{\prime\prime }+5x{y}^{\prime }-3y=\cos  \;y$

**Solution.** 1. This equation is nonlinear because of the ${y}^{2}$ term.
2. This equation is linear. There is no term involving a power or function of $y,$ and the coefficients are all functions of $x\text{.}$ The equation is already written in standard form, and $r(x)$ is identically zero, so the equation is homogeneous.
3. This equation is nonlinear. Note that, in this case, *x* is the dependent variable and *t* is the independent variable. The second term involves the product of $x$ and ${x}^{\prime },$ so the equation is nonlinear.
4. This equation is linear. Since $r(x)=4{x}^{5},$ the equation is nonhomogeneous.
5. This equation is nonlinear, because of the $\sin  \;{y}^{\prime }$ term.
6. This equation is linear. Rewriting it in standard form gives
  $$8{t}^{2}{y}^{\prime\prime }-6{t}^{2}{y}^{\prime }+4ty=3{t}^{2}.$$
  With the equation in standard form, we can see that $r(t)=3{t}^{2},$ so the equation is nonhomogeneous.
7. This equation looks like it’s linear, but we should rewrite it in standard form to be sure. We get
  $$\sin  ({x}^{2}){y}^{\prime\prime }-(\cos  \;x+1){y}^{\prime }+{x}^{2}y=-3.$$
  This equation is, indeed, linear. With $r(x)=-3,$ it is nonhomogeneous.
8. This equation is nonlinear because of the $\cos  \;y$ term.

> Visit this [website](http://www.openstax.org/l/20_Secondord2) that discusses second-order differential equations.

**Checkpoint 7.1.** Classify each of the following equations as linear or nonlinear. If the equation is linear, determine further whether it is homogeneous or nonhomogeneous.

1. ${({y}^{\prime\prime })}^{2}-{y}^{\prime }+8{x}^{3}y=0$
2. $(\sin  \;t){y}^{\prime\prime }+\cos  \;t-3t{y}^{\prime }=0$

**Solution.** 1. Nonlinear
2. Linear, nonhomogeneous

**Hint.** Write the equation in standard form if necessary. Check for powers or functions of $y$ and its derivatives.

Later in this section, we will see some techniques for solving specific types of differential equations. Before we get to that, however, let’s get a feel for how solutions to linear differential equations behave. In many cases, solving differential equations depends on making educated guesses about what the solution might look like. Knowing how various types of solutions behave will be helpful.

**Example 7.2.** *Verifying a Solution.* Consider the linear, homogeneous differential equation

$${x}^{2}{y}^{\prime\prime }-x{y}^{\prime }-3y=0.$$

Looking at this equation, notice that the coefficient functions are polynomials, with higher powers of $x$ associated with higher-order derivatives of $y\text{.}$ Show that $y={x}^{3}$ is a solution to this differential equation.

**Solution.** Let $y={x}^{3}.$ Then ${y}^{\prime }=3{x}^{2}$ and ${y}^{\prime\prime }=6x\text{.}$ Substituting into the differential equation, we see that

$$\begin{matrix}{x}^{2}{y}^{\prime\prime }-xy\prime -3y & ={x}^{2}(6x)-x(3{x}^{2})-3({x}^{3})\\ & =6{x}^{3}-3{x}^{3}-3{x}^{3}\\ & =0.\end{matrix}$$

**Checkpoint 7.2.** Show that $y=2{x}^{2}$ is a solution to the differential equation

$$\frac{1}{2}{x}^{2}{y}^{\prime\prime }-x{y}^{\prime }+y=0.$$

**Hint.** Calculate the derivatives and substitute them into the differential equation.

Although simply finding any solution to a differential equation is important, mathematicians and engineers often want to go beyond finding *one* solution to a differential equation to finding *all* solutions to a differential equation. In other words, we want to find a general solution**.** Just as with first-order differential equations, a general solution (or family of solutions) gives the entire set of solutions to a differential equation. An important difference between first-order and second-order equations is that, with second-order equations, we typically need to find two different solutions to the equation to find the general solution. If we find two solutions, then any linear combination of these solutions is also a solution. We state this fact as the following theorem.

> **Superposition Principle.** If ${y}_{1}(x)$ and ${y}_{2}(x)$ are solutions to a linear homogeneous differential equation, then the function
> $$y(x)={c}_{1}{y}_{1}(x)+{c}_{2}{y}_{2}(x),$$
> where ${c}_{1}$ and ${c}_{2}$ are constants, is also a solution.

The proof of this superposition principle theorem is left as an exercise.

**Example 7.3.** *Verifying the Superposition Principle.* Consider the differential equation

$${y}^{\prime\prime }-4{y}^{\prime }-5y=0.$$

Given that ${e}^{-x}$ and ${e}^{5x}$ are solutions to this differential equation, show that $4{e}^{-x}+{e}^{5x}$ is a solution.

**Solution.** We have

$$y(x)=4{e}^{-x}+{e}^{5x},\;\text{so}\;{y}^{\prime }(x)=-4{e}^{-x}+5{e}^{5x}\;\text{and}\;{y}^{\prime\prime }(x)=4{e}^{-x}+25{e}^{5x}.$$

Then

$$\begin{matrix}{y}^{\prime\prime }-4{y}^{\prime }-5y & =(4{e}^{-x}+25{e}^{5x})-4(-4{e}^{-x}+5{e}^{5x})-5(4{e}^{-x}+{e}^{5x})\\ & =4{e}^{-x}+25{e}^{5x}+16{e}^{-x}-20{e}^{5x}-20{e}^{-x}-5{e}^{5x}\\ & =0.\end{matrix}$$

Thus, $y(x)=4{e}^{-x}+{e}^{5x}$ is a solution.

**Checkpoint 7.3.** Consider the differential equation

$${y}^{\prime\prime }+5{y}^{\prime }+6y=0.$$

Given that ${e}^{-2x}$ and ${e}^{-3x}$ are solutions to this differential equation, show that $3{e}^{-2x}+6{e}^{-3x}$ is a solution.

**Hint.** Differentiate the function and substitute into the differential equation.

Unfortunately, to find the general solution to a second-order differential equation, it is not enough to find any two solutions and then combine them. Consider the differential equation

$${x}^{\prime\prime }+7{x}^{\prime }+12x=0.$$

Both ${e}^{-3t}$ and $2{e}^{-3t}$ are solutions (check this). However, $x(t)={c}_{1}{e}^{-3t}+{c}_{2}(2{e}^{-3t})$ is *not* the general solution. This expression does not account for all solutions to the differential equation. In particular, it fails to account for the function ${e}^{-4t},$ which is also a solution to the differential equation.

It turns out that to find the general solution to a second-order differential equation, we must find two linearly independent solutions. We define that terminology here.

> **Definition.** A set of functions ${f}_{1}(x),{f}_{2}(x\text{),}\dots \text{,}{f}_{n}(x)$ is said to be *linearly dependent* if there are constants ${c}_{1},{c}_{2}\text{,}\dots {c}_{n},$ not all zero, such that ${c}_{1}{f}_{1}(x)+{c}_{2}{f}_{2}(x)+\cdots +{c}_{n}{f}_{n}(x)=0$ for all *x* over the interval of interest. A set of functions that is not linearly dependent is said to be *linearly independent*.

In this chapter, we usually test sets of only two functions for linear independence, which allows us to simplify this definition. From a practical perspective, we see that two functions are linearly dependent if either one of them is identically zero or if they are constant multiples of each other.

First we show that if the functions meet the conditions given previously, then they are linearly dependent. If one of the functions is identically zero—say, ${f}_{2}(x)\equiv 0$—then choose ${c}_{1}=0$ and ${c}_{2}=1,$ and the condition for linear dependence is satisfied. If, on the other hand, neither ${f}_{1}(x)$ nor ${f}_{2}(x)$ is identically zero, but ${f}_{1}(x)=C{f}_{2}(x)$ for some constant $C,$ then choose ${c}_{1}=\frac{1}{C}$ and ${c}_{2}=-1,$ and again, the condition is satisfied.

Next, we show that if two functions are linearly dependent, then either one is identically zero or they are constant multiples of one another. Assume ${f}_{1}(x)$ and ${f}_{2}(x)$ are linearly independent. Then, there are constants, ${c}_{1}$ and ${c}_{2},$ not both zero, such that

$${c}_{1}{f}_{1}(x)+{c}_{2}{f}_{2}(x)=0$$

for all *x* over the interval of interest. Then,

$${c}_{1}{f}_{1}(x)=-{c}_{2}{f}_{2}(x).$$

Now, since we stated that ${c}_{1}$ and ${c}_{2}$ can’t both be zero, assume ${c}_{2}\ne 0.$ Then, there are two cases: either ${c}_{1}=0$ or ${c}_{1}\ne 0.$ If ${c}_{1}=0,$ then

$$\begin{matrix}0=-{c}_{2}{f}_{2}(x)\\0={f}_{2}(x),\end{matrix}$$

so one of the functions is identically zero. Now suppose ${c}_{1}\ne 0.$ Then,

$${f}_{1}(x)=(-\frac{{c}_{2}}{{c}_{1}}){f}_{2}(x)$$

and we see that the functions are constant multiples of one another.

> **Linear Dependence of Two Functions.** Two functions, ${f}_{1}(x)$ and ${f}_{2}(x),$ are said to be linearly dependent if either one of them is identically zero or if ${f}_{1}(x)=C{f}_{2}(x)$ for some constant *C* and for all *x* over the interval of interest. Functions that are not linearly dependent are said to be *linearly independent*.

**Example 7.4.** *Testing for Linear Dependence.* Determine whether the following pairs of functions are linearly dependent or linearly independent.

1. ${f}_{1}(x)={x}^{2},$ ${f}_{2}(x)=5{x}^{2}$
2. ${f}_{1}(x)=\sin  \;x,$ ${f}_{2}(x)=\cos  \;x$
3. ${f}_{1}(x)={e}^{3x},$ ${f}_{2}(x)={e}^{-3x}$
4. ${f}_{1}(x)=3x,$ ${f}_{2}(x)=3x+1$

**Solution.** 1. ${f}_{2}(x)=5{f}_{1}(x),$ so the functions are linearly dependent.
2. There is no constant *C* such that ${f}_{1}(x)=C{f}_{2}(x),$ so the functions are linearly independent.
3. There is no constant *C* such that ${f}_{1}(x)=C{f}_{2}(x),$ so the functions are linearly independent. Don’t get confused by the fact that the exponents are constant multiples of each other. With two exponential functions, unless the exponents are equal, the functions are linearly independent.
4. There is no constant *C* such that ${f}_{1}(x)=C{f}_{2}(x),$ so the functions are linearly independent.

**Checkpoint 7.4.** Determine whether the following pairs of functions are linearly dependent or linearly independent: ${f}_{1}(x)={e}^{x},$ ${f}_{2}(x)=3{e}^{3x}.$

**Solution.** Linearly independent

**Hint.** Are the functions constant multiples of one another?

If we are able to find two linearly independent solutions to a second-order differential equation, then we can combine them to find the general solution. This result is formally stated in the following theorem.

> **General Solution to a Homogeneous Equation.** If ${y}_{1}(x)$ and ${y}_{2}(x)$ are linearly independent solutions to a second-order, linear, homogeneous differential equation, then the general solution is given by
> $$y(x)={c}_{1}{y}_{1}(x)+{c}_{2}{y}_{2}(x),$$
> where ${c}_{1}$ and ${c}_{2}$ are constants.

When we say a family of functions is the general solution to a differential equation, we mean that (1) every expression of that form is a solution and (2) every solution to the differential equation can be written in that form, which makes this theorem extremely powerful. If we can find two linearly independent solutions to a differential equation, we have, effectively, found *all* solutions to the differential equation—quite a remarkable statement. The proof of this theorem is beyond the scope of this text.

**Example 7.5.** *Writing the General Solution.* If ${y}_{1}(t)={e}^{3t}$ and ${y}_{2}(t)={e}^{-3t}$ are solutions to ${y}^{\prime\prime }-9y=0,$ what is the general solution?

**Solution.** Note that ${y}_{1}$ and ${y}_{2}$ are not constant multiples of one another, so they are linearly independent. Then, the general solution to the differential equation is $y(t)={c}_{1}{e}^{3t}+{c}_{2}{e}^{-3t}.$

**Checkpoint 7.5.** If ${y}_{1}(x)={e}^{3x}$ and ${y}_{2}(x)=x{e}^{3x}$ are solutions to ${y}^{\prime\prime }-6{y}^{\prime }+9y=0,$ what is the general solution?

**Solution.** $y(x)={c}_{1}{e}^{3x}+{c}_{2}x{e}^{3x}$

**Hint.** Check for linear independence first.

### Second-Order Equations with Constant Coefficients

Now that we have a better feel for linear differential equations, we are going to concentrate on solving second-order equations of the form

$$a{y}^{\prime\prime }+b{y}^{\prime }+cy=0,$$

where $a,$ $b,$ and $c$ are constants.

Since all the coefficients are constants, the solutions are probably going to be functions with derivatives that are constant multiples of themselves. We need all the terms to cancel out, and if taking a derivative introduces a term that is not a constant multiple of the original function, it is difficult to see how that term cancels out. Exponential functions have derivatives that are constant multiples of the original function, so let’s see what happens when we try a solution of the form $y(x)={e}^{lambdax},$ where $lambda$ (the lowercase Greek letter lambda) is some constant.

If $y(x)={e}^{lambdax},$ then ${y}^{\prime }(x)=lambda{e}^{lambdax}$ and ${y}^{\prime\prime }={lambda}^{2}{e}^{lambdax}.$ Substituting these expressions into Section 7.1, we get

$$\begin{matrix}a{y}^{\prime\prime }+b{y}^{\prime }+cy & =a({lambda}^{2}{e}^{lambdax})+b(lambda{e}^{lambdax})+c{e}^{lambdax}\\ & ={e}^{lambdax}(a{lambda}^{2}+blambda+c).\end{matrix}$$

Since ${e}^{lambdax}$ is never zero, this expression can be equal to zero for all *x* only if

$$a{lambda}^{2}+blambda+c=0.$$

We call this the characteristic equation of the differential equation.

> **Definition.** The *characteristic equation* of the differential equation $a{y}^{\prime\prime }+b{y}^{\prime }+cy=0$ is $a{lambda}^{2}+blambda+c=0.$

The characteristic equation is very important in finding solutions to differential equations of this form. We can solve the characteristic equation either by factoring or by using the quadratic formula

$$lambda=\frac{-b\pm \sqrt{{b}^{2}-4ac}}{2a}.$$

This gives three cases. The characteristic equation has (1) distinct real roots; (2) a single, repeated real root; or (3) complex conjugate roots. We consider each of these cases separately.

#### Distinct Real Roots

If the characteristic equation has distinct real roots ${lambda}_{1}$ and ${lambda}_{2},$ then ${e}^{{lambda}_{1}x}$ and ${e}^{{lambda}_{2}x}$ are linearly independent solutions to Example 7.1, and the general solution is given by

$$y(x)={c}_{1}{e}^{{lambda}_{1}x}+{c}_{2}{e}^{{lambda}_{2}x},$$

where ${c}_{1}$ and ${c}_{2}$ are constants.

For example, the differential equation ${y}^{\prime\prime }+9{y}^{\prime }+14y=0$ has the associated characteristic equation ${lambda}^{2}+9lambda+14=0.$ This factors into $(lambda+2)(lambda+7)=0,$ which has roots ${lambda}_{1}=-2$ and ${lambda}_{2}=-7.$ Therefore, the general solution to this differential equation is

$$y(x)={c}_{1}{e}^{-2x}+{c}_{2}{e}^{-7x}.$$

#### Single Repeated Real Root

Things are a little more complicated if the characteristic equation has a repeated real root, $lambda\text{.}$ In this case, we know ${e}^{lambdax}$ is a solution to Section 7.1, but it is only one solution and we need two linearly independent solutions to determine the general solution. We might be tempted to try a function of the form $k{e}^{lambdax},$ where *k* is some constant, but it would not be linearly independent of ${e}^{lambdax}.$ Therefore, let’s try $x{e}^{lambdax}$ as the second solution. First, note that by the quadratic formula,

$$lambda=\frac{-b\pm \sqrt{{b}^{2}-4ac}}{2a}.$$

But, $lambda$ is a repeated root, so ${b}^{2}-4ac=0$ and $lambda=\frac{-b}{2a}.$ Thus, if $y=x{e}^{lambdax},$ we have

$${y}^{\prime }={e}^{lambdax}+lambdax{e}^{lambdax}\;\text{and}\;{y}^{\prime\prime }=2lambda{e}^{lambdax}+{lambda}^{2}x{e}^{lambdax}.$$

Substituting these expressions into Section 7.1, we see that

$$\begin{matrix}a{y}^{\prime\prime }+b{y}^{\prime }+cy & =a(2lambda{e}^{lambdax}+{lambda}^{2}x{e}^{lambdax})+b({e}^{lambdax}+lambdax{e}^{lambdax})+cx{e}^{lambdax}\\ & =x{e}^{lambdax}(a{lambda}^{2}+blambda+c)+{e}^{lambdax}(2alambda+b)\\ & =x{e}^{lambdax}(0)+{e}^{lambdax}(2a(\frac{-b}{2a})+b)\\ & =0+{e}^{lambdax}(0)\\ & =0.\end{matrix}$$

This shows that $x{e}^{lambdax}$ is a solution to Section 7.1. Since ${e}^{lambdax}$ and $x{e}^{lambdax}$ are linearly independent, when the characteristic equation has a repeated root $lambda,$ the general solution to Section 7.1 is given by

$$y(x)={c}_{1}{e}^{lambdax}+{c}_{2}x{e}^{lambdax},$$

where ${c}_{1}$ and ${c}_{2}$ are constants.

For example, the differential equation ${y}^{\prime\prime }+12{y}^{\prime }+36y=0$ has the associated characteristic equation ${lambda}^{2}+12lambda+36=0.$ This factors into ${(lambda+6)}^{2}=0,$ which has a repeated root $lambda=-6.$ Therefore, the general solution to this differential equation is

$$y(x)={c}_{1}{e}^{-6x}+{c}_{2}x{e}^{-6x}.$$

#### Complex Conjugate Roots

The third case we must consider is when ${b}^{2}-4ac<0.$ In this case, when we apply the quadratic formula, we are taking the square root of a negative number. We must use the imaginary number $i=\sqrt{-1}$ to find the roots, which take the form ${lambda}_{1}=alpha+betai$ and ${lambda}_{2}=alpha-betai\text{.}$ The complex number $alpha+betai$ is called the *conjugate* of $alpha-betai\text{.}$ Thus, we see that when ${b}^{2}-4ac<0,$ the roots of our characteristic equation are always complex conjugates.

This creates a little bit of a problem for us. If we follow the same process we used for distinct real roots—using the roots of the characteristic equation as the coefficients in the exponents of exponential functions—we get the functions ${e}^{(alpha+betai)x}$ and ${e}^{(alpha-betai)x}$ as our solutions. However, there are problems with this approach. First, these functions take on complex (imaginary) values, and a complete discussion of such functions is beyond the scope of this text. Second, even if we were comfortable with complex-value functions, in this course we do not address the idea of a derivative for such functions. So, if possible, we’d like to find two linearly independent *real-value* solutions to the differential equation. For purposes of this development, we are going to manipulate and differentiate the functions ${e}^{(alpha+betai)x}$ and ${e}^{(alpha-betai)x}$ as if they were real-value functions. For these particular functions, this approach is valid mathematically, but be aware that there are other instances when complex-value functions do not follow the same rules as real-value functions. Those of you interested in a more in-depth discussion of complex-value functions should consult a complex analysis text.

Based on the roots $alpha\pm betai$ of the characteristic equation, the functions ${e}^{(alpha+betai)x}$ and ${e}^{(alpha-betai)x}$ are linearly independent solutions to the differential equation. and the general solution is given by

$$y(x)={c}_{1}{e}^{(alpha+betai)x}+{c}_{2}{e}^{(alpha-betai)x}.$$

Using some smart choices for ${c}_{1}$ and ${c}_{2},$ and a little bit of algebraic manipulation, we can find two linearly independent, real-value solutions to Section 7.1 and express our general solution in those terms.

We encountered exponential functions with complex exponents earlier. One of the key tools we used to express these exponential functions in terms of sines and cosines was Euler’s formula, which tells us that

$${e}^{itheta}=\cos  \;theta+i\;\sin  \;theta$$

for all real numbers $theta\text{.}$

Going back to the general solution, we have

$$\begin{matrix}y(x) & ={c}_{1}{e}^{(alpha+betai)x}+{c}_{2}{e}^{(alpha-betai)x}\\ & ={c}_{1}{e}^{alphax}{e}^{betaix}+{c}_{2}{e}^{alphax}{e}^{-betaix}\\ & ={e}^{alphax}({c}_{1}{e}^{betaix}+{c}_{2}{e}^{-betaix}).\end{matrix}$$

Applying Euler’s formula together with the identities $\cos  (-x)=\cos  \;x$ and $\sin  (-x)=-\sin  \;x,$ we get

$$\begin{matrix}y(x) & ={e}^{alphax}[{c}_{1}(\cos  \;betax+i\;\sin  \;betax)+{c}_{2}(\cos  (-betax)+i\;\sin  (-betax))]\\ & ={e}^{alphax}[({c}_{1}+{c}_{2})\cos  \;betax+({c}_{1}-{c}_{2})i\;\sin  \;betax].\end{matrix}$$

Now, if we choose ${c}_{1}={c}_{2}=\frac{1}{2},$ the second term is zero and we get

$$y(x)={e}^{alphax}\cos  \;betax$$

as a real-value solution to Section 7.1. Similarly, if we choose ${c}_{1}=-\frac{i}{2}$ and ${c}_{2}=\frac{i}{2},$ the first term is zero and we get

$$y(x)={e}^{alphax}\sin  \;betax$$

as a second, linearly independent, real-value solution to Section 7.1.

Based on this, we see that if the characteristic equation has complex conjugate roots $alpha\pm betai,$ then the general solution to Section 7.1 is given by

$$\begin{matrix}y(x) & ={c}_{1}{e}^{alphax}\cos  \;betax+{c}_{2}{e}^{alphax}\sin  \;betax\\ & ={e}^{alphax}({c}_{1}\cos  \;betax+{c}_{2}\sin  \;betax),\end{matrix}$$

where ${c}_{1}$ and ${c}_{2}$ are constants.

For example, the differential equation ${y}^{\prime\prime }-2{y}^{\prime }+5y=0$ has the associated characteristic equation ${lambda}^{2}-2lambda+5=0.$ By the quadratic formula, the roots of the characteristic equation are $1\pm 2i\text{.}$ Therefore, the general solution to this differential equation is

$$y(x)={e}^{x}({c}_{1}\cos  \;2x+{c}_{2}\sin  \;2x).$$

#### Summary of Results

We can solve second-order, linear, homogeneous differential equations with constant coefficients by finding the roots of the associated characteristic equation. The form of the general solution varies, depending on whether the characteristic equation has distinct, real roots; a single, repeated real root; or complex conjugate roots. The three cases are summarized in Section 7.1.

|  |  |
|---|---|
| ${lambda}_{1}$ ${lambda}_{2}$ | $y(x)={c}_{1}{e}^{{lambda}_{1}x}+{c}_{2}{e}^{{lambda}_{2}x}$ |
| $lambda$ | $y(x)={c}_{1}{e}^{lambdax}+{c}_{2}x{e}^{lambdax}$ |
| $alpha\pm betai$ | $y(x)={e}^{alphax}({c}_{1}\cos  \;betax+{c}_{2}\sin  \;betax)$ |

> **Using the Characteristic Equation to Solve Second-Order Differential Equations with Constant Coefficients.**
> 1. Write the differential equation in the form $a{y}^{\prime\prime }+b{y}^{\prime }+cy=0.$
> 2. Find the corresponding characteristic equation $a{lambda}^{2}+blambda+c=0.$
> 3. Either factor the characteristic equation or use the quadratic formula to find the roots.
> 4. Determine the form of the general solution based on whether the characteristic equation has distinct, real roots; a single, repeated real root; or complex conjugate roots.

**Example 7.6.** *Solving Second-Order Equations with Constant Coefficients.* Find the general solution to the following differential equations. Give your answers as functions of *x*.

1. ${y}^{\prime\prime }+3{y}^{\prime }-4y=0$
2. ${y}^{\prime\prime }+6{y}^{\prime }+13y=0$
3. ${y}^{\prime\prime }+2{y}^{\prime }+y=0$
4. ${y}^{\prime\prime }-5{y}^{\prime }=0$
5. ${y}^{\prime\prime }-16y=0$
6. ${y}^{\prime\prime }+16y=0$

**Solution.** Note that all these equations are already given in standard form (step 1).

1. The characteristic equation is ${lambda}^{2}+3lambda-4=0$ (step 2). This factors into $(lambda+4)(lambda-1)=0,$ so the roots of the characteristic equation are ${lambda}_{1}=-4$ and ${lambda}_{2}=1$ (step 3). Then the general solution to the differential equation is
  $$y(x)={c}_{1}{e}^{-4x}+{c}_{2}{e}^{x}\;\text{(step 4)}\text{.}$$
2. The characteristic equation is ${lambda}^{2}+6lambda+13=0$ (step 2). Applying the quadratic formula, we see this equation has complex conjugate roots $-3\pm 2i$ (step 3). Then the general solution to the differential equation is
  $$y(t)={e}^{-3t}({c}_{1}\cos  \;2t+{c}_{2}\sin  \;2t)\;\text{(step 4)}\text{.}$$
3. The characteristic equation is ${lambda}^{2}+2lambda+1=0$ (step 2). This factors into ${(lambda+1)}^{2}=0,$ so the characteristic equation has a repeated real root $lambda=-1$ (step 3). Then the general solution to the differential equation is
  $$y(t)={c}_{1}{e}^{-t}+{c}_{2}t{e}^{-t}\;\text{(step 4).}$$
4. The characteristic equation is ${lambda}^{2}-5lambda$ (step 2). This factors into $lambda(lambda-5)=0,$ so the roots of the characteristic equation are ${lambda}_{1}=0$ and ${lambda}_{2}=5$ (step 3). Note that ${e}^{0x}={e}^{0}=1,$ so our first solution is just a constant. Then the general solution to the differential equation is
  $$y(x)={c}_{1}+{c}_{2}{e}^{5x}\;\text{(step 4)}\text{.}$$
5. The characteristic equation is ${lambda}^{2}-16=0$ (step 2). This factors into $(lambda+4)(lambda-4)=0,$ so the roots of the characteristic equation are ${lambda}_{1}=4$ and ${lambda}_{2}=-4$ (step 3). Then the general solution to the differential equation is
  $$y(x)={c}_{1}{e}^{4x}+{c}_{2}{e}^{-4x}\;\text{(step 4)}\text{.}$$
6. The characteristic equation is ${lambda}^{2}+16=0$ (step 2). This has complex conjugate roots $\pm 4i$ (step 3). Note that ${e}^{0x}={e}^{0}=1,$ so the exponential term in our solution is just a constant. Then the general solution to the differential equation is
  $$y(t)={c}_{1}\cos  \;4t+{c}_{2}\sin  \;4t\;\text{(step 4)}\text{.}$$

**Checkpoint 7.6.** Find the general solution to the following differential equations:

1. ${y}^{\prime\prime }-2{y}^{\prime }+10y=0$
2. ${y}^{\prime\prime }+14{y}^{\prime }+49y=0$

**Solution.** 1. $y(x)={e}^{x}({c}_{1}\cos  \;3x+{c}_{2}\sin  \;3x)$
2. $y(x)={c}_{1}{e}^{-7x}+{c}_{2}x{e}^{-7x}$

**Hint.** Find the roots of the characteristic equation.

### Initial-Value Problems and Boundary-Value Problems

So far, we have been finding general solutions to differential equations. However, differential equations are often used to describe physical systems, and the person studying that physical system usually knows something about the state of that system at one or more points in time. For example, if a constant-coefficient differential equation is representing how far a motorcycle shock absorber is compressed, we might know that the rider is sitting still on his motorcycle at the start of a race, time $t={t}_{0}.$ This means the system is at equilibrium, so $y({t}_{0})=0,$ and the compression of the shock absorber is not changing, so ${y}^{\prime }({t}_{0})=0.$ With these two initial conditions and the general solution to the differential equation, we can find the *specific* solution to the differential equation that satisfies both initial conditions. This process is known as *solving an initial-value problem*. (Recall that we discussed initial-value problems in Introduction to Differential Equations.) Note that second-order equations have two arbitrary constants in the general solution, and therefore we require two initial conditions to find the solution to the initial-value problem.

Sometimes we know the condition of the system at two different times. For example, we might know $y({t}_{0})={y}_{0}$ and $y({t}_{1})={y}_{1}.$ These conditions are called *boundary conditions*, and finding the solution to the differential equation that satisfies the boundary conditions is called solving a *boundary-value problem*.

Mathematicians, scientists, and engineers are interested in understanding the conditions under which an initial-value problem or a boundary-value problem has a unique solution. Although a complete treatment of this topic is beyond the scope of this text, it is useful to know that, within the context of constant-coefficient, second-order equations, initial-value problems are guaranteed to have a unique solution as long as two initial conditions are provided. Boundary-value problems, however, are not as well behaved. Even when two boundary conditions are known, we may encounter boundary-value problems with unique solutions, many solutions, or no solution at all.

**Example 7.7.** *Solving an Initial-Value Problem.* Solve the following initial-value problem: ${y}^{\prime\prime }+3{y}^{\prime }-4y=0,$ $y(0)=1,$ ${y}^{\prime }(0)=-9.$

**Solution.** We already solved this differential equation in Example 7.6a. and found the general solution to be

$$y(x)={c}_{1}{e}^{-4x}+{c}_{2}{e}^{x}.$$

Then

$${y}^{\prime }(x)=-4{c}_{1}{e}^{-4x}+{c}_{2}{e}^{x}.$$

When $x=0,$ we have $y(0)={c}_{1}+{c}_{2}$ and ${y}^{\prime }(0)=-4{c}_{1}+{c}_{2}.$ Applying the initial conditions, we have

$$\begin{matrix}{c}_{1}+{c}_{2} & = & 1\\-4{c}_{1}+{c}_{2} & = & -9.\end{matrix}$$

Then ${c}_{1}=1-{c}_{2}.$ Substituting this expression into the second equation, we see that

$$\begin{matrix}-4(1-{c}_{2})+{c}_{2} & = & -9\\-4+4{c}_{2}+{c}_{2} & = & -9\\5{c}_{2} & = & -5\\{c}_{2} & = & -1.\end{matrix}$$

So, ${c}_{1}=2$ and the solution to the initial-value problem is

$$y(x)=2{e}^{-4x}-{e}^{x}.$$

**Checkpoint 7.7.** Solve the initial-value problem ${y}^{\prime\prime }-3{y}^{\prime }-10y=0,$ $y(0)=0,$ ${y}^{\prime }(0)=7.$

**Solution.** $y(x)=-{e}^{-2x}+{e}^{5x}$

**Hint.** Use the initial conditions to determine values for ${c}_{1}$ and ${c}_{2}.$

**Example 7.8.** *Solving an Initial-Value Problem and Graphing the Solution.* Solve the following initial-value problem and graph the solution:

$${y}^{\prime\prime }+6{y}^{\prime }+13y=0,\;y(0)=0,\;{y}^{\prime }(0)=2$$

**Solution.** We already solved this differential equation in Example 7.6b. and found the general solution to be

$$y(x)={e}^{-3x}({c}_{1}\cos  \;2x+{c}_{2}\sin  \;2x).$$

Then

$${y}^{\prime }(x)={e}^{-3x}(-2{c}_{1}\sin  \;2x+2{c}_{2}\cos  \;2x)-3{e}^{-3x}({c}_{1}\cos  \;2x+{c}_{2}\sin  \;2x).$$

When $x=0,$ we have $y(0)={c}_{1}$ and ${y}^{\prime }(0)=2{c}_{2}-3{c}_{1}.$ Applying the initial conditions, we obtain

$$\begin{matrix}{c}_{1} & = & 0\\-3{c}_{1}+2{c}_{2} & = & 2.\end{matrix}$$

Therefore, ${c}_{1}=0,$ ${c}_{2}=1,$ and the solution to the initial value problem is shown in the following graph.

$$y={e}^{-3x}\sin  \;2x\text{.}$$

![This figure is a graph of the function y = e^−3x sin 2x. The x axis is scaled in increments of tenths. The y axis is scaled in increments of even tenths. The curve passes through the origin and has a horizontal asymptote of the positive x axis.](images/CNX_Calc_Figure_17_01_001.jpg)

**Checkpoint 7.8.** Solve the following initial-value problem and graph the solution: ${y}^{\prime\prime }-2{y}^{\prime }+10y=0,y(0)=2,{y}^{\prime }(0)=-1$

**Solution.** $y(x)={e}^{x}(2\;\cos  \;3x-\sin  \;3x)$

![This figure is the graph of y(x) = e^x(2 cos 3x − sin 3x) It has the positive x axis scaled in increments of even tenths. The y axis is scaled in increments of twenty. The graph itself starts at the origin. Its amplitude increases as x increases.](images/CNX_Calc_Figure_17_01_002.jpg)

**Hint.** Use the initial conditions to determine values for ${c}_{1}$ and ${c}_{2}.$

**Example 7.9.** *Initial-Value Problem Representing a Spring-Mass System.* The following initial-value problem models the position of an object with mass attached to a spring. Spring-mass systems are examined in detail in Applications. The solution to the differential equation gives the position of the mass with respect to a neutral (equilibrium) position (in meters) at any given time. (Note that for spring-mass systems of this type, it is customary to define the downward direction as positive.)

$${y}^{\prime\prime }+2{y}^{\prime }+y=0,y(0)=1,{y}^{\prime }(0)=0$$

Solve the initial-value problem and graph the solution. What is the position of the mass at time $t=2$ sec? How fast is the mass moving at time $t=1$ sec? In what direction?

**Solution.** In Example 7.6c. we found the general solution to this differential equation to be

$$y(t)={c}_{1}{e}^{-t}+{c}_{2}t{e}^{-t}.$$

Then

$${y}^{\prime }(t)=-{c}_{1}{e}^{-t}+{c}_{2}(-t{e}^{-t}+{e}^{-t}).$$

When $t=0,$ we have $y(0)={c}_{1}$ and ${y}^{\prime }(0)=-{c}_{1}+{c}_{2}.$ Applying the initial conditions, we obtain

$$\begin{matrix}{c}_{1} & = & 1\\{-c}_{1}+{c}_{2} & = & 0.\end{matrix}$$

Thus, ${c}_{1}=1,$ ${c}_{2}=1,$ and the solution to the initial value problem is

$$y(t)={e}^{-t}+t{e}^{-t}.$$

This solution is represented in the following graph. At time $t=2,$ the mass is at position $y(2)={e}^{-2}+2{e}^{-2}=3{e}^{-2}\approx 0.406$ m below equilibrium.

![This figure is the graph of y(t) = e^−t + te^−t. The horizontal axis is labeled with t and is scaled in increments of even tenths. The y axis is scaled in increments of 0.5. The graph passes through positive one and decreases with a horizontal asymptote of the positive t axis.](images/CNX_Calc_Figure_17_01_003.jpg)

To calculate the velocity at time $t=1,$ we need to find the derivative. We have $y(t)={e}^{-t}+t{e}^{-t},$ so

$${y}^{\prime }(t)=-{e}^{-t}+{e}^{-t}-t{e}^{-t}=-t{e}^{-t}.$$

Then ${y}^{\prime }(1)=-{e}^{-1}\approx -0.3679.$ At time $t=1,$ the mass is moving upward at 0.3679 m/sec.

**Checkpoint 7.9.** Suppose the following initial-value problem models the position (in feet) of a mass in a spring-mass system at any given time. Solve the initial-value problem and graph the solution. What is the position of the mass at time $t=0.3$ sec? How fast is it moving at time $t=0.1$ sec? In what direction?

$${y}^{\prime\prime }+14{y}^{\prime }+49y=0,y(0)=0,{y}^{\prime }(0)=1$$

**Solution.** $y(t)=t{e}^{-7t}$

![This figure is the graph of y(t) = te^−7t. The horizontal axis is labeled with t and is scaled in increments of tenths. The y axis is scaled in increments of 0.5. The graph passes through the origin and has a horizontal asymptote of the positive t axis.](images/CNX_Calc_Figure_17_01_004.jpg)

At time $t=0.3,$ $y(0.3)=0.3{e}^{(-7*0.3)}=0.3{e}^{-2.1}\approx 0.0367.$ The mass is 0.0367 ft below equilibrium. At time $t=0.1,$ ${y}^{\prime }(0.1)=0.3{e}^{-0.7}\approx 0.1490.$ The mass is moving downward at a speed of 0.1490 ft/sec.

**Hint.** Use the initial conditions to determine values for ${c}_{1}$ and ${c}_{2}.$

**Example 7.10.** *Solving a Boundary-Value Problem.* In Example 7.6f. we solved the differential equation ${y}^{\prime\prime }+16y=0$ and found the general solution to be $y(t)={c}_{1}\cos  \;4t+{c}_{2}\sin  \;4t\text{.}$ If possible, solve the boundary-value problem if the boundary conditions are the following:

1. $y(0)=0,$ $y(\frac{pi}{4})=0$
2. $y(0)=1,$ $y(\frac{pi}{8})=0$
3. $y(\frac{pi}{8})=0,$ $y(\frac{3pi}{8})=2$

**Solution.** We have

$$y(t)={c}_{1}\cos  \;4t+{c}_{2}\sin  \;4t\text{.}$$

1. Applying the first boundary condition given here, we get $y(0)={c}_{1}=0.$ So the solution is of the form $y(t)={c}_{2}\sin  \;4t\text{.}$ When we apply the second boundary condition, though, we get $y(\frac{pi}{4})={c}_{2}\sin  \;(4(\frac{pi}{4}))={c}_{2}\sin  \;pi=0$ for all values of ${c}_{2}.$ The boundary conditions are not sufficient to determine a value for ${c}_{2},$ so this boundary-value problem has infinitely many solutions. Thus, $y(t)={c}_{2}\sin  \;4t$ is a solution for any value of ${c}_{2}.$
2. Applying the first boundary condition given here, we get $y(0)={c}_{1}=1.$ Applying the second boundary condition gives $y(\frac{pi}{8})={c}_{2}=0,$ so ${c}_{2}=0.$ In this case, we have a unique solution: $y(t)=\cos  \;4t\text{.}$
3. Applying the first boundary condition given here, we get $y(\frac{pi}{8})={c}_{2}=0.$ However, applying the second boundary condition gives $y(\frac{3pi}{8})=-{c}_{2}=2,$ so ${c}_{2}=-2.$ We cannot have ${c}_{2}=0=-2,$ so this boundary value problem has no solution.

### Key Concepts

- Second-order differential equations can be classified as linear or nonlinear, homogeneous or nonhomogeneous.
- To find a general solution for a homogeneous second-order differential equation, we must find two linearly independent solutions. If ${y}_{1}(x)$ and ${y}_{2}(x)$ are linearly independent solutions to a second-order, linear, homogeneous differential equation, then the general solution is given by
  $$y(x)={c}_{1}{y}_{1}(x)+{c}_{2}{y}_{2}(x).$$
- To solve homogeneous second-order differential equations with constant coefficients, find the roots of the characteristic equation. The form of the general solution varies depending on whether the characteristic equation has distinct, real roots; a single, repeated real root; or complex conjugate roots.
- Initial conditions or boundary conditions can then be used to find the specific solution to a differential equation that satisfies those conditions, except when there is no solution or infinitely many solutions.

### Key Equations

|  |  |
|---|---|
| **Linear second-order differential equation** | ${a}_{2}(x){y}^{\prime\prime }+{a}_{1}(x){y}^{\prime }+{a}_{0}(x)y=r(x)$ |
| **Second-order equation with constant coefficients** | $a{y}^{\prime\prime }+b{y}^{\prime }+cy=0$ |

### Exercises

Classify each of the following equations as linear or nonlinear. If the equation is linear, determine whether it is homogeneous or nonhomogeneous.

**1.** ${x}^{3}{y}^{\prime\prime }+(x-1){y}^{\prime }-8y=0$

**Solution.** linear, homogenous

**2.** $(1+{y}^{2}){y}^{\prime\prime }+x{y}^{\prime }-3y=\cos  \;x$

**3.** $x{y}^{\prime\prime }+{e}^{y}{y}^{\prime }=x$

**Solution.** nonlinear

**4.** ${y}^{\prime\prime }+\frac{4}{x}{y}^{\prime }-8xy=5{x}^{2}+1$

**5.** ${y}^{\prime\prime }+(\sin  \;x){y}^{\prime }-xy=4y$

**Solution.** linear, homogeneous

**6.** ${y}^{\prime\prime }+(\frac{x+3}{y}){y}^{\prime }=0$

For each of the following problems, verify that the given function is a solution to the differential equation. Use a graphing utility to graph the particular solutions for several values of *c*₁ and *c*₂. What do the solutions have in common?

**7.** **[T]**${y}^{\prime\prime }+2{y}^{\prime }-3y=0;$ $y(x)={c}_{1}{e}^{x}+{c}_{2}{e}^{-3x}$

**8.** **[T]**${x}^{2}{y}^{\prime\prime }-2y-3{x}^{2}+1=0;$ $y(x)={c}_{1}{x}^{2}+{c}_{2}{x}^{-1}+{x}^{2}\ln  \;(x)+\frac{1}{2}$

**9.** **[T]**${y}^{\prime\prime }+14{y}^{\prime }+49y=0;$ $y(x)={c}_{1}{e}^{-7x}+{c}_{2}x{e}^{-7x}$

**10.** **[T]**$6{y}^{\prime\prime }-49{y}^{\prime }+8y=0;$ $y(x)={c}_{1}{e}^{x\text{/}6}+{c}_{2}{e}^{8x}$

Find the general solution to the linear differential equation.

**11.** ${y}^{\prime\prime }-3{y}^{\prime }-10y=0$

**Solution.** $y={c}_{1}{e}^{5x}+{c}_{2}{e}^{-2x}$

**12.** ${y}^{\prime\prime }-7{y}^{\prime }+12y=0$

**13.** ${y}^{\prime\prime }+4{y}^{\prime }+4y=0$

**Solution.** $y={c}_{1}{e}^{-2x}+{c}_{2}x{e}^{-2x}$

**14.** $4{y}^{\prime\prime }-12{y}^{\prime }+9y=0$

**15.** $2{y}^{\prime\prime }-3{y}^{\prime }-5y=0$

**Solution.** $y={c}_{1}{e}^{5x\text{/}2}+{c}_{2}{e}^{-x}$

**16.** $3{y}^{\prime\prime }-14{y}^{\prime }+8y=0$

**17.** ${y}^{\prime\prime }+{y}^{\prime }+y=0$

**Solution.** $y={e}^{-x\text{/}2}({c}_{1}\cos  \;\frac{\sqrt{3}x}{2}+{c}_{2}\sin  \;\frac{\sqrt{3}x}{2})$

**18.** $5{y}^{\prime\prime }+2{y}^{\prime }+4y=0$

**19.** ${y}^{\prime\prime }-121y=0$

**Solution.** $y={c}_{1}{e}^{-11x}+{c}_{2}{e}^{11x}$

**20.** $8{y}^{\prime\prime }+14{y}^{\prime }-15y=0$

**21.** ${y}^{\prime\prime }+81y=0$

**Solution.** $y={c}_{1}\cos  \;9x+{c}_{2}\sin  \;9x$

**22.** ${y}^{\prime\prime }-{y}^{\prime }+11y=0$

**23.** $2{y}^{\prime\prime }=0$

**Solution.** $y={c}_{1}+{c}_{2}x$

**24.** ${y}^{\prime\prime }-6{y}^{\prime }+9y=0$

**25.** $3{y}^{\prime\prime }-2{y}^{\prime }-7y=0$

**Solution.** $y={c}_{1}{e}^{((1+\sqrt{22})\text{/}3)x}+{c}_{2}{e}^{((1-\sqrt{22})\text{/}3)x}$

**26.** $4{y}^{\prime\prime }-10{y}^{\prime }=0$

**27.** $36\frac{{d}^{2}y}{d{x}^{2}}+12\frac{dy}{dx}+y=0$

**Solution.** $y={c}_{1}{e}^{-x\text{/}6}+{c}_{2}x{e}^{-x\text{/}6}$

**28.** $25\frac{{d}^{2}y}{d{x}^{2}}-80\frac{dy}{dx}+64y=0$

**29.** $\frac{{d}^{2}y}{d{x}^{2}}-9\frac{dy}{dx}=0$

**Solution.** $y={c}_{1}+{c}_{2}{e}^{9x}$

**30.** $4\frac{{d}^{2}y}{d{x}^{2}}+8y=0$

Solve the initial-value problem.

**31.** ${y}^{\prime\prime }+5{y}^{\prime }+6y=0,\;y(0)=0,\;\;{y}^{\prime }(0)=-2$

**Solution.** $y=-2{e}^{-2x}+2{e}^{-3x}$

**32.** ${y}^{\prime\prime }+2{y}^{\prime }-8y=0,\;y(0)=5,\;\;{y}^{\prime }(0)=4$

**33.** ${y}^{\prime\prime }+4y=0,\;y(0)=3,\;\;{y}^{\prime }(0)=10$

**Solution.** $y=3\;\cos  \;(2x)+5\;\sin  \;(2x)$

**34.** ${y}^{\prime\prime }-18{y}^{\prime }+81y=0,\;y(0)=1,\;\;{y}^{\prime }(0)=5$

**35.** ${y}^{\prime\prime }-{y}^{\prime }-30y=0,\;y(0)=1,\;\;{y}^{\prime }(0)=-16$

**Solution.** $y=-{e}^{6x}+2{e}^{-5x}$

**36.** $4{y}^{\prime\prime }+4{y}^{\prime }-8y=0,\;y(0)=2,\;\;{y}^{\prime }(0)=1$

**37.** $25{y}^{\prime\prime }+10{y}^{\prime }+y=0,\;y(0)=2,\;\;{y}^{\prime }(0)=1$

**Solution.** $y=2{e}^{-x\text{/}5}+\frac{7}{5}x{e}^{-x\text{/}5}$

**38.** ${y}^{\prime\prime }+y=0,\;y(pi)=1,\;\;{y}^{\prime }(pi)=-5$

Solve the boundary-value problem, if possible.

**39.** ${y}^{\prime\prime }+{y}^{\prime }-42y=0,\;y(0)=0,\;\;y(1)=2$

**Solution.** $y=(\frac{2}{{e}^{6}-{e}^{-7}}){e}^{6x}-(\frac{2}{{e}^{6}-{e}^{-7}}){e}^{-7x}$

**40.** $9{y}^{\prime\prime }+y=0,\;y(\frac{3pi}{2})=6,\;\;y(0)=-8$

**41.** ${y}^{\prime\prime }+10{y}^{\prime }+34y=0,\;y(0)=6,\;\;y(pi)=2$

**Solution.** No solutions exist.

**42.** ${y}^{\prime\prime }+7{y}^{\prime }-60y=0,\;y(0)=4,\;\;y(2)=0$

**43.** ${y}^{\prime\prime }-4{y}^{\prime }+4y=0,\;y(0)=2,\;\;y(1)=-1$

**Solution.** $y=2{e}^{2x}-\frac{2{e}^{2}+1}{{e}^{2}}x{e}^{2x}$

**44.** ${y}^{\prime\prime }-5{y}^{\prime }=0,\;y(0)=3,\;\;y(-1)=2$

**45.** ${y}^{\prime\prime }+9y=0,\;y(0)=4,\;\;y(\frac{pi}{3})=-4$

**Solution.** $y=4\;\cos  \;3x+{c}_{2}\sin  \;3x,\;\text{infinitely many solutions}$

**46.** $4{y}^{\prime\prime }+25y=0,\;y(0)=2,\;\;y(2pi)=-2$

**47.** Find a differential equation with a general solution that is $y={c}_{1}{e}^{x\text{/}5}+{c}_{2}{e}^{-4x}.$

**Solution.** $5{y}^{\prime\prime }+19{y}^{\prime }-4y=0$

**48.** Find a differential equation with a general solution that is $y={c}_{1}{e}^{x}+{c}_{2}{e}^{-4x\text{/}3}.$

For each of the following differential equations:

1. Solve the initial value problem.
2. **[T]** Use a graphing utility to graph the particular solution.

**49.** ${y}^{\prime\prime }+64y=0;\;y(0)=3,\;{y}^{\prime }(0)=-24$

**Solution.** a. $y=3\;\cos  (8x)$ b.

![This figure is a periodic graph. It has an amplitude of 3.5. Both the x and y axes are scaled in increments of 1.](images/CNX_Calc_Figure_17_01_201.jpg)

**50.** ${y}^{\prime\prime }-2{y}^{\prime }+10y=0\;y(0)=1,\;{y}^{\prime }(0)=13$

**51.** ${y}^{\prime\prime }+5{y}^{\prime }+15y=0\;y(0)=-2,\;{y}^{\prime }(0)=7$

**Solution.** a. $y={e}^{(-5\text{/}2)x}[-2\;\cos  \;(\frac{\sqrt{35}}{2}x)+\frac{4\sqrt{35}}{35}\;\sin  \;(\frac{\sqrt{35}}{2}x)]$ b.

![This figure is a graph of an oscillating function. The amplitude of the graph is decreasing as x increases.](images/CNX_Calc_Figure_17_01_203.jpg)

**52.** (Principle of superposition) Prove that if ${y}_{1}(x)$ and ${y}_{2}(x)$ are solutions to a linear homogeneous differential equation, ${y}^{\prime\prime }+p(x){y}^{\prime }+q(x)y=0,$ then the function $y(x)={c}_{1}{y}_{1}(x)+{c}_{2}{y}_{2}(x),$ where ${c}_{1}$ and ${c}_{2}$ are constants, is also a solution.

**53.** Prove that if *a, b,* and *c* are positive constants, then all solutions to the second-order linear differential equation $a{y}^{\prime\prime }+b{y}^{\prime }+cy=0$ approach zero as $x\to \infty \text{.}$ (*Hint:* Consider three cases: two distinct roots, repeated real roots, and complex conjugate roots.)

### Key Terms

- **boundary conditions** — the conditions that give the state of a system at different times, such as the position of a spring-mass system at two different times
- **boundary-value problem** — a differential equation with associated boundary conditions
- **characteristic equation** — the equation $a{lambda}^{2}+blambda+c=0$ for the differential equation $a{y}^{\prime\prime }+b{y}^{\prime }+cy=0$
- **homogeneous linear equation** — a second-order differential equation that can be written in the form ${a}_{2}(x){y}^{\prime\prime }+{a}_{1}(x){y}^{\prime }+{a}_{0}(x)y=r(x),$ but $r(x)=0$ for every value of $x$
- **nonhomogeneous linear equation** — a second-order differential equation that can be written in the form ${a}_{2}(x){y}^{\prime\prime }+{a}_{1}(x){y}^{\prime }+{a}_{0}(x)y=r(x),$ but $r(x)\ne 0$ for some value of $x$
- **linearly dependent** — a set of functions ${f}_{1}(x),{f}_{2}(x)\text{,}\dots \text{,}{f}_{n}(x)$ for which there are constants ${c}_{1},{c}_{2}\text{,}\dots {c}_{n},$ not all zero, such that ${c}_{1}{f}_{1}(x)+{c}_{2}{f}_{2}(x)+\cdots +{c}_{n}{f}_{n}(x)=0$ for all *x* in the interval of interest
- **linearly independent** — a set of functions ${f}_{1}(x),{f}_{2}(x)\text{,}\dots \text{,}{f}_{n}(x)$ for which there are no constants ${c}_{1},{c}_{2}\text{,}\dots {c}_{n},$ such that ${c}_{1}{f}_{1}(x)+{c}_{2}{f}_{2}(x)+\cdots +{c}_{n}{f}_{n}(x)=0$ for all *x* in the interval of interest


## 7.2. Nonhomogeneous Linear Equations


**Learning Objectives.**

- Write the general solution to a nonhomogeneous differential equation.
- Solve a nonhomogeneous differential equation by the method of undetermined coefficients.
- Solve a nonhomogeneous differential equation by the method of variation of parameters.

In this section, we examine how to solve nonhomogeneous differential equations. The terminology and methods are different from those we used for homogeneous equations, so let’s start by defining some new terms.

### General Solution to a Nonhomogeneous Linear Equation

Consider the nonhomogeneous linear differential equation

$${a}_{2}(x){y}^{\prime\prime }+{a}_{1}(x){y}^{\prime }+{a}_{0}(x)y=r(x).$$

The associated homogeneous equation

$${a}_{2}(x){y}^{\prime\prime }+{a}_{1}(x){y}^{\prime }+{a}_{0}(x)y=0$$

is called the *complementary equation*. We will see that solving the complementary equation is an important step in solving a nonhomogeneous differential equation.

> **Definition.** A solution ${y}_{p}(x)$ of a differential equation that contains no arbitrary constants is called a *particular solution* to the equation.

> **General Solution to a Nonhomogeneous Equation.** Let ${y}_{p}(x)$ be any particular solution to the nonhomogeneous linear differential equation
> $${a}_{2}(x){y}^{\prime\prime }+{a}_{1}(x){y}^{\prime }+{a}_{0}(x)y=r(x).$$
> Also, let ${c}_{1}{y}_{1}(x)+{c}_{2}{y}_{2}(x)$ denote the general solution to the complementary equation. Then, the general solution to the nonhomogeneous equation is given by
> $$y(x)={c}_{1}{y}_{1}(x)+{c}_{2}{y}_{2}(x)+{y}_{p}(x\text{).}$$

#### Proof

To prove $y(x)$ is the general solution, we must first show that it solves the differential equation and, second, that any solution to the differential equation can be written in that form. Substituting $y(x)$ into the differential equation, we have

$$\begin{matrix}{a}_{2}(x){y}^{\prime\prime }+{a}_{1}(x){y}^{\prime }+{a}_{0}(x)y & ={a}_{2}(x)({c}_{1}{y}_{1}+{c}_{2}{y}_{2}+{y}_{p})\prime\prime +{a}_{1}(x){({c}_{1}{y}_{1}+{c}_{2}{y}_{2}+{y}_{p})}^{\prime }\\ & \;+{a}_{0}(x)({c}_{1}{y}_{1}+{c}_{2}{y}_{2}+{y}_{p})\\ & =[{a}_{2}(x)({c}_{1}{y}_{1}+{c}_{2}{y}_{2})\prime\prime +{a}_{1}(x){({c}_{1}{y}_{1}+{c}_{2}{y}_{2})}^{\prime }+{a}_{0}(x)({c}_{1}{y}_{1}+{c}_{2}{y}_{2})]\\ & \;+{a}_{2}(x){y}_{p}\prime\prime +{a}_{1}(x){y}_{p}{}^{\prime }+{a}_{0}(x){y}_{p}\\ & =0+r(x)\\ & =r(x\text{).}\end{matrix}$$

So $y(x)$ is a solution.

Now, let $z(x)$ be any solution to ${a}_{2}(x){y}^{\prime\prime }+{a}_{1}(x){y}^{\prime }+{a}_{0}(x)y=r(x).$ Then

$$\begin{matrix}{a}_{2}(x)(z-{y}_{p})\prime\prime +{a}_{1}(x){(z-{y}_{p})}^{\prime }+{a}_{0}(x)(z-{y}_{p}) & =({a}_{2}(x){z}^{\prime\prime }+{a}_{1}(x){z}^{\prime }+{a}_{0}(x)z)\\ & \;-({a}_{2}(x){y}_{p}\prime\prime +{a}_{1}(x){y}_{p}{}^{\prime }+{a}_{0}(x){y}_{p})\\ & =r(x)-r(x)\\ & =0,\end{matrix}$$

so $z(x)-{y}_{p}(x)$ is a solution to the complementary equation. But, ${c}_{1}{y}_{1}(x)+{c}_{2}{y}_{2}(x)$ is the general solution to the complementary equation, so there are constants ${c}_{1}$ and ${c}_{2}$ such that

$$z(x)-{y}_{p}(x)={c}_{1}{y}_{1}(x)+{c}_{2}{y}_{2}(x\text{).}$$

Hence, we see that $z(x)={c}_{1}{y}_{1}(x)+{c}_{2}{y}_{2}(x)+{y}_{p}(x\text{).}$

□

**Example 7.11.** *Verifying the General Solution.* Given that ${y}_{p}(x)=x$ is a particular solution to the differential equation ${y}^{\prime\prime }+y=x,$ write the general solution and check by verifying that the solution satisfies the equation.

**Solution.** The complementary equation is ${y}^{\prime\prime }+y=0,$ which has the general solution ${c}_{1}\cos  \;x+{c}_{2}\sin  \;x\text{.}$ So, the general solution to the nonhomogeneous equation is

$$y(x)={c}_{1}\cos  \;x+{c}_{2}\sin  \;x+x\text{.}$$

To verify that this is a solution, substitute it into the differential equation. We have

$${y}^{\prime }(x)=-{c}_{1}\sin  \;x+{c}_{2}\cos  \;x+1\;\text{and}\;{y}^{\prime\prime }(x)=-{c}_{1}\cos  \;x-{c}_{2}\sin  \;x\text{.}$$

Then

$$\begin{matrix}{y}^{\prime\prime }(x)+y(x) & =-{c}_{1}\cos  \;x-{c}_{2}\sin  \;x+{c}_{1}\cos  \;x+{c}_{2}\sin  \;x+x\\ & =x\text{.}\end{matrix}$$

So, $y(x)$ is a solution to ${y}^{\prime\prime }+y=x\text{.}$

**Checkpoint 7.10.** Given that ${y}_{p}(x)=-2$ is a particular solution to ${y}^{\prime\prime }-3{y}^{\prime }-4y=8,$ write the general solution and verify that the general solution satisfies the equation.

**Solution.** $y(x)={c}_{1}{e}^{-x}+{c}_{2}{e}^{4x}-2$

**Hint.** Find the general solution to the complementary equation.

In the preceding section, we learned how to solve homogeneous equations with constant coefficients. Therefore, for nonhomogeneous equations of the form $a{y}^{\prime\prime }+b{y}^{\prime }+cy=r(x),$ we already know how to solve the complementary equation, and the problem boils down to finding a particular solution for the nonhomogeneous equation. We now examine two techniques for this: the method of undetermined coefficients and the method of variation of parameters.

### Undetermined Coefficients

The *method of undetermined coefficients* involves making educated guesses about the form of the particular solution based on the form of $r(x\text{).}$ When we take derivatives of polynomials, exponential functions, sines, and cosines, we get polynomials, exponential functions, sines, and cosines. So when $r(x)$ has one of these forms, it is possible that the solution to the nonhomogeneous differential equation might take that same form. Let’s look at some examples to see how this works.

**Example 7.12.** *Undetermined Coefficients When $r(x)$ Is a Polynomial.* Find the general solution to ${y}^{\prime\prime }+4{y}^{\prime }+3y=3x\text{.}$

**Solution.** The complementary equation is ${y}^{\prime\prime }+4{y}^{\prime }+3y=0,$ with general solution ${c}_{1}{e}^{-x}+{c}_{2}{e}^{-3x}.$ Since $r(x)=3x,$ the particular solution might have the form ${y}_{p}(x)=Ax+B\text{.}$ If this is the case, then we have ${y}_{p}{}^{\prime }(x)=A$ and ${y}_{p}\prime\prime (x)=0.$ For ${y}_{p}$ to be a solution to the differential equation, we must find values for $A$ and $B$ such that

$$\begin{matrix}{y}^{\prime\prime }+4{y}^{\prime }+3y & = & 3x\\0+4(A)+3(Ax+B) & = & 3x\\3Ax+(4A+3B) & = & 3x\text{.}\end{matrix}$$

Setting coefficients of like terms equal, we have

$$\begin{matrix}3A & = & 3\\4A+3B & = & 0.\end{matrix}$$

Then, $A=1$ and $B=-\frac{4}{3},$ so ${y}_{p}(x)=x-\frac{4}{3}$ and the general solution is

$$y(x)={c}_{1}{e}^{-x}+{c}_{2}{e}^{-3x}+x-\frac{4}{3}.$$

In Example 7.12, notice that even though $r(x)$ did not include a constant term, it was necessary for us to include the constant term in our guess. If we had assumed a solution of the form ${y}_{p}=Ax$ (with no constant term), we would not have been able to find a solution. (Verify this!) If the function $r(x)$ is a polynomial, our guess for the particular solution should be a polynomial of the same degree, and it must include all lower-order terms, regardless of whether they are present in $r(x\text{).}$

**Example 7.13.** *Undetermined Coefficients When $r(x)$ Is an Exponential.* Find the general solution to ${y}^{\prime\prime }-{y}^{\prime }-2y=2{e}^{3x}.$

**Solution.** The complementary equation is ${y}^{\prime\prime }-{y}^{\prime }-2y=0,$ with the general solution ${c}_{1}{e}^{-x}+{c}_{2}{e}^{2x}.$ Since $r(x)=2{e}^{3x},$ the particular solution might have the form ${y}_{p}(x)=A{e}^{3x}.$ Then, we have ${y}_{p}{}^{\prime }(x)=3A{e}^{3x}$ and ${y}_{p}\prime\prime (x)=9A{e}^{3x}.$ For ${y}_{p}$ to be a solution to the differential equation, we must find a value for $A$ such that

$$\begin{matrix}{y}^{\prime\prime }-{y}^{\prime }-2y & = & 2{e}^{3x}\\9A{e}^{3x}-3A{e}^{3x}-2A{e}^{3x} & = & 2{e}^{3x}\\4A{e}^{3x} & = & 2{e}^{3x}.\end{matrix}$$

So, $4A=2$ and $A=1\text{/}2.$ Then, ${y}_{p}(x)=(\frac{1}{2}){e}^{3x},$ and the general solution is

$$y(x)={c}_{1}{e}^{-x}+{c}_{2}{e}^{2x}+\frac{1}{2}{e}^{3x}.$$

**Checkpoint 7.11.** Find the general solution to ${y}^{\prime\prime }-4{y}^{\prime }+4y=7\;\sin  \;t-\cos  \;t\text{.}$

**Solution.** $y(t)={c}_{1}{e}^{2t}+{c}_{2}t{e}^{2t}+\sin  \;t+\cos  \;t$

**Hint.** Use ${y}_{p}(t)=A\;\sin  \;t+B\;\cos  \;t$ as a guess for the particular solution.

In the previous checkpoint, $r(x)$ included both sine and cosine terms. However, even if $r(x)$ included a sine term only or a cosine term only, both terms must be present in the guess. The method of undetermined coefficients also works with products of polynomials, exponentials, sines, and cosines. Some of the key forms of $r(x)$ and the associated guesses for ${y}_{p}(x)$ are summarized in Section 7.2.

| $r(x)$ | ${y}_{p}(x)$ |
|---|---|
| $k$ | $A$ |
| $ax+b$ | $Ax+B$ *Note* $b=0.$ |
| $a{x}^{2}+bx+c$ | $A{x}^{2}+Bx+C$ *Note* $b$ $c$ |
|  | $r(x)$ |
| $a{e}^{lambdax}$ | $A{e}^{lambdax}$ |
| $a\;\cos  \;betax+b\;\sin  \;betax$ | $A\;\cos  \;betax+B\;\sin  \;betax$ *Note* $a=0$ $b=0.$ |
| $a{e}^{alphax}\cos  \;betax+b{e}^{alphax}\sin  \;betax$ | $A{e}^{alphax}\cos  \;betax+B{e}^{alphax}\sin  \;betax$ |
| $(a{x}^{2}+bx+c){e}^{lambdax}$ | $(A{x}^{2}+Bx+C){e}^{lambdax}$ |
| $\begin{matrix}({a}_{2}{x}^{2}+{a}_{1}x+{a}_{0})\;\cos  \;betax\\+({b}_{2}{x}^{2}+{b}_{1}x+{b}_{0})\;\sin  \;betax\end{matrix}$ | $\begin{matrix}({A}_{2}{x}^{2}+{A}_{1}x+{A}_{0})\;\cos  \;betax\\+({B}_{2}{x}^{2}+{B}_{1}x+{B}_{0})\;\sin  \;betax\end{matrix}$ |
| $\begin{matrix}({a}_{2}{x}^{2}+{a}_{1}x+{a}_{0}){e}^{alphax}\cos  \;betax\\+({b}_{2}{x}^{2}+{b}_{1}x+{b}_{0}){e}^{alphax}\sin  \;betax\end{matrix}$ | $\begin{matrix}({A}_{2}{x}^{2}+{A}_{1}x+{A}_{0}){e}^{alphax}\cos  \;betax\\+({B}_{2}{x}^{2}+{B}_{1}x+{B}_{0}){e}^{alphax}\sin  \;betax\end{matrix}$ |

Keep in mind that there is a key pitfall to this method. Consider the differential equation ${y}^{\prime\prime }+5{y}^{\prime }+6y=3{e}^{-2x}.$ Based on the form of $r(x),$ we guess a particular solution of the form ${y}_{p}(x)=A{e}^{-2x}.$ But when we substitute this expression into the differential equation to find a value for $A,$ we run into a problem. We have

$${y}_{p}{}^{\prime }(x)=-2A{e}^{-2x}$$

and

$${y}_{p}\prime\prime =4A{e}^{-2x},$$

so we want

$$\begin{matrix}{y}^{\prime\prime }+5{y}^{\prime }+6y & = & 3{e}^{-2x}\\4A{e}^{-2x}+5(-2A{e}^{-2x})+6A{e}^{-2x} & = & 3{e}^{-2x}\\4A{e}^{-2x}-10A{e}^{-2x}+6A{e}^{-2x} & = & 3{e}^{-2x}\\0 & = & 3{e}^{-2x},\end{matrix}$$

which is not possible.

Looking closely, we see that, in this case, the general solution to the complementary equation is ${c}_{1}{e}^{-2x}+{c}_{2}{e}^{-3x}.$ The exponential function in $r(x)$ is actually a solution to the complementary equation, so, as we just saw, all the terms on the left side of the equation cancel out. We can still use the method of undetermined coefficients in this case, but we have to alter our guess by multiplying it by$x\text{.}$ Using the new guess, ${y}_{p}(x)=Ax{e}^{-2x},$ we have

$${y}_{p}{}^{\prime }(x)=A({e}^{-2x}-2x{e}^{-2x})$$

and

$${y}_{p}\prime\prime (x)=-4A{e}^{-2x}+4Ax{e}^{-2x}.$$

Substitution gives

$$\begin{matrix}{y}^{\prime\prime }+5{y}^{\prime }+6y & = & 3{e}^{-2x}\\(-4A{e}^{-2x}+4Ax{e}^{-2x})+5(A{e}^{-2x}-2Ax{e}^{-2x})+6Ax{e}^{-2x} & = & 3{e}^{-2x}\\-4A{e}^{-2x}+4Ax{e}^{-2x}+5A{e}^{-2x}-10Ax{e}^{-2x}+6Ax{e}^{-2x} & = & 3{e}^{-2x}\\A{e}^{-2x} & = & 3{e}^{-2x}.\end{matrix}$$

So, $A=3$ and ${y}_{p}(x)=3x{e}^{-2x}.$ This gives us the following general solution

$$y(x)={c}_{1}{e}^{-2x}+{c}_{2}{e}^{-3x}+3x{e}^{-2x}.$$

Note that if $x{e}^{-2x}$ were also a solution to the complementary equation, we would have to multiply by $x$ again, and we would try ${y}_{p}(x)=A{x}^{2}{e}^{-2x}.$

> **Method of Undetermined Coefficients.**
> 1. Solve the complementary equation and write down the general solution.
> 2. Based on the form of $r(x),$ make an initial guess for ${y}_{p}(x\text{).}$
> 3. Check whether any term in the guess for ${y}_{p}(x)$ is a solution to the complementary equation. If so, multiply the guess by$x\text{.}$ Repeat this step until there are no terms in ${y}_{p}(x)$ that solve the complementary equation.
> 4. Substitute ${y}_{p}(x)$ into the differential equation and equate like terms to find values for the unknown coefficients in ${y}_{p}(x\text{).}$
> 5. Add the general solution to the complementary equation and the particular solution you just found to obtain the general solution to the nonhomogeneous equation.

**Example 7.14.** *Solving Nonhomogeneous Equations.* Find the general solutions to the following differential equations.

1. ${y}^{\prime\prime }-9y=-6\;\cos  \;3x$
2. ${x}^{\prime\prime }+2{x}^{\prime }+x=4{e}^{-t}$
3. ${y}^{\prime\prime }-2{y}^{\prime }+5y=10{x}^{2}-3x-3$
4. ${y}^{\prime\prime }-3{y}^{\prime }=-12t$

**Solution.** 1. The complementary equation is ${y}^{\prime\prime }-9y=0,$ which has the general solution ${c}_{1}{e}^{3x}+{c}_{2}{e}^{-3x}$ (step 1). Based on the form of $r(x)=-6\;\cos  \;3x,$ our initial guess for the particular solution is ${y}_{p}(x)=A\;\cos  \;3x+B\;\sin  \;3x$ (step 2). None of the terms in ${y}_{p}(x)$ solve the complementary equation, so this is a valid guess (step 3). 
Now we want to find values for $A$ and $B,$ so substitute ${y}_{p}$ into the differential equation. We have
  $${y}_{p}{}^{\prime }(x)=-3A\;\sin  \;3x+3B\;\cos  \;3x\;\text{and}\;{y}_{p}\prime\prime (x)=-9A\;\cos  \;3x-9B\;\sin  \;3x,$$
  so we want to find values of $A$ and $B$ such that
  $$\begin{matrix}{y}^{\prime\prime }-9y & = & -6\;\cos  \;3x\\-9A\;\cos  \;3x-9B\;\sin  \;3x-9(A\;\cos  \;3x+B\;\sin  \;3x) & = & -6\;\cos  \;3x\\-18A\;\cos  \;3x-18B\;\sin  \;3x & = & -6\;\cos  \;3x\text{.}\end{matrix}$$
  Therefore,
  $$\begin{matrix}-18A & = & -6\\-18B & = & 0.\end{matrix}$$
  This gives $A=\frac{1}{3}$ and $B=0,$ so ${y}_{p}(x)=(\frac{1}{3})\;\cos  \;3x$ (step 4). 
  Putting everything together, we have the general solution
  $$y(x)={c}_{1}{e}^{3x}+{c}_{2}{e}^{-3x}+\frac{1}{3}\;\cos  \;3x\text{.}$$
2. The complementary equation is ${x}^{\prime\prime }+2{x}^{\prime }+x=0,$ which has the general solution ${c}_{1}{e}^{-t}+{c}_{2}t{e}^{-t}$ (step 1). Based on the form $r(t)=4{e}^{-t},$ our initial guess for the particular solution is ${x}_{p}(t)=A{e}^{-t}$ (step 2). However, we see that this guess solves the complementary equation, so we must multiply by$t,$ which gives a new guess: ${x}_{p}(t)=At{e}^{-t}$ (step 3). Checking this new guess, we see that it, too, solves the complementary equation, so we must multiply by *t* again, which gives ${x}_{p}(t)=A{t}^{2}{e}^{-t}$ (step 3 again). Now, checking this guess, we see that ${x}_{p}(t)$ does not solve the complementary equation, so this is a valid guess (step 3 yet again). 
We now want to find a value for $A,$ so we substitute ${x}_{p}$ into the differential equation. We have
  $$\begin{matrix}{x}_{p}(t) & = & A{t}^{2}{e}^{-t},\;\text{so}\\{x}_{p}{}^{\prime }(t) & = & 2At{e}^{-t}-A{t}^{2}{e}^{-t}\end{matrix}$$
  and ${x}_{p}\prime\prime (t)=2A{e}^{-t}-2At{e}^{-t}-(2At{e}^{-t}-A{t}^{2}{e}^{-t})=2A{e}^{-t}-4At{e}^{-t}+A{t}^{2}{e}^{-t}.$ 
  Substituting into the differential equation, we want to find a value of $A$ so that
  $$\begin{matrix}{x}^{\prime\prime }+2{x}^{\prime }+x & = & 4{e}^{-t}\\2A{e}^{-t}-4At{e}^{-t}+A{t}^{2}{e}^{-t}+2(2At{e}^{-t}-A{t}^{2}{e}^{-t})+A{t}^{2}{e}^{-t} & = & 4{e}^{-t}\\2A{e}^{-t} & = & 4{e}^{-t}.\end{matrix}$$
  This gives $A=2,$ so ${x}_{p}(t)=2{t}^{2}{e}^{-t}$ (step 4). Putting everything together, we have the general solution
  $$x(t)={c}_{1}{e}^{-t}+{c}_{2}t{e}^{-t}+2{t}^{2}{e}^{-t}.$$
3. The complementary equation is ${y}^{\prime\prime }-2{y}^{\prime }+5y=0,$ which has the general solution ${c}_{1}{e}^{x}\cos  \;2x+{c}_{2}{e}^{x}\sin  \;2x$ (step 1). Based on the form $r(x)=10{x}^{2}-3x-3,$ our initial guess for the particular solution is ${y}_{p}(x)=A{x}^{2}+Bx+C$ (step 2). None of the terms in ${y}_{p}(x)$ solve the complementary equation, so this is a valid guess (step 3). We now want to find values for $A,$ $B,$ and $C,$ so we substitute ${y}_{p}$ into the differential equation. We have ${y}_{p}{}^{\prime }(x)=2Ax+B$ and ${y}_{p}\prime\prime (x)=2A,$ so we want to find values of $A,$ $B,$ and $C$ such that
  $$\begin{matrix}{y}^{\prime\prime }-2{y}^{\prime }+5y & = & 10{x}^{2}-3x-3\\2A-2(2Ax+B)+5(A{x}^{2}+Bx+C) & = & 10{x}^{2}-3x-3\\5A{x}^{2}+(5B-4A)x+(5C-2B+2A) & = & 10{x}^{2}-3x-3.\end{matrix}$$
  Therefore,
  $$\begin{matrix}5A & = & 10\\5B-4A & = & -3\\5C-2B+2A & = & -3.\end{matrix}$$
  This gives $A=2,$ $B=1,$ and $C=-1,$ so ${y}_{p}(x)=2{x}^{2}+x-1$ (step 4). Putting everything together, we have the general solution
  $$y(x)={c}_{1}{e}^{x}\cos  \;2x+{c}_{2}{e}^{x}\sin  \;2x+2{x}^{2}+x-1.$$
4. The complementary equation is ${y}^{\prime\prime }-3{y}^{\prime }=0,$ which has the general solution ${c}_{1}{e}^{3t}+{c}_{2}$ (step 1). Based on the form $r(t)=-12t,$ our initial guess for the particular solution is ${y}_{p}(t)=At+B$ (step 2). However, we see that the constant term in this guess solves the complementary equation, so we must multiply by $t,$ which gives a new guess: ${y}_{p}(t)=A{t}^{2}+Bt$ (step 3). Checking this new guess, we see that none of the terms in ${y}_{p}(t)$ solve the complementary equation, so this is a valid guess (step 3 again). We now want to find values for $A$ and $B,$ so we substitute ${y}_{p}$ into the differential equation. We have ${y}_{p}{}^{\prime }(t)=2At+B$ and ${y}_{p}\prime\prime (t)=2A,$ so we want to find values of $A$ and $B$ such that
  $$\begin{matrix}{y}^{\prime\prime }-3{y}^{\prime } & = & -12t\\2A-3(2At+B) & = & -12t\\-6At+(2A-3B) & = & -12t\text{.}\end{matrix}$$
  Therefore,
  $$\begin{matrix}-6A & = & -12\\2A-3B & = & 0.\end{matrix}$$
  This gives $A=2$ and $B=4\text{/}3,$ so ${y}_{p}(t)=2{t}^{2}+(4\text{/}3)t$ (step 4). Putting everything together, we have the general solution
  $$y(t)={c}_{1}{e}^{3t}+{c}_{2}+2{t}^{2}+\frac{4}{3}t\text{.}$$

**Checkpoint 7.12.** Find the general solution to the following differential equations.

1. ${y}^{\prime\prime }-5{y}^{\prime }+4y=3{e}^{x}$
2. ${y}^{\prime\prime }+{y}^{\prime }-6y=52\;\cos  \;2t$

**Solution.** 1. $y(x)={c}_{1}{e}^{4x}+{c}_{2}{e}^{x}-x{e}^{x}$
2. $y(t)={c}_{1}{e}^{-3t}+{c}_{2}{e}^{2t}-5\;\cos  \;2t+\sin  \;2t$

**Hint.** Use the problem-solving strategy.

### Variation of Parameters

Sometimes, $r(x)$ is not a combination of polynomials, exponentials, or sines and cosines. When this is the case, the method of undetermined coefficients does not work, and we have to use another approach to find a particular solution to the differential equation. We use an approach called the *method of variation of parameters*.

To simplify our calculations a little, we are going to divide the differential equation through by $a,$ so we have a leading coefficient of 1. Then the differential equation has the form

$${y}^{\prime\prime }+p{y}^{\prime }+qy=r(x),$$

where $p$ and $q$ are constants.

If the general solution to the complementary equation is given by ${c}_{1}{y}_{1}(x)+{c}_{2}{y}_{2}(x),$ we are going to look for a particular solution of the form ${y}_{p}(x)=u(x){y}_{1}(x)+v(x){y}_{2}(x\text{).}$ In this case, we use the two linearly independent solutions to the complementary equation to form our particular solution. However, we are assuming the coefficients are functions of *x*, rather than constants. We want to find functions $u(x)$ and $v(x)$ such that ${y}_{p}(x)$ satisfies the differential equation. We have

$$\begin{matrix}{y}_{p} & = & u{y}_{1}+v{y}_{2}\\{y}_{p}{}^{\prime } & = & {u}^{\prime }{y}_{1}+u{y}_{1}{}^{\prime }+{v}^{\prime }{y}_{2}+v{y}_{2}{}^{\prime }\\{y}_{p}\prime\prime  & = & {({u}^{\prime }{y}_{1}+{v}^{\prime }{y}_{2})}^{\prime }+{u}^{\prime }{y}_{1}{}^{\prime }+u{y}_{1}\prime\prime +{v}^{\prime }{y}_{2}{}^{\prime }+v{y}_{2}\prime\prime \text{.}\end{matrix}$$

Substituting into the differential equation, we obtain

$$\begin{matrix}{y}_{p}\prime\prime +p{y}_{p}{}^{\prime }+q{y}_{p} & =[{({u}^{\prime }{y}_{1}+{v}^{\prime }{y}_{2})}^{\prime }+{u}^{\prime }{y}_{1}{}^{\prime }+u{y}_{1}\prime\prime +{v}^{\prime }{y}_{2}{}^{\prime }+v{y}_{2}\prime\prime ]\\ & \;+p[{u}^{\prime }{y}_{1}+u{y}_{1}{}^{\prime }+{v}^{\prime }{y}_{2}+v{y}_{2}{}^{\prime }]+q[u{y}_{1}+v{y}_{2}]\\ & =u[{y}_{1}\prime\prime +p{y}_{1}{}^{\prime }+q{y}_{1}]+v[{y}_{2}\prime\prime +p{y}_{2}{}^{\prime }+q{y}_{2}]\\ & \;+{({u}^{\prime }{y}_{1}+{v}^{\prime }{y}_{2})}^{\prime }+p({u}^{\prime }{y}_{1}+{v}^{\prime }{y}_{2})+({u}^{\prime }{y}_{1}{}^{\prime }+{v}^{\prime }{y}_{2}{}^{\prime }).\end{matrix}$$

Note that ${y}_{1}$ and ${y}_{2}$ are solutions to the complementary equation, so the first two terms are zero. Thus, we have

$${({u}^{\prime }{y}_{1}+{v}^{\prime }{y}_{2})}^{\prime }+p({u}^{\prime }{y}_{1}+{v}^{\prime }{y}_{2})+({u}^{\prime }{y}_{1}{}^{\prime }+{v}^{\prime }{y}_{2}{}^{\prime })=r(x\text{).}$$

If we simplify this equation by imposing the additional condition ${u}^{\prime }{y}_{1}+{v}^{\prime }{y}_{2}=0,$ the first two terms are zero, and this reduces to ${u}^{\prime }{y}_{1}{}^{\prime }+{v}^{\prime }{y}_{2}{}^{\prime }=r(x\text{).}$ So, with this additional condition, we have a system of two equations in two unknowns:

$$\begin{matrix}{u}^{\prime }{y}_{1}+{v}^{\prime }{y}_{2} & = & 0\\{u}^{\prime }{y}_{1}{}^{\prime }+{v}^{\prime }{y}_{2}{}^{\prime } & = & r(x\text{).}\end{matrix}$$

Solving this system gives us ${u}^{\prime }$ and ${v}^{\prime },$ which we can integrate to find *u* and *v*.

Then, ${y}_{p}(x)=u(x){y}_{1}(x)+v(x){y}_{2}(x)$ is a particular solution to the differential equation. Solving this system of equations is sometimes challenging, so let’s take this opportunity to review Cramer’s rule, which allows us to solve the system of equations using determinants.

> **Rule: Cramer’s Rule.** The system of equations
> $$\begin{matrix}{a}_{1}{z}_{1}+{b}_{1}{z}_{2} & = & {r}_{1}\\{a}_{2}{z}_{1}+{b}_{2}{z}_{2} & = & {r}_{2}\end{matrix}$$
> has a unique solution if and only if the determinant of the coefficients is not zero. In this case, the solution is given by
> $${z}_{1}=\frac{|\begin{matrix}{r}_{1} & {b}_{1}\\{r}_{2} & {b}_{2}\end{matrix}|}{|\begin{matrix}{a}_{1} & {b}_{1}\\{a}_{2} & {b}_{2}\end{matrix}|}\;\text{and}\;{z}_{2}=\frac{|\begin{matrix}{a}_{1} & {r}_{1}\\{a}_{2} & {r}_{2}\end{matrix}|}{|\begin{matrix}{a}_{1} & {b}_{1}\\{a}_{2} & {b}_{2}\end{matrix}|}.$$

**Example 7.15.** *Using Cramer’s Rule.* Use Cramer’s rule to solve the following system of equations.

$$\begin{matrix}{x}^{2}{z}_{1}+2x{z}_{2} & = & 0\\{z}_{1}-3{x}^{2}{z}_{2} & = & 2x\end{matrix}$$

**Solution.** We have

$$\begin{matrix}\\\\{a}_{1}(x) & = & {x}^{2}\\{a}_{2}(x) & = & 1\\{b}_{1}(x) & = & 2x\\{b}_{2}(x) & = & -3{x}^{2}\\{r}_{1}(x) & = & 0\\{r}_{2}(x) & = & 2x\text{.}\end{matrix}$$

Then,

$$|\begin{matrix}{a}_{1} & {b}_{1}\\{a}_{2} & {b}_{2}\end{matrix}|=|\begin{matrix}{x}^{2} & \;2x\\1 & -3{x}^{2}\end{matrix}|=-3{x}^{4}-2x$$

and

$$|\begin{matrix}{r}_{1} & {b}_{1}\\{r}_{2} & {b}_{2}\end{matrix}|=|\begin{matrix}0 & \;2x\\2x & -3{x}^{2}\end{matrix}|=0-4{x}^{2}=-4{x}^{2}.$$

Thus,

$${z}_{1}=\frac{|\begin{matrix}{r}_{1} & {b}_{1}\\{r}_{2} & {b}_{2}\end{matrix}|}{|\begin{matrix}{a}_{1} & {b}_{1}\\{a}_{2} & {b}_{2}\end{matrix}|}=\frac{-4{x}^{2}}{-3{x}^{4}-2x}=\frac{4x}{3{x}^{3}+2}.$$

In addition,

$$|\begin{matrix}{a}_{1} & {r}_{1}\\{a}_{2} & {r}_{2}\end{matrix}|=|\begin{matrix}{x}^{2} & 0\\1 & 2x\end{matrix}|=2{x}^{3}-0=2{x}^{3}.$$

Thus,

$${z}_{2}=\frac{|\begin{matrix}{a}_{1} & {r}_{1}\\{a}_{2} & {r}_{2}\end{matrix}|}{|\begin{matrix}{a}_{1} & {b}_{1}\\{a}_{2} & {b}_{2}\end{matrix}|}=\frac{2{x}^{3}}{-3{x}^{4}-2x}=\frac{-2{x}^{2}}{3{x}^{3}+2}.$$

**Checkpoint 7.13.** Use Cramer’s rule to solve the following system of equations.

$$\begin{matrix}2x{z}_{1}-3{z}_{2} & = & 0\\{x}^{2}{z}_{1}+4x{z}_{2} & = & x+1\end{matrix}$$

**Solution.** ${z}_{1}=\frac{3x+3}{11{x}^{2}},$ ${z}_{2}=\frac{2x+2}{11x}$

**Hint.** Use the process from the previous example.

> **Method of Variation of Parameters.**
> 1. Solve the complementary equation and write down the general solution
>   $${c}_{1}{y}_{1}(x)+{c}_{2}{y}_{2}(x\text{).}$$
> 2. Use Cramer’s rule or another suitable technique to find functions ${u}^{\prime }(x)$ and ${v}^{\prime }(x)$ satisfying
>   $$\begin{matrix}{u}^{\prime }{y}_{1}+{v}^{\prime }{y}_{2} & = & 0\\{u}^{\prime }{y}_{1}{}^{\prime }+{v}^{\prime }{y}_{2}{}^{\prime } & = & r(x\text{).}\end{matrix}$$
> 3. Integrate ${u}^{\prime }$ and ${v}^{\prime }$ to find $u(x)$ and $v(x\text{).}$ Then, ${y}_{p}(x)=u(x){y}_{1}(x)+v(x){y}_{2}(x)$ is a particular solution to the equation.
> 4. Add the general solution to the complementary equation and the particular solution found in step 3 to obtain the general solution to the nonhomogeneous equation.

**Example 7.16.** *Using the Method of Variation of Parameters.* Find the general solution to the following differential equations.

1. ${y}^{\prime\prime }-2{y}^{\prime }+y=\frac{{e}^{t}}{{t}^{2}}$
2. ${y}^{\prime\prime }+y=3\;{\sin  }^{2}x$

**Solution.** 1. The complementary equation is ${y}^{\prime\prime }-2{y}^{\prime }+y=0$ with associated general solution ${c}_{1}{e}^{t}+{c}_{2}t{e}^{t}.$ Therefore, ${y}_{1}(t)={e}^{t}$ and ${y}_{2}(t)=t{e}^{t}.$ Calculating the derivatives, we get ${y}_{1}{}^{\prime }(t)={e}^{t}$ and ${y}_{2}{}^{\prime }(t)={e}^{t}+t{e}^{t}$ (step 1). Then, we want to find functions ${u}^{\prime }(t)$ and ${v}^{\prime }(t)$ so that
  $$\begin{matrix}{u}^{\prime }{e}^{t}+{v}^{\prime }t{e}^{t} & = & 0\\{u}^{\prime }{e}^{t}+{v}^{\prime }({e}^{t}+t{e}^{t}) & = & \frac{{e}^{t}}{{t}^{2}}.\end{matrix}$$
  Applying Cramer’s rule, we have
  $${u}^{\prime }=\frac{|\begin{matrix}0 & t{e}^{t}\\\frac{{e}^{t}}{{t}^{2}} & {e}^{t}+t{e}^{t}\end{matrix}|}{|\begin{matrix}{e}^{t} & t{e}^{t}\\{e}^{t} & {e}^{t}+t{e}^{t}\end{matrix}|}=\frac{0-t{e}^{t}(\frac{{e}^{t}}{{t}^{2}})}{{e}^{t}({e}^{t}+t{e}^{t})-{e}^{t}t{e}^{t}}=\frac{-\frac{{e}^{2t}}{t}}{{e}^{2t}}=-\frac{1}{t}$$
  and
  $${v}^{\prime }=\frac{|\begin{matrix}{e}^{t} & 0\\{e}^{t} & \frac{{e}^{t}}{{t}^{2}}\end{matrix}|}{|\begin{matrix}{e}^{t} & t{e}^{t}\\{e}^{t} & {e}^{t}+t{e}^{t}\end{matrix}|}=\frac{{e}^{t}(\frac{{e}^{t}}{{t}^{2}})}{{e}^{2t}}=\frac{1}{{t}^{2}}\;\text{(step 2).}$$
  Integrating, we get
  $$\begin{matrix}\\\\u=-\int \frac{1}{t}dt=-\ln  |t|\\v=\int \frac{1}{{t}^{2}}dt=-\frac{1}{t}\;\text{(step 3).}\end{matrix}$$
  Then we have
  $$\begin{matrix}{y}_{p} & =-{e}^{t}\ln  |t|-\frac{1}{t}t{e}^{t}\\ & =-{e}^{t}\ln  |t|-{e}^{t}\;\text{(step 4).}\end{matrix}$$
  The ${e}^{t}$ term is a solution to the complementary equation, so we don’t need to carry that term into our general solution explicitly. The general solution is
  $$y(t)={c}_{1}{e}^{t}+{c}_{2}t{e}^{t}-{e}^{t}\ln  |t|\;\text{(step 5).}$$
2. The complementary equation is ${y}^{\prime\prime }+y=0$ with associated general solution ${c}_{1}\cos  \;x+{c}_{2}\sin  \;x\text{.}$ So, ${y}_{1}(x)=\cos  \;x$ and ${y}_{2}(x)=\sin  \;x$ (step 1). Then, we want to find functions ${u}^{\prime }(x)$ and ${v}^{\prime }(x)$ such that
  $$\begin{matrix}{u}^{\prime }\cos  \;x+{v}^{\prime }\sin  \;x & = & 0\\-{u}^{\prime }\sin  \;x+{v}^{\prime }\cos  \;x & = & 3\;{\sin  }^{2}x\text{.}\end{matrix}$$
  Applying Cramer’s rule, we have
  $${u}^{\prime }=\frac{|\begin{matrix}0 & \sin  \;x\\3\;{\sin  }^{2}x & \cos  \;x\end{matrix}|}{|\begin{matrix}\cos  \;x & \sin  \;x\\-\sin  \;x & \cos  \;x\end{matrix}|}=\frac{0-3\;{\sin  }^{3}x}{{\cos  }^{2}x+{\sin  }^{2}x}=-3\;{\sin  }^{3}x$$
  and
  $${v}^{\prime }=\frac{|\begin{matrix}\cos  \;x & 0\\-\sin  \;x & 3\;{\sin  }^{2}x\end{matrix}|}{|\begin{matrix}\cos  \;x & \sin  \;x\\-\sin  \;x & \cos  \;x\end{matrix}|}=\frac{3\;{\sin  }^{2}x\;\cos  \;x}{1}=3\;{\sin  }^{2}x\;\cos  \;x\;\text{(step 2).}$$
  Integrating first to find *u*, we get
  $$u=\int -3\;{\sin  }^{3}xdx=-3[-\frac{1}{3}{\sin  }^{2}x\;\cos  \;x+\frac{2}{3}\int \sin  \;xdx]={\sin  }^{2}x\;\cos  \;x+2\;\cos  \;x\text{.}$$
  Now, we integrate to find *v*. Using substitution (with $w=\sin  \;x$), we get
  $$v=\int 3\;{\sin  }^{2}x\;\cos  \;xdx=\int 3{w}^{2}dw={w}^{3}={\sin  }^{3}x\text{.}$$
  Then,
  $$\begin{matrix}{y}_{p} & =({\sin  }^{2}x\;\cos  \;x+2\;\cos  \;x)\;\cos  \;x+({\sin  }^{3}x)\;\sin  \;x\\ & ={\sin  }^{2}x\;{\cos  }^{2}x+2\;{\cos  }^{2}x+{\sin  }^{4}x\\ & =2\;{\cos  }^{2}x+{\sin  }^{2}x({\cos  }^{2}x+{\sin  }^{2}x)\;\text{(step 3).}\\ & =2\;{\cos  }^{2}x+{\sin  }^{2}x\\ & ={\cos  }^{2}x+1\end{matrix}$$
  The general solution is
  $$y(x)={c}_{1}\cos  \;x+{c}_{2}\sin  \;x+1+{\cos  }^{2}x\;\text{(step 4).}$$

**Checkpoint 7.14.** Find the general solution to the following differential equations.

1. ${y}^{\prime\prime }+y=\sec  \;x$
2. ${x}^{\prime\prime }-2{x}^{\prime }+x=\frac{{e}^{t}}{t}$

**Solution.** 1. $y(x)={c}_{1}\cos  \;x+{c}_{2}\sin  \;x+\cos  \;x\;\ln  |\cos  \;x|+x\;\sin  \;x$
2. $x(t)={c}_{1}{e}^{t}+{c}_{2}t{e}^{t}+t{e}^{t}\ln  |t|$

**Hint.** Follow the problem-solving strategy.

### Key Concepts

- To solve a nonhomogeneous linear second-order differential equation, first find the general solution to the complementary equation, then find a particular solution to the nonhomogeneous equation.
- Let ${y}_{p}(x)$ be any particular solution to the nonhomogeneous linear differential equation
  $${a}_{2}(x){y}^{\prime\prime }+{a}_{1}(x){y}^{\prime }+{a}_{0}(x)y=r(x),$$
  and let ${c}_{1}{y}_{1}(x)+{c}_{2}{y}_{2}(x)$ denote the general solution to the complementary equation. Then, the general solution to the nonhomogeneous equation is given by
  $$y(x)={c}_{1}{y}_{1}(x)+{c}_{2}{y}_{2}(x)+{y}_{p}(x\text{).}$$
- When $r(x)$ is a combination of polynomials, exponential functions, sines, and cosines, use the method of undetermined coefficients to find the particular solution. To use this method, assume a solution in the same form as $r(x),$ multiplying by *x* as necessary until the assumed solution is linearly independent of the general solution to the complementary equation. Then, substitute the assumed solution into the differential equation to find values for the coefficients.
- When $r(x)$ is *not* a combination of polynomials, exponential functions, or sines and cosines, use the method of variation of parameters to find the particular solution. This method involves using Cramer’s rule or another suitable technique to find functions ${u}^{\prime }(x)$ and ${v}^{\prime }(x)$ satisfying
  $$\begin{matrix}{u}^{\prime }{y}_{1}+{v}^{\prime }{y}_{2} & = & 0\\{u}^{\prime }{y}_{1}{}^{\prime }+{v}^{\prime }{y}_{2}{}^{\prime } & = & r(x\text{).}\end{matrix}$$
  Then, ${y}_{p}(x)=u(x){y}_{1}(x)+v(x){y}_{2}(x)$ is a particular solution to the differential equation.

### Key Equations

|  |  |
|---|---|
| **Complementary equation** | ${a}_{2}(x){y}^{\prime\prime }+{a}_{1}(x){y}^{\prime }+{a}_{0}(x)y=0$ |
| **General solution to a nonhomogeneous linear differential equation** | $y(x)={c}_{1}{y}_{1}(x)+{c}_{2}{y}_{2}(x)+{y}_{p}(x)$ |

### Exercises

Solve the following equations using the method of undetermined coefficients.

**1.** $2{y}^{\prime\prime }-5{y}^{\prime }-12y=6$

**2.** $3{y}^{\prime\prime }+{y}^{\prime }-4y=8$

**Solution.** $y={c}_{1}{e}^{-4x\text{/}3}+{c}_{2}{e}^{x}-2$

**3.** ${y}^{\prime\prime }-6{y}^{\prime }+5y={e}^{-x}$

**4.** ${y}^{\prime\prime }+16y={e}^{-2x}$

**Solution.** $y={c}_{1}\cos  \;4x+{c}_{2}\sin  \;4x+\frac{1}{20}{e}^{-2x}$

**5.** ${y}^{\prime\prime }-4y={x}^{2}+1$

**6.** ${y}^{\prime\prime }-4{y}^{\prime }+4y=8{x}^{2}+4x$

**Solution.** $y={c}_{1}{e}^{2x}+{c}_{2}x{e}^{2x}+2{x}^{2}+5x+4$

**7.** ${y}^{\prime\prime }-2{y}^{\prime }-3y=\sin  \;2x$

**8.** ${y}^{\prime\prime }+2{y}^{\prime }+y=\sin  \;x+\cos  \;x$

**Solution.** $y={c}_{1}{e}^{-x}+{c}_{2}x{e}^{-x}+\frac{1}{2}\;\sin  \;x-\frac{1}{2}\;\cos  \;x$

**9.** ${y}^{\prime\prime }+9y={e}^{x}\cos  \;x$

**10.** ${y}^{\prime\prime }+y=3\;\sin  \;2x+x\;\cos  \;2x$

**Solution.** $y={c}_{1}\cos  \;x+{c}_{2}\sin  \;x-\frac{1}{3}x\;\cos  \;2x-\frac{5}{9}\;\sin  \;2x$

**11.** ${y}^{\prime\prime }+3{y}^{\prime }-28y=10{e}^{4x}$

**12.** ${y}^{\prime\prime }+10{y}^{\prime }+25y=x{e}^{-5x}+4$

**Solution.** $y={c}_{1}{e}^{-5x}+{c}_{2}x{e}^{-5x}+\frac{1}{6}{x}^{3}{e}^{-5x}+\frac{4}{25}$

In each of the following problems,

1. Write the form for the particular solution ${y}_{p}(x)$ for the method of undetermined coefficients.
2. **[T]** Use a computer algebra system to find a particular solution to the given equation.

**13.** ${y}^{\prime\prime }-{y}^{\prime }-y=x+{e}^{-x}$

**14.** ${y}^{\prime\prime }-3y={x}^{2}-4x+11$

**Solution.** a. ${y}_{p}(x)=A{x}^{2}+Bx+C$ b. ${y}_{p}(x)=-\frac{1}{3}{x}^{2}+\frac{4}{3}x-\frac{35}{9}$

**15.** ${y}^{\prime\prime }-{y}^{\prime }-4y={e}^{x}\cos  \;3x$

**16.** $2{y}^{\prime\prime }-{y}^{\prime }+y=({x}^{2}-5x){e}^{-x}$

**Solution.** a. ${y}_{p}(x)=(A{x}^{2}+Bx+C){e}^{-x}$ b. ${y}_{p}(x)=(\frac{1}{4}{x}^{2}-\frac{5}{8}x-\frac{33}{32}){e}^{-x}$

**17.** $4{y}^{\prime\prime }+5{y}^{\prime }-2y={e}^{2x}+x\;\sin  \;x$

**18.** ${y}^{\prime\prime }-{y}^{\prime }-2y={x}^{2}{e}^{x}\sin  \;x$

**Solution.** a. ${y}_{p}(x)=(A{x}^{2}+Bx+C){e}^{x}\cos  \;x$ $+(D{x}^{2}+Ex+F){e}^{x}\sin  \;x$ b. ${y}_{p}(x)=(-\frac{1}{10}{x}^{2}-\frac{11}{25}x-\frac{27}{250}){e}^{x}\cos  \;x$ $+(-\frac{3}{10}{x}^{2}+\frac{2}{25}x+\frac{39}{250}){e}^{x}\sin  \;x$

Solve the differential equation using either the method of undetermined coefficients or the variation of parameters.

**19.** ${y}^{\prime\prime }+3{y}^{\prime }-4y=2{e}^{x}$

**20.** ${y}^{\prime\prime }+2{y}^{\prime }={e}^{3x}$

**Solution.** $y={c}_{1}+{c}_{2}{e}^{-2x}+\frac{1}{15}{e}^{3x}$

**21.** ${y}^{\prime\prime }+6{y}^{\prime }+9y={e}^{-x}$

**22.** ${y}^{\prime\prime }+2{y}^{\prime }-8y=6{e}^{2x}$

**Solution.** $y={c}_{1}{e}^{2x}+{c}_{2}{e}^{-4x}+x{e}^{2x}$

Solve the differential equation using the method of variation of parameters.

**23.** $4{y}^{\prime\prime }+y=2\;\sin  \;x$

**24.** ${y}^{\prime\prime }-9y=8x$

**Solution.** $y={c}_{1}{e}^{3x}+{c}_{2}{e}^{-3x}-\frac{8x}{9}$

**25.** ${y}^{\prime\prime }+y=\sec  \;x,\;0<x<pi\text{/}2$

**26.** ${y}^{\prime\prime }+4y=3\;\csc  \;2x,\;0<x<pi\text{/}2$

**Solution.** $y={c}_{1}\cos  \;2x+{c}_{2}\sin  \;2x-\frac{3}{2}x\;\cos  \;2x+\frac{3}{4}\;\sin  \;2x\;\ln  \;(\sin  \;2x)$

Find the unique solution satisfying the differential equation and the initial conditions given, where ${y}_{p}(x)$ is the particular solution.

**27.** ${y}^{\prime\prime }-2{y}^{\prime }+y=12{e}^{x},$ ${\text{y}}_{p}(x)=6{x}^{2}{e}^{x},$ $y(0)=6,\;\;y\prime (0)=0$

**28.** ${y}^{\prime\prime }-7{y}^{\prime }=4x{e}^{7x},$ ${y}_{p}(x)=\frac{2}{7}{x}^{2}{e}^{7x}-\frac{4}{49}x{e}^{7x},$ $y(0)=-1,\;\;y\prime (0)=0$

**Solution.** $y=-\frac{347}{343}+\frac{4}{343}{e}^{7x}+\frac{2}{7}{x}^{2}{e}^{7x}-\frac{4}{49}x{e}^{7x}$

**29.** ${y}^{\prime\prime }+y=\cos  \;x-4\;\sin  \;x,$ ${y}_{p}(x)=2x\;\cos  \;x+\frac{1}{2}x\;\sin  \;x,$ $y(0)=8,\;\;y\prime (0)=-4$

**30.** ${y}^{\prime\prime }-5{y}^{\prime }={e}^{5x}+8{e}^{-5x},$ ${y}_{p}(x)=\frac{1}{5}x{e}^{5x}+\frac{4}{25}{e}^{-5x},$ $y(0)=-2,\;\;y\prime (0)=0$

**Solution.** $y=-\frac{57}{25}+\frac{3}{25}{e}^{5x}+\frac{1}{5}x{e}^{5x}+\frac{4}{25}{e}^{-5x}$

In each of the following problems, two linearly independent solutions—${y}_{1}$ and ${y}_{2}$—are given that satisfy the corresponding homogeneous equation. Use the method of variation of parameters to find a particular solution to the given nonhomogeneous equation. Assume *x* > 0 in each exercise.

**31.** ${x}^{2}{y}^{\prime\prime }+2x{y}^{\prime }-2y=3x,$ ${y}_{1}(x)=x,\;{y}_{2}(x)={x}^{-2}$

**32.** ${x}^{2}{y}^{\prime\prime }-2y=10{x}^{2}-1,$ ${y}_{1}(x)={x}^{2},\;{y}_{2}(x)={x}^{-1}$

**Solution.** ${y}_{p}=\frac{1}{2}+\frac{10}{3}{x}^{2}\ln  \;x$

### Key Terms

- **complementary equation** — for the nonhomogeneous linear differential equation 
${a}_{2}(x){y}^{\prime\prime }+{a}_{1}(x){y}^{\prime }+{a}_{0}(x)y=r(x),$ 
the associated homogeneous equation, called the *complementary equation*, is 
${a}_{2}(x){y}^{\prime\prime }+{a}_{1}(x){y}^{\prime }+{a}_{0}(x)y=0$
- **method of undetermined coefficients** — a method that involves making a guess about the form of the particular solution, then solving for the coefficients in the guess
- **method of variation of parameters** — a method that involves looking for particular solutions in the form ${y}_{p}(x)=u(x){y}_{1}(x)+v(x){y}_{2}(x),$ where ${y}_{1}$ and ${y}_{2}$ are linearly independent solutions to the complementary equations, and then solving a system of equations to find $u(x)$ and $v(x)$
- **particular solution** — a solution ${y}_{p}(x)$ of a differential equation that contains no arbitrary constants


## 7.3. Applications


**Learning Objectives.**

- Solve a second-order differential equation representing simple harmonic motion.
- Solve a second-order differential equation representing damped simple harmonic motion.
- Solve a second-order differential equation representing forced simple harmonic motion.
- Solve a second-order differential equation representing charge and current in an RLC series circuit.

We saw in the chapter introduction that second-order linear differential equations are used to model many situations in physics and engineering. In this section, we look at how this works for systems of an object with mass attached to a vertical spring and an electric circuit containing a resistor, an inductor, and a capacitor connected in series. Models such as these can be used to approximate other more complicated situations; for example, bonds between atoms or molecules are often modeled as springs that vibrate, as described by these same differential equations.

### Simple Harmonic Motion

Consider a mass suspended from a spring attached to a rigid support. (This is commonly called a spring-mass system.) Gravity is pulling the mass downward and the restoring force of the spring is pulling the mass upward. As shown in Figure 7.1, when these two forces are equal, the mass is said to be at the equilibrium position. If the mass is displaced from equilibrium, it oscillates up and down. This behavior can be modeled by a second-order constant-coefficient differential equation.

![A spring in its natural position (a), at equilibrium with a mass *m* attached (b), and in oscillatory motion (c).](images/CNX_Calc_Figure_17_03_001.jpg)

Let $x(t)$ denote the displacement of the mass from equilibrium. Note that for spring-mass systems of this type, it is customary to adopt the convention that down is positive. Thus, a positive displacement indicates the mass is *below* the equilibrium point, whereas a negative displacement indicates the mass is *above* equilibrium. Displacement is usually given in feet in the English system or meters in the metric system.

Consider the forces acting on the mass. The force of gravity is given by $mg\text{.}$ In the English system, mass is in slugs and the acceleration resulting from gravity is in feet per second squared. The acceleration resulting from gravity is constant, so in the English system, $g=32$ ft/sec². Recall that 1 slug-foot/sec² is a pound, so the expression *mg* can be expressed in pounds. Metric system units are kilograms for mass and m/sec² for gravitational acceleration. In the metric system, we have $g=9.8$ m/sec².

According to Hooke’s law, the restoring force of the spring is proportional to the displacement and acts in the opposite direction from the displacement, so the restoring force is given by $-k(s+x).$ The spring constant is given in pounds per foot in the English system and in newtons per meter in the metric system.

Now, by Newton’s second law, the sum of the forces on the system (gravity plus the restoring force) is equal to mass times acceleration, so we have

$$\begin{matrix}m{x}^{\prime\prime } & =-k(s+x)+mg\\ & =-ks-kx+mg\text{.}\end{matrix}$$

However, by the way we have defined our equilibrium position, $mg=ks,$ the differential equation becomes

$$m{x}^{\prime\prime }+kx=0.$$

It is convenient to rearrange this equation and introduce a new variable, called the angular frequency, $omega\text{.}$ Letting $omega=\sqrt{k\text{/}m},$ we can write the equation as

$${x}^{\prime\prime }+{omega}^{2}x=0.$$

This differential equation has the general solution

$$x(t)={c}_{1}\cos  \;omegat+{c}_{2}\sin  \;omegat,$$

which gives the position of the mass at any point in time. The motion of the mass is called *simple harmonic motion*. The period of this motion (the time it takes to complete one oscillation) is $T=\frac{2pi}{omega}$ and the frequency is $f=\frac{1}{T}=\frac{omega}{2pi}$ (Figure 7.2).

![A graph of vertical displacement versus time for simple harmonic motion.](images/CNX_Calc_Figure_17_03_002.jpg)

**Example 7.17.** *Simple Harmonic Motion.* Assume an object weighing 2 lb stretches a spring 6 in. Find the equation of motion if the spring is released from the equilibrium position with an upward velocity of 16 ft/sec. What is the period of the motion?

**Solution.** We first need to find the spring constant. We have

$$\begin{matrix}mg & = & ks\\2 & = & k(\frac{1}{2})\\k & = & 4.\end{matrix}$$

We also know that weight *W* equals the product of mass *m* and the acceleration due to gravity *g*. In English units, the acceleration due to gravity is 32 ft/sec².

$$\begin{matrix}W & = & mg\\2 & = & m(32)\\m & = & \frac{1}{16}\end{matrix}$$

Thus, the differential equation representing this system is

$$\frac{1}{16}{x}^{\prime\prime }+4x=0.$$

Multiplying through by 16, we get ${x}^{\prime\prime }+64x=0,$ which can also be written in the form ${x}^{\prime\prime }+({8}^{2})x=0.$ This equation has the general solution

$$x(t)={c}_{1}\cos  \;(8t)+{c}_{2}\sin  \;(8t).$$

The mass was released from the equilibrium position, so $x(0)=0,$ and it had an initial upward velocity of 16 ft/sec, so ${x}^{\prime }(0)=-16.$ Applying these initial conditions to solve for ${c}_{1}$ and ${c}_{2}.$ gives

$$x(t)=-2\;\sin  \;8t\text{.}$$

The period of this motion is $\frac{2pi}{8}=\frac{pi}{4}$ sec.

**Checkpoint 7.15.** A 200-g mass stretches a spring 5 cm. Find the equation of motion of the mass if it is released from rest from a position 10 cm below the equilibrium position. What is the frequency of this motion?

**Solution.** $x(t)=0.1\;\cos  \;(14t)$ (in meters); frequency is $\frac{14}{2pi}$ Hz.

**Hint.** First find the spring constant.

Writing the general solution in the form $x(t)={c}_{1}\cos  \;(omegat)+{c}_{2}\sin  \;(omegat)$ has some advantages. It is easy to see the link between the differential equation and the solution, and the period and frequency of motion are evident. This form of the function tells us very little about the amplitude of the motion, however. In some situations, we may prefer to write the solution in the form

$$x(t)=A\;\sin  \;(omegat+varphi).$$

Although the link to the differential equation is not as explicit in this case, the period and frequency of motion are still evident. Furthermore, the amplitude of the motion, *A*, is obvious in this form of the function. The constant $varphi$ is called a *phase shift* and has the effect of shifting the graph of the function to the left or right.

To convert the solution to this form, we want to find the values of *A* and $varphi$ such that

$${c}_{1}\cos  \;(omegat)+{c}_{2}\sin  \;(omegat)=A\;\sin  \;(omegat+varphi).$$

We first apply the trigonometric identity

$$\sin  (alpha+beta)=\sin  \;alpha\;\cos  \;beta+\cos  \;alpha\;\sin  \;beta$$

to get

$$\begin{matrix}{c}_{1}\cos  \;(omegat)+{c}_{2}\sin  \;(omegat) & =A(\sin  \;(omegat)\;\cos  \;varphi+\cos  \;(omegat)\;\sin  \;varphi)\\ & =A\;\sin  \;varphi(\cos  \;(omegat))+A\;\cos  \;varphi(\sin  \;(omegat)).\end{matrix}$$

Thus,

$${c}_{1}=A\;\sin  \;varphi\;\text{and}\;{c}_{2}=A\;\cos  \;varphi\text{.}$$

If we square both of these equations and add them together, we get

$$\begin{matrix}{c}_{1}^{2}+{c}_{2}^{2} & ={A}^{2}{\sin  }^{2}varphi+{A}^{2}{\cos  }^{2}varphi\\ & ={A}^{2}({\sin  }^{2}varphi+{\cos  }^{2}varphi)\\ & ={A}^{2}.\end{matrix}$$

Thus,

$$A=\sqrt{{c}_{1}^{2}+{c}_{2}^{2}}.$$

Now, to find $varphi,$ go back to the equations for ${c}_{1}$ and ${c}_{2},$ but this time, divide the first equation by the second equation to get

$$\begin{matrix}\frac{{c}_{1}}{{c}_{2}} & =\frac{A\;\sin  \;varphi}{A\;\cos  \;varphi}\\ & =\tan  \;varphi\text{.}\end{matrix}$$

Then,

$$\tan  \;varphi=\frac{{c}_{1}}{{c}_{2}}.$$

We summarize this finding in the following theorem.

> **Solution to the Equation for Simple Harmonic Motion.** The function $x(t)={c}_{1}\cos  \;(omegat)+{c}_{2}\sin  \;(omegat)$ can be written in the form $x(t)=A\;\sin  \;(omegat+varphi),$ where $A=\sqrt{{c}_{1}^{2}+{c}_{2}^{2}}$ and $\tan  \;varphi=\frac{{c}_{1}}{{c}_{2}}.$

Note that when using the formula $\tan  \;varphi=\frac{{c}_{1}}{{c}_{2}}$ to find $varphi,$ we must take care to ensure $varphi$ is in the right quadrant (Figure 7.3).

![A graph of vertical displacement versus time for simple harmonic motion with a phase change.](images/CNX_Calc_Figure_17_03_015.jpg)

**Example 7.18.** *Expressing the Solution with a Phase Shift.* Express the following functions in the form $A\;\sin  \;(omegat+varphi).$ What is the frequency of motion? The amplitude?

1. $x(t)=2\;\cos  \;(3t)+\sin  \;(3t)$
2. $x(t)=3\;\cos  \;(2t)-2\;\sin  \;(2t)$

**Solution.** 1. We have
  $$A=\sqrt{{c}_{1}^{2}+{c}_{2}^{2}}=\sqrt{{2}^{2}+{1}^{2}}=\sqrt{5}$$
  and
  $$\tan  \;varphi=\frac{{c}_{1}}{{c}_{2}}=\frac{2}{1}=2.$$
  Note that both ${c}_{1}$ and ${c}_{2}$ are positive, so $varphi$ is in the first quadrant. Thus,
  $$varphi\approx 1.107\;\text{rad,}$$
  so we have
  $$x(t)=2\;\cos  \;(3t)+\sin  \;(3t)=\sqrt{5}\sin  \;(3t+1.107).$$
  The frequency is $\frac{omega}{2pi}=\frac{3}{2pi}\approx 0.477.$ The amplitude is $\sqrt{5}.$
2. We have
  $$A=\sqrt{{c}_{1}^{2}+{c}_{2}^{2}}=\sqrt{{3}^{2}+{2}^{2}}=\sqrt{13}$$
  and
  $$\tan  \;varphi=\frac{{c}_{1}}{{c}_{2}}=\frac{3}{-2}=-\frac{3}{2}.$$
  Note that ${c}_{1}$ is positive but ${c}_{2}$ is negative, so $varphi$ is in the fourth quadrant. Thus,
  $$varphi\approx -0.983\;\text{rad,}$$
  so we have
  $$\begin{matrix}x(t) & =3\;\cos  \;(2t)-2\;\sin  \;(2t)\\ & =\sqrt{13}\sin  \;(2t-0.983).\end{matrix}$$
  The frequency is $\frac{omega}{2pi}=\frac{2}{2pi}\approx 0.318.$ The amplitude is $\sqrt{13}.$

**Checkpoint 7.16.** Express the function $x(t)=\cos  \;(4t)+4\;\sin  \;(4t)$ in the form $A\;\sin  \;(omegat+varphi).$ What is the frequency of motion? The amplitude?

**Solution.** $x(t)=\sqrt{17}\sin  \;(4t+0.245),$ $\text{frequency}=\frac{4}{2pi}\approx 0.637,$ $A=\sqrt{17}$

**Hint.** Use the process from the previous example.

### Damped Vibrations

With the model just described, the motion of the mass continues indefinitely. Clearly, this doesn’t happen in the real world. In the real world, there is almost always some friction in the system, which causes the oscillations to die off slowly—an effect called *damping*. So now let’s look at how to incorporate that damping force into our differential equation.

Physical spring-mass systems almost always have some damping as a result of friction, air resistance, or a physical damper, called a *dashpot* (a pneumatic cylinder; see Figure 7.4).

![A dashpot is a pneumatic cylinder that dampens the motion of an oscillating system.](images/CNX_Calc_Figure_17_03_013.jpg)

Because damping is primarily a friction force, we assume it is proportional to the velocity of the mass and acts in the opposite direction. So the damping force is given by $-b{x}^{\prime }$ for some constant $b>0.$ Again applying Newton’s second law, the differential equation becomes

$$m{x}^{\prime\prime }+b{x}^{\prime }+kx=0.$$

Then the associated characteristic equation is

$$m{lambda}^{2}+blambda+k=0.$$

Applying the quadratic formula, we have

$$lambda=\frac{-b\pm \sqrt{{b}^{2}-4mk}}{2m}.$$

Just as in Second-Order Linear Equations we consider three cases, based on whether the characteristic equation has distinct real roots, a repeated real root, or complex conjugate roots.

#### Case 1: ${b}^{2}>4mk$

In this case, we say the system is *overdamped*. The general solution has the form

$$x(t)={c}_{1}{e}^{{lambda}_{1}t}+{c}_{2}{e}^{{lambda}_{2}t},$$

where both ${lambda}_{1}$ and ${lambda}_{2}$ are less than zero. Because the exponents are negative, the displacement decays to zero over time, usually quite quickly. Overdamped systems do not oscillate (no more than one change of direction), but simply move back toward the equilibrium position. Figure 7.5 shows what typical overdamped behavior looks like.

![Behavior of an overdamped spring-mass system, with no change in direction (a) and only one change in direction (b).](images/CNX_Calc_Figure_17_03_003.jpg)

**Example 7.19.** *Overdamped Spring-Mass System.* A 16-lb mass is attached to a 10-ft spring. When the mass comes to rest in the equilibrium position, the spring measures 15 ft 4 in. The system is immersed in a medium that imparts a damping force equal to $\frac{5}{2}$ times the instantaneous velocity of the mass. Find the equation of motion if the mass is pushed upward from the equilibrium position with an initial upward velocity of 5 ft/sec. What is the position of the mass after 10 sec? Its velocity?

**Solution.** The mass stretches the spring 5 ft 4 in., or $\frac{16}{3}$ ft. Thus, $16=(\frac{16}{3})k,$ so $k=3.$ We also have $m=\frac{16}{32}=\frac{1}{2},$ so the differential equation is

$$\frac{1}{2}{x}^{\prime\prime }+\frac{5}{2}{x}^{\prime }+3x=0.$$

Multiplying through by 2 gives ${x}^{\prime\prime }+5{x}^{\prime }+6x=0,$ which has the general solution

$$x(t)={c}_{1}{e}^{-2t}+{c}_{2}{e}^{-3t}.$$

Applying the initial conditions, $x(0)=0$ and ${x}^{\prime }(0)=-5,$ we get

$$x(t)=-5{e}^{-2t}+5{e}^{-3t}.$$

After 10 sec the mass is at position

$$x(10)=-5{e}^{-20}+5{e}^{-30}\approx -1.0305\;\times \;{10}^{-8}\approx 0,$$

so it is, effectively, at the equilibrium position. We have ${x}^{\prime }(t)=10{e}^{-2t}-15{e}^{-3t},$ so after 10 sec the mass is moving at a velocity of

$${x}^{\prime }(10)=10{e}^{-20}-15{e}^{-30}\approx 2.061\;\times \;{10}^{-8}\approx 0.$$

After only 10 sec, the mass is barely moving.

**Checkpoint 7.17.** A 2-kg mass is attached to a spring with spring constant 24 N/m. The system is then immersed in a medium imparting a damping force equal to 16 times the instantaneous velocity of the mass. Find the equation of motion if it is released from rest at a point 40 cm below equilibrium.

**Solution.** $x(t)=0.6{e}^{-2t}-0.2{e}^{-6t}$

**Hint.** Follow the process from the previous example.

#### Case 2: ${b}^{2}=4mk$

In this case, we say the system is *critically damped*. The general solution has the form

$$x(t)={c}_{1}{e}^{{lambda}_{1}t}+{c}_{2}t{e}^{{lambda}_{1}t},$$

where ${lambda}_{1}$ is less than zero. The motion of a critically damped system is very similar to that of an overdamped system. It does not oscillate. However, with a critically damped system, if the damping is reduced even a little, oscillatory behavior results. From a practical perspective, physical systems are almost always either overdamped or underdamped (case 3, which we consider next). It is impossible to fine-tune the characteristics of a physical system so that ${b}^{2}$ and $4mk$ are exactly equal. Figure 7.6 shows what typical critically damped behavior looks like.

![Behavior of a critically damped spring-mass system. The system graphed in part (a) has more damping than the system graphed in part (b).](images/CNX_Calc_Figure_17_03_004.jpg)

**Example 7.20.** *Critically Damped Spring-Mass System.* A 1-kg mass stretches a spring 20 cm. The system is attached to a dashpot that imparts a damping force equal to 14 times the instantaneous velocity of the mass. Find the equation of motion if the mass is released from equilibrium with an upward velocity of 3 m/sec.

**Solution.** We have $mg=1(9.8)=0.2k,$ so $k=49.$ Then, the differential equation is

$${x}^{\prime\prime }+14{x}^{\prime }+49x=0,$$

which has general solution

$$x(t)={c}_{1}{e}^{-7t}+{c}_{2}t{e}^{-7t}.$$

Applying the initial conditions $x(0)=0$ and ${x}^{\prime }(0)=-3$ gives

$$x(t)=-3t{e}^{-7t}.$$

**Checkpoint 7.18.** A 1-lb weight stretches a spring 6 in., and the system is attached to a dashpot that imparts a damping force equal to half the instantaneous velocity of the mass. Find the equation of motion if the mass is released from rest at a point 6 in. below equilibrium.

**Solution.** $x(t)=\frac{1}{2}{e}^{-8t}+4t{e}^{-8t}$

**Hint.** First find the spring constant.

#### Case 3: ${b}^{2}<4mk$

In this case, we say the system is *underdamped*. The general solution has the form

$$x(t)={e}^{alphat}({c}_{1}\cos  \;(betat)+{c}_{2}\sin  \;(betat)),$$

where $alpha$ is less than zero. Underdamped systems do oscillate because of the sine and cosine terms in the solution. However, the exponential term dominates eventually, so the amplitude of the oscillations decreases over time. Figure 7.7 shows what typical underdamped behavior looks like.

![Behavior of an underdamped spring-mass system.](images/CNX_Calc_Figure_17_03_005.jpg)

Note that for all damped systems, $\lim_{t\to \infty }x(t)=0.$ The system always approaches the equilibrium position over time.

**Example 7.21.** *Underdamped Spring-Mass System.* A 16-lb weight stretches a spring 3.2 ft. Assume the damping force on the system is equal to the instantaneous velocity of the mass. Find the equation of motion if the mass is released from rest at a point 9 in. below equilibrium.

**Solution.** We have $k=\frac{16}{3.2}=5$ and $m=\frac{16}{32}=\frac{1}{2},$ so the differential equation is

$$\frac{1}{2}{x}^{\prime\prime }+{x}^{\prime }+5x=0,\;\text{or}\;{x}^{\prime\prime }+2{x}^{\prime }+10x=0.$$

This equation has the general solution

$$x(t)={e}^{-t}({c}_{1}\cos  \;(3t)+{c}_{2}\sin  \;(3t)).$$

Applying the initial conditions, $x(0)=\frac{3}{4}$ and ${x}^{\prime }(0)=0,$ we get

$$x(t)={e}^{-t}(\frac{3}{4}\;\cos  \;(3t)+\frac{1}{4}\;\sin  \;(3t)).$$

**Checkpoint 7.19.** A 1-kg mass stretches a spring 49 cm. The system is immersed in a medium that imparts a damping force equal to four times the instantaneous velocity of the mass. Find the equation of motion if the mass is released from rest at a point 24 cm above equilibrium.

**Solution.** $x(t)=-0.24{e}^{-2t}\cos  \;(4t)-0.12{e}^{-2t}\sin  \;(4t)$

**Hint.** First find the spring constant.

**Example 7.22.** *Chapter Opener: Modeling a Motorcycle Suspension System.* ![(credit: modification of work by nSeika, Flickr)](images/CNX_Calc_Figure_17_03_017.jpg)

For motocross riders, the suspension systems on their motorcycles are very important. The off-road courses on which they ride often include jumps, and losing control of the motorcycle when they land could cost them the race.

This suspension system can be modeled as a damped spring-mass system. We define our frame of reference with respect to the frame of the motorcycle. Assume the end of the shock absorber attached to the motorcycle frame is fixed. Then, the “mass” in our spring-mass system is the motorcycle wheel. We measure the position of the wheel with respect to the motorcycle frame. This may seem counterintuitive, since, in many cases, it is actually the motorcycle frame that moves, but this frame of reference preserves the development of the differential equation that was done earlier. As with earlier development, we define the downward direction to be positive.

When the motorcycle is lifted by its frame, the wheel hangs freely and the spring is uncompressed. This is the spring’s natural position. When the motorcycle is placed on the ground and the rider mounts the motorcycle, the spring compresses and the system is in the equilibrium position (Figure 7.9).

![We can use a spring-mass system to model a motorcycle suspension.](images/CNX_Calc_Figure_17_03_014.jpg)

This system can be modeled using the same differential equation we used before:

$$m{x}^{\prime\prime }+b{x}^{\prime }+kx=0.$$

A motocross motorcycle weighs 204 lb, and we assume a rider weight of 180 lb. When the rider mounts the motorcycle, the suspension compresses 4 in., then comes to rest at equilibrium. The suspension system provides damping equal to 240 times the instantaneous vertical velocity of the motorcycle (and rider).

1. Set up the differential equation that models the behavior of the motorcycle suspension system.
2. We are interested in what happens when the motorcycle lands after taking a jump. Let time $t=0$ denote the time when the motorcycle first contacts the ground. If the motorcycle hits the ground with a velocity of 10 ft/sec downward, find the equation of motion of the motorcycle after the jump.
3. Graph the equation of motion over the first second after the motorcycle hits the ground.

**Solution.** 1. We have defined equilibrium to be the point where $mg=ks,$ so we have
  $$\begin{matrix}mg & = & ks\\384 & = & k(\frac{1}{3})\\k & = & 1152.\end{matrix}$$
  We also have
  $$\begin{matrix}W & = & mg\\384 & = & m(32)\\m & = & 12.\end{matrix}$$
  Therefore, the differential equation that models the behavior of the motorcycle suspension is
  $$12{x}^{\prime\prime }+240{x}^{\prime }+1152x=0.$$
  Dividing through by 12, we get
  $${x}^{\prime\prime }+20{x}^{\prime }+96x=0.$$
2. The differential equation found in part a. has the general solution
  $$x(t)={c}_{1}{e}^{-8t}+{c}_{2}{e}^{-12t}.$$
  Now, to determine our initial conditions, we consider the position and velocity of the motorcycle wheel when the wheel first contacts the ground. Since the motorcycle was in the air prior to contacting the ground, the wheel was hanging freely and the spring was uncompressed. Therefore the wheel is 4 in. $(\frac{1}{3}\;\text{ft})$ below the equilibrium position (with respect to the motorcycle frame), and we have $x(0)=\frac{1}{3}.$ According to the problem statement, the motorcycle has a velocity of 10 ft/sec downward when the motorcycle contacts the ground, so ${x}^{\prime }(0)=10.$ Applying these initial conditions, we get ${c}_{1}=\frac{7}{2}$ and ${c}_{2}=-(\frac{19}{6}),$ so the equation of motion is
  $$x(t)=\frac{7}{2}{e}^{-8t}-\frac{19}{6}{e}^{-12t}.$$
3. The graph is shown in Figure 7.10.
  images/CNX_Calc_Figure_17_03_012.jpg

> **Landing Vehicle.** NASA is planning a mission to Mars. To save money, engineers have decided to adapt one of the moon landing vehicles for the new mission. However, they are concerned about how the different gravitational forces will affect the suspension system that cushions the craft when it touches down. The acceleration resulting from gravity on the moon is 1.6 m/sec², whereas on Mars it is 3.7 m/sec².
> The suspension system on the craft can be modeled as a damped spring-mass system. In this case, the spring is below the moon lander, so the spring is slightly compressed at equilibrium, as shown in Figure 7.11.
> ![The landing craft suspension can be represented as a damped spring-mass system. (credit “lander”: NASA)](images/CNX_Calc_Figure_17_03_007.jpg)
> We retain the convention that down is positive. Despite the new orientation, an examination of the forces affecting the lander shows that the same differential equation can be used to model the position of the landing craft relative to equilibrium:
> $$m{x}^{\prime\prime }+b{x}^{\prime }+kx=0,$$
> where *m* is the mass of the lander, *b* is the damping coefficient, and *k* is the spring constant.
> 1. The lander has a mass of 15,000 kg and the spring is 2 m long when uncompressed. The lander is designed to compress the spring 0.5 m to reach the equilibrium position under lunar gravity. The dashpot imparts a damping force equal to 48,000 times the instantaneous velocity of the lander. Set up the differential equation that models the motion of the lander when the craft lands on the moon.
> 2. Let time $t=0$ denote the instant the lander touches down. The rate of descent of the lander can be controlled by the crew, so that it is descending at a rate of 2 m/sec when it touches down. Find the equation of motion of the lander on the moon.
> 3. If the lander is traveling too fast when it touches down, it could fully compress the spring and “bottom out.” Bottoming out could damage the landing craft and must be avoided at all costs. Graph the equation of motion found in part 2. If the spring is 0.5 m long when fully compressed, will the lander be in danger of bottoming out?
> 4. Assuming NASA engineers make no adjustments to the spring or the damper, how far does the lander compress the spring to reach the equilibrium position under Martian gravity?
> 5. If the lander crew uses the same procedures on Mars as on the moon, and keeps the rate of descent to 2 m/sec, will the lander bottom out when it lands on Mars?
> 6. What adjustments, if any, should the NASA engineers make to use the lander safely on Mars?

### Forced Vibrations

The last case we consider is when an external force acts on the system. In the case of the motorcycle suspension system, for example, the bumps in the road act as an external force acting on the system. Another example is a spring hanging from a support; if the support is set in motion, that motion would be considered an external force on the system. We model these forced systems with the nonhomogeneous differential equation

$$m{x}^{\prime\prime }+b{x}^{\prime }+kx=f(t),$$

where the external force is represented by the $f(t)$ term. As we saw in Nonhomogeneous Linear Equations, differential equations such as this have solutions of the form

$$x(t)={c}_{1}{x}_{1}(t)+{c}_{2}{x}_{2}(t)+{x}_{p}(t),$$

where ${c}_{1}{x}_{1}(t)+{c}_{2}{x}_{2}(t)$ is the general solution to the complementary equation and ${x}_{p}(t)$ is a particular solution to the nonhomogeneous equation. If the system is damped, $\lim_{t\to \infty }{c}_{1}{x}_{1}(t)+{c}_{2}{x}_{2}(t)=0.$ Since these terms do not affect the long-term behavior of the system, we call this part of the solution the *transient solution***.** The long-term behavior of the system is determined by ${x}_{p}(t),$ so we call this part of the solution the *steady-state solution*.

> This [website](http://www.openstax.org/l/20_Oscillations) shows a simulation of forced vibrations.

**Example 7.23.** *Forced Vibrations.* A mass of 1 slug stretches a spring 2 ft and comes to rest at equilibrium. The system is attached to a dashpot that imparts a damping force equal to eight times the instantaneous velocity of the mass. Find the equation of motion if an external force equal to $f(t)=8\;\sin  \;(4t)$ is applied to the system beginning at time $t=0.$ What is the transient solution? What is the steady-state solution?

**Solution.** We have $mg=1(32)=2k,$ so $k=16$ and the differential equation is

$${x}^{\prime\prime }+8{x}^{\prime }+16x=8\;\sin  \;(4t).$$

The general solution to the complementary equation is

$${c}_{1}{e}^{-4t}+{c}_{2}t{e}^{-4t}.$$

Assuming a particular solution of the form ${x}_{p}(t)=A\;\cos  \;(4t)+B\;\sin  \;(4t)$ and using the method of undetermined coefficients, we find ${x}_{p}(t)=-\frac{1}{4}\;\cos  \;(4t),$ so

$$x(t)={c}_{1}{e}^{-4t}+{c}_{2}t{e}^{-4t}-\frac{1}{4}\;\cos  \;(4t).$$

At $t=0,$ the mass is at rest in the equilibrium position, so $x(0)={x}^{\prime }(0)=0.$ Applying these initial conditions to solve for ${c}_{1}$ and ${c}_{2},$ we get

$$x(t)=\frac{1}{4}{e}^{-4t}+t{e}^{-4t}-\frac{1}{4}\;\cos  \;(4t).$$

The transient solution is $\frac{1}{4}{e}^{-4t}+t{e}^{-4t}.$ The steady-state solution is $-\frac{1}{4}\;\cos  \;(4t).$

**Checkpoint 7.20.** A mass of 2 kg is attached to a spring with constant 32 N/m and comes to rest in the equilibrium position. Beginning at time $t=0,$ an external force equal to$f(t)=68{e}^{-2t}\cos  \;(4t)$ is applied to the system. Find the equation of motion if there is no damping. What is the transient solution? What is the steady-state solution?

**Solution.** $x(t)=-\frac{1}{2}\;\cos  \;(4t)+\frac{9}{4}\;\sin  \;(4t)+\frac{1}{2}{e}^{-2t}\cos  \;(4t)-2{e}^{-2t}\sin  \;(4t)$ 
$\text{Transient solution:}\;\frac{1}{2}{e}^{-2t}\cos  \;(4t)-2{e}^{-2t}\sin  \;(4t)$ 
$\text{Steady-state solution:}\;-\frac{1}{2}\;\cos  \;(4t)+\frac{9}{4}\;\sin  \;(4t)$

**Hint.** Find the particular solution *before* applying the initial conditions.

> **Resonance.** Consider an undamped system exhibiting simple harmonic motion. In the real world, we never truly have an undamped system; –some damping always occurs. For theoretical purposes, however, we could imagine a spring-mass system contained in a vacuum chamber. With no air resistance, the mass would continue to move up and down indefinitely.
> The frequency of the resulting motion, given by $f=\frac{1}{T}=\frac{omega}{2pi},$ is called the *natural frequency of the system*. If an external force acting on the system has a frequency close to the natural frequency of the system, a phenomenon called *resonance* results. The external force reinforces and amplifies the natural motion of the system.
> 1. Consider the differential equation ${x}^{\prime\prime }+x=0.$ Find the general solution. What is the natural frequency of the system?
> 2. Now suppose this system is subjected to an external force given by $f(t)=5\;\cos  \;t\text{.}$ Solve the initial-value problem ${x}^{\prime\prime }+x=5\;\cos  \;t,$ $x(0)=0,$ ${x}^{\prime }(0)=1.$
> 3. Graph the solution. What happens to the behavior of the system over time?
> 4. In the real world, there is always some damping. However, if the damping force is weak, and the external force is strong enough, real-world systems can still exhibit resonance. One of the most famous examples of resonance is the collapse of the Tacoma Narrows Bridge on November 7, 1940. The bridge had exhibited strange behavior ever since it was built. The roadway had a strange “bounce” to it. On the day it collapsed, a strong windstorm caused the roadway to twist and ripple violently. The bridge was unable to withstand these forces and it ultimately collapsed. Experts believe the windstorm exerted forces on the bridge that were very close to its natural frequency, and the resulting resonance ultimately shook the bridge apart. 
>
> This [website](http://www.openstax.org/l/20_TacomaNarrow) contains more information about the collapse of the Tacoma Narrows Bridge.
>
>
> During the short time the Tacoma Narrows Bridge stood, it became quite a tourist attraction. Several people were on site the day the bridge collapsed, and one of them caught the collapse on film. Watch the [video](http://www.openstax.org/l/20_TacomaNarro2) to see the collapse.
> 5. Another real-world example of resonance is a singer shattering a crystal wineglass when she sings just the right note. When someone taps a crystal wineglass or wets a finger and runs it around the rim, a tone can be heard. That note is created by the wineglass vibrating at its natural frequency. If a singer then sings that same note at a high enough volume, the glass shatters as a result of resonance. 
>
> The TV show *Mythbusters* aired an episode on this phenomenon. Adam Savage described the experience. Watch this [video](http://www.openstax.org/l/20_glass2) for his account.

### The *RLC* Series Circuit

Consider an electrical circuit containing a resistor, an inductor, and a capacitor, as shown in Figure 7.9. Such a circuit is called an *RLC* series circuit. *RLC* circuits are used in many electronic systems, most notably as tuners in AM/FM radios. The tuning knob varies the capacitance of the capacitor, which in turn tunes the radio. Such circuits can be modeled by second-order, constant-coefficient differential equations.

Let $I(t)$ denote the current in the *RLC* circuit and $q(t)$ denote the charge on the capacitor. Furthermore, let *L* denote inductance in henrys (H), *R* denote resistance in ohms $(\Omega ),$ and *C* denote capacitance in farads (F). Last, let $E(t)$ denote electric potential in volts (V).

Kirchhoff’s voltage rule states that the sum of the voltage drops around any closed loop must be zero. So, we need to consider the voltage drops across the inductor (denoted ${E}_{L}$), the resistor (denoted ${E}_{R}$), and the capacitor (denoted ${E}_{C}$). Because the *RLC* circuit shown in Figure 7.9 includes a voltage source, $E(t),$ which adds voltage to the circuit, we have ${E}_{L}+{E}_{R}+{E}_{C}=E(t).$

We present the formulas below without further development. Those of you interested in the derivation of these formulas should consult a physics text. Using Faraday’s law and Lenz’s law, the voltage drop across an inductor can be shown to be proportional to the instantaneous rate of change of current, with proportionality constant *L*. Thus,

$${E}_{L}=L\frac{dI}{dt}.$$

Next, according to Ohm’s law, the voltage drop across a resistor is proportional to the current passing through the resistor, with proportionality constant *R*. Therefore,

$${E}_{R}=RI\text{.}$$

Last, the voltage drop across a capacitor is proportional to the charge, *q*, on the capacitor, with proportionality constant $1\text{/}C.$ Thus,

$${E}_{C}=\frac{1}{C}q\text{.}$$

Adding these terms together, we get

$$L\frac{dI}{dt}+RI+\frac{1}{C}q=E(t).$$

Noting that $I=(dq)\text{/}(dt),$ this becomes

$$L\frac{{d}^{2}q}{d{t}^{2}}+R\frac{dq}{dt}+\frac{1}{C}q=E(t).$$

Mathematically, this system is analogous to the spring-mass systems we have been examining in this section.

![An *RLC* series circuit can be modeled by the same differential equation as a mass-spring system.](images/CNX_Calc_Figure_17_03_010.jpg)

**Example 7.24.** *The *RLC* Series Circuit.* Find the charge on the capacitor in an *RLC* series circuit where $L=5\text{/}3$ H, $R=10\Omega ,$ $C=1\text{/}30$ F, and $E(t)=300$ V. Assume the initial charge on the capacitor is 0 C and the initial current is 9 A. What happens to the charge on the capacitor over time?

**Solution.** We have

$$\begin{matrix}\\\\L\frac{{d}^{2}q}{d{t}^{2}}+R\frac{dq}{dt}+\frac{1}{C}q & = & E(t)\\\frac{5}{3}\;\frac{{d}^{2}q}{d{t}^{2}}+10\frac{dq}{dt}+30q & = & 300\\\frac{{d}^{2}q}{d{t}^{2}}+6\frac{dq}{dt}+18q & = & 180.\end{matrix}$$

The general solution to the complementary equation is

$${e}^{-3t}({c}_{1}\cos  \;(3t)+{c}_{2}\sin  \;(3t)).$$

Assume a particular solution of the form ${q}_{p}=A,$ where $A$ is a constant. Using the method of undetermined coefficients, we find $A=10.$ So,

$$q(t)={e}^{-3t}({c}_{1}\cos  \;(3t)+{c}_{2}\sin  \;(3t))+10.$$

Applying the initial conditions $q(0)=0$ and $i(0)=((dq)\text{/}(dt))(0)=9,$ we find ${c}_{1}=-10$ and ${c}_{2}=-7.$ So the charge on the capacitor is

$$q(t)=-10{e}^{-3t}\cos  \;(3t)-7{e}^{-3t}\sin  \;(3t)+10.$$

Looking closely at this function, we see the first two terms will decay over time (as a result of the negative exponent in the exponential function). Therefore, the capacitor eventually approaches a steady-state charge of 10 C.

**Checkpoint 7.21.** Find the charge on the capacitor in an *RLC* series circuit where $L=1\text{/}5$ H, $R=2\text{/}5\Omega ,$ $C=1\text{/}2$ F, and $E(t)=50$ V. Assume the initial charge on the capacitor is 0 C and the initial current is 4 A.

**Solution.** $q(t)=-25{e}^{-t}\cos  \;(3t)-7{e}^{-t}\sin  \;(3t)+25$

**Hint.** Remember, ${E}_{L}=L((dI)\text{/}(dt)).$

### Key Concepts

- Second-order constant-coefficient differential equations can be used to model spring-mass systems.
- An examination of the forces on a spring-mass system results in a differential equation of the form
  $$m{x}^{\prime\prime }+b{x}^{\prime }+kx=f(t),$$
  where $m$ represents the mass, $b$ is the coefficient of the damping force, $k$ is the spring constant, and $f(t)$ represents any net external forces on the system.
- If $b=0,$ there is no damping force acting on the system, and simple harmonic motion results. If $b\ne 0,$ the behavior of the system depends on whether ${b}^{2}-4mk>0,$ ${b}^{2}-4mk=0,$ or ${b}^{2}-4mk<0.$
- If ${b}^{2}-4mk>0,$ the system is overdamped and does not exhibit oscillatory behavior.
- If ${b}^{2}-4mk=0,$ the system is critically damped. It does not exhibit oscillatory behavior, but any slight reduction in the damping would result in oscillatory behavior.
- If ${b}^{2}-4mk<0,$ the system is underdamped. It exhibits oscillatory behavior, but the amplitude of the oscillations decreases over time.
- If $f(t)\ne 0,$ the solution to the differential equation is the sum of a transient solution and a steady-state solution. The steady-state solution governs the long-term behavior of the system.
- The charge on the capacitor in an *RLC* series circuit can also be modeled with a second-order constant-coefficient differential equation of the form
  $$L\frac{{d}^{2}q}{d{t}^{2}}+R\frac{dq}{dt}+\frac{1}{C}q=E(t),$$
  where *L* is the inductance, *R* is the resistance, *C* is the capacitance, and $E(t)$ is the voltage source.

### Key Equations

|  |  |
|---|---|
| **Equation of simple harmonic motion** | ${x}^{\prime\prime }+{omega}^{2}x=0$ |
| **Solution for simple harmonic motion** | $x(t)={c}_{1}\cos  \;(omegat)+{c}_{2}\sin  \;(omegat)$ |
| **Alternative form of solution for SHM** | $x(t)=A\;\sin  \;(omegat+varphi)$ |
| **Forced harmonic motion** | $m{x}^{\prime\prime }+b{x}^{\prime }+kx=f(t)$ |
| **Charge in a** ***RLC*** **series circuit** | $L\frac{{d}^{2}q}{d{t}^{2}}+R\frac{dq}{dt}+\frac{1}{C}q=E(t)$ |

### Exercises

**1.** A mass weighing 4 lb stretches a spring 8 in. Find the equation of motion if the spring is released from the equilibrium position with a downward velocity of 12 ft/sec. What is the period and frequency of the motion?

**2.** A mass weighing 2 lb stretches a spring 2 ft. Find the equation of motion if the spring is released from 2 in. below the equilibrium position with an upward velocity of 8 ft/sec. What is the period and frequency of the motion?

**Solution.** ${x}^{\prime\prime }+16x=0,$ $x(t)=\frac{1}{6}\;\cos  \;(4t)-2\;\sin  \;(4t)\text{,}$ period $=\frac{pi}{2}\;\sec  ,$ frequency $=\frac{2}{pi}\;\text{Hz}$

**3.** A 100-g mass stretches a spring 0.1 m. Find the equation of motion of the mass if it is released from rest from a position 20 cm below the equilibrium position. What is the frequency of this motion?

**4.** A 400-g mass stretches a spring 5 cm. Find the equation of motion of the mass if it is released from rest from a position 15 cm below the equilibrium position. What is the frequency of this motion?

**Solution.** ${x}^{\prime\prime }+196x=0,$ $x(t)=0.15\;\cos  \;(14t)\text{,}$ period $=\frac{pi}{7}\;\sec  ,$ frequency $=\frac{7}{pi}\;\text{Hz}$

**5.** A block has a mass of 9 kg and is attached to a vertical spring with a spring constant of 0.25 N/m. The block is stretched 0.75 m below its equilibrium position and released.

1. Find the position function $x(t)$ of the block.
2. Find the period and frequency of the vibration.
3. Sketch a graph of $x(t).$
4. At what time does the block first pass through the equilibrium position?

**6.** A block has a mass of 5 kg and is attached to a vertical spring with a spring constant of 20 N/m. The block is released from the equilibrium position with a downward velocity of 10 m/sec.

1. Find the position function $x(t)$ of the block.
2. Find the period and frequency of the vibration.
3. Sketch a graph of $x(t).$
4. At what time does the block first pass through the equilibrium position?

**Solution.** a. $x(t)=5\;\sin  \;(2t)$ b. period $=pi\;\sec  ,$ frequency $=\frac{1}{pi}\;\text{Hz}$ c.

![This figure is the graph of a function. It is a periodic function with consistent amplitude. The horizontal axis is labeled in increments of 1. The vertical axis is labeled in increments of 1.5.](images/CNX_Calc_Figure_17_03_202.jpg)

d. $t=\frac{pi}{2}\;\sec$

**7.** A 1-kg mass is attached to a vertical spring with a spring constant of 21 N/m. The resistance in the spring-mass system is equal to 10 times the instantaneous velocity of the mass.

1. Find the equation of motion if the mass is released from a position 2 m below its equilibrium position with a downward velocity of 2 m/sec.
2. Graph the solution and determine whether the motion is overdamped, critically damped, or underdamped.

**8.** An 800-lb weight (25 slugs) is attached to a vertical spring with a spring constant of 226 lb/ft. The system is immersed in a medium that imparts a damping force equal to 10 times the instantaneous velocity of the mass.

1. Find the equation of motion if it is released from a position 20 ft below its equilibrium position with a downward velocity of 41 ft/sec.
2. Graph the solution and determine whether the motion is overdamped, critically damped, or underdamped.

**Solution.** a. $x(t)={e}^{-t\text{/}5}(20\;\cos  \;(3t)+15\;\sin  \;(3t))$ b. underdamped

**9.** A 9-kg mass is attached to a vertical spring with a spring constant of 16 N/m. The system is immersed in a medium that imparts a damping force equal to 24 times the instantaneous velocity of the mass.

1. Find the equation of motion if it is released from its equilibrium position with an upward velocity of 4 m/sec.
2. Graph the solution and determine whether the motion is overdamped, critically damped, or underdamped.

**10.** A 1-kg mass stretches a spring 61.25 cm. The resistance in the spring-mass system is equal to eight times the instantaneous velocity of the mass.

1. Find the equation of motion if the mass is released from a position 5 m below its equilibrium position with an upward velocity of 10 m/sec.
2. Determine whether the motion is overdamped, critically damped, or underdamped.

**Solution.** a. $x(t)={e}^{-4t}(-5\cos 11.866t - 0.834\sin 11.866t)$ b. underdamped

**11.** A 32-lb weight (1 slug) stretches a vertical spring 128 in. The resistance in the spring-mass system is equal to four times the instantaneous velocity of the mass.

1. Find the equation of motion if it is released from its equilibrium position with a downward velocity of 12 ft/sec.
2. Determine whether the motion is overdamped, critically damped, or underdamped.

**12.** A 64-lb weight is attached to a vertical spring with a spring constant of 4.625 lb/ft. The resistance in the spring-mass system is equal to the instantaneous velocity. The weight is set in motion from a position 1 ft below its equilibrium position with an upward velocity of 2 ft/sec. Is the mass above or below the equilibrium position at the end of $pi$ sec? By what distance?

**Solution.** $x(pi)=\frac{7{e}^{-pi\text{/}4}}{6}$ ft below

**13.** A mass that weighs 8 lb stretches a spring 6 inches. The system is acted on by an external force of $8\;\sin  \;8t$ lb. If the mass is pulled down 3 inches and then released, determine the position of the mass at any time.

**14.** A mass that weighs 6 lb stretches a spring 3 in. The system is acted on by an external force of $8\;\sin  \;(4t)$ lb. If the mass is pulled down 1 inch and then released, determine the position of the mass at any time.

**Solution.** $x(t)=\frac{1}{2}\;\cos  \;(8\sqrt{2}t)-\frac{4\sqrt{2}}{21}\sin  \left( 8\sqrt{2}\mathrm{t} \right)+\frac{8}{21}\sin  \left( 8\sqrt{2}\mathrm{t} \right)$

**15.** Find the charge on the capacitor in an *RLC* series circuit where $L=40$ H, $R=30\Omega ,$ $C=1\text{/}200$ F, and $E(t)=200$ V. Assume the initial charge on the capacitor is 7 C and the initial current is 0 A.

**16.** Find the charge on the capacitor in an *RLC* series circuit where $L=2$ H, $R=24\Omega ,$ $C=0.005$ F, and $E(t)=12\;\sin  \;10t$ V. Assume the initial charge on the capacitor is 0.001 C and the initial current is 0 A.

**Solution.** $q(t)={e}^{-6t}(0.051\;\cos  \;(8t)+0.03825\;\sin  \;(8t))-\frac{1}{20}\;\cos  \;(10t)$

**17.** A series circuit consists of a device where $L=1$ H, $R=20\Omega ,$ $C=0.002$ F, and $E(t)=12$ V. If the initial charge and current are both zero, find the charge and current at time *t*.

**18.** A series circuit consists of a device where $L=\frac{1}{2}$ H, $R=10\Omega ,$ $C=\frac{1}{50}$ F, and $E(t)=250$ V. If the initial charge on the capacitor is 0 C and the initial current is 18 A, find the charge and current at time *t*.

**Solution.** $q(t)={e}^{-10t}(-32t-5)+5,\;\;I(t)=2{e}^{-10t}(160t+9)$

### Key Terms

- ***RLC* series circuit** — a complete electrical path consisting of a resistor, an inductor, and a capacitor; a second-order, constant-coefficient differential equation can be used to model the charge on the capacitor in an *RLC* series circuit
- **simple harmonic motion** — motion described by the equation $x(t)={c}_{1}\cos  \;(omegat)+{c}_{2}\sin  \;(omegat),$ as exhibited by an undamped spring-mass system in which the mass continues to oscillate indefinitely
- **steady-state solution** — a solution to a nonhomogeneous differential equation related to the forcing function; in the long term, the solution approaches the steady-state solution


## 7.4. Series Solutions of Differential Equations


**Learning Objectives.**

- Use power series to solve first-order and second-order differential equations.

In Introduction to Power Series, we studied how functions can be represented as power series, $y(x)=\sum_{n=0}^{\infty }{a}_{n}{x}^{n}.$ We also saw that we can find series representations of the derivatives of such functions by differentiating the power series term by term. This gives ${y}^{\prime }(x)=\sum_{n=1}^{\infty }n{a}_{n}{x}^{n-1}$ and ${y}^{\prime\prime }(x)=\sum_{n=2}^{\infty }n(n-1){a}_{n}{x}^{n-2}.$ In some cases, these power series representations can be used to find solutions to differential equations.

Be aware that this subject is given only a very brief treatment in this text. Most introductory differential equations textbooks include an entire chapter on power series solutions. This text has only a single section on the topic, so several important issues are not addressed here, particularly issues related to existence of solutions. The examples and exercises in this section were chosen for which power solutions exist. However, it is not always the case that power solutions exist. Those of you interested in a more rigorous treatment of this topic should consult a differential equations text.

> **Finding Power Series Solutions to Differential Equations.**
> 1. Assume the differential equation has a solution of the form $y(x)=\sum_{n=0}^{\infty }{a}_{n}{x}^{n}.$
> 2. Differentiate the power series term by term to get ${y}^{\prime }(x)=\sum_{n=1}^{\infty }n{a}_{n}{x}^{n-1}$ and ${y}^{\prime\prime }(x)=\sum_{n=2}^{\infty }n(n-1){a}_{n}{x}^{n-2}.$
> 3. Substitute the power series expressions into the differential equation.
> 4. Re-index sums as necessary to combine terms and simplify the expression.
> 5. Equate coefficients of like powers of $x$ to determine values for the coefficients ${a}_{n}$ in the power series.
> 6. Substitute the coefficients back into the power series and write the solution.

**Example 7.25.** *Series Solutions to Differential Equations.* Find a power series solution for the following differential equations.

1. ${y}^{\prime\prime }-y=0$
2. $({x}^{2}-1){y}^{\prime\prime }+6x{y}^{\prime }+4y=-4$

**Solution.** 1. Assume $y(x)=\sum_{n=0}^{\infty }{a}_{n}{x}^{n}$ (step 1). Then, ${y}^{\prime }(x)=\sum_{n=1}^{\infty }n{a}_{n}{x}^{n-1}$ and ${y}^{\prime\prime }(x)=\sum_{n=2}^{\infty }n(n-1){a}_{n}{x}^{n-2}$ (step 2). We want to find values for the coefficients ${a}_{n}$ such that
  $$\begin{matrix}{y}^{\prime\prime }-y & = & 0\\\sum_{n=2}^{\infty }n(n-1){a}_{n}{x}^{n-2}-\sum_{n=0}^{\infty }{a}_{n}{x}^{n} & = & 0\;\text{(step 3).}\end{matrix}$$
  We want the indices on our sums to match so that we can express them using a single summation. That is, we want to rewrite the first summation so that it starts with $n=0.$ 
  To re-index the first term, replace *n* with $n+2$ inside the sum, and change the lower summation limit to $n=0.$ We get
  $$\sum_{n=2}^{\infty }n(n-1){a}_{n}{x}^{n-2}=\sum_{n=0}^{\infty }(n+2)(n+1){a}_{n+2}{x}^{n}.$$
  This gives
  $$\begin{matrix}\sum_{n=0}^{\infty }(n+2)(n+1){a}_{n+2}{x}^{n}-\sum_{n=0}^{\infty }{a}_{n}{x}^{n} & = & 0\\\sum_{n=0}^{\infty }[(n+2)(n+1){a}_{n+2}-{a}_{n}]{x}^{n} & = & 0\;\text{(step 4).}\end{matrix}$$
  Because power series expansions of functions are unique, this equation can be true only if the coefficients of each power of *x* are zero. So we have
  $$(n+2)(n+1){a}_{n+2}-{a}_{n}=0\;\text{for}\;n=0,1,2\text{,}\dots \text{.}$$
  This recurrence relationship allows us to express each coefficient ${a}_{n}$ in terms of the coefficient two terms earlier. This yields one expression for even values of *n* and another expression for odd values of *n*. Looking first at the equations involving even values of *n*, we see that
  $$\begin{matrix}{a}_{2} & = & \frac{{a}_{0}}{2}\\{a}_{4} & = & \frac{{a}_{2}}{4\cdot 3}=\frac{{a}_{0}}{4!}\\{a}_{6} & = & \frac{{a}_{4}}{6\cdot 5}=\frac{{a}_{0}}{6!}\\ & \vdots \text{.} & \end{matrix}$$
  Thus, in general, when *n* is even, ${a}_{n}=\frac{{a}_{0}}{n!}$ (step 5). 
  For the equations involving odd values of *n*, we see that
  $$\begin{matrix}{a}_{3} & = & \frac{{a}_{1}}{3\cdot 2}=\frac{{a}_{1}}{3!}\\{a}_{5} & = & \frac{{a}_{3}}{5\cdot 4}=\frac{{a}_{1}}{5!}\\{a}_{7} & = & \frac{{a}_{5}}{7\cdot 6}=\frac{{a}_{1}}{7!}\\ & \vdots \text{.} & \end{matrix}$$
  Therefore, in general, when *n* is odd, ${a}_{n}=\frac{{a}_{1}}{n!}$ (step 5 continued). 
  Putting this together, we have
  $$\begin{matrix}y(x) & =\sum_{n=0}^{\infty }{a}_{n}{x}^{n}\\ & ={a}_{0}+{a}_{1}x+\frac{{a}_{0}}{2}{x}^{2}+\frac{{a}_{1}}{3!}{x}^{3}+\frac{{a}_{0}}{4!}{x}^{4}+\frac{{a}_{1}}{5!}{x}^{5}+\cdots \text{.}\end{matrix}$$
  Re-indexing the sums to account for the even and odd values of *n* separately, we obtain
  $$y(x)={a}_{0}\sum_{k=0}^{\infty }\frac{1}{(2k)!}{x}^{2k}+{a}_{1}\sum_{k=0}^{\infty }\frac{1}{(2k+1)!}{x}^{2k+1}\;\text{(step 6).}$$
  **Analysis for part a.** 
  As expected for a second-order differential equation, this solution depends on two arbitrary constants. However, note that our differential equation is a constant-coefficient differential equation, yet the power series solution does not appear to have the familiar form (containing exponential functions) that we are used to seeing. Furthermore, since $y(x)={c}_{1}{e}^{x}+{c}_{2}{e}^{-x}$ is the general solution to this equation, we must be able to write any solution in this form, and it is not clear whether the power series solution we just found can, in fact, be written in that form. 
  Fortunately, after writing the power series representations of ${e}^{x}$ and ${e}^{-x},$ and doing some algebra, we find that if we choose
  $${c}_{0}=\frac{({a}_{0}+{a}_{1})}{2},{c}_{1}=\frac{({a}_{0}-{a}_{1})}{2},$$
  we then have ${a}_{0}={c}_{0}+{c}_{1}$ and${a}_{1}={c}_{0}-{c}_{1},$ and
  $$\begin{matrix}y(x) & ={a}_{0}+{a}_{1}x+\frac{{a}_{0}}{2}{x}^{2}+\frac{{a}_{1}}{3!}{x}^{3}+\frac{{a}_{0}}{4!}{x}^{4}+\frac{{a}_{1}}{5!}{x}^{5}+\cdots \\ & =({c}_{0}+{c}_{1})+({c}_{0}-{c}_{1})x+\frac{({c}_{0}+{c}_{1})}{2}{x}^{2}+\frac{({c}_{0}-{c}_{1})}{3!}{x}^{3}+\frac{({c}_{0}+{c}_{1})}{4!}{x}^{4}+\frac{({c}_{0}-{c}_{1})}{5!}{x}^{5}+\cdots \\ & ={c}_{0}\sum_{n=0}^{\infty }\frac{{x}^{n}}{n!}+{c}_{1}\sum_{n=0}^{\infty }\frac{{(-x)}^{n}}{n!}\\ & ={c}_{0}{e}^{x}+{c}_{1}{e}^{-x}.\end{matrix}$$
  So we have, in fact, found the same general solution. Note that this choice of ${c}_{1}$ and ${c}_{2}$ is not obvious. This is a case when we know what the answer should be, and have essentially “reverse-engineered” our choice of coefficients.
2. Assume $y(x)=\sum_{n=0}^{\infty }{a}_{n}{x}^{n}$ (step 1). Then, ${y}^{\prime }(x)=\sum_{n=1}^{\infty }n{a}_{n}{x}^{n-1}$ and ${y}^{\prime\prime }(x)=\sum_{n=2}^{\infty }n(n-1){a}_{n}{x}^{n-2}$ (step 2). We want to find values for the coefficients ${a}_{n}$ such that
  $$\begin{matrix}\\\\({x}^{2}-1){y}^{\prime\prime }+6x{y}^{\prime }+4y & = & -4\\({x}^{2}-1)\sum_{n=2}^{\infty }n(n-1){a}_{n}{x}^{n-2}+6x\sum_{n=1}^{\infty }n{a}_{n}{x}^{n-1}+4\sum_{n=0}^{\infty }{a}_{n}{x}^{n} & = & -4\\{x}^{2}\sum_{n=2}^{\infty }n(n-1){a}_{n}{x}^{n-2}-\sum_{n=2}^{\infty }n(n-1){a}_{n}{x}^{n-2}+6x\sum_{n=1}^{\infty }n{a}_{n}{x}^{n-1}+4\sum_{n=0}^{\infty }{a}_{n}{x}^{n} & = & -4.\end{matrix}$$
  Taking the external factors inside the summations, we get
  $$\sum_{n=2}^{\infty }n(n-1){a}_{n}{x}^{n}-\sum_{n=2}^{\infty }n(n-1){a}_{n}{x}^{n-2}+\sum_{n=1}^{\infty }6n{a}_{n}{x}^{n}+\sum_{n=0}^{\infty }4{a}_{n}{x}^{n}=-4\;\text{(step 3).}$$
  Now, in the first summation, we see that when $n=0$ or $n=1,$ the term evaluates to zero, so we can add these terms back into our sum to get
  $$\sum_{n=2}^{\infty }n(n-1){a}_{n}{x}^{n}=\sum_{n=0}^{\infty }n(n-1){a}_{n}{x}^{n}.$$
  Similarly, in the third term, we see that when $n=0,$ the expression evaluates to zero, so we can add that term back in as well. We have
  $$\sum_{n=1}^{\infty }6n{a}_{n}{x}^{n}=\sum_{n=0}^{\infty }6n{a}_{n}{x}^{n}.$$
  Then, we need only shift the indices in our second term. We get
  $$\sum_{n=2}^{\infty }n(n-1){a}_{n}{x}^{n-2}=\sum_{n=0}^{\infty }(n+2)(n+1){a}_{n+2}{x}^{n}.$$
  Thus, we have
  $$\begin{matrix}\sum_{n=0}^{\infty }n(n-1){a}_{n}{x}^{n}-\sum_{n=0}^{\infty }(n+2)(n+1){a}_{n+2}{x}^{n}+\sum_{n=0}^{\infty }6n{a}_{n}{x}^{n}+\sum_{n=0}^{\infty }4{a}_{n}{x}^{n} & = & -4\;\text{(step 4).}\\\sum_{n=0}^{\infty }[n(n-1){a}_{n}-(n+2)(n+1){a}_{n+2}+6n{a}_{n}+4{a}_{n}]{x}^{n} & = & -4\\\sum_{n=0}^{\infty }[({n}^{2}-n){a}_{n}+6n{a}_{n}+4{a}_{n}-(n+2)(n+1){a}_{n+2}]{x}^{n} & = & -4\\\sum_{n=0}^{\infty }[{n}^{2}{a}_{n}+5n{a}_{n}+4{a}_{n}-(n+2)(n+1){a}_{n+2}]{x}^{n} & = & -4\\\sum_{n=0}^{\infty }[({n}^{2}+5n+4){a}_{n}-(n+2)(n+1){a}_{n+2}]{x}^{n} & = & -4\\\sum_{n=0}^{\infty }[(n+4)(n+1){a}_{n}-(n+2)(n+1){a}_{n+2}]{x}^{n} & = & -4\end{matrix}$$
  Looking at the coefficients of each power of *x*, we see that the constant term must be equal to $-4,$ and the coefficients of all other powers of *x* must be zero. Then, looking first at the constant term,
  $$\begin{matrix}4{a}_{0}-2{a}_{2} & = & -4\\{a}_{2} & = & 2{a}_{0}+2\;\text{(step 3).}\end{matrix}$$
  For $n\ge 1,$ we have
  $$\begin{matrix}(n+4)(n+1){a}_{n}-(n+2)(n+1){a}_{n+2} & = & 0\\(n+1)[(n+4){a}_{n}-(n+2){a}_{n+2}] & = & 0.\end{matrix}$$
  Since $n\ge 1,$ $n+1\ne 0,$ we see that
  $$(n+4){a}_{n}-(n+2){a}_{n+2}=0$$
  and thus
  $${a}_{n+2}=\frac{n+4}{n+2}\;{a}_{n}.$$
  For even values of *n*, we have
  $$\begin{matrix}{a}_{4} & = & \frac{6}{4}(2{a}_{0}+2)=3{a}_{0}+3\\{a}_{6} & = & \frac{8}{6}(3{a}_{0}+3)=4{a}_{0}+4\\ & \vdots \text{.} & \end{matrix}$$
  In general, ${a}_{2k}=(k+1)({a}_{0}+1)$ (step 5). 
  For odd values of *n*, we have
  $$\begin{matrix}{a}_{3} & = & \frac{5}{3}\;{a}_{1}\\{a}_{5} & = & \frac{7}{5}\;{a}_{3}=\frac{7}{3}\;{a}_{1}\\{a}_{7} & = & \frac{9}{7}\;{a}_{5}=\frac{9}{3}\;{a}_{1}=3{a}_{1}\\ & \vdots \text{.} & \end{matrix}$$
  In general, ${a}_{2k+1}=\frac{2k+3}{3}\;{a}_{1}$ (step 5 continued). 
  Putting this together, we have
  $$y(x)=\sum_{k=0}^{\infty }(k+1)({a}_{0}+1){x}^{2k}+\sum_{k=0}^{\infty }(\frac{2k+3}{3}){a}_{1}{x}^{2k+1}\;\text{(step 6).}$$

**Checkpoint 7.22.** Find a power series solution for the following differential equations.

1. ${y}^{\prime }+2xy=0$
2. $(x+1){y}^{\prime }=3y$

**Solution.** 1. $y(x)={a}_{0}\sum_{n=0}^{\infty }\frac{{(-1)}^{n}}{n!}{x}^{2n}={a}_{0}{e}^{-{x}^{2}}$
2. $y(x)={a}_{0}{(x+1)}^{3}$

**Hint.** Follow the problem-solving strategy.

We close this section with a brief introduction to Bessel functions. Complete treatment of Bessel functions is well beyond the scope of this course, but we get a little taste of the topic here so we can see how series solutions to differential equations are used in real-world applications. The Bessel equation of order *n* is given by

$${x}^{2}{y}^{\prime\prime }+x{y}^{\prime }+({x}^{2}-{n}^{2})y=0.$$

This equation arises in many physical applications, particularly those involving cylindrical coordinates, such as the vibration of a circular drum head and transient heating or cooling of a cylinder. In the next example, we find a power series solution to the Bessel equation of order 0.

**Example 7.26.** *Power Series Solution to the Bessel Equation.* Find a power series solution to the Bessel equation of order 0 and graph the solution.

**Solution.** The Bessel equation of order 0 is given by

$${x}^{2}{y}^{\prime\prime }+x{y}^{\prime }+{x}^{2}y=0.$$

We assume a solution of the form $y=\sum_{n=0}^{\infty }{a}_{n}{x}^{n}.$ Then ${y}^{\prime }(x)=\sum_{n=1}^{\infty }n{a}_{n}{x}^{n-1}$ and ${y}^{\prime\prime }(x)=\sum_{n=2}^{\infty }n(n-1){a}_{n}{x}^{n-2}.$ Substituting this into the differential equation, we get

$$\begin{matrix}\\\\{x}^{2}\sum_{n=2}^{\infty }n(n-1){a}_{n}{x}^{n-2}+x\sum_{n=1}^{\infty }n{a}_{n}{x}^{n-1}+{x}^{2}\sum_{n=0}^{\infty }{a}_{n}{x}^{n}=0 &  & \text{Substitution.}\\\sum_{n=2}^{\infty }n(n-1){a}_{n}{x}^{n}+\sum_{n=1}^{\infty }n{a}_{n}{x}^{n}+\sum_{n=0}^{\infty }{a}_{n}{x}^{n+2}=0 &  & \text{Bring external factors within sums.}\\\sum_{n=2}^{\infty }n(n-1){a}_{n}{x}^{n}+\sum_{n=1}^{\infty }n{a}_{n}{x}^{n}+\sum_{n=2}^{\infty }{a}_{n-2}{x}^{n}=0 &  & \text{Re-index third sum.}\\\sum_{n=2}^{\infty }n(n-1){a}_{n}{x}^{n}+{a}_{1}x+\sum_{n=2}^{\infty }n{a}_{n}{x}^{n}+\sum_{n=2}^{\infty }{a}_{n-2}{x}^{n}=0 &  & \text{Separate}\;n=1\;\text{term from second sum.}\\{a}_{1}x+\sum_{n=2}^{\infty }[n(n-1){a}_{n}+n{a}_{n}+{a}_{n-2}]{x}^{n}=0 &  & \text{Collect summation terms.}\\{a}_{1}x+\sum_{n=2}^{\infty }[({n}^{2}-n){a}_{n}+n{a}_{n}+{a}_{n-2}]{x}^{n}=0 &  & \text{Multiply through in first term.}\\{a}_{1}x+\sum_{n=2}^{\infty }[{n}^{2}{a}_{n}+{a}_{n-2}]{x}^{n}=0. &  & \text{Simplify.}\end{matrix}$$

Then, ${a}_{1}=0,$ and for $n\ge 2,$

$$\begin{matrix}{n}^{2}{a}_{n}+{a}_{n-2}=0\\\\{a}_{n}=-\frac{1}{{n}^{2}}\;{a}_{n-2}.\end{matrix}$$

Because ${a}_{1}=0,$ all odd terms are zero. Then, for even values of *n*, we have

$$\begin{matrix}{a}_{2} & = & -\frac{1}{{2}^{2}}\;{a}_{0}\\{a}_{4} & = & -\frac{1}{{4}^{2}}\;{a}_{2}=\frac{1}{{4}^{2}\cdot {2}^{2}}\;{a}_{0}.\\{a}_{6} & = & -\frac{1}{{6}^{2}}\;{a}_{4}=-\frac{1}{{6}^{2}\cdot {4}^{2}\cdot {2}^{2}}\;{a}_{0}\end{matrix}$$

In general,

$${a}_{2k}=\frac{{(-1)}^{k}}{{(2)}^{2k}{(k!)}^{2}}\;{a}_{0}.$$

Thus, we have

$$y(x)={a}_{0}\sum_{k=0}^{\infty }\frac{{(-1)}^{k}}{{(2)}^{2k}{(k!)}^{2}}{x}^{2k}.$$

The graph appears below for ${a}_{0}=1$.

![This figure is the graph of a function. The graph is oscillating with the highest amplitude above the origin. The horizontal axis is labeled in increments of 2.5. The vertical axis is labeled in increments of 0.2.](images/CNX_Calc_Figure_17_04_001.jpg)

**Checkpoint 7.23.** Verify that the expression found in Example 7.26 is a solution to the Bessel equation of order 0.

**Hint.** Differentiate the power series term by term and substitute it into the differential equation.

### Key Concepts

- Power series representations of functions can sometimes be used to find solutions to differential equations.
- Differentiate the power series term by term and substitute into the differential equation to find relationships between the power series coefficients.

### Exercises

Find a power series solution for the following differential equations.

**1.** ${y}^{\prime\prime }+6{y}^{\prime }=0$

**2.** $5{y}^{\prime\prime }+{y}^{\prime }=0$

**Solution.** $y={a}_{0}+5{a}_{1}\sum_{n=1}^{\infty }\frac{{(-x\text{/}5)}^{n}}{n!}={c}_{0}+5{c}_{1}{e}^{-x\text{/}5}$

**3.** ${y}^{\prime\prime }+25y=0$

**4.** ${y}^{\prime\prime }-y=0$

**Solution.** $y={a}_{0}\sum_{n=0}^{\infty }\frac{{(x)}^{2n}}{(2n)!}+{a}_{1}\sum_{n=0}^{\infty }\frac{{(x)}^{2n+1}}{(2n+1)!}$

**5.** $2{y}^{\prime }+y=0$

**6.** ${y}^{\prime }-2xy=0$

**Solution.** $y={a}_{0}\sum_{n=0}^{\infty }\frac{{x}^{2n}}{n!}={c}_{0}{e}^{{x}^{2}}$

**7.** $(x-7){y}^{\prime }+2y=0$

**8.** ${y}^{\prime\prime }-x{y}^{\prime }-y=0$

**Solution.** $y={a}_{0}\sum_{n=0}^{\infty }\frac{{x}^{2n}}{{2}^{n}n!}+{a}_{1}\sum_{n=0}^{\infty }\frac{{x}^{2n+1}}{1\cdot 3\cdot 5\cdot 7\cdots (2n+1)}$

**9.** $(1+{x}^{2}){y}^{\prime\prime }-4x{y}^{\prime }+6y=0$

**10.** ${x}^{2}{y}^{\prime\prime }-x{y}^{\prime }-3y=0$

**Solution.** $y={c}_{0}{x}^{3}+\frac{{c}_{1}}{x}$

**11.** ${y}^{\prime\prime }-8{y}^{\prime }=0,\;y(0)=-2,\;\;{y}^{\prime }(0)=10$

**12.** ${y}^{\prime\prime }-2xy=0,\;y(0)=1,\;\;{y}^{\prime }(0)=-3$

**Solution.** $y=1-3x+\frac{2{x}^{3}}{3!}-\frac{12{x}^{4}}{4!}+\frac{16{x}^{6}}{6!}-\frac{120{x}^{7}}{7!}+\cdots$

**13.** The differential equation ${x}^{2}{y}^{\prime\prime }+x{y}^{\prime }+({x}^{2}-1)y=0$ is a Bessel equation of order 1. Use a power series of the form $y=\sum_{n=0}^{\infty }{a}_{n}{x}^{n}$ to find the solution.

### Chapter Review Exercises

*True or False*? Justify your answer with a proof or a counterexample.

**1.** If $y$ and $z$ are both solutions to ${y}^{\prime\prime }+2{y}^{\prime }+y=0,$ then $y+z$ is also a solution.

**Solution.** True

**2.** The following system of algebraic equations has a unique solution:

$\begin{matrix}6{z}_{1}+3{z}_{2}=8\\4{z}_{1}+2{z}_{2}=4.\end{matrix}$

**3.** $y={e}^{x}\cos  (3x)+{e}^{x}\sin  (2x)$ is a solution to the second-order differential equation ${y}^{\prime\prime }+2y\prime +10=0.$

**Solution.** False

**4.** To find the particular solution to a second-order differential equation, you need one initial condition.

Classify the differential equation. Determine the order, whether it is linear and, if linear, whether the differential equation is homogeneous or nonhomogeneous. If the equation is second-order homogeneous and linear, find the characteristic equation.

**5.** ${y}^{\prime\prime }-2y=0$

**Solution.** second order, linear, homogeneous, ${lambda}^{2}-2=0$

**6.** ${y}^{\prime\prime }-3y+2y=\cos  \;(t)$

**7.** ${(\frac{dy}{dt})}^{2}+y{y}^{\prime }=1$

**Solution.** first order, nonlinear, nonhomogeneous

**8.** $\frac{{d}^{2}y}{d{t}^{2}}+t\frac{dy}{dt}+{\sin  }^{2}(t)y={e}^{t}$

For the following problems, find the general solution.

**9.** ${y}^{\prime\prime }+9y=0$

**Solution.** $y={c}_{1}\cos  \;(3x)+{c}_{2}\sin  \;(3x)$

**10.** ${y}^{\prime\prime }+2{y}^{\prime }+y=0$

**11.** ${y}^{\prime\prime }-2{y}^{\prime }+10y=4x$

**Solution.** $y={c}_{1}{e}^{x}\cos  \;(3x)+{c}_{2}{e}^{x}\sin  \;(3x)+\frac{2}{5}x+\frac{2}{25}$

**12.** ${y}^{\prime\prime }=\cos  \;(x)+2{y}^{\prime }+y$

**13.** ${y}^{''}+5y\prime +4y=x+{e}^{2x}$

**Solution.** $y={c}_{1}{e}^{-x}+{c}_{2}{e}^{-4x}+\frac{x}{4}+\frac{{e}^{2x}}{18}-\frac{5}{16}$

**14.** ${y}^{\prime\prime }=3{y}^{\prime }+x{e}^{-x}$

**15.** ${y}^{\prime\prime }-{x}^{2}=-3{y}^{\prime }-\frac{9}{4}y+3x$

**Solution.** $y={c}_{1}{e}^{(-3\text{/}2)x}+{c}_{2}x{e}^{(-3\text{/}2)x}+\frac{4}{9}{x}^{2}+\frac{4}{27}x-\frac{16}{27}$

**16.** ${y}^{\prime\prime }=2\;\cos  \;x+{y}^{\prime }-y$

For the following problems, find the solution to the initial-value problem, if possible.

**17.** ${y}^{\prime\prime }+4{y}^{\prime }+6y=0,$ $y(0)=0,$ ${y}^{\prime }(0)=\sqrt{2}$

**Solution.** $y={e}^{-2x}\sin  \;(\sqrt{2}x)$

**18.** ${y}^{\prime\prime }=3y-\cos  \;(x),$ $y(0)=\frac{9}{4},$ ${y}^{\prime }(0)=0$

For the following problems, find the solution to the boundary-value problem, if possible.

**19.** $4{y}^{\prime }=-6y+2{y}^{\prime\prime },$ $y(0)=0,$ $y(1)=1$

**Solution.** $y=\frac{{e}^{1-x}}{{e}^{4}-1}({e}^{4x}-1)$

**20.** ${y}^{\prime\prime }=3x-y-{y}^{\prime },$ $y(0)=-3,$ $y(1)=0$

For the following problem, set up and solve the differential equation.

**21.** The motion of a swinging pendulum for small angles $theta$ can be approximated by $\frac{{d}^{2}theta}{d{t}^{2}}+\frac{g}{L}theta=0,$ where $theta$ is the angle the pendulum makes with respect to a vertical line, *g* is the acceleration resulting from gravity, and *L* is the length of the pendulum. Find the equation describing the angle of the pendulum at time $t,$ assuming an initial displacement of ${theta}_{0}$ and an initial velocity of zero.

**Solution.** $theta(t)={theta}_{0}\cos  \;(\sqrt{\frac{g}{l}}L)$

The following problems consider the “beats” that occur when the forcing term of a differential equation causes “slow” and “fast” amplitudes. Consider the general differential equation$a{y}^{\prime\prime }+by=\cos  (omegat)$ that governs undamped motion. Assume that $\sqrt{\frac{b}{a}}\ne omega\text{.}$

**22.** Find the general solution to this equation (*Hint:* call ${omega}_{0}=\sqrt{b\text{/}a}$).

**23.** Assuming the system starts from rest, show that the particular solution can be written as $y=\frac{2}{a({omega}_{0}{}^{2}-{omega}^{2})}\;\sin  \;(\frac{{omega}_{0}-omegat}{2})\;\sin  \;(\frac{{omega}_{0}+omegat}{2}).$

**24.** **[T]** Using your solutions derived earlier, plot the solution to the system $2{y}^{\prime\prime }+9y=\cos  (2t)$ over the interval $t=[-50,50].$ Find, analytically, the period of the fast and slow amplitudes.

For the following problem, set up and solve the differential equations.

**25.** An opera singer is attempting to shatter a glass by singing a particular note. The vibrations of the glass can be modeled by ${y}^{\prime\prime }+ay=0,$ where $a>0$ represents the natural frequency of the glass and the singer is forcing the vibrations at $\cos  (bt\text{).}$ For what value $b$ would the singer be able to break that glass? (*Note*: in order for the glass to break, the oscillations would need to get higher and higher.)

**Solution.** $b=\sqrt{a}$

