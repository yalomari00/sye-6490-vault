---
type: raw
source: raw/docs/C22.pdf
created: 2026-11-19
method: OCR (pdfjs-dist 4.10.38 render at 2x + tesseract.js 5.1.1 eng)
---
# C22 — SYE 6490 zyBooks chapter 22 (OCR text)

> Machine OCR of the image-only PDF [[C22.pdf]]. Raw source: do not edit. Figures and quiz selections may be garbled.

```text


===== C22 page 1 =====
11/19/26, 1:37 PM zyBooks
22.1 Systems security engineering
Systems security engineering (SSE) is a domain of systems engineering and may be considered
complementary to systems engineering development. The SSE engineer must be able to coordinate
security-related efforts and designs and also seamlessly integrate with the rest of the systems
engineering team. This section starts with common definitions of SSE, discusses the roles of the SSE
engineer, and explores the motivations of why SSE would be needed in a system development.
SSE originates from the Department of Defense (DoD), Homeland Security, and law enforcement efforts,
with many of the systems they develop involving a great deal of security as they require secure operations,
access to sensitive data, and deal with national and personal security implications. Some of the initial SSE
definitions originate from DoD sources. MIL-HDBK-1785 is often cited for the definition: "An element of
system engineering that applies scientific and engineering principles to identify security vulnerabilities and
minimize or contain risks associated with these vulnerabilities. It uses mathematical, physical, and related
scientific disciplines, and the principles and methods of engineering design and analysis to specify,
predict, and evaluate the vulnerability of the system to security threats." Other sources expand on this
definition to include the prevention of misuse and malicious behavior on the system, protection of
sensitive data, processes, technology, and intellectual property. Regardless of the source, the SSE
approach is to enhance security on the system concept that is under development.
The SSE engineer must possess the ability to look at the system from a holistic perspective and view the
system's security practices, vulnerabilities, risks, and opportunities from a variety of perspectives in order
to develop an encompassing and adequate security protection capability. The SSE engineer must also be
able to generate much of the initial systems engineering artifacts in the initial phase of development as
the rest of the systems engineering team and be able to integrate the SSE capabilities within the given
development schedule. The SSE engineer may also need to conduct trade off analyses (much like other
design trades) in order to present the overall system leadership the implications of incorporating particular
security capabilities within the system. Sometimes this may be at odds with other designer objectives,
which may de-optimize efficiency for security. Other conflicts may include access constraints, lack of
design flexibility, and additional testing and operational constraints against the original design.
The motivation for SSE comes from a variety of sources. From the defense domain, numerous threats are
motivated to defeat the systems under development, either directly through causing disruption or
degradation of the original system's capabilities through direct interaction with the system and the
interfaces. Other efforts may be more indirect, such as contaminating the supply chain process, where
insertion of malicious processes during the system development couid provide the adversary with an
opportunity to degrade the system at their convenience, typically during critical operations. The DoD also
has identified three motivations for improving SSE: their systems' reliance on commercial technology, the
susceptibility of supply chain contamination, and the increasing system complexity and
interconnectedness.
ATION 22.1.1: Systems security engineering. []
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/22/print n7


===== C22 page 2 =====
11/19/26, 1:37 PM zyBooks
Which statement is correct regarding the OJ
focus of SSE?
SSE originates from the
O Departments of the Interior and
Defense.
The SSE engineer possesses the
© ability to look at the system from
a tailored perspective.
Motivation for SSE may come
from defense threats, supply
o chain processes, or commercial
technology.
Non-defense domains also have similar security concerns with the increasing complexity of systems. For
example, modern automobiles have over 150 million lines of code in their microprocessors. Other
automotive systems may also increase the connectivity to other systems such as maintenance,
marketing, or organizations that may increase the risk of malicious activity through increased attacks.
Automated systems that interact with external networks without human intervention are especially
vulnerable. Voice and mind activation seeking information and manipulating technologies are excellent
targets for abuse. Healthcare and financial organizations may also have increased concerns for SSE
efforts to ensure that data integrity and privacy are not violated.
Security concerns go beyond computers, networks, and software as vulnerabilities can rapidly develop and
do serious damage to infrastructure, privacy, and viability of current and proposed systems. Secure
systems must be able to continuously and rapidly respond to new and evolving threats for life cycle
protection and awareness of emerging technologies. Systems security strategies recognize that
adversaries are highly competent, often applying multiple technical agents that can identify seeming small
weaknesses that can easily take the system down. High system complexity in itself may increase
vulnerabilities if systems security is not fully addressed. Ideal protection may include systems thinking for
self-system preservation. The often asymmetric threat advantage implies life cycle defenses that can be
quickly be evaluated with defensive elements integrated into the operational systems. Cybersecurity
systems and devices need reliable privacy and resilience. Hence, security elements must be integrated
into system designs.
22.2 Types of security
The SSE engineer should evaluate the system concept under development from a critical eye and identify
the mission critical areas that could significantly affect the system's operations, either through its internal
functions or external interfaces with other systems, people, or organizations. An integrated security and
systems engineering process will benefit from a careful review of prior vulnerabilities and threats,
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/22/print 217


===== C22 page 3 =====
11/19/26, 1:37 PM zyBooks

engaging security experts and risk mitigation practices. Figure 22.2.1 provides a context diagram view of
systems security and helps identify areas to look holistically at the entire system concept and ask several
questions:

1. What are the most critical functions of the system? If they were corrupted or degraded, would the
system be able to complete its mission?

2. What are the most critical interfaces of the system? If these interfaces could not be connected or
successfully transfer the desired elements of information or have the intended effects, would the
system be able to operate successfully? What would be the impact on other dependent systems or
organizations?

3. What is the access to the system? Is it wide open or controlled? Are there ways to circumvent the
process? Are there ways from authorized users in one part of the system to access the remainder of
the system (even if they are not authorized in that area?) What types of commands and actions
could they conduct? If this was possible, what would be the impact of the users? What if there were
unintentional, but still incorrect commands that users could execute - how would the system
respond?

4. What is the physical protection of the system? Are there specific areas for the direct system control,
maintenance access, or data repositories that may be available to anyone without proper
authorization and access?

5. What is the state of the data that the system operates with? Are there proper safeguards for data
that resides at rest within the system? What about data security when it is in transit from one
system to another?

6. Is data on critical functions of the system readily available from open source or public areas of
access? Are critical operational details available to anyone without proper access and need to know?

7. Are critical components of the system identified to employ additional protection capabilities? Are
these components given adequate protection? Are there capabilities to detect malicious activity, and
if detected, are there adequate response features to be implemented? Are there sufficient recovery
plans in the case of malicious action?

Figure 22.2.1: Systems security engineering context diagram.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/22/print 317


===== C22 page 4 =====
11/19/26, 1:37 PM zyBooks
System boundary organizations
5 Detection , | Public access | O ©

;
\

\ :

\ |

|

[Poecion |B |

actors

Critical functional analysis

The SSE engineer can evaluate the system operations through analysis of the functions and interfaces

that the system performs. The SSE engineer may rely on their own security knowledge or need additional

consultation on how the system may work to properly assess the criticality of the functions. Often, a

functional decomposition will assist the SSE engineer to identify the critical functions that may have

significant impacts on the entire system operations. Other views may require some analysis to determine
if functions at critical phases in the system operations may adversely affect the overall performance.

Operational analysis using degraded functions (in various phases of the functional flow) may also identify

selected functions (or combinations of functions) that would need to be protected or hardened.
PARTICIPATION . . . .

ACTIVITY 22.2.1: Critical functional analysis. []
What should SSE engineers do when looking OJ
at a system?

0 Rely on their own knowledge only,
as they are the experts
© Perform physical decomposition
Require some analysis of
© functions and their impact on the
system
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/22/print an7


===== C22 page 5 =====
11/19/26, 1:37 PM zyBooks
Critical interface analysis
As today's systems are increasingly interconnected and require external interactions to successfully
complete their objectives, the SSE engineer may also evaluate these critical interfaces that inadvertently
cause the system to fail or produce a less than desirable result. A sequence diagram to analyze the
interfaces and sequence of interactions may identify critical junctures where dependencies on external
systems may affect the systems overall performance. SysML models can be queried (for example, to find
all uses of a signal or every interface on which it may be conveyed); these queries may be displayed in
tabular or matrix form. Alternate interfaces or sources may be recommended based on the criticality of
interface or level of trust in the dependencies. Knowledge of how the system will react based on correct or
incorrect data coming through the interface (or also the correct or incorrect interpretation of this data by
the system operator) may provide insight into the level of importance to the system.
Access to the system
Many security professionals look at malicious outsiders attempting to enter the system, although the SSE
also needs to consider the insider threat that is already inside and operating the system. Unrestricted
access from any user may be perilous to system operations, if it was intentional or unintentional. The SSE
engineer should consider all the different roles and users that will access the system, in what capacity and
what level of access is possible from their role. Implementing protection such as role-based access may
help limit unnecessary access by other users that interact with the system. Moving laterally through the
system (with an already authorized access point) may cause harm to the system. Evaluating how much
access that the users (any types: operators, maintainers, testers, management, etc.) should be evaluated
to determine how vulnerable the system is to the inside threat. Red teams are well versed in exploring the
available access that is not visible to the decision makers
System physical security
As much of the attention is paid to the cyber and data information security, the SSE engineer should also
consider the physical security status of the system and its supporting infrastructure. This may also
provide additional access points for malicious threats and unwitting users to access the system and
cause irreparable damage to the operations. Areas of importance to the system such as data centers, user
terminals, or maintenance access ports are just a few areas that should have some physical security
measures. Typically the areas inside of a security perimeter are left unlocked or open, presumably based
on the assumption that the external protective barrier is sufficient, and are ripe for exploitation. The SSE
should collaborate with the physical security officer to identify easily accessible areas within the system's
boundary (to also include partnering organizations and systems) in an effort to strengthen the areas that
may be more susceptible to exploitation.
Data security
Data security is important to the system operations, both at rest, in transit, and in use. Data at rest is
typically stored in the system or in an external data storage system in the form of databases, data
warehouses, archives, tapes, backups, etc. If the data is not being used, it is considered at rest and should
https://leam. zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/22/print 5/17


===== C22 page 6 =====
11/19/26, 1:37 PM zyBooks
be protected from unauthorized handling, evaluation, or use. Data in transit is data that is being retrieved
and transferred from one site to another. The SSE should reduce the possibility that this data could be
intercepted or corrupted. Using network security solutions, data protection solutions, and encryption
protocols may assist with the protection of this data. Finally, when the data is at the endpoint, users are
able to interact with the data. Preventing unauthorized copying, manipulation, deletion, or other malicious
activities should be the goal for the SSE. Use of strong user authentication, identity management, and
profile permissions are examples of how security may be maintained. With any organization, a robust
training program and continuous monitoring of the security can aid in a successful security program.
PARTICIPATION .
eT 22.2.2: Data security. []
What are the three elements of data security OJ
for SSE?
fo) Data at snooze, in transit, and in
use
O Datain use, in stasis, and at rest
O Dataintransit, at rest, and in use
Operational security
The system may have the best security practices, but letting someone discuss critical information to the
outside world may nullify all of the security available. Ensuring that only authorized users that have a "need
to know" will have access to the system's critical functions and operations. Sometimes knowing about
seemingly unrelated operations that are connected to the system operations can alert adversaries to find
alternate paths to exploit the system, such as upcoming tests, or an increased dependency on services
from other organizations. Evaluating the external footprint of the system during development and
operations may also lend insight into the security of the program. Again, red teams can conduct open-
source intelligence by trolling the Internet or chat boards to determine if there are critical programs under
development.
Security framework
Having a proper framework to evaluate the program's security may also provide guidance and proper
application of resources to the program. The NIST Cybersecurity Framework (CSF) offers a basic
framework that can be applied to any program to implement security. The first step is the "identify" phase
to determine what the critical nodes are in the system that require some protection. The second step is to
"protect" these critical nodes with the available protective technologies and methods. The third step is to
"detect" and monitor for malicious activity against the system, with the defenses that were just installed
The fourth step, if the system is attacked, is to "defend" against the malicious efforts against the system
and to repel any damage or activity. The fifth step, if the system has been damaged, is to "recover" to an
acceptable state of operations and restore critical capabilities for users to continue system operations.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/22/print 6/17


===== C22 page 7 =====
11/19/26, 1:37 PM zyBooks
22.3 Security applications to systems engineering
SSE may be applied to different aspects of the systems engineering life cycle as the system concept is
under development. The SSE engineer must interface with the rest of the SE team to develop the security
requirements, identify security functions and designs, develop the architecture that the system must
implement, integrate the security capabilities during the development and integration cycle, and finally
execute the security testing during the installation and testing phases. Figure 22.3.1 is used to assist in
identifying where SSE could be applied within the SE life cycle process.
Figure 22.3.1: Systems security engineering overlay on the systems engineering
process.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/22/print nT


===== C22 page 8 =====
11/19/26, 1:37 PM 2zyBooks
Previous * Security requirements and constraints
phase * Security objectives
INN J NN A
| Requirements
Organize \—>/ Clarify, analysis
Threat and analyze correct and
assessments inputs quantify
NN J
| Consistent Security functionality, interfaces
| documented
| requirements
Svs 1 ( \ Functional
ystems, users i iti
Translate Define definition
Functional building | into functional
blocks T functions /<—\interactions
(AN J
| Functional Security design and integration,
| configuration trade-off criteria
I a A
prod . | § \ Physical
regecessor system initi
| Synthesize Select definition
« Technology | system preferred
« Interfaces elements /<—\ design
« Standards L - L J Security
=~ h pat testing, metrics
~~ System Design : TEES Se
. . SE a deficiencies interoperability,
Excessive requirements Say user evaluation
Pa =/~ ~ ™N\
( = \ Design
Design Simulat validation
Previous analysis imuate
viou: lysi test or test and
| environment/<—\ analyze
Tools and Next phase
methodologies
Security requirements
The SSE engineer may need to elicit requirements from different actors of the system concept that is
under development. Some of these requirements may emerge from understanding and documenting
normal operations of the system, while other requirements may be created on "what could go wrong" with
the system. This may be from "red team" members that intentionally seek out flaws and errors in systems
in order to identify areas for improvement, while other inputs could be from making errors (intentionally
and unintentionally) while operating the system. Requirements may also come from evaluation and study
of other similar (or dissimilar) systems that may have been previously attacked and/or failed, so as to
httpsi//learn. zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/22/print 817


===== C22 page 9 =====
11/19/26, 1:37 PM zyBooks

inspire additional security requirements. Study of the threat and how it evolves can also provide additional
requirements.

Security design and integration

As the SSE engineer understands the security requirements that the system concept must perform, there
will be options on how to execute these requirements with appliances, applications, training, or skills that
can help address these requirements. As the solution space is considered, equal consideration must be
given to how these design solutions would integrate within the rest of the existing system (if it is being
retrofitted for additional security), or the future system (if it is a new program) components. Going through
use cases and scenarios to understand how the security appliances must work with the different parts of
the software, hardware, or users can provide additional insight on what information and interfaces are
needed to succeed in the use case. SSE integration may also need to consider other trade space within the
system concept and may need to adjust the design performance based on other decisions made for the
final system design

Security testing

During the testing phase, SSE engineers will also need to ensure the system concept has the proper
testing of the security capabilities, in addition to the conventional system performance testing.
Coordination between the security and non-security testing will need to occur in order to minimize
duplication of testing resources and maximize coverage of testing objectives. As mentioned in the
requirements phase, there may need the use of the red team that understands the threat concepts and
tactics in order to test the system under realistic conditions and adversary capability. Equally important to
the system testing is the understanding of the systems condition when under security testing and to
evaluate whether the user can comprehend the system status and maintain situational awareness while
the system may be compromised. This may be challenging to adequately test this comprehension if the
system status is not readily apparent or provides a visible status change.

Be eATION 22.3.1: Security testing []
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/22/print 917


===== C22 page 10 =====
11/19/26, 1:37 PM zyBooks
Which statement regarding SSE testing is UJ
correct?
Coordination between security
and nonsecurity testing enables
© redundant testing of resources to
maximize coverage of testing
objectives.
Use of red teams can help to
O understand threat tactics and
concepts.
Testing is designed to hide
O system status and maintain
adequate operational security.
Security in the supply chain
Not only will the system be evaluated during the operations but also during the sustainment phase
through the supply chain, as faulty spare parts and updates may cause the system performance to
degrade. Other issues with a corrupted supply chain could have the fault remain dormant until a critical
operation or command is needed. Sufficient measures should be evaluated while the system is
undergoing periodic maintenance as well as longer-term upgrades and improvements.
Security in the operations and maintenance phase
While the system is in operation (and being maintained to ensure the system is readily available when
needed), the SSE engineer would be interested in ensuring that proper security is maintained during these
phases. This may include operational security regarding the deployment plans or operational techniques
that the system will employ. This may include physical security on the actual system, support
components, facilities, and personnel (operators and suppliers) that work to service the system, which
may include third-party vendors and foreign country support organizations. Public release of information
that could provide valuable insight into the system capabilities and limitations should also be checked to
make sure that inadvertent disclosure of this information is not provided.
Security in the disposal phase
Once the system is ready for disposal, the SSE engineer must ensure that residual information, data, or
technology does not exist that any scavengers can extract from the system once disposed. This may
mean the use of clearing and destroying the memory from information systems, physical components
that can provide valuable intelligence or corporate/manufacturing secrets that could be replicated,
documentation regarding operations and maintenance procedures, or personnel that need to be debriefed
and encouraged not to divulge proprietary or classified information.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/22/print 10117


===== C22 page 11 =====
11/19/26, 1:37 PM zyBooks
There are numerous applications of SSE that can be applied to different domains. Included are several
representative examples of different domains and how SSE could be influencing the SE life cycle. Figure
22.4.1 provides some areas for where SSE could be overlaid onto other domains requiring systems
engineering.
Figure 22.4.1: Systems security engineering applications.
Defense Transportation
eu Sensor jamming 7
Ly 1 Pa
Lh > ——S— a ol |
Interrupt > < (J
satellite a > < 0 ig Exploitation of
downlink \ 7 17 vehicle service
vs =o = = daa
ra ey BE ©
7 Disruption of J = tbs BE
command and Vehicle-vehicle False traffic
control facilities communications spoofing signals
PN Malware in communications
Corruption of pesticide AN N Y Ns network
A mixture and distribution 2 )¢ ——k---4
False data injection systems A
of crop monitoring
te ” .
Spree Disruption of electrical Dueruption
distribution system sar
L—/
A Disruption of electrical
" Disrupt tion, of generation system
irrigation systems
: controlled by Py .
Agriculture computers Critical infrastructure
Defense/homeland security
Defense systems rely on security measures in order to protect critical and proprietary manufacturing
formulas, unique operating capabilities, and maintaining their capability during the operational period. SSE
engineers are keen to ensure that intruders are kept out of the system, as well as ensuring that the insider
threat does not leak information out either. Security issues may also be of concern when operating with
partnering organizations and/or countries that may knowingly or inadvertently release sensitive
information regarding the system.
Transportation
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/22/print 1Mn7


===== C22 page 12 =====
11/19/26, 1:37 PM zyBooks
The SSE engineer looks to ensure that transportation systems (particularly public transportation) are safe
as well as efficient to serve their intended population. Ensuring that the systems work properly in light of
operator/passenger attempts to cause the system to fail would also fall into the SSE engineer's concerns.
Complying with social as well as technical guidelines to ensure safe operations of the system is also key
for a successful transportation system.
Agriculture
The SSE engineer may also be concerned with agriculture system safety, to ensure that the system will
perform as needed in a safe manner, both for the operators’ safety and for the products that are handled
and produced in the agriculture domain. They may be concerned with the amount of fertilizer or other
chemicals that may come into contact with the food products that are being developed and may be
concerned that their system follows technical and agricultural regulations.
Critical infrastructure
Similar to the transportation sector, there are other critical infrastructure sectors that the SSE engineer
may be involved in to develop security requirements, integration, and testing of systems. Work with the
appropriate government officials, users, regulatory bodies, and understanding of the environment that the
system will work in is key to applying the relevant security capabilities within the system.
PE aeATION 22.4.1: Application of SSE. []
Which are examples of SSE domains? UJ
o Transportation, agriculture,
critical infrastructure, defense
oO Transportation, agriculture,
critical defense, infrastructure
0 Defense, agriculture, critical
agriculture, transportation
22.5 Security validation and analysis
The SSE engineer must be versatile to acquire and develop complementary skills to the rest of the SE
team in order to ensure the system concept has sufficient security capabilities during the development
phase. This section identifies different skills that the SSE engineer may acquire to meaningfully contribute
to the SE project.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/22/print 12117


===== C22 page 13 =====
11/19/26, 1:37 PM zyBooks
The SSE engineer would serve in a similar capacity as other members on the SE team, and they will focus
on the security aspects of the system's interfaces with external entities and organizations, as well as
focusing on the internal security processing of the system itself. This may require additional
understanding of the external connections that the system has, to include permissions, access control,
and rulesets for allowing or denying connections as malicious processes may originate from outside the
system and be transmitted for infection. The SSE engineer will also need to understand the internal
systems and software processes that operate the system to ensure that malicious processes are not
inadvertently activated based on the logics and security settings. Understanding how certain systems
processes may be affected by security measures is also key, an example being time-sensitive calculations
or processing that may be slowed by security checking; the SSE should be judicious in their allocation of
security measures so as to not adversely affect the systems operations.
The security testing and analysis performed by the SSE will also be key to ensuring that security controls
and measures will not interfere or degrade the system operations; refer to the testing approaches
described in another chapter to integrate with the SSE testing efforts. SSE will also need to consider
security updates to implement during system lifecycles, as security patches are regularly deployed based
on security research as well as ad-hoc deployments based on outbreaks of malicious code that may infect
a large amount of systems. As many of the deployed systems are operating continuously, there may be
little time or opportunity to take these systems off-line and update their security features, so a means of
identifying and updating the entire portfolio of systems on a regular basis should be developed.
Table 22.1 provides a listing of interfaces that the SSE engineer would interact with other SE team
members.
PARTICIPATION . . -
Tv 22.5.1: SSE interfaces with the SSE team. []
With whom does the SSE interface? OJ
Io) Design engineer, customer
representative, program manager
oO Design tester, software engineer,
lead SE
o Lead SE, customer sales,
software engineer
Table 22.5.1: SSE interfaces with SE team.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/22/print 1317


===== C22 page 14 =====
11/19/26, 1:37 PM zyBooks
Team Members that SSE
Interacts with SSE Inputs SSE Outputs
Program Manager Technical management schedule, cost, | Cost, status
project status
Lead SE Technical development, constraints Status, SSE design
Design Engineer Design constraints SSE design, SSE selection
Test Engineer Test status SSE test plans, SSE text
metrics
Software Engineer S/W interoperability SSE S/W tests, SSE
requirements
Customer Rep SSE requirements feedback Elicitation of SSE
requirements
22.6 Summary
Systems security engineering
SSE needs to be a part of systems engineering process in order to provide sufficient security to enable the
system to successfully execute its mission. The SSE engineer should take a holistic view of the system in
order to identify what types of security may be needed to protect against threats.
Types of security
The SSE engineer can examine the system in order to determine what types of security is needed.
Selected areas and questions may be posed to evaluate the systems security:
« Critical functional analysis
Critical interface analysis
* Access to the system
* System physical security
* Data security
* Operational security
* Security framework
Security applications to systems engineering
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/22/print 1417


===== C22 page 15 =====
11/19/26, 1:37 PM zyBooks
SSE may be applied to different aspects of the systems engineering life cycle as the system concept is
under development. Selected areas that the SSE engineer can perform can include:
* Security requirements
* Security design and integration
* Security testing
* Security in the supply chain
* Security during operations and maintenance
* Security during disposal
Security applications to domains
SSE engineers can apply their security approach to different domains, some of these may have common
artifacts and needs for security, and some may have unique security requirements. Some types of
domains that could be applicable are:
* Defense/security
* Transportation
* Agriculture
« Critical infrastructure
« Other domains that rely on a secure means of communication/interaction to succeed
Security validation and analysis
SSE engineers may need to interface with multiple parts of the systems engineering team and will require
some coordination to successfully insert and integrate security details within the system concept,
requirements, design, and testing.
22.7 Problems
Ry EXERCISE | 22.7.1 ®
(a) Given a security system to protect a building, what external entities and concerns would affect
the building's system? Utilize a context diagram to assist development of your system.
RK, EXERCISE | 2272 ®
(a) Given a public transportation system, the SSE engineer is tasked to develop a set of security
requirements. Who would the engineer first consult? What types of information would they ask
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/22/print 15117


===== C22 page 16 =====
11/19/26, 1:37 PM zyBooks
for to develop these requirements?
Ry EXERCISE | 22.7.3 ®
(a) Which would be the most critical security type during the initial development phase of a system?
Why would this be critical?
Ry EXERCISE = 22.7.4 ®
(a) Atelecommunications system will integrate its existing capability with other companies
systems. What should the SSE engineer do during the integration and testing phase? What types
of integration activities should be conducted for security? What types of tests should be
considered for security?
Ry EXERCISE = 22.7.5 ®
(a) What are the security vulnerabilities for cyber financial network systems? How would you test the
potential security weaknesses over the system life cycle? What system design concepts should
you place in the design and architecture?
Ky EXERCISE = 22.7.6 ®
(a) An automotive system has completed its operations and is about to be disposed of. What should
the SSE engineer do with the system and all of its subsystems and subcontractors?
Ry EXERCISE | 22.7.7 @
(a) An alternative energy system is being developed for residential use. The system is about to go
through the testing phase. What types of testing should the SSE engineer consider? What types
of test equipment and test environments should be considered?
22.8 Further reading
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/22/print 16/17


===== C22 page 17 =====
11/19/26, 1:37 PM zyBooks
Alston, I. and Campbell, S. (2010). A systems engineering approach for security system design. Proceedings
of the 2010 International Conference on Emerging Security Technologies, Canterbury, UK (September 2010).
IEEE.
Anderson, R. (2008). Security Engineering. Wiley.
Baldwin, K., Popick, PR. , Miller, J.F., and Goodnight, J. (2012). The United States Department of Defense
revitalization of system security engineering through program protection. Proceedings of the 2072 IEEE
International Systems Conference SysCon 2012, Vancouver, BC (19-22 March 2012). IEEE.
Bayuk, J.L. (2011). Systems security engineering. IEEE Security and Privacy 9 (2): 72-74.
Carnegie-Mellon University (1999). Systems Security Engineering Capability Maturity Model (SSE-CMM)
Model Description Document Version 3.0, 326.
Defense Acquisition University (2010). Defense Acquisition Guidebook. Defense Acquisition University.
Department of Defense (1988). System Security Engineering Program Management Requirements. MIL-STD-
1785.
Dunlap, H. (2016). A path towards cyber resilient and secure systems metrics and measures. INSIGHT 19
(2): 54-57.
International Organization for Standardization (2005). Information Technology: Security Techniques -
Information Security Management Systems - Requirements. ISO/IEC Standard No. 27001.
Mailloux, L.O. (2018). Bringing systems engineering and security together: a systems security engineering
learning path. Proceedings of the 2018 IEEE International Systems Engineering Symposium (ISSE). IEEE
Mailloux, L.O., Khou, S., Pecarina, J.M. , and McEvilley, M.A. (2016). Putting the "systems" in security
engineering: an examination of NIST special publication 800-160. IEEE Security and Privacy 14 (4): 76-80.
National Institute of Standards and Technology (2018). Systems Security Engineering Considerations for a
Multidisciplinary Approach in the Engineering of Trustworthy Secure Systems. NIST Special Publication 800-
160 1. https:/nvipubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-160v1.pdf (accessed 3 February
2020).
Reed, M. (2015). System security engineering for program protection and cybersecurity. Proceedings of the
18th NDIA Systems Engineering Conference 2015.
Ross, R., McEvilley, M., and Oren, J.C. (2016). Systems Security Engineering Considerations for a
Multidisciplinary Approach in the Engineering of Trustworthy Secure Systems, NIST Special Publication 800-
160. Gaithersburg: National Institute of Standards and Technology.
Span, M.T., Mailloux, L.O., Grimaila, M.R., and Young, W.B. (2018). A systems security approach for
requirements analysis of complex cyber-physical systems. Proceedings of the 2018 International Conference
on Cyber Security and Protection of Digital Services (Cyber Security), Glasgow, Scotland (June 2018). IEEE.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/22/print 1717

```
