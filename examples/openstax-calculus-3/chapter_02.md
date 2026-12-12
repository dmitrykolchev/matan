# Chapter 2. Vectors in Space

## 2.0. Introduction


![The Karl G. Jansky Very Large Array, located in Socorro, New Mexico, consists of a large number of radio telescopes that can collect radio waves and collate them as if they were gathering waves over a huge area with no gaps in coverage. (credit: modification of work by CGP Grey, Wikimedia Commons)](images/CNX_Calc_Figure_12_00_001.jpg)

Modern astronomical observatories often consist of a large number of parabolic reflectors, connected by computers, used to analyze radio waves. Each dish focuses the incoming parallel beams of radio waves to a precise focal point, where they can be synchronized by computer. If the surface of one of the parabolic reflectors is described by the equation $\frac{{x}^{2}}{100}+\frac{{y}^{2}}{100}=\frac{z}{4},$ where is the focal point of the reflector? (See [Section 2.6](chapter_02.md#26-quadric-surfaces).)

We are now about to begin a new part of the calculus course, when we study functions of two or three independent variables in multidimensional space. Many of the computations are similar to those in the study of single-variable functions, but there are also a lot of differences. In this first chapter, we examine coordinate systems for working in three-dimensional space, along with vectors, which are a key mathematical tool for dealing with quantities in more than one dimension. Let’s start here with the basic ideas and work our way up to the more general and powerful tools of mathematics in later chapters.


## 2.1. Vectors in the Plane


**Learning Objectives.**

- Describe a plane vector, using correct notation.
- Perform basic vector operations (scalar multiplication, addition, subtraction).
- Express a vector in component form.
- Explain the formula for the magnitude of a vector.
- Express a vector in terms of unit vectors.
- Give two examples of vector quantities.

When describing the movement of an airplane in flight, it is important to communicate two pieces of information: the direction in which the plane is traveling and the plane’s speed. When measuring a force, such as the thrust of the plane’s engines, it is important to describe not only the strength of that force, but also the direction in which it is applied. Some quantities, such as velocity or force, are defined in terms of both size (also called *magnitude*) and direction. A quantity that has magnitude and direction is called a *vector*. In this text, we denote vectors by boldface letters, such as **v**.

> **Definition.** A vector is a quantity that has both magnitude and direction.

### Vector Representation

A vector in a plane is represented by a directed line segment (an arrow). The endpoints of the segment are called the *initial point* and the *terminal point* of the vector. An arrow from the initial point to the terminal point indicates the direction of the vector. The length of the line segment represents its *magnitude*. We use the notation $\| \mathbf{\text{v}}\|$ to denote the magnitude of the vector $\mathbf{\text{v}}.$ A vector with an initial point and terminal point that are the same is called the *zero vector*, denoted $\mathbf{0}.$ The zero vector is the only vector without a direction, and by convention can be considered to have any direction convenient to the problem at hand.

Vectors with the same magnitude and direction are called equivalent vectors. We treat equivalent vectors as equal, even if they have different initial points. Thus, if $\mathbf{\text{v}}$ and $\mathbf{\text{w}}$ are equivalent, we write

$$\mathbf{\text{v}}=\mathbf{\text{w}}.$$

> **Definition.** Vectors are said to be *equivalent vectors* if they have the same magnitude and direction.

The arrows in Figure 2.1(b) are equivalent. Each arrow has the same length and direction. A closely related concept is the idea of parallel vectors. Two vectors are said to be parallel if they have the same or opposite directions. We explore this idea in more detail later in the chapter. A vector is defined by its magnitude and direction, regardless of where its initial point is located.

![(a) A vector is represented by a directed line segment from its initial point to its terminal point. (b) Vectors ${\mathbf{\text{v}}}_{1}$ through ${\mathbf{\text{v}}}_{5}$ are equivalent.](images/CNX_Calc_Figure_12_01_001.jpg)

The use of boldface, lowercase letters to name vectors is a common representation in print, but there are alternative notations. When writing the name of a vector by hand, for example, it is easier to sketch an arrow over the variable than to simulate boldface type: $\overset{\to }{v}.$ When a vector has initial point $P$ and terminal point $Q,$ the notation $\overset{\to }{PQ}$ is useful because it indicates the direction and location of the vector.

**Example 2.1.** *Sketching Vectors.* Sketch a vector in the plane from initial point $P(1,1)$ to terminal point $Q(8,5).$

**Solution.** See Figure 2.2. Because the vector goes from point $P$ to point $Q,$ we name it $\overset{\to }{PQ}.$

![The vector with initial point $(1,1)$ and terminal point $(8,5)$ is named $\overset{\to }{PQ}.$](images/CNX_Calc_Figure_12_01_002.jpg)

**Checkpoint 2.1.** Sketch the vector $\overset{\to }{ST}$ where $S$ is point $(3,-1)$ and $T$ is point $(-2,3).$

**Solution.**

![This figure is a graph of the coordinate system. There is a line segment beginning at the ordered pair (3, -1). Also, this point is labeled “S.” The line segment ends at the ordered pair (-2, 3) and is labeled “T.” There is an arrowhead at point “T,” representing a vector. The line segment is labeled “ST.”](images/CNX_Calc_Figure_12_01_003.jpg)

**Hint.** The first point listed in the name of the vector is the initial point of the vector.

### Combining Vectors

Vectors have many real-life applications, including situations involving force or velocity. For example, consider the forces acting on a boat crossing a river. The boat’s motor generates a force in one direction, and the current of the river generates a force in another direction. Both forces are vectors. We must take both the magnitude and direction of each force into account if we want to know where the boat will go.

A second example that involves vectors is a quarterback throwing a football. The quarterback does not throw the ball parallel to the ground; instead, he aims up into the air. The velocity of his throw can be represented by a vector. If we know how hard he throws the ball (magnitude—in this case, speed), and the angle (direction), we can tell how far the ball will travel down the field.

A real number is often called a *scalar* in mathematics and physics. Unlike vectors, scalars are generally considered to have a magnitude only, but no direction. Multiplying a vector by a scalar changes the vector’s magnitude. This is called scalar multiplication. Note that changing the magnitude of a vector does not indicate a change in its direction. For example, wind blowing from north to south might increase or decrease in speed while maintaining its direction from north to south.

> **Definition.** The product $k\mathbf{\text{v}}$ of a vector **v** and a scalar *k* is a vector with a magnitude that is $|k|$ times the magnitude of $\mathbf{\text{v}},$ and with a direction that is the same as the direction of $\mathbf{\text{v}}$ if $k>0,$ and opposite the direction of $\mathbf{\text{v}}$ if $k<0.$ This is called *scalar multiplication*. If $k=0$ or $\mathbf{v=0},$ then $k\mathbf{\text{v}}=\mathbf{0}.$

As you might expect, if $k=-1,$ we denote the product $k\mathbf{\text{v}}$ as

$$k\mathbf{\text{v}}=(-1)\mathbf{\text{v}}=-\mathbf{\text{v}}.$$

Note that $-\mathbf{\text{v}}$ has the same magnitude as $\mathbf{\text{v}},$ but has the opposite direction (Figure 2.3).

![(a) The original vector **v** has length *n* units. (b) The length of $2\mathbf{\text{v}}$ equals $2n$ units. (c) The length of $\mathbf{\text{v}}\text{/}2$ is $n\text{/}2$ units. (d) The vectors $\mathbf{\text{v}}$ and $-\mathbf{\text{v}}$ have the same length but opposite directions.](images/CNX_Calc_Figure_12_01_004.jpg)

Another operation we can perform on vectors is to add them together in vector addition, but because each vector may have its own direction, the process is different from adding two numbers. The most common graphical method for adding two vectors is to place the initial point of the second vector at the terminal point of the first, as in Figure 2.4(a). To see why this makes sense, suppose, for example, that both vectors represent displacement. If an object moves first from the initial point to the terminal point of vector $\mathbf{\text{v}},$ then from the initial point to the terminal point of vector $\mathbf{\text{w}},$ the overall displacement is the same as if the object had made just one movement from the initial point to the terminal point of the vector $\mathbf{v+w}.$ For obvious reasons, this approach is called the *triangle method*. Notice that if we had switched the order, so that $\mathbf{\text{w}}$ was our first vector and **v** was our second vector, we would have ended up in the same place. (Again, see Figure 2.4(a).) Thus, $\mathbf{v+w=w+v}.$

A second method for adding vectors is called the *parallelogram method*. With this method, we place the two vectors so they have the same initial point, and then we draw a parallelogram with the vectors as two adjacent sides, as in Figure 2.4(b). The length of the diagonal of the parallelogram is the sum. Comparing Figure 2.4(b) and Figure 2.4(a), we can see that we get the same answer using either method. The vector $\mathbf{v+w}$ is called the *vector sum*.

> **Definition.** The sum of two vectors $\mathbf{\text{v}}$ and $\mathbf{\text{w}}$ can be constructed graphically by placing the initial point of $\mathbf{\text{w}}$ at the terminal point of $\mathbf{\text{v}}.$ Then, the vector sum, $\mathbf{v+w},$ is the vector with an initial point that coincides with the initial point of $\mathbf{\text{v}}$ and has a terminal point that coincides with the terminal point of $\mathbf{\text{w}}.$ This operation is known as *vector addition*.

![(a) When adding vectors by the triangle method, the initial point of $\mathbf{\text{w}}$ is the terminal point of $\mathbf{\text{v}}.$ (b) When adding vectors by the parallelogram method, the vectors $\mathbf{\text{v}}$ and $\mathbf{\text{w}}$ have the same initial point.](images/CNX_Calc_Figure_12_01_005.jpg)

It is also appropriate here to discuss vector subtraction. We define $\mathbf{\text{v}}-\mathbf{\text{w}}$ as $\mathbf{v+}(-\mathbf{\text{w}})=\mathbf{v+}(-1)\mathbf{\text{w}}.$ The vector $\mathbf{\text{v}}-\mathbf{\text{w}}$ is called the *vector difference*. Graphically, the vector $\mathbf{\text{v}}-\mathbf{\text{w}}$ is depicted by drawing a vector from the terminal point of $\mathbf{\text{w}}$ to the terminal point of $\mathbf{\text{v}}$ (Figure 2.5).

![(a) The vector difference $\mathbf{\text{v}}-\mathbf{\text{w}}$ is depicted by drawing a vector from the terminal point of $\mathbf{\text{w}}$ to the terminal point of $\mathbf{\text{v}}.$ (b) The vector $\mathbf{\text{v}}-\mathbf{\text{w}}$ is equivalent to the vector $\mathbf{\text{v}}+(-\mathbf{\text{w}}).$](images/CNX_Calc_Figure_12_01_006.jpg)

In Figure 2.4(a), the initial point of $\mathbf{\text{v}}+\mathbf{\text{w}}$ is the initial point of $\mathbf{\text{v}}.$ The terminal point of $\mathbf{\text{v}}+\mathbf{\text{w}}$ is the terminal point of $\mathbf{\text{w}}.$ These three vectors form the sides of a triangle. It follows that the length of any one side is less than the sum of the lengths of the remaining sides. So we have

$$\| \mathbf{\text{v}}+\mathbf{\text{w}}\| \le \| \mathbf{\text{v}}\| +\| \mathbf{\text{w}}\| .$$

This is known more generally as the *triangle inequality*. There is one case, however, when the resultant vector $\mathbf{\text{u}}+\mathbf{\text{v}}$ has the same magnitude as the sum of the magnitudes of $\mathbf{\text{u}}$ and $\mathbf{\text{v}}.$ This happens only when $\mathbf{\text{u}}$ and $\mathbf{\text{v}}$ have the same direction.

**Example 2.2.** *Combining Vectors.* Given the vectors $\mathbf{\text{v}}$ and $\mathbf{\text{w}}$ shown in Figure 2.6, sketch the vectors

1. $3\text{w}$
2. $\mathbf{\text{v}}+\mathbf{\text{w}}$
3. $2\mathbf{\text{v}}-\mathbf{\text{w}}$
  images/CNX_Calc_Figure_12_01_025.jpg

**Solution.** 1. The vector $3\mathbf{\text{w}}$ has the same direction as $\mathbf{\text{w}};$ it is three times as long as $\mathbf{\text{w}}.$
  images/CNX_Calc_Figure_12_01_007.jpg
  Vector $3\mathbf{\text{w}}$ has the same direction as $\mathbf{\text{w}}$ and is three times as long.
2. Use either addition method to find $\mathbf{\text{v}}+\mathbf{\text{w}}.$
  images/CNX_Calc_Figure_12_01_008.jpg
3. To find $2\mathbf{\text{v}}-\mathbf{\text{w}},$ we can first rewrite the expression as $2\mathbf{\text{v}}+(-\mathbf{\text{w}}).$ Then we can draw the vector $-\mathbf{\text{w}},$ then add it to the vector $2\mathbf{\text{v}}.$
  images/CNX_Calc_Figure_12_01_009.jpg

**Checkpoint 2.2.** Using vectors $\mathbf{\text{v}}$ and $\mathbf{\text{w}}$ from Example 2.2, sketch the vector $2\mathbf{\text{w}}-\mathbf{\text{v}}.$

**Solution.**

![This figure is a triangle formed by having vector 2w on one side and vector -v adjacent to 2w. The terminal point of 2w is the initial point of -v. The third side is labeled “2w – v.”](images/CNX_Calc_Figure_12_01_010.jpg)

**Hint.** First sketch vectors $2\mathbf{\text{w}}$ and $-\mathbf{\text{v}}.$

### Vector Components

Working with vectors in a plane is easier when we are working in a coordinate system. When the initial points and terminal points of vectors are given in Cartesian coordinates, computations become straightforward.

**Example 2.3.** *Comparing Vectors.* Are $\mathbf{\text{v}}$ and $\mathbf{\text{w}}$ equivalent vectors?

1. $\mathbf{\text{v}}$ has initial point $(3,2)$ and terminal point $(7,2)$ $\mathbf{\text{w}}$ has initial point $(1,-4)$ and terminal point $(1,0)$
2. $\mathbf{\text{v}}$ has initial point $(0,0)$ and terminal point $(1,1)$ $\mathbf{\text{w}}$ has initial point $(-2,2)$ and terminal point $(-1,3)$

**Solution.** 1. The vectors are each $4$ units long, but they are oriented in different directions. So $\mathbf{\text{v}}$ and $\mathbf{\text{w}}$ are not equivalent (Figure 2.9).
  images/CNX_Calc_Figure_12_01_011.jpg
2. Based on Figure 2.10, and using a bit of geometry, it is clear these vectors have the same length and the same direction, so $\mathbf{\text{v}}$ and $\mathbf{\text{w}}$ are equivalent.
  images/CNX_Calc_Figure_12_01_012.jpg

**Checkpoint 2.3.** Which of the following vectors are equivalent?

![This figure is a coordinate system with 6 vectors, each labeled a through f. Three of the vectors, “a,” “b,” and “e” have the same length and are pointing in the same direction.](images/CNX_Calc_Figure_12_01_013.jpg)

**Solution.** Vectors $\mathbf{\text{a}},$ $\mathbf{\text{b}},$ and $\mathbf{\text{e}}$ are equivalent.

**Hint.** Equivalent vectors have both the same magnitude and the same direction.

We have seen how to plot a vector when we are given an initial point and a terminal point. However, because a vector can be placed anywhere in a plane, it may be easier to perform calculations with a vector when its initial point coincides with the origin. We call a vector with its initial point at the origin a *standard-position vector*. Because the initial point of any vector in standard position is known to be $(0,0),$ we can describe the vector by looking at the coordinates of its terminal point. Thus, if vector **v** has its initial point at the origin and its terminal point at $(x,y),$ we write the vector in component form as

$$\mathbf{\text{v}}=\langle x,y\rangle .$$

When a vector is written in component form like this, the scalars *x* and *y* are called the *components* of $\mathbf{\text{v}}.$

> **Definition.** The vector with initial point $(0,0)$ and terminal point $(x,y)$ can be written in component form as
> $$\mathbf{\text{v}}=\langle x,y\rangle .$$
> The scalars $x$ and $y$ are called the components of $\mathbf{\text{v}}.$

Recall that vectors are named with lowercase letters in bold type or by drawing an arrow over their name. We have also learned that we can name a vector by its component form, with the coordinates of its terminal point in angle brackets. However, when writing the component form of a vector, it is important to distinguish between $\langle x,y\rangle$ and $(x,y).$ The first ordered pair uses angle brackets to describe a vector, whereas the second uses parentheses to describe a point in a plane. The initial point of $\langle x,y\rangle$ is $(0,0);$ the terminal point of $\langle x,y\rangle$ is $(x,y).$

When we have a vector not already in standard position, we can determine its component form in one of two ways. We can use a geometric approach, in which we sketch the vector in the coordinate plane, and then sketch an equivalent standard-position vector. Alternatively, we can find it algebraically, using the coordinates of the initial point and the terminal point. To find it algebraically, we subtract the *x*-coordinate of the initial point from the *x*-coordinate of the terminal point to get the *x* component, and we subtract the *y*-coordinate of the initial point from the *y*-coordinate of the terminal point to get the *y* component.

> **Rule: Component Form of a Vector.** Let **v** be a vector with initial point $({x}_{i},{y}_{i})$ and terminal point $({x}_{t},{y}_{t}).$ Then we can express **v** in component form as $\mathbf{\text{v}}=\langle {x}_{t}-{x}_{i},{y}_{t}-{y}_{i}\rangle .$

**Example 2.4.** *Expressing Vectors in Component Form.* Express vector $\mathbf{\text{v}}$ with initial point $(-3,4)$ and terminal point $(1,2)$ in component form.

**Solution.** 1. Geometric
  1. Sketch the vector in the coordinate plane (Figure 2.11).
  2. The terminal point is 4 units to the right and 2 units down from the initial point.
  3. Find the point that is 4 units to the right and 2 units down from the origin.
  4. In standard position, this vector has initial point $(0,0)$ and terminal point $(4,-2)\text{:}$
    $$\mathbf{\text{v}}=\langle 4,-2\rangle .$$
    images/CNX_Calc_Figure_12_01_014.jpg
2. Algebraic 
In the first solution, we used a sketch of the vector to see that the terminal point lies 4 units to the right. We can accomplish this algebraically by finding the difference of the *x*-coordinates:
  $${x}_{t}-{x}_{i}=1-(-3)=4.$$
  Similarly, the difference of the *y*-coordinates shows the vertical length of the vector.
  $${y}_{t}-{y}_{i}=2-4=-2.$$
  So, in component form,
  $$\begin{matrix}\mathbf{\text{v}} & =\langle {x}_{t}-{x}_{i},{y}_{t}-{y}_{i}\rangle \\ & =\langle 1-(-3),2-4\rangle \\ & =\langle 4,-2\rangle .\end{matrix}$$

**Checkpoint 2.4.** Vector $\mathbf{\text{w}}$ has initial point $(-4,-5)$ and terminal point $(-1,2).$ Express $\mathbf{\text{w}}$ in component form.

**Solution.** $\langle 3,7\rangle$

**Hint.** You may use either geometric or algebraic method.

To find the magnitude of a vector, we calculate the distance between its initial point and its terminal point. The magnitude of vector $\mathbf{\text{v}}=\langle x,y\rangle$ is denoted $\| \mathbf{\text{v}}\| ,$ or $|\mathbf{\text{v}}|,$ and can be computed using the formula

$$\| \mathbf{\text{v}}\| =\sqrt{{x}^{2}+{y}^{2}}.$$

Note that because this vector is written in component form, it is equivalent to a vector in standard position, with its initial point at the origin and terminal point $(x,y).$ Thus, it suffices to calculate the magnitude of the vector in standard position. Using the distance formula to calculate the distance between initial point $(0,0)$ and terminal point $(x,y),$ we have

$$\begin{matrix}\| \mathbf{\text{v}}\|  & =\sqrt{{(x-0)}^{2}+{(y-0)}^{2}}\\ & =\sqrt{{x}^{2}+{y}^{2}}.\end{matrix}$$

Based on this formula, it is clear that for any vector $\mathbf{\text{v}},$ $\| \mathbf{\text{v}}\| \ge 0,$ and $\| \mathbf{\text{v}}\| =0$ if and only if $\mathbf{v=0}.$

The magnitude of a vector can also be derived using the Pythagorean theorem, as in the following figure.

![If you use the components of a vector to define a right triangle, the magnitude of the vector is the length of the triangle’s hypotenuse.](images/CNX_Calc_Figure_12_01_015.jpg)

We have defined scalar multiplication and vector addition geometrically. Expressing vectors in component form allows us to perform these same operations algebraically.

> **Definition.** Let $\mathbf{\text{v}}=\langle {x}_{1},{y}_{1}\rangle$ and $\mathbf{\text{w}}=\langle {x}_{2},{y}_{2}\rangle$ be vectors, and let $k$ be a scalar.
> **Scalar multiplication:**$k\mathbf{\text{v}}=\langle k{x}_{1},k{y}_{1}\rangle$
> **Vector addition:**$\mathbf{\text{v}}+\mathbf{\text{w}}=\langle {x}_{1},{y}_{1}\rangle +\langle {x}_{2},{y}_{2}\rangle =\langle {x}_{1}+{x}_{2},{y}_{1}+{y}_{2}\rangle$

**Example 2.5.** *Performing Operations in Component Form.* Let $\mathbf{\text{v}}$ be the vector with initial point $(2,5)$ and terminal point $(8,13),$ and let $\mathbf{\text{w}}=\langle -2,4\rangle .$

1. Express $\mathbf{\text{v}}$ in component form and find $\| \mathbf{\text{v}}\| .$ Then, using algebra, find
2. $\mathbf{\text{v}}+\mathbf{\text{w}},$
3. $3\mathbf{\text{v}},$ and
4. $\mathbf{\text{v}}-2\mathbf{\text{w}}.$

**Solution.** 1. To place the initial point of $\mathbf{\text{v}}$ at the origin, we must translate the vector $2$ units to the left and $5$ units down (Figure 2.14). Using the algebraic method, we can express $\mathbf{\text{v}}$ as $\mathbf{\text{v}}=\langle 8-2,13-5\rangle =\langle 6,8\rangle \text{:}$
  $$\| \mathbf{\text{v}}\| =\sqrt{{6}^{2}+{8}^{2}}=\sqrt{36+64}=\sqrt{100}=10.$$
  images/CNX_Calc_Figure_12_01_016.jpg
2. To find $\mathbf{\text{v}}+\mathbf{\text{w}},$ add the *x*-components and the *y*-components separately:
  $$\mathbf{\text{v}}+\mathbf{\text{w}}=\langle 6,8\rangle +\langle -2,4\rangle =\langle 4,12\rangle .$$
3. To find $3\mathbf{\text{v}},$ multiply $\mathbf{\text{v}}$ by the scalar $k=3\text{:}$
  $$3\mathbf{\text{v}}=3\cdot  \langle 6,8\rangle =\langle 3\cdot  6,3\cdot  8\rangle =\langle 18,24\rangle .$$
4. To find $\mathbf{\text{v}}-2\mathbf{\text{w}},$ find $-2\mathbf{\text{w}}$ and add it to $\mathbf{\text{v}}\text{:}$
  $$\mathbf{\text{v}}-2\mathbf{\text{w}}=\langle 6,8\rangle -2\cdot  \langle -2,4\rangle =\langle 6,8\rangle +\langle 4,-8\rangle =\langle 10,0\rangle .$$

**Checkpoint 2.5.** Let $\mathbf{\text{a}}=\langle 7,1\rangle$ and let $\mathbf{\text{b}}$ be the vector with initial point $(3,2)$ and terminal point $(-1,-1).$

1. Find $\| \mathbf{\text{a}}\| .$
2. Express $\mathbf{\text{b}}$ in component form.
3. Find $3\mathbf{\text{a}}-4\mathbf{\text{b}}.$

**Solution.** a. $\| \mathbf{\text{a}}\| =5\sqrt{2},$ b. $\mathbf{\text{b}}=\langle -4,-3\rangle ,$ c. $3\mathbf{\text{a}}-4\mathbf{\text{b}}=\langle 37,15\rangle$

**Hint.** Use the Pythagorean Theorem to find $\| \mathbf{\text{a}}\| .$ To find $3\mathbf{\text{a}}-4\mathbf{\text{b}},$ start by finding the scalar multiples $3\mathbf{\text{a}}$ and $-4\mathbf{\text{b}}.$

Now that we have established the basic rules of vector arithmetic, we can state the properties of vector operations. We will prove two of these properties. The others can be proved in a similar manner.

> **Properties of Vector Operations.** Let $\mathbf{\text{u}},\mathbf{\text{v}},\;\text{and}\;\mathbf{\text{w}}$ be vectors in a plane. Let $\text{r and s}$ be scalars.
> $$\begin{matrix}\text{i.} &  &  & \text{u}+\text{v} & = & \text{v}+\text{u} &  &  & \text{Commutative property}\\\text{ii.} &  &  & (\text{u}+\text{v})+\text{w} & = & \text{u}+(\text{v}+\text{w}) &  &  & \text{Associative property}\\\text{iii.} &  &  & \text{u}+0 & = & \mathbf{\text{u}} &  &  & \text{Additive identity property}\\\text{iv.} &  &  & \text{u}+(-\text{u}) & = & 0 &  &  & \text{Additive inverse property}\\\text{v.} &  &  & r(s\text{u}) & = & (rs)\text{u} &  &  & \text{Associativity of scalar multiplication}\\\text{vi.} &  &  & (r+s)\text{u} & = & r\text{u}+s\text{u} &  &  & \text{Distributive property}\\\text{vii.} &  &  & r(\text{u}+\text{v}) & = & r\text{u}+r\text{v} &  &  & \text{Distributive property}\\\text{viii.} &  &  & 1\text{u} & = & \text{u},0\text{u}=0 &  &  & \text{Identity and zero properties}\end{matrix}$$

#### Proof of Commutative Property

Let $\mathbf{\text{u}}=\langle {x}_{1},{y}_{1}\rangle$ and $\mathbf{\text{v}}=\langle {x}_{2},{y}_{2}\rangle .$ Apply the commutative property for real numbers:

$$\mathbf{\text{u}}+\mathbf{\text{v}}=\langle {x}_{1}+{x}_{2},{y}_{1}+{y}_{2}\rangle =\langle {x}_{2}+{x}_{1},{y}_{2}+{y}_{1}\rangle =\mathbf{\text{v}}+\mathbf{\text{u}}.$$

□

#### Proof of Distributive Property

Apply the distributive property for real numbers:

$$\begin{matrix}r(\mathbf{\text{u}}+\mathbf{\text{v}}) & =r\cdot  \langle {x}_{1}+{x}_{2},{y}_{1}+{y}_{2}\rangle \\ & =\langle r({x}_{1}+{x}_{2}),r({y}_{1}+{y}_{2})\rangle \\ & =\langle r{x}_{1}+r{x}_{2},r{y}_{1}+r{y}_{2}\rangle \\ & =\langle r{x}_{1},r{y}_{1}\rangle +\langle r{x}_{2},r{y}_{2}\rangle \\ & =r\mathbf{\text{u}}+r\mathbf{\text{v}}.\end{matrix}$$

□

**Checkpoint 2.6.** Prove the additive inverse property.

**Hint.** Use the component form of the vectors.

We have found the components of a vector given its initial and terminal points. In some cases, we may only have the magnitude and direction of a vector, not the points. For these vectors, we can identify the horizontal and vertical components using trigonometry (Figure 2.14).

![The components of a vector form the legs of a right triangle, with the vector as the hypotenuse.](images/CNX_Calc_Figure_12_01_017.jpg)

Consider the angle $theta$ formed by the vector **v** and the positive *x*-axis. We can see from the triangle that the components of vector $\mathbf{\text{v}}$ are $\langle \| \mathbf{\text{v}}\| \cos  \;theta,\| \mathbf{\text{v}}\| \sin  \;theta\rangle .$ Therefore, given an angle and the magnitude of a vector, we can use the cosine and sine of the angle to find the components of the vector.

**Example 2.6.** *Finding the Component Form of a Vector Using Trigonometry.* Find the component form of a vector with magnitude 4 that forms an angle of $-45^\circ$ with the *x*-axis.

**Solution.** Let $x$ and $y$ represent the components of the vector (Figure 2.15). Then $x=4\;\cos  (-45^\circ )=2\sqrt{2}$ and $y=4\;\sin  (-45^\circ )=-2\sqrt{2}.$ The component form of the vector is $\langle 2\sqrt{2},-2\sqrt{2}\rangle .$

![Use trigonometric ratios, $x=\| \mathbf{\text{v}}\| \cos  \;theta$ and $y=\| \mathbf{\text{v}}\| \sin  \;theta,$ to identify the components of the vector.](images/CNX_Calc_Figure_12_01_018.jpg)

**Checkpoint 2.7.** Find the component form of vector $\mathbf{\text{v}}$ with magnitude $10$ that forms an angle of $120^\circ$ with the positive *x*-axis.

**Solution.** $\mathbf{\text{v}}=\langle -5,5\sqrt{3}\rangle$

**Hint.** $x=\| \mathbf{\text{v}}\| \cos  \;theta$ and $y=\| \mathbf{\text{v}}\| \sin  \;theta$

### Unit Vectors

A *unit vector* is a vector with magnitude $1.$ For any nonzero vector $\mathbf{\text{v}},$ we can use scalar multiplication to find a unit vector $\mathbf{\text{u}}$ that has the same direction as $\mathbf{\text{v}}.$ To do this, we multiply the vector by the reciprocal of its magnitude:

$$\mathbf{\text{u}}=\frac{1}{\| \mathbf{\text{v}}\| }\mathbf{\text{v}}.$$

Recall that when we defined scalar multiplication, we noted that $\| k\mathbf{\text{v}}\| =|k|\cdot  \| \mathbf{\text{v}}\| .$ For $\mathbf{\text{u}}=\frac{1}{\| \mathbf{\text{v}}\| }\mathbf{\text{v}},$ it follows that $\| \mathbf{\text{u}}\| =\frac{1}{\| \mathbf{\text{v}}\| }(\| \mathbf{\text{v}}\| )=1.$ We say that $\mathbf{\text{u}}$ is the *unit vector in the direction of*$\mathbf{\text{v}}$ (Figure 2.16). The process of using scalar multiplication to find a unit vector with a given direction is called *normalization*.

![The vector $\mathbf{\text{v}}$ and associated unit vector $\mathbf{\text{u}}=\frac{1}{\| \mathbf{\text{v}}\| }\mathbf{\text{v}}.$ In this case, $\| \mathbf{\text{v}}\| >1.$](images/CNX_Calc_Figure_12_01_022.jpg)

**Example 2.7.** *Finding a Unit Vector.* Let $\mathbf{\text{v}}=\langle 1,2\rangle .$

1. Find a unit vector with the same direction as $\mathbf{\text{v}}.$
2. Find a vector $\mathbf{\text{w}}$ with the same direction as $\mathbf{\text{v}}$ such that $\| \mathbf{\text{w}}\| =7.$

**Solution.** 1. First, find the magnitude of $\mathbf{\text{v}},$ then divide the components of $\mathbf{\text{v}}$ by the magnitude:
  $$\| \mathbf{\text{v}}\| =\sqrt{{1}^{2}+{2}^{2}}=\sqrt{1+4}=\sqrt{5}$$
  $$\mathbf{\text{u}}=\frac{1}{\| \mathbf{\text{v}}\| }\mathbf{\text{v}}=\frac{1}{\sqrt{5}}\langle 1,2\rangle =\langle \frac{1}{\sqrt{5}},\frac{2}{\sqrt{5}}\rangle .$$
2. The vector $\mathbf{\text{u}}$ is in the same direction as $\mathbf{\text{v}}$ and $\| \mathbf{\text{u}}\| =1.$ Use scalar multiplication to increase the length of $\mathbf{\text{u}}$ without changing direction:
  $$\mathbf{\text{w}}=7\mathbf{\text{u}}=7\langle \frac{1}{\sqrt{5}},\frac{2}{\sqrt{5}}\rangle =\langle \frac{7}{\sqrt{5}},\frac{14}{\sqrt{5}}\rangle .$$

**Checkpoint 2.8.** Let $\mathbf{\text{v}}=\langle 9,2\rangle .$ Find a vector with magnitude $5$ in the opposite direction as $\mathbf{\text{v}}.$

**Solution.** $\langle -\frac{45}{\sqrt{85}},-\frac{10}{\sqrt{85}}\rangle$

**Hint.** First, find a unit vector in the same direction as $\mathbf{\text{v}}.$

We have seen how convenient it can be to write a vector in component form. Sometimes, though, it is more convenient to write a vector as a sum of a horizontal vector and a vertical vector. To make this easier, let’s look at standard unit vectors. The *standard unit vectors* are the vectors $\mathbf{\text{i}}=\langle 1,0\rangle$ and $\mathbf{\text{j}}=\langle 0,1\rangle$ (Figure 2.17).

![The standard unit vectors $\mathbf{\text{i}}$ and $\mathbf{\text{j}}.$](images/CNX_Calc_Figure_12_01_023.jpg)

By applying the properties of vectors, it is possible to express any vector in terms of $\mathbf{\text{i}}$ and $\mathbf{\text{j}}$ in what we call a *linear combination*:

$$\mathbf{\text{v}}=\langle x,y\rangle =\langle x,0\rangle +\langle 0,y\rangle =x\langle 1,0\rangle +y\langle 0,1\rangle =x\mathbf{\text{i}}+y\mathbf{\text{j}}.$$

Thus, $\mathbf{\text{v}}$ is the sum of a horizontal vector with magnitude $x,$ and a vertical vector with magnitude $y,$ as in the following figure.

![The vector $\mathbf{\text{v}}$ is the sum of $x\mathbf{\text{i}}$ and $y\mathbf{\text{j}}.$](images/CNX_Calc_Figure_12_01_024.jpg)

**Example 2.8.** *Using Standard Unit Vectors.* 1. Express the vector $\mathbf{\text{w}}=\langle 3,-4\rangle$ in terms of standard unit vectors.
2. Vector $\mathbf{\text{u}}$ is a unit vector that forms an angle of $60^\circ$ with the positive *x*-axis. Use standard unit vectors to describe $\mathbf{\text{u}}.$

**Solution.** 1. Resolve vector $\mathbf{\text{w}}$ into a vector with a zero *y*-component and a vector with a zero *x*-component:
  $$\mathbf{\text{w}}=\langle 3,-4\rangle =3\mathbf{\text{i}}-4\mathbf{\text{j}}.$$
2. Because $\mathbf{\text{u}}$ is a unit vector, the terminal point lies on the unit circle when the vector is placed in standard position (Figure 2.19).
  $$\begin{matrix}u & =\langle \cos  \;60^\circ ,\sin  \;60^\circ \rangle \\ & =\langle \frac{1}{2},\frac{\sqrt{3}}{2}\rangle \\ & =\frac{1}{2}\mathbf{\text{i}}+\frac{\sqrt{3}}{2}\mathbf{\text{j}}.\end{matrix}$$
  images/CNX_Calc_Figure_12_01_019.jpg

**Checkpoint 2.9.** Let $\mathbf{\text{a}}=\langle 16,-11\rangle$ and let $\mathbf{\text{b}}$ be a unit vector that forms an angle of $225^\circ$ with the positive *x*-axis. Express $\mathbf{\text{a}}$ and $\mathbf{\text{b}}$ in terms of the standard unit vectors.

**Solution.** $\mathbf{\text{a}}=16\mathbf{\text{i}}-11\mathbf{\text{j}},$ $\mathbf{\text{b}}=-\frac{\sqrt{2}}{2}\mathbf{\text{i}}-\frac{\sqrt{2}}{2}\mathbf{\text{j}}$

**Hint.** Use sine and cosine to find the components of $\mathbf{\text{b}}.$

### Applications of Vectors

Because vectors have both direction and magnitude, they are valuable tools for solving problems involving such applications as motion and force. Recall the boat example and the quarterback example we described earlier. Here we look at two other examples in detail.

**Example 2.9.** *Finding Resultant Force.* Jane’s car is stuck in the mud. Lisa and Jed come along in a truck to help pull her out. They attach one end of a tow strap to the front of the car and the other end to the truck’s trailer hitch, and the truck starts to pull. Meanwhile, Jane and Jed get behind the car and push. The truck generates a horizontal force of $300$ lb on the car. Jane and Jed are pushing at a slight upward angle and generate a force of $150$ lb on the car. These forces can be represented by vectors, as shown in Figure 2.20. The angle between these vectors is $15^\circ .$ Find the resultant force (the vector sum) and give its magnitude to the nearest tenth of a pound and its direction angle from the positive *x*-axis.

![Two forces acting on a car in different directions.](images/CNX_Calc_Figure_12_01_020.jpg)

**Solution.** To find the effect of combining the two forces, add their representative vectors. First, express each vector in component form or in terms of the standard unit vectors. For this purpose, it is easiest if we align one of the vectors with the positive *x*-axis. The horizontal vector, then, has initial point $(0,0)$ and terminal point $(300,0).$ It can be expressed as $\langle 300,0\rangle$ or $300\mathbf{\text{i}}.$

The second vector has magnitude $150$ and makes an angle of $15^\circ$ with the first, so we can express it as $\langle 150\;\cos  (15^\circ ),150\;\sin  (15^\circ )\rangle ,$ or $150\;\cos  (15^\circ )\mathbf{\text{i}}+150\;\sin  (15^\circ )\mathbf{\text{j}}.$ Then, the sum of the vectors, or resultant vector, is $\mathbf{\text{r}}=\langle 300,0\rangle +\langle 150\;\cos  (15^\circ ),150\;\sin  (15^\circ )\rangle ,$ and we have

$$\begin{matrix}\| \mathbf{\text{r}}\|  & =\sqrt{{(300+150\;\cos  (15^\circ ))}^{2}+{(150\;\sin  (15^\circ ))}^{2}}\\ & \approx 446.6.\end{matrix}$$

The angle $theta$ made by $\mathbf{\text{r}}$ and the positive *x*-axis has $\tan  \;theta=\frac{150\;\sin  \;15^\circ }{(300+150\;\cos  \;15^\circ )}\approx 0.09,$ so $theta\approx ta{n}^{-1}(0.09)\approx 5^\circ ,$ which means the resultant force $\mathbf{\text{r}}$ has an angle of $5^\circ$ above the horizontal axis.

**Example 2.10.** *Finding Resultant Velocity.* An airplane flies due west at an airspeed of $425$ mph. The wind is blowing from the northeast at $40$ mph. What is the ground speed of the airplane? What is the bearing of the airplane?

**Solution.** Let’s start by sketching the situation described (Figure 2.21).

![Initially, the plane travels due west. The wind is from the northeast, so it is blowing to the southwest. The angle between the plane’s course and the wind is $45^\circ .$ (Figure not drawn to scale.)](images/CNX_Calc_Figure_12_01_021.jpg)

Set up a sketch so that the initial points of the vectors lie at the origin. Then, the plane’s velocity vector is $\mathbf{\text{p}}=-425\mathbf{\text{i}}.$ The vector describing the wind makes an angle of $225^\circ$ with the positive *x*-axis:

$$\mathbf{\text{w}}=\langle 40\;\cos  (225^\circ ),40\;\sin  (225^\circ )\rangle =\langle -\frac{40}{\sqrt{2}},-\frac{40}{\sqrt{2}}\rangle =-\frac{40}{\sqrt{2}}\mathbf{\text{i}}-\frac{40}{\sqrt{2}}\mathbf{\text{j}}.$$

When the airspeed and the wind act together on the plane, we can add their vectors to find the resultant force:

$$\mathbf{p+w}=-425\mathbf{\text{i}}+(-\frac{40}{\sqrt{2}}\mathbf{\text{i}}-\frac{40}{\sqrt{2}}\mathbf{\text{j}})=(-425-\frac{40}{\sqrt{2}})\mathbf{\text{i}}-\frac{40}{\sqrt{2}}\mathbf{\text{j}}.$$

The magnitude of the resultant vector shows the effect of the wind on the ground speed of the airplane:

$$\| \mathbf{p+w}\| =\sqrt{{(-425-\frac{40}{\sqrt{2}})}^{2}+{(-\frac{40}{\sqrt{2}})}^{2}}\approx 454.17\;\text{mph}$$

As a result of the wind, the plane is traveling at approximately $454$ mph relative to the ground.

To determine the bearing of the airplane, we want to find the direction of the vector $\mathbf{p+w}\text{:}$

$$\begin{matrix}\tan  \;theta & = & \frac{-\frac{40}{\sqrt{2}}}{(-425-\frac{40}{\sqrt{2}})}\approx 0.06\\theta & \approx  & 3.57^\circ .\end{matrix}$$

The overall direction of the plane is $3.57^\circ$ south of west.

**Checkpoint 2.10.** An airplane flies due north at an airspeed of $550$ mph. The wind is blowing from the northwest at $50$ mph. What is the ground speed of the airplane?

**Solution.** Approximately $516$ mph

**Hint.** Sketch the vectors with the same initial point and find their sum.

### Key Concepts

- Vectors are used to represent quantities that have both magnitude and direction.
- We can add vectors by using the parallelogram method or the triangle method to find the sum. We can multiply a vector by a scalar to change its length or give it the opposite direction.
- Subtraction of vectors is defined in terms of adding the negative of the vector.
- A vector is written in component form as $\mathbf{\text{v}}=\langle x,y\rangle .$
- The magnitude of a vector is a scalar: $\| \mathbf{\text{v}}\| =\sqrt{{x}^{2}+{y}^{2}}.$
- A unit vector $\mathbf{\text{u}}$ has magnitude $1$ and can be found by dividing a vector by its magnitude: $\mathbf{\text{u}}=\frac{1}{\| \mathbf{\text{v}}\| }\mathbf{\text{v}}.$ The standard unit vectors are $\mathbf{\text{i}}=\langle 1,0\rangle \;\text{and}\;\mathbf{\text{j}}=\langle 0,1\rangle .$ A vector $\mathbf{\text{v}}=\langle x,y\rangle$ can be expressed in terms of the standard unit vectors as $\mathbf{\text{v}}=x\mathbf{\text{i}}+y\mathbf{\text{j}}.$
- Vectors are often used in physics and engineering to represent forces and velocities, among other quantities.

### Exercises

For the following exercises, consider points $P(-1,3),$ $Q(1,5),$ and $R(-3,7).$ Determine the requested vectors and express each of them a. in component form and b. by using the standard unit vectors.

**1.** $\overset{\to }{PQ}$

**Solution.** a. $\overset{\to }{PQ}=\langle 2,2\rangle ;$ b. $\overset{\to }{PQ}=2\text{i}+2\text{j}$

**2.** $\overset{\to }{PR}$

**3.** $\overset{\to }{QP}$

**Solution.** a. $\overset{\to }{QP}=\langle -2,-2\rangle ;$ b. $\overset{\to }{QP}=-2\text{i}-2\text{j}$

**4.** $\overset{\to }{RP}$

**5.** $\overset{\to }{PQ}+\overset{\to }{PR}$

**Solution.** a. $\overset{\to }{PQ}+\overset{\to }{PR}=\langle 0,6\rangle ;$ b. $\overset{\to }{PQ}+\overset{\to }{PR}=6\text{j}$

**6.** $\overset{\to }{PQ}-\overset{\to }{PR}$

**7.** $2\overset{\to }{PQ}-2\overset{\to }{PR}$

**Solution.** a. $2\overset{\to }{PQ}-2\overset{\to }{PR}=\langle 8,-4\rangle ;$ b. $2\overset{\to }{PQ}-2\overset{\to }{PR}=8\text{i}-4\text{j}$

**8.** $2\overset{\to }{PQ}+\frac{1}{2}\overset{\to }{PR}$

**9.** The unit vector in the direction of $\overset{\to }{PQ}$

**Solution.** a. $\langle \frac{1}{\sqrt{2}},\frac{1}{\sqrt{2}}\rangle ;$ b. $\frac{1}{\sqrt{2}}\text{i}+\frac{1}{\sqrt{2}}\text{j}$

**10.** The unit vector in the direction of $\overset{\to }{PR}$

**11.** A vector $\mathbf{\text{v}}$ has initial point $(-1,-3)$ and terminal point $(2,1).$ Find the unit vector in the direction of $\mathbf{\text{v}}.$ Express the answer in component form.

**Solution.** $\langle \frac{3}{5},\frac{4}{5}\rangle$

**12.** A vector $\mathbf{\text{v}}$ has initial point $(-2,5)$ and terminal point $(3,-1).$ Find the unit vector in the direction of $\mathbf{\text{v}}.$ Express the answer in component form.

**13.** The vector $\mathbf{\text{v}}$ has initial point $P(1,0)$ and terminal point $Q$ that is on the *y*-axis and above the initial point. Find the coordinates of terminal point $Q$ such that the magnitude of the vector $\mathbf{\text{v}}$ is $\sqrt{5}.$

**Solution.** $Q(0,2)$

**14.** The vector $\mathbf{\text{v}}$ has initial point $P(1,1)$ and terminal point $Q$ that is on the *x*-axis and left of the initial point. Find the coordinates of terminal point $Q$ such that the magnitude of the vector $\mathbf{\text{v}}$ is $\sqrt{10}.$

For the following exercises, use the given vectors $\text{a}$ and $\text{b}.$

1. Determine the vector sum $\text{a}+\text{b}$ and express it in both the component form and by using the standard unit vectors.
2. Find the vector difference $\text{a}-\text{b}$ and express it in both the component form and by using the standard unit vectors.
3. Verify that the vectors $\text{a},$ $\text{b},$ and $\text{a}+\text{b},$ and, respectively, $\text{a},$ $\text{b},$ and $\text{a}-\text{b}$ satisfy the triangle inequality.
4. Determine the vectors $2\text{a},$ $-\text{b},$ and $2\text{a}-\text{b}.$ Express the vectors in both the component form and by using standard unit vectors.

**15.** $\text{a}=2\text{i}+\text{j},$ $\text{b}=\text{i}+3\text{j}$

**Solution.** a. $\text{a}+\text{b}=3\text{i}+4\text{j},$ $\text{a}+\text{b}=\langle 3,4\rangle ;$ b. $\text{a}-\text{b}=\text{i}-2\text{j},$ $\text{a}-\text{b}=\langle 1,-2\rangle ;$ c. Answers will vary; d. $2\text{a}=4\text{i}+2\text{j},$ $2\text{a}=\langle 4,2\rangle ,$ $-\text{b}=-\text{i}-3\text{j},$ $-\text{b}=\langle -1,-3\rangle ,$ $2\text{a}-\text{b}=3\text{i}-\text{j},$ $2\text{a}-\text{b}=\langle 3,-1\rangle$

**16.** $\text{a}=2\text{i},$ $\text{b}=-2\text{i}+2\text{j}$

**17.** Let $\text{a}$ be a standard-position vector with terminal point $(-2,-4).$ Let $\text{b}$ be a vector with initial point $(1,2)$ and terminal point $(-1,4).$ Find the magnitude of vector $-3\text{a}+\text{b}-4\text{i}+\text{j}.$

**Solution.** $15$

**18.** Let $\text{a}$ be a standard-position vector with terminal point at $(2,5).$ Let $\text{b}$ be a vector with initial point $(-1,3)$ and terminal point $(1,0).$ Find the magnitude of vector $\text{a}-3\text{b}+14\text{i}-14\text{j}.$

**19.** Let $\text{u}$ and $\text{v}$ be two nonzero vectors that are nonequivalent. Consider the vectors $\text{a}=4\text{u}+5\text{v}$ and $\text{b}=\text{u}+2\text{v}$ defined in terms of $\text{u}$ and $\text{v}.$ Find the scalar $lambda$ such that vectors $\text{a}+lambda\text{b}$ and $\text{u}-\text{v}$ are equivalent.

**Solution.** $lambda=-3$

**20.** Let $\text{u}$ and $\text{v}$ be two nonzero vectors that are nonequivalent. Consider the vectors $\text{a}=2\text{u}-4\text{v}$ and $\text{b}=3\text{u}-7\text{v}$ defined in terms of $\text{u}$ and $\text{v}.$ Find the scalars $alpha$ and $beta$ such that vectors $alpha\text{a}+beta\text{b}$ and $\text{u}-\text{v}$ are equivalent.

**21.** Consider the vector $\text{a}(t)=\langle \cos  \;t,\sin  \;t\rangle$ with components that depend on a real number $t.$ As the number $t$ varies, the components of $\text{a}(t)$ change as well, depending on the functions that define them.

1. Write the vectors $\text{a}(0)$ and $\text{a}(pi)$ in component form.
2. Show that the magnitude $\| \text{a}(t)\|$ of vector $\text{a}(t)$ remains constant for any real number $t.$
3. As $t$ varies, show that the terminal point of vector $\text{a}(t)$ describes a circle centered at the origin of radius $1.$

**Solution.** a. $\text{a}(0)=\langle 1,0\rangle ,$ $\text{a}(pi)=\langle -1,0\rangle ;$ b. Answers may vary; c. Answers may vary

**22.** Consider vector $\text{a}(x)=\langle x,\sqrt{1-{x}^{2}}\rangle$ with components that depend on a real number $x\in [-1,1].$ As the number $x$ varies*,* the components of $\text{a}(x)$ change as well, depending on the functions that define them.

1. Write the vectors $\text{a}(0)$ and $\text{a}(1)$ in component form.
2. Show that the magnitude $\| \text{a}(x)\|$ of vector $\text{a}(x)$ remains constant for any real number $x$
3. As $x$ varies, show that if $\text{a}(x)$ is in standard position, then its terminal point describes a semicircle. Why is it only a semicircle?

**23.** Show that vectors $\text{a}(t)=\langle \cos  \;t,\sin  \;t\rangle$ and $\text{a}(x)=\langle x,\sqrt{1-{x}^{2}}\rangle$ are equivalent for $x=1$ and $t=2kpi,$ where $k$ is an integer.

**Solution.** Answers may vary

**24.** Show that vectors $\text{a}(t)=\langle \cos  \;t,\sin  \;t\rangle$ and $\text{a}(x)=\langle x,\sqrt{1-{x}^{2}}\rangle$ are opposite for $x=1$ and $t=pi+2kpi,$ where $k$ is an integer.

For the following exercises, find vector $\mathbf{\text{v}}$ with the given magnitude and in the same direction as vector $\mathbf{\text{u}}.$

**25.** $\| \mathbf{\text{v}}\| =7,\mathbf{\text{u}}=\langle 3,4\rangle$

**Solution.** $\text{v}=\langle \frac{21}{5},\frac{28}{5}\rangle$

**26.** $\| \mathbf{\text{v}}\| =3,\mathbf{\text{u}}=\langle -2,5\rangle$

**27.** $\| \mathbf{\text{v}}\| =7,\mathbf{\text{u}}=\langle 3,-5\rangle$

**Solution.** $\text{v}=\langle \frac{21\sqrt{34}}{34},-\frac{35\sqrt{34}}{34}\rangle$

**28.** $\| \mathbf{\text{v}}\| =10,\mathbf{\text{u}}=\langle 2,-1\rangle$

For the following exercises, find the component form of vector $\mathbf{\text{u}},$ given its magnitude and the angle the vector makes with the positive *x*-axis. Give exact answers when possible.

**29.** $\| \text{u}\| =2,$ $theta=30^\circ$

**Solution.** $\text{u}=\langle \sqrt{3},1\rangle$

**30.** $\| \text{u}\| =6,$ $theta=60^\circ$

**31.** $\| \text{u}\| =5,$ $theta=\frac{pi}{2}$

**Solution.** $\text{u}=\langle 0,5\rangle$

**32.** $\| \text{u}\| =8,$ $theta=pi$

**33.** $\| \mathbf{\text{u}}\| =10,$ $theta=\frac{5pi}{6}$

**Solution.** $\text{u}=\langle -5\sqrt{3},5\rangle$

**34.** $\| \mathbf{\text{u}}\| =50,$ $theta=\frac{3pi}{4}$

For the following exercises, vector $\text{u}$ is given. Find the angle $theta\in [0,2pi)$ that vector $\text{u}$ makes with the positive direction of the *x*-axis, in a counter-clockwise direction.

**35.** $\text{u}=5\sqrt{2}\text{i}-5\sqrt{2}\text{j}$

**Solution.** $theta=\frac{7pi}{4}$

**36.** $\text{u}=-\sqrt{3}\text{i}-\text{j}$

**37.** Let $\text{a}=\langle {a}_{1},{a}_{2}\rangle ,$ $\text{b}=\langle {b}_{1},{b}_{2}\rangle ,$ and $\text{c}=\langle {c}_{1},{c}_{2}\rangle$ be three nonzero vectors. If ${a}_{1}{b}_{2}-{a}_{2}{b}_{1}\ne 0,$ then show there are two scalars, $alpha$ and $beta,$ such that $\text{c}=alpha\text{a}+beta\text{b}.$

**Solution.** Answers may vary

**38.** Consider vectors $\text{a}=\langle 2,-4\rangle ,$ $\mathbf{\text{b}}=\langle -1,2\rangle ,$ and **c** = **0** Determine the scalars $alpha$ and $beta$ such that $\text{c}=alpha\text{a}+beta\text{b}.$

**39.** Let $P({x}_{0},f({x}_{0}))$ be a fixed point on the graph of the differentiable function $f$ with a domain that is the set of real numbers.

1. Determine the real number ${z}_{0}$ such that point $Q({x}_{0}+1,{z}_{0})$ is situated on the line tangent to the graph of $f$ at point $P.$
2. Determine the unit vector $\mathbf{\text{u}}$ with initial point $P$ in the direction of vector $PQ.$

**Solution.** a. ${z}_{0}=f({x}_{0})+{f}^{\prime }({x}_{0});$ b. $\text{u}=\frac{1}{\sqrt{1+{[{f}^{\prime }({x}_{0})]}^{2}}}\langle 1,{f}^{\prime }({x}_{0})\rangle$

**40.** Consider the function $f(x)={x}^{4},$ where $x\in ℝ.$

1. Determine the real number ${z}_{0}$ such that point $Q(2,{z}_{0})$ s situated on the line tangent to the graph of $f$ at point $P(1,1).$
2. Determine the unit vector $\mathbf{\text{u}}$ with initial point $P$ and terminal point $Q.$

**41.** Consider $f$ and $g$ two functions defined on the same set of real numbers $D.$ Let $\text{a}=\langle x,f(x)\rangle$ and $\text{b}=\langle x,g(x)\rangle$ be two vectors that describe the graphs of the functions, where $x\in D.$ Show that if the graphs of the functions $f$ and $g$ do not intersect, then the vectors $\mathbf{\text{a}}$ and $\mathbf{\text{b}}$ are not equivalent.

**Solution.** The components of $\text{a}=\langle x,f(x)\rangle$ and $\text{b}=\langle x,g(x)\rangle$ are not equal, so the vectors are not equivalent.

**42.** Find $x\in ℝ$ such that vectors $\text{a}=\langle x,\sin  \;x\rangle$ and $\text{b}=\langle x,\cos  \;x\rangle$ are equivalent.

**43.** Calculate the coordinates of point $D$ such that $ABCD$ is a parallelogram, with $A(1,1),$ $B(2,4),$ and $C(7,4).$

**Solution.** $D(6,1)$

**44.** Consider the points $A(2,1),$ $B(10,6),$ $C(13,4),$ and $D(16,-2).$ Determine the component form of vector $\overset{\to }{AD}.$

**45.** The speed of an object is the magnitude of its related velocity vector. A football thrown by a quarterback has an initial speed of $70$ mph and an angle of elevation of $30^\circ .$ Determine the velocity vector in mph and express it in component form. (Round to two decimal places.)

![This figure shows a football being thrown. The path of the football is represented by an arcing curve. At the beginning of the curve is a vector indicating the initial velocity.](images/CNX_Calc_Figure_12_01_207.jpg)

**Solution.** $\langle 60.62,35\rangle$

**46.** A baseball player throws a baseball at an angle of $30^\circ$ with the horizontal. If the initial speed of the ball is $100$ mph, find the horizontal and vertical components of the initial velocity vector of the baseball. (Round to two decimal places.)

**47.** A bullet is fired with an initial velocity of $1500$ ft/sec at an angle of $60^\circ$ with the horizontal. Find the horizontal and vertical components of the velocity vector of the bullet. (Round to two decimal places.)

![This figure is the first quadrant of a coordinate system. There is a vector from the origin that is labeled “v sub 0 = 1500 feet per second.” The angle between the x-axis and the vector is 60 degrees.](images/CNX_Calc_Figure_12_01_208.jpg)

**Solution.** The horizontal and vertical components are $750$ ft/sec and $1299.04$ ft/sec, respectively.

**48.** **[T]** A 65-kg sprinter exerts a force of $798$ N at a $19^\circ$ angle with respect to the ground on the starting block at the instant a race begins. Find the horizontal component of the force. (Round to two decimal places.)

**49.** **[T]** Two forces, a horizontal force of $45$ lb and another of $52$ lb, act on the same object. The angle between these forces is $25^\circ .$ Find the magnitude and direction angle from the positive *x*-axis of the resultant force that acts on the object. (Round to two decimal places.)

![This figure has two vectors with the same initial point. The first vector is labeled “52 lb” and the second vector is labeled “45 lb.” The angle between the vectors is 25 degrees.](images/CNX_Calc_Figure_12_01_202.jpg)

**Solution.** The magnitude of resultant force is $94.71$ lb; the direction angle is $13.42^\circ .$

**50.** **[T]** Two forces, a vertical force of $26$ lb and another of $45$ lb, act on the same object. The angle between these forces is $55^\circ .$ Find the magnitude and direction angle from the positive *x*-axis of the resultant force that acts on the object. (Round to two decimal places.)

**51.** **[T]** Three forces act on object. Two of the forces have the magnitudes $58$ N and $27$ N, and make angles $53^\circ$ and $152^\circ ,$ respectively, with the positive *x*-axis. Find the magnitude and the direction angle from the positive *x*-axis of the third force such that the resultant force acting on the object is zero. (Round to two decimal places.)

**Solution.** The magnitude of the third vector is $60.03$ N; the direction angle is $259.38^\circ .$

**52.** Three forces with magnitudes $80$ lb, $120$ lb, and $60$ lb act on an object at angles of $45^\circ ,$ $60^\circ$ and $30^\circ ,$ respectively, with the positive *x*-axis. Find the magnitude and direction angle from the positive *x*-axis of the resultant force. (Round to two decimal places.)

![This figure is the first quadrant of a coordinate system. There are three vectors, all with the origin as the initial point. The first vector is labeled “60 lb” and makes an angle of 30 degrees with the x-axis. The second vector is labeled “80 lb” and makes an angle of 45 degrees with the x-axis. The third vector is labeled “120 lb” and makes a 60 degree angle with the x-axis.](images/CNX_Calc_Figure_12_01_203.jpg)

**53.** **[T]** An airplane is flying in the direction of $43^\circ$ east of north (also abbreviated as $\text{N}43\text{E})$ at a speed of $550$ mph. A wind with speed $25$ mph comes from the southwest at a bearing of $\text{N}15\text{E}.$ What are the ground speed and new direction of the airplane?

![This figure is the first quadrant of a coordinate system. There are two vectors both of which have the origin as the initial point. The first vector is labeled “550 miles per hour” and has an angle of 43 degrees from the y-axis. There is also an image of an airplane at the end of the vector. The second vector is labeled “25 miles per hour” and has an angle of 15 degrees from the y-axis.](images/CNX_Calc_Figure_12_01_204.jpg)

**Solution.** The new ground speed of the airplane is $572.19$ mph; the new direction is $\text{N}41.82\text{E}.$

**54.** **[T]** A boat is traveling in the water at $30$ mph in a direction of $\text{N}20\text{E}$ (that is, $20^\circ$ east of north). A strong current is moving at $15$ mph in a direction of $\text{N}45\text{E}.$ What are the new speed and direction of the boat?

![This figure is the first quadrant of a coordinate system. There are two vectors both of which have the origin as the initial point. The first vector is labeled “15” and has an angle of 45 degrees from the y-axis. The second vector is labeled “30” and has an angle of 20 degrees from the y-axis. There is also an image of a boat at the end of the vector.](images/CNX_Calc_Figure_12_01_205.jpg)

**55.** **[T]** A 50-lb weight is hung by a cable so that the two portions of the cable make angles of $40^\circ$ and $53^\circ ,$ respectively, with the horizontal. Find the magnitudes of the forces of tension ${\text{T}}_{1}$ and ${\text{T}}_{2}$ in the cables if the resultant force acting on the object is zero. (Round to two decimal places.)

![This figure is a horizontal line with two vectors below the line formina a triangle with the line. The vectors point toward the ends of the line. The angle between the horizontal line and the first vector is 40 degrees. The angle between the horizontal line and the second vector is 53 degrees. At the point where the two vectors meet is a rectangle labeled “50 lb.”](images/CNX_Calc_Figure_12_01_206.jpg)

**Solution.** $\| {\mathbf{\text{T}}}_{1}\| =30.13\;\text{lb},$ $\| {\mathbf{\text{T}}}_{2}\| =38.35\;\text{lb}$

**56.** **[T]** A 62-lb weight hangs from a rope that makes the angles of $29^\circ$ and $61^\circ ,$ respectively, with the horizontal. Find the magnitudes of the forces of tension ${\text{T}}_{1}$ and ${\text{T}}_{2}$ in the cables if the resultant force acting on the object is zero. (Round to two decimal places.)

**57.** **[T]** A 1500-lb boat is parked on a ramp that makes an angle of $30^\circ$ with the horizontal. The boat’s weight vector points downward and is a sum of two vectors: a horizontal vector ${\text{v}}_{1}$ that is parallel to the ramp and a vertical vector ${\text{v}}_{2}$ that is perpendicular to the inclined surface. The magnitudes of vectors ${\text{v}}_{1}$ and ${\text{v}}_{2}$ are the horizontal and vertical component, respectively, of the boat’s weight vector. Find the magnitudes of ${\text{v}}_{1}$ and ${\text{v}}_{2}.$ (Round to the nearest integer.)

![This figure shows a right triangle. The angle between the horizontal base and the hypotenuse is 30 degrees. On the hypotenuse is the image of a boat. From center of the boat there are three vectors. Two of the vectors are orthogonal with one in the direction of the boat and the other below the boat. The third vector is down, perpendicular to the vertical side.](images/CNX_Calc_Figure_12_01_209.jpg)

**Solution.** $\| {\text{v}}_{1}\| =750$ lb, $\| {\text{v}}_{2}\| =1299$ lb

**58.** **[T]** An 85-lb box is at rest on a $26^\circ$ incline. Determine the magnitude of the force parallel to the incline necessary to keep the box from sliding. (Round to the nearest integer.)

**59.** A guy-wire supports a pole that is  
  $75$ ft high. One end of the wire is attached to the top of the pole and the other end is anchored to the ground $50$ ft from the base of the pole. Determine the horizontal and vertical components of the force of tension in the wire if its magnitude is $50$ lb. (Round to the nearest integer.)

![This figure is a tower with a guy wire from the top to the ground. The tower, guy wire, and the ground form a right triangle. The base is labeled “50 feet” and is horizontal. The other side is labeled “75 feet” and is vertical. This side is the tower.](images/CNX_Calc_Figure_12_01_210.jpg)

**Solution.** The two horizontal and vertical components of the force of tension are $28$ lb and $42$ lb, respectively.

**60.** A telephone pole guy-wire has an angle of elevation of $35^\circ$ with respect to the ground. The force of tension in the guy-wire is $120$ lb. Find the horizontal and vertical components of the force of tension. (Round to the nearest integer.)

### Key Terms

- **component** — a scalar that describes either the vertical or horizontal direction of a vector
- **equivalent vectors** — vectors that have the same magnitude and the same direction
- **initial point** — the starting point of a vector
- **magnitude** — the length of a vector
- **normalization** — using scalar multiplication to find a unit vector with a given direction
- **parallelogram method** — a method for finding the sum of two vectors; position the vectors so they share the same initial point; the vectors then form two adjacent sides of a parallelogram; the sum of the vectors is the diagonal of that parallelogram
- **scalar** — a real number
- **scalar multiplication** — a vector operation that defines the product of a scalar and a vector
- **standard-position vector** — a vector with initial point $(0,0)$
- **standard unit vectors** — unit vectors along the coordinate axes: $\mathbf{\text{i}}=\langle 1,0\rangle ,\mathbf{\text{j}}=\langle 0,1\rangle$
- **terminal point** — the endpoint of a vector
- **triangle inequality** — the length of any side of a triangle is less than the sum of the lengths of the other two sides
- **triangle method** — a method for finding the sum of two vectors; position the vectors so the terminal point of one vector is the initial point of the other; these vectors then form two sides of a triangle; the sum of the vectors is the vector that forms the third side; the initial point of the sum is the initial point of the first vector; the terminal point of the sum is the terminal point of the second vector
- **unit vector** — a vector with margnitude $1$
- **vector** — a mathematical object that has both magnitude and direction
- **vector addition** — a vector operation that defines the sum of two vectors
- **vector difference** — the vector difference $\mathbf{\text{v}}-\mathbf{\text{w}}$ is defined as $\mathbf{v+}(-\mathbf{\text{w}})=\mathbf{v+}(-1)\mathbf{\text{w}}$
- **vector sum** — the sum of two vectors, $\mathbf{\text{v}}$ and $\mathbf{\text{w}},$ can be constructed graphically by placing the initial point of $\mathbf{\text{w}}$ at the terminal point of $\mathbf{\text{v}};$ then the vector sum $\mathbf{v+w}$ is the vector with an initial point that coincides with the initial point of $\mathbf{\text{v}},$ and with a terminal point that coincides with the terminal point of $\mathbf{\text{w}}$
- **zero vector** — the vector with both initial point and terminal point $(0,0)$


## 2.2. Vectors in Three Dimensions


**Learning Objectives.**

- Describe three-dimensional space mathematically.
- Locate points in space using coordinates.
- Write the distance formula in three dimensions.
- Write the equations for simple planes and spheres.
- Perform vector operations in ${ℝ}^{3}.$

Vectors are useful tools for solving two-dimensional problems. Life, however, happens in three dimensions. To expand the use of vectors to more realistic applications, it is necessary to create a framework for describing three-dimensional space. For example, although a two-dimensional map is a useful tool for navigating from one place to another, in some cases the topography of the land is important. Does your planned route go through the mountains? Do you have to cross a river? To appreciate fully the impact of these geographic features, you must use three dimensions. This section presents a natural extension of the two-dimensional Cartesian coordinate plane into three dimensions.

### Three-Dimensional Coordinate Systems

As we have learned, the two-dimensional rectangular coordinate system contains two perpendicular axes: the horizontal *x*-axis and the vertical *y*-axis. We can add a third dimension, the *z*-axis, which is perpendicular to both the *x*-axis and the *y*-axis. We call this system the three-dimensional rectangular coordinate system. It represents the three dimensions we encounter in real life.

> **Definition.** The *three-dimensional rectangular coordinate system* consists of three perpendicular axes: the *x*-axis, the *y*-axis, the *z*-axis, and an origin at the point of intersection (0) of the axes. Because each axis is a number line representing all real numbers in $ℝ,$ the three-dimensional system is often denoted by ${ℝ}^{3}.$

In Figure 2.22(a), the positive *z*-axis is shown above the plane containing the *x*- and *y*-axes. The positive *x*-axis appears to the left and the positive *y*-axis is to the right. A natural question to ask is: How was arrangement determined? The system displayed follows the *right-hand rule*. If we take our right hand and align the fingers with the positive *x*-axis, then curl the fingers so they point in the direction of the positive *y*-axis, our thumb points in the direction of the positive *z*-axis. In this text, we always work with coordinate systems set up in accordance with the right-hand rule. Some systems do follow a left-hand rule, but the right-hand rule is considered the standard representation.

![(a) We can extend the two-dimensional rectangular coordinate system by adding a third axis, the *z*-axis, that is perpendicular to both the *x*-axis and the *y*-axis. (b) The right-hand rule is used to determine the placement of the coordinate axes in the standard Cartesian plane.](images/CNX_Calc_Figure_12_02_001.jpg)

In two dimensions, we describe a point in the plane with the coordinates $(x,y).$ Each coordinate describes how the point aligns with the corresponding axis. In three dimensions, a new coordinate, $z,$ is appended to indicate alignment with the *z*-axis: $(x,y,z).$ A point in space is identified by all three coordinates (Figure 2.23). To plot the point $(x,y,z),$ go *x* units along the *x*-axis, then $y$ units in the direction of the *y*-axis, then $z$ units in the direction of the *z*-axis.

![To plot the point $(x,y,z)$ go $x$ units along the *x*-axis, then $y$ units in the direction of the *y*-axis, then $z$ units in the direction of the *z*-axis.](images/CNX_Calc_Figure_12_02_002.jpg)

**Example 2.11.** *Locating Points in Space.* Sketch the point $(1,-2,3)$ in three-dimensional space.

**Solution.** To sketch a point, start by sketching three sides of a rectangular prism along the coordinate axes: one unit in the positive $x$ direction, $2$ units in the negative $y$ direction, and $3$ units in the positive $z$ direction. Complete the prism to plot the point (Figure 2.24).

![Sketching the point $(1,-2,3).$](images/CNX_Calc_Figure_12_02_003.jpg)

**Checkpoint 2.11.** Sketch the point $(-2,3,-1)$ in three-dimensional space.

**Solution.**

![This figure is the 3-dimensional coordinate system. In the first octant there is a rectangular solid drawn. One corner is labeled (-2, 3, -1).](images/CNX_Calc_Figure_12_02_004.jpg)

**Hint.** Start by sketching the coordinate axes. Then sketch a rectangular prism to help find the point in space.

In two-dimensional space, the coordinate plane is defined by a pair of perpendicular axes. These axes allow us to name any location within the plane. In three dimensions, we define *coordinate planes* by the coordinate axes, just as in two dimensions. There are three axes now, so there are three intersecting pairs of axes. Each pair of axes forms a coordinate plane: the *xy*-plane, the *xz*-plane, and the *yz*-plane (Figure 2.25). We define the *xy*-plane formally as the following set: $\{(x,y,0):x,y\in ℝ\}.$ Similarly, the *xz*-plane and the *yz*-plane are defined as $\{(x,0,z):x,z\in ℝ\}$ and $\{(0,y,z):y,z\in ℝ\},$ respectively.

To visualize this, imagine you’re building a house and are standing in a room with only two of the four walls finished. (Assume the two finished walls are adjacent to each other.) If you stand with your back to the corner where the two finished walls meet, facing out into the room, the floor is the *xy*-plane, the wall to your right is the *xz*-plane, and the wall to your left is the *yz*-plane.

![The plane containing the *x*- and *y*-axes is called the *xy*-plane. The plane containing the *x*- and *z*-axes is called the *xz*-plane, and the *y*- and *z*-axes define the *yz*-plane.](images/CNX_Calc_Figure_12_02_005.jpg)

In two dimensions, the coordinate axes partition the plane into four quadrants. Similarly, the coordinate planes divide space between them into eight regions about the origin, called *octants*. The octants fill ${ℝ}^{3}$ in the same way that quadrants fill ${ℝ}^{2},$ as shown in Figure 2.26.

![Points that lie in octants have three nonzero coordinates.](images/CNX_Calc_Figure_12_02_006.jpg)

Most work in three-dimensional space is a comfortable extension of the corresponding concepts in two dimensions. In this section, we use our knowledge of circles to describe spheres, then we expand our understanding of vectors to three dimensions. To accomplish these goals, we begin by adapting the distance formula to three-dimensional space.

If two points lie in the same coordinate plane, then it is straightforward to calculate the distance between them. We know that the distance $d$ between two points $({x}_{1},{y}_{1})$ and $({x}_{2},{y}_{2})$ in the *xy*-coordinate plane is given by the formula

$$d=\sqrt{{({x}_{2}-{x}_{1})}^{2}+{({y}_{2}-{y}_{1})}^{2}}.$$

The formula for the distance between two points in space is a natural extension of this formula.

> **The Distance between Two Points in Space.** The distance $d$ between points $({x}_{1},{y}_{1},{z}_{1})$ and $({x}_{2},{y}_{2},{z}_{2})$ is given by the formula
> $$d=\sqrt{{({x}_{2}-{x}_{1})}^{2}+{({y}_{2}-{y}_{1})}^{2}+{({z}_{2}-{z}_{1})}^{2}}.$$

The proof of this theorem is left as an exercise. (*Hint:* First find the distance ${d}_{1}$ between the points $({x}_{1},{y}_{1},{z}_{1})$ and $({x}_{2},{y}_{2},{z}_{1})$ as shown in Figure 2.27.)

![The distance between ${P}_{1}$ and ${P}_{2}$ is the length of the diagonal of the rectangular prism having ${P}_{1}$ and ${P}_{2}$ as opposite corners.](images/CNX_Calc_Figure_12_02_007.jpg)

**Example 2.12.** *Distance in Space.* Find the distance between points ${P}_{1}=(3,-1,5)$ and ${P}_{2}=(2,1,-1).$

![Find the distance between the two points.](images/CNX_Calc_Figure_12_02_012.jpg)

**Solution.** Substitute values directly into the distance formula:

$$\begin{matrix}d({P}_{1},{P}_{2}) & =\sqrt{{({x}_{2}-{x}_{1})}^{2}+{({y}_{2}-{y}_{1})}^{2}+{({z}_{2}-{z}_{1})}^{2}}\\ & =\sqrt{{(2-3)}^{2}+{(1-(-1))}^{2}+{(-1-5)}^{2}}\\ & =\sqrt{(-1{)}^{2}+{2}^{2}+{(-6)}^{2}}\\ & =\sqrt{41}.\end{matrix}$$

**Checkpoint 2.12.** Find the distance between points ${P}_{1}=(1,-5,4)$ and ${P}_{2}=(4,-1,-1).$

**Solution.** $5\sqrt{2}$

**Hint.** $d=\sqrt{{({x}_{2}-{x}_{1})}^{2}+{({y}_{2}-{y}_{1})}^{2}+{({z}_{2}-{z}_{1})}^{2}}$

Before moving on to the next section, let’s get a feel for how ${ℝ}^{3}$ differs from ${ℝ}^{2}.$ For example, in ${ℝ}^{2},$ lines that are not parallel must always intersect. This is not the case in ${ℝ}^{3}.$ For example, consider the line shown in Figure 2.29. These two lines are not parallel, nor do they intersect.

![These two lines are not parallel, but still do not intersect.](images/CNX_Calc_Figure_12_02_013.jpg)

You can also have circles that are interconnected but have no points in common, as in Figure 2.30.

![These circles are interconnected, but have no points in common.](images/CNX_Calc_Figure_12_02_014.jpg)

We have a lot more flexibility working in three dimensions than we do if we stick with only two dimensions.

### Writing Equations in ℝ³

Now that we can represent points in space and find the distance between them, we can learn how to write equations of geometric objects such as lines, planes, and curved surfaces in ${ℝ}^{3}.$ First, we start with a simple equation. Compare the graphs of the equation $x=0$ in $ℝ,{ℝ}^{2},\;\text{and}\;{ℝ}^{3}$ (Figure 2.31). From these graphs, we can see the same equation can describe a point, a line, or a plane.

![(a) In $ℝ,$ the equation $x=0$ describes a single point. (b) In ${ℝ}^{2},$ the equation $x=0$ describes a line, the *y*-axis. (c) In ${ℝ}^{3},$ the equation $x=0$ describes a plane, the *yz*-plane.](images/CNX_Calc_Figure_12_02_008.jpg)

In space, the equation $x=0$ describes all points $(0,y,z).$ This equation defines the *yz*-plane. Similarly, the *xy*-plane contains all points of the form $(x,y,0).$ The equation $z=0$ defines the *xy*-plane and the equation $y=0$ describes the *xz*-plane (Figure 2.32).

![(a) In space, the equation $z=0$ describes the *xy*-plane. (b) All points in the *xz*-plane satisfy the equation $y=0.$](images/CNX_Calc_Figure_12_02_009.jpg)

Understanding the equations of the coordinate planes allows us to write an equation for any plane that is parallel to one of the coordinate planes. When a plane is parallel to the *xy*-plane, for example, the *z*-coordinate of each point in the plane has the same constant value. Only the *x*- and *y*-coordinates of points in that plane vary from point to point.

> **Rule: Equations of Planes Parallel to Coordinate Planes.**
> 1. The plane in space that is parallel to the *xy*-plane and contains point $(a,b,c)$ can be represented by the equation $z=c.$
> 2. The plane in space that is parallel to the *xz*-plane and contains point $(a,b,c)$ can be represented by the equation $y=b.$
> 3. The plane in space that is parallel to the *yz*-plane and contains point $(a,b,c)$ can be represented by the equation $x=a.$

**Example 2.13.** *Writing Equations of Planes Parallel to Coordinate Planes.* 1. Write an equation of the plane passing through point $(3,11,7)$ that is parallel to the *yz*-plane.
2. Find an equation of the plane passing through points $(6,-2,9),$ $(0,-2,4),$ and $(1,-2,-3).$

**Solution.** 1. When a plane is parallel to the *yz*-plane, only the *y*- and *z*-coordinates may vary. The *x*-coordinate has the same constant value for all points in this plane, so this plane can be represented by the equation $x=3.$
2. Each of the points $(6,-2,9),$ $(0,-2,4),$ and $(1,-2,-3)$ has the same *y*-coordinate. This plane can be represented by the equation $y=-2.$

**Checkpoint 2.13.** Write an equation of the plane passing through point $(1,-6,-4)$ that is parallel to the *xy*-plane.

**Solution.** $z=-4$

**Hint.** If a plane is parallel to the *xy*-plane, the *z*-coordinates of the points in that plane do not vary.

As we have seen, in ${ℝ}^{2}$ the equation $x=5$ describes the vertical line passing through point $(5,0).$ This line is parallel to the *y*-axis. In a natural extension, the equation $x=5$ in ${ℝ}^{3}$ describes the plane passing through point $(5,0,0),$ which is parallel to the *yz*-plane. Another natural extension of a familiar equation is found in the equation of a sphere.

> **Definition.** A *sphere* is the set of all points in space equidistant from a fixed point, the center of the sphere (Figure 2.33), just as the set of all points in a plane that are equidistant from the center represents a circle. In a sphere, as in a circle, the distance from the center to a point on the sphere is called the *radius*.

![Each point $(x,y,z)$ on the surface of a sphere is $r$ units away from the center $(a,b,c).$](images/CNX_Calc_Figure_12_02_010.jpg)

The equation of a circle is derived using the distance formula in two dimensions. In the same way, the equation of a sphere is based on the three-dimensional formula for distance.

> **Rule: Equation of a Sphere.** The sphere with center $(a,b,c)$ and radius $r$ can be represented by the equation
> $${(x-a)}^{2}+{(y-b)}^{2}+{(z-c)}^{2}={r}^{2}.$$
> This equation is known as the *standard equation of a sphere*.

**Example 2.14.** *Finding an Equation of a Sphere.* Find the standard equation of the sphere with center $(10,7,4)$ and point $(-1,3,-2),$ as shown in Figure 2.34.

![The sphere centered at $(10,7,4)$ containing point $(-1,3,-2).$](images/CNX_Calc_Figure_12_02_015.jpg)

**Solution.** Use the distance formula to find the radius $r$ of the sphere:

$$\begin{matrix}r & =\sqrt{{(-1-10)}^{2}+{(3-7)}^{2}+{(-2-4)}^{2}}\\ & =\sqrt{{(-11)}^{2}+{(-4)}^{2}+{(-6)}^{2}}\\ & =\sqrt{173}.\end{matrix}$$

The standard equation of the sphere is

$${(x-10)}^{2}+{(y-7)}^{2}+{(z-4)}^{2}=173.$$

**Checkpoint 2.14.** Find the standard equation of the sphere with center $(-2,4,-5)$ containing point $(4,4,-1).$

**Solution.** ${(x+2)}^{2}+{(y-4)}^{2}+{(z+5)}^{2}=52$

**Hint.** First use the distance formula to find the radius of the sphere.

**Example 2.15.** *Finding the Equation of a Sphere.* Let $P=(-5,2,3)$ and $Q=(3,4,-1),$ and suppose line segment $PQ$ forms the diameter of a sphere (Figure 2.35). Find an equation of the sphere.

![Line segment $PQ.$](images/CNX_Calc_Figure_12_02_016.jpg)

**Solution.** Since $PQ$ is a diameter of the sphere, we know the center of the sphere is the midpoint of $PQ.$ Then,

$$\begin{matrix}C & =(\frac{-5+3}{2},\frac{2+4}{2},\frac{3+(-1)}{2})\\ & =(-1,3,1).\end{matrix}$$

Furthermore, we know the radius of the sphere is half the length of the diameter. This gives

$$\begin{matrix}r & =\frac{1}{2}\sqrt{{(-5-3)}^{2}+{(2-4)}^{2}+{(3-(-1))}^{2}}\\ & =\frac{1}{2}\sqrt{64+4+16}\\ & =\sqrt{21}.\end{matrix}$$

Then, the equation of the sphere is ${(x+1)}^{2}+{(y-3)}^{2}+{(z-1)}^{2}=21.$

**Checkpoint 2.15.** Find an equation of the sphere with diameter $PQ,$ where $P=(2,-1,-3)$ and $Q=(-2,5,-1).$

**Solution.** ${x}^{2}+{(y-2)}^{2}+{(z+2)}^{2}=14$

**Hint.** Find the midpoint of the diameter first.

**Example 2.16.** *Graphing Other Equations in Three Dimensions.* Describe the set of points that satisfies $(x-4)(z-2)=0,$ and graph the set.

**Solution.** We must have either $x-4=0$ or $z-2=0,$ so the set of points forms the two planes $x=4$ and $z=2$ (Figure 2.36).

![The set of points satisfying $(x-4)(z-2)=0$ forms the two planes $x=4$ and $z=2.$](images/CNX_Calc_Figure_12_02_017.jpg)

**Checkpoint 2.16.** Describe the set of points that satisfies $(y+2)(z-3)=0,$ and graph the set.

**Solution.** The set of points forms the two planes $y=-2$ and $z=3.$

![This figure is the 3-dimensional coordinate system. It has two intersecting planes drawn. The first is the x z-plane. The second is parallel to the y z-plane at the value of z = 3. They are perpendicular to each other.](images/CNX_Calc_Figure_12_02_018.jpg)

**Hint.** One of the factors must be zero.

**Example 2.17.** *Graphing Other Equations in Three Dimensions.* Describe the set of points in three-dimensional space that satisfies ${(x-2)}^{2}+{(y-1)}^{2}=4,$ and graph the set.

**Solution.** The *x*- and *y*-coordinates form a circle in the *xy*-plane of radius $2,$ centered at $(2,1).$ Since there is no restriction on the *z*-coordinate, the three-dimensional result is a circular cylinder of radius $2$ centered on the line with $x=2\;\text{and}\;y=1.$ The cylinder extends indefinitely in the *z*-direction (Figure 2.37).

![The set of points satisfying ${(x-2)}^{2}+{(y-1)}^{2}=4.$ This is a cylinder of radius $2$ centered on the line with $x=2\;\text{and}\;y=1.$](images/CNX_Calc_Figure_12_02_019.jpg)

**Checkpoint 2.17.** Describe the set of points in three dimensional space that satisfies ${x}^{2}+{(z-2)}^{2}=16,$ and graph the surface.

**Solution.** A cylinder of radius 4 centered on the line with $x=0\;\text{and}\;z=2.$

![This figure is the 3-dimensional coordinate system. It has a cylinder parallel to the y-axis and centered around the y-axis.](images/CNX_Calc_Figure_12_02_020.jpg)

**Hint.** Think about what happens if you plot this equation in two dimensions in the *xz*-plane.

### Working with Vectors in ℝ³

Just like two-dimensional vectors, three-dimensional vectors are quantities with both magnitude and direction, and they are represented by directed line segments (arrows). With a three-dimensional vector, we use a three-dimensional arrow.

Three-dimensional vectors can also be represented in component form. The notation $\mathbf{\text{v}}=\langle x,y,z\rangle$ is a natural extension of the two-dimensional case, representing a vector with the initial point at the origin, $(0,0,0),$ and terminal point $(x,y,z).$ The zero vector is $\mathbf{0}=\langle 0,0,0\rangle .$ So, for example, the three dimensional vector $\mathbf{\text{v}}=\langle 2,4,1\rangle$ is represented by a directed line segment from point $(0,0,0)$ to point $(2,4,1)$ (Figure 2.38).

![Vector $\mathbf{\text{v}}=\langle 2,4,1\rangle$ is represented by a directed line segment from point $(0,0,0)$ to point $(2,4,1).$](images/CNX_Calc_Figure_12_02_021.jpg)

Vector addition and scalar multiplication are defined analogously to the two-dimensional case. If $\mathbf{\text{v}}=\langle {x}_{1},{y}_{1},{z}_{1}\rangle$ and $\mathbf{\text{w}}=\langle {x}_{2},{y}_{2},{z}_{2}\rangle$ are vectors, and $k$ is a scalar, then

$$\mathbf{\text{v}}+\mathbf{\text{w}}=\langle {x}_{1}+{x}_{2},{y}_{1}+{y}_{2},{z}_{1}+{z}_{2}\rangle \;\text{and}\;k\mathbf{\text{v}}=\langle k{x}_{1},k{y}_{1},k{z}_{1}\rangle .$$

If $k=-1,$ then $k\mathbf{\text{v}}=(-1)\mathbf{\text{v}}$ is written as $-\mathbf{\text{v}},$ and vector subtraction is defined by $\mathbf{\text{v}}-\mathbf{w=v+}(-\mathbf{\text{w}})\mathbf{=v+}(-1)\mathbf{\text{w}}.$

The standard unit vectors extend easily into three dimensions as well—$\mathbf{\text{i}}=\langle 1,0,0\rangle ,$ $\mathbf{\text{j}}=\langle 0,1,0\rangle ,$ and $\mathbf{\text{k}}=\langle 0,0,1\rangle$—and we use them in the same way we used the standard unit vectors in two dimensions. Thus, we can represent a vector in ${ℝ}^{3}$ in the following ways:

$$\mathbf{\text{v}}=\langle x,y,z\rangle =x\mathbf{\text{i}}+y\mathbf{\text{j}}+z\mathbf{\text{k}}.$$

**Example 2.18.** *Vector Representations.* Let $\overset{\to }{PQ}$ be the vector with initial point $P=(3,12,6)$ and terminal point $Q=(-4,-3,2)$ as shown in Figure 2.39. Express $\overset{\to }{PQ}$ in both component form and using standard unit vectors.

![The vector with initial point $P=(3,12,6)$ and terminal point $Q=(-4,-3,2).$](images/CNX_Calc_Figure_12_02_022.jpg)

**Solution.** In component form,

$$\begin{matrix}\overset{\to }{PQ} & =\langle {x}_{2}-{x}_{1},{y}_{2}-{y}_{1},{z}_{2}-{z}_{1}\rangle \\ & =\langle -4-3,-3-12,2-6\rangle =\langle -7,-15,-4\rangle .\end{matrix}$$

In standard unit form,

$$\overset{\to }{PQ}=-7\mathbf{\text{i}}-15\mathbf{\text{j}}-4\mathbf{\text{k}}.$$

**Checkpoint 2.18.** Let $S=(3,8,2)$ and $T=(2,-1,3).$ Express $\overset{\to }{ST}$ in component form and in standard unit form.

**Solution.** $\overset{\to }{ST}=\langle -1,-9,1\rangle =-\mathbf{\text{i}}-9\mathbf{\text{j}}+\mathbf{\text{k}}$

**Hint.** Write $\overset{\to }{ST}$ in component form first. $T$ is the terminal point of $\overset{\to }{ST}.$

As described earlier, vectors in three dimensions behave in the same way as vectors in a plane. The geometric interpretation of vector addition, for example, is the same in both two- and three-dimensional space (Figure 2.40).

![To add vectors in three dimensions, we follow the same procedures we learned for two dimensions.](images/CNX_Calc_Figure_12_02_011.jpg)

We have already seen how some of the algebraic properties of vectors, such as vector addition and scalar multiplication, can be extended to three dimensions. Other properties can be extended in similar fashion. They are summarized here for our reference.

> **Rule: Properties of Vectors in Space.** Let $\mathbf{\text{v}}=\langle {x}_{1},{y}_{1},{z}_{1}\rangle$ and $\mathbf{\text{w}}=\langle {x}_{2},{y}_{2},{z}_{2}\rangle$ be vectors, and let $k$ be a scalar.
> **Scalar multiplication:** $k\mathbf{\text{v}}=\langle k{x}_{1},k{y}_{1},k{z}_{1}\rangle$
> **Vector addition:** $\mathbf{\text{v}}+\mathbf{\text{w}}=\langle {x}_{1},{y}_{1},{z}_{1}\rangle +\langle {x}_{2},{y}_{2},{z}_{2}\rangle =\langle {x}_{1}+{x}_{2},{y}_{1}+{y}_{2},{z}_{1}+{z}_{2}\rangle$
> **Vector subtraction:** $\mathbf{\text{v}}-\mathbf{\text{w}}=\langle {x}_{1},{y}_{1},{z}_{1}\rangle -\langle {x}_{2},{y}_{2},{z}_{2}\rangle =\langle {x}_{1}-{x}_{2},{y}_{1}-{y}_{2},{z}_{1}-{z}_{2}\rangle$
> **Vector magnitude:** $\| \mathbf{\text{v}}\| =\sqrt{{x}_{1}{}^{2}+{y}_{1}{}^{2}+{z}_{1}{}^{2}}$
> **Unit vector in the direction of v:** $\frac{1}{\| \mathbf{\text{v}}\| }\mathbf{\text{v}}=\frac{1}{\| \mathbf{\text{v}}\| }\langle {x}_{1},{y}_{1},{z}_{1}\rangle =\langle \frac{{x}_{1}}{\| \mathbf{\text{v}}\| },\frac{{y}_{1}}{\| \mathbf{\text{v}}\| },\frac{{z}_{1}}{\| \mathbf{\text{v}}\| }\rangle ,$ if $\mathbf{\text{v}}\ne \mathbf{0}$

We have seen that vector addition in two dimensions satisfies the commutative, associative, and additive inverse properties. These properties of vector operations are valid for three-dimensional vectors as well. Scalar multiplication of vectors satisfies the distributive property, and the zero vector acts as an additive identity. The proofs to verify these properties in three dimensions are straightforward extensions of the proofs in two dimensions.

**Example 2.19.** *Vector Operations in Three Dimensions.* Let $\mathbf{\text{v}}=\langle -2,9,5\rangle$ and $\mathbf{\text{w}}=\langle 1,-1,0\rangle$ (Figure 2.41). Find the following vectors.

1. $3\mathbf{\text{v}}-2\mathbf{\text{w}}$
2. $5\| \mathbf{\text{w}}\|$
3. $\| 5\mathbf{\text{w}}\|$
4. A unit vector in the direction of $\mathbf{\text{v}}$
  images/CNX_Calc_Figure_12_02_023.jpg

**Solution.** 1. First, use scalar multiplication of each vector, then subtract:
  $$\begin{matrix}3\mathbf{\text{v}}-2\mathbf{\text{w}} & =3\langle -2,9,5\rangle -2\langle 1,-1,0\rangle \\ & =\langle -6,27,15\rangle -\langle 2,-2,0\rangle \\ & =\langle -6-2,27-(-2),15-0\rangle \\ & =\langle -8,29,15\rangle .\end{matrix}$$
2. Write the equation for the magnitude of the vector, then use scalar multiplication:
  $$5\| \mathbf{\text{w}}\| =5\sqrt{{1}^{2}+{(-1)}^{2}+{0}^{2}}=5\sqrt{2}.$$
3. First, use scalar multiplication, then find the magnitude of the new vector. Note that the result is the same as for part b.:
  $$\| 5\mathbf{\text{w}}\| =\| \langle 5,-5,0\rangle \| =\sqrt{{5}^{2}+{(-5)}^{2}+{0}^{2}}=\sqrt{50}=5\sqrt{2}.$$
4. Recall that to find a unit vector in two dimensions, we divide a vector by its magnitude. The procedure is the same in three dimensions:
  $$\begin{matrix}\frac{\mathbf{\text{v}}}{\| \mathbf{\text{v}}\| } & =\frac{1}{\| \mathbf{\text{v}}\| }\langle -2,9,5\rangle \\ & =\frac{1}{\sqrt{{(-2)}^{2}+{9}^{2}+{5}^{2}}}\langle -2,9,5\rangle \\ & =\frac{1}{\sqrt{110}}\langle -2,9,5\rangle \\ & =\langle \frac{-2}{\sqrt{110}},\frac{9}{\sqrt{110}},\frac{5}{\sqrt{110}}\rangle .\end{matrix}$$

**Checkpoint 2.19.** Let $\mathbf{\text{v}}=\langle -1,-1,1\rangle$ and $\mathbf{\text{w}}=\langle 2,0,1\rangle .$ Find a unit vector in the direction of $5\mathbf{\text{v}}+3\mathbf{\text{w}}.$

**Solution.** $\langle \frac{1}{3\sqrt{10}},-\frac{5}{3\sqrt{10}},\frac{8}{3\sqrt{10}}\rangle$

**Hint.** Start by writing $5\mathbf{\text{v}}+3\mathbf{\text{w}}$ in component form.

**Example 2.20.** *Throwing a Forward Pass.* A quarterback is standing on the football field preparing to throw a pass. His receiver is standing 20 yd down the field and 15 yd to the quarterback’s left. The quarterback throws the ball at a velocity of 60 mph toward the receiver at an upward angle of $30^\circ$ (see the following figure). Write the initial velocity vector of the ball, $\mathbf{\text{v}},$ in component form.

![This figure is an image of two football players with the first one throwing the football to the second one. There is a line segment from each player to the bottom of the image. The distance from the first player to the bottom of the image is 20 yards. The distance from the second player to the same point on the bottom of the image is 15 yards. The two line segments are perpendicular. There is a broken line segment from the first player to the second player. There is a vector from the first player. The angle between the broken line and the vector is 30 degrees.](images/CNX_Calc_Figure_12_02_024.jpg)

**Solution.** The first thing we want to do is find a vector in the same direction as the velocity vector of the ball. We then scale the vector appropriately so that it has the right magnitude. Consider the vector $\mathbf{\text{w}}$ extending from the quarterback’s arm to a point directly above the receiver’s head at an angle of $30^\circ$ (see the following figure). This vector would have the same direction as $\mathbf{\text{v}},$ but it may not have the right magnitude.

![This figure is the image of two football players with the first player throwing the football to the second player. The distance between the two players is represented with a broken line segment. There is a vector from the first player. The angle between the vector and the broken line segment is 30 degrees. There is a vertical broken line segment from the second player. Also, there is a right triangle formed from the two broken line segments and the vector from the first player is labeled “w” and is the hypotenuse.](images/CNX_Calc_Figure_12_02_025.jpg)

The receiver is 20 yd down the field and 15 yd to the quarterback’s left. Therefore, the straight-line distance from the quarterback to the receiver is

$$\text{Dist from QB to receiver}=\sqrt{{15}^{2}+{20}^{2}}=\sqrt{225+400}=\sqrt{625}=25\;\text{yd}.$$

We have $\frac{25}{\| \mathbf{\text{w}}\| }=\cos  \;30^\circ .$ Then the magnitude of $\mathbf{\text{w}}$ is given by

$$\| \mathbf{\text{w}}\| =\frac{25}{\cos  \;30^\circ }=\frac{25\cdot  2}{\sqrt{3}}=\frac{50}{\sqrt{3}}\;\text{yd}$$

and the vertical distance from the receiver to the terminal point of $\mathbf{\text{w}}$ is

$$\text{Vert dist from receiver to terminal point of}\;\mathbf{\text{w}}=\| \mathbf{\text{w}}\| \sin  \;30^\circ =\frac{50}{\sqrt{3}}\cdot  \frac{1}{2}=\frac{25}{\sqrt{3}}\;\text{yd}.$$

Then $\mathbf{\text{w}}=\langle 20,15,\frac{25}{\sqrt{3}}\rangle ,$ and has the same direction as $\mathbf{\text{v}}.$

Recall, though, that we calculated the magnitude of $\mathbf{\text{w}}$ to be $\| \mathbf{\text{w}}\| =\frac{50}{\sqrt{3}},$ and $\mathbf{\text{v}}$ has magnitude $60$ mph. So, we need to multiply vector $\mathbf{\text{w}}$ by an appropriate constant, $k.$ We want to find a value of $k$ so that $\| k\mathbf{\text{w}}\| =60$ mph. We have

$$\| k\mathbf{\text{w}}\| =k\| \mathbf{\text{w}}\| =k\frac{50}{\sqrt{3}}\;\text{mph,}$$

so we want

$$\begin{matrix}\\\\k\frac{50}{\sqrt{3}} & = & 60\\k & = & \frac{60\sqrt{3}}{50}\\k & = & \frac{6\sqrt{3}}{5}.\end{matrix}$$

Then

$$\mathbf{\text{v}}=k\mathbf{\text{w}}=k\langle 20,15,\frac{25}{\sqrt{3}}\rangle =\frac{6\sqrt{3}}{5}\langle 20,15,\frac{25}{\sqrt{3}}\rangle =\langle 24\sqrt{3},18\sqrt{3},30\rangle .$$

Let’s double-check that $\| \mathbf{\text{v}}\| =60.$ We have

$$\| \mathbf{\text{v}}\| =\sqrt{{(24\sqrt{3})}^{2}+{(18\sqrt{3})}^{2}+{(30)}^{2}}=\sqrt{1728+972+900}=\sqrt{3600}=60\;\text{mph}.$$

So, we have found the correct components for $\mathbf{\text{v}}.$

**Checkpoint 2.20.** Assume the quarterback and the receiver are in the same place as in the previous example. This time, however, the quarterback throws the ball at velocity of $40$ mph and an angle of $45^\circ .$ Write the initial velocity vector of the ball, $\mathbf{\text{v}},$ in component form.

**Solution.** $\mathbf{\text{v}}=\langle 16\sqrt{2},12\sqrt{2},20\sqrt{2}\rangle$

**Hint.** Follow the process used in the previous example.

### Key Concepts

- The three-dimensional coordinate system is built around a set of three axes that intersect at right angles at a single point, the origin. Ordered triples $(x,y,z)$ are used to describe the location of a point in space.
- The distance $d$ between points $({x}_{1},{y}_{1},{z}_{1})$ and $({x}_{2},{y}_{2},{z}_{2})$ is given by the formula
  $$d=\sqrt{{({x}_{2}-{x}_{1})}^{2}+{({y}_{2}-{y}_{1})}^{2}+{({z}_{2}-{z}_{1})}^{2}}.$$
- In three dimensions, the equations $x=a,y=b,\text{and}\;z=c$ describe planes that are parallel to the coordinate planes.
- The standard equation of a sphere with center $(a,b,c)$ and radius $r$ is
  $${(x-a)}^{2}+{(y-b)}^{2}+{(z-c)}^{2}={r}^{2}.$$
- In three dimensions, as in two, vectors are commonly expressed in component form, $\mathbf{\text{v}}=\langle x,y,z\rangle ,$ or in terms of the standard unit vectors, $x\mathbf{\text{i}}+y\mathbf{\text{j}}+z\mathbf{\text{k}}.$
- Properties of vectors in space are a natural extension of the properties for vectors in a plane. Let $\mathbf{\text{v}}=\langle {x}_{1},{y}_{1},{z}_{1}\rangle$ and $\mathbf{\text{w}}=\langle {x}_{2},{y}_{2},{z}_{2}\rangle$ be vectors, and let $k$ be a scalar.
  - **Scalar multiplication:** $k\mathbf{\text{v}}=\langle k{x}_{1},k{y}_{1},k{z}_{1}\rangle$
  - **Vector addition:** $\mathbf{\text{v}}+\mathbf{\text{w}}=\langle {x}_{1},{y}_{1},{z}_{1}\rangle +\langle {x}_{2},{y}_{2},{z}_{2}\rangle =\langle {x}_{1}+{x}_{2},{y}_{1}+{y}_{2},{z}_{1}+{z}_{2}\rangle$
  - **Vector subtraction:** $\mathbf{\text{v}}-\mathbf{\text{w}}=\langle {x}_{1},{y}_{1},{z}_{1}\rangle -\langle {x}_{2},{y}_{2},{z}_{2}\rangle =\langle {x}_{1}-{x}_{2},{y}_{1}-{y}_{2},{z}_{1}-{z}_{2}\rangle$
  - **Vector magnitude:** $\| \mathbf{\text{v}}\| =\sqrt{{x}_{1}{}^{2}+{y}_{1}{}^{2}+{z}_{1}{}^{2}}$
  - **Unit vector in the direction of v:** $\frac{\mathbf{\text{v}}}{\| \mathbf{\text{v}}\| }=\frac{1}{\| \mathbf{\text{v}}\| }\langle {x}_{1},{y}_{1},{z}_{1}\rangle =\langle \frac{{x}_{1}}{\| \mathbf{\text{v}}\| },\frac{{y}_{1}}{\| \mathbf{\text{v}}\| },\frac{{z}_{1}}{\| \mathbf{\text{v}}\| }\rangle ,$ $\mathbf{\text{v}}\ne \mathbf{0}$

### Key Equations

|  |  |
|---|---|
| **Distance between two points in space:** | $d=\sqrt{{({x}_{2}-{x}_{1})}^{2}+{({y}_{2}-{y}_{1})}^{2}+{({z}_{2}-{z}_{1})}^{2}}$ |
| **Sphere with center $(a,b,c)$ and radius *r*:** | ${(x-a)}^{2}+{(y-b)}^{2}+{(z-c)}^{2}={r}^{2}$ |

### Exercises

**1.** Consider a rectangular box with one of the vertices at the origin, as shown in the following figure. If point $A(2,3,5)$ is the opposite vertex to the origin, then find

1. the coordinates of the other six vertices of the box and
2. the length of the diagonal of the box determined by the vertices $O$ and $A.$

![This figure is the first octant of the 3-dimensional coordinate system. It has a point labeled “A(2, 3, 5)” drawn.](images/CNX_Calc_Figure_12_02_201.jpg)

**Solution.** a. $(2,0,5),(2,0,0),(2,3,0),(0,3,0),(0,3,5),(0,0,5);$ b. $\sqrt{38}$

**2.** Find the coordinates of point $P$ and determine its distance to the origin.

![This figure is the first octant of the 3-dimensional coordinate system. It has a point drawn at (2, 1, 1). The point is labeled “P.”](images/CNX_Calc_Figure_12_02_202.jpg)

For the following exercises, describe and graph the set of points that satisfies the given equation.

**3.** $(y-5)(z-6)=0$

**Solution.** A union of two planes: $y=5$ (a plane parallel to the *xz*-plane) and $z=6$ (a plane parallel to the *xy*-plane)

![This figure is the first octant of the 3-dimensional coordinate system. It has two planes drawn. The first plane is parallel to the x y-plane and is at z = 6. The second plane is parallel to the x z-plane and is at y = 5. The planes are perpendicular.](images/CNX_Calc_Figure_12_02_026.jpg)

**4.** $(z-2)(z-5)=0$

**5.** ${(y-1)}^{2}+{(z-1)}^{2}=1$

**Solution.** A cylinder of radius $1$ centered on the line $y=1,z=1$

![This figure is the first octant of the 3-dimensional coordinate system. It has a cylinder drawn. The axis of the cylinder is parallel to the x-axis.](images/CNX_Calc_Figure_12_02_028.jpg)

**6.** ${(x-2)}^{2}+{(z-5)}^{2}=4$

**7.** Write the equation of the plane passing through point $(1,1,1)$ that is parallel to the *xy*-plane.

**Solution.** $z=1$

**8.** Write the equation of the plane passing through point $(1,-3,2)$ that is parallel to the *xz*-plane.

**9.** Find an equation of the plane passing through points $(1,-3,-2),$ $(0,3,-2),$ and $(1,0,-2).$

**Solution.** $z=-2$

**10.** Find an equation of the plane passing through points $(1,9,2),$ $(1,3,6),$ and $(1,-7,8).$

For the following exercises, find an equation of the sphere in standard form that satisfies the given conditions.

**11.** Center $C(-1,7,4)$ and radius $4$

**Solution.** ${(x+1)}^{2}+{(y-7)}^{2}+{(z-4)}^{2}=16$

**12.** Center $C(-4,7,2)$ and radius $6$

**13.** Diameter $PQ,$ where $P(-1,5,7)$ and $Q(-5,2,9)$

**Solution.** ${(x+3)}^{2}+{(y-3.5)}^{2}+{(z-8)}^{2}=\frac{29}{4}$

**14.** Diameter $PQ,$ where $P(-16,-3,9)$ and $Q(-2,3,5)$

For the following exercises, find the center and radius of the sphere with an equation in general form that is given.

**15.** ${x}^{2}+{y}^{2}+{z}^{2}-4z+3=0$

**Solution.** Center $C(0,0,2)$ and radius $1$

**16.** ${x}^{2}+{y}^{2}+{z}^{2}-6x+8y-10z+25=0$

For the following exercises, express vector $\overset{\to }{PQ}$ with the initial point at $P$ and the terminal point at $Q$

1. in component form and
2. by using standard unit vectors.

**17.** $P(3,0,2)$ and $Q(-1,-1,4)$

**Solution.** a. $\overset{\to }{PQ}=\langle -4,-1,2\rangle ;$ b. $\overset{\to }{PQ}=-4\mathbf{\text{i}}-\mathbf{\text{j}}+2\mathbf{\text{k}}$

**18.** $P(0,10,5)$ and $Q(1,1,-3)$

**19.** $P(-2,5,-8)$ and $M(1,-7,4),$ where $M$ is the midpoint of the line segment $PQ$

**Solution.** a. $\overset{\to }{PQ}=\langle 6,-24,24\rangle ;$ b. $\overset{\to }{PQ}=6\mathbf{\text{i}}-24\text{j}+24\mathbf{\text{k}}$

**20.** $Q(0,7,-6)$ and $M(-1,3,2),$ where $M$ is the midpoint of the line segment $PQ$

**21.** Find terminal point $Q$ of vector $\overset{\to }{PQ}=\langle 7,-1,3\rangle$ with the initial point at $P(-2,3,5).$

**Solution.** $Q(5,2,8)$

**22.** Find initial point $P$ of vector $\overset{\to }{PQ}=\langle -9,1,2\rangle$ with the terminal point at $Q(10,0,-1).$

For the following exercises, use the given vectors $\mathbf{\text{a}}$ and $\mathbf{\text{b}}$ to find and express the vectors $\mathbf{\text{a}}+\text{b},$ $4\mathbf{\text{a}},$ and $-5\mathbf{\text{a}}+3\mathbf{\text{b}}$ in component form.

**23.** $\mathbf{\text{a}}=\langle -1,-2,4\rangle ,$ $\mathbf{\text{b}}=\langle -5,6,-7\rangle$

**Solution.** $\mathbf{\text{a}}+\text{b}=\langle -6,4,-3\rangle ,$ $4\mathbf{\text{a}}=\langle -4,-8,16\rangle ,$ $-5\mathbf{\text{a}}+3\mathbf{\text{b}}=\langle -10,28,-41\rangle$

**24.** $\mathbf{\text{a}}=\langle 3,-2,4\rangle ,$ $\mathbf{\text{b}}=\langle -5,6,-9\rangle$

**25.** $\mathbf{\text{a}}=-\mathbf{\text{k}},$ $\mathbf{\text{b}}=-\text{i}$

**Solution.** $\mathbf{\text{a}}+\text{b}=\langle -1,0,-1\rangle ,$ $4\mathbf{\text{a}}=\langle 0,0,-4\rangle ,$ $-5\mathbf{\text{a}}+3\mathbf{\text{b}}=\langle -3,0,5\rangle$

**26.** $\mathbf{\text{a}}=\mathbf{\text{i}}+\mathbf{\text{j}}+\mathbf{\text{k}},$ $\mathbf{\text{b}}=2\mathbf{\text{i}}-3\text{j}+2\mathbf{\text{k}}$

For the following exercises, vectors **u** and **v** are given. Find the magnitudes of vectors $\mathbf{\text{u}}-\mathbf{\text{v}}$ and $-2\mathbf{\text{u}}.$

**27.** $\mathbf{\text{u}}=2\mathbf{\text{i}}+3\mathbf{\text{j}}+4\mathbf{\text{k}},$ $\mathbf{\text{v}}=-\mathbf{\text{i}}+5\mathbf{\text{j}}-\mathbf{\text{k}}$

**Solution.** $\| \mathbf{\text{u}}-\mathbf{\text{v}}\| =\sqrt{38},$ $\| -2\mathbf{\text{u}}\| =2\sqrt{29}$

**28.** $\mathbf{\text{u}}=\mathbf{\text{i}}+\mathbf{\text{j}},$ $\mathbf{\text{v}}=\mathbf{\text{j}}-\mathbf{\text{k}}$

**29.** $\mathbf{\text{u}}=\langle 2\;\cos  \;t,-2\;\sin  \;t,3\rangle ,$ $\mathbf{\text{v}}=\langle 0,0,3\rangle ,$ where $t$ is a real number.

**Solution.** $\| \mathbf{\text{u}}-\mathbf{\text{v}}\| =2,$ $\| -2\mathbf{\text{u}}\| =2\sqrt{13}$

**30.** $\mathbf{\text{u}}=\langle 0,1,\;\sinh  \;t\rangle ,$ $\mathbf{\text{v}}=\langle 1,1,0\rangle ,$ where $t$ is a real number.

For the following exercises, find the unit vector in the direction of the given vector $\mathbf{\text{a}}$ and express it using standard unit vectors.

**31.** $\mathbf{\text{a}}=3\mathbf{\text{i}}-4\mathbf{\text{j}}$

**Solution.** $\mathbf{\text{a}}=\frac{3}{5}\mathbf{\text{i}}-\frac{4}{5}\mathbf{\text{j}}$

**32.** $\mathbf{\text{a}}=\langle 4,-3,6\rangle$

**33.** $\mathbf{\text{a}}=\overset{\to }{PQ},$ where $P(-2,3,1)$ and $Q(0,-4,4)$

**Solution.** $\langle \frac{2}{\sqrt{62}},-\frac{7}{\sqrt{62}},\frac{3}{\sqrt{62}}\rangle$

**34.** $\mathbf{\text{a}}=\overset{\to }{OP},$ where $P(-1,-1,1)$

**35.** $\mathbf{\text{a}}=\mathbf{\text{u}}-\mathbf{\text{v}}+\text{w},$ where $\mathbf{\text{u}}=\mathbf{\text{i}}-\mathbf{\text{j}}-\mathbf{\text{k}},$ $\mathbf{\text{v}}=2\mathbf{\text{i}}-\mathbf{\text{j}}+\mathbf{\text{k}},$ and $\mathbf{\text{w}}=-\mathbf{\text{i}}+\mathbf{\text{j}}+3\mathbf{\text{k}}$

**Solution.** $\langle -\frac{2}{\sqrt{6}},\frac{1}{\sqrt{6}},\frac{1}{\sqrt{6}}\rangle$

**36.** $\mathbf{\text{a}}=2\mathbf{\text{u}}+\mathbf{\text{v}}-\text{w},$ where $\mathbf{\text{u}}=\mathbf{\text{i}}-\mathbf{\text{k}},$ $\mathbf{\text{v}}=2\mathbf{\text{j}},$ and $\mathbf{\text{w}}=\mathbf{\text{i}}-\mathbf{\text{j}}$

**37.** Determine whether $\overset{\to }{AB}$ and $\overset{\to }{PQ}$ are equivalent vectors, where $A(1,1,1),B(3,3,3),P(1,4,5),$ and $Q(3,6,7).$

**Solution.** Equivalent vectors

**38.** Determine whether the vectors $\overset{\to }{AB}$ and $\overset{\to }{PQ}$ are equivalent, where $A(1,4,1),$ $B(-2,2,0),$ $P(2,5,7),$ and $Q(-3,2,1).$

For the following exercises, find vector $\mathbf{\text{u}}$ with a magnitude that is given and satisfies the given conditions.

**39.** $\mathbf{\text{v}}=\langle 7,-1,3\rangle ,$ $\| \mathbf{\text{u}}\| =10,$ $\mathbf{\text{u}}$ and $\mathbf{\text{v}}$ have the same direction

**Solution.** $\mathbf{\text{u}}=\langle \frac{70}{\sqrt{59}},-\frac{10}{\sqrt{59}},\frac{30}{\sqrt{59}}\rangle$

**40.** $\mathbf{\text{v}}=\langle 2,4,1\rangle ,$ $\| \mathbf{\text{u}}\| =15,$ $\mathbf{\text{u}}$ and $\mathbf{\text{v}}$ have the same direction

**41.** $\mathbf{\text{v}}=\langle 2\;\sin  \;t,2\;\cos  \;t,1\rangle ,$ $\| \mathbf{\text{u}}\| =2,$ $\mathbf{\text{u}}$ and $\mathbf{\text{v}}$ have opposite directions for any $t,$ where $t$ is a real number

**Solution.** $\mathbf{\text{u}}=\langle -\frac{4}{\sqrt{5}}\sin  \;t,-\frac{4}{\sqrt{5}}\cos  \;t,-\frac{2}{\sqrt{5}}\rangle$

**42.** $\mathbf{\text{v}}=\langle 3\;\sinh  \;t,0,3\rangle ,$ $\| \mathbf{\text{u}}\| =5,$ $\mathbf{\text{u}}$ and $\mathbf{\text{v}}$ have opposite directions for any $t,$ where $t$ is a real number

**43.** Determine a vector of magnitude $5$ in the direction of vector $\overset{\to }{AB},$ where $A(2,1,5)$ and $B(3,4,-7).$

**Solution.** $\langle \frac{5}{\sqrt{154}},\frac{15}{\sqrt{154}},-\frac{60}{\sqrt{154}}\rangle$

**44.** Find a vector of magnitude $2$ that points in the opposite direction than vector $\overset{\to }{AB},$ where $A(-1,-1,1)$ and $B(0,1,1).$ Express the answer in component form.

**45.** Consider the points $A(2,alpha,0),B(0,1,beta),$ and $C(1,1,beta),$ where $alpha$ and $beta$ are negative real numbers. Find $alpha$ and $beta$ such that $\| \overset{\to }{OA}-\overset{\to }{OB}+\overset{\to }{OC}\| =\| \overset{\to }{OB}\| =4.$

**Solution.** $alpha=-\sqrt{7},$ $beta=-\sqrt{15}$

**46.** Consider points $A(alpha,0,0),B(0,beta,0),$ and $C(alpha,beta,beta),$ where $alpha$ and $beta$ are positive real numbers. Find $alpha$ and $beta$ such that $\| \overset{-}{OA}+\overset{-}{OB}\| =\sqrt{2}\;\text{and}\;\| \overset{-}{OC}\| =\sqrt{3}.$

**47.** Let $P(x,y,z)$ be a point situated at an equal distance from points $A(1,-1,0)$ and $B(-1,2,1).$ Show that point $P$ lies on the plane of equation $-2x+3y+z=2.$

**48.** Let $P(x,y,z)$ be a point situated at an equal distance from the origin and point $A(4,1,2).$ Show that the coordinates of point $P$ satisfy the equation $8x+2y+4z=21.$

**49.** The points $A,B,$ and $C$ are collinear (in this order) if the relation $\| \overset{\to }{AB}\| +\| \overset{\to }{BC}\| =\| \overset{\to }{AC}\|$ is satisfied. Show that $A(5,3,-1),$ $B(-5,-3,1),$ and $C(-15,-9,3)$ are collinear points.

**50.** Show that points $A(1,0,1),$ $B(0,1,1),$ and $C(1,1,1)$ are not collinear.

**51.** **[T]** A force $\mathbf{\text{F}}$ of $50\;\text{N}$ acts on a particle in the direction of the vector $\overset{\to }{OP},$ where $P(3,4,0).$

1. Express the force as a vector in component form.
2. Find the angle between force $\mathbf{\text{F}}$ and the positive direction of the *x*-axis. Express the answer in degrees rounded to the nearest integer.

**Solution.** a. $\mathbf{\text{F}}=\langle 30,40,0\rangle ;$ b. $53^\circ$

**52.** **[T]** A force $\mathbf{\text{F}}$ of $40\;\text{N}$ acts on a box in the direction of the vector $\overset{\to }{OP},$ where $P(1,0,2).$

1. Express the force as a vector by using standard unit vectors.
2. Find the angle between force $\mathbf{\text{F}}$ and the positive direction of the *x*-axis.

**53.** If $\mathbf{\text{F}}$ is a force that moves an object from point ${P}_{1}({x}_{1},{y}_{1},{z}_{1})$ to another point ${P}_{2}({x}_{2},{y}_{2},{z}_{2}),$ then the displacement vector is defined as $\text{D}=({x}_{2}-{x}_{1})\mathbf{\text{i}}+({y}_{2}-{y}_{1})\text{j}+({z}_{2}-{z}_{1})\text{k}.$ A metal container is lifted $10$ m vertically by a constant force $\mathbf{\text{F}}.$ Express the displacement vector $\mathbf{\text{D}}$ by using standard unit vectors.

**Solution.** $\text{D}=10\mathbf{\text{k}}$

**54.** A box is pulled $4$ yd horizontally in the *x*-direction by a constant force $\mathbf{\text{F}}.$ Find the displacement vector in component form.

**55.** The sum of the forces acting on an object is called the *resultant* or *net force*. An object is said to be in static equilibrium if the resultant force of the forces that act on it is zero. Let ${\mathbf{\text{F}}}_{1}=\langle 10,6,3\rangle ,$ ${\mathbf{\text{F}}}_{2}=\langle 0,4,9\rangle ,$ and ${\mathbf{\text{F}}}_{3}=\langle 10,-3,-9\rangle$ be three forces acting on a box. Find the force ${\mathbf{\text{F}}}_{4}$ acting on the box such that the box is in static equilibrium. Express the answer in component form.

**Solution.** ${\mathbf{\text{F}}}_{4}=\langle -20,-7,-3\rangle$

**56.** **[T]** Let ${\mathbf{\text{F}}}_{k}=\langle 1,k,{k}^{2}\rangle ,$ $k=1\text{,...},n$ be $n$ forces acting on a particle, with $n\ge 2.$

1. Find the net force $\mathbf{\text{F}}=\sum_{k=1}^{n}{F}_{k}.$ Express the answer using standard unit vectors.
2. Use a computer algebra system (CAS) to find *n* such that $\| \text{F}\| <100.$

**57.** The force of gravity $\mathbf{\text{F}}$ acting on an object is given by $\mathbf{\text{F}}=m\mathbf{\text{g}},$ where *m* is the mass of the object (expressed in kilograms) and $\mathbf{\text{g}}$ is acceleration resulting from gravity, with $\| \text{g}\| =9.8$ $\text{N/kg}.$ A 2-kg disco ball hangs by a chain from the ceiling of a room.

1. Find the force of gravity $\mathbf{\text{F}}$ acting on the disco ball and find its magnitude.
2. Find the force of tension $\mathbf{\text{T}}$ in the chain and its magnitude. 
Express the answers using standard unit vectors.

![(credit: modification of work by Kenneth Lu, Flickr)](images/CNX_Calc_Figure_12_02_030.jpg)

**Solution.** a. $\mathbf{\text{F}}=-19.6\mathbf{\text{k}},$ $\| \text{F}\| =19.6$ N; b. $\text{T}=19.6\mathbf{\text{k}},$ $\| \text{T}\| =19.6$ N

**58.** A 5-kg pendant chandelier is designed such that the alabaster bowl is held by four chains of equal length, as shown in the following figure.

1. Find the magnitude of the force of gravity acting on the chandelier.
2. Find the magnitudes of the forces of tension for each of the four chains (assume chains are essentially vertical).

![This figure shows a light fixture hung from a ceiling, supported by 4 chains from the same point on the ceiling to four points spread evenly around the light fixture.](images/CNX_Calc_Figure_12_02_031.jpg)

**59.** **[T]** A 30-kg block of cement is suspended by three cables of equal length that are anchored at points $P(-2,0,0),$ $Q(1,\sqrt{3},0),$ and $R(1,-\sqrt{3},0).$ The load is located at $S(0,0,-2\sqrt{3}),$ as shown in the following figure. Let ${\mathbf{\text{F}}}_{1},$ ${\mathbf{\text{F}}}_{2},$ and ${\mathbf{\text{F}}}_{3}$ be the forces of tension resulting from the load in cables $RS,QS,$ and $PS,$ respectively.

1. Find the gravitational force $\mathbf{\text{F}}$ acting on the block of cement that counterbalances the sum ${\mathbf{\text{F}}}_{1}+{\text{F}}_{2}+{\text{F}}_{3}$ of the forces of tension in the cables.
2. Find forces ${\mathbf{\text{F}}}_{1},$ ${\mathbf{\text{F}}}_{2},$ and ${\mathbf{\text{F}}}_{3}.$ Express the answer in component form.

![This figure is the 3-dimensional coordinate system. It has 4 points drawn. The first point is labeled “P(-2, 0, 0).” The second point is labeled “R(1, -squareroot of 3, 0).” The third point is labeled “S(0, 0, -2squareroots of 3).” The fourth point is labeled “Q(1, squareroot of 3, 0).” There are line segments from P to S, from R to S, and from Q to S. At point S there is a box labeled “30 k g.”](images/CNX_Calc_Figure_12_02_204.jpg)

**Solution.** a. $\mathbf{\text{F}}=-294\mathbf{\text{k}}$ N; b. ${\mathbf{\text{F}}}_{1}=\langle -\frac{49\sqrt{3}}{3},49,-98\rangle ,$ ${\mathbf{\text{F}}}_{2}=\langle -\frac{49\sqrt{3}}{3},-49,-98\rangle ,$ and ${\mathbf{\text{F}}}_{3}=\langle \frac{98\sqrt{3}}{3},0,-98\rangle$ (each component is expressed in newtons)

**60.** Two soccer players are practicing for an upcoming game. One of them runs 10 m from point *A* to point *B*. She then turns left at $90^\circ$ and runs 10 m until she reaches point *C*. Then she kicks the ball with a speed of 10 m/sec at an upward angle of $45^\circ$ to her teammate, who is located at point *A*. Write the velocity of the ball in component form.

![This figure is the image of two soccer players. The first soccer player is at point A. The second player is at point C. There is a line segment from A to C. Ther is a vector from player C upwards labeled “v.” There is a vector from player A to the bottom of the image. The point at the bottom is labeled “B.” This vector is labeled “10m.” There is a vector from C to B labeled “10m.”](images/CNX_Calc_Figure_12_02_032.jpg)

**61.** Let $\text{r}(t)=\langle x(t),y(t),z(t)\rangle$ be the position vector of a particle at the time $t\in [0,T],$ where $x,y,$ and $z$ are smooth functions on $[0,T].$ The instantaneous velocity of the particle at time $t$ is defined by vector $\mathbf{\text{v}}(t)=\langle x\prime (t),y\prime (t),z\prime (t)\rangle ,$ with components that are the derivatives with respect to $t,$ of the functions *x*, *y*, and *z*, respectively. The magnitude $\| \mathbf{\text{v}}(t)\|$ of the instantaneous velocity vector is called the *speed of the particle at time* t. Vector $\mathbf{\text{a}}(t)=\langle {x}^{\prime\prime }(t),{y}^{\prime\prime }(t),{z}^{\prime\prime }(t)\rangle ,$ with components that are the second derivatives with respect to $t,$ of the functions $x,y,$ and $z,$ respectively, gives the acceleration of the particle at time $t.$ Consider $\text{r}(t)=\langle \cos  \;t,\sin  \;t,2t\rangle$ the position vector of a particle at time $t\in [0,30],$ where the components of $\mathbf{\text{r}}$ are expressed in centimeters and time is expressed in seconds.

1. Find the instantaneous velocity, speed, and acceleration of the particle after the first second. Round your answer to two decimal places.
2. Use a CAS to visualize the path of the particle—that is, the set of all points of coordinates $(\cos  \;t,\sin  \;t,2t),$ where $t\in [0,30].$

**Solution.** a. $\mathbf{\text{v}}(1)=\langle -0.84,0.54,2\rangle$ (each component is expressed in centimeters per second); $\| \mathbf{\text{v}}(1)\| =2.24$ (expressed in centimeters per second); $\mathbf{\text{a}}(1)=\langle -0.54,-0.84,0\rangle$ (each component expressed in centimeters per second squared);

b.

![This figure is of the 3-dimensional coordinate system above the xy-plane. It has a spiral drawn resembling a spring. The spiral is around the z-axis. The spiral starts on the x-axis at x = 1.](images/CNX_Calc_Figure_12_02_033.jpg)

**62.** **[T]** Let $\text{r}(t)=\langle t,2{t}^{2},4{t}^{2}\rangle$ be the position vector of a particle at time $t$ (in seconds), where $t\in [0,10]$ (here the components of $\mathbf{\text{r}}$ are expressed in centimeters).

1. Find the instantaneous velocity, speed, and acceleration of the particle after the first two seconds. Round your answer to two decimal places.
2. Use a CAS to visualize the path of the particle defined by the points $(t,2{t}^{2},4{t}^{2}),$ where $t\in [0,60].$

### Key Terms

- **coordinate plane** — a plane containing two of the three coordinate axes in the three-dimensional coordinate system, named by the axes it contains: the *xy*-plane, *xz*-plane, or the *yz*-plane
- **right-hand rule** — a common way to define the orientation of the three-dimensional coordinate system; when the right hand is curved around the *z*-axis in such a way that the fingers curl from the positive *x*-axis to the positive *y*-axis, the thumb points in the direction of the positive *z*-axis
- **octants** — the eight regions of space created by the coordinate planes
- **sphere** — the set of all points equidistant from a given point known as the *center*
- **standard equation of a sphere** — ${(x-a)}^{2}+{(y-b)}^{2}+{(z-c)}^{2}={r}^{2}$ describes a sphere with center $(a,b,c)$ and radius $r$
- **three-dimensional rectangular coordinate system** — a coordinate system defined by three lines that intersect at right angles; every point in space is described by an ordered triple $(x,y,z)$ that plots its location relative to the defining axes


## 2.3. The Dot Product


**Learning Objectives.**

- Calculate the dot product of two given vectors.
- Determine whether two given vectors are perpendicular.
- Find the direction cosines of a given vector.
- Explain what is meant by the vector projection of one vector onto another vector, and describe how to compute it.
- Calculate the work done by a given force.

If we apply a force to an object so that the object moves, we say that *work* is done by the force. In Introduction to Applications of Integration on integration applications, we looked at a constant force and we assumed the force was applied in the direction of motion of the object. Under those conditions, work can be expressed as the product of the force acting on an object and the distance the object moves. In this chapter, however, we have seen that both force and the motion of an object can be represented by vectors.

In this section, we develop an operation called the *dot product*, which allows us to calculate work in the case when the force vector and the motion vector have different directions. The dot product essentially tells us how much of the force vector is applied in the direction of the motion vector. The dot product can also help us measure the angle formed by a pair of vectors and the position of a vector relative to the coordinate axes. It even provides a simple test to determine whether two vectors meet at a right angle.

### The Dot Product and Its Properties

We have already learned how to add and subtract vectors. In this chapter, we investigate two types of vector multiplication. The first type of vector multiplication is called the dot product, based on the notation we use for it, and it is defined as follows:

> **Definition.** The *dot product* of vectors $\mathbf{\text{u}}=\langle {u}_{1},{u}_{2},{u}_{3}\rangle$ and $\mathbf{\text{v}}=\langle {v}_{1},{v}_{2},{v}_{3}\rangle$ is given by the sum of the products of the components
> $$\mathbf{\text{u}}\cdot  \mathbf{\text{v}}={u}_{1}{v}_{1}+{u}_{2}{v}_{2}+{u}_{3}{v}_{3}.$$

Note that if $\text{u}$ and $\text{v}$ are two-dimensional vectors, we calculate the dot product in a similar fashion. Thus, if $\mathbf{\text{u}}=\langle {u}_{1},{u}_{2}\rangle$ and $\mathbf{\text{v}}=\langle {v}_{1},{v}_{2}\rangle ,$ then

$$\mathbf{\text{u}}\cdot  \mathbf{\text{v}}={u}_{1}{v}_{1}+{u}_{2}{v}_{2}.$$

When two vectors are combined under addition or subtraction, the result is a vector. When two vectors are combined using the dot product, the result is a scalar. For this reason, the dot product is often called the *scalar product*. It may also be called the *inner product*.

**Example 2.21.** *Calculating Dot Products.* 1. Find the dot product of $\mathbf{\text{u}}=\langle 3,5,2\rangle$ and $\mathbf{\text{v}}=\langle -1,3,0\rangle .$
2. Find the scalar product of $\mathbf{\text{p}}=10\mathbf{\text{i}}-4\mathbf{\text{j}}+7\mathbf{\text{k}}$ and $\mathbf{\text{q}}=-2\mathbf{\text{i}}+\mathbf{\text{j}}+6\mathbf{\text{k}}.$

**Solution.** 1. Substitute the vector components into the formula for the dot product:
  $$\begin{matrix}\mathbf{\text{u}}\cdot  \mathbf{\text{v}} & ={u}_{1}{v}_{1}+{u}_{2}{v}_{2}+{u}_{3}{v}_{3}\\ & =3(-1)+5(3)+2(0)=-3+15+0=12.\end{matrix}$$
2. The calculation is the same if the vectors are written using standard unit vectors. We still have three components for each vector to substitute into the formula for the dot product:
  $$\begin{matrix}\mathbf{\text{p}}\cdot  \mathbf{\text{q}} & ={u}_{1}{v}_{1}+{u}_{2}{v}_{2}+{u}_{3}{v}_{3}\\ & =10(-2)+(-4)(1)+(7)(6)=-20-4+42=18.\end{matrix}$$

**Checkpoint 2.21.** Find $\mathbf{\text{u}}\cdot  \mathbf{\text{v}},$ where $\mathbf{\text{u}}=\langle 2,9,-1\rangle$ and $\mathbf{\text{v}}=\langle -3,1,-4\rangle .$

**Solution.** 7

**Hint.** Multiply corresponding components and then add their products.

Like vector addition and subtraction, the dot product has several algebraic properties. We prove three of these properties and leave the rest as exercises.

> **Properties of the Dot Product.** Let $\mathbf{\text{u}},$ $\mathbf{\text{v}},$ and $\mathbf{\text{w}}$ be vectors, and let *c* be a scalar.
> $$\begin{matrix}\text{i.} &  &  & \mathbf{\text{u}}\cdot  \mathbf{\text{v}} & = & \mathbf{\text{v}}\cdot  \mathbf{\text{u}} &  &  & \text{Commutative property}\\\text{ii.} &  &  & \mathbf{\text{u}}\cdot  (\mathbf{\text{v}}+\mathbf{\text{w}}) & = & \mathbf{\text{u}}\cdot  \mathbf{\text{v}}+\mathbf{\text{u}}\cdot  \mathbf{\text{w}} &  &  & \text{Distributive property}\\\text{iii.} &  &  & c(\mathbf{\text{u}}\cdot  \mathbf{\text{v}}) & = & (c\mathbf{\text{u}})\cdot  \mathbf{\text{v}}=\mathbf{\text{u}}\cdot  (c\mathbf{\text{v}}) &  &  & \text{Associative property}\\\text{iv.} &  &  & \mathbf{\text{v}}\cdot  \mathbf{\text{v}} & = & {\| \mathbf{\text{v}}\| }^{2} &  &  & \text{Property of magnitude}\end{matrix}$$

#### Proof

Let $\mathbf{\text{u}}=\langle {u}_{1},{u}_{2},{u}_{3}\rangle$ and $\mathbf{\text{v}}=\langle {v}_{1},{v}_{2},{v}_{3}\rangle .$ Then

$$\begin{matrix}\mathbf{\text{u}}\cdot  \mathbf{\text{v}} & =\langle {u}_{1},{u}_{2},{u}_{3}\rangle \cdot  \langle {v}_{1},{v}_{2},{v}_{3}\rangle \\ & ={u}_{1}{v}_{1}+{u}_{2}{v}_{2}+{u}_{3}{v}_{3}\\ & ={v}_{1}{u}_{1}+{v}_{2}{u}_{2}+{v}_{3}{u}_{3}\\ & =\langle {v}_{1},{v}_{2},{v}_{3}\rangle \cdot  \langle {u}_{1},{u}_{2},{u}_{3}\rangle \\ & =\mathbf{\text{v}}\cdot  \mathbf{\text{u}}.\end{matrix}$$

The associative property looks like the associative property for real-number multiplication, but pay close attention to the difference between scalar and vector objects:

$$\begin{matrix}c(\mathbf{\text{u}}\cdot  \mathbf{\text{v}}) & =c({u}_{1}{v}_{1}+{u}_{2}{v}_{2}+{u}_{3}{v}_{3})\\ & =c({u}_{1}{v}_{1})+c({u}_{2}{v}_{2})+c({u}_{3}{v}_{3})\\ & =(c{u}_{1}){v}_{1}+(c{u}_{2}){v}_{2}+(c{u}_{3}){v}_{3}\\ & =\langle c{u}_{1},c{u}_{2},c{u}_{3}\rangle \cdot  \langle {v}_{1},{v}_{2},{v}_{3}\rangle \\ & =c\langle {u}_{1},{u}_{2},{u}_{3}\rangle \cdot  \langle {v}_{1},{v}_{2},{v}_{3}\rangle \\ & =(c\mathbf{\text{u}})\cdot  \mathbf{\text{v}}.\end{matrix}$$

The proof that $c(\mathbf{\text{u}}\cdot  \mathbf{\text{v}})=\mathbf{\text{u}}\cdot  (c\mathbf{\text{v}})$ is similar.

The fourth property shows the relationship between the magnitude of a vector and its dot product with itself:

$$\begin{matrix}\mathbf{\text{v}}\cdot  \mathbf{\text{v}} & =\langle {v}_{1},{v}_{2},{v}_{3}\rangle \cdot  \langle {v}_{1},{v}_{2},{v}_{3}\rangle \\ & ={({v}_{1})}^{2}+{({v}_{2})}^{2}+{({v}_{3})}^{2}\\ & ={[\sqrt{{({v}_{1})}^{2}+{({v}_{2})}^{2}+{({v}_{3})}^{2}}]}^{2}\\ & ={\| \mathbf{\text{v}}\| }^{2}.\end{matrix}$$

□

Note that the definition of the dot product yields $\mathbf{0}\cdot  \mathbf{\text{v}}=0.$ By property iv., if $\mathbf{\text{v}}\cdot  \mathbf{\text{v}}=0,$ then $\mathbf{\text{v}}=\mathbf{0}.$

**Example 2.22.** *Using Properties of the Dot Product.* Let $\mathbf{\text{a}}=\langle 1,2,-3\rangle ,$ $\mathbf{\text{b}}=\langle 0,2,4\rangle ,$ and $\mathbf{\text{c}}=\langle 5,-1,3\rangle .$ Find each of the following products.

1. $(\mathbf{\text{a}}\cdot  \mathbf{\text{b}})\mathbf{\text{c}}$
2. $\mathbf{\text{a}}\cdot  (2\mathbf{\text{c}})$
3. ${\| \mathbf{\text{b}}\| }^{2}$

**Solution.** 1. Note that this expression asks for the scalar multiple of **c** by $\mathbf{\text{a}}\cdot  \mathbf{\text{b}}\text{:}$
  $$\begin{matrix}(\mathbf{\text{a}}\cdot  \mathbf{\text{b}})\mathbf{\text{c}} & =(\langle 1,2,-3\rangle \cdot  \langle 0,2,4\rangle )\langle 5,-1,3\rangle \\ & =(1(0)+2(2)+(-3)(4))\langle 5,-1,3\rangle \\ & =-8\langle 5,-1,3\rangle \\ & =\langle -40,8,-24\rangle .\end{matrix}$$
2. This expression is a dot product of vector **a** and scalar multiple 2**c**:
  $$\begin{matrix}\mathbf{\text{a}}\cdot  (2\mathbf{\text{c}}) & =2(\mathbf{\text{a}}\cdot  \mathbf{\text{c}})\\ & =2(\langle 1,2,-3\rangle \cdot  \langle 5,-1,3\rangle )\\ & =2(1(5)+2(-1)+(-3)(3))\\ & =2(-6)=-12.\end{matrix}$$
3. Simplifying this expression is a straightforward application of the dot product:
  $${\| \mathbf{\text{b}}\| }^{2}=\mathbf{\text{b}}\cdot  \mathbf{\text{b}}=\langle 0,2,4\rangle \cdot  \langle 0,2,4\rangle ={0}^{2}+{2}^{2}+{4}^{2}=0+4+16=20.$$

**Checkpoint 2.22.** Find the following products for $\mathbf{\text{p}}=\langle 7,0,2\rangle ,$ $\mathbf{\text{q}}=\langle -2,2,-2\rangle ,$ and $\mathbf{\text{r}}=\langle 0,2,-3\rangle .$

1. $(\mathbf{\text{r}}\cdot  \mathbf{\text{p}})\mathbf{\text{q}}$
2. ${\| \mathbf{\text{p}}\| }^{2}$

**Solution.** a. $(\mathbf{\text{r}}\cdot  \mathbf{\text{p}})\mathbf{\text{q}}=\langle 12,-12,12\rangle ;$ b. ${\| \mathbf{\text{p}}\| }^{2}=53$

**Hint.** $\mathbf{\text{r}}\cdot  \mathbf{\text{p}}$ is a scalar.

### Using the Dot Product to Find the Angle between Two Vectors

When two nonzero vectors are placed in standard position, whether in two dimensions or three dimensions, they form an angle between them (Figure 2.43). The dot product provides a way to find the measure of this angle. This property is a result of the fact that we can express the dot product in terms of the cosine of the angle formed by two vectors.

![Let *θ* be the angle between two nonzero vectors $\text{u}$ and $\text{v}$ such that $0\le theta\le pi.$](images/CNX_Calc_Figure_12_03_001.jpg)

> **Evaluating a Dot Product.** The dot product of two vectors is the product of the magnitude of each vector and the cosine of the angle between them:
> $$\mathbf{\text{u}}\cdot  \mathbf{\text{v}}=\| \mathbf{\text{u}}\| \| \mathbf{\text{v}}\| \cos  \;theta.$$

#### Proof

Place vectors $\text{u}$ and $\text{v}$ in standard position and consider the vector $\mathbf{\text{v}}-\mathbf{\text{u}}$ (Figure 2.44). These three vectors form a triangle with side lengths $\| \mathbf{\text{u}}\| ,\| \mathbf{\text{v}}\| ,\;\text{and}\;\| \mathbf{\text{v}}-\mathbf{\text{u}}\| .$

![The lengths of the sides of the triangle are given by the magnitudes of the vectors that form the triangle.](images/CNX_Calc_Figure_12_03_002.jpg)

Recall from trigonometry that the law of cosines describes the relationship among the side lengths of the triangle and the angle *θ*. Applying the law of cosines here gives

$${\| \mathbf{\text{v}}-\mathbf{\text{u}}\| }^{2}={\| \mathbf{\text{u}}\| }^{2}+{\| \mathbf{\text{v}}\| }^{2}-2\| \mathbf{\text{u}}\| \| \mathbf{\text{v}}\| \cos  \;theta.$$

The dot product provides a way to rewrite the left side of this equation:

$$\begin{matrix}{\| \mathbf{\text{v}}-\mathbf{\text{u}}\| }^{2} & =(\mathbf{\text{v}}-\mathbf{\text{u}})\cdot  (\mathbf{\text{v}}-\mathbf{\text{u}})\\ & =(\mathbf{\text{v}}-\mathbf{\text{u}})\cdot  \mathbf{\text{v}}-(\mathbf{\text{v}}-\mathbf{\text{u}})\cdot  \mathbf{\text{u}}\\ & =\mathbf{\text{v}}\cdot  \mathbf{\text{v}}-\mathbf{\text{u}}\cdot  \mathbf{\text{v}}-\mathbf{\text{v}}\cdot  \mathbf{\text{u}}+\mathbf{\text{u}}\cdot  \mathbf{\text{u}}\\ & =\mathbf{\text{v}}\cdot  \mathbf{\text{v}}-\mathbf{\text{u}}\cdot  \mathbf{\text{v}}-\mathbf{\text{u}}\cdot  \mathbf{\text{v}}+\mathbf{\text{u}}\cdot  \mathbf{\text{u}}\\ & ={\| \mathbf{\text{v}}\| }^{2}-2\mathbf{\text{u}}\cdot  \mathbf{\text{v}}+{\| \mathbf{\text{u}}\| }^{2}.\end{matrix}$$

Substituting into the law of cosines yields

$$\begin{matrix}{\| \mathbf{\text{v}}-\mathbf{\text{u}}\| }^{2} & = & {\| \mathbf{\text{u}}\| }^{2}+{\| \mathbf{\text{v}}\| }^{2}-2\| \mathbf{\text{u}}\| \| \mathbf{\text{v}}\| \cos  \;theta\\{\| \mathbf{\text{v}}\| }^{2}-2\mathbf{\text{u}}\cdot  \mathbf{\text{v}}+{\| \mathbf{\text{u}}\| }^{2} & = & {\| \mathbf{\text{u}}\| }^{2}+{\| \mathbf{\text{v}}\| }^{2}-2\| \mathbf{\text{u}}\| \| \mathbf{\text{v}}\| \cos  \;theta\\-2\mathbf{\text{u}}\cdot  \mathbf{\text{v}} & = & -2\| \mathbf{\text{u}}\| \| \mathbf{\text{v}}\| \cos  \;theta\\\mathbf{\text{u}}\cdot  \mathbf{\text{v}} & = & \| \mathbf{\text{u}}\| \| \mathbf{\text{v}}\| \cos  \;theta.\end{matrix}$$

□

We can use this form of the dot product to find the measure of the angle between two nonzero vectors. The following equation rearranges Section 2.3 to solve for the cosine of the angle:

$$\cos  \;theta=\frac{\mathbf{\text{u}}\cdot  \mathbf{\text{v}}}{\| \mathbf{\text{u}}\| \| \mathbf{\text{v}}\| }.$$

Using this equation, we can find the cosine of the angle between two nonzero vectors. Since we are considering the smallest angle between the vectors, we assume $0^\circ \le theta\le 180^\circ$ (or $0\le theta\le pi$ if we are working in radians). The inverse cosine is unique over this range, so we are then able to determine the measure of the angle $theta.$

**Example 2.23.** *Finding the Angle between Two Vectors.* Find the measure of the angle between each pair of vectors.

1. **i** + **j** + **k** and 2**i** – **j** – 3**k**
2. $\langle 2,5,6\rangle$ and $\langle -2,-4,4\rangle$

**Solution.** 1. To find the cosine of the angle formed by the two vectors, substitute the components of the vectors into Section 2.3:
  $$\begin{matrix}\cos  \;theta & =\frac{(\mathbf{\text{i}}+\mathbf{\text{j}}+\mathbf{\text{k}})\cdot  (2\mathbf{\text{i}}-\mathbf{\text{j}}-3\mathbf{\text{k}})}{\| \mathbf{\text{i}}+\mathbf{\text{j}}+\mathbf{\text{k}}\| \cdot  \| 2\mathbf{\text{i}}-\mathbf{\text{j}}-3\mathbf{\text{k}}\| }\\ & =\frac{1(2)+(1)(-1)+(1)(-3)}{\sqrt{{1}^{2}+{1}^{2}+{1}^{2}}\;\sqrt{{2}^{2}+{(-1)}^{2}+{(-3)}^{2}}}\\ & =\frac{-2}{\sqrt{3}\;\sqrt{14}}=\frac{-2}{\sqrt{42}}.\end{matrix}$$
  Therefore, $theta=\arccos  \;\frac{-2}{\sqrt{42}}$.
2. Start by finding the value of the cosine of the angle between the vectors:
  $$\begin{matrix}\cos  \;theta & =\frac{\langle 2,5,6\rangle \cdot  \langle -2,-4,4\rangle }{\| \langle 2,5,6\rangle \| \cdot  \| \langle -2,-4,4\rangle \| }\\ & =\frac{2(-2)+(5)(-4)+(6)(4)}{\sqrt{{2}^{2}+{5}^{2}+{6}^{2}}\;\sqrt{{(-2)}^{2}+{(-4)}^{2}+{4}^{2}}}\\ & =\frac{0}{\sqrt{65}\;\sqrt{36}}=0.\end{matrix}$$
  Now, $\cos  \;theta=0$ and $0\le theta\le pi,$ so $theta=pi\text{/}2.$

**Checkpoint 2.23.** Find the measure of the angle, in radians, formed by vectors $\mathbf{\text{a}}=\langle 1,2,0\rangle$ and $\mathbf{\text{b}}=\langle 2,4,1\rangle .$ Round to the nearest hundredth.

**Solution.** $theta\approx 0.22$ rad

**Hint.** Use the equation $\cos  \;theta=\frac{\mathbf{\text{u}}\cdot  \mathbf{\text{v}}}{\| \mathbf{\text{u}}\| \cdot  \| \mathbf{\text{v}}\| }.$

The angle between two vectors can be acute $(0<\cos  \;theta<1),$ obtuse $(-1<\cos  \;theta<0),$ or straight $(\cos  \;theta=-1).$ If $\cos  \;theta=1,$ then both vectors have the same direction. If $\cos  \;theta=0,$ then the vectors, when placed in standard position, form a right angle (Figure 2.45). We can formalize this result into a theorem regarding orthogonal (perpendicular) vectors.

![(a) An acute angle has $0<\cos  \;theta<1.$ (b) An obtuse angle has $-1<\cos  \;theta<0.$ (c) A straight line has $\cos  \;theta=-1.$ (d) If the vectors have the same direction, $\cos  \;theta=1.$ (e) If the vectors are orthogonal (perpendicular), $\cos  \;theta=0.$](images/CNX_Calc_Figure_12_03_009.jpg)

> **Orthogonal Vectors.** The nonzero vectors $\text{u}$ and $\text{v}$ are *orthogonal vectors* if and only if $\mathbf{\text{u}}\cdot  \mathbf{\text{v}}=0.$

#### Proof

Let $\text{u}$ and $\text{v}$ be nonzero vectors, and let $theta$ denote the angle between them. First, assume $\mathbf{\text{u}}\cdot  \mathbf{\text{v}}=0.$ Then

$$\| \mathbf{\text{u}}\| \| \mathbf{\text{v}}\| \cos  \;theta=0.$$

However, $\| \mathbf{\text{u}}\| \ne 0$ and $\| \mathbf{\text{v}}\| \ne 0,$ so we must have $\cos  \;theta=0.$ Hence, $theta=90^\circ ,$ and the vectors are orthogonal.

Now assume $\text{u}$ and $\text{v}$ are orthogonal. Then $theta=90^\circ$ and we have

$$\mathbf{\text{u}}\cdot  \mathbf{\text{v}}=\| \mathbf{\text{u}}\| \| \mathbf{\text{v}}\| \cos  \;theta=\| \mathbf{\text{u}}\| \| \mathbf{\text{v}}\| \cos  \;90^\circ =\| \mathbf{\text{u}}\| \| \mathbf{\text{v}}\| (0)=0.$$

□

The terms *orthogonal*, *perpendicular*, and *normal* each indicate that mathematical objects are intersecting at right angles. The use of each term is determined mainly by its context. We say that vectors are orthogonal and lines are perpendicular. The term *normal* is used most often when measuring the angle made with a plane or other surface.

**Example 2.24.** *Identifying Orthogonal Vectors.* Determine whether $\mathbf{\text{p}}=\langle 1,0,5\rangle$ and $\mathbf{\text{q}}=\langle 10,3,-2\rangle$ are orthogonal vectors.

**Solution.** Using the definition, we need only check the dot product of the vectors:

$$\mathbf{\text{p}}\cdot  \mathbf{\text{q}}=1(10)+(0)(3)+(5)(-2)=10+0-10=0.$$

Because $\mathbf{\text{p}}\cdot  \mathbf{\text{q}}=0,$ the vectors are orthogonal (Figure 2.46).

![Vectors **p** and $\text{q}$ form a right angle when their initial points are aligned.](images/CNX_Calc_Figure_12_03_003.jpg)

**Checkpoint 2.24.** For which value of *x* is $\mathbf{\text{p}}=\langle 2,8,-1\rangle$ orthogonal to $\mathbf{\text{q}}=\langle x,-1,2\rangle ?$

**Solution.** $x=5$

**Hint.** Vectors **p** and $\text{q}$ are orthogonal if and only if $\mathbf{\text{p}}\cdot  \mathbf{\text{q}}=0.$

**Example 2.25.** *Measuring the Angle Formed by Two Vectors.* Let $\mathbf{\text{v}}=\langle 2,3,3\rangle .$ Find the measures of the angles formed by the following vectors.

1. $\text{v}$ and **i**
2. $\text{v}$ and **j**
3. $\text{v}$ and **k**

**Solution.** 1. Let *α* be the angle formed by $\text{v}$ and **i:**
  $$\begin{matrix}\cos  \;alpha & =\frac{\mathbf{\text{v}}\cdot  \mathbf{\text{i}}}{\| \mathbf{\text{v}}\| \cdot  \| \mathbf{\text{i}}\| }\\ & =\frac{\langle 2,3,3\rangle \cdot  \langle 1,0,0\rangle }{\sqrt{{2}^{2}+{3}^{2}+{3}^{2}}\;\sqrt{1}}\\ & =\frac{2}{\sqrt{22}}.\end{matrix}$$
  $$alpha=\arccos  \;\frac{2}{\sqrt{22}}\approx 1.130\;\text{rad}.$$
2. Let *β* represent the angle formed by $\text{v}$ and **j**:
  $$\begin{matrix}\cos  \;beta & =\frac{\mathbf{\text{v}}\cdot  \mathbf{\text{j}}}{\| \mathbf{\text{v}}\| \cdot  \| \mathbf{\text{j}}\| }\\ & =\frac{\langle 2,3,3\rangle \cdot  \langle 0,1,0\rangle }{\sqrt{{2}^{2}+{3}^{2}+{3}^{2}}\;\sqrt{1}}\\ & =\frac{3}{\sqrt{22}}.\end{matrix}$$
  $$beta=\arccos  \;\frac{3}{\sqrt{22}}\approx 0.877\;\text{rad.}$$
3. Let *γ* represent the angle formed by $\text{v}$ and **k**:
  $$\begin{matrix}\cos  \;gamma & =\frac{\mathbf{\text{v}}\cdot  \mathbf{\text{k}}}{\| \mathbf{\text{v}}\| \cdot  \| \mathbf{\text{k}}\| }\\ & =\frac{\langle 2,3,3\rangle \cdot  \langle 0,0,1\rangle }{\sqrt{{2}^{2}+{3}^{2}+{3}^{2}}\;\sqrt{1}}\\ & =\frac{3}{\sqrt{22}}.\end{matrix}$$
  $$gamma=\arccos  \;\frac{3}{\sqrt{22}}\approx 0.877\;\text{rad.}$$

**Checkpoint 2.25.** Let $\mathbf{\text{v}}=\langle 3,-5,1\rangle .$ Find the measure of the angles formed by each pair of vectors.

1. $\text{v}$ and **i**
2. $\text{v}$ and **j**
3. $\text{v}$ and **k**

**Solution.** a. $alpha\approx 1.04$ rad; b. $beta\approx 2.58$ rad; c. $gamma\approx 1.40$ rad

**Hint.** $\mathbf{\text{i}}=\langle 1,0,0\rangle ,$ $\mathbf{\text{j}}=\langle 0,1,0\rangle ,$ and $\mathbf{\text{k}}=\langle 0,0,1\rangle$

The angle a vector makes with each of the coordinate axes, called a direction angle, is very important in practical computations, especially in a field such as engineering. For example, in astronautical engineering, the angle at which a rocket is launched must be determined very precisely. A very small error in the angle can lead to the rocket going hundreds of miles off course. Direction angles are often calculated by using the dot product and the cosines of the angles, called the direction cosines. Therefore, we define both these angles and their cosines.

> **Definition.** The angles formed by a nonzero vector and the coordinate axes are called the *direction angles* for the vector (Figure 2.47). The cosines for these angles are called the *direction cosines*.

![Angle *α* is formed by vector $\text{v}$ and unit vector **i**. Angle *β* is formed by vector $\text{v}$ and unit vector **j**. Angle *γ* is formed by vector $\text{v}$ and unit vector **k**.](images/CNX_Calc_Figure_12_03_004_new.jpg)

In Example 2.25, the direction cosines of $\mathbf{\text{v}}=\langle 2,3,3\rangle$ are $\cos  \;alpha=\frac{2}{\sqrt{22}},$ $\cos  \;beta=\frac{3}{\sqrt{22}},$ and $\cos  \;gamma=\frac{3}{\sqrt{22}}.$ The direction angles of $\text{v}$ are $alpha=1.130\;\text{rad},$ $beta=0.877\;\text{rad},$ and $gamma=0.877\;\text{rad}.$

So far, we have focused mainly on vectors related to force, movement, and position in three-dimensional physical space. However, vectors are often used in more abstract ways. For example, suppose a fruit vendor sells apples, bananas, and oranges. On a given day, he sells 30 apples, 12 bananas, and 18 oranges. He might use a quantity vector, $\mathbf{\text{q}}=\langle 30,12,18\rangle ,$ to represent the quantity of fruit he sold that day. Similarly, he might want to use a price vector, $\mathbf{\text{p}}=\langle 0.50,0.25,1\rangle ,$ to indicate that he sells his apples for 50¢ each, bananas for 25¢ each, and oranges for `$`1 apiece. In this example, although we could still graph these vectors, we do not interpret them as literal representations of position in the physical world. We are simply using vectors to keep track of particular pieces of information about apples, bananas, and oranges.

This idea might seem a little strange, but if we simply regard vectors as a way to order and store data, we find they can be quite a powerful tool. Going back to the fruit vendor, let’s think about the dot product, $\mathbf{\text{q}}\cdot  \mathbf{\text{p}}.$ We compute it by multiplying the number of apples sold (30) by the price per apple (50¢), the number of bananas sold by the price per banana, and the number of oranges sold by the price per orange. We then add all these values together. So, in this example, the dot product tells us how much money the fruit vendor had in sales on that particular day.

When we use vectors in this more general way, there is no reason to limit the number of components to three. What if the fruit vendor decides to start selling grapefruit? In that case, he would want to use four-dimensional quantity and price vectors to represent the number of apples, bananas, oranges, and grapefruit sold, and their unit prices. As you might expect, to calculate the dot product of four-dimensional vectors, we simply add the products of the components as before, but the sum has four terms instead of three.

**Example 2.26.** *Using Vectors in an Economic Context.* AAA Party Supply Store sells invitations, party favors, decorations, and food service items such as paper plates and napkins. When AAA buys its inventory, it pays 25¢ per package for invitations and party favors. Decorations cost AAA 50¢ each, and food service items cost 20¢ per package. AAA sells invitations for `$`2.50 per package and party favors for `$`1.50 per package. Decorations sell for `$`4.50 each and food service items for `$`1.25 per package.

During the month of May, AAA Party Supply Store sells 1258 invitations, 342 party favors, 2426 decorations, and 1354 food service items. Use vectors and dot products to calculate how much money AAA made in sales during the month of May. How much did the store make in profit?

**Solution.** The cost, price, and quantity vectors are

$$\begin{matrix}\mathbf{\text{c}}=\langle 0.25,0.25,0.50,0.20\rangle \\\mathbf{\text{p}}=\langle 2.50,1.50,4.50,1.25\rangle \\\mathbf{\text{q}}=\langle 1258,342,2426,1354\rangle .\end{matrix}$$

AAA sales for the month of May can be calculated using the dot product $\mathbf{\text{p}}\cdot  \mathbf{\text{q}}.$ We have

$$\begin{matrix}\mathbf{\text{p}}\cdot  \mathbf{\text{q}} & =\langle 2.50,1.50,4.50,1.25\rangle \cdot  \langle 1258,342,2426,1354\rangle \\ & =3145+513+10917+1692.5\\ & =16267.5.\end{matrix}$$

So, AAA took in `$`16,267.50 during the month of May.

To calculate the profit, we must first calculate how much AAA paid for the items sold. We use the dot product $\mathbf{\text{c}}\cdot  \mathbf{\text{q}}$ to get

$$\begin{matrix}\mathbf{\text{c}}\cdot  \mathbf{\text{q}} & =\langle 0.25,0.25,0.50,0.20\rangle \cdot  \langle 1258,342,2426,1354\rangle \\ & =314.5+85.5+1213+270.8\\ & =1883.8.\end{matrix}$$

So, AAA paid `$`1,883.80 for the items they sold. Their profit, then, is given by

$$\begin{matrix}\mathbf{\text{p}}\cdot  \mathbf{\text{q}}-\mathbf{\text{c}}\cdot  \mathbf{\text{q}} & =16267.5-1883.8\\ & =14383.7.\end{matrix}$$

Therefore, AAA Party Supply Store made `$`14,383.70 in May.

**Checkpoint 2.26.** On June 1, AAA Party Supply Store decided to increase the price they charge for party favors to `$`2 per package. They also changed suppliers for their invitations, and are now able to purchase invitations for only 10¢ per package. All their other costs and prices remain the same. If AAA sells 1408 invitations, 147 party favors, 2112 decorations, and 1894 food service items in the month of June, use vectors and dot products to calculate their total sales and profit for June.

**Solution.** Sales = `$`15,685.50; profit = `$`14,073.15

**Hint.** Use four-dimensional vectors for cost, price, and quantity sold.

### Projections

As we have seen, addition combines two vectors to create a resultant vector. But what if we are given a vector and we need to find its component parts? We use vector projections to perform the opposite process; they can break down a vector into its components. The magnitude of a vector projection is a scalar projection. For example, if a child is pulling the handle of a wagon at a 55° angle, we can use projections to determine how much of the force on the handle is actually moving the wagon forward (Figure 2.48). We return to this example and learn how to solve it after we see how to calculate projections.

![When a child pulls a wagon, only the horizontal component of the force propels the wagon forward.](images/CNX_Calc_Figure_12_03_005.jpg)

> **Definition.** The *vector projection* of $\text{v}$ onto $\text{u}$ is the vector labeled proj**ᵤv** in Figure 2.49. It has the same initial point as $\text{u}$ and $\text{v}$ and the same direction as $\text{u}$, and represents the component of $\text{v}$ that acts in the direction of $\text{u}$. If $theta$ represents the angle between $\text{u}$ and $\text{v}$, then, by properties of triangles, we know the length of ${\operatorname{proj}  }_{\mathbf{\text{u}}}\mathbf{\text{v}}$ is $\| {\operatorname{proj}  }_{\mathbf{\text{u}}}\text{v}\| =\| \text{v}\| \cdot  \left| \cos  \;theta \right|.$ Note that when the angle $theta$ between $\mathbf{\text{u}}$ and $\mathbf{\text{v}}$ is an obtuse angle, the projection will be in the opposite direction of $\mathbf{\text{u}}$.  When expressing $\cos  \;theta$ in terms of the dot product, this becomes
> $$\begin{matrix}\| {\operatorname{proj}  }_{\mathbf{\text{u}}}\text{v}\|  & =\| \text{v}\| \cdot  \left| \cos  \;theta \right|\\ & =\| \text{v}\| (\frac{|\text{u}\cdot  \text{v}|}{\| \text{u}\| \| \text{v}\| })\\ & =\frac{|\text{u}\cdot  \text{v}|}{\| \text{u}\| }.\end{matrix}$$
> We now multiply by a unit vector in the direction of $\text{u}$ to get ${\operatorname{proj}  }_{\mathbf{\text{u}}}\mathbf{\text{v}}\text{:}$
> $${\operatorname{proj}  }_{\mathbf{\text{u}}}\mathbf{\text{v}}=\frac{\mathbf{\text{u}}\cdot  \mathbf{\text{v}}}{\| \mathbf{\text{u}}\| }(\frac{1}{\| \mathbf{\text{u}}\| }\mathbf{\text{u}})=\frac{\mathbf{\text{u}}\cdot  \mathbf{\text{v}}}{{\| \mathbf{\text{u}}\| }^{2}}\mathbf{\text{u}}.$$
> The signed length of this vector is also known as the *scalar projection* of $\text{v}$ onto $\text{u}$, with the direction of $\text{u}$ being positive, and is denoted by
> $${\text{comp}}_{\mathbf{\text{u}}}\text{v}=\frac{\text{u}\cdot  \text{v}}{\| \text{u}\| }.$$

![The projection of $\text{v}$ onto $\text{u}$ shows the component of vector $\text{v}$ in the direction of $\text{u}$.](images/CNX_Calc_Figure_12_03_006.jpg)

**Example 2.27.** *Finding Projections.* Find the projection of $\text{v}$ onto **u.**

1. $\mathbf{\text{v}}=\langle 3,5,1\rangle$ and $\mathbf{\text{u}}=\langle -1,4,3\rangle$
2. $\mathbf{\text{v}}=3\mathbf{\text{i}}-2\mathbf{\text{j}}$ and $\mathbf{\text{u}}=\mathbf{\text{i}}+6\mathbf{\text{j}}$

**Solution.** 1. Substitute the components of $\text{v}$ and $\text{u}$ into the formula for the projection:
  $$\begin{matrix}{\operatorname{proj}  }_{\mathbf{\text{u}}}\mathbf{\text{v}} & =\frac{\mathbf{\text{u}}\cdot  \mathbf{\text{v}}}{{\| \mathbf{\text{u}}\| }^{2}}\mathbf{\text{u}}\\ & =\frac{\langle -1,4,3\rangle \cdot  \langle 3,5,1\rangle }{{\| \langle -1,4,3\rangle \| }^{2}}\langle -1,4,3\rangle \\ & =\frac{-3+20+3}{{(-1)}^{2}+{4}^{2}+{3}^{2}}\langle -1,4,3\rangle \\ & =\frac{20}{26}\langle -1,4,3\rangle \\ & =\langle -\frac{10}{13},\frac{40}{13},\frac{30}{13}\rangle .\end{matrix}$$
2. To find the two-dimensional projection, simply adapt the formula to the two-dimensional case:
  $$\begin{matrix}{\operatorname{proj}  }_{\mathbf{\text{u}}}\mathbf{\text{v}} & =\frac{\mathbf{\text{u}}\cdot  \mathbf{\text{v}}}{{\| \mathbf{\text{u}}\| }^{2}}\mathbf{\text{u}}\\ & =\frac{(\mathbf{\text{i}}+6\mathbf{\text{j}})\cdot  (3\mathbf{\text{i}}-2\mathbf{\text{j}})}{{\| \mathbf{\text{i}}+6\mathbf{\text{j}}\| }^{2}}(\mathbf{\text{i}}+6\mathbf{\text{j}})\\ & =\frac{1(3)+6(-2)}{{1}^{2}+{6}^{2}}(\mathbf{\text{i}}+6\mathbf{\text{j}})\\ & =-\frac{9}{37}(\mathbf{\text{i}}+6\mathbf{\text{j}})\\ & =-\frac{9}{37}\mathbf{\text{i}}-\frac{54}{37}\mathbf{\text{j}}.\end{matrix}$$

Sometimes it is useful to decompose vectors—that is, to break a vector apart into a sum. This process is called the *resolution of a vector into components*. Projections allow us to identify two orthogonal vectors having a desired sum. For example, let $\mathbf{\text{v}}=\langle 6,-4\rangle$ and let $\mathbf{\text{u}}=\langle 3,1\rangle .$ We want to decompose the vector $\text{v}$ into orthogonal components such that one of the component vectors has the same direction as $\text{u}$.

We first find the component that has the same direction as $\text{u}$ by projecting $\text{v}$ onto $\text{u}$. Let $\mathbf{\text{p}}={\operatorname{proj}  }_{\mathbf{\text{u}}}\mathbf{\text{v}}.$ Then, we have

$$\begin{matrix}\mathbf{\text{p}} & =\frac{\mathbf{\text{u}}\cdot  \mathbf{\text{v}}}{{\| \mathbf{\text{u}}\| }^{2}}\mathbf{\text{u}}\\ & =\frac{18-4}{9+1}\mathbf{\text{u}}\\ & =\frac{7}{5}\mathbf{\text{u}}=\frac{7}{5}\langle 3,1\rangle =\langle \frac{21}{5},\frac{7}{5}\rangle .\end{matrix}$$

Now consider the vector $\mathbf{\text{q}}=\mathbf{\text{v}}-\mathbf{\text{p}}.$ We have

$$\begin{matrix}\mathbf{\text{q}} & =\mathbf{\text{v}}-\mathbf{\text{p}}\\ & =\langle 6,-4\rangle -\langle \frac{21}{5},\frac{7}{5}\rangle \\ & =\langle \frac{9}{5},-\frac{27}{5}\rangle .\end{matrix}$$

Clearly, by the way we defined $\text{q}$, we have $\mathbf{\text{v}}=\mathbf{\text{q}}+\mathbf{\text{p}},$ and

$$\begin{matrix}\mathbf{\text{q}}\cdot  \mathbf{\text{p}} & =\langle \frac{9}{5},-\frac{27}{5}\rangle \cdot  \langle \frac{21}{5},\frac{7}{5}\rangle \\ & =\frac{9(21)}{25}+\frac{-27(7)}{25}\\ & =\frac{189}{25}-\frac{189}{25}=0.\end{matrix}$$

Therefore, $\text{q}$ and **p** are orthogonal.

**Example 2.28.** *Resolving Vectors into Components.* Express $\mathbf{\text{v}}=\langle 8,-3,-3\rangle$ as a sum of orthogonal vectors such that one of the vectors has the same direction as $\mathbf{\text{u}}=\langle 2,3,2\rangle .$

**Solution.** Let **p** represent the projection of $\text{v}$ onto $\text{u}$:

$$\begin{matrix}\mathbf{\text{p}} & ={\operatorname{proj}  }_{\mathbf{\text{u}}}\mathbf{\text{v}}\\ & =\frac{\mathbf{\text{u}}\cdot  \mathbf{\text{v}}}{{\| \mathbf{\text{u}}\| }^{2}}\mathbf{\text{u}}\\ & =\frac{\langle 2,3,2\rangle \cdot  \langle 8,-3,-3\rangle }{{\| \langle 2,3,2\rangle \| }^{2}}\langle 2,3,2\rangle \\ & =\frac{16-9-6}{{2}^{2}+{3}^{2}+{2}^{2}}\langle 2,3,2\rangle \\ & =\frac{1}{17}\langle 2,3,2\rangle \\ & =\langle \frac{2}{17},\frac{3}{17},\frac{2}{17}\rangle .\end{matrix}$$

Then,

$$\mathbf{\text{q}}=\mathbf{\text{v}}-\mathbf{\text{p}}=\langle 8,-3,-3\rangle -\langle \frac{2}{17},\frac{3}{17},\frac{2}{17}\rangle =\langle \frac{134}{17},-\frac{54}{17},-\frac{53}{17}\rangle .$$

To check our work, we can use the dot product to verify that **p** and $\text{q}$ are orthogonal vectors:

$$\mathbf{\text{p}}\cdot  \mathbf{\text{q}}=\langle \frac{2}{17},\frac{3}{17},\frac{2}{17}\rangle \cdot  \langle \frac{134}{17},-\frac{54}{17},-\frac{53}{17}\rangle =\frac{268}{289}-\frac{162}{289}-\frac{106}{289}=0.$$

Then,

$$\mathbf{\text{v}}=\mathbf{\text{p}}+\mathbf{\text{q}}=\langle \frac{2}{17},\frac{3}{17},\frac{2}{17}\rangle +\langle \frac{134}{17},-\frac{54}{17},-\frac{53}{17}\rangle .$$

**Checkpoint 2.27.** Express $\mathbf{\text{v}}=5\mathbf{\text{i}}-\mathbf{\text{j}}$ as a sum of orthogonal vectors such that one of the vectors has the same direction as $\mathbf{\text{u}}=4\mathbf{\text{i}}+2\mathbf{\text{j}}.$

**Solution.** $\mathbf{\text{v}}=\mathbf{\text{p}}+\mathbf{\text{q}},$ where $\mathbf{\text{p}}=\frac{18}{5}\mathbf{\text{i}}+\frac{9}{5}\mathbf{\text{j}}$ and $\mathbf{\text{q}}=\frac{7}{5}\mathbf{\text{i}}-\frac{14}{5}\mathbf{\text{j}}$

**Hint.** Start by finding the projection of $\text{v}$ onto $\text{u}$.

**Example 2.29.** *Scalar Projection of Velocity.* A container ship leaves port traveling $15^\circ$ north of east. Its engine generates a speed of 20 knots along that path (see the following figure). In addition, the ocean current moves the ship northeast at a speed of 2 knots. Considering both the engine and the current, how fast is the ship moving in the direction $15^\circ$ north of east? Round the answer to two decimal places.

![This figure is an image of a ship. The ship is at the origin of two perpendicular axes. The horizontal axis is labeled “east.” The second axis is vertical and labeled “north.” From the ship there are two vectors. The first is labeled “v” and has an angle of 15 degrees between the East axis and the vector v. The second vector is labeled “w” and has an angle of 45 degrees between the East axis and the vector w.](images/CNX_Calc_Figure_12_03_010.jpg)

**Solution.** Let $\text{v}$ be the velocity vector generated by the engine, and let $\text{w}$ be the velocity vector of the current. We already know $\| \mathbf{\text{v}}\| =20$ along the desired route. We just need to add in the scalar projection of $\text{w}$ onto $\text{v}$. We get

$$\begin{matrix}{\text{comp}}_{\mathbf{\text{v}}}\mathbf{\text{w}} & =\frac{\mathbf{\text{v}}\cdot  \mathbf{\text{w}}}{\| \mathbf{\text{v}}\| }\\ & =\frac{\| \mathbf{\text{v}}\| \| \mathbf{\text{w}}\| \cos  (30^\circ )}{\| \mathbf{\text{v}}\| }\\ & =\| \mathbf{\text{w}}\| \cos  (30^\circ )\\ & =2\frac{\sqrt{3}}{2}=\sqrt{3}\approx 1.73\;\text{knots}.\end{matrix}$$

The ship is moving at 21.73 knots in the direction $15^\circ$ north of east.

**Checkpoint 2.28.** Repeat the previous example, but assume the ocean current is moving southeast instead of northeast, as shown in the following figure.

![This figure is an image of a ship. The ship is at the origin of two perpendicular axes. The horizontal axis is labeled “east.” The second axis is vertical and labeled “north.” From the ship there are two vectors. The first is labeled “v” and has an angle of 15 degrees between the East axis and the vector v. The second vector is labeled “w” and has an angle of 45 degrees between the East axis and the vector w. Vector w is below the East axis in the fourth quadrant.](images/CNX_Calc_Figure_12_03_011.jpg)

**Solution.** 21 knots

**Hint.** Compute the scalar projection of $\text{w}$ onto $\text{v}$.

### Work

Now that we understand dot products, we can see how to apply them to real-life situations. The most common application of the dot product of two vectors is in the calculation of work.

From physics, we know that work is done when an object is moved by a force. When the force is constant and applied in the same direction the object moves, then we define the work done as the product of the force and the distance the object travels: $W=Fd.$ We saw several examples of this type in earlier chapters. Now imagine the direction of the force is different from the direction of motion, as with the example of a child pulling a wagon. To find the work done, we need to multiply the component of the force that acts in the direction of the motion by the magnitude of the displacement. The dot product allows us to do just that. If we represent an applied force by a vector **F** and the displacement of an object by a vector **s**, then the *work done by the force* is the dot product of **F** and **s**.

> **Definition.** When a constant force is applied to an object so the object moves in a straight line from point *P* to point *Q*, the work *W* done by the force **F**, acting at an angle *θ* from the line of motion, is given by
> $$W=\mathbf{\text{F}}\cdot  \overset{\to }{PQ}=\| \mathbf{\text{F}}\| \| \overset{\to }{PQ}\| \cos  \;theta.$$

Let’s revisit the problem of the child’s wagon introduced earlier. Suppose a child is pulling a wagon with a force having a magnitude of 8 lb on the handle at an angle of 55°. If the child pulls the wagon 50 ft, find the work done by the force (Figure 2.50).

![The horizontal component of the force is the projection of **F** onto the positive *x*-axis.](images/CNX_Calc_Figure_12_03_007.jpg)

We have

$$W=\| \mathbf{\text{F}}\| \| \overset{\to }{PQ}\| \cos  \;theta=8(50)(\cos  (55^\circ ))\approx 229\;\text{ft}\cdot  \text{lb}.$$

In U.S. standard units, we measure the magnitude of force $\| \mathbf{\text{F}}\|$ in pounds. The magnitude of the displacement vector $\| \overset{\to }{PQ}\|$ tells us how far the object moved, and it is measured in feet. The customary unit of measure for work, then, is the foot-pound. One foot-pound is the amount of work required to move an object weighing 1 lb a distance of 1 ft straight up. In the metric system, the unit of measure for force is the newton (N), and the unit of measure of magnitude for work is a newton-meter (N·m), or a joule (J).

**Example 2.30.** *Calculating Work.* A conveyor belt generates a force $\mathbf{\text{F}}=5\mathbf{\text{i}}-3\mathbf{\text{j}}+\mathbf{\text{k}}$ that moves a suitcase from point $(1,1,1)$ to point $(9,4,7)$ along a straight line. Find the work done by the conveyor belt. The distance is measured in meters and the force is measured in newtons.

**Solution.** The displacement vector $\overset{\to }{PQ}$ has initial point $(1,1,1)$ and terminal point $(9,4,7)\text{:}$

$$\overset{\to }{PQ}=\langle 9-1,4-1,7-1\rangle =\langle 8,3,6\rangle =8\mathbf{\text{i}}+3\mathbf{\text{j}}+6\mathbf{\text{k}}.$$

Work is the dot product of force and displacement:

$$\begin{matrix}W & =\mathbf{\text{F}}\cdot  \overset{\to }{PQ}\\ & =(5\mathbf{\text{i}}-3\mathbf{\text{j}}+\mathbf{\text{k}})\cdot  (8\mathbf{\text{i}}+3\mathbf{\text{j}}+6\mathbf{\text{k}})\\ & =5(8)+(-3)(3)+1(6)\\ & =37\text{N}\cdot  \text{m}\\ & =37\;\text{J}.\end{matrix}$$

**Checkpoint 2.29.** A constant force of 30 lb is applied at an angle of 60° to pull a handcart 10 ft across the ground (Figure 2.51). What is the work done by this force?

![This figure is an image of a hand cart with a crate. The vertical handle of the hand cart has two vectors. The first is horizontal to the handle and labeled “s.” The second is from the handle and labeled “F.” The angle between the two vectors is 60 degrees.](images/CNX_Calc_Figure_12_03_008.jpg)

**Solution.** 150 ft-lb

**Hint.** Use the definition of work as the dot product of force and distance.

### Key Concepts

- The dot product, or scalar product, of two vectors $\mathbf{\text{u}}=\langle {u}_{1},{u}_{2},{u}_{3}\rangle$ and $\mathbf{\text{v}}=\langle {v}_{1},{v}_{2},{v}_{3}\rangle$ is $\mathbf{\text{u}}\cdot  \mathbf{\text{v}}={u}_{1}{v}_{1}+{u}_{2}{v}_{2}+{u}_{3}{v}_{3}.$
- The dot product satisfies the following properties:
  - $\mathbf{\text{u}}\cdot  \mathbf{\text{v}}=\mathbf{\text{v}}\cdot  \mathbf{\text{u}}$
  - $\mathbf{\text{u}}\cdot  (\mathbf{\text{v}}+\mathbf{\text{w}})=\mathbf{\text{u}}\cdot  \mathbf{\text{v}}+\mathbf{\text{u}}\cdot  \mathbf{\text{w}}$
  - $c(\mathbf{\text{u}}\cdot  \mathbf{\text{v}})=(c\mathbf{\text{u}})\cdot  \mathbf{\text{v}}=\mathbf{\text{u}}\cdot  (c\mathbf{\text{v}})$
  - $\mathbf{\text{v}}\cdot  \mathbf{\text{v}}={\| \mathbf{\text{v}}\| }^{2}$
- The dot product of two vectors can be expressed, alternatively, as $\mathbf{\text{u}}\cdot  \mathbf{\text{v}}=\| \mathbf{\text{u}}\| \| \mathbf{\text{v}}\| \cos  \;theta.$ This form of the dot product is useful for finding the measure of the angle formed by two vectors.
- Vectors $\text{u}$ and $\text{v}$ are orthogonal if $\mathbf{\text{u}}\cdot  \mathbf{\text{v}}=0.$
- The angles formed by a nonzero vector and the coordinate axes are called the *direction angles* for the vector. The cosines of these angles are known as the *direction cosines*.
- The vector projection of $\text{v}$ onto $\text{u}$ is the vector ${\operatorname{proj}  }_{\mathbf{\text{u}}}\mathbf{\text{v}}=\frac{\mathbf{\text{u}}\cdot  \mathbf{\text{v}}}{{\| \mathbf{\text{u}}\| }^{2}}\mathbf{\text{u}}.$ The magnitude of this vector is known as the *scalar projection* of $\text{v}$ onto $\text{u}$, given by ${\text{comp}}_{\mathbf{\text{u}}}\mathbf{\text{v}}=\frac{\mathbf{\text{u}}\cdot  \mathbf{\text{v}}}{\| \mathbf{\text{u}}\| }.$
- Work is done when a force is applied to an object, causing displacement. When the force is represented by the vector **F** and the displacement is represented by the vector **s**, then the work done *W* is given by the formula $W=\mathbf{\text{F}}\cdot  s=\| \mathbf{\text{F}}\| \| \mathbf{\text{s}}\| \cos  \;theta.$

### Key Equations

|  |  |
|---|---|
| **Dot product of $$u and v** | $\begin{matrix}\mathbf{\text{u}}\cdot  \mathbf{\text{v}} & ={u}_{1}{v}_{1}+{u}_{2}{v}_{2}+{u}_{3}{v}_{3}\\ & =\\| \mathbf{\text{u}}\\| \\| \mathbf{\text{v}}\\| \cos  \;theta\end{matrix}$ |
| **Cosine of the angle formed by** $\mathbf{\text{u}}$ $\mathbf{\text{v}}$ | $\cos  \;theta=\frac{\mathbf{\text{u}}\cdot  \mathbf{\text{v}}}{\\| \mathbf{\text{u}}\\| \\| \mathbf{\text{v}}\\| }$ |
| **Vector projection of** $\mathbf{\text{v}}$ $\mathbf{\text{u}}$ | ${\operatorname{proj}  }_{\mathbf{\text{u}}}\mathbf{\text{v}}=\frac{\mathbf{\text{u}}\cdot  \mathbf{\text{v}}}{{\\| \mathbf{\text{u}}\\| }^{2}}\mathbf{\text{u}}$ |
| **Scalar projection of** $\mathbf{\text{v}}$ $\mathbf{\text{u}}$ | ${\text{comp}}_{\mathbf{\text{u}}}\mathbf{\text{v}}=\frac{\mathbf{\text{u}}\cdot  \mathbf{\text{v}}}{\\| \mathbf{\text{u}}\\| }$ |
| **Work done by a force F to move an object through displacement vector** $\overset{\to }{PQ}$ | $W=\mathbf{\text{F}}\cdot  \overset{\to }{PQ}=\\| \mathbf{\text{F}}\\| \\| \overset{\to }{PQ}\\| \cos  \;theta$ |

### Exercises

For the following exercises, the vectors $\text{u}$ and $\text{v}$ are given. Calculate the dot product $\mathbf{\text{u}}\cdot  \mathbf{\text{v}}.$

**1.** $\mathbf{\text{u}}=\langle 3,0\rangle ,$ $\mathbf{\text{v}}=\langle 2,2\rangle$

**Solution.** 6

**2.** $\mathbf{\text{u}}=\langle 3,-4\rangle ,$ $\mathbf{\text{v}}=\langle 4,3\rangle$

**3.** $\mathbf{\text{u}}=\langle 2,2,-1\rangle ,$ $\mathbf{\text{v}}=\langle -1,2,2\rangle$

**Solution.** 0

**4.** $\mathbf{\text{u}}=\langle 4,5,-6\rangle ,$ $\mathbf{\text{v}}=\langle 0,-2,-3\rangle$

For the following exercises, the vectors **a**, **b**, and **c** are given. Determine the vectors $(\mathbf{\text{a}}\cdot  \text{b})\text{c}$ and $(\mathbf{\text{a}}\cdot  \text{c})\text{b}.$ Express the vectors in component form.

**5.** $\mathbf{\text{a}}=\langle 2,0,-3\rangle ,$ $\text{b}=\langle -4,-7,1\rangle ,$ $\text{c}=\langle 1,1,-1\rangle$

**Solution.** $(\mathbf{\text{a}}\cdot  \text{b})\text{c}=\langle -11,-11,11\rangle ;$ $(\mathbf{\text{a}}\cdot  \text{c})\text{b}=\langle -20,-35,5\rangle$

**6.** $\mathbf{\text{a}}=\langle 0,1,2\rangle ,$ $\text{b}=\langle -1,0,1\rangle ,$ $\text{c}=\langle 1,0,-1\rangle$

**7.** $\mathbf{\text{a}}=\mathbf{\text{i}}+\mathbf{\text{j}},$ $\text{b}=\mathbf{\text{i}}-\mathbf{\text{k}},$ $\text{c}=\mathbf{\text{i}}-2\mathbf{\text{k}}$

**Solution.** $(\mathbf{\text{a}}\cdot  \text{b})\text{c}=\langle 1,0,-2\rangle ;$ $(\mathbf{\text{a}}\cdot  \text{c})\text{b}=\langle 1,0,-1\rangle$

**8.** $\mathbf{\text{a}}=\mathbf{\text{i}}-\mathbf{\text{j}}+\mathbf{\text{k}},$ $\text{b}=\mathbf{\text{j}}+3\mathbf{\text{k}},$ $\text{c}=-\mathbf{\text{i}}+2\text{j}-4\mathbf{\text{k}}$

For the following exercises, the two-dimensional vectors **a** and **b** are given.

1. Find the measure of the angle $theta$ between **a** and **b**. Express the answer in radians rounded to two decimal places, if it is not possible to express it exactly.
2. Is $theta$ an acute angle?

**9.** **[T]** $\mathbf{\text{a}}=\langle 3,-1\rangle ,$ $\text{b}=\langle -4,0\rangle$

**Solution.** a. $theta=2.82$ rad; b. $theta$ is not acute.

**10.** **[T]** $\mathbf{\text{a}}=\langle 2,1\rangle ,$ $\text{b}=\langle -1,3\rangle$

**11.** $\mathbf{\text{u}}=3\mathbf{\text{i}},$ $\mathbf{\text{v}}=4\mathbf{\text{i}}+4\mathbf{\text{j}}$

**Solution.** a. $theta=\frac{pi}{4}$ rad; b. $theta$ is acute.

**12.** $\mathbf{\text{u}}=5\text{i},$ $\mathbf{\text{v}}=-6\mathbf{\text{i}}+6\mathbf{\text{j}}$

For the following exercises, find the measure of the angle between the three-dimensional vectors **a** and **b**. Express the answer in radians rounded to two decimal places, if it is not possible to express it exactly.

**13.** $\mathbf{\text{a}}=\langle 3,-1,2\rangle ,$ $\text{b}=\langle 1,-1,-2\rangle$

**Solution.** $theta=\frac{pi}{2}$

**14.** $\mathbf{\text{a}}=\langle 0,-1,-3\rangle ,$ $\text{b}=\langle 2,3,-1\rangle$

**15.** $\mathbf{\text{a}}=\mathbf{\text{i}}+\mathbf{\text{j}},$ $\text{b}=\mathbf{\text{j}}-\text{k}$

**Solution.** $theta=\frac{pi}{3}$

**16.** $\mathbf{\text{a}}=\mathbf{\text{i}}-2\text{j}+\mathbf{\text{k}},$ $\text{b}=\mathbf{\text{i}}+\mathbf{\text{j}}-2\mathbf{\text{k}}$

**17.** **[T]** $\mathbf{\text{a}}=3\mathbf{\text{i}}-\mathbf{\text{j}}-2\mathbf{\text{k}},$ $\text{b}=\mathbf{\text{v}}+\text{w},$ where $\mathbf{\text{v}}=-2\mathbf{\text{i}}-3\mathbf{\text{j}}+2\mathbf{\text{k}}$ and $\mathbf{\text{w}}=\mathbf{\text{i}}+2\mathbf{\text{k}}$

**Solution.** $theta=2$ rad

**18.** **[T]** $\mathbf{\text{a}}=3\mathbf{\text{i}}-\mathbf{\text{j}}+2\mathbf{\text{k}},$ $\text{b}=\mathbf{\text{v}}-\text{w},$ where $\mathbf{\text{v}}=2\mathbf{\text{i}}+\mathbf{\text{j}}+4\mathbf{\text{k}}$ and $\mathbf{\text{w}}=6\mathbf{\text{i}}+\mathbf{\text{j}}+2\mathbf{\text{k}}$

For the following exercises determine whether the given vectors are orthogonal.

**19.** $\mathbf{\text{a}}=\langle x,y\rangle ,$ $\text{b}=\langle -y,x\rangle ,$ where *x* and *y* are nonzero real numbers

**Solution.** Orthogonal

**20.** $\mathbf{\text{a}}=\langle x,x\rangle ,$ $\text{b}=\langle -y,y\rangle ,$ where *x* and *y* are nonzero real numbers

**21.** $\mathbf{\text{a}}=3\mathbf{\text{i}}-\mathbf{\text{j}}-2\mathbf{\text{k}},$ $\text{b}=-2\mathbf{\text{i}}-3\text{j}+\text{k}$

**Solution.** Not orthogonal

**22.** $\mathbf{\text{a}}=\mathbf{\text{i}}-\mathbf{\text{j}},$ $\text{b}=7\mathbf{\text{i}}+2\text{j}-\text{k}$

**23.** Find all two-dimensional vectors **a** orthogonal to vector $\text{b}=\langle 3,4\rangle .$ Express the answer in component form.

**Solution.** $\mathbf{\text{a}}=\langle -\frac{4alpha}{3},alpha\rangle ,$ where $alpha\ne 0$ is a real number

**24.** Find all two-dimensional vectors **a** orthogonal to vector $\text{b}=\langle 5,-6\rangle .$ Express the answer by using standard unit vectors.

**25.** Determine all three-dimensional vectors $\text{u}$ orthogonal to vector $\mathbf{\text{v}}=\langle 1,1,0\rangle .$ Express the answer by using standard unit vectors.

**Solution.** $\mathbf{\text{u}}=-alpha\mathbf{\text{i}}+alpha\text{j}+beta\mathbf{\text{k}},$ where $alpha$ and $beta$ are real numbers such that ${alpha}^{2}+{beta}^{2}\ne 0$

**26.** Determine all three-dimensional vectors $\text{u}$ orthogonal to vector $\mathbf{\text{v}}=\mathbf{\text{i}}-\mathbf{\text{j}}-\text{k}.$ Express the answer in component form.

**27.** Determine the real number $alpha$ such that vectors $\mathbf{\text{a}}=2\mathbf{\text{i}}+3\text{j}$ and $\text{b}=9\mathbf{\text{i}}+alpha\text{j}$ are orthogonal.

**Solution.** $alpha=-6$

**28.** Determine the real number $alpha$ such that vectors $\mathbf{\text{a}}=-3\mathbf{\text{i}}+2\text{j}$ and $\text{b}=2\mathbf{\text{i}}+alpha\text{j}$ are orthogonal.

**29.** **[T]** Consider the points $P(4,5)$ and $Q(5,-7).$

1. Determine vectors $\overset{\to }{OP}$ and $\overset{\to }{OQ}.$ Express the answer by using standard unit vectors.
2. Determine the measure of angle *O* in triangle *OPQ*. Express the answer in degrees rounded to two decimal places.

**Solution.** a. $\overset{\to }{OP}=4\mathbf{\text{i}}+5\mathbf{\text{j}},$ $\overset{\to }{OQ}=5\mathbf{\text{i}}-7\text{j};$ b. $105.8^\circ$

**30.** **[T]** Consider points $A(1,1),$ $B(2,-7),$ and $C(6,3).$

1. Determine vectors $\overset{\to }{BA}$ and $\overset{\to }{BC}.$ Express the answer in component form.
2. Determine the measure of angle *B* in triangle *ABC*. Express the answer in degrees rounded to two decimal places.

**31.** Determine the measure of angle *A* in triangle *ABC*, where $A(1,1,8),$ $B(4,-3,-4),$ and $C(-3,1,5).$ Express your answer in degrees rounded to two decimal places.

**Solution.** $68.33^\circ$

**32.** Consider points $P(3,7,-2)$ and $Q(1,1,-3).$ Determine the angle between vectors $\overset{\to }{OP}$ and $\overset{\to }{OQ}.$ Express the answer in degrees rounded to two decimal places.

For the following exercises, determine which (if any) pairs of the following vectors are orthogonal.

**33.** $\mathbf{\text{u}}=\langle 3,7,-2\rangle ,$ $\mathbf{\text{v}}=\langle 5,-3,-3\rangle ,$ $\mathbf{\text{w}}=\langle 0,1,-1\rangle$

**Solution.** $\text{u}$ and $\text{v}$ are orthogonal; $\text{v}$ and $\text{w}$ are orthogonal.

**34.** $\mathbf{\text{u}}=\mathbf{\text{i}}-\mathbf{\text{k}},$ $\mathbf{\text{v}}=5\text{j}-5\mathbf{\text{k}},$ $\mathbf{\text{w}}=10\text{j}$

**35.** Use vectors to show that a parallelogram with equal diagonals is a rectangle.

**36.** Use vectors to show that the diagonals of a rhombus are perpendicular.

**37.** Show that $\mathbf{\text{u}}\cdot  (\mathbf{\text{v}}+\mathbf{\text{w}})=\mathbf{\text{u}}\cdot  \mathbf{\text{v}}+\mathbf{\text{u}}\cdot  \mathbf{\text{w}}$ is true for any vectors $\text{u}$, $\text{v}$, and $\text{w}$.

**38.** Verify the identity $\mathbf{\text{u}}\cdot  (\mathbf{\text{v}}+\mathbf{\text{w}})=\mathbf{\text{u}}\cdot  \mathbf{\text{v}}+\mathbf{\text{u}}\cdot  \mathbf{\text{w}}$ for vectors $\mathbf{\text{u}}=\langle 1,0,4\rangle ,$ $\mathbf{\text{v}}=\langle -2,3,5\rangle ,$ and $\mathbf{\text{w}}=\langle 4,-2,6\rangle .$

For the following problems, the vector $\text{u}$ is given.

1. Find the direction cosines for the vector $\text{u}$.
2. Find the direction angles for the vector $\text{u}$ expressed in degrees. (Round the answer to the nearest integer.)

**39.** $\mathbf{\text{u}}=\langle 2,2,1\rangle$

**Solution.** a. $\cos  \;alpha=\frac{2}{3},\cos  \;beta=\frac{2}{3},$ and $\cos  \;gamma=\frac{1}{3};$ b. $alpha=48^\circ ,$ $beta=48^\circ ,$ and $gamma=71^\circ$

**40.** $\mathbf{\text{u}}=\mathbf{\text{i}}-2\mathbf{\text{j}}+2\mathbf{\text{k}}$

**41.** $\mathbf{\text{u}}=\langle -1,5,2\rangle$

**Solution.** a. $\cos  \;alpha=-\frac{1}{\sqrt{30}},\cos  \;beta=\frac{5}{\sqrt{30}},$ and $\cos  \;gamma=\frac{2}{\sqrt{30}};$ b. $alpha=101^\circ ,$ $beta=24^\circ ,$ and $gamma=69^\circ$

**42.** $\mathbf{\text{u}}=\langle 2,3,4\rangle$

**43.** Consider $\mathbf{\text{u}}=\langle a,b,c\rangle$ a nonzero three-dimensional vector. Let $\cos  \;alpha,$ $\cos  \;beta,$ and $\cos  \;gamma$ be the direction cosines of $\text{u}$. Show that ${\cos  }^{2}alpha+{\cos  }^{2}beta+{\cos  }^{2}gamma=1.$

**44.** Determine the direction cosines of vector $\mathbf{\text{u}}=\mathbf{\text{i}}+2\mathbf{\text{j}}+2\mathbf{\text{k}}$ and show they satisfy ${\cos  }^{2}alpha+{\cos  }^{2}beta+{\cos  }^{2}gamma=1.$

For the following exercises, the vectors $\text{u}$ and $\text{v}$ are given.

1. Find the vector projection $\text{w}={\operatorname{proj}  }_{\mathbf{\text{u}}}\mathbf{\text{v}}$ of vector $\text{v}$ onto vector $\text{u}$. Express your answer in component form.
2. Find the scalar projection ${\text{comp}}_{\text{u}}\text{v}$ of vector $\text{v}$ onto vector **u.**

**45.** $\mathbf{\text{u}}=5\mathbf{\text{i}}+2\mathbf{\text{j}},$ $\mathbf{\text{v}}=2\mathbf{\text{i}}+3\mathbf{\text{j}}$

**Solution.** a. $\mathbf{\text{w}}=\langle \frac{80}{29},\frac{32}{29}\rangle ;$ b. ${\text{comp}}_{\text{u}}\text{v}=\frac{16}{\sqrt{29}}$

**46.** $\mathbf{\text{u}}=\langle -4,7\rangle ,$ $\mathbf{\text{v}}=\langle 3,5\rangle$

**47.** $\mathbf{\text{u}}=3\mathbf{\text{i}}+2\mathbf{\text{k}},$ $\mathbf{\text{v}}=2\text{j}+4\mathbf{\text{k}}$

**Solution.** a. $\mathbf{\text{w}}=\langle \frac{24}{13},0,\frac{16}{13}\rangle ;$ b. ${\text{comp}}_{\text{u}}\text{v}=\frac{8}{\sqrt{13}}$

**48.** $\mathbf{\text{u}}=\langle 4,4,0\rangle ,$ $\mathbf{\text{v}}=\langle 0,4,1\rangle$

**49.** Consider the vectors $\mathbf{\text{u}}=4\mathbf{\text{i}}-3\mathbf{\text{j}}$ and $\mathbf{\text{v}}=3\mathbf{\text{i}}+2\mathbf{\text{j}}.$

1. Find the component form of vector $\mathbf{\text{w}}={\operatorname{proj}  }_{\text{u}}\text{v}$ that represents the projection of $\text{v}$ onto $\text{u}$.
2. Write the decomposition $\mathbf{\text{v}}=\text{w}+\text{q}$ of vector $\text{v}$ into the orthogonal components $\text{w}$ and $\text{q}$, where $\text{w}$ is the projection of $\text{v}$ onto $\text{u}$ and $\text{q}$ is a vector orthogonal to the direction of $\text{u}$.

**Solution.** a. $\mathbf{\text{w}}=\langle \frac{24}{25},-\frac{18}{25}\rangle ;$ b. $\text{q}=\langle \frac{51}{25},\frac{68}{25}\rangle ,$ $\mathbf{\text{v}}=\text{w}+\text{q}=\langle \frac{24}{25},-\frac{18}{25}\rangle +\langle \frac{51}{25},\frac{68}{25}\rangle$

**50.** Consider vectors $\mathbf{\text{u}}=2\mathbf{\text{i}}+4\text{j}$ and $\mathbf{\text{v}}=4\text{j}+2\mathbf{\text{k}}.$

1. Find the component form of vector $\mathbf{\text{w}}={\operatorname{proj}  }_{\text{u}}\text{v}$ that represents the projection of $\text{v}$ onto $\text{u}$.
2. Write the decomposition $\mathbf{\text{v}}=\text{w}+\text{q}$ of vector $\text{v}$ into the orthogonal components $\text{w}$ and $\text{q}$, where $\text{w}$ is the projection of $\text{v}$ onto $\text{u}$ and $\text{q}$ is a vector orthogonal to the direction of $\text{u}$.

**51.** A methane molecule has a carbon atom situated at the origin and four hydrogen atoms located at points $P(1,1,-1),Q(1,-1,1),R(-1,1,1),\;\text{and}\;S(-1,-1,-1)$ (see figure).

1. Find the distance between the hydrogen atoms located at *P* and *R*.
2. Find the angle between vectors $\overset{\to }{OS}$ and $\overset{\to }{OR}$ that connect the carbon atom with the hydrogen atoms located at *S* and *R*, which is also called the *bond angle*. Express the answer in degrees rounded to two decimal places.

![This figure is the 3-dimensional coordinate system. There are four points plotted. The first point is labeled “P(1, 1, -1),” the second point is labeled “Q(1, -1, 1),” the third point is labeled “R(-1, 1, 1),” and the fourth point is labeled “S(-1, -1, -1).” There are line segments from Q to P, P to R and R to P. There are also two vectors in standard position. The first has terminal point of R and the second has terminal point of S. The angle between them is represented with an arc.](images/CNX_Calc_Figure_12_03_012.jpg)

**Solution.** a. $2\sqrt{2};$ b. $109.47^\circ$

**52.** **[T]** Find the vectors that join the center of a clock to the hours 1:00, 2:00, and 3:00. Assume the clock is circular with a radius of 1 unit.

**53.** Find the work done by force $\mathbf{\text{F}}=\langle 5,6,-2\rangle$ (measured in Newtons) that moves a particle from point $P(3,-1,0)$ to point $Q(2,3,1)$ along a straight line (the distance is measured in meters).

**Solution.** $17\text{N}\cdot  \text{m}$

**54.** **[T]** A sled is pulled by exerting a force of 100 N on a rope that makes an angle of $25^\circ$ with the horizontal. Find the work done in pulling the sled 40 m. (Round the answer to one decimal place.)

**55.** **[T]** A father is pulling his son on a sled at an angle of $20^\circ$ with the horizontal with a force of 25 lb (see the following image). He pulls the sled in a straight path of 50 ft. How much work was done by the man pulling the sled? (Round the answer to the nearest integer.)

![This figure is an image of a person pulling a child on a sled. The rope for pulling the sled is represented by a vector and labeled “25 lb.” There is an angle between the rope vector and the horizontal ground of 20 degrees.](images/CNX_Calc_Figure_12_03_204.jpg)

**Solution.** 1175 $\text{ft}\cdot  \text{lb}$

**56.** **[T]** A car is towed using a force of 1600 N. The rope used to pull the car makes an angle of 25° with the horizontal. Find the work done in towing the car 2 km. Express the answer in joules $(1\text{J}=1\text{N}\cdot  \text{m})$ rounded to the nearest integer.

**57.** **[T]** A boat sails north aided by a wind blowing in a direction of $\text{N3}0^\circ \text{E}$ with a magnitude of 500 lb. How much work is performed by the wind as the boat moves 100 ft? (Round the answer to two decimal places.)

**Solution.** W = 43301.27 $\text{ft-lb}$

**58.** Vector $\mathbf{\text{p}}=\langle 150,225,375\rangle$ represents the price of certain models of bicycles sold by a bicycle shop. Vector $\mathbf{\text{n}}=\langle 10,7,9\rangle$ represents the number of bicycles sold of each model, respectively. Compute the dot product $\mathbf{\text{p}}\cdot  \mathbf{\text{n}}$ and state its meaning.

**59.** **[T]** Two forces ${\mathbf{\text{F}}}_{1}$ and ${\mathbf{\text{F}}}_{2}$ are represented by vectors with initial points that are at the origin. The first force has a magnitude of 20 lb and the terminal point of the vector is point $P(1,1,0).$ The second force has a magnitude of 40 lb and the terminal point of its vector is point $Q(0,1,1).$ Let **F** be the resultant force of forces ${\mathbf{\text{F}}}_{1}$ and ${\mathbf{\text{F}}}_{2}.$

1. Find the magnitude of **F**. (Round the answer to one decimal place.)
2. Find the direction angles of **F**. (Express the answer in degrees rounded to one decimal place.)

**Solution.** a. $\| {\mathbf{\text{F}}}_{1}+{\text{F}}_{2}\| =52.9$ lb; b. The direction angles are $alpha=74.5^\circ ,$ $beta=36.7^\circ ,$ and $gamma=57.7^\circ .$

**60.** **[T]** Consider $\text{r}(t)=\langle \cos  \;t,\sin  \;t,2t\rangle$ the position vector of a particle at time $t\in [0,30],$ where the components of **r** are expressed in centimeters and time in seconds. Let $\overset{\to }{OP}$ be the position vector of the particle after 1 sec.

1. Show that all vectors $\overset{\to }{PQ},$ where $Q(x,y,z)$ is an arbitrary point, orthogonal to the instantaneous velocity vector $\mathbf{\text{v}}(1)$ of the particle after 1 sec, can be expressed as $\overset{\to }{PQ}=\langle x-\cos  \;1,y-\sin  \;1,z-2\rangle ,$ where $x\;\sin  \;1-y\;\cos  \;1-2z+4=0.$ The set of point *Q* describes a plane called the *normal plane* to the path of the particle at point *P*.
2. Use a CAS to visualize the instantaneous velocity vector and the normal plane at point *P* along with the path of the particle.

### Key Terms

- **direction angles** — the angles formed by a nonzero vector and the coordinate axes
- **direction cosines** — the cosines of the angles formed by a nonzero vector and the coordinate axes
- **dot product or scalar product** — $\mathbf{\text{u}}\cdot  \mathbf{\text{v}}={u}_{1}{v}_{1}+{u}_{2}{v}_{2}+{u}_{3}{v}_{3}$ where $\mathbf{\text{u}}=\langle {u}_{1},{u}_{2},{u}_{3}\rangle$ and $\mathbf{\text{v}}=\langle {v}_{1},{v}_{2},{v}_{3}\rangle$
- **scalar projection** — the magnitude of the vector projection of a vector
- **orthogonal vectors** — vectors that form a right angle when placed in standard position
- **vector projection** — the component of a vector that follows a given direction
- **work done by a force** — work is generally thought of as the amount of energy it takes to move an object; if we represent an applied force by a vector **F** and the displacement of an object by a vector **s**, then the work done by the force is the dot product of **F** and **s**.


## 2.4. The Cross Product


**Learning Objectives.**

- Calculate the cross product of two given vectors.
- Use determinants to calculate a cross product.
- Find a vector orthogonal to two given vectors.
- Determine areas and volumes by using the cross product.
- Calculate the torque of a given force and position vector.

Imagine a mechanic turning a wrench to tighten a bolt. The mechanic applies a force at the end of the wrench. This creates rotation, or torque, which tightens the bolt. We can use vectors to represent the force applied by the mechanic, and the distance (radius) from the bolt to the end of the wrench. Then, we can represent torque by a vector oriented along the axis of rotation. Note that the torque vector is orthogonal to both the force vector and the radius vector.

In this section, we develop an operation called the *cross product,* which allows us to find a vector orthogonal to two given vectors. Calculating torque is an important application of cross products, and we examine torque in more detail later in the section. This material uses a 3 × 3 determinant of the form
  $|\begin{matrix}a & b & c\\d & e & f\\g & h & i\end{matrix}|$, which expands by minors to
      $a|\begin{matrix}e & f\\h & i\end{matrix}|-b|\begin{matrix}d & f\\g & i\end{matrix}|+c|\begin{matrix}d & e\\g & h\end{matrix}|=a(ei-fh)-b(di-fg)+c(dh-eg).$

### The Cross Product and Its Properties

The dot product is a multiplication of two vectors that results in a scalar. In this section, we introduce a product of two vectors that generates a third vector orthogonal to the first two. Consider how we might find such a vector. Let $\mathbf{\text{u}}=\langle {u}_{1},{u}_{2},{u}_{3}\rangle$
and $\mathbf{\text{v}}=\langle {v}_{1},{v}_{2},{v}_{3}\rangle$
be nonzero vectors. We want to find a vector $\mathbf{\text{w}}=\langle {w}_{1},{w}_{2},{w}_{3}\rangle$ orthogonal to both $\mathbf{\text{u}}$ and $\mathbf{\text{v}}$—that is, we want to find $\mathbf{\text{w}}$ such that $\mathbf{\text{u}}\cdot  \mathbf{\text{w}}=0$ and $\mathbf{\text{v}}\cdot  \mathbf{\text{w}}=0.$ Therefore, ${w}_{1},$ ${w}_{2},$ and ${w}_{3}$ must satisfy

$$\begin{matrix}{u}_{1}{w}_{1}+{u}_{2}{w}_{2}+{u}_{3}{w}_{3} & = & 0\\{v}_{1}{w}_{1}+{v}_{2}{w}_{2}+{v}_{3}{w}_{3} & = & 0.\end{matrix}$$

If we multiply the top equation by ${v}_{3}$ and the bottom equation by ${u}_{3}$ and subtract, we can eliminate the variable ${w}_{3},$ which gives

$$({u}_{1}{v}_{3}-{v}_{1}{u}_{3}){w}_{1}+({u}_{2}{v}_{3}-{v}_{2}{u}_{3}){w}_{2}=0.$$

If we select

$$\begin{matrix}{w}_{1} & = & {u}_{2}{v}_{3}-{u}_{3}{v}_{2}\\{w}_{2} & = & -({u}_{1}{v}_{3}-{u}_{3}{v}_{1}),\end{matrix}$$

we get a possible solution vector. Substituting these values back into the original equations gives

$${w}_{3}={u}_{1}{v}_{2}-{u}_{2}{v}_{1}.$$

That is, vector

$$\mathbf{\text{w}}=\langle {u}_{2}{v}_{3}-{u}_{3}{v}_{2},-({u}_{1}{v}_{3}-{u}_{3}{v}_{1}),{u}_{1}{v}_{2}-{u}_{2}{v}_{1}\rangle$$

is orthogonal to both $\mathbf{\text{u}}$ and $\mathbf{\text{v}},$ which leads us to define the following operation, called the cross product.

> **Definition.** Let $\mathbf{\text{u}}=\langle {u}_{1},{u}_{2},{u}_{3}\rangle \;\text{and}\;\mathbf{\text{v}}=\langle {v}_{1},{v}_{2},{v}_{3}\rangle .$ Then, the *cross product* $\mathbf{\text{u}}\;\times \;\mathbf{\text{v}}$ is vector
> $$\begin{matrix}\mathbf{\text{u}}\;\times \;\mathbf{\text{v}} & =({u}_{2}{v}_{3}-{u}_{3}{v}_{2})\mathbf{\text{i}}-({u}_{1}{v}_{3}-{u}_{3}{v}_{1})\mathbf{\text{j}}+({u}_{1}{v}_{2}-{u}_{2}{v}_{1})\mathbf{\text{k}}\\ & =\langle {u}_{2}{v}_{3}-{u}_{3}{v}_{2},-({u}_{1}{v}_{3}-{u}_{3}{v}_{1}),{u}_{1}{v}_{2}-{u}_{2}{v}_{1}\rangle .\end{matrix}$$

From the way we have developed $\mathbf{\text{u}}\;\times \;\mathbf{\text{v}},$ it should be clear that the cross product is orthogonal to both $\mathbf{\text{u}}$ and $\mathbf{\text{v}}.$ However, it never hurts to check. To show that $\mathbf{\text{u}}\;\times \;\mathbf{\text{v}}$ is orthogonal to $\mathbf{\text{u}},$ we calculate the dot product of $\mathbf{\text{u}}$ and $\mathbf{\text{u}}\;\times \;\mathbf{\text{v}}.$

$$\begin{matrix}\mathbf{\text{u}}\cdot  (\mathbf{\text{u}}\;\times \;\mathbf{\text{v}}) & =\langle {u}_{1},{u}_{2},{u}_{3}\rangle \cdot  \langle {u}_{2}{v}_{3}-{u}_{3}{v}_{2},-{u}_{1}{v}_{3}+{u}_{3}{v}_{1},{u}_{1}{v}_{2}-{u}_{2}{v}_{1}\rangle \\ & ={u}_{1}({u}_{2}{v}_{3}-{u}_{3}{v}_{2})+{u}_{2}(-{u}_{1}{v}_{3}+{u}_{3}{v}_{1})+{u}_{3}({u}_{1}{v}_{2}-{u}_{2}{v}_{1})\\ & ={u}_{1}{u}_{2}{v}_{3}-{u}_{1}{u}_{3}{v}_{2}-{u}_{1}{u}_{2}{v}_{3}+{u}_{2}{u}_{3}{v}_{1}+{u}_{1}{u}_{3}{v}_{2}-{u}_{2}{u}_{3}{v}_{1}\\ & =({u}_{1}{u}_{2}{v}_{3}-{u}_{1}{u}_{2}{v}_{3})+(-{u}_{1}{u}_{3}{v}_{2}+{u}_{1}{u}_{3}{v}_{2})+({u}_{2}{u}_{3}{v}_{1}-{u}_{2}{u}_{3}{v}_{1})\\ & =0\end{matrix}$$

In a similar manner, we can show that the cross product is also orthogonal to $\mathbf{\text{v}}.$

**Example 2.31.** *Finding a Cross Product.* Let $\mathbf{\text{p}}=\langle -1,2,5\rangle \;\text{and}\;\mathbf{\text{q}}=\langle 4,0,-3\rangle$ (Figure 2.52). Find $\mathbf{\text{p}}\;\times \;\mathbf{\text{q}}.$

![Finding a cross product to two given vectors.](images/CNX_Calc_Figure_12_04_011.jpg)

**Solution.** Substitute the components of the vectors into Section 2.4:

$$\begin{matrix}\text{p}\;\times \;\text{q} & =\langle -1,2,5\rangle \;\times \;\langle 4,0,-3\rangle \\ & =\langle {p}_{2}{q}_{3}-{p}_{3}{q}_{2},-\left( {p}_{1}{q}_{3} - {p}_{3}{q}_{1} \right),{p}_{1}{q}_{2}-{p}_{2}{q}_{1}\rangle \\ & =\langle {p}_{2}{q}_{3}-{p}_{3}{q}_{2},{p}_{3}{q}_{1}-{p}_{1}{q}_{3},{p}_{1}{q}_{2}-{p}_{2}{q}_{1}\rangle \\ & =\langle 2(-3)-5(0),5\left( 4 \right)-(-1)(-3),(-1)0-2(4)\rangle \\ & =\langle -6,17,-8\rangle .\end{matrix}$$

**Checkpoint 2.30.** Find $\mathbf{\text{p}}\;\times \;\mathbf{\text{q}}$ for $\mathbf{\text{p}}=\langle 5,1,2\rangle$ and $\mathbf{\text{q}}=\langle -2,0,1\rangle .$ Express the answer using standard unit vectors.

**Solution.** $\mathbf{\text{i}}-9\mathbf{\text{j}}+2\mathbf{\text{k}}$

**Hint.** Use the formula $\mathbf{\text{u}}\;\times \;\mathbf{\text{v}}=({u}_{2}{v}_{3}-{u}_{3}{v}_{2})\mathbf{\text{i}}-({u}_{1}{v}_{3}-{u}_{3}{v}_{1})\mathbf{\text{j}}+({u}_{1}{v}_{2}-{u}_{2}{v}_{1})\mathbf{\text{k}}.$

Although it may not be obvious from Section 2.4, the direction of $\mathbf{\text{u}}\;\times \;\mathbf{\text{v}}$ is given by the right-hand rule. If we hold the right hand out with the fingers pointing in the direction of $\mathbf{\text{u}},$ then curl the fingers toward vector $\mathbf{\text{v}},$ the thumb points in the direction of the cross product, as shown.

![The direction of $\mathbf{\text{u}}\;\times \;\mathbf{\text{v}}$ is determined by the right-hand rule.](images/CNX_Calc_Figure_12_04_001.jpg)

Notice what this means for the direction of $\mathbf{\text{v}}\;\times \;\mathbf{\text{u}}.$ If we apply the right-hand rule to $\mathbf{\text{v}}\;\times \;\mathbf{\text{u}},$ we start with our fingers pointed in the direction of $\mathbf{\text{v}},$ then curl our fingers toward the vector $\mathbf{\text{u}}.$ In this case, the thumb points in the opposite direction of $\mathbf{\text{u}}\;\times \;\mathbf{\text{v}}.$ (Try it!)

**Example 2.32.** *Anticommutativity of the Cross Product.* Let $\mathbf{\text{u}}=\langle 0,2,1\rangle$ and $\mathbf{\text{v}}=\langle 3,-1,0\rangle .$ Calculate $\mathbf{\text{u}}\;\times \;\mathbf{\text{v}}$ and $\mathbf{\text{v}}\;\times \;\mathbf{\text{u}}$ and graph them.

![Are the cross products $\mathbf{\text{u}}\;\times \;\mathbf{\text{v}}$ and $\mathbf{\text{v}}\;\times \;\mathbf{\text{u}}$ in the same direction?](images/CNX_Calc_Figure_12_04_012.jpg)

**Solution.** We have

$$\begin{matrix}\mathbf{\text{u}}\;\times \;\mathbf{\text{v}} & = & \langle (0+1),-(0-3),(0-6)\rangle =\langle 1,3,-6\rangle \\\mathbf{\text{v}}\;\times \;\mathbf{\text{u}} & = & \langle (-1-0),-(3-0),(6-0)\rangle =\langle -1,-3,6\rangle .\end{matrix}$$

We see that, in this case, $\mathbf{\text{u}}\;\times \;\mathbf{\text{v}}=-(\mathbf{\text{v}}\;\times \;\mathbf{\text{u}})$ (Figure 2.55). We prove this in general later in this section.

![The cross products $\mathbf{\text{u}}\;\times \;\mathbf{\text{v}}$ and $\mathbf{\text{v}}\;\times \;\mathbf{\text{u}}$ are both orthogonal to $\mathbf{\text{u}}$ and $\mathbf{\text{v}},$ but in opposite directions.](images/CNX_Calc_Figure_12_04_013.jpg)

**Checkpoint 2.31.** Suppose vectors $\mathbf{\text{u}}$ and $\mathbf{\text{v}}$ lie in the *xy*-plane (the *z*-component of each vector is zero). Now suppose the *x*- and *y*-components of $\mathbf{\text{u}}$ and the *y*-component of $\mathbf{\text{v}}$ are all positive, whereas the *x*-component of $\mathbf{\text{v}}$ is negative. Assuming the coordinate axes are oriented in the usual positions, in which direction does $\mathbf{\text{u}}\;\times \;\mathbf{\text{v}}$ point?

**Solution.** Up (the positive *z*-direction)

**Hint.** Remember the right-hand rule.

The cross products of the standard unit vectors $\mathbf{\text{i}},\mathbf{\text{j}},$ and $\mathbf{\text{k}}$ can be useful for simplifying some calculations, so let’s consider these cross products. A straightforward application of the definition shows that

$$\mathbf{\text{i}}\;\times \;\mathbf{\text{i}}=\mathbf{\text{j}}\;\times \;\mathbf{\text{j}}=\mathbf{\text{k}}\;\times \;\mathbf{\text{k}}=\mathbf{0}.$$

(The cross product of two vectors is a vector, so each of these products results in the zero vector, not the scalar $0.)$ It’s up to you to verify the calculations on your own.

Furthermore, because the cross product of two vectors is orthogonal to each of these vectors, we know that the cross product of $\mathbf{\text{i}}$ and $\mathbf{\text{j}}$ is parallel to $\mathbf{\text{k}}.$ Similarly, the vector product of $\mathbf{\text{i}}$ and $\mathbf{\text{k}}$ is parallel to $\mathbf{\text{j}},$ and the vector product of $\mathbf{\text{j}}$ and $\mathbf{\text{k}}$ is parallel to $\mathbf{\text{i}}.$ We can use the right-hand rule to determine the direction of each product. Then we have

$$\begin{matrix}\mathbf{\text{i}}\;\times \;\mathbf{\text{j}} & = & \mathbf{\text{k}} &  &  & \mathbf{\text{j}}\;\times \;\mathbf{\text{i}} & = & -\mathbf{\text{k}}\\\mathbf{\text{j}}\;\times \;\mathbf{\text{k}} & = & \mathbf{\text{i}} &  &  & \mathbf{\text{k}}\;\times \;\mathbf{\text{j}} & = & -\mathbf{\text{i}}\\\mathbf{\text{k}}\;\times \;\mathbf{\text{i}} & = & \mathbf{\text{j}} &  &  & \mathbf{\text{i}}\;\times \;\mathbf{\text{k}} & = & -\mathbf{\text{j}}.\end{matrix}$$

These formulas come in handy later.

**Example 2.33.** *Cross Product of Standard Unit Vectors.* Find $\mathbf{\text{i}}\;\times \;(\mathbf{\text{j}}\;\times \;\mathbf{\text{k}}).$

**Solution.** We know that $\mathbf{\text{j}}\;\times \;\mathbf{\text{k}}=\mathbf{\text{i}}.$ Therefore, $\mathbf{\text{i}}\;\times \;(\mathbf{\text{j}}\;\times \;\mathbf{\text{k}})=\mathbf{\text{i}}\;\times \;\mathbf{\text{i}}=\mathbf{0}.$

**Checkpoint 2.32.** Find $(\mathbf{\text{i}}\;\times \;\mathbf{\text{j}})\;\times \;(\mathbf{\text{k}}\;\times \;\mathbf{\text{i}}).$

**Solution.** $-\mathbf{\text{i}}$

**Hint.** Remember the right-hand rule.

As we have seen, the dot product is often called the *scalar product* because it results in a scalar. The cross product results in a vector, so it is sometimes called the *vector product*. These operations are both versions of vector multiplication, but they have very different properties and applications. Let’s explore some properties of the cross product. We prove only a few of them. Proofs of the other properties are left as exercises.

> **Properties of the Cross Product.** Let $\mathbf{\text{u}},\mathbf{\text{v}},$ and $\mathbf{\text{w}}$ be vectors in space, and let $c$ be a scalar.
> $$\begin{matrix}\text{i.} &  &  & \mathbf{\text{u}}\;\times \;\mathbf{\text{v}} & = & -(\mathbf{\text{v}}\;\times \;\mathbf{\text{u}}) &  & \text{Anticommutative property}\\\text{ii.} &  &  & \mathbf{\text{u}}\;\times \;(\mathbf{\text{v}}+\mathbf{\text{w}}) & = & \mathbf{\text{u}}\;\times \;\mathbf{\text{v}}+\mathbf{\text{u}}\;\times \;\mathbf{\text{w}} &  & \text{Distributive property}\\\text{iii.} &  &  & c(\mathbf{\text{u}}\;\times \;\mathbf{\text{v}}) & = & (c\mathbf{\text{u}})\;\times \;\mathbf{\text{v}}=\mathbf{\text{u}}\;\times \;(c\mathbf{\text{v}}) &  & \text{Multiplication by a constant}\\\text{iv.} &  &  & \mathbf{\text{u}}\;\times \;\mathbf{0} & = & \mathbf{0}\;\times \;\mathbf{\text{u}}=\mathbf{0} &  & \text{Cross product of the zero vector}\\\text{v.} &  &  & \mathbf{\text{v}}\;\times \;\mathbf{\text{v}} & = & \mathbf{0} &  & \text{Cross product of a vector with itself}\\\text{vi.} &  &  & \mathbf{\text{u}}\cdot  (\mathbf{\text{v}}\;\times \;\mathbf{\text{w}}) & = & (\mathbf{\text{u}}\;\times \;\mathbf{\text{v}})\cdot  \mathbf{\text{w}} &  & \text{Scalar triple product}\end{matrix}$$

#### Proof

For property $\text{i}.,$ we want to show $\mathbf{\text{u}}\;\times \;\mathbf{\text{v}}=-(\mathbf{\text{v}}\;\times \;\mathbf{\text{u}}).$ We have

$$\begin{matrix}\mathbf{\text{u}}\;\times \;\mathbf{\text{v}} & =\langle {u}_{1},{u}_{2},{u}_{3}\rangle \;\times \;\langle {v}_{1},{v}_{2},{v}_{3}\rangle \\ & =\langle {u}_{2}{v}_{3}-{u}_{3}{v}_{2},-{u}_{1}{v}_{3}+{u}_{3}{v}_{1},{u}_{1}{v}_{2}-{u}_{2}{v}_{1}\rangle \\ & =-\langle {u}_{3}{v}_{2}-{u}_{2}{v}_{3},-{u}_{3}{v}_{1}+{u}_{1}{v}_{3},{u}_{2}{v}_{1}-{u}_{1}{v}_{2}\rangle \\ & =-\langle {v}_{1},{v}_{2},{v}_{3}\rangle \;\times \;\langle {u}_{1},{u}_{2},{u}_{3}\rangle \\ & =-(\mathbf{\text{v}}\;\times \;\mathbf{\text{u}}).\end{matrix}$$

Unlike most operations we’ve seen, the cross product is not commutative. This makes sense if we think about the right-hand rule.

For property $\text{iv}.,$ this follows directly from the definition of the cross product. We have

$$\begin{matrix}\mathbf{\text{u}}\;\times \;\mathbf{0} & =\langle {u}_{2}(0)-{u}_{3}(0),-({u}_{2}(0)-{u}_{3}(0)),{u}_{1}(0)-{u}_{2}(0)\rangle \\ & =\langle 0,0,0\rangle =\mathbf{0}.\end{matrix}$$

Then, by property i., $\mathbf{0}\;\times \;\mathbf{\text{u}}=\mathbf{0}$ as well. Remember that the dot product of a vector and the zero vector is the *scalar* $0,$ whereas the cross product of a vector with the zero vector is the *vector* $\mathbf{0}.$

Property $\text{vi}.$ looks like the associative property, but note the change in operations:

$$\begin{matrix}\mathbf{\text{u}}\cdot  (\mathbf{\text{v}}\;\times \;\mathbf{\text{w}}) & =\mathbf{\text{u}}\cdot  \langle {v}_{2}{w}_{3}-{v}_{3}{w}_{2},-{v}_{1}{w}_{3}+{v}_{3}{w}_{1},{v}_{1}{w}_{2}-{v}_{2}{w}_{1}\rangle \\ & ={u}_{1}({v}_{2}{w}_{3}-{v}_{3}{w}_{2})+{u}_{2}(-{v}_{1}{w}_{3}+{v}_{3}{w}_{1})+{u}_{3}({v}_{1}{w}_{2}-{v}_{2}{w}_{1})\\ & ={u}_{1}{v}_{2}{w}_{3}-{u}_{1}{v}_{3}{w}_{2}-{u}_{2}{v}_{1}{w}_{3}+{u}_{2}{v}_{3}{w}_{1}+{u}_{3}{v}_{1}{w}_{2}-{u}_{3}{v}_{2}{w}_{1}\\ & =({u}_{2}{v}_{3}-{u}_{3}{v}_{2}){w}_{1}+({u}_{3}{v}_{1}-{u}_{1}{v}_{3}){w}_{2}+({u}_{1}{v}_{2}-{u}_{2}{v}_{1}){w}_{3}\\ & =\langle {u}_{2}{v}_{3}-{u}_{3}{v}_{2},{u}_{3}{v}_{1}-{u}_{1}{v}_{3},{u}_{1}{v}_{2}-{u}_{2}{v}_{1}\rangle \cdot  \langle {w}_{1},{w}_{2},{w}_{3}\rangle \\ & =(\mathbf{\text{u}}\;\times \;\mathbf{\text{v}})\cdot  \mathbf{\text{w}}.\end{matrix}$$

□

**Example 2.34.** *Using the Properties of the Cross Product.* Use the cross product properties to calculate $(2\mathbf{\text{i}}\;\times \;3\mathbf{\text{j}})\;\times \;\mathbf{\text{j}}.$

**Solution.** $$\begin{matrix}(2\mathbf{\text{i}}\;\times \;3\mathbf{\text{j}})\;\times \;\mathbf{\text{j}} & =2(\mathbf{\text{i}}\;\times \;3\mathbf{\text{j}})\;\times \;\mathbf{\text{j}}\\ & =2(3)(\mathbf{\text{i}}\;\times \;\mathbf{\text{j}})\;\times \;\mathbf{\text{j}}\\ & =(6\mathbf{\text{k}})\;\times \;\mathbf{\text{j}}\\ & =6(\mathbf{\text{k}}\;\times \;\mathbf{\text{j}})\\ & =6(-\mathbf{\text{i}})=-6\mathbf{\text{i}}.\end{matrix}$$

**Checkpoint 2.33.** Use the properties of the cross product to calculate $(\mathbf{\text{i}}\;\times \;\mathbf{\text{k}})\;\times \;(\mathbf{\text{k}}\;\times \;\mathbf{\text{j}}).$

**Solution.** $-\mathbf{\text{k}}$

**Hint.** $\mathbf{\text{u}}\;\times \;\mathbf{\text{v}}=-(\mathbf{\text{v}}\;\times \;\mathbf{\text{u}})$

So far in this section, we have been concerned with the direction of the vector $\mathbf{\text{u}}\;\times \;\mathbf{\text{v}},$ but we have not discussed its magnitude. It turns out there is a simple expression for the magnitude of $\mathbf{\text{u}}\;\times \;\mathbf{\text{v}}$ involving the magnitudes of $\mathbf{\text{u}}$ and $\mathbf{\text{v}},$ and the sine of the angle between them.

> **Magnitude of the Cross Product.** Let $\mathbf{\text{u}}$ and $\mathbf{\text{v}}$ be vectors, and let $theta$ be the angle between them. Then, $\| \mathbf{\text{u}}\;\times \;\mathbf{\text{v}}\| =\| \mathbf{\text{u}}\| \cdot  \| \mathbf{\text{v}}\| \cdot  \sin  \;theta.$

#### Proof

Let $\mathbf{\text{u}}=\langle {u}_{1},{u}_{2},{u}_{3}\rangle$ and $\mathbf{\text{v}}=\langle {v}_{1},{v}_{2},{v}_{3}\rangle$ be vectors, and let $theta$ denote the angle between them. Then

$$\begin{matrix}{\| \mathbf{\text{u}}\;\times \;\mathbf{\text{v}}\| }^{2} & ={({u}_{2}{v}_{3}-{u}_{3}{v}_{2})}^{2}+{({u}_{3}{v}_{1}-{u}_{1}{v}_{3})}^{2}+{({u}_{1}{v}_{2}-{u}_{2}{v}_{1})}^{2}\\ & ={u}_{2}^{2}{v}_{3}^{2}-2{u}_{2}{u}_{3}{v}_{2}{v}_{3}+{u}_{3}^{2}{v}_{2}^{2}+{u}_{3}^{2}{v}_{1}^{2}-2{u}_{1}{u}_{3}{v}_{1}{v}_{3}+{u}_{1}^{2}{v}_{3}^{2}+{u}_{1}^{2}{v}_{2}^{2}-2{u}_{1}{u}_{2}{v}_{1}{v}_{2}+{u}_{2}^{2}{v}_{1}^{2}\\ & ={u}_{1}^{2}{v}_{1}^{2}+{u}_{1}^{2}{v}_{2}^{2}+{u}_{1}^{2}{v}_{3}^{2}+{u}_{2}^{2}{v}_{1}^{2}+{u}_{2}^{2}{v}_{2}^{2}+{u}_{2}^{2}{v}_{3}^{2}+{u}_{3}^{2}{v}_{1}^{2}+{u}_{3}^{2}{v}_{2}^{2}+{u}_{3}^{2}{v}_{3}^{2}\\ & \;-({u}_{1}^{2}{v}_{1}^{2}+{u}_{2}^{2}{v}_{2}^{2}+{u}_{3}^{2}{v}_{3}^{2}+2{u}_{1}{u}_{2}{v}_{1}{v}_{2}+2{u}_{1}{u}_{3}{v}_{1}{v}_{3}+2{u}_{2}{u}_{3}{v}_{2}{v}_{3})\\ & =({u}_{1}^{2}+{u}_{2}^{2}+{u}_{3}^{2})({v}_{1}^{2}+{v}_{2}^{2}+{v}_{3}^{2})-{({u}_{1}{v}_{1}+{u}_{2}{v}_{2}+{u}_{3}{v}_{3})}^{2}\\ & ={\| \mathbf{\text{u}}\| }^{2}{\| \mathbf{\text{v}}\| }^{2}-{(\mathbf{\text{u}}\cdot  \mathbf{\text{v}})}^{2}\\ & ={\| \mathbf{\text{u}}\| }^{2}{\| \mathbf{\text{v}}\| }^{2}-{\| \mathbf{\text{u}}\| }^{2}{\| \mathbf{\text{v}}\| }^{2}{\cos  }^{2}theta\\ & ={\| \mathbf{\text{u}}\| }^{2}{\| \mathbf{\text{v}}\| }^{2}(1-{\cos  }^{2}theta)\\ & ={\| \mathbf{\text{u}}\| }^{2}{\| \mathbf{\text{v}}\| }^{2}({\sin  }^{2}theta).\end{matrix}$$

Taking square roots and noting that $\sqrt{{\sin  }^{2}theta}=\sin  \;theta$ for $0\le theta\le 180^\circ ,$ we have the desired result:

$$\| \mathbf{\text{u}}\;\times \;\mathbf{\text{v}}\| =\| \mathbf{\text{u}}\| \| \mathbf{\text{v}}\| \sin  \;theta.$$

□

This definition of the cross product allows us to visualize or interpret the product geometrically. It is clear, for example, that the cross product is defined only for vectors in three dimensions, not for vectors in two dimensions. In two dimensions, it is impossible to generate a vector simultaneously orthogonal to two nonparallel vectors.

**Example 2.35.** *Calculating the Cross Product.* Use Section 2.4 to find the magnitude of the cross product of $\mathbf{\text{u}}=\langle 0,4,0\rangle$ and $\mathbf{\text{v}}=\langle 0,0,-3\rangle .$

**Solution.** We have

$$\begin{matrix}\| \mathbf{\text{u}}\;\times \;\mathbf{\text{v}}\|  & =\| \mathbf{\text{u}}\| \cdot  \| \mathbf{\text{v}}\| \cdot  \sin  \;theta\\ & =\sqrt{{0}^{2}+{4}^{2}+{0}^{2}}\cdot  \sqrt{{0}^{2}+{0}^{2}+{(-3)}^{2}}\cdot  \sin  \;\frac{pi}{2}\\ & =4(3)(1)=12.\end{matrix}$$

**Checkpoint 2.34.** Use Section 2.4 to find the magnitude of $\mathbf{\text{u}}\;\times \;\mathbf{\text{v}},$ where $\mathbf{\text{u}}=\langle -8,0,0\rangle$ and $\mathbf{\text{v}}=\langle 0,2,0\rangle .$

**Solution.** $16$

**Hint.** Vectors $\mathbf{\text{u}}$ and $\mathbf{\text{v}}$ are orthogonal.

### Determinants and the Cross Product

Using Section 2.4 to find the cross product of two vectors is straightforward, and it presents the cross product in the useful component form. The formula, however, is complicated and difficult to remember. Fortunately, we have an alternative. We can calculate the cross product of two vectors using *determinant* notation.

A $2\;\times \;2$ determinant is defined by

$$|\begin{matrix}{a}_{1} & {a}_{2}\\{b}_{1} & {b}_{2}\end{matrix}|={a}_{1}{b}_{2}-{b}_{1}{a}_{2}.$$

For example,

$$|\begin{matrix}3 & -2\\5 & 1\end{matrix}|=3(1)-5(-2)=3+10=13.$$

A $3\;\times \;3$ determinant is defined in terms of $2\;\times \;2$ determinants as follows:

$$|\begin{matrix}{a}_{1} & {a}_{2} & {a}_{3}\\{b}_{1} & {b}_{2} & {b}_{3}\\{c}_{1} & {c}_{2} & {c}_{3}\end{matrix}|={a}_{1}|\begin{matrix}{b}_{2} & {b}_{3}\\{c}_{2} & {c}_{3}\end{matrix}|-{a}_{2}|\begin{matrix}{b}_{1} & {b}_{3}\\{c}_{1} & {c}_{3}\end{matrix}|+{a}_{3}|\begin{matrix}{b}_{1} & {b}_{2}\\{c}_{1} & {c}_{2}\end{matrix}|.$$

Section 2.4 is referred to as the *expansion of the determinant along the first row*. Notice that the multipliers of each of the $2\;\times \;2$ determinants on the right side of this expression are the entries in the first row of the $3\;\times \;3$ determinant. Furthermore, each of the $2\;\times \;2$ determinants contains the entries from the $3\;\times \;3$ determinant that would remain if you crossed out the row and column containing the multiplier. Thus, for the first term on the right, ${a}_{1}$ is the multiplier, and the $2\;\times \;2$ determinant contains the entries that remain if you cross out the first row and first column of the $3\;\times \;3$ determinant. Similarly, for the second term, the multiplier is ${a}_{2},$ and the $2\;\times \;2$ determinant contains the entries that remain if you cross out the first row and second column of the $3\;\times \;3$ determinant. Notice, however, that the coefficient of the second term is negative. The third term can be calculated in similar fashion.

**Example 2.36.** *Using Expansion Along the First Row to Compute a $3\;\times \;3$ Determinant.* Evaluate the determinant $|\begin{matrix}2 & 5 & -1\\-1 & 1 & 3\\-2 & 3 & 4\end{matrix}|.$

**Solution.** We have

$$\begin{matrix}|\begin{matrix}2 & 5 & -1\\-1 & 1 & 3\\-2 & 3 & 4\end{matrix}| & =2|\begin{matrix}1 & 3\\3 & 4\end{matrix}|-5|\begin{matrix}-1 & 3\\-2 & 4\end{matrix}|-1|\begin{matrix}-1 & 1\\-2 & 3\end{matrix}|\\ & =2(4-9)-5(-4+6)-1(-3+2)\\ & =2(-5)-5(2)-1(-1)=-10-10+1\\ & =-19.\end{matrix}$$

**Checkpoint 2.35.** Evaluate the determinant $|\begin{matrix}1 & -2 & -1\\3 & 2 & -3\\1 & 5 & 4\end{matrix}|.$

**Solution.** $40$

**Hint.** Expand along the first row. Don’t forget the second term is negative!

Technically, determinants are defined only in terms of arrays of real numbers. However, the determinant notation provides a useful mnemonic device for the cross product formula.

> **Rule: Cross Product Calculated by a Determinant.** Let $\mathbf{\text{u}}=\langle {u}_{1},{u}_{2},{u}_{3}\rangle$ and $\mathbf{\text{v}}=\langle {v}_{1},{v}_{2},{v}_{3}\rangle$ be vectors. Then the cross product $\mathbf{\text{u}}\;\times \;\mathbf{\text{v}}$ is given by
> $$\mathbf{\text{u}}\;\times \;\mathbf{\text{v}}=|\begin{matrix}\mathbf{\text{i}} & \mathbf{\text{j}} & \mathbf{\text{k}}\\{u}_{1} & {u}_{2} & {u}_{3}\\{v}_{1} & {v}_{2} & {v}_{3}\end{matrix}|=|\begin{matrix}{u}_{2} & {u}_{3}\\{v}_{2} & {v}_{3}\end{matrix}|\mathbf{\text{i}}-|\begin{matrix}{u}_{1} & {u}_{3}\\{v}_{1} & {v}_{3}\end{matrix}|\mathbf{\text{j}}+|\begin{matrix}{u}_{1} & {u}_{2}\\{v}_{1} & {v}_{2}\end{matrix}|\mathbf{\text{k}}.$$

**Example 2.37.** *Using Determinant Notation to find $\mathbf{\text{p}}\;\times \;\mathbf{\text{q}}$.* Let $\mathbf{\text{p}}=\langle -1,2,5\rangle$ and $\mathbf{\text{q}}=\langle 4,0,-3\rangle .$ Find $\mathbf{\text{p}}\;\times \;\mathbf{\text{q}}.$

**Solution.** We set up our determinant by putting the standard unit vectors across the first row, the components of $\mathbf{\text{u}}$ in the second row, and the components of $\mathbf{\text{v}}$ in the third row. Then, we have

$$\begin{matrix}\mathbf{\text{p}}\;\times \;\mathbf{\text{q}} & =|\begin{matrix}\mathbf{\text{i}} & \mathbf{\text{j}} & \mathbf{\text{k}}\\-1 & 2 & 5\\4 & 0 & -3\end{matrix}|=|\begin{matrix}2 & 5\\0 & -3\end{matrix}|\mathbf{\text{i}}-|\begin{matrix}-1 & 5\\4 & -3\end{matrix}|\mathbf{\text{j}}+|\begin{matrix}-1 & 2\\4 & 0\end{matrix}|\mathbf{\text{k}}\\ & =(-6-0)\mathbf{\text{i}}-(3-20)\mathbf{\text{j}}+(0-8)\mathbf{\text{k}}\\ & =-6\mathbf{\text{i}}+17\mathbf{\text{j}}-8\mathbf{\text{k}}.\end{matrix}$$

Notice that this answer confirms the calculation of the cross product in Section 2.7.

**Checkpoint 2.36.** Use determinant notation to find $\mathbf{\text{a}}\;\times \;\mathbf{\text{b}},$ where $\mathbf{\text{a}}=\langle 8,2,3\rangle$ and $\mathbf{\text{b}}=\langle -1,0,4\rangle .$

**Solution.** $8\mathbf{\text{i}}-35\mathbf{\text{j}}+2\mathbf{\text{k}}$

**Hint.** Calculate the determinant $|\begin{matrix}\mathbf{\text{i}} & \mathbf{\text{j}} & \mathbf{\text{k}}\\8 & 2 & 3\\-1 & 0 & 4\end{matrix}|.$

### Using the Cross Product

The cross product is very useful for several types of calculations, including finding a vector orthogonal to two given vectors, computing areas of triangles and parallelograms, and even determining the volume of the three-dimensional geometric shape made of parallelograms known as a *parallelepiped*. The following examples illustrate these calculations.

**Example 2.38.** *Finding a Unit Vector Orthogonal to Two Given Vectors.* Let $\mathbf{\text{a}}=\langle 5,2,-1\rangle$ and $\mathbf{\text{b}}=\langle 0,-1,4\rangle .$ Find a unit vector orthogonal to both $\mathbf{\text{a}}$ and $\mathbf{\text{b}}.$

**Solution.** The cross product $\mathbf{\text{a}}\;\times \;\mathbf{\text{b}}$ is orthogonal to both vectors $\mathbf{\text{a}}$ and $\mathbf{\text{b}}.$ We can calculate it with a determinant:

$$\begin{matrix}\mathbf{\text{a}}\;\times \;\mathbf{\text{b}} & =|\begin{matrix}\mathbf{\text{i}} & \mathbf{\text{j}} & \mathbf{\text{k}}\\5 & 2 & -1\\0 & -1 & 4\end{matrix}|=|\begin{matrix}2 & -1\\-1 & 4\end{matrix}|\mathbf{\text{i}}-|\begin{matrix}5 & -1\\0 & 4\end{matrix}|\mathbf{\text{j}}+|\begin{matrix}5 & 2\\0 & -1\end{matrix}|\mathbf{\text{k}}\\ & =(8-1)\mathbf{\text{i}}-(20-0)\mathbf{\text{j}}+(-5-0)\mathbf{\text{k}}\\ & =7\mathbf{\text{i}}-20\mathbf{\text{j}}-5\mathbf{\text{k}}.\end{matrix}$$

Normalize this vector to find a unit vector in the same direction:

$$\| \mathbf{\text{a}}\;\times \;\mathbf{\text{b}}\| =\sqrt{{(7)}^{2}+{(-20)}^{2}+{(-5)}^{2}}=\sqrt{474}.$$

Thus, $\langle \frac{7}{\sqrt{474}},\frac{-20}{\sqrt{474}},\frac{-5}{\sqrt{474}}\rangle$ is a unit vector orthogonal to $\mathbf{\text{a}}$ and $\mathbf{\text{b}}.$

**Checkpoint 2.37.** Find a unit vector orthogonal to both $\mathbf{\text{a}}$ and $\mathbf{\text{b}},$ where $\mathbf{\text{a}}=\langle 4,0,3\rangle$ and $\mathbf{\text{b}}=\langle 1,1,4\rangle .$

**Solution.** $\langle \frac{-3}{\sqrt{194}},\frac{-13}{\sqrt{194}},\frac{4}{\sqrt{194}}\rangle$

**Hint.** Normalize the cross product.

To use the cross product for calculating areas, we state and prove the following theorem.

> **Area of a Parallelogram.** If we locate vectors $\mathbf{\text{u}}$ and $\mathbf{\text{v}}$ such that they form adjacent sides of a parallelogram, then the area of the parallelogram is given by $\| \mathbf{\text{u}}\;\times \;\mathbf{\text{v}}\|$ (Figure 2.56).

![The parallelogram with adjacent sides $\mathbf{\text{u}}$ and $\mathbf{\text{v}}$ has base $\| \mathbf{\text{u}}\|$ and height $\| \mathbf{\text{v}}\| \sin  \;theta.$](images/CNX_Calc_Figure_12_04_005.jpg)

#### Proof

We show that the magnitude of the cross product is equal to the base times height of the parallelogram.

$$\begin{matrix}\text{Area of a parallelogram} & =\text{base}\;\times \;\text{height}\\ & =\| \mathbf{\text{u}}\| (\| \mathbf{\text{v}}\| \sin  \;theta)\\ & =\| \mathbf{\text{u}}\;\times \;\mathbf{\text{v}}\| \end{matrix}$$

□

**Example 2.39.** *Finding the Area of a Triangle.* Let $P=(1,0,0),Q=(0,1,0),\;\text{and}\;R=(0,0,1)$ be the vertices of a triangle (Figure 2.57). Find its area.

![Finding the area of a triangle by using the cross product.](images/CNX_Calc_Figure_12_04_014.jpg)

**Solution.** We have $\overset{\to }{PQ}=\langle 0-1,1-0,0-0\rangle =\langle -1,1,0\rangle$ and $\overset{\to }{PR}=\langle 0-1,0-0,1-0\rangle =\langle -1,0,1\rangle .$ The area of the parallelogram with adjacent sides $\overset{\to }{PQ}$ and $\overset{\to }{PR}$ is given by $\| \overset{\to }{PQ}\;\times \;\overset{\to }{PR}\| \text{:}$

$$\begin{matrix}\overset{\to }{PQ}\;\times \;\overset{\to }{PR} & = & |\begin{matrix}\mathbf{\text{i}} & \mathbf{\text{j}} & \mathbf{\text{k}}\\-1 & 1 & 0\\-1 & 0 & 1\end{matrix}|=(1-0)\mathbf{\text{i}}-(-1-0)\mathbf{\text{j}}+(0-(-1))\mathbf{\text{k}}=\mathbf{\text{i}}+\mathbf{\text{j}}+\mathbf{\text{k}}\\\| \overset{\to }{PQ}\;\times \;\overset{\to }{PR}\|  & = & \| \langle 1,1,1\rangle \| =\sqrt{{1}^{2}+{1}^{2}+{1}^{2}}=\sqrt{3}.\end{matrix}$$

The area of $\Delta PQR$ is half the area of the parallelogram, or $\sqrt{3}\text{/}2.$

**Checkpoint 2.38.** Find the area of the parallelogram $PQRS$ with vertices $P(1,1,0),Q(7,1,0),R(9,4,2),$ and $S(3,4,2).$

**Solution.** $6\sqrt{13}$

**Hint.** Sketch the parallelogram and identify two vectors that form adjacent sides of the parallelogram.

### The Triple Scalar Product

Because the cross product of two vectors is a vector, it is possible to combine the dot product and the cross product. The dot product of a vector with the cross product of two other vectors is called the triple scalar product because the result is a scalar.

> **Definition.** The *triple scalar product* of vectors $\mathbf{\text{u}},$ $\mathbf{\text{v}},$ and $\mathbf{\text{w}}$ is $\mathbf{\text{u}}\cdot  (\mathbf{\text{v}}\;\times \;\mathbf{\text{w}}).$

> **Calculating a Triple Scalar Product.** The triple scalar product of vectors $\mathbf{\text{u}}={u}_{1}\mathbf{\text{i}}+{u}_{2}\mathbf{\text{j}}+{u}_{3}\mathbf{\text{k}},$ $\mathbf{\text{v}}={v}_{1}\mathbf{\text{i}}+{v}_{2}\mathbf{\text{j}}+{v}_{3}\mathbf{\text{k}},$ and $\mathbf{\text{w}}={w}_{1}\mathbf{\text{i}}+{w}_{2}\mathbf{\text{j}}+{w}_{3}\mathbf{\text{k}}$ is the determinant of the $3\;\times \;3$ matrix formed by the components of the vectors:
> $$\mathbf{\text{u}}\cdot  (\mathbf{\text{v}}\;\times \;\mathbf{\text{w}})=|\begin{matrix}{u}_{1} & {u}_{2} & {u}_{3}\\{v}_{1} & {v}_{2} & {v}_{3}\\{w}_{1} & {w}_{2} & {w}_{3}\end{matrix}|.$$

#### Proof

The calculation is straightforward.

$$\begin{matrix}\mathbf{\text{u}}\cdot  (\mathbf{\text{v}}\;\times \;\mathbf{\text{w}}) & =\langle {u}_{1},{u}_{2},{u}_{3}\rangle \cdot  \langle {v}_{2}{w}_{3}-{v}_{3}{w}_{2},-{v}_{1}{w}_{3}+{v}_{3}{w}_{1},{v}_{1}{w}_{2}-{v}_{2}{w}_{1}\rangle \\ & ={u}_{1}({v}_{2}{w}_{3}-{v}_{3}{w}_{2})+{u}_{2}(-{v}_{1}{w}_{3}+{v}_{3}{w}_{1})+{u}_{3}({v}_{1}{w}_{2}-{v}_{2}{w}_{1})\\ & ={u}_{1}({v}_{2}{w}_{3}-{v}_{3}{w}_{2})-{u}_{2}({v}_{1}{w}_{3}-{v}_{3}{w}_{1})+{u}_{3}({v}_{1}{w}_{2}-{v}_{2}{w}_{1})\\ & =|\begin{matrix}{u}_{1} & {u}_{2} & {u}_{3}\\{v}_{1} & {v}_{2} & {v}_{3}\\{w}_{1} & {w}_{2} & {w}_{3}\end{matrix}|\end{matrix}$$

□

**Example 2.40.** *Calculating the Triple Scalar Product.* Let $\mathbf{\text{u}}=\langle 1,3,5\rangle ,\mathbf{\text{v}}=\langle 2,-1,0\rangle \;\text{and}\;\mathbf{\text{w}}=\langle -3,0,-1\rangle .$ Calculate the triple scalar product $\mathbf{\text{u}}\cdot  (\mathbf{\text{v}}\;\times \;\mathbf{\text{w}}).$

**Solution.** Apply Section 2.4 directly:

$$\begin{matrix}\mathbf{\text{u}}\cdot  (\mathbf{\text{v}}\;\times \;\mathbf{\text{w}}) & =|\begin{matrix}1 & 3 & 5\\2 & -1 & 0\\-3 & 0 & -1\end{matrix}|\\ & =1|\begin{matrix}-1 & 0\\0 & -1\end{matrix}|-3|\begin{matrix}2 & 0\\-3 & -1\end{matrix}|+5|\begin{matrix}2 & -1\\-3 & 0\end{matrix}|\\ & =(1-0)-3(-2-0)+5(0-3)\\ & =1+6-15=-8.\end{matrix}$$

**Checkpoint 2.39.** Calculate the triple scalar product $\mathbf{\text{a}}\cdot  (\mathbf{\text{b}}\;\times \;\mathbf{\text{c}}),$ where $\mathbf{\text{a}}=\langle 2,-4,1\rangle ,$ $\mathbf{\text{b}}=\langle 0,3,-1\rangle ,$ and $\mathbf{\text{c}}=\langle 5,-3,3\rangle .$

**Solution.** $17$

**Hint.** Place the vectors as the rows of a $3\;\times \;3$ matrix, then calculate the determinant.

When we create a matrix from three vectors, we must be careful about the order in which we list the vectors. If we list them in a matrix in one order and then rearrange the rows, the absolute value of the determinant remains unchanged. However, each time two rows switch places, the determinant changes sign:

$$|\begin{matrix}{a}_{1} & {a}_{2} & {a}_{3}\\{b}_{1} & {b}_{2} & {b}_{3}\\{c}_{1} & {c}_{2} & {c}_{3}\end{matrix}|=d\;|\begin{matrix}{b}_{1} & {b}_{2} & {b}_{3}\\{a}_{1} & {a}_{2} & {a}_{3}\\{c}_{1} & {c}_{2} & {c}_{3}\end{matrix}|=-d\;|\begin{matrix}{b}_{1} & {b}_{2} & {b}_{3}\\{c}_{1} & {c}_{2} & {c}_{3}\\{a}_{1} & {a}_{2} & {a}_{3}\end{matrix}|=d\;|\begin{matrix}{c}_{1} & {c}_{2} & {c}_{3}\\{b}_{1} & {b}_{2} & {b}_{3}\\{a}_{1} & {a}_{2} & {a}_{3}\end{matrix}|=-d.$$

Verifying this fact is straightforward, but rather messy. Let’s take a look at this with an example:

$$\begin{matrix}|\begin{matrix}1 & 2 & 1\\-2 & 0 & 3\\4 & 1 & -1\end{matrix}| & =|\begin{matrix}0 & 3\\1 & -1\end{matrix}|-2|\begin{matrix}-2 & 3\\4 & -1\end{matrix}|+|\begin{matrix}-2 & 0\\4 & 1\end{matrix}|\\ & =(0-3)-2(2-12)+(-2-0)=-3+20-2=15.\end{matrix}$$

Switching the top two rows we have

$$|\begin{matrix}-2 & 0 & 3\\1 & 2 & 1\\4 & 1 & -1\end{matrix}|=-2|\begin{matrix}2 & 1\\1 & -1\end{matrix}|+3|\begin{matrix}1 & 2\\4 & 1\end{matrix}|=-2(-2-1)+3(1-8)=6-21=-15.$$

Rearranging vectors in the triple products is equivalent to reordering the rows in the matrix of the determinant. Let $\mathbf{\text{u}}={u}_{1}\mathbf{\text{i}}+{u}_{2}\mathbf{\text{j}}+{u}_{3}\mathbf{\text{k}},$ $\mathbf{\text{v}}={v}_{1}\mathbf{\text{i}}+{v}_{2}\mathbf{\text{j}}+{v}_{3}\mathbf{\text{k}},$ and $\mathbf{\text{w}}={w}_{1}\mathbf{\text{i}}+{w}_{2}\mathbf{\text{j}}+{w}_{3}\mathbf{\text{k}}.$ Applying Section 2.4, we have

$$\mathbf{\text{u}}\cdot  (\mathbf{\text{v}}\;\times \;\mathbf{\text{w}})=|\begin{matrix}{u}_{1} & {u}_{2} & {u}_{3}\\{v}_{1} & {v}_{2} & {v}_{3}\\{w}_{1} & {w}_{2} & {w}_{3}\end{matrix}|\;\text{and}\;\mathbf{\text{u}}\cdot  (\mathbf{\text{w}}\;\times \;\mathbf{\text{v}})=|\begin{matrix}{u}_{1} & {u}_{2} & {u}_{3}\\{w}_{1} & {w}_{2} & {w}_{3}\\{v}_{1} & {v}_{2} & {v}_{3}\end{matrix}|.$$

We can obtain the determinant for calculating $\mathbf{\text{u}}\cdot  (\mathbf{\text{w}}\;\times \;\mathbf{\text{v}})$ by switching the bottom two rows of $\mathbf{\text{u}}\cdot  (\mathbf{\text{v}}\;\times \;\mathbf{\text{w}}).$ Therefore, $\mathbf{\text{u}}\cdot  (\mathbf{\text{v}}\;\times \;\mathbf{\text{w}})=-\mathbf{\text{u}}\cdot  (\mathbf{\text{w}}\;\times \;\mathbf{\text{v}}).$

Following this reasoning and exploring the different ways we can interchange variables in the triple scalar product lead to the following identities:

$$\begin{matrix}\mathbf{\text{u}}\cdot  (\mathbf{\text{v}}\;\times \;\mathbf{\text{w}}) & = & -\mathbf{\text{u}}\cdot  (\mathbf{\text{w}}\;\times \;\mathbf{\text{v}})\\\mathbf{\text{u}}\cdot  (\mathbf{\text{v}}\;\times \;\mathbf{\text{w}}) & = & \mathbf{\text{v}}\cdot  (\mathbf{\text{w}}\;\times \;\mathbf{\text{u}})=\mathbf{\text{w}}\cdot  (\mathbf{\text{u}}\;\times \;\mathbf{\text{v}}).\end{matrix}$$

Let $\mathbf{\text{u}}$ and $\mathbf{\text{v}}$ be two vectors in standard position. If $\mathbf{\text{u}}$ and $\mathbf{\text{v}}$ are not scalar multiples of each other, then these vectors form adjacent sides of a parallelogram. We saw in Section 2.4 that the area of this parallelogram is $\| \mathbf{\text{u}}\;\times \;\mathbf{\text{v}}\| .$ Now suppose we add a third vector $\mathbf{\text{w}}$ that does not lie in the same plane as $\mathbf{\text{u}}$ and $\mathbf{\text{v}}$ but still shares the same initial point. Then these vectors form three edges of a *parallelepiped*, a three-dimensional prism with six faces that are each parallelograms, as shown in Figure 2.58. The volume of this prism is the product of the figure’s height and the area of its base. The triple scalar product of $\mathbf{\text{u}},\mathbf{\text{v}},$ and $\mathbf{\text{w}}$ provides a simple method for calculating the volume of the parallelepiped defined by these vectors.

> **Volume of a Parallelepiped.** The volume of a parallelepiped with adjacent edges given by the vectors $\mathbf{\text{u}},\mathbf{\text{v}},\;\text{and}\;\mathbf{\text{w}}$ is the absolute value of the triple scalar product:
> $$V=|\mathbf{\text{u}}\cdot  (\mathbf{\text{v}}\;\times \;\mathbf{\text{w}})|.$$
> See Figure 2.58.

Note that, as the name indicates, the triple scalar product produces a scalar. The volume formula just presented uses the absolute value of a scalar quantity.

![The height of the parallelepiped is given by $\| {\operatorname{proj}  }_{\text{v}\times \text{w}}\mathbf{\text{u}}\| .$](images/CNX_Calc_Figure_12_04_008.jpg)

#### Proof

The area of the base of the parallelepiped is given by $\| \mathbf{\text{v}}\;\times \;\mathbf{\text{w}}\| .$ The height of the figure is given by $\| {\operatorname{proj}  }_{\text{v}\times \text{w}}\mathbf{\text{u}}\| .$ The volume of the parallelepiped is the product of the height and the area of the base, so we have

$$\begin{matrix}V & =\| {\operatorname{proj}  }_{\mathbf{\text{v}}\;\times \;\mathbf{\text{w}}}\mathbf{\text{u}}\| \| \mathbf{\text{v}}\;\times \;\mathbf{\text{w}}\| \\ & =|\frac{\mathbf{\text{u}}\cdot  (\mathbf{\text{v}}\;\times \;\mathbf{\text{w}})}{\| \mathbf{\text{v}}\;\times \;\mathbf{\text{w}}\| }|\| \mathbf{\text{v}}\;\times \;\mathbf{\text{w}}\| \\ & =|\mathbf{\text{u}}\cdot  (\mathbf{\text{v}}\;\times \;\mathbf{\text{w}})|.\end{matrix}$$

□

**Example 2.41.** *Calculating the Volume of a Parallelepiped.* Let $\mathbf{\text{u}}=\langle -1,-2,1\rangle ,\mathbf{\text{v}}=\langle 4,3,2\rangle ,\;\text{and}\;\mathbf{\text{w}}=\langle 0,-5,-2\rangle .$ Find the volume of the parallelepiped with adjacent edges $\mathbf{\text{u}},\mathbf{\text{v}},\;\text{and}\;\mathbf{\text{w}}$ (Figure 2.59).

![This figure is the 3-dimensional coordinate system. It has three vectors in standard position. The vectors are u = <-1, -2, 1>; v = <4, 3, 2>; and w = <0, -5, -2>.](images/CNX_Calc_Figure_12_04_015.jpg)

**Solution.** We have

$$\begin{matrix}\mathbf{\text{u}}\cdot  (\mathbf{\text{v}}\;\times \;\mathbf{\text{w}}) & =|\begin{matrix}-1 & -2 & 1\\4 & 3 & 2\\0 & -5 & -2\end{matrix}|=(-1)|\begin{matrix}3 & 2\\-5 & -2\end{matrix}|+2|\begin{matrix}4 & 2\\0 & -2\end{matrix}|+|\begin{matrix}4 & 3\\0 & -5\end{matrix}|\\ & =(-1)(-6+10)+2(-8-0)+(-20-0)\\ & =-4-16-20\\ & =-40.\end{matrix}$$

Thus, the volume of the parallelepiped is $|-40|=40$ units³.

**Checkpoint 2.40.** Find the volume of the parallelepiped formed by the vectors $\mathbf{\text{a}}=3\mathbf{\text{i}}+4\mathbf{\text{j}}-\mathbf{\text{k}},$ $\mathbf{\text{b}}=2\mathbf{\text{i}}-\mathbf{\text{j}}-\mathbf{\text{k}},$ and $\mathbf{\text{c}}=3\mathbf{\text{j}}+\mathbf{\text{k}}.$

**Solution.** $8$ units³

**Hint.** Calculate the triple scalar product by finding a determinant.

### Applications of the Cross Product

The cross product appears in many practical applications in mathematics, physics, and engineering. Let’s examine some of these applications here, including the idea of torque, with which we began this section. Other applications show up in later chapters, particularly in our study of vector fields such as gravitational and electromagnetic fields (Introduction to Vector Calculus).

**Example 2.42.** *Using the Triple Scalar Product.* Use the triple scalar product to show that vectors $\mathbf{\text{u}}=\langle 2,0,5\rangle ,\mathbf{\text{v}}=\langle 2,2,4\rangle ,\;\text{and}\;\mathbf{\text{w}}=\langle 1,-1,3\rangle$ are coplanar—that is, show that these vectors lie in the same plane.

**Solution.** Start by calculating the triple scalar product to find the volume of the parallelepiped defined by $\mathbf{\text{u}},\mathbf{\text{v}},\;\text{and}\;\mathbf{\text{w}}\text{:}$

$$\begin{matrix}\mathbf{\text{u}}\cdot  (\mathbf{\text{v}}\;\times \;\mathbf{\text{w}}) & =|\begin{matrix}2 & 0 & 5\\2 & 2 & 4\\1 & -1 & 3\end{matrix}|\\ & =[2(2)(3)+(0)(4)(1)+5(2)(-1)]-[5(2)(1)+(2)(4)(-1)+(0)(2)(3)]\\ & =2-2\\ & =0.\end{matrix}$$

The volume of the parallelepiped is $0$ units³, so one of the dimensions must be zero. Therefore, the three vectors all lie in the same plane.

**Checkpoint 2.41.** Are the vectors $\mathbf{\text{a}}=\mathbf{\text{i}}+\mathbf{\text{j}}-\mathbf{\text{k}},$ $\mathbf{\text{b}}=\mathbf{\text{i}}-\mathbf{\text{j}}+\mathbf{\text{k}},$ and $\mathbf{\text{c}}=\mathbf{\text{i}}+\mathbf{\text{j}}+\mathbf{\text{k}}$ coplanar?

**Solution.** No, the triple scalar product is $-4\ne 0,$ so the three vectors form the adjacent edges of a parallelepiped. They are not coplanar.

**Hint.** Calculate the triple scalar product.

**Example 2.43.** *Finding an Orthogonal Vector.* Only a single plane can pass through any set of three noncolinear points. Find a vector orthogonal to the plane containing points $P=(9,-3,-2),Q=(1,3,0),$ and $R=(-2,5,0).$

**Solution.** The plane must contain vectors $\overset{\to }{PQ}$ and $\overset{\to }{QR}\text{:}$

$$\begin{matrix}\overset{\to }{PQ}=\langle 1-9,3-(-3),0-(-2)\rangle =\langle -8,6,2\rangle \\\overset{\to }{QR}=\langle -2-1,5-3,0-0\rangle =\langle -3,2,0\rangle .\end{matrix}$$

The cross product $\overset{\to }{PQ}\;\times \;\overset{\to }{QR}$ produces a vector orthogonal to both $\overset{\to }{PQ}$ and $\overset{\to }{QR}.$ Therefore, the cross product is orthogonal to the plane that contains these two vectors:

$$\begin{matrix}\overset{\to }{PQ}\;\times \;\overset{\to }{QR} & =|\begin{matrix}\mathbf{\text{i}} & \mathbf{\text{j}} & \mathbf{\text{k}}\\-8 & 6 & 2\\-3 & 2 & 0\end{matrix}|\\ & =0\mathbf{\text{i}}-6\mathbf{\text{j}}-16\mathbf{\text{k}}-(-18\mathbf{\text{k}}+4\mathbf{\text{i}}+0\mathbf{\text{j}})\\ & =-4\mathbf{\text{i}}-6\mathbf{\text{j}}+2\mathbf{\text{k}}.\end{matrix}$$

The vector $-4\mathbf{\text{i}}-6\mathbf{\text{j}}+2\mathbf{\text{k}}$ is orthogonal to the plane containing points $P$, $Q$, and $R$. Any parallel vector, like $\mathbf{\text{i}}+\frac{3}{2}\mathbf{\text{j}}-\frac{1}{2}\mathbf{\text{k}},$ is also orthogonal to the plane.

We have seen how to use the triple scalar product and how to find a vector orthogonal to a plane. Now we apply the cross product to real-world situations.

Sometimes a force causes an object to rotate. For example, turning a screwdriver or a wrench creates this kind of rotational effect, called torque.

> **Definition.** *Torque*, $tau$ (the Greek letter *tau*), measures the tendency of a force to produce rotation about an axis of rotation. Let $\mathbf{\text{r}}$ be a vector with an initial point located on the axis of rotation and with a terminal point located at the point where the force is applied, and let vector $\mathbf{\text{F}}$ represent the force. Then torque is equal to the cross product of $\mathbf{\text{r}}$ and $\mathbf{\text{F}}\text{:}$
> $$tau=\mathbf{\text{r}}\;\times \;\mathbf{\text{F}}.$$
> See Figure 2.60.

![Torque measures how a force causes an object to rotate.](images/CNX_Calc_Figure_12_04_009.jpg)

Think about using a wrench to tighten a bolt. The torque $tau$ applied to the bolt depends on how hard we push the wrench (force) and how far up the handle we apply the force (distance). The torque increases with a greater force on the wrench at a greater distance from the bolt. Common units of torque are the newton-meter or foot-pound. Although torque is dimensionally equivalent to work (it has the same units), the two concepts are distinct. Torque is used specifically in the context of rotation, whereas work typically involves motion along a line.

**Example 2.44.** *Evaluating Torque.* A bolt is tightened by applying a force of $6$ N to a 0.15-m wrench (Figure 2.61). The angle between the wrench and the force vector is $40^\circ .$ Find the magnitude of the torque about the center of the bolt. Round the answer to two decimal places.

![Torque describes the twisting action of the wrench.](images/CNX_Calc_Figure_12_04_010.jpg)

**Solution.** Substitute the given information into the equation defining torque:

$$\| tau\| =\| \mathbf{\text{r}}\;\times \;\mathbf{\text{F}}\| =\| \mathbf{\text{r}}\| \| \mathbf{\text{F}}\| \sin  \;theta=(0.15\;\text{m})(6\;\text{N})\sin  \;40^\circ \approx 0.58\;\text{N}\cdot  \text{m}.$$

**Checkpoint 2.42.** Calculate the force required to produce $15\;\text{N}\cdot  \text{m}$ torque at an angle of $30^\circ$ from a 150-cm rod.

**Solution.** $20$ N

**Hint.** $\| \mathbf{tau}\| =15\text{N}\cdot  \text{m}$ and $\| \mathbf{\text{r}}\| =1.5\text{m}$

### Key Concepts

- The cross product $\mathbf{\text{u}}\;\times \;\mathbf{\text{v}}$ of two vectors $\mathbf{\text{u}}=\langle {u}_{1},{u}_{2},{u}_{3}\rangle$ and $\mathbf{\text{v}}=\langle {v}_{1},{v}_{2},{v}_{3}\rangle$ is a vector orthogonal to both $\mathbf{\text{u}}$ and $\mathbf{\text{v}}.$ Its length is given by $\| \mathbf{\text{u}}\;\times \;\mathbf{\text{v}}\| =\| \mathbf{\text{u}}\| \cdot  \| \mathbf{\text{v}}\| \cdot  \sin  \;theta,$ where $theta$ is the angle between $\mathbf{\text{u}}$ and $\mathbf{\text{v}}.$ Its direction is given by the right-hand rule.
- The algebraic formula for calculating the cross product of two vectors, $\mathbf{\text{u}}=\langle {u}_{1},{u}_{2},{u}_{3}\rangle \;\text{and}\;\mathbf{\text{v}}=\langle {v}_{1},{v}_{2},{v}_{3}\rangle ,$ is $\mathbf{\text{u}}\;\times \;\mathbf{\text{v}}=({u}_{2}{v}_{3}-{u}_{3}{v}_{2})\mathbf{\text{i}}-({u}_{1}{v}_{3}-{u}_{3}{v}_{1})\mathbf{\text{j}}+({u}_{1}{v}_{2}-{u}_{2}{v}_{1})\mathbf{\text{k}}.$
- The cross product satisfies the following properties for vectors $\mathbf{\text{u}},\mathbf{\text{v}},\;\text{and}\;\mathbf{\text{w}},$ and scalar $c\text{:}$
  - $\mathbf{\text{u}}\;\times \;\mathbf{\text{v}}=-(\mathbf{\text{v}}\;\times \;\mathbf{\text{u}})$
  - $\mathbf{\text{u}}\;\times \;(\mathbf{\text{v}}+\mathbf{\text{w}})=\mathbf{\text{u}}\;\times \;\mathbf{\text{v}}+\mathbf{\text{u}}\;\times \;\mathbf{\text{w}}$
  - $c(\mathbf{\text{u}}\;\times \;\mathbf{\text{v}})=(c\mathbf{\text{u}})\;\times \;\mathbf{\text{v}}=\mathbf{\text{u}}\;\times \;(c\mathbf{\text{v}})$
  - $\mathbf{\text{u}}\;\times \;\mathbf{0}=\mathbf{0}\;\times \;\mathbf{\text{u}}=\mathbf{0}$
  - $\mathbf{\text{v}}\;\times \;\mathbf{\text{v}}=0$
  - $\mathbf{\text{u}}\cdot  (\mathbf{\text{v}}\;\times \;\mathbf{\text{w}})=(\mathbf{\text{u}}\;\times \;\mathbf{\text{v}})\cdot  \mathbf{\text{w}}$
- The cross product of vectors $\mathbf{\text{u}}=\langle {u}_{1},{u}_{2},{u}_{3}\rangle$ and $\mathbf{\text{v}}=\langle {v}_{1},{v}_{2},{v}_{3}\rangle$ is the determinant $|\begin{matrix}\mathbf{\text{i}} & \mathbf{\text{j}} & \mathbf{\text{k}}\\{u}_{1} & {u}_{2} & {u}_{3}\\{v}_{1} & {v}_{2} & {v}_{3}\end{matrix}|.$
- If vectors $\mathbf{\text{u}}$ and $\mathbf{\text{v}}$ form adjacent sides of a parallelogram, then the area of the parallelogram is given by $\| \mathbf{\text{u}}\;\times \;\mathbf{\text{v}}\| .$
- The triple scalar product of vectors $\mathbf{\text{u}},$ $\mathbf{\text{v}},$ and $\mathbf{\text{w}}$ is $\mathbf{\text{u}}\cdot  (\mathbf{\text{v}}\;\times \;\mathbf{\text{w}}).$
- The volume of a parallelepiped with adjacent edges given by vectors $\mathbf{\text{u}},\mathbf{\text{v}},\;\text{and}\;\mathbf{\text{w}}$ is $V=|\mathbf{\text{u}}\cdot  (\mathbf{\text{v}}\;\times \;\mathbf{\text{w}})|.$
- If the triple scalar product of vectors $\mathbf{\text{u}},\mathbf{\text{v}},\;\text{and}\;\mathbf{\text{w}}$ is zero, then the vectors are coplanar. The converse is also true: If the vectors are coplanar, then their triple scalar product is zero.
- The cross product can be used to identify a vector orthogonal to two given vectors or to a plane.
- Torque $tau$ measures the tendency of a force to produce rotation about an axis of rotation. If force $\mathbf{\text{F}}$ is acting at a distance $\mathbf{\text{r}}$ from the axis, then torque is equal to the cross product of $\mathbf{\text{r}}$ and $\mathbf{\text{F}}\text{:}$ $tau=\mathbf{\text{r}}\;\times \;\mathbf{\text{F}}.$

### Key Equations

|  |  |
|---|---|
| **The cross product of two vectors in terms of the unit vectors** | $\mathbf{\text{u}}\;\times \;\mathbf{\text{v}}=({u}_{2}{v}_{3}-{u}_{3}{v}_{2})\mathbf{\text{i}}-({u}_{1}{v}_{3}-{u}_{3}{v}_{1})\mathbf{\text{j}}+({u}_{1}{v}_{2}-{u}_{2}{v}_{1})\mathbf{\text{k}}$ |

### Exercises

For the following exercises, the vectors $\mathbf{\text{u}}$ and $\mathbf{\text{v}}$ are given.

1. Find the cross product $\mathbf{\text{u}}\;\times \;\mathbf{\text{v}}$ of the vectors $\mathbf{\text{u}}$ and $\mathbf{\text{v}}.$ Express the answer in component form.
2. Sketch the vectors $\mathbf{\text{u}},\mathbf{\text{v}},$ and $\mathbf{\text{u}}\;\times \;\mathbf{\text{v}}.$

**1.** $\mathbf{\text{u}}=\langle 2,0,0\rangle ,$ $\mathbf{\text{v}}=\langle 2,2,0\rangle$

**Solution.** a. $\mathbf{\text{u}}\;\times \;\mathbf{\text{v}}=\langle 0,0,4\rangle ;$ 
b.

![This figure is the first octant of the 3-dimensional coordinate system. On the x-axis there is a vector labeled “u.” In the x y-plane there is a vector labeled “v.” On the z-axis there is the vector labeled “u cross v.”](images/CNX_Calc_Figure_12_04_206.jpg)

**2.** $\mathbf{\text{u}}=\langle 3,2,-1\rangle ,$ $\mathbf{\text{v}}=\langle 1,1,0\rangle$

**3.** $\mathbf{\text{u}}=2\mathbf{\text{i}}+3\mathbf{\text{j}},$ $\mathbf{\text{v}}=\mathbf{\text{j}}+2\mathbf{\text{k}}$

**Solution.** a. $\mathbf{\text{u}}\;\times \;\mathbf{\text{v}}=\langle 6,-4,2\rangle ;$ 
b.

![This figure is the first octant of the 3-dimensional coordinate system and shows three vectors. The first vector is labeled u and has components <2, 3, 0>. The second vector is labeled v and has components <0, 1, 2>.” The third vector is labeled u cross v and has components <6, -4, 2>.”](images/CNX_Calc_Figure_12_04_208.jpg)

**4.** $\mathbf{\text{u}}=2\mathbf{\text{j}}+3\mathbf{\text{k}},$ $\mathbf{\text{v}}=3\mathbf{\text{i}}+\mathbf{\text{k}}$

**5.** Simplify $(\mathbf{\text{i}}\;\times \;\mathbf{\text{i}}-2\mathbf{\text{i}}\;\times \;\mathbf{\text{j}}-4\mathbf{\text{i}}\;\times \;\mathbf{\text{k}}+3\mathbf{\text{j}}\;\times \;\mathbf{\text{k}})\;\times \;\mathbf{\text{i}}.$

**Solution.** $-2\mathbf{\text{j}}-4\mathbf{\text{k}}$

**6.** Simplify $\mathbf{\text{j}}\;\times \;(\mathbf{\text{k}}\;\times \;\mathbf{\text{j}}+2\mathbf{\text{j}}\;\times \;\mathbf{\text{i}}-3\mathbf{\text{j}}\;\times \;\mathbf{\text{j}}+5\mathbf{\text{i}}\;\times \;\mathbf{\text{k}}).$

In the following exercises, vectors $\mathbf{\text{u}}$ and $\mathbf{\text{v}}$ are given. Find unit vector $\mathbf{\text{w}}$ in the direction of the cross product vector $\mathbf{\text{u}}\;\times \;\mathbf{\text{v}}.$ Express your answer using standard unit vectors.

**7.** $\mathbf{\text{u}}=\langle 3,-1,2\rangle ,$ $\mathbf{\text{v}}=\langle -2,0,1\rangle$

**Solution.** $\mathbf{\text{w}}=-\frac{1}{3\sqrt{6}}\mathbf{\text{i}}-\frac{7}{3\sqrt{6}}\mathbf{\text{j}}-\frac{2}{3\sqrt{6}}\mathbf{\text{k}}$

**8.** $\mathbf{\text{u}}=\langle 2,6,1\rangle ,$ $\mathbf{\text{v}}=\langle 3,0,1\rangle$

**9.** $\mathbf{\text{u}}=\overset{\to }{AB},$ $\mathbf{\text{v}}=\overset{\to }{AC},$ where $A(1,0,1),$ $B(1,-1,3),$ and $C(0,0,5)$

**Solution.** $\mathbf{\text{w}}=-\frac{4}{\sqrt{21}}\mathbf{\text{i}}-\frac{2}{\sqrt{21}}\mathbf{\text{j}}-\frac{1}{\sqrt{21}}\mathbf{\text{k}}$

**10.** $\mathbf{\text{u}}=\overset{\to }{OP},$ $\mathbf{\text{v}}=\overset{\to }{PQ},$ where $P(-1,1,0)$ and $Q(0,2,1)$

**11.** Determine the real number $alpha$ such that $\mathbf{\text{u}}\;\times \;\mathbf{\text{v}}$ and $\mathbf{\text{i}}$ are orthogonal, where $\mathbf{\text{u}}=3\mathbf{\text{i}}+\mathbf{\text{j}}-5\mathbf{\text{k}}$ and $\mathbf{\text{v}}=4\mathbf{\text{i}}-2\mathbf{\text{j}}+alpha\mathbf{\text{k}}.$

**Solution.** $alpha=10$

**12.** Show that $\mathbf{\text{u}}\;\times \;\mathbf{\text{v}}$ and $2\mathbf{\text{i}}-14\mathbf{\text{j}}+2\mathbf{\text{k}}$ cannot be orthogonal for any $alpha$ real number, where $\mathbf{\text{u}}=\mathbf{\text{i}}+7\mathbf{\text{j}}-\mathbf{\text{k}}$ and $\mathbf{\text{v}}=alpha\mathbf{\text{i}}+5\mathbf{\text{j}}+\mathbf{\text{k}}.$

**13.** Show that $\mathbf{\text{u}}\;\times \;\mathbf{\text{v}}$ is orthogonal to $\mathbf{\text{u}}+\mathbf{\text{v}}$ and $\mathbf{\text{u}}-\mathbf{\text{v}},$ where $\mathbf{\text{u}}$ and $\mathbf{\text{v}}$ are nonzero vectors.

**14.** Show that $\mathbf{\text{v}}\;\times \;\mathbf{\text{u}}$ is orthogonal to $(\mathbf{\text{u}}\cdot  \mathbf{\text{v}})(\mathbf{\text{u}}+\mathbf{\text{v}})+\text{u},$ where $\mathbf{\text{u}}$ and $\mathbf{\text{v}}$ are nonzero vectors.

**15.** Calculate the determinant $|\begin{matrix}\mathbf{\text{i}} & \mathbf{\text{j}} & \mathbf{\text{k}}\\1 & -1 & 7\\2 & 0 & 3\end{matrix}|.$

**Solution.** $-3\mathbf{\text{i}}+11\mathbf{\text{j}}+2\mathbf{\text{k}}$

**16.** Calculate the determinant $|\begin{matrix}\mathbf{\text{i}} & \mathbf{\text{j}} & \mathbf{\text{k}}\\0 & 3 & -4\\1 & 6 & -1\end{matrix}|.$

For the following exercises, the vectors $\mathbf{\text{u}}$ and $\mathbf{\text{v}}$ are given. Use determinant notation to find vector $\mathbf{\text{w}}$ orthogonal to vectors $\mathbf{\text{u}}$ and $\mathbf{\text{v}}.$

**17.** $\mathbf{\text{u}}=\langle -1,0,{e}^{t}\rangle ,$ $\mathbf{\text{v}}=\langle 1,{e}^{-t},0\rangle ,$ where $t$ is a real number

**Solution.** $\mathbf{\text{w}}=\langle -1,{e}^{t},-{e}^{-t}\rangle$

**18.** $\mathbf{\text{u}}=\langle 1,0,x\rangle ,$ $\mathbf{\text{v}}=\langle \frac{2}{x},1,0\rangle ,$ where $x$ is a nonzero real number

**19.** Find vector $(\mathbf{\text{a}}-2\text{b})\;\times \;\text{c},$ where $\mathbf{\text{a}}=|\begin{matrix}\mathbf{\text{i}} & \mathbf{\text{j}} & \mathbf{\text{k}}\\2 & -1 & 5\\0 & 1 & 8\end{matrix}|,$ $\text{b}=|\begin{matrix}\text{i} & \text{j} & \text{k}\\0 & 1 & 1\\2 & -1 & -2\end{matrix}|,$ and $\text{c}=\mathbf{\text{i}}+\mathbf{\text{j}}+\text{k}.$

**Solution.** $-26\mathbf{\text{i}}+17\mathbf{\text{j}}+9\mathbf{\text{k}}$

**20.** Find vector $\text{c}\;\times \;(\mathbf{\text{a}}+3\text{b}),$ where $\mathbf{\text{a}}=|\begin{matrix}\mathbf{\text{i}} & \mathbf{\text{j}} & \mathbf{\text{k}}\\5 & 0 & 9\\0 & 1 & 0\end{matrix}|,$ $\text{b}=|\begin{matrix}\mathbf{\text{i}} & \mathbf{\text{j}} & \mathbf{\text{k}}\\0 & -1 & 1\\7 & 1 & -1\end{matrix}|,$ and $\text{c}=\mathbf{\text{i}}-\mathbf{\text{k}}.$

**21.** **[T]** Use the cross product $\mathbf{\text{u}}\;\times \;\mathbf{\text{v}}$ to find the acute angle between vectors $\mathbf{\text{u}}$ and $\mathbf{\text{v}},$ where $\mathbf{\text{u}}=\mathbf{\text{i}}+2\mathbf{\text{j}}$ and $\mathbf{\text{v}}=\mathbf{\text{i}}+\mathbf{\text{k}}.$ Express the answer in degrees rounded to the nearest integer.

**Solution.** $72^\circ$

**22.** **[T]** Use the cross product $\mathbf{\text{u}}\;\times \;\mathbf{\text{v}}$ to find the obtuse angle between vectors $\mathbf{\text{u}}$ and $\mathbf{\text{v}},$ where $\mathbf{\text{u}}=-\mathbf{\text{i}}+3\mathbf{\text{j}}+\mathbf{\text{k}}$ and $\mathbf{\text{v}}=\mathbf{\text{i}}-2\mathbf{\text{j}}.$ Express the answer in degrees rounded to the nearest integer.

**23.** Use the sine and cosine of the angle between two nonzero vectors $\mathbf{\text{u}}$ and $\mathbf{\text{v}}$ to prove Lagrange’s identity: ${\| \mathbf{\text{u}}\;\times \;\mathbf{\text{v}}\| }^{2}={\| \mathbf{\text{u}}\| }^{2}{\| \mathbf{\text{v}}\| }^{2}-{(\mathbf{\text{u}}\cdot  \mathbf{\text{v}})}^{2}.$

**24.** Verify Lagrange’s identity ${\| \mathbf{\text{u}}\;\times \;\mathbf{\text{v}}\| }^{2}={\| \mathbf{\text{u}}\| }^{2}{\| \mathbf{\text{v}}\| }^{2}-{(\mathbf{\text{u}}\cdot  \mathbf{\text{v}})}^{2}$ for vectors $\mathbf{\text{u}}=-\mathbf{\text{i}}+\mathbf{\text{j}}-2\mathbf{\text{k}}$ and $\mathbf{\text{v}}=2\mathbf{\text{i}}-\mathbf{\text{j}}.$

**25.** Nonzero vectors $\mathbf{\text{u}}$ and $\mathbf{\text{v}}$ are called *collinear* if there exists a nonzero scalar $alpha$ such that $\mathbf{\text{v}}=alpha\mathbf{\text{u}}.$ Show that $\mathbf{\text{u}}$ and $\mathbf{\text{v}}$ are collinear if and only if $\mathbf{\text{u}}\;\times \;\mathbf{\text{v}}=\mathbf{0}.$

**26.** Nonzero vectors $\mathbf{\text{u}}$ and $\mathbf{\text{v}}$ are called *collinear* if there exists a nonzero scalar $alpha$ such that $\mathbf{\text{v}}=alpha\mathbf{\text{u}}.$ Show that vectors $\overset{\to }{AB}$ and $\overset{\to }{AC}$ are collinear, where $A(4,1,0),$ $B(6,5,-2),$ and $C(5,3,-1).$

**27.** Find the area of the parallelogram with adjacent sides $\mathbf{\text{u}}=\langle 3,2,0\rangle$ and $\mathbf{\text{v}}=\langle 0,2,1\rangle .$

**Solution.** $7$

**28.** Find the area of the parallelogram with adjacent sides $\mathbf{\text{u}}=\mathbf{\text{i}}+\mathbf{\text{j}}$ and $\mathbf{\text{v}}=\mathbf{\text{i}}+\mathbf{\text{k}}.$

**29.** Consider points $A(3,-1,2),B(2,1,5),$ and $C(1,-2,-2).$

1. Find the area of parallelogram $ABCD$ with adjacent sides $\overset{\to }{AB}$ and $\overset{\to }{AC}.$
2. Find the area of triangle $ABC.$
3. Find the distance from point $A$ to line $BC.$

**Solution.** a. $5\sqrt{6};$ b. $\frac{5\sqrt{6}}{2};$ c. $\frac{5\sqrt{6}}{\sqrt{59}}$

**30.** Consider points $A(2,-3,4),B(0,1,2),$ and $C(-1,2,0).$

1. Find the area of parallelogram $ABCD$ with adjacent sides $\overset{\to }{AB}$ and $\overset{\to }{AC}.$
2. Find the area of triangle $ABC.$
3. Find the distance from point $B$ to line $AC.$

In the following exercises, vectors $\mathbf{\text{u}},\mathbf{\text{v}},\text{and}\;\mathbf{\text{w}}$ are given.

1. Find the triple scalar product $\mathbf{\text{u}}\cdot  (\mathbf{\text{v}}\;\times \;\text{w}).$
2. Find the volume of the parallelepiped with the adjacent edges $\mathbf{\text{u}},\mathbf{\text{v}},\text{and}\;\mathbf{\text{w}}.$

**31.** $\mathbf{\text{u}}=\mathbf{\text{i}}+\mathbf{\text{j}},$ $\mathbf{\text{v}}=\mathbf{\text{j}}+\mathbf{\text{k}},$ and $\mathbf{\text{w}}=\mathbf{\text{i}}+\mathbf{\text{k}}$

**Solution.** a. $2;$ b. $2$

**32.** $\mathbf{\text{u}}=\langle -3,5,-1\rangle ,$ $\mathbf{\text{v}}=\langle 0,2,-2\rangle ,$ and $\mathbf{\text{w}}=\langle 3,1,1\rangle$

**33.** Calculate the triple scalar products $\mathbf{\text{v}}\cdot  (\mathbf{\text{u}}\;\times \;\text{w})$ and $\mathbf{\text{w}}\cdot  (\mathbf{\text{u}}\;\times \;\mathbf{\text{v}}),$ where $\mathbf{\text{u}}=\langle 1,1,1\rangle ,$ $\mathbf{\text{v}}=\langle 7,6,9\rangle ,$ and $\mathbf{\text{w}}=\langle 4,2,7\rangle .$

**Solution.** $\mathbf{\text{v}}\cdot  (\mathbf{\text{u}}\;\times \;\text{w})=-1,$ $\mathbf{\text{w}}\cdot  (\mathbf{\text{u}}\;\times \;\mathbf{\text{v}})=1$

**34.** Calculate the triple scalar products $\mathbf{\text{w}}\cdot  (\mathbf{\text{v}}\;\times \;\mathbf{\text{u}})$ and $\mathbf{\text{u}}\cdot  (\text{w}\;\times \;\mathbf{\text{v}}),$ where $\mathbf{\text{u}}=\langle 4,2,-1\rangle ,$ $\mathbf{\text{v}}=\langle 2,5,-3\rangle ,$ and $\mathbf{\text{w}}=\langle 9,5,-10\rangle .$

**35.** Find vectors $\mathbf{\text{a}},\mathbf{\text{b}},\;\text{and}\;\mathbf{\text{c}}$ with a triple scalar product given by the determinant

$|\begin{matrix}1 & 2 & 3\\0 & 2 & 5\\8 & 9 & 2\end{matrix}|.$ Determine their triple scalar product.

**Solution.** $\mathbf{\text{a}}=\langle 1,2,3\rangle ,$ $\text{b}=\langle 0,2,5\rangle ,$ $\text{c}=\langle 8,9,2\rangle ;$ $\mathbf{\text{a}}\cdot  (\text{b}\;\times \;\text{c})=-9$

**36.** The triple scalar product of vectors $\mathbf{\text{a}},\mathbf{\text{b}},\;\text{and}\;\mathbf{\text{c}}$ is given by the determinant

$|\begin{matrix}0 & -2 & 1\\0 & 1 & 4\\1 & -3 & 7\end{matrix}|.$ Find vector $\mathbf{\text{a}}-\text{b}+\text{c}.$

**37.** Consider the parallelepiped with edges $OA,OB,$ and $OC,$ where $A(2,1,0),B(1,2,0),$ and $C(0,1,alpha).$

1. Find the real number $alpha>0$ such that the volume of the parallelepiped is $3$ units³.
2. For $alpha=1,$ find the height $h$ from vertex $C$ of the parallelepiped to the plane formed by the edges $OA$ and $OB$.

**Solution.** a. $alpha=1;$ b. $h=1,$

![This figure is the first octant of the 3-dimensional coordinate system. There is a parallelepided drawn. From the origin there are three vectors to vertices on the parallelepiped. They are vectors to the points A (2, 1, 0); B (1, 2, 0); and C (0, 1, alpha).](images/CNX_Calc_Figure_12_04_210.jpg)

**38.** Consider points $A(alpha,0,0),B(0,beta,0),$ and $C(0,0,gamma),$ with $alpha,$ $beta,$ and $gamma$ positive real numbers.

1. Determine the volume of the parallelepiped with adjacent sides $\overset{\to }{OA},$ $\overset{\to }{OB},$ and $\overset{\to }{OC}.$
2. Find the volume of the tetrahedron with vertices $O,A,B,\;\text{and}\;C.$ (*Hint*: The volume of the tetrahedron is $1\text{/}6$ of the volume of the parallelepiped.)
3. Find the distance from the origin to the plane determined by $A,B,\;\text{and}\;C.$ Sketch the parallelepiped and tetrahedron.

**39.** Let $\mathbf{\text{u}},\mathbf{\text{v}},\;\text{and}\;\mathbf{\text{w}}$ be three-dimensional vectors and $c$ be a real number. Prove the following properties of the cross product.

1. $\mathbf{\text{u}}\;\times \;\mathbf{\text{u}}=\mathbf{0}$
2. $\mathbf{\text{u}}\;\times \;(\mathbf{\text{v}}+\mathbf{\text{w}})=(\mathbf{\text{u}}\;\times \;\mathbf{\text{v}})+(\mathbf{\text{u}}\;\times \;\mathbf{\text{w}})$
3. $c(\mathbf{\text{u}}\;\times \;\mathbf{\text{v}})=(c\mathbf{\text{u}})\;\times \;\mathbf{\text{v}}=\mathbf{\text{u}}\;\times \;(c\mathbf{\text{v}})$
4. $\mathbf{\text{u}}\cdot  \mathbf{(}\mathbf{\text{u}}\;\times \;\mathbf{\text{v}}\mathbf{)=0}$

**40.** Show that vectors $\mathbf{\text{u}}=\langle 1,0,-8\rangle ,$ $\mathbf{\text{v}}=\langle 0,1,6\rangle ,$ and $\mathbf{\text{w}}=\langle -1,9,3\rangle$ satisfy the following properties of the cross product.

1. $\mathbf{\text{u}}\;\times \;\mathbf{\text{u}}=\mathbf{0}$
2. $\mathbf{\text{u}}\;\times \;(\mathbf{\text{v}}+\mathbf{\text{w}})=(\mathbf{\text{u}}\;\times \;\mathbf{\text{v}})+(\mathbf{\text{u}}\;\times \;\mathbf{\text{w}})$
3. $c(\mathbf{\text{u}}\;\times \;\mathbf{\text{v}})=(c\mathbf{\text{u}})\;\times \;\mathbf{\text{v}}=\mathbf{\text{u}}\;\times \;(c\mathbf{\text{v}})$
4. $\mathbf{\text{u}}\cdot  \mathbf{(}\mathbf{\text{u}}\;\times \;\mathbf{\text{v}}\mathbf{)=0}$

**41.** Nonzero vectors $\mathbf{\text{u}},\mathbf{\text{v}},\;\text{and}\;\mathbf{\text{w}}$ are said to be *linearly dependent* if one of the vectors is a linear combination of the other two. For instance, there exist two nonzero real numbers $alpha$ and $beta$ such that $\mathbf{\text{w}}=alpha\mathbf{\text{u}}+beta\mathbf{\text{v}}.$ Otherwise, the vectors are called *linearly independent*. Show that $\mathbf{\text{u}},\mathbf{\text{v}},\;\text{and}\;\mathbf{\text{w}}$ are coplanar if and only if they are linear dependent.

**42.** Consider vectors $\mathbf{\text{u}}=\langle 1,4,-7\rangle ,$ $\mathbf{\text{v}}=\langle 2,-1,4\rangle ,$ $\mathbf{\text{w}}=\langle 0,-9,18\rangle ,$ and $\text{p}=\langle 0,-9,17\rangle .$

1. Show that $\mathbf{\text{u}},\mathbf{\text{v}},\;\text{and}\;\mathbf{\text{w}}$ are coplanar by using their triple scalar product
2. Show that $\mathbf{\text{u}},\mathbf{\text{v}},\;\text{and}\;\mathbf{\text{w}}$ are coplanar, using the definition that there exist two nonzero real numbers $alpha$ and $beta$ such that $\mathbf{\text{w}}=alpha\mathbf{\text{u}}+beta\mathbf{\text{v}}.$
3. Show that $\mathbf{\text{u}},\mathbf{\text{v}},\;\text{and}\;\mathbf{\text{p}}$ are linearly independent—that is, none of the vectors is a linear combination of the other two.

**43.** Consider points $A(0,0,2),$ $B(1,0,2),$ $C(1,1,2),$ and $D(0,1,2).$ Are vectors $\overset{\to }{AB},$ $\overset{\to }{AC},$ and $\overset{\to }{AD}$ linearly dependent (that is, one of the vectors is a linear combination of the other two)?

**Solution.** Yes, $\overset{\to }{AD}=alpha\overset{\to }{AB}+beta\overset{\to }{AC},$ where $alpha=-1$ and $beta=1.$

**44.** Show that vectors $\mathbf{\text{i}}+\mathbf{\text{j}},$ $\mathbf{\text{i}}-\mathbf{\text{j}},$ and $\mathbf{\text{i}}+\mathbf{\text{j}}+\mathbf{\text{k}}$ are linearly independent—that is, there do not exist two nonzero real numbers $alpha$ and $beta$ such that $\mathbf{\text{i}}+\mathbf{\text{j}}+\mathbf{\text{k}}=alpha(\mathbf{\text{i}}+\mathbf{\text{j}})+beta(\mathbf{\text{i}}-\mathbf{\text{j}}).$

**45.** Let $\mathbf{\text{u}}=\langle {u}_{1},{u}_{2}\rangle$ and $\mathbf{\text{v}}=\langle {v}_{1},{v}_{2}\rangle$ be two-dimensional vectors. The cross product of vectors $\mathbf{\text{u}}$ and $\mathbf{\text{v}}$ is not defined. However, if the vectors are regarded as the three-dimensional vectors $\tilde{\mathbf{\text{u}}}=\langle {u}_{1},{u}_{2},0\rangle$ and $\tilde{\mathbf{\text{v}}}=\langle {v}_{1},{v}_{2},0\rangle ,$ respectively, then, in this case, we can define the cross product of $\tilde{\mathbf{\text{u}}}$ and $\tilde{\mathbf{\text{v}}}.$ In particular, in determinant notation, the cross product of $\tilde{\mathbf{\text{u}}}$ and $\tilde{\mathbf{\text{v}}}$ is given by

$$\tilde{\mathbf{\text{u}}}\;\times \;\tilde{\mathbf{\text{v}}}=|\begin{matrix}\mathbf{\text{i}} & \mathbf{\text{j}} & \mathbf{\text{k}}\\{u}_{1} & {u}_{2} & 0\\{v}_{1} & {v}_{2} & 0\end{matrix}|.$$

Use this result to compute $(\mathbf{\text{i}}\cos  \;theta+\mathbf{\text{j}}\sin  \;theta)\;\times \;(\mathbf{\text{i}}sintheta-\mathbf{\text{j}}costheta),$ where $theta$ is a real number.

**Solution.** $-\mathbf{\text{k}}$

**46.** Consider points $P(2,1),$ $Q(4,2),$ and $R(1,2).$

1. Find the area of triangle $P,Q,\;\text{and}\;R.$
2. Determine the distance from point $R$ to the line passing through $P\;\text{and}\;Q.$

**47.** Determine a vector of magnitude $10$ perpendicular to the plane passing through the *x*-axis and point $P(1,2,4).$

**Solution.** $\langle 0,\pm 4\sqrt{5},\mp 2\sqrt{5}\rangle$

**48.** Determine a unit vector perpendicular to the plane passing through the *z*-axis and point $A(3,1,-2).$

**49.** Consider $\mathbf{\text{u}}$ and $\mathbf{\text{v}}$ two three-dimensional vectors. If the magnitude of the cross product vector $\mathbf{\text{u}}\;\times \;\mathbf{\text{v}}$ is $k$ times larger than the magnitude of vector $\mathbf{\text{u}},$ show that the magnitude of $\mathbf{\text{v}}$ is greater than or equal to $k,$ where $k$ is a natural number.

**50.** **[T]** Assume that the magnitudes of two nonzero vectors $\mathbf{\text{u}}$ and $\mathbf{\text{v}}$ are known. The function $f(theta)=\| \mathbf{\text{u}}\| \| \mathbf{\text{v}}\| \sin  \;theta$ defines the magnitude of the cross product vector $\mathbf{\text{u}}\;\times \;\text{v},$ where $theta\in [0,pi]$ is the angle between $\mathbf{\text{u}}\;\text{and}\;\mathbf{\text{v}}.$

1. Graph the function $f.$
2. Find the absolute minimum and maximum of function $f.$ Interpret the results.
3. If $\| \mathbf{\text{u}}\| =5$ and $\| \mathbf{\text{v}}\| =2,$ find the angle between $\mathbf{\text{u}}\;\text{and}\;\mathbf{\text{v}}$ if the magnitude of their cross product vector is equal to $9.$

**51.** Find all vectors $\mathbf{\text{w}}=\langle {w}_{1},{w}_{2},{w}_{3}\rangle$ that satisfy the equation $\langle 1,1,1\rangle \;\times \;\mathbf{\text{w}}=\langle -1,-1,2\rangle .$

**Solution.** $\mathbf{\text{w}}=\langle {w}_{3}-1,{w}_{3}+1,{w}_{3}\rangle ,$ where ${w}_{3}$ is any real number

**52.** Solve the equation $\mathbf{\text{w}}\;\times \;\langle 1,0,-1\rangle =\langle 3,0,3\rangle ,$ where $\mathbf{\text{w}}=\langle {w}_{1},{w}_{2},{w}_{3}\rangle$ is a nonzero vector with a magnitude of $3.$

**53.** **[T]** A mechanic uses a 12-in. wrench to turn a bolt. The wrench makes a $30^\circ$ angle with the horizontal. If the mechanic applies a vertical force of $10$ lb on the wrench handle, what is the magnitude of the torque at point $P$ (see the following figure)? Express the answer in foot-pounds rounded to two decimal places.

![This figure is the image of an open-end wrench. The lower portion of the wrench is at point P. The wrench has a length of “12 I n.” The angle the wrench makes with a horizontal line from P is 30 degrees. At the top of the wrench is a downward vertical vector labeled “10 l b.”](images/CNX_Calc_Figure_12_04_203.jpg)

**Solution.** 8.66 ft-lb

**54.** **[T]** A boy applies the brakes on a bicycle by applying a downward force of $20$ lb on the pedal when the 6-in. crank makes a $40^\circ$ angle with the horizontal (see the following figure). Find the torque at point $P.$ Express your answer in foot-pounds rounded to two decimal places.

![This figure shows the pedals, cranks, and chain of a bicycle. The distance along the crank to the top pedal is 6 in. The angle of the crank is 40 degrees with the horizontal, measured toward the rear. The top pedal has a downward vector labeled “20 lb”.](images/CNX_Calc_Figure_12_04_202.jpg)

**55.** **[T]** Find the magnitude of the force that needs to be applied to the end of a 20-cm wrench located on the positive direction of the *y*-axis if the force is applied in the direction $\langle 0,1,-2\rangle$ and it produces a $100$ N·m torque to the bolt located at the origin.

**Solution.** 559 N

**56.** **[T]** What is the magnitude of the force required to be applied to the end of a 1-ft wrench at an angle of $35^\circ$ to produce a torque of $20$ ft-lbs?

**57.** **[T]** The force vector $\mathbf{\text{F}}$ acting on a proton with an electric charge of $1.6\;\times \;{10}^{-19}\text{C}$ (in coulombs) moving in a magnetic field $\mathbf{\text{B}}$ where the velocity vector $\mathbf{\text{v}}$ is given by $\mathbf{\text{F}}=1.6\;\times \;{10}^{-19}(\mathbf{\text{v}}\;\times \;\text{B})$ (here, $\mathbf{\text{v}}$ is expressed in meters per second, $\mathbf{\text{B}}$ is in tesla [T], and $\mathbf{\text{F}}$ is in newtons [N]). Find the force that acts on a proton that moves in the *xy*-plane at velocity $\mathbf{\text{v}}={10}^{5}\mathbf{\text{i}}+{10}^{5}\mathbf{\text{j}}$ (in meters per second) in a magnetic field given by $\text{B}=0.3\mathbf{\text{j}}.$

**Solution.** $\mathbf{\text{F}}=4.8\;\times \;{10}^{-15}\mathbf{\text{k}}\;\text{N}$

**58.** **[T]** The force vector $\mathbf{\text{F}}$ acting on a proton with an electric charge of $1.6\;\times \;{10}^{-19}\text{C}$ moving in a magnetic field $\mathbf{\text{B}}$ where the velocity vector **v** is given by $\mathbf{\text{F}}=1.6\;\times \;{10}^{-19}(\mathbf{\text{v}}\;\times \;\text{B})$ (here, $\mathbf{\text{v}}$ is expressed in meters per second, $\mathbf{\text{B}}$ in $\text{T},$ and $\mathbf{\text{F}}$ in $\text{N}).$ If the magnitude of force $\mathbf{\text{F}}$ acting on a proton is $5.9\;\times \;{10}^{-17}$ N and the proton is moving at the speed of 300 m/sec in magnetic field $\mathbf{\text{B}}$ of magnitude 2.4 T, find the angle between velocity vector $\mathbf{\text{v}}$ of the proton and magnetic field $\mathbf{\text{B}}.$ Express the answer in degrees rounded to the nearest integer.

**59.** **[T]** Consider $\text{r}(t)=\langle \cos  \;t,\sin  \;t,2t\rangle$ the position vector of a particle at time $t\in [0,30],$ where the components of $\mathbf{\text{r}}$ are expressed in centimeters and time in seconds. Let $\overset{\to }{OP}$ be the position vector of the particle after $1$ sec.

1. Determine unit vector $\text{B}(t)$ (called the *binormal unit vector*) that has the direction of cross product vector $\mathbf{\text{v}}(t)\;\times \;\text{a}(t),$ where $\mathbf{\text{v}}(t)$ and $\mathbf{\text{a}}(t)$ are the instantaneous velocity vector and, respectively, the acceleration vector of the particle after $t$ seconds.
2. Use a CAS to visualize vectors $\mathbf{\text{v}}(1),$ $\mathbf{\text{a}}(1),$ and $\text{B}(1)$ as vectors starting at point $P$ along with the path of the particle.

**Solution.** a. $\text{B}(t)=\langle \frac{2\;\sin  \;t}{\sqrt{5}},-\frac{2\;\cos  \;t}{\sqrt{5}},\frac{1}{\sqrt{5}}\rangle ;$ 
b.

![This figure is the first octant of the 3-dimensional coordinate system. There is a curve sketched that is increasing. On the curve is a point labeled “P.” At P there is a tangent vector to the curve labeled “v(1).” Also from P there is a vector towards the inside of the curve labeled “a(1).” Finally, there is a vector from P labeled “B(1)” pointing towards the z-axis.](images/CNX_Calc_Figure_12_04_213.jpg)

**60.** A solar panel is mounted on the roof of a house. The panel may be regarded as positioned at the points of coordinates (in meters) $A(8,0,0),$ $B(8,18,0),$ $C(0,18,8),$ and $D(0,0,8)$ (see the following figure).

![This figure shows a rectangular set of solar panels on a roof. The corners are labeled “A, B, C, D.” Also there is a vector drawn from A to D. There is another vector along the bottom of the rectangle from A to B.](images/CNX_Calc_Figure_12_04_214.jpg)

1. Find vector $\text{n}=\overset{\to }{AB}\;\times \;\overset{\to }{AD}$ perpendicular to the surface of the solar panels. Express the answer using standard unit vectors.
2. Assume unit vector $\text{s}=\frac{1}{\sqrt{3}}\mathbf{\text{i}}+\frac{1}{\sqrt{3}}\mathbf{\text{j}}+\frac{1}{\sqrt{3}}\mathbf{\text{k}}$ points toward the Sun at a particular time of the day and the flow of solar energy is $\mathbf{\text{F}}=900\text{s}$ (in watts per square meter [${\text{W/m}}^{2}$]). Find the predicted amount of electrical power the panel can produce, which is given by the dot product of vectors $\mathbf{\text{F}}$ and $\mathbf{\text{n}}$ (expressed in watts).
3. Determine the angle of elevation of the Sun above the solar panel. Express the answer in degrees rounded to the nearest whole number. (*Hint*: The angle between vectors $\mathbf{\text{n}}$ and $\mathbf{\text{s}}$ and the angle of elevation are complementary.)

### Key Terms

- **cross product** — $\mathbf{\text{u}}\;\times \;\mathbf{\text{v}}=({u}_{2}{v}_{3}-{u}_{3}{v}_{2})\mathbf{\text{i}}-({u}_{1}{v}_{3}-{u}_{3}{v}_{1})\mathbf{\text{j}}+({u}_{1}{v}_{2}-{u}_{2}{v}_{1})\mathbf{\text{k}},$ where $\mathbf{\text{u}}=\langle {u}_{1},{u}_{2},{u}_{3}\rangle$ and $\mathbf{\text{v}}=\langle {v}_{1},{v}_{2},{v}_{3}\rangle$
- **determinant** — a real number associated with a square matrix
- **parallelepiped** — a three-dimensional prism with six faces that are parallelograms
- **torque** — the effect of a force that causes an object to rotate
- **triple scalar product** — the dot product of a vector with the cross product of two other vectors: $\mathbf{\text{u}}\cdot  (\mathbf{\text{v}}\;\times \;\mathbf{\text{w}})$
- **vector product** — the cross product of two vectors


## 2.5. Equations of Lines and Planes in Space


**Learning Objectives.**

- Write the vector, parametric, and symmetric equations of a line through a given point in a given direction, and a line through two given points.
- Find the distance from a point to a given line.
- Write the vector and scalar equations of a plane through a given point with a given normal.
- Find the distance from a point to a given plane.
- Find the angle between two planes.

By now, we are familiar with writing equations that describe a line in two dimensions. To write an equation for a line, we must know two points on the line, or we must know the direction of the line and at least one point through which the line passes. In two dimensions, we use the concept of slope to describe the orientation, or direction, of a line. In three dimensions, we describe the direction of a line using a vector parallel to the line. In this section, we examine how to use equations to describe lines and planes in space.

### Equations for a Line in Space

Let’s first explore what it means for two vectors to be parallel. Recall that parallel vectors must have the same or opposite directions. If two nonzero vectors, $\mathbf{\text{u}}$ and $\mathbf{\text{v}},$ are parallel, we claim there must be a scalar, $k,$ such that $\mathbf{\text{u}}=k\mathbf{\text{v}}.$ If $\mathbf{\text{u}}$ and $\mathbf{\text{v}}$ have the same direction, simply choose $k=\frac{\| \mathbf{\text{u}}\| }{\| \mathbf{\text{v}}\| }.$ If $\mathbf{\text{u}}$ and $\mathbf{\text{v}}$ have opposite directions, choose $k=-\frac{\| \mathbf{\text{u}}\| }{\| \mathbf{\text{v}}\| }.$ Note that the converse holds as well. If $\mathbf{\text{u}}=k\mathbf{\text{v}}$ for some scalar $\text{k},$ then either $\mathbf{\text{u}}$ and $\mathbf{\text{v}}$ have the same direction $(k>0)$ or opposite directions $(k<0),$ so $\mathbf{\text{u}}$ and $\mathbf{\text{v}}$ are parallel. Therefore, two nonzero vectors $\mathbf{\text{u}}$ and $\mathbf{\text{v}}$ are parallel if and only if $\mathbf{\text{u}}=k\mathbf{\text{v}}$ for some scalar $\text{k}.$ By convention, the zero vector $\mathbf{0}$ is considered to be parallel to all vectors.

As in two dimensions, we can describe a line in space using a point on the line and the direction of the line, or a parallel vector, which we call the *direction vector* (Figure 2.62). Let $L$ be a line in space passing through point $P({x}_{0},{y}_{0},{z}_{0}).$ Let $\mathbf{\text{v}}=\langle a,b,c\rangle$ be a vector parallel to $L.$ Then, for any point $Q(x,y,z)$ on line $L$, we know that $\overset{\to }{PQ}$ is parallel to $\mathbf{\text{v}}.$ Thus, as we just discussed, there is a scalar, $t,$ such that $\overset{\to }{PQ}=t\mathbf{\text{v}},$ which gives

$$\begin{matrix}\overset{\to }{PQ} & = & t\mathbf{\text{v}}\\\langle x-{x}_{0},y-{y}_{0},z-{z}_{0}\rangle  & = & t\langle a,b,c\rangle \\\langle x-{x}_{0},y-{y}_{0},z-{z}_{0}\rangle  & = & \langle ta,tb,tc\rangle .\end{matrix}$$

![Vector **v** is the direction vector for $\overset{\to }{PQ}.$](images/CNX_Calc_Figure_12_05_001.jpg)

Using vector operations, we can rewrite Section 2.5 as

$$\begin{matrix}\langle x-{x}_{0},y-{y}_{0},z-{z}_{0}\rangle  & = & \langle ta,tb,tc\rangle \\\langle x,y,z\rangle -\langle {x}_{0},{y}_{0},{z}_{0}\rangle  & = & t\langle a,b,c\rangle \\\langle x,y,z\rangle  & = & \langle {x}_{0},{y}_{0},{z}_{0}\rangle +t\langle a,b,c\rangle .\end{matrix}$$

Setting $\mathbf{\text{r}}=\langle x,y,z\rangle$ and ${\mathbf{\text{r}}}_{0}=\langle {x}_{0},{y}_{0},{z}_{0}\rangle ,$ we now have the *vector equation of a line*:

$$\mathbf{\text{r}}={\mathbf{\text{r}}}_{0}+t\mathbf{\text{v}}.$$

Equating components, Section 2.5 shows that the following equations are simultaneously true: $x-{x}_{0}=ta,$ $y-{y}_{0}=tb,$ and $z-{z}_{0}=tc.$ If we solve each of these equations for the component variables $x,y,\;\text{and}\;z,$ we get a set of equations in which each variable is defined in terms of the parameter *t* and that, together, describe the line. This set of three equations forms a set of *parametric equations of a line*:

$$x={x}_{0}+ta\;y={y}_{0}+tb\;z={z}_{0}+tc.$$

If we solve each of the equations for $t$ assuming $a,b,\;\text{and}\;c$ are nonzero, we get a different description of the same line:

$$\frac{x-{x}_{0}}{a}=t\;\frac{y-{y}_{0}}{b}=t\;\frac{z-{z}_{0}}{c}=t.$$

Because each expression equals *t*, they all have the same value. We can set them equal to each other to create *symmetric equations of a line*:

$$\frac{x-{x}_{0}}{a}=\frac{y-{y}_{0}}{b}=\frac{z-{z}_{0}}{c}.$$

We summarize the results in the following theorem.

> **Parametric and Symmetric Equations of a Line.** A line $L$ parallel to vector $\mathbf{\text{v}}=\langle a,b,c\rangle$ and passing through point $P({x}_{0},{y}_{0},{z}_{0})$ can be described by the following parametric equations:
> $$x={x}_{0}+ta,y={y}_{0}+tb,\;\text{and}\;z={z}_{0}+tc.$$
> If the constants $a,b,\;\text{and}\;c$ are all nonzero, then $L$ can be described by the symmetric equation of the line:
> $$\frac{x-{x}_{0}}{a}=\frac{y-{y}_{0}}{b}=\frac{z-{z}_{0}}{c}.$$

The parametric equations of a line are not unique. Using a different parallel vector or a different point on the line leads to a different, equivalent representation. Each set of parametric equations leads to a related set of symmetric equations, so it follows that a symmetric equation of a line is not unique either.

**Example 2.45.** *Equations of a Line in Space.* Find parametric and symmetric equations of the line passing through points $(1,4,-2)$ and $(-3,5,0).$

**Solution.** First, identify a vector parallel to the line:

$$\mathbf{\text{v}}=\langle -3-1,5-4,0-(-2)\rangle =\langle -4,1,2\rangle .$$

Use either of the given points on the line to complete the parametric equations:

$$x=1-4t,y=4+t,\;\text{and}\;z=-2+2t.$$

Solve each equation for $t$ to create the symmetric equation of the line:

$$\frac{x-1}{-4}=y-4=\frac{z+2}{2}.$$

**Checkpoint 2.43.** Find parametric and symmetric equations of the line passing through points $(1,-3,2)$ and $(5,-2,8).$

**Solution.** Possible set of parametric equations: $x=1+4t,y=-3+t,z=2+6t;$

related set of symmetric equations: $\frac{x-1}{4}=y+3=\frac{z-2}{6}$

**Hint.** Start by finding a vector parallel to the line.

Sometimes we don’t want the equation of a whole line, just a line segment. In this case, we limit the values of our parameter $t.$ For example, let $P({x}_{0},{y}_{0},{z}_{0})$ and $Q({x}_{1},{y}_{1},{z}_{1})$ be points on a line, and let $\mathbf{\text{p}}=\langle {x}_{0},{y}_{0},{z}_{0}\rangle$ and $\mathbf{\text{q}}=\langle {x}_{1},{y}_{1},{z}_{1}\rangle$ be the associated position vectors. In addition, let $\mathbf{\text{r}}=\langle x,y,z\rangle .$ We want to find a vector equation for the line segment between $P$ and $Q.$ Using $P$ as our known point on the line, and $\overset{\to }{PQ}=\langle {x}_{1}-{x}_{0},{y}_{1}-{y}_{0},{z}_{1}-{z}_{0}\rangle$ as the direction vector equation, Section 2.5 gives

$$\mathbf{\text{r}}=\mathbf{\text{p}}+t(\overset{\to }{PQ}).$$

Using properties of vectors, then

$$\begin{matrix}\mathbf{\text{r}} & =\mathbf{\text{p}}+t(\overset{\to }{PQ})\\ & =\langle {x}_{0},{y}_{0},{z}_{0}\rangle +t\langle {x}_{1}-{x}_{0},{y}_{1}-{y}_{0},{z}_{1}-{z}_{0}\rangle \\ & =\langle {x}_{0},{y}_{0},{z}_{0}\rangle +t(\langle {x}_{1},{y}_{1},{z}_{1}\rangle -\langle {x}_{0},{y}_{0},{z}_{0}\rangle )\\ & =\langle {x}_{0},{y}_{0},{z}_{0}\rangle +t\langle {x}_{1},{y}_{1},{z}_{1}\rangle -t\langle {x}_{0},{y}_{0},{z}_{0}\rangle \\ & =(1-t)\langle {x}_{0},{y}_{0},{z}_{0}\rangle +t\langle {x}_{1},{y}_{1},{z}_{1}\rangle \\ & =(1-t)\mathbf{\text{p}}+t\mathbf{\text{q}}.\end{matrix}$$

Thus, the vector equation of the line passing through $P$ and $Q$ is

$$\mathbf{\text{r}}=(1-t)\mathbf{\text{p}}+t\mathbf{\text{q}}.$$

Remember that we didn’t want the equation of the whole line, just the line segment between $P$ and $Q.$ Notice that when $t=0,$ we have $\mathbf{r=p},$ and when $t=1,$ we have $\mathbf{r=q}.$ Therefore, the vector equation of the line segment between $P$ and $Q$ is

$$\mathbf{\text{r}}=(1-t)\mathbf{\text{p}}+t\mathbf{\text{q}},0\le t\le 1.$$

Going back to Section 2.5, we can also find parametric equations for this line segment. We have

$$\begin{matrix}\mathbf{\text{r}} & = & \mathbf{\text{p}}+t(\overset{\to }{PQ})\\\langle x,y,z\rangle  & = & \langle {x}_{0},{y}_{0},{z}_{0}\rangle +t\langle {x}_{1}-{x}_{0},{y}_{1}-{y}_{0},{z}_{1}-{z}_{0}\rangle \\ & = & \langle {x}_{0}+t({x}_{1}-{x}_{0}),{y}_{0}+t({y}_{1}-{y}_{0}),{z}_{0}+t({z}_{1}-{z}_{0})\rangle .\end{matrix}$$

Then, the parametric equations are

$$x={x}_{0}+t({x}_{1}-{x}_{0}),y={y}_{0}+t({y}_{1}-{y}_{0}),z={z}_{0}+t({z}_{1}-{z}_{0}),0\le t\le 1.$$

**Example 2.46.** *Parametric Equations of a Line Segment.* Find parametric equations of the line segment between the points $P(2,1,4)$ and $Q(3,-1,3).$

**Solution.** By Section 2.5, we have

$$x={x}_{0}+t({x}_{1}-{x}_{0}),y={y}_{0}+t({y}_{1}-{y}_{0}),z={z}_{0}+t({z}_{1}-{z}_{0}),0\le t\le 1.$$

Working with each component separately, we get

$$\begin{matrix}x & ={x}_{0}+t({x}_{1}-{x}_{0})\\ & =2+t(3-2)\\ & =2+t,\end{matrix}$$

$$\begin{matrix}y & ={y}_{0}+t({y}_{1}-{y}_{0})\\ & =1+t(-1-1)\\ & =1-2t,\end{matrix}$$

and

$$\begin{matrix}z & ={z}_{0}+t({z}_{1}-{z}_{0})\\ & =4+t(3-4)\\ & =4-t.\end{matrix}$$

Therefore, the parametric equations for the line segment are

$$x=2+t,y=1-2t,z=4-t,0\le t\le 1.$$

**Checkpoint 2.44.** Find parametric equations of the line segment between points $P(-1,3,6)$ and $Q(-8,2,4).$

**Solution.** $x=-1-7t,y=3-t,z=6-2t,0\le t\le 1$

**Hint.** Use Section 2.5.

### Distance between a Point and a Line

We already know how to calculate the distance between two points in space. We now expand this definition to describe the distance between a point and a line in space. Several real-world contexts exist when it is important to be able to calculate these distances. When building a home, for example, builders must consider “setback” requirements, when structures or fixtures have to be a certain distance from the property line. Air travel offers another example. Airlines are concerned about the distances between populated areas and proposed flight paths.

Let $L$ be a line in the plane and let $M$ be any point not on the line. Then, we define distance $d$ from $M$ to $L$ as the length of line segment $\overset{-}{MP},$ where $P$ is a point on $L$ such that $\overset{-}{MP}$ is perpendicular to $L$ (Figure 2.63).

![The distance from point $M$ to line $L$ is the length of $\overset{-}{MP}.$](images/CNX_Calc_Figure_12_05_002.jpg)

When we’re looking for the distance between a line and a point in space, Figure 2.63 still applies. We still define the distance as the length of the perpendicular line segment connecting the point to the line. In space, however, there is no clear way to know which point on the line creates such a perpendicular line segment, so we select an arbitrary point on the line and use properties of vectors to calculate the distance. Therefore, let $P$ be an arbitrary point on line $L$ and let $\mathbf{\text{v}}$ be a direction vector for $L$ (Figure 2.64).

![Vectors $\overset{\to }{PM}$ and **v** form two sides of a parallelogram with base $\| \mathbf{\text{v}}\|$ and height $d,$ which is the distance between a line and a point in space.](images/CNX_Calc_Figure_12_05_003.jpg)

By [Section 2.4](chapter_02.md#24-the-cross-product), vectors $\overset{\to }{PM}$ and $\mathbf{\text{v}}$ form two sides of a parallelogram with area $\| \overset{\to }{PM}\;\times \;\mathbf{\text{v}}\| .$ Using a formula from geometry, the area of this parallelogram can also be calculated as the product of its base and height:

$$\| \overset{\to }{PM}\;\times \;\mathbf{\text{v}}\| =\| \mathbf{\text{v}}\| d.$$

We can use this formula to find a general formula for the distance between a line in space and any point not on the line.

> **Distance from a Point to a Line.** Let $L$ be a line in space passing through point $P$ with direction vector $\mathbf{\text{v}}.$ If $M$ is any point not on $L,$ then the distance from $M$ to $L$ is
> $$d=\frac{\| \overset{\to }{PM}\;\times \;\mathbf{\text{v}}\| }{\| \mathbf{\text{v}}\| }.$$

**Example 2.47.** *Calculating the Distance from a Point to a Line.* Find the distance between the point $M=(1,1,3)$ and line $\frac{x-3}{4}=\frac{y+1}{2}=z-3.$

**Solution.** From the symmetric equations of the line, we know that vector $\mathbf{\text{v}}=\langle 4,2,1\rangle$ is a direction vector for the line. Setting the symmetric equations of the line equal to zero, we see that point $P(3,-1,3)$ lies on the line. Then,

$$\overset{\to }{PM}=\langle 1-3,1-(-1),3-3\rangle =\langle -2,2,0\rangle .$$

To calculate the distance, we need to find $\overset{\to }{PM}\;\times \;\mathbf{\text{v}}\text{:}$

$$\begin{matrix}\overset{\to }{PM}\;\times \;\mathbf{\text{v}} & =|\begin{matrix}\mathbf{\text{i}} & \mathbf{\text{j}} & \mathbf{\text{k}}\\-2 & 2 & 0\\4 & 2 & 1\end{matrix}|\\ & =(2-0)\mathbf{\text{i}}-(-2-0)\mathbf{\text{j}}+(-4-8)\mathbf{\text{k}}\\ & =2\mathbf{\text{i}}+2\mathbf{\text{j}}-12\mathbf{\text{k}}.\end{matrix}$$

Therefore, the distance between the point and the line is (Figure 2.65)

$$\begin{matrix}d & =\frac{\| \overset{\to }{PM}\;\times \;\mathbf{\text{v}}\| }{\| \mathbf{\text{v}}\| }\\ & =\frac{\sqrt{{2}^{2}+{2}^{2}+{12}^{2}}}{\sqrt{{4}^{2}+{2}^{2}+{1}^{2}}}\\ & =\frac{2\sqrt{38}}{\sqrt{21}}.\end{matrix}$$

![Point $(1,1,3)$ is approximately $2.7$ units from the line with symmetric equations $\frac{x-3}{4}=\frac{y+1}{2}=z-3.$](images/CNX_Calc_Figure_12_05_004.jpg)

**Checkpoint 2.45.** Find the distance between point $(0,3,6)$ and the line with parametric equations $x=1-t,y=1+2t,z=5+3t.$

**Solution.** $\sqrt{\frac{10}{7}}$

**Hint.** Find a vector with initial point $(0,3,6)$ and a terminal point on the line, and then find a direction vector for the line.

### Relationships between Lines

Given two lines in the two-dimensional plane, the lines are equal, they are parallel but not equal, or they intersect in a single point. In three dimensions, a fourth case is possible. If two lines in space are not parallel, but do not intersect, then the lines are said to be *skew lines* (Figure 2.66).

![In three dimensions, it is possible that two lines do not cross, even when they have different directions.](images/CNX_Calc_Figure_12_05_005.jpg)

To classify lines as parallel but not equal, equal, intersecting, or skew, we need to know two things: whether the direction vectors are parallel and whether the lines share a point (Figure 2.67).

![Determine the relationship between two lines based on whether their direction vectors are parallel and whether they share a point.](images/CNX_Calc_Figure_12_05_006.jpg)

**Example 2.48.** *Classifying Lines in Space.* For each pair of lines, determine whether the lines are equal, parallel but not equal, skew, or intersecting.

1. ${L}_{1}:x=2s-1,y=s-1,z=s-4$ 
${L}_{2}:x=t-3,y=3t+8,z=5-2t$
2. ${L}_{1}\text{:}$ $x=-y=z$ 
${L}_{2}:\frac{x-3}{2}=y=z-2$
3. ${L}_{1}:x=6s-1,y=-2s,z=3s+1;s\ne 0$ 
${L}_{2}:\frac{x-4}{6}=\frac{y+3}{-2}=\frac{z-1}{3}$

**Solution.** 1. Line ${L}_{1}$ has direction vector ${\mathbf{\text{v}}}_{\mathbf{1}}=\langle 2,1,1\rangle ;$ line ${L}_{2}$ has direction vector ${\mathbf{\text{v}}}_{\mathbf{2}}=\langle 1,3,-2\rangle .$ Because the direction vectors are not parallel vectors, the lines are either intersecting or skew. To determine whether the lines intersect, we see if there is a point, $(x,y,z),$ that lies on both lines. To find this point, we use the parametric equations to create a system of equalities:
  $$2s-1=t-3;\;s-1=3t+8;\;s-4=5-2t.$$
  By the first equation, $t=2s+2.$ Substituting into the second equation yields
  $$\begin{matrix}s-1 & = & 3(2s+2)+8\\s-1 & = & 6s+6+8\\5s & = & -15\\s & = & -3.\end{matrix}$$
  Substitution into the third equation, however, yields a contradiction:
  $$\begin{matrix}s-4 & = & 5-2(2s+2)\\s-4 & = & 5-4s-4\\5s & = & 5\\s & = & 1.\end{matrix}$$
  There is no single point that satisfies the parametric equations for ${L}_{1}\;\text{and}\;{L}_{2}$ simultaneously. These lines do not intersect, so they are skew (see the following figure).
  images/CNX_Calc_Figure_12_05_011.jpg
2. Line *L₁* has direction vector ${\mathbf{\text{v}}}_{\mathbf{1}}=\langle 1,-1,1\rangle$ and passes through the origin, $(0,0,0).$ Line ${L}_{2}$ has a different direction vector, ${\mathbf{\text{v}}}_{\mathbf{2}}=\langle 2,1,1\rangle ,$ so these lines are not parallel or equal. Let $r$ represent the parameter for line ${L}_{1}$ and let $s$ represent the parameter for ${L}_{2}\text{:}$
  $$\begin{matrix}\begin{matrix}x & =r\\y & =-r\\z & =r\end{matrix} &  &  & \begin{matrix}x & =2s+3\\y & =s\\z & =s+2.\end{matrix}\end{matrix}$$
  Solve the system of equations to find $r=1$ and $s=-1.$ If we need to find the point of intersection, we can substitute these parameters into the original equations to get $(1,-1,1)$ (see the following figure).
  images/CNX_Calc_Figure_12_05_012.jpg
3. Lines ${L}_{1}$ and ${L}_{2}$ have equivalent direction vectors: $\mathbf{\text{v}}=\langle 6,-2,3\rangle .$ These two lines are parallel (see the following figure).
  images/CNX_Calc_Figure_12_05_013.jpg

**Checkpoint 2.46.** Describe the relationship between the lines with the following parametric equations:

$$x=1-4t,y=3+t,z=8-6t$$

$$x=2+3s,y=2s,z=-1-3s.$$

**Solution.** These lines are skew because their direction vectors are not parallel and there is no point $(x,y,z)$ that lies on both lines.

**Hint.** Start by identifying direction vectors for each line. Is one a multiple of the other?

### Equations for a Plane

We know that a line is determined by two points. In other words, for any two distinct points, there is exactly one line that passes through those points, whether in two dimensions or three. Similarly, given any three points that do not all lie on the same line, there is a unique plane that passes through these points. Just as a line is determined by two points, a plane is determined by three.

This may be the simplest way to characterize a plane, but we can use other descriptions as well. For example, given two distinct, intersecting lines, there is exactly one plane containing both lines. A plane is also determined by a line and any point that does not lie on the line. These characterizations arise naturally from the idea that a plane is determined by three points. Perhaps the most surprising characterization of a plane is actually the most useful.

Imagine a pair of orthogonal vectors that share an initial point. Visualize grabbing one of the vectors and twisting it. As you twist, the other vector spins around and sweeps out a plane. Here, we describe that concept mathematically. Let $\mathbf{\text{n}}=\langle a,b,c\rangle$ be a vector and $P=({x}_{0},{y}_{0},{z}_{0})$ be a point. Then the set of all points $Q=(x,y,z)$ such that $\overset{\to }{PQ}$ is orthogonal to $\mathbf{\text{n}}$ forms a plane (Figure 2.68). We say that $\mathbf{\text{n}}$ is a *normal vector*, or perpendicular to the plane. Remember, the dot product of orthogonal vectors is zero. This fact generates the *vector equation of a plane*: $\mathbf{\text{n}}\cdot  \overset{\to }{PQ}=0.$ Rewriting this equation provides additional ways to describe the plane:

$$\begin{matrix}\\\mathbf{\text{n}}\cdot  \overset{\to }{PQ} & = & 0\\\langle a,b,c\rangle \cdot  \langle x-{x}_{0},y-{y}_{0},z-{z}_{0}\rangle  & = & 0\\a(x-{x}_{0})+b(y-{y}_{0})+c(z-{z}_{0}) & = & 0.\end{matrix}$$

![Given a point $P$ and vector $\mathbf{\text{n}},$ the set of all points $Q$ with $\overset{\to }{PQ}$ orthogonal to $\mathbf{\text{n}}$ forms a plane.](images/CNX_Calc_Figure_12_05_007.jpg)

> **Definition.** Given a point $P$ and vector $\mathbf{\text{n}},$ the set of all points $Q$ satisfying the equation $\mathbf{\text{n}}\cdot  \overset{\to }{PQ}=0$ forms a plane. The equation
> $$\mathbf{\text{n}}\cdot  \overset{\to }{PQ}=0$$
> is known as the vector equation of a plane.
> The *scalar equation of a plane* containing point $P=({x}_{0},{y}_{0},{z}_{0})$ with normal vector $\mathbf{\text{n}}=\langle a,b,c\rangle$ is
> $$a(x-{x}_{0})+b(y-{y}_{0})+c(z-{z}_{0})=0.$$
> This equation can be expressed as $ax+by+cz+d=0,$ where $d=-a{x}_{0}-b{y}_{0}-c{z}_{0}.$ This form of the equation is sometimes called the *general form of the equation of a plane*.

As described earlier in this section, any three points that do not all lie on the same line determine a plane. Given three such points, we can find an equation for the plane containing these points.

**Example 2.49.** *Writing an Equation of a Plane Given Three Points in the Plane.* Write an equation for the plane containing points $P=(1,1,-2),$ $Q=(0,2,1),$ and $R=(-1,-1,0)$ in both standard and general forms.

**Solution.** To write an equation for a plane, we must find a normal vector for the plane. We start by identifying two vectors in the plane:

$$\begin{matrix}\overset{\to }{PQ} & = & \langle 0-1,2-1,1-(-2)\rangle =\langle -1,1,3\rangle \\\overset{\to }{QR} & = & \langle -1-0,-1-2,0-1\rangle =\langle -1,-3,-1\rangle .\end{matrix}$$

The cross product $\overset{\to }{PQ}\;\times \;\overset{\to }{QR}$ is orthogonal to both $\overset{\to }{PQ}$ and $\overset{\to }{QR},$ so it is normal to the plane that contains these two vectors:

$$\begin{matrix}\mathbf{\text{n}} & =\overset{\to }{PQ}\;\times \;\overset{\to }{QR}\\ & =|\begin{matrix}\mathbf{\text{i}} & \mathbf{\text{j}} & \mathbf{\text{k}}\\-1 & 1 & 3\\-1 & -3 & -1\end{matrix}|\\ & =(-1+9)\mathbf{\text{i}}-(1+3)\mathbf{\text{j}}+(3+1)\mathbf{\text{k}}\\ & =8\mathbf{\text{i}}-4\mathbf{\text{j}}+4\mathbf{\text{k}}.\end{matrix}$$

Thus, $\mathbf{\text{n}}=\langle 8,-4,4\rangle ,$ and we can choose any of the three given points to write an equation of the plane:

$$\begin{matrix}8(x-1)-4(y-1)+4(z+2) & = & 0\\8x-4y+4z+4 & = & 0.\end{matrix}$$

The scalar equations of a plane vary depending on the normal vector and point chosen.

**Example 2.50.** *Writing an Equation for a Plane Given a Point and a Line.* Find an equation of the plane that passes through point $(1,4,3)$ and contains the line given by $x=\frac{y-1}{2}=z+1.$

**Solution.** Symmetric equations describe the line that passes through point $(0,1,-1)$ parallel to vector ${\mathbf{\text{v}}}_{1}=\langle 1,2,1\rangle$ (see the following figure). Use this point and the given point, $(1,4,3),$ to identify a second vector parallel to the plane:

$${\mathbf{\text{v}}}_{2}=\langle 1-0,4-1,3-(-1)\rangle =\langle 1,3,4\rangle .$$

Use the cross product of these vectors to identify a normal vector for the plane:

$$\begin{matrix}\mathbf{\text{n}} & ={\mathbf{\text{v}}}_{1}\;\times \;{\mathbf{\text{v}}}_{2}\\ & =|\begin{matrix}\mathbf{\text{i}} & \mathbf{\text{j}} & \mathbf{\text{k}}\\1 & 2 & 1\\1 & 3 & 4\end{matrix}|\\ & =(8-3)\mathbf{\text{i}}-(4-1)\mathbf{\text{j}}+(3-2)\mathbf{\text{k}}\\ & =5\mathbf{\text{i}}-3\mathbf{\text{j}}+\mathbf{\text{k}}.\end{matrix}$$

The scalar equations for the plane are $5x-3(y-1)+(z+1)=0$ and $5x-3y+z+4=0.$

![This figure is the 3-dimensional coordinate system. There is a plane sketched. It is vertical, but skew to the z-axis.](images/CNX_Calc_Figure_12_05_014.jpg)

**Checkpoint 2.47.** Find an equation of the plane containing the lines ${L}_{1}$ and ${L}_{2}\text{:}$

$$\begin{matrix}{L}_{1}:x=-y=z\\{L}_{2}:\frac{x-3}{2}=y=z-2.\end{matrix}$$

**Solution.** $-2(x-1)+(y+1)+3(z-1)=0$ or $-2x+y+3z=0$

**Hint.** The cross product of the lines’ direction vectors gives a normal vector for the plane.

Now that we can write an equation for a plane, we can use the equation to find the distance $d$ between a point $P$ and the plane. It is defined as the shortest possible distance from $P$ to a point on the plane.

![We want to find the shortest distance from point *P* to the plane. Let point $R$ be the point in the plane such that, for any other point in the plane $Q,$ $\| \overset{\to }{RP}\| <\| \overset{\to }{QP}\| .$](images/CNX_Calc_Figure_12_05_008.jpg)

Just as we find the two-dimensional distance between a point and a line by calculating the length of a line segment perpendicular to the line, we find the three-dimensional distance between a point and a plane by calculating the length of a line segment perpendicular to the plane. Let $R$ be the point in the plane such that $\overset{\to }{RP}$ is orthogonal to the plane, and let $Q$ be an arbitrary point in the plane. Then the projection of vector $\overset{\to }{QP}$ onto the normal vector describes vector $\overset{\to }{RP},$ as shown in Figure 2.69.

> **The Distance between a Plane and a Point.** Suppose a plane with normal vector $\mathbf{\text{n}}$ passes through point $Q.$ The distance $d$ from the plane to a point $P$ not in the plane is given by
> $$d=\| {\operatorname{proj}  }_{\mathbf{\text{n}}}\overset{\to }{QP}\| =|{\text{comp}}_{\mathbf{\text{n}}}\overset{\to }{QP}|=\frac{|\overset{\to }{QP}\cdot  \mathbf{\text{n}}|}{\| \mathbf{\text{n}}\| }.$$

**Example 2.51.** *Distance between a Point and a Plane.* Find the distance between point $P=(3,1,2)$ and the plane given by $x-2y+z=5$ (see the following figure).

![This figure is the 3-dimensional coordinate system. There is a point drawn at (3, 1, 2). The point is labeled “P(3, 1, 2).” There is a plane drawn. There is a perpendicular line from the plane to point P(3, 1, 2).](images/CNX_Calc_Figure_12_05_015.jpg)

**Solution.** The coefficients of the plane’s equation provide a normal vector for the plane: $\mathbf{\text{n}}=\langle 1,-2,1\rangle .$ To find vector $\overset{\to }{QP},$ we need a point in the plane. Any point will work, so set $y=z=0$ to see that point $Q=(5,0,0)$ lies in the plane. Find the component form of the vector from $Q\;\text{to}\;P\text{:}$

$$\overset{\to }{QP}=\langle 3-5,1-0,2-0\rangle =\langle -2,1,2\rangle .$$

Apply the distance formula from Section 2.5:

$$\begin{matrix}d & =\frac{|\overset{\to }{QP}\cdot  \mathbf{\text{n}}|}{\| \mathbf{\text{n}}\| }\\ & =\frac{|\langle -2,1,2\rangle \cdot  \langle 1,-2,1\rangle |}{\sqrt{{1}^{2}+{(-2)}^{2}+{1}^{2}}}\\ & =\frac{|-2-2+2|}{\sqrt{6}}\\ & =\frac{2}{\sqrt{6}}.\end{matrix}$$

**Checkpoint 2.48.** Find the distance between point $P=(5,-1,0)$ and the plane given by $4x+2y-z=3.$

**Solution.** $\frac{15}{\sqrt{21}}$

**Hint.** Point $(0,0,-3)$ lies on the plane.

### Parallel and Intersecting Planes

We have discussed the various possible relationships between two lines in two dimensions and three dimensions. When we describe the relationship between two planes in space, we have only two possibilities: the two distinct planes are parallel or they intersect. When two planes are parallel, their normal vectors are parallel. When two planes intersect, the intersection is a line (Figure 2.70).

![The intersection of two nonparallel planes is always a line.](images/CNX_Calc_Figure_12_05_009.jpg)

We can use the equations of the two planes to find parametric equations for the line of intersection.

**Example 2.52.** *Finding the Line of Intersection for Two Planes.* Find parametric and symmetric equations for the line formed by the intersection of the planes given by $x+y+z=0$ and $2x-y+z=0$ (see the following figure).

![This figure is two planes intersecting in the 3-dimensional coordinate system.](images/CNX_Calc_Figure_12_05_016.jpg)

**Solution.** Note that the two planes have nonparallel normals, so the planes intersect. Further, the origin satisfies each equation, so we know the line of intersection passes through the origin. Add the plane equations so we can eliminate the one of the variables, in this case, $y\text{:}$

$$\begin{matrix}\underset{\text{\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_}}{\begin{matrix}x & + & y & + & z & = & 0\\2x & - & y & + & z & = & 0\end{matrix}}\\\\\;3x\;+2z\;=\;0.\end{matrix}$$

This gives us $x=-\frac{2}{3}z.$ We substitute this value into the first equation to express $y$ in terms of $z\text{:}$

$$\begin{matrix}x+y+z & = & 0\\-\frac{2}{3}z+y+z & = & 0\\y+\frac{1}{3}z & = & 0\\y & = & -\frac{1}{3}z.\end{matrix}$$

We now have the first two variables, $x$ and $y,$ in terms of the third variable, $z.$ Now we define $z$ in terms of $t.$ To eliminate the need for fractions, we choose to define the parameter $t$ as $t=-\frac{1}{3}z.$ Then, $z=-3t.$ Substituting the parametric representation of $z$ back into the other two equations, we see that the parametric equations for the line of intersection are $x=2t,y=t,z=-3t.$ The symmetric equations for the line are $\frac{x}{2}=y=\frac{z}{-3}.$

**Checkpoint 2.49.** Find parametric equations for the line formed by the intersection of planes $x+y-z=3$ and $3x-y+3z=5.$

**Solution.** $x=t,y=7-3t,z=4-2t$

**Hint.** Add the two equations, then express $z$ in terms of $x.$ Then, express $y$ in terms of $x.$

In addition to finding the equation of the line of intersection between two planes, we may need to find the angle formed by the intersection of two planes. For example, builders constructing a house need to know the angle where different sections of the roof meet to know whether the roof will look good and drain properly. We can use normal vectors to calculate the angle between the two planes. We can do this because the angle between the normal vectors is the same as the angle between the planes. Figure 2.71 shows why this is true.

![The angle between two planes has the same measure as the angle between the normal vectors for the planes.](images/CNX_Calc_Figure_12_05_010.jpg)

We can find the measure of the angle *θ* between two intersecting planes by first finding the cosine of the angle, using the following equation:

$$\cos  \;theta=\frac{|{\mathbf{\text{n}}}_{1}\cdot  {\mathbf{\text{n}}}_{2}|}{\| {\mathbf{\text{n}}}_{1}\| \| {\mathbf{\text{n}}}_{2}\| }.$$

We can then use the angle to determine whether two planes are parallel or orthogonal or if they intersect at some other angle.

**Example 2.53.** *Finding the Angle between Two Planes.* Determine whether each pair of planes is parallel, orthogonal, or neither. If the planes are intersecting, but not orthogonal, find the measure of the angle between them. Give the answer in radians and round to two decimal places.

1. $x+2y-z=8\;\text{and}\;2x+4y-2z=10$
2. $2x-3y+2z=3\;\text{and}\;6x+2y-3z=1$
3. $x+y+z=4\;\text{and}\;x-3y+5z=1$

**Solution.** 1. The normal vectors for these planes are ${\mathbf{\text{n}}}_{1}=\langle 1,2,-1\rangle$ and ${\mathbf{\text{n}}}_{2}=\langle 2,4,-2\rangle .$ These two vectors are scalar multiples of each other. The normal vectors are parallel, so the planes are parallel.
2. The normal vectors for these planes are ${\mathbf{\text{n}}}_{1}=\langle 2,-3,2\rangle$ and ${\mathbf{\text{n}}}_{2}=\langle 6,2,-3\rangle .$ Taking the dot product of these vectors, we have
  $${\mathbf{\text{n}}}_{1}\cdot  {\mathbf{\text{n}}}_{2}=\langle 2,-3,2\rangle \cdot  \langle 6,2,-3\rangle =2(6)-3(2)+2(-3)=0.$$
  The normal vectors are orthogonal, so the corresponding planes are orthogonal as well.
3. The normal vectors for these planes are ${\mathbf{\text{n}}}_{1}=\langle 1,1,1\rangle$ and ${\mathbf{\text{n}}}_{2}=\langle 1,-3,5\rangle \text{:}$
  $$\begin{matrix}\cos  \;theta & =\frac{|{\mathbf{\text{n}}}_{1}\cdot  {\mathbf{\text{n}}}_{2}|}{\| {\mathbf{\text{n}}}_{1}\| \| {\mathbf{\text{n}}}_{2}\| }\\ & =\frac{|\langle 1,1,1\rangle \cdot  \langle 1,-3,5\rangle |}{\sqrt{{1}^{2}+{1}^{2}+{1}^{2}}\;\sqrt{{1}^{2}+{(-3)}^{2}+{5}^{2}}}\\ & =\frac{3}{\sqrt{105}}.\end{matrix}$$
  The angle between the two planes is $1.27$ rad, or approximately $73^\circ .$

**Checkpoint 2.50.** Find the measure of the angle between planes $x+y-z=3$ and $3x-y+3z=5.$ Give the answer in radians and round to two decimal places.

**Solution.** $1.44$ rad

**Hint.** Use the coefficients of the variables in each equation to find a normal vector for each plane.

When we find that two planes are parallel, we may need to find the distance between them. To find this distance, we simply select a point in one of the planes. The distance from this point to the other plane is the distance between the planes.

Previously, we introduced the formula for calculating this distance in Section 2.5:

$$d=\frac{\overset{\to }{QP}\cdot  \mathbf{\text{n}}}{\| \mathbf{\text{n}}\| },$$

where $Q$ is a point on the plane, $P$ is a point not on the plane, and $\mathbf{\text{n}}$ is the normal vector that passes through point $Q.$ Consider the distance from point $({x}_{0},{y}_{0},{z}_{0})$ to plane $ax+by+cz+k=0.$ Let $({x}_{1},{y}_{1},{z}_{1})$ be any point in the plane. Substituting into the formula yields

$$\begin{matrix}d & =\frac{|a({x}_{0}-{x}_{1})+b({y}_{0}-{y}_{1})+c({z}_{0}-{z}_{1})|}{\sqrt{{a}^{2}+{b}^{2}+{c}^{2}}}\\ & =\frac{|a{x}_{0}+b{y}_{0}+c{z}_{0}+k|}{\sqrt{{a}^{2}+{b}^{2}+{c}^{2}}}.\end{matrix}$$

We state this result formally in the following theorem.

> **Distance from a Point to a Plane.** Let $P({x}_{0},{y}_{0},{z}_{0})$ be a point. The distance from $P$ to plane $ax+by+cz+k=0$ is given by
> $$d=\frac{|a{x}_{0}+b{y}_{0}+c{z}_{0}+k|}{\sqrt{{a}^{2}+{b}^{2}+{c}^{2}}}.$$

**Example 2.54.** *Finding the Distance between Parallel Planes.* Find the distance between the two parallel planes given by $2x+y-z=2$ and $2x+y-z=8.$

**Solution.** Point $(1,0,0)$ lies in the first plane. The desired distance, then, is

$$\begin{matrix}d & =\frac{|a{x}_{0}+b{y}_{0}+c{z}_{0}+k|}{\sqrt{{a}^{2}+{b}^{2}+{c}^{2}}}\\ & =\frac{|2(1)+1(0)+(-1)(0)+(-8)|}{\sqrt{{2}^{2}+{1}^{2}+{(-1)}^{2}}}\\ & =\frac{6}{\sqrt{6}}=\sqrt{6}.\end{matrix}$$

**Checkpoint 2.51.** Find the distance between parallel planes $5x-2y+z=6$ and $5x-2y+z=-3.$

**Solution.** $\frac{9}{\sqrt{30}}$

**Hint.** Set $x=y=0$ to find a point on the first plane.

> **Distance between Two Skew Lines.**
> ![Industrial pipe installations often feature pipes running in different directions. How can we find the distance between two skew pipes?](images/CNX_Calc_Figure_12_05_017.jpg)
> Finding the distance from a point to a line or from a line to a plane seems like a pretty abstract procedure. But, if the lines represent pipes in a chemical plant or tubes in an oil refinery or roads at an intersection of highways, confirming that the distance between them meets specifications can be both important and awkward to measure. One way is to model the two pipes as lines, using the techniques in this chapter, and then calculate the distance between them. The calculation involves forming vectors along the directions of the lines and using both the cross product and the dot product.
> The symmetric forms of two lines, ${L}_{1}$ and ${L}_{2},$ are
> $$\begin{matrix}\\\\{L}_{1}:\frac{x-{x}_{1}}{{a}_{1}}=\frac{y-{y}_{1}}{{b}_{1}}=\frac{z-{z}_{1}}{{c}_{1}}\\{L}_{2}:\frac{x-{x}_{2}}{{a}_{2}}=\frac{y-{y}_{2}}{{b}_{2}}=\frac{z-{z}_{2}}{{c}_{2}}.\end{matrix}$$
> You are to develop a formula for the distance $d$ between these two lines, in terms of the values ${a}_{1},{b}_{1},{c}_{1};{a}_{2},{b}_{2},{c}_{2};{x}_{1},{y}_{1},{z}_{1};\;\text{and}\;{x}_{2},{y}_{2},{z}_{2}.$ The distance between two lines is usually taken to mean the minimum distance, so this is the length of a line segment or the length of a vector that is perpendicular to both lines and intersects both lines.
> 1. First, write down two vectors, ${\mathbf{\text{v}}}_{1}$ and ${\mathbf{\text{v}}}_{2},$ that lie along ${L}_{1}$ and ${L}_{2},$ respectively.
> 2. Find the cross product of these two vectors and call it $\mathbf{\text{N}}.$ This vector is perpendicular to ${\mathbf{\text{v}}}_{1}\;\text{and}\;{\mathbf{\text{v}}}_{2},$ and hence is perpendicular to both lines.
> 3. From vector $\mathbf{\text{N}},$ form a unit vector $\mathbf{\text{n}}$ in the same direction.
> 4. Use symmetric equations to find a convenient vector ${\mathbf{\text{v}}}_{12}$ that lies between any two points, one on each line. Again, this can be done directly from the symmetric equations.
> 5. The dot product of two vectors is the magnitude of the projection of one vector onto the other times the magnitude of the other vector—that is, $\mathbf{\text{A}}\cdot  \mathbf{\text{B}}=\| \mathbf{\text{A}}\| \| \mathbf{\text{B}}\| \cos  \;theta,$ where $theta$ is the angle between the vectors. Using the dot product, find the projection of vector ${\mathbf{\text{v}}}_{12}$ found in step $4$ onto unit vector $\mathbf{\text{n}}$ found in step 3. This projection is perpendicular to both lines, and hence its length must be the perpendicular distance $d$ between them. Note that the value of $d$ may be negative, depending on your choice of vector ${\mathbf{\text{v}}}_{12}$ or the order of the cross product, so use absolute value signs around the numerator.
> 6. Check that your formula gives the correct distance of $|-25|\text{/}\sqrt{198}\approx 1.78$ between the following two lines:
>   $$\begin{matrix}\\\\{L}_{1}:\frac{x-5}{2}=\frac{y-3}{4}=\frac{z-1}{3}\\{L}_{2}:\frac{x-6}{3}=\frac{y-1}{5}=\frac{z}{7}.\end{matrix}$$
> 7. Is your general expression valid when the lines are parallel? If not, why not? (*Hint:* What do you know about the value of the cross product of two parallel vectors? Where would that result show up in your expression for $d?)$
> 8. Demonstrate that your expression for the distance is zero when the lines intersect. Recall that two lines intersect if they are not parallel and they are in the same plane. Hence, consider the direction of $\mathbf{\text{n}}$ and ${\mathbf{\text{v}}}_{12}.$ What is the result of their dot product?
> 9. Consider the following application. Engineers at a refinery have determined they need to install support struts between many of the gas pipes to reduce damaging vibrations. To minimize cost, they plan to install these struts at the closest points between adjacent skewed pipes. Because they have detailed schematics of the structure, they are able to determine the correct lengths of the struts needed, and hence manufacture and distribute them to the installation crews without spending valuable time making measurements. 
> The rectangular frame structure has the dimensions $4.0\;\times \;15.0\;\times \;10.0\;\text{m}$ (height, width, and depth). One sector has a pipe entering the lower corner of the standard frame unit and exiting at the diametrically opposed corner (the one farthest away at the top); call this ${L}_{1}.$ A second pipe enters and exits at the two different opposite lower corners; call this ${L}_{2}$ (Figure 2.73).
>   images/CNX_Calc_Figure_12_05_018.jpg
>   Write down the vectors along the lines representing those pipes, find the cross product between them from which to create the unit vector $\mathbf{\text{n}},$ define a vector that spans two points on each line, and finally determine the minimum distance between the lines. (Take the origin to be at the lower corner of the first pipe.) Similarly, you may also develop the symmetric equations for each line and substitute directly into your formula.

### Key Concepts

- In three dimensions, the direction of a line is described by a direction vector. The vector equation of a line with direction vector $\mathbf{\text{v}}=\langle a,b,c\rangle$ passing through point $P=({x}_{0},{y}_{0},{z}_{0})$ is $\mathbf{\text{r}}={\mathbf{\text{r}}}_{0}+t\mathbf{\text{v}},$ where ${\mathbf{\text{r}}}_{0}=\langle {x}_{0},{y}_{0},{z}_{0}\rangle$ is the position vector of point $P.$ This equation can be rewritten to form the parametric equations of the line: $x={x}_{0}+ta,$ $y={y}_{0}+tb,$ and $z={z}_{0}+tc.$ The line can also be described with the symmetric equations $\frac{x-{x}_{0}}{a}=\frac{y-{y}_{0}}{b}=\frac{z-{z}_{0}}{c}.$
- Let $L$ be a line in space passing through point $P$ with direction vector $\mathbf{\text{v}}.$ If $Q$ is any point not on $L,$ then the distance from $Q$ to $L$ is $d=\frac{\| \overset{\to }{PQ}\;\times \;\mathbf{\text{v}}\| }{\| \mathbf{\text{v}}\| }.$
- In three dimensions, two lines may be parallel but not equal, equal, intersecting, or skew.
- Given a point $P$ and vector $\mathbf{\text{n}},$ the set of all points $Q$ satisfying equation $\mathbf{\text{n}}\cdot  \overset{\to }{PQ}=0$ forms a plane. Equation $\mathbf{\text{n}}\cdot  \overset{\to }{PQ}=0$ is known as the *vector equation of a plane.*
- The scalar equation of a plane containing point $P=({x}_{0},{y}_{0},{z}_{0})$ with normal vector $\mathbf{\text{n}}=\langle a,b,c\rangle$ is $a(x-{x}_{0})+b(y-{y}_{0})+c(z-{z}_{0})=0.$ This equation can be expressed as $ax+by+cz+d=0,$ where $d=-a{x}_{0}-b{y}_{0}-c{z}_{0}.$ This form of the equation is sometimes called the *general form of the equation of a plane*.
- Suppose a plane with normal vector **n** passes through point $Q.$ The distance $D$ from the plane to point $P$ not in the plane is given by
  $$D=\| {\operatorname{proj}  }_{\mathbf{\text{n}}}\overset{\to }{QP}\| =|{\text{comp}}_{\mathbf{\text{n}}}\overset{\to }{QP}|=\frac{|\overset{\to }{QP}\cdot  \mathbf{\text{n}}|}{\| \mathbf{\text{n}}\| }.$$
- The normal vectors of parallel planes are parallel. When two planes intersect, they form a line.
- The measure of the angle $theta$ between two intersecting planes can be found using the equation: $\cos  \;theta=\frac{|{\mathbf{\text{n}}}_{1}\cdot  {\mathbf{\text{n}}}_{2}|}{\| {\mathbf{\text{n}}}_{1}\| \| {\mathbf{\text{n}}}_{2}\| },$ where ${\mathbf{\text{n}}}_{1}$ and ${\mathbf{\text{n}}}_{2}$ are normal vectors to the planes.
- The distance $D$ from point $({x}_{0},{y}_{0},{z}_{0})$ to plane $ax+by+cz+d=0$ is given by
  $$D=\frac{|a({x}_{0}-{x}_{1})+b({y}_{0}-{y}_{1})+c({z}_{0}-{z}_{1})|}{\sqrt{{a}^{2}+{b}^{2}+{c}^{2}}}=\frac{|a{x}_{0}+b{y}_{0}+c{z}_{0}+d|}{\sqrt{{a}^{2}+{b}^{2}+{c}^{2}}}.$$

### Key Equations

|  |  |
|---|---|
| **Vector Equation of a Line** | $\mathbf{\text{r}}={\mathbf{\text{r}}}_{0}+t\mathbf{\text{v}}$ |
| **Parametric Equations of a Line** | $\frac{x-{x}_{0}}{a}=\frac{y-{y}_{0}}{b}=\frac{z-{z}_{0}}{c}$ |
| **Vector Equation of a Plane** | $\mathbf{\text{n}}\cdot  \overset{\to }{PQ}=0$ |
| **Scalar Equation of a Plane** | $a(x-{x}_{0})+b(y-{y}_{0})+c(z-{z}_{0})=0$ |
| **Distance between a Plane and a Point** | $d=\\| {\operatorname{proj}  }_{\mathbf{\text{n}}}\overset{\to }{QP}\\| =\|{\text{comp}}_{\mathbf{\text{n}}}\overset{\to }{QP}\|=\frac{\|\overset{\to }{QP}\cdot  \mathbf{\text{n}}\|}{\\| \mathbf{\text{n}}\\| }$ |

### Exercises

In the following exercises, points $P$ and $Q$ are given. Let $L$ be the line passing through points $P$ and $Q.$

1. Find the vector equation of line $L.$
2. Find parametric equations of line $L.$
3. Find symmetric equations of line $L.$
4. Find parametric equations of the line segment determined by $P$ and $Q.$

**1.** $P(-3,5,9),$ $Q(4,-7,2)$

**Solution.** a. $\mathbf{\text{r}}=\langle -3,5,9\rangle +t\langle 7,-12,-7\rangle ,$ $t\in ℝ\text{;}$ b. $x=-3+7t,y=5-12t,z=9-7t,$ $t\in ℝ\text{;}$ c. $\frac{x+3}{7}=\frac{y-5}{-12}=\frac{z-9}{-7};$ d. $x=-3+7t,y=5-12t,z=9-7t,$ $t\in [0,1]$

**2.** $P(4,0,5),Q(2,3,1)$

**3.** $P(-1,0,5),$ $Q(4,0,3)$

**Solution.** a. $\mathbf{\text{r}}=\langle -1,0,5\rangle +t\langle 5,0,-2\rangle ,$ $t\in ℝ;$ b. $x=-1+5t,y=0,z=5-2t,$ $t\in ℝ;$ c. $\frac{x+1}{5}=\frac{z-5}{-2},y=0;$ d. $x=-1+5t,y=0,z=5-2t,$ $t\in [0,1]$

**4.** $P(7,-2,6),$ $Q(-3,0,6)$

For the following exercises, point $P$ and vector $\mathbf{\text{v}}$ are given. Let $L$ be the line passing through point $P$ with direction $\mathbf{\text{v}}.$

1. Find parametric equations of line $L.$
2. Find symmetric equations of line $L.$
3. Find the intersection of the line with the *xy*-plane.

**5.** $P(1,-2,3),$ $\mathbf{\text{v}}=\langle 1,2,3\rangle$

**Solution.** a. $x=1+t,y=-2+2t,z=3+3t,$ $t\in ℝ\text{;}$ b. $\frac{x-1}{1}=\frac{y+2}{2}=\frac{z-3}{3};$ c. $(0,-4,0)$

**6.** $P(3,1,5),$ $\mathbf{\text{v}}=\langle 1,1,1\rangle$

**7.** $P(3,1,5),$ $\mathbf{\text{v}}=\overset{\to }{QR},$ where $Q(2,2,3)$ and $R(3,2,3)$

**Solution.** a. $x=3+t,y=1,z=5,$ $t\in ℝ;$ b. $y=1,z=5;$ c. The line does not intersect the *xy*-plane.

**8.** $P(2,3,0),$ $\mathbf{\text{v}}=\overset{\to }{QR},$ where $Q(0,4,5)$ and $R(0,4,6)$

For the following exercises, line $L$ is given.

1. Find point $P$ that belongs to the line and direction vector $\mathbf{\text{v}}$ of the line. Express $\mathbf{\text{v}}$ in component form.
2. Find the distance from the origin to line $L.$

**9.** $x=1+t,y=3+t,z=5+4t,$ $t\in ℝ$

**Solution.** a. $P(1,3,5),$ $v=\langle 1,1,4\rangle ;$ b. $\sqrt{3}$

**10.** $-x=y+1,z=2$

**11.** Find the distance between point $A(-3,1,1)$ and the line of symmetric equations

$x=-y=-z.$

**Solution.** $\frac{2\sqrt{2}}{\sqrt{3}}$

**12.** Find the distance between point $A(4,2,5)$ and the line of parametric equations

$x=-1-t,y=-t,z=2,$ $t\in ℝ.$

For the following exercises, lines ${L}_{1}$ and ${L}_{2}$ are given.

1. Verify whether lines ${L}_{1}$ and ${L}_{2}$ are parallel.
2. If the lines ${L}_{1}$ and ${L}_{2}$ are parallel, then find the distance between them.

**13.** ${L}_{1}:x=1+t,y=t,z=2+t,$ $t\in ℝ,$ ${L}_{2}:x-3=y-1=z-3$

**Solution.** a. Parallel; b. $\frac{\sqrt{2}}{\sqrt{3}}$

**14.** ${L}_{1}:x=2,y=1,z=t,$ ${L}_{2}:x=1,y=1,z=2-3t,$ $t\in ℝ$

**15.** Show that the line passing through points $P(3,1,0)$ and $Q(1,4,-3)$ is perpendicular to the line with equations $x = 3 + 3t, y = 1 + 8t, z = 6t,$ $t\in ℝ.$

**16.** Are the lines of equations $x=-2+2t,y=-6,z=2+6t$ and $x=-1+t,y=1+t,z=t,$ $t\in ℝ,$ perpendicular to each other?

**17.** Find the point of intersection of the lines of equations $x=-2y=3z$ and $x=-5-t,y=-1+t,z=t-11,$ $t\in ℝ.$

**Solution.** $(-12,6,-4)$

**18.** Find the intersection point of the *x*-axis with the line of parametric equations

$x=10+t,y=2-2t,z=-3+3t,$ $t\in ℝ.$

For the following exercises, lines ${L}_{1}$ and ${L}_{2}$ are given. Determine whether the lines are equal, parallel but not equal, skew, or intersecting.

**19.** ${L}_{1}:x=y-1=-z$ and ${L}_{2}:x-2=-y=\frac{z}{2}$

**Solution.** The lines are skew.

**20.** ${L}_{1}:x=2t,y=0,z=3,$ $t\in ℝ$ and ${L}_{2}:x=0,y=8+s,z=7+s,$ $s\in ℝ$

**21.** ${L}_{1}:x=-1+2t,y=1+3t,z=7t,$ $t\in ℝ$ and ${L}_{2}:x-1=\frac{2}{3}(y-4)=\frac{2}{7}z-2$

**Solution.** The lines are equal.

**22.** ${L}_{1}:3x=y+1=2z$ and ${L}_{2}:x=6+2t,y=17+6t,z=9+3t,$ $t\in ℝ$

**23.** Consider line $L$ of symmetric equations $x-2=-y=\frac{z}{2}$ and point $A(1,1,1).$

1. Find parametric equations for a line parallel to $L$ that passes through point $A.$
2. Find symmetric equations of a line skew to $L$ and that passes through point $A.$
3. Find symmetric equations of a line that intersects $L$ and passes through point $A.$

**Solution.** a. $x=1+t,y=1-t,z=1+2t,$ $t\in ℝ;$ b. For instance, the line passing through $A$ with direction vector $\text{j}:x=1,z=1;$ c. For instance, the line passing through $A$ and point $(2,0,0)$ that belongs to $L$ is a line that intersects; $L:\frac{x-1}{-1}=y-1=z-1$

**24.** Consider line $L$ of parametric equations $x=t,y=2t,z=3,$ $t\in ℝ.$

1. Find parametric equations for a line parallel to $L$ that passes through the origin.
2. Find parametric equations of a line skew to $L$ that passes through the origin.
3. Find symmetric equations of a line that intersects $L$ and passes through the origin.

For the following exercises, point $P$ and vector $\mathbf{\text{n}}$ are given.

1. Find the scalar equation of the plane that passes through $P$ and has normal vector $\mathbf{\text{n}}.$
2. Find the general form of the equation of the plane that passes through $P$ and has normal vector $\mathbf{\text{n}}.$

**25.** $P(0,0,0),$ $\mathbf{\text{n}}=3\mathbf{\text{i}}-2\mathbf{\text{j}}+4\mathbf{\text{k}}$

**Solution.** a. $3x-2y+4z=0;$ b. $3x-2y+4z=0$

**26.** $P(3,2,2),$ $\mathbf{\text{n}}=2\mathbf{\text{i}}+3\mathbf{\text{j}}-\mathbf{\text{k}}$

**27.** $P(1,2,3),$ $\mathbf{\text{n}}=\langle 1,2,3\rangle$

**Solution.** a. $(x-1)+2(y-2)+3(z-3)=0;$ b. $x+2y+3z-14=0$

**28.** $P(0,0,0),$ $\mathbf{\text{n}}=\langle -3,2,-1\rangle$

For the following exercises, the equation of a plane is given.

1. Find normal vector $\mathbf{\text{n}}$ to the plane. Express $\mathbf{\text{n}}$ using standard unit vectors.
2. Find the intersections of the plane with the coordinate axes.
3. Sketch the plane.

**29.** **[T]** $4x+5y+10z-20=0$

**Solution.** a. $\text{n}=4\mathbf{\text{i}}+5\text{j}+10\text{k};$ b. $(5,0,0),$ $(0,4,0),$ and $(0,0,2);$ 
c.

![This figure is the first octant of the 3-dimensional coordinate system. It has a triangle drawn with vertices on the x, y, and z axes.](images/CNX_Calc_Figure_12_05_201.jpg)

**30.** $3x+4y-12=0$

**31.** $3x-2y+4z=0$

**Solution.** a. $\mathbf{\text{n}}=3\mathbf{\text{i}}-2\mathbf{\text{j}}+4\mathbf{\text{k}};$ b. $(0,0,0);$ 
c.

![This figure is the 3-dimensional coordinate system represented in a box. It has a tilted parallelogram inside the box representing a plane.](images/CNX_Calc_Figure_12_05_203.jpg)

**32.** $x+z=0$

**33.** Given point $P(1,2,3)$ and vector $\mathbf{\text{n}}=\mathbf{\text{i}}+\mathbf{\text{j}},$ find point $Q$ on the *x*-axis such that $\overset{\to }{PQ}$ and $\mathbf{\text{n}}$ are orthogonal.

**Solution.** $(3,0,0)$

**34.** Show there is no plane perpendicular to $\mathbf{\text{n}}=\mathbf{\text{i}}+\mathbf{\text{j}}$ that passes through points $P(1,2,3)$ and $Q(2,3,4).$

**35.** Find parametric equations of the line passing through point $P(-2,1,3)$ that is perpendicular to the plane of equation $2x-3y+z=7.$

**Solution.** $x=-2+2t,y=1-3t,z=3+t,$ $t\in ℝ$

**36.** Find symmetric equations of the line passing through point $P(2,5,4)$ that is perpendicular to the plane of equation $2x+3y-5z=0.$

**37.** Show that line $\frac{x-1}{2}=\frac{y+1}{3}=\frac{z-2}{4}$ is parallel to plane $x-2y+z=6.$

**38.** Find the real number $alpha$ such that the line of parametric equations $x=t,y=2-t,z=3+t,$ $t\in ℝ$ is parallel to the plane of equation $alphax+5y+z-10=0.$

For the following exercises, points $P,Q,\;\text{and}\;R$ are given.

1. Find the general equation of the plane passing through $P,Q,\;\text{and}\;R.$
2. Write the vector equation $\mathbf{\text{n}}\cdot  \overset{\to }{PS}=0$ of the plane at a., where $S(x,y,z)$ is an arbitrary point of the plane.
3. Find parametric equations of the line passing through the origin that is perpendicular to the plane passing through $P,Q,\;\text{and}\;R.$

**39.** $P(1,1,1),Q(2,4,3),$ and $R(-1,-2,-1)$

**Solution.** a. $-2y+3z-1=0;$ b. $\langle 0,-2,3\rangle \cdot  \langle x-1,y-1,z-1\rangle =0;$ c. $x=0,y=-2t,z=3t,$ $t\in ℝ$

Answers may vary by a sign, depending on how the vector cross multiplication is performed.

**40.** $P(-2,1,4),Q(3,1,3),$ and $R(-2,1,0)$

**41.** Consider the planes of equations $x+y+z=1$ and $x+z=0.$

1. Show that the planes intersect.
2. Find symmetric equations of the line passing through point $P(1,4,6)$ that is parallel to the line of intersection of the planes.

**Solution.** a. Answers may vary; b. $\frac{x-1}{1}=\frac{z-6}{-1},y=4$

**42.** Consider the planes of equations $-y+z-2=0$ and $x-y=0.$

1. Show that the planes intersect.
2. Find parametric equations of the line passing through point $P(-8,0,2)$ that is parallel to the line of intersection of the planes.

**43.** Find the scalar equation of the plane that passes through point $P(-1,2,1)$ and is perpendicular to the line of intersection of planes $x+y-z-2=0$ and $2x-y+3z-1=0.$

**Solution.** $2x-5y-3z+15=0$

**44.** Find the general equation of the plane that passes through the origin and is perpendicular to the line of intersection of planes $-x+y+2=0$ and $z-3=0.$

**45.** Determine whether the line of parametric equations $x=1+2t,y=-2t,z=2+t,$ $t\in ℝ$ intersects the plane with equation $3x+4y+6z-7=0.$ If it does intersect, find the point of intersection.

**Solution.** The line intersects the plane at point $P(-3,4,0).$

**46.** Determine whether the line of parametric equations $x=5,y=4-t,z=2t,$ $t\in ℝ$ intersects the plane with equation $2x-y+z=5.$ If it does intersect, find the point of intersection.

**47.** Find the distance from point $P(1,5,-4)$ to the plane of equation $3x-y+2z-6=0.$

**Solution.** $\frac{16}{\sqrt{14}}$

**48.** Find the distance from point $P(1,-2,3)$ to the plane of equation $(x-3)+2(y+1)-4z=0.$

For the following exercises, the equations of two planes are given.

1. Determine whether the planes are parallel, orthogonal, or neither.
2. If the planes are neither parallel nor orthogonal, then find the measure of the angle between the planes. Express the answer in degrees rounded to the nearest integer.

**49.** **[T]** $x+y+z=0,$ $2x-y+z-7=0$

**Solution.** a. The planes are neither parallel nor orthogonal; b. $62^\circ$

**50.** $5x-3y+z=4,$ $x+4y+7z=1$

**51.** $x-5y-z=1,$ $5x-25y-5z=-3$

**Solution.** a. The planes are parallel.

**52.** **[T]** $x-3y+6z=4,$ $5x+y-z=4$

**53.** Show that the lines of equations $x=t,y=1+t,z=2+t,$ $t\in ℝ\text{,}$ and $\frac{x}{2}=\frac{y-1}{3}=z-3$ are skew, and find the distance between them.

**Solution.** $\frac{1}{\sqrt{6}}$

**54.** Show that the lines of equations $x=-1+t,y=-2+t,z=3t,$ $t\in ℝ,$ and $x=5+s,y=-8+2s,z=7s,$ $s\in ℝ$ are skew, and find the distance between them.

**55.** Consider point $C(-3,2,4)$ and the plane of equation $2x+4y-3z=8.$

1. Find the radius of the sphere with center $C$ tangent to the given plane.
2. Find point *P* of tangency.

**Solution.** a. $\frac{18}{\sqrt{29}};$ b. $P(-\frac{51}{29},\frac{130}{29},\frac{62}{29})$

**56.** Consider the plane of equation $x-y-z-8=0.$

1. Find an equation of the sphere with center $C$ at the origin that is tangent to the given plane.
2. Find parametric equations of the line passing through the origin and the point of tangency.

**57.** Two children are playing with a ball. The girl throws the ball to the boy. The ball travels in

the air, curves $3$ ft to the right, and falls $5$ ft away from the girl (see the following figure). If the plane that contains the trajectory of the ball is perpendicular to the ground, find its equation.

![This figure is the image of two children throwing a ball. The path of the ball is represented with an arc. The distance from the child throwing the ball to the point where the ball hits is 5 feet. The distance from the second child to where the ball hits is 3 feet.](images/CNX_Calc_Figure_12_05_205.jpg)

**Solution.** $4x-3y=0$

**58.** **[T]** John allocates $d$ dollars to consume monthly three goods of prices $a,b,\;\text{and}\;c.$ In this context, the budget equation is defined as $ax+by+cz=d,$ where $x\ge 0,y\ge 0,$ and $z\ge 0$ represent the number of items bought from each of the goods. The budget set is given by $\{(x,y,z)|ax+by+cz\le d,x\ge 0,y\ge 0,z\ge 0\},$ and the budget plane is the part of the plane of equation $ax+by+cz=d$ for which $x\ge 0,y\ge 0,$ and $z\ge 0.$ Consider $a=$`$`\(8,\) $b=$`$`\(5,\) $c=$`$`\(10,\) and $d=$`$`\(500.\)

1. Use a CAS to graph the budget set and budget plane.
2. For $z=25,$ find the new budget equation and graph the budget set in the same system of coordinates.

**59.** **[T]** Consider $\mathbf{\text{r}}(t)=\langle \sin  \;t,\cos  \;t,2t\rangle$ the position vector of a particle at time $t\in [0,3],$ where the components of **r** are expressed in centimeters and time is measured in seconds. Let $\overset{\to }{OP}$ be the position vector of the particle after $1$ sec.

1. Determine the velocity vector $\mathbf{\text{v}}(1)$ of the particle after $1$ sec.
2. Find the scalar equation of the plane that is perpendicular to $\mathbf{\text{v}}(1)$ and passes through point $P.$ This plane is called the *normal plane* to the path of the particle at point $P.$
3. Use a CAS to visualize the path of the particle along with the velocity vector and normal plane at point $P.$

**Solution.** a. $\mathbf{\text{v}}(1)=\langle \cos  \;1,-\sin  \;1,2\rangle ;$ b. $(\cos  \;1)(x-\sin  \;1)-(\sin  \;1)(y-\cos  \;1)+2(z-2)=0;$ 
c.

![This figure is the first octant of the 3-dimensional coordinate system. It has a parallelogram grid drawn representing a plane. There is a curve from y = 1 increasing. The curve intersects the plane. At the point the curve intersects the plane, there is a vector labeled “v(1).” It is upward parallel to the z-axis.](images/CNX_Calc_Figure_12_05_207.jpg)

**60.** **[T]** A solar panel is mounted on the roof of a house. The panel may be regarded as positioned at the points of coordinates (in meters) $A(8,0,0),$ $B(8,18,0),$ $C(0,18,8),$ and $D(0,0,8)$ (see the following figure).

![This figure is a picture of a rectangular solar grid on a roof. The corners of the rectangle are labeled A, B, C, D. There are two vectors, the first is from A to D. The second is from A to B.](images/CNX_Calc_Figure_12_04_214.jpg)

1. Find the general form of the equation of the plane that contains the solar panel by using points $A,B,\;\text{and}\;C,$ and show that its normal vector is equivalent to $\overset{\to }{AB}\;\times \;\overset{\to }{AD}.$
2. Find parametric equations of line ${L}_{1}$ that passes through the center of the solar panel and has direction vector $\mathbf{\text{s}}=\frac{1}{\sqrt{3}}\mathbf{\text{i}}+\frac{1}{\sqrt{3}}\mathbf{\text{j}}+\frac{1}{\sqrt{3}}\mathbf{\text{k}},$ which points toward the position of the Sun at a particular time of day.
3. Find symmetric equations of line ${L}_{2}$ that passes through the center of the solar panel and is perpendicular to it.
4. Determine the angle of elevation of the Sun above the solar panel by using the angle between lines ${L}_{1}$ and ${L}_{2}.$

### Key Terms

- **direction vector** — a vector parallel to a line that is used to describe the direction, or orientation, of the line in space
- **general form of the equation of a plane** — an equation in the form $ax+by+cz+d=0,$ where $\mathbf{\text{n}}=\langle a,b,c\rangle$ is a normal vector of the plane, $P=({x}_{0},{y}_{0},{z}_{0})$ is a point on the plane, and $d=-a{x}_{0}-b{y}_{0}-c{z}_{0}$
- **normal vector** — a vector perpendicular to a plane
- **parametric equations of a line** — the set of equations $x={x}_{0}+ta,$ $y={y}_{0}+tb,$ and $z={z}_{0}+tc$ describing the line with direction vector $\mathbf{\text{v}}=\langle a,b,c\rangle$ passing through point $({x}_{0},{y}_{0},{z}_{0})$
- **scalar equation of a plane** — the equation $a(x-{x}_{0})+b(y-{y}_{0})+c(z-{z}_{0})=0$ used to describe a plane containing point $P=({x}_{0},{y}_{0},{z}_{0})$ with normal vector $\mathbf{\text{n}}=\langle a,b,c\rangle$ or its alternate form $ax+by+cz+d=0,$ where $d=-a{x}_{0}-b{y}_{0}-c{z}_{0}$
- **skew lines** — two lines that are not parallel but do not intersect
- **symmetric equations of $\mathbf{\text{a}}$ line** — the equations $\frac{x-{x}_{0}}{a}=\frac{y-{y}_{0}}{b}=\frac{z-{z}_{0}}{c}$ describing the line with direction vector $\mathbf{\text{v}}=\langle a,b,c\rangle$ passing through point $({x}_{0},{y}_{0},{z}_{0})$
- **vector equation of a line** — the equation $\mathbf{\text{r}}={\mathbf{\text{r}}}_{0}+t\mathbf{\text{v}}$ used to describe a line with direction vector $\mathbf{\text{v}}=\langle a,b,c\rangle$ passing through point $P=({x}_{0},{y}_{0},{z}_{0}),$ where ${\mathbf{\text{r}}}_{0}=\langle {x}_{0},{y}_{0},{z}_{0}\rangle ,$ is the position vector of point $P$
- **vector equation of a plane** — the equation $\mathbf{\text{n}}\cdot  \overset{\to }{PQ}=0,$ where $P$ is a given point in the plane, $Q$ is any point in the plane, and $\mathbf{\text{n}}$ is a normal vector of the plane


## 2.6. Quadric Surfaces


**Learning Objectives.**

- Identify a cylinder as a type of three-dimensional surface.
- Recognize the main features of ellipsoids, paraboloids, and hyperboloids.
- Use traces to draw the intersections of quadric surfaces with the coordinate planes.

We have been exploring vectors and vector operations in three-dimensional space, and we have developed equations to describe lines, planes, and spheres. In this section, we use our knowledge of planes and spheres, which are examples of three-dimensional figures called *surfaces*, to explore a variety of other surfaces that can be graphed in a three-dimensional coordinate system.

### Identifying Cylinders

The first surface we’ll examine is the cylinder. Although most people immediately think of a hollow pipe or a soda straw when they hear the word *cylinder*, here we use the broad mathematical meaning of the term. As we have seen, cylindrical surfaces don’t have to be circular. A rectangular heating duct is a cylinder, as is a rolled-up yoga mat, the cross-section of which is a spiral shape.

In the two-dimensional coordinate plane, the equation ${x}^{2}+{y}^{2}=9$ describes a circle centered at the origin with radius $3.$ In three-dimensional space, this same equation represents a surface. Imagine copies of a circle stacked on top of each other centered on the *z*-axis (Figure 2.74), forming a hollow tube. We can then construct a cylinder from the set of lines parallel to the *z*-axis passing through circle ${x}^{2}+{y}^{2}=9$ in the *xy*-plane, as shown in the figure. In this way, any curve in one of the coordinate planes can be extended to become a surface.

![In three-dimensional space, the graph of equation ${x}^{2}+{y}^{2}=9$ is a cylinder with radius $3$ centered on the *z*-axis. It continues indefinitely in the positive and negative directions.](images/CNX_Calc_Figure_12_06_001.jpg)

> **Definition.** A set of lines parallel to a given line passing through a given curve is known as a cylindrical surface, or *cylinder*. The parallel lines are called *rulings*.

From this definition, we can see that we still have a cylinder in three-dimensional space, even if the curve is not a circle. Any curve can form a cylinder, and the rulings that compose the cylinder may be parallel to any given line (Figure 2.75).

![In three-dimensional space, the graph of equation $z={x}^{3}$ is a cylinder, or a cylindrical surface with rulings parallel to the *y*-axis.](images/CNX_Calc_Figure_12_06_002.jpg)

**Example 2.55.** *Graphing Cylindrical Surfaces.* Sketch the graphs of the following cylindrical surfaces.

1. ${x}^{2}+{z}^{2}=25$
2. $z=2{x}^{2}-y$
3. $y=\sin  \;x$

**Solution.** 1. The variable $y$ can take on any value without limit. Therefore, the lines ruling this surface are parallel to the *y*-axis. The intersection of this surface with the *xz*-plane forms a circle centered at the origin with radius $5$ (see the following figure).
  images/CNX_Calc_Figure_12_06_003.jpg
2. In this case, the equation contains all three variables $-x,y,$ and $z-$ so none of the variables can vary arbitrarily. The easiest way to visualize this surface is to use a computer graphing utility (see the following figure).
  images/CNX_Calc_Figure_12_06_006.jpg
3. In this equation, the variable *z* can take on any value without limit. Therefore, the lines composing this surface are parallel to the *z*-axis. The intersection of this surface with the *xy*-plane outlines curve $y=\;\sin  \;x$ (see the following figure).
  images/CNX_Calc_Figure_12_06_005.jpg

**Checkpoint 2.52.** Sketch or use a graphing tool to view the graph of the cylindrical surface defined by equation $z={y}^{2}.$

**Solution.**

![This figure is a surface above the x y plane. A cross section of this surface parallel to the y z plane would be a parabola. The surface sits on top of the x y plane.](images/CNX_Calc_Figure_12_06_004.jpg)

**Hint.** The variable $x$ can take on any value without limit.

When sketching surfaces, we have seen that it is useful to sketch the intersection of the surface with a plane parallel to one of the coordinate planes. These curves are called traces. We can see them in the plot of the cylinder in Figure 2.79.

> **Definition.** The *traces* of a surface are the cross-sections created when the surface intersects a plane parallel to one of the coordinate planes.

![(a) This is one view of the graph of equation $z=\sin  \;x.$ (b) To find the trace of the graph in the *xz*-plane, set $y=0.$ The trace is simply a two-dimensional sine wave.](images/CNX_Calc_Figure_12_06_007.jpg)

Traces are useful in sketching cylindrical surfaces. For a cylinder in three dimensions, though, only one set of traces is useful. Notice, in Figure 2.79, that the trace of the graph of $z=\sin  \;x$ in the *xz*-plane is useful in constructing the graph. The trace in the *xy*-plane, though, is just a series of parallel lines, and the trace in the *yz*-plane is simply one line.

Cylindrical surfaces are formed by a set of parallel lines. Not all surfaces in three dimensions are constructed so simply, however. We now explore more complex surfaces, and traces are an important tool in this investigation.

### Quadric Surfaces

We have learned about surfaces in three dimensions described by first-order equations; these are planes. Some other common types of surfaces can be described by second-order equations. We can view these surfaces as three-dimensional extensions of the conic sections we discussed earlier: the ellipse, the parabola, and the hyperbola. We call these graphs quadric surfaces.

> **Definition.** *Quadric surfaces* are the graphs of equations that can be expressed in the form
> $$A{x}^{2}+B{y}^{2}+C{z}^{2}+Dxy+Exz+Fyz+Gx+Hy+Jz+K=0.$$

When a quadric surface intersects a coordinate plane, the trace is a conic section.

An *ellipsoid* is a surface described by an equation of the form $\frac{{x}^{2}}{{a}^{2}}+\frac{{y}^{2}}{{b}^{2}}+\frac{{z}^{2}}{{c}^{2}}=1.$ Set $x=0$ to see the trace of the ellipsoid in the *yz*-plane. To see the traces in the *xy*- and *xz*-planes, set $z=0$ and $y=0,$ respectively. Notice that, if $a=b,$ the trace in the *xy*-plane is a circle. Similarly, if $a=c,$ the trace in the *xz*-plane is a circle and, if $b=c,$ then the trace in the *yz*-plane is a circle. A sphere, then, is an ellipsoid with $a=b=c.$

**Example 2.56.** *Sketching an Ellipsoid.* Sketch the ellipsoid $\frac{{x}^{2}}{{2}^{2}}+\frac{{y}^{2}}{{3}^{2}}+\frac{{z}^{2}}{{5}^{2}}=1.$

**Solution.** Start by sketching the traces. To find the trace in the *xy*-plane, set $z=0\text{:}$ $\frac{{x}^{2}}{{2}^{2}}+\frac{{y}^{2}}{{3}^{2}}=1$ (see Figure 2.80). To find the other traces, first set $y=0$ and then set $x=0.$

![(a) This graph represents the trace of equation $\frac{{x}^{2}}{{2}^{2}}+\frac{{y}^{2}}{{3}^{2}}+\frac{{z}^{2}}{{5}^{2}}=1$ in the *xy*-plane, when we set $z=0.$ (b) When we set $y=0,$ we get the trace of the ellipsoid in the *xz*-plane, which is an ellipse. (c) When we set $x=0,$ we get the trace of the ellipsoid in the *yz*-plane, which is also an ellipse.](images/CNX_Calc_Figure_12_06_008.jpg)

Now that we know what traces of this solid look like, we can sketch the surface in three dimensions (Figure 2.81).

![(a) The traces provide a framework for the surface. (b) The center of this ellipsoid is the origin.](images/CNX_Calc_Figure_12_06_009.jpg)

The trace of an ellipsoid is an ellipse in each of the coordinate planes. However, this does not have to be the case for all quadric surfaces. Many quadric surfaces have traces that are different kinds of conic sections, and this is usually indicated by the name of the surface. For example, if a surface can be described by an equation of the form $\frac{{x}^{2}}{{a}^{2}}+\frac{{y}^{2}}{{b}^{2}}=\frac{z}{c},$ then we call that surface an *elliptic paraboloid*. The trace in the *xy*-plane is an ellipse, but the traces in the *xz*-plane and *yz*-plane are parabolas (Figure 2.82). Other elliptic paraboloids can have other orientations simply by interchanging the variables to give us a different variable in the linear term of the equation $\frac{{x}^{2}}{{a}^{2}}+\frac{{z}^{2}}{{c}^{2}}=\frac{y}{b}$ or $\frac{{y}^{2}}{{b}^{2}}+\frac{{z}^{2}}{{c}^{2}}=\frac{x}{a}.$

![This quadric surface is called an *elliptic paraboloid*.](images/CNX_Calc_Figure_12_06_010.jpg)

**Example 2.57.** *Identifying Traces of Quadric Surfaces.* Describe the traces of the elliptic paraboloid ${x}^{2}+\frac{{y}^{2}}{{2}^{2}}=\frac{z}{5}.$

**Solution.** To find the trace in the *xy*-plane, set $z=0\text{:}$ ${x}^{2}+\frac{{y}^{2}}{{2}^{2}}=0.$ The trace in the plane $z=0$ is simply one point, the origin. Since a single point does not tell us what the shape is, we can move up the *z*-axis to an arbitrary plane to find the shape of other traces of the figure.

The trace in plane $z=5$ is the graph of equation ${x}^{2}+\frac{{y}^{2}}{{2}^{2}}=1,$ which is an ellipse. In the *xz*-plane, the equation becomes $z=5{x}^{2}.$ The trace is a parabola in this plane and in any plane with the equation $y=b.$

In planes parallel to the *yz*-plane, the traces are also parabolas, as we can see in the following figure.

![(a) The paraboloid ${x}^{2}+\frac{{y}^{2}}{{2}^{2}}=\frac{z}{5}.$ (b) The trace in plane $z=5.$ (c) The trace in the *xz*-plane. (d) The trace in the *yz*-plane.](images/CNX_Calc_Figure_12_06_011.jpg)

**Checkpoint 2.53.** A hyperboloid of one sheet is any surface that can be described with an equation of the form $\frac{{x}^{2}}{{a}^{2}}+\frac{{y}^{2}}{{b}^{2}}-\frac{{z}^{2}}{{c}^{2}}=1.$ Describe the traces of the hyperboloid of one sheet given by equation $\frac{{x}^{2}}{{3}^{2}}+\frac{{y}^{2}}{{2}^{2}}-\frac{{z}^{2}}{{5}^{2}}=1.$

**Solution.** The traces parallel to the *xy*-plane are ellipses and the traces parallel to the *xz*- and *yz*-planes are hyperbolas. Specifically, the trace in the *xy*-plane is ellipse $\frac{{x}^{2}}{{3}^{2}}+\frac{{y}^{2}}{{2}^{2}}=1,$ the trace in the *xz*-plane is hyperbola $\frac{{x}^{2}}{{3}^{2}}-\frac{{z}^{2}}{{5}^{2}}=1,$ and the trace in the *yz*-plane is hyperbola $\frac{{y}^{2}}{{2}^{2}}-\frac{{z}^{2}}{{5}^{2}}=1$ (see the following figure).

![This figure has four images. The first image is an ellipse centered at the origin of a rectangular coordinate system. It intersects the x axis at -3 and 3. It intersects the y axis at -2 and 2. The second image is the graph of a hyperbola. It is two curves one opening in the negative x direction and a symmetric one in the positive x direction. The third image is the graph of a hyperbola in the y z plane. It is opening in the negative y direction and a symmetric curve opening in the positive y direction. The fourth image is a 3-dimensional surface. It top and bottom cross sections would be circular. A vertical intersection would be a hyperbola.](images/CNX_Calc_Figure_12_06_012.jpg)

**Hint.** To find the traces in the coordinate planes, set each variable to zero individually.

Hyperboloids of one sheet have some fascinating properties. For example, they can be constructed using straight lines, such as in the sculpture in Figure 2.84(a). In fact, cooling towers for nuclear power plants are often constructed in the shape of a hyperboloid. The builders are able to use straight steel beams in the construction, which makes the towers very strong while using relatively little material (Figure 2.84(b)).

![(a) A sculpture in the shape of a hyperboloid can be constructed of straight lines. (b) Cooling towers for nuclear power plants are often built in the shape of a hyperboloid.](images/CNX_Calc_Figure_12_06_020.jpg)

**Example 2.58.** *Chapter Opener: Finding the Focus of a Parabolic Reflector.* Energy hitting the surface of a parabolic reflector is concentrated at the focal point of the reflector (Figure 2.85). If the surface of a parabolic reflector is described by equation $\frac{{x}^{2}}{100}+\frac{{y}^{2}}{100}=\frac{z}{4},$ where is the focal point of the reflector?

![Energy reflects off of the parabolic reflector and is collected at the focal point. (credit: modification of CGP Grey, Wikimedia Commons)](images/CNX_Calc_Figure_12_06_021.jpg)

**Solution.** Since *z* is the first-power variable, the axis of the reflector corresponds to the *z*-axis. The coefficients of ${x}^{2}$ and ${y}^{2}$ are equal, so the cross-section of the paraboloid perpendicular to the *z*-axis is a circle. We can consider a trace in the *xz*-plane or the *yz*-plane; the result is the same. Setting $y=0,$ the trace is a parabola opening up along the *z*-axis, with standard equation ${x}^{2}=4pz,$ where $p$ is the focal length of the parabola. In this case, this equation becomes ${x}^{2}=100\cdot  \frac{z}{4}=4pz$ or $25=4p.$ So *p* is $6.25$ m, which tells us that the focus of the paraboloid is $6.25$ m up the axis from the vertex. Because the vertex of this surface is the origin, the focal point is $(0,0,6.25).$

Seventeen standard quadric surfaces can be derived from the general equation

$$A{x}^{2}+B{y}^{2}+C{z}^{2}+Dxy+Exz+Fyz+Gx+Hy+Jz+K=0.$$

The following figures summarizes the most important ones.

In the following two figures, the “axis” of a quadric surface may or may not be an axis of symmetry. However, all traces on the surface formed by any plane perpendicular to an “axis” will be of the same conic section type.

![Characteristics of Common Quadratic Surfaces: Ellipsoid, *Hyperboloid of One Sheet*, *Hyperboloid of Two Sheets*.](images/CNX_Calc_Figure_12_06_022.jpg)

![Characteristics of Common Quadratic Surfaces: *Elliptic Cone*, *Elliptic Paraboloid*, Hyperbolic Paraboloid.](images/CNX_Calc_Figure_12_06_023.jpg)

**Example 2.59.** *Identifying Equations of Quadric Surfaces.* Identify the surfaces represented by the given equations.

1. $16{x}^{2}+9{y}^{2}+16{z}^{2}=144$
2. $9{x}^{2}-18x+4{y}^{2}+16y-36z+25=0$

**Solution.** 1. The $x,y,$ and $z$ terms are all squared, and are all positive, so this is probably an ellipsoid. However, let’s put the equation into the standard form for an ellipsoid just to be sure. We have
  $$16{x}^{2}+9{y}^{2}+16{z}^{2}=144.$$
  Dividing through by 144 gives
  $$\frac{{x}^{2}}{9}+\frac{{y}^{2}}{16}+\frac{{z}^{2}}{9}=1.$$
  So, this is, in fact, an ellipsoid, centered at the origin.
2. We first notice that the $z$ term is raised only to the first power, so this is either an elliptic paraboloid or a hyperbolic paraboloid. We also note there are $x$ terms and $y$ terms that are not squared, so this quadric surface is not centered at the origin. We need to complete the square to put this equation in one of the standard forms. We have
  $$\begin{matrix}\\9{x}^{2}-18x+4{y}^{2}+16y-36z+25 & = & 0\\9{x}^{2}-18x+4{y}^{2}+16y+25 & = & 36z\\9({x}^{2}-2x)+4({y}^{2}+4y)+25 & = & 36z\\9({x}^{2}-2x+1-1)+4({y}^{2}+4y+4-4)+25 & = & 36z\\9{(x-1)}^{2}-9+4{(y+2)}^{2}-16+25 & = & 36z\\9{(x-1)}^{2}+4{(y+2)}^{2} & = & 36z\\\frac{{(x-1)}^{2}}{4}+\frac{{(y+2)}^{2}}{9} & = & z.\end{matrix}$$
  This is an elliptic paraboloid centered at $(1,2,0).$

**Checkpoint 2.54.** Identify the surface represented by equation $9{x}^{2}+{y}^{2}-{z}^{2}+2z-10=0.$

**Solution.** Hyperboloid of one sheet, centered at $(0,0,1)$

**Hint.** Look at the signs and powers of the $x,y,\;\text{and}\;z$ terms.

### Key Concepts

- A set of lines parallel to a given line passing through a given curve is called a *cylinder*, or a *cylindrical surface*. The parallel lines are called *rulings*.
- The intersection of a three-dimensional surface and a plane is called a *trace*. To find the trace in the *xy*-, *yz*-, or *xz*-planes, set $z=0,x=0,\;\text{or}\;y=0,$ respectively.
- Quadric surfaces are three-dimensional surfaces with traces composed of conic sections. Every quadric surface can be expressed with an equation of the form $A{x}^{2}+B{y}^{2}+C{z}^{2}+Dxy+Exz+Fyz+Gx+Hy+Jz+K=0.$
- To sketch the graph of a quadric surface, start by sketching the traces to understand the framework of the surface.
- Important quadric surfaces are summarized in Figure 2.86 and Figure 2.87.

### Exercises

For the following exercises, sketch and describe the cylindrical surface of the given equation.

**1.** **[T]** ${x}^{2}+{z}^{2}=1$

**Solution.** The surface is a cylinder with the rulings parallel to the *y*-axis.

![This figure is a circular cylinder inside of a box. The outside edges of the 3-dimensional box are scaled to represent the 3-dimensional coordinate system.](images/CNX_Calc_Figure_12_06_219.jpg)

**2.** **[T]** ${x}^{2}+{y}^{2}=9$

**3.** **[T]** $z=\cos  (\frac{pi}{2}+x)$

**Solution.** The surface is a cylinder with rulings parallel to the *y*-axis.

![This figure is a surface inside of a box. Its cross section parallel to the x z plane would be a cosine curve. The outside edges of the 3-dimensional box are scaled to represent the 3-dimensional coordinate system.](images/CNX_Calc_Figure_12_06_202.jpg)

**4.** **[T]** $z={e}^{x}$

**5.** **[T]** $z=9-{y}^{2}$

**Solution.** The surface is a cylinder with rulings parallel to the *x*-axis.

![This figure is a surface inside of a box. Its cross section parallel to the y z plane would be an upside down parabola. The outside edges of the 3-dimensional box are scaled to represent the 3-dimensional coordinate system.](images/CNX_Calc_Figure_12_06_207.jpg)

**6.** **[T]** $z=\ln  (x)$

For the following exercises, the graph of a quadric surface is given.

1. Specify the name of the quadric surface.
2. Determine the axis of the quadric surface.

**7.** ![This figure is a surface inside of a box. Its cross section parallel to the y z plane would be an upside down parabola. The outside edges of the 3-dimensional box are scaled to represent the 3-dimensional coordinate system.](images/CNX_Calc_Figure_12_06_215.jpg)

**Solution.** a. Cylinder; b. The *x*-axis

**8.** ![This figure is a surface inside of a box. It is an elliptical cone. The outside edges of the 3-dimensional box are scaled to represent the 3-dimensional coordinate system.](images/CNX_Calc_Figure_12_06_214.jpg)

**9.** ![This figure is a surface in the 3-dimensional coordinate system. There are two conical shapes facing away from each other. They have the x axis through the center.](images/CNX_Calc_Figure_12_06_221.jpg)

**Solution.** a. Hyperboloid of two sheets; b. The *x*-axis

**10.** ![This figure is a surface in the 3-dimensional coordinate system. It is a parabolic surface with the x axis through the center.](images/CNX_Calc_Figure_12_06_222.jpg)

For the following exercises, match the given quadric surface with its corresponding equation in standard form.

1. $\frac{{x}^{2}}{4}+\frac{{y}^{2}}{9}-\frac{{z}^{2}}{12}=1$
2. $\frac{{x}^{2}}{4}-\frac{{y}^{2}}{9}-\frac{{z}^{2}}{12}=1$
3. $\frac{{x}^{2}}{4}+\frac{{y}^{2}}{9}+\frac{{z}^{2}}{12}=1$
4. $z=4{x}^{2}+3{y}^{2}$
5. $z=4{x}^{2}-{y}^{2}$
6. $4{x}^{2}+{y}^{2}-{z}^{2}=0$

**11.** Hyperboloid of two sheets

**Solution.** b.

**12.** Ellipsoid

**13.** Elliptic paraboloid

**Solution.** d.

**14.** Hyperbolic paraboloid

**15.** Hyperboloid of one sheet

**Solution.** a.

**16.** Elliptic cone

For the following exercises, rewrite the given equation of the quadric surface in standard form. Identify the surface.

**17.** $-{x}^{2}+36{y}^{2}+36{z}^{2}=9$

**Solution.** $-\frac{{x}^{2}}{9}+\frac{{y}^{2}}{\frac{1}{4}}+\frac{{z}^{2}}{\frac{1}{4}}=1,$ hyperboloid of one sheet with the *x*-axis as its axis of symmetry

**18.** $-4{x}^{2}+25{y}^{2}+{z}^{2}=100$

**19.** $-3{x}^{2}+5{y}^{2}-{z}^{2}=10$

**Solution.** $-\frac{{x}^{2}}{\frac{10}{3}}+\frac{{y}^{2}}{2}-\frac{{z}^{2}}{10}=1,$ hyperboloid of two sheets with the *y*-axis as its axis of symmetry

**20.** $3{x}^{2}-{y}^{2}-6{z}^{2}=18$

**21.** $5y={x}^{2}-{z}^{2}$

**Solution.** $y=-\frac{{z}^{2}}{5}+\frac{{x}^{2}}{5},$ hyperbolic paraboloid with the *y*-axis as its axis of symmetry

**22.** $8{x}^{2}-5{y}^{2}-10z=0$

**23.** ${x}^{2}+5{y}^{2}+3{z}^{2}-15=0$

**Solution.** $\frac{{x}^{2}}{15}+\frac{{y}^{2}}{3}+\frac{{z}^{2}}{5}=1,$ ellipsoid

**24.** $63{x}^{2}+7{y}^{2}+9{z}^{2}-63=0$

**25.** ${x}^{2}+5{y}^{2}-8{z}^{2}=0$

**Solution.** $\frac{{x}^{2}}{40}+\frac{{y}^{2}}{8}-\frac{{z}^{2}}{5}=0,$ elliptic cone with the *z*-axis as its axis of symmetry

**26.** $5{x}^{2}-4{y}^{2}+20{z}^{2}=0$

**27.** $6x=3{y}^{2}+2{z}^{2}$

**Solution.** $x=\frac{{y}^{2}}{2}+\frac{{z}^{2}}{3},$ elliptic paraboloid with the *x*-axis as its axis of symmetry

**28.** $49y={x}^{2}+7{z}^{2}$

For the following exercises, find the trace of the given quadric surface in the specified plane of coordinates and sketch it.

**29.** **[T]** ${x}^{2}+{z}^{2}+4y=0,z=0$

**Solution.** Parabola $y=-\frac{{x}^{2}}{4},$

![This figure is the graph of an upside down parabola with its highest point at the origin of a rectangular coordinate system.](images/CNX_Calc_Figure_12_06_223.jpg)

**30.** **[T]** ${x}^{2}+{z}^{2}+4y=0,x=0$

**31.** **[T]** $-4{x}^{2}+25{y}^{2}+{z}^{2}=100,x=0$

**Solution.** Ellipse $\frac{{y}^{2}}{4}+\frac{{z}^{2}}{100}=1,$

![This figure is the graph of an ellipse centered at the origin of a rectangular coordinate system.](images/CNX_Calc_Figure_12_06_206.jpg)

**32.** **[T]** $-4{x}^{2}+25{y}^{2}+{z}^{2}=100,y=0$

**33.** **[T]** ${x}^{2}+\frac{{y}^{2}}{4}+\frac{{z}^{2}}{100}=1,x=0$

**Solution.** Ellipse $\frac{{y}^{2}}{4}+\frac{{z}^{2}}{100}=1,$

![This figure is the graph of an ellipse centered at the origin of a rectangular coordinate system.](images/CNX_Calc_Figure_12_06_209.jpg)

**34.** **[T]** ${x}^{2}-y-{z}^{2}=1,y=0$

**35.** Use the graph of the given quadric surface to answer the questions.

![This figure is a surface inside of a box. It is an oval solid on its side. The outside edges of the 3-dimensional box are scaled to represent the 3-dimensional coordinate system.](images/CNX_Calc_Figure_12_06_226.jpg)

1. Specify the name of the quadric surface.
2. Which of the equations—$16{x}^{2}+9{y}^{2}+36{z}^{2}=3600,9{x}^{2}+36{y}^{2}+16{z}^{2}=3600,$ or $36{x}^{2}+9{y}^{2}+16{z}^{2}=3600$—corresponds to the graph?
3. Use b. to write the equation of the quadric surface in standard form.

**Solution.** a. Ellipsoid; b. The third equation; c. $\frac{{x}^{2}}{100}+\frac{{y}^{2}}{400}+\frac{{z}^{2}}{225}=1$

**36.** Use the graph of the given quadric surface to answer the questions.

![This figure is a surface inside of a box. It is a parabolic solid opening up vertically. The outside edges of the 3-dimensional box are scaled to represent the 3-dimensional coordinate system.](images/CNX_Calc_Figure_12_06_227.jpg)

1. Specify the name of the quadric surface.
2. Which of the equations—$36z=9{x}^{2}+{y}^{2},9{x}^{2}+4{y}^{2}=36z,\;\text{or}\;-36z=-81{x}^{2}+4{y}^{2}$—corresponds to the graph above?
3. Use b. to write the equation of the quadric surface in standard form.

For the following exercises, the equation of a quadric surface is given.

1. Use the method of completing the square to write the equation in standard form.
2. Identify the surface.

**37.** ${x}^{2}+2{z}^{2}+6x-8z+1=0$

**Solution.** a. $\frac{{(x+3)}^{2}}{16}+\frac{{(z-2)}^{2}}{8}=1;$ b. Cylinder centered at $(-3,2)$ with rulings parallel to the *y*-axis

**38.** $4{x}^{2}-{y}^{2}+{z}^{2}-8x+2y+2z+3=0$

**39.** ${x}^{2}+4{y}^{2}-4{z}^{2}-6x-16y-16z+5=0$

**Solution.** a. $\frac{{(x-3)}^{2}}{4}+{(y-2)}^{2}-{(z+2)}^{2}=1;$ b. Hyperboloid of one sheet centered at $(3,2,-2),$ with the *z*-axis as its axis of symmetry

**40.** ${x}^{2}+{z}^{2}-4y+4=0$

**41.** ${x}^{2}+\frac{{y}^{2}}{4}-\frac{{z}^{2}}{3}+6x+9=0$

**Solution.** a. ${(x+3)}^{2}+\frac{{y}^{2}}{4}-\frac{{z}^{2}}{3}=0;$ b. Elliptic cone centered at $(-3,0,0),$ with the *z*-axis as its axis of symmetry

**42.** ${x}^{2}-{y}^{2}+{z}^{2}-12z+2x+37=0$

**43.** Write the standard form of the equation of the ellipsoid centered at the origin that passes through points $A(2,0,0),B(0,0,1),$ and $C(\frac{1}{2},\sqrt{11},\frac{1}{2}).$

**Solution.** $\frac{{x}^{2}}{4}+\frac{{y}^{2}}{16}+{z}^{2}=1$

**44.** Write the standard form of the equation of the ellipsoid centered at point $P(1,1,0)$ that passes through points $A(6,1,0),B(4,2,0)$ and $C(1,2,1).$

**45.** Determine the intersection points of elliptic cone ${x}^{2}-{y}^{2}-{z}^{2}=0$ with the line of symmetric equations $\frac{x-1}{2}=\frac{y+1}{3}=z.$

**Solution.** $(1,-1,0)$ and $(\frac{13}{3},4,\frac{5}{3})$

**46.** Determine the intersection points of parabolic hyperboloid $z=3{x}^{2}-2{y}^{2}$ with the line of parametric equations $x=3t,y=2t,z=19t,$ where $t\in ℝ.$

**47.** Find an equation of the quadric surface with points $P(x,y,z)$ that are equidistant from point $Q(0,-1,0)$ and plane of equation $y=1.$ Identify the surface.

**Solution.** ${x}^{2}+{z}^{2}+4y=0,$ elliptic paraboloid

**48.** Find an equation of the quadric surface with points $P(x,y,z)$ that are equidistant from point $Q(0,2,0)$ and plane of equation $y=-2.$ Identify the surface.

**49.** If the surface of a parabolic reflector is described by equation $400z={x}^{2}+{y}^{2},$ find the focal point of the reflector.

**Solution.** $(0,0,100)$

**50.** Consider the parabolic reflector described by equation $z=20{x}^{2}+20{y}^{2}.$ Find its focal point.

**51.** Show that quadric surface ${x}^{2}+{y}^{2}+{z}^{2}+2xy+2xz+2yz+x+y+z=0$ reduces to two parallel planes.

**52.** Show that quadric surface ${x}^{2}+{y}^{2}+{z}^{2}-2xy-2xz+2yz-1=0$ reduces to two parallel planes passing.

**53.** **[T]** The intersection between cylinder ${(x-1)}^{2}+{y}^{2}=1$ and sphere ${x}^{2}+{y}^{2}+{z}^{2}=4$ is called a *Viviani curve*.

![This figure is a surface inside of a box. It is a sphere with a right circular cylinder through the sphere vertically. The outside edges of the 3-dimensional box are scaled to represent the 3-dimensional coordinate system.](images/CNX_Calc_Figure_12_06_228.jpg)

1. Solve the system consisting of the equations of the surfaces to find the equations of the intersection curve. (*Hint:* Find $x$ and $y$ in terms of $z.)$
2. Use a computer algebra system (CAS) to visualize the intersection curve on sphere ${x}^{2}+{y}^{2}+{z}^{2}=4.$

**Solution.** a. $x=2-\frac{{z}^{2}}{2},y=\pm \frac{z}{2}\sqrt{4-{z}^{2}},$ where $z\in [-2,2];$ 
b.

![This figure is a surface inside of a box. It is a sphere with a figure eight curve on the side of the sphere. The outside edges of the 3-dimensional box are scaled to represent the 3-dimensional coordinate system.](images/CNX_Calc_Figure_12_06_229.jpg)

**54.** Hyperboloid of one sheet $25{x}^{2}+25{y}^{2}-{z}^{2}=25$ and elliptic cone $-25{x}^{2}+75{y}^{2}+{z}^{2}=0$ are represented in the following figure along with their intersection curves. Identify the intersection curves and find their equations (*Hint:* Find *y* from the system consisting of the equations of the surfaces.)

![This figure is a surface inside of a box. It is a hyperbolic paraboloid with a hyperbola of two sheets intersecting. The outside edges of the 3-dimensional box are scaled to represent the 3-dimensional coordinate system.](images/CNX_Calc_Figure_12_06_230.jpg)

**55.** **[T]** Use a CAS to create the intersection between cylinder $9{x}^{2}+4{y}^{2}=18$ and ellipsoid $36{x}^{2}+16{y}^{2}+9{z}^{2}=144,$ and find the equations of the intersection curves.

**Solution.**

![This figure is a surface inside of a box. It is a solid oval with an elliptical cylinder vertically intersecting. The outside edges of the 3-dimensional box are scaled to represent the 3-dimensional coordinate system.](images/CNX_Calc_Figure_12_06_231.jpg)

two ellipses of equations $\frac{{x}^{2}}{2}+\frac{{y}^{2}}{\frac{9}{2}}=1$ in planes $z=\pm 2\sqrt{2}$

**56.** **[T]** A spheroid is an ellipsoid with two equal semiaxes. For instance, the equation of a spheroid with the *z*-axis as its axis of symmetry is given by $\frac{{x}^{2}}{{a}^{2}}+\frac{{y}^{2}}{{a}^{2}}+\frac{{z}^{2}}{{c}^{2}}=1,$ where $a$ and $c$ are positive real numbers. The spheroid is called *oblate* if $c<a,$ and *prolate* for $c>a.$

1. The eye cornea is approximated as a prolate spheroid with an axis that is the eye, where $a=8.7\;\text{mm and}\;c=9.6\;\text{mm}.$ Write the equation of the spheroid that models the cornea and sketch the surface.
2. Give two examples of objects with prolate spheroid shapes.

**57.** **[T]** In cartography, Earth is approximated by an oblate spheroid rather than a sphere. The radii at the equator and poles are approximately $3963$ mi and $3950$ mi, respectively.

1. Write the equation in standard form of the ellipsoid that represents the shape of Earth. Assume the center of Earth is at the origin and that the trace formed by plane $z=0$ corresponds to the equator.
2. Sketch the graph.
3. Find an equation of the intersection curve of the surface with plane $z=1000$ that is parallel to the *xy*-plane. The intersection curve is called a *parallel*.
4. Find an equation of the intersection curve of the surface with plane $x+y=0$ that passes through the *z*-axis. The intersection curve is called a *meridian*.

**Solution.** a. $\frac{{x}^{2}}{{3963}^{2}}+\frac{{y}^{2}}{{3963}^{2}}+\frac{{z}^{2}}{{3950}^{2}}=1;$ 
b.

![This figure is a surface inside of a box. It is a sphere. The outside edges of the 3-dimensional box are scaled to represent the 3-dimensional coordinate system.](images/CNX_Calc_Figure_12_06_233.jpg)

; 
c. The intersection curve is the ellipse of equation $\frac{{x}^{2}}{{3963}^{2}}+\frac{{y}^{2}}{{3963}^{2}}=\frac{(2950)(4950)}{{3950}^{2}},$ and the intersection is an ellipse.; d. The intersection curve is the ellipse of equation $\frac{2{y}^{2}}{{3963}^{2}}+\frac{{z}^{2}}{{3950}^{2}}=1.$

**58.** **[T]** A set of buzzing stunt magnets (or “rattlesnake eggs”) includes two sparkling, polished, superstrong spheroid-shaped magnets well-known for children’s entertainment. Each magnet is $1.625$ in. long and $0.5$ in. wide at the middle. While tossing them into the air, they create a buzzing sound as they attract each other.

1. Write the equation of the prolate spheroid centered at the origin that describes the shape of one of the magnets.
2. Write the equations of the prolate spheroids that model the shape of the buzzing stunt magnets. Use a CAS to create the graphs.

**59.** **[T]** A heart-shaped surface is given by equation ${({x}^{2}+\frac{9}{4}{y}^{2}+{z}^{2}-1)}^{3}-{x}^{2}{z}^{3}-\frac{9}{80}{y}^{2}{z}^{3}=0.$

1. Use a CAS to graph the surface that models this shape.
2. Determine and sketch the trace of the heart-shaped surface on the *xz*-plane.

**Solution.** a.

![This figure is a surface inside of a box. It is a heart. The outside edges of the 3-dimensional box are scaled to represent the 3-dimensional coordinate system.](images/CNX_Calc_Figure_12_06_237.jpg)

b. The intersection curve is ${({x}^{2}+{z}^{2}-1)}^{3}-{x}^{2}{z}^{3}=0.$

![This figure is a curve on a rectangular coordinate system. It is the shape of a heart centered about the y-axis.](images/CNX_Calc_Figure_12_06_238.jpg)

**60.** **[T]** The ring torus symmetric about the *z*-axis is a special type of surface in topology and its equation is given by ${({x}^{2}+{y}^{2}+{z}^{2}+{R}^{2}-{r}^{2})}^{2}=4{R}^{2}({x}^{2}+{y}^{2}),$ where $R>r>0.$ The numbers $R$ and $r$ are called are the major and minor radii, respectively, of the surface. The following figure shows a ring torus for which $R=2\;\text{and}\;r=1.$

![This figure is a surface inside of a box. It is a torus, a doughnut shape. The outside edges of the 3-dimensional box are scaled to represent the 3-dimensional coordinate system.](images/CNX_Calc_Figure_12_06_239.jpg)

1. Write the equation of the ring torus with $R=2\;\text{and}\;r=1,$ and use a CAS to graph the surface. Compare the graph with the figure given.
2. Determine the equation and sketch the trace of the ring torus from a. on the *xy*-plane.
3. Give two examples of objects with ring torus shapes.

### Key Terms

- **cylinder** — a set of lines parallel to a given line passing through a given curve
- **ellipsoid** — a three-dimensional surface described by an equation of the form $\frac{{x}^{2}}{{a}^{2}}+\frac{{y}^{2}}{{b}^{2}}+\frac{{z}^{2}}{{c}^{2}}=1;$ all traces of this surface are ellipses
- **elliptic cone** — a three-dimensional surface described by an equation of the form $\frac{{x}^{2}}{{a}^{2}}+\frac{{y}^{2}}{{b}^{2}}-\frac{{z}^{2}}{{c}^{2}}=0;$ traces of this surface include ellipses and intersecting lines
- **elliptic paraboloid** — a three-dimensional surface described by an equation of the form $z=\frac{{x}^{2}}{{a}^{2}}+\frac{{y}^{2}}{{b}^{2}};$ traces of this surface include ellipses and parabolas
- **hyperboloid of one sheet** — a three-dimensional surface described by an equation of the form $\frac{{x}^{2}}{{a}^{2}}+\frac{{y}^{2}}{{b}^{2}}-\frac{{z}^{2}}{{c}^{2}}=1;$ traces of this surface include ellipses and hyperbolas
- **hyperboloid of two sheets** — a three-dimensional surface described by an equation of the form $\frac{{z}^{2}}{{c}^{2}}-\frac{{x}^{2}}{{a}^{2}}-\frac{{y}^{2}}{{b}^{2}}=1;$ traces of this surface include ellipses and hyperbolas
- **quadric surfaces** — surfaces in three dimensions having the property that the traces of the surface are conic sections (ellipses, hyperbolas, and parabolas)
- **rulings** — parallel lines that make up a cylindrical surface
- **trace** — the intersection of a three-dimensional surface with a coordinate plane


## 2.7. Cylindrical and Spherical Coordinates


**Learning Objectives.**

- Convert from cylindrical to rectangular coordinates.
- Convert from rectangular to cylindrical coordinates.
- Convert from spherical to rectangular coordinates.
- Convert from rectangular to spherical coordinates.

The Cartesian coordinate system provides a straightforward way to describe the location of points in space. Some surfaces, however, can be difficult to model with equations based on the Cartesian system. This is a familiar problem; recall that in two dimensions, polar coordinates often provide a useful alternative system for describing the location of a point in the plane, particularly in cases involving circles. In this section, we look at two different ways of describing the location of points in space, both of them based on extensions of polar coordinates. As the name suggests, cylindrical coordinates are useful for dealing with problems involving cylinders, such as calculating the volume of a round water tank or the amount of oil flowing through a pipe. Similarly, spherical coordinates are useful for dealing with problems involving spheres, such as finding the volume of domed structures.

### Cylindrical Coordinates

When we expanded the traditional Cartesian coordinate system from two dimensions to three, we simply added a new axis to model the third dimension. Starting with polar coordinates, we can follow this same process to create a new three-dimensional coordinate system, called the cylindrical coordinate system. In this way, cylindrical coordinates provide a natural extension of polar coordinates to three dimensions.

> **Definition.** In the *cylindrical coordinate system*, a point in space (Figure 2.88) is represented by the ordered triple $(r,theta,z),$ where
> - $(r,theta)$ are the polar coordinates of the point’s projection in the *xy*-plane
> - $z$ is the usual $z\text{-coordinate}$ in the Cartesian coordinate system

![The right triangle lies in the *xy*-plane. The length of the hypotenuse is $r$ and $theta$ is the measure of the angle formed by the positive *x*-axis and the hypotenuse. The *z*-coordinate describes the location of the point above or below the *xy*-plane.](images/CNX_Calc_Figure_12_07_001.jpg)

In the *xy*-plane, the right triangle shown in Figure 2.88 provides the key to transformation between cylindrical and Cartesian, or rectangular, coordinates.

> **Conversion between Cylindrical and Cartesian Coordinates.** The rectangular coordinates $(x,y,z)$ and the cylindrical coordinates $(r,theta,z)$ of a point are related as follows:
> $$\begin{matrix}x & = & r\;\cos  \;theta &  &  & \text{These equations are used to convert from}\\y & = & r\;\sin  \;theta &  &  & \text{cylindrical coordinates to rectangular}\\z & = & z &  &  & \text{coordinates.}\\ & \text{and} &  &  &  & \\{r}^{2} & = & {x}^{2}+{y}^{2} &  &  & \text{These equations are used to convert from}\\\tan  \;theta & = & \frac{y}{x} &  &  & \text{rectangular coordinates to cylindrical}\\z & = & z &  &  & \text{coordinates.}\end{matrix}$$

As when we discussed conversion from rectangular coordinates to polar coordinates in two dimensions, it should be noted that the equation $\tan  \;theta=\frac{y}{x}$ has an infinite number of solutions. However, if we restrict $theta$ to values between $0$ and $2pi,$ then we can find a unique solution based on the quadrant of the *xy*-plane in which original point $(x,y,z)$ is located. Note that if $x=0,$ then the value of $theta$ is either $\frac{pi}{2},\frac{3pi}{2},$ or $0,$ depending on the value of $y.$

Notice that these equations are derived from properties of right triangles. To make this easy to see, consider point $P$ in the *xy*-plane with rectangular coordinates $(x,y,0)$ and with cylindrical coordinates $(r,theta,0),$ as shown in the following figure.

![The Pythagorean theorem provides equation ${r}^{2}={x}^{2}+{y}^{2}.$ Right-triangle relationships tell us that $x=r\;\cos  \;theta,$ $y=r\;\sin  \;theta,$ and $\tan  \;theta=y\text{/}x.$](images/CNX_Calc_Figure_12_07_002.jpg)

Let’s consider the differences between rectangular and cylindrical coordinates by looking at the surfaces generated when each of the coordinates is held constant. If $c$ is a constant, then in rectangular coordinates, surfaces of the form $x=c,$ $y=c,$ or $z=c$ are all planes. Planes of these forms are parallel to the *yz*-plane, the *xz*-plane, and the *xy*-plane, respectively. When we convert to cylindrical coordinates, the *z*-coordinate does not change. Therefore, in cylindrical coordinates, surfaces of the form $z=c$ are planes parallel to the *xy*-plane. Now, let’s think about surfaces of the form $r=c.$ The points on these surfaces are at a fixed distance from the *z*-axis. In other words, these surfaces are vertical circular cylinders. Last, what about $theta=c?$ The points on a surface of the form $theta=c$ are at a fixed angle from the *x*-axis, which gives us a half-plane that starts at the *z*-axis (Figure 2.90 and Figure 2.91).

![In rectangular coordinates, (a) surfaces of the form $x=c$ are planes parallel to the *yz*-plane, (b) surfaces of the form $y=c$ are planes parallel to the *xz*-plane, and (c) surfaces of the form $z=c$ are planes parallel to the *xy*-plane.](images/CNX_Calc_Figure_12_07_017.jpg)

![In cylindrical coordinates, (a) surfaces of the form $r=c$ are vertical cylinders of radius $c,$ (b) surfaces of the form $theta=c$ are half-planes at angle $c$ from the *x*-axis, and (c) surfaces of the form $z=c$ are planes parallel to the *xy*-plane.](images/CNX_Calc_Figure_12_07_018.jpg)

**Example 2.60.** *Converting from Cylindrical to Rectangular Coordinates.* Plot the point with cylindrical coordinates $(4,\frac{2pi}{3},-2)$ and express its location in rectangular coordinates.

**Solution.** Conversion from cylindrical to rectangular coordinates requires a simple application of the equations listed in Section 2.7:

$$\begin{matrix}x & = & r\;\cos  \;theta=4\;\cos  \;\frac{2pi}{3}=-2\\y & = & r\;\sin  \;theta=4\;\sin  \;\frac{2pi}{3}=2\sqrt{3}\\z & = & -2.\end{matrix}$$

The point with cylindrical coordinates $(4,\frac{2pi}{3},-2)$ has rectangular coordinates $(-2,2\sqrt{3},-2)$ (see the following figure).

![The projection of the point in the *xy*-plane is 4 units from the origin. The line from the origin to the point’s projection forms an angle of $\frac{2pi}{3}$ with the positive *x*-axis. The point lies $2$ units below the *xy*-plane.](images/CNX_Calc_Figure_12_07_003.jpg)

**Checkpoint 2.55.** Point $R$ has cylindrical coordinates $(5,\frac{pi}{6},4)$. Plot $R$ and describe its location in space using rectangular, or Cartesian, coordinates.

**Solution.** The rectangular coordinates of the point are $(\frac{5\sqrt{3}}{2},\frac{5}{2},4).$

![This figure is the 3-dimensional coordinate system. There is a point labeled “(5, pi/6, 4).” The point is located above a line segment in the x y-plane labeled r = 5 that is pi/6 degrees from the x-axis. The distance from the x y-plane to the point is labeled “z = 4.”](images/CNX_Calc_Figure_12_07_004.jpg)

**Hint.** The first two components match the polar coordinates of the point in the *xy*-plane.

If this process seems familiar, it is with good reason. This is exactly the same process that we followed in Introduction to Parametric Equations and Polar Coordinates to convert from polar coordinates to two-dimensional rectangular coordinates.

**Example 2.61.** *Converting from Rectangular to Cylindrical Coordinates.* Convert the rectangular coordinates $(1,-3,5)$ to cylindrical coordinates.

**Solution.** Use the second set of equations from Section 2.7 to translate from rectangular to cylindrical coordinates:

$$\begin{matrix}{r}^{2} & = & {x}^{2}+{y}^{2}\\r & = & \pm \sqrt{{1}^{2}+{(-3)}^{2}}=\pm \sqrt{10}.\end{matrix}$$

We choose the positive square root, so $r=\sqrt{10}.$ Now, we apply the formula to find $theta.$ In this case, $y$ is negative and $x$ is positive, which means we must select the value of $theta$ between $\frac{3pi}{2}$ and $2pi\text{:}$

$$\begin{matrix}\tan  \;theta & = & \frac{y}{x}=\frac{-3}{1}\\theta & = & \arctan  (-3)+2pi\approx 5.03\;\text{rad}.\end{matrix}$$

In this case, the *z*-coordinates are the same in both rectangular and cylindrical coordinates:

$$z=5.$$

The point with rectangular coordinates $(1,-3,5)$ has cylindrical coordinates approximately equal to $(\sqrt{10},5.03,5).$

**Checkpoint 2.56.** Convert point $(-8,8,-7)$ from Cartesian coordinates to cylindrical coordinates.

**Solution.** $(8\sqrt{2},\frac{3pi}{4},-7)$

**Hint.** ${r}^{2}={x}^{2}+{y}^{2}$ and $\tan  \;theta=\frac{y}{x}$

The use of cylindrical coordinates is common in fields such as physics. Physicists studying electrical charges and the capacitors used to store these charges have discovered that these systems sometimes have a cylindrical symmetry. These systems have complicated modeling equations in the Cartesian coordinate system, which make them difficult to describe and analyze. The equations can often be expressed in more simple terms using cylindrical coordinates. For example, the cylinder described by equation ${x}^{2}+{y}^{2}=25$ in the Cartesian system can be represented by cylindrical equation $r=5.$

**Example 2.62.** *Identifying Surfaces in the Cylindrical Coordinate System.* Describe the surfaces with the given cylindrical equations.

1. $theta=\frac{pi}{4}$
2. ${r}^{2}+{z}^{2}=9$
3. $z=r$

**Solution.** 1. When the angle $theta$ is held constant while $r$ and $z$ are allowed to vary, the result is a half-plane (see the following figure).
  images/CNX_Calc_Figure_12_07_005.jpg
2. Substitute ${r}^{2}={x}^{2}+{y}^{2}$ into equation ${r}^{2}+{z}^{2}=9$ to express the rectangular form of the equation: ${x}^{2}+{y}^{2}+{z}^{2}=9.$ This equation describes a sphere centered at the origin with radius $3$ (see the following figure).
  images/CNX_Calc_Figure_12_07_006.jpg
3. To describe the surface defined by equation $z=r,$ is it useful to examine traces parallel to the *xy*-plane. For example, the trace in plane $z=1$ is circle $r=1,$ the trace in plane $z=3$ is circle $r=3,$ and so on. Each trace is a circle. As the value of $z$ increases, the radius of the circle also increases. The resulting surface is a cone (see the following figure).
  images/CNX_Calc_Figure_12_07_007.jpg

**Checkpoint 2.57.** Describe the surface with cylindrical equation $r=6.$

**Solution.** This surface is a cylinder with radius $6.$

![This figure is a right circular cylinder. It is upright with the z-axis through the center. It is on top of the x y plane.](images/CNX_Calc_Figure_12_07_008.jpg)

**Hint.** The $theta$ and $z$ components of points on the surface can take any value.

### Spherical Coordinates

In the Cartesian coordinate system, the location of a point in space is described using an ordered triple in which each coordinate represents a distance. In the cylindrical coordinate system, location of a point in space is described using two distances $(r\;\text{and}\;z)$ and an angle measure $(theta).$ In the spherical coordinate system, we again use an ordered triple to describe the location of a point in space. In this case, the triple describes one distance and two angles. Spherical coordinates make it simple to describe a sphere, just as cylindrical coordinates make it easy to describe a cylinder. Grid lines for spherical coordinates are based on angle measures, like those for polar coordinates.

> **Definition.** In the *spherical coordinate system*, a point $P$ in space (Figure 2.96) is represented by the ordered triple $(rho,theta,phi)$ where
> - $rho$ (the Greek letter rho) is the distance between $P$ and the origin $(rho\ne 0);$
> - $theta$ is the same angle used to describe the location in cylindrical coordinates;
> - $phi$ (the Greek letter phi) is the angle formed by the positive *z*-axis and line segment $\overset{-}{OP},$ where $O$ is the origin and $0\le phi\le pi.$

![The relationship among spherical, rectangular, and cylindrical coordinates.](images/CNX_Calc_Figure_12_07_009.jpg)

By convention, the origin is represented as $(0,0,0)$ in spherical coordinates.

> **Converting among Spherical, Cylindrical, and Rectangular Coordinates.** Rectangular coordinates $(x,y,z)$ and spherical coordinates $(rho,theta,phi)$ of a point are related as follows:
> $$\begin{matrix}x & = & rho\;\sin  \;phi\;\cos  \;theta &  &  & \text{These equations are used to convert from}\\y & = & rho\;\sin  \;phi\;\sin  \;theta &  &  & \text{spherical coordinates to rectangular}\\z & = & rho\;\cos  \;phi &  &  & \text{coordinates.}\\ & \text{and} &  &  &  & \\{rho}^{2} & = & {x}^{2}+{y}^{2}+{z}^{2} &  &  & \text{These equations are used to convert from}\\\tan  \;theta & = & \frac{y}{x} &  &  & \text{rectangular coordinates to spherical}\\phi & = & \arccos  (\frac{z}{\sqrt{{x}^{2}+{y}^{2}+{z}^{2}}}). &  &  & \text{coordinates.}\end{matrix}$$
> If a point has cylindrical coordinates $(r,theta,z),$ then these equations define the relationship between cylindrical and spherical coordinates.
> $$\begin{matrix}r & = & rho\;\sin  \;phi &  &  & \text{These equations are used to convert from}\\theta & = & theta &  &  & \text{spherical coordinates to cylindrical}\\z & = & rho\;\cos  \;phi &  &  & \text{coordinates.}\\ & \text{and} &  &  &  & \\rho & = & \sqrt{{r}^{2}+{z}^{2}} &  &  & \text{These equations are used to convert from}\\theta & = & theta &  &  & \text{cylindrical coordinates to spherical}\\phi & = & \arccos  (\frac{z}{\sqrt{{r}^{2}+{z}^{2}}}) &  &  & \text{coordinates.}\end{matrix}$$

The formulas to convert from spherical coordinates to rectangular coordinates may seem complex, but they are straightforward applications of trigonometry. Looking at Figure 2.97, it is easy to see that $r=rho\;\sin  \;phi.$ Then, looking at the triangle in the *xy*-plane with $r$ as its hypotenuse, we have $x=r\;\cos  \;theta=rho\;\sin  \;phi\;\cos  \;theta.$ The derivation of the formula for $y$ is similar. Figure 2.95 also shows that ${rho}^{2}={r}^{2}+{z}^{2}={x}^{2}+{y}^{2}+{z}^{2}$ and $z=rho\;\cos  \;phi.$ Solving this last equation for $phi$ and then substituting $rho=\sqrt{{r}^{2}+{z}^{2}}$ (from the first equation) yields $phi=\arccos  (\frac{z}{\sqrt{{r}^{2}+{z}^{2}}}).$ Also, note that, as before, we must be careful when using the formula $\tan  \;theta=\frac{y}{x}$ to choose the correct value of $theta.$

![The equations that convert from one system to another are derived from right-triangle relationships.](images/CNX_Calc_Figure_12_07_010.jpg)

As we did with cylindrical coordinates, let’s consider the surfaces that are generated when each of the coordinates is held constant. Let $c$ be a constant, and consider surfaces of the form $rho=c.$ Points on these surfaces are at a fixed distance from the origin and form a sphere. The coordinate $theta$ in the spherical coordinate system is the same as in the cylindrical coordinate system, so surfaces of the form $theta=c$ are half-planes, as before. Last, consider surfaces of the form $phi=c.$ The points on these surfaces are at a fixed angle from the *z*-axis and form a half-cone (Figure 2.98).

![In spherical coordinates, surfaces of the form $rho=c$ are spheres of radius $rho$ (a), surfaces of the form $theta=c$ are half-planes at an angle $theta$ from the *x*-axis (b), and surfaces of the form $varphi=c$ are half-cones at an angle $varphi$ from the *z*-axis (c).](images/CNX_Calc_Figure_12_07_019.jpg)

**Example 2.63.** *Converting from Spherical Coordinates.* Plot the point with spherical coordinates $(8,\frac{pi}{3},\frac{pi}{6})$ and express its location in both rectangular and cylindrical coordinates.

**Solution.** Use the equations in Section 2.7 to translate between spherical and cylindrical coordinates (Figure 2.99):

$$\begin{matrix}\\\\x=rho\;\sin  \;phi\;\cos  \;theta=8\;\sin  (\frac{pi}{6})\cos  (\frac{pi}{3})=8(\frac{1}{2})\frac{1}{2}=2\\y=rho\;\sin  \;phi\;\sin  \;theta=8\;\sin  (\frac{pi}{6})\sin  (\frac{pi}{3})=8(\frac{1}{2})\frac{\sqrt{3}}{2}=2\sqrt{3}\\z=rho\;\cos  \;phi=8\;\cos  (\frac{pi}{6})=8(\frac{\sqrt{3}}{2})=4\sqrt{3}.\end{matrix}$$

![The projection of the point in the *xy*-plane is $4$ units from the origin. The line from the origin to the point’s projection forms an angle of $pi\text{/}3$ with the positive *x*-axis. The point lies $4\sqrt{3}$ units above the *xy*-plane.](images/CNX_Calc_Figure_12_07_011.jpg)

The point with spherical coordinates $(8,\frac{pi}{3},\frac{pi}{6})$ has rectangular coordinates $(2,2\sqrt{3},4\sqrt{3}).$

Finding the values in cylindrical coordinates is equally straightforward:

$$\begin{matrix}\\r & = & rho\;\sin  \;phi=8\;\sin  \;\frac{pi}{6}=4\\theta & = & theta\\z & = & rho\;\cos  \;phi=8\;\cos  \;\frac{pi}{6}=4\sqrt{3}.\end{matrix}$$

Thus, cylindrical coordinates for the point are $(4,\frac{pi}{3},4\sqrt{3}).$

**Checkpoint 2.58.** Plot the point with spherical coordinates $(2,-\frac{5pi}{6},\frac{pi}{6})$ and describe its location in both rectangular and cylindrical coordinates.

**Solution.**

![This figure is of the 3-dimensional coordinate system. It has a point. There is a line segment from the origin to the point. The angle between this line segment and the z-axis is phi. There is a line segment in the x y-plane from the origin to the shadow of the point.The angle between the x-axis and rho is theta.](images/CNX_Calc_Figure_12_07_012.jpg)

Cartesian: $(-\frac{\sqrt{3}}{2},-\frac{1}{2},\sqrt{3}),$ cylindrical: $(1,-\frac{5pi}{6},\sqrt{3})$

**Hint.** Converting the coordinates first may help to find the location of the point in space more easily.

**Example 2.64.** *Converting from Rectangular Coordinates.* Convert the rectangular coordinates $(-1,1,\sqrt{6})$ to both spherical and cylindrical coordinates.

**Solution.** Start by converting from rectangular to spherical coordinates:

$$\begin{matrix}\begin{matrix}{rho}^{2} & = & {x}^{2}+{y}^{2}+{z}^{2}={(-1)}^{2}+{1}^{2}+{(\sqrt{6})}^{2}=8\\rho & = & 2\sqrt{2}\end{matrix} &  &  & \begin{matrix}\tan  \;theta & = & \frac{1}{-1}\\theta & = & \arctan  (-1)=\frac{3pi}{4}.\end{matrix}\end{matrix}$$

Because $(x,y)=(-1,1),$ then the correct choice for $theta$ is $\frac{3pi}{4}.$

There are actually two ways to identify $phi.$ We can use the equation $phi=\arccos  (\frac{z}{\sqrt{{x}^{2}+{y}^{2}+{z}^{2}}}).$ A more simple approach, however, is to use equation $z=rho\;\cos  \;phi.$ We know that $z=\sqrt{6}$ and $rho=2\sqrt{2},$ so

$$\sqrt{6}=2\sqrt{2}\;\cos  \;phi,\;\text{so}\;\cos  \;phi=\frac{\sqrt{6}}{2\sqrt{2}}=\frac{\sqrt{3}}{2}$$

and therefore $phi=\frac{pi}{6}.$ The spherical coordinates of the point are $(2\sqrt{2},\frac{3pi}{4},\frac{pi}{6}).$

To find the cylindrical coordinates for the point, we need only find $r\text{:}$

$$r=rho\;\sin  \;phi=2\sqrt{2}\;\sin  (\frac{pi}{6})=\sqrt{2}.$$

The cylindrical coordinates for the point are $(\sqrt{2},\frac{3pi}{4},\sqrt{6}).$

**Example 2.65.** *Identifying Surfaces in the Spherical Coordinate System.* Describe the surfaces with the given spherical equations.

1. $theta=\frac{pi}{3}$
2. $phi=\frac{5pi}{6}$
3. $rho=6$
4. $rho=\sin  \;theta\;\sin  \;phi$

**Solution.** 1. The variable $theta$ represents the measure of the same angle in both the cylindrical and spherical coordinate systems. Points with coordinates $(rho,\frac{pi}{3},phi)$ lie on the plane that forms angle $theta=\frac{pi}{3}$ with the positive *x*-axis. Because $rho>0,$ the surface described by equation $theta=\frac{pi}{3}$ is the half-plane shown in Figure 2.100.
  images/CNX_Calc_Figure_12_07_020.jpg
2. Equation $phi=\frac{5pi}{6}$ describes all points in the spherical coordinate system that lie on a line from the origin forming an angle measuring $\frac{5pi}{6}$ rad with the positive *z*-axis. These points form a half-cone (Figure 2.101). Because there is only one value for $phi$ that is measured from the positive *z*-axis, we do not get the full cone (with two pieces).
  images/CNX_Calc_Figure_12_07_014.jpg
  To find the equation in rectangular coordinates, use equation $phi=\arccos  (\frac{z}{\sqrt{{x}^{2}+{y}^{2}+{z}^{2}}}).$
  $$\begin{matrix}\frac{5pi}{6} & = & \arccos  (\frac{z}{\sqrt{{x}^{2}+{y}^{2}+{z}^{2}}})\\\cos  \;\frac{5pi}{6} & = & \frac{z}{\sqrt{{x}^{2}+{y}^{2}+{z}^{2}}}\\-\frac{\sqrt{3}}{2} & = & \frac{z}{\sqrt{{x}^{2}+{y}^{2}+{z}^{2}}}\\\frac{3}{4} & = & \frac{{z}^{2}}{{x}^{2}+{y}^{2}+{z}^{2}}\\\frac{3{x}^{2}}{4}+\frac{3{y}^{2}}{4}+\frac{3{z}^{2}}{4} & = & {z}^{2}\\\frac{3{x}^{2}}{4}+\frac{3{y}^{2}}{4}-\frac{{z}^{2}}{4} & = & 0.\end{matrix}$$
  This is the equation of a cone centered on the *z*-axis.
3. Equation $rho=6$ describes the set of all points $6$ units away from the origin—a sphere with radius $6$ (Figure 2.102).
  images/CNX_Calc_Figure_12_07_015.jpg
4. To identify this surface, convert the equation from spherical to rectangular coordinates, using equations $y=rho\;\sin  \;phi\;\sin  \;theta$ and ${rho}^{2}={x}^{2}+{y}^{2}+{z}^{2}\text{:}$
  $$\begin{matrix}rho & = & \sin  \;theta\;\sin  \;phi &  &  & \\{rho}^{2} & = & rho\;\sin  \;theta\;\sin  \;phi &  &  & \text{Multiply both sides of the equation by}\;rho.\\{x}^{2}+{y}^{2}+{z}^{2} & = & y &  &  & \text{Substitute rectangular variables using the equations above.}\\{x}^{2}+{y}^{2}-y+{z}^{2} & = & 0 &  &  & \text{Subtract}\;y\;\text{from both sides of the equation.}\\{x}^{2}+{y}^{2}-y+\frac{1}{4}+{z}^{2} & = & \frac{1}{4} &  &  & \text{Complete the square.}\\{x}^{2}+{(y-\frac{1}{2})}^{2}+{z}^{2} & = & \frac{1}{4}. &  &  & \text{Rewrite the middle terms as a perfect square.}\end{matrix}$$
  The equation describes a sphere centered at point $(0,\frac{1}{2},0)$ with radius $\frac{1}{2}.$

**Checkpoint 2.59.** Describe the surfaces defined by the following equations.

1. $rho=13$
2. $theta=\frac{2pi}{3}$
3. $phi=\frac{pi}{4}$

**Solution.** a. This is the set of all points $13$ units from the origin. This set forms a sphere with radius $13.$ b. This set of points forms a half plane. The angle between the half plane and the positive *x*-axis is $theta=\frac{2pi}{3}.$ c. Let $P$ be a point on this surface. The position vector of this point forms an angle of $phi=\frac{pi}{4}$ with the positive *z*-axis, which means that points closer to the origin are closer to the axis. These points form a half-cone.

**Hint.** Think about what each component represents and what it means to hold that component constant.

Spherical coordinates are useful in analyzing systems that have some degree of symmetry about a point, such as the volume of the space inside a domed stadium or wind speeds in a planet’s atmosphere. A sphere that has Cartesian equation ${x}^{2}+{y}^{2}+{z}^{2}={c}^{2}$ has the simple equation $rho=c$ in spherical coordinates.

In geography, latitude and longitude are used to describe locations on Earth’s surface, as shown in Figure 2.103. Although the shape of Earth is not a perfect sphere, we use spherical coordinates to communicate the locations of points on Earth. Let’s assume Earth has the shape of a sphere with radius $4000$ mi. We express angle measures in degrees rather than radians because latitude and longitude are measured in degrees.

![In the latitude–longitude system, angles describe the location of a point on Earth relative to the equator and the prime meridian.](images/CNX_Calc_Figure_12_07_016.jpg)

Let the center of Earth be the center of the sphere, with the ray from the center through the North Pole representing the positive *z*-axis. The prime meridian represents the trace of the surface as it intersects the *xz*-plane. The equator is the trace of the sphere intersecting the *xy*-plane.

**Example 2.66.** *Converting Latitude and Longitude to Spherical Coordinates.* The latitude of Columbus, Ohio, is $40^\circ$ N and the longitude is $83^\circ$ W, which means that Columbus is $40^\circ$ north of the equator. Imagine a ray from the center of Earth through Columbus and a ray from the center of Earth through the equator directly south of Columbus. The measure of the angle formed by the rays is $40^\circ .$ In the same way, measuring from the prime meridian, Columbus lies $83^\circ$ to the west. Express the location of Columbus in spherical coordinates.

**Solution.** The radius of Earth is $4000$ mi, so $rho=4000.$ The intersection of the prime meridian and the equator lies on the positive *x*-axis. Movement to the west is then described with negative angle measures, which shows that $theta=-83^\circ ,$ Because Columbus lies $40^\circ$ north of the equator, it lies $50^\circ$ south of the North Pole, so $phi=50^\circ .$ In spherical coordinates, Columbus lies at point $(4000,-83^\circ ,50^\circ ).$

**Checkpoint 2.60.** Sydney, Australia is at $34^\circ \text{S}$ and $151^\circ \text{E}.$ Express Sydney’s location in spherical coordinates.

**Solution.** $(4000,151^\circ ,124^\circ )$

**Hint.** Because Sydney lies south of the equator, we need to add $90^\circ$ to find the angle measured from the positive *z*-axis.

Cylindrical and spherical coordinates give us the flexibility to select a coordinate system appropriate to the problem at hand. A thoughtful choice of coordinate system can make a problem much easier to solve, whereas a poor choice can lead to unnecessarily complex calculations. In the following example, we examine several different problems and discuss how to select the best coordinate system for each one.

**Example 2.67.** *Choosing the Best Coordinate System.* In each of the following situations, we determine which coordinate system is most appropriate and describe how we would orient the coordinate axes. There could be more than one right answer for how the axes should be oriented, but we select an orientation that makes sense in the context of the problem. *Note*: There is not enough information to set up or solve these problems; we simply select the coordinate system (Figure 2.104).

1. Find the center of gravity of a bowling ball.
2. Determine the velocity of a submarine subjected to an ocean current.
3. Calculate the pressure in a conical water tank.
4. Find the volume of oil flowing through a pipeline.
5. Determine the amount of leather required to make a football.
  images/CNX_Calc_Figure_12_07_021.jpg

**Solution.** 1. Clearly, a bowling ball is a sphere, so spherical coordinates would probably work best here. The origin should be located at the physical center of the ball. There is no obvious choice for how the *x*-, *y*- and *z*-axes should be oriented. Bowling balls normally have a weight block in the center. One possible choice is to align the *z*-axis with the axis of symmetry of the weight block.
2. A submarine generally moves in a straight line. There is no rotational or spherical symmetry that applies in this situation, so rectangular coordinates are a good choice. The *z*-axis should probably point upward. The *x*- and *y*-axes could be aligned to point east and north, respectively. The origin should be some convenient physical location, such as the starting position of the submarine or the location of a particular port.
3. A cone has several kinds of symmetry. In cylindrical coordinates, a cone can be represented by equation $z=kr,$ where $k$ is a constant. In spherical coordinates, we have seen that surfaces of the form $phi=c$ are half-cones. Last, in rectangular coordinates, elliptic cones are quadric surfaces and can be represented by equations of the form ${z}^{2}=\frac{{x}^{2}}{{a}^{2}}+\frac{{y}^{2}}{{b}^{2}}.$ In this case, we could choose any of the three. However, the equation for the surface is more complicated in rectangular coordinates than in the other two systems, so we might want to avoid that choice. In addition, we are talking about a water tank, and the depth of the water might come into play at some point in our calculations, so it might be nice to have a component that represents height and depth directly. Based on this reasoning, cylindrical coordinates might be the best choice. Choose the *z*-axis to align with the axis of the cone. The orientation of the other two axes is arbitrary. The origin should be the bottom point of the cone.
4. A pipeline is a cylinder, so cylindrical coordinates would be best the best choice. In this case, however, we would likely choose to orient our *z*-axis with the center axis of the pipeline. The *x*-axis could be chosen to point straight downward or to some other logical direction. The origin should be chosen based on the problem statement. Note that this puts the *z*-axis in a horizontal orientation, which is a little different from what we usually do. It may make sense to choose an unusual orientation for the axes if it makes sense for the problem.
5. A football has rotational symmetry about a central axis, so cylindrical coordinates would work best. The *z*-axis should align with the axis of the ball. The origin could be the center of the ball or perhaps one of the ends. The position of the *x*-axis is arbitrary.

**Checkpoint 2.61.** Which coordinate system is most appropriate for creating a star map, as viewed from Earth (see the following figure)?

![This figure is a circle with a star chart in the middle.](images/CNX_Calc_Figure_12_07_022.jpg)

How should we orient the coordinate axes?

**Solution.** Spherical coordinates with the origin located at the center of the earth, the *z*-axis aligned with the North Pole, and the *x*-axis aligned with the prime meridian

**Hint.** What kinds of symmetry are present in this situation?

### Key Concepts

- In the cylindrical coordinate system, a point in space is represented by the ordered triple $(r,theta,z),$ where $(r,theta)$ represents the polar coordinates of the point’s projection in the *xy*-plane and $z$ represents the point’s projection onto the *z*-axis.
- To convert a point from cylindrical coordinates to Cartesian coordinates, use equations $x=r\;\cos  \;theta,$ $y=r\;\sin  \;theta,$ and $z=z.$
- To convert a point from Cartesian coordinates to cylindrical coordinates, use equations ${r}^{2}={x}^{2}+{y}^{2},$ $\tan  \;theta=\frac{y}{x},$ and $z=z.$
- In the spherical coordinate system, a point $P$ in space is represented by the ordered triple $(rho,theta,phi),$ where $rho$ is the distance between $P$ and the origin $(rho\ne 0),$ $theta$ is the same angle used to describe the location in cylindrical coordinates, and $phi$ is the angle formed by the positive *z*-axis and line segment $\overset{-}{OP},$ where $O$ is the origin and $0\le phi\le pi.$
- To convert a point from spherical coordinates to Cartesian coordinates, use equations $x=rho\;\sin  \;phi\;\cos  \;theta,$ $y=rho\;\sin  \;phi\;\sin  \;theta,$ and $z=rho\;\cos  \;phi.$
- To convert a point from Cartesian coordinates to spherical coordinates, use equations ${rho}^{2}={x}^{2}+{y}^{2}+{z}^{2},$ $\tan  \;theta=\frac{y}{x},$ and $phi=\arccos  (\frac{z}{\sqrt{{x}^{2}+{y}^{2}+{z}^{2}}}).$
- To convert a point from spherical coordinates to cylindrical coordinates, use equations $r=rho\;\sin  \;phi,$ $theta=theta,$ and $z=rho\;\cos  \;phi.$
- To convert a point from cylindrical coordinates to spherical coordinates, use equations $rho=\sqrt{{r}^{2}+{z}^{2}},$ $theta=theta,$ and $phi=\arccos  (\frac{z}{\sqrt{{r}^{2}+{z}^{2}}}).$

### Exercises

Use the following figure as an aid in identifying the relationship between the rectangular, cylindrical, and spherical coordinate systems.

![This figure is the first octant of the 3-dimensional coordinate system. There is a line segment from the origin upwards. It is labeled “rho.” The angle between this line segment and the z-axis is labeled “phi.” There is also a broken line from the origin to the shadow of the point. This line segment is in the x y-plane and is labeled “r.” The angle between r and the x-axis is labeled “theta.”](images/CNX_Calc_Figure_12_07_201.jpg)

For the following exercises, the cylindrical coordinates $(r,theta,z)$ of a point are given. Find the rectangular coordinates $(x,y,z)$ of the point.

**1.** $(4,\frac{pi}{6},3)$

**Solution.** $(2\sqrt{3},2,3)$

**2.** $(3,\frac{pi}{3},5)$

**3.** $(4,\frac{7pi}{6},3)$

**Solution.** $(-2\sqrt{3},-2,3)$

**4.** $(2,pi,-4)$

For the following exercises, the rectangular coordinates $(x,y,z)$ of a point are given. Find the cylindrical coordinates $(r,theta,z)$ of the point.

**5.** $(1,\sqrt{3},2)$

**Solution.** $(2,\frac{pi}{3},2)$

**6.** $(1,1,5)$

**7.** $(3,-3,7)$

**Solution.** $(3\sqrt{2},-\frac{pi}{4},7)$

**8.** $(-2\sqrt{2},2\sqrt{2},4)$

For the following exercises, the equation of a surface in cylindrical coordinates is given.

Find an equation of the surface in rectangular coordinates. Identify and graph the surface.

**9.** **[T]** $r=4$

**Solution.** A cylinder of equation ${x}^{2}+{y}^{2}=16,$ with its center at the origin and rulings parallel to the *z*-axis,

![This figure is a right circular cylinder, vertical. It is inside of a box. The edges of the box represent the x, y, and z axes.](images/CNX_Calc_Figure_12_07_221.jpg)

**10.** **[T]** $z={r}^{2}{\cos  }^{2}theta$

**11.** **[T]** ${r}^{2}\cos  (2theta)+{z}^{2}+1=0$

**Solution.** Hyperboloid of two sheets of equation $-{x}^{2}+{y}^{2}-{z}^{2}=1,$ with the *y*-axis as the axis of symmetry,

![This figure is a elliptic cone surface that is horizontal. It is inside of a box. The edges of the box represent the x, y, and z axes.](images/CNX_Calc_Figure_12_07_223.jpg)

**12.** **[T]** $r=3\;\sin  \;theta$

**13.** **[T]** $r=2\;\cos  \;theta$

**Solution.** Cylinder of equation ${x}^{2}-2x+{y}^{2}=0,$ with a center at $(1,0,0)$ and radius $1,$ with rulings parallel to the *z*-axis,

![This figure is a right circular cylinder, vertical. It is inside of a box. The edges of the box represent the x, y, and z axes.](images/CNX_Calc_Figure_12_07_225.jpg)

**14.** **[T]** ${r}^{2}+{z}^{2}=5$

**15.** **[T]** $r=2\;\sec  \;theta$

**Solution.** Plane of equation $x=2,$

![This figure is a vertical parallelogram where x = 2 and parallel to the y z-plane. It is inside of a box. The edges of the box represent the x, y, and z axes.](images/CNX_Calc_Figure_12_07_227.jpg)

**16.** **[T]** $r=3\;\csc  \;theta$

For the following exercises, the equation of a surface in rectangular coordinates is given. Find an equation of the surface in cylindrical coordinates.

**17.** $z=3$

**Solution.** $z=3$

**18.** $x=6$

**19.** ${x}^{2}+{y}^{2}+{z}^{2}=9$

**Solution.** ${r}^{2}+{z}^{2}=9$

**20.** $y=2{x}^{2}$

**21.** ${x}^{2}+{y}^{2}-16x=0$

**Solution.** $r=16\;\cos  \;theta,r=0$

**22.** ${x}^{2}+{y}^{2}-3\sqrt{{x}^{2}+{y}^{2}}+2=0$

For the following exercises, the spherical coordinates $(rho,theta,phi)$ of a point are given. Find the rectangular coordinates $(x,y,z)$ of the point.

**23.** $(3,0,pi)$

**Solution.** $(0,0,-3)$

**24.** $(1,\frac{pi}{6},\frac{pi}{6})$

**25.** $(12,-\frac{pi}{4},\frac{pi}{4})$

**Solution.** $(6,-6,6\sqrt{2})$

**26.** $(3,\frac{pi}{4},\frac{pi}{6})$

For the following exercises, the rectangular coordinates $(x,y,z)$ of a point are given. Find the spherical coordinates $(rho,theta,phi)$ of the point. Express the measure of the angles in degrees rounded to the nearest integer.

**27.** $(4,0,0)$

**Solution.** $(4,0,90^\circ )$

**28.** $(-1,2,1)$

**29.** $(0,3,0)$

**Solution.** $(3,90^\circ ,90^\circ )$

**30.** $(-2,2\sqrt{3},4)$

For the following exercises, the equation of a surface in spherical coordinates is given. Find an equation of the surface in rectangular coordinates. Identify and graph the surface.

**31.** **[T]** $rho=3$

**Solution.** Sphere of equation ${x}^{2}+{y}^{2}+{z}^{2}=9$ centered at the origin with radius $3,$

![This figure is a sphere. It is inside of a box. The edges of the box represent the x, y, and z axes.](images/CNX_Calc_Figure_12_07_229.jpg)

**32.** **[T]** $phi=\frac{pi}{3}$

**33.** **[T]** $rho=2\;\cos  \;phi$

**Solution.** Sphere of equation ${x}^{2}+{y}^{2}+{(z-1)}^{2}=1$ centered at $(0,0,1)$ with radius $1,$

![This figure is a sphere of radius 1 centered in a box. The center of the sphere is the point (0, 0, 1).](images/CNX_Calc_Figure_12_07_031.jpg)

**34.** **[T]** $rho=4\;\csc  \;phi$

**35.** **[T]** $phi=\frac{pi}{2}$

**Solution.** The *xy*-plane of equation $z=0,$

![This figure is a parallelogram representing a plane. It is parallel to the x y-plane at z = 0. It is inside of a box. The edges of the box represent the x, y, and z axes.](images/CNX_Calc_Figure_12_07_233.jpg)

**36.** **[T]** $rho=6\;\csc  \;phi\;\sec  \;theta$

For the following exercises, the equation of a surface in rectangular coordinates is given. Find an equation of the surface in spherical coordinates. Identify the surface.

**37.** ${x}^{2}+{y}^{2}-3{z}^{2}=0,$ $z\ne 0$

**Solution.** $phi=\frac{pi}{3}$ or $phi=\frac{2pi}{3};$ Elliptic cone

**38.** ${x}^{2}+{y}^{2}+{z}^{2}-4z=0$

**39.** $z=6$

**Solution.** $rho\;\cos  \;phi=6;$ Plane at $z=6$

**40.** ${x}^{2}+{y}^{2}=9$

For the following exercises, the cylindrical coordinates of a point are given. Find its associated spherical coordinates, with the measure of the angle $phi$ in radians rounded to four decimal places.

**41.** **[T]** $(1,\frac{pi}{4},3)$

**Solution.** $(\sqrt{10},\frac{pi}{4},0.3218)$

**42.** **[T]** $(5,pi,12)$

**43.** $(3,\frac{pi}{2},3)$

**Solution.** $(3\sqrt{2},\frac{pi}{2},\frac{pi}{4})$

**44.** $(3,-\frac{pi}{6},3)$

For the following exercises, the spherical coordinates of a point are given. Find its associated cylindrical coordinates.

**45.** $(2,-\frac{pi}{4},\frac{pi}{2})$

**Solution.** $(2,-\frac{pi}{4},0)$

**46.** $(4,\frac{pi}{4},\frac{pi}{6})$

**47.** $(8,\frac{pi}{3},\frac{pi}{2})$

**Solution.** $(8,\frac{pi}{3},0)$

**48.** $(9,-\frac{pi}{6},\frac{pi}{3})$

For the following exercises, find the most suitable system of coordinates to describe the solids.

**49.** The solid situated in the first octant with a vertex at the origin and enclosed by a cube of edge length $a,$ where $a>0$

**Solution.** Cartesian system, $\{(x,y,z)|0\le x\le a,0\le y\le a,0\le z\le a\}$

**50.** A spherical shell determined by the region between two concentric spheres centered at the origin, of radii of $a$ and $b,$ respectively, where $b>a>0$

**51.** A solid inside sphere ${x}^{2}+{y}^{2}+{z}^{2}=9$ and outside cylinder ${(x-\frac{3}{2})}^{2}+{y}^{2}=\frac{9}{4}$

**Solution.** Cylindrical system, $\{\begin{matrix}(r,theta,z)|{r}^{2}+{z}^{2}\le 9,r\ge 0,\frac{pi}{2}\le theta\le \frac{3pi}{2}\\,(r\ge 3\cos theta,-\frac{pi}{2}\le theta\le \frac{pi}{2})\end{matrix}\}$

**52.** A cylindrical shell of height $10$ determined by the region between two cylinders with the same center, parallel rulings, and radii of $2$ and $5,$ respectively

**53.** **[T]** Use a CAS to graph the region between elliptic paraboloid $z={x}^{2}+{y}^{2}$ and cone ${x}^{2}+{y}^{2}-{z}^{2}=0.$  Then describe the region in cylindrical coordinates.

**Solution.** The region is described by the set of points $\{(r,theta,z)|0\le r\le 1,0\le theta\le 2pi,{r}^{2}\le z\le r\}.$

![This figure is a paraboloid, vertical. It is inside of a box. The edges of the box represent the x, y, and z axes.](images/CNX_Calc_Figure_12_07_235.jpg)

**54.** **[T]** Use a CAS to graph in spherical coordinates the “ice cream-cone region” situated above the *xy*-plane between sphere ${x}^{2}+{y}^{2}+{z}^{2}=4$ and elliptical cone ${x}^{2}+{y}^{2}-{z}^{2}=0.$

**55.** Washington, DC, is located at $39^\circ$ N and $77^\circ$ W (see the following figure). Assume the radius of Earth is $4000$ mi. Express the location of Washington, DC, in spherical coordinates.

![This figure is an image of a globe. On the globe there is a point labeled where Washington, DC is located. It is labeled with 39 degrees north latitude and 77 degrees west longitude.](images/CNX_Calc_Figure_12_07_237.jpg)

**Solution.** $(4000,-77^\circ ,51^\circ )$

**56.** San Francisco is located at $37.78^\circ \text{N}$ and $122.42^\circ \text{W}.$ Assume the radius of Earth is $4000$ mi. Express the location of San Francisco in spherical coordinates.

**57.** Find the latitude and longitude of Rio de Janeiro if its spherical coordinates are $(4000,-43.17^\circ ,102.91^\circ ).$

**Solution.** $43.17^\circ \text{W},$ $22.91^\circ \text{S}$

**58.** Find the latitude and longitude of Berlin if its spherical coordinates are $(4000,13.38^\circ ,37.48^\circ ).$

**59.** **[T]** Consider the torus of equation ${({x}^{2}+{y}^{2}+{z}^{2}+{R}^{2}-{r}^{2})}^{2}=4{R}^{2}({x}^{2}+{y}^{2}),$ where $R\ge r>0.$

1. Write the equation of the torus in spherical coordinates.
2. If $R=r,$ the surface is called a *horn torus*. Show that the equation of a horn torus in spherical coordinates is $rho=2R\;\sin  \;phi.$
3. Use a CAS to graph the horn torus with $R=r=2$ in spherical coordinates.

**Solution.** a. ${rho}^{2}=0,$ $rho+{R}^{2}-{r}^{2}-2R\;\sin  \;phi=0;$ 
c.

![This figure is a torus. It is inside of a box. The edges of the box represent the x, y, and z axes.](images/CNX_Calc_Figure_12_07_238.jpg)

**60.** **[T]** The “bumpy sphere” with an equation in spherical coordinates is $rho=a+b\;\cos  (mtheta)\sin  (nphi),$ with $theta\in [0,2pi]$ and $phi\in [0,pi],$ where $a$ and $b$ are positive numbers and $m$ and $n$ are positive integers, may be used in applied mathematics to model tumor growth.

1. Show that the “bumpy sphere” is contained inside a sphere of equation $rho=a+b.$ Find the values of $theta$ and $phi$ at which the two surfaces intersect.
2. Use a CAS to graph the surface for $a=14,$ $b=2,$ $m=4,$ and $n=6$ along with sphere $rho=a+b.$
3. Find an equation of the intersection curve of the surface at b. with the cone $phi=\frac{pi}{12}.$ Graph the intersection curve in the plane of intersection.

### Chapter Review Exercises

For the following exercises, determine whether the statement is *true or false*. Justify the answer with a proof or a counterexample.

**1.** For vectors $\mathbf{\text{a}}$ and $\mathbf{\text{b}}$ and any given scalar $c,$ $c(\mathbf{\text{a}}\cdot  \mathbf{\text{b}})=(c\mathbf{\text{a}})\cdot  \mathbf{\text{b}}.$

**Solution.** True

**2.** For vectors $\mathbf{\text{a}}$ and $\mathbf{\text{b}}$ and any given scalar $c,$ $c(\mathbf{\text{a}}\;\times \;\mathbf{\text{b}})=(c\mathbf{\text{a}})\;\times \;\mathbf{\text{b}}.$

**3.** The symmetric equation for the line of intersection between two planes $x+y+z=2$ and $x+2y-4z=5$ is given by $-\frac{x-1}{6}=\frac{y-1}{5}=z.$

**Solution.** False

**4.** If $\mathbf{\text{a}}\cdot  \mathbf{\text{b}}=0,$ then $\mathbf{\text{a}}$ is perpendicular to $\mathbf{\text{b}}.$

For the following exercises, use the given vectors to find the quantities.

**5.** $\mathbf{\text{a}}=9\mathbf{\text{i}}-2\mathbf{\text{j}},\mathbf{\text{b}}=-3\mathbf{\text{i}}+\mathbf{\text{j}}$

1. $3\mathbf{\text{a}}+\mathbf{\text{b}}$
2. $\| \mathbf{\text{a}}\|$
3. $\mathbf{\text{a}}\;\times \;\| \mathbf{\text{b}}\;\times \;\mathbf{\text{c}}\|$
4. $\mathbf{\text{b}}\;\cdot  \;\mathbf{\text{a}}$

**Solution.** a. $\langle 24,-5\rangle ;$ b. $\sqrt{85};$ c. Can’t cross a vector with a scalar; d. $-29$

**6.** $\mathbf{\text{a}}=2\mathbf{\text{i}}+\mathbf{\text{j}}-9\mathbf{\text{k}},\mathbf{\text{b}}=-\mathbf{\text{i}}+2\mathbf{\text{k}},\mathbf{\text{c}}=4\mathbf{\text{i}}-2\mathbf{\text{j}}+\mathbf{\text{k}}$

1. $2\mathbf{\text{a}}-\mathbf{\text{b}}$
2. $\mathbf{\text{b}}\;\times \;\mathbf{\text{c}}$
3. $\mathbf{\text{b}}\;\times \;\| \mathbf{\text{b}}\;\times \;\mathbf{\text{c}}\|$
4. $\mathbf{\text{c}}\;\times \;\| \mathbf{\text{b}}\;\times \;\mathbf{\text{a}}\|$
5. ${\operatorname{proj}  }_{\mathbf{\text{a}}}\mathbf{\text{b}}$

**7.** Find the values of $a$ such that vectors $\langle 2,4,a\rangle$ and $\langle 0,-1,a\rangle$ are orthogonal.

**Solution.** $a=\pm 2$

For the following exercises, find the unit vectors.

**8.** Find the unit vector that has the same direction as vector $\mathbf{\text{v}}$ that begins at $(0,-3)$ and ends at $(4,10).$

**9.** Find the unit vector that has the same direction as vector $\mathbf{\text{v}}$ that begins at $(1,4,10)$ and ends at $(3,0,4).$

**Solution.** $\langle \frac{1}{\sqrt{14}},-\frac{2}{\sqrt{14}},-\frac{3}{\sqrt{14}}\rangle$

For the following exercises, find the area or volume of the given shapes.

**10.** The parallelogram spanned by vectors $\mathbf{\text{a}}=\langle 1,13\rangle \;\text{and}\;\mathbf{\text{b}}=\langle 3,21\rangle$

**11.** The parallelepiped formed by $\mathbf{\text{a}}=\langle 1,4,1\rangle \;\text{and}\;\mathbf{\text{b}}=\langle 3,6,2\rangle ,$ and $\mathbf{\text{c}}=\langle -2,1,-5\rangle$

**Solution.** $27$

For the following exercises, find the vector and parametric equations of the line with the given properties.

**12.** The line that passes through point $(2,-3,7)$ that is parallel to vector $\langle 1,3,-2\rangle$

**13.** The line that passes through points $(1,3,5)$ and $(-2,6,-3)$

**Solution.** $x=1-3t,y=3+3t,z=5-8t,\mathbf{\text{r}}(t)=(1-3t)\mathbf{\text{i}}+3(1+t)\mathbf{\text{j}}+(5-8t)\mathbf{\text{k}}$

For the following exercises, find an equation of the plane with the given properties.

**14.** The plane that passes through point $(4,7,-1)$ and has normal vector $\mathbf{\text{n}}=\langle 3,4,2\rangle$

**15.** The plane that passes through points $(0,1,5),(2,-1,6),\;\text{and}\;(3,2,5).$

**Solution.** $-x+3y+8z=43$

For the following exercises, find the traces for the surfaces in planes $x=k,y=k,\;\text{and}\;z=k.$ Then, describe and draw the surfaces.

**16.** $9{x}^{2}+4{y}^{2}-16y+36{z}^{2}=20$

**17.** ${x}^{2}={y}^{2}+{z}^{2}$

**Solution.** $x=k$ trace: ${k}^{2}={y}^{2}+{z}^{2}$ is a circle, $y=k$ trace: ${x}^{2}-{z}^{2}={k}^{2}$ is a hyperbola (or a pair of lines if $k=0),$ $z=k$ trace: ${x}^{2}-{y}^{2}={k}^{2}$ is a hyperbola (or a pair of lines if $k=0).$ The surface is a cone.

![This figure is an elliptical cone on its side. It is inside of a box. The edges of the box represent the x, y, and z axes.](images/CNX_Calc_Figure_12_07_218.jpg)

For the following exercises, write the given equation in cylindrical coordinates and spherical coordinates.

**18.** ${x}^{2}+{y}^{2}+{z}^{2}=144$

**19.** $z={x}^{2}+{y}^{2}-1$

**Solution.** Cylindrical: $z={r}^{2}-1,$ spherical: $\cos  \;phi=rho\;{\sin  }^{2}phi-\frac{1}{rho}$

For the following exercises, convert the given equations from cylindrical or spherical coordinates to rectangular coordinates. Identify the given surface.

**20.** ${rho}^{2}({\sin  }^{2}(phi)-{\cos  }^{2}(phi))=1$

**21.** ${r}^{2}-2r\;\cos  (theta)+{z}^{2}=1$

**Solution.** ${x}^{2}-2x+{y}^{2}+{z}^{2}=1,$ sphere

For the following exercises, consider a small boat crossing a river.

**22.** If the boat velocity is $5$ km/h due north in still water and the water has a current of $2$ km/h due west (see the following figure), what is the velocity of the boat relative to shore? What is the angle $theta$ that the boat is actually traveling?

![This figure is an image of overtop of a boat. There is a line segment from the front of the boat. It is labeled “5 k m/h r.” This line segment has another line segment perpendicular. It is labeled “2 k m/h r.” There is another line segment making a right triangle with the other two. The angle between the line segments from the boat is theta.](images/CNX_Calc_Figure_12_07_219.jpg)

**23.** When the boat reaches the shore, two ropes are thrown to people to help pull the boat ashore. One rope is at an angle of $25^\circ$ and the other is at $35^\circ .$ If the boat must be pulled straight and at a force of $500\text{N},$ find the magnitude of force for each rope (see the following figure).

![This figure is overtop of a boat. From the front of the boat is a horizontal vector. It is labeled “500 N.” There are two other line segments from the boat. The first one forms an angle with the horizontal vector of 35 degrees above the vector. The second line segment forms an angle of 25 degrees below the vector.](images/CNX_Calc_Figure_12_07_220.jpg)

**Solution.** 331 N, and 244 N

**24.** An airplane is flying in the direction of 52° east of north with a speed of 450 mph. A strong wind has a bearing 33° east of north with a speed of 50 mph. What is the resultant ground speed and bearing of the airplane?

**25.** Calculate the work done by moving a particle from position $(1,2,0)$ to $(8,4,5)$ along a straight line with a force $\mathbf{\text{F}}=2\mathbf{\text{i}}+3\mathbf{\text{j}}-\mathbf{\text{k}}.$

**Solution.** $15\;\text{J}$

The following problems consider your unsuccessful attempt to take the tire off your car using a wrench to loosen the bolts. Assume the wrench is $0.3$ m long and you are able to apply a 200-N force.

**26.** Because your tire is flat, you are only able to apply your force at a $60^\circ$ angle. What is the torque at the center of the bolt? Assume this force is not enough to loosen the bolt.

**27.** Someone lends you a tire jack and you are now able to apply a 200-N force at an $80^\circ$ angle. Is your resulting torque going to be more or less? What is the new resulting torque at the center of the bolt? Assume this force is not enough to loosen the bolt.

**Solution.** More, $59.09$ J

### Key Terms

- **cylindrical coordinate system** — a way to describe a location in space with an ordered triple $(r,theta,z),$ where $(r,theta)$ represents the polar coordinates of the point’s projection in the *xy*-plane, and $z$ represents the point’s projection onto the *z*-axis
- **spherical coordinate system** — a way to describe a location in space with an ordered triple $(rho,theta,phi),$ where $rho$ is the distance between $P$ and the origin $(rho\ne 0),$ $theta$ is the same angle used to describe the location in cylindrical coordinates, and $phi$ is the angle formed by the positive *z*-axis and line segment $\overset{-}{OP},$ where $O$ is the origin and $0\le phi\le pi$

