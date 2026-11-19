---
type: raw
source: raw/docs/C17.pdf
created: 2026-11-19
method: OCR (pdfjs-dist 4.10.38 render at 2x + tesseract.js 5.1.1 eng)
---
# C17 — SYE 6490 zyBooks chapter 17 (OCR text)

> Machine OCR of the image-only PDF [[C17.pdf]]. Raw source: do not edit. Figures and quiz selections may be garbled.

```text


===== C17 page 1 =====
11/19/26, 1:36 PM zyBooks
17.1 Testing and evaluating the total system
Testing is often combined with the integration phase as the system is being developed and is often
executed to ensure that the integration efforts were done correctly. The success of the evaluation effort is
also highly dependent on the advance planning and preparation for this effort that was accomplished
during the previous phases. A detailed test and evaluation master plan (TEMP) is required to be
formulated by the end of concept exploration and elaborated at each step thereafter. In practice such
planning usually remains quite general until well into the engineering design phase for several reasons:
1. The specific test approach is dependent on just how the various system elements are physically
implemented
2. Test planning is seldom allocated adequate priority in either staffing or funding in the early phases of
system development.
3. Simulating the system operational environment is almost always complicated and costly.
The purpose of this chapter is to describe the essential activities that are typically required in this phase, a
number of the problems that are commonly encountered, and some of the approaches to helping
overcome the resulting obstacles. Additional topics will include human factors and system of systems
(SoS) considerations while developing the testing approach to the system.
Place of evaluation in the system life cycle
It was seen in another chapter that the general process of test and evaluation is an essential part of every
phase of system development, serving as the validation step of the systems engineering method. It can be
generally defined as embodying those activities necessary to reveal the critical attributes of a product (in
this case a system element, such as a subsystem or component) and compare them with expectations in
order to deduce the product's readiness for succeeding activities or processes. In the integration and
evaluation phase, the process of test and evaluation becomes the central activity, terminating with the
evaluation of the total system in a realistic replica of its intended operational environment.
Figure 17.1.1 is a schedule and level-of-effort view, which shows the overlap of the integration and
evaluation phase with the engineering design phase.
Figure 17.1.7: Evaluation phase in relation to engineering design.
https://leam. zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/17/print 1/40


===== C17 page 2 =====
11/19/26, 1:36 PM zyBooks
te a a Se a Se i Fea te cube Bunt aR ran Sa ON
] he
Eileen | Component Deficiency is a
Sa ; design and test correction LL .
[] Re
[]
Test requirements Test deficiencies
Integration :
and evaluation Test planning System and subsystem System Operational
and preparation integration test evaluation
phase
The differences in the primary objectives, activities, and technical participants of the integration and
evaluation phase from those of the engineering design phase are summarized in the following paragraphs.
Program focus.
The engineering design phase is focused on the testing of the individual system components, and is
typically carried out by a number of different engineering organizations, with systems engineering and
program management oversight being exercised by the system testing specialists. On the other hand, the
evaluation phase is concerned with assembling and integrating these engineered components into a
complete working system, creating a comprehensive system test environment and evaluating the system
as a whole.
Program participants.
The primary participating technical groups in the evaluation phase are systems engineering, test
engineering, and design engineering. Their functions are pictured in the Venn diagram of Figure 17.1.2,
which shows the activities that are primary ones for each technical group and those that are shared.
Systems engineering is shown as having the prime responsibility for defining the test requirements and
evaluation criteria. It shares the responsibility for test planning with test engineering and the definition of
test methodology and data to be collected with design engineering. Test engineering has responsibility for
test conduct and data analysis; it usually provides a majority of the technical effort during this period. In
many programs, design engineering has the prime responsibility for test equipment design. It is also
responsible for component design changes to eliminate deficiencies uncovered in the test and evaluation
process.
yep TION 17.1.1: Testing Participants. []
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/17/print 2/40


===== C17 page 3 =====
11/19/26, 1:36 PM zyBooks
Which of the following disciplines is a major UJ
participant in system test and evaluation?
(O Design engineering
O Risk management
O Potential users
Figure 17.1.2: System test and evaluation team.
Systems
engineering
Test requirements
and evaluation
Test. 1 Test
measurements, planning
Test
architecture
— Jest en, oes I
engineering equipment gl 9
requirements
Test equipment Test conduct
and analysis
Management scrutiny.
A large-scale system development program represents a major commitment of government and/or
industrial funds and resources. When the development reaches the stage of system integration and
testing, management scrutiny becomes intense. Any real or apparent failures are viewed with alarm, and
temptations to intervene become strong. It is especially important that the program management and
systems engineering leadership have the full confidence of top management, and authority to act, at this
time.
Design materialization status
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/17/print 3/40


===== C17 page 4 =====
11/19/26, 1:36 PM zyBooks
The status of system materialization in the integration and evaluation phase is shown in Table 17.1.1. The
table entries identifying the principal activities in this phase are seen to be in the upper right-hand corner,
departing sharply from the downward progression of activities in the previous phases. This corresponds to
the fact that in the other phases the activities referred to the stepwise materialization of the individual
component building blocks, progressing through the states of visualization, functional definition, and
physical definition to detailed design, fabrication, and testing. In contrast, the activities in the integration
and evaluation phase refer to the stepwise materialization of the entire system as an operational entity,
proceeding through the integration and test of physically complete components into subsystems, and
these into the total system.
Table 17.1.1: Status of system materialization at integration and evaluation
phase.
Concept development Engineering development
Integ
Needs Concept Concept Advanced Engineering a
Phase / Level analysis exploration definition development design eval
System Define Identify, Define Validate
system explore, and | selected concept
capabilities synthesize concept with
and concepts specifications
effectiveness
Subsystem Define Define Validate
requirements | functional subsystems
and ensure and physical
feasibility architecture
Component Allocate Define Design
functions to specifications and test
components
Subcomponent Visualize Allocate Design
functions to
subcomponents
Part Make or
buy
x J >
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/17/print 4/40


===== C17 page 5 =====
11/19/26, 1:36 PM zyBooks
A very important feature of the materialization status is the characterization of interactions and interfaces.
This process should have been completed in the previous phase, but cannot be fully validated until the
whole system is assembled. The inevitable revelation of some incompatibilities must therefore be
anticipated as the new system is integrated. Their prompt identification and resolution is a top priority of
systems engineering. Accomplishing the integration of interfaces and interactions may not appear to be a
major increase in the materialization of a system, but in reality it is a necessary (and sometimes difficult)
step in achieving a specified capability.
This view of the activities and objectives of the integration and evaluation phase can be further amplified
by expanding the activities pictured in the last column of Table 17.1.1. This is demonstrated in Table
17.1.2, in which the first column lists the system aggregation corresponding to the integration level as in
Table 17.1.1, the second column indicates the nature of the environment in which the corresponding
system element is evaluated, the third column lists the desired objective of the activity, and the fourth
column defines the nature of the activity, expanding the corresponding entries in Table 17.1.1. The
sequence of activities, which proceeds upward in the above table, starts with tested components and
integrates these into subsystems and then into the total system. The process then evaluates the system,
first in a simulated operational environment and finally in a realistic version of the environment in which
the system is intended to operate. Thus, as noted earlier, in the integration and evaluation phase, the
process of materialization refers to the system as a whole and represents the synthesis of the total
operational system from the previously physically materialized components.
Table 17.1.2: System integration and evaluation process.
Integration
level Environment Objective Process
System Real operational Demonstrated operational Operational test and
environment performance evaluation
System Simulated operational = Demonstrated compliance Developmental test and
environment with all requirements evaluation
System Integration facility Fully integrated system System integration and
test
Subsystem Integration facility Fully integrated subsystems Subsystem integration
and test
Component = Component test Verified component Component test
equipment performance
PARTIeIATION 17.1.2: Testing Environments. []
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/17/print 5/40


===== C17 page 6 =====
11/19/26, 1:36 PM zyBooks
Which environment would the total system OJ
be tested within?
O Development facility
O Real operational environment
O Customer's testing facility
Systems engineering method in evaluation
Since the structure of the evaluation phase does not conform to the characteristics of the preceding
phases, the application of the systems engineering method is correspondingly different. In this phase, the
requirements analysis or problem definition step corresponds to test planning - the preparation of a
comprehensive plan of how the integration and evaluation tests are to be carried out. Since the functional
design of the system and its components has been completed in previous phases, the functional definition
step in this phase relates to the test equipment and facilities which should be defined as part of test
preparation. The physical definition or synthesis step corresponds to subsystem and system testing
facilities and events, the components having been implemented in previous phases. The design validation
step corresponds to system test and evaluation.
The organization of the principal sections in this chapter will follow the order of the above sequence
However, it is convenient to combine test planning and test equipment definition into a single section on
test planning and preparation and divide system test and evaluation into two Sections 17.2 and 17.3.
Test planning and preparation
Typical activities include:
+ Reviewing system requirements and defining detailed plans for integration and system testing.
* Defining the test requirements and functional architecture.
Developmental system testing.
Typical activities include:
* Performing system-level tests over the entire operating regime and comparing system performance
with expectations.
* Developing test scenarios exercising all system operating modes.
+ Eliminating all performance deficiencies.
Operational test and evaluation.
Typical activities include:
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/17/print 6/40


===== C17 page 7 =====
11/19/26, 1:36 PM zyBooks
* Performing tests of system performance in a fully realistic operational environment under the
cognizance of an independent test agent.
* Measuring degree of compliance with all operational requirements and evaluating readiness of the
system for full production and operational deployment.
Agile systems engineering testing
Agile principles are also applied to testing the incremental products that are developed. Through
engagement with the customers or end users, there is a better alignment of designing to coding than to
testing. This alignment may occur through more frequent and richer communication between the
developers, testers, and users. Wheway's (2016) research of agile projects that adopt the scrum approach
with a three months delivery cycle and two weeks lifecycle enabled the cross-functional teams to
decompose a finer level of detail in the products to enable this alignment.
Agile methods were studied in selected Department of Defense (DoD) (2008) programs as the
development team focused and refined the requirements as the software developers were conducting
their development, which was found to be superior than the method of simply implementing requirements
that were decided long before the developers had any role in understanding the user needs. Agile teams
would hear the customer story, specify the requirements, write test cases based on these requirements,
refactoring to add and test new features, and demonstrate the capabilities.
Wrubel et al. (2014) evaluated the testing methods in agile software development projects. Their
observations led to automating the testing process as much as possible and could allow more insight into
the quality of the software products being developed. A regression test approach was taken within each
sprint to evaluate the existing and newer features. Through a continual integration and testing approach,
this was found to build confidence in the project and helped to avoid surprises at the main testing
milestones. This sprint approach assisted with the development of building only what is necessary for the
system.
Physical test configuration
Integration testing requires versatile and readily reconfigurable integration facilities. To understand their
operation, it is useful to start with a generic model of a system element test configuration. Such a model is
illustrated in Figure 17.1.3 and is described below.
Figure 17.1.3: System element test configuration.
https://leam. zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/17/print 7140


===== C17 page 8 =====
11/19/26, 1:36 PM zyBooks
System Test response
element
2)
8
Input lag Output
generator 2 analyzer
Predicted Test
Input Element response Hata
commands model
Test g
est <
Co z Performance
unit = comparator
Test criteria
Test | ete 1]
Test manager Test performance
commands
The system element (component or subsystem) under test is represented by the block at the top center of
the figure. The input generator converts test commands into exact replicas, functionally and physically, of
the inputs that the system element is expected to receive. These may be a sequence of typical inputs
covering the range expected under operational conditions. The input signals in the same or simulated
form are also fed to the element model. The output analyzer converts any outputs that are not already in
terms of quantitative physical measures into such form. Whether or not the data obtained in the tests are
compared in real time with predicted responses from the element model, they should also be recorded,
along with the test inputs and other conditions, for subsequent analysis. In the event of discrepancies, this
permits more detailed diagnosis of the source of the problem and subsequent comparison with results of
suitably modified elements.
The element model, pictured in the center of the Figure 17.1.3, has the function of reproducing very
precisely the response that the component or subsystem under test is expected to produce to each input,
according to its performance specifications. The element model may take several forms. At one extreme it
may be a specially constructed and validated replica of the system element itself. At the other, it may be a
mathematical model of the element, perhaps as simple as a table look-up if the predicted performance is
an explicit function of the input. How it is configured determines the form of input required to drive it.
The test manager introduces a function not represented in the basic test architecture of Figure 17.1.2.
Because the testing of most elements of complex systems is a complicated process, it requires active
supervision by a test engineer, usually supported by a control console. This allows critical test results to be
interpreted in real time in terms of required performance, so that the course of testing can be altered if
significant deviations are observed.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/17/print 8/40


===== C17 page 9 =====
11/19/26, 1:36 PM zyBooks
The performance comparator matches the measured system element outputs with the expected outputs
from the element model in accordance with test criteria provided by the test manager. The comparison
and assessment is performed in real time whenever practicable to enable rapid diagnosis of the source of
deviations from expected results, as noted previously. The evaluation criteria are designed to reflect the
dependence of the operational performance on individual performance parameters.
Most actual test configurations are considerably more complex than the simplified example in Figure
17.1.3. For example, tests may involve simultaneous inputs from several sources involving various types
of system elements (e.g. signal, material, mechanical, etc.) each requiring a different type of signal
generator. Similarly, there are usually several outputs, necessitating different measuring devices to convert
them into forms that can be compared with predicted outputs. The tests may also involve a series of
programmed inputs representing typical operating sequences, all of which must be correctly processed.
Itis clear from the above discussion that the functionality embodied in the test configuration of a system
element is necessarily comparable with that of the element itself. Hence, designing the test equipment is
itself a task of comparable difficulty with that of developing the system element. One factor that makes
the task somewhat simpler is that the environment in which the test equipment operates is usually benign,
whereas the system operating environment is often severe. On the other hand, the precision of the test
equipment must be greater than that of the system element to ensure that it does not contribute
significantly to measured deviations from the specified element performance.
Test conduct and analysis.
The determination of whether or not a given step in the integration process is successful requires
matching the outputs of the partially assembled components against their expected values as predicted
by the model. The effort required to make this comparison depends on the degree of automation of the
test configuration and of the analytical tools embodied in the performance comparator block in Figure
17.1.3. The trade-off between the sophistication of the test and analysis tools and the analysis effort itself
is one of the critical decisions to be made in planning the integration process.
In scheduling and costing the integration effort, it must be expected that numerous deviations will be
observed in the measured performance from that predicted by the model, despite the fact that all
components presumably have previously passed qualification tests. Each discrepancy must be dealt with
by first documenting it in detail, identifying the principal source(s) of the deviations, and devising the most
appropriate means of eliminating or otherwise resolving the discrepancy.
It should be emphasized that in practice most failures observed during the integration process are usually
due to causes other than component malfunctions. Some of the most frequently occurring problem areas
are faulty test equipment or procedures, misinterpretation of specifications, unrealistically tight tolerances,
and personnel error. These are discussed in the succeeding paragraphs.
There are several reasons why faults are frequently found in the test equipment
1. The amount of design effort allocated to design and fabrication of test equipment is far smaller than
the effort spent on component design
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/17/print 9/40


===== C17 page 10 =====
11/19/26, 1:36 PM zyBooks
2. The test equipment must be more precise than the components to ensure that its tolerances do not
contribute significantly to observed deviations from predictions.
3. The equipment used to test separately an individual component may not be exactly the same as that
incorporated into the integration test facility, or its calibration may be different
4. The predictions of expected performance of the element under test by the element model may be
imperfect due to the impossibility of modeling exactly the behavior of the test element.
Not infrequently, the specifications of interfaces and interactions among components permit different
interpretations by the designers of interfacing components. This can result in significant mismatches
when the components are assembled. There is no practical and foolproof method of entirely eliminating
this source of potential problems. Their number can, however, be minimized through critical attention to
and review of each interface specification prior to its release for design of the associated hardware or
software. In most cases, establishing an interface coordination team, including all involved contractors,
has proven to be advantageous
PARTICIPATION . N
rn 17.1.3: Testing Interfaces []
How can potential mismatches be J
minimized between designers of
components that need to be connected?
o Critical reviews of interface
specifications and designs
O Publish interface designs
o Establishing an interface
coordination team
To ensure that interfacing mechanical, electrical, or other elements fit together and interact properly, the
specifications for each separate element must include the permitted tolerances (deviations from
prescribed values) in the interacting quantities. For example, if the interfacing components are held
together by bolts, the location of the holes in each component must be specified within a plus/minus
tolerance of their nominal dimensions. These tolerances must allow for the degree of precision of
production machinery, as well as normal variations in the size of standard bolts. If the specified tolerances
are too tight, there will be excessive rejects in manufacture; if too loose, there will be occasional
misalignments, causing fit failures.
Personnel errors are a common source of test failure and one that can never be completely avoided. Such
failures may occur because of inadequate training, unclear or insufficiently detailed test procedures, overly
complex or demanding test methods, fatigue, or simple carelessness. Errors of this type can occur at any
point in the planning, execution, and support of the testing process.
Changes.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/17/print 10/40


===== C17 page 11 =====
11/19/26, 1:36 PM zyBooks
If the diagnosis of a faulty test traces the problem to a component design feature, it is necessary to
undertake a highly expedited effort to determine the most practical and effective means of resolving the
problem. At this stage of development, the design should be under strict configuration management.
Since any significant change will be costly and potentially disruptive, all means of avoiding or minimizing
the change must be explored and several alternatives examined. The final decision will have to be made at
the program management level if significant program cost and schedule changes are involved
If there is no "quick fix" available, consideration may be given to seeking a waiver to deviate from a certain
specification for an initial quantity of production units so as to afford adequate time to design and validate
the change prior to its release for production. Not infrequently, careful analysis reveals that the effect of
the deviation on operational performance is not sufficient to warrant the cost of making the change, and a
permanent waiver is granted. Systems engineering analysis is the key to determining the best course of
action in such circumstances and to advocating its approval by management and the customer.
17.2 Developmental system testing
The system integration process was seen to be focused on ensuring that component and subsystem
interfaces and interactions fit together and function as they were designed. Once this is accomplished, the
system may, for the first time, be tested as a unified whole to determine whether or not it meets its
technical requirements, for example, performance, compatibility, reliability, maintainability, availability
(RMA), safety, and so on. The above process is referred to as verification that the system satisfies its
specifications. Since the responsibility for demonstrating successful system verification is a necessary
part of the development process, it is conducted by the system developer and will be referred to as
developmental system testing.
System testing objectives
While the primary emphasis of developmental system-level testing is on the satisfaction of system
specifications, evidence must also be obtained concerning the system's capability to satisfy the
operational needs of the user. If any significant issues exist in this regard, they should be resolved before
the system is declared ready for operational evaluation. For this reason the testing process requires the
use of a realistic test environment, extensive and accurate instrumentation, and a detailed analysis
process that compares the test outputs with predicted values and identifies the nature and source of any
discrepancies to aid in their prompt resolution. In a real sense, the tests should include a “rehearsal” for
operational evaluation.
In the case of complex systems, there are frequently several governing entities in the acquisition and
validation process that must be satisfied that the system is ready for full-scale production and operational
use. These typically include the acquisition or distribution agency (customer), which has contracted for the
development and production of the system, and in the case of products to be used by the public, one or
more regulatory agencies (certifiers) concerned with conformance with safety or environmental
regulations. In addition, the customer may have an independent testing agent who must pass favorably on
the system's operational worth. In the case of a commercial airliner, the customer is an airline company,
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/17/print 11/40


===== C17 page 12 =====
11/19/26, 1:36 PM zyBooks

and the certification agencies are the Federal Aviation Administration (FAA) and Civil Aeronautics Board
(CAB). For military systems, the customers are the service acquisition agencies, each of which has an
operational test arm, such as the Navy's Operational Test and Evaluation Force (OPTEVFOR).

An essential precondition to system-level testing is that component and integration testing has been
successfully completed and documented. When system test failures occur in components or subsystems
because of insufficient testing at lower levels, the system evaluation program risks serious delays. A
required "stand down" at this point in the program is time consuming, expensive, and may subject the
program to a critical management review. It is axiomatic, therefore, that the system test program should
not be started unless the developer and customer have high confidence in the overall system design and
in the quality of the test equipment and test plans.

Despite careful preparation, the test process should be conducted with the expectation that something
may go wrong. Consequently, means must be provided to quickly identify the source of such unexpected
problems and to determine what, within the bounds of acceptable costs in money and time, can be done
to correct them. Systems engineering knowledge, judgment, and experience are crucial factors in the
handling of such "late-stage" problems.

Developmental test planning

The provisions of the defense TEMP regarding developmental test and evaluation state, in part, that plans
should:

« Define the specific technical parameters to be measured

+ Summarize test events, test scenarios, and the test design concept

List all models and simulations to be used

+ Describe how the system environment will be represented.

System test configuration

System testing requires that the test configuration be designed to subject the system under test to all of
the operational inputs and environmental conditions that it is practical to reproduce or simulate and to
measure all of the significant responses and operating functions that the system is required to perform.
The sources for determining which measurements are significant should be found largely in system-level
requirements and specifications. The principal elements that must be present in a system test
configuration are summarized below and discussed in subsequent paragraphs of this section.

System inputs and environment.

1. The test configuration must represent all conditions that affect the system's operation, including not
only the primary system inputs but also the interactions of the system with its environment.

2. As many of the above conditions as practicable should be exact replicas of those that the system
will encounter in its intended use. The others should be simulated to realistically represent their
functional interactions with the system.

https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/17/print 12/40


===== C17 page 13 =====
11/19/26, 1:36 PM zyBooks

3. Where the real operational inputs cannot be reproduced or simulated as part of the total test
configuration (e.g. the impact of rain on an aircraft flying at supersonic speed), special tests should
be carried out in which these functions can be reproduced and their interaction with the system
measured.

System outputs and test points.

1. All system outputs required for assessing performance should be converted into measurable
quantities and recorded during the test period.

2. Measurements and recordings should also be made of the test inputs and environmental conditions
to enable correlation of the variations in inputs with changes in outputs.

3. A sufficient number of internal test points should be monitored to enable tracing the cause of any
deviations from expected test results to their source in a specific subsystem or component.

Test conditions.

1. To help ensure that contractor system testing leads to successful operational evaluation by the
customer, it is important to visualize and duplicate, insofar as possible, the conditions to which the
system is most likely to be subjected during operational evaluation.

2. Some system tests may intentionally overstress selected parts of the system to ensure system
robustness under extreme conditions. For example, it is common to specify that a system degrade
"gracefully" when overstressed, rather than suddenly crash. This type of test also includes validating
the procedures that enable the system to recover to full capability.

3. Wherever practicable, customer operating and evaluation agent personnel should be involved in
contractor system testing. This provides an important mutual exchange of system and operational
knowledge that can result in better planned and more realistic system tests and more informed test
analysis.

PARTIeIATION 17.2.1: System Test Configuration. []
Which of the following is a principal element J
of system test configuration?

When real conditions are simply

O not possible, document those
conditions and move on.
Video of the full test is essential

(© to capture outputs that may not
be measured.

o Sufficient internal test points
should be monitored.

https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/17/print 13/40


===== C17 page 14 =====
11/19/26, 1:36 PM zyBooks
Development of test scenarios
In order to evaluate a system over the range of conditions which it is expected to encounter in practice, as
defined in top-level system requirements, a structured series of tests must be planned to explore
adequately all relevant cases. The tests should seek to combine a number of related objectives in each
test event, so that the total test series is not excessively prolonged and costly. Further, the order in which
tests are conducted should be planned so as to build upon the results of preceding tests, as well as to
require the least amount of retesting in the event of an unexpected result
Composite system tests of the type described above are referred to as test events conducted in
accordance with test scenarios, which define a series of successive test conditions to be imposed on the
system. The overall test objectives are allocated among a set of such scenarios, and these are arranged in
a test event sequence. The planning of test scenarios is a task for systems engineers with the support of
test engineers, because it requires a deep understanding of the system functions and internal and external
interactions.
The combination of several specific test objectives within a given scenario usually requires that the
operational or environmental inputs to the system must be varied to exercise different system modes or
stress system functions. Such variations must be properly sequenced to produce maximum useful data.
Decisions have to be made as to whether or not the activation of a given test event will depend on a
successful result of the preceding test. Similarly, the scenario test plan must consider what test results
outside expected limits would be cause for interrupting the test sequence, and if so when the sequence
would be resumed
System performance model
In describing the testing and integration of system components, a necessary element was stated to be a
model of the component that predicted how it is expected to respond to a given set of input conditions.
The model is usually either a combination of physical, mathematical and hybrid elements, or wholly a
computer simulation.
In predicting the expected behavior of a complex system in its totality, it is usually impractical to construct
a performance model capable of reproducing in detail the behavior of the whole system. Thus, in system-
level tests the observed system performance is usually analyzed at two levels. The first is in terms of the
end-to-end performance characteristics that are set forth in the system requirements documents. The
second is at the subsystem or component level where certain critical behavior is called for. The latter is
especially important when an end-to-end test does not yield the expected result, and it is required to locate
the source of the discrepancy.
Decisions as to the degree of modeling that is appropriate at the systern test level are very much a
systems engineering function, where the risks of not modeling certain features have to be weighed against
the effort required. Since it is impractical to test everything, the prioritization of test features, and hence of
model predictions, must be based on a system-level analysis of the relative risks of omitting particular
characteristics.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/17/print 14/40


===== C17 page 15 =====
11/19/26, 1:36 PM zyBooks

The design, engineering, and validation of system performance models is itself a complex task and must
be carried out by the application of the same systems engineering methods used in the engineering of the
system itself. At the same time, pains must be taken to limit the cost of the modeling and simulation effort
to an affordable fraction of the overall system development. The balance between realism and cost of
modeling is one of the more difficult tasks of systems engineering.

Engineering development model

As mentioned earlier, the system test process often requires that essentially all of the system be subjected
to testing before the final system has been produced. For this reason, it is sometimes necessary to
construct a prototype, referred to as an "engineering development model" (EDM), for test purposes,
especially in the case of very large complex systems. An EDM must be as close as possible to the final
product in form, fit, and function. For this reason, EDMs can be expensive to produce and maintain and
must be justified on the basis of their overall benefit to the development program.

System test conduct

The conduct of contractor system tests is usually led by the test organization, which was also involved in
the integration testing phase and is intimately familiar with system design and operation. There are,
however, numerous other important participants.

Test participants.

As shown in Figure 17.1.2, systems engineers should have been active in the planning of the test program
from its inception and should have approved the overall test plans and test configurations. Equally critical
systems engineering function is that of resolving discrepancies between actual and predicted test results.
As mentioned previously, those may arise from a variety of sources and must be quickly traced to the
specific system or test element responsible; a system-level approach must be taken to devise the most
effective and least disruptive remedy.

Design engineers are also key participants, especially in the engineering of test equipment and analysis of
any design problems encountered during testing. In the latter instance, they are essential to effect quickly
and expertly such design changes as may be required to remedy the deficiency.

Engineering specialists, such as reliability, maintainability, and safety engineers, are essential participants
in their respective areas. Of particular importance is the participation of specialists in the testing of
human-machine interfaces, which are likely to be of critical concern in the operational evaluation phase
Data analysts must participate in test planning to ensure that appropriate data are acquired to support
performance and fault diagnostic analysis.

As noted earlier, while system testing is under the direction of the developer, the customer and/or the
customer's evaluation agent will often participate as observers of the process and use this opportunity to
prepare for the coming operational evaluation tests. It is always advantageous for customer test
personnel to receive some operating training during this period.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/17/print 15/40


===== C17 page 16 =====
11/19/26, 1:36 PM zyBooks
Safety.
Whenever system testing occurs, there must be a section of the test plan that specifically addresses
safety provisions. This is best handled by assigning one or more safety engineers to the test team, making
them responsible for all aspects of this subject. Many large systems have hazardous-exposed moving
parts, pyrotechnic and/or explosive devices, high voltages, dangerous radiation, toxic materials, or other
characteristics that require safeguards during testing. This is particularly true of military systems.
In addition to the system itself, the external test environment may also pose safety problems. The safety
engineers must brief all participating test personnel on the potential dangers that may be present, provide
special training, and supply any necessary safety equipment. Systems engineers must be fully informed
on all safety issues and be prepared to assist the safety engineers as required
Test analysis and evaluation
Test analysis begins with a detailed comparison of system performance, as a function of test stimuli and
environments, with that predicted by the system performance model. Any deviations must trigger a
sequence of actions designed to resolve the discrepancies.
Diagnosing the sources of discrepancies.
In all discrepancies in which the cause is not obvious, systems engineering judgment is required to
determine the most promising course of action for identifying the cause. Time is always of the essence,
but never as much so as in the middle of system-level evaluation. The cause of a test discrepancy can be
due to a fault in (i) test equipment, (ii) test procedures, (iii) test execution, (iv) test analysis, (v) the system
under test, or (vi) occasionally, to an excessively stringent performance requirement. As noted previously,
faults are frequently traceable to one of the first four causes, so that these should be eliminated before
contemplating emergency system fixes. However, since there is seldom time to investigate possible
causes one at a time, it is usually prudent to pursue several of them in parallel. It is here that the
acquisition of data at many test points within the system may be essential to rapidly narrow the search
and indicate an effective priority of investigative efforts. This is also a reason why test procedures must be
thoroughly understood and rehearsed well in advance of actual testing.
PARTICIPATION N
ACTIVITY 17.2.2: Test Analysis. []
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/17/print 16/40


===== C17 page 17 =====
11/19/26, 1:36 PM zyBooks
Which set of activities constitutes the UJ
primary actions of test analysis and
evaluation?
Identifying discrepancies;
O planning for resolution; and
executing the resolution plan
Identifying discrepancies;
o deciding which to resolve; and
resolving only critical
discrepancies
Identifying discrepancies;
O diagnosing the source; and
resolving the discrepancies.
Dealing with system performance discrepancies
If a problem is traced to the system under test, then it becomes a matter of deciding if it is minor and
easily corrected, or serious, and/or not understood, in which case delays may be required, or not serious
and agreeable to contractor and customer that corrective action may be postponed.
The above decisions involve one of the most critical activities of systems engineers. They require a
comprehensive knowledge of system design, performance requirements, and operational needs, and of
the "art of the possible." Few major discrepancies at this stage of the program can be quickly corrected;
any design change initiates a cascade of changes in design documentation, test procedures, interface
specifications, production adjustments, and so on. In many instances there may be alternative means of
eliminating the discrepancy, such as by software rather than hardware changes. Many changes propagate
well beyond their primary location. Dealing with such situations usually requires the mobilization of a "tiger
team" charged with quickly reaching an acceptable resolution of the problem.
Any change made to the system raises the question whether or not the change requires the repetition of
tests previously passed - another systems engineering issue with a serious impact on program schedule
and cost.
In cases where the system performance discrepancy is not capable of being eliminated in time to meet
established production goals, the customer has the option of choosing to accept release of the system
design for limited production, assuming that it is otherwise operationally suitable. Such a decision is taken
only after exhaustive analysis has been made of all viable alternatives, and usually provides for later back
fitting of the initial production systems to the fully compliant design.
17.3 Operational test and evaluation
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/17/print 17/40


===== C17 page 18 =====
11/19/26, 1:36 PM zyBooks

In previous periods of subsystem and system testing, the basis of comparison was a model that predicted
the performance expected from an ideal implementation of the functional design. In system operational
evaluation the test results are compared with the operational requirements themselves, rather than to their
translation into performance requirements. Thus, the process is focused on validation of the system
design in terms of its operational requirements, rather than on verification that it performs according to
specifications.

The operational evaluation of a new system is conducted by the customer, or by an independent test
agent acting on the customer's behalf. It consists of a series of tests in which the system is caused to
perform its intended functions in an environment identical or closely similar to that in which it will operate
in its intended use. The satisfactory performance of the system in meeting its operational requirements is
a necessary prerequisite to initiation of production and deployment. In the case of systems built for public
use, such as commercial aircraft, there will also be special tests or inspections by government agents
responsible for certifying the product's safety, environmental suitability, and other characteristics subject
to government regulation.

Operational test objectives

Operational test and evaluation is focused on operational requirements, mission effectiveness, and user
suitability. The subject of operational evaluation is usually a preproduction prototype of the system. The
expectation is that all obvious faults will have been eliminated during development testing and that any
further significant faults may cause suspension of evaluation tests, pending their elimination by the
developer. The limitations of time and resources normally available for operational evaluation require
careful prioritization of test objectives. A generally applicable list of high-priority areas for testing includes
the following:

1. New features - Features designed to eliminate deficiencies in a predecessor system are likely to be
the areas of greatest change and hence greatest uncertainty. Testing their performance should be a
top priority.

2. Environmental susceptibility - Susceptibilities to severe operational environments are areas least
likely to have been fully tested. Operational evaluation is sometimes the first opportunity to subject
the system to conditions closely resembling those that it is designed to encounter.

3. Interoperability - Compatibility with external equipment, subject to nonstandard communication
protocols and other data link characteristics, makes it essential to test the system when it is
connected to the same or functionally identical external elements as it will be connected to in its
operational condition.

4. User interfaces - How well the system users/operators are able to contro! its operations, that is, the
effectiveness of the system human-machine interfaces, must be determined. This includes
assessing the amount and type of training that will be required, the adequacy of training aids, the
clarity of displays, and the effectiveness of decision support aids.

PARTORATIN | 1 3 1 reli Opjectives. []
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/17/print 18/40


===== C17 page 19 =====
11/19/26, 1:36 PM zyBooks
Which of the following is a typical and UJ
appropriate objective for operational test and
evaluation?
O New system features or attributes
O Component design
QO Internal interfaces
Example: operational evaluation of an airliner.
The function of a commercial airliner is to transport a number of passengers and their luggage from a
given location to remote destinations, rapidly, comfortably, and safely. Its operational configuration is
illustrated by a so-called "context diagram" in Figure 17.3.1a. The diagram lists the principal operational
inputs and outputs, together with the ambient and support environments, that contribute to and affect the
operation of the system. The principal inputs besides passengers and luggage are fuel, flight crew, and
navigation aids. Numerous secondary but important functions such as those relating to the comfort of the
passengers (food, entertainment, etc.) that must also be considered are omitted from the figure for the
sake of clarity. The operational flight environment includes the flight medium, with its variation in pressure,
temperature, wind velocity, and weather extremes, which the system must be designed to withstand with
minimum effect on its primary functions.
Figure 17.3.1: (a) Operation of a passenger airliner. (b) Operational testing of an
airliner.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/17/print 19/40


===== C17 page 20 =====
11/19/26, 1:36 PM zyBooks
(a) Ambient environment
Flight medium
Weather extremes
Operational inputs 9
Hauge hokey AN = Operational outputs
Hike a a _ Passengers
SE —— 1
Luggage == tn — Luggage
Fuel B
Support environment
Airport
Maintenance
(b) Ambient environment
Flight medium
Simulated weather
Test inputs | Measured outputs.
Navigational aids hy N Flight efficiency
Test crew AN ing Flight control
Simulated passengers — > ——— —> Response to environment
Simulated luggage =, == Flight instruments
Fuel ‘ = Passenger comfort factor
Support environment
Test airport
Maintenance
Figure 17.3.1b is the corresponding diagram of the airliner in its operational test mode. A comparison with
Figure 17.3. 1a shows that the test inputs duplicate the operational inputs, except that most of the
passengers and luggage are simulated. The measured outputs include data from the plane's instruments
and special test sensors to enable evaluation of performance factors relating to efficiency, passengers
comfort, and safety, as well as to permit reconstruction of the causes of any in-flight abnormalities. The
operational test environment duplicates the operational environment, except for conditions of adverse
weather, such as wind shear. To compensate for the difficulty of reproducing adverse weather, an airplane
under test may be intentionally subjected to stresses beyond its norrnal operating conditions so as to
ensure that sufficient safety margin has been built in to withstand severe environments. In addition,
controllable severe flight conditions can be produced in wind tunnel tests, in specially equipped hangars,
or in system simulations.
Test planning and preparation
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/17/print 20/40


===== C17 page 21 =====
11/19/26, 1:36 PM zyBooks
Test plans and procedures, which are used to guide operational evaluation, not only must provide the
necessary directions for conducting the operational tests but also should specify any follow-up actions
that, for various reasons, could not be completed during previous testing, or need to be repeated to
achieve a higher level of confidence. It should also be noted that while there are general principles that
apply to most system test configurations, each specific system is likely to have special testing needs that
must be accommodated in the test planning.
The extensive scope of test planning for the operational evaluation of a major system is illustrated by the
provisions of the TEMP. It requires that plans for operational test and evaluation should, in part:
* List critical operational issues to be examined to determine operational suitability.
+ Define technical parameters critical to the above issues.
« Define operational scenarios and test events.
« Define the operational environment to be used, and the impact of test limitations on conclusions
regarding operational effectiveness.
+ Identify test articles and necessary logistic support.
+ State test personnel training requirements.
Test and evaluation scope.
Evaluation planning must include definition of the appropriate scope of the effort, how realistic the test
conditions must be, how many system characteristics must be tested, what parameters must be
measured to evaluate system performance, and how accurately. Each of these definitions involves trade-
offs between the degree of confidence in the validity of the result and the cost of the test and evaluation
effort. Confidence in the results in turn depends on the realism with which the test conditions represent
the expected operational environment. The general relationship between test and evaluation realism and
evaluation program cost are pictured in Figure 17.3.2. It obeys the classic law of diminishing returns, in
which cost escalates as the test sophistication approaches full environmental reality and complete
parameter testing.
Figure 17.3.2: Test realism vs. cost.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/17/print 21/40


===== C17 page 22 =====
11/19/26, 1:36 PM zyBooks
|
100 | ——
wo £1 |
= :
£ 60F — —=
ki)
2 -
& /| |
) C1]
ae
1
Cost
The decision of "how much testing is enough" is inherently a systems engineering issue. It requires a basic
knowledge of the operational objectives, how these relate to system performance, what system
characteristics are most critical and least well proven, and how difficult it would be to measure critical
performance factors and other equally vital elements of the trade-offs that must be made. It also requires
the inputs of test engineers, design engineers, engineering specialists, and experts in the operational use
of the system.
Test scenarios.
System operational evaluation should proceed in accordance with a set of carefully planned test
scenarios, each of which consists of a series of events or specific test conditions. The objective is to
validate all of the system requirements in the most efficient manner that involves the least expenditure of
time and resources.
The planning of the test events and their sequencing not only must make the most effective use of test
facilities and personnel but also must be ordered so that each test builds on the preceding ones. The
proper functioning of the links between the system and external systems, such as communications,
logistics, and other support functions is essential for the successful testing of the system itself and must,
therefore, be among the first to be tested. At the same time, all test equipment, including data acquisition,
should be recalibrated and recertified.
Test procedures.
The preparation of clear and specific test procedures for each test event is particularly important in
operational testing because the results are critical for program success. Also, the user test personnel are
generally less familiar with the detailed operation of the system under test than development test
personnel. The test procedures should be formally documented and thoroughly reviewed for
completeness and accuracy. They should address the preparation of the test site, configuration of the test
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/17/print 22/40


===== C17 page 23 =====
11/19/26, 1:36 PM zyBooks
equipment, set-up of the system, and step-by-step conduct of each test. The required actions of each test
participant should be described, including those involved in data acquisition.
Analysis plan.
An analysis plan must be prepared for each test event specifying how the data obtained will be processed
to evaluate the proper performance of the system. The collective test plans should be reviewed to ensure
that they combine to obtain all of the measures needed to establish the validity of the system in meeting
its operational requirements. This review requires systems engineering oversight to provide the necessary
system-level perspective.
Personnel training
The fact that these tests are performed under the direction of personnel who have not been part of the
system development team makes the evaluation task especially challenging. An essential part of the
preparation for operational evaluation is, therefore, the transfer of technical system knowledge from the
development organization and the acquisition agency to those responsible for planning and executing the
evaluation process. This must be started at least during the developmental system test period, preferably
by securing the active participation of the evaluation agent's test planning and analysis personnel. The
developer's systems engineering staff should be prepared to take the lead in effecting the necessary
transfer of this knowledge
While it is to everyone's benefit to effect the above knowledge transfer, the process is too often
inadequate. Significant funding is seldom earmarked for this purpose, and the appropriate personnel are
often occupied with other priority tasks. Another common obstacle is an excessive spirit of independence
that motivates some evaluation agents to avoid becoming involved in the pre-evaluation testing phase.
Therefore, it usually remains for an experienced program manager or chief systems engineer in either
organization to take the initiative to make it happen
Test equipment and facilities
Since the focus of operational evaluation is on end-to-end system performance, only limited data are
strictly required regarding the operation of individual subsystems. On the other hand, it is essential that
any system performance discrepancy be quickly identified and resolved. To this end, the system developer
is often permitted to make auxiliary measurements of the performance of selected subsystems or
components. The same equipment as was employed in developmental testing is usually suitable for this
purpose. It is to the advantage of both the evaluation agent and the developer to monitor and record the
outputs from a sufficient number of system test points to support detailed posttest diagnosis of system
performance when required.
As stated previously, the conditions to which each system is subjected must be representative of its
intended operational environment. In the above example of a commercial airliner, the operational
environment happens to differ from readily reproducible flying conditions only in the availability of adverse
weather conditions that the airliner must be able to handle safely. This fortunate circumstance is not
typical of the evaluation of most complex systems. Operational testing of ground transport vehicles
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/17/print 23/40


===== C17 page 24 =====
11/19/26, 1:36 PM zyBooks

requires a specially selected terrain that stresses their performance capabilities over a broad range of
conditions. Systems depending on external communications require special auxiliary test instrumentation
to provide such inputs and receive any corresponding output.

Test conduct

If system developer personnel participate, they do so either as observers or more commonly in a support
capacity. In the latter role, they assist in troubleshooting, logistic support, and provision of special test
equipment. In no case are they allowed to influence the conduct of the tests or their interpretation.
Nonetheless, they often can play a key role in helping quickly to resolve unexpected difficulties or
misunderstandings of some feature of system operation.

As a preliminary to conducting each test, the operational personnel should be thoroughly briefed on the
test objectives, on the operations to be performed, and on their individual responsibilities. As noted
previously, personnel and test equipment errors are often the most prevalent causes of test failures.

Test support.

Operational and logistic support of evaluation tests is critical to their success and timely execution. Since
these tests are in series with key program decisions, such as authorization of full-scale production or
operational deployment, they are closely watched by both developer and customer management. Thus,
adequate supplies of consumables and spare parts, transportation and handling equipment, and technical
data and manuals must be provided, together with associated personnel. Test equipment must be
calibrated and fully manned. As noted earlier, support should be obtained from the system developer to
provide engineering and technical personnel capable of quickly resolving any minor system discrepancies
that may invalidate or delay testing.

Data acquisition.

It was noted in the previous paragraphs that data acquired during operational evaluation are usually much
more limited than that which was collected during developer system tests. Nevertheless, it is essential
that the end-to-end system performance be measured thoroughly and accurately. This means that the
"ground truth" must be carefully monitored by instrumenting all external conditions to which the system is
subjected and the measurements recorded for posttest analysis. The external conditions include all
functional system inputs as well as significant environmental conditions, especially those that may
interfere with or otherwise affect system operation.

Human-machine interfaces.

In most complex systems there are human-machine interfaces that permit an operator to observe
information and interact with the system, serving as a critical element in achieving overall system
performance. A classic example is an air traffic controller. While data input from various sensors is
automatic, the controller must make life-and-death decisions and take action based on information
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/17/print 24/40


===== C17 page 25 =====
11/19/26, 1:36 PM zyBooks

displayed on a control console and received from reporting pilots. A similar operator function is part of

many types of military combat systems.

In such operator interactions, system performance will depend on two interrelated factors, (i)

effectiveness of operator training and (ii) how well the human interface units have been designed. During

operational testing, this aspect of system performance will be an important part of the overall evaluation
because improper operator action often results in test failures. When such errors do occur, they are often
difficult to track down. They can result from slow reaction time of the operator (e.g. fatigue after many
hours on station), awkward placement of operator controls and/or display symbology, or many other
related causes.

Safety.

As in the case of development system tests, special efforts must be exerted to ensure the safety of both

test personnel and inhabitants neighboring the test area. In the case of military missile test ranges,

instrumentation is provided to detect any indication of loss of control, in which case a command is sent to
the missile by the range safety officer to actuate a self-destruct system to terminate the flight.
PARTICIPATION .

ACTIVITY 17.3.2: Test Conduct. []
Which of the following is NOT a critical OJ
component of the test conduct?

© Operational and logistics support

o Human interaction with the
system

O Production Specifications

O Safety

Test analysis and evaluation

The objectives of operational evaluation have been seen to determine whether or not the system as

developed meets the needs of the customer, that is, to validate that its performance meets the operational

requirements. The depth of evaluation data analysis varies from "go no-go" conclusions te detailed
analysis of the system and all major subsystems.

Under some circumstances an independent evaluation agent may judge that a new system is deficient in

meeting the user's operational goals to a degree not resolvable by a minor system design or procedural

change. Such a situation may arise because of changes in operational needs during the development

process, changes in operational doctrine, or just differences of opinion between the evaluator and the

acquisition agent. Such cases are usually resolved by a compromise, in which a design change is
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/17/print 25/40


===== C17 page 26 =====
11/19/26, 1:36 PM zyBooks
negotiated with the developer through a contract amendment, or a temporary waiver is agreed upon for a
limited number of production units.
Test reports
Because of the attention focused on the results of the operational evaluation tests, it is essential to
provide timely reports of all significant events. It is customary to issue several different types of reports
during the evaluation process.
Quick-look reports.
These provide preliminary test results immediately following a significant test event. An important purpose
of such reports is to prevent misinterpretation of a notable or unexpected test result by presenting all the
pertinent facts and placing them in their proper perspective.
Status reports.
These are periodic reports (e.g. monthly) of specific significant test events. They are designed to keep the
interested parties generally aware of the progress of the test program. There may be an interim report of
the cumulative test findings at the conclusion of the test program while the data analysis and final report
are being completed.
Final evaluation report.
The final report contains the detailed test findings, their evaluation relative to the system's intended
functions, and recommendations relative to its operational suitability. It may also include
recommendations for changes to eliminate any deficiencies identified in the test program.
17.4 Human factors testing
Human factors should be accounted for during the evaluation of a systems development. As more
systems incorporate novel human-system interfaces (HSI) in order to provide the user with a more
comprehensive experience, it is critical to incorporate the requirements and testing of these requirements
into the SE development phase. Ergonomics focuses on the physical design of the system interface for
user performance and safety, while human factors are the discipline of acquiring and applying knowledge
of human capabilities and limitations to enhance system performance and safety (Silva-Martinez 2016).
Human-machine interactions can include displays, controls, and wearable systems. Evaluation of
prototype hardware and software with users can aid in the evolution of the design, as well as assess if
requirements are met or not. NASA looks at the human-system activities across the mission lifecycle
phases and can assess the different system configurations, habitat layout, or multiuser operations in a
confined space based on a variety of methods. The Bedford Workload Scale is used to identify spare
mental capacity while performing tasks. Operator interviews are a way to collect data on the system and
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/17/print 26/40


===== C17 page 27 =====
11/19/26, 1:36 PM zyBooks

operator performance. Eye tracking or cognitive walk-throughs can also help assess the design and the

user's performance.

PARTICIPATION . .

Pr 17.4.1: Human Factors Testing. []
Which of the following is NOT a typical OJ
human factor evaluated in testing?

O Ergonomics

O Mental capacity
O Workload balance
O Emotion tracking

NASA, along with other organizations, will use the fault tree analysis approach to help develop test

scenarios and identify where faults could occur while performing a series of tasks. Some of the questions

asked during a human error analysis of the proposed processes and tests may include the following: How
satisfied would this situation be with the given configuration? Are there issues if the procedures were
interrupted before completion? Are there steps that are confusing? Is adequate and understandable
information provided? Other characteristics of good HSI may include the following: balanced workload,
simple to use, tolerant of error, provides guidance and help, and standardized and consistent displays. HSI
was used for the Mercury, Gemini, and Apollo flights while developing the displays and controls (Adelstein

et al. 2006).

Idaho National Laboratory uses these concepts while redesigning nuclear control room displays with the

use of 3-D models to evaluate human factors and ergonomic analysis. Some of the ergonomic analysis

examples can include readability and viewing angle of the displays, access to controls and equipment,
reach considerations of displays, touch zones (size of buttons and spacing), and visual perception of the
environment. This can enable mannequins to be constructed to all body sizes and types, ranging from the
5th percentile female to the 95th percentile male measurements to evaluate the ergonomic factors. Other
human factors principles under consideration can include consistent display formats, task-related
information, color usage, duplicated controls, duplicated indications, inconsistencies in procedures, or

design of seated operator workstations (Hugo et al. 2018).

The rail industry has invested greatly in HSI; many of the issues listed above are similar. As new

technology is developed and introduced to the rail workforce, some tasks may remain unchanged, some

may be obsolete, and some new tasks may emerge. When considering some of the newer required
capabilities (as well as tests), some issues emerge if there is adequate physical, visual, and auditory
interface for the operator, if there is adequate space for personnel movement and equipment accessibility,
if the tasks can be performed while allowing for clothing (e.g. cold weather) and personnel protective
equipment, if there is adequate illumination, and if there is adequate space/clearance for normal and

emergency egress procedures (Melnik et al. 2018)

https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/17/print 27/40


===== C17 page 28 =====
11/19/26, 1:36 PM zyBooks
17.5 Test planning and preparation
As described earlier, planning for test and evaluation throughout the system development process begins
in its early phases and is continually extended and refined. As the system design matures, the test and
evaluation process becomes more exacting and critical. By the time the development nears the end of the
engineering design phase, the planning and preparation for integration and evaluation of the total system
represents a major activity in its own right.
Test and evaluation master plan
It was noted earlier that acquisition programs often require the preparation of a formal TEMP. Many of the
principal subjects covered in the TEMP are applicable to the development of commercial systems as well.
For reference purposes the main elements of the TEMP format are listed below:
1. System introduction: Describes the system, its mission, and operational environment and lists
measures of effectiveness.
2. Integrated test program summary: Lists the test program schedule and participating organizations.
3. Developmental test and evaluation: Describes objectives, method of approach, and principal events.
4. Operational test and evaluation: Describes objectives, test configuration, events, and scenarios.
5. Test and evaluation resource summary: Lists test articles, sites, instrumentation, and support
operations.
Analogy of test and evaluation planning to system development
The importance of the test and evaluation planning process is illustrated in Table 17.5.1, which shows the
parallels between this process and system development as a whole. The left half of the table lists the
principal activities involved in each of four major steps in the system development process. The entries in
the right half of the table list the corresponding activities in developing the test and evaluation plan. The
table shows that the tasks comprising the test and evaluation planning process require major decisions
regarding the degree of realism, trade-offs among test approaches, definition of objectives, and resources
for each test event, as well as development of detailed procedures and test equipment. In emphasizing the
correspondence between these activities, the table also brings out the magnitude of the test and
evaluation effort and its criticality to successful system development.
Table 17.5.1: Parallels between system development and T&E planning.
System development Test and evaluation planning
Need Objective:
Define the capability to be fielded Determine the degree of sophistication required
of the test program
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/17/print 28/40


===== C17 page 29 =====
11/19/26, 1:36 PM zyBooks

System development Test and evaluation planning

System concept: Test concept:

Analyze trade-offs between performance, Evaluate trade-offs between test approaches,

schedule, and cost to develop a system concept | schedule, and cost to develop a test concept

Functional design: Test plan:

Translate functional requirements into two level | Translate test requirements into a description of

specifications for the (sub)system(s) each test event and the resources required

Detailed design: Test procedures:

Design the various components that comprise Develop detailed test procedures and test tools

the system for each event

As may be inferred from Table 17.5.1, specific plans for the integration and evaluation phase must be
developed before or concurrently with the engineering design process. This is necessary in order to
provide the time required for designing and building special test equipment and facilities that will be
needed during integration and system testing. Costing and scheduling of the test program is an essential
part of the plan, since the costs and duration for system testing are very often underestimated, seriously
impacting the overall program.

Review of system requirements

Prior to the preparation of detailed test plans, it is necessary to conduct a final review of the system-level
operational and functional requirements to ensure that no changes have occurred during the engineering
design phase that may impact the system test and evaluation process. Three potential sources for such
changes are described below:

7. Changes in customer requirements - Customer needs and requirements seldom remain unchanged
during the years that it takes to develop a complex new system. Proposed changes to software
requirements seem deceptively easy to incorporate but frequently prove disproportionately costly
and time consuming.

2. Changes in technology - The rapid advances in key technologies, especially in solid-state
electronics, accumulated over the system development time, offer the temptation to take advantage
of new devices or techniques to gain significant performance or cost savings. The compulsion to do
so is heightened by increases in the performance of competitive products that utilize such
advances. Such changes, however, usually involve significant risks, especially if made late in the
engineering design phase

3. Changes in program plans - Changes that impact system requirements and are unavoidable may
come from programmatic causes. The most common is funding instability growing out of the
universal competition for resources. Lack of adequate funds to support the production phase may

https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/17/print 29/40


===== C17 page 30 =====
11/19/26, 1:36 PM zyBooks
lead to a slip in the development schedule. Such events are often beyond the control of program
management and have to be accommodated by changes in schedules and fund allocations.
Key issues
There are several circumstances that require special attention during test planning and preparation for
system integration and evaluation. These include the following:

1. Oversight - Management oversight is especially intense during the final stages of a major
development. System tests, especially field tests, are regarded as indicators of program success
Test failures receive wide attention and invite critical investigation. Test plans must provide for
acquisition of data that are necessary to be able to explain promptly and fully any mishaps and
remedial measures to program management, the customer, and other concerned authorities.

2. Resource planning - Test operations, especially in the late stages of the program, are costly in
manpower and funds. Too frequently, overruns and slippages in the development phases cut into
test schedules and budgets. Serious problems of this type can be avoided only through careful
planning to assure that the necessary resources are made available when required.

3. Test equipment and facilities - Facilities for supporting test operations must be designed and built
concurrently with system development to be ready when needed. Advance planning for such
facilities is essential. Also, the sharing of facilities between developmental and operational testing,
wherever practicable, is important in order to stay within program funding limits.

Test equipment design

The testing of system elements, as well as the system as a whole, requires test equipment and facilities
that can stimulate the element under test with external inputs and measure the system responses. This
equipment must meet exacting standards:

1. Accuracy - The inputs and measurements should be several times more precise than the tolerances
on the system element inputs and responses. There must be calibration standards available for
ensuring that the test equipment is in proper adjustment.

2. Reliability - The test equipment must be highly reliable to minimize test discrepancies due to test
equipment errors. It should be either equipped with self-test monitors or subjected to frequent
checks.

3. Flexibility - To minimize costs where possible, test equipment should be designed to serve several
purposes, although not at the expense of accuracy or reliability. It is frequently possible to use some
of the equipment designed for component tests also for integration testing.

Before designing the test equipment, it is important fully to define the test procedures, so as to avoid later
redesign to achieve compatibility between test equipment and the component or subsystem under test.
This again emphasizes the importance of early and comprehensive test planning.

The paragraphs below discuss some of the aspects of test preparation peculiar to the integration, system
test, and operational evaluation parts of the test and evaluation process.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/17/print 30/40


===== C17 page 31 =====
11/19/26, 1:36 PM zyBooks
Integration test planning
Preparing for the system integration process is dependent on the manner in which the system
components and subsystems are developed. Where one or more components of a subsystem involve new
technical approaches, the entire subsystem is often developed by the same organization and integrated
prior to delivery to the system contractor. For example, aircraft engines are usually developed and
integrated as units before delivery to the airplane developer. In contrast, components using mature
technologies are often acquired to a specification and delivered as individual building blocks. The
integration process at the system contractor's facility must deal with whatever assortment of
components, subsystems, or intermediate assemblies is delivered from the respective contractors
As stated previously, it is important to support the integration process at both the subsystem and system
level by capable integration facilities. These must provide the necessary test inputs, environmental
constraints, power and other services, output measurement sensors, and test recording and control
stations. Many of these must be custom designed for each specific use. The facilities must be designed,
built, and calibrated before integration is to begin.
Developmental system test planning
Preparing for system-level tests to determine that the system performance requirements are met and that
the system is ready for operational evaluation is more than a normal extension of the integration test
process. Integration testing is necessarily focused on ensuring that the system's components and
subsystems fit together in form and function. System performance tests go well beyond this goal and
measure how the system as a whole responds to its specified inputs and whether its performance meets
the requirements established at the outset of its development
The success or failure of a test program is critically dependent on the extent to which the total effort is
thoughtfully planned and precisely detailed, the test equipment is well engineered and tested, and the task
is thoroughly understood by the test and data analysis teams. Problems in system testing are at least as
likely to be caused by faults in the test equipment, poorly defined procedures, or human error, as by
improper system operation. Thus, it is necessary that the test facilities be engineered and tested under the
same rigorous discipline as that used in system development. Many programs suffer from insufficient
time and effort being assigned to the testing process and pay for such false economy by delays and
excessive costs during system testing. To minimize the likelihood of such consequences, the test program
must be planned early and in sufficient detail to identify and estimate the cost of the required facilities,
equipment, and manpower.
Operational evaluation planning
Because operational evaluation is usually conducted by the customer or a test agent, its planning is
necessarily done separately from that for integration and development testing. However, in many large-
scale system developments, the costs of system-level testing compel the common use of as much
development test equipment and facilities as may be practicable.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/17/print 31/40


===== C17 page 32 =====
11/19/26, 1:36 PM zyBooks

In some cases, a joint developer-customer test and evaluation program is carried out, in which the early

phases are directed by the developer and the later phases by the customer or the customer's agent. Such

collaborative programs have the advantage of providing a maximum exchange of information between the
developer and customer, which is to their mutual benefit. This also helps to avoid misunderstandings, as
well as to quickly resolve unanticipated problems encountered during the process.

At the other extreme are operational test and evaluation programs that are carried out in a very formal

manner by a special system evaluation agent, and with maximum independence from the developer.

However, even in such cases it is important for both the developer and system evaluation agent to

establish channels of communication to minimize misinformation and unnecessary delays.

PA erATION 17.5.1: Test Planning Aspects. []
Which of the following statements is NOT OJ
germane to integration, development, or
operational evaluation test planning?

Test equipment is used to provide

inputs, environmental constraints,
o power, output sensors, and

recording stations.

Test output measures how the

system as a whole responds to
O inputs and compares system

performance to established

requirements.

Component unit test planning is
© the responsibility of individual

component designers.

Customer participation will vary

by test type; however, customer
o involvement in operational testing

is essential.

Common testing issues

Wasson identifies a series of common testing issues that may require additional attention in order to avoid

pitfalls and delays that previous programs have encountered. The data quality must be protected and not

corrupted. The testing staff skills must be up to date and relevant to the testing. The testing equipment
should not bias or interfere with the measurement of the system under test. Test data must be saved and
archived. System tools must be calibrated and up to date. The test article integrity should remain constant
from test to test and not have any "unplanned fixes" between tests. Configuration control of the test article
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/17/print 32/40


===== C17 page 33 =====
11/19/26, 1:36 PM zyBooks
should be maintained. Tests should have realistic and adequate time to complete the test. Requirements
should be singular and not compound requirements. Real-world environments will be challenging to
replicate.
17.6 Test traceability
The testing should be traceable back to the requirements in order to determine if the requirement is
satisfied or not. Most of the modern systems engineering tools will have a capability to show the
traceability between requirements, functions, components, and tests. This will be valuable when
requirements or any other element will change, and to automatically update the rest of the architecture
from the affected items
A very effective technique for tracing the requirements to the tests are the verification cross-reference
matrix (VCRM), where each requirement will have a means of how it may be tested through testing,
analysis, demonstration, or inspection. This first order accounting of test resources can aid initial planning
for test facilities, equipment, and skill sets needed for future test events
Another side benefit of implementing the traceability within the SE development process is to get the
testers involved early in the process. This is particularly important during the requirements development
phase, where testers may point out (or argue) how the requirement could be quantified in order to test it or
to comment on the testing resources needed for proper testing of the requirement.
PARTICIPATION . N
ACTIVITY 17.6.1: Verification. []
Which of the following is a benefit of test 0d
traceability?
Tracing test cases back to the
o Work Breakdown Structure
ensures resources are aligned
with work packages.
Test engineers are involved early
QO inthe system development
program.
Traceability allows systems
QO engineers to exercise Model-
Based Systems Engineering tools.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/17/print 33/40


===== C17 page 34 =====
11/19/26, 1:36 PM zyBooks
17.7 System of systems testing
SoS are different from a single system approach toward test and evaluation. The scale, number of
stakeholders, objectives, management, funding, and users are diverse and may have competing
objectives, as individual systems will evolve asynchronously throughout the SoS development. A major
objective of SoS T&E should be to help reduce the risk during the SoS development, integrate throughout
the entire SoS evolution, and collect data from multiple events/sources to inform decision makers for SoS
decisions (Dahmann 2012).
SoS testing has similar issues to the SoS integration discussed in another chapter. The question of who is
in charge of the SoS test may arise, and the systems engineer must collaborate with all other systems and
stakeholders that are represented in the test to ensure that the proper data is collected and how the SoS
test will benefit all parties involved. Economic factors could determine who is in charge (who pays the
most should run the test?). Technical factors could also determine who is in charge (who has the largest
technical role in the test?). Organizational factors could also play a role.
An interesting question in terms of who owns the data will also follow the questions about who is in
charge of the test event. How data is parsed and returned to the various systems can be tricky, especially
if the SoS test data has comingled data from multiple systems - can a single system's data be truly
separated from all other systems? Does the presence of the other systems influence the test results of a
single system?
Dahmann et al. (2010) identify numerous challenges when considering test and evaluation for SoS, as they
study the acknowledged SoS (an effort that has recognized objectives, designated management, and
resources). SoS stakeholders may have competing interests in the final configuration, so the validation
criteria and operational objectives may be challenging to establish; as multiple organizations are involved
in the SoS, it also may be challenging to impose testing conditions when the SoS may not have authority
over all systems. As many of the systems within the SoS have asynchronous upgrades, these changes
may have unintended consequences to the dependent systems, so configuration and interface
management will be absolutely necessary to track the end-to-end results throughout the SoS during the
test. As a result, there may need to be additional test points to capture and confirm the behavior of all
constituent systems within the SoS.
| Te eaATION 17.7.1: SoS Testing Challenges. []
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/17/print 34/40


===== C17 page 35 =====
11/19/26, 1:36 PM zyBooks
Which of the following is an example of UJ
challenges in planning and conducting SoS
testing? (Select all that apply)
Determining what organization
© oversees planning and
conducting SoS testing.
Individual system test programs
O may not be consistent with the
SoS test program.
Brooks and Sage (2005) identify four aspects of the SoS testing in order to satisfy specific objectives of
the program. These can be considered instructive to test requirements as well as interfaces and
behaviors. The first is to perform early interface testing in order to determine the compatibility between
systems, which can verify the SoS design, and provide insight into the impact of changes that one system
can impart on the rest of the SoS. The second is a prioritized test to focus on either high risk system-
system interfaces or key SoS capabilities, which may invite additional attention and resources if the test is
found unsatisfactory. The third is a cross-program testing to help formally verify the interface
requirements specifications and interoperability between systems. The fourth is an independent
verification and validation, in where the verification satisfies the SoS specification to perform in the
intended operational environment, and the validation satisfies SoS user needs and mission objectives.
17.8 Summary
Testing and evaluating the total system
The objectives of the integration and evaluation phase are to integrate the engineered components of a
new system into an operating whole and demonstrate that the system meets all its operational
requirements. The outputs of the evaluation phase are:
* Validated production designs and specifications.
* Qualification for production and subsequent operational use.
The activities constituting evaluation are:
+ Test planning - Defining test issues, test scenarios, and test equipment
+ Developmental system testing - Verifying that the system meets specifications.
+ Operational test and evaluation - Validating that the system meets operational requirements.
Developmental system testing
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/17/print 35/40


===== C17 page 36 =====
11/19/26, 1:36 PM zyBooks
Developmental system testing has the objectives of verifying that the system satisfies all its specifications
and obtaining evidence concerning its capability to meet operational requirements
The system test environment should be as realistic as practicable - all external inputs should be real or
simulated. Conditions expected in operational evaluation should be anticipated. Moreover, effects
impractical to reproduce should be exercised by special tests. However, the entire system life cycle should
be considered.
Test events must be carefully planned - related test objectives should be combined to save time and
resources. Detailed test scenarios need to be prepared with sufficient flexibility to react to unexpected test
results.
A predictive system performance model must be developed. This is a major task requiring systems
engineering leadership and effort; however, an EDM is excellent for this purpose.
Developmental tests are carried out by a coordinated team consisting of:

+ Systems engineers - Who define test requirements and evaluation criteria.

+ Test engineers - Who conduct test and data analysis.

* Design engineers - Who design test equipment and correct design discrepancies.
System performance discrepancies during developmental testing must be accounted for in test
scheduling, quickly responded to by a remedial plan of action.
Operational test and evaluation
System operational test and evaluation has the objectives of validating that the system design satisfies its
operational requirement and qualifying the system for production and subsequent operational use.
Typical high-priority operational test issues are:

+ New features designed to eliminate deficiencies in a predecessor system.

+ Susceptibilities to severe operational environments.

+ Interoperability with interacting external equipment.

* User system control interfaces.
Essential features of effective operational evaluation include:

* Familiarity of customer's or customer agent's test personnel with the system.

* Extensive preparation and observation of developmental testing.

* Test scenarios making effective use of facilities and test results.

* Clear and specific test procedures and detailed analysis plans.

* Thorough training of test operation and analysis personnel.

« Fully instrumented test facilities replicating the operational environment.

+ Complete support of test consumables, spare parts, manuals, etc.

+ Accurate data acquisition for diagnostic purposes.

* Special attention to human-machine interfaces.

+ Complete provisions for safety of test personnel and neighboring inhabitants.

https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/17/print 36/40


===== C17 page 37 =====
11/19/26, 1:36 PM zyBooks
* Technical support by system development staff.
+ Timely and accurate test reports.
Human factors testing
Human-machine interactions can include displays, controls, and wearable systems. These activities that
represent requirements across the mission lifecycle phases can be assessed for workload,
understandability, and tolerance to error. Tests can evaluate different system configurations, workspace
layout, or multiuser operations.
Test planning and preparation
Integration and evaluation "materializes" the system as a whole and synthesizes a functioning total
system from individual components. These activities solve any remaining interface and interaction
problems
Defense systems require a formal TEMP, which covers test and evaluation planning throughout system
development.
System requirements should be reviewed prior to preparing test plans to allow for customer requirements
changing during system development. Late injection of technology advances always poses risks.
Key issues during system integration and evaluation include:
+ Intense management scrutiny during system testing
* Changes in test schedules and funding due to development overruns
* Readiness of test equipment and facilities.
System test equipment design must meet exacting standards, and accuracy must be much more precise
than component tolerances. Reliability must be high to avoid aborted tests. Finally, design must
accommodate multiple use and failure diagnosis.
Test traceability
The testing should be traceable back to the requirements in order to determine if the requirement is
satisfied or not. One technique for tracing the requirements to the tests is the VCRM, where each
requirement will have a means of how it may be tested through testing, analysis, demonstration, or
inspection.
System of systems testing
When testing the SoS, issues involving a larger scale, number of stakeholders, differing objectives, multiple
management, and funding arrangements may have competing objectives. Each individual system within
the SoS will evolve at a different rate throughout the SoS development. Other SoS issues that may arise for
the SE to consider are the following: Who is in charge of the SoS test? Are all systems and stakeholders
represented in the test? Is the proper data collected and disseminated to all participants?
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/17/print 37/40


===== C17 page 38 =====
11/19/26, 1:36 PM zyBooks
17.9 Problems
Ry EXERCISE | 17.9.1 ©)
(a) Figure 17.1.2 pictures the individual and common responsibilities of design engineers, test
engineers, and systems engineers. In addition to differences in their responsibilities, these
classes of individuals typically approach their tasks with significantly different points of view and
objectives. Discuss these differences, and emphasize the essential role that systems engineers
play in coordinating the total effort.
Ry EXERCISE = 17.9.2 ®
(a) Test failures are not always due to component deficiencies sometimes they result from improper
functioning of the test equipment. Describe what steps you would take before, during, and after a
test to enable a quick diagnosis in the event of a test failure.
RK, Exercise | 1793 ®
(a) In designing system tests, probes are placed at selected internal test points, as well as at system
outputs, to enable rapid and accurate diagnosis of the cause of any discrepancy. List the
considerations that must be applied to the selection of the appropriate test points (e.g. what
characteristics should be examined). Illustrate these considerations using the example of testing
the antilock brake system of an automobile.
Ry EXERCISE | 17.9.4 ©)
(a) Describe the differences in objectives and operations between developmental test and evaluation
and operational test and evaluation. Illustrate your points with an example of a lawn tractor.
[¥ EXERCISE = 17.9.5 ®
(a) Define the terms "verification" and "validation." Describe the types of tests that are directed at
each, and explain how they meet the definitions of these terms.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/17/print 38/40


===== C17 page 39 =====
11/19/26, 1:36 PM zyBooks
RK, EXERCISE | 17.96 ®
(a) Given a public transit system, define the various systems that are involved (e.g. bus, train, station,
etc.) and develop a series of requirements and tests that would evaluate the safe and efficient
operations of the transit system.
Ry EXERCISE = 17.9.7 ®
(a) Continuing with the public transit system example, define various human factors requirements
and tests for train operators, customers, and transit system supervisors.
17.10 References
Adelstein, B., Hobbs, A., Ohara, J., and Null, C. (2006). Design, Development, Testing, and Evaluation:
Human Factors Engineering. NASA Technical Reports Server NASA/TM-2006-214535, NESC-RP-06-108/05-
173-E.
Brooks, R.T. and Sage, A.P. (2005). System of systems integration and test. Information Knowledge
Systems Management 5 (4): 261-280.
Dahmann, J. (2012) Integrating systems engineering and test & evaluation in system of systems
development. 2012 IEEE International Systems Conference SysCon 2012, Vancouver, BC (19-22 March
2012). IEEE.
Dahmann, J., Lane, J.A., Rebovich, G. et al. (2010). Systems of systems test and evaluation challenges.
2010 5th International Conference on System of Systems Engineering, Loughborough (22-24 June 2010).
IEEE.
Hugo, J.V., Kovesdi, C.R., and Joe, J.C. (2018). The strategic value of human factors engineering in control
room modernization. Progress in Nuclear Energy 108: 381-390.
Melnik, G., Roth, E., Multer, J. et al. (2018). An Acquisition Approach to Adopting Human Systems
Integration in the Railroad Industry. No. DOT-VNTSC-FRA-16-06; DOT/FRA/ORD-18/05. U.S. Department of
Transportation, Federal Railroad Administration, Office of Research, Development, and Technology.
Silva-Martinez, J. (2016). Human systems integration: process to help minimize human errors, a systems
engineering perspective for human space exploration missions. Reach 2: 8-23.
US Department of Defense (2008). Systems Engineering Guide for System of Systems. US Department of
Defense.
Wheway, P. (2016). Agile SCRUM in Systems Engineering: A Practical Application. Thales.,
www.incoseonline.org.uk/Documents/Events/ASEC2016/Papers/Agile_in_Systems_Engineering_-_Paper_-
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/17/print 39/40


===== C17 page 40 =====
11/19/26, 1:36 PM zyBooks
Paul_Wheway_- Thales UK pdf (accessed June 2019).
Wrubel, E., Miller, S., Lapham, M.A. et al. (2014). Agile Software Teams: How They Engage with Systems
Engineering on DoD Acquisition Programs. No. CMU/SEI-2014-TN-013. Carnegie-Mellon University, Software
Engineering Institute.
Further reading
Blanchard, B. and Fabrycky, W. (2013). System Engineering and Analysis, 5e. Prentice Hall.
Defense Acquisition University (2001). Systems Engineering Fundamentals. Department of Defense,
Chapter 7. http://acgnotes.com/wp-content/uploads/2017/07/DAU-Systems-Engineering-
Fundamentals.pdf (accessed 3 February 2020).
Hitchins, D.K. (2007). Systems Engineering: A 21st Century Systems Methodology. Wiley, Chapters 8, 11,
and 12.
Montgomery, D.C. (2005). Design and Analysis of Experiments, 6e. Wiley, Chapters 1 and 2.
Nidiffer, K.E. , Miller, S.M., and Carney, D. (2014). Potential Use of Agile Methods in Selected DoD
Acquisitions: Requirements Development and Management. No. CMU/SEI-2013-TN-006. Carnegie-Mellon
University, Software Engineering Institute.
O'Connor, PD.T. (2005). Test Engineering: A Concise Guide to Cost-Effective Design, Development and
Manufacture. Wiley, Chapters 6, 7, 8, and 10.
Rechtin, E. (1991). Systems Architecting: Creating and Building Complex Systems. Prentice Hall, Chapter 7.
Reynolds, M.T. (1996). Test and Evaluation of Complex Systems. Wiley.
Shortell, T.M. (ed.) (2015). INCOSE Systems Engineering Handbook: A Guide for System Life Cycle Processes
and Activities, 4e. Wiley.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/17/print 40/40

```
