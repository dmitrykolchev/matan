# Chapter 6. Vector Calculus

## 6.0. Introduction


![Hurricanes form from rotating winds driven by warm temperatures over the ocean. Meteorologists forecast the motion of hurricanes by studying the rotating vector fields of their wind velocity. Shown is Cyclone Catarina in the South Atlantic Ocean in 2004, as seen from the International Space Station. (credit: modification of work by NASA)](images/CNX_Calc_Figure_16_00_001.jpg)

Hurricanes are huge storms that can produce tremendous amounts of damage to life and property, especially when they reach land. Predicting where and when they will strike and how strong the winds will be is of great importance for preparing for protection or evacuation. Scientists rely on studies of rotational vector fields for their forecasts (see [Section 6.1](chapter_06.md#61-vector-fields)).

In this chapter, we learn to model new kinds of integrals over fields such as magnetic fields, gravitational fields, or velocity fields. We also learn how to calculate the work done on a charged particle traveling through a magnetic field, the work done on a particle with mass traveling through a gravitational field, and the volume per unit time of water flowing through a net dropped in a river.

All these applications are based on the concept of a vector field, which we explore in this chapter. Vector fields have many applications because they can be used to model real fields such as electromagnetic or gravitational fields. A deep understanding of physics or engineering is impossible without an understanding of vector fields. Furthermore, vector fields have mathematical properties that are worthy of study in their own right. In particular, vector fields can be used to develop several higher-dimensional versions of the Fundamental Theorem of Calculus.


## 6.1. Vector Fields


**Learning Objectives.**

- Recognize a vector field in a plane or in space.
- Sketch a vector field from a given equation.
- Identify a conservative field and its associated potential function.

Vector fields are an important tool for describing many physical concepts, such as gravitation and electromagnetism, which affect the behavior of objects over a large region of a plane or of space. They are also useful for dealing with large-scale behavior such as atmospheric storms or deep-sea ocean currents. In this section, we examine the basic definitions and graphs of vector fields so we can study them in more detail in the rest of this chapter.

### Examples of Vector Fields

How can we model the gravitational force exerted by multiple astronomical objects? How can we model the velocity of water particles on the surface of a river? Figure 6.1 gives visual representations of such phenomena.

Figure 6.1(a) shows a gravitational field exerted by two astronomical objects, such as a star and a planet or a planet and a moon. At any point in the figure, the vector associated with a point gives the net gravitational force exerted by the two objects on an object of unit mass. The vectors of largest magnitude in the figure are the vectors closest to the larger object. The larger object has greater mass, so it exerts a gravitational force of greater magnitude than the smaller object.

Figure 6.1(b) shows the velocity of a river at points on its surface. The vector associated with a given point on the river’s surface gives the velocity of the water at that point. Since the vectors to the left of the figure are small in magnitude, the water is flowing slowly on that part of the surface. As the water moves from left to right, it encounters some rapids around a rock. The speed of the water increases, and a whirlpool occurs in part of the rapids.

![(a) The gravitational field exerted by two astronomical bodies on a small object. (b) The vector velocity field of water on the surface of a river shows the varied speeds of water. Red indicates that the magnitude of the vector is greater, so the water flows more quickly; blue indicates a lesser magnitude and a slower speed of water flow.](images/CNX_Calc_Figure_16_01_016.jpg)

Each figure illustrates an example of a vector field. Intuitively, a vector field is a map of vectors. In this section, we study vector fields in ${ℝ}^{2}$ and ${ℝ}^{3}.$

> **Definition.** A *vector field* $\mathbf{\text{F}}$ in ${ℝ}^{2}$ is an assignment of a two-dimensional vector $\mathbf{\text{F}}(x,y)$ to each point $(x,y)$ of a subset *D* of ${ℝ}^{2}.$ The subset *D* is the domain of the vector field.
> A vector field **F** in ${ℝ}^{3}$ is an assignment of a three-dimensional vector $\mathbf{\text{F}}(x,y,z)$ to each point $(x,y,z)$ of a subset *D* of ${ℝ}^{3}.$ The subset *D* is the domain of the vector field.

#### Vector Fields in ${ℝ}^{2}$

A vector field in ${ℝ}^{2}$ can be represented in either of two equivalent ways. The first way is to use a vector with components that are two-variable functions:

$$\mathbf{\text{F}}(x,y)=\langle P(x,y),Q(x,y)\rangle .$$

The second way is to use the standard unit vectors:

$$\mathbf{\text{F}}(x,y)=P(x,y)\mathbf{\text{i}}+Q(x,y)\mathbf{\text{j}}.$$

A vector field is said to be *continuous* if its component functions are continuous.

**Example 6.1.** *Finding a Vector Associated with a Given Point.* Let $\mathbf{\text{F}}(x,y)=(2{y}^{2}+x-4)\mathbf{\text{i}}+\cos  (x)\mathbf{\text{j}}$ be a vector field in ${ℝ}^{2}.$ Note that this is an example of a continuous vector field since both component functions are continuous. What vector is associated with point $(0,-1)?$

**Solution.** Substitute the point values for *x* and *y*:

$$\begin{matrix}\mathbf{\text{F}}(0,-1) & =(2{(-1)}^{2}+0-4)\mathbf{\text{i}}+\cos  (0)\mathbf{\text{j}}\\ & =-2\mathbf{\text{i}}+\mathbf{\text{j}}.\end{matrix}$$

**Checkpoint 6.1.** Let $\mathbf{\text{G}}(x,y)={x}^{2}y\mathbf{\text{i}}-(x+y)\mathbf{\text{j}}$ be a vector field in ${ℝ}^{2}.$ What vector is associated with the point $(-2,3)?$

**Solution.** $12\mathbf{\text{i}}-\mathbf{\text{j}}$

**Hint.** Substitute the point values into the vector function.

### Drawing a Vector Field

We can now represent a vector field in terms of its components of functions or unit vectors, but representing it visually by sketching it is more complex because the domain of a vector field is in ${ℝ}^{2},$ as is the range. Therefore the “graph” of a vector field in ${ℝ}^{2}$ lives in four-dimensional space. Since we cannot represent four-dimensional space visually, we instead draw vector fields in ${ℝ}^{2}$ in a plane itself. To do this, draw the vector associated with a given point at the point in a plane. For example, suppose the vector associated with point $(4,-1)$ is $\langle 3,1\rangle .$ Then, we would draw vector $\langle 3,1\rangle$ at point $(4,-1).$

We should plot enough vectors to see the general shape, but not so many that the sketch becomes a jumbled mess. If we were to plot the image vector at each point in the region, it would fill the region completely and is useless. Instead, we can choose points at the intersections of grid lines and plot a sample of several vectors from each quadrant of a rectangular coordinate system in ${ℝ}^{2}.$

There are two types of vector fields in ${ℝ}^{2}$ on which this chapter focuses: radial fields and rotational fields. Radial fields model certain gravitational fields and energy source fields, and rotational fields model the movement of a fluid in a vortex. In a *radial field*, all vectors either point directly toward or directly away from the origin. Furthermore, the magnitude of any vector depends only on its distance from the origin. In a radial field, the vector located at point $(x,y)$ is perpendicular to the circle centered at the origin that contains point $(x,y),$ and all other vectors on this circle have the same magnitude.

**Example 6.2.** *Drawing a Radial Vector Field.* Sketch the vector field $\mathbf{\text{F}}(x,y)=\frac{x}{2}\;\mathbf{\text{i}}+\frac{y}{2}\;\mathbf{\text{j}}.$

**Solution.** To sketch this vector field, choose a sample of points from each quadrant and compute the corresponding vector. The following table gives a representative sample of points in a plane and the corresponding vectors.

|  |  |  |  |  |  |
|---|---|---|---|---|---|
| $(x,y)$ | $\mathbf{\text{F}}(x,y)$ | $(x,y)$ | $\mathbf{\text{F}}(x,y)$ | $(x,y)$ | $\mathbf{\text{F}}(x,y)$ |
| $(1,0)$ | $\langle \frac{1}{2},0\rangle$ | $(2,0)$ | $\langle 1,0\rangle$ | $(1,1)$ | $\langle \frac{1}{2},\frac{1}{2}\rangle$ |
| $(0,1)$ | $\langle 0,\frac{1}{2}\rangle$ | $(0,2)$ | $\langle 0,1\rangle$ | $(-1,1)$ | $\langle -\frac{1}{2},\frac{1}{2}\rangle$ |
| $(-1,0)$ | $\langle -\frac{1}{2},0\rangle$ | $(-2,0)$ | $\langle -1,0\rangle$ | $(-1,-1)$ | $\langle -\frac{1}{2},-\frac{1}{2}\rangle$ |
| $(0,-1)$ | $\langle 0,-\frac{1}{2}\rangle$ | $(0,-2)$ | $\langle 0,-1\rangle$ | $(1,-1)$ | $\langle \frac{1}{2},-\frac{1}{2}\rangle$ |

Figure 6.2(a) shows the vector field. To see that each vector is perpendicular to the corresponding circle, Figure 6.2(b) shows circles overlain on the vector field.

![(a) A visual representation of the radial vector field $\mathbf{\text{F}}(x,y)=\frac{x}{2}\;\mathbf{\text{i}}+\frac{y}{2}\;\mathbf{\text{j}}.$ (b) The radial vector field $\mathbf{\text{F}}(x,y)=\frac{x}{2}\;\mathbf{\text{i}}+\frac{y}{2}\;\mathbf{\text{j}}$ with overlaid circles. Notice that each vector is perpendicular to the circle on which it is located.](images/CNX_Calc_Figure_16_01_003.jpg)

**Checkpoint 6.2.** Draw the radial field $\mathbf{\text{F}}(x,y)=-\frac{x}{3}\;\mathbf{\text{i}}-\frac{y}{3}\;\mathbf{\text{j}}.$

**Solution.**

![A visual representation of the given radial field in a coordinate plane. The magnitudes increase further from the origin. The arrow seem to be stretching away from the origin in a rectangular shape.](images/CNX_Calc_Figure_16_01_004.jpg)

**Hint.** Sketch enough vectors to get an idea of the shape.

In contrast to radial fields, in a *rotational field*, the vector at point $(x,y)$ is tangent (not perpendicular) to a circle with radius $r=\sqrt{{x}^{2}+{y}^{2}}.$ In a standard rotational field, all vectors point either in a clockwise direction or in a counterclockwise direction, and the magnitude of a vector depends only on its distance from the origin. Both of the following examples are clockwise rotational fields, and we see from their visual representations that the vectors appear to rotate around the origin.

**Example 6.3.** *Chapter Opener: Drawing a Rotational Vector Field.* ![(credit: modification of work by NASA)](images/CNX_Calc_Figure_16_01_017.jpg)

Sketch the vector field $\mathbf{\text{F}}(x,y)=\langle y,-x\rangle .$

**Solution.** Create a table (see the one that follows) using a representative sample of points in a plane and their corresponding vectors. Figure 6.5 shows the resulting vector field.

|  |  |  |  |  |  |
|---|---|---|---|---|---|
| $(x,y)$ | $\mathbf{\text{F}}(x,y)$ | $(x,y)$ | $\mathbf{\text{F}}(x,y)$ | $(x,y)$ | $\mathbf{\text{F}}(x,y)$ |
| $(1,0)$ | $\langle 0,-1\rangle$ | $(2,0)$ | $\langle 0,-2\rangle$ | $(1,1)$ | $\langle 1,-1\rangle$ |
| $(0,1)$ | $\langle 1,0\rangle$ | $(0,2)$ | $\langle 2,0\rangle$ | $(-1,1)$ | $\langle 1,1\rangle$ |
| $(-1,0)$ | $\langle 0,1\rangle$ | $(-2,0)$ | $\langle 0,2\rangle$ | $(-1,-1)$ | $\langle -1,1\rangle$ |
| $(0,-1)$ | $\langle -1,0\rangle$ | $(0,-2)$ | $\langle -2,0\rangle$ | $(1,-1)$ | $\langle -1,-1\rangle$ |

![(a) A visual representation of vector field $\mathbf{\text{F}}(x,y)=\langle y,-x\rangle .$ (b) Vector field $\mathbf{\text{F}}(x,y)=\langle y,-x\rangle$ with circles centered at the origin. (c) Vector $\mathbf{\text{F}}(a,b)$ is perpendicular to radial vector $\langle a,b\rangle$ at point $(a,b).$](images/CNX_Calc_Figure_16_01_006.jpg)

**Analysis.** Note that vector $\mathbf{\text{F}}(a,b)=\langle b,-a\rangle$ points clockwise and is perpendicular to radial vector $\langle a,b\rangle .$ (We can verify this assertion by computing the dot product of the two vectors: $\langle a,b\rangle \cdot  \langle -b,a\rangle =-ab+ab=0.)$ Furthermore, vector $\langle b,-a\rangle$ has length $r=\sqrt{{a}^{2}+{b}^{2}}.$ Thus, we have a complete description of this rotational vector field: the vector associated with point $(a,b)$ is the vector with length *r* tangent to the circle with radius *r*, and it points in the clockwise direction.

Sketches such as that in Figure 6.5 are often used to analyze major storm systems, including hurricanes and cyclones. In the northern hemisphere, storms rotate counterclockwise; in the southern hemisphere, storms rotate clockwise. (This is an effect caused by Earth’s rotation about its axis and is called the Coriolis Effect.)

**Example 6.4.** *Sketching a Vector Field.* Sketch vector field $\mathbf{\text{F}}(x,y)=\frac{y}{{x}^{2}+{y}^{2}}\;\mathbf{\text{i}}-\frac{x}{{x}^{2}+{y}^{2}}\;\mathbf{\text{j}}.$

**Solution.** To visualize this vector field, first note that the dot product $\mathbf{\text{F}}(a,b)\cdot  (a\mathbf{\text{i}}+b\mathbf{\text{j}})$ is zero for any point $(a,b).$ Therefore, each vector is tangent to the circle on which it is located. Also, as $(a,b)\to (0,0),$ the magnitude of $\mathbf{\text{F}}(a,b)$ goes to infinity. To see this, note that

$$||\mathbf{\text{F}}(a,b)||=\sqrt{\frac{{a}^{2}+{b}^{2}}{{({a}^{2}+{b}^{2})}^{2}}}=\sqrt{\frac{1}{{a}^{2}+{b}^{2}}}.$$

Since $\frac{1}{{a}^{2}+{b}^{2}}\to \infty$ as $(a,b)\to (0,0),$ then $||\mathbf{\text{F}}(a,b)||\to \infty$ as $(a,b)\to (0,0).$ This vector field looks similar to the vector field in Example 6.3, but in this case the magnitudes of the vectors close to the origin are large. The table below shows a sample of points and the corresponding vectors, and Figure 6.5 shows the vector field. Note that this vector field models the whirlpool motion of the river in Figure 6.1(b). The domain of this vector field is all of ${ℝ}^{2}$ except for point $(0,0).$

|  |  |  |  |  |  |
|---|---|---|---|---|---|
| $(x,y)$ | $\mathbf{\text{F}}(x,y)$ | $(x,y)$ | $\mathbf{\text{F}}(x,y)$ | $(x,y)$ | $\mathbf{\text{F}}(x,y)$ |
| $(1,0)$ | $\langle 0,-1\rangle$ | $(2,0)$ | $\langle 0,-\frac{1}{2}\rangle$ | $(1,1)$ | $\langle \frac{1}{2},-\frac{1}{2}\rangle$ |
| $(0,1)$ | $\langle 1,0\rangle$ | $(0,2)$ | $\langle \frac{1}{2},0\rangle$ | $(-1,1)$ | $\langle \frac{1}{2},\frac{1}{2}\rangle$ |
| $(-1,0)$ | $\langle 0,1\rangle$ | $(-2,0)$ | $\langle 0,\frac{1}{2}\rangle$ | $(-1,-1)$ | $\langle -\frac{1}{2},\frac{1}{2}\rangle$ |
| $(0,-1)$ | $\langle -1,0\rangle$ | $(0,-2)$ | $\langle -\frac{1}{2},0\rangle$ | $(1,-1)$ | $\langle -\frac{1}{2},-\frac{1}{2}\rangle$ |

![A visual representation of vector field $\mathbf{\text{F}}(x,y)=\frac{y}{{x}^{2}+{y}^{2}}\;\mathbf{\text{i}}-\frac{x}{{x}^{2}+{y}^{2}}\;\mathbf{\text{j}}.$ This vector field could be used to model whirlpool motion of a fluid.](images/CNX_Calc_Figure_16_01_007.jpg)

**Checkpoint 6.3.** Sketch vector field $\mathbf{\text{F}}(x,y)=\langle -2y,2x\rangle .$ Is the vector field radial, rotational, or neither?

**Solution.** Rotational

![A visual representation of a rotational vector field in a coordinate plane. The arrows circle the origin in a counterclockwise manner.](images/CNX_Calc_Figure_16_01_008.jpg)

**Hint.** Substitute enough points into **F** to get an idea of the shape.

**Example 6.5.** *Velocity Field of a Fluid.* Suppose that $\mathbf{\text{v}}(x,y)=-\frac{2y}{{x}^{2}+{y}^{2}}\;\mathbf{\text{i}}+\frac{2x}{{x}^{2}+{y}^{2}}\;\mathbf{\text{j}}$ is the velocity field of a fluid. How fast is the fluid moving at point $(1,-1)?$ (Assume the units of speed are meters per second.)

**Solution.** To find the velocity of the fluid at point $(1,-1),$ substitute the point into **v**:

$$\mathbf{\text{v}}(1,-1)=-\frac{2(-1)}{1+1}\;\mathbf{\text{i}}+\frac{2(1)}{1+1}\;\mathbf{\text{j}}=\mathbf{\text{i}}+\mathbf{\text{j}}.$$

The speed of the fluid at $(1,-1)$ is the magnitude of this vector. Therefore, the speed is $||\mathbf{\text{i}}+\mathbf{\text{j}}||=\sqrt{2}$ m/sec.

**Checkpoint 6.4.** Vector field $v(x,y)=\langle 4|x|,1\rangle$ models the velocity of water on the surface of a river. What is the speed of the water at point $(2,3)?$ Use meters per second as the units.

**Solution.** $\sqrt{65}$ m/sec

**Hint.** Remember, speed is the magnitude of velocity.

We have examined vector fields that contain vectors of various magnitudes, but just as we have unit vectors, we can also have a unit vector field. A vector field **F** is a *unit vector field* if the magnitude of each vector in the field is 1. In a unit vector field, the only relevant information is the direction of each vector.

**Example 6.6.** *A Unit Vector Field.* Show that the vector field $\mathbf{\text{G}}(x,y)=\langle \frac{y}{\sqrt{{x}^{2}+{y}^{2}}},-\frac{x}{\sqrt{{x}^{2}+{y}^{2}}}\rangle$ is a unit vector field.

**Solution.** To show that **G** is a unit field, we must show that the magnitude of each vector is 1. Note that

$$\begin{matrix}\sqrt{{(\frac{y}{\sqrt{{x}^{2}+{y}^{2}}})}^{2}+{(-\frac{x}{\sqrt{{x}^{2}+{y}^{2}}})}^{2}} & =\sqrt{\frac{{y}^{2}}{{x}^{2}+{y}^{2}}+\frac{{x}^{2}}{{x}^{2}+{y}^{2}}}\\ & =\sqrt{\frac{{x}^{2}+{y}^{2}}{{x}^{2}+{y}^{2}}}\\ & =1.\end{matrix}$$

Therefore, **G** is a unit vector field.

**Checkpoint 6.5.** Is vector field $\mathbf{\text{F}}(x,y)=\langle -y,x\rangle$ a unit vector field?

**Solution.** No.

**Hint.** Calculate the magnitude of **F** at an arbitrary point $(x,y).$

Why are unit vector fields important? Suppose we are studying the flow of a fluid, and we care only about the direction in which the fluid is flowing at a given point. In this case, the speed of the fluid (which is the magnitude of the corresponding velocity vector) is irrelevant, because all we care about is the direction of each vector. Therefore, the unit vector field associated with velocity is the field we would study.

If $\mathbf{\text{F}}=\langle P,Q,R\rangle$ is a vector field, then the corresponding unit vector field is $\langle \frac{P}{||\mathbf{\text{F}}||},\frac{Q}{||\mathbf{\text{F}}||},\frac{R}{||\mathbf{\text{F}}||}\rangle .$ Notice that if $\mathbf{\text{F}}(x,y)=\langle y,-x\rangle$ is the vector field from Example 6.3, then the magnitude of **F** is $\sqrt{{x}^{2}+{y}^{2}},$ and therefore the corresponding unit vector field is the field **G** from the previous example.

If **F** is a vector field, then the process of dividing **F** by its magnitude to form unit vector field $\mathbf{\text{F}}\text{/}||\mathbf{\text{F}}||$ is called *normalizing* the field **F**.

#### Vector Fields in ${ℝ}^{3}$

We have seen several examples of vector fields in ${ℝ}^{2};$ let’s now turn our attention to vector fields in ${ℝ}^{3}.$ These vector fields can be used to model gravitational or electromagnetic fields, and they can also be used to model fluid flow or heat flow in three dimensions. A two-dimensional vector field can really only model the movement of water on a two-dimensional slice of a river (such as the river’s surface). Since a river flows through three spatial dimensions, to model the flow of the entire depth of the river, we need a vector field in three dimensions.

The extra dimension of a three-dimensional field can make vector fields in ${ℝ}^{3}$ more difficult to visualize, but the idea is the same. To visualize a vector field in ${ℝ}^{3},$ plot enough vectors to show the overall shape. We can use a similar method to visualizing a vector field in ${ℝ}^{2}$ by choosing points in each octant.

Just as with vector fields in ${ℝ}^{2},$ we can represent vector fields in ${ℝ}^{3}$ with component functions. We simply need an extra component function for the extra dimension. We write either

$$\mathbf{\text{F}}(x,y,z)=\langle P(x,y,z),Q(x,y,z),R(x,y,z)\rangle$$

or

$$\mathbf{\text{F}}(x,y,z)=P(x,y,z)\mathbf{\text{i}}+Q(x,y,z)\mathbf{\text{j}}+R(x,y,z)\mathbf{\text{k}}.$$

**Example 6.7.** *Sketching a Vector Field in Three Dimensions.* Describe vector field $\mathbf{\text{F}}(x,y,z)=\langle 1,1,z\rangle .$

**Solution.** For this vector field, the *x* and *y* components are constant, so every point in ${ℝ}^{3}$ has an associated vector with *x* and *y* components equal to one. To visualize **F**, we first consider what the field looks like in the *xy*-plane. In the *xy*-plane, $z=0.$ Hence, each point of the form $(a,b,0)$ has vector $\langle 1,1,0\rangle$ associated with it. For points not in the *xy*-plane but slightly above it, the associated vector has a small but positive *z* component, and therefore the associated vector points slightly upward. For points that are far above the *xy*-plane, the *z* component is large, so the vector is almost vertical. Figure 6.6 shows this vector field.

![A visual representation of vector field $\mathbf{\text{F}}(x,y,z)=\langle 1,1,z\rangle .$](images/CNX_Calc_Figure_16_01_009.jpg)

**Checkpoint 6.6.** Sketch vector field $\mathbf{\text{G}}(x,y,z)=\langle 2,\frac{z}{2},1\rangle .$

**Solution.**

![A visual representation of the given vector field in three dimensions. The x and z components are always 2 and 1, respectively. The y component is z/2. The closer z comes to zero, the smaller the y component is, and the further away z is from zero, the larger the y component is.](images/CNX_Calc_Figure_16_01_010.jpg)

**Hint.** Substitute enough points into the vector field to get an idea of the general shape.

In the next example, we explore one of the classic cases of a three-dimensional vector field: a gravitational field.

**Example 6.8.** *Describing a Gravitational Vector Field.* Newton’s law of gravitation states that $\mathbf{\text{F}}=-G\;\frac{{m}_{1}{m}_{2}}{{r}^{2}}\mathbf{\hat{r}},$ where *G* is the universal gravitational constant. It describes the gravitational field exerted by an object (object 1) of mass ${m}_{1}$ located at the origin on another object (object 2) of mass ${m}_{2}$ located at point $(x,y,z).$ Field **F** denotes the gravitational force that object 1 exerts on object 2, *r* is the distance between the two objects, and $\mathbf{\hat{r}}$ indicates the unit vector from the first object to the second. The minus sign shows that the gravitational force attracts toward the origin; that is, the force of object 1 is attractive. Sketch the vector field associated with this equation.

**Solution.** Since object 1 is located at the origin, the distance between the objects is given by $r=\sqrt{{x}^{2}+{y}^{2}+{z}^{2}}.$ The unit vector from object 1 to object 2 is $\mathbf{\hat{r}}=\frac{\langle x,y,z\rangle }{||\langle x,y,z\rangle ||},$ and hence $\mathbf{\hat{r}}=\langle \frac{x}{r},\frac{y}{r},\frac{z}{r}\rangle .$ Therefore, gravitational vector field **F** exerted by object 1 on object 2 is

$$\mathbf{\text{F}}=-G{m}_{1}{m}_{2}\langle \frac{x}{{r}^{3}},\frac{y}{{r}^{3}},\frac{z}{{r}^{3}}\rangle .$$

This is an example of a radial vector field in ${ℝ}^{3}.$

Figure 6.7 shows what this gravitational field looks like for a large mass at the origin. Note that the magnitudes of the vectors increase as the vectors get closer to the origin.

![A visual representation of gravitational vector field $\mathbf{\text{F}}=-G{m}_{1}{m}_{2}\langle \frac{x}{{r}^{3}},\frac{y}{{r}^{3}},\frac{z}{{r}^{3}}\rangle$ for a large mass at the origin.](images/CNX_Calc_Figure_16_01_011.jpg)

**Checkpoint 6.7.** The mass of asteroid 1 is 750,000 kg and the mass of asteroid 2 is 130,000 kg. Assume asteroid 1 is located at the origin, and asteroid 2 is located at $(15,-5,10),$ measured in units of 10 to the eighth power kilometers. Given that the universal gravitational constant is $G=6.67384\;\times \;{10}^{-11}{\;\text{m}}^{3}{\text{kg}}^{-1}{\text{s}}^{-2},$ find the gravitational force vector that asteroid 1 exerts on asteroid 2.

**Solution.** $-1.49063\;\times \;{10}^{-18},4.96876\;\times \;{10}^{-19},-9.93752\;\times \;{10}^{-19}\text{N}$

**Hint.** Follow Example 6.8 and first compute the distance between the asteroids.

### Gradient Fields

In this section, we study a special kind of vector field called a gradient field or a *conservative field*. These vector fields are extremely important in physics because they can be used to model physical systems in which energy is conserved. Gravitational fields and electric fields associated with a static charge are examples of gradient fields.

Recall that if $f$ is a (scalar) function of *x* and *y*, then the gradient of $f$ is

$$\operatorname{grad}  \;f=\nabla f={f}_{x}(x,y)\mathbf{\text{i}}+{f}_{y}(x,y)\mathbf{\text{j}}.$$

We can see from the form in which the gradient is written that $\nabla f$ is a vector field in ${ℝ}^{2}.$ Similarly, if $f$ is a function of *x*, *y*, and *z*, then the gradient of $f$ is

$$\operatorname{grad}  \;f=\nabla f={f}_{x}(x,y,z)\mathbf{\text{i}}+{f}_{y}(x,y,z)\mathbf{\text{j}}+{f}_{z}(x,y,z)\mathbf{\text{k}}.$$

The gradient of a three-variable function is a vector field in ${ℝ}^{3}.$

A gradient field is a vector field that can be written as the gradient of a function, and we have the following definition.

> **Definition.** A vector field $\mathbf{\text{F}}$ in ${ℝ}^{2}$ or in ${ℝ}^{3}$ is a *gradient field* if there exists a scalar function $f$ such that $\nabla f=\mathbf{\text{F}}.$

**Example 6.9.** *Sketching a Gradient Vector Field.* Use technology to plot the gradient vector field of $f(x,y)={x}^{2}{y}^{2}.$

**Solution.** The gradient of $f$ is $\nabla f=\langle 2x{y}^{2},2{x}^{2}y\rangle .$ To sketch the vector field, use a computer algebra system such as Mathematica. Figure 6.8 shows $\nabla f.$

![The gradient vector field is $\nabla f,$ where $f(x,y)={x}^{2}{y}^{2}.$](images/CNX_Calc_Figure_16_01_012.jpg)

**Checkpoint 6.8.** Use technology to plot the gradient vector field of $f(x,y)=\sin  \;x\;\cos  \;y.$

**Solution.**

![A visual representation of the given given vector in two dimensions. The arrows seem to be forming several ovals. The first is around the origin, where the arrows curve to the right above and below the x axis. The closer the arrows are to the x axis, the flatter they are. There appear to be six other ovals, three on either side of the central one. The vectors get longer as they get farther from the origin, and then they start to get shorter again.](images/CNX_Calc_Figure_16_01_013.jpg)

**Hint.** Find the gradient of $f.$

Consider the function $f(x,y)={x}^{2}{y}^{2}$ from Example 6.9. Figure 6.10 shows the level curves of this function overlaid on the function’s gradient vector field. The gradient vectors are perpendicular to the level curves, and the magnitudes of the vectors get larger as the level curves get closer together, because closely grouped level curves indicate the graph is steep, and the magnitude of the gradient vector is the largest value of the directional derivative. Therefore, you can see the local steepness of a graph by investigating the corresponding function’s gradient field.

![The gradient field of $f(x,y)={x}^{2}{y}^{2}$ and several level curves of $f.$ Notice that as the level curves get closer together, the magnitude of the gradient vectors increases.](images/CNX_Calc_Figure_16_01_014.jpg)

As we learned earlier, a vector field $\mathbf{\text{F}}$ is a conservative vector field, or a gradient field if there exists a scalar function $f$ such that $\nabla f=\mathbf{\text{F}}.$ In this situation, $f$ is called a *potential function* for $\mathbf{\text{F}}.$ Conservative vector fields arise in many applications, particularly in physics. The reason such fields are called *conservative* is that they model forces of physical systems in which energy is conserved. We study conservative vector fields in more detail later in this chapter.

You might notice that, in some applications, a potential function $f$ for **F** is defined instead as a function such that $-\nabla f=\mathbf{\text{F}}.$ This is the case for certain contexts in physics, for example.

**Example 6.10.** *Verifying a Potential Function.* Is $f(x,y,z)={x}^{2}yz-\sin  (xy)$ a potential function for vector field

$$\mathbf{\text{F}}(x,y,z)=\langle 2xyz-y\;\cos  (xy),{x}^{2}z-x\;\cos  (xy),{x}^{2}y\rangle ?$$

**Solution.** We need to confirm whether $\nabla f=\mathbf{\text{F}}.$ We have

$${f}_{x}=2xyz-y\;\cos  (xy),{f}_{y}={x}^{2}z-x\;\cos  (xy),\;\text{and}\;{f}_{z}={x}^{2}y.$$

Therefore, $\nabla f=\mathbf{\text{F}}$ and $f$ is a potential function for $\mathbf{\text{F}}.$

**Checkpoint 6.9.** Is $f(x,y,z)={x}^{2}\cos  (yz)+{y}^{2}{z}^{2}$ a potential function for $\mathbf{\text{F}}(x,y,z)=\langle 2x\;\cos  (yz),-{x}^{2}z\;\sin  (yz)+2y{z}^{2},{y}^{2}\rangle ?$

**Solution.** No

**Hint.** Compute the gradient of $f.$

**Example 6.11.** *Verifying a Potential Function.* The velocity of a fluid is modeled by field $\mathbf{\text{v}}(x,y)=\langle xy,\frac{{x}^{2}}{2}-y\rangle .$ Verify that $f(x,y)=\frac{{x}^{2}y}{2}-\frac{{y}^{2}}{2}$ is a potential function for **v**.

**Solution.** To show that $f$ is a potential function, we must show that $\nabla f=\mathbf{\text{v}}.$ Note that ${f}_{x}=xy$ and ${f}_{y}=\frac{{x}^{2}}{2}-y.$ Therefore, $\nabla f=\langle xy,\frac{{x}^{2}}{2}-y\rangle$ and $f$ is a potential function for v (Figure 6.10).

![Velocity field $\mathbf{\text{v}}(x,y)$ has a potential function and is a conservative field.](images/CNX_Calc_Figure_16_01_015.jpg)

**Checkpoint 6.10.** Verify that $f(x,y)={x}^{3}{y}^{2}+1$ is a potential function for velocity field $\text{v}(x,y)=\langle 3{x}^{2}{y}^{2},2{x}^{3}y\rangle .$

**Solution.** $\nabla f=\mathbf{\text{v}}$

**Hint.** Calculate the gradient.

If **F** is a conservative vector field, then there is at least one potential function $f$ such that $\nabla f=\mathbf{\text{F}}.$ But, could there be more than one potential function? If so, is there any relationship between two potential functions for the same vector field? Before answering these questions, let’s recall some facts from single-variable calculus to guide our intuition. Recall that if $k(x)$ is an integrable function, then *k* has infinitely many antiderivatives. Furthermore, if *F* and *G* are both antiderivatives of *k*, then *F* and *G* differ only by a constant. That is, there is some number *C* such that $F(x)=G(x)+C.$

Now let $\mathbf{F}$ be a conservative vector field and let $f$ and *g* be potential functions for $\mathbf{F}$. Since the gradient is like a derivative, $\mathbf{F}$ being conservative means that $\mathbf{F}$ is “integrable” with “antiderivatives” $f$ and *g*. Therefore, if the analogy with single-variable calculus is valid, we expect there is some constant *C* such that $f(x)=g(x)+C.$ The next theorem says that this is indeed the case.

To state the next theorem with precision, we need to assume the domain of the vector field is connected and open. To be connected means if ${P}_{1}$ and ${P}_{2}$ are any two points in the domain, then you can walk from ${P}_{1}$ to ${P}_{2}$ along a path that stays entirely inside the domain.

> **Uniqueness of Potential Functions.** Let **F** be a conservative vector field on an open and connected domain and let $f$ and *g* be functions such that $\nabla f=\mathbf{\text{F}}$ and $\nabla g=\mathbf{\text{F}}.$ Then, there is a constant *C* such that $f=g+C.$

#### Proof

Since $f$ and *g* are both potential functions for **F**, then $\nabla (f-g)=\nabla f-\nabla g=\mathbf{\text{F}}-\mathbf{\text{F}}=0.$ Let $h=f-g,$ then we have $\nabla h=0.$ We would like to show that *h* is a constant function.

Assume *h* is a function of *x* and *y* (the logic of this proof extends to any number of independent variables). Since $\nabla h=0,$ we have ${h}_{x}=0$ and ${h}_{y}=0.$ The expression ${h}_{x}=0$ implies that *h* is a constant function with respect to *x—*that is, $h(x,y)={k}_{1}(y)$ for some function *k₁*. Similarly, ${h}_{y}=0$ implies $h(x,y)={k}_{2}(x)$ for some function *k₂*. Therefore, function *h* depends only on *y* and also depends only on *x*. Thus, $h(x,y)=C$ for some constant *C* on the connected domain of **F**. Note that we really do need connectedness at this point; if the domain of **F** came in two separate pieces, then *k* could be a constant *C₁* on one piece but could be a different constant *C₂* on the other piece. Since $f-g=h=C,$ we have that $f=g+C,$ as desired.

□

Conservative vector fields also have a special property called the *cross-partial property*. This property helps test whether a given vector field is conservative.

> **The Cross-Partial Property of Conservative Vector Fields.** Let **F** be a vector field in two or three dimensions such that the component functions of **F** have continuous first-order partial derivatives on the domain of **F**.
> If $\mathbf{\text{F}}(x,y)=\langle P(x,y),Q(x,y)\rangle$ is a conservative vector field in ${ℝ}^{2},$ then $\frac{\partial P}{\partial y}=\frac{\partial Q}{\partial x}.$ If $\mathbf{\text{F}}(x,y,z)=\langle P(x,y,z),Q(x,y,z),R(x,y,z)\rangle$ is a conservative vector field in ${ℝ}^{3},$ then
> $$\frac{\partial P}{\partial y}=\frac{\partial Q}{\partial x},\frac{\partial Q}{\partial z}=\frac{\partial R}{\partial y},\;\text{and}\;\frac{\partial R}{\partial x}=\frac{\partial P}{\partial z}.$$

#### Proof

Since **F** is conservative, there is a function $f(x,y)$ such that $\nabla f=\mathbf{\text{F}}.$ Therefore, by the definition of the gradient, ${f}_{x}=P$ and ${f}_{y}=Q.$ By Clairaut’s theorem, ${f}_{xy}={f}_{yx},$ But, ${f}_{xy}={P}_{y}$ and ${f}_{yx}={Q}_{x},$ and thus ${P}_{y}={Q}_{x}.$

□

Clairaut’s theorem gives a fast proof of the cross-partial property of conservative vector fields in ${ℝ}^{3},$ just as it did for vector fields in ${ℝ}^{2}.$

Section 6.1 shows that most vector fields are not conservative. The cross-partial property is difficult to satisfy in general, so most vector fields won’t have equal cross-partials.

**Example 6.12.** *Showing a Vector Field Is Not Conservative.* Show that rotational vector field $\mathbf{\text{F}}(x,y)=\langle y,-x\rangle$ is not conservative.

**Solution.** Let $P(x,y)=y\;\text{and}\;Q(x,y)=-x.$ If **F** is conservative, then the cross-partials would be equal—that is, ${P}_{y}$ would equal ${Q}_{x.}$ Therefore, to show that **F** is not conservative, check that ${P}_{y}\ne {Q}_{x}.$ Since ${P}_{y}=1$ and ${Q}_{x}=-1,$ the vector field is not conservative.

**Checkpoint 6.11.** Show that the vector field $\mathbf{\text{F}}(x,y)=y\mathbf{\text{i}}-{x}^{2}xy\mathbf{\text{j}}$ is not conservative.

**Solution.** ${P}_{y}=x\ne {Q}_{x}=-2xy$

**Hint.** Check the cross-partials.

**Example 6.13.** *Showing a Vector Field Is Not Conservative.* Is vector field $\mathbf{\text{F}}(x,y,z)=\langle 7,-2,{x}^{3}\rangle$ conservative?

**Solution.** Let $P(x,y,z)=7,$ $Q(x,y,z)=-2,$ and $R(x,y,z)={x}^{3}.$ If **F** is conservative, then all three cross-partial equations will be satisfied—that is, if **F** is conservative, then ${P}_{y}$ would equal ${Q}_{x},{Q}_{z}$ would equal ${R}_{y},$ and ${R}_{x}$ would equal ${P}_{z}.$ Note that ${P}_{y}={Q}_{x}={R}_{y}={Q}_{z}=0,$ so the first two necessary equalities hold. However, ${R}_{x}=3{x}^{2}$ and ${P}_{z}=0$ so ${R}_{x}\ne {P}_{z}.$ Therefore, $\mathbf{\text{F}}$ is not conservative.

**Checkpoint 6.12.** Is vector field $G(x,y,z)=\langle y,x,xyz\rangle$ conservative?

**Solution.** No

**Hint.** Check the cross-partials.

We conclude this section with a word of warning: Section 6.1 says that if **F** is conservative, then **F** has the cross-partial property. The theorem does *not* say that, if **F** has the cross-partial property, then **F** is conservative (the converse of an implication is not logically equivalent to the original implication). In other words, Section 6.1 can only help determine that a field is not conservative; it does not let you conclude that a vector field is conservative. For example, consider vector field $\mathbf{\text{F}}(x,y)=\langle {x}^{2}y,\frac{{x}^{3}}{3}\rangle .$ This field has the cross-partial property, so it is natural to try to use Section 6.1 to conclude this vector field is conservative. However, this is a misapplication of the theorem. We learn later how to conclude that **F** is conservative.

### Key Concepts

- A vector field assigns a vector $\mathbf{\text{F}}(x,y)$ to each point $(x,y)$ in a subset *D* of ${ℝ}^{2}\;\text{or}\;{ℝ}^{3}.$ $\mathbf{\text{F}}(x,y,z)$ to each point $(x,y,z)$ in a subset *D* of ${ℝ}^{3}.$
- Vector fields can describe the distribution of vector quantities such as forces or velocities over a region of the plane or of space. They are in common use in such areas as physics, engineering, meteorology, oceanography.
- We can sketch a vector field by examining its defining equation to determine relative magnitudes in various locations and then drawing enough vectors to determine a pattern.
- A vector field $\mathbf{\text{F}}$ is called conservative if there exists a scalar function $f$ such that $\nabla f=\mathbf{\text{F}}.$

### Key Equations

|  |  |
|---|---|
| **Vector field in ${ℝ}^{2}$** | $\mathbf{\text{F}}(x,y)=\langle P(x,y),Q(x,y)\rangle$ $\mathbf{\text{F}}(x,y)=P(x,y)\mathbf{\text{i}}+Q(x,y)\mathbf{\text{j}}$ |
| **Vector field in ${ℝ}^{3}$** | $\mathbf{\text{F}}(x,y,z)=\langle P(x,y,z),Q(x,y,z),R(x,y,z)\rangle$ $\mathbf{\text{F}}(x,y,z)=P(x,y,z)\mathbf{\text{i}}+Q(x,y,z)\mathbf{\text{j}}+R(x,y,z)\mathbf{\text{k}}$ |

### Exercises

**1.** The domain of vector field $\mathbf{\text{F}}=\mathbf{\text{F}}(x,y)$ is a set of points $(x,y)$ in a plane, and the range of **F** is a set of *what* in the plane?

**Solution.** Vectors

For the following exercises, determine whether the statement is *true or false*.

**2.** Vector field $\mathbf{\text{F}}=\langle 3{x}^{2},1\rangle$ is a gradient field for both ${varphi}_{1}(x,y)={x}^{3}+y$ and ${varphi}_{2}(x,y)=y+{x}^{3}+100.$

**3.** Vector field $\mathbf{\text{F}}=\frac{\langle y,x\rangle }{\sqrt{{x}^{2}+{y}^{2}}}$ is constant in direction and magnitude on a unit circle.

**Solution.** False

**4.** Vector field $\mathbf{\text{F}}=\frac{\langle y,x\rangle }{\sqrt{{x}^{2}+{y}^{2}}}$ is neither a radial field nor a rotation.

For the following exercises, describe each vector field by drawing some of its vectors.

**5.** **[T]** $\mathbf{\text{F}}(x,y)=x\mathbf{\text{i}}+y\mathbf{\text{j}}$

**Solution.**

![A visual representation of a vector field in two dimensions. The arrows are larger the further they are from the origin. They stretch away from the origin in a radial pattern.](images/CNX_Calc_Figure_16_01_201.jpg)

**6.** **[T]** $\mathbf{\text{F}}(x,y)=-y\mathbf{\text{i}}+x\mathbf{\text{j}}$

**7.** **[T]** $\mathbf{\text{F}}(x,y)=x\mathbf{\text{i}}-y\mathbf{\text{j}}$

**Solution.**

![A visual representation of a vector field in two dimensions. The arrows are larger the further they are from the origin and the further to the left and right they are from the y axis. The arrows asymptotically curve down and to the right in quadrant 1, down and to the left in quadrant 2, up and to the left in quadrant 3, and up and to the right in quadrant four.](images/CNX_Calc_Figure_16_01_203.jpg)

**8.** **[T]** $\mathbf{\text{F}}(x,y)=\mathbf{\text{i}}+\mathbf{\text{j}}$

**9.** **[T]** $\mathbf{\text{F}}(x,y)=2x\mathbf{\text{i}}+3y\mathbf{\text{j}}$

**Solution.**

![A visual representation of a vector field in two dimensions. The arrows are larger the further away from the origin they are and, even more so, the further away from the y axis they are. They stretch out away from the origin in a radial manner.](images/CNX_Calc_Figure_16_01_205.jpg)

**10.** **[T]** $\mathbf{\text{F}}(x,y)=3\mathbf{\text{i}}+x\mathbf{\text{j}}$

**11.** **[T]** $\mathbf{\text{F}}(x,y)=y\mathbf{\text{i}}+\sin  \;x\mathbf{\text{j}}$

**Solution.**

![A visual representation of a vector field in two dimensions. The arrows are larger the further away they are from the x axis. The arrows form two radial patterns, one on each side of the y axis. The patterns are clockwise.](images/CNX_Calc_Figure_16_01_207.jpg)

**12.** **[T]** $\mathbf{\text{F}}(x,y,z)=x\mathbf{\text{i}}+y\mathbf{\text{j}}+z\mathbf{\text{k}}$

**13.** **[T]** $\mathbf{\text{F}}(x,y,z)=2x\mathbf{\text{i}}-2y\mathbf{\text{j}}-2z\mathbf{\text{k}}$

**Solution.**

![A visual representation of a vector field in three dimensions. The arrows seem to get smaller as both the z component gest close to zero and the x component gets larger, and as both the y and z components get larger. The arrows seem to converge in both of those directions as well.](images/CNX_Calc_Figure_16_01_209.jpg)

**14.** **[T]** $\mathbf{\text{F}}(x,y,z)=\frac{y}{z}\;\mathbf{\text{i}}-\frac{x}{z}\;\mathbf{\text{j}}$

For the following exercises, find the gradient vector field of each function $f.$

**15.** $f(x,y)=x\;\sin  \;y+\cos  \;y$

**Solution.** $\mathbf{\text{F}}(x,y)=\sin  (y)\mathbf{\text{i}}+(x\;\cos  \;y-\sin  \;y)\mathbf{\text{j}}$

**16.** $f(x,y,z)=z{e}^{-xy}$

**17.** $f(x,y,z)={x}^{2}y+xy+{y}^{2}z$

**Solution.** $\mathbf{\text{F}}(x,y,z)=(2xy+y)\mathbf{\text{i}}+({x}^{2}+x+2yz)\mathbf{\text{j}}+{y}^{2}\mathbf{\text{k}}$

**18.** $f(x,y)={x}^{2}\sin  (5y)$

**19.** $f(x,y)=\ln  (1+{x}^{2}+2{y}^{2})$

**Solution.** $\mathbf{\text{F}}(x,y)=(\frac{2x}{1+{x}^{2}+2{y}^{2}})\mathbf{\text{i}}+(\frac{4y}{1+{x}^{2}+2{y}^{2}})\mathbf{\text{j}}$

**20.** $f(x,y,z)=x\;\cos  (\frac{y}{z})$

**21.** What is vector field $\mathbf{\text{F}}(x,y)$ with a value at $(x,y)$ that is of unit length and points toward $(1,0)?$

**Solution.** $\mathbf{\text{F}}(x,y)=\frac{(1-x)\mathbf{\text{i}}-y\mathbf{\text{j}}}{\sqrt{{(1-x)}^{2}+{y}^{2}}}$

For the following exercises, write formulas for the vector fields with the given properties.

**22.** All vectors are parallel to the *x*-axis and all vectors on a vertical line have the same magnitude.

**23.** All vectors point toward the origin and have constant length.

**Solution.** $\mathbf{\text{F}}(x,y)=\frac{-x\mathbf{\text{i}}-y\mathbf{\text{j}}}{\sqrt{{x}^{2}+{y}^{2}}}$

**24.** All vectors are of unit length and are perpendicular to the position vector at that point.

**25.** Give a formula $\mathbf{\text{F}}(x,y)=M(x,y)\mathbf{\text{i}}+N(x,y)\mathbf{\text{j}}$ for the vector field in a plane that has the properties that $\mathbf{\text{F}}=0$ at $(0,0)$ and that at any other point $(a,b),$ **F** is tangent to circle ${x}^{2}+{y}^{2}={a}^{2}+{b}^{2}$ and points in the clockwise direction with magnitude $\left|| \mathbf{F} \right||=\sqrt{{a}^{2}+{b}^{2}}.$

**Solution.** $\mathbf{\text{F}}(x,y)=y\mathbf{\text{i}}-x\mathbf{\text{j}}$

**26.** Is vector field $\text{F}(x,y)=\left\langle P(x,y),Q(x,y) \right\rangle=(\sin  \;x+y)\text{i}+(\cos  \;y+x)\text{j}$ a gradient field?

**27.** Find a formula for vector field $\mathbf{\text{F}}(x,y)=M(x,y)\mathbf{\text{i}}+N(x,y)\mathbf{\text{j}}$ given the fact that for all points $(x,y),$ **F** points toward the origin and $\left|| \mathbf{F} \right||=\frac{10}{{x}^{2}+{y}^{2}}.$

**Solution.** $\mathbf{\text{F}}(x,y)=\frac{-10}{{({x}^{2}+{y}^{2})}^{3\text{/}2}}(x\mathbf{\text{i}}+y\mathbf{\text{j}})$

For the following exercises, assume that an electric field in the *xy*-plane caused by an infinite line of charge along the *x*-axis is a gradient field with potential function $V(x,y)=c\;\ln  (\frac{{r}_{0}}{\sqrt{{x}^{2}+{y}^{2}}}),$ where $c>0$ is a constant and ${r}_{0}$ is a reference distance at which the potential is assumed to be zero.

**28.** Find the components of the electric field in the *x*- and *y*-directions, where $\mathbf{\text{E}}(x,y)=-\nabla V(x,y).$

**29.** Show that the electric field at a point in the *xy*-plane is directed outward from the origin and has magnitude $\left|| \mathbf{E} \right||=\frac{c}{r}$, where $r=\sqrt{{x}^{2}+{y}^{2}}$.

**Solution.** $\left|| \mathbf{E} \right||=\frac{c}{{x}^{2}+{y}^{2}}\sqrt{{x}^{2}+{y}^{2}}=\frac{c}{\sqrt{{x}^{2}+{y}^{2}}}=\frac{c}{r}$

A *flow line* (or *streamline*) of a vector field $\mathbf{\text{F}}$ is a curve $\mathbf{\text{r}}(t)$ such that $d\mathbf{\text{r}}\text{/}dt=\mathbf{\text{F}}(\mathbf{\text{r}}(t)).$ If $\mathbf{\text{F}}$ represents the velocity field of a moving particle, then the flow lines are paths taken by the particle. Therefore, flow lines are tangent to the vector field. For the following exercises, show that the given curve $\mathbf{\text{c}}(t)$ is a flow line of the given velocity vector field $\mathbf{\text{F}}(x,y,z).$

**30.** $\text{c}(t)=\left\langle {e}^{2t},\ln  |t|,\frac{1}{t} \right\rangle,t\ne 0;\text{F}(x,y,z)=\langle 2x,z,-{z}^{2}\rangle$

**31.** $\text{c}(t)=\left\langle \sin  \;t,\cos  \;t,{e}^{t} \right\rangle;\text{F}(x,y,z)=\langle y,-x,z\rangle$

**Solution.** $\mathbf{\text{c}}\prime (t)=(\cos  \;t,-\sin  \;t,{e}^{-t})=\mathbf{\text{F}}(\mathbf{\text{c}}(t))$

For the following exercises, let $\mathbf{\text{F}}=x\mathbf{\text{i}}+y\mathbf{\text{j}},$ $\mathbf{\text{G}}=-y\mathbf{\text{i}}+x\mathbf{\text{j}},$ and $\mathbf{\text{H}}=x\mathbf{\text{i}}-y\mathbf{\text{j}}.$ Match **F**, **G**, and **H** with their graphs.

**32.** ![A visual representation of a vector field in two dimensions. The arrows circle the origin in a counterclockwise manner. The arrows are larger the further they are from the origin.](images/CNX_Calc_Figure_16_01_212.jpg)

**33.** ![A visual representation of a vector field in two dimensions. The arrows are larger the further away from the origin they are, particularly to the left and right of the y axis. They point to the left and to the right on the left and right sides of the y axis, respectively. They point down above the x axis and up below the x axis. The closer to the x axis, the flatter they are. The closer to the y axis they are, the more vertical they are.](images/CNX_Calc_Figure_16_01_213.jpg)

**Solution.** **H**

**34.** ![A visual representation of a vector field in two dimensions. The arrows are larger the further away from the origin they are. They stretch out and away from the origin in a radial pattern.](images/CNX_Calc_Figure_16_01_214.jpg)

For the following exercises, let $\mathbf{\text{F}}=x\mathbf{\text{i}}+y\mathbf{\text{j}},$ $\mathbf{\text{G}}=-y\mathbf{\text{i}}+x\mathbf{\text{j}},$ and $\mathbf{\text{H}}=x\mathbf{\text{i}}-y\mathbf{\text{j}}.$ Match the vector fields in a through d with their graphs.

1. $\mathbf{\text{F}}+\mathbf{\text{G}}$
2. $\mathbf{\text{F}}+\mathbf{\text{H}}$
3. $\mathbf{\text{G}}+\mathbf{\text{H}}$
4. $-\mathbf{\text{F}}+\mathbf{\text{G}}$

**35.** ![A visual representation of a vector field in two dimensions. The arrows are larger the further away they are from the y axis. They curve in towards the orgin in a spiral pattern, with the arrows curving in from the right to the right of the y axis and curving in from the left to the left of the y axis. The arrows in quadrants 1 and 3 are flatter, and the arrows in quadrants 2 and 4 are more vertical.](images/CNX_Calc_Figure_16_01_215.jpg)

**Solution.** d. $-\mathbf{\text{F}}+\mathbf{\text{G}}$

**36.** ![A visual representation of a vector field in two dimensions. The arrows are larger the further away from the y axis they are. They are completely flat and point to the right on the right side of the y axis and point to the left on the left side of the y axis.](images/CNX_Calc_Figure_16_01_216.jpg)

**37.** ![A visual representation of a vector field in two dimensions. The arrows are larger the further away from y axis they are. The arrows are pointing out from the origin in a spiral shape. In quadrant 1, the arrows are more vertical and curve up. In quadrant 2, the arrows are more horizontal and curve down. In quadrant 3, the arrows are more vertical and curve down. In quadrant 4, the arrows are more horizontal and curve up. Each quadrant’s arrows merge into the two on either side of it.](images/CNX_Calc_Figure_16_01_217.jpg)

**Solution.** a. $\mathbf{\text{F}}+\mathbf{\text{G}}$

**38.** ![A visual representation of a vector field in two dimensions. The arrows are larger the further away they are from the x axis and y axis in quadrants 2 and 4. The arrows are all at a roughly 90-degree angle. They point up on the right side of the y axis and down on the left side of the y axis.](images/CNX_Calc_Figure_16_01_218.jpg)

### Key Terms

- **conservative field** — a vector field for which there exists a scalar function $f$ such that $\nabla f=\mathbf{\text{F}}$
- **gradient field** — a vector field $\mathbf{\text{F}}$ for which there exists a scalar function $f$ such that $\nabla f=\mathbf{\text{F}};$ in other words, a vector field that is the gradient of a function; such vector fields are also called *conservative*
- **potential function** — a scalar function $f$ such that $\nabla f=\mathbf{\text{F}}$
- **radial field** — a vector field in which all vectors either point directly toward or directly away from the origin; the magnitude of any vector depends only on its distance from the origin
- **rotational field** — a vector field in which the vector at point $(x,y)$ is tangent to a circle with radius $r=\sqrt{{x}^{2}+{y}^{2}};$ in a rotational field, all vectors flow either clockwise or counterclockwise, and the magnitude of a vector depends only on its distance from the origin
- **unit vector field** — a vector field in which the magnitude of every vector is 1
- **vector field** — measured in ${ℝ}^{2},$ an assignment of a vector $\mathbf{\text{F}}(x,y)$ to each point $(x,y)$ of a subset $D$ of ${ℝ}^{2};$ in ${ℝ}^{3},$ an assignment of a vector $\mathbf{\text{F}}(x,y,z)$ to each point $(x,y,z)$ of a subset $D$ of ${ℝ}^{3}$


## 6.2. Line Integrals


**Learning Objectives.**

- Calculate a scalar line integral along a curve.
- Calculate a vector line integral along an oriented curve in space.
- Use a line integral to compute the work done in moving an object along a curve in a vector field.
- Describe the flux and circulation of a vector field.

We are familiar with single-variable integrals of the form ${\int }_{a}^{b}f(x)dx,$ where the domain of integration is an interval $[a,b].$ Such an interval can be thought of as a curve in the *xy*-plane, since the interval defines a line segment with endpoints $(a,0)$ and $(b,0)$—in other words, a line segment located on the *x*-axis. Suppose we want to integrate over *any* curve in the plane, not just over a line segment on the *x*-axis. Such a task requires a new kind of integral, called a *line integral.*

Line integrals have many applications to engineering and physics. They also allow us to make several useful generalizations of the Fundamental Theorem of Calculus. And, they are closely connected to the properties of vector fields, as we shall see.

### Scalar Line Integrals

A *line integral* gives us the ability to integrate multivariable functions and vector fields over arbitrary curves in a plane or in space. There are two types of line integrals: scalar line integrals and vector line integrals. Scalar line integrals are integrals of a scalar function over a curve in a plane or in space. Vector line integrals are integrals of a vector field over a curve in a plane or in space. Let’s look at scalar line integrals first.

A scalar line integral is defined just as a single-variable integral is defined, except that for a scalar line integral, the integrand is a function of more than one variable and the domain of integration is a curve in a plane or in space, as opposed to a curve on the *x*-axis.

For a scalar line integral, we let *C* be a smooth curve in a plane or in space and let $f$ be a function with a domain that includes *C*. We chop the curve into small pieces. For each piece, we choose point *P* in that piece and evaluate $f$ at *P.* (We can do this because all the points in the curve are in the domain of $f.$) We multiply $f(P)$ by the arc length of the piece $\Delta s,$ add the product $f(P)\Delta s$ over all the pieces, and then let the arc length of the pieces shrink to zero by taking a limit. The result is the scalar line integral of the function over the curve.

For a formal description of a scalar line integral, let $C$ be a smooth curve in space given by the parameterization $\mathbf{\text{r}}(t)=\langle x(t),y(t),z(t)\rangle ,$ $a\le t\le b.$ Let $f(x,y,z)$ be a function with a domain that includes curve $C.$ To define the line integral of the function $f$ over $C,$ we begin as most definitions of an integral begin: we chop the curve into small pieces. Partition the parameter interval $[a,b]$ into *n* subintervals $[{t}_{i-1},{t}_{i}]$ of equal width for $\text{l}\le i\le n,$ where ${t}_{0}=a$ and ${t}_{n}=b$ (Figure 6.11). Let ${t}_{i}^{*}$ be a value in the *i*th interval $[{t}_{i-\text{l}},{t}_{i}].$ Denote the endpoints of $\mathbf{\text{r}}({t}_{0}),\mathbf{\text{r}}({t}_{1})\text{,}\dots ,\mathbf{\text{r}}({t}_{n})$ by ${P}_{0}\text{,}\dots ,{P}_{n}.$ Points *Pᵢ* divide curve $C$ into $n$ pieces ${C}_{1},{C}_{2}\text{,}\dots ,{C}_{n,}$ with lengths $\Delta {s}_{1},\Delta {s}_{2}\text{,}\dots ,\Delta {s}_{n},$ respectively. Let ${P}_{i}^{*}$ denote the endpoint of $\mathbf{\text{r}}({t}_{i}^{*})$ for $1\le i\le n.$ Now, we evaluate the function $f$ at point ${P}_{i}^{*}$ for $1\le i\le n.$ Note that ${P}_{i}^{*}$ is in piece ${C}_{i},$ and therefore ${P}_{i}^{*}$ is in the domain of $f.$ Multiply $f({P}_{i}^{*})$ by the length $\Delta {s}_{i}$ of ${C}_{i},$ which gives the area of the “sheet” with base ${C}_{i},$ and height $f({P}_{i}^{*}).$ This is analogous to using rectangles to approximate area in a single-variable integral. Now, we form the sum $\sum_{i=1}^{n}f({P}_{i}^{*})\Delta {s}_{i}.$ Note the similarity of this sum versus a Riemann sum; in fact, this definition is a generalization of a Riemann sum to arbitrary curves in space. Just as with Riemann sums and integrals of form ${\int }_{a}^{b}g(x)dx,$ we define an integral by letting the width of the pieces of the curve shrink to zero by taking a limit. The result is the scalar line integral of $f$ along $C.$

![Curve *C* has been divided into *n* pieces, and a point inside each piece has been chosen.](images/CNX_Calc_Figure_16_02_001.jpg)

You may have noticed a difference between this definition of a scalar line integral and a single-variable integral. In this definition, the arc lengths $\Delta {s}_{1},\Delta {s}_{2}\text{,}\dots ,\Delta {s}_{n}$ aren’t necessarily the same; in the definition of a single-variable integral, the curve in the *x*-axis is partitioned into pieces of equal length. This difference does not have any effect in the limit. As we shrink the arc lengths to zero, their values become close enough that any small difference becomes irrelevant.

> **Definition.** Let $f$ be a function with a domain that includes the smooth curve $C$ that is parameterized by $\mathbf{\text{r}}(t)=\langle x(t),y(t),z(t)\rangle ,$ $a\le t\le b.$ The *scalar line integral* of $f$ along $C$ is
> $${\int }_{C}f(x,y,z)ds=\lim_{n\to \infty }\sum_{i=1}^{n}f({P}_{i}^{*})\Delta {s}_{i}$$
> if this limit exists $({t}_{i}^{*}$ and $\Delta {s}_{i}$ are defined as in the previous paragraphs). If *C* is a planar curve, then *C* can be represented by the parametric equations $x=x(t),y=y(t),$ and $a\le t\le b.$ If *C* is smooth and $f(x,y)$ is a function of two variables, then the scalar line integral of $f$ along *C* is defined similarly as
> $${\int }_{C}f(x,y)ds=\lim_{n\to \infty }\sum_{i=1}^{n}f({P}_{i}^{*})\Delta {s}_{i},$$
> if this limit exists.

If $f$ is a continuous function on a smooth curve *C*, then ${\int }_{C}fds$ always exists. Since ${\int }_{C}fds$ is defined as a limit of Riemann sums, the continuity of $f$ is enough to guarantee the existence of the limit, just as the integral ${\int }_{a}^{b}g(x)dx$ exists if *g* is continuous over $[a,b].$

Before looking at how to compute a line integral, we need to examine the geometry captured by these integrals. Suppose that $f(x,y)\ge 0$ for all points $(x,y)$ on a smooth planar curve $C.$ Imagine taking curve $C$ and projecting it “up” to the surface defined by $f(x,y),$ thereby creating a new curve ${C}^{\prime }$ that lies in the graph of $f(x,y)$ (Figure 6.12). Now we drop a “sheet” from ${C}^{\prime }$ down to the xy-plane. The area of this sheet is ${\int }_{C}f(x,y)ds.$ If $f(x,y)\le 0$ for some points in $C,$ then the value of ${\int }_{C}f(x,y)ds$ is the area above the xy-plane less the area below the xy-plane. (Note the similarity with integrals of the form ${\int }_{a}^{b}g(x)dx.)$

![The area of the blue sheet is ${\int }_{C}f(x,y)ds.$](images/CNX_Calc_Figure_16_02_002.jpg)

From this geometry, we can see that line integral ${\int }_{C}f(x,y)ds$ does not depend on the parameterization $\mathbf{\text{r}}(t)$ of *C*. As long as the curve is traversed exactly once by the parameterization, the area of the sheet formed by the function and the curve is the same. This same kind of geometric argument can be extended to show that the line integral of a three-variable function over a curve in space does not depend on the parameterization of the curve.

**Example 6.14.** *Finding the Value of a Line Integral.* Find the value of integral ${\int }_{C}2ds,$ where $C$ is the upper half of the unit circle.

**Solution.** The integrand is $f(x,y)=2.$ Figure 6.13 shows the graph of $f(x,y)=2,$ curve *C*, and the sheet formed by them. Notice that this sheet has the same area as a rectangle with width $pi$ and length 2. Therefore, ${\int }_{C}2ds=2pi.$

![The sheet that is formed by the upper half of the unit circle in a plane and the graph of $f(x,y)=2.$](images/CNX_Calc_Figure_16_02_003.jpg)

To see that ${\int }_{C}2ds=2pi$ using the definition of line integral, we let $\mathbf{\text{r}}(t)$ be a parameterization of *C*. Then, $f(\mathbf{\text{r}}({t}_{i}))=2$ for any number ${t}_{i}$ in the domain of **r**. Therefore,

$$\begin{matrix}{\int }_{C}fds & =\lim_{n\to \infty }\sum_{i=1}^{n}f(\text{r}({t}_{i}^{*}))\Delta {s}_{i}\\ & =\lim_{n\to \infty }\sum_{i=1}^{n}2\Delta {s}_{i}\\ & =2\lim_{n\to \infty }\sum_{i=1}^{n}\Delta {s}_{i}\\ & =2(\text{length of C})\\ & =2pi.\end{matrix}$$

**Checkpoint 6.13.** Find the value of ${\int }_{C}(x+y)ds,$ where $C$ is the curve parameterized by $x=t,$ $y=t,$ $0\le t\le 1.$

**Solution.** $\sqrt{2}$

**Hint.** Find the shape formed by *C* and the graph of function $f(x,y)=x+y.$

Note that in a scalar line integral, the integration is done with respect to arc length *s*, which can make a scalar line integral difficult to calculate. To make the calculations easier, we can translate ${\int }_{C}fds$ to an integral with a variable of integration that is *t*.

Let $\mathbf{\text{r}}(t)=\langle x(t),y(t),z(t)\rangle$ for $a\le t\le b$ be a parameterization of $C.$ Since we are assuming that $C$ is smooth, $\mathbf{{r}^{\prime }}(t)=\langle {x}^{\prime }(t),{y}^{\prime }(t),{z}^{\prime }(t)\rangle$ is continuous for all $t$ in $[a,b].$ In particular, $x\prime (t),y\prime (t),$ and $z\prime (t)$ exist for all $t$ in $[a,b].$ According to the arc length formula, we have

$$\text{length}({C}_{i})=\Delta {s}_{i}={\int }_{{t}_{i-1}}^{{t}_{i}}\| \mathbf{{r}^{\prime }}(t)\| dt.$$

If width $\Delta {t}_{i}={t}_{i}-{t}_{i-1}$ is small, then function ${\int }_{{t}_{i-1}}^{{t}_{i}}\| \mathbf{{r}^{\prime }}(t)\| dt\approx \| {r}^{\prime }({t}_{i}^{*})\| \Delta {t}_{i},$ $\| \mathbf{{r}^{\prime }}(t)\|$ is almost constant over the interval $[{t}_{i-1},{t}_{i}].$ Therefore,

$${\int }_{{t}_{i-1}}^{{t}_{i}}\| \mathbf{{r}^{\prime }}(t)\| dt\approx \| \mathbf{{r}^{\prime }}({t}_{i}^{*})\| \Delta {t}_{i},$$

and we have

$$\sum_{i=1}^{n}f(\mathbf{\text{r}}({t}_{i}^{*}))\Delta {s}_{i}=\sum_{i=1}^{n}f(\mathbf{\text{r}}({t}_{i}^{*}))\| \mathbf{{r}^{\prime }}({t}_{i}^{*})\| \Delta {t}_{i}.$$

See Figure 6.14.

![If we zoom in on the curve enough by making $\Delta {t}_{i}$ very small, then the corresponding piece of the curve is approximately linear.](images/CNX_Calc_Figure_16_02_004.jpg)

Note that

$$\lim_{n\to \infty }\sum_{i=1}^{n}f(\mathbf{\text{r}}({t}_{i}^{*}))\| \mathbf{{r}^{\prime }}({t}_{i}^{*})\| \Delta {t}_{i}={\int }_{a}^{b}f(\mathbf{\text{r}}(t))\| \mathbf{{r}^{\prime }}(t)\| dt.$$

In other words, as the widths of intervals $[{t}_{i-1},{t}_{i}]$ shrink to zero, the sum $\sum_{i=1}^{n}f(\mathbf{\text{r}}({t}_{i}^{*}))\| \mathbf{{r}^{\prime }}({t}_{i}^{*})\| \Delta {t}_{i}$ converges to the integral ${\int }_{a}^{b}f(\mathbf{\text{r}}(t))\| \mathbf{{r}^{\prime }}(t)\| dt.$ Therefore, we have the following theorem.

> **Evaluating a Scalar Line Integral.** Let $f$ be a continuous function with a domain that includes the smooth curve $C$ with parameterization $\mathbf{\text{r}}(t),a\le t\le b.$ Then
> $${\int }_{C}fds={\int }_{a}^{b}f(\mathbf{\text{r}}(t))\| \mathbf{{r}^{\prime }}(t)\| dt.$$

Although we have labeled Section 6.2 as an equation, it is more accurately considered an approximation because we can show that the left-hand side of Section 6.2 approaches the right-hand side as $n\to \infty .$ In other words, letting the widths of the pieces shrink to zero makes the right-hand sum arbitrarily close to the left-hand sum. Since

$$\| \mathbf{{r}^{\prime }}(t)\| =\sqrt{{(x\prime (t))}^{2}+{(y\prime (t))}^{2}+{(z\prime (t))}^{2},}$$

we obtain the following theorem, which we use to compute scalar line integrals.

> **Scalar Line Integral Calculation.** Let $f$ be a continuous function with a domain that includes the smooth curve *C* with parameterization $\mathbf{\text{r}}(t)=\langle x(t),y(t),z(t)\rangle ,a\le t\le b.$ Then
> $${\int }_{C}f(x,y,z)ds={\int }_{a}^{b}f(\mathbf{\text{r}}(t))\sqrt{{({x}^{\prime }(t))}^{2}+{({y}^{\prime }(t))}^{2}+{({z}^{\prime }(t))}^{2}}dt.$$
> Similarly,
> $${\int }_{C}f(x,y)ds={\int }_{a}^{b}f(\mathbf{\text{r}}(t))\sqrt{{({x}^{\prime }(t))}^{2}+{({y}^{\prime }(t))}^{2}}dt$$
> if *C* is a planar curve and $f$ is a function of two variables.

Note that a consequence of this theorem is the equation $ds=\| \mathbf{{r}^{\prime }}(t)\| dt.$ In other words, the change in arc length can be viewed as a change in the *t* domain, scaled by the magnitude of vector $\mathbf{{r}^{\prime }}(t).$

**Example 6.15.** *Evaluating a Line Integral.* Find the value of integral ${\int }_{C}({x}^{2}+{y}^{2}+z)ds,$ where $C$ is part of the helix parameterized by $\mathbf{\text{r}}(t)=\langle \cos  \;t,\sin  \;t,t\rangle ,$ $0\le t\le 2pi.$

**Solution.** To compute a scalar line integral, we start by converting the variable of integration from arc length *s* to *t*. Then, we can use Section 6.2 to compute the integral with respect to *t*. Note that $f(\mathbf{\text{r}}(t))={\cos  }^{2}t+{\sin  }^{2}t+t=1+t$ and

$$\begin{matrix}\sqrt{{({x}^{\prime }(t))}^{2}+{({y}^{\prime }(t))}^{2}+{({z}^{\prime }(t))}^{2}} & =\sqrt{{(-\sin  (t))}^{2}+{\cos  }^{2}(t)+1}\\ & =\sqrt{2}.\end{matrix}$$

Therefore,

$${\int }_{C}({x}^{2}+{y}^{2}+z)ds={\int }_{0}^{2pi}(1+t)\sqrt{2}dt.$$

Notice that Section 6.2 translated the original difficult line integral into a manageable single-variable integral. Since

$$\begin{matrix}{\int }_{0}^{2pi}(1+t)\sqrt{2}dt & ={[\sqrt{2}t+\frac{\sqrt{2}{t}^{2}}{2}]}_{0}^{2pi}\\ & =2\sqrt{2}pi+2\sqrt{2}{pi}^{2},\end{matrix}$$

we have

$${\int }_{C}({x}^{2}+{y}^{2}+z)ds=2\sqrt{2}pi+2\sqrt{2}{pi}^{2}.$$

**Checkpoint 6.14.** Evaluate ${\int }_{C}({x}^{2}+{y}^{2}+z)ds,$ where *C* is the curve with parameterization $\text{r}(t)=\langle \sin  (3t),\cos  (3t)\text{,t}\rangle ,0\le t\le 2\mathrm{π}.$

**Solution.** $2\sqrt{10}\mathrm{π}+2\sqrt{10}{\mathrm{π}}^{2}$

**Hint.** Use the two-variable version of Section 6.2.

**Example 6.16.** *Independence of Parameterization.* Find the value of integral ${\int }_{C}({x}^{2}+{y}^{2}+z)ds,$ where $C$ is part of the helix parameterized by $\mathbf{\text{r}}(t)=\langle \cos  (2t),\sin  (2t),2t\rangle ,0\le t\le pi.$ Notice that this function and curve are the same as in the previous example; the only difference is that the curve has been reparameterized so that time runs twice as fast.

**Solution.** As with the previous example, we use Section 6.2 to compute the integral with respect to *t*. Note that $f(\mathbf{\text{r}}(t))={\cos  }^{2}(2t)+{\sin  }^{2}(2t)+2t=2t+1$ and

$$\begin{matrix}\sqrt{{({x}^{'}(t))}^{2}+{({y}^{'}(t))}^{2}+{(z'(t))}^{2}} & =\sqrt{{\left( \text{-2sin}\left( \text{2}t \right) \right)}^{2}+{\left( 2\cos  \left( \text{2}t \right) \right)}^{2}+{2}^{2}}\\ & \sqrt{4{\sin  }^{2}\left( 2t \right)+4{\cos  }^{2}\left( 2t \right)+4}\\ & =2\sqrt{2}\end{matrix}$$

so we have

$$\begin{matrix}{\int }_{C}({x}^{2}+{y}^{2}+z)ds & =2\sqrt{2}{\int }_{0}^{pi}(1+2t)dt\\ & =2\sqrt{2}{[t+{t}^{2}]}_{0}^{pi}\\ & =2\sqrt{2}(pi+{pi}^{2}).\end{matrix}$$

Notice that this agrees with the answer in the previous example. Changing the parameterization did not change the value of the line integral. Scalar line integrals are independent of parameterization, as long as the curve is traversed exactly once by the parameterization.

**Checkpoint 6.15.** Evaluate line integral ${\int }_{C}({x}^{2}+yz)ds,$ where $C$ is the line with parameterization $\mathbf{\text{r}}(t)=\langle 2t,5t,-t\rangle ,0\le t\le 10.$ Reparameterize *C* with parameterization $\mathbf{\text{s}}(t)=\langle 4t,10t,-2t\rangle ,0\le t\le 5,$ recalculate line integral ${\int }_{C}({x}^{2}+yz)ds,$ and notice that the change of parameterization had no effect on the value of the integral.

**Solution.** Both line integrals equal $-\frac{1000\sqrt{30}}{3}.$

**Hint.** Use Section 6.2.

Now that we can evaluate line integrals, we can use them to calculate arc length. If $f(x,y,z)=1,$ then

$$\begin{matrix}{\int }_{C}f(x,y,z)ds & =\lim_{n\to \infty }\sum_{i=1}^{n}f({P}_{i}^{*})\Delta {s}_{i}\\ & =\lim_{n\to \infty }\sum_{i=1}^{n}\Delta {s}_{i}\\ & =\lim_{n\to \infty }\text{length}(C)\\ & =\text{length}(C).\end{matrix}$$

Therefore, ${\int }_{C}1ds$ is the arc length of $C.$

**Example 6.17.** *Calculating Arc Length.* A wire has a shape that can be modeled with the parameterization $\text{r}(t)=\langle \cos  \;t,\sin  \;t,\frac{2}{3}{t}^{3/2}\rangle ,0\le t\le 4pi.$ Find the length of the wire.

**Solution.** The length of the wire is given by ${\int }_{C}1ds,$ where *C* is the curve with parameterization **r**. Therefore,

$$\begin{matrix}\text{The length of the wire} & ={\int }_{C}1ds\\ & ={\int }_{0}^{4pi}\| \mathbf{{r}^{\prime }}(t)\| dt\\ & ={\int }_{0}^{4pi}\sqrt{{(-\sin  \;t)}^{2}+{\cos  }^{2}t+t}dt\\ & ={\int }_{0}^{4pi}\sqrt{1+t}dt\\ & ={[\frac{2{(1+t)}^{3\text{/}2}}{3}]}_{0}^{4pi}\\ & =\frac{2}{3}({(1+4pi)}^{3\text{/}2}-1).\end{matrix}$$

**Checkpoint 6.16.** Find the length of a wire with parameterization $\mathbf{\text{r}}(t)=\langle 3t+1,4-2t,5+2t\rangle ,0\le t\le 4.$

**Solution.** $4\sqrt{17}$

**Hint.** Find the line integral of one over the corresponding curve.

### Vector Line Integrals

The second type of line integrals are vector line integrals, in which we integrate along a curve through a vector field. For example, let

$$\mathbf{\text{F}}(x,y,z)=P(x,y,z)\mathbf{\text{i}}+Q(x,y,z)\mathbf{\text{j}}+R(x,y,z)\mathbf{\text{k}}$$

be a continuous vector field in ${ℝ}^{3}$ that represents a force on a particle, and let *C* be a smooth curve in ${ℝ}^{3}$ contained in the domain of $\mathbf{\text{F}}.$ How would we compute the work done by $\mathbf{\text{F}}$ in moving a particle along *C*?

To answer this question, first note that a particle could travel in two directions along a curve: a forward direction and a backward direction. The work done by the vector field depends on the direction in which the particle is moving. Therefore, we must specify a direction along curve *C*; such a specified direction is called an *orientation of a curve*. The specified direction is the *positive* direction along *C*; the opposite direction is the *negative* direction along *C*. When *C* has been given an orientation, *C* is called an *oriented curve* (Figure 6.15). The work done on the particle depends on the direction along the curve in which the particle is moving.

A *closed curve* is one for which there exists a parameterization $\mathbf{\text{r}}(t),$ $a\le t\le b,$ such that $\mathbf{\text{r}}(a)=\mathbf{\text{r}}(b),$ and the curve is traversed exactly once. In other words, the parameterization is one-to-one on the domain $(a,b).$

![(a) An oriented curve between two points. (b) A closed oriented curve.](images/CNX_Calc_Figure_16_02_005.jpg)

Let $\mathbf{\text{r}}(t)$ be a parameterization of *C* for $a\le t\le b$ such that the curve is traversed exactly once by the particle and the particle moves in the positive direction along *C*. Divide the parameter interval $[a,b]$ into *n* subintervals $[{t}_{i-1},{t}_{i}],0\le i\le n,$ of equal width. Denote the endpoints of $\mathbf{\text{r}}({t}_{0}),\mathbf{\text{r}}({t}_{1})\text{,}\dots ,\mathbf{\text{r}}({t}_{n})$ by ${P}_{0}\text{,}\dots ,{P}_{n}.$ Points *Pᵢ* divide *C* into *n* pieces. Denote the length of the piece from *Pᵢ−₁* to *Pᵢ* by $\Delta {s}_{i}.$ For each *i*, choose a value ${t}_{i}^{*}$ in the subinterval $[{t}_{i-1},{t}_{i}].$ Then, the endpoint of $\mathbf{\text{r}}({t}_{i}^{*})$ is a point in the piece of *C* between ${P}_{i-1}$ and *Pᵢ* (Figure 6.16). If $\Delta {s}_{i}$ is small, then as the particle moves from ${P}_{i-1}$ to ${P}_{i}$ along *C*, it moves approximately in the direction of $\mathbf{\text{T}}({P}_{i}),$ the unit tangent vector at the endpoint of $\mathbf{\text{r}}({t}_{i}^{*}).$ Let ${P}_{i}^{*}$ denote the endpoint of $\mathbf{\text{r}}({t}_{i}^{*}).$ Then, the work done by the force vector field in moving the particle from ${P}_{i-1}$ to *Pᵢ* is $\mathbf{\text{F}}({P}_{i}^{*})\cdot  (\Delta {s}_{i}\mathbf{\text{T}}({P}_{i}^{*})),$ so the total work done along *C* is

$$\sum_{i=1}^{n}\mathbf{\text{F}}({P}_{i}^{*})\cdot  (\Delta {s}_{i}\mathbf{\text{T}}({P}_{i}^{*}))=\sum_{i=1}^{n}\mathbf{\text{F}}({P}_{i}^{*})\cdot  \mathbf{\text{T}}({P}_{i}^{*})\Delta {s}_{i}.$$

![Curve *C* is divided into *n* pieces, and a point inside each piece is chosen. The dot product of any tangent vector in the *i*th piece with the corresponding vector **F** is approximated by $\mathbf{\text{F}}({P}_{i}^{*})\cdot  \mathbf{\text{T}}({P}_{i}^{*}).$](images/CNX_Calc_Figure_16_02_006.jpg)

Letting the arc length of the pieces of *C* get arbitrarily small by taking a limit as $n\to \infty$ gives us the work done by the field in moving the particle along *C*. Therefore, the work done by **F** in moving the particle in the positive direction along *C* is defined as

$$W={\int }_{C}\mathbf{\text{F}}\cdot  \mathbf{\text{T}}ds,$$

which gives us the concept of a vector line integral.

> **Definition.** The *vector line integral* of vector field **F** along oriented smooth curve *C* is
> $${\int }_{C}\mathbf{\text{F}}\cdot  \mathbf{\text{T}}ds=\lim_{n\to \infty }\sum_{i=1}^{n}\mathbf{\text{F}}({P}_{i}^{*})\cdot  \mathbf{\text{T}}({P}_{i}^{*})\Delta {s}_{i}$$
> if that limit exists.

With scalar line integrals, neither the orientation nor the parameterization of the curve matters. As long as the curve is traversed exactly once by the parameterization, the value of the line integral is unchanged. With vector line integrals, the orientation of the curve does matter. If we think of the line integral as computing work, then this makes sense: if you hike up a mountain, then the gravitational force of Earth does negative work on you. If you walk down the mountain by the exact same path, then Earth’s gravitational force does positive work on you. In other words, reversing the path changes the work value from negative to positive in this case. Note that if *C* is an oriented curve, then we let −*C* represent the same curve but with opposite orientation.

As with scalar line integrals, it is easier to compute a vector line integral if we express it in terms of the parameterization function **r** and the variable *t*. To translate the integral ${\int }_{C}\mathbf{\text{F}}\cdot  \mathbf{\text{T}}ds$ in terms of *t*, note that unit tangent vector **T** along *C* is given by $\mathbf{\text{T}}=\frac{\mathbf{{r}^{\prime }}(t)}{\| \mathbf{{r}^{\prime }}(t)\| }$ (assuming $\| \mathbf{{r}^{\prime }}(t)\| \ne 0).$ Since $ds=\| \mathbf{{r}^{\prime }}(t)\| dt,$ as we saw when discussing scalar line integrals, we have

$$\mathbf{\text{F}}\cdot  \mathbf{\text{T}}ds=\mathbf{\text{F}}(\mathbf{\text{r}}(t))\cdot  \frac{\mathbf{{r}^{\prime }}(t)}{\| \mathbf{{r}^{\prime }}(t)\| }\| \mathbf{{r}^{\prime }}(t)\| dt=\mathbf{\text{F}}(\mathbf{\text{r}}(t))\cdot  \mathbf{{r}^{\prime }}(t)dt.$$

Thus, we have the following formula for computing vector line integrals:

$${\int }_{C}\mathbf{\text{F}}\cdot  \mathbf{\text{T}}ds={\int }_{a}^{b}\mathbf{\text{F}}(\mathbf{\text{r}}(t))\cdot  \mathbf{{r}^{\prime }}(t)dt.$$

Because of Section 6.2, we often use the notation ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}$ for the line integral ${\int }_{C}\mathbf{\text{F}}\cdot  \mathbf{\text{T}}ds.$

If $\mathbf{\text{r}}(t)=\langle x(t),y(t),z(t)\rangle ,$ then *d***r** denotes vector  differential $\langle {x}^{\prime }(t),{y}^{\prime }(t),{z}^{\prime }(t)\rangle dt.$

**Example 6.18.** *Evaluating a Vector Line Integral.* Find the value of integral ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}},$ where $C$ is the semicircle parameterized by $\mathbf{\text{r}}(t)=\langle \cos  \;t,\sin  \;t\rangle ,$ $0\le t\le pi$ and $\mathbf{\text{F}}=\langle -y,x\rangle .$

**Solution.** We can use Section 6.2 to convert the variable of integration from *r* to *t*. We then have

$$\mathbf{\text{F}}(\mathbf{\text{r}}(t))=\langle -\sin  \;t,\cos  \;t\rangle \;\text{and}\;\mathbf{{r}^{\prime }}(t)=\langle -\sin  \;t,\cos  \;t\rangle .$$

Therefore,

$$\begin{matrix}{\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}} & ={\int }_{0}^{pi}\langle -\sin  \;t,\cos  \;t\rangle \cdot  \langle -\sin  \;t,\cos  \;t\rangle dt\\ & ={\int }_{0}^{pi}{\sin  }^{2}t+{\cos  }^{2}tdt\\ & ={\int }_{0}^{pi}1dt=pi.\end{matrix}$$

See Figure 6.17.

![This figure shows curve $\mathbf{\text{r}}(t)=\langle \cos  \;t,\sin  \;t\rangle ,0\le t\le pi$ in vector field $\mathbf{\text{F}}=\langle -y,x\rangle .$](images/CNX_Calc_Figure_16_02_007.jpg)

**Example 6.19.** *Reversing Orientation.* Find the value of integral ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}},$ where $C$ is the semicircle parameterized by $\mathbf{\text{r}}(t)=\langle \cos  \;(t+pi),\sin  \;t\rangle ,0\le t\le pi$ and $\mathbf{\text{F}}=\langle -y,x\rangle .$

**Solution.** Notice that this is the same problem as Example 6.18, except the orientation of the curve has been reversed. In this example, the parameterization starts at $\mathbf{\text{r}}(0)=\langle -1,0\rangle$ and ends at $\mathbf{\text{r}}(pi)=\langle 1,0\rangle .$ By Section 6.2,

$$\begin{matrix}{\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}} & ={\int }_{0}^{pi}\langle -\sin  \;t,\cos  \;(t+pi)\rangle \cdot  \langle -\sin  \;(t+pi),\cos  \;t\rangle dt\\ & ={\int }_{0}^{pi}\langle -\sin  \;t,-\cos  \;t\rangle \cdot  \langle \sin  \;t,\cos  \;t\rangle dt\\ & ={\int }_{0}^{pi}(-{\sin  }^{2}t-{\cos  }^{2}t)dt\\ & ={\int }_{0}^{pi}-1dt\\ & =-pi.\end{matrix}$$

Notice that this is the negative of the answer in Example 6.18. It makes sense that this answer is negative because the orientation of the curve goes against the “flow” of the vector field.

Let *C* be an oriented curve and let −*C* denote the same curve but with the orientation reversed. Then, the previous two examples illustrate the following fact:

$${\int }_{-C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}=-{\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}.$$

That is, reversing the orientation of a curve changes the sign of a line integral.

**Checkpoint 6.17.** Let $\mathbf{\text{F}}=x\mathbf{\text{i}}+y\mathbf{\text{j}}$ be a vector field and let *C* be the curve with parameterization $\langle t,{t}^{2}\rangle$ for $0\le t\le 2.$ Which is greater: ${\int }_{C}\mathbf{\text{F}}\cdot  \mathbf{\text{T}}ds$ or ${\int }_{-C}\mathbf{\text{F}}\cdot  \mathbf{\text{T}}ds?$

**Solution.** ${\int }_{C}\mathbf{\text{F}}\cdot  \mathbf{\text{T}}ds$

**Hint.** Imagine moving along the path and computing the dot product $\mathbf{\text{F}}\cdot  \mathbf{\text{T}}$ as you go.

Another standard notation for integral ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}$ is ${\int }_{C}Pdx+Qdy+Rdz.$ In this notation, *P*, *Q*, and *R* are functions, and we think of *d***r** as vector $\langle dx,dy,dz\rangle .$ To justify this convention, recall that $d\mathbf{\text{r}}=\mathbf{\text{T}}ds=\mathbf{{r}^{\prime }}(t)dt=\langle \frac{dx}{dt},\frac{dy}{dt},\frac{dz}{dt}\rangle dt.$ Therefore,

$$\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}=\langle P,Q,R\rangle \cdot  \langle dx,dy,dz\rangle =Pdx+Qdy+Rdz.$$

If $d\mathbf{\text{r}}=\langle dx,dy,dz\rangle ,$ then $\frac{d\mathbf{\text{r}}}{dt}=\langle \frac{dx}{dt},\frac{dy}{dt},\frac{dz}{dt}\rangle ,$ which implies that $d\mathbf{\text{r}}=\langle \frac{dx}{dt},\frac{dy}{dt},\frac{dz}{dt}\rangle dt.$ Therefore

$$\begin{matrix}{\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}} & ={\int }_{C}Pdx+Qdy+Rdz\\ & =\int (P(\mathbf{\text{r}}(t))\frac{dx}{dt}+Q(\mathbf{\text{r}}(t))\frac{dy}{dt}+R(\mathbf{\text{r}}(t))\frac{dz}{dt})dt.\end{matrix}$$

**Example 6.20.** *Finding the Value of an Integral of the Form ${\int }_{C}Pdx+Qdy+Rdz$.* Find the value of integral ${\int }_{C}zdx+xdy+ydz,$ where *C* is the curve parameterized by $\mathbf{\text{r}}(t)=\langle {t}^{2},\sqrt{t},t\rangle ,1\le t\le 4.$

**Solution.** As with our previous examples, to compute this line integral we should perform a change of variables to write everything in terms of *t*. In this case, Section 6.2 allows us to make this change:

$$\begin{matrix}{\int }_{C}zdx+xdy+ydz & ={\int }_{1}^{4}(t(2t)+{t}^{2}(\frac{1}{2\sqrt{t}})+\sqrt{t})dt\\ & ={\int }_{1}^{4}(2{t}^{2}+\frac{{t}^{3\text{/}2}}{2}+\sqrt{t})dt\\ & ={[\frac{2{t}^{3}}{3}+\frac{{t}^{5\text{/}2}}{5}+\frac{2{t}^{3\text{/}2}}{3}]}_{t=1}^{t=4}\\ & =\frac{793}{15}.\end{matrix}$$

**Checkpoint 6.18.** Find the value of ${\int }_{C}4xdx+zdy+4{y}^{2}dz,$ where $C$ is the curve parameterized by $\mathbf{\text{r}}(t)=\langle 4\;\cos  (2t),2\;\sin  (2t),3\rangle ,0\le t\le \frac{pi}{4}.$

**Solution.** $-26$

**Hint.** Write the integral in terms of *t* using Section 6.2.

We have learned how to integrate smooth oriented curves. Now, suppose that *C* is an oriented curve that is not smooth, but can be written as the union of finitely many smooth curves. In this case, we say that *C* is a *piecewise smooth curve*. To be precise, curve *C* is piecewise smooth if *C* can be written as a union of *n* smooth curves ${C}_{1},{C}_{2}\text{,}\dots ,{C}_{n}$ such that the endpoint of ${C}_{i}$ is the starting point of ${C}_{i+1}$ (Figure 6.18). When curves ${C}_{i}$ satisfy the condition that the endpoint of ${C}_{i}$ is the starting point of ${C}_{i+1},$ we write their union as ${C}_{1}+{C}_{2}+\cdots +{C}_{n}.$

![The union of ${C}_{1},{C}_{2},{C}_{3}$ is a piecewise smooth curve.](images/CNX_Calc_Figure_16_02_008.jpg)

The next theorem summarizes several key properties of vector line integrals.

> **Properties of Vector Line Integrals.** Let **F** and **G** be continuous vector fields with domains that include the oriented smooth curve *C*. Then
> 1. ${\int }_{C}(\mathbf{\text{F}}+\mathbf{\text{G}})\cdot  d\mathbf{\text{r}}={\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}+{\int }_{C}\mathbf{\text{G}}\cdot  d\mathbf{\text{r}}$
> 2. ${\int }_{C}k\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}=k{\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}},$ where *k* is a constant
> 3. ${\int }_{-C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}=-{\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}$
> 4. Suppose instead that *C* is a piecewise smooth curve in the domains of **F** and **G**, where $C={C}_{1}+{C}_{2}+\cdots +{C}_{n}$ and ${C}_{1},{C}_{2}\text{,}\dots ,{C}_{n}$ are smooth curves such that the endpoint of ${C}_{i}$ is the starting point of ${C}_{i+1}.$ Then
>   $${\int }_{C}\text{F}\cdot  d\text{r}={\int }_{{C}_{1}}\text{F}\cdot  d\text{r}+{\int }_{{C}_{2}}\text{F}\cdot  d\text{r}+\cdots +{\int }_{{C}_{n}}\text{F}\cdot  d\text{r}.$$

Notice the similarities between these items and the properties of single-variable integrals. Properties i. and ii. say that line integrals are linear, which is true of single-variable integrals as well. Property iii. says that reversing the orientation of a curve changes the sign of the integral. If we think of the integral as computing the work done on a particle traveling along *C*, then this makes sense. If the particle moves backward rather than forward, then the value of the work done has the opposite sign. This is analogous to the equation ${\int }_{a}^{b}f(x)dx=-{\int }_{b}^{a}f(x)dx.$ Finally, if $[{a}_{1},{a}_{2}],[{a}_{2},{a}_{3}]\text{,}\dots ,[{a}_{n-1},{a}_{n}]$ are intervals, then

$${\int }_{{a}_{1}}^{{a}_{n}}f(x)dx={\int }_{{a}_{1}}^{{a}_{2}}f(x)dx+{\int }_{{a}_{2}}^{{a}_{3}}f(x)dx+\cdots +{\int }_{{a}_{n-1}}^{{a}_{n}}f(x)dx,$$

which is analogous to property iv.

**Example 6.21.** *Using Properties to Compute a Vector Line Integral.* Find the value of integral ${\int }_{C}\mathbf{\text{F}}\cdot  \mathbf{\text{T}}ds,$ where *C* is the rectangle (oriented counterclockwise) in a plane with vertices $(0,0),(2,0),(2,1),\;\text{and}\;(0,1),$ and where $\mathbf{\text{F}}=\langle x-2y,y-x\rangle$ (Figure 6.19).

![Rectangle and vector field for Example 6.21.](images/CNX_Calc_Figure_16_02_009.jpg)

**Solution.** Note that curve *C* is the union of its four sides, and each side is smooth. Therefore *C* is piecewise smooth. Let ${C}_{1}$ represent the side from $(0,0)$ to $(2,0),$ let ${C}_{2}$ represent the side from $(2,0)$ to $(2,1),$ let ${C}_{3}$ represent the side from $(2,1)$ to $(0,1),$ and let ${C}_{4}$ represent the side from $(0,1)$ to $(0,0)$ (Figure 6.19). Then,

$${\int }_{C}\mathbf{\text{F}}\cdot  \mathbf{\text{T}}d\mathbf{\text{r}}={\int }_{{C}_{1}}\mathbf{\text{F}}\cdot  \mathbf{\text{T}}d\mathbf{\text{r}}+{\int }_{{C}_{2}}\mathbf{\text{F}}\cdot  \mathbf{\text{T}}d\mathbf{\text{r}}+{\int }_{{C}_{3}}\mathbf{\text{F}}\cdot  \mathbf{\text{T}}d\mathbf{\text{r}}+{\int }_{{C}_{4}}\mathbf{\text{F}}\cdot  \mathbf{\text{T}}d\mathbf{\text{r}}.$$

We want to compute each of the four integrals on the right-hand side using Section 6.2. Before doing this, we need a parameterization of each side of the rectangle. Here are four parameterizations (note that they traverse *C* counterclockwise):

$$\begin{matrix}{C}_{1}:\langle t,0\rangle ,0\le t\le 2\\{C}_{2}:\langle 2,t\rangle ,0\le t\le 1\\{C}_{3}:\langle 2-t,1\rangle ,0\le t\le 2\\{C}_{4}:\langle 0,1-t\rangle ,0\le t\le 1.\end{matrix}$$

Therefore,

$$\begin{matrix}{\int }_{{C}_{1}}\text{F}\cdot  \text{T}d\text{r} & ={\int }_{0}^{2}\text{F}(\text{r}(t))\cdot  {\mathbf{r}}^{'}(t)dt\\ & ={\int }_{0}^{2}\langle t-2(0),0-t\rangle \cdot  \langle 1,0\rangle dt={\int }_{0}^{2}tdt\\ & ={[\frac{{t}^{2}}{2}]}_{0}^{2}=2.\end{matrix}$$

Notice that the value of this integral is positive, which should not be surprising. As we move along curve *C₁* from left to right, our movement flows in the general direction of the vector field itself. At any point along *C₁*, the tangent vector to the curve and the corresponding vector in the field form an angle that is less than 90°. Therefore, the tangent vector and the force vector have a positive dot product all along *C₁*, and the line integral will have positive value.

The calculations for the three other line integrals are done similarly:

$$\begin{matrix}{\int }_{{C}_{2}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}} & ={\int }_{0}^{1}\langle 2-2t,t-2\rangle \cdot  \langle 0,1\rangle dt\\ & ={\int }_{0}^{1}(t-2)dt\\ & ={[\frac{{t}^{2}}{2}-2t]}_{0}^{1}=-\frac{3}{2},\end{matrix}$$

$$\begin{matrix}{\int }_{{C}_{3}}\mathbf{\text{F}}\cdot  \mathbf{\text{T}}ds & ={\int }_{0}^{2}\langle (2-t)-2,1-(2-t)\rangle \cdot  \langle -1,0\rangle dt\\ & ={\int }_{0}^{2}tdt=2,\end{matrix}$$

and

$$\begin{matrix}{\int }_{{C}_{4}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}} & ={\int }_{0}^{1}\langle -2(1-t),1-t\rangle \cdot  \langle 0,-1\rangle dt\\ & ={\int }_{0}^{1}(t-1)dt\\ & ={[\frac{{t}^{2}}{2}-t]}_{0}^{1}=-\frac{1}{2}.\end{matrix}$$

Thus, we have ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}=2.$

**Checkpoint 6.19.** Calculate line integral ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}},$ where **F** is vector field $\langle {y}^{2},2xy+1\rangle$ and *C* is a triangle with vertices $(0,0),$ $(4,0),$ and $(0,5),$ oriented counterclockwise.

**Solution.** 0

**Hint.** Write the triangle as a union of its three sides, then calculate three separate line integrals.

### Applications of Line Integrals

Scalar line integrals have many applications. They can be used to calculate the length or mass of a wire, the surface area of a sheet of a given height, or the electric potential of a charged wire given a linear charge density. Vector line integrals are extremely useful in physics. They can be used to calculate the work done on a particle as it moves through a force field, or the flow rate of a fluid across a curve. Here, we calculate the mass of a wire using a scalar line integral and the work done by a force using a vector line integral.

Suppose that a piece of wire is modeled by curve *C* in space. The mass per unit length (the linear density) of the wire is a continuous function $rho(x,y,z).$ We can calculate the total mass of the wire using the scalar line integral ${\int }_{C}rho(x,y,z)ds.$ The reason is that mass is density multiplied by length, and therefore the density of a small piece of the wire can be approximated by $rho(x*,y*,z*)\Delta s$ for some point $(x*,y*,z*)$ in the piece. Letting the length of the pieces shrink to zero with a limit yields the line integral ${\int }_{C}rho(x,y,z)ds.$

**Example 6.22.** *Calculating the Mass of a Wire.* Calculate the mass of a spring in the shape of a curve parameterized by $\langle t,2\;\cos  \;t,2\;\sin  \;t\rangle ,$ $0\le t\le \frac{pi}{2},$ with a density function given by $rho(x,y,z)={e}^{x}+yz$ kg/m (Figure 6.20).

![The wire from Example 6.22.](images/CNX_Calc_Figure_16_02_010.jpg)

**Solution.** To calculate the mass of the spring, we must find the value of the scalar line integral ${\int }_{C}({e}^{x}+yz)ds,$ where *C* is the given helix. To calculate this integral, we write it in terms of *t* using Section 6.2:

$$\begin{matrix}{\int }_{C}{e}^{x}+yzds & ={\int }_{0}^{pi\text{/}2}(({e}^{t}+4\;\cos  \;t\;\sin  \;t)\sqrt{1+{(-2\;\cos  \;t)}^{2}+{(2\;\sin  \;t)}^{2}})dt\\ & ={\int }_{0}^{pi\text{/}2}(({e}^{t}+4\;\cos  \;t\;\sin  \;t)\sqrt{5})dt\\ & =\sqrt{5}{[{e}^{t}+2\;{\sin  }^{2}t]}_{t=0}^{t=pi\text{/}2}\\ & =\sqrt{5}({e}^{pi\text{/}2}+1).\end{matrix}$$

Therefore, the mass is $\sqrt{5}({e}^{pi\text{/}2}+1)$ kg.

**Checkpoint 6.20.** Calculate the mass of a spring in the shape of a helix parameterized by $\mathbf{\text{r}}(t)=\langle \cos  \;t,\sin  \;t,t\rangle ,0\le t\le 6pi,$ with a density function given by $rho(x,y,z)=x+y+z$ kg/m.

**Solution.** $18\sqrt{2}{pi}^{2}$ kg

**Hint.** Calculate the line integral of $rho$ over the curve with parameterization **r**.

When we first defined vector line integrals, we used the concept of work to motivate the definition. Therefore, it is not surprising that calculating the work done by a vector field representing a force is a standard use of vector line integrals. Recall that if an object moves along curve *C* in force field **F**, then the work required to move the object is given by ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}.$

**Example 6.23.** *Calculating Work.* How much work is required to move an object in vector force field $\mathbf{\text{F}}=\langle yz,xy,xz\rangle$ along path $\mathbf{\text{r}}(t)=\langle {t}^{2},t,{t}^{4}\rangle ,$ $0\le t\le 1?$ See Figure 6.21.

**Solution.** Let *C* denote the given path. We need to find the value of ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}.$ To do this, we use Section 6.2:

$$\begin{matrix}{\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}} & ={\int }_{0}^{1}(\langle {t}^{5},{t}^{3},{t}^{6}\rangle \cdot  \langle 2t,1,4{t}^{3}\rangle )dt\\ & ={\int }_{0}^{1}(2{t}^{6}+{t}^{3}+4{t}^{9})dt\\ & ={[\frac{2{t}^{7}}{7}+\frac{{t}^{4}}{4}+\frac{2{t}^{10}}{5}]}_{t=0}^{t=1}=\frac{131}{140}.\end{matrix}$$

![The curve and vector field for Example 6.23.](images/CNX_Calc_Figure_16_02_011.jpg)

### Flux and Circulation

We close this section by discussing two key concepts related to line integrals: flux across a plane curve and circulation along a plane curve. Flux is used in applications to calculate fluid flow across a curve, and the concept of circulation is important for characterizing conservative gradient fields in terms of line integrals. Both these concepts are used heavily throughout the rest of this chapter. The idea of flux is especially important for Green’s theorem, and in higher dimensions for Stokes’ theorem and the divergence theorem.

Let *C* be a plane curve and let **F** be a vector field in the plane. Imagine *C* is a membrane across which fluid flows, but *C* does not impede the flow of the fluid. In other words, *C* is an idealized membrane invisible to the fluid. Suppose **F** represents the velocity field of the fluid. How could we quantify the rate at which the fluid is crossing *C*?

Recall that the line integral of **F** along *C* is ${\int }_{C}\mathbf{\text{F}}\cdot  \mathbf{\text{T}}ds$—in other words, the line integral is the dot product of the vector field with the unit tangential vector with respect to arc length. If we replace the unit tangential vector with unit normal vector $\mathbf{\text{N}}(t)$ and instead compute integral ${\int }_{C}\mathbf{\text{F}}\cdot  \mathbf{\text{N}}ds,$ we determine the flux across *C*. To be precise, the definition of integral ${\int }_{C}\mathbf{\text{F}}\cdot  \mathbf{\text{N}}ds$ is the same as integral ${\int }_{C}\mathbf{\text{F}}\cdot  \mathbf{\text{T}}ds,$ except the **T** in the Riemann sum is replaced with **N**. Therefore, the flux across *C* is defined as

$${\int }_{C}\mathbf{\text{F}}\cdot  \mathbf{\text{N}}ds=\lim_{n\to \infty }\sum_{i=1}^{n}\mathbf{\text{F}}({P}_{i}^{*})\cdot  \mathbf{\text{N}}({P}_{i}^{*})\Delta {s}_{i},$$

where ${P}_{i}^{*}$ and $\Delta {s}_{i}$ are defined as they were for integral ${\int }_{C}\mathbf{\text{F}}\cdot  \mathbf{\text{T}}ds.$ Therefore, a flux integral is an integral that is *perpendicular* to a vector line integral, because **N** and **T** are perpendicular vectors.

If **F** is a velocity field of a fluid and *C* is a curve that represents a membrane, then the flux of **F** across *C* is the quantity of fluid flowing across *C* per unit time, or the rate of flow.

More formally, let *C* be a plane curve parameterized by $\mathbf{\text{r}}(t)=\langle x(t),y(t)\rangle ,$ $a\le t\le b.$ Let $\mathbf{\text{n}}(t)=\langle {y}^{\prime }(t),-{x}^{\prime }(t)\rangle$ be the vector that is normal to *C* at the endpoint of $\mathbf{\text{r}}(t)$ and points to the right as we traverse *C* in the positive direction (Figure 6.22). Then, $\mathbf{\text{N}}(t)=\frac{\mathbf{\text{n}}(t)}{\| \mathbf{\text{n}}(t)\| }$ is the unit normal vector to *C* at the endpoint of $\mathbf{\text{r}}(t)$ that points to the right as we traverse *C*.

> **Definition.** The *flux* of **F** across *C* is line integral ${\int }_{C}\mathbf{\text{F}}\cdot  \frac{\mathbf{\text{n}}(t)}{\| \mathbf{\text{n}}(t)\| }ds.$

![The flux of vector field **F** across curve *C* is computed by an integral similar to a vector line integral.](images/CNX_Calc_Figure_16_02_012.jpg)

We now give a formula for calculating the flux across a curve. This formula is analogous to the formula used to calculate a vector line integral (see Section 6.2).

> **Calculating Flux across a Curve.** Let **F** be a vector field and let *C* be a smooth curve with parameterization $\mathbf{\text{r}}(t)=\langle x(t),y(t)\rangle ,a\le t\le b.$ Let $\mathbf{\text{n}}(t)=\langle {y}^{\prime }(t),-{x}^{\prime }(t)\rangle .$ The flux of **F** across *C* is
> $${\int }_{C}\mathbf{\text{F}}\cdot  \mathbf{\text{N}}ds={\int }_{a}^{b}\mathbf{\text{F}}(\mathbf{\text{r}}(t))\cdot  \mathbf{\text{n}}(t)dt$$

#### Proof

The proof of Section 6.2 is similar to the proof of Section 6.2. Before deriving the formula, note that $\| \mathbf{\text{n}}(t)\| =\| \langle y\prime (t),-x\prime (t)\rangle \| =\sqrt{{(y\prime (t))}^{2}+{(x\prime (t))}^{2}}=\| \mathbf{{r}^{\prime }}(t)\| .$ Therefore,

$$\begin{matrix}{\int }_{C}\mathbf{\text{F}}\cdot  \mathbf{\text{N}}ds & ={\int }_{C}\mathbf{\text{F}}\cdot  \frac{\mathbf{\text{n}}(t)}{\| \mathbf{\text{n}}(t)\| }ds\\ & ={\int }_{a}^{b}\mathbf{\text{F}}\cdot  \frac{\mathbf{\text{n}}(t)}{\| \mathbf{\text{n}}(t)\| }\| \mathbf{{r}^{\prime }}(t)\| dt\\ & ={\int }_{a}^{b}\mathbf{\text{F}}(\mathbf{\text{r}}(t))\cdot  \mathbf{\text{n}}(t)dt.\end{matrix}$$

□

**Example 6.24.** *Flux across a Curve.* Calculate the flux of $\mathbf{\text{F}}=\langle 2x,2y\rangle$ across a unit circle oriented counterclockwise (Figure 6.23).

![A unit circle in vector field $\mathbf{\text{F}}=\langle 2x,2y\rangle .$](images/CNX_Calc_Figure_16_02_013.jpg)

**Solution.** To compute the flux, we first need a parameterization of the unit circle. We can use the standard parameterization $\mathbf{\text{r}}(t)=\langle \cos  \;t,\sin  \;t\rangle ,$ $0\le t\le 2pi.$ The normal vector to a unit circle is $\langle \cos  \;t,\sin  \;t\rangle .$ Therefore, the flux is

$$\begin{matrix}{\int }_{C}\mathbf{\text{F}}\cdot  \mathbf{\text{N}}ds & ={\int }_{0}^{2pi}\langle 2\;\cos  \;t,2\;\sin  \;t\rangle \cdot  \langle \cos  \;t,\sin  \;t\rangle \;dt\\ & ={\int }_{0}^{2pi}(2\;{\cos  }^{2}t+2\;{\sin  }^{2}t)\;dt=2{\int }_{0}^{2pi}({\cos  }^{2}t+{\sin  }^{2}t)\;dt\\ & =2{\int }_{0}^{2pi}dt=4pi.\end{matrix}$$

**Checkpoint 6.21.** Calculate the flux of $\mathbf{\text{F}}=\langle x+y,2y\rangle$ across the line segment from $(0,0)$ to $(2,3),$ where the curve is oriented from left to right.

**Solution.** 3/2

**Hint.** Use Section 6.2.

Let $\mathbf{\text{F}}(x,y)=\langle P(x,y),Q(x,y)\rangle$ be a two-dimensional vector field. Recall that integral ${\int }_{C}\mathbf{\text{F}}\cdot  \mathbf{\text{T}}ds$ is sometimes written as ${\int }_{C}Pdx+Qdy.$ Analogously, flux ${\int }_{C}\mathbf{\text{F}}\cdot  \mathbf{\text{N}}ds$ is sometimes written in the notation ${\int }_{C}-Qdx+Pdy,$ because the unit normal vector **N** is perpendicular to the unit tangent **T**. Rotating the vector $d\mathbf{\text{r}}=\langle dx,dy\rangle$ by 90° results in vector $\langle dy,-dx\rangle .$ Therefore, the line integral in Example 6.21 can be written as ${\int }_{C}-2ydx+2xdy.$

Now that we have defined flux, we can turn our attention to circulation. The line integral of vector field **F** along an oriented closed curve is called the *circulation* of **F** along *C*. Circulation line integrals have their own notation: ${\int }_{C}\mathbf{\text{F}}\cdot  \mathbf{\text{T}}ds.$ The circle on the integral symbol denotes that *C* is “circular” in that it has no endpoints. Example 6.18 shows a calculation of circulation.

To see where the term *circulation* comes from and what it measures, let **v** represent the velocity field of a fluid and let *C* be an oriented closed curve. At a particular point *P*, the closer the direction of **v**(*P*) is to the direction of **T**(*P*), the larger the value of the dot product $\mathbf{\text{v}}(P)\cdot  \mathbf{\text{T}}(P).$ The maximum value of $\mathbf{\text{v}}(P)\cdot  \mathbf{\text{T}}(P)$ occurs when the two vectors are pointing in the exact same direction; the minimum value of $\mathbf{\text{v}}(P)\cdot  \mathbf{\text{T}}(P)$ occurs when the two vectors are pointing in opposite directions. Thus, the value of the circulation ${\int }_{C}\mathbf{\text{v}}\cdot  \mathbf{\text{T}}ds$ measures the tendency of the fluid to move in the direction of *C*.

**Example 6.25.** *Calculating Circulation.* Let $\mathbf{\text{F}}=\langle -y,x\rangle$ be the vector field from Section 6.8 and let *C* represent the unit circle oriented counterclockwise. Calculate the circulation of **F** along *C*.

**Solution.** We use the standard parameterization of the unit circle: $\mathbf{\text{r}}(t)=\langle \cos  \;t,\sin  \;t\rangle ,0\le t\le 2pi.$ Then, $\mathbf{\text{F}}(\mathbf{\text{r}}(t))=\langle -\sin  \;t,\cos  \;t\rangle$ and $\mathbf{{r}^{\prime }}(t)=\langle -\sin  \;t,\cos  \;t\rangle .$ Therefore, the circulation of **F** along *C* is

$$\begin{matrix}{\int }_{C}\mathbf{\text{F}}\cdot  \mathbf{\text{T}}ds & ={\int }_{0}^{2pi}\langle -\sin  \;t,\cos  \;t\rangle \cdot  \langle -\sin  \;t,\cos  \;t\rangle dt\\ & ={\int }_{0}^{2pi}({\sin  }^{2}t+{\cos  }^{2}t)\;dt\\ & ={\int }_{0}^{2pi}dt=2pi.\end{matrix}$$

Notice that the circulation is positive. The reason for this is that the orientation of *C* “flows” with the direction of **F**. At any point along the circle, the tangent vector and the vector from **F** form an angle of less than 90°, and therefore the corresponding dot product is positive.

In Example 6.25, what if we had oriented the unit circle clockwise? We denote the unit circle oriented clockwise by $-C.$ Then

$${\int }_{-C}\mathbf{\text{F}}\cdot  \mathbf{\text{T}}ds=-{\int }_{C}\mathbf{\text{F}}\cdot  \mathbf{\text{T}}ds=-2pi.$$

Notice that the circulation is negative in this case. The reason for this is that the orientation of the curve flows against the direction of **F**.

**Checkpoint 6.22.** Calculate the circulation of $\mathbf{\text{F}}(x,y)=\langle -\frac{y}{{x}^{2}+{y}^{2}},\frac{x}{{x}^{2}+{y}^{2}}\rangle$ along a unit circle oriented counterclockwise.

**Solution.** $2pi$

**Hint.** Use Section 6.2.

**Example 6.26.** *Calculating Work.* Calculate the work done on a particle that traverses circle *C* of radius 2 centered at the origin, oriented counterclockwise, by field $\mathbf{\text{F}}(x,y)=\langle -2,y\rangle .$ Assume the particle starts its movement at $(2,0).$

**Solution.** The work done by **F** on the particle is the circulation of **F** along *C*: ${\int }_{C}\mathbf{\text{F}}\cdot  \mathbf{\text{T}}ds.$ We use the parameterization $\mathbf{\text{r}}(t)=\langle 2\;\cos  \;t,2\;\sin  \;t\rangle ,0\le t\le 2pi$ for *C*. Then, $\mathbf{{r}^{\prime }}(t)=\langle -2\;\sin  \;t,2\;\cos  \;t\rangle$ and $\mathbf{\text{F}}(\mathbf{\text{r}}(t))=\langle -2,2\;\sin  \;t\rangle .$ Therefore, the circulation of **F** along *C* is

$$\begin{matrix}{\int }_{C}\mathbf{\text{F}}\cdot  \mathbf{\text{T}}ds & ={\int }_{0}^{2pi}\langle -2,2\;\sin  \;t\rangle \cdot  \langle -2\;\sin  \;t,2\;\cos  \;t\rangle dt\\ & ={\int }_{0}^{2pi}(4\;\sin  \;t+4\;\sin  \;t\;\cos  \;t)dt\\ & ={[-4\;\cos  \;t+4\;{\sin  }^{2}t]}_{0}^{2pi}\\ & =(-4\;\cos  (2pi)+2\;{\sin  }^{2}(2pi))-(-4\;\cos  (0)+4\;{\sin  }^{2}(0))\\ & =-4+4=0.\end{matrix}$$

The force field does zero work on the particle.

Notice that the circulation of **F** along *C* is zero. Furthermore, notice that since **F** is the gradient of $f(x,y)=-2x+\frac{{y}^{2}}{2},$ **F** is conservative. We prove in a later section that under certain broad conditions, the circulation of a conservative vector field along a closed curve is zero.

**Checkpoint 6.23.** Calculate the work done by field $\mathbf{\text{F}}(x,y)=\langle 2x,3y\rangle$ on a particle that traverses the unit circle. Assume the particle begins its movement at $(-1,0).$

**Solution.** 0

**Hint.** Use Section 6.2.

### Key Concepts

- Line integrals generalize the notion of a single-variable integral to higher dimensions. The domain of integration in a single-variable integral is a line segment along the *x*-axis, but the domain of integration in a line integral is a curve in a plane or in space.
- If *C* is a curve, then the length of *C* is ${\int }_{C}ds.$
- There are two kinds of line integral: scalar line integrals and vector line integrals. Scalar line integrals can be used to calculate the mass of a wire; vector line integrals can be used to calculate the work done on a particle traveling through a field.
- Scalar line integrals can be calculated using Section 6.2; vector line integrals can be calculated using Section 6.2.
- Two key concepts expressed in terms of line integrals are flux and circulation. Flux measures the rate that a field crosses a given line; circulation measures the tendency of a field to move in the same direction as a given closed curve.

### Key Equations

|  |  |
|---|---|
| **Calculating a scalar line integral** | ${\int }_{C}f(x,y,z)ds={\int }_{a}^{b}f(\mathbf{\text{r}}(t))\sqrt{{({x}^{\prime }(t))}^{2}+{({y}^{\prime }(t))}^{2}+{({z}^{\prime }(t))}^{2}}dt$ |
| **Calculating a vector line integral** | ${\int }_{C}\mathbf{\text{F}}\cdot  dr={\int }_{C}\mathbf{\text{F}}\cdot  \mathbf{\text{T}}ds={\int }_{a}^{b}\mathbf{\text{F}}(\mathbf{\text{r}}(t))\cdot  \mathbf{{r}^{\prime }}(t)dt$ ${\int }_{C}Pdx+Qdy+Rdz={\int }_{a}^{b}(P(\mathbf{\text{r}}(t))\frac{dx}{dt}+Q(\mathbf{\text{r}}(t))\frac{dy}{dt}+R(\mathbf{\text{r}}(t))\frac{dz}{dt})dt$ |
| **Calculating flux** | ${\int }_{C}\mathbf{\text{F}}\cdot  \frac{\mathbf{\text{n}}(t)}{\\| \mathbf{\text{n}}(t)\\| }\;ds={\int }_{a}^{b}\mathbf{\text{F}}(\mathbf{\text{r}}(t))\cdot  \mathbf{\text{n}}(t)dt$ |

### Exercises

**1.** *True or False?* Line integral ${\int }_{C}^{}f(x,y)ds$ is equal to a definite integral if *C* is a smooth curve defined on $[a,b]$ and if function $f$ is continuous on some region that contains curve *C*.

**Solution.** True

**2.** *True or False?* Vector functions ${\mathbf{\text{r}}}_{1}=t\mathbf{\text{i}}+{t}^{2}\mathbf{\text{j}},$ $0\le t\le 1,$ and ${\mathbf{\text{r}}}_{2}=(1-t)\mathbf{\text{i}}+{(1-t)}^{2}\mathbf{\text{j}},$ $0\le t\le 1,$ define the same oriented curve.

**3.** *True or False?* ${\int }_{-C}^{}(Pdx+Qdy)={\int }_{C}^{}(Pdx-Qdy)$

**Solution.** False

**4.** *True or False?* A piecewise smooth curve *C* consists of a finite number of smooth curves that are joined together end to end.

**5.** *True or False?* If *C* is given by $x(t)=t\text{,}\;y(t)=t\text{, 0}\le \text{t}\le 1,$ then ${\int }_{C}^{}xyds={\int }_{0}^{1}{t}^{2}dt.$

**Solution.** False

For the following exercises, use a computer algebra system (CAS) to evaluate the line integrals over the indicated path.

**6.** **[T]** ${\int }_{C}^{}(x+y)ds$

$C\text{:}\;x=t,y=(1-t)\text{,}\;z=0$ from (0, 1, 0) to (1, 0, 0)

**7.** **[T]** ${\int }_{C}^{}(x-y)ds$

$C\text{:}\;\mathbf{\text{r}}(t)=4t\mathbf{\text{i}}+3t\mathbf{\text{j}}$ when $0\le t\le 2$

**Solution.** ${\int }_{C}^{}(x-y)ds=10$

**8.** **[T]** ${\int }_{C}^{}({x}^{2}+{y}^{2}+{z}^{2})ds$

$C\text{:}\;\mathbf{\text{r}}(t)=\sin  \;t\mathbf{\text{i}}+\cos  \;t\mathbf{\text{j}}+8t\mathbf{\text{k}}$ when $0\le t\le \frac{pi}{2}$

**9.** **[T]** Evaluate ${\int }_{C}^{}x{y}^{4}ds,$ where *C* is the right half of circle ${x}^{2}+{y}^{2}=16$ and is traversed in the clockwise direction.

**Solution.** ${\int }_{C}^{}x{y}^{4}ds=\frac{8192}{5}$

**10.** **[T]** Evaluate ${\int }_{C}^{}4{x}^{3}ds,$ where *C* is the line segment from $(-2,-1)$ to (1, 2).

For the following exercises, find the work done.

**11.** Find the work done by vector field $\mathbf{\text{F}}(x,y,z)=x\mathbf{\text{i}}+3xy\mathbf{\text{j}}-(x+z)\mathbf{\text{k}}$ on a particle moving along a line segment that goes from $(1,4,2)$ to $(0,5,1).$

**Solution.** $W=8$

**12.** Find the work done by a person weighing 150 lb walking exactly one revolution up a circular, spiral staircase of radius 3 ft if the person rises 10 ft.

**13.** Find the work done by force field $\mathbf{\text{F}}(x,y,z)=-\frac{1}{2}x\mathbf{\text{i}}-\frac{1}{2}y\mathbf{\text{j}}+\frac{1}{4}\mathbf{\text{k}}$ on a particle as it moves along the helix $\mathbf{\text{r}}(t)=\cos  \;t\mathbf{\text{i}}+\sin  \;t\mathbf{\text{j}}+t\mathbf{\text{k}}$ from point $(1,0,0)$ to point $(-1,0,3pi).$

**Solution.** $W=\frac{3pi}{4}$

**14.** Find the work done by vector field $\mathbf{\text{F}}(x,y)=y\mathbf{\text{i}}+2x\mathbf{\text{j}}$ in moving an object along path *C*, the straight line which joins points (1, 0) and (0, 1).

**15.** Find the work done by force $\mathbf{\text{F}}(x,y)=2y\mathbf{\text{i}}+3x\mathbf{\text{j}}+(x+y)\mathbf{\text{k}}$ in moving an object along curve $\mathbf{\text{r}}(t)=\cos  (t)\mathbf{\text{i}}+\sin  (t)\mathbf{\text{j}}+\frac{1}{6}\mathbf{\text{k}},$ where $0\le t\le 2pi.$

**Solution.** $W=pi$

**16.** Find the mass of a wire in the shape of a circle of radius 2 centered at (3, 4) with linear mass density $rho(x,y)={y}^{2}.$

For the following exercises, evaluate the line integrals.

**17.** Evaluate ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}},$ where $\mathbf{\text{F}}(x,y)=-1\mathbf{\text{j}},$ and *C* is the part of the graph of $y=\frac{1}{2}{x}^{3}-x$ from $(2,2)$ to $(-2,-2).$

**Solution.** ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}=4$

**18.** Evaluate ${\int }_{gamma}^{}{({x}^{2}+{y}^{2}+{z}^{2})}^{-1}ds,$ where $gamma$ is the helix $x=\cos  \;t,y=\sin  \;t,z=t(0\le t\le T).$

**19.** Evaluate ${\int }_{C}^{}yz\;dx+xz\;dy+xy\;dz$ over the line segment from $(1,1,1)$ to $(3,2,0).$

**Solution.** ${\int }_{C}^{}yzdx+xzdy+xydz=-1$

**20.** Let *C* be the line segment from point (0, 1, 1) to point (2, 2, 3). Evaluate line integral ${\int }_{C}^{}yds.$

**21.** **[T]** Use a computer algebra system to evaluate the line integral ${\int }_{C}{y}^{2}dx+xdy,$ where *C* is the arc of the parabola $x=4-{y}^{2}$ from (−5, −3) to (0, 2).

**Solution.** ${\int }_{C}^{}({y}^{2})dx+(x)dy=\frac{245}{6}$

**22.** **[T]** Use a computer algebra system to evaluate the line integral ${\int }_{C}^{}(x+3{y}^{2})dy$ over the path *C* given by $x=2t\text{,}\;y=10t\text{,}$ where $0\le t\le 1.$

**23.** **[T]** Use a CAS to evaluate line integral ${\int }_{C}^{}xydx+ydy$ over path *C* given by $x=2t\text{,}\;y=10t\text{,}$ where $0\le t\le 1.$

**Solution.** ${\int }_{C}^{}xydx+ydy=\frac{190}{3}$

**24.** Evaluate line integral ${\int }_{C}^{}(2x-y)dx+(x+3y)dy,$ where *C* lies along the *x*-axis from $x=0\;\text{to}\;x=5.$

**25.** **[T]** Use a CAS to evaluate ${\int }_{C}^{}\frac{y}{2{x}^{2}-{y}^{2}}ds,$ where *C* is $x=t\text{,}\;y=t\text{,}\;1\le t\le 5.$

**Solution.** ${\int }_{C}\frac{y}{2{x}^{2}-{y}^{2}}ds=\sqrt{2}\;\ln  \;5$

**26.** **[T]** Use a CAS to evaluate ${\int }_{C}xyds,$ where *C* is $x={t}^{2},y=4t,0\le t\le 1.$

In the following exercises, find the work done by force field **F** on an object moving along the indicated path.

**27.** $\mathbf{\text{F}}(x,y)=-x\mathbf{\text{i}}-2y\mathbf{\text{j}}$

$C\text{:}\;y={x}^{3}\;\text{from (0, 0) to (2, 8)}$

**Solution.** $W=-66$

**28.** $\mathbf{\text{F}}(x\text{,}\;y)=2x\mathbf{i}+y\mathbf{\text{j}}$

*C*: counterclockwise around the triangle with vertices (0, 0), (1, 0), and (1, 1)

**29.** $\mathbf{\text{F}}(x\text{,}\;y\text{,}\;z)=x\mathbf{\text{i}}+y\mathbf{\text{j}}-5z\mathbf{\text{k}}$

$\text{C}\text{:}\;\mathbf{\text{r}}(t)=2\;\cos  \;t\mathbf{\text{i}}+2\;\sin  \;t\mathbf{\text{j}}+t\mathbf{\text{k}}\text{,}\;0\le t\le 2pi$

**Solution.** $W=-10{pi}^{2}$

**30.** Let **F** be vector field $\mathbf{\text{F}}(x,y)=({y}^{2}+2x{e}^{y}+1)\mathbf{\text{i}}+(2xy+{x}^{2}{e}^{y}+2y)\mathbf{\text{j}}.$ Compute the work of integral ${\int }_{C}^{}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}},$ where *C* is the path $\mathbf{\text{r}}(t)=\sin  \;t\mathbf{\text{i}}+\cos  \;t\mathbf{\text{j}}\text{,}\;0\le t\le \frac{pi}{2}.$

**31.** Compute the work done by force $\mathbf{\text{F}}(x,y,z)=2x\mathbf{\text{i}}+3y\mathbf{\text{j}}-z\mathbf{\text{k}}$ along path $\mathbf{\text{r}}(t)=t\mathbf{\text{i}}+{t}^{2}\mathbf{\text{j}}+{t}^{3}\mathbf{\text{k}},$ where $0\le t\le 1.$

**Solution.** $W=2$

**32.** Evaluate ${\int }_{C}^{}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}},$ where $\mathbf{\text{F}}(x,y)=\frac{1}{x+y}\mathbf{\text{i}}+\frac{1}{x+y}\mathbf{\text{j}}$ and *C* is the segment of the unit circle going counterclockwise from $(1,0)$ to (0, 1).

**33.** Force $\mathbf{\text{F}}(x,y,z)=zy\mathbf{\text{i}}+x\mathbf{\text{j}}+{z}^{2}x\mathbf{\text{k}}$ acts on a particle that travels from the origin to point (1, 2, 3). Calculate the work done if the particle travels:

1. along the path $(0,0,0)\to (1,0,0)\to (1,2,0)\to (1,2,3)$ along straight-line segments joining each pair of endpoints;
2. along the straight line joining the initial and final points.
3. Is the work the same along the two paths?
  images/CNX_Calc_Figure_16_02_201.jpg

**Solution.** a. $W=11;$ b. $W=\frac{39}{4};$ c. No

**34.** Find the work done by vector field $\mathbf{\text{F}}(x,y,z)=x\mathbf{\text{i}}+3xy\mathbf{\text{j}}-(x+z)\mathbf{\text{k}}$ on a particle moving along a line segment that goes from (1, 4, 2) to (0, 5, 1).

**35.** How much work is required to move an object in vector field $\mathbf{\text{F}}(x,y)=y\mathbf{\text{i}}+3x\mathbf{\text{j}}$ along the upper part of ellipse $\frac{{x}^{2}}{4}+{y}^{2}=1$ from (2, 0) to $(-2,0)?$

**Solution.** $W=2pi$

**36.** A vector field is given by $\mathbf{\text{F}}(x,y)=(2x+3y)\mathbf{\text{i}}+(3x+2y)\mathbf{\text{j}}.$ Evaluate the line integral of the field around a circle of unit radius traversed in a clockwise fashion.

**37.** Evaluate the line integral of scalar function $xy$ along parabolic path $y={x}^{2}$ connecting the origin to point (1, 1).

**Solution.** ${\int }_{C}^{}xy ds=\frac{25\sqrt{5}+1}{120}$

**38.** Find ${\int }_{C}^{}{y}^{2}dx+(xy-{x}^{2})dy$ along *C*: $y=3x$ from (0, 0) to (1, 3).

**39.** Find ${\int }_{C}^{}{y}^{2}dx+(xy-{x}^{2})dy$ along *C*: ${y}^{2}=9x$ from (0, 0) to (1, 3).

**Solution.** ${\int }_{C}^{}{y}^{2}dx+(xy-{x}^{2})dy=6.15$

For the following exercises, use a CAS to evaluate the given line integrals.

**40.** **[T]** Evaluate $\mathbf{\text{F}}(x,y,z)={x}^{2}z\mathbf{\text{i}}+6y\mathbf{\text{j}}+y{z}^{2}\mathbf{\text{k}},$ where *C* is represented by $\mathbf{\text{r}}(t)=t\mathbf{\text{i}}+{t}^{2}\mathbf{\text{j}}+\ln  \;t\mathbf{\text{k}}\text{,}\;1\le t\le 3.$

**41.** **[T]** Evaluate line integral ${\int }_{gamma}^{}x{e}^{y}ds$ where, $gamma$ is the arc of curve $x={e}^{y}$ from $(1,0)$ to $(e,1).$

**Solution.** ${\int }_{gamma}^{}x{e}^{y}ds\approx 7.157$

**42.** **[T]** Evaluate the integral ${\int }_{gamma}^{}x{y}^{2}ds,$ where $gamma$ is a triangle with vertices (0, 1, 2), (1, 0, 3), and $(0,-1,0).$

**43.** **[T]** Evaluate line integral ${\int }_{gamma}^{}({y}^{2}-xy)ds,$ where $gamma$ is curve $y=\ln  \;x$ from (1, 0) toward $(e\text{,}\;1).$

**Solution.** ${\int }_{gamma}^{}({y}^{2}-xy)dx\approx -1.379$

**44.** **[T]** Evaluate line integral ${\int }_{gamma}^{}x{y}^{4}ds,$ where $gamma$ is the right half of circle ${x}^{2}+{y}^{2}=16.$

**45.** **[T]** Evaluate ${\int }_{C}^{}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}},$ where $\mathbf{\text{F}}(x,y,z)={x}^{2}y\mathbf{\text{i}}+(x-z)\mathbf{\text{j}}+xyz\mathbf{\text{k}}$ and

*C*: $\mathbf{\text{r}}(t)=t\mathbf{\text{i}}+{t}^{2}\mathbf{\text{j}}+2\mathbf{\text{k}}\text{,}\;0\le t\le 1.$

**Solution.** ${\int }_{C}^{}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}\approx -1.133$

**46.** Evaluate ${\int }_{C}^{}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}},$ where $\mathbf{\text{F}}(x,y)=2x\;\sin  (y)\mathbf{\text{i}}+({x}^{2}\cos  (y)-3{y}^{2})\mathbf{\text{j}}$ and

*C* is any path from $(-1,0)$ to (5, 1).

**47.** Find the line integral of $\mathbf{\text{F}}(x,y,z)=12{x}^{2}\mathbf{\text{i}}-5xy\mathbf{\text{j}}+xz\mathbf{\text{k}}$ over path *C* defined by $y={x}^{2},$ $z={x}^{3}$ from point (0, 0, 0) to point (2, 4, 8).

**Solution.** ${\int }_{C}^{}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}\approx 22.857$

**48.** Find the line integral of ${\int }_{C}^{}(1+{x}^{2}y)ds,$ where *C* is ellipse $\mathbf{\text{r}}(t)=2\;\cos  \;t\mathbf{\text{i}}+3\;\sin  \;t\mathbf{\text{j}}$ from $0\le t\le pi.$

For the following exercises, find the flux.

**49.** Compute the flux of $\mathbf{\text{F}}={x}^{2}\mathbf{\text{i}}+y\mathbf{\text{j}}$ across a line segment from (0, 0) to (1, 2).

**Solution.** $\text{flux}=-\frac{1}{3}$

**50.** Let $\mathbf{\text{F}}=5\mathbf{\text{i}}$ and let *C* be curve $y=0,0\le x\le 4.$ Find the flux across *C*.

**51.** Let $\mathbf{\text{F}}=5\mathbf{\text{j}}$ and let *C* be curve $y=0,0\le x\le 4.$ Find the flux across *C*.

**Solution.** $\text{flux}=-20$

**52.** Let $\mathbf{\text{F}}=-y\mathbf{\text{i}}+x\mathbf{\text{j}}$ and let *C*: $\mathbf{\text{r}}(t)=\cos  \;t\mathbf{\text{i}}+\sin  \;t\mathbf{\text{j}}$ $(0\le t\le 2pi).$ Calculate the flux across *C*.

**53.** Let $\mathbf{\text{F}}=({x}^{2}+{y}^{3})\mathbf{\text{i}}+(2xy)\mathbf{\text{j}}.$ Calculate flux **F** orientated counterclockwise across curve *C*: ${x}^{2}+{y}^{2}=9.$

**Solution.** $\text{flux}=0$

**54.** Find the line integral of ${\int }_{C}^{}{z}^{2}dx+ydy+2ydz,$ where *C* consists of two parts: ${C}_{1}$ and ${C}_{2}.$ ${C}_{1}$ is the intersection of cylinder ${x}^{2}+{y}^{2}=16$ and plane $z=3$ from (0, 4, 3) to $(-4,0,3).$ ${C}_{2}$ is a line segment from $(-4,0,3)$ to (0, 1, 5).

**55.** A spring is made of a thin wire twisted into the shape of a circular helix $x=2\;\cos  \;t\text{,}\;y=2\;\sin  \;t\text{,}\;z=t.$ Find the mass of two turns of the spring if the wire has constant mass density.

**Solution.** $m=4pirho\sqrt{5}$

**56.** A thin wire is bent into the shape of a semicircle of radius *a*. If the linear mass density at point *P* is directly proportional to its distance from the line through the endpoints, find the mass of the wire.

**57.** An object moves in force field $\mathbf{\text{F}}(x,y,z)={y}^{2}\mathbf{\text{i}}+2(x+1)y\mathbf{\text{j}}$ counterclockwise from point (2, 0) along elliptical path ${x}^{2}+4{y}^{2}=4$ to $(-2,0),$ and back to point (2, 0) along the *x*-axis. How much work is done by the force field on the object?

**Solution.** $W=0$

**58.** Find the work done when an object moves in force field $\mathbf{\text{F}}(x,y,z)=2x\mathbf{\text{i}}-(x+z)\mathbf{\text{j}}+(y-x)\mathbf{\text{k}}$ along the path given by $\mathbf{\text{r}}(t)={t}^{2}\mathbf{\text{i}}+({t}^{2}-t)\mathbf{\text{j}}+3\mathbf{\text{k}},$ $0\le t\le 1.$

**59.** If an inverse force field **F** is given by $\mathbf{\text{F}}(x,y,z)=\frac{\mathbf{k}}{{\| \mathbf{\text{r}}\| }^{3}}\mathbf{\text{r}},$ where *k* is a constant, find the work done by **F** as its point of application moves along the *x*-axis from $A(1,0,0)\;\text{to}\;B(2,0,0).$

**Solution.** $W=\frac{k}{2}$

**60.** David and Sandra plan to evaluate line integral ${\int }_{C}^{}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}$ along a path in the *xy*-plane from (0, 0) to (1, 1). The force field is $\mathbf{\text{F}}(x,y)=(x+2y)\mathbf{\text{i}}+(-x+{y}^{2})\mathbf{\text{j}}.$ David chooses the path that runs along the *x*-axis from (0, 0) to (1, 0) and then runs along the vertical line $x=1$ from (1, 0) to the final point (1, 1). Sandra chooses the direct path along the diagonal line $y=x$ from (0, 0) to (1, 1). Whose line integral is larger and by how much?

### Key Terms

- **circulation** — the tendency of a fluid to move in the direction of curve *C*. If *C* is a closed curve, then the circulation of **F** along *C* is line integral ${\int }_{C}\mathbf{\text{F}}\cdot  \mathbf{\text{T}}ds,$ which we also denote ${\int }_{C}\mathbf{\text{F}}\cdot  \mathbf{\text{T}}ds$
- **closed curve** — a curve for which there exists a parameterization $\mathbf{\text{r}}(t),$ $a\le t\le b,$ such that $\mathbf{\text{r}}(a)=\mathbf{\text{r}}(b),$ and the curve is traversed exactly once
- **flux** — the rate of a fluid flowing across a curve in a vector field; the flux of vector field **F** across plane curve *C* is line integral ${\int }_{C}\mathbf{\text{F}}\cdot  \frac{\mathbf{\text{n}}(t)}{\| \mathbf{\text{n}}(t)\| }\;ds$
- **line integral** — the integral of a function along a curve in a plane or in space
- **orientation of a curve** — the orientation of a curve *C* is a specified direction of *C*
- **piecewise smooth curve** — an oriented curve that is not smooth, but can be written as the union of finitely many smooth curves
- **scalar line integral** — the scalar line integral of a function $f$ along a curve *C* with respect to arc length is the integral ${\int }_{C}fds,$ it is the integral of a scalar function $f$ along a curve in a plane or in space; such an integral is defined in terms of a Riemann sum, as is a single-variable integral
- **vector line integral** — the vector line integral of vector field **F** along curve *C* is the integral of the dot product of **F** with unit tangent vector **T** of *C* with respect to arc length, ${\int }_{C}\mathbf{\text{F}}\cdot  \mathbf{\text{T}}ds;$ such an integral is defined in terms of a Riemann sum, similar to a single-variable integral


## 6.3. Conservative Vector Fields


**Learning Objectives.**

- Describe simple and closed curves; define connected and simply connected regions.
- Explain how to find a potential function for a conservative vector field.
- Use the Fundamental Theorem for Line Integrals to evaluate a line integral in a vector field.
- Explain how to test a vector field to determine whether it is conservative.

In this section, we continue the study of conservative vector fields. We examine the Fundamental Theorem for Line Integrals, which is a useful generalization of the Fundamental Theorem of Calculus to line integrals of conservative vector fields. We also show how to test whether a given vector field is conservative, and determine how to build a potential function for a vector field known to be conservative.

### Curves and Regions

Before continuing our study of conservative vector fields, we need some geometric definitions. The theorems in the subsequent sections all rely on integrating over certain kinds of curves and regions, so we develop the definitions of those curves and regions here.

We first define two special kinds of curves: closed curves and simple curves. As we have learned, a closed curve is one that begins and ends at the same point. A simple curve is one that does not cross itself. A curve that is both closed and simple is a simple closed curve (Figure 6.24).

> **Definition.** Curve *C* is a *closed curve* if there is a parameterization $\mathbf{\text{r}}(t),a\le t\le b$ of *C* such that the parameterization traverses the curve exactly once and $\mathbf{\text{r}}(a)=\mathbf{\text{r}}(b).$ Curve *C* is a *simple curve* if *C* does not cross itself. That is, *C* is simple if there exists a parameterization $\mathbf{\text{r}}(t),a\le t\le b$ of *C* such that **r** is one-to-one over $(a,b).$ It is possible for $\mathbf{\text{r}}(a)=\mathbf{\text{r}}(b),$ meaning that the simple curve is also closed.

![Types of curves that are simple or not simple and closed or not closed.](images/CNX_Calc_Figure_16_03_001.jpg)

**Example 6.27.** *Determining Whether a Curve Is Simple and Closed.* Is the curve with parameterization $\mathbf{\text{r}}(t)=\langle \cos  \;t,\frac{\sin  (2t)}{2}\rangle ,0\le t\le 2pi$ a simple closed curve?

**Solution.** Note that $\mathbf{\text{r}}(0)=\langle 1,0\rangle =\mathbf{\text{r}}(2pi);$ therefore, the curve is closed. The curve is not simple, however. To see this, note that $\mathbf{\text{r}}(\frac{pi}{2})=\langle 0,0\rangle =\mathbf{\text{r}}(\frac{3pi}{2}),$ and therefore the curve crosses itself at the origin (Figure 6.25).

![A curve that is closed but not simple.](images/CNX_Calc_Figure_16_03_002.jpg)

**Checkpoint 6.24.** Is the curve given by parameterization $\mathbf{\text{r}}(t)=\langle 2\;\cos  \;t,3\;\sin  \;t\rangle ,0\le t\le 6pi,$ a simple closed curve?

**Solution.** Yes

**Hint.** Sketch the curve.

Many of the theorems in this chapter relate an integral over a region to an integral over the boundary of the region, where the region’s boundary is a simple closed curve or a union of simple closed curves. To develop these theorems, we need two geometric definitions for regions: that of a connected region and that of a simply connected region. A connected region is one in which there is a path in the region that connects any two points that lie within that region. A simply connected region is a connected region that does not have any holes in it. These two notions, along with the notion of a simple closed curve, allow us to state several generalizations of the Fundamental Theorem of Calculus later in the chapter. These two definitions are valid for regions in any number of dimensions, but we are only concerned with regions in two or three dimensions.

> **Definition.** A region *D* is a *connected region* if, for any two points ${P}_{1}$ and ${P}_{2},$ there is a path from ${P}_{1}$ to ${P}_{2}$ with a trace contained entirely inside *D*. A region *D* is a *simply connected region* if *D* is connected for any simple closed curve *C* that lies inside *D*, and curve *C* can be shrunk continuously to a point while staying entirely inside *D*. In two dimensions, a region is simply connected if it is connected and has no holes.

All simply connected regions are connected, but not all connected regions are simply connected (Figure 6.26).

![Not all connected regions are simply connected. (a) Simply connected regions have no holes. (b) Connected regions that are not simply connected may have holes but you can still find a path in the region between any two points. (c) A region that is not connected has some points that cannot be connected by a path in the region.](images/CNX_Calc_Figure_16_03_003.jpg)

**Checkpoint 6.25.** Is the region in the below image connected? Is the region simply connected?

![A shaded circle with an open space in the shape of a circle inside it but very close to the boundary.](images/CNX_Calc_Figure_16_03_004.jpg)

**Solution.** The region in the figure is connected. The region in the figure is not simply connected.

**Hint.** Consider the definitions.

### Fundamental Theorem for Line Integrals

Now that we understand some basic curves and regions, let’s generalize the Fundamental Theorem of Calculus to line integrals. Recall that the Fundamental Theorem of Calculus says that if a function $f$ has an antiderivative *F*, then the integral of $f$ from *a* to *b* depends only on the values of *F* at *a* and at *b*—that is,

$${\int }_{a}^{b}f(x)dx=\text{F}(b)-\text{F}(a).$$

If we think of the gradient as a derivative, then the same theorem holds for vector line integrals. We show how this works using a motivational example.

**Example 6.28.** *Evaluating a Line Integral and the Antiderivatives of the Endpoints.* Let $\mathbf{\text{F}}(x,y)=\langle 2x,4y\rangle .$ Calculate ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}},$ where *C* is the line segment from (0,0) to (2,2)(Figure 6.27).

**Solution.** We use [Section 6.2](chapter_06.md#62-line-integrals) to calculate ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}.$ Curve *C* can be parameterized by $\mathbf{\text{r}}(t)=\langle 2t,2t\rangle ,0\le t\le 1.$ Then, $\mathbf{\text{F}}(\mathbf{\text{r}}(t))=\langle 4t,8t\rangle$ and ${\mathbf{\text{r}}}^{\prime }(t)=\langle 2,2\rangle ,$ which implies that

$$\begin{matrix}{\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}} & ={\int }_{0}^{1}\langle 4t,8t\rangle \cdot  \langle 2,2\rangle dt\\ & ={\int }_{0}^{1}(8t+16t)dt={\int }_{0}^{1}24t\;dt\\ & ={[12{t}^{2}]}_{0}^{1}=12.\end{matrix}$$

![The value of line integral ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}$ depends only on the value of the potential function of **F** at the endpoints of the curve.](images/CNX_Calc_Figure_16_03_005.jpg)

Notice that $F=\nabla f,$ where $f(x,y)={x}^{2}+2{y}^{2}.$ If we think of the gradient as a derivative, then $f$ is an “antiderivative” of **F**. In the case of single-variable integrals, the integral of derivative ${g}^{\prime }(x)$ is $g(b)-g(a),$ where *a* is the start point of the interval of integration and *b* is the endpoint. If vector line integrals work like single-variable integrals, then we would expect integral **F** to be $f({P}_{1})-f({P}_{0}),$ where ${P}_{1}$ is the endpoint of the curve of integration and ${P}_{0}$ is the start point. Notice that this is the case for this example:

$${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}={\int }_{C}\nabla f\cdot  d\mathbf{\text{r}}=12$$

and

$$f(2,2)-f(0,0)=4+8-0=12.$$

In other words, the integral of a “derivative” can be calculated by evaluating an “antiderivative” at the endpoints of the curve and subtracting, just as for single-variable integrals.

The following theorem says that, under certain conditions, what happened in the previous example holds for any gradient field. The same theorem holds for vector line integrals, which we call the *Fundamental Theorem for Line Integrals.*

> **The Fundamental Theorem for Line Integrals.** Let *C* be a piecewise smooth curve with parameterization $\mathbf{\text{r}}(t),a\le t\le b.$ Let $f$ be a function of two or three variables with first-order partial derivatives that exist and are continuous on *C*. Then,
> $${\int }_{C}\nabla f\cdot  d\mathbf{\text{r}}=f(\mathbf{\text{r}}(b))-f(\mathbf{\text{r}}(a)).$$

#### Proof

By [Section 6.2](chapter_06.md#62-line-integrals),

$${\int }_{C}\nabla f\cdot  d\mathbf{\text{r}}={\int }_{a}^{b}\nabla f(\mathbf{\text{r}}(t))\cdot  {\mathbf{\text{r}}}^{\prime }(t)dt.$$

By the chain rule,

$$\frac{d}{dt}(f(\mathbf{\text{r}}(t)))=\nabla f(\mathbf{\text{r}}(t))\cdot  {\mathbf{\text{r}}}^{\prime }(t).$$

Therefore, by the Fundamental Theorem of Calculus,

$$\begin{matrix}{\int }_{C}\nabla f\cdot  d\mathbf{\text{r}} & ={\int }_{a}^{b}\nabla f(\mathbf{\text{r}}(t))\cdot  {\mathbf{\text{r}}}^{\prime }(t)dt\\ & ={\int }_{a}^{b}\frac{d}{dt}(f(\mathbf{\text{r}}(t)))dt\\ & ={[f(\mathbf{\text{r}}(t))]}_{t=a}^{t=b}\\ & =f(\mathbf{\text{r}}(b))-f(\mathbf{\text{r}}(a)).\end{matrix}$$

□

We know that if **F** is a conservative vector field, there are potential functions $f$ such that $\nabla f=\mathbf{\text{F}}.$ Therefore ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}={\int }_{C}\nabla f\cdot  d\mathbf{\text{r}}=f(\mathbf{\text{r}}(b))-f(\mathbf{\text{r}}(a)).$ In other words, just as with the Fundamental Theorem of Calculus, computing the line integral ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}},$ where **F** is conservative, is a two-step process: (1) find a potential function (“antiderivative”) $f$ for **F** and (2) compute the value of $f$ at the endpoints of *C* and calculate their difference $f(\mathbf{\text{r}}(b))-f(\mathbf{\text{r}}(a)).$ Keep in mind, however, there is one major difference between the Fundamental Theorem of Calculus and the Fundamental Theorem for Line Integrals. *A function of one variable that is continuous must have an antiderivative. However, a vector field, even if it is continuous, does not need to have a potential function.*

**Example 6.29.** *Applying the Fundamental Theorem.* Calculate integral ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}},$ where $\mathbf{\text{F}}(x,y,z)=\langle 2x\;\ln  \;y,\frac{{x}^{2}}{y}+{z}^{2},2yz\rangle$ and *C* is a curve with parameterization $\mathbf{\text{r}}(t)=\langle {t}^{2},t,t\rangle ,1\le t\le e$

1. without using the Fundamental Theorem of Line Integrals and
2. using the Fundamental Theorem of Line Integrals.

**Solution.** 1. First, let’s calculate the integral without the Fundamental Theorem for Line Integrals and instead use [Section 6.2](chapter_06.md#62-line-integrals):
  $$\begin{matrix}{\int }_{C}\text{F}\cdot  d\text{r} & ={\int }_{1}^{e}\text{F}(\text{r}(t))\cdot  {\text{r}}^{'}(t)dt\\ & ={\int }_{1}^{e}\langle 2{t}^{2}\ln  \;t,\frac{{t}^{4}}{t}+{t}^{2},2{t}^{2}\rangle \cdot  \langle 2t,1,1\rangle dt\\ & ={\int }_{1}^{e}(4{t}^{3}\ln  \;t+{t}^{3}+3{t}^{2})dt\\ & ={\int }_{1}^{e}4{t}^{3}\ln  \;tdt+{\int }_{1}^{e}({t}^{3}+3{t}^{2})dt\\ & ={\int }_{1}^{e}4{t}^{3}\ln  \;tdt+{[\frac{{t}^{4}}{4}+{t}^{3}]}_{1}^{e}\\ & =2{\int }_{1}^{e}{t}^{3}\ln  \;tdt+\frac{{e}^{4}}{4}+{e}^{3}-\frac{5}{4}.\end{matrix}$$
  Integral ${\int }_{1}^{e}{t}^{3}\ln  \;tdt$ requires integration by parts. Let $u=\ln  \;t$ and $dv={t}^{3}.$ Then $u=\ln  \;t,dv={t}^{3}$ 
  and
  $$du=\frac{1}{t}dt,v=\frac{{t}^{4}}{4}.$$
  Therefore,
  $$\begin{matrix}{\int }_{1}^{e}{t}^{3}\ln  \;tdt & ={[\frac{{t}^{4}}{4}\ln  \;t]}_{1}^{e}-\frac{1}{4}{\int }_{1}^{e}{t}^{3}dt\\ & =\frac{{e}^{4}}{4}-\frac{1}{4}(\frac{{e}^{4}}{4}-\frac{1}{4}).\end{matrix}$$
  Thus,
  $$\begin{matrix}{\int }_{C}\mathbf{\text{F}}\cdot  dr & =4{\int }_{1}^{e}{t}^{3}\ln  \;tdt+\frac{{e}^{4}}{4}+{e}^{3}-\frac{5}{4}\\ & =4(\frac{{e}^{4}}{4}-\frac{1}{4}(\frac{{e}^{4}}{4}-\frac{1}{4}))+\frac{{e}^{4}}{4}+{e}^{3}-\frac{5}{4}\\ & ={e}^{4}-\frac{{e}^{4}}{4}+\frac{1}{4}+\frac{{e}^{4}}{4}+{e}^{3}-\frac{5}{4}\\ & ={e}^{4}+{e}^{3}-1.\end{matrix}$$
2. Given that $f(x,y,z)={x}^{2}\ln  \;y+y{z}^{2}$ is a potential function for **F**, let’s use the Fundamental Theorem for Line Integrals to calculate the integral. Note that
  $$\begin{matrix}{\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}} & ={\int }_{C}\nabla f\cdot  d\mathbf{\text{r}}\\ & =f(\mathbf{\text{r}}(e))-f(\mathbf{\text{r}}(1))\\ & =f({e}^{2},e,e)-f(1,1,1)\\ & ={e}^{4}+{e}^{3}-1.\end{matrix}$$
  This calculation is much more straightforward than the calculation we did in (a). As long as we have a potential function, calculating a line integral using the Fundamental Theorem for Line Integrals is much easier than calculating without the theorem.

Example 6.29 illustrates a nice feature of the Fundamental Theorem of Line Integrals: it allows us to calculate more easily many vector line integrals. As long as we have a potential function, calculating the line integral is only a matter of evaluating the potential function at the endpoints and subtracting.

**Checkpoint 6.26.** Given that $f(x,y)={(x-1)}^{2}y+{(y+1)}^{2}x$ is a potential function for $\mathbf{\text{F}}=\langle 2xy-2y+{(y+1)}^{2},{(x-1)}^{2}+2yx+2x\rangle ,$ calculate integral ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}},$ where *C* is the lower half of the unit circle oriented counterclockwise.

![A vector field in two dimensions. The arrows near the origin are the shortest, and the arrows in the upper right and lower left corners of quadrants 1 and 3 are the shortest. The arrows go up and to the left in quadrants 1 and 3. In quadrant 2, the arrows stretch up and to the right for values greater than x=-1. The closer the arrows are to y=1, the more horizontal they become. For values less than x=-1, the arrows point up and form a curve to the left. The closer the arrows are to y=1, the more horizontal they become. Above y=1, it looks like the arrows are shifting from vertical, going down to horizontal. In quadrant 4, the arrows go up and to the right fairly regularly, but they tend to be curving to the right the larger the x value becomes. For y values less than -1, the arrows shift from pointing up to pointing down, following x=1. The lower half of the unit circle with center at the origin is drawn in quadrants 3 and 4.](images/CNX_Calc_Figure_16_03_006.jpg)

**Solution.** 2

**Hint.** The Fundamental Theorem for Line Intervals says this integral depends only on the value of $f$ at the endpoints of *C*.

The Fundamental Theorem for Line Integrals has two important consequences. The first consequence is that if **F** is conservative and *C* is a closed curve, then the circulation of **F** along *C* is zero—that is, ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}=0.$ To see why this is true, let $f$ be a potential function for **F**. Since *C* is a closed curve, the terminal point **r**(b) of *C* is the same as the initial point **r**(a) of *C*—that is, $\mathbf{\text{r}}(a)=\mathbf{\text{r}}(b).$ Therefore, by the Fundamental Theorem for Line Integrals,

$$\begin{matrix}{\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}} & ={\int }_{C}\nabla f\cdot  d\mathbf{\text{r}}\\ & =f(\mathbf{\text{r}}(b))-f(\mathbf{\text{r}}(a))\\ & =f(\mathbf{\text{r}}(b))-f(\mathbf{\text{r}}(b))\\ & =0.\end{matrix}$$

Recall that the reason a conservative vector field **F** is called “conservative” is because such vector fields model forces in which energy is conserved. We have shown gravity to be an example of such a force. If we think of vector field **F** in integral ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}$ as a gravitational field, then the equation ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}=0$ follows. If a particle travels along a path that starts and ends at the same place, then the work done by gravity on the particle is zero.

The second important consequence of the Fundamental Theorem for Line Integrals is that line integrals of conservative vector fields are independent of path—meaning, they depend only on the endpoints of the given curve, and do not depend on the path between the endpoints.

> **Definition.** Let **F** be a vector field with domain *D*. The vector field **F** is *independent of path* (or *path independent*) if ${\int }_{{C}_{1}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}={\int }_{{C}_{2}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}$ for any paths ${C}_{1}$ and ${C}_{2}$ in *D* with the same initial and terminal points.

The second consequence is stated formally in the following theorem.

> **Path Independence of Conservative Fields.** If **F** is a conservative vector field, then **F** is independent of path.

#### Proof

Let *D* denote the domain of **F** and let ${C}_{1}$ and ${C}_{2}$ be two paths in *D* with the same initial and terminal points (Figure 6.28). Call the initial point ${P}_{1}$ and the terminal point ${P}_{2}.$ Since **F** is conservative, there is a potential function $f$ for **F**. By the Fundamental Theorem for Line Integrals,

$${\int }_{{C}_{1}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}=f({P}_{2})-f({P}_{1})={\int }_{{C}_{2}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}.$$

Therefore, ${\int }_{{C}_{1}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}={\int }_{{C}_{2}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}$ and **F** is independent of path.

□

![The vector field is conservative, and therefore independent of path.](images/CNX_Calc_Figure_16_03_007.jpg)

To visualize what independence of path means, imagine three hikers climbing from base camp to the top of a mountain. Hiker 1 takes a steep route directly from camp to the top. Hiker 2 takes a winding route that is not steep from camp to the top. Hiker 3 starts by taking the steep route but halfway to the top decides it is too difficult for him. Therefore he returns to camp and takes the non-steep path to the top. All three hikers are traveling along paths in a gravitational field. Since gravity is a force in which energy is conserved, the gravitational field is conservative. By independence of path, the total amount of work done by gravity on each of the hikers is the same because they all started in the same place and ended in the same place. The work done by the hikers includes other factors such as friction and muscle movement, so the total amount of energy each one expended is not the same, but the net energy expended against gravity is the same for all three hikers.

We have shown that if **F** is conservative, then **F** is independent of path. It turns out that if the domain of **F** is open and connected, then the converse is also true. That is, if **F** is independent of path and the domain of **F** is open and connected, then **F** is conservative. Therefore, the set of conservative vector fields on open and connected domains is precisely the set of vector fields independent of path.

> **The Path Independence Test for Conservative Fields.** If **F** is a continuous vector field that is independent of path and the domain *D* of **F** is open and connected, then **F** is conservative.

#### Proof

We prove the theorem for vector fields in ${ℝ}^{2}.$ The proof for vector fields in ${ℝ}^{3}$ is similar. To show that $\mathbf{\text{F}}=\langle P,Q\rangle$ is conservative, we must find a potential function $f$ for **F**. To that end, let *X* be a fixed point in *D*. For any point $(x,y)$ in *D*, let *C* be a path from *X* to $(x,y).$ Define $f$$(x,y)$ by $f(x,y)={\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}.$ (Note that this definition of $f$ makes sense only because **F** is independent of path. If **F** was not independent of path, then it might be possible to find another path ${C}^{\prime }$ from *X* to $(x,y)$ such that ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}\ne {\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}},$ and in such a case $f$$(x,y)$ would not be a function.) We want to show that $f$ has the property $\nabla f=\mathbf{\text{F}}.$

Since domain *D* is open, it is possible to find a disk centered at $(x,y)$ such that the disk is contained entirely inside *D*. Let $(a,y)$ with $a<x$ be a point in that disk. Let *C* be a path from *X* to $(x,y)$ that consists of two pieces: ${C}_{1}$ and ${C}_{2}.$ The first piece, ${C}_{1},$ is any path from *X* to $(a,y)$ that stays inside *D*; ${C}_{2}$ is the horizontal line segment from $(a,y)$ to $(x,y)$ (Figure 6.29). Then

$$f(x,y)={\int }_{{C}_{1}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}+{\int }_{{C}_{2}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}.$$

The first integral does not depend on *x*, so

$${f}_{x}=\frac{\partial }{\partial x}{\int }_{{C}_{2}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}.$$

If we parameterize ${C}_{2}$ by $\mathbf{\text{r}}(t)=\langle t,y\rangle ,a\le t\le x,$ then

$$\begin{matrix}{f}_{x} & =\frac{\partial }{\partial x}{\int }_{{C}_{2}}\text{F}\cdot  d\text{r}\\ & =\frac{\partial }{\partial x}{\int }_{a}^{x}\text{F}(\text{r}(t))\cdot  {\text{r}}^{'}(t)dt\\ & =\frac{\partial }{\partial x}{\int }_{a}^{x}\text{F}(\text{r}(t))\cdot  \frac{d}{dt}(\langle t,y\rangle )dt\\ & =\frac{\partial }{\partial x}{\int }_{a}^{x}\text{F}(\text{r}(t))\cdot  \langle 1,0\rangle dt\\ & =\frac{\partial }{\partial x}{\int }_{a}^{x}P(t,y)dt.\end{matrix}$$

By the Fundamental Theorem of Calculus (part 1),

$${f}_{x}=\frac{\partial }{\partial x}{\int }_{a}^{x}P(t,y)dt=P(x,y).$$

![Here, ${C}_{1}$ is any path from *X* to $(a,y)$ that stays inside *D*, and ${C}_{2}$ is the horizontal line segment from $(a,y)$ to $(x,y).$](images/CNX_Calc_Figure_16_03_008.jpg)

A similar argument using a vertical line segment rather than a horizontal line segment shows that ${f}_{y}=Q(x,y).$

Therefore $\nabla f=\mathbf{\text{F}}$ and **F** is conservative.

□

We have spent a lot of time discussing and proving Section 6.3 and Section 6.3, but we can summarize them simply: a vector field **F** on an open and connected domain is conservative if and only if it is independent of path. This is important to know because conservative vector fields are extremely important in applications, and these theorems give us a different way of viewing what it means to be conservative using path independence.

**Example 6.30.** *Showing That a Vector Field Is Not Conservative.* Use path independence to show that vector field $\mathbf{\text{F}}(x,y)=\langle {x}^{2}y,y+5\rangle$ is not conservative.

**Solution.** We can indicate that **F** is not conservative by showing that **F** is not path independent. We do so by giving two different paths, ${C}_{1}$ and ${C}_{2},$ that both start at $(0,0)$ and end at $(1,1),$ and yet ${\int }_{{C}_{1}}\mathbf{\text{F}}\cdot  dr\ne {\int }_{{C}_{2}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}.$

Let ${C}_{1}$ be the curve with parameterization ${\text{r}}_{1}(t)=\langle t,t\rangle ,0\le t\le 1$ and let ${C}_{2}$ be the curve with parameterization ${\text{r}}_{2}(t)=\langle t,{t}^{2}\rangle ,0\le t\le 1$ (Figure 6.30). Then

$$\begin{matrix}{\int }_{{C}_{1}}\mathbf{\text{F}}\cdot  d\text{r} & ={\int }_{0}^{1}\mathbf{\text{F}}({\text{r}}_{1}(t))\cdot  {\text{r}}_{1}{}^{\prime }(t)dt\\ & ={\int }_{0}^{1}\langle {t}^{3},t+5\rangle \cdot  \langle 1,1\rangle dt={\int }_{0}^{1}({t}^{3}+t+5)dt\\ & ={[\frac{{t}^{4}}{4}+\frac{{t}^{2}}{2}+5t]}_{0}^{1}=\frac{23}{4}\end{matrix}$$

and

$$\begin{matrix}{\int }_{{C}_{2}}\mathbf{\text{F}}\cdot  d\text{r} & ={\int }_{0}^{1}\mathbf{\text{F}}({\text{r}}_{2}(t))\cdot  {\text{r}}_{2}\prime (t)dt\\ & ={\int }_{0}^{1}\langle {t}^{4},{t}^{2}+5\rangle \cdot  \langle 1,2t\rangle dt={\int }_{0}^{1}({t}^{4}+2{t}^{3}+10t)dt\\ & ={[\frac{{t}^{5}}{5}+\frac{{t}^{4}}{2}+5{t}^{2}]}_{0}^{1}=\frac{57}{10}.\end{matrix}$$

Since ${\int }_{{C}_{1}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}\ne {\int }_{{C}_{2}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}},$ the value of a line integral of **F** depends on the path between two given points. Therefore, **F** is not independent of path, and **F** is not conservative.

![Curves ${C}_{1}$ and ${C}_{2}$ are both oriented from left to right.](images/CNX_Calc_Figure_16_03_009.jpg)

**Checkpoint 6.27.** Show that $\mathbf{\text{F}}(x,y)=\langle xy,{x}^{2}{y}^{2}\rangle$ is not path independent by considering the line segment from $(0,0)$ to $(2,2)$ and the piece of the graph of $y=\frac{{x}^{2}}{2}$ that goes from $(0,0)$ to $(2,2).$

**Solution.** If ${C}_{1}$ and ${C}_{2}$ represent the two curves, then ${\int }_{{C}_{1}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}\ne {\int }_{{C}_{2}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}.$

**Hint.** Calculate the corresponding line integrals.

### Conservative Vector Fields and Potential Functions

As we have learned, the Fundamental Theorem for Line Integrals says that if **F** is conservative, then calculating ${\int }_{C}\mathbf{\text{F}}\cdot  dr$ has two steps: first, find a potential function $f$ for **F** and, second, calculate $f({P}_{1})-f({P}_{0}),$ where ${P}_{1}$ is the endpoint of *C* and ${P}_{0}$ is the starting point. To use this theorem for a conservative field **F**, we must be able to find a potential function $f$ for **F**. Therefore, we must answer the following question: Given a conservative vector field **F**, how do we find a function $f$ such that $\nabla f=\mathbf{\text{F}}?$ Before giving a general method for finding a potential function, let’s motivate the method with an example.

**Example 6.31.** *Finding a Potential Function.* Find a potential function for $\mathbf{\text{F}}(x,y)=\langle 2x{y}^{3},3{x}^{2}{y}^{2}+\cos  (y)\rangle ,$ thereby showing that **F** is conservative.

**Solution.** Suppose that $f(x,y)$ is a potential function for **F**. Then, $\nabla f=\mathbf{\text{F}},$ and therefore

$${f}_{x}=2x{y}^{3}\;\text{and}\;{f}_{y}=3{x}^{2}{y}^{2}+\cos  \;y.$$

Integrating the equation ${f}_{x}=2x{y}^{3}$ with respect to *x* yields the equation

$$f(x,y)={x}^{2}{y}^{3}+h(y).$$

Notice that since we are integrating a two-variable function with respect to *x*, we must add a constant of integration that is a constant with respect to *x*, but may still be a function of *y*. The equation $f(x,y)={x}^{2}{y}^{3}+h(y)$ can be confirmed by taking the partial derivative with respect to *x*:

$$\frac{\partial f}{\partial x}=\frac{\partial }{\partial x}({x}^{2}{y}^{3})+\frac{\partial }{\partial x}(h(y))=2x{y}^{3}+0=2x{y}^{3}.$$

Since $f$ is a potential function for **F**,

$${f}_{y}=3{x}^{2}{y}^{2}+\cos  (y),$$

and therefore

$$3{x}^{2}{y}^{2}+{h}^{\prime }(y)=3{x}^{2}{y}^{2}+\cos  (y).$$

This implies that $h\prime (y)=\cos  \;y,$ so $h(y)=\sin  \;y+C.$ Therefore, *any* function of the form $f(x,y)={x}^{2}{y}^{3}+\sin  (y)+C$ is a potential function. Taking, in particular, $C=0$ gives the potential function $f(x,y)={x}^{2}{y}^{3}+\sin  (y).$

To verify that $f$ is a potential function, note that $\nabla f=\langle 2x{y}^{3},3{x}^{2}{y}^{2}+\cos  \;y\rangle =\mathbf{\text{F}}.$

**Checkpoint 6.28.** Find a potential function for $\mathbf{\text{F}}(x,y)=\langle {e}^{x}{y}^{3}+y,3{e}^{x}{y}^{2}+x\rangle .$

**Solution.** $f(x,y)={e}^{x}{y}^{3}+xy$

**Hint.** Follow the steps in Example 6.31.

The logic of the previous example extends to finding the potential function for any conservative vector field in ${ℝ}^{2}.$ Thus, we have the following problem-solving strategy for finding potential functions:

> **Problem-Solving Strategy: Finding a Potential Function for a Conservative Vector Field $\mathbf{\text{F}}(x,y)=\langle P(x,y),Q(x,y)\rangle$.**
> 1. Integrate *P* with respect to *x*. This results in a function of the form $g(x,y)+h(y),$ where $h(y)$ is unknown.
> 2. Take the partial derivative of $g(x,y)+h(y)$ with respect to *y*, which results in the function ${g}_{y}(x,y)+{h}^{\prime }(y).$
> 3. Use the equation ${g}_{y}(x,y)+{h}^{\prime }(y)=Q(x,y)$ to find ${h}^{\prime }(y).$
> 4. Integrate ${h}^{\prime }(y)$ to find $h(y).$
> 5. Any function of the form $f(x,y)=g(x,y)+h(y)+C,$ where *C* is a constant, is a potential function for **F**.

We can adapt this strategy to find potential functions for vector fields in ${ℝ}^{3},$ as shown in the next example.

**Example 6.32.** *Finding a Potential Function in ${ℝ}^{3}$.* Find a potential function for $\mathbf{\text{F}}(x,y,z)=\langle 2xy,{x}^{2}+2y{z}^{3},3{y}^{2}{z}^{2}+2z\rangle ,$ thereby showing that $\mathbf{\text{F}}$ is conservative.

**Solution.** Suppose that $f$ is a potential function. Then, $\nabla f=\mathbf{\text{F}}$ and therefore ${f}_{x}=2xy.$ Integrating this equation with respect to *x* yields the equation $f(x,y,z)={x}^{2}y+g(y,z)$ for some function *g*. Notice that, in this case, the constant of integration with respect to *x* is a function of *y* and *z*.

Since $f$ is a potential function,

$${x}^{2}+2y{z}^{3}={f}_{y}={x}^{2}+{g}_{y}.$$

Therefore,

$${g}_{y}=2y{z}^{3}.$$

Integrating this function with respect to *y* yields

$$g(y,z)={y}^{2}{z}^{3}+h(z)$$

for some function $h(z)$ of *z* alone. (Notice that, because we know that *g* is a function of only *y* and *z*, we do not need to write $g(y,z)={y}^{2}{z}^{3}+h(x,z).)$ Therefore,

$$f(x,y,z)={x}^{2}y+g(y,z)={x}^{2}y+{y}^{2}{z}^{3}+h(z).$$

To find $f$, we now must only find *h*. Since $f$ is a potential function,

$$3{y}^{2}{z}^{2}+2z={g}_{z}=3{y}^{2}{z}^{2}+{h}^{\prime }(z).$$

This implies that ${h}^{\prime }(z)=2z,$ so $h(z)={z}^{2}+C.$ Letting $C=0$ gives the potential function

$$f(x,y,z)={x}^{2}y+{y}^{2}{z}^{3}+{z}^{2}.$$

To verify that $f$ is a potential function, note that $\nabla f=\langle 2xy,{x}^{2}+2y{z}^{3},3{y}^{2}{z}^{2}+2z\rangle =\mathbf{\text{F}}.$

**Checkpoint 6.29.** Find a potential function for $\mathbf{\text{F}}(x,y,z)=\langle 12{x}^{2},\cos  \;y\;\cos  \;z,1-\sin  \;y\;\sin  \;z\rangle .$

**Solution.** $f(x,y,z)=4{x}^{3}+\sin  \;y\;\cos  \;z+z$

**Hint.** Following Example 6.32, begin by integrating with respect to *x.*

We can apply the process of finding a potential function to a gravitational force. Recall that, if an object has unit mass and is located at the origin, then the gravitational force in ${ℝ}^{2}$ that the object exerts on another object of unit mass at the point $(x,y)$ is given by vector field

$$\mathbf{\text{F}}(x,y)=-G\langle \frac{x}{{({x}^{2}+{y}^{2})}^{3\text{/}2}},\frac{y}{{({x}^{2}+{y}^{2})}^{3\text{/}2}}\rangle ,$$

where *G* is the universal gravitational constant. In the next example, we build a potential function for **F**, thus confirming what we already know: that gravity is conservative.

**Example 6.33.** *Finding a Potential Function.* Find a potential function $f$ for $\mathbf{\text{F}}(x,y)=-G\langle \frac{x}{{({x}^{2}+{y}^{2})}^{3\text{/}2}},\frac{y}{{({x}^{2}+{y}^{2})}^{3\text{/}2}}\rangle .$

**Solution.** Suppose that $f$ is a potential function. Then, $\nabla f=\mathbf{\text{F}}$ and therefore

$${f}_{x}=\frac{-Gx}{{({x}^{2}+{y}^{2})}^{3\text{/}2}}.$$

To integrate this function with respect to *x,* we can use *u*-substitution. If $u={x}^{2}+{y}^{2},$ then $\frac{du}{2}=xdx,$ so

$$\begin{matrix}\int \frac{-Gx}{{({x}^{2}+{y}^{2})}^{3\text{/}2}}dx & =\int \frac{-G}{2{u}^{3\text{/}2}}du\\ & =\frac{G}{\sqrt{u}}+h(y)\\ & =\frac{G}{\sqrt{{x}^{2}+{y}^{2}}}+h(y)\end{matrix}$$

for some function $h(y).$ Therefore,

$$f(x,y)=\frac{G}{\sqrt{{x}^{2}+{y}^{2}}}+h(y).$$

Since $f$ is a potential function for **F**,

$${f}_{y}=\frac{-Gy}{{({x}^{2}+{y}^{2})}^{3\text{/}2}}.$$

Since $f(x,y)=\frac{G}{\sqrt{{x}^{2}+{y}^{2}}}+h(y),$ ${f}_{y}$ also equals $\frac{-Gy}{{({x}^{2}+{y}^{2})}^{3\text{/}2}}+{h}^{\prime }(y).$

Therefore,

$$\frac{-Gy}{{({x}^{2}+{y}^{2})}^{3\text{/}2}}+h\prime (y)=\frac{-Gy}{{({x}^{2}+{y}^{2})}^{3\text{/}2}},$$

which implies that ${h}^{\prime }(y)=0.$ Thus, we can take $h(y)$ to be any constant; in particular, we can let $h(y)=0.$ The function

$$f(x,y)=\frac{G}{\sqrt{{x}^{2}+{y}^{2}}}$$

is a potential function for the gravitational field **F**. To confirm that $f$ is a potential function, note that

$$\begin{matrix}\nabla f & =\langle -\frac{1}{2}\;\frac{G}{{({x}^{2}+{y}^{2})}^{3\text{/}2}}(2x),-\frac{1}{2}\;\frac{G}{{({x}^{2}+{y}^{2})}^{3\text{/}2}}(2y)\rangle \\ & =\langle \frac{-Gx}{{({x}^{2}+{y}^{2})}^{3\text{/}2}},\frac{-Gy}{{({x}^{2}+{y}^{2})}^{3\text{/}2}}\rangle \\ & =\mathbf{\text{F}}.\end{matrix}$$

**Checkpoint 6.30.** Find a potential function $f$ for the three-dimensional gravitational force $\mathbf{\text{F}}(x,y,z)=\langle \frac{-Gx}{{({x}^{2}+{y}^{2}+{z}^{2})}^{3\text{/}2}},\frac{-Gy}{{({x}^{2}+{y}^{2}+{z}^{2})}^{3\text{/}2}},\frac{-Gz}{{({x}^{2}+{y}^{2}+{z}^{2})}^{3\text{/}2}}\rangle .$

**Solution.** $f(x,y,z)=\frac{G}{\sqrt{{x}^{2}+{y}^{2}+{z}^{2}}}$

**Hint.** Use the Problem-Solving Strategy.

### Testing a Vector Field

Until now, we have worked with vector fields that we know are conservative, but if we are not told that a vector field is conservative, we need to be able to test whether it is conservative. Recall that, if **F** is conservative, then **F** has the cross-partial property (see [Section 6.1](chapter_06.md#61-vector-fields)). That is, if $\mathbf{\text{F}}=\langle P,Q,R\rangle$ is conservative, then ${P}_{y}={Q}_{x},{P}_{z}={R}_{x},$ and ${Q}_{z}={R}_{y}.$ So, if **F** has the cross-partial property, then is **F** conservative? If the domain of **F** is open and simply connected, then the answer is yes.

> **The Cross-Partial Test for Conservative Fields.** If $\mathbf{\text{F}}=\langle P,Q,R\rangle$ is a vector field on an open, simply connected region *D* and ${P}_{y}={Q}_{x},{P}_{z}={R}_{x},$ and ${Q}_{z}={R}_{y}$ throughout *D*, then **F** is conservative.

Although a proof of this theorem is beyond the scope of the text, we can discover its power with some examples. Later, we see why it is necessary for the region to be simply connected.

Combining this theorem with the cross-partial property, we can determine whether a given vector field is conservative:

> **Cross-Partial Property of Conservative Fields.** Let $\mathbf{\text{F}}=\langle P,Q,R\rangle$ be a vector field on an open, simply connected region *D.* Then ${P}_{y}={Q}_{x},{P}_{z}={R}_{x},$ and ${Q}_{z}={R}_{y}$ throughout *D* if and only if **F** is conservative.

The version of this theorem in ${ℝ}^{2}$ is also true. If $\mathbf{\text{F}}=\langle P,Q\rangle$ is a vector field on an open, simply connected domain in ${ℝ}^{2},$ then **F** is conservative if and only if ${P}_{y}={Q}_{x}.$

**Example 6.34.** *Determining Whether a Vector Field Is Conservative.* Determine whether vector field $\mathbf{\text{F}}(x,y,z)=\langle x{y}^{2}z,{x}^{2}yz,{z}^{2}\rangle$ is conservative.

**Solution.** Note that the domain of **F** is all of ${ℝ}^{2}$ and ${ℝ}^{3}$ is simply connected. Therefore, we can use Section 6.3 to determine whether **F** is conservative. Let

$$P(x,y,z)=x{y}^{2}z,Q(x,y,z)={x}^{2}yz,\;\text{and}\;R(x,y,z)={z}^{2}.$$

Since ${Q}_{z}={x}^{2}y$ and ${R}_{y}=0,$ the vector field is not conservative.

**Example 6.35.** *Determining Whether a Vector Field Is Conservative.* Determine vector field $\mathbf{\text{F}}(x,y)=\langle x\;\ln  (y),\frac{{x}^{2}}{2y}\rangle$ is conservative.

**Solution.** Note that the domain of **F** is the part of ${ℝ}^{2}$ in which $y>0.$ Thus, the domain of **F** is part of a plane above the *x*-axis, and this domain is simply connected (there are no holes in this region and this region is connected). Therefore, we can use Section 6.3 to determine whether **F** is conservative. Let

$$P(x,y)=x\;\ln  (y)\;\text{and}\;Q(x,y)=\frac{{x}^{2}}{2y}.$$

Then ${P}_{y}=\frac{x}{y}={Q}_{x}$ and thus **F** is conservative.

**Checkpoint 6.31.** Determine whether $\mathbf{\text{F}}(x,y)=\langle \sin  \;x\;\cos  \;y,\cos  \;x\;\sin  \;y\rangle$ is conservative.

**Solution.** It is conservative.

**Hint.** Use Section 6.3.

When using Section 6.3, it is important to remember that a theorem is a tool, and like any tool, it can be applied only under the right conditions. In the case of Section 6.3, the theorem can be applied only if the domain of the vector field is simply connected.

To see what can go wrong when misapplying the theorem, consider the vector field:

$$\mathbf{\text{F}}(x,y)=\frac{y}{{x}^{2}+{y}^{2}}\mathbf{\text{i}}+\frac{-x}{{x}^{2}+{y}^{2}}\mathbf{\text{j}}.$$

This vector field satisfies the cross-partial property, since

$$\frac{\partial }{\partial y}(\frac{y}{{x}^{2}+{y}^{2}})=\frac{({x}^{2}+{y}^{2})-y(2y)}{{({x}^{2}+{y}^{2})}^{2}}=\frac{{x}^{2}-{y}^{2}}{{({x}^{2}+{y}^{2})}^{2}}$$

and

$$\frac{\partial }{\partial x}(\frac{-x}{{x}^{2}+{y}^{2}})=\frac{-({x}^{2}+{y}^{2})+x(2x)}{{({x}^{2}+{y}^{2})}^{2}}=\frac{{x}^{2}-{y}^{2}}{{({x}^{2}+{y}^{2})}^{2}}.$$

Since **F** satisfies the cross-partial property, we might be tempted to conclude that **F** is conservative. However, **F** is not conservative. To see this, let

$$\mathbf{\text{r}}(t)=\langle \cos  \;t,\sin  \;t\rangle ,0\le t\le pi$$

be a parameterization of the upper half of a unit circle oriented counterclockwise (denote this ${C}_{1})$ and let

$$\text{s}(t)=\langle \cos  \;t,-\sin  \;t\rangle ,0\le t\le pi$$

be a parameterization of the lower half of a unit circle oriented clockwise (denote this ${C}_{2}).$ Notice that ${C}_{1}$ and ${C}_{2}$ have the same starting point and endpoint. Since ${\sin  }^{2}t+{\cos  }^{2}t=1,$

$$\mathbf{\text{F}}(\mathbf{\text{r}}(t))\cdot  {\mathbf{\text{r}}}^{\prime }(t)=\langle \sin  (t),-\cos  (t)\rangle \cdot  \langle -\sin  (t),\cos  (t)\rangle =-1$$

and

$$\begin{matrix}\mathbf{\text{F}}(s(t))\cdot  \mathbf{\text{s}}\prime (t) & =\langle -\sin  \;t,-\cos  \;t\rangle \cdot  \langle -\sin  \;t,-\cos  \;t\rangle \\ & ={\sin  }^{2}t+{\cos  }^{2}t\\ & =1.\end{matrix}$$

Therefore,

$${\int }_{{C}_{1}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}={\int }_{0}^{pi}-1dt=-pi\;\text{and}\;{\int }_{{C}_{2}}\mathbf{\text{F}}\cdot  d\text{r}={\int }_{0}^{pi}1dt=pi.$$

Thus, ${C}_{1}$ and ${C}_{2}$ have the same starting point and endpoint, but ${\int }_{{C}_{1}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}\ne {\int }_{{C}_{2}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}.$ Therefore, **F** is not independent of path and **F** is not conservative.

To summarize: **F** satisfies the cross-partial property and yet **F** is not conservative. What went wrong? Does this contradict Section 6.3? The issue is that the domain of **F** is all of ${ℝ}^{2}$ except for the origin. In other words, the domain of **F** has a hole at the origin, and therefore the domain is not simply connected. Since the domain is not simply connected, Section 6.3 does not apply to **F**.

We close this section by looking at an example of the usefulness of the Fundamental Theorem for Line Integrals. Now that we can test whether a vector field is conservative, we can always decide whether the Fundamental Theorem for Line Integrals can be used to calculate a vector line integral. If we are asked to calculate an integral of the form ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}},$ then our first question should be: Is **F** conservative? If the answer is yes, then we should find a potential function and use the Fundamental Theorem for Line Integrals to calculate the integral. If the answer is no, then the Fundamental Theorem for Line Integrals can’t help us and we have to use other methods, such as using [Section 6.2](chapter_06.md#62-line-integrals).

**Example 6.36.** *Using the Fundamental Theorem for Line Integrals.* Calculate line integral ${\int }_{C}\mathbf{\text{F}}\cdot  d\text{r},$ where $\mathbf{\text{F}}(x,y,z)=\langle 2x{e}^{y}z+{e}^{x}z,{x}^{2}{e}^{y}z,{x}^{2}{e}^{y}+{e}^{x}\rangle$ and *C* is any smooth curve that goes from the origin to $(1,1,1).$

**Solution.** Before trying to compute the integral, we need to determine whether **F** is conservative and whether the domain of **F** is simply connected. The domain of **F** is all of ${ℝ}^{3},$ which is connected and has no holes. Therefore, the domain of **F** is simply connected. Let

$$P(x,y,z)=2x{e}^{y}z+{e}^{x}z,Q(x,y,z)={x}^{2}{e}^{y}z,\;\text{and}\;R(x,y,z)={x}^{2}{e}^{y}+{e}^{x}$$

so that $\mathbf{\text{F}}=\langle P,Q,R\rangle .$ Since the domain of **F** is simply connected, we can check the cross partials to determine whether **F** is conservative. Note that

$$\begin{matrix}{P}_{y} & = & 2x{e}^{y}z={Q}_{x}\\{P}_{z} & = & 2x{e}^{y}+{e}^{x}={R}_{x}\\{Q}_{z} & = & {x}^{2}{e}^{y}={R}_{y}.\end{matrix}$$

Therefore, **F** is conservative.

To evaluate ${\int }_{C}\mathbf{\text{F}}\cdot  d\text{r}$ using the Fundamental Theorem for Line Integrals, we need to find a potential function $f$ for **F**. Let $f$ be a potential function for **F**. Then, $\nabla f=\mathbf{\text{F}},$ and therefore ${f}_{x}=2x{e}^{y}z+{e}^{x}z.$ Integrating this equation with respect to *x* gives $f(x,y,z)={x}^{2}{e}^{y}z+{e}^{x}z+h(y,z)$ for some function *h*. Differentiating this equation with respect to *y* gives ${x}^{2}{e}^{y}z+{h}_{y}=Q={x}^{2}{e}^{y}z,$ which implies that ${h}_{y}=0.$ Therefore, *h* is a function of *z* only, and $f(x,y,z)={x}^{2}{e}^{y}z+{e}^{x}z+h(z).$ To find *h*, note that ${f}_{z}={x}^{2}{e}^{y}+{e}^{x}+h\prime (z)=R={x}^{2}{e}^{y}+{e}^{x}.$ Therefore, $h\prime (z)=0$ and we can take $h(z)=0.$ A potential function for **F** is $f(x,y,z)={x}^{2}{e}^{y}z+{e}^{x}z.$

Now that we have a potential function, we can use the Fundamental Theorem for Line Integrals to evaluate the integral. By the theorem,

$$\begin{matrix}{\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}} & ={\int }_{C}\nabla f\cdot  d\mathbf{\text{r}}\\ & =f(1,1,1)-f(0,0,0)\\ & =2e.\end{matrix}$$

**Analysis.** Notice that if we hadn’t recognized that **F** is conservative, we would have had to parameterize *C* and use [Section 6.2](chapter_06.md#62-line-integrals). Since curve *C* is unknown, using the Fundamental Theorem for Line Integrals is much simpler.

**Checkpoint 6.32.** Calculate integral ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}},$ where $\mathbf{\text{F}}(x,y)=\langle \sin  \;x\;\sin  \;y,5-\cos  \;x\;\cos  \;y\rangle$ and *C* is a semicircle with starting point $(0,pi)$ and endpoint $(0,-pi).$

**Solution.** $-10pi$

**Hint.** Use the Fundamental Theorem for Line Integrals.

**Example 6.37.** *Work Done on a Particle.* Let $\mathbf{\text{F}}(x,y)=\langle 2x{y}^{2},2{x}^{2}y\rangle$ be a force field. Suppose that a particle begins its motion at the origin and ends its movement at any point in a plane that is not on the *x*-axis or the *y*-axis. Furthermore, the particle’s motion can be modeled with a smooth parameterization. Show that **F** does positive work on the particle.

**Solution.** We show that **F** does positive work on the particle by showing that **F** is conservative and then by using the Fundamental Theorem for Line Integrals.

To show that **F** is conservative, suppose $f(x,y)$ were a potential function for **F**. Then, $\nabla f=\mathbf{\text{F}}=\langle 2x{y}^{2},2{x}^{2}y\rangle$ and therefore ${f}_{x}=2x{y}^{2}$ and ${f}_{y}=2{x}^{2}y.$ Equation ${f}_{x}=2x{y}^{2}$ implies that $f(x,y)={x}^{2}{y}^{2}+h(y).$ Deriving both sides with respect to *y* yields ${f}_{y}=2{x}^{2}y+{h}^{\prime }(y).$ Therefore, ${h}^{\prime }(y)=0$ and we can take $h(y)=0.$

If $f(x,y)={x}^{2}{y}^{2},$ then note that $\nabla f=\langle 2x{y}^{2},2{x}^{2}y\rangle =\mathbf{\text{F}},$ and therefore $f$ is a potential function for **F**.

Let $(a,b)$ be the point at which the particle stops is motion, and let *C* denote the curve that models the particle’s motion. The work done by **F** on the particle is ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}.$ By the Fundamental Theorem for Line Integrals,

$$\begin{matrix}{\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}} & ={\int }_{C}\nabla f\cdot  d\mathbf{\text{r}}\\ & =f(a,b)-f(0,0)\\ & ={a}^{2}{b}^{2}.\end{matrix}$$

Since $a\ne 0$ and $b\ne 0,$ by assumption, ${a}^{2}{b}^{2}>0.$ Therefore, ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}>0,$ and **F** does positive work on the particle.

**Analysis.** Notice that this problem would be much more difficult without using the Fundamental Theorem for Line Integrals. To apply the tools we have learned, we would need to give a curve parameterization and use [Section 6.2](chapter_06.md#62-line-integrals). Since the path of motion *C* can be as exotic as we wish (as long as it is smooth), it can be very difficult to parameterize the motion of the particle.

**Checkpoint 6.33.** Let $\mathbf{\text{F}}(x,y)=\langle 4{x}^{3}{y}^{4},4{x}^{4}{y}^{3}\rangle ,$ and suppose that a particle moves from point $(4,4)$ to $(1,1)$ along any smooth curve. Is the work done by **F** on the particle positive, negative, or zero?

**Solution.** Negative

**Hint.** Use the Fundamental Theorem for Line Integrals.

### Key Concepts

- The theorems in this section require curves that are closed, simple, or both, and regions that are connected or simply connected.
- The line integral of a conservative vector field can be calculated using the Fundamental Theorem for Line Integrals. This theorem is a generalization of the Fundamental Theorem of Calculus in higher dimensions. Using this theorem usually makes the calculation of the line integral easier.
- Conservative fields are independent of path. The line integral of a conservative field depends only on the value of the potential function at the endpoints of the domain curve.
- Given vector field **F**, we can test whether **F** is conservative by using the cross-partial property. If **F** has the cross-partial property and the domain is simply connected, then **F** is conservative (and thus has a potential function). If **F** is conservative, we can find a potential function by using the Problem-Solving Strategy.
- The circulation of a conservative vector field on a simply connected domain over a closed curve is zero.

### Key Equations

|  |  |
|---|---|
| **Fundamental Theorem for Line Integrals** | ${\int }_{C}\nabla f\cdot  d\mathbf{\text{r}}=f(\mathbf{\text{r}}(b))-f(\mathbf{\text{r}}(a))$ |
| **Circulation of a conservative field over curve *C* that encloses a simply connected region** | ${\int }_{C}\nabla f\cdot  d\mathbf{\text{r}}=0$ |

### Exercises

**1.** *True* or *False?* If vector field **F** is conservative on the open and connected region *D*, then line integrals of **F** are path independent on *D*, regardless of the shape of *D*.

**Solution.** True

**2.** *True* or *False?* Function $\mathbf{\text{r}}(t)=\mathbf{\text{a}}+t(\mathbf{\text{b}}-\mathbf{\text{a}}),$ where $0\le t\le 1,$ parameterizes the straight-line segment from $\mathbf{\text{a}}\;\text{to}\;\mathbf{\text{b}}.$

**3.** *True* or *False?* Vector field $\mathbf{\text{F}}(x,y,z)=(y\;\sin  \;z)\mathbf{\text{i}}+(x\;\sin  \;z)\mathbf{\text{j}}+(xy\;\cos  \;z)\mathbf{\text{k}}$ is conservative.

**Solution.** True

**4.** *True* or *False?* Vector field $\mathbf{\text{F}}(x,y,z)=y\mathbf{\text{i}}+(x+z)\mathbf{\text{j}}-y\mathbf{\text{k}}$ is conservative.

**5.** Verify the Fundamental Theorem of Line Integrals for ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}$ by computing the integral using a parameterization and, separately, by finding a potential function for the case when $\mathbf{\text{F}}(x,y)=(2x+2y)\mathbf{\text{i}}+(2x+2y)\mathbf{\text{j}}$ and *C* is a portion of circle ${x}^{2}+{y}^{2}=25$ oriented counterclockwise from (5, 0) to (3, 4).

**Solution.** ${\int }_{C}^{}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}=24$

**6.** **[T]** Find ${\int }_{C}^{}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}},$ where $\mathbf{\text{F}}(x,y)=(y{e}^{xy}+\cos  \;x)\mathbf{\text{i}}+(x{e}^{xy}+\frac{1}{{y}^{2}+1})\mathbf{\text{j}}$ and *C* is a portion of curve $y=\sin  \;x$ from $x=0$ to $x=\frac{pi}{2}.$

**7.** **[T]** Evaluate line integral ${\int }_{C}^{}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}},$ where $\mathbf{\text{F}}(x,y)=({e}^{x}\sin  \;y-y)\mathbf{\text{i}}+({e}^{x}\cos  \;y-x-2)\mathbf{\text{j}},$ and *C* is the path given by $\mathbf{r}(t)=[{t}^{3}\sin  \;\frac{pit}{2}]\mathbf{\text{i}}-[\frac{pi}{2}\cos  (\frac{pit}{2}+\frac{pi}{2})]\mathbf{\text{j}}$ for $0\le t\le 1.$

**Solution.** ${\int }_{C}^{}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}=e-\frac{3pi}{2}$

For the following exercises, determine whether the vector field is conservative and, if it is, find the potential function.

**8.** $\mathbf{\text{F}}(x,y)=2x{y}^{3}\mathbf{\text{i}}+3{y}^{2}{x}^{2}\mathbf{\text{j}}$

**9.** $\mathbf{\text{F}}(x,y)=(-y+{e}^{x}\sin  \;y)\mathbf{\text{i}}+[(x+2){e}^{x}\cos  \;y]\mathbf{\text{j}}$

**Solution.** Not conservative

**10.** $\mathbf{\text{F}}(x,y)=({e}^{2x}\sin  \;y)\mathbf{\text{i}}+[{e}^{2x}\cos  \;y]\mathbf{\text{j}}$

**11.** $\mathbf{\text{F}}(x,y)=(6x+5y)\mathbf{\text{i}}+(5x+4y)\mathbf{\text{j}}$

**Solution.** Conservative, $f(x,y)=3{x}^{2}+5xy+2{y}^{2}$

**12.** $\mathbf{\text{F}}(x,y)=[2x\;\cos  (y)-y\;\cos  (x)]\mathbf{\text{i}}+[-{x}^{2}\sin  (y)-\sin  (x)]\mathbf{\text{j}}$

**13.** $\mathbf{\text{F}}(x,y)=[y{e}^{x}+\sin  (y)]\mathbf{\text{i}}+[{e}^{x}+x\;\cos  (y)]\mathbf{\text{j}}$

**Solution.** Conservative, $f(x,y)=y{e}^{x}+x\;\sin  (y)$

For the following exercises, evaluate the line integrals using the Fundamental Theorem of Line Integrals.

**14.** ${\int }_{C}(y\mathbf{\text{i}}+x\mathbf{\text{j}})\cdot  d\mathbf{\text{r}},$ where *C* is any path from (0, 0) to (2, 4)

**15.** ${\int }_{C}(2ydx+2xdy),$ where *C* is the line segment from (0, 0) to (4, 4)

**Solution.** ${\int }_{C}(2ydx+2xdy)=32$

**16.** **[T]** ${\int }_{C}[\arctan  \;\frac{y}{x}-\frac{xy}{{x}^{2}+{y}^{2}}]dx+[\frac{{x}^{2}}{{x}^{2}+{y}^{2}}+{e}^{-y}(1-y)]dy,$ where *C* is any smooth curve from (1, 1) to $(-1,2)$

**17.** Find the conservative vector field for the potential function

$$f(x,y)=5{x}^{2}+3xy+{10y}^{2}.$$

**Solution.** $\mathbf{\text{F}}(x,y)=(10x+3y)\mathbf{\text{i}}+(3x+20y)\mathbf{\text{j}}$

For the following exercises, determine whether the vector field is conservative and, if so, find a potential function.

**18.** $\mathbf{\text{F}}(x,y)=(12xy)\mathbf{\text{i}}+6({x}^{2}+{y}^{2})\mathbf{\text{j}}$

**19.** $\mathbf{\text{F}}(x,y)=({e}^{x}\cos  \;y)\mathbf{\text{i}}+6({e}^{x}\sin  \;y)\mathbf{\text{j}}$

**Solution.** **F** is not conservative.

**20.** $\mathbf{\text{F}}(x,y)=(2xy{e}^{{x}^{2}y})\mathbf{\text{i}}+({x}^{2}{e}^{{x}^{2}y})\mathbf{\text{j}}$

**21.** $\mathbf{\text{F}}(x,y\text{,}\;z)=(y{e}^{z})\mathbf{\text{i}}+(x{e}^{z})\mathbf{\text{j}}+(xy{e}^{z})\mathbf{\text{k}}$

**Solution.** **F** is conservative and a potential function is $f(x,y\text{,}\;z)=xy{e}^{z}.$

**22.** $\mathbf{\text{F}}(x,y\text{,}\;z)=(\sin  \;y)\mathbf{\text{i}}-(x\;\cos  \;y)\mathbf{\text{j}}+\mathbf{\text{k}}$

**23.** $\mathbf{\text{F}}(x,y\text{,}\;z)=(-\frac{1}{y})\mathbf{\text{i}}+(\frac{x}{{y}^{2}})\mathbf{\text{j}}+(2z-1)\mathbf{\text{k}}$

**Solution.** **F** is conservative and a potential function is $f(x,y,z)={z}^{2}-z-\frac{x}{y}.$

**24.** $\mathbf{\text{F}}(x,y,z)=3{z}^{2}\mathbf{\text{i}}-\cos  \;y\mathbf{\text{j}}+2xz\mathbf{\text{k}}$

**25.** $\mathbf{\text{F}}(x,y\text{,}\;z)=(2xy)\mathbf{\text{i}}+({x}^{2}+2yz)\mathbf{\text{j}}+{y}^{2}\mathbf{\text{k}}$

**Solution.** **F** is conservative and a potential function is $f(x,y\text{,}\;z)={x}^{2}y+{y}^{2}z.$

**26.** $\mathbf{\text{F}}(x,y)=(4{e}^{x}\cos  \;y)\mathbf{\text{i}}-(4{e}^{x}\sin  \;y)\mathbf{\text{j}}$

**27.** $\mathbf{\text{F}}(x,y)=(y{e}^{{x}^{2}})\mathbf{\text{i}}+({x}^{2}{e}^{{y}^{2}})\mathbf{\text{j}}$

**Solution.** **F** is conservative and a potential function is $f(x,y)={e}^{{x}^{2}y}$

For the following exercises, evaluate the integral using the Fundamental Theorem of Line Integrals.

**28.** Evaluate ${\int }_{C}\nabla f\cdot  d\mathbf{\text{r}},$ where $f(x,y\text{,}\;z)=\cos  (pix)+\sin  (piy)-xyz$ and *C* is any path that starts at $(1,\frac{1}{2},2)$ and ends at $(2,1,-1).$

**29.** **[T]** Evaluate ${\int }_{C}\nabla f\cdot  d\mathbf{\text{r}},$ where $f(x,y)=xy+{e}^{x}$ and *C* is a straight line from $(0,0)$ to $(2,1).$

**Solution.** ${\int }_{C}\mathbf{\text{F}}\cdot  dr={e}^{2}+1$

**30.** **[T]** Evaluate ${\int }_{C}\nabla f\cdot  d\mathbf{\text{r}},$ where $f(x,y)={x}^{2}y-x$ and *C* is any path in a plane from (1, 2) to (3, 2).

**31.** Evaluate ${\int }_{C}\nabla f\cdot  d\mathbf{\text{r}},$ where $f(x,y\text{,}\;z)=xy{z}^{2}-yz$ and *C* has initial point (1, 2, 3) and terminal point (3, 5, 1).

**Solution.** ${\int }_{C}\mathbf{\text{F}}\cdot  dr=-2$

For the following exercises, let $\mathbf{\text{F}}(x,y)=2x{y}^{2}\mathbf{\text{i}}+(2y{x}^{2}+2y)\mathbf{\text{j}}$ and $\mathbf{G}(x,y)=(y+x)\mathbf{\text{i}}+(y-x)\mathbf{\text{j}},$ and let *C*₁ be the curve consisting of the circle of radius 2, centered at the origin and oriented counterclockwise, and *C*₂ be the curve consisting of a line segment from (0, 0) to (1, 1) followed by a line segment from (1, 1) to (3, 1).

![A vector fields in two dimensions is shown. It has short arrows close to the origin. Longer arrows are in the upper right corner of quadrant 1 and somewhat in the bottom right of quadrant 4, upper left of quadrant 2, and lower left of quadrant 3. The arrows all point away from the origin at about 90-degrees in their respective quadrants. A unit circle with center at the origin is drawn as C_1. Curve C_2 connects the origin, (1,1), and (3,1) with arrowheads pointing in that order.](images/CNX_Calc_Figure_16_03_202.jpg)

![A vector field has the same curves C_1 and C_2. However, the arrows are different. Here, the arrows spiral out from the origin in a clockwise manner. The further away they are from the origin, the longer they become. They are largely horizontal in quadrants 1 and 3 and largely vertical in quadrants 2 and 4.](images/CNX_Calc_Figure_16_03_203.jpg)

**32.** Calculate the line integral of **F** over *C*₁.

**33.** Calculate the line integral of **G** over *C*₁.

**Solution.** ${\int }_{{C}_{1}}\mathbf{\text{G}}\cdot  d\mathbf{\text{r}}=-8pi$

**34.** Calculate the line integral of **F** over *C*₂.

**35.** Calculate the line integral of **G** over *C*₂.

**Solution.** ${\int }_{{C}_{2}}\mathbf{\text{G}}\cdot  d\mathbf{\text{r}}=7$

**36.** **[T]** Let $\mathbf{\text{F}}(x,y,z)={x}^{2}\mathbf{\text{i}}+z\;\sin  (yz)\mathbf{\text{j}}+y\;\sin  (yz)\mathbf{\text{k}}.$ Calculate ${\int }_{C}\mathbf{\text{F}}\cdot  dr,$ where *C* is a path from $A=(0,0,1)$ to $B=(3,1,2).$

**37.** **[T]** Find line integral ${\int }_{C}\mathbf{\text{F}}\cdot  dr$ of vector field $\mathbf{\text{F}}(x,y,z)=3{x}^{2}z\mathbf{\text{i}}+{z}^{2}\mathbf{\text{j}}+({x}^{3}+2yz)\mathbf{\text{k}}$ along curve *C* parameterized by $\mathbf{r}(t)=(\frac{\ln  \;t}{\ln  \;2})\mathbf{\text{i}}+{t}^{3\text{/}2}\mathbf{\text{j}}+t\;\cos  (pit)\mathbf{k}\text{,}\;1\le t\le 4.$

**Solution.** ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}=159$

For the following exercises, show that the following vector fields are conservative by using a computer. Calculate ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}$ for the given curve.

**38.** $\mathbf{\text{F}}=(x{y}^{2}+3{x}^{2}y)\mathbf{\text{i}}+(x+y){x}^{2}\mathbf{\text{j}};$ *C* is the curve consisting of line segments from $(1,1)$ to $(0,2)$ to $(3,0).$

**39.** $\mathbf{\text{F}}=\frac{2x}{{y}^{2}+1}\mathbf{\text{i}}-\frac{2y({x}^{2}+1)}{{({y}^{2}+1)}^{2}}\mathbf{\text{j}};$ *C* is parameterized by $x={t}^{3}-1,y={t}^{6}-t,0\le t\le 1.$

**Solution.** ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}=-1$

**40.** **[T]** $\mathbf{\text{F}}=[\cos  (x{y}^{2})-x{y}^{2}\sin  (x{y}^{2})]\mathbf{\text{i}}-2{x}^{2}y\;\sin  (x{y}^{2})\mathbf{\text{j}};$ *C* is curve $\mathbf{r}(t)=\left\langle {e}^{t},{e}^{t+1} \right\rangle,-1\le t\le 0.$

**41.** The mass of Earth is approximately $6\;\times \;{10}^{27}\text{g}$ and that of the Sun is 330,000 times as much. The gravitational constant is $6.7\;\times \;{10}^{-8}{\text{cm}}^{3}\text{/}({\text{s}}^{2}\cdot  \text{g}).$ The distance of Earth from the Sun is about $1.5\;\times \;{10}^{12}\text{cm}.$ Compute, approximately, the work necessary to increase the distance of Earth from the Sun by $1\;\text{cm}.$

**Solution.** $4\;\times \;{10}^{29}\text{erg}$

**42.** **[T]** Let $\mathbf{\text{F}}=({e}^{x}\sin  \;y)\mathbf{\text{i}}+({e}^{x}\cos  \;y)\mathbf{\text{j}}+{z}^{2}\mathbf{\text{k}}.$ Evaluate the integral ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{r},$ where $C$ is the curve $\mathbf{r}(t)=\left\langle \sqrt{t},{t}^{3},{e}^{\sqrt{t}} \right\rangle,0\le t\le 1.$

**43.** **[T]** Let $\mathbf{\text{r}}:[1,2]\to {ℝ}^{2}$ be given by $x={e}^{t-1},y=\sin  (\frac{pi}{t}).$ Use a computer to compute the integral ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}={\int }_{C}2x\;\cos  \;ydx-{x}^{2}\sin  \;ydy,$ where $\mathbf{\text{F}}=(2x\;\cos  \;y)\mathbf{\text{i}}-({x}^{2}\sin  \;y)\mathbf{\text{j}}.$

**Solution.** ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}\approx 2.9923$

**44.** **[T]** Use a computer algebra system to find the mass of a wire that lies along curve $\mathbf{\text{r}}(t)=({t}^{2}-1)\mathbf{\text{j}}+2t\mathbf{\text{k}},0\le t\le 1,$ if the density is $\frac{3}{2}t.$

**45.** Find the circulation and flux of field $\mathbf{\text{F}}=-y\mathbf{\text{i}}+x\mathbf{\text{j}}$ around and across the closed semicircular path that consists of semicircular arch ${\mathbf{\text{r}}}_{1}(t)=(a\;\cos  \;t)\mathbf{\text{i}}+(a\;\sin  \;t)\mathbf{\text{j}},0\le t\le pi,$ followed by line segment ${\mathbf{\text{r}}}_{2}(t)=t\mathbf{\text{i}},-a\le t\le a.$

![A vector field in two dimensions. The arrows are shorter the closer they are to the origin. They surround the origin in a counterclockwise radial pattern. The outline of the circle has counterclockwise arrows. The upper half of a circle with radius 2 and center at the origin is drawn. (-2,0) and (2,0) are labeled as –a and a, respectively, and the curve is labeled r_1.](images/CNX_Calc_Figure_16_03_204.jpg)

**Solution.** $\text{circulation}=pi{a}^{2}\;\text{and flux}=0$

**46.** Compute ${\int }_{C}\cos  \;x\;\cos  \;ydx-\sin  \;x\;\sin  \;ydy,$ where $\text{c}(t)=\left\langle t,{t}^{2} \right\rangle,0\le t\le 1.$

**47.** Complete the proof of Section 6.3 by showing that ${f}_{y}=Q(x,y).$

### Key Terms

- **closed curve** — a curve that begins and ends at the same point
- **connected region** — a region in which any two points can be connected by a path with a trace contained entirely inside the region
- **Fundamental Theorem for Line Integrals** — the value of line integral ${\int }_{C}\nabla f\cdot  d\mathbf{\text{r}}$ depends only on the value of $f$ at the endpoints of *C*: ${\int }_{C}\nabla f\cdot  d\mathbf{\text{r}}=f(\mathbf{\text{r}}(b))-f(\mathbf{\text{r}}(a))$
- **independence of path** — a vector field **F** has path independence if ${\int }_{{C}_{1}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}={\int }_{{C}_{2}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}$ for any curves ${C}_{1}$ and ${C}_{2}$ in the domain of **F** with the same initial points and terminal points
- **simple curve** — a curve that does not cross itself
- **simply connected region** — a region that is connected and has the property that any closed curve that lies entirely inside the region encompasses points that are entirely inside the region


## 6.4. Green’s Theorem


**Learning Objectives.**

- Apply the circulation form of Green’s theorem.
- Apply the flux form of Green’s theorem.
- Calculate circulation and flux on more general regions.

In this section, we examine Green’s theorem, which is an extension of the Fundamental Theorem of Calculus to two dimensions. Green’s theorem has two forms: a circulation form and a flux form, both of which require region *D* in the double integral to be simply connected. However, we will extend Green’s theorem to regions that are not simply connected.

Put simply, Green’s theorem relates a line integral around a simply closed plane curve *C* and a double integral over the region enclosed by *C*. The theorem is useful because it allows us to translate difficult line integrals into more simple double integrals, or difficult double integrals into more simple line integrals.

### Extending the Fundamental Theorem of Calculus

Recall that the Fundamental Theorem of Calculus says that

$${\int }_{a}^{b}{F}^{\prime }(x)dx=F(b)-F(a).$$

As a geometric statement, this equation says that the integral over the region below the graph of ${F}^{\prime }(x)$ and above the line segment $[a,b]$ depends only on the value of *F* at the endpoints *a* and *b* of that segment. Since the numbers *a* and *b* are the boundary of the line segment $[a,b],$ the theorem says we can calculate integral ${\int }_{a}^{b}F\prime (x)dx$ based on information about the boundary of line segment $[a,b]$ (Figure 6.31). The same idea is true of the Fundamental Theorem for Line Integrals:

$${\int }_{C}\nabla f\cdot  d\mathbf{\text{r}}=f(\mathbf{\text{r}}(b))-f(\mathbf{\text{r}}(a)).$$

When we have a potential function (an “antiderivative”), we can calculate the line integral based solely on information about the boundary of curve *C*.

![The Fundamental Theorem of Calculus says that the integral over line segment $(a,b)$ depends only on the values of the antiderivative at the endpoints of $(a,b).$](images/CNX_Calc_Figure_16_04_001.jpg)

*Green’s theorem* takes this idea and extends it to calculating double integrals. Green’s theorem says that we can calculate a double integral over region *D* based solely on information about the boundary of *D*. Green’s theorem also says we can calculate a line integral over a simple closed curve *C* based solely on information about the region that *C* encloses. In particular, Green’s theorem connects a double integral over region *D* to a line integral around the boundary of *D*.

### Circulation Form of Green’s Theorem

The first form of Green’s theorem that we examine is the circulation form. This form of the theorem relates the vector line integral over a simple, closed plane curve *C* to a double integral over the region enclosed by *C*. Therefore, the circulation of a vector field along a simple closed curve can be transformed into a double integral and vice versa.

> **Green’s Theorem, Circulation Form.** Let *D* be an open, simply connected region with a boundary curve *C* that is a piecewise smooth, simple closed curve oriented counterclockwise (Figure 6.32). Let $\mathbf{\text{F}}=\langle P,Q\rangle$ be a vector field with component functions that have continuous partial derivatives on *D*. Then,
> $${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}={\int }_{C}Pdx+Qdy={\iint }_{D}({Q}_{x}-{P}_{y})dA.$$

![The circulation form of Green’s theorem relates a line integral over curve *C* to a double integral over region *D*.](images/CNX_Calc_Figure_16_04_002.jpg)

Notice that Green’s theorem can be used only for a two-dimensional vector field **F**. If **F** is a three-dimensional field, then Green’s theorem does not apply. Since

$${\int }_{C}Pdx+Qdy={\int }_{C}\mathbf{\text{F}}\cdot  \mathbf{\text{T}}ds,$$

this version of Green’s theorem is sometimes referred to as the *tangential form* of Green’s theorem.

The proof of Green’s theorem is rather technical, and beyond the scope of this text. Here we examine a proof of the theorem in the special case that *D* is a rectangle. For now, notice that we can quickly confirm that the theorem is true for the special case in which $\mathbf{\text{F}}=\langle P,Q\rangle$ is conservative. In this case,

$${\int }_{C}Pdx+Qdy=0$$

because the circulation is zero in conservative vector fields. By [Section 6.3](chapter_06.md#63-conservative-vector-fields), **F** satisfies the cross-partial condition, so ${P}_{y}={Q}_{x}.$ Therefore,

$${\iint }_{D}({Q}_{x}-{P}_{y})dA={\iint }_{D}0dA=0={\int }_{C}Pdx+Qdy,$$

which confirms Green’s theorem in the case of conservative vector fields.

#### Proof

Let’s now prove that the circulation form of Green’s theorem is true when the region *D* is a rectangle. Let *D* be the rectangle $[a,b]\;\times \;[c,d]$ oriented counterclockwise. Then, the boundary *C* of *D* consists of four piecewise smooth pieces ${C}_{1},$ ${C}_{2},$ ${C}_{3},$ and ${C}_{4}$ (Figure 6.33). We parameterize each side of *D* as follows:

$$\begin{matrix}{C}_{1}\text{:}\;{\mathbf{\text{r}}}_{1}(t) & = & \langle t,c\rangle ,a\le t\le b\\{C}_{2}\text{:}\;{\mathbf{\text{r}}}_{2}(t) & = & \langle b,t\rangle ,c\le t\le d\\-{C}_{3}\text{:}\;{\mathbf{\text{r}}}_{3}(t) & = & \langle t,d\rangle ,a\le t\le b\\-{C}_{4}\text{:}\;{\mathbf{\text{r}}}_{4}(t) & = & \langle a,t\rangle ,c\le t\le d.\end{matrix}$$

![Rectangle *D* is oriented counterclockwise.](images/CNX_Calc_Figure_16_04_003.jpg)

Then,

$$\begin{matrix}{\int }_{C}\text{F}\cdot  d\text{r} & ={\int }_{{C}_{1}}\text{F}\cdot  d\text{r}+{\int }_{{C}_{2}}\text{F}\cdot  d\text{r}+{\int }_{{C}_{3}}\text{F}\cdot  d\text{r}+{\int }_{{C}_{4}}\text{F}\cdot  d\text{r}\\ & ={\int }_{{C}_{1}}\text{F}\cdot  d\text{r}+{\int }_{{C}_{2}}\text{F}\cdot  d\text{r}-{\int }_{-{C}_{3}}\text{F}\cdot  d\text{r}-{\int }_{-{C}_{4}}\text{F}\cdot  d\text{r}\\ & ={\int }_{a}^{b}\text{F}({\text{r}}_{1}(t))\cdot  {\text{r}}_{1}^{\prime }(t)dt+{\int }_{c}^{d}\text{F}({\text{r}}_{2}(t))\cdot  {\text{r}}_{2}^{\prime }(t)dt\\ & \;-{\int }_{a}^{b}\text{F}({\text{r}}_{3}(t))\cdot  {\text{r}}_{3}^{\prime }(t)dt-{\int }_{c}^{d}\text{F}({\text{r}}_{4}(t))\cdot  {\text{r}}_{4}^{\prime }(t)dt\\ & ={\int }_{a}^{b}P(t,c)dt+{\int }_{c}^{d}Q(b,t)dt-{\int }_{a}^{b}P(t,d)dt-{\int }_{c}^{d}Q(a,t)dt\\ & ={\int }_{a}^{b}(P(t,c)-P(t,d))dt+{\int }_{c}^{d}(Q(b,t)-Q(a,t))dt\\ & =-{\int }_{a}^{b}(P(t,d)-P(t,c))dt+{\int }_{c}^{d}(Q(b,t)-Q(a,t))dt.\end{matrix}$$

By the Fundamental Theorem of Calculus,

$$P(t,d)-P(t,c)={\int }_{c}^{d}\frac{\partial }{\partial y}P(t,y)dy\;\text{and}\;Q(b,t)-Q(a,t)={\int }_{a}^{b}\frac{\partial }{\partial x}Q(x,t)dx.$$

Therefore,

$$\begin{matrix}\\\\\\\\\;-{\int }_{a}^{b}(P(t,d)-P(t,c))dt+{\int }_{c}^{d}(Q(b,t)-Q(a,t))dt\\=-{\int }_{a}^{b}{\int }_{c}^{d}\frac{\partial }{\partial y}P(t,y)dydt+{\int }_{c}^{d}{\int }_{a}^{b}\frac{\partial }{\partial x}Q(x,t)dxdt.\end{matrix}$$

But,

$$\begin{matrix}-{\int }_{a}^{b}{\int }_{c}^{d}\frac{\partial }{\partial y}P(t,y)dydt+{\int }_{c}^{d}{\int }_{a}^{b}\frac{\partial }{\partial x}Q(x,t)dxdt & =-{\int }_{a}^{b}{\int }_{c}^{d}\frac{\partial }{\partial y}P(x,y)dydx+{\int }_{c}^{d}{\int }_{a}^{b}\frac{\partial }{\partial x}Q(x,y)dxdy\\ & ={\int }_{a}^{b}{\int }_{c}^{d}({Q}_{x}-{P}_{y})dydx\\ & =\int {\int }_{D}({Q}_{x}-{P}_{y})dA.\end{matrix}$$

Therefore, ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}=\int {\int }_{D}({Q}_{x}-{P}_{y})dA$ and we have proved Green’s theorem in the case of a rectangle.

To prove Green’s theorem over a general region *D*, we can decompose *D* into many tiny rectangles and use the proof that the theorem works over rectangles. The details are technical, however, and beyond the scope of this text.

□

**Example 6.38.** *Applying Green’s Theorem over a Rectangle.* Calculate the line integral

$${\int }_{C}{x}^{2}ydx+(y-3)dy,$$

where *C* is a rectangle with vertices $(1,1),$ $(4,1),$ $(4,5),$ and $(1,5)$ oriented counterclockwise.

**Solution.** Let $\mathbf{\text{F}}(x,y)=\langle P(x,y),Q(x,y)\rangle =\langle {x}^{2}y,y-3\rangle .$ Then, ${Q}_{x}=0$ and ${P}_{y}={x}^{2}.$ Therefore, ${Q}_{x}-{P}_{y}=-{x}^{2}.$

Let *D* be the rectangular region enclosed by *C* (Figure 6.34). By Green’s theorem,

$$\begin{matrix}{\int }_{C}{x}^{2}ydx+(y-3)dy & ={\iint }_{D}({Q}_{x}-{P}_{y})dA\\ & =\int {\int }_{D}-{x}^{2}dA={\int }_{1}^{5}{\int }_{1}^{4}-{x}^{2}dxdy\\ & ={\int }_{1}^{5}-21dy=-84.\end{matrix}$$

![The line integral over the boundary of the rectangle can be transformed into a double integral over the rectangle.](images/CNX_Calc_Figure_16_04_004.jpg)

**Analysis.** If we were to evaluate this line integral without using Green’s theorem, we would need to parameterize each side of the rectangle, break the line integral into four separate line integrals, and use the methods from Line Integrals to evaluate each integral. Furthermore, since the vector field here is not conservative, we cannot apply the Fundamental Theorem for Line Integrals. Green’s theorem makes the calculation much simpler.

**Example 6.39.** *Applying Green’s Theorem to Calculate Work.* Calculate the work done on a particle by force field

$$\mathbf{\text{F}}(x,y)=\langle y+\sin  \;x,{e}^{y}-x\rangle$$

as the particle traverses circle ${x}^{2}+{y}^{2}=4$ exactly once in the counterclockwise direction, starting and ending at point $(2,0).$

**Solution.** Let *C* denote the circle and let *D* be the disk enclosed by *C*. The work done on the particle is

$$W={\int }_{C}(y+\sin  \;x)dx+({e}^{y}-x)dy.$$

As with Example 6.38, this integral can be calculated using tools we have learned, but it is easier to use the double integral given by Green’s theorem (Figure 6.35).

Let $\mathbf{\text{F}}(x,y)=\langle P(x,y),Q(x,y)\rangle =\langle y+\sin  \;x,{e}^{y}-x\rangle .$ Then, ${Q}_{x}=-1$ and ${P}_{y}=1.$ Therefore, ${Q}_{x}-{P}_{y}=-2.$

We apply Green’s theorem with a positive sign because of the counterclockwise orientation.

$$\begin{matrix}W & ={\int }_{C}(y+\sin  (x))dx+({e}^{y}-x)dy\\ & ={\iint }_{D}({Q}_{x}-{P}_{y})dA={\iint }_{D}-2dA\\ & =-2(\text{area}(D))=-2pi({2}^{2})=-8pi.\end{matrix}$$

![The line integral over the boundary circle can be transformed into a double integral over the disk enclosed by the circle.](images/CNX_Calc_Figure_16_04_005.jpg)

**Checkpoint 6.34.** Use Green’s theorem to calculate line integral

$${\int }_{C}\sin  ({x}^{2})dx+(3x-y)dy,$$

where *C* is a right triangle with vertices $(-1,2),$ $(4,2),$ and $(4,5)$ oriented counterclockwise.

**Solution.** $\frac{45}{2}$

**Hint.** Transform the line integral into a double integral.

In the preceding two examples, the double integral in Green’s theorem was easier to calculate than the line integral, so we used the theorem to calculate the line integral. In the next example, the double integral is more difficult to calculate than the line integral, so we use Green’s theorem to translate a double integral into a line integral.

**Example 6.40.** *Applying Green’s Theorem over an Ellipse.* Calculate the area enclosed by ellipse $\frac{{x}^{2}}{{a}^{2}}+\frac{{y}^{2}}{{b}^{2}}=1$ (Figure 6.36).

![Ellipse $\frac{{x}^{2}}{{a}^{2}}+\frac{{y}^{2}}{{b}^{2}}=1$ is denoted by *C*.](images/CNX_Calc_Figure_16_04_006.jpg)

**Solution.** Let *C* denote the ellipse and let *D* be the region enclosed by *C*. Recall that ellipse *C* can be parameterized by

$$x=a\;\cos  \;t,y=b\;\sin  \;t,0\le t\le 2pi.$$

Calculating the area of *D* is equivalent to computing double integral ${\iint }_{D}dA.$ To calculate this integral without Green’s theorem, we would need to divide *D* into two regions: the region above the *x*-axis and the region below. The area of the ellipse is

$${\int }_{-a}^{a}{\int }_{0}^{\sqrt{{b}^{2}-{(bx\text{/}a)}^{2}}}dydx+{\int }_{-a}^{a}{\int }_{-\sqrt{{b}^{2}-{(bx\text{/}a)}^{2}}}^{0}\;dydx.$$

These two integrals are not straightforward to calculate (although when we know the value of the first integral, we know the value of the second by symmetry). Instead of trying to calculate them, we use Green’s theorem to transform ${\iint }_{D}dA$ into a line integral around the boundary *C*.

Consider vector field

$$\mathbf{\text{F}}(x,y)=\langle P,Q\rangle =\langle -\frac{y}{2},\frac{x}{2}\rangle .$$

Then, ${Q}_{x}=\frac{1}{2}$ and ${P}_{y}=-\frac{1}{2},$ and therefore ${Q}_{x}-{P}_{y}=1.$ Notice that **F** was chosen to have the property that ${Q}_{x}-{P}_{y}=1.$ Since this is the case, Green’s theorem transforms the line integral of **F** over *C* into the double integral of 1 over *D*.

By Green’s theorem,

$$\begin{matrix}\\\\\\{\iint }_{D}dA & ={\iint }_{D}({Q}_{x}-{P}_{y})dA\\ & ={\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}=\frac{1}{2}{\int }_{C}-ydx+xdy\\ & =\frac{1}{2}{\int }_{0}^{2pi}-b\;\sin  \;t(-a\;\sin  \;t)+a(\cos  \;t)b\;\cos  \;tdt\\ & =\frac{1}{2}{\int }_{0}^{2pi}ab\;{\cos  }^{2}t+ab\;{\sin  }^{2}tdt=\frac{1}{2}{\int }_{0}^{2pi}abdt=piab.\end{matrix}$$

Therefore, the area of the ellipse is $piab.$

In Example 6.40, we used vector field $\mathbf{\text{F}}(x,y)=\langle P,Q\rangle =\langle -\frac{y}{2},\frac{x}{2}\rangle$ to find the area of any ellipse. The logic of the previous example can be extended to derive a formula for the area of any region *D*. Let *D* be any region with a boundary that is a simple closed curve *C* oriented counterclockwise. If $\mathbf{\text{F}}(x,y)=\langle P,Q\rangle =\langle -\frac{y}{2},\frac{x}{2}\rangle ,$ then ${Q}_{x}-{P}_{y}=1.$ Therefore, by the same logic as in Example 6.40,

$$\text{area of}\;D={\iint }_{D}dA=\frac{1}{2}{\int }_{C}-ydx+xdy.$$

It’s worth noting that if $\mathbf{\text{F}}=\langle P,Q\rangle$ is any vector field with ${Q}_{x}-{P}_{y}=1,$ then the logic of the previous paragraph works. So. Section 6.4 is not the only equation that uses a vector field’s mixed partials to get the area of a region.

**Checkpoint 6.35.** Find the area of the region enclosed by the curve with parameterization $\mathbf{\text{r}}(t)=\langle \sin  \;t\;\cos  \;t,\sin  \;t\rangle ,0\le t\le pi.$

![An image of a curve in quadrants 1 and 2. The curve begins at the origin, curves up and to the right until about (.5, 1), turns left to go through (0, 1), and curves down going through (-.5, 1) and then goes down and right until it hits the origin again.](images/CNX_Calc_Figure_16_04_007.jpg)

**Solution.** $\frac{2}{3}$

**Hint.** Use Section 6.4.

### Flux Form of Green’s Theorem

The circulation form of Green’s theorem relates a double integral over region *D* to line integral ${\int }_{C}\mathbf{\text{F}}\cdot  \mathbf{\text{T}}ds,$ where *C* is the boundary of *D*. The flux form of Green’s theorem relates a double integral over region *D* to the flux across boundary *C*. The flux of a fluid across a curve can be difficult to calculate using the flux line integral. This form of Green’s theorem allows us to translate a difficult flux integral into a double integral that is often easier to calculate.

> **Green’s Theorem, Flux Form.** Let *D* be an open, simply connected region with a boundary curve *C* that is a piecewise smooth, simple closed curve that is oriented counterclockwise (Figure 6.37). Let $\mathbf{\text{F}}=\langle P,Q\rangle$ be a vector field with component functions that have continuous partial derivatives on an open region containing *D*. Then,
> $${\int }_{C}\mathbf{\text{F}}\cdot  \mathbf{\text{N}}ds={\iint }_{D}{P}_{x}+{Q}_{y}dA.$$

![The flux form of Green’s theorem relates a double integral over region *D* to the flux across curve *C*.](images/CNX_Calc_Figure_16_04_008.jpg)

Because this form of Green’s theorem contains unit normal vector **N**, it is sometimes referred to as the *normal form* of Green’s theorem.

#### Proof

Recall that ${\int }_{C}\mathbf{\text{F}}\cdot  \mathbf{\text{N}}ds={\int }_{C}-Qdx+Pdy.$ Let $M=-Q$ and $N=P.$ By the circulation form of Green’s theorem,

$$\begin{matrix}{\int }_{C}-Qdx+Pdy & ={\int }_{C}Mdx+Ndy\\ & ={\iint }_{D}{N}_{x}-{M}_{y}dA\\ & ={\iint }_{D}{P}_{x}-{(-Q)}_{y}dA\\ & ={\iint }_{D}{P}_{x}+{Q}_{y}dA.\end{matrix}$$

□

**Example 6.41.** *Applying Green’s Theorem for Flux across a Circle.* Let *C* be a circle of radius *r* centered at the origin (Figure 6.38) and let $\mathbf{\text{F}}(x,y)=\langle x,y\rangle .$ Calculate the flux across *C*.

![Curve *C* is a circle of radius *r* centered at the origin.](images/CNX_Calc_Figure_16_04_009.jpg)

**Solution.** Let *D* be the disk enclosed by *C.* The flux across *C* is ${\int }_{C}\mathbf{\text{F}}\cdot  \mathbf{\text{N}}ds.$ We could evaluate this integral using tools we have learned, but Green’s theorem makes the calculation much more simple. Let $P(x,y)=x$ and $Q(x,y)=y$ so that $\mathbf{\text{F}}=\langle P,Q\rangle .$ Note that ${P}_{x}=1={Q}_{y},$ and therefore ${P}_{x}+{Q}_{y}=2.$ By Green’s theorem,

$${\int }_{C}\mathbf{\text{F}}\cdot  \mathbf{\text{N}}ds=\int {\int }_{D}2dA=2\int {\int }_{D}dA.$$

Since $\int {\int }_{D}dA$ is the area of the circle, $\int {\int }_{D}dA=pi{r}^{2}.$ Therefore, the flux across *C* is $2pi{r}^{2}.$

**Example 6.42.** *Applying Green’s Theorem for Flux across a Triangle.* Let *S* be the triangle with vertices $(0,0),$ $(1,0),$ and $(0,3)$ oriented clockwise (Figure 6.39). Calculate the flux of $\mathbf{\text{F}}(x,y)=\langle P(x,y),Q(x,y)\rangle =\langle {x}^{2}+{e}^{y},x+y\rangle$ across *S*.

![Curve *S* is a triangle with vertices $(0,0),$ $(1,0),$ and $(0,3)$ oriented clockwise.](images/CNX_Calc_Figure_16_04_010.jpg)

**Solution.** To calculate the flux without Green’s theorem, we would need to break the flux integral into three line integrals, one integral for each side of the triangle. Using Green’s theorem to translate the flux line integral into a single double integral is much more simple.

Let *D* be the region enclosed by *S*. Note that ${P}_{x}=2x$ and ${Q}_{y}=1;$ therefore, ${P}_{x}+{Q}_{y}=2x+1.$ Green’s theorem applies only to simple closed curves oriented counterclockwise, but we can still apply the theorem because ${\int }_{C}\mathbf{\text{F}}\cdot  \mathbf{\text{N}}ds=-{\int }_{-S}\mathbf{\text{F}}\cdot  \mathbf{\text{N}}ds$ and $-S$ is oriented counterclockwise. By Green’s theorem, the flux is

$$\begin{matrix}\\\\\\{\int }_{C}\mathbf{\text{F}}\cdot  \mathbf{\text{N}}ds & ={\int }_{-S}\mathbf{\text{F}}\cdot  \mathbf{\text{N}}ds\\ & =-{\iint }_{D}({P}_{x}+{Q}_{y})dA\\ & =-{\iint }_{D}(2x+1)dA.\end{matrix}$$

Notice that the top edge of the triangle is the line $y=-3x+3.$ Therefore, in the iterated double integral, the *y*-values run from $y=0$ to $y=-3x+3,$ and we have

$$\begin{matrix}-{\iint }_{D}(2x+1)dA & =-{\int }_{0}^{1}{\int }_{0}^{-3x+3}(2x+1)dydx\\ & =-{\int }_{0}^{1}(2x+1)(-3x+3)dx=-{\int }_{0}^{1}(-6{x}^{2}+3x+3)dx\\ & =-{[-2{x}^{3}+\frac{3{x}^{2}}{2}+3x]}_{0}^{1}=-\frac{5}{2}.\end{matrix}$$

**Checkpoint 6.36.** Calculate the flux of $\mathbf{\text{F}}(x,y)=\langle {x}^{3},{y}^{3}\rangle$ across a unit circle oriented counterclockwise.

**Solution.** $\frac{3pi}{2}$

**Hint.** Apply Green’s theorem and use polar coordinates.

**Example 6.80.** *Applying Green’s Theorem for Water Flow across a Rectangle.* Water flows from a spring located at the origin. The velocity of the water is modeled by vector field $\mathbf{\text{v}}(x,y)=\langle 5x+y,x+3y\rangle$ m/sec. Find the amount of water per second that flows across the rectangle with vertices $(-1,-2),(1,-2),(1,3),\;\text{and}\;(-1,3),$ oriented counterclockwise (Figure 6.40).

![Water flows across the rectangle with vertices $(-1,-2),(1,-2),(1,3),\;\text{and}\;(-1,3),$ oriented counterclockwise.](images/CNX_Calc_Figure_16_04_011.jpg)

**Solution.** Let *C* represent the given rectangle and let *D* be the rectangular region enclosed by *C*. To find the amount of water flowing across *C*, we calculate flux ${\int }_{C}\mathbf{\text{v}}\cdot \mathbf{\text{N}ds}.$ Let $P(x,y)=5x+y$ and $Q(x,y)=x+3y$ so that $\mathbf{\text{v}}=(P,Q).$ Then, ${P}_{x}=5$ and ${Q}_{y}=3.$ By Green’s theorem,

$$\begin{matrix}{\int }_{C}\mathbf{\text{v}}\cdot \mathbf{\text{N}ds} & ={\iint }_{D}({P}_{x}+{Q}_{y})dA\\ & ={\iint }_{D}8dA\\ & =8(\text{area of}\;D)=80.\end{matrix}$$

Therefore, the water flux is 80 m²/sec.

Recall that if vector field **F** is conservative, then **F** does no work around closed curves—that is, the circulation of **F** around a closed curve is zero. In fact, if the domain of **F** is simply connected, then **F** is conservative if and only if the circulation of **F** around any closed curve is zero. If we replace “circulation of **F**” with “flux of **F,**” then we get a definition of a source-free vector field. The following statements are all equivalent ways of defining a source-free field $\mathbf{\text{F}}=\langle P,Q\rangle$ on a simply connected domain (note the similarities with properties of conservative vector fields):

1. The flux ${\int }_{C}\mathbf{\text{F}}\cdot  \mathbf{\text{N}}ds$ across any closed curve *C* is zero.
2. If ${C}_{1}$ and ${C}_{2}$ are curves in the domain of **F** with the same starting points and endpoints, then ${\int }_{{C}_{1}}\mathbf{\text{F}}\cdot  \mathbf{\text{N}}ds={\int }_{{C}_{2}}\mathbf{\text{F}}\cdot  \mathbf{\text{N}}ds.$ In other words, flux is independent of path.
3. There is a *stream function* $g(x,y)$ for **F**. A stream function for $\mathbf{\text{F}}=\langle P,Q\rangle$ is a function *g* such that $P={g}_{y}$ and $Q=-{g}_{x}.$ Geometrically, $\mathbf{\text{F}}(a,b)$ is tangential to the level curve of *g* at $(a,b).$ Since the gradient of *g* is perpendicular to the level curve of *g* at $(a,b),$ stream function *g* has the property $\mathbf{\text{F}}(a,b)\cdot  \nabla g(a,b)=0$ for any point $(a,b)$ in the domain of *g*. (Stream functions play the same role for source-free fields that potential functions play for conservative fields.)
4. ${P}_{x}+{Q}_{y}=0$

**Example 6.44.** *Finding a Stream Function.* Verify that rotation vector field $\mathbf{\text{F}}(x,y)=\langle y,-x\rangle$ is source free, and find a stream function for **F**.

**Solution.** Note that the domain of **F** is all of ${ℝ}^{2},$ which is simply connected. Therefore, to show that **F** is source free, we can show any of items 1 through 4 from the previous list to be true. In this example, we show that item 4 is true. Let $P(x,y)=y$ and $Q(x,y)=-x.$ Then ${P}_{x}+{Q}_{y}=0+0=0.$ Thus, **F** is source free.

To find a stream function for **F**, proceed in the same manner as finding a potential function for a conservative field. Let *g* be a stream function for **F**. Then ${g}_{y}=y,$ which implies that

$$g(x,y)=\frac{{y}^{2}}{2}+h(x).$$

Since $-{g}_{x}=Q=-x,$ we have $h\prime (x)=x.$ Therefore,

$$h(x)=\frac{{x}^{2}}{2}+C.$$

Letting $C=0$ gives stream function

$$g(x,y)=\frac{{x}^{2}}{2}+\frac{{y}^{2}}{2}.$$

To confirm that *g* is a stream function for **F**, note that ${g}_{y}=y=P$ and $-{g}_{x}=-x=Q.$

Notice that source-free rotation vector field $\mathbf{\text{F}}(x,y)=\langle y,-x\rangle$ is perpendicular to conservative radial vector field $\nabla g=\langle x,y\rangle$ (Figure 6.41).

![(a) In this image, we see the three-level curves of *g* and vector field **F**. Note that the **F** vectors on a given level curve are tangent to the level curve. (b) In this image, we see the three-level curves of *g* and vector field $\nabla g.$ The gradient vectors are perpendicular to the corresponding level curve. Therefore, $\mathbf{\text{F}}(a,b)\cdot  \nabla g(a,b)=0$ for any point in the domain of *g*.](images/CNX_Calc_Figure_16_04_012.jpg)

**Checkpoint 6.37.** Find a stream function for vector field $\mathbf{\text{F}}(x,y)=\langle x\;\sin  \;y,\cos  \;y\rangle .$

**Solution.** $g(x,y)=-x\;\cos  \;y$

**Hint.** Follow the outline provided in the previous example.

Vector fields that are both conservative and source free are important vector fields. One important feature of conservative and source-free vector fields on a simply connected domain is that any potential function $f$ of such a field satisfies Laplace’s equation ${f}_{xx}+{f}_{yy}=0.$ Laplace’s equation is foundational in the field of partial differential equations because it models such phenomena as gravitational and magnetic potentials in space, and the velocity potential of an ideal fluid. A function that satisfies Laplace’s equation is called a *harmonic* function. Therefore any potential function of a conservative and source-free vector field is harmonic.

To see that any potential function of a conservative and source-free vector field on a simply connected domain is harmonic, let $f$ be such a potential function of vector field $\mathbf{\text{F}}=\langle P,Q\rangle .$ Then, ${f}_{x}=P$ and ${f}_{y}=Q$ because $\nabla f=\mathbf{\text{F}}.$ Therefore, ${f}_{xx}={P}_{x}$ and ${f}_{yy}={Q}_{y}.$ Since **F** is source free, ${f}_{xx}+{f}_{yy}={P}_{x}+{Q}_{y}=0,$ and we have that $f$ is harmonic.

**Example 6.45.** *Satisfying Laplace’s Equation.* For vector field $\mathbf{\text{F}}(x,y)=\langle {e}^{x}\sin  \;y,{e}^{x}\cos  \;y\rangle ,$ verify that the field is both conservative and source free, find a potential function for **F**, and verify that the potential function is harmonic.

**Solution.** Let $P(x,y)={e}^{x}\sin  \;y$ and $Q(x,y)={e}^{x}\cos  \;y.$ Notice that the domain of **F** is all of two-space, which is simply connected. Therefore, we can check the cross-partials of **F** to determine whether **F** is conservative. Note that ${P}_{y}={e}^{x}\cos  \;y={Q}_{x},$ so **F** is conservative. Since ${P}_{x}={e}^{x}\sin  \;y$ and ${Q}_{y}=-{e}^{x}\sin  \;y,{P}_{x}+{Q}_{y}=0$ and the field is source free.

To find a potential function for **F**, let $f$ be a potential function. Then, $\nabla f=\mathbf{\text{F}},$ so ${f}_{x}={e}^{x}\sin  \;y.$ Integrating this equation with respect to *x* gives $f(x,y)={e}^{x}\sin  \;y+h(y).$ Since ${f}_{y}={e}^{x}\cos  \;y,$ differentiating $f$ with respect to *y* gives ${e}^{x}\cos  \;y={e}^{x}\cos  \;y+h\prime (y).$ Therefore, we can take $h(y)=0,$ and $f(x,y)={e}^{x}\sin  \;y$ is a potential function for $f.$

To verify that $f$ is a harmonic function, note that ${f}_{xx}=\frac{\partial }{\partial x}({e}^{x}\sin  \;y)={e}^{x}\sin  \;y$ and

${f}_{yy}=\frac{\partial }{\partial x}({e}^{x}\cos  \;y)=-{e}^{x}\sin  \;y.$ Therefore, ${f}_{xx}+{f}_{yy}=0,$ and $f$ satisfies Laplace’s equation.

**Checkpoint 6.38.** Is the function $f(x,y)={e}^{x+5y}$ harmonic?

**Solution.** No

**Hint.** Determine whether the function satisfies Laplace’s equation.

### Green’s Theorem on General Regions

Green’s theorem, as stated, applies only to regions that are simply connected—that is, Green’s theorem as stated so far cannot handle regions with holes. Here, we extend Green’s theorem so that it does work on regions with finitely many holes (Figure 6.42).

![Green’s theorem, as stated, does not apply to a nonsimply connected region with three holes like this one.](images/CNX_Calc_Figure_16_04_013.jpg)

Before discussing extensions of Green’s theorem, we need to go over some terminology regarding the boundary of a region. Let *D* be a region and let *C* be a component of the boundary of *D*. We say that *C* is *positively oriented* if, as we walk along *C* in the direction of orientation, region *D* is always on our left. Therefore, the counterclockwise orientation of the boundary of a disk is a positive orientation, for example. Curve *C* is *negatively oriented* if, as we walk along *C* in the direction of orientation, region *D* is always on our right. The clockwise orientation of the boundary of a disk is a negative orientation, for example.

Let *D* be a region with finitely many holes (so that *D* has finitely many boundary curves), and denote the boundary of *D* by $\partial D$ (Figure 6.43). To extend Green’s theorem so it can handle *D*, we divide region *D* into two regions, ${D}_{1}$ and ${D}_{2}$ (with respective boundaries $\partial {D}_{1}$ and $\partial {D}_{2}),$ in such a way that $D={D}_{1}\cup {D}_{2}$ and neither ${D}_{1}$ nor ${D}_{2}$ has any holes (Figure 6.43).

![(a) Region *D* with an oriented boundary has three holes. (b) Region *D* split into two simply connected regions has no holes.](images/CNX_Calc_Figure_16_04_014.jpg)

Assume the boundary of *D* is oriented as in the figure, with the inner holes given a negative orientation and the outer boundary given a positive orientation. The boundary of each simply connected region ${D}_{1}$ and ${D}_{2}$ is positively oriented. If **F** is a vector field defined on *D*, then Green’s theorem says that

$$\begin{matrix}{\int }_{\partial D}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}} & ={\int }_{\partial {D}_{1}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}+{\int }_{\partial {D}_{2}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}\\ & ={\iint }_{{D}_{1}}{Q}_{x}-{P}_{y}dA+{\iint }_{{D}_{2}}{Q}_{x}-{P}_{y}dA\\ & ={\iint }_{D}({Q}_{x}-{P}_{y})dA.\end{matrix}$$

Therefore, Green’s theorem still works on a region with holes.

To see how this works in practice, consider annulus *D* in Figure 6.44 and suppose that $\mathbf{\text{F}}=\langle P,Q\rangle$ is a vector field defined on this annulus. Region *D* has a hole, so it is not simply connected. Orient the outer circle of the annulus counterclockwise and the inner circle clockwise (Figure 6.44) so that, when we divide the region into ${D}_{1}$ and ${D}_{2},$ we are able to keep the region on our left as we walk along a path that traverses the boundary. Let ${D}_{1}$ be the upper half of the annulus and ${D}_{2}$ be the lower half. Neither of these regions has holes, so we have divided *D* into two simply connected regions.

We label each piece of these new boundaries as ${P}_{i}$ for some *i,* as in Figure 6.44. If we begin at *P* and travel along the oriented boundary, the first segment is ${P}_{1},$ then ${P}_{2},{P}_{3},$ and ${P}_{4}.$ Now we have traversed ${D}_{1}$ and returned to *P.* Next, we start at *P* again and traverse ${D}_{2}.$ Since the first piece of the boundary is the same as ${P}_{4}$ in ${D}_{1},$ but oriented in the opposite direction, the first piece of ${D}_{2}$ is $-{P}_{4}.$ Next, we have ${P}_{5},$ then $-{P}_{2},$ and finally ${P}_{6}.$

![Breaking the annulus into two separate regions gives us two simply connected regions. The line integrals over the common boundaries cancel out.](images/CNX_Calc_Figure_16_04_015.jpg)

Figure 6.44 shows a path that traverses the boundary of *D*. Notice that this path traverses the boundary of region ${D}_{1},$ returns to the starting point, and then traverses the boundary of region ${D}_{2}.$ Furthermore, as we walk along the path, the region is always on our left. Notice that this traversal of the ${P}_{i}$ paths covers the entire boundary of region *D.* If we had only traversed one portion of the boundary of *D*, then we cannot apply Green’s theorem to *D*.

The boundary of the upper half of the annulus, therefore, is ${P}_{1}\cup {P}_{2}\cup {P}_{3}\cup {P}_{4}$ and the boundary of the lower half of the annulus is $-{P}_{4}\cup {P}_{5}\cup -{P}_{2}\cup {P}_{6}.$ Then, Green’s theorem implies

$$\begin{matrix}{\int }_{\partial D}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}} & ={\int }_{{P}_{1}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}+{\int }_{{P}_{2}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}+{\int }_{{P}_{3}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}+{\int }_{{P}_{4}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}+{\int }_{-{P}_{4}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}+{\int }_{{P}_{5}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}-{\int }_{{P}_{2}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}+{\int }_{{P}_{6}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}\\ & ={\int }_{{P}_{1}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}+{\int }_{{P}_{2}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}+{\int }_{{P}_{3}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}+{\int }_{{P}_{4}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}-{\int }_{{P}_{4}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}+{\int }_{{P}_{5}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}-{\int }_{{P}_{2}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}+{\int }_{{P}_{6}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}\\ & ={\int }_{{P}_{1}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}+{\int }_{{P}_{3}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}+{\int }_{{P}_{5}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}+{\int }_{{P}_{6}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}\\ & ={\int }_{\partial {D}_{1}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}+{\int }_{\partial {D}_{2}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}\\ & ={\iint }_{{D}_{1}}({Q}_{x}-{P}_{y})dA+{\iint }_{{D}_{2}}({Q}_{x}-{P}_{y})dA\\ & ={\iint }_{D}({Q}_{x}-{P}_{y})dA.\end{matrix}$$

Therefore, we arrive at the equation found in Green’s theorem—namely,

$${\int }_{\partial D}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}={\iint }_{D}({Q}_{x}-{P}_{y})dA.$$

The same logic implies that the flux form of Green’s theorem can also be extended to a region with finitely many holes:

$${\int }_{C}\mathbf{\text{F}}\cdot  \mathbf{\text{N}}ds={\iint }_{D}({P}_{x}+{Q}_{y})dA.$$

**Example 6.46.** *Using Green’s Theorem on a Region with Holes.* Calculate integral

$${\oint }_{\partial D}(\sin  \;\text{x}-\frac{{y}^{3}}{3})dx+(\frac{{x}^{3}}{3}+\sin  \;\text{y})dy,$$

where *D* is the annulus given by the polar inequalities $1\le \mathbf{\text{r}}\le 2,$ $0\le theta\le 2pi.$

**Solution.** Although *D* is not simply connected, we can use the extended form of Green’s theorem to calculate the integral. Since the integration occurs over an annulus, we convert to polar coordinates:

$$\begin{matrix}{\int }_{\partial D}(\sin  \;x-\frac{{y}^{3}}{3})dx+(\frac{{x}^{3}}{3}+\sin  \;y)dy & ={\iint }_{D}({Q}_{x}-{P}_{y})dA\\ & ={\iint }_{D}({x}^{2}+{y}^{2})dA\\ & ={\int }_{0}^{2pi}{\int }_{1}^{2}{r}^{3}drdtheta={\int }_{0}^{2pi}\frac{15}{4}dtheta\\ & =\frac{15pi}{2}.\end{matrix}$$

**Example 6.47.** *Using the Extended Form of Green’s Theorem.* Let $\mathbf{\text{F}}=\langle P,Q\rangle =\langle \frac{y}{{x}^{2}+{y}^{2}},-\frac{x}{{x}^{2}+{y}^{2}}\rangle$ and let *C* be any simple closed curve in a plane oriented counterclockwise. What are the possible values of ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}?$

**Solution.** We use the extended form of Green’s theorem to show that ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}$ is either 0 or $-2pi$—that is, no matter how crazy curve *C* is, the line integral of **F** along *C* can have only one of two possible values. We consider two cases: the case when *C* encompasses the origin and the case when *C* does not encompass the origin.

### Case 1: *C* Does Not Encompass the Origin

In this case, the region enclosed by *C* is simply connected because the only hole in the domain of **F** is at the origin. We showed in our discussion of cross-partials that **F** satisfies the cross-partial condition. If we restrict the domain of **F** just to *C* and the region it encloses, then **F** with this restricted domain is now defined on a simply connected domain. Since **F** satisfies the cross-partial property on its restricted domain, the field **F** is conservative on this simply connected region and hence the circulation ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}$ is zero.

### Case 2: *C* Does Encompass the Origin

In this case, the region enclosed by *C* is not simply connected because this region contains a hole at the origin. Let ${C}_{1}$ be a circle of radius *a* centered at the origin so that ${C}_{1}$ is entirely inside the region enclosed by *C* (Figure 6.45). Give ${C}_{1}$ a clockwise orientation.

![Choose circle ${C}_{1}$ centered at the origin that is contained entirely inside *C*.](images/CNX_Calc_Figure_16_04_016.jpg)

Let *D* be the region between ${C}_{1}$ and *C*, and *C* is orientated counterclockwise. By the extended version of Green’s theorem,

$$\begin{matrix}{\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}+{\int }_{{C}_{1}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}} & ={\iint }_{D}{Q}_{x}-{P}_{y}dA\\ & ={\iint }_{D}-\frac{{y}^{2}-{x}^{2}}{{({x}^{2}+{y}^{2})}^{2}}+\frac{{y}^{2}-{x}^{2}}{{({x}^{2}+{y}^{2})}^{2}}dA\\ & =0,\end{matrix}$$

and therefore

$${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}=-{\int }_{{C}_{1}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}.$$

Since ${C}_{1}$ is a specific curve, we can evaluate ${\int }_{{C}_{1}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}.$ Let

$$x=a\;\cos  \;t,y=-a\;\sin  \;t,0\le t\le 2pi$$

be a parameterization of ${C}_{1}.$ Then,

$$\begin{matrix}{\int }_{{C}_{1}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}} & ={\int }_{0}^{2pi}\mathbf{\text{F}}(\mathbf{\text{r}}(t))\cdot  \mathbf{\text{r}}\prime (t)dt\\ & ={\int }_{0}^{2pi}\langle -\frac{\sin  (t)}{a},-\frac{\cos  (t)}{a}\rangle \cdot  \langle -a\;\sin  (t),-a\;\cos  (t)\rangle dt\\ & ={\int }_{0}^{2pi}{\sin  }^{2}(t)+{\cos  }^{2}(t)dt={\int }_{0}^{2pi}dt=2pi.\end{matrix}$$

Therefore, ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}=-2pi.$

**Checkpoint 6.39.** Calculate integral ${\int }_{\partial D}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}},$ where *D* is the annulus given by the polar inequalities $2\le r\le 5,0\le theta\le 2pi,$ and $\mathbf{\text{F}}(x,y)=\langle {x}^{3},5x+{e}^{y}\sin  \;y\rangle .$

**Solution.** $105pi$

**Hint.** Use the extended version of Green’s theorem.

> **Measuring Area from a Boundary: The Planimeter.**
> ![This magnetic resonance image of a patient’s brain shows a tumor, which is highlighted in red. (credit: modification of work by Christaras A, Wikimedia Commons)](images/CNX_Calc_Figure_16_04_017.jpg)
> Imagine you are a doctor who has just received a magnetic resonance image of your patient’s brain. The brain has a tumor (Figure 6.46). How large is the tumor? To be precise, what is the area of the red region? The red cross-section of the tumor has an irregular shape, and therefore it is unlikely that you would be able to find a set of equations or inequalities for the region and then be able to calculate its area by conventional means. You could approximate the area by chopping the region into tiny squares (a Riemann sum approach), but this method always gives an answer with some error.
> Instead of trying to measure the area of the region directly, we can use a device called a *rolling planimeter* to calculate the area of the region exactly, simply by measuring its boundary. In this project you investigate how a planimeter works, and you use Green’s theorem to show the device calculates area correctly.
> A rolling planimeter is a device that measures the area of a planar region by tracing out the boundary of that region (Figure 6.47). To measure the area of a region, we simply run the tracer of the planimeter around the boundary of the region. The planimeter measures the number of turns through which the wheel rotates as we trace the boundary; the area of the shape is proportional to this number of wheel turns. We can derive the precise proportionality equation using Green’s theorem. As the tracer moves around the boundary of the region, the tracer arm rotates and the roller moves back and forth (but does not rotate).
> ![(a) A rolling planimeter. The pivot allows the tracer arm to rotate. The roller itself does not rotate; it only moves back and forth. (b) An interior view of a rolling planimeter. Notice that the wheel cannot turn if the planimeter is moving back and forth with the tracer arm perpendicular to the roller.](images/CNX_Calc_Figure_16_04_018.jpg)
> Let *C* denote the boundary of region *D*, the area to be calculated. As the tracer traverses curve *C*, assume the roller moves along the *y*-axis (since the roller does not rotate, one can assume it moves along a straight line). Use the coordinates $(x,y)$ to represent points on boundary *C*, and coordinates $(0,Y)$ to represent the position of the pivot. As the planimeter traces *C*, the pivot moves along the *y*-axis while the tracer arm rotates on the pivot.
> > Watch a [short animation](http://www.openstax.org/l/20_planimeter) of a planimeter in action.
> Begin the analysis by considering the motion of the tracer as it moves from point $(x,y)$ counterclockwise to point $(x+dx,y+dy)$ that is close to $(x,y)$ (Figure 6.48). The pivot also moves, from point $(0,Y)$ to nearby point $(0,Y+dY).$ How much does the wheel turn as a result of this motion? To answer this question, break the motion into two parts. First, roll the pivot along the *y*-axis from $(0,Y)$ to $(0,Y+dY)$ without rotating the tracer arm. As the pivot moves from $(0,Y)$ to $(0,Y+dY)$, the tracer moves from $(x,y)$ to $(x,y+dY)$, and the tracer arm maintains a constant angle $varphi$ with the positive *y*-axis. Second, rotate the tracer arm by an angle $dtheta$ without moving the roller. Now the tracer is at point $(x+dx,y+dy).$ Let $l$ be the distance from the pivot to the wheel and let *L* be the distance from the pivot to the tracer (the length of the tracer arm).
> ![Mathematical analysis of the motion of the planimeter.](images/CNX_Calc_Figure_16_04_019.jpg)
> 1. Explain why the total distance through which the wheel rolls the small motion just described is $\sin  \;varphidY+ldtheta=\frac{x}{L}dY+ldtheta.$
> 2. Show that ${\int }_{C}dtheta=0.$
> 3. Use step 2 to show that the total rolling distance of the wheel as the tracer traverses curve *C* is 
> Total wheel roll $=\frac{1}{L}{\int }_{C}xdY.$ 
> Now that you have an equation for the total rolling distance of the wheel, connect this equation to Green’s theorem to calculate area *D* enclosed by *C*.
> 4. Show that ${x}^{2}+{(y-Y)}^{2}={L}^{2}.$
> 5. Assume the orientation of the planimeter is as shown in Figure 6.48. Explain why $Y\le y,$ and use this inequality to show there is a unique value of *Y* for each point $(x,y)\text{:}$ $Y=y-\sqrt{{L}^{2}-{x}^{2}}.$
> 6. Use step 5 to show that $dY=dy+\frac{x}{\sqrt{{L}^{2}-{x}^{2}}}dx.$
> 7. Use Green’s theorem to show that ${\int }_{C}\frac{x}{\sqrt{{L}^{2}-{x}^{2}}}dx=0.$
> 8. Use step 7 to show that the total wheel roll is 
> Total wheel roll $=\frac{1}{L}{\int }_{C}xdy.$ 
> It took a bit of work, but this equation says that the variable of integration *Y* in step 3 can be replaced with *y*.
> 9. Use Green’s theorem to show that the area of *D* is ${\int }_{C}xdy.$ The logic is similar to the logic used to show that the area of $D=\frac{1}{2}{\int }_{C}-ydx+xdy.$
> 10. Conclude that the area of *D* equals the length of the tracer arm multiplied by the total rolling distance of the wheel. 
> You now know how a planimeter works and you have used Green’s theorem to justify that it works. To calculate the area of a planar region *D*, use a planimeter to trace the boundary of the region. The area of the region is the length of the tracer arm multiplied by the distance the wheel rolled.

### Key Concepts

- Green’s theorem relates the integral over a connected region to an integral over the boundary of the region. Green’s theorem is a version of the Fundamental Theorem of Calculus in one higher dimension.
- Green’s Theorem comes in two forms: a circulation form and a flux form. In the circulation form, the integrand is $\mathbf{\text{F}}\cdot  \mathbf{\text{T}}.$ In the flux form, the integrand is $\mathbf{\text{F}}\cdot  \mathbf{\text{N}}.$
- Green’s theorem can be used to transform a difficult line integral into an easier double integral, or to transform a difficult double integral into an easier line integral.
- A vector field is source free if it has a stream function. The flux of a source-free vector field across a closed curve is zero, just as the circulation of a conservative vector field across a closed curve is zero.

### Key Equations

|  |  |
|---|---|
| **Green’s theorem, circulation form** | ${\int }_{C}Pdx+Qdy={\iint }_{D}{Q}_{x}-{P}_{y}dA,$ *C* *D* |
| **Green’s theorem, flux form** | ${\int }_{C}\text{F}\cdot  \text{N}ds={\iint }_{D}{P}_{x}+{Q}_{y}dA$ |
| **Green’s theorem, extended version** | ${\int }_{\partial D}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}={\iint }_{D}{Q}_{x}-{P}_{y}dA$ |

### Exercises

For the following exercises, evaluate the line integrals by applying Green’s theorem.

**1.** ${\int }_{C}^{}2xydx+(x+y)dy,$ where *C* is the path from (0, 0) to (1, 1) along the graph of $y={x}^{3}$ and from (1, 1) to (0, 0) along the graph of $y=x$ oriented in the counterclockwise direction

**2.** ${\int }_{C}^{}2xydx+(x+y)dy,$ where *C* is the boundary of the region lying between the graphs of $y=0$ and $y=4-{x}^{2}$ oriented in the counterclockwise direction

**Solution.** ${\int }_{C}^{}2xydx+(x+y)dy=\frac{32}{3}$

**3.** ${\int }_{C}^{}2\;\arctan  (\frac{y}{x})dx+\ln  ({x}^{2}+{y}^{2})dy,$ where *C* is defined by $x=4+2\;\cos  \;theta,y=4\;\sin  \;theta$ oriented in the counterclockwise direction

**4.** ${\int }_{C}^{}\sin  \;x\;\cos  \;ydx+(xy+\cos  \;x\;\sin  \;y)dy\text{,}$ where *C* is the boundary of the region lying between the graphs of $y=x$ and $y=\sqrt{x}$ oriented in the counterclockwise direction

**Solution.** ${\int }_{C}^{}\sin  \;x\;\cos  \;ydx+(xy+\cos  \;x\;\sin  \;y)dy=\frac{1}{12}$

**5.** ${\int }_{C}^{}xydx+(x+y)dy,$ where *C* is the boundary of the region lying between the graphs of ${x}^{2}+{y}^{2}=1$ and ${x}^{2}+{y}^{2}=9$ oriented in the counterclockwise direction

**6.** ${\int }_{C}(-ydx+xdy),$ where *C* consists of line segment *C*₁ from $(-1,0)$ to (1, 0), followed by the semicircular arc *C*₂ from (1, 0) back to (–1, 0)

**Solution.** ${\int }_{C}(-ydx+xdy)=pi$

For the following exercises, use Green’s theorem.

**7.** Let *C* be the curve consisting of line segments from (0, 0) to (1, 1) to (0, 1) and back to (0, 0). Find the value of ${\int }_{C}xydx+\sqrt{{y}^{2}+1}dy.$

**8.** Evaluate line integral ${\int }_{C}x{e}^{-2x}dx+({x}^{4}+2{x}^{2}{y}^{2})dy,$ where *C* is the boundary of the region between circles ${x}^{2}+{y}^{2}=1$ and ${x}^{2}+{y}^{2}=4,$ and is a positively oriented curve.

**Solution.** ${\int }_{C}x{e}^{-2x}dx+({x}^{4}+2{x}^{2}{y}^{2})dy=0$

**9.** Find the counterclockwise circulation of field $\mathbf{\text{F}}(x,y)=xy\mathbf{\text{i}}+{y}^{2}\mathbf{\text{j}}$ around and over the boundary of the region enclosed by curves $y={x}^{2}$ and $y=x$ in the first quadrant and oriented in the counterclockwise direction.

![A vector field with focus on quadrant 1. A line is drawn from (0,0) to (1,1) according to function y=x, and a curve is also drawn according to the function y=x^2. The region enclosed between the two functions is shaded. Te=he arrows closer to the origin are much smaller than those further away, particularly vertically. The arrows point up and away from the origin to the right in the part of quadrant 1 shown.](images/CNX_Calc_Figure_16_04_201.jpg)

**10.** Evaluate ${\int }_{C}{y}^{3}dx-{x}^{3}{y}^{2}dy,$ where *C* is the positively oriented circle of radius 2 centered at the origin.

**Solution.** ${\int }_{C}{y}^{3}dx-{x}^{3}ydy=-20pi$

**11.** Evaluate ${\int }_{C}{y}^{3}dx-{x}^{3}dy,$ where *C* includes the two circles of radius 2 and radius 1 centered at the origin, both with positive orientation.

![A vector field in two dimensions. The arrows surround the origin in a clockwise circular motion. Those close to the origin are much smaller than those further away. A circle of radius 2 and a circle of radius with centers at the origin is drawn in, and the region between the two is shaded.](images/CNX_Calc_Figure_16_04_202.jpg)

**12.** Calculate ${\int }_{C}-{x}^{2}ydx+x{y}^{2}dy,$ where *C* is a circle of radius 2 centered at the origin and oriented in the counterclockwise direction.

**Solution.** ${\int }_{C}-{x}^{2}ydx+x{y}^{2}dy=8pi$

**13.** Calculate integral ${\int }_{C}2[y+x\;\sin  (y)]dx+[{x}^{2}\cos  (y)-3{y}^{2}]dy$ along triangle *C* with vertices (0, 0), (1, 0) and (1, 1), oriented counterclockwise, using Green’s theorem.

**14.** Evaluate integral ${\int }_{C}({x}^{2}+{y}^{2})dx+2xydy,$ where *C* is the curve that follows parabola $y={x}^{2}\;\text{from}\;(0,0)\text{to}(2,4),$ then the line from (2, 4) to (2, 0), and finally the line from (2, 0) to (0, 0).

![A vector field in quadrant 1. The arrows are much smaller closer to the origin. They point up and away from the origin, with increasing slope the further they are to the right. The curve follows the parabola y=x^2 from the origin to (2,4), the line from (2,4) to (2,0), and the line from (2,0) to (0,0). The area under y=x^2 and below the parabola is shaded.](images/CNX_Calc_Figure_16_04_203.jpg)

**Solution.** ${\int }_{C}({x}^{2}+{y}^{2})dx+2xydy=0$

**15.** Evaluate line integral ${\int }_{C}(y-\sin  (y)\cos  (y))dx+2x\;{\sin  }^{2}(y)dy,$ where *C* is oriented in a counterclockwise path around the region bounded by $x=-1,x=2,y=4-{x}^{2},$ and $y=x-2.$

![A vector field in two dimensions. The arrows are smaller the closer they are to the origin, particular vertically. Curve C follows a counterclockwise path around the region bounded by x=-1, x=2, y = 4-x^2, and y = x-2. The region is shaded.](images/CNX_Calc_Figure_16_04_204.jpg)

For the following exercises, use Green’s theorem to find the area.

**16.** Find the area between ellipse $\frac{{x}^{2}}{9}+\frac{{y}^{2}}{4}=1$ and circle ${x}^{2}+{y}^{2}=25.$

**Solution.** $A=19pi$

**17.** Find the area of the region enclosed by parametric equation

$$p(theta)=(\cos  (theta)-{\cos  }^{2}(theta))\mathbf{\text{i}}+(\sin  (theta)-\cos  (theta)\sin  (theta))\mathbf{\text{j}}\;\text{for}\;0\le theta\le 2pi.$$

![A cardioid beginning at the origin, going through (0,1), (-2,0), (0,-1), and back to the origin.](images/CNX_Calc_Figure_16_04_205.jpg)

**18.** Find the area of the region bounded by hypocycloid $\mathbf{\text{r}}(t)={\cos  }^{3}(t)\mathbf{\text{i}}+{\sin  }^{3}(t)\mathbf{\text{j}}.$ The curve is parameterized by $t\in [0,2pi].$

**Solution.** $A=\frac{3pi}{8}$

**19.** Find the area of a pentagon with vertices $(0,4),(4,1),(3,0),(-1,-1),$ and $(-2,2).$

**20.** Use Green’s theorem to evaluate ${\int }_{{C}^{+}}({y}^{2}+{x}^{3})dx+{x}^{4}dy,$ where ${C}^{+}$ is the perimeter of square $[0,1]\;\times \;[0,1]$ oriented counterclockwise.

**Solution.** ${\int }_{C+}({y}^{2}+{x}^{3})dx+{x}^{4}dy=0$

**21.** Use Green’s theorem to prove the area of a disk with radius $a$ is $A=pi{a}^{2}.$

**22.** Use Green’s theorem to find the area of one loop of a four-leaf rose $r=3\;\sin  \;2theta.$ (*Hint*: $xdy-ydx={r}^{2}dtheta).$

**Solution.** $A=\frac{9pi}{8}$

**23.** Use Green’s theorem to find the area under one arch of the cycloid given by parametric plane $x=t-\sin  \;t,y=1-\cos  \;t,t\ge 0.$

**24.** Use Green’s theorem to find the area of the region enclosed by curve

$$\mathbf{\text{r}}(t)={t}^{2}\mathbf{\text{i}}+(\frac{{t}^{3}}{3}-t)\mathbf{\text{j}}\text{,}\;-\sqrt{3}\le t\le \sqrt{3}.$$

![A horizontal teardrop-shaped region symmetric about the x axis and a-intercepts at the origin and (3,0). The larger, curved end is at the origin, and the pointed end is at (3,0).](images/CNX_Calc_Figure_16_04_206.jpg)

**Solution.** $A=\frac{8\sqrt{3}}{5}$

**25.** **[T]** Verify Green’s theorem by using a computer algebra system to evaluate the integral ${\int }_{C}x{e}^{y}dx+{e}^{x}dy,$ where *C* is the circle given by ${x}^{2}+{y}^{2}=4$ and is oriented in the counterclockwise direction.

**26.** Evaluate ${\int }_{C}({x}^{2}y-2xy+{y}^{2})ds,$ where *C* is the boundary of the unit square $0\le x\le 1\text{,}\;0\le y\le 1\text{,}$ traversed counterclockwise. Use $ds = dx + dy$ for this exercise.

**Solution.** ${\int }_{C}({x}^{2}y-2xy+{y}^{2})ds=\frac{1}{2}$

**27.** Evaluate ${\int }_{C}^{}\frac{-(y+2)dx+(x-1)dy}{{(x-1)}^{2}+{(y+2)}^{2}}\text{,}$ where *C* is any simple closed curve with an interior that does not contain point $(1,-2)$ traversed counterclockwise.

**28.** Evaluate ${\int }_{C}^{}\frac{xdx+ydy}{{x}^{2}+{y}^{2}},$ where *C* is any piecewise, smooth simple closed curve enclosing the origin, traversed counterclockwise.

**Solution.** ${\int }_{C}^{}\frac{xdx+ydy}{{x}^{2}+{y}^{2}}=0$

For the following exercises, use Green’s theorem to calculate the work done by force **F** on a particle that is moving counterclockwise around closed path *C*.

**29.** $\mathbf{\text{F}}(x,y)=xy\mathbf{\text{i}}+(x+y)\mathbf{\text{j}},$ $C:{x}^{2}+{y}^{2}=4$

**30.** $\mathbf{\text{F}}(x,y)=({x}^{3\text{/}2}-3y)\mathbf{\text{i}}+(6x+5\sqrt{y})\mathbf{\text{j}},$ *C* : boundary of a triangle with vertices (0, 0), (5, 0), and (0, 5)

**Solution.** $W=\frac{225}{2}$

**31.** Evaluate ${\int }_{C}(2{x}^{3}-{y}^{3})dx+({x}^{3}+{y}^{3})dy,$ where *C* is a unit circle oriented in the counterclockwise direction.

**32.** A particle starts at point $(-2,0),$ moves along the *x*-axis to (2, 0), and then travels along semicircle $y=\sqrt{4-{x}^{2}}$ to the starting point. Use Green’s theorem to find the work done on this particle by force field $\mathbf{\text{F}}(x,y)=x\mathbf{\text{i}}+({x}^{3}+3x{y}^{2})\mathbf{\text{j}}.$

**Solution.** $W=12pi$

**33.** David and Sandra are skating on a frictionless pond in the wind. David skates on the inside, going along a circle of radius 2 in a counterclockwise direction. Sandra skates once around a circle of radius 3, also in the counterclockwise direction. Suppose the force of the wind at point $(x,y)$ $(x,y)$ $(x,y)$ is $\mathbf{\text{F}}(x,y)=({x}^{2}y+10y)\mathbf{\text{i}}+({x}^{3}+2x{y}^{2})\mathbf{\text{j}}.$ Use Green’s theorem to determine who does more work.

**34.** Use Green’s theorem to find the work done by force field $\mathbf{\text{F}}(x,y)=(3y-4x)\mathbf{\text{i}}+(4x-y)\mathbf{\text{j}}$ when an object moves once counterclockwise around ellipse $4{x}^{2}+{y}^{2}=4.$

**Solution.** $W=2pi$

**35.** Use Green’s theorem to evaluate line integral ${\int }_{C}{e}^{2x}\sin  \;2ydx+{e}^{2x}\cos  \;2ydy,$ where *C* is ellipse $9{(x-1)}^{2}+4{(y-3)}^{2}=36$ oriented counterclockwise.

**36.** Evaluate line integral ${\int }_{C}{y}^{2}dx+{x}^{2}dy,$ where *C* is the boundary of a triangle with vertices $(0,0),(1,1),\;\text{and}\;(1,0),$ with the counterclockwise orientation.

**Solution.** ${\int }_{C}{y}^{2}dx+{x}^{2}dy=\frac{1}{3}$

**37.** Use Green’s theorem to evaluate line integral ${\int }_{C}\mathbf{\text{h}}\cdot  d\mathbf{\text{r}}$ if $\mathbf{\text{h}}(x,y)={e}^{y}\mathbf{\text{i}}-\sin  \;pix\mathbf{\text{j}},$ where *C* is a triangle with vertices (1, 0), (0, 1), and (–1, 0) traversed counterclockwise.

**38.** Use Green’s theorem to evaluate line integral ${\int }_{C}^{}\sqrt{1+{x}^{3}}dx+2xydy$ where *C* is a triangle with vertices (0, 0), (1, 0), and (1, 3) oriented clockwise.

**Solution.** ${\int }_{C}^{}\sqrt{1+{x}^{3}}dx+2xydy=-3$

**39.** Use Green’s theorem to evaluate line integral ${\int }_{C}^{}{x}^{2}ydx-x{y}^{2}dy$ where *C* is a circle ${x}^{2}+{y}^{2}=4$ oriented counterclockwise.

**40.** Use Green’s theorem to evaluate line integral ${\int }_{C}^{}(3y-{e}^{\sin  \;x})dx+(7x+\sqrt{{y}^{4}+1})dy$ where *C* is circle ${x}^{2}+{y}^{2}=9$ oriented in the counterclockwise direction.

**Solution.** ${\int }_{C}^{}(3y-{e}^{\sin  \;x})dx+(7x+\sqrt{{y}^{4}+1})dy=36pi$

**41.** Use Green’s theorem to evaluate line integral ${\int }_{C}^{}(3x-5y)dx+(x-6y)dy\text{,}$ where *C* is ellipse $\frac{{x}^{2}}{4}+{y}^{2}=1$ and is oriented in the counterclockwise direction.

![A horizontal oval oriented counterclockwise with vertices at (-2,0), (0,-1), (2,0), and (0,1). The region enclosed is shaded.](images/CNX_Calc_Figure_16_04_207.jpg)

**42.** Let *C* be a triangular closed curve from (0, 0) to (1, 0) to (1, 1) and finally back to (0, 0). Let $\mathbf{\text{F}}(x,y)=4y\mathbf{\text{i}}+6{x}^{2}\mathbf{\text{j}}.$ Use Green’s theorem to evaluate ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}.$

**Solution.** ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}=2$

**43.** Use Green’s theorem to evaluate line integral ${\int }_{C}ydx-xdy\text{,}$ where *C* is circle ${x}^{2}+{y}^{2}={a}^{2}$ oriented in the clockwise direction.

**44.** Use Green’s theorem to evaluate line integral ${\int }_{C}(y+x)dx+(x+\sin  \;y)dy\text{,}$ where *C* is any smooth simple closed curve joining the origin to itself oriented in the counterclockwise direction.

**Solution.** ${\int }_{C}(y+x)dx+(x+\sin  \;y)dy=0$

**45.** Use Green’s theorem to evaluate line integral ${\int }_{C}(y-\ln  ({x}^{2}+{y}^{2}))dx+(2\;\arctan  \;\frac{y}{x})dy,$ where C is the positively oriented circle ${(x-2)}^{2}+{(y-3)}^{2}=1.$

**46.** Use Green’s theorem to evaluate ${\int }_{C}xydx+{x}^{3}{y}^{3}dy,$ where *C* is a triangle with vertices (0, 0), (1, 0), and (1, 2) with positive orientation.

**Solution.** ${\int }_{C}xydx+{x}^{3}{y}^{3}dy=\frac{22}{21}$

**47.** Use Green’s theorem to evaluate line integral ${\int }_{C}^{}\sin  \;ydx+x\;\cos  \;ydy,$ where *C* is ellipse ${x}^{2}+xy+{y}^{2}=1$ oriented in the counterclockwise direction.

**48.** Let $\mathbf{\text{F}}(x,y)=(\cos  ({x}^{5}))-\frac{1}{3}{y}^{3}\mathbf{\text{i}}+\frac{1}{3}{x}^{3}\mathbf{\text{j}}.$ Find the counterclockwise circulation ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}},$ where *C* is a curve consisting of the line segment joining $(-2,0)\;\text{and}\;(-1,0)\text{,}$ half circle $y=\sqrt{1-{x}^{2}},$ the line segment joining (1, 0) and (2, 0), and half circle $y=\sqrt{4-{x}^{2}}.$

**Solution.** ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}=\frac{15pi}{4}$

**49.** Use Green’s theorem to evaluate line integral ${\int }_{C}^{}\sin  ({x}^{3})dx+2y{e}^{{x}^{2}}dy,$ where *C* is a triangular closed curve that connects the points (0, 0), (2, 2), and (0, 2) counterclockwise.

**50.** Let *C* be the boundary of square $0\le x\le pi\text{,}\;0\le y\le pi\text{,}$ traversed counterclockwise. Use Green’s theorem to find ${\int }_{C}^{}\sin  (x+y)dx+\cos  (x+y)dy.$

**Solution.** ${\int }_{C}^{}\sin  (x+y)dx+\cos  (x+y)dy=4$

**51.** Use Green’s theorem to evaluate line integral ${\int }_{C}^{}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}},$ where $\mathbf{\text{F}}(x,y)=({y}^{2}-{x}^{2})\mathbf{\text{i}}+({x}^{2}+{y}^{2})\mathbf{\text{j}},$ and *C* is a triangle bounded by $y=0\text{,}\;x=3,\;\text{and}\;y=x\text{,}$ oriented counterclockwise.

**52.** Use Green’s Theorem to evaluate integral ${\int }_{C}^{}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}},$ where $\mathbf{\text{F}}(x,y)=(x{y}^{2})\mathbf{\text{i}}+x\mathbf{\text{j}},$ and *C* is a unit circle oriented in the counterclockwise direction.

**Solution.** ${\int }_{C}^{}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}=pi$

**53.** Use Green’s theorem in a plane to evaluate line integral ${\int }_{C}(xy+{y}^{2})dx+{x}^{2}dy,$ where *C* is a closed curve of a region bounded by $y=x\;\text{and}\;y={x}^{2}$ oriented in the counterclockwise direction.

**54.** Calculate the outward flux of $\mathbf{\text{F}}=-x\mathbf{\text{i}}+2y\mathbf{\text{j}}$ over a square with corners $(\pm 1,\pm 1),$ where the unit normal is outward pointing and oriented in the counterclockwise direction.

**Solution.** ${\int }_{C}\mathbf{\text{F}}\cdot  \mathbf{\hat{N}}ds=4$

**55.** **[T]** Let *C* be circle ${x}^{2}+{y}^{2}=4$ oriented in the counterclockwise direction. Evaluate ${\int }_{C}[(3y-{e}^{\tan  -{1}_{x}})dx+(7x+\sqrt{{y}^{4}+1})dy]$ using a computer algebra system.

**56.** Find the flux of field $\mathbf{\text{F}}=-x\mathbf{\text{i}}+y\mathbf{\text{j}}$ across ${x}^{2}+{y}^{2}=16$ oriented in the counterclockwise direction.

**Solution.** ${\int }_{C}\mathbf{\text{F}}\cdot  \mathbf{\text{N}}ds=0$

**57.** Let $\mathbf{\text{F}}=({y}^{2}-{x}^{2})\mathbf{\text{i}}+({x}^{2}+{y}^{2})\mathbf{\text{j}},$ and let *C* be a triangle bounded by $y=0,x=3,$ and $y=x$ oriented in the counterclockwise direction. Find the outward flux of **F** through *C*.

**58.** **[T]** Let *C* be unit circle ${x}^{2}+{y}^{2}=1$ traversed once counterclockwise. Evaluate ${\int }_{C}[-{y}^{3}+\sin  (xy)+xy\;\cos  (xy)]dx+[{x}^{3}+{x}^{2}\cos  (xy)]dy$ by using a computer algebra system.

**Solution.** ${\int }_{C}[-{y}^{3}+\sin  (xy)+xy\;\cos  (xy)]dx+[{x}^{3}+{x}^{2}\cos  (xy)]dy=4.7124$

**59.** **[T]** Find the outward flux of vector field $\mathbf{\text{F}}=x{y}^{2}\mathbf{\text{i}}+{x}^{2}y\mathbf{\text{j}}$ across the boundary of annulus $R=\{(x,y):1\le {x}^{2}+{y}^{2}\le 4\}=\{(r,theta):1\le r\le 2,0\le theta\le 2pi\}$ using a computer algebra system.

**60.** Consider region *R* bounded by parabolas $y={x}^{2}\;\text{and}\;x={y}^{2}.$ Let *C* be the boundary of *R* oriented counterclockwise. Use Green’s theorem to evaluate ${\int }_{C}(y+{e}^{\sqrt{x}})dx+(2x+\cos  ({y}^{2}))dy.$

**Solution.** ${\int }_{C}(y+{e}^{\sqrt{x}})dx+(2x+\cos  ({y}^{2}))dy=\frac{1}{3}$

### Key Terms

- **Green’s theorem** — relates the integral over a connected region to an integral over the boundary of the region
- **stream function** — if $\mathbf{\text{F}}=\langle P,Q\rangle$ is a source-free vector field, then stream function *g* is a function such that $P={g}_{y}$ and $Q=-{g}_{x}$


## 6.5. Divergence and Curl


**Learning Objectives.**

- Determine divergence from the formula for a given vector field.
- Determine curl from the formula for a given vector field.
- Use the properties of curl and divergence to determine whether a vector field is conservative.

In this section, we examine two important operations on a vector field: divergence and curl. They are important to the field of calculus for several reasons, including the use of curl and divergence to develop some higher-dimensional versions of the Fundamental Theorem of Calculus. In addition, curl and divergence appear in mathematical descriptions of fluid mechanics, electromagnetism, and elasticity theory, which are important concepts in physics and engineering. We can also apply curl and divergence to other concepts we already explored. For example, under certain conditions, a vector field is conservative if and only if its curl is zero.

In addition to defining curl and divergence, we look at some physical interpretations of them, and show their relationship to conservative and source-free vector fields.

### Divergence

Divergence is an operation on a vector field that tells us how the field behaves toward or away from a point. Locally, the divergence of a vector field **F** in ${ℝ}^{2}$ or ${ℝ}^{3}$ at a particular point *P* is a measure of the “outflowing-ness” of the vector field at *P*. If **F** represents the velocity of a fluid, then the divergence of **F** at *P* measures the net rate of change with respect to time of the amount of fluid flowing away from *P* (the tendency of the fluid to flow “out of” *P*). In particular, if the amount of fluid flowing into *P* is the same as the amount flowing out, then the divergence at *P* is zero.

> **Definition.** If $\mathbf{\text{F}}=\langle P,Q,R\rangle$ is a vector field in ${ℝ}^{3}$ and ${P}_{x},{Q}_{y},$ and ${R}_{z}$ all exist, then the *divergence* of **F** is defined by
> $$\operatorname{div}  \;\mathbf{\text{F}}={P}_{x}\text{+}{Q}_{y}+{R}_{z}=\frac{\partial P}{\partial x}+\frac{\partial Q}{\partial y}+\frac{\partial R}{\partial z}.$$

Note the divergence of a vector field is not a vector field, but a scalar function. In terms of the gradient operator $\nabla =\langle \frac{\partial }{\partial x},\frac{\partial }{\partial y},\frac{\partial }{\partial z}\rangle ,$ divergence can be written symbolically as the dot product

$$\operatorname{div}  \;\mathbf{\text{F}}=\nabla \cdot  \mathbf{\text{F}}.$$

Note this is merely helpful notation, because the dot product of a vector of operators and a vector of functions is not meaningfully defined given our current definition of dot product.

If $\mathbf{\text{F}}=\langle P,Q\rangle$ is a vector field in ${ℝ}^{2},$ and ${P}_{x}$ and ${Q}_{y}$ both exist, then the divergence of **F** is defined similarly as

$$\operatorname{div}  \;\mathbf{\text{F}}={P}_{x}+{Q}_{y}=\frac{\partial P}{\partial x}+\frac{\partial Q}{\partial y}=\nabla \cdot  \mathbf{\text{F}}.$$

To illustrate this point, consider the two vector fields in Figure 6.49. At any particular point, the amount flowing in is the same as the amount flowing out, so at every point the “outflowing-ness” of the field is zero. Therefore, we expect the divergence of both fields to be zero, and this is indeed the case, as

$$\operatorname{div}  (\langle 1,2\rangle )=\frac{\partial }{\partial x}(1)+\frac{\partial }{\partial y}(2)=0\;\text{and}\;\operatorname{div}  (\langle -y,x\rangle )=\frac{\partial }{\partial x}(-y)+\frac{\partial }{\partial y}(x)=0.$$

![(a) Vector field $\langle 1,2\rangle$ has zero divergence. (b) Vector field $\langle -y,x\rangle$ also has zero divergence.](images/CNX_Calc_Figure_16_05_001.jpg)

By contrast, consider radial vector field $\mathbf{\text{R}}(x,y)=\langle -x,-y\rangle$ in Figure 6.50. At any given point, more fluid is flowing in than is flowing out, and therefore the “outgoingness” of the field is negative. We expect the divergence of this field to be negative, and this is indeed the case, as $\operatorname{div}  (\mathbf{\text{R}})=\frac{\partial }{\partial x}(-x)+\frac{\partial }{\partial y}(-y)=-2.$

![This vector field has negative divergence.](images/CNX_Calc_Figure_16_05_002.jpg)

To get a global sense of what divergence is telling us, suppose that a vector field in ${ℝ}^{2}$ represents the velocity of a fluid. Imagine taking an elastic circle (a circle with a shape that can be changed by the vector field) and dropping it into a fluid. If the circle maintains its exact area as it flows through the fluid, then the divergence is zero. This would occur for both vector fields in Figure 6.49. On the other hand, if the circle’s shape is distorted so that its area shrinks or expands, then the divergence is not zero. Imagine dropping such an elastic circle into the radial vector field in Figure 6.50 so that the center of the circle lands at point (3, 3). The circle would flow toward the origin, and as it did so the front of the circle would travel more slowly than the back, causing the circle to “scrunch” and lose area. This is how you can see a negative divergence.

**Example 6.48.** *Calculating Divergence at a Point.* If $\mathbf{\text{F}}(x,y,z)={e}^{x}\mathbf{\text{i}}+yz\mathbf{\text{j}}-y{z}^{2}\mathbf{\text{k}},$ then find the divergence of **F** at $(0,2,-1).$

**Solution.** The divergence of **F** is

$$\frac{\partial }{\partial x}({e}^{x})+\frac{\partial }{\partial y}(yz)-\frac{\partial }{\partial z}(y{z}^{2})={e}^{x}+z-2yz.$$

Therefore, the divergence at $(0,2,-1)$ is ${e}^{0}-1+4=4.$ If **F** represents the velocity of a fluid, then more fluid is flowing out than flowing in at point $(0,2,-1).$

**Checkpoint 6.40.** Find $\operatorname{div}  \;\mathbf{\text{F}}$ for $\mathbf{\text{F}}(x,y,z)=\langle xy,5-{z}^{2}y,{x}^{2}+{y}^{2}\rangle .$

**Solution.** $y-{z}^{2}$

**Hint.** Follow Example 6.48.

One application for divergence occurs in physics, when working with magnetic fields. A magnetic field is a vector field that models the influence of electric currents and magnetic materials. Physicists use divergence in Gauss’s law for magnetism, which states that if **B** is a magnetic field, then $\nabla \cdot  \mathbf{\text{B}}=0;$ in other words, the divergence of a magnetic field is zero.

**Example 6.49.** *Determining Whether a Field Is Magnetic.* Is it possible for $\mathbf{\text{F}}(x,y)=\langle {x}^{2}y,y-x{y}^{2}\rangle$ to be a magnetic field?

**Solution.** If **F** were magnetic, then its divergence would be zero. The divergence of **F** is

$$\frac{\partial }{\partial x}({x}^{2}y)+\frac{\partial }{\partial y}(y-x{y}^{2})=2xy+1-2xy=1$$

and therefore **F** cannot model a magnetic field (Figure 6.51).

![The divergence of vector field $\mathbf{\text{F}}(x,y)=\langle {x}^{2}y,y-x{y}^{2}\rangle$ is one, so it cannot model a magnetic field.](images/CNX_Calc_Figure_16_05_003.jpg)

Another application for divergence is detecting whether a field is source free. Recall that a source-free field is a vector field that has a stream function; equivalently, a source-free field is a field with a flux that is zero along any closed curve. The next two theorems say that, under certain conditions, source-free vector fields are precisely the vector fields with zero divergence.

> **Divergence of a Source-Free Vector Field.** If $\mathbf{\text{F}}=\langle P,Q\rangle$ is a source-free continuous vector field with differentiable component functions, then $\operatorname{div}  \;\mathbf{\text{F}}=0.$

#### Proof

Since **F** is source free, there is a function $g(x,y)$ with ${g}_{y}=P$ and $-{g}_{x}=Q.$ Therefore, $\mathbf{\text{F}}=\langle {g}_{y},-{g}_{x}\rangle$ and $\operatorname{div}  \;\mathbf{\text{F}}={g}_{yx}-{g}_{xy}=0$ by Clairaut’s theorem.

□

The converse of Section 6.5 is true on simply connected regions, but the proof is too technical to include here. Thus, we have the following theorem, which can test whether a vector field in ${ℝ}^{2}$ is source free.

> **Divergence Test for Source-Free Vector Fields.** Let $\mathbf{\text{F}}=\langle P,Q\rangle$ be a continuous vector field with differentiable component functions with a domain that is simply connected. Then, $\operatorname{div}  \;\mathbf{\text{F}}=0$ if and only if **F** is source free.

**Example 6.50.** *Determining Whether a Field Is Source Free.* Is field $\mathbf{\text{F}}(x,y)=\langle {x}^{2}y,5-x{y}^{2}\rangle$ source free?

**Solution.** Note the domain of **F** is ${ℝ}^{2},$ which is simply connected. Furthermore, **F** is continuous with differentiable component functions. Therefore, we can use Section 6.5 to analyze **F**. The divergence of **F** is

$$\frac{\partial }{\partial x}({x}^{2}y)+\frac{\partial }{\partial y}(5-x{y}^{2})=2xy-2xy=0.$$

Therefore, **F** is source free by Section 6.5.

**Checkpoint 6.41.** Let $\mathbf{\text{F}}(x,y)=\langle -ay,bx\rangle$ be a rotational field where *a* and *b* are positive constants. Is **F** source free?

**Solution.** Yes

**Hint.** Calculate the divergence.

Recall that the flux form of Green’s theorem says that

$${\int }_{C}\mathbf{\text{F}}\cdot  \mathbf{\text{N}}ds={\iint }_{D}{P}_{x}+{Q}_{y}dA,$$

where *C* is a simple closed curve and *D* is the region enclosed by *C*. Since ${P}_{x}+{Q}_{y}=\operatorname{div}  \;\mathbf{\text{F}},$ Green’s theorem is sometimes written as

$${\int }_{C}\mathbf{\text{F}}\cdot  \mathbf{\text{N}}ds={\iint }_{D}\operatorname{div}  \;\mathbf{\text{F}}dA.$$

Therefore, Green’s theorem can be written in terms of divergence. If we think of divergence as a derivative of sorts, then Green’s theorem says the “derivative” of **F** on a region can be translated into a line integral of **F** along the boundary of the region. This is analogous to the Fundamental Theorem of Calculus, in which the derivative of a function $f$ on a line segment $[a,b]$ can be translated into a statement about $f$ on the boundary of $[a,b].$ Using divergence, we can see that Green’s theorem is a higher-dimensional analog of the Fundamental Theorem of Calculus.

We can use all of what we have learned in the application of divergence. Let **v** be a vector field modeling the velocity of a fluid. Since the divergence of **v** at point *P* measures the “outflowing-ness” of the fluid at *P*, $\operatorname{div}  \;\mathbf{\text{v}}(P)>0$ implies that more fluid is flowing out of *P* than flowing in. Similarly, $\operatorname{div}  \;\mathbf{\text{v}}(P)<0$ implies the more fluid is flowing in to *P* than is flowing out, and $\operatorname{div}  \;\mathbf{\text{v}}(P)=0$ implies the same amount of fluid is flowing in as flowing out.

**Example 6.51.** *Determining Flow of a Fluid.* Suppose $\mathbf{\text{v}}(x,y)=\langle -xy,y\rangle ,y>0$ models the flow of a fluid. Is more fluid flowing into point $(1,4)$ than flowing out?

**Solution.** To determine whether more fluid is flowing into $(1,4)$ than is flowing out, we calculate the divergence of **v** at $(1,4)\text{:}$

$$\operatorname{div}  (\mathbf{\text{v}})=\frac{\partial }{\partial x}(-xy)+\frac{\partial }{\partial y}(y)=-y+1.$$

To find the divergence at $(1,4),$ substitute the point into the divergence: $-4+1=-3.$ Since the divergence of **v** at $(1,4)$ is negative, more fluid is flowing in than flowing out (Figure 6.52).

![Vector field $\mathbf{\text{v}}(x,y)=\langle -xy,y\rangle$ has negative divergence at $(1,4).$](images/CNX_Calc_Figure_16_05_004.jpg)

**Checkpoint 6.42.** For vector field $\mathbf{\text{v}}(x,y)=\langle -xy,y\rangle ,y>0,$ find all points *P* such that the amount of fluid flowing in to *P* equals the amount of fluid flowing out of *P*.

**Solution.** All points on line $y=1.$

**Hint.** Find where the divergence is zero.

### Curl

The second operation on a vector field that we examine is the curl, which measures the extent of rotation of the field about a point. Suppose that **F** represents the velocity field of a fluid. Then, the curl of **F** at point *P* is a vector that measures the tendency of particles near *P* to rotate about the axis that points in the direction of this vector. The magnitude of the curl vector at *P* measures how quickly the particles rotate around this axis. In other words, the curl at a point is a measure of the vector field’s “spin” at that point. Visually, imagine placing a paddlewheel into a fluid at *P*, with the axis of the paddlewheel aligned with the curl vector (Figure 6.53). The curl measures the tendency of the paddlewheel to rotate.

![To visualize curl at a point, imagine placing a small paddlewheel into the vector field at a point.](images/CNX_Calc_Figure_16_05_005.jpg)

Consider the vector fields in Figure 6.49. In part (a), the vector field is constant and there is no spin at any point. Therefore, we expect the curl of the field to be zero, and this is indeed the case. Part (b) shows a rotational field, so the field has spin. In particular, if you place a paddlewheel into a field at any point so that the axis of the wheel is perpendicular to a plane, the wheel rotates counterclockwise. Therefore, we expect the curl of the field to be nonzero, and this is indeed the case (the curl is $2\mathbf{\text{k}}).$

To see what curl is measuring globally, imagine dropping a leaf into the fluid. As the leaf moves along with the fluid flow, the curl measures the tendency of the leaf to rotate. If the curl is zero, then the leaf doesn’t rotate as it moves through the fluid.

> **Definition.** If $\mathbf{\text{F}}=\langle P,Q,R\rangle$ is a vector field in ${ℝ}^{3},$ and ${P}_{x}, {P}_{y}, {P}_{z}, {Q}_{y}, {Q}_{x}, {Q}_{z}, {R}_{z}, {R}_{x}, and {R}_{y}$ all exist, then the *curl* of **F** is defined by
> $$\begin{matrix}\operatorname{curl}  \;\mathbf{\text{F}} & =({R}_{y}-{Q}_{z})\mathbf{\text{i}}+({P}_{z}-{R}_{x})\mathbf{\text{j}}+({Q}_{x}-{P}_{y})\mathbf{\text{k}}\\ & =(\frac{\partial R}{\partial y}-\frac{\partial Q}{\partial z})\mathbf{\text{i}}+(\frac{\partial P}{\partial z}-\frac{\partial R}{\partial x})\mathbf{\text{j}}+(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y})\mathbf{\text{k}}.\end{matrix}$$
> Note that the curl of a vector field is a vector field, in contrast to divergence.

The definition of curl can be difficult to remember. To help with remembering, we use the notation $\nabla \;\times \;\mathbf{\text{F}}$ to stand for a “determinant” that gives the curl formula:

$$|\begin{matrix}\mathbf{\text{i}} & \mathbf{\text{j}} & \mathbf{\text{k}}\\\frac{\partial }{\partial x} & \frac{\partial }{\partial y} & \frac{\partial }{\partial z}\\P & Q & R\end{matrix}|.$$

The determinant of this matrix is

$$({R}_{y}-{Q}_{z})\mathbf{\text{i}}-({R}_{x}-{P}_{z})\mathbf{\text{j}}+({Q}_{x}-{P}_{y})\mathbf{\text{k}}=({R}_{y}-{Q}_{z})\mathbf{\text{i}}+({P}_{z}-{R}_{x})\mathbf{\text{j}}+({Q}_{x}-{P}_{y})\mathbf{\text{k}}=\operatorname{curl}  \;\mathbf{\text{F}}.$$

Thus, this matrix is a way to help remember the formula for curl. Keep in mind, though, that the word *determinant* is used very loosely. A determinant is not really defined on a matrix with entries that are three vectors, three operators, and three functions.

If $\mathbf{\text{F}}=\langle P,Q\rangle$ is a vector field in ${ℝ}^{2},$ then the curl of **F**, by definition, is

$$\operatorname{curl}  \;\mathbf{\text{F}}=({Q}_{x}-{P}_{y})\mathbf{\text{k}}=(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y})\mathbf{\text{k}}.$$

**Example 6.52.** *Finding the Curl of a Three-Dimensional Vector Field.* Find the curl of $\mathbf{\text{F}}(P,Q,R)=\langle {x}^{2}z,{e}^{y}+xz,xyz\rangle .$

**Solution.** The curl is

$$\begin{matrix}\operatorname{curl}  \;\mathbf{\text{F}} & =\nabla \;\times \;\mathbf{\text{F}}\\ & =|\begin{matrix}\mathbf{\text{i}} & \mathbf{\text{j}} & \mathbf{\text{k}}\\\partial \text{/}\partial x & \partial \text{/}\partial y & \partial \text{/}\partial z\\P & Q & R\end{matrix}|\\ & =({R}_{y}-{Q}_{z})\mathbf{\text{i}}+({P}_{z}-{R}_{x})\mathbf{\text{j}}+({Q}_{x}-{P}_{y})\mathbf{\text{k}}\\ & =(xz-x)\mathbf{\text{i}}+({x}^{2}-yz)\mathbf{\text{j}}+z\mathbf{\text{k}}.\end{matrix}$$

**Checkpoint 6.43.** Find the curl of $\mathbf{\text{F}}=\langle \sin  \;x\;\cos  \;z,\sin  \;y\;\sin  \;z,\cos  \;x\;\cos  \;y\rangle$ at point $(0,\frac{pi}{2},\frac{pi}{2}).$

**Solution.** $-\mathbf{\text{i}}$

**Hint.** Find the determinant of matrix $\nabla \;\times \;\mathbf{\text{F}}.$

**Example 6.53.** *Finding the Curl of a Two-Dimensional Vector Field.* Find the curl of $\mathbf{\text{F}}=\langle P,Q\rangle =\langle y,0\rangle .$

**Solution.** Notice that this vector field consists of vectors that are all parallel. In fact, each vector in the field is parallel to the *x*-axis. This fact might lead us to the conclusion that the field has no spin and that the curl is zero. To test this theory, note that

$$\operatorname{curl}  \;\mathbf{\text{F}}=({Q}_{x}-{P}_{y})\mathbf{\text{k}}=-\mathbf{\text{k}}\ne 0.$$

Therefore, this vector field does have spin. To see why, imagine placing a paddlewheel at any point in the first quadrant (Figure 6.54). The larger magnitudes of the vectors at the top of the wheel cause the wheel to rotate. The wheel rotates in the clockwise (negative) direction, causing the coefficient of the curl to be negative.

![Vector field $\mathbf{\text{F}}(x,y)=\langle y,0\rangle$ consists of vectors that are all parallel.](images/CNX_Calc_Figure_16_05_006.jpg)

Note that if $\mathbf{\text{F}}=\langle P,Q\rangle$ is a vector field in a plane, then $\operatorname{curl}  \;\mathbf{\text{F}}\cdot  \mathbf{\text{k}}=({Q}_{x}-{P}_{y})\mathbf{\text{k}}\cdot  \mathbf{\text{k}}={Q}_{x}-{P}_{y}.$ Therefore, the circulation form of Green’s theorem is sometimes written as

$${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}={\iint }_{D}\operatorname{curl}  \;\mathbf{\text{F}}\cdot  \mathbf{\text{k}}dA,$$

where *C* is a simple closed curve and *D* is the region enclosed by *C*. Therefore, the circulation form of Green’s theorem can be written in terms of the curl. If we think of curl as a derivative of sorts, then Green’s theorem says that the “derivative” of **F** on a region can be translated into a line integral of **F** along the boundary of the region. This is analogous to the Fundamental Theorem of Calculus, in which the derivative of a function $f$ on line segment $[a,b]$ can be translated into a statement about $f$ on the boundary of $[a,b].$ Using curl, we can see the circulation form of Green’s theorem is a higher-dimensional analog of the Fundamental Theorem of Calculus.

We can now use what we have learned about curl to show that gravitational fields have no “spin.” Suppose there is an object at the origin with mass ${m}_{1}$ at the origin and an object with mass ${m}_{2}.$ Recall that the gravitational force that object 1 exerts on object 2 is given by field

$$\mathbf{\text{F}}(x,y,z)=-G{m}_{1}{m}_{2}\langle \frac{x}{{({x}^{2}+{y}^{2}+{z}^{2})}^{3\text{/}2}},\frac{y}{{({x}^{2}+{y}^{2}+{z}^{2})}^{3\text{/}2}},\frac{z}{{({x}^{2}+{y}^{2}+{z}^{2})}^{3\text{/}2}}\rangle .$$

**Example 6.54.** *Determining the Spin of a Gravitational Field.* Show that a gravitational field has no spin.

**Solution.** To show that **F** has no spin, we calculate its curl. Let $P(x,y,z)=\frac{x}{{({x}^{2}+{y}^{2}+{z}^{2})}^{3\text{/}2}},$ $Q(x,y,z)=\frac{y}{{({x}^{2}+{y}^{2}+{z}^{2})}^{3\text{/}2}},$ and $R(x,y,z)=\frac{z}{{({x}^{2}+{y}^{2}+{z}^{2})}^{3\text{/}2}}.$ Then,

$$\begin{matrix}\operatorname{curl}  \;\mathbf{\text{F}} & =-G{m}_{1}{m}_{2}[({R}_{y}-{Q}_{z})\mathbf{\text{i}}+({P}_{z}-{R}_{x})\mathbf{\text{j}}+({Q}_{x}-{P}_{y})\mathbf{\text{k}}]\\ & =-G{m}_{1}{m}_{2}[\begin{matrix}(\frac{-3yz}{{({x}^{2}+{y}^{2}+{z}^{2})}^{5\text{/}2}}-(\frac{-3yz}{{({x}^{2}+{y}^{2}+{z}^{2})}^{5\text{/}2}}))\mathbf{\text{i}}\\+(\frac{-3xz}{{({x}^{2}+{y}^{2}+{z}^{2})}^{5\text{/}2}}-(\frac{-3xz}{{({x}^{2}+{y}^{2}+{z}^{2})}^{5\text{/}2}}))\mathbf{\text{j}}\\+(\frac{-3xy}{{({x}^{2}+{y}^{2}+{z}^{2})}^{5\text{/}2}}-(\frac{-3xy}{{({x}^{2}+{y}^{2}+{z}^{2})}^{5\text{/}2}}))\mathbf{\text{k}}\end{matrix}]\\ & =0.\end{matrix}$$

Since the curl of the gravitational field is zero, the field has no spin.

**Checkpoint 6.44.** Field $\mathbf{\text{v}}(x,y)=\langle -\frac{y}{{x}^{2}+{y}^{2}},\frac{x}{{x}^{2}+{y}^{2}}\rangle$ models the flow of a fluid. Show that if you drop a leaf into this fluid, as the leaf moves over time, the leaf does not rotate.

**Solution.** $\operatorname{curl}  \;\mathbf{\text{v}}=\mathbf{0}$

**Hint.** Calculate the curl.

### Using Divergence and Curl

Now that we understand the basic concepts of divergence and curl, we can discuss their properties and establish relationships between them and conservative vector fields.

If **F** is a vector field in ${ℝ}^{3},$ then the curl of **F** is also a vector field in ${ℝ}^{3}.$ Therefore, we can take the divergence of a curl. The next theorem says that the result is always zero. This result is useful because it gives us a way to show that some vector fields are not the curl of any other field. To give this result a physical interpretation, recall that divergence of a velocity field **v** at point *P* measures the tendency of the corresponding fluid to flow out of *P*. Since $\operatorname{div}  \;\operatorname{curl}  \;(\mathbf{\text{v}})=0,$ the net rate of flow in vector field curl(**v**) at any point is zero. Taking the curl of vector field **F** eliminates whatever divergence was present in **F**.

> **Divergence of the Curl.** Let $\mathbf{\text{F}}=\langle P,Q,R\rangle$ be a vector field in ${ℝ}^{3}$ such that the component functions all have continuous second-order partial derivatives. Then, $\operatorname{div}  \;\operatorname{curl}  \;(\mathbf{\text{F}})=\nabla \cdot  (\nabla \;\times \;\mathbf{\text{F}})=0.$

#### Proof

By the definitions of divergence and curl, and by Clairaut’s theorem,

$$\begin{matrix}\text{div curl}\;\mathbf{\text{F}} & =\operatorname{div}  [({R}_{y}-{Q}_{z})\mathbf{\text{i}}+({P}_{z}-{R}_{x})\mathbf{\text{j}}+({Q}_{x}-{P}_{y})\mathbf{\text{k}}]\\ & ={R}_{yx}-{Q}_{xz}+{P}_{yz}-{R}_{yx}+{Q}_{zx}-{P}_{zy}\\ & =0.\end{matrix}$$

□

**Example 6.55.** *Showing That a Vector Field Is Not the Curl of Another.* Show that $\mathbf{\text{F}}(x,y,z)={e}^{x}\mathbf{\text{i}}+yz\mathbf{\text{j}}+x{z}^{2}\mathbf{\text{k}}$ is not the curl of another vector field. That is, show that there is no other vector **G** with $\operatorname{curl}  \;\mathbf{\text{G}}=\mathbf{\text{F}}.$

**Solution.** Notice that the domain of **F** is all of ${ℝ}^{3}$ and the second-order partials of **F** are all continuous. Therefore, we can apply the previous theorem to **F**.

The divergence of **F** is ${e}^{x}+z+2xz.$ If **F** were the curl of vector field **G**, then $\operatorname{div}  \;\mathbf{\text{F}}=\text{div curl}\;\mathbf{\text{G}}=0.$ But, the divergence of **F** is not zero, and therefore **F** is not the curl of any other vector field.

**Checkpoint 6.45.** Is it possible for $\mathbf{\text{G}}(x,y,z)=\langle \sin  \;x,\cos  \;y,\sin  (xyz)\rangle$ to be the curl of a vector field?

**Solution.** No

**Hint.** Find the divergence of **G**.

With the next two theorems, we show that if **F** is a conservative vector field then its curl is zero, and if the domain of **F** is simply connected then the converse is also true. This gives us another way to test whether a vector field is conservative.

> **Curl of a Conservative Vector Field.** If $\mathbf{\text{F}}=\langle P,Q,R\rangle$ is conservative, then $\operatorname{curl}  \;\text{F}=0.$

#### Proof

Since conservative vector fields satisfy the cross-partials property, all the cross-partials of **F** are equal. Therefore,

$$\begin{matrix}\operatorname{curl}  \;\mathbf{\text{F}} & =({R}_{y}-{Q}_{z})\mathbf{\text{i}}+({P}_{z}-{R}_{x})\mathbf{\text{j}}+({Q}_{x}-{P}_{y})\mathbf{\text{k}}\\ & =0.\end{matrix}$$

□

The same theorem is true for vector fields in a plane.

Since a conservative vector field is the gradient of a scalar function, the previous theorem says that $\operatorname{curl}  \;(\nabla f)=0$ for any scalar function $f.$ In terms of our curl notation, $\nabla \;\times \;\nabla (f)=0.$ This equation makes sense because the cross product of a vector with itself is always the zero vector. Sometimes equation $\nabla \;\times \;\nabla (f)=0$ is simplified as $\nabla \;\times \;\nabla =0.$

> **Curl Test for a Conservative Field.** Let $\mathbf{\text{F}}=\langle P,Q,R\rangle$ be a vector field in space on a simply connected domain. If $\operatorname{curl}  \;\mathbf{\text{F}}=0,$ then **F** is conservative.

#### Proof

Since $\operatorname{curl}  \;\mathbf{\text{F}}=0,$ we have that ${R}_{y}={Q}_{z},{P}_{z}={R}_{x},$ and ${Q}_{x}={P}_{y}.$ Therefore, **F** satisfies the cross-partials property on a simply connected domain, and [Section 6.3](chapter_06.md#63-conservative-vector-fields) implies that **F** is conservative.

□

The same theorem is also true in a plane. Therefore, if **F** is a vector field in a plane or in space and the domain is simply connected, then **F** is conservative if and only if $\operatorname{curl}  \;\mathbf{\text{F}}=0.$

**Example 6.56.** *Testing Whether a Vector Field Is Conservative.* Use the curl to determine whether $\mathbf{\text{F}}(x,y,z)=\langle yz,xz,xy\rangle$ is conservative.

**Solution.** Note that the domain of **F** is all of ${ℝ}^{3},$ which is simply connected (Figure 6.55). Therefore, we can test whether **F** is conservative by calculating its curl.

![The curl of vector field $\mathbf{\text{F}}(x,y,z)=\langle yz,xz,xy\rangle$ is zero.](images/CNX_Calc_Figure_16_05_007.jpg)

The curl of **F** is

$$(\frac{\partial }{\partial y}xy-\frac{\partial }{\partial z}xz)\mathbf{\text{i}}+(\frac{\partial }{\partial y}yz-\frac{\partial }{\partial z}xy)\mathbf{\text{j}}+(\frac{\partial }{\partial y}xz-\frac{\partial }{\partial z}yz)\mathbf{\text{k}}=(x-x)\mathbf{\text{i}}+(y-y)\mathbf{\text{j}}+(z-z)\mathbf{\text{k}}=0.$$

Thus, **F** is conservative.

We have seen that the curl of a gradient is zero. What is the divergence of a gradient? If $f$ is a function of two variables, then $\operatorname{div}  (\nabla f)=\nabla \cdot  (\nabla f)={f}_{xx}+{f}_{yy}.$ We abbreviate this “double dot product” as ${\nabla }^{2}.$ This operator is called the *Laplace operator**,* and in this notation Laplace’s equation becomes ${\nabla }^{2}f=0.$ Therefore, a harmonic function is a function that becomes zero after taking the divergence of a gradient.

Similarly, if $f$ is a function of three variables then

$$\operatorname{div}  (\nabla f)=\nabla \cdot  (\nabla f)={f}_{xx}+{f}_{yy}+{f}_{zz}.$$

Using this notation we get Laplace’s equation for harmonic functions of three variables:

$${\nabla }^{2}f=0.$$

Harmonic functions arise in many applications. For example, the potential function of an electrostatic field in a region of space that has no static charge is harmonic.

**Example 6.57.** *Analyzing a Function.* Is it possible for $f(x,y)={x}^{2}+x-y$ to be the potential function of an electrostatic field that is located in a region of ${ℝ}^{2}$ free of static charge?

**Solution.** If $f$ were such a potential function, then $f$ would be harmonic. Note that ${f}_{xx}=2$ and ${f}_{yy}=0,$ and so ${f}_{xx}+{f}_{yy}\ne 0.$ Therefore, $f$ is not harmonic and $f$ cannot represent an electrostatic potential.

**Checkpoint 6.46.** Is it possible for function $f(x,y)={x}^{2}-{y}^{2}+x$ to be the potential function of an electrostatic field located in a region of ${ℝ}^{2}$ free of static charge?

**Solution.** Yes

**Hint.** Determine whether the function is harmonic.

### Key Concepts

- The divergence of a vector field is a scalar function. Divergence measures the “outflowing-ness” of a vector field. If **v** is the velocity field of a fluid, then the divergence of **v** at a point is the outflow of the fluid less the inflow at the point.
- The curl of a vector field is a vector field. The curl of a vector field at point *P* measures the tendency of particles at *P* to rotate about the axis that points in the direction of the curl at *P*.
- A vector field with a simply connected domain is conservative if and only if its curl is zero.

### Key Equations

|  |  |
|---|---|
| **Curl** | $\nabla \;\times \;\mathbf{\text{F}}=({R}_{y}-{Q}_{z})\mathbf{\text{i}}+({P}_{z}-{R}_{x})\mathbf{\text{j}}+({Q}_{x}-{P}_{y})\mathbf{\text{k}}$ |
| **Divergence** | $\nabla \cdot  \mathbf{\text{F}}={P}_{x}+{Q}_{y}+{R}_{z}$ |
| **Divergence of curl is zero** | $\nabla \cdot  (\nabla \;\times \;\mathbf{\text{F}})=0$ |
| **Curl of a gradient is the zero vector** | $\nabla \;\times \;(\nabla f)=0$ |

### Exercises

For the following exercises, determine whether the statement is *true or false*.

**1.** If the coordinate functions of $\mathbf{\text{F}}:{ℝ}^{3}\to {ℝ}^{3}$ have continuous second partial derivatives, then $\operatorname{curl}  \;(\operatorname{div}  (\mathbf{\text{F}}))$ equals zero.

**2.** $\nabla \cdot  (x\mathbf{\text{i}}+y\mathbf{\text{j}}+z\mathbf{\text{k}})=1.$

**Solution.** False

**3.** All vector fields of the form $\mathbf{\text{F}}(x,y,z)=f(x)\mathbf{\text{i}}+g(y)\mathbf{\text{j}}+h(z)\mathbf{\text{k}}$ are conservative.

**4.** If $\operatorname{curl}  \;\mathbf{\text{F}}=0,$ then **F** is conservative.

**Solution.** True

**5.** If **F** is a constant vector field then $\operatorname{div}  \;\mathbf{\text{F}}=0.$

**6.** If **F** is a constant vector field then $\operatorname{curl}  \;\mathbf{\text{F}}=0.$

**Solution.** True

For the following exercises, find the curl of **F**.

**7.** $\mathbf{\text{F}}(x,y,z)=x{y}^{2}{z}^{4}\mathbf{\text{i}}+(2{x}^{2}y+z)\mathbf{\text{j}}+{y}^{3}{z}^{2}\mathbf{\text{k}}$

**8.** $\mathbf{\text{F}}(x,y,z)={x}^{2}z\mathbf{\text{i}}+{y}^{2}x\mathbf{\text{j}}+(y+2z)\mathbf{\text{k}}$

**Solution.** $\operatorname{curl}  \;\mathbf{\text{F}}=\mathbf{\text{i}}+{x}^{2}\mathbf{\text{j}}+{y}^{2}\mathbf{\text{k}}$

**9.** $\mathbf{\text{F}}(x,y,z)=3xy{z}^{2}\mathbf{\text{i}}+{y}^{2}\sin  \;z\mathbf{\text{j}}+x{e}^{2z}\mathbf{\text{k}}$

**10.** $\mathbf{\text{F}}(x,y,z)={x}^{2}yz\mathbf{\text{i}}+x{y}^{2}z\mathbf{\text{j}}+xy{z}^{2}\mathbf{\text{k}}$

**Solution.** $\operatorname{curl}  \;\mathbf{\text{F}}=(x{z}^{2}-x{y}^{2})\mathbf{\text{i}}+({x}^{2}y-y{z}^{2})\mathbf{\text{j}}+({y}^{2}z-{x}^{2}z)\mathbf{\text{k}}$

**11.** $\mathbf{\text{F}}(x,y,z)=(x\;\cos  \;y)\mathbf{\text{i}}+x{y}^{2}\mathbf{\text{j}}$

**12.** $\mathbf{\text{F}}(x,y,z)=(x-y)\mathbf{\text{i}}+(y-z)\mathbf{\text{j}}+(z-x)\mathbf{\text{k}}$

**Solution.** $\operatorname{curl}  \;\mathbf{\text{F}}=\mathbf{\text{i}}+\mathbf{\text{j}}+\mathbf{\text{k}}$

**13.** $\mathbf{\text{F}}(x,y,z)=xyz\mathbf{\text{i}}+{x}^{2}{y}^{2}{z}^{2}\mathbf{\text{j}}+{y}^{2}{z}^{3}\mathbf{\text{k}}$

**14.** $\mathbf{\text{F}}(x,y,z)=xy\mathbf{\text{i}}+yz\mathbf{\text{j}}+xz\mathbf{\text{k}}$

**Solution.** $\operatorname{curl}  \;\mathbf{\text{F}}=-y\mathbf{\text{i}}-z\mathbf{\text{j}}-x\mathbf{\text{k}}$

**15.** $\mathbf{\text{F}}(x,y,z)={x}^{2}\mathbf{\text{i}}+{y}^{2}\mathbf{\text{j}}+{z}^{2}\mathbf{\text{k}}$

**16.** $\mathbf{\text{F}}(x,y,z)=ax\mathbf{\text{i}}+by\mathbf{\text{j}}+c\mathbf{\text{k}}$ for constants *a*, *b*, *c*

**Solution.** $\operatorname{curl}  \;\mathbf{\text{F}}=0$

For the following exercises, find the divergence of **F**.

**17.** $\mathbf{\text{F}}(x,y,z)={x}^{2}z\mathbf{\text{i}}+{y}^{2}x\mathbf{\text{j}}+(y+2z)\mathbf{\text{k}}$

**18.** $\mathbf{\text{F}}(x,y,z)=3xy{z}^{2}\mathbf{\text{i}}+{y}^{2}\sin  \;z\mathbf{\text{j}}+x{e}^{2z}\mathbf{\text{k}}$

**Solution.** $\operatorname{div}  \;\mathbf{\text{F}}=3y{z}^{2}+2y\;\sin  \;z+2x{e}^{2z}$

**19.** $\mathbf{\text{F}}(x,y)=(\sin  \;x)\mathbf{\text{i}}+(\cos  \;y)\mathbf{\text{j}}$

**20.** $\mathbf{\text{F}}(x,y,z)={x}^{2}\mathbf{\text{i}}+{y}^{2}\mathbf{\text{j}}+{z}^{2}\mathbf{\text{k}}$

**Solution.** $\operatorname{div}  \;\mathbf{\text{F}}=2(x+y+z)$

**21.** $\mathbf{\text{F}}(x,y,z)=(x-y)\mathbf{\text{i}}+(y-z)\mathbf{\text{j}}+(z-x)\mathbf{\text{k}}$

**22.** $\mathbf{\text{F}}(x,y)=\frac{x}{\sqrt{{x}^{2}+{y}^{2}}}\mathbf{\text{i}}+\frac{y}{\sqrt{{x}^{2}+{y}^{2}}}\mathbf{\text{j}}$

**Solution.** $\operatorname{div}  \;\mathbf{\text{F}}=\frac{1}{\sqrt{{x}^{2}+{y}^{2}}}$

**23.** $\mathbf{\text{F}}(x,y)=x\mathbf{\text{i}}-y\mathbf{\text{j}}$

**24.** $\mathbf{\text{F}}(x,y,z)=ax\mathbf{\text{i}}+by\mathbf{\text{j}}+c\mathbf{\text{k}}$ for constants *a*, *b*, *c*

**Solution.** $\operatorname{div}  \;\mathbf{\text{F}}=a+b$

**25.** $\mathbf{\text{F}}(x,y,z)=xyz\mathbf{\text{i}}+{x}^{2}{y}^{2}{z}^{2}\mathbf{\text{j}}+{y}^{2}{z}^{3}\mathbf{\text{k}}$

**26.** $\mathbf{\text{F}}(x,y,z)=xy\mathbf{\text{i}}+yz\mathbf{\text{j}}+xz\mathbf{\text{k}}$

**Solution.** $\operatorname{div}  \;\mathbf{\text{F}}=x+y+z$

For the following exercises, determine whether each of the given scalar functions is harmonic.

**27.** $u(x,y,z)={e}^{-x}(\cos  \;y-\sin  \;y)$

**28.** $w(x,y,z)={({x}^{2}+{y}^{2}+{z}^{2})}^{-1\text{/}2}$

**Solution.** Harmonic

**29.** If $\mathbf{\text{F}}(x,y,z)=2\mathbf{\text{i}}+2x\mathbf{\text{j}}+3y\mathbf{\text{k}}$ and $\mathbf{\text{G}}(x,y,z)=x\mathbf{\text{i}}-y\mathbf{\text{j}}+z\mathbf{\text{k}},$ find $\operatorname{curl}  \;(\mathbf{\text{F}}\;\times \;\mathbf{\text{G}}).$

**30.** If $\mathbf{\text{F}}(x,y,z)=2\mathbf{\text{i}}+2x\mathbf{\text{j}}+3y\mathbf{\text{k}}$ and $\mathbf{\text{G}}(x,y,z)=x\mathbf{\text{i}}-y\mathbf{\text{j}}+z\mathbf{\text{k}},$ find $\operatorname{div}  \;(\mathbf{\text{F}}\;\times \;\mathbf{\text{G}}).$

**Solution.** $\operatorname{div}  \;(\mathbf{\text{F}}\;\times \;\mathbf{\text{G}})=2z+3x$

**31.** Find $\operatorname{div}  \;\mathbf{\text{F}},$ given that $\mathbf{\text{F}}=\nabla f,$ where $f(x,y,z)=x{y}^{3}{z}^{2}.$

**32.** Find the divergence of **F** for vector field $\mathbf{\text{F}}(x,y,z)=({y}^{2}+{z}^{2})(x+y)\mathbf{\text{i}}+({z}^{2}+{x}^{2})(y+z)\mathbf{\text{j}}+({x}^{2}+{y}^{2})(z+x)\mathbf{\text{k}}.$

**Solution.** $\operatorname{div}  \;\mathbf{\text{F}}=2({x}^{2} + {y}^{2} + {z}^{2})$

**33.** Find the divergence of **F** for vector field $\mathbf{\text{F}}(x,y,z)={f}_{1}(y,z)\mathbf{\text{i}}+{f}_{2}(x,z)\mathbf{\text{j}}+{f}_{3}(x,y)\mathbf{\text{k}}.$

For the following exercises, use $r=||\mathbf{\text{r}}||$ and $\text{r}=\left\langle x,y,z \right\rangle.$

**34.** Find $\operatorname{curl}  \;\mathbf{\text{r}}.$

**Solution.** $\operatorname{curl}  \;\mathbf{\text{r}}=0$

**35.** Find $\operatorname{curl}  \;\frac{\mathbf{\text{r}}}{r}.$

**36.** Find $\operatorname{curl}  \;\frac{\mathbf{\text{r}}}{{r}^{3}}.$

**Solution.** $\operatorname{curl}  \;\frac{\mathbf{\text{r}}}{{r}^{3}}=0$

**37.** Let $\mathbf{\text{F}}(x,y)=\frac{-y\mathbf{\text{i}}+x\mathbf{\text{j}}}{{x}^{2}+{y}^{2}},$ where **F** is defined on $\{(x,y)\in {ℝ}^{2}|(x,y)\ne (0,0)\}.$ Find $\operatorname{curl}  \;\mathbf{\text{F}}.$

For the following exercises, use a computer algebra system to find the curl of the given vector fields.

**38.** **[T]** $\mathbf{\text{F}}(x,y,z)=\arctan  (\frac{x}{y})\mathbf{\text{i}}+\ln  \sqrt{{x}^{2}+{y}^{2}}\mathbf{\text{j}}+\mathbf{\text{k}}$

**Solution.** $\operatorname{curl}  \;\mathbf{\text{F}}=\frac{2x}{{x}^{2}+{y}^{2}}\mathbf{\text{k}}$

**39.** **[T]** $\mathbf{\text{F}}(x,y,z)=\sin  (x-y)\mathbf{\text{i}}+\sin  (y-z)\mathbf{\text{j}}+\sin  (z-x)\mathbf{\text{k}}$

For the following exercises, find the divergence of **F** at the given point.

**40.** $\mathbf{\text{F}}(x,y,z)=\mathbf{\text{i}}+\mathbf{\text{j}}+\mathbf{\text{k}}$ at $(2,-1,3)$

**Solution.** $\operatorname{div}  \;\mathbf{\text{F}}=0$

**41.** $\mathbf{\text{F}}(x,y,z)=xyz\mathbf{\text{i}}+y\mathbf{\text{j}}+x\mathbf{\text{k}}$ at $(1,2,3)$

**42.** $\mathbf{\text{F}}(x,y,z)={e}^{-xy}\mathbf{\text{i}}+{e}^{xz}\mathbf{\text{j}}+{e}^{yz}\mathbf{\text{k}}$ at $(3,2,0)$

**Solution.** $\operatorname{div}  \;\mathbf{\text{F}}=2-2{e}^{-6}$

**43.** $\mathbf{\text{F}}(x,y,z)=xyz\mathbf{\text{i}}+y\mathbf{\text{j}}+z\mathbf{\text{k}}$ at (1, 2, 1)

**44.** $\mathbf{\text{F}}(x,y,z)={e}^{x}\sin  \;y\mathbf{\text{i}}-{e}^{x}\cos  \;y\mathbf{\text{j}}$ at (0, 0, 3)

**Solution.** $\operatorname{div}  \;\mathbf{\text{F}}=0$

For the following exercises, find the curl of **F** at the given point.

**45.** $\mathbf{\text{F}}(x,y,z)=\mathbf{\text{i}}+\mathbf{\text{j}}+\mathbf{\text{k}}$ at $(2,-1,3)$

**46.** $\mathbf{\text{F}}(x,y,z)=xyz\mathbf{\text{i}}+y\mathbf{\text{j}}+x\mathbf{\text{k}}$ at $(1,2,3)$

**Solution.** $\operatorname{curl}  \;\mathbf{\text{F}}=\mathbf{\text{j}}-3\mathbf{\text{k}}$

**47.** $\mathbf{\text{F}}(x,y,z)={e}^{-xy}\mathbf{\text{i}}+{e}^{xz}\mathbf{\text{j}}+{e}^{yz}\mathbf{\text{k}}$ at (3, 2, 0)

**48.** $\mathbf{\text{F}}(x,y,z)=xyz\mathbf{\text{i}}+y\mathbf{\text{j}}+z\mathbf{\text{k}}$ at (1, 2, 1)

**Solution.** $\operatorname{curl}  \;\mathbf{\text{F}}=2\mathbf{\text{j}}-\mathbf{\text{k}}$

**49.** $\mathbf{\text{F}}(x,y,z)={e}^{x}\sin  \;y\mathbf{\text{i}}-{e}^{x}\cos  \;y\mathbf{\text{j}}$ at (0, 0, 3)

**50.** Let $\mathbf{\text{F}}(x,y,z)=(3{x}^{2}y+az)\mathbf{\text{i}}+{x}^{3}\mathbf{\text{j}}+(3x+3{z}^{2})\mathbf{\text{k}}.$ For what value of *a* is **F** conservative?

**Solution.** $a=3$

**51.** Given vector field $\text{F}(x,y)=\frac{1}{{x}^{2}+{y}^{2}}\left\langle -y,x \right\rangle$ on domain $D={\mathrm{ℝ}}^{2}-\{(0,0)\}=\{(x,y)\in {ℝ}^{2}|(x,y)\ne (0,0)\},$ is **F** conservative?

**52.** Given vector field $\text{F}(x,y)=\frac{1}{{x}^{2}+{y}^{2}}\left\langle x,y \right\rangle$ on domain $D={\mathrm{ℝ}}^{2}-\{(0,0)\}=\{(x,y)\in {ℝ}^{2}|(x,y)\ne (0,0)\},$ is **F** conservative?

**Solution.** **F** is conservative.

**53.** Find the work done by force field $\mathbf{\text{F}}(x,y)={e}^{-y}\mathbf{\text{i}}-x{e}^{-y}\mathbf{\text{j}}$ in moving an object from *P*(0, 1) to *Q*(2, 0). Is the force field conservative?

**54.** Compute the divergence of $\mathbf{\text{F}}=(\sinh  \;x)\mathbf{\text{i}}+(\cosh  \;y)\mathbf{\text{j}}-xyz\mathbf{\text{k}}.$

**Solution.** $\operatorname{div}  \;\mathbf{\text{F}}=\cosh  \;x+\sinh  \;y-xy$

**55.** Compute the curl of $\mathbf{\text{F}}=(\sinh  \;x)\mathbf{\text{i}}+(\cosh  \;y)\mathbf{\text{j}}-xyz\mathbf{\text{k}}.$

For the following exercises, consider a rigid body that is rotating about the *x*-axis counterclockwise with constant angular velocity $omega=\langle a,b,c\rangle .$ If *P* is a point in the body located at $\mathbf{\text{r}}=x\mathbf{\text{i}}+y\mathbf{\text{j}}+z\mathbf{\text{k}}\text{,}$ the velocity at *P* is given by vector field $\mathbf{\text{F}}=omega\;\times \;\mathbf{\text{r}}.$

![A three dimensional diagram of an object rotating about the x axis in a counterclockwise manner with constant angular velocity w = <a,b,c>. The object is roughly a sphere with pointed ends on the x axis, which cuts it in half. An arrow r is drawn from (0,0,0) to P(x,y,z) and down from P(x,y,z) to the x axis.](images/CNX_Calc_Figure_16_05_201.jpg)

**56.** Express **F** in terms of **i**, **j**, and **k** vectors.

**Solution.** $(bz-cy)\mathbf{\text{i}}+(cx-az)\mathbf{\text{j}}+(ay-bx)\mathbf{\text{k}}$

**57.** Find $\text{the div of}\;\mathbf{\text{F}}.$

**58.** Find $\text{the curl of}\;\mathbf{\text{F}}$

**Solution.** $\operatorname{curl}  \;\mathbf{\text{F}}=2omega$

In the following exercises, suppose that $\nabla \cdot  \mathbf{\text{F}}=0$ and $\nabla \cdot  \mathbf{\text{G}}=0.$

**59.** Does $\mathbf{\text{F}}+\mathbf{\text{G}}$ necessarily have zero divergence?

**60.** Does $\mathbf{\text{F}}\;\times \;\mathbf{\text{G}}$ necessarily have zero divergence?

**Solution.** $\mathbf{\text{F}}\;\times \;\mathbf{\text{G}}$ does not have zero divergence.

In the following exercises, suppose a solid object in ${ℝ}^{3}$ has a temperature distribution given by $T\left( x,y,z \right)=100{e}^{-{x}^{2}+{y}^{2}+{z}^{2}}$. The heat flow vector field in the object is $\mathbf{\text{F}}=-k\nabla T,$ where $k>0$ is a property of the material. The heat flow vector points in the direction opposite to that of the gradient, which is the direction of greatest temperature decrease. The divergence of the heat flow vector is $\nabla \cdot  \mathbf{\text{F}}=-k\nabla \cdot  \nabla T=-k{\nabla }^{2}T.$

**61.** Compute the heat flow vector field.

**62.** Compute the divergence.

**Solution.** $\nabla \cdot  \mathbf{\text{F}}=-200k[1+2({x}^{2}+{y}^{2}+{z}^{2})]{e}^{-{x}^{2}+{y}^{2}+{z}^{2}}$

**63.** **[T]** Consider rotational velocity field $\mathbf{\text{v}}=\langle 0,10z,-10y\rangle .$ If a paddlewheel is placed in plane $x+y+z=1$ with its axis normal to this plane, using a computer algebra system, calculate how fast the paddlewheel spins in revolutions per unit of time.

![A three dimensional diagram of a rotational velocity field. The arrows are showing a rotation in a clockwise manner. A paddlewheel is shown in plan x + y + z = 1 with n extended out perpendicular to the plane.](images/CNX_Calc_Figure_16_05_202.jpg)

### Key Terms

- **curl** — the curl of vector field $\mathbf{\text{F}}=\langle P,Q,R\rangle ,$ denoted $\nabla \;\times \;\mathbf{\text{F}},$ is the “determinant” of the matrix $|\begin{matrix}\mathbf{\text{i}} & \mathbf{\text{j}} & \mathbf{\text{k}}\\\frac{\partial }{\partial x} & \frac{\partial }{\partial y} & \frac{\partial }{\partial z}\\P & Q & R\end{matrix}|$ and is given by the expression $({R}_{y}-{Q}_{z})\mathbf{\text{i}}+({P}_{z}-{R}_{x})\mathbf{\text{j}}+({Q}_{x}-{P}_{y})\mathbf{\text{k}};$ it measures the tendency of particles at a point to rotate about the axis that points in the direction of the curl at the point
- **divergence** — the divergence of a vector field $\mathbf{\text{F}}=\langle P,Q,R\rangle ,$ denoted $\nabla \;\cdot \;\mathbf{\text{F}},$ is ${P}_{x}+{Q}_{y}+{R}_{z};$ it measures the “outflowing-ness” of a vector field


## 6.6. Surface Integrals


**Learning Objectives.**

- Find the parametric representations of a cylinder, a cone, and a sphere.
- Describe the surface integral of a scalar-valued function over a parametric surface.
- Use a surface integral to calculate the area of a given surface.
- Explain the meaning of an oriented surface, giving an example.
- Describe the surface integral of a vector field.
- Use surface integrals to solve applied problems.

We have seen that a line integral is an integral over a path in a plane or in space. However, if we wish to integrate over a surface (a two-dimensional object) rather than a path (a one-dimensional object) in space, then we need a new kind of integral that can handle integration over objects in higher dimensions. We can extend the concept of a line integral to a surface integral to allow us to perform this integration.

Surface integrals are important for the same reasons that line integrals are important. They have many applications to physics and engineering, and they allow us to develop higher dimensional versions of the Fundamental Theorem of Calculus. In particular, surface integrals allow us to generalize Green’s theorem to higher dimensions, and they appear in some important theorems we discuss in later sections.

### Parametric Surfaces

A surface integral is similar to a line integral, except the integration is done over a surface rather than a path. In this sense, surface integrals expand on our study of line integrals. Just as with line integrals, there are two kinds of surface integrals: a surface integral of a scalar-valued function and a surface integral of a vector field.

However, before we can integrate over a surface, we need to consider the surface itself. Recall that to calculate a scalar or vector line integral over curve *C*, we first need to parameterize *C*. In a similar way, to calculate a surface integral over surface *S*, we need to parameterize *S*. That is, we need a working concept of a *parameterized surface* (or a *parametric surface*), in the same way that we already have a concept of a parameterized curve.

A parameterized surface is given by a description of the form

$$\mathbf{\text{r}}(u,v)=\langle x(u,v),y(u,v),z(u,v)\rangle .$$

Notice that this parameterization involves two parameters, *u* and *v*, because a surface is two-dimensional, and therefore two variables are needed to trace out the surface. The parameters *u* and *v* vary over a region called the parameter domain, or *parameter space*—the set of points in the *uv*-plane that can be substituted into **r**. Each choice of *u* and *v* in the parameter domain gives a point on the surface, just as each choice of a parameter *t* gives a point on a parameterized curve. The entire surface is created by making all possible choices of *u* and *v* over the parameter domain.

> **Definition.** Given a parameterization of surface $\mathbf{\text{r}}(u,v)=\langle x(u,v),y(u,v),z(u,v)\rangle ,$ the *parameter domain* of the parameterization is the set of points in the *uv*-plane that can be substituted into **r**.

**Example 6.58.** *Parameterizing a Cylinder.* Describe surface *S* parameterized by

$$\mathbf{\text{r}}(u,v)=\langle \cos  \;u,\sin  \;u,v\rangle ,-\infty <u<\infty ,-\infty <v<\infty .$$

**Solution.** To get an idea of the shape of the surface, we first plot some points. Since the parameter domain is all of ${ℝ}^{2},$ we can choose any value for *u* and *v* and plot the corresponding point. If $u=v=0,$ then $\mathbf{\text{r}}(0,0)=\langle 1,0,0\rangle ,$ so point (1, 0, 0) is on *S*. Similarly, points $\mathbf{\text{r}}(pi,2)=(-1,0,2)$ and $\mathbf{\text{r}}(\frac{pi}{2},4)=(0,1,4)$ are on *S*.

Although plotting points may give us an idea of the shape of the surface, we usually need quite a few points to see the shape. Since it is time-consuming to plot dozens or hundreds of points, we use another strategy. To visualize *S*, we visualize two families of curves that lie on *S.* In the first family of curves we hold *u* constant; in the second family of curves we hold *v* constant. This allows us to build a “skeleton” of the surface, thereby getting an idea of its shape.

First, suppose that *u* is a constant *K*. Then the curve traced out by the parameterization is $\langle \cos  \;K,\sin  \;K,v\rangle ,$ which gives a vertical line that goes through point $(\cos  \;K,\sin  \;K,v)$ in the *xy*-plane.

Now suppose that *v* is a constant *K.* Then the curve traced out by the parameterization is $\langle \cos  \;u,\sin  \;u,K\rangle ,$ which gives a circle in plane $z=K$ with radius 1 and center (0, 0, *K*).

If *u* is held constant, then we get vertical lines; if *v* is held constant, then we get circles of radius 1 centered around the vertical line that goes through the origin. Therefore the surface traced out by the parameterization is cylinder ${x}^{2}+{y}^{2}=1$ (Figure 6.56).

![(a) Lines $\langle \cos  \;K,\sin  \;K,v\rangle$ for $K=0,\frac{pi}{2},pi,\;\text{and}\;\frac{3pi}{2}.$ (b) Circles $\langle \cos  \;u,\sin  \;u,K\rangle$ for $K=-2,-1,1,\;\text{and}\;2.$ (c) The lines and circles together. As *u* and *v* vary, they describe a cylinder.](images/CNX_Calc_Figure_16_06_001.jpg)

Notice that if $x=\cos  \;u$ and $y=\sin  \;u,$ then ${x}^{2}+{y}^{2}=1,$ so points from *S* do indeed lie on the cylinder. Conversely, each point on the cylinder is contained in some circle $\langle \cos  \;u,\sin  \;u,k\rangle$ for some *k*, and therefore each point on the cylinder is contained in the parameterized surface (Figure 6.57).

![Cylinder ${x}^{2}+{y}^{2}={r}^{2}$ has parameterization $\mathbf{\text{r}}(u,v)=\langle r\;\cos  \;u,r\;\sin  \;u,v\rangle ,$ $0\le u\le 2pi,-\infty <v<\infty .$](images/CNX_Calc_Figure_16_06_002.jpg)

**Analysis.** Notice that if we change the parameter domain, we could get a different surface. For example, if we restricted the domain to $0\le u\le pi,0<v<6,$ then the surface would be a half-cylinder of height 6.

**Checkpoint 6.47.** Describe the surface with parameterization $\mathbf{\text{r}}(u,v)=\langle 2\;\cos  \;u,2\;\sin  \;u,v\rangle ,0\le u<2pi,-\infty <v<\infty .$

**Solution.** Cylinder ${x}^{2}+{y}^{2}=4$

**Hint.** Hold *u* and *v* constant, and see what kind of curves result.

It follows from Example 6.58 that we can parameterize all cylinders of the form ${x}^{2}+{y}^{2}={R}^{2}.$ If *S* is a cylinder given by equation ${x}^{2}+{y}^{2}={R}^{2},$ then a parameterization of *S* is

$$\mathbf{\text{r}}(u,v)=\langle R\;\cos  \;u,R\;\sin  \;u,v\rangle ,0\le u<2pi,-\infty <v<\infty .$$

We can also find different types of surfaces given their parameterization, or we can find a parameterization when we are given a surface.

**Example 6.59.** *Describing a Surface.* Describe surface *S* parameterized by

$$\mathbf{\text{r}}(u,v)=\langle u\;\cos  \;v,u\;\sin  \;v,{u}^{2}\rangle ,0\le u<\infty ,0\le v<2pi.$$

**Solution.** Notice that if *u* is held constant, then the resulting curve is a circle of radius *u* in plane $z={u}^{2}.$ Therefore, as *u* increases, the radius of the resulting circle increases. If *v* is held constant, then the resulting curve is a vertical parabola. Therefore, we expect the surface to be an elliptic paraboloid. To confirm this, notice that

$$\begin{matrix}{x}^{2}+{y}^{2} & ={(u\;\cos  \;v)}^{2}+{(u\;\sin  \;v)}^{2}\\ & ={u}^{2}{\cos  }^{2}v+{u}^{2}{\sin  }^{2}v\\ & ={u}^{2}\\ & =z.\end{matrix}$$

Therefore, the surface is elliptic paraboloid ${x}^{2}+{y}^{2}=z$ (Figure 6.58).

![(a) Circles arise from holding *u* constant; the vertical parabolas arise from holding *v* constant. (b) An elliptic paraboloid results from all choices of *u* and *v* in the parameter domain.](images/CNX_Calc_Figure_16_06_003.jpg)

**Checkpoint 6.48.** Describe the surface parameterized by $\mathbf{\text{r}}(u,v)=\langle u\;\cos  \;v,u\;\sin  \;v,u\rangle ,-\infty <u<\infty ,0\le v<2pi.$

**Solution.** Cone ${x}^{2}+{y}^{2}={z}^{2}$

**Hint.** Hold *u* constant and see what kind of curves result. Imagine what happens as *u* increases or decreases.

**Example 6.60.** *Finding a Parameterization.* Give a parameterization of the cone ${x}^{2}+{y}^{2}={z}^{2}$ lying on or above the plane $z=-2.$

**Solution.** The horizontal cross-section of the cone at height $z=u$ is circle ${x}^{2}+{y}^{2}={u}^{2}.$ Therefore, a point on the cone at height *u* has coordinates $(u\;\cos  \;v,u\;\sin  \;v,u)$ for angle *v*. Hence, a parameterization of the cone is $\mathbf{\text{r}}(u,v)=\langle u\;\cos  \;v,u\;\sin  \;v,u\rangle .$ Since we are not interested in the entire cone, only the portion on or above plane $z=-2,$ the parameter domain is given by $-2\le u<\infty ,0\le v<2pi$ (Figure 6.59).

![Cone ${x}^{2}+{y}^{2}={z}^{2}$ has parameterization  $r(u,v)=\langle u\;\cos  \;v,u\;\sin  \;v,u\rangle ,-\infty <u<\infty ,0\le v\le 2pi.$](images/CNX_Calc_Figure_16_06_004.jpg)

**Checkpoint 6.49.** Give a parameterization for the portion of cone ${x}^{2}+{y}^{2}={z}^{2}$ lying in the first octant.

**Solution.** $\mathbf{\text{r}}(u,v)=\langle u\;\cos  \;v,u\;\sin  \;v,u\rangle ,$ $0<u<\infty ,0\le v<\frac{pi}{2}$

**Hint.** Consider the parameter domain for this surface.

We have discussed parameterizations of various surfaces, but two important types of surfaces need a separate discussion: spheres and graphs of two-variable functions. To parameterize a sphere, it is easiest to use spherical coordinates. The sphere of radius $rho$ centered at the origin is given by the parameterization

$$\mathbf{\text{r}}(varphi,theta)=\langle rho\;\cos  \;theta\;\sin  \;varphi,rho\;\sin  \;theta\;\sin  \;varphi,rho\;\cos  \;varphi\rangle ,0\le theta\le 2pi,0\le varphi\le pi.$$

The idea of this parameterization is that as $varphi$ sweeps downward from the positive *z*-axis, a circle of radius $rho\;\sin  \;varphi$ is traced out by letting $theta$ run from 0 to $2pi.$ To see this, let $varphi$ be fixed. Then

$$\begin{matrix}{x}^{2}+{y}^{2} & ={(rho\;\cos  \;theta\;\sin  \;varphi)}^{2}+{(rho\;\sin  \;theta\;\sin  \;varphi)}^{2}\\ & ={rho}^{2}{\sin  }^{2}varphi({\cos  }^{2}theta+{\sin  }^{2}theta)\\ & ={rho}^{2}{\sin  }^{2}varphi\\ & ={(rho\;\sin  \;varphi)}^{2}.\end{matrix}$$

This results in the desired circle (Figure 6.60).

![The sphere of radius $rho$ has parameterization $\mathbf{\text{r}}(varphi,theta)=\langle rho\;\cos  \;theta\;\sin  \;varphi,rho\;\sin  \;theta\;\sin  \;varphi,rho\;\cos  \;varphi\rangle ,$ $0\le theta\le 2pi,0\le varphi\le pi.$](images/CNX_Calc_Figure_16_06_005.jpg)

Finally, to parameterize the graph of a two-variable function, we first let $z=f(x,y)$ be a function of two variables. The simplest parameterization of the graph of $f$ is $\mathbf{\text{r}}(x,y)=\langle x,y,f(x,y)\rangle ,$ where *x* and *y* vary over the domain of $f$ (Figure 6.61). For example, the graph of $f(x,y)={x}^{2}y$ can be parameterized by $\mathbf{\text{r}}(x,y)=\langle x,y,{x}^{2}y\rangle ,$ where the parameters *x* and *y* vary over the domain of $f.$ If we only care about a piece of the graph of $f$—say, the piece of the graph over rectangle $[1,3]\;\times \;[2,5]$—then we can restrict the parameter domain to give this piece of the surface:

$$\mathbf{\text{r}}(x,y)=\langle x,y,{x}^{2}y\rangle ,1\le x\le 3,2\le y\le 5.$$

Similarly, if *S* is a surface given by equation $x=g(y,z)$ or equation $y=h(x,z),$ then a parameterization of *S* is

$\mathbf{\text{r}}(y,z)=\langle g(y,z),y,z\rangle$ or $\mathbf{\text{r}}(x,z)=\langle x,h(x,z),z\rangle ,$ respectively. For example, the graph of paraboloid $2y={x}^{2}+{z}^{2}$ can be parameterized by $\mathbf{\text{r}}(x,z)=\langle x,\frac{{x}^{2}+{z}^{2}}{2},z\rangle ,0\le x<\infty ,0\le z<\infty .$ Notice that we do not need to vary over the entire domain of *y* because *x* and *z* are squared.

![The simplest parameterization of the graph of a function is $\mathbf{\text{r}}(x,y)=\langle x,y,f(x,y)\rangle .$](images/CNX_Calc_Figure_16_06_006.jpg)

Let’s now generalize the notions of smoothness and regularity to a parametric surface. Recall that curve parameterization $\mathbf{\text{r}}(t),a\le t\le b$ is regular if $\mathbf{\text{r}}\prime (t)\ne 0$ for all *t* in $[a,b].$ For a curve, this condition ensures that the image of **r** really is a curve, and not just a point. For example, consider curve parameterization $\mathbf{\text{r}}(t)=\langle 1,2\rangle ,0\le t\le 5.$ The image of this parameterization is simply point $(1,2),$ which is not a curve. Notice also that $\mathbf{\text{r}}\prime (t)=0.$ The fact that the derivative is the zero vector indicates we are not actually looking at a curve.

Analogously, we would like a notion of regularity for surfaces so that a surface parameterization really does trace out a surface. To motivate the definition of regularity of a surface parameterization, consider parameterization

$$\mathbf{\text{r}}(u,v)=\langle 0,\cos  \;v,1\rangle ,0\le u\le 1,0\le v\le pi.$$

Although this parameterization appears to be the parameterization of a surface, notice that the image is actually a line (Figure 6.62). How could we avoid parameterizations such as this? Parameterizations that do not give an actual surface? Notice that ${\mathbf{\text{r}}}_{u}=\langle 0,0,0\rangle$ and ${\mathbf{\text{r}}}_{v}=\langle 0,-\sin  \;v,0\rangle ,$ and the corresponding cross product is zero. The analog of the condition $\mathbf{\text{r}}\prime (t)=0$ is that ${\mathbf{\text{r}}}_{u}\;\times \;{\mathbf{\text{r}}}_{v}$ is not zero for any point $(u,v)$ in the parameter domain, which is a regular parameterization.

![The image of parameterization $\mathbf{\text{r}}(u,v)=\langle 0,\cos  \;v,1\rangle ,0\le u\le 1,0\le v\le pi$ is a line.](images/CNX_Calc_Figure_16_06_007.jpg)

> **Definition.** A surface parameterization $\mathbf{\text{r}}(u,v)$ is a *regular parameterization* if the partial derivatives ${\mathbf{\text{r}}}_{u}$ and ${\mathbf{\text{r}}}_{v}$ exist and satisfy ${\mathbf{\text{r}}}_{u}(u,v)\;\times \;{\mathbf{\text{r}}}_{v}(u,v)\ne 0$ at every point $(u,v)$ in the parameter domain.

If parameterization **r** is regular, then the image of **r** is a two-dimensional object, as a surface should be. Throughout this chapter, parameterizations $\mathbf{\text{r}}(u,v)=\langle x(u,v),y(u,v),z(u,v)\rangle$ are assumed to be regular.

Recall that curve parameterization $\mathbf{\text{r}}(t),a\le t\le b$ is smooth if $\mathbf{\text{r}}\prime (t)$ is continuous and $\mathbf{\text{r}}\prime (t)\ne 0$ for all *t* in $[a,b].$ Informally, a curve parameterization is smooth if the resulting curve has no sharp corners. The definition of a smooth surface parameterization is similar. Informally, a surface parameterization is *smooth* if the resulting surface has no sharp corners.

> **Definition.** A regular surface parameterization $\mathbf{\text{r}}(u,v)$ is *smooth* if ${\mathbf{\text{r}}}_{u}$ and ${\mathbf{\text{r}}}_{v}$ are continuous throughout the parameter domain.

A surface may also be *piecewise smooth* if it has smooth faces but also has locations where the directional derivatives do not exist.

**Example 6.61.** *Identifying Smooth and Nonsmooth Surfaces.* Which of the figures in Figure 6.63 is smooth?

![(a) This surface is smooth. (b) This surface is piecewise smooth.](images/CNX_Calc_Figure_16_06_008.jpg)

**Solution.** The surface in Figure 6.63(a) can be parameterized by

$$\mathbf{\text{r}}(u,v)=\langle (2+\cos  \;v)\cos  \;u,(2+\cos  \;v)\sin  \;u,\sin  \;v\rangle ,0\le u<2pi,0\le v<2pi$$

(we can use technology to verify). Notice that vectors

$${\mathbf{\text{r}}}_{u}=\langle -(2+\cos  \;v)\sin  \;u,(2+\cos  \;v)\cos  \;u,0\rangle \;\text{and}\;{\mathbf{\text{r}}}_{v}=\langle -\sin  \;v\;\cos  \;u,-\sin  \;v\;\sin  \;u,\cos  \;v\rangle$$

exist for any choice of *u* and *v* in the parameter domain, and

$$\begin{matrix}{\mathbf{\text{r}}}_{u}\;\times \;{\mathbf{\text{r}}}_{v} & =|\begin{matrix}\mathbf{\text{i}} & \mathbf{\text{j}} & \mathbf{\text{k}}\\-(2+\cos  \;v)\sin  \;u & (2+\cos  \;v)\cos  \;u & 0\\-\sin  \;v\;\cos  \;u & -\sin  \;v\;\sin  \;u & \cos  \;v\end{matrix}|\\ & =[(2+\cos  \;v)\cos  \;u\;\cos  \;v]\mathbf{\text{i}}+[(2+\cos  \;v)\sin  \;u\;\cos  \;v]\mathbf{\text{j}}\\ & \;+[(2+\cos  \;v)\sin  \;v\;{\sin  }^{2}u+(2+\cos  \;v)\sin  \;v\;{\cos  }^{2}u]\mathbf{\text{k}}\\ & =[(2+\cos  \;v)\cos  \;u\;\cos  \;v]\mathbf{\text{i}}+[(2+\cos  \;v)\sin  \;u\;\cos  \;v]\mathbf{\text{j}}+[(2+\cos  \;v)\sin  \;v]\mathbf{\text{k}}.\end{matrix}$$

The **k** component of this vector is zero only if $v=0$ or $v=pi.$ If $v=0$ or $v=pi,$ then the only choices for *u* that make the **j** component zero are $u=0$ or $u=pi.$ But, these choices of *u* do not make the **i** component zero. Therefore, ${\mathbf{\text{r}}}_{u}\;\times \;{\mathbf{\text{r}}}_{v}$ is not zero for any choice of *u* and *v* in the parameter domain, and the parameterization is smooth. Notice that the corresponding surface has no sharp corners.

In the pyramid in Figure 6.63(b), the sharpness of the corners ensures that directional derivatives do not exist at those locations. Therefore, the pyramid has no smooth parameterization. However, the pyramid consists of five smooth faces, and thus this surface is piecewise smooth.

**Checkpoint 6.50.** Is the surface parameterization $\mathbf{\text{r}}(u,v)=\langle {u}^{2v},v+1,\sin  \;u\rangle ,0\le u\le 2,0\le v\le 3$ smooth?

**Solution.** Yes

**Hint.** Investigate the cross product ${\mathbf{\text{r}}}_{u}\;\times \;{\mathbf{\text{r}}}_{v}.$

### Surface Area of a Parametric Surface

Our goal is to define a surface integral, and as a first step we have examined how to parameterize a surface. The second step is to define the surface area of a parametric surface. The notation needed to develop this definition is used throughout the rest of this chapter.

Let *S* be a surface with parameterization $\mathbf{\text{r}}(u,v)=\langle x(u,v),y(u,v),z(u,v)\rangle$ over some parameter domain *D*. We assume here and throughout that the surface parameterization $\mathbf{\text{r}}(u,v)=\langle x(u,v),y(u,v),z(u,v)\rangle$ is continuously differentiable—meaning, each component function has continuous partial derivatives. Assume for the sake of simplicity that *D* is a rectangle (although the following material can be extended to handle nonrectangular parameter domains). Divide rectangle *D* into subrectangles ${D}_{ij}$ with horizontal width $\Delta u$ and vertical length $\Delta v.$ Suppose that *i* ranges from 1 to *m* and *j* ranges from 1 to *n* so that *D* is subdivided into *mn* rectangles. This division of *D* into subrectangles gives a corresponding division of surface *S* into pieces ${S}_{ij}.$ Choose point ${P}_{ij}$ in each piece ${S}_{ij}.$ Point ${P}_{ij}$ corresponds to point $({u}_{i},{v}_{j})$ in the parameter domain.

Note that we can form a grid with lines that are parallel to the *u*-axis and the *v*-axis in the *uv*-plane. These grid lines correspond to a set of *grid curves* on surface *S* that is parameterized by $\mathbf{\text{r}}(u,v).$ Without loss of generality, we assume that ${P}_{ij}$ is located at the corner of two grid curves, as in Figure 6.64. If we think of **r** as a mapping from the *uv*-plane to ${ℝ}^{3},$ the grid curves are the image of the grid lines under **r**. To be precise, consider the grid lines that go through point $({u}_{i},{v}_{j}).$ One line is given by $x={u}_{i},y=v;$ the other is given by $x=u,y={v}_{j}.$ In the first grid line, the horizontal component is held constant, yielding a vertical line through $({u}_{i},{v}_{j}).$ In the second grid line, the vertical component is held constant, yielding a horizontal line through $({u}_{i},{v}_{j}).$ The corresponding grid curves are $\mathbf{\text{r}}({u}_{i},v)$ and $\mathbf{\text{r}}(u,{v}_{j}),$ and these curves intersect at point ${P}_{ij}.$

![Grid lines on a parameter domain correspond to grid curves on a surface.](images/CNX_Calc_Figure_16_06_009.jpg)

Now consider the vectors that are tangent to these grid curves. For grid curve $\mathbf{\text{r}}({u}_{i},v),$ the tangent vector at ${P}_{ij}$ is

$${\mathbf{\text{t}}}_{v}({P}_{ij})={\mathbf{\text{r}}}_{v}({u}_{i},{v}_{j})=\langle {x}_{v}({u}_{i},{v}_{j}),{y}_{v}({u}_{i},{v}_{j}),{z}_{v}({u}_{i},{v}_{j})\rangle .$$

For grid curve $\mathbf{\text{r}}(u,{v}_{j}),$ the tangent vector at ${P}_{ij}$ is

$${\mathbf{\text{t}}}_{u}({P}_{ij})={\mathbf{\text{r}}}_{u}({u}_{i},{v}_{j})=\langle {x}_{u}({u}_{i},{v}_{j}),{y}_{u}({u}_{i},{v}_{j}),{z}_{u}({u}_{i},{v}_{j})\rangle .$$

If vector $\mathbf{\text{N}}={\mathbf{\text{t}}}_{u}({P}_{ij})\;\times \;{\mathbf{\text{t}}}_{v}({P}_{ij})$ exists and is not zero, then the tangent plane at ${P}_{ij}$ exists (Figure 6.65). If piece ${S}_{ij}$ is small enough, then the tangent plane at point ${P}_{ij}$ is a good approximation of piece ${S}_{ij}.$

![If the cross product of vectors ${\mathbf{\text{t}}}_{u}$ and ${\mathbf{\text{t}}}_{v}$ exists, then there is a tangent plane.](images/CNX_Calc_Figure_16_06_010.jpg)

The tangent plane at ${P}_{ij}$ contains vectors ${\mathbf{\text{t}}}_{u}({P}_{ij})$ and ${\mathbf{\text{t}}}_{v}({P}_{ij}),$ and therefore the parallelogram spanned by ${\mathbf{\text{t}}}_{u}({P}_{ij})$ and ${\mathbf{\text{t}}}_{v}({P}_{ij})$ is in the tangent plane. Since the original rectangle in the *uv*-plane corresponding to ${S}_{ij}$ has width $\Delta u$ and length $\Delta v,$ the parallelogram that we use to approximate ${S}_{ij}$ is the parallelogram spanned by $\Delta u{\mathbf{\text{t}}}_{u}({P}_{ij})$ and $\Delta v{\mathbf{\text{t}}}_{v}({P}_{ij}).$ In other words, we scale the tangent vectors by the constants $\Delta u$ and $\Delta v$ to match the scale of the original division of rectangles in the parameter domain. Therefore, the area of the parallelogram used to approximate the area of ${S}_{ij}$ is

$$\Delta {S}_{ij}\approx \| (\Delta u{\mathbf{\text{t}}}_{u}({P}_{ij}))\;\times \;(\Delta v{\mathbf{\text{t}}}_{v}({P}_{ij}))\| =\| {\mathbf{\text{t}}}_{u}({P}_{ij})\;\times \;{\mathbf{\text{t}}}_{v}({P}_{ij})\| \Delta u\Delta v.$$

Varying point ${P}_{ij}$ over all pieces ${S}_{ij}$ and the previous approximation leads to the following definition of surface area of a parametric surface (Figure 6.66).

![The parallelogram spanned by ${\mathbf{\text{t}}}_{u}$ and ${\mathbf{\text{t}}}_{v}$ approximates the piece of surface ${S}_{ij}.$](images/CNX_Calc_Figure_16_06_011.jpg)

> **Definition.** Let $\mathbf{\text{r}}(u,v)=\langle x(u,v),y(u,v),z(u,v)\rangle$ with parameter domain *D* be a smooth parameterization of surface *S*. Furthermore, assume that *S* is traced out only once as $(u,v)$ varies over *D*. The *surface area* of *S* is
> $${\iint }_{D}\| {\mathbf{\text{t}}}_{u}\;\times \;{\mathbf{\text{t}}}_{v}\| dA,$$
> where ${\mathbf{\text{t}}}_{u}=\langle \frac{\partial x}{\partial u},\frac{\partial y}{\partial u},\frac{\partial z}{\partial u}\rangle$ and ${\mathbf{\text{t}}}_{v}=\langle \frac{\partial x}{\partial v},\frac{\partial y}{\partial v},\frac{\partial z}{\partial v}\rangle$ and all partial derivatives are continuous.

**Example 6.62.** *Calculating Surface Area.* Calculate the lateral surface area (the area of the “side,” not including the base) of the right circular cone with height *h* and radius *r*.

**Solution.** Before calculating the surface area of this cone using Section 6.6, we need a parameterization. We assume this cone is in ${ℝ}^{3}$ with its vertex at the origin (Figure 6.67). To obtain a parameterization, let $alpha$ be the angle that is swept out by starting at the positive *z*-axis and ending at the cone, and let $k=\tan  \;alpha.$ For a height value *v* with $0\le v\le h,$ the radius of the circle formed by intersecting the cone with plane $z=v$ is $kv.$ Therefore, a parameterization of this cone is

$$\mathbf{\text{s}}(u,v)=\langle kv\;\cos  \;u,kv\;\sin  \;u,v\rangle ,0\le u<2pi,0\le v\le h.$$

The idea behind this parameterization is that for a fixed *v* value, the circle swept out by letting *u* vary is the circle at height *v* and radius *kv*. As *v* increases, the parameterization sweeps out a “stack” of circles, resulting in the desired cone.

![The right circular cone with radius *r = kh* and height *h* has parameterization $\mathbf{\text{s}}(u,v)=\langle kv\;\cos  \;u,kv\;\sin  \;u,v\rangle ,0\le u<2pi,0\le v\le h.$](images/CNX_Calc_Figure_16_06_012.jpg)

With a parameterization in hand, we can calculate the surface area of the cone using Section 6.6. The tangent vectors are ${\mathbf{\text{t}}}_{u}=\langle -kv\;\sin  \;u,kv\;\cos  \;u,0\rangle$ and ${\mathbf{\text{t}}}_{v}=\langle k\;\cos  \;u,k\;\sin  \;u,1\rangle .$ Therefore,

$$\begin{matrix}{\mathbf{\text{t}}}_{u}\;\times \;{\mathbf{\text{t}}}_{v} & =|\begin{matrix}\mathbf{\text{i}} & \mathbf{\text{j}} & \mathbf{\text{k}}\\-kv\;\sin  \;u & kv\;\cos  \;u & 0\\k\;\cos  \;u & k\;\sin  \;u & 1\end{matrix}|\\ & =\langle kv\;\cos  \;u,kv\;\sin  \;u,-{k}^{2}v\;{\sin  }^{2}u-{k}^{2}v\;{\cos  }^{2}u\rangle \\ & =\langle kv\;\cos  \;u,kv\;\sin  \;u,-{k}^{2}v\rangle .\end{matrix}$$

The magnitude of this vector is

$$\begin{matrix}\| \langle kv\;\cos  \;u,kv\;\sin  \;u,-{k}^{2}v\rangle \|  & =\sqrt{{k}^{2}{v}^{2}{\cos  }^{2}u+{k}^{2}{v}^{2}{\sin  }^{2}u+{k}^{4}{v}^{2}}\\ & =\sqrt{{k}^{2}{v}^{2}+{k}^{4}{v}^{2}}\\ & =kv\sqrt{1+{k}^{2}}.\end{matrix}$$

By Section 6.6, the surface area of the cone is

$$\begin{matrix}{\iint }_{D}\| {\mathbf{\text{t}}}_{u}\;\times \;{\mathbf{\text{t}}}_{v}\| dA & ={\int }_{0}^{h}{\int }_{0}^{2pi}kv\sqrt{1+{k}^{2}}dudv\\ & =2pik\sqrt{1+{k}^{2}}{\int }_{0}^{h}vdv\\ & =2pik\sqrt{1+{k}^{2}}{[\frac{{v}^{2}}{2}]}_{0}^{h}\\ & =pik{h}^{2}\sqrt{1+{k}^{2}}.\end{matrix}$$

Since $k=\tan  \;alpha=r\text{/}h,$

$$\begin{matrix}pik{h}^{2}\sqrt{1+{k}^{2}} & =pi\frac{r}{h}{h}^{2}\sqrt{1+\frac{{r}^{2}}{{h}^{2}}}\\ & =pirh\sqrt{1+\frac{{r}^{2}}{{h}^{2}}}\\ & =pir\sqrt{{h}^{2}+{h}^{2}(\frac{{r}^{2}}{{h}^{2}})}\\ & =pir\sqrt{{h}^{2}+{r}^{2}}.\end{matrix}$$

Therefore, the lateral surface area of the cone is $pir\sqrt{{h}^{2}+{r}^{2}}.$

**Analysis.** The surface area of a right circular cone with radius *r* and height *h* is usually given as $pi{r}^{2}+pir\sqrt{{h}^{2}+{r}^{2}}.$ The reason for this is that the circular base is included as part of the cone, and therefore the area of the base $pi{r}^{2}$ is added to the lateral surface area $pir\sqrt{{h}^{2}+{r}^{2}}$ that we found.

**Checkpoint 6.51.** Find the surface area of the surface with parameterization $\mathbf{\text{r}}(u,v)=\langle u+v,{u}^{2},2v\rangle ,0\le u\le 3,0\le v\le 2.$

**Solution.** $\approx 43.02$

**Hint.** Use Section 6.6.

**Example 6.63.** *Calculating Surface Area.* Show that the surface area of the sphere ${x}^{2}+{y}^{2}+{z}^{2}={r}^{2}$ is $4pi{r}^{2}.$

**Solution.** The sphere has parameterization

$$\langle r\;\cos  \;theta\;\sin  \;varphi,r\;\sin  \;theta\;\sin  \;varphi,r\;\cos  \;varphi\rangle ,0\le theta<2pi,0\le varphi\le pi.$$

The tangent vectors are

$${\mathbf{\text{t}}}_{theta}=\langle -r\;\sin  \;theta\;\sin  \;varphi,r\;\cos  \;theta\;\sin  \;varphi,0\rangle \;\text{and}\;{\mathbf{\text{t}}}_{varphi}=\langle r\;\cos  \;theta\;\cos  \;varphi,r\;\sin  \;theta\;\cos  \;varphi,-r\;\sin  \;varphi\rangle .$$

Therefore,

$$\begin{matrix}{\mathbf{\text{t}}}_{varphi}\;\times \;{\mathbf{\text{t}}}_{theta} & =\langle {r}^{2}\cos  \;theta\;{\sin  }^{2}varphi,{r}^{2}\sin  \;theta\;{\sin  }^{2}varphi,{r}^{2}{\sin  }^{2}theta\;\sin  \;varphi\;\cos  \;varphi+{r}^{2}{\cos  }^{2}theta\;\sin  \;varphi\;\cos  \;varphi\rangle \\ & =\langle {r}^{2}\cos  \;theta\;{\sin  }^{2}varphi,{r}^{2}\sin  \;theta\;{\sin  }^{2}varphi,{r}^{2}\sin  \;varphi\;\cos  \;varphi\rangle .\end{matrix}$$

Now,

$$\begin{matrix}\| {\mathbf{\text{t}}}_{varphi}\;\times \;{\mathbf{\text{t}}}_{theta}\|  & =\sqrt{{r}^{4}{\sin  }^{4}varphi\;{\cos  }^{2}theta+{r}^{4}{\sin  }^{4}varphi\;{\sin  }^{2}theta+{r}^{4}{\sin  }^{2}varphi\;{\cos  }^{2}varphi}\\ & =\sqrt{{r}^{4}{\sin  }^{4}varphi+{r}^{4}{\sin  }^{2}varphi\;{\cos  }^{2}varphi}\\ & ={r}^{2}\sqrt{{\sin  }^{2}varphi}\\ & ={r}^{2}\;\sin  \;varphi.\end{matrix}$$

Notice that $\sin  \;varphi\ge 0$ on the parameter domain because $0\le varphi<pi,$ and this justifies equation $\sqrt{{\sin  }^{2}varphi}=\sin  \;varphi.$ The surface area of the sphere is

$${\int }_{0}^{2pi}{\int }_{0}^{pi}{r}^{2}\sin  \;varphidvarphidtheta={r}^{2}{\int }_{0}^{2pi}2dtheta=4pi{r}^{2}.$$

We have derived the familiar formula for the surface area of a sphere using surface integrals.

**Checkpoint 6.52.** Show that the surface area of cylinder ${x}^{2}+{y}^{2}={r}^{2},0\le z\le h$ is $2pirh.$ Notice that this cylinder does not include the top and bottom circles.

**Solution.** With the standard parameterization of a cylinder, Section 6.6 shows that the surface area is $2pirh.$

**Hint.** Use the standard parameterization of a cylinder and follow the previous example.

In addition to parameterizing surfaces given by equations or standard geometric shapes such as cones and spheres, we can also parameterize surfaces of revolution. Therefore, we can calculate the surface area of a surface of revolution by using the same techniques. Let $y=f(x)\ge 0$ be a positive single-variable function on the domain $a\le x\le b$ and let *S* be the surface obtained by rotating $f$ about the *x*-axis (Figure 6.68). Let $theta$ be the angle of rotation. Then, *S* can be parameterized with parameters *x* and $theta$ by

$$\mathbf{\text{r}}(x,theta)=\langle x,f(x)\cos  \;theta,f(x)\sin  \;theta\rangle ,a\le x\le b,0\le theta<2pi.$$

![We can parameterize a surface of revolution by $\mathbf{\text{r}}(x,theta)=\langle x,f(x)\cos  \;theta,f(x)\sin  \;theta\rangle ,$ $a\le x\le b,0\le theta<2pi.$](images/CNX_Calc_Figure_16_06_013.jpg)

**Example 6.64.** *Calculating Surface Area.* Find the area of the surface of revolution obtained by rotating $y={x}^{2},0\le x\le b$ about the *x*-axis (Figure 6.69).

![A surface integral can be used to calculate the surface area of this solid of revolution.](images/CNX_Calc_Figure_16_06_014.jpg)

**Solution.** This surface has parameterization

$$\mathbf{\text{r}}(x,theta)=\langle x,{x}^{2}\cos  \;theta,{x}^{2}\sin  \;theta\rangle ,0\le x\le b,0\le theta<2pi.$$

The tangent vectors are ${\mathbf{\text{t}}}_{x}=\langle 1,2x\;\cos  \;theta,2x\;\sin  \;theta\rangle \;\text{and}\;{\mathbf{\text{t}}}_{theta}=\langle 0,-{x}^{2}\sin  \;theta,{x}^{2}\cos  \;theta\rangle .$ Therefore,

$$\begin{matrix}{\mathbf{\text{t}}}_{x}\;\times \;{\mathbf{\text{t}}}_{theta} & =\langle 2{x}^{3}{\cos  }^{2}theta+2{x}^{3}{\sin  }^{2}theta,-{x}^{2}\cos  \;theta,-{x}^{2}\sin  \;theta\rangle \\ & =\langle 2{x}^{3},-{x}^{2}\cos  \;theta,-{x}^{2}\sin  \;theta\rangle \end{matrix}$$

and

$$\begin{matrix}\mathbf{||{\text{t}}_{x}\;\times \;{\text{t}}_{theta}||} & =\sqrt{4{x}^{6}+{x}^{4}{\cos  }^{2}theta+{x}^{4}{\sin  }^{2}theta}\\ & =\sqrt{4{x}^{6}+{x}^{4}}\\ & ={x}^{2}\sqrt{4{x}^{2}+1}.\end{matrix}$$

The area of the surface of revolution is

$$\begin{matrix}{\int }_{0}^{b}{\int }_{0}^{pi}{x}^{2}\sqrt{4{x}^{2}+1}dthetadx & =2pi{\int }_{0}^{b}{x}^{2}\sqrt{4{x}^{2}+1}dx\\ & =2pi{[\frac{1}{64}(2\sqrt{4{x}^{2}+1}(8{x}^{3}+x){-\sinh  }^{-1}(2x))]}_{0}^{b}\\ & =2pi[\frac{1}{64}(2\sqrt{4{b}^{2}+1}(8{b}^{3}+b){-\sinh  }^{-1}(2b))].\end{matrix}$$

**Checkpoint 6.53.** Use Section 6.6 to find the area of the surface of revolution obtained by rotating curve $y=\sin  \;x,0\le x\le pi$ about the *x*-axis.

**Solution.** $2pi(\sqrt{2}+{\sinh  }^{-1}(1))$

**Hint.** Use the parameterization of surfaces of revolution given before Example 6.63.

### Surface Integral of a Scalar-Valued Function

Now that we can parameterize surfaces and we can calculate their surface areas, we are able to define surface integrals. First, let’s look at the surface integral of a scalar-valued function. Informally, the surface integral of a scalar-valued function is an analog of a scalar line integral in one higher dimension. The domain of integration of a scalar line integral is a parameterized curve (a one-dimensional object); the domain of integration of a scalar surface integral is a parameterized surface (a two-dimensional object). Therefore, the definition of a surface integral follows the definition of a line integral quite closely. For scalar line integrals, we chopped the domain curve into tiny pieces, chose a point in each piece, computed the function at that point, and took a limit of the corresponding Riemann sum. For scalar surface integrals, we chop the domain *region* (no longer a curve) into tiny pieces and proceed in the same fashion.

Let *S* be a piecewise smooth surface with parameterization $\mathbf{\text{r}}(u,v)=\langle x(u,v),y(u,v),z(u,v)\rangle$ with parameter domain *D* and let $f(x,y,z)$ be a function with a domain that contains *S.* For now, assume the parameter domain *D* is a rectangle, but we can extend the basic logic of how we proceed to any parameter domain (the choice of a rectangle is simply to make the notation more manageable). Divide rectangle *D* into subrectangles ${D}_{ij}$ with horizontal width $\Delta u$ and vertical length $\Delta v.$ Suppose that *i* ranges from 1 to *m* and *j* ranges from 1 to *n* so that *D* is subdivided into *mn* rectangles. This division of *D* into subrectangles gives a corresponding division of *S* into pieces ${S}_{ij}.$ Choose point ${P}_{ij}$ in each piece ${S}_{ij},$ evaluate ${P}_{ij}$ at $f$, and multiply by area $\Delta {S}_{ij}$ to form the Riemann sum

$$\sum_{i=1}^{m}\sum_{j=1}^{n}f({P}_{ij})\Delta {S}_{ij}.$$

To define a surface integral of a scalar-valued function, we let the areas of the pieces of *S* shrink to zero by taking a limit.

> **Definition.** The *surface integral of a scalar-valued function* of $f$ over a piecewise smooth surface *S* is
> $$\iint_{S}f(x,y,z)dS=\lim_{m,n\to \infty }\sum_{i=1}^{m}\sum_{j=1}^{n}f({P}_{ij})\Delta {S}_{ij}.$$

Again, notice the similarities between this definition and the definition of a scalar line integral. In the definition of a line integral we chop a curve into pieces, evaluate a function at a point in each piece, and let the length of the pieces shrink to zero by taking the limit of the corresponding Riemann sum. In the definition of a surface integral, we chop a surface into pieces, evaluate a function at a point in each piece, and let the area of the pieces shrink to zero by taking the limit of the corresponding Riemann sum. Thus, a surface integral is similar to a line integral but in one higher dimension.

The definition of a scalar line integral can be extended to parameter domains that are not rectangles by using the same logic used earlier. The basic idea is to chop the parameter domain into small pieces, choose a sample point in each piece, and so on. The exact shape of each piece in the sample domain becomes irrelevant as the areas of the pieces shrink to zero.

Scalar surface integrals are difficult to compute from the definition, just as scalar line integrals are. To develop a method that makes surface integrals easier to compute, we approximate surface areas $\Delta {S}_{ij}$ with small pieces of a tangent plane, just as we did in the previous subsection. Recall the definition of vectors ${\mathbf{\text{t}}}_{u}$ and ${\mathbf{\text{t}}}_{v}\text{:}$

$${\mathbf{\text{t}}}_{u}=\langle \frac{\partial x}{\partial u},\frac{\partial y}{\partial u},\frac{\partial z}{\partial u}\rangle \;\text{and}\;{\mathbf{\text{t}}}_{v}=\langle \frac{\partial x}{\partial v},\frac{\partial y}{\partial v},\frac{\partial z}{\partial v}\rangle .$$

From the material we have already studied, we know that

$$\Delta {S}_{ij}\approx \| {\mathbf{\text{t}}}_{u}({P}_{ij})\;\times \;{\mathbf{\text{t}}}_{v}({P}_{ij})\| \Delta u\Delta v.$$

Therefore,

$${\iint }_{S}f(x,y,z)dS\approx \lim_{m,n\to \infty }\sum_{i=1}^{m}\sum_{j=1}^{n}f({P}_{ij})\| {\mathbf{\text{t}}}_{u}({P}_{ij})\;\times \;{\mathbf{\text{t}}}_{v}({P}_{ij})\| \Delta u\Delta v.$$

This approximation becomes arbitrarily close to $\lim_{m,n\to \infty }\sum_{i=1}^{m}\sum_{j=1}^{n}f({P}_{ij})\Delta {S}_{ij}$ as we increase the number of pieces ${S}_{ij}$ by letting *m* and *n* go to infinity. Therefore, we have the following equation to calculate scalar surface integrals:

$${\iint }_{S}f(x,y,z)dS=\iint_{D}f(\mathbf{\text{r}}(u,v))\| {\mathbf{\text{t}}}_{u}\;\times \;{\mathbf{\text{t}}}_{v}\| dA.$$

Section 6.6 allows us to calculate a surface integral by transforming it into a double integral. This equation for surface integrals is analogous to [Section 6.2](chapter_06.md#62-line-integrals) for line integrals:

$${\int }_{C}f(x,y,z)ds={\int }_{a}^{b}f(\mathbf{\text{r}}(t))\| \mathbf{{r}^{\prime }}(t)\| dt.$$

In this case, vector ${\mathbf{\text{t}}}_{u}\;\times \;{\mathbf{\text{t}}}_{v}$ is perpendicular to the surface, whereas vector $\mathbf{{r}^{\prime }}(t)$ is tangent to the curve.

**Example 6.65.** *Calculating a Surface Integral.* Calculate surface integral ${\iint }_{S}5dS,$ where $S$ is the surface with parameterization $\mathbf{\text{r}}(u,v)=\langle u,{u}^{2},v\rangle$ for $0\le u\le 2$ and $0\le v\le u.$

**Solution.** Notice that this parameter domain *D* is a triangle, and therefore the parameter domain is not rectangular. This is not an issue though, because Section 6.6 does not place any restrictions on the shape of the parameter domain.

To use Section 6.6 to calculate the surface integral, we first find vector ${\mathbf{\text{t}}}_{u}$ and ${\mathbf{\text{t}}}_{v}.$ Note that ${\mathbf{\text{t}}}_{u}=\langle 1,2u,0\rangle$ and ${\mathbf{\text{t}}}_{v}=\langle 0,0,1\rangle .$ Therefore,

$${\mathbf{\text{t}}}_{u}\;\times \;{\mathbf{\text{t}}}_{v}=|\begin{matrix}\mathbf{\text{i}} & \mathbf{\text{j}} & \mathbf{\text{k}}\\1 & 2u & 0\\0 & 0 & 1\end{matrix}|=\langle 2u,-1,0\rangle$$

and

$$\| {\mathbf{\text{t}}}_{u}\;\times \;{\mathbf{\text{t}}}_{v}\| =\sqrt{1+4{u}^{2}}.$$

By Section 6.6,

$$\begin{matrix}{\iint }_{S}5dS & =5{\iint }_{D}\sqrt{1+4{u}^{2}}dA\\ & =5{\int }_{0}^{2}{\int }_{0}^{u}\sqrt{1+4{u}^{2}}dvdu=5{\int }_{0}^{2}u\sqrt{1+4{u}^{2}}du\\ & =5{[\frac{{(1+4{u}^{2})}^{3\text{/}2}}{3}]}_{0}^{2}=\frac{5({17}^{3\text{/}2}-1)}{12}\approx 28.79.\end{matrix}$$

**Example 6.66.** *Calculating the Surface Integral of a Cylinder.* Calculate surface integral ${\iint }_{S}(x+{y}^{2})dS,$ where *S* is cylinder ${x}^{2}+{y}^{2}=4,0\le z\le 3$ (Figure 6.70).

![Integrating function $f(x,y,z)=x+{y}^{2}$ over a cylinder.](images/CNX_Calc_Figure_16_06_015.jpg)

**Solution.** To calculate the surface integral, we first need a parameterization of the cylinder. Following Example 6.58, a parameterization is

$$\mathbf{\text{r}}(u,v)=\langle 2\cos  \;u,2\sin  \;u,v\rangle ,0\le u\le 2pi,0\le v\le 3.$$

The tangent vectors are ${\mathbf{\text{t}}}_{u}=\langle -2\sin  \;u,2\cos  \;u,0\rangle$ and ${\mathbf{\text{t}}}_{v}=\langle 0,0,1\rangle .$ Then,

$${\text{t}}_{u}\;\times \;{\text{t}}_{v}=|\begin{matrix}\mathbf{\text{i}} & \mathbf{\text{j}} & \mathbf{\text{k}}\\-2\sin  \;u & 2\cos  \;u & 0\\0 & 0 & 1\end{matrix}|=\langle 2\cos  \;u,2\sin  \;u,0\rangle$$

and $\| {\mathbf{\text{t}}}_{u}\;\times \;{\mathbf{\text{t}}}_{v}\| =\sqrt{{4\cos  }^{2}u+{4\sin  }^{2}u}=2.$ By Section 6.6,

$$\begin{matrix}\;\\\;\\\;\\\;{\iint }_{S}f(x,y,z)dS={\iint }_{D}f(\text{r}(u,v))\| {\text{t}}_{u}\;\times \;{\text{t}}_{v}\| \;dA\\={\int }_{0}^{3}{\int }_{0}^{2pi}(2\cos  \;u+4{\sin  }^{2}u)2dudv\\=2{\int }_{0}^{3}{[2\sin  \;u+2u-\sin (2u)]}_{0}^{2pi}dv=2{\int }_{0}^{3}4pidv=24pi.\end{matrix}$$

**Checkpoint 6.54.** Calculate ${\iint }_{S}({x}^{2}-z)dS,$ where *S* is the surface with parameterization $\mathbf{\text{r}}(u,v)=\langle v,{u}^{2}+{v}^{2},1\rangle ,0\le u\le 2,0\le v\le 3.$

**Solution.** 24

**Hint.** Use Section 6.6.

**Example 6.67.** *Calculating the Surface Integral of a Piece of a Sphere.* Calculate surface integral ${\iint }_{S}f(x,y,z)dS,$ where $f(x,y,z)={z}^{2}$ and *S* is the surface that consists of the piece of sphere ${x}^{2}+{y}^{2}+{z}^{2}=4$ that lies on or above plane $z=1$ and the disk that is enclosed by intersection plane $z=1$ and the given sphere (Figure 6.71).

![Calculating a surface integral over surface *S*.](images/CNX_Calc_Figure_16_06_016.jpg)

**Solution.** Notice that *S* is not smooth but is piecewise smooth; *S* can be written as the union of its base ${S}_{1}$ and its spherical top ${S}_{2},$ and both ${S}_{1}$ and ${S}_{2}$ are smooth. Therefore, to calculate ${\iint }_{S}{z}^{2}dS,$ we write this integral as ${\iint }_{{S}_{1}}{z}^{2}dS+{\iint }_{{S}_{2}}{z}^{2}dS$ and we calculate integrals ${\iint }_{{S}_{1}}{z}^{2}dS$ and ${\iint }_{{S}_{2}}{z}^{2}dS.$

First, we calculate ${\iint }_{{S}_{1}}{z}^{2}dS.$ To calculate this integral we need a parameterization of ${S}_{1}.$ This surface is a disk in plane $z=1$ centered at $(0,0,1).$ To parameterize this disk, we need to know its radius. Since the disk is formed where plane $z=1$ intersects sphere ${x}^{2}+{y}^{2}+{z}^{2}=4,$ we can substitute $z=1$ into equation ${x}^{2}+{y}^{2}+{z}^{2}=4\text{:}$

$${x}^{2}+{y}^{2}+1=4\Rightarrow {x}^{2}+{y}^{2}=3.$$

Therefore, the radius of the disk is $\sqrt{3}$ and a parameterization of ${S}_{1}$ is $\mathbf{\text{r}}(u,v)=\langle u\;\cos  \;v,u\;\sin  \;v,1\rangle ,0\le u\le \sqrt{3},0\le v\le 2pi.$ The tangent vectors are ${\mathbf{\text{t}}}_{u}=\langle \cos  \;v,\sin  \;v,0\rangle$ and ${\mathbf{\text{t}}}_{v}=\langle -u\;\sin  \;v,u\mathrm{co}\mathrm{s}v,0\rangle ,$ and thus

$${\mathbf{\text{t}}}_{u}\;\times \;{\mathbf{\text{t}}}_{v}=|\begin{matrix}\mathbf{\text{i}} & \mathbf{\text{j}} & \mathbf{\text{k}}\\\cos  \;v & \sin  \;v & 0\\-u\;\sin  \;v & u\;\cos  \;v & 0\end{matrix}|=\langle 0,0,u\;{\cos  }^{2}v+u\;{\sin  }^{2}v\rangle =\langle 0,0,u\rangle .$$

The magnitude of this vector is *u*. Therefore,

$$\begin{matrix}{\iint }_{{S}_{1}}{z}^{2}dS & ={\int }_{0}^{\sqrt{3}}{\int }_{0}^{2pi}f(\mathbf{\text{r}}(u,v))\| {\mathbf{\text{t}}}_{u}\;\times \;{\mathbf{\text{t}}}_{v}\| \;dv\;du\\ & ={\int }_{0}^{\sqrt{3}}{\int }_{0}^{2pi}u\;dv\;du\\ & =2pi{\int }_{0}^{\sqrt{3}}udu\\ & =3pi.\end{matrix}$$

Now we calculate ${\iint }_{{S}_{2}}dS.$ To calculate this integral, we need a parameterization of ${S}_{2}.$ The parameterization of full sphere ${x}^{2}+{y}^{2}+{z}^{2}=4$ is

$$\mathbf{\text{r}}(varphi,theta)=\langle 2\;\cos  \;theta\;\sin  \;varphi,2\;\sin  \;theta\;\sin  \;varphi,2\;\cos  \;varphi\rangle ,0\le theta\le 2pi,0\le varphi\le pi.$$

Since we are only taking the piece of the sphere on or above plane $z=1,$ we have to restrict the domain of $varphi.$ To see how far this angle sweeps, notice that the angle can be located in a right triangle, as shown in Figure 6.72 (the $\sqrt{3}$ comes from the fact that the base of *S* is a disk with radius $\sqrt{3}).$ Therefore, the tangent of $varphi$ is $\sqrt{3},$ which implies that $varphi$ is $pi\text{/}3.$ We now have a parameterization of ${S}_{2}\text{:}$

$$\mathbf{\text{r}}(varphi,theta)=\langle 2\;\cos  \;theta\;\sin  \;varphi,2\;\sin  \;theta\;\sin  \;varphi,2\;\cos  \;varphi\rangle ,0\le theta\le 2pi,0\le varphi\le pi\text{/}3.$$

![The maximum value of $varphi$ has a tangent value of $\sqrt{3}.$](images/CNX_Calc_Figure_16_06_017.jpg)

The tangent vectors are

$${\mathbf{\text{t}}}_{varphi}=\langle 2\;\cos  \;theta\;\cos  \;varphi,2\;\sin  \;theta\;\cos  \;varphi,-2\;\sin  \;varphi\rangle \;\text{and}\;{\mathbf{\text{t}}}_{theta}=\langle -2\;\sin  \;theta\;\sin  \;varphi,u\;\cos  \;theta\;\sin  \;varphi,0\rangle ,$$

and thus

$$\begin{matrix}{\mathbf{\text{t}}}_{varphi}\;\times \;{\mathbf{\text{t}}}_{theta} & =|\begin{matrix}\mathbf{\text{i}} & \mathbf{\text{j}} & \mathbf{\text{k}}\\2\;\cos  \;theta\;\cos  \;varphi & 2\;\sin  \;theta\;\cos  \;varphi & -2\;\sin  \;varphi\\-2\;\sin  \;theta\;\sin  \;varphi & 2\;\cos  \;theta\;\sin  \;varphi & 0\end{matrix}|\\ & =\langle 4\;\cos  \;theta\;{\sin  }^{2}varphi,4\;\sin  \;theta\;{\sin  }^{2}varphi,4\;{\cos  }^{2}theta\;\cos  \;varphi\;\sin  \;varphi+4\;{\sin  }^{2}theta\;\cos  \;varphi\;\sin  \;varphi\rangle \\ & =\langle 4\;\cos  \;theta\;{\sin  }^{2}varphi,4\;\sin  \;theta\;{\sin  }^{2}varphi,4\;\cos  \;varphi\;\sin  \;varphi\rangle .\end{matrix}$$

The magnitude of this vector is

$$\begin{matrix}\| {\mathbf{\text{t}}}_{varphi}\;\times \;{\mathbf{\text{t}}}_{theta}\|  & =\sqrt{16\;{\cos  }^{2}theta\;{\sin  }^{4}varphi+16\;{\sin  }^{2}theta\;{\sin  }^{4}varphi+16\;{\cos  }^{2}varphi\;{\sin  }^{2}varphi}\\ & =4\sqrt{{\sin  }^{4}varphi+{\cos  }^{2}varphi\;{\sin  }^{2}varphi}.\end{matrix}$$

Therefore,

$$\begin{matrix}{\iint }_{{S}_{2}}zdS & ={\int }_{0}^{pi\text{/3}}{\int }_{0}^{2pi}f(\text{r}(varphi,theta))\| {\text{t}}_{varphi}\;\times \;{\text{t}}_{theta}\| \;dtheta\;dvarphi\\ & ={\int }_{0}^{pi\text{/3}}{\int }_{0}^{2pi}16\;{\cos  }^{2}varphi\sqrt{{\sin  }^{4}varphi+{\cos  }^{2}varphi\;{\sin  }^{2}varphi}dtheta\;dvarphi\\ & =32pi{\int }_{0}^{pi\text{/3}}{\cos  }^{2}varphi\sqrt{{\sin  }^{4}varphi+{\cos  }^{2}varphi\;{\sin  }^{2}varphi}\;dvarphi\\ & =32pi{\int }_{0}^{pi\text{/3}}{\cos  }^{2}varphi\;\sin  \;varphi\sqrt{{\sin  }^{2}varphi+{\cos  }^{2}varphi}\;dvarphi\\ & =32pi{\int }_{0}^{pi\text{/3}}{\cos  }^{2}varphi\;\sin  \;varphi\;dvarphi\\ & =32pi{[-\frac{{\cos  }^{3}varphi}{3}]}_{0}^{pi\text{/}3}=32pi[\frac{1}{3}-\frac{\sqrt{3}}{8}]=\frac{28pi}{3}.\end{matrix}$$

Since ${\iint }_{S}{z}^{2}dS={\iint }_{{S}_{1}}{z}^{2}dS+{\iint }_{{S}_{2}}{z}^{2}dS=3\mathrm{π}+\frac{28\mathrm{π}}{3}=\frac{37\mathrm{π}}{3}$

**Analysis.** In this example we broke a surface integral over a piecewise surface into the addition of surface integrals over smooth subsurfaces. There were only two smooth subsurfaces in this example, but this technique extends to finitely many smooth subsurfaces.

**Checkpoint 6.55.** Calculate surface integral ${\iint }_{S}(x-y)dS,$ where *S* is cylinder ${x}^{2}+{y}^{2}=1,0\le z\le 2,$ including the circular top and bottom.

**Solution.** 0

**Hint.** Break the integral into three separate surface integrals.

Scalar surface integrals have several real-world applications. Recall that scalar line integrals can be used to compute the mass of a wire given its density function. In a similar fashion, we can use scalar surface integrals to compute the mass of a sheet given its density function. If a thin sheet of metal has the shape of surface *S* and the density of the sheet at point $(x,y,z)$ is $rho(x,y,z),$ then mass *m* of the sheet is $m={\iint }_{S}rho(x,y,z)dS.$

**Example 6.68.** *Calculating the Mass of a Sheet.* A flat sheet of metal has the shape of surface $z=1+x+2y$ that lies above rectangle $0\le x\le 4$ and $0\le y\le 2.$ If the density of the sheet is given by $rho(x,y,z)={x}^{2}yz,$ what is the mass of the sheet?

**Solution.** Let *S* be the surface that describes the sheet. Then, the mass of the sheet is given by $m={\iint }_{S}{x}^{2}yzdS.$ To compute this surface integral, we first need a parameterization of *S*. Since *S* is given by the function $f(x,y)=1+x+2y,$ a parameterization of *S* is $\mathbf{\text{r}}(x,y)=\langle x,y,1+x+2y\rangle ,0\le x\le 4,0\le y\le 2.$

The tangent vectors are ${\mathbf{\text{t}}}_{x}=\langle 1,0,1\rangle$ and ${\mathbf{\text{t}}}_{y}=\langle 1,0,2\rangle .$ Therefore, ${\mathbf{\text{t}}}_{x}\;\times \;{\mathbf{\text{t}}}_{y}=\langle -1,-2,1\rangle$ and $\| {\mathbf{\text{t}}}_{x}\;\times \;{\mathbf{\text{t}}}_{y}\| =\sqrt{6}.$ By [Section 6.2](chapter_06.md#62-line-integrals),

$$\begin{matrix}m & ={\iint }_{S}{x}^{2}y{z}^{}dS\\ & =\sqrt{6}{\int }_{0}^{4}{\int }_{0}^{2}{x}^{2}y(1+x+2y)dydx\\ & =\sqrt{6}{\int }_{0}^{4}\frac{22{x}^{2}}{3}+2{x}^{3}dx\\ & =\frac{2560\sqrt{6}}{9}\\ & \approx 696.74.\end{matrix}$$

**Checkpoint 6.56.** A piece of metal has a shape that is modeled by paraboloid $z={x}^{2}+{y}^{2},0\le z\le 4,$ and the density of the metal is given by $rho(x,y,z)=z+1.$ Find the mass of the piece of metal.

**Solution.** $38.401pi\approx 120.640$

**Hint.** The mass of a sheet is given by $m={\iint }_{S}rho(x,y,z)dS.$ A useful parameterization of a paraboloid was given in a previous example.

### Orientation of a Surface

Recall that when we defined a scalar line integral, we did not need to worry about an orientation of the curve of integration. The same was true for scalar surface integrals: we did not need to worry about an “orientation” of the surface of integration.

On the other hand, when we defined vector line integrals, the curve of integration needed an orientation. That is, we needed the notion of an oriented curve to define a vector line integral without ambiguity. Similarly, when we define a surface integral of a vector field, we need the notion of an oriented surface. An oriented surface is given an “upward” or “downward” orientation or, in the case of surfaces such as a sphere or cylinder, an “outward” or “inward” orientation.

Let *S* be a smooth surface. For any point $(x,y,z)$ on *S,* we can identify two unit normal vectors $\mathbf{\text{N}}$ and $-\mathbf{\text{N}}.$ If it is possible to choose a unit normal vector **N** at every point $(x,y,z)$ on *S* so that **N** varies continuously over *S*, then *S* is “*orientable*.” Such a choice of unit normal vector at each point gives the *orientation of a surface* *S*. If you think of the normal field as describing water flow, then the side of the surface that water flows toward is the “negative” side and the side of the surface at which the water flows away is the “positive” side. Informally, a choice of orientation gives *S* an “outer” side and an “inner” side (or an “upward” side and a “downward” side), just as a choice of orientation of a curve gives the curve “forward” and “backward” directions.

Closed surfaces such as spheres are orientable: if we choose the outward normal vector at each point on the surface of the sphere, then the unit normal vectors vary continuously. This is called the *positive orientation of the closed surface* (Figure 6.73). We also could choose the inward normal vector at each point to give an “inward” orientation, which is the negative orientation of the surface.

![An oriented sphere with positive orientation.](images/CNX_Calc_Figure_16_06_018.jpg)

A portion of the graph of any smooth function $z=f(x,y)$ is also orientable. If we choose the unit normal vector that points “above” the surface at each point, then the unit normal vectors vary continuously over the surface. We could also choose the unit normal vector that points “below” the surface at each point. To get such an orientation, we parameterize the graph of $f$ in the standard way: $\mathbf{\text{r}}(x,y)=\langle x,y,f(x,y)\rangle ,$ where *x* and *y* vary over the domain of $f.$ Then, ${\mathbf{\text{t}}}_{x}=\langle 1,0,{f}_{x}\rangle$ and ${\mathbf{\text{t}}}_{y}=\langle 0,1,{f}_{y}\rangle ,$ and therefore the cross product ${\mathbf{\text{t}}}_{x}\;\times \;{\mathbf{\text{t}}}_{y}$ (which is normal to the surface at any point on the surface) is $\langle -{f}_{x},-{f}_{y},1\rangle .$ Since the *z* component of this vector is one, the corresponding unit normal vector points “upward,” and the upward side of the surface is chosen to be the “positive” side.

Let *S* be a smooth orientable surface with parameterization $\mathbf{\text{r}}(u,v).$ For each point $\mathbf{\text{r}}(a,b)$ on the surface, vectors ${\mathbf{\text{t}}}_{u}$ and ${\mathbf{\text{t}}}_{v}$ lie in the tangent plane at that point. Vector ${\mathbf{\text{t}}}_{u}\;\times \;{\mathbf{\text{t}}}_{v}$ is normal to the tangent plane at $\mathbf{\text{r}}(a,b)$ and is therefore normal to *S* at that point. Therefore, the choice of unit normal vector

$$\mathbf{\text{N}}=\frac{{\mathbf{\text{t}}}_{u}\;\times \;{\mathbf{\text{t}}}_{v}}{\| {\mathbf{\text{t}}}_{u}\;\times \;{\mathbf{\text{t}}}_{v}\| }$$

gives an orientation of surface *S*.

**Example 6.69.** *Choosing an Orientation.* Give an orientation of cylinder ${x}^{2}+{y}^{2}={r}^{2},0\le z\le h.$

**Solution.** This surface has parameterization

$$\mathbf{\text{r}}(u,v)=\langle r\;\cos  \;u,r\;\sin  \;u,v\rangle ,0\le u<2pi,0\le v\le h.$$

The tangent vectors are ${\mathbf{\text{t}}}_{u}=\langle -r\;\sin  \;u,r\;\cos  \;u,0\rangle$ and ${\mathbf{\text{t}}}_{v}=\langle 0,0,1\rangle .$ To get an orientation of the surface, we compute the unit normal vector

$$\mathbf{\text{N}}=\frac{{\mathbf{\text{t}}}_{u}\;\times \;{\mathbf{\text{t}}}_{v}}{\| {\mathbf{\text{t}}}_{u}\;\times \;{\mathbf{\text{t}}}_{v}\| }.$$

In this case, ${\mathbf{\text{t}}}_{u}\;\times \;{\mathbf{\text{t}}}_{v}=\langle r\;\cos  \;u,r\;\sin  \;u,0\rangle$ and therefore

$$\| {\mathbf{\text{t}}}_{u}\;\times \;{\mathbf{\text{t}}}_{v}\| =\sqrt{{r}^{2}{\cos  }^{2}u+{r}^{2}{\sin  }^{2}u}=r.$$

An orientation of the cylinder is

$$\mathbf{\text{N}}(u,v)=\frac{\langle r\;\cos  \;u,r\;\sin  \;u,0\rangle }{r}=\langle \cos  \;u,\sin  \;u,0\rangle .$$

Notice that all vectors are parallel to the *xy*-plane, which should be the case with vectors that are normal to the cylinder. Furthermore, all the vectors point outward, and therefore this is an outward orientation of the cylinder (Figure 6.74).

![If all the vectors normal to a cylinder point outward, then this is an outward orientation of the cylinder.](images/CNX_Calc_Figure_16_06_019.jpg)

**Checkpoint 6.57.** Give the “upward” orientation of the graph of $f(x,y)=xy.$

**Solution.** $\mathbf{\text{N}}(x,y)=\langle \frac{-y}{\sqrt{1+{x}^{2}+{y}^{2}}},\frac{-x}{\sqrt{1+{x}^{2}+{y}^{2}}},\frac{1}{\sqrt{1+{x}^{2}+{y}^{2}}}\rangle$

**Hint.** Parameterize the surface and use the fact that the surface is the graph of a function.

Since every curve has a “forward” and “backward” direction (or, in the case of a closed curve, a clockwise and counterclockwise direction), it is possible to give an orientation to any curve. Hence, it is possible to think of every curve as an oriented curve. This is not the case with surfaces, however. Some surfaces cannot be oriented; such surfaces are called *nonorientable*. Essentially, a surface can be oriented if the surface has an “inner” side and an “outer” side, or an “upward” side and a “downward” side. Some surfaces are twisted in such a fashion that there is no well-defined notion of an “inner” or “outer” side.

The classic example of a nonorientable surface is the Möbius strip. To create a Möbius strip, take a rectangular strip of paper, give the piece of paper a half-twist, and the glue the ends together (Figure 6.75). Because of the half-twist in the strip, the surface has no “outer” side or “inner” side. If you imagine placing a normal vector at a point on the strip and having the vector travel all the way around the band, then (because of the half-twist) the vector points in the opposite direction when it gets back to its original position. Therefore, the strip really only has one side.

![The construction of a Möbius strip.](images/CNX_Calc_Figure_16_06_020.jpg)

Since some surfaces are nonorientable, it is not possible to define a vector surface integral on all piecewise smooth surfaces. This is in contrast to vector line integrals, which can be defined on any piecewise smooth curve.

### Surface Integral of a Vector Field

With the idea of orientable surfaces in place, we are now ready to define a *surface integral of a vector field*. The definition is analogous to the definition of the flux of a vector field along a plane curve. Recall that if **F** is a two-dimensional vector field and *C* is a plane curve, then the definition of the flux of **F** along *C* involved chopping *C* into small pieces, choosing a point inside each piece, and calculating $\mathbf{\text{F}}\cdot  \mathbf{\text{N}}$ at the point (where **N** is the unit normal vector at the point). The definition of a surface integral of a vector field proceeds in the same fashion, except now we chop surface *S* into small pieces, choose a point in the small (two-dimensional) piece, and calculate $\mathbf{\text{F}}\cdot  \mathbf{\text{N}}$ at the point.

To place this definition in a real-world setting, let *S* be an oriented surface with unit normal vector **N**. Let **v** be a velocity field of a fluid flowing through *S*, and suppose the fluid has density $rho(x,y,z).$ Imagine the fluid flows through *S*, but *S* is completely permeable so that it does not impede the fluid flow (Figure 6.76). The *mass flux* of the fluid is the rate of mass flow per unit area. The mass flux is measured in mass per unit time per unit area. How could we calculate the mass flux of the fluid across *S*?

![Fluid flows across a completely permeable surface *S*.](images/CNX_Calc_Figure_16_06_021.jpg)

The rate of flow, measured in mass per unit time per unit area, is $rho\mathbf{\text{v}}.$ To calculate the mass flux across *S*, chop *S* into small pieces ${S}_{ij}.$ If ${S}_{ij}$ is small enough, then it can be approximated by a tangent plane at some point *P* in ${S}_{ij}.$ Therefore, the unit normal vector at *P* can be used to approximate $\mathbf{\text{N}}(x,y,z)$ across the entire piece ${S}_{ij},$ because the normal vector to a plane does not change as we move across the plane. The component of the vector $rho\mathbf{\text{v}}$ at *P* in the direction of **N** is $rho\mathbf{\text{v}}\cdot  \mathbf{\text{N}}$ at *P*. Since ${S}_{ij}$ is small, the dot product $rho\mathbf{\text{v}}\cdot  \mathbf{\text{N}}$ changes very little as we vary across ${S}_{ij},$ and therefore $rho\mathbf{\text{v}}\cdot  \mathbf{\text{N}}$ can be taken as approximately constant across ${S}_{ij}.$ To approximate the mass of fluid per unit time flowing across ${S}_{ij}$ (and not just locally at point *P*), we need to multiply $(rho\mathbf{\text{v}}\cdot  \mathbf{\text{N}})(P)$ by the area of ${S}_{ij}.$ Therefore, the mass of fluid per unit time flowing across ${S}_{ij}$ in the direction of **N** can be approximated by $(rho\mathbf{\text{v}}\cdot  \mathbf{\text{N}})\Delta {S}_{ij},$ where **N**, $rho,$ and **v** are all evaluated at *P* (Figure 6.77). This is analogous to the flux of two-dimensional vector field **F** across plane curve *C*, in which we approximated flux across a small piece of *C* with the expression $(\mathbf{\text{F}}\cdot  \mathbf{\text{N}})\Delta s.$ To approximate the mass flux across *S*, form the sum $\sum_{i=1}^{m}\sum_{j=1}^{n}(rho\mathbf{\text{v}}\cdot  \mathbf{\text{N}})\Delta {\mathbf{\text{S}}}_{ij}.$ As pieces ${S}_{ij}$ get smaller, the sum $\sum_{i=1}^{m}\sum_{j=1}^{n}(rho\mathbf{\text{v}}\cdot  \mathbf{\text{N}})\Delta {\mathbf{\text{S}}}_{ij}$ gets arbitrarily close to the mass flux. Therefore, the mass flux is

$${\iint }_{s}rho\mathbf{\text{v}}\cdot  \mathbf{\text{N}}dS=\lim_{m,n\to \infty }\sum_{i=1}^{m}\sum_{j=1}^{n}(rho\mathbf{\text{v}}\cdot  \mathbf{\text{N}})\Delta {\mathbf{\text{S}}}_{ij}.$$

This is a surface integral of a vector field. Letting the vector field $rho\mathbf{\text{v}}$ be an arbitrary vector field **F** leads to the following definition.

![The mass of fluid per unit time flowing across ${S}_{ij}$ in the direction of **N** can be approximated by $(rho\mathbf{\text{v}}\cdot  \mathbf{\text{N}})\Delta {S}_{ij}.$](images/CNX_Calc_Figure_16_06_022.jpg)

> **Definition.** Let **F** be a continuous vector field with a domain that contains oriented surface *S* with unit normal vector **N**. The *surface integral* of **F** over *S* is
> $${\iint }_{S}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}={\iint }_{S}\mathbf{\text{F}}\cdot  \mathbf{\text{N}}dS.$$

Notice the parallel between this definition and the definition of vector line integral ${\int }_{C}\mathbf{\text{F}}\cdot  \mathbf{\text{N}}ds.$ A surface integral of a vector field is defined in a similar way to a flux line integral across a curve, except the domain of integration is a surface (a two-dimensional object) rather than a curve (a one-dimensional object). Integral ${\iint }_{S}\mathbf{\text{F}}\cdot  \mathbf{\text{N}}dS$ is called the *flux of **F** across S*, just as integral ${\int }_{C}\mathbf{\text{F}}\cdot  \mathbf{\text{N}}ds$ is the flux of **F** across curve *C*. A surface integral over a vector field is also called a *flux integral*.

Just as with vector line integrals, surface integral ${\iint }_{S}\mathbf{\text{F}}\cdot  \mathbf{\text{N}}dS$ is easier to compute after surface *S* has been parameterized. Let $\mathbf{\text{r}}(u,v)$ be a parameterization of *S* with parameter domain *D*. Then, the unit normal vector is given by $\mathbf{\text{N}}=\frac{{\mathbf{\text{t}}}_{u}\;\times \;{\mathbf{\text{t}}}_{v}}{\| {\mathbf{\text{t}}}_{u}\;\times \;{\mathbf{\text{t}}}_{v}\| }$ and, from Section 6.6, we have

$$\begin{matrix}{\iint }_{S}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}} & ={\iint }_{S}\mathbf{\text{F}}\cdot  \mathbf{\text{N}}dS\\ & ={\iint }_{S}\mathbf{\text{F}}\cdot  \frac{{\mathbf{\text{t}}}_{u}\;\times \;{\mathbf{\text{t}}}_{v}}{\| {\mathbf{\text{t}}}_{u}\;\times \;{\mathbf{\text{t}}}_{v}\| }dS\\ & ={\iint }_{D}(\mathbf{\text{F}}(\mathbf{\text{r}}(u,v))\cdot  \frac{{\mathbf{\text{t}}}_{u}\;\times \;{\mathbf{\text{t}}}_{v}}{\| {\mathbf{\text{t}}}_{u}\;\times \;{\mathbf{\text{t}}}_{v}\| })\| {\mathbf{\text{t}}}_{u}\;\times \;{\mathbf{\text{t}}}_{v}\| dA\\ & ={\iint }_{D}(\mathbf{\text{F}}(\mathbf{\text{r}}(u,v))\cdot  ({\mathbf{\text{t}}}_{u}\;\times \;{\mathbf{\text{t}}}_{v}))dA.\end{matrix}$$

Therefore, to compute a surface integral over a vector field we can use the equation

$${\iint }_{S}\mathbf{\text{F}}\cdot  \mathbf{\text{N}}dS={\iint }_{D}(\mathbf{\text{F}}(\mathbf{\text{r}}(u,v))\cdot  ({\mathbf{\text{t}}}_{u}\;\times \;{\mathbf{\text{t}}}_{v}))dA.$$

**Example 6.70.** *Calculating a Surface Integral.* Calculate the surface integral ${\iint }_{S}\mathbf{\text{F}}\cdot  \mathbf{\text{N}}dS,$ where $\mathbf{\text{F}}=\langle -y,x,0\rangle$ and $S$ is the surface with parameterization $\mathbf{\text{r}}(u,v)=\langle u,{v}^{2}-u,u+v\rangle ,0\le u<3,0\le v\le 4.$

**Solution.** The tangent vectors are ${\mathbf{\text{t}}}_{u}=\langle 1,-1,1\rangle$ and ${\mathbf{\text{t}}}_{v}=\langle 0,2v,1\rangle .$ Therefore,

$${\mathbf{\text{t}}}_{u}\;\times \;{\mathbf{\text{t}}}_{v}=\langle -1-2v,-1,2v\rangle .$$

By Section 6.6,

$$\begin{matrix}{\iint }_{S}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}} & ={\int }_{0}^{4}{\int }_{0}^{3}\mathbf{\text{F}}(\mathbf{\text{r}}(u,v))\cdot  ({\mathbf{\text{t}}}_{u}\;\times \;{\mathbf{\text{t}}}_{v})dudv\\ & ={\int }_{0}^{4}{\int }_{0}^{3}\langle u-{v}^{2},u,0\rangle \cdot  \langle -1-2v,-1,2v\rangle \;dudv\\ & ={\int }_{0}^{4}{\int }_{0}^{3}[(u-{v}^{2})(-1-2v)-u]dudv\\ & ={\int }_{0}^{4}{\int }_{0}^{3}(2{v}^{3}+{v}^{2}-2uv-2u)dudv\\ & ={{\int }_{0}^{4}[2{v}^{3}u+{v}^{2}u-v{u}^{2}-{u}^{2}]}_{0}^{3}dv\\ & ={\int }_{0}^{4}(6{v}^{3}+3{v}^{2}-9v-9)dv\\ & ={[\frac{3{v}^{4}}{2}+{v}^{3}-\frac{9{v}^{2}}{2}-9v]}_{0}^{4}\\ & =340.\end{matrix}$$

Therefore, the flux of **F** across *S* is 340.

**Checkpoint 6.58.** Calculate surface integral ${\iint }_{S}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}},$ where $\mathbf{\text{F}}=\langle 0,-z,y\rangle$ and *S* is the portion of the unit sphere in the first octant with outward orientation.

**Solution.** 0

**Hint.** Use Section 6.6.

**Example 6.71.** *Calculating Mass Flow Rate.* Let $\mathbf{\text{v}}(x,y,z)=\langle 2x,2y,z\rangle$ represent a velocity field (with units of meters per second) of a fluid with constant density 80 kg/m³. Let *S* be hemisphere ${x}^{2}+{y}^{2}+{z}^{2}=9$ with $z\ge 0$ such that *S* is oriented outward. Find the mass flow rate of the fluid across *S*.

**Solution.** A parameterization of the surface is

$$\mathbf{\text{r}}(varphi,theta)=\langle 3\;\cos  \;theta\;\sin  \;varphi,3\;\sin  \;theta\;\sin  \;varphi,3\;\cos  \;varphi\rangle ,0\le theta\le 2pi,0\le varphi\le pi\text{/}2.$$

As in Example 6.64, the tangent vectors are

$${\mathbf{\text{t}}}_{theta}=\langle -3\;\sin  \;theta\;\sin  \;varphi,3\;\cos  \;theta\;\sin  \;varphi,0\rangle \;\text{and}\;{\mathbf{\text{t}}}_{varphi}=\langle 3\;\cos  \;theta\;\cos  \;varphi,3\;\sin  \;theta\;\cos  \;varphi,-3\;\sin  \;varphi\rangle ,$$

and their cross product is

$${\mathbf{\text{t}}}_{varphi}\;\times \;{\mathbf{\text{t}}}_{theta}=\langle 9\;\cos  \;theta\;{\sin  }^{2}varphi,9\;\sin  \;theta\;{\sin  }^{2}varphi,9\;\sin  \;varphi\;\cos  \;varphi\rangle .$$

Notice that ${\mathbf{\text{t}}}_{varphi}\;\times \;{\mathbf{\text{t}}}_{theta}=3\;\sin  \;varphi\;\mathbf{\text{r}}(varphi,theta).$ For $0<varphi\le pi\text{/}2,$ this vector is a positive multiple of the position vector and so it has an outward orientation. At $varphi=0,$ the cross product vanishes, which does not affect the integral.

By Section 6.6,

$$\begin{matrix}{\iint }_{S}rho\mathbf{\text{v}}\cdot  d\mathbf{\text{S}} & =80{\int }_{0}^{2pi}{\int }_{0}^{pi\text{/}2}\mathbf{\text{v}}(\mathbf{\text{r}}(varphi,theta))\cdot  ({\mathbf{\text{t}}}_{varphi}\;\times \;{\mathbf{\text{t}}}_{theta})dvarphidtheta\\ & =80{\int }_{0}^{2pi}{\int }_{0}^{pi\text{/}2}\begin{matrix}\langle 6\;\cos  \;theta\;\sin  \;varphi,6\;\sin  \;theta\;\sin  \;varphi,3\;\cos  \;varphi\rangle \\\cdot  \langle 9\;\cos  \;theta\;{\sin  }^{2}varphi,9\;\sin  \;theta\;{\sin  }^{2}varphi,9\;\sin  \;varphi\;\cos  \;varphi\rangle dvarphidtheta\end{matrix}\\ & =80{\int }_{0}^{2pi}{\int }_{0}^{pi\text{/}2}54\;{\sin  }^{3}varphi+27\;{\cos  }^{2}varphi\;\sin  \;varphidvarphidtheta\\ & =80{\int }_{0}^{2pi}{\int }_{0}^{pi\text{/}2}54(1-{\cos  }^{2}varphi)\sin  \;varphi+27\;{\cos  }^{2}varphi\;\sin  \;varphidvarphidtheta\\ & =80{\int }_{0}^{2pi}{\int }_{0}^{pi\text{/}2}54\;\sin  \;varphi-27\;{\cos  }^{2}varphi\;\sin  \;varphidvarphidtheta\\ & =80{\int }_{0}^{2pi}{[-54\;\cos  \;varphi+9\;{\cos  }^{3}varphi]}_{varphi=0}^{varphi=pi\text{/}2}dtheta\\ & =80{\int }_{0}^{2pi}45dtheta=7200pi.\end{matrix}$$

Therefore, the mass flow rate is $7200pi\;\text{kg}\text{/}\sec  .$

**Checkpoint 6.59.** Let $\mathbf{\text{v}}(x,y,z)=\langle {x}^{2}+{y}^{2},z,4y\rangle$ m/sec represent a velocity field of a fluid with constant density 100 kg/m³. Let *S* be the half-cylinder $\mathbf{\text{r}}(u,v)=\langle \cos  \;u,\sin  \;u,v\rangle ,0\le u\le pi,0\le v\le 2$ oriented outward. Calculate the mass flux of the fluid across *S*.

**Solution.** 400 kg/sec

**Hint.** Use Section 6.6.

In Example 6.71, we computed the mass flux, which is the rate of mass flow per unit area. If we want to find the flow rate (measured in volume per time) instead, we can use flux integral ${\iint }_{S}\text{v}\cdot  \text{N}dS,$ which leaves out the density. Since the flow rate of a fluid is measured in volume per unit time, flow rate does not take mass into account. Therefore, we have the following characterization of the flow rate of a fluid with velocity **v** across a surface *S*:

$$\text{Flow rate of fluid across}\;S={\iint }_{S}v\cdot  d\text{S}.$$

To compute the flow rate of the fluid in Example 6.71, we simply remove the density constant, which gives a flow rate of $90pi{\;\text{m}}^{3}\text{/}\sec  .$

Both mass flux and flow rate are important in physics and engineering. Mass flux measures how much mass is flowing across a surface; flow rate measures how much volume of fluid is flowing across a surface.

In addition to modeling fluid flow, surface integrals can be used to model heat flow. Suppose that the temperature at point $(x,y,z)$ in an object is $T(x,y,z).$ Then the *heat flow* is a vector field proportional to the negative temperature gradient in the object. To be precise, the heat flow is defined as vector field $\mathbf{\text{F}}=-k\nabla T,$ where the constant *k* is the *thermal conductivity* of the substance from which the object is made (this constant is determined experimentally). The rate of heat flow across surface *S* in the object is given by the flux integral

$${\iint }_{S}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}={\iint }_{S}-k\nabla T\cdot  d\mathbf{\text{S}}.$$

**Example 6.72.** *Calculating Heat Flow.* A cast-iron solid cylinder is given by inequalities ${x}^{2}+{y}^{2}\le 1,$ $1\le z\le 4.$ The temperature at point $(x,y,z)$ in a region containing the cylinder is $T(x,y,z)=({x}^{2}+{y}^{2})z.$ Given that the thermal conductivity of cast iron is 55, find the heat flow across the boundary of the solid if this boundary is oriented outward.

**Solution.** Let *S* denote the boundary of the object. To find the heat flow, we need to calculate flux integral ${\iint }_{S}-k\nabla T\cdot  d\mathbf{\text{S}}.$ Notice that *S* is not a smooth surface but is piecewise smooth, since *S* is the union of three smooth surfaces (the circular top and bottom, and the cylindrical side). Therefore, we calculate three separate integrals, one for each smooth piece of *S*. Before calculating any integrals, note that the gradient of the temperature is $\nabla T=\langle 2xz,2yz,{x}^{2}+{y}^{2}\rangle .$

First we consider the circular bottom of the object, which we denote ${S}_{1}.$ We can see that ${S}_{1}$ is a circle of radius 1 centered at point $(0,0,1),$ sitting in plane $z=1.$ This surface has parameterization $\mathbf{\text{r}}(u,v)=\langle v\;\cos  \;u,v\;\sin  \;u,1\rangle ,0\le u<2pi,0\le v\le 1.$ Therefore,

$${\mathbf{\text{t}}}_{u}=\langle -v\;\sin  \;u,v\;\cos  \;u,0\rangle \;\text{and}\;{\mathbf{\text{t}}}_{v}=\langle \cos  \;u,v\;\sin  \;u,0\rangle ,$$

and

$${\mathbf{\text{t}}}_{u}\;\times \;{\mathbf{\text{t}}}_{v}=\langle 0,0,-v\;{\sin  }^{2}u-v\;{\cos  }^{2}u\rangle =\langle 0,0,-v\rangle .$$

Since the surface is oriented outward and ${S}_{1}$ is the bottom of the object, it makes sense that this vector points downward. By Section 6.6, the heat flow across ${S}_{1}$ is

$$\begin{matrix}{\iint }_{{S}_{1}}-k\nabla T\cdot  d\mathbf{\text{S}} & =-55{\int }_{0}^{2pi}{\int }_{0}^{1}\nabla T(u,v)\cdot  ({\mathbf{\text{t}}}_{u}\;\times \;{\mathbf{\text{t}}}_{v})dvdu\\ & =-55{\int }_{0}^{2pi}{\int }_{0}^{1}\langle 2v\;\cos  \;u,2v\;\sin  \;u,{v}^{2}{\cos  }^{2}u+{v}^{2}{\sin  }^{2}u\rangle \cdot  \langle 0,0,-v\rangle dvdu\\ & =-55{\int }_{0}^{2pi}{\int }_{0}^{1}\langle 2v\;\cos  \;u,2v\;\sin  \;u,{v}^{2}\rangle \cdot  \langle 0,0,-v\rangle dvdu\\ & =-55{\int }_{0}^{2pi}{\int }_{0}^{1}-{v}^{3}dvdu=-55{\int }_{0}^{2pi}-\frac{1}{4}du=\frac{55pi}{2}.\end{matrix}$$

Now let’s consider the circular top of the object, which we denote ${S}_{2}.$ We see that ${S}_{2}$ is a circle of radius 1 centered at point $(0,0,4),$ sitting in plane $z=4.$ This surface has parameterization $\mathbf{\text{r}}(u,v)=\langle v\;\cos  \;u,v\;\sin  \;u,4\rangle ,0\le u<2pi,0\le v\le 1.$ Therefore,

$${\mathbf{\text{t}}}_{u}=\langle -v\;\sin  \;u,v\;\cos  \;u,0\rangle \;\text{and}\;{\mathbf{\text{t}}}_{v}=\langle \cos  \;u,v\;\sin  \;u,0\rangle ,$$

and

$${\mathbf{\text{t}}}_{u}\;\times \;{\mathbf{\text{t}}}_{v}=\langle 0,0,-v\;{\sin  }^{2}u-v\;{\cos  }^{2}u\rangle =\langle 0,0,-v\rangle .$$

Since the surface is oriented outward and ${S}_{1}$ is the top of the object, we instead take vector ${\mathbf{\text{t}}}_{v}\;\times \;{\mathbf{\text{t}}}_{u}=\langle 0,0,v\rangle .$ By Section 6.6, the heat flow across ${S}_{1}$ is

$$\begin{matrix}\int {\int }_{{S}_{2}}-k\nabla T\cdot  d\mathbf{\text{S}} & =-55{\int }_{0}^{2pi}{\int }_{0}^{1}\nabla T(u,v)\cdot  ({\mathbf{\text{t}}}_{v}\;\times \;{\mathbf{\text{t}}}_{u})dvdu\\ & =-55{\int }_{0}^{2pi}{\int }_{0}^{1}\langle 8v\;\cos  \;u,8v\;\sin  \;u,{v}^{2}{\cos  }^{2}u+{v}^{2}{\sin  }^{2}u\rangle \cdot  \langle 0,0,v\rangle dvdu\\ & =-55{\int }_{0}^{2pi}{\int }_{0}^{1}\langle 8v\;\cos  \;u,8v\;\sin  \;u,{v}^{2}\rangle \cdot  \langle 0,0,v\rangle dvdu\\ & =-55{\int }_{0}^{2pi}{\int }_{0}^{1}{v}^{3}dvdu=-\frac{55pi}{2}.\end{matrix}$$

Last, let’s consider the cylindrical side of the object. This surface has parameterization $\mathbf{\text{r}}(u,v)=\langle \cos  \;u,\sin  \;u,v\rangle ,0\le u<2pi,1\le v\le 4.$ By Example 6.66, we know that ${\mathbf{\text{t}}}_{u}\;\times \;{\mathbf{\text{t}}}_{v}=\langle \cos  \;u,\sin  \;u,0\rangle .$ By Section 6.6,

$$\begin{matrix}{\iint }_{{S}_{3}}-k\nabla T\cdot  d\mathbf{\text{S}} & =-55{\int }_{0}^{2pi}{\int }_{1}^{4}\nabla T(u,v)\cdot  ({\mathbf{\text{t}}}_{v}\;\times \;{\mathbf{\text{t}}}_{u})dvdu\\ & =-55{\int }_{0}^{2pi}{\int }_{1}^{4}\langle 2v\;\cos  \;u,2v\;\sin  \;u,{\cos  }^{2}u+{\sin  }^{2}u\rangle \cdot  \langle \cos  \;u,\sin  \;u,0\rangle dvdu\\ & =-55{\int }_{0}^{2pi}{\int }_{0}^{1}\langle 2v\;\cos  \;u,2v\;\sin  \;u,1\rangle \cdot  \langle \cos  \;u,\sin  \;u,0\rangle dvdu\\ & =-55{\int }_{0}^{2pi}{\int }_{0}^{1}(2v\;{\cos  }^{2}u+2v\;{\sin  }^{2}u)dvdu\\ & =-55{\int }_{0}^{2pi}{\int }_{0}^{1}2vdvdu=-55{\int }_{0}^{2pi}du=-110pi.\end{matrix}$$

Therefore, the rate of heat flow across *S* is $\frac{55pi}{2}-\frac{55pi}{2}-110pi=-110pi.$

**Checkpoint 6.60.** A cast-iron solid ball is given by inequality ${x}^{2}+{y}^{2}+{z}^{2}\le 1.$ The temperature at a point in a region containing the ball is $T(x,y,z)=\frac{1}{3}({x}^{2}+{y}^{2}+{z}^{2}).$ Find the heat flow across the boundary of the solid if this boundary is oriented outward.

**Solution.** $-\frac{440pi}{3}$

**Hint.** Follow the steps of Example 6.70.

### Key Concepts

- Surfaces can be parameterized, just as curves can be parameterized. In general, surfaces must be parameterized with two parameters.
- Surfaces can sometimes be oriented, just as curves can be oriented. Some surfaces, such as a Möbius strip, cannot be oriented.
- A surface integral is like a line integral in one higher dimension. The domain of integration of a surface integral is a surface in a plane or space, rather than a curve in a plane or space.
- The integrand of a surface integral can be a scalar function or a vector field. To calculate a surface integral with an integrand that is a function, use Section 6.6. To calculate a surface integral with an integrand that is a vector field, use Section 6.6.
- If *S* is a surface, then the area of *S* is $\int {\int }_{S}dS.$

### Key Equations

|  |  |
|---|---|
| **Scalar surface integral** | $\int {\int }_{S}f(x,y,z)dS=\int {\int }_{D}f(\mathbf{\text{r}}(u,v))\|\|{\mathbf{\text{t}}}_{u}\;\times \;{\mathbf{\text{t}}}_{v}\|\|dA$ |
| **Flux integral** | ${\iint }_{S}\mathbf{\text{F}}\cdot  \mathbf{\text{N}}dS={\iint }_{S}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}={\iint }_{D}\mathbf{\text{F}}(\mathbf{\text{r}}(u,v))\cdot  ({\mathbf{\text{t}}}_{u}\;\times \;{\mathbf{\text{t}}}_{v})dA$ |

### Exercises

For the following exercises, determine whether the statements are *true or false*.

**1.** If surface *S* is given by $\{(x,y,z):0\le x\le 1,0\le y\le 1,z=10\},$ then ${\iint }_{S}f(x,y,z)dS={\int }_{0}^{1}{\int }_{0}^{1}f(x,y,10)dxdy.$

**Solution.** True

**2.** If surface *S* is given by $\{(x,y,z):0\le x\le 1,0\le y\le 1,z=x\},$ then ${\iint }_{S}f(x,y,z)dS={\int }_{0}^{1}{\int }_{0}^{1}f(x,y,x)dxdy.$

**3.** Surface $\mathbf{\text{r}}=\langle v\;\cos  \;u,v\;\sin  \;u,{v}^{2}\rangle ,\;\text{for}\;0\le u\le pi,0\le v\le 2,$ is the same as surface $\mathbf{\text{r}}=\langle \sqrt{v}\;\cos  \;2u,\sqrt{v}\;\sin  \;2u,v\rangle ,$ for $0\le u\le \frac{pi}{2},0\le v\le 4.$

**Solution.** True

**4.** Given the standard parameterization of a sphere, normal vectors ${\text{t}}_{u}^{}\;\times \;{\text{t}}_{v}$ are outward normal vectors.

For the following exercises, find parametric descriptions for the following surfaces.

**5.** Plane $3x-2y+z=2$

**Solution.** $\mathbf{\text{r}}(u,v)=\langle u,v,2-3u+2v\rangle$ for $-\infty \le u<\infty$ and $-\infty \le v<\infty .$

**6.** Paraboloid $z={x}^{2}+{y}^{2},$ for $0\le z\le 9.$

**7.** Plane $2x-4y+3z=16$

**Solution.** $\mathbf{\text{r}}(u,v)=\langle u,v,\frac{1}{3}(16-2u+4v)\rangle$ for $|u|<\infty$ and $|v|<\infty .$

**8.** The frustum of cone ${z}^{2}={x}^{2}+{y}^{2},\;\text{for}\;2\le z\le 8$

**9.** The portion of cylinder ${x}^{2}+{y}^{2}=9$ in the first octant, for $0\le z\le 3$

![A diagram in three dimensions of a section of a cylinder with radius 3. The center of its circular top is (0,0,3). The section exists for x, y, and z between 0 and 3.](images/CNX_Calc_Figure_16_06_201.jpg)

**Solution.** $\mathbf{\text{r}}(u,v)=\langle 3\;\cos  \;u,3\;\sin  \;u,v\rangle$ for $0\le u\le \frac{pi}{2},0\le v\le 3$

**10.** A cone with base radius *r* and height *h*, where *r* and *h* are positive constants

For the following exercises, use a computer algebra system to approximate the area of the following surfaces using a parametric description of the surface.

**11.** **[T]** Half cylinder $\{(r,theta,z):r=4,0\le theta\le pi,0\le z\le 7\}$

**Solution.** $A=28\mathrm{π}=87.9646$

**12.** **[T]** Plane $z=10-x-y$ above square $|x|\le 2,|y|\le 2$

For the following exercises, let *S* be the hemisphere ${x}^{2}+{y}^{2}+{z}^{2}=4,$ with $z\ge 0,$ and evaluate each surface integral.

**13.** ${\iint }_{S}zdS$

**Solution.** ${\iint }_{S}zdS=8pi$

**14.** ${\iint }_{S}(x-2y)dS$

**15.** ${\iint }_{S}({x}^{2}+{y}^{2})zdS$

**Solution.** ${\iint }_{S}({x}^{2}+{y}^{2})zdS=16pi$

For the following exercises, evaluate $\int {\int }_{S}\mathbf{\text{F}}\cdot  \mathbf{\text{N}}dS$ for vector field **F**, where **N** is an upward pointing normal vector to surface *S.*

**16.** $\mathbf{\text{F}}(x,y,z)=x\mathbf{\text{i}}+2y\mathbf{\text{j}}-3z\mathbf{\text{k}},$ and *S* is that part of plane $15x-12y+3z=6$ that lies above unit square $0\le x\le 1,0\le y\le 1.$

**17.** $\mathbf{\text{F}}(x,y,z)=x\mathbf{\text{i}}+y\mathbf{\text{j}},$ and *S* is hemisphere $z=\sqrt{1-{x}^{2}-{y}^{2}}.$

**Solution.** ${\iint }_{S}\mathbf{\text{F}}\cdot  \mathbf{\text{N}}dS=\frac{4pi}{3}$

**18.** $\mathbf{\text{F}}(x,y,z)={x}^{2}\mathbf{\text{i}}+{y}^{2}\mathbf{\text{j}}+{z}^{2}\mathbf{\text{k}},$ and *S* is the portion of plane $z=y+1$ that lies inside cylinder ${x}^{2}+{y}^{2}=1.$

![A cylinder and an intersecting plane shown in three-dimensions. S is the portion of the plane z = y + 1 inside the cylinder x^2 + y ^2 = 1.](images/CNX_Calc_Figure_16_06_202.jpg)

For the following exercises, approximate the mass of the lamina that has the shape of given surface *S.* Round to four decimal places.

**19.** **[T]** *S* is surface $z=4-x-2y,\;\text{with}\;z\ge 0\text{,}\;x\ge 0\text{,}\;y\ge 0\text{;}\;rho=x.$

**Solution.** $m\approx 13.0639$

**20.** **[T]** *S* is surface $z={x}^{2}+{y}^{2},\;\text{with}\;z\le 1\text{;}\;rho=z.$

**21.** **[T]** *S* is surface ${x}^{2}+{y}^{2}+{z}^{2}=5,\;\text{with}\;z\ge 1\text{;}\;rho={theta}^{2}.$

**Solution.** $m\approx 228.5313$

**22.** Evaluate ${\iint }_{S}({y}^{2}z\mathbf{\text{i}}+{y}^{3}\mathbf{\text{j}}+xz\mathbf{\text{k}})\cdot  dS\text{,}$ where *S* is the surface of cube $-1\le x\le 1,-1\le y\le 1,\text{and}\;0\le z\le 2.$ Assume an outward pointing normal.

**23.** Evaluate surface integral ${\iint }_{S}gdS,$ where $g(x,y,z)=xz+2{x}^{2}-3xy$ and *S* is the portion of plane $2x-3y+z=6$ that lies over unit square *R*: $0\le x\le 1\text{,}\;0\le y\le 1.$

**Solution.** ${\iint }_{S}gdS=3\sqrt{14}$

**24.** Evaluate ${\iint }_{S}({x}^{2}+y-z)dS\text{,}$ where $S$ is the surface defined parametrically by $\mathbf{\text{r}}(u,v)=(2u+v)\mathbf{\text{i}}+(u-2v)\mathbf{\text{j}}+(u+3v)\mathbf{\text{k}}$ for $0\le u\le 1,\;\text{and}\;0\le v\le 2.$

![A three-dimensional diagram of the given surface, which appears to be a steeply sloped plane stretching through the (x,y) plane.](images/CNX_Calc_Figure_16_06_203.jpg)

**25.** **[T]** Evaluate ${\iint }_{S}(x-{y}^{2}+z)dS\text{,}$ where *S* is the surface defined by $\mathbf{\text{r}}(u,v)={u}^{2}\mathbf{\text{i}}+v\mathbf{\text{j}}+u\mathbf{\text{k}}\text{,}\;0\le u\le 1\text{,}\;0\le v\le 1.$

![A three-dimensional diagram of the given surface, which appears to be a curve with edges parallel to the y-axis. It increases in x components and decreases in z components the further it is from the y axis.](images/CNX_Calc_Figure_16_06_204.jpg)

**Solution.** ${\iint }_{S}(x-{y}^{2}+z)dS\approx 0.9617$

**26.** **[T]** Evaluate $\int {\int }_{S}({x}^{2}+{y}^{2}-z)dS$ where $S$ is the surface defined by $\mathbf{\text{r}}(u,v)=u\mathbf{\text{i}}-{u}^{2}\mathbf{\text{j}}+v\mathbf{\text{k}}\text{,}\;0\le u\le 2\text{,}\;0\le v\le 1.$

**27.** Evaluate ${\iint }_{S}({x}^{2}+{y}^{2})dS,$ where *S* is the surface of hemisphere $z=\sqrt{1-{x}^{2}-{y}^{2}},$ and above the plane $z=0.$

**Solution.** ${\iint }_{S}({x}^{2}+{y}^{2})dS=\frac{4pi}{3}$

**28.** Evaluate ${\iint }_{S}({x}^{2}+{y}^{2}+{z}^{2})dS,$ where *S* is the portion of plane $z=x+1$ that lies inside cylinder ${x}^{2}+{y}^{2}=1.$

**29.** **[T]** Evaluate ${\iint }_{S}{x}^{2}zdS,$ where *S* is the portion of cone ${z}^{2}={x}^{2}+{y}^{2}$ that lies between planes $z=1$ and $z=4.$

![A diagram of the given upward opening cone in three dimensions. The cone is cut by planes z=1 and z=4.](images/CNX_Calc_Figure_16_06_205.jpg)

**Solution.** ${\iint }_{S}{x}^{2}zdS=\frac{1023pi\sqrt{2}}{5}$

**30.** **[T]** Evaluate ${\iint }_{S}(xz\text{/}y)dS,$ where *S* is the portion of cylinder $x={y}^{2}$ that lies in the first octant between planes $z=0,z=5,y=1,$ and $y=4.$

![A diagram of the given cylinder in three-dimensions. It is cut by the planes z=0, z=5, y=1, and y=4.](images/CNX_Calc_Figure_16_06_206.jpg)

**31.** **[T]** Evaluate ${\iint }_{S}(z+y)dS,$ where *S* is the part of the graph of $z=\sqrt{1-{x}^{2}}$ in the first octant between the *xz*-plane and plane $y=3.$

![A diagram of the given surface in three dimensions in the first octant between the xz-plane and plane y=3. The given graph of z= the square root of (1-x^2) stretches down in a concave down curve from along (0,y,1) to along (1,y,0). It looks like a portion of a horizontal cylinder with base along the xz-plane and height along the y axis.](images/CNX_Calc_Figure_16_06_207.jpg)

**Solution.** ${\iint }_{S}(z+y)dS\approx 10.1$

**32.** Evaluate ${\iint }_{S}xyzdS$ if *S* is the part of plane $z=x+y$ that lies over the triangular region in the *xy*-plane with vertices (0, 0, 0), (1, 0, 0), and (0, 2, 0).

**33.** Find the mass of a lamina of density $rho(x,y,z)=z$ in the shape of hemisphere $z={({a}^{2}-{x}^{2}-{y}^{2})}^{1\text{/}2}.$

**Solution.** $m=pi{a}^{3}$

**34.** Compute ${\iint }_{S}\mathbf{\text{F}}\cdot  \mathbf{\text{N}}dS,$ where $\mathbf{\text{F}}(x,y,z)=x\mathbf{\text{i}}-5y\mathbf{\text{j}}+4z\mathbf{\text{k}}$ and **N** is an outward normal vector of *S*, where *S* is the union of two squares ${S}_{1}:x=0\text{,}\;0\le y\le 1\text{,}\;0\le z\le 1$ and ${S}_{2}:z=1\text{,}\;0\le x\le 1\text{,}\;0\le y\le 1.$

![A diagram in three dimensions. It shows the square formed by the components x=0, 0 <= y <= 1, and 0 <= z <= 1. It also shows the square formed by the components z=1, 0 <= x <= 1, and 0 <= y <= 1.](images/CNX_Calc_Figure_16_06_208.jpg)

**35.** Compute ${\iint }_{S}\mathbf{\text{F}}\cdot  \mathbf{\text{N}}dS,$ where $\mathbf{\text{F}}(x,y,z)=xy\mathbf{\text{i}}+z\mathbf{\text{j}}+(x+y)\mathbf{\text{k}}$ and **N** is an upward pointing normal vector $S$, where *S* is the triangular region of the plane $x+y+z=1$ in the first octant.

**Solution.** ${\iint }_{S}\mathbf{\text{F}}\cdot  \mathbf{\text{N}}dS=\frac{13}{24}$

**36.** Compute ${\iint }_{S}\mathbf{\text{F}}\cdot  \mathbf{\text{N}}dS,$ where $\mathbf{\text{F}}(x,y,z)=2yz\mathbf{\text{i}}+({\tan  }^{-1}(xz))\mathbf{\text{j}}+{e}^{xy}\mathbf{\text{k}}$ and **N** is an outward normal vector of *S*, where *S* is the surface of sphere ${x}^{2}+{y}^{2}+{z}^{2}=1.$

**37.** Compute ${\iint }_{S}\mathbf{\text{F}}\cdot  \mathbf{\text{N}}dS,$ where $\mathbf{\text{F}}(x,y,z)=xyz\mathbf{\text{i}}+xyz\mathbf{\text{j}}+xyz\mathbf{\text{k}}$ and **N** is an outward normal vector *S*, where *S* is the surface of the five faces of the unit cube $0\le x\le 1\text{,}\;0\le y\le 1\text{,}\;0\le z\le 1$ missing $z=0.$

**Solution.** ${\iint }_{S}\mathbf{\text{F}}\cdot  \mathbf{\text{N}}dS=\frac{3}{4}$

For the following exercises, express the surface integral as an iterated double integral by using a projection on *S* on the *yz*-plane.

**38.** ${\iint }_{S}x{y}^{2}{z}^{3}dS;$ *S* is the first-octant portion of plane $2x+3y+4z=12.$

**39.** ${\iint }_{S}({x}^{2}-2y+z)dS;$ *S* is the portion of the graph of $4x+y=8$ bounded by the coordinate planes and plane $z=6.$

**Solution.** $\int_{0}^{8}\int_{0}^{6}(4-3y+\frac{1}{16}{y}^{2}+z)(\frac{1}{4}\sqrt{17})dzdy$

For the following exercises, express the surface integral as an iterated double integral by using a projection on *S* on the *xz*-plane

**40.** ${\iint }_{S}x{y}^{2}{z}^{3}dS;$ *S* is the first-octant portion of plane $2x+3y+4z=12.$

**41.** ${\iint }_{S}({x}^{2}-2y+z)dS;$ *S* is the portion of the graph of $4x+y=8$ bounded by the coordinate planes and plane $z=6.$

**Solution.** $\int_{0}^{2}\int_{0}^{6}[{x}^{2}-2(8-4x)+z]\sqrt{17}dzdx$

**42.** Evaluate surface integral ${\iint }_{S}yzdS,$ where *S* is the first-octant part of plane $x+y+z=lambda,$ where $lambda$ is a positive constant.

**43.** Evaluate surface integral ${\iint }_{S}({x}^{2}z+{y}^{2}z)dS,$ where *S* is hemisphere ${x}^{2}+{y}^{2}+{z}^{2}={a}^{2},z\ge 0.$

**Solution.** ${\iint }_{S}({x}^{2}z+{y}^{2}z)dS=\frac{pi{a}^{5}}{2}$

**44.** Evaluate surface integral ${\iint }_{S}zdS,$ where *S* is surface $z=\sqrt{{x}^{2}+{y}^{2}},0\le z\le 2.$

**45.** Evaluate surface integral ${\iint }_{S}{x}^{2}yzdS,$ where *S* is the part of plane $z=1+2x+3y$ that lies above rectangle $0\le x\le 3\;\text{and}\;0\le y\le 2.$

**Solution.** ${\iint }_{S}{x}^{2}yzdS=171\sqrt{14}$

**46.** Evaluate surface integral ${\iint }_{S}yzdS,$ where *S* is plane $x+y+z=1$ that lies in the first octant.

**47.** Evaluate surface integral ${\iint }_{S}yzdS,$ where *S* is the part of plane $z=y+3$ that lies inside cylinder ${x}^{2}+{y}^{2}=1.$

**Solution.** ${\iint }_{S}yzdS=\frac{\sqrt{2}pi}{4}$

For the following exercises, use geometric reasoning to evaluate the given surface integrals.

**48.** ${\iint }_{S}\sqrt{{x}^{2}+{y}^{2}+{z}^{2}}dS,$ where *S* is surface ${x}^{2}+{y}^{2}+{z}^{2}=4,z\ge 0$

**49.** ${\iint }_{S}(x\mathbf{\text{i}}+y\mathbf{\text{j}})\cdot  dS,$ where *S* is surface ${x}^{2}+{y}^{2}=4,1\le z\le 3,$ oriented with unit normal vectors pointing outward

**Solution.** ${\iint }_{S}(x\mathbf{\text{i}}+y\mathbf{\text{j}})\cdot  dS=16pi$

**50.** ${\iint }_{S}(z\mathbf{\text{k}})\cdot  dS,$ where *S* is disc ${x}^{2}+{y}^{2}\le 9$ on plane $z=4,$ oriented with unit normal vectors pointing upward

**51.** A lamina has the shape of a portion of sphere ${x}^{2}+{y}^{2}+{z}^{2}={a}^{2}$ that lies within cone $z=\sqrt{{x}^{2}+{y}^{2}}.$ Let *S* be the spherical shell centered at the origin with radius *a*, and let *C* be the right circular cone with a vertex at the origin and an axis of symmetry that coincides with the *z*-axis. Determine the mass of the lamina if $rho(x,y,z)={x}^{2}{y}^{2}z.$

![A diagram in three dimensions. A cone opens upward with point at the origin and an asic of symmetry that coincides with the z-axis. The upper half of a hemisphere with center at the origin opens downward and is cut off by the xy-plane.](images/CNX_Calc_Figure_16_06_209.jpg)

**Solution.** $m=\frac{pi{a}^{7}}{192}$

**52.** A lamina has the shape of a portion of sphere ${x}^{2}+{y}^{2}+{z}^{2}={a}^{2}$ that lies within cone $z=\cot  {phi}_{0}\sqrt{{x}^{2}+{y}^{2}}$ Let *S* be the spherical shell centered at the origin with radius *a*, and let *C* be the right circular cone with a vertex at the origin and an axis of symmetry that coincides with the *z*-axis. Suppose the angle between the sides of the cone and the *z*-axis is ${varphi}_{0},\;\text{with}\;0\le {varphi}_{0}<\frac{pi}{2}.$ Determine the mass of that portion of the shape enclosed in the intersection of *S* and *C*. Assume $rho(x,y,z)={x}^{2}{y}^{2}z.$

![A diagram in three dimensions. A cone opens upward with point at the origin and an asic of symmetry that coincides with the z-axis. The upper half of a hemisphere with center at the origin opens downward and is cut off by the xy-plane.](images/CNX_Calc_Figure_16_06_210.jpg)

**53.** A paper cup has the shape of an inverted right circular cone of height 6 in. and radius of top 3 in. If the cup is full of water weighing $62.5\;\text{lb}\text{/}{\text{ft}}^{3},$ find the total force exerted by the water on the inside surface of the cup.

**Solution.** $F\approx 4.57\;\text{lb}.$

For the following exercises, the heat flow vector field for conducting objects is $\mathbf{\text{F}}=-k\nabla T,\;\text{where}\;T(x,y,z)$ is the temperature in the object and $k>0$ is a constant that depends on the material. Find the outward flux of **F** across the following surfaces *S* for the given temperature distributions and assume $k=1.$

**54.** $T(x,y,z)=100{e}^{-x-y};$ *S* consists of the faces of cube $|x|\le 1,|y|\le 1,|z|\le 1.$

**55.** $T(x,y,z)=-\ln  ({x}^{2}+{y}^{2}+{z}^{2});$ *S* is sphere ${x}^{2}+{y}^{2}+{z}^{2}={a}^{2}.$

**Solution.** $8pia$

For the following exercises, consider the radial fields $\text{F}=\frac{\langle x,y,z\rangle }{{({x}^{2}+{y}^{2}+{z}^{2})}^{\frac{p}{2}}}=\frac{\mathbf{\text{r}}}{{\left|| \text{r} \right||}^{p}},$ where *p* is a real number. Let *S* consist of spheres *A* and *B* centered at the origin with radii $0<a<b.$ The total outward flux across *S* consists of the outward flux across the outer sphere *B* less the flux into *S* across inner sphere *A*.

![A diagram in three dimensions of two spheres, one contained completely inside the other. Their centers are both at the origin. Arrows point in toward the origin from outside both spheres.](images/CNX_Calc_Figure_16_06_211.jpg)

**56.** Find the total flux across *S* with $p=0.$

**57.** Show that for $p=3$ the flux across *S* is independent of *a* and *b*.

**Solution.** The net flux is zero.

### Key Terms

- **flux integral** — another name for a surface integral of a vector field; the preferred term in physics and engineering
- **grid curves** — curves on a surface that are parallel to grid lines in a coordinate plane
- **heat flow** — a vector field proportional to the negative temperature gradient in an object
- **mass flux** — the rate of mass flow of a fluid per unit area, measured in mass per unit time per unit area
- **orientation of a surface** — if a surface has an “inner” side and an “outer” side, then an orientation is a choice of the inner or the outer side; the surface could also have “upward” and “downward” orientations
- **parameter domain (parameter space)** — the region of the *uv* plane over which the parameters *u* and *v* vary for parameterization $\mathbf{\text{r}}(u,v)=\langle x(u,v),y(u,v),z(u,v)\rangle$
- **parameterized surface (parametric surface)** — a surface given by a description of the form $\mathbf{\text{r}}(u,v)=\langle x(u,v),y(u,v),z(u,v)\rangle ,$ where the parameters *u* and *v* vary over a parameter domain in the *uv*-plane
- **regular parameterization** — parameterization $\mathbf{\text{r}}(u,v)=\langle x(u,v),y(u,v),z(u,v)\rangle$ such that ${\mathbf{\text{r}}}_{u}\;\times \;{\mathbf{\text{r}}}_{v}$ is not zero for any point $(u,v)$ in the parameter domain
- **surface area** — the area of surface *S* given by the surface integral $\int {\int }_{S}dS$
- **surface integral** — an integral of a function over a surface
- **surface integral of a scalar-valued function** — a surface integral in which the integrand is a scalar function
- **surface integral of a vector field** — a surface integral in which the integrand is a vector field


## 6.7. Stokes’ Theorem


**Learning Objectives.**

- Explain the meaning of Stokes’ theorem.
- Use Stokes’ theorem to evaluate a line integral.
- Use Stokes’ theorem to calculate a surface integral.
- Use Stokes’ theorem to calculate a curl.

In this section, we study Stokes’ theorem, a higher-dimensional generalization of Green’s theorem. This theorem, like the Fundamental Theorem for Line Integrals and Green’s theorem, is a generalization of the Fundamental Theorem of Calculus to higher dimensions. Stokes’ theorem relates a vector surface integral over surface *S* in space to a line integral around the boundary of *S*. Therefore, just as the theorems before it, Stokes’ theorem can be used to reduce an integral over a geometric object *S* to an integral over the boundary of *S*.

In addition to allowing us to translate between line integrals and surface integrals, Stokes’ theorem connects the concepts of curl and circulation. Furthermore, the theorem has applications in fluid mechanics and electromagnetism. We use Stokes’ theorem to derive Faraday’s law, an important result involving electric fields.

### Stokes’ Theorem

*Stokes’ theorem* says we can calculate the flux of curl **F** across surface *S* by knowing information only about the values of **F** along the boundary of *S*. Conversely, we can calculate the line integral of vector field **F** along the boundary of surface *S* by translating to a double integral of the curl of **F** over *S*.

Let *S* be an oriented smooth surface with unit normal vector **N**. Furthermore, suppose the boundary of *S* is a simple closed curve *C*. The orientation of *S* induces the positive orientation of *C* if, as you walk in the positive direction around *C* with your head pointing in the direction of **N**, the surface is always on your left. With this definition in place, we can state Stokes’ theorem.

> **Stokes’ Theorem.** Let *S* be a piecewise smooth oriented surface with a boundary that is a simple closed curve *C* with positive orientation (Figure 6.78). If **F** is a vector field with component functions that have continuous partial derivatives on an open region containing *S*, then
> $${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}={\iint }_{S}\operatorname{curl}  \;\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}.$$

![Stokes’ theorem relates the flux integral over the surface to a line integral around the boundary of the surface. Note that the orientation of the curve is positive.](images/CNX_Calc_Figure_16_07_001.jpg)

Suppose surface *S* is a flat region in the *xy*-plane with upward orientation. Then the unit normal vector is **k** and surface integral $\iint_{S}\operatorname{curl}  \;\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}$ is actually the double integral $\iint_{S}\operatorname{curl}  \;\mathbf{\text{F}}\cdot  \mathbf{\text{k}}dA.$ In this special case, Stokes’ theorem gives ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}={\iint }_{S}\operatorname{curl}  \;\mathbf{\text{F}}\cdot  \mathbf{\text{k}}dA.$ However, this is the circulation form of Green’s theorem, which shows us that Green’s theorem is a special case of Stokes’ theorem. Green’s theorem can only handle surfaces in a plane, but Stokes’ theorem can handle surfaces in a plane or in space.

The complete proof of Stokes’ theorem is beyond the scope of this text. We look at an intuitive explanation for the truth of the theorem and then see proof of the theorem in the special case that surface *S* is a portion of a graph of a function, and *S*, the boundary of *S,* and **F** are all fairly tame.

#### Proof

First, we look at an informal proof of the theorem. This proof is not rigorous, but it is meant to give a general feeling for why the theorem is true. Let *S* be a surface and let *D* be a small piece of the surface so that *D* does not share any points with the boundary of *S*. We choose *D* to be small enough so that it can be approximated by an oriented square *E*. Let *D* inherit its orientation from *S*, and give *E* the same orientation. This square has four sides; denote them ${E}_{l},$ ${E}_{r},$ ${E}_{u},$ and ${E}_{d}$ for the left, right, up, and down sides, respectively. On the square, we can use the flux form of Green’s theorem:

$${\int }_{{E}_{l}+{E}_{d}+{E}_{r}+{E}_{u}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}={\iint }_{E}\operatorname{curl}  \;\mathbf{\text{F}}\cdot  \mathbf{\text{N}}dS={\iint }_{E}\operatorname{curl}  \;\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}.$$

To approximate the flux over the entire surface, we add the values of the flux on the small squares approximating small pieces of the surface (Figure 6.79). By Green’s theorem, the flux across each approximating square is a line integral over its boundary. Let *F* be an approximating square with an orientation inherited from *S* and with a right side ${E}_{l}$ (so *F* is to the left of *E*). Let ${F}_{r}$ denote the right side of $F$; then, ${E}_{l}=-{F}_{r}.$ In other words, the right side of $F$ is the same curve as the left side of *E*, just oriented in the opposite direction. Therefore,

$${\int }_{{E}_{l}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}=-{\int }_{{F}_{r}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}.$$

As we add up all the fluxes over all the squares approximating surface *S*, line integrals ${\int }_{{E}_{l}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}$ and ${\int }_{{F}_{r}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}$ cancel each other out. The same goes for the line integrals over the other three sides of *E*. These three line integrals cancel out with the line integral of the lower side of the square above *E*, the line integral over the left side of the square to the right of *E*, and the line integral over the upper side of the square below *E* (Figure 6.80). After all this cancelation occurs over all the approximating squares, the only line integrals that survive are the line integrals over sides approximating the boundary of *S*. Therefore, the sum of all the fluxes (which, by Green’s theorem, is the sum of all the line integrals around the boundaries of approximating squares) can be approximated by a line integral over the boundary of *S*. In the limit, as the areas of the approximating squares go to zero, this approximation gets arbitrarily close to the flux.

![Chop the surface into small pieces. The pieces should be small enough that they can be approximated by a square.](images/CNX_Calc_Figure_16_07_002.jpg)

![(a) The line integral along ${E}_{l}$ cancels out the line integral along ${F}_{r}$ because ${E}_{l}=-{F}_{r}.$ (b) The line integral along any of the sides of *E* cancels out with the line integral along a side of an adjacent approximating square.](images/CNX_Calc_Figure_16_07_003.jpg)

Let’s now look at a rigorous proof of the theorem in the special case that *S* is the graph of function $z=g(x,y),$ where *x* and *y* vary over a bounded, simply connected region *D* of finite area (Figure 6.81). Furthermore, assume that $g$ has continuous second-order partial derivatives. Let *C* denote the boundary of *S* and let *C*′ denote the boundary of *D*. Then, *D* is the “shadow” of *S* in the plane and *C*′ is the “shadow” of *C*. Suppose that *S* is oriented upward. The counterclockwise orientation of *C* is positive, as is the counterclockwise orientation of ${C}^{\prime }.$ Let $\mathbf{\text{F}}(x,y,z)=\langle P,Q,R\rangle$ be a vector field with component functions that have continuous partial derivatives.

![*D* is the “shadow,” or projection, of *S* in the plane and ${C}^{\prime }$ is the projection of *C*.](images/CNX_Calc_Figure_16_07_004.jpg)

We take the standard parameterization of $S:x=x,y=y,z=g(x,y).$ The tangent vectors are ${\mathbf{\text{t}}}_{x}=\langle 1,0,{g}_{x}\rangle$ and ${\mathbf{\text{t}}}_{y}=\langle 0,1,{g}_{y}\rangle ,$ and therefore, ${\mathbf{\text{t}}}_{x}\times {\mathbf{\text{t}}}_{y}=\langle -{g}_{x},-{g}_{y},1\rangle .$ By [Section 6.6](chapter_06.md#66-surface-integrals),

$$\iint_{S}\operatorname{curl}  \;\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}=\iint_{D}[-({R}_{y}-{Q}_{z}){z}_{x}-({P}_{z}-{R}_{x}){z}_{y}+({Q}_{x}-{P}_{y})]dA,$$

where the partial derivatives are all evaluated at $(x,y,g(x,y)),$ making the integrand depend on *x* and *y* only. Suppose $\langle x(t),y(t)\rangle ,a\le t\le b$ is a parameterization of ${C}^{\prime }.$ Then, a parameterization of *C* is $\langle x(t),y(t),g(x(t),y(t))\rangle ,a\le t\le b.$ Armed with these parameterizations, the Chain rule, and Green’s theorem, and keeping in mind that *P*, *Q*, and *R* are all functions of *x* and *y*, we can evaluate line integral ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}\text{:}$

$$\begin{matrix}{\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}} & ={\int }_{a}^{b}(P{x}^{\prime }(t)+Q{y}^{\prime }(t)+R{z}^{\prime }(t))dt\\ & ={\int }_{a}^{b}[P{x}^{\prime }(t)+Q{y}^{\prime }(t)+R(\frac{\partial z}{\partial x}\;\frac{dx}{dt}+\frac{\partial z}{\partial y}\;\frac{dy}{dt})]dt\\ & ={\int }_{a}^{b}[(P+R\frac{\partial z}{\partial x}){x}^{\prime }(t)+(Q+R\frac{\partial z}{\partial y}){y}^{\prime }(t)]dt\\ & =\int_{{C}^{\prime }}(P+R\frac{\partial z}{\partial x})dx+(Q+R\frac{\partial z}{\partial y})dy\\ & =\iint_{D}[\frac{\partial }{\partial x}(Q+R\frac{\partial z}{\partial y})-\frac{\partial }{\partial y}(P+R\frac{\partial z}{\partial x})]dA\\ & =\begin{matrix}\iint_{D}\begin{matrix}(\frac{\partial Q}{\partial x}+\frac{\partial Q}{\partial z}\;\frac{\partial z}{\partial x}+\frac{\partial R}{\partial x}\;\frac{\partial z}{\partial y}+\frac{\partial R}{\partial z}\;\frac{\partial z}{\partial x}\;\frac{\partial z}{\partial y}+R\frac{{\partial }^{2}z}{\partial x\partial y})\\-(\frac{\partial P}{\partial y}+\frac{\partial P}{\partial z}\frac{\partial z}{\partial y}+\frac{\partial R}{\partial y}\frac{\partial z}{\partial x}+\frac{\partial R}{\partial z}\frac{\partial z}{\partial y}\frac{\partial z}{\partial x}+R\frac{{\partial }^{2}z}{\partial y\partial x})\end{matrix}\end{matrix}dA.\end{matrix}$$

By Clairaut’s theorem, $\frac{{\partial }^{2}z}{\partial x\partial y}=\frac{{\partial }^{2}z}{\partial y\partial x}.$ Therefore, four of the terms disappear from this double integral, and we are left with

$$\iint_{D}[-({R}_{y}-{Q}_{z}){z}_{x}-({P}_{z}-{R}_{x}){z}_{y}+({Q}_{x}-{P}_{y})]dA,$$

which equals $\iint_{S}\operatorname{curl}  \;\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}.$

□

We have shown that Stokes’ theorem is true in the case of a function with a domain that is a simply connected region of finite area. We can quickly confirm this theorem for another important case: when vector field **F** is conservative. If **F** is conservative, the curl of **F** is zero, so $\iint_{S}\operatorname{curl}  \;\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}=0.$ Since the boundary of *S* is a closed curve, ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}$ is also zero.

**Example 6.73.** *Verifying Stokes’ Theorem for a Specific Case.* Verify that Stokes’ theorem is true for vector field $\mathbf{\text{F}}(x,y,z)=\langle y,2z,{x}^{2}\rangle$ and surface *S*, where *S* is the paraboloid $z=4-{x}^{2}-{y}^{2}$. Assume the surface is outward oriented and $z\ge 0$.

![Verifying Stokes’ theorem for a hemisphere in a vector field.](images/CNX_Calc_Figure_16_07_005_new.jpg)

**Solution.** As a surface integral, you have $g(x,y)=4-{x}^{2}-{y}^{2},{g}_{x}=-2x$ and ${g}_{y}=-2y$

$$\begin{matrix}\operatorname{curl}  \mathbf{F}\; & =|\begin{matrix}\mathbf{\text{i}} & \mathbf{\text{j}} & \mathbf{\text{k}}\\\frac{\partial }{\partial x} & \frac{\partial }{\partial y} & \frac{\partial }{\partial z}\\y & 2z & {x}^{2}\end{matrix}|\end{matrix}=\langle -2,-2x,-1\rangle \text{.}$$

By [Section 6.6](chapter_06.md#66-surface-integrals),

$$\begin{matrix}{\iint }_{S}\operatorname{curl}  \;\mathbf{\text{F}}\cdot  d\mathbf{\text{S}} & ={\iint }_{D}\operatorname{curl}  \;\mathbf{\text{F}}(\mathbf{\text{r}}(varphi,theta))\cdot  ({\mathbf{\text{t}}}_{varphi}\;\times \;{\mathbf{\text{t}}}_{theta})dA\\ & ={\iint }_{D}\langle -2,-2x,-1\rangle \cdot  \langle 2x,2y,1\rangle dA\\ & ={\int }_{-2}^{2}{\int }_{\sqrt{4-{x}^{2}}}^{\sqrt{4-{x}^{2}}}(-4x-4xy-1)dydx\\ & ={\int }_{-2}^{2}(-8x\sqrt{4-{x}^{2}}-2\sqrt{4-{x}^{2}})dx\\ & =-4pi\end{matrix}$$

As a line integral, you can parameterize *C* by $\mathbf{\text{r}}(t)=\langle 2\;\cos  \;t,2\;\sin  \;t,0\rangle \;0\le t\le 2pi$. By [Section 6.6](chapter_06.md#66-surface-integrals),

$$\begin{matrix}{\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}} & ={\int }_{0}^{2pi}\langle 2\sin  \;t,0,4{\cos  }^{2}t\rangle \cdot  \langle -2\sin  \;t,2\cos  \;t,0\rangle dt\\ & ={\int }_{0}^{2pi}-4{\sin  }^{2}tdt=-4pi\end{matrix}$$

Therefore, we have verified Stokes' theorem for this example.

**Checkpoint 6.61.** Verify that Stokes’ theorem is true for vector field $\mathbf{\text{F}}(x,y,z)=\langle y,x,-z\rangle$ and surface *S*, where *S* is the upwardly oriented portion of the graph of $f(x,y)={x}^{2}y$ over a triangle in the *xy*-plane with vertices $(0,0),$ $(2,0),$ and $(0,2).$

**Solution.** Both integrals give $0$

**Hint.** Calculate the double integral and line integral separately.

### Applying Stokes’ Theorem

Stokes’ theorem translates between the flux integral of surface *S* to a line integral around the boundary of *S*. Therefore, the theorem allows us to compute surface integrals or line integrals that would ordinarily be quite difficult by translating the line integral into a surface integral or vice versa. We now study some examples of each kind of translation.

**Example 6.74.** *Calculating a Surface Integral.* Calculate surface integral ${\iint }_{S}\operatorname{curl}  \;\mathbf{\text{F}}\cdot  d\mathbf{\text{S}},$ where *S* is the surface, oriented outward, in Figure 6.83 and $\mathbf{\text{F}}=\langle z,2xy,x+y\rangle .$

![A complicated surface in a vector field.](images/CNX_Calc_Figure_16_07_006.jpg)

**Solution.** Note that to calculate ${\iint }_{S}\operatorname{curl}  \;\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}$ without using Stokes’ theorem, we would need to use [Section 6.6](chapter_06.md#66-surface-integrals). Use of this equation requires a parameterization of *S*. Surface *S* is complicated enough that it would be extremely difficult to find a parameterization. Therefore, the methods we have learned in previous sections are not useful for this problem. Instead, we use Stokes’ theorem, noting that the boundary *C* of the surface is merely a single circle with radius 1.

By Stokes’ theorem,

$${\iint }_{S}\operatorname{curl}  \;\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}={\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}},$$

where *C* has parameterization $\mathbf{r}(t)=\langle \sin  \;t,0,1-\cos  \;t\rangle ,0\le t<2pi.$ By [Section 6.2](chapter_06.md#62-line-integrals),

$$\begin{matrix}{\iint }_{S}\operatorname{curl}  \;\text{F}\cdot  d\text{S} & ={\int }_{C}\text{F}\cdot  d\text{r}\\ & ={\int }_{0}^{2pi}\langle 1-\cos  \;t,0,\sin  \;t\rangle \cdot  \langle \cos  \;t,0,\sin  \;t\rangle \;dt\\ & ={\int }_{0}^{2pi}(\cos  \;t-{\cos  }^{2}\;t+{\sin  }^{2}\;t)\;dt\\ & ={\int }_{0}^{2pi}(\cos  \;t-\cos  \;2t)\;dt\\ & ={\left[ \sin  \;t-\frac{1}{2}\sin  \;2t \right]}_{0}^{2pi}\\ & =\left[ \sin  \;2pi-\frac{1}{2}\sin  \;4pi \right]-\left[ \sin  \;0-\frac{1}{2}\sin  \;0 \right]\\ & =0\end{matrix}$$

An amazing consequence of Stokes’ theorem is that if *S*′ is any other smooth surface with boundary *C* and the same orientation as *S*, then ${\iint }_{S}\operatorname{curl}  \;\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}={\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}=0$ because Stokes’ theorem says the surface integral depends on the line integral around the boundary only.

In Example 6.74, we calculated a surface integral simply by using information about the boundary of the surface. In general, let ${S}_{1}$ and ${S}_{2}$ be smooth surfaces with the same boundary *C* and the same orientation. By Stokes’ theorem,

$${\iint }_{{S}_{1}}\operatorname{curl}  \;\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}={\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}={\iint }_{{S}_{2}}\operatorname{curl}  \;\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}.$$

Therefore, if ${\iint }_{{S}_{1}}\operatorname{curl}  \;\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}$ is difficult to calculate but ${\iint }_{{S}_{2}}\operatorname{curl}  \;\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}$ is easy to calculate, Stokes’ theorem allows us to calculate the easier surface integral. In Example 6.74, we could have calculated ${\iint }_{S}\operatorname{curl}  \;\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}$ by calculating ${\iint }_{{S}^{\prime }}\operatorname{curl}  \;\mathbf{\text{F}}\cdot  d\mathbf{\text{S}},$ where ${S}^{\prime }$ is the disk enclosed by boundary curve *C* (a much more simple surface with which to work).

Section 6.7 shows that flux integrals of curl vector fields are *surface independent* in the same way that line integrals of gradient fields are path independent. Recall that if **F** is a two-dimensional conservative vector field defined on a simply connected domain, $f$ is a potential function for **F**, and *C* is a curve in the domain of **F**, then ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}$ depends only on the endpoints of *C*. Therefore if *C*′ is any other curve with the same starting point and endpoint as *C* (that is, *C*′ has the same orientation as *C*), then ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}={\int }_{C\prime }\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}.$ In other words, the value of the integral depends on the boundary of the path only; it does not really depend on the path itself.

Analogously, suppose that *S* and *S*′ are surfaces with the same boundary and same orientation, and suppose that **G** is a three-dimensional vector field that can be written as the curl of another vector field **F** (so that **F** is like a “potential field” of **G**). By Section 6.7,

$${\iint }_{S}\mathbf{\text{G}}\cdot  d\mathbf{\text{S}}={\iint }_{S}\operatorname{curl}  \;\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}={\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}={\iint }_{S\prime }\operatorname{curl}  \;\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}={\iint }_{S\prime }\mathbf{\text{G}}\cdot  d\mathbf{\text{S}}.$$

Therefore, the flux integral of **G** does not depend on the surface, only on the boundary of the surface. Flux integrals of vector fields that can be written as the curl of a vector field are surface independent in the same way that line integrals of vector fields that can be written as the gradient of a scalar function are path independent.

**Checkpoint 6.62.** Use Stokes’ theorem to calculate surface integral ${\iint }_{S}\operatorname{curl}  \;\mathbf{\text{F}}\cdot  d\mathbf{\text{S}},$ where $\mathbf{\text{F}}=\langle z,x,y\rangle$ and *S* is the surface as shown in the following figure. The boundary curve, *C*, is oriented clockwise when looking along the positive y-axis.

![A three-dimensional diagram of a surface. One end is an open circle with radius 1 and centered at the origin. It is on the (x, z) plane. The rest of the surface stretches back symmetrically over the y axis. The surface narrows slightly, opens up into a sphere, narrows again, and then ends in another sphere. It looks like a vase lying on its side with an open circular end, a large, spherical body, and a medium sized spherical base.](images/CNX_Calc_Figure_16_07_007.jpg)

**Solution.** $pi$

**Hint.** Parameterize the boundary of *S* and translate to a line integral.

**Example 6.75.** *Calculating a Line Integral.* Calculate the line integral ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}},$ where $\mathbf{\text{F}}=\langle xy,{x}^{2}+{y}^{2}+{z}^{2},yz\rangle$ and *C* is the boundary of the parallelogram with vertices $(0,0,1),(0,1,0),(2,1,-2),$ and $(2,0,-1).$

**Solution.** To calculate the line integral directly, we need to parameterize each side of the parallelogram separately, calculate four separate line integrals, and add the result. This is not overly complicated, but it is time-consuming.

By contrast, let’s calculate the line integral using Stokes’ theorem. Let *S* denote the surface of the parallelogram. Note that *S* is the portion of the graph of $z=1-x-y$ for $(x,y)$ varying over the rectangular region with vertices $(0,0),$ $(0,1),$ $(2,0),$ and $(2,1)$ in the *xy*-plane. Therefore, a parameterization of *S* is $\langle x,y,1-x-y\rangle ,0\le x\le 2,0\le y\le 1.$ The curl of **F** is $\langle -z,0,x\rangle ,$ and Stokes’ theorem and [Section 6.6](chapter_06.md#66-surface-integrals) give

$$\begin{matrix}{\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}} & ={\iint }_{S}\operatorname{curl}  \;\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}\\ & ={\int }_{0}^{2}{\int }_{0}^{1}\operatorname{curl}  \;\mathbf{\text{F}}(x,y)\cdot  ({\mathbf{\text{t}}}_{x}\times {\mathbf{\text{t}}}_{y})dydx\\ & ={\int }_{0}^{2}{\int }_{0}^{1}\langle -(1-x-y)\text{,0,x}\rangle \cdot  (\langle 1,0,-1\rangle \times \langle 0,1,-1\rangle )dydx\\ & ={\int }_{0}^{2}{\int }_{0}^{1}\langle x+y-1,0,x\rangle \cdot  \langle 1,1,1\rangle dydx\\ & \;{\int }_{0}^{2}{\int }_{0}^{1}2x+y-1dydx\\ & =3.\end{matrix}$$

**Checkpoint 6.63.** Use Stokes’ theorem to calculate line integral ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}},$ where $\mathbf{\text{F}}=\langle z,x,y\rangle$ and *C* is oriented clockwise and is the boundary of a triangle with vertices $(0,0,1),(3,0,-2),$ and $(0,1,2).$

**Solution.** $\frac{3}{2}$

**Hint.** This triangle lies in plane $z=1-x+y.$

### Interpretation of Curl

In addition to translating between line integrals and flux integrals, Stokes’ theorem can be used to justify the physical interpretation of curl that we have learned. Here we investigate the relationship between curl and circulation, and we use Stokes’ theorem to state Faraday’s law—an important law in electricity and magnetism that relates the curl of an electric field to the rate of change of a magnetic field.

Recall that if *C* is a closed curve and **F** is a vector field defined on *C*, then the circulation of **F** around *C* is line integral ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}.$ If **F** represents the velocity field of a fluid in space, then the circulation measures the tendency of the fluid to move in the direction of *C*.

Let **F** be a continuous vector field and let ${D}_{r}$ be a small disk of radius *r* with center ${P}_{0}$ (Figure 6.84). If ${D}_{r}$ is small enough, then $(\operatorname{curl}  \;\mathbf{\text{F}})(P)\approx (\operatorname{curl}  \;\mathbf{\text{F}})({P}_{0})$ for all points *P* in ${D}_{r}$ because the curl is continuous. Let ${C}_{r}$ be the boundary circle of ${D}_{r}.$ By Stokes’ theorem,

$${\int }_{{C}_{r}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}={\iint }_{{D}_{r}}\operatorname{curl}  \;\mathbf{\text{F}}\cdot  \mathbf{\text{N}}dS\approx {\iint }_{{D}_{r}}(\operatorname{curl}  \;\mathbf{\text{F}})({P}_{0})\cdot  \mathbf{\text{N}}({P}_{0})dS.$$

![Disk ${D}_{r}$ is a small disk in a continuous vector field.](images/CNX_Calc_Figure_16_07_009.jpg)

The quantity $(\operatorname{curl}  \;\mathbf{\text{F}})({P}_{0})\cdot  \mathbf{\text{N}}({P}_{0})$ is constant, and therefore

$${\iint }_{{D}_{r}}(\operatorname{curl}  \;\mathbf{\text{F}})({P}_{0})\cdot  \mathbf{\text{N}}({P}_{0})dS=pi{r}^{2}[(\operatorname{curl}  \;\mathbf{\text{F}})({P}_{0})\cdot  \mathbf{\text{N}}({P}_{0})].$$

Thus

$${\int }_{{C}_{r}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}\approx pi{r}^{2}[(\operatorname{curl}  \;\mathbf{\text{F}})({P}_{0})\cdot  \mathbf{\text{N}}({P}_{0})],$$

and the approximation gets arbitrarily close as the radius shrinks to zero. Therefore Stokes’ theorem implies that

$$(\operatorname{curl}  \;\mathbf{\text{F}})({P}_{0})\cdot  \mathbf{\text{N}}({P}_{0})=\lim_{r\to {0}^{+}}\frac{1}{pi{r}^{2}}{\int }_{{C}_{r}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}.$$

This equation relates the curl of a vector field to the circulation. Since the area of the disk is $pi{r}^{2},$ this equation says we can view the curl (in the limit) as the circulation per unit area. Recall that if **F** is the velocity field of a fluid, then circulation ${\int }_{{C}_{r}}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}={\int }_{{C}_{r}}\mathbf{\text{F}}\cdot  \mathbf{\text{T}}ds$ is a measure of the tendency of the fluid to move around ${C}_{r}.$ The reason for this is that $\mathbf{\text{F}}\cdot  \mathbf{\text{T}}$ is a component of **F** in the direction of **T**, and the closer the direction of **F** is to **T**, the larger the value of $\mathbf{\text{F}}\cdot  \mathbf{\text{T}}$ (remember that if **a** and **b** are vectors and **b** is fixed, then the dot product $\mathbf{\text{a}}\cdot  \mathbf{\text{b}}$ is maximal when **a** points in the same direction as **b**). Therefore, if **F** is the velocity field of a fluid, then $\operatorname{curl}  \;\mathbf{\text{F}}\cdot  \mathbf{\text{N}}$ is a measure of how the fluid rotates about axis **N**. The effect of the curl is largest about the axis that points in the direction of **N**, because in this case $\operatorname{curl}  \;\mathbf{\text{F}}\cdot  \mathbf{\text{N}}$ is as large as possible.

To see this effect in a more concrete fashion, imagine placing a tiny paddlewheel at point ${P}_{0}$ (Figure 6.85). The paddlewheel achieves its maximum speed when the axis of the wheel points in the direction of curl**F**. This justifies the interpretation of the curl we have learned: curl is a measure of the rotation in the vector field about the axis that points in the direction of the normal vector **N**, and Stokes’ theorem justifies this interpretation.

![To visualize curl at a point, imagine placing a tiny paddlewheel at that point in the vector field.](images/CNX_Calc_Figure_16_07_010.jpg)

Now that we have learned about Stokes’ theorem, we can discuss applications in the area of electromagnetism. In particular, we examine how we can use Stokes’ theorem to translate between two equivalent forms of Faraday’s law. Before stating the two forms of Faraday’s law, we need some background terminology.

Let *C* be a closed curve that models a thin wire. In the context of electric fields, the wire may be moving over time, so we write $C(t)$ to represent the wire. At a given time *t*, curve $C(t)$ may be different from original curve *C* because of the movement of the wire, but we assume that $C(t)$ is a closed curve for all times *t*. Let $D(t)$ be a surface with $C(t)$ as its boundary, and orient $C(t)$ so that $D(t)$ has positive orientation. Suppose that $C(t)$ is in a magnetic field $\mathbf{\text{B}}(t)$ that can also change over time. In other words, **B** has the form

$$\mathbf{\text{B}}(x,y,z)=\langle P(x,y,z),Q(x,y,z),R(x,y,z)\rangle ,$$

where *P, Q,* and *R* can all vary continuously over time. We can produce current along the wire by changing field $\mathbf{\text{B}}(t)$ (this is a consequence of Ampere’s law). Flux $varphi(t)={\iint }_{D(t)}\mathbf{\text{B}}(t)\cdot  d\mathbf{\text{S}}$ creates electric field $\mathbf{\text{E}}(t)$ that does work. The integral form of Faraday’s law states that

$$\text{Work}={\int }_{C(t)}\mathbf{\text{E}}(t)\cdot  d\mathbf{\text{r}}=-\frac{\partial varphi}{\partial t}.$$

In other words, the work done by **E** is the line integral around the boundary, which is also equal to the rate of change of the flux with respect to time. The differential form of Faraday’s law states that

$$\operatorname{curl}  \;\mathbf{\text{E}}=-\frac{\partial \mathbf{\text{B}}}{\partial t}.$$

Using Stokes’ theorem, we can show that the differential form of Faraday’s law is a consequence of the integral form. By Stokes’ theorem, we can convert the line integral in the integral form into surface integral

$$-\frac{\partial varphi}{\partial t}={\int }_{C(t)}\mathbf{\text{E}}(t)\cdot  d\mathbf{\text{r}}={\iint }_{D(t)}\operatorname{curl}  \;\mathbf{\text{E}}(t)\cdot  d\mathbf{\text{S}}.$$

Since $varphi(t)={\iint }_{D(t)}\mathbf{\text{B}}(t)\cdot  d\mathbf{\text{S}},$ then as long as the integration of the surface does not vary with time we also have

$$-\frac{\partial varphi}{\partial t}={\iint }_{D(t)}-\frac{\partial \mathbf{\text{B}}}{\partial t}\cdot  d\mathbf{\text{S}}.$$

Therefore,

$${\iint }_{D(t)}-\frac{\partial \mathbf{\text{B}}}{\partial t}\cdot  d\mathbf{\text{S}}={\iint }_{D(t)}\operatorname{curl}  \;\mathbf{\text{E}}\cdot  d\mathbf{\text{S}}.$$

To derive the differential form of Faraday’s law, we would like to conclude that $\operatorname{curl}  \;\mathbf{\text{E}}=-\frac{\partial \mathbf{\text{B}}}{\partial t}.$ In general, the equation

$${\iint }_{D(t)}-\frac{\partial \mathbf{\text{B}}}{\partial t}\cdot  d\mathbf{\text{S}}={\iint }_{D(t)}\operatorname{curl}  \;\mathbf{\text{E}}\cdot  d\mathbf{\text{S}}$$

is not enough to conclude that $\operatorname{curl}  \;\mathbf{\text{E}}=-\frac{\partial \mathbf{\text{B}}}{\partial t}.$ The integral symbols do not simply “cancel out,” leaving equality of the integrands. To see why the integral symbol does not just cancel out in general, consider the two single-variable integrals ${\int }_{0}^{1}xdx$ and ${\int }_{0}^{1}f(x)dx,$ where

$$f(x)=\{{}_{0,\;1\text{/}2\le x\le 1.}^{1,\;0\le x\le 1\text{/}2}$$

Both of these integrals equal $\frac{1}{2},$ so ${\int }_{0}^{1}xdx={\int }_{0}^{1}f(x)dx.$ However, $x\ne f(x).$ Analogously, with our equation ${\iint }_{D(t)}-\frac{\partial \mathbf{\text{B}}}{\partial t}\cdot  d\mathbf{\text{S}}={\iint }_{D(t)}\operatorname{curl}  \;\mathbf{\text{E}}\cdot  d\mathbf{\text{S}},$ we cannot simply conclude that $\operatorname{curl}  \;\mathbf{\text{E}}=-\frac{\partial \mathbf{\text{B}}}{\partial t}$ just because their integrals are equal. However, in our context, equation ${\iint }_{D(t)}-\frac{\partial \mathbf{\text{B}}}{\partial t}\cdot  d\mathbf{\text{S}}={\iint }_{D(t)}\operatorname{curl}  \;\mathbf{\text{E}}\cdot  d\mathbf{\text{S}}$ is true for *any* region, however small (this is in contrast to the single-variable integrals just discussed). If **F** and **G** are three-dimensional vector fields such that ${\iint }_{s}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}={\iint }_{s}\mathbf{\text{G}}\cdot  d\mathbf{\text{S}}$ for any surface *S*, then it is possible to show that $\mathbf{\text{F}}=\mathbf{\text{G}}$ by shrinking the area of *S* to zero by taking a limit (the smaller the area of *S*, the closer the value of ${\iint }_{s}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}$ to the value of **F** at a point inside *S*). Therefore, we can let area $D(t)$ shrink to zero by taking a limit and obtain the differential form of Faraday’s law:

$$\operatorname{curl}  \;\mathbf{\text{E}}=-\frac{\partial \mathbf{\text{B}}}{\partial t}.$$

In the context of electric fields, the curl of the electric field can be interpreted as the negative of the rate of change of the corresponding magnetic field with respect to time.

**Example 6.76.** *Using Faraday’s Law.* Calculate the curl of electric field **E** if the corresponding magnetic field is constant field $\mathbf{\text{B}}(t)=\langle 1,-4,2\rangle .$

**Solution.** Since the magnetic field does not change with respect to time, $-\frac{\partial \mathbf{\text{B}}}{\partial t}=\mathbf{0}.$ By Faraday’s law, the curl of the electric field is therefore also zero.

**Analysis.** A consequence of Faraday’s law is that the curl of the electric field corresponding to a constant magnetic field is always zero.

**Checkpoint 6.64.** Calculate the curl of electric field **E** if the corresponding magnetic field is $\mathbf{\text{B}}(t)=\langle tx,ty,-2tz\rangle ,0\le t<\infty .$

**Solution.** $\operatorname{curl}  \;\mathbf{\text{E}}=\langle x,y,-2z\rangle$

**Hint.** Use the differential form of Faraday’s law.

### Key Concepts

- Stokes’ theorem relates a flux integral over a surface to a line integral around the boundary of the surface. Stokes’ theorem is a higher dimensional version of Green’s theorem, and therefore is another version of the Fundamental Theorem of Calculus in higher dimensions.
- Stokes’ theorem can be used to transform a difficult surface integral into an easier line integral, or a difficult line integral into an easier surface integral.
- Through Stokes’ theorem, line integrals can be evaluated using the simplest surface with boundary *C*.
- Faraday’s law relates the curl of an electric field to the rate of change of the corresponding magnetic field. Stokes’ theorem can be used to derive Faraday’s law.

### Key Equations

|  |  |
|---|---|
| **Stokes’ theorem** | ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}={\iint }_{S}\operatorname{curl}  \;\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}$ |

### Exercises

For the following exercises, without using Stokes’ theorem, calculate directly both the flux of $\operatorname{curl}  \;\mathbf{\text{F}}\cdot  \mathbf{\text{N}}$ over the given surface and the circulation integral around its boundary, assuming all boundaries have positive orientation.

**1.** $\mathbf{\text{F}}(x,y,z)={y}^{2}\mathbf{\text{i}}+{z}^{2}\mathbf{\text{j}}+{x}^{2}\mathbf{\text{k}}\text{;}$ *S* is the first-octant portion of plane $x+y+z=1.$

**2.** $\mathbf{\text{F}}(x,y,z)=z\mathbf{\text{i}}+x\mathbf{\text{j}}+y\mathbf{\text{k}}\text{;}$ *S* is hemisphere $z={({a}^{2}-{x}^{2}-{y}^{2})}^{1\text{/}2}.$

**Solution.** ${\iint }_{S}(\operatorname{curl}  \;\mathbf{\text{F}}\cdot  \mathbf{\text{N}})dS=pi{a}^{2}$

**3.** $\mathbf{\text{F}}(x,y,z)={y}^{2}\mathbf{\text{i}}+2x\mathbf{\text{j}}+5\mathbf{\text{k}}\text{;}$ *S* is hemisphere $z={(4-{x}^{2}-{y}^{2})}^{1\text{/}2}.$

**4.** $\mathbf{\text{F}}(x,y,z)=z\mathbf{\text{i}}+2x\mathbf{\text{j}}+3y\mathbf{\text{k}}\text{;}$ *S* is upper hemisphere $z=\sqrt{9-{x}^{2}-{y}^{2}}.$

**Solution.** ${\iint }_{S}(\operatorname{curl}  \;\mathbf{\text{F}}\cdot  \mathbf{\text{N}})dS=18pi$

**5.** $\mathbf{\text{F}}(x,y,z)=(x+2z)\mathbf{\text{i}}+(y-x)\mathbf{\text{j}}+(z-y)\mathbf{\text{k}}\text{;}$ *S* is a triangular region with vertices (3, 0, 0), (0, 3/2, 0), and (0, 0, 3).

**6.** $\mathbf{\text{F}}(x,y,z)=2y\mathbf{\text{i}}-6z\mathbf{\text{j}}+3x\mathbf{\text{k}}\text{;}$ *S* is a portion of paraboloid $z=4-{x}^{2}-{y}^{2}$ and is above the *xy*-plane.

**Solution.** ${\iint }_{S}(\operatorname{curl}  \;\mathbf{\text{F}}\cdot  \mathbf{\text{N}})dS=-8pi$

For the following exercises, use Stokes’ theorem to evaluate ${\iint }_{S}(\operatorname{curl}  \;\mathbf{\text{F}}\cdot  \mathbf{\text{N}})dS$ for the vector fields and surface.

**7.** $\mathbf{\text{F}}(x,y,z)=xy\mathbf{\text{i}}-z\mathbf{\text{j}}$ and *S* is the surface of the cube $0\le x\le 1,0\le y\le 1,0\le z\le 1,$ except for the face where $z=0,$ and using the outward unit normal vector.

**8.** $\mathbf{\text{F}}(x,y,z)=xy\mathbf{\text{i}}+{x}^{2}\mathbf{\text{j}}+{z}^{2}\mathbf{\text{k}}\text{;}$ and *S* is the part of paraboloid $z={x}^{2}+{y}^{2}$ below plane $z=y,$ and using the outward normal vector.

**Solution.** ${\iint }_{S}(\operatorname{curl}  \;\mathbf{\text{F}}\cdot  \mathbf{\text{N}})dS=0$

**9.** $\mathbf{\text{F}}(x,y,z)=4y\mathbf{\text{i}}+z\mathbf{\text{j}}+2y\mathbf{\text{k}}$ and *S* is the part of sphere ${x}^{2}+{y}^{2}+{z}^{2}=4$ above plane $z=0,$ and using the outward normal vector

**10.** Use Stokes’ theorem to evaluate $\int_{C}[2x{y}^{2}zdx+2{x}^{2}yzdy+({x}^{2}{y}^{2}-2z)dz],$ where *C* is the curve given by $x=\cos  \;t,y=\sin  \;t,z=\sin  \;t,0\le t\le 2pi,$ traversed in the direction of increasing *t*.

![A vector field in three dimensional space. The arrows are larger the further they are from the x, y plane. The arrows curve up from below the x, y plane and slightly above it. The rest tend to curve down and horizontally. An oval-shaped curve is drawn through the middle of the space.](images/CNX_Calc_Figure_16_07_201.jpg)

**Solution.** ${\int }_{C}\text{F}\cdot  d\mathbf{r}=0$

**11.** **[T]** Use a computer algebraic system (CAS) and Stokes’ theorem to approximate line integral $\int_{C}(ydx+zdy+xdz),$ where *C* is the intersection of plane $x+y=2$ and surface ${x}^{2}+{y}^{2}+{z}^{2}=2(x+y),$ traversed counterclockwise viewed from the origin.

**12.** **[T]** Use a CAS and Stokes’ theorem to approximate line integral $\int_{C}(3ydx+2zdy-5xdz),$ where *C* is the intersection of the *xy*-plane and hemisphere $z=\sqrt{1-{x}^{2}-{y}^{2}},$ traversed counterclockwise viewed from the top—that is, from the positive *z*-axis toward the *xy*-plane.

**Solution.** ${\int }_{s}\text{F}\cdot  d\mathbf{r}=-3\mathrm{π}\approx -9.4248$

**13.** **[T]** Use a CAS and Stokes’ theorem to approximate line integral $\int_{C}[(1+y)zdx+(1+z)xdy+(1+x)ydz],$ where *C* is a triangle with vertices $(1,0,0),$ $(0,1,0),$ and $(0,0,1)$ oriented counterclockwise.

**14.** Use Stokes’ theorem to evaluate ${\iint }_{S}\operatorname{curl}  \;\mathbf{\text{F}}\cdot  d\mathbf{\text{S}},$ where $\mathbf{\text{F}}(x,y,z)={e}^{xy}\cos  \;z\mathbf{\text{i}}+{x}^{2}z\mathbf{\text{j}}+xy\mathbf{\text{k}},$ and *S* is half of sphere $x=\sqrt{1-{y}^{2}-{z}^{2}},$ oriented out toward the positive *x*-axis.

**Solution.** $\iint_{S}\operatorname{curl}  \;\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}=0$

**15.** **[T]** Use a CAS and Stokes’ theorem to evaluate ${\iint }_{S}(\operatorname{curl}  \;\mathbf{\text{F}}\cdot  \mathbf{\text{N}})dS,$ where $\mathbf{\text{F}}(x,y,z)={x}^{2}y\mathbf{\text{i}}+x{y}^{2}\mathbf{\text{j}}+{z}^{3}\mathbf{\text{k}}$ and *S* is the curve of the part of plane $3x+2y+z=6$ above cylinder ${x}^{2}+{y}^{2}=4,$ oriented clockwise when viewed from above.

**16.** **[T]** Use a CAS and Stokes’ theorem to evaluate $\iint_{S}\operatorname{curl}  \;\mathbf{\text{F}}\cdot  d\mathbf{\text{S}},$ where $\mathbf{\text{F}}(x,y,z)=(\sin  (y+z)-y{x}^{2}-\frac{{y}^{3}}{3})\mathbf{\text{i}}+x\;\cos  (y+z)\mathbf{\text{j}}+\cos  (2y)\mathbf{\text{k}}$ and *S* consists of the top and the four sides but not the bottom of the cube with vertices $(\pm 1,\pm 1,\pm 1),$ oriented outward.

**Solution.** ${\iint }_{S}\operatorname{curl}  \;\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}=2.6667$

**17.** **[T]** Use a CAS and Stokes’ theorem to evaluate $\iint_{S}\operatorname{curl}  \;\mathbf{\text{F}}\cdot  d\mathbf{\text{S}},$ where $\mathbf{\text{F}}(x,y,z)={z}^{2}\mathbf{\text{i}}-3xy\mathbf{\text{j}}+{x}^{3}{y}^{3}\mathbf{\text{k}}$ and *S* is the top part of $z=5-{x}^{2}-{y}^{2}$ above plane $z=1,$ and *S* is oriented upward.

**18.** Use Stokes’ theorem to evaluate ${\iint }_{S}(\operatorname{curl}  \;\mathbf{\text{F}}\cdot  \mathbf{\text{N}})dS,$ where $\mathbf{\text{F}}(x,y,z)={z}^{2}\mathbf{\text{i}}+{y}^{2}\mathbf{\text{j}}+x\mathbf{\text{k}}$ and *S* is a triangle with vertices (1, 0, 0), (0, 1, 0) and (0, 0, 1) with upward orientation.

**Solution.** ${\iint }_{S}(\operatorname{curl}  \;\mathbf{\text{F}}\cdot  \mathbf{\text{N}})dS=-\frac{1}{6}$

**19.** Use Stokes’ theorem to evaluate line integral $\int_{C}(zdx+xdy+ydz),$ where *C* is a triangle with vertices (3, 0, 0), (0, 0, 2), and (0, 6, 0) traversed in the given order.

**20.** Use Stokes’ theorem to evaluate $\int_{C}(\frac{1}{2}{y}^{2}dx+zdy+xdz),$ where *C* is the curve of intersection of plane $x+z=1$ and ellipsoid ${x}^{2}+2{y}^{2}+{z}^{2}=1,$ oriented clockwise from the origin.

![A diagram of an intersecting plane and ellipsoid in three dimensional space. There is an orange curve drawn to show the intersection.](images/CNX_Calc_Figure_16_07_202.jpg)

**Solution.** $\int_{C}(\frac{1}{2}{y}^{2}dx+zdy+xdz)=-\frac{pi}{4}$

**21.** Use Stokes’ theorem to evaluate ${\iint }_{S}(\operatorname{curl}  \;\mathbf{\text{F}}\cdot  \mathbf{\text{N}})dS,$ where $\mathbf{\text{F}}(x,y,z)=x\mathbf{\text{i}}+{y}^{2}\mathbf{\text{j}}+z{e}^{xy}\mathbf{\text{k}}$ and *S* is the part of surface $z=1-{x}^{2}-2{y}^{2}$ with $z\ge 0\text{,}\;$ oriented upward.

**22.** Use Stokes’ theorem to evaluate ${\iint }_{S}(\operatorname{curl}  \;\mathbf{\text{F}}\cdot  \mathbf{\text{N}})dS,$ for vector field $\mathbf{\text{F}}(x,y,z)=z\mathbf{\text{i}}+3x\mathbf{\text{j}}+2z\mathbf{\text{k}}$ where *S* is surface $z=1-{x}^{2}-{y}^{2},z\ge 0,$ *C* is boundary circle ${x}^{2}+{y}^{2}=1,$ and *S* is oriented in the positive *z*-direction.

**Solution.** ${\iint }_{S}(\operatorname{curl}  \;\mathbf{\text{F}}\cdot  \mathbf{\text{N}})dS=3pi$

**23.** Use Stokes’ theorem to evaluate ${\iint }_{S}(\operatorname{curl}  \;\mathbf{\text{F}}\cdot  \mathbf{\text{N}})dS,$ for vector field $\mathbf{\text{F}}(x,y,z)=-\frac{3}{2}{y}^{2}\mathbf{\text{i}}-2xy\mathbf{\text{j}}+yz\mathbf{\text{k}}\text{,}$ where *S* is that part of the surface of plane $x+y+z=1$ contained within triangle *C* with vertices (1, 0, 0), (0, 1, 0), and (0, 0, 1), traversed counterclockwise as viewed from above.

**24.** A certain closed path *C* in plane $2x+2y+z=1$ is known to project onto unit circle ${x}^{2}+{y}^{2}=1$ in the *xy*-plane. Let *c* be a constant and let $\mathbf{\text{R}}(x,y,z)=x\mathbf{\text{i}}+y\mathbf{\text{j}}+z\mathbf{\text{k}}.$ Use Stokes’ theorem to evaluate ${\int }_{C}^{}(c\mathbf{\text{k}}\;\times \;\mathbf{\text{R}})\cdot  d\mathbf{\text{r}}.$

**Solution.** ${\int }_{C}^{}(c\mathbf{\text{k}}\;\times \;\mathbf{\text{R}})\cdot  d\text{r}=2pic$

**25.** Use Stokes’ theorem and let *C* be the boundary of surface $z={x}^{2}+{y}^{2}$ with $0\le x\le 2$ and $0\le y\le 1,$ oriented with upward facing normal. Define

$$\mathbf{\text{F}}(x,y,z)=[\sin  ({x}^{3})+xz]\mathbf{\text{i}}+(x-yz)\mathbf{\text{j}}+\cos  ({z}^{4})\mathbf{\text{k}}\;\text{and evaluate}\;{\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}.$$

**26.** Let *S* be hemisphere ${x}^{2}+{y}^{2}+{z}^{2}=4$ with $z\ge 0,$ oriented upward. Let $\mathbf{\text{F}}(x,y,z)={x}^{2}{e}^{yz}\mathbf{\text{i}}+{y}^{2}{e}^{xz}\mathbf{\text{j}}+{z}^{2}{e}^{xy}\mathbf{\text{k}}$ be a vector field. Use Stokes’ theorem to evaluate ${\iint }_{S}\operatorname{curl}  \;\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}.$

**Solution.** ${\iint }_{S}\operatorname{curl}  \;\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}=0$

**27.** Let $\mathbf{\text{F}}(x,y,z)=xy\mathbf{\text{i}}+({e}^{{z}^{2}}+y)\mathbf{\text{j}}+(x+y)\mathbf{\text{k}}$ and let *S* be the graph of function $y=\frac{{x}^{2}}{9}+\frac{{z}^{2}}{9}-1$ with $y\le 0$ oriented so that the normal vector of *S* has a positive *j* component. Use Stokes’ theorem to compute integral ${\iint }_{S}\operatorname{curl}  \;\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}.$

**28.** Use Stokes’ theorem to evaluate ${\int }_{C}\mathbf{F}\cdot  d\mathbf{r}$ where $\mathbf{\text{F}}(x,y,z)=y\mathbf{\text{i}}+z\mathbf{\text{j}}+x\mathbf{\text{k}}$ and *C* is a triangle with vertices (0, 0, 0), (2, 0, 0) and $(0,-2,2)$ oriented counterclockwise when viewed from above.

**Solution.** ${\int }_{C}\mathbf{F}\cdot  d\mathbf{r}=-4$

**29.** Use the surface integral in Stokes’ theorem to calculate the circulation of field **F**, $\mathbf{\text{F}}(x,y,z)={x}^{2}{y}^{3}\mathbf{\text{i}}+\mathbf{\text{j}}+z\mathbf{\text{k}}$ around *C*, which is the intersection of cylinder ${x}^{2}+{y}^{2}=4$ and hemisphere ${x}^{2}+{y}^{2}+{z}^{2}=16,z\ge 0,$ oriented counterclockwise when viewed from above.

![A diagram in three dimensions of a vector field and the intersection of a sylinder and hemisphere. The arrows are horizontal and have negative x components for negative y components and have positive x components for positive y components. The curve of intersection between the hemisphere and cylinder is drawn in blue.](images/CNX_Calc_Figure_16_07_203.jpg)

**30.** Use Stokes’ theorem to compute ${\iint }_{S}\operatorname{curl}  \;\mathbf{\text{F}}\cdot  d\mathbf{\text{S}},$ where $\mathbf{\text{F}}(x,y,z)=\mathbf{\text{i}}+x{y}^{2}\mathbf{\text{j}}+x{y}^{2}\mathbf{\text{k}}$ and *S* is a part of plane $y+z=2$ inside cylinder ${x}^{2}+{y}^{2}=1$ and oriented upward.

![A diagram of a vector field in three dimensional space showing the intersection of a plane and a cylinder. The curve where the plane and cylinder intersect is drawn in blue.](images/CNX_Calc_Figure_16_07_204.jpg)

**Solution.** ${\iint }_{S}\operatorname{curl}  \;\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}=0$

**31.** Use Stokes’ theorem to evaluate ${\iint }_{S}\operatorname{curl}  \;\mathbf{\text{F}}\cdot  d\mathbf{\text{S}},$ where $\mathbf{\text{F}}(x,y,z)=-{y}^{2}\mathbf{\text{i}}+x\mathbf{\text{j}}+{z}^{2}\mathbf{\text{k}}$ and *S* is the part of plane $x+y+z=1$ in the first octant and oriented upward $x\ge 0\text{,}\;y\ge 0\text{,}\;z\ge 0.$

**32.** Let $\mathbf{\text{F}}(x,y,z)=xy\mathbf{\text{i}}+2z\mathbf{\text{j}}-2y\mathbf{\text{k}}$ and let *C* be the intersection of plane $x+z=5$ and cylinder ${x}^{2}+{y}^{2}=9,$ which is oriented counterclockwise when viewed from the top. Compute the line integral of **F** over *C* using Stokes’ theorem.

**Solution.** ${\iint }_{S}\operatorname{curl}  \;\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}=-36pi$

**33.** **[T]** Use a CAS and let $\mathbf{\text{F}}(x,y,z)=x{y}^{2}\mathbf{\text{i}}+(yz-x)\mathbf{\text{j}}+{e}^{yxz}\mathbf{\text{k}}.$ Use Stokes’ theorem to compute the surface integral of curl **F** over surface *S* with inward orientation consisting of cube $[0,1]\;\times \;[0,1]\;\times \;[0,1]$ with the right side missing.

**34.** Let *S* be ellipsoid $\frac{{x}^{2}}{4}+\frac{{y}^{2}}{9}+{z}^{2}=1$ oriented outward and let **F** be a vector field with component functions that have continuous partial derivatives. Compute ${\iint }_{s}\operatorname{curl}  \mathbf{F}\cdot  d\mathbf{S}$

**Solution.** ${\iint }_{S}\operatorname{curl}  \;\text{F}\cdot  d\text{S}=0$

**35.** Let *S* be the part of paraboloid $z=9-{x}^{2}-{y}^{2}$ with $z\ge 0$ oriented upward. Verify Stokes’ theorem for vector field $\mathbf{\text{F}}(x,y,z)=3z\mathbf{\text{i}}+4x\mathbf{\text{j}}+2y\mathbf{\text{k}}.$

**36.** **[T]** Use a CAS and Stokes’ theorem to evaluate ${\int }_{C}\mathbf{F}\cdot  d\mathbf{r}$ if $\mathbf{\text{F}}(x,y,z)=(3z-\sin  \;x)\mathbf{\text{i}}+({x}^{2}+{e}^{y})\mathbf{\text{j}}+({y}^{3}-\cos  \;z)\mathbf{\text{k}}\text{,}$ where *C* is the curve given by $x=\cos  \;t,y=\sin  \;t,z=1;0\le t\le 2pi.$

**Solution.** ${\int }_{C}\mathbf{F}\cdot  d\mathbf{r}=0$

**37.** **[T]** Use a CAS and Stokes’ theorem to evaluate ${\iint }_{S}\operatorname{curl}  \text{F}\cdot  d\text{S}\text{,}$ where $\mathbf{\text{F}}(x,y,z)=2y\mathbf{\text{i}}+{e}^{z}\mathbf{\text{j}}-\arctan  \;x\mathbf{\text{k}}$ with *S* as a portion of paraboloid $z=4-{x}^{2}-{y}^{2}$ cut off by the *xy*-plane oriented upward.

**38.** **[T]** Use a CAS to evaluate ${\iint }_{S}\operatorname{curl}  \mathbf{\text{F}}\cdot  d\mathbf{\text{S}}\text{,}$ where $\mathbf{\text{F}}(x,y,z)=2z\mathbf{\text{i}}+3x\mathbf{\text{j}}+5y\mathbf{\text{k}}$ and ***S*** is the surface parametrically by $\mathbf{\text{r}}(r,theta)=r\;\cos  \;theta\mathbf{\text{i}}+r\;\sin  \;theta\mathbf{\text{j}}+(4-{r}^{2})\mathbf{\text{k}}$ $(0\le theta\le 2pi\text{,}\;0\le r\le 3).$

**Solution.** ${\iint }_{S}\operatorname{curl}  (\mathbf{\text{F}})\cdot  d\mathbf{\text{S}}=84.8230$

**39.** Let *S* be paraboloid $z=a(1-{x}^{2}-{y}^{2}),$ for $z\ge 0,$ where $a>0$ is a real number. Let $\mathbf{\text{F}}=\langle x-y,y+z,z-x\rangle .$ For what value(s) of *a* (if any) does ${\iint }_{S}\operatorname{curl}   \text{F}\cdot  d\mathbf{S}$ have its maximum value?

For the following application exercises, the goal is to evaluate $A={\iint }_{S}\operatorname{curl}   \text{F}\cdot  d\mathbf{S}$ where $\mathbf{\text{F}}=\langle xz,-xz,xy\rangle$ and *S* is the upper half of ellipsoid ${x}^{2}+{y}^{2}+8{z}^{2}=1,\;\text{where}\;z\ge 0.$

**40.** Evaluate a surface integral over a more convenient surface to find the value of *A*.

**Solution.** $A={\iint }_{S}\operatorname{curl}   \text{F}\cdot  d\mathbf{S}=0$

**41.** Evaluate *A* using a line integral.

**42.** Take paraboloid $z={x}^{2}+{y}^{2},$ for $0\le z\le 4,$ and slice it with plane $y=0.$ Let *S* be the surface that remains for $y\ge 0,$ including the planar surface in the *xz*-plane. Let *C* be the semicircle and line segment that bounded the cap of *S* in plane $z=4$ with counterclockwise orientation. Let $\mathbf{\text{F}}=\langle 2z+y,2x+z,2y+x\rangle .$ Evaluate ${\iint }_{S}\operatorname{curl}   \text{F}\cdot  d\mathbf{S}$

![A diagram of a vector field in three dimensional space where a paraboloid with vertex at the origin, plane at y=0, and plane at z=4 intersect. The remaining surface is the half of a paraboloid under z=4 and above y=0.](images/CNX_Calc_Figure_16_07_206.jpg)

**Solution.** ${\iint }_{S}\operatorname{curl}   \text{F}\cdot  d\mathbf{S}=2pi$

For the following exercises, let *S* be the disk enclosed by curve

$C:\mathbf{\text{r}}(t)=\langle \cos  \;phi\;\cos  \;t,\sin  \;t,\sin  \;phi\;\cos  \;t\rangle ,$ for $0\le t\le 2pi,$ where $0\le phi\le \frac{pi}{2}$ is a fixed angle.

**43.** What is the length of *C* in terms of $phi?$

**44.** What is the circulation of *C* of vector field $\mathbf{\text{F}}=\langle -y,-z,x\rangle$ as a function of $phi?$

**Solution.** $C=pi(\cos  \;phi-\sin  \;phi)$

**45.** For what value of $phi$ is the circulation a maximum?

**46.** Circle *C* in plane $x+y+z=8$ has radius 4 and center (2, 3, 3). Evaluate ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}$ for $\mathbf{F}=\langle 0,-z,2y\rangle ,$ where *C* has a counterclockwise orientation when viewed from above.

**Solution.** ${\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}=48pi$

**47.** Velocity field $\mathbf{\text{v}}=\langle 0,1-{x}^{2},0\rangle ,$ for $|x|\le 1\;\text{and}\;|z|\le 1,$ represents a horizontal flow in the *y*-direction. Compute the curl of **v** in a clockwise rotation.

**48.** Evaluate integral ${\iint }_{S}\operatorname{curl}   \text{F}\cdot  d\mathbf{S}$ where $\mathbf{\text{F}}=-xz\mathbf{\text{i}}+yz\mathbf{\text{j}}+xy{e}^{z}\mathbf{\text{k}}$ and *S* is the cap of paraboloid $z=5-{x}^{2}-{y}^{2}$ above plane $z=3,$ and **n** points in the positive *z*-direction on *S*.

**Solution.** ${\iint }_{S}\operatorname{curl}   \text{F}\cdot  d\mathbf{S}=0$

For the following exercises, use Stokes’ theorem to find the circulation of the following vector fields around any smooth, simple closed curve C.

**49.** $\mathbf{\text{F}}=\nabla (x\;\sin  \;y{e}^{z})$

**50.** $\mathbf{\text{F}}=\langle {y}^{2}{z}^{3},2xy{z}^{3},3x{y}^{2}{z}^{2}\rangle$

**Solution.** 0

### Key Terms

- **Stokes’ theorem** — relates the flux integral over a surface *S* to a line integral around the boundary *C* of the surface *S*
- **surface independent** — flux integrals of curl vector fields are surface independent if their evaluation does not depend on the surface but only on the boundary of the surface


## 6.8. The Divergence Theorem


**Learning Objectives.**

- Explain the meaning of the divergence theorem.
- Use the divergence theorem to calculate the flux of a vector field.
- Apply the divergence theorem to an electrostatic field.

We have examined several versions of the Fundamental Theorem of Calculus in higher dimensions that relate the integral around an oriented boundary of a domain to a “derivative” of that entity on the oriented domain. In this section, we state the divergence theorem, which is the final theorem of this type that we will study. The divergence theorem has many uses in physics; in particular, the divergence theorem is used in the field of partial differential equations to derive equations modeling heat flow and conservation of mass. We use the theorem to calculate flux integrals and apply it to electrostatic fields.

### Overview of Theorems

Before examining the divergence theorem, it is helpful to begin with an overview of the versions of the Fundamental Theorem of Calculus we have discussed:

1. **The Fundamental Theorem of Calculus**:
  $${\int }_{a}^{b}{f}^{\prime }(x)dx=f(b)-f(a).$$
  This theorem relates the integral of derivative ${f}^{\prime }$ over line segment $[a,b]$ along the *x*-axis to a difference of $f$ evaluated on the boundary.
2. **The Fundamental Theorem for Line Integrals**:
  $${\int }_{C}\nabla f\cdot  d\mathbf{\text{r}}=f({P}_{1})-f({P}_{0}),$$
  where ${P}_{0}$ is the initial point of *C* and ${P}_{1}$ is the terminal point of *C*. The Fundamental Theorem for Line Integrals allows path *C* to be a path in a plane or in space, not just a line segment on the *x*-axis. If we think of the gradient as a derivative, then this theorem relates an integral of derivative $\nabla f$ over path *C* to a difference of $f$ evaluated on the boundary of *C*.
3. **Green’s theorem, circulation form**:
  $${\iint }_{D}({Q}_{x}-{P}_{y})dA={\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}.$$
  Since ${Q}_{x}-{P}_{y}=\operatorname{curl}  \;\mathbf{\text{F}}\cdot  \mathbf{\text{k}}$ and curl is a derivative of sorts, Green’s theorem relates the integral of derivative curl**F** over planar region *D* to an integral of **F** over the boundary of *D*.
4. **Green’s theorem, flux form**:
  $${\iint }_{D}({P}_{x}+{Q}_{y})dA={\int }_{C}\mathbf{\text{F}}\cdot  \mathbf{\text{N}}ds.$$
  Since ${P}_{x}+{Q}_{y}=\operatorname{div}  \;\mathbf{\text{F}}$ and divergence is a derivative of sorts, the flux form of Green’s theorem relates the integral of derivative div**F** over planar region *D* to an integral of **F** over the boundary of *D*.
5. **Stokes’ theorem**:
  $${\iint }_{S}\operatorname{curl}  \;\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}={\int }_{C}\mathbf{\text{F}}\cdot  d\mathbf{\text{r}}.$$
  If we think of the curl as a derivative of sorts, then Stokes’ theorem relates the integral of derivative curl**F** over surface *S* (not necessarily planar) to an integral of **F** over the boundary of *S*.

### Stating the Divergence Theorem

The divergence theorem follows the general pattern of these other theorems. If we think of divergence as a derivative of sorts, then the *divergence theorem* relates a triple integral of derivative div**F** over a solid to a flux integral of **F** over the boundary of the solid. More specifically, the divergence theorem relates a flux integral of vector field **F** over a closed surface *S* to a triple integral of the divergence of **F** over the solid enclosed by *S*.

> **The Divergence Theorem.** Let *S* be a piecewise, smooth closed surface that encloses solid *E* in space. Assume that *S* is oriented outward, and let **F** be a vector field with continuous partial derivatives on an open region containing *E* (Figure 6.86). Then
> $${\iiint }_{E}\operatorname{div}  \;\mathbf{\text{F}}dV=\iint_{S}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}.$$

![The divergence theorem relates a flux integral across a closed surface *S* to a triple integral over solid *E* enclosed by the surface.](images/CNX_Calc_Figure_16_08_001.jpg)

Recall that the flux form of Green’s theorem states that ${\iint }_{D}\operatorname{div}  \;\mathbf{\text{F}}dA={\int }_{C}\mathbf{\text{F}}\cdot  \mathbf{\text{N}}ds.$ Therefore, the divergence theorem is a version of Green’s theorem in one higher dimension.

The proof of the divergence theorem is beyond the scope of this text. However, we look at an informal proof that gives a general feel for why the theorem is true, but does not prove the theorem with full rigor. This explanation follows the informal explanation given for why Stokes’ theorem is true.

#### Proof

Let *B* be a small box with sides parallel to the coordinate planes inside *E* (Figure 6.87). Let the center of *B* have coordinates $(x,y,z)$ and suppose the edge lengths are $\Delta x,\Delta y,$ and $\Delta z$ (Figure 6.87(b)). The normal vector out of the top of the box is **k** and the normal vector out of the bottom of the box is $-\mathbf{\text{k}}.$ The dot product of $\mathbf{\text{F}}=\langle P,Q,R\rangle$ with **k** is *R* and the dot product with $-\mathbf{\text{k}}$ is $-R.$ The area of the top of the box (and the bottom of the box) $\Delta S$ is $\Delta x\Delta y.$

![(a) A small box *B* inside surface *E* has sides parallel to the coordinate planes. (b) Box *B* has side lengths $\Delta x,\Delta y,$ and $\Delta z$ (c) If we look at the side view of *B*, we see that, since $(x,y,z)$ is the center of the box, to get to the top of the box we must travel a vertical distance of $\Delta z\text{/}2$ up from $(x,y,z).$ Similarly, to get to the bottom of the box we must travel a distance $\Delta z\text{/}2$ down from $(x,y,z).$](images/CNX_Calc_Figure_16_08_002.jpg)

The flux out of the top of the box can be approximated by $R(x,y,z+\frac{\Delta z}{2})\Delta x\Delta y$ (Figure 6.87(c)) and the flux out of the bottom of the box is $-R(x,y,z-\frac{\Delta z}{2})\Delta x\Delta y.$ If we denote the difference between these values as $\Delta R,$ then the net flux in the vertical direction can be approximated by $\Delta R\Delta x\Delta y.$ However,

$$\Delta R\Delta x\Delta y=(\frac{\Delta R}{\Delta z})\Delta x\Delta y\Delta z\approx (\frac{\partial R}{\partial z})\Delta V.$$

Therefore, the net flux in the vertical direction can be approximated by $(\frac{\partial R}{\partial z})\Delta V.$ Similarly, the net flux in the *x*-direction can be approximated by $(\frac{\partial P}{\partial x})\Delta V$ and the net flux in the *y*-direction can be approximated by $(\frac{\partial Q}{\partial y})\Delta V.$ Adding the fluxes in all three directions gives an approximation of the total flux out of the box:

$$\text{Total flux}\approx (\frac{\partial P}{\partial x}+\frac{\partial Q}{\partial y}+\frac{\partial R}{\partial z})\Delta V=\operatorname{div}  \;\mathbf{\text{F}}\Delta V.$$

This approximation becomes arbitrarily close to the value of the total flux as the volume of the box shrinks to zero.

The sum of $\operatorname{div}  \;\mathbf{\text{F}}\Delta V$ over all the small boxes approximating *E* is approximately ${\iiint }_{E}\operatorname{div}  \;\mathbf{\text{F}}dV.$ On the other hand, the sum of $\operatorname{div}  \;\mathbf{\text{F}}\Delta V$ over all the small boxes approximating *E* is the sum of the fluxes over all these boxes. Just as in the informal proof of Stokes’ theorem, adding these fluxes over all the boxes results in the cancelation of a lot of the terms. If an approximating box shares a face with another approximating box, then the flux over one face is the negative of the flux over the shared face of the adjacent box. These two integrals cancel out. When adding up all the fluxes, the only flux integrals that survive are the integrals over the faces approximating the boundary of *E*. As the volumes of the approximating boxes shrink to zero, this approximation becomes arbitrarily close to the flux over *S*.

□

**Example 6.77.** *Verifying the Divergence Theorem.* Verify the divergence theorem for vector field $\mathbf{\text{F}}=\langle x-y,x+z,z-y\rangle$ and surface *S* that consists of cone ${x}^{2}+{y}^{2}={z}^{2},0\le z\le 1,$ and the circular top of the cone (see the following figure). Assume this surface is oriented outward.

![This figure is a vector diagram in three dimensions. The cone x^2 + y^2 = z^2 is shown. Its point is at the origin, and it opens up. There is a cover across the top. The arrows seem to be following the shape of the cone.](images/CNX_Calc_Figure_16_08_003.jpg)

**Solution.** Let *E* be the solid cone enclosed by *S*. To verify the theorem for this example, we show that ${\iiint }_{E}\operatorname{div}  \;\mathbf{\text{F}}dV=\iint_{S}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}$ by calculating each integral separately.

To compute the triple integral, note that $\operatorname{div}  \;\mathbf{\text{F}}={P}_{x}+{Q}_{y}+{R}_{z}=2,$ and therefore the triple integral is

$$\begin{matrix}{\iiint }_{E}\operatorname{div}  \;\mathbf{\text{F}}dV & =2{\iiint }_{E}dV\\ & =2(\text{volume of}\;E).\end{matrix}$$

The volume of a right circular cone is given by $pi{r}^{2}\frac{h}{3}.$ In this case, $h=r=1.$ Therefore,

$${\iiint }_{E}\operatorname{div}  \;\mathbf{\text{F}}dV=2(\text{volume of}\;E)=\frac{2pi}{3}.$$

To compute the flux integral, first note that *S* is piecewise smooth; *S* can be written as a union of smooth surfaces. Therefore, we break the flux integral into two pieces: one flux integral across the circular top of the cone and one flux integral across the remaining portion of the cone. Call the circular top ${S}_{1}$ and the portion under the top ${S}_{2}.$ We start by calculating the flux across the circular top of the cone. Notice that ${S}_{1}$ has parameterization

$$\mathbf{\text{r}}(u,v)=\langle u\;\cos  \;v,u\;\sin  \;v,1\rangle ,0\le u\le 1,0\le v\le 2pi.$$

Then, the tangent vectors are ${\mathbf{\text{t}}}_{u}=\langle \cos  \;v,\sin  \;v,0\rangle$ and ${\mathbf{\text{t}}}_{v}=\langle -u\;\sin  \;v,u\;\cos  \;v,0\rangle .$ Therefore, the flux across ${S}_{1}$ is

$$\begin{matrix}{\iint }_{{S}_{1}}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}} & ={\int }_{0}^{1}{\int }_{0}^{2pi}\mathbf{\text{F}}(\mathbf{\text{r}}(u,v))\cdot  ({\mathbf{\text{t}}}_{u}\;\times \;{\mathbf{\text{t}}}_{v})dA\\ & ={\int }_{0}^{1}{\int }_{0}^{2pi}\langle u\;\cos  \;v-u\;\sin  \;v,u\;\cos  \;v+1,1-u\;\sin  \;v\rangle \cdot  \langle 0,0,u\rangle dvdu\\ & ={\int }_{0}^{1}{\int }_{0}^{2pi}u-{u}^{2}\sin  \;v\;dvdu=pi.\end{matrix}$$

We now calculate the flux over ${S}_{2}.$ A parameterization of this surface is

$$\mathbf{\text{r}}(u,v)=\langle u\;\cos  \;v,u\;\sin  \;v,u\rangle ,0\le u\le 1,0\le v\le 2pi.$$

The tangent vectors are ${\mathbf{\text{t}}}_{u}=\langle \cos  \;v,\sin  \;v,1\rangle$ and ${\mathbf{\text{t}}}_{v}=\langle -u\;\sin  \;v,u\;\cos  \;v,0\rangle ,$ so the cross product is

$${\mathbf{\text{t}}}_{u}\;\times \;{\mathbf{\text{t}}}_{v}=\langle -u\;\cos  \;v,-u\;\sin  \;v,u\rangle .$$

Notice that the negative signs on the *x* and *y* components induce the inward orientation of the cone. Since the surface is oriented outward, we use vector ${\mathbf{\text{t}}}_{v}\;\times \;{\mathbf{\text{t}}}_{u}=\langle u\;\cos  \;v,u\;\sin  \;v,-u\rangle$ in the flux integral. The flux across ${S}_{2}$ is then

$$\begin{matrix}{\iint }_{{S}_{2}}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}} & ={\int }_{0}^{1}{\int }_{0}^{2pi}\mathbf{\text{F}}(\mathbf{\text{r}}(u,v))\cdot  ({\mathbf{\text{t}}}_{v}\;\times \;{\mathbf{\text{t}}}_{u})dA\\ & ={\int }_{0}^{1}{\int }_{0}^{2pi}\langle u\;\cos  \;v-u\;\sin  \;v,u\;\cos  \;v+u,u-u\;\sin  \;v\rangle \cdot  \langle u\;\cos  \;v,u\;\sin  \;v,-u\rangle dvdu\\ & ={\int }_{0}^{1}{\int }_{0}^{2pi}{u}^{2}{\cos  }^{2}v+2{u}^{2}\sin  \;v-{u}^{2}dvdu=-\frac{pi}{3}.\end{matrix}$$

The total flux across *S* is

$${\iint }_{{S}_{2}}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}={\iint }_{{S}_{1}}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}+{\iint }_{{S}_{2}}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}=\frac{2pi}{3}={\iiint }_{E}\operatorname{div}  \;\mathbf{\text{F}}dV,$$

and we have verified the divergence theorem for this example.

**Checkpoint 6.65.** Verify the divergence theorem for vector field $\mathbf{\text{F}}(x,y,z)=\langle x+y+z,y,2x-y\rangle$ and surface *S* given by the cylinder ${x}^{2}+{y}^{2}=1,0\le z\le 3$ plus the circular top and bottom of the cylinder. Assume that *S* is oriented outward.

**Solution.** Both integrals equal $6pi.$

**Hint.** Calculate both the flux integral and the triple integral with the divergence theorem and verify they are equal.

Recall that the divergence of continuous field **F** at point *P* is a measure of the “outflowing-ness” of the field at *P*. If **F** represents the velocity field of a fluid, then the divergence can be thought of as the rate per unit volume of the fluid flowing out less the rate per unit volume flowing in. The divergence theorem confirms this interpretation. To see this, let *P* be a point and let ${B}_{r}$ be a ball of small radius *r* centered at *P* (Figure 6.88). Let ${S}_{r}$ be the boundary sphere of ${B}_{r}.$ Since the radius is small and **F** is continuous, $\operatorname{div}  \;\mathbf{\text{F}}(Q)\approx \operatorname{div}  \;\mathbf{\text{F}}(P)$ for all other points *Q* in the ball. Therefore, the flux across ${S}_{r}$ can be approximated using the divergence theorem:

$${\iint }_{{S}_{r}}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}={\iiint }_{{B}_{r}}\operatorname{div}  \;\mathbf{\text{F}}dV\approx {\iiint }_{{B}_{r}}\operatorname{div}  \;\mathbf{\text{F}}(P)dV.$$

Since $\operatorname{div}  \;\mathbf{\text{F}}(P)$ is a constant,

$${\iiint }_{{B}_{r}}\operatorname{div}  \;\mathbf{\text{F}}(P)dV=\operatorname{div}  \;\mathbf{\text{F}}(P)V({B}_{r}).$$

Therefore, flux ${\iint }_{{S}_{r}}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}$ can be approximated by $\operatorname{div}  \;\mathbf{\text{F}}(P)V({B}_{r}).$ This approximation gets better as the radius shrinks to zero, and therefore

$$\operatorname{div}  \;\mathbf{\text{F}}(P)=\lim_{r\to 0}\frac{1}{V({B}_{r})}{\iint }_{{S}_{r}}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}.$$

This equation says that the divergence at *P* is the net rate of outward flux of the fluid per unit volume.

![Ball ${B}_{r}$ of small radius *r* centered at *P.*](images/CNX_Calc_Figure_16_08_004.jpg)

### Using the Divergence Theorem

The divergence theorem translates between the flux integral of closed surface *S* and a triple integral over the solid enclosed by *S*. Therefore, the theorem allows us to compute flux integrals or triple integrals that would ordinarily be difficult to compute by translating the flux integral into a triple integral and vice versa.

**Example 6.78.** *Applying the Divergence Theorem.* Calculate the surface integral ${\iint }_{S}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}},$ where *S* is cylinder ${x}^{2}+{y}^{2}=1,0\le z\le 2,$ including the circular top and bottom, and $\mathbf{\text{F}}=\langle \frac{{x}^{3}}{3}+yz,\frac{{y}^{3}}{3}-\sin  (xz),z-x-y\rangle .$

**Solution.** We could calculate this integral without the divergence theorem, but the calculation is not straightforward because we would have to break the flux integral into three separate integrals: one for the top of the cylinder, one for the bottom, and one for the side. Furthermore, each integral would require parameterizing the corresponding surface, calculating tangent vectors and their cross product, and using [Section 6.6](chapter_06.md#66-surface-integrals).

By contrast, the divergence theorem allows us to calculate the single triple integral ${\iiint }_{E}\operatorname{div}  \;\mathbf{\text{F}}dV,$ where *E* is the solid enclosed by the cylinder. Using the divergence theorem and converting to cylindrical coordinates, we have

$$\begin{matrix}{\iint }_{s}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}} & ={\iiint }_{E}\operatorname{div}  \;\mathbf{\text{F}}\;dV\\ & ={\iiint }_{E}({x}^{2}+{y}^{2}+1)dV\\ & ={\int }_{0}^{2pi}{\int }_{0}^{1}{\int }_{0}^{2}({r}^{2}+1)r\;dz\;dr\;dtheta\\ & =\frac{3}{2}{\int }_{0}^{2pi}dtheta=3pi.\end{matrix}$$

**Checkpoint 6.66.** Use the divergence theorem to calculate flux integral ${\iint }_{S}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}},$ where *S* is the boundary of the box given by $0\le x\le 2,1\le y\le 4,0\le z\le 1,$ and $\mathbf{\text{F}}=\langle {x}^{2}+yz,y-z,2x+2y+2z\rangle$ (see the following figure).

![This figure is a vector diagram in three dimensions. The box of the figure spans x from 0 to 2; y from 1 to 4; and z from 0 to 1. The vectors point up increasingly with distance from the origin; toward larger x with increasing distance from the origin; and toward smaller y values with increasing height.](images/CNX_Calc_Figure_16_08_006.jpg)

**Solution.** 30

**Hint.** Calculate the corresponding triple integral.

**Example 6.79.** *Applying the Divergence Theorem.* Let $\mathbf{\text{v}}=\langle -\frac{y}{z},\frac{x}{z},0\rangle$ be the velocity field of a fluid. Let *C* be the solid cube given by $1\le x\le 4,2\le y\le 5,1\le z\le 4,$ and let *S* be the boundary of this cube (see the following figure). Find the flow rate of the fluid across *S*.

![Vector field $\mathbf{\text{v}}=\langle -\frac{y}{z},\frac{x}{z},0\rangle .$](images/CNX_Calc_Figure_16_08_007.jpg)

**Solution.** The flow rate of the fluid across *S* is ${\iint }_{S}\mathbf{\text{v}}\cdot  d\mathbf{\text{S}}.$ Before calculating this flux integral, let’s discuss what the value of the integral should be. Based on Figure 6.89, we see that if we place this cube in the fluid (as long as the cube doesn’t encompass the origin), then the rate of fluid entering the cube is the same as the rate of fluid exiting the cube. The field is rotational in nature and, for a given circle parallel to the *xy*-plane that has a center on the *z*-axis, the vectors along that circle are all the same magnitude. That is how we can see that the flow rate is the same entering and exiting the cube. The flow into the cube cancels with the flow out of the cube, and therefore the flow rate of the fluid across the cube should be zero.

To verify this intuition, we need to calculate the flux integral. Calculating the flux integral directly requires breaking the flux integral into six separate flux integrals, one for each face of the cube. We also need to find tangent vectors, compute their cross product, and use [Section 6.6](chapter_06.md#66-surface-integrals). However, using the divergence theorem makes this calculation go much more quickly:

$$\begin{matrix}{\iint }_{S}\mathbf{\text{v}}\cdot  d\mathbf{\text{S}} & ={\iiint }_{C}\operatorname{div}  (\mathbf{\text{v}})dV\\ & ={\iiint }_{C}0\;dV=0.\end{matrix}$$

Therefore the flux is zero, as expected.

**Checkpoint 6.67.** Let $\mathbf{\text{v}}=\langle \frac{x}{z},\frac{y}{z},0\rangle$ be the velocity field of a fluid. Let *C* be the solid cube given by $1\le x\le 4,2\le y\le 5,1\le z\le 4,$ and let *S* be the boundary of this cube (see the following figure). Find the flow rate of the fluid across *S*.

![This is a figure of a diagram of the given vector field in three dimensions. The x components are x/z, the y components are y/z, and the z components are 0.](images/CNX_Calc_Figure_16_08_008.jpg)

**Solution.** $9\;\ln  (16)$

**Hint.** Use the divergence theorem and calculate a triple integral.

Example 6.79 illustrates a remarkable consequence of the divergence theorem. Let *S* be a piecewise, smooth closed surface and let **F** be a vector field defined on an open region containing the surface enclosed by *S*. If **F** has the form $\mathbf{\text{F}}=\langle f(y,z),g(x,z),h(x,y)\rangle ,$ then the divergence of **F** is zero. By the divergence theorem, the flux of **F** across *S* is also zero. This makes certain flux integrals incredibly easy to calculate. For example, suppose we wanted to calculate the flux integral ${\iint }_{S}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}$ where *S* is a cube and

$$\mathbf{\text{F}}=\langle \sin  (y){e}^{yz},{x}^{2}{z}^{2},\cos  (xy){e}^{\sin  \;x}\rangle .$$

Calculating the flux integral directly would be difficult, if not impossible, using techniques we studied previously. At the very least, we would have to break the flux integral into six integrals, one for each face of the cube. But, because the divergence of this field is zero, the divergence theorem immediately shows that the flux integral is zero.

We can now use the divergence theorem to justify the physical interpretation of divergence that we discussed earlier. Recall that if **F** is a continuous three-dimensional vector field and *P* is a point in the domain of **F**, then the divergence of **F** at *P* is a measure of the “outflowing-ness” of **F** at *P*. If **F** represents the velocity field of a fluid, then the divergence of **F** at *P* is a measure of the net flow rate out of point *P* (the flow of fluid out of *P* less the flow of fluid in to *P*). To see how the divergence theorem justifies this interpretation, let ${B}_{r}$ be a ball of very small radius *r* with center *P*, and assume that ${B}_{r}$ is in the domain of **F**. Furthermore, assume that ${B}_{r}$ has a positive, outward orientation. Since the radius of ${B}_{r}$ is small and **F** is continuous, the divergence of **F** is approximately constant on ${B}_{r}.$ That is, if ${P}^{\prime }$ is any point in ${B}_{r},$ then $\operatorname{div}  \;\mathbf{\text{F}}(P)\approx \operatorname{div}  \;\mathbf{\text{F}}({P}^{\prime }).$ Let ${S}_{r}$ denote the boundary sphere of ${B}_{r}.$ We can approximate the flux across ${S}_{r}$ using the divergence theorem as follows:

$$\begin{matrix}{\iint }_{{S}_{r}}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}} & ={\iiint }_{{B}_{r}}\operatorname{div}  \;\mathbf{\text{F}}\;dV\\ & \approx {\iiint }_{{B}_{r}}\operatorname{div}  \;\mathbf{\text{F}}(P)dV\\ & =\operatorname{div}  \;\mathbf{\text{F}}(P)V({B}_{r}).\end{matrix}$$

As we shrink the radius *r* to zero via a limit, the quantity $\operatorname{div}  \;\mathbf{\text{F}}(P)V({B}_{r})$ gets arbitrarily close to the flux. Therefore,

$$\operatorname{div}  \;\mathbf{\text{F}}(P)=\lim_{r\to 0}\frac{1}{V({B}_{r})}{\iint }_{{S}_{r}}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}$$

and we can consider the divergence at *P* as measuring the net rate of outward flux per unit volume at *P*. Since “outflowing-ness” is an informal term for the net rate of outward flux per unit volume, we have justified the physical interpretation of divergence we discussed earlier, and we have used the divergence theorem to give this justification.

### Application to Electrostatic Fields

The divergence theorem has many applications in physics and engineering. It allows us to write many physical laws in both an integral form and a differential form (in much the same way that Stokes’ theorem allowed us to translate between an integral and differential form of Faraday’s law). Areas of study such as fluid dynamics, electromagnetism, and quantum mechanics have equations that describe the conservation of mass, momentum, or energy, and the divergence theorem allows us to give these equations in both integral and differential forms.

One of the most common applications of the divergence theorem is to electrostatic fields. An important result in this subject is *Gauss’ law*. This law states that if *S* is a closed surface in electrostatic field **E**, then the flux of **E** across *S* is the total charge enclosed by *S* (divided by an electric constant). We now use the divergence theorem to justify the special case of this law in which the electrostatic field is generated by a stationary point charge at the origin.

If $(x,y,z)$ is a point in space, then the distance from the point to the origin is $r=\sqrt{{x}^{2}+{y}^{2}+{z}^{2}}.$ Let ${\mathbf{\text{F}}}_{r}$ denote radial vector field ${\mathbf{\text{F}}}_{r}=\frac{1}{{r}^{2}}\langle \frac{x}{r},\frac{y}{r},\frac{z}{r}\rangle .$ The vector at a given position in space points in the direction of unit radial vector $\langle \frac{x}{r},\frac{y}{r},\frac{z}{r}\rangle$ and is scaled by the quantity $1\text{/}{r}^{2}.$ Therefore, the magnitude of a vector at a given point is inversely proportional to the square of the vector’s distance from the origin. Suppose we have a stationary charge of *q* Coulombs at the origin, existing in a vacuum. The charge generates electrostatic field **E** given by

$$\mathbf{\text{E}}=\frac{q}{4pi{epsilon}_{0}}{\mathbf{\text{F}}}_{r},$$

where the approximation ${epsilon}_{0}=8.854\;\times \;{10}^{-12}$ farad (F)/m is an electric constant. (The constant ${epsilon}_{0}$ is a measure of the resistance encountered when forming an electric field in a vacuum.) Notice that **E** is a radial vector field similar to the gravitational field described in [Section 6.1](chapter_06.md#61-vector-fields). The difference is that this field points outward whereas the gravitational field points inward. Because

$$\mathbf{\text{E}}=\frac{q}{4pi{epsilon}_{0}}{\mathbf{\text{F}}}_{r}=\frac{q}{4pi{epsilon}_{0}}(\frac{1}{{r}^{2}}\langle \frac{x}{r},\frac{y}{r},\frac{z}{r}\rangle ),$$

we say that electrostatic fields obey an *inverse-square law*. That is, the electrostatic force at a given point is inversely proportional to the square of the distance from the source of the charge (which in this case is at the origin). Given this vector field, we show that the flux across closed surface *S* is zero if the charge is outside of *S*, and that the flux is $q\text{/}{epsilon}_{0}$ if the charge is inside of *S*. In other words, the flux across *S* is the charge inside the surface divided by constant ${epsilon}_{0}.$ This is a special case of Gauss’ law, and here we use the divergence theorem to justify this special case.

To show that the flux across *S* is the charge inside the surface divided by constant ${epsilon}_{0},$ we need two intermediate steps. First we show that the divergence of ${\mathbf{\text{F}}}_{r}$ is zero and then we show that the flux of ${\mathbf{\text{F}}}_{r}$ across any smooth surface *S* is either zero or $4pi.$ We can then justify this special case of Gauss’ law.

**Example 6.80.** *The Divergence of ${\mathbf{\text{F}}}_{r}$ Is Zero.* Verify that the divergence of ${\mathbf{\text{F}}}_{r}$ is zero where ${\mathbf{\text{F}}}_{r}$ is defined (away from the origin).

**Solution.** Since $r=\sqrt{{x}^{2}+{y}^{2}+{z}^{2}},$ the quotient rule gives us

$$\begin{matrix}\frac{\partial }{\partial x}(\frac{x}{{r}^{3}}) & =\frac{\partial }{\partial x}(\frac{x}{{({x}^{2}+{y}^{2}+{z}^{2})}^{3\text{/}2}})\\ & =\frac{{({x}^{2}+{y}^{2}+{z}^{2})}^{3\text{/}2}-x[\frac{3}{2}{({x}^{2}+{y}^{2}+{z}^{2})}^{1\text{/}2}2x]}{{({x}^{2}+{y}^{2}+{z}^{2})}^{3}}\\ & =\frac{{r}^{3}-3{x}^{2}r}{{r}^{6}}=\frac{{r}^{2}-3{x}^{2}}{{r}^{5}}.\end{matrix}$$

Similarly,

$$\frac{\partial }{\partial y}(\frac{y}{{r}^{3}})=\frac{{r}^{2}-3{y}^{2}}{{r}^{5}}\;\text{and}\;\frac{\partial }{\partial z}(\frac{z}{{r}^{3}})=\frac{{r}^{2}-3{z}^{2}}{{r}^{5}}.$$

Therefore,

$$\begin{matrix}\operatorname{div}  \;{\mathbf{\text{F}}}_{r} & =\frac{{r}^{2}-3{x}^{2}}{{r}^{5}}+\frac{{r}^{2}-3{y}^{2}}{{r}^{5}}+\frac{{r}^{2}-3{z}^{2}}{{r}^{5}}\\ & =\frac{3{r}^{2}-3({x}^{2}+{y}^{2}+{z}^{2})}{{r}^{5}}\\ & =\frac{3{r}^{2}-3{r}^{2}}{{r}^{5}}=0.\end{matrix}$$

Notice that since the divergence of ${\mathbf{\text{F}}}_{r}$ is zero and **E** is ${\mathbf{\text{F}}}_{r}$ scaled by a constant, the divergence of electrostatic field **E** is also zero (except at the origin).

> **Flux across a Smooth Surface.** Let *S* be a connected, piecewise smooth closed surface and let ${\mathbf{\text{F}}}_{r}=\frac{1}{{r}^{2}}\langle \frac{x}{r},\frac{y}{r},\frac{z}{r}\rangle .$ Then,
> $${\iint }_{S}{\mathbf{\text{F}}}_{r}\cdot  d\mathbf{\text{S}}=\begin{cases}0 &  &  & \text{if}\;S\;\text{does not encompass the origin}\\4pi &  &  & \text{if}\;S\;\text{encompasses the origin.}\end{cases}$$

In other words, this theorem says that the flux of ${\mathbf{\text{F}}}_{r}$ across any piecewise smooth closed surface *S* depends only on whether the origin is inside of *S*.

#### Proof

The logic of this proof follows the logic of [Section 6.4](chapter_06.md#64-greens-theorem), only we use the divergence theorem rather than Green’s theorem.

First, suppose that *S* does not encompass the origin. In this case, the solid enclosed by *S* is in the domain of ${\mathbf{\text{F}}}_{r},$ and since the divergence of ${\mathbf{\text{F}}}_{r}$ is zero, we can immediately apply the divergence theorem and find that ${\iint }_{S}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}$ is zero.

Now suppose that *S* does encompass the origin. We cannot just use the divergence theorem to calculate the flux, because the field is not defined at the origin. Let ${S}_{a}$ be a sphere of radius *a* inside of *S* centered at the origin. The outward normal vector field on the sphere, in spherical coordinates, is

$${\mathbf{\text{t}}}_{varphi}\;\times \;{\mathbf{\text{t}}}_{theta}=\langle {a}^{2}\cos  \;theta\;{\sin  }^{2}varphi,{a}^{2}\sin  \;theta\;{\sin  }^{2}varphi,{a}^{2}\sin  \;varphi\;\cos  \;varphi\rangle$$

(see [Section 6.6](chapter_06.md#66-surface-integrals)). Therefore, on the surface of the sphere, the dot product ${\mathbf{\text{F}}}_{r}\cdot  \mathbf{\text{N}}$ (in spherical coordinates) is

$$\begin{matrix}{\mathbf{\text{F}}}_{r}\cdot  \mathbf{\text{N}} & =\langle \frac{\sin  \;varphi\;\cos  \;theta}{{a}^{2}},\frac{\sin  \;varphi\;\sin  \;theta}{{a}^{2}},\frac{\cos  \;varphi}{{a}^{2}}\rangle \cdot  \langle {a}^{2}\cos  \;theta\;{\sin  }^{2}varphi,{a}^{2}\sin  \;theta\;{\sin  }^{2}varphi,{a}^{2}\sin  \;varphi\;\cos  \;varphi\rangle \\ & =\sin  \;varphi(\langle \sin  \;varphi\;\cos  \;theta,\sin  \;varphi\;\sin  \;theta,\cos  \;varphi\rangle \cdot  \langle \sin  \;varphi\;\cos  \;theta,\sin  \;varphi\;\sin  \;theta,\cos  \;varphi\rangle )\\ & =\sin  \;varphi.\end{matrix}$$

The flux of ${\mathbf{\text{F}}}_{r}$ across ${S}_{a}$ is

$${\iint }_{{S}_{a}}{\mathbf{\text{F}}}_{r}\cdot  \mathbf{\text{N}}dS={\int }_{0}^{2pi}{\int }_{0}^{pi}\sin  \;varphidvarphidtheta=4pi.$$

Now, remember that we are interested in the flux across *S*, not necessarily the flux across ${S}_{a}.$ To calculate the flux across *S*, let *E* be the solid between surfaces ${S}_{a}$ and *S*. Then, the boundary of *E* consists of ${S}_{a}$ and *S*. Denote this boundary by $S-{S}_{a}$ to indicate that *S* is oriented outward but now ${S}_{a}$ is oriented inward. We would like to apply the divergence theorem to solid *E.* Notice that the divergence theorem, as stated, can’t handle a solid such as *E* because *E* has a hole. However, the divergence theorem can be extended to handle solids with holes, just as Green’s theorem can be extended to handle regions with holes. This allows us to use the divergence theorem in the following way. By the divergence theorem,

$$\begin{matrix}{\iint }_{S-{S}_{a}}{\mathbf{\text{F}}}_{r}\cdot  d\mathbf{\text{S}} & ={\iint }_{S}{\mathbf{\text{F}}}_{r}\cdot  d\mathbf{\text{S}}-{\iint }_{{S}_{a}}{\mathbf{\text{F}}}_{r}\cdot  d\mathbf{\text{S}}\\ & ={\iiint }_{E}\operatorname{div}  {\mathbf{\text{F}}}_{r}\;dV\\ & ={\iiint }_{E}0dV=0.\end{matrix}$$

Therefore,

$${\iint }_{S}{\mathbf{\text{F}}}_{r}\cdot  d\mathbf{\text{S}}={\iint }_{{S}_{a}}{\mathbf{\text{F}}}_{r}\cdot  d\mathbf{\text{S}}=4pi,$$

and we have our desired result.

□

Now we return to calculating the flux across a smooth surface in the context of electrostatic field $\mathbf{\text{E}}=\frac{q}{4pi{epsilon}_{0}}{\mathbf{\text{F}}}_{r}$ of a point charge at the origin. Let *S* be a piecewise smooth closed surface that encompasses the origin. Then

$$\begin{matrix}{\iint }_{S}\mathbf{\text{E}}\cdot  d\mathbf{\text{S}} & ={\iint }_{S}\frac{q}{4pi{epsilon}_{0}}{\mathbf{\text{F}}}_{r}\cdot  d\mathbf{\text{S}}\\ & =\frac{q}{4pi{epsilon}_{0}}{\iint }_{S}{\mathbf{\text{F}}}_{r}\cdot  d\mathbf{\text{S}}\\ & =\frac{q}{{epsilon}_{0}}.\end{matrix}$$

If *S* does not encompass the origin, then

$${\iint }_{S}\mathbf{\text{E}}\cdot  d\mathbf{\text{S}}=\frac{q}{4pi{epsilon}_{0}}{\iint }_{S}{\mathbf{\text{F}}}_{r}\cdot  d\mathbf{\text{S}}=0.$$

Therefore, we have justified the claim that we set out to justify: the flux across closed surface *S* is zero if the charge is outside of *S*, and the flux is $q\text{/}{epsilon}_{0}$ if the charge is inside of *S*.

This analysis works only if there is a single point charge at the origin. In this case, Gauss’ law says that the flux of **E** across *S* is the total charge enclosed by *S*. Gauss’ law can be extended to handle multiple charged solids in space, not just a single point charge at the origin. The logic is similar to the previous analysis, but beyond the scope of this text. In full generality, Gauss’ law states that if *S* is a piecewise smooth closed surface and *Q* is the total amount of charge inside of *S*, then the flux of **E** across *S* is $Q\text{/}{epsilon}_{0}.$

**Example 6.81.** *Using Gauss’ law.* Suppose we have four stationary point charges in space, all with a charge of 0.002 Coulombs (C). The charges are located at $(0,1,1),(1,1,4),(-1,0,0),\;\text{and}\;(-2,-2,2).$ Let **E** denote the electrostatic field generated by these point charges. If *S* is the sphere of radius 2 oriented outward and centered at the origin, then find ${\iint }_{S}\mathbf{\text{E}}\cdot  d\mathbf{\text{S}}.$

**Solution.** According to Gauss’ law, the flux of **E** across *S* is the total charge inside of *S* divided by the electric constant. Since *S* has radius 2, notice that only two of the charges are inside of *S*: the charge at $(0,1,1)$ and the charge at $(-1,0,0).$ Therefore, the total charge encompassed by *S* is 0.004 and, by Gauss’ law,

$${\iint }_{S}\mathbf{\text{E}}\cdot  d\mathbf{\text{S}}=\frac{0.004}{8.854\;\times \;{10}^{-12}}\approx 4.518\;\times \;{10}^{9}\;\text{V-m}.$$

**Checkpoint 6.68.** Work the previous example for surface *S* that is a sphere of radius 4 centered at the origin, oriented outward.

**Solution.** $\approx 6.777\;\times \;{10}^{9}$

**Hint.** Use Gauss’ law.

### Key Concepts

- The divergence theorem relates a surface integral across closed surface *S* to a triple integral over the solid enclosed by *S*. The divergence theorem is a higher dimensional version of the flux form of Green’s theorem, and is therefore a higher dimensional version of the Fundamental Theorem of Calculus.
- The divergence theorem can be used to transform a difficult flux integral into an easier triple integral and vice versa.
- The divergence theorem can be used to derive Gauss’ law, a fundamental law in electrostatics.

### Key Equations

|  |  |
|---|---|
| **Divergence theorem** | ${\iiint }_{E}\operatorname{div}  \;\mathbf{\text{F}}dV=\iint_{S}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}$ |

### Exercises

For the following exercises, use a computer algebraic system (CAS) and the divergence theorem to evaluate surface integral ${\iint }_{S}^{}\mathbf{\text{F}}\cdot  \mathbf{\text{N}}ds$ for the given choice of **F** and the boundary surface *S.* For each closed surface, assume **N** is the outward unit normal vector.

**1.** **[T]** $\mathbf{\text{F}}(x,y,z)=x\mathbf{\text{i}}+y\mathbf{\text{j}}+z\mathbf{\text{k}};$ *S* is the surface of cube $0\le x\le 1,0\le y\le 1,0<z\le 1.$

**2.** **[T]** $\mathbf{\text{F}}(x,y,z)=(\cos  \;yz)\mathbf{\text{i}}+{e}^{xz}\mathbf{\text{j}}+3{z}^{2}\mathbf{\text{k}}\text{;}$ *S* is the surface of hemisphere $z=\sqrt{4-{x}^{2}-{y}^{2}}$ together with disk ${x}^{2}+{y}^{2}\le 4$ in the *xy*-plane.

**Solution.** ${\int }_{S}^{}\mathbf{\text{F}}\cdot  \mathbf{\text{N}}ds=24pi \approx 75.3982$

**3.** **[T]** $\mathbf{\text{F}}(x,y,z)=({x}^{2}+{y}^{2}-{x}^{2})\mathbf{\text{i}}+{x}^{2}y\mathbf{\text{j}}+3z\mathbf{\text{k}};S$  is the surface of the unit cube $0\le x\le 1,0\le y\le 1,0\le z\le 1$ excluding the face $z=0$.

**4.** **[T]** $\mathbf{\text{F}}(x,y,z)=x\mathbf{\text{i}}+y\mathbf{\text{j}}+z\mathbf{\text{k}}\text{;}$ *S* is the surface of the solid bounded by the parabola $z={x}^{2}+{y}^{2}\;$ and the plane $z=9$.

**Solution.** ${\int }_{S}^{}\mathbf{\text{F}}\cdot  \mathbf{\text{N}}ds=\frac{243\mathrm{π}}{2}\approx 381.704$

**5.** **[T]** $\mathbf{\text{F}}(x,y,z)={x}^{2}\mathbf{\text{i}}+{y}^{2}\mathbf{\text{j}}+{z}^{2}\mathbf{\text{k}}\text{;}$ *S* is the surface of sphere ${x}^{2}+{y}^{2}+{z}^{2}=4.$

**6.** **[T]** $\mathbf{\text{F}}(x,y,z)=x\mathbf{\text{i}}+y\mathbf{\text{j}}+({z}^{2}-1)\mathbf{\text{k}}\text{;}$ *S* is the surface of the solid bounded by cylinder ${x}^{2}+{y}^{2}=4$ and planes $z=0\;\text{and}\;z=1.$

**Solution.** ${\int }_{S}^{}\mathbf{\text{F}}\cdot  \mathbf{\text{N}}ds=12pi \approx 37.6991$

**7.** **[T]** $\mathbf{\text{F}}(x,y,z)=x{y}^{2}\mathbf{\text{i}}+y{z}^{2}\mathbf{\text{j}}+{x}^{2}z\mathbf{\text{k}}\text{;}$ *S* is the surface of the solid bounded above by sphere $rho=2$ and below by cone $phi=\frac{pi}{4}$ in spherical coordinates. (Think of *S* as the surface of an “ice cream cone.”)

**8.** **[T]** $\mathbf{\text{F}}(x,y,z)={x}^{3}\mathbf{\text{i}}+{y}^{3}\mathbf{\text{j}}+3{a}^{2}z\mathbf{\text{k}}\;\text{(constant}\;a>0)\text{;}$ *S* is the surface of the solid bounded by cylinder ${x}^{2}+{y}^{2}={a}^{2}$ and planes $z=0\;\text{and}\;z=1.$

**Solution.** ${\int }_{S}^{}\mathbf{\text{F}}\cdot  \mathbf{\text{N}}ds=\frac{9pi{a}^{4}}{2}$

**9.** **[T]** Surface integral ${\iint }_{S}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}},$ where *S* is the surface of the solid bounded by paraboloid $z={x}^{2}+{y}^{2}$ and plane $z=4,$ and $\mathbf{\text{F}}(x,y,z)=(x+{y}^{2}{z}^{2})\mathbf{\text{i}}+(y+{z}^{2}{x}^{2})\mathbf{\text{j}}+(z+{x}^{2}{y}^{2})\mathbf{\text{k}}$

**10.** Use the divergence theorem to calculate surface integral ${\iint }_{S}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}},$ where $\mathbf{\text{F}}(x,y,z)=({e}^{{y}^{2}})\mathbf{\text{i}}+(y+\sin  ({z}^{2}))\mathbf{\text{j}}+(z-1)\mathbf{\text{k}}$ and *S* is the surface of the solid bounded by the sphere ${x}^{2}+{y}^{2}+{z}^{2}=1\text{,}$ and below by the plane $z=0$.

**Solution.** ${\iint }_{S}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}=\frac{4pi}{3}$

**11.** Use the divergence theorem to calculate surface integral ${\iint }_{S}\mathbf{\text{F}}\cdot  d\mathrm{s},$ where $\mathbf{\text{F}}(x,y,z)={x}^{4}\mathbf{\text{i}}-{x}^{3}{z}^{2}\mathbf{\text{j}}+4x{y}^{2}z\mathbf{\text{k}}$ and $S$ is the surface bounded by cylinder ${x}^{2}+{y}^{2}=1$ and planes $z=x+2$ and $z=0.$

**12.** Use the divergence theorem to calculate surface integral ${\iint }_{S}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}$ when $\mathbf{\text{F}}(x,y,z)={x}^{2}{z}^{3}\mathbf{\text{i}}+2xy{z}^{3}\mathbf{\text{j}}+x{z}^{4}\mathbf{\text{k}}$ and *S* is the surface of the box with vertices $(\pm 1,\pm 2,\pm 3).$

**Solution.** ${\iint }_{S}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}=0$

**13.** Use the divergence theorem to calculate surface integral ${\iint }_{S}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}$ when $\mathbf{\text{F}}(x,y,z)=z\;{\tan  }^{-1}({y}^{2})\mathbf{\text{i}}+{z}^{3}\ln  ({x}^{2}+1)\mathbf{\text{j}}+z\mathbf{\text{k}}$ and *S* is the surface of the solid bounded by the paraboloid ${x}^{2}+{y}^{2}+z=2$ and the plane $z=1$.

**14.** **[T]** Use a CAS and the divergence theorem to calculate flux ${\iint }_{S}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}},$ where $\mathbf{\text{F}}(x,y,z)=({x}^{3}+{y}^{3})\mathbf{\text{i}}+({y}^{3}+{z}^{3})\mathbf{\text{j}}+({z}^{3}+{x}^{3})\mathbf{\text{k}}$ and *S* is a sphere with center (0, 0, 0) and radius 2.

**Solution.** ${\iint }_{S}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}=\frac{384\mathrm{π}}{5}\approx 241.2743$

**15.** Use the divergence theorem to compute the value of flux integral ${\iint }_{S}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}},$ where $\mathbf{\text{F}}(x,y,z)=({y}^{3}+3x)\mathbf{\text{i}}+(xz+y)\mathbf{\text{j}}+[z+{x}^{4}\cos  ({x}^{2}y)]\mathbf{\text{k}}$ and *S* is the surface of the solid bounded by ${x}^{2}+{y}^{2}=1,x\ge 0,y\ge 0,\;\text{and}\;0\le z\le 1.$

![A vector field in three dimensions, with focus on the area with x > 0, y>0, and z>0. A quarter of a cylinder is drawn with center on the z axis. The arrows have positive x, y, and z components; they point away from the origin.](images/CNX_Calc_Figure_16_08_202.jpg)

**16.** Use the divergence theorem to compute flux integral ${\iint }_{S}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}},$ where $\mathbf{\text{F}}(x,y,z)=y\mathbf{\text{j}}-z\mathbf{\text{k}}$ and *S* consists of the union of paraboloid $y={x}^{2}+{z}^{2},0\le y\le 1,$ and disk ${x}^{2}+{z}^{2}\le 1,y=1,$ oriented outward. What is the flux through just the paraboloid?

**Solution.** ${\iint }_{D}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}=$ Net flux $=0$; flux through the paraboloid $=-pi$

**17.** Use the divergence theorem to compute flux integral ${\iint }_{S}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}},$ where $\mathbf{\text{F}}(x,y,z)=x+y\mathbf{\text{j}}+{z}^{4}\mathbf{\text{k}}$ and *S* is a part of cone $z=\sqrt{{x}^{2}+{y}^{2}}$ beneath top plane $z=1,$ oriented downward.

**18.** Use the divergence theorem to calculate surface integral ${\iint }_{S}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}$ for $\mathbf{\text{F}}(x,y,z)={x}^{4}\mathbf{\text{i}}-{x}^{3}{z}^{2}\mathbf{\text{j}}+4x{y}^{2}z\mathbf{\text{k}},$ where *S* is the surface inside the cylinder ${x}^{2}+{y}^{2}=1$ between the planes $z=x+2\;\text{and}\;z=0.$

**Solution.** ${\iint }_{S}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}=\frac{2pi}{3}$

**19.** Consider $\mathbf{\text{F}}(x,y,z)={x}^{2}\mathbf{\text{i}}+xy\mathbf{\text{j}}+(z+1)\mathbf{\text{k}}.$ Let *E* be the solid enclosed by paraboloid $z=4-{x}^{2}-{y}^{2}$ and plane $z=0$ with normal vectors pointing outside *E*. Compute flux ***F*** across the boundary of *E* using the divergence theorem.

For the following exercises, use a CAS along with the divergence theorem to compute the net outward flux for the fields across the given surfaces *S*.

**20.** **[T]** $\mathbf{\text{F}}=\langle x,-2y,3z\rangle ;$ *S* is sphere $\{(x,y,z):{x}^{2}+{y}^{2}+{z}^{2}=6\}.$

**Solution.** $16\sqrt{6}pi$

**21.** **[T]** $\mathbf{\text{F}}=\langle x,2y,z\rangle ;$ *S* is the boundary of the tetrahedron in the first octant formed by plane $x+y+z=1.$

**22.** **[T]** $\mathbf{\text{F}}=\langle y-2x,{x}^{3}-y,{y}^{2}-z\rangle ;$ *S* is sphere $\{(x,y,z):{x}^{2}+{y}^{2}+{z}^{2}=4\}.$

**Solution.** $-\frac{128\mathrm{π}}{3}$

**23.** **[T]** $\mathbf{\text{F}}=\langle x,y,z\rangle ;$ *S* is the surface of paraboloid $z=4-{x}^{2}-{y}^{2},$ for $z\ge 0,$ plus its base in the *xy*-plane.

For the following exercises, use a CAS and the divergence theorem to compute the net outward flux for the vector fields across the boundary of the given regions *D*.

**24.** **[T]** $\mathbf{\text{F}}=\langle z-x,x-y,2y-z\rangle ;$ *D* is the region between spheres of radius 2 and 4 centered at the origin.

**Solution.** $-224\mathrm{π} \approx -703.7168$

**25.** **[T]** $\mathbf{\text{F}}=\frac{\mathbf{\text{r}}}{||\mathbf{\text{r}}||}=\frac{\langle x,y,z\rangle }{\sqrt{{x}^{2}+{y}^{2}+{z}^{2}}};$ *D* is the region between spheres of radius 1 and 2 centered at the origin.

**26.** **[T]** $\mathbf{\text{F}}=\langle {x}^{2},-{y}^{2},{z}^{2}\rangle ;$ *D* is the region in the first octant between planes $z=4-x-y$ and $z=2-x-y.$

**Solution.** 20

**27.** Let $\mathbf{\text{F}}(x,y,z)=2x\mathbf{\text{i}}-3xy\mathbf{\text{j}}+x{z}^{2}\mathbf{\text{k}}.$ Use the divergence theorem to calculate ${\iint }_{S}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}},$ where *S* is the surface of the cube with corners at $(0,0,0),(1,0,0),(0,1,0),$ $(1,1,0),(0,0,1),(1,0,1),(0,1,1),\;\text{and}\;(1,1,1),$ oriented outward.

**28.** Use the divergence theorem to find the outward flux of field $\mathbf{\text{F}}(x,y,z)=({x}^{3}-3y)\mathbf{\text{i}}+(2yz+1)\mathbf{\text{j}}+xyz\mathbf{\text{k}}$ through the cube bounded by planes $x=\pm 1,y=\pm 1,\;\text{and}\;z=\pm 1.$

**Solution.** ${\iint }_{S}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}=8$

**29.** Let $\mathbf{\text{F}}(x,y,z)=2x\mathbf{\text{i}}-3y\mathbf{\text{j}}+5z\mathbf{\text{k}}$ and let *S* be hemisphere $z=\sqrt{9-{x}^{2}-{y}^{2}}$ together with disk ${x}^{2}+{y}^{2}\le 9$ in the *xy*-plane. Use the divergence theorem to calculate ${\iint }_{\mathrm{S}} \mathbf{F} \cdot d\mathbf{S}$.

**30.** Evaluate ${\iint }_{S}\mathbf{\text{F}}\cdot  \mathbf{\text{N}}dS,$ where $\mathbf{\text{F}}(x,y,z)={x}^{2}\mathbf{\text{i}}+xy\mathbf{\text{j}}+{x}^{3}{y}^{3}\mathbf{\text{k}}$ and *S* is the surface consisting of all faces of the tetrahedron bounded by plane $x+y+z=1$ and the coordinate planes, with outward unit normal vector **N**.

![A vector field in three dimensions, with arrows becoming larger the further away from the origin they are, especially in their x components. S is the surface consisting of all faces of the tetrahedron bounded by the plane x + y + z = 1. As such, a portion of the given plane, the (x, y) plane, the (x, z) plane, and the (y, z) plane are shown. The arrows point towards the origin for negative x components, away from the origin for positive x components, down for positive x and negative y components, as well as positive y and negative x components, and for positive x and y components, as well as negative x and negative y components.](images/CNX_Calc_Figure_16_08_204.jpg)

**Solution.** ${\iint }_{S}\mathbf{\text{F}}\cdot  \mathbf{\text{N}}dS=\frac{1}{8}$

**31.** Find the net outward flux of field $\mathbf{\text{F}}=\langle bz-cy,cx-az,ay-bx\rangle$ across any smooth closed surface in ${\mathbf{\text{R}}}^{3},$ where *a*, *b*, and *c* are constants.

**32.** Use the divergence theorem to evaluate ${\iint }_{S}\| \text{R}\| \text{R}\cdot  \mathbf{n}dS,$ where $\mathbf{\text{R}}(x,y,z)=x\mathbf{\text{i}}+y\mathbf{\text{j}}+z\mathbf{\text{k}}$ and *S* is sphere ${x}^{2}+{y}^{2}+{z}^{2}={a}^{2},$ with constant $a>0.$

**Solution.** ${\iint }_{S}\| \text{R}\| \text{R}\cdot  \mathbf{n}dS=4pi{a}^{4}$

**33.** Use the divergence theorem to evaluate ${\iint }_{S}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}},$ where $\mathbf{\text{F}}(x,y,z)={y}^{2}z\mathbf{\text{i}}+{y}^{3}\mathbf{\text{j}}+xz\mathbf{\text{k}}$ and *S* is the boundary of the cube defined by $-1\le x\le 1,-1\le y\le 1,\;\text{and}\;0\le z\le 2.$

**34.** Let *R* be the region defined by ${x}^{2}+{y}^{2}+{z}^{2}\le 1.$ Use the divergence theorem to find ${\iiint }_{R}{z}^{2}dV.$

**Solution.** ${\iiint }_{R}{z}^{2}dV=\frac{4pi}{15}$

**35.** Let *E* be the solid bounded by the *xy*-plane and paraboloid $z=4-{x}^{2}-{y}^{2}$ so that *S* is the surface of the paraboloid piece together with the disk in the *xy*-plane that forms its bottom. If $\mathbf{\text{F}}(x,y,z)=(xz\;\sin  (yz)+{x}^{3})\mathbf{\text{i}}+\cos  (yz)\mathbf{\text{j}}+(3z{y}^{2}-{e}^{{x}^{2}+{y}^{2}})\mathbf{\text{k}},$ find ${\iint }_{S}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}$ using the divergence theorem.

![A vector field in three dimensions with all of the arrows pointing down. They seem to follow the path of the paraboloid drawn opening down with vertex at the origin. S is the surface of this paraboloid and the disk in the (x, y) plane that forms its bottom.](images/CNX_Calc_Figure_16_08_205.jpg)

**36.** Let *E* be the solid unit cube with diagonally opposite corners at the origin and (1, 1, 1), and faces parallel to the coordinate planes. Let *S* be the surface of *E*, oriented with the outward-pointing normal. Use a CAS to find ${\iint }_{S}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}$ using the divergence theorem if $\mathbf{\text{F}}(x,y,z)=2xy\mathbf{\text{i}}+3y{e}^{z}\mathbf{\text{j}}+x\;\sin  \;z\mathbf{\text{k}}.$

**Solution.** ${\iint }_{S}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}=3e-2+\frac{1}{2}\sin  1\approx 6.5759$

**37.** Use the divergence theorem to calculate the flux of $\mathbf{\text{F}}(x,y,z)={x}^{3}\mathbf{\text{i}}+{y}^{3}\mathbf{\text{j}}+{z}^{3}\mathbf{\text{k}}$ through sphere ${x}^{2}+{y}^{2}+{z}^{2}=1.$

**38.** Find ${\iint }_{S}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}},$ where $\mathbf{\text{F}}(x,y,z)=x\mathbf{\text{i}}+y\mathbf{\text{j}}+z\mathbf{\text{k}}$ and *S* is the outwardly oriented surface obtained by removing cube $[1,2]\;\times \;[1,2]\;\times \;[1,2]$ from cube $[0,2]\;\times \;[0,2]\;\times \;[0,2].$

**Solution.** ${\iint }_{S}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}=21$

**39.** Consider radial vector field $\mathbf{\text{F}}=\frac{\mathbf{\text{r}}}{|\mathbf{\text{r}}|}=\frac{\langle x,y,z\rangle }{{({x}^{2}+{y}^{2}+{z}^{2})}^{1\text{/}2}}.$ Compute the surface integral, where *S* is the surface of a sphere of radius *a* centered at the origin.

**40.** Compute the flux of water through parabolic cylinder $S:y={x}^{2},$ from $0\le x\le 2,0\le z\le 3,$ if the velocity vector is $\mathbf{\text{F}}(x,y,z)=3{z}^{2}\mathbf{\text{i}}+6\mathbf{\text{j}}+6xz\mathbf{\text{k}}.$

**Solution.** ${\iint }_{S}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}=72$

**41.** **[T]** Use a CAS to find the flux of vector field $\mathbf{\text{F}}(x,y,z)=z\mathbf{\text{i}}+z\mathbf{\text{j}}+\sqrt{{x}^{2}+{y}^{2}}\mathbf{\text{k}}$ across the portion of hyperboloid ${x}^{2}+{y}^{2}={z}^{2}+1$ between planes $z=0$ and $z=\frac{\sqrt{3}}{3},$ oriented so the unit normal vector points away from the *z*-axis.

**42.** **[T]** Use a CAS to find the flux of vector field $\mathbf{\text{F}}(x,y,z)=({e}^{y}+x)\mathbf{\text{i}}+(3\;\cos  (xz)-y)\mathbf{\text{j}}+z\mathbf{\text{k}}$ through surface *S*, where *S* is given by ${z}^{2}=4{x}^{2}+4{y}^{2}$ from $0\le z\le 4,$ oriented so the unit normal vector points downward.

**Solution.** ${\iint }_{S}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}=-\frac{32\mathrm{π}}{3}\approx -33.5103$

**43.** **[T]** Use a CAS to compute ${\iint }_{S}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}},$ where $\mathbf{\text{F}}(x,y,z)=x\mathbf{\text{i}}+y\mathbf{\text{j}}+2z\mathbf{\text{k}}$ and *S* is the boundary of a part of solid sphere ${x}^{2}+{y}^{2}+{z}^{2}\le 2$ with $0\le z\le 1.$

**44.** Evaluate ${\iint }_{S}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}},$ where $\mathbf{\text{F}}(x,y,z)=bx{y}^{2}\mathbf{\text{i}}+b{x}^{2}y\mathbf{\text{j}}+({x}^{2}+{y}^{2}){z}^{2}\mathbf{\text{k}}$ and *S* is the boundary of the solid cylinder ${x}^{2}+{y}^{2}\le {a}^{2}$ and $0\le z\le b.$

**Solution.** ${\iint }_{S}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}=pi{a}^{4}{b}^{2}$

**45.** **[T]** Use a CAS to calculate the flux of $\mathbf{\text{F}}(x,y,z)=({x}^{3}+y\;\sin  \;z)\mathbf{\text{i}}+({y}^{3}+z\;\sin  \;x)\mathbf{\text{j}}+3z\mathbf{\text{k}}$ across surface *S*, where *S* is the boundary of the solid bounded by hemispheres $z=\sqrt{4-{x}^{2}-{y}^{2}}$ and $z=\sqrt{1-{x}^{2}-{y}^{2}},$ and plane $z=0.$

**46.** Use the divergence theorem to evaluate ${\iint }_{S}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}},$ where $\mathbf{\text{F}}(x,y,z)=xy\mathbf{\text{i}}-\frac{1}{2}{y}^{2}\mathbf{\text{j}}+z\mathbf{\text{k}}$ and *S* is the surface consisting of three pieces: $z=4-3{x}^{2}-3{y}^{2},1\le z\le 4$ on the top; ${x}^{2}+{y}^{2}=1,0\le z\le 1$ on the sides; and $z=0$ on the bottom.

**Solution.** ${\iint }_{S}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}=\frac{5\mathrm{π}}{2}$

**47.** **[T]** Use a CAS and the divergence theorem to evaluate ${\iint }_{S}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}},$ where $\mathbf{\text{F}}(x,y,z)=(2x+y\;\cos  \;z)\mathbf{\text{i}}+({x}^{2}-y)\mathbf{\text{j}}+{y}^{2}z\mathbf{\text{k}}$ and *S* is sphere ${x}^{2}+{y}^{2}+{z}^{2}=4$ orientated outward.

**48.** Use the divergence theorem to evaluate ${\iint }_{S}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}},$ where $\mathbf{\text{F}}(x,y,z)=x\mathbf{\text{i}}+y\mathbf{\text{j}}+z\mathbf{\text{k}}$ and *S* is the boundary of the solid enclosed by paraboloid $y={x}^{2}+{z}^{2}-2,$ cylinder ${x}^{2}+{z}^{2}=1,$ and plane $x+y=2,$ and *S* is oriented outward.

**Solution.** ${\iint }_{S}\mathbf{\text{F}}\cdot  d\mathbf{\text{S}}=\frac{21pi}{2}$

For the following exercises, Fourier’s law of heat transfer states that the heat flow vector **F** at a point is proportional to the negative gradient of the temperature; that is, $\mathbf{\text{F}}=-k\nabla T,$ which means that heat energy flows hot regions to cold regions. The constant $k>0$ is called the *conductivity*, which has metric units of joules per meter per second-kelvin or watts per meter-kelvin. A temperature function for region *D* is given. Use the divergence theorem to find net outward heat flux ${\iint }_{S}\mathbf{\text{F}}\cdot  \mathbf{\text{N}}dS=-k{\iint }_{S}\nabla T\cdot  \mathbf{\text{N}}dS$ across the boundary *S* of *D*, where $k=1.$

**49.** $T(x,y,z)=100+x+2y+z;$ $D=\{(x,y,z):0\le x\le 1,0\le y\le 1,0\le z\le 1\}$

**50.** $T(x,y,z)=100+{e}^{-z};$ $D=\{(x,y,z):0\le x\le 1,0\le y\le 1,0\le z\le 1\}$

**Solution.** ${e}^{-1}-1$

**51.** $T(x,y,z)=100{e}^{-{x}^{2}-{y}^{2}-{z}^{2}};$ *D* is the sphere of radius *a* centered at the origin.

### Chapter Review Exercises

*True or False?* Justify your answer with a proof or a counterexample.

**1.** Vector field $\mathbf{\text{F}}(x,y)={x}^{2}y\mathbf{\text{i}}+{y}^{2}x\mathbf{\text{j}}$ is conservative.

**Solution.** False

**2.** For vector field $\mathbf{\text{F}}(x,y)=P(x,y)\mathbf{\text{i}}+Q(x,y)\mathbf{\text{j}},$ if ${P}_{y}(x,y)={Q}_{x}(x,y)$ in open region $D,$ then ${\int }_{C}Pdx+Qdy=0.$

**3.** The divergence of a vector field is a vector field.

**Solution.** False

**4.** If $\operatorname{curl}  \;\mathbf{\text{F}}=0,$ then $\mathbf{\text{F}}$ is a conservative vector field.

Draw the following vector fields.

**5.** $\mathbf{\text{F}}(x,y)=\frac{1}{2}\mathbf{\text{i}}+2x\mathbf{\text{j}}$

**Solution.**

![A vector field in two dimensions. All quadrants are shown. The arrows are larger the further from the y axis they become. They point up and to the right for positive x values and down and to the right for negative x values. The further from the y axis they are, the steeper the slope they have.](images/CNX_Calc_Figure_16_08_207.jpg)

**6.** $\text{F}(x,y)=\frac{\mathbf{<y,3x>}}{\sqrt{{x}^{2}+{y}^{2}}}$

Are the following the vector fields conservative? If so, find the potential function $f$ such that $\mathbf{\text{F}}=\nabla f.$

**7.** $\mathbf{\text{F}}(x,y)=y\mathbf{\text{i}}+(x-2{e}^{y})\mathbf{\text{j}}$

**Solution.** Conservative, $f(x,y)=xy-2{e}^{y}$

**8.** $\mathbf{\text{F}}(x,y)=(6xy)\mathbf{\text{i}}+(3{x}^{2}-y{e}^{y})\mathbf{\text{j}}$

**9.** $\mathbf{\text{F}}(x,y,z)=(2xy+{z}^{2})\mathbf{\text{i}}+({x}^{2}+2yz)\mathbf{\text{j}}+(2xz+{y}^{2})\mathbf{\text{k}}$

**Solution.** Conservative, $f(x,y,z)={x}^{2}y+{y}^{2}z+{z}^{2}x$

**10.** $\mathbf{\text{F}}(x,y,z)=({e}^{x}y)\mathbf{\text{i}}+({e}^{x}+z)\mathbf{\text{j}}+({e}^{x}+{y}^{2})\mathbf{\text{k}}$

Evaluate the following integrals.

**11.** $\int_{C}{x}^{2}dy+(2x-3xy)dx,$ along $C:y=\frac{1}{2}x$ from (0, 0) to (4, 2)

**Solution.** $-\frac{16}{3}$

**12.** $\int_{C}ydx+x{y}^{2}dy,$ where $C:x=\sqrt{t},y=t-1,0\le t\le 1$

**13.** ${\iint }_{S}x{y}^{2}dS,$ where *S* is surface $z={x}^{2}-y,0\le x\le 1,0\le y\le 4$

**Solution.** $\frac{32\sqrt{2}}{9}(3\sqrt{3}-1)$

Find the divergence and curl for the following vector fields.

**14.** $\mathbf{\text{F}}(x,y,z)=3xyz\mathbf{\text{i}}+xy{e}^{z}\mathbf{\text{j}}-3xy\mathbf{\text{k}}$

**15.** $\mathbf{\text{F}}(x,y,z)={e}^{x}\mathbf{\text{i}}+{e}^{xy}\mathbf{\text{j}}+{e}^{xyz}\mathbf{\text{k}}$

**Solution.** Divergence: ${e}^{x}+x{e}^{xy}+xy{e}^{xyz},$ curl: $xz{e}^{xyz}\mathbf{\text{i}}-yz{e}^{xyz}\mathbf{\text{j}}+y{e}^{xy}\mathbf{\text{k}}$

Use Green’s theorem to evaluate the following integrals.

**16.** $\int_{C}3xydx+2x{y}^{2}dy,$ where *C* is a square with vertices (0, 0), (0, 2), (2, 2) and (2, 0)  oriented counterclockwise.

**17.** ${\int }_{C}3ydx+(x+{e}^{y})dy,$ where *C* is a circle centered at the origin with radius 3

**Solution.** $-18pi$

Use Stokes’ theorem to evaluate ${\iint }_{S}\operatorname{curl}  \;\mathbf{\text{F}}\cdot  d\mathbf{S}.$

**18.** $\mathbf{\text{F}}(x,y,z)=y\mathbf{\text{i}}-x\mathbf{\text{j}}+z\mathbf{\text{k}},$ where $S$ is the upper half of the unit sphere

**19.** $\mathbf{\text{F}}(x,y,z)=y\mathbf{\text{i}}+xyz\mathbf{\text{j}}-2zx\mathbf{\text{k}},$ where $S$ is the upward-facing paraboloid $z={x}^{2}+{y}^{2}$ lying in cylinder ${x}^{2}+{y}^{2}=1$

**Solution.** $-pi$

Use the divergence theorem to evaluate ${\iint }_{S}\mathbf{\text{F}}\cdot  d\mathbf{S}.$

**20.** $\mathbf{\text{F}}(x,y,z)=({x}^{3}y)\mathbf{\text{i}}+(3y-{e}^{x})\mathbf{\text{j}}+(z+x)\mathbf{\text{k}},$ over cube $S$ defined by $-1\le x\le 1,$ $0\le y\le 2,$ $0\le z\le 2$

**21.** $\mathbf{\text{F}}(x,y,z)=(2xy)\mathbf{\text{i}}+(-{y}^{2})\mathbf{\text{j}}+(2{z}^{3})\mathbf{\text{k}},$ where $S$ is bounded by paraboloid $z={x}^{2}+{y}^{2}$ and plane $z=2$

**Solution.** $24pi$

**22.** Find the amount of work performed by a 50-kg woman ascending a helical staircase with radius 2 m and height 100 m. The woman completes five revolutions during the climb. Use 9.8 m/s² as the acceleration due to gravity.

**23.** Find the total mass of a thin wire in the shape of an upper semicircle with radius $\sqrt{2,}$ and a density function of $rho(x,y)=y+{x}^{2}.$

**Solution.** $\sqrt{2}(2\sqrt{2}+pi)=4+pi\sqrt{2}$

**24.** Find the total mass of a thin sheet in the shape of a hemisphere with radius 2 for $z\ge 0$ with a density function $rho(x,y,z)=x+y+z.$

**25.** Use the divergence theorem to compute the value of the flux integral over the unit sphere with $\mathbf{\text{F}}(x,y,z)=3z\mathbf{\text{i}}+2y\mathbf{\text{j}}+2x\mathbf{\text{k}}.$

**Solution.** $8pi\text{/}3$

### Key Terms

- **divergence theorem** — a theorem used to transform a difficult flux integral into an easier triple integral and vice versa
- **Gauss’ law** — if *S* is a piecewise, smooth closed surface in a vacuum and *Q* is the total stationary charge inside of *S*, then the flux of electrostatic field **E** across *S* is $Q\text{/}{epsilon}_{0}$
- **inverse-square law** — the electrostatic force at a given point is inversely proportional to the square of the distance from the source of the charge

