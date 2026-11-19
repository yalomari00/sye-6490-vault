---
type: raw
source: raw/docs/C11.pdf
created: 2026-11-19
method: OCR (pdfjs-dist 4.10.38 render at 2x + tesseract.js 5.1.1 eng)
---
# C11 — SYE 6490 zyBooks chapter 11 (OCR text)

> Machine OCR of the image-only PDF [[C11.pdf]]. Raw source: do not edit. Figures and quiz selections may be garbled.

```text


===== C11 page 1 =====
11/19/26, 1:34 PM zyBooks
11.1 Introduction
The preceding chapters have described the multitude of decisions that systems engineers must make
during the life cycle of a complex new system. It was seen that many of these involve highly complex
technical factors and uncertain consequences, such as incomplete requirements, immature technology,
funding limitations, and other technical and programmatic issues. Two of the strategies that have been
devised to aid in the decision process are the application of the systems engineering method and the
structuring of the system life cycle into a series of defined phases.
Decision making comes in a variety of forms and within numerous contexts. Moreover, everyone engages
in decision making almost continuously from the time they wake up to the time they fall asleep. Put
simply, not every decision is the same. Nor is there a one-size-fits-all process for making decisions.
Certainly, the decision regarding what you will eat for breakfast is not on par with deciding whether to build
anew nuclear power plant.
Decision making is not independent of its context. In this chapter, we will explore decisions typically made
by systems engineers in the development of complex systems. Thus, our decisions will tend to contain
complexity in their own right. They are the hard decisions that must be made. Typically, these decisions
will be made under levels of uncertainty - the systems engineer will not have all of the information needed
to make an optimal decision. Even with large quantities of information, the decision maker may not be
able to process and integrate the information before a decision is required.
11.2 Decision making
Simple decision making typically requires nothing more than some basic information and intuition. For
example, deciding what one will have for breakfast requires some information - what food is available,
what cooking skill level is available, and how much time one has. The output of this simple decision is the
food that is to be prepared. But complex decisions require more inputs, more outputs, and much more
planning. Furthermore, information that is collected needs to be organized, integrated (or fused), and
presented to decision makers in such a way as to provide adequate support to make "good" decisions.
Figure 11.2.1 depicts a simplified decision process for complex decisions. A more detailed process will be
presented later in the chapter.
Figure 11.2.1: Basic decision process.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 1/56


===== C11 page 2 =====
11/19/26, 1:34 PM zyBooks
Goals and objectives )
Decision context Planning the
Decision type Seo
Stakeholders Bad
History P
Organizing
Data sources | gathering and Making the
data processing | decision |
information | |
Implementing
the decision
Obviously, this appears to be rather cumbersome. However, how much time, energy, and the level of
resource commitment devoted to each stage will be dependent on the type, complexity, and scope of the
decision required. Formal decisions, typical in large government acquisition programs, may take years,
while component decisions for a relatively simple system may require only hours or less.
Each stage requires a finite amount of time. Even ‘making the decision" is not necessarily instantaneous.
For example, if more than a single person must make and approve the decision, this stage may be quite
lengthy. If consensus is required, then this stage may become quite involved and would include political
considerations as well as technical and programmatic. Regardless of the type of decision, or the forum
within which the decision will be made, there are many factors that must be considered to initiate, and
complete, the planning stage
Factors in the decision-making process
Complex decisions require an understanding of the multidimensionality of the process before an
appropriate and useful decision can be made. The following factors need to be considered as part of the
planning stage.
Goals and objectives.
Before making decisions, one needs to ask, what are the goals and objectives of the stakeholders? These
will probably be different at different levels of the organization. The goals of a line supervisor will be
different than a program manager. Which holds the higher priority? And what are the goals of
management above the decision maker? The decision should be made to satisfy (as far as possible) the
goals and objectives of the important stakeholders.
Decision type.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 2/56


===== C11 page 3 =====
11/19/26, 1:34 PM zyBooks

The decision maker needs to understand the type of decision required. Many bad decisions stem from a

misunderstanding about the type required. Is the decision binary? Maybe the decision is concerned with a

permission of some sort. In these cases, a simple yes/no decision is required. Other binary decisions may

not be yes or no, but a choice between two alternatives: make or buy, being a classic. More complex
decisions typically involve one or more choices among a set of alternatives. Lastly, the decision maker
needs to understand who and what will be affected. Is the decision purely technical, or is there a personal
element? Providing the wrong type of decision will certainly lead to significantly negative consequences.

In the same vein, understanding who needs to be included in the decision is vital. Is this decision to be

made by an individual? Or is a consensus among a group required? Who needs to approve the decision

before it is implemented? The answers to these questions influence when, and how, decisions will be
made.

Decision context.

Understanding the scope of the decision is also essential to making a proper decision. A global (or

enterprise-wide) decision will be much different than a system component decision. The consequences of

a wrong decision will be far reaching if the decision affects the enterprise, for example. Context involves

understanding the problem or issue that led to a decision point. This will be difficult since context has

many dimensions, leading to different goals and objectives for your decision maker:
* Technical, involving physical entities, such as subsystem decisions.
* Financial, involving investment instruments and quantities.
+ Personnel, involving people.
* Process, involving business and technical procedures, methods, and techniques.
+ Programmatic, involving resource allocations (including time, space, and funding).
* Temporal, meaning the time frame in which a decision is needed (this may be dynamic).
* Legacy, involving past decisions.
PARTICIPATION . . . .

NE 11.2.1: Factors in decision making. []
Which dimensions should be considered 0d
when making decisions?

O Technical, personnel, and color
O Temporal, process, and testing
o Programmatic, financial, and
personnel
Stakeholders.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 3/56


===== C11 page 4 =====
11/19/26, 1:34 PM zyBooks
Stakeholders can be defined as anyone (people or organizations) who will be affected by the results of the
decision. Understanding who the stakeholders are with respect to a decision needs to be established
before a decision is made. Many times, this does not occur - stakeholders are not recognized before a
decision is made. Yet, once the decision is announced or implemented, we can be sure that all who are
affected will make their opinion heard.
Legacy decisions.
Understanding what relevant decisions have been made in the past helps with both the context (described
above) and the environment in which the current decision must be made. Consequences and stakeholders
can be identified more readily if the decision maker has knowledge of the past.
Supporting data.
Finally, necessary supporting data for the decision need to be provided in a timely fashion. A coherent and
timely data collection plan is needed to ensure proper information can be gathered to support the
decision. Accuracy in data collected is dependent on the decision type and context. Many times, decisions
are delayed unnecessarily because greater accuracy than needed was demanded before the decision
maker would act.
Decision framework
As mentioned above, understanding the type of decision needed is critical in planning for and executing
any process. Several decision frameworks are available in the literature to assist in understanding the
decision type. In Table 11.2.1, we present a framework that is a combination of several.
Table 11.2.1: Decision framework.
Scope of control
Types of
decision Operational Managerial Strategic planning = Technology needed
Structured Known Policies Historical analysis | Information
RlocedUics Laws Goal-oriented ERIE
Algerie Trade-off Task analysis
analysis
Logic
Semi- Tailored Tailored policies = Causality Decision support
Structured procedures Heuristics ROI analysis systems
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 4/56


===== C11 page 5 =====
11/19/26, 1:34 PM zyBooks
Scope of control
Types of
decision Operational Managerial Strategic planning = Technology needed
Heuristics Logic Probabilities
Unstructured Intuition Intuition Intuition creativity | Expert systems
experimental experimental theory

There are many ways to categorize decisions. Our categorization focuses on three types of decisions:
structured, semi-structured, and unstructured

Structured.

These types of decisions tend to be routine, in that the context is well understood and the decision scope
is known. Supporting information is usually available, and minimal organization or processing is necessary
to make a good decision. In many cases, standards are available, either globally or within an organization,
to provide solution methods. Structured decisions have typically been made in the past - thus a decision
maker has a historical record of similar or exact decisions made like the one he is facing.
Semi-structured.

These types of decisions fall outside of routine.” Although similar decisions may have been made,
circumstances are different enough that past decisions are not a clear indicator of the right decision
choice. Typically, guidance is available, though, even when specific methods are not. Many systems
engineering decisions fall within the category.

Unstructured.

Unstructured decisions represent complex problems that are unique and typically one time. Decisions
regarding new technologies tend to fall into this category due to the lack of experience or knowledge of
the situation. First-time decisions fall into this category. As experience grows, and decisions are tested,
they may transition from an unstructured decision to the semi-structured category.

In addition to the type, the scope of control is important to recognize. Decisions within each scope are
structured differently, have different stakeholders, and require different technologies to support.
Operational.

This is the lowest scope of control that systems engineering is concerned about. Operational control is at
the practitioner level - the engineers, analysts, architects, testers, etc. who are performing the work. Many
decisions at this scope of control involve structured or semi-structured decisions. Heuristics, procedures,
and algorithms are typically available to either describe in detail when and how decisions should be made
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 5/56


===== C11 page 6 =====
11/19/26, 1:34 PM zyBooks
or at least provide guidelines to decision making. In rare cases, when new technologies are implemented,
or a new field is explored, unstructured decisions may rise.
Managerial.
This scope of control defines the primary level of systems engineering decision making - that of the chief
engineer, the program manager, and, of course, the systems engineer. This scope of control defines the
management, mentoring, or coaching level of decisions. Typically, for semi-structured decisions, policies,
heuristics, and logical relationships are available to guide the systems engineer in these decisions.
Strategic planning.
This level of control represents an executive- or enterprise-level control. Semi-structured decisions usually
rely on causality concepts to guide decision making. Additionally, investment decisions and decisions
under uncertainty are typically made at this scope of control level.
PARTICIPATION . LL
eT 11.2.2: Decision framework []
Which statement is correct regarding the UJ
different types of decisions?
o Structured decisions represent
complex problems.
o Semi-structured decisions tend to
be routine
o Structured decisions use a well-
understood context.
Supporting decisions
The level of technologies needed to support the three different decision types varies. For structured
decisions, uncertainty is minimal. Databases and information systems are able to organize and present
information clearly, enabling informed decisions. For semi-structured decisions, however, simply
organizing information is not sufficient. Decision support systems (DSS) are needed to analyze
information, fuse information from multiple sources, and process information to discover trends and
patterns.
Unstructured decisions require the most sophisticated level of technology, expert systems, sometimes
called knowledge-based systems. Due to the high level of uncertainty, and a lack of historical precedence
and knowledge, sophisticated inference is required from these systems to provide knowledge to decision
makers.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 6/56


===== C11 page 7 =====
11/19/26, 1:34 PM zyBooks
Formal decision-making process
A structured process for decision making would be important for the system team to adopt. Figure 11.2.2
is a depiction of a general process.
Figure 11.2.2: Decision process.
Phase I: intelligence
- Define problem
- Collect and synthesize data
Phase II: design
— Develop model
— Identify alternatives
— Evaluate alternatives
Phase lll: choice
— Search choices
— Understand sensitivities
— Make decision(s)
Phase IV: implementation
— Implement change
~ Resolve problem
This process is similar to the one in Figure 11.2.1 but provides a new perspective - the concept of
modeling the decision. This approach refers to the activities of developing a model of the issue or problem
at hand and predicting the outcome of each possible alternative choice available to the decision maker.
Developing a model of the decision means creating a model that represents the decision context and
environment. If the decision refers to an engineering subsystem trade-off, then the model would be of the
subsystem in question. Alternative configurations, representing the different choices available, would be
implemented in the model, and various outcomes would be captured. These are then compared to enable
the decision maker to make an informed choice.
Of course, models can be quite complex in scope and fidelity. Available resources typically provide the
constraints on these two attributes. Engineers tend to desire large scope and high fidelity, while the
available resources constrain the feasibility of attaining these two desires. The balance needed is one
responsibility of the systems engineer. Determining the balance between what is desired from a technical
perspective with what is available from a programmatic perspective is a balance that few people beyond
the systems engineer are able to strike.
Although we have used the term "model," it is important to realize that models come in all shapes and
sizes. A spreadsheet can be a model of a decision. A complex digital simulation can also be an
appropriate model. What type of model to develop to support decision making depends on many factors:
1. Decision time frame. How much time does the decision maker have to make the decision? If the
answer is "not much," then simple models are the only available resource, unless more sophisticated
models are already developed and ready for use.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 7/56


===== C11 page 8 =====
11/19/26, 1:34 PM zyBooks

2. Resources. Funding, personnel, skill level, and facilities/equipment are all constraints on one's ability
to develop and exercise a model to support decisions.

3. Problem scope. Clearly, simple decisions do not need complicated models. Complex decisions
generally do. The scope of the problem will, in some respects, dictate the scope and fidelity of the
model required. Problem scope itself has many factors as well: range of influence of the decision,
number and type of stakeholders, number and complexity of entities involved in the decision space,
and political constraints.

4. Uncertainty. The level of uncertainty in the information needed will also affect the model type. If
large uncertainty exists, some representation of probabilistic reasoning must be included in the
model

5. Stakeholder objectives and values. Decisions are subjective, by nature, even with objective data to
support them. Stakeholders have values that will affect the decision and, in turn, be affected by the
decision. The systems engineer must determine how values will be represented. Some may, and
should, be represented within the model. Others can, and should, be represented outside of the
model. Keep in mind that a large part of stakeholder values involves their risk tolerance. Individuals
and organizations have different tolerances for risk. The engineer will need to determine whether risk
tolerance is embedded within the model or handled separately.

In summary, modeling is a powerful strategy for dealing with decisions in the face of complexity and
uncertainty. In broad terms, modeling is used to focus on particular key attributes of a complex system
and to illuminate their behavior and relationships apart from less important system characteristics. The
objective is to reveal critical system issues by stripping away properties that are not immediately
concerned with the issue under consideration.

11.3 Modeling throughout system development
Models have been referred to and illustrated throughout this book. The purpose of the next three sections
is to provide a more organized and expanded picture of the use of modeling tools in support of systems
engineering decision making and related activities. This discussion is intended to be a broad overview,
with the goal of providing an awareness of the importance of modeling to the successful practice of
systems engineering. The material is necessarily limited to a few selected examples to illustrate the most
common forms of modeling. Further study of relevant modeling techniques is strongly recommended.
Specifically, the next three sections will describe three concepts

* Modeling describes a number of the most commonly used static representations employed in
system development. Many of these can be of direct use to systems engineers, especially during the
conceptual stage of development, and are worth the effort of becoming familiar with their usage.

« Simulation discusses several types of dynamic system representations used in various stages of
system development. Systems engineers should be knowledgeable with the uses, value, and
limitations of simulations relevant to the system functional behavior and should actively participate
in the planning and management of the development of such simulations.

https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 8/56


===== C11 page 9 =====
11/19/26, 1:34 PM zyBooks
« Trade-off analysis describes the modeling approach to the analysis of alternatives (AoA). Systems
engineers should be expert in the use of trade-off analysis and know how to critically evaluate
analyses performed by others. This section also emphasizes the care that must be taken in
interpreting the results of analyses based on various models of reality.
| PN erATION 11.3.1: Modeling vs. simulation. []
Which statement addresses a difference UJ
between modeling and simulation?
Modeling deals with dynamic
O system representations in various
stages of development.
Simulations describe a number of
© the most commonly used static
representations.
Modeling is particularly useful
© during the conceptual stage of
development.
11.4 Modeling for decisions
As stated above, we use models as a prime means of coping with complexity, to help in managing the
large cost of developing, building, and testing complex systems. In this vein, a model has been defined as
"a physical, mathematical, or otherwise logical representation of a system entity, phenomenon or process."
We use models to represent systems, or parts thereof, so we can examine their behavior under certain
conditions. After observing the model's behavior within a range of conditions, and using those results as
an estimate of the system's behavior, we can make intelligent decisions on a systems development,
production, and deployment. Furthermore, we can represent processes, both technical and business, via
models to understand the potential impacts of implementing those processes within various
environments and conditions. Again, we gain insight from the model's behavior to enable us to make a
more informed decision.
Modeling only provides us with a representation of a system, its environment, and the business and
technical processes surrounding that system's usage. The results of modeling provide only estimates of a
system's behavior. Therefore, modeling is just one of the four principal decision aids, along with
simulation, analysis, and experimentation. In many cases, no one technique is sufficient to reduce the
uncertainty necessary to make "good" decisions.
Types of models
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 9/56


===== C11 page 10 =====
11/19/26, 1:34 PM zyBooks

A model of a system can be thought of as a simplified representation or abstraction of reality used to

mimic the appearance or behavior of a system or system element. There is no universal standard

classification of models. The one we shall use here was coined by Blanchard and Fabrycky, who define the
following categories:

+ Schematic models are diagrams or charts representing a system element or process. An example is
an organization chart or data flow diagram. This category is also referred to as "descriptive models."

+ Mathematical models use mathematical notation to represent a relationship or function. Examples
are Newton's laws of motion, statistical distributions, and the differential equations modeling a
system's dynamics.

+ Physical models directly reflect some or most of the physical characteristics of the actual system or
system element under study. They may be scale models of vehicles such as airplanes or boats or
full-scale mock-ups such as the front section of an automobile undergoing crash tests. In some
cases, the physical model may be an actual part of a real system, as in the previous example, or an
aircraft landing gear assembly undergoing drop tests. A globe of the Earth showing the location of
continents and oceans is another example, as is a ball and stick model of the structure of a
molecule. Prototypes are also classified as physical models.

The above three categories of models are listed in the general order of increasing reality and decreasing

abstraction, beginning with a system context diagram and ending with a production prototype. A category

of "analog models," which are usually physical but not geometrical equivalents, will be included in the
physical model category.

Te eATION 11.4.1: Types of models. []
Which statement is correct regarding types 0d
of models?

0 Mathematical models can be
diagrams or charts.

o Schematic models can be
diagrams or charts.
Physical models do not directly

0 reflect the physical
characteristics of the actual
system under study.

Schematic models

Schematic models are an essential means of communication in systems engineering, as in all engineering

disciplines. They are used to convey relationships in diagrammatic form using commonly understood

symbology. Mechanical drawings or sketches model the component being designed; circuit diagrams and
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 10/56


===== C11 page 11 =====
11/19/26, 1:34 PM zyBooks
schematics model the design of the electronic product. Previously, we described model-based systems
engineering as a computer-based approach to illustrate the system or its components.
Schematic models are indispensable as a means for communication because they are easily and quickly
drawn and changed when necessary. However, they are also the most abstract, containing a very limited
view of the system or one of its elements. Hence, there is a risk of misinterpretation that must be reduced
by specifying the meaning of any nonstandard and nonobvious terminology. Several types of schematic
models are briefly described in the paragraphs below.
Cartoons.
While not typically a systems engineering tool, cartoons are a form of pictorial model that illustrates some
of the modeled object's distinguishing characteristics. First, it is a simplified depiction of the subject, often
to an extreme degree. Second, it emphasizes and accentuates selected features, usually by exaggeration,
to convey a particular idea. Figure 1.3.1 makes a visual statement concerning the need for systems
engineering better than words alone can convey. An illustration of a system concept of operations may
well contain a cartoon of an operational scenario.
Architectural models.
A familiar example of the use of modeling in the design of a complex product is that employed by an
architect for the construction of a home. Given a customer who intends to build a house to his or her own
requirements, an architect is usually hired to translate the customer's desires into plans and specifications
that will instruct the builder exactly what to build and, to a large extent, how. In this instance the architect
serves as the "home systems engineer," with the responsibility to design a home that balances the desires
of the homeowner for utility and aesthetics with the constraints of affordability, schedule, and local
building codes.
The architect begins with several sketches based on conversations with the customer, during which the
architect seeks to explore and solidify the latter's general expectations of size and shape. These are
pictorial models focused mainly on exterior appearance and orientation on the site. At the same time, the
architect sketches a number of alternative floor plans to help the customer decide on the total size and
approximate room arrangements. If the customer desires to visualize what the house would more nearly
look like, the architect may have a scale model made from wood or cardboard. This would be classified as
a physical model, resembling the shape of the proposed house. For homes with complex rooflines or
unusual shapes, such a model may be a good investment.
The above models are used to communicate design information between the customer and the architect,
using the form (pictorial) most understandable to the customer. The actual construction of the house is
done by a number of specialists, as is the building of any complex system. There are carpenters,
plumbers, electricians, masons, and so on, who must work from much more specific and detailed
information that they can understand and implement with appropriate building materials. This information
is contained in drawings and specifications, such as wiring layouts, air conditioning routing, plumbing
fixtures, and the like. The drawings are models, drawn to scale and dimensioned, using special industrial
standard symbols for electrical, plumbing, and other fixtures. This type of model represents physical
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 11/56


===== C11 page 12 =====
11/19/26, 1:34 PM zyBooks
features, as do the pictorials of the house, but is more abstract in the use of symbols in place of pictures
of components. The models serve to communicate detailed design information to the builders.
Mathematical models
Mathematical models are used to express system functionality and dependencies in the language of
mathematics. They are most useful where system elements can be isolated for purposes of analysis and
where their primary behavior can be represented by well-understood mathematical constructs. If the
process being modeled contains random variables, simulation is likely to be a preferable approach. An
important advantage of mathematical models is that they are widely understood. Their results have
inherent credibility, provided that the approximations made can be shown to be of secondary importance.
Mathematical models include a variety of forms that represent deterministic (not random) functions or
processes. Equations, graphs, and spreadsheets, when applied to a specific system element or process,
are common examples.
Approximate calculations.
Approximate calculations represent the use of mathematical models, which are abstract representations
of selected functional characteristics of the system element being studied. Such models capture the
dominant variables that determine the main features of the outcome, omitting higher-order effects that
would unduly complicate the mathematics. Thus, they facilitate the understanding of the primary
functionality of the system element.
As with any model, the results of approximate calculations must be interpreted with full knowledge of their
limitations due to the omission of variables that may be significant. If the "sanity check" deviates
significantly from the result being checked, the approximations and other assumptions should be
examined before questioning the original result
In developing the skill to use approximate calculations, the systems engineer must make the judgment as
to how far to go into the technical fundamentals in each specific case. One alternative is to be satisfied
with a review of the designers who made the original analysis. Another is to ask a staff member expert in
the discipline to make an independent check. A third is to apply the systems engineer's own knowledge,
augment it by reference to a handbook or text, and carry out the approximate calculation personally.
The appropriate choice among these alternatives is, of course, situation dependent. However, it is
advisable that in selected critical technical areas, the systems engineer becomes sufficiently familiar with
the fundamentals to feel comfortable in making independent judgments. Developing such skills is part of
the systems engineer's special role of integrating multidisciplinary efforts, assessing system risks, and
deciding the areas that require analysis, development, or experimentation
Elementary relationships.
In every field of engineering and physics, there are some elementary relationships with which the systems
engineer should be aware, or familiar. Newton's laws are applicable in all vehicular systems. In the case of
structural elements under stress, it is often useful to refer to relationships involving strength and elastic
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 12/56


===== C11 page 13 =====
11/19/26, 1:34 PM zyBooks

properties of beams, cylinders, and other simple structures. With electronic components, the systems

engineer should be familiar with the elementary properties of electronic circuits. There are "rules of thumb"

in most technical fields, which are usually based on elementary mathematical relationships.

Statistical distributions.

Every engineer is familiar with the Gaussian (normal) distribution function characteristic of random noise

and other simple natural effects. Some other distribution functions that are of interest include the Rayleigh

distribution, which is valuable in analyzing signals returned from radar clutter, the Poisson distribution, the
exponential distribution, and the binomial distribution; all of these obey simple mathematical equations

Graphs.

Models representing empirical relationships that do not correspond to explicit mathematical equations are

usually depicted by graphs. Such models are mainly used to communicate qualitative concepts, although

test data plotted in the form of a graph can show a quantitative relationship. Bar charts, such as one
showing the variations in production by month, or cost of alternative products, are also models that serve
to communicate relationships in a more effective manner than by a list of numbers.

Physical models

Physical models directly reflect some or most of the physical characteristics of an actual system or

system element under study. In that sense they are the least abstract and therefore most easily

understood type of modeling. Physical models, however, are by definition simplifications of the modeled
articles. They may embody only a part of the total product; they may be scaled-down versions or
developmental prototypes. Such models have multiple uses throughout the development cycle, as
illustrated by the examples described next.

PARTeIATION 11.4.2: Physical models. []
Which statement is correct regarding OJ
physical models?

o Mock-ups can be full-scale
versions of vehicles.
o Scale models can be full-scale
versions of vehicles.
oO Prototypes are usually small-
scale versions of a system.
Scale models.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 13/56


===== C11 page 14 =====
11/19/26, 1:34 PM zyBooks
These are (usually) small-scale versions of a building, vehicle, or other system, often used to represent the
external appearance of a product. An example of the engineering use of scale models is the testing of a
model of an air vehicle in a wind tunnel or of a submersible in a water tunnel or tow tank.
Mock-ups.
Full-scale versions of vehicles, parts of a building, or other structures are used in later stages of
development of systems containing accommodation for operators and other personnel. These provide
realistic representations of human-system interfaces to validate or possibly modify their design prior to
detailed design of the interfaces.
Prototypes.
Akey to success is the construction and testing of development, engineering, and product prototypes, as
appropriate to the system in hand. These also represent physical models of the system, although they
possess most of the properties of the operational system. However, strictly speaking they are still models.
Computer-based tools are being increasingly used in place of physical models such as mock-ups and
even prototypes. Such tools can detect physical interferences and permit many engineering tasks formerly
done with physical models to be accomplished with computer models.
Human factor models
Human factor models can be used to evaluate how well the human operator can interface with the
intended system concept. Some considerations that human systems integration (HSI) within system
acquisition can include operator workload, decision making, training, staffing, safety, displays and controls
for the operator, displays, alerts (visual/aural), communications, procedures, biomechanics,
documentation, and environment. Modeling the operator and evaluating how they interact with the system
can uncover areas for improvement within the system design.
Another model related to human factors includes task analysis and functional allocation. The task analysis
decomposes the task into specific elements that can take energy or time to conduct. Analysis of this may
be performed with a model in order to analyze the end-to-end flow of elements and identify elements that
take longer or more resources. Identification of these key points may also require additional analysis to
determine why operators would act in a certain way based on the information presented. Functional
allocation can allocate the system functions to the available resources (people, systems, tools, etc.). By
focusing on the human contributions, we may be able to analyze where sufficient resources are provided
to the task and where additional resources are needed. This again would call for some models to help the
engineer to properly evaluate why the task can be performed in such a manner to satisfy the system's
objective.
11.5 Simulation
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 14/56


===== C11 page 15 =====
11/19/26, 1:34 PM zyBooks
System simulation is a general type of modeling that deals with the dynamic behavior of a system or its
components. It uses a numerical computation technique for conducting experiments with a software
model of a physical system, function, or process. Because simulation can embody the physical features of
the system, it is inherently less abstract than many forms of modeling discussed in the previous section.
On the other hand, the development of a simulation can be a task of considerable magnitude.
In the development of a new complex system, simulations are used at nearly every step of the way. In the
early phases, the characteristics of the system have not yet been determined and can only be explored by
modeling and simulation. In the later phases, estimates of their dynamic behavior can usually be obtained
earlier and more economically by using simulations than by conducting tests with hardware and
prototypes. Even when engineering prototypes are available, field tests can be augmented by using
simulations to explore system behavior under a greater variety of conditions. Simulations are also used
extensively to generate synthetic system environmental inputs for test purposes. Thus, in every phase of
system development, simulations must be considered as potential development tools.
In his book on Simulation Modeling and Analysis, Law (2014) discusses different types of simulations. He
differentiates static from dynamic simulations, deterministic from stochastic (containing random
variables), and discrete from continuous. For the purposes of relating simulations to their application to
systems engineering, this section groups simulations into four categories: operational, physical,
environmental, and virtual reality simulation. All of these are either wholly or partly software-based
because of the versatility of software to perform an almost infinite variety of functions
Computer-based tools also perform simulations at a component or subcomponent level, which will be
referred to as engineering simulation.
Operational simulation
In system development, operational simulations are primarily used in the conceptual development stage
to help define operational and performance requirements, explore alternative system concepts, and help
select a preferred concept. They are dynamic, stochastic, and discrete-event simulations. This category
includes simulations of operational systems capable of exploring a wide range of scenarios, as well as
system variants.
Games
The domain of analyzing operational mission areas is known as operations analysis. This field seeks to
study operational situations characteristic of a type of commerce, warfare, or other broad activity and to
develop strategies that are most suitable to achieving successful results. An important tool of operations
analysis is the use of games to evaluate experimentally the utility of different operational approaches. The
military is one of the organizations that relies on games, called wargames, to explore operational
considerations.
Computer-aided games are examples of operational simulations involving people who control a simulated
system (blue team) in its engagement with the simulated adversary (red team), with referees observing
both sides of the action and evaluating the results (white team). In business games, the two sides
represent competitors. In military games, the two teams represent adversaries.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 15/56


===== C11 page 16 =====
11/19/26, 1:34 PM zyBooks
The behavior of the system(s) involved in a game is usually based on that of existing operational systems,
with such extensions as may be expected to be possible in the next generation of the system. These may
be implemented by variable parameters to explore the effect of different system features on their
operational capabilities.
Gaming has several benefits. First, it enables the participants to gain a clearer understanding of the
operational factors involved in various missions, as well as of their interaction with different features of the
system, which translates into experience in operational decision making. Second, by varying key system
features, the participants can explore system improvements that may be expected to enhance their
effectiveness. Third, through variation in operational strategy, it may be possible to develop improved
operational processes, procedures, and methods. Fourth, analysis of the game results may provide a basis
for developing a more clearly stated and prioritized set of operational requirements for an improved
system than could be derived otherwise.
PARTICIPATION .
PCI 11.5.1: Games. []
What are the benefits of games? dJ
Io) Enable participants to express
their differences with the system
fo) Enable participants to explore
system improvements
Provide a basis for retaining
O existing processes, even if they
are inefficient
Commercial games are utilized by large corporations to identify and assess business strategies over a
single and multiple business cycles within a set of plausible economic scenarios. Although these games
do not typically predict technological breakthroughs, they can identify "breakthrough" technologies that
could lead to paradigm shifts in an industry.
The military services conduct a variety of games for multiple purposes such as assessing new systems
within a combat situation, analyzing a new concept for transporting people and material, or evaluating a
new technology to detect stealthy targets. The games are facilitated by large screen displays and a bank
of computers. The geographic displays are realistic, derived from detailed maps of the globe available on
the Internet and from military sources. Teams are led by officers but include civilians engaged in defense
programs. A complex war game may last from a day to several weeks. The experience is highly
enlightening to both military and civilian participants. Short of actual operational experience, such war
games are the best means for acquiring an appreciation of the operational environment and mission
needs, which are important ingredients in systems engineering.
Lastly, government organizations and alliances conduct geopolitical games to assess international
engagement strategies. These types of games tend to be complex as the dimensions of interactions can
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 16/56


===== C11 page 17 =====
11/19/26, 1:34 PM zyBooks
become quite large. For example, understanding national reactions to a country's policy actions involves
diplomatic, intelligence, military, and economic ramifications, known by the acronym DIME. Also, because
interactions are complex, standard simulation types may not be adequate to capture the realm of actions
that a nation might take. Therefore, sophisticated simulations are developed specifically to model various
components of a national entity. These components are known as agents.
System effectiveness simulation
During the concept exploration and concept definition phases of system development, the effort is
focused on the comparative evaluation of different system capabilities and architectures. The objective is
first to define the appropriate system performance requirements and then to select the preferred system
concept to serve as the basis for development. A principal vehicle for making these decisions is the use of
computer system effectiveness simulations, especially in the critical activity of selecting a preferred
system concept during concept definition. At this early point in the system life cycle, there is neither time
nor resources to build and test all elements of the system. Further, a well-designed simulation can be used
to support the claimed superiority of the system concept recommended to the customer. Modern
computer display techniques can present system operation in realistic scenarios.
The design of a simulation of a complex system that is capable of providing a basis for comparing the
effectiveness of candidate concepts is a prime systems engineering task. The simulation itself is likely to
be complex in order to reflect all the critical performance factors. The evaluation of system performance
also requires the design and construction of a simulation of the operational environment that realistically
challenges the operational system's capabilities. Both need to be variable to explore different operational
scenarios, as well as different system features.
Mission simulation
The objective of the simulations referred to as mission simulations is focused on the development of the
operational modes of systems rather than on the development of the systems themselves. Examples of
such simulations include the conduct of air traffic control, the optimum trajectories of space missions,
automobile traffic management, and other complex operations.
For example, space missions to explore planets, asteroids, and comets are preceded by exhaustive
simulations of the launch, orbital mechanics, terminal maneuvers, instrument operations, and other vital
functions that must be designed into the spacecraft and mission control procedures. Before design
begins, an analytical foundation using simulation techniques is developed.
Such simulations model the vehicles and their static and dynamic characteristics, the information
available from various sensors, and significant features of the environment and, if appropriate, present
these items to the system operator's situation displays mimicking what they would see in real operations.
The simulations can be varied to present a variety of possible scenarios, covering the range of expected
operational situations. Operators may conduct "what-if" experiments to determine the best solution, such
as a set of rules, a safe route, an optimum strategy, or whatever the operational requirements call for.
Some applications of simulations may include the transportation sector. An initial concept is proposed to
add capacity to freeways and exits, so the engineers develop a model to evaluate individual driver
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 17/56


===== C11 page 18 =====
11/19/26, 1:34 PM zyBooks
operations and behavior to the new concept, in order to decide whether the concept is feasible or not.
Additional capability may be evaluated that include intelligent transportation systems (ITS), where wireless
communication between vehicles and ground stations can influence traffic flow, work zones, and future
vehicle communication features.
Physical simulation
Physical simulations model the physical behavior of system elements. They are primarily used in system
development during the engineering development stage to support systems engineering design. They
permit the conduct of simulated experiments that can answer many questions regarding the fabrication
and testing of critical components. They are dynamic, deterministic, and continuous.
The design of all high-performance vehicles - land, sea, air, or space - depends critically on the use of
physical simulations. Simulations enable the analyst and designer to represent the equations of motion of
the vehicle, the action of external forces, such as lift and drag and the action of controls, whether manual
or automated. As many experiments as may be necessary to study the effects of varying conditions or
design parameters may be conducted. Without such tools the development of modern aircraft, missiles,
and spacecraft would not have been practicable. Physical simulations do not eliminate the need for
exhaustive testing, but they are capable of studying a great variety of situations and of eliminating all but a
few alternative designs. The savings in development time can be enormous.
Examples: aircraft, automobiles, space vehicles, and healthcare.
Few technical problems are as complicated as the design of high-speed aircraft. The aerodynamic forces
are quite nonlinear and change drastically in going between subsonic and supersonic regimes. The
stresses on airplane structures can be extremely high, resulting in flexure of wings and control surfaces.
There are flow interference effects between the wings and tail structure that depend sharply on altitude,
speed, and flight attitude. Simulation permits all of these forces and effects to be realistically represented
in 6-degree-of-freedom models (three position and three rotation coordinates).
The basic motions of an automobile are, of course, far simpler than those of an aircraft. However, modern
automobiles possess features that call on very sophisticated dynamic analysis. The control dynamics of
antilock brakes are complex and critical, as are those of traction control devices. The action of airbag
deployment devices is even more critical and sensitive. Being intimately associated with passenger safety,
these devices must be reliable under all expected conditions. Here again simulation is an essential tool.
Without modern simulation there would be no space program, as we know it. The task of building a
spacecraft and booster assembly that can execute several burns to put the spacecraft into orbit - which
can survive launch, deploy solar panels and antennae, control its attitude for reasons of illumination,
observation, or communication, and perform a series of experiments in space - would simply be
impossible without a variety of simulations. The Apollo program would never have been attempted, much
less succeeded, if the power of computer simulations had not been available. And certainly one of the
most dramatic uses of simulation was that which brought Apollo 13 safely home after an explosion in its
oxygen-generating system, which nearly crippled it fatally. The international space station program
achieved remarkable sustainability as each mission was simulated and rehearsed to near perfection.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 18/56


===== C11 page 19 =====
11/19/26, 1:34 PM zyBooks
The healthcare industry uses physical simulations in numerous aspects of their job. Medical simulation
mannequins are lifelike representations of humans that students can practice procedures and record data
based on their actions. The simulators can also respond based on the students actions, such as having
seizures, bleeding, and realistic sounds to provide real-time feedback. Other simulations include high-
fidelity surgery for training special operations medics.
Hardware-in-the-loop simulation
This is a form of physical simulation in which actual system hardware is coupled with a computer-driven
simulation. An example of such a simulation is a missile homing guidance facility. For realistic
experiments of homing dynamics, such a facility is equipped with microwave absorbing materials,
moveable radiation sources, and actual seeker hardware. This constitutes a dynamic "hardware-in-the-
loop (HWIL)" simulation, which realistically represents a complex environment.
Some examples of HWIL may include the automotive industry, where various car components may be
hooked up to the simulation to evaluate their capability. Some examples may include car processors, car
batteries, electrical loads, and data communications within the car. By using prototype components,
designers can determine if the requirements are satisfied and how much capacity (such as electrical
power) resides within the entire vehicle as additional components are added.
Engineering simulation
At the component and subcomponent level, there are engineering tools that are extensions of
mathematical models, described in the previous section. These are primarily used by design specialists,
but their capabilities and limitations need to be understood by systems engineers in order to understand
their proper applications.
Electronic circuit design is no longer done by cut-and-try methods using breadboards. Simulators can be
used to design the required functionality, test it, and modify it until the desired performance is obtained
Tools exist that can automatically document and produce a hardware version of the circuit
Similarly, the structural analysis of complex structures such as buildings and bridges can be done with the
aid of simulation tools. This type of simulation can accommodate the great number of complicated
interactions among the mechanical elements that make up the structure, which are impractical to
accomplish by analysis and testing.
Environmental simulation
Environmental simulations are primarily used in system development during engineering test and
evaluation. They are a form of physical simulation in which the simulation is not of the system but of
elements of the system's environment. The majority of such simulations are dynamic, deterministic, and
discrete events,
This category is intended to include simulation of (usually hazardous) operating environments that are
difficult or unduly expensive to provide for validating the design of systems or system elements or that are
needed to support system operation. Some examples follow.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 19/56


===== C11 page 20 =====
11/19/26, 1:34 PM zyBooks
Mechanical stress testing.
System or system elements that are designed to survive harsh environments during their operating life,
such as missiles, aircraft systems, spacecraft, and so on, need to be subjected to stresses simulating
such conditions. This is customarily done with mechanical shake tables, vibrators, and shock testing.
Crash testing.
To meet safety standards, automobile manufacturers subject their products to crash tests, where the
automobile body is sacrificed to obtain data on the extent to which its structural features lessen the injury
suffered by the occupant. This is done by use of simulated human occupants, equipped with extensive
instrumentation that measures the severity of the blow resulting from the impact. The entire test and test
analysis are usually computer driven.
Wind tunnel testing.
In the development of air vehicles, an indispensable tool is an aerodynamic wind tunnel. Even though
modern computer programs can model the forces of fluid flow on flying bodies, the complexity of the
behavior, especially near the velocity of sound, and interactions between different body surfaces often
require extensive testing in facilities that produce controlled airflow conditions impinging on models of
aerodynamic bodies or components. In such facilities the aerodynamic model is mounted on a fixture that
measures forces along all components and is computer controlled to vary the model angle of attack,
control surface deflection, and other parameters and to record all data for subsequent analysis.
As noted in the discussion of scale models, analogous simulations are used in the development of the
hulls and steering controls of surface vessels and submersibles, using water tunnels and tow tanks.
PARTICIPATION . H
Ja 11.5.2: Environmental simulations. []
Which statement about different types of J
environmental simulations is correct?
o Crash testing is designed to
survive harsh environments.
Wind tunnel testing is often useful
QO for visualizing the interior of
enclosed spaces.
Mechanical stress testing is done
O with shake tables, vibrators, and
shock testing.
Virtual reality simulation
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 20/56


===== C11 page 21 =====
11/19/26, 1:34 PM zyBooks
The power of modern computers has made it practical to generate a three-dimensional visual
environment of a viewer that can respond to the observer's actual or simulated position and viewing
direction in real time. This is accomplished by having all the coordinates of the environment in the
database, recomputing the way it would appear to the viewer from his or her instantaneous position and
angle of sight, and projecting it on a screen or other display device usually mounted in the viewer's
headset. Some examples of the applications of virtual reality simulations are briefly described next.
Spatial simulations.
A spatial virtual reality simulation is often useful when it is important to visualize the interior of enclosed
spaces and the connecting exits and entries of those spaces. Computer programs exist that permit the
rapid design of these spaces and the interior furnishings. A virtual reality feature makes it possible for an
observer to "walk" through the spaces in any direction. This type of model can be useful for the preliminary
designs of houses, buildings, control centers, storage spaces, parts of ships, and even factory layouts. An
auxiliary feature of this type of computer model is the ability to print out depictions in either two-
dimensional or three-dimensional forms, including labels and dimensions.
Spatial virtual simulations require the input to the computer of a detailed three-dimensional description of
the space and its contents. Also, the viewing position is input into the simulation either from sensors in the
observer's headset or directed with a joystick, mouse, or other input device. The virtual image is computed
in real time and projected either to the observer's headset or on a display screen. Figure 11.5.1 illustrates
the relationship between the coordinates of two sides of a room with a bookcase on one wall, a window
on the other, and a chair in the corner and a computer-generated image of how an observer facing the
corner would see it.
Figure 11.5.7: Virtual reality simulation.
Plan view Observer's view
Chair Window
Oooo)
QQ, :
* 4 —T |
Field 11
f \
Lo (IT I
Book | - “oo I -—
Es iia nN) (TI & —L
ne MII
Dhan Position,
3D room Cs py Projected
coordinates EY image
Computed
Stored — observer
coordinates image
Virtual reality software
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 21/56


===== C11 page 22 =====
11/19/26, 1:34 PM zyBooks
Virtual reality simulations can be applicable to many domains. Agriculture applications can evaluate how
well crop yields can be influenced by fertilization techniques, environmental conditions, and use of
different systems. Civil engineering can augment their education with computer-aided design (CAD) to
assist with construction and rehabilitation projects in order to assist with project planning before moving
on-site. Transportation applications can evaluate transportation planning, pedestrian movement, and
bicycle-vehicle interactions and flow.
Video games.
Commercial video games present the player with a dynamic scenario with moving figures and scenery
that responds to the player's commands. In many games the display is fashioned in such a way that the
player has the feeling of being inside the scene of the action, rather than a spectator.
Battlefield simulation.
A soldier on a battlefield usually has an extremely restricted vision of the surroundings, enemy positions,
other forces, and so on. Military departments are actively seeking ways to extend the soldier's view and
knowledge by integrating the local picture with situation information received from other sources through
communication links. Virtual reality techniques are expected to be one of the key methods of achieving
these objectives of situational awareness.
Development of system simulations
As may be inferred from this section, the several major simulations that must be constructed to support
the development of a complex system are complex in their own right. System effectiveness simulations
have to not only simulate the system functionality but also realistically simulate the system environment.
Furthermore, they have to be designed so that their critical components may be varied to explore the
performance of alternative configurations.
In major new programs the use of various simulations may well account for a substantial portion of the
total cost of the system development. Further, the decisions on the proper balance between simulation
fidelity and complexity require a thorough understanding of the critical issues in system design, technical
and program risks, and the necessary timing for key decisions. In the absence of careful analysis and
planning, the fidelity of simulations is likely to be over-specified, in an effort to prevent omissions of key
parameters. The result of overambitious fidelity is the extension of project schedules and exceeding of
cost goals. For these reasons, the planning and management of the system simulation effort should be an
integral part of systems engineering and be reflected in management planning.
Often the most effective way to keep a large simulation software development within bounds is to use
iterative prototyping. In this instance, the simulated system architecture is organized as a central structure
that performs the basic functions, which is coupled to a set of separable software modules representing
the principal system operational modes. This permits the simulation to be brought to limited operation
quickly, with the secondary functions added, as time and effort are available.
Simulation verification and validation
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 22/56


===== C11 page 23 =====
11/19/26, 1:34 PM zyBooks

Because simulations serve an essential and critical function in the decision making during system

development, it is necessary that their results represent valid conclusions regarding the predicted behavior

of the system and its key elements. To meet this criterion, it must be determined that they accurately
represent the developer's conceptual description and specification (verification) and are accurate
representations of the real world, to the extent required for their intended use (validation).

The verification and validation of key simulations must, therefore, be an integral part of the total system

development effort, again under the direction of systems engineering. in the case of new system

effectiveness simulations, which are usually complex, it is advisable to examine their results for an
existing (predecessor) system whose effectiveness has been previously analyzed. Another useful
comparison is with the operation of an older version of the simulation, if one exists.

Every simulation that significantly contributes to a system development should also be documented to the

extent necessary to describe its objectives, performance specifications, architecture, concept of operation,

and user modes. A maintenance manual and user guide should also be provided.

The above actions are sometimes neglected to meet schedules and in competition with other activities.

However, while simulations are not usually project deliverables, they should be treated with equal

management attention because of their critical role in the success of the development.

Even though a simulation has been verified and validated, it is important to remember that it is necessarily

only a model, that is, a simplification and approximation to reality. Thus, there is no such thing as an

absolutely validated simulation. In particular, it should only be used for the prescribed application for which
it has been tested. It is the responsibility of systems engineering to circumscribe the range of valid
applicability of a given simulation and to avoid unwarranted reliance on the accuracy of its results.

Despite these cautions, simulations are absolutely indispensable tools in the development of complex

systems.

PARTICIPATION Lo . - . . .

ACTIVITY 11.5.3: Simulation verification and validation []
Which statement regarding verification and OJ
validation (V&V) is correct?

Simulations should accurately

QO represent the user's conceptual
description and specification.

o V&V is an integral part of the total
system development effort.

o Simulations must be documented
only when they fail to contribute.

https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 23/56


===== C11 page 24 =====
11/19/26, 1:34 PM zyBooks
11.6 Trade-off analysis
Performing a trade-off is what we do whenever we make a decision, large or small. When we speak, we
subconsciously select words that fit together to express what we mean, instinctively rejecting alternative
combinations of words that might have served the purpose, but not as well. At a more purposeful level, we
use trade-offs to decide what to wear to a picnic or what flight to take on a business trip. Thus, all decision
processes involve choices among alternative courses of action. We make a decision by comparing the
alternatives against one another and choosing the one that provides the most desirable outcome.
In the process of developing a system, hundreds of important systems engineering decisions have to be
made, many of them with serious impacts on the potential success of the development. Those cases in
which decisions have to be approved by management or by the customer must be formally presented,
supported by evidence attesting to the thoroughness and objectivity of the recommended course of
action. In other cases, the decision only has to be convincing to the systems engineering team. Thus, the
trade-off process needs to be tailored to its ultimate use. To differentiate a formal trade-off study intended
to result in a recommendation to higher management from an informal decision aid, the former will be
referred to as a "trade-off analysis" or a "trade study," while the latter will be referred to as simply a "trade-
off." The general principles are similar in both cases, but the implementation is likely to be considerably
different, especially with regard to documentation.
Basic trade-off principles
The steps in a trade-off process can be compared to those characterizing the systems engineering
methodology, as used in the system concept definition phase for selecting the preferred system concept
to meet an operational objective. The basic steps in the trade-off process at any level of formality are the
following (corresponding steps in the systems engineering methodology are shown in parentheses).
Defining the objective (requirements analysis).
The trade-off process must start by defining the objectives for the trade study itself. This is carried out by
identifying the requirements that the solution (i.e. the result of the decision) must fulfill. The requirements
are best expressed in terms of measures of effectiveness (MOE), as quantitatively as practicable, to
characterize the merits of a candidate solution.
Identification of alternatives (concept exploration).
To provide a set of alternative candidates, an effort must be made to identify as many potential courses of
action as will include all promising candidate alternatives. Any that fail to comply with an essential
requirement should be rejected.
Comparing the alternatives (concept definition).
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 24/56


===== C11 page 25 =====
11/19/26, 1:34 PM zyBooks
To determine the relative merits of the alternatives, the candidate solutions should be compared with one
another with respect to each of their MOEs. The relative order of merit is judged by the cumulative rating
of all the MOEs, including a satisfactory balance among the different MOEs.
Sensitivity analysis (concept validation).
The results of the process should be validated by examining their sensitivity to the assumptions. MOE
prioritization and candidate ratings are varied within limits reflecting the accuracy of the data. Candidates
rated low in only one or two MOEs should be reexamined to determine whether this result could be
changed by a relatively straightforward modification. Unless a single candidate is clearly superior, and the
result is stable to such variations, further study should be conducted
PARTICIPATION .
ACTIVITY 11.6.1: Trade-off principles. []
What are the basic trade-off principles? OJ
Defining objectives, comparing
OQ thetests, and conducting a
sensitivity analysis
Comparing the alternatives,
QO identifying the alternatives, and
conducting a sensitivity analysis
Conducting a sensitivity analysis,
QO defining the architecture, and
identifying alternatives
Formal trade-off analysis and trade studies
As noted above, when trade-offs are conducted to derive and support a recommendation to management,
they must be performed and presented in a formal and thoroughly documented manner. As distinguished
from informal decision processes, trade-off studies in systems engineering should have the following
characteristics:

1. They are organized as defined processes. They are carefully planned in advance, and their objective,
scope, and method of approach are established before they are begun.

2. They consider all key system requirements. System cost, reliability, maintainability, logistic support,
growth potential, and so on should be included. Cost is frequently handled separately from other
criteria. The result should demonstrate thoroughness.

3. They are exhaustive. Instead of considering only the obvious alternatives in making a systems
engineering decision, a search is made to identify all options deserving consideration to ensure that
a promising one is not inadvertently overlooked. The result should demonstrate objectivity.

https://leam. zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/1/print 25/56


===== C11 page 26 =====
11/19/26, 1:34 PM zyBooks
4. They are semiquantitative. While many factors in the comparison of alternatives may be only
approximately quantifiable, systems engineering trade-offs seek to quantify all possible factors to
the extent practicable. In particular, the various MOEs are prioritized relative to one another in order
that the weighting of the various factors achieves the best balance from the standpoint of the
system objectives. All assumptions must be clearly stated.
5. They are thoroughly documented. The results of systems engineering trade-off analyses must be
well documented to allow review and to provide an audit trail should an issue need reconsideration.
The rationale behind all weighting and scoring should be clearly stated. The results should
demonstrate logical reasoning.
A formal trade study leading to an important decision should include the steps described in the following
paragraphs. Although presented linearly, many overlap and several can be, and should be, coupled
together in an iterative subprocess.
Step 1: Definition of the objectives.
To introduce the trade study, the objectives must be clearly defined. These should include the principal
requirements and should identify the mandatory ones that all candidates must meet. The issues that will
be involved in selecting the preferred solution should also be included. The objectives should be
commensurate with the phase of system development. The operational context and the relationships to
other trade studies should be identified at this time. Trade studies conducted early in the systems
development cycle are typically conducted at the system level and higher. Detailed component-level trade
studies are conducted later, during engineering and implementation phases. Linking the objectives of the
trade study to system requirements can also provide some additional traceability and guidance to
developing the objectives.
Step 2: Identification of viable alternatives.
As stated previously, before embarking on a comparative evaluation, an effort should be made to define
several candidates to ensure that a potentially valuable one is not overlooked. A useful strategy for finding
candidate alternatives is to consider those that maximize a particularly important characteristic. It is
suggested to consider candidates based on the following:
* The predecessor system as a baseline
+ Technological advances
* Innovative concepts
* Hybrid combinations of systems
+ Candidates suggested by interested parties
In selecting alternatives, no candidate should be included that does not meet the mandatory requirements,
unless it can be modified to qualify. However, keep the set of mandatory requirements small. Sometimes,
an alternative concept that does not quite meet a mandatory requirement, but is superior in other
categories, or results in significant cost savings, is rejected because it does not reach a certain threshold
Ensure that all mandatory requirements truly are mandatory - and not simply someone's guess or wish
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 26/56


===== C11 page 27 =====
11/19/26, 1:34 PM zyBooks
Factors to consider in developing the set of alternatives are the following:

* There is never a single possible solution. Complex problems can be solved in a variety of ways and
by a variety of implementations. In our experience, we have never encountered a problem with one
and only one solution.

* Finding the optimal solution is rarely worth the effort. In simple terms, systems engineering can be
thought of as the art and science of finding the "good enough" solution. Finding the mathematical
optimum is expensive and many times near impossible.

+ Understand the discriminators among alternatives. Although the selection criteria are not chosen at
this step (this is the subject of the next step), the systems engineer should have an understanding of
what discriminates alternatives. Some discriminators are obvious and exist regardless of the type of
system you are developing: cost, technical risk, reliability, safety, quality. Even if some of these
cannot be quantified yet, a basic notion of how alternatives discriminate within these basic
categories will enable the culling of alternatives to a reasonable quantity.

+ Remain open to additional solutions surfacing during the trade study. This step is not forgotten once
an initial set of alternatives has been identified. Many times, even near the end of the formal trade
study, addition options may emerge that hold promise. Typically, a new option arises that combines
the best features of two or more original alternatives. Many times, identifying these alternatives is
not possible, or at least difficult, early in the process.

Staged process.

This step tends to occur in discrete stages. Initially, a large number and variety of alternatives should be
considered. Brainstorming is one effective method of capturing a variety of alternatives, without evaluating
their merits. Challenge participants to think "out of the box" to ensure that no option is overlooked. And
while some ridiculous ideas are offered, this tends to stimulate thinking on other plausible options. This
set is not our final set of alternatives, of course. It needs to be reduced.

As long as there are more than three to five potential alternatives, it is suggested that the staged approach
be continued, culling the set down to a manageable set. The process of reducing alternatives generally
follows a rank-ordering process, rather than quantitative weighing and scoring, to weed out less desirable
candidates. Options can be dismissed due to a variety of reasons: cost, technological feasibility, safety,
manufacturability, operational risk, etc. This process may also uncover criteria that are not useful
differentiators. Follow-on stages would focus on a few candidates that include likely candidates. These
would be subjected to a much more thorough analysis as described below.

Remember to document the choices and reasoning behind the decision. Include the specifications for the
alternatives to make the trade-off as quantitative as possible. The result of this multistage process is a
reasonable set of alternatives that can be evaluated formally and comprehensively.

Step 3: Definition of selection criteria.

The basis of differentiating between alternative solutions is a set of selection criteria to be chosen from
and referenced to the requirements that define the solution. Each criterion must be an essential attribute
of the product, expressed as a MOE, related to one or more of its requirements. It is desirable that it be
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 27/56


===== C11 page 28 =====
11/19/26, 1:34 PM zyBooks
quantifiable so that its value for each alternative may be derived objectively. Cost is almost always a key
criterion in determining the ultimate decision, although the systems engineer can evaluate the alternatives
on a purely technical merit and then compare all alternatives with cost. Reliability and maintainability are
also usually important characteristics; but they must be quantified. In the case of large systems, size,
weight, and power requirements can be important criteria. In software products ease of use and
supportability are usually important differentiators.
Characteristics that are possessed by all candidates to a comparable degree do not serve to distinguish
among them and hence should not be used, because their inclusion only tends to obscure the significant
discriminators. Also, two closely interdependent characteristics do not contribute more discrimination
than can be obtained by one of them with appropriate weighting. The number of criteria used in a
particular formal trade study can vary widely but usually ranges between 6 and 10. Fewer criteria may not
appear convincing of a thorough study. More criteria tend to make the process unwieldy without adding
value.
Step 4: Assignment of weighting factors to selection criteria.
In a given set of criteria, not all of them are equally important in determining the overall value of an
alternative. Such differences in importance are taken into account by assigning each criterion a "weighting
factor" that magnifies the contribution of the most critical criteria, that is, those to which the total value is
the most sensitive, in comparison with the less critical. This procedure often turns out to be troublesome
to carry out, because many, if not most of the criteria, are incommensurable, such as cost versus risk or
accuracy versus weight. Also, judgments of relative criticality tend to be subjective and often depend on
the particular scenario used for the comparison.
Several alternative weighting schemes are available. All of them should engage domain experts to help
with the decisions. Perhaps the simplest is to assign weights from 1 to n (with n having the greatest
contribution). Although subjective, the criteria are measured relative to each other (as opposed to an
absolute measure). A disadvantage with using the typical 1-n scheme is that people tend to group around
the median, in this case (1 +n)/2. For example, using a 1-5 scale may really be using a 1-3 scale since
many will simply not use 1 and 5 often. Other times, people tend to rate all criteria high, either a 4 or 5 -
resulting in the equivalent of using 1-2.
Adding some objectivity requires a trade-off decision in and of itself when assigning weights. For instance,
we could still use the 1-5 scale but use a maximum number of weighting points - i.e. the sum of all of the
weights must not exceed a maximum value. A good starting maximum sum might be to take the sum of
all average weights:
MaxSum — (MaxWeight - MinWeight) n
where
* MaxSum is the total number of weighting points to be allocated,
+ MaxWeight is the greatest weight allowed,
* MinWeight is the least weight allowed, and
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 28/56


===== C11 page 29 =====
11/19/26, 1:34 PM zyBooks
* nis the number of criteria.
Thus, this scheme holds the average weight as a constant. If the engineer (or stakeholders, depending on
who is weighting the criteria) wants to weight a criterion higher, then one must reduce the weight of
another criterion. Keep in mind, however, with any subjective weighting scheme (any scheme that uses "1
ton"), you are making assumptions about the relative importance. A "5" is five times as relevant as a "1."
These numbers are used in the calculations to compare alternatives. Make sure the scheme is
appropriate!
If more mathematical accuracy is desired, the weights could be constrained to sum to 1.0. Thus, each
weighting would be a number between 0 and 1.0. This scheme has some mathematical advantages that
will be described later in this chapter. One logical advantage is that weightings are not constrained to
integers. If one alternative is 50% more important than another, this scheme can represent that
relationship; integers cannot. When using spreadsheets for the calculations, be sure not to allow too many
significant figures! The credibility of the engineering judgment would fall quickly.
Another way of quantitative development of weighting is using the analytical hierarchy process (AHP). This
method has been broadly used in the community and serves as a way to elicit stakeholder preferences on
the various criteria. The principles of AHP are with the pair-wise comparison of criteria: the stakeholders
are able to more succinctly determine the relative value or importance between only two criteria. A relative
comparison is performed between criteria A and B. Criteria A and B can either be deemed equal
importance (1), criteria A can be deemed somewhat more important than criteria B (3), or criteria A can be
deemed significantly more important than criteria B (5). Conversely, criteria B can be deemed somewhat
less important than criteria B (1/3), or criteria A can be deemed significantly less important than criteria B
(1/5). Note the symmetry between the values - the reciprocal value (1/value) is presumed to be true: if Ais
somewhat more important than B (3), then B is presumed to be somewhat less important than A (1/3)
The reader can see that this is a simple 5-point scale; if additional information or fidelity of reasoning is
used, a 7- or 9-point scale may be used as well. Take note to document the reasoning why each of the pair-
wise comparisons were performed, so as to provide some documentation in case the trade study
weighting gets challenged or is desired to recreate the weighting.
To summarize, deciding on a weighting scheme is important. Careful thinking about the types of relative
importance of alternatives is required. Otherwise, the engineer can inadvertently bias the results without
knowing.
Step 5: Assignment of value ratings for alternatives.
This step can be confusing to many people. You may ask, why can't we simply measure the criteria values
for each alternative at this point and use those values in our comparison? Of course, we could; but it
becomes hard to compare the alternatives without integrating the criteria in some manner. Each criterion
may use different units; so how does the systems engineer integrate multiple criteria together to gain an
understanding of an overall value assessment for each alternative? We cannot combine measures of area
(square feet) with velocity (feet per second), for example. And what if a criterion is impossible to measure?
Does that mean subjective criteria are simply not used? In fact, subjective criteria are used in system
development frequently (though usually in combination with objective criteria). Thus, we need a method to
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 29/56


===== C11 page 30 =====
11/19/26, 1:34 PM zyBooks
combine criterion together without trying to integrate units that are different. Basically, we need an
additional step beyond measuring criterion values for each alternative. We need to assign an effectiveness
value.
There are several methods of assigning a value for each criterion to each alternative. Each has its own set
of advantages and attributes. And the method ultimately used may not be a choice for the systems
engineer, depending on what data can be collected. Three basic options are available: (i) the subjective
value method, (ii) the step function method, and (iii) the utility function method
The first method relies on the systems engineer's subjective assessment of the alternative, relative to each
criterion. The latter two methods use actual measurements and translate the measurement to a value. For
example, if volume is a criterion with cubic feet as the unit, then each alternative would be measured
directly - what is the volume that each alternative fills, in cubic feet? Combinations of the three methods
are also frequently used.
Subjective value method.
When this method is chosen, the procedure begins with a judgment of the relative utility of each criterion
on a scale analogous to student grading, say, 1-5. Thus, 1 = poor, 2 = fair, 3 = satisfactory, 4 = good, 5 =
superior. (A candidate that fails a criterion may be given a zero, or even a negative score if the scores are
to be summed, to ensure that the candidate will be rejected despite high scores on other criteria.) This is
the effectiveness value for each criterion/alternative pair. The score assigned to the contribution of a given
criterion to a specific candidate is the product of the weight assigned to the criterion and the assigned
effectiveness value of the candidate in meeting the criterion.
An example would be to examine processing stations typically found at the entrance of a building. Four
example criteria would be waiting time, throughput, staff workload, and footprint of the station. The
weighting should equal to one. In this example, we may subjectively assign weights to each of the criteria,
as we determine that waiting time is the most important (50%), followed by throughput (30%), staff
workload (15%), and finally the station footprint (5%). Note that the weights should equal to 100% and are
subjectively determined. The score would then equal the product of weight x value. In this example, the
wait time may be good (4), throughput satisfactory (3), workload fair (2), and footprint superior (5). See
Table 11.6.1 with the generic example and scoring for each criteria.
Table 11.6.1: Weighted sum integration of selection criteria.
For each alternative
Selection criteria Weights Value Score = weight x value
1 0.5 4 0.5x4=2
2 0.3 3 0.3x3=0.9
3 0.15 2 015x2=03
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 30/56


===== C11 page 31 =====
11/19/26, 1:34 PM zyBooks
For each alternative
Selection criteria Weights Value Score = weight x value
4 0.05 5 0.05x5=0.25
Actual measurement method.
If a more objective effectiveness rating is desired (more than "poor/fair/satisfactory/good/superior"), and
alternatives could be measured for each criterion, then a simple mathematical step function could be
constructed that translates an actual measurement into an effectiveness value. The systems engineer still
needs to define this function and what value will be assigned to what range of measurements. Using our
example of volume as a criterion, we could define a step function that assigns an effectiveness value to
certain levels of volume. Assuming lesser volume is better effectiveness,
Volume (ft3) Value
0-2.0 5
2.01-3.0 4
3.01-4.0 8
4.01-5.0 2
>5.0 1
If an alternative fills 3.47 ft3 of volume, it would be given an effectiveness value of 3. Keep this concept in
mind as we will use something similar with our next method
Utility function method.
A refinement of the second approach is to develop a utility function for each criterion, which relates its
measurable performance to a number between zero and one. Each criterion is measured, just as in the
second method. But instead of allocating subjective values, a utility function is used to map each
measurement to a value between zero and one.
Advantages to this method over the second are mathematical. As in using a utility function for weights (i.e.
summing the weights to one), using utility functions places all criteria on an equal basis - the effectiveness
of each criterion is constrained to a number between zero and one. Furthermore, if utility functions are
used, mathematical properties of utility functions can be utilized. These are described in the next section.
Figure 11.6.1 illustrates some examples of utility functions. A utility function can be continuous (curve 1),
exponential (curve 2), nonlinear where it flattens out at a local maximum (curve 3), or discrete like a stair
step (curve 4).
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 31/56


===== C11 page 32 =====
11/19/26, 1:34 PM zyBooks
Figure 11.6.1: Candidate utility functions.
Criteria 1 utility function Criteria 2 utility function
o| | gl |
gl 8)
z| | Z|
5) | 5 |
Jd I ¥ J
Criteria 1 score Criteria 2 score
Criteria 3 utility function Criteria 4 utility function
[ E ]
| .F
2 gr 1
§| Loar
Citera3scoe © Crteradscore
Utility functions can be developed in several ways. The first may be to consult subject matter experts
(SME) and use scenario-based examples to derive how valuable the criteria are to completing the mission.
This may also require some decomposition of the scenario to isolate the technical details. In the following
trade study, patient processing stations are evaluated for several criteria: total waiting time, station
footprint, number of staff required, and patient throughput. We may consult SME to determine the overall
value of the criteria, such as overall waiting time, and find discrete times and values based on experience.
In this case, there may be some diminishing returns, so as waiting time increases over 10 minutes, the
value becomes less and less - see Figure 11.6.2 as an example. Other means of calculating utility
functions may involve simulation or analysis to determine the values, again requiring some SME
assessment of the values.
ny TN 11.6.2: Utility functions. []
What are the different utility function OJ
shapes?
QO Linear, stair step, and waterfall
O Exponential, stair step, and linear
o Continuous, differential, and
nonlinear
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 32/56


===== C11 page 33 =====
11/19/26, 1:34 PM zyBooks
Figure 11.6.2: Example utility function for waiting times.
Utility function for waiting time
1
09
08
@ 07
3 06
2 05
£ 04
2 034
0.2
0.1
0+ . . .
0 10 20 30 40 50 60
Overall waiting time (minutes)
Step 6: Calculating comparative scores.
The conventional method for combining the scores for the several alternatives is to calculate the sum of
the weighted scores for each criterion to produce a total score. The candidate with the greatest summed
value is judged to be the best candidate given the selection criteria and weightings, provided the score of
the next highest alternative is statistically lower:
Alternative total score = wv; + waz + W3vs + Wavy
This process is simple to implement, but lumping together the scores of the individual criteria tends to
obscure factors that may be more important than initially supposed. For example, a candidate may receive
a very low score on an essential MOE and high scores on several others. This lack of balance should not
be obscured. It is strongly recommended that in addition to presenting the total scores, a graph of the
criteria profile for each candidate be also included. Figure 11.6.3 presents a notional example of a criteria
profile for three alternatives.
Figure 11.6.3: Criteria profile.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 33/56


===== C11 page 34 =====
11/19/26, 1:34 PM zyBooks
i Alt-1 £=15
5 il At2T=13
g Alt-3%=9
ig 4 Az B
@
3 = 3 [ @ ®
=) Alt-3
2 2 Oo (o] Lo]
1
A B G o
Criteria
Deciding which alternative among the three is best is difficult since Alternative 1 scores very low on
criterion D but very high on criteria A, B, and C. Is this significant? If only the weighted sums are used, then
Alt-1 would be the best candidate (with a sum of 5+5+4 +1 = 15). In its purest form, Alt-1 is selected due
to its greatest weighted sum; but as always, numbers do not tell the whole story; we need analysis
Step 7: Analyzing the results.
Because of the necessary reliance on qualitative judgments and the incommensurable nature of many of
the criteria, the results of a trade study should be subjected to critical scrutiny. This process is especially
important when the two or three top scores are close together and do not produce a decisive winner.
An essential step in analyzing the results is to examine the individual candidate profiles (scores for each
criterion). Candidates that score poorly on one or more criteria may be less desirable than those with
satisfactory scores in all categories. Cost is another factor that needs to be considered separately.
The conventional method of summing the individual scores is simple to use but has the unfortunate
characteristic of underemphasizing low scores. A technique that does not suffer from this defect is to
derive the composite score for a candidate by calculating the product (or geometric mean), rather than the
sum, of the individual scores for the several criteria. If a candidate scores a zero on any criterion, the
product function will also be zero, rejecting the alternative. An equivalent variant with the same property is
to sum the logarithms of the individual scores.
A conventional approach to testing the robustness of trade study results is called "sensitivity analysis."
Sensitivity analysis tests the invariance of the results to small changes in the individual weighting factors
and scores. Because of uncertainties in the assignment of weighting and scores, substantial variations
(20-30%) should be considered. A preferred approach is to sequentially set each criterion equal to zero and
recalculate the study. When such variations do not change the initial top choice, the procedure builds
confidence in the result of the analysis.
An additional sensitivity test is to consider if there are important criteria that have not been included in the
evaluation. Examples may be risk, growth potential, availability of support services, maturity of product or
of its supplier, ease of use, and so on. One of the alternatives may be considerably more attractive in
regard to several of such additional issues.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 34/56


===== C11 page 35 =====
11/19/26, 1:34 PM zyBooks
Trade-off analysis report.
The results of a formal trade study represent an important milestone in the development of a system or
other important operation and will contribute to decisions that will determine the future course. As such,
they have to be communicated to all principal participants, who may include customers, managers,
technical leaders, and others closely associated with the subject at issue. Such communication takes two
forms: presentations and written reports.
Both oral and written reports must contain sufficient material to fully explain the method used and the
rationale leading to the conclusions. They should include:
* A statement of the issue and requirements on the solution.
+ Adiscussion of assumptions and relationships to other components and subsystems.
* A setting of mission or operational considerations.
+ Alisting of relevant and critical system or subsystem requirements
* Adescription of each alternative selected and the key features that led to its selection.
+ An explanation of how the evaluation criteria were selected and the rationale for their prioritization
(weighting).
+ Arationale for assigning specific scores to each alternative for each criterion.
* A summary of the resulting comparison.
+ A description of the sensitivity analysis and its results.
« The final conclusion of the analysis and an evaluation of its validity.
+ Recommendation for adoption of the study results or further analysis.
* References to technical, quantitative material.
The presentation has the objective of presenting valuable information to program decision makers in order
to make informed decisions. It requires a careful balance between sufficient substance to be clear and too
much detail to be confusing. To this end, it should consist mainly of graphical displays, for which the
subject is well suited, with a minimum of word charts. On the other hand, it is essential that the rationale
for selection weighting and scoring is clear, logical, and persuasive. A copy of the comparison spreadsheet
may be useful as a handout.
The purpose of the written trade study report is not only to provide a historical record of the basis for
program decisions but also, more importantly, to provide a reference for reviewing the subject if problems
arise later in the program. It represents the documented record of the analysis and its results. Its scope
affords the opportunity for a detailed account of the steps of the study. For example, it may contain
drawings, functional diagrams, performance analysis results, experimental data, and other materials that
support the trade-off study.
Trade-off analysis example
Step 1: Definition of the objectives.
An example of a trade study is the consideration of a revised hospital processing station. This is typically
the first interaction that an incoming patient encounters when entering a healthcare facility. The illustrative
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 35/56


===== C11 page 36 =====
11/19/26, 1:34 PM zyBooks
example assumes that the legacy processing has been insufficient, resulting in long delays, overwork for
the current processing system, and delays in patients being seen. A trade study is proposed to evaluate
different processing systems in order to facilitate greater processing throughput.
Step 2: identification of viable alternatives.
There are three alternatives that are considered:
* Alternative A: Single queue, single processing station
* Alternative B: Single queue, multiple processing stations
+ Alternative C: Multiple queues, multiple processing stations
Figure 11.6.4 provides an example of the three alternatives considered.
Figure 11.6.4: Queuing alternatives.
ALA AltB AltC
Step 3: Definition of selection criteria.
The technical criteria include:
» Patient throughput, measured in # patients/h that are processed.
* Patient waiting time, measured in # of minutes.
+ Staff workload, measured in # of staff needed for patient processing.
* Footprint of station, measured in square feet for the processing center and queuing.
Step 4: assignment of weighting factors to selection criteria.
Stakeholders are consulted for calculating the relative importance for each of the criteria. Pair-wise
comparison techniques are used to calculate the weighting in Table 11.6.2, and the importance is
documented in Table 11.6.3.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 36/56


===== C11 page 37 =====
11/19/26, 1:34 PM zyBooks
Table 11.6.2: Technical criteria pair-wise comparison.
Waiting time Patient throughput Staff workload Footprint Sum Weight
Waiting time ERT 3.00 3.00 500 12.00 0.46
Patient throughput 0.33 RT 0.33 3.00 467 0.18
WAYNES
Staff workload 0.33 3.00 RT 3.00 7.33 0.28
Footprint 0.20 0.33 0.33 RC 1.87 0.07
25.87
Table 11.6.3: Technical criteria pair-wise reasoning.
Criteria A Criteria B Score Rationale
Waiting time Patient 8 Waiting time is more important than throughput
throughput
Waiting time Staff workload 8 Waiting time is more important than workload
Waiting time Footprint 5] Waiting time is much more important than
footprint
Patient Staff workload 0.33 | Workload is more important than throughput
throughput
Patient Footprint 8 Throughput is more important than footprint
throughput
Staff workload Footprint 8 Workload is more important than footprint
Step 5: Assignment of value ratings for alternatives.
We assume that the following utility functions are provided for each of the four technical criteria that were
developed partly by measurement, partly by analysis, and partly by subject matter expertise. The utility
functions are provided in Figure 11.6.5.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 37/56


===== C11 page 38 =====
11/19/26, 1:34 PM zyBooks
Figure 11.6.5: Trade study utility functions.
Utility function for waiting time Utility function for patient
1 throughput
0.9
08 1
g rr 4 0 08
2 0.5 ? 0.6
£ 4
39 =}
2 — ———
[J 0
[4] 10 20 30 40 50 60 [4] 10 20 30 40 50
Overall waiting time (minutes) Patient throughput (#patients / h processed)
Utility function for staff workload Utility function for footprint
0b 05
0.8 08
© 07 © 07
3 0.6 13 06 ~~
@ 0.5 ? 05
ll 1
> o02 202
0.1 01
[4] ™ 0 T T T
[1] 1 2 3 4 5 0 50 100 150 200 250 300
Number of staff needed for patient processing Square footage for processing center and queue
Step 6: Calculating comparative scores.
We then collect the information on each of the three alternative processing stations and calculate the
utility score based on the raw data. Alternative A's waiting time is 30 minutes; patient throughput is 10
patients/h, requires 1 staff, and takes 100 ft?. Alternative B's waiting time is 5 minutes; patient throughput
is 30 patients/h, requires 2 staff, and takes 200 ft”. Alternative C's waiting time is 10 minutes; patient
throughput is 50 patients/h, requires 3 staff, and takes 300 ft. Table 11.6.4 provides the raw data and
conversion to utility scores.
Table 11.6.4: Trade study conversion of raw data to utility scores.
Waiting Patient Staff
time Waiting throughput Patient workload Staff Footprint
raw time raw throughput raw workload raw Footprint Total
Alt 30 0.2 10 0.2 1 1 100 0.8 0.464
A
Alt 5 0.7 30 0.6 2 0.75 200 0.5 0.675
B
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 38/56


===== C11 page 39 =====
11/19/26, 1:34 PM zyBooks
Waiting Patient Staff
time Waiting throughput Patient workload Staff Footprint
raw time raw throughput raw workload raw Footprint Total
Alt 10 0.5 50 1 g 0.5 300 0 0.55
Cc
Step 7: Analyzing the results.
We can then calculate the total value of each alternative by converting the raw data to utility scores (in this
case, they range from 0 to 1) and then calculate a weighted sum by multiplying the criteria weight by the
utility score. Table 11.6.5 provides the final results of the alternatives, with the winner (alternative B)
highlighted in gray.
Table 11.6.5: Trade study final scoring.
0.46 0.18 0.28 0.07
Weighting Waiting time Patient throughput Staff workload Footprint Total
Alt A 0.2 0.2 1 0.8 0.464
Alt B 0.7 0.6 0.75 0.5 0.675
Alt C 0.5 1 0.5 0 0.55
We may also visualize the final results in either a bar chart or radar plot, shown in Figure 11.6.6. Take care
to understand your stakeholder's preferences in terms of data visualization and be able to explain the
results.
Figure 11.6.6: Trade study analysis examples.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 39/56


===== C11 page 40 =====
11/19/26, 1:34 PM zyBooks
Waiting time
1
08
’
og
7 AY
RN
y 204} a
1 ENN
CA) L
RR
Footprint - > > Patient throughput
i Py
27"
Po
r 4
’
— AltA
== ALB
=== AltC
Staff workload
Alternative scoring
CAC
EL = R— ALB
m AltA
Waiting tine. [J ———
0 02 04 0.6 08 1
Criteria score
From this case, we find that alternative B is the winner. What happens if we perform sensitivity analysis on
each of the four technical criteria - would that distinguish additional winners? In Table 11.6.6, we zero out
each weight (highlighted in gray) and reevaluate the alternatives.
Table 11.6.6: Trade study sensitivity analysis.
Weighting 0.46 0.18 0.28 0.07 Baseline
Waiting time | Patient throughput = Staff workload | Footprint = Total
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 40/56


===== C11 page 41 =====
11/19/26, 1:34 PM zyBooks
Alt A 0.2 0.2 1 0.8 0.464
Alt B 0.7 0.6 0.75 0.5 0.675
Alt C 0.5 1 0.5 0 0.55
Weighting 0 0.18 0.28 0.07 Case 1
Waiting time = Patient throughput = Staff workload = Footprint | Total
Alt A 0.2 0.2 1 0.8 0.372
Alt B 0.7 0.6 0.75 0.5 0.353
Alt C 0.5 1 0.5 0 0.32
Weighting 0.46 0 0.28 0.07 Case 2
Waiting time = Patient throughput = Staff workload | Footprint = Total
Alt A 0.2 0.2 1 0.8 0.428
Alt B 0.7 0.6 0.75 0.5 0.567
Alt C 0.5 1 0.5 0 0.37
Weighting 0.46 0.18 0 0.07 Case 3
Waiting time = Patient throughput = Staff workload = Footprint | Total
Alt A 0.2 0.2 1 0.8 0.184
Alt B 0.7 0.6 0.75 0.5 0.465
Alt C 0.5 1 0.5 0 0.41
Weighting 0.46 0.18 0.28 0 Case 4
Waiting time | Patient throughput = Staff workload | Footprint = Total
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 41/56


===== C11 page 42 =====
11/19/26, 1:34 PM zyBooks
Alt A 0.2 0.2 1 0.8 0.408
Alt B 0.7 0.6 0.75 0.5 0.64
Alt C 0.5 1 0.5 0 0.55
In the sensitivity analysis, we find that when zeroing out the "waiting time" weight, alternative A is now the
winner. Why does this happen? We can look at the utility function to see that alternative B had a very short
waiting time (five minutes) and thus scored very well in that category. As this was nearly half of the total
criteria weighting (46%), removing this value caused alternative B's overall value to drop behind alternative
A. In the other three criteria, we find that alternative B wins when their weighting is zeroed
Limitations of numeric comparisons
Any decision support method provides information to decision makers; it does not make the decision for
them. Stated another way, trade-off analysis is a valuable aid to decision making, rather than an infallible
formula for success. It serves to organize a set of inputs in a systematical and logical manner but is
wholly dependent on the quality and sufficiency of the inputs
The above trade-off example illustrates the need for careful examination of all of the significant
characteristics of a trade-off before making a final decision. It is clear that the total candidate scores in
themselves mask important information (e.g. the serious weaknesses in some of the candidates). It is
also clear that conventional sensitivity analysis does not necessarily suffice to resolve ties or test the
validity of the highest scoring candidate. The example shows that the decision among alternatives should
not be reduced to merely a mathematical exercise.
Furthermore, when, as is very often the case, the relative weightings of MOE are based on qualitative
judgments rather than objective measurements, there are serious implications produced by the
automated algorithms that compute the results. One problem is that such methods tend to produce the
impression of credibility well beyond the reliability of the inputs. Another is that the results are usually
presented to more significant figures than are warranted by the input data. Only in the case of existing
products, whose characteristics are accurately known, are the inputs truly quantitative. For these reasons,
it is absolutely necessary to avoid blindly trusting the numbers. A third limitation is that the trade-off
studies often fail to include the assumptions that went into the calculations. To alleviate the above
problems, it is important to accompany the analysis with a written rationale for the assignment of
weighting factors, rounding off the answer to the relevant number of significant figures, and performing a
sanity check on the results
Decision making
As was stated in the introduction to this section, all important systems engineering decisions should
follow the basic principles of the decision-making process. When a decision does not require a report to
management, the basic data gathering and reasoning should still be thorough. Thus, all decisions, formal
and informal, should be conducted in a systematic manner, use the key requirements to derive the
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 42/56


===== C11 page 43 =====
11/19/26, 1:34 PM zyBooks

decision criteria, define relevant alternatives, and attempt to compare the candidates’ utility as objectively
as practicable. In all important decisions the opinions of colleagues should be sought to obtain the
advantage of collective judgment to resolve complex issues.

11.7 Evaluation methods

In the section above, we described a systematic method for performing trade-off analyses. We used a
rather simple scheme for evaluating a set of alternatives against a set of weighted selection criteria. In
fact, we used a method that is part of a larger mathematical method, known as multi-attribute utility
theory, or MAUT. Other methods exist that allow systems engineers to evaluate a set of alternatives. Some
use a form of MAUT incorporating more complex mathematics to increase accuracy or objectivity, while
others take an entirely different approach. This section introduces the reader to five types of methods,
commonly used in decision support, starting with a discussion of MAUT. Others exist as well, to include
linear programming, integer programming, design of experiments, influence diagrams, and Bayesian
networks, to name just a few.

This section is simply an introduction of several selected mathematical methods. References at the end of
this chapter provide sources of more detail on any of these methods.

Multi-attribute utility theory

This form of mathematics (which falls under operations research) is used quite extensively in all types of
engineering, due to its simplicity. It can easily be implemented via a spreadsheet.

As described above, the basic concept involves identifying a set of evaluation criteria with which to select
among a set of alternative candidates. We would like to combine the effectiveness values for these criteria
into a single metric. However, these criteria do not have similar meanings that allow their integration. For
example, suppose we had three selection criteria: reliability, volume, and weight. How do we evaluate the
three together? Moreover, we typically need to trade-off one attribute for another. So, how much reliability
is worth x volume and y weight? In addition, criteria typically have different units. Reliability has no units as
it is a probability; volume may use cubic meter and weight may use kilogram. How do we combine these
three criteria into a single measure?

MAUT's answer to this dilemma is to use the concept of utility and utility functions. A utility function, U(m
|), translates the selection criterion, mj, to a unitless measure of utility. This function may be subjective or
objective, depending on the data that are available. Typically, utility is measured using a scalar between 0
and 1; but any range of values will do.

Combining weighted utilities can be accomplished in a number of ways. Three were mentioned above:
weighted sum, weighted product, and sum of the logarithms of the weighted utility. Typically, the weighted
sum is used, at least as a start. During sensitivity analysis, other methods of combining terms are
attempted.

MAUT can be considered when multiple objectives from multiple stakeholders need to be considered
during the decision making. The systems engineer then has to determine what type of alternative would
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 43/56


===== C11 page 44 =====
11/19/26, 1:34 PM zyBooks
work best to address the problem as well as satisfying the stakeholders. Similar to the trade study process
as described above, we must perform the following steps:

«Identify criteria - Here we must identify the various stakeholders and solicit their criteria,
understanding how their priorities will affect other stakeholders’ objectives and influence their
respective criteria.

+ Assign weighting - We will use a similar process described earlier with AHP and be able to
quantitatively calculate the criteria weights as well as documenting the reasoning so our
calculations may be repeatable.

« Perform scoring - We will use quantitative data, where possible, to justify the scoring. We may
consider a normalized scoring system as well as use utility functions to provide documentation for
the scoring.

+ Calculate the weighted sum - Use of a spreadsheet to rapidly perform the calculations will be useful
in evaluating different alternatives and different criteria weighting.

+ Perform sensitivity analysis - By the use of the spreadsheet, we may rapidly evaluate how sensitive
the criteria weighting or the alternative scoring can affect the outcome and determine the ultimate
winner.

+ Socialize results - Lastly, we must provide this data and reasoning to all involved stakeholders in
order to understand how the results will affect each stakeholder and revisit the problem as needed.

An example of MAUT is used in the case of home healthcare, specifically how to get service to elderly
patients that reside in their homes. For the purpose of this example, we have four main goals:

* To get care in or close to home.

* To experience care from multiple providers as if it were from the same provider.

+ To have care uniformly available throughout the region.

* To know to whom to turn when problems arise

Some of these alternatives to provide home care can include a single, centralized hospital, multiple but
decentralized specialists, multiple and community-based services residing in a generalized hospital, and a
remote but centralized help line.

PARTICIPATION 11.7.1: Multi-attribute utility theory. []
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 44/56


===== C11 page 45 =====
11/19/26, 1:34 PM zyBooks
What is the goal of multi-attribute utility OJ
theory (MAUT) for home healthcare?
To experience care from single
QO providers as if it were from the
same provider
O To obtain care away from home
o To know who to turn to when
problems arise
Some of the decision criteria for our MAUT example include proximity of care to home (#number of miles
from the home), equivalent multiple provider care (number of providers that the home care service
represents), uniformity of care within region (percentage difference within the region), and the availability
of assistance (percentage available).
For the example, we develop a series of utility functions on the criteria to assess the alternatives, with the
following reasoning of the utility function's shape and direction:
* Proximity of service to home: The closer to home, the better; in this example 30 miles is too far to be
effective and reactive, so it receives a zero utility score.
* Equivalence: The more equivalent the service is to a larger number of providers, the greater; this
follows a linear trend.
+ Uniformity of care: It is desired that care be somewhat uniform throughout the community in order
to serve all patients equally; this follows a linear trend.
+ Availability: When patients require service and assistance, the greater availability of the service is the
better; however availabilities lower than 60% are less than ideal.
The following utility functions are provided with example alternative values in Figure 11.7.1
Figure 11.7.7: MAUT analysis example.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 45/56


===== C11 page 46 =====
11/19/26, 1:34 PM 2yBooks
Utility function for proximity Utility function for provider
1 equivalence
0.9 1
08 0.9 a
» 07 » 08
506 507
3 05 3 06
z 205
£04 £03
S03 2 03
0.2 02
01 0.1
0 0
0 10 20 30 40 50 6 0 1 2 3 4 5
Proximity to home (miles) Equivalent providers (#)
Utility function for uniformity Utility function for availability
1 1
0.9 0.9
08 08
© 07 © 0.7
g 06 8 06
2.05 Zoos
£04 £ 04
203 203
0.2 02
0.1 0.1
0 0
0 20 40 60 80 100 0 20 40 60 80 100
Uniformity of care across region (%) Availability of assistance when needed (%)
A AltA Single, centralized hospital
[@) Alt B Multiple, decentralized specialists
2 Multiple, community, generalized hospital
Se Alt D Remote, centralized help line
As we progress through the MAUT steps and perform the analysis, a winner emerges with the following
visualization of the alternatives using a radar plot and line chart (two separate charts to show the same
data results) to show the performance within the different criteria, shown in Figure 11.7.2.
Figure 11.7.2: MAUT final analysis example plot.
https://leam. zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 46/56


===== C11 page 47 =====
11/19/26, 1:34 PM zyBooks
Radar plot for alternative performance
Proximity
1
08 xn
ol
w
(J A
Total “5 po: | NES ~, ; Equivalence
LIT —
Ah fey AI [— ara
LER 3 7
NRPS - = AB
pola ps
ot bali § ALC
Availability Uniformity ssasaes AHD.
Line chart for alternative performance
1 ~~
09 La =
08 ~ > s ~
Ea ~
07 -———— ——
06 x Be A =
05 am.
~ 3
RAE 5,
a4 % = — Ara
03 sesananssassen
0.2 - ot lal = ALE
01+ ett -- AIC
0 at senses AD
Proximity Equivalence Uniformity Availability Total
Performing sensitivity analysis can show that alternative A is the original winner and continues to win after
each of the criteria weighting are zeroed out. Of course, the results and reasoning should be socialized
with the stakeholders to determine if the correct alternatives were used in the analysis, if the correct
criteria were used, along with the correct weighting.
Cost-benefit analysis
If time and resources permit, a more detailed type of trade-off study can be performed than what is
described above. In the United States, these types of studies are often mandated by policy and known as
an AoA. In many of these situations, the straightforward trade-off study methodology of the last section is
not sufficient. Detailed analysis using models and high-fidelity simulations are typically required to
measure the alternative systems’ effectiveness. In these cases, a cost-benefit analysis (CBA) is warranted.
The basic concept of the CBA is to measure the effectiveness and estimate the cost of each alternative.
These two metrics are then combined in such a way as to shed light on their cost-effectiveness, or put
another way, their effectiveness per unit cost. More often than not, the effectiveness of an alternative is a
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 47/56


===== C11 page 48 =====
11/19/26, 1:34 PM zyBooks

multidimensional metric, and cost is typically divided into its major components: development,
procurement, and operations (which include maintenance). In some cases (such as with nuclear reactors),
retirement and disposal costs are included.

Combining cost and effectiveness results is crucial in offering decision makers the information they need
to make informed decisions. Three basic types of cost-effectiveness analyses exist, each offering
advantages. Figure 11.7.3 illustrates the three types for a single-dimensional analysis.

Figure 11.7.3: Example cost-effectiveness integration.
Equal cost Variable cost Variable cost
Variable effectiveness Equal effectiveness Variable effectiveness
Cost Cost Cost
—- ° J
oo °*y Cy
™ oe
o [=]
Effectiveness Effectiveness Effectiveness

Equal cost-variable effectiveness.

This type constrains the alternatives to a single cost level or a maximum cost threshold. If all of the
alternatives are constrained to similar or same costs, then the results offer an observable difference in
effectiveness - enabling a simple ranking of alternatives. In essence, cost is taken out of the equation in
comparing alternative systems

The disadvantages of this CBA include the difficulty in constraining the alternatives to the same or a
maximum cost. Examples include selecting a system within a cost range - such as selecting a new car or
purchasing equipment. Of course, one could argue that decisions such as these do not need detailed
analysis - a straightforward trade-off study would be sufficient! More detailed examples include a new
strike weapon system for the military. A maximum cost level is typically included in a new system's
requirements - including its key performance parameter (KPP). All alternatives are required to be less than
the cost threshold. Only effectiveness of these system alternatives varies.

Variable cost-equal effectiveness.

This type constrains the alternatives to a single effectiveness level or a minimum effectiveness threshold.
If all of the alternatives are constrained to similar or same effectiveness levels, then the results offer an
observable difference in cost - enabling a simple ranking of alternatives. In essence, effectiveness is taken
out of the equation in comparing alternative systems.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 48/56


===== C11 page 49 =====
11/19/26, 1:34 PM zyBooks

The disadvantages of this CBA include the difficulty in constraining the alternatives to the same or a

minimum effectiveness level. Examples include selecting a power plant to provide a selected amount of

energy. In this case, the energy level, or amount of electricity, would be the minimum effectiveness
threshold. Options would then be judged largely on cost.

Variable cost-variable effectiveness.

This type constrains the alternatives to both a maximum cost level and a minimum effectiveness level.

However, beyond the limits, the alternatives can be any combination of cost and effectiveness. In some

cases, no limits are established, and the alternatives are "free" to be at any cost and effectiveness levels.

This is rare for government CBAs, but there can be advantages to this form of analysis. "Out of the box"

alternatives can be explored when cost and effectiveness constraints are removed. In some cases, a

possible alternative that provides effectiveness that is just under the minimum (say, 5% under the

threshold) may cost 50% less than any other alternative. Wouldn't a decision maker at least want to be
informed of that possibility? By and large, however, minimum and maximum levels are established to keep
the number of alternatives manageable, with the exceptional case being handled separately.

PR eTATION 11.7.2: Cost-benefit analysis. []
What statement is correct regarding cost- OJ
benefit analysis?

Equal cost—variable effectiveness
O constrains the alternatives to a
single effectiveness level
Variable cost—equal effectiveness
(© constrains the alternatives to a
single cost level.
Variable cost—variable
effectiveness constrains the
O alternatives to a maximum cost
level and minimum effectiveness
level.
An additional way to view the performance and cost evaluation is to produce a scatterplot of the
alternatives performance and cost. We may then calculate the average performance and average cost and
draw lines in this scatterplot, generating four distinct quadrants. The bottom right quadrant is clearly the
desirable quadrant, with the most performance for the least cost. The top left quadrant is the least
desirable quadrant, with the least performance and the highest cost. The remaining quadrants are of
decreasing value: the bottom left quadrant provides not only the least performance but also the lowest
cost, which may or not satisfy the original problem, but may be an option if the project requires some form
of capability but has lower funds. The top right quadrant is the "gold plated option," which provides the
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 49/56


===== C11 page 50 =====
11/19/26, 1:34 PM zyBooks
highest performance but at the highest cost. Decisions can be made on the relative importance of these
alternatives to the mission if the additional performance is worth the additional cost. Figure 11.7.4
provides an example of this scatterplot.
Figure 11.7.4: Example scatterplot of performance cost quadrants.
Performance vs. cost
90
80 B=; *
7 . [z]
= 60 ad
2 50
7 40
oli *
10 *
0
0 20 40 60 80 100
Performance
The disadvantages of this CBA type include the risk that no alternative is clearly "better" than the rest. Each
alternative offers effectiveness that is commensurate with its cost. Of course, this is not necessarily bad;
the decision maker then must decide which alternative he wants. In these cases, calculating the
effectiveness per unit cost is an additional measure that can shed light on the decision.
Most systems fall into this category: a new vehicle design, a new spaceship or satellite, a new software
system, a new energy system, etc
Of course, the examples and notional Figure 11.7.4 all address single-dimensional applications.
Multidimensional costs and effectiveness increase the complexity but still fall into one of the three types
of CBA. Two general methods for handling multidimensional CBA are the following: (i) combine
effectiveness and cost into a single metric, typically by employing MAUT, and then apply one of the three
methods described, or (ii) use an effectiveness and cost profile vector, with mathematical constraints on
the vector as opposed to a single scalar threshold.
Quality function deployment
Quality Function Deployment (QFD) originated in Japan during the 1960s as a quality improvement
program. Dr. Yoji Akao pioneered a version of QFD in 1972 with his article in the journal, Standardization
and Quality Control, followed by a book describing the process in 1978. Ford Motor Company brought the
process to America by adopting it in the 1980s. By the 1990s, some agencies within the US government
had adopted the process as well.
At the heart of the process is the QFD matrix, known as the House of Quality. Figure 11.7.5 depicts the
general form of this tool, which consists of six elements. More complex forms of the QFD House of Quality
are also available, but not presented here. The basic use of QFD is in the design process - keeping design
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 50/56


===== C11 page 51 =====
11/19/26, 1:34 PM zyBooks
engineers, manufacturers, and marketers focused on customer requirements and priorities. It has also
been used in decision making.
Figure 11.7.5: QFD House of Quality.
Befationship
between
technical rr)
descriptions 9 @ Strong positive
3 @ Medium positive
1% Weak positive
Technical description -3 O Negative
1] —
2 — Relationship between —
20 2 | Pp [esl]
SE ES customer requirements
El g and technical fa
El 2 description 1-3
— ——
I
] 1
Technical evaluation
Prigritized technica
scription
QFD is an excellent tool for developing design objectives that satisfy key customer priorities. It has also
been used in trade studies as a method for developing selection criteria and weightings. The output of the
House of Quality process and analysis is a technical evaluation of alternative subsystems and the relative
importance and technical difficulty of developing and manufacturing each component in the technical
description. This output is at the bottom of the figure. This evaluation is accomplished by comparing
prioritized customer requirements with technical component options and determining characteristics of
their relationships. Generally, a subset of relationship types, or strengths, is determined. In the figure, four
distinct relationships are given: strong, medium, weak, and negative. Additionally, each technical
component is compared against other components, using the same relationship scale (represented by the
triangle at the top, or roof, of the house). The mathematics (which are not described here, but are based on
matrix algebra) are then used to determine the technical evaluation.
QFD is typically used in conjunction with trade studies - either to generate inputs to a formal trade study or
to conduct the trade studies as part of a design development effort.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 51/56


===== C11 page 52 =====
11/19/26, 1:34 PM zyBooks
11.8 Summary

Decision making

Decision making is a process that contains several steps. How formal each step is undertaken depends
on the type and complexity of the decision. We define a decision framework that examines three types of
decisions: structured, semi-structured, and unstructured. This categorization is not discrete as the three
distinct types suggest, but represents a continuum of decisions from the typical/common/understood
structured decisions to the atypical/intuitive/subjective unstructured decisions.

The decision process has been defined and understood for a long time now (since the 1970s) with little
revision. The process contains four phases: preparation and research, model design and evaluation,
choosing among alternatives, and implementation.

Modeling throughout system development

Modeling guides decisions in the face of complexity and uncertainty; modeling illuminates the behavior
and relationships of key issues. One modeling tool, simulation, is the modeling of dynamic behavior. Other
tools, such as trade-off analysis techniques, model the decision process among alternative choices.
Modeling for decisions

Models may be divided into three categories:

Schematic models use diagrams to represent system elements or processes. An architect's sketches, such
as floor layouts, are examples of schematic models. System block diagrams model system organizations.
They are often arranged in a treelike structure to represent hierarchical organizations, or they use simple
rectangular boxes to represent physical or other elements.

Functional flow block diagrams (FFBD) model functional interactions, where functional elements are
represented by rectangles and arrows represent interactions and flow of information, material, or energy
between elements. The names of the elements begin with a verb, denoting action. Examples and
extensions of FFBDs include system life cycle models, IDEFO diagrams, and functional flow diagrams and
descriptions.

Functional flow process diagrams are similar - they form a hierarchical description of a complex process.
They also interrelate process design with requirements and specifications

The diagrams defined by UML and SysML are examples of schematic models.

Mathematical models use mathematical notation to represent relationships. They are important aids to
system development and can be useful both for design and systems engineering. They also perform
"sanity checks" on results of complex analyses and simulations.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 52/56


===== C11 page 53 =====
11/19/26, 1:34 PM zyBooks
Physical models are physical representations of systems or system elements. They are extensively used in
system design and testing and include test models, mock-ups, and prototypes.
Simulation
System simulations deal with the dynamic behavior of systems and system elements and are used in
every phase of system development. Management of simulation effort is a systems engineering
responsibility.
Computer "war games" are an example of operational simulations, which involve a simulated adversarial
system operated by two teams of players. They are used to assess the operational effectiveness of tactics
and system variants.
System effectiveness simulations assess alternative system architectures and are used during conceptual
development to make comparative evaluations. The design of effectiveness simulations is itself a complex
systems engineering task. Developing complex simulations such as these must seek a balance between
fidelity and cost since such simulations can be systems in their own right. Scope must be controlled to
obtain effective and timely results.
Physical or physics-based simulations are used in the design of high-performance vehicles and other
dynamic systems, and they can save enormous amounts of development time and cost.
HWIL simulations include hardware components coupled to computer-driven mechanisms. They are a
form of physical simulation, modeling dynamic operational environments
Environmental simulations subject systems and system elements to stressful conditions. They generate
synthetic system environments that test systems’ conformance to operational requirements.
Finally, computer-based engineering tools greatly facilitate circuit design, structural analysis, and other
engineering functions
Trade-off analysis
Trade-off processes are involved consciously or subconsciously in every decision we make (personally as
well as professionally). An important issue with respect to trade studies is the stimulation of alternatives.
Trades ultimately select the "best" course of action from two or more alternatives. Major decisions (which
are typical within systems engineering) require formal trade-off analysis.
A trade-off, formal or informal, consists of the following steps:
1. Define the objective
2. Identify qualified alternative candidates.
3. Define selection criteria in the form of MOE.
4. Assign weights to selection criteria in terms of their importance to the decision.
5. Identify or develop a value rating for each criterion
6. Calculate or collect comparative scores for each alternative's criterion; combine the evaluations for
each alternative.
7. Analyze the basis and robustness of the results
https://leam. zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/1/print 53/56


===== C11 page 54 =====
11/19/26, 1:34 PM zyBooks

Revise findings if necessary and reject any alternatives that fail to meet an essential requirement. For
example, delete MOEs that do not discriminate significantly among alternatives. Limit the value of
assignments to the least accurate quantity, and examine the total "profile" of scores of the individual
candidates.

Trade-off studies and analyses are aids to decision making - they are not infallible formulas for success.
Numerical results produce an exaggerated impression of the accuracy and credibility. Finally, if the
apparent winner is not decisively superior, further analysis is necessary.

Systems engineers seeking an in-depth discussion of trade-off analysis should read Trade-off Analytics:
Creating and Exploring the System Tradespace (by Parnell 2016) or a similar text

Evaluation methods

As systems engineering are confronted with complex decisions about uncertain outcomes, they have a
collection of tools and techniques that can be useful support aids. We present four such tools:

1. Multi-attribute utility theory (MAUT) uses a utility function to translate a selection criterion to a
unitless utility value, which can then be combined with other utility functions to derive a total value
score for each alternative.

2. Analytical hierarchy process (AHP) is a mathematically based technique using pair-wise comparisons
of criteria and alternatives to general weightings and combines utility scores for alternatives.

3. Cost-benefit analysis is a method typically used with modeling and simulation to calculate the
effectiveness or a system alternative per unit cost.

4. Quality Function Deployment (QFD) defines a matrix (the House of Quality) that incorporates
relationships between customers’ needs, system specifications, system components, and
component importance to overall design. The matrix can be solved to generate quantitative
evaluations of system alternatives.

11.9 Problems
Ry EXERCISE = 11.0.1 ®
(a) Suppose you needed to make a decision regarding which engine type to use in a new automobile.
Using the process in Figure 11.2.1, describe the five steps in deciding on a new engine type for an
advanced automobile.
RK, EXercisE | 17.92 ®
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 54/56


===== C11 page 55 =====
11/19/26, 1:34 PM zyBooks
(a) Identify three to five potential stakeholders for the following concepts, and identify five criteria
that a systems engineer would evaluate candidate alternatives:
a. The design of a traffic light at a new intersection.
b. The design of a new weather satellite
c. The choice of a communications subsystem on a new mid-ocean buoy designed to
measure ocean temperature at various depths.
d. The choice of a security subsystem for a new power plant.
e. The design of a new enterprise management system for a major company.
Ry EXERCISE = 11.9.3 ®
(a) Give two examples of each decision type for a new surface transportation concept: structured,
semi-structured, and unstructured.
Ry EXERCISE = 11.0.4 ®
(a) Given a public transportation concept, provide one to three examples of models to include
schematic, mathematical, and physical. What type of data would need to be collected? What
types of decisions would be informed by these models?
XK, exercise | 11.95 ®
(a) Perform a trade study on choosing a new car. Research four alternatives, develop five decision
criteria, develop your own utility functions based on the data collected, and perform the analysis
to select one winning alternative.
11.10 References
Law, M.A. (2014). Simulation Modeling and Analysis, 5e. McGraw-Hill.
Parnell, G.S. (ed.) (2016). Trade-Off Analytics: Creating and Exploring the System Tradespace. Wiley.
Further reading
Bared, J., Yang, C., Huang, P et al. (2011). Transportation Operations Laboratory: Article | - Modeling
Transportation Systems: Past, Present, and Future, U.S. Department of Transportation Federal Highway
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 55/56


===== C11 page 56 =====
11/19/26, 1:34 PM zyBooks
Administration. https://www.fhwa.dot.gov/publications/publicroads/11septoct/02.cfm (accessed 1 June
2019).
Booher, H. (2003). Handbook of Human Systems Integration, vol. 23. Wiley.
Clemen, R. and Reilly, T. (2010). Making Hard Decisions with Decision Tools Suite. Duxbury Press.
Cyber Security & Information Systems Information Analysis Center (2018). Capabilities of the Naval
Medical Center Portsmouth Medical Simulation Center. CSIAC Journal 6 (4): 6-10.
Defense Acquisition University (2001). Systems Engineering Fundamentals. Department of Defense,
Chapter 12. http://acgnotes.com/wp-content/uploads/2017/07/DAU-Systems-Engineering-
Fundamentals pdf (accessed 3 February 2020).
dSPACE (2019). Typical hardware-in-the-loop system.
https://www.dspace.com/en/inc/home/products/systems/ecutest/hil_system.cfm (accessed 1 June
2019).
Jet Propulsion Laboratory, California Institute of Technology (2010). NASA's Mars Rover Spirit Starts a New
Chapter. https:/www.jpl.nasa.gov/news/news.php?feature=2463 (accessed 4 February 2020).
Marakas, G.M. (2003). Decision Support Systems in the 21st Century, vol. 134. Upper Saddle River, NJ:
Prentice Hall.
Ragsdale, C. (2007). Spreadsheet Modeling and Decision Analysis: A Practical Introduction to Management
Science. South-Western College Publishing.
Sage, A. (1991). Decision Support Systems Engineering. Wiley.
Sage, A. and Rouse, W. (2009). Handbook of Systems Engineering and Management, 2e. Wiley.
Sampaio, A.Z., Henriques, PG. , and Martins, O.P. (2010). Virtual reality technology used in civil engineering
education. The Open Virtual Reality Journal 2 (1): 18-24.
Sprague, R.H. and Watson, H.J. (1993). Decision Support Systems: Putting Theory into Practice. Prentice
Hall.
Turban, E., Sharda, R., and Delan, D. (2010). Decision Support Systems and Intelligence Systems, 9e.
Prentice Hall.
Yu, F., Zhang, J., Zhao, Y. et al. (2010). The research and application of virtual reality (VR) technology in
agriculture science. In: Computer and Computing Technologies in Agriculture Ill, CCTA 2009, IFIP Advances
in Information and Communication Technology, vol. 317 (eds. D. Li and C. Zhao). Berlin, Heidelberg:
Springer.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/11/print 56/56

```
