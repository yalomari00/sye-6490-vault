---
type: raw
source: raw/docs/C18.pdf
created: 2026-11-19
method: OCR (pdfjs-dist 4.10.38 render at 2x + tesseract.js 5.1.1 eng)
---
# C18 — SYE 6490 zyBooks chapter 18 (OCR text)

> Machine OCR of the image-only PDF [[C18.pdf]]. Raw source: do not edit. Figures and quiz selections may be garbled.

```text


===== C18 page 1 =====
11/19/26, 1:36 PM zyBooks
18.1 Systems engineering in the factory

The production phase of the system life cycle represents the culmination of the system development
process, leading to the manufacture and distribution of multiple units of the engineered and tested
system. The objective of this phase is to embody the engineering designs and specifications created
during the engineering development stage into identical sets of hardware and software components and
to assemble each set into a system suitable for delivery to the users. Essential requirements are that the
produced system performs as required, is affordable, and functions reliably and safely as long as required.
To fulfill these requirements, systems engineering principles must be applied to the design of the factory
and its operations.

Most of the discussion in this chapter is concerned with the production of hardware system elements. On
the other hand, as noted in another chapter, almost all modern products are controlled by embedded
microprocessors. Thus, production tests necessarily include testing the associated software.

This chapter is organized in four main sections. It begins with Section 18.2, which describes where
production considerations must be applied during each phase of system development in order to ensure
that the end product is both affordable and satisfies performance and reliability goals. The Section 18.3
describes the problems typically encountered in the transfer of responsibility from the engineering to the
manufacturing organizations and the role of systems engineering in their resolution. Section 18.4
describes the organization of the overall system manufacturing program as a complex system in its own
right, especially as it is typically distributed among a team of contractors. The final Section 18.5 describes
the scope of knowledge that development systems engineers need to acquire in order properly to lead a
system development effort, together with some of the means by which it may be best obtained.

Place of the production phase in the system life cycle

The production phase is the first part of the post-development stage of the system life cycle. This relation
is shown in Figure 18.1.1, which is a functional flow diagram relating the production phase to the
preceding integration and evaluation phase and to the succeeding phase, operation, and support. The
inputs from integration and evaluation are specifications and the production system design; the outputs
are operational documentation and the delivered system.

Figure 18.1.7: Production phase in system life cycle.

https:/learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/18/print 1/26


===== C18 page 2 =====
11/19/26, 1:36 PM zyBooks
Operations and
System production maintenance
specifications documentation
Production and
deployment
Integration and | QOparaticn and
evaluation Tooling and test eqpt. | support
Production and accept.
System delivery
Production Installed
system operational
system

Figure 18.1.2 shows the timing of the production phase relative to its preceding and succeeding phases.

As in the case of the integration and evaluation phase, there is a considerable overlap between the end of

each phase and the beginning of the next. Overlap between the end of integration and evaluation and the

beginning of the production phase is necessary to order long-lead materials, acquire factory tooling and
test equipment, and prepare production facilities for operations. Similarly, the initial produced systems are
expected to be placed in operation while production of subsequent units is continuing.

PARTICIPATION .

ACTIVITY 18.1.1: Production Preparation. []
Which of the following is an appropriate 0d
production planning activity?

© Order long-lead materials
O Conduct labor union negotiations
O Develop production specifications
Figure 18.1.2: Production phase overlap with adjacent phases.
https:/learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/18/print 2/26


===== C18 page 3 =====
11/19/26, 1:36 PM zyBooks
System and Fug Integration
ystem an BS and evaluation
subsystem System Opt ralionsl ig prin)
integration test evaluation ~. ,
oo)
Transition to —
Material Production Low rate Full Production
procurement engineering production production phase
Operational Ny
[mmm mmm mmm mm mmm eee
Le ~
Sg » Installation System Ons foi) 1
~~. J and test operations phase
Design materialization status
The materialization status of the system would seem to be off the scale of previous diagrams, because
the prior phases of system development process have essentially fully "materialized" the system
components and the system as a whole. However, since the majority of complex systems are made from
components produced at a variety of locations, the process of materialization cannot be considered
completed until the components are assembled at a central location and accepted as a total system. This
dispersal of manufacturing effort creates stress on vendor coordination, interface control, integration
testing, and calibration standards.
During the development stages of the system life cycle, and especially during concept development, the
technical effort is focused primarily on issues related to achieving the performance objectives of the
system. However, unless the final product is also affordable and functions reliably, it will not meet its
operational need. Since these latter factors are strongly influenced by the choice of system functions and
especially by their physical implementation, they must be considered from the beginning and throughout
the development process. The process of introducing production considerations during development is
https:/learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/18/print 3/26


===== C18 page 4 =====
11/19/26, 1:36 PM zyBooks

generally referred to as "concurrent engineering" or "product development.” This section addresses how
this process is applied during each phase of system development.

The accepted method of incorporating production considerations into the development process is to
include such production specialists and other specialty engineers as members of the system design team.
These may include experts in such specialties as reliability, producibility, safety, maintainability, and user
interfaces, as well as packaging and shipping.

To make the contributions of these experts effective, it is necessary to bring them into active participation
in the system design process. In this connection, it is essential to apply their specialized knowledge to the
system requirements, as well as to interpret their specialty languages to other members of the system
design team. Without systems engineering leadership, communication skills, and insistence on system
balance, the concurrent engineering process is not likely to be effective

Concurrent engineering throughout system development

The following paragraphs describe examples of the application of concurrent engineering in successive
phases of system development, as well as the role of systems engineers in making these applications
effective. As may be expected, this effort grows in relevancy as the system design progresses; however, it
must be initiated at the outset of the program and effectively implemented throughout even the earliest
phases.

Needs analysis.

Production and reliability considerations apply in the needs analysis for both needs-driven and technology-
driven systems. The decision to begin a new system development must consider its feasibility to be
produced as a reliable and affordable entity. Making such a decision relies heavily on systems engineering
analyses, together with firsthand knowledge of the postulated development and manufacturing processes.
Nepal et al. (2011) performed a case study of the bone screw manufacturing at a medical device
manufacturing company. Through the analysis of the production process, this screw took considerable
effort to perform the electropolishing and cleaning steps to remove all foreign materials during the
machining step, causing backups in the later steps. Their analysis found that this unbalanced production
process did not optimize for all of the steps. The future process removed these steps, which was more of
a cosmetic effect than the quality of the screw. This saved a significant amount of waiting time during the
process.

Concept exploration.

A principal product of the concept exploration phase is a set of system performance requirements that will
serve as a basis for selecting the most desirable system concept from among competing candidates. In
framing these requirements, a balance must be struck among performance, cost, and schedule goals, a
balance requiring a total systems perspective, in which production processes are essential factors.

As will be discussed in the Section 18.4, just as technology is advancing rapidly in solid-state electronics,
communications, system automation, materials, propulsion, and many other system component areas, it
https:/learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/18/print 4126


===== C18 page 5 =====
11/19/26, 1:36 PM zyBooks

is similarly revolutionizing production processes. A clear sense of the status and trend of manufacturing

technology is a necessary element in the formulation of realistic system requirements. Systems

engineering must make informed evaluations of the contributions by production specialists. For example,
the selection of materials will be influenced by the difficulty and cost of production processes.

Concept definition.

Perhaps the most critical contribution of systems engineering is in the selection and definition of the

preferred system conceptual design. At this point in the development, a clear concept of the

implementation of the system in hardware and software is required to develop credible estimates of
manufacturing and life cycle costs

The selection of the proposed system design requires a balance among many factors, and for most of

these, the assessment of risk is a central factor. As noted in other chapters, taking advantage of

advancing technology necessarily involves some degree of risk both in terms of component design and
process design. The estimates of risks are influenced by the nature and maturity of the associated
manufacturing methods, which must be heavily weighted in trade-off analyses of alternative system
configurations. In bringing the experience of production experts to bear on these judgments, systems
engineers must serve as informed translators and mediators between them and design engineers and
analysts.

PARTICIPATION N . . .

SR 18.2.1: Production Considerations in Concept Development. []
Which of the following is a production issue UJ
that must be incorporated into the concept
development stage?

The maturity of manufacturing
o technology and processes may
impact operational scenarios
developed to evaluate concepts.
The maturity of manufacturing
o technology and processes will
drive the needs and objectives of
the stakeholders.
The maturity of manufacturing
technology and processes may
OQ impact alternative concepts
considered early in concept
development.
Advanced development.
https:/learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/18/print 5/26


===== C18 page 6 =====
11/19/26, 1:36 PM zyBooks
The advanced development phase provides an opportunity to reduce program risks by conducting
analyses, simulations, experiments, and demonstrations of critical subsystems or components. Similarly,
new production processes and materials must be validated before acceptance. Because of the expense
involved in all such activities, especially experiments and demonstrations, the decision as to which ones
warrant such validation must be made with full knowledge of the nature and extent of the risks, the
magnitude of the gains expected from the use of the proposed processes and materials, and the scope of
experimentation necessary to settle the issue. Again, this is a major systems engineering issue, requiring
expertise in production as well as in system design and performance.
This phase must provide a suitable basis for defining production processes, critical materials, tooling, and
so on through trade studies that consider the risks and costs of alternative approaches. Systems
engineering must be intimately involved in the planning and evaluation of such studies to ensure their
appropriate integration into the overall plans for the engineering design phase. In this connection, critical
attention must be given to the impact of manufacturing methods on the compatibility of component
interfaces in order to minimize production, assembly, and testing problems.
Engineering design.
The engineering design phase is where production factors become especially prominent in the detailed
design of system components. Component and subcomponent interface tolerance specifications must be
compatible with the capabilities of manufacturing processes and allocated costs. The design and
construction of factory test equipment must also be accomplished during this phase so as to be ready
when production is authorized.
During this phase, design engineers obtain major inputs from specialty engineers applying their experience
in the areas of producibility, reliability, maintainability, and safety. In this collective effort, systems
engineers serve as mediators, interpreters, analysts, and validators of the final product. To play these roles
the systems engineers must have a sufficient understanding of the intersecting disciplines to effect
meaningful communication across technical specialties and to guide the effort toward the best available
outcome.
An important part of the engineering design phase is the design and fabrication of production prototypes
to demonstrate the performance of the product, as it will be manufactured. The degree to which the
prototype fabrication methods are selected to duplicate the actual manufacturing tooling and process
control is a matter requiring systems engineering judgment as well as design and manufacturing
considerations.
Usually, many components of a complex system are designed and manufactured by subcontractors. The
selection of component contractors must involve the evaluation of their manufacturing as well as
engineering capabilities, especially when the components involve advanced materials and production
techniques. Systems engineers should be able to help judge the proficiency of candidate sources, be key
participants in source selection and in setting the requirements for product acceptance, and serve as
technical leads in subcontracting.
Such knowledge is also essential for leading the interface definition effort among component suppliers,
the specification of interface tolerances, and the definition of component test equipment design and
https:/learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/18/print 6/26


===== C18 page 7 =====
11/19/26, 1:36 PM zyBooks
calibration standards for use in both development and production acceptance testing.
The above considerations all affect production cost estimates, which systems engineers must contribute
to and evaluate; considerations of uncertainty and risks must also be given due weight in forming the final
cost and schedule estimates.
Integration and evaluation.
Unexpected incompatibilities at component interfaces are often first brought to light during the integration
of prototype system components and subsequent system testing. These problems are normally corrected
through component redesign, refinement of component test equipment, and so on, prior to final release for
production. Nevertheless, during subsequent assembly and test of the production system, design changes
introduced to correct these incompatibilities, together with other "minor" changes and adjustments
introduced to facilitate production and test activities, may themselves produce new areas of
incompatibility. Accordingly, systems engineers should monitor the initial production assembly and test
activities so as to alert program management to any problem areas that must be addressed prior to
deployment of the product. In order to identify and expeditiously deal with such problems at the earliest
possible time, systems engineers must be knowledgeable of both factory production and test acceptance
processes. In some cases acceptance test procedures are written by systems engineers.
Whyte (2018) studies the application of systems engineering methods onto the design and construction
of infrastructure, such as buildings. As the systems engineering method is largely applicable to
construction of these large infrastructure projects, she does note that a proof of concept is generally not
developed in these efforts, but rather relies on a more virtual prototype, relying on model-based systems
engineering products in order to identify missed requirements and designs. Other tools used are the
design structure matrix (DSM) to identify interdependencies between components and tasks to ensure key
interfaces are not missed. This accounting is critical as the construction industry relies on subcontracting
to various firms, where interfaces and scope are defined contractually, so as to ensure proper
interoperability during the integration and design.
rp TION 18.2.2: Production Considerations in Engineering Development. []
https:/learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/18/print 7/26


===== C18 page 8 =====
11/19/26, 1:36 PM zyBooks
Which of the following is a production issue UJ
that must be incorporated into the
engineering development stage?
The maturity of manufacturing
© technology and methods will
impact personnel selection.
The maturity of manufacturing
o technology and methods will
impact component interface
designs.
The maturity of manufacturing
o technology and methods will
impact software development
decisions.
Application of deployment considerations in system development
It has been stressed in another chapter that the system design must consider system behavior throughout
the total life cycle. In many systems, the deployment or distribution process subjects the system and its
constituent components to substantial environmental stresses during transportation, storage, and
installation at the operational site. While these factors are considered during system definition, in many
instances they are not quantitatively characterized until the advanced development phase or sometimes
even later. It is, therefore, mandatory that the deployment of the system be planned in detail as early in the
development process as possible. Factors such as the risk of exposure to environments that might affect
system performance or reliability must be assessed and reflected either in the system design
requirements or in restrictions to be observed during the deployment process. In some cases, protective
shipping containers will be required. In those cases where problem areas still exist, provision should be
made for their resolution through further analysis and/or experimentation.
In many cases the predecessor system provides a prime source of information regarding the conditions
that a new system may encounter during its transit from producer to user. When the operational site and
the system physical configuration are the same or similar to that of the new system, the deployment
process can be quantitatively defined.
18.3 Transition from development to production
Transition in management and participants
https:/learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/18/print 8/26


===== C18 page 9 =====
11/19/26, 1:36 PM zyBooks

As may be inferred from the life cycle model, wholesale changes in program management focus and
participants necessarily take place when production of a new system is initiated. These areas are briefly
summarized below.

Management.

The management procedures, tools, experience base, and skills needed for successful program direction
and control during the production phase differ materially from those needed during system development.
Accordingly, the production of a new system is almost always managed by a team different from the one
that directed the earlier engineering development, integration, and test efforts. Moreover, the production
contract is sometimes competed among several companies, some of which may have been only
peripherally involved in the system development. For all these reasons, there is normally little carryover of
key personnel from the engineering into the production phase. At best, selected members of the
development engineering team may be made available when requested to provide technical assistance to
the production organization. Production funding is usually embodied in a contract separate from the one
that was in force during engineering development and is administered separately to provide its own audit
trail and future costing data.

Program focus.

As noted earlier, the production phase is focused on producing and distributing identical copies of the
product design. The stress is on efficiency, economy, and product quality. Automated manufacturing
methods are employed where practicable. Configuration control is extremely tight.

Participants.

The participants in this phase are very different from those who were involved in the development effort
Specifically, the great majority of participants in this phase are technicians, many of whom are highly
skilled as automatic equipment and factory test operators. The engineering participants are chiefly
concerned with process design, tool and test equipment design and calibration, quality control, factory
supervision, and troubleshooting. Most are specialists in their respective disciplines. However, as stated
earlier, to effect a successful transition into production, there must also be an experienced team of
systems engineers guiding the process.

PARTICIPATION . a .

Ja 18.3.1: Transition to Production. []
https:/learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/18/print 9/26


===== C18 page 10 =====
11/19/26, 1:36 PM zyBooks
Which of the following is an issue related to UJ
production that is different from
development?
o Significant systems engineering
activities are no longer needed.
Production engineers have limited
O knowledge of systems
engineering.
QO Efficiency, economy, and quality
Problems in the transition process
The transition of a new system from development to production can be a particularly difficult process.
Many of the associated problems can be ascribed to the factors that were first cited in another chapter
(i.e. advancing technology, intercompany competition, and technical specialization) as dictating the need
for a special systems engineering activity. These factors are further discussed below.
Advancing technology.
It was seen that while the incorporation of technological advances in the design of new systems is often
necessary to achieve the desired gain in capability and thus preclude premature obsolescence, this also
incurs the risk of introducing unanticipated complications in both the development and production
processes. Although the development process provides methods for the identification and reduction of
performance problems, production-related difficulties are frequently not revealed until production
prototypes have been fabricated and tested. By that time, remedial action is likely to cause severe and very
expensive delays in production schedules. Systems engineering expertise is crucial, both for anticipating
such unintended results insofar as possible and for quickly identifying and resolving those that still do
unexpectedly occur.
An example of technological advances that must be considered in the transition process is that of the
speed of digital processors, accompanied by reductions in size and cost. The pressure to install the latest
products can be irresistible, but comes at a price of changes in packaging, testing, and sometimes
software revision. Borhanuddin and Igbal (2016) evaluated Nokia and their development of mobile phones
starting from the early 1980s, where initial portable phones were a large box weighing 9.8 kg.
Improvements in battery life and electronics eventually evolved the design to a handheld form in the
1990s. Ergonomic designs in displays and user experiences improved Nokia's giobal market share,
particularly with developing countries that did not require advanced features other than making calls and
sending messages.
Competition.
Competition puts stresses on the transition process from several directions. Competition for funds often
results in insufficient effort being budgeted for production preparation; moreover, it almost always
https:/learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/18/print 10/26


===== C18 page 11 =====
11/19/26, 1:36 PM zyBooks

eliminates the availability of reserve funding to deal with unexpected problems, which always arise in the

development of complex systems. This results in too little testing of production prototypes or delay of

their fabrication until after the time that decisions on tooling, materials, and other production factors have
to be made. Despite slippages in production preparation, production schedules are frequently held firm to
avoid the external appearance of program problems, which are likely to cause customer concern and
possibly even direct intervention. Competition for experienced staff within the organization can also result
in reassignment of key engineers to a higher priority activity, even though they may have been counted on
for continued commitment to the project. Competition for facilities may delay the availability of the
facilities needed for the start of production. These are only examples of the competing forces that must
be dealt with in managing the transition process. Nokia's failure to change the design in order to keep up
with competitors changes (Apple's iPhone user features or Google's Android operating system) caused
them to lose market share and eventually merge their phone with Microsoft.

Specialization.

The transition from development to production also involves transfer of prime technical responsibility for

the system from specialists in engineering and development to specialists in manufacturing. Moreover, at

this point the primary location of activity also shifts to the manufacturing facilities and their supporting
organizations, which typically are separated physically from and managerially independent of engineering -
an arrangement that can and often does severely attenuate essential communications between the
engineering and production organizations. Systems engineers with some knowledge of production are
frequently the only individuals who can communicate effectively between engineering and production
personnel.

The above problems are rendered still more difficult by the usual dispersion of development and

production of major components and subsystems among several specialized subcontractors.

Coordination during the production phase in such cases is many times more complicated than during

development because of the need to closely synchronize the timing and tempo of fabrication and testing

with system assembly and delivery schedules. For these reasons successful prototypes do not
necessarily guarantee successful production systems.

Per ATION 18.3.2: Transition Challenges. []
Which of the following is a typical production OJ
challenge?

Production-related problems
o emerge
Wrong tooling causes delays in
Oo production
Inadequate training of
0 manufacturing specialists
https:/learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/18/print 11/26


===== C18 page 12 =====
11/19/26, 1:36 PM zyBooks
Product preparation
The importance of the above transition process in commercial development and production has led the
National Society of Professional Engineers (NSPE) to dedicate a separate phase in their system life cycle
to "commercial validation and production preparation.” The engineering activities during this phase of
development are stated to include the following:
+ Complete a preproduction prototype
* Select manufacturing procedures and equipment
Demonstrate effectiveness of:
+ Final product design and performance
+ Installation and start-up plans for the manufacturing process selection of production tools and
technology
+ Selection of materials, components, and subsystem vendors and logistics design of a field support
system
* Prepare a comprehensive deployment/distribution plan
Either as part of the production plan or separately, other associated activities must also be defined or
refined at this time. These include:
* Logistic support plan
* Configuration control plan
+ Document control plans and procedures
Production configuration management
The forces of advancing technology, competition, and specialization all exert pressure to make changes in
the engineering design of the system, especially at the component and subcomponent level. As noted
previously, new technology offers opportunities to introduce higher performance or cheaper elements (e.g.
new materials, COTS). Moreover, competition presses for less costly designs, and engineers at component
producers may petition to adapt designs to fit their particular production tooling. All of these factors tend
to produce numerous engineering change proposals (ECPs), each of which must be analyzed and
accepted, modified, or rejected. The system contractor's systems engineers play a crucial role in analyzing
these proposals, planning and overseeing test efforts where required, and recommending the appropriate
action on change proposals. The time available for such action is very short and the stakes are very high.
Inter-contractual pressures often complicate the decision process.
Viewed in this light, the transition from engineering design to production is the most critical period in the
configuration management process and calls for effective analytical, engineering, and communication
skills on the part of systems engineers and project managers. Above all, documentation must not be
allowed to lag significantly behind the change process, and all concerned must be kept in the
communication loop. Systems engineering is the keeper of the integrity of the design.
https:/learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/18/print 12/26


===== C18 page 13 =====
11/19/26, 1:36 PM zyBooks
It follows that the configuration management process does not stop when production begins; it continues
even more intensively throughout the production process. At the beginning of production, component
interface incompatibilities that have not been previously detected and eliminated (or inadvertently have
been created in product design) will be revealed and must be dealt with quickly. Each incompatibility
requires a decision as to whether it can be remedied in parallel with continuing production or if production
should be interrupted, and if so at what point. Because of their impact on cost and schedule, such
decisions are made at management levels, but the most critical inputs are provided by systems
engineering. These inputs come from close teamwork between the configuration management team and
supporting systems and production engineering staffs. If, as often happens, communication between the
production and engineering organization is poor, the above process will be inefficient and costly.
18.4 Production operations
Planning the development and evaluation of a major new system requires well-thought-out and well-
documented plans, such as the systems engineering management plan (SEMP) and the test and
evaluation master plan (TEMP), which are promulgated widely to coordinate the efforts of the system
development. For the same reasons, the production phase must have a formal system production plan to
provide a blueprint of the organization, tasks, and schedules for system production.
Production planning
The key elements of a production plan include the following sub-plans and sections:
* Responsibility and delivery schedule for each major subassembly (component)
+ Manufacturing sites and facilities
+ Tooling requirements, including special tools
* Factory test equipment
* Engineering releases
* Component fabrication
+ Components and parts inspection
* Quality control
* Production monitoring and control assembly
* Acceptance test
+ Packaging and shipping
» Discrepancy reports
* Schedule and cost reports
+ Production readiness reviews
Preparation of the production plan should begin during engineering design and forms the basis for
initiating production. It must be a living document and evolve during the production process. Lessons
https:/learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/18/print 13/26


===== C18 page 14 =====
11/19/26, 1:36 PM zyBooks
learned should be documented and passed on to future programs. Systems engineers not only contribute
to the plan, but in the process also benefit by learning about the diverse activities that must be managed
during production.
Production organization as a complex system
The manufacture of a new complex system typically requires the coordinated efforts of a team of
contractors with extensive facilities, equipment, and technical personnel, usually distributed geographically
but working to unified specifications and schedules. As in an engineered systern, all these subsystems
and their elements must work together effectively and efficiently to perform their collective mission - the
production of units of a system of value to its users. The planning, design, implementation, and operation
of this production system are tasks of comparable complexity to that required to develop the system
itself.
Figure 18.4.1 is a schematic representation of the configuration of the facilities for producing a typical new
complex system. The large blocks correspond to the engineering and production facilities of the prime
contractor. The blocks on the left represent suppliers of newly developed components, while those at the
top represent suppliers of standard components. The suppliers of developed components are shown to
have engineering elements that operate under the technical direction of the prime contractor. Whether or
not the component suppliers are owned by the prime contractor, they are to all intents separate
organizations that have to be technically coordinated by the prime contractor's engineering organization. It
is seen that this combination of facilities must itself be managed as an integrated system, with strict
control of all of the interfaces with respect to product performance, quality, and schedule.
Figure 18.4.1: Production operations system.
https:/learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/18/print 14/26


===== C18 page 15 =====
11/19/26, 1:36 PM zyBooks
Standard components
Production I Production I
Suppliers
Developed System
components
Production I= Production
Assembly Products
Integration
Engineering Acceptance test 7
EY “ Lr
RVs | f Pe
- p
CH ] | Ir
- - ,
’ 1
-
Engineering B
Fh FE
———> Shipping
Subcontractors Prime contractor $===¥ Caondingtion
The overall task of bringing this entity into being is usually led by a management team assembled by the
prime production contractor. While systems engineers do not lead this effort, they must be important
contributors because of their broad knowledge of the system requirements, architecture, risk elements,
interfaces, and other key features
The "architecting” of the production system is complicated by a number of factors, including:

1. Advancing technology, especially of automated production machinery, which raises issues as to
when to introduce the most recent development and into which processes. Similar decisions are
required on the extent and timing of introducing advanced materials

2. Requirement to ensure compatibility of new processes with workforce organization and training - In
numerous cases technology-driven changes have resulted in decreases in productivity.

3. Design of communications among distributed production facilities - A balance between lack of
information exchange and information overload is crucial.

4. Factory and acceptance test equipment - In a distributed system there must be a highly coordinated
set of component test equipment that ensures identical acceptance criteria at component
manufacturers and at the integration and assembly facility, as well as conformity of system-level
acceptance test equipment with the integrated component tolerance structure.

5. Manufacturing information management - In any complex system an enormous amount of data
must be collected at all system levels in order to effectively govern and control the manufacturing
and assembly process. The database management system required to deal with this information is

https:/learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/18/print 15/26


===== C18 page 16 =====
11/19/26, 1:36 PM zyBooks
a large software system in its own right and therefore requires an expert staff for its implementation
and operation
6. Provisions for change - For production operations expected to extend for a period of years, the
facilities need to be designed to adapt to variations in rates of production and to the introduction of
design changes. Many systems are first produced at low rates to validate the process on when
production is stretched out for funding reasons. Accommodation of the process to these changes
while maintaining an efficient operation is an important goal.
All of the above problems require the application of systems engineering principles to obtain effective
solutions. The Ford Motor Company developed the Global Production Development System (GPDS) for a
more efficient way of manufacturing vehicles and organized their workforce around key processes, people,
and technological enablers within functions, or "work streams." This gave visibility and communication
between different phases of design in order to increase efficiency as well as improve knowledge (Liker and
Morgan 2017).
Component manufacture
We have seen that the building blocks of complex systems are components representing different
specialized product lines. These are integrated from subcomponents into complete units, tested, and
shipped to a system assembly plant or to spare parts distribution facilities. Thus, the manufacturing
process takes place at a number of separate facilities, many of which are usually under different company
managements. As noted in the section "Production organization as a complex system," the management
of such a distributed operation poses special problems. An example is the necessity for extremely tight
coordination between the component manufacturers and the system producer of production schedules,
testing, inspection, and quality control activities. The difficulty of managing a distributed production
process for a new and complex system necessitates an integrated team effort in which systems
engineers play an essential role in helping to deal rapidly and efficiently with such inadvertent
incompatibilities as may be encountered
Component manufacturing is the place where most special tooling, such as automatic material forming,
joining, and handling machinery, is required. The use of automation can substantially reduce the cost of
production, but at the same time may involve large development costs and extensive worker training. If
newly introduced, it can also cause start-up delays. Thus, the introduction of special tooling for
component manufacture must be closely coordinated by the production contractor to minimize
scheduling problems.
Production tolerances require special attention because they are directly affected by tooling, as well as by
any minor changes that may be made to reduce production costs. Since these may affect both the ability
to interface with components made by another contractor and also system performance, systems
engineering oversight by the production contractor is necessary.
Usually the company that produces a given new system component is also the one that developed it.
However, the organizational separation of the company's manufacturing from its engineering operation
creates the potential for mistakes in the design of production tooling and test equipment resulting from
imperfect communications. Incompatibilities inadvertently introduced by design changes made in the
https:/learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/18/print 16/26


===== C18 page 17 =====
11/19/26, 1:36 PM zyBooks
interest of cost reduction or other worthy objectives may consequently pass unnoticed until final
component testing or even until system assembly. A degree of systems engineering oversight is
important, especially to ensure compatibility between the test equipment at component manufacturers
and that which will be used at the integration facility for component acceptance. This should also include
provisions for and periodic revalidation of common calibration standards.
The establishment of commercial standards at the part and subcomponent levels has greatly simplified
many aspects of production and integration of electronic and mechanical components. Economies of
scale have reduced costs and enabled a broad degree of interchangeability, especially in component
containers, mounting, and interconnections. Boeing's development of the 787 Dreamliner required their
subcontractors to build to performance, providing them with specifications of the parts, and allowed the
companies to develop their own tooling and drawings of the part manufacture (Kotha and Srikanth 2013).
Pa eTATION 18.4.1: Challenges to Component Manufacturing. []
Which of the following is a typical challenge OJ
to manufacturing complex components?
Component designs were
O developed independent of
manufacturing input.
Design changes can influence
O manufacturing tooling and
equipment tolerances.
System acceptance tests
Before each production system is accepted by the customer for delivery it must pass a formal systems
acceptance test. This is usually an automated end-to-end test with go no-go indications of key system
performance.
For a complex system the design and development of suitable acceptance test procedures and equipment
is a major task requiring strong systems engineering leadership. The test must determine that the
requirement of ensuring that the product is properly constructed meets the key requirements and is ready
for operational use. Its results must be unequivocal, regarding success or failure, and require minimum
interpretation. At the same time, the test must be capable of being performed relatively quickly without
adding materially to the total cost of manufacturing. Such a balance requires the application of systems
engineering judgment as to what is essential to be tested and what is not.
The system acceptance test is usually witnessed by representative(s) of the customer and signed off on
successful completion.
Manufacturing technology
https:/learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/18/print 17/126


===== C18 page 18 =====
11/19/26, 1:36 PM zyBooks
The explosive advance of modern technology has had dramatic impacts on products and the process of
production. Microelectronic chips, high-speed computing devices, low-cost optics, piezoelectrics, and
microelectromechanical devices are but a few of dozens of technological advances that have radically
changed the composition of components and the way they are made. Even more changes in
manufacturing methods and equipment have been produced by the wholesale replacement of human
factory operators by automatic controls and robotics. The new methods have greatly increased speed,
precision, and versatility of machining and other processes. Of comparable importance is the reduction of
the time to convert a machine from one operation to another from days or weeks to minutes or hours.
These changes have resulted in major economies at nearly every aspect of manufacture. They have also
made it possible to produce higher quality and more uniform components.
Prior to the widespread application of computer-aided manufacture and component design, control of
interfaces had to rely on inspection and testing using a multiplicity of special tools and fixtures. Today's
computer-controlled manufacture and assembly, as well as the use of computer-based configuration
management tools that can be electronically coordinated among organizations, make the management of
interfaces of components built remotely far easier than in the past. However, to effectively implement this
degree of automation requires planning, qualified staff, and significant funding. This, in turn, requires
systems engineering thinking on the part of those organizing the production system.
PARTICIPATION N
PCT 18.4.2: Manufacturing Technology. []
Which of the following manufacturing OJ
characteristics has NOT been improved
significantly by new technologies?
O Increased speed and precision
O Machine conversion time
O Decrease staff training
0 Consistent uniformity among
components
18.5 Acquiring a production knowledge base
For inexperienced systems engineers, the acquisition of knowledge regarding the production phase that is
both broad enough and sufficiently detailed to influence effectively the development process can appear
to be an especially daunting task. However, this task is basically similar to that of broadening the
knowledge base in diverse engineering specialties, in the elements of program management, and in the
interorganizational communications that every systems engineer must accomplish over time. Some of the
most effective means for acquiring this knowledge are summarized below.
https:/learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/18/print 18/26


===== C18 page 19 =====
11/19/26, 1:36 PM zyBooks

Systems engineers component knowledge base

In order to guide the engineering of a new system, systems engineers must acquire a basic level of

knowledge concerning the basic design and production processes of system components. This means

that systems engineers must appreciate the impact of production factors on the suitability of particular
components to meet the requirements for their use in a specific system application. To make the
acquisition of such a knowledge base more achievable, the following considerations may be helpful:

1. Focus on those components that use advanced technology and/or recently developed production
processes. This means that attention to mature components and established production processes
may be relaxed.

2. Focus on previously identified risk areas as they may affect or be affected by production.

3. For these identified risk areas, identify and establish contact with sources of expert knowledge from
key in-house and contractor engineers. This will be invaluable in helping solve problems that may
arise later.

Ee aeaTION 18.5.1: Systems Engineer's Knowledge Base. []
Which of the following considerations 0
increases a systems engineer's knowledge
base?

Io) Increase the systems engineer's
education requirements.

oO Delegate production responsibility
to manufacturing engineers

o Establish contact with expert
knowledge sources

The type and extent of the necessary knowledge base will vary with the system and component areas.

Some examples are described below.

Electronics components.

Modern electronics is largely driven by semiconductor technology, so familiarity with the nature of circuit

chips, circuit boards, solid-state memories, microprocessors, and gate arrays is necessary, though only to

the level of understanding what they are, what they do, and how they should, and even more importantly,
should not be used. Their development is in turn driven by commercial technology, and in many instances
their capability is multiplying according to Moore's law. It is therefore important to have a feel for the
current state of the art (e.g. component densities, processor speeds, chip capabilities) and its rate of
change.

https:/learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/18/print 19/26


===== C18 page 20 =====
11/19/26, 1:36 PM zyBooks
Electro-optical components.
In communications and displays electro-optical components play key roles, thanks to advances in lasers,
fiber optics, and solid-state electro-optical elements. Their development is also driven by commercial
applications and is advancing rapidly in the above areas.
Electromechanical components.
As their name implies, these components combine the features of electrical and mechanical devices (e.g
antennae, motors). Their characteristics tend to be peculiar to the specific application and can best be
learned on a case-by-case basis
Mechanical components.
Most applications of mechanical components are mature. However, several areas are moving rapidly.
These include advanced materials (e.g. composites, plastics), robotics, and micro-devices. Their design
and production have been revolutionized by computer-aided engineering (CAE) and manufacture (CAM).
Thermomechanical components.
Most of these components relate to energy sources and thermal controls. For this reason, safety is
frequently a key issue in their system applications, as is the related function of control.
Software components.
Software, and embedded firmware derived from it, is part of virtually every device (e.g. communications,
transportation, toys). The process of designing and producing reliable software is also advancing as
rapidly. The production aspects of software and firmware are of course very different from hardware.
Every systems engineer should understand the general capabilities, including the advantages and
limitations, of software quality and software design and implementation, as well as the basic differences
between computer-based software and firmware.
Production processes
Production processes are not the responsibility of systems engineers. Nevertheless, the general nature of
these processes and typical problems associated with them must be understood by systems engineers to
give them the knowledge to resolve problems that occur in production, especially during start-up.
Observing production operations.
The factory floor is often the most illuminating source of insight concerning the manufacturing process,
especially when observation is supplemented by questioning factory personnel. Opportunities to observe
production operations occur naturally during site visits, production planning, and other activities, but these
are seldom adequate to provide even a superficial understanding of manufacturing processes. Systems
https:/learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/18/print 20/26


===== C18 page 21 =====
11/19/26, 1:36 PM zyBooks
engineers should endeavor to schedule special factory tours to acquire a firsthand feel of how the factory
operates. This is especially important because of the rapid advances in manufacturing tools and
processes brought about by increasing automation. Because the initial production of new components is
likely to run into problems with tools, processes, materials, parts availability, quality control, and so on, it is
important to develop a feel for the nature of the associated activities and possible means for problem
resolution. Of course, the best opportunity to learn production processes is a short assignment in the
manufacturing organization.
Production organization.
It has been previously noted that the organization and management of the production process of a major
system is different from the organization and management of the system development process. It is
important for systems engineers to be acquainted with the differences, both generically and for the
specific system under development. While this is of most immediate concern for program management, it
strongly influences how the transition from engineering to production should be planned, including the
transfer of design knowledge from design engineers to production engineers. In particular, in many
companies the communications between engineering and production personnel are often formal and
largely inadequate. When this is the case, company management should provide special means to
establish adequate communication across this critical interface - a function in which systems engineers
can play a leadership role. Failure properly to bridge this potential communication gap has been a major
contributor to critical delays and near-failures in the production of numerous major systems.
Production standards.
Virtually all types of manufacturing are governed by industry or government standards. The US
government is replacing most of its own standards by those developed by industry, as well as moving to
utilize COTS parts and components insofar as is practicable. These standards are primarily process
oriented and define all aspects of production. Systems engineers must be familiar with the standards that
are applicable to components and subsystems in their own system domain and the way in which these
standards are applied to the manufacturing process. These standards are often indicative of the quality of
the components that are likely to be produced and hence of the degree to which oversight, special testing,
and other management measures will be required. While the decisions regarding such actions are the
responsibility of program management, systems engineering judgment is a necessary ingredient.
He eAATION 18.5.2: Production Processes. []
https:/learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/18/print 21/26


===== C18 page 22 =====
11/19/26, 1:36 PM zyBooks
What action can the systems engineer take UJ
to further his/her understanding of
production processes?
o Become familiar with production
standards
0 Study historical production
methods
Incorporate manufacturing
QO personnel on the systems
engineering team.
18.6 Summary
Systems engineering in the factory
The objectives of the production phase are to produce sets of identical hardware and software
components, assemble components into systems meeting specifications, and distribute produced
systems to customers.
Essential requirements are that the produced system performs as required, is affordable, and functions
reliably and safely as long as required.
Engineering for production
Concurrent engineering, or product development, has the following features: It is the process of
introducing production considerations during development. Production specialists and other specialty
engineers are key members of the design team. Therefore, systems engineers must facilitate
communications among team members.
The decision to begin new system development must demonstrate its need, technical feasibility, and
affordability. The formulation of realistic system requirements must include a clear sense of the status
and trend in manufacturing technology. As technology evolves, requirements must also evolve to stay
consistent.
Production risks are influenced by the nature and maturity of the associated manufacturing methods, and
are heavily weighted in trade-off analyses of system alternatives.
Successful production requires that new production processes and materials are validated before
acceptance, component interfaces are compatible with manufacturing processes, and factory test
equipment is validated and ready. The latter is typically demonstrated by production prototypes that have
demonstrated product performance.
https:/learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/18/print 22/26


===== C18 page 23 =====
11/19/26, 1:36 PM zyBooks
Unexpected incompatibilities at component interfaces have the following features:
+ They are often first discovered during the integration of prototype components.
« Corrections of incompatibilities may themselves produce new areas of incompatibility.
Systems engineers must be knowledgeable of factory production and test acceptance processes.
Direction and control of production differs from system development in the following: (i) different tools,
experience base, and skills, and (ii) a different team of specialists - little key personnel carry over from
development.
Production risks are frequently not revealed until production prototypes are fabricated and tested.
Remedial action is likely to cause expensive delays; therefore, systems engineering expertise is crucial for
resolution
Transition from development to production
Stresses on the transition from development to production result from:
+ Insufficient funding for production preparation
+ Little or no reserve funds for unexpected problems
+ Too little testing of production prototypes
+ Schedules held firm even though problems exist
Transition to production is a most critical period for continuity of operations and features must be
recognized. The transition transfers responsibility from development to manufacturing specialists. And
manufacturing facilities are typically separate and independent of engineering. Therefore, communication
is difficult between engineering and production personnel. Consequently, systems engineers are needed
for facilitating communications. Finally, a system production plan is required as a blueprint for transition
Transition to production is critical to the configuration management process because documentation
cannot lag behind the change process; systems engineering is the keeper of the integrity of the design.
Production operations
Planning, design, implementation, and operation of a "production system" are tasks of comparable
complexity to developing the system itself. "Architecting" of the production system requires:
* Acquisition of extensive tooling and test equipment
* Coordination with component manufacturing facilities
* Organization of a tight configuration management capability
+ Establishing an effective information system with enginery organization
* Training production staff in the use of new tooling
+ Accommodate both low and high production rates
* Promote flexibility to accommodate future product changes
https:/learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/18/print 23/26


===== C18 page 24 =====
11/19/26, 1:36 PM zyBooks
Specialized components often represent different product lines and pose special problems. Tight
coordination is needed between component manufacturing and system producers in production
schedules, testing, inspection, and quality control. Establishment of commercial standards at the part and
subcomponent levels leads to greatly simplified production and integration of components.
Computer-controlled manufacturing methods greatly increase speed, precision, and versatility of factory
operations. They reduce time to reconfigure machines between operation modes and produce higher
quality parts and more uniform components. This often leads to major cost savings.
Acquiring a production knowledge base
Systems engineers must acquire a basic knowledge concerning production processes to be capable of
guiding the engineering of a new system. She must focus on advanced technology and new production
processes, as well as risk areas as they may be affected by production.
18.7 Problems
Ry EXERCISE | 18.7.1 ®
(a) Because complex systems contain a large number of subsystems, components, and parts, it is
usually necessary to obtain a significant number of them from outside subcontractors and
vendors. In many cases, it is possible to make these items either in-house or procure them
elsewhere. Both approaches have advantages and disadvantages. Discuss the main criteria that
are involved in deciding which approach is best in a given case.
Ry EXERCISE = 18.7.2 ®
(a) One of the requirements of a good systems engineer who is engaged in developing systems that
have significant components that are manufactured is that he or she be knowledgeable about
factory production and acceptance test processes. Give two examples that illustrate the
importance of this knowledge in achieving on-time delivery of the final product.
RK, EXercisE | 18.7.3 ®
(a) Configuration management is particularly important during the transition from system
development to production. Identify four specific areas where close attention to configuration
management is crucial during this phase transition and explain why.
https:/learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/18/print 24/26


===== C18 page 25 =====
11/19/26, 1:36 PM zyBooks
RK, EXERCISE | 187.4 ®
(a) Discuss how the planning, design, implementation, and operation of a production system is a
task of comparable complexity to that required to develop the actual system itself.
X, Exercise | 18.7.5 ®
(a) Describe the process referred to as "concurrent engineering” its objectives, use of
interdisciplinary integrated product teams (IPTs), and its place in the system life cycle. Describe
the role of systems engineers on the teams. Describe what problems you would expect to be
encountered in assembling an IPT and making its effort productive, and how they might be
handled.
XK EXERCISE | 187.6 ®
(a) Discuss four typical problems that make the transition from development to production difficult,
and the approaches to minimizing them.
RK, Exercise | 18.7.7 ®
(a) Production is typically the responsibility of a division of a company independent of the
development organization. It has been stated that the transition to production and the production
process itself requires systems engineering expertise in certain critical areas. List some
instances where systems engineering expertise in the production organization is required in the
production of medical devices (e.g. implantable pacemakers).
RK, EXERCISE | 18.7.8 ®
(a) Discuss the principal areas in which computer-aided manufacturing (CAM) has revolutionized the
manufacture of automobiles
18.8 References
https:/learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/18/print 25/26


===== C18 page 26 =====
11/19/26, 1:36 PM zyBooks
Borhanuddin, B. and Igbal, A. (2016). Nokia: an historical case study. Electronic Journal of Computer
Science and Information Technology: eJCIST 6 (1): 1-13.
Kotha, S. and Srikanth, K. (2013). Managing a global partnership model: lessons from the Boeing 787
‘Dreamliner’ program. Global Strategy Journal 3 (1): 41-66.
Liker, J.K. and Morgan, J. (2011). Lean product development as a system: a case study of body and
stamping development at Ford. Engineering Management Journal 23 (1): 16-28.
Nepal, B., Natarajarathinam, M. , and Balla, K. (2011). Improving manufacturing process for biomedical
products: a case study. Journal of Manufacturing Technology Management 22 (4): 527-540.
Whyte, J. (2018). Systems engineering and the project delivery process in the design and construction of
built infrastructure. Sematic Scholar, Draft.
Further reading
Blanchard, B. and Fabrycky, W. (2013). System Engineering and Analysis, 5e. Prentice Hall.
Defense Acquisition University (2001). Systems Engineering Fundamentals. Department of Defense,
Chapter 7. http://acgnotes.com/wp-content/uploads/2017/07/DAU-Systems-Engineering-
Fundamentals.pdf (accessed 3 February 2020).
Dieter, G.E. and Schmidt, L.C. (2012). Engineering Design, Se. McGraw-Hill.
Shortell, T.M. (ed.) (2015). INCOSE Systems Engineering Handbook: A Guide for System Life Cycle Processes
and Activities, 4e. Wiley.
https:/learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/18/print 26/26

```
