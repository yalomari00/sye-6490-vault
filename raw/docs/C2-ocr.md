---
type: raw
source: raw/docs/C2.pdf
created: 2026-11-17
method: OCR (pdfjs-dist 4.10.38 render at 2x + tesseract.js 5.1.1 eng)
---
# C2 — SYE 6490 zyBooks chapter 2 (OCR text)

> Machine OCR of the image-only PDF [[C2.pdf]]. Raw source: do not edit. Figures and quiz selections may be garbled.

```text


===== C2 page 1 =====
11/17/26, 5:32 PM zyBooks
2.1 System elements and interfaces
The need for a systems engineer to attain a broad knowledge of the several interacting disciplines involved
in the development of a complex system raises the question of how deep that understanding needs to be.
Clearly, it cannot be as deep as the knowledge possessed by the specialists in these areas. Yet, it must be
sufficient to recognize such factors as program risks, technological performance limits, and interfacing
requirements, and to make trade-off analyses among design alternatives.
Obviously, the answers depend on specific cases. However, it is possible to provide an important insight by
examining the structural hierarchy of modern systems. Such an examination reveals the existence of
identifiable types of the building blocks that make up the large majority of systems and represent the
lower working level of technical understanding that the systems engineer must have in order to do the job.
This is the level at which technical trade-offs affecting system capabilities must be worked out and at
which interface conflicts must be resolved in order to achieve a balanced design across the entire system.
The nature of these building blocks in their context as fundamental system elements and their interfaces
and interactions are discussed in the ensuing sections.
PARTICIPATION . .
| J 2.1.1: Depth of the systems engineer's knowledge []
How deep should the SE's knowledge in a UJ
specialty area be?
Sufficient to recognize risks,
QO identify interface requirements,
and perform trade-off studies
0 Sufficient to compete with design
specialists on design options
o Sufficient to design system
elements independently
2.2 Hierarchy of complex systems
In order to understand the scope of systems engineering and what a systems engineer must learn to carry
out the responsibilities involved in guiding the engineering of a complex system, it is necessary to define
the general scope and structure of that system. Yet, the definition of a "system" is inherently applicable to
different levels of aggregation of complex interacting elements. For example, a telephone substation, with
its distributed lines to the area that it serves, can be properly called a "system." Hotel and office building
switchboards, with their local lines, may be called "subsystems," and the telephone instruments may be
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/2/print 1/32


===== C2 page 2 =====
11/17/26, 5:32 PM zyBooks
called "components" of the system. At the same time, the substation may be regarded as a subsystem of
the city telephone system, and that, in turn, to be a subsystem of the national telephone system
In another example, a commercial airliner certainly qualifies to be called a "system," with its airframe,
engines, controls, and so on, being subsystems. The airliner may also be called a subsystem of the air
transportation system, which consists of the air terminal, air traffic control, and other elements of the
infrastructure in which the airliner operates. Thus, it is often said that every system is a subsystem of a
higher-level system, and every subsystem may itself be regarded as a system.
The above relationships have given rise to terms such as "super-systems" to refer to overarching systems
like the wide-area telephone system and the air transportation system. In networked military systems, the
term "system of systems" has been coined to describe integrated distributed sensor and weapon systems
This nomenclature has migrated to the commercial world as well; however, the use and definition of the
term vary by area and specialty.
Model of a complex system
While learning the fundamentals of systems engineering, this ambiguity of the scope of a "system" may be
confusing. Therefore, for the purpose of illustrating the typical scope of a systems engineer's
responsibilities, it is useful to create a more specific model of a typical system. As will be described later,
the technique of modeling is one of the basic tools of systems engineering, especially in circumstances
where unambiguous and quantitative facts are not readily available. In the present instance, this technique
will be used to construct a model of a typical complex system in terms of its constituent parts. The
purpose of this model is to define a relatively simple and readily understood system architecture, which
can serve as a point of reference for discussing the process of developing a new system and the role of
systems engineering throughout the process. While the scope of this model does not extend to that of
"super-systems" or "system of systems," it is representative of the majority of systems that are developed
by an integrated acquisition process.
By their nature, complex systems have a hierarchical structure in that they consist of a number of major
interacting elements, generally called subsystems, which themselves are composed of more simple
functional entities, and so on, down to primitive elements such as gears, transformers, or light bulbs,
usually referred to as parts. Commonly used terminology for the various architectural levels in the
structure of systems is confined to the generic system and subsystem designation for the uppermost
levels and parts for the lowest.
For reasons that will become evident later in this section, the system model as defined in this book will
utilize two additional intermediate levels, which will be called components and subcomponents. While
some models use one or two more intermediate levels in their representation of systems, these five have
proven to be sufficient for the intended purpose.
He eTATION 2.2.1: System hierarchy | and II. []
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/2/print 2/32


===== C2 page 3 =====
11/17/26, 5:32 PM zyBooks
1) Which of the following system hierarchy UJ
levels typically performs multiple
functions?
O Subsystem
© Subcomponents
O Parts
2) Which of the following system hierarchy OJ
levels typically performs a single
function?
O System
O Subsystem
O Components
© Subcomponents
QO Parts
Definition of system levels
Table 2.2.1 illustrates the above characterization of the hierarchical structure of the system model. In this
diagram, four representative system types employing advanced technology are listed horizontally, and
successive levels of subdivisions within each system are arranged vertically.
Table 2.2.1: System design hierarchy.
Communications Information Material processing Aerospace
systems systems systems systems
Signal networks | Databases = Material preparation | Engines
Signal Data Databases Power Material Thrust
receivers displays programs transfer reactors generators
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/2/print 3/32


===== C2 page 4 =====
11/17/26, 5:32 PM zyBooks
Signal Cathode ray Library Gear Reactive Rocket
amplifiers tubes utilities trains valves nozzles
Transformer LED | Algorithms = Gears = Couplings = Seals
In describing the various levels in the system hierarchy depicted in the figure, it was noted previously that
the term system as commonly used does not correspond to a specific level of aggregation or complexity,
it being understood that systems may serve as parts of more complex aggregates or super-systems, and
subsystems may themselves be thought of as systems. For the purpose of the ensuing discussion, this
ambiguity will be avoided by limiting the use of the term system to those entities that:

1. Possess the properties of an engineered system.

2. Perform a significant useful service with only the aid of human operators and standard
infrastructures (e.g. power grid, highways, fueling stations, communication lines). According to the
above conditions, a passenger aircraft would fit the definition of a system, as would a personal
computer with its normal peripherals of input and output keyboard, display, and so on.

The first subordinate level in the system hierarchy defined in Table 2.2.1 is appropriately called a
subsystem, and has the conventional connotation of being a major portion of the system that performs a
closely related subset of the overall system functions. Each subsystem may in itself be quite complex,
having many of the properties of a system except the ability to perform a useful function in the absence of
its companion subsystems. Each subsystem typically involves several technical disciplines (e.g. electronic,
mechanical).
The term component is commonly used to refer to a range of mostly lower level entities, but in this book,
the term component will be reserved to refer to the middle level of system elements described above.
Components will often be found to correspond to configuration items (Cls) in government system
acquisition notation.
The level below the component building blocks is comprised of entities, referred to as subcomponents
that perform elementary functions and are composed of several parts. The lowest level, comprised of
parts, represents elements that perform no significant function except in combination with other parts.
The great majority of parts come in standard sizes and types, and can usually be obtained commercially.
Adaptive systems
In developing responsiveness in each level of the system model, functionality and interactions are
constantly influenced by external forces. Adaptive systems change behavior in response to their
environment. They are dynamic systems able to evolve to continue to achieve their goals, objectives, and
requirements. While similar to agile-systems discussed earlier, adaptive systems are often related to
natural, human, or social systems. The design and development of adaptive systems must accommodate
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/2/print 4/32


===== C2 page 5 =====
11/17/26, 5:32 PM zyBooks
indirect effects on components and systems building blocks as well as incorporate learning behavior
based on use with autonomous-like characteristics.
Systems engineers should also consider adaptive change with artificial systems, artificial intelligence
systems, neural networks, advance evolutionary software elements, and related components with
complex behaviors. When these building blocks support a complex system, there may be many
independent elements or agents that interact at each system level, leading to emergent outcomes that are
often difficult to predict by looking at the individual interactions. Hence, systems engineers recognize this
element of complexity as the overall systems are designed and developed.
Domains of the systems engineer and design specialist
From the above discussion, the hierarchical structure of engineered systems can be used to define the
respective knowledge domains of both the systems engineer and the design specialist. The intermediate
system components occupy a central position in the system development process, representing elements
that are, for the most part, products fitting within the domain of industrial design specialists, who can
adapt them to a particular application based on a given set of specifications. The proper specification of
components, especially to define performance and ensure compatible interfaces, is the particular task of
systems engineering. This means that the systems engineer's knowledge must extend to the
understanding of the key characteristics of components from which the system may be constituted,
largely through dialogue and interaction with the design specialists, so that he or she may select the most
appropriate types, and specify their performance and interfaces with other components.
The respective knowledge domains of the systems engineer and design specialist are shown in Figure
2.2.1, using the system hierarchy defined above. It shows that the systems engineer's knowledge needs to
extend from the highest level, the system and its environment, down through the middle level of primary
system building blocks or components. At the same time, the design specialist's knowledge needs to
extend from the lowest level of parts, up through the components level, at which point their two
knowledge domains "overlap." This is the level at which the systems engineer and the design specialist
must communicate effectively, identify and discuss technical problems, and negotiate workable solutions
that will not jeopardize either the system design process or the capabilities of the system as a whole.
Figure 2.2.1: Knowledge domains of systems engineer and design specialist.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/2/print 5/32


===== C2 page 6 =====
11/17/26, 5:32 PM zyBooks
f Systems
Systems
engineer fre
Subsystems
Signals Data Materials Energy -
Components
+
Electronic Electro- Software Electro Mechanical '/ Thermo
optical mechanical mechanical |
| Subcomponents
Design
specialist i
Parts

The horizontal boundaries of these domains are deliberately shown as continuity lines in the figure, to

indicate that they should be extended as necessary to reflect the composition of the particular system.

When a subcomponent or part happens to be critical to the system's operation, the systems engineer

should be prepared to learn enough about its behavior to identify its potential impact on the system as a

whole. This is frequently the case in high-performance mechanical and thermomechanical devices, such

as turbines and compressors. Conversely, when the specified function of a particular component imposes
unusual demands on its design, the design specialist should call on the systems engineer to reexamine
the system-level assumptions underlying this particular requirement.

PARTeIATION 2.2.2: System hierarchy Ill. []
Which of the following system hierarchy J
levels is typically designed/acquired by
specialists?

O System
O Subsystem
O Components
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/2/print 6/32


===== C2 page 7 =====
11/17/26, 5:32 PM zyBooks
2.3 System building blocks
Using this system model provides systems engineers with a simple method of partitioning a system along
a functional and physical dimension: understanding the functional aspects of the system, then partitioning
the system into a physical hierarchy. Each dimensional description of the system can then be
decomposed into elements. Below is the description of these two categories of building blocks and a
recommended set of elements used in defining the components of each.
Functional building blocks: functional elements
The three basic entities that constitute the media on which systems operate are:
+ Information the content of all knowledge and communication
* Material the substance of all physical objects
+ Energy which energizes the operation and movement of all active system components.
Because all system functions involve a purposeful alteration in some characteristic of one or more of
these entities, the latter constitute a natural basis for classifying the principal system functional units.
Since information elements are more than twice as populous as the material and energy entities among
system functions, it is convenient to subdivide them into two classes: (i) elements dealing with
propagating information (e.g. radio signals), to be referred to as signal elements, and (ii) those dealing
with stationary information (e.g. computer programs), to be referred to as data elements. The former
class is primarily associated with sensing and communications and the latter with analysis and decision
processes. This results in a total of four classes of system functional elements:
1. Signal elements, which sense and communicate information.
2. Data elements, which interpret, organize, and manipulate information.
3. Material elements, which provide structure and transformation of materials.
4. Energy elements, which provide energy and motive power.
To provide a context for acquainting the student with significant design knowledge peculiar to each of the
four broad classes of functional elements, a set of generic functional elements has been defined that
represents the majority of important types for each class.
To make the selected elements self-consistent and representative, three criteria may be used to ensure
that each element is neither trivially simple nor inordinately complex, and has wide application:
1. Significance: Each functional element must perform a distinct and significant function, typically
involving several elementary functions.
2. Singularity: Each functional element should fall largely within the technical scope of a single
engineering discipline.
3. Commonality: The function performed by each element can be found in a wide variety of system
types.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/2/print 7132


===== C2 page 8 =====
11/17/26, 5:32 PM zyBooks
In configuring the individual functional elements, it is noted that regardless of their primary function and
classification, their physical embodiments are necessarily built of material, usually controlled by external
information, and powered by electricity or some other source of energy. Thus, a television set, whose main
function is to process information in the form of a radio frequency signal into information in the form of a
TV picture and sound, is built of materials, powered by electricity, and controlled by user-generated
information inputs. Accordingly, it should be expected that most elements in all classes would have
information and energy inputs in addition to their principal processing inputs and outputs.
The above process converges on a set of 23 functional elements, 5 or 6 in each class. These are listed in
the middle column of Table 2.3.1. The function of the class as a whole is shown in the left column, and
typical applications that might embody the individual elements are listed in the right column. It should be
noted that the above classification is not meant to be absolute, but is established solely to provide a
systematic and logical framework for discussing the properties of systems at the levels of importance to
systems engineers.
Table 2.3.1: System functional elements.
Signal - generate, transmit, distribute, and receive signals Input signal TV camera
used in passive or active sensing and in communications
Transmit FM radio
signal transmitter
Transduce Radar antenna
signal
Receive signal | Radio receiver
Process signal | Image
processor
Output signal
Data - analyze, interpret, organize, query, and/or convert data Input data Keyboard
and information into forms desired by the user or other
systems
Process data Computer CPU
Control data Operating
system
https:/learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/2/print 8/32


===== C2 page 9 =====
11/17/26, 5:32 PM zyBooks
Control Word processor
processing
Store data Printer
Output data
Display data
Material - provide system structural support or enclosure, or | Support Airframe
transform the shape, composition, or location of material material
substances
Store material | Shipping
container
React material | Autoclave
Form material | Milling machine
Join material Welding
machine
Control Servo actuator
position
Energy - provide and convert energy or propulsive power to Generate Turbojet engine
the system thrust
Generate Reciprocating
torque engine
Generate Solar cell array
electricity
Control Refrigerator
temperature
Control motion = Auto
transmission
Fundamentally, the functional design of any system may be defined by conceptually combining and
interconnecting the identified functional elements along with perhaps one or two very specialized
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/2/print 9/32


===== C2 page 10 =====
11/17/26, 5:32 PM zyBooks

elements that might perform a unique function in certain system applications so as to logically derive the

desired system capabilities from the available system inputs. In effect, the system inputs are transformed

and processed through the interconnected functions to provide the desired system outputs.
PARTICIPATION . .

ACTIVITY 2.3.1: Functional elements. []
Which of the following is considered a basic OJ
functional element?

O Receive information
© Transmit signal
O Transport material

Physical building blocks: components

System physical building blocks are the physical embodiments of the functional elements, consisting of

hardware and software. Consequently, they have the same distinguishing characteristics of significance,

singularity, and commonality, and are at the same level in the system hierarchy, generally one level below a

typical subsystem, and two levels above a part. They will be referred to as component elements or simply

as components.

The classes into which the component building blocks have been categorized are based on the different

design disciplines and technologies that they represent. In total, 31 different component types were

identified and grouped into 6 categories, as shown in Table 2.3.2. The table lists the category, component
name, and the functional element(s) with which it is associated. As in the case of functional elements, the
component names are indicative of their primary function, but in this case represent things rather than
processes. Many of these represent devices that are in widespread use.
Table 2.3.2: Component design elements.
Electronic Receiver Receive signal
Transmitter Transmit signal
Data processor Process data
Signal processor Process signal
Communications processors | Process signal/data
https:/learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/2/print 10/32


===== C2 page 11 =====
11/17/26, 5:32 PM zyBooks
Coegoy Component Functional clement()
Special electronic equipment | Various
Electro-optical Optical sensing device Input signal
Optical storage device Store data
Display device Output signal/data
High-energy optics device Form material
Optical power generator Generate electricity
Electromechanical | Inertial instrument Input data
Electric generator Generate electricity
Data storage device Store data
Transducer Transduce signal
Data input/output device Input/output data
Mechanical Framework Support material
Container Store material
Material processing machine = Form/join material
Material reactor React material
Power transfer device Control motion
Thermomechanical | Rotary engine Generate torque
Jet engine Generate thrust
Heating unit Control temperature
Cooling unit Control temperature
Special energy source Generate electricity
Software Operating system Control system
Application Control processing
Support software Control processing
https:/learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/2/print 11/32


===== C2 page 12 =====
11/17/26, 5:32 PM zyBooks

Firmware Control system
The systems engineer's concern with the implementation of the functional elements within components is
related to a different set of factors than those associated with the initial functional design itself. Here, the
predominant issues are reliability, form and fit, compatibility with the operational environment,
maintainability, producibility, testability, safety, and cost, along with the requirement that product design
does not violate the integrity of the functional design. The depth of the systems engineer's understanding
of the design of individual components needs to extend to the place where the system-level significance
of these factors may be understood, and any risks, conflicts, and other potential problems addressed.
The required extent and nature of such knowledge varies widely according to the type of system and its
constitution. A systems engineer dealing with an information system can expect to concentrate largely on
the details of the software and user aspects of the system, while considering mainly the external aspects
of the hardware components, which are usually standard (always paying special attention to component
interfaces). At another extreme, an aerospace system such as an airplane consists of a complex and
typically nonstandard assemblage of hardware and software operating in a highly dynamic and often
adverse environment. Accordingly, an aerospace systems engineer needs to be knowledgeable about the
design of system components to a considerably more detailed level so as to be aware of the potentially
critical design features before they create reliability, producibility, or other problems during the product
engineering, test, and operational stages.
Common building blocks
An important and generally unrecognized observation resulting from an examination of the hierarchical
structure of a large variety of systems is the existence of an intermediate level of elements of types that
recur in a variety of systems. Devices such as signal receivers, data displays, torque generators,
containers, and numerous others perform significant functions used in many systems. Such elements
typically constitute product lines of commercial organizations, which may configure them for the open
market or customize them to specifications to fit a complex system. In Table 2.2.1, the above elements are
situated at the third or middle level, and are referred to by the generic name component.
Referring back to Table 2.2.1, it is noted that as one moves up through the hierarchy of system element
levels, the functions performed by those in the middle or component level are the first that provide a
significant functional capability, as well as being found in a variety of different systems. For this reason,
the types of elements identified as components in the table were identified as basic system building
blocks. Effective systems engineering therefore requires a fundamental understanding of both the
functional and physical attributes of these ubiquitous system constituents. To provide a framework for
gaining an elementary knowledge base of system building blocks, a set of models has been defined to
represent commonly occurring system components. This section is devoted to the derivation,
classification, interrelationships, and common examples of the defined system building blocks.
| Fl


===== C2 page 13 =====
11/17/26, 5:32 PM zyBooks
| PARTICIPATION | 9 3 2: Physical building blocks. =
ACTIVITY
At what hierarchy level are most common J
physical building blocks found?
O Subsystem
O Component
O  Subcomponent
QO Parts
Applications of system building blocks
The system building block model described above may be useful in several ways:

1. The categorization of functional elements into the four classes of signal, data, material, and energy
elements can help suggest what kind of actions may be appropriate to achieve required operational
outcomes.

2. Identifying the classes of functions that need to be performed by the system may help group the
appropriate functional elements into subsystems, and thus facilitate functional partitioning and
definition.

3. Identifying the individual functional building blocks may help define the nature of the interfaces
within and between subsystems.

4. The interrelation between the functional elements and the corresponding one or more physical
implementations can help visualize the physical architecture of the system.

5. The commonly occurring examples of the system building blocks may suggest the kinds of
technology appropriate to their implementation, including possible alternatives.

6. For those specialized in software and unfamiliar with hardware technology, the relatively simple
framework of four classes of functional elements and six classes of physical components should
provide an easily understood organization of hardware domain knowledge.

2.4 The system environment

The system environment may be broadly defined as everything outside of the system that interacts with
the system. The interactions of the system with its environment form the main substance of system
requirements. Accordingly, it is important at the outset of system development to identify and specify in
detail all of the ways in which the system and its environment interact. It is the particular responsibility of
the systems engineer to understand not only what these interactions are, but also their physical basis, to
make sure that the system requirements accurately reflect the full range of operating conditions.

System boundaries
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/2/print 13/32


===== C2 page 14 =====
11/17/26, 5:32 PM zyBooks

To identify the environment in which a new system operates, it is necessary to identify the system's
boundaries precisely, that is, to define what is inside the system and what is outside. Since we are treating
systems engineering in the context of a system development project, the totality of the system will be
taken as that of the product to be developed.

Although defining the system boundary seems almost trivial at first glance, in practice, it is very difficult to
identify what is part of the system, and what is part of the environment. Many systems have failed due to
miscalculations and assumptions about what is internal and what is external. Moreover, different
organizations tend to define boundaries differently, even with similar systems

Fortunately, several criteria are available to assist in determining whether an entity should be defined as
part of a system:

+ Developmental control: does the system developer have control over the entity's development? Can
the developer influence the requirements of the entity, or are requirements defined outside of the
developer's sphere of influence? Is funding part of the developer's budget, or is it controlled by
another organization?

* Operational control: once fielded, will the entity be under the operational control of the organization
that controls the system? Will the tasks and missions performed by the entity be directed by the
owner of the system? Will another organization have operational control at times?

* Functional allocation: In the functional definition of the system, is the systems engineer "allowed" to
allocate functions to the entity?

«Unity of purpose: Is the entity dedicated to the system's success? Once fielded, can the entity be
removed without objection by another entity?

Systems engineers have made mistakes by defining entities as part of the system when in fact the span of
control (as understood by the above criteria) was indeed small. And typically, either during development or
operations, the entity was not available to perform its assigned functions or tasks
One of the basic choices required early is to determine whether human users or operators of a system are
considered part of the system or are external entities. In a majority of cases, the user or operator should
be considered external to the system. The system developer and owner rarely have sufficient control over
operators to justify their inclusion in the system. When operators are considered external to the system,
the systems engineer and the developer will focus on the operator interface, which is critical to complex
systems.
From another perspective, most systems cannot operate without the active participation of human
operators exercising decision and control functions. In a functional sense, the operators may well be
considered to be integral parts of the system. However, to the systems engineer, the operators constitute
elements of the system environment, and impose interface requirements that the system must be
engineered to accommodate. Accordingly, in our definition, the operators will be considered to be external
to the system
As noted earlier, many, if not most, complex systems can be considered as parts of larger systems. An
automobile operates on a network of roads, and is supported by an infrastructure of service stations.
However, these are not changed to suit a new automobile. A spacecraft must be launched from a complex
gantry, which performs the fueling and flight preparation functions. The gantry, however, is usually part of
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/2/print 14/32


===== C2 page 15 =====
11/17/26, 5:32 PM zyBooks

the launch complex and not part of the spacecraft's development. In the same manner, the electrical
power grid is a standard source of electricity, which a data-processing system may utilize. Thus, the super-
systems identified in the above examples need not be considered in the engineering process as part of the
system being developed, but as an essential element in its operational environment, and to the extent
required to assure that all interfacing requirements are correctly and adequately defined.

Systems engineers must also become involved in interface decisions affecting designs of both their own
and an interfacing system. In the example of a spacecraft launched from a gantry, some changes to the
information handling and perhaps other functions of the gantry may well be required. In such instances,
the definition of common interfaces and any associated design issues would need to be worked out with
engineers responsible for the launch complex.

System boundaries: the context diagram

An important communications tool available to the systems engineer is the context diagram. This tool
effectively displays the external entities and their interactions with the system, and instantly allows the
reader to identify those external entities. Figure 2.4.1 shows a generic context diagram. This type of
diagram is known as a black box diagram, in that the system is represented by a single geographical figure
in the center, without any detail. Internal composition or functionality is hidden from the reader. The
diagram consists of three components:

1. External entities. These constitute all entities in which the system will interact. Many of these entities
can be considered as sources for inputs into the system, and destinations of outputs from the
system

2. Interactions. These represent the interactions between the external entities and the system, and are
represented by arrows. Arrowheads represent the direction or flow of a particular interaction. While
double-headed arrows are allowed, single-headed arrows communicate clearer information to the
reader. Thus, the engineer should be careful when using two-directional interactions - make sure the
meanings of your interactions are clear. Regardless, each interaction (arrow) is labeled to identify
what is being passed across the interface.

The diagram depicts the common types of interactions that a context diagram typically contains. In
an actual context diagram, these interactions would be labeled with the specific interactions, not the
notional words used above. The labels need to be sufficiently detailed to communicate meaning, but
abstract enough to fit into the diagram. Thus, words such as "data" or "communications" are to be
avoided in the actual diagram since they convey little meaning.

3. The system. This is the single geographical figure mentioned already. Typically, this is an oval, circle,
or rectangle in the middle of the figure with only the name of the system within. No other information
should be present.

We can categorize what can be passed across these external interfaces by utilizing our definitions of the
four basic elements listed above. Using these elements, and adding one additional element, we can form
five categories:

* Data

https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/2/print 15/32


===== C2 page 16 =====
11/17/26, 5:32 PM zyBooks
* Signals
* Materials
* Energy
* Activities
Thus, a system interacts with its environment (and specifically, the external entities) by accepting and
providing either one of the first four elements or by performing an activity that influences the system or
the environment in some manner.
Figure 2.4.1: Context diagram.
: External
Activit
External Avy Materials
entity
Data
Data
Materials The system
entity
Activity / Data
E
nergy Data Signals
External External
entity entity
Constructing a diagram such as the system context diagram can be invaluable in communicating the
boundary of the system. The picture clearly and easily identifies the external interfaces needed and
provides a short description of what is being passed into and out of the system - providing a good pictorial
of the system's inputs and outputs.
posiiiali 2.4.1: Context diagram. []
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/2/print 16/32


===== C2 page 17 =====
11/17/26, 5:32 PM zyBooks
Which of the following is required for a OJ
context diagram?
O External entity
O Operator
QO Data
Figure 2.4.2 provides a simple example using a typical automobile as the system. Although the system is
rather simple, it nicely illustrates all five types of interfaces. Four external entities are identified: users (to
include the driver and passengers), the maintainer (which could be a user; but because of his specialized
interactions with the system, is listed separately), an energy source, and the environment. Most systems
will interact with these four external entity types. Of course, many other entities may interact with a
system as well.
Figure 2.4.2: Context diagram for an automobile.
* Status of auto. states
« Entertainment
» Temperature-controlled air
= Cargo
[+ r Maintainer
* Parts
+ Steering * Request signals |
+ Braking
* Acceleration < «= Diagnostics data
= Light commands « Worn-out parts
+ Window commands i =
+ Horn activation N Automobile
* Security commands . J
+ Temperature controls
= Entertainment controls = Support
+ Cargo + Resistance
| * Weather
3 > Environment
Energy Gasoline | * Heat
source = Siren
= Exhaust
= Light
The user provides a multitude of inputs to the system, including various commands and controls as well
as actions, such as steering and braking. Materials are also passed to the system: cargo. In return, several
outputs are passed from the automobile back to the user, including various status indications on the state
of the system. Additionally, an activity is performed: entertainment, representing the various forms of
entertainment available in today's automobile. Finally, cargo is returned to the users when desired.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/2/print 17/32


===== C2 page 18 =====
11/17/26, 5:32 PM zyBooks
Other entities also interact with the system. The maintainer must provide a request for diagnostics data,
typically in the form of signals passed to the auto via an interface. Diagnostics data are returned along
with the exchange of parts.
The last two external entities represent somewhat specialized entities: an energy source and the
ubiquitous environment. In the automobile case, the energy source provides gasoline to the automobile.
This energy source can be one of many types: electric, a gasoline pump at a station, or a small container
with a simple nozzle. The environment requires some special consideration, if for no other reason than it
includes everything not specifically contained in the other external entities. So in some respects, the
environment entity represents "other." In our example, the automobile will generate heat and exhaust in its
typical operation. Additionally, a siren and light from various light bulbs, horns, and signals will also radiate
from the auto. The environment is also a source of many inputs, such as physical support, air resistance,
and weather.
It takes some thought to identify the inputs, outputs, and activities that are part of the system -
environment interaction. The creator of this diagram could have really gone "overboard" and specified
temperature, pressure, light, humidity, and a number of other factors in this interaction. This brings up an
interesting question: what do we include in listing the interactions between the system and the external
entity? For that matter, how do we know whether an external entity should be included in our diagram?
Fortunately, there is a simple answer to this: if the interaction is important for the design of the system,
then it should be included.
In our automobile case, physical support is important for our design, and will influence the type of
transmission, steering, and tires. So we include "support" in our diagram. Temperature, humidity, pressure,
etc., will be a factor; but we are not sure about their importance to design, so we group these
characteristics under "weather." This does not mean that the automobile will be designed for all
environmental conditions, only that we are not considering all conditions in our design. We should have an
idea of the environmental conditions from the requirements, and therefore, we can determine whether
they should be in our context diagram.
Output from the system to the environment also depends on whether it will influence the design. The
automobile will in fact output many things into the environment: heat, smells, texture, colors... and
especially carbon dioxide as part of the exhaust! But which of these influence our design? Four will be
major influences: heat, noise from the siren, exhaust, and light. Therefore, we include only those for now,
and omit the others. We can always go back and update the context diagram (in fact, we should as we
progress through both the systems engineering process and the system development life cycle).
The system context diagram is a very simple, yet powerful tool to identify, evaluate, and communicate the
boundaries of our system. Therefore, it becomes the first tool we introduce in this book. More wili foliow
that will eventually provide the systems engineer with the collection needed to adequately develop the
system.
Note that in MBSE, style guides and modeling practices in a given organization should facilitate the
development of the system context diagram. For example, a guideline that any entity defined on a use
case diagram (one of the diagram types that is part of SysML, the Systems Modeling Language) must be
a part property in the system context that ensures complete traceability between the behavioral
explorations and the context. As the context is further defined in the system model, inputs and outputs
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/2/print 18/32


===== C2 page 19 =====
11/17/26, 5:32 PM zyBooks

can be modeled, and flows can be established between elements (associated with specific interfaces).
Validation rules and automated quality checks can ensure this consistency, allowing the systems engineer
to focus on cognitive tasks instead of the "administrivia" of cross-checking diagrams and other content.
Types of environmental interactions

To understand the nature of the interactions of a system with its surroundings, it is convenient to
distinguish between primary and secondary interactions. The former involve elements that interact with
the system's primary functions, that is, represent functional inputs, outputs, and controls; the latter relate
to elements that interact with the system in an indirect nonfunctional manner, such as physical supports,
ambient temperature, and so on. Thus, the functional interactions of a system with its environment include
its inputs and outputs, and human control interfaces. Operational maintenance may be considered a
quasi-functional interface. Threats to the system are those entities that deny or disrupt the system's ability
to perform its activities. The physical environment includes support systems, system housing, and
shipping, handling, and storage. Each of these is briefly described below.

Inputs and outputs.

The primary purpose of most systems is to operate on external stimuli and/or materials in such a manner
as to process these inputs in a useful way. For a passenger aircraft, the materials are the passengers, their
luggage, and fuel, and the aircraft's function is to transport the passengers and their belongings to a
distant destination rapidly, safely, and comfortably. Figure 2.4.3 illustrates some of the large variety of
interactions that a complex system has with its operating environment for the case of a passenger
aircraft.

Figure 2.4.3: Environments of a passenger airliner.

https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/2/print 19/32


===== C2 page 20 =====
11/17/26, 5:32 PM zyBooks
Winds
Turbulence
et
We, = = —
w= LL prenene®; ——
((( ~h R
LLL A
son rg
Interrogation fa) a3 0a TT! —
Flight environment
i beacon Ness
— rr
— =
= 73 = ie Fuel
Shock and vibration Power lr
Landing environment Support environment
Passengers NN SS
<> — -
bbb 3 2
Te) : }
PS 5
= EL
Luggage == J
O JK jw
People and payload =* Maintenance environment
interface
System operators.
As noted previously, virtually all systems, including automated systems, do not operate autonomously but
are controlled to some degree by human operators in performing their function. For the purposes of
defining the systems engineer's task, the operator is part of the system's environment. The interface
between the operator and the system (human-machine interface) is one of the most critical of all because
of the intimate relationship between the control exercised by the operator and the performance of the
system. It is also one of the most complex to define and test
Operational maintenance.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/2/print 20/32


===== C2 page 21 =====
11/17/26, 5:32 PM zyBooks
The requirements for system readiness and operational reliability relate directly to the manner in which it
is to be maintained during its operating life. This requires that the system be designed to provide access
for monitoring, testing, and repair requirements that are frequently not obvious at the outset, but
nevertheless must be addressed early in the development process. Thus, it is necessary to recognize and
explicitly provide for the maintenance environment.
Threats.
This class of external entities can be manmade or natural. Clearly, weather could be considered a threat to
a system exposed to the elements. For example, when engineering naval systems, the salt water
environment becomes a corrosive element that must be taken into consideration. Threats can also be
manmade. For example, a major threat to an automatic teller machine (ATM) would be the thief, whose
goal might be access to the stored cash. System threats need to be identified early to design
countermeasures into the system.
rp TION 2.4.2: System threats. []
Which of the following would NOT be J
considered a threat to the operation of a
system?
O Static electricity
O Malware
O Software upgrades
Support systems.
Support systems are that part of the infrastructure on which the system depends for carrying out its
mission. As illustrated in Figure 2.4.3, the airport, the air traffic control system, and their associated
facilities constitute the infrastructure in which an individual aircraft operates, but which is also available to
other aircraft. These are parts of the system of systems (SoS) represented by the air transportation
system, but for an airplane, they represent standard available resources.
Two examples of common support systems that have been mentioned previously are the electric power
grids, which distribute usable electric power throughout the civilized world, and the network of automobile
filling stations and their suppliers. In building a new airplane, automobile, or other system, it is necessary
to provide interfaces that are compatible with and capable of utilizing these support facilities.
System housing.
Most stationary systems are installed in an operating site, which itself imposes compatibility constraints
on the system. In some cases, the installation site provides protection for the system from the elements,
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/2/print 21/32


===== C2 page 22 =====
11/17/26, 5:32 PM zyBooks
such as variations in temperature, humidity, and other external factors. In other cases, such as
installations on board ship, these platforms provide the system's mechanical mounting, but otherwise may
expose the system to the elements, as well as subject it to shock, vibration, and other rigors.
Shipping and handling environment.
Many systems require transport from the manufacturing site to the operating site, which imposes special
conditions for which the system must be designed. Typical of these are extreme temperatures, humidity,
shock, and vibration, which are sometimes more stressful than those characteristic of the operating
environment. It may be noted that the impact of the latter categories of environmental interactions are
addressed mainly in the engineering development stage
2.5 Interfaces and interactions

Interfaces: external and internal
The previous section described the different ways in which a system interacts with its environment,
including other systems. These interactions all occur at various boundaries of the system. Such
boundaries are called the system's external interfaces. Their definition and control are a particular
responsibility of the systems engineer because they require knowledge of both the system and its
environment. Proper interface control is crucial for successful system operation.
A major theme of systems engineering is accordingly the management of interfaces. This involves:

1. Identification and description of interfaces as part of system concept definition.

2. Coordination and control of interfaces to maintain system integrity during engineering development,

production, and subsequent system enhancements.
Inside the system, the boundaries between individual components constitute the system's internal
interfaces. Here, again, the definition of internal interfaces is the concern of the systems engineer
because they fall between the responsibility boundaries of engineers concerned with the individual
components. Accordingly, their definition and implementation must often include consideration of design
trade-offs that impact on the design of both components.
Particular complexity for the systems engineer requiring close attention are the interfaces that occur in
networked systems. Often, they are hidden in embedded software or secondary interactions that are not
easily visible beyond the system components. Unexpected failures or the introduction of rogue software
during operations can further challenge systems designs in information systems needing protection from
undesired external interfaces.
Interactions
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/2/print 22/32


===== C2 page 23 =====
11/17/26, 5:32 PM zyBooks
Interactions between two individual elements of the system are effected through the interface connecting
the two. Thus, the interface between a car driver's hands and the steering wheel enables the driver to
guide (interact with) the car by transmitting a force that turns the steering wheel and thereby the car's
wheels. The interfaces between the tires of the car and the road both propel and steer the car by
transmitting driving traction to the road, and also help cushion the car body from the roughness of the
road surface.
The above examples illustrate how functional interactions (guiding or propelling the car) are effected by
physical interactions (turning the steering wheel or the drive wheels) that flow across (physical) interfaces.
Figure 2.5.1 illustrates the similar relations between physical interfaces involved in steering an air vehicle
and the resulting functional interactions.
Figure 2.5.1: Functional interactions and physical interfaces.
Function
sr sect
deflection
aileron deflection
command
Functional interaction
Aileron deflection = 3 deg. per deg, of stick motion
Aileron
Receiver/decoder = l. re
Physical interfaces ; — 2 ng) 7 Drive hot a
Controller/encoder 17" Power fren meet
M————p—Pl {| md
Transmitter Artenna ae Pee Alison
J Radio—controlled air vehicle
An important and sometimes less than adequately addressed external system interaction occurs during
system maintenance. This activity necessarily requires access to a number of vital system functions for
testing purposes. Such access calls for the provision of special test points of the system, which can be
sampled externally with a minimum of manipulation. In some complex systems, an extensive set of built-
in tests (BIT) is incorporated, which may be exercised while the system is in its operational status. The
definition of such interfaces is also the concern of the systems engineer.
Interface elements
To systematize the identification of external and internal interfaces, it is convenient to distinguish three
different types:
1. Connectors, which facilitate the transmission of electricity, fluid, force, and so on, between
components.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/2/print 23/32


===== C2 page 24 =====
11/17/26, 5:32 PM zyBooks

2. Isolators, which inhibit such interactions.

3. Converters, which alter the form of the interaction medium. These interfaces are embodied in
component parts or subcomponents, which can be thought of as interface elements.

Table 2.5.1 lists a number of common examples of interface elements of each of the three types, for each
of four interaction media: electrical, mechanical, hydraulic, and human. The table brings out several points
worthy of note

1. The function of making or breaking a connection between two components (i.e. enabling or
disabling an interaction between them), must be considered as an important design feature, often
involved in system control.

2. The function of connecting nonadjacent system components by cables, pipes, levers, and so on, is
often not part of a particular system component. Despite their inactive nature, such conducting
elements must be given special attention at the system level to ensure that their interfaces are
correctly configured.

3. The relative simplicity of interface elements belies their critical role in ensuring system performance
and reliability. Experience has shown that a large fraction of system failures occurs at interfaces.
Assuring interface compatibility and reliability is a particular responsibility of the systems engineer.

Table 2.5.1: Examples of interface elements.
Human-

Type Electrical Mechanical Hydraulic machine

Interaction Current Force Fluid Information

medium

Connectors Cable Joint coupling Pipe valve Display

Switch Control panel

Isolator RF shield Shock mount Seal Cover

insulator bearing

Window
Converter Antenna Gear train piston Reducing Keyboard
valve
A/D converter Pump
PARTICIPATION .

ACTIVITY 2.5.1: Interfaces. []
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/2/print 24/32


===== C2 page 25 =====
11/17/26, 5:32 PM zyBooks
In the table above, four examples of UJ
interaction media are provided (i.e., electrical,
mechanical, hydraulic, and human-machine).
Which of the following are additional
examples of interaction media?
O Thermal
O Knowledge
O Programmatic
MBSE and interfaces
MBSE, in general (and SysML, in particular), supports the effective and efficient management and
definition of interfaces. Competent modelers can leverage the modeling tools to prohibit illegal flows,
detect inconsistencies, and generate detailed interface specifications (whether in the model or as
exported documents). This ensures consistency and eliminates a common source of error in document-
intensive methods (in which engineers are required to read and analyze disconnected documents without
automated support). It is particularly well suited to integrate and analyze subsystem models (perhaps
created by different suppliers or departments). Connecting the subsystem model interfaces and executing
quality check to ensure flows out of subsystem A are inputs in subsystem B (and vice versa) is relatively
trivial (and significantly less effort than performing this task manually). It should be noted that structuring
the models correctly to support these analyses is not trivial...but the payoff in fidelity and reduced
subsequent effort is why MBSE is INCOSE's desired path forward for systems engineering.
2.6 Complexity in modern systems
Earlier in the chapter, we described the system hierarchy - how systems are subdivided into subsystems,
then components, subcomponents, and finally, parts (see Table 2.2.1). And as modern systems grow in
complexity, the number, diversity, and complexity of these lower level subsystems, components, and parts
increase. Furthermore, the interactions between these entities also increase in complexity. Systems
engineering principles, and their applied practices, are designed to deal with this complexity.
Increasingly, a single system may be, or become, a part of a larger entity. While there are many terms
currently in use today to describe this super-system concept, the term SoS seems to be accepted by a
wide variety of organizations. Other terms are found in the literature - some meaning the same thing,
some having different connotations. Details will be provided in another chapter. Another concept -
Enterprise systems engineering - refers to the application of systems engineering principles and practices
to engineering systems that are part of an enterprise and will be discussed in another chapter. Then, there
are families of systems that are related in various ways.
This next section provides a basic introduction to the engineering of entities that are considered "above," or
more complex, than single systems: systems of systems, enterprises, and families.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/2/print 25/32


===== C2 page 26 =====
11/17/26, 5:32 PM zyBooks
System of systems
For our purposes, we will use two definitions to describe what is meant by a SoS. Both come from the US
Department of Defense (DoD 2008). The first is the simplest:
A set or arrangement of systems that results when independent and useful systems are integrated into a
larger system that delivers unique capabilities.
In essence, anytime a set of independently useful systems is integrated together to provide an enhanced
capability beyond that of the sum of the individual systems’ capabilities, we have a SoS. Of course, the
level of integration could vary significantly. At one end of the spectrum, a SoS could be completely
integrated from the earliest development phases, where the individual systems, while able to operate
independently, are almost exclusively designed for the SoS. At the other end of the spectrum, multiple
systems could be loosely joined for a limited purpose and time span to perform a needed mission, with no
more than an agreement of the owners of each system. Thus, a method to capture this range of
integration is necessary to fully describe the different nuances of systems of systems.
As the reader might surmise, engineering and architecting a SoS can be different than engineering and
architecting a single system, especially for the two middle categories. System of systems engineering
(SoSE) can be different because of the unique attributes of a SoS.
PARTICIPATION A
ACTIVITY 2.6.1: Interfaces. []
Which of the following is a proper example OJ
of a system of systems (SoS), given the
definition in this section?
O The human body
O Anelectric grid
O  Asmall commuter airplane
Enterprise systems engineering
SoSE, by its nature, increases the complexity of developing single systems. However, it does not represent
the highest level of complexity. In fact, just as Table 2.2.1 presented a hierarchy with the system at the
apex, we can expand this hierarchy, and go beyond systems of systems, to an enterprise. Figure 2.6.1
depicts this hierarchy.
Figure 2.6.1: Pyramid of system hierarchy
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/2/print 26/32


===== C2 page 27 =====
11/17/26, 5:32 PM zyBooks
Enterprise
System of systems
i —
Above a SoS lies the enterprise, which typically consists of multiple systems of systems within its
structure. Furthermore, an enterprise may consist of a varied collection of system types, not all of which
are physical. For instance, an enterprise includes human or social systems that must be integrated with
physical systems.
Formally, an enterprise is "anything that consists of people, processes, technology, systems and other
resources across organizations and locations interacting with each other and their environment to achieve
a common mission or goal." The level of interaction between these entities varies, just as component
systems within a SoS do. And many entities fit into this definition. Almost all mid-size to large
organizations would satisfy this definition. In fact, suborganizations of some large corporations would
themselves be defined as an enterprise
Government agencies and departments would also fit into this definition. And finally, large social and
physical structures, such as cities or nations, satisfy the definition.
The source of complexity in enterprise systems engineering is primarily the integration of a diversity of
systems and processes. The enterprise typically includes the following components that must be
integrated together under the inherent uncertainty of today's enterprise:
+ Business strategy and strategic planning
* Business processes
* Enterprise services
+ Governance
+ Technical processes
+ People management and interactions
+ Knowledge management
« Information technology infrastructure and investment
* Facility and equipment management
* Supplies management
* Data and information management
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/2/print 27/32


===== C2 page 28 =====
11/17/26, 5:32 PM zyBooks

Enterprise systems engineering refers to the application of systems engineering principles and practices

to engineering systems that are part of an enterprise. Developing the individual component systems of the

enterprise is known by this term. Another broader term has also emerged: Enterprise engineering. This
term, with the "systems" omitted, typically refers to the architecting, development, implementation, and
operation of the enterprise as a whole. Some have used the terms interchangeably; however, the two
terms refer to different levels of abstraction.

The reason that enterprise systems engineering is deemed more complex than SoSE is that many of the

components of an enterprise involve one or more systems of systems. Therefore, the enterprise could be

considered an integration of multiple systems of systems. Just as new tools and techniques are being
developed for SoSE applications, so too are tools, methods, and techniques being developed for this
relatively young field.

PT eTATION 2.6.2: Interfaces. []
Which of the following is included in an OJ
enterprise but not in an SoS or an individual
system?

(O Technical functions
O Knowledge management
O Data management

Family of systems

In some circumstances, it is helpful to identify a particular group of systems. The members of a family of

systems (FoS) have a common characteristic but the grouping does not provide new capability and they

may not be connected into a whole. A FoS may be a product line or a set of systems used in a common
environment. The set of systems would be a group of independent (not interdependent) systems that can

be arranged or interconnected in various ways. The FoS could be a set of manned or unmanned vehicles, a

group of space satellites, or a family of network systems. Such arrangements would not present new

properties or capabilities and they lack the synergy of a SoS.
2.7 Summary

System building blocks and interfaces

The need for a systems engineer to attain a broad knowledge of the several interacting disciplines involved

in the development of a complex system raises the question of how deep that understanding needs to be.

https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/2/print 28/32


===== C2 page 29 =====
11/17/26, 5:32 PM zyBooks
Hierarchy of complex systems
Complex systems may be represented by a hierarchical structure in that they are composed of
subsystems, components, subcomponents, and parts.
The domain of the systems engineer extends down through the component level and extends across
several categories. In contrast, the domain of the design specialist extends from the part level up through
the component level, but typically within a single technology area or discipline.
System building blocks
System building blocks are at the level of components and are the basic building blocks of all engineered
systems characterized by both functional and physical attributes. These building blocks are characterized
by performing a distinct and significant function, and are singular - they are within the scope of a single
engineering discipline.
Functional elements are functional equivalents of components and are categorized into four classes by
operating medium:
+ Signal elements, which sense and communicate information.
+ Data elements, which interpret, organize, and manipulate information.
+ Material elements, which provide structure and process material.
+ Energy elements, which provide energy or power.
Components are physical embodiment of functional elements, which are categorized into six classes by
materials of construction:
Electronic
+ Electro-optical
* Electromechanical
+ Mechanical
* Thermomechanical
* Software
System building block models can be useful in identifying actions capable of achieving operational
outcomes, facilitating functional partitioning and definition, identifying subsystem and component
interfaces, and visualizing the physical architecture of the system.
The system environment
The system environment, that is everything outside the system that interacts with it, includes: (i) system
operators (part of system function but outside the delivered system); (ii) maintenance, housing, and
support systems; (iii) shipping, storage, and handling; (iv) weather and other physical environments; and
(v) threats.
Interfaces and interactions
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/2/print 29/32


===== C2 page 30 =====
11/17/26, 5:32 PM zyBooks
Interfaces are a critical systems engineering concern, which effect interactions between components and
can be classified into three categories: connect, isolate, or convert interactions. They require identification,
specification, coordination, and control. Moreover, test interfaces typically are provided for integration and
maintenance.
Complexity in modern systems
Each system is always part of a larger entity. At times, this larger entity can be classified as a separate
system in itself (beyond simply an environment, or "nature"). These situations are referred to as "systems
of systems." They tend to exhibit seven distinct characteristics: operational independence of the individual
system, managerial independence of the individual system, geographic distribution, emergent behavior,
evolutionary development, self-organization, and adaptation.
Enterprise systems engineering is similar in complexity, but focuses on an organizational entity. Since an
enterprise involves social systems as well as technical systems, the complexity tends to become
unpredictable.
2.8 Problems
Ry EXERCISE = 2.8.1 ®
(a) Referring to Table 2.2.1, list a similar hierarchy consisting of a typical subsystem, component,
subcomponent, and part for (i) a terminal air traffic control system, (ii) a personal computer
system, (iii) an automobile, and (iv) an electric power plant. For each system you need only name
one example at each level.
RK, EXERCISE | 282 ©)
(a) Give three key activities of a systems engineer that require technical knowledge down to the
component level. Under what circumstances should the systems engineer need to probe into the
subcomponent level for a particular system component?
Ry EXERCISE = 2.8.3 ®
(a) Referring to Figure 2.2.1, describe in terms of levels in the system hierarchy, the knowledge
domain of a design specialist. In designing or adapting a component for a new system, what
typical characteristics of the overall system and of other components must the design specialist
understand? Illustrate by an example.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/2/print 30/32


===== C2 page 31 =====
11/17/26, 5:32 PM zyBooks
Ky EXERCISE = 2.8.4 ®
(a) The last column of Table 2.3.1 lists examples of the applications of the 23 functional elements.
List one other example application than the one listed for three elements in each of the four
classes of elements.
Ry EXERCISE = 2.8.5 ®
(a) Referring to Figure 2.4.3, for each of the environments and interfaces illustrated, (i) list the
principal interactions between the environment and the aircraft, (ii) the nature of each interaction,
and (iii) describe how each affects the system design.
Ry EXERCISE |= 2.8.6 ®
(a) For a passenger automobile, partition the principal parts into four subsystems and their
components. (Do not include auxiliary functions such as environmental or entertainment.) For
the subsystems, group together components concerned with each primary function. For defining
the components, use the principles of significance (performs an important function), singularity
(largely falls within a simple discipline), and commonality (found in a variety of system types)
Indicate where you may have doubts. Draw a block diagram relating the subsystems and
components to the system and to each other.
Ry EXERCISE = 2.8.7 ®
(a) Inthe cases selected in answering Problem 2.8.1, list the specific component interfaces that are
involved in the above interactions.
Ry EXERCISE = 2.8.8 ®
(a) Draw a context diagram for a standard coffee maker. Make sure to identify all of the external
entities, and label all of the interactions.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/2/print 31/32


===== C2 page 32 =====
11/17/26, 5:32 PM zyBooks
Ry EXERCISE = 2.8.9 ®
(a) Draw a context diagram for a standard washing machine. Make sure to identify all of the external
entities, and label all of the interactions.
XK, exercise | 2.8.10 ®
(a) Ina context diagram, "Maintainer" is typically an external entity, providing both activities (i.e.
"maintenance") and materials (e.g. spare parts) to the system, and the system providing
diagnostic data back to the maintainer. Give some examples of systems that would require a
maintainer in the list of external entities.
Ry EXERCISE = 2.8.11 ®
(a) List the test interfaces and BIT indicators in your automobile that are available to the user (do not
include those only available to a mechanic)
2.9 Reference
Department of Defense (2008). Systems Engineering Guide for Systems of Systems. DUSD (A&T) and
OSD(AT&L)
Further reading
Buede, D. (2016). The Engineering Design of Systems: Models and Methods, 3e. Wiley.
Jamshidi, M. (ed.) (2008a). System of Systems Engineering: Innovations for the 215! Century. Wiley.
Jamshidi, M. (2008b). Systems of Systems Engineering: Principles and Applications. CRC Press.
Maier, M. and Rechtin, E. (2009). The Art of Systems Architecting. CRC Press.
Sage, A. and Biemer, S. (2007). Processes for system family architecting, design and integration. IEEE
Systems Journal 1 (1): 5-16.
https://learn.zybooks.com/zybook/WAYNESYE6490RappSpring2026/chapter/2/print 32/32

```
