---
type: raw
source: raw/docs/C16.pdf
created: 2026-11-19
method: OCR (pdfjs-dist 4.10.38 render at 2x + tesseract.js 5.1.1 eng)
---
# C16 — SYE 6490 zyBooks chapter 16 (OCR text)

> Machine OCR of the image-only PDF [[C16.pdf]]. Raw source: do not edit. Figures and quiz selections may be garbled.

```text


===== C16 page 1 =====
11/19/26, 1:35 PM zyBooks
16.1 Integrating the total system
As its name implies, the integration phase has the objectives of assembling and integrating the engineered
components of the new system into an effectively operating whole, and demonstrating that the system
meets all of its operational requirements. The goal is to qualify the system's engineering design for release
to production and subsequent operational use.
As previously noted, the systems engineering life cycle model defines integration as a separate phase of
system development because its objectives and activities differ sharply from those of the preceding
portion called the engineering design phase. These differences are also reflected in changes in the primary
participants engaged in carrying out the technical effort.
If all of the building blocks of a new system were correctly engineered, and if their design was accurately
implemented, their integration and subsequent evaluation would be relatively straightforward. In reality,
when a team of contractors develops a complex system during a period of rapidly evolving technology, the
above conditions are never fully realized. Hence, the task of system integration is always complex and
difficult and requires the best efforts of expert technical teams operating under systems engineering
leadership.
Hence, the integration phase may begin with very considerable preparation remaining and may therefore
proceed considerably slower than originally planned. The purpose of this chapter is to describe the
essential activities that are typically required in this phase, a number of problems that are commonly
encountered, and some of the approaches to helping overcome the resulting obstacles. Additional topics
such as agile systems engineering, human factors, and system of systems (SoS) engineering are also
addressed with respect to integration.
Place of integration in the system life cycle
Figure 16.1.7 shows two different aspects of the relation between the integration and evaluation phase
and its immediately adjacent phases in the system life cycle. Figure 16.1.1 is a functional flow view, which
shows the integration phase to be the transition from engineering design to production and operation. Its
inputs from the engineering design phase are an engineered prototype, including components. The
outputs of the integration and evaluation phase are system production specifications and a validated
production system design.
Figure 16.1.1: Integration and evaluation phase in system life cycle.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/16/print 118


===== C16 page 2 =====
11/19/26, 1:35 PM zyBooks
Test and evaluation System production
plan specifications
Integration and
evaluation ER "
i. . roduction an
Engineering design Syste integration deployment
ee SYSIOM ORE | azeed Aloma |
ER \VNESYE6490RappSDrinog
Engineered Production
components system
The differences in the primary objectives, activities, and technical participants of the integration and
evaluation phase from those of the engineering design phase are summarized in the following paragraphs.
Program focus.
The engineering design phase is focused on the design and testing of the individual system components
and is typically carried out by a number of different engineering organizations, with systems engineering
and program management oversight being exercised by the system developer. On the other hand, the
integration phase is concerned with assembling and integrating these engineered components into a
complete working system.
Program participants.
The primary participating technical groups in the integration phase are systems engineering and design
engineering. These personnel will represent multiple functions and disciplines of the system, typically
organized around the component/subsystem capabilities.
Critical problems.
The system integration process represents the first time that fully engineered components and
subsystems are linked to one another and made to perform as a unified functional entity. Despite the best
plans and efforts, the integration of a system containing newly developed elements is almost certain to
reveal unexpected incompatibilities. At this late stage in the development, such incompatibilities must be
resolved in a matter of days rather than weeks or months. The same is true when deficiencies are
discovered in system evaluation tests. Any crash program to resolve such critical problems should be led
by systems engineers working closely with the project manager.
Systems engineering method in integration
The integration steps will follow the design of the components as they are developed to satisfy the system
requirements. As the functional design of the system has been completed in previous phases, the
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/16/print 2/18,


===== C16 page 3 =====
11/19/26, 1:35 PM zyBooks

functional definition step relates to the integration facilities. The physical definition or synthesis step

corresponds to subsystem and system integration, the components having been implemented in previous

phases.

System integration.

Typical activities include:

+ Integrating the tested components into subsystems and the subsystems into a total operational
system by sequential aggregation and testing of the constituent elements.

+ Designing and building integration test equipment and facilities needed to support the system
integration process and demonstrate end-to-end operation.

Pa eTATION 16.1.7: Integration Activities. []
Which of the following is an activity of OJ
systems integration?

Prototyping system elements to
© determine their level of
performance.
Powering subsystems to
(© understand whether this aspect
of the design was correct.
o Developing integration test
equipment and facilities.

Agile systems engineering and integration

Systems being developed with the agile approach will experience a number of integration efforts in the

sprint cycle, as they are developed, integrated, and tested. This approach will provide potential users many

times to evaluate the additional progress and capabilities since the last sprint in order to test and provide
feedback.

As the agile principles strive for a continuous integration, it will be dependent on the development team to

determine their desired integration and testing periodicity - for small projects, this may occur daily, and for

larger projects, this may occur weekly. During the scrum is where coordination should be planned and
resources allocated if the integration efforts require additional staffing and/or attention. Attention should
be paid toward planning near-term and far-term integration efforts and the implications that it may have

on the overall system development.

https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/16/print 3/18


===== C16 page 4 =====
11/19/26, 1:35 PM zyBooks
16.2 System integration hierarchy
In the engineering of new complex systems with many interacting components, integration at the system
level cannot begin until the system has been fully assembled and demonstrated to operate as a unified
whole. There is a high likelihood that some of the interfaces among the elements may not fit or function
properly, or that one or more interactions among them may fall outside prescribed tolerances. Thus,
experience has shown that no matter how thoroughly the individual components have been tested, there
almost always remain unforeseen incompatibilities that do not reveal themselves until the system
elements are brought together. Such discrepancies usually require changes in some components before
the integrated system works properly. These changes, in turn, frequently require corresponding alterations
in test equipment or procedures and must be reflected in all relevant documentation. This section
describes the general process and problems involved in integrating a typical complex system.
The successful and expeditious integration of a complex system depends on how well it has been
partitioned into subsystems that have simple interactions with one another and are themselves
subdivided into well-defined components. The integration process can be thought of as the reverse of
partitioning. It is normally accomplished in two stages: (i) the individual subsystems are integrated from
their components and (ii) the subsystems are assembled and integrated into the total system. At intervals
during both stages, the assembled elements are tested to determine whether or not they fit and interact
together in accordance with expectations. In the event that they do not, special test procedures are
instituted to reveal the particular design features that need to be corrected. Throughout the entire process,
system integration proceeds in an orderly, stepwise manner with system elements added one or two at a
time and then tested to demonstrate proper operation before proceeding to the next step. This procedure
maintains control of the process and simplifies diagnosis of discrepancies. The price for this stepwise
integration of the system is that at every step, the test equipment must simulate the relevant functions of
the missing parts of the system. Nevertheless, experience in the development of large systems has
repeatedly demonstrated that the provision of this capability is, in the long run, quite cost-effective. In the
integration of large software programs, this is frequently done by connecting the "program executive" to
nonfunctioning modules, which are successively replaced one at a time by functioning modules.
Determining the most effective order of assembly and selecting the optimum test intervals are critical to
minimizing the effort and time needed to accomplish the integration process. Since both system-level
knowledge and test expertise are essential to the definition of this process, the task is normally assigned
to a special task team comprised of systems engineers and test specialists.
Subsystem integration
As noted previously, the integration of a subsystem (or system) from its component parts is normally a
stepwise assembly and test process in which parts are systematically aggregated, and the assembly is
periodically evaluated to reveal and correct any faulty interfaces or component functions as early in the
process as practicable. The time and effort required to conduct this process is critically dependent on the
skillful organization of the test events and efficient use of facilities. Some of the most important
considerations are discussed below.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/16/print 4/18


===== C16 page 5 =====
11/19/26, 1:35 PM zyBooks
The order in which system components are integrated should be selected to avoid the need to construct
special input generators for simulating components within the subsystem, that is, other than those
simulating inputs from sources external to the subsystem being integrated. Thus, at any point in the
assembly, the component that is to be added should have inputs that are derivable either from generators
of external inputs or the outputs of components previously assembled.
The above approach means that subsystem integration should begin with components that have only
external inputs, either from the system environment or from other subsystems. Examples of such
components include:
1. Subsystem support structures
2. Signal or data input components (e.g. external control transducers)
3. Subsystem power supplies
The application of the above approach to the integration of a simple subsystem is illustrated in Figure
16.2.1, in which the subsystem under test is composed of three components. The configuration of
components in the figure is purposely chosen so that each component has a different combination of
inputs and outputs. Thus, component A has a single input from an external subsystem and two outputs -
one an internal output to B and the other to another subsystem. Component B has no external interfaces -
getting its input from A and producing an output to C. Component C has two inputs - one external and the
other internal, and a single output to another subsystem.
Figure 16.2.1: Subsystems configuration.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/16/print 5/18,


===== C16 page 6 =====
11/19/26, 1:35 PM zyBooks
Subsystem
Input —————]
ores B15
= 5
&
Output
como Ho 2
Subsystem model
Actual
Input A Predicted faci
commands model response pred
inputs 4
gonizol Ci arator
unit op
Test criteria
Test Test Test performance
commands manager
The special features of the test configuration are seen to be:

1. A compound input generator to provide the two external inputs to the subsystem - one input to A and
the other input to C.

2. Internal test outputs from the interfaces between A and B and between B and C. These are needed
to identify the source of any observed deviation in overall performance and are in addition to the
external subsystem outputs from A and C.

3. A compound element model containing the functions performed by the constituent components and
providing the predicted outputs of the test interfaces.

Following the integration sequence approach described above, the configuration in Figure 16.2.1 would be
assembled as follows:

1. Start with A, which has no internal inputs. Test A's outputs.

2. Add B and test its output. If faulty, check if input from Ais correct.

3. Add C and test its output.

The above integration sequence does not require the construction of input generators to provide internal
functions and should rapidly converge on the source of a faulty component or interface.

The approach described above works in the great majority of cases but must, of course, be carefully
reviewed in the light of any special circumstances. For example, there may be safety issues that make it
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/16/print 6/18,


===== C16 page 7 =====
11/19/26, 1:35 PM zyBooks
necessary to leave out or add steps to circumvent unsafe testing conditions. Temporary unavailability of
key components may require substitution or simulation of elements. Particularly, critical elements may
have to be tested earlier than in the ideal sequence. Systems engineering judgment must be applied in
examining such issues before defining the integration sequence.
PARTICIPATION . .
| Reva 16.2.1: Element Integration. []
Which of the following principles should be UJ
followed in selecting the order of component
integration?
Components that require internal
© input generators should be given
priority.
Internal inputs should be
O simulated and closely resemble
actual internal inputs.
Components that rely solely on
o external inputs should be
assembled before components
with internal inputs.
Components needing no special
o equipment can wait until other
components have been
integrated into the subsystem
Total system integration
The integration of the total system from its subsystems is based on the same general principles as those
governing the integration of individual subsystems, described in the preceding paragraphs. The main
differences are those of relative scale, complexity, and hence criticality. Faults encountered at this stage
are more difficult to trace, costly to remedy, and have a greater potential impact on overall program cost
and schedule. Hence, more detailed planning and direction of the test program are in order. Under these
conditions, the application of systems engineering oversight and diagnostic expertise are even more
essential than in the earlier stages of system development.
System integration test facility.
It was noted that specially designed facilities are normally required to support the integration and test of
systems and their major subsystems. This is even truer for the assembly and integration of total systems.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/16/print 7118


===== C16 page 8 =====
11/19/26, 1:35 PM zyBooks

Often, such a facility is gradually built up during system development to serve as a "test bed" for risk

reduction testing and may be assembled in part from subsystem test facilities.

As in the case of subsystem integration test facilities, the system integration facility must provide for

extracting data from test points at internal boundaries between subsystems, as well as from the normal

system outputs. It should also be designed to be flexible enough to accommodate system updates. Thus,
the design of the integration facilities needed to achieve the necessary test conditions, measurements,
and data analysis capabilities is itself a major systems engineering task.

ATION 16.2.2: System Integration. []
Which of the following represents the OJ
difference between system element and
total system integration?

Total system integration
increases the overall complexity

o and requires significant
resources.
Many more flaws are

O encountered when integrating
subsystems into a total system.
System testing cannot be
planned ahead of time since

o subsystem testing results are
only available after integration.

System of systems integration

SoS integration can be similar to a single system integration approach, but different in certain ways. The

similarities are that interfaces between elements (for a SoS, these elements are systems, and for a single

system, these elements are components and subsystems) will still remain and still be concerned with
units, timing, and understanding. Integration planning and collection of skill sets will occur similar to the
single system, although it will encompass additional companies and organizations that are involved with
each system. Sometimes, this synergy of engineers can provide a unique or more efficient perspective
that can benefit additional systems that are involved.

Where this may differ in SoS is the lack of transparency and understanding inside each of the systems.

Think of integrating a series of black boxes - we will know the interfaces between the boxes, but do not

have insight in how they will internalize and comprehend the information passed over the interfaces, and

may have to rely on the outputs that the system will pass on to the next connected system. As each

company or sponsoring organization is in charge of their individual system, there will likely be additional

coordination between the systems efforts in order to get the SoS fully functional as the integration phase
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/16/print 8/18,


===== C16 page 9 =====
11/19/26, 1:35 PM zyBooks
progresses. Funding for individual systems, if not provided by the SoS efforts, may affect the rate of
change and responsiveness of each individual system in order to satisfy their integration obligations.
16.3 Types of integration
Systems integration can take several different approaches: top-down, bottom-up, and big-bang. Each is
discussed to provide the advantages, disadvantages, efficiencies, resource demands, and dependencies. It
is up to the systems engineer, program manager, and stakeholders to agree on the integration approach
based on the desired objectives, schedule, available budget, and desired end state of the system.
Top-down integration
This approach starts with a high-level system concept and then decomposes into smaller units
(subsystems to components to configuration items [Cls]). This approach can provide a higher level look at
the entire system concept from the beginning and then incrementally build in additional levels of detail as
the project progresses, which can provide users and stakeholders a view of the bigger picture from the
beginning. However, this approach will require numerous stubs to be built (and eventually replaced with
the real elements when developed) until the last level of system detail is developed.
This approach will require system architecture to be followed as the integration test cases and exit criteria
will need to be developed as the project continues. Specific skill sets for lower level system elements will
need to be sought out when it is time for them to be developed. Integration facilities can be planned for as
the various lower level elements are developed and should be considered when the integration schedule is
being developed. Figure 16.3.1 provides an overview of the top-down integration process.
Figure 16.3.1: Top-down integration process.
Top-down integration
1. Start with system concept
and architecture
[Subsystem A | [ Subsystem 8 | [ Subsystem C | deni tise
Subsystem A Subsystem B Subsystem C subsystems, integrate A-C
subsystem into components,
integrate A1-C1
4, Decompose each
component into
configuration items (C1),
integrate 1-3
1 [a
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/16/print 9/18


===== C16 page 10 =====
11/19/26, 1:35 PM zyBooks
PARTICIPATION . -|
| piney 16.3.1: Top-Down Integration. LJ
Which of the following statements reveals OJ
the "costs" of using a top-down approach?
0 A system architecture is not
required to use this approach.
Often, "stubs" are needed to
O represent system elements yet to
be integrated.
Top-down integration can
O commence before configuration
items are developed.
Bottom-up integration
This approach is much like many of the systems engineering textbooks teach: each of the designed Cls is
then aggregated and integrated into components. Groups of these components are then integrated into
subsystems, which in turn are integrated into the top-level system. This can follow a methodical approach
to ensure that all elements of the system are accounted for, and rework can be performed until the
successive level is satisfactorily constructed and integrated.
This approach requires a system architecture be followed to ensure that the requisite elements be
included in the integration build, which can include fairly well-defined integration tests and exit criteria to
determine when the next level of capability is developed. However, the full system capability is not realized
until all of the builds have been completed and integrated. Integration facilities must be determined based
on the elements that are being integrated, but also consider the skill sets of the lower level elements
needed for consultation. Figure 16.3.2 provides an overview of the bottom-up integration process.
Figure 16.3.2: Bottom-up integration process.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/16/print 10/18


===== C16 page 11 =====
11/19/26, 1:35 PM zyBooks
Bottom-up integration
4. Verify system integration
is complete
Subsystem B 3. Integrate subsystems into
systems, integrate A-C into
system
Gomponent A1 || Component B1 || Component G1 subsystems, integrate A1-G1
into subsystem C
[C11] [ciz] EB 1. Start with configuration
Li ge ois items (Cl), integrate 1-3 into
component Al

Big-bang integration

This approach is sometimes referred to as the global integration, as all the elements are integrated in a

single step. The feedback is immediate to determine if the integration is successful and little planning is

required for the integration. This approach may be difficult to show where any integration faults reside

within the system configuration after the assembly. This approach is good for systems that do not have a

large number of components and subsystems and have simpler interfaces.

Similar to other integration approaches, the systems engineers can collect and assemble the elements by

availability (when the elements become available for integration), incremental (in a predetermined order,

which would follow closer to the top-down or bottom-up approach), or by common attribute (which groups
of elements have the highest or lowest reliability, complexity, or risk) that may require some additional
attention to the assembled subsystem.

PARTICIPATION . .

ACTIVITY 16.3.2: Traditional Integration. []
Which of the integration methods is most OJ
closely related to traditional systems
engineering?

O Top-down
O Bottoms-up
O Big-bang
O Adhoc
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/16/print 11/18


===== C16 page 12 =====
11/19/26, 1:35 PM zyBooks
16.4 Integration planning

As with any part of the systems engineering projects, good planning can help avoid pitfalls and keep the

project on schedule. Some of the considerations for planning may include overall technical integration

plan (where located, who is involved, what will be performed, and when to perform); planning for adequate
quality assurance resources when the integration efforts will be executed; proper personnel training;
subcontractor management with regard to dependencies, quality, and interfaces; risk assessment during
the integration efforts; audit trails (linking to requirements as well as planning for upcoming tests); and

evaluation of the performance based on the integration efforts (Sage and Rouse 2009).

Other considerations for planning may include location of facilities, type of transportation needed for

components and subsystems to higher-level integration facilities, the type of skills needed, and

communication between components, resources, staffing, and special constraints on the facility itself

(radio frequency shielding, power, etc.)

Correctness of integration is also an important concept in order to ensure the integration is completed

properly. As this may seem intuitive, a review of the following items are helpful to verify within the

integration phase: the correct integration plan is followed, the integration timeline allows for sufficient time
to perform the work, all components/Cl are accounted for, all interfaces are identified and verified, all tools
and procedures are available, and all work is documented.

PARTICIPATION .

ACTIVITY 16.4.1: Planning II []
Which of the following would be on the 0d
systems engineer's checklist for system
integration?

All components are accounted
o f
or.
o Test engineers have been
contracted.
o All tools and the equipment are
returned to the proper test facility.
16.5 Integration facilities

As the system concept is being developed, systems engineers must identify locations for integrating the

system components, regardless of the approach taken. Several considerations are provided below for the

detailed elements of software, hardware, and human factors, as an example. Based on the systems
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/16/print 12/18


===== C16 page 13 =====
11/19/26, 1:35 PM zyBooks
engineering project, location of developers, integrators, testers, stakeholders, users, and manufacturers
will drive decisions on where to perform the integration.
Sometimes, the project will make these decisions based on the lead systems integrator (LSI), who will be
responsible for the overall integration efforts of the system. Sometimes, the integration and involvement
may be out of the systems engineer's control, as many states will produce parts for the system (many
large-scale defense-oriented projects will have this), which may force regional or subsystem integration
clusters based on technical dependencies or distance to travel.
Software integration facilities
Software modules can be integrated in different locations, either at the main developer site or at various
subcontractor sites. Common interfaces and units should be followed in order to ensure that the proper
flow of actions and expected outputs are achieved. Software architecture types will also help dictate the
amount of integration needed by defining the interfaces, units, modularity, and logical limits that would be
used during the development. Through the use of architecture views to show different user perspectives,
the software engineers gain an appreciation on how to develop the software (Maurer 2013). Software may
be developed concurrently with the hardware and human factors and integrated based on the project
approach.
Hardware integration facilities
Systems may be constructed from multiple subsystems and components, either in the same facility
(simple system) or multiple facilities and locations (complex system). Receipt of the inputs (either
subsystems or components in this case) will first be inspected and accepted for integration. Use of
common interfaces for physical integration is likely to promote standardization and ease of integration,
predetermined by specifications for each of the designers to conform to.
Depending on the type of integration, there may be either serial or parallel integration efforts when
constructing the system. Serial integration relies on the dependency from the previous integration phase
being successful prior to progressing through the current step, which can catch errors but will also
progress as fast as the phase will allow. Parallel integration can decrease the time for overall integration,
but will require additional quality assurance resources to ensure that errors are caught and proper
integration of the system is achieved. It is up to the systems engineer and program manager to determine
the best approach. Other factors contributing to the decision may include physical space to perform the
integration, time and schedule constraints, and the amount of transportation of the
components/subsystems, if located in different facilities.
ATION 16.5.1: Hardware Integration Facilities. []
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/16/print 13/18


===== C16 page 14 =====
11/19/26, 1:35 PM zyBooks
Which of the following adequately UJ
represents the advantages and
disadvantages of using parallel integration?
o Reduces cost; increases number
of facilities.
o Catches errors more easily;
increases time.
Increases the number of
O subcontractors; reduces
transportation costs
oO Reduces time; increases quality
assurance resources.
Browning's (2001) work with the design structure matrix (DSM) provides a good visual to identify the
connected components of a system in order to determine common groupings of components and
potentially discover a more efficient means of system assembly and integration. The DSM can be static
(which will look similar to an N? diagram) or time-based (relationships may change based on the assembly
phase). A good application of this approach is for automotive assembly, where the components of the car
must be assembled into subsystems and eventually into a single system. By using a DSM and identifying
the different inputs and outputs of each of the components, one can reorganize the assembly into a more
efficient process by grouping similar components first before integrating with other subsystems.
Human factors integration facilities
There are numerous industries that will take into account the human user in order to integrate their system
features. Defense, aerospace, and automotive are just a few. The automotive manufacturers will consider
the human when incorporating concepts such as autonomous driving, system entertainment, or
ergonomic factors to enhance the user experience. Subsystems specifically designed for human users
may be located in different facilities in order to evaluate how different combinations of capabilities and
components will produce the best outcome.
Subjects participating in these facilities would have knowledge of current operations and provide a
representative baseline of the operational community. They would also be aware of the newer system
capabilities and be able to provide critiques of how well (or not) that the new systems either enhanced or
detracted from their capability to perform the system objectives. This comes with some caution, as a
small percentage of the population may or not be completely representative of future generations of
operators. Integrating with a wider pool of applicants can help to alleviate this situation
This may also occur with multiple system types with human factors - obvious examples are defense
oriented where operators would represent different services (e.g. Army, Navy, and Air Force) or different
systems (surface, aviation, and subsurface) while evaluating the integration efforts. In these cases, local
interpretation of the situation (individual operators) may be different depending on their system's
capabilities, providing different responses. Integration efforts for the entire system (to incorporate all
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/16/print 14/18


===== C16 page 15 =====
11/19/26, 1:35 PM zyBooks

operators and their respective systems) may be needed to determine if all systems received the expected

data as well as the understanding of the information.
PARTICIPATION .

ETI 16.5.2: Human Factors Integration. []
Which of the following is a characteristic of OJ
participants involved in human factors
integration?

o Ignorance of the current system
to ensure unbiased participation
0 Awareness of new or proposed
capabilities
Knowledge of all possible
© domains in which the system will
operate.
16.6 Summary

Integrating the total system

The objectives of the integration phase are to integrate the engineered components of a new system into

an operating whole and demonstrate that the system meets all its operational requirements. The outputs

of the integration phase are:
+ Validated production designs and specifications.
+ Qualification for production and subsequent operational use.

The activities constituting integration are:

+ Integrating the tested components into subsystems and the subsystems into a total operational
system by sequential aggregation and testing of the constituent elements.

+ Designing and building integration test equipment and facilities needed to support the system
integration process and demonstrate end-to-end operation.

System integration approaches

Three main approaches are taken when integrating systems, which will require a systems architecture and

overall plan to follow during system development. The three approaches are:

https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/16/print 15/18


===== C16 page 16 =====
11/19/26, 1:35 PM zyBooks
* Top-down integration, starting with an overall system concept and decomposing down to the
subsystem and component level.
* Bottom-up integration, starting with the components and forming into larger groups such as
subsystems and ultimately the system.
* Big-bang integration, where all elements are provided and then integrated, typically works best for
smaller scale and less complex interfaces.
System integration planning and facilities
Facilities to perform integration may occur in the same (or different) location as the development and
testing, depending on the size and complexity of the project. If the system is a large-scale effort that
involves different companies and countries, there may be cultural, organizational, and/or language barriers
that must be overcome to ensure that the integration objectives are understood and achieved.
16.7 Problems
XK, EXERCISE | 16.7.1 ®
(a) Figure 16.2.1 diagrams the configuration for a component or a subsystem in which it is
subjected to integration activities. Apply this generalized configuration to developing an
automobile. Identify the relevant functional competencies used in car development (e.g. engine,
electronics, entertainment system) and describe the activities used to ensure integration
activities are successful.
Ry EXERCISE = 16.7.2 ®
(a) Using the domain of civil engineering (e.g. constructing an office building, home residence, or
highway construction), compare and contrast the three integration approaches discussed. Where
would each approach be optimal or suboptimal?
Ky EXERCISE = 16.7.3 ®
(a) Given the three integration approaches, which would be best suited for a SoS project that
involved multiple partners and countries? List examples of how to ensure the integration
procedures were followed in order to construct the system
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/16/print 16/18


===== C16 page 17 =====
11/19/26, 1:35 PM zyBooks
Ry EXERCISE 16.7.4 ®
(a) Given a home residence under development, you will have the structure (foundation, frame, and
roof) and the functional capabilities (electrical, water, HVAC, and windows/doors). For each of
these groups, identify 3-5 specific components and develop a DSM. Label the inputs and outputs
for each of these components to work properly.
Ry EXERCISE |= 16.7.5 ©)
(a) Given the DSM that was created in the previous problem, identify which of the components
would be developed and integrated using a top-down integration approach. Repeat for a bottom-
up approach. Which would be faster to develop the entire house? Which requires the most
coordination?
RK EXERCISE | 16.7.6 ®
(a) Your company is tasked to develop a new public transportation system of light rail and fuel-
efficient buses. Identify 5-7 elements of the system that would require human factors integration:
create 10-15 requirements involving the user experience with this system. Define the integration
facilities that would be needed to evaluate these requirements and describe the types of
integration activities that would link to these requirements
16.8 References
Browning, T.R. (2001). Applying the design structure matrix to system decomposition and integration
problems: a review and new directions. IEEE Transactions on Engineering Management 48 (3): 292-306.
Maurer, M. (2013). Automotive systems engineering: a personal perspective. In: Automotive Systems
Engineering. Berlin, Heidelberg: Springer.
Sage, A.P. and Rouse, W.B. (eds.) (2009). Handbook of Systems Engineering and Management, 2e. Wiley.
FURTHER READING
Bertrand, M. (2014). Agile! The Good, the Hype and the Ugly. Springer.
Blanchard, B. and Fabrycky, W. (2013). System Engineering and Analysis, 5e. Prentice Hall.
Buede, D.M. (2016). The Engineering Design of Systems: Models and Methods, 3e. New York: Wiley.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/16/print 17118


===== C16 page 18 =====
11/19/26, 1:35 PM zyBooks
Defense Acquisition University. (2001). Systems Engineering Fundamentals. Department of Defense,
Chapter 7. http://acqnotes.com/wp-content/uploads/2017/07/DAU-Systems-Engineering-
Fundamentals.pdf (accessed 3 February 2020).
Hitchins, D.K. (2007). Systems Engineering: A 21st Century Systems Methodology. Wiley, Chapters 8, 11,
and 12.
Liker, J.K. and Morgan, J. (2011). Lean product development as a system: a case study of body and
stamping development at Ford. Engineering Management Journal 23 (1): 16-28.
Rechtin, E. (1991). Systems Architecting: Creating and Building Complex Systems. Prentice Hall, Chapter 7.
Shortell, TM. (ed.) (2015). INCOSE Systems Engineering Handbook: A Guide for System Life Cycle Processes
and Activities, 4e. Wiley.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/16/print 18/18

```
