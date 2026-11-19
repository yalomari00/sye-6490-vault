---
type: raw
source: raw/docs/C8.pdf
created: 2026-11-19
method: OCR (pdfjs-dist 4.10.38 render at 2x + tesseract.js 5.1.1 eng)
---
# C8 — SYE 6490 zyBooks chapter 8 (OCR text)

> Machine OCR of the image-only PDF [[C8.pdf]]. Raw source: do not edit. Figures and quiz selections may be garbled.

```text


===== C8 page 1 =====
11/19/26, 1:32 PM zyBooks
8.1 Evaluating and selecting the system concept
The physical implementation of alternative functional approaches involves the examination of different
technological approaches, generally offering a more diverse source of alternatives. As in the case of
examining alternative functional concepts, the objective of exploring implementation concepts is to
consider a sufficient variety of approaches to support the definition of a set of system performance
requirements that are feasible of realization in practice and do not inadvertently preclude the application of
an otherwise desirable concept. To that end, the exploration of system concepts needs to be broadly
based
Evaluating the various system concepts may also require some applied mathematics techniques, so as to
maximize the performance and minimize the cost for the entire system. By developing a range of
performance and cost profiles, the systems engineer can provide the decision makers with a variety of
choices for the system concept. The systems engineer will also rely on the cost analyst to help make
sense of cost elements to consider.
eT ATION 8.1.1: Selecting the system concept. []
Why does an SE need applied mathematics OJ
techniques?
o To minimize performance and
maximize costs
oO To maximize performance and
maximize cost
Io) To maximize performance and
minimize costs
8.2 Alternatives analysis
The full alternative space should be considered when evaluating the design elements. After the functions
for the system concept have been defined and validated, the systems engineer should then consider how
the design may be developed in order to effectively execute the functions.
Considering the full alternative space allows the systems engineer to identify the constraint space, such
as what needs to be addressed and considered - perhaps this accounts for the operational environment
constraints for the system to work in, or other organizational constraints that the system must operate in
and account for other organizations. Some of the constraints may include performance, cost, or schedule.
Performance constraints may include interoperability, timing, formatting, or language, to name a few. Cost
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/8/print 1/29


===== C8 page 2 =====
11/19/26, 1:32 PM zyBooks

constraints may limit the systems engineer to selecting portions of the design that would fit under the

budget caps, and may potentially reduce the overall effectiveness while remaining under the fiscal

constraints. Schedule constraints may also limit the systems engineer to select portions of the design that
will be compatible with the desired overall system schedule, even if this may be a suboptimal system in
totality.

PARTICIPATION . . .

ACTIVITY 8.2.1: Alternatives analysis. []
Why would the SE consider a full alternative UJ
space?

O Toignore the constraint space

o To include performance, costs, or
schedule as constraints
To consider cost constraints,

O such as interoperability, timing,
formatting, or language

One approach is to identify all the possible combinations of system designs, regardless of the constraints.

This may allow the systems engineer to then work through each part of the system in order to satisfy all

the constraints levied upon the system concept. This may originate with identifying which of these three

constraints (performance, cost, and schedule) has the most limiting factors and then working through
each of the different constraints until a satisfactory system design arises.

Alternative implementation concepts

The predecessor system, where one exists, forms one end of the spectrum to be explored. Given the

operational deficiencies of the predecessor system to meet projected needs, modifications to the current

system concept should first be explored with a view to eliminating these deficiencies. Such concepts have
the advantage of being relatively easier to assess from the standpoint of performance, development risk,
and cost than are radically different approaches. They can also generally be implemented faster, more
cheaply, and with less risk than innovative concepts. On the other hand, they are likely to have severely
limited growth potential.

The other end of the spectrum is represented by innovative technical approaches featuring advanced

technology. For example, the application of powerful, modern microprocessors might permit extensive

automation of presently employed manual operations. These concepts are generally riskier and more
expensive to implement, but offer large incremental improvements or cost reduction and greater growth
potential. In between are intermediate or hybrid concepts, including those defined in the needs analysis
phase for demonstrating the feasibility of meeting the proposed system needs.

Many techniques exist for developing new and innovative concepts. Perhaps the oldest is brainstorming,

individually and within a group. Within the concept of brainstorming, several modern methods, or

https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/8/print 2/29


===== C8 page 3 =====
11/19/26, 1:32 PM zyBooks
variations, to the old fashion, largely unstructured, brainstorming process have risen.
The natural temptation to focus quickly on a single concept or "point design" approach can easily preclude
the identification of other potentially advantageous approaches based on fundamentally different
concepts. Accordingly, several concepts spanning a range of possible design approaches should be
defined and investigated. At this stage, it is important to encourage creative thinking. It is permissible,
even sometimes desirable, to include some concepts that do not meet all of the requirements; otherwise,
a superior alternative may be passed by because it fails to meet what may turn out to be a relatively
arbitrary requirement. Just as in the needs analysis phase, negotiations with the customer regarding
which requirements are really necessary and which are not can often make a significant difference in cost
and risk factors, while having minimal impact on performance.
Example: concept exploration for a new aircraft.
Two principal functional options to be explored: a propeller-driven and a jet-driven aircraft. It remains to
explore alternative physical implementations of each of these options. As is usually the case, these are
more numerous than the basic functional alternatives.
A host of technological advances continue to be developed. For example, automation has become more
widespread, especially in autopilots and navigation systems. Autonomous planes may be in the future.
Changes in safety requirements, such as for deicing provisions, must also be examined to identify those
performance characteristics that should be called out. In exploring alternative implementations, the main
features of each candidate system must first be analyzed to see if they are conceptually achievable. At
this stage of development, a detailed design analysis is usually not possible because the concept is not
yet sufficiently formulated. However, based on previous experience and engineering judgment, someone,
usually the systems engineer, must decide whether or not the concept as proposed is likely to be
achievable within the given bounds of time, cost, and risk.
There are numerous other options and variations that have pros and cons, which typically leave the
customer with no obvious choice. Note also that the option to use jet aircraft may partially violate the
operational requirement that short-route capability be maintained. However, as noted earlier, it is not at all
unusual at this stage to consider options that do not meet all the initial requirements to ensure that no
desirable option is overlooked. The airline may decide that the loss of some routes is more than
compensated for by the advantages to the overall system of using jet aircraft.
It is also important to note that the entire system life cycle must be considered in exploring alternatives.
For example, while the jet option offers a number of performance advantages, it will require a substantial
investment in training and logistic support facilities. Thus, assessment of these supporting functions must
be included in formulating system requirements. In order to be a "smart buyer," the airline needs to have a
staff well versed in aircraft characteristics, as well as the business of running an airline, and access to
consultants or engineering services organizations capable of carrying out the analyses involved in
developing the requisite set of performance requirements
Preferred system.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/8/print 3/29


===== C8 page 4 =====
11/19/26, 1:32 PM zyBooks
Although in most cases it is best to refrain from picking a superior system concept prematurely, there are
instances where it is permissible for the requirements definition effort to identify a so-called "preferred
system," in addition to considering a number of other viable system alternatives. Preference for a system
or subsystem may be set forth when significant advanced development work has taken place and
produced very promising results in anticipation of future upgrades to the current system. Such work is
often conducted or sponsored by the customer. Another justifying factor may be when there has been a
recent major technological breakthrough, which promises high gains in performance at an acceptable risk.
The idea of a preferred system approach is that subsystem analysis can start building on this concept,
thereby saving time and cost. Of course, further analysis may show the favored approach not to be as
desirable as predicted
Technology development
Whether the origin of a new system is needs driven or technology driven, the great majority of new
systems have been brought into being, directly or indirectly, as a result of technological growth. In the
process of exploring potential concepts for the satisfaction of a newly established need, a primary input is
derived from what is called the technology base, which means the sum total of the then existing
technology. It is, therefore, important for systems engineers to understand the nature and sources of
technological advances that may be pertinent to a proposed system development.
System-oriented exploratory research and development (RAD) can be distinguished according to whether
it relates to new needs-driven or technology-driven systems. The former is mainly directed to gaining a
firm understanding of the operational environment and the factors underlying the increased need for the
new system.
The latter is usually focused on extending and quantifying the knowledge base for the new technology and
its application to the new system objectives. In both instances, the objective is to generate a firm technical
base for the projected system development, thus clarifying the criteria for selecting specific
implementation concepts and transforming unknown characteristics and relationships into knowns
Both industry and government support numerous programs of RAD on components, devices, materials,
and fabrication techniques, which offer significant gains in performance or cost. In recent years, the
greatest amount of technology growth has been in the electronics industry, especially computers and
communication equipment, which, in turn, has driven the explosive growth of information systems and
automation.
In government-sponsored RAD, there is also a continuing large-scale effort, mainly among government
contractors, laboratories, and universities, directed toward the development of technologies of direct
interest to the government. As has been noted previously, defense contractors are permitted to charge a
percentage of their revenues from government contracts to independent RAD (IRAD) as allowable
overhead. A large fraction of such funds is devoted to activities that relate to potential new system
developments.
Performance characteristics
https://leam. zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/8/print 4129


===== C8 page 5 =====
11/19/26, 1:32 PM zyBooks
The derivation of performance characteristics through the exploration of implementation concepts can be
thought of as consisting of a combination of two analytical processes: performance analysis and
effectiveness analysis. Performance analysis derives a set of performance parameters that characterize
each candidate concept. Effectiveness analysis determines whether or not a candidate concept meets the
operational requirements, and if not, how the concept needs to be changed to do so. It employs an
effectiveness model that is used to evaluate the performance of a conceptual system design in terms of a
selected set of criteria or measures of effectiveness. This is a similar model to that used in the previous
phase and to the one employed in the next step, the validation of performance requirements. The main
difference in its use is the level of detail and rigor.
PARTICIPATION ) i
Rev 8.2.2: Performance characteristics. []
What are two processes for analyzing OJ
performance characteristics?
o Performance analysis and
effectiveness analysis
fo) Proficiency analysis and
effectiveness
o Performance analysis and
efficiency analyses
Performance analysis.
The performance analysis part of the process is used to derive a set of relevant performance
characteristics for each candidate system concept that has been found to satisfy the effectiveness
criteria. The issue of relevancy arises because a full description of any complex system will involve many
parameters, some of which may not be directly related to its primary mission. For example, some features,
such as the ability of an aircraft search radar device to track some particular coded beacon transponder,
might be included only to facilitate system test or calibration. Therefore, the performance analysis process
must extract from the identified system characteristics only those that directly affect the system's
operational effectiveness. At the same time, care must be taken to include all characteristics that can
impact effectiveness under one or another particular operating condition.
The problem of irrelevant characteristics is especially likely to occur when the concept for a particular
subsystem has been derived from the design of an existing subsystem employed in a different application.
For example, a relatively high value of the maximum rate of elevation for a radar antenna assembly might
not be relevant to the application now being examined. Thus, the derived model should not reflect this
requirement unless it is a determining factor in the overall subsystem design concept. In short, as stated
previously, the defined set of characteristics must be both necessary and sufficient to facilitate a valid
determination of effectiveness for each candidate system concept.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/8/print 5/29


===== C8 page 6 =====
11/19/26, 1:32 PM zyBooks
Constraints.
At this phase of the project, the emphasis will naturally be focused on active system performance
characteristics and functions to achieve them. However, it is essential that other relevant performance
characteristics not be overlooked, especially the interfaces and interactions with other systems or parts of
systems, which will invariably place constraints on the new system. These constraints may affect physical
form and fit, weight and power, schedules (e.g. a launch date), mandated software tools, operating
frequencies, operator training, and so on. While constraints of this type will be dealt with in great detail
later in the development process, it is not too soon to recognize their impact during the process of
requirements definition. The immediate benefit of early attention to such problems is that conflicting
concepts can be filtered out, leaving more time for analysis of the more promising approaches.
8.3 Operations research techniques
A brief introduction to different operations research techniques is provided for the systems engineer to
consider and apply while developing the system concept and considering the alternatives space for the
design. Each of these techniques may allow calculation of different aspects of the system and should be
used to converse with the stakeholders on what is most important about the system.
Optimization techniques
Optimization seeks to minimize or maximize a selected attribute of the system. Some classic optimization
examples are how to maximize profit by identifying how many different products should be developed and
sold for, thus minimizing the limited resources to develop a product and maximize the expected profit.
Linear programming (LP) is a technique that may be used to find a maximum or minimum value to
achieve the best outcome. Examples may be to maximize profits or minimize costs. This technique can
also be applied to identifying exactly how many transportation platforms are needed to address the
product demands (such as cities), given a finite number of sources (such as warehouses) and the
distance from source to destination, in order to minimize transportation costs while satisfying all market
demands. LP assumes that the change in the variable will correspond linearly to the outcome. A subset of
LP is called integer programming, where all the decision variables are in integers; this may be useful when
solving for whole number of units, such as vehicles allocated, X-ray machines, or computers.
An example of LP is shown in Figure 8.3.1. This is a problem that seeks to minimize the total number of
systems to be used to satisfy all functions. Another objective is to minimize the total cost, as each
machine can perform multiple functions. This example identifies 6 systems (labeled A through F) and 10
functions (the "1" indicates that the system can perform that function). The LP example is set up to select
whether or not the system is used (1 - yes, 0 - no), and totals the cost as well as accounts for each of the
functions satisfied (coverage row should equal the desired coverage). Additional constraints can be added
if there is a threshold for duplicate functions being performed, so as to minimize the amount of duplication
in the answer. The final result is shown with systems B, C, E, and F required for use to satisfy all functions
with the minimum total cost. The systems engineer can use tools such as this to perform the "what-if"
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/8/print 6/29


===== C8 page 7 =====
11/19/26, 1:32 PM zyBooks
analysis at the early phase of the systems engineering (SE) life cycle, in order to explore how the total
system concept may look like.
Figure 8.3.1: Assignment problem to minimize number of machines used.
Whether we use the system Ten functions “1” indicates the system can
or not that need to perform the function, while
Six systems be satisfied “0” indicates no performance
[Vv [ er 1 1 Fm 7 1]
[Systemtype [Use (YN) Cost [Platormcost] 1 T 2 T os T 4 [ 5 T 6 T 7 T 8 [Zo T 10 |
[SingeresysiomAl 0 | 2 | o Jl o [nl o | o [ o | o | o # o | o |
[Singorolesysom SIN 3 | 5 | o I o | o | o Io [oo 1 o JEN o [ o]
[SngeroesystemC I 1 4 [4 [ o | o | o | o [o [TW] o | o [0 [TAT]
[Muti-oesystemD | o | 8 | o [| o JTF] o PW o | o JPWTT o [ o | o |
[Muti-olesystem€ 0] 12 | v2 Ta] o PP o [PT o | o | o [ o I o |
[MutolesystemF |] 1s [1s Ta JPR] oo [PRR o [0 JET o [PERT Oo |
[fomrcost] 3a | 2 [ + [+ | + [+ [ + 1 + | + 1 1 [ 1 Joverage
[oT «1 + T+ T + 7 + T + T 1+ T 1 T 1 desired coverage
Lz T «+ [ + T + T+ 1 + T + 1 1+ T 1 T 1 duplicate threshold
Objective: Satisfy all functions while minimizing total cost
Constraints Integer solution (>=0)
Meets or exceeds all desired threshold valuss.
Total cost Remains under the the desired duplicate
based on
selected
system
Decision making
Decision making is a quantitative technique to identify the decision space (e.g. all the possible decisions)
and the possible outcomes and likelihood of the decision path to occur. Using a graphical depiction of the
decision tree may provide stakeholders with insight into what may be evaluated and considered, in order
to see the full scope of decisions and which stakeholders may be affected. Decisions are developed to
assist decision makers in identifying alternative decision paths and evaluating and comparing different
courses of action. The concept utilizes probability theory to determine the value or utility of alternative
decision paths.
PARTICIPATION . .
| ACTIVITY 8.3.1: Operations research techniques. []
https:/learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/8/print 7129


===== C8 page 8 =====
11/19/26, 1:32 PM zyBooks
Why does an SE use decision-making UJ
techniques?
To identify the decision space of
o the most productive solution
To provide insights into the full
o scope of decisions
To assist decision makers in
0 writing the best requirements
As the name suggests, a tree is used to formulate the decision space. Typically, two symbols are used -
one for decisions and one for events that could occur, and are out of the decision maker's control. Figure
8.3.2 depicts a simple decision tree in which two decisions and two events are included. The decisions are
depicted by rectangles, and are lettered A and B; the events are depicted by circles, and designated E; and
E,. In this example, each decision has two possible choices. Events also have more than one outcome,
with probabilities associated with each. Finally, the value of each decision path is shown to the right. A
value can be anything that represents the quantitative outcome of a decision path. This includes money,
production, sales, profit, etc.
In this example, an engineer is faced with an initial decision, A. There are two choices, Aj and A;. If one
chooses A, then an event will occur that provides a value of either 100 or 30, with probability 0.1 or 0.9,
respectively. If one chooses A, you are immediately faced with a second decision, B, which also has two
choices, By and B,. Choosing B; will result in a value of 40. Choosing By will result in an event, E, with two
possible outcomes. These outcomes result in values of 70 and 30, with probabilities 0.3 and 0.7,
respectively. Which decision path is the "best?"
The answer to the last question is dependent on the objective(s) of the trade-off study. If the study
objective is to maximize the expected value of the decision path, then we can solve the tree using a
defined method (which we would not go through in detail here). Basically, an analyst or engineer would
start at the values (to the right) and work left. First, calculate the expected value for each event. Then at
each decision point, choose the greatest expected value. The expected value is the weighted sum of the
legs of the diagram, and select the winner and write the value in the circle or square. In our example,
calculating the events yield an expected value of 100(0.1) + 30(0.9) = 37 for E; and 70(0.3) + 30(0.7) = 42
for E,. Thus, decision Bis between choosing By and gaining a value of 42, over By, with a value of 40.
Decision A is now between two expected values: A; yields a value of 37, while A; yields an expected value
of 42. Thus, choosing A; yields the greatest expected value.
Figure 8.3.2: Decision tree example.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/8/print 8/29


===== C8 page 9 =====
11/19/26, 1:32 PM zyBooks
5 100
yg
+] 03 —
5, A%)
30
A; [5] a
B, 40
The decision tree solution is depicted in Figure 8.3.3.
Of course, the objective may not be to maximize expected value. It may be to minimize expected loss, or
minimize the maximum loss, or even maximize value. If the objective was the last of these three,
maximum value, then choosing A; would be preferred, since only A; yields a possibility of achieving a
value of 100. Choosing A; yields a maximum possible value of only 70. Thus, the objective of the trade-off
study determines how to solve the tree.
An alternative method of using decision trees is to add a utility assessment. Basically, instead of using
values, we use utilities. The reason we may want to substitute utilities for actual values is to incorporate
risk into the equation. Suppose, for example, that we have the decision tree shown in Figure 8.3.4, already
solved to maximize expected value. However, the customer is extremely risk-adverse. In other words, the
customer would forego larger profits than lose large amounts of value (in this case, the value could be
profits).
Figure 8.3.3: Decision path.
E, 5 100
£7
NAO
VINER TT
B; 40
Figure 8.3.4: Decision tree solved.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/8/print 9/29


===== C8 page 10 =====
11/19/26, 1:32 PM zyBooks
Eg, on 100
—1
A (2) 2
A By (=) 100
oT
B, 20
It should be noted that numerous automated tools are available to facilitate these explorations (whether
through multi-attribute decision making or set-based design). There is a large body of published work
devoted to these topics; Trade-off Analytics: Creating and Exploring the System Tradespace (by Parnell
2016) is a recent book that discusses these topics at a depth suitable for practicing systems engineers.
8.4 Economics and affordability
The systems engineer should be cognizant of affordability assessments that may help decision makers
identify the optimum systems concept, understand the resource allocation process, help to quantify
stakeholders’ expectations, and help to deliver portfolio outcomes that stay within budget estimates.
Three main segments of affordability are discussed: cost estimating and analysis, investment decision
analysis, and resource efficiencies.
Cost estimating and analysis
Often, some initial questions can be asked on how to quantify life cycle costs. The most popular cost
estimate is the Life Cycle Cost Estimate (LCCE), which provides a cradle-to-grave estimate. This includes
the initial RAD, production, operations/support, and disposal costs. The RAD costs include all program
RAD equipment, personnel, facilities, and testing. The production costs include procurement of the initial
materials to produce the system, the manufacturing facility, the labor force and training, spares, and any
pre-planned product improvements. The operations/support costs include operating and supporting the
system during employment, to include personnel, maintenance, and sustaining investment. Generally, this
is the largest portion of the cost in the LCCE. Finally, the disposal costs include demilitarization,
detoxification, long-term waste storage, and any environmental restoration efforts.
poslieiiali 8.4.1: Cost estimating and analysis. []
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/8/print 10/29


===== C8 page 11 =====
11/19/26, 1:32 PM zyBooks
What should the life cycle cost estimate UJ
(LCCE) include?
Rapid application development
O (RAD), operations/support (0/S),
and disposal costs
O RAD, production, and 0/S
RAD, production, 0/S, and
o disposal costs
Investment decision analysis
The systems engineer should also be cognizant of how much decisions cost, as well as what is the value
of the investment and is it affordable? Typically, a cost-benefit analysis would help the decision makers
understand the implications of comparing different alternatives performance and cost to help down
selections or final selection decisions. Elements of a cost-benefit analysis can include:

* Define the objective. It should be clear on what the desired outcome of the study should achieve.

+ Understand problem. This should bind the problem with both the performance as well as the cost
boundaries in order to develop clear, achievable, and measurable goals.

+ Formulate assumptions and ground rules. Similar to technical performance assumptions, there
should also be economic assumptions that will help bound the problem, data collection, and analysis
of the data

« Identify and examine alternatives. Ideally, here should be a minimum of two alternatives: the existing
("as-is") system that provides a baseline of understanding and point of reference, and the future ("to-
be") alternative that is proposed. There could be several alternatives that are under consideration.

+ Develop cost and benefits estimates. These could be organized into monetary and nonmonetary
benefits. Monetary benefits can be categorized into three areas. The first is cost savings, where
selecting the alternative may generate a reduced budget requirement in the future. The second is
cost avoidance, where the alternative provides a future cost savings or causes a reduction in future
resource requirements. The third is improved productivity, where the alternative effects an
improvement in ability, efficiency, and/or quality of getting work done.

Nonmonetary benefits can evaluate the system objectives, the criteria on how the objective is satisfied,
and the measures by which to evaluate the performance of the alternatives. This may be more oriented
toward the performance rather than the monetary aspect, and the systems engineer should ensure that
these performance and cost elements are evaluated separately. An example of a lawn-mower is provided
in Figure 8.4.1 to evaluate performance.
All alternatives can then be compared and ranked relative to each other to show the relative benefit to
satisfying the objective. A scatterplot may be used to graphically display the performance and cost. Other
means of comparing the alternatives may be using multi-criteria decision analysis techniques in order to
evaluate the weighting/importance of the evaluation criteria, and to assist the decision makers on how the
alternatives satisfied the most important criteria. Figure 8.4.2 provides an example of a scatterplot of cost
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/8/print 11/29


===== C8 page 12 =====
11/19/26, 1:32 PM zyBooks
savings vs. performance. The error bars in each axis can indicate the uncertainty in the calculations or
show the range of performance and cost to the decision makers. Baseline systems should also be
included in this chart, in order to provide a comparison of how well the alternatives perform and cost to
the existing system. In this case, the alternative with the highest cost savings and highest performance
(top right quadrant of this chart) would be the preferred alternative.
Figure 8.4.1: Nonmonetary benefits example.
Safety Human rm Time spent
Figure 8.4.2: Scatterplot of performance and cost comparison.
® Baseline 4 Alt2
= Alt1 + Al3
]
1m 2 TY I
eo ITI LT [TT |
eos [I OT TJ [TT 1
Cry I NN lI I A
| I A
(nt IN I LI I I | OO
0.5
rr rrrrrrr
oo I TT [ T IT [ 1 T |
0 50 100 150 200 250 300 350
Net cost savings (SM/FY)
Similar to performance evaluations where sensitivity analysis is conducted on selection criteria, the cost
criteria may also be modified to determine the impact to the overall selection. Finally, a final
recommendation must be made as well as providing justification to the selection choice.
Resource efficiencies
Questions that can be asked include: how do we make an efficient use of the resources, or what are the
best courses of action to follow given a resource constrained environment? Again, a comparison from the
https:/learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/8/print 12/29


===== C8 page 13 =====
11/19/26, 1:32 PM zyBooks
baseline or current system is needed to help compare the relative benefit of the alternative. Identification
of the most important performance/monetary criteria is also key to determine which alternative should be
pursued. Defining the workflow of the system's activities and usage of resources may also be needed in
order to calculate how well different alternatives can provide comparative advantage over the baseline
system. Sometimes a context diagram can assist the systems engineer to identify the different cost
elements of a system, and then to calculate the most critical cost component, in order to perform the
analysis. Figure 8.4.3 provides an example of a context diagram to discuss various healthcare costs, the
inner circle represents the broad categories, and the outer circle represents different contributions. The
systems engineer can then use this diagram to dialogue with decision makers to help identify which are
the most important factors to examine for improvements of efficiencies.
Figure 8.4.3: Example context diagram of healthcare costs.
fo
costs Payments for
—
Cultural and institutional
Rees
es
repay —
Source: Derived from Bipartisan Policy Center (2012).
8.5 Events and decisions for consideration
Typical decisions made during the SE life cycle
Some of the decisions that are made throughout the SE life cycle will affect how the system will maintain
its schedule for development and operation in the intended environment. Systems engineers should
understand the decisions that are made during their system development and will affect the remainder of
the project.
Decisions can range widely concerning the project. We refer to several system acquisition references to
identify the decision points on whether a system should proceed to the next step of development or to
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/8/print 13/29


===== C8 page 14 =====
11/19/26, 1:32 PM zyBooks
cease operations. As this chapter relates to evaluation and selection, we would focus the decision making
on how well the candidate system concepts performed. We consider the system context diagram and can
ask several questions regarding the performance, cost, and utility in order to evaluate selected decisions,
which are found in Table 8.5.1.
Table 8.5.1: System decision questions.

Question regarding the system Decision to be considered

Does the system address the users that will interact with = User approval of system concept

the system?

Does the system concept need to work with other Interoperability approval

systems/organizations?

Does the system perform its internal capabilities while Testing approval

performing the mission?

Does the system perform under realistic operational Operational test approval

conditions to provide an effective capability?

Is there appropriate programming and funding to support = Resource management decisions

system acquisition?

2dule modification ees
Is the project cost still on track? Funding approval or modification
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/8/print 14/29


===== C8 page 15 =====
11/19/26, 1:32 PM zyBooks
Other organizations may be concerned with different decisions, based on the industry, stakeholder
responsibilities, public safety, or other factors
The Department of Defense (DoD) uses a series of Acquisition Milestones (MS) to evaluate system
development progress, which are summarized briefly. MS A decides whether or not to invest in the
technology maturation and preliminary design of a system concept. MS B decides whether to invest in
product development, integration, and manufacturing. MS C decides to produce production-representative
units for operational testing. Refer to DoD’s Defense Acquisition Guidebook, chapters on (Systems
Engineering) (Defense Acquisition University) for additional information
NASA uses "Key Decision Points" (KDP) to determine whether or not the project/program is allowed to
enter the next life cycle phase. Broad phases include: expected maturity to address the need; expected
state to determine if the mission/system architecture is credible; expected maturity of the project's
technical/cost/schedule; expected maturity with regard to project remaining on plan; expected state ready
for launch; expected state to conduct mission operations and activities; and expected state for project
decommissioning and disposal. Refer to NASA's Space Flight Program and Project Management
Requirements (2012) for further description of KDP.
The Department of Homeland Security (DHS) uses an Acquisition Decision Event (ADE) to progress
through the system development process. These closely follow the DoD process. The four main phases
are: justify the need, analyze/select alternatives, obtain the alternative, and either produce/deploy/support
the capability until it is retired. Refer to DHS's Acquisition Management Directive 102-07 and DHS Instruction
Manual 102-071-007 (Guidebook) (DHS 2008, 2015) for additional information
Commercial developers may also evaluate the system development process with other decisions, such as
market performance, previous customer experience, competitors focus, the overall economy, the cost to
produce, the manufacturing process, to name a few. Based on the results of this exploration, companies
may decide to proceed or halt the development of system concepts
INCOSE has a series of life cycle stages and decision gates on whether to progress to the next phase or
not. Their life cycle stages start with exploratory (investigating new opportunities), concept (evaluating
concepts and stakeholders needs), development (planning and risk management), production (producing
and testing), utilization and support (operating and providing a sustainable capability), and retirement
(storage or disposal). For additional information, refer to INCOSE Systems Engineering Handbook (Shortell
2015).
| apy TION 8.5.1: Decisions during the SE life cycle. []
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/8/print 15/29


===== C8 page 16 =====
11/19/26, 1:32 PM zyBooks
Which describes the correct decision with UJ
the appropriate organization?
o The Department of Defense (DoD)
uses acquisition milestones.
National Aeronautics and Space
O Administration (NASA) uses an
Acquisition Decision Event (ADE).
The Department of Homeland
O Security (DHS) uses key decision
points (KDPs).
Types of resources affected during decision milestones
Resources can come in different formats during the systems development. Some include people,
organizations, technology, security, budgetary, development (hardware/software), integration, or testing.
Resources are often linked to decisions made in the previous phases - the common example is the
requirements development in early phases sets the resourcing for design and testing in the future phases;
if the requirements are found to be developed incorrectly, that would cause an adverse impact to the
future resource planning, and may cause project delays while revising the requirements.
It is imperative that the resources types are planned and accounted for prior to the development phase or
key decision point. Some of these resources, such as manufacturing materials or test ranges, require long
lead times to coordinate. Plan for contingency actions if there are unforeseen delays in the project
development and to have some utilization of the resources (such as people shifting to different projects or
non-dependent tasks within the project) while the project undergoes a delay.
The systems engineer and decision makers can gain insight into the level of resources needed for these
decisions through risk-reduction events to examine the utility and assessment of the technology in the
envisioned operational environment. This can help develop new concepts and develop requirements for
new programs. Other prototyping efforts can evaluate the technical feasibility of a capability.
8.6 Alternative concept development and concept
selection
The decisions in the process of concept definition center on the selection of a particular system
configuration or concept in order to satisfy the functions it is to perform. These decisions do more to
determine the ultimate performance, cost, and utility of the new system than those in any subsequent
phase of the development. Further, in a competitive acquisition process, selection of who will develop the
system is largely based on the evaluation of the proposed concept and the supporting documentation. For
those reasons, developing the alternatives is of crucial importance to provide the decision makers with a
feasible set of concepts to proceed with development.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/8/print 16/29


===== C8 page 17 =====
11/19/26, 1:32 PM zyBooks

The SE method calls for such decisions to be made by a structured process that considers the relative

merit of a number of alternatives before any one is selected. This process is called "trade-off studies" or

"trade-off analysis," and is used in decision-making processes throughout system development. Trade-off

analysis is most conspicuously employed during the concept definition phase, largely in the selection of

the physical implementation of system components.

Formulation of alternative concepts

In the early development phases, the alternative systems concept construction begins by allocating the

functions identified to physical components of the system. In other words, we must determine how we will

implement the functions. Of course, this might entail decomposing the top-level functions in a functional
block diagram (or other functional representation) into lower-level functions. Many times, this activity
provides insight into alternative methods of implementing each function

As we identify system components, beginning with subsystems, we are constantly faced with the question

of whether multiple functions can and should be implemented by a single physical component. The

converse is also an issue: should a single function be implemented by multiple subsystems? Ideally, a one-
to-one mapping is our goal. However, other factors may lead one to map multiple functions to a single
component, or vice versa.

A specific allocation of functions to physical components and the functional and physical interfaces that

result from that allocation are considered a single alternative. Other allocation schemes will result in

different alternatives. The trade-offs mentioned above can occur at multiple levels, from the entire system
to individual components. Many times these trade-offs are part of the functional allocation process.

An important objective is to ensure that no potentially valuable opportunities are omitted. The following

paragraphs discuss issues with developing alternatives.
PARTICIPATION .

Ea 8.6.1: Alternative concepts. []
Which statement is correct regarding J
allocations?

An alternative system begins with
O theallocation of functions to
physical components.
An alternative system ends with
O theallocation of functions to
physical components.
Decisions can be made in an
o unstructured process to consider
the relative number of
alternatives.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/8/print 17/29


===== C8 page 18 =====
11/19/26, 1:32 PM zyBooks
The predecessor system as a baseline.
As noted earlier, most system developments are aimed at extending the capabilities or increasing the
efficiency of some function that is presently being inadequately performed by an existing system. In cases
where the functions of the current system are the same or similar to those of the new system, the current
system provides a natural point of departure for system concept definition. Where the main driving force
comes from serious deficiencies of limited portions of the current system, an obvious (partial) set of
alternative approaches would begin with a minimum modification of the system, restricted to those
subsystems or major components that are clearly deficient. Other alternatives would progressively modify
or replace other subsystems that may be made obsolescent by modern technology. The general
configuration of the system would be retained.
In cases where there are new and improved technological advances at the component level, or when there
are standard commercial off-the-shelf components that could be applied to the new system, the impetus
for change to a new system would be technology driven. In this case, a commonly used approach is to
introduce improvements sequentially over time as modifications to the current system configuration.
Even when there are reasons against retaining any parts of the current system, as, for example, when
moving from a conventional, manually controlled process to an automated and higher speed operation,
the current system's general functional configuration, component selection, construction materials, special
features, and other characteristics usually provide a useful point of departure for alternative concepts.
Technological advances.
Some new system developments are driven more by advances in technology than by operational
deficiencies in the previous system. These advances may arise either in exploratory RAD programs aimed
at particular application areas, such as development of advanced jet engines, or may come from broadly
applicable technology such as high-speed computing and communication devices.
Such advances are often incorporated into an existing system to achieve specific performance
improvements. However, if their impact is major, the possibility of a radical departure from the previous
configuration should be included among the alternatives. Beyond a certain point, the existing framework
may overly constrain the achievable benefits and should therefore be abandoned. Thus, when advanced
technology is involved, a wide range of choices for change should be examined.
Original new concepts.
In relatively rare instances, a really different concept is advanced to meet an operational need, especially
when the need had not been previously met. In such instances, there is not likely to be a previous system
to use for comparison so that different types of alternatives would need to be examined. Often, various
versions of the new concept can be considered, differing in the degree of reliance on new and unproven
technology in exchange for projected performance and cost.
Modeling of alternatives
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/8/print 18/29


===== C8 page 19 =====
11/19/26, 1:32 PM zyBooks
For comparing alternative concepts, each must be represented by a model that possesses the key
attributes on which the relative values of the alternatives will be judged. As a minimum, a functional flow
block diagram of each should be constructed and a pictorial or other physical description produced for
providing a more realistic view of the system candidate.
Concept selection.
The objective of trade-off studies in the concept definition phase is to assess the relative "goodness" of
alternative system concepts with respect to:
« Operational performance and compatibility
* Program cost
* Program schedule
* Risk in achieving each of the above
The results are judged not only by the degree to which each characteristic is expected to be achieved but
also by the balance among them. Such a judgment is of necessity highly program-dependent because of
the differing priorities that may be placed on the above characteristics
BR eTATION 8.6.2: Concept selection. []
What is included in the trade-off studies? OJ
o Performance, cost, schedule, and
color
o Performance, risk, cost, and
schedule
Cost, schedule, preference, and
o
risk
Design margins.
In a competitive program, there is always a tendency to maximize system performance so as to gain an
edge over competing system proposals. This often results in pushing the system design to a point where
various design margins are reduced to a bare minimum. The term "design margin’ refers to the amount
that a given system parameter can deviate from its nominal value without producing unacceptable
behavior of the system as a whole. A reduction in design margins is inevitably reflected in tighter
restrictions on the environmentally induced changes in component characteristics during system
operation and/or on the fabrication tolerances imposed in the production process. Either can lead to
higher program risk, cost, or both. Accordingly, the issue of design margins should be explicitly addressed
as an important criterion when selecting a preferred system concept.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/8/print 19/29


===== C8 page 20 =====
11/19/26, 1:32 PM zyBooks
System performance, cost, and schedule.
To the extent that stated performance requirements are quantified, are found to be an accurate expression
of operational needs, and are within current system capabilities, they may be considered a minimum
baseline for the system. However, where they are found to stress the state of the art, or to be desirable
rather than truly essential, they need to be considered elastic and capable of being traded-off against cost,
schedule, risk, or other factors. Unstated requirements found to be significant should always be included
among the variables.
Program cost must be derived from the system life cycle cost, which, in turn, must be derived from a
model of the complete system life cycle. The appropriate relative weighting of the near-term versus long-
term costs depends on the financial constraints of the acquisition strategy. Specific cost drivers should be
identified wherever possible.
The appropriate weighting of schedule requirements is program dependent and may be difficult to
establish. There is an inherent tendency, especially in programs where competition among contractors is
especially strong, to estimate both cost and schedule of a new acquisition on the optimistic side, making
no provision for the unforeseen delays that always occur in new system developments and are often
caused by "unk-unks." This optimism factor also applies to the estimation of system performance and
technical risk. Overall, it tends to slant the trade-off process toward the selection of advanced concepts
and optimistic schedules over more conservative ones.
Program risks.
The assessment of risk is another primary SE task. It involves estimating the probability that a given
technical approach will not succeed in achieving the intended objective at an affordable cost. Such risk is
present in every previously untried approach. In the development of new complex systems, there are many
areas in which risk of failure must be explicitly considered and measures taken to avoid such risks or
reduce their potential impact to manageable levels
Another chapter, devoted to the subject of risk management, shows that program risk can be considered
to consist of two factors: (i) probability of failure - the probability that the system will fail to achieve an
essential program objective, and (ii) criticality of failure - the impact of the failure on the success of the
program. Thus, the seriousness of each risk can be qualitatively considered as a combination of the
probability of the failure weighted by its criticality to the system. For the purposes of this chapter, the
following are examples of conditions that may result in a significant probability of program failure:
+ Aleading-edge unproven technology is to be applied.
+ A major increase in performance is required.
+ A major decrease in cost is required for the same performance.
* A significantly more severe operating environment is postulated.
* An unduly short development schedule is imposed.
Selection strategy.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/8/print 20/29


===== C8 page 21 =====
11/19/26, 1:32 PM zyBooks

The preceding discussion shows that the principal criteria involved in selecting a preferred system
concept are complex, semiquantitative at best, and involve comparisons of incommensurables. This
means that the evaluation of the relative merits of alternatives must be such as to expose and illuminate
their most critical characteristics, and allow the maximum exercise of judgment throughout the evaluation
process.

Two additional guidelines for conducting complex trade-off analyses may be useful: (i) to conserve
analytical effort, use a staged approach to the selection process, in which only the most likely winners are
subjected to the full system evaluation, and (ii) retain the visibility of the complete evaluation profile of
each concept (against each critical measure of effectiveness) until the final selection, rather than
combining the components into a single figure of merit, a practice that is often employed but that tends to
submerge significant differences.

In pursuing a staged approach, the following suggestions can serve as a checklist, to be applied where
appropriate:

1. For the first stage of evaluation, make sure that a sufficient number of alternative approaches are
considered to address all needs and to explore all relevant technical opportunities.

2. If the number of alternatives is larger than can be individually evaluated in detail, perform a
preliminary comparison to winnow out the “outliers.” This is equivalent to qualifying the candidates.
But be careful not to discard prematurely any candidates that present a new and unique
technological opportunity, unless they are inherently incapable of qualifying.

3. For the next stage of evaluation, examine the list of performance and compatibility requirements and
select a subset of the most critical ones that are also the most likely to reject unsuitable system
concepts. Include consideration of growth capability and design margins as appropriate.

4. For each candidate concept, evaluate its expected compliance with each selected criterion. In the
case of partial noncompliance, attempt to adjust the concept where possible to satisfy the criteria.
Estimate the resultant performance, cost, risk, and schedule. In the event of conspicuous imbalance
in the above, attempt to modify further the concept to achieve an acceptable balance for all
requirements.

5. Assign weighting factors or priorities to the evaluation criteria including cost, risk, and schedule, and
apply to the ranking of each concept. Avoid concepts that do not have a sound balance of the above
factors.

6. For each evaluation criterion, rank order the several candidate concepts.

7. Look for and eliminate clear losers.

8. Unless there is a single clear winner, perform a significantly more detailed comparison among the
two or three potential winners. To this end, develop a life cycle model for each concept, along with a
work breakdown structure (WBS), and a risk abatement plan.

In making the final system concept selection, review the evaluation profile of the merit of each candidate
concept against each critical measure of effectiveness to ensure that the choice has no major
weaknesses. Check for sensitivity of the result to reasonable variation of the weighting of individual

criteria.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/8/print 21/29


===== C8 page 22 =====
11/19/26, 1:32 PM zyBooks
8.7 Concept validation
The task of designing a model of the system environment to serve as the basis for concept validation
builds on the set of parameters initially established for use in the trade-off studies of the selection
process.
Modeling the system and its environment
Since the degree of system definition at this stage is largely functional, its validation must rely primarily on
analysis rather than testing. The rapid growth of computer modeling and simulation in recent years is
providing powerful tools for the validation of complex system concepts.
System effectiveness models.
In complex operational systems, system effectiveness models are developed in the needs analysis and
concept exploration phases to provide a fuller understanding of the effectiveness of existing systems in
performing their missions and identifying deficiencies that need to be remedied. These are most often
computer simulations that include provisions for varying key parameters to establish the sensitivity of
overall performance to environmental and system parameter variations and to determine the nature and
extent of system changes needed to offset any identified deficiencies.
In the concept definition phase, the construction of system effectiveness models by the system developer
depends on whether or not the models used in the previous phases are available, as in the case where the
developer is also the customer. In that case, the models can be readily extended to conform to the
selected system concept for the validation process. If not, the construction of the model becomes part of
the concept definition task. For this and other reasons, the preparation for the competitive effort often
begins months (and sometimes years) before the start of the formal competition
Computer models are also capable of validating a host of subsystem or component-level technical design
features. Areas such as aerodynamics design, microwave antennae, hydrodynamics, heat transfer, and
many others can be modeled for analysis through the use of special computer codes. Advances in
computer capabilities have made such modeling more and more accurate in predicting system behavior
for purposes of design and evaluation.
| judtiainha 8.7.1: System effectiveness models. []
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/8/print 22/29


===== C8 page 23 =====
11/19/26, 1:32 PM zyBooks
Why do we use system effectiveness UJ
models?
Effectiveness models provide a
o shallower understanding of the
performance and deficiencies of
existing systems.
Effectiveness models provide a
o fuller understanding of the
performance and benefits of
existing systems.
Effectiveness models provide a
o fuller understanding of the
performance and deficiencies of
existing systems.
Critical experiments.
When a proposed system concept relies on technical approaches that have not been previously proven in
similar applications, their feasibility must be demonstrated. Often, this cannot be done credibly through
analysis alone and must be subjected to experimental verification. This is difficult to accommodate in the
limited time and constrained resources of a competitive acquisition, but must nevertheless be undertaken
to support the proposed system concept.
The term "critical experiment" is appropriate in such instances because it is related to the specific purpose
of substantiating a critical feature of the design. It purposely stresses the proposed design feature to its
extreme limits to ensure that it is not just marginally satisfactory. The term "experiment" rather than "test"
is appropriate because it is performed for the purpose of obtaining sufficient data to understand
thoroughly the behavior of the system element, rather than merely to measure whether or not the element
operates within certain limits. By the same token, extensive data analyses are also performed to illuminate
the system behavior.
Analysis of validation results
The analysis of the results of system validation simulations can produce three different types of
unsatisfactory findings that require remedial action: (i) deficiencies in the assumed characteristics of the
system being modeled, (ii) deficiencies in the test model, or (iii) excessively stringent system
requirements. It is the purpose of the analysis process to attribute the results of the simulation to one or
more of the above causes. Beyond these findings, the analysis should also indicate what kind and degree
of changes would eliminate the discrepancies. This latter finding usually requires a series of simulations or
analyses that test the effect of alternative remedial actions
The feedback resulting from the validation analysis results in an iterative process in which the system
model design and environmental model are refined as necessary to bring the system model in compliance
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/8/print 23/29


===== C8 page 24 =====
11/19/26, 1:32 PM zyBooks
with the requirements.
Iteration of system concepts and requirements
The above description of the validation process implies that only one concept was found to be superior in
the concept trade-off evaluation, and that this concept was then validated against the full system
requirements. Not infrequently, two and sometimes more concepts turn out to be nearly equal in
preliminary rankings. In that case, each should be evaluated against the full requirements to see if the
more rigorous comparison produces a clear discriminant for selecting the preferred concept.
The system requirements should always be regarded as flexible up to a point. If the validation or trade-off
results show that one or more stated requirements appear to be responsible for unduly driving up system
complexity, cost, or risk, they should be subjected to critical analysis, and if appropriate, highlighted for
discussions with the customer by program management.
8.8 Traditional vs. agile SE approach to concept
evaluation
From a concept evaluation and selection perspective, traditional SE would proceed in a methodical
approach to collect the system objectives, requirements, and functions, as well as the candidate
alternative system concepts. By performing analysis of which alternatives will address which
requirements and functions, the SE team can then select a concept to continue exploration with the
design and interfaces. This approach works best if the requirements and functions are believed to be
correct and few changes are effected. However, this approach may be time consuming in order to collect
and analyze all the alternatives. If more promising alternatives emerged after this analysis phase has been
done, then there may be wasted time returning to the analysis.
An agile SE approach would perform similar actions with analysis of the alternatives, but perhaps look at a
smaller segment of the system. This may be performed multiple times, in case additional candidates were
discovered and considered, as well as how this may integrate with other portions of the system while the
work is in progress. It is helpful to layout the concepts in similar fashion and appearance. Quickly turn
around the analysis and if different groups are conducting the study, it may help to share feedback
between the groups. This approach can respond well when there is a good deal of change within the
system concept.
py Ton 8.8.1: Traditional vs. agile SE to concept selection. []
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/8/print 24/29


===== C8 page 25 =====
11/19/26, 1:32 PM zyBooks
Which statement is correct regarding UJ
traditional and agile approaches to concept
selection?
o Traditional SE proceeds with a
smaller segment of the system.
Agile SE collects the system
o objectives, requirements, and
functions in a methodical
approach.
Traditional SE collects the system
0 objectives, requirements, and
functions in a methodical
approach.
8.9 Summary
Evaluating and selecting the system concept
Objectives of the evaluation phase are to analyze the range of options that were developed in the previous
chapter when a system concept was under development. Decision makers will be cognizant of system
performance, as well as development schedule and cost when making decisions regarding the concept to
advance to design
Alternatives analysis
The full alternative space should be considered when evaluating the design to satisfy the functional
architecture developed in another chapter. After the functions for the system concept have been defined
and validated, the systems engineer should then consider how the design may be developed in order to
effectively execute the functions. Evaluating all possible combinations of designs may provide a starting
point, and eventually provide the decision makers with a limited number of feasible system concepts to
progress to design.
Operations research techniques
The systems engineer may perform some analysis on the problem, in order to calculate the best
performance and cost combination when considering the full alternative space. LP techniques seek to
minimize or maximize the objective function. Decision analysis techniques can help to visualize the
decision space possibilities when determining the best solution to pursue.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/8/print 25/29


===== C8 page 26 =====
11/19/26, 1:32 PM zyBooks
Economics and affordability
The systems engineer should be cognizant of affordability assessments which may help decision makers
understand the resource allocation process, helping to quantify stakeholders’ expectations, and helping to
deliver portfolio outcomes that stay within budget estimates. Elements of affordability to be considered at
this stage of system development include cost estimating and analysis, investment decision analysis, and
resource efficiencies.
Events and decisions for consideration
Some of the decisions that are made throughout the SE life cycle will affect how the system will maintain
its schedule for development and operation in the intended environment. Systems engineers should
understand the decisions that are made during their system development and will affect the remainder of
the project.
Alternative concept development and concept selection
Systems engineers will compile all of their work to present to decision makers regarding the different
alternatives that have emerged through analysis, prototyping, and initial conceptual design. System
concepts are evaluated in terms of (i) operational performance and compatibility, (ii) program cost and
schedule, and (iii) risks in achieving each of the above. Program risk can be considered to consist of a
combination of two factors: likelihood that the system will fail to achieve its objectives, and impact of the
failure on the success of the program
Program risks can result from a number of sources:
+ Unproven technology
« Difficult performance requirements
* Severe environments
* Inadequate funding or staffing
+ An unduly short schedule
Trade-off analysis is fundamental in all systematic decision making.
Concept validation
In concept selection, trade-off analysis should be:
+ Organized - set up as a distinct process
* Exhaustive - consider the full range of alternatives
+ Semiquantitative - use relative weightings of criteria
+ Comprehensive - consider all major characteristics
* Documented - describe the results fully
Justification for the development of the selected concept should:
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/8/print 26/29


===== C8 page 27 =====
11/19/26, 1:32 PM zyBooks
* Show the validity of the need to be met.
+ State reasons for selecting the concept over the alternatives.
* Describe program risks and means for containment.
* Give evidence of detailed plans, such as WBS, SEMP, and so on.
* Give evidence of previous experience and successes.
+ Present life cycle costing.
+ Cover other relevant issues, such as environmental impact.
Traditional vs. Agile SE
Concept evaluation needs attention by the systems engineer in order for the outcomes to be known in a
timely manner. Agile approaches may help by presenting the competitive concepts in a similar manner,
sharing views between analysis teams, and effectively performing quantitative evaluation of the leading
candidates.
8.10 Problems
Ry Exercise | 8.10.1 (©)
(a) Explain why it is necessary to examine a number of alternative system concepts prior to defining
a set of system performance requirements for the purpose of competitive system acquisition.
Given the topic of public transportation, generate three to five alternative system concepts.
Ry EXERCISE = 8.10.2 ®
(a) In considering potential system concepts to meet the operational requirements for a new
system, there is frequently a particular concept that appears to be an obvious solution to the
system requirements. Knowing that premature focusing on a "point solution" is poor SE practice,
describe two approaches for identifying a range of alternative system concepts for
consideration
Ry EXERCISE = 8.10.3 ®
(a) Discuss how LP concepts could be applied to the systems engineer working on a public
transportation system concept. Describe two objectives that the transportation system would
achieve. Describe three variables that the public transportation system would need to consider in
order to achieve these objectives
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/8/print 27129


===== C8 page 28 =====
11/19/26, 1:32 PM zyBooks
Ry EXERCISE | 8.10.4 ©)
(a) Discuss how decision analysis concepts could be applied to the systems engineer working on a
public transportation system concept. Describe two objectives that the transportation system
would achieve. Describe three decision variables that the public transportation system would
need to consider in order to achieve these objectives
Ry EXERCISE = 8.10.5 ®
(a) Given the personal automobile as the predecessor system to transport users from their homes to
their offices, develop five to seven alternative concepts. Organize them by technology used and
develop three to five criteria for which to compare all alternatives.
8.11 References
Bipartisan Policy Center (2012). "What Is Driving US Health Care Spending.” America's Unsustainable Health
Care Cost Growth. Washington, DC: Bipartisan Policy Center.
Defense Acquisition University. Defense Acquisition Guidebook . https://www.dau.edu/guide books/Shared
Documents HTML/Chapter3SystemsEngineering.aspx (accessed 2 February 2018).
Department of Homeland Security (2008). Acquisition Instruction/Guidebook 102-071-001, Version 1.9
Department of Homeland Security (2015). DHS Directives System 102-01, Acquisition Management
Directive.
NASA (2012). NASA Procedural Requirements NPR 7120.5E, NASA Space Flight Program and Project
Management Requirements w/Changes 1-16.
Parnell, G.S. (ed.) (2016). Trade-Off Analytics: Creating and Exploring the System Tradespace. Wiley.
Shortell, T.M. (ed.) (2015). INCOSE Systems Engineering Handbook: A Guide for System Life Cycle Processes
and Activities, 4e. Wiley.
Further reading
Baker, L., Clemente, P., Cohen, B. et al. Foundational concepts for model driven system design. INCOSE
Model Driven Design Interest Group Paper. https://www.opengroup.org/togaf (accessed 2 February 2020).
Balmelli, L., Brown, D., Cantor, M., and Mott, M. (2006). Model-driven systems development . IBM Systems
Journal 45 (3): 569-585.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/8/print 28/29


===== C8 page 29 =====
11/19/26, 1:32 PM zyBooks

Blanchard, B. and Fabrycky, W. (2013). Systems Engineering and Analysis, 5e. Prentice Hall.

Donndelinger, J. (2007). Information flow and decision-making in advanced vehicle development.
https://www.mne.psu.edu/simpson/courses/me546/lectures/me579.Cafeo.GM slides. pdf (accessed 23
December 2018).

Estefan, J.A. (2008). Survey of Model-Based Systems Engineering (MBSE) Methodologies, INCOSE Technical
Document INCOSE-TD-2007-003-02, Revision B. INCOSE.

Fowler, M. (2004). UML Distilled: A Brief Guide to the Standard Object Modeling Language, 3e. Addison-
Wesley.

Hillier, F. and Lieberman, G. (2009). Introduction to Operations Research, 9e. McGraw-Hill.

Hoffmann, H. (2008). SysML-Based Systems Engineering Using a Model-Driven Development Approach.
Telelogic White Paper, Version 1.
http:/www.ccose.org/media/upload/SysML_based_systems_engineering-08.pdf (accessed 2 February
2020).

Sage, A.P. and Armstrong, J.E. Jr. (2000). Introduction to Systems Engineering. Wiley, Chapter 3.

Taha, H. (2017). Operations Research: An Introduction, 10e. Pearson.

United States Government Accountability Office (2009). GAO Cost Estimating and Assessment Guide: Best
Practices for Developing and Managing Capital Program Costs, GAO-09-3SP. US Government.

Winston, W. (2003). Operations Research: Applications and Algorithms, 4e. Cengage Learning.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/8/print 29/29

```
