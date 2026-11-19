---
type: raw
source: raw/docs/C7.pdf
created: 2026-11-19
method: OCR (pdfjs-dist 4.10.38 render at 2x + tesseract.js 5.1.1 eng)
---
# C7 — SYE 6490 zyBooks chapter 7 (OCR text)

> Machine OCR of the image-only PDF [[C7.pdf]]. Raw source: do not edit. Figures and quiz selections may be garbled.

```text


===== C7 page 1 =====
11/19/26, 1:32 PM zyBooks
7.1 Selecting the system concept
Functional analysis is the key transition from needs analysis, where new ideas and concepts are
developed, to the functional analysis phase where the new system concept starts to be engineered.
Functions to describe the system's activities, interactions, and operations are created here. The systems
engineer has several tools to create these products during this phase in order to socialize ideas to ensure
completeness of the envisioned system, as well as lay the foundations for physical design.
The concept definition phase of the system life cycle marks the beginning of a serious, dedicated effort to
define the functional and physical characteristics of a new system (or major upgrade of an existing
system) that is proposed to meet an operational need and requirements defined in the preceding
conceptual phases. It marks a commitment to characterize the system in sufficient detail to enable its
operational performance, time of development, and life cycle cost to be predicted in quantitative terms.
The level of effort in the concept definition phase is sharply greater than in previous phases, as system
designers and engineering specialists are added to the systems engineers and analysts who largely
staffed the preceding phases. In most needs-driven system developments, this phase is conducted by
several competing developers, based on performance requirements developed in the preceding phases by
or for the customer. The output of this phase is the selection, from a number of alternative system
concepts, of a specific configuration that will constitute the baseline for development and engineering.
From this phase on, the system development consists of implementing the selected system concept (with
modifications as necessary) in hardware and software, and engineering it for production and operational
use.
With the advent and formal definition of systems architecting, this phase has been known in some
sources as the system architecture phase. While this may not be entirely appropriate, systems
architecting, as it is now defined and understood, is a major activity within this phase. The specifics of
systems architecting are discussed in another chapter.
Place of the concept definition phase in the system life cycle
The place of the concept definition phase in the overall system development is shown in Figure 7.1.1. It
constitutes the last phase of the concept development stage and leads to the initiation of the engineering
development stage, beginning with the advanced development phase. Its inputs are system performance
requirements, the technology base that includes a number of feasible system concepts, and the
contractual and organizational framework in which the system development is to be cast. Its outputs are
system functional specifications, a defined system concept, and a detailed plan for the ensuing
engineering program. The planning outputs of this phase are usually specified to include the systems
engineering management plan (SEMP), which defines in detail the systems engineering approach to be
followed, the project work breakdown structure (WBS), cost estimates for development and production,
test plans, and such other supporting material as may be directed.
Figure 7.1.7: Concept definition phase in system life cycle.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/7/print 1/30


===== C7 page 2 =====
11/19/26, 1:32 PM zyBooks
System performance System functional
requirements specifications
— Advanced
Concept exploration Concept definition development

Analysis of alternatives

Functional architecture |

Physical architecture

Candidate system Defined system
concepts concept (s)

When the customer is the government, laws specify that all acquisition programs be conducted

competitively, except in unusual circumstances. The competition frequently occurs during the concept

definition phase. It customarily begins with a formal solicitation, which contains the system requirements,
usually at the level of total system functionality, performance, and compatibility. Based on this solicitation,
competing contractors carry out a proposal preparation effort, which embodies the concept definition
phase of the program. The system concept and approach proposed by the successful bidder (or in some
cases more than one) then becomes the baseline for the ensuing system development.

In the development of a commercial product, the concept definition phase generally begins after the

conclusion of a feasibility study, which established a valid need for the product and the feasibility of

meeting this need by one or more technical approaches. It is the point at which the company has decided
to commit significant resources to define the product to a degree where a further decision can be made
whether or not to proceed to full-scale development. Except for the formality and requirements for detailed
documentation, the general technical activities during this phase for commercial and government
programs are similar. One or several design concepts may be pursued, depending on the perceived
importance of the objective and available funds.

Pe eATION 7.1.1: Concept definition phase. []
In the concept definition phase, what OJ
happens next?

0 Need has not yet been
established.
O The feasibility study will start.
0 The company will commit
resources
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/7/print 2/30


===== C7 page 3 =====
11/19/26, 1:32 PM zyBooks
Design materialization status
The previous phase was concerned with system design only to the level necessary to define a set of
performance requirements that could be realized with a feasible system design, and that would not rule
out other advantageous design concepts. For that purpose, it was sufficient to define functions at the
subsystem level and only visualize the type of components that would be needed to implement the
concept.
In order to define a system to the level where its operational performance, development effort, and
production cost can be estimated with any degree of confidence (by analogy with previously developed
systems), the conceptual design must be carried one level further. Thus, in the concept definition phase,
the design focus is on components, the fundamental building blocks of systems. As indicated in Table
7.1.1, which is an overlay of Table 3.3.1, the focus in this phase is on the selection and functional definition
of the system components and the definition of their configuration into subsystems.
Table 7.1.7: Status of system materialization of concept definition phase.
Concept development Engineering development
. . Inte
Pisa) Lev] Needs Concept Concept Advanced Engineering
analysis exploration definition development design a
{4
Define Identify,
Y explore, and Validate Te
System capabilities i
and synthesize concept ev
. it:
effectiveness “OOPS
Define
; !
Subsysiam requirements Validate In
and ensure subsystems ar
feasibility
ro Define Designand | Int
p “= specifications test ar
Allocate
Subcomponent Visualize functions to Design
subcomponents
Part Make or
buy
https:/learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/7/print 3/30


===== C7 page 4 =====
11/19/26, 1:32 PM zyBooks
Performance of the above tasks is primarily a systems engineering responsibility since they address
technical issues that often cut across both technical disciplines and organizational boundaries. However,
the functional definition task can be effectively carried out only if the component implementation used to
achieve each prescribed function is reasonably well understood and is sufficiently visualized to serve as
the basis for risk assessment and costing, which cannot be carried out solely at the functional level
Accordingly, as with many systems engineering tasks, consultation with and advice from experienced
design specialists is almost always required, especially in cases where advanced techniques may be used
to extend subsystem performance beyond previously achieved levels.
Systems engineering method in concept definition
The activities in the concept definition phase are discussed in the following sections in terms of the four
steps of the systems engineering method, followed by a description of the planning of the ensuing system
development effort and the formulation of system functional requirements. The four steps, as applied to
this phase, are summarized below (generic names in parentheses):
+ Performance requirements analysis (Requirement analysis). Typical activities include:
© Analyzing the system performance requirements and relating them to operational objectives
and to the entire life cycle scenario.
o Refining the requirements as necessary to include unstated constraints and quantifying
qualitative requirements where possible.
« Functional analysis and formulation (Functional definition). Typical activities include:
o Allocating subsystem functions to the component level in terms of system functional elements
and defining element interactions.
o Developing functional architectural products.
«© Formulating preliminary functional requirements corresponding to the assigned functions.
+ Concept selection (Physical definition). Typical activities include:
o Synthesizing alternative technological approaches and component configurations designed to
performance requirements.
o Developing physical architectural products.
o Conducting trade-off studies among performance, risk, cost, and schedule to select the
preferred system concept, defined in terms of components and architectures.
+ Concept validation (Design validation). Typical activities include:
o Conducting system analyses and simulations to confirm that the selected concept meets
requirements and is superior to its competitors.
o Refining the concept as may be necessary.
The application of the systems engineering method to the concept definition phase is illustrated in Figure
7.1.2. Inputs are shown to come from the previous (requirements definition) phase in the form of system
performance requirements and competitive design concepts. In addition, there are important external
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/7/print 4/30


===== C7 page 5 =====
11/19/26, 1:32 PM zyBooks
inputs in the form of technology, system building blocks (components), tools, models, and an experience
knowledge base. Outputs include system functional requirements, a defined system concept, and (not
shown in the diagram) detailed plans for the ensuing engineering stage of system development.
Figure 7.1.2: Concept definition phase flow diagram.
Concept exploration
phase
\ Performance requirements
| Performance
Analyze \—>/ Refine requirements
Predecessor padorance osdoRDance: analysis
system requirements, requirements,
AK o
| Performance
Incompatibilities requirements
|
Shed 5 1 Functional
redecessor system |
YE +5/ pete Formulate Ane
Functional elements | component functional
es functions /€—\requirements,
H \ Trade-offs
[] N = Trade-off criteria
| Preliminary
I Functional functional
; elements. design /
$ \ Concept
Predecessor system | selection
— > Synthesize Select
« Building blocks | altemative preferred
«Technology — concepts J€—\ concept
sg N = Trades 7 —"K J Measures of
~~ Concept Concept Concept $eciivenses
Excessive requirements effectiveness effectiveness deficiencies oS
ae 2 Concept
| validation
Previous simulations kiwi dss
simulation concept
Selected == Advanced
development
phase
It has been seen that in keeping with the inherent magnitude of designing a complex system, the systems
engineering method divides the design task into two closely coupled steps: (i) analyzing and formulating
the functional design of the system (what actions it needs to perform) and (ii) selecting the most
advantageous implementation of the system functions (how the actions can best be physically
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/7/print 5/30


===== C7 page 6 =====
11/19/26, 1:32 PM zyBooks

generated). The close coupling between these steps results from their mutual interdependence, which
requires both visualization of the implementation step in formulating the functional design, and iteration of
the implementation step when alternative approaches are considered. Those familiar with software
engineering will recognize these two steps as design and implementation, respectively.

Definition of component functions

The system materialization process in the concept definition phase is mainly concerned with the
functional definition of system components (see Table 7.1.1). If the details of the concept exploration
phase are available, the functional configuration at the system level has already been explored. If not, there
will have almost always been exploratory studies preceding the formal start of concept definition that have
laid out one or more candidate top-level concepts that can serve as a starting point for component
functional design.

Functional building blocks.

The general nature of the task of translating performance requirements into system functions can be
illustrated by using the concept of system functional building blocks. The following steps are involved:

1. Identification of functional media. The type of medium (signals, data, materials, energy, and force)
involved in each of the primary system functions can usually be readily associated with one of these
five classes.

2. Identification of functional elements. Operations on each of the five classes of media are
represented by five or six basic functional elements, each performing a significant function and
found in a wide variety of system types. The system actions (functions) can be constructed from a
selection of those functional building blocks.

3. Relation of performance requirements to element attributes. Each functional element possesses
several key performance attributes (e.g. speed, accuracy, capacity). If these can be related to the
relevant system performance requirement(s), it confirms the correct selection of the functional
element.

4. Configuration of functional elements. The functional elements selected to achieve the required
performance characteristics must be interconnected and grouped into integrated subsystems. This
may require adding interfacing (input/output) elements to achieve connectivity.

5. Analysis and integration of all external interactions. The given performance requirements often leave
out important interactions of the system with its operational (or other) environment (for example,
external controls or energy source). These interactions need to be integrated into the total functional
configuration.

Itis not advisable to attempt to optimize at this stage. The initial formulation of the system functional
design will need to be modified after the subsequent step of physical definition and the ensuing iteration.
Functional interactions.

https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/7/print 6/30


===== C7 page 7 =====
11/19/26, 1:32 PM zyBooks
The functional elements are inherently constituted to require a minimum of interconnections to other
elements besides primary inputs and outputs. However, most of them depend on external controls and
sources of energy, as well as being housed or supported by a material structure. Their grouping into
subsystems should be such as to make each subsystem as self-sufficient as possible.
Minimizing critical functional interactions among different subsystems has two purposes. One is to aid the
system development, engineering, integration, test, maintenance, and logistics support. The other is to
facilitate making future changes in the system during its operational life to upgrade its effectiveness.
When several different ways to group functions (functional configurations) are comparably effective, these
alternatives should be carried forward to the next step of the design process where a choice of the
superior configuration may be more obvious.
PARTICIPATION . . N
ACTIVITY 7.2.1: Functional interactions []
What do functions depend on? OJ
© Internal controls
O Outputs of energy
O Material structure
Functional block diagramming tools
Several formal tools and methods exist (and continue to be developed) for representing a system's
functionality and their interactions. Commercial industry has used the functional flow diagram (FFD),
formally referred to as the functional flow block diagram (FFBD), to represent not only functionality but
also the flow of control (or any of the five basic elements). This diagramming technique can be used at
multiple levels to form a hierarchy of functionality.
The integrated definition (IDEF) method was developed in the 1970s and 1980s. In fact, IDEF extends
beyond functionality and now encompasses a range of capability descriptions for a system. Integrated
definition zero (IDEFO) is the primary technique for representing system functionality. The basic construct
is the functional entity, represented by a rectangle, as shown in Figure 7.2.1. Strict rules exist for identifying
interfaces to and from a function. Sometimes, detail is included within the box, such as the listing of
multiple functions performed by the entity; other times, the inside of the rectangle is left blank. Inputs
always enter from the left; outputs exit to the right. Controls (separated from inputs) enter the function
from the top, and mechanisms (or implementation) enter from the bottom.
PARTICIPATION .
ACTIVITY 7.2.2: IDEFQ []
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/7/print 7/30


===== C7 page 8 =====
11/19/26, 1:32 PM zyBooks
Which is correct according to integrated UJ
definition zero (IDEF0) conventions?
O Inputs enter from the right.
O Outputs exit from the top.
o Mechanisms enter from the
bottom.
One of the simplest diagramming techniques is the functional block diagram (FBD). This technique is
similar to FFBDs, but without the flow structure, and IDEFO, but without the diagramming rules. Basically,
each function is represented by a rectangle. Interfaces between functions are identified by directional
arrows and are labeled to represent what is being passed between the functions. When a function
interfaces with an external entity, the entity is represented in some fashion (e.g. rectangle, circle, etc.) and
an interface arrow is provided.
Figure 7.2.1: IDEFO functional model structure.
Controls
Inputs Functions Outputs
*F1
*«F2
*F3
Mechanisms
Consider an example of a coffee maker. Eleven functions can be identified:
* Input functions
o Accept user command (on/off)
o Receive coffee materials
o Distribute electricity
o Distribute weight
« Transformative functions
o Heat water
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/7/print 8/30


===== C7 page 9 =====
11/19/26, 1:32 PM zyBooks
© Mix hot water with coffee grinds
o Filter out coffee grinds
© Warm brewed coffee
* Output functions
o Provide status
o Facilitate removal of materials
o Dissipate heat
Figure 7.2.2 represents a FBD using the 11 functions. Three external entities were also identified: the User,
a Power source (assumed to be an electrical outlet), and the Environment. Notice that within the functions
list, and the diagram, Maintenance is not considered. This is due to the nature of household appliances in
general, and coffee makers in particular. They are not designed to be maintained. They are "expendable" or
"throw-away."
Figure 7.2.2: Functional block diagram of a standard coffee maker.
Coffee grinds
filter 1. Receive Water
water coffee 5. Heat water A
materials ira?
| 8
User | 5 | Hot water
! 1 3
1 =
Re [IN 2. Accept user Onloff 1 | 8 BIA i
\ command |_signal | weler LA)
| coo ! Coit drinds 11. Dissipate
I 1" on/off I heat
| ¥ signal | Coffee sludge
| Onloff i 5 Heat
ECC 9. Provide , LE 7. Filter out ed
status | coffee grinds
I
I
| Lorene coffee
I J
10. Facilitate td = => 8 Warm Heat Environment
§ femevel ui brewed coffee
Used coffee grinds materials Used coffee grinds,
Used filter Used filter Weight
Warm
brewed
F5 coffee Hold
Power 3. Distribute F6 Al eight | 4 Distribute _
source = electricity = > F8 fodtios — Asdeiies YT:
ES 5 Fo User, nari
8 3
= y |
w w
Since it is difficult to avoid crossing lines, several mechanisms exist to distinguish between separate
interface arrows. Color is probably the most prevalent. But other methods, such as dashing lines, are used
as well. In the case of power, we have simply listed the functions that require power (e.g. "F5"). We have
tried to be rather thorough in this example to help the reader think through the process of identifying
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/7/print 9/30


===== C7 page 10 =====
11/19/26, 1:32 PM zyBooks
functions and developing a functional structure for the system. Simplifying this diagram would not be
difficult since we could omit several functions at this stage, as long as we did not forget about them later
on. For example, function number 10, Facilitate removal of materials, could be omitted at this stage, as
long as the ultimate design does indeed allow the user to easily remove materials. Notice as well that we
can categorize the functions into those handling the five basic elements:
Receive coffee materials
Mix hot water with coffee grinds
Materials
Filter out coffee grinds
Facilitate removal of materials
Data Provide status
Signals Accept user commands
Distribute electricity
Heat water
Energy
Warm brewed coffee
Dissipate heat
Force Distribute weight
This is not a "clean" categorization, since some functions input one type of element and convert it into
another type. For example, Function 2, Accept user command, inputs a datum and converts it to signals.
Subjective judgment is necessary.
SysML provides similar capabilities and allows rigorous definition of function inputs and outputs; these are
typically expressed using model elements such as operations, signals, and parameters. Competent SysML
modeling integrates these functional expressions with interface definitions and supports automated error
checking (such as ensuring that a legal interface exists between two system elements whose functions
are exchanging data, energy, or material).
Hardware-software allocation.
The issue of whether a given function should be performed by hardware or software may seem like a
question of implementation rather than function. However, system-level issues are almost always involved
in such decisions, such as the effect on operator interfaces, test equipment, and widespread interaction
with other system elements. Accordingly, the definition of functional building blocks makes a clear
distinction between software elements (e.g. control system and control processing) and hardware
elements (e.g. process signal and process data). For these reasons, the functional definition at the
component level should include the allocation of all significant processing functions to either hardware or
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/7/print 10/30


===== C7 page 11 =====
11/19/26, 1:32 PM zyBooks
software. An important consideration in such decisions is provision for future growth potential to keep up
with the rapidly advancing data processing technology.
In software-embedded systems, software tends to be assigned to most of the critical functions, especially
those related to controls, because of its versatility. In software-intensive systems, in which virtually all the
functionality is performed by software, functional allocation is not as straightforward because of the
absence of commonly occurring functional elements. Another chapter describes the inherent differences
between hardware and software and their effect on system design, and addresses the methods used in
designing software system architectures.
To the extent that decisions may be involved in selecting functional elements, configuring them, or
quantifying their functional characteristics, trade-offs should be made among the candidates using a set
of predefined criteria.
Simulation
The analysis of the behavior of systems that have dynamic modes of response to events occurring in their
environment often requires the construction of computer-driven models that simulate such behavior. The
analysis of the motion of an aircraft, or for that matter of any vehicle, requires the use of a simulation that
embodies its kinematic characteristics.
Simulations can be thought of as a form of experimental testing. They are used to obtain information
critical to the design process in a much shorter time and at lesser cost than building and testing system
components. In effect, simulations permit designers and analysts to gain an understanding of how a
system will behave before the system exists in physical form. Simulations also permit designers to
conduct "what-if" experiments by making selected changes in key parameters. Simulations are dynamic;
that is, they represent time-dependent behavior. They are driven by a programmed set of inputs or
scenarios, whose parameters may be varied to produce the particular responses to be studied, and may
include input-output functional models of selected system elements. These characteristics are especially
useful for conducting system trade-off studies.
In the concept definition phase, system simulation is particularly useful in the concept selection process,
especially in cases where the dynamic behavior of the system is important. Simulation of the several
alternative concepts permits the conduct of "experiments" that present the candidates with a range of
critical potential challenges. Use of simulation results in scoring the candidates is generally more
meaningful and persuasive than using judgment alone.
mon 7.2.3: System simulation. []
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/7/print 11/30


===== C7 page 12 =====
11/19/26, 1:32 PM zyBooks
What are the uses of system simulation in OJ
the concept selection process?
0 Dynamic behavior is not
important.
fo) Alternative concepts can be
considered.
o Noncritical potential challenges
may be considered
Formulation of functional specifications
One of the outputs of the concept definition phase is a set of system functional specifications to serve as
an input to the advanced development phase. It is appropriate to formulate a preliminary set of functional
specifications at this step in the process to lay the groundwork for more formal documents. This also
serves as a check on the completeness and consistency of the functional analysis.
In stating functional specifications, it is essential to quantify them insofar as may be inferred from the
performance and compatibility requirements. The quantification should be considered provisional at this
time, to be iterated during the physical definition step and incorporated into the formal system functional
specification document at the end of the concept definition phase. It is at this level in the system hierarchy
that the physical configuration becomes clearly evident.
7.3 Functional allocation
At this initial phase of the system development process, functional analysis is an extension of operational
studies, directed to establishing whether there is a feasible technical approach to a system that could
meet the operational objectives. At this stage, the term "feasible" is synonymous with "possible," and
implies making a case that there is a good likelihood that such a system could be developed within the
existing state of the art, without having to prove it beyond reasonable doubt.
Translation of operational objectives into system functions
To make such a case, it is necessary to visualize the type of system that could carry out certain actions in
response to its environment that would meet the projected operational objectives. This requires an
analysis of the types of functional capabilities that the system would have to possess in order to perform
the desired operational actions. In needs-driven systems, this analysis is focused on those functional
characteristics needed to satisfy those operational objectives that are not adequately handled by current
systems. In technology-driven systems, the advances in functional performances would presumably be
associated with the technology in question. In any case, both the feasibility of these approaches and their
capability to realize the desired operational gains must be adequately demonstrated.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/7/print 12/30


===== C7 page 13 =====
11/19/26, 1:32 PM zyBooks
The visualization of a feasible system concept is inherently an abstract process that relies on reasoning
on the basis of analogy. This means that all the elements of the concept should be functionally related to
elements of real systems. A helpful approach to the translation of operational objectives to functions is to
consider the type of primary media (signals, data, material, or energy) that are most likely to be involved in
accomplishing the various operational objectives. This association usually points to the class of
subsystems that operate on the medium, as, for example, sensor or communication subsystems in the
case of signals, computing subsystems for data, and so on. In the above process, it must be shown that
all of the principal system functions, especially those that represent advances over previous systems, are
similar to those already demonstrated in some practical context. An exception to this process of
reasoning by analogy is when an entirely new type of technology or application is a principal part of a
proposed system; in this case, it may be necessary to go beyond analysis and demonstrate its feasibility
by modeling and ultimately, experimentation.
PARTICIPATION . . N
| J 7.3.1: Functional allocation. []
Which is correct regarding the feasible dJ
system concept?
(© tis a concrete process.
oO Operational objectives are
translated to functions.
Principal system functions are
© different from those
demonstrated.
In identifying the top-level functions that the system needs to perform, it is important even at this early
stage to visualize the entire system life cycle, including its nonoperational phases.
The above discussion is not meant to imply that all considerations at this stage are qualitative. On the
contrary, when primarily quantitative issues are involved, it is necessary to perform as much quantitative
analysis as available resources and existing knowledge permit.
Allocation of functions to subsystems
In cases where all operational objectives can be directly associated with system-level functions that are
analogous to those presently exhibited by various real systems, it is still essential to visualize just how
these might be allocated, combined, and implemented in the new system. For this purpose, it is not
necessary to visualize some best system configuration. Rather, it need only be shown that the
development and production of an appropriate system is, in fact, feasible. Toward this end, a top-level
system concept that implements all the prescribed functions should be visualized in order to demonstrate
that the desired capabilities can be obtained by a plausible combination of the prescribed functions and
technical features. Here it is particularly important that all interactions and interfaces, both external and
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/7/print 13/30


===== C7 page 14 =====
11/19/26, 1:32 PM zyBooks
internal to the system, be identified and associated with the system functions, and that a trade-off process
be employed to ensure that the consideration of the various system attributes is thorough and properly
balanced. This is typically done in terms of an initial concept of operation.
A simple matrix allocating the subsystems to the functions may be developed, in order to visually see
which functions are being performed by none, one, or more subsystems, as shown in Figure 7.3.1. In the
case of no subsystems being allocated, this represents a gap in capability, and should be resolved. In the
case of one subsystem allocated to the function, this may result in a single point of failure (if the
subsystem does fail), although limits on systems, such as weight or size constraints, may necessitate the
single subsystem. In the case of multiple subsystems that perform the same function, this may be a case
of: redundant subsystems (planned) or overlapping subsystem coverage (unplanned, which may cause
conflicts if failures or different performance may elicit a different capability). An example of such an
allocation matrix is shown in Figure 7.3.1. In this case, function 1 only has subsystem A allocated
Function 2 has subsystems B and C allocated, perhaps for redundancy. Function 3 has no subsystems
allocated, and should be reviewed and corrected. Subsystems A, B, C, and E are all allocated to functions,
but subsystem D does not have any functions, which may be consideration for removal.
Functional exploration and allocation
The exploration of potential system configurations is performed at both the functional and physical levels.
The range of different functional approaches that produce behavior suitable to meet the system
operational requirements is generally much more limited than the possibilities for different physical
implementations. However, there are often several significantly different ways of obtaining the called for
operational actions. It is important that the performance characteristics of these different functional
approaches be considered in setting the bounds on system performance requirements.
PARTICIPATION . . N
J 7.3.2: Functional allocation. []
Why might we want to allocate functions? J
To generate behavior that is
© different from the system
requirements.
o To perform physical exploration
alone
To consider the performance
O characteristics of different
functional approaches
One of the outputs of this step is the allocation of operational functions to individual subsystems. This is
important in order to set the stage for the next step, in which the basic physical building blocks
components may be visualized as part of the exploration of implementation concepts. These two steps
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/7/print 14/30


===== C7 page 15 =====
11/19/26, 1:32 PM zyBooks

are very tightly bound through iterative loops. Two important inputs to the functional allocation process
are the predecessor system and functional building blocks. In most cases, the functions performed by the
subsystems of the predecessor system will largely carry over to the new system. Accordingly, the
predecessor system is especially useful as a point of departure in defining a functional architecture for the
new system. And since each functional building block is associated with both a set of performance
characteristics and a particular type of physical component, the building blocks can be used to establish
the selection and interconnection of elementary functions and the associated components needed to
provide the prescribed subsystem functions.

Figure 7.3.1: Example functional to subsystem allocation matrix.
I
ES

IE IS I I I
2 | [x [x] | |
ETN I I I I
ES I I
Ls | 1 Tx |x]
| 6 [| Tx [| [x]
To aid in the process of identifying those system functions responsible for its operational characteristics,
recall that functional media can be classed into four basic types: signals, data, material, and energy. The
process addresses the following series of questions:
1. Are there operational objectives that require sensing or communications? If so, this means that
signal input, processing, and output functions must be involved.
2. Does the system require information to control its operation? If so, how are data generated,
processed, stored, or otherwise used?
3. Does system operation involve structures or machinery to house, support, or process materials? If
s0, what operations contain, support, process, or manipulate material elements?
4. Does the system require energy to activate, move, power, or otherwise provide necessary motion or
heat?
Furthermore, functions can be divided again into three categories: input, transformative, and output. input
functions relate to the processes of sensing and inputting signals, data, material, and energy into the
system. Output functions relate to the processes of interpreting, displaying, synthesizing, and outputting
signals, data, material, and energy out of the system. Transformative functions relate to the processes of
transforming the inputs to the outputs of the four types of functional media. Of course, for complex
systems, the number of transformative functions may be quite large, and have successive "sequences" of
transformations. Figure 7.3.2 depicts concept of this two-dimensional construct, function category vs.
functional media.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/7/print 15/30


===== C7 page 16 =====
11/19/26, 1:32 PM zyBooks
Figure 7.3.2: Function category vs. functional media.
a 'o
=
: « 0/26 13:32 F
I reed Abmari
iE By
: =
: :
NORSO §
5
a
J Ry
o 8
In constructing an initial function list, it helps to identify inputs and outputs. This list directly leads the
engineer to a list of input and output functions. The transformative functions may be easier to identify
when examining them in the light of a system's inputs and outputs.
7.4 Functional analysis products
There are several products that systems engineers will use to describe the system's functions. The most
common three products are: FBD, FFD, and sequence diagrams (SD). For each of these products, a
simplified description of how the systems engineer will approach the problem and develop the product is
described. For simplicity, we will continue the coffee maker problem.
How to build the FBD
As shown in Figure 7.2.2, we have previously identified the relevant functions of a coffee maker. But how
did we derive these functions? How do we know our FBD is complete? Some of the steps described below
should assist the reader in linking the basic concepts to build a FBD.
We start with the context diagram. It contains a description of what is in and out of scope for our system.
Residing inside the scope should be the basic concepts/structures of our system - in the case of the
coffee maker, it may be the internal heating element, liquids reservoir, receptacle for holding the grounds,
receptacle for holding the brewed coffee, power interface, and user display interface. Outside the scope
would be the external power source, users, coffee grounds to be used, water to be used, and the
environment that the coffee maker would operate in. Implied are also the structures (e.g. tables) that
would support the coffee maker.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/7/print 16/30


===== C7 page 17 =====
11/19/26, 1:32 PM zyBooks
We then ask the stakeholders to describe the envisioned functions to brew a cup of coffee, while
describing the activities of each of the elements. Presumably, there would also be an input to each of the
functions, as well as an output from each of the functions. In some cases, there would be only an input
(the starting function) and only an output (the concluding function). Elicitation of the functions would
occur from a variety of users and in different perspectives. Some examples may be the user or the
maintainer (in the event that the coffee maker is not working properly), which may have different
functions. For the purpose of this text, we will focus on the user's perspectives and the development of the
FBD. Each function should then start with a verb and have a qualifying infinitive
We can then approach the FBD development in two ways: first by listing all the functions that the coffee
maker performs internally, then tracing the internal functions, and then finally linking to all the external
functions outside of the scope. See Figure 7.4.1 for an example. This approach may be applicable if we are
developing a novel system and are focusing on the system characteristics first, and then developing the
external interfaces later.
Figure 7.4.1: Functional block diagram development from internal view first.
B 1. Develop the internal functions
D
Li Efe : [5
Do I_|Entity|
| =
or F B |
Bi > 2. Link the
d H internal
| .
A ps faover nec] Bi functions
I, |Entity
cl nl
Ext.
. . Ext. D
3. Link the internal Entity: u o | Ext
functions with the external I Eniity
functions
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/7/print 17/30


===== C7 page 18 =====
11/19/26, 1:32 PM zyBooks

Second, we may also approach the FBD by listing all of the external functions with the coffee maker with

the external entities. Then, we can describe the internal functions of the coffee maker and trace them to

the various external outputs. See Figure 7.4.2 for an example. This process may be used if we know all of

the external entities and interfaces ahead of time. This may be applicable to systems that must work in a

legacy environment where there are existing systems that our system must work with.
PARTICIPATION . : ’

ACTIVITY 7.4.1: Functional block diagrams. []
How should we approach development of a UJ
functional block diagram (FBD)?

oO We should list all external
functions.

o We should trace internal
functions to external entities.

o We do not need to know all the
entities.

Finally, how do we know that the FBD is complete? By walking through all the various possible use cases

or scenarios on how coffee is brewed, we can then explore all the different variations of how the system

would operate. Each of these scenarios should start with a starting function, trace to the various
intermediate functions, and then end with a concluding function. Generally, the linking of functions would
occur when an output from one function is an input to a different function. Note that some of these
functions may reuse similar blocks of functions, although have a different outcome. One scenario is where
the coffee maker is used to heat only water. Another scenario is where the coffee maker is used to heat
water and pour over grounds. Another scenario is where the coffee maker is used as a timer only. In all
three scenarios, the user commands may be similar (e.g. setting the timer), but will result in three different
outputs.

Figure 7.4.2: Functional block diagram development from external view first.

https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/7/print 18/30


===== C7 page 19 =====
11/19/26, 1:32 PM zyBooks
Ext.
I
1. Develop all external functions
Ext.
Ll}
E B Ext.
!
5 2. Link the
Ext. |, Bx internal and
Entity (> Entity external
| mn functions
B E Ext.
3. Continue linking until all Ext. =
scenarios are complete Entity 1.0 Verb-Object © Jentity
LI}
How to build the FFD
As we are soliciting the functions that are to be used in our system, we will also need to understand how
these functions are linked together logically: does each function need to be completely executed first
before progressing to the next function? Are there other functions that are occurring in parallel? Are there
dependencies of the functions that require all of them to be complete before progressing to the next
function? Are there options that only one function needs to be satisfied before progressing to the next?
These questions help us start to build a FFD. This is similar to a FBD, but instead of the interfaces, we
merely need to state the logics behind the functions. If there is a serial flow of activity (e.g. one function is
executed and then outputs to the successive function), then a simple link (e.g. line) between the functions
is displayed. If there are logics (e.g. AND or OR decisions - in the diagram, these are called "summing
gates"), then these may be shown on the FFD. Figure 7.4.3 provides an example of the FFD.
PARTICIPATION . .
ACTIVITY 7.4.2: Functional flow diagram (FFD) []
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/7/print 19/30


===== C7 page 20 =====
11/19/26, 1:32 PM zyBooks
What is the difference between serial and UJ
parallel flows of activity?
A serial flow of activity involves
O multiple functions at the same
time.
A parallel flow of activity has one
© function executed and outputs to
the successive function.
A serial flow of activity has one
© function executed and outputs to
the successive function.
An FFD for the coffee maker example is shown in Figure 7.4.4.
Figure 7.4.3: Functional flow diagram example.
Feedback loops
Ne see” ms
El =
| | ©
ot
mimi
sem gees BD
Functions
&— | F12 —»
Figure 7.4.4: Coffee maker functional flow diagram.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/7/print 20/30


===== C7 page 21 =====
11/19/26, 1:32 PM zyBooks
System functions:
F1. Accept user command (on/off)
F2. Receive coffee materials
F3. Distribute electricity
F4. Distribute weight
F5 Heat water
F8. Mix hot water with coffee grinds
F7. Filter out coffee grinds
F8. Warm brewed coffee
F9. Provide status
F10. Facilitate removal of materials
F11. Dissipate heat
=f)
FHEIS —@ {EHEHFFElEmo eed]
How to build SD
The SD is intended to graphically show interactions between the actors, whether they are in series or in
parallel, similar to the FFD. The SD is concerned more with interactions or messages, and can either be
functional (the actors would be functions in this case) or could also be physical (the actors would be
components, organizations, people, or systems). The SD is generally constrained to focus on specific
capability, so the diagram is limited to a single scenario, unlike the FBD and FFD that encompass multiple
scenarios. Elicitation from the stakeholders would be similar as other functional products, by allowing
stakeholders to describe what actions and interactions are ongoing while executing the scenario. In this
case, the order of interactions will matter, as some functions/activities will have dependencies based on
when the interactions are received. Care should be taken to document the interactions in a temporal
sequence, to ensure that the SD is properly constructed. Having a completed FBD and/or FFD will assist
the systems engineer to elicit the proper sequence of commands/interactions while constructing the SD.
Figure 7.4.5 is an example of the coffee maker SD from a functional perspective.
Figure 7.4.5: Coffee maker sequence diagram.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/7/print 21/30


===== C7 page 22 =====
11/19/26, 1:32 PM zyBooks
System functions:
Fi. Accept user command (on/off) [F2] [Fs] [Fs]
F2. Receive coffee materials
F3. Heat water il
Fa. Mix hot water with coffee grinds Materials
Fs, Filter out coffee grinds
Fé. Warm brewed coffee Hots,
h 3 |
| Grins |
| —1 |
PARTICIPATION . .
ACTIVITY 7.4.3: Sequence diagrams (SDs). []
Which statement is correct about an SD? OJ
o An SD will focus on multiple
scenarios to save time.
o Elicitation from the stakeholders
is optional.
o Interactions can be documented
in a temporal sequence.
7.5 Traceability to requirements
Tracing requirements to functions while developing the functional architecture is critical in order to ensure
that the system functions are being developed with some purpose, with the requirements providing the
linkage to the user/stakeholder needs. The systems engineer can allocate these functions and
requirements in order to account for the allocation, as well as perform analysis on these pairings that are
overallocated (e.g. too many functions depend on a single requirement), or those requirements or
functions that are not allocated at all. The former may be addressed by increasing the level of specificity to
the requirement or function, and decomposing to a greater detail. The latter is more troubling, in that a
requirement exists that does not have a corresponding function (therefore, the system may not be able to
execute the requirement), or that a function exists without requirement (thus raising the question on why
the function exists in the first place).
For those requirements that have multiple functions, a logical check may be in order to assess the
allocation. Presumably, if all functions are successfully executed, then the requirement is satisfied.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/7/print 22/30


===== C7 page 23 =====
11/19/26, 1:32 PM zyBooks

However, what happens if one (or more functions) are not executed? Does the requirement fail

completely? Fail partially? What is the impact to the system if the requirement does fail?
PARTICIPATION . . .

ACTIVITY 7.5.1: Requirements traceability. []
Which is important for requirements OJ
traceability?

o An illogical check may be in order
to assess the allocation.
When partial functions are

O successfully executed, the
requirement has been satisfied.
For requirements with multiple

O functions, we will need a logical
check.

Additional analysis may be completed to show completeness of the functional allocation to the

requirements. Using automated tools, the systems engineer can quickly run through the functions and

requirements to see which ones are allocated, and which ones are not - requiring additional attention. For

a medical system example, Table 7.5.1 provides a manual version of the allocation process (a check

indicates the function is allocated to the requirement), and counting the number of functional

requirements pairing, which is a sum of all the pairings. If there is a threshold value where the systems
engineer deems overallocated, then the team may evaluate whether to decompose the
function/requirement and reallocate the remaining functions/requirements.
Table 7.5.1: Functional to requirements allocation example.
Functions R1/R2 R3 /R4 R5 R6 Number
Process patient X X 2
Retrieve data X |X 2
Perform consultation X 1
Decide on next steps X 1
Schedule for chemotherapy X 1
Number T1012 0101
R17: The system shall process the patient within TBD minutes of entry.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/7/print 23/30


===== C7 page 24 =====
11/19/26, 1:32 PM zyBooks

R2: The system shall query and retrieve E.H.R. data within TBD minutes of request.

R3: The system shall queries require TBD authentication measure to access E.H.R.

R4: The oncologist shall consult with the patient within TBD minutes of processing entry.

R5: The system shall enable decisions and scheduling within TBD minutes of consultation start.

R6: The oncologist shall schedule follow-on treatment within TBD minutes of decision.
The systems engineer can methodically move through the functional architecture (in this case, the FBD),
and for each function, identify which of the requirements this function will satisfy. In some cases, the
function may satisfy multiple requirements. This may also identify gaps in the requirements where there is
a function without requirement. This issue must be returned to the requirements engineer and
consultation with the stakeholders and users. The function should be verified by the users that it is a valid
function. The stakeholders in turn must validate the requirement.
Configuration control should be maintained when comparing the functional architecture with the
requirements, as likely separate teams are working on these products, and may be doing so independently
of the other team. In a traditional systems engineering approach, these teams may be separated in time
and the functional team may not start until the requirements team has finished, requiring some
reconstitution of the requirements team, if additional requirements or modifications need to be made. In
an agile systems engineering approach, these teams may frequently collaborate as both products are
being developed simultaneously, requiring some version control and coordination of the products as they
are analyzed.
The modeling tools used in MBSE facilitate these functional analyses, allocations, and reports. Specifics
vary, based upon the tool and language, but the reader is encouraged to explore the potential of any tool
available. For example, connecting nodes on an activity diagram can automatically display those
connections on a properly defined matrix (eliminating the need to keep them in synch manually).

7.6 Concept development space
Often, the development space starts with describing the problem space, starting with the context diagram
as discussed in Figure 2.4.2. This may be found within the functional analysis phase by identifying what is
in and out of scope for the envisioned system context. The systems engineer may use the context
diagram as a mechanism to solicit additional inputs from stakeholders - one, to ensure the system is
correctly described both in function as well as interface; two - to enable the creative thinking on what
could be imagined by the system context that is currently not existing. This may be a way to promote the
creativity of the stakeholders that are consulted. Steps to examine the context diagram to ensure
completeness may include the following questions:
+ Do we have the context scope set correctly? Are there other items missing inside the scope? Are
there items that would describe future capabilities within the scope?
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/7/print 24/30


===== C7 page 25 =====
11/19/26, 1:32 PM zyBooks

* Are the correct external entities (e.g. systems, organizations, people) listed? Are the interfaces (and
directionality) correctly described? Are there entities that we would envision the system operating
with in the future?

+ Given an example of how the system is intended to be operated (e.g. regular operations, emergency
operations, maintenance operations) - does the context diagram capture the correct organizations
and interfaces? Are there other human factors or users that may play a role in how the system is
intended to operate?

PARTICIPATION .

J 7.6.1: Concept development space. []
Which statement is correct regarding a UJ
context diagram?

The SE can use a context

© diagram to solicit additional
inputs.
The SE can use a context

© diagram to disprove the system
functions and interfaces.
The SE can use the context

© diagram to discourage creative
thinking.

Consider also the development of a morphological box concept that may also promote additional

creativity on how the system context diagram may be displayed and also to uncover what may be

evaluated. This systems thinking tool allows multiple factors to be displayed in order to identify a solution

The system concept is combined with a combination of different perspectives and organizations, which

are then evaluated as a valid or invalid combination. This may be done to reject organizational bias on

existing system operations, and may encourage consideration of potentially unrealized combinations. An
example is provided in Table 7.6.1, with a coffee maker containing four components: heating coil, water
carafe, grounds holder, and voltage. Each component has two levels: small and large. The box shows all
potential combinations in an 8 x 8 box, with "Yes" as an acceptable combination, "Sub" as suboptimal,

"N/A" as not applicable that links to the other level, and "No" as an infeasible combination of component

levels.

Table 7.6.1: Coffee maker morphological box.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/7/print 25/30


===== C7 page 26 =====
11/19/26, 1:32 PM zyBooks
Water ~~ Water ~~ Grounds Grounds
Heating Heating carafe carafe container = container Voltage Voltage
coil (5) coil (1) (5) (L) (9) L) (©) L)
Heating N/A No Yes Sub Yes Sub Yes No
coil (S)
Heating No N/A No Yes Sub Yes Sub Yes
coil (L)
Water Yes No N/A No Yes Sub Yes Sub
carafe (S)
Water Sub Yes No N/A Sub Yes Sub Yes
carafe (L)
Grounds Yes Sub Yes Sub N/A No Yes Sub
container
(©)
Grounds Sub Yes Sub Yes No N/A Sub Yes
container
L
Voltage (S) | Yes Sub Yes Sub Yes Sub N/A No
Voltage (L) | No Yes Sub Yes Sub Yes No N/A
Levels of coffee maker components:
¢ Heating coil (small, large)
¢ Water carafe (small, large)
» Grounds container (small, large)
Voltage (small, large)
7.7 Summary
Selecting the system concept
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/7/print 26/30


===== C7 page 27 =====
11/19/26, 1:32 PM zyBooks
Objectives of the concept definition phase are to select a preferred system configuration and define
system functional specifications, as well as a development schedule and cost.
Concept definition concludes the concept development stage, which lays the basis for the engineering
development stage of the system life cycle. Defining a preferred concept also provides a baseline for
development and engineering.
Activities that comprise concept definition are:
* Performance requirements analysis - relating to operational objectives.
* Functional analysis and formulation - allocating functions to components.
* Concept selection - choosing the preferred concept by trade-off analysis.
* Concept validation - confirming the validity and superiority of the chosen concept.
Functional analysis and formulation
Functional system building blocks are useful for functional definition. Selection of a preferred concept is a
systems engineering function, which formulates and compares evaluation of a range of alternative
concepts.
Functional allocation
Developing alternative concepts requires part art and part science. Certainly, the predecessor system can
act as a baseline for further concepts (assuming a predecessor is available). Brainstorming and other
team innovation techniques can assist in developing alternatives.
Functional analysis products
FBD: identify the system functions and the external organizations that interact with the system. Connect
them together either internally or externally first, whichever may be more comfortable to visualize how
your system interacts with the operational environment.
FFD: identify the system functions and connect them using logic gates: do the functions require all or just
some inputs from previous functions to execute the function?
SD: identify the organizations, users, systems, subsystems, or components of the system concept.
Connect them in time, as your scenario starts: do the interactions require a unique input or are there
multiple inputs? Similar for the outgoing messages: are there singles or simultaneous messages that go
out?
Traceability to requirements
Map the functions to the requirements and identify where there are either gaps or overallocated
functions/requirements. If there are gaps, then a requirement has no supporting functions or a function
has no requirements it supports. This will either require the systems engineer to find a suitable pairing or
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/7/print 27/30


===== C7 page 28 =====
11/19/26, 1:32 PM zyBooks
delete the function/requirement. If there are overallocated pairings, then look to decompose either the
function into additional sub functions or decompose the requirement into multiple requirements.
Concept development space
Developing the correct concept both in scope and level of detail. It may require multiple perspectives to
ensure that the team has considered the representative set of functions, interacts with the correct
organizations/systems/threats, and operating in the representative operational environment.
7.8 Problems
Ry EXERCISE = 7.8.1 ®
(a) Draw a FBD of a personal computer using functional elements as building blocks. For each
building block, consider what functions it performs, how it interacts with other building blocks,
and how it relates to the external inputs and outputs of the computer system.
Ry EXERCISE = 7.8.2 ®
(a) Develop a top-level function list for an automated teller machine (ATM) system. Limit yourself to
no more than 12 functions
Ry EXERCISE = 7.8.3 ®
(a) Given the ATM, draw a FBD of the ATM using the functions from Problem 7.8.1.
Ry EXERCISE = 7.8.4 ®
(a) Given the ATM, draw a FFD of the ATM using the functions from Problern /.8.1.
Ry EXERCISE = 7.8.5 ®
(a) Given the ATM, develop a scenario that would describe how a user would interact with the ATM
and successfully extract funds. Based on the functions from Problems 7.8.1 and 7.8.2, develop a
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/7/print 28/30


===== C7 page 29 =====
11/19/26, 1:32 PM zyBooks
SD of the scenario.
Ry EXERCISE = 7.8.6 ®
(a) Develop a set of 12 top-level requirements for the ATM system. Using the function list from
Problem 7.8.2, develop a function-requirement allocation matrix. Use no more than two functions
allocated to the same requirement, and allocate no more than two requirements per same
function.
7.9 Further reading
Baker, L., Clemente, P., Cohen, B. et al. (2000). Foundational Concepts for Model Driven System Design.
INCOSE Model Driven Design Interest Group Paper.
Balmelli, L., Brown, D., Cantor, M., and Mott, M. (2006). Model-driven systems development. IBM Systems
Journal 45 (3): 569-585.
Blanchard, B. and Fabrycky, W. (2011). Systems Engineering and Analysis, 5e. Pearson Prentice Hall.
Chase, W.P. (1974). Management of Systems Engineering. Wiley, Chapters 3, 4.
Chesnut, H. (1967). Systems Engineering Methods. Wiley.
Dam, S. (2015). DOD Architecture Framework 2.0: A Guide to Applying Systems Engineering to Develop
Integrated, Executable Architectures. SPEC Innovations.
Defense Acquisition University (2001). Systems Engineering Fundamentals. Department of Defense,
Chapters 5 and 6. http/www.dau.mil/pubscats/Pages/sys_eng_fund.aspx.
Defense Acquisition University (2006). Risk Management Guide for DoD Acquisition, 6e. Department of
Defense http://www.dau.mil/pubscats/Pages/risk_management.aspx.
Delligatti, L. (2013). SysML Distilled: A Brief Guide to the Modeling Language. Addison-Wesley Professional.
Department of Defense, Chief Information Officer (2010). The DoDAF Architecture Framework Version 2.02.
https://dodcio.defense.gov/Library/DoD-Architecture-Framework/ (accessed 25 December 2018).
Estefan, J.A. (2008). Survey of Model-Based Systems Engineering (MBSE) Methodologies. INCOSE Technical
Document INCOSE-TD-2007-003-02, Revision B.
Kasser, J. (2013). A Framework for Understanding Systems Engineering. CreateSpace Independent
Publishing Platform
Maier, M. and Rechtin, E. (2009). The Art of Systems Architecting. CRC Press
Pressman, R.S. (2001). Software Engineering: A Practitioner's Approach. McGraw Hill
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/7/print 29/30


===== C7 page 30 =====
11/19/26, 1:32 PM zyBooks

Sage, A.P. and Armstrong, J.E. Jr. (2000). Introduction to Systems Engineering. Wiley, Chapter 3.

Schmidt, D. (2006). Model-driven engineering . IEEE Computer 39 (2): 25-31.

Shortell, T.M. (ed.) (2015). INCOSE Systems Engineering Handbook: A Guide for System Life Cycle Processes
and Activities, 4e. Wiley.

The Open Group (2009). TOGAF Version 9 Enterprise Edition. Document Number G091, The Open Group.
https://www.opengroup.org/togaf (accessed 2 February 2020).
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/7/print 30/30

```
