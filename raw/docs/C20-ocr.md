---
type: raw
source: raw/docs/C20.pdf
created: 2026-11-19
method: OCR (pdfjs-dist 4.10.38 render at 2x + tesseract.js 5.1.1 eng)
---
# C20 — SYE 6490 zyBooks chapter 20 (OCR text)

> Machine OCR of the image-only PDF [[C20.pdf]]. Raw source: do not edit. Figures and quiz selections may be garbled.

```text


===== C20 page 1 =====
11/19/26, 1:37 PM zyBooks
20.1 System of systems engineering
System of systems (SoS) engineering (SoSE) is a specialty of systems engineering that focuses on
combining multiple systems together in order to accomplish an objective that a single system cannot
achieve. There are some distinct differences between traditional systems engineering (TSE) and SoSE, and
much of them stem from the level of control and insight into the individual system components that
comprise the SoS. As SoS are composed from a larger scale, there will be cooperation between multiple
systems, management, funding, and operations as the SoS is being developed, integrated, tested, and
ultimately fielded.
As the operational environment (to include threats, competitors, physical environment, policies,
procedures, and/or communities of interest) continually change, existing systems may not be able to keep
pace with these changes, and either fall behind on their mission accomplishment, or worse, to fail their
mission and become irrelevant. As it is prohibitively expensive to develop a new system tailored to the
changes in the environment, we may opt to look at combining capabilities from differing systems that can
provide a complementary capability when joined together. However, the organization that is controlling the
other systems may not have the same common objectives as our system, so they would need to be
convinced that collaboration would serve in both parties’ interests.
Defense systems come to mind when discussing SoS, as there are unique capabilities within each service
(e.g. Army, Navy, Air Force) and their individual domains (e.g. aviation, surface, land, subsurface) that
systems were developed for specific missions. However, since the military forces are operating under one
nation, some of these systems may be operating in close proximity to each other and would thus be
available for collaborating together. Thus, the commanders can gain the benefit of multiple systems
without having to develop separate systems, but rather develop a common interface and procedures in
order to reap these benefits.
PARTICIPATION | 50.1.1: SoS Formulation. []
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/20/print 118


===== C20 page 2 =====
11/19/26, 1:37 PM zyBooks
Which of the following is a reason that some OJ
systems of systems form?
Combining systems within a SoS
o environment can provide
synergistic capabilities that no
single system could.
Combining systems into a SoS
o environment would simplify the
operations support and
maintenance concepts.
Incorporating a system into a
o system of systems often
eliminates flaws in the individual
system's capabilities.
20.2 Differences between SoS and TSE
There are several differences between TSE and SoS, many of which are related to the systems engineering
method, where the TSE focuses on a single system and single managing organization and the SoS have
multiple systems and organizations
System vs. SoS scope
A single system has a well-defined scope to encompass the individual system as well as the defined
customers, stakeholders, threats, and other systems/organizations that the system may need to interact
with. The scope will likely not change rapidly, unless there is a change in the threats, users, or mission.
The SoS scope will be variable, continually adding, modifying, or removing different constituent systems
within the scope. As each of the individual systems matures in their individual life cycles, this may alter the
SoS behavior and capability. Threats that mature may affect different parts of the SoS, where some
systems may be more vulnerable to the emerging threats and some systems may be more insulated and
able to withstand advanced threat conditions.
System vs. SoS requirements
A single system will have well-defined formal requirements in order to accomplish its objectives that are
clearly developed in accordance with the systems engineering life cycle processes. These requirements
have been developed with the assistance of users, stakeholders, other designers, and testers in order to
satisfy the stated objectives and operate in a stated environment against stated adversaries. Of course,
there will be some margin built in for these requirements to handle growth in threat capability, or projected
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/20/print 2/18,


===== C20 page 3 =====
11/19/26, 1:37 PM zyBooks

additional mission capability for the future system variants, but these are generally well known and agreed
upon within the user community.

SoS requirements will be less formal in their requirements development, relying upon the individual
systems to develop their requirements processes and manage their capability development process. SoS
will likely not have many formal requirements, unless it is a directed SoS that has control over the
management and funding of the individual system capabilities. During the development of different
systems, individual system requirements may take priority over the SoS overall objectives, thus potentially
causing a less-than-optimal SoS capability, unless the system can be persuaded to develop the
capabilities that benefits the SoS. SoS are likely to be funded only to provide the interfaces between the
systems, viewing these systems as a "black box" with no insight into the internal processes, but can only
view the outputs.

Figure 20.2.1 provides an example of legacy and newer systems when developing SoS requirements,
where legacy systems will provide their capabilities and bring their system requirements. Newer systems
will supplement the existing capabilities provided by the legacy systems and may provide either newer
capabilities or provide redundant capabilities that may be needed by all systems. As indicated by the SoS
domain (indicated by the shaded box), there could be capability that resides both inside and outside of the
SoS scope.

Figure 20.2.1: System of system requirements context.
B system of
systems
Objectives Mission capability requirements Sginasiing
Operational Supplemental
capabilities operational
Operational ERRATA
capabilities Supplemental
Operational operational
capabilities requirements
Supplemental
operational
Legacy systems requirements Mew systems

posliiiali 20.2.1: SoS Requirements. []
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/20/print 3/18


===== C20 page 4 =====
11/19/26, 1:37 PM zyBooks
Which of the following statements are true UJ
about SoS requirements?
SoS requirements represent the
QO collection of individual system
requirements.
SoS requirements will be related
© more to mission objectives than
operational requirements.
SoS requirements take
precedence over individual
O system requirements during the
development of individual
systems.
System vs. SoS architecture
The individual system will have control over its architecture during the development, much like the
requirements. This architecture can help develop the functions and components that will ultimately result
in the design of the system in order to accomplish its objectives. The architecture can also help shape the
interfaces it will need to operate with other systems in its ecosphere.
For SoS architectures, this structure is less supported, relying mostly on the interfaces between the
systems within the SoS and anticipating that one system's outputs can be a successful input to another
system and produce the desired results. Common interfaces or standards can be leveraged to ensure that
the systems have some level of interoperability or the systems may receive some resources to modify
their internal processes while accepting the common interface from another system. As these systems
are continually maturing and upgrading, the entire SoS architecture may need to be continually updated to
reflect these capabilities and in some cases may need to retain some backward compatibility in order to
continue to operate with the existing systems.
Figure 20.2.2 provides an example of new and legacy systems when developing a SoS architecture. Some
interfaces between legacy systems may already exist (between systems 1&2 and systems 1&3). Other
interfaces may need to be developed between existing systems (between systems 2 and 3). As the newer
system (system 4) is introduced to the SoS, the interfaces to connect to other systems will need to be
developed as well.
Figure 20.2.2: System of systems architecture example.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/20/print 4/18


===== C20 page 5 =====
11/19/26, 1:37 PM zyBooks
System 4
Ye = = System 3
(legacy)
4
(legacy) J
Sid System 2 |
(legacy)
——— Existing interface
--=----- New interface to be developed for legacy systems
— — New interface to be developed for legacy and new systems
PARTICIPATION . B
ACTIVITY 20.2.2: SoS Architecture. []
Which of the following statements describes OJ
the focus of the SoS architecture, as
opposed to the system architecture?
o The SoS architecture focuses on
system-to-system interoperability.
The SoS architecture focuses on
o system performance and its
contribution to the overall
performance.
The SoS architecture focuses on
oO the acquisition of individual
systems and their incorporation
into the SoS.
System vs. SoS testing
A single system will likely have one resource sponsor and thus have access to their dedicated test range
environments. These ranges can be controlled and the test units can be exercised to evaluate their
capabilities that are under development. Test targets can be manufactured or reused from existing
resources in order to evaluate the system's performance. These test results can be used to help shape and
reshape the system's requirements and ultimately be evaluated by representative users before being
deployed to operational users.
For a SoS that contains multiple systems, the first question may be: who's in charge of the SoS test? If
there are multiple organizations and services, who is in charge? Who controls the data? Who pays for the
test? Who determines the priority of the test against the other scheduled test events? There are some
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/20/print 5/18,


===== C20 page 6 =====
11/19/26, 1:37 PM zyBooks

larger-scale SoS that the test environment may exceed the size of a single test range and may need to use

a wider area (e.g. the earth) as their testbed environment. As the test is being conducted, there will likely

be issues in terms of who is allowed to view and handle the data as many projects may need to keep

some classified or proprietary information about their system away from their collaborators (and

competitors). As the constituent systems grow in maturity, configuration control of the SoS elements may

experience challenges in order to determine what the capability of the SoS is during the testing.
PARTICIPATION .

ACTIVITY 20.2.3: SoS Testing []
Which of the following is a challenge to SoS OJ
testing?

SoS testing funding is available
O but can be difficult to divide
among the individual systems.
There may not be a central
0 control organization that will fund,
plan, organize, and conduct the
tests.

System vs. SoS acquisition

Individual systems have an established acquisition process that is followed in order to clearly define the

objectives and the desired end product to accomplish the mission. The program office in charge of the

system development has control of resources to help shape the development of the system and is able to
apply resources when needed to develop (or correct in the case of experiencing deficiencies) the needed
capability of the system.

As many of the SoS may not have a formal acquisition program and process (with the exception of a

directed SoS), the acquisition decisions are often influenced by the individual system program office needs

as they are developing their own system and capabilities. With an acknowledged SoS, there may be some
oversight and overarching guidance (accompanied with a little bit of resources) in order to encourage
individual systems to develop their complementary capabilities that will benefit the SoS.

Table 20.2.1 provides a comparison of TSE vs. SoSE attributes that can provide some insight into the

differences in which the systems engineer should approach and analyze the enterprise.

Table 20.2.1: Traditional systems engineering vs. system of systems
engineering.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/20/print 6/18,


===== C20 page 7 =====
11/19/26, 1:37 PM zyBooks
TSE SoSE
Well-defined boundaries of the SoS may have continually changing boundaries dependent
system on the mission and constituent systems
Reasonably stable operational Environment will be under continual change based on user
environment needs, improved technology, and different user demands
Users are familiar with the concepts User community may be varied and have conflicting
and can provide guidance to the objectives
desired end state
Requirements are well defined and SoS may not be able to have defined requirements to alter
stable over time the SoS performance and must rely on the constituent
system requirements
Functions are well defined and can be = SoS functions may be developed and allocated to the
decomposed to contribute to constituent systems
requirements
Management structure is well defined = The potential for conflicting objectives is high between
and focused on the system different people, organizations, and components during
development the SoS systems engineering life cycle
Testing structure is known and well Testing may occur across multiple test ranges and have
defined the potential for conflicts on data, control of test, and
interpreting the results
Acquisition has a formalized process = Less formalized structure (unless it is a directed SoS)
20.3 Types of SoS
Dahmann and Baldwin's (2008) research on the types of SoS yields four distinct types that can describe
the behavior, structure, and level of control. These four types are directed, acknowledged, colleborative,
and virtual. Their SoS definitions are replicated below (Dahmann and Baldwin 2008).
Directed system of systems
Directed SoS are built and managed to fulfill specific purposes. Operations are centrally managed to
ensure goals are met. Although constituent systems retain the ability to operate independently, they
accept that their normal operational mode is subordinate to the central goals. Examples can be found in
metropolitan transportation systems. Although independently owned, constituent services may
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/20/print 718


===== C20 page 8 =====
11/19/26, 1:37 PM zyBooks
collaborate to deliver metro services, they must also accept considerable operational direction in order to
participate. Figure 20.3.1 provides a summary of the directed SoS attributes.
Figure 20.3.7: Directed SoS attributes.
Directed SoS
Level of control: Full
Purpose: Specific, dictated
Management: Centralized, authoritarian
Structure: Rigid, hierarchical
Standards: Mandated
Acknowledged system of systems
Acknowledged SoS have objectives recognized by the constituent systems, a designated manager, and
dedicated SoS resources. Constituent systems retain independent ownership, objectives, funding,
development, and sustainment approaches. Unlike a directed SoS, changes are based on agreed
collaboration. Air traffic control is an example. Systems delivering managed and safe airspaces globally all
recognize their shared goals, collaborate on best practice, and adhere to regulations and protocols. Figure
20.3.2 provides a summary of the acknowledged SoS attributes.
Figure 20.3.2: Acknowledged SoS attributes.
Acknowledged SoS
Level of control: Majority
Purpose: Recognized
Management: Top-down collaboration
Structure: Flexible within framework
Standards: Enforced
Collaborative system of systems
Collaborative SoS comprise constituent systems that voluntarily choose to participate to fulfill some
central purposes, which can evolve based on collaboration between constituents and SoS. An electrical
grid is an example. Autonomous constituent systems produce, transmit, and distribute electricity to
consumers. Unlike an acknowledged SoS, there is no overall directing authority. Constituent systems
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/20/print 8/18,


===== C20 page 9 =====
11/19/26, 1:37 PM zyBooks
adhere to standards and regulations but can negotiate individually to evolve roles and working practices.
Figure 20.3.3 provides a summary of the collaborative SoS attributes.
Figure 20.3.3: Collaborative SoS attributes.
Collaborative SoS
Level of control: Component
Purpose: Voluntary
Management: Bottoms-up collaboration
Structure: Flexible
Standards: Adopted
Virtual system of systems
Virtual SoS have no central authority, nor an explicit, recognized purpose accepted by all. A virtual SoS can
exhibit large-scale emergent behavior, but relies on standardized formats or protocols. The Internet is an
example. The Internet Engineering Task Force (IETF) publishes agreed standards and protocols.
Independent service providers can leverage these for new services or products. No management or
governance is either provided or accepted regarding usage, and there is no central purpose for all parties.
Figure 20.3.4 provides a summary of the virtual SoS attributes.
Figure 20.3.4: Virtual SoS attributes.
Virtual SoS
Level of control: ; Little to none
Purpose: Not apparent
Management: Decentralized
Structure: Dynamic
Standards: Informal
PARTICIPATION .
PARTICI 20.31: 508 Types | []
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/20/print 9/18


===== C20 page 10 =====
11/19/26, 1:37 PM zyBooks
Which SoS type is represented when UJ
individual systems are equally guided by
both SoS objectives and their own system
objectives?
O Directed
O Acknowledged
O Collaborative
O Virtual
PARTICIPATION .

PARTICIP 20.3.2: SoS Types II. []
What SoS type is represented when OJ
individual systems voluntarily adhere to
agreed-upon standards, protocols, and
regulations?

O Directed

O Acknowledged
O Collaborative
O Virtual

System of systems domains

Different domains can provide examples of SoS that could be developed in order to address their various

challenges and issues. Table 20.3.1 provides some examples of SoS by domain and some example

problems.
Table 20.3.1: System of systems engineering examples.
Domain SoS example Example problem
Defense Air Operations Center Coordination of multiple systems to accomplish
mission planning
Defense Ballistic Missile Defense Collection of sensors, battle management,
System interceptors to defeat incoming missiles
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/20/print 10/18


===== C20 page 11 =====
11/19/26, 1:37 PM zyBooks

Domain SoS example Example problem

Science Global Earth Observation Multinational effort to collect and share
System of Systems observations of earth
(GEOSS)

Healthcare National Health Exchange and use of health information from
Information Network regional organizations, legacy systems
(NHIN)

Transportation = Next Generation Air Modernization of the US air transportation system
Transportation System to improve safety, efficiency, and resiliency

Financial Global financial system Multiple organizations, policies, objectives

Energy Sustainable residential Conceptualization of systems to provide heating
energy infrasystem distribution and delivery, and CO, emissions

monitoring
Space International Space Station | Multinational effort to add modular components
for adding capability

Energy Petroleum-based Collaboration of crude oil production, logistics,

transportation distribution, and end use

Healthcare Healthcare SoS Collection of hospitals, emergency services,

pharmaceuticals, billing systems to provide end-to-
end healthcare capability
20.4 Attributes of SoS
SoS may be described through a series of attributes that it will embody. We may be able to evaluate if a
collection of systems can exhibit these characteristics. Maier's (1998) seminal article to describe these
attributes of SoS is provided below:

* Operational independence of the individual system. A system of systems is composed of systems
that are independent and useful in their own right.

+ Managerial independence of the individual system. The component systems in a system of systems
not only can operate independently; they generally do operate independently to achieve an intended
purpose.

* Geographical distribution. Geographic dispersion of component systems is often large.

+ Emergent behavior. The system of systems performs functions and carries out purposes that are
not necessarily associated with any component system, leading to behaviors that are emergent

https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/20/print 11/18


===== C20 page 12 =====
11/19/26, 1:37 PM zyBooks
properties of the entire system of systems and not the behavior of any component system.

+ Evolutionary development. Development of a system of systems is generally evolutionary over time.
Components of structure, function, and purpose are added, removed, and modified as experience
with the system grows and evolves over time.

These provide the initial description of how SoS can be described, in addition to Dahmann and Baldwin's

(2008) characterization of the potential types of SoS. Other researchers have found that complex adaptive

systems (CAS) principles may also be applicable to the study of SoS, where the interdependencies and

complexity of the constituent systems may produce a SoS behavior that may be unpredictable from initial
analysis of individual systems, until it is operating in the environment.

PARTICIPATION | 5 4.1: SoS Attributes. []
Which of the following is an attribute of an UJ
acknowledged SoS?

o Managerial independence of
individual systems.
O Colocation
(© Static development
PARTICIPATION .

J 20.4.2: SoS Problems Addressed. []
Which of the following is an example of a OJ
problem or situation that a SoS can address?

Multi-organizational effort to

o collect diverse sensor data and
share these data across a wide
domain.
A single organization developing

O asystem which explores deep
space.

o A system that autonomously
maps a cave network.

https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/20/print 12/18


===== C20 page 13 =====
11/19/26, 1:37 PM zyBooks
20.5 Challenges to system of systems
engineering
The SoS engineer will undoubtedly encounter challenges to the entire SoS as it develops throughout the
entire systems engineering life cycle. Some challenges to the SoS may occur that are outside its scope,
such as new threat developments, change in competitors strategies, or the user needs (and their
sponsorship) may change. Within the SoS, constituent systems may opt to leave the SoS, while other
systems may join. Policies and interfaces to help describe how the SoS systems work with each other
may change, depending on the individual systems strategies.
Ring and Madni (2005) list other challenges to the SoS that could affect the overall performance. Adding
additional systems will bring a larger scope as well as increased complexity, potentially not understanding
how the entire SoS will behave with these additions. Adding additional systems may increase the chance
for error, as now the "response surface" has increased for both errors and malicious attacks that could
ultimately affect the entire SoS due to the interdependencies. Adding additional systems, organizations,
and users may introduce unfamiliar terms or cultures that may decrease the user's ability to spot an error
or warning. Unintended consequences may also challenge the SoS when one system makes a change and
inadvertently affects the rest of the SoS. This may be due to ignorance of how the other systems would be
affected or an error in calculations on anticipating how the other systems would be affected or acting only
in that systems self-interest.
Keating and Katina (2011) postulate other challenges to the SoSE in order to distinguish it from merely an
extrapolation of TSE. Approaches and thinking need to adjust to account for evaluating the SoS holistically
from multiple perspectives. This holistic view can be expanded from a purely technical aspect, but also
include human, social, policy, organizational, and managerial aspects to analyze and develop the SoS
concepts. An increased level of technical rigor should be emphasized on the methods and applications to
understand the SoS problems and interdependencies. Increased emphasis on other approaches such as
philosophical, axiomatic, and theoretical can also supplement the technical methods in analyzing and
advancing the SoS field. Finally, better definitions of what a SoSE should be responsible for, know about
the SoS, and what qualifications they should possess should also be explored.
ne oN 20.5.1: SoS Engineering Challenges I. []
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/20/print 13/18


===== C20 page 14 =====
11/19/26, 1:37 PM zyBooks
Which of the following is not considered a UJ
challenge to engineering a SoS?
When one system changes
without warning or
O communication, it may
inadvertently impact the rest of
the SoS behavior.
The evolutionary nature of the
SoS means that no individual
o system is aware of the other
systems in the SoS.
Understanding SoS structure,
behavior, and performance is
0 different depending on your
perspective.
Interdependencies and
connections among systems are
O dynamic and often change
unexpectedly, leading to overall
performance changes.
Who's in charge?
As expected, when multiple organizations collaborate on a single project, there may be potential for
tension on who will lead this effort and who will follow, particularly when these organizations’ system
capabilities are showcased on important objectives. In lieu of a directed SoS, there may not be a clear
organization that leads the efforts, so some may point to systems that are performing the majority of the
activities within a particular scenario or mission thread should be leading. Others may point to systems
that are performing the most critical activities or interfaces (subjectivity may come into play to determine
what is more important than others) are who should be in charge. The amount of resources and/or
funding may also try to determine who should be in charge, as they are shouldering much of the financial
burden.
Interfaces and upgrades
As each system will continue to develop on its own schedule, there will be an improvement in the
individual capability, but this may or may not translate to improved SoS capability. As these systems are
upgraded and improved, this may also pose challenges to configuration control for the entire SoS, which
can be problematic when testing the entire SoS or planning for deployment based on the assumptions of
the SoS configuration. If these upgrades are not backward compatible with the legacy system interfaces,
then a local improvement in one system may cause significant degradation to the entire SoS.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/20/print 14/18


===== C20 page 15 =====
11/19/26, 1:37 PM zyBooks

Communication of these planned system upgrades and roadmaps should be conducted frequently, so

other systems can plan for these changes and adjust their interfaces accordingly.

Interoperability

Initially, interoperability may focus on the technical interchange of data and formats in order to have the

systems accept inputs from other systems and send outputs to other system. Understanding and solving

the technical challenges may suffice for initial interoperability challenges between systems, particularly
when new systems are introduced to the SoS configuration. However, the purely technical interoperability
may not be the only challenge, as with the case with military systems or different services, their systems
may operate with different procedures or interpretation of information received. This lack of
interoperability may cause correct technical information exchange to be meaningless in terms of overall

SoS performance. As with the interfaces, communication between all partnering organizations within the

SoS should help to understand the differences in terminology as well as the expected performance.

EE awTION 20.5.2: SoS Engineering Challenges II. []
Which of the following is not necessary to OJ
achieve full interoperability within the SoS?

OQ Technical information exchange
O Terminology understanding
O Information interpretation
O Common spoken language
20.6 Summary

System of systems engineering

System of systems (SoS) engineering (SoSE) is a specialty of systems engineering that focuses on

combining multiple systems together in order to accomplish an objective that 2 single system cannot

achieve.

Differences between SoS and TSE

There are several differences between TSE and SoS, many of which the TSE focuses on a single system

and single managing organization and the SoS have multiple systems and organizations.

https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/20/print 15/18


===== C20 page 16 =====
11/19/26, 1:37 PM zyBooks

* Scope: A single system has a well-defined scope to encompass the individual system, whereas the
SoS scope will be variable, continually adding, modifying, or removing different constituent systems
within the scope.

* Requirements: A single system will have well-defined formal requirements in order to accomplish its
objectives that are clearly developed in accordance with the systems engineering life cycle
processes. SoS requirements will be less formal in their requirements development, relying upon the
individual systems to develop their requirements processes and manage their capability
development process.

+ Architecture: The individual system will have control over its architecture during the development,
much like the requirements. For SoS architectures, this structure is less supported, relying mostly on
the interfaces between the systems within the SoS.

* Testing: A single system will likely have one resource sponsor and thus have access to their
dedicated test range environments. SoS may have less defined items such as who is in charge, who
controls the resources, and who can handle the data.

* Acquisition: Individual systems have an established acquisition process that is followed in order to
clearly define the objectives and the desired end product to accomplish the mission. SoS often do
not have a formal acquisition program and process, with the exception of a directed SoS.

Types of SoS
There are four types of SoS that may be defined:

* Directed

+ Acknowledged

* Collaborative

* Virtual

Attributes of SoS
Maier's (1998) research describes five initial SoS attributes:

+ Operational independence of component systems

* Managerial independence of component systems

* Geographical distribution

* Emergent behavior

* Evolutionary development

Challenges to system of systems engineering
Some challenges to SoSE could include:

+ Who's in charge?

« Interfaces and upgrades

* Interoperability

https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/20/print 16/18


===== C20 page 17 =====
11/19/26, 1:37 PM zyBooks
20.7 Problems
Ry EXERCISE | 20.7.1 ®
(a) The task is to develop a public transportation SoS. Given the four different components to use:
buses, light rail (aboveground), metro (below ground), and ride share services, develop a context
diagram to show the interdependencies between the four parts. The diagram should include
three nodes for each part (e.g. three bus stations), and each node should have at least two
connections: one within the same modality and one outside the modality. An example is bus-bus
connection and bus-metro connection. Describe the interdependencies on the services or
products that are exchanged.
Ry EXERCISE | 20.7.2 ®
(a) Use the same public transportation SoS as in Problem 20.7.1. Identify 8-10 stakeholders that
would be involved in this SoS. For each stakeholder, identify 1-2 stakeholder objectives they
would use with the SoS. For each stakeholder, describe 1-2 compromises that they may have
conflicting objectives with other stakeholders.
RK, Exercise | 20.7.3 ®
(a) Use the same public transportation SoS as in Problem 20.7.1. Define 10-12 SoS requirements.
Make sure they are quantified (e.g. include units). For each requirement, identify the system (or
systems) that would be involved with this requirement.
Ry Exercise | 20.7.4 ©]
(a) Use the same public transportation SoS as in Problem 20.7.1. Develop a functional block
diagram to the level 1 and level 2. Utilize the stakeholders identified in a previous problem, and
map them to the functions that they would be performing.
RK, Exercise | 20.7.5 ®
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/20/print 17118


===== C20 page 18 =====
11/19/26, 1:37 PM zyBooks
(a) Use the same public transportation SoS as in Problem 20.7.1. Describe a test environment that
can evaluate the different systems while evaluating the end-to-end usage of the SoS. Define the
type of test, metrics, and success criteria.
20.8 References
Dahmann, J. and Baldwin, K. (2008). Understanding the current state of US defense systems of systems and
the implications for systems engineering. Presented at IEEE Systems Conference, Montreal, QC (8-11 April
2008).
Keating, C.B. and Katina, PF. (2011). Systems of systems engineering: prospects and challenges for the
emerging field. International Journal of System of Systems Engineering 2 (2-3): 234-256.
Maier, M.W. (1998). Architecting principles for systems-of-systems. Systems Engineering 1 (4): 267-284.
Ring, J. and Madni, A.M. (2005). Key challenges and opportunities in ‘system of systems’ engineering. IEEE
International Conference on Systems, Man and Cybernetics, Vol. 1, The Big Island, Hawaii (10-12 October
2005). IEEE.
Further reading
Department of Defense (2008). Systems Engineering Guide for Systems of Systems, Version 1.0.
Washington, DC: US Department of Defense (DoD).
Ergin, N.H. (2007). Architecting system of systems: artificial life analysis of financial market behavior.
Doctoral dissertations, University of Missouri Science and Technology, MO.
International Council of Systems Engineering (2018). Systems of Systems Primer, INCOSE-TP-2018-003-
01.0.
International Standards Organization (2016). Report of the SC7 SG on Systems of Systems Engineering.
ISO/IEC JTC 1/SC 7.
Jamshidi, M. (ed.) (2009). Systems of Systems Engineering: Innovations for the 21st Century. Hoboken, NJ:
Wiley.
Ravitz, A., Grant, M.C. , and Grant, C. (2018). The future of healthcare through a systems approach.
Proceedings of the 13th Annual Conference on System of Systems Engineering (SoSE), Paris, France (19-22
June 2018). IEEE.
Shortell, T.M. (ed.) (2015). INCOSE Systems Engineering Handbook: A Guide for System Life Cycle Processes
and Activities, 4e. Wiley.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/20/print 18/18

```
