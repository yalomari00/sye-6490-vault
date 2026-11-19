---
type: raw
source: raw/docs/C6.pdf
created: 2026-11-19
method: OCR (pdfjs-dist 4.10.38 render at 2x + tesseract.js 5.1.1 eng)
---
# C6 — SYE 6490 zyBooks chapter 6 (OCR text)

> Machine OCR of the image-only PDF [[C6.pdf]]. Raw source: do not edit. Figures and quiz selections may be garbled.

```text


===== C6 page 1 =====
11/19/26, 1:32 PM zyBooks
6.1 Developing the system requirements
Another chapter discussed the process of needs analysis, which is intended to provide a well-documented
justification for initiating the development of a new system. The process also produces a set of
operational requirements (or objectives) that describe what the new system must be designed to do.
Assuming that those responsible for authorizing the initiation of a system development have been
persuaded that these preliminary requirements are reasonable and attainable within the constraints
imposed by time, money, and other external constraints, the conditions have been achieved for taking the
next step in the development of a new system
The principal objective of the concept exploration phase, as defined here, is to convert the operationally
oriented view of the system derived in the needs analysis phase into an engineering-oriented view required
in the concept definition and subsequent phases of development. This conversion is necessary to provide
an explicit and quantifiable basis for selecting an acceptable functional and physical system concept and
then guiding its evolution into a physical model of the system.
As in the case of operational requirements, the derivation of system performance requirements must also
simultaneously consider system concepts that could meet them. However, to ensure that the performance
requirements are sufficiently broad to avoid unintentionally restricting the range of possible system
configurations, it is necessary to conceive not one, but to explore a variety of candidate concepts.
New systems that strive for a major advance in capability over their predecessors, or depend on the
realization of a technological advance, require a considerable amount of exploratory research and
development (R&D) before a well-founded set of performance requirements can be established. The same
is true for systems that operate in highly complex environments and whose characteristics are not fully
understood. For these cases an objective of the concept exploration phase is to acquire the needed
knowledge through applied R&D. This objective may sometimes take several years to accomplish, and
occasionally these efforts prove that some of the initial operational objectives are impracticable to achieve
and require major revision.
The discussion to follow is generally applicable to all types of complex systems. For information systems,
in which software performs virtually all the functionality, a later chapter on software systems engineering
discusses software system architecture and its design and should also be consulted.
Place of concept exploration phase in the system life cycle
The place of the concept exploration phase in the overall system development process is shown in Figure
6.1.1. It is seen that the top-level system operational requirements come from needs analysis, which
establishes that the needs are justified and that a development program is feasible within prescribed
bounds. The outputs of the concept exploration phase are a set of system performance requirements
down to the subsystem level and a number of potential system design concepts that analysis indicates to
be capable of fulfilling those requirements.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/6/print 1/32


===== C6 page 2 =====
11/19/26, 1:32 PM zyBooks
Figure 6.1.1: Concept exploration phase in system life cycle.
System operational System performance
effectiveness requirements
Needs analysis Concept exploration | Concept definition |
Requirements analysis
Concept synthesis
Feasibility experiments
System capabilities Candidate system
concepls
While the formally defined concept exploration phase has a well-defined beginning and end, many of the
supporting activities do not. For example, the exploratory development of advanced technological
approaches or the quantitative characterization of complex system environments often begin before and
extend beyond the formal terms of this phase, being supported by Independent Research and
Development (IRAD) or other non-project funds. Additionally, considerable preliminary concept definition
activity usually takes place well before the formal beginning of this phase.
The specific content of the concept exploration phase depends on many factors, particularly the
relationship between the customer and the supplier or developer, and whether the development is needs
driven or technology driven. If the system developer and supplier are different from the customer, as is
frequently the case in needs-driven system developments, the concept exploration phase is conducted in
part by the customer's own organization or with the assistance of a systems engineering agent engaged
by the customer. The focus is on the development of performance requirements that accurately state the
customer's needs in terms that one or more suppliers could respond to with specific product concepts. In
the case of a technology-driven system development, the concept exploration phase is often conducted by
the system developer and is focused on ensuring that all viable alternative courses of action are
considered before deciding whether or not to pursue the development of a new system. In both cases a
primary objective is to derive a set of performance requirements that can serve as the basis of the
projected system development and that have been demonstrated to ensure that the system product will
meet a valid operational need.
posliiiali 6.1.1: Concept exploration phase. []
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/6/print 2/32


===== C6 page 3 =====
11/19/26, 1:32 PM zyBooks
In the concept exploration phase, which UJ
factors are considered in requirements?
0 Relationship between customer
and cashier
O Assistance from clerk
0 Needs-driven or technology-
driven system
System materialization status
The needs analysis phase was devoted to defining a valid set of operational objectives to be achieved by a
new system, while a feasible system concept was visualized only as necessary to demonstrate that there
was at least one possible way to meet the projected need. The term "visualize" is meant to connote the
conceptualization of the general functions and physical embodiment of the subject in the case of needs
analysis at the subsystem level.
Thus, in the concept exploration phase, one starts with a vision based generally on the above feasible
concept. The degree of system materialization addressed in this phase has progressed to the next level,
namely, the definition of the functions that the system and its subsystems must perform to achieve the
operational objectives, and to the visualization of the system's component configuration, as illustrated in
Table 6.1.1.
Table 6.1.1
Concept development Engineering development
Intec
Needs Concept Concept Advanced Engineering El
Phase / Level analysis exploration definition development design eval
System Define Define Validate Test
system selected concept eval
capabilities concept with
and specifications
effectiveness
Subsystem Define Validate Inter
functional subsystems and
and physical
architecture
https:/learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/6/print 3/32


===== C6 page 4 =====
11/19/26, 1:32 PM zyBooks
Concept development Engineering development
Intec
Needs Concept Concept Advanced Engineering El
Phase / Level analysis exploration definition development design evall
Component Allocate Define Design Inte:
functions to specifications and test and
components
Subcomponent Visualize Allocate Design
functions to
subcomponents
Part Make or
buy
Systems engineering method in concept exploration
The activities in the concept exploration phase and their interrelationships are the result of the application
of the systems engineering method. A brief summary of these activities is listed below; the names of the
four generic steps in the method are shown in parentheses:
* Operational requirements analysis (Requirements analysis). Typical activities include:

o Analyzing the stated operational requirements in terms of their objectives.

o Restating or amplifying, as required, to provide specificity, independence, and consistency
among different objectives, to assure compatibility with other related systems, and to provide
such other information as may be needed for completeness.

« Performance requirements formulation (Functional definition). Typical activities include:

o Translating operational requirements into system and subsystem functions.

o Formulating the performance parameters required to meet the stated operational
requirements.

4 [=P Q £ D OJ »
+ Implementation concept exploration Physica qennition . Typical activities incl de: :

o Exploring a range of feasible implementation technologies and concepts offering a variety of
potentially advantageous options.

o Developing functional descriptions and identifying the associated system components for the
most promising cases.

o Defining a necessary and sufficient set of performance characteristics reflecting the functions
essential to meeting the system's operational requirements.

https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/6/print 4/32


===== C6 page 5 =====
11/19/26, 1:32 PM zyBooks
« Performance requirements validation (Design validation). Typical activities include:
o Conducting effectiveness analyses to define a set of performance requirements that
accommodate the full range of desirable system concepts.
o Validating the conformity of these requirements with the stated operational objectives and
refining the requirements if necessary.
The interrelationships among the activities in the above steps in the systems engineering method are
depicted in the flow diagram of Figure 6.2.1.

6.2 Requirements development and sources
Requirements can originate from a variety of sources. The authors can rely on knowledge from existing
system deficiencies as well as evaluating novel concepts to derive requirements for the users to succeed
in their future missions. A representative list of four types of approaches is offered in order to identify the
diversity of requirements sources and to motivate the requirements developer to search for the right
requirements development approach, depending on the starting point of the system and operational
environment.

Figure 6.2.1: Concept exploration phase flow diagram.
https://leam. zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/6/print 5/32


===== C6 page 6 =====
11/19/26, 1:32 PM zyBooks
Needs analysis
phase
Operational requirements
| Operational
Analyze \—>/ Refine requirements
Prodecssao aperational operational analysis
system objectives equirements
OA 4
Hi Operational Partitioning criteria
Incompatibilities. requirements
|
|
Predecessor system | [ | Performance
— = Derive Formulate Priushaibaid
Functional elements! subsystem performance
=] functions J<€—\ parameters
2 }
a J x Feasibility criteria
| Subsystem Performance’
[ parameters
1 3 y 7
1 f | Implementation
Predecessor system | | : ose Define concept
>( implemen- formance exploration
= Building blocks 1 tation rll isis
* Technology I concepls, istics
L )
TEs h- i} 4 Measures of
na {I \ fect
Incomplete objectives ~-—— paint Incompatible effectiveness
CRE pi characteristics
= ni.’ A S
| | Performance
Integrate Validat requirements
Previous analysis || performance Bin validation
|7\ character- Je \ requirements,
istics
Performance Concept
requirements definition
phase
In a first approach, the developer is given the chance to develop a new system that would operate in an
environment against future threats. This may be a result of technology or concept breakthroughs that are
ahead of the existing market and are constrained by the operational environment or selected threat
conditions. The market may be very small and limited, and hence a great opportunity space is afforded the
requirements developer. Some examples are from the physical sciences, such as space exploration, or
deep-sea exploration or other operations in extreme environmental conditions. Other examples may take a
radically different approach to an existing problem, such as commuter traffic that is conducted
underground in enclosed tubes. Requirements sources may include visionaries or cutting-edge
researchers that are both inventing capabilities and discovering them.
The second approach is to improve existing systems based on their existing capabilities and deficiencies.
This may originate from consumer demands to improve their capability or in response to how the users
https:/learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/6/print 6/32


===== C6 page 7 =====
11/19/26, 1:32 PM zyBooks

intend to adapt the systems use. This may often be found by crowdsourcing different ideas and to

consider how the existing system may be improved. Often a business case may be made if the consumer

demand is large enough and is well documented to provide a good set of requirements. Many consumer
goods would fall under this category, as the next model or next upgrade is rolled out to the consumer,
often studying the previous feedback from the existing model.

The third approach may require the system to be modified in response to a new threat while operating.

Often this comes about with military systems when operating against adversaries whose newer

capabilities are discovered, necessitating a response in order to protect the users. Study of the

deficiencies of the existing system against the new threats is made in order to consider the solution space
to adequately defend against the advanced threat. There is some risk in modifying the system to counter
the exact threat, as it may mature into a different capability, so the requirements analyst must look to
forecast the likely range of threats to handle, especially if the acquisition and modification process is
slower than the threat's rate of change. This may also occur due to natural disasters that strike against
existing systems and infrastructure, which necessitate a change in systems, particularly if a great deal of
damage and/or loss of life has occurred.

The fourth approach is creating additional systems to operate with the existing system. This may occur

when allies or partnering organizations join forces to address a common problem. These new

interoperability requirements may occur between systems, or it may be to modify the system operators’
behaviors or procedures. Often new system behavior may emerge from this new system modification,
requiring additional constraints, procedures, and doctrine to be created to realize the benefit of the new
system. New organization mergers that produce a modified system would be representative of this
approach, such as international cooperation, for example, space exploration, joint military endeavors, or
natural disaster responses that bring local, state, tribal, and federal emergency management forces
together.

Te eTATION 6.2.1: Requirements sources. []
Which types of organizations (besides your OJ
own) would be consulted when requirements
are developed?

O Allies
QO Friends
© Own organization

Sources of new requirements may be visualized through use of the system context diagram, definition of

the operational environment, threats, and users and other supporting systems and organizations. Through

use of the approaches listed above, the creation of capability, interfaces, or additional system
characteristics may help motivate the requirements engineer to explore the potential system
configurations that would address the problem. Other sources of requirements may originate by extending
the context diagram with additional users, such as maintainers, logistics, policy makers, allies, social,
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/6/print 7132


===== C6 page 8 =====
11/19/26, 1:32 PM zyBooks
program offices, stakeholders, etc. By evaluating the system from different perspectives/users, additional
requirements may be generated.
6.3 Requirements features and attributes
Requirements features
A feature is a set of requirements that will satisfy an objective, which is typically at a higher level of
abstraction. These may be identified more with potential users on the system's envisioned performance,
which then may be decomposed to more specific requirements. An example of a feature is a vehicle that
can support travel soccer game support. This feature may be composed of the following requirements:
+ Vehicle can transport a minimum of six school-aged children.
+ Vehicle can transport a minimum of 10 soccer balls, 20 jerseys, and 2 games worth of snacks.
+ Vehicle can transport a minimum of two full-size coolers of food and beverages.
These features may vary between requirements users and their system needs, but may be useful to
organize sets of requirements in order to describe their performance to a set of specific users. Collections
of these features can then be developed to ensure that the proper set of stakeholders have been
adequately consulted to satisfy their specific needs. The features may also serve to ensure that conflicting
or competing requirements are also identified and either negotiated, modified, or removed. Dependent
features may also be analyzed to ensure that one requirement that is dependent on another requirement is
considered in order to ensure a successful system requirement is developed.
Requirements attributes
There are selected attributes that may describe requirements, which are common throughout the
literature, much of which has been emphasized on the technical composition of the requirement: is it
measureable, is it quantifiable, under what conditions and qualifiers is the requirement satisfied, etc.?
Often the "SMART" approach will accompany requirements: simple, measurable, attainable, realistic, and
time bound. These attributes can determine whether the requirement is well written and stands a chance
of accurately representing the system capability.
Of equal importance is the approach on how requirements are developed, how to document the
requirements, and updating and maintaining configuration control. Numerous tools are available to
maintain these requirements and to ensure that work can be applicable to various portions of the system
development effort.
As requirements are verified and validated, these are also important attributes for the systems engineer to
ensure that the requirements will contribute to a successful system development effort. There are also
good and bad examples of requirements that systems engineers should acquaint themselves with in order
to emulate the successful requirements and to avoid the pitfalls of poorly developed requirements.
Consider the example of a public transportation system concept.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/6/print 8/32


===== C6 page 9 =====
11/19/26, 1:32 PM zyBooks

Examples of good requirements:

+ The system shall be able to transport up to 20 passengers within a radius of 50 miles. Why is this
good? It provides a measurable amount of passengers and operational radius, so the transportation
system can be tested to see if it meets this requirement.

+ The system shall provide a means of communication between the transport and the dispatch station
to exchange health and status data of the transport system, exchanged every 15 minutes. Why is
this good? It provides a quantifiable means of describing the needed information to be exchanged;
note that it does not describe what type or format of message, nor does it presuppose the
communications means - this is for the designer and systems engineering team to determine later.

Examples of poor requirements:

+ The system shall be able to operate in all weather. Why is this poor? Stating "all weather" implies that
every imaginable weather condition would need to be satisfied for the transportation system.

* The system shall be diesel powered. Why is this poor? It states the design by using a diesel engine.
How do we know this is the correct solution, as there may be other alternatives? Requirements
should describe what needs to occur, not how it should be built.

* The system shall use Volvo engines. Why is this poor? It presupposes the solution.

Human factors may also play into requirements development. Understanding the representative user and

personnel that will come into contact with the system will greatly improve the chance of capturing a good

set of human factors requirements. Research in the field, perhaps with a prototype, can also elicit
requirements by observing interaction and human behavior while the prototype is being operated and can
also provide insight into what requirements were successful and which requirements may need
improvement. Language may also be an issue, particularly if the system under development is not from
the originating user country.

EE aoTIoN 6.3.1: Requirements attributes. []
Which human factors should be considered OJ
when requirements are developed?

O Nonrepresentative user

o Personnel who do not come into
contact with the system

O Prototypes

Characteristics of well-stated requirements

As mentioned above, the requirements analysis process leads to a concise set of performance

requirements. This section examines the challenges associated specifically with translating operational

requirements to performance requirements.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/6/print 9/32


===== C6 page 10 =====
11/19/26, 1:32 PM zyBooks
Since operational requirements are first formulated as a result of studies and analyses performed outside
a formal project structure, they tend to be less complete and rigorously structured than requirements
prepared in the subsequent managed phases of the development and are mainly oriented to justifying the
initiation of a system development. Accordingly, in order to provide a valid basis for the definition of
system performance requirements, their analysis must be particularly exacting and mindful of frequently
encountered deficiencies, such as lack of specificity, dependence on a single assumed technical approach,
incomplete operational constraints, lack of traceability to fundamental needs, and requirements not
adequately prioritized.
In an effort to cover all expected operating conditions (and to "sell" the project), operational requirements
are often overly broad and vague where they should be specific. In the case of most complex systems, it is
necessary to supplement the basic requirements with a set of well-defined operational scenarios that
represent the range of conditions that the system is required to meet.
The opposite problem occurs if operational requirements are stated so as to be dependent on a specific
assumed system configuration. To enable consideration of alternative system approaches, such
requirements need to be restated to be independent of specific or "point" designs.
Often operational requirements are complete only in regard to the active operational functions of the
system and do not cover all the constraints and external interactions that the system must comply with
during its production, transportation, installation, and operational maintenance. To ensure that these
interactions are treated as fully as possible at this stage of development, it is necessary to perform a life
cycle analysis and provide scenarios that represent these interactions.
All requirements must be associated with and traceable to fulfilling the operational objectives of the user.
This includes understanding who will be using the system and how it will be operated. Compliance with
this guideline helps to minimize unnecessary or extraneous requirements. It also serves as a good
communication link between the customer and developer when particular requirements subsequently lead
to complex design problems or difficult technical trade-offs.
The essential needs of the customer must be given top priority. If the needs analysis phase has been done
correctly, requirements stemming from these needs will be clearly understood by all concerned. When
design conflicts occur later in development, a review of these primary objectives can often provide useful
guidance for making a decision.
Beyond the above primary or essential requirements, there are always those capabilities that are desirable
if they prove to be readily achievable and affordable. Requirements that are essential should be separately
distinguished from those that are desirable but not truly necessary for success of the primary mission.
Often, preferences of the customer come through as hard and fast requirements, when they are meant to
be desirable features. Examples of desirable requirements are those that provide additional performance
capability or design margin. There should be some indication of cost and risk associated with each
desirable requirement so that an informed prioritization can be made. The discrimination between
essential and desirable requirements and their prioritization is a key systems engineering function
MBSE can support good requirements definition by enforcing an organization's rules; for example, all
requirements must be traced to an authoritative source or all functional requirements must have an
associated performance requirement ("what" and "how well"). MBSE also supports collecting requirements
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/6/print 10/32


===== C6 page 11 =====
11/19/26, 1:32 PM zyBooks

by connections to system elements (and not just by how they are organized or stored). This reduces the

probability of a requirement being overlooked simply because it was misfiled.

ATION 6.3.2: MBSE and requirements []
What are valid reasons for using Model- OJ
Based Systems Engineering (MBSE) in
requirements development?

o MBSE can ignore an
organization's rules.
oO MBSE has optional requirements
traceability.
fo) MBSE can connect requirements
to system elements.
6.4 Requirements development process

As in all phases of the system development process, the first task is to understand thoroughly, and if

necessary clarify and extend, the system requirements defined in the previous phase (in this case the

operational requirements). In so doing it is important to be alert for and avoid shortcomings that are often
present in the operational requirements as initially stated. We use a general process, known as
requirements analysis, to identify and discover performance requirements, synthesize and minimize initial
sets of requirements, and finally validate the final set of requirements. This requirements analysis occurs
at each phase. However, the majority of effort occurs in the concept exploration phase where operational
requirements are transformed into system performance requirements with measurable thresholds of
performance. These system performance requirements tend to be the basis for contractual agreements
between customer and developer and therefore need to be accurate and concise.

Figure 6.4.1 depicts the general process for developing requirements. Of course, this would be tailored to a

specific application. The first activity involves the creation of a set of requirements. It is rare this occurs

out of whole cloth - typically a source of needs exist. In the concept exploration phase, a set of operational
needs and requirements have been established. However, those needs and requirements are typically
expressed in the language and context of an operator or user. These must be translated into a set of
system-specific requirements describing its performance.

Requirements elicitation

When analysts are developing operational requirements, they rely heavily on input from users and

operators, typically through market surveys and interviews. When analysts are developing performance

https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/6/print 11/32


===== C6 page 12 =====
11/19/26, 1:32 PM zyBooks

requirements, they rely on both people and studies. Initially, the customer (or buying agent within an

organization) is able to provide thresholds of affordability and levels of performance that are desirable. But

subject matter experts (SMEs) can also provide performance parameters as a function of technology
levels, cost, and manufacturability. Previous studies and system development efforts can also assist in
determining performance requirements. And finally, a requirements analyst performs a system
effectiveness analysis to provide insight into the level of performance needed. All of these sources provide
the analyst with an initial set of performance requirements.

Te rTION 6.4.7: Requirements elicitation. []
Which source can the SE consult for UJ
requirements?

O Subject matter experts (SMES)

O Real estate agents

O Unrelated studies

Figure 6.4.1: Simple requirements development process.
Requirements Requirements Requirements
elicitation analysis validation

Requirements
documentation

Many times, however, this set of requirements contains inconsistencies, or even dichotomies. Further,

many requirements are redundant, especially when they come from different sources. So the analyst must

conduct a synthesis to transform an initial set of requirements into a concise, consistent set.

A useful approach to developing requirements of any type is to ask the six interrogatives: who, what,

where, why, when, and how. Of course, different types of requirements focus on different interrogatives.

Operational requirements focus on the "why," defining the objectives and purpose of the system,

Performance requirements focus on the "what," defining what the system should do (and how well)

Requirements analysis

https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/6/print 12/32


===== C6 page 13 =====
11/19/26, 1:32 PM zyBooks
This activity starts with an initial set of requirements from the elicitation stage. Individual requirements as
well as the set as a whole are analyzed for various attributes and characteristics. Some characteristics are
desirable, such as "feasible" and "verifiable." Other characteristics are not, such as "vague" or ‘inconsistent.
For each requirement, a set of tests (or questions) is applied to determine whether the requirement is
valid. And while many tests have been developed by numerous organizations, we present a set of tests
that at least form a baseline. These tests are specific to the development of system performance
requirements:
1. Is the requirement traceable to a user need or operational requirement?
2. Is the requirement redundant with any other requirement?
3. Is the requirement consistent with other requirements? (Requirements should not contradict each
other, or force the engineer to an infeasible solution.)
4. |s the requirement unambiguous and not subject to interpretation?
5. Is the requirement technologically feasible?
6. Is the requirement affordable?
7. Is the requirement verifiable?
If the answer to any of the questions above is "no," then the requirement needs to be revised, or possibly
omitted. In addition, other requirements may need to be revised after performing this test.
In addition to individual requirements tests, a collective set of tests is also performed (usually after the
individual tests have been performed on each requirement):
1. Does the set of requirements cover all of the user needs and operational requirements?
2. Is the set of requirements feasible in terms of cost, schedule, and technology?
3. Can the set of requirements be verified as a whole?
Both types of tests may need to be iterated before a final set of performance requirements exists.
Requirements validation
Once a set of performance requirements are available, the set needs to be validated. This may be
accomplished formally or informally. Formal validation means using an independent organization to apply
various validation methods to validate the set of requirements against operational situations (i.e.
scenarios and use cases) and determine whether the requirements embodied within a system concept
could achieve the user needs and objectives. Informal validation at this point means reviewing the set of
requirements with the customer and/or users to determine the extent and comprehensiveness of the
requirements.
Pe eIATION 6.4.2: Requirements validation. []
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/6/print 13/32


===== C6 page 14 =====
11/19/26, 1:32 PM zyBooks
How can we validate requirements? UJ
o Formal validation with random
organizations
O Informal validation without review
O Informal validation with review
Requirements documentation
A final important activity is the documentation of the performance requirements. This is typically
accomplished through the use of an automated tool, such as DOORS. Many tools exist that manage
requirements, especially large, complex requirements hierarchies. As system complexity increases, the
number and types of requirements tend to grow, and using simple spreadsheet software may not be
sufficient to manage requirements databases.
Incompatible operational requirements
It should be noted that a given set of operational requirements does not always lead to feasible
performance characteristics. Earlier, the automobile was mentioned as a system that was required to
undergo significant changes because of government-imposed regulations concerning safety, fuel
economy, and pollution control. Initially, these areas of regulation were independently developed. Each set
of requirements was imposed solely on the basis of a particular need, with little regard for either the
associated engineering problems or other competing needs. When these regulations were subjected to
engineering analysis, it was shown that they were not collectively feasible within the practical technology
available at that time. Also, the investment in development and production would result in a per-unit cost
far in excess of the then current automobile prices. The basic reason for these problems was that the
available pollution controls necessary to meet emission requirements resulted in lowered fuel economy,
while the weight reduction necessary to meet the required fuel economy defeated the safety requirements.
In other words, the three independent sets of operational requirements turned out to be incompatible
because no one had initially considered their combined impact on the design. Note that in this instance, an
analysis of the requirements did not depend on a detailed design study, since simply examining the design
concepts readily revealed the conflicts.
Example: concepts for a new aircraft
An instructive example of concept exploration is illustrated by the acquisition of a new commercial
aircraft. Assume for this discussion that an airline company serves short to medium domestic routes
using two-engine propeller-driven aircraft. Many of the airports it serves have relatively short runways.
This arrangement has worked well for a number of years. The problem that has become more and more
apparent is that because of increasing maintenance and fuel expenses, the cost per passenger mile has
increased to the point where the business is marginally profitable. The company is therefore considering a
major change in its aircraft. In essence, the airline's need is to lower the cost per passenger mile to some
acceptable value and to maintain its competitive edge in short route service
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/6/print 14/32


===== C6 page 15 =====
11/19/26, 1:32 PM zyBooks

The company approaches several aircraft manufacturers for preliminary discussion of a new or modified
airplane to meet its needs. The discussions indicate that there are several options available. Three such
options are:

1. A stretched aircraft body and increased power. Engines of the appropriate form and fit exist for such
a configuration. This option permits a quick, relatively low-cost upgrade, which increases the number
of passengers per aircraft, thereby lowering the overall cost per passenger mile.

2. Anew, larger, four-engine propeller aircraft using state-of-the-art technology. This option offers a
good profit return in the near term. It is reasonably low risk, but the total useful life of the aircraft is
not well known, and growth potential is limited.

3. Ajet-powered aircraft that is capable of takeoff and landing at most, but not necessarily all, of the
current airports being served. This option permits a significant increase in passengers per airplane
and opens up the possibility of competing for new, longer routes. This is also the most expensive
option. Because of the inherent lower maintenance and fuel costs of jet engines relative to propeller
engines, operating costs for this aircraft are attractive, but some existing routes will be lost.

It is evident that the final choice will require considerable expertise and should be based on a competition
among interested manufacturers. The airline engages the services of an engineering consulting company
to help its staff prepare a set of aircraft performance requirements that can serve as a basis for
competitive bids and to assist in the selection process.

In exploring the above and related options, the alternative functional approaches are considered first.
These appear to center on the choice between staying with propeller engines, an option that retains the
basic features of the present aircraft, or moving to jet engines, which offer considerable operating
economies. However, the latter is a major departure from the current system and will also affect its
operational capabilities. To permit this choice to be left open to the bidders, the performance requirements
such as runway length, cruising speed, and cruising altitude will need to be sufficiently broad to
accommodate these two quite different functional approaches.

6.5 Requirements hierarchy

Requirements are organized into several different levels in order to assist the requirements engineer a
means to develop the requirements for the proper scope. For the purpose of this textbook, we organize the
requirements into: operational, system, performance, and components. Each requirement level can provide
information to different users, as well as guide the system and concept development. In addition, the
linkage between the different levels must be defined as well in order to quantify how requirements from
lower levels contribute to the successive level.

Operational requirements

Operational requirements are described by what needs to execute within the scope of operations. These
requirements are generally less quantified and higher in level of detail. Users and stakeholders
perspectives play a larger role in shaping these requirements and often describing the requirement in their
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/6/print 15/32


===== C6 page 16 =====
11/19/26, 1:32 PM zyBooks
own words or terminology. It is critical to capture the correct set of users to develop these requirements
types in order to represent the scope of stakeholders.
Operational requirements must initially be described in terms of operational outcomes rather than system
performance. They must not be stated in terms of implementation, nor biased toward a particular
conceptual approach. All requirements should be expressed in measurable (testable) terms. In cases
where the new system is required to use substantial portions of an existing system, this should be
specifically stated
The rationale for all requirements must be stated or referenced. It is essential for the systems engineers
leading the system development to understand the requirements in terms of user needs so that
inadvertent ambiguities do not result in undue risks or costs.
The time at which a new system needs to be available is not readily derived from purely operational
factors, but may be critical in certain instances due to financial factors, obsolescence of current systems,
schedules of system platforms (e.g. ships, bases), and other considerations. This may place constraints
on system development time and hence on the degree of departure from the existing system.
Since the initially stated operational requirements for a new system are seldom based on an exhaustive
analysis, it should be understood by both the customer and potential developer that these requirements
will be refined during the development process, as further knowledge is gained concerning the system
needs and operating environment.
From the above considerations, it is seen that work carried out during this analysis phase must be
regarded as preliminary. Subsequent phases will treat all system aspects in more detail. However,
experience has shown that the basic conceptual approach identified during needs analysis often survives
into subsequent phases. This is to be expected because considerable time and effort is usually devoted to
this process, which may last for two or three years. Even though only limited funds are expended, many
organizations are often involved
System-level requirements
System-level requirements are more focused on the system and how it performs in the operational
environment. It may also be concerned with the supporting infrastructure as well as other systems that it
may come into contact with during expected operations. System-level requirements will likely focus more
on quantitative metrics and how the system will perform within the environment. Different perspectives
may be garnered from using a context diagram or other ways to look at the system in a holistic manner in
order to ensure completeness with requirements. Being able to conceptualize the system within the
environment can also identify additional requirements, such as interfaces or behaviors in response to
friend or foe during the envisioned system objective. Also included other aspects of the system life, such
as maintenance, repair, disposal, training, etc., may also identify additional requirements that should be
considered from a systems perspective.
ATION 6.5.1: System requirements. []
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/6/print 16/32


===== C6 page 17 =====
11/19/26, 1:32 PM zyBooks
Which statement is true regarding system- UJ
level requirements?
0 System-level requirements focus
more on qualitative metrics.
© Single-use perspectives are used.
0 Other aspects of system life are
considered.
Performance requirements formulation
As noted previously, in the course of developing a new system, it is necessary to transform the system
operational requirements, which are stated as required outcomes of system action, into a set of system
performance requirements, which are stated in terms of engineering characteristics. This step is essential
to permit subsequent stages of system development to be based on and evaluated in engineering rather
than operational terms. Thus, system functional performance requirements represent the transition from
operational to engineering terms of reference.
Performance-level requirements
In deriving performance requirements from operational objectives, it is first necessary to identify the major
functions that the system must perform to carry out the prescribed operational actions. That means, for
example, that if a system is needed to transport passengers to such destinations as they may wish along
existing roadways, its functional elements must include, among others, a source of power, a structure to
house the passengers, a power-transmitting interface with the roadway, and operator-activated controls of
locomotion and direction. Expressed in functional terms (verb-object) these elements might be called
"power vehicle," "house passengers," "transmit power to roadway," "control locomotion," and "control
direction.
A beginning in this process has already been made in the preceding phase. However, a more definitive
process is needed to establish specific performance parameters. During this phase the functional
definition needs to be carried a step further, that is, to a definition of subsystem functions, and to the
visualization of the functional and associated physical components, which collectively can provide these
subsystem functions.
The nondeterministic nature of system development
The derivation of performance requirements from desired operational outcomes is far from
straightforward. This is because, like other steps in system materialization process, the design approach
is inductive rather than deductive, and hence not directly reversible. In going from the more general
operational requirements to the more specifically defining system performance requirements, it is
necessary to fill in many details that were not explicitly called out in the operational requirements. This can
obviously be done in a variety of ways, meaning that more than one system configuration can, in principle,
satisfy a given set of system requirements. This is also why in the system development process the
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/6/print 17/32


===== C6 page 18 =====
11/19/26, 1:32 PM zyBooks
selection of the "best" system design at a given level of materialization is accomplished by trade-off
analysis using a predefined set of evaluation criteria.
The above process is exactly the same as that used in inductive reasoning. For example, in designing a
new automobile to achieve an operational goal of 600 miles on a tank of gasoline, one could presumably
make its engine extremely efficient, or give it a very large gasoline tank, or make the body very light, or
some combination of these characteristics. Which combination of these design approaches is selected
would depend on the introduction of other factors, such as relative cost, development risk, passenger
capacity, safety, and many others.
This process can also be understood by considering a deductive operation, as, for example, performance
analysis. Given a specific system design, the system's performance may be deduced unambiguously from
the characteristics of its components by first breaking down component functions, then calculating their
individual performance parameters, and finally aggregating these into measures of the performance of the
system as a whole. The reverse of this deductive process is, therefore, inductive and consequently
nondeterministic.
One can see from the preceding discussion that, given a set of operational requirements, there is no direct
(deductive) method of inferring a corresponding unique set of system performance characteristics that
are necessary and sufficient to specify the requirements for a system to satisfy the operational needs.
Instead, one must rely on experience-based heuristics, and to a large extent, a trial and error approach.
This is accomplished through a process in which a variety of different system configurations are
tentatively defined, their performance characteristics are deduced by analysis or data collection, and these
are subjected to effectiveness analysis to establish those characteristics required to meet the operational
requirements.
Formulation of performance characteristics.
As noted above the objective of the concept exploration phase is to derive a set of system performance
characteristics that are both necessary and sufficient. This means that a system possessing them will
satisfy the following criteria:
1. A system that meets the system operational requirements, and is technically feasible and affordable,
will comply with the performance characteristics.
2. A system that possesses these characteristics will meet the system operational requirements and
can be designed to be technically feasible and affordable.
The condition that the set of performance requirements must be necessary as well as sufficient is
essential to ensure that they do not inadvertently exclude a system concept that may be especially
advantageous compared with others just because it may take an unusual approach to a particular system
function. This often happens when the performance requirements are derived in part from a predecessor
system and carry over features that are not essential to its operational behavior. It also happens when
there is a preconceived notion of how a particular operational action should be translated into a system
function.
https://leam. zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/6/print 18/32


===== C6 page 19 =====
11/19/26, 1:32 PM zyBooks

For the above reasons, the definition of performance characteristics needs to be an exploratory and
iterative process, as shown in Figure 6.2.1. In particular, if there are alternative functional approaches to an
operational action, they should all be reflected in the performance characteristics, at least until some may
be eliminated in the implementation and validation steps in the process.

Requirements formulation by integrated product teams

As noted earlier, the responsibility for defining the performance requirements of a new product is that of
the customer, or in the case of government programs, that of the acquisition agency. However, the
organization of the process and its primary participants vary greatly with the nature of the product, the
magnitude of the development, and the customer auspices.

A recent practice introduced by DoD is the use of integrated product teams (IPTs) throughout the
acquisition process. IPTs are intended to bring a number of benefits to the process:

1. They bring senior industry participants into the system conceptual design process at the earliest
opportunity, thereby educating them in the operational needs and injecting their ideas during the
formative stages of the development.

2. They bring together the different disciplines and specialty engineering viewpoints throughout the
development.

3. They capitalize on the motivational advantages of team collaboration and consensus building.

4. They bring advanced technology and COTS knowledge to bear on system design approaches.

As in the case of any organization, the success of this approach is highly dependent on the experience and
interpersonal skills of the participants, as well as on the leadership qualities of the persons responsible for
team organization. And perhaps even more important is the systems engineering experience of the team
leaders and members. Without this, the majority of the team members, who tend to be specialists, will not
be able to communicate effectively and hence the IPT will not achieve its objectives.

Component-level requirements and specifications

Component-level requirements are focused on the technical aspect of the system and will at a lower level
of technical detail. These requirements may also be concerned with the design aspects in order to ensure
that performance criteria are met. Similar to system-level requirements, these are highly quantitative in
nature and will come with some expected performance under defined conditions. Reliability may also be
focused at the component level in order to determine if the entire system reliability numbers are
achievable. Specifications are developed as the next steps from the component-level requirements in
order to guide manufacturers with the desired level of performance and precision while constructing the
components.

Each phase of development must begin with a detailed analysis of all of the requirements and other terms
of reference on which the ensuing program is to be predicated. In terms of problem solving, this is
equivalent to first achieving a complete understanding of the problem to be solved.

Analysis of stated performance requirements
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/6/print 19/32


===== C6 page 20 =====
11/19/26, 1:32 PM zyBooks
Requirements analysis in the concept definition phase is especially important because system
performance requirements as initially stated often represent an imperfect interpretation of the user's
actual needs. Even though the previous phases may have been thoroughly carried out, the derivation of a
set of performance requirements for a complex system is necessarily an imprecise and often subjective
process, not to mention iterative. In particular, the stated requirements tend to be influenced by personal
and often not well-founded presumptions of what will turn out to be hard or easy to achieve. This may
result in some performance requirements being unnecessarily stringent because they are believed to be
readily achievable (a presumption that may turn out to be invalid). It is therefore essential that both the
basis for the requirements and their underlying assumptions be clearly understood. Following this, steps
can be taken to refine the requirements as necessary to support the definition of a truly viable system
concept. The estimated relative difficulty of achieving the requirements will help to guide resource
allocation during development.
The task of understanding the source of the given performance requirements in terms of user needs is the
particular province of systems engineering. This task requires as intimate an acquaintance with the
operational environment and with system users as circumstances may permit. In the case of complex
operational systems, such an understanding can best be derived through years of work in the field
Categories of system requirements.
In discussing the subject of requirements analysis, attention is usually focused on what functions the
system must perform and how well. We have named these types of well-defined requirements: functional
and performance. There are, however, other types of requirements that may be much more poorly defined,
or even omitted in this phase. These include:
1. Compatibility requirements. How the system is to interface with its operating site, its logistic
support, and with other systems.
2. Reliability, maintainability, and availability (RMA) requirements. How reliable the system must be
to fulfill its purpose, how it will be maintained, and what support facilities will be required
3. Environmental requirements. What extremes of the physical environment must the system be built
to withstand throughout its lifetime.
RMA requirements, when explicitly stated, tend to be arbitrary and often not well defined. For the other two
categories, requirements are often largely confined to the system's operational mode and leave out the
conditions of shipping, storage, transit, assembling, and supporting the system. In these circumstances it
is necessary to investigate in detail the entire life of the system, from product delivery to the end of its
operating life and its disposition.
PA eTATION 6.5.2: Categories of system requirements. []
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/6/print 20/32


===== C6 page 21 =====
11/19/26, 1:32 PM zyBooks
What categories of requirements are UJ
considered?
O Incompatibility requirements
O Environmental requirements
o Reliability, maintainability, and
associated (RMA) requirements
System life cycle scenario.
To understand all of the situations that the system will encounter during its lifetime, it is necessary to
develop a model or scenario that identifies all of the different circumstances to which the system will be
exposed. These will include at least:
1. Storage of the system and/or its components
2. Transportation of the system to its operational site
3. Assembly and readying the system for operation
4. Extended deployment in the field
5. Operation of the system
6. Routine and emergency maintenance
7. System modification and upgrading
8. System disposition
The model of these phases of the system's use must be sufficiently detailed to reveal any interactions
between the system and its environment that will affect its design. For example, the maintenance of the
system will require a supply of spare parts, special test equipment, special test points, and other
provisions that need to be recognized. Only by visualizing the complete life of the projected system can
valid requirements and associated costs be developed.
Completion and refinement of system requirements
The development of a system life cycle model will almost always reveal that many important system
requirements were not explicitly stated. This is likely to be true not only for the nonoperating phases of the
system but also for its interaction with the physical environment. These environmental specifications are
often derived from "boiler plate," rather than from a realistic model of the operating environment. In
contrast, the desire to make use of standard commercial components may cause such specifications to
be unduly relaxed, or omitted entirely.
Probably the most important requirement that is often not stated is that of affordability. In competitive
system developments, the projected system cost is one of the factors considered in selecting the winning
proposal. Therefore, affordability must be considered as equivalent to other stated requirements, even
though it may not be represented as such. It is, therefore, necessary to gain as much insight as practicable
into what level of projected system cost development, production, and support will constitute an
acceptable (or competitive) value.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/6/print 21/32


===== C6 page 22 =====
11/19/26, 1:32 PM zyBooks
Useful life is another system characteristic that is seldom stated as a requirement. To prevent early
obsolescence, a system that uses high technology must be capable of periodic upgrading or
modernization. To make such a process economically viable, the system must be designed with this
objective in mind, making those subsystems or components that are susceptible to early obsolescence
easy to modify or replace with newer technology.
In some programs, such upgrading or growth capability is explicitly provided for. This process is
sometimes called "Pre-Planned Product Improvement” (P31). In the majority of cases, however, especially
when initial cost is a major concern, there is not a stated requirement for such capability. Nevertheless, it
must be kept in mind as an important criterion for comparing alternative system concepts, since in
practice, future changes in operating conditions and/or system environment (or product competition) will
more often than not lead to increasing pressures for a system upgrade.
Unquantified requirements.
In order to be useful, a system requirement must be verifiable. This typically means measurable. Where
the requirement is stated in nonquantifiable terms, the task of requirements analysis includes endowing it
with as much quantification as possible. The following two examples are typical of such requirements.
A commonly unquantified area is that of user requirements, and especially the user-system interface. The
overworked term "user friendly" does not translate readily into measurable form. Accordingly, it is
important to gain a firsthand understanding of the user's needs and limitations. This, in turn, is
complicated by the fact that there may be several users with different interfacing constraints and levels of
training. There is also the maintenance interface, which has totally different requirements.
The interfaces between the system and other equipment at its operating site and with related systems are
also often not stated in measurable terms. This may require a firsthand examination of the projected
system environment, and even measurements of these interfaces, if necessary. For example, are there
specifications for such parameters as available power or input signals that must be provided at the site?
Requirements and the predecessor system.
As noted previously, if there is a predecessor (current) system that performs the same or similar function
as the projected system, as is usually the case, it is the single richest source of information on the
requirements for the new system. It deserves detailed study by systems engineering at all stages of
development, especially in the formative phases.
The predecessor system offers an excellent basis for understanding the exact nature of the deficiencies
that led to the call for a new system. Since all its attributes are measurable, they can serve as a point of
departure for quantifying the requirements for the new system. There is frequently documentation
available that can provide a direct comparison to requirements for the new system.
The users of the predecessor system are usually the best source of information of what is needed in a
new system. Thus, systems engineering should make the effort to gain a detailed firsthand understanding
of system operation
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/6/print 22/32


===== C6 page 23 =====
11/19/26, 1:32 PM zyBooks
Operational availability.
There may or may not be a stated requirement for the date at which the system is to be ready for
operational use. When there is, it is important to try to understand the priority of meeting this date relative
to the importance of development cost, performance, and other system characteristics. This knowledge is
needed because these factors are mutually interdependent, and their proper balance is essential to the
success of the system development.
In any event, the time of availability is always important to the ultimate value of the system. This is
because the growth of technology and competitive pressures operate continuously to shorten the new
system's effective operational life. Thus, the time of operational availability must be considered a prime
factor in the planning of a system development. In commercial developments, the first product to exploit a
new technology often gains a lion's share of the market.
Determining customer/user needs.
As noted previously, it is always necessary to clarify, extend, and verify the stated system requirements
through contacts not only with the customer but also with present users of existing or similar systems.
In a competitive acquisition program, access to the customer may often be formally controlled. However, it
should be used, insofar as possible, to clarify ambiguities and inconsistencies in the requirements as
originally stated. This may be done directly, through correspondence, or at a bidders’ conference, as
appropriate.
A better opportunity to clarify system requirements is in the pre-proposal stage. In many large acquisition
programs, a draft request for proposal (RFP) is circulated to prospective bidders for comment. During this
period it is usually possible to obtain a better understanding of the customer requirements than will be
possible after the issuance of the RFP. This emphasizes the fact that the effort to respond to a system
acquisition RFP must begin well before (months or years) its formal issuance
In developing commercial systems, there is always an active and often an extended market survey to
establish customer/user needs. In these cases, explicit system requirements may often not yet exist. As a
prerequisite to the definition of a system concept and its associated performance requirements, it is
therefore essential that systems engineering interact as directly as possible with potential customers and
users of current systems to observe at first hand the system strengths, limitations, and associated
operating procedures.
6.6 Requirements metrics
Metrics are used to inform the analyst, engineer, and decision maker whether or not the system will
successfully accomplish its intended objective while in an operational environment under operational
conditions. Metrics may also be consulted while performing system analysis to estimate if the envisioned
system concept will be successful or not, based on the value of the metric. Metrics may also provide a
sense of a goal for the developers to design a system that will meet these metrics, which may describe
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/6/print 23/32


===== C6 page 24 =====
11/19/26, 1:32 PM zyBooks

the capabilities from the system down to the component. Metrics may be used by numerous users:
concept designers will use metrics to envision the desired performance of the new system concept and
gauge its contribution to the environment. Requirements analysts will use metrics to evaluate the system
concept within their models and simulations. Test engineers will use metrics to evaluate whether the test
on the selected system was successful or not.

Measures of effectiveness and measures of performance

With the introduction of operational effectiveness analysis, we need to explore the concept and meaning
of certain metrics. Metrics are key to ultimately defining the system, establishing meaningful and verifiable
requirements, and testing the system. Therefore, defining these metrics appropriately and consistently
through the development life cycle is essential

Many terms exist to describe these effectiveness and performance metrics. Two commonly used (and
ones we will use throughout this book) are measures of effectiveness (MOEs) and measures of
performance (MOPs). Unfortunately, no universal definitions exist for these terms. But the basic concept
behind them is crucial to understanding and communicating a system concept.

1. Measure of effectiveness. A qualitative or quantitative metric of a system's overall performance that
indicates the degree to which it achieves its objectives under specified conditions. An MOE always
refers to the system as a whole.

2. Measure of performance. A quantitative metric of a system's characteristics or performance of a
particular attribute or subsystem. An MOP typically measures a level of physical performance below
that of the system as a whole

Regardless of the definition you use, it is a universal axiom that an MOE is a superior to MOP. In other
words, if the two are placed in a hierarchy, MOEs will always be above MOPs.
Typically, an MOE or MOP will have three parts: the metric, its units, and the conditions or context under
which the metric applies. For example, an MOE of a new recreational aircraft would be maximum range, in
nautical miles at sea level on a standard atmospheric day. The metric is "maximum range,’ the units are
"nautical miles,” and the conditions are "a standard atmospheric day (which is well defined) at sea level"
This MOE relates to the aircraft as a whole and describes one aspect of its performance in achieving the
objective of aerial flight
MOEs can be of many forms; but we can define three general categories: measurement, likelihood, or
binary. Measurement is an MOE that can be directly measured (either from an actual system, subsystem,
or mathematical or physical model). It may be deterministic or random. Likelihood MOEs correspond to a
probability of an event occurring and may include other MOEs. For example, a likelihood MOE could be the
probability of an aircraft achieving a maximum altitude of 20 000 ft. In this case, the likelinood is defined in
terms of another measurement MOE. Finally, a binary MOE is a logical variable of the occurrence of an
event. Either the event occurs or not.
When an MOE is measured or determined, we call the resultant measurement the value of the MOE. Thus,
in our aircraft example, if we measure the maximum range of a new aircraft as 1675 nm, then "1675" is the
value. Of course, MOEs, as any metrics, can have multiple values under different conditions.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/6/print 24/32


===== C6 page 25 =====
11/19/26, 1:32 PM zyBooks
Finally, engineers use binary MOEs to determine whether a particular characteristic of a system exceeds a
threshold. For example, we could define a threshold for the maximum range of an aircraft as 1500 nm at
sea level on a standard day. A binary MOE could then be defined to determine whether a measured value
of the MOE exceeds our threshold. For example, if the binary MOE would be "yes," our measured value of
1675 nm exceeds our threshold of 1500 nm.
PARTICIPATION . . N
ACTIVITY 6.6.1: Requirements metrics. []
Which is correct when discussing measures UJ
of effectiveness (MOE) and measure of
performance (MOP)?
MOE refers to a system as parts,
© whereas MOP measures physical
performance.
MOE refers to a system as a
O whole, whereas MOP measures
analytical performance.
MOE refers to a system as a
O whole, whereas MOP measures
physical performance.
6.7 Requirements verification and validation
Having derived the operationally significant performance characteristics for several feasible alternative
concepts, all of which appear to be capable of meeting the system operational requirements, the next step
is to refine and integrate them into a singular set to serve as a basis for the preparation of formal system
performance requirements. As stated earlier, these performance requirements, stated in engineering units,
provide an unambiguous basis for the ensuing phases of system development, up to the stage where the
actual system can be tested in a realistic environment.
The operations involved in the refinement and validation of system performance requirements can be
thought of as two tightly coupled processes - an integration process, which compares and combines the
performance characteristics of the feasible alternative concepts, and an effectiveness analysis process,
which evaluates the validity of the integrated characteristics in terms of the operational requirements.
Performance characteristics integration
The integration process serves to select and refine those characteristics of the different system concepts
examined in the exploration process that are necessary and sufficient to define a system that will possess
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/6/print 25/32


===== C6 page 26 =====
11/19/26, 1:32 PM zyBooks

the essential operational characteristics. Regardless of the analytical tools that may be available, this
process requires the highest level of systems engineering judgment.

This and other processes in this phase can benefit greatly by the participation of systems engineers with
experience with the predecessor system, as mentioned previously. The knowledge and database that
comes with that system is an invaluable source of information for developing new requirements and
concepts. In many cases some of the key engineers and managers who directed its development may still
be available to contribute to the development of new requirements and concepts. They may not only be
aware of the current deficiencies but are likely to have considered various improvements. Additionally, they
are probably aware of what the customer really wants, based on their knowledge of operational factors
over a number of years. Just one key systems engineer with this background can provide significant help.
Experienced people of this type will also have an educated "gut feel" about the viability of the requirements
and concepts that are being considered. Their help, at least as consultants, will not alleviate the need for
requirements analysis, but it may quickly point the effort in the right direction and avoid blind alleys that
might otherwise be pursued.

Performance characteristics validation

The final steps in the process are to validate the derived performance characteristics against the
operational requirements and constraints and to convert them into the form of a requirements document.
Ideally, the performance characteristics derived from the refinement step will have been obtained from
concepts validated in the implementation concept exploration process. However, it is likely that the effort
to remove irrelevant or redundant characteristics in the integration step, and to add external constraints
not present in the effectiveness model, will have significantly altered the resultant set of characteristics.
Hence, it is essential to subject them once more to an effectiveness analysis to verify their compliance
with the operational requirements. The effectiveness model in the above step should generally be more
rigorous and detailed than models used in previous steps so as to ensure that the final product does not
contain deficiencies due to omission of important evaluation criteria.

The above processes operate in closed-loop fashion until a self-consistent set of system performance
characteristics is obtained that meets the following objectives:

1. They define what the system must do, and how well, but not how the system should do it.

2. They define characteristics in engineering terms that can be verified by analytical means or
experimental tests, so as to constitute a basis for ensuing engineering phases of system
development.

3. They completely and accurately reflect the system operational requirements and constraints,
including external interfaces and interactions, so that if a system possesses the stated
characteristics, it will satisfy the operational requirements

Requirements documentation

To convert the system performance characteristics into a requirements document involves skillful

organization and editing. Since the system performance requirements will be used as the primary basis

for the ensuing concept definition phase and its successors, it is most important that this document be
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/6/print 26/32


===== C6 page 27 =====
11/19/26, 1:32 PM zyBooks
clear, consistent, and complete. However, it is equally important to recognize that it is not carved in stone,
but is a living document, which will continue to evolve and improve as the system is developed and tested.
In a needs-driven system development in which it is intended to compete the concept definition phase
among a number of bidders, the system performance requirements are a primary component of the
competitive solicitation, along with a complete statement of all other conditions and constraints. Such a
solicitation is often circulated in draft form among potential bidders to help ensure its completeness and
clarity.
In a technology-driven system development in which the same commercial company that will carry out
the definition and subsequent phases conducts the exploratory phase, the end product typically serves as
a basis for deciding whether or not to authorize and fund a concept definition phase preliminary to
engineering development. For this purpose the requirements document typically includes a thorough
description of the most attractive alternative concepts investigated, evidence of their feasibility, market
studies validating the need for a new system, and estimates of development, production, and market
introduction costs.
| PARTICIPATION 6.7.1: Requirements documentation. []
Which statement is correct regarding UJ
requirements documentation?
Needs-driven documentation is
circulated among bidders, and
O technology-driven documentation
is a very light description of the
concepts.
Needs-driven documentation is
circulated among bidders, and
© technology-driven documentation
is a thorough description of the
concepts.
Needs-driven documentation is
o not circulated, and technology-
driven documentation is a very
light description of the concepts.

6.8 Requirements development: TSE vs. Agile
Traditional systems engineers (TSE) will often take a waterfall approach toward developing new
requirements, ensuring that the appropriate stakeholders have been consulted, considering the various

https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/6/print 27/32


===== C6 page 28 =====
11/19/26, 1:32 PM zyBooks

operational environments and future threats for which the new system will be designed for is adequate.

This approach can often be more time consuming, as it may look at more of a strategic approach in order

to evaluate the new system concept and its envisioned contribution into the environment.

Agile systems engineers will often take a quicker development approach toward requirements

development. They will also consult the stakeholders, but this may require an iterative approach in order to

develop portions of the system requirements, and may focus on selected parts and perspectives of the

system, while gaining feedback from the various stakeholders. Because of this approach, this may take a

more bottoms-up perspective toward the system, and may look at the tactical view of the system and its

requirements.

PA eIATION 6.8.1: TSE vs. agile requirements []
Which is correct regarding traditional and OJ
agile requirements development?

Traditional systems engineers
o (TSEs) take a waterfall approach,
whereas Agile takes a bottoms-up
perspective.
TSE takes an iterative approach,
O whereas Agile takes a bottoms-up
perspective.
TSE takes a bottoms-up
© approach, whereas Agile takes a
waterfall perspective.
6.9 Summary

Developing the system requirements

The objectives of the concept exploration phase (as defined here) are to explore alternative concepts to

derive common characteristics and convert the operationally oriented system view into an engineering-

oriented view. Outputs of concept exploration are (i) system performance requirements, (ii) a system
architecture down to the subsystem level, and (iii) alternative system concepts.

Activities that comprise concept exploration are:

* Operational requirements analysis - ensuring completeness and consistency.
* Implementation concepts exploration - refining functional characteristics.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/6/print 28/32


===== C6 page 29 =====
11/19/26, 1:32 PM zyBooks
* Performance requirements formulation - deriving functions and parameters.
+ Performance requirements validation - ensuring operational validity.
Requirements development and sources
Requirements can originate from a variety of sources. The authors can rely on knowledge from existing
system deficiencies as well as evaluating novel concepts to derive requirements for the users to succeed
in their future missions. Four general approaches include:
+ Development of a new system to operate in a future environment, usually as a result of new
technology or concept
* Improvement: Given the existing system, consumer demands can identify new ways to improve the
existing system.
* Threat driven: New threats require reexamination of existing systems and concepts, with
improvements to counter these threats.
+ Addition: New allied or complementary systems are introduced, enhancing the original system, but
requires a new way to interface and operate.
Requirements features and attributes
A feature is a set of requirements that will satisfy an objective, which is typically at a higher level of
abstraction. These features may vary between requirements users and their system needs, but may be
useful to organize sets of requirements in order to describe their performance to a set of specific users.
Collections of these features can then be developed to ensure that the proper set of stakeholders have
been adequately consulted to satisfy their specific needs.
Requirements attributes describe the technical composition of the requirement: is it measurable, is it
quantifiable, under what conditions and qualifiers is the requirement satisfied, etc.?
Requirements development process
Requirements development involves four basic steps: elicitation, analysis, validation, and documentation.
These steps will, done correctly, lead to a robust set of well-articulated requirements.
Requirements hierarchy
Requirements are organized into several different levels; in order to develop requirements for the proper
scope, this textbook organizes requirements into operational, system, performance, and components.
Operational requirements are described by what needs to execute within the scope of operations. System-
level requirements are more focused on the system and how it performs in the operational environment.
Performance-level requirements are stated as required outcomes of system action, typically stated in
terms of engineering characteristics. Component-level requirements are focused on the technical aspect
of the system and will at a lower level of technical detail.
Requirements metrics
https://leam. zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/6/print 20/32


===== C6 page 30 =====
11/19/26, 1:32 PM zyBooks
Metrics are used to inform the analyst, engineer, and decision maker whether or not the system will
successfully accomplish its intended objective while in an operational environment under operational
conditions. An MOE refers to a qualitative or quantitative metric of a system's overall performance that
indicates the degree to which it achieves its objectives under specified conditions. An MOE always refers
to the system as a whole. An MOP refers to a quantitative metric of a system's characteristics or
performance of a particular attribute or subsystem. An MOP typically measures a level of physical
performance below that of the system as a whole.
Requirements verification and validation
Performance requirements validation involves two interrelated activities: (i) integration of requirements
derived from alternative system concepts and (ii) effectiveness analyses to demonstrate satisfaction of
the operational requirements. Performance requirements are defined in a living document; requirements
are reviewed and updated throughout the system life cycle.
Requirements development: TSE vs. Agile
Traditional waterfall techniques may progress through a more methodical approach toward requirements
development, but may take longer. Agile techniques may iteratively develop requirements quicker.
6.10 Problems
RK, exercise | 6.10.1 ®
(a) To meet future pollution standards, several automobile manufacturers are developing cars
powered by electricity. Develop five requirements for new electric-powered cars.
Ry EXERCISE = 6.10.2 ®
(a) For the example in Problem 6.10.1, develop five requirements for existing cars that would be
modified to accept this new power supply.
Ry EXERCISE | 6.10.3 ®
(a) Given the example in Problem 6.10.1, create five operational requirements for new electric-
powered cars and their refueling stations. Ensure these are quantified.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/6/print 30/32


===== C6 page 31 =====
11/19/26, 1:32 PM zyBooks
Ry EXERCISE = 6.10.4 ®
(a) Given the example in Problem 6.10.1, create five performance requirements for new electric-
powered cars and their refueling stations. Ensure these are quantified.
Ry EXERCISE = 6.10.5 ®
(a) Given the example in Problem 6.10.1, state five component requirements for new electric-
powered cars and their refueling stations. Ensure these are quantified.
Ry EXERCISE = 6.10.6 ®
(a) Given the example in Problem 6.10.1, state five MOEs for new electric-powered cars and their
refueling stations. Ensure these are quantified.
6.11 Further reading
Blanchard, B. and Fabrycky, W. (2013). System Engineering and Analysis, 5e. Prentice Hall.
Chase, W.P. (1974). Management of Systems Engineering. Wiley, Chapters 4 and 5.
Eisner, H. (1997). Essentials of Project and Systems Engineering Management. Wiley, Chapter 8.
Hitchins, D.K. (2007). Systems Engineering: A 21st Century Systems Methodology. Wiley, Chapters 5 and 8.
Kendall, K. and Kendall, J. (2003). Systems Analysis and Design, 6e. Prentice Hall, Chapters 4 and 5.
Law, A.M. (2014). Simulation, Modeling & Analysis, 5e. McGraw-Hill.
Lykins, H., Friedenthal, S., and Meilich, A. (2000). Adapting UML for an Object-Oriented Systems Engineering
Method (OOSEM). Proceedings of Tenth International Symposium INCOSE, Minneapolis, MN (July 2000).
Meilich, A. and Rickels, M. (1999). An application of object-oriented systems engineering to an army
command and control system: a new approach to integration of systems and software requirements and
design. Proceedings of Ninth International Symposium INCOSE, Brighton, England (July 1999).
Rechtin, E. (1991). Systems Architecting: Creating and Building Complex Systems. Prentice Hall, Chapter 1.
Reilly, N.B. (1993). Successful Systems for Engineers and Managers. Van Nostrand Reinhold, Chapters 4
and 6.
Sage, A.P. and Armstrong, J.E. Jr. (2000). Introduction to Systems Engineering. Wiley, Chapter 4.
«EE. >
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/6/print 31/32


===== C6 page 32 =====
11/19/26, 1:32 PM zyBooks
Shortell, T.M. (ed.) (2015). INCOSE Systems Engineering Handbook: A Guide for System Life Cycle Processes
and Activities, 4e. Wiley.
Stevens, R., Brook, P., Jackson, K., and Arnold, S. (1998). Systems Engineering, Coping with Complexity.
Prentice Hall, Section 8.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/6/print 32/32

```
