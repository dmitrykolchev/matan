# Chapter 7. Parametric Equations and Polar Coordinates

## 7.0. Introduction


![The chambered nautilus is a marine animal that lives in the tropical Pacific Ocean. Scientists think they have existed mostly unchanged for about 500 million years.(credit: modification of work by Jitze Couperus, Flickr)](images/CNX_Calc_Figure_11_00_001.jpg)

The chambered nautilus is a fascinating creature. This animal feeds on hermit crabs, fish, and other crustaceans. It has a hard outer shell with many chambers connected in a spiral fashion, and it can retract into its shell to avoid predators. When part of the shell is cut away, a perfect spiral is revealed, with chambers inside that are somewhat similar to growth rings in a tree.

The mathematical function that describes a spiral can be expressed using rectangular (or Cartesian) coordinates. However, if we change our coordinate system to something that works a bit better with circular patterns, the function becomes much simpler to describe. The polar coordinate system is well suited for describing curves of this type. How can we use this coordinate system to describe spirals and other radial figures? (See [Section 7.3](chapter_07.md#73-polar-coordinates).)

In this chapter we also study parametric equations, which give us a convenient way to describe curves, or to study the position of a particle or object in two dimensions as a function of time. We will use parametric equations and polar coordinates for describing many topics later in this text.


## 7.1. Parametric Equations


**Learning Objectives.**

- Plot a curve described by parametric equations.
- Convert the parametric equations of a curve into the form $y=f(x).$
- Recognize the parametric equations of basic curves, such as a line and a circle.
- Recognize the parametric equations of a cycloid.

In this section we examine parametric equations and their graphs. In the two-dimensional coordinate system, parametric equations are useful for describing curves that are not necessarily functions. The parameter is an independent variable that both *x* and *y* depend on, and as the parameter increases, the values of *x* and *y* trace out a path along a plane curve. For example, if the parameter is *t* (a common choice), then *t* might represent time. Then *x* and *y* are defined as functions of time, and $(x(t),y(t))$ can describe the position in the plane of a given object as it moves along a curved path.

### Parametric Equations and Their Graphs

Consider the orbit of Earth around the Sun. Our year lasts approximately 365.25 days, but for this discussion we will use 365 days. On January 1 of each year, the physical location of Earth with respect to the Sun is nearly the same, except for leap years, when the lag introduced by the extra $\frac{1}{4}$ day of orbiting time is built into the calendar. We call January 1 “day 1” of the year. Then, for example, day 31 is January 31, day 59 is February 28, and so on.

The number of the day in a year can be considered a variable that determines Earth’s position in its orbit. As Earth revolves around the Sun, its physical location changes relative to the Sun. After one full year, we are back where we started, and a new year begins. According to Kepler’s laws of planetary motion, the shape of the orbit is elliptical, with the Sun at one focus of the ellipse. We study this idea in more detail in Conic Sections.

![Earth’s orbit around the Sun in one year.](images/CNX_Calc_Figure_11_01_001.jpg)

Figure 7.1 depicts Earth’s orbit around the Sun during one year. The point labeled ${F}_{2}$ is one of the foci of the ellipse; the other focus is occupied by the Sun. If we superimpose coordinate axes over this graph, then we can assign ordered pairs to each point on the ellipse (Figure 7.2). Then each *x* value on the graph is a value of position as a function of time, and each *y* value is also a value of position as a function of time. Therefore, each point on the graph corresponds to a value of Earth’s position as a function of time.

![Coordinate axes superimposed on the orbit of Earth.](images/CNX_Calc_Figure_11_01_002.jpg)

We can determine the functions for $x(t)$ and $y(t),$ thereby parameterizing the orbit of Earth around the Sun. The variable $t$ is called an independent parameter and, in this context, represents time relative to the beginning of each year.

A curve in the $(x,y)$ plane can be represented parametrically. The equations that are used to define the curve are called *parametric equations*.

> **Definition.** If *x* and *y* are continuous functions of *t* on an interval *I*, then the equations
> $$x=x(t)\;\text{and}\;y=y(t)$$
> are called parametric equations and *t* is called the *parameter*. The set of points $(x,y)$ obtained as *t* varies over the interval *I* is called the graph of the parametric equations. The graph of parametric equations is called a *parametric curve* or *plane curve*, and is denoted by *C*.

Notice in this definition that *x* and *y* are used in two ways. The first is as functions of the independent variable *t.* As *t* varies over the interval *I*, the functions $x(t)$ and $y(t)$ generate a set of ordered pairs $(x,y).$ This set of ordered pairs generates the graph of the parametric equations. In this second usage, to designate the ordered pairs, *x* and *y* are variables. It is important to distinguish the variables *x* and *y* from the functions $x(t)$ and $y(t).$

**Example 7.1.** *Graphing a Parametrically Defined Curve.* Sketch the curves described by the following parametric equations:

1. $x(t)=t-1,\;y(t)=2t+4,\;-3\le t\le 2$
2. $x(t)={t}^{2}-3,\;y(t)=2t+1,\;-2\le t\le 3$
3. $x(t)=4\;\cos  \;t,\;y(t)=4\;\sin  \;t,\;0\le t\le 2pi$

**Solution.** 1. To create a graph of this curve, first set up a table of values. Since the independent variable in both $x(t)$ and $y(t)$ is *t*, let *t* appear in the first column. Then $x(t)$ and $y(t)$ will appear in the second and third columns of the table.
  | *t* | $x(t)$ | $y(t)$ |
  |---|---|---|
  |  |  |  |
  |  |  |  |
  |  |  |  |
  |  |  |  |
  |  |  |  |
  |  |  |  |
  The second and third columns in this table provide a set of points to be plotted. The graph of these points appears in Figure 7.3. The arrows on the graph indicate the *orientation* of the graph, that is, the direction that a point moves on the graph as *t* varies from −3 to 2.
  images/CNX_Calc_Figure_11_01_003.jpg
2. To create a graph of this curve, again set up a table of values.
  | *t* | $x(t)$ | $y(t)$ |
  |---|---|---|
  |  |  |  |
  |  |  |  |
  |  |  |  |
  |  |  |  |
  |  |  |  |
  |  |  |  |
  The second and third columns in this table give a set of points to be plotted (Figure 7.4). The first point on the graph (corresponding to $t=-2)$ has coordinates $(1,-3),$ and the last point (corresponding to $t=3)$ has coordinates $(6,7).$ As *t* progresses from −2 to 3, the point on the curve travels along a parabola. The direction the point moves is again called the orientation and is indicated on the graph.
  images/CNX_Calc_Figure_11_01_004.jpg
3. In this case, use multiples of $pi\text{/}6$ for *t* and create another table of values:
  | *t* | $x(t)$ | $y(t)$ |  | *t* | $x(t)$ | $y(t)$ |
  |---|---|---|---|---|---|---|
  |  |  |  |  | $\frac{7pi}{6}$ | $-2\sqrt{3}\approx -3.5$ |  |
  | $\frac{pi}{6}$ | $2\sqrt{3}\approx 3.5$ | $2$ | $\frac{4pi}{3}$ |  | $-2\sqrt{3}\approx -3.5$ |  |
  | $\frac{pi}{3}$ | $2$ | $2\sqrt{3}\approx 3.5$ | $\frac{3pi}{2}$ |  |  |  |
  | $\frac{pi}{2}$ |  |  | $\frac{5pi}{3}$ |  | $-2\sqrt{3}\approx -3.5$ |  |
  | $\frac{2pi}{3}$ |  | $2\sqrt{3}\approx 3.5$ | $\frac{11pi}{6}$ | $2\sqrt{3}\approx 3.5$ |  |  |
  | $\frac{5pi}{6}$ | $-2\sqrt{3}\approx -3.5$ |  | $2pi$ |  |  |  |
  | $pi$ |  |  |  |  |  |  |
  The graph of this plane curve appears in the following graph.
  images/CNX_Calc_Figure_11_01_005.jpg
  This is the graph of a circle with radius 4 centered at the origin, with a counterclockwise orientation. The starting point and ending points of the curve both have coordinates $(4,0).$

**Checkpoint 7.1.** Sketch the curve described by the parametric equations

$$x(t)=3t+2,\;y(t)={t}^{2}-1,\;-3\le t\le 2.$$

**Solution.**

![A curved line going from (−7, 8) through (−1, 0) and (2, −1) to (8, 3) with arrow going in that order. The point (−7, 8) is marked t = −3, the point (2, −1) is marked t = 0, and the point (8, 3) is marked t = 2. On the graph there are also written three equations: x(t) = 3t + 2, y(t) = t2 − 1, and −3 ≤ t ≤ 2.](images/CNX_Calc_Figure_11_01_006.jpg)

**Hint.** Make a table of values for $x(t)$ and $y(t)$ using *t* values from −3 to 2.

### Eliminating the Parameter

To better understand the graph of a curve represented parametrically, it is useful to rewrite the two equations as a single equation relating the variables *x* and *y.* Then we can apply any previous knowledge of equations of curves in the plane to identify the curve. For example, the equations describing the plane curve in Example 7.1b. are

$$x(t)={t}^{2}-3,\;y(t)=2t+1,\;-2\le t\le 3.$$

Solving the second equation for *t* gives

$$t=\frac{y-1}{2}.$$

This can be substituted into the first equation:

$$x={(\frac{y-1}{2})}^{2}-3=\frac{{y}^{2}-2y+1}{4}-3=\frac{{y}^{2}-2y-11}{4}.$$

This equation describes *x* as a function of *y.* These steps give an example of *eliminating the parameter*. The graph of this function is a parabola opening to the right. Recall that the plane curve started at $(1,-3)$ and ended at $(6,7).$ These terminations were due to the restriction on the parameter *t.*

**Example 7.2.** *Eliminating the Parameter.* Eliminate the parameter for each of the plane curves described by the following parametric equations and describe the resulting graph.

1. $x(t)=\sqrt{2t+4},\;y(t)=2t+1,\;-2\le t\le 6$
2. $x(t)=4\;\cos  \;t,\;y(t)=3\;\sin  \;t,\;0\le t\le 2pi$

**Solution.** 1. To eliminate the parameter, we can solve either of the equations for *t.* For example, solving the first equation for *t* gives
  $$\begin{matrix}x & = & \sqrt{2t+4}\\{x}^{2} & = & 2t+4\\{x}^{2}-4 & = & 2t\\t & = & \frac{{x}^{2}-4}{2}.\end{matrix}$$
  Note that when we square both sides it is important to observe that $x\ge 0.$ Substituting $t=\frac{{x}^{2}-4}{2}$ this into $y(t)$ yields
  $$\begin{matrix}y(t) & = & 2t+1\\y & = & 2(\frac{{x}^{2}-4}{2})+1\\y & = & {x}^{2}-4+1\\y & = & {x}^{2}-3.\end{matrix}$$
  This is the equation of a parabola opening upward. There is, however, a domain restriction because of the limits on the parameter *t*. When $t=-2,$ $x=\sqrt{2(-2)+4}=0,$ and when $t=6,$ $x=\sqrt{2(6)+4}=4.$ The graph of this plane curve follows.
  images/CNX_Calc_Figure_11_01_007.jpg
2. Sometimes it is necessary to be a bit creative in eliminating the parameter. The parametric equations for this example are
  $$x(t)=4\;\cos  \;t\;\text{and}\;y(t)=3\;\sin  \;t.$$
  Solving either equation for *t* directly is not advisable because sine and cosine are not one-to-one functions. However, dividing the first equation by 4 and the second equation by 3 (and suppressing the *t*) gives us
  $$\cos  \;t=\frac{x}{4}\;\text{and}\;\sin  \;t=\frac{y}{3}.$$
  Now use the Pythagorean identity ${\cos  }^{2}t+{\sin  }^{2}t=1$ and replace the expressions for $\sin  \;t$ and $\cos  \;t$ with the equivalent expressions in terms of *x* and *y*. This gives
  $$\begin{matrix}{(\frac{x}{4})}^{2}+{(\frac{y}{3})}^{2} & = & 1\\\frac{{x}^{2}}{16}+\frac{{y}^{2}}{9} & = & 1.\end{matrix}$$
  This is the equation of a horizontal ellipse centered at the origin, with semimajor axis 4 and semiminor axis 3 as shown in the following graph.
  images/CNX_Calc_Figure_11_01_008.jpg
  As *t* progresses from $0$ to $2pi,$ a point on the curve traverses the ellipse once, in a counterclockwise direction. Recall from the section opener that the orbit of Earth around the Sun is also elliptical. This is a perfect example of using parameterized curves to model a real-world phenomenon.

**Checkpoint 7.2.** Eliminate the parameter for the plane curve defined by the following parametric equations and describe the resulting graph.

$$x(t)=2+\frac{3}{t},\;y(t)=t-1,\;2\le t\le 6$$

**Solution.** $x=2+\frac{3}{y+1},$ or $y=-1+\frac{3}{x-2}.$ This equation describes a portion of a rectangular hyperbola centered at $(2,-1).$

![A curved line going from (3.5, 1) to (2.5, 5) with arrow going in that order. The point (3.5, 1) is marked t = 2 and the point (2.5, 5) is marked t = 6. On the graph there are also written three equations: x(t) = 2 + 3/t, y(t) = t − 1, and 2 ≤ t ≤ 6.](images/CNX_Calc_Figure_11_01_009.jpg)

**Hint.** Solve one of the equations for *t* and substitute into the other equation.

So far we have seen the method of eliminating the parameter, assuming we know a set of parametric equations that describe a plane curve. What if we would like to start with the equation of a curve and determine a pair of parametric equations for that curve? This is certainly possible, and in fact it is possible to do so in many different ways for a given curve. The process is known as *parameterization of a curve*.

**Example 7.3.** *Parameterizing a Curve.* Find two different pairs of parametric equations to represent the graph of $y=2{x}^{2}-3.$

**Solution.** First, it is always possible to parameterize a curve by defining $x(t)=t,$ then replacing *x* with *t* in the equation for $y(t).$ This gives the parameterization

$$x(t)=t,\;y(t)=2{t}^{2}-3.$$

Since there is no restriction on the domain in the original graph, there is no restriction on the values of *t.*

We have complete freedom in the choice for the second parameterization. For example, we can choose $x(t)=3t-2.$ The only thing we need to check is that there are no restrictions imposed on *x*; that is, the range of $x(t)$ is all real numbers. This is the case for $x(t)=3t-2.$ Now since $y=2{x}^{2}-3,$ we can substitute $x(t)=3t-2$ for *x.* This gives

$$\begin{matrix}y(t) & =2{(3t-2)}^{2}-3\\ & =2(9{t}^{2}-12t+4)-3\\ & =18{t}^{2}-24t+8-3\\ & =18{t}^{2}-24t+5.\end{matrix}$$

Therefore, a second parameterization of the curve can be written as

$$x(t)=3t-2\;\text{and}\;y(t)=18{t}^{2}-24t+5.$$

**Checkpoint 7.3.** Find two different sets of parametric equations to represent the graph of $y={x}^{2}+2x.$

**Solution.** One possibility is $x(t)=t,\;y(t)={t}^{2}+2t.$ Another possibility is $x(t)=2t-3,\;y(t)={(2t-3)}^{2}+2(2t-3)=4{t}^{2}-8t+3.$

There are, in fact, an infinite number of possibilities.

**Hint.** Follow the steps in Example 7.3. Remember we have freedom in choosing the parameterization for $x(t).$

### Cycloids and Other Parametric Curves

Imagine going on a bicycle ride through the country. The tires stay in contact with the road and rotate in a predictable pattern. Now suppose a very determined ant is tired after a long day and wants to get home. So he hangs onto the side of the tire and gets a free ride. The path that this ant travels down a straight road is called a *cycloid* (Figure 7.8). A cycloid generated by a circle (or bicycle wheel) of radius *a* is given by the parametric equations

$$x(t)=a(t-\sin  \;t),\;y(t)=a(1-\cos  \;t).$$

To see why this is true, consider the path that the center of the wheel takes. The center moves along the *x*-axis at a constant height equal to the radius of the wheel. If the radius is *a*, then the coordinates of the center can be given by the equations

$$x(t)=at,\;y(t)=a$$

for any value of $t.$ Next, consider the ant, which rotates around the center along a circular path. If the bicycle is moving from left to right then the wheels are rotating in a clockwise direction. A possible parameterization of the circular motion of the ant (relative to the center of the wheel) is given by

$$x(t)=-a\;\sin  \;t,\;y(t)=-a\;\cos  \;t.$$

(The negative sign is needed to reverse the orientation of the curve. If the negative sign were not there, we would have to imagine the wheel rotating counterclockwise.) Adding these equations together gives the equations for the cycloid.

$$x(t)=a(t-\sin  \;t),\;y(t)=a(1-\cos  \;t).$$

![A wheel traveling along a road without slipping; the point on the edge of the wheel traces out a cycloid.](images/CNX_Calc_Figure_11_01_010.jpg)

Now suppose that the bicycle wheel doesn’t travel along a straight road but instead moves along the inside of a larger wheel, as in Figure 7.9. In this graph, the green circle is traveling around the blue circle in a counterclockwise direction. A point on the edge of the green circle traces out the red graph, which is called a hypocycloid.

![Graph of the hypocycloid described by the parametric equations shown.](images/CNX_Calc_Figure_11_01_011.jpg)

The general parametric equations for a hypocycloid are

$$\begin{matrix}\\\\x(t)=(a-b)\;\cos  \;t+b\;\cos  (\frac{a-b}{b})\;t\\y(t)=(a-b)\;\sin  \;t-b\;\sin  (\frac{a-b}{b})\;t.\end{matrix}$$

These equations are a bit more complicated, but the derivation is somewhat similar to the equations for the cycloid. In this case we assume the radius of the larger circle is *a* and the radius of the smaller circle is *b.* Then the center of the wheel travels along a circle of radius $a-b.$ This fact explains the first term in each equation above. The period of the second trigonometric function in both $x(t)$ and $y(t)$ is equal to $\frac{2pib}{a-b}.$

The ratio $\frac{a}{b}$ is related to the number of *cusps* on the graph (cusps are the corners or pointed ends of the graph), as illustrated in Figure 7.10. This ratio can lead to some very interesting graphs, depending on whether or not the ratio is rational. Figure 7.9 corresponds to $a=4$ and $b=1.$ The result is a hypocycloid with four cusps. Figure 7.10 shows some other possibilities. The last two hypocycloids have irrational values for $\frac{a}{b}.$ In these cases the hypocycloids have an infinite number of cusps, so they never return to their starting point. These are examples of what are known as *space-filling curves*.

![Graph of various hypocycloids corresponding to different values of $a\text{/}b.$](images/CNX_Calc_Figure_11_01_013.jpg)

> **The Witch of Agnesi.** Many plane curves in mathematics are named after the people who first investigated them, like the folium of Descartes or the spiral of Archimedes. However, perhaps the strangest name for a curve is the witch of Agnesi. Why a witch?
> Maria Gaetana Agnesi (1718–1799) was one of the few recognized women mathematicians of eighteenth-century Italy. She wrote a popular book on analytic geometry, published in 1748, which included an interesting curve that had been studied by Fermat in 1630. The mathematician Guido Grandi showed in 1703 how to construct this curve, which he later called the “versoria,” a Latin term for a rope used in sailing. Agnesi used the Italian term for this rope, “versiera,” but in Latin, this same word means a “female goblin.” When Agnesi’s book was translated into English in 1801, the translator used the term “witch” for the curve, instead of rope. The name “witch of Agnesi” has stuck ever since.
> The witch of Agnesi is a curve defined as follows: Start with a circle of radius *a* so that the points $(0,0)$ and $(0,2a)$ are points on the circle (Figure 7.11). Let *O* denote the origin. Choose any other point *A* on the circle, and draw the secant line *OA*. Let *B* denote the point at which the line *OA* intersects the horizontal line through $(0,2a).$ The vertical line through *B* intersects the horizontal line through *A* at the point *P*. As the point *A* varies, the path that the point *P* travels is the witch of Agnesi curve for the given circle.
> Witch of Agnesi curves have applications in physics, including modeling water waves and distributions of spectral lines. In probability theory, the curve describes the probability density function of the Cauchy distribution. In this project you will parameterize these curves.
> ![As the point *A* moves around the circle, the point *P* traces out the witch of Agnesi curve for the given circle.](images/CNX_Calc_Figure_11_01_012.jpg)
> 1. On the figure, label the following points, lengths, and angle:
>   1. *C* is the point on the *x*-axis with the same *x*-coordinate as *A*.
>   2. *x* is the *x*-coordinate of *P*, and *y* is the *y*-coordinate of *P*.
>   3. *E* is the point $(0,a).$
>   4. *F* is the point on the line segment *OA* such that the line segment *EF* is perpendicular to the line segment *OA*.
>   5. *b* is the distance from *O* to *F*.
>   6. *c* is the distance from *F* to *A*.
>   7. *d* is the distance from *O* to *B*.
>   8. $theta$ is the measure of angle $\angle COA.$
>   The goal of this project is to parameterize the witch using $theta$ as a parameter. To do this, write equations for *x* and *y* in terms of only $theta.$
> 2. Show that $d=\frac{2a}{\sin  \;theta}.$
> 3. Note that $x=d\;\cos  \;theta.$ Show that $x=2a\;\cot  \;theta.$ When you do this, you will have parameterized the *x*-coordinate of the curve with respect to $theta.$ If you can get a similar equation for *y*, you will have parameterized the curve.
> 4. In terms of $theta,$ what is the angle $\angle EOA?$
> 5. Show that $b+c=2a\;\cos  (\frac{pi}{2}-theta).$
> 6. Show that $y=2a\;\cos  (\frac{pi}{2}-theta)\;\sin  \;theta.$
> 7. Show that $y=2a\;{\sin  }^{2}theta.$ You have now parameterized the *y*-coordinate of the curve with respect to $theta.$
> 8. Conclude that a parameterization of the given witch curve is
>   $$x=2a\;\cot  \;theta,y=2a\;{\sin  }^{2}theta,-∞<theta<∞.$$
> 9. Use your parameterization to show that the given witch curve is the graph of the function $f(x)=\frac{8{a}^{3}}{{x}^{2}+4{a}^{2}}.$

> **Travels with My Ant: The Curtate and Prolate Cycloids.** Earlier in this section, we looked at the parametric equations for a cycloid, which is the path a point on the edge of a wheel traces as the wheel rolls along a straight path. In this project we look at two different variations of the cycloid, called the curtate and prolate cycloids.
> First, let’s revisit the derivation of the parametric equations for a cycloid. Recall that we considered a tenacious ant trying to get home by hanging onto the edge of a bicycle tire. We have assumed the ant climbed onto the tire at the very edge, where the tire touches the ground. As the wheel rolls, the ant moves with the edge of the tire (Figure 7.12).
> As we have discussed, we have a lot of flexibility when parameterizing a curve. In this case we let our parameter *t* represent the angle the tire has rotated through. Looking at Figure 7.12, we see that after the tire has rotated through an angle of *t*, the position of the center of the wheel, $C=({x}_{C},{y}_{C}),$ is given by
> $${x}_{C}=at\;\text{and}\;{y}_{C}=a.$$
> Furthermore, letting $A=({x}_{A},{y}_{A})$ denote the position of the ant, we note that
> $${x}_{C}-{x}_{A}=a\;\sin  \;t\;\text{and}\;{y}_{C}-{y}_{A}=a\;\cos  \;t.$$
> Then
> $$\begin{matrix}{x}_{A}={x}_{C}-a\;\sin  \;t=at-a\;\sin  \;t=a(t-\sin  \;t)\\{y}_{A}={y}_{C}-a\;\cos  \;t=a-a\;\cos  \;t=a(1-\cos  \;t).\end{matrix}$$
> ![(a) The ant clings to the edge of the bicycle tire as the tire rolls along the ground. (b) Using geometry to determine the position of the ant after the tire has rotated through an angle of *t*.](images/CNX_Calc_Figure_11_01_014.jpg)
> Note that these are the same parametric representations we had before, but we have now assigned a physical meaning to the parametric variable *t*.
> After a while the ant is getting dizzy from going round and round on the edge of the tire. So he climbs up one of the spokes toward the center of the wheel. By climbing toward the center of the wheel, the ant has changed his path of motion. The new path has less up-and-down motion and is called a curtate cycloid (Figure 7.13). As shown in the figure, we let *b* denote the distance along the spoke from the center of the wheel to the ant. As before, we let *t* represent the angle the tire has rotated through. Additionally, we let $C=({x}_{C},{y}_{C})$ represent the position of the center of the wheel and $A=({x}_{A},{y}_{A})$ represent the position of the ant.
> ![(a) The ant climbs up one of the spokes toward the center of the wheel. (b) The ant’s path of motion after he climbs closer to the center of the wheel. This is called a curtate cycloid. (c) The new setup, now that the ant has moved closer to the center of the wheel.](images/CNX_Calc_Figure_11_01_015.jpg)
> 1. What is the position of the center of the wheel after the tire has rotated through an angle of *t*?
> 2. Use geometry to find expressions for ${x}_{C}-{x}_{A}$ and for ${y}_{C}-{y}_{A}.$
> 3. On the basis of your answers to parts 1 and 2, what are the parametric equations representing the curtate cycloid? 
> Once the ant’s head clears, he realizes that the bicyclist has made a turn, and is now traveling away from his home. So he drops off the bicycle tire and looks around. Fortunately, there is a set of train tracks nearby, headed back in the right direction. So the ant heads over to the train tracks to wait. After a while, a train goes by, heading in the right direction, and he manages to jump up and just catch the edge of the train wheel (without getting squished!). 
> The ant is still worried about getting dizzy, but the train wheel is slippery and has no spokes to climb, so he decides to just hang on to the edge of the wheel and hope for the best. Now, train wheels have a flange to keep the wheel running on the tracks. So, in this case, since the ant is hanging on to the very edge of the flange, the distance from the center of the wheel to the ant is actually greater than the radius of the wheel (Figure 7.14). 
> The setup here is essentially the same as when the ant climbed up the spoke on the bicycle wheel. We let *b* denote the distance from the center of the wheel to the ant, and we let *t* represent the angle the tire has rotated through. Additionally, we let $C=({x}_{C},{y}_{C})$ represent the position of the center of the wheel and $A=({x}_{A},{y}_{A})$ represent the position of the ant (Figure 7.14). 
> When the distance from the center of the wheel to the ant is greater than the radius of the wheel, his path of motion is called a prolate cycloid. A graph of a prolate cycloid is shown in the figure.
>   images/CNX_Calc_Figure_11_01_016.jpg
> 4. Using the same approach you used in parts 1– 3, find the parametric equations for the path of motion of the ant.
> 5. What do you notice about your answer to part 3 and your answer to part 4? 
> Notice that the ant is actually traveling backward at times (the “loops” in the graph), even though the train continues to move forward. He is probably going to be *really* dizzy by the time he gets home!

### Key Concepts

- Parametric equations provide a convenient way to describe a curve. A parameter can represent time or some other meaningful quantity.
- It is often possible to eliminate the parameter in a parameterized curve to obtain a function or relation describing that curve.
- There is always more than one way to parameterize a curve.
- Parametric equations can describe complicated curves that are difficult or perhaps impossible to describe using rectangular coordinates.

### Exercises

For the following exercises, sketch the curves below by eliminating the parameter *t*. Give the orientation of the curve.

**1.** $x={t}^{2}+2t,$ $y=t+1$

**Solution.**

![A parabola open to the right with (−1, 0) being the point furthest the left with arrow going from the bottom through (−1, 0) and up.](images/CNX_Calc_Figure_11_01_201.jpg)

orientation: bottom to top

**2.** $x=\cos  (t),y=\sin  (t),(0,2pi]$

**3.** $x=2t+4,y=t-1$

**Solution.**

![A straight line passing through (0, −3) and (6, 0) with arrow pointing up and to the right.](images/CNX_Calc_Figure_11_01_203.jpg)

orientation: left to right

**4.** $x=3-t,y=2t-3,1.5\le t\le 3$

For the following exercises, eliminate the parameter and sketch the graphs.

**5.** $x=2{t}^{2},\;y={t}^{4}+1$

**Solution.** $y=\frac{{x}^{2}}{4}+1$

![Half a parabola starting at the origin and passing through (2, 2) with arrow pointed up and to the right.](images/CNX_Calc_Figure_11_01_205.jpg)

For the following exercises, use technology (CAS or calculator) to sketch the parametric equations.

**6.** **[T]** $\begin{matrix}x={t}^{2}+t, & y={t}^{2}-1\end{matrix}$

**7.** **[T]** $\begin{matrix}x={e}^{-t}, & y={e}^{2t}-1\end{matrix}$

**Solution.**

![A curve going through (1, 0) and (0, 3) with arrow pointing up and to the left.](images/CNX_Calc_Figure_11_01_208.jpg)

**8.** **[T]** $\begin{matrix}x=3\;\cos  \;t, & y=4\;\sin  \;t\end{matrix}$

**9.** **[T]** $\begin{matrix}x=\sec  \;t, & y=\cos  \;t\end{matrix}$

**Solution.**

![A graph with asymptotes at the x and y axes. There is a portion of the graph in the third quadrant with arrow pointing down and to the right. There is a portion of the graph in the first quadrant with arrow pointing down and to the right.](images/CNX_Calc_Figure_11_01_210.jpg)

For the following exercises, sketch the parametric equations by eliminating the parameter. Indicate any asymptotes of the graph.

**10.** $x={e}^{t},\;y={e}^{2t}+1$

**11.** $x=6\;\sin  (2theta),y=4\;\cos  (2theta)$

**Solution.**

![An ellipse with minor axis vertical and of length 8 and major axis horizontal and of length 12 that is centered at the origin. The arrows go clockwise.](images/CNX_Calc_Figure_11_01_212.jpg)

**12.** $\begin{matrix}x=\cos  \;theta, & y=2\;\sin  (2theta)\end{matrix}$

**13.** $\begin{matrix}x=3-2\;\cos  \;theta, & y=-5+3\;\sin  \;theta\end{matrix}$

**Solution.**

![An ellipse in the fourth quadrant with minor axis horizontal and of length 4 and major axis vertical and of length 6. The arrows go clockwise.](images/CNX_Calc_Figure_11_01_214.jpg)

**14.** $\begin{matrix}x=4+2\;\cos  \;theta, & y=-1+\sin  \;theta\end{matrix}$

**15.** $\begin{matrix}x=\sec  \;t, & y=\tan  \;t\end{matrix}$

**Solution.**

![A graph with asymptotes at y = x and y = −x. The first part of the graph occurs in the second and third quadrants with vertex at (−1, 0). The second part of the graph occurs in the first and fourth quadrants with vertex as (1, 0).](images/CNX_Calc_Figure_11_01_216.jpg)

Asymptotes are $y=x$ and $y=-x$

**16.** $\begin{matrix}x=\ln  (2t), & y={t}^{2}\end{matrix}$

**17.** $\begin{matrix}x={e}^{t}, & y={e}^{2t}\end{matrix}$

**Solution.**

![A curve starting slightly above the origin and increasing to the right with arrow pointing up and to the right.](images/CNX_Calc_Figure_11_01_218.jpg)

**18.** $\begin{matrix}x={e}^{-2t}, & y={e}^{3t}\end{matrix}$

**19.** $\begin{matrix}x={t}^{3}, & y=3\;\ln  \;t\end{matrix}$

**Solution.**

![A curve with asymptote being the y axis. The curve starts in the fourth quadrant and increases rapidly through (1, 0) at which point is increases much more slowly.](images/CNX_Calc_Figure_11_01_220.jpg)

**20.** $\begin{matrix}x=4\;\sec  \;theta, & y=3\;\tan  \;theta\end{matrix}$

For the following exercises, convert the parametric equations of a curve into rectangular form. No sketch is necessary. State the domain of the rectangular form.

**21.** $\begin{matrix}x={t}^{2}-1, & y=\frac{t}{2}\end{matrix}$

**Solution.** $y=\frac{\sqrt{x+1}}{2}$; domain: $x\in [–1,∞).$

**22.** $\begin{matrix}x=\frac{1}{\sqrt{t+1}}, & y=\frac{t}{1+t},t>-1\end{matrix}$

**23.** $x=4\;\cos  \;theta,y=3\;\sin  \;theta,theta\in (0,2pi]$

**Solution.** $\frac{{x}^{2}}{16}+\frac{{y}^{2}}{9}=1;$ domain $x\in [-4,4].$

**24.** $\begin{matrix}x=\cosh  \;t, & y=\sinh  \;t\end{matrix}$

**25.** $\begin{matrix}x=2t-3, & y=6t-7\end{matrix}$

**Solution.** $y=3x+2;$ domain: all real numbers.

**26.** $\begin{matrix}x={t}^{2}, & y={t}^{3}\end{matrix}$

**27.** $\begin{matrix}x=1+\cos  \;t, & y=3-\sin  \;t\end{matrix}$

**Solution.** ${(x-1)}^{2}+{(y-3)}^{2}=1;$ domain: $x\in [0,2].$

**28.** $\begin{matrix}x=\sqrt{t}, & y=2t+4\end{matrix}$

**29.** $\begin{matrix}x=\sec  \;t, & y=\tan  \;t,pi\le t<\frac{3pi}{2}\end{matrix}$

**Solution.** $y=\sqrt{{x}^{2}-1};$ domain: $x\in (-∞,-1].$

**30.** $\begin{matrix}x=2\;\cosh  \;t, & y=4\;\sinh  \;t\end{matrix}$

**31.** $\begin{matrix}x=\cos  (2t), & y=\sin  \;t\end{matrix}$

**Solution.** ${y}^{2}=\frac{1-x}{2};$ domain: $x\in [-1,1].$

**32.** $x=4t+3,y=16{t}^{2}-9$

**33.** $\begin{matrix}x={t}^{2}, & y=2\;\ln  \;t,t\ge 1\end{matrix}$

**Solution.** $y=\ln  \;x;$ domain: $x\in [1,∞).$

**34.** $\begin{matrix}x={t}^{3}, & y=3\;\ln  \;t,t\ge 1\end{matrix}$

**35.** $\begin{matrix}x={t}^{n}, & y=n\;\ln  \;t,t\ge 1,\end{matrix}$ where *n* is a natural number

**Solution.** $y=\ln  \;x;$ domain: $x\in (0,∞).$

**36.** $\begin{matrix}x=\ln  (5t)\\y=\ln  ({t}^{2})\end{matrix}$ where $1\le t\le e$

**37.** $\begin{matrix}x=2\;\sin  (8t)\\y=2\;\cos  (8t)\end{matrix}$

**Solution.** ${x}^{2}+{y}^{2}=4;$ domain: $x\in [-2,2].$

**38.** $\begin{matrix}x=\tan  \;t\\y={\sec  }^{2}t-1\end{matrix}$

For the following exercises, the pairs of parametric equations represent lines, parabolas, circles, ellipses, or hyperbolas. Name the type of basic curve that each pair of equations represents.

**39.** $\begin{matrix}x=3t+4\\y=5t-2\end{matrix}$

**Solution.** line

**40.** $\begin{matrix}x-4=5t\\y+2=t\end{matrix}$

**41.** $\begin{matrix}x=2t+1\\y={t}^{2}-3\end{matrix}$

**Solution.** parabola

**42.** $\begin{matrix}x=3\;\cos  \;t\\y=3\;\sin  \;t\end{matrix}$

**43.** $\begin{matrix}x=2\;\cos  (3t)\\y=2\;\sin  (3t)\end{matrix}$

**Solution.** circle

**44.** $\begin{matrix}x=\cosh  \;t\\y=\sinh  \;t\end{matrix}$

**45.** $\begin{matrix}x=3\;\cos  \;t\\y=4\;\sin  \;t\end{matrix}$

**Solution.** ellipse

**46.** $\begin{matrix}x=2\;\cos  (3t)\\y=5\;\sin  (3t)\end{matrix}$

**47.** $\begin{matrix}x=3\;\cosh  (4t)\\y=4\;\sinh  (4t)\end{matrix}$

**Solution.** hyperbola

**48.** $\begin{matrix}x=2\;\cosh  \;t\\y=2\;\sinh  \;t\end{matrix}$

**49.** Show that $\begin{matrix}x=h+r\;\cos  \;theta\\y=k+r\;\sin  \;theta\end{matrix}$ represents the equation of a circle.

**50.** Use the equations in the preceding problem to find a set of parametric equations for a circle whose radius is 5 and whose center is $(-2,\;3).$

For the following exercises, use a graphing utility to graph the curve represented by the parametric equations and identify the curve from its equation.

**51.** **[T]** $\begin{matrix}x=theta+\sin  \;theta\\y=1-\cos  \;theta\end{matrix}$

**Solution.** The equations represent a cycloid.

![A graph starting at (−6, 0) increasing rapidly to a sharp point at (−3, 2) and then decreasing rapidly to the origin. The graph is symmetric about the y axis, so the graph increases rapidly to (3, 2) before decreasing rapidly to (6, 0).](images/CNX_Calc_Figure_11_01_222.jpg)

**52.** **[T]** $\begin{matrix}x=2t-2\;\sin  \;t\\y=2-2\;\cos  \;t\end{matrix}$

**53.** **[T]** $\begin{matrix}x=t-0.5\;\sin  \;t\\y=1-1.5\;\cos  \;t\end{matrix}$

**Solution.**

![A graph starting at roughly (−6, 0) increasing to a rounded point and then decreasing to roughly (0, −0.5). The graph is symmetric about the y axis, so the graph increases to a rounded point before decreasing to roughly (6, 0).](images/CNX_Calc_Figure_11_01_231.jpg)

**54.** An airplane traveling horizontally at 100 m/s over flat ground at an elevation of 4000 meters must drop an emergency package on a target on the ground. The trajectory of the package is given by $x=100t,y=-4.9{t}^{2}+4000,t\ge 0$ where the origin is the point on the ground directly beneath the plane at the moment of release. How many horizontal meters before the target should the package be released in order to hit the target?

**55.** The trajectory of a bullet is given by $x={v}_{0}(\cos  \;alpha)\;t,y={v}_{0}(\sin  \;alpha)\;t-\frac{1}{2}g{t}^{2}$ where ${v}_{0}=500\;\text{m/s,}$ $g=9.8=9.8{\;\text{m/s}}^{2},$ and $alpha=30\;\text{degrees}.$ When will the bullet hit the ground? How far from the gun will the bullet hit the ground?

**Solution.** 22,092 meters at approximately 51 seconds.

**56.** **[T]** Use technology to sketch the curve represented by $x=\sin  (4t),y=\sin  (3t),0\le t\le 2pi.$

**57.** **[T]** Use technology to sketch $x=2\;\tan  (t),y=3\;\sec  (t),-pi<t<pi.$

**Solution.**

![A graph with asymptotes roughly near y = x and y = −x. The first part of the graph is in the first and second quadrants with vertex near (0, 3). The second part of the graph is in the third and fourth quadrants with vertex near (0, −3).](images/CNX_Calc_Figure_11_01_226.jpg)

**58.** Sketch the curve known as an *epitrochoid*, which gives the path of a point on a circle of radius *b* as it rolls on the outside of a circle of radius *a*. The equations are

$\begin{matrix}x=(a+b)\cos  \;t-c·\cos  [\frac{(a+b)t}{b}]\\y=(a+b)\sin  \;t-c·\sin  [\frac{(a+b)t}{b}].\end{matrix}$ 
Let $a=1,b=2,c=1.$

**59.** **[T]** Use technology to sketch the spiral curve given by $x=t\;\cos  (t),y=t\;\sin  (t)$ from $-2pi\le t\le 2pi.$

**Solution.**

![A graph starting at roughly (−6, −1) decreasing to a minimum in the third quadrant near (−1, −4.8) increasing through roughly (0, −4.7) and (3, 0) to a maximum near (1, 1.9) before decreasing through (0, 1.5) to the origin. The graph is symmetric about the y axis, so the graph increases through (0, 1.5) to a maximum in the second quadrant, decreases again through (0, −4.7), and then increases to (6, −1).](images/CNX_Calc_Figure_11_01_228.jpg)

**60.** **[T]** Use technology to graph the curve given by the parametric equations $x=2\;\cot  (t),y=1-\cos  (2t),-pi\text{/}2\le t\le pi\text{/}2.$ This curve is known as the witch of Agnesi.

**61.** **[T]** Sketch the curve given by parametric equations $\begin{matrix}x=\cosh  (t)\\y=\sinh  (t),\end{matrix}$ where $-2\le t\le 2.$

**Solution.**

![A vaguely parabolic graph with vertex at the origin that is open to the right.](images/CNX_Calc_Figure_11_01_230.jpg)

### Key Terms

- **cycloid** — the curve traced by a point on the rim of a circular wheel as the wheel rolls along a straight line without slippage
- **cusp** — a pointed end or part where two curves meet
- **orientation** — the direction that a point moves on a graph as the parameter increases
- **parameter** — an independent variable that both *x* and *y* depend on in a parametric curve; usually represented by the variable *t*
- **parametric curve** — the graph of the parametric equations $x(t)$ and $y(t)$ over an interval $a\le t\le b$ combined with the equations
- **parametric equations** — the equations $x=x(t)$ and $y=y(t)$ that define a parametric curve
- **parameterization of a curve** — rewriting the equation of a curve defined by a function $y=f(x)$ as parametric equations


## 7.2. Calculus of Parametric Curves


**Learning Objectives.**

- Determine derivatives and equations of tangents for parametric curves.
- Find the area under a parametric curve.
- Use the equation for arc length of a parametric curve.
- Apply the formula for surface area to a volume generated by a parametric curve.

Now that we have introduced the concept of a parameterized curve, our next step is to learn how to work with this concept in the context of calculus. For example, if we know a parameterization of a given curve, is it possible to calculate the slope of a tangent line to the curve? How about the arc length of the curve? Or the area under the curve?

Another scenario: Suppose we would like to represent the location of a baseball after the ball leaves a pitcher’s hand. If the position of the baseball is represented by the plane curve $(x(t),y(t)),$ then we should be able to use calculus to find the speed of the ball at any given time. Furthermore, we should be able to calculate just how far that ball has traveled as a function of time.

### Derivatives of Parametric Equations

We start by asking how to calculate the slope of a line tangent to a parametric curve at a point. Consider the plane curve defined by the parametric equations

$$x(t)=2t+3,\;y(t)=3t-4,\;-2\le t\le 3.$$

The graph of this curve appears in Figure 7.15. It is a line segment starting at $(-1,-10)$ and ending at $(9,5).$

![Graph of the line segment described by the given parametric equations.](images/CNX_Calc_Figure_11_02_001.jpg)

We can eliminate the parameter by first solving the equation $x(t)=2t+3$ for *t*:

$$\begin{matrix}x(t) & = & 2t+3\\x-3 & = & 2t\\t & = & \frac{x-3}{2}.\end{matrix}$$

Substituting this into $y(t),$ we obtain

$$\begin{matrix}y(t) & = & 3t-4\\y & = & 3(\frac{x-3}{2})-4\\y & = & \frac{3x}{2}-\frac{9}{2}-4\\y & = & \frac{3x}{2}-\frac{17}{2}.\end{matrix}$$

The slope of this line is given by $\frac{dy}{dx}=\frac{3}{2}.$ Next we calculate ${x}^{\prime }(t)$ and ${y}^{\prime }(t).$ This gives ${x}^{\prime }(t)=2$ and ${y}^{\prime }(t)=3.$ Notice that $\frac{dy}{dx}=\frac{dy\text{/}dt}{dx\text{/}dt}=\frac{3}{2}.$ This is no coincidence, as outlined in the following theorem.

> **Derivative of Parametric Equations.** Consider the plane curve defined by the parametric equations $x=x(t)$ and $y=y(t).$ Suppose that ${x}^{\prime }(t)$ and ${y}^{\prime }(t)$ exist, and assume that ${x}^{\prime }(t)\ne 0.$ Then the derivative $\frac{dy}{dx}$ is given by
> $$\frac{dy}{dx}=\frac{dy\text{/}dt}{dx\text{/}dt}=\frac{{y}^{\prime }(t)}{{x}^{\prime }(t)}.$$

#### Proof

This theorem can be proven using the Chain Rule. In particular, assume that the parameter *t* can be eliminated, yielding a differentiable function $y=F(x).$ Then $y(t)=F(x(t)).$ Differentiating both sides of this equation using the Chain Rule yields

$${y}^{\prime }(t)={F}^{\prime }(x(t)){x}^{\prime }(t),$$

so

$${F}^{\prime }(x(t))=\frac{{y}^{\prime }(t)}{{x}^{\prime }(t)}.$$

But ${F}^{\prime }(x(t))=\frac{dy}{dx},$ which proves the theorem.

□

Section 7.2 can be used to calculate derivatives of plane curves, as well as critical points. Recall that a critical point of a differentiable function $y=f(x)$ is any point $x={x}_{0}$ such that either ${f}^{\prime }({x}_{0})=0$ or ${f}^{\prime }({x}_{0})$ does not exist. Section 7.2 gives a formula for the slope of a tangent line to a curve defined parametrically regardless of whether the curve can be described by a function $y=f(x)$ or not.

**Example 7.4.** *Finding the Derivative of a Parametric Curve.* Calculate the derivative $\frac{dy}{dx}$ for each of the following parametrically defined plane curves, and locate any critical points on their respective graphs.

1. $x(t)={t}^{2}-3,\;y(t)=2t-1,\;-3\le t\le 4$
2. $x(t)=2t+1,\;y(t)={t}^{3}-3t+4,\;-2\le t\le 2$
3. $x(t)=5\;\cos  \;t,\;y(t)=5\;\sin  \;t,\;0\le t\le 2pi$

**Solution.** 1. To apply Section 7.2, first calculate ${x}^{\prime }(t)$ and ${y}^{\prime }(t)\text{:}$
  $$\begin{matrix}{x}^{\prime }(t)=2t\\{y}^{\prime }(t)=2.\end{matrix}$$
  Next substitute these into the equation:
  $$\begin{matrix}\frac{dy}{dx}=\frac{dy\text{/}dt}{dx\text{/}dt}\\\frac{dy}{dx}=\frac{2}{2t}\\\frac{dy}{dx}=\frac{1}{t}.\end{matrix}$$
  This derivative is undefined when $t=0.$ Calculating $x(0)$ and $y(0)$ gives $x(0)={(0)}^{2}-3=-3$ and $y(0)=2(0)-1=-1,$ which corresponds to the point $(-3,-1)$ on the graph. The graph of this curve is a parabola opening to the right, and the point $(-3,-1)$ is its vertex as shown.
  images/CNX_Calc_Figure_11_02_002.jpg
2. To apply Section 7.2, first calculate ${x}^{\prime }(t)$ and ${y}^{\prime }(t)\text{:}$
  $$\begin{matrix}{x}^{\prime }(t)=2\\{y}^{\prime }(t)=3{t}^{2}-3.\end{matrix}$$
  Next substitute these into the equation:
  $$\begin{matrix}\frac{dy}{dx}=\frac{dy\text{/}dt}{dx\text{/}dt}\\\frac{dy}{dx}=\frac{3{t}^{2}-3}{2}.\end{matrix}$$
  This derivative is zero when $t=±1.$ When $t=-1$ we have
  $$x(-1)=2(-1)+1=-1\;\text{and}\;y(-1)={(-1)}^{3}-3(-1)+4=-1+3+4=6,$$
  which corresponds to the point $(-1,6)$ on the graph. When $t=1$ we have
  $$x(1)=2(1)+1=3\;\text{and}\;y(1)={(1)}^{3}-3(1)+4=1-3+4=2,$$
  which corresponds to the point $(3,2)$ on the graph. The point $(3,2)$ is a relative minimum and the point $(-1,6)$ is a relative maximum, as seen in the following graph.
  images/CNX_Calc_Figure_11_02_003.jpg
3. To apply Section 7.2, first calculate ${x}^{\prime }(t)$ and ${y}^{\prime }(t)\text{:}$
  $$\begin{matrix}{x}^{\prime }(t)=-5\;\sin  \;t\\{y}^{\prime }(t)=5\;\cos  \;t.\end{matrix}$$
  Next substitute these into the equation:
  $$\begin{matrix}\frac{dy}{dx}=\frac{dy\text{/}dt}{dx\text{/}dt}\\\frac{dy}{dx}=\frac{5\;\cos  \;t}{-5\;\sin  \;t}\\\frac{dy}{dx}=-\cot  \;t.\end{matrix}$$
  This derivative is zero when $\cos  \;t=0$ and is undefined when $\sin  \;t=0.$ This gives $t=0,\frac{pi}{2},pi,\frac{3pi}{2},\text{and}\;2pi$ as critical points for *t.* Substituting each of these into $x(t)$ and $y(t),$ we obtain
  | $t$ | $x(t)$ | $y(t)$ |
  |---|---|---|
  |  |  |  |
  | $\frac{pi}{2}$ |  |  |
  | $pi$ |  |  |
  | $\frac{3pi}{2}$ |  |  |
  | $2pi$ |  |  |
  These points correspond to the sides, top, and bottom of the circle that is represented by the parametric equations (Figure 7.18). On the left and right edges of the circle, the derivative is undefined, and on the top and bottom, the derivative equals zero.
  images/CNX_Calc_Figure_11_02_004.jpg

**Checkpoint 7.4.** Calculate the derivative $dy\text{/}dx$ for the plane curve defined by the equations

$$x(t)={t}^{2}-4t,\;y(t)=2{t}^{3}-6t,\;-2\le t\le 3$$

and locate any critical points on its graph.

**Solution.** ${x}^{\prime }(t)=2t-4$ and ${y}^{\prime }(t)=6{t}^{2}-6,$ so $\frac{dy}{dx}=\frac{6{t}^{2}-6}{2t-4}=\frac{3{t}^{2}-3}{t-2}.$ 
This expression is undefined when $t=2$ and equal to zero when $t=±1.$

![A curve going from (12, −4) through the origin and (−4, 0) to (−3, 36) with arrows in that order. The point (12, −4) is marked t = −2 and the point (−3, 36) is marked t = 3. On the graph there are also written three equations: x(t) = t2 – 4t, y(t) = 2t3 – 6t, and −2 ≤ t ≤ 3.](images/CNX_Calc_Figure_11_02_005.jpg)

**Hint.** Calculate ${x}^{\prime }(t)$ and ${y}^{\prime }(t)$ and use Section 7.2.

**Example 7.5.** *Finding a Tangent Line.* Find an equation of the tangent line to the curve defined by the equations

$$x(t)={t}^{2}-3,\;y(t)=2t-1,\;-3\le t\le 4\;\text{when}\;t=2.$$

**Solution.** First find the slope of the tangent line using Section 7.2, which means calculating ${x}^{\prime }(t)$ and ${y}^{\prime }(t)\text{:}$

$$\begin{matrix}{x}^{\prime }(t)=2t\\{y}^{\prime }(t)=2.\end{matrix}$$

Next substitute these into the equation:

$$\begin{matrix}\frac{dy}{dx}=\frac{dy\text{/}dt}{dx\text{/}dt}\\\frac{dy}{dx}=\frac{2}{2t}\\\frac{dy}{dx}=\frac{1}{t}.\end{matrix}$$

When $t=2,$ $\frac{dy}{dx}=\frac{1}{2},$ so this is the slope of the tangent line. Calculating $x(2)$ and $y(2)$ gives

$$x(2)={(2)}^{2}-3=1\;\text{and}\;y(2)=2(2)-1=3,$$

which corresponds to the point $(1,3)$ on the graph (Figure 7.19). Now use the point-slope form of the equation of a line to find an equation of the tangent line:

$$\begin{matrix}y-{y}_{0} & = & m(x-{x}_{0})\\y-3 & = & \frac{1}{2}(x-1)\\y-3 & = & \frac{1}{2}x-\frac{1}{2}\\y & = & \frac{1}{2}x+\frac{5}{2}.\end{matrix}$$

![Tangent line to the parabola described by the given parametric equations when $t=2.$](images/CNX_Calc_Figure_11_02_006.jpg)

**Checkpoint 7.5.** Find an equation of the tangent line to the curve defined by the equations

$$x(t)={t}^{2}-4t,\;y(t)=2{t}^{3}-6t,\;-2\le t\le 10\;\text{when}\;t=5.$$

**Solution.** The equation of the tangent line is $y=24x+100.$

**Hint.** Calculate ${x}^{\prime }(t)$ and ${y}^{\prime }(t)$ and use Section 7.2.

### Second-Order Derivatives

Our next goal is to see how to take the second derivative of a function defined parametrically. The second derivative of a function $y=f(x)$ is defined to be the derivative of the first derivative; that is,

$$\frac{{d}^{2}y}{d{x}^{2}}=\frac{d}{dx}[\frac{dy}{dx}].$$

Since $\frac{dy}{dx}=\frac{dy\text{/}dt}{dx\text{/}dt},$ we can replace the $y$ on both sides of this equation with $\frac{dy}{dx}.$ This gives us

$$\frac{{d}^{2}y}{d{x}^{2}}=\frac{d}{dx}(\frac{dy}{dx})=\frac{(d\text{/}dt)(dy\text{/}dx)}{dx\text{/}dt}.$$

If we know $dy\text{/}dx$ as a function of *t,* then this formula is straightforward to apply.

**Example 7.6.** *Finding a Second Derivative.* Calculate the second derivative ${d}^{2}y\text{/}d{x}^{2}$ for the plane curve defined by the parametric equations $x(t)={t}^{2}-3,y(t)=2t-1,-3\le t\le 4.$

**Solution.** From Example 7.4 we know that $\frac{dy}{dx}=\frac{2}{2t}=\frac{1}{t}.$ Using Section 7.2, we obtain

$$\frac{{d}^{2}y}{d{x}^{2}}=\frac{(d\text{/}dt)(dy\text{/}dx)}{dx\text{/}dt}=\frac{(d\text{/}dt)(1\text{/}t)}{2t}=\frac{-{t}^{-2}}{2t}=-\frac{1}{2{t}^{3}}.$$

**Checkpoint 7.6.** Calculate the second derivative ${d}^{2}y\text{/}d{x}^{2}$ for the plane curve defined by the equations

$$x(t)={t}^{2}-4t,\;y(t)=2{t}^{3}-6t,\;-2\le t\le 3$$

and locate any critical points on its graph.

**Solution.** $\frac{{d}^{2}y}{d{x}^{2}}=\frac{3{t}^{2}-12t+3}{2{(t-2)}^{3}}.$ Critical points $(5,4),(-3,-4),\text{and}\;(-4,4).$

**Hint.** Start with the solution from the previous checkpoint, and use Section 7.2.

### Integrals Involving Parametric Equations

Now that we have seen how to calculate the derivative of a plane curve, the next question is this: How do we find the area under a curve defined parametrically? Recall the cycloid defined by the equations $x(t)=t-\sin  \;t,\;y(t)=1-\cos  \;t.$ Suppose we want to find the area of the shaded region in the following graph.

![Graph of a cycloid with the arch over $(0,2pi)$ highlighted.](images/CNX_Calc_Figure_11_02_007.jpg)

To derive a formula for the area under the curve defined by the functions

$$x=x(t),\;y=y(t),\;a\le t\le b,$$

we assume that $x(t)$ is increasing on the interval $t \in  [a, b]$ and $x(t)$ is differentiable and start with an equal partition of the interval $a\le t\le b.$ Suppose ${t}_{0}=a<{t}_{1}<{t}_{2}<\cdots <{t}_{n}=b$ and consider the following graph.

![Approximating the area under a parametrically defined curve.](images/CNX_Calc_Figure_11_02_012.jpg)

We use rectangles to approximate the area under the curve. The height of the $i$th rectangle is $y({t}_{i-1})$, so an approximation to the area is

$$\begin{matrix}\begin{matrix} & \sum_{i=1}^{n}y({t}_{i-1})(x({t}_{i})-x({t}_{i-1}))\\= & \sum_{i=1}^{n}y({t}_{i-1})\frac{(x({t}_{i})-x({t}_{i-1}))}{({t}_{i}-{t}_{i-1})}({t}_{i}-{t}_{i-1})\\ & \to {\int }_{a}^{b}y(t)x'(t)dt \text{as max}\{({t}_{i}-{t}_{i-1})\}\to 0\end{matrix}\end{matrix}$$

This follows from results obtained in Calculus 1 for the function $y({t}_{i-1})\frac{(x({t}_{i})-x({t}_{i-1}))}{({t}_{i}-{t}_{i-1})}.$

Then a Riemann sum for the area is

$${A}_{n}=\sum_{i=1}^{n}y(\overset{-}{{t}_{i}})\;(x({t}_{i})-x({t}_{i-1})).$$

Multiplying and dividing each area by ${t}_{i}-{t}_{i-1}$ gives

$${A}_{n}=\sum_{i=1}^{n}y(x({\overset{-}{t}}_{i}))\;(\frac{x({t}_{i})-x({t}_{i-1})}{{t}_{i}-{t}_{i-1}})({t}_{i}-{t}_{i-1})=\sum_{i=1}^{n}y(x({\overset{-}{t}}_{i}))\;(\frac{x({t}_{i})-x({t}_{i-1})}{\text{Δ}t})\text{Δ}t.$$

Taking the limit as $n$ approaches infinity gives

$$A=\lim_{n\to ∞}{A}_{n}={\int }_{a}^{b}y(t){x}^{\prime }(t)\;dt.$$

If $x$ is a decreasing function for $a\le t\le b$, a similar derivation will show that the area is given by $\begin{matrix}-{\int }_{a}^{b}y(t)x'(t)dt & =\end{matrix}{\int }_{a}^{b}y(t)x'(t)dt$

This leads to the following theorem.

> **Area under a Parametric Curve.** Suppose a smooth curve is defined parametrically by
> $$x=x(t),\;y=y(t),\;a\le t\le b$$
> where $x(t)$ and $y(t)$ are continuously differentiable, $y(t)\ge 0,$ and ${x}^{\prime }(t)\ge 0$ on $[a,b].$ Then the area bounded by the curve, the $x$-axis, and the vertical lines $x=x(a)$ and $x=x(b)$ is given by
> $$A={\int }_{a}^{b}y(t){x}^{\prime }(t)\;dt.$$

**Example 7.7.** *Finding the Area under a Parametric Curve.* Find the area under the curve of the cycloid defined by the equations

$$x(t)=t-\sin  \;t,\;y(t)=1-\cos  \;t,\;0\le t\le 2pi.$$

**Solution.** Using Section 7.2, we have

$$\begin{matrix}A & ={\int }_{a}^{b}y(t){x}^{\prime }(t)\;dt\\ & ={\int }_{0}^{2pi}(1-\cos  \;t)(1-\cos  \;t)\;dt\\ & ={\int }_{0}^{2pi}(1-2\;\cos  \;t+{\cos  }^{2}t)dt\\ & ={\int }_{0}^{2pi}(1-2\;\cos  \;t+\frac{1+\cos  \;2t}{2})\;dt\\ & ={\int }_{0}^{2pi}(\frac{3}{2}-2\;\cos  \;t+\frac{\cos  \;2t}{2})\;dt\\ & ={\frac{3t}{2}-2\;\sin  \;t+\frac{\sin  \;2t}{4}|}_{0}^{2pi}\\ & =3pi.\end{matrix}$$

**Checkpoint 7.7.** Find the area under the curve of the hypocycloid defined by the equations

$$x(t)=3\;\cos  \;t+\cos  \;3t,\;y(t)=3\;\sin  \;t-\sin  \;3t,\;0\le t\le pi.$$

**Solution.** $A=3pi$ (Note that the integral formula actually yields a negative answer. This is due to the fact that $x(t)$ is a decreasing function over the interval $[0,2pi];$ that is, the curve is traced from right to left.)

**Hint.** Use Section 7.2, along with the identities $\sin  \;alpha\;\sin  \;beta=\frac{1}{2}[\cos  (alpha-beta)-\cos  (alpha+beta)]$ and ${\sin  }^{2}t=\frac{1-\cos  \;2t}{2}.$

### Arc Length of a Parametric Curve

In addition to finding the area under a parametric curve, we sometimes need to find the arc length of a parametric curve. In the case of a line segment, arc length is the same as the distance between the endpoints. If a particle travels from point *A* to point *B* along a curve, then the distance that particle travels is the arc length. To develop a formula for arc length, we start with an approximation by line segments as shown in the following graph.

![Approximation of a curve by line segments.](images/CNX_Calc_Figure_11_02_008.jpg)

Given a plane curve defined by the functions $x=x(t),y=y(t),a\le t\le b,$ we start by partitioning the interval $[a,b]$ into *n* equal subintervals: ${t}_{0}=a<{t}_{1}<{t}_{2}<\cdots <{t}_{n}=b.$ The width of each subinterval is given by $\text{Δ}t=(b-a)\text{/}n.$ We can calculate the length of each line segment:

$$\begin{matrix}\\{d}_{1}=\sqrt{{(x({t}_{1})-x({t}_{0}))}^{2}+{(y({t}_{1})-y({t}_{0}))}^{2}}\\{d}_{2}=\sqrt{{(x({t}_{2})-x({t}_{1}))}^{2}+{(y({t}_{2})-y({t}_{1}))}^{2}}\;\text{etc}.\end{matrix}$$

Then add these up. We let *s* denote the exact arc length and ${s}_{n}$ denote the approximation by *n* line segments:

$$s\approx \sum_{k=1}^{n}{s}_{k}=\sum_{k=1}^{n}\sqrt{{(x({t}_{k})-x({t}_{k-1}))}^{2}+{(y({t}_{k})-y({t}_{k-1}))}^{2}}.$$

If we assume that $x(t)$ and $y(t)$ are differentiable functions of *t,* then the Mean Value Theorem (Introduction to the Applications of Derivatives) applies, so in each subinterval $[{t}_{k-1},{t}_{k}]$ there exist ${\overset{\^{}}{t}}_{k}$ and ${\tilde{t}}_{k}$ such that

$$\begin{matrix}\\x({t}_{k})-x({t}_{k-1})={x}^{\prime }({\overset{\^{}}{t}}_{k})({t}_{k}-{t}_{k-1})={x}^{\prime }({\overset{\^{}}{t}}_{k})\text{Δ}t\\y({t}_{k})-y({t}_{k-1})={y}^{\prime }({\tilde{t}}_{k})({t}_{k}-{t}_{k-1})={y}^{\prime }({\tilde{t}}_{k})\text{Δ}t.\end{matrix}$$

Therefore Section 7.2 becomes

$$\begin{matrix}s & \approx \sum_{k=1}^{n}{s}_{k}\\ & =\sum_{k=1}^{n}\sqrt{{({x}^{\prime }({\overset{\^{}}{t}}_{k})\text{Δ}t)}^{2}+{({y}^{\prime }({\tilde{t}}_{k})\text{Δ}t)}^{2}}\\ & =\sum_{k=1}^{n}\sqrt{{({x}^{\prime }({\overset{\^{}}{t}}_{k}))}^{2}{(\text{Δ}t)}^{2}+{({y}^{\prime }({\tilde{t}}_{k}))}^{2}{(\text{Δ}t)}^{2}}\\ & =(\sum_{k=1}^{n}\sqrt{{({x}^{\prime }({\overset{\^{}}{t}}_{k}))}^{2}+{({y}^{\prime }({\tilde{t}}_{k}))}^{2}})\text{Δ}t.\end{matrix}$$

This is a Riemann sum that approximates the arc length over a partition of the interval $[a,b].$ If we further assume that the derivatives are continuous and let the number of points in the partition increase without bound, the approximation approaches the exact arc length. This gives

$$\begin{matrix}s & =\lim_{n\to ∞}\sum_{k=1}^{n}{s}_{k}\\ & =\lim_{n\to ∞}(\sum_{k=1}^{n}\sqrt{{({x}^{\prime }({\overset{\^{}}{t}}_{k}))}^{2}+{({y}^{\prime }({\tilde{t}}_{k}))}^{2}})\text{Δ}t\\ & ={\int }_{a}^{b}\sqrt{{({x}^{\prime }(t))}^{2}+{({y}^{\prime }(t))}^{2}}dt.\end{matrix}$$

When taking the limit, the values of ${\overset{\^{}}{t}}_{k}$ and ${\tilde{t}}_{k}$ are both contained within the same ever-shrinking interval of width $\text{Δ}t,$ so they must converge to the same value.

We can summarize this method in the following theorem.

> **Arc Length of a Parametric Curve.** Consider the plane curve defined by the parametric equations
> $$x=x(t),\;y=y(t),\;{t}_{1}\le t\le {t}_{2}$$
> and assume that $x(t)$ and $y(t)$ are differentiable functions of *t.* Then the arc length of this curve is given by
> $$s={\int }_{{t}_{1}}^{{t}_{2}}\sqrt{{(\frac{dx}{dt})}^{2}+{(\frac{dy}{dt})}^{2}}dt.$$

At this point a side derivation leads to a previous formula for arc length. In particular, suppose the parameter can be eliminated, leading to a function $y=F(x).$ Then $y(t)=F(x(t))$ and the Chain Rule gives ${y}^{\prime }(t)={F}^{\prime }(x(t)){x}^{\prime }(t).$ Substituting this into Section 7.5 gives

$$\begin{matrix}s & ={\int }_{{t}_{1}}^{{t}_{2}}\sqrt{{(\frac{dx}{dt})}^{2}+{(\frac{dy}{dt})}^{2}}dt\\ & ={\int }_{{t}_{1}}^{{t}_{2}}\sqrt{{(\frac{dx}{dt})}^{2}+{({F}^{\prime }(x)\frac{dx}{dt})}^{2}}dt\\ & ={\int }_{{t}_{1}}^{{t}_{2}}\sqrt{{(\frac{dx}{dt})}^{2}(1+{({F}^{\prime }(x))}^{2})}dt\\ & ={\int }_{{t}_{1}}^{{t}_{2}}{x}^{\prime }(t)\sqrt{1+{(\frac{dy}{dx})}^{2}}dt.\end{matrix}$$

Here we have assumed that ${x}^{\prime }(t)>0,$ which is a reasonable assumption. The Chain Rule gives $dx={x}^{\prime }(t)\;dt,$ and letting $a=x({t}_{1})$ and $b=x({t}_{2})$ we obtain the formula

$$s={\int }_{a}^{b}\sqrt{1+{(\frac{dy}{dx})}^{2}}dx,$$

which is the formula for arc length obtained in the Introduction to the Applications of Integration.

**Example 7.8.** *Finding the Arc Length of a Parametric Curve.* Find the arc length of the semicircle defined by the equations

$$x(t)=3\;\cos  \;t,\;y(t)=3\;\sin  \;t,\;0\le t\le pi.$$

**Solution.** The values $t=0$ to $t=pi$ trace out the red curve in Figure 7.22. To determine its length, use Section 7.5:

$$\begin{matrix}s & ={\int }_{{t}_{1}}^{{t}_{2}}\sqrt{{(\frac{dx}{dt})}^{2}+{(\frac{dy}{dt})}^{2}}dt\\ & ={\int }_{0}^{pi}\sqrt{{(-3\;\sin  \;t)}^{2}+{(3\;\cos  \;t)}^{2}}dt\\ & ={\int }_{0}^{pi}\sqrt{9\;{\sin  }^{2}t+9\;{\cos  }^{2}t}\;dt\\ & ={\int }_{0}^{pi}\sqrt{9({\sin  }^{2}t+{\cos  }^{2}t)}dt\\ & ={\int }_{0}^{pi}3dt={3t|}_{0}^{pi}=3pi.\end{matrix}$$

Note that the formula for the arc length of a semicircle is $pir$ and the radius of this circle is 3. This is a great example of using calculus to derive a known formula of a geometric quantity.

![The arc length of the semicircle is equal to its radius times $\text{π.}$](images/CNX_Calc_Figure_11_02_009.jpg)

**Checkpoint 7.8.** Find the arc length of the curve defined by the equations

$$x(t)=3{t}^{2},\;y(t)=2{t}^{3},\;1\le t\le 3.$$

**Solution.** $s=2({10}^{3\text{/}2}-{2}^{3\text{/}2})\approx 57.589$

**Hint.** Use Section 7.5.

We now return to the problem posed at the beginning of the section about a baseball leaving a pitcher’s hand. Ignoring the effect of air resistance (unless it is a curve ball!), the ball travels a parabolic path. Assuming the pitcher’s hand is at the origin and the ball travels left to right in the direction of the positive *x*-axis, the parametric equations for this curve can be written as

$$x(t)=140t,\;y(t)=-16{t}^{2}+2t$$

where *t* represents time. We first calculate the distance the ball travels as a function of time. This distance is represented by the arc length. We can modify the arc length formula slightly. First rewrite the functions $x(t)$ and $y(t)$ using *v* as an independent variable, so as to eliminate any confusion with the parameter *t*:

$$x(v)=140v,\;y(v)=-16{v}^{2}+2v.$$

Then we write the arc length formula as follows:

$$\begin{matrix}s(t) & ={\int }_{0}^{t}\sqrt{{(\frac{dx}{dv})}^{2}+{(\frac{dy}{dv})}^{2}}dv\\ & ={\int }_{0}^{t}\sqrt{{140}^{2}+{(-32v+2)}^{2}}dv.\end{matrix}$$

The variable *v* acts as a dummy variable that disappears after integration, leaving the arc length as a function of time *t.* To integrate this expression we can use a formula from Appendix A,

$$\int \sqrt{{a}^{2}+{u}^{2}}du=\frac{u}{2}\sqrt{{a}^{2}+{u}^{2}}+\frac{{a}^{2}}{2}\ln  |u+\sqrt{{a}^{2}+{u}^{2}}|+C.$$

We set $a=140$ and $u=-32v+2.$ This gives $du=-32dv,$ so $dv=-\frac{1}{32}du.$ Therefore

$$\begin{matrix}\int \sqrt{{140}^{2}+{(-32v+2)}^{2}}dv & =-\frac{1}{32}\int \sqrt{{a}^{2}+{u}^{2}}du\\ & =-\frac{1}{32}[\begin{matrix}\frac{(-32v+2)}{2}\sqrt{{140}^{2}+{(-32v+2)}^{2}}\\+\frac{{140}^{2}}{2}\ln  |(-32v+2)+\sqrt{{140}^{2}+{(-32v+2)}^{2}}|\end{matrix}]+C\end{matrix}$$

and

$$\begin{matrix}s(t) & =-\frac{1}{32}[\frac{(-32t+2)}{2}\sqrt{{140}^{2}+{(-32t+2)}^{2}}+\frac{{140}^{2}}{2}\ln  |(-32t+2)+\sqrt{{140}^{2}+{(-32t+2)}^{2}}|]\\ & \;+\frac{1}{32}[\sqrt{{140}^{2}+{2}^{2}}+\frac{{140}^{2}}{2}\ln  |2+\sqrt{{140}^{2}+{2}^{2}}|]\\ & =(\frac{t}{2}-\frac{1}{32})\sqrt{1024{t}^{2}-128t+19604}-\frac{1225}{4}\ln  |(-32t+2)+\sqrt{1024{t}^{2}-128t+19604}|\\ & \;+\frac{\sqrt{19604}}{32}+\frac{1225}{4}\ln  (2+\sqrt{19604}).\end{matrix}$$

This function represents the distance traveled by the ball as a function of time. To calculate the speed, take the derivative of this function with respect to *t.* While this may seem like a daunting task, it is possible to obtain the answer directly from the Fundamental Theorem of Calculus:

$$\frac{d}{dx}{\int }_{a}^{x}f(u)\;du=f(x).$$

Therefore

$$\begin{matrix}{s}^{\prime }(t) & =\frac{d}{dt}[s(t)]\\ & =\frac{d}{dt}[{\int }_{0}^{t}\sqrt{{140}^{2}+{(-32v+2)}^{2}}dv]\\ & =\sqrt{{140}^{2}+{(-32t+2)}^{2}}\\ & =\sqrt{1024{t}^{2}-128t+19604}\\ & =2\sqrt{256{t}^{2}-32t+4901}.\end{matrix}$$

One third of a second after the ball leaves the pitcher’s hand, the distance it travels is equal to

$$\begin{matrix}s(\frac{1}{3}) & =(\frac{1\text{/}3}{2}-\frac{1}{32})\sqrt{1024{(\frac{1}{3})}^{2}-128(\frac{1}{3})+19604}\\ & \;-\frac{1225}{4}\ln  |(-32(\frac{1}{3})+2)+\sqrt{1024{(\frac{1}{3})}^{2}-128(\frac{1}{3})+19604}|\\ & \;+\frac{\sqrt{19604}}{32}+\frac{1225}{4}\ln  (2+\sqrt{19604})\\ & \approx 46.69\;\text{feet}.\end{matrix}$$

This value is just over three quarters of the way to home plate. The speed of the ball is

$${s}^{\prime }(\frac{1}{3})=2\sqrt{256{(\frac{1}{3})}^{2}-16(\frac{1}{3})+4901}\approx 140.34\;\text{ft/s}.$$

This speed translates to approximately 95 mph—a major-league fastball.

### Surface Area Generated by a Parametric Curve

Recall the problem of finding the surface area of a volume of revolution. In Curve Length and Surface Area, we derived a formula for finding the surface area of a volume generated by a function $y=f(x)$ from $x=a$ to $x=b,$ revolved around the *x*-axis:

$$S=2pi{\int }_{a}^{b}f(x)\sqrt{1+{({f}^{\prime }(x))}^{2}}dx.$$

We now consider a volume of revolution generated by revolving a parametrically defined curve $x=x(t),y=y(t),a\le t\le b$ around the *x*-axis as shown in the following figure.

![A surface of revolution generated by a parametrically defined curve.](images/CNX_Calc_Figure_11_02_010.jpg)

The analogous formula for a parametrically defined curve is

$$S=2pi{\int }_{a}^{b}y(t)\sqrt{{({x}^{\prime }(t))}^{2}+{({y}^{\prime }(t))}^{2}}dt$$

provided that $y(t)$ is not negative on $[a,b].$

**Example 7.9.** *Finding Surface Area.* Find the surface area of a sphere of radius *r* centered at the origin.

**Solution.** We start with the curve defined by the equations

$$x(t)=r\;\cos  \;t,\;y(t)=r\;\sin  \;t,\;0\le t\le pi.$$

This generates an upper semicircle of radius *r* centered at the origin as shown in the following graph.

![A semicircle generated by parametric equations.](images/CNX_Calc_Figure_11_02_011.jpg)

When this curve is revolved around the *x*-axis, it generates a sphere of radius *r*. To calculate the surface area of the sphere, we use Section 7.2:

$$\begin{matrix}S & =2pi{\int }_{a}^{b}y(t)\sqrt{{({x}^{\prime }(t))}^{2}+{({y}^{\prime }(t))}^{2}}dt\\ & =2pi{\int }_{0}^{pi}r\;\sin  \;t\sqrt{{(-r\;\sin  \;t)}^{2}+{(r\;\cos  \;t)}^{2}}dt\\ & =2pi{\int }_{0}^{pi}r\;\sin  \;t\sqrt{{r}^{2}{\sin  }^{2}t+{r}^{2}{\cos  }^{2}t}\;dt\\ & =2pi{\int }_{0}^{pi}r\;\sin  \;t\sqrt{{r}^{2}({\sin  }^{2}t+{\cos  }^{2}t)}dt\\ & =2pi{\int }_{0}^{pi}{r}^{2}\sin  \;t\;dt\\ & =2pi{r}^{2}({-\cos  \;t|}_{0}^{pi})\\ & =2pi{r}^{2}(-\cos  \;pi+\cos  \;0)\\ & =4pi{r}^{2}.\end{matrix}$$

This is, in fact, the formula for the surface area of a sphere.

**Checkpoint 7.9.** Find the surface area generated when the plane curve defined by the equations

$$x(t)={t}^{3},\;y(t)={t}^{2},\;0\le t\le 1$$

is revolved around the *x*-axis.

**Solution.** $A=\frac{pi(494\sqrt{13}+128)}{1215}$

**Hint.** Use Section 7.2. When evaluating the integral, use a *u*-substitution.

### Key Concepts

- The derivative of the parametrically defined curve $x=x(t)$ and $y=y(t)$ can be calculated using the formula $\frac{dy}{dx}=\frac{{y}^{\prime }(t)}{{x}^{\prime }(t)}.$ Using the derivative, we can find the equation of a tangent line to a parametric curve.
- The area between a parametric curve and the *x*-axis can be determined by using the formula $A={\int }_{{t}_{1}}^{{t}_{2}}y(t){x}^{\prime }(t)\;dt.$
- The arc length of a parametric curve can be calculated by using the formula $s={\int }_{{t}_{1}}^{{t}_{2}}\sqrt{{(\frac{dx}{dt})}^{2}+{(\frac{dy}{dt})}^{2}}dt.$
- The surface area of a volume of revolution revolved around the *x*-axis is given by $S=2pi{\int }_{a}^{b}y(t)\sqrt{{({x}^{\prime }(t))}^{2}+{({y}^{\prime }(t))}^{2}}dt.$ If the curve is revolved around the *y*-axis, then the formula is $S=2pi{\int }_{a}^{b}x(t)\sqrt{{({x}^{\prime }(t))}^{2}+{({y}^{\prime }(t))}^{2}}dt.$

### Key Equations

|  |  |
|---|---|
| **Derivative of parametric equations** | $\frac{dy}{dx}=\frac{dy\text{/}dt}{dx\text{/}dt}=\frac{{y}^{\prime }(t)}{{x}^{\prime }(t)}$ |
| **Second-order derivative of parametric equations** | $\frac{{d}^{2}y}{d{x}^{2}}=\frac{d}{dx}(\frac{dy}{dx})=\frac{(d\text{/}dt)(dy\text{/}dx)}{dx\text{/}dt}$ |
| **Area under a parametric curve** | $A={\int }_{a}^{b}y(t){x}^{\prime }(t)\;dt$ |
| **Arc length of a parametric curve** | $s={\int }_{{t}_{1}}^{{t}_{2}}\sqrt{{(\frac{dx}{dt})}^{2}+{(\frac{dy}{dt})}^{2}}dt$ |
| **Surface area generated by a parametric curve** | $S=2pi{\int }_{a}^{b}y(t)\sqrt{{({x}^{\prime }(t))}^{2}+{({y}^{\prime }(t))}^{2}}dt$ |

### Exercises

For the following exercises, each set of parametric equations represents a line. Without eliminating the parameter, find the slope of each line.

**1.** $\begin{matrix}x=3+t, & y=1-t\end{matrix}$

**2.** $\begin{matrix}x=8+2t, & y=1\end{matrix}$

**Solution.** 0

**3.** $\begin{matrix}x=4-3t, & y=-2+6t\end{matrix}$

**4.** $\begin{matrix}x=-5t+7, & y=3t-1\end{matrix}$

**Solution.** $\frac{-3}{5}$

For the following exercises, determine the slope of the tangent line, then find an equation of the tangent line at the given value of the parameter.

**5.** $\begin{matrix}x=3\;\sin  \;t, & y=3\;\cos  \;t,\;t=\frac{pi}{4}\end{matrix}$

**6.** $\begin{matrix}x=\cos  \;t, & y=8\;\sin  \;t,\end{matrix}t=\frac{pi}{2}$

**Solution.** $\text{Slope}=0;$ $y=8.$

**7.** $\begin{matrix}x=2t, & y={t}^{3},\;t=-1\end{matrix}$

**8.** $\begin{matrix}x=t+\frac{1}{t}, & y=t-\frac{1}{t},\;t=1\end{matrix}$

**Solution.** Slope is undefined; $x=2.$

**9.** $\begin{matrix}x=\sqrt{t}, & y=2t,\;t=4\end{matrix}$

For the following exercises, find all points on the curve that have the given slope.

**10.** $\begin{matrix}x=4\;\cos  \;t, & y=4\;\sin  \;t,\end{matrix}$ slope = 0.5

**Solution.** $\tan  t = -2\;(\frac{4}{\sqrt{5}},\frac{-8}{\sqrt{5}}), (\frac{4}{\sqrt{5}},\frac{-8}{\sqrt{5}})$, $\left( \frac{-4}{\sqrt{5}},\frac{8}{\sqrt{5}} \right)$.

**11.** $\begin{matrix}x=2\;\cos  \;t, & y=8\;\sin  \;t,\;\text{slope}=-1\end{matrix}$

**12.** $\begin{matrix}x=t+\frac{1}{t}, & y=t-\frac{1}{t},\;\text{slope}=1\end{matrix}$

**Solution.** No points possible; undefined expression.

**13.** $\begin{matrix}x=2+\sqrt{t}, & y=2-4t,\;\text{slope}=0\end{matrix}$

For the following exercises, write the equation of the tangent line in Cartesian coordinates for the given parameter *t*.

**14.** $\begin{matrix}x={e}^{\sqrt{t}}, & y=1-\ln  \;{t}^{2},\;t=1\end{matrix}$

**Solution.** $y=-(\frac{4}{e})x+5$

**15.** $\begin{matrix}x=t\;\ln  \;t, & y={\sin  }^{2}t,\end{matrix}t=\frac{pi}{4}$

**16.** $\begin{matrix}x={e}^{t}, & y={(t-1)}^{2},\;\text{at}(1,1)\end{matrix}$

**Solution.** $y=–2x+3$

**17.** For $x=\sin  (2t),y=2\;\sin  \;t$ where $0\le t<2pi.$ Find all values of *t* at which a horizontal tangent line exists.

**18.** For $x=\sin  (2t),y=2\;\sin  \;t$ where $0\le t<2pi.$ Find all values of *t* at which a vertical tangent line exists.

**Solution.** $\frac{pi}{4},\frac{5pi}{4},\frac{3pi}{4},\frac{7pi}{4}$

**19.** Find all points on the curve $x=4\;\sin  (t),y=4\;\cos  (t)$ that have the slope of $0.5$

**20.** Find $\frac{dy}{dx}$ for $x=\sin  (t),y=\cos  (t).$

**Solution.** $\frac{dy}{dx}=-\tan  (t)$

**21.** Find an equation of the tangent line to $x=\sin  (t),y=\cos  (t)$ at $t=\frac{pi}{4}.$

**22.** For the curve $x=4t,y=3t-2,$ find the slope and concavity of the curve at $t=3.$

**Solution.** $\frac{dy}{dx}=\frac{3}{4}$ and $\frac{{d}^{2}y}{d{x}^{2}}=0,$ so the curve is neither concave up nor concave down at $t=3.$ Therefore the graph is linear and has a constant slope but no concavity.

**23.** For the parametric curve whose equation is $x=4\;\cos  \;theta,y=4\;\sin  \;theta,$ find the slope and concavity of the curve at $theta=\frac{pi}{4}.$

**24.** Find the slope and concavity for the curve whose equation is $x=2+\sec  \;theta,y=1+2\;\tan  \;theta$ at $theta=\frac{pi}{6}.$

**Solution.** $\frac{dy}{dx}=4,\frac{{d}^{2}y}{d{x}^{2}}=-6\sqrt{3};$ the curve is concave down at $theta=\frac{pi}{6}.$

**25.** Find all points on the curve $x=t+4,y={t}^{3}-3t$ at which there are vertical and horizontal tangents.

**26.** Find all points on the curve $x=\sec  \;theta,y=\tan  \;theta$ at which horizontal and vertical tangents exist.

**Solution.** No horizontal tangents. Vertical tangents at $(1,0),(-1,0).$

For the following exercises, find ${d}^{2}y\text{/}d{x}^{2}.$

**27.** $\begin{matrix}x={t}^{4}-1, & y=t-{t}^{2}\end{matrix}$

**28.** $\begin{matrix}x=\sin  (pit), & y=\cos  (pit)\end{matrix}$

**Solution.** $-{\sec  }^{3}(pit)$

**29.** $\begin{matrix}x={e}^{-t}, & y=t\end{matrix}{e}^{2t}$

For the following exercises, find points on the curve at which tangent line is horizontal or vertical.

**30.** $\begin{matrix}x=t({t}^{2}-3), & y=3({t}^{2}-3)\end{matrix}$

**Solution.** Horizontal $(0,-9);$ vertical $(\pm 2,-6).$

**31.** $\begin{matrix}x=\frac{3t}{1+{t}^{3}}, & y=\frac{3{t}^{2}}{1+{t}^{3}}\end{matrix}$

For the following exercises, find $dy\text{/}dx$ at the value of the parameter.

**32.** $\begin{matrix}x=\cos  \;t, & y=\sin  \;t,\;t=\frac{3pi}{4}\end{matrix}$

**Solution.** 1

**33.** $\begin{matrix}x=\sqrt{t}, & y=2t+4,\;t=9\end{matrix}$

**34.** $\begin{matrix}x=4\;\cos  (2pis), & y=3\;\sin  \end{matrix}(2pis),\;s=-\frac{1}{4}$

**Solution.** 0

For the following exercises, find ${d}^{2}y\text{/}d{x}^{2}$ at the given point without eliminating the parameter.

**35.** $\begin{matrix}x=\frac{1}{2}{t}^{2}, & y=\frac{1}{3}{t}^{3}, & t=2\end{matrix}$

**36.** $x=\sqrt{t},\;y=2t+4,\;t=1$

**Solution.** 4

**37.** Find *t* intervals on which the curve $x=3{t}^{2},y={t}^{3}-t$ is concave up as well as concave down.

**38.** Determine the concavity of the curve $x=2t+\ln  \;t,y=2t-\ln  \;t.$

**Solution.** Concave up on $t>0.$

**39.** Sketch and find the area under one arch of the cycloid $x=r(theta-\sin  \;theta),y=r(1-\cos  \;theta).$

**40.** Find the area bounded by the curve $x=\cos  \;t,y={e}^{t},0\le t\le \frac{pi}{2}$ and the lines $y=1$ and $x=0.$

**Solution.** $\frac{{e}^{\frac{\mathrm{π}}{2}}-1}{2}$

**41.** Find the area enclosed by the ellipse $x=a\;\cos  \;theta,y=b\;\sin  \;theta,0\le theta<2pi.$

**42.** Find the area of the region bounded by $x=2\;{\sin  }^{2}theta,y=2\;{\sin  }^{2}theta\;\tan  \;theta,$ for $0\le theta\le \frac{pi}{2}.$

**Solution.** $\frac{3pi}{2}$

For the following exercises, find the area of the regions bounded by the parametric curves and the indicated values of the parameter.

**43.** $x=2\;\cot  \;theta,y=2\;{\sin  }^{2}theta,0\le theta\le pi$

**44.** **[T]** $x=2a\;\cos  \;t-a\;\cos  (2t),y=2a\;\sin  \;t-a\;\sin  (2t),0\le t<2pi$

**Solution.** $6pi{a}^{2}$

**45.** **[T]** $x=a\;\sin  (2t),y=b\;\sin  (t),0\le t<2pi$ (the “hourglass”)

**46.** **[T]** $x=2a\;\cos  \;t-a\;\sin  (2t),y=b\;\sin  \;t,0\le t<2pi$ (the “teardrop”)

**Solution.** $2piab$

For the following exercises, find the arc length of the curve on the indicated interval of the parameter.

**47.** $x=4t+3,\;y=3t-2,\;0\le t\le 2$

**48.** $\begin{matrix}x=\frac{1}{3}{t}^{3}, & y=\frac{1}{2}{t}^{2}, & 0\le t\le 1\end{matrix}$

**Solution.** $\frac{1}{3}(2\sqrt{2}-1)$

**49.** $\begin{matrix}x=\cos  (2t), & y=\sin  (2t), & 0\le t\le \frac{pi}{2}\end{matrix}$

**50.** $\begin{matrix}x=1+{t}^{2}, & y={(1+t)}^{3}, & 0\le t\le 1\end{matrix}$

**Solution.** $7.075$

**51.** $\begin{matrix}x={e}^{t}\cos  \;t, & y={e}^{t}\sin  \;t, & 0\le t\le \frac{pi}{2}\end{matrix}$  (Use a CAS for this and express the answer as a decimal rounded to three places.)

**52.** $x=a\;{\cos  }^{3}theta,y=a\;{\sin  }^{3}theta$ on the interval $[0,2pi)$ (the hypocycloid)

**Solution.** $6a$

**53.** Find the length of one arch of the cycloid $x=4(t-\sin  \;t),y=4(1-\cos  \;t).$

**54.** Find the distance traveled by a particle with position $(x,y)$ as *t* varies in the given time interval: $\begin{matrix}x={\sin  }^{2}t, & y={\cos  }^{2}t, & 0\le t\le 3pi\end{matrix}.$

**Solution.** $6\sqrt{2}$

**55.** Find the length of one arch of the cycloid $x=theta-\sin  \;theta,y=1-\cos  \;theta.$

**56.** Show that the total length of the ellipse $x=4\;\sin  \;theta,y=3\;\cos  \;theta$ is $L=16{\int }_{0}^{pi\text{/}2}\sqrt{1-{e}^{2}{\sin  }^{2}theta}\;dtheta,$ where $e=\frac{c}{a}$ and $c=\sqrt{{a}^{2}-{b}^{2}}.$

**57.** Find the length of the curve $x={e}^{t}-t,y=4{e}^{t\text{/}2},-8\le t\le 3.$

For the following exercises, find the area of the surface obtained by rotating the given curve about the *x*-axis.

**58.** $\begin{matrix}x={t}^{3}, & y={t}^{2}, & 0\le t\le 1\end{matrix}$

**Solution.** $\frac{2pi(247\sqrt{13}+64)}{1215}$

**59.** $\begin{matrix}x=a\;{\cos  }^{3}theta, & y=a\;{\sin  }^{3}theta, & 0\le theta\le \end{matrix}\frac{pi}{2}$

**60.** **[T]** Use a CAS to find the area of the surface generated by rotating $x=t+{t}^{3},y=t-\frac{1}{{t}^{2}},1\le t\le 2$ about the *x*-axis. (Answer to three decimal places.)

**Solution.** 59.101

**61.** Find the surface area obtained by rotating $x=3{t}^{2},y=2{t}^{3},0\le t\le 5$ about the *y*-axis.

**62.** Find the area of the surface generated by revolving $x={t}^{2},y=2t,0\le t\le 4$ about the *x*-axis.

**Solution.** $\frac{8pi}{3}(17\sqrt{17}-1)$

**63.** Find the surface area generated by revolving $x={t}^{2},y=2{t}^{2},0\le t\le 1$ about the *y*-axis.


## 7.3. Polar Coordinates


**Learning Objectives.**

- Locate points in a plane by using polar coordinates.
- Convert points between rectangular and polar coordinates.
- Sketch polar curves from given equations.
- Convert equations between rectangular and polar coordinates.
- Identify symmetry in polar curves and equations.

The rectangular coordinate system (or Cartesian plane) provides a means of mapping points to ordered pairs and ordered pairs to points. This is called a *one-to-one mapping* from points in the plane to ordered pairs. The polar coordinate system provides an alternative method of mapping points to ordered pairs. In this section we see that in some circumstances, polar coordinates can be more useful than rectangular coordinates.

### Defining Polar Coordinates

To find the coordinates of a point in the polar coordinate system, consider Figure 7.26. The point $P$ has Cartesian coordinates $(x,y).$ The line segment connecting the origin to the point $P$ measures the distance from the origin to $P$ and has length $r.$ The angle between the positive $x$-axis and the line segment has measure $theta.$ This observation suggests a natural correspondence between the coordinate pair $(x,y)$ and the values $r$ and $theta.$ This correspondence is the basis of the *polar coordinate system*. Note that every point in the Cartesian plane has two values (hence the term *ordered pair*) associated with it. In the polar coordinate system, each point also has two values associated with it: $r$ and $theta.$

![An arbitrary point in the Cartesian plane.](images/CNX_Calc_Figure_11_03_001.jpg)

Using right-triangle trigonometry, the following equations are true for the point $P\text{:}$

$$\cos  \;theta=\frac{x}{r}\;\text{so}\;x=r\;\cos  \;theta$$

$$\sin  \;theta=\frac{y}{r}\;\text{so}\;y=r\;\sin  \;theta.$$

Furthermore,

$${r}^{2}={x}^{2}+{y}^{2}\;\text{and}\;\tan  \;theta=\frac{y}{x}.$$

Each point $(x,y)$ in the Cartesian coordinate system can therefore be represented as an ordered pair $(r,theta)$ in the polar coordinate system. The first coordinate is called the *radial coordinate* and the second coordinate is called the *angular coordinate*. Every point in the plane can be represented in this form.

Note that the equation $\tan  \;theta=y\text{/}x$ has an infinite number of solutions for any ordered pair $(x,y).$ However, if we restrict the solutions to values between $0$ and $2pi$ then we can assign a unique solution to the quadrant in which the original point $(x,y)$ is located. Then the corresponding value of *r* is positive, so ${r}^{2}={x}^{2}+{y}^{2}.$

> **Converting Points between Coordinate Systems.** Given a point $P$ in the plane with Cartesian coordinates $(x,y)$ and polar coordinates $(r,theta),$ the following conversion formulas hold true:
> $$x=r\;\cos  \;theta\;\text{and}\;y=r\;\sin  \;theta,$$
> $${r}^{2}={x}^{2}+{y}^{2}\;\text{and}\;\tan  \;theta=\frac{y}{x}.$$
> These formulas can be used to convert from rectangular to polar or from polar to rectangular coordinates.

**Example 7.10.** *Converting between Rectangular and Polar Coordinates.* Convert each of the following points into polar coordinates.

1. $(1,1)$
2. $(-3,4)$
3. $(0,3)$
4. $(5\sqrt{3},-5)$

Convert each of the following points into rectangular coordinates.

1. $(3,pi\text{/}3)$
2. $(2,3pi\text{/}2)$
3. $(6,-5pi\text{/}6)$

**Solution.** 1. Use $x=1$ and $y=1$ in Section 7.4:
  $$\begin{matrix}\begin{matrix}{r}^{2} & = & {x}^{2}+{y}^{2}\\ & = & {1}^{2}+{1}^{2}\\r & = & \sqrt{2}\end{matrix} &  &  & \text{and} &  &  & \begin{matrix}\tan  \;theta & = & \frac{y}{x}\\ & = & \frac{1}{1}=1\\theta & = & \frac{pi}{4}.\end{matrix}\end{matrix}$$
  Therefore this point can be represented as $(\sqrt{2},\frac{pi}{4})$ in polar coordinates.
2. Use $x=-3$ and $y=4$ in Section 7.4:
  $$\begin{matrix}\begin{matrix}{r}^{2} & = & {x}^{2}+{y}^{2}\\ & = & {(-3)}^{2}+{(4)}^{2}\\r & = & 5\end{matrix} &  &  & \text{and} &  &  & \begin{matrix}\tan  \;theta & = & \frac{y}{x}\\ & = & -\frac{4}{3}\\theta & = & pi-\arctan (\frac{4}{3})\\ & \approx  & 2.21.\end{matrix}\end{matrix}$$
  The point $(-3, 4)$ lies in Quadrant $\text{II}$. Subtract the value of the reference angle, $\arctan  \left( \frac{4}{3} \right)$, from $pi$ to find the radian measure of $theta$.
   
  Therefore this point can be represented as $(5,2.21)$ in polar coordinates.
3. Use $x=0$ and $y=3$ in Section 7.4:
  $$\begin{matrix}\begin{matrix}{r}^{2} & = & {x}^{2}+{y}^{2}\\ & = & {(3)}^{2}+{(0)}^{2}\\ & = & 9+0\\r & = & 3\end{matrix} &  &  & \text{and} &  &  & \begin{matrix}\tan  \;theta & = & \frac{y}{x}\\ & = & \frac{3}{0}.\end{matrix}\end{matrix}$$
  Direct application of the second equation leads to division by zero. Graphing the point $(0,3)$ on the rectangular coordinate system reveals that the point is located on the positive *y*-axis. The angle between the positive *x*-axis and the positive *y*-axis is $\frac{pi}{2}.$ Therefore this point can be represented as $(3,\frac{pi}{2})$ in polar coordinates.
4. Use $x=5\sqrt{3}$ and $y=-5$ in Section 7.4:
  $$\begin{matrix}\begin{matrix}{r}^{2} & = & {x}^{2}+{y}^{2}\\ & = & {(5\sqrt{3})}^{2}+{(-5)}^{2}\\ & = & 75+25\\r & = & 10\end{matrix} &  &  & \text{and} &  &  & \begin{matrix}\tan  \;theta & = & \frac{y}{x}\\ & = & \frac{-5}{5\sqrt{3}}=-\frac{\sqrt{3}}{3}\\theta & = & -\frac{pi}{6}.\end{matrix}\end{matrix}$$
  Therefore this point can be represented as $(10,-\frac{pi}{6})$ in polar coordinates.
5. Use $r=3$ and $theta=\frac{pi}{3}$ in Section 7.4:
  $$\begin{matrix}\begin{matrix}x & = & r\;\cos  \;theta\\ & = & 3\;\cos  (\frac{pi}{3})\\ & = & 3(\frac{1}{2})=\frac{3}{2}\end{matrix} &  &  & \text{and} &  &  & \begin{matrix}y & = & r\;\sin  \;theta\\ & = & 3\;\sin  (\frac{pi}{3})\\ & = & 3(\frac{\sqrt{3}}{2})=\frac{3\sqrt{3}}{2}.\end{matrix}\end{matrix}$$
  Therefore this point can be represented as $(\frac{3}{2},\;\frac{3\sqrt{3}}{2})$ in rectangular coordinates.
6. Use $r=2$ and $theta=\frac{3pi}{2}$ in Section 7.4:
  $$\begin{matrix}\begin{matrix}x & = & r\;\cos  \;theta\\ & = & 2\;\cos  (\frac{3pi}{2})\\ & = & 2(0)=0\end{matrix} &  &  & \text{and} &  &  & \begin{matrix}y & = & r\;\sin  \;theta\\ & = & 2\;\sin  (\frac{3pi}{2})\\ & = & 2(-1)=-2.\end{matrix}\end{matrix}$$
  Therefore this point can be represented as $(0,-2)$ in rectangular coordinates.
7. Use $r=6$ and $theta=-\frac{5pi}{6}$ in Section 7.4:
  $$\begin{matrix}\begin{matrix}x & = & r\;\cos  \;theta\\ & = & 6\;\cos  (-\frac{5pi}{6})\\ & = & 6(-\frac{\sqrt{3}}{2})\\ & = & -3\sqrt{3}\end{matrix} &  &  & \text{and} &  &  & \begin{matrix}y & = & r\;\sin  \;theta\\ & = & 6\;\sin  (-\frac{5pi}{6})\\ & = & 6(-\frac{1}{2})\\ & = & -3.\end{matrix}\end{matrix}$$
  Therefore this point can be represented as $(-3\sqrt{3},-3)$ in rectangular coordinates.

**Checkpoint 7.10.** Convert $(-8,-8)$ into polar coordinates and $(4,\frac{2pi}{3})$ into rectangular coordinates.

**Solution.** $(8\sqrt{2},\frac{5pi}{4})$ and $(-2,2\sqrt{3})$

**Hint.** Use Section 7.4 and Section 7.4. Make sure to check the quadrant when calculating $theta.$

The polar representation of a point is not unique. For example, the polar coordinates $(2,\frac{pi}{3})$ and $(2,\frac{7pi}{3})$ both represent the point $(1,\sqrt{3})$ in the rectangular system. Also, the value of $r$ can be negative. Therefore, the point with polar coordinates $(-2,\frac{4pi}{3})$ also represents the point $(1,\sqrt{3})$ in the rectangular system, as we can see by using Section 7.4:

$$\begin{matrix}\begin{matrix}x & = & r\;\cos  \;theta\\ & = & -2\;\cos  (\frac{4pi}{3})\\ & = & -2(-\frac{1}{2})=1\end{matrix} &  &  & \text{and} &  &  & \begin{matrix}y & = & r\;\sin  \;theta\\ & = & -2\;\sin  (\frac{4pi}{3})\\ & = & -2(-\frac{\sqrt{3}}{2})=\sqrt{3}.\end{matrix}\end{matrix}$$

Every point in the plane has an infinite number of representations in polar coordinates. However, each point in the plane has only one representation in the rectangular coordinate system.

Note that the polar representation of a point in the plane also has a visual interpretation. In particular, $r$ is the directed distance that the point lies from the origin, and $theta$ measures the angle that the line segment from the origin to the point makes with the positive $x$-axis. Positive angles are measured in a counterclockwise direction and negative angles are measured in a clockwise direction. The polar coordinate system appears in the following figure.

![The polar coordinate system.](images/CNX_Calc_Figure_11_03_002.jpg)

The line segment starting from the center of the graph going to the right (called the positive *x*-axis in the Cartesian system) is the *polar axis*. The center point is the *pole*, or origin, of the coordinate system, and corresponds to $r=0.$ The innermost circle shown in Figure 7.27 contains all points a distance of 1 unit from the pole, and is represented by the equation $r=1.$ Then $r=2$ is the set of points 2 units from the pole, and so on. The line segments emanating from the pole correspond to fixed angles. To plot a point in the polar coordinate system, start with the angle. If the angle is positive, then measure the angle from the polar axis in a counterclockwise direction. If it is negative, then measure it clockwise. If the value of $r$ is positive, move that distance along the terminal ray of the angle. If it is negative, move along the ray that is opposite the terminal ray of the given angle.

**Example 7.11.** *Plotting Points in the Polar Plane.* Plot each of the following points on the polar plane.

1. $(2,\frac{pi}{4})$
2. $(-3,\frac{2pi}{3})$
3. $(4,\frac{5pi}{4})$

**Solution.** The three points are plotted in the following figure.

![Three points plotted in the polar coordinate system.](images/CNX_Calc_Figure_11_03_003.jpg)

**Checkpoint 7.11.** Plot $(4,\frac{5pi}{3})$ and $(-3,-\frac{7pi}{2})$ on the polar plane.

**Solution.**

![Two points are marked on a polar coordinate plane, specifically (−3, −7π/2) on the y axis and (4, 5π/3) in the fourth quadrant.](images/CNX_Calc_Figure_11_03_004.jpg)

**Hint.** Start with $theta,$ then use $r.$

### Polar Curves

Now that we know how to plot points in the polar coordinate system, we can discuss how to plot curves. In the rectangular coordinate system, we can graph a function $y=f(x)$ and create a curve in the Cartesian plane. In a similar fashion, we can graph a curve that is generated by a function $r=f(theta).$

The general idea behind graphing a function in polar coordinates is the same as graphing a function in rectangular coordinates. Start with a list of values for the independent variable $(theta$ in this case) and calculate the corresponding values of the dependent variable $r.$ This process generates a list of ordered pairs, which can be plotted in the polar coordinate system. Finally, connect the points, and take advantage of any patterns that may appear. The function may be periodic, for example, which indicates that only a limited number of values for the independent variable are needed.

> **Plotting a Curve in Polar Coordinates.**
> 1. Create a table with two columns. The first column is for $theta,$ and the second column is for $r.$
> 2. Create a list of values for $theta.$
> 3. Calculate the corresponding $r$ values for each $theta.$
> 4. Plot each ordered pair $(r,theta)$ on the coordinate axes.
> 5. Connect the points and look for a pattern.

> Watch this [video](http://www.openstax.org/l/20_polarcurves) for more information on sketching polar curves.

**Example 7.12.** *Graphing a Function in Polar Coordinates.* Graph the curve defined by the function $r=4\;\sin  \;theta.$ Identify the curve and rewrite the equation in rectangular coordinates.

**Solution.** Because the function is a multiple of a sine function, it is periodic with period $2pi,$ so use values for $theta$ between 0 and $2pi.$ The result of steps 1–3 appear in the following table. Figure 7.29 shows the graph based on this table.

| $theta$ | $r=4\;\sin  \;theta$ |  | $theta$ | $r=4\;\sin  \;theta$ |
|---|---|---|---|---|
|  |  |  | $pi$ |  |
| $\frac{pi}{6}$ | $2$ | $\frac{7pi}{6}$ | $-2$ |  |
| $\frac{pi}{4}$ | $2\sqrt{2}\approx 2.8$ | $\frac{5pi}{4}$ | $-2\sqrt{2}\approx -2.8$ |  |
| $\frac{pi}{3}$ | $2\sqrt{3}\approx 3.4$ | $\frac{4pi}{3}$ | $-2\sqrt{3}\approx -3.4$ |  |
| $\frac{pi}{2}$ | $4$ | $\frac{3pi}{2}$ | $-4$ |  |
| $\frac{2pi}{3}$ | $2\sqrt{3}\approx 3.4$ | $\frac{5pi}{3}$ | $-2\sqrt{3}\approx -3.4$ |  |
| $\frac{3pi}{4}$ | $2\sqrt{2}\approx 2.8$ | $\frac{7pi}{4}$ | $-2\sqrt{2}\approx -2.8$ |  |
| $\frac{5pi}{6}$ | $2$ | $\frac{11pi}{6}$ | $-2$ |  |
|  |  | $2pi$ |  |  |

![The graph of the function $r=4\;\sin  \;theta$ is a circle.](images/CNX_Calc_Figure_11_03_005.jpg)

This is the graph of a circle. The equation $r=4\;\sin  \;theta$ can be converted into rectangular coordinates by first multiplying both sides by $r.$ This gives the equation ${r}^{2}=4r\;\sin  \;theta.$ Next use the facts that ${r}^{2}={x}^{2}+{y}^{2}$ and $y=r\;\sin  \;theta.$ This gives ${x}^{2}+{y}^{2}=4y.$ To put this equation into standard form, subtract $4y$ from both sides of the equation and complete the square:

$$\begin{matrix}{x}^{2}+{y}^{2}-4y & = & 0\\{x}^{2}+({y}^{2}-4y) & = & 0\\{x}^{2}+({y}^{2}-4y+4) & = & 0+4\\{x}^{2}+{(y-2)}^{2} & = & 4.\end{matrix}$$

This is the equation of a circle with radius 2 and center $(0,2)$ in the rectangular coordinate system.

**Checkpoint 7.12.** Create a graph of the curve defined by the function $r=4+4\;\cos  \;theta.$

**Solution.**

![The graph of r = 4 + 4 cosθ is given. It vaguely looks look a heart tipped on its side with a rounded bottom instead of a pointed one. Specifically, the graph starts at the origin, moves into the second quadrant and increases to a rounded circle-like figure. The graph is symmetric about the x axis, so it continues its rounded circle-like figure, goes into the third quadrant, and comes to a point at the origin.](images/CNX_Calc_Figure_11_03_006.jpg)

The name of this shape is a cardioid, which we will study further later in this section.

**Hint.** Follow the problem-solving strategy for creating a graph in polar coordinates.

The graph in Example 7.12 was that of a circle. The equation of the circle can be transformed into rectangular coordinates using the coordinate transformation formulas in Section 7.4. Example 7.14 gives some more examples of functions for transforming from polar to rectangular coordinates.

**Example 7.13.** *Transforming Polar Equations to Rectangular Coordinates.* Rewrite each of the following equations in rectangular coordinates and identify the graph.

1. $theta=\frac{pi}{3}$
2. $r=3$
3. $r=6\;\cos  \;theta-8\;\sin  \;theta$

**Solution.** 1. Take the tangent of both sides. This gives $\tan  \;theta=\tan  (pi\text{/}3)=\sqrt{3}.$ Since $\tan  \;theta=y\text{/}x$ we can replace the left-hand side of this equation by $y\text{/}x.$ This gives $y\text{/}x=\sqrt{3},$ which can be rewritten as $y=x\sqrt{3}.$ This is the equation of a straight line passing through the origin with slope $\sqrt{3}.$ In general, any polar equation of the form $theta=K$ represents a straight line through the pole with slope equal to $\tan  \;K.$
2. First, square both sides of the equation. This gives ${r}^{2}=9.$ Next replace ${r}^{2}$ with ${x}^{2}+{y}^{2}.$ This gives the equation ${x}^{2}+{y}^{2}=9,$ which is the equation of a circle centered at the origin with radius 3. In general, any polar equation of the form $r=k$ where *k* is a positive constant represents a circle of radius *k* centered at the origin. (*Note*: when squaring both sides of an equation it is possible to introduce new points unintentionally. This should always be taken into consideration. However, in this case we do not introduce new points. For example, $(-3,\frac{pi}{3})$ is the same point as $(3,\frac{4pi}{3}).)$
3. Multiply both sides of the equation by $r.$ This leads to ${r}^{2}=6r\;\cos  \;theta-8r\;\sin  \;theta.$ Next use the formulas
  $${r}^{2}={x}^{2}+{y}^{2},\;x=r\;\cos  \;theta,\;y=r\;\sin  \;theta.$$
  This gives
  $$\begin{matrix}{r}^{2} & = & 6(r\;\cos  \;theta)-8(r\;\sin  \;theta)\\{x}^{2}+{y}^{2} & = & 6x-8y.\end{matrix}$$
  To put this equation into standard form, first move the variables from the right-hand side of the equation to the left-hand side, then complete the square.
  $$\begin{matrix}{x}^{2}+{y}^{2} & = & 6x-8y\\{x}^{2}-6x+{y}^{2}+8y & = & 0\\({x}^{2}-6x)+({y}^{2}+8y) & = & 0\\({x}^{2}-6x+9)+({y}^{2}+8y+16) & = & 9+16\\{(x-3)}^{2}+{(y+4)}^{2} & = & 25.\end{matrix}$$
  This is the equation of a circle with center at $(3,-4)$ and radius 5. Notice that the circle passes through the origin since the center is 5 units away.

**Checkpoint 7.13.** Rewrite the equation $r=\sec  \;theta\;\tan  \;theta$ in rectangular coordinates and identify its graph.

**Solution.** $y={x}^{2},$ which is the equation of a parabola opening upward.

**Hint.** Convert to sine and cosine, then multiply both sides by cosine.

We have now seen several examples of drawing graphs of curves defined by *polar equations*. A summary of some common curves is given in the tables below. In each equation, *a* and *b* are arbitrary constants.

![This table has three columns and 3 rows. The first row is a header row and is given from left to right as name, equation, and example. The second row is Line passing through the pole with slope tan K; θ = K; and a picture of a straight line on the polar coordinate plane with θ = π/3. The third row is Circle; r = a cosθ + b sinθ; and a picture of a circle on the polar coordinate plane with equation r = 2 cos(θ) – 3 sin(θ): the circle touches the origin but has center in the third quadrant.](images/CNX_Calc_Figure_11_03_016.jpg)

![This table has three columns and 3 rows. The first row is Spiral; r = a + bθ; and a picture of a spiral starting at the origin with equation r = θ/3. The second row is Cardioid; r = a(1 + cosθ), r = a(1 – cosθ), r = a(1 + sinθ), r = a(1 – sinθ); and a picture of a cardioid with equation r = 3(1 + cosθ): the cardioid looks like a heart turned on its side with a rounded bottom instead of a pointed one. The third row is Limaçon; r = a cosθ + b, r = a sinθ + b; and a picture of a limaçon with equation r = 2 + 4 sinθ: the figure looks like a deformed circle with a loop inside of it. The seventh row is Rose; r = a cos(bθ), r = a sin(bθ); and a picture of a rose with equation r = 3 sin(2θ): the rose looks like a flower with four petals, one petal in each quadrant, each with length 3 and reaching to the origin between each petal.](images/CNX_Calc_Figure_11_03_017.jpg)

A *cardioid* is a special case of a *limaçon* (pronounced “lee-mah-son”), in which $a=b$ or $a=-b.$ The *rose* is a very interesting curve. Notice that the graph of $r=3\;\sin  \;2theta$ has four petals. However, the graph of $r=3\;\sin  \;3theta$ has three petals as shown.

![Graph of $r=3\;\sin  \;3theta.$](images/CNX_Calc_Figure_11_03_008.jpg)

If the coefficient of $theta$ is even, the graph has twice as many petals as the coefficient. If the coefficient of $theta$ is odd, then the number of petals equals the coefficient. You are encouraged to explore why this happens. Even more interesting graphs emerge when the coefficient of $theta$ is not an integer. For example, if it is rational, then the curve is closed; that is, it eventually ends where it started (Figure 7.33(a)). However, if the coefficient is irrational, then the curve never closes (Figure 7.33(b)). Although it may appear that the curve is closed, a closer examination reveals that the petals just above the positive *r* axis are slightly thicker. This is because the petal does not quite match up with the starting point.

![Polar rose graphs of functions with (a) rational coefficient and (b) irrational coefficient. Note that the rose in part (b) does not fill the disk of radius 3 centered at the origin, even though it appears to. To see this, just note that for any fixed ray from the origin, there are only a countable number of values of theta for which we get a point on the graph along that ray. What we can say, though, is that for any point in the disk, there are points as close as you please to that point on the given graph.](images/CNX_Calc_Figure_11_03_009.jpg)

**Example 7.14.** *Chapter Opener: Describing a Spiral.* Recall the chambered nautilus introduced in the chapter opener. This creature displays a spiral when half the outer shell is cut away. It is possible to describe a spiral using rectangular coordinates. Figure 7.34 shows a spiral in rectangular coordinates. How can we describe this curve mathematically?

![How can we describe a spiral graph mathematically?](images/CNX_Calc_Figure_11_03_010.jpg)

**Solution.** As the point *P* travels around the spiral in a counterclockwise direction, its distance *d* from the origin increases. Assume that the distance *d* is a constant multiple *k* of the angle $theta$ that the line segment *OP* makes with the positive *r*-axis. Therefore $d(P,O)=ktheta,$ where $O$ is the origin. Now use the distance formula and some trigonometry:

$$\begin{matrix}d(P,O) & = & ktheta\\\sqrt{{(x-0)}^{2}+{(y-0)}^{2}} & = & k\;\arctan  (\frac{y}{x})\\\sqrt{{x}^{2}+{y}^{2}} & = & k\;\arctan  (\frac{y}{x})\\\arctan  (\frac{y}{x}) & = & \frac{\sqrt{{x}^{2}+{y}^{2}}}{k}\\y & = & x\;\tan  (\frac{\sqrt{{x}^{2}+{y}^{2}}}{k}).\end{matrix}$$

Although this equation describes the spiral, it is not possible to solve it directly for either *x* or *y*. However, if we use polar coordinates, the equation becomes much simpler. In particular, $d(P,O)=r,$ and $theta$ is the second coordinate. Therefore the equation for the spiral becomes $r=ktheta.$ Note that when $theta=0$ we also have $r=0,$ so the spiral emanates from the origin. We can remove this restriction by adding a constant to the equation. Then the equation for the spiral becomes $r=a+ktheta$ for arbitrary constants $a$ and $k.$ This is referred to as an Archimedean spiral, after the Greek mathematician Archimedes.

Another type of spiral is the logarithmic spiral, described by the function $r=a·{b}^{theta}.$ A graph of the function $r=1.2({1.25}^{theta})$ is given in Figure 7.35. This spiral describes the shell shape of the chambered nautilus.

![A logarithmic spiral is similar to the shape of the chambered nautilus shell. (credit: modification of work by Jitze Couperus, Flickr)](images/CNX_Calc_Figure_11_03_011.jpg)

Suppose a curve is described in the polar coordinate system via the function $r=f(theta).$ Since we have conversion formulas from polar to rectangular coordinates given by

$$\begin{matrix}x=r\;\cos  \;theta\\y=r\;\sin  \;theta,\end{matrix}$$

it is possible to rewrite these formulas using the function

$$\begin{matrix}x=f(theta)\;\cos  \;theta\\y=f(theta)\;\sin  \;theta.\end{matrix}$$

This step gives a parameterization of the curve in rectangular coordinates using $theta$ as the parameter. For example, the spiral formula $r=a+btheta$ from Figure 7.30 becomes

$$\begin{matrix}x=(a+btheta)\;\cos  \;theta\\y=(a+btheta)\;\sin  \;theta.\end{matrix}$$

Letting $theta$ range from $-∞$ to $∞$ generates the entire spiral.

### Symmetry in Polar Coordinates

When studying symmetry of functions in rectangular coordinates (i.e., in the form $y=f(x)),$ we talk about symmetry with respect to the *y*-axis and symmetry with respect to the origin. In particular, if $f(-x)=f(x)$ for all $x$ in the domain of $f,$ then $f$ is an even function and its graph is symmetric with respect to the *y*-axis. If $f(-x)=-f(x)$ for all $x$ in the domain of $f,$ then $f$ is an odd function and its graph is symmetric with respect to the origin. By determining which types of symmetry a graph exhibits, we can learn more about the shape and appearance of the graph. Symmetry can also reveal other properties of the function that generates the graph. Symmetry in polar curves works in a similar fashion.

> **Symmetry in Polar Curves and Equations.** Consider a curve generated by the function $r=f(theta)$ in polar coordinates.
> 1. The curve is symmetric about the polar axis if for every point $(r,theta)$ on the graph, the point $(r,-theta)$ is also on the graph. Similarly, the equation $r=f(theta)$ is unchanged by replacing $theta$ with $-theta.$
> 2. The curve is symmetric about the pole if for every point $(r,theta)$ on the graph, the point $(r,pi+theta)$ is also on the graph. Similarly, the equation $r=f(theta)$ is unchanged when replacing $r$ with $-r,$ or $theta$ with $pi+theta.$
> 3. The curve is symmetric about the vertical line $theta=\frac{pi}{2}$ if for every point $(r,theta)$ on the graph, the point $(r,pi-theta)$ is also on the graph. Similarly, the equation $r=f(theta)$ is unchanged when $theta$ is replaced by $pi-theta.$

The following table shows examples of each type of symmetry.

![This table has three rows and two columns. The first row reads “Symmetry with respect to the polar axis: For every point (r, θ) on the graph, there is also a point reflected directly across the horizontal (polar) axis” and it has a picture of a cardioid with equation r = 2 – 2 cosθ: this cardioid has points marked (r, θ) and (r, −θ), which are symmetric about the x axis, and the entire cardioid is symmetric about the x axis. The second row reads “Symmetry with respect to the pole: For every point (r, θ) on the graph, there is also a point on the graph that is reflected through the pole as well” and it has a picture of a skewed infinity symbol with equation r2 = 9 cos(2θ – π/2): this figure has points marked (r, θ) and (−r, θ), which are symmetric about the pole, and the entire figure is symmetric about the pole. The third row reads “Symmetry with respect to the vertical line θ = π/2: For every point (r, θ) on the graph, there is also a point reflected directly across the vertical axis” and there is a picture of a cardioid with equation r = 2 – 2 sinθ: this figure has points marked (r, θ) and (r, π − θ), which are symmetric about the vertical line θ = π/2, and the entire cardioid is symmetric about the vertical line θ = π/2.](images/CNX_Calc_Figure_11_03_018.jpg)

**Example 7.15.** *Using Symmetry to Graph a Polar Equation.* Find the symmetry of the rose defined by the equation $r=3\;\sin  (2theta)$ and create a graph.

**Solution.** Suppose the point $(r,theta)$ is on the graph of $r=3\;\sin  (2theta).$

1. To test for symmetry about the polar axis, first try replacing $theta$ with $-theta.$ This gives $r=3\;\sin  (2(-theta))=-3\;\sin  (2theta).$ Since this changes the original equation, this test is not satisfied. However, returning to the original equation and replacing $r$ with $-r$ and $theta$ with $pi-theta$ yields
  $$\begin{matrix}\\-r=3\;\sin  (2(pi-theta))\\-r=3\;\sin  (2pi-2theta)\\-r=3\;\sin  (-2theta)\\-r=-3\;\sin  \;2theta.\end{matrix}$$
  Multiplying both sides of this equation by $-1$ gives $r=3\;\sin  \;2theta,$ which is the original equation. This demonstrates that the graph is symmetric with respect to the polar axis.
2. To test for symmetry with respect to the pole, first replace $r$ with $-r,$ which yields $-r=3\;\sin  (2theta).$ Multiplying both sides by −1 gives $r=-3\;\sin  (2theta),$ which does not agree with the original equation. Therefore the equation does not pass the test for this symmetry. However, returning to the original equation and replacing $theta$ with $theta+pi$ gives
  $$\begin{matrix}r & =3\;\sin  (2(theta+pi))\\ & =3\;\sin  (2theta+2pi)\\ & =3(\sin  \;2theta\;\cos  \;2pi+\cos  \;2theta\;\sin  \;2pi)\\ & =3\;\sin  \;2theta.\end{matrix}$$
  Since this agrees with the original equation, the graph is symmetric about the pole.
3. To test for symmetry with respect to the vertical line $theta=\frac{pi}{2},$ first replace both $r$ with $-r$ and $theta$ with $-theta.$
  $$\begin{matrix}\\-r=3\;\sin  (2(-theta))\\-r=3\;\sin  (-2theta)\\-r=-3\;\sin  \;2theta.\end{matrix}$$
  Multiplying both sides of this equation by $-1$ gives $r=3\;\sin  \;2theta,$ which is the original equation. Therefore the graph is symmetric about the vertical line $theta=\frac{pi}{2}.$

This graph has symmetry with respect to the polar axis, the origin, and the vertical line going through the pole. To graph the function, tabulate values of $theta$ between 0 and $pi\text{/}2$ and then reflect the resulting graph.

| $theta$ | $r$ |
|---|---|
| $0$ | $0$ |
| $\frac{pi}{6}$ | $\frac{3\sqrt{3}}{2}\approx 2.6$ |
| $\frac{pi}{4}$ | $3$ |
| $\frac{pi}{3}$ | $\frac{3\sqrt{3}}{2}\approx 2.6$ |
| $\frac{pi}{2}$ | $0$ |

This gives one petal of the rose, as shown in the following graph.

![The graph of the equation between $theta=0$ and $theta=pi\text{/}2.$](images/CNX_Calc_Figure_11_03_013.jpg)

Reflecting this image into the other three quadrants gives the entire graph as shown.

![The entire graph of the equation is called a four-petaled rose.](images/CNX_Calc_Figure_11_03_014.jpg)

**Checkpoint 7.14.** Determine the symmetry of the graph determined by the equation $r=2\;\cos  (3theta)$ and create a graph.

**Solution.** Symmetric with respect to the polar axis.

![A three-petaled rose is graphed with equation r = 2 cos(3θ). Each petal starts at the origin and reaches a maximum distance from the origin of 2.](images/CNX_Calc_Figure_11_03_015.jpg)

**Hint.** Use Section 7.3.

### Key Concepts

- The polar coordinate system provides an alternative way to locate points in the plane.
- Convert points between rectangular and polar coordinates using the formulas
  $$x=r\;\cos  \;theta\;\text{and}\;y=r\;\sin  \;theta$$
  and
  $$r=\sqrt{{x}^{2}+{y}^{2}}\;\text{and}\;\tan  \;theta=\frac{y}{x}.$$
- To sketch a polar curve from a given polar function, make a table of values and take advantage of periodic properties.
- Use the conversion formulas to convert equations between rectangular and polar coordinates.
- Identify symmetry in polar curves, which can occur through the pole, the horizontal axis, or the vertical axis.

### Exercises

In the following exercises, plot the point whose polar coordinates are given by first constructing the angle $theta$ and then marking off the distance *r* along the ray.

**1.** $(3,\frac{pi}{6})$

**Solution.**

![On the polar coordinate plane, a ray is drawn from the origin marking π/6 and a point is drawn when this line crosses the circle with radius 3.](images/CNX_Calc_Figure_11_03_201.jpg)

**2.** $(-2,\frac{5pi}{3})$

**3.** $(0,\frac{7pi}{6})$

**Solution.**

![On the polar coordinate plane, a ray is drawn from the origin marking 7π/6 and a point is drawn when this line crosses the circle with radius 0, that is, it marks the origin.](images/CNX_Calc_Figure_11_03_203.jpg)

**4.** $(-4,\frac{3pi}{4})$

**5.** $(1,\frac{pi}{4})$

**Solution.**

![On the polar coordinate plane, a ray is drawn from the origin marking π/4 and a point is drawn when this line crosses the circle with radius 1.](images/CNX_Calc_Figure_11_03_205.jpg)

**6.** $(2,\frac{5pi}{6})$

**7.** $(1,\frac{pi}{2})$

**Solution.**

![On the polar coordinate plane, a ray is drawn from the origin marking π/2 and a point is drawn when this line crosses the circle with radius 1.](images/CNX_Calc_Figure_11_03_207.jpg)

For the following exercises, consider the polar graph below. Give two sets of polar coordinates for each point.

![The polar coordinate plane is divided into 12 pies. Point A is drawn on the first circle on the first spoke above the θ = 0 line in the first quadrant. Point B is drawn in the fourth quadrant on the third circle and the second spoke below the θ = 0 line. Point C is drawn on the θ = π line on the third circle. Point D is drawn on the fourth circle on the first spoke below the θ = π line.](images/CNX_Calc_Figure_11_03_208.jpg)

**8.** Coordinates of point *A*.

**9.** Coordinates of point *B*.

**Solution.** $B\begin{matrix}(3,\frac{-pi}{3}) & B(-3,\frac{2pi}{3})\end{matrix}$

**10.** Coordinates of point *C*.

**11.** Coordinates of point *D*.

**Solution.** $D(5,\frac{7pi}{6})D(-5,\frac{pi}{6})$

For the following exercises, the rectangular coordinates of a point are given. Find two sets of polar coordinates for the point in $(0,2pi].$ Round to three decimal places.

**12.** $(2,\;2)$

**13.** $(3,-4)$

**Solution.** $(5, 5.356) (-5, 2.214)$

**14.** $(8,\;15)$

**15.** $(-6,\;8)$

**Solution.** $(10, 2.214)(-10, 5.356)$

**16.** $(4,\;3)$

**17.** $(3,-\sqrt{3})$

**Solution.** $(2\sqrt{3},\frac{11\mathrm{π}}{6})(-2\sqrt{3},\frac{5\mathrm{π}}{6})$

For the following exercises, find rectangular coordinates for the given point in polar coordinates.

**18.** $(2,\frac{5pi}{4})$

**19.** $(-2,\frac{pi}{6})$

**Solution.** $(\begin{matrix}-\sqrt{3}, & -1\end{matrix})$

**20.** $(5,\frac{pi}{3})$

**21.** $(1,\frac{7pi}{6})$

**Solution.** $(\begin{matrix}-\frac{\sqrt{3}}{2}, & \frac{-1}{2}\end{matrix})$

**22.** $(-3,\frac{3pi}{4})$

**23.** $(0,\frac{pi}{2})$

**Solution.** $(\begin{matrix}0, & 0\end{matrix})$

**24.** $(-4.5,6.5)$

For the following exercises, determine whether the graphs of the polar equation are symmetric with respect to the $x$-axis, the $y$-axis, or the origin.

**25.** $r=3\;\sin  (2theta)$

**Solution.** Symmetry with respect to the *x*-axis, *y*-axis, and origin.

**26.** ${r}^{2}=9\;\cos  \;theta$

**27.** $r=\cos  (\frac{theta}{5})$

**Solution.** Symmetric with respect to *x*-axis only.

**28.** $r=2\;\sec  \;theta$

**29.** $r=1+\cos  \;theta$

**Solution.** Symmetry with respect to *x*-axis only.

For the following exercises, describe the graph of each polar equation. Confirm each description by converting into a rectangular equation.

**30.** $r=3$

**31.** $theta=\frac{pi}{4}$

**Solution.** Line $y=x$

**32.** $r=\sec  \;theta$

**33.** $r=\csc  \;theta$

**Solution.** $y=1$

For the following exercises, convert the rectangular equation to polar form and sketch its graph.

**34.** ${x}^{2}+{y}^{2}=16$

**35.** ${x}^{2}-{y}^{2}=16$

**Solution.** Hyperbola; polar form ${r}^{2}\cos  (2theta)=16$ or ${r}^{2}=16\;\sec  \;(2theta).$

![A hyperbola with vertices at (−4, 0) and (4, 0), the first pointing out into quadrants II and III and the second pointing out into quadrants I and IV.](images/CNX_Calc_Figure_11_03_210.jpg)

**36.** $x=8$

For the following exercises, convert the rectangular equation to polar form and sketch its graph.

**37.** $3x-y=2$

**Solution.** $r=\frac{2}{3\;\cos  \;theta-\sin  \;theta}$

![A straight line with slope 3 and y intercept −2.](images/CNX_Calc_Figure_11_03_212.jpg)

**38.** ${y}^{2}=4x$

For the following exercises, convert the polar equation to rectangular form and sketch its graph.

**39.** $r=4\;\sin  \;theta$

**Solution.** ${x}^{2}+{y}^{2}=4y$

![A circle of radius 2 with center at (2, π/2).](images/CNX_Calc_Figure_11_03_214.jpg)

**40.** $r=6\;\cos  \;theta$

**41.** $r=theta$

**Solution.** $x\;\tan  \sqrt{{x}^{2}+{y}^{2}}=y$

![A spiral starting at the origin and crossing θ = π/2 between 1 and 2, θ = π between 3 and 4, θ = 3π/2 between 4 and 5, θ = 0 between 6 and 7, θ = π/2 between 7 and 8, and θ = π between 9 and 10.](images/CNX_Calc_Figure_11_03_216.jpg)

**42.** $r=\cot  \;theta\;\csc  \;theta$

For the following exercises, sketch a graph of the polar equation and identify any symmetry.

**43.** $r=1+\sin  \;theta$

**Solution.**

![A cardioid with the upper heart part at the origin and the rest of the cardioid oriented up.](images/CNX_Calc_Figure_11_03_218.jpg)

*y*-axis symmetry

**44.** $r=3-2\;\cos  \;theta$

**45.** $r=2-2\;\sin  \;theta$

**Solution.**

![A cardioid with the upper heart part at the origin and the rest of the cardioid oriented down.](images/CNX_Calc_Figure_11_03_220.jpg)

*y*-axis symmetry

**46.** $r=5-4\;\sin  \;theta$

**47.** $r=3\;\cos  (2theta)$

**Solution.**

![A rose with four petals that reach their furthest extent from the origin at θ = 0, π/2, π, and 3π/2.](images/CNX_Calc_Figure_11_03_222.jpg)

*x*- and *y*-axis symmetry and symmetry about the pole

**48.** $r=3\;\sin  (2theta)$

**49.** $r=2\;\cos  (3theta)$

**Solution.**

![A rose with three petals that reach their furthest extent from the origin at θ = 0, 2π/3, and 4π/3.](images/CNX_Calc_Figure_11_03_224.jpg)

*x*-axis symmetry

**50.** $r=3\;\cos  (\frac{theta}{2})$

**51.** ${r}^{2}=4\;\cos  (2theta)$

**Solution.**

![The infinity symbol with the crossing point at the origin and with the furthest extent of the two petals being at θ = 0 and π.](images/CNX_Calc_Figure_11_03_226.jpg)

*x*- and *y*-axis symmetry and symmetry about the pole

**52.** ${r}^{2}=4\;\sin  \;theta$

**53.** $r=2theta$

**Solution.**

![A spiral that starts at the origin crossing the line θ = π/2 between 3 and 4, θ = π between 6 and 7, θ = 3π/2 between 9 and 10, θ = 0 between 12 and 13, θ = π/2 between 15 and 16, and θ = π between 18 and 19.](images/CNX_Calc_Figure_11_03_228.jpg)

no symmetry

**54.** **[T]** The graph of $r=2\;\cos  (2theta)\sec  (theta).$ is called a *strophoid.* Use a graphing utility to sketch the graph, and, from the graph, determine the asymptote.

**55.** **[T]** Use a graphing utility and sketch the graph of $r=\frac{6}{2\;\sin  \;theta-3\;\cos  \;theta}.$

**Solution.**

![A line that crosses the y axis at roughly 3 and has slope roughly 3/2.](images/CNX_Calc_Figure_11_03_230.jpg)

a line

**56.** **[T]** Use a graphing utility to graph $r=\frac{1}{1-\cos  \;theta}.$

**57.** **[T]** Use technology to graph $r={e}^{\sin  (theta)}-2\;\cos  (4theta).$

**Solution.**

![A geometric shape that resembles a butterfly with larger wings in the first and second quadrants, smaller wings in the third and fourth quadrants, a body along the θ = π/2 line and legs along the θ = 0 and π lines.](images/CNX_Calc_Figure_11_03_232.jpg)

**58.** **[T]** Use technology to plot $r=\sin  (\frac{3theta}{7})$ (use the interval $0\le theta\le 14pi).$

**59.** Without using technology, sketch the polar curve $theta=\frac{2pi}{3}.$

**Solution.**

![A line with θ = 120°.](images/CNX_Calc_Figure_11_03_234.jpg)

**60.** **[T]** Use a graphing utility to plot $r=theta\;\sin  \;theta$ for $-pi\le theta\le pi.$

**61.** **[T]** Use technology to plot $r={e}^{-0.1theta}$ for $-10\le theta\le 10.$

**Solution.**

![A spiral that starts in the third quadrant.](images/CNX_Calc_Figure_11_03_236.jpg)

**62.** **[T]** There is a curve known as the “*Black Hole*.” Use technology to plot $r={e}^{-0.01theta}$ for $-100\le theta\le 100.$

**63.** **[T]** Use the results of the preceding two problems to explore the graphs of $r={e}^{-0.001theta}$ and $r={e}^{-0.0001theta}$ for $|theta|>100.$

**Solution.** Answers vary. One possibility is the spiral lines become closer together and the total number of spirals increases.

### Key Terms

- **angular coordinate** — $theta$ the angle formed by a line segment connecting the origin to a point in the polar coordinate system with the positive radial (*x*) axis, measured counterclockwise
- **cardioid** — a plane curve traced by a point on the perimeter of a circle that is rolling around a fixed circle of the same radius; the equation of a cardioid is $r=a(1+\sin  \;theta)$ or $r=a(1+\cos  \;theta)$
- **limaçon** — the graph of the equation $r=a+b\;\sin  \;theta$ or $r=a+b\;\cos  \;theta.$ If $a=b$ then the graph is a cardioid
- **polar axis** — the horizontal axis in the polar coordinate system corresponding to $r\ge 0$
- **polar coordinate system** — a system for locating points in the plane. The coordinates are $r,$ the radial coordinate, and $theta,$ the angular coordinate
- **polar equation** — an equation or function relating the radial coordinate to the angular coordinate in the polar coordinate system
- **pole** — the central point of the polar coordinate system, equivalent to the origin of a Cartesian system
- **radial coordinate** — $r$ the coordinate in the polar coordinate system that measures the distance from a point in the plane to the pole
- **rose** — graph of the polar equation $r=a\;\cos  \;2theta$ or $r=a\;\sin  \;2theta$ for a positive constant *a*
- **space-filling curve** — a curve that completely occupies a two-dimensional subset of the real plane


## 7.4. Area and Arc Length in Polar Coordinates


**Learning Objectives.**

- Apply the formula for area of a region in polar coordinates.
- Determine the arc length of a polar curve.

In the rectangular coordinate system, the definite integral provides a way to calculate the area under a curve. In particular, if we have a function $y=f(x)$ defined from $x=a$ to $x=b$ where $f(x)>0$ on this interval, the area between the curve and the *x*-axis is given by $A={\int }_{a}^{b}f(x)\;dx.$ This fact, along with the formula for evaluating this integral, is summarized in the Fundamental Theorem of Calculus. Similarly, the arc length of this curve is given by $L={\int }_{a}^{b}\sqrt{1+{({f}^{\prime }(x))}^{2}}dx.$ In this section, we study analogous formulas for area and arc length in the polar coordinate system.

### Areas of Regions Bounded by Polar Curves

We have studied the formulas for area under a curve defined in rectangular coordinates and parametrically defined curves. Now we turn our attention to deriving a formula for the area of a region bounded by a polar curve. Recall that the proof of the Fundamental Theorem of Calculus used the concept of a Riemann sum to approximate the area under a curve by using rectangles. For polar curves we use the Riemann sum again, but the rectangles are replaced by sectors of a circle.

Consider a curve defined by the function $r=f(theta),$ where $alpha\le theta\le beta.$ Our first step is to partition the interval $[alpha,beta]$ into *n* equal-width subintervals. The width of each subinterval is given by the formula $\text{Δ}theta=(beta-alpha)\text{/}n,$ and the *i*th partition point ${theta}_{i}$ is given by the formula ${theta}_{i}=alpha+i\text{Δ}theta.$ Each partition point $theta={theta}_{i}$ defines a line with slope $\tan  {theta}_{i}$ passing through the pole as shown in the following graph.

![A partition of a typical curve in polar coordinates.](images/CNX_Calc_Figure_11_04_001.jpg)

The line segments are connected by arcs of constant radius. This defines sectors whose areas can be calculated by using a geometric formula. The area of each sector is then used to approximate the area between successive line segments. We then sum the areas of the sectors to approximate the total area. This approach gives a Riemann sum approximation for the total area. The formula for the area of a sector of a circle is illustrated in the following figure.

![The area of a sector of a circle is given by $A=\frac{1}{2}theta{r}^{2}.$](images/CNX_Calc_Figure_11_04_002.jpg)

Recall that the area of a circle is $A=pi{r}^{2}.$ When measuring angles in radians, 360 degrees is equal to $2pi$ radians. Therefore a fraction of a circle can be measured by the central angle $theta.$ The fraction of the circle is given by $\frac{theta}{2pi},$ so the area of the sector is this fraction multiplied by the total area:

$$A=(\frac{theta}{2pi})\;pi{r}^{2}=\frac{1}{2}theta{r}^{2}.$$

Since the radius of a typical sector in Figure 7.38 is given by ${r}_{i}=f({theta}_{i}),$ the area of the *i*th sector is given by

$${A}_{i}=\frac{1}{2}(\text{Δ}theta){(f({theta}_{i}))}^{2}.$$

Therefore a Riemann sum that approximates the area is given by

$${A}_{n}=\sum_{i=1}^{n}{A}_{i}\approx \sum_{i=1}^{n}\frac{1}{2}(\text{Δ}theta){(f({theta}_{i}))}^{2}.$$

We take the limit as $n\to ∞$ to get the exact area:

$$A=\lim_{n\to ∞}{A}_{n}=\frac{1}{2}{\int }_{alpha}^{beta}{(f(theta))}^{2}dtheta.$$

This gives the following theorem.

> **Area of a Region Bounded by a Polar Curve.** Suppose $f$ is continuous and nonnegative on the interval $alpha\le theta\le beta$ with $0<beta-alpha\le 2pi.$ The area of the region bounded by the graph of $r=f(theta)$ between the radial lines $theta=alpha$ and $theta=beta$ is
> $$A=\frac{1}{2}{\int }_{alpha}^{beta}{[f(theta)]}^{2}dtheta=\frac{1}{2}{\int }_{alpha}^{beta}{r}^{2}dtheta.$$

**Example 7.16.** *Finding an Area of a Polar Region.* Find the area of one petal of the rose defined by the equation $r=3\;\sin  (2theta).$

**Solution.** The graph of $r=3\;\sin  (2theta)$ follows.

![The graph of $r=3\;\sin  (2theta).$](images/CNX_Calc_Figure_11_04_003.jpg)

When $theta=0$ we have $r=3\;\sin  (2(0))=0.$ The next value for which $r=0$ is $theta=pi\text{/}2.$ This can be seen by solving the equation $3\;\sin  (2theta)=0$ for $theta.$ Therefore the values $theta=0$ to $theta=pi\text{/}2$ trace out the first petal of the rose. To find the area inside this petal, use Section 7.4 with $f(theta)=3\;\sin  (2theta),$ $alpha=0,$ and $beta=pi\text{/}2\text{:}$

$$\begin{matrix}A & =\frac{1}{2}{\int }_{alpha}^{beta}{[f(theta)]}^{2}dtheta\\ & =\frac{1}{2}{\int }_{0}^{pi\text{/}2}{[3\;\sin  (2theta)]}^{2}dtheta\\ & =\frac{1}{2}{\int }_{0}^{pi\text{/}2}9\;{\sin  }^{2}(2theta)\;dtheta.\end{matrix}$$

To evaluate this integral, use the formula ${\sin  }^{2}alpha=(1-\cos  (2alpha))\text{/}2$ with $alpha=2theta\text{:}$

$$\begin{matrix}A & =\frac{1}{2}{\int }_{0}^{pi\text{/}2}9\;{\sin  }^{2}(2theta)\;dtheta\\ & =\frac{9}{2}{\int }_{0}^{pi\text{/}2}\frac{(1-\cos  (4theta))}{2}dtheta\\ & =\frac{9}{4}({\int }_{0}^{pi\text{/}2}1-\cos  (4theta)\;dtheta)\\ & =\frac{9}{4}{(theta-\frac{\sin  (4theta)}{4})}_{0}^{pi\text{/}2}\\ & =\frac{9}{4}(\frac{pi}{2}-\frac{\sin  \;2pi}{4})-\frac{9}{4}(0-\frac{\sin  \;4(0)}{4})\\ & =\frac{9pi}{8}.\end{matrix}$$

**Checkpoint 7.15.** Find the area inside the cardioid defined by the equation $r=1-\cos  \;theta.$

**Solution.** $A=3pi\text{/}2$

**Hint.** Use Section 7.4. Be sure to determine the correct limits of integration before evaluating.

Example 7.16 involved finding the area inside one curve. We can also use Section 7.4 to find the area between two polar curves. However, we often need to find the points of intersection of the curves and determine which function defines the outer curve or the inner curve between these two points.

**Example 7.17.** *Finding the Area between Two Polar Curves.* Find the area outside the cardioid $r=2+2\;\sin  \;theta$ and inside the circle $r=6\;\sin  \;theta.$

**Solution.** First draw a graph containing both curves as shown.

![The region between the curves $r=2+2\;\sin  \;theta$ and $r=6\;\sin  \;theta.$](images/CNX_Calc_Figure_11_04_004.jpg)

To determine the limits of integration, first find the points of intersection by setting the two functions equal to each other and solving for $theta\text{:}$

$$\begin{matrix}6\;\sin  \;theta & = & 2+2\;\sin  \;theta\\4\;\sin  \;theta & = & 2\\\sin  \;theta & = & \frac{1}{2}.\end{matrix}$$

This gives the solutions $theta=\frac{pi}{6}$ and $theta=\frac{5pi}{6},$ which are the limits of integration. The circle $r=3\;\sin  \;theta$ is the red graph, which is the outer function, and the cardioid $r=2+2\;\sin  \;theta$ is the blue graph, which is the inner function. To calculate the area between the curves, start with the area inside the circle between $theta=\frac{pi}{6}$ and $theta=\frac{5pi}{6},$ then subtract the area inside the cardioid between $theta=\frac{pi}{6}$ and $theta=\frac{5pi}{6}\text{:}$

$$\begin{matrix}A & =\text{circle}-\text{cardioid}\\ & =\frac{1}{2}{\int }_{pi\text{/}6}^{5pi\text{/}6}{[6\;\sin  \;theta]}^{2}dtheta-\frac{1}{2}{\int }_{pi\text{/}6}^{5pi\text{/}6}{[2+2\;\sin  \;theta]}^{2}dtheta\\ & =\frac{1}{2}{\int }_{pi\text{/}6}^{5pi\text{/}6}36\;{\sin  }^{2}theta\;dtheta-\frac{1}{2}{\int }_{pi\text{/}6}^{5pi\text{/}6}[4+8\;\sin  \;theta+4\;{\sin  }^{2}theta]\;dtheta\\ & =18{\int }_{pi\text{/}6}^{5pi\text{/}6}\frac{1-\cos  (2theta)}{2}dtheta-2{\int }_{pi\text{/}6}^{5pi\text{/}6}[1+2\;\sin  \;theta+\frac{1-\cos  (2theta)}{2}]dtheta\\ & =9{[theta-\frac{\sin  (2theta)}{2}]}_{pi\text{/}6}^{5pi\text{/}6}-2{[\frac{3theta}{2}-2\;\cos  \;theta-\frac{\sin  (2theta)}{4}]}_{pi\text{/}6}^{5pi\text{/}6}\\ & =9(\frac{5pi}{6}-\frac{\sin  \;2(5pi\text{/}6)}{2})-9(\frac{pi}{6}-\frac{\sin  \;2(pi\text{/}6)}{2})\\ & \;-(3(\frac{5pi}{6})-4\;\cos  \;\frac{5pi}{6}-\frac{\sin  \;2(5pi\text{/}6)}{2})+(3(\frac{pi}{6})-4\;\cos  \;\frac{pi}{6}-\frac{\sin  \;2(pi\text{/}6)}{2})\\ & =4pi.\end{matrix}$$

**Checkpoint 7.16.** Find the area inside the circle $r=4\;\cos  \;theta$ and outside the circle $r=2.$

**Solution.** $A=\frac{4pi}{3}+2\sqrt{3}$

**Hint.** Use Section 7.4 and take advantage of symmetry.

In Example 7.17 we found the area inside the circle and outside the cardioid by first finding their intersection points. Notice that solving the equation directly for $theta$ yielded two solutions: $theta=\frac{pi}{6}$ and $theta=\frac{5pi}{6}.$ However, in the graph there are three intersection points. The third intersection point is the origin. The reason why this point did not show up as a solution is because the origin is on both graphs but for different values of $theta.$ For example, for the cardioid we get

$$\begin{matrix}2+2\;\sin  \;theta & = & 0\\\sin  \;theta & = & -1,\end{matrix}$$

so the values for $theta$ that solve this equation are $theta=\frac{3pi}{2}+2npi,$ where *n* is any integer. For the circle we get

$$6\;\sin  \;theta=0.$$

The solutions to this equation are of the form $theta=npi$ for any integer value of *n.* These two solution sets have no points in common. Regardless of this fact, the curves intersect at the origin. This case must always be taken into consideration.

### Arc Length in Polar Curves

Here we derive a formula for the arc length of a curve defined in polar coordinates.

In rectangular coordinates, the arc length of a parameterized curve $(x(t),y(t))$ for $a\le t\le b$ is given by

$$L={\int }_{a}^{b}\sqrt{{(\frac{dx}{dt})}^{2}+{(\frac{dy}{dt})}^{2}}dt.$$

In polar coordinates we define the curve by the equation $r=f(theta),$ where $alpha\le theta\le beta.$ In order to adapt the arc length formula for a polar curve, we use the equations

$$x=r\;\cos  \;theta=f(theta)\;\cos  \;theta\;\text{and}\;y=r\;\sin  \;theta=f(theta)\;\sin  \;theta,$$

and we replace the parameter *t* by $theta.$ Then

$$\begin{matrix}\frac{dx}{dtheta}={f}^{\prime }(theta)\;\cos  \;theta-f(theta)\;\sin  \;theta\\\frac{dy}{dtheta}={f}^{\prime }(theta)\;\sin  \;theta+f(theta)\;\cos  \;theta.\end{matrix}$$

We replace $dt$ by $dtheta,$ and the lower and upper limits of integration are $alpha$ and $beta,$ respectively. Then the arc length formula becomes

$$\begin{matrix}L & ={\int }_{a}^{b}\sqrt{{(\frac{dx}{dt})}^{2}+{(\frac{dy}{dt})}^{2}}dt\\ & ={\int }_{alpha}^{beta}\sqrt{{(\frac{dx}{dtheta})}^{2}+{(\frac{dy}{dtheta})}^{2}}dtheta\\ & ={\int }_{alpha}^{beta}\sqrt{{({f}^{\prime }(theta)\;\cos  \;theta-f(theta)\;\sin  \;theta)}^{2}+{({f}^{\prime }(theta)\;\sin  \;theta+f(theta)\;\cos  \;theta)}^{2}}dtheta\\ & ={\int }_{alpha}^{beta}\sqrt{{({f}^{\prime }(theta))}^{2}({\cos  }^{2}theta+{\sin  }^{2}theta)+{(f(theta))}^{2}({\cos  }^{2}theta+{\sin  }^{2}theta)}dtheta\\ & ={\int }_{alpha}^{beta}\sqrt{{({f}^{\prime }(theta))}^{2}+{(f(theta))}^{2}}dtheta\\ & ={\int }_{alpha}^{beta}\sqrt{{r}^{2}+{(\frac{dr}{dtheta})}^{2}}dtheta.\end{matrix}$$

This gives us the following theorem.

> **Arc Length of a Curve Defined by a Polar Function.** Let $f$ be a function whose derivative is continuous on an interval $alpha\le theta\le beta.$ The length of the graph of $r=f(theta)$ from $theta=alpha$ to $theta=beta$ is
> $$L={\int }_{alpha}^{beta}\sqrt{{[f(theta)]}^{2}+{[{f}^{\prime }(theta)]}^{2}}dtheta={\int }_{alpha}^{beta}\sqrt{{r}^{2}+{(\frac{dr}{dtheta})}^{2}}dtheta.$$

**Example 7.18.** *Finding the Arc Length of a Polar Curve.* Find the arc length of the cardioid $r=2+2\;\cos  \;theta.$

**Solution.** When $theta=0,r=2+2\;\cos  \;0=4.$ Furthermore, as $theta$ goes from  $0$ to $2\text{π}\text{,}$ the cardioid is traced out exactly once. Therefore these are the limits of integration. Using $f(theta)=2+2\;\cos  \;theta,$ $alpha=0,$ and $beta=2\text{π}\text{,}$ Section 7.4 becomes

$$\begin{matrix}L & ={\int }_{alpha}^{beta}\sqrt{{[f(theta)]}^{2}+{[{f}^{\prime }(theta)]}^{2}}\;dtheta\\ & ={\int }_{0}^{2pi}\sqrt{{[2+2\;\cos  \;theta]}^{2}+{[-2\;\sin  \;theta]}^{2}}\;dtheta\\ & ={\int }_{0}^{2pi}\sqrt{4+8\;\cos  \;theta+4\;{\cos  }^{2}\;theta+4\;{\sin  }^{2}\;theta}\;dtheta\\ & ={\int }_{0}^{2pi}\sqrt{4+8\;\cos  \;theta+4({\cos  }^{2}\;theta+{\sin  }^{2}\;theta)}\;dtheta\\ & ={\int }_{0}^{2pi}\sqrt{8+8\;\cos  \;theta}\;dtheta\\ & =2{\int }_{0}^{2pi}\sqrt{2+2\;\cos  \;theta}\;dtheta.\end{matrix}$$

Next, using the identity $\cos  (2alpha)=2\;{\cos  }^{2}alpha-1,$ add 1 to both sides and multiply by 2. This gives  $2+2\;\cos  (2alpha)=4\;{\cos  }^{2}alpha.$ Substituting $alpha=theta\text{/}2$ gives $2+2\;\cos  \;theta=4\;{\cos  }^{2}(theta\text{/}2),$ so the integral becomes

$$\begin{matrix}L & =2{\int }_{0}^{2pi}\sqrt{2+2\;\cos  \;theta}dtheta\\ & =2{\int }_{0}^{2pi}\sqrt{4\;{\cos  }^{2}(\frac{theta}{2})}dtheta\\ & =2{\int }_{0}^{2pi}2|\cos  (\frac{theta}{2})|dtheta.\end{matrix}$$

The absolute value is necessary because the cosine is negative for some values in its domain. To resolve this issue, change the limits from $0$ to $pi$ and double the answer. This strategy works because cosine is positive between $0$ and $\frac{pi}{2}.$ Thus,

$$\begin{matrix}L & =4{\int }_{0}^{2pi}|\cos  (\frac{theta}{2})|dtheta\\ & =8{\int }_{0}^{pi}\cos  (\frac{theta}{2})\;dtheta\\ & =8{(2\;\sin  (\frac{theta}{2}))}_{0}^{pi}\\ & =16.\end{matrix}$$

**Checkpoint 7.17.** Find the total arc length of $r=3\;\sin  \;theta.$

**Solution.** $s=3pi$

**Hint.** Use Section 7.4. To determine the correct limits, make a table of values.

### Key Concepts

- The area of a region in polar coordinates defined by the equation $r=f(theta)$ with $alpha\le theta\le beta$ is given by the integral $A=\frac{1}{2}{{\int }_{alpha}^{beta}[f(theta)]}^{2}dtheta.$
- To find the area between two curves in the polar coordinate system, first find the points of intersection, then subtract the corresponding areas.
- The arc length of a polar curve defined by the equation $r=f(theta)$ with $alpha\le theta\le beta$ is given by the integral $L={\int }_{alpha}^{beta}\sqrt{{[f(theta)]}^{2}+{[{f}^{\prime }(theta)]}^{2}}dtheta={\int }_{alpha}^{beta}\sqrt{{r}^{2}+{(\frac{dr}{dtheta})}^{2}}dtheta.$

### Key Equations

|  |  |
|---|---|
| **Area of a region bounded by a polar curve** | $A=\frac{1}{2}{\int }_{alpha}^{beta}{[f(theta)]}^{2}dtheta=\frac{1}{2}{\int }_{alpha}^{beta}{r}^{2}dtheta$ |
| **Arc length of a polar curve** | $L={\int }_{alpha}^{beta}\sqrt{{[f(theta)]}^{2}+{[{f}^{\prime }(theta)]}^{2}}dtheta={\int }_{alpha}^{beta}\sqrt{{r}^{2}+{(\frac{dr}{dtheta})}^{2}}dtheta$ |

### Exercises

For the following exercises, determine a definite integral that represents the area.

**1.** Region enclosed by $r=4$

**2.** Region enclosed by $r=3\;\sin  \;theta$

**Solution.** $\frac{9}{2}{\int }_{0}^{pi}{\sin  }^{2}theta\;dtheta$

**3.** Region in the first quadrant within the cardioid $r=1+\sin  \;theta$

**4.** Region enclosed by one petal of $r=8\;\sin  (2theta)$

**Solution.** $32{\int }_{0}^{pi\text{/}2}{\sin  }^{2}(2theta)dtheta$

**5.** Region enclosed by one petal of $r=\cos  (3theta)$

**6.** Region below the polar axis and enclosed by $r=1-\sin  \;theta$

**Solution.** $\frac{1}{2}{\int }_{pi}^{2pi}{(1-\sin  \;theta)}^{2}dtheta$

**7.** Region in the first quadrant enclosed by $r=2-\cos  \;theta$

**8.** Region enclosed by the inner loop of $r=2-3\;\sin  \;theta$

**Solution.** ${\int }_{{\sin  }^{-1}(2\text{/}3)}^{pi\text{/}2}{(2-3\;\sin  \;theta)}^{2}dtheta$

**9.** Region enclosed by the inner loop of $r=3-4\;\cos  \;theta$

**10.** Region enclosed by $r=1-2\;\cos  \;theta$ and outside the inner loop

**Solution.** ${\int }_{pi\text{/}3}^{pi}{(1-2\;\cos  \;theta)}^{2}dtheta-{\int }_{0}^{pi\text{/}3}{(1-2\;\cos  \;theta)}^{2}dtheta$

**11.** Region common to $r=3\;\sin  \;theta\;\text{and}\;r=2-\sin  \;theta$

**12.** Region common to $r=2\;\text{and}\;r=4\;\cos  \;theta$

**Solution.** $4{\int }_{0}^{pi\text{/}3}dtheta+16{\int }_{pi\text{/}3}^{pi\text{/}2}({\cos  }^{2}theta)dtheta$

**13.** Region common to $r=3\;\cos  \;theta\;\text{and}\;r=3\;\sin  \;theta$

For the following exercises, find the area of the described region.

**14.** Enclosed by $r=6\;\sin  \;theta$

**Solution.** $9pi$

**15.** Above the polar axis enclosed by $r=2+\sin  \;theta$

**16.** Below the polar axis and enclosed by $r=2-\cos  \;theta$

**Solution.** $\frac{9pi}{4}$

**17.** Enclosed by one petal of $r=4\;\cos  (3theta)$

**18.** Enclosed by one petal of $r=3\;\cos  (2theta)$

**Solution.** $\frac{9pi}{8}$

**19.** Enclosed by $r=1+\sin  \;theta$

**20.** Enclosed by the inner loop of $r=3+6\;\cos  \;theta$

**Solution.** $\frac{18pi-27\sqrt{3}}{2}$

**21.** Enclosed by $r=2+4\;\cos  \;theta$ and outside the inner loop

**22.** Common interior of $r=4\;\sin  (2theta)\;\text{and}\;r=2$

**Solution.** $\frac{4}{3}(4pi-3\sqrt{3})$

**23.** Common interior of $r=3-2\;\sin  \;theta\;\text{and}\;r=-3+2\;\sin  \;theta$

**24.** Common interior of $r=6\;\sin  \;theta\;\text{and}\;r=3$

**Solution.** $\frac{3}{2}(4pi-3\sqrt{3})$

**25.** Inside $r=1+\cos  \;theta$ and outside $r=\cos  \;theta$

**26.** Common interior of $r=2+2\;\cos  \;theta\;\text{and}\;r=2\;\sin  \;theta$

**Solution.** $2pi-4$

For the following exercises, find a definite integral that represents the arc length.

**27.** $r=4\;\cos  \;theta\;\text{on the interval}\;0\le theta\le \frac{pi}{2}$

**28.** $r=1+\sin  \;theta$ on the interval $0\le theta\le 2pi$

**Solution.** ${\int }_{0}^{2pi}\sqrt{{(1+\sin  \;theta)}^{2}+{\cos  }^{2}theta}dtheta$

**29.** $r=2\;\sec  \;theta\;\text{on the interval}\;0\le theta\le \frac{pi}{3}$

**30.** $r={e}^{theta}\text{on the interval}\;0\le theta\le 1$

**Solution.** $\sqrt{2}{\int }_{0}^{1}{e}^{theta}dtheta$

For the following exercises, find the length of the curve over the given interval.

**31.** $r=6\;\text{on the interval}\;0\le theta\le \frac{pi}{2}$

**32.** $r={e}^{3theta}\text{on the interval}\;0\le theta\le 2$

**Solution.** $\frac{\sqrt{10}}{3}({e}^{6}-1)$

**33.** $r=6\;\cos  \;theta\;\text{on the interval}\;0\le theta\le \frac{pi}{2}$

**34.** $r=8+8\;\cos  \;theta\;\text{on the interval}\;0\le theta\le pi$

**Solution.** 32

**35.** $r=1-\sin  \;theta\;\text{on the interval}\;0\le theta\le 2pi$

For the following exercises, use the integration capabilities of a calculator to approximate the length of the curve.

**36.** **[T]** $r=3theta\;\text{on the interval}\;0\le theta\le \frac{pi}{2}$

**Solution.** 6.238

**37.** **[T]** $r=\frac{2}{theta}\;\text{on the interval}\;pi\le theta\le 2pi$

**38.** **[T]** $r={\sin  }^{2}(\frac{theta}{2})\;\text{on the interval}\;0\le theta\le pi$

**Solution.** 2

**39.** **[T]** $r=2{theta}^{2}\;\text{on the interval}\;0\le theta\le pi$

**40.** **[T]** $r=\sin  (3\;\cos  \;theta)\;\text{on the interval}\;0\le theta\le pi$

**Solution.** 4.39

For the following exercises, use the familiar formula from geometry to find the area of the region described and then confirm by using the definite integral.

**41.** $r=3\;\sin  \;theta\;\text{on the interval}\;0\le theta\le pi$

**42.** $r=\sin  \;theta+\cos  \;theta\;\text{on the interval}\;0\le theta\le pi$

**Solution.** $A=pi{(\frac{\sqrt{2}}{2})}^{2}=\frac{pi}{2}\;\text{and}\;\frac{1}{2}{\int }_{0}^{pi}(1+2\;\sin  \;theta\;\cos  \;theta)dtheta=\frac{pi}{2}$

**43.** $r=6\;\sin  \;theta+8\;\cos  \;theta\;\text{on the interval}\;0\le theta\le pi$

For the following exercises, use the familiar formula from geometry to find the length of the curve and then confirm using the definite integral.

**44.** $r=3\;\sin  \;theta\;\text{on the interval}\;0\le theta\le pi$

**Solution.** $C=2pi(\frac{3}{2})=3pi\;\text{and}\;{\int }_{0}^{pi}3dtheta=3pi$

**45.** $r=\sin  \;theta+\cos  \;theta\;\text{on the interval}\;0\le theta\le pi$

**46.** $r=6\;\sin  \;theta+8\;\cos  \;theta\;\text{on the interval}\;0\le theta\le pi$

**Solution.** $C=2pi(5)=10pi\;\text{and}\;{\int }_{0}^{pi}10\;dtheta=10pi$

**47.** Verify that if $y=r\;\sin  \;theta=f(theta)\sin  \;theta$ then $\frac{dy}{dtheta}=f\prime (theta)\sin  \;theta+f(theta)\cos  \;theta.$

For the following exercises, find the slope of a tangent line to a polar curve $r=f(theta).$ Let $x=r\;\cos  \;theta=f(theta)\cos  \;theta$ and $y=r\;\sin  \;theta=f(theta)\sin  \;theta,$ so the polar equation $r=f(theta)$ is now written in parametric form.

**48.** Use the definition of the derivative $\frac{dy}{dx}=\frac{dy\text{/}dtheta}{dx\text{/}dtheta}$ and the product rule to derive the derivative of a polar equation.

**Solution.** $\frac{dy}{dx}=\frac{{f}^{\prime }(theta)\sin  \;theta+f(theta)\;\cos  \;theta}{{f}^{\prime }(theta)\;\cos  \;theta-f(theta)\sin  \;theta}$

**49.** $r=1-\sin  \;theta;$ $(\frac{1}{2},\frac{pi}{6})$

**50.** $r=4\;\cos  \;theta;$ $(2,\frac{pi}{3})$

**Solution.** The slope is $\frac{1}{\sqrt{3}}.$

**51.** $r=8\;\sin  \;theta;$ $(4,\frac{5pi}{6})$

**52.** $r=4+\sin  \;theta;$ $(3,\frac{3pi}{2})$

**Solution.** The slope is 0.

**53.** $r=6+3\;\cos  \;theta;$ $(3,pi)$

**54.** $r=4\;\cos  (2theta);$ tips of the leaves

**Solution.** At $(4,0),$ the slope is undefined. At $(-4,\frac{pi}{2}),$ the slope is 0.

**55.** $r=2\;\sin  (3theta);$ tips of the leaves

**56.** $r=2theta;$ $(\frac{pi}{2},\frac{pi}{4})$

**Solution.** The slope is undefined at $\frac{4+\mathrm{π}}{4-\mathrm{π}}$

**57.** Find the points on the interval $-pi\le theta\le pi$ at which the cardioid $r=1-\cos  \;theta$ has a vertical or horizontal tangent line.

**58.** For the cardioid $r=1+\sin  \;theta,$ find the slope of the tangent line when $theta=\frac{pi}{3}.$

**Solution.** Slope = −1.

For the following exercises, find the slope of the tangent line to the given polar curve at the point given by the value of $theta.$

**59.** $r=3\;\cos  \;theta,theta=\frac{pi}{3}$

**60.** $r=theta,$ $theta=\frac{pi}{2}$

**Solution.** Slope is $\frac{-2}{pi}.$

**61.** $r=\ln  \;theta,$ $theta=e$

**62.** **[T]** Use technology: $r=2+4\;\cos  \;theta$ at $theta=\frac{pi}{6}$

**Solution.** Calculator answer: −0.836.

For the following exercises, find the points at which the following polar curves have a horizontal or vertical tangent line.

**63.** $r=4\;\cos  \;theta$

**64.** ${r}^{2}=4\;\cos  (2theta)$

**Solution.** Horizontal tangent at $(\pm \sqrt{2},\frac{pi}{6}),$ $(\pm \sqrt{2},-\frac{pi}{6}).$

**65.** $r=2\;\sin  (2theta)$

**66.** The cardioid $r=1+\sin  \;theta$

**Solution.** Horizontal tangents at $\frac{pi}{2},\frac{7pi}{6},\frac{11pi}{6}.$ Vertical tangents at $\frac{pi}{6},\frac{5pi}{6}$ and also at the pole $(0,0).$

**67.** Show that the curve $r=\sin  \;theta\;\tan  \;theta$ (called a *cissoid of Diocles*) has the line $x=1$ as a vertical asymptote.


## 7.5. Conic Sections


**Learning Objectives.**

- Identify the equation of a parabola in standard form with given focus and directrix.
- Identify the equation of an ellipse in standard form with given foci.
- Identify the equation of a hyperbola in standard form with given foci.
- Recognize a parabola, ellipse, or hyperbola from its eccentricity value.
- Write the polar equation of a conic section with eccentricity $e$.
- Identify when a general equation of degree two is a parabola, ellipse, or hyperbola.

Conic sections have been studied since the time of the ancient Greeks, and were considered to be an important mathematical concept. As early as 320 BCE, such Greek mathematicians as Menaechmus, Appollonius, and Archimedes were fascinated by these curves. Appollonius wrote an entire eight-volume treatise on conic sections in which he was, for example, able to derive a specific method for identifying a conic section through the use of geometry. Since then, important applications of conic sections have arisen (for example, in astronomy), and the properties of conic sections are used in radio telescopes, satellite dish receivers, and even architecture. In this section we discuss the three basic conic sections, some of their properties, and their equations.

Conic sections get their name because they can be generated by intersecting a plane with a cone. A cone has two identically shaped parts called *nappes*. One nappe is what most people mean by “cone,” having the shape of a party hat. A right circular cone can be generated by revolving a line passing through the origin around the *y*-axis as shown.

![A cone generated by revolving the line $y=3x$ around the $y$-axis.](images/CNX_Calc_Figure_11_05_001.jpg)

Conic sections are generated by the intersection of a plane with a cone (Figure 7.43). If the plane intersects both nappes, then the *conic section* is a hyperbola. If the plane is parallel to the generating line, the conic section is a parabola. If the plane is perpendicular to the axis of revolution, the conic section is a circle. If the plane intersects one nappe at an angle to the axis (other than $90^\circ ),$ then the conic section is an ellipse.

![The four conic sections. Each conic is determined by the angle the plane makes with the axis of the cone.](images/CNX_Calc_Figure_11_05_002.jpg)

### Parabolas

A parabola is generated when a plane intersects a cone parallel to the generating line. In this case, the plane intersects only one of the nappes. A parabola can also be defined in terms of distances.

> **Definition.** A parabola is the set of all points whose distance from a fixed point, called the *focus*, is equal to the distance from a fixed line, called the *directrix*. The point halfway between the focus and the directrix is called the *vertex* of the parabola.

A graph of a typical parabola appears in Figure 7.44. Using this diagram in conjunction with the distance formula, we can derive an equation for a parabola. Recall the distance formula: Given point *P* with coordinates $({x}_{1},{y}_{1})$ and point *Q* with coordinates $({x}_{2},{\;\text{y}}_{2}),$ the distance between them is given by the formula

$$d(P,Q)=\sqrt{{({x}_{2}-{x}_{1})}^{2}+{({y}_{2}-{y}_{1})}^{2}}.$$

Then from the definition of a parabola and Figure 7.44, we get

$$\begin{matrix}d(F,P) & = & d(P,Q)\\\sqrt{{(0-x)}^{2}+{(p-y)}^{2}} & = & \sqrt{{(x-x)}^{2}+{(-p-y)}^{2}}.\end{matrix}$$

Squaring both sides and simplifying yields

$$\begin{matrix}{x}^{2}+{(p-y)}^{2} & = & {0}^{2}+{(-p-y)}^{2}\\{x}^{2}+{p}^{2}-2py+{y}^{2} & = & {p}^{2}+2py+{y}^{2}\\{x}^{2}-2py & = & 2py\\{x}^{2} & = & 4py.\end{matrix}$$

![A typical parabola in which the distance from the focus to the vertex is represented by the variable $p.$](images/CNX_Calc_Figure_11_05_003.jpg)

Now suppose we want to relocate the vertex. We use the variables $(h,k)$ to denote the coordinates of the vertex. Then if the focus is directly above the vertex, it has coordinates $(h,k+p)$ and the directrix has the equation $y=k-p.$ Going through the same derivation yields the formula ${(x-h)}^{2}=4p(y-k).$ Solving this equation for *y* leads to the following theorem.

> **Equations for Parabolas.** Given a parabola opening upward with vertex located at $(h,k)$ and focus located at $(h,k+p),$ where *p* is a constant, the equation for the parabola is given by
> $$y=\frac{1}{4p}{(x-h)}^{2}+k.$$
> This is the *standard form* of a parabola.

We can also study the cases when the parabola opens down or to the left or the right. The equation for each of these cases can also be written in standard form as shown in the following graphs.

![Four parabolas, opening in various directions, along with their equations in standard form.](images/CNX_Calc_Figure_11_05_004.jpg)

In addition, the equation of a parabola can be written in the *general form*, though in this form the values of *h*, *k*, and *p* are not immediately recognizable. The general form of a parabola is written as

$$a{x}^{2}+bx+cy+d=0\;\text{or}\;a{y}^{2}+bx+cy+d=0.$$

The first equation represents a parabola that opens either up or down. The second equation represents a parabola that opens either to the left or to the right. To put the equation into standard form, use the method of completing the square.

**Example 7.19.** *Converting the Equation of a Parabola from General into Standard Form.* Put the equation ${x}^{2}-4x-8y+12=0$ into standard form and graph the resulting parabola.

**Solution.** Since *y* is not squared in this equation, we know that the parabola opens either upward or downward. Therefore we need to solve this equation for *y,* which will put the equation into standard form. To do that, first add $8y$ to both sides of the equation:

$$8y={x}^{2}-4x+12.$$

The next step is to complete the square on the right-hand side. Start by grouping the first two terms on the right-hand side using parentheses:

$$8y=({x}^{2}-4x)+12.$$

Next determine the constant that, when added inside the parentheses, makes the quantity inside the parentheses a perfect square trinomial. To do this, take half the coefficient of *x* and square it. This gives ${(\frac{-4}{2})}^{2}=4.$ Add 4 inside the parentheses and subtract 4 outside the parentheses, so the value of the equation is not changed:

$$8y=({x}^{2}-4x+4)+12-4.$$

Now combine like terms and factor the quantity inside the parentheses:

$$8y={(x-2)}^{2}+8.$$

Finally, divide by 8:

$$y=\frac{1}{8}{(x-2)}^{2}+1.$$

This equation is now in standard form. Comparing this to Section 7.5 gives $h=2,$ $k=1,$ and $p=2.$ The parabola opens up, with vertex at $(2,1),$ focus at $(2,3),$ and directrix $y=-1.$ The graph of this parabola appears as follows.

![The parabola in Example 7.19.](images/CNX_Calc_Figure_11_05_005.jpg)

**Checkpoint 7.18.** Put the equation $2{y}^{2}-x+12y+16=0$ into standard form and graph the resulting parabola.

**Solution.** $x=2{(y+3)}^{2}-2$

![A parabola is drawn with vertex at (−2, −3) and opening to the right with equation x = 2(y + 3)2 – 2. The focus is drawn at (0, −3). The directrix is drawn at x = −4.](images/CNX_Calc_Figure_11_05_006.jpg)

**Hint.** Solve for *x*. Check which direction the parabola opens.

The axis of symmetry of a vertical (opening up or down) parabola is a vertical line passing through the vertex. The parabola has an interesting reflective property. Suppose we have a satellite dish with a parabolic cross section. If a beam of electromagnetic waves, such as light or radio waves, comes into the dish in a straight line from a satellite (parallel to the axis of symmetry), then the waves reflect off the dish and collect at the focus of the parabola as shown.

![A parabola is drawn with vertex at the origin and opening up. Two parallel lines are drawn that strike the parabola and reflect to the focus.](images/CNX_Calc_Figure_11_05_007.jpg)

Consider a parabolic dish designed to collect signals from a satellite in space. The dish is aimed directly at the satellite, and a receiver is located at the focus of the parabola. Radio waves coming in from the satellite are reflected off the surface of the parabola to the receiver, which collects and decodes the digital signals. This allows a small receiver to gather signals from a wide angle of sky. Flashlights and headlights in a car work on the same principle, but in reverse: the source of the light (that is, the light bulb) is located at the focus and the reflecting surface on the parabolic mirror focuses the beam straight ahead. This allows a small light bulb to illuminate a wide angle of space in front of the flashlight or car.

### Ellipses

An ellipse can also be defined in terms of distances. In the case of an ellipse, there are two foci (plural of focus), and two directrices (plural of directrix). We look at the directrices in more detail later in this section.

> **Definition.** An *ellipse* is the set of all points for which the sum of their distances from two fixed points (the foci) is constant.

![A typical ellipse in which the sum of the distances from any point on the ellipse to the foci is constant.](images/CNX_Calc_Figure_11_05_008.jpg)

A graph of a typical ellipse is shown in Figure 7.47. In this figure the foci are labeled as $F$ and ${F}^{\prime }.$ Both are the same fixed distance from the origin, and this distance is represented by the variable *c*. Therefore the coordinates of $F$ are $(c,0)$ and the coordinates of ${F}^{\prime }$ are $(-c,0).$ The points $P$ and ${P}^{\prime }$ are located at the ends of the *major axis* of the ellipse, and have coordinates $(a,0)$ and $(-a,0),$ respectively. The major axis is always the longest distance across the ellipse, and can be horizontal or vertical. Thus, the length of the major axis in this ellipse is 2*a.* Furthermore, $P$ and ${P}^{\prime }$ are called the vertices of the ellipse. The points $Q$ and ${Q}^{\prime }$ are located at the ends of the *minor axis* of the ellipse, and have coordinates $(0,b)$ and $(0,-b),$ respectively. The minor axis is the shortest distance across the ellipse. The minor axis is perpendicular to the major axis.

According to the definition of the ellipse, we can choose any point on the ellipse and the sum of the distances from this point to the two foci is constant. Suppose we choose the point *P.* Since the coordinates of point *P* are $(a,0),$ the sum of the distances is

$$d(P,F)+d(P,{F}^{\prime })=(a-c)+(a+c)=2a.$$

Therefore the sum of the distances from an arbitrary point *A* with coordinates $(x,y)$ is also equal to 2*a.* Using the distance formula, we get

$$\begin{matrix}d(A,F)+d(A,{F}^{\prime }) & = & 2a\\\sqrt{{(x-c)}^{2}+{y}^{2}}+\sqrt{{(x+c)}^{2}+{y}^{2}} & = & 2a.\end{matrix}$$

Subtract the second radical from both sides and square both sides:

$$\begin{matrix}\sqrt{{(x-c)}^{2}+{y}^{2}} & = & 2a-\sqrt{{(x+c)}^{2}+{y}^{2}}\\{(x-c)}^{2}+{y}^{2} & = & 4{a}^{2}-4a\sqrt{{(x+c)}^{2}+{y}^{2}}+{(x+c)}^{2}+{y}^{2}\\{x}^{2}-2cx+{c}^{2}+{y}^{2} & = & 4{a}^{2}-4a\sqrt{{(x+c)}^{2}+{y}^{2}}+{x}^{2}+2cx+{c}^{2}+{y}^{2}\\-2cx & = & 4{a}^{2}-4a\sqrt{{(x+c)}^{2}+{y}^{2}}+2cx.\end{matrix}$$

Now isolate the radical on the right-hand side and square again:

$$\begin{matrix}-2cx & = & 4{a}^{2}-4a\sqrt{{(x+c)}^{2}+{y}^{2}}+2cx\\4a\sqrt{{(x+c)}^{2}+{y}^{2}} & = & 4{a}^{2}+4cx\\\sqrt{{(x+c)}^{2}+{y}^{2}} & = & a+\frac{cx}{a}\\{(x+c)}^{2}+{y}^{2} & = & {a}^{2}+2cx+\frac{{c}^{2}{x}^{2}}{{a}^{2}}\\{x}^{2}+2cx+{c}^{2}+{y}^{2} & = & {a}^{2}+2cx+\frac{{c}^{2}{x}^{2}}{{a}^{2}}\\{x}^{2}+{c}^{2}+{y}^{2} & = & {a}^{2}+\frac{{c}^{2}{x}^{2}}{{a}^{2}}.\end{matrix}$$

Isolate the variables on the left-hand side of the equation and the constants on the right-hand side:

$$\begin{matrix}\\{x}^{2}-\frac{{c}^{2}{x}^{2}}{{a}^{2}}+{y}^{2} & = & {a}^{2}-{c}^{2}\\\frac{({a}^{2}-{c}^{2}){x}^{2}}{{a}^{2}}+{y}^{2} & = & {a}^{2}-{c}^{2}.\end{matrix}$$

Divide both sides by ${a}^{2}-{c}^{2}.$ This gives the equation

$$\frac{{x}^{2}}{{a}^{2}}+\frac{{y}^{2}}{{a}^{2}-{c}^{2}}=1.$$

If we refer back to Figure 7.47, then the length of each of the two green line segments is equal to *a*. This is true because the sum of the distances from the point *Q* to the foci $F\;\text{and}\;{F}^{\prime }$ is equal to 2*a*, and the lengths of these two line segments are equal. This line segment forms a right triangle with hypotenuse length *a* and leg lengths *b* and *c*. From the Pythagorean theorem, ${c}^{2}={b}^{2}={a}^{2}$ and ${b}^{2}+{a}^{2}={c}^{2}.$ Therefore the equation of the ellipse becomes

$$\frac{{x}^{2}}{{a}^{2}}+\frac{{y}^{2}}{{b}^{2}}=1.$$

Finally, if the center of the ellipse is moved from the origin to a point $(h,k),$ we have the following standard form of an ellipse.

> **Equation of an Ellipse in Standard Form.** Consider the ellipse with center $(h,k),$ a horizontal major axis with length 2*a*, and a vertical minor axis with length 2*b*. Then the equation of this ellipse in standard form is
> $$\frac{{(x-h)}^{2}}{{a}^{2}}+\frac{{(y-k)}^{2}}{{b}^{2}}=1$$
> and the foci are located at $(h\pm c,k),$ where ${c}^{2}={a}^{2}-{b}^{2}.$ The equations of the directrices are $x=h\pm \frac{{a}^{2}}{c}.$
> If the major axis is vertical, then the equation of the ellipse becomes
> $$\frac{{(x-h)}^{2}}{{b}^{2}}+\frac{{(y-k)}^{2}}{{a}^{2}}=1$$
> and the foci are located at $(h,k\pm c),$ where ${c}^{2}={a}^{2}-{b}^{2}.$ The equations of the directrices in this case are $y=k\pm \frac{{a}^{2}}{c}.$

If the major axis is horizontal, then the ellipse is called horizontal, and if the major axis is vertical, then the ellipse is called vertical. The equation of an ellipse is in general form if it is in the form $A{x}^{2}+B{y}^{2}+Cx+Dy+E=0,$ where *A* and *B* are either both positive or both negative. To convert the equation from general to standard form, use the method of completing the square.

**Example 7.20.** *Finding the Standard Form of an Ellipse.* Put the equation $9{x}^{2}+4{y}^{2}-36x+24y+36=0$ into standard form and graph the resulting ellipse.

**Solution.** First subtract 36 from both sides of the equation:

$$9{x}^{2}+4{y}^{2}-36x+24y=-36.$$

Next group the *x* terms together and the *y* terms together, and factor out the common factor:

$$\begin{matrix}(9{x}^{2}-36x)+(4{y}^{2}+24y) & = & -36\\9({x}^{2}-4x)+4({y}^{2}+6y) & = & -36.\end{matrix}$$

We need to determine the constant that, when added inside each set of parentheses, results in a perfect square. In the first set of parentheses, take half the coefficient of *x* and square it. This gives ${(\frac{-4}{2})}^{2}=4.$ In the second set of parentheses, take half the coefficient of *y* and square it. This gives ${(\frac{6}{2})}^{2}=9.$ Add these inside each pair of parentheses. Since the first set of parentheses has a 9 in front, we are actually adding 36 to the left-hand side. Similarly, we are adding 36 to the second set as well. Therefore the equation becomes

$$\begin{matrix}\\9({x}^{2}-4x+4)+4({y}^{2}+6y+9)=-36+36+36\\9({x}^{2}-4x+4)+4({y}^{2}+6y+9)=36.\end{matrix}$$

Now factor both sets of parentheses and divide by 36:

$$\begin{matrix}\\9{(x-2)}^{2}+4{(y+3)}^{2} & = & 36\\\frac{9{(x-2)}^{2}}{36}+\frac{4{(y+3)}^{2}}{36} & = & 1\\\frac{{(x-2)}^{2}}{4}+\frac{{(y+3)}^{2}}{9} & = & 1.\end{matrix}$$

The equation is now in standard form. Comparing this to Section 7.5 gives $h=2,$ $k=-3,$ $a=3,$ and $b=2.$ This is a vertical ellipse with center at $(2,-3),$ major axis 6, and minor axis 4. The graph of this ellipse appears as follows.

![The ellipse in Example 7.20.](images/CNX_Calc_Figure_11_05_009.jpg)

**Checkpoint 7.19.** Put the equation $9{x}^{2}+16{y}^{2}+18x-64y-71=0$ into standard form and graph the resulting ellipse.

**Solution.** $\frac{{(x+1)}^{2}}{16}+\frac{{(y-2)}^{2}}{9}=1$

![An ellipse is drawn with equation 9x2 + 16y2 + 18x – 64y − 71 = 0. It has center at (−1, 2), touches the x axis at (2, 0) and (−4, 0), and touches the y axis near (0, −1) and (0, 5).](images/CNX_Calc_Figure_11_05_010.jpg)

**Hint.** Move the constant over and complete the square.

According to Kepler’s first law of planetary motion, the orbit of a planet around the Sun is an ellipse with the Sun at one of the foci as shown in Figure 7.49(a). Because Earth’s orbit is an ellipse, the distance from the Sun varies throughout the year. A commonly held misconception is that Earth is closer to the Sun in the summer. In fact, in summer for the northern hemisphere, Earth is farther from the Sun than during winter. The difference in season is caused by the tilt of Earth’s axis in the orbital plane. Comets that orbit the Sun, such as Halley’s Comet, also have elliptical orbits, as do moons orbiting the planets and satellites orbiting Earth.

Ellipses also have interesting reflective properties: A light ray emanating from one focus passes through the other focus after mirror reflection in the ellipse. The same thing occurs with a sound wave as well. The National Statuary Hall in the U.S. Capitol in Washington, DC, is a famous room in an elliptical shape as shown in Figure 7.49(b). This hall served as the meeting place for the U.S. House of Representatives for almost fifty years. The location of the two foci of this semi-elliptical room are clearly identified by marks on the floor, and even if the room is full of visitors, when two people stand on these spots and speak to each other, they can hear each other much more clearly than they can hear someone standing close by. Legend has it that John Quincy Adams had his desk located on one of the foci and was able to eavesdrop on everyone else in the House without ever needing to stand. Although this makes a good story, it is unlikely to be true, because the original ceiling produced so many echoes that the entire room had to be hung with carpets to dampen the noise. The ceiling was rebuilt in 1902 and only then did the now-famous whispering effect emerge. Another famous whispering gallery—the site of many marriage proposals—is in Grand Central Station in New York City.

![(a) Earth’s orbit around the Sun is an ellipse with the Sun at one focus. (b) Statuary Hall in the U.S. Capitol is a whispering gallery with an elliptical cross section.](images/CNX_Calc_Figure_11_05_011.jpg)

### Hyperbolas

A hyperbola can also be defined in terms of distances. In the case of a hyperbola, there are two foci and two directrices. Hyperbolas also have two asymptotes.

> **Definition.** A hyperbola is the set of all points where the difference between their distances from two fixed points (the foci) is constant.

A graph of a typical hyperbola appears as follows.

![A typical hyperbola in which the difference of the distances from any point on the ellipse to the foci is constant. The transverse axis is also called the major axis, and the conjugate axis is also called the minor axis.](images/CNX_Calc_Figure_11_05_012.jpg)

The derivation of the equation of a hyperbola in standard form is virtually identical to that of an ellipse. One slight hitch lies in the definition: The difference between two numbers is always positive. Let *P* be a point on the hyperbola with coordinates $(x,y).$ Then the definition of the hyperbola gives $|d(P,{F}_{1})-d(P,{F}_{2})|=\text{constant}.$ To simplify the derivation, assume that *P* is on the right branch of the hyperbola, so the absolute value bars drop. If it is on the left branch, then the subtraction is reversed. The vertex of the right branch has coordinates $(a,0),$ so

$$d(P,{F}_{1})-d(P,{F}_{2})=(c+a)-(c-a)=2a.$$

This equation is therefore true for any point on the hyperbola. Returning to the coordinates $(x,y)$ for *P*:

$$\begin{matrix}d(P,{F}_{1})-d(P,{F}_{2}) & = & 2a\\\sqrt{{(x+c)}^{2}+{y}^{2}}-\sqrt{{(x-c)}^{2}+{y}^{2}} & = & 2a.\end{matrix}$$

Add the second radical from both sides and square both sides:

$$\begin{matrix}\sqrt{{(x-c)}^{2}+{y}^{2}} & = & 2a+\sqrt{{(x+c)}^{2}+{y}^{2}}\\{(x-c)}^{2}+{y}^{2} & = & 4{a}^{2}+4a\sqrt{{(x+c)}^{2}+{y}^{2}}+{(x+c)}^{2}+{y}^{2}\\{x}^{2}-2cx+{c}^{2}+{y}^{2} & = & 4{a}^{2}+4a\sqrt{{(x+c)}^{2}+{y}^{2}}+{x}^{2}+2cx+{c}^{2}+{y}^{2}\\-2cx & = & 4{a}^{2}+4a\sqrt{{(x+c)}^{2}+{y}^{2}}+2cx.\end{matrix}$$

Now isolate the radical on the right-hand side and square again:

$$\begin{matrix}-2cx & = & 4{a}^{2}+4a\sqrt{{(x+c)}^{2}+{y}^{2}}+2cx\\4a\sqrt{{(x+c)}^{2}+{y}^{2}} & = & -4{a}^{2}-4cx\\\sqrt{{(x+c)}^{2}+{y}^{2}} & = & -a-\frac{cx}{a}\\{(x+c)}^{2}+{y}^{2} & = & {a}^{2}+2cx+\frac{{c}^{2}{x}^{2}}{{a}^{2}}\\{x}^{2}+2cx+{c}^{2}+{y}^{2} & = & {a}^{2}+2cx+\frac{{c}^{2}{x}^{2}}{{a}^{2}}\\{x}^{2}+{c}^{2}+{y}^{2} & = & {a}^{2}+\frac{{c}^{2}{x}^{2}}{{a}^{2}}.\end{matrix}$$

Isolate the variables on the left-hand side of the equation and the constants on the right-hand side:

$$\begin{matrix}\\{x}^{2}-\frac{{c}^{2}{x}^{2}}{{a}^{2}}+{y}^{2} & = & {a}^{2}-{c}^{2}\\\frac{({a}^{2}-{c}^{2}){x}^{2}}{{a}^{2}}+{y}^{2} & = & {a}^{2}-{c}^{2}.\end{matrix}$$

Finally, divide both sides by ${a}^{2}-{c}^{2}.$ This gives the equation

$$\frac{{x}^{2}}{{a}^{2}}+\frac{{y}^{2}}{{a}^{2}-{c}^{2}}=1.$$

We now define *b* so that ${b}^{2}={c}^{2}-{a}^{2}.$ This is possible because $c>a.$ Therefore the equation of the hyperbola becomes

$$\frac{{x}^{2}}{{a}^{2}}-\frac{{y}^{2}}{{b}^{2}}=1.$$

Finally, if the center of the hyperbola is moved from the origin to the point $(h,k),$ we have the following standard form of a hyperbola.

> **Equation of a Hyperbola in Standard Form.** Consider the hyperbola with center $(h,k),$ a horizontal major axis, and a vertical minor axis. Then the equation of this hyperbola is
> $$\frac{{(x-h)}^{2}}{{a}^{2}}-\frac{{(y-k)}^{2}}{{b}^{2}}=1$$
> and the foci are located at $(h\pm c,k),$ where ${c}^{2}={a}^{2}+{b}^{2}.$ The equations of the asymptotes are given by $y=k\pm \frac{b}{a}(x-h).$ The equations of the directrices are
> $$x=h\pm \frac{{a}^{2}}{\sqrt{{a}^{2}+{b}^{2}}}=h\pm \frac{{a}^{2}}{c}.$$
> If the major axis is vertical, then the equation of the hyperbola becomes
> $$\frac{{(y-k)}^{2}}{{a}^{2}}-\frac{{(x-h)}^{2}}{{b}^{2}}=1$$
> and the foci are located at $(h,k\pm c),$ where ${c}^{2}={a}^{2}+{b}^{2}.$ The equations of the asymptotes are given by $y=k\pm \frac{a}{b}(x-h).$ The equations of the directrices are
> $$y=k\pm \frac{{a}^{2}}{\sqrt{{a}^{2}+{b}^{2}}}=k\pm \frac{{a}^{2}}{c}.$$

If the major axis (transverse axis) is horizontal, then the hyperbola is called horizontal, and if the major axis is vertical then the hyperbola is called vertical. The equation of a hyperbola is in general form if it is in the form $A{x}^{2}+B{y}^{2}+Cx+Dy+E=0,$ where *A* and *B* have opposite signs. In order to convert the equation from general to standard form, use the method of completing the square.

**Example 7.21.** *Finding the Standard Form of a Hyperbola.* Put the equation $9{x}^{2}-16{y}^{2}+36x+32y-124=0$ into standard form and graph the resulting hyperbola. What are the equations of the asymptotes?

**Solution.** First add 124 to both sides of the equation:

$$9{x}^{2}-16{y}^{2}+36x+32y=124.$$

Next group the *x* terms together and the *y* terms together, then factor out the common factors:

$$\begin{matrix}(9{x}^{2}+36x)-(16{y}^{2}-32y) & = & 124\\9({x}^{2}+4x)-16({y}^{2}-2y) & = & 124.\end{matrix}$$

We need to determine the constant that, when added inside each set of parentheses, results in a perfect square. In the first set of parentheses, take half the coefficient of *x* and square it. This gives ${(\frac{4}{2})}^{2}=4.$ In the second set of parentheses, take half the coefficient of *y* and square it. This gives ${(\frac{-2}{2})}^{2}=1.$ Add these inside each pair of parentheses. Since the first set of parentheses has a 9 in front, we are actually adding 36 to the left-hand side. Similarly, we are subtracting 16 from the second set of parentheses. Therefore the equation becomes

$$\begin{matrix}\\9({x}^{2}+4x+4)-16({y}^{2}-2y+1)=124+36-16\\9({x}^{2}+4x+4)-16({y}^{2}-2y+1)=144.\end{matrix}$$

Next factor both sets of parentheses and divide by 144:

$$\begin{matrix}\\9{(x+2)}^{2}-16{(y-1)}^{2} & = & 144\\\frac{9{(x+2)}^{2}}{144}-\frac{16{(y-1)}^{2}}{144} & = & 1\\\frac{{(x+2)}^{2}}{16}-\frac{{(y-1)}^{2}}{9} & = & 1.\end{matrix}$$

The equation is now in standard form. Comparing this to Section 7.5 gives $h=-2,$ $k=1,$ $a=4,$ and $b=3.$ This is a horizontal hyperbola with center at $(-2,1)$ and asymptotes given by the equations $y=1\pm \frac{3}{4}(x+2).$ The graph of this hyperbola appears in the following figure.

![Graph of the hyperbola in Example 7.21.](images/CNX_Calc_Figure_11_05_013.jpg)

**Checkpoint 7.20.** Put the equation $4{y}^{2}-9{x}^{2}+16y+18x-29=0$ into standard form and graph the resulting hyperbola. What are the equations of the asymptotes?

**Solution.** $\frac{{(y+2)}^{2}}{9}-\frac{{(x-1)}^{2}}{4}=1.$ This is a vertical hyperbola. Asymptotes $y=-2\pm \frac{3}{2}(x-1).$

![A hyperbola is drawn with equation 4y2 – 9x2 + 16x + 18y – 29 = 0. It has center at (1, −2), and the hyperbolas are open to the top and bottom.](images/CNX_Calc_Figure_11_05_014.jpg)

**Hint.** Move the constant over and complete the square. Check which direction the hyperbola opens.

Hyperbolas also have interesting reflective properties. A ray directed toward one focus of a hyperbola is reflected by a hyperbolic mirror toward the other focus. This concept is illustrated in the following figure.

![A hyperbolic mirror used to collect light from distant stars.](images/CNX_Calc_Figure_11_05_015.jpg)

This property of the hyperbola has important applications. It is used in radio direction finding (since the difference in signals from two towers is constant along hyperbolas), and in the construction of mirrors inside telescopes (to reflect light coming from the parabolic mirror to the eyepiece). Another interesting fact about hyperbolas is that for a comet entering the solar system, if the speed is great enough to escape the Sun’s gravitational pull, then the path that the comet takes as it passes through the solar system is hyperbolic.

### Eccentricity and Directrix

An alternative way to describe a conic section involves the directrices, the foci, and a new property called eccentricity. We will see that the value of the eccentricity of a conic section can uniquely define that conic.

> **Definition.** The *eccentricity* *e* of a conic section is defined to be the distance from any point on the conic section to its focus, divided by the perpendicular distance from that point to the nearest directrix. This value is constant for any conic section, and can define the conic section as well:
> 1. If $e=1,$ the conic is a parabola.
> 2. If $e<1,$ it is an ellipse.
> 3. If $e>1,$ it is a hyperbola.
> The eccentricity of a circle is zero. The directrix of a conic section is the line that, together with the point known as the focus, serves to define a conic section. Hyperbolas and noncircular ellipses have two foci and two associated directrices. Parabolas have one focus and one directrix.

The three conic sections with their directrices appear in the following figure.

![The three conic sections with their foci and directrices.](images/CNX_Calc_Figure_11_05_016.jpg)

Recall from the definition of a parabola that the distance from any point on the parabola to the focus is equal to the distance from that same point to the directrix. Therefore, by definition, the eccentricity of a parabola must be 1. The equations of the directrices of a horizontal ellipse are $x=\pm \frac{{a}^{2}}{c}.$ The right vertex of the ellipse is located at $(a,0)$ and the right focus is $(c,0).$ Therefore the distance from the vertex to the focus is $a-c$ and the distance from the vertex to the right directrix is $\frac{{a}^{2}}{c}-a.$ This gives the eccentricity as

$$e=\frac{a-c}{\frac{{a}^{2}}{c}-a}=\frac{c(a-c)}{{a}^{2}-ac}=\frac{c(a-c)}{a(a-c)}=\frac{c}{a}.$$

Since $c<a,$ this step proves that the eccentricity of an ellipse is less than 1. The directrices of a horizontal hyperbola are also located at $x=\pm \frac{{a}^{2}}{c},$ and a similar calculation shows that the eccentricity of a hyperbola is also $e=\frac{c}{a}.$ However in this case we have $c>a,$ so the eccentricity of a hyperbola is greater than 1.

**Example 7.22.** *Determining Eccentricity of a Conic Section.* Determine the eccentricity of the ellipse described by the equation

$$\frac{{(x-3)}^{2}}{16}+\frac{{(y+2)}^{2}}{25}=1.$$

**Solution.** From the equation we see that $a=5$ and $b=4.$ The value of *c* can be calculated using the equation ${a}^{2}={b}^{2}+{c}^{2}$ for an ellipse. Substituting the values of *a* and *b* and solving for *c* gives $c=3.$ Therefore the eccentricity of the ellipse is $e=\frac{c}{a}=\frac{3}{5}=0.6.$

**Checkpoint 7.21.** Determine the eccentricity of the hyperbola described by the equation

$$\frac{{(y-3)}^{2}}{49}-\frac{{(x+2)}^{2}}{25}=1.$$

**Solution.** $e=\frac{c}{a}=\frac{\sqrt{74}}{7}\approx 1.229$

**Hint.** First find the values of *a* and *b*, then determine *c* using the equation ${c}^{2}={a}^{2}+{b}^{2}.$

### Polar Equations of Conic Sections

Sometimes it is useful to write or identify the equation of a conic section in polar form. To do this, we need the concept of the focal parameter. The *focal parameter* of a conic section *p* is defined as the distance from a focus to the nearest directrix. The following table gives the focal parameters for the different types of conics, where *a* is the length of the semi-major axis (i.e., half the length of the major axis), *c* is the distance from the origin to the focus, and *e* is the eccentricity. In the case of a parabola, *a* represents the distance from the vertex to the focus.

|  | *e* | *p* |
|---|---|---|
|  | $0<e<1$ | $\frac{{a}^{2}-{c}^{2}}{c}=\frac{a(1-{e}^{2})}{e}$ |
|  | $e=1$ | $2a$ |
|  | $e>1$ | $\frac{{c}^{2}-{a}^{2}}{c}=\frac{a({e}^{2}-1)}{e}$ |

Using the definitions of the focal parameter and eccentricity of the conic section, we can derive an equation for any conic section in polar coordinates. In particular, we assume that one of the foci of a given conic section lies at the pole. Then using the definition of the various conic sections in terms of distances, it is possible to prove the following theorem.

> **Polar Equation of Conic Sections.** The polar equation of a conic section with focal parameter *p* is given by
> $$r=\frac{ep}{1\pm e\;\cos  \;theta}\;\text{or}\;r=\frac{ep}{1\pm e\;\sin  \;theta}.$$

In the equation on the left, the major axis of the conic section is horizontal, and in the equation on the right, the major axis is vertical. To work with a conic section written in polar form, first make the constant term in the denominator equal to 1. This can be done by dividing both the numerator and the denominator of the fraction by the constant that appears in front of the plus or minus in the denominator. Then the coefficient of the sine or cosine in the denominator is the eccentricity. This value identifies the conic. If cosine appears in the denominator, then the conic is horizontal. If sine appears, then the conic is vertical. If both appear then the axes are rotated. The center of the conic is not necessarily at the origin. The center is at the origin only if the conic is a circle (i.e., $e=0).$

**Example 7.23.** *Graphing a Conic Section in Polar Coordinates.* Identify and create a graph of the conic section described by the equation

$$r=\frac{3}{1+2\;\cos  \;theta}.$$

**Solution.** The constant term in the denominator is 1, so the eccentricity of the conic is 2. This is a hyperbola. The focal parameter *p* can be calculated by using the equation $ep=3.$ Since $e=2,$ this gives $p=\frac{3}{2}.$ The cosine function appears in the denominator, so the hyperbola is horizontal. Pick a few values for $theta$ and create a table of values. Then we can graph the hyperbola (Figure 7.54).

| $theta$ | $r$ | $theta$ | $r$ |
|---|---|---|---|
|  |  | $pi$ |  |
| $\frac{pi}{4}$ | $\frac{3}{1+\sqrt{2}}\approx 1.2426$ | $\frac{5pi}{4}$ | $\frac{3}{1-\sqrt{2}}\approx -7.2426$ |
| $\frac{pi}{2}$ |  | $\frac{3pi}{2}$ |  |
| $\frac{3pi}{4}$ | $\frac{3}{1-\sqrt{2}}\approx -7.2426$ | $\frac{7pi}{4}$ | $\frac{3}{1+\sqrt{2}}\approx 1.2426$ |

![Graph of the hyperbola described in Example 7.23.](images/CNX_Calc_Figure_11_05_017.jpg)

**Checkpoint 7.22.** Identify and create a graph of the conic section described by the equation

$$r=\frac{4}{1-0.8\;\sin  \;theta}.$$

**Solution.** Here $e=0.8$ and $p=5.$ This conic section is an ellipse.

![Graph of an ellipse with equation r = 4/(1 – 0.8 sinθ), center near (0, 11), major axis roughly 22, and minor axis roughly 12.](images/CNX_Calc_Figure_11_05_018.jpg)

**Hint.** First find the values of *e* and *p*, and then create a table of values.

### General Equations of Degree Two

A general equation of degree two can be written in the form

$$A{x}^{2}+Bxy+C{y}^{2}+Dx+Ey+F=0.$$

The graph of an equation of this form is a conic section. If $B\ne 0$ then the coordinate axes are rotated. To identify the conic section, we use the *discriminant* of the conic section $4AC-{B}^{2}.$ One of the following cases must be true:

1. $4AC-{B}^{2}>0.$ If so, the graph is an ellipse.
2. $4AC-{B}^{2}=0.$ If so, the graph is a parabola.
3. $4AC-{B}^{2}<0.$ If so, the graph is a hyperbola.

The simplest example of a second-degree equation involving a cross term is $xy=1.$ This equation can be solved for *y* to obtain $y=\frac{1}{x}.$ The graph of this function is called a *rectangular hyperbola* as shown.

![Graph of the equation $xy=1;$ The red lines indicate the rotated axes.](images/CNX_Calc_Figure_11_05_019.jpg)

The asymptotes of this hyperbola are the *x* and *y* coordinate axes. To determine the angle $theta$ of rotation of the conic section, we use the formula $\cot  \;2theta=\frac{A-C}{B}.$ In this case $A=C=0$ and $B=1,$ so $\cot  \;2theta=(0-0)\text{/}1=0$ and $theta=45^\circ .$ The method for graphing a conic section with rotated axes involves determining the coefficients of the conic in the rotated coordinate system. The new coefficients are labeled ${A}^{\prime },{B}^{\prime },{C}^{\prime },{D}^{\prime },{E}^{\prime },\;\text{and}\;{F}^{\prime },$ and are given by the formulas

$$\begin{matrix}{A}^{\prime } & = & A\;{\cos  }^{2}theta+B\;\cos  \;theta\;\sin  \;theta+C\;{\sin  }^{2}theta\\{B}^{\prime } & = & 0\\{C}^{\prime } & = & A\;{\sin  }^{2}theta-B\;\sin  \;theta\;\cos  \;theta+C\;{\cos  }^{2}theta\\{D}^{\prime } & = & D\;\cos  \;theta+E\;\sin  \;theta\\{E}^{\prime } & = & -D\;\sin  \;theta+E\;\cos  \;theta\\{F}^{\prime } & = & F.\end{matrix}$$

The procedure for graphing a rotated conic is the following:

1. Identify the conic section using the discriminant $4AC-{B}^{2}.$
2. Determine $theta$ using the formula $\cot  \;2theta=\frac{A-C}{B}.$
3. Calculate ${A}^{\prime },{B}^{\prime },{C}^{\prime },{D}^{\prime },{E}^{\prime },\;\text{and}\;{F}^{\prime }.$
4. Rewrite the original equation using ${A}^{\prime },{B}^{\prime },{C}^{\prime },{D}^{\prime },{E}^{\prime },\;\text{and}\;{F}^{\prime }.$
5. Draw a graph using the rotated equation.

**Example 7.24.** *Identifying a Rotated Conic.* Identify the conic and calculate the angle of rotation of axes for the curve described by the equation

$$13{x}^{2}-6\sqrt{3}xy+7{y}^{2}-256=0.$$

**Solution.** In this equation, $A=13,B=-6\sqrt{3},C=7,D=0,E=0,$ and $F=-256.$ The discriminant of this equation is $4AC-{B}^{2}=4(13)(7)-{(-6\sqrt{3})}^{2}=364-108=256.$ Therefore this conic is an ellipse. To calculate the angle of rotation of the axes, use $\cot  \;2theta=\frac{A-C}{B}.$ This gives

$$\begin{matrix}\cot  \;2theta & =\frac{A-C}{B}\\ & =\frac{13-7}{-6\sqrt{3}}\\ & =-\frac{\sqrt{3}}{3}.\end{matrix}$$

Therefore $2theta={120}^{\text{o}}$ and $theta={60}^{\text{o}},$ which is the angle of the rotation of the axes.

To determine the rotated coefficients, use the formulas given above:

$$\begin{matrix}{A}^{\prime } & = & A\;{\cos  }^{2}theta+B\;\cos  \;theta\;\sin  \;theta+C\;{\sin  }^{2}theta\\ & = & 13{\cos  }^{2}60+(-6\sqrt{3})\;\cos  \;60\;\sin  \;60+7{\sin  }^{2}60\\ & = & 13{(\frac{1}{2})}^{2}-6\sqrt{3}(\frac{1}{2})(\frac{\sqrt{3}}{2})+7{(\frac{\sqrt{3}}{2})}^{2}\\ & = & 4,\\{B}^{\prime } & = & 0,\\{C}^{\prime } & = & A\;{\sin  }^{2}theta-B\;\sin  \;theta\;\cos  \;theta+C\;{\cos  }^{2}theta\\ & = & 13{\sin  }^{2}60+(-6\sqrt{3})\;\sin  \;60\;\cos  \;60=7{\cos  }^{2}60\\ & = & {(\frac{\sqrt{3}}{2})}^{2}+6\sqrt{3}(\frac{\sqrt{3}}{2})(\frac{1}{2})+7{(\frac{1}{2})}^{2}\\ & = & 16,\\{D}^{\prime } & = & D\;\cos  \;theta+E\;\sin  \;theta\\ & = & (0)\;\cos  \;60+(0)\;\sin  \;60\\ & = & 0,\\{E}^{\prime } & = & -D\;\sin  \;theta+E\;\cos  \;theta\\ & = & -(0)\;\sin  \;60+(0)\;\cos  \;60\\ & = & 0,\\{F}^{\prime } & = & F\\ & = & -256.\end{matrix}$$

The equation of the conic in the rotated coordinate system becomes

$$\begin{matrix}\\4{({x}^{\prime })}^{2}+16{({y}^{\prime })}^{2} & = & 256\\\frac{{({x}^{\prime })}^{2}}{64}+\frac{{({y}^{\prime })}^{2}}{16} & = & 1.\end{matrix}$$

A graph of this conic section appears as follows.

![Graph of the ellipse described by the equation $13{x}^{2}-6\sqrt{3}xy+7{y}^{2}-256=0.$ The axes are rotated $60^\circ .$ The red dashed lines indicate the rotated axes.](images/CNX_Calc_Figure_11_05_020.jpg)

**Checkpoint 7.23.** Identify the conic and calculate the angle of rotation of axes for the curve described by the equation

$$3{x}^{2}+5xy-2{y}^{2}-125=0.$$

**Solution.** The conic is a hyperbola and the angle of rotation of the axes is $theta=22.5^\circ .$

**Hint.** Follow steps 1 and 2 of the five-step method outlined above.

### Key Concepts

- The equation of a vertical parabola in standard form with given focus and directrix is $y=\frac{1}{4p}{(x-h)}^{2}+k$ where *p* is the distance from the vertex to the focus and $(h,k)$ are the coordinates of the vertex.
- The equation of a horizontal ellipse in standard form is $\frac{{(x-h)}^{2}}{{a}^{2}}+\frac{{(y-k)}^{2}}{{b}^{2}}=1$ where the center has coordinates $(h,k),$ the major axis has length 2*a,* the minor axis has length 2*b*, and the coordinates of the foci are $(h\pm c,k),$ where ${c}^{2}={a}^{2}-{b}^{2}.$
- The equation of a horizontal hyperbola in standard form is $\frac{{(x-h)}^{2}}{{a}^{2}}-\frac{{(y-k)}^{2}}{{b}^{2}}=1$ where the center has coordinates $(h,k),$ the vertices are located at $(h\pm a,k),$ and the coordinates of the foci are $(h\pm c,k),$ where ${c}^{2}={a}^{2}+{b}^{2}.$
- The eccentricity of an ellipse is less than 1, the eccentricity of a parabola is equal to 1, and the eccentricity of a hyperbola is greater than 1. The eccentricity of a circle is 0.
- The polar equation of a conic section with eccentricity *e* is $r=\frac{ep}{1\pm e\;\cos  \;theta}$ or $r=\frac{ep}{1\pm e\;\sin  \;theta},$ where *p* represents the focal parameter.
- To identify a conic generated by the equation $A{x}^{2}+Bxy+C{y}^{2}+Dx+Ey+F=0,$ first calculate the discriminant $D=4AC-{B}^{2}.$ If $D>0$ then the conic is an ellipse, if $D=0$ then the conic is a parabola, and if $D<0$ then the conic is a hyperbola.

### Exercises

For the following exercises, determine the equation of the parabola using the information given.

**1.** Focus $(4,0)$ and directrix $x=-4$

**Solution.** ${y}^{2}=16x$

**2.** Focus $(0,-3)$ and directrix $y=3$

**3.** Focus $(0,0.5)$ and directrix $y=-0.5$

**Solution.** ${x}^{2}=2y$

**4.** Focus $(2,\;3)$ and directrix $x=-2$

**5.** Focus $(0,2)$ and directrix $y=4$

**Solution.** ${x}^{2}=-4(y-3)$

**6.** Focus $(-1,4)$ and directrix $x=5$

**7.** Focus $(-3,5)$ and directrix $y=1$

**Solution.** ${(x+3)}^{2}=8(y-3)$

**8.** Focus $(\frac{5}{2},-4)$ and directrix $x=\frac{7}{2}$

For the following exercises, determine the equation of the ellipse using the information given.

**9.** Endpoints of major axis at $(4,0),(-4,0)$ and foci located at $(2,0),(-2,0)$

**Solution.** $\frac{{x}^{2}}{16}+\frac{{y}^{2}}{12}=1$

**10.** Endpoints of major axis at $(0,5),(0,-5)$ and foci located at $(0,3),(0,-3)$

**11.** Endpoints of minor axis at $(0,2),(0,-2)$ and foci located at $(3,0),(-3,0)$

**Solution.** $\frac{{x}^{2}}{13}+\frac{{y}^{2}}{4}=1$

**12.** Endpoints of major axis at $(-3,3),(7,3)$ and foci located at $(-2,3),(6,3)$

**13.** Endpoints of major axis at $(-3,5),(-3,-3)$ and foci located at $(-3,3),(-3,-1)$

**Solution.** $\frac{{(y-1)}^{2}}{16}+\frac{{(x+3)}^{2}}{12}=1$

**14.** Endpoints of minor axis at $(0,0),(0,4)$ and foci located at $(5,2),(-5,2)$

**15.** Foci located at $(2,0),\;(-2,0)$ and eccentricity of $\frac{1}{2}$

**Solution.** $\frac{{x}^{2}}{16}+\frac{{y}^{2}}{12}=1$

**16.** Foci located at $(0,-3),\;(0,3)$ and eccentricity of $\frac{3}{4}$

For the following exercises, determine the equation of the hyperbola using the information given.

**17.** Vertices located at $(5,0),(-5,0)$ and foci located at $(6,0),(-6,0)$

**Solution.** $\frac{{x}^{2}}{25}-\frac{{y}^{2}}{11}=1$

**18.** Vertices located at $(0,2),(0,-2)$ and foci located at $(0,3),(0,-3)$

**19.** Endpoints of the conjugate axis located at $(0,3),(0,-3)$ and foci located $(4,0),(-4,0)$

**Solution.** $\frac{{x}^{2}}{7}-\frac{{y}^{2}}{9}=1$

**20.** Vertices located at $(0,1),(6,1)$ and focus located at $(8,1)$

**21.** Vertices located at $(-2,0),(-2,-4)$ and focus located at $(-2,-8)$

**Solution.** $\frac{{(y+2)}^{2}}{4}-\frac{{(x+2)}^{2}}{32}=1$

**22.** Endpoints of the conjugate axis located at $(3,2),(3,4)$ and focus located at $(3,7)$

**23.** Foci located at $(-6,0),(6,0)$ and eccentricity of 3

**Solution.** $\frac{{x}^{2}}{4}-\frac{{y}^{2}}{32}=1$

**24.** Foci located at $(0,10)$ and $(0,-10)$ and eccentricity of 2.5

For the following exercises, consider the following polar equations of conics. Determine the eccentricity and identify the conic.

**25.** $r=\frac{-1}{1+\cos  \;theta}$

**Solution.** $e=1,$ parabola

**26.** $r=\frac{8}{2-\sin  \;theta}$

**27.** $r=\frac{5}{2+\sin  \;theta}$

**Solution.** $e=\frac{1}{2},$ ellipse

**28.** $r=\frac{5}{-1+2\;\sin  \;theta}$

**29.** $r=\frac{3}{2-6\;\sin  \;theta}$

**Solution.** $e=3,$ hyperbola

**30.** $r=\frac{3}{-4+3\;\sin  \;theta}$

For the following exercises, find a polar equation of the conic with focus at the origin and eccentricity and directrix as given.

**31.** $\text{Directrix:}\;x=4;e=\frac{1}{5}$

**Solution.** $r=\frac{4}{5+\cos  \;theta}$

**32.** $\text{Directrix:}\;x=-4;e=5$

**33.** $\text{Directrix: y}=2;e=2$

**Solution.** $r=\frac{4}{1+2\;\sin  \;theta}$

**34.** $\text{Directrix: y}=-2;e=\frac{1}{2}$

For the following exercises, sketch the graph of each conic.

**35.** $r=\frac{1}{1+\sin  \;theta}$

**Solution.**

![Graph of a parabola open down with center at the origin.](images/CNX_Calc_Figure_11_05_201.jpg)

**36.** $r=\frac{1}{1-\cos  \;theta}$

**37.** $r=\frac{4}{1+\cos  \;theta}$

**Solution.**

![Graph of a parabola open to the left with center near the origin.](images/CNX_Calc_Figure_11_05_203.jpg)

**38.** $r=\frac{10}{5+4\;\sin  \;theta}$

**39.** $r=\frac{15}{3-2\;\cos  \;theta}$

**Solution.**

![Graph of an ellipse with center near (8, 0), major axis horizontal and roughly 18, and minor axis slightly more than 12.](images/CNX_Calc_Figure_11_05_205.jpg)

**40.** $r=\frac{32}{3+5\;\sin  \;theta}$

**41.** $r(2+\sin  \;theta)=4$

**Solution.**

![Graph of an circle with center near (0, −1.5) and radius near 2.5.](images/CNX_Calc_Figure_11_05_207.jpg)

**42.** $r=\frac{3}{2+6\;\sin  \;theta}$

**43.** $r=\frac{3}{-4+2\;\sin  \;theta}$

**Solution.**

![Graph of a circle with center (0, −0.5) and radius 1.](images/CNX_Calc_Figure_11_05_209.jpg)

**44.** $\begin{matrix}\frac{{x}^{2}}{9}+\frac{{y}^{2}}{4}=1\\\end{matrix}$

**45.** $\frac{{x}^{2}}{4}+\frac{{y}^{2}}{16}=1$

**Solution.**

![Graph of an ellipse with center the origin and with major axis vertical and of length 8 and minor axis of length 4.](images/CNX_Calc_Figure_11_05_211.jpg)

**46.** $4{x}^{2}+9{y}^{2}=36$

**47.** $25{x}^{2}-4{y}^{2}=100$

**Solution.**

![Graph of a hyperbola with center the origin and with the two halves open to the left and right. The vertices are on the x axis at ±2.](images/CNX_Calc_Figure_11_05_213.jpg)

**48.** $\frac{{x}^{2}}{16}-\frac{{y}^{2}}{9}=1$

**49.** ${x}^{2}=12y$

**Solution.**

![Graph of a parabola with vertex the origin and open up.](images/CNX_Calc_Figure_11_05_215.jpg)

**50.** ${y}^{2}=20x$

**51.** $12x=5{y}^{2}$

**Solution.**

![Graph of a parabola with vertex the origin and open to the right.](images/CNX_Calc_Figure_11_05_217.jpg)

For the following equations, determine which of the conic sections is described.

**52.** $xy=4$

**53.** ${x}^{2}+4xy-2{y}^{2}-6=0$

**Solution.** Hyperbola

**54.** ${x}^{2}+2\sqrt{3}xy+3{y}^{2}-6=0$

**55.** ${x}^{2}-xy+{y}^{2}-2=0$

**Solution.** Ellipse

**56.** $34{x}^{2}-24xy+41{y}^{2}-25=0$

**57.** $52{x}^{2}-72xy+73{y}^{2}+40x+30y-75=0$

**Solution.** Ellipse

**58.** The mirror in an automobile headlight has a parabolic cross section, with the lightbulb at the focus. On a schematic, the equation of the parabola is given as ${x}^{2}=4y.$ At what coordinates should you place the lightbulb?

**59.** A satellite dish is shaped like a paraboloid of revolution. The receiver is to be located at the focus. If the dish is 12 feet across at its opening and 4 feet deep at its center, where should the receiver be placed?

**Solution.** At the point 2.25 feet above the vertex.

**60.** Consider the satellite dish of the preceding problem. If the dish is 8 feet across at the opening and 2 feet deep, where should we place the receiver?

**61.** A searchlight is shaped like a paraboloid of revolution. A light source is located 1 foot from the base along the axis of symmetry. If the opening of the searchlight is 3 feet across, find the depth.

**Solution.** 0.5625 feet

**62.** Whispering galleries are rooms designed with elliptical ceilings. A person standing at one focus can whisper and be heard by a person standing at the other focus because all the sound waves that reach the ceiling are reflected to the other person. If a whispering gallery has a length of 120 feet and the foci are located 30 feet from the center, find the height of the ceiling at the center.

**63.** A person is standing 8 feet from the nearest wall in a whispering gallery. If that person is at one focus and the other focus is 80 feet away, what is the length and the height at the center of the gallery?

**Solution.** Length is 96 feet and height is approximately 26.53 feet.

For the following exercises, determine the polar equation form of the orbit given the length of the major axis and eccentricity for the orbits of the comets or planets. Distance is given in astronomical units (AU).

**64.** Halley’s Comet: length of major axis = 35.88, eccentricity = 0.967

**65.** Hale-Bopp Comet: length of major axis = 525.91, eccentricity = 0.995

**Solution.** $r=\frac{2.616}{1+0.995\;\cos  \;theta}$

**66.** Mars: length of major axis = 3.049, eccentricity = 0.0934

**67.** Jupiter: length of major axis = 10.408, eccentricity = 0.0484

**Solution.** $r=\frac{5.192}{1+0.0484\;\cos  \;theta}$

### Chapter Review Exercises

*True or False?* Justify your answer with a proof or a counterexample.

**1.** The rectangular coordinates of the point $(4,\frac{5pi}{6})$ are $(2\sqrt{3},-2).$

**2.** The equations $x=\cosh  (3t),$ $y=2\;\sinh  (3t)$ represent a hyperbola.

**Solution.** True.

**3.** The arc length of the spiral given by $r=\frac{theta}{2}$ for $0\le theta\le 3pi$ is $\frac{9}{4}{pi}^{3}.$

**4.** Given $x=f(t)$ and $y=g(t),$ if $\frac{dx}{dy}=\frac{dy}{dx},$ then $f(t)=g(t)+\text{C,}$ where C is a constant.

**Solution.** False. Imagine $y=t+1,$ $x=-t+1.$

For the following exercises, sketch the parametric curve and eliminate the parameter to find the Cartesian equation of the curve.

**5.** $x=1+t,$ $y={t}^{2}-1,$ $-1\le t\le 1$

**6.** $x={e}^{t},$ $y=1-{e}^{3t},$ $0\le t\le 1$

**Solution.**

![Graph of a curve starting at (1, 0) and decreasing into the fourth quadrant.](images/CNX_Calc_Figure_11_05_219.jpg)

$y=1-{x}^{3}$

**7.** $x=\sin  \;theta,$ $y=1-\csc  \;theta,$ $0\le theta\le 2pi$

**8.** $x=4\;\cos  \;varphi,$ $y=1-\sin  \;varphi,$ $0\le varphi\le 2pi$

**Solution.**

![Graph of an ellipse with center (0, 1), major axis horizontal and of length 8, and minor axis of length 2.](images/CNX_Calc_Figure_11_05_221.jpg)

$\frac{{x}^{2}}{16}+{(y-1)}^{2}=1$

For the following exercises, sketch the polar curve and determine what type of symmetry exists, if any.

**9.** $r=4\;\sin  (\frac{theta}{3})$

**10.** $r=5\;\cos  (5theta)$

**Solution.**

![Graph of a five-petaled rose with initial petal at θ = 0.](images/CNX_Calc_Figure_11_05_223.jpg)

Symmetric about polar axis

For the following exercises, find the polar equation for the curve given as a Cartesian equation.

**11.** $x+y=5$

**12.** ${y}^{2}=4+{x}^{2}$

**Solution.** ${r}^{2}=\frac{4}{{\sin  }^{2}theta-{\cos  }^{2}theta}$

For the following exercises, find an equation of the tangent line to the given curve. Graph both the function and its tangent line.

**13.** $x=\ln  (t),$ $y={t}^{2}-1,$ $t=1$

**14.** $r=3+\cos  (2theta),$ $theta=\frac{3pi}{4}$

**Solution.**

![Graph of a peanut-shaped figure, with y intercepts at ±2 and x intercepts at ±4. The tangent line occurs in the second quadrant.](images/CNX_Calc_Figure_11_05_225.jpg)

$y=\frac{3\sqrt{2}}{2}+\frac{1}{5}(x+\frac{3\sqrt{2}}{2})$

**15.** Find $\frac{dy}{dx},$ $\frac{dx}{dy},$ and $\frac{{d}^{2}x}{d{y}^{2}}$ of $y=(2+{e}^{-t}),$ $x=1-\sin  (t)$

For the following exercises, find the area of the region.

**16.** $x={t}^{2},$ $y=\ln  (t),$ $0\le t\le e$

**Solution.** $\frac{{e}^{2}}{2}$

**17.** $r=1-\sin  \;theta$ in the first quadrant

For the following exercises, find the arc length of the curve over the given interval.

**18.** $x=3t+4,$ $y=9t-2,$ $0\le t\le 3$

**Solution.** $9\sqrt{10}$

**19.** $r=6\;\cos  \;theta,$ $0\le theta\le 2pi.$ Check your answer by geometry.

For the following exercises, find the Cartesian equation describing the given shapes.

**20.** A parabola with focus $(2,-5)$ and directrix $x=6$

**Solution.** ${(y+5)}^{2}=-8x+32$

**21.** An ellipse with a major axis length of 10 and foci at $(-7,2)$ and $(1,2)$

**22.** A hyperbola with vertices at $(–2,3)$ and $(-2,-5)$ and foci at $(-2,-6)$ and $(-2,4)$

**Solution.** $\frac{{(y+1)}^{2}}{16}-\frac{{(x+2)}^{2}}{9}=1$

For the following exercises, determine the eccentricity and identify the conic. Sketch the conic.

**23.** $r=\frac{6}{1+3\;\cos  (theta)}$

**24.** $r=\frac{4}{3-2\;\cos  \;theta}$

**Solution.** $e=\frac{2}{3},$ ellipse

![Graph of an ellipse with center near (1.5, 0), major axis nearly 5 and horizontal, and minor axis nearly 4.](images/CNX_Calc_Figure_11_05_227.jpg)

**25.** $r=\frac{7}{5-5\;\cos  \;theta}$

**26.** Determine the Cartesian equation describing the orbit of Pluto, the most eccentric orbit around the Sun. The length of the major axis is 39.26 AU and minor axis is 38.07 AU. What is the eccentricity?

**Solution.** $\frac{{y}^{2}}{{19.03}^{2}}+\frac{{x}^{2}}{{19.63}^{2}}=1,$ $e=0.2447$

**27.** The C/1980 E1 comet was observed in 1980. Given an eccentricity of 1.057 and a perihelion (point of closest approach to the Sun) of 3.364 AU, find the Cartesian equations describing the comet’s trajectory. Are we guaranteed to see this comet again? (*Hint*: Consider the Sun at point $(0,0).)$

### Key Terms

- **conic section** — a conic section is any curve formed by the intersection of a plane with a cone of two nappes
- **directrix** — a directrix (plural: directrices) is a line used to construct and define a conic section; a parabola has one directrix; ellipses and hyperbolas have two
- **discriminant** — the value $4AC-{B}^{2},$ which is used to identify a conic when the equation contains a term involving $xy,$ is called a discriminant
- **focus** — a focus (plural: foci) is a point used to construct and define a conic section; a parabola has one focus; an ellipse and a hyperbola have two
- **eccentricity** — the eccentricity is defined as the distance from any point on the conic section to its focus divided by the perpendicular distance from that point to the nearest directrix
- **focal parameter** — the focal parameter is the distance from a focus of a conic section to the nearest directrix
- **general form** — an equation of a conic section written as a general second-degree equation
- **major axis** — the major axis of a conic section passes through the vertex in the case of a parabola or through the two vertices in the case of an ellipse or hyperbola; it is also an axis of symmetry of the conic; also called the transverse axis
- **minor axis** — the minor axis is perpendicular to the major axis and intersects the major axis at the center of the conic, or at the vertex in the case of the parabola; also called the conjugate axis
- **nappe** — a nappe is one half of a double cone
- **standard form** — an equation of a conic section showing its properties, such as location of the vertex or lengths of major and minor axes
- **vertex** — a vertex is an extreme point on a conic section; a parabola has one vertex at its turning point. An ellipse has two vertices, one at each end of the major axis; a hyperbola has two vertices, one at the turning point of each branch

