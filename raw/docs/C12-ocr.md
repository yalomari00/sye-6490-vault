---
type: raw
source: raw/docs/C12.pdf
created: 2026-11-19
method: OCR (pdfjs-dist 4.10.38 render at 2x + tesseract.js 5.1.1 eng)
---
# C12 — SYE 6490 zyBooks chapter 12 (OCR text)

> Machine OCR of the image-only PDF [[C12.pdf]]. Raw source: do not edit. Figures and quiz selections may be garbled.

```text


===== C12 page 1 =====
11/19/26, 1:34 PM zyBooks
12.1 Risk management in the SE life cycle
Risk management may be applied to all phases in the systems engineering (SE) life cycle, as the systems
engineer must remain cognizant of how the realization of risks may influence the system's requirements,
design, testing, and operations. This chapter introduces the risk consideration, assessment, and mitigation
needed to provide decision makers and engineers the insight into alternative paths in order to successfully
develop the system concept throughout the life cycle.
This chapter is concerned with typical sources of risks encountered in the early phases of developments
of complex systems and methods for their mitigation. Risk assessment is an activity in which risks are
identified and their magnitude assessed, and in risk mitigation, where the potential damage to the
development is eliminated or reduced.
PARTICIPATION Di
Jr 12.1.1: Risk management. []
What should be considered regarding risk J
management?
o Risk management can influence a
system's paint scheme.
Risk management cannot
QO influence a system's
requirements.
oO Risk management can influence
system testing.
12.2 Risk management
The development of a new complex system by its nature requires acquiring knowledge about advanced
but not fully developed devices and processes so as to wisely guide the system design to a product that
performs its intended mission reliably and at an affordable cost. At every step, however, unpredictable
outcomes can be encountered that pose risks of performance shortfalls, environmental susceptibility,
unsuitability for production, or a host of other unacceptable consequences that may require a change in
course with impacts on program cost and schedule. One of the greatest challenges to SE is to steer a
course that poses minimum risks while still achieving maximum results.
At the outset of the development, there are uncertainties and hence risks in every aspect. Are the
perceived operational requirements realistic? Will they remain valid throughout the new system's
operational life? Will the resources required to develop and produce the system be available when needed?
https://leam. zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/12/print 1126


===== C12 page 2 =====
11/19/26, 1:34 PM zyBooks

Will the advanced technology necessary to achieve the required operational goals perform as expected?
Will the anticipated advances in production automation materialize? Will the development organization be
free from work stoppages?

It is the special task of SE to be aware of such possibilities and guide the development so as to minimize
(mitigate) their impact if and when they may occur. The methodology that is employed to identify and
minimize risk in system development is called risk management. It has to begin at the outset of the
system development and progress throughout its duration

Risk reduction through the system life cycle

Reducing program risks is a continual process throughout the life cycle. For example, the needs analysis
phase reduces the risk of embarking on the development of a system that does not address vital
operational needs. The concept exploration phase reduces the risk of deriving irrelevant or unrealistic
system performance requirements. And the system definition phase selects a system concept that utilizes
technical approaches that are neither excessively immature nor unaffordable, but rather one that has the
best chance of meeting all system goals.

Figure 12.2.1 is a schematic representation of how the program risk of a hypothetical system
development (in arbitrary units) decreases as the development progresses through the phases of the life
cycle. The abscissa is time, sectioned into the phases of system development. In the same figure is
plotted a curve of the typical relative effort expended during each phase.

Figure 12.2.1: Variation of program risk and effort throughout system
development.
Relative development effort
Program risk
= N
\
\
\
N
N
N
iS
pi a
, mp
> ~
~
N
%
~
N -~
Needs Concept Concept Advanced Engineering Integration and
analysis exploration definition development design evaluation | roduction

https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/12/print 2/26


===== C12 page 3 =====
11/19/26, 1:34 PM zyBooks
The descending risk curve conveys the fact that as development progresses, uncertainties (unknowns),
which constitute risks of unforeseen adverse events, are systematically eliminated or reduced by analysis,
experiment, test, or change in course. A variant of this curve is referred to as the "risk mitigation waterfall"
(Figure 12.2.2). The ascending effort curve represents the stepwise increases in the costs of succeeding
phases of system development, showing the progression of activity from conceptual to engineering to
integration and evaluation.
Figure 12.2.2: Example of a risk mitigation waterfall chart.
F=
k=
Je =
3 3
3 8 ea
2 = — orn al experiments and cc : !
[1 Perform trade-offs
z
3 1]
rel System testing
\/ \/
Advanced Engineering Integration and ,
development design evaluation Production
Figure 12.2.7 is intended to illustrate several key principles:

1. As the development progresses, the investment in program effort typically rises steeply. To maintain
program support, the risk of failure must be correspondingly reduced so as to maintain the financial
risk at reasonable levels.

2. The initial stages in the program produce major reductions in risk, when the basic decisions are
made regarding the system requirements and the system concept. This demonstrates the
importance of investing adequate effort in the formative phases.

3. The two phases that typically produce the greatest risk reduction are concept exploration and
advanced development. Concept exploration provides a solid conceptual basis for the system
approach and architecture. Advanced development matures new advanced technologies to ensure
their meeting performance goals.

4. By the time the development is complete and the system is ready for production and distribution, the
residual level of risk must be extremely low if the system is to be successful.

Components of risk management

Risk management is formally recognized in SE standards, and especially in government acquisition

programs. Each program is expected to prepare a risk management plan. The Department of Defense
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/1 2/print 3/26


===== C12 page 4 =====
11/19/26, 1:34 PM zyBooks

(DoD) expects risk management for a major system to have its own organization, staffing, database,

reporting, independent review, and to extend to all phase of program development, production, operation,

and support. A detailed description of risk management as defined by the DoD (2006) is contained in the

Risk Management Guide for DoD Acquisition published by the Defense Acquisition University.

The DoD Risk Management Guide divides the subject of risk management into risk planning, risk

assessment, risk prioritization, risk handling, and risk monitoring. The discussion to follow will combine

these into two categories: risk assessment, which will include risk planning and prioritization and risk
mitigation, which will include risk handling and monitoring. The subject of risk planning is addressed by
the risk management plan, which is part of the systems engineering management plan (SEMP).

PA eIATION 12.2.1: Components of risk management. []
What are the components of risk OJ
management?

Risk assessment includes risk
O planning, and risk mitigation

addresses risk prioritization.

Risk assessment includes risk
O monitoring, and risk mitigation

addresses risk planning.

Risk assessment includes risk
O planning, and risk mitigation

addresses risk handling

Risk assessment

The general process of risk assessment is inherent in all decisions involving prospective uncertainty. Risk

assessment is used to eliminate alternative concepts that are overly dependent on immature

technologies, unproven technical approaches, or other ambitious advances that do not appear to be
warranted by their projected benefits compared to the uncertainty of their realization.

In the advanced development phase, risk assessment will be seen to be a useful approach to the

identification and characterization of proposed design features that represent a sufficient development

risk (i.e. likelihood of failing to meet requirements), and significant program impact to warrant analysis
and, if necessary, development and test. Thus, risk assessment identifies the weakest and most uncertain
features of the design and focuses attention on means for eliminating the possibility that these features
will present complications and require design changes during the subsequent phases of development.

Once the system components possessing questionable design features have been identified, the task of

SE is to define a program of analysis, development, and test to eliminate these weaknesses or take other

action to reduce their potential danger to the program to an acceptable level. In this process, the method

https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/12/print 4126


===== C12 page 5 =====
11/19/26, 1:34 PM 2zyBooks
of risk assessment can be of further value by providing a means for determining how to best allocate
available time and effort among the identified areas of risk. For this purpose, risk assessment can be
applied to judge the relative risks posed by the design features in question.
To compare the potential importance of different sources of program risk, it is necessary to consider two
risk components: the likelihood that a given component will fail to meet its goals and the impact or
criticality of such a failure to the success of the program. Thus, if the impact of a given failure would be
catastrophic, even a low likelihood of its occurring cannot be tolerated. Alternatively, if the likelihood of
failure of a given approach is high, it is usually prudent to take a different approach even if its impact may
be low but significant.
These risk components are often displayed in the form of a "risk cube" typically of three or five
dimensions. The five dimension cube is shown in Figure 12.2.3, and the three dimension cube is discussed
below. Since the probabilities are usually qualitative in nature, experienced judgment is needed to develop
an informed assignment of risk. The relative nature is also important to understand since work in
foundational research areas is naturally more risky than work that is developing a system to well-defined
specifications. The risk tolerance of customers will also vary by domain and experience.
Figure 12.2.3: An example of a risk cube display.
Derived from:
Risk Management—A Process Overview by Bob Skalamera 5 [TT]
What is the likelihood the risk will happen? 3 4 HEE
Ami
Fol lo
1 Not likely ...Will effectively avoid or mitigate this risk Low
iB based on standard practices 1 HER
8] 2 Low likelihood | ...Have usually mitigated this type of risk
= with minimal oversight in similar cases 1 2 3 4 5
X 3 Likely ...may mitigate this risk, but workarounds
= will be required Consequences
4 Highly likely ...cannot mitigate this risk, but a different
approach might
5 Near certainty ...cannot mitigate this type of risk; no
known processes or workarounds are
available
Given the risk is realized, what would be the magnitude of the impact?
1 Minimal or no impact Minimal or no impact Minimal or no impact
@ 2 Minor performance shortfall, Additional activities required; Budget increase or unit
2 same approach retained able to meet key dates production cost increase <1%
§
4 3 Moderate performance shortfall, | Minor schedule slip; will miss Budget increase or unit
2 but workarounds available needed dates production cost increase <5%
8 4 Unacceptable, but workarounds | Project critical path affected Budget increase or unit
available production cost increase <10%
5 Unacceptable; no alternatives Cannot achieve key project Budget increase or unit
exist milestones production cost increase >10%
https://learn. zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/12/print 5/26


===== C12 page 6 =====
11/19/26, 1:34 PM zyBooks
Risk likelihood: probability of failure.
There are too many uncertainties to be able to compute a numerical value for the likelihood that a specific
program goal will be achieved, and hence it is not useful to attempt to quantify risks beyond a relatively
rough measure to assist in their relative prioritization.
In the case of unproven technology, it is possible to estimate very roughly the relative degree of maturity
from the engineering status of the technology. This may be carried out by identifying one or more cases
where the technology is used in connection with a similar functional application and determining its level
of development (e.g. in the range from a laboratory design, to an experimental prototype, to a qualified
production component). High, medium, and low risk is about as fine a scale as is normally useful. Beyond
that, it is good practice to rank order the parts of the system that appear to be risky and concentrate on
the few that are judged to be most immature and complex. If the candidates are numerous, it may be a
sign that the entire system design approach is too ambitious and should be reconsidered.
Risks associated with highly complex components and interfaces are even more difficult to quantify than
those using advanced technology. Interfaces always require special attention, especially in human-
machine interactions. The latter always warrant early prototyping and testing. Here again, rank ordering of
the relative complexity is an effective way of prioritizing the effort required for risk management.
The prioritization of software risks is again a matter of judgment. Real-time programs with numerous
external interrupts always require special attention, as do concurrent processes. New or significantly
altered operating systems can be particularly complicated. Programs with high logic content tend to be
more likely to malfunction as a consequence of undetected faults than those that are largely
computational
Table 12.2.1 lists some of the considerations discussed above in arriving at a general prioritization of risk
probabilities.
Table 12.2.1: Risk likelihood.
Risk likelihood Design status
High
« Significant extension from past designs
* Multiple new and untried components
« Complex components and/or interfaces
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/12/print 6/26


===== C12 page 7 =====
11/19/26, 1:34 PM zyBooks
Risk likelihood Design status
+ Marginal analytical tools and data
Medium
+ Moderate extension from past designs
+ Components complex but not highly stressed
+ Analytical tools available
Low
+ Application of qualified components
+ Components of medium complexity
+ Mature technologies and tools
Risk criticality: impact of failure.
It was stated earlier that the seriousness of the risk of a particular failure might be considered in terms of
two factors - the likelihood that a failure will occur and the criticality of its impact on the success of the
program. In a semiquantitative sense, the seriousness of the risk can be thought of as a combination of
those two factors.
As in the case of risk likelihood, there is no accepted numerical scale for risk criticality, and one may
consider the same relative levels as those for likelihood: high, medium, or low. Some agreed-upon
definitions need to be assigned to these levels, such as those listed in Table 12.2.2.
Table 12.2.2: Risk criticality.
Criticality System impact Program impact
High
* Major degradation in performance * Major increase in cost and/or
(50-90%) schedule (30-70%)
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/12/print 7/26


===== C12 page 8 =====
11/19/26, 1:34 PM zyBooks
Criticality System impact Program impact
¢ Serious safety problem ¢ Production cutbacks
Medium
« Significant degradation in Significant increase in cost and/or
performance (10-50%) schedule (10-30%)
¢ Short losses of operability * Intense reviews and oversight
* Costly operational support * Production delays
Low
* Minor degradation in performance * Minor increase in cost and/or
(<10%) schedule (<10%)
¢ Occasional brief delays ¢ Vigorous reviews and oversight
* Increased maintenance
The middle column of the table lists expected impacts on system operation if the system component at
risk failed to perform its function. The right column lists the types of impacts on the overall program that
could be expected if the system component was discovered to be faulty late in development and indicates
the likely effects on the program.
While some SE textbooks advocate the derivation of an overall risk factor by assigning numerical values to
the estimates of risk likelihood and risk criticality and taking their product, the disadvantages of this
practice are believed to outweigh the presumed advantage of a seemingly simple single risk factor. In the
first place, assignment of numerical estimates creates the illusion of quantitative knowledge, which has no
real basis. In the second place, combining the two indices into one has the effect of diminishing the net
information content, as was noted in connection with combining figures of merit of individual parts of the
system into a single score. Accordingly, it is recommended that the individual ratings be retained as
abstractions, such as high, medium, and low, and the two components retain their identity, such as
medium-low, and so on.
In connection with the criticality scale, the highest level of criticality listed in Table 12.2.2 stops short of
including the case of near total loss in system performance resulting in mission failure. Such an
eventuality would likely risk program cancellation, and as such would be considered unacceptable. This
implies that design risks of this degree of criticality would not be considered as feasible options.
Role of systems engineering.
The task of risk assessment (and the subsequent task of risk management) is clearly the responsibility of
SE. This is because the judgments that are involved require a breadth of knowledge of system
characteristics and the constituent technologies beyond that possessed by design specialists, and also
because judgments of risk criticality are at the system and program level. The process of risk assessment
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/12/print 8/26


===== C12 page 9 =====
11/19/26, 1:34 PM zyBooks
thus helps the systems engineer to identify the system features that need to be most thoroughly
understood and raised to a level of design maturity suitable for full-scale engineering.
Risk mitigation
The most common methods of dealing with identified program risks are the following, listed in order of
increasing seriousness of the perceived risk:
1. Intensified technical and management reviews of the engineering process.
2. Special oversight of designated component engineering.
3. Special analysis and testing of critical design items.
4. Rapid prototyping and test feedback.
5. Consideration of relieving critical design requirements.
6. Initiation of fallback parallel developments.
Each of the above methods is briefly described below.
Technical and management reviews.
Formal design reviews may address entire subsystems, but the depth of coverage is mainly on design
aspects considered of greatest importance. It is the responsibility of SE to ensure that the significant risk
items are fully presented and discussed so that special management attention and resources may be
directed to issues warranting additional effort. The aim should be to resolve problems at the earliest
possible time, so full disclosure of experienced or anticipated difficulties is essential.
Oversight of designated component engineering.
Regularly scheduled design reviews are neither frequent enough nor detailed enough to provide adequate
oversight of known design problem areas. Each designated problem area should be assigned a special
status, subjected to appropriately frequent reviews, and overseen by designated senior design and
systems engineers. Where appropriate, outside consultants should be engaged in the process. A risk
mitigation plan should be prepared and tracked until the problem areas are resolved.
Special analysis and testing.
For components whose design involves issues not resolved in the advanced technology phase, additional
analysis and, if necessary, fabrication and test should be carried out to obtain sufficient design data to
validate the technical approach. This will require assigning additional resources and modifying the
engineering schedule to accommodate the results of such analysis and testing.
Rapid prototyping.
For unproven components for which analysis and limited testing cannot adequately validate the design, it
may be necessary to construct and test prototypes to ensure their validity. Such action would normally be
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/12/print 9/26


===== C12 page 10 =====
11/19/26, 1:34 PM zyBooks

taken in the advanced technology phase, but sometimes the problem is not recognized at that time and in
other cases, the action fails to resolve the problem.

Relief of excessive requirements.

Experience has shown that attempting to meet all initially posed requirements often fails to achieve a
practical overall solution and requires adjustment of some performance or compatibility requirement. This
possibility should be explored whenever efforts fully to meet a requirement result in a solution that is
inordinately complex, costly, unreliable, or otherwise undesirable from a practical standpoint. This problem
is uniquely a task for SE, since all factors of performance, cost, and schedule need to be considered
together. It is an option that should be invoked only in exceptional cases, but neither should it be put off
until excessive resources and time have been committed to vain efforts to fulfill the requirement.

Fallback alternatives.

The development of alternative design approaches is most appropriate for components using new
technology whose successful development cannot be fully assured. In such cases, adequate alternative
approaches should be established during the advanced development phase to serve as fallbacks in the
event that the new designs do not fulfill expectations. Such fallback alternatives almost always result in
reduced performance, greater cost, or some other perceived deficiency compared with the selected
approach, but are more conservative in their design and hence more certain to succeed.

It happens not infrequently that the engineering design phase begins before a clear resolution is reached
as to the ultimate success of a given technical approach, and hence before a final decision as to whether
or not to fall back to a more conservative alternative. In such cases, an expedited program to reach such a
decision by further development, analysis, and test must be invoked. Again, the decision is one for SE.
Often the choice also involves reexamination of the initial requirements, as discussed in the previous
paragraphs.

The above methods may be applied singly, but most often work best in combination. Their oversight is a
program manager's responsibility and their planning and direction are a SE function

PARTICIPATION Lo Le .

ACTIVITY 12.2.2: Risk mitigation. []
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/12/print 10/26


===== C12 page 11 =====
11/19/26, 1:34 PM zyBooks
Which statement is correct about common OJ
methods for dealing with program risks?
0 Prototyping can provide sufficient
oversight
oO Fallback alternatives can
construct and test prototypes.
Special analysis and testing
O should be carried out to obtain
sufficient design data.
Risk management plan
The importance of the actions described above to the overall success of a system development requires
that it be part of the overall program management process. To this end, a formal risk management plan
should be developed and progressively updated, in which mitigation is a major part.
For every significant risk, there should be a plan that minimizes its potential impact through specific
actions to be taken, either concurrently with the engineering or to be invoked should the anticipated risk
materialize. The formulation of such a plan must be predicated on the objective of minimizing the total
expected program cost, which means that the planned activities to contain program risks must not be
more costly than the expected impact of the risks, should they eventuate. For items for which a fallback
approach is to be developed, the plan should define the conditions under which the backup will be
activated, or if activated at the outset, how far it is to be carried in the absence of evidence that the main
approach will prove unsatisfactory. An example of a risk plan work sheet is pictured in Figure 12.2.4.
Figure 12.2.4: Sample risk plan work sheet.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/12/print 11/26


===== C12 page 12 =====
11/19/26, 1:34 PM zyBooks
Risk Title: Project Name:
Risk owner; Last Updated:
Team:
Date Submitted:
Description of Risk: Place X, 1,2; ... inthe
Risk Type: appropriate cells
[J Technical 5 [T]
Statement of Basic Cause: 4 PST1
EE BEEm
m| cad 2 id Ii 1a?
a= 1
Consaquence if isk is Realized: [7 other: |
1s 4s
Consequences
Risk Reduction Plan
Action / Milestone Event: Date Success Criteria Risk level Gomments
if Sueeasstul
5 Cc
i
2.
3
4.
12.3 Risk traceability/allocation
Risks, similar to other SE aspects, should be allocated and traced to other SE artifacts, in order to keep an
up-to-date accounting of where the risk status lies as well as how it can influence both the requirements,
design, testing, and ultimately the operations of the system concept. This section will describe an
approach toward traceability to different artifacts.
Risk trace to requirements
Requirements may be evaluated and developed throughout the SE life cycle, and may be responsive to
risks in the event that environmental, threat, systemic, or other risk factors may influence the ability for the
requirement to be executable. As the SE team develops the requirements, a means of monitoring the risks
during systems development should be implemented, so as to reconsider the requirements in case the
risk emerges as valid. A form of configuration control and periodic updates of risks and requirements
should be able to keep pace with requirements development.
Risk trace to design
The designers will obviously be attuned to changes in risks, particularly as they are performing the
development of the design. Risks that may influence the design can include (but not limited to): risk in the
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/12/print 12/26


===== C12 page 13 =====
11/19/26, 1:34 PM zyBooks
manufacturing facility, supply chain, manufacturing quality issues, labor supply, subcontractor issues,
environmental variations during manufacture, integration, compatibility, etc. Designers may consider the
impact of these risks on the development cycle of the system and seek alternatives or other mitigations
for achieving the design.
Risk trace to testing
Testers may experience risks during their phase of testing. Some factors may be within their control (test
article, test equipment, data analysis, test personnel, test users, etc.), and some may be outside their
control (natural environmental conditions or interference, background traffic if needed, etc.). Some may
also be programmatic such as scheduling test range times, test assets, coordination with other
organizations involved in the test.
Testing execution and analysis may also experience some form of risks in terms of data collection, timely
analysis, collection at the correct format/periodicity to enable analysis, etc. Test personnel may also
perform various mitigations or alternatives when risks are encountered, which may include delaying the
test, modifying the test objectives, partial test execution, etc.
Allocation of risks
Risks may be mapped to portions of the system. There may be differing strategies toward allocating risks
within the system: one could place more risks on a small portion of the system, and expend additional
attention on this high-risk area, such as increasing redundancy of components, or incorporating additional
logics within the component operations. Another strategy could spread around risks within the system, so
as to not exceed a predefined level of risk within the system, hoping that a lower probability of occurrence
may improve the system risk potential. This strategy may depend on the risk tolerance strategy of the
program office and customer.
PARTICIPATION Lo N
ACTIVITY 12.3.1: Risk traceability. []
Which statement regarding risk traceability UJ
is correct?
0 Risk trace to design links to the
requirements.
oO Risk trace to testing links to test
articles and test equipment.
o Risk trace to requirements links to
test articles and test equipment.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/12/print 13/26


===== C12 page 14 =====
11/19/26, 1:34 PM zyBooks
12.4 Risk analysis techniques

The systems engineer may need to evaluate and analyze the impact of how the values in their risk cube

may be quantified and a proposed process to calculate the likelihood and impact to the system concept.

Calculating the risk likelihood

How does one identify the likelihood of a risk occurring? We may look at this in several perspectives on

how part of a system can fail. It may be the physical failure or degradation of the component, where we

may use the probability of failure (Pfa, measured in probability) or time to failure (measured in hours).

Another means of failure may be the lack of interoperability between components, subsystems, or

systems, where the subsequent activity may not be executed. If there are many interfaces, then the

probability may be independently calculated by: (1 - Pi), where Pi = the probability of an individual activity
failing, and N = the number of interfaces that the system must perform in order to successfully execute
the chain of activities. Another means of failure may be the lack of understanding within the system's
activities, which may occur during the interfacing of information, which may include human interpretation,
and not the data exchange between systems. Another means of failure may be the lack of trust in the
system to accomplish the intended objective, which may require a scale to measure the level of trust in the
system. The last approach may be to calculate the times that the activity occurs within a sequence of
activities, such as within a use case. For this purpose, we examine a chain of events that must occur
within a healthcare facility to successfully execute the new patient processing system. In this chain, there
are N independent events that must occur throughout the processing. If we look at the specific processing
interaction between patient and processing desk, we find there are X1 events, which provides an X1/N
chance of occurrence if the risk occurs.

Te eAATION 12.4.1: Calculating the risk likelihood []
Which statement is correct regarding risk OJ
likelihood for the equation probability = (1 -

PIN
o Pi is the probability of an
individual activity failing.
o Pi is the probability of
simultaneous activities failing.
O Nis the number of activities.

Calculating the risk impact

We may also be able to quantify the impact to the entire system based on the risk occurring. In order to do

this, we may need to examine independent activities/interfaces first that occur within a chain of events to

https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/12/print 14/26


===== C12 page 15 =====
11/19/26, 1:34 PM zyBooks

describe our system operations. We again refer to the patient processing chain of activities, with N events

and interfaces that must occur to successfully process the patient. The SE must also determine the

overall contribution of each of the activities to the entire chain of events: does the failure of a single
activity make the entire chain obsolete or defunct? Or does it degrade it by a certain percentage, and if so,
how much?

A notional example is provided to show the functions (F1-F7) that a patient may take while being treated

at a healthcare facility that rely on components (C1-C9), while executing the entire process (M1) of serving

patients, as shown in Table 12.4.1. The functional/component status column quantifies how much the
actual activity or component is operable. The quantification column quantifies how much the function
contributes to the overall process (e.g. this should equal to 100%), and for the case of components, it
quantifies how much the functions are supported (e.g. F1 check in patients depends on the C1 patient
computer, C7 lighting, and C8 network connection). Each of the component contributions should sum to

100% - in this case, the computers (C1) provide 25% of the capability, lighting (C7) provides 50%, and

network connection (C8) provides 25%. Again, these should be verified with subject matter expert (SME) to

help with the quantification.

Ee awaTION 12.4.2: Calculating the risk impact. []
Which statement is correct regarding risk OJ
impact?

o Risk impact identifies the
likelihood of a risk occurring.
Risk impact determines the
QO overall contribution to each
activity.
Risk impact should be measured
0 by interoperability between
components, subsystems, or
systems.
Table 12.4.1: Patient processing quantification based on functions and
components.
M1 Sane incoming 100.0 F1-F7
patients
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/1 2/print 15/26


===== C12 page 16 =====
11/19/26, 1:34 PM zyBooks
Screen patients 10 10.0 C2,C7
provider
treatment
Fs Perform X-ray 100 10 100 Co, C7,
scan [03°]
Fo Collect supplies 100 10 100 C5,C7,
at pharmacy C8
Check-out C1,C7,
F7 a 100 10 10.0 cs
com = i
computer
Prove statn 20 00 wm
[
ca WEElntcal 100 50 50.0 F4
station
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/12/print 16/26


===== C12 page 17 =====
11/19/26, 1:34 PM zyBooks
cs NEIL 100 25 25.0 F1,F6, F7
connection
co DEUEEHRBIET | gag 25 250 Fs
supply
Note that there are dependencies that functions have on components in order to execute the functions. If
the components fail, or if supporting functions fail, then our function may also fail (or be degraded if there
are multiple contributing functions/components). What is offered is a framework to quantify how the
overall process can be affected if a portion of the system degrades due to some risk realization. In this
example, the quantification of the functions to support the overall process is notionally developed, and
must be vetted by the stakeholders to show how much the contribution actually is. Walking through a use
case and/or activity diagram can help visualize the contributions and importance of the functions to the
process, or some high-level modeling and simulation tools may assist the quantification of the activities.
For the purpose of this example, two of the four patient records computers are out of commission,
reducing the component status from 100 to 50%, with a resultant effect in the process shown in Table
12.2.2, reducing overall service from 100 to 97.5%. Note that the functional dependencies for functions F1
and F7 that depend on the computers will be reduced
Say the mean time between failures (MTBF) is 600 hours, and the mean time to repair (MTTR) is 20 hours,
so the overall availability (A) can be calculated by: A = MTBF/(MTBF + MTTR) = 600/(600 + 20) = 0.967
availability. So the likelihood of a computer failure =1-A =1-0.967 = 0.033, or 3.3% probability of risk
occurrence.
We may also calculate the probability of risk occurrence by examining the frequency of the functional use
within the entire event chain. Using the same example, we have the following functions and times that it
takes to perform each one:
* T1-Time for check-in = 10 minutes
* T2-Time to screen patient = 10 minutes
+ T3-Time for referring patient to provider = 10 minutes
* T4-Time for referring patient to treatment = 20 minutes
* T5- Time for scanning with X-ray machine = 15 minutes
* T6- Time to collect supplies at pharmacy = 30 minutes
+ T7-Time for check-out = 5 minutes
If there is an issue with the pharmacy (T6), what is the likelihood of affecting the overali process? We may
use the following calculation: Likelihood of occurrence (T6) = time (affected function)/time (total
functions).
* Likelihood = T6/(T1+T2+T3+T4+T5+T6+T7)
* Likelihood = 30/(10+10+10+20+15+30 +5) = 30/100 = 0.33
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/12/print 17/126


===== C12 page 18 =====
11/19/26, 1:34 PM zyBooks
So the likelihood of a functional failure = 0.33, or 33% probability of risk occurrence. We may then examine
different alternatives to mitigate any failures within the pharmacy, as that is a significant portion of the
event chain.
Other calculations to evaluate the failures of components or functions may be derived through analysis of
the event chain within a specific use case, or combining multiple use cases to evaluate the overall risk
occurrence. See Table 12.4.2 for an example of these calculations.
Table 12.4.2: Patient processing quantification based on functions and
components (degraded).
M1 Service Incoming 97.5 F1-F7
patients
C1,C7,
ese pate
1 “ oe
provider
F4 RECTED | 455 30 30.0 c4,c7
treatment
Fs Perform X-ray 100 10 100 C6,C7,
scan [0°]
Fé Collect supplies 100 10 100 | C5,C7,
at pharmacy C8
Check-out C1,C7,
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/12/print 18/26


===== C12 page 19 =====
11/19/26, 1:34 PM zyBooks
com re ¥ * i
computer
Screening station 100 50 500 | F2
Provider station 100 50 50.0 F3
c4 Treatment 100 50 50.0 F4
station
cs INSEE 100 25 25.0 F1,F6, F7
connection
supply
We may then use the risk cube to plot the risk of the computer system failing and its impact on the overall
process. As described, the likelihood is 0.03 and if the impact is 97.5%, then the risk may be indicated in
Figure 12.4.1 as a lower risk in the bottom left of the cube.
Figure 12.4.1: Computer failure risk cube plot.
Jill EN
-. |
Fo | DEEN
El n
£
@ [ | |
| 1 2 3 4 5
Consequence i )
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/12/print 19/26


===== C12 page 20 =====
11/19/26, 1:34 PM zyBooks
Calculating the risk mitigation
Similar to our risk calculation of how the impact will affect the entire system, we may also quantify how
much a mitigation effort will reduce the overall impact to the system, if the mitigation is successfully
applied. There may need to be consultation with SME to quantify the mitigation effects, with varying
degrees of completion dependent on the mitigation technique. A notional list of mitigation effects for our
patient processing chain of activities is provided in Table 12.4.3.
Table 12.4.3: Patient processing mitigation example (before mitigation).
wl Service incoming |g =.
patients
F2 Screen patients 50 10 5.0 C2,C7
provider
F4 Referpatient to] [i 30 150 c4,c7
treatment
Fs Perform X-ray 50 10 50 C6,C7,
scan C9
Collect supplies Ce,
at pharmacy su 0 [ae c8
£7 Ciel com? 50 10 50 C1,C7,
patients C8
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/12/print 20/26


===== C12 page 21 =====
11/19/26, 1:34 PM zyBooks
com rr 1 ® i
computer
c2 Screening station | 100 50 | 50.0 | F2
C3 Provider station 100 50 50.0 F3
c4 Treatment 100 50 50.0 F4
station
cé X-ray room 100 25 25.0 [E5
C7 Lighting 0 50 0.0 [FiF7
cs NCEE 100 25 25.0 F1,F6, F7
connection
coy or ”
supply
We return to the same example to show how the calculations may be reused for calculating the impact of
the mitigation, so as to provide decision makers with some insight on how much the mitigation may affect
the overall process. In this example, we are given the C7 lighting has a 20% probability of failure,
presumably from designer specification and MTBF. In the event that this risk is realized, and the C7
component status = 0, as would be the case for a complete lack of lighting, the impact to the entire
process is debilitating, reducing the overall process to 50%.
Say a proposed mitigation is to bring in an alternative lighting scheme (such as portable lights with their
own generator) to increase the C7 component status from 0 to 25%, what is the impact of this mitigation?
Using the process calculations, the overall process will improve from 50 to 62.5%. See Table 12.4.4 for the
improvement calculations.
Table 12.4.4: Patient processing mitigation example (after mitigation).
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/12/print 21/26


===== C12 page 22 =====
11/19/26, 1:34 PM 2yBooks

M1 Service incoming 625 F1.F7

patients

Check-in patients = 63 10 6.3 o SZ
provider

F4 Refer patientto J 30 18.8 c4,c7
treatment

Fs Perform X-ray 63 10 63 ce, C7,
scan C9
Collect supplies C5, C7,

h at pharmacy h oe ce

£7 Ciel eam 63 10 63 C1,C7,
patients c8
computer

Screening station 50 50.0 F2

Provider station 50 50.0 F3

ca Treatment 100 50 50.0 F4
station

https:/learn. zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/12/print 22/26


===== C12 page 23 =====
11/19/26, 1:34 PM zyBooks
cé X-ray room 100 25 25.0 [£5
C7 Lighting 25 50 12.5 F1-F7
c8 Network 100 25 250 F1, F6, F7
connection
co DERIGEEI ET | qa 25 25.0 F5
supply
12.5 Summary
Managing system development and risks
SE is a part of project management that provides technical guidelines, system integration, and technical
coordination.
Risk management
Risk management is a major challenge to SE, since all new system developments present uncertainties
and risks. Reducing program risks is a continual process throughout the life cycle; moreover, risk must be
reduced as program investment rises.
A risk management plan is important to support risk management. Risk assessment identifies the
importance of risk in terms of risk likelihood (probability of occurrence) and risk criticality (impact and
consequences of risk realization).
Risk mitigation of a critical area may include one or more of the following: management reviews, special
engineering oversight, special analysis and tests, rapid prototyping, retry of rigorous requirements, and/or
fallback developments.
12.6 Problems
Ry EXERCISE | 12.6.1 ®
(a) Define the two main components of risk management discussed in this chapter and give two
examples of each. Show by an example how you would apply risk management processes to a
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/12/print 23/26


===== C12 page 24 =====
11/19/26, 1:34 PM zyBooks
system development project that proposes to use one or more components that utilize unproven
technology.
Ry EXERCISE | 12.6.2 ®
(a) One of the methods for estimating the risk likelihood (probability of failure) of a system
development is to compare the current design status with comparable situations in existing
systems. Briefly describe an example of such a condition in a real system, or describe a
hypothetical example having these risk characteristics
Ry EXERCISE = 12.6.3 ®
(a) Suppose you are a new systems engineer for a major new system development effort that
involves new technology. Obviously, this represents a major technical (if not programmatic) risk
area. What activities would you recommend early in the system development effort to mitigate
these technical risks? For each mitigation activity, describe whether the activity will lower the
likelihood of the risk, or the consequences of the risk, or both.
Ry EXERCISE | 12.6.4 ®
(a) There are a number of risk mitigation methods for dealing with program risks. Discuss how you
would best use risk mitigation methods to reduce risk criticality in projects you have been
involved in.
RK EXERCISE | 126.5 ®
(a) Suppose you are a systems engineer on a new system development project in which your design
engineers have never developed the subsystems and components required for this new system.
Obviously, this represents a major risk area. What activities would you recommend early in the
system development effort to mitigate these technical risks? For each mitigation activity,
describe whether the activity will lower the likelihood of the risk, or the consequences of the risk,
or both.
RK, EXERCISE | 1266 ®
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/12/print 24/26


===== C12 page 25 =====
11/19/26, 1:34 PM zyBooks
(a) This chapter presents a method for quantifying risk in two elements, likelihood and criticality, and
plotting these two metrics on a risk matrix. Suppose you wanted to combine these two metrics
into a single, combined metric for risk. Suggest three methods for combining likelihood and
criticality into a single metric. List the advantages and disadvantages for each.
12.7 Reference
Department of Defense (2006). Risk Management Guide for DOD Acquisition Sixth Edition (Version 1.0).
Department of Defense http:/www.acq.osd.mil/damir/documents/DAES _2006_RISK_GUIDE.pdf
(accessed 1 June 2019).
Further reading
Buede, D.M. and Miller, W.D. (2016). The Engineering Design of Systems: Models and Methods. Wiley.
Department of Defense (2017). Risk, Issue, and Opportunity Management Guide for Defense Acquisition
Programs. http://acqnotes.com/wp-content/uploads/2017/07/DoD-Risk-Issue-and-Opportunity-
Management-Guide-Jan-2017.pdf (accessed 4 February 2020).
Department of Health and Human Services (2005). OIG Final Report: Risk Management at Health Centers.
OEI-07-03-00050. https://oig.hhs.gov/oei/reports/oei-01-03-00050.pdf (accessed 1 June 2019).
Government Accountability Office (GAO) (2017). High-Risk Series: Progress on Many High-Risk Areas, While
Substantial Efforts Needed on Others. GAO-17-317. https://www.gao.gov/assets/690/682765.pdf
(accessed 1 June 2019).
Hegde, V. (2011). Case study: risk management for medical devices (based on ISO 14971). 2011
Proceedings-Annual Reliability and Maintainability Symposium (RAMS), Lake Buena Vista, FL (24-27 January
2017). IEEE.
NASA (2014). NASA guidelines for risk management.
https://www.nasa.gov/sites/default/files/atoms/files/ivv_s3001_-_ver_f.doc (accessed 1 June 2019).
National Research Council (2006). Going the Distance: The Safe Transport of Spent Nuclear Fuel and High-
Level Radioactive Waste in the United States. National Academies Press.
National Research Council (2010). Review of the Department of Homeland Security's Approach to Risk
Analysis. National Academies Press.
Systems Engineering Body of Knowledge. Risk management.
https://www.sebokwiki.org/wiki/Risk_Management.
The University of Scranton. The purpose of risk management in healthcare
https://elearning.scranton.edu/resource/business-leadership/purpose-of-risk-management-in-healthcare
(accessed 4 February 2020).
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/12/print 25/26


===== C12 page 26 =====
11/19/26, 1:34 PM zyBooks
US Department of Transportation Federal Highway Administration (2012). Transportation risk
management: international practices for program development and project delivery.
https:/international.fhwa.dot.gov/scan/12030/12030.pdf (accessed 1 June 2019).
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/12/print 26/26

```
