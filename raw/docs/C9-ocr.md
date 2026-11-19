---
type: raw
source: raw/docs/C9.pdf
created: 2026-11-19
method: OCR (pdfjs-dist 4.10.38 render at 2x + tesseract.js 5.1.1 eng)
---
# C9 — SYE 6490 zyBooks chapter 9 (OCR text)

> Machine OCR of the image-only PDF [[C9.pdf]]. Raw source: do not edit. Figures and quiz selections may be garbled.

```text


===== C9 page 1 =====
11/19/26, 1:33 PM zyBooks
9.1 Architecture introduction
When we think of the word "architecture," for many people, architecture refers to buildings, and an architect
is someone who designs buildings. Over two decades ago, though, a professor at the University of
Southern California challenged that notion. He reasoned that as systems grew in complexity, the top-level
design, or more accurately the conceptual design of a system, as defined at the time, was insufficient to
guide engineers and designers to accurate and efficient designs. He looked to the field of architecture to
understand how complex systems (i.e. buildings) could be created and developed, and (as far as we
understand) coined the term "systems architecting. That man was Eberhardt Rechtin.
Architecture is associated with structures, their relationships, and expectation for their design. This applies
to complex systems, such as aircraft, power plants, and spacecraft, as much as buildings. Therefore,
Rechtin's premise was to apply the principles from the field of architecture to systems engineering, not as
a replacement, but as part of developing a system.
PARTICIPATION . B
ACTIVITY 9.1.7: Architecture []
What is systems architecture associated OJ
with?
o Structures, expectations, and
relationships
0 Structures, expectations, and
requirements
o Analysis, expectations, and
relationships
Dr. Rechtin defined the term systems architecting in this way:
The essence of architecting is structuring. Structuring can mean bringing form to function, bringing order
out of chaos, or converting the partially formed ideas of a client into a workable conceptual model. The
key techniques are balancing the needs, fitting the interfaces, and compromising among the extremes.
Read closely, the principles of concept development and definition are within his definition. Conceptual
design and components of architecting were once lumped into the phrase, "preliminary design." That term
has been replaced by the more extensive "architecting."
Role of systems architect within systems engineering
The systems architect's role is to liaise with the stakeholders and the engineering team to interpret the
stakeholders’ vision for the system and then to translate that vision into a recognizable form for the
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/9/print 1/21


===== C9 page 2 =====
11/19/26, 1:33 PM zyBooks

designers that will develop the system. This requires the architect to see the problem from different
perspectives in order to faithfully carry out the original system vision. Typically, the architect will be heavily
involved at the start of the project, as the system concept is developing and maturing. The systems
architect may be part of the team throughout the entire project as teams change and designers and other
organizations may enter and leave the project. Hopefully, the systems architect can remain as part of the
original team and retain the corporate knowledge from the origins of the system for indoctrination of new
team members as well as providing sufficient perspective during critical decision points.

9.2 Types of architecture

As there are numerous architecture frameworks, we will concentrate on the three main types of
architecture that the systems engineer will focus on: the functional, physical, and allocated. Throughout
this section, we will use a notional example of a glucose meter that is used in the healthcare domain, so as
to demonstrate the development of the three types of architecture. The glucose meter is used to calculate
how much glucose is in a patient's bloodstream, allowing the patient to then determine the next course of
action.

Functional architecture

The functional architecture is performed mainly at the start of the systems engineering project effort. It
describes the functions, or actions, that must be performed while completing the system's objective or
mission. This typically will be system or solution agnostic, and will rather focus on describing the verbs
(e.g. functions) that will describe what needs to be done. These functions may then be organized by
mission phase, and also separated by the responsible organization/system/person that will be performing
these functions, often called "swimlanes." The linkage between the functions is often what type of
information or data is being exchanged between the functions, and is often a noun. These provide a
graphical representation of the lines of responsibility, and serve as conversation between the stakeholders
to ensure which organization or system would be responsible to execute these functions. As we are still in
the conceptual phase, the system may be more of a system concept than an actual system.

rrr TION 9.2.1: Functional architecture. []
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/9/print 2/21


===== C9 page 3 =====
11/19/26, 1:33 PM zyBooks
Which statement about functional UJ
architecture is correct?
Functional architecture is
O performed at the end of the
effort.
Functional architecture describes
(QO the functions related to
performing the objective.
Functional architecture describes
QO the functions of a specific
solution.
For the functional architecture development, we start with identifying the different functions that the
glucose meter will perform, how it will interact with the environment, how it will interact with the patient,
etc. The 12 functions identified are:
F1 Invert voltage
F2 Apply negative voltage
F3 | Accept glucose solution
F4 | Accept negative voltage
F5 Generate electrical current
F6 Provide reference voltage
F7 Convert current to voltage
F8 Amplify signal
F9 Filter noise
F10 = Read voltage
F171 Consult look-up table
F12 | Provide glucose reading
Figure 9.2.1 provides an example of the glucose meter functional architecture.
Figure 9.2.1: Glucose meter example functional architecture.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/9/print 3/21


===== C9 page 4 =====
11/19/26, 1:33 PM zyBooks
F7. F8.
Convert Amplify
FS. current to signal
Generate voltage
electrical F9. Filter
current noise
Fé.
Provide
reference
voltage [ F10. Read |
F3. Accept Fa. Accept [ vohege |
glucose negative F2. Apply |
solution voltage negative F11. Consult
F12. Provide
F1. Invert glucose
——>  Function-function interface reading
Physical architecture
The next phase is the physical architecture, where the actual system components and subsystems are
developed. These are typically in a physical block diagram that shows the actual components that make
up the system. For this purpose, this is the actual system. The components may also be grouped together
that make up the subsystem. The subsystems may also be grouped together to make up the system. The
interfaces between the components and subsystems are the physical interfaces, such as wiring, internet
connections, Ethernet connections, or wireless connections. In the event of software components, this
may be thought of as a class diagram to show the data structures and the different types of information
exchanged between the classes.
poslieiali 9.2.2: Physical architecture. []
Which statement regarding physical OJ
architecture is correct?
Physical architecture deals with
O functions and subfunctions of an
actual system.
0 Physical architecture deals with a
future system.
o Physical architecture's interfaces
are the physical connections
For the physical architecture development, we focus on the physical components of the glucose meter, as
well as any components that interact with the environment and the patient. The eight components
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/9/print 4/21


===== C9 page 5 =====
11/19/26, 1:33 PM zyBooks
identified for the glucose meter are:
Voltage inverter
Strip reference electrode
P3 | Reference electrode
P4 | Test strip |
Transimpedance amplifier
v5 Operational amplifier
Low-pass filter
EC
Figure 9.2.2 provides an example of the glucose meter physical architecture.
Figure 9.2.2: Glucose meter example physical architecture.
——  Component-component connection
Allocated architecture
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/9/print 521


===== C9 page 6 =====
11/19/26, 1:33 PM zyBooks
This is where the functions and physical architectures merge, in order to determine if we have all the
functions and physical components properly allocated. This is a simple accounting of which functions are
performed by which components within the system. An ideal allocation is one function is performed only
by one component. However, in complex systems, this may not be the case, as we would have multi-
function components, where one component may perform more than one function. There is some caution
in this approach if the component fails that may cause many functions to be unable to perform. Another
approach is multiple components completing the same function - in this case, it may be either a
cooperative effort or a redundancy of components (e.g. spares ready to perform the function in the case
that the leading component fails). In the case of the cooperative effort, it is imperative that the
components must complete their functions, as some of them may be time or sequence dependent, in
order to succeed. The main purpose of the allocated architecture is to ensure that no function is left
behind so that a component in the physical architecture must satisfy the function. Otherwise, the function
is left unperformed, which may jeopardize the entire systems’ objective. Conversely, the allocated
architecture seeks to ensure that each component is gainfully employed and has some function to
perform. Otherwise, the component may be useless to the entire system and may be a waste of
resources.
During the allocated architecture phase, we look to match up the functions to the physical components.
Ideally, there will be a one-to-one mapping, but not all the time. The important concept is to make sure that
all functions and all components are accounted for. If there are not, then we must go back to either the
functional or physical architecture to determine where functions/components should be combined,
modified, added, or deleted. Table 9.2.1 provides the allocation of our glucose meter functions and
components, as well as identifying the frequency of how often the functions would be executed by the
components. Figure 9.2.3 provides a visual example of the glucose meter allocated architecture, where the
functions are the light-colored blocks and connected by arrows, and the physical components are labeled
as the grey blocks and allocated to the functions with the dashed lines
Table 9.2.1: Glucose meter example allocated architecture list.
Physical components
P1 P2 [P&) P4 ES! P6
Strip
Voltage reference Reference Test Transimpedance Operational
inverter electrode electrode = strip amplifier amplifier
Functions F1 Invert 60 Hz
voltage
F2 Apply 60 Hz
negative
voltage
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/9/print 6/21


===== C9 page 7 =====
11/19/26, 1:33 PM 2zyBooks
Strip
Voltage reference Reference Test  Transimpedance Operational
inverter electrode electrode strip amplifier amplifier
Accept 1
glucose second
solution
Accept 60 Hz
negative
voltage
Generate 60 Hz
electrical
current
Provide 60 Hz
reference
voltage
Convert 60 Hz
current
to
voltage
Amplify 60 Hz
signal
Filter
noise
Read
voltage
Consult
look-up
table
Provide
glucose
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/9/print 7/21


===== C9 page 8 =====
11/19/26, 1:33 PM zyBooks
Figure 9.2.3: Glucose meter example allocated architecture.
P5
cei
Pi amplifier
J
.
F7. F8 Fa
Convert Ampiiiy  - -| Operational |
Fs current to signal | amplifer |
Generate voltage
P4 _.-=="] electrical fe
= I current 3 ro noise filter
x i Provide 4 reference
\ Ss. reference electrode
a
F3. Accept Fa, Accept voltage |,
glucose negative F2. Apply - *
solution voltage negative £2 Bn F11. Consult | J Pa User
voltage look-up table |" ~ 1 interface
fi
F12. Provide |,’
F1. Invert P1 glucose
voltage ~ 4 Voltage reading
— Function—function interface Ilene
- === Component-function allocation
9.3 Architecture frameworks
Architectures are used extensively now in large, complex systems development programs. Once system
architecture is requested, the architect and his team have large latitude in developing and integrating
products. This initially led to architectures that were technically accurate but diverse in their structure. In
order to standardize the architecture development effort, and the products associated with architectures,
many organizations developed and mandated the use of architecture frameworks.
An architecture framework is a set of standards that prescribes a structured approach, products, and
principles for developing system architecture. Two early frameworks that emerged were the Command,
Control, Communications, Computers, Intelligence, Surveillance and Reconnaissance (C4ISR) Architecture
Framework mandated by the US DoD, and The Open Group Architecture Framework (TOGAF) developed
for commercial organizations. Both of these early frameworks have evolved significantly and are expected
to continue to evolve
The early frameworks were focused on individual systems and their architectures. Newer versions,
however, have expanded into the field of enterprise architecture, a subset of enterprise engineering, or
enterprise systems engineering. All of the current versions, including DODAF and TOGAF, have enterprise
editions of their frameworks.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/9/print 8/21


===== C9 page 9 =====
11/19/26, 1:33 PM zyBooks
Many architecture frameworks exist that can be applied to systems development, even if the primary
purpose is enterprise architecting. Below is a selected list of architecture frameworks:
+ DOD Architecture Framework (DODAF)
+ The Open Group Architecture Framework (TOGAF)
* The Zachman Framework
* Ministry of Defense Architecture Framework (MODAF)
+ Federal Enterprise Architecture Framework (FEAF)
+ NATO Architecture Framework (NAF)
« Treasury Enterprise Architecture Framework (TEAF)
+ Integrated Architecture Framework (IAF)
+ Purdue Enterprise Reference Architecture Framework (PERAF)
Te opTioN 9.3.1: Architecture frameworks. []
What are valid architecture frameworks? 0
O TOGAF, FEAF, and USA
O TEAF, DODIN, and PERAF
O NAF, IAF, and DODAF
DODAF.
Although by no means more important or "better" than any other framework, we discuss the basic
products of the DODAF to illustrate the basic components of a framework. The DOD framework, like all
frameworks mentioned, is divided into a series of perspectives or viewpoints. Figure 9.3.1 depicts these
viewpoints using a figure from the DODAF description. The viewpoints can be observed in three bundles.
Figure 9.3.1: DODAF Version 2.0.2 viewpoints.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/9/print 9/21


===== C9 page 10 =====
11/19/26, 1:33 PM zyBooks
FE oS§ timing. and deployed capabilty ~~ © 5B §
VR Seal
a = Bas 5
| £8 ©zyBooks 11/19/26) BaEd
, 8 dg WAYNESYE6490 Rip Br 2h)
23 EE & 28828
i | EEE jin
5 5 2BE,
The first consists of four viewpoints that describe the overall system and its environment: Capability,
Operational, Services, and Systems. The intent for this bundle is that the system concept development
starts at the beginning with the Capability viewpoints, in order to define what broad capabilities the system
should have. This may be a means to solicit initial stakeholders on what types of capabilities should be
considered. After the capabilities are completed, the architect then moves on to develop the Operational
viewpoints, in which different scenarios and concepts of operations area are explored to further develop
the system's role in the operational environment. After this is complete, then the different Services
viewpoints are derived from the operational insight, which defines the different services that may be
needed from the system. Finally, the Systems viewpoints may be developed after understanding what is
required from the three previous viewpoints.
The second bundle consists of the underlying principles, infrastructure, and standards: All, Data and
Information, and Standards. The All viewpoints provide some configuration control and establish the
overall intent of the architecture. The Data and Information viewpoints define the types of data that would
be expected to be exchanged throughout the system. Finally, the Standards viewpoints catalog the
different standards that may be applicable to the entire system architecture. The second bundle is
portrayed sideways, as it is intended to be continually applied and refined at each part of the architecture,
as it progresses from Capability viewpoints down to the Systems viewpoints.
The final bundle is the Project viewpoint, which serves to provide structure in the form of project
management as the system architecture is under development. Similar to the second bundle, this will be
updated throughout the entire architecture development.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/9/print 10/21


===== C9 page 11 =====
11/19/26, 1:33 PM zyBooks
Version 2 of this framework is easily scalable from the system level to the enterprise level, where multiple
systems are under development and would be integrated into legacy systems architecture. In fact, each of
the three major system-level architecture frameworks, DODAF, MODAF, and TOGAF, are now compatible
with enterprise development efforts. Furthermore, with the addition of a Services viewpoint, Service-
Oriented architectures are now possible within the DODAF.
Within each viewpoint, a set of views is defined. A total of 52 views are defined by DODAF, organized within
the 8 viewpoints. For each view, a variety of methods and techniques are available to represent the view.
For example, one view within the Operational viewpoint is the Operational Activity Model. This view can be
represented by a variety of models, such as the functional flow block diagram. Other models can be used
to represent the Operational Activity Model, such as an IDEFQ diagram or a combination of diagrams.
Thus, an architecture framework will typically have three layers of entities: a set of viewpoints that define
the framework, a set of views that define each viewpoint, and a set of models that can represent the view.
Every large system development effort must have a minimum set of architecture views. Rarely will system
architecture contain all 52 architecture views. Pertinent views are decided before hand by the systems
engineer and system architect, depending on the intended communication and the appropriate
stakeholders.
The key to developing successful system architectures is to understand the purpose of the architecture.
Although each system development effort is different, depending on the magnitude and complexity of the
system, all architectures have at least one common purpose: to communicate information. Choosing
which framework to use, which viewpoints within the framework, which views within the viewpoint, and
which models within the view all depends on the purpose the architect is trying to achieve. DODAF Version
2.0.2 emphasizes "fit for purpose,’ which encourages the systems architect to produce only the viewpoints
and views that are applicable to the system development at that particular time. It does no good to
generate all the views if they are neither needed nor applicable to the system. As the systems architect
understands and learns more about the system, then additional views may be added to the architecture
The existing frameworks define the superset of viewpoints and views that may be included within the
architecture. Within each view, the framework typically suggests candidate models, which can be used to
represent the view. A hallmark of the current frameworks, however, is the flexibility inherent within each
view. If the architect desires to use a model not included in the candidate list, he can - as long as he does
not violate the overall framework constraints.
For example, many of the current frameworks were initially defined using traditional, structured analysis
models (e.g. IDEFO, FFBD, and data flow diagrams) to define their views. However, engineers familiar with
object-oriented (00) models began to use a combination of 00 and structured analysis models to
represent views. As the trend increased, the organizations responsible for the common architecture
frameworks revised the available models to include OO models that can represent the views.
As of this publication, the Unified Architecture Framework (UAF) has been released and supplants DODAF;
it is more amenable to integration with SysML models and commercial applications.
https://leam. zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/9/print 121


===== C9 page 12 =====
11/19/26, 1:33 PM zyBooks
9.4 Architectural views
The notion of architectural views is to develop representations of a system from multiple perspectives, or
views, to assist the stakeholders in understanding a system concept (and making those valuable trade-off
decisions) before extensive development has occurred. While many different architecture development
methods and guidelines exist today, all have a very common set of these perspectives. In general, system
architecture will present three common views of a system
Operational view
This representation is from the users’, or operators’, perspective. This view would include products that
address operational system phases, scenarios, and task flows. Information flow from the users’
perspectives might also be addressed. User interfaces would also be described. Example products that
might be included in this view would be operational figures or graphics, scenario descriptions (including
use cases), task flow diagrams, organization charts, and information flow diagrams.
Logical view
This representation is from the manager's or customer's perspective. The logical view would include
products that define the system's boundary with its environment and the functional interfaces with
external systems, major system functions and behaviors, data flow, internal and external data sets,
internal and external users, and internal functional interfaces. Example products for this view would be
functional flow block diagrams, context diagrams, N2 diagrams, IDEFO diagrams, data flow diagrams, and
various stakeholder-specific products (including business-related products).
Te erATION 9.4.1: Logical view. []
Which is included in the logical view? OJ
o Developed from the customer's
perspective
o Developed from the operator's
perspective
o Developed from the designer's
perspective
Physical view
This representation is from the designers’ perspective. This view would include products that define the
physical system boundary, the system's physical components and how they interface and interact
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/9/print 12/21


===== C9 page 13 =====
11/19/26, 1:33 PM zyBooks
together, the internal databases and data structures, the IT infrastructure of the system and the external IT
infrastructure with which the system interfaces, and the standards in force in its development. Example
products include physical block diagrams down to a fairly high level of detail, database topologies,
interface control documents (ICDs), and standards
Different architectural guidelines and standards may use different names, but all three of these
perspectives are included in every architectural description.
A common question from someone just introduced to the concept of systems architecting is, "What is the
difference between architecting and designing?" A convenient method of answering that question is to
delineate the uses of architecture versus a design.
System architecture is used
+ To discover and refine operational and functional requirements
+ To drive the system to a specific use or purpose
+ To discriminate between options
* To resolve make/buy decisions
A system design is used
+ To develop system components
+ To build and integrate system components
+ To understand configuration changes as the system is modified
The nature of these uses suggests there is a difference between architecting and engineering. Systems
architecting is largely an inductive process that focuses on functionality and behavior. Consequently,
architecting deals with unmeasurable parameters and characteristics as much if not more than
measureable ones. The toolset is largely un-quantitative and imprecise - diagramming is a large
component of the architect's toolset. Heuristics typically guide an architect's decisions rather than
algorithms.
Design engineering can be contrasted with architecting, since it relies on deductive processes. Engineering
focuses on form and physical decomposition and integration. Consequently, design engineering deals with
measurable quantities, characteristics, and attributes. Thus, analytical tools derived from physics are the
engineer's primary tools.
Given these characteristics of the two fields (which should certainly not be considered loosely coupled),
the architect tends to be active in the early phases of the system development life cycle. The architect
tends to be rather dormant during the detailed design, fabrication, and unit testing phases. integration and
system testing will see the architect emerge again to ensure requirements and top-level architectures are
being followed. In contrast, the design engineer's activity peaks during the architect's dormant phases.
ATION 9.4.2: Physical view. []
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/9/print 13/21


===== C9 page 14 =====
11/19/26, 1:33 PM zyBooks
Which describes a use of a system design? UJ
© Todiscriminate between options
0 To build and integrate system
components
oO To discover and refine
requirements
Architecting in the engineering hierarchy
With the differences between architecting and engineering, it is obvious the two activities are separate. An
obvious question then arises: who works for whom? Although there are exceptions, systems architecting
is a subset of systems engineering. This is different from the role and place of the traditional architect,
which is typically at the top. When a new building is designed, developed, and constructed, the architect
plays the primary role in the building's design and continues with that prominent role throughout
development and construction. In systems development, the systems engineer holds the prominent
technical position.
9.5 Architecture development
Systems engineers must have some knowledge of how systems architectures are developed, in order to
effectively communicate between the different teams: stakeholders, users, designers, maintainers, etc. A
brief approach that systems engineers can take while developing some of the architecture types is listed
below.
As the stakeholders have some vision of how their intended system will operate, the architect interfaces
with them and learns on what system concept should perform. Utilizing drawings and descriptions of the
operational environment, the stakeholders can then paint a picture of what the environment looks like;
what the system must do; what it must face, collaborate, combat, or overcome; and what the envisioned
end state would look like after successful completion of its objective. During this description, the
functional architecture starts to come to life by documenting the various functions that are being
performed, both by the principal system, but also by the collaborating systems as well as the adversary
systems. Stakeholders are consulted to ensure that the correct functions are being described, as well as
the linkage between various functions.
The architecture development continues to the physical perspective to define the actual components
within the system that will perform these functions. The physical architecture will continue to be
constructed as multiple components will be grouped to the subsystems, and then grouped in turn to form
the system. This process will continue for the collaborating and adversary systems as well, possibly
uncovering specific interoperability features (e.g. correct data fields, data formats, periodicity) that must
be resolved between different systems.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/9/print 14/21


===== C9 page 15 =====
11/19/26, 1:33 PM zyBooks
The architecture development concludes with consulting between the two existing architecture products
to properly allocate all functions and components. This may be an iterative exercise as the designers and
functional architects require some coordination to ensure all components and functions are accounted
for. If not, then a rework of the requirements, functions, or design may be necessary to solve the allocation
problem.
PARTICIPATION . B
ACTIVITY 9.5.1: Architecture development. []
Which statement is correct regarding UJ
development of systems architecture?
The stakeholder's perspective can
© inform the components and
functions.
The physical perspective may
O inform the vision of how a system
will operate.
0 Allocation between functions and
components is performed.
9.6 Architecture traceability
After each stage of the architecture development is complete, there should be some traceability between
the various systems engineering artifacts. Functional architecture will link to the requirements that they
satisfy. Physical architecture will link to the functions that they execute. Other nonfunctional requirements
may also be identified to what part of the physical system must be evaluated (e.g. safety, durability,
resilience, maintainability, interoperability requirements). Eventually, all parts of the architecture may be
traceable to other parts. The current commercial toolsets provide this feature, so the systems engineer
does not have to manually create and maintain this traceability, which is fortunate in the event that the
system complexity increases. Traceability is also valuable when changes are made to the architecture,
design, tests, or requirements: what happens when one part is changed? How much of the other parts
need to be modified to adapt to that change? To manually review each element that is affected every time
a change occurs would be an extraordinary effort. Existing toolsets can automatically identify what is
affected (and often perform the modification) when a change occurs within the architecture.
Stakeholders can also use the traceability to show where their vision and direction has impacts on the
architecture development. Architects can also use the traceability to ensure that the direction is faithfully
implemented, while following constraints, standards, and other stakeholder competing needs. It is
precisely this form of traceability that could promote understanding among competing stakeholders to
show how the system concept will be developed, which may promote additional cooperation.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/9/print 15/21


===== C9 page 16 =====
11/19/26, 1:33 PM zyBooks

Architecture allocation

As mentioned before regarding the allocation of functions to components, the architecture traceability

may satisfy the allocation, in addition to automatically alerting the architect if too many functions are

levied on one component, so as to avoid a single point of failure. Evaluating how the allocation between
functions and components may also give a sense of importance on certain functions and components, in
which additional resiliency to failure may be warranted. Some of the resiliency may come in the form of
redundant components, ready spares, additional logics, or other means to ensure that the system

continues to function when confronted with some form of degradation. Allocation can then be used in a

form of simulation or analysis to ensure that the architecture under development can handle the various

environments and threats that the system was designed to confront.
PARTICIPATION . B .

ACTIVITY 9.6.1: Architecture allocation. []
What should the architect and SE consider OJ
when allocating the architecture elements?

o Requirements allocated to
components

o Functions allocated to
components

Io) Evaluation of the allocation
between testing and components

Toolsets

Many commercial toolsets are available to develop architecture products. When considering the selection

of the toolsets, systems engineers should consider several factors. The primary choice is the expertise of

the architect in order to generate the desired products for the stakeholders. The architect must be
confident in their ability to produce the artifacts, promote interoperability, and evaluate the development
when presented the operational environments and challenges the system would face. The next important
choice is the collaboration potential within the project: if organizations within the team are using the same
tool, there is likely a greater chance of communication efficiencies to be gained, and less chance of
confusion on terminology that may be tool-specific. Mutual understanding and a more robust system
design should be expected if the team is working with the same toolset. Other factors to consider toolsets

may be stakeholder familiarity with the toolsets, either by reputation or previous experience, where a

knowledgeable stakeholder can be powerful in describing their system vision and capabilities.

Additional features that can assist the systems engineer and the systems architect are exportable

formats, such as images or reports that describe the technical details of the architecture. Digital data

exports can provide additional interoperability and understanding of the architecture, in terms of
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/9/print 16/21


===== C9 page 17 =====
11/19/26, 1:33 PM zyBooks

collaboration with the team. Many toolsets have the ability to create an interactive website that users can

walk through the architecture, but do not require the actual tool to read the products.

9.7 Architecture validation

Validating the architecture depends on the purpose, audience, and products developed. If the architecture

is intended to capture existing processes and capabilities of existing systems in order to document and

educate others, then this may be a relatively straightforward task, as there should be current users that are
familiar with the system that can help verify that the product is an accurate representation of the system

When different users of the same system come together for their critique, it may be enlightening for all

parties to appreciate their peers (which may or may not be known) on how the system is being used. It is

also instructional for current users as well as new stakeholders that wish to understand how the system
works.

If the architecture is intended to portray a future "to-be" system concept, this may be more of a challenge

to find the right stakeholders to help validate the concept, particularly if the system is a radical departure

from existing designs and missions. The systems architect must seek out the right type of stakeholder
that holds an open mind, is willing to accept other ideas (which may be radically different than their own),
and have a sense of trust to allow the system architecture to develop and evolve to attain the future
objective. Representative users should also be carefully selected, as some users will revert back to the
current way of operations, and may not be willing to provide sufficient critical thoughts to see how the
future system would operate. It is important to have stakeholders and partners to keep in mind future
operations, environments, threats, partnerships, and opportunities to envision a realistic future system
concept for which to develop.

PARTICIPATION . .

ACTIVITY 9.7.1: Architecture validation. []
What should be considered when a "to-be" OJ
concept is developed?

O Find any stakeholders.
O Select the correct users.
(O Focus on current operations.

Validation of the concept may emerge when a sufficient sampling of the population of users, maintainers,

and stakeholders have been exposed to the architecture. This may be realized during exercises or limited

utility experiments where future concepts are tested in a future operational environment. It is here that the
architecture can be tested and evaluated on whether it holds promise in the future world, or can be
evaluated and discarded/maodified if the results are not satisfactory. Collection of objectives, exercise data,
and questions to evaluate the architecture concept may be used to determine the utility of the

architecture.

https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/9/print 17/121


===== C9 page 18 =====
11/19/26, 1:33 PM zyBooks
9.8 Summary
Architecture introduction
The systems architect's role is to liaise with the stakeholders and the engineering team to interpret the
stakeholders’ vision for the system and then to translate that vision into a recognizable form for the
designers that will develop the system. This requires the architect to see the problem from different
perspectives in order to faithfully carry out the original system vision.
Types of architecture
As there are numerous architecture frameworks, we will concentrate on the three main types of
architecture that the systems engineer will focus on: the functional, physical, and allocated. The functional
architecture is performed mainly at the start of the systems engineering project effort. It describes the
functions, or actions, that must be performed while completing the system's objective or mission. The
next phase is the physical architecture, where the actual system components and subsystems are
developed. These are typically a physical block diagram that shows the actual components that make up
the system. This is where the functions and physical architectures merge, in order to determine if we have
all the functions and physical components properly allocated. This simple accounting of functions is
performed by which components are within the system.
Architecture frameworks
An architecture framework is a set of standards that prescribes a structured approach, products, and
principles for developing system architecture. Every large system development effort must have a
minimum set of architecture views. The key to developing successful system architectures is to
understand the purpose of the architecture. Although each system development effort is different,
depending on the magnitude and complexity of the system, all architectures have at least one common
purpose: to communicate information.
Architectural views
Architecture frameworks define the structure and models used to develop and present system
architecture. These frameworks are meant to ensure consistency across programs in articulating the
various perspectives. In general, system architecture will present three common views of a system:
* Operational view: This representation is from the users’, or operators’, perspective.
+ Logical view: This representation is from the manager's or customer's perspective.
* Physical view: This representation is from the designers’ perspective.
Architecture development
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/9/print 18/21


===== C9 page 19 =====
11/19/26, 1:33 PM zyBooks
As the stakeholders have some vision of how their intended system will operate, the architect interfaces
with them and learns on what system concept should perform. The architecture development continues to
the physical perspective to define the actual components within the system that will perform these
functions. The architecture development concludes with consulting between the two existing architecture
products to properly allocate all functions and components.
Architecture traceability
After each stage of the architecture development is complete, there should be some traceability between
the various systems engineering artifacts. Functional architecture will link to the requirements that they
satisfy. Physical architecture will link to the functions that they execute. Other nonfunctional requirements
may also be identified to what part of the physical system must be evaluated (e.g. safety, durability,
resilience, maintainability, interoperability requirements). Eventually, all parts of the architecture may be
traceable to other parts.
Architecture validation
It is vital to identify the purpose of the architecture in order to properly validate it. If the architecture is
intended to portray a future "to-be" system concept, this may be more of a challenge to find the right
stakeholders to help validate the concept, particularly if the system is a radical departure from existing
designs and missions. If the architecture is intended to capture existing processes and capabilities of
existing systems in order to document and educate others, then this may be a relatively straightforward
task, as there should be current users that are familiar with the system that can help verify that the
product is an accurate representation of the system.
9.9 Problems
Ry EXERCISE = 9.0.1] ®
(a) Develop functional architecture views for a public transportation system concept; generate a
functional architecture that contains eight to ten functions.
Ry EXERCISE = 9.0.2 ®
(a) Develop physical architecture views for a public transportation system concept; generate a
physical architecture that contains eight to ten components
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/9/print 19/21


===== C9 page 20 =====
11/19/26, 1:33 PM zyBooks
Ry EXERCISE © 0.03 ®
(a) Develop allocated architecture views for a public transportation system concept; generate an
allocated architecture that is based on 9.9.7 and 9.9.2 products.
Ry EXERCISE = 9.0.4 ®
(a) Describe how the systems architect would use the architecture during concept development.
Describe how the systems engineer would use the architecture during concept development. In
what ways are the architect and engineer similar? How are they different?
Ry EXERCISE © 9.0.5 ®
(a) Compare and contrast how DODAF and TOGAF are similar and different in terms of users, usage,
and application.
Ry EXERCISE = 9.90.6 ®
(a) Describe how architecture validation would be performed in the case of the public transportation
architecture. Who would need to be consulted? What are some questions to ask? What would be
a successful outcome?
9.10 Further reading
Delligatti, L. (2013). SysML Distilled: A Brief Guide to the Modeling Language. Addison-Wesley Professional.
Department of Defense, Chief Information Officer (2010). The DoDAF Architecture Framework Version 2.02.
https:/dodcio.defense.gov/Library/DoD-Architecture-Framework (accessed 25 December 2018)
Estefan, J.A. (2008). Survey of Model-Based Systems Engineering (MBSE) Methodologies. INCOSE Technical
Document INCOSE-TD-2007-003-02, Revision B.
International Council on Systems Engineering (2015). Systems Engineering Handbook: A Guide for System
Life Cycle Processes and Activities, Version 4.0. Wiley.
Maier, M. and Rechtin, E. (2009). The Art of Systems Architecting. CRC Press.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/9/print 20/21


===== C9 page 21 =====
11/19/26, 1:33 PM zyBooks
The Open Group (2009). TOGAF Version 9 Enterprise Edition. Document Number G091.
http://www.opengroup.org/architecture.
Yanez, M. (2013) Glucose Meter Fundamentals and Design. Freescale Semiconductor.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/9/print 21/21

```
