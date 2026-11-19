---
type: raw
source: raw/docs/C4.pdf
created: 2026-11-19
method: OCR (pdfjs-dist 4.10.38 render at 2x + tesseract.js 5.1.1 eng)
---
# C4 — SYE 6490 zyBooks chapter 4 (OCR text)

> Machine OCR of the image-only PDF [[C4.pdf]]. Raw source: do not edit. Figures and quiz selections may be garbled.

```text


===== C4 page 1 =====
11/19/26, 1:31 PM zyBooks
4.1 Managing system development
As noted in the first chapter, systems engineering is an integral part of the management of a system
development project. The part that systems engineering plays in the project management function is
pictured in the Venn diagram of Figure 4.1.1. The ovals in the diagram represent the domain of project
management, and those of its principal constituents: systems engineering and project planning and
control It is seen that both constituents are wholly contained within the project management domain, with
technical guidance being the province of systems engineering, while program, financial, and contract
guidance are the province of project planning and control. The allocation of resources and definition of
tasks are necessarily shared functions.
To better understand the many different functions of systems engineering, this chapter describes some of
the main features of the project management framework, such as the work breakdown structure (WBS),
project organization, and the systems engineering management plan (SEMP). It also discusses the subject
of risk management, the organization of systems engineering effort, and the capability maturity model
integrated as it applies to systems engineering.
Figure 4.1.1: Systems engineering as a part of project management.
Project management
Systems Project
engineering planning and
control
Systems architecture Task definitions Project planning
Concept design Task allocation Work breakdown
Functional allocation Program reviews Costs and schedules
Technical coordination Risk management Resource allocation
Technical disciplines Risk assessment Manpower
Subcontractors Risk mitigation Facilities
Systems integration Curszamer: Financial & contract
Interface management interaction management
Verification and validation lanegament Program commitment
chica Subcontracts
—
EE
The engineering of a complex system requires the performance of a multitude of interrelated tasks by
dozens or hundreds of people, management leaders, and a number of contractors or other organizational
entities. These tasks include not only the entire development process but also usually everything needed
to support system operation, such as maintenance, documentation, training, and so on, which must be
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/4/print 118


===== C4 page 2 =====
11/19/26, 1:31 PM zyBooks

provided for. Test equipment, facilities, and transportation have to be developed and acquired. The tasks

involved in project management and systems engineering, including planning, scheduling, costing, and

configuration control need to be explicitly dealt with. The management complexity is addressed with
defined roles for the management team leaders.

The program manager (PM) is responsible for the overall scope of an initiative from beginning to end,

overseeing multiple projects that lead to ultimate objectives that benefit the organization. The PM

develops and implements the strategy for the program team, optimizing the work across projects and
managing the budgets, and reporting the program performance to the client and senior organization
management. The long-term organization goals guide evaluation and directions of the program. In short,
this person is responsible for planning, governance, and overseeing the successful delivery of the
program's output/product.

The project manager is in charge of a specific project in an organization, planning, budgeting, and

monitoring the daily activities of the project. The role includes identifying needed resources, hiring

appropriate staff, setting milestones, identifying new technologies, and mediating conflicts. The project
manager is the bridge between the PM, upper management, and the teams tasked with the actual
execution of the project.

The systems engineer (SE) is responsible for maintaining a view of the whole system product, developing

and integrating all components, and evaluating performance against all contract specifications. The SE

assists in the development of strategy and planning, conducts the technical and engineering development
of the systems, integrates and tests all components and final system, and ensures the operation and
delivery of the product.

The sections in this chapter are intended to apply to the management of all systems engineering activities

for all types of complex systems. However, in the management of software-intensive systems, in which

essentially all of the functionality is performed by software, there are a number of special characteristics

that need to be considered. These are noted, in particular, in the Section 14.9.

PARTICIPATION .

PTR 4.1.1: Systems engineer vs. project manager. []
Which of the following activities is the J
responsibility of both the systems engineer
and the project manager?

O Interface management
© Subcontract management
O Risk management

Proposal development and statement of work

Systems development often starts with someone who has a need, a customer, who requests support

often in the form of a request for proposal (RFP) when in a competitive environment. Following a

https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/4/print 2/18,


===== C4 page 3 =====
11/19/26, 1:31 PM zyBooks
corporate decision to respond to the RFP, a PM or a professional proposal team is assigned to generate
the proposal. While a SE may not be officially assigned to the team, it is essential that the technical
concepts and implied design and interfaces are feasible. Hence, even in the early phases of a project, the
integration of systems engineering with project management is evident
A critical element of the proposal is the statement of work (SOW). This is a narrative description of the
work that is needed to develop the system to meet the customer needs. The SE concerns will focus on the
product to be developed; ensuring the scope of work in the SOW includes all the products and services
needed to complete the effort. Specifically, the SE focuses on being responsive to the customer needs,
ensures the SOW is based on a credible concept of operations, reviews the implied design for the use of
legacy components and their availability, examines to see if the proposed system integrates commercial
off the shelf (COTS), and to determine the technology readiness levels for the important subsystems
envisioned in the preliminary system design. This early planning sets the stage for the work the technical
contributors will have "to live with" throughout the life of the project.
PARTICIPATION . . .
| eT 4.1.2: When to bring in systems engineering. []
When should systems engineering expertise UJ
be a part of the program team?
oO Proposal development to respond
to a request for proposal (RFP)
o Developing the project
characteristics
o Developing the initial concept's
technology readiness levels
O Allof the above
4.2 Work breakdown structure
The successful management of the system development effort requires special techniques to ensure that
all essential tasks are properly defined, assigned, scheduled, and controlled. One of the most important
techniques is the systematic organization of project tasks into a form called the WBS, or less commonly
the project or system breakdown structure. It defines all of the tasks it terms of goods and services to be
accomplished during the project in terms of a hierarchical structure. Its formulation begins early in the
concept definition phase to serve as a point of reference for concept trade-off studies. It is then more fully
articulated in the latter stages to serve as a basis for system life cycle costing. The WBS is often a
contractual requirement in competitive system developments.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/4/print 3/18


===== C4 page 4 =====
11/19/26, 1:31 PM zyBooks
The WBS typically defines the whole system to be developed, produced, tested, deployed, and supported,
including hardware, software, services, and data. It defines a skeleton or framework on which the project is
to be implemented.
Elements of a typical WBS
The WBS format is generally tailored to the specific project in hand, but always follows a hierarchical tree
structure designed to ensure a specific place for every significant portion of work under the project. For
purposes of illustration, the following paragraphs describe the main elements of a typical defense system
WBS
With the system project at level 1 in the hierarchy (some WBS structures begin at level 0), the level 2
categories may be broken down as follows:
1.1 System product
1.2 System support
1.3 System testing
1.4 Project management
1.5 Systems engineering
Note that these categories are not parallel in content or scope, but collectively they are designed to
encompass all the work under the system project.
1.1 System product is the total effort required to develop, produce, and integrate the system itself,
together with any auxiliary equipment required for its operation. Figure 4.2.1 shows an example of the
WBS breakdown of the system product. The level 3 entries are seen to be the several subsystems, as well
as the equipment required for their integration (assembly equipment), and other auxiliary equipment used
by more than one subsystem. The figure also shows an example of the level 4 and 5 breakdown of one of
the subsystems into its constituent components, which represent definable products of development,
engineering, and production effort. It is preferred that integration and test of hardware and software
component is done separately for each subsystem, and then the tested subsystems are integrated in the
final system for testing (1.3 below). Finally, for cost allocation and control purposes, each component is
further broken down at level 5 into work packages that define the several steps of the component's design,
development, and test. From this level and below the WBS, elements are often expressed with action
words, e.g. purchase, design, integrate, test.
1.2 System support (or integrated logistic support) provides equipment, facilities, and services necessary
for the development and operation of the system product. These items can be categorized (level 3
categories) under six headings:
1.2.1 Supply support
1.2.2 Test equipment
1.2.3 Transport and handling
1.2.4 Documentation
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/4/print 4/18


===== C4 page 5 =====
11/19/26, 1:31 PM zyBooks

1.2.5 Facilities

1.2.6 Personnel and training

Each of the system support categories applies to both the development process and system operation,
which may involve quite different activities.

1.3 System testing begins after design of the individual components has been validated via component
tests. A very significant fraction of the total test effort is usually allocated to system-level testing, which
involves four categories of tests as follows:

1.3.1 Integration testing - this category supports the stepwise integration of components and subsystems
to achieve a total system.

1.3.2 System testing - this category provides for overall system tests and the evaluation of test results.
1.3.3 Acceptance testing - this category provides for factory and installation tests of delivered systems.
1.3.4 Operational testing and evaluation - this category tests the effectiveness of the entire system in a
realistic operational environment.

Individual tests to be performed at each level are prescribed in a series of separate test plans and
procedures. However, an overall description of test objectives and content and a listing of the individual
tests to be performed should also be set forth in an integrated test planning and management document,
the “test and evaluation management plan” or TEMP in defense acquisition terminology. Other chapters
are devoted to the subject of system integration and evaluation.

1.4 Project management tasks include all activities associated with project planning and control,
including the management of the WBS, costing, scheduling, performance measurement, project reviews
and reports, and associated activities.

1.5 Systems engineering tasks include the activities of the systems engineering staff in guiding the
engineering of the system through all its conceptual and engineering phases. This specifically includes
activities such as requirements analysis, trade-off studies (analysis of alternatives), technical reviews, test
requirements and evaluations, system design requirements, configuration management, and so on, which
are identified in the SEMP. Another important activity is the integration of specialty engineering into the
early phases of the engineering effort, in other words, concurrent engineering.

Figure 4.2.1: System product WBS partial breakdown structure.

https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/4/print 5/18,


===== C4 page 6 =====
11/19/26, 1:31 PM zyBooks
Level 1 Level 2 Level 3 Level 4 Level 5
1. System product
1.1 System product
1.1.1 Subsystem A
1.1.1.1 Component A,
1.1.1.1.1 Functional design
| 1.1.1.1.2 Engineering design
| 1.1.1.1.3 Fabrication
[ 1.1.1.1.4 Unit test
1.1.1.1.5 Documentation
1.1.1.2 Component A,
1.1.1.2.1 Functional design
... (etc)
1.1.1 Subsystem B
1.1.2.1 Component B,
1.1.2.1.1 Functional design
... (etc.)
1.1.3 Subsystem C
1.1.4 Assembly equipment
1.1.5 Auxiliary equipment
PARTICIPATION .

ACTIVITY 4.2.1: WBS categories. []
For which WBS category would the SE NOT OJ
be the lead developer?

© System product

O System support

O System testing

O Project management
O Systems engineering

Cost control and estimating

The WBS is the heart of the project cost control and estimating system. Its organization is arranged so

that the lowest indenture work packages correspond to cost allocation items. Thus, at the beginning of the

project, the target cost is distributed among the identified work packages, and is partitioned downward as
lower-level packages are defined.

Keeping track of all actual costs is essential along with the actual time required to develop a system

component. Project cost control is then exercised by comparing actual reported costs against estimated

costs, identifying and focusing attention on those work packages that deviate seriously from initial
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/4/print 6/18,


===== C4 page 7 =====
11/19/26, 1:31 PM zyBooks
estimates. If any new work is required to be carried out, estimations are needed for this and see if it can be
accommodated with the final amount in the budget. Time management is key to cost control especially if
project deadlines are missed since the longer the project is dragged on, the higher the costs incurred,
which effectively means that the budget will be exceeded. Another technique to cost control is to identify
the value of the work that has been carried out as the project progresses, an approach commonly known
as earned value.
Early in the budget planning process, the PM should conduct an affordability assessment to dernonstrate
that the projected funding and manpower requirements are realistic and achievable. This activity would
examine all fiscal demands from acquisition, development, testing, sustainment, and management -
comparing the projected costs with the total budget. This is best conducted on a yearly basis noting the
funding availability, inflation, and development risks. Key participants at all levels should be engaged to
ensure the best expertise and prior experience is included
Another key component for adequate cost estimating is the conduct of a life cycle cost analysis. The
approach is to determine and compare among alternatives in each development phase to acquire,
develop, operate, and maintain all system element for the most cost-effective options. Note that least
costly current element may not be a sound decision over the life of the system due to sustainment and
replacement costs. Hence, the life cycle cost analysis is best conducted in the early planning and
conceptual design phase of a project.
The collection of project costs down to the component level and their distribution among the principal
phases of project development, engineering, and fabrication is essential also for contributing to a
database, which is used by the organization for estimating the costs of future projects. For new
components, cost estimates must be developed by adapting the previously experienced costs of items
directly comparable to those in the projected system, at the lowest level of aggregation for which costs
figures are available. At higher levels, departures from one system to the next become too large to reliably
use data derived from previous experience without major correction
It should not be expected that the lowest indenture level would be uniform throughout the various
subsystems and their components. For example, if a subsystem is being obtained on a fixed price
subcontract, it may well be appropriate to terminate the lowest indenture in the WBS at that subsystem. In
general, program control, including costing, is exercised at the level at which detailed specifications,
interface definitions, and work assignments are available, representing in effect a contract between the
project and the organization charged with the responsibility for developing, engineering, or fabricating
given elements of the system.
Critical path method
Network scheduling techniques are often used in project management to aid in planning and control of the
project. Networks are composed of events and activities needed to carry out the project. Events are
equivalent to a milestone indicating when an activity starts and finishes. Activities represent the element
of work or task, usually derived from the WBS that needs to be accomplished. Critical path analysis is an
essential project management tool that traces each major element of the system back through the
engineering of its constituent parts. Estimates are made of not only the size but also the duration of effort
required for each step. The particular path that is estimated to require the longest time to complete its
https://leam. zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/4/print 718


===== C4 page 8 =====
11/19/26, 1:31 PM zyBooks
constituent activities is called the "critical path." The differences between this time and the times required
for other paths are called "slack" for those paths. The resulting critical path network is a direct application
of the WBS. The SE uses the CPM to understand the dependences of task activities, help prioritize the
work of the technical teams, and to communicate graphically the work of the entire program.
| Pe erATION 4.2.2: Systems engineering inputs. []
How can the SE assist the project manager UJ
in developing cost controls and estimates
and helping with schedule management?
Provide operations support
© information for the life cycle cost
analysis
o Provide the milestones for project
completions
o Provide staffing costs for the
budget analysis
4.3 Systems engineering management plan
In the development of a complex system, it is essential that the customer and all of the key participants in
the system development process not only know the key systems requirements and their own
responsibilities but also know how they interface with one another. Just as special documentation is
required to control system interfaces, so the interfacing of responsibilities and authority within the project
must also be defined and controlled. This is usually accomplished through the preparation and
dissemination of a systems engineering plan (SEP) for government contracts or a SEMP. The primary
responsibility of creating such a plan for guiding the engineering effort is that of the systems engineering
component of project management
The SEP is typically associated with product development for the US government. The USD (ST&L) has
stated: "All programs responding to a capabilities or requirements document, regardless of acquisition
category, shall employ a robust systems engineering (SE) approach that balances total system
performance and total ownership costs within the family-of-systems, system-of-systems context
Programs shall develop a Systems Engineering Plan (SEP) for Milestone Decision Authority (MDA)
approval in conjunction with each Milestone review, and integrated with the Acquisition Strategy. This plan
shall describe the program's overall technical approach, including processes, resources, metrics, and
applicable performance incentives. It shall also detail the timing, conduct, and success criteria of technical
reviews."
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/4/print 8/18,


===== C4 page 9 =====
11/19/26, 1:31 PM zyBooks

The SEP would be updated as plans are modified, development progress is made, known risks are

mitigated or significantly change, new risks are identified, and technologies are adopted. The SEP defines

government (customer) technical planning expectations from their perspective. It provides contractor
guidance for systems engineering as applied to the acquisition program. The SEP communicates
technical management approach to program team, stakeholders, and contractor teams and is required for
milestone approval.

SEP or SEMP?

A SEMP should be developed in the prime performing organization by the senior SE for all new program

development. For government contracts, a SEP is acceptable only if it addresses the overall program's

systems engineering technical approach across the government, prime, and subcontractor domains

Typically, a SEMP may not flow down the systems engineering process and requirements to all program

subcontractors and vendors.

Other possible SEP/SEMP differences include: government stakeholder versus contractor perspective,

problem/requirement space versus solution space, program requirements versus technical system,

requirements, technical strategy review focus versus what and how systems are reviewed, and planning
integrated between government and contractor versus total integration of engineering between all
contributing parties.

PARTICIPATION .

PARTICI 431: The SEMP []
As the lead systems engineer for the system 0d
development organization, you are
responsible for developing the .

© systems engineering plan (SEP)
0 systems engineering
management plan (SEMP)

The importance of having formalized plans for managing the engineering effort is by requiring the

contractor to prepare a SEMP as part of the concept definition effort. The most important function of the

SEMP is to ensure that all of the many active participants (subsystem managers, component design

engineers, test engineers, systems analysts, specialty engineers, subcontractors, etc.) know their

responsibilities to one another. This is an exact analogue of the component interface function of systems
engineering defining the interactions among all parts of the system so that they fit together and operate
smoothly. It also serves as a reference for the procedures that are to be followed in carrying out the
numerous systems engineering tasks. The place of the SEMP in the program management planning is

shown in Figure 4.3.1.

Figure 4.3.1: Place of SEMP in program management plans.

https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/4/print 9/18


===== C4 page 10 =====
11/19/26, 1:31 PM zyBooks
Program management plan (PMP)
Program technical requirements, | Program management requirements
Systems SR SR
engineering Related
Spegifications management plan management plans
" (SEMP)
Configuration management
B Test and evaluation
c Individual Manufacturing management
l
D prograiplans Total quality
E Functional design
Reliability
Maintainability
Producibility
Safety
Logistics
The SEMP is intended to be a living document, starting as an outline, and being elaborated and otherwise
updated as the system development process goes on. Having a formal SEMP also provides a control
instrument for comparing the planned tasks with those accomplished.
Elements of a typical SEMP
The SEMP contains a detailed statement of how the systems engineering functions are to be carried out in
the course of system development. It can be considered to consist of three types of activity:
1. Development program planning and control describes the systems engineering tasks that must be
implemented in managing the development program, including:
o Statements of work
o Organization
o Scheduling
o Program, design, and test readiness reviews
o Technical performance measurement
o Risk management
2. Systems engineering process describes the systems engineering process as it applies to the
development of the system, including:
o Operational requirements
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/4/print 10/18


===== C4 page 11 =====
11/19/26, 1:31 PM zyBooks
o Functional analysis
o System analysis and trade-off strategy
o System test and evaluation strategy
3. Engineering specialty integration describes how the areas of specialty engineering are to be
integrated into the primary system design and development, including:
o Reliability, maintainability, and availability (RMA) engineering
o Producibility engineering
o Safety engineering
o Human factors engineering
A typical SEMP outline is tailored to the development system but could include:
+ Introduction
o Scope, Purpose, Overview, Applicable Documents
* Program Planning and Control
o Organizational Structure
o Responsibilities, Procedures, Authorities
o Work breakdown structure, Milestones, Schedules
o Program Events
o Program, Technical, Test Readiness Reviews
o Technical and Schedule Performance Metrics
o Engineering Program Integration, Interface Plans
+ Systems Engineering Process
o Mission, System Overview Graphic
o Requirements and Functional Analysis
o Trade Studies (Analysis of Alternatives)
o Technical Interface Analysis/Planning
o Specification Tree/Specifications
o Modeling and Simulation
o Test Planning
o Logistic Support Analysis
o Systems Engineering Tools
« Engineering Integration
o Integration Design/Plans
o Specialty Engineering
o Compatibility/Interference Analysis
o Producibility Studies
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/4/print 11/18


===== C4 page 12 =====
11/19/26, 1:31 PM zyBooks
PARTICIPATION .

PACE 43.2: SEMP elements. []
Which of the following is typically found in OJ
the SEMP?

O SE team members
o Producibility engineering
integration description
QO Enterprise economic analysis
4.4 Organization of systems engineering

Despite decades of study, there are many opinions, but no general agreement, on which organizational

form is most effective for a given type of enterprise. For this reason, the organizations participating in a

system development project are likely to employ a variety of different organizational styles. Each individual

style has evolved as a result of history, experience, and the personal preferences of upper management.

Accordingly, despite its central importance to the success of a given system development project, the

systems engineering function will usually need to adapt to preexisting organizational structures.

Virtually, all system development projects are managed by a single industrial company. Hence, it is the

organizational form of this company that drives the organization of systems engineering. In most cases,

this company will develop some subsystems in house, and contract for other subsystems with
subcontractors. We will refer to the first company as the prime contractor or system contractor, and to the
collection of participating contractors as the "contractor team." This means that the systems engineering
activity must span not only a number of different disciplines but also several independent companies.

The organizational structure of the prime contractor is usually some form of a "matrix" organization. In a

matrix organization, most of the engineering staff is organized in discipline- or technology-oriented

groups. Major projects are managed by project management teams reporting to a "vice president for
project management" or equivalent. At times, these teams are called integrated product teams (IPTs).

Technical staff is assigned to individual projects as required, but employees retain affiliation with their

engineering groups.

The main variations in matrix-type organizations relate to whether the bulk of the technical staff assigned

to a project is physically relocated to an area dedicated to the project, and remain as full-time participants

throughout much of the development, or whether they remain in their home group areas. A related
difference is the degree to which authority for the direction of the technical work assignments is retained
by their home group supervisors.

As stated earlier, the organization of the systems engineering function is necessarily dependent on the

system contractor's organizational structure. There should be some common practices, however.

Referring to Figure 4.1.1, a major system project should have a single focus of responsibility for the

https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/4/print 12/18


===== C4 page 13 =====
11/19/26, 1:31 PM zyBooks

systems engineering function (a project SE), apart from the project planning and control function. As an
integral part of project management, an appropriate title might be "associate (or deputy) project manager
for systems engineering” or more simply "systems engineering manager.” Since the systems engineering
function is that of guidance, authority is exercised by establishing goals (requirements and specifications),
formulating task assignments, conducting evaluations (design reviews, analysis, and test), and controlling
the configuration.

Effective technical communications are difficult to maintain in any organization for a variety of reasons,
many of them inherent in human behavior. They are, nevertheless, absolutely vital to the ultimate success
of the development project. Perhaps the single most important task of the project SE is to establish and
maintain effective communication among the many individuals and groups, inside and outside the
company, whose work needs to interact with others. This is a human interface function corresponding to
the system physical interface functions that make the system elements fit together and operate as one.
Since the SE usually works in parallel with rather than through established lines of authority, he or she
must exercise extraordinary leadership to bring together those individuals who need to interact.

There are several different means of communication, all of which need to be exercised as appropriate:

1. All key participants need to know what they are expected to do, when, and why: The "What" is
expressed in task assignments and WBS; the "When" is contained in schedules, milestones, and
critical path networks; and the "Why" should be answered in the requirements and specifications. A
clear and complete statement of the "Why" is essential to ensure that the designers, analysts, and
testers understand the objectives and constraints of the task assignments.

2. Participants must be aware of how their portions of the system interact with other key elements, and
the nature of their mutual interdependence. Such interactions, and particularly their underlying
causes, can never be sufficiently covered in specification documents. This awareness can only be
provided by periodic personal communication among the responsible participants and the
documentation of any resulting agreements, interface definitions, and so on, however small or
tentative. Systems engineering must provide the glue that binds these items of system design
through the formation of interface working groups and the development of interface control
documents, and such less formal communications as may be needed in special cases.

3. Subcontractors and other key participants at remote sites must be integrated into the project
communication framework. At the management level, this is the task of the system project manager,
but at the engineering level, it is the responsibility of the project systems engineering staff. It is
essential that the same two coordinating functions described above be provided for the entire
contractor team. For this purpose, conventional formal contractual mechanisms never suffice and
sometimes hinder. Accordingly, special efforts should be made to integrate the team members
effectively into the total system development effort. This needs to be carried out at two levels: (i)
periodic program management reviews attended by top-level representatives of the contractor team
and (ii) frequent technical coordination meetings concerned with specific ongoing aspects of the
program.

4. The principal leaders of the system design effort must have a regular and frequent means of
communication with one another to keep the program closely coordinated and to react quickly to
problems. This is discussed in the following paragraphs.

1 J
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/4/print 13/18


===== C4 page 14 =====
11/19/26, 1:31 PM zyBooks
PARTICIPATION . i i i i i
pre 4.4.1: Systems engineering technical communication. lJ
Of the communication tools below, which OJ
one is NOT feasible for an SE to use when
communicating with the diverse design
teams in a large project?
O TheWBS
O Interface working groups
O Technical coordination meetings
© Colocation of team members
Systems analysis staff
An essential part of any systems engineering organization is a highly competent and experienced
analytical staff. Such a staff need not be a single entity, nor does it need to be organizationally colocated
with the project staff itself, but it must be part of the systems engineering organization, at least during the
conceptual and early engineering phases of the project. The systems analysis staff must have a deep
understanding of the system environment, with respect to both its operational and physical
characteristics. In both instances, it must be able to model the system environment, by use of
mathematical and computer models, to provide a basis for analyzing the effectiveness of system models.
In the concept exploration phase, the systems analysis staff is the source of much of the quantitative data
involved in defining the system performance required to meet its operational requirements. In the concept
definition phase, the analysis staff is responsible for constructing the system simulations used in the
trade-off studies and the selection of the best system concept. Throughout the engineering development
stage of the program, the analysis staff is involved in numerous component trade-off studies. It conducts
test analyses to derive quantitative measures of the performance of system prototypes and contributes to
defining the quantitative aspects of system design specifications.
While the systems analysis staff must be skilled in mathematical modeling, software design, and other
specialized techniques, its members are also required to have a system perspective and a thorough
knowledge of the operational requirements of the system under development.
System design team
The exercise of leadership and coordination in any large program requires one or more teams of key
individuals working closely together, maintaining a general consensus on the conduct of the engineering
program. A system design team for a complex system development project may have the following
membership:
* SE
* Lead subsystem engineers
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/4/print 14/18


===== C4 page 15 =====
11/19/26, 1:31 PM zyBooks
+ Software SEs
* Support engineers
* Testengineers
« Customer representative
* Specialty and concurrent engineers
The customer representative is an advocate for the system requirements. The advantage of the team
approach is that it generally increases the esprit de corps and motivation of the participants, and broadens
their understanding of the status and problems of other related aspects of the system development. This
develops a sense of ownership of the team members in the overall system, rather than the limitation of
responsibility that is the rule in many organizations. It makes response to unexpected problems and other
program changes more effective.
In a particular application, the leadership of the system development needs to be tailored to the prime
contractor's organization and to the customer's level of involvement in the process. The most important
common denominators are:
1. Quality of leadership of the team leader
2. Representation of those with key responsibilities
3. Participation of key technical contributors
Without energetic leadership, the members of the system design team will flounder or go their separate
ways. If for some reason the person designated as the project SE does not have the required personal
leadership qualities, either the project engineer or a deputy SE should assume the team leadership role.
The presence of the leaders of the major portion of the development effort is necessary to bring them into
the design decision process, as well as to have them available to use their resources to resolve problems.
There are usually several senior SEs whose experience and knowledge are of great value to the project.
Their presence adds a necessary ingredient of wisdom to the design process
Involvement of the customer in the design process is essential, but in many cases may be an inhibiting
influence on free discussion in team meetings. Frequent but more formal meetings with the customer
may be preferred to team membership.
rp TION 4.4.2: The systems engineering staff. []
Which of the following are appropriate OJ
members of the systems engineering team
or staff?
o Senior management of the
development organization
O Software engineers
O Potential system users
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/4/print 15/18


===== C4 page 16 =====
11/19/26, 1:31 PM zyBooks
4.5 Summary
Managing system development and risks
Systems engineering is a part of project management that provides technical guidelines, system
integration, and technical coordination. The PM, project manager, and SE all play key roles in the planning,
budgeting, and execution of the system.
Work breakdown structure
The SE's role also involves contributing to resource allocation, task definition, and customer interaction;
with the initial focus on the development of the WBS, a hierarchical task organization that subdivides total
effort into successively smaller work elements. This provides the basis for scheduling, costing, and
monitoring, and enables cost control and estimating.
One key tool used for program scheduling is the critical path method (CPM). CPM is based on WBS work
elements and creates a network of sequential activities. Analyzing this network enables the SE and PM to
identify paths that take the longest to complete.
Systems engineering plan and systems engineering management plan
The SEP often associated with US government contracts, addresses the program's requirements, overall
technical approach, and metrics for the program. SEMP plans implementation of all systems engineering
tasks. In the process, it defines roles and responsibilities of all participants.
Organization of systems engineering
The systems engineering organization spans disciplines and participating organizations but also adapts to
the company organizational structure. Therefore, systems engineering must communicate effectively
"what, when, and why" to the proper stakeholders, and provides technical reviews for all participants. In
large programs, systems engineering is supported by a system analysis staff.
Large programs will require formal system design teams, which integrate major subsystems and
subcontractors, and the products of software systems engineering. These teams contain members from
support engineering and the test organization, and typically contain specialty (concurrent engineering)
members as appropriate. They may also include user representation when appropriate. A key role for
systems engineering involvement in these design teams is to keep their focus on the success of the entire
enterprise.
4.6 Problems
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/4/print 16/18


===== C4 page 17 =====
11/19/26, 1:31 PM zyBooks
RK, EXERCISE | 4.6.1 ®
(a) Developing a detailed WBS for a system development project is a basic function of project
management. What part should be played by systems engineering in the definition of the WBS in
addition to detailing the section named "systems engineering"?
Ry EXERCISE | 4.6.2 ®
(a) The preparation of a formal SEMP is usually a required portion of a contractor's proposal for a
competitive system development program. Since at this time the system design is still ina
conceptual state, explain where you would get the information to address the elements of a
typical SEMP as listed in this chapter.
Ry EXERCISE | 4.6.3 ®
(a) Research the building of the tunnel under the English Channel in the late twentieth century. (i)
What risks were present with this project? (ii) What successful activities were undertaken to
mitigate these risks that led to the tunnel's completion?
RK, EXERCISE | 4.6.4 ®
(a) Describe the general type of the organizational structure in which you work. Discuss instances
where this structure has been beneficial, and those where it has not been so beneficial to
programs you have been involved in or have some knowledge of.
Ry EXERCISE = 4.6.5 ®
(a) Discuss the advantages of using the system design team approach for a large development
project. List and discuss six requirements that are needed to make this approach successful.
4.7 Further reading
4 »
Blanchard, B. (2004). System Engineering Management, 3e. Wiley.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/4/print 17118


===== C4 page 18 =====
11/19/26, 1:31 PM zyBooks
Blanchard, B. and Fabrycky, W. (2013). System Engineering and Analysis, 5e. Prentice Hall.
Chase, W.P. (1974). Management of Systems Engineering. Wiley, Chapters 2 and 8.
Eisner, H. (2008). Essentials of Project and Systems Engineering Management, 3e. Wiley.
Hall, A.D. (1962). A Methodology for Systems Engineering. Van Nostrand, Chapter 4.
Kendrick, T. (2003). Identifying and Managing Project Risk: Essential Tools for Failure-Proofing Your Project.
American Management Association.
Pressman, R.S. (2014). Software Engineering, A Practitioner's Approach, 8e. McGraw Hill.
Rechtin, E. (1991). Systems Architecting: Creating and Building Complex Systems. Prentice Hall, Chapter 14.
Sage, AP. (1992). Systems Engineering. McGraw Hill, Chapter 3.
Sage, A.P. and Armstrong, J.E. Jr. (2000). Introduction to Systems Engineering. Wiley, Chapter 6.
Shortell, T.M. (ed.) (2015). INCOSE Systems Engineering Handbook: A Guide for System Life Cycle Processes
and Activities, 4e. Wiley.
Smith, P. and Merritt, G. (2002). Proactive Risk Management: Controlling Uncertainty in Product
Development. Productivity Press.
Stevens, R., Brook, P., Jackson, K., and Arnold, S. (1998). Systems Engineering, Coping with Complexity.
Prentice Hall, Chapter 6.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/4/print 18/18

```
