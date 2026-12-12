# Chapter 4. Applications of Derivatives

## 4.0. Introduction


![As a rocket is being launched, at what rate should the angle of a video camera change to continue viewing the rocket? (credit: modification of work by Steve Jurvetson, Wikimedia Commons)](images/CNX_Calc_Figure_04_00_003.jpg)

A rocket is being launched from the ground and cameras are recording the event. A video camera is located on the ground a certain distance from the launch pad. At what rate should the angle of inclination (the angle the camera makes with the ground) change to allow the camera to record the flight of the rocket as it heads upward? (See [Section 4.1](chapter_04.md#41-related-rates).)

A rocket launch involves two related quantities that change over time. Being able to solve this type of problem is just one application of derivatives introduced in this chapter. We also look at how derivatives are used to find maximum and minimum values of functions. As a result, we will be able to solve applied optimization problems, such as maximizing revenue and minimizing surface area. In addition, we examine how derivatives are used to evaluate complicated limits, to approximate roots of functions, and to provide accurate graphs of functions.


## 4.1. Related Rates


**Learning Objectives.**

- Express changing quantities in terms of derivatives.
- Find relationships among the derivatives in a given problem.
- Use the chain rule to find the rate of change of one quantity that depends on the rate of change of other quantities.

We have seen that for quantities that are changing over time, the rates at which these quantities change are given by derivatives. If two related quantities are changing over time, the rates at which the quantities change are related. For example, if a balloon is being filled with air, both the radius of the balloon and the volume of the balloon are increasing. In this section, we consider several problems in which two or more related quantities are changing and we study how to determine the relationship between the rates of change of these quantities.

### Setting up Related-Rates Problems

In many real-world applications, related quantities are changing with respect to time. For example, if we consider the balloon example again, we can say that the rate of change in the volume, $V,$ is related to the rate of change in the radius, $r.$ In this case, we say that $\frac{dV}{dt}$ and $\frac{dr}{dt}$ are *related rates* because *V* is related to *r*. Here we study several examples of related quantities that are changing with respect to time and we look at how to calculate one rate of change given another rate of change.

**Example 4.1.** *Inflating a Balloon.* A spherical balloon is being filled with air at the constant rate of $2{\;\text{cm}}^{3}\text{/}\sec$ (Figure 4.1). How fast is the radius increasing when the radius is $3\;\text{cm}?$

![As the balloon is being filled with air, both the radius and the volume are increasing with respect to time.](images/CNX_Calc_Figure_04_01_001.jpg)

**Solution.** The volume of a sphere of radius $r$ centimeters is

$$V=\frac{4}{3}pi{r}^{3}{\text{cm}}^{3}.$$

Since the balloon is being filled with air, both the volume and the radius are functions of time. Therefore, $t$ seconds after beginning to fill the balloon with air, the volume of air in the balloon is

$$V(t)=\frac{4}{3}pi{[r(t)]}^{3}{\text{cm}}^{3}.$$

Differentiating both sides of this equation with respect to time and applying the chain rule, we see that the rate of change in the volume is related to the rate of change in the radius by the equation

$$V\prime (t)=4pi{[r(t)]}^{2}{r}^{\prime }(t).$$

The balloon is being filled with air at the constant rate of 2 cm³/sec, so $V\prime (t)=2{\;\text{cm}}^{3}\text{/}\sec  .$ Therefore,

$$2{\text{cm}}^{3}\text{/}\sec  =(4pi{[r(t)]}^{2}{\text{cm}}^{2})\cdot  (r\prime (t)\text{cm/s})\text{,}$$

which implies

$$r\prime (t)=\frac{1}{2pi{[r(t)]}^{2}}\;\text{cm/sec}.$$

When the radius $r=3\;\text{cm,}$

$$r\prime (t)=\frac{1}{18pi}\;\text{cm/sec}.$$

**Checkpoint 4.1.** What is the instantaneous rate of change of the radius when $r=6\;\text{cm}?$

**Solution.** $\frac{1}{72pi}\;\text{cm/sec},$ or approximately 0.0044 cm/sec

**Hint.** $\frac{dr}{dt}=\frac{1}{2pi{r}^{2}}$

Before looking at other examples, let’s outline the problem-solving strategy we will be using to solve related-rates problems.

> **Solving a Related-Rates Problem.**
> 1. Assign symbols to all variables involved in the problem. Draw a figure if applicable.
> 2. State, in terms of the variables, the information that is given and the rate to be determined.
> 3. Find an equation relating the variables introduced in step 1.
> 4. Using the chain rule, differentiate both sides of the equation found in step 3 with respect to the independent variable. This new equation will relate the derivatives.
> 5. Substitute all known values into the equation from step 4, then solve for the unknown rate of change.

Note that when solving a related-rates problem, it is crucial not to substitute known values too soon. For example, if the value for a changing quantity is substituted into an equation before both sides of the equation are differentiated, then that quantity will behave as a constant and its derivative will not appear in the new equation found in step 4. We examine this potential error in the following example.

### Examples of the Process

Let’s now implement the strategy just described to solve several related-rates problems. The first example involves a plane flying overhead. The relationship we are studying is between the speed of the plane and the rate at which the distance between the plane and a person on the ground is changing.

**Example 4.2.** *An Airplane Flying at a Constant Elevation.* An airplane is flying overhead at a constant elevation of $4000\;\text{ft}.$ A man is viewing the plane from a position $3000\;\text{ft}$ from the base of a radio tower. The airplane is flying horizontally away from the man. If the plane is flying at the rate of $600\;\text{ft/sec},$ at what rate is the distance between the man and the plane increasing when the plane passes over the radio tower?

**Solution.** Step 1. Draw a picture, introducing variables to represent the different quantities involved.

![An airplane is flying at a constant height of 4000 ft. The distance between the person and the airplane and the person and the place on the ground directly below the airplane are changing. We denote those quantities with the variables $s$ and $x,$ respectively.](images/CNX_Calc_Figure_04_01_002.jpg)

As shown, $x$ denotes the distance between the man and the position on the ground directly below the airplane. The variable $s$ denotes the distance between the man and the plane. Note that both $x$ and $s$ are functions of time. We do not introduce a variable for the height of the plane because it remains at a constant elevation of $4000\;\text{ft}.$ Since an object’s height above the ground is measured as the shortest distance between the object and the ground, the line segment of length 4000 ft is perpendicular to the line segment of length $x$ feet, creating a right triangle.

Step 2. Since $x$ denotes the horizontal distance between the man and the point on the ground below the plane, $dx\text{/}dt$ represents the speed of the plane. We are told the speed of the plane is 600 ft/sec. Therefore, $\frac{dx}{dt}=600$ ft/sec. Since we are asked to find the rate of change in the distance between the man and the plane when the plane is directly above the radio tower, we need to find $ds\text{/}dt$ when $x=3000\;\text{ft}.$

Step 3. From the figure, we can use the Pythagorean theorem to write an equation relating $x$ and $s\text{:}$

$${[x(t)]}^{2}+{4000}^{2}={[s(t)]}^{2}.$$

Step 4. Differentiating this equation with respect to time and using the fact that the derivative of a constant is zero, we arrive at the equation

$$x\frac{dx}{dt}=s\frac{ds}{dt}.$$

Step 5. Find the rate at which the distance between the man and the plane is increasing when the plane is directly over the radio tower. That is, find $\frac{ds}{dt}$ when $x=3000\;\text{ft}.$ Since the speed of the plane is $600\;\text{ft/sec},$ we know that $\frac{dx}{dt}=600\;\text{ft/sec}.$ We are not given an explicit value for $s;$ however, since we are trying to find $\frac{ds}{dt}$ when $x=3000\;\text{ft},$ we can use the Pythagorean theorem to determine the distance $s$ when $x=3000$ and the height is $4000\;\text{ft}.$ Solving the equation

$${3000}^{2}+{4000}^{2}={s}^{2}$$

for $s,$ we have $s=5000\;\text{ft}$ at the time of interest. Using these values, we conclude that $ds\text{/}dt$ is a solution of the equation

$$(3000)(600)=(5000)\cdot  \frac{ds}{dt}.$$

Therefore,

$$\frac{ds}{dt}=\frac{3000\cdot  600}{5000}=360\;\text{ft/sec}.$$

*Note*: When solving related-rates problems, it is important not to substitute values for the variables too soon. For example, in step 3, we related the variable quantities $x(t)$ and $s(t)$ by the equation

$${[x(t)]}^{2}+{4000}^{2}={[s(t)]}^{2}.$$

Since the plane remains at a constant height, it is not necessary to introduce a variable for the height, and we are allowed to use the constant 4000 to denote that quantity. However, the other two quantities are changing. If we mistakenly substituted $x(t)=3000$ into the equation before differentiating, our equation would have been

$${3000}^{2}+{4000}^{2}={[s(t)]}^{2}.$$

After differentiating, our equation would become

$$0=s(t)\frac{ds}{dt}.$$

As a result, we would incorrectly conclude that $\frac{ds}{dt}=0.$

**Checkpoint 4.2.** What is the speed of the plane if the distance between the person and the plane is increasing at the rate of $300\;\text{ft/sec}?$

**Solution.** $500\;\text{ft/sec}$

**Hint.** $\frac{ds}{dt}=300\;\text{ft/sec}$

We now return to the problem involving the rocket launch from the beginning of the chapter.

**Example 4.3.** *Chapter Opener: A Rocket Launch.* ![(credit: modification of work by Steve Jurvetson, Wikimedia Commons)](images/CNX_Calc_Figure_04_01_007.jpg)

A rocket is launched so that it rises vertically. A camera is positioned $5000\;\text{ft}$ from the launch pad. When the rocket is $1000\;\text{ft}$ above the launch pad, its velocity is $600\;\text{ft/sec}.$ Find the necessary rate of change of the camera’s angle as a function of time so that it stays focused on the rocket.

**Solution.** Step 1. Draw a picture introducing the variables.

![A camera is positioned 5000 ft from the launch pad of the rocket. The height of the rocket and the angle of the camera are changing with respect to time. We denote those quantities with the variables $h$ and $theta,$ respectively.](images/CNX_Calc_Figure_04_01_003.jpg)

Let $h$ denote the height of the rocket above the launch pad and $theta$ be the angle between the camera lens and the ground.

Step 2. We are trying to find the rate of change in the angle of the camera with respect to time when the rocket is 1000 ft off the ground. That is, we need to find $\frac{dtheta}{dt}$ when $h=1000\;\text{ft}.$ At that time, we know the velocity of the rocket is $\frac{dh}{dt}=600\;\text{ft/sec}.$

Step 3. Now we need to find an equation relating the two quantities that are changing with respect to time: $h$ and $theta.$ How can we create such an equation? Using the fact that we have drawn a right triangle, it is natural to think about trigonometric functions. Recall that $\tan  \;theta$ is the ratio of the length of the opposite side of the triangle to the length of the adjacent side. Thus, we have

$$\tan  \;theta=\frac{h}{5000}.$$

This gives us the equation

$$h=5000\;\tan  \;theta.$$

Step 4. Differentiating this equation with respect to time $t,$ we obtain

$$\frac{dh}{dt}=5000\;{\sec  }^{2}theta\;\frac{dtheta}{dt}.$$

Step 5. We want to find $\frac{dtheta}{dt}$ when $h=1000\;\text{ft}.$ At this time, we know that $\frac{dh}{dt}=600\;\text{ft/sec}.$ We need to determine ${\sec  }^{2}theta.$ Recall that $\sec  \;theta$ is the ratio of the length of the hypotenuse to the length of the adjacent side. We know the length of the adjacent side is $5000\;\text{ft}.$ To determine the length of the hypotenuse, we use the Pythagorean theorem, where the length of one leg is $5000\;\text{ft},$ the length of the other leg is $h=1000\;\text{ft},$ and the length of the hypotenuse is $c$ feet as shown in the following figure.

![A right triangle has one angle with measure θ. The hypotenuse is c, the side length opposite the angle with measure θ is 1000, and the side adjacent to the angle with measure θ is 5000.](images/CNX_Calc_Figure_04_01_005.jpg)

We see that

$${1000}^{2}+{5000}^{2}={c}^{2}$$

and we conclude that the hypotenuse is

$$c=1000\sqrt{26}\;\text{ft}.$$

Therefore, when $h=1000,$ we have

$${\sec  }^{2}theta={(\frac{1000\sqrt{26}}{5000})}^{2}=\frac{26}{25}.$$

Recall from step 4 that the equation relating $\frac{dtheta}{dt}$ to our known values is

$$\frac{dh}{dt}=5000\;{\sec  }^{2}theta\;\frac{dtheta}{dt}.$$

When $h=1000\;\text{ft},$ we know that $\frac{dh}{dt}=600\;\text{ft/sec}$ and ${\sec  }^{2}theta=\frac{26}{25}.$ Substituting these values into the previous equation, we arrive at the equation

$$600=5000(\frac{26}{25})\frac{dtheta}{dt}\text{.}$$

Therefore, $\frac{dtheta}{dt}=\frac{3}{26}\;\text{rad/sec}.$

**Checkpoint 4.3.** What rate of change is necessary for the elevation angle of the camera if the camera is placed on the ground at a distance of $4000\;\text{ft}$ from the launch pad and the velocity of the rocket is 500 ft/sec when the rocket is $2000\;\text{ft}$ off the ground?

**Solution.** $\frac{1}{10}\;\text{rad/sec}$

**Hint.** Find $\frac{dtheta}{dt}$ when $h=2000\;\text{ft}.$ At that time, $\frac{dh}{dt}=500\;\text{ft/sec}.$

In the next example, we consider water draining from a cone-shaped funnel. We compare the rate at which the level of water in the cone is decreasing with the rate at which the volume of water is decreasing.

**Example 4.4.** *Water Draining from a Funnel.* Water is draining from the bottom of a cone-shaped funnel at the rate of $0.0{3\;\text{ft}}^{3}\text{/sec}.$ The height of the funnel is 2 ft and the radius at the top of the funnel is $1\;\text{ft}.$ At what rate is the height of the water in the funnel changing when the height of the water is $\frac{1}{2}\;\text{ft}?$

**Solution.** Step 1: Draw a picture introducing the variables.

![Water is draining from a funnel of height 2 ft and radius 1 ft. The height of the water and the radius of water are changing over time. We denote these quantities with the variables $h$ and $r,$ respectively.](images/CNX_Calc_Figure_04_01_004.jpg)

Let $h$ denote the height of the water in the funnel, $r$ denote the radius of the water at its surface, and $V$ denote the volume of the water.

Step 2: We need to determine $\frac{dh}{dt}$ when $h=\frac{1}{2}\;\text{ft}.$ We know that $\frac{dV}{dt}=-0.03\;{\text{ft}}^{3}\text{/sec}.$

Step 3: The volume of water in the cone is

$$V=\frac{1}{3}pi{r}^{2}h.$$

From the figure, we see that we have similar triangles. Therefore, the ratio of the sides in the two triangles is the same. Therefore, $\frac{r}{h}=\frac{1}{2}$ or $r=\frac{h}{2}.$ Using this fact, the equation for volume can be simplified to

$$V=\frac{1}{3}pi{(\frac{h}{2})}^{2}h=\frac{pi}{12}\;{h}^{3}.$$

Step 4: Applying the chain rule while differentiating both sides of this equation with respect to time $t,$ we obtain

$$\frac{dV}{dt}=\frac{pi}{4}\;{h}^{2}\frac{dh}{dt}.$$

Step 5: We want to find $\frac{dh}{dt}$ when $h=\frac{1}{2}\;\text{ft}.$ Since water is leaving at the rate of $0.0{3\;\text{ft}}^{3}\text{/sec},$ we know that $\frac{dV}{dt}=-0.03{\;\text{ft}}^{3}\text{/sec}.$ Therefore,

$$-0.03=\frac{pi}{4}{(\frac{1}{2})}^{2}\frac{dh}{dt},$$

which implies

$$-0.03=\frac{pi}{16}\;\frac{dh}{dt}.$$

It follows that

$$\frac{dh}{dt}=-\frac{0.48}{pi}=-0.153\;\text{ft/sec}.$$

**Checkpoint 4.4.** At what rate is the height of the water changing when the height of the water is $\frac{1}{4}\;\text{ft}?$

**Solution.** $-0.61\;\text{ft/sec}$

**Hint.** We need to find $\frac{dh}{dt}$ when $h=\frac{1}{4}.$

### Key Concepts

- To solve a related rates problem, first draw a picture that illustrates the relationship between the two or more related quantities that are changing with respect to time.
- In terms of the quantities, state the information given and the rate to be found.
- Find an equation relating the quantities.
- Use differentiation, applying the chain rule as necessary, to find an equation that relates the rates.
- Be sure not to substitute a variable quantity for one of the variables until after finding an equation relating the rates.

### Exercises

For the following exercises, find the quantities for the given equation.

**1.** Find $\frac{dy}{dt}$ at $x=1$ and $y={x}^{2}+3$ if $\frac{dx}{dt}=4.$

**Solution.** $8$

**2.** Find $\frac{dx}{dt}$ at $x=-2$ and $y=2{x}^{2}+1$ if $\frac{dy}{dt}=-1.$

**3.** Find $\frac{dz}{dt}$ at $(x,y)=(1,3)$ and ${z}^{2}={x}^{2}+{y}^{2}$ if $\frac{dx}{dt}=4$ and $\frac{dy}{dt}=3.$

**Solution.** $\pm \frac{13}{\sqrt{10}}$

For the following exercises, sketch the situation if necessary and used related rates to solve for the quantities.

**4.** **[T]** If two electrical resistors are connected in parallel, the total resistance (measured in ohms, denoted by the Greek capital letter omega, $\Omega )$ is given by the equation $\frac{1}{R}=\frac{1}{{R}_{1}}+\frac{1}{{R}_{2}}.$ If ${R}_{1}$ is increasing at a rate of $0.5\;\Omega \text{/}\min$ and ${R}_{2}$ decreases at a rate of $1.1\Omega \text{/min},$ at what rate does the total resistance change when ${R}_{1}=20\Omega$ and ${R}_{2}=50\Omega$?

**5.** A 10-ft ladder is leaning against a wall. If the top of the ladder slides down the wall at a rate of 2 ft/sec, how fast is the bottom moving along the ground when the bottom of the ladder is 5 ft from the wall?

![A right triangle is formed by a ladder leaning up against a brick wall. The ladder forms the hypotenuse and is 10 ft long.](images/CNX_Calc_Figure_04_01_201.jpg)

**Solution.** $2\sqrt{3}$ ft/sec

**6.** A 25-ft ladder is leaning against a wall. If we push the ladder toward the wall at a rate of 1 ft/sec, and the bottom of the ladder is initially $20\;\text{ft}$ away from the wall, how fast does the ladder move up the wall $5\;\sec$ after we start pushing?

**7.** Two airplanes are flying in the air at the same height: airplane *A* is flying east at 250 mi/h and airplane *B* is flying north at $300\;\text{mi/h}.$ If they are both heading to the same airport, located 30 miles east of airplane *A* and 40 miles north of airplane *B*, at what rate is the distance between the airplanes changing?

![A right triangle is formed by two airplanes A and B moving perpendicularly to each other. The hypotenuse is the distance between planes A and B. The other sides are extensions of each plane’s path until they meet.](images/CNX_Calc_Figure_04_01_202.jpg)

**Solution.** The distance is decreasing at $390\;\text{mi/h}.$

**8.** You and a friend are riding your bikes to a restaurant that you think is east; your friend thinks the restaurant is north. You both leave from the same point, with you riding at 16 mph east and your friend riding $12\;\text{mph}$ north. After you traveled $4\;\text{mi,}$ at what rate is the distance between you changing?

**9.** Two buses are driving along parallel freeways that are $5\;\text{mi}$ apart, one heading east and the other heading west. Assuming that each bus drives a constant $55\;\text{mph,}$ find the rate at which the distance between the buses is changing when they are $13\;\text{mi}$ apart, heading toward each other.

**Solution.** The distance between them shrinks at a rate of $\frac{1320}{13}\approx 101.5\;\text{mph}.$

**10.** A 6-ft-tall person walks away from a 10-ft lamppost at a constant rate of $3\;\text{ft/sec}.$ What is the rate that the tip of the shadow moves away from the pole when the person is $10\;\text{ft}$ away from the pole?

![A lamppost is shown that is 10 ft high. To its right, there is a person who is 6 ft tall. There is a line from the top of the lamppost that touches the top of the person’s head and then continues to the ground. The length from the end of this line to where the lamppost touches the ground is 10 + x. The distance from the lamppost to the person on the ground is 10, and the distance from the person to the end of the line is x.](images/CNX_Calc_Figure_04_01_203.jpg)

**11.** Using the previous problem, what is the rate at which the tip of the shadow moves away from the person when the person is 10 ft from the pole?

**Solution.** $\frac{9}{2}$ ft/sec

**12.** A 5-ft-tall person walks toward a wall at a rate of 2 ft/sec. A spotlight is located on the ground 40 ft from the wall. How fast does the height of the person’s shadow on the wall change when the person is 10 ft from the wall?

**13.** Using the previous problem, what is the rate at which the shadow changes when the person is 10 ft from the wall, if the person is walking away from the wall at a rate of 2 ft/sec?

**Solution.** It grows at a rate $\frac{4}{9}$ ft/sec

**14.** A helicopter starting on the ground is rising directly into the air at a rate of 25 ft/sec. You are running on the ground starting directly under the helicopter at a rate of 10 ft/sec. Find the rate of change of the distance between the helicopter and yourself after 5 sec.

**15.** Using the previous problem, what is the rate at which the distance between you and the helicopter is changing when the helicopter has risen to a height of 60 ft in the air, assuming that, initially, it was 30 ft above you?

**Solution.** The distance is increasing at $\frac{(135\sqrt{26})}{26}$ ft/sec

For the following exercises, draw and label diagrams to help solve the related-rates problems.

**16.** The side of a cube increases at a rate of $\frac{1}{2}$ m/sec. Find the rate at which the volume of the cube increases when the side of the cube is 4 m.

**17.** The volume of a cube decreases at a rate of 10 m³/s. Find the rate at which the side of the cube changes when the side of the cube is 2 m.

**Solution.** $-\frac{5}{6}$ m/sec

**18.** The radius of a circle increases at a rate of $2$ m/sec. Find the rate at which the area of the circle increases when the radius is 5 m.

**19.** The radius of a sphere decreases at a rate of $3$ m/sec. Find the rate at which the surface area decreases when the radius is 10 m.

**Solution.** $240pi$ m²/sec

**20.** The radius of a sphere increases at a rate of $1$ m/sec. Find the rate at which the volume increases when the radius is $20$ m.

**21.** The radius of a sphere is increasing at a rate of 9 cm/sec. Find the radius of the sphere when the volume and the radius of the sphere are increasing at the same numerical rate.

**Solution.** $\frac{1}{2\sqrt{pi}}$ cm

**22.** The base of a triangle is shrinking at a rate of 1 cm/min and the height of the triangle is increasing at a rate of 5 cm/min. Find the rate at which the area of the triangle changes when the height is 22 cm and the base is 10 cm.

**23.** A triangle has two constant sides of length 3 ft and 5 ft. The angle between these two sides is increasing at a rate of 0.1 rad/sec. Find the rate at which the area of the triangle is changing when the angle between the two sides is $pi\text{/}6.$

**Solution.** The area is increasing at a rate $\frac{(3\sqrt{3})}{8}\;{\text{ft}}^{2}\text{/sec.}$

**24.** A triangle has a height that is increasing at a rate of 2 cm/sec and its area is increasing at a rate of 4 cm²/sec. Find the rate at which the base of the triangle is changing when the height of the triangle is 4 cm and the area is 20 cm².

For the following exercises, consider a right cone that is leaking water. The dimensions of the conical tank are a height of 16 ft and a radius of 5 ft.

**25.** How fast does the depth of the water change when the water is 10 ft high if the cone leaks water at a rate of 10 ft³/min?

**Solution.** The depth of the water decreases at $\frac{128}{125pi}$ ft/min.

**26.** Find the rate at which the surface area of the water changes when the water is 10 ft high if the cone leaks water at a rate of 10 ft³/min.

**27.** If the water level is decreasing at a rate of 3 in/min when the depth of the water is 8 ft, determine the rate at which water is leaking out of the cone.

**Solution.** The volume is decreasing at a rate of $\frac{(25pi)}{16}{\text{ft}}^{3}\text{/min}.$

**28.** A vertical cylinder is leaking water at a rate of 1 ft³/sec. If the cylinder has a height of 10 ft and a radius of 1 ft, at what rate is the height of the water changing when the height is 6 ft?

**29.** A vertical cylinder is leaking water but you are unable to determine at what rate. The cylinder has a height of 2 m and a radius of 2 m. Find the rate at which the water is leaking out of the cylinder if the rate at which the height is decreasing is 10 cm/min when the height is 1 m.

**Solution.** The water flows out at rate $\frac{(2pi)}{5}\;{\text{m}}^{3}\text{/min.}$

**30.** A trough has ends shaped like isosceles triangles, with width 3 m and height 4 m, and the trough is 10 m long. Water is being pumped into the trough at a rate of $5\;{\text{m}}^{3}\text{/min}.$ At what rate does the height of the water change when the water is 1 m deep?

![A trough is shown with ends shaped like isosceles triangles. These triangles have width 3 and height 4. The trough is made up of rectangles that are of length 10. There is some water in the trough.](images/CNX_Calc_Figure_04_01_204.jpg)

**31.** A tank is shaped like an upside-down square pyramid, with base of 4 m by 4 m and a height of 12 m (see the following figure). How fast does the height increase when the water is 2 m deep if water is being pumped in at a rate of $\frac{2}{3}$ m³/sec?

![An upside-down square pyramid is shown with square side lengths 4 and height 12. There is an unspecified amount of water inside the shape.](images/CNX_Calc_Figure_04_01_205.jpg)

**Solution.** $\frac{3}{2}$ m/sec

For the following problems, consider a pool shaped like the bottom half of a sphere, that is being filled at a rate of 25 ft³/min. The radius of the pool is 10 ft. The formula for the volume of a partial hemisphere is $V=\frac{pih}{6}(3{r}^{2}+{h}^{2})$ where $h$ is the height of the water and $r$ is the radius of the water.

**32.** Find the rate at which the depth of the water is changing when the water has a depth of 5 ft.

**33.** Find the rate at which the depth of the water is changing when the water has a depth of 1 ft.

**Solution.** $\frac{25}{19pi}$ ft/min

**34.** If the height is increasing at a rate of 1 in./min when the depth of the water is 2 ft, find the rate at which water is being pumped in.

**35.** Gravel is being unloaded from a truck and falls into a pile shaped like a cone at a rate of 10 ft³/min. The radius of the cone base is three times the height of the cone. Find the rate at which the height of the gravel changes when the pile has a height of 5 ft.

**Solution.** $\frac{2}{45pi}$ ft/min

**36.** Using a similar setup from the preceding problem, find the rate at which the gravel is being unloaded if the pile is 5 ft high and the height is increasing at a rate of 4 in./min.

For the following exercises, solve the related-rates problems. Consider making a sketch that represents the situation to help you understand each problem.

**37.** You are stationary on the ground and are watching a bird fly horizontally at a rate of $10$ m/sec. The bird is located 40 m above your head. How fast does the angle of elevation change when the horizontal distance between you and the bird is 9 m?

**Solution.** The angle decreases at $\frac{400}{1681}\;\text{rad/sec}.$

**38.** You stand 40 ft from a bottle rocket on the ground and watch as it takes off vertically into the air at a rate of 20 ft/sec. Find the rate at which the angle of elevation changes when the rocket is 30 ft in the air.

**39.** A lighthouse, *L*, is on an island 4 mi away from the closest point, *P*, on the beach (see the following image). If the lighthouse light rotates clockwise at a constant rate of 10 revolutions/min, how fast does the beam of light move across the beach 2 mi away from the closest point on the beach?

![A right triangle is formed by a lighthouse L, a point P on the shore that is perpendicular to the line from the lighthouse to the shore, and a point 2 miles to the right of the point P. The distance from P to L is 4 miles.](images/CNX_Calc_Figure_04_01_208.jpg)

**Solution.** $100pi\text{mi/min}$

**40.** Using the same setup as the previous problem, determine at what rate the beam of light moves across the beach 1 mi away from the closest point on the beach.

**41.** You are walking to a bus stop at a right-angle corner. You move north at a rate of 2 m/sec and are 20 m south of the intersection. The bus travels west at a rate of 10 m/sec away from the intersection – you have missed the bus! What is the rate at which the angle between you and the bus is changing when you are 20 m south of the intersection and the bus is 10 m west of the intersection?

**Solution.** The angle is changing at a rate of $\frac{11}{25}\;\text{rad/sec}.$

For the following exercises, refer to the figure of baseball diamond, which has sides of 90 ft.

![A baseball field is shown, with the bases labeled Home, 1st, 2nd, and 3rd making a square with side lengths 90 ft.](images/CNX_Calc_Figure_04_01_207.jpg)

**42.** **[T]** A batter hits a ball toward third base at 75 ft/sec and runs toward first base at a rate of 24 ft/sec. At what rate does the distance between the ball and the batter change when 2 sec have passed?

**43.** **[T]** A batter hits a ball toward second base at 80 ft/sec and runs toward first base at a rate of 30 ft/sec. At what rate does the distance between the ball and the batter change when the runner has covered one-third of the distance to first base? (*Hint*: Recall the law of cosines.)

**Solution.** The distance is increasing at a rate of $62.50$ ft/sec.

**44.** **[T]** A batter hits the ball and runs toward first base at a speed of 22 ft/sec. At what rate does the distance between the runner and second base change when the runner has run 30 ft?

**45.** **[T]** Runners start at first and second base. When the baseball is hit, the runner at first base runs at a speed of 18 ft/sec toward second base and the runner at second base runs at a speed of 20 ft/sec toward third base. How fast is the distance between runners changing 1 sec after the ball is hit?

**Solution.** The distance is decreasing at a rate of $11.99$ ft/sec.

### Key Terms

- **related rates** — are rates of change associated with two or more related quantities that are changing over time


## 4.2. Linear Approximations and Differentials


**Learning Objectives.**

- Describe the linear approximation to a function at a point.
- Write the linearization of a given function.
- Draw a graph that illustrates the use of differentials to approximate the change in a quantity.
- Calculate the relative error and percentage error in using a differential approximation.

We have just seen how derivatives allow us to compare related quantities that are changing over time. In this section, we examine another application of derivatives: the ability to approximate functions locally by linear functions. Linear functions are the easiest functions with which to work, so they provide a useful tool for approximating function values. In addition, the ideas presented in this section are generalized later in the text when we study how to approximate functions by higher-degree polynomials Introduction to Power Series and Functions.

### Linear Approximation of a Function at a Point

Consider a function $f$ that is differentiable at a point $x=a.$ Recall that the tangent line to the graph of $f$ at $a$ is given by the equation

$$y=f(a)+f\prime (a)(x-a).$$

For example, consider the function $f(x)=\frac{1}{x}$ at $a=2.$ Since $f$ is differentiable at $x=2$ and $f\prime (x)=-\frac{1}{{x}^{2}},$ we see that $f\prime (2)=-\frac{1}{4}.$ Therefore, the tangent line to the graph of $f$ at $a=2$ is given by the equation

$$y=\frac{1}{2}-\frac{1}{4}(x-2).$$

Figure 4.6(a) shows a graph of $f(x)=\frac{1}{x}$ along with the tangent line to $f$ at $x=2.$ Note that for $x$ near 2, the graph of the tangent line is close to the graph of $f.$ As a result, we can use the equation of the tangent line to approximate $f(x)$ for $x$ near 2. For example, if $x=2.1,$ the $y$ value of the corresponding point on the tangent line is

$$y=\frac{1}{2}-\frac{1}{4}(2.1-2)=0.475.$$

The actual value of $f(2.1)$ is given by

$$f(2.1)=\frac{1}{2.1}\approx 0.47619.$$

Therefore, the tangent line gives us a fairly good approximation of $f(2.1)$ (Figure 4.6(b)). However, note that for values of $x$ far from 2, the equation of the tangent line does not give us a good approximation. For example, if $x=10,$ the $y$-value of the corresponding point on the tangent line is

$$y=\frac{1}{2}-\frac{1}{4}(10-2)=\frac{1}{2}-2=-1.5,$$

whereas the value of the function at $x=10$ is $f(10)=0.1.$

![(a) The tangent line to $f(x)=1\text{/}x$ at $x=2$ provides a good approximation to $f$ for $x$ near 2. (b) At $x=2.1,$ the value of $y$ on the tangent line to $f(x)=1\text{/}x$ is 0.475. The actual value of $f(2.1)$ is $1\text{/}2.1,$ which is approximately 0.47619.](images/CNX_Calc_Figure_04_02_006.jpg)

In general, for a differentiable function $f,$ the equation of the tangent line to $f$ at $x=a$ can be used to approximate $f(x)$ for $x$ near $a.$ Therefore, we can write

$$f(x)\approx f(a)+f\prime (a)(x-a)\;\text{for}\;x\;\text{near}\;a.$$

We call the linear function

$$L(x)=f(a)+f\prime (a)(x-a)$$

the *linear approximation*, or *tangent line approximation*, of $f$ at $x=a.$ This function $L$ is also known as the *linearization* of $f$ at $x=a.$

To show how useful the linear approximation can be, we look at how to find the linear approximation for $f(x)=\sqrt{x}$ at $x=9.$

**Example 4.5.** *Linear Approximation of $\sqrt{x}$.* Find the linear approximation of $f(x)=\sqrt{x}$ at $x=9$ and use the approximation to estimate $\sqrt{9.1}.$

**Solution.** Since we are looking for the linear approximation at $x=9,$ using Section 4.2 we know the linear approximation is given by

$$L(x)=f(9)+f\prime (9)(x-9).$$

We need to find $f(9)$ and $f\prime (9).$

$$\begin{matrix}f(x)=\sqrt{x} & \Rightarrow  & f(9)=\sqrt{9}=3\\f\prime (x)=\frac{1}{2\sqrt{x}} & \Rightarrow  & f\prime (9)=\frac{1}{2\sqrt{9}}=\frac{1}{6}\end{matrix}$$

Therefore, the linear approximation is given by Figure 4.7.

$$L(x)=3+\frac{1}{6}(x-9)$$

Using the linear approximation, we can estimate $\sqrt{9.1}$ by writing

$$\sqrt{9.1}=f(9.1)\approx L(9.1)=3+\frac{1}{6}(9.1-9)\approx 3.0167.$$

![The local linear approximation to $f(x)=\sqrt{x}$ at $x=9$ provides an approximation to $f$ for $x$ near 9.](images/CNX_Calc_Figure_04_02_002.jpg)

**Analysis.** Using a calculator, the value of $\sqrt{9.1}$ to four decimal places is 3.0166. The value given by the linear approximation, 3.0167, is very close to the value obtained with a calculator, so it appears that using this linear approximation is a good way to estimate $\sqrt{x},$ at least for $x$ near $9.$ At the same time, it may seem odd to use a linear approximation when we can just push a few buttons on a calculator to evaluate $\sqrt{9.1}.$ However, how does the calculator evaluate $\sqrt{9.1}?$ The calculator uses an approximation! In fact, calculators and computers use approximations all the time to evaluate mathematical expressions; they just use higher-degree approximations.

**Checkpoint 4.5.** Find the local linear approximation to $f(x)=\sqrt[3]{x}$ at $x=8.$ Use it to approximate $\sqrt[3]{8.1}$ to five decimal places.

**Solution.** $L(x)=2+\frac{1}{12}(x-8);$ 2.00833

**Hint.** $L(x)=f(a)+f\prime (a)(x-a)$

**Example 4.6.** *Linear Approximation of $\sin  \;x$.* Find the linear approximation of $f(x)=\sin  \;x$ at $x=\frac{pi}{3}$ and use it to approximate $\sin  (62^\circ ).$

**Solution.** First we note that since $\frac{pi}{3}$ rad is equivalent to $60^\circ ,$ using the linear approximation at $x=pi\text{/}3$ seems reasonable. The linear approximation is given by

$$L(x)=f(\frac{pi}{3})+f\prime (\frac{pi}{3})(x-\frac{pi}{3}).$$

We see that

$$\begin{matrix}f(x)=\sin  \;x & \Rightarrow  & f(\frac{pi}{3})=\sin  (\frac{pi}{3})=\frac{\sqrt{3}}{2}\\f\prime (x)=\cos  \;x & \Rightarrow  & f\prime (\frac{pi}{3})=\cos  (\frac{pi}{3})=\frac{1}{2}\end{matrix}$$

Therefore, the linear approximation of $f$ at $x=pi\text{/}3$ is given by Figure 4.8.

$$L(x)=\frac{\sqrt{3}}{2}+\frac{1}{2}(x-\frac{pi}{3})$$

To estimate $\sin  (62^\circ )$ using $L,$ we must first convert $62^\circ$ to radians. We have $62^\circ =\frac{62pi}{180}$ radians, so the estimate for $\sin  (62^\circ )$ is given by

$$\sin  (62^\circ )=f(\frac{62pi}{180})\approx L(\frac{62pi}{180})=\frac{\sqrt{3}}{2}+\frac{1}{2}(\frac{62pi}{180}-\frac{pi}{3})=\frac{\sqrt{3}}{2}+\frac{1}{2}(\frac{2pi}{180})=\frac{\sqrt{3}}{2}+\frac{pi}{180}\approx 0.88348.$$

![The linear approximation to $f(x)=\sin  \;x$ at $x=pi\text{/}3$ provides an approximation to $\sin  \;x$ for $x$ near $pi\text{/}3.$](images/CNX_Calc_Figure_04_02_003.jpg)

**Checkpoint 4.6.** Find the linear approximation for $f(x)=\cos  \;x$ at $x=\frac{pi}{2}.$

**Solution.** $L(x)=-x+\frac{pi}{2}$

**Hint.** $L(x)=f(a)+f\prime (a)(x-a)$

Linear approximations may be used in estimating roots and powers. In the next example, we find the linear approximation for $f(x)={(1+x)}^{n}$ at $x=0,$ which can be used to estimate roots and powers for real numbers near 1. The same idea can be extended to a function of the form $f(x)={(m+x)}^{n}$ to estimate roots and powers near a different number $m.$

**Example 4.7.** *Approximating Roots and Powers.* Find the linear approximation of $f(x)={(1+x)}^{n}$ at $x=0.$ Use this approximation to estimate ${(1.01)}^{3}.$

**Solution.** The linear approximation at $x=0$ is given by

$$L(x)=f(0)+f\prime (0)(x-0).$$

Because

$$\begin{matrix}f(x)={(1+x)}^{n} & \Rightarrow  & f(0)=1\\f\prime (x)=n{(1+x)}^{n-1} & \Rightarrow  & f\prime (0)=n,\end{matrix}$$

the linear approximation is given by Figure 4.9(a).

$$L(x)=1+n(x-0)=1+nx$$

We can approximate ${(1.01)}^{3}$ by evaluating $L(0.01)$ when $n=3.$ We conclude that

$${(1.01)}^{3}=f(1.01)\approx L(0.01)=1+3(0.01)=1.03.$$

![(a) The linear approximation of $f(x)$ at $x=0$ is $L(x).$ (b) The actual value of ${1.01}^{3}$ is 1.030301. The linear approximation of $f(x)$ at $x=0$ estimates ${1.01}^{3}$ to be 1.03.](images/CNX_Calc_Figure_04_02_007.jpg)

**Checkpoint 4.7.** Find the linear approximation of $f(x)={(1+x)}^{4}$ at $x=0$ without using the result from the preceding example.

**Solution.** $L(x)=1+4x$

**Hint.** $f\prime (x)=4{(1+x)}^{3}$

### Differentials

We have seen that linear approximations can be used to estimate function values. They can also be used to estimate the amount a function value changes as a result of a small change in the input. To discuss this more formally, we define a related concept: *differentials*. Differentials provide us with a way of estimating the amount a function changes as a result of a small change in input values.

When we first looked at derivatives, we used the Leibniz notation $dy\text{/}dx$ to represent the derivative of $y$ with respect to $x.$ Although we used the expressions *dy* and *dx* in this notation, they did not have meaning on their own. Here we see a meaning to the expressions *dy* and *dx*. Suppose $y=f(x)$ is a differentiable function. Let *dx* be an independent variable that can be assigned any nonzero real number, and define the dependent variable $dy$ by

$$dy=f\prime (x)dx.$$

It is important to notice that $dy$ is a function of both $x$ and $dx.$ The expressions *dy* and *dx* are called *differentials*. We can divide both sides of Section 4.2 by $dx,$ which yields

$$\frac{dy}{dx}=f\prime (x).$$

This is the familiar expression we have used to denote a derivative. Section 4.2 is known as the *differential form* of Section 4.2.

**Example 4.8.** *Computing differentials.* For each of the following functions, find *dy* and evaluate when $x=3$ and $dx=0.1.$

1. $y={x}^{2}+2x$
2. $y=\cos  \;x$

**Solution.** The key step is calculating the derivative. When we have that, we can obtain *dy* directly.

1. Since $f(x)={x}^{2}+2x,$ we know $f\prime (x)=2x+2,$ and therefore
  $$dy=(2x+2)dx.$$
  When $x=3$ and $dx=0.1,$
  $$dy=(2\cdot  3+2)(0.1)=0.8.$$
2. Since $f(x)=\cos  \;x,$ $f\prime (x)=-\sin  (x).$ This gives us
  $$dy=-\sin  \;x\;dx.$$
  When $x=3$ and $dx=0.1,$
  $$dy=-\sin  (3)(0.1)=-0.1\;\sin  (3).$$

**Checkpoint 4.8.** For $y={e}^{{x}^{2}},$ find $dy.$

**Solution.** $dy=2x{e}^{{x}^{2}}dx$

**Hint.** $dy=f\prime (x)dx$

We now connect differentials to linear approximations. Differentials can be used to estimate the change in the value of a function resulting from a small change in input values. Consider a function $f$ that is differentiable at point $a.$ Suppose the input $x$ changes by a small amount. We are interested in how much the output $y$ changes. If $x$ changes from $a$ to $a+dx,$ then the change in $x$ is $dx$ (also denoted $\Delta x),$ and the change in $y$ is given by

$$\Delta y=f(a+dx)-f(a).$$

Instead of calculating the exact change in $y,$ however, it is often easier to approximate the change in $y$ by using a linear approximation. For $x$ near $a,$ $f(x)$ can be approximated by the linear approximation

$$L(x)=f(a)+f\prime (a)(x-a).$$

Therefore, if $dx$ is small,

$$f(a+dx)\approx L(a+dx)=f(a)+f\prime (a)(a+dx-a).$$

That is,

$$f(a+dx)-f(a)\approx L(a+dx)-f(a)=f\prime (a)dx.$$

In other words, the actual change in the function $f$ if $x$ increases from $a$ to $a+dx$ is approximately the difference between $L(a+dx)$ and $f(a),$ where $L(x)$ is the linear approximation of $f$ at $a.$ By definition of $L(x),$ this difference is equal to $f\prime (a)dx.$ In summary,

$$\Delta y=f(a+dx)-f(a)\approx L(a+dx)-f(a)=f\prime (a)dx=dy.$$

Therefore, we can use the differential $dy=f\prime (a)dx$ to approximate the change in $y$ if $x$ increases from $x=a$ to $x=a+dx.$ We can see this in the following graph.

![The differential $dy=f\prime (a)dx$ is used to approximate the actual change in $y$ if $x$ increases from $a$ to $a+dx.$](images/CNX_Calc_Figure_04_02_005.jpg)

We now take a look at how to use differentials to approximate the change in the value of the function that results from a small change in the value of the input. Note the calculation with differentials is much simpler than calculating actual values of functions and the result is very close to what we would obtain with the more exact calculation.

**Example 4.9.** *Approximating Change with Differentials.* Let $y={x}^{2}+2x.$ Compute $\Delta y$ and *dy* at $x=3$ if $dx=0.1.$

**Solution.** The actual change in $y$ if $x$ changes from $x=3$ to $x=3.1$ is given by

$$\Delta y=f(3.1)-f(3)=[{(3.1)}^{2}+2(3.1)]-[{3}^{2}+2(3)]=0.81.$$

The approximate change in $y$ is given by $dy=f\prime (3)dx.$ Since $f\prime (x)=2x+2,$ we have

$$dy=f\prime (3)dx=(2(3)+2)(0.1)=0.8.$$

**Checkpoint 4.9.** For $y={x}^{2}+2x,$ find $\Delta y$ and $dy$ at $x=3$ if $dx=0.2.$

**Solution.** $dy=1.6,$ $\Delta y=1.64$

**Hint.** $dy=f\prime (3)dx,$ $\Delta y=f(3.2)-f(3)$

### Calculating the Amount of Error

Any type of measurement is prone to a certain amount of error. In many applications, certain quantities are calculated based on measurements. For example, the area of a circle is calculated by measuring the radius of the circle. An error in the measurement of the radius leads to an error in the computed value of the area. Here we examine this type of error and study how differentials can be used to estimate the error.

Consider a function $f$ with an input that is a measured quantity. Suppose the exact value of the measured quantity is $a,$ but the measured value is $a+dx.$ We say the measurement error is *dx* (or $\Delta x).$ As a result, an error occurs in the calculated quantity $f(x).$ This type of error is known as a *propagated error* and is given by

$$\Delta y=f(a+dx)-f(a).$$

Since all measurements are prone to some degree of error, we do not know the exact value of a measured quantity, so we cannot calculate the propagated error exactly. However, given an estimate of the accuracy of a measurement, we can use differentials to approximate the propagated error $\Delta y.$ Specifically, if $f$ is a differentiable function at $a,$ the propagated error is

$$\Delta y\approx dy=f\prime (a)dx.$$

Unfortunately, we do not know the exact value $a.$ However, we can use the measured value $a+dx,$ and estimate

$$\Delta y\approx dy\approx f\prime (a+dx)dx.$$

In the next example, we look at how differentials can be used to estimate the error in calculating the volume of a box if we assume the measurement of the side length is made with a certain amount of accuracy.

**Example 4.10.** *Volume of a Cube.* Suppose the side length of a cube is measured to be 5 cm with an accuracy of 0.1 cm.

1. Use differentials to estimate the error in the computed volume of the cube.
2. Compute the volume of the cube if the side length is (i) 4.9 cm and (ii) 5.1 cm to compare the estimated error with the actual potential error.

**Solution.** 1. The measurement of the side length is accurate to within $\pm 0.1$ cm. Therefore,
  $$-0.1\le dx\le 0.1.$$
  The volume of a cube is given by $V={x}^{3},$ which leads to
  $$dV=3{x}^{2}dx.$$
  Using the measured side length of 5 cm, we can estimate that
  $$-3{(5)}^{2}(0.1)\le dV\le 3{(5)}^{2}(0.1).$$
  Therefore,
  $$-7.5\le dV\le 7.5.$$
2. If the side length is actually 4.9 cm, then the volume of the cube is
  $$V(4.9)={(4.9)}^{3}=117.649{\;\text{cm}}^{3}.$$
  If the side length is actually 5.1 cm, then the volume of the cube is
  $$V(5.1)={(5.1)}^{3}=132.651{\;\text{cm}}^{3}.$$
  Therefore, the actual volume of the cube is between 117.649 and 132.651. Since the side length is measured to be 5 cm, the computed volume is $V(5)={5}^{3}=125.$ Therefore, the error in the computed volume is
  $$117.649-125\le \Delta V\le 132.651-125.$$
  That is,
  $$-7.351\le \Delta V\le 7.651.$$
  We see the estimated error $dV$ is relatively close to the actual potential error in the computed volume.

**Checkpoint 4.10.** Estimate the error in the computed volume of a cube if the side length is measured to be 6 cm with an accuracy of 0.2 cm.

**Solution.** The volume measurement is accurate to within $21.6{\;\text{cm}}^{3}.$

**Hint.** $dV=3{x}^{2}dx$

The measurement error *dx* $(\text{=}\Delta x)$ and the propagated error $\Delta y$ are absolute errors. We are typically interested in the size of an error relative to the size of the quantity being measured or calculated. Given an absolute error $\Delta q$ for a particular quantity, we define the *relative error* as $\frac{\Delta q}{q},$ where $q$ is the actual value of the quantity. The *percentage error* is the relative error expressed as a percentage. For example, if we measure the height of a ladder to be 63 in. when the actual height is 62 in., the absolute error is 1 in. but the relative error is $\frac{1}{62}=0.016,$ or $1.6\% .$ By comparison, if we measure the width of a piece of cardboard to be 8.25 in. when the actual width is 8 in., our absolute error is $\frac{1}{4}$ in., whereas the relative error is $\frac{0.25}{8}=\frac{1}{32},$ or $3.1\% .$ Therefore, the percentage error in the measurement of the cardboard is larger, even though 0.25 in. is less than 1 in.

**Example 4.11.** *Relative and Percentage Error.* An astronaut using a camera measures the radius of Earth as 4000 mi with an error of $\pm 80$ mi. Let’s use differentials to estimate the relative and percentage error of using this radius measurement to calculate the volume of Earth, assuming the planet is a perfect sphere.

**Solution.** If the measurement of the radius is accurate to within $\pm 80,$ we have

$$-80\le dr\le 80.$$

Since the volume of a sphere is given by $V=(\frac{4}{3})pi{r}^{3},$ we have

$$dV=4pi{r}^{2}dr.$$

Using the measured radius of 4000 mi, we can estimate

$$-4pi{(4000)}^{2}(80)\le dV\le 4pi{(4000)}^{2}(80).$$

To estimate the relative error, consider $\frac{dV}{V}.$ Since we do not know the exact value of the volume $V,$ use the measured radius $r=4000\;\text{mi}$ to estimate $V.$ We obtain $V\approx (\frac{4}{3})pi{(4000)}^{3}.$ Therefore the relative error satisfies

$$\frac{-4pi{(4000)}^{2}(80)}{4pi{(4000)}^{3}\text{/}3}\le \frac{dV}{V}\le \frac{4pi{(4000)}^{2}(80)}{4pi{(4000)}^{3}\text{/}3},$$

which simplifies to

$$-0.06\le \frac{dV}{V}\le 0.06.$$

The relative error is 0.06 and the percentage error is $6\% .$

**Checkpoint 4.11.** Determine the percentage error if the radius of Earth is measured to be 3950 mi with an error of $\pm 100$ mi.

**Solution.** 7.6%

**Hint.** Use the fact that $dV=4pi{r}^{2}dr$ to find $dV\text{/}V.$

### Key Concepts

- A differentiable function $y=f(x)$ can be approximated at $a$ by the linear function
  $$L(x)=f(a)+f\prime (a)(x-a).$$
- For a function $y=f(x),$ if $x$ changes from $a$ to $a+dx,$ then
  $$dy=f\prime (x)dx$$
  is an approximation for the change in $y.$ The actual change in $y$ is
  $$\Delta y=f(a+dx)-f(a).$$
- A measurement error $dx$ can lead to an error in a calculated quantity $f(x).$ The error in the calculated quantity is known as the *propagated error*. The propagated error can be estimated by
  $$dy\approx f\prime (x)dx.$$
- To estimate the relative error of a particular quantity $q,$ we estimate $\frac{\Delta q}{q}.$

### Key Equations

|  |  |
|---|---|
| **Linear approximation** | $L(x)=f(a)+f\prime (a)(x-a)$ |
| **A differential** | $dy=f\prime (x)dx.$ |

### Exercises

**1.** What is the linear approximation for any generic linear function $y=mx+b?$

**2.** Determine the necessary conditions such that the linear approximation function is constant. Use a graph to prove your result.

**Solution.** ${f}^{\prime }(a)=0$

**3.** Explain why the linear approximation becomes less accurate as you increase the distance between $x$ and $a.$ Use a graph to prove your argument.

**4.** When is the linear approximation exact?

**Solution.** The linear approximation exact when $y=f(x)$ is linear or constant.

For the following exercises, find the linear approximation $L(x)$ to $y=f(x)$ near $x=a$ for the function.

**5.** $f(x)=x+{x}^{4},a=0$

**6.** $f(x)=\frac{1}{x},a=2$

**Solution.** $L(x)=\frac{1}{2}-\frac{1}{4}(x-2)$

**7.** $f(x)=\tan  \;x,a=\frac{pi}{4}$

**8.** $f(x)=\sin  \;x,a=\frac{pi}{2}$

**Solution.** $L(x)=1$

**9.** $f(x)=x\;\sin  \;x,a=2pi$

**10.** $f(x)={\sin  }^{2}x,a=0$

**Solution.** $L(x)=0$

For the following exercises, compute the values given within 0.01 by deciding on the appropriate $f(x)$ and $a,$ and evaluating $L(x)=f(a)+{f}^{\prime }(a)(x-a).$ Check your answer using a calculator.

**11.** **[T]** ${(2.001)}^{6}$

**12.** **[T]** $\sin  (0.02)$

**Solution.** 0.02

**13.** **[T]** $\cos  (0.03)$

**14.** **[T]** ${(15.99)}^{1\text{/}4}$

**Solution.** $1.9996875$

**15.** **[T]** $\frac{1}{0.98}$

**16.** **[T]** $\sin  (3.14)$

**Solution.** $0.001593$

For the following exercises, determine the appropriate $f(x)$ and $a,$ and evaluate $L(x)=f(a)+{f}^{\prime }(a)(x-a).$ Calculate the numerical error in the linear approximations that follow.

**17.** **[T]** ${(1.01)}^{3}$

**18.** **[T]** $\cos  (0.01)$

**Solution.** $1;$ error, $~0.00005$

**19.** **[T]** ${(\sin  (0.01))}^{2}$

**20.** **[T]** ${(1.01)}^{-3}$

**Solution.** $0.97;$ error, $~0.0006$

**21.** **[T]** ${(1+\frac{1}{10})}^{10}$

**22.** **[T]** $\sqrt{8.99}$

**Solution.** $3-\frac{1}{600};$ error, $~4.632\;\times \;{10}^{-7}$

For the following exercises, find the differential of the function.

**23.** $y=3{x}^{4}+{x}^{2}-2x+1$

**24.** $y=x\;\cos  \;x$

**Solution.** $dy=(\cos  \;x-x\;\sin  \;x)dx$

**25.** $y=\sqrt{1+x}$

**26.** $y=\frac{{x}^{2}+2}{x-1}$

**Solution.** $dy=(\frac{{x}^{2}-2x-2}{{(x-1)}^{2}})dx$

For the following exercises, find the differential and evaluate for the given $x$ and $dx.$

**27.** $y=3{x}^{2}-x+6,$ $x=2,$ $dx=0.1$

**28.** $y=\frac{1}{x+1},$ $x=1,$ $dx=0.25$

**Solution.** $dy=-\frac{1}{{(x+1)}^{2}}dx,$ $-\frac{1}{16}$

**29.** $y=\tan  \;x,$ $x=0,$ $dx=\frac{pi}{10}$

**30.** $y=\frac{3{x}^{2}+2}{\sqrt{x+1}},$ $x=0,$ $dx=0.1$

**Solution.** $dy=\frac{9{x}^{2}+12x-2}{2{(x+1)}^{3\text{/}2}}dx,$ $-0.1$

**31.** $y=\frac{\sin  (2x)}{x},$ $x=pi,$ $dx=0.25$

**32.** $y={x}^{3}+2x+\frac{1}{x},$ $x=1,$ $dx=0.05$

**Solution.** $dy=(3{x}^{2}+2-\frac{1}{{x}^{2}})dx,$ $0.2$

For the following exercises, find the change in volume $dV$ or in surface area $dA.$

**33.** $dV$ if the sides of a cube change from 10 to 10.1.

**34.** $dA$ if the sides of a cube change from $x$ to $x+dx.$

**Solution.** $12x\;dx$

**35.** $dA$ if the radius of a sphere changes from $r$ by $dr.$

**36.** $dV$ if the radius of a sphere changes from $r$ by $dr.$

**Solution.** $4pi{r}^{2}dr$

**37.** $dV$ if a circular cylinder with $r=2$ changes height from 3 cm to $3.05\;\text{cm}.$

**38.** $dV$ if a circular cylinder of height 3 changes from $r=2$ to $r=1.9\;\text{cm}.$

**Solution.** $-1.2pi{\;\text{cm}}^{3}$

**39.** A spherical golf ball is measured to have a radius of $5\;\text{mm},$ with a possible measurement error of $0.1\;\text{mm}.$ What is the possible change in volume?

**40.** A pool has a rectangular base of 10 ft by 20 ft and a depth of 6 ft. What is the change in volume if you only fill it up to 5.5 ft?

**Solution.** $-100$ ft³

**41.** An ice cream cone has height 4 in. and radius 1 in. If the cone is 0.1 in. thick, what is the difference between the volume of the cone, including the shell, and the volume of the ice cream you can fit inside the shell?

For the following exercises, confirm the approximations by using the linear approximation at $x=0.$

**42.** $\sqrt{1-x}\approx 1-\frac{1}{2}x$

**43.** $\frac{1}{\sqrt{1-{x}^{2}}}\approx 1$

**44.** $\sqrt{{c}^{2}+{x}^{2}}\approx c$

### Key Terms

- **differential** — the differential $dx$ is an independent variable that can be assigned any nonzero real number; the differential $dy$ is defined to be $dy=f\prime (x)dx$
- **differential form** — given a differentiable function $y=f\prime (x),$ the equation $dy=f\prime (x)dx$ is the differential form of the derivative of $y$ with respect to $x$
- **linear approximation** — the linear function $L(x)=f(a)+f\prime (a)(x-a)$ is the linear approximation of $f$ at $x=a$
- **percentage error** — the relative error expressed as a percentage
- **propagated error** — the error that results in a calculated quantity $f(x)$ resulting from a measurement error *dx*
- **relative error** — given an absolute error $\Delta q$ for a particular quantity, $\frac{\Delta q}{q}$ is the relative error.
- **tangent line approximation (linearization)** — since the linear approximation of $f$ at $x=a$ is defined using the equation of the tangent line, the linear approximation of $f$ at $x=a$ is also known as the tangent line approximation to $f$ at $x=a$


## 4.3. Maxima and Minima


**Learning Objectives.**

- Define absolute extrema.
- Define local extrema.
- Explain how to find the critical points of a function over a closed interval.
- Describe how to use critical points to locate absolute extrema over a closed interval.

Given a particular function, we are often interested in determining the largest and smallest values of the function. This information is important in creating accurate graphs. Finding the maximum and minimum values of a function also has practical significance because we can use this method to solve optimization problems, such as maximizing profit, minimizing the amount of material used in manufacturing an aluminum can, or finding the maximum height a rocket can reach. In this section, we look at how to use derivatives to find the largest and smallest values for a function.

### Absolute Extrema

Consider the function $f(x)={x}^{2}+1$ over the interval $(-\infty ,\infty ).$ As $x\to \pm \infty ,$ $f(x)\to \infty .$ Therefore, the function does not have a largest value. However, since ${x}^{2}+1\ge 1$ for all real numbers $x$ and ${x}^{2}+1=1$ when $x=0,$ the function has a smallest value, 1, when $x=0.$ We say that 1 is the absolute minimum of $f(x)={x}^{2}+1$ and it occurs at $x=0.$ We say that $f(x)={x}^{2}+1$ does not have an absolute maximum (see the following figure).

![The given function has an absolute minimum of 1 at $x=0.$ The function does not have an absolute maximum.](images/CNX_Calc_Figure_04_03_001.jpg)

> **Definition.** Let $f$ be a function defined over an interval $I$ and let $c\in I.$ We say $f$ has an *absolute maximum* on $I$ at $c$ if $f(c)\ge f(x)$ for all $x\in I.$ We say $f$ has an *absolute minimum* on $I$ at $c$ if $f(c)\le f(x)$ for all $x\in I.$ If $f$ has an absolute maximum on $I$ at $c$ or an absolute minimum on $I$ at $c,$ we say $f$ has an *absolute extremum* on $I$ at $c.$

Before proceeding, let’s note two important issues regarding this definition. First, the term *absolute* here does not refer to absolute value. An absolute extremum may be positive, negative, or zero. Second, if a function $f$ has an absolute extremum over an interval $I$ at $c,$ the absolute extremum is $f(c).$ The real number $c$ is a point in the domain at which the absolute extremum occurs. For example, consider the function $f(x)=1\text{/}({x}^{2}+1)$ over the interval $(-\infty ,\infty ).$ Since

$$f(0)=1\ge \frac{1}{{x}^{2}+1}=f(x)$$

for all real numbers $x,$ we say $f$ has an absolute maximum over $(-\infty ,\infty )$ at $x=0.$ The absolute maximum is $f(0)=1.$ It occurs at $x=0,$ as shown in Figure 4.12(b).

A function may have both an absolute maximum and an absolute minimum, just one extremum, or neither. Figure 4.12 shows several functions and some of the different possibilities regarding absolute extrema. However, the following theorem, called the *Extreme Value Theorem*, guarantees that a continuous function $f$ over a closed, bounded interval $[a,b]$ has both an absolute maximum and an absolute minimum.

![Graphs (a), (b), and (c) show several possibilities for absolute extrema for functions with a domain of $(-\infty ,\infty ).$ Graphs (d), (e), and (f) show several possibilities for absolute extrema for functions with a domain that is a bounded interval.](images/CNX_Calc_Figure_04_03_010.jpg)

> **Extreme Value Theorem.** If $f$ is a continuous function over the closed, bounded interval $[a,b],$ then there is a point in $[a,b]$ at which $f$ has an absolute maximum over $[a,b]$ and there is a point in $[a,b]$ at which $f$ has an absolute minimum over $[a,b].$

The proof of the extreme value theorem is beyond the scope of this text. Typically, it is proved in a course on real analysis. There are a couple of key points to note about the statement of this theorem. For the extreme value theorem to apply, the function must be continuous over a closed, bounded interval. If the interval $I$ is open or the function has even one point of discontinuity, the function may not have an absolute maximum or absolute minimum over $I.$ For example, consider the functions shown in Figure 4.12(d), (e), and (f). All three of these functions are defined over bounded intervals. However, the function in graph (e) is the only one that has both an absolute maximum and an absolute minimum over its domain. The extreme value theorem cannot be applied to the functions in graphs (d) and (f) because neither of these functions is continuous over a closed, bounded interval. Although the function in graph (d) is defined over the closed interval $[0,4],$ the function is discontinuous at $x=2.$ The function has an absolute maximum over $[0,4]$ but does not have an absolute minimum. The function in graph (f) is continuous over the half-open interval $[0,2),$ but is not defined at $x=2,$ and therefore is not continuous over a closed, bounded interval. The function has an absolute minimum over $[0,2),$ but does not have an absolute maximum over $[0,2).$ These two graphs illustrate why a function over a bounded interval may fail to have an absolute maximum and/or absolute minimum.

Before looking at how to find absolute extrema, let’s examine the related concept of local extrema. This idea is useful in determining where absolute extrema occur.

### Local Extrema and Critical Points

Consider the function $f$ shown in Figure 4.13. The graph can be described as two mountains with a valley in the middle. The absolute maximum value of the function occurs at the higher peak, at $x=2.$ However, $x=0$ is also a point of interest. Although $f(0)$ is not the largest value of $f,$ the value $f(0)$ is larger than $f(x)$ for all $x$ near 0. We say $f$ has a local maximum at $x=0.$ Similarly, the function $f$ does not have an absolute minimum, but it does have a local minimum at $x=1$ because $f(1)$ is less than $f(x)$ for $x$ near 1.

![This function $f$ has two local maxima and one local minimum. The local maximum at $x=2$ is also the absolute maximum.](images/CNX_Calc_Figure_04_03_003.jpg)

> **Definition.** A function $f$ has a *local maximum* at $c$ if there exists an open interval $I$ containing $c$ such that $I$ is contained in the domain of $f$ and $f(c)\ge f(x)$ for all $x\in I.$ A function $f$ has a *local minimum* at $c$ if there exists an open interval $I$ containing $c$ such that $I$ is contained in the domain of $f$ and $f(c)\le f(x)$ for all $x\in I.$ A function $f$ has a *local extremum* at $c$ if $f$ has a local maximum at $c$ or $f$ has a local minimum at $c.$

Note that if $f$ has an absolute extremum at $c$ and $f$ is defined over an interval containing $c,$ then $f(c)$ is also considered a local extremum. If an absolute extremum for a function $f$ occurs at an endpoint, we do not consider that to be a local extremum, but instead refer to that as an endpoint extremum.

Given the graph of a function $f,$ it is sometimes easy to see where a local maximum or local minimum occurs. However, it is not always easy to see, since the interesting features on the graph of a function may not be visible because they occur at a very small scale. Also, we may not have a graph of the function. In these cases, how can we use a formula for a function to determine where these extrema occur?

To answer this question, let’s look at Figure 4.13 again. The local extrema occur at $x=0,$ $x=1,$ and $x=2.$ Notice that at $x=0$ and $x=1,$ the derivative $f\prime (x)=0.$ At $x=2,$ the derivative $f\prime (x)$ does not exist, since the function $f$ has a corner there. In fact, if $f$ has a local extremum at a point $x=c,$ the derivative $f\prime (c)$ must satisfy one of the following conditions: either $f\prime (c)=0$ or $f\prime (c)$ is undefined. Such a value $c$ is known as a critical number and it is important in finding extreme values for functions.

> **Definition.** Let $c$ be an interior point in the domain of $f.$ We say that $c$ is a *critical number* of $f$ if $f\prime (c)=0$ or $f\prime (c)$ is undefined. We call the point $(c\text{,}f(c))$ a critical point of $f$. Note that these two terms are often used interchangeably in this text and elsewhere.

As mentioned earlier, if $f$ has a local extremum at a point $x=c,$ then $c$ must be a critical number of $f.$ This fact is known as *Fermat’s theorem*.

> **Fermat’s Theorem.** If $f$ has a local extremum at $c$ and $f$ is differentiable at $c,$ then $f\prime (c)=0.$

#### Proof

Suppose $f$ has a local extremum at $c$ and $f$ is differentiable at $c.$ We need to show that $f\prime (c)=0.$ To do this, we will show that $f\prime (c)\ge 0$ and $f\prime (c)\le 0,$ and therefore $f\prime (c)=0.$ Since $f$ has a local extremum at $c,$ $f$ has a local maximum or local minimum at $c.$ Suppose $f$ has a local maximum at $c.$ The case in which $f$ has a local minimum at $c$ can be handled similarly. There then exists an open interval $I$ such that $f(c)\ge f(x)$ for all $x\in I.$ Since $f$ is differentiable at $c,$ from the definition of the derivative, we know that

$$f\prime (c)=\lim_{x\to c}\frac{f(x)-f(c)}{x-c}.$$

Since this limit exists, both one-sided limits also exist and equal $f\prime (c).$ Therefore,

$$f\prime (c)=\lim_{x\to {c}^{+}}\frac{f(x)-f(c)}{x-c},$$

and

$$f\prime (c)=\lim_{x\to {c}^{-}}\frac{f(x)-f(c)}{x-c}.$$

Since $f(c)$ is a local maximum, we see that $f(x)-f(c)\le 0$ for $x$ near $c.$ Therefore, for $x$ near $c,$ but $x>c,$ we have $\frac{f(x)-f(c)}{x-c}\le 0.$ From Section 4.3 we conclude that $f\prime (c)\le 0.$ Similarly, it can be shown that $f\prime (c)\ge 0.$ Therefore, $f\prime (c)=0.$

□

From Fermat’s theorem, we conclude that if $f$ has a local extremum at $c,$ then either $f\prime (c)=0$ or $f\prime (c)$ is undefined. In other words, local extrema can only occur at critical points.

Note this theorem does not claim that a function $f$ must have a local extremum at a critical point. Rather, it states that critical points are candidates for local extrema. For example, consider the function $f(x)={x}^{3}.$ We have $f\prime (x)=3{x}^{2}=0$ when $x=0.$ Therefore, $x=0$ is a critical number. However, $f(x)={x}^{3}$ is increasing over $(-\infty ,\infty ),$ and thus $f$ does not have a local extremum at $x=0.$ In Figure 4.14, we see several different possibilities for critical points. In some of these cases, the functions have local extrema at critical points, whereas in other cases the functions do not. Note that these graphs do not show all possibilities for the behavior of a function at a critical point.

![(a–e) A function $f$ has a critical number at $c$ if $f\prime (c)=0$ or $f\prime (c)$ is undefined. A function may or may not have a local extremum at a critical point.](images/CNX_Calc_Figure_04_03_004.jpg)

Later in this chapter we look at analytical methods for determining whether a function actually has a local extremum at a critical point. For now, let’s turn our attention to finding critical points. We will use graphical observations to determine whether a critical point is associated with a local extremum.

**Example 4.12.** *Locating Critical Points.* For each of the following functions, find all critical points. Use a graphing utility to determine whether the function has a local extremum at each of the critical points.

1. $f(x)=\frac{1}{3}{x}^{3}-\frac{5}{2}{x}^{2}+4x$
2. $f(x)={({x}^{2}-1)}^{3}$
3. $f(x)=\frac{4x}{1+{x}^{2}}$

**Solution.** 1. The derivative $f\prime (x)={x}^{2}-5x+4$ is defined for all real numbers $x.$ Therefore, we only need to find the values for $x$ where $f\prime (x)=0.$ Since $f\prime (x)={x}^{2}-5x+4=(x-4)(x-1),$ the critical numbers are $x=1$ and $x=4.$ From the graph of $f$ in Figure 4.15, we see that $f$ has a local maximum at $x=1$ and a local minimum at $x=4.$
  images/CNX_Calc_Figure_04_03_005.jpg
2. Using the chain rule, we see the derivative is
  $$f\prime (x)=3{({x}^{2}-1)}^{2}(2x)=6x{({x}^{2}-1)}^{2}.$$
  Therefore, $f$ has critical points when $x=0$ and when ${x}^{2}-1=0.$ We conclude that the critical numbers are $x=0,\pm 1.$ From the graph of $f$ in Figure 4.16, we see that $f$ has a local (and absolute) minimum at $x=0,$ but does not have a local extremum at $x=1$ or $x=-1.$
  images/CNX_Calc_Figure_04_03_006.jpg
3. By the quotient rule, we see that the derivative is
  $$f'(x)=\frac{(1+{x}^{2})(4)-4x(2x)}{{(1+{x}^{2})}^{2}}=\frac{4-4{x}^{2}}{{(1+{x}^{2})}^{2}}.$$
  The derivative is defined everywhere. Therefore, we only need to find values for $x$ where $f\prime (x)=0.$ Solving $f\prime (x)=0,$ we see that $4-4{x}^{2}=0,$ which implies $x=\pm 1.$ Therefore, the critical numbers are $x=\pm 1.$ From the graph of $f$ in Figure 4.17, we see that $f$ has an absolute maximum at $x=1$ and an absolute minimum at $x=-1.$ Hence, $f$ has a local maximum at $x=1$ and a local minimum at $x=-1.$ (Note that if $f$ has an absolute extremum over an interval $I$ at a point $c$ that is not an endpoint of $I,$ then $f$ has a local extremum at $c.)$
  images/CNX_Calc_Figure_04_03_007.jpg

**Checkpoint 4.12.** Find all critical points for $f(x)={x}^{3}-\frac{1}{2}{x}^{2}-2x+1.$

**Solution.** $x=-\frac{2}{3},$ $x=1$

**Hint.** Calculate $f\prime (x).$

### Locating Absolute Extrema

The extreme value theorem states that a continuous function over a closed, bounded interval has an absolute maximum and an absolute minimum. As shown in Figure 4.12, one or both of these absolute extrema could occur at an endpoint. If an absolute extremum does not occur at an endpoint, however, it must occur at an interior point, in which case the absolute extremum is a local extremum. Therefore, by Section 4.3, the point $c$ at which the local extremum occurs must be a critical point. We summarize this result in the following theorem.

> **Location of Absolute Extrema.** Let $f$ be a continuous function over a closed, bounded interval $I.$ The absolute maximum of $f$ over $I$ and the absolute minimum of $f$ over $I$ must occur at endpoints of $I$ or at critical points of $f$ in $I.$

With this idea in mind, let’s examine a procedure for locating absolute extrema.

> **Locating Absolute Extrema over a Closed Interval.** Consider a continuous function $f$ defined over the closed interval $[a,b].$
> 1. Evaluate $f$ at the endpoints $x=a$ and $x=b.$
> 2. Find all critical points of $f$ that lie over the interval $(a,b)$ and evaluate $f$ at those critical points.
> 3. Compare all values found in (1) and (2). From Section 4.3, the absolute extrema must occur at endpoints or critical points. Therefore, the largest of these values is the absolute maximum of $f.$ The smallest of these values is the absolute minimum of $f.$

Now let’s look at how to use this strategy to find the absolute maximum and absolute minimum values for continuous functions.

**Example 4.13.** *Locating Absolute Extrema.* For each of the following functions, find the absolute maximum and absolute minimum over the specified interval and state where those values occur.

1. $f(x)=-{x}^{2}+3x-2$ over $[1,3].$
2. $f(x)={x}^{2}-3{x}^{2\text{/}3}$ over $[0,2].$

**Solution.** 1. Step 1. Evaluate $f$ at the endpoints $x=1$ and $x=3.$
  $$f(1)=0\;\text{and}\;f(3)=-2$$
  Step 2. Since $f\prime (x)=-2x+3,$ $f\prime$ is defined for all real numbers $x.$ Therefore, there are no critical points where the derivative is undefined. It remains to check where $f\prime (x)=0.$ Since $f\prime (x)=-2x+3=0$ at $x=\frac{3}{2}$ and $\frac{3}{2}$ is in the interval $[1,3],$ $f(\frac{3}{2})$ is a candidate for an absolute extremum of $f$ over $[1,3].$ We evaluate $f(\frac{3}{2})$ and find
  $$f(\frac{3}{2})=\frac{1}{4}.$$
  Step 3. We set up the following table to compare the values found in steps 1 and 2.
  | $x$ | $f(x)$ |  |
  |---|---|---|
  | $1$ | $0$ |  |
  | $\frac{3}{2}$ | $\frac{1}{4}$ |  |
  | $3$ | $-2$ |  |
  From the table, we find that the absolute maximum of $f$ over the interval [1, 3] is $\frac{1}{4},$ and it occurs at $x=\frac{3}{2}.$ The absolute minimum of $f$ over the interval [1, 3] is $-2,$ and it occurs at $x=3$ as shown in the following graph.
  images/CNX_Calc_Figure_04_03_008.jpg
2. Step 1. Evaluate $f$ at the endpoints $x=0$ and $x=2.$
  $$f(0)=0\;\text{and}\;f(2)=4-3\sqrt[3]{4}\approx -0.762$$
  Step 2. The derivative of $f$ is given by
  $$f\prime (x)=2x-\frac{2}{{x}^{1\text{/}3}}=\frac{2{x}^{4\text{/}3}-2}{{x}^{1\text{/}3}}$$
  for $x\ne 0.$ The derivative is zero when $2{x}^{4\text{/}3}-2=0,$ which implies $x=\pm 1.$ The derivative is undefined at $x=0.$ Therefore, the critical numbers of $f$ are $x=0,1,-1.$ The point $x=0$ is an endpoint, so we already evaluated $f(0)$ in step 1. The point $x=-1$ is not in the interval of interest, so we need only evaluate $f(1).$ We find that
  $$f(1)=-2.$$
  Step 3. We compare the values found in steps 1 and 2, in the following table.
  | $x$ | $f(x)$ |  |
  |---|---|---|
  | $0$ | $0$ |  |
  | $1$ | $-2$ |  |
  | $2$ | $-0.762$ |  |
  We conclude that the absolute maximum of $f$ over the interval [0, 2] is zero, and it occurs at $x=0.$ The absolute minimum is −2, and it occurs at $x=1$ as shown in the following graph.
  images/CNX_Calc_Figure_04_03_009.jpg

**Checkpoint 4.13.** Find the absolute maximum and absolute minimum of $f(x)={x}^{2}-4x+3$ over the interval $[1,4].$

**Solution.** The absolute maximum is $3$ and it occurs at $x=4.$ The absolute minimum is $-1$ and it occurs at $x=2.$

**Hint.** Look for critical points. Evaluate $f$ at all critical points and at the endpoints.

At this point, we know how to locate absolute extrema for continuous functions over closed intervals. We have also defined local extrema and determined that if a function $f$ has a local extremum at a point $c,$ then $c$ must be a critical number of $f.$ However, $c$ being a critical point is not a sufficient condition for $f$ to have a local extremum at $c.$ Later in this chapter, we show how to determine whether a function actually has a local extremum at a critical point. First, however, we need to introduce the Mean Value Theorem, which will help as we analyze the behavior of the graph of a function.

### Key Concepts

- A function may have both an absolute maximum and an absolute minimum, have just one absolute extremum, or have no absolute maximum or absolute minimum.
- If a function has a local extremum, the point at which it occurs must be a critical point. However, a function need not have a local extremum at a critical point.
- A continuous function over a closed, bounded interval has an absolute maximum and an absolute minimum. Each extremum occurs at a critical point or an endpoint.

### Exercises

**1.** In precalculus, you learned a formula for the position of the maximum or minimum of a quadratic equation $y=a{x}^{2}+bx+c,$ which was $h=-\frac{b}{(2a)}.$ Prove this formula using calculus.

**2.** If you are finding an absolute minimum over an interval $[a,b],$ why do you need to check the endpoints? Draw a graph that supports your hypothesis.

**Solution.** Answers may vary

**3.** If you are examining a function over an interval $(a,b),$ for $a$ and $b$ finite, is it possible not to have an absolute maximum or absolute minimum?

**4.** When you are checking for critical points, explain why you also need to determine points where $f'(x)$ is undefined. Draw a graph to support your explanation.

**Solution.** Answers will vary

**5.** Can you have a finite absolute maximum for $y=a{x}^{2}+bx+c$ over $(-\infty ,\infty )?$ Explain why or why not using graphical arguments.

**6.** Can you have a finite absolute maximum for $y=a{x}^{3}+b{x}^{2}+cx+d$ over $(-\infty ,\infty )$ assuming *a* is non-zero? Explain why or why not using graphical arguments.

**Solution.** No; answers will vary

**7.** Let $m$ be the number of local minima and $M$ be the number of local maxima. Can you create a function where $M>m+2?$ Draw a graph to support your explanation.

**8.** Is it possible to have more than one absolute maximum? Use a graphical argument to prove your hypothesis.

**Solution.** Since the absolute maximum is the function (output) value rather than the *x* value, the answer is no; answers will vary

**9.** Is it possible to have no absolute minimum or maximum for a function? If so, construct such a function. If not, explain why this is not possible.

**10.** **[T]** Graph the function $y={e}^{ax}.$ For which values of $a,$ on any infinite domain, will you have an absolute minimum and absolute maximum?

**Solution.** When $a=0$

For the following exercises, determine where the local and absolute maxima and minima occur on the graph given. Assume the graph represents the entirety of each function. For any extrema located at an endpoint, approximate the x-value.

**11.** ![The function graphed starts at (−4, 60), decreases rapidly to (−3, −40), increases to (−1, 10) before decreasing slowly to (2, 0), at which point it increases rapidly to (3, 30).](images/CNX_Calc_Figure_04_03_201.jpg)

**12.** ![The function graphed starts at (−2.2, 10), decreases rapidly to (−2, −11), increases to (−1, 5) before decreasing slowly to (1, 3), at which point it increases to (2, 7), and then decreases to (3, −20).](images/CNX_Calc_Figure_04_03_202.jpg)

**Solution.** Absolute minimum at 3; Absolute maximum at −2.2; local minima at −2, 1; local maxima at −1, 2

**13.** ![The function graphed starts at (−3, −1), increases rapidly to (−2, 0.7), decreases to (−1, −0.25) before decreasing slowly to (1, 0.25), at which point it decreases to (2, 0.7), and then increases to (3, 1).](images/CNX_Calc_Figure_04_03_203.jpg)

**14.** ![The function graphed starts at (−2.5, 1), decreases rapidly to (−2, −1.25), increases to (−1, 0.25) before decreasing slowly to (0, 0.2), at which point it increases slowly to (1, 0.25), then decreases rapidly to (2, −1.25), and finally increases to (2.5, 1).](images/CNX_Calc_Figure_04_03_204.jpg)

**Solution.** Absolute minima at −2, 2; absolute maxima at −2.5, 2.5; minima at –2, 0, and 2 (Note: –2 and 2 are both local and absolute minima); local maxima at −1, 1

For the following problems, draw graphs of $f(x),$ which is continuous, over the interval $[-4,4]$ with the following properties:

**15.** Absolute maximum at $x=2$ and absolute minima at $x=\pm 3$

**16.** Absolute minimum at $x=1$ and absolute maximum at $x=2$

**Solution.** Answers may vary.

**17.** Absolute maximum at $x=4,$ absolute minimum at $x=-1,$ local maximum at $x=-2,$ and a critical point that is not a maximum or minimum at $x=2$

**18.** Absolute maxima at $x=2$ and $x=-3,$ local minimum at $x=1,$ and absolute minimum at $x=4$

**Solution.** Answers may vary.

For the following exercises, find the critical numbers in the domains of the following functions.

**19.** $y=4{x}^{3}-3x$

**20.** $y=4\sqrt{x}-{x}^{2}$

**Solution.** $x=1$

**21.** $y=\frac{1}{x-1}$

**22.** $y=\ln  (x-2)$

**Solution.** None

**23.** $y=\tan  (x)$

**24.** $y=\sqrt{4-{x}^{2}}$

**Solution.** $x=0\text{;}x=\pm 2$

**25.** $y={x}^{3\text{/}2}-3{x}^{5\text{/}2}$

**26.** $y=\frac{{x}^{2}-1}{{x}^{2}+2x-3}$

**Solution.** None

**27.** $y={\sin  }^{2}(x)$

**28.** $y=x+\frac{1}{x}$

**Solution.** $x=-1,1$

For the following exercises, find the local and/or absolute extrema for the functions over the specified domain.

**29.** $f(x)={x}^{2}+3$ over $[-1,4]$

**30.** $y={x}^{2}+\frac{2}{x}$ over $[1,4]$

**Solution.** Absolute maximum: $x=4,$ $y=\frac{33}{2};$ absolute minimum: $x=1,$ $y=3$

**31.** $y={(x-{x}^{2})}^{2}$ over $[-1,1]$

**32.** $y=\frac{1}{(x-{x}^{2})}$ over $(0,1)$

**Solution.** Absolute minimum: $x=\frac{1}{2},$ $y=4$

**33.** $y=\sqrt{9-x}$ over $[1,9]$

**34.** $y=x+\sin  (x)$ over $[0,2pi]$

**Solution.** Absolute maximum: $x=2pi,$ $y=2pi;$ absolute minimum: $x=0,$ $y=0$

**35.** $y=\frac{x}{1+x}$ over $[0,100]$

**36.** $y=|x+1|+|x-1|$ over $[-3,2]$

**Solution.** Absolute maximum: $x=-3$ and $y=6;;$ absolute minimum: $-1\le x\le 1,$ $y=2$

**37.** $y=\sqrt{x}-\sqrt{{x}^{3}}$ over $[0,4]$

**38.** $y=\sin  \;x+\cos  \;x$ over $[0,2pi]$

**Solution.** Absolute maximum: $x=\frac{pi}{4},$ $y=\sqrt{2};$ absolute minimum: $x=\frac{5pi}{4},$ $y=-\sqrt{2}$

**39.** $y=4\;\sin  \;theta-3\;\cos  \;theta$ over $[0,2pi]$

For the following exercises, find the local and absolute minima and maxima for the functions over $(-\infty ,\infty ).$

**40.** $y={x}^{2}+4x+5$

**Solution.** Absolute minimum: $x=-2,$ $y=1$

**41.** $y={x}^{3}-12x$

**42.** $y=3{x}^{4}+8{x}^{3}-18{x}^{2}$

**Solution.** Absolute minimum: $x=-3,$ $y=-135;$ local maximum: $x=0,$ $y=0;$ local minimum: $x=1,$ $y=-7$

**43.** $y={x}^{3}{(1-x)}^{6}$

**44.** $y=\frac{{x}^{2}+x+6}{x-1}$

**Solution.** Local maximum: $x=1-2\sqrt{2},$ $y=3-4\sqrt{2};$ local minimum: $x=1+2\sqrt{2},$ $y=3+4\sqrt{2}$

**45.** $y=\frac{{x}^{2}-1}{x-1}$

For the following functions, use a calculator to graph the function and to estimate the absolute and local maxima and minima. Then, solve for them explicitly.

**46.** **[T]** $y=3x\sqrt{1-{x}^{2}}$

**Solution.** Absolute maximum: $x=\frac{\sqrt{2}}{2},$ $y=\frac{3}{2};$ absolute minimum: $x=-\frac{\sqrt{2}}{2},$ $y=-\frac{3}{2}$

**47.** **[T]** $y=x+\sin  (x)$

**48.** **[T]** $y=12{x}^{5}+45{x}^{4}+20{x}^{3}-90{x}^{2}-120x+3$

**Solution.** Local maximum: $x=-2,$ $y=59;$ local minimum: $x=1,$ $y=-130$

**49.** **[T]** $y=\frac{{x}^{3}+6{x}^{2}-x-30}{x-2}$

**50.** **[T]** $y=\frac{\sqrt{4-{x}^{2}}}{\sqrt{4+{x}^{2}}}$

**Solution.** Absolute maximum: $x=0,$ $y=1;$ absolute minimum: $x=-2,2,$ $y=0$

**51.** A company that produces cell phones has a cost function of $C={x}^{2}-1200x+36,400,$ where $C$ is cost in dollars and $x$ is number of cell phones produced (in thousands). How many units of cell phone (in thousands) minimizes this cost function?

**52.** A ball is thrown into the air and its position is given by $h(t)=-4.9{t}^{2}+60t+5\;\text{m}.$ Find the height at which the ball stops ascending. How long after it is thrown does this happen?

**Solution.** $h=\frac{9245}{49}\;\text{m,}$ $t=\frac{300}{49}\;\text{s}$

For the following exercises, consider the production of gold during the California gold rush (1848–1888). The production of gold can be modeled by $G(t)=\frac{(25t)}{({t}^{2}+16)},$ where $t$ is the number of years since the rush began $(0\le t\le 40)$ and $G$ is ounces of gold produced (in millions). A summary of the data is shown in the following figure.

![The bar graph shows gold (in millions of troy ounces) per year, starting in 1848 and ending in 1888. In 1848, the bar graph shows 0.05; in 1849, 0.5; in 1850, 2; in 1851, 3.6; in 1852, 3.9; in 1853, 3.3; in 1854, 3.4; in 1855, 2.6; in 1856, 2.75; in 1857, 2.1; in 1858, 2.2; in 1859, 2.15; in 1860, 2.1; in 1861, 2; in 1862, 1.8; in 1863, 1.1; in 1864, 1.15; in 1865, 0.9; in 1866, 0.85; in 1867, 0.9; in 1868, 0.85; in 1869, 0.9; in 1870, 0.85; in 1871, 0.85; in 1872, 0.75; in 1873, 0.7; in 1874, 0.8; in 1875, 0.75; in 1876, 0.7; in 1877, 0.73; in 1878, 0.9; in 1879, 0.95; in 1880, 1; in 1881, 0.95; in 1882, 0.85; in 1883, 1.1; in 1884, 0.6; in 1885, 0.55; in 1886, 0.65; in 1887, 0.6; and in 1888, 0.55.](images/CNX_Calc_Figure_04_03_205.jpg)

**53.** Find when the maximum (local and absolute) gold production occurred, and the amount of gold produced during that maximum.

**54.** Find when the minimum (local and absolute) gold production occurred. What was the amount of gold produced during this minimum?

**Solution.** The absolute minimum was in 1848, when no gold was produced.

Find the critical points, maxima, and minima for the following piecewise functions.

**55.** $y=\begin{cases}{x}^{2}-4x & 0\le x\le 1\\{x}^{2}-4 & 1<x\le 2\end{cases}$

**56.** $y=\begin{cases}{x}^{2}+1 & x\le 1\\{x}^{2}-4x+5 & x>1\end{cases}$

**Solution.** Absolute minima: $x=0,$ $x=2,$ $y=1;$ local maximum at $x=1,$ $y=2$

For the following exercises, find the critical points of the following generic functions. Are they maxima, minima, or neither? State the necessary conditions.

**57.** $y=a{x}^{2}+bx+c,$ given that $a>0$

**58.** $y={(x-1)}^{a},$ given that $a>1$ and *a* is an integer.

**Solution.** No maxima/minima if $a$ is odd, minimum at $x=1$ if $a$ is even

### Key Terms

- **absolute extremum** — if $f$ has an absolute maximum or absolute minimum at $c,$ we say $f$ has an absolute extremum at $c$
- **absolute maximum** — if $f(c)\ge f(x)$ for all $x$ in the domain of $f,$ we say $f$ has an absolute maximum at $c$
- **absolute minimum** — if $f(c)\le f(x)$ for all $x$ in the domain of $f,$ we say $f$ has an absolute minimum at $c$
- **critical point** — the point $(c\text{,}f(c))$ a critical point of $f$
- **critical number** — if $f\prime (c)=0$ or $f\prime (c)$ is undefined, we say that $c$ is a critical number of $f$
- **extreme value theorem** — if $f$ is a continuous function over a finite, closed interval, then $f$ has an absolute maximum and an absolute minimum
- **Fermat’s theorem** — if $f$ has a local extremum at $c,$ then $c$ is a critical point of $f$
- **local extremum** — if $f$ has a local maximum or local minimum at $c,$ we say $f$ has a local extremum at $c$
- **local maximum** — if there exists an interval $I$ such that $f(c)\ge f(x)$ for all $x\in I,$ we say $f$ has a local maximum at $c$
- **local minimum** — if there exists an interval $I$ such that $f(c)\le f(x)$ for all $x\in I,$ we say $f$ has a local minimum at $c$


## 4.4. The Mean Value Theorem


**Learning Objectives.**

- Explain the meaning of Rolle’s theorem.
- Describe the significance of the Mean Value Theorem.
- State three important consequences of the Mean Value Theorem.

The *Mean Value Theorem* is one of the most important theorems in calculus. We look at some of its implications at the end of this section. First, let’s start with a special case of the Mean Value Theorem, called Rolle’s theorem.

### Rolle’s Theorem

Informally, *Rolle’s theorem* states that if the outputs of a differentiable function $f$ are equal at the endpoints of an interval, then there must be an interior point $c$ where $f\prime (c)=0.$ Figure 4.20 illustrates this theorem.

![If a differentiable function *f* satisfies $f(a)=f(b),$ then its derivative must be zero at some point(s) between $a$ and $b.$](images/CNX_Calc_Figure_04_04_009.jpg)

> **Rolle’s Theorem.** Let $f$ be a continuous function over the closed interval $[a,b]$ and differentiable over the open interval $(a,b)$ such that $f(a)=f(b).$ There then exists at least one $c\in (a,b)$ such that $f\prime (c)=0.$

#### Proof

Let $k=f(a)=f(b).$ We consider three cases:

1. $f(x)=k$ for all $x\in (a,b).$
2. There exists $x\in (a,b)$ such that $f(x)>k.$
3. There exists $x\in (a,b)$ such that $f(x)<k.$

Case 1: If $f(x)=k$ for all $x\in (a,b),$ then $f\prime (x)=0$ for all $x\in (a,b).$

Case 2: Since $f$ is a continuous function over the closed, bounded interval $[a,b],$ by the extreme value theorem, it has an absolute maximum. Also, since there is a point $x\in (a,b)$ such that $f(x)>k,$ the absolute maximum is greater than $k.$ Therefore, the absolute maximum does not occur at either endpoint. As a result, the absolute maximum must occur at an interior point $c\in (a,b).$ Because $f$ has a maximum at an interior point $c,$ and $f$ is differentiable at $c,$ by Fermat’s theorem, $f\prime (c)=0.$

Case 3: The case when there exists a point $x\in (a,b)$ such that $f(x)<k$ is analogous to case 2, with maximum replaced by minimum.

□

An important point about Rolle’s theorem is that the differentiability of the function $f$ is critical. If $f$ is not differentiable, even at a single point, the result may not hold. For example, the function $f(x)=|x|-1$ is continuous over $[-1,1]$ and $f(-1)=0=f(1),$ but $f\prime (c)\ne 0$ for any $c\in (-1,1)$ as shown in the following figure.

![Since $f(x)=|x|-1$ is not differentiable at $x=0,$ the conditions of Rolle’s theorem are not satisfied. In fact, the conclusion does not hold here; there is no $c\in (-1,1)$ such that $f\prime (c)=0.$](images/CNX_Calc_Figure_04_04_002.jpg)

Let’s now consider functions that satisfy the conditions of Rolle’s theorem and calculate explicitly the points $c$ where $f\prime (c)=0.$

**Example 4.14.** *Using Rolle’s Theorem.* For each of the following functions, verify that the function satisfies the criteria stated in Rolle’s theorem and find all values $c$ in the given interval where $f\prime (c)=0.$

1. $f(x)={x}^{2}+2x$ over $[-2,0]$
2. $f(x)={x}^{3}-4x$ over $[-2,2]$

**Solution.** 1. Since $f$ is a polynomial, it is continuous and differentiable everywhere. In addition, $f(-2)=0=f(0).$ Therefore, $f$ satisfies the criteria of Rolle’s theorem. We conclude that there exists at least one value $c\in (-2,0)$ such that $f\prime (c)=0.$ Since $f\prime (x)=2x+2=2(x+1),$ we see that $f\prime (c)=2(c+1)=0$ implies $c=-1$ as shown in the following graph.
  images/CNX_Calc_Figure_04_04_003.jpg
2. As in part a. $f$ is a polynomial and therefore is continuous and differentiable everywhere. Also, $f(-2)=0=f(2).$ That said, $f$ satisfies the criteria of Rolle’s theorem. Differentiating, we find that $f\prime (x)=3{x}^{2}-4.$ Therefore, $f\prime (c)=0$ when $x=\pm \frac{2}{\sqrt{3}}.$ Both points are in the interval $[-2,2],$ and, therefore, both points satisfy the conclusion of Rolle’s theorem as shown in the following graph.
  images/CNX_Calc_Figure_04_04_004.jpg

**Checkpoint 4.14.** Verify that the function $f(x)=2{x}^{2}-8x+6$ defined over the interval $[1,3]$ satisfies the conditions of Rolle’s theorem. Find all points $c$ guaranteed by Rolle’s theorem.

**Solution.** $c=2$

**Hint.** Find all values $c,$ where $f\prime (c)=0.$

### The Mean Value Theorem and Its Meaning

Rolle’s theorem is a special case of the Mean Value Theorem. In Rolle’s theorem, we consider differentiable functions $f$ defined on a closed interval $[a,b]$ with $f(a)=f(b)$. The Mean Value Theorem generalizes Rolle’s theorem by considering functions that do not necessarily have equal value at the endpoints. Consequently, we can view the Mean Value Theorem as a slanted version of Rolle’s theorem (Figure 4.24). The Mean Value Theorem states that if $f$ is continuous over the closed interval $[a,b]$ and differentiable over the open interval $(a,b),$ then there exists a point $c\in (a,b)$ such that the tangent line to the graph of $f$ at $c$ is parallel to the secant line connecting $(a,f(a))$ and $(b,f(b)).$

![The Mean Value Theorem says that for a function that meets its conditions, at some point the tangent line has the same slope as the secant line between the ends. For this function, there are two values ${c}_{1}$ and ${c}_{2}$ such that the tangent line to $f$ at ${c}_{1}$ and ${c}_{2}$ has the same slope as the secant line.](images/CNX_Calc_Figure_04_04_010.jpg)

> **Mean Value Theorem.** Let $f$ be continuous over the closed interval $[a,b]$ and differentiable over the open interval $(a,b).$ Then, there exists at least one point $c\in (a,b)$ such that
> $$f\prime (c)=\frac{f(b)-f(a)}{b-a}.$$

#### Proof

The proof follows from Rolle’s theorem by introducing an appropriate function that satisfies the criteria of Rolle’s theorem. Consider the line connecting $(a,f(a))$ and $(b,f(b)).$ Since the slope of that line is

$$\frac{f(b)-f(a)}{b-a}$$

and the line passes through the point $(a,f(a)),$ the equation of that line can be written as

$$y=\frac{f(b)-f(a)}{b-a}(x-a)+f(a).$$

Let $g(x)$ denote the vertical difference between the point $(x,f(x))$ and the point $(x,y)$ on that line. Therefore,

$$g(x)=f(x)-[\frac{f(b)-f(a)}{b-a}(x-a)+f(a)]\text{.}$$

![The value $g(x)$ is the vertical difference between the point $(x,f(x))$ and the point $(x,y)$ on the secant line connecting $(a,f(a))$ and $(b,f(b)).$](images/CNX_Calc_Figure_04_04_011.jpg)

Since the graph of $f$ intersects the secant line when $x=a$ and $x=b,$ we see that $g(a)=0=g(b).$ Since $f$ is a differentiable function over $(a,b),$ $g$ is also a differentiable function over $(a,b).$ Furthermore, since $f$ is continuous over $[a,b],$ $g$ is also continuous over $[a,b].$ Therefore, $g$ satisfies the criteria of Rolle’s theorem. Consequently, there exists a point $c\in (a,b)$ such that $g\prime (c)=0.$ Since

$$g\prime (x)=f\prime (x)-\frac{f(b)-f(a)}{b-a},$$

we see that

$$g\prime (c)=f\prime (c)-\frac{f(b)-f(a)}{b-a}.$$

Since $g\prime (c)=0,$ we conclude that

$$f\prime (c)=\frac{f(b)-f(a)}{b-a}.$$

□

**Example 4.15.** *Verifying that the Mean Value Theorem Applies.* For $f(x)=\sqrt{x}$ over the interval $[0,9],$ show that $f$ satisfies the hypothesis of the Mean Value Theorem, and therefore there exists at least one value $c\in (0,9)$ such that ${f}^{\prime }(c)$ is equal to the slope of the line connecting $(0,f(0))$ and $(9,f(9)).$ Find these values $c$ guaranteed by the Mean Value Theorem.

**Solution.** We know that $f(x)=\sqrt{x}$ is continuous over $[0,9]$ and differentiable over $(0,9).$ Therefore, $f$ satisfies the hypotheses of the Mean Value Theorem, and there must exist at least one value $c\in (0,9)$ such that ${f}^{\prime }(c)$ is equal to the slope of the line connecting $(0,f(0))$ and $(9,f(9))$ (Figure 4.26). To determine which value(s) of $c$ are guaranteed, first calculate the derivative of $f.$ The derivative ${f}^{\prime }(x)=\frac{1}{(2\sqrt{x})}.$ The slope of the line connecting $(0,f(0))$ and $(9,f(9))$ is given by

$$\frac{f(9)-f(0)}{9-0}=\frac{\sqrt{9}-\sqrt{0}}{9-0}=\frac{3}{9}=\frac{1}{3}.$$

We want to find $c$ such that ${f}^{\prime }(c)=\frac{1}{3}.$ That is, we want to find $c$ such that

$$\frac{1}{2\sqrt{c}}=\frac{1}{3}.$$

Solving this equation for $c,$ we obtain $c=\frac{9}{4}.$ At this point, the slope of the tangent line equals the slope of the line joining the endpoints.

![The slope of the tangent line at $c=9\text{/}4$ is the same as the slope of the line segment connecting $(0,0)$ and $(9,3).$](images/CNX_Calc_Figure_04_04_006.jpg)

One application that helps illustrate the Mean Value Theorem involves velocity. For example, suppose we drive a car for 1 h down a straight road with an average velocity of 45 mph. Let $s(t)$ and $v(t)$ denote the position and velocity of the car, respectively, for $0\le t\le 1$ h. Assuming that the position function $s(t)$ is differentiable, we can apply the Mean Value Theorem to conclude that, at some time $c\in (0,1),$ the speed of the car was exactly

$$v(c)={s}^{\prime }(c)=\frac{s(1)-s(0)}{1-0}=45\;\text{mph}.$$

**Example 4.16.** *Mean Value Theorem and Velocity.* If a rock is dropped from a height of 100 ft, its position $t$ seconds after it is dropped until it hits the ground is given by the function $s(t)=-16{t}^{2}+100.$

1. Determine how long it takes before the rock hits the ground.
2. Find the average velocity ${v}_{\text{avg}}$ of the rock for when the rock is released and the rock hits the ground.
3. Find the time $t$ guaranteed by the Mean Value Theorem when the instantaneous velocity of the rock is ${v}_{\text{avg}}.$

**Solution.** 1. When the rock hits the ground, its position is $s(t)=0.$ Solving the equation $-16{t}^{2}+100=0$ for $t,$ we find that $t=\pm \frac{5}{2}\;\sec  .$ Since we are only considering $t\ge 0,$ the ball will hit the ground $\frac{5}{2}$ sec after it is dropped.
2. The average velocity is given by
  $${v}_{\text{avg}}=\frac{s(5\text{/}2)-s(0)}{5\text{/}2-0}=\frac{0-100}{5\text{/}2}=-40\;\text{ft/sec}.$$
3. The instantaneous velocity is given by the derivative of the position function. Therefore, we need to find a time $t$ such that $v(t)={s}^{\prime }(t)={v}_{\text{avg}}=-40\;\text{ft/sec}.$ Since $s(t)$ is continuous over the interval $[0,5\text{/}2]$ and differentiable over the interval $(0,5\text{/}2),$ by the Mean Value Theorem, there is guaranteed to be a point $c\in (0,5\text{/}2)$ such that
  $${s}^{\prime }(c)=\frac{s(5\text{/}2)-s(0)}{5\text{/}2-0}=-40.$$
  Taking the derivative of the position function $s(t),$ we find that ${s}^{\prime }(t)=-32t.$ Therefore, the equation reduces to ${s}^{\prime }(c)=-32c=-40.$ Solving this equation for $c,$ we have $c=\frac{5}{4}.$ Therefore, $\frac{5}{4}$ sec after the rock is dropped, the instantaneous velocity equals the average velocity of the rock during its free fall: $-40$ ft/sec.
  images/CNX_Calc_Figure_04_04_007.jpg

**Checkpoint 4.15.** Suppose a ball is dropped from a height of 200 ft. Its position at time $t$ is $s(t)=-16{t}^{2}+200.$ Find the time $t$ when the instantaneous velocity of the ball equals its average velocity.

**Solution.** $\frac{5}{2\sqrt{2}}$ sec

**Hint.** First, determine how long it takes for the ball to hit the ground. Then, find the average velocity of the ball from the time it is dropped until it hits the ground.

### Corollaries of the Mean Value Theorem

Let’s now look at three corollaries of the Mean Value Theorem. These results have important consequences, which we use in upcoming sections.

At this point, we know the derivative of any constant function is zero. The Mean Value Theorem allows us to conclude that the converse is also true. In particular, if ${f}^{\prime }(x)=0$ for all $x$ in some interval $I,$ then $f(x)$ is constant over that interval. This result may seem intuitively obvious, but it has important implications that are not obvious, and we discuss them shortly.

> **Corollary 1: Functions with a Derivative of Zero.** Let $f$ be differentiable over an interval $I.$ If ${f}^{\prime }(x)=0$ for all $x\in I,$ then $f(x)=$ constant for all $x\in I.$

#### Proof

Since $f$ is differentiable over $I,$ $f$ must be continuous over $I.$ Suppose $f(x)$ is not constant for all $x$ in $I.$ Then there exist $a,b\in I,$ where $a\ne b$ and $f(a)\ne f(b).$ Choose the notation so that $a<b.$ Therefore,

$$\frac{f(b)-f(a)}{b-a}\ne 0.$$

Since $f$ is a differentiable function, by the Mean Value Theorem, there exists $c\in (a,b)$ such that

$${f}^{\prime }(c)=\frac{f(b)-f(a)}{b-a}.$$

Therefore, there exists $c\in I$ such that ${f}^{\prime }(c)\ne 0,$ which contradicts the assumption that ${f}^{\prime }(x)=0$ for all $x\in I.$

□

From Section 4.4, it follows that if two functions have the same derivative, they differ by, at most, a constant.

> **Corollary 2: Constant Difference Theorem.** If $f$ and $g$ are differentiable over an interval $I$ and ${f}^{\prime }(x)={g}^{\prime }(x)$ for all $x\in I,$ then $f(x)=g(x)+C$ for some constant $C.$

#### Proof

Let $h(x)=f(x)-g(x).$ Then, ${h}^{\prime }(x)={f}^{\prime }(x)-{g}^{\prime }(x)=0$ for all $x\in I.$ By Corollary 1, there is a constant $C$ such that $h(x)=C$ for all $x\in I.$ Therefore, $f(x)=g(x)+C$ for all $x\in I.$

□

This fact is important because it means that for a given function $f,$ if there exists a function $F$ such that ${F}^{\prime }(x)=f(x);$ then, the only other functions that have a derivative equal to $f$ are $F(x)+C$ for some constant $C.$ We discuss this result in more detail later in the chapter.

The third corollary of the Mean Value Theorem discusses when a function is increasing and when it is decreasing. Recall that a function $f$ is increasing over $I$ if $f({x}_{1})<f({x}_{2})$ whenever ${x}_{1}<{x}_{2},$ whereas $f$ is decreasing over $I$ if $f{(x)}_{1}>f({x}_{2})$ whenever ${x}_{1}<{x}_{2}.$ Using the Mean Value Theorem, we can show that if the derivative of a function is positive, then the function is increasing; if the derivative is negative, then the function is decreasing (Figure 4.28). We make use of this fact in the next section, where we show how to use the derivative of a function to locate local maximum and minimum values of the function, and how to determine the shape of the graph.

![If a function has a positive derivative over some interval $I,$ then the function increases over that interval $I;$ if the derivative is negative over some interval $I,$ then the function decreases over that interval $I.$](images/CNX_Calc_Figure_04_04_008.jpg)

> **Corollary 3: Increasing and Decreasing Functions.** Let $f$ be continuous over the closed interval $[a,b]$ and differentiable over the open interval $(a,b).$
> 1. If ${f}^{\prime }(x)>0$ for all $x\in (a,b),$ then $f$ is an increasing function over $[a,b].$
> 2. If ${f}^{\prime }(x)<0$ for all $x\in (a,b),$ then $f$ is a decreasing function over $[a,b].$

#### Proof

We will prove i.; the proof of ii. is similar. Suppose $f$ is continuous and differentiable over an interval $I$ and $f'\left( x \right)>0$ for all $x\in I$. By way of contradiction, suppose that $f$ is not an increasing function on $I$. Then there exist $a$ and $b$ in $I$ such that $a<b$, but $f\left( a \right)>f\left( b \right)$. Since $f$ is a differentiable function over $I$, the Mean Value Theorem guarantees that there is some value $c\in \left( a,b \right)$ such that

$${f}^{\prime }(c)=\frac{f(b)-f(a)}{b-a}.$$

Now $a<b$, so $b-a>0$. Because $f\left( a \right)>f\left( b \right)$, it follows that $f\left( b \right)-f\left( a \right)<0$. It follows that the quotient of $f\left( b \right)-f\left( a \right)$ and $b-a$ is negative. So, for c,

$${f}^{\prime }(c)=\frac{f(b)-f(a)}{b-a}<0.$$

However, ${f}^{\prime }(x)>0$ for all $x\in I$ including $c$. This is a contradiction. The assumption that $f$ is not an increasing function on $I$ is false. Therefore, $f$ must be increasing throughout $I$.

□

### Key Concepts

- If $f$ is continuous over $[a,b]$ and differentiable over $(a,b)$ and $f(a)=f(b),$ then there exists a point $c\in (a,b)$ such that ${f}^{\prime }(c)=0.$ This is Rolle’s theorem.
- If $f$ is continuous over $[a,b]$ and differentiable over $(a,b),$ then there exists a point $c\in (a,b)$ such that
  $$f\prime (c)=\frac{f(b)-f(a)}{b-a}.$$
  This is the Mean Value Theorem.
- If $f\prime (x)=0$ over an interval $I,$ then $f$ is constant over $I.$
- If two differentiable functions $f$ and $g$ satisfy ${f}^{\prime }(x)={g}^{\prime }(x)$ over $I,$ then $f(x)=g(x)+C$ for some constant $C.$
- If ${f}^{\prime }(x)>0$ over an interval $I,$ then $f$ is increasing over $I.$ If ${f}^{\prime }(x)<0$ over $I,$ then $f$ is decreasing over $I.$

### Exercises

**1.** Why do you need continuity to apply the Mean Value Theorem? Construct a counterexample.

**2.** Why do you need differentiability to apply the Mean Value Theorem? Find a counterexample.

**Solution.** One example is $f(x)=|x|+3,\;-2\le x\le 2$

**3.** When are Rolle’s theorem and the Mean Value Theorem equivalent?

**4.** If you have a function with a discontinuity, is it still possible to have ${f}^{\prime }(c)(b-a)=f(b)-f(a)?$ Draw such an example or prove why not.

**Solution.** Yes, but the Mean Value Theorem still does not apply

For the following exercises, determine over what intervals (if any) the Mean Value Theorem applies. Justify your answer.

**5.** $y=\sin  (pix)$

**6.** $y=\frac{1}{{x}^{3}}$

**Solution.** Any closed interval in $(-\infty ,0) \text{or} (0,\infty )$

**7.** $y=\sqrt{4-{x}^{2}}$

**8.** $y=\sqrt{{x}^{2}-4}$

**Solution.** Any closed interval in $(-\infty ,-2) \text{or} (2,\infty )$

**9.** $y=\ln  (3x-5)$

For the following exercises, graph the functions on a calculator and draw the secant line that connects the endpoints. Estimate the number of points $c$ such that ${f}^{\prime }(c)(b-a)=f(b)-f(a).$

**10.** **[T]** $y=3{x}^{3}+2x+1$ over $[-1,1]$

**Solution.** 2 points

**11.** **[T]** $y=\tan  (\frac{pi}{4}x)$ over $[-\frac{3}{2},\frac{3}{2}]$

**12.** **[T]** $y={x}^{2}\cos  (pix)$ over $[-2,2]$

**Solution.** 5 points

**13.** **[T]** $y={x}^{6}-\frac{3}{4}{x}^{5}-\frac{9}{8}{x}^{4}+\frac{15}{16}{x}^{3}+\frac{3}{32}{x}^{2}+\frac{3}{16}x+\frac{1}{32}$ over $[-1,1]$

For the following exercises, find all points $0<c<2$ predicted by the Mean Value Theorem satisfying $f(2)-f(0)={f}^{\prime }(c)(2-0).$

**14.** $f(x)={x}^{3}$

**Solution.** $c=\frac{2\sqrt{3}}{3}$

**15.** $f(x)=\sin  (pix)$

**16.** $f(x)=\cos  (2pix)$

**Solution.** $c=\frac{1}{2},1,\frac{3}{2}$

**17.** $f(x)=1+x+{x}^{2}$

**18.** $f(x)={(x-1)}^{10}$

**Solution.** $c=1$

**19.** $f(x)={(x-1)}^{9}$

For the following exercises, show there is no $c$ such that $f(1)-f(-1)={f}^{\prime }(c)(2).$ Explain why the Mean Value Theorem does not apply over the interval $[-1,1].$

**20.** $f(x)=|x-\frac{1}{2}|$

**Solution.** Not differentiable

**21.** $f(x)=\frac{1}{{x}^{2}}$

**22.** $f(x)=\sqrt{|x|}$

**Solution.** Not differentiable

**23.** $f(x)=\lfloor x\rfloor$ (*Hint*: This is called the *floor function* and it is defined so that $f(x)$ is the largest integer less than or equal to $x.)$

For the following exercises, determine whether the Mean Value Theorem applies for the functions over the given interval $[a,b].$ Justify your answer.

**24.** $y={e}^{x}$ over $[0,1]$

**Solution.** Yes

**25.** $y=\ln  (2x+3)$ over $[-\frac{3}{2},0]$

**26.** $f(x)=\tan  (2pix)$ over $[0,2]$

**Solution.** The Mean Value Theorem does not apply since the function is discontinuous at $x=\frac{1}{4},\frac{3}{4},\frac{5}{4},\frac{7}{4}.$

**27.** $y=\sqrt{9-{x}^{2}}$ over $[-3,3]$

**28.** $y=\frac{1}{|x+1|}$ over $[0,3]$

**Solution.** Yes

**29.** $y={x}^{3}+2x+1$ over $[0,6]$

**30.** $y=\frac{{x}^{2}+3x+2}{x}$ over $[-1,1]$

**Solution.** The Mean Value Theorem does not apply; discontinuous at $x=0.$

**31.** $y=\frac{x}{\sin  (pix)+1}$ over $[0,1]$

**32.** $y=\ln  (x+1)$ over $[0,e-1]$

**Solution.** Yes

**33.** $y=x\;\sin  (pix)$ over $[0,2]$

**34.** $y=5+|x|$ over $[-1,1]$

**Solution.** The Mean Value Theorem does not apply; not differentiable at $x=0.$

For the following exercises, consider the roots of the equation.

**35.** Show that the equation $y={x}^{3}+4x+16$ has exactly one real root. What is it?

**36.** Find the conditions for exactly one root (double root) for the equation $y={x}^{2}+bx+c$

**Solution.** $b=\pm 2\sqrt{c}$

**37.** Find the conditions for $y={e}^{x}-b$ to have one root. Is it possible to have more than one root?

For the following exercises, use a calculator to graph the function over the interval $[a,b]$ and graph the secant line from $a$ to $b.$ Use the calculator to estimate all values of $c$ as guaranteed by the Mean Value Theorem. Then, find the exact value of $c,$ if possible, or write the final equation and use a calculator to estimate to four digits.

**38.** **[T]** $y=\tan  (pix)$ over $[-\frac{1}{4},\frac{1}{4}]$

**Solution.** $c=\pm \frac{1}{pi}{\cos  }^{-1}(\frac{\sqrt{pi}}{2}),$ $c=\pm 0.1533$

**39.** **[T]** $y=\frac{1}{\sqrt{x+1}}$ over $[0,3]$

**40.** **[T]** $y=|{x}^{2}+2x-4|$ over $[-4,0]$

**Solution.** The Mean Value Theorem does not apply.

**41.** **[T]** $y=x+\frac{1}{x}$ over $[\frac{1}{2},4]$

**42.** **[T]** $y=\sqrt{x+1}+\frac{1}{{x}^{2}}$ over $[3,8]$

**Solution.** $\frac{1}{2\sqrt{c+1}}-\frac{2}{{c}^{3}}=\frac{521}{2880};$ $c=3.133,5.867$

**43.** At 10:17 a.m., you pass a police car at 55 mph that is stopped on the freeway. You pass a second police car at 55 mph at 10:53 a.m., which is located 39 mi from the first police car. If the speed limit is 60 mph, can the police cite you for speeding?

**44.** Two cars drive from one stoplight to the next, leaving at the same time and arriving at the same time. Is there ever a time when they are going the same speed? Prove or disprove.

**Solution.** Yes

**45.** Show that $y={\sec  }^{2}x$ and $y={\tan  }^{2}x$ have the same derivative. What can you say about $y={\sec  }^{2}x-{\tan  }^{2}x?$

**46.** Show that $y={\csc  }^{2}x$ and $y={\cot  }^{2}x$ have the same derivative. What can you say about $y={\csc  }^{2}x-{\cot  }^{2}x?$

**Solution.** Let
    ${s}_{1}(t)$
    represent the distance of Car 1 from Stoplight 1 at time
    $t$.
    Let
    ${s}_{2}(t)$
    represent the distance of Car 2 from Stoplight 1 at time
    $t$.
    Then
    ${s}_{1}(0)=0={s}_{2}(0)$.
    Let
    $t=m$
    represent the time that the cars arrive at Stoplight 2.
    Then
    ${s}_{1}(m)=d={s}_{2}(m)$
    where
    $d$
    is the distance between the stoplights.

Define a new function
    $f(t)={s}_{1}(t)-{s}_{2}(t)$.
    Then
    $f(0)=0=f(m)$.
    By the Mean Value Theorem, there is a time
    $0<c<m$
    such that

$${f}^{\prime }(c)=\frac{f(m)-f(0)}{m-0}=\frac{0}{m}=0.$$

At time c,

$${f}^{\prime }(c)=0$$

$${s}_{1}^{\prime }(c)-{s}_{2}^{\prime }(c)=0$$

$${s}_{1}^{\prime }(c)={s}_{2}^{\prime }(c)$$

So, at time c, Car 1 and Car 2 are traveling at the same speed.

### Key Terms

- **mean value theorem** — if $f$ is continuous over $[a,b]$ and differentiable over $(a,b),$ then there exists $c\in (a,b)$ such that 
${f}^{\prime }(c)=\frac{f(b)-f(a)}{b-a}$
- **rolle’s theorem** — if $f$ is continuous over $[a,b]$ and differentiable over $(a,b),$ and if $f(a)=f(b),$ then there exists $c\in (a,b)$ such that ${f}^{\prime }(c)=0$


## 4.5. Derivatives and the Shape of a Graph


**Learning Objectives.**

- Explain how the sign of the first derivative affects the shape of a function’s graph.
- State the first derivative test for critical points.
- Use concavity and inflection points to explain how the sign of the second derivative affects the shape of a function’s graph.
- Explain the concavity test for a function over an open interval.
- Explain the relationship between a function and its first and second derivatives.
- State the second derivative test for local extrema.

Earlier in this chapter we stated that if a function $f$ has a local extremum at a point $c,$ then $c$ must be a critical point of $f.$ However, a function is not guaranteed to have a local extremum at a critical point. For example, $f(x)={x}^{3}$ has a critical point at $x=0$ since $f\prime (x)=3{x}^{2}$ is zero at $x=0,$ but $f$ does not have a local extremum at $x=0.$ Using the results from the previous section, we are now able to determine whether a critical point of a function actually corresponds to a local extreme value. In this section, we also see how the second derivative provides information about the shape of a graph by describing whether the graph of a function curves upward or curves downward.

### The First Derivative Test

Corollary $3$ of the Mean Value Theorem showed that if the derivative of a function is positive over an interval $I$ then the function is increasing over $I.$ On the other hand, if the derivative of the function is negative over an interval $I,$ then the function is decreasing over $I$ as shown in the following figure.

![Both functions are increasing over the interval $(a,b).$ At each point $x,$ the derivative $f\prime (x)>0.$ Both functions are decreasing over the interval $(a,b).$ At each point $x,$ the derivative $f\prime (x)<0.$](images/CNX_Calc_Figure_04_05_001.jpg)

A continuous function $f$ has a local maximum at point $c$ if and only if $f$ switches from increasing to decreasing at point $c.$ Similarly, $f$ has a local minimum at $c$ if and only if $f$ switches from decreasing to increasing at $c.$ If $f$ is a continuous function over an interval $I$ containing $c$ and differentiable over $I,$ except possibly at $c,$ the only way $f$ can switch from increasing to decreasing (or vice versa) at point $c$ is if ${f}^{\prime }$ changes sign as $x$ increases through $c.$ If $f$ is differentiable at $c,$ the only way that ${f}^{\prime }$ can change sign as $x$ increases through $c$ is if ${f}^{\prime }(c)=0.$ Therefore, for a function $f$ that is continuous over an interval $I$ containing $c$ and differentiable over $I,$ except possibly at $c,$ the only way $f$ can switch from increasing to decreasing (or vice versa) is if $f\prime (c)=0$ or ${f}^{\prime }(c)$ is undefined. Consequently, to locate local extrema for a function $f,$ we look for points $c$ in the domain of $f$ such that $f\prime (c)=0$ or ${f}^{\prime }(c)$ is undefined. Recall that such points are called critical points of $f.$

Note that $f$ need not have local extrema at a critical point. The critical points are candidates for local extrema only. In Figure 4.30, we show that if a continuous function $f$ has a local extremum, it must occur at a critical point, but a function may not have a local extremum at a critical point. We show that if $f$ has a local extremum at a critical point, then the sign of ${f}^{\prime }$ switches as $x$ increases through that point.

![The function $f$ has four critical points: $a,b,c,\;\text{and}\;d.$ The function $f$ has local maxima at $a$ and $d,$ and a local minimum at $b.$ The function $f$ does not have a local extremum at $c.$ The sign of $f\prime$ changes at all local extrema.](images/CNX_Calc_Figure_04_05_002.jpg)

Using Figure 4.30, we summarize the main results regarding local extrema.

- If a continuous function $f$ has a local extremum, it must occur at a critical point $c.$
- The function has a local extremum at the critical point $c$ if and only if the derivative ${f}^{\prime }$ switches sign as $x$ increases through $c.$
- Therefore, to test whether a function has a local extremum at a critical point $c,$ we must determine the sign of ${f}^{\prime }(x)$ to the left and right of $c.$

This result is known as the *first derivative test*.

> **First Derivative Test.** Suppose that $f$ is a continuous function over an interval $I$ containing a critical point $c.$ If $f$ is differentiable over $I,$ except possibly at point $c,$ then $f(c)$ satisfies one of the following descriptions:
> 1. If ${f}^{\prime }$ changes sign from positive when $x<c$ to negative when $x>c,$ then $f(c)$ is a local maximum of $f.$
> 2. If ${f}^{\prime }$ changes sign from negative when $x<c$ to positive when $x>c,$ then $f(c)$ is a local minimum of $f.$
> 3. If $f\prime$ has the same sign for $x<c$ and $x>c,$ then $f(c)$ is neither a local maximum nor a local minimum of $f.$

We can summarize the first derivative test as a strategy for locating local extrema.

> **Using the First Derivative Test.** Consider a function $f$ that is continuous over an interval $I.$
> 1. Find all critical points of $f$ and divide the interval $I$ into smaller intervals using the critical points as endpoints.
> 2. Analyze the sign of $f\prime$ in each of the subintervals. If $f\prime$ is continuous over a given subinterval (which is typically the case), then the sign of $f\prime$ in that subinterval does not change and, therefore, can be determined by choosing an arbitrary test point $x$ in that subinterval and by evaluating the sign of $f\prime$ at that test point. Use the sign analysis to determine whether $f$ is increasing or decreasing over that interval. 
>   *Note:* If $f\prime$ is not continuous throughout $I$, then include points of discontinuity along with critical points as endpoints when dividing $I$ into subintervals.
> 3. Use Section 4.5 and the results of step $2$ to determine whether $f$ has a local maximum, a local minimum, or neither at each of the critical points.

Now let’s look at how to use this strategy to locate all local extrema for particular functions.

**Example 4.17.** *Using the First Derivative Test to Find Local Extrema.* Use the first derivative test to find the location of all local extrema for $f(x)={x}^{3}-3{x}^{2}-9x-1.$ Use a graphing utility to confirm your results.

**Solution.** Step 1. The derivative is ${f}^{\prime }(x)=3{x}^{2}-6x-9.$ To find the critical points, we need to find where ${f}^{\prime }(x)=0.$ Factoring the polynomial, we conclude that the critical points must satisfy

$$3({x}^{2}-2x-3)=3(x-3)(x+1)=0.$$

Therefore, the critical points are $x=3,-1.$ Now divide the interval $(-\infty ,\infty )$ into the smaller intervals $(-\infty ,-1),(-1,3)\;\text{and}\;(3,\infty ).$

Step 2. Since $f\prime$ is a continuous function, to determine the sign of ${f}^{\prime }(x)$ over each subinterval, it suffices to choose a point over each of the intervals $(-\infty ,-1),(-1,3)\;\text{and}\;(3,\infty )$ and determine the sign of ${f}^{\prime }$ at each of these points. For example, let’s choose $x=-2,x=0,\;\text{and}\;x=4$ as test points.

|  |  | ${f}^{\prime }(x)=3(x-3)(x+1)$ |  |
|---|---|---|---|
| $(-\infty ,-1)$ | $x=-2$ | $(\text{+})(-)(-)=+$ | $f$ |
| $(-1,3)$ | $x=0$ | $(\text{+})(-)(\text{+})=-$ | $f$ |
| $(3,\infty )$ | $x=4$ | $(\text{+})(\text{+})(\text{+})=+$ | $f$ |

Step 3. Since ${f}^{\prime }$ switches sign from positive to negative as $x$ increases through $-1,f$ has a local maximum at $x=-1.$ Since ${f}^{\prime }$ switches sign from negative to positive as $x$ increases through $3,f$ has a local minimum at $x=3.$ These analytical results agree with the following graph.

![The function $f$ has a maximum at $x=-1$ and a minimum at $x=3$](images/CNX_Calc_Figure_04_05_008.jpg)

**Checkpoint 4.16.** Use the first derivative test to locate all local extrema for $f(x)=-{x}^{3}+\frac{3}{2}{x}^{2}+18x.$

**Solution.** $f$ has a local minimum at $-2$ and a local maximum at $3.$

**Hint.** Find all critical points of $f$ and determine the signs of ${f}^{\prime }(x)$ over particular intervals determined by the critical points.

**Example 4.18.** *Using the First Derivative Test.* Use the first derivative test to find the location of all local extrema for $f(x)=5{x}^{1\text{/}3}-{x}^{5\text{/}3}.$ Use a graphing utility to confirm your results.

**Solution.** Step 1. The derivative is

$${f}^{\prime }(x)=\frac{5}{3}{x}^{-2\text{/}3}-\frac{5}{3}{x}^{2\text{/}3}=\frac{5}{3{x}^{2\text{/}3}}-\frac{5{x}^{2\text{/}3}}{3}=\frac{5-5{x}^{4\text{/}3}}{3{x}^{2\text{/}3}}=\frac{5(1-{x}^{4\text{/}3})}{3{x}^{2\text{/}3}}.$$

The derivative ${f}^{\prime }(x)=0$ when $1-{x}^{4\text{/}3}=0.$ Therefore, ${f}^{\prime }(x)=0$ at $x=\pm 1.$ The derivative ${f}^{\prime }(x)$ is undefined at $x=0.$ Therefore, we have three critical points: $x=0,$ $x=1,$ and $x=-1.$ Consequently, divide the interval $(-\infty ,\infty )$ into the smaller intervals $(-\infty ,-1),(-1,0),(0,1),$ and $(1,\infty ).$

Step 2: Since ${f}^{\prime }$ is continuous over each subinterval, it suffices to choose a test point $x$ in each of the intervals from step $1$ and determine the sign of ${f}^{\prime }$ at each of these points. The points $x=-2,x=-\frac{1}{2},x=\frac{1}{2},\;\text{and}\;x=2$ are test points for these intervals.

|  |  | ${f}^{\prime }(x)=\frac{5(1-{x}^{4\text{/}3})}{3{x}^{2\text{/}3}}$ |  |
|---|---|---|---|
| $(-\infty ,-1)$ | $x=-2$ | $\frac{(\text{+})(-)}{+}=-$ | $f$ |
| $(-1,0)$ | $x=-\frac{1}{2}$ | $\frac{(\text{+})(\text{+})}{+}=+$ | $f$ |
| $(0,1)$ | $x=\frac{1}{2}$ | $\frac{(\text{+})(\text{+})}{+}=+$ | $f$ |
| $(1,\infty )$ | $x=2$ | $\frac{(\text{+})(-)}{+}=-$ | $f$ |

Step 3: Since $f$ is decreasing over the interval $(-\infty ,-1)$ and increasing over the interval $(-1,0),$ $f$ has a local minimum at $x=-1.$ Since $f$ is increasing over the interval $(-1,0)$ and the interval $(0,1),$ $f$ does not have a local extremum at $x=0.$ Since $f$ is increasing over the interval $(0,1)$ and decreasing over the interval $(1,\infty ),f$ has a local maximum at $x=1.$ The analytical results agree with the following graph.

![The function *f* has a local minimum at $x=-1$ and a local maximum at $x=1.$](images/CNX_Calc_Figure_04_05_009.jpg)

**Checkpoint 4.17.** Use the first derivative test to find all local extrema for $f(x)=\sqrt[3]{x-1}.$

**Solution.** $f$ has no local extrema because ${f}^{\prime }$ does not change sign at $x=1.$

**Hint.** The only critical point of $f$ is $x=1.$

### Concavity and Points of Inflection

We now know how to determine where a function is increasing or decreasing. However, there is another issue to consider regarding the shape of the graph of a function. If the graph curves, does it curve upward or curve downward? This notion is called the *concavity* of the function.

Figure 4.33(a) shows a function $f$ with a graph that curves upward. As $x$ increases, the slope of the tangent line increases. Thus, since the derivative increases as $x$ increases, ${f}^{\prime }$ is an increasing function. We say this function $f$ is concave up. Figure 4.33(b) shows a function $f$ that curves downward. As $x$ increases, the slope of the tangent line decreases. Since the derivative decreases as $x$ increases, ${f}^{\prime }$ is a decreasing function. We say this function $f$ is concave down.

> **Definition.** Let $f$ be a function that is differentiable over an open interval $I.$ If ${f}^{\prime }$ is increasing over $I,$ we say $f$ is *concave up* over $I.$ If ${f}^{\prime }$ is decreasing over $I,$ we say $f$ is *concave down* over $I.$

![(a), (c) Since $f\prime$ is increasing over the interval $(a,b),$ we say $f$ is concave up over $(a,b).$ (b), (d) Since $f\prime$ is decreasing over the interval $(a,b),$ we say $f$ is concave down over $(a,b).$](images/CNX_Calc_Figure_04_05_010.jpg)

In general, without having the graph of a function $f,$ how can we determine its concavity? By definition, a function $f$ is concave up if ${f}^{\prime }$ is increasing. From Corollary $3,$ we know that if ${f}^{\prime }$ is a differentiable function, then ${f}^{\prime }$ is increasing if its derivative ${f}^{\prime\prime }(x)>0.$ Therefore, a function $f$ that is twice differentiable is concave up when ${f}^{\prime\prime }(x)>0.$ Similarly, a function $f$ is concave down if ${f}^{\prime }$ is decreasing. We know that a differentiable function ${f}^{\prime }$ is decreasing if its derivative ${f}^{\prime\prime }(x)<0.$ Therefore, a twice-differentiable function $f$ is concave down when ${f}^{\prime\prime }(x)<0.$ Applying this logic is known as the *concavity test*.

> **Test for Concavity.** Let $f$ be a function that is twice differentiable over an interval $I.$
> 1. If ${f}^{\prime\prime }(x)>0$ for all $x\in I,$ then $f$ is concave up over $I.$
> 2. If ${f}^{\prime\prime }(x)<0$ for all $x\in I,$ then $f$ is concave down over $I.$

We conclude that we can determine the concavity of a function $f$ by looking at the second derivative of $f.$ In addition, we observe that a function $f$ can switch concavity (Figure 4.34). However, a continuous function can switch concavity only at a point $x$ if ${f}^{\prime\prime }(x)=0$ or ${f}^{\prime\prime }(x)$ is undefined. Consequently, to determine the intervals where a function $f$ is concave up and concave down, we look for those values of $x$ where ${f}^{\prime\prime }(x)=0$ or ${f}^{\prime\prime }(x)$ is undefined. When we have determined these points, we divide the domain of $f$ into smaller intervals and determine the sign of ${f}^{\prime\prime }$ over each of these smaller intervals. If ${f}^{\prime\prime }$ changes sign as we pass through a point $x,$ then $f$ changes concavity. It is important to remember that a function $f$ may not change concavity at a point $x$ even if ${f}^{\prime\prime }(x)=0$ or ${f}^{\prime\prime }(x)$ is undefined. If, however, $f$ does change concavity at a point $a$ and $f$ is continuous at $a,$ we say the point $(a,f(a))$ is an inflection point of $f.$

> **Definition.** If $f$ is continuous at $a$ and $f$ changes concavity at $a,$ the point $(a,f(a))$ is an *inflection point* of $f.$

![Since ${f}^{\prime\prime }(x)>0$ for $x<a,$ the function $f$ is concave up over the interval $(-\infty ,a).$ Since ${f}^{\prime\prime }(x)<0$ for $x>a,$ the function $f$ is concave down over the interval $(a,\infty ).$ The point $(a,f(a))$ is an inflection point of $f.$](images/CNX_Calc_Figure_04_05_004.jpg)

**Example 4.19.** *Testing for Concavity.* For the function $f(x)={x}^{3}-6{x}^{2}+9x+30,$ determine all intervals where $f$ is concave up and all intervals where $f$ is concave down. List all inflection points for $f.$ Use a graphing utility to confirm your results.

**Solution.** To determine concavity, we need to find the second derivative ${f}^{\prime\prime }(x).$ The first derivative is $f\prime (x)=3{x}^{2}-12x+9,$ so the second derivative is ${f}^{\prime\prime }(x)=6x-12.$ If the function changes concavity, it occurs either when ${f}^{\prime\prime }(x)=0$ or ${f}^{\prime\prime }(x)$ is undefined. Since ${f}^{\prime\prime }$ is defined for all real numbers $x,$ we need only find where ${f}^{\prime\prime }(x)=0.$ Solving the equation $6x-12=0,$ we see that $x=2$ is the only place where $f$ could change concavity. We now test points over the intervals $(-\infty ,2)$ and $(2,\infty )$ to determine the concavity of $f.$ The points $x=0$ and $x=3$ are test points for these intervals.

|  |  | ${f}^{\prime\prime }(x)=6x-12$ |  |
|---|---|---|---|
| $(-\infty ,2)$ | $x=0$ | $-$ | $f$ |
| $(2,\infty )$ | $x=3$ | $+$ | $f$ |

We conclude that $f$ is concave down over the interval $(-\infty ,2)$ and concave up over the interval $(2,\infty ).$ Since $f$ changes concavity at $x=2,$ the point $(2,f(2))=(2,32)$ is an inflection point. Figure 4.35 confirms the analytical results.

![The given function has a point of inflection at $(2,32)$ where the graph changes concavity.](images/CNX_Calc_Figure_04_05_011.jpg)

**Checkpoint 4.18.** For $f(x)=-{x}^{3}+\frac{3}{2}{x}^{2}+18x,$ find all intervals where $f$ is concave up and all intervals where $f$ is concave down.

**Solution.** $f$ is concave up over the interval $(-\infty ,\frac{1}{2})$ and concave down over the interval $(\frac{1}{2},\infty )$

**Hint.** Find where ${f}^{\prime\prime }(x)=0.$

We now summarize, in Section 4.5, the information that the first and second derivatives of a function $f$ provide about the graph of $f,$ and illustrate this information in Figure 4.36.

| $f\prime$ | ${f}^{\prime\prime }$ | $f$ |  |
|---|---|---|---|
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |

![Consider a twice-differentiable function $f$ over an open interval $I.$ If $f\prime (x)>0$ for all $x\in I,$ the function is increasing over $I.$ If $f\prime (x)<0$ for all $x\in I,$ the function is decreasing over $I.$ If ${f}^{\prime\prime }(x)>0$ for all $x\in I,$ the function is concave up. If ${f}^{\prime\prime }(x)<0$ for all $x\in I,$ the function is concave down on $I.$](images/CNX_Calc_Figure_04_05_005.jpg)

### The Second Derivative Test

The first derivative test provides an analytical tool for finding local extrema, but the second derivative can also be used to locate extreme values. Using the second derivative can sometimes be a simpler method than using the first derivative.

We know that if a continuous function has local extrema, it must occur at a critical point. However, a function need not have local extrema at a critical point. Here we examine how the *second derivative test* can be used to determine whether a function has a local extremum at a critical point. Let $f$ be a twice-differentiable function such that ${f}^{\prime }(a)=0$ and ${f}^{\prime\prime }$ is continuous over an open interval $I$ containing $a.$ Suppose ${f}^{\prime\prime }(a)<0.$ Since ${f}^{\prime\prime }$ is continuous over $I,$ ${f}^{\prime\prime }(x)<0$ for all $x\in I$ (Figure 4.37). Then, by Corollary $3,$ ${f}^{\prime }$ is a decreasing function over $I.$ Since ${f}^{\prime }(a)=0,$ we conclude that for all $x\in I,{f}^{\prime }(x)>0$ if $x<a$ and ${f}^{\prime }(x)<0$ if $x>a.$ Therefore, by the first derivative test, $f$ has a local maximum at $x=a.$ On the other hand, suppose there exists a point $b$ such that ${f}^{\prime }(b)=0$ but ${f}^{\prime\prime }(b)>0.$ Since ${f}^{\prime\prime }$ is continuous over an open interval $I$ containing $b,$ then ${f}^{\prime\prime }(x)>0$ for all $x\in I$ (Figure 4.37). Then, by Corollary $3,{f}^{\prime }$ is an increasing function over $I.$ Since ${f}^{\prime }(b)=0,$ we conclude that for all $x\in I,$ ${f}^{\prime }(x)<0$ if $x<b$ and ${f}^{\prime }(x)>0$ if $x>b.$ Therefore, by the first derivative test, $f$ has a local minimum at $x=b.$

![Consider a twice-differentiable function $f$ such that ${f}^{\prime\prime }$ is continuous. Since $f\prime (a)=0$ and ${f}^{\prime\prime }(a)<0,$ there is an interval $I$ containing $a$ such that for all $x$ in $I,$ $f$ is increasing if $x<a$ and $f$ is decreasing if $x>a.$ As a result, $f$ has a local maximum at $x=a.$ Since $f\prime (b)=0$ and ${f}^{\prime\prime }(b)>0,$ there is an interval $I$ containing $b$ such that for all $x$ in $I,$ $f$ is decreasing if $x<b$ and $f$ is increasing if $x>b.$ As a result, $f$ has a local minimum at $x=b.$](images/CNX_Calc_Figure_04_05_006.jpg)

> **Second Derivative Test.** Suppose ${f}^{\prime }(c)=0,{f}^{\prime\prime }$ is continuous over an interval containing $c.$
> 1. If ${f}^{\prime\prime }(c)>0,$ then $f$ has a local minimum at $c.$
> 2. If ${f}^{\prime\prime }(c)<0,$ then $f$ has a local maximum at $c.$
> 3. If ${f}^{\prime\prime }(c)=0,$ then the test is inconclusive.

Note that for case iii. when ${f}^{\prime\prime }(c)=0,$ then $f$ may have a local maximum, local minimum, or neither at $c.$ For example, the functions $f(x)={x}^{3},$ $f(x)={x}^{4},$ and $f(x)=-{x}^{4}$ all have critical points at $x=0.$ In each case, the second derivative is zero at $x=0.$ However, the function $f(x)={x}^{4}$ has a local minimum at $x=0$ whereas the function $f(x)=-{x}^{4}$ has a local maximum at $x,$ and the function $f(x)={x}^{3}$ does not have a local extremum at $x=0.$

Let’s now look at how to use the second derivative test to determine whether $f$ has a local maximum or local minimum at a critical point $c$ where ${f}^{\prime }(c)=0.$

**Example 4.20.** *Using the Second Derivative Test.* Use the second derivative to find the location of all local extrema for $f(x)={x}^{5}-5{x}^{3}.$

**Solution.** To apply the second derivative test, we first need to find critical points $c$ where ${f}^{\prime }(c)=0.$ The derivative is ${f}^{\prime }(x)=5{x}^{4}-15{x}^{2}.$ Therefore, ${f}^{\prime }(x)=5{x}^{4}-15{x}^{2}=5{x}^{2}({x}^{2}-3)=0$ when $x=0,\pm \sqrt{3}.$

To determine whether $f$ has local extrema at any of these points, we need to evaluate the sign of ${f}^{\prime\prime }$ at these points. The second derivative is

$${f}^{\prime\prime }(x)=20{x}^{3}-30x=10x(2{x}^{2}-3).$$

In the following table, we evaluate the second derivative at each of the critical points and use the second derivative test to determine whether $f$ has a local maximum or local minimum at any of these points.

| $x$ | ${f}^{\prime\prime }(x)$ |  |
|---|---|---|
| $-\sqrt{3}$ | $-30\sqrt{3}$ |  |
| $0$ | $0$ |  |
| $\sqrt{3}$ | $30\sqrt{3}$ |  |

By the second derivative test, we conclude that $f$ has a local maximum at $x=-\sqrt{3}$ and $f$ has a local minimum at $x=\sqrt{3}.$ The second derivative test is inconclusive at $x=0.$ To determine whether $f$ has local extrema at $x=0,$ we apply the first derivative test. To evaluate the sign of ${f}^{\prime }(x)=5{x}^{2}({x}^{2}-3)$ for $x\in (-\sqrt{3},0)$ and $x\in (0,\sqrt{3}),$ let $x=-1$ and $x=1$ be the two test points. Since ${f}^{\prime }(-1)<0$ and ${f}^{\prime }(1)<0,$ we conclude that $f$ is decreasing on both intervals and, therefore, $f$ does not have local extrema at $x=0$ as shown in the following graph.

![The function $f$ has a local maximum at $x=-\sqrt{3}$ and a local minimum at $x=\sqrt{3}$](images/CNX_Calc_Figure_04_05_007.jpg)

**Checkpoint 4.19.** Consider the function $f(x)={x}^{3}-(\frac{3}{2}){x}^{2}-18x.$ The points $c=3,-2$ satisfy ${f}^{\prime }(c)=0.$ Use the second derivative test to determine whether $f$ has a local maximum or local minimum at those points.

**Solution.** $f$ has a local maximum at $-2$ and a local minimum at $3.$

**Hint.** ${f}^{\prime\prime }(x)=6x-3$

We have now developed the tools we need to determine where a function is increasing and decreasing, as well as acquired an understanding of the basic shape of the graph. In the next section we discuss what happens to a function as $x\to \pm \infty .$ At that point, we have enough tools to provide accurate graphs of a large variety of functions.

### Key Concepts

- If $c$ is a critical point of $f$ and ${f}^{\prime }(x)>0$ for $x<c$ and ${f}^{\prime }(x)<0$ for $x>c,$ then $f$ has a local maximum at $c.$
- If $c$ is a critical point of $f$ and ${f}^{\prime }(x)<0$ for $x<c$ and ${f}^{\prime }(x)>0$ for $x>c,$ then $f$ has a local minimum at $c.$
- If ${f}^{\prime\prime }(x)>0$ over an interval $I,$ then $f$ is concave up over $I.$
- If ${f}^{\prime\prime }(x)<0$ over an interval $I,$ then $f$ is concave down over $I.$
- If ${f}^{\prime }(c)=0$ and ${f}^{\prime\prime }(c)>0,$ then $f$ has a local minimum at $c.$
- If ${f}^{\prime }(c)=0$ and ${f}^{\prime\prime }(c)<0,$ then $f$ has a local maximum at $c.$
- If ${f}^{\prime }(c)=0$ and ${f}^{\prime\prime }(c)=0,$ then evaluate ${f}^{\prime }(x)$ at a test point $x$ to the left of $c$ and a test point $x$ to the right of $c,$ to determine whether $f$ has a local extremum at $c.$

### Exercises

**1.** If $c$ is a critical point of $f(x),$ when is there no local maximum or minimum at $c?$ Explain.

**2.** For the function $y={x}^{3},$ is $x=0$ both an inflection point and a local maximum/minimum?

**Solution.** It is not a local maximum/minimum because ${f}^{\prime }$ does not change sign

**3.** For the function $y={x}^{3},$ is $x=0$ an inflection point?

**4.** Is it possible for a point $c$ to be both an inflection point and a local extremum of a twice differentiable function?

**Solution.** No

**5.** Why do you need continuity for the first derivative test? Come up with an example.

**6.** Explain whether a concave-down function has to cross $y=0$ for some value of $x.$

**Solution.** False; for example, $y=\sqrt{x}.$

**7.** Explain whether a polynomial of degree $2$ can have an inflection point.

For the following exercises, analyze the graphs of ${f}^{\prime },$ then list all intervals where $f$ is increasing or decreasing.

**8.** ![The function f’(x) is graphed. The function starts negative and crosses the x axis at (−2, 0). Then it continues increasing a little before decreasing and crossing the x axis at (−1, 0). It achieves a local minimum at (1, −6) before increasing and crossing the x axis at (2, 0).](images/CNX_Calc_Figure_04_05_201.jpg)

**Solution.** Increasing for $-2<x<-1$ and $x>2;$ decreasing for $x<-2$ and $-1<x<2$

**9.** ![The function f’(x) is graphed. The function starts negative and crosses the x axis at (−2, 0). Then it continues increasing a little before decreasing and touching the x axis at (−1, 0). It then increases a little before decreasing and crossing the x axis at the origin. The function then decreases to a local minimum before increasing, crossing the x-axis at (1, 0), and continuing to increase.](images/CNX_Calc_Figure_04_05_202.jpg)

**10.** ![The function f’(x) is graphed. The function starts negative and touches the x axis at the origin. Then it decreases a little before increasing to cross the x axis at (1, 0) and continuing to increase.](images/CNX_Calc_Figure_04_05_203.jpg)

**Solution.** Decreasing for $x<1,$ increasing for $x>1$

**11.** ![The function f’(x) is graphed. The function starts positive and decreases to touch the x axis at (−1, 0). Then it increases to (0, 4.5) before decreasing to touch the x axis at (1, 0). Then the function increases.](images/CNX_Calc_Figure_04_05_204.jpg)

**12.** ![The function f’(x) is graphed. The function starts at (−2, 0), decreases to (−1.5, −1.5), increases to (−1, 0), and continues increasing before decreasing to the origin. Then the other side is symmetric: that is, the function increases and then decreases to pass through (1, 0). It continues decreasing to (1.5, −1.5), and then increase to (2, 0).](images/CNX_Calc_Figure_04_05_205.jpg)

**Solution.** Decreasing for $-2<x<-1$ and $1<x<2;$ increasing for $-1<x<1$ and $x<-2$ and $x>2$

For the following exercises, analyze the graphs of ${f}^{\prime },$ then list all intervals where

1. $f$ is increasing and decreasing and
2. the minima and maxima are located.

**13.** ![The function f’(x) is graphed. The function starts at (−2, 0), decreases for a little and then increases to (−1, 0), continues increasing before decreasing to the origin, at which point it increases.](images/CNX_Calc_Figure_04_05_206.jpg)

**14.** ![The function f’(x) is graphed. The function starts at (−2, 0), increases and then decreases to (−1, 0), decreases and then increases to an inflection point at the origin. Then the function increases and decreases to cross (1, 0). It continues decreasing and then increases to (2, 0).](images/CNX_Calc_Figure_04_05_207.jpg)

**Solution.** a. Increasing over $-2<x<-1,0<x<1,x>2,$ decreasing over $x<-2,$ $-1<x<0,1<x<2;$ b. maxima at $x=-1$ and $x=1,$ minima at $x=-2$ and $x=0$ and $x=2$

**15.** ![The function f’(x) is graphed from x = −2 to x = 2. It starts near zero at x = −2, but then increases rapidly and remains positive for the entire length of the graph.](images/CNX_Calc_Figure_04_05_208.jpg)

**16.** ![The function f’(x) is graphed. The function starts negative and crosses the x axis at the origin, which is an inflection point. Then it continues increasing.](images/CNX_Calc_Figure_04_05_209.jpg)

**Solution.** a. Increasing over $x>0,$ decreasing over $x<0;$ b. Minimum at $x=0$

**17.** ![The function f’(x) is graphed. The function starts negative and crosses the x axis at (−1, 0). Then it continues increasing a little before decreasing and touching the x axis at the origin. It increases again and then decreases to (1, 0). Then it increases.](images/CNX_Calc_Figure_04_05_210.jpg)

For the following exercises, analyze the graphs of ${f}^{\prime },$ then list all inflection points and intervals where $f$ is concave up and concave down.

**18.** ![The function f’(x) is graphed. The function is linear and starts negative. It crosses the x axis at the origin.](images/CNX_Calc_Figure_04_05_211.jpg)

**Solution.** Concave up on all $x,$ no inflection points

**19.** ![The function f’(x) is graphed. It is an upward-facing parabola with 0 as its local minimum.](images/CNX_Calc_Figure_04_05_212.jpg)

**20.** ![The function f’(x) is graphed. The function resembles the graph of x3: that is, it starts negative and crosses the x axis at the origin. Then it continues increasing.](images/CNX_Calc_Figure_04_05_213.jpg)

**Solution.** Concave up on all $x,$ no inflection points

**21.** ![The function f’(x) is graphed. The function starts negative and crosses the x axis at (−0.5, 0). Then it continues increasing to (0, 1.5) before decreasing and touching the x axis at (1, 0). It then increases.](images/CNX_Calc_Figure_04_05_214.jpg)

**22.** ![The function f’(x) is graphed. The function starts negative and crosses the x axis at (−1, 0). Then it continues increasing to a local maximum at (0, 1), at which point it decreases and touches the x axis at (1, 0). It then increases.](images/CNX_Calc_Figure_04_05_215.jpg)

**Solution.** Concave up for $x<0$ and $x>1,$ concave down for $0<x<1,$ inflection points at $x=0$ and $x=1$

For the following exercises, draw a graph that satisfies the given specifications for the domain $x\varepsilon [-3,3].$ The function does not have to be continuous or differentiable.

**23.** $f(x)>0,{f}^{\prime }(x)>0$ over $x>1,-3<x<0,{f}^{\prime }(x)=0$ over $0<x<1$

**24.** ${f}^{\prime }(x)>0$ over $x>2,-3<x<-1,{f}^{\prime }(x)<0$ over $-1<x<2,{f}^{\prime\prime }(x)<0$ for all $x$

**Solution.** Answers will vary

**25.** ${f}^{\prime\prime }(x)<0$ over $-1<x<1,{f}^{\prime\prime }(x)>0,-3<x<-1,1<x<3,$ local maximum at $x=0,$ local minima at $x=\pm 2$

**26.** There is a local maximum at $x=2,$ local minimum at $x=1,$ and the graph is neither concave up nor concave down.

**Solution.** Answers will vary

**27.** There are local maxima at $x=\pm 1,$ the function is concave up for all $x,$ and the function remains positive for all $x.$

For the following exercises, determine

1. intervals where $f$ is increasing or decreasing and
2. local minima and maxima of $f.$

If needed, use a calculator to graph the functions, but show your work.

**28.** $f(x)=\sin  \;x+{\sin  }^{3}x$ over $-pi<x<pi$

**Solution.** a. Increasing over $-\frac{pi}{2}<x<\frac{pi}{2},$ decreasing over $x<-\frac{pi}{2},x>\frac{pi}{2}$ b. Local maximum at $x=\frac{pi}{2};$ local minimum at $x=-\frac{pi}{2}$

**29.** $f(x)={x}^{2}+\cos  \;x$

For the following exercises, determine a. intervals where $f$ is concave up or concave down, and b. the inflection points of $f.$

**30.** $f(x)={x}^{3}-4{x}^{2}+x+2$

**Solution.** a. Concave up for $x>\frac{4}{3},$ concave down for $x<\frac{4}{3}$ b. Inflection point at $x=\frac{4}{3}$

For the following exercises, determine

1. intervals where $f$ is increasing or decreasing,
2. local minima and maxima of $f,$
3. intervals where $f$ is concave up and concave down, and
4. the inflection points of $f.$

**31.** $f(x)={x}^{2}-6x$

**32.** $f(x)={x}^{3}-6{x}^{2}$

**Solution.** a. Increasing over $x<0$ and $x>4,$ decreasing over $0<x<4$ b. Maximum at $x=0,$ minimum at $x=4$ c. Concave up for $x>2,$ concave down for $x<2$ d. Inflection point at $x=2$

**33.** $f(x)={x}^{4}-6{x}^{3}$

**34.** $f(x)={x}^{11}-6{x}^{10}$

**Solution.** a. Increasing over $x<0$ and $x>\frac{60}{11},$ decreasing over $0<x<\frac{60}{11}$ b. Minimum at $x=\frac{60}{11}$, local maximum at x = 0 c. Concave down for $x<\frac{54}{11},$ concave up for $x>\frac{54}{11}$ d. Inflection point at $x=\frac{54}{11}$

**35.** $f(x)=x+{x}^{2}-{x}^{3}$

**36.** $f(x)={x}^{2}+x+1$

**Solution.** a. Increasing over $x>-\frac{1}{2},$ decreasing over $x<-\frac{1}{2}$ b. Minimum at $x=-\frac{1}{2}$ c. Concave up for all $x$ d. No inflection points

**37.** $f(x)={x}^{3}+{x}^{4}$

For the following exercises, determine

1. intervals where $f$ is increasing or decreasing,
2. local minima and maxima of $f,$
3. intervals where $f$ is concave up and concave down, and
4. the inflection points of $f.$ Sketch the curve, then use a calculator to compare your answer. If you cannot determine the exact answer analytically, use a calculator.

**38.** **[T]** $f(x)=\sin  (pix)-\cos  (pix)$ over $x=[-1,1]$

**Solution.** a. Increases over $-\frac{1}{4}<x<\frac{3}{4},$ decreases over $x>\frac{3}{4}$ and $x<-\frac{1}{4}$ b. Minimum at $x=-\frac{1}{4},$ maximum at $x=\frac{3}{4}$ c. Concave up for $-\frac{3}{4}<x<\frac{1}{4},$ concave down for $x<-\frac{3}{4}$ and $x>\frac{1}{4}$ d. Inflection points at $x=-\frac{3}{4},x=\frac{1}{4}$

**39.** **[T]** $f(x)=x+\sin  (2x)$ over $x=[-\frac{pi}{2},\frac{pi}{2}]$

**40.** **[T]** $f(x)=\sin  \;x+\tan  \;x$ over $(-\frac{pi}{2},\frac{pi}{2})$

**Solution.** a. Increasing for all $x$ b. No local minimum or maximum c. Concave up for $x>0,$ concave down for $x<0$ d. Inflection point at $x=0$

**41.** **[T]** $f(x)={(x-2)}^{2}{(x-4)}^{2}$

**42.** **[T]** $f(x)=\frac{1}{1-x},x\ne 1$

**Solution.** a. Increasing for all $x$ where defined b. No local minima or maxima c. Concave up for $x<1;$ concave down for $x>1$ d. No inflection points in domain

**43.** **[T]** $f(x)=\frac{\sin  \;x}{x}$ over $x=$ $[2pi,0)\cup (0,2pi]$

**44.** $f(x)=\sin  (x){e}^{x}$ over $x=[-pi,pi]$

**Solution.** a. Increasing over $-\frac{pi}{4}<x<\frac{3pi}{4},$ decreasing over $x>\frac{3pi}{4},x<-\frac{pi}{4}$ b. Minimum at $x=-\frac{pi}{4},$ maximum at $x=\frac{3pi}{4}$ c. Concave up for $-\frac{pi}{2}<x<\frac{pi}{2},$ concave down for $x<-\frac{pi}{2},x>\frac{pi}{2}$ d. Inflection points at $x=\pm \frac{pi}{2}$

**45.** $f(x)=(\ln  \;x)\sqrt{x},x>0$

**46.** $f(x)=\frac{1}{4}\sqrt{x}+\frac{1}{x},x>0$

**Solution.** a. Increasing over $x>4,$ decreasing over $0<x<4$ b. Minimum at $x=4$ c. Concave up for $0<x<8\sqrt[3]{2},$ concave down for $x>8\sqrt[3]{2}$ d. Inflection point at $x=8\sqrt[3]{2}$

**47.** $f(x)=\frac{{e}^{x}}{x},x\ne 0$

For the following exercises, interpret the sentences in terms of $f,{f}^{\prime },\;\text{and}\;{f}^{\prime\prime }.$

**48.** The population is growing more slowly. Here $f$ is the population.

**Solution.** $f>0,{f}^{\prime }>0,{f}^{\prime\prime }<0$

**49.** A bike accelerates faster, but a car goes faster. Here $f=$ Bike’s position minus Car’s position.

**50.** The airplane lands smoothly. Here $f$ is the plane’s altitude.

**Solution.** $f>0,{f}^{\prime }<0,{f}^{\prime\prime }>0$

**51.** A company tracks labor costs over the course of a year. On July 1, costs are at their peak. Here $f$ represents the cost of labor.

**52.** The economy is picking up speed. Here $f$ is a measure of the economy, such as GDP.

**Solution.** $f>0,{f}^{\prime }>0,{f}^{\prime\prime }>0$

For the following exercises, consider a third-degree polynomial $f(x),$ which has the properties ${f}^{\prime }(1)=0,{f}^{\prime }(3)=0$ (not applicable to Exercises 249 and 250). Determine whether the following statements are *true or false*. Justify your answer.

**53.** $f(x)=0$ for some $1\le x\le 3$

**54.** ${f}^{\prime\prime }(x)=0$ for some $1\le x\le 3$

**Solution.** True, by the Mean Value Theorem

**55.** There is no absolute maximum at $x=3$

**56.** If $f(x)$ has three roots, then it has $1$ inflection point.

**Solution.** True, examine derivative

**57.** If $f(x)$ has one inflection point, then it has three real roots.

### Key Terms

- **concave down** — if $f$ is differentiable over an interval $I$ and ${f}^{\prime }$ is decreasing over $I,$ then $f$ is concave down over $I$
- **concave up** — if $f$ is differentiable over an interval $I$ and ${f}^{\prime }$ is increasing over $I,$ then $f$ is concave up over $I$
- **concavity** — the upward or downward curve of the graph of a function
- **concavity test** — suppose $f$ is twice differentiable over an interval $I;$ if ${f}^{\prime\prime }>0$ over $I,$ then $f$ is concave up over $I;$ if ${f}^{\prime\prime }<0$ over $I,$ then $f$ is concave down over $I$
- **first derivative test** — let $f$ be a continuous function over an interval $I$ containing a critical point $c$ such that $f$ is differentiable over $I$ except possibly at $c;$ if ${f}^{\prime }$ changes sign from positive to negative as $x$ increases through $c,$ then $f$ has a local maximum at $c;$ if ${f}^{\prime }$ changes sign from negative to positive as $x$ increases through $c,$ then $f$ has a local minimum at $c;$ if ${f}^{\prime }$ does not change sign as $x$ increases through $c,$ then $f$ does not have a local extremum at $c$
- **inflection point** — if $f$ is continuous at $c$ and $f$ changes concavity at $c,$ the point $(c,f(c))$ is an inflection point of $f$
- **second derivative test** — suppose ${f}^{\prime }(c)=0$ and ${f}^{\prime\prime }$ is continuous over an interval containing $c;$ if ${f}^{\prime\prime }(c)>0,$ then $f$ has a local minimum at $c;$ if ${f}^{\prime\prime }(c)<0,$ then $f$ has a local maximum at $c;$ if ${f}^{\prime\prime }(c)=0,$ then the test is inconclusive


## 4.6. Limits at Infinity and Asymptotes


**Learning Objectives.**

- Calculate the limit of a function as $x$ increases or decreases without bound.
- Recognize a horizontal asymptote on the graph of a function.
- Estimate the end behavior of a function as $x$ increases or decreases without bound.
- Recognize an oblique asymptote on the graph of a function.
- Analyze a function and its derivatives to draw its graph.

We have shown how to use the first and second derivatives of a function to describe the shape of a graph. To graph a function $f$ defined on an unbounded domain, we also need to know the behavior of $f$ as $x\to \pm \infty .$ In this section, we define limits at infinity and show how these limits affect the graph of a function. At the end of this section, we outline a strategy for graphing an arbitrary function $f.$

### Limits at Infinity

We begin by examining what it means for a function to have a finite limit at infinity. Then we study the idea of a function with an infinite limit at infinity. Back in Introduction to Functions and Graphs, we looked at vertical asymptotes; in this section we deal with horizontal and oblique asymptotes.

#### Limits at Infinity and Horizontal Asymptotes

Recall that $\lim_{x\to a}f(x)=L$ means $f(x)$ becomes arbitrarily close to $L$ as long as $x$ is sufficiently close to $a.$ We can extend this idea to limits at infinity. For example, consider the function $f(x)=2+\frac{1}{x}.$ As can be seen graphically in Figure 4.39 and numerically in Section 4.6, as the values of $x$ get larger, the values of $f(x)$ approach $2.$ We say the limit as $x$ approaches $\infty$ of $f(x)$ is $2$ and write $\lim_{x\to \infty }f(x)=2.$ Similarly, for $x<0,$ as the values $|x|$ get larger, the values of $f(x)$ approaches $2.$ We say the limit as $x$ approaches $-\infty$ of $f(x)$ is $2$ and write $\lim_{x\to -\infty }f(x)=2.$

![The function approaches the asymptote $y=2$ as $x$ approaches $\pm \infty .$](images/CNX_Calc_Figure_04_06_019.jpg)

|  |  |  |  |  |
|---|---|---|---|---|
| **$x$** | $10$ | $100$ | $1,000$ | $10,000$ |
| **$2+\frac{1}{x}$** | $2.1$ | $2.01$ | $2.001$ | $2.0001$ |
| **$x$** | $-10$ | $-100$ | $-1000$ | $-10,000$ |
| **$2+\frac{1}{x}$** | $1.9$ | $1.99$ | $1.999$ | $1.9999$ |

More generally, for any function $f,$ we say the limit as $x\to \infty$ of $f(x)$ is $L$ if $f(x)$ becomes arbitrarily close to $L$ as long as $x$ is sufficiently large. In that case, we write $\lim_{x\to \infty }f(x)=L.$ Similarly, we say the limit as $x\to -\infty$ of $f(x)$ is $L$ if $f(x)$ becomes arbitrarily close to $L$ as long as $x<0$ and $|x|$ is sufficiently large. In that case, we write $\lim_{x\to -\infty }f(x)=L.$ We now look at the definition of a function having a limit at infinity.

> **Definition.** (Informal) If the values of $f(x)$ become arbitrarily close to $L$ as $x$ becomes sufficiently large, we say the function $f$ has a *limit at infinity* and write
> $$\lim_{x\to \infty }f(x)=L.$$
> If the values of $f(x)$ becomes arbitrarily close to $L$ for $x<0$ as $|x|$ becomes sufficiently large, we say that the function $f$ has a limit at negative infinity and write
> $$\lim_{x\to -\infty }f(x)=L.$$

If the values $f(x)$ are getting arbitrarily close to some finite value $L$ as $x\to \infty$ or $x\to -\infty ,$ the graph of $f$ approaches the line $y=L.$ In that case, the line $y=L$ is a horizontal asymptote of $f$ (Figure 4.40). For example, for the function $f(x)=\frac{1}{x},$ since $\lim_{x\to \infty }f(x)=0,$ the line $y=0$ is a horizontal asymptote of $f(x)=\frac{1}{x}.$

> **Definition.** If $\lim_{x\to \infty }f(x)=L$ or $\lim_{x\to -\infty }f(x)=L,$ we say the line $y=L$ is a *horizontal asymptote* of $f.$

![(a) As $x\to \infty ,$ the values of $f$ are getting arbitrarily close to $L.$ The line $y=L$ is a horizontal asymptote of $f.$ (b) As $x\to -\infty ,$ the values of $f$ are getting arbitrarily close to $M.$ The line $y=M$ is a horizontal asymptote of $f.$](images/CNX_Calc_Figure_04_06_020.jpg)

A function cannot cross a vertical asymptote because the graph must approach infinity (or $-\infty )$ from at least one direction as $x$ approaches the vertical asymptote. However, a function may cross a horizontal asymptote. In fact, a function may cross a horizontal asymptote an unlimited number of times. For example, the function $f(x)=\frac{(\cos  \;x)}{x}+1$ shown in Figure 4.41 intersects the horizontal asymptote $y=1$ an infinite number of times as it oscillates around the asymptote with ever-decreasing amplitude.

![The graph of $f(x)=(\cos  \;x)\text{/}x+1$ crosses its horizontal asymptote $y=1$ an infinite number of times.](images/CNX_Calc_Figure_04_06_002.jpg)

The algebraic limit laws and squeeze theorem we introduced in Introduction to Limits also apply to limits at infinity. We illustrate how to use these laws to compute several limits at infinity.

**Example 4.21.** *Computing Limits at Infinity.* For each of the following functions $f,$ evaluate $\lim_{x\to \infty }f(x)$ and $\lim_{x\to -\infty }f(x).$ Determine the horizontal asymptote(s) for $f.$

1. $f(x)=5-\frac{2}{{x}^{2}}$
2. $f(x)=\frac{\sin  \;x}{x}$
3. $f(x)={\tan  }^{-1}(x)$

**Solution.** 1. Using the algebraic limit laws, we have $\lim_{x\to \infty }(5-\frac{2}{{x}^{2}})=\lim_{x\to \infty }5-2(\lim_{x\to \infty }\frac{1}{x}).(\lim_{x\to \infty }\frac{1}{x})=5-2\cdot  0=5.$ 

Similarly, $\lim_{x\to -\infty }f(x)=5.$

Therefore, $f(x)=5-\frac{2}{{x}^{2}}$ has a horizontal asymptote of $y=5$ and $f$ approaches this horizontal asymptote as $x\to \pm \infty$ as shown in the following graph.
  images/CNX_Calc_Figure_04_06_003.jpg
2. Since $-1\le \sin  \;x\le 1$ for all $x,$ we have
  $$\frac{-1}{x}\le \frac{\sin  \;x}{x}\le \frac{1}{x}$$
  for all $x\ne 0.$ Also, since
  $$\lim_{x\to \infty }\frac{-1}{x}=0=\lim_{x\to \infty }\frac{1}{x},$$
  we can apply the squeeze theorem to conclude that
  $$\lim_{x\to \infty }\frac{\sin  \;x}{x}=0.$$
  Similarly,
  $$\lim_{x\to -\infty }\frac{\sin  \;x}{x}=0.$$
  Thus, $f(x)=\frac{\sin  \;x}{x}$ has a horizontal asymptote of $y=0$ and $f(x)$ approaches this horizontal asymptote as $x\to \pm \infty$ as shown in the following graph.
  images/CNX_Calc_Figure_04_06_004.jpg
3. To evaluate $\lim_{x\to \infty }{\tan  }^{-1}(x)$ and $\lim_{x\to -\infty }{\tan  }^{-1}(x),$ we first consider the graph of $y=\tan  (x)$ over the interval $(-pi\text{/}2,pi\text{/}2)$ as shown in the following graph.
  images/CNX_Calc_Figure_04_06_021.jpg

Since

$$\lim_{x\to {(pi\text{/}2)}^{-}}\tan  \;x=\infty ,$$

it follows that

$$\lim_{x\to \infty }{\tan  }^{-1}(x)=\frac{pi}{2}.$$

Similarly, since

$$\lim_{x\to {(-pi\text{/}2)}^{+}}\tan  \;x=-\infty ,$$

it follows that

$$\lim_{x\to -\infty }{\tan  }^{-1}(x)=-\frac{pi}{2}.$$

As a result, $y=\frac{pi}{2}$ and $y=-\frac{pi}{2}$ are horizontal asymptotes of $f(x)={\tan  }^{-1}(x)$ as shown in the following graph.

![This function has two horizontal asymptotes.](images/CNX_Calc_Figure_04_06_005.jpg)

**Checkpoint 4.20.** Evaluate $\lim_{x\to -\infty }(3+\frac{4}{x})$ and $\lim_{x\to \infty }(3+\frac{4}{x}).$ Determine the horizontal asymptotes of $f(x)=3+\frac{4}{x},$ if any.

**Solution.** Both limits are $3.$ The line $y=3$ is a horizontal asymptote.

**Hint.** $\lim_{x\to \pm \infty }1\text{/}x=0$

#### Infinite Limits at Infinity

Sometimes the values of a function $f$ become arbitrarily large as $x\to \infty$ (or as $x\to -\infty ).$ In this case, we write $\lim_{x\to \infty }f(x)=\infty$ (or $\lim_{x\to -\infty }f(x)=\infty ).$ On the other hand, if the values of $f$ are negative but become arbitrarily large in magnitude as $x\to \infty$ (or as $x\to -\infty ),$ we write $\lim_{x\to \infty }f(x)=-\infty$ (or $\lim_{x\to -\infty }f(x)=-\infty ).$

For example, consider the function $f(x)={x}^{3}.$ As seen in Section 4.6 and Figure 4.46, as $x\to \infty$ the values $f(x)$ become arbitrarily large. Therefore, $\lim_{x\to \infty }{x}^{3}=\infty .$ On the other hand, as $x\to -\infty ,$ the values of $f(x)={x}^{3}$ are negative but become arbitrarily large in magnitude. Consequently, $\lim_{x\to -\infty }{x}^{3}=-\infty .$

|  |  |  |  |  |  |
|---|---|---|---|---|---|
| **$x$** | $10$ | $20$ | $50$ | $100$ | $1000$ |
| **${x}^{3}$** | $1000$ | $8000$ | $125,000$ | $1,000,000$ | $1,000,000,000$ |
| **$x$** | $-10$ | $-20$ | $-50$ | $-100$ | $-1000$ |
| **${x}^{3}$** | $-1000$ | $-8000$ | $-125,000$ | $-1,000,000$ | $-1,000,000,000$ |

![For this function, the functional values approach infinity as $x\to \pm \infty .$](images/CNX_Calc_Figure_04_06_022.jpg)

> **Definition.** (Informal) We say a function $f$ has an infinite limit at infinity and write
> $$\lim_{x\to \infty }f(x)=\infty .$$
> if $f(x)$ becomes arbitrarily large for $x$ sufficiently large. We say a function has a negative infinite limit at infinity and write
> $$\lim_{x\to \infty }f(x)=-\infty .$$
> if $f(x)<0$ and $|f(x)|$ becomes arbitrarily large for $x$ sufficiently large. Similarly, we can define infinite limits as $x\to -\infty .$

#### Formal Definitions

Earlier, we used the terms *arbitrarily close*, *arbitrarily large*, and *sufficiently large* to define limits at infinity informally. Although these terms provide accurate descriptions of limits at infinity, they are not precise mathematically. Here are more formal definitions of limits at infinity. We then look at how to use these definitions to prove results involving limits at infinity.

> **Definition.** (Formal) We say a function $f$ has a *limit at infinity*, if there exists a real number $L$ such that for all $epsilon>0,$ there exists $N>0$ such that
> $$|f(x)-L|<epsilon$$
> for all $x>N.$ In that case, we write
> $$\lim_{x\to \infty }f(x)=L$$
> (see Figure 4.47).
> We say a function $f$ has a limit at negative infinity if there exists a real number $L$ such that for all $epsilon>0,$ there exists $N<0$ such that
> $$|f(x)-L|<epsilon$$
> for all $x<N.$ In that case, we write
> $$\lim_{x\to -\infty }f(x)=L.$$

![For a function with a limit at infinity, for all $x>N,$ $|f(x)-L|<epsilon.$](images/CNX_Calc_Figure_04_06_023.jpg)

Earlier in this section, we used graphical evidence in Figure 4.39 and numerical evidence in Section 4.6 to conclude that $\lim_{x\to \infty }(2+\frac{1}{x})=2.$ Here we use the formal definition of limit at infinity to prove this result rigorously.

**Example 4.22.** Use the formal definition of limit at infinity to prove that $\lim_{x\to \infty }(2+\frac{1}{x})=2.$

**Solution.** Let $epsilon>0.$ Let $N=\frac{1}{epsilon}.$ Therefore, for all $x>N,$ we have

$$|2+\frac{1}{x}-2|=|\frac{1}{x}|=\frac{1}{x}<\frac{1}{N}=epsilon\text{.}$$

**Checkpoint 4.21.** Use the formal definition of limit at infinity to prove that $\lim_{x\to \infty }(3-\frac{1}{{x}^{2}})=3.$

**Solution.** Let $epsilon>0.$ Let $N=\frac{1}{\sqrt{epsilon}}.$ Therefore, for all $x>N,$ we have

$|3-\frac{1}{{x}^{2}}-3|=\frac{1}{{x}^{2}}<\frac{1}{{N}^{2}}=epsilon$

Therefore, $\lim_{x\to \infty }(3-1\text{/}{x}^{2})=3.$

**Hint.** Let $N=\frac{1}{\sqrt{epsilon}}.$

We now turn our attention to a more precise definition for an infinite limit at infinity.

> **Definition.** (Formal) We say a function $f$ has an *infinite limit at infinity* and write
> $$\lim_{x\to \infty }f(x)=\infty$$
> if for all $M>0,$ there exists an $N>0$ such that
> $$f(x)>M$$
> for all $x>N$ (see Figure 4.48).
> We say a function has a negative infinite limit at infinity and write
> $$\lim_{x\to \infty }f(x)=-\infty$$
> if for all $M<0,$ there exists an $N>0$ such that
> $$f(x)<M$$
> for all $x>N.$
> Similarly we can define limits as $x\to -\infty .$

![For a function with an infinite limit at infinity, for all $x>N,$ $f(x)>M.$](images/CNX_Calc_Figure_04_06_024.jpg)

Earlier, we used graphical evidence (Figure 4.46) and numerical evidence (Section 4.6) to conclude that $\lim_{x\to \infty }{x}^{3}=\infty .$ Here we use the formal definition of infinite limit at infinity to prove that result.

**Example 4.23.** Use the formal definition of infinite limit at infinity to prove that $\lim_{x\to \infty }{x}^{3}=\infty .$

**Solution.** Let $M>0.$ Let $N=\sqrt[3]{M}.$ Then, for all $x>N,$ we have

$${x}^{3}>{N}^{3}={(\sqrt[3]{M})}^{3}=M.$$

Therefore, $\lim_{x\to \infty }{x}^{3}=\infty .$

**Checkpoint 4.22.** Use the formal definition of infinite limit at infinity to prove that $\lim_{x\to \infty }3{x}^{2}=\infty .$

**Solution.** Let $M>0.$ Let $N=\sqrt{\frac{M}{3}}.$ Then, for all $x>N,$ we have

$3{x}^{2}>3{N}^{2}=3{(\sqrt{\frac{M}{3}})}^{2}{}^{2}=\frac{3M}{3}=M$

**Hint.** Let $N=\sqrt{\frac{M}{3}}.$

### End Behavior

The behavior of a function as $x\to \pm \infty$ is called the function’s *end behavior*. At each of the function’s ends, the function could exhibit one of the following types of behavior:

1. The function $f(x)$ approaches a horizontal asymptote $y=L.$
2. The function $f(x)\to \infty$ or $f(x)\to -\infty .$
3. The function does not approach a finite limit, nor does it approach $\infty$ or $-\infty .$ In this case, the function may have some oscillatory behavior.

Let’s consider several classes of functions here and look at the different types of end behaviors for these functions.

#### End Behavior for Polynomial Functions

Consider the power function $f(x)={x}^{n}$ where $n$ is a positive integer. From Figure 4.49 and Figure 4.50, we see that

$$\lim_{x\to \infty }{x}^{n}=\infty ;n=1,2,3\text{,}\dots$$

and

$$\lim_{x\to -\infty }{x}^{n}=\begin{cases}\infty ;n=2,4,6\text{,}\dots \\-\infty ;n=1,3,5\text{,}\dots \end{cases}$$

![For power functions with an even exponent of $n,$ $\lim_{x\to \infty }{x}^{n}=\infty =\lim_{x\to -\infty }{x}^{n}.$](images/CNX_Calc_Figure_04_06_025.jpg)

![For power functions with an odd exponent of $n,$ $\lim_{x\to \infty }{x}^{n}=\infty$ and $\lim_{x\to -\infty }{x}^{n}=-\infty .$](images/CNX_Calc_Figure_04_06_026.jpg)

Using these facts, it is not difficult to evaluate $\lim_{x\to \infty }c{x}^{n}$ and $\lim_{x\to -\infty }c{x}^{n},$ where $c$ is any constant and $n$ is a positive integer. If $c>0,$ the graph of $y=c{x}^{n}$ is a vertical stretch or compression of $y={x}^{n},$ and therefore

$$\lim_{x\to \infty }c{x}^{n}=\lim_{x\to \infty }{x}^{n}\;\text{and}\;\lim_{x\to -\infty }c{x}^{n}=\lim_{x\to -\infty }{x}^{n}\;\text{if}\;c>0.$$

If $c<0,$ the graph of $y=c{x}^{n}$ is a vertical stretch or compression combined with a reflection about the $x$-axis, and therefore

$$\lim_{x\to \infty }c{x}^{n}=-\lim_{x\to \infty }{x}^{n}\;\text{and}\;\lim_{x\to -\infty }c{x}^{n}=-\lim_{x\to -\infty }{x}^{n}\;\text{if}\;c<0.$$

If $c=0,y=c{x}^{n}=0,$ in which case $\lim_{x\to \infty }c{x}^{n}=0=\lim_{x\to -\infty }c{x}^{n}.$

**Example 4.24.** *Limits at Infinity for Power Functions.* For each function $f,$ evaluate $\lim_{x\to \infty }f(x)$ and $\lim_{x\to -\infty }f(x).$

1. $f(x)=-5{x}^{3}$
2. $f(x)=2{x}^{4}$

**Solution.** 1. Since the coefficient of ${x}^{3}$ is $-5,$ the graph of $f(x)=-5{x}^{3}$ involves a vertical stretch and reflection of the graph of $y={x}^{3}$ about the $x$-axis. Therefore, $\lim_{x\to \infty }(-5{x}^{3})=-\infty$ and $\lim_{x\to -\infty }(-5{x}^{3})=\infty .$
2. Since the coefficient of ${x}^{4}$ is $2,$ the graph of $f(x)=2{x}^{4}$ is a vertical stretch of the graph of $y={x}^{4}.$ Therefore, $\lim_{x\to \infty }2{x}^{4}=\infty$ and $\lim_{x\to -\infty }2{x}^{4}=\infty .$

**Checkpoint 4.23.** Let $f(x)=-3{x}^{4}.$ Find $\lim_{x\to \infty }f(x).$

**Solution.** $-\infty$

**Hint.** The coefficient $-3$ is negative.

We now look at how the limits at infinity for power functions can be used to determine $\lim_{x\to \pm \infty }f(x)$ for any polynomial function $f.$ Consider a polynomial function

$$f(x)={a}_{n}{x}^{n}+{a}_{n-1}{x}^{n-1}+\dots +{a}_{1}x+{a}_{0}$$

of degree $n\ge 1$ so that ${a}_{n}\ne 0.$ Factoring, we see that

$$f(x)={a}_{n}{x}^{n}(1+\frac{{a}_{n-1}}{{a}_{n}}\;\frac{1}{x}+\dots +\frac{{a}_{1}}{{a}_{n}}\;\frac{1}{{x}^{n-1}}+\frac{{a}_{0}}{{a}_{n}}\frac{1}{{x}^{n}}).$$

As $x\to \pm \infty ,$ all the terms inside the parentheses approach zero except the first term. We conclude that

$$\lim_{x\to \pm \infty }f(x)=\lim_{x\to \pm \infty }{a}_{n}{x}^{n}.$$

For example, the function $f(x)=5{x}^{3}-3{x}^{2}+4$ behaves like $g(x)=5{x}^{3}$ as $x\to \pm \infty$ as shown in Figure 4.51 and Section 4.6.

![The end behavior of a polynomial is determined by the behavior of the term with the largest exponent.](images/CNX_Calc_Figure_04_06_006.jpg)

|  |  |  |  |
|---|---|---|---|
| **$x$** | $10$ | $100$ | $1000$ |
| **$f(x)=5{x}^{3}-3{x}^{2}+4$** | $4704$ | $4,970,004$ | $4,997,000,004$ |
| **$g(x)=5{x}^{3}$** | $5000$ | $5,000,000$ | $5,000,000,000$ |
| **$x$** | $-10$ | $-100$ | $-1000$ |
| **$f(x)=5{x}^{3}-3{x}^{2}+4$** | $-5296$ | $-5,029,996$ | $-5,002,999,996$ |
| **$g(x)=5{x}^{3}$** | $-5000$ | $-5,000,000$ | $-5,000,000,000$ |

#### End Behavior for Algebraic Functions

The end behavior for rational functions and functions involving radicals is a little more complicated than for polynomials. In Example 4.25, we show that the limits at infinity of a rational function $f(x)=\frac{p(x)}{q(x)}$ depend on the relationship between the degree of the numerator and the degree of the denominator. To evaluate the limits at infinity for a rational function, we divide the numerator and denominator by the highest power of $x$ appearing in the denominator. This determines which term in the overall expression dominates the behavior of the function at large values of $x.$

**Example 4.25.** *Determining End Behavior for Rational Functions.* For each of the following functions, determine the limits as $x\to \infty$ and $x\to -\infty .$ Then, use this information to describe the end behavior of the function.

1. $f(x)=\frac{3x-1}{2x+5}$ (*Note:* The degree of the numerator and the denominator are the same.)
2. $f(x)=\frac{3{x}^{2}+2x}{4{x}^{3}-5x+7}$ (*Note:* The degree of numerator is less than the degree of the denominator.)
3. $f(x)=\frac{3{x}^{2}+4x}{x+2}$ (*Note:* The degree of numerator is greater than the degree of the denominator.)

**Solution.** 1. The highest power of $x$ in the denominator is $x.$ Therefore, dividing the numerator and denominator by $x$ and applying the algebraic limit laws, we see that
  $$\begin{matrix}\lim_{x\to \pm \infty }\frac{3x-1}{2x+5} & =\lim_{x\to \pm \infty }\frac{3-1\text{/}x}{2+5\text{/}x}\\ & =\frac{\lim_{x\to \pm \infty }(3-1\text{/}x)}{\lim_{x\to \pm \infty }(2+5\text{/}x)}\\ & =\frac{\lim_{x\to \pm \infty }3-\lim_{x\to \pm \infty }1\text{/}x}{\lim_{x\to \pm \infty }2+\lim_{x\to \pm \infty }5\text{/}x}\\ & =\frac{3-0}{2+0}=\frac{3}{2}.\end{matrix}$$
  Since $\lim_{x\to \pm \infty }f(x)=\frac{3}{2},$ we know that $y=\frac{3}{2}$ is a horizontal asymptote for this function as shown in the following graph.
  images/CNX_Calc_Figure_04_06_007.jpg
2. Since the largest power of $x$ appearing in the denominator is ${x}^{3},$ divide the numerator and denominator by ${x}^{3}.$ After doing so and applying algebraic limit laws, we obtain
  $$\lim_{x\to \pm \infty }\frac{3{x}^{2}+2x}{4{x}^{3}-5x+7}=\lim_{x\to \pm \infty }\frac{3\text{/}x+2\text{/}{x}^{2}}{4-5\text{/}{x}^{2}+7\text{/}{x}^{3}}=\frac{3(0)+2(0)}{4-5(0)+7(0)}=0.$$
  Therefore $f$ has a horizontal asymptote of $y=0$ as shown in the following graph.
  images/CNX_Calc_Figure_04_06_008.jpg
3. Dividing the numerator and denominator by $x,$ we have
  $$\lim_{x\to \pm \infty }\frac{3{x}^{2}+4x}{x+2}=\lim_{x\to \pm \infty }\frac{3x+4}{1+2\text{/}x}.$$
  As $x\to \pm \infty ,$ the denominator approaches $1.$ As $x\to \infty ,$ the numerator approaches $+\infty .$ As $x\to -\infty ,$ the numerator approaches $-\infty .$ Therefore $\lim_{x\to \infty }f(x)=\infty ,$ whereas $\lim_{x\to -\infty }f(x)=-\infty$ as shown in the following figure.
  images/CNX_Calc_Figure_04_06_027.jpg

**Checkpoint 4.24.** Evaluate $\lim_{x\to \pm \infty }\frac{3{x}^{2}+2x-1}{5{x}^{2}-4x+7}$ and use these limits to determine the end behavior of $f(x)=\frac{3{x}^{2}+2x-1}{5{x}^{2}-4x+7}.$

**Solution.** $\frac{3}{5}$

**Hint.** Divide the numerator and denominator by ${x}^{2}.$

Before proceeding, consider the graph of $f(x)=\frac{(3{x}^{2}+4x)}{(x+2)}$ shown in Figure 4.55. As $x\to \infty$ and $x\to -\infty ,$ the graph of $f$ appears almost linear. Although $f$ is certainly not a linear function, we now investigate why the graph of $f$ seems to be approaching a linear function. First, using long division of polynomials, we can write

$$f(x)=\frac{3{x}^{2}+4x}{x+2}=3x-2+\frac{4}{x+2}.$$

Since $\frac{4}{(x+2)}\to 0$ as $x\to \pm \infty ,$ we conclude that

$$\lim_{x\to \pm \infty }(f(x)-(3x-2))=\lim_{x\to \pm \infty }\frac{4}{x+2}=0.$$

Therefore, the graph of $f$ approaches the line $y=3x-2$ as $x\to \pm \infty .$ This line is known as an *oblique asymptote* for $f$ (Figure 4.55).

![The graph of the rational function $f(x)=(3{x}^{2}+4x)\text{/}(x+2)$ approaches the oblique asymptote $y=3x-2\;\text{as}\;x\to \pm \infty .$](images/CNX_Calc_Figure_04_06_009.jpg)

We can summarize the results of Example 4.25 to make the following conclusion regarding end behavior for rational functions. Consider a rational function

$$f(x)=\frac{p(x)}{q(x)}=\frac{{a}_{n}{x}^{n}+{a}_{n-1}{x}^{n-1}+\dots +{a}_{1}x+{a}_{0}}{{b}_{m}{x}^{m}+{b}_{m-1}{x}^{m-1}+\dots +{b}_{1}x+{b}_{0}},$$

where ${a}_{n}\ne 0\;\text{and}\;{b}_{m}\ne 0.$

1. If the degree of the numerator is the same as the degree of the denominator $(n=m),$ then $f$ has a horizontal asymptote of $y={a}_{n}\text{/}{b}_{m}$ as $x\to \pm \infty .$
2. If the degree of the numerator is less than the degree of the denominator $(n<m),$ then $f$ has a horizontal asymptote of $y=0$ as $x\to \pm \infty .$
3. If the degree of the numerator is greater than the degree of the denominator $(n>m),$ then $f$ does not have a horizontal asymptote. The limits at infinity are either positive or negative infinity, depending on the signs of the leading terms. In addition, using long division, the function can be rewritten as
  $$f(x)=\frac{p(x)}{q(x)}=g(x)+\frac{r(x)}{q(x)},$$
  where the degree of $r(x)$ is less than the degree of $q(x).$ As a result, $\lim_{x\to \pm \infty }r(x)\text{/}q(x)=0.$ Therefore, the values of $[f(x)-g(x)]$ approach zero as $x\to \pm \infty .$ If the degree of $p(x)$ is exactly one more than the degree of $q(x)$ $(n=m+1),$ the function $g(x)$ is a linear function. In this case, we call $g(x)$ an oblique asymptote. 
  Now let’s consider the end behavior for functions involving a radical.

**Example 4.26.** *Determining End Behavior for a Function Involving a Radical.* Find the limits as $x\to \infty$ and $x\to -\infty$ for $f(x)=\frac{3x-2}{\sqrt{4{x}^{2}+5}}$ and describe the end behavior of $f.$

**Solution.** Let’s use the same strategy as we did for rational functions: divide the numerator and denominator by a power of $x.$ To determine the appropriate power of $x,$ consider the expression $\sqrt{4{x}^{2}+5}$ in the denominator. Since

$$\sqrt{4{x}^{2}+5}\approx \sqrt{4{x}^{2}}=2|x|$$

for large values of $x$ in effect $x$ appears just to the first power in the denominator. Therefore, we divide the numerator and denominator by $|x|.$ Then, using the fact that $|x|=x$ for $x>0,$ $|x|=-x$ for $x<0,$ and $|x|=\sqrt{{x}^{2}}$ for all $x,$ we calculate the limits as follows:

$$\begin{matrix}\lim_{x\to \infty }\frac{3x-2}{\sqrt{4{x}^{2}+5}} & = & \lim_{x\to \infty }\frac{(1\text{/}|x|)(3x-2)}{(1\text{/}|x|)\sqrt{4{x}^{2}+5}}\\ & = & \lim_{x\to \infty }\frac{(1\text{/}x)(3x-2)}{\sqrt{(1\text{/}{x}^{2})(4{x}^{2}+5)}}\\ & = & \lim_{x\to \infty }\frac{3-2\text{/}x}{\sqrt{4+5\text{/}{x}^{2}}}=\frac{3}{\sqrt{4}}=\frac{3}{2}\\\lim_{x\to -\infty }\frac{3x-2}{\sqrt{4{x}^{2}+5}} & = & \lim_{x\to -\infty }\frac{(1\text{/}|x|)(3x-2)}{(1\text{/}|x|)\sqrt{4{x}^{2}+5}}\\ & = & \lim_{x\to -\infty }\frac{(-1\text{/}x)(3x-2)}{\sqrt{(1\text{/}{x}^{2})(4{x}^{2}+5)}}\\ & = & \lim_{x\to -\infty }\frac{-3+2\text{/}x}{\sqrt{4+5\text{/}{x}^{2}}}=\frac{-3}{\sqrt{4}}=\frac{-3}{2}.\end{matrix}$$

Therefore, $f(x)$ approaches the horizontal asymptote $y=\frac{3}{2}$ as $x\to \infty$ and the horizontal asymptote $y=-\frac{3}{2}$ as $x\to -\infty$ as shown in the following graph.

![This function has two horizontal asymptotes and it crosses one of the asymptotes.](images/CNX_Calc_Figure_04_06_010.jpg)

**Checkpoint 4.25.** Evaluate $\lim_{x\to \infty }\frac{\sqrt{3{x}^{2}+4}}{x+6}.$

**Solution.** $\pm \sqrt{3}$

**Hint.** Divide the numerator and denominator by $|x|.$

#### Determining End Behavior for Transcendental Functions

The six basic trigonometric functions are periodic and do not approach a finite limit as $x\to \pm \infty .$ For example, $\sin  \;x$ oscillates between $1\;\text{and}\;-1$ (Figure 4.57). The tangent function, $\tan  \left( x \right)$, has an infinite number of vertical asymptotes as $x\to \pm \infty ;$ therefore, it does not approach a finite limit nor does it approach $\pm \infty$ as $x\to \pm \infty$ as shown in Figure 4.58.

![The function $f(x)=\sin  \;x$ oscillates between $1\;\text{and}\;-1$ as $x\to \pm \infty$](images/CNX_Calc_Figure_04_06_011.jpg)

![The function $f(x)=\tan  \;x$ does not approach a limit and does not approach $\pm \infty$ as $x\to \pm \infty$](images/CNX_Calc_Figure_04_06_012.jpg)

Recall that for any base $b>0,b\ne 1,$ the function $y={b}^{x}$ is an exponential function with domain $(-\infty ,\infty )$ and range $(0,\infty ).$ If $b>1,y={b}^{x}$ is increasing over $`(-\infty ,\infty ).$ If $0<b<1,$ $y={b}^{x}$ is decreasing over $(-\infty ,\infty ).$ For the natural exponential function $f(x)={e}^{x},$ $e\approx 2.718>1.$ Therefore, $f(x)={e}^{x}$ is increasing on $`(-\infty ,\infty )$ and the range is $`(0,\infty ).$ The exponential function $f(x)={e}^{x}$ approaches $\infty$ as $x\to \infty$ and approaches $0$ as $x\to -\infty$ as shown in Section 4.6 and Figure 4.59.

|  |  |  |  |  |  |
|---|---|---|---|---|---|
| **$x$** | $-5$ | $-2$ | $0$ | $2$ | $5$ |
| **${e}^{x}$** | $0.00674$ | $0.135$ | $1$ | $7.389$ | $148.413$ |

![The exponential function approaches zero as $x\to -\infty$ and approaches $\infty$ as $x\to \infty .$](images/CNX_Calc_Figure_04_06_013.jpg)

Recall that the natural logarithm function $f(x)=\ln  (x)$ is the inverse of the natural exponential function $y={e}^{x}.$ Therefore, the domain of $f(x)=\ln  (x)$ is $(0,\infty )$ and the range is $(-\infty ,\infty ).$ The graph of $f(x)=\ln  (x)$ is the reflection of the graph of $y={e}^{x}$ about the line $y=x.$ Therefore, $\ln  (x)\to -\infty$ as $x\to {0}^{+}$ and $\ln  (x)\to \infty$ as $x\to \infty$ as shown in Figure 4.60 and Section 4.6.

|  |  |  |  |  |  |
|---|---|---|---|---|---|
| **$x$** | $0.01$ | $0.1$ | $1$ | $10$ | $100$ |
| **$\ln  (x)$** | $-4.605$ | $-2.303$ | $0$ | $2.303$ | $4.605$ |

![The natural logarithm function approaches $\infty$ as $x\to \infty .$](images/CNX_Calc_Figure_04_06_014.jpg)

**Example 4.27.** *Determining End Behavior for a Transcendental Function.* Find the limits as $x\to \infty$ and $x\to -\infty$ for $f(x)=\frac{(2+3{e}^{x})}{(7-5{e}^{x})}$ and describe the end behavior of $f.$

**Solution.** To find the limit as $x\to \infty ,$ divide the numerator and denominator by ${e}^{x}\text{:}$

$$\begin{matrix}\lim_{x\to \infty }f(x) & =\lim_{x\to \infty }\frac{2+3{e}^{x}}{7-5{e}^{x}}\\ & =\lim_{x\to \infty }\frac{(2\text{/}{e}^{x})+3}{(7\text{/}{e}^{x})-5}.\end{matrix}$$

As shown in Figure 4.59, ${e}^{x}\to \infty$ as $x\to \infty .$ Therefore,

$$\lim_{x\to \infty }\frac{2}{{e}^{x}}=0=\lim_{x\to \infty }\frac{7}{{e}^{x}}.$$

We conclude that $\lim_{x\to \infty }f(x)=-\frac{3}{5},$ and the graph of $f$ approaches the horizontal asymptote $y=-\frac{3}{5}$ as $x\to \infty .$ To find the limit as $x\to -\infty ,$ use the fact that ${e}^{x}\to 0$ as $x\to -\infty$ to conclude that $\lim_{x\to \infty }f(x)=\frac{2}{7},$ and therefore the graph of approaches the horizontal asymptote $y=\frac{2}{7}$ as $x\to -\infty .$

**Checkpoint 4.26.** Find the limits as $x\to \infty$ and $x\to -\infty$ for $f(x)=\frac{(3{e}^{x}-4)}{(5{e}^{x}+2)}.$

**Solution.** $\lim_{x\to \infty }f(x)=\frac{3}{5},$ $\lim_{x\to -\infty }f(x)=-2$

**Hint.** $\lim_{x\to \infty }{e}^{x}=\infty$ and $\lim_{x\to \infty }{e}^{x}=0.$

### Guidelines for Drawing the Graph of a Function

We now have enough analytical tools to draw graphs of a wide variety of algebraic and transcendental functions. Before showing how to graph specific functions, let’s look at a general strategy to use when graphing any function.

> **Drawing the Graph of a Function.** Given a function $f,$ use the following steps to sketch a graph of $f\text{:}$
> 1. Determine the domain of the function.
> 2. Locate the $x$- and $y$-intercepts.
> 3. Evaluate $\lim_{x\to \infty }f(x)$ and $\lim_{x\to -\infty }f(x)$ to determine the end behavior. If either of these limits is a finite number $L,$ then $y=L$ is a horizontal asymptote. If either of these limits is $\infty$ or $-\infty ,$ determine whether $f$ has an oblique asymptote. If $f$ is a rational function such that $f(x)=\frac{p(x)}{q(x)},$ where the degree of the numerator is greater than the degree of the denominator, then $f$ can be written as
>   $$f(x)=\frac{p(x)}{q(x)}=g(x)+\frac{r(x)}{q(x)},$$
>   where the degree of $r(x)$ is less than the degree of $q(x).$ The values of $f(x)$ approach the values of $g(x)$ as $x\to \pm \infty .$ If $g(x)$ is a linear function, it is known as an *oblique asymptote*.
> 4. Determine whether $f$ has any vertical asymptotes.
> 5. Calculate ${f}^{\prime }.$ Find all critical points and determine the intervals where $f$ is increasing and where $f$ is decreasing. Determine whether $f$ has any local extrema.
> 6. Calculate ${f}^{\prime\prime }.$ Determine the intervals where $f$ is concave up and where $f$ is concave down. Use this information to determine whether $f$ has any inflection points. The second derivative can also be used as an alternate means to determine or verify that $f$ has a local extremum at a critical point.

Now let’s use this strategy to graph several different functions. We start by graphing a polynomial function.

**Example 4.28.** *Sketching a Graph of a Polynomial.* Sketch a graph of $f(x)={(x-1)}^{2}(x+2).$

**Solution.** Step 1. Since $f$ is a polynomial, the domain is the set of all real numbers.

Step 2. When $x=0,f(x)=2.$ Therefore, the $y$-intercept is $(0,2).$ To find the $x$-intercepts, we need to solve the equation ${(x-1)}^{2}(x+2)=0,$ gives us the $x$-intercepts $(1,0)$ and $(-2,0)$

Step 3. We need to evaluate the end behavior of $f.$ As $x\to \infty ,$ ${(x-1)}^{2}\to \infty$ and $(x+2)\to \infty .$ Therefore, $\lim_{x\to \infty }f(x)=\infty .$ As $x\to -\infty ,$ ${(x-1)}^{2}\to \infty$ and $(x+2)\to -\infty .$ Therefore, $\lim_{x\to -\infty }f(x)=-\infty .$ To get even more information about the end behavior of $f,$ we can multiply the factors of $f.$ When doing so, we see that

$$f(x)={(x-1)}^{2}(x+2)={x}^{3}-3x+2.$$

Since the leading term of $f$ is ${x}^{3},$ we conclude that $f$ behaves like $y={x}^{3}$ as $x\to \pm \infty .$

Step 4. Since $f$ is a polynomial function, it does not have any vertical asymptotes.

Step 5. The first derivative of $f$ is

$${f}^{\prime }(x)=3{x}^{2}-3.$$

Therefore, $f$ has two critical points: $x=1,-1.$ Divide the interval $(-\infty ,\infty )$ into the three smaller intervals: $(-\infty ,-1),$ $(-1,1),$ and $(1,\infty ).$ Then, choose test points $x=-2,$ $x=0,$ and $x=2$ from these intervals and evaluate the sign of ${f}^{\prime }(x)$ at each of these test points, as shown in the following table.

|  |  | $f\prime (x)=3{x}^{2}-3=3(x-1)(x+1)$ |  |
|---|---|---|---|
| $(-\infty ,-1)$ | $x=-2$ | $(\text{+})(-)(-)=+$ | $f$ |
| $(-1,1)$ | $x=0$ | $(\text{+})(-)(\text{+})=-$ | $f$ |
| $(1,\infty )$ | $x=2$ | $(\text{+})(\text{+})(\text{+})=+$ | $f$ |

From the table, we see that $f$ has a local maximum at $x=-1$ and a local minimum at $x=1.$ Evaluating $f(x)$ at those two points, we find that the local maximum value is $f(-1)=4$ and the local minimum value is $f(1)=0.$

Step 6. The second derivative of $f$ is

$${f}^{\prime\prime }(x)=6x.$$

The second derivative is zero at $x=0.$ Therefore, to determine the concavity of $f,$ divide the interval $(-\infty ,\infty )$ into the smaller intervals $(-\infty ,0)$ and $(0,\infty ),$ and choose test points $x=-1$ and $x=1$ to determine the concavity of $f$ on each of these smaller intervals as shown in the following table.

|  |  | ${f}^{\prime\prime }(x)=6x$ |  |
|---|---|---|---|
| $(-\infty ,0)$ | $x=-1$ | $-$ | $f$ |
| $(0,\infty )$ | $x=1$ | $+$ | $f$ |

We note that the information in the preceding table confirms the fact, found in step $5,$ that $f$ has a local maximum at $x=-1$ and a local minimum at $x=1.$ In addition, the information found in step $5$—namely, $f$ has a local maximum at $x=-1$ and a local minimum at $x=1,$ and ${f}^{\prime }(x)=0$ at those points—combined with the fact that ${f}^{\prime\prime }$ changes sign only at $x=0$ confirms the results found in step $6$ on the concavity of $f.$

Combining this information, we arrive at the graph of $f(x)={(x-1)}^{2}(x+2)$ shown in the following graph.

![The function f(x) = (x −1)2 (x + 2) is graphed. It crosses the x axis at x = −2 and touches the x axis at x = 1.](images/CNX_Calc_Figure_04_06_015.jpg)

**Checkpoint 4.27.** Sketch a graph of $f(x)={(x-1)}^{3}(x+2).$

**Solution.**

![The function f(x) = (x −1)3(x + 2) is graphed.](images/CNX_Calc_Figure_04_06_028.jpg)

**Hint.** $f$ is a fourth-degree polynomial.

**Example 4.29.** *Sketching a Rational Function.* Sketch the graph of $f(x)=\frac{{x}^{2}}{(1-{x}^{2})}\text{.}$

**Solution.** Step 1. The function $f$ is defined as long as the denominator is not zero. Therefore, the domain is the set of all real numbers $x$ except $x=\pm 1.$

Step 2. Find the intercepts. If $x=0,$ then $f(x)=0,$ so $0$ is an intercept. If $y=0,$ then $\frac{{x}^{2}}{(1-{x}^{2})}=0,$ which implies $x=0.$ Therefore, $(0,0)$ is the only intercept.

Step 3. Evaluate the limits at infinity. Since $f$ is a rational function, divide the numerator and denominator by the highest power in the denominator: ${x}^{2}.$ We obtain

$$\lim_{x\to \pm \infty }\frac{{x}^{2}}{1-{x}^{2}}=\lim_{x\to \pm \infty }\frac{1}{\frac{1}{{x}^{2}}-1}=-1.$$

Therefore, $f$ has a horizontal asymptote of $y=-1$ as $x\to \infty$ and $x\to -\infty .$

Step 4. To determine whether $f$ has any vertical asymptotes, first check to see whether the denominator has any zeroes. We find the denominator is zero when $x=\pm 1.$ To determine whether the lines $x=1$ or $x=-1$ are vertical asymptotes of $f,$ evaluate $\lim_{x\to 1}f(x)$ and $\lim_{x\to -1}f(x).$ By looking at each one-sided limit as $x\to 1,$ we see that

$$\lim_{x\to {1}^{+}}\frac{{x}^{2}}{1-{x}^{2}}=-\infty \;\text{and}\;\lim_{x\to {1}^{-}}\frac{{x}^{2}}{1-{x}^{2}}=\infty .$$

In addition, by looking at each one-sided limit as $x\to -1,$ we find that

$$\lim_{x\to -{1}^{+}}\frac{{x}^{2}}{1-{x}^{2}}=\infty \;\text{and}\;\lim_{x\to -{1}^{-}}\frac{{x}^{2}}{1-{x}^{2}}=-\infty .$$

Step 5. Calculate the first derivative:

$${f}^{\prime }(x)=\frac{(1-{x}^{2})(2x)-{x}^{2}(-2x)}{{(1-{x}^{2})}^{2}}=\frac{2x}{{(1-{x}^{2})}^{2}}.$$

Critical points occur at points $x$ where ${f}^{\prime }(x)=0$ or ${f}^{\prime }(x)$ is undefined. We see that ${f}^{\prime }(x)=0$ when $x=0.$ The derivative ${f}^{\prime }$ is not undefined at any point in the domain of $f.$ However, $x=\pm 1$ are not in the domain of $f.$ Therefore, to determine where $f$ is increasing and where $f$ is decreasing, divide the interval $(-\infty ,\infty )$ into four smaller intervals: $(-\infty ,-1),$ $(-1,0),$ $(0,1),$ and $(1,\infty ),$ and choose a test point in each interval to determine the sign of ${f}^{\prime }(x)$ in each of these intervals. The values $x=-2,$ $x=-\frac{1}{2},$ $x=\frac{1}{2},$ and $x=2$ are good choices for test points as shown in the following table.

|  |  | ${f}^{\prime }(x)=\frac{2x}{{(1-{x}^{2})}^{2}}$ |  |
|---|---|---|---|
| $(-\infty ,-1)$ | $x=-2$ | $-\text{/}+=-$ | $f$ |
| $(-1,0)$ | $x=-1\text{/}2$ | $-\text{/}+=-$ | $f$ |
| $(0,1)$ | $x=1\text{/}2$ | $+\text{/}+=+$ | $f$ |
| $(1,\infty )$ | $x=2$ | $+\text{/}+=+$ | $f$ |

From this analysis, we conclude that $f$ has a local minimum at $x=0$ but no local maximum.

Step 6. Calculate the second derivative:

$$\begin{matrix}{f}^{\prime\prime }(x) & =\frac{{(1-{x}^{2})}^{2}(2)-2x(2(1-{x}^{2})(-2x))}{{(1-{x}^{2})}^{4}}\\ & =\frac{(1-{x}^{2})[2(1-{x}^{2})+8{x}^{2}]}{{(1-{x}^{2})}^{4}}\\ & =\frac{2(1-{x}^{2})+8{x}^{2}}{{(1-{x}^{2})}^{3}}\\ & =\frac{6{x}^{2}+2}{{(1-{x}^{2})}^{3}}.\end{matrix}$$

To determine the intervals where $f$ is concave up and where $f$ is concave down, we first need to find all points $x$ where ${f}^{\prime\prime }(x)=0$ or ${f}^{\prime\prime }(x)$ is undefined. Since the numerator $6{x}^{2}+2\ne 0$ for any $x,$ ${f}^{\prime\prime }(x)$ is never zero. Furthermore, ${f}^{\prime\prime }$ is not undefined for any $x$ in the domain of $f.$ However, as discussed earlier, $x=\pm 1$ are not in the domain of $f.$ Therefore, to determine the concavity of $f,$ we divide the interval $(-\infty ,\infty )$ into the three smaller intervals $(-\infty ,-1),$ $(-1,-1),$ and $(1,\infty ),$ and choose a test point in each of these intervals to evaluate the sign of ${f}^{\prime\prime }(x).$ in each of these intervals. The values $x=-2,$ $x=0,$ and $x=2$ are possible test points as shown in the following table.

|  |  | ${f}^{\prime\prime }(x)=\frac{6{x}^{2}+2}{{(1-{x}^{2})}^{3}}$ |  |
|---|---|---|---|
| $(-\infty ,-1)$ | $x=-2$ | $+\text{/}-=-$ | $f$ |
| $(-1,-1)$ | $x=0$ | $+\text{/}+=+$ | $f$ |
| $(1,\infty )$ | $x=2$ | $+\text{/}-=-$ | $f$ |

Combining all this information, we arrive at the graph of $f$ shown below. Note that, although $f$ changes concavity at $x=-1$ and $x=1,$ there are no inflection points at either of these places because $f$ is not continuous at $x=-1$ or $x=1.$

![The function f(x) = x2/(1 − x2) is graphed. It has asymptotes y = −1, x = −1, and x = 1.](images/CNX_Calc_Figure_04_06_016.jpg)

**Checkpoint 4.28.** Sketch a graph of $f(x)=\frac{(3x+5)}{(8+4x)}.$

**Solution.**

![The function f(x) = (3x + 5)/(8 + 4x) is graphed. It appears to have asymptotes at x = −2 and y = 1.](images/CNX_Calc_Figure_04_06_029.jpg)

**Hint.** A line $y=L$ is a horizontal asymptote of $f$ if the limit as $x\to \infty$ or the limit as $x\to -\infty$ of $f(x)$ is $L.$ A line $x=a$ is a vertical asymptote if at least one of the one-sided limits of $f$ as $x\to a$ is $\infty$ or $-\infty .$

**Example 4.30.** *Sketching a Rational Function with an Oblique Asymptote.* Sketch the graph of $f(x)=\frac{{x}^{2}}{(x-1)}$

**Solution.** Step 1. The domain of $f$ is the set of all real numbers $x$ except $x=1.$

Step 2. Find the intercepts. We can see that when $x=0,$ $f(x)=0,$ so $(0,0)$ is the only intercept.

Step 3. Evaluate the limits at infinity. Since the degree of the numerator is one more than the degree of the denominator, $f$ must have an oblique asymptote. To find the oblique asymptote, use long division of polynomials to write

$$f(x)=\frac{{x}^{2}}{x-1}=x+1+\frac{1}{x-1}.$$

Since $1\text{/}(x-1)\to 0$ as $x\to \pm \infty ,$ $f(x)$ approaches the line $y=x+1$ as $x\to \pm \infty .$ The line $y=x+1$ is an oblique asymptote for $f.$

Step 4. To check for vertical asymptotes, look at where the denominator is zero. Here the denominator is zero at $x=1.$ Looking at both one-sided limits as $x\to 1,$ we find

$$\lim_{x\to {1}^{+}}\frac{{x}^{2}}{x-1}=\infty \;\text{and}\;\lim_{x\to {1}^{-}}\frac{{x}^{2}}{x-1}=-\infty .$$

Therefore, $x=1$ is a vertical asymptote, and we have determined the behavior of $f$ as $x$ approaches $1$ from the right and the left.

Step 5. Calculate the first derivative:

$${f}^{\prime }(x)=\frac{(x-1)(2x)-{x}^{2}(1)}{{(x-1)}^{2}}=\frac{{x}^{2}-2x}{{(x-1)}^{2}}.$$

We have ${f}^{\prime }(x)=0$ when ${x}^{2}-2x=x(x-2)=0.$ Therefore, $x=0$ and $x=2$ are critical points. Since $f$ is undefined at $x=1,$ we need to divide the interval $(-\infty ,\infty )$ into the smaller intervals $(-\infty ,0),$ $(0,1),$ $(1,2),$ and $(2,\infty ),$ and choose a test point from each interval to evaluate the sign of ${f}^{\prime }(x)$ in each of these smaller intervals. For example, let $x=-1,$ $x=\frac{1}{2},$ $x=\frac{3}{2},$ and $x=3$ be the test points as shown in the following table.

|  |  | $f\prime (x)=\frac{{x}^{2}-2x}{{(x-1)}^{2}}=\frac{x(x-2)}{{(x-1)}^{2}}$ |  |
|---|---|---|---|
| $(-\infty ,0)$ | $x=-1$ | $(-)(-)\text{/}+=+$ | $f$ |
| $(0,1)$ | $x=1\text{/}2$ | $(\text{+})(-)\text{/}+=-$ | $f$ |
| $(1,2)$ | $x=3\text{/}2$ | $(\text{+})(-)\text{/}+=-$ | $f$ |
| $(2,\infty )$ | $x=3$ | $(\text{+})(\text{+})\text{/}+=+$ | $f$ |

From this table, we see that $f$ has a local maximum at $x=0$ and a local minimum at $x=2.$ The value of $f$ at the local maximum is $f(0)=0$ and the value of $f$ at the local minimum is $f(2)=4.$ Therefore, $(0,0)$ and $(2,4)$ are important points on the graph.

Step 6. Calculate the second derivative:

$$\begin{matrix}{f}^{\prime\prime }(x) & =\frac{{(x-1)}^{2}(2x-2)-({x}^{2}-2x)(2(x-1))}{{(x-1)}^{4}}\\ & =\frac{(x-1)[(x-1)(2x-2)-2({x}^{2}-2x)]}{{(x-1)}^{4}}\\ & =\frac{(x-1)(2x-2)-2({x}^{2}-2x)}{{(x-1)}^{3}}\\ & =\frac{2{x}^{2}-4x+2-(2{x}^{2}-4x)}{{(x-1)}^{3}}\\ & =\frac{2}{{(x-1)}^{3}}.\end{matrix}$$

We see that ${f}^{\prime\prime }(x)$ is never zero or undefined for $x$ in the domain of $f.$ Since $f$ is undefined at $x=1,$ to check concavity we just divide the interval $(-\infty ,\infty )$ into the two smaller intervals $(-\infty ,1)$ and $(1,\infty ),$ and choose a test point from each interval to evaluate the sign of ${f}^{\prime\prime }(x)$ in each of these intervals. The values $x=0$ and $x=2$ are possible test points as shown in the following table.

|  |  | ${f}^{\prime\prime }(x)=\frac{2}{{(x-1)}^{3}}$ |  |
|---|---|---|---|
| $(-\infty ,1)$ | $x=0$ | $+\text{/}-=-$ | $f$ |
| $(1,\infty )$ | $x=2$ | $+\text{/}+=+$ | $f$ |

From the information gathered, we arrive at the following graph for $f.$

![The function f(x) = x2/(x − 1) is graphed. It has asymptotes y = x + 1 and x = 1.](images/CNX_Calc_Figure_04_06_017.jpg)

**Checkpoint 4.29.** Find the oblique asymptote for $f(x)=\frac{(3{x}^{3}-2x+1)}{(2{x}^{2}-4)}.$

**Solution.** $y=\frac{3}{2}x$

**Hint.** Use long division of polynomials.

**Example 4.31.** *Sketching the Graph of a Function with a Cusp.* Sketch a graph of $f(x)={(x-1)}^{2\text{/}3}.$

**Solution.** Step 1. Since the cube-root function is defined for all real numbers $x$ and ${(x-1)}^{2\text{/}3}={(\sqrt[3]{x-1})}^{2},$ the domain of $f$ is all real numbers.

Step 2: To find the $y$-intercept, evaluate $f(0).$ Since $f(0)=1,$ the $y$-intercept is $(0,1).$ To find the $x$-intercept, solve ${(x-1)}^{2\text{/}3}=0.$ The solution of this equation is $x=1,$ so the $x$-intercept is $(1,0).$

Step 3: Since $\lim_{x\to \pm \infty }{(x-1)}^{2\text{/}3}=\infty ,$ the function continues to grow without bound as $x\to \infty$ and $x\to -\infty .$

Step 4: The function has no vertical asymptotes.

Step 5: To determine where $f$ is increasing or decreasing, calculate ${f}^{\prime }.$ We find

$${f}^{\prime }(x)=\frac{2}{3}{(x-1)}^{-1\text{/}3}=\frac{2}{3{(x-1)}^{1\text{/}3}}.$$

This function is not zero anywhere, but it is undefined when $x=1.$ Therefore, the only critical point is $x=1.$ Divide the interval $(-\infty ,\infty )$ into the smaller intervals $(-\infty ,1)$ and $(1,\infty ),$ and choose test points in each of these intervals to determine the sign of ${f}^{\prime }(x)$ in each of these smaller intervals. Let $x=0$ and $x=2$ be the test points as shown in the following table.

|  |  | ${f}^{\prime }(x)=\frac{2}{3{(x-1)}^{1\text{/}3}}$ |  |
|---|---|---|---|
| $(-\infty ,1)$ | $x=0$ | $+\text{/}-=-$ | $f$ |
| $(1,\infty )$ | $x=2$ | $+\text{/}+=+$ | $f$ |

We conclude that $f$ has a local minimum at $x=1.$ Evaluating $f$ at $x=1,$ we find that the value of $f$ at the local minimum is zero. Note that ${f}^{\prime }(1)$ is undefined, so to determine the behavior of the function at this critical point, we need to examine $\lim_{x\to 1}{f}^{\prime }(x).$ Looking at the one-sided limits, we have

$$\lim_{x\to {1}^{+}}\frac{2}{3{(x-1)}^{1\text{/}3}}=\infty \;\text{and}\;\lim_{x\to {1}^{-}}\frac{2}{3{(x-1)}^{1\text{/}3}}=-\infty .$$

Therefore, $f$ has a cusp at $x=1.$

Step 6: To determine concavity, we calculate the second derivative of $f\text{:}$

$${f}^{\prime\prime }(x)=-\frac{2}{9}{(x-1)}^{-4\text{/}3}=\frac{-2}{9{(x-1)}^{4\text{/}3}}.$$

We find that ${f}^{\prime\prime }(x)$ is defined for all $x,$ but is undefined when $x=1.$ Therefore, divide the interval $(-\infty ,\infty )$ into the smaller intervals $(-\infty ,1)$ and $(1,\infty ),$ and choose test points to evaluate the sign of ${f}^{\prime\prime }(x)$ in each of these intervals. As we did earlier, let $x=0$ and $x=2$ be test points as shown in the following table.

|  |  | ${f}^{\prime\prime }(x)=\frac{-2}{9{(x-1)}^{4\text{/}3}}$ |  |
|---|---|---|---|
| $(-\infty ,1)$ | $x=0$ | $-\text{/}+=-$ | $f$ |
| $(1,\infty )$ | $x=2$ | $-\text{/}+=-$ | $f$ |

From this table, we conclude that $f$ is concave down everywhere. Combining all of this information, we arrive at the following graph for $f.$

![The function f(x) = (x − 1)2/3 is graphed. It touches the x axis at x = 1, where it comes to something of a sharp point and then flairs out on either side.](images/CNX_Calc_Figure_04_06_018.jpg)

**Checkpoint 4.30.** Consider the function $f(x)=5-{x}^{2\text{/}3}.$ Determine the point on the graph where a cusp is located. Determine the end behavior of $f.$

**Solution.** The function $f$ has a cusp at $(0,5)$ $\lim_{x\to {0}^{-}}{f}^{\prime }(x)=\infty ,$ $\lim_{x\to {0}^{+}}{f}^{\prime }(x)=-\infty .$ For end behavior, $\lim_{x\to \pm \infty }f(x)=-\infty .$

**Hint.** A function $f$ has a cusp at a point $a$ if $f(a)$ exists, $f\prime (a)$ is undefined, one of the one-sided limits as $x\to a$ of $f\prime (x)$ is $+\infty ,$ and the other one-sided limit is $-\infty .$

### Key Concepts

- The limit of $f(x)$ is $L$ as $x\to \infty$ (or as $x\to -\infty )$ if the values $f(x)$ become arbitrarily close to $L$ as $x$ becomes sufficiently large.
- The limit of $f(x)$ is $\infty$ as $x\to \infty$ if $f(x)$ becomes arbitrarily large as $x$ becomes sufficiently large. The limit of $f(x)$ is $-\infty$ as $x\to \infty$ if $f(x)<0$ and $|f(x)|$ becomes arbitrarily large as $x$ becomes sufficiently large. We can define the limit of $f(x)$ as $x$ approaches $-\infty$ similarly.
- For a polynomial function $p(x)={a}_{n}{x}^{n}+{a}_{n-1}{x}^{n-1}+\dots +{a}_{1}x+{a}_{0},$ where ${a}_{n}\ne 0,$ the end behavior is determined by the leading term ${a}_{n}{x}^{n}.$ If $n\ne 0,$ $p(x)$ approaches $\infty$ or $-\infty$ at each end.
- For a rational function $f(x)=\frac{p(x)}{q(x)},$ the end behavior is determined by the relationship between the degree of $p$ and the degree of $q.$ If the degree of $p$ is less than the degree of $q,$ the line $y=0$ is a horizontal asymptote for $f.$ If the degree of $p$ is equal to the degree of $q,$ then the line $y=\frac{{a}_{n}}{{b}_{n}}$ is a horizontal asymptote, where ${a}_{n}$ and ${b}_{n}$ are the leading coefficients of $p$ and $q,$ respectively. If the degree of $p$ is greater than the degree of $q,$ then $f$ approaches $\infty$ or $-\infty$ at each end.

### Exercises

For the following exercises, examine the graphs. Identify where the vertical asymptotes are located.

**1.** ![The function graphed decreases very rapidly as it approaches x = 1 from the left, and on the other side of x = 1, it seems to start near infinity and then decrease rapidly.](images/CNX_Calc_Figure_04_06_201.jpg)

**Solution.** $x=1$

**2.** ![The function graphed increases very rapidly as it approaches x = −3 from the left, and on the other side of x = −3, it seems to start near negative infinity and then increase rapidly to form a sort of U shape that is pointing down, with the other side of the U being at x = 2. On the other side of x = 2, the graph seems to start near infinity and then decrease rapidly.](images/CNX_Calc_Figure_04_06_202.jpg)

**3.** ![The function graphed decreases very rapidly as it approaches x = −1 from the left, and on the other side of x = −1, it seems to start near negative infinity and then increase rapidly to form a sort of U shape that is pointing down, with the other side of the U being at x = 2. On the other side of x = 2, the graph seems to start near infinity and then decrease rapidly.](images/CNX_Calc_Figure_04_06_203.jpg)

**Solution.** $x=-1,x=2$

**4.** ![The function graphed decreases very rapidly as it approaches x = 0 from the left, and on the other side of x = 0, it seems to start near infinity and then decrease rapidly to form a sort of U shape that is pointing up, with the other side of the U being at x = 1. On the other side of x = 1, there is another U shape pointing down, with its other side being at x = 2. On the other side of x = 2, the graph seems to start near negative infinity and then increase rapidly.](images/CNX_Calc_Figure_04_06_204.jpg)

**5.** ![The function graphed decreases very rapidly as it approaches x = 0 from the left, and on the other side of x = 0, it seems to start near infinity and then decrease rapidly to form a sort of U shape that is pointing up, with the other side being a normal function that appears as if it will take the entirety of the values of the x-axis.](images/CNX_Calc_Figure_04_06_205.jpg)

**Solution.** $x=0$

For the following functions $f(x),$ determine whether there is an asymptote at $x=a.$ Justify your answer without graphing on a calculator.

**6.** $f(x)=\frac{x+1}{{x}^{2}+5x+4},a=-1$

**7.** $f(x)=\frac{x}{x-2},a=2$

**Solution.** Yes, there is a vertical asymptote

**8.** $f(x)={(x+2)}^{3\text{/}2},a=-2$

**9.** $f(x)={(x-1)}^{-1\text{/}3},a=1$

**Solution.** Yes, there is vertical asymptote

**10.** $f(x)=1+{x}^{-2\text{/}5},a=1$

For the following exercises, evaluate the limit.

**11.** $\lim_{x\to \infty }\frac{1}{3x+6}$

**Solution.** $0$

**12.** $\lim_{x\to \infty }\frac{2x-5}{4x}$

**13.** $\lim_{x\to \infty }\frac{{x}^{2}-2x+5}{x+2}$

**Solution.** $\infty$

**14.** $\lim_{x\to -\infty }\frac{3{x}^{3}-2x}{{x}^{2}+2x+8}$

**15.** $\lim_{x\to -\infty }\frac{{x}^{4}-4{x}^{3}+1}{2-2{x}^{2}-7{x}^{4}}$

**Solution.** $-\frac{1}{7}$

**16.** $\lim_{x\to \infty }\frac{3x}{\sqrt{{x}^{2}+1}}$

**17.** $\lim_{x\to -\infty }\frac{\sqrt{4{x}^{2}-1}}{x+2}$

**Solution.** $-2$

**18.** $\lim_{x\to \infty }\frac{4x}{\sqrt{{x}^{2}-1}}$

**19.** $\lim_{x\to -\infty }\frac{4x}{\sqrt{{x}^{2}-1}}$

**Solution.** $-4$

**20.** $\lim_{x\to \infty }\frac{2\sqrt{x}}{x-\sqrt{x}+1}$

For the following exercises, find the horizontal and vertical asymptotes.

**21.** $f(x)=x-\frac{9}{x}$

**Solution.** Horizontal: none, vertical: $x=0$

**22.** $f(x)=\frac{1}{1-{x}^{2}}$

**23.** $f(x)=\frac{{x}^{3}}{4-{x}^{2}}$

**Solution.** Horizontal: none, vertical: $x=\pm 2$

**24.** $f(x)=\frac{{x}^{2}+3}{{x}^{2}+1}$

**25.** $f(x)=\sin  (x)\;\sin  (2x)$

**Solution.** Horizontal: none, vertical: none

**26.** $f(x)=\cos  \;x+\cos  (3x)+\cos  (5x)$

**27.** $f(x)=\frac{x\;\sin  (x)}{{x}^{2}-1}$

**Solution.** Horizontal: $y=0,$ vertical: $x=\pm 1$

**28.** $f(x)=\frac{x}{\sin  (x)}$

**29.** $f(x)=\frac{1}{{x}^{3}+{x}^{2}}$

**Solution.** Horizontal: $y=0,$ vertical: $x=0$ and $x=-1$

**30.** $f(x)=\frac{1}{x-1}-2x$

**31.** $f(x)=\frac{{x}^{3}+1}{{x}^{3}-1}$

**Solution.** Horizontal: $y=1,$ vertical: $x=1$

**32.** $f(x)=\frac{\sin  \;x+\cos  \;x}{\sin  \;x-\cos  \;x}$

**33.** $f(x)=x-\sin  \;x$

**Solution.** Horizontal: none, vertical: none

**34.** $f(x)=\frac{1}{x}-\sqrt{x}$

For the following exercises, construct a function $f(x)$ that has the given asymptotes.

**35.** $x=1$ and $y=2$

**Solution.** Answers will vary, for example: $y=\frac{2x}{x-1}$

**36.** $x=1$ and $y=0$

**37.** $y=4,$ $x=-1$

**Solution.** Answers will vary, for example: $y=\frac{4x}{x+1}$

**38.** $x=0$

For the following exercises, graph the function on a graphing calculator on the window $x=[-5,5]$ and estimate the horizontal asymptote or limit. Then, calculate the actual horizontal asymptote or limit.

**39.** **[T]** $f(x)=\frac{1}{x+10}$

**Solution.** $y=0$

**40.** **[T]** $f(x)=\frac{x+1}{{x}^{2}+7x+6}$

**41.** **[T]** $\lim_{x\to -\infty }{x}^{2}+10x+25$

**Solution.** $\infty$

**42.** **[T]** $\lim_{x\to -\infty }\frac{x+2}{{x}^{2}+7x+6}$

**43.** **[T]** $\lim_{x\to \infty }\frac{3x+2}{x+5}$

**Solution.** $y=3$

For the following exercises, draw a graph of the functions without using a calculator. Be sure to notice all important features of the graph: local maxima and minima, inflection points, and asymptotic behavior.

**44.** $y=3{x}^{2}+2x+4$

**45.** $y={x}^{3}-3{x}^{2}+4$

**Solution.**

![The function starts in the third quadrant, increases to pass through (−1, 0), increases to a maximum and y intercept at 4, decreases to touch (2, 0), and then increases to (4, 20).](images/CNX_Calc_Figure_04_06_207.jpg)

**46.** $y=\frac{2x+1}{{x}^{2}+6x+5}$

**47.** $y=\frac{{x}^{3}+4{x}^{2}+3x}{3x+9}$

**Solution.**

![An upward-facing parabola with minimum between x = 0 and x = −1 with y intercept between 0 and 1.](images/CNX_Calc_Figure_04_06_209.jpg)

**48.** $y=\frac{{x}^{2}+x-2}{{x}^{2}-3x-4}$

**49.** $y=\sqrt{{x}^{2}-5x+4}$

**Solution.**

![This graph starts at (−2, 4) and decreases in a convex way to (1, 0). Then the graph starts again at (4, 0) and increases in a convex way to (6, 3).](images/CNX_Calc_Figure_04_06_211.jpg)

**50.** $y=2x\sqrt{16-{x}^{2}}$

**51.** $y=\frac{\cos  \;x}{x},$ on $x=[-2pi,2pi]$

**Solution.**

![This graph has vertical asymptote at x = 0. The first part of the function occurs in the second and third quadrants and starts in the third quadrant just below (−2π, 0), increases and passes through the x axis at −3π/2, reaches a maximum and then decreases through the x axis at −π/2 before approaching the asymptote. On the other side of the asymptote, the function starts in the first quadrant, decreases quickly to pass through π/2, decreases to a local minimum and then increases through (3π/2, 0) before staying just above (2π, 0).](images/CNX_Calc_Figure_04_06_213.jpg)

**52.** $y=\frac{\sqrt{{x}^{2}+2}}{x+1}$

**53.** $y=x\;\tan  \;x,x=[-pi,pi]$

**Solution.**

![This graph has vertical asymptotes at x = ±π/2. The graph is symmetric about the y axis, so describing the left hand side will be sufficient. The function starts at (−π, 0) and decreases quickly to the asymptote. Then it starts on the other side of the asymptote in the second quadrant and decreases to the the origin.](images/CNX_Calc_Figure_04_06_215.jpg)

**54.** $y=x\;\ln  (x),x>0$

**55.** $y={x}^{2}\sin  (x),x=[-2pi,2pi]$

**Solution.**

![This function starts at (−2π, 0), increases to near (−3π/2, 25), decreases through (−π, 0), achieves a local minimum and then increases through the origin. On the other side of the origin, the graph is the same but flipped, that is, it is congruent to the other half by a rotation of 180 degrees.](images/CNX_Calc_Figure_04_06_217.jpg)

**56.** For $f(x)=\frac{P(x)}{Q(x)}$ to have an asymptote at $y=2$ then the polynomials $P(x)$ and $Q(x)$ must have what relation?

**57.** For $f(x)=\frac{P(x)}{Q(x)}$ to have an asymptote at $x=0,$ then the polynomials $P(x)$ and $Q(x).$ must have what relation?

**Solution.** $P(0)\ne 0 and Q(0)=0$

**58.** If ${f}^{\prime }(x)$ has asymptotes at $y=3$ and $x=1,$ then $f(x)$ has what asymptotes?

**59.** Both $f(x)=\frac{1}{(x-1)}$ and $g(x)=\frac{1}{{(x-1)}^{2}}$ have asymptotes at $x=1$ and $y=0.$ What is the most obvious difference between these two functions?

**Solution.** $\lim_{x\to {1}^{-}}f(x)=-\infty \;\text{and}\;\lim_{x\to {1}^{-}}g(x)=\infty$

**60.** True or false: Every ratio of polynomials has vertical asymptotes.

### Key Terms

- **end behavior** — the behavior of a function as $x\to \infty$ and $x\to -\infty$
- **horizontal asymptote** — if $\lim_{x\to \infty }f(x)=L$ or $\lim_{x\to -\infty }f(x)=L,$ then $y=L$ is a horizontal asymptote of $f$
- **infinite limit at infinity** — a function that becomes arbitrarily large as *x* becomes large
- **limit at infinity** — the limiting value, if it exists, of a function as $x\to \infty$ or $x\to -\infty$
- **oblique asymptote** — the line $y=mx+b$ if $f(x)$ approaches it as $x\to \infty$ or $x\to -\infty$


## 4.7. Applied Optimization Problems


**Learning Objectives.**

- Set up and solve optimization problems in several applied fields.

One common application of calculus is calculating the minimum or maximum value of a function. For example, companies often want to minimize production costs or maximize revenue. In manufacturing, it is often desirable to minimize the amount of material used to package a product with a certain volume. In this section, we show how to set up these types of minimization and maximization problems and solve them by using the tools developed in this chapter.

### Solving Optimization Problems over a Closed, Bounded Interval

The basic idea of the *optimization problems* that follow is the same. We have a particular quantity that we are interested in maximizing or minimizing. However, we also have some auxiliary condition that needs to be satisfied. For example, in Example 4.32, we are interested in maximizing the area of a rectangular garden. Certainly, if we keep making the side lengths of the garden larger, the area will continue to become larger. However, what if we have some restriction on how much fencing we can use for the perimeter? In this case, we cannot make the garden as large as we like. Let’s look at how we can maximize the area of a rectangle subject to some constraint on the perimeter.

**Example 4.32.** *Maximizing the Area of a Garden.* A rectangular garden is to be constructed using a rock wall as one side of the garden and wire fencing for the other three sides (Figure 4.61). Given $100$ ft of wire fencing, determine the dimensions that would create a garden of maximum area. What is the maximum area?

![We want to determine the measurements $x$ and $y$ that will create a garden with a maximum area using $100$ ft of fencing.](images/CNX_Calc_Figure_04_07_001.jpg)

**Solution.** Let $x$ denote the length of the side of the garden perpendicular to the rock wall and $y$ denote the length of the side parallel to the rock wall. Then the area of the garden is

$$A=x\cdot  y.$$

We want to find the maximum possible area subject to the constraint that the total fencing is $100\;\text{ft}.$ From Figure 4.61, the total amount of fencing used will be $2x+y.$ Therefore, the constraint equation is

$$2x+y=100.$$

Solving this equation for $y,$ we have $y=100-2x.$ Thus, we can write the area as

$$A(x)=x\cdot  (100-2x)=100x-2{x}^{2}.$$

Before trying to maximize the area function $A(x)=100x-2{x}^{2},$ we need to determine the domain under consideration. To construct a rectangular garden, we certainly need the lengths of both sides to be positive. Therefore, we need $x>0$ and $y>0.$ Since $y=100-2x,$ if $y>0,$ then $x<50.$ Therefore, we are trying to determine the maximum value of $A(x)$ for $x$ over the open interval $(0,50).$ We do not know that a function necessarily has a maximum value over an open interval. However, we do know that a continuous function has an absolute maximum (and absolute minimum) over a closed interval. Therefore, let’s consider the function $A(x)=100x-2{x}^{2}$ over the closed interval $[0,50].$ If the maximum value occurs at an interior point, then we have found the value $x$ in the open interval $(0,50)$ that maximizes the area of the garden. Therefore, we consider the following problem:

Maximize $A(x)=100x-2{x}^{2}$ over the interval $[0,50].$

As mentioned earlier, since $A$ is a continuous function on a closed, bounded interval, by the extreme value theorem, it has a maximum and a minimum. These extreme values occur either at endpoints or critical points. At the endpoints, $A(x)=0.$ Since the area is positive for all $x$ in the open interval $(0,50),$ the maximum must occur at a critical point. Differentiating the function $A(x),$ we obtain

$${A}^{\prime }(x)=100-4x.$$

Therefore, the only critical point is $x=25$ (Figure 4.62). We conclude that the maximum area must occur when $x=25.$ Then we have $y=100-2x=100-2(25)=50.$ To maximize the area of the garden, let $x=25$ ft and $y=50\;\text{ft}.$ The area of this garden is $1250{\;\text{ft}}^{2}.$

![To maximize the area of the garden, we need to find the maximum value of the function $A(x)=100x-2{x}^{2}.$](images/CNX_Calc_Figure_04_07_002.jpg)

**Checkpoint 4.31.** Determine the maximum area if we want to make the same rectangular garden as in Figure 4.62, but we have $200$ ft of fencing.

**Solution.** The maximum area is $5000{\;\text{ft}}^{2}.$

**Hint.** We need to maximize the function $A(x)=200x-2{x}^{2}$ over the interval $[0,100].$

Now let’s look at a general strategy for solving optimization problems similar to Example 4.32.

> **Solving Optimization Problems.**
> 1. Introduce all variables. If applicable, draw a figure and label all variables.
> 2. Determine which quantity is to be maximized or minimized, and for what range of values of the other variables (if this can be determined at this time).
> 3. Write a formula for the quantity to be maximized or minimized in terms of the variables. This formula may involve more than one variable.
> 4. Write any equations relating the independent variables in the formula from step $3.$ Use these equations to write the quantity to be maximized or minimized as a function of one variable.
> 5. Identify the domain of consideration for the function in step $4$ based on the physical problem to be solved.
> 6. Locate the maximum or minimum value of the function from step $4.$ This step typically involves looking for critical points and evaluating a function at endpoints.

Now let’s apply this strategy to maximize the volume of an open-top box given a constraint on the amount of material to be used.

**Example 4.33.** *Maximizing the Volume of a Box.* An open-top box is to be made from a $24$ in. by $36$ in. piece of cardboard by removing a square from each corner of the box and folding up the flaps on each side. What size square should be cut out of each corner to get a box with the maximum volume?

**Solution.** Step 1: Let $x$ be the side length of the square to be removed from each corner (Figure 4.63). Then, the remaining four flaps can be folded up to form an open-top box. Let $V$ be the volume of the resulting box.

![A square with side length $x$ inches is removed from each corner of the piece of cardboard. The remaining flaps are folded to form an open-top box.](images/CNX_Calc_Figure_04_07_003.jpg)

Step 2: We are trying to maximize the volume of a box. Therefore, the problem is to maximize $V.$

Step 3: As mentioned in step $2,$ we are trying to maximize the volume of a box. The volume of a box is $V=L\cdot  W\cdot  H,$ where $L,W,\;\text{and}\;H$ are the length, width, and height, respectively.

Step 4: From Figure 4.63, we see that the height of the box is $x$ inches, the length is $36-2x$ inches, and the width is $24-2x$ inches. Therefore, the volume of the box is

$$V(x)=(36-2x)(24-2x)x=4{x}^{3}-120{x}^{2}+864x.$$

Step 5: To determine the domain of consideration, let’s examine Figure 4.63. Certainly, we need $x>0.$ Furthermore, the side length of the square cannot be greater than or equal to half the length of the shorter side, $24$ in.; otherwise, one of the flaps would be completely cut off. Therefore, we are trying to determine whether there is a maximum volume of the box for $x$ over the open interval $(0,12).$ Since $V$ is a continuous function over the closed interval $[0,12],$ we know $V$ will have an absolute maximum over the closed interval. Therefore, we consider $V$ over the closed interval $[0,12]$ and check whether the absolute maximum occurs at an interior point.

Step 6: Since $V(x)$ is a continuous function over the closed, bounded interval $[0,12],$ $V$ must have an absolute maximum (and an absolute minimum). Since $V(x)=0$ at the endpoints and $V(x)>0$ for $0<x<12,$ the maximum must occur at a critical point. The derivative is

$${V}^{\prime }(x)=12{x}^{2}-240x+864.$$

To find the critical points, we need to solve the equation

$$12{x}^{2}-240x+864=0.$$

Dividing both sides of this equation by $12,$ the problem simplifies to solving the equation

$${x}^{2}-20x+72=0.$$

Using the quadratic formula, we find that the critical points are

$$x=\frac{20\pm \sqrt{{(-20)}^{2}-4(1)(72)}}{2}=\frac{20\pm \sqrt{112}}{2}=\frac{20\pm 4\sqrt{7}}{2}=10\pm 2\sqrt{7}.$$

Since $10+2\sqrt{7}$ is not in the domain of consideration, the only critical point we need to consider is $10-2\sqrt{7}.$ Therefore, the volume is maximized if we let $x=10-2\sqrt{7}\;\text{in}.$ The maximum volume is $V(10-2\sqrt{7})=640+448\sqrt{7}\approx 1825\;\text{in}{.}^{3}$ as shown in the following graph.

![Maximizing the volume of the box leads to finding the maximum value of a cubic polynomial.](images/CNX_Calc_Figure_04_07_004.jpg)

> Watch a [video](http://www.openstax.org/l/20_boxvolume) about optimizing the volume of a box.

**Checkpoint 4.32.** Suppose the dimensions of the cardboard in Example 4.33 are 20 in. by 30 in. Let $x$ be the side length of each square and write the volume of the open-top box as a function of $x.$ Determine the domain of consideration for $x.$

**Solution.** $V(x)=x(20-2x)(30-2x).$ The domain is $[0,10].$

**Hint.** The volume of the box is $L\cdot  W\cdot  H.$

**Example 4.34.** *Minimizing Travel Time.* An island is $2\;\text{mi}$ due north of its closest point along a straight shoreline. A visitor is staying at a cabin on the shore that is $6\;\text{mi}$ west of that point. The visitor is planning to go from the cabin to the island. Suppose the visitor runs at a rate of $8\;\text{mph}$ and swims at a rate of $3\;\text{mph}.$ How far should the visitor run before swimming to minimize the time it takes to reach the island?

**Solution.** Step 1: Let $x$ be the distance running and let $y$ be the distance swimming (Figure 4.65). Let $T$ be the time it takes to get from the cabin to the island.

![How can we choose $x$ and $y$ to minimize the travel time from the cabin to the island?](images/CNX_Calc_Figure_04_07_011.jpg)

Step 2: The problem is to minimize $T.$

Step 3: To find the time spent traveling from the cabin to the island, add the time spent running and the time spent swimming. Since Distance $=$ Rate $\;\times \;$ Time $(D=R\;\times \;T),$ the time spent running is

$${T}_{\text{running}}=\frac{{D}_{\text{running}}}{{R}_{\text{running}}}=\frac{x}{8},$$

and the time spent swimming is

$${T}_{\text{swimming}}=\frac{{D}_{\text{swimming}}}{{R}_{\text{swimming}}}=\frac{y}{3}.$$

Therefore, the total time spent traveling is

$$T=\frac{x}{8}+\frac{y}{3}.$$

Step 4: From Figure 4.65, the line segment of $y$ miles forms the hypotenuse of a right triangle with legs of length $2\;\text{mi}$ and $6-x\;\text{mi}.$ Therefore, by the Pythagorean theorem, ${2}^{2}+{(6-x)}^{2}={y}^{2},$ and we obtain $y=\sqrt{{(6-x)}^{2}+4}.$ Thus, the total time spent traveling is given by the function

$$T(x)=\frac{x}{8}+\frac{\sqrt{{(6-x)}^{2}+4}}{3}.$$

Step 5: From Figure 4.65, we see that $0\le x\le 6.$ Therefore, $[0,6]$ is the domain of consideration.

Step 6: Since $T(x)$ is a continuous function over a closed, bounded interval, it has a maximum and a minimum. Let’s begin by looking for any critical points of $T$ over the interval $[0,6].$ The derivative is

$${T}^{\prime }(x)=\frac{1}{8}-\frac{1}{2}\;\frac{{[{(6-x)}^{2}+4]}^{-1\text{/}2}}{3}\cdot  2(6-x)=\frac{1}{8}-\frac{(6-x)}{3\sqrt{{(6-x)}^{2}+4}}.$$

If ${T}^{\prime }(x)=0,$ then

$$\frac{1}{8}=\frac{6-x}{3\sqrt{{(6-x)}^{2}+4}}.$$

Therefore,

$$3\sqrt{{(6-x)}^{2}+4}=8(6-x).$$

Squaring both sides of this equation, we see that if $x$ satisfies this equation, then $x$ must satisfy

$$9[{(6-x)}^{2}+4]=64{(6-x)}^{2},$$

which implies

$$55{(6-x)}^{2}=36.$$

We conclude that if $x$ is a critical point, then $x$ satisfies

$${(x-6)}^{2}=\frac{36}{55}.$$

Therefore, the possibilities for critical points are

$$x=6\pm \frac{6}{\sqrt{55}}.$$

Since $x=6+6\text{/}\sqrt{55}$ is not in the domain, it is not a possibility for a critical point. On the other hand, $x=6-6\text{/}\sqrt{55}$ is in the domain. Since we squared both sides of Section 4.7 to arrive at the possible critical points, it remains to verify that $x=6-6\text{/}\sqrt{55}$ satisfies Section 4.7. Since $x=6-6\text{/}\sqrt{55}$ does satisfy that equation, we conclude that $x=6-6\text{/}\sqrt{55}$ is a critical point, and it is the only one. To justify that the time is minimized for this value of $x,$ we just need to check the values of $T(x)$ at the endpoints $x=0$ and $x=6,$ and compare them with the value of $T(x)$ at the critical point $x=6-6\text{/}\sqrt{55}.$ We find that $T(0)\approx 2.108\;\text{h}$ and $T(6)\approx 1.417\;\text{h,}$ whereas $T(6-6\text{/}\sqrt{55})\approx 1.368\;\text{h}.$ Therefore, we conclude that $T$ has a local minimum at $x\approx 5.19$ mi.

**Checkpoint 4.33.** Suppose the island is $1$ mi from shore, and the distance from the cabin to the point on the shore closest to the island is $15\;\text{mi}.$ Suppose a visitor swims at the rate of $2.5\;\text{mph}$ and runs at a rate of $6\;\text{mph}.$ Let $x$ denote the distance the visitor will run before swimming, and find a function for the time it takes the visitor to get from the cabin to the island.

**Solution.** $T(x)=\frac{x}{6}+\frac{\sqrt{{(15-x)}^{2}+1}}{2.5}$

**Hint.** The time $T={T}_{\text{running}}+{T}_{\text{swimming}}.$

In business, companies are interested in maximizing revenue. In the following example, we consider a scenario in which a company has collected data on how many cars it is able to lease, depending on the price it charges its customers to rent a car. Let’s use these data to determine the price the company should charge to maximize the amount of money it brings in.

**Example 4.35.** *Maximizing Revenue.* Owners of a car rental company have determined that if they charge customers $p$ dollars per day to rent a car, where $50\le p\le 200,$ the number of cars $n$ they rent per day can be modeled by the linear function $n(p)=1000-5p.$ If they charge `$`$50$ per day or less, they will rent all their cars. If they charge `$`$200$ per day or more, they will not rent any cars. Assuming the owners plan to charge customers between `$`50 per day and `$`$200$ per day to rent a car, how much should they charge to maximize their revenue?

**Solution.** Step 1: Let $p$ be the price charged per car per day and let $n$ be the number of cars rented per day. Let $R$ be the revenue per day.

Step 2: The problem is to maximize $R.$

Step 3: The revenue (per day) is equal to the number of cars rented per day times the price charged per car per day—that is, $R=n\;\times \;p.$

Step 4: Since the number of cars rented per day is modeled by the linear function $n(p)=1000-5p,$ the revenue $R$ can be represented by the function

$$R(p)=n\;\times \;p=(1000-5p)p=-5{p}^{2}+1000p.$$

Step 5: Since the owners plan to charge between `$`$50$ per car per day and `$`$200$ per car per day, the problem is to find the maximum revenue $R(p)$ for $p$ in the closed interval $[50,200].$

Step 6: Since $R$ is a continuous function over the closed, bounded interval $[50,200],$ it has an absolute maximum (and an absolute minimum) in that interval. To find the maximum value, look for critical points. The derivative is ${R}^{\prime }(p)=-10p+1000.$ Therefore, the critical point is $p=100$ When $p=100,$ $R(100)=$`$`\(50,000.\) When $p=50,$ $R(p)=$`$`\(37,500.\) When $p=200,$ $R(p)=$`$`\(0.\) Therefore, the absolute maximum occurs at $p=$`$`\(100.\) The car rental company should charge `$`$100$ per day per car to maximize revenue as shown in the following figure.

![To maximize revenue, a car rental company has to balance the price of a rental against the number of cars people will rent at that price.](images/CNX_Calc_Figure_04_07_010.jpg)

**Checkpoint 4.34.** A car rental company charges its customers $p$ dollars per day, where $60\le p\le 150.$ It has found that the number of cars rented per day can be modeled by the linear function $n(p)=750-5p.$ How much should the company charge each customer to maximize revenue?

**Solution.** The company should charge `$`$75$ per car per day.

**Hint.** $R(p)=n\;\times \;p,$ where $n$ is the number of cars rented and $p$ is the price charged per car.

**Example 4.36.** *Maximizing the Area of an Inscribed Rectangle.* A rectangle is to be inscribed in the ellipse

$$\frac{{x}^{2}}{4}+{y}^{2}=1.$$

What should the dimensions of the rectangle be to maximize its area? What is the maximum area?

**Solution.** Step 1: For a rectangle to be inscribed in the ellipse, the sides of the rectangle must be parallel to the axes. Let $L$ be the length of the rectangle and $W$ be its width. Let $A$ be the area of the rectangle.

![We want to maximize the area of a rectangle inscribed in an ellipse.](images/CNX_Calc_Figure_04_07_007.jpg)

Step 2: The problem is to maximize $A.$

Step 3: The area of the rectangle is $A=LW.$

Step 4: Let $(x,y)$ be the corner of the rectangle that lies in the first quadrant, as shown in Figure 4.67. We can write length $L=2x$ and width $W=2y.$ Since $\frac{{x}^{2}}{4}+{y}^{2}=1$ and $y>0,$ we have $y=\sqrt{1-\frac{{x}^{2}}{4}}.$ Therefore, the area is

$$A=LW=(2x)(2y)=4x\sqrt{1-\frac{{x}^{2}}{4}}=2x\sqrt{4-{x}^{2}}.$$

Step 5: From Figure 4.67, we see that to inscribe a rectangle in the ellipse, the $x$-coordinate of the corner in the first quadrant must satisfy $0<x<2.$ Therefore, the problem reduces to looking for the maximum value of $A(x)$ over the open interval $(0,2).$ Since $A(x)$ will have an absolute maximum (and absolute minimum) over the closed interval $[0,2],$ we consider $A(x)=2x\sqrt{4-{x}^{2}}$ over the interval $[0,2].$ If the absolute maximum occurs at an interior point, then we have found an absolute maximum in the open interval.

Step 6: As mentioned earlier, $A(x)$ is a continuous function over the closed, bounded interval $[0,2].$ Therefore, it has an absolute maximum (and absolute minimum). At the endpoints $x=0$ and $x=2,$ $A(x)=0.$ For $0<x<2,$ $A(x)>0.$ Therefore, the maximum must occur at a critical point. Taking the derivative of $A(x),$ we obtain

$$\begin{matrix}A\prime (x) & =2\sqrt{4-{x}^{2}}+2x\cdot  \frac{1}{2\sqrt{4-{x}^{2}}}(-2x)\\ & =2\sqrt{4-{x}^{2}}-\frac{2{x}^{2}}{\sqrt{4-{x}^{2}}}\\ & =\frac{8-4{x}^{2}}{\sqrt{4-{x}^{2}}}.\end{matrix}$$

To find critical points, we need to find where $A\prime (x)=0.$ We can see that if $x$ is a solution of

$$\frac{8-4{x}^{2}}{\sqrt{4-{x}^{2}}}=0,$$

then $x$ must satisfy

$$8-4{x}^{2}=0.$$

Therefore, ${x}^{2}=2.$ Thus, $x=\pm \sqrt{2}$ are the possible solutions of Section 4.7. Since we are considering $x$ over the interval $[0,2],$ $x=\sqrt{2}$ is a possibility for a critical point, but $x=-\sqrt{2}$ is not. Therefore, we check whether $\sqrt{2}$ is a solution of Section 4.7. Since $x=\sqrt{2}$ is a solution of Section 4.7, we conclude that $\sqrt{2}$ is the only critical point of $A(x)$ in the interval $[0,2].$ Therefore, $A(x)$ must have an absolute maximum at the critical point $x=\sqrt{2}.$ To determine the dimensions of the rectangle, we need to find the length $L$ and the width $W.$ If $x=\sqrt{2}$ then

$$y=\sqrt{1-\frac{{(\sqrt{2})}^{2}}{4}}=\sqrt{1-\frac{1}{2}}=\frac{1}{\sqrt{2}}.$$

Therefore, the dimensions of the rectangle are $L=2x=2\sqrt{2}$ and $W=2y=\frac{2}{\sqrt{2}}=\sqrt{2}.$ The area of this rectangle is $A=LW=(2\sqrt{2})(\sqrt{2})=4.$

**Checkpoint 4.35.** Modify the area function $A$ if the rectangle is to be inscribed in the unit circle ${x}^{2}+{y}^{2}=1.$ What is the domain of consideration?

**Solution.** $A(x)=4x\sqrt{1-{x}^{2}}.$ The domain of consideration is $[0,1].$

**Hint.** If $(x,y)$ is the vertex of the square that lies in the first quadrant, then the area of the square is $A=(2x)(2y)=4xy.$

### Solving Optimization Problems when the Interval Is Not Closed or Is Unbounded

In the previous examples, we considered functions on closed, bounded domains. Consequently, by the extreme value theorem, we were guaranteed that the functions had absolute extrema. Let’s now consider functions for which the domain is neither closed nor bounded.

Many functions still have at least one absolute extrema, even if the domain is not closed or the domain is unbounded. For example, the function $f(x)={x}^{2}+4$ over $(-\infty ,\infty )$ has an absolute minimum of $4$ at $x=0.$ Therefore, we can still consider functions over unbounded domains or open intervals and determine whether they have any absolute extrema. In the next example, we try to minimize a function over an unbounded domain. We will see that, although the domain of consideration is $(0,\infty ),$ the function has an absolute minimum.

In the following example, we look at constructing a box of least surface area with a prescribed volume. It is not difficult to show that for a closed-top box, by symmetry, among all boxes with a specified volume, a cube will have the smallest surface area. Consequently, we consider the modified problem of determining which open-topped box with a specified volume has the smallest surface area.

**Example 4.37.** *Minimizing Surface Area.* A rectangular box with a square base, an open top, and a volume of $216$ in.³ is to be constructed. What should the dimensions of the box be to minimize the surface area of the box? What is the minimum surface area?

**Solution.** Step 1: Draw a rectangular box and introduce the variable $x$ to represent the length of each side of the square base; let $y$ represent the height of the box. Let $S$ denote the surface area of the open-top box.

![We want to minimize the surface area of a square-based box with a given volume.](images/CNX_Calc_Figure_04_07_008.jpg)

Step 2: We need to minimize the surface area. Therefore, we need to minimize $S.$

Step 3: Since the box has an open top, we need only determine the area of the four vertical sides and the base. The area of each of the four vertical sides is $x\cdot  y.$ The area of the base is ${x}^{2}.$ Therefore, the surface area of the box is

$$S=4xy+{x}^{2}.$$

Step 4: Since the volume of this box is ${x}^{2}y$ and the volume is given as $216\;\text{in}{.}^{3},$ the constraint equation is

$${x}^{2}y=216.$$

Solving the constraint equation for $y,$ we have $y=\frac{216}{{x}^{2}}.$ Therefore, we can write the surface area as a function of $x$ only:

$$S(x)=4x(\frac{216}{{x}^{2}})+{x}^{2}.$$

Therefore, $S(x)=\frac{864}{x}+{x}^{2}.$

Step 5: Since we are requiring that ${x}^{2}y=216,$ we cannot have $x=0.$ Therefore, we need $x>0.$ On the other hand, $x$ is allowed to have any positive value. Note that as $x$ becomes large, the height of the box $y$ becomes correspondingly small so that ${x}^{2}y=216.$ Similarly, as $x$ becomes small, the height of the box becomes correspondingly large. We conclude that the domain is the open, unbounded interval $(0,\infty ).$ Note that, unlike the previous examples, we cannot reduce our problem to looking for an absolute maximum or absolute minimum over a closed, bounded interval. However, in the next step, we discover why this function must have an absolute minimum over the interval $(0,\infty ).$

Step 6: Note that as $x\to {0}^{+},$ $S(x)\to \infty .$ Also, as $x\to \infty ,$ $S(x)\to \infty .$ Since $S$ is a continuous function that approaches infinity at the ends, it must have an absolute minimum at some $x\in (0,\infty ).$ This minimum must occur at a critical point of $S.$ The derivative is

$${S}^{\prime }(x)=-\frac{864}{{x}^{2}}+2x.$$

Therefore, ${S}^{\prime }(x)=0$ when $2x=\frac{864}{{x}^{2}}.$ Solving this equation for $x,$ we obtain ${x}^{3}=432,$ so $x=\sqrt[3]{432}=6\sqrt[3]{2}.$ Since this is the only critical point of $S,$ the absolute minimum must occur at $x=6\sqrt[3]{2}$ (see Figure 4.69). When $x=6\sqrt[3]{2},$ $y=\frac{216}{{(6\sqrt[3]{2})}^{2}}=3\sqrt[3]{2}\;\text{in}.$ Therefore, the dimensions of the box should be $x=6\sqrt[3]{2}\;\text{in}.$ and $y=3\sqrt[3]{2}\;\text{in}.$ With these dimensions, the surface area is

$$S(6\sqrt[3]{2})=\frac{864}{6\sqrt[3]{2}}+{(6\sqrt[3]{2})}^{2}=108\sqrt[3]{4}\;\text{in}{.}^{2}$$

![We can use a graph to determine the dimensions of a box of given the volume and the minimum surface area.](images/CNX_Calc_Figure_04_07_009.jpg)

**Checkpoint 4.36.** Consider the same open-top box, which is to have volume $216\;\text{in}{.}^{3}.$ Suppose the cost of the material for the base is $20\text{¢} \text{/}\text{in}{.}^{2}$ and the cost of the material for the sides is $30\text{¢} \text{/}\text{in}{.}^{2}$ and we are trying to minimize the cost of this box. Write the cost as a function of the side lengths of the base. (Let $x$ be the side length of the base and $y$ be the height of the box.)

**Solution.** $c(x)=\frac{259.2}{x}+0.2{x}^{2}$ dollars

**Hint.** If the cost of one of the sides is $30\text{¢} \text{/}\text{in}{.}^{2},$ the cost of that side is $0.30xy.$

### Key Concepts

- To solve an optimization problem, begin by drawing a picture and introducing variables.
- Find an equation relating the variables.
- Find a function of one variable to describe the quantity that is to be minimized or maximized.
- Look for critical points to locate local extrema.

### Exercises

For the following exercises, answer by proof, counterexample, or explanation.

**1.** When you find the maximum for an optimization problem, why do you need to check the sign of the derivative around the critical points?

**Solution.** The critical points can be the minima, maxima, or neither.

**2.** Why do you need to check the endpoints for optimization problems?

**3.** *True or False*. For every continuous nonlinear function, you can find the value $x$ that maximizes the function.

**Solution.** False; $y={x}^{2}$ has a minimum only

**4.** *True or False*. For every continuous nonconstant function on a closed, finite domain, there exists at least one $x$ that minimizes or maximizes the function.

For the following exercises, set up and evaluate each optimization problem.

**5.** To carry a suitcase on an airplane, the length $+\text{width}+$ height of the box must be less than or equal to $62\;\text{in}.$ Assuming the base of the suitcase is square, show that the volume is $V=h{(31-(\frac{1}{2})\;h)}^{2}.$ What height allows you to have the largest volume?

**Solution.** $h=\frac{62}{3}$ in.

**6.** You are constructing a cardboard box with the dimensions $\text{2 m by 4 m}.$ You then cut equal-size squares from each corner so you may fold the edges. What are the dimensions of the box with the largest volume?

![A rectangle is drawn with height 2 and width 4. Each corner has a square with side length x marked on it.](images/CNX_Calc_Figure_04_07_201.jpg)

**7.** Find the positive integer that minimizes the sum of the number and its reciprocal.

**Solution.** $1$

**8.** Find the two positive integers so that their sum is $10$ and the sum of their squares is as large as possible. Then find another two positive integers so that their sum is 10 and the sum of their squares is as small as possible.

For the following exercises, consider the construction of a pen to enclose an area.

**9.** You have $400\;\text{ft}$ of fencing to construct a rectangular pen for cattle. What are the dimensions of the pen that maximize the area?

**Solution.** $100\;\text{ft by}\;100\;\text{ft}$

**10.** You have $800\;\text{ft}$ of fencing to make a pen for hogs. If you have a river on one side of your property, what is the dimension of the rectangular pen that maximizes the area?

**11.** You need to construct a fence around an area of $1600\;{\text{ft}}^{2}.$ What are the dimensions of the rectangular pen to minimize the amount of material needed?

**Solution.** $40\;\text{ft by}\;40\;\text{ft}$

**12.** Two poles are connected by a wire that is also connected to the ground. The first pole is $20\;\text{ft}$ tall and the second pole is $10\;\text{ft}$ tall. There is a distance of $30\;\text{ft}$ between the two poles. Where should the wire be anchored to the ground to minimize the amount of wire needed?

![Two poles are shown, one that is 10 tall and the other is 20 tall. A right triangle is made with the shorter pole with other side length x. The distance between the two poles is 30.](images/CNX_Calc_Figure_04_07_202.jpg)

**13.** **[T]** You are moving into a new apartment and notice there is a corner where the hallway narrows from $\text{8 ft to 6 ft}.$ What is the length of the longest item that can be carried horizontally around the corner?

![An upside L-shaped figure is drawn with the _ part being 6 wide and the | part being 8 wide. There is a line drawn from the _ part to the | part that touches the near corner of the shape to form a hypotenuse for a right triangle the other sides being the the rest of the _ and | parts. This line is marked L.](images/CNX_Calc_Figure_04_07_203.jpg)

**Solution.** $19.73\;\text{ft}.$

**14.** A patient’s pulse measures $\text{70 bpm, 80 bpm, then 120 bpm}.$ To determine an accurate measurement of pulse, the doctor wants to know what value minimizes the expression ${(x-70)}^{2}+{(x-80)}^{2}+{(x-120)}^{2}?$ What value minimizes it?

**15.** In the previous problem, assume the patient was nervous during the third measurement, so we only weight that value half as much as the others. What is the value that minimizes ${(x-70)}^{2}+{(x-80)}^{2}+\frac{1}{2}{(x-120)}^{2}?$

**Solution.** $84\;\text{bpm}$

**16.** You can run at a speed of $6$ mph and swim at a speed of $3$ mph and are located on the shore, $4$ miles east of an island that is $1$ mile north of the shoreline. How far should you run west to minimize the time needed to reach the island?

![A rectangle is drawn that has height 1 and length 4. In the lower right corner, it is marked “You” and in the upper left corner it is marked “Island.”](images/CNX_Calc_Figure_04_07_204.jpg)

For the following problems, consider a lifeguard at a circular pool with diameter $40\;\text{m}.$ He must reach someone who is drowning on the exact opposite side of the pool, at position $C.$ The lifeguard swims with a speed $v$ and runs around the pool at speed $w=3v.$

![A circle is drawn with points A and C on a diameter. There is a point B drawn on the circle such that angle BAC form an acute angle θ.](images/CNX_Calc_Figure_04_07_205.jpg)

**17.** Find a function that measures the total amount of time it takes to reach the drowning person as a function of the swim angle, $theta.$

**Solution.** $T(theta)=\frac{40theta}{3v}+\frac{40\;\cos  \;theta}{v}$

**18.** Find at what angle $theta$ the lifeguard should swim to reach the drowning person in the least amount of time.

**19.** A truck uses gas as $g(v)=av+\frac{b}{v},$ where $v$ represents the speed of the truck and $g$ represents the gallons of fuel per mile. Assuming $a$ and $b$ are positive, at what speed is fuel consumption minimized?

**Solution.** $v=\sqrt{\frac{b}{a}}$

For the following exercises, consider a limousine that gets $m(v)=\frac{(120-2v)}{5}\;\text{mi/gal}$ at speed $v,$ the chauffeur costs `$`$,$ and gas is `$`$3.5\text{/}\text{gal}.$

**20.** Find the cost per mile at speed $v.$

**21.** Find the cheapest driving speed.

**Solution.** approximately $34\;\text{mph}$

For the following exercises, consider a pizzeria that sell pizzas for a revenue of $R(x)=ax$ and costs $C(x)=b+cx+d{x}^{2},$ where $x$ represents the number of pizzas $; a > c$.

**22.** Find the profit function for the number of pizzas. How many pizzas gives the largest profit per pizza?

**23.** Assume that $R(x)=10x$ and $C(x)=2x+{x}^{2}.$ How many pizzas sold maximizes the profit?

**Solution.** $4$

**24.** Assume that $R(x)=15x,$ and $C(x)=60+3x+\frac{1}{2}{x}^{2}.$ How many pizzas sold maximizes the profit?

For the following exercises, consider a wire $4\;\text{ft}$ long cut into two pieces. One piece forms a circle with radius $r$ and the other forms a square of side $x.$

**25.** Choose $x$ to maximize the sum of their areas.

**Solution.** $0$

**26.** Choose $x$ to minimize the sum of their areas.

For the following exercises, consider two nonnegative numbers $x$ and $y$ such that $x+y=10.$ Maximize and minimize the quantities.

**27.** $xy$

**Solution.** Maximal: $x=5,y=5;$ minimal: $x=0,y=10$ and $y=0,x=10$

**28.** ${x}^{2}{y}^{2}$

**29.** $y-\frac{1}{x}$

**Solution.** Maximal: $x=1,y=9;$ minimal: none

**30.** ${x}^{2}-y$

For the following exercises, draw the given optimization problem and solve.

**31.** Find the volume of the largest right circular cylinder that fits in a sphere of radius $1.$

**Solution.** $\frac{4pi}{3\sqrt{3}}$

**32.** Find the volume of the largest right cone that fits in a sphere of radius $1.$

**33.** Find the area of the largest rectangle that fits into the triangle with sides $x=0,y=0$ and $\frac{x}{4}+\frac{y}{6}=1.$

**Solution.** $6$

**34.** Find the largest volume of a cylinder that fits into a cone that has base radius $R$ and height $h.$

**35.** Find the dimensions of the closed cylinder volume $V=16pi$ that has the least amount of surface area.

**Solution.** $r=2,h=4$

**36.** Find the dimensions of a right cone with surface area $S=4pi$ that has the largest volume.

For the following exercises, consider the points on the given graphs. Use a calculator to graph the functions.

**37.** **[T]** Where is the line $y=5-2x$ closest to the origin?

**Solution.** $(2,1)$

**38.** **[T]** Where is the line $y=5-2x$ closest to point $(1,1)?$

**39.** **[T]** Where is the parabola $y={x}^{2}$ closest to point $(2,0)?$

**Solution.** $(0.8351,0.6974)$

**40.** **[T]** Where is the parabola $y={x}^{2}$ closest to point $(0,3)?$

For the following exercises, write an equation that models each related-rates situation. Do not solve.

**41.** A window is composed of a semicircle placed on top of a rectangle. If you have $20\;\text{ft}$ of window-framing materials for the outer frame, what is the maximum size of the window you can create? Use $r$ to represent the radius of the semicircle.

![A semicircular window is drawn with radius r.](images/CNX_Calc_Figure_04_07_206.jpg)

**Solution.** $\begin{matrix}A & = & 20\left( \frac{20}{\mathrm{π}+4} \right)-2{\left( \frac{20}{\mathrm{π}+4} \right)}^{2}-\frac{1}{2}\mathrm{π}{\left( \frac{20}{\mathrm{π}+4} \right)}^{2}\end{matrix}$

**42.** You have a garden row of $20$ watermelon plants that produce an average of $30$ watermelons apiece. For any additional watermelon plants planted, the output per watermelon plant drops by one watermelon. How many extra watermelon plants should you plant?

**43.** You are constructing a box for your cat to sleep in. The plush material for the square bottom of the box costs `$`$5\text{/}{\text{ft}}^{2}$ and the material for the sides costs `$`$2\text{/}{\text{ft}}^{2}.$ You need a box with volume $4{\;\text{ft}}^{3}.$ Find the dimensions of the box that minimize cost. Use $x$ to represent the length of the side of the box.

**Solution.** $C(x)=5{x}^{2}+\frac{32}{x}$

**44.** You are building five identical pens adjacent to each other with a total area of $1000{\;\text{m}}^{2},$ as shown in the following figure. What dimensions should you use to minimize the amount of fencing?

![A rectangle is divided into five sections, and each section has length y and width x.](images/CNX_Calc_Figure_04_07_207.jpg)

**45.** You are the manager of an apartment complex with $50$ units. When you set rent at `$`$800\text{/}\text{month,}$ all apartments are rented. As you increase rent by `$`$25\text{/}\text{month,}$ one fewer apartment is rented. Maintenance costs run `$`$50\text{/}\text{month}$ for each occupied unit. What is the rent that maximizes the total amount of profit?

**Solution.** $P(x)=(50-x)(800+25x-50)$

### Key Terms

- **optimization problems** — problems that are solved by finding the maximum or minimum value of a function


## 4.8. L’Hôpital’s Rule


**Learning Objectives.**

- Recognize when to apply L’Hôpital’s rule.
- Identify indeterminate forms produced by quotients, products, subtractions, and powers, and apply L’Hôpital’s rule in each case.
- Describe the relative growth rates of functions.

In this section, we examine a powerful tool for evaluating limits. This tool, known as *L’Hôpital’s rule*, uses derivatives to calculate limits. With this rule, we will be able to evaluate many limits we have not yet been able to determine. Instead of relying on numerical evidence to conjecture that a limit exists, we will be able to show definitively that a limit exists and to determine its exact value.

### Applying L’Hôpital’s Rule

L’Hôpital’s rule can be used to evaluate limits involving the quotient of two functions. Consider

$$\lim_{x\to a}\frac{f(x)}{g(x)}.$$

If $\lim_{x\to a}f(x)={L}_{1}\;\text{and}\;\lim_{x\to a}g(x)={L}_{2}\ne 0,$ then

$$\lim_{x\to a}\frac{f(x)}{g(x)}=\frac{{L}_{1}}{{L}_{2}}.$$

However, what happens if $\lim_{x\to a}f(x)=0$ and $\lim_{x\to a}g(x)=0?$ We call this one of the *indeterminate forms*, of type $\frac{0}{0}.$ This is considered an indeterminate form because we cannot determine the exact behavior of $\frac{f(x)}{g(x)}$ as $x\to a$ without further analysis. We have seen examples of this earlier in the text. For example, consider

$$\lim_{x\to 2}\frac{{x}^{2}-4}{x-2}\;\text{and}\;\lim_{x\to 0}\frac{\sin  \;x}{x}.$$

For the first of these examples, we can evaluate the limit by factoring the numerator and writing

$$\lim_{x\to 2}\frac{{x}^{2}-4}{x-2}=\lim_{x\to 2}\frac{(x+2)(x-2)}{x-2}=\lim_{x\to 2}(x+2)=2+2=4.$$

For $\lim_{x\to 0}\frac{\sin  \;x}{x}$ we were able to show, using a geometric argument, that

$$\lim_{x\to 0}\frac{\sin  \;x}{x}=1.$$

Here we use a different technique for evaluating limits such as these. Not only does this technique provide an easier way to evaluate these limits, but also, and more important, it provides us with a way to evaluate many other limits that we could not calculate previously.

The idea behind L’Hôpital’s rule can be explained using local linear approximations. Consider two differentiable functions $f$ and $g$ such that $\lim_{x\to a}f(x)=0=\lim_{x\to a}g(x)$ and such that ${g}^{\prime }(a)\ne 0$ For $x$ near $a,$ we can write

$$f(x)\approx f(a)+{f}^{\prime }(a)(x-a)$$

and

$$g(x)\approx g(a)+{g}^{\prime }(a)(x-a).$$

Therefore,

$$\frac{f(x)}{g(x)}\approx \frac{f(a)+{f}^{\prime }(a)(x-a)}{g(a)+{g}^{\prime }(a)(x-a)}.$$

![If $\lim_{x\to a}f(x)=\lim_{x\to a}g(x),$ then the ratio $f(x)\text{/}g(x)$ is approximately equal to the ratio of their linear approximations near $a.$](images/CNX_Calc_Figure_04_08_003.jpg)

Since $f$ is differentiable at $a,$ then $f$ is continuous at $a,$ and therefore $f(a)=\lim_{x\to a}f(x)=0.$ Similarly, $g(a)=\lim_{x\to a}g(x)=0.$ If we also assume that ${f}^{\prime }$ and ${g}^{\prime }$ are continuous at $x=a,$ then ${f}^{\prime }(a)=\lim_{x\to a}{f}^{\prime }(x)$ and ${g}^{\prime }(a)=\lim_{x\to a}{g}^{\prime }(x).$ Using these ideas, we conclude that

$$\lim_{x\to a}\frac{f(x)}{g(x)}=\lim_{x\to a}\frac{{f}^{\prime }(x)(x-a)}{{g}^{\prime }(x)(x-a)}=\lim_{x\to a}\frac{{f}^{\prime }(x)}{{g}^{\prime }(x)}.$$

Note that the assumption that ${f}^{\prime }$ and ${g}^{\prime }$ are continuous at $a$ and ${g}^{\prime }(a)\ne 0$ can be loosened. We state L’Hôpital’s rule formally for the indeterminate form $\frac{0}{0}.$ Also note that the notation $\frac{0}{0}$ does not mean we are actually dividing zero by zero. Rather, we are using the notation $\frac{0}{0}$ to represent a quotient of limits, each of which is zero.

> **L’Hôpital’s Rule (0/0 Case).** Suppose $f$ and $g$ are differentiable functions over an open interval containing $a,$ except possibly at $a.$ If $\lim_{x\to a}f(x)=0$ and $\lim_{x\to a}g(x)=0,$ then
> $$\lim_{x\to a}\frac{f(x)}{g(x)}=\lim_{x\to a}\frac{{f}^{\prime }(x)}{{g}^{\prime }(x)},$$
> assuming the limit on the right exists or is $\infty$ or $-\infty .$ This result also holds if we are considering one-sided limits, or if $a=\infty \;\text{and}\;-\infty .$

#### Proof

We provide a proof of this theorem in the special case when $f,g,{f}^{\prime },$ and ${g}^{\prime }$ are all continuous over an open interval containing $a.$ In that case, since $\lim_{x\to a}f(x)=0=\lim_{x\to a}g(x)$ and $f$ and $g$ are continuous at $a,$ it follows that $f(a)=0=g(a).$ Therefore,

$$\begin{matrix}\lim_{x\to a}\frac{f(x)}{g(x)} & =\lim_{x\to a}\frac{f(x)-f(a)}{g(x)-g(a)} &  &  & \text{since}\;f(a)=0=g(a)\\ & =\lim_{x\to a}\frac{\frac{f(x)-f(a)}{x-a}}{\frac{g(x)-g(a)}{x-a}} &  &  & \text{algebra}\\ & =\frac{\lim_{x\to a}\frac{f(x)-f(a)}{x-a}}{\lim_{x\to a}\frac{g(x)-g(a)}{x-a}} &  &  & \text{limit of a quotient}\\ & =\frac{{f}^{\prime }(a)}{{g}^{\prime }(a)} &  &  & \text{definition of the derivative}\\ & =\frac{\lim_{x\to a}{f}^{\prime }(x)}{\lim_{x\to a}{g}^{\prime }(x)} &  &  & \text{continuity of}\;{f}^{\prime }\;\text{and}\;{g}^{\prime }\\ & =\lim_{x\to a}\frac{{f}^{\prime }(x)}{{g}^{\prime }(x)}. &  &  & \text{limit of a quotient}\end{matrix}$$

Note that L’Hôpital’s rule states we can calculate the limit of a quotient $\frac{f}{g}$ by considering the limit of the quotient of the derivatives $\frac{{f}^{\prime }}{{g}^{\prime }}.$ It is important to realize that we are not calculating the derivative of the quotient $\frac{f}{g}.$

□

**Example 4.38.** *Applying L’Hôpital’s Rule (0/0 Case).* Evaluate each of the following limits by applying L’Hôpital’s rule.

1. $\lim_{x\to 0}\frac{1-\cos  \;x}{x}$
2. $\lim_{x\to 1}\frac{\sin  (pix)}{\ln  \;x}$
3. $\lim_{x\to \infty }\frac{{e}^{1\text{/}x}-1}{1\text{/}x}$
4. $\lim_{x\to 0}\frac{\sin  \;x-x}{{x}^{2}}$

**Solution.** 1. Since the numerator $1-\cos  \;x\to 0$ and the denominator $x\to 0,$ we can apply L’Hôpital’s rule to evaluate this limit. We have
  $$\begin{matrix}\lim_{x\to 0}\frac{1-\cos  \;x}{x} & =\lim_{x\to 0}\frac{\frac{d}{dx}(1-\cos  \;x)}{\frac{d}{dx}(x)}\\ & =\lim_{x\to 0}\frac{\sin  \;x}{1}\\ & =\frac{\lim_{x\to 0}(\sin  \;x)}{\lim_{x\to 0}(1)}\\ & =\frac{0}{1}=0.\end{matrix}$$
2. As $x\to 1,$ the numerator $\sin  (pix)\to 0$ and the denominator $\ln  (x)\to 0.$ Therefore, we can apply L’Hôpital’s rule. We obtain
  $$\begin{matrix}\lim_{x\to 1}\frac{\sin  (pix)}{\ln  \;x} & =\lim_{x\to 1}\frac{pi\;\cos  (pix)}{1\text{/}x}\\ & =\lim_{x\to 1}(pix)\cos  (pix)\\ & =(pi\cdot  1)(-1)=-pi.\end{matrix}$$
3. As $x\to \infty ,$ the numerator ${e}^{1\text{/}x}-1\to 0$ and the denominator $(\frac{1}{x})\to 0.$ Therefore, we can apply L’Hôpital’s rule. We obtain
  $$\lim_{x\to \infty }\frac{{e}^{1\text{/}x}-1}{\frac{1}{x}}=\lim_{x\to \infty }\frac{{e}^{1\text{/}x}(\frac{-1}{{x}^{2}})}{(\frac{-1}{{x}^{2}})}=\lim_{x\to \infty }{e}^{1\text{/}x}={e}^{0}=1.$$
4. As $x\to 0,$ both the numerator and denominator approach zero. Therefore, we can apply L’Hôpital’s rule. We obtain
  $$\lim_{x\to 0}\frac{\sin  \;x-x}{{x}^{2}}=\lim_{x\to 0}\frac{\cos  \;x-1}{2x}.$$
  Since the numerator and denominator of this new quotient both approach zero as $x\to 0,$ we apply L’Hôpital’s rule again. In doing so, we see that
  $$\lim_{x\to 0}\frac{\cos  \;x-1}{2x}=\lim_{x\to 0}\frac{-\sin  \;x}{2}=0.$$
  Therefore, we conclude that
  $$\lim_{x\to 0}\frac{\sin  \;x-x}{{x}^{2}}=0.$$

**Checkpoint 4.37.** Evaluate $\lim_{x\to 0}\frac{x}{\tan  \;x}.$

**Solution.** $1$

**Hint.** $\frac{d}{dx}\;\tan  \;x={\sec  }^{2}x$

We can also use L’Hôpital’s rule to evaluate limits of quotients $\frac{f(x)}{g(x)}$ in which $f(x)\to \pm \infty$ and $g(x)\to \pm \infty .$ Limits of this form are classified as *indeterminate forms of type* $\infty \text{/}\infty .$ Again, note that we are not actually dividing $\infty$ by $\infty .$ Since $\infty$ is not a real number, that is impossible; rather, $\infty \text{/}\infty .$ is used to represent a quotient of limits, each of which is $\infty$ or $-\infty .$

> **L’Hôpital’s Rule $(\infty \text{/}\infty$ Case).** Suppose $f$ and $g$ are differentiable functions over an open interval containing $a,$ except possibly at $a.$ Suppose $\lim_{x\to a}f(x)=\infty$ (or $-\infty )$ and $\lim_{x\to a}g(x)=\infty$ (or $-\infty ).$ Then,
> $$\lim_{x\to a}\frac{f(x)}{g(x)}=\lim_{x\to a}\frac{{f}^{\prime }(x)}{{g}^{\prime }(x)},$$
> assuming the limit on the right exists or is $\infty$ or $-\infty .$ This result also holds if the limit is infinite, if $a=\infty$ or $-\infty ,$ or the limit is one-sided.

**Example 4.39.** *Applying L’Hôpital’s Rule $(\infty \text{/}\infty$ Case).* Evaluate each of the following limits by applying L’Hôpital’s rule.

1. $\lim_{x\to \infty }\frac{3x+5}{2x+1}$
2. $\lim_{x\to {0}^{+}}\frac{\ln  \;x}{\cot  \;x}$

**Solution.** 1. Since $3x+5$ and $2x+1$ are first-degree polynomials with positive leading coefficients, $\lim_{x\to \infty }(3x+5)=\infty$ and $\lim_{x\to \infty }(2x+1)=\infty .$ Therefore, we apply L’Hôpital’s rule and obtain
  $$\lim_{x\to \infty }\frac{3x+5}{2x+1}=\lim_{x\to \infty }\frac{3}{2}=\frac{3}{2}.$$
  Note that this limit can also be calculated without invoking L’Hôpital’s rule. Earlier in the chapter we showed how to evaluate such a limit by dividing the numerator and denominator by the highest power of $x$ in the denominator. In doing so, we saw that
  $$\lim_{x\to \infty }\frac{3x+5}{2x+1}=\lim_{x\to \infty }\frac{3+5\text{/}x}{2+1\text{/}x}=\frac{3}{2}.$$
  L’Hôpital’s rule provides us with an alternative means of evaluating this type of limit.
2. Here, $\lim_{x\to {0}^{+}}\ln  \;x=-\infty$ and $\lim_{x\to {0}^{+}}\cot  \;x=\infty .$ Therefore, we can apply L’Hôpital’s rule and obtain
  $$\lim_{x\to {0}^{+}}\frac{\ln  \;x}{\cot  \;x}=\lim_{x\to {0}^{+}}\frac{1\text{/}x}{-{\csc  }^{2}x}=\lim_{x\to {0}^{+}}\frac{1}{-x\;{\csc  }^{2}x}.$$
  Now as $x\to {0}^{+},$ ${\csc  }^{2}x\to \infty .$ Therefore, the first term in the denominator is approaching zero and the second term is getting really large. In such a case, anything can happen with the product. Therefore, we cannot make any conclusion yet. To evaluate the limit, we use the definition of $\csc  \;x$ to write
  $$\lim_{x\to {0}^{+}}\frac{1}{-x\;{\csc  }^{2}x}=\lim_{x\to {0}^{+}}\frac{{\sin  }^{2}x}{-x}.$$
  Now $\lim_{x\to {0}^{+}}{\sin  }^{2}x=0$ and $\lim_{x\to {0}^{+}}x=0,$ so we apply L’Hôpital’s rule again. We find
  $$\lim_{x\to {0}^{+}}\frac{{\sin  }^{2}x}{-x}=\lim_{x\to {0}^{+}}\frac{2\;\sin  \;x\;\cos  \;x}{-1}=\frac{0}{-1}=0.$$
  We conclude that
  $$\lim_{x\to {0}^{+}}\frac{\ln  \;x}{\cot  \;x}=0.$$

**Checkpoint 4.38.** Evaluate $\lim_{x\to \infty }\frac{\ln  \;x}{5x}.$

**Solution.** $0$

**Hint.** $\frac{d}{dx}\;\ln  \;x=\frac{1}{x}$

As mentioned, L’Hôpital’s rule is an extremely useful tool for evaluating limits. It is important to remember, however, that to apply L’Hôpital’s rule to a quotient $\frac{f(x)}{g(x)},$ it is essential that the limit of $\frac{f(x)}{g(x)}$ be of the form $\frac{0}{0}$ or $\infty \text{/}\infty .$ Consider the following example.

**Example 4.40.** *When L’Hôpital’s Rule Does Not Apply.* Consider $\lim_{x\to 1}\frac{{x}^{2}+5}{3x+4}.$ Show that the limit cannot be evaluated by applying L’Hôpital’s rule.

**Solution.** Because the limits of the numerator and denominator are not both zero and are not both infinite, we cannot apply L’Hôpital’s rule. If we try to do so, we get

$$\frac{d}{dx}({x}^{2}+5)=2x$$

and

$$\frac{d}{dx}(3x+4)=3.$$

At which point we would conclude erroneously that

$$\lim_{x\to 1}\frac{{x}^{2}+5}{3x+4}=\lim_{x\to 1}\frac{2x}{3}=\frac{2}{3}.$$

However, since $\lim_{x\to 1}({x}^{2}+5)=6$ and $\lim_{x\to 1}(3x+4)=7,$ we actually have

$$\lim_{x\to 1}\frac{{x}^{2}+5}{3x+4}=\frac{6}{7}.$$

We can conclude that

$$\lim_{x\to 1}\frac{{x}^{2}+5}{3x+4}\ne \lim_{x\to 1}\frac{\frac{d}{dx}({x}^{2}+5)}{\frac{d}{dx}(3x+4)}.$$

**Checkpoint 4.39.** Explain why we cannot apply L’Hôpital’s rule to evaluate $\lim_{x\to {0}^{+}}\frac{\cos  \;x}{x}.$ Evaluate $\lim_{x\to {0}^{+}}\frac{\cos  \;x}{x}$ by other means.

**Solution.** $\lim_{x\to {0}^{+}}\cos  \;x=1.$ Therefore, we cannot apply L’Hôpital’s rule. The limit of the quotient is $\infty$

**Hint.** Determine the limits of the numerator and denominator separately.

### Other Indeterminate Forms

L’Hôpital’s rule is very useful for evaluating limits involving the indeterminate forms $\frac{0}{0}$ and $\infty \text{/}\infty .$ However, we can also use L’Hôpital’s rule to help evaluate limits involving other indeterminate forms that arise when evaluating limits. The expressions $0\cdot  \infty ,$ $\infty -\infty ,$ ${1}^{\infty },$ ${\infty }^{0},$ and ${0}^{0}$ are all considered indeterminate forms. These expressions are not real numbers. Rather, they represent forms that arise when trying to evaluate certain limits. Next we realize why these are indeterminate forms and then understand how to use L’Hôpital’s rule in these cases. The key idea is that we must rewrite the indeterminate forms in such a way that we arrive at the indeterminate form $\frac{0}{0}$ or $\infty \text{/}\infty .$

#### Indeterminate Form of Type $0\cdot  \infty$

Suppose we want to evaluate $\lim_{x\to a}(f(x)\cdot  g(x)),$ where $f(x)\to 0$ and $g(x)\to \infty$ (or $-\infty )$ as $x\to a.$ Since one term in the product is approaching zero but the other term is becoming arbitrarily large (in magnitude), anything can happen to the product. We use the notation $0\cdot  \infty$ to denote the form that arises in this situation. The expression $0\cdot  \infty$ is considered indeterminate because we cannot determine without further analysis the exact behavior of the product $f(x)g(x)$ as $x\to a.$ For example, let $n$ be a positive integer and consider

$$f(x)=\frac{1}{({x}^{n}+1)}\;\text{and}\;g(x)=3{x}^{2}.$$

As $x\to \infty ,$ $f(x)\to 0$ and $g(x)\to \infty .$ However, the limit as $x\to \infty$ of $f(x)g(x)=\frac{3{x}^{2}}{({x}^{n}+1)}$ varies, depending on $n.$ If $n=2,$ then $\lim_{x\to \infty }f(x)g(x)=3.$ If $n=1,$ then $\lim_{x\to \infty }f(x)g(x)=\infty .$ If $n=3,$ then $\lim_{x\to \infty }f(x)g(x)=0.$ Here we consider another limit involving the indeterminate form $0\cdot  \infty$ and show how to rewrite the function as a quotient to use L’Hôpital’s rule.

**Example 4.41.** *Indeterminate Form of Type $0\cdot  \infty$.* Evaluate $\lim_{x\to {0}^{+}}x\;\ln  \;x.$

**Solution.** First, rewrite the function $x\;\ln  \;x$ as a quotient to apply L’Hôpital’s rule. If we write

$$x\;\ln  \;x=\frac{\ln  \;x}{1\text{/}x},$$

we see that $\ln  \;x\to -\infty$ as $x\to {0}^{+}$ and $\frac{1}{x}\to \infty$ as $x\to {0}^{+}.$ Therefore, we can apply L’Hôpital’s rule and obtain

$$\lim_{x\to {0}^{+}}\frac{\ln  \;x}{1\text{/}x}=\lim_{x\to {0}^{+}}\frac{\frac{d}{dx}(\ln  \;x)}{\frac{d}{dx}(1\text{/}x)}=\lim_{x\to {0}^{+}}\frac{1\text{/}x}{-1\text{/}{x}^{2}}=\lim_{x\to {0}^{+}}(-x)=0.$$

We conclude that

$$\lim_{x\to {0}^{+}}x\;\ln  \;x=0.$$

![Finding the limit at $x=0$ of the function $f(x)=x\;\ln  \;x.$](images/CNX_Calc_Figure_04_08_004.jpg)

**Checkpoint 4.40.** Evaluate $\lim_{x\to 0}x\;\cot  \;x.$

**Solution.** $1$

**Hint.** Write $x\;\cot  \;x=\frac{x\;\cos  \;x}{\sin  \;x}$

#### Indeterminate Form of Type $\infty -\infty$

Another type of indeterminate form is $\infty -\infty .$ Consider the following example. Let $n$ be a positive integer and let $f(x)=3{x}^{n}$ and $g(x)=3{x}^{2}+5.$ As $x\to \infty ,$ $f(x)\to \infty$ and $g(x)\to \infty .$ We are interested in $\lim_{x\to \infty }(f(x)-g(x)).$ Depending on whether $f(x)$ grows faster, $g(x)$ grows faster, or they grow at the same rate, as we see next, anything can happen in this limit. Since $f(x)\to \infty$ and $g(x)\to \infty ,$ we write $\infty -\infty$ to denote the form of this limit. As with our other indeterminate forms, $\infty -\infty$ has no meaning on its own and we must do more analysis to determine the value of the limit. For example, suppose the exponent $n$ in the function $f(x)=3{x}^{n}$ is $n=3,$ then

$$\lim_{x\to \infty }(f(x)-g(x))=\lim_{x\to \infty }(3{x}^{3}-3{x}^{2}-5)=\infty .$$

On the other hand, if $n=2,$ then

$$\lim_{x\to \infty }(f(x)-g(x))=\lim_{x\to \infty }(3{x}^{2}-3{x}^{2}-5)=-5.$$

However, if $n=1,$ then

$$\lim_{x\to \infty }(f(x)-g(x))=\lim_{x\to \infty }(3x-3{x}^{2}-5)=-\infty .$$

Therefore, the limit cannot be determined by considering only $\infty -\infty .$ Next we see how to rewrite an expression involving the indeterminate form $\infty -\infty$ as a fraction to apply L’Hôpital’s rule.

**Example 4.42.** *Indeterminate Form of Type $\infty -\infty$.* Evaluate $\lim_{x\to {0}^{+}}(\frac{1}{{x}^{2}}-\frac{1}{\tan  \;x}).$

**Solution.** By combining the fractions, we can write the function as a quotient. Since the least common denominator is ${x}^{2}\tan  \;x,$ we have

$$\frac{1}{{x}^{2}}-\frac{1}{\tan  \;x}=\frac{(\tan  \;x)-{x}^{2}}{{x}^{2}\tan  \;x}.$$

As $x\to {0}^{+},$ the numerator $\tan  \;x-{x}^{2}\to 0$ and the denominator ${x}^{2}\tan  \;x\to 0.$ Therefore, we can apply L’Hôpital’s rule. Taking the derivatives of the numerator and the denominator, we have

$$\lim_{x\to {0}^{+}}\frac{(\tan  \;x)-{x}^{2}}{{x}^{2}\tan  \;x}=\lim_{x\to {0}^{+}}\frac{({\sec  }^{2}x)-2x}{{x}^{2}{\sec  }^{2}x+2x\;\tan  \;x}.$$

As $x\to {0}^{+},$ $({\sec  }^{2}x)-2x\to 1$ and ${x}^{2}{\sec  }^{2}x+2x\;\tan  \;x\to 0.$ Since the denominator is positive as $x$ approaches zero from the right, we conclude that

$$\lim_{x\to {0}^{+}}\frac{({\sec  }^{2}x)-2x}{{x}^{2}{\sec  }^{2}x+2x\;\tan  \;x}=\infty .$$

Therefore,

$$\lim_{x\to {0}^{+}}(\frac{1}{{x}^{2}}-\frac{1}{\tan  \;x})=\infty .$$

**Checkpoint 4.41.** Evaluate $\lim_{x\to {0}^{+}}(\frac{1}{x}-\frac{1}{\sin  \;x}).$

**Solution.** $0$

**Hint.** Rewrite the difference of fractions as a single fraction.

Another type of indeterminate form that arises when evaluating limits involves exponents. The expressions ${0}^{0},$ ${\infty }^{0},$ and ${1}^{\infty }$ are all indeterminate forms. On their own, these expressions are meaningless because we cannot actually evaluate these expressions as we would evaluate an expression involving real numbers. Rather, these expressions represent forms that arise when finding limits. Now we examine how L’Hôpital’s rule can be used to evaluate limits involving these indeterminate forms.

Since L’Hôpital’s rule applies to quotients, we use the natural logarithm function and its properties to reduce a problem evaluating a limit involving exponents to a related problem involving a limit of a quotient. For example, suppose we want to evaluate $\lim_{x\to a}f{(x)}^{g(x)}$ and we arrive at the indeterminate form ${\infty }^{0}.$ (The indeterminate forms ${0}^{0}$ and ${1}^{\infty }$ can be handled similarly.) We proceed as follows. Let

$$y=f{(x)}^{g(x)}.$$

Then,

$$\ln  \;y=\ln  (f{(x)}^{g(x)})=g(x)\ln  (f(x)).$$

Therefore,

$$\lim_{x\to a}[\ln  (y)]=\lim_{x\to a}[g(x)\ln  (f(x))].$$

Since $\lim_{x\to a}f(x)=\infty ,$ we know that $\lim_{x\to a}\ln  (f(x))=\infty .$ Therefore, $\lim_{x\to a}g(x)\ln  (f(x))$ is of the indeterminate form $0\cdot  \infty ,$ and we can use the techniques discussed earlier to rewrite the expression $g(x)\ln  (f(x))$ in a form so that we can apply L’Hôpital’s rule. Suppose $\lim_{x\to a}g(x)\ln  (f(x))=L,$ where $L$ may be $\infty$ or $-\infty .$ Then

$$\lim_{x\to a}[\ln  (y)]=L.$$

Since the natural logarithm function is continuous, we conclude that

$$\ln  (\lim_{x\to a}y)=L,$$

which gives us

$$\lim_{x\to a}y=\lim_{x\to a}f{(x)}^{g(x)}={e}^{L}.$$

**Example 4.43.** *Indeterminate Form of Type ${\infty }^{0}$.* Evaluate $\lim_{x\to \infty }{x}^{1\text{/}x}.$

**Solution.** Let $y={x}^{1\text{/}x}.$ Then,

$$\ln  y=\ln  ({x}^{1\text{/}x})=\frac{1}{x}\;\ln  \;x=\frac{\ln  \;x}{x}.$$

We need to evaluate $\lim_{x\to \infty }\frac{\ln  \;x}{x}.$ Applying L’Hôpital’s rule, we obtain

$$\lim_{x\to \infty }\ln  \;y=\lim_{x\to \infty }\frac{\ln  \;x}{x}=\lim_{x\to \infty }\frac{1\text{/}x}{1}=0.$$

Therefore, $\lim_{x\to \infty }\ln  \;y=0.$ Since the natural logarithm function is continuous, we conclude that

$$\ln  (\lim_{x\to \infty }y)=0,$$

which leads to

$$\lim_{x\to \infty }y={e}^{\ln (y)}=\lim   {e}^{0}=1.\text{(All limits} x \ge  \infty \text{.)}$$

Hence,

$$\lim_{x\to \infty }{x}^{1\text{/}x}=1.$$

**Checkpoint 4.42.** Evaluate $\lim_{x\to \infty }{x}^{1\text{/}\ln  (x)}.$

**Solution.** $e$

**Hint.** Let $y={x}^{1\text{/}\ln  (x)}$ and apply the natural logarithm to both sides of the equation.

**Example 4.44.** *Indeterminate Form of Type ${0}^{0}$.* Evaluate $\lim_{x\to {0}^{+}}{x}^{\sin  \;x}.$

**Solution.** Let

$$y={x}^{\sin  \;x}.$$

Therefore,

$$\ln  \;y=\ln  ({x}^{\sin  \;x})=\sin  \;x\;\ln  \;x.$$

We now evaluate $\lim_{x\to {0}^{+}}\sin  \;x\;\ln  \;x.$ Since $\lim_{x\to {0}^{+}}\sin  \;x=0$ and $\lim_{x\to {0}^{+}}\ln  \;x=-\infty ,$ we have the indeterminate form $0\cdot  \infty .$ To apply L’Hôpital’s rule, we need to rewrite $\sin  \;x\;\ln  \;x$ as a fraction. We could write

$$\sin  \;x\;\ln  \;x=\frac{\sin  \;x}{1\text{/}\ln  \;x}$$

or

$$\sin  \;x\;\ln  \;x=\frac{\ln  \;x}{1\text{/}\sin  \;x}=\frac{\ln  \;x}{\csc  \;x}.$$

Let’s consider the first option. In this case, applying L’Hôpital’s rule, we would obtain

$$\lim_{x\to {0}^{+}}\sin  \;x\;\ln  \;x=\lim_{x\to {0}^{+}}\frac{\sin  \;x}{1\text{/}\ln  \;x}=\lim_{x\to {0}^{+}}\frac{\cos  \;x}{-1\text{/}(x{(\ln  \;x)}^{2})}=\lim_{x\to {0}^{+}}(-x{(\ln  \;x)}^{2}\cos  \;x).$$

Unfortunately, we not only have another expression involving the indeterminate form $0\cdot  \infty ,$ but the new limit is even more complicated to evaluate than the one with which we started. Instead, we try the second option. By writing

$$\sin  \;x\;\ln  \;x=\frac{\ln  \;x}{1\text{/}\sin  \;x}=\frac{\ln  \;x}{\csc  \;x},$$

and applying L’Hôpital’s rule, we obtain

$$\lim_{x\to {0}^{+}}\sin  \;x\;\ln  \;x=\lim_{x\to {0}^{+}}\frac{\ln  \;x}{\csc  \;x}=\lim_{x\to {0}^{+}}\frac{1\text{/}x}{-\csc  \;x\;\cot  \;x}=\lim_{x\to {0}^{+}}\frac{-1}{x\;\csc  \;x\;\cot  \;x}.$$

Using the fact that $\csc  \;x=\frac{1}{\sin  \;x}$ and $\cot  \;x=\frac{\cos  \;x}{\sin  \;x},$ we can rewrite the expression on the right-hand side as

$$\lim_{x\to {0}^{+}}\frac{-{\sin  }^{2}x}{x\;\cos  \;x}=\lim_{x\to {0}^{+}}[\frac{\sin  \;x}{x}\cdot  (-\tan  \;x)]=(\lim_{x\to {0}^{+}}\frac{\sin  \;x}{x})\cdot  (\lim_{x\to {0}^{+}}(-\tan  \;x))=1\cdot  0=0.$$

We conclude that $\lim_{x\to {0}^{+}}\ln  \;y=0.$ Therefore, $\ln  (\lim_{x\to {0}^{+}}y)=0$ and we have

$$\lim_{x\to {0}^{+}}y=\lim_{x\to {0}^{+}}{x}^{\sin  \;x}={e}^{0}=1.$$

Hence,

$$\lim_{x\to {0}^{+}}{x}^{\sin  \;x}=1.$$

**Checkpoint 4.43.** Evaluate $\lim_{x\to {0}^{+}}{x}^{x}.$

**Solution.** $1$

**Hint.** Let $y={x}^{x}$ and take the natural logarithm of both sides of the equation.

### Growth Rates of Functions

Suppose the functions $f$ and $g$ both approach infinity as $x\to \infty .$ Although the values of both functions become arbitrarily large as the values of $x$ become sufficiently large, sometimes one function is growing more quickly than the other. For example, $f(x)={x}^{2}$ and $g(x)={x}^{3}$ both approach infinity as $x\to \infty .$ However, as shown in the following table, the values of ${x}^{3}$ are growing much faster than the values of ${x}^{2}.$

|  |  |  |  |  |
|---|---|---|---|---|
| **$x$** | $10$ | $100$ | $1000$ | $10,000$ |
| **$f(x)={x}^{2}$** | $100$ | $10,000$ | $1,000,000$ | $100,000,000$ |
| **$g(x)={x}^{3}$** | $1000$ | $1,000,000$ | $1,000,000,000$ | $1,000,000,000,000$ |

In fact,

$$\lim_{x\to \infty }\frac{{x}^{3}}{{x}^{2}}=\lim_{x\to \infty }x=\infty .\;\text{or, equivalently,}\;\lim_{x\to \infty }\frac{{x}^{2}}{{x}^{3}}=\lim_{x\to \infty }\frac{1}{x}=0.$$

As a result, we say ${x}^{3}$ is growing more rapidly than ${x}^{2}$ as $x\to \infty .$ On the other hand, for $f(x)={x}^{2}$ and $g(x)=3{x}^{2}+4x+1,$ although the values of $g(x)$ are always greater than the values of $f(x)$ for $x>0,$ each value of $g(x)$ is roughly three times the corresponding value of $f(x)$ as $x\to \infty ,$ as shown in the following table. In fact,

$$\lim_{x\to \infty }\frac{{x}^{2}}{3{x}^{2}+4x+1}=\frac{1}{3}.$$

|  |  |  |  |  |
|---|---|---|---|---|
| **$x$** | $10$ | $100$ | $1000$ | $10,000$ |
| **$f(x)={x}^{2}$** | $100$ | $10,000$ | $1,000,000$ | $100,000,000$ |
| **$g(x)=3{x}^{2}+4x+1$** | $341$ | $30,401$ | $3,004,001$ | $300,040,001$ |

In this case, we say that ${x}^{2}$ and $3{x}^{2}+4x+1$ are growing at the same rate as $x\to \infty .$

More generally, suppose $f$ and $g$ are two functions that approach infinity as $x\to \infty .$ We say $g$ grows more rapidly than $f$ as $x\to \infty$ if

$$\lim_{x\to \infty }\frac{g(x)}{f(x)}=\infty ;\;\text{or, equivalently,}\;\lim_{x\to \infty }\frac{f(x)}{g(x)}=0.$$

On the other hand, if there exists a constant $M\ne 0$ such that

$$\lim_{x\to \infty }\frac{f(x)}{g(x)}=M,$$

we say $f$ and $g$ grow at the same rate as $x\to \infty .$

Next we see how to use L’Hôpital’s rule to compare the growth rates of power, exponential, and logarithmic functions.

**Example 4.45.** *Comparing the Growth Rates of $\ln  (x),$ ${x}^{2},$ and ${e}^{x}$.* For each of the following pairs of functions, use L’Hôpital’s rule to evaluate $\lim_{x\to \infty }(\frac{f(x)}{g(x)}).$

1. $f(x)={x}^{2}\;\text{and}\;g(x)={e}^{x}$
2. $f(x)=\ln  (x)\;\text{and}\;g(x)={x}^{2}$

**Solution.** 1. Since $\lim_{x\to \infty }{x}^{2}=\infty$ and $\lim_{x\to \infty }{e}^{x}=\infty ,$ we can use L’Hôpital’s rule to evaluate $\lim_{x\to \infty }[\frac{{x}^{2}}{{e}^{x}}].$ We obtain
  $$\lim_{x\to \infty }\frac{{x}^{2}}{{e}^{x}}=\lim_{x\to \infty }\frac{2x}{{e}^{x}}.$$
  Since $\lim_{x\to \infty }2x=\infty$ and $\lim_{x\to \infty }{e}^{x}=\infty ,$ we can apply L’Hôpital’s rule again. Since
  $$\lim_{x\to \infty }\frac{2x}{{e}^{x}}=\lim_{x\to \infty }\frac{2}{{e}^{x}}=0,$$
  we conclude that
  $$\lim_{x\to \infty }\frac{{x}^{2}}{{e}^{x}}=0.$$
  Therefore, ${e}^{x}$ grows more rapidly than ${x}^{2}$ as $x\to \infty$ (See Figure 4.72 and Section 4.8).
  images/CNX_Calc_Figure_04_08_005.jpg
  |  |  |  |  |  |
  |---|---|---|---|---|
  | **$x$** | $5$ | $10$ | $15$ | $20$ |
  | **${x}^{2}$** | $25$ | $100$ | $225$ | $400$ |
  | **${e}^{x}$** | $148$ | $22,026$ | $3,269,017$ | $485,165,195$ |
2. Since $\lim_{x\to \infty }\ln  \;x=\infty$ and $\lim_{x\to \infty }{x}^{2}=\infty ,$ we can use L’Hôpital’s rule to evaluate $\lim_{x\to \infty }\frac{\ln  \;x}{{x}^{2}}.$ We obtain
  $$\lim_{x\to \infty }\frac{\ln  \;x}{{x}^{2}}=\lim_{x\to \infty }\frac{1\text{/}x}{2x}=\lim_{x\to \infty }\frac{1}{2{x}^{2}}=0.$$
  Thus, ${x}^{2}$ grows more rapidly than $\ln  \;x$ as $x\to \infty$ (see Figure 4.73 and Section 4.8).
  images/CNX_Calc_Figure_04_08_006.jpg
  |  |  |  |  |  |
  |---|---|---|---|---|
  | **$x$** | $10$ | $100$ | $1000$ | $10,000$ |
  | **$\ln  (x)$** | $2.303$ | $4.605$ | $6.908$ | $9.210$ |
  | **${x}^{2}$** | $100$ | $10,000$ | $1,000,000$ | $100,000,000$ |

**Checkpoint 4.44.** Compare the growth rates of ${x}^{100}$ and ${2}^{x}.$

**Solution.** The function ${2}^{x}$ grows faster than ${x}^{100}.$

**Hint.** Apply L’Hôpital’s rule to ${x}^{100}\text{/}{2}^{x}$

Using the same ideas as in Example 4.45a. it is not difficult to show that ${e}^{x}$ grows more rapidly than ${x}^{p}$ for any $p>0.$ In Figure 4.74 and Section 4.8, we compare ${e}^{x}$ with ${x}^{3}$ and ${x}^{4}$ as $x\to \infty .$

![The exponential function ${e}^{x}$ grows faster than ${x}^{p}$ for any $p>0.$ (a) A comparison of ${e}^{x}$ with ${x}^{3}.$ (b) A comparison of ${e}^{x}$ with ${x}^{4}.$](images/CNX_Calc_Figure_04_08_001.jpg)

|  |  |  |  |  |
|---|---|---|---|---|
| **$x$** | $5$ | $10$ | $15$ | $20$ |
| **${x}^{3}$** | $125$ | $1000$ | $3375$ | $8000$ |
| **${x}^{4}$** | $625$ | $10,000$ | $50,625$ | $160,000$ |
| **${e}^{x}$** | $148$ | $22,026$ | $3,269,017$ | $485,165,195$ |

Similarly, it is not difficult to show that ${x}^{p}$ grows more rapidly than $\ln  \;x$ for any $p>0.$ In Figure 4.75 and Section 4.8, we compare $\ln  \;x$ with $\sqrt[3]{x}$ and $\sqrt{x}.$

![The function $y=\ln  (x)$ grows more slowly than ${x}^{p}$ for any $p>0$ as $x\to \infty .$](images/CNX_Calc_Figure_04_08_007.jpg)

|  |  |  |  |  |
|---|---|---|---|---|
| **$x$** | $10$ | $100$ | $1000$ | $10,000$ |
| **$\ln  (x)$** | $2.303$ | $4.605$ | $6.908$ | $9.210$ |
| **$\sqrt[3]{x}$** | $2.154$ | $4.642$ | $10$ | $21.544$ |
| **$\sqrt{x}$** | $3.162$ | $10$ | $31.623$ | $100$ |

### Key Concepts

- L’Hôpital’s rule can be used to evaluate the limit of a quotient when the indeterminate form $\frac{0}{0}$ or $\infty \text{/}\infty$ arises.
- L’Hôpital’s rule can also be applied to other indeterminate forms if they can be rewritten in terms of a limit involving a quotient that has the indeterminate form $\frac{0}{0}$ or $\infty \text{/}\infty .$
- The exponential function ${e}^{x}$ grows faster than any power function ${x}^{p},$ $p>0.$
- The logarithmic function $\ln  \;x$ grows more slowly than any power function ${x}^{p},$ $p>0.$

### Exercises

For the following exercises, evaluate the limit.

**1.** Evaluate the limit $\lim_{x\to \infty }\frac{{e}^{x}}{x}.$

**2.** Evaluate the limit $\lim_{x\to \infty }\frac{{e}^{x}}{{x}^{k}}.$

**Solution.** $\infty$

**3.** Evaluate the limit $\lim_{x\to \infty }\frac{\ln  \;x}{{x}^{k}}.$

**4.** Evaluate the limit $\lim_{x\to a}\frac{x-a}{{x}^{2}-{a}^{2}},\;a\ne 0$.

**Solution.** $\frac{1}{2a}$

**5.** Evaluate the limit $\lim_{x\to a}\frac{x-a}{{x}^{3}-{a}^{3}},\;a\ne 0$.

**6.** Evaluate the limit $\lim_{x\to a}\frac{x-a}{{x}^{n}-{a}^{n}},\;a\ne 0$.

**Solution.** $\frac{1}{n{a}^{n-1}}$

For the following exercises, determine whether you can apply L’Hôpital’s rule directly. Explain why or why not. Then, indicate if there is some way you can alter the limit so you can apply L’Hôpital’s rule.

**7.** $\lim_{x\to {0}^{+}}{x}^{2}\ln  \;x$

**8.** $\lim_{x\to \infty }{x}^{1\text{/}x}$

**Solution.** Cannot apply directly; use logarithms

**9.** $\lim_{x\to 0}{x}^{2\text{/}x}$

**10.** $\lim_{x\to 0}\frac{{x}^{2}}{1\text{/}x}$

**Solution.** Cannot apply directly; rewrite as $\lim_{x\to 0}{x}^{3}$

**11.** $\lim_{x\to \infty }\frac{{e}^{x}}{x}$

For the following exercises, evaluate the limits with either L’Hôpital’s rule or previously learned methods.

**12.** $\lim_{x\to 3}\frac{{x}^{2}-9}{x-3}$

**Solution.** $6$

**13.** $\lim_{x\to 3}\frac{{x}^{2}-9}{x+3}$

**14.** $\lim_{x\to 0}\frac{{(1+x)}^{-2}-1}{x}$

**Solution.** $-2$

**15.** $\lim_{x\to pi\text{/}2}\frac{\cos  \;x}{\frac{pi}{2}-x}$

**16.** $\lim_{x\to pi}\frac{x-pi}{\sin  \;x}$

**Solution.** $-1$

**17.** $\lim_{x\to 1}\frac{x-1}{\sin  \;x}$

**18.** $\lim_{x\to 0}\frac{{(1+x)}^{n}-1}{x}$

**Solution.** $n$

**19.** $\lim_{x\to 0}\frac{{(1+x)}^{n}-1-nx}{{x}^{2}}$

**20.** $\lim_{x\to 0}\frac{\sin  \;x-\tan  \;x}{{x}^{3}}$

**Solution.** $-\frac{1}{2}$

**21.** $\lim_{x\to 0}\frac{\sqrt{1+x}-\sqrt{1-x}}{x}$

**22.** $\lim_{x\to 0}\frac{{e}^{x}-x-1}{{x}^{2}}$

**Solution.** $\frac{1}{2}$

**23.** $\lim_{x\to {0}^{+}}\frac{\tan  \;x}{\sqrt{x}}$

**24.** $\lim_{x\to 1}\frac{x-1}{\ln  \;x}$

**Solution.** $1$

**25.** $\lim_{x\to 0}{(x+1)}^{1\text{/}x}$

**26.** $\lim_{x\to 1}\frac{\sqrt{x}-\sqrt[3]{x}}{x-1}$

**Solution.** $\frac{1}{6}$

**27.** $\lim_{x\to {0}^{+}}{x}^{2x}$

**28.** $\lim_{x\to \infty }x\;\sin  (\frac{1}{x})$

**Solution.** $1$

**29.** $\lim_{x\to 0}\frac{\sin  \;x-x}{{x}^{2}}$

**30.** $\lim_{x\to {0}^{+}}x\;\ln  ({x}^{4})$

**Solution.** $0$

**31.** $\lim_{x\to \infty }(x-{e}^{x})$

**32.** $\lim_{x\to \infty }{x}^{2}{e}^{-x}$

**Solution.** $0$

**33.** $\lim_{x\to 0}\frac{{3}^{x}-{2}^{x}}{x}$

**34.** $\lim_{x\to 0}\frac{1+1\text{/}x}{1-1\text{/}x}$

**Solution.** $-1$

**35.** $\lim_{x\to pi\text{/}4}(1-\tan  \;x)\cot  \;x$

**36.** $\lim_{x\to \infty }x{e}^{1\text{/}x}$

**Solution.** $\infty$

**37.** $\lim_{x\to {0}^{+}}{x}^{1\text{/}\cos  \;x}$

**38.** $\lim_{x\to {0}^{+}}{x}^{1\text{/}x}$

**Solution.** $0$

**39.** $\lim_{x\to {0}^{-}}{(1-\frac{1}{x})}^{x}$

**40.** $\lim_{x\to \infty }{(1-\frac{1}{x})}^{x}$

**Solution.** $\frac{1}{e}$

For the following exercises, use a calculator to graph the function and estimate the value of the limit, then use L’Hôpital’s rule to find the limit directly.

**41.** **[T]** $\lim_{x\to 0}\frac{{e}^{x}-1}{x}$

**42.** **[T]** $\lim_{x\to 0}x\;\sin  (\frac{1}{x})$

**Solution.** $0$

**43.** **[T]** $\lim_{x\to 1}\frac{x-1}{1-\cos  (pix)}$

**44.** **[T]** $\lim_{x\to 1}\frac{{e}^{(x-1)}-1}{x-1}$

**Solution.** $1$

**45.** **[T]** $\lim_{x\to 1}\frac{{(x-1)}^{2}}{\ln  \;x}$

**46.** **[T]** $\lim_{x\to pi}\frac{1+\cos  \;x}{\sin  \;x}$

**Solution.** $0$

**47.** **[T]** $\lim_{x\to 0}(\csc  \;x-\frac{1}{x})$

**48.** **[T]** $\lim_{x\to {0}^{+}}\tan  ({x}^{x})$

**Solution.** $\tan  (1)$

**49.** **[T]** $\lim_{x\to {0}^{+}}\frac{\ln  \;x}{\sin  \;x}$

**50.** **[T]** $\lim_{x\to 0}\frac{{e}^{x}-{e}^{-x}}{x}$

**Solution.** $2$

### Key Terms

- **indeterminate forms** — when evaluating a limit, the forms $\frac{0}{0},$ $\infty \text{/}\infty ,$ $0\cdot  \infty ,$ $\infty -\infty ,$ ${0}^{0},$ ${\infty }^{0},$ and ${1}^{\infty }$ are considered indeterminate because further analysis is required to determine whether the limit exists and, if so, what its value is
- **L’Hôpital’s rule** — if $f$ and $g$ are differentiable functions over an interval $a,$ except possibly at $a,$ and $\lim_{x\to a}f(x)=0=\lim_{x\to a}g(x)$ or $\lim_{x\to a}f(x)$ and $\lim_{x\to a}g(x)$ are infinite, then $\lim_{x\to a}\frac{f(x)}{g(x)}=\lim_{x\to a}\frac{{f}^{\prime }(x)}{{g}^{\prime }(x)},$ assuming the limit on the right exists or is $\infty$ or $-\infty$


## 4.9. Newton’s Method


**Learning Objectives.**

- Describe the steps of Newton’s method.
- Explain what an iterative process means.
- Recognize when Newton’s method does not work.
- Apply iterative processes to various situations.

In many areas of pure and applied mathematics, we are interested in finding solutions to an equation of the form $f(x)=0.$ For most functions, however, it is difficult—if not impossible—to calculate their zeroes explicitly. In this section, we take a look at a technique that provides a very efficient way of approximating the zeroes of functions. This technique makes use of tangent line approximations and is behind the method used often by calculators and computers to find zeroes.

### Describing Newton’s Method

Consider the task of finding the solutions of $f(x)=0.$ If $f$ is the first-degree polynomial $f(x)=ax+b,$ then the solution of $f(x)=0$ is given by the formula $x=-\frac{b}{a}.$ If $f$ is the second-degree polynomial $f(x)=a{x}^{2}+bx+c,$ the solutions of $f(x)=0$ can be found by using the quadratic formula. However, for polynomials of degree $3$ or more, finding roots of $f$ becomes more complicated. Although formulas exist for third- and fourth-degree polynomials, they are quite complicated. Also, if $f$ is a polynomial of degree $5$ or greater, it is known that no such formulas exist. For example, consider the function

$$f(x)={x}^{5}+8{x}^{4}+4{x}^{3}-2x-7.$$

No formula exists that allows us to find the solutions of $f(x)=0.$ Similar difficulties exist for nonpolynomial functions. For example, consider the task of finding solutions of $\tan  (x)-x=0.$ No simple formula exists for the solutions of this equation. In cases such as these, we can use Newton’s method to approximate the roots.

*Newton’s method* makes use of the following idea to approximate the solutions of $f(x)=0.$ By sketching a graph of $f,$ we can estimate a root of $f(x)=0.$ Let’s call this estimate ${x}_{0}.$ We then draw the tangent line to $f$ at ${x}_{0}.$ If ${f}^{\prime }({x}_{0})\ne 0,$ this tangent line intersects the $x$-axis at some point $({x}_{1},0).$ Now let ${x}_{1}$ be the next approximation to the actual root. Typically, ${x}_{1}$ is closer than ${x}_{0}$ to an actual root. Next we draw the tangent line to $f$ at ${x}_{1}.$ If ${f}^{\prime }({x}_{1})\ne 0,$ this tangent line also intersects the $x$-axis, producing another approximation, ${x}_{2}.$ We continue in this way, deriving a list of approximations: ${x}_{0},{x}_{1},{x}_{2}\text{,}\dots .$ Typically, the numbers ${x}_{0},{x}_{1},{x}_{2}\text{,}\dots$ quickly approach an actual root $x*,$ as shown in the following figure.

![The approximations ${x}_{0},{x}_{1},{x}_{2}\text{,}\dots$ approach the actual root $x*.$ The approximations are derived by looking at tangent lines to the graph of $f.$](images/CNX_Calc_Figure_04_09_001.jpg)

Now let’s look at how to calculate the approximations ${x}_{0},{x}_{1},{x}_{2}\text{,}\dots .$ If ${x}_{0}$ is our first approximation, the approximation ${x}_{1}$ is defined by letting $({x}_{1},0)$ be the $x$-intercept of the tangent line to $f$ at ${x}_{0}.$ The equation of this tangent line is given by

$$y=f({x}_{0})+{f}^{\prime }({x}_{0})(x-{x}_{0}).$$

Therefore, ${x}_{1}$ must satisfy

$$f({x}_{0})+{f}^{\prime }({x}_{0})({x}_{1}-{x}_{0})=0.$$

Solving this equation for ${x}_{1},$ we conclude that

$${x}_{1}={x}_{0}-\frac{f({x}_{0})}{f\prime ({x}_{0})}.$$

Similarly, the point $({x}_{2},0)$ is the $x$-intercept of the tangent line to $f$ at ${x}_{1}.$ Therefore, ${x}_{2}$ satisfies the equation

$${x}_{2}={x}_{1}-\frac{f({x}_{1})}{f\prime ({x}_{1})}.$$

In general, for $n>0,{x}_{n}$ satisfies

$${x}_{n}={x}_{n-1}-\frac{f({x}_{n-1})}{f\prime ({x}_{n-1})}.$$

Next we see how to make use of this technique to approximate the root of the polynomial $f(x)={x}^{3}-3x+1.$

**Example 4.46.** *Finding a Root of a Polynomial.* Use Newton’s method to approximate a root of $f(x)={x}^{3}-3x+1$ in the interval $[1,2].$ Let ${x}_{0}=2$ and find ${x}_{1},{x}_{2},{x}_{3},{x}_{4},$ and ${x}_{5}.$

**Solution.** From Figure 4.77, we see that $f$ has one root over the interval $(1,2).$ Therefore ${x}_{0}=2$ seems like a reasonable first approximation. To find the next approximation, we use Section 4.9. Since $f(x)={x}^{3}-3x+1,$ the derivative is ${f}^{\prime }(x)=3{x}^{2}-3.$ Using Section 4.9 with $n=1$ (and a calculator that displays $10$ digits), we obtain

$${x}_{1}={x}_{0}-\frac{f({x}_{0})}{f\prime ({x}_{0})}=2-\frac{f(2)}{f\prime (2)}=2-\frac{3}{9}\approx 1.666666667.$$

To find the next approximation, ${x}_{2},$ we use Section 4.9 with $n=2$ and the value of ${x}_{1}$ stored on the calculator. We find that

$${x}_{2}={x}_{1}-\frac{f({x}_{1})}{f\prime ({x}_{1})}\approx 1.548611111.$$

Continuing in this way, we obtain the following results:

$$\begin{matrix}{x}_{1}\approx 1.666666667\\{x}_{2}\approx 1.548611111\\{x}_{3}\approx 1.532390162\\{x}_{4}\approx 1.532088989\\{x}_{5}\approx 1.532088886\\{x}_{6}\approx 1.532088886.\end{matrix}$$

We note that we obtained the same value for ${x}_{5}$ and ${x}_{6}.$ Therefore, any subsequent application of Newton’s method will most likely give the same value for ${x}_{n}.$

![The function $f(x)={x}^{3}-3x+1$ has one root over the interval $(1,2).$](images/CNX_Calc_Figure_04_09_002.jpg)

**Checkpoint 4.45.** Letting ${x}_{0}=0,$ let’s use Newton’s method to approximate the root of $f(x)={x}^{3}-3x+1$ over the interval $[0,1]$ by calculating ${x}_{1}$ and ${x}_{2}.$

**Solution.** ${x}_{1}\approx 0.33333333,{x}_{2}\approx 0.347222222$

**Hint.** Use Section 4.9.

Newton’s method can also be used to approximate square roots. Here we show how to approximate $\sqrt{2}.$ This method can be modified to approximate the square root of any positive number.

**Example 4.47.** *Finding a Square Root.* Use Newton’s method to approximate $\sqrt{2}$ (Figure 4.78). Let $f(x)={x}^{2}-2,$ let ${x}_{0}=2,$ and calculate ${x}_{1},{x}_{2},{x}_{3},{x}_{4},{x}_{5}.$ (We note that since $f(x)={x}^{2}-2$ has a zero at $\sqrt{2},$ the initial value ${x}_{0}=2$ is a reasonable choice to approximate $\sqrt{2}.)$

**Solution.** For $f(x)={x}^{2}-2,{f}^{\prime }(x)=2x.$ From Section 4.9, we know that

$$\begin{matrix}{x}_{n} & ={x}_{n-1}-\frac{f({x}_{n-1})}{f\prime ({x}_{n-1})}\\ & ={x}_{n-1}-\frac{{x}^{2}{}_{n-1}-2}{2{x}_{n-1}}\\ & =\frac{1}{2}{x}_{n-1}+\frac{1}{{x}_{n-1}}\\ & =\frac{1}{2}({x}_{n-1}+\frac{2}{{x}_{n-1}}).\end{matrix}$$

Therefore,

$$\begin{matrix}\\\\{x}_{1}=\frac{1}{2}({x}_{0}+\frac{2}{{x}_{0}})=\frac{1}{2}(2+\frac{2}{2})=1.5\\{x}_{2}=\frac{1}{2}({x}_{1}+\frac{2}{{x}_{1}})=\frac{1}{2}(1.5+\frac{2}{1.5})\approx 1.416666667.\end{matrix}$$

Continuing in this way, we find that

$$\begin{matrix}{x}_{1}=1.5\\{x}_{2}\approx 1.416666667\\{x}_{3}\approx 1.414215686\\{x}_{4}\approx 1.414213562\\{x}_{5}\approx 1.414213562.\end{matrix}$$

Since we obtained the same value for ${x}_{4}$ and ${x}_{5},$ it is unlikely that the value ${x}_{n}$ will change on any subsequent application of Newton’s method. We conclude that $\sqrt{2}\approx 1.414213562.$

![We can use Newton’s method to find $\sqrt{2}.$](images/CNX_Calc_Figure_04_09_003.jpg)

**Checkpoint 4.46.** Use Newton’s method to approximate $\sqrt{3}$ by letting $f(x)={x}^{2}-3$ and ${x}_{0}=3.$ Find ${x}_{1}$ and ${x}_{2}.$

**Solution.** ${x}_{1}=2,{x}_{2}=1.75$

**Hint.** For $f(x)={x}^{2}-3,$ Section 4.9 reduces to ${x}_{n}=\frac{{x}_{n-1}}{2}+\frac{3}{2{x}_{n-1}}.$

When using Newton’s method, each approximation after the initial guess is defined in terms of the previous approximation by using the same formula. In particular, by defining the function $F(x)=x-[\frac{f(x)}{{f}^{\prime }(x)}],$ we can rewrite Section 4.9 as ${x}_{n}=F({x}_{n-1}).$ This type of process, where each ${x}_{n}$ is defined in terms of ${x}_{n-1}$ by repeating the same function, is an example of an *iterative process*. Shortly, we examine other iterative processes. First, let’s look at the reasons why Newton’s method could fail to find a root.

### Failures of Newton’s Method

Typically, Newton’s method is used to find roots fairly quickly. However, things can go wrong. Some reasons why Newton’s method might fail include the following:

1. At one of the approximations ${x}_{n},$ the derivative ${f}^{\prime }$ is zero at ${x}_{n},$ but $f({x}_{n})\ne 0.$ As a result, the tangent line of $f$ at ${x}_{n}$ does not intersect the $x$-axis. Therefore, we cannot continue the iterative process.
2. The approximations ${x}_{0},{x}_{1},{x}_{2}\text{,}\dots$ may approach a different root. If the function $f$ has more than one root, it is possible that our approximations do not approach the one for which we are looking, but approach a different root (see Figure 4.79). This event most often occurs when we do not choose the approximation ${x}_{0}$ close enough to the desired root.
3. The approximations may fail to approach a root entirely. In Example 4.48, we provide an example of a function and an initial guess ${x}_{0}$ such that the successive approximations never approach a root because the successive approximations continue to alternate back and forth between two values.

![If the initial guess ${x}_{0}$ is too far from the root sought, it may lead to approximations that approach a different root.](images/CNX_Calc_Figure_04_09_004.jpg)

**Example 4.48.** *When Newton’s Method Fails.* Consider the function $f(x)={x}^{3}-2x+2.$ Let ${x}_{0}=0.$ Show that the sequence ${x}_{1},{x}_{2}\text{,}\dots$ fails to approach a root of $f.$

**Solution.** For $f(x)={x}^{3}-2x+2,$ the derivative is ${f}^{\prime }(x)=3{x}^{2}-2.$ Therefore,

$${x}_{1}={x}_{0}-\frac{f({x}_{0})}{{f}^{\prime }({x}_{0})}=0-\frac{f(0)}{{f}^{\prime }(0)}=-\frac{2}{-2}=1.$$

In the next step,

$${x}_{2}={x}_{1}-\frac{f({x}_{1})}{f\prime ({x}_{1})}=1-\frac{f(1)}{{f}^{\prime }(1)}=1-\frac{1}{1}=0.$$

Consequently, the numbers ${x}_{0},{x}_{1},{x}_{2}\text{,}\dots$ continue to bounce back and forth between $0$ and $1$ and never get closer to the root of $f$ which is over the interval $[-2,-1]$ (see Figure 4.80). Fortunately, if we choose an initial approximation ${x}_{0}$ closer to the actual root, we can avoid this situation.

![The approximations continue to alternate between $0\;\text{and}\;1$ and never approach the root of $f.$](images/CNX_Calc_Figure_04_09_005.jpg)

**Checkpoint 4.47.** For $f(x)={x}^{3}-2x+2,$ let ${x}_{0}=-1.5$ and find ${x}_{1}$ and ${x}_{2}.$

**Solution.** ${x}_{1}\approx -1.842105263,{x}_{2}\approx -1.772826920$

**Hint.** Use Section 4.9.

From Example 4.48, we see that Newton’s method does not always work. However, when it does work, the sequence of approximations approaches the root very quickly. Discussions of how quickly the sequence of approximations approach a root found using Newton’s method are included in texts on numerical analysis.

### Other Iterative Processes

As mentioned earlier, Newton’s method is a type of iterative process. We now look at an example of a different type of iterative process.

Consider a function $F$ and an initial number ${x}_{0}.$ Define the subsequent numbers ${x}_{n}$ by the formula ${x}_{n}=F({x}_{n-1}).$ This process is an iterative process that creates a list of numbers ${x}_{0},{x}_{1},{x}_{2}\text{,}\dots ,{x}_{n}\text{,}\dots .$ This list of numbers may approach a finite number $x*$ as $n$ gets larger, or it may not. In Example 4.49, we see an example of a function $F$ and an initial guess ${x}_{0}$ such that the resulting list of numbers approaches a finite value.

**Example 4.49.** *Finding a Limit for an Iterative Process.* Let $F(x)=\frac{1}{2}x+4$ and let ${x}_{0}=0.$ For all $n\ge 1,$ let ${x}_{n}=F({x}_{n-1}).$ Find the values ${x}_{1},{x}_{2},{x}_{3},{x}_{4},{x}_{5}.$ Make a conjecture about what happens to this list of numbers ${x}_{1},{x}_{2},{x}_{3}\dots ,{x}_{n}\text{,}\dots$ as $n\to \infty .$ If the list of numbers ${x}_{1},{x}_{2},{x}_{3}\text{,}\dots$ approaches a finite number $x*,$ then $x*$ satisfies $x*=F(x*),$ and $x*$ is called a fixed point of $F.$

**Solution.** If ${x}_{0}=0,$ then

$$\begin{matrix}\\\\{x}_{1}=\frac{1}{2}(0)+4=4\\{x}_{2}=\frac{1}{2}(4)+4=6\\{x}_{3}=\frac{1}{2}(6)+4=7\\{x}_{4}=\frac{1}{2}(7)+4=7.5\\{x}_{5}=\frac{1}{2}(7.5)+4=7.75\\{x}_{6}=\frac{1}{2}(7.75)+4=7.875\\{x}_{7}=\frac{1}{2}(7.875)+4=7.9375\\{x}_{8}=\frac{1}{2}(7.9375)+4=7.96875\\{x}_{9}=\frac{1}{2}(7.96875)+4=7.984375.\end{matrix}$$

From this list, we conjecture that the values ${x}_{n}$ approach $8.$

Figure 4.81 provides a graphical argument that the values approach $8$ as $n\to \infty .$ Starting at the point $({x}_{0},{x}_{0}),$ we draw a vertical line to the point $({x}_{0},F({x}_{0})).$ The next number in our list is ${x}_{1}=F({x}_{0}).$ We use ${x}_{1}$ to calculate ${x}_{2}.$ Therefore, we draw a horizontal line connecting $({x}_{0},{x}_{1})$ to the point $({x}_{1},{x}_{1})$ on the line $y=x,$ and then draw a vertical line connecting $({x}_{1},{x}_{1})$ to the point $({x}_{1},F({x}_{1})).$ The output $F({x}_{1})$ becomes ${x}_{2}.$ Continuing in this way, we could create an infinite number of line segments. These line segments are trapped between the lines $F(x)=\frac{x}{2}+4$ and $y=x.$ The line segments get closer to the intersection point of these two lines, which occurs when $x=F(x).$ Solving the equation $x=\frac{x}{2}+4,$ we conclude they intersect at $x=8.$ Therefore, our graphical evidence agrees with our numerical evidence that the list of numbers ${x}_{0},{x}_{1},{x}_{2}\text{,}\dots$ approaches $x*=8$ as $n\to \infty .$

![This iterative process approaches the value $x*=8.$](images/CNX_Calc_Figure_04_09_006.jpg)

**Checkpoint 4.48.** Consider the function $F(x)=\frac{1}{3}x+6.$ Let ${x}_{0}=0$ and let ${x}_{n}=F({x}_{n-1})$ for $n\ge 2.$ Find ${x}_{1},{x}_{2},{x}_{3},{x}_{4},{x}_{5}.$ Make a conjecture about what happens to the list of numbers ${x}_{1},{x}_{2},{x}_{3}\text{,}\dots {x}_{n}\text{,}\dots$ as $n\to \infty .$

**Solution.** ${x}_{1}=6,{x}_{2}=8,{x}_{3}=\frac{26}{3},{x}_{4}=\frac{80}{9},{x}_{5}=\frac{242}{27};x*=9$

**Hint.** Consider the point where the lines $y=x$ and $y=F(x)$ intersect.

> **Iterative Processes and Chaos.** Iterative processes can yield some very interesting behavior. In this section, we have seen several examples of iterative processes that converge to a fixed point. We also saw in Example 4.48 that the iterative process bounced back and forth between two values. We call this kind of behavior a $2$-*cycle*. Iterative processes can converge to cycles with various periodicities, such as $2-\text{cycles},\;4-\text{cycles}$ (where the iterative process repeats a sequence of four values), 8-cycles, and so on.
> Some iterative processes yield what mathematicians call *chaos*. In this case, the iterative process jumps from value to value in a seemingly random fashion and never converges or settles into a cycle. Although a complete exploration of chaos is beyond the scope of this text, in this project we look at one of the key properties of a chaotic iterative process: sensitive dependence on initial conditions. This property refers to the concept that small changes in initial conditions can generate drastically different behavior in the iterative process.
> Probably the best-known example of chaos is the Mandelbrot set (see Figure 4.82), named after Benoit Mandelbrot (1924–2010), who investigated its properties and helped popularize the field of chaos theory. The Mandelbrot set is usually generated by computer and shows fascinating details on enlargement, including self-replication of the set. Several colorized versions of the set have been shown in museums and can be found online and in popular books on the subject.
> ![The Mandelbrot set is a well-known example of a set of points generated by the iterative chaotic behavior of a relatively simple function.](images/CNX_Calc_Figure_04_09_007.jpg)
> In this project we use the logistic map
> $$f(x)=rx(1-x),\;\text{where}\;x\in [0,1]\;\text{and}\;r>0$$
> as the function in our iterative process. The logistic map is a deceptively simple function; but, depending on the value of $r,$ the resulting iterative process displays some very interesting behavior. It can lead to fixed points, cycles, and even chaos.
> To visualize the long-term behavior of the iterative process associated with the logistic map, we will use a tool called a *cobweb diagram*. As we did with the iterative process we examined earlier in this section, we first draw a vertical line from the point $({x}_{0},0)$ to the point $({x}_{0},f({x}_{0}))=({x}_{0},{x}_{1}).$ We then draw a horizontal line from that point to the point $({x}_{1},{x}_{1}),$ then draw a vertical line to $({x}_{1},f({x}_{1}))=({x}_{1},{x}_{2}),$ and continue the process until the long-term behavior of the system becomes apparent. Figure 4.83 shows the long-term behavior of the logistic map when $r=3.55$ and ${x}_{0}=0.2.$ (The first $100$ iterations are not plotted.) The long-term behavior of this iterative process is an $8$-cycle.
> ![A cobweb diagram for $f(x)=3.55x(1-x)$ is presented here. The sequence of values results in an $8$-cycle.](images/CNX_Calc_Figure_04_09_008.jpg)
> 1. Let $r=0.5$ and choose ${x}_{0}=0.2.$ Either by hand or by using a computer, calculate the first $10$ values in the sequence. Does the sequence appear to converge? If so, to what value? Does it result in a cycle? If so, what kind of cycle (for example, $2-\text{cycle},\;4-\text{cycle}.)?$
> 2. What happens when $r=2?$
> 3. For $r=3.2$ and $r=3.5,$ calculate the first $100$ sequence values. Generate a cobweb diagram for each iterative process. (Several free applets are available online that generate cobweb diagrams for the logistic map.) What is the long-term behavior in each of these cases?
> 4. Now let $r=4.$ Calculate the first $100$ sequence values and generate a cobweb diagram. What is the long-term behavior in this case?
> 5. Repeat the process for $r=4,$ but let ${x}_{0}=0.201.$ How does this behavior compare with the behavior for ${x}_{0}=0.2?$

### Key Concepts

- Newton’s method approximates roots of $f(x)=0$ by starting with an initial approximation ${x}_{0},$ then uses tangent lines to the graph of $f$ to create a sequence of approximations ${x}_{1},{x}_{2},{x}_{3}\text{,}\dots .$
- Typically, Newton’s method is an efficient method for finding a particular root. In certain cases, Newton’s method fails to work because the list of numbers ${x}_{0},{x}_{1},{x}_{2}\text{,}\dots$ does not approach a finite value or it approaches a value other than the root sought.
- Any process in which a list of numbers ${x}_{0},{x}_{1},{x}_{2}\text{,}\dots$ is generated by defining an initial number ${x}_{0}$ and defining the subsequent numbers by the equation ${x}_{n}=F({x}_{n-1})$ for some function $F$ is an iterative process. Newton’s method is an example of an iterative process, where the function $F(x)=x-[\frac{f(x)}{{f}^{\prime }(x)}]$ for a given function $f.$

### Exercises

For the following exercises, write Newton’s formula as ${x}_{n+1}=F({x}_{n})$ for solving $f(x)=0.$

**1.** $f(x)={x}^{2}+1$

**2.** $f(x)={x}^{3}+2x+1$

**Solution.** $F({x}_{n})={x}_{n}-\frac{{x}_{n}{}^{3}+2{x}_{n}+1}{3{x}_{n}{}^{2}+2}$

**3.** $f(x)=\sin  \;x$

**4.** $f(x)={e}^{x}$

**Solution.** $F({x}_{n})={x}_{n}-\frac{{e}^{{x}_{n}}}{{e}^{{x}_{n}}}$

**5.** $f(x)={x}^{3}+3x{e}^{x}$

For the following exercises, solve $f(x)=0$ using the iteration ${x}_{n+1}={x}_{n}-cf({x}_{n}),$ which differs slightly from Newton’s method. Find a $c$ that works and a $c$ that fails to converge, with the exception of $c=0.$

**6.** $f(x)={x}^{2}-4,$ with ${x}_{0}=0$

**Solution.** $|c|>0.5$ fails, $|c|\le 0.5$ works

**7.** $f(x)={x}^{2}-4x+3,$ with ${x}_{0}=2$

**8.** What is the value of $\text{“}c\text{”}$ for Newton’s method?

**Solution.** $c=\frac{1}{{f}^{\prime }({x}_{n})}$

For the following exercises, start at

a. ${x}_{0}=0.6$ and

b. ${x}_{0}=2.$

Compute ${x}_{1}$ and ${x}_{2}$ using the specified iterative method.

**9.** ${x}_{n+1}={x}_{n}{}^{2}-\frac{1}{2}$

**10.** ${x}_{n+1}=2{x}_{n}(1-{x}_{n})$

**Solution.** a. ${x}_{1}=\frac{12}{25},{x}_{2}=\frac{312}{625};$ b. ${x}_{1}=-4,{x}_{2}=-40$

**11.** ${x}_{n+1}=\sqrt{{x}_{n}}$

**12.** ${x}_{n+1}=\frac{1}{\sqrt{{x}_{n}}}$

**Solution.** a. ${x}_{1}=1.291,{x}_{2}=0.8801;$ b. ${x}_{1}=0.7071,{x}_{2}=1.189$

**13.** ${x}_{n+1}=3{x}_{n}(1-{x}_{n})$

**14.** ${x}_{n+1}={x}_{n}{}^{2}+{x}_{n}-2$

**Solution.** a. ${x}_{1}=-\frac{26}{25},{x}_{2}=-\frac{1224}{625};$ b. ${x}_{1}=4,{x}_{2}=18$

**15.** ${x}_{n+1}=\frac{1}{2}{x}_{n}-1$

**16.** ${x}_{n+1}=|{x}_{n}|$

**Solution.** a. ${x}_{1}=\frac{6}{10},{x}_{2}=\frac{6}{10};$ b. ${x}_{1}=2,{x}_{2}=2$

For the following exercises, solve to four decimal places using Newton’s method and a computer or calculator. Choose any initial guess ${x}_{0}$ that is not the exact root.

**17.** ${x}^{2}-10=0$

**18.** ${x}^{4}-100=0$

**Solution.** $3.1623\;\text{or}\;-3.1623$

**19.** ${x}^{2}-x=0$

**20.** ${x}^{3}-x=0$

**Solution.** $0,-1\;\text{or}\;1$

**21.** $x+5\;\cos  (x)=0$

**22.** $x+\tan  (x)=0,$ choose ${x}_{0}\in (-\frac{pi}{2},\frac{pi}{2})$

**Solution.** $0$

**23.** $\frac{1}{1-x}=2$

**24.** $1+x+{x}^{2}+{x}^{3}+{x}^{4}=2$

**Solution.** $0.5188\;\text{or}\;-1.2906$

**25.** ${x}^{3}+{(x+1)}^{3}={10}^{3}$

**26.** $x={\sin  }^{2}(x)$

**Solution.** $0$

For the following exercises, use Newton’s method to find the fixed points of the function where $f(x)=x;$ round to three decimals.

**27.** $\sin  \;x$

**28.** $\tan  (x)$ on $x=(\frac{pi}{2},\frac{3pi}{2})$

**Solution.** $4.493$

**29.** ${e}^{x}-2$

**30.** $\ln  (x)+2$

**Solution.** $0.159,3.146$

Newton’s method can be used to find maxima and minima of functions in addition to the roots. In this case apply Newton’s method to the derivative function ${f}^{\prime }(x)$ to find its roots, instead of the original function. For the following exercises, consider the formulation of the method.

**31.** To find candidates for maxima and minima, we need to find the critical points ${f}^{\prime }(x)=0.$ Show that to solve for the critical points of a function $f(x),$ Newton’s method is given by ${x}_{n+1}={x}_{n}-\frac{{f}^{\prime }({x}_{n})}{{f}^{\prime\prime }({x}_{n})}.$

**32.** What additional restrictions are necessary on the function $f?$

**Solution.** We need $f$ to be twice continuously differentiable.

For the following exercises, use Newton’s method to find the location of the local minima and/or maxima of the following functions; round to three decimals.

**33.** Minimum of $f(x)={x}^{2}+2x+4$

**34.** Minimum of $f(x)=3{x}^{3}+2{x}^{2}-16$

**Solution.** $x=0$

**35.** Minimum of $f(x)={x}^{2}{e}^{x}$

**36.** Maximum of $f(x)=x+\frac{1}{x}$

**Solution.** $x=-1$

**37.** Maximum of $f(x)={x}^{3}+10{x}^{2}+15x-2$

**38.** Maximum of $f(x)=\frac{\sqrt{x}-\sqrt[3]{x}}{x}$

**Solution.** $x=5.619$

**39.** Minimum of $f(x)={x}^{2}\sin  \;x,$ closest non-zero minimum to $x=0$

**40.** Minimum of $f(x)={x}^{4}+{x}^{3}+3{x}^{2}+12x+6$

**Solution.** $x=-1.326$

For the following exercises, use the specified method to solve the equation. If it does not work, explain why it does not work.

**41.** Newton’s method, ${x}^{2}+2=0$

**42.** Newton’s method, $0={e}^{x}$

**Solution.** There is no solution to the equation.

**43.** Newton’s method, $0=1+{x}^{2}$ starting at ${x}_{0}=0$

**44.** Solving ${x}_{n+1}=-{x}_{n}{}^{3}$ starting at ${x}_{0}=-1$

**Solution.** It enters a cycle.

For the following exercises, use the secant method, an alternative iterative method to Newton’s method. The formula is given by

$${x}_{n}={x}_{n-1}-f({x}_{n-1})\frac{{x}_{n-1}-{x}_{n-2}}{f({x}_{n-1})-f({x}_{n-2})}.$$

**45.** Find a root to $0={x}^{2}-x-3$ accurate to three decimal places.

**46.** Find a root to $0=\sin  \;x+3x$ accurate to four decimal places.

**Solution.** $0$

**47.** Find a root to $0={e}^{x}-2$ accurate to four decimal places.

**48.** Find a root to $\ln  (x+2)=\frac{1}{2}$ accurate to four decimal places.

**Solution.** $-0.3513$

**49.** Why would you use the secant method over Newton’s method? What are the necessary restrictions on $f?$

For the following exercises, use both Newton’s method and the secant method to calculate a root for the following equations. Use a calculator or computer to calculate how many iterations of each are needed to reach within three decimal places of the exact answer. For the secant method, use the first guess from Newton’s method.

**50.** $f(x)={x}^{2}+2x+1,{x}_{0}=1$

**Solution.** Newton: $11$ iterations, secant: $16$ iterations

**51.** $f(x)={x}^{2},{x}_{0}=1$

**52.** $f(x)=\sin  \;x,{x}_{0}=1$

**Solution.** Newton: three iterations, secant: six iterations

**53.** $f(x)={e}^{x}-1,{x}_{0}=2$

**54.** $f(x)={x}^{3}+2x+4,{x}_{0}=0$

**Solution.** Newton: five iterations, secant: eight iterations

In the following exercises, consider Kepler’s equation regarding planetary orbits, $M=E-epsilon\;\sin  (E),$ where $M$ is the mean anomaly, $E$ is eccentric anomaly, and $epsilon$ measures eccentricity.

**55.** Use Newton’s method to solve for the eccentric anomaly $E$ when the mean anomaly $M=\frac{pi}{3}$ and the eccentricity of the orbit $epsilon=0.25;$ round to three decimals.

**56.** Use Newton’s method to solve for the eccentric anomaly $E$ when the mean anomaly $M=\frac{3pi}{2}$ and the eccentricity of the orbit $epsilon=0.8;$ round to three decimals.

**Solution.** $E=4.071$

The following two exercises consider a bank investment. The initial investment is `$`$10,000.$ After $25$ years, the investment has tripled to `$`$30,000.$

**57.** Use Newton’s method to determine the interest rate if the interest was compounded annually.

**58.** Use Newton’s method to determine the interest rate if the interest was compounded continuously.

**Solution.** $4.394\%$

**59.** The total cost for printing $x$ books can be given by the equation $C(x)=1000+12x+(\frac{1}{2}){x}^{2\text{/}3}.$ Use Newton’s method to find the break-even point if the printer sells each book for `$`$20.$

### Key Terms

- **iterative process** — process in which a list of numbers ${x}_{0},{x}_{1},{x}_{2},{x}_{3}\dots$ is generated by starting with a number ${x}_{0}$ and defining ${x}_{n}=F({x}_{n-1})$ for $n\ge 1$
- **Newton’s method** — method for approximating roots of $f(x)=0;$ using an initial guess ${x}_{0};$ each subsequent approximation is defined by the equation ${x}_{n}={x}_{n-1}-\frac{f({x}_{n-1})}{f\prime ({x}_{n-1})}$


## 4.10. Antiderivatives


**Learning Objectives.**

- Find the general antiderivative of a given function.
- Explain the terms and notation used for an indefinite integral.
- State the power rule for integrals.
- Use antidifferentiation to solve simple initial-value problems.

At this point, we have seen how to calculate derivatives of many functions and have been introduced to a variety of their applications. We now ask a question that turns this process around: Given a function $f,$ how do we find a function with the derivative $f$ and why would we be interested in such a function?

We answer the first part of this question by defining antiderivatives. The antiderivative of a function $f$ is a function with a derivative $f.$ Why are we interested in antiderivatives? The need for antiderivatives arises in many situations, and we look at various examples throughout the remainder of the text. Here we examine one specific example that involves rectilinear motion. In our examination in Derivatives of rectilinear motion, we showed that given a position function $s(t)$ of an object, then its velocity function $v(t)$ is the derivative of $s(t)$—that is, $v(t)={s}^{\prime }(t).$ Furthermore, the acceleration $a(t)$ is the derivative of the velocity $v(t)$—that is, $a(t)={v}^{\prime }(t)={s}^{\prime\prime }(t).$ Now suppose we are given an acceleration function $a,$ but not the velocity function $v$ or the position function $s.$ Since $a(t)={v}^{\prime }(t),$ determining the velocity function requires us to find an antiderivative of the acceleration function. Then, since $v(t)={s}^{\prime }(t),$ determining the position function requires us to find an antiderivative of the velocity function. Rectilinear motion is just one case in which the need for antiderivatives arises. We will see many more examples throughout the remainder of the text. For now, let’s look at the terminology and notation for antiderivatives, and determine the antiderivatives for several types of functions. We examine various techniques for finding antiderivatives of more complicated functions later in the text (Introduction to Techniques of Integration).

### The Reverse of Differentiation

At this point, we know how to find derivatives of various functions. We now ask the opposite question. Given a function $f,$ how can we find a function with derivative $f?$ If we can find a function $F$ with derivative $f,$ we call $F$ an antiderivative of $f.$

> **Definition.** A function $F$ is an *antiderivative* of the function $f$ if
> $${F}^{\prime }(x)=f(x)$$
> for all $x$ in the domain of $f.$

Consider the function $f(x)=2x.$ Knowing the power rule of differentiation, we conclude that $F(x)={x}^{2}$ is an antiderivative of $f$ since ${F}^{\prime }(x)=2x.$ Are there any other antiderivatives of $f?$ Yes; since the derivative of any constant $C$ is zero, ${x}^{2}+C$ is also an antiderivative of $2x.$ Therefore, ${x}^{2}+5$ and ${x}^{2}-\sqrt{2}$ are also antiderivatives. Are there any others that are not of the form ${x}^{2}+C$ for some constant $C?$ The answer is no. From Corollary $2$ of the Mean Value Theorem, we know that if $F$ and $G$ are differentiable functions such that ${F}^{\prime }(x)={G}^{\prime }(x),$ then $F(x)-G(x)=C$ for some constant $C.$ This fact leads to the following important theorem.

> **General Form of an Antiderivative.** Let $F$ be an antiderivative of $f$ over an interval $I.$ Then,
> 1. for each constant $C,$ the function $F(x)+C$ is also an antiderivative of $f$ over $I;$
> 2. if $G$ is an antiderivative of $f$ over $I,$ there is a constant $C$ for which $G(x)=F(x)+C$ over $I.$
> In other words, the most general form of the antiderivative of $f$ over $I$ is $F(x)+C.$

We use this fact and our knowledge of derivatives to find all the antiderivatives for several functions.

**Example 4.50.** *Finding Antiderivatives.* For each of the following functions, find all antiderivatives.

1. $f(x)=3{x}^{2}$
2. $f(x)=\frac{1}{x}$
3. $f(x)=\cos  \;x$
4. $f(x)={e}^{x}$

**Solution.** 1. Because
  $$\frac{d}{dx}({x}^{3})=3{x}^{2}$$
  then $F(x)={x}^{3}$ is an antiderivative of $3{x}^{2}.$ Therefore, every antiderivative of $3{x}^{2}$ is of the form ${x}^{3}+C$ for some constant $C,$ and every function of the form ${x}^{3}+C$ is an antiderivative of $3{x}^{2}.$
2. Let $f(x)=\ln  |x|.$ For $x>0,f(x)=\ln  (x)$ and
  $$\frac{d}{dx}(\ln  \;x)=\frac{1}{x}.$$
  For $x<0,f(x)=\ln  (-x)$ and
  $$\frac{d}{dx}(\ln  (-x))=-\frac{1}{-x}=\frac{1}{x}.$$
  Therefore,
  $$\frac{d}{dx}(\ln  |x|)=\frac{1}{x}.$$
  Thus, $F(x)=\ln  |x|$ is an antiderivative of $\frac{1}{x}.$ Therefore, every antiderivative of $\frac{1}{x}$ is of the form $\ln  |x|+C$ for some constant $C$ and every function of the form $\ln  |x|+C$ is an antiderivative of $\frac{1}{x}.$
3. We have
  $$\frac{d}{dx}(\sin  \;x)=\cos  \;x,$$
  so $F(x)=\sin  \;x$ is an antiderivative of $\cos  \;x.$ Therefore, every antiderivative of $\cos  \;x$ is of the form $\sin  \;x+C$ for some constant $C$ and every function of the form $\sin  \;x+C$ is an antiderivative of $\cos  \;x.$
4. Since
  $$\frac{d}{dx}({e}^{x})={e}^{x},$$
  then $F(x)={e}^{x}$ is an antiderivative of ${e}^{x}.$ Therefore, every antiderivative of ${e}^{x}$ is of the form ${e}^{x}+C$ for some constant $C$ and every function of the form ${e}^{x}+C$ is an antiderivative of ${e}^{x}.$

**Checkpoint 4.49.** Find all antiderivatives of $f(x)=\sin  \;x.$

**Solution.** $-\cos  \;x+C$

**Hint.** What function has a derivative of $\sin  \;x?$

### Indefinite Integrals

We now look at the formal notation used to represent antiderivatives and examine some of their properties. These properties allow us to find antiderivatives of more complicated functions. Given a function $f,$ we use the notation ${f}^{\prime }(x)$ or $\frac{df}{dx}$ to denote the derivative of $f.$ Here we introduce notation for antiderivatives. If $F$ is an antiderivative of $f,$ we say that $F(x)+C$ is the most general antiderivative of $f$ and write

$$\int f(x)dx=F(x)+C.$$

The symbol $\int$ is called an *integral sign*, and $\int f(x)dx$ is called the indefinite integral of $f.$

> **Definition.** Given a function $f,$ the *indefinite integral* of $f,$ denoted
> $$\int f(x)dx,$$
> is the most general antiderivative of $f.$ If $F$ is an antiderivative of $f,$ then
> $$\int f(x)dx=F(x)+C.$$
> The expression $f(x)$ is called the *integrand* and the variable $x$ is the *variable of integration*.

Given the terminology introduced in this definition, the act of finding the antiderivatives of a function $f$ is usually referred to as *integrating* $f.$

For a function $f$ and an antiderivative $F,$ the functions $F(x)+C,$ where $C$ is any real number, is often referred to as *the family of antiderivatives of* $f.$ For example, since ${x}^{2}$ is an antiderivative of $2x$ and any antiderivative of $2x$ is of the form ${x}^{2}+C,$ we write

$$\int 2x\;dx={x}^{2}+C.$$

The collection of all functions of the form ${x}^{2}+C,$ where $C$ is any real number, is known as the *family of antiderivatives of* $2x.$ Figure 4.84 shows a graph of this family of antiderivatives.

![The family of antiderivatives of $2x$ consists of all functions of the form ${x}^{2}+C,$ where $C$ is any real number.](images/CNX_Calc_Figure_04_10_001.jpg)

For some functions, evaluating indefinite integrals follows directly from properties of derivatives. For example, for $n\ne -1,$

$$\int {x}^{n}dx=\frac{{x}^{n+1}}{n+1}+C,$$

which comes directly from

$$\frac{d}{dx}(\frac{{x}^{n+1}}{n+1})=(n+1)\frac{{x}^{n}}{n+1}={x}^{n}.$$

This fact is known as *the power rule for integrals*.

> **Power Rule for Integrals.** For $n\ne -1,$
> $$\int {x}^{n}dx=\frac{{x}^{n+1}}{n+1}+C.$$

Evaluating indefinite integrals for some other functions is also a straightforward calculation. The following table lists the indefinite integrals for several common functions. A more complete list appears in Appendix A.

|  |  |
|---|---|
| $\frac{d}{dx}(k)=0$ | $\int kdx=\int k{x}^{0}dx=kx+C$ |
| $\frac{d}{dx}({x}^{n})=n{x}^{n-1}$ | $\int {x}^{n}dx=\frac{{x}^{n+1}}{n+1}+C$ $n\ne -1$ |
| $\frac{d}{dx}(\ln  \|x\|)=\frac{1}{x}$ | $\int \frac{1}{x}dx=\ln  \|x\|+C$ |
| $\frac{d}{dx}({e}^{x})={e}^{x}$ | $\int {e}^{x}dx={e}^{x}+C$ |
| $\frac{d}{dx}(\sin  \;x)=\cos  \;x$ | $\int \cos  \;x\;dx=\sin  \;x+C$ |
| $\frac{d}{dx}(\cos  \;x)=-\sin  \;x$ | $\int \sin  \;x\;dx=-\cos  \;x+C$ |
| $\frac{d}{dx}(\tan  \;x)={\sec  }^{2}x$ | $\int {\sec  }^{2}x\;dx=\tan  \;x+C$ |
| $\frac{d}{dx}(\csc  \;x)=-\csc  \;x\;\cot  \;x$ | $\int \csc  \;x\;\cot  \;x\;dx=-\csc  \;x+C$ |
| $\frac{d}{dx}(\sec  \;x)=\sec  \;x\;\tan  \;x$ | $\int \sec  \;x\;\tan  \;x\;dx=\sec  \;x+C$ |
| $\frac{d}{dx}(\cot  \;x)=-{\csc  }^{2}x$ | $\int {\csc  }^{2}x\;dx=-\cot  \;x+C$ |
| $\frac{d}{dx}({\sin  }^{-1}x)=\frac{1}{\sqrt{1-{x}^{2}}}$ | $\int \frac{1}{\sqrt{1-{x}^{2}}}dx={\sin  }^{-1}x+C$ |
| $\frac{d}{dx}({\tan  }^{-1}x)=\frac{1}{1+{x}^{2}}$ | $\int \frac{1}{1+{x}^{2}}dx={\tan  }^{-1}x+C$ |
| $\frac{d}{dx}({\sec  }^{-1}x)=\frac{1}{x\sqrt{{x}^{2}-1}}$ | $\int \frac{1}{x\sqrt{{x}^{2}-1}}dx={\sec  }^{-1}x+C$ |

From the definition of indefinite integral of $f,$ we know

$$\int f(x)dx=F(x)+C$$

if and only if $F$ is an antiderivative of $f.$ Therefore, when claiming that

$$\int f(x)dx=F(x)+C$$

it is important to check whether this statement is correct by verifying that ${F}^{\prime }(x)=f(x).$

**Example 4.51.** *Verifying an Indefinite Integral.* Each of the following statements is of the form $\int f(x)dx=F(x)+C.$ Verify that each statement is correct by showing that ${F}^{\prime }(x)=f(x).$

1. $\int (x+{e}^{x})dx=\frac{{x}^{2}}{2}+{e}^{x}+C$
2. $\int x{e}^{x}dx=x{e}^{x}-{e}^{x}+C$

**Solution.** 1. Since
  $$\frac{d}{dx}(\frac{{x}^{2}}{2}+{e}^{x}+C)=x+{e}^{x},$$
  the statement
  $$\int (x+{e}^{x})dx=\frac{{x}^{2}}{2}+{e}^{x}+C$$
  is correct. 
  Note that we are verifying an indefinite integral for a sum. Furthermore, $\frac{{x}^{2}}{2}$ and ${e}^{x}$ are antiderivatives of $x$ and ${e}^{x},$ respectively, and the sum of the antiderivatives is an antiderivative of the sum. We discuss this fact again later in this section.
2. Using the product rule, we see that
  $$\frac{d}{dx}(x{e}^{x}-{e}^{x}+C)={e}^{x}+x{e}^{x}-{e}^{x}=x{e}^{x}.$$
  Therefore, the statement
  $$\int x{e}^{x}dx=x{e}^{x}-{e}^{x}+C$$
  is correct. 
  Note that we are verifying an indefinite integral for a product. The antiderivative $x{e}^{x}-{e}^{x}$ is not a product of the antiderivatives. Furthermore, the product of antiderivatives, ${x}^{2}{e}^{x}\text{/}2$ is not an antiderivative of $x{e}^{x}$ since
  $$\frac{d}{dx}(\frac{{x}^{2}{e}^{x}}{2})=x{e}^{x}+\frac{{x}^{2}{e}^{x}}{2}\ne x{e}^{x}.$$
  In general, the product of antiderivatives is not an antiderivative of a product.

**Checkpoint 4.50.** Verify that $\int x\;\cos  \;x\;dx=x\;\sin  \;x+\cos  \;x+C.$

**Solution.** $\frac{d}{dx}(x\;\sin  \;x+\cos  \;x+C)=\sin  \;x+x\;\cos  \;x-\sin  \;x=x\;\cos  \;x$

**Hint.** Calculate $\frac{d}{dx}(x\;\sin  \;x+\cos  \;x+C).$

In Section 4.10, we listed the indefinite integrals for many elementary functions. Let’s now turn our attention to evaluating indefinite integrals for more complicated functions. For example, consider finding an antiderivative of a sum $f+g.$ In Example 4.51a. we showed that an antiderivative of the sum $x+{e}^{x}$ is given by the sum $(\frac{{x}^{2}}{2})+{e}^{x}$—that is, an antiderivative of a sum is given by a sum of antiderivatives. This result was not specific to this example. In general, if $F$ and $G$ are antiderivatives of any functions $f$ and $g,$ respectively, then

$$\frac{d}{dx}(F(x)+G(x))={F}^{\prime }(x)+{G}^{\prime }(x)=f(x)+g(x).$$

Therefore, $F(x)+G(x)$ is an antiderivative of $f(x)+g(x)$ and we have

$$\int (f(x)+g(x))dx=F(x)+G(x)+C.$$

Similarly,

$$\int (f(x)-g(x))dx=F(x)-G(x)+C.$$

In addition, consider the task of finding an antiderivative of $kf(x),$ where $k$ is any real number. Since

$$\frac{d}{dx}(kf(x))=k\frac{d}{dx}F(x)=k{f}^{\prime }(x)$$

for any real number $k,$ we conclude that

$$\int kf(x)dx=kF(x)+C.$$

These properties are summarized next.

> **Properties of Indefinite Integrals.** Let $F$ and $G$ be antiderivatives of $f$ and $g,$ respectively, and let $k$ be any real number.
> Sums and Differences
> $$\int (f(x)\pm g(x))dx=F(x)\pm G(x)+C$$
> Constant Multiples
> $$\int kf(x)dx=kF(x)+C$$

From this theorem, we can evaluate any integral involving a sum, difference, or constant multiple of functions with antiderivatives that are known. Evaluating integrals involving products, quotients, or compositions is more complicated (see Example 4.51b. for an example involving an antiderivative of a product.) We look at and address integrals involving these more complicated functions in Introduction to Integration. In the next example, we examine how to use this theorem to calculate the indefinite integrals of several functions.

**Example 4.52.** *Evaluating Indefinite Integrals.* Evaluate each of the following indefinite integrals:

1. $\int (5{x}^{3}-7{x}^{2}+3x+4)dx$
2. $\int \frac{{x}^{2}+4\sqrt[3]{x}}{x}dx$
3. $\int \frac{4}{1+{x}^{2}}dx$
4. $\int \tan  \;x\;\cos  \;x\;dx$

**Solution.** 1. Using Section 4.10, we can integrate each of the four terms in the integrand separately. We obtain
  $$\int (5{x}^{3}-7{x}^{2}+3x+4)dx=\int 5{x}^{3}dx-\int 7{x}^{2}dx+\int 3x\;dx+\int 4dx.$$
  From the second part of Section 4.10, each coefficient can be written in front of the integral sign, which gives
  $$\int 5{x}^{3}dx-\int 7{x}^{2}dx+\int 3x\;dx+\int 4dx=5\int {x}^{3}dx-7\int {x}^{2}dx+3\int x\;dx+4\int 1dx.$$
  Using the power rule for integrals, we conclude that
  $$\int (5{x}^{3}-7{x}^{2}+3x+4)dx=\frac{5}{4}{x}^{4}-\frac{7}{3}{x}^{3}+\frac{3}{2}{x}^{2}+4x+C.$$
2. Rewrite the integrand as
  $$\frac{{x}^{2}+4\sqrt[3]{x}}{x}=\frac{{x}^{2}}{x}+\frac{4\sqrt[3]{x}}{x}.$$
  Then, to evaluate the integral, integrate each of these terms separately. Using the power rule, we have
  $$\begin{matrix}\int (x+\frac{4}{{x}^{2\text{/}3}})dx & =\int x\;dx+4\int {x}^{-2\text{/}3}dx\\ & =\frac{1}{2}{x}^{2}+4\frac{1}{(\frac{-2}{3})+1}{x}^{(-2\text{/}3)+1}+C\\ & =\frac{1}{2}{x}^{2}+12{x}^{1\text{/}3}+C.\end{matrix}$$
3. Using Section 4.10, write the integral as
  $$4\int \frac{1}{1+{x}^{2}}dx.$$
  Then, use the fact that ${\tan  }^{-1}(x)$ is an antiderivative of $\frac{1}{(1+{x}^{2})}$ to conclude that
  $$\int \frac{4}{1+{x}^{2}}dx=4\;{\tan  }^{-1}(x)+C.$$
4. Rewrite the integrand as
  $$\tan  \;x\;\cos  \;x=\frac{\sin  \;x}{\cos  \;x}\;\cos  \;x=\sin  \;x.$$
  Therefore,
  $$\int \tan  \;x\;\cos  \;x=\int \sin  \;x=-\cos  \;x+C.$$

**Checkpoint 4.51.** Evaluate $\int (4{x}^{3}-5{x}^{2}+x-7)dx.$

**Solution.** ${x}^{4}-\frac{5}{3}{x}^{3}+\frac{1}{2}{x}^{2}-7x+C$

**Hint.** Integrate each term in the integrand separately, making use of the power rule.

### Initial-Value Problems

We look at techniques for integrating a large variety of functions involving products, quotients, and compositions later in the text. Here we turn to one common use for antiderivatives that arises often in many applications: solving differential equations.

A *differential equation* is an equation that relates an unknown function and one or more of its derivatives. The equation

$$\frac{dy}{dx}=f(x)$$

is a simple example of a differential equation. Solving this equation means finding a function $y$ with a derivative $f.$ Therefore, the solutions of Section 4.10 are the antiderivatives of $f.$ If $F$ is one antiderivative of $f,$ every function of the form $y=F(x)+C$ is a solution of that differential equation. For example, the solutions of

$$\frac{dy}{dx}=6{x}^{2}$$

are given by

$$y=\int 6{x}^{2}dx=2{x}^{3}+C.$$

Sometimes we are interested in determining whether a particular solution curve passes through a certain point $({x}_{0},{y}_{0})$—that is, $y({x}_{0})={y}_{0}.$ The problem of finding a function $y$ that satisfies a differential equation

$$\frac{dy}{dx}=f(x)$$

with the additional condition

$$y({x}_{0})={y}_{0}$$

is an example of an *initial-value problem*. The condition $y({x}_{0})={y}_{0}$ is known as an *initial condition*. For example, looking for a function $y$ that satisfies the differential equation

$$\frac{dy}{dx}=6{x}^{2}$$

and the initial condition

$$y(1)=5$$

is an example of an initial-value problem. Since the solutions of the differential equation are $y=2{x}^{3}+C,$ to find a function $y$ that also satisfies the initial condition, we need to find $C$ such that $y(1)=2{(1)}^{3}+C=5.$ From this equation, we see that $C=3,$ and we conclude that $y=2{x}^{3}+3$ is the solution of this initial-value problem as shown in the following graph.

![Some of the solution curves of the differential equation $\frac{dy}{dx}=6{x}^{2}$ are displayed. The function $y=2{x}^{3}+3$ satisfies the differential equation and the initial condition $y(1)=5.$](images/CNX_Calc_Figure_04_10_002.jpg)

**Example 4.53.** *Solving an Initial-Value Problem.* Solve the initial-value problem

$$\frac{dy}{dx}=\sin  \;x,y(0)=5.$$

**Solution.** First we need to solve the differential equation. If $\frac{dy}{dx}=\sin  \;x,$ then

$$y=\int \sin  (x)dx=-\cos  \;x+C.$$

Next we need to look for a solution $y$ that satisfies the initial condition. The initial condition $y(0)=5$ means we need a constant $C$ such that $-\cos  \;x+C=5.$ Therefore,

$$C=5+\cos  (0)=6.$$

The solution of the initial-value problem is $y=-\cos  \;x+6.$

**Checkpoint 4.52.** Solve the initial value problem $\frac{dy}{dx}=3{x}^{-2},y(1)=2.$

**Solution.** $y=-\frac{3}{x}+5$

**Hint.** Find all antiderivatives of $f(x)=3{x}^{-2}.$

Initial-value problems arise in many applications. Next we consider a problem in which a driver applies the brakes in a car. We are interested in how long it takes for the car to stop. Recall that the velocity function $v(t)$ is the derivative of a position function $s(t),$ and the acceleration $a(t)$ is the derivative of the velocity function. In earlier examples in the text, we could calculate the velocity from the position and then compute the acceleration from the velocity. In the next example we work the other way around. Given an acceleration function, we calculate the velocity function. We then use the velocity function to determine the position function.

**Example 4.54.** *Decelerating Car.* A car is traveling at the rate of $88$ ft/sec $(60$ mph) when the brakes are applied. The car begins decelerating at a constant rate of $15$ ft/sec².

1. How many seconds elapse before the car stops?
2. How far does the car travel during that time?

**Solution.** 1. First we introduce variables for this problem. Let $t$ be the time (in seconds) after the brakes are first applied. Let $a(t)$ be the acceleration of the car (in feet per seconds squared) at time $t.$ Let $v(t)$ be the velocity of the car (in feet per second) at time $t.$ Let $s(t)$ be the car’s position (in feet) beyond the point where the brakes are applied at time $t.$ 
The car is traveling at a rate of $88\;\text{ft/sec}.$ Therefore, the initial velocity is $v(0)=88$ ft/sec. Since the car is decelerating, the acceleration is
  $$a(t)=-15{\;\text{ft/s}}^{2}.$$
  The acceleration is the derivative of the velocity,
  $${v}^{\prime }(t)=-15.$$
  Therefore, we have an initial-value problem to solve:
  $${v}^{\prime }(t)=-15,v(0)=88.$$
  Integrating, we find that
  $$v(t)=-15t+C.$$
  Since $v(0)=88,C=88.$ Thus, the velocity function is
  $$v(t)=-15t+88.$$
  To find how long it takes for the car to stop, we need to find the time $t$ such that the velocity is zero. Solving $-15t+88=0,$ we obtain $t=\frac{88}{15}$ sec.
2. To find how far the car travels during this time, we need to find the position of the car after $\frac{88}{15}$ sec. We know the velocity $v(t)$ is the derivative of the position $s(t).$ Consider the initial position to be $s(0)=0.$ Therefore, we need to solve the initial-value problem
  $${s}^{\prime }(t)=-15t+88,s(0)=0.$$
  Integrating, we have
  $$s(t)=-\frac{15}{2}{t}^{2}+88t+C.$$
  Since $s(0)=0,$ the constant is $C=0.$ Therefore, the position function is
  $$s(t)=-\frac{15}{2}{t}^{2}+88t.$$
  After $t=\frac{88}{15}$ sec, the position is $s(\frac{88}{15})\approx 258.133$ ft.

**Checkpoint 4.53.** Suppose the car is traveling at the rate of $44$ ft/sec. How long does it take for the car to stop? How far will the car travel?

**Solution.** $2.93\;\sec  ,\;64.5\;\text{ft}$

**Hint.** $v(t)=-15t+44.$

### Key Concepts

- If $F$ is an antiderivative of $f,$ then every antiderivative of $f$ is of the form $F(x)+C$ for some constant $C.$
- Solving the initial-value problem
  $$\frac{dy}{dx}=f(x),y({x}_{0})={y}_{0}$$
  requires us first to find the set of antiderivatives of $f$ and then to look for the particular antiderivative that also satisfies the initial condition.

### Exercises

For the following exercises, show that $F(x)$ are antiderivatives of $f(x).$

**1.** $F(x)=5{x}^{3}+2{x}^{2}+3x+1,f(x)=15{x}^{2}+4x+3$

**Solution.** ${F}^{\prime }(x)=15{x}^{2}+4x+3$

**2.** $F(x)={x}^{2}+4x+1,f(x)=2x+4$

**3.** $F(x)={x}^{2}{e}^{x},f(x)={e}^{x}({x}^{2}+2x)$

**Solution.** ${F}^{\prime }(x)=2x{e}^{x}+{x}^{2}{e}^{x}$

**4.** $F(x)=\cos  \;x,f(x)=-\sin  \;x$

**5.** $F(x)={e}^{x},f(x)={e}^{x}$

**Solution.** ${F}^{\prime }(x)={e}^{x}$

For the following exercises, find the general form for the antiderivative of the function.

**6.** $f(x)=\frac{1}{{x}^{2}}+x$

**7.** $f(x)={e}^{x}-3{x}^{2}+\sin  \;x$

**Solution.** $F(x)={e}^{x}-{x}^{3}-\cos  (x)+C$

**8.** $f(x)={e}^{x}+3x-{x}^{2}$

**9.** $f(x)=x-1+4\;\sin  (2x)$

**Solution.** $F(x)=\frac{{x}^{2}}{2}-x-2\;\cos  (2x)+C$

For the following exercises, find the general form for the antiderivative $F(x)$ of each function $f(x).$

**10.** $f(x)=5{x}^{4}+4{x}^{5}$

**11.** $f(x)=x+12{x}^{2}$

**Solution.** $F(x)=\frac{1}{2}{x}^{2}+4{x}^{3}+C$

**12.** $f(x)=\frac{1}{\sqrt{x}}$

**13.** $f(x)={(\sqrt{x})}^{3}$

**Solution.** $F(x)=\frac{2}{5}{(\sqrt{x})}^{5}+C$

**14.** $f(x)={x}^{1\text{/}3}+{(2x)}^{1\text{/}3}$

**15.** $f(x)=\frac{{x}^{1\text{/}3}}{{x}^{2\text{/}3}}$

**Solution.** $F(x)=\frac{3}{2}{x}^{2\text{/}3}+C$

**16.** $f(x)=2\;\sin  (x)+\sin  (2x)$

**17.** $f(x)={\sec  }^{2}(x)+1$

**Solution.** $F(x)=x+\tan  (x)+C$

**18.** $f(x)=\sin  \;x\;\cos  \;x$

**19.** $f(x)={\sin  }^{2}(x)\cos  (x)$

**Solution.** $F(x)=\frac{1}{3}{\sin  }^{3}(x)+C$

**20.** $f(x)=0$

**21.** $f(x)=\frac{1}{2}{\csc  }^{2}(x)+\frac{1}{{x}^{2}}$

**Solution.** $F(x)=-\frac{1}{2}\;\cot  (x)-\frac{1}{x}+C$

**22.** $f(x)=\csc  \;x\;\cot  \;x+3x$

**23.** $f(x)=4\;\csc  \;x\;\cot  \;x-\sec  \;x\;\tan  \;x$

**Solution.** $F(x)=-\sec  \;x-4\;\csc  \;x+C$

**24.** $f(x)=8\;\sec  \;x(\sec  \;x-4\;\tan  \;x)$

**25.** $f(x)=\frac{1}{2}{e}^{-4x}+\sin  \;x$

**Solution.** $F(x)=-\frac{1}{8}{e}^{-4x}-\cos  \;x+C$

For the following exercises, evaluate the integral.

**26.** $\int (-1)dx$

**27.** $\int \sin  \;x\;dx$

**Solution.** $-\cos  \;x+C$

**28.** $\int (4x+\sqrt{x})dx$

**29.** $\int \frac{3{x}^{2}+2}{{x}^{2}}dx$

**Solution.** $3x-\frac{2}{x}+C$

**30.** $\int (\sec  \;x\;\tan  \;x+4x)dx$

**31.** $\int (4\sqrt{x}+\sqrt[4]{x})dx$

**Solution.** $\frac{8}{3}{x}^{3\text{/}2}+\frac{4}{5}{x}^{5\text{/}4}+C$

**32.** $\int ({x}^{-1\text{/}3}-{x}^{2\text{/}3})dx$

**33.** $\int \frac{14{x}^{3}+2x+1}{{x}^{3}}dx$

**Solution.** $14x-\frac{2}{x}-\frac{1}{2{x}^{2}}+C$

**34.** $\int ({e}^{x}+{e}^{-x})dx$

For the following exercises, solve the initial value problem.

**35.** ${f}^{\prime }(x)={x}^{-3},f(1)=1$

**Solution.** $f(x)=-\frac{1}{2{x}^{2}}+\frac{3}{2}$

**36.** ${f}^{\prime }(x)=\sqrt{x}+{x}^{2},f(0)=2$

**37.** ${f}^{\prime }(x)=\cos  \;x+{\sec  }^{2}(x),f(\frac{pi}{4})=2+\frac{\sqrt{2}}{2}$

**Solution.** $f(x)=\sin  \;x+\tan  \;x+1$

**38.** ${f}^{\prime }(x)={x}^{3}-8{x}^{2}+16x+1,f(0)=0$

**39.** ${f}^{\prime }(x)=\frac{2}{{x}^{2}}-\frac{{x}^{2}}{2},f(1)=0$

**Solution.** $f(x)=-\frac{1}{6}{x}^{3}-\frac{2}{x}+\frac{13}{6}$

For the following exercises, find two possible functions $f$ given the second- or third-order derivatives.

**40.** ${f}^{\prime\prime }(x)={x}^{2}+2$

**41.** ${f}^{\prime\prime }(x)={e}^{-x}$

**Solution.** Answers may vary; one possible answer is $f(x)={e}^{-x}$

**42.** ${f}^{\prime\prime }(x)=1+x$

**43.** $f\prime\prime\prime (x)=\cos  \;x$

**Solution.** Answers may vary; one possible answer is $f(x)=-\sin  \;x$

**44.** $f\prime\prime\prime (x)=8{e}^{-2x}-\sin  \;x$

**45.** A car is being driven at a rate of $40$ mph when the brakes are applied. The car decelerates at a constant rate of $10$ ft/sec². How long before the car stops?

**Solution.** $5.867$ sec

**46.** In the preceding problem, calculate how far the car travels in the time it takes to stop.

**47.** You are merging onto the freeway, accelerating from rest at a constant rate of $12$ ft/sec². How long does it take you to reach merging speed at $60$ mph?

**Solution.** $7.333$ sec

**48.** Based on the previous problem, how far does the car travel to reach merging speed?

**49.** A car company wants to ensure its newest model can stop in $8$ sec when traveling at $75$ mph. If we assume constant deceleration, find the value of deceleration that accomplishes this.

**Solution.** $13.75$ ft/sec²

**50.** A car company wants to ensure its newest model can stop in less than $450$ ft when traveling at $60$ mph. If we assume constant deceleration, find the value of deceleration that accomplishes this.

For the following exercises, find the antiderivative of the function, assuming $F(0)=0.$

**51.** **[T]** $f(x)={x}^{2}+2$

**Solution.** $F(x)=\frac{1}{3}{x}^{3}+2x$

**52.** **[T]** $f(x)=4x-\sqrt{x}$

**53.** **[T]** $f(x)=\sin  \;x+2x$

**Solution.** $F(x)={x}^{2}-\cos  \;x+1$

**54.** **[T]** $f(x)={e}^{x}$

**55.** **[T]** $f(x)=\frac{1}{{(x+1)}^{2}}$

**Solution.** $F(x)=-\frac{1}{(x+1)}+1$

**56.** **[T]** $f(x)={e}^{-2x}+3{x}^{2}$

For the following exercises, determine whether the statement is true or false. Either prove it is true or find a counterexample if it is false.

**57.** If $f(x)$ is the antiderivative of $v(x),$ then $2f(x)$ is the antiderivative of $2v(x).$

**Solution.** True

**58.** If $f(x)$ is the antiderivative of $v(x),$ then $f(2x)$ is the antiderivative of $v(2x).$

**59.** If $f(x)$ is the antiderivative of $v(x),$ then $f(x)+1$ is the antiderivative of $v(x)+1.$

**Solution.** False

**60.** If $f(x)$ is the antiderivative of $v(x),$ then ${(f(x))}^{2}$ is the antiderivative of ${(v(x))}^{2}.$

### Chapter Review Exercises

*True or False*? Justify your answer with a proof or a counterexample. Assume that $f(x)$ is continuous and differentiable unless stated otherwise.

**1.** If $f(-1)=-6$ and $f(1)=2,$ then there exists at least one point $x\in [-1,1]$ such that ${f}^{\prime }(x)=4.$

**Solution.** True, by Mean Value Theorem

**2.** If ${f}^{\prime }(c)=0,$ there is a maximum or minimum at $x=c.$

**3.** There is a function such that $f(x)<0,{f}^{\prime }(x)>0,$ and ${f}^{\prime\prime }(x)<0.$ (A graphical “proof” is acceptable for this answer.)

**Solution.** True

**4.** There is a function such that there is both an inflection point and a critical point for some value $x=a.$

**5.** Given the graph of ${f}^{\prime },$ determine where $f$ is increasing or decreasing.

![The function increases to cross the x-axis at −2, reaches a maximum and then decreases through the origin, reaches a minimum and then increases to a maximum at 2, decreases to a minimum and then increases to pass through the x-axis at 4 and continues increasing.](images/CNX_Calc_Figure_04_10_201.jpg)

**Solution.** Increasing: $(-2,0)\cup (4,\infty ),$ decreasing: $(-\infty ,-2)\cup (0,4)$

**6.** The graph of $f$ is given below. Draw ${f}^{\prime }.$

![The function decreases rapidly and reaches a local minimum at −2, then it increases to reach a local maximum at 0, at which point it decreases slowly at first, then stops decreasing near 1, then continues decreasing to reach a minimum at 3, and then increases rapidly.](images/CNX_Calc_Figure_04_10_202.jpg)

**7.** Find the linear approximation $L(x)$ to $y={x}^{2}+\tan  (pix)$ near $x=\frac{1}{4}.$

**Solution.** $L(x)=\frac{17}{16}+\frac{1}{2}(1+4pi)(x-\frac{1}{4})$

**8.** Find the differential of $y={x}^{2}-5x-6$ and evaluate for $x=2$ with $dx=0.1.$

Find the critical points and the local and absolute extrema of the following functions on the given interval.

**9.** $f(x)=x+{\sin  }^{2}(x)$ over $[0,pi]$

**Solution.** Critical point: $x=\frac{3pi}{4},$ absolute minimum: $x=0,$ absolute maximum: $x=pi$

**10.** $f(x)=3{x}^{4}-4{x}^{3}-12{x}^{2}+6$ over $[-3,3]$

Determine over which intervals the following functions are increasing, decreasing, concave up, and concave down.

**11.** $x(t)=3{t}^{4}-8{t}^{3}-18{t}^{2}$

**Solution.** Increasing: $(-1,0)\cup (3,\infty ),$ decreasing: $(-\infty ,-1)\cup (0,3),$ concave up: $(-\infty ,\frac{1}{3}(2-\sqrt{13}))\cup (\frac{1}{3}(2+\sqrt{13}),\infty ),$ concave down: $(\frac{1}{3}(2-\sqrt{13}),\frac{1}{3}(2+\sqrt{13}))$

**12.** $y=x+\sin  (pix)$

**13.** $g(x)=x-\sqrt{x}$

**Solution.** Increasing: $(\frac{1}{4},\infty ),$ decreasing: $(0,\frac{1}{4}),$ concave up: $(0,\infty ),$ concave down: nowhere

**14.** $f(theta)=\sin  (3theta)$

Evaluate the following limits.

**15.** $\lim_{x\to \infty }\frac{3x\sqrt{{x}^{2}+1}}{\sqrt{{x}^{4}-1}}$

**Solution.** $3$

**16.** $\lim_{x\to \infty }\cos  (\frac{1}{x})$

**17.** $\lim_{x\to 1}\frac{x-1}{\sin  (pix)}$

**Solution.** $-\frac{1}{pi}$

**18.** $\lim_{x\to \infty }{(3x)}^{1\text{/}x}$

Use Newton’s method to find the first two iterations, given the starting point.

**19.** $y={x}^{3}+1,{x}_{0}=0.5$

**Solution.** ${x}_{1}=-1,{x}_{2}=-1$

**20.** $y=\frac{1}{x+1}=\frac{1}{2},{x}_{0}=0$

Find the antiderivatives $F(x)$ of the following functions.

**21.** $g(x)=\sqrt{x}-\frac{1}{{x}^{2}}$

**Solution.** $F(x)=\frac{2{x}^{3\text{/}2}}{3}+\frac{1}{x}+C$

**22.** $f(x)=2x+6\;\cos  \;x,F(pi)={pi}^{2}+2$

Graph the following functions by hand. Make sure to label the inflection points, critical points, zeros, and asymptotes.

**23.** $y=\frac{1}{x{(x+1)}^{2}}$

**Solution.**

![This graph has vertical asymptotes at x = 0 and x = −1. The first part of the function occurs in the third quadrant with a horizontal asymptote at y = 0. The function decreases quickly from near (−5, 0) to near the vertical asymptote (−1, ∞). On the other side of the asymptote, the function is roughly U-shaped and pointed down in the third quadrant between x = −1 and x = 0 with maximum near (−0.4, −6). On the other side of the x = 0 asympotote, the function decreases from its vertical asymptote near (0, ∞) and to approach the horizontal asymptote y = 0.](images/CNX_Calc_Figure_04_10_204.jpg)

Inflection points: none; critical points: $x=-\frac{1}{3};$ zeros: none; vertical asymptotes: $x=-1,$ $x=0;$ horizontal asymptote: $y=0$

**24.** $y=x-\sqrt{4-{x}^{2}}$

**25.** A car is being compacted into a rectangular solid. The volume is decreasing at a rate of $2$ m³/sec. The length and width of the compactor are square, but the height is not the same length as the length and width. If the length and width walls move toward each other at a rate of $0.25$ m/sec, find the rate at which the height is changing when the length and width are $2$ m and the height is $1.5$ m.

**Solution.** The height is decreasing at a rate of $0.125$ m/sec

**26.** A rocket is launched into space; its kinetic energy is given by $K(t)=(\frac{1}{2})m(t)v{(t)}^{2},$ where $K$ is the kinetic energy in joules, $m$ is the mass of the rocket in kilograms, and $v$ is the velocity of the rocket in meters/second. Assume the velocity is increasing at a rate of $15$ m/sec² and the mass is decreasing at a rate of $10$ kg/sec because the fuel is being burned. At what rate is the rocket’s kinetic energy changing when the mass is $2000$ kg and the velocity is $5000$ m/sec? Give your answer in mega-Joules per second (MJ/s), which is equivalent to ${10}^{6}$ J/s.

**27.** The famous Regiomontanus’ problem for angle maximization was proposed during the 15th century. A painting hangs on a wall with the bottom of the painting a distance $a$ feet above eye level, and the top $b$ feet above eye level. What distance $x$ (in feet) from the wall should the viewer stand to maximize the angle subtended by the painting, $theta?$

![A point is marked eye level, and from this point a right triangle is made with adjacent side length x and opposite side length a, which is the length from the bottom of the picture to the level of the eye. A second right triangle is made from the point marked eye level, with the adjacent side being x and the other side being length b, which is the height of the picture. The angle between the two hypotenuses is marked θ.](images/CNX_Calc_Figure_04_10_206.jpg)

**Solution.** $x=\sqrt{ab}$ feet

**28.** An airline sells tickets from Tokyo to Detroit for `$`$1200.$ There are $500$ seats available and a typical flight books $350$ seats. For every `$`$10$ decrease in price, the airline observes an additional five seats sold. What should the fare be to maximize profit? How many passengers would be onboard?

### Key Terms

- **antiderivative** — a function $F$ such that ${F}^{\prime }(x)=f(x)$ for all $x$ in the domain of $f$ is an antiderivative of $f$
- **indefinite integral** — the most general antiderivative of $f(x)$ is the indefinite integral of $f;$ we use the notation $\int f(x)dx$ to denote the indefinite integral of $f$
- **initial value problem** — a problem that requires finding a function $y$ that satisfies the differential equation $\frac{dy}{dx}=f(x)$ together with the initial condition $y({x}_{0})={y}_{0}$

