---
type: raw
source: raw/docs/C21.pdf
created: 2026-11-19
method: OCR (pdfjs-dist 4.10.38 render at 2x + tesseract.js 5.1.1 eng)
---
# C21 — SYE 6490 zyBooks chapter 21 (OCR text)

> Machine OCR of the image-only PDF [[C21.pdf]]. Raw source: do not edit. Figures and quiz selections may be garbled.

```text


===== C21 page 1 =====
11/19/26, 1:37 PM zyBooks
21.1 Enterprise systems engineering
Enterprise systems engineering (ESE) is a multidisciplinary approach combining systems engineering (SE)
and strategic management to address methods and approaches for aligning system architectures with
enterprise business rules and the underlying IT architecture, development and implementation consistent
with enterprise strategic objectives, and the total enterprise system and capabilities, with diverse complex
subsystems. The SE life cycle can be used as a framework for linking outcome-based engineering analysis
and decision making with enterprise strategic objectives, addressing methods and tools for managing
complexity, determining measures of effectiveness, and assessing return on investment from an
engineering perspective. Enterprises are complex having a multiplicity of technical and business
components involved in delivering enterprise capability, as well as methods for modeling and analyzing
their interdependence. Business and technical interdependencies exists among the infrastructure,
computing, applications, services, and end-user environments.
ESE is the approach, principles, and practices having to do with the design, analysis, and operation of an
enterprise, an entity of cooperative people who have a defined social or government purpose. As a system
or family of systems, it is best considered holistically in traditional SE fashion. However, this approach
incorporates people as a component of the system(s) viewed as an agent of change and continual design
evolution. Hence, applying the SE process is important in understanding changing requirements during the
interaction of many social groups in the enterprise during development and use of the product.
ESE is also considered as a specialty of SE that focuses on the enterprise that will contain more than just
the system, but also the people, processes, and environment that the system will operate in. These
enterprises are generally larger scale than just a single system, often involve complex systems that cross
more than the system boundary, and must continually adapt to the operational environment to include
emerging threats, technology improvements, and a change of systems, organizations, and stakeholders
involved in the enterprise objectives. The enterprise may also wish to continually evolve itself, in order to
improve their standing in their respective domain/market, either through integrating or acquiring additional
capabilities, improving shared processes, sharing of information to make more efficient decisions and
systems development, and accommodating evolving user demands of the system and enterprise services
(Stevens 2006).
rp TION 21.1.1: Enterprise systems engineering. []
What are the focuses of enterprise system UJ
engineering (ESE)?
O Systems, partners, employees
O Suppliers, stockholders, tests
O Community, customers, partners
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/21/print mM


===== C21 page 2 =====
11/19/26, 1:37 PM zyBooks

Additional ESE motivations can include the enterprise modifying their vision, goals, and governance of
their current position, as well as adjusting to the political and economic situations. Traditional systems
engineering (TSE) that focuses on a single system may not be adequate to address these enterprise
challenges, due to the lack of additional factors such as people, processes, and technology that would
address these issues (DeRosa, Rebovich, and Swarz 2006).

Enterprises may also adjust to the external environment with their loss in market share due to
competitors’ gains, their own failure to meet their stated goals, or an identification to improve their
position in the market. These three insertion points can help enterprises shape their future direction by
adjusting their ESE approach towards the threats, environments, and their own goals (Rouse 2005).
21.2 Definitions of enterprise systems engineering
There are several definitions of ESE, most of which identify the enterprise as a collection of systems that
have people, processes, and technology that interact within the entire environment to achieve their
objectives. ESE will also work with Complex Adaptive Systems (CAS) that will exhibit emergent behavior or
environmental dependencies, in which case we cannot simply predict a system's performance just
through their individual characteristics, but rather the collection of multiple systems may exhibit an
unpredictable behavior as the systems (and enterprise) will work together to achieve their objectives
(Swarz and DeRosa 2006). Systems within the ESE environment will interact with each other and, based
on the interaction patterns and response to the environment, may produce unpredictable capabilities and
behavior. As the enterprise matures in capability as well as objectives achievement, there may be certain
decision milestones in order to change the systems, people, processes, or technology that contribute
within the enterprise in which to further the enterprise goals. This selection may require some of these
elements be removed and/or other elements be added to the enterprise, mainly in response to the
enterprise goals, external environment, threats or competition, or changing market/user needs.

Stevens (2006) identifies mega-systems that are larger-scale, potentially complex systems that cross
boundaries to achieve a shared objective, which can be drawn to further developing the enterprise
definition. These requirements for the mega-systems are instead a collection of vision statements and
broad architectures rather than a fixed set of artifacts. The mega-system performance depends on the
interaction of the components that make up the system, which may not be initially known or envisioned
when the development process starts. As there may be many components within the mega-system, some
of the traditionally held program boundaries may need to be crossed with these components in order to
achieve the objective, which again may not be known initially or planned when under development.

ESE stakeholders may take the form of customers, suppliers, partners, employees, stockholders, or the
community (Nightingale 2009). There may be different system goals and pressures to perform based on
different stakeholders needs at different times in the systems (and enterprise) life cycle operations. As
imagined with some larger systems and the environment changing due to user demands, the enterprise
may react differently to various stakeholders based on the environment, their competitors, and user
demands. This need for ESE agility to react quickly to the various stakeholder bases can have different
implications on the composition of the enterprise, forcing changes in the system, organization, and
management as discussed above

https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/21/print 2m


===== C21 page 3 =====
11/19/26, 1:37 PM zyBooks

Table 21.2.1 provides a comparison of TSE (Stevens 2006) vs. ESE attributes that can provide some

insight into the differences in which the systems engineer should approach and analyze the enterprise.
Table 21.2.1: Traditional systems engineering vs. enterprise systems
engineering.

TSE ESE

Well-defined boundaries of the system Enterprise will continually incorporate and remove

under development other people, processes, and technologies based on

response to the environment

Reasonably stable operational Environment will be under continual change based on

environment user needs, improved technology, and different user

demands

A set of agreed-to requirements that are | Requirements are broadly stated as vision statements

well defined and stable over time and will evolve over time based on the user demands

and external environment

A set of functions that can be The capabilities and behavior of the enterprise will

decomposed and have an expectation of | emerge dependent on the environment, participants,

the overall behavior of the system and external pressures

A unified management structure The potential for conflicting objectives is high between

different people, organizations, and components

during the enterprise operations’ life cycle
A simplified context diagram of what an ESE engineer should consider is provided in Figure 21.2.1 in order
to address all of the complexities and interdependencies. Some of the questions listed below can help to
expand the ESE context diagram in order to better define the enterprise composition and objectives:

1. What are the most critical stakeholders of the enterprise? If one (or several) were removed or
degraded, would the enterprise still be able to function satisfactorily? What would the end result look
like? Would that be acceptable to the rest of the enterprise stakeholders?

2. What are the most critical interfaces of the enterprise? If these interfaces were altered, how would
that affect the rest of the enterprise? How much of the enterprise would be directly and/or indirectly
affected with the modification of these interfaces? What would the enterprise do in order to
compensate for these changes?

3. What are the threats to the enterprise? Will these threats affect single portions of the enterprise or
multiple areas with the same threat? Are there ways to prevent or harden the enterprise to mitigate
these threats? What would be the impact of the rest of the enterprise if portions were protected?
Would that cause the threats to dissipate or would there be other vulnerable areas in the enterprise?

https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/21/print 3M


===== C21 page 4 =====
11/19/26, 1:37 PM zyBooks
4. What is the "currency" of the enterprise? What inputs are required for portions of the enterprise to

operate properly? Are these inputs compatible with the other portions of the enterprise, or do they

need to be modified to be interoperable? If given different inputs, would the enterprise still function?

How would the behavior and performance change under these new inputs?

Figure 21.2.1: Enterprise systems engineering context diagram.
al condtio™®
gust © wall Competition
ompetitio
peach and &
i hs » > 7
y - oh Partners
x, 8 Fd —
Ee = Enterprises
Enterprise boundary fem uric
d ss
caie®
ote
poet?
21.3 Processes and components of enterprise
systems engineering
Much study has been conducted on the processes and principles that can be used to describe enterprise
behavior and activity. Listed below are some generalized processes and principles, but as with any
enterprise, these would be highly tailorable to the domain, environment, threats, and objectives.
Enterprise processes
DeRosa, Rebovich, and Swarz (2006) developed five key ESE processes that describe the activities that an
enterprise would undertake while in development and execution towards their intended objectives. These
five steps are technology development, capabilities-based engineering analysis, enterprise architecture,
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/21/print 411


===== C21 page 5 =====
11/19/26, 1:37 PM zyBooks
strategic technical planning, and enterprise assessment and analysis. Each of these processes is briefly
summarized below.
Technology development looks at the trends in the current marketplace as well as the research
community in order to identify the current capabilities as well as future opportunities. These new
capabilities can be assessed in their ability to operate with existing enterprise capabilities and
technologies in order to determine the best mix of the enterprise capabilities for the current and future
situation.
Capabilities-based engineering analysis looks at the capabilities of the enterprise in a holistic view and not
focusing on a single system. From here, the stakeholders can determine their existing capability, and look
to the future for their desired capabilities, and how portions of the enterprise need to mature and evolve to
achieve their goals. This may require improvement to existing parts of the enterprise, removal of other
parts, or forming new partnerships in order to achieve the capability. This planning and goal setting is
typically done via an integrated and time-phased roadmap to show the evolution of the enterprise. Sitton
and Reich (2015) emphasize focusing on the cross-enterprise operational processes, as they argue this
may allow the evaluation of requirements conflicts between systems, allowing compromises to emerge.
Enterprise architectures describe the components of the enterprise as well as their roles and relationships
with internal and external parts of the enterprise. These architectures may need an interdisciplinary
perspective in order to properly capture the aspects of the enterprise, to include uncertainties, dynamics
(social and cultural), and investment. These architectural models will likely undergo a continual
modification to reflect changes in the architecture or operational environment. Sitton and Reich's (2015)
studies on enterprise architecture lead to the conclusions that because the systems and networks in the
enterprise already exist, their developments are unsynchronized with each other, leading to a dynamic
architecture. They conclude that it will be difficult to plan enterprise architectures like a single system, as
there is less control over the individual systems and their capabilities. They suggest a new methodology
toward management of the unsynchronized elements within the enterprise
Strategic technical planning helps to plan the needed initiatives in order to reach the desired enterprise end
state. The planning starts by baselining the enterprise to account for the current state, then modifying the
baseline to arrive at the grand vision, and finally simplifying the steps to create a shared image of the
enterprise, so it is easily understood, believed, and accepted by stakeholders in the enterprise.
Enterprise analysis and assessment helps to select the options that the enterprise can take when
approaching the grand vision. Use of modeling and simulation can assist the stakeholders in evaluating
the enterprise behavior and various outcomes as multiple permutations of the components of the
enterprise are modified. The use of "what-if" scenarios is relied upon to explore this multidimensional
tradespace of the enterprise in order to determine what parts of the enterprise need to be added, modified,
or removed. Martin (2010, 2011) studies the ESE processes and argues that the use of business school
portfolio analysis can help the enterprise to determine the optimal mix of assets and capabilities. This
portfolio approach can help to combine different platforms, facilities, and policies to achieve the enterprise
objectives. Using resource allocation principles can also help determine the distribution of resources such
as systems, people, facilities, and funding to help address shortfalls and areas within the enterprise that
require additional attention.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/21/print 511


===== C21 page 6 =====
11/19/26, 1:37 PM zyBooks
Enterprise principles
Nightingale (2009) lists seven principles of enterprise thinking that are complementary to the five ESE
processes listed above, which are summarized. The first principle is to adopt a holistic approach to
enterprise transformation, so as to consider the various life cycle processes, leadership processes, and
enabling processes (e.g. funding) that may suboptimize systems to ensure that the enterprise will
improve. The second principle is to identify relevant stakeholders and understand what they value from the
enterprise, so as to focus on the desired capabilities of the enterprise. The third principle focuses on the
enterprise effectiveness over its efficiency in order to first achieve the objectives. The fourth principle
focuses on the internal and external enterprise interdependencies in order to determine which controls
and processes are under control and which are dependent on external entities. The fifth principle ensures
stability and flow within and across the enterprise, which can help formulate a baseline of the current state
of the enterprise and then measure where improvements could be made. The sixth principle encourages
leadership to support and drive enterprise behaviors in order to attain buy-in from within the enterprise and
to seek improvement at the micro level to help better the enterprise. The last principle is to emphasize
organizational learning in order to engage the enterprise at all levels in order to continually experiment and
gain deeper insights to encourage transformation of the enterprise
PARTICIPATION Co Le .
| Ji 21.3.1: Risk mitigation []
Which statement regarding the seven ESE UJ
principles is correct?
The fourth principle focuses on
oO internal and external
inadequacies to determine
controls and processes.
o The fifth principle encourages
instability across the enterprise.
o The second principle identifies
relevant stakeholders.
Enterprise management
The modern enterprise, whether commercial or government, may have developed a strategic plan with
organizational leadership focused on specific outcomes and directions moving forward. The ESE context
for successful systems development expects the SE project leadership to be aligned and contributing to
the goals of the organization:
+ Be connected and fully utilize the enterprise net-centric infrastructure.
+ Help grow and transform the employees for future enterprise endeavors.
* Provide early identification of resources needed for the project and benefit to the enterprise.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/21/print 6/1


===== C21 page 7 =====
11/19/26, 1:37 PM zyBooks
* Share SE and project knowledge gained to enhance future successes.
+ Seek to develop and share processes, software, and capabilities across the enterprise:
* Encourage high team performance and stakeholder appreciation.
21.4 Enterprise systems engineering applications
to domains
An ESE will span multiple domains and may require a different approach to successfully achieve the
enterprise objectives. Listed are some enterprise examples on where ESE principles could be applied.
Some representative industries and elements could apply the ESE principles. The aerospace industry
contains multiple stakeholders (such as industry, government, and regulations) in order to reduce costs
and cycle times. The healthcare industry looks at the interdependencies between other hospital units in
order to address overcrowding in the emergency departments. The automotive industry exchanges
information across functional units while developing cars to reduce their development time. The US
government looks to share an enterprise strategic vision that prioritizes selected projects in order to
improve mission effectiveness.
Pennock and Rouse (2014) look at the challenges of modeling enterprise systems and identify some
example issues that require analysis and further insight into the details of each system and process in
order to estimate the enterprise behavior and end state when the issue is addressed. The first example is
addressing counterfeit parts in the defense industry, requiring the modeling of the supply chain, supplier
economics and values, and the system assembly networks and controls. The second example is the
congestion pricing of employing selected transportation technologies, where the transportation
ecosystem networks, flows, and driver behaviors and decisions will assist in evaluating the transportation
enterprise performance. The third example is urban resilience and the evolution of the urban ecosystem
while accounting for the networks and flows of energy, water, and people, as well as accounting for
residents’ perceptions, expectations, and decisions. These exemplars can be analyzed using the ESE
processes and principles to set the enterprise objectives and to understand and guide the development of
the elements, relationships, and resources to achieve the objectives.
PARTICIPATION . .
| ACTIVITY 21.4.1: ESE applications. []
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/21/print 7


===== C21 page 8 =====
11/19/26, 1:37 PM zyBooks
Which of the statements below is a function UJ
of ESE application?
0 Addressing power output in the
urban ecosystem
o Addressing counterfeit parts in
the defense industry
o Addressing driver comfort during
transit
As shown in the above examples, the applicability of ESE processes and principles may need to become
tailored to the specific domain and the challenges that it presents. There may be some utility in deriving
lessons learned and best practices from a previous ESE application and transplant that to a different
domain, but caution must be made to ensure that the approach takes into consideration the sensitivities
and nuances that each domain must require.
21.5 Challenges to enterprise systems
engineering
The ESE engineer will undoubtedly encounter challenges to the enterprise as it moves from one phase to
another in search of reaching its objectives. Some setbacks may be out of its control such as emergent
threats, competition, or changing user needs. Other elements may be in its control such as the
identification of deficient, inferior, or outdated elements of the enterprise that is dragging down the
enterprise performance. Rouse (2005) lists several strategic challenges that enterprises may encounter:
growth, value, focus, change, future, knowledge, and time
Other challenges may be that the enterprise may intend to set objectives, but the different elements within
the enterprise may not be optimized or configured to achieve these objectives, due to external
competitors, the external environment, external user demands/needs, or lack of synergistic effects within
the enterprise. As some of the elements inside the enterprise may not be controlled or influenced, there
may be some second-order effects that prevent the attaining of these objectives.
SE development in the enterprise context can then bring about unforeseen risks and opportunities. The
scales of change across the enterprise and the various new systems can create conflicts that must be
resolved by enhanced communications and boundary resolution. The enterprise hierarchies can be
addressed by accepting some risks to accommodate new opportunities and obtain improved system
performance.
Opportunities may develop when the ESE engineer anticipates social or military needs and facilitates
developing an environment where enterprise capabilities exist and where system products could be
produced by the organization. Systems thinking and holistic enterprise perspectives are the domain of the
systems engineer where significant changes can be taken to an advantage.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/21/print 8M


===== C21 page 9 =====
11/19/26, 1:37 PM zyBooks
The ESE engineer will have challenges to recognize how the elements of the enterprise work together as
well as with the external forces and understanding what may have the largest impact on the enterprise to
help attain the system objectives. Sometimes this may not occur in the short term, but needing a longer-
term approach toward enterprise operations, allowing the competition and market forces help drive it
toward the desired objectives.
Other challenges that the ESE engineer may have to encounter are the external forces that the enterprise
may not have any control over. One significant element may be the shifting user demands, or how the
enterprise capability is envisioned to be used, which may be different than the original design and
development approach. Through understanding of the technologies (current and future), as well as
anticipated user demands, can the ESE engineer hope to guide the direction of the enterprise to account
for the projected future demands and position. As the enterprise works with a longer timeframe (years to
multiple years), this envisioned trajectory of the enterprise position may be more difficult to predict
successfully without course corrections.
PARTICIPATION .
| PARC 21.5.1: Challenges to ESE. []
Which is an example of an ESE challenge? UJ
o External forces that the SE has no
control over
o Assuming that one has control
over user needs
o A focus on first-order effects of
the enterprise to keep it simple
21.6 Summary
Enterprise systems engineering
ESE can be described as the people, processes, and technology that interact within their environment to
achieve the enterprise objectives. As the enterprise matures, components of the enterprise may be subject
to addition, modification, or removal based on the external environment and other influences.
Processes and components of ESE
The ESE processes can include:
+ Technology development
+ Capabilities-based engineering analysis
https://leam. zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/21/print 9


===== C21 page 10 =====
11/19/26, 1:37 PM zyBooks
* Enterprise architecture
+ Strategic technical planning
* Enterprise assessment and analysis
21.7 Problems
RK, EXeRciSE | 21.7.1 ®
(a) Given an enterprise to provide homeland security to a nation, what external entities and concerns
would affect the enterprise? What other elements would the enterprise want to collaborate with?
Utilize a context diagram to assist development of your enterprise concept.
Ry EXERCISE = 21.7.2 ®
(a) When considering modification of the public transportation enterprise for a large metropolitan
region, the ESE engineer is tasked to develop a set of enterprise objectives. Who would the
engineer first consult for developing these objectives? What types of information would they ask
for? What are some examples of these objectives?
RK, Exercise | 21.7.3 @
(a) We are evaluating new technologies for agricultural enterprises for efficient production and
transportation of goods within our ecosystem. What types of technologies would be viewed first?
How would we evaluate the technologies and determine if they were a good fit within the
enterprise?
Ry EXERCISE | 21.7.4 ®
(a) A manufacturing enterprise in the United States will integrate its existing capability with another
enterprise in Europe. What should the ESE engineer do to understand the interfaces and
relationships between the enterprises? How would evaluation of these capabilities be performed?
What would some of these look like?
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/21/print 10/11


===== C21 page 11 =====
11/19/26, 1:37 PM zyBooks
Ry EXERCISE = 21.7.5 ®
(a) An automotive manufacturing enterprise has some legacy and new systems for consideration.
How would the ESE engineer evaluate which ones should remain within the enterprise and which
ones should be removed?
21.8 References
DeRosa, J.K., Rebovich, G. Jr. , and Swarz, R.S. (2006). An enterprise systems engineering model. INCOSE
International Symposium 16 (1): 1425-1433.
Martin, J.N. (2010). An enterprise systems engineering framework. INCOSE International Symposium 20
(1): 243-265.
Martin, J.N. (2011). Transforming the enterprise using a systems approach. INCOSE International
Symposium 21 (1): 1336-1355.
Nightingale, D. (2009). Principles of enterprise systems. Proceedings of the Second International Symposium
on Engineering Systems MIT, Cambridge (15-17 June 2009).
Pennock, M.J. and Rouse, W.B. (2014). The challenges of modeling enterprise systems. Proceedings of the
4th International Engineering Systems Symposium, Hoboken, NJ (8-11 June 2014).
Rouse, W.B. (2005). A theory of enterprise transformation. Systems Engineering 8 (4): 279-295.
Sitton, M. and Reich, Y. (2015). Enterprise systems engineering for better operational interoperability.
Systems Engineering 18 (6): 625-638.
Stevens, R. (2006). Engineering enterprise systems: challenges and prospects. Presentation at 13th Annual
Defense Analysts Seminar, Seoul, Korea (April 2006).
Swarz, R.S. and DeRosa, J.K. (2006). A framework for enterprise systems engineering processes.
Proceedings of International Conference on Software and Systems Engineering, Paris, France (5-7 December
2006).
Further reading
Giachetti, R. (2016). Design of Enterprise Systems: Theory, Architecture, and Methods. CRC Press
Rebovich, G. Jr. and White, B.E. (eds.) (2016). Enterprise Systems Engineering: Advances in the Theory and
Practice. CRC Press.
Sage, A.P. and Rouse, W.B. (eds.) (2009). Handbook of Systems Engineering and Management, 2e. Wiley.
Shortell, T.M. (ed.) (2015). INCOSE Systems Engineering Handbook: A Guide for System Life Cycle Processes
and Activities, 4e. Wiley.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/21/print 1M

```
