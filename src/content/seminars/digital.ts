import type { Seminar } from './types.ts'

export const digital: Record<string, Seminar> = {
  'field-programming': {
    title: 'The work that became programming',
    sections: [
      {
        title: 'What did the job require?',
        paragraphs: [
          'In her oral history, Jean Jennings Bartik recalls an early idea about how people would use ENIAC. Someone with a calculation to perform might devise the program and bring it to the team. The women would connect the machine, set the switches and run it. The complexity of the work soon made that division difficult to maintain.',
          'A person who knew the mathematics could describe the next calculation. A person who knew the machine could say which units were available and how to move a result between them. The problem had to be organised so that the machine could do the work with the equipment it actually had. The people who learned those possibilities became programmers.',
          'Bartik describes the challenge of following a machine that could carry out operations in parallel. A single list of steps gives a reader one order of execution. A drawing with several paths can show where two calculations can proceed together and where they must wait for one another.',
          'The delegates proposed using existing international organisations to help the officers exchange information. Consider what a small government would need to maintain a direct correspondence with every other participant. A shared service could distribute a single notice about training places. A student would still need a reply from the institution that could offer a place.',
        ],
        sources: [
          ['programming', 2],
          ['programming', 1],
        ],
      },
      {
        title: 'A signal that arrives too early',
        paragraphs: [
          'Suppose one unit computes an intermediate value and another adds it to a running total. The second unit has to know when the first has finished. If it starts too early it may use the previous value. A calculation can use the right operations and still give the wrong answer because the signals arrive in the wrong order.',
          'The ability to recognise that fault depended on understanding how the units interacted. A person who followed a diagram through the machine could ask where the first unexpected result appeared. That question is more precise than asking whether a calculation was wrong at the end.',
          'Bartik remembered sitting in an empty classroom with Betty Snyder Holberton while the two waited for permission to see the machine. They had a block diagram and struggled to read it. When John Mauchly came in, they asked him to explain the accumulator, a unit that could hold and add numbers. His office next door became a place to take questions as they worked through the drawing.',
          'An oral history gives us access to decisions that a photograph of the equipment might hide. Bartik could describe how the team learned to work with the machine and how its role changed. A diagram made at the time could help a reader check the exact configuration she remembered.',
        ],
        sources: [['programming', 2]],
      },
    ],
    exercise: {
      title: 'When may the total change?',
      rows: [
        [
          'Start',
          'In a teaching model the running total is 20 and the old value in a working unit is 3.',
        ],
        ['Calculation', 'The unit takes two cycles to produce a new value of 7.'],
        ['Addition', 'Another unit starts after one cycle and immediately reads the working value.'],
      ],
      choices: [
        [
          'The total becomes 23 instead of 27.',
          'The earlier value of three is still present when the addition begins.',
        ],
        [
          'The total becomes 27 because the calculation eventually finishes.',
          'A later change in the working value cannot correct an addition already made.',
        ],
        [
          'The total becomes 30 because the machine adds both values.',
          'The second unit reads once. There is no second addition in the model.',
        ],
      ],
      question: 'What happens if the second unit reads before the first finishes?',
      answer: 0,
      task: 'Draw a timeline showing when each value is available. Revise the plan so the second unit acts only after the first finishes. Explain how you would distinguish a timing fault from an error in the arithmetic.',
      example:
        'At the start and after the first cycle the working value is three. After two cycles it becomes seven. I would wait for a completion signal before allowing the addition. The total should then become twenty-seven. To locate the error I would inspect the value that entered the second unit. If it received three and produced twenty-three, the addition was correct and the timing was wrong. If it received seven and gave a different answer, I would investigate the arithmetic or the original total.',
    },
  },
  'connect-programming': {
    title: 'The design and the arrangement',
    sections: [
      {
        title: 'Reading a card against a drawing',
        paragraphs: [
          'A card maker preparing a Jacquard pattern begins with a drawing on squared paper. A row of squares specifies a set of choices. The maker translates those choices into holes and solid places. The weaver prepares the threads so that the mechanism can act on the selections.',
          'To reproduce a ribbon, a second workshop needs more than a box of cards. It needs the order of the chain and a way to connect each position on a card with a thread. A different arrangement of colours could produce an entirely different appearance with the same pattern.',
          'A surviving piece of cloth can give the workshop a way to check the result. If the same mistake appears in every repeat, the weaver can compare a particular row with the corresponding card. The pattern gives the maker a place to begin looking for a fault.',
          'The Science Museum Group catalogue describes a set of cards for a model ribbon loom. One bundle includes a sample of the ribbon woven with it. Put that sample beside the cards and a question becomes possible. Which feature of the fabric would change if a weaver inserted an extra card near the beginning of the chain?',
        ],
        sources: [
          ['loom', 1],
          ['loom', 2],
        ],
      },
      {
        title: 'What the ENIAC team needed to record',
        paragraphs: [
          'The ENIAC programmers had a similar reason to keep a record of the arrangement. A calculation could involve setting switches and connecting several units. Someone who wanted to run it again needed to know the state of the machine at the beginning.',
          'Bartik’s recollections give us a view of how the team learned to follow a signal through the equipment. A diagram could preserve the intended path. The position of a cable could reveal a different path. A test with an input whose answer was already known could help locate the disagreement.',
          'There is a useful difference between the two kinds of repetition. A chain of cards can repeat a pattern of selections. A calculating machine can repeat an operation on a new result and use that result to decide whether to continue. A short record of the rules may therefore describe a much longer and less predictable sequence of work.',
        ],
        sources: [
          ['programming', 2],
          ['programming', 1],
        ],
      },
    ],
    exercise: {
      title: 'A repeated selection and a repeated calculation',
      rows: [
        [
          'Loom',
          'In a practice pattern two cards select thread 1 and then thread 2. The pair repeats twice.',
        ],
        [
          'Machine',
          'A value starts at 2. The operator doubles it and stores the result twice in succession.',
        ],
        ['Check', 'Each new operation uses the current value.'],
      ],
      choices: [
        [
          'Threads 1, 2, 2, 1 and values 2, 4, 8.',
          'The machine trace fits. The second pair of cards has been reversed.',
        ],
        [
          'Threads 1, 2, 1, 2 and values 2, 4, 8.',
          'The selections repeat in order. The second doubling acts on four.',
        ],
        [
          'Threads 1, 2, 1, 2 and values 2, 4, 4.',
          'The second calculation would have to use the original two again.',
        ],
      ],
      question: 'Which pair of traces follows the instructions?',
      answer: 1,
      task: 'Make a record that lets a partner repeat both tasks. Add a fault that changes the fabric without changing the chain. Then change the machine’s starting value to three and trace the two operations. State what a photograph would need to show for each task.',
      example:
        'I would record the two cards in order, the starting card and the thread at each position. Exchanging the colours of the first two threads would change the cloth while preserving the pattern of selections. With a starting value of three the calculations give six and then twelve. A photograph of the loom should show the chain and the thread arrangement. For the calculating machine I would want the switch settings, both ends of the cables and a record of the starting value. A photograph of one connection might leave the rest of the procedure open.',
    },
  },
  'field-bandung': {
    title: 'What happens after a conference?',
    sections: [
      {
        title: 'A proposal for people to stay in touch',
        paragraphs: [
          'The Asian-African Conference met in Bandung for a week in April 1955. The final communiqué gave governments a way to tell their publics what they had agreed. Read the economic section for a different purpose. Who would have to do the work after the delegates returned home?',
          'The participating governments agreed to appoint liaison officers. A person in each country could exchange information and ideas with colleagues elsewhere. A government that wanted to send trainees abroad would have someone to ask about available places. A researcher looking for evidence of cooperation could look for appointments, letters and reports made after the meeting.',
          'The communiqué also recommended consultation before international meetings. That gave governments a way to identify common interests without committing themselves to a single political position. A record of a consultation would give a historian evidence about who took part. A later vote would help establish whether they acted together.',
        ],
        sources: [
          ['bandung', 2],
          ['bandung', 1],
        ],
      },
      {
        title: 'Education as a question of power',
        paragraphs: [
          'The cultural section brings a different concern into view. The delegates condemned restrictions on the ability of people under colonial rule to study their own languages and cultures. They identified cases in North Africa and criticised racial discrimination in education.',
          'Read that argument beside the proposal for technical assistance. A government could offer a course in engineering. A student still needed permission, money, language skills and a place to study. A programme could increase the number of available seats while leaving some people unable to reach them.',
          'The communiqué called for opportunities for students and trainees from countries with fewer educational institutions. It also addressed people in Africa who faced barriers to higher education. A historian interested in the result would need to follow applicants through admission and training. The language of the agreement gives us a reason to ask which people gained access and which remained outside the classroom.',
        ],
        sources: [
          ['bandung', 2],
          ['bandung', 3],
        ],
      },
    ],
    exercise: {
      title: 'A training programme after Bandung',
      rows: [
        [
          'Agreement',
          'The communiqué proposes exchanges of technical knowledge and opportunities for students.',
        ],
        [
          'Letter',
          'In a practice archive a liaison officer offers twenty places to applicants from another country.',
        ],
        [
          'Register',
          'A school records fourteen arrivals. A separate list gives six applications awaiting travel documents.',
        ],
      ],
      choices: [
        [
          'All twenty places produced qualified engineers.',
          'The offer establishes capacity. The register gives no evidence of completion.',
        ],
        [
          'Fourteen people arrived and six applications remained unresolved.',
          'These are the events recorded. The documents leave the results of training open.',
        ],
        [
          'The conference itself created a functioning school.',
          'The communiqué proposes cooperation. The school’s own history needs separate evidence.',
        ],
      ],
      question: 'Which claim has the strongest evidence?',
      answer: 1,
      task: 'Draw the stages from a conference decision to a completed course. Identify the point at which a language requirement might affect access. Write a request for two records that would help distinguish an obstacle to travel from a shortage of places.',
      example:
        'I would follow the agreement, the appointment of an officer, the offer, applications, travel, admission and completion. A language requirement might affect who applies or who can take part after arrival. I would seek a list of places offered and accepted and correspondence about the six travel applications. The school could have spare places while applicants waited for documents. A list of graduates would help me ask what happened to those who reached the course.',
    },
  },
  'connect-bandung': {
    title: 'Buying a machine or learning to make it',
    sections: [
      {
        title: 'What would a country keep?',
        paragraphs: [
          'At Bandung the participating countries discussed the possibility of processing raw materials before exporting them. A region that produced cotton could sell fibre. It could also invest in spinning equipment, train workers and sell yarn. The second choice might keep more of the work and income within the region. It would also require a supply of power and buyers for the new product.',
          'The communiqué connects that question with trade fairs, samples and information about markets. A producer who built a workshop without knowing what buyers needed could end up with unsold goods. A visit by traders could help a workshop learn about demand before making a costly investment.',
          'Shipping rates mattered too. A saving in production could disappear if the cost of moving the new product rose. The delegates proposed studying freight charges. Their concern gives us a reason to follow a product beyond the factory gate.',
        ],
        sources: [['bandung', 2]],
      },
      {
        title: 'What a circuit design leaves to the factory',
        paragraphs: [
          'The early history of integrated circuits gives us a case for thinking about technical dependence. In 1958 Jack Kilby demonstrated a circuit with components made from semiconductor material and connected by fine wires. A working model gave engineers something to study. A factory would need a way to make the same connections reliably across many devices.',
          'At Fairchild, Robert Noyce proposed a method using metal lines above a protective layer on silicon. Engineers still needed to isolate the devices from each other. The team eventually chose a method associated with Kurt Lehovec of Sprague Electric. The design drew on work done in several places.',
          'A buyer can acquire a finished device without learning how to make it. A factory can acquire production equipment without gaining the right to use a particular patented method. A programme of technical cooperation would have to address those differences. An engineer who can explain a circuit needs tools, materials and permission to produce it as well.',
          'The delegates at Bandung proposed demonstration equipment and pilot projects alongside exchanges of expertise. Imagine two workshops receiving the same machine. One can call on a visiting engineer to train a local team. The other has a crate and a manual. A year later, the ability to repair the machine could be a better measure of the exchange than the number of crates delivered.',
        ],
        sources: [
          ['chips', 1],
          ['chips', 2],
        ],
      },
    ],
    exercise: {
      title: 'A decision about technical assistance',
      rows: [
        ['Purchase', 'A proposed agreement supplies 1,000 finished circuits.'],
        [
          'Training',
          'A second offer includes instruction in testing and repairing the equipment used to assemble a device.',
        ],
        ['Licence', 'Neither offer grants the right to make the patented circuit.'],
      ],
      choices: [
        [
          'A chance to develop skills for operating and maintaining equipment.',
          'Training addresses a specific dependency. The right to manufacture remains a separate question.',
        ],
        [
          'An automatic right to reproduce the circuit.',
          'The agreement leaves the patent question open.',
        ],
        [
          'A guarantee that local production will be cheaper.',
          'The cost depends on equipment, materials, freight and the number of usable devices.',
        ],
      ],
      question: 'What does the second offer add?',
      answer: 0,
      task: 'Write two questions for the supplier about what the trainees will be able to do independently. Add one question about market demand and one about the right to manufacture. Explain how the proposal reflects the economic concerns expressed at Bandung.',
      example:
        'I would ask whether trainees will practise diagnosing a fault and whether the workshop will receive tools and maintenance instructions. I would ask local buyers how many working devices they expect to need and the supplier which manufacturing rights the agreement includes. The Bandung communiqué connects the exchange of skills with the effort to develop production and markets. A training programme could reduce dependence on outside maintenance while leaving the supply of materials and permission to manufacture unresolved.',
    },
  },
  'field-chips': {
    title: 'Which problem did each engineer solve?',
    sections: [
      {
        title: 'A circuit without a bundle of wires',
        paragraphs: [
          'In 1952 the British engineer G. W. A. Dummer described the possibility of building electronic equipment in a solid block. The idea spoke to a problem that grew with the size of a computer. Every new part could require connections to several others. A machine containing thousands of transistors needed a great deal of work simply to join its parts.',
          'Several research groups tried ways of putting multiple elements on a single piece of material. Teams at Bell Laboratories and IBM made counters using different approaches. A counter is a useful test because a reader can check whether the sequence of states advances as intended. A device that did one job well could still leave the wider problem of designing many kinds of circuits open.',
          'Kilby’s demonstration showed that active and passive elements could be made from semiconductor material. The working oscillator had a different purpose from a counter. It gave a repeating signal. A historian who compares the devices needs to ask what each team set out to demonstrate.',
        ],
        sources: [['chips', 1]],
      },
      {
        title: 'Connections above and below the surface',
        paragraphs: [
          'Robert Noyce’s design used aluminium lines on a layer of oxide to connect components in silicon. The oxide offered a way to keep the lines separate from the material below except where contact was intended. A drawing of the surface could show where the lines ran. The team also had to decide how to prevent unwanted electrical interaction within the silicon.',
          'The Computer History Museum describes how Fairchild engineers considered several methods and chose an approach associated with Kurt Lehovec. Their success depended on both the connections that carried a signal and the separation that kept other parts independent.',
          'The later dispute over patents involved companies as well as inventors. Fairchild and Texas Instruments eventually had a cross-licensing agreement. A licence can permit use of a technique without settling every historical question about who first proposed, built or manufactured it.',
          'The sequence of dates makes a difference. Noyce filed his patent application in July 1959. A Fairchild team produced working devices in May 1960. The patent was granted in April 1961. A caption that used the grant date to identify the first working circuit would put the demonstration almost a year too late.',
        ],
        sources: [['chips', 2]],
      },
    ],
    exercise: {
      title: 'Three kinds of priority',
      rows: [
        ['1952', 'Dummer presents a proposal for an electronic block.'],
        ['1958', 'Kilby demonstrates a working circuit using semiconductor elements and fine wires.'],
        [
          '1959–1960',
          'Noyce files a patent application and Fairchild engineers later produce working monolithic circuits.',
        ],
      ],
      choices: [
        [
          'The first proposal proves that a factory could produce the device in 1952.',
          'A proposal supplies a goal. Production requires separate evidence.',
        ],
        [
          'The records concern a proposal, a demonstration and a method for making connections on a chip.',
          'Each record answers a different question about the development of circuits.',
        ],
        [
          'A patent application gives the date of the first completed production run.',
          'The application predates the reported working chips at Fairchild.',
        ],
      ],
      question: 'Which claim follows from this sequence?',
      answer: 1,
      task: 'Write a three-line history of the circuit with a verb for each stage. Name one record that could establish how often a factory produced a working device. Explain why a counter and an oscillator would require different tests.',
      example:
        'Dummer proposed a solid block. Kilby demonstrated a circuit made with semiconductor elements. Noyce described a method for making surface connections that a Fairchild team used in working devices. I would ask for production records showing how many chips entered a test and how many passed it. A counter must advance through the expected states after successive inputs. An oscillator should produce a repeating signal with the expected timing. A test of one function would give little evidence about the other.',
    },
  },
  'connect-chips': {
    title: 'From a model to a production run',
    sections: [
      {
        title: 'An engine that had to pay for itself',
        paragraphs: [
          'James Watt’s work on the separate condenser began with a problem visible in a model. The cylinder lost heat each time the steam condensed inside it. Moving condensation into a separate vessel offered a way to reduce fuel use. A model could demonstrate the principle long before the workshop could supply a complete engine to a customer.',
          'A buyer had to ask how often the engine would run. Saving fuel on a pump used every day could justify a costly change. A machine used only occasionally might take years to earn back the expense. A useful comparison would also include the cost of stopping the old engine while installing the new one.',
          'By the end of the partnership of Boulton and Watt in 1800, the Science Museum reports that 451 engines had been built, including 268 rotative engines. The figures give a way to investigate the spread of the design. They do not give the fuel saved by every buyer.',
        ],
        sources: [
          ['steam', 1],
          ['steam', 4],
        ],
      },
      {
        title: 'The cost of a working component',
        paragraphs: [
          'In 1965 Gordon Moore considered how much it cost to make a usable component as the number of components on a circuit increased. A package could hold a more complicated circuit. If the cost of the package stayed similar, each component could carry a smaller share of it.',
          'A fault in a complex circuit could spoil the entire device. A factory making more components on each chip might also lose more chips during testing. The cheapest design would depend on how those two effects balanced.',
          'Moore’s prediction for the following five years involved a condition about the quantity that manufacturers could produce. A successful prototype with a thousand components would answer a question about what could be built. A set of factory accounts would be needed to check the claim about the lowest cost per component.',
          'Moore also predicted a change in the cost of making each component. He expected the lowest cost per component in 1970 to be about a tenth of the 1965 figure. A historian testing that forecast needs production costs as well as counts of components. A record that shows a larger circuit reached the market could still leave the economic prediction untested.',
        ],
        sources: [
          ['chips', 3],
          ['chips', 2],
        ],
      },
    ],
    exercise: {
      title: 'Two ways to count the gain',
      rows: [
        ['Engine', 'A practice upgrade costs 240 units and saves 6 units of fuel per shift.'],
        [
          'Chip run A',
          'A batch costs 240 units. Forty working chips each contain six usable components.',
        ],
        [
          'Chip run B',
          'A second batch costs the same. Twenty working chips each contain fifteen usable components.',
        ],
      ],
      choices: [
        [
          'The engine recovers its cost in forty shifts and B costs less per usable component.',
          'B has 300 usable components against 240 in A. The engine saves 240 after forty shifts.',
        ],
        [
          'A is cheaper per component because more chips pass.',
          'The number of usable components on each passing chip matters.',
        ],
        ['The upgrade pays for itself after six shifts.', 'Six shifts save thirty-six units.'],
      ],
      question: 'Which statement fits the figures?',
      answer: 0,
      task: 'Calculate the cost of one working chip and one usable component in each run. Find the number of passing chips B would need to match A’s component cost. Write a note for a buyer who needs one complete circuit for each device.',
      example:
        'A costs six units per working chip and one per component. B costs twelve per chip and 0.8 per component. Sixteen passing chips in B would give 240 usable components and match A at one unit each. A buyer who needs a complete working chip should compare the functions of the two designs before choosing. The lower cost per component in B could coexist with a higher cost per finished device. The engine comparison also depends on the unit of work and how often the buyer expects to use it.',
    },
  },
  'field-internet': {
    title: 'A working link and a working service',
    sections: [
      {
        title: 'The people who needed electronic mail',
        paragraphs: [
          'In October 1972 Bob Kahn organised a public demonstration of ARPANET at a conference on computer communication. A visitor could see computers connected across a network. The people who worked on the network already had a reason to use it for a more ordinary task. They needed to coordinate their work.',
          'Earlier that year Ray Tomlinson had written software for sending and reading messages across the network. In July, Lawrence Roberts added ways to list messages, choose which to read, file them, forward them and reply. Each operation made it easier to manage a conversation that involved several people and several days of work.',
          'Think about what happens when a message reaches an office. The recipient needs a way to recognise the sender, find the message again and respond. A demonstration of delivery can leave those questions open. A useful service begins with a connection and extends into the work people do with the information they receive.',
        ],
        sources: [['internet', 1]],
      },
      {
        title: 'A change that each site had to make',
        paragraphs: [
          'The transition plan written by Jon Postel in November 1981 gives us an unusually specific view of that problem. It asked organisations to begin work on the new protocols by 1 January 1982. The target for completing the switch was a year later.',
          'Between those dates, a site could support both the earlier NCP and the new TCP/IP arrangements. A few sites would relay certain services between computers that used different protocols. The plan named three important services. People needed remote login, file transfer and mail.',
          'Consider mail in particular. The older procedure used the file transfer service. Under the plan a separate server would handle mail, including delivery to several recipients. A site could successfully transfer a file under the new arrangements and fail to deliver a letter. The people running the site needed separate tests for the two activities.',
          'A computer could support the new network protocols and still lack a working mail service. A manager who asked only whether the computer had been converted could receive a confident answer while users remained unable to exchange messages. The plan gave each organisation responsibility for implementing the services as well as the protocols.',
        ],
        sources: [
          ['internet', 2],
          ['internet', 3],
        ],
      },
    ],
    exercise: {
      title: 'A test at three sites',
      rows: [
        ['Site A', 'In a model transition the host supports NCP mail only.'],
        ['Site B', 'A second host supports TCP/IP and file transfer. Its mail service is unfinished.'],
        ['Relay', 'A third host can pass mail between NCP and TCP/IP services.'],
      ],
      choices: [
        [
          'The relay gives B a working mail service.',
          'A relay can connect two services. B still needs its own mail software.',
        ],
        [
          'The new protocols are unusable at B.',
          'File transfer can already work over the new arrangement.',
        ],
        [
          'B can transfer files while mail to B remains unavailable.',
          'The two services have different implementation states.',
        ],
      ],
      question: 'Which statement follows from this arrangement?',
      answer: 2,
      task: 'Write a checklist for a site manager preparing for the transition. Give a separate test for network contact, file transfer and two-way mail. Explain why a successful test with a relay would leave one more question before the final change.',
      example:
        'I would first check that B can contact a host using the new protocols. I would transfer a known file and compare the received copy with the original. After installing mail, I would send a message to a user at A through the relay and ask for a reply. That test would show that the temporary arrangement works. Before the final change I would also test mail directly between two sites using the new protocols. A successful relay could conceal a dependency that would disappear when the service ended.',
    },
  },
  'connect-internet': {
    title: 'A route that needs a reply',
    sections: [
      {
        title: 'A temporary link between two systems',
        paragraphs: [
          'A site joining a new network can face a problem of timing. Its users already have colleagues who depend on an older service. If the site changes first, the new arrangement could isolate them. If it waits for every other site, the change might never begin.',
          'The 1981 transition plan for ARPANET proposes a practical response. Some hosts could support both sets of protocols and relay specific services. The plan anticipated an increase in the load on those hosts as more users moved to the new system. It also expected many sites to adopt both sets of protocols during the transition.',
          'Consider what happens if that expectation proves wrong. Two large groups could need the same intermediate service for most of their exchanges. A temporary solution could become the busiest point in the system. The people responsible for the relay would need evidence about actual use before deciding how much capacity to provide.',
        ],
        sources: [
          ['internet', 2],
          ['internet', 1],
        ],
      },
      {
        title: 'A merchant who connects two ports',
        paragraphs: [
          'The twelfth-century letter from Aden to the Malabar coast gives us a different story about a connection between groups. The writer relies on a correspondent to handle goods and arrange work. A vessel carries some of the merchandise, while a letter carries instructions and news.',
          'A merchant in one port could send an order to another and wait for a reply. If the sailing season changed before the answer arrived, the customer might have to wait for months. A trusted correspondent could resolve a small question locally. The saving in time depended on how much authority the customer had given that person.',
          'Yosef’s letter gives the correspondent a task that required judgement. He asked for goods bought in partnership to be identified by owner. A parcel arriving in Aden could contain goods for several people. The letter gives us a way to understand why a count of parcels would be inadequate for settling the partners’ accounts.',
          'The two arrangements invite a question about the work of an intermediary. A relay can move a message between services. A merchant can interpret a request, choose a supplier and change the terms of a transaction. A record that says only “sent” conceals those decisions.',
        ],
        sources: [
          ['monsoon', 2],
          ['monsoon', 1],
        ],
      },
    ],
    exercise: {
      title: 'Two ways to reduce a delay',
      rows: [
        [
          'Network',
          'In a practice system a relay handles 40 messages a minute. Requests arrive at 55 a minute for four minutes.',
        ],
        [
          'Merchant',
          'A local partner can approve a small repair. A change of design needs a reply from the customer.',
        ],
        [
          'Decision',
          'The customer’s instruction describes a damaged handle but gives no authority to alter the design.',
        ],
      ],
      choices: [
        [
          'The relay accumulates sixty messages and the partner can approve a repair within the existing design.',
          'Fifteen messages a minute wait for four minutes. The authority to repair is limited.',
        ],
        [
          'The relay has no queue because each message is small.',
          'The rates already describe how many messages can pass.',
        ],
        [
          'The partner can redesign the whole object because a reply is slow.',
          'Delay creates a reason to delegate. The customer’s instruction still sets a limit.',
        ],
      ],
      question: 'What follows from the stated limits?',
      answer: 0,
      task: 'Calculate the queue after each minute. If incoming traffic then falls to twenty messages a minute, find the time needed to clear it. Write a short instruction for the merchant that could avoid an unnecessary return journey while preserving the customer’s decision about design.',
      example:
        'The queue grows to fifteen, thirty, forty-five and sixty messages. With twenty new arrivals a minute the relay can clear twenty waiting messages each minute, so it needs three more minutes. I would tell the partner to repair the existing handle if the original shape and capacity can be preserved. If the repair requires a different design, the partner should send a description for approval. The queue calculation describes capacity. The instruction describes who has authority to decide.',
    },
  },
  'field-web': {
    title: 'What should happen when someone leaves?',
    sections: [
      {
        title: 'A newcomer’s first morning',
        paragraphs: [
          'In the 1989 proposal that led to the World Wide Web, Tim Berners-Lee asks a practical question about CERN. Which systems depend on a particular device? A new member of a research team might know the name of the device and still have no way to discover who would be affected by replacing it.',
          'Imagine a laboratory that maintains a manual for each instrument. The manual can describe how to use the instrument. A second group may have built software that expects a particular signal from it. A third group may have found a problem that occurs only under certain conditions. A list of manuals would give the newcomer a place to start and leave those connections hidden.',
          'Berners-Lee describes people arriving for relatively short periods. A colleague might know exactly whom to ask about the instrument and leave the laboratory before anyone wrote the answer down. The information most at risk was often the relationship between two things that each had perfectly good documentation.',
        ],
        sources: [['web', 1]],
      },
      {
        title: 'A link made by someone else',
        paragraphs: [
          'The proposal describes linked pieces of information. A group could maintain its own documents and connect them with work elsewhere. The people who knew about a dependency could make it visible without waiting for the author of a manual to revise the manual.',
          'One early page linked to the CERN telephone directory and guides to the laboratory’s computers. The directory could help a newcomer act on the answer to a technical question. After finding the name of the person responsible for a program, the newcomer could look up how to reach them and ask about a change.',
          'The first website at CERN brought together information about the project itself. It pointed readers towards descriptions of hypertext, instructions for setting up a server and other sites as they appeared. A visitor could use the system to learn how to extend it.',
          'A link can also carry a judgement. A page might identify another document as the current procedure, an older example or a report of a fault. Reaching the correct address matters. Understanding why someone made the link can matter just as much.',
        ],
        sources: [
          ['web', 1],
          ['web', 2],
        ],
      },
    ],
    exercise: {
      title: 'A laboratory changes a device',
      rows: [
        ['Manual', 'A practice page describes a sensor and points to its current settings.'],
        ['Software', 'Two projects rely on the sensor. Only the first has a link from the manual.'],
        ['Fault report', 'A page maintained by the second project describes an intermittent error.'],
      ],
      choices: [
        [
          'Copy the manual into a new folder without the project links.',
          'A second copy leaves the missing relationships hidden.',
        ],
        [
          'Link both projects and identify the fault report as evidence about the older sensor.',
          'The newcomer can find the dependent systems and see why the report matters.',
        ],
        [
          'Remove the fault report when the new sensor arrives.',
          'The report could help explain a decision or a problem with earlier results.',
        ],
      ],
      question: 'What would help a newcomer understand the effects of replacement?',
      answer: 1,
      task: 'Draw a small network of pages. Give each link a verb such as “uses”, “describes” or “replaces”. Show where you would place the old settings after installing a new sensor. Explain how a student could check whether the change affected an earlier experiment.',
      example:
        'I would link both projects to the sensor they use and give the manual a list of those projects. The second project links to a fault report that describes the old sensor. The new manual says it replaces the previous version and links to a dated copy of the old settings. A student could compare the date of an experiment with the date of replacement and follow the report for the relevant version. The link text would tell the reader why the old procedure remains available.',
    },
  },
  'connect-web': {
    title: 'Edition, copy and address',
    sections: [
      {
        title: 'A book that survives in parts',
        paragraphs: [
          'The surviving metal-type volume of Jikji in Paris and a woodblock version in Korea give a reader two ways to approach the text. If a passage survives in both, a comparison can reveal differences in wording or layout. A passage preserved only in the woodblock edition may help us understand the work as a whole.',
          'A reader who wants to inspect the impression made by metal type needs the actual metal-type edition or an adequate image of it. The woodblock page can supply words while giving evidence of a different process. A complete text and a complete record of a particular printing are different goals.',
          'The Gutenberg Bible in Texas gives us another example. Its printed pages and hand decoration can be studied together. A transcription preserves the words. A photograph can preserve the layout and colours. The physical object can reveal what the binding and the paper are like.',
        ],
        sources: [
          ['printing', 1],
          ['printing', 3],
        ],
      },
      {
        title: 'An address that can outlive a page',
        paragraphs: [
          'The first website at CERN explained the project that made it possible. A reader could follow a link to instructions or to another site. A saved copy of its opening page could preserve an important part of that history. It might also contain links that depended on documents kept elsewhere.',
          'Imagine a librarian preserving a page with a diagram. If the image came from a separate address, saving the text alone could leave the diagram behind. If the reader needs to see the page as it appeared at a particular time, a later image at the same address could be misleading.',
          'The first browser ran on a particular kind of computer. Nicola Pellow wrote a simpler browser during a student placement at CERN. It could run on many systems. A historian who preserves the page alone might miss how much work went into giving a reader with a different machine access to the same information.',
          'A collection can preserve the page, the resources it used and a record of the date on which each was collected. A researcher can then ask which parts came from the original presentation and which were supplied by an editor preparing a later copy.',
        ],
        sources: [
          ['web', 1],
          ['web', 2],
        ],
      },
    ],
    exercise: {
      title: 'Recover a missing diagram',
      rows: [
        [
          'Book',
          'A catalogue gives a transcription of a passage and a photograph of one decorated page.',
        ],
        ['Web copy', 'A saved page contains an image address. The image itself is absent.'],
        ['Later file', 'An image with the same address was collected five years later.'],
      ],
      choices: [
        [
          'Record the missing image and label the later file with its own date.',
          'The later image may help with comparison. The unchanged address cannot establish identical content.',
        ],
        ['Insert the later image without a note.', 'That conceals the gap between the two collections.'],
        [
          'Treat the transcription as a complete record of the decorated page.',
          'The words alone give little evidence of layout or colour.',
        ],
      ],
      question: 'Which decision preserves the evidence?',
      answer: 0,
      task: 'List the items you would preserve for a historian of the printed page and for a historian of the website. Give one way to test whether the later image matches an earlier version. Explain why the date of collection belongs beside the address.',
      example:
        'I would preserve the transcription, the photograph, the edition and a description of the physical volume. For the website I would preserve the page, images, linked resources where available and the date of each saved copy. A dated screenshot or an earlier archived image could help check whether the diagram changed. The same address can deliver different material over time. The date tells a reader which encounter with the page my collection records.',
    },
  },
  'field-apollo': {
    title: 'The second alarm changes the work',
    sections: [
      {
        title: 'A display the crew could give up',
        paragraphs: [
          'Twenty-one seconds after Houston cleared the first alarm, Buzz Aldrin reported another. This time he offered a clue. The alarm seemed to occur when the crew had a particular display on the computer. He gave the display’s code, 16/68. The reply from Houston came in two parts. Charlie Duke acknowledged the report, paused and then offered to watch a quantity the crew had been checking.',
          'The Lunar Surface Journal explains what 16/68 showed. It gave the remaining distance to the landing site, the time left in the braking phase and the spacecraft’s velocity. The crew had good reasons to want all three. The same display also asked the computer to do more work at a moment when very little spare time was available.',
          'Delta-H was a difference between altitude estimates. A large difference could give the crew reason to question the computer’s picture of the descent. At 102:39:21 Armstrong asked whether the difference was getting smaller. Aldrin answered that it was. Within ten seconds Duke confirmed that the reading looked good in Houston too.',
        ],
        sources: [['apollo', 1]],
      },
      {
        title: 'Deciding which work could wait',
        paragraphs: [
          'A useful test of the alarm is to follow the work that had to happen next. Earlier in the exchange Houston had reminded the crew when to reduce thrust. At 102:39:35 Armstrong reported the reduction on time. Aldrin soon reported close agreement between the primary guidance system and the separate system available for an abort.',
          'In Fred Martin’s account, the software gave the most urgent jobs priority. His example of a display refresh helps explain the principle. A delayed update might be tolerable while a calculation needed to control the spacecraft could have an immediate deadline. The consequences depend on what the crew needs to see at that moment.',
          'Suppose a display is the only way a person can see a dangerous condition. Delaying its update may be costly even if every calculation finishes on time. The exchange about Delta-H shows why an engineer studying a system under pressure would also ask which information people can get from elsewhere.',
        ],
        sources: [
          ['apollo', 1],
          ['apollo', 2],
        ],
      },
    ],
    exercise: {
      title: 'Follow the crew’s checks',
      rows: [
        ['102:39:14', 'Aldrin reports the alarm again and identifies the display in use.'],
        ['102:39:20', 'Duke offers to monitor Delta-H in Houston.'],
        ['102:39:35', 'Armstrong reports the planned reduction in thrust on time.'],
        ['102:39:48', 'Aldrin reports that the two guidance systems give similar readings.'],
      ],
      choices: [
        [
          'The display was the sole cause of the overload.',
          'Aldrin identified a possible trigger. The computer already had other demands on its time.',
        ],
        [
          'The crew could stop checking the descent after the first clearance.',
          'The next minute contains several checks by the crew and Houston.',
        ],
        [
          'The crew continued to check the descent as important operations took place.',
          'The thrust report and the comparison of guidance systems give two distinct observations about the work under way.',
        ],
      ],
      question: 'Which conclusion does this sequence support?',
      answer: 2,
      task: 'Draw a timeline from the second alarm to the comparison of the guidance systems. Mark the change in who was watching Delta-H. Write a short briefing for a new controller explaining which evidence supports continuing and what would make you reopen the decision. Give the time of each observation you use.',
      example:
        'Six seconds after Aldrin reported the alarm again, Duke offered to track the altitude difference from Houston. At 102:39:35 Armstrong reported a timely reduction in thrust. Thirteen seconds later Aldrin reported close agreement between the guidance systems. I would continue to watch for growing disagreement or a missed manoeuvre. The reports tell us about two checks and a planned event. They leave open how much spare computing time remained and which other jobs the computer might have delayed.',
    },
  },
  'connect-apollo': {
    title: 'Two records of one alarm',
    sections: [
      {
        title: 'The time of a report',
        paragraphs: [
          'The Apollo 11 Lunar Surface Journal puts Armstrong’s first report of a program alarm at 102:38:26. The journal also gives a different time in a note. Table 5-I of the mission report lists the 1202 alarm at 102:39:02. A historian making a timeline has to decide what to do with those thirty-six seconds.',
          'Read the entries on either side of the note. Armstrong gave the code at 102:38:30 and Duke relayed the decision to continue at 102:38:53. If we simply put the first alarm at the time in the table and use the transcript for the reply, we get a decision nine seconds before the event that prompted it.',
          'The contradiction gives us a reason to investigate the records. How did the editors time the conversation? What event did the compiler of the table choose to mark? A time assigned to a spoken report and a time assigned to a machine event could differ. We would need more evidence to explain this particular discrepancy.',
        ],
        sources: [['apollo', 1]],
      },
      {
        title: 'The moment to set a watch',
        paragraphs: [
          'At Greenwich a sailor could begin watching the time ball before the hour. The ball rose in stages and fell at one o’clock. Someone who set a watch by the first movement would have chosen a different event from the person who used the drop. Both might later give an honest account of what they saw.',
          'From 1852 the Shepherd clock at the Observatory could send a signal to a clock at the gate. A visitor had a way to check a watch without waiting for the daily drop. A later comparison could show that the watch differed from the gate clock. The visitor would still need a record of the earlier setting to find out why.',
          'A dated observation of both signals against the same watch would help a historian. The equivalent for the landing might be an event recorded in both a voice recording and the spacecraft’s measurements. One point can help align two clocks. Several points can reveal whether the difference changes over time.',
        ],
        sources: [['railway-time', 3]],
      },
    ],
    exercise: {
      title: 'Caption a disputed time',
      rows: [
        ['Voice transcript', 'Armstrong reports a program alarm at 102:38:26.'],
        ['Mission report', 'The journal cites table 5-I for a time of 102:39:02.'],
        ['Voice transcript', 'Duke relays the decision to continue at 102:38:53.'],
      ],
      choices: [
        [
          'The transcript places the reply 27 seconds after the first report. The mission table gives a different time for the alarm.',
          'The interval uses one record throughout and the caption preserves the discrepancy.',
        ],
        [
          'The decision preceded the alarm by nine seconds.',
          'This interpretation assumes that the two records time the same event on the same basis.',
        ],
        [
          'The spacecraft’s clock was exactly 36 seconds fast.',
          'A difference between two entries cannot establish the direction or cause of a clock error.',
        ],
      ],
      question: 'Which caption can you defend with these entries?',
      answer: 0,
      task: 'Make a two-column display for visitors. Put the transcript in one column and the table entry in the other. Add the code report at 102:38:30. Calculate the two intervals from the transcript and explain how a second shared event would help test a proposed correction.',
      example:
        'The recorded reply came 27 seconds after Armstrong reported the alarm and 23 seconds after he gave the code. I would print 102:39:02 beside the first row and identify it as the time in the mission table. A second event visible in the recording and the table might show another difference of 36 seconds. That would support a common offset if the entries refer to comparable events. If the new difference were much smaller, I would check the individual entries before shifting an entire timeline.',
    },
  },
  'field-evaluation': {
    title: 'Who gets into the test?',
    sections: [
      {
        title: 'Choosing a collection of portraits',
        paragraphs: [
          'An evaluator needs photographs to test a system that assigns labels to faces. One way to build a collection is to search a large archive for photographs containing faces. The search itself may use software. What happens to the person whose face the search software misses?',
          'Joy Buolamwini and Timnit Gebru raised this problem in their 2018 study. A face detector can influence the composition of a collection before any of the products under review see it. An evaluation that begins with the surviving pictures can give a precise account of those pictures and leave the original selection unexplained.',
          'The researchers took a different route. They looked at national parliaments with relatively high representation of women and used official photographs. The choice gave them a way to include people from several groups in sufficient numbers for comparisons. They also selected countries in two regions to obtain a wider range of skin types.',
        ],
        sources: [['evaluation', 1]],
      },
      {
        title: 'Reading the country rows',
        paragraphs: [
          'Table 2 gives the number of people in each country’s contribution. The South African portraits account for 437 people. The Icelandic portraits account for 63. If a reader gives every photograph equal weight, the South African collection contributes nearly seven times as much to the score as the Icelandic collection.',
          'Look across the same rows. The researchers assigned people in the South African sample to all four of the groups used for the comparison. In the Icelandic sample everyone fell into the lighter skin category. A finding about the people pictured in a particular collection tells us little about the distribution among all residents of a country.',
          'A later audit reused the benchmark to examine changes in products. Keeping the pictures constant allowed the researchers to see how the results on those portraits changed. A second set of photographs taken under different conditions would answer another question. How far would the finding travel beyond the official portrait?',
          'Compare the three collections in table 3. The researchers counted 102 people in the darker skin category among 500 subjects in IJB-A. In the parliamentary collection the count was 589 among 1,270. The new collection gave the team more people to study in that category and a greater share of the sample.',
        ],
        sources: [
          ['evaluation', 1],
          ['evaluation', 2],
        ],
      },
    ],
    exercise: {
      title: 'Audit the selection rule',
      rows: [
        ['South Africa', '437 people in the benchmark, with all four groups represented.'],
        ['Iceland', '63 people in the benchmark, all in the lighter skin category.'],
        ['Rwanda', '75 people in the benchmark, all in the darker skin category.'],
      ],
      choices: [
        [
          'The sample gives each country the same influence on a score per photograph.',
          'Each person has the same weight under that rule. The number of people differs by country.',
        ],
        [
          'South Africa provides a way to compare four groups within one collection.',
          'The other two rows each omit two groups. The South African row contains examples from all four.',
        ],
        [
          'The results will apply to photographs taken in any setting.',
          'Official portraits have relatively consistent lighting and poses. The test leaves other conditions open.',
        ],
      ],
      question: 'What can you conclude from the three rows?',
      answer: 1,
      task: 'Calculate the shares of those three collections in a test limited to their 575 portraits. Then give each collection one third of the weight. Explain whose influence changes. Propose a way to check for missing faces when assembling a new set of pictures, including a rule for handling uncertain cases.',
      example:
        'With equal weight for each portrait the shares are about 76.0%, 11.0% and 13.0% respectively. Giving each country one third raises the influence of the Icelandic and Rwandan collections. I would document how a new collection was assembled and compare the search software’s selections with an independent review of a sample of the original images. I would record cases where the reviewers disagreed separately and report how many images the search missed. That check needs access to pictures the search rejected.',
    },
  },
  'connect-evaluation': {
    title: 'When an outcome is missing',
    sections: [
      {
        title: 'An entry with several possible readings',
        paragraphs: [
          'In the translation of the Shang inscriptions about Lady Hao, the first entry begins with a date. On day 21, Que put forward a favourable prediction about the birth. The king’s reading then referred to a particular kind of day. The later entry reports a birth on day 51 and gives the court’s judgement of it.',
          'A student counting thirty-one days in the translation might add 31 to 21 and expect day 52. Try counting the first day as day one. Day 21 through day 51 inclusive gives thirty-one days. A difference in the rule for counting can produce an apparent discrepancy even when the entries fit together.',
          'Now look at the translation marked 15B. The king considers births on several possible days, including day 59. The excerpt ends with a judgement about what would happen under that condition. A reader can record the condition and the judgement. The excerpt leaves the outcome of that branch open.',
        ],
        sources: [['oracle-bones', 2]],
      },
      {
        title: 'A missing row in a modern evaluation',
        paragraphs: [
          'An evaluator can calculate an error rate only after deciding what belongs in the denominator. In the 2018 study of commercial classification systems a photograph and the label used by the researchers provided a basis for comparison. A picture excluded before the test could never contribute an error to its published score.',
          'Consider an institution that reports how well a program handles images that reach its classifier. A person who cannot get past the first step may have an important experience of that system. A study of access would need to begin with attempts to use the service and record where each attempt ended.',
          'The two inquiries require different evidence. In the inscriptions we can ask which events the court considered worth recording and whose assessments survived. In the audit we can inspect the selection procedure and design another test. In both cases a blank space asks us to investigate how the record came to exist.',
        ],
        sources: [['evaluation', 1]],
      },
    ],
    exercise: {
      title: 'Classify the missing evidence',
      rows: [
        [
          '15A',
          'The translation includes a prediction, a conditional judgement and a report of a birth.',
        ],
        ['15B', 'The excerpt gives conditional judgements about several possible days.'],
        [
          'Practice audit',
          'A service reports 90 correct classifications among 100 completed tests. Another 25 attempts ended before a label appeared.',
        ],
      ],
      choices: [
        [
          'The success rate for all 125 attempts.',
          'The calculation counts only the completed tests. The 25 other attempts need an outcome rule.',
        ],
        [
          'Agreement with the reference labels among the completed tests.',
          'The 90 agreements come from the 100 attempts that produced a result.',
        ],
        [
          'The probability that each missing result would have been correct.',
          'The cases with no label may differ systematically from those that produced one.',
        ],
      ],
      question: 'What does the reported 90% describe?',
      answer: 1,
      task: 'Compute the share of all attempts that produced a correct result. Then imagine the 25 cases were lost records of completed tests. Give the possible range of agreement in that situation. Explain why the second calculation would be a poor way to count predictions about Lady Hao.',
      example:
        'The service produced a correct result on 90 of 125 attempts, or 72%. If 25 completed results were lost, the number of agreements could range from 90 to 115, giving 72% to 92%. The calculation assumes that each lost record belongs to a separate test. In the inscriptions several statements describe possible days for a birth. I would record the conditions and the dated report separately and look for evidence of which statements concern the same event before attempting any count.',
    },
  },
  'field-energy': {
    title: 'Where the cooling water goes',
    sections: [
      {
        title: 'Two places to look for water',
        paragraphs: [
          'A data centre turns much of the electricity it draws into heat. The operator has to move that heat away from the equipment. Some cooling systems use water at the site. Another use of water can be harder to see. It takes place at the power stations that supply the electricity.',
          'An engineer comparing two buildings might begin with their water meters. Suppose one building uses less water for cooling and draws more electricity to run its equipment. The meters alone tell us which building used less water locally. To compare the two systems we also need to know what happened where the electricity came from.',
          'The 2024 Lawrence Berkeley National Laboratory study distinguishes water consumed at the data centre from water consumed in generating its electricity. This distinction matters to a community concerned about a particular water supply. A reduction at one site can leave the demand on another watershed unchanged or even increase it.',
        ],
        sources: [
          ['energy', 1],
          ['energy', 2],
        ],
      },
      {
        title: 'Following a kilowatt-hour',
        paragraphs: [
          'Look at the maps in figure 5.10 of the US report. One shows how water consumption associated with electricity varies by county. The authors used information about power stations and exchanges of electricity between regions. A power station outside the county can help supply a building inside it.',
          'For 2023 the researchers estimated an average of 4.52 litres of indirect water consumption per kilowatt-hour for US data centres. Multiply that by the estimated 176 billion kilowatt-hours. The result is close to 800 billion litres. This gives a way to check the scale of the published estimate.',
          'The authors lacked information about the electricity supply of individual facilities. They used the regional mix of electricity sources. A building with its own generator could have a different supply. A local study would need a record of how much electricity the generator actually delivered and when it operated.',
          'Find the comparison with electricity use across the United States as a whole. The authors give 4.35 litres per kilowatt-hour for that wider group. The difference from the estimate for data centres is a clue to the importance of location. The two sets of users draw different proportions of their power from different regions.',
        ],
        sources: [['energy', 2]],
      },
    ],
    exercise: {
      title: 'Compare two fictional cooling systems',
      rows: [
        ['Site A', 'A day’s work uses 100 kWh of electricity and 30 litres of water on site.'],
        ['Site B', 'The same work uses 120 kWh and 10 litres of water on site.'],
        ['Shared supply', 'Assume the electricity supply consumes 2 litres of water per kWh.'],
      ],
      choices: [
        [
          'Site B uses 20 litres less.',
          'This is the difference between the two site readings. Include the extra electricity at B.',
        ],
        [
          'Both use the same amount because the work is identical.',
          'Identical work can require different inputs.',
        ],
        ['Site A uses 20 litres less.', 'A uses 230 litres across the two stages. B uses 250.'],
      ],
      question: 'Which site consumes less water across both stages?',
      answer: 2,
      task: 'Find the water consumption per kilowatt-hour at which the two options would tie. Then calculate both totals at half that rate. Write a short recommendation to a local water authority that distinguishes the water it can observe at the site from water used elsewhere.',
      example:
        'B saves 20 litres on site and requires 20 extra kilowatt-hours. At one litre per kilowatt-hour both systems consume 130 litres. At half a litre per kilowatt-hour A consumes 80 litres and B consumes 70. I would report the site readings separately and ask which power stations supply the electricity. The authority can see a local saving at B. The wider comparison depends on the supply, and the two amounts may come from watersheds under different pressures.',
    },
  },
  'connect-energy': {
    title: 'What comes back on the ship?',
    sections: [
      {
        title: 'A merchant’s two accounts',
        paragraphs: [
          'A bill of lading records goods handed over for shipment. The Science and Industry Museum shows a receipt for textiles shipped by Langworthy Brothers from Liverpool to Rio de Janeiro in 1831. A visitor could follow that document from Manchester’s textile trade to a port in Brazil and stop there.',
          'The firm’s letters open another route. Merchants in Liverpool helped Langworthy reach agents in Brazilian ports. Buyers examined colours, patterns and the quality of the cloth. A consignment could fail to find a buyer at the expected price. A history of the mill’s output alone would miss the work of the people trying to sell it.',
          'Goods also travelled in the other direction. Langworthy often imported cotton grown by enslaved people on Brazilian plantations through Liverpool brokers. The receipt for finished cloth identifies one shipment. The broader business correspondence helps establish a pattern of trade. The evidence for the pattern leaves open the origin of the fibre in that particular cargo.',
        ],
        sources: [
          ['cotton', 1],
          ['cotton', 5],
        ],
      },
      {
        title: 'Reading a bill for a digital service',
        paragraphs: [
          'A customer who pays for computing time receives an account of the service. The bill may show how long a machine was available and what the customer paid. A researcher studying electricity generation would need other records. Even the operator’s electricity bill may leave the origins of the power unclear.',
          'The US data centre report uses regional information about electricity supplies to estimate water consumption at power stations. An estimate for a region can guide an investigation of a particular service. A direct measurement for that service would require further evidence about its equipment, workload and supply.',
          'The documents have different purposes. A shipping receipt can help establish a movement of goods in a trade that depended on coerced labour. A study of electricity can help trace an environmental cost. In each case the next question concerns the people and places that disappear when the account starts at the factory or the data centre.',
        ],
        sources: [['energy', 2]],
      },
    ],
    exercise: {
      title: 'Trace a claim back to its source',
      rows: [
        ['1831 receipt', 'Langworthy Brothers shipped textiles from Liverpool to Rio de Janeiro.'],
        [
          'Business correspondence',
          'The firm often imported cotton produced by enslaved people in Brazil.',
        ],
        [
          'US report',
          'The authors estimate indirect water consumption using regional electricity supplies.',
        ],
      ],
      choices: [
        [
          'The firm traded in cotton produced through slavery. The origin of the fibre in the 1831 shipment needs further evidence.',
          'The letters establish a trading relationship. A record linking particular purchases and production runs could narrow the claim.',
        ],
        [
          'The 1831 receipt identifies the plantation that supplied the cloth.',
          'The receipt establishes the direction of shipment and the goods carried.',
        ],
        [
          'The national water estimate specifies the consumption of one customer.',
          'A national estimate needs an allocation rule and local information before it can be applied to an individual service.',
        ],
      ],
      question: 'Which claim fits the scope of the evidence?',
      answer: 0,
      task: 'Draw one route for cloth and a return route for raw cotton. Mark which evidence supports each arrow. Write two captions for the receipt, one explaining the shipment and one explaining the wider trade. Then identify a document that would help you follow the electricity behind a particular service.',
      example:
        'The 1831 receipt records an outward shipment of textiles from Liverpool to Rio. The firm’s correspondence also describes imports of cotton from Brazil through Liverpool brokers. Enslaved people grew that cotton. I would label the return route as a pattern of trade and leave the connection to the 1831 cargo open. For a digital service I would look for a dated record of the facility’s electricity use and the source of that power, then ask how much of the facility’s work the customer used.',
    },
  },
  'build-digital': {
    title: 'A bookmark with a history',
    sections: [
      {
        title: 'A question behind an ordinary click',
        paragraphs: [
          'Begin with a student who follows a bookmark to a diagram. The browser opens the page and leaves a blank space where the drawing should be. The student can still read the caption. Who could tell us why the page and the drawing have different fates?',
          'In 1989 Tim Berners-Lee asked how people at CERN could find out which documents referred to a particular document. A person who replaces the drawing faces a version of that question. A link written elsewhere may keep pointing at the old address. The owner of the drawing may have no record of the people who rely on it.',
          'The earliest site at CERN gave its readers information about other servers. A reader could follow a link to a document that another institution had to maintain. This made it possible to connect independent collections. It also gave a librarian a reason to record the date and destination of every important link.',
        ],
        sources: [
          ['web', 1],
          ['web', 2],
        ],
      },
      {
        title: 'From the address to the file',
        paragraphs: [
          'Use three dated decisions to begin a history of your bookmark. In 1981 Jon Postel set out a plan for moving hosts to a common set of network protocols. In 1990 a working browser and server at CERN demonstrated a way of retrieving linked documents. In 1993 CERN placed the Web software in the public domain.',
          'Each decision changes what another person could do. An institution could connect a machine, publish a document and use software that others could also obtain. Each step required people to make the arrangements work. Somebody still had to choose an address for the drawing, store it and keep a route to it available.',
          'For a small experiment, use a page with a relative address for its picture. The address begins from the folder holding the page. Move just the page into a different folder. The browser now looks for the picture in a different place, even though the text of the link is identical.',
          'The early site offered instructions for setting up a server. Try following that invitation from a reader’s perspective. The document could explain how to publish a page. Access to a machine that could respond to other people’s requests was a separate condition for joining the project as a publisher.',
        ],
        sources: [
          ['internet', 2],
          ['web', 2],
          ['web', 3],
        ],
      },
    ],
    exercise: {
      title: 'Trace two requests',
      rows: [
        [
          'First copy',
          'The page is at /lessons/map.html and the image address in it is maps/river.png.',
        ],
        [
          'Second copy',
          'A maintainer moves the page to /archive/map.html and leaves the image address untouched.',
        ],
        ['File list', 'The only image is /lessons/maps/river.png. Neither folder redirects requests.'],
      ],
      choices: [
        [
          '/lessons/maps/river.png',
          'This was the destination for the original page. Moving the page changes the starting folder.',
        ],
        [
          '/archive/maps/river.png',
          'The browser joins the new folder to the relative address. The requested file is missing there.',
        ],
        [
          '/maps/river.png',
          'An address beginning with a slash would start from the site root. This one starts from the page’s folder.',
        ],
      ],
      question: 'Where does the second copy ask for the image?',
      answer: 1,
      task: 'Draw both requests and mark where the second fails. Test your prediction with the browser’s address handling or with a small local copy of the example. Give two repairs and explain which would preserve an existing bookmark to the page. Record what you observed separately from what you predicted.',
      example:
        'I would first predict a request to /archive/maps/river.png. To check it I could open a local HTML page containing the image link and inspect the image address the browser resolved. One repair changes the link to ../lessons/maps/river.png. Another copies the drawing into the archive. Both can restore the picture for the new page. I would also leave a route from /lessons/map.html to the new page so a student with the older bookmark can find it. The address check alone cannot establish whether a server actually delivered the drawing.',
    },
  },
  'revise-digital': {
    title: 'Preserve an encounter with a page',
    sections: [
      {
        title: 'A return to the first website',
        paragraphs: [
          'The first website at CERN taught visitors how to use the Web. It included information for people who wanted to set up a server of their own. Its address survives in accounts of the project. A visitor who follows that address today has another question to ask. Which version of the page is on the screen?',
          'In 2013 CERN started a project to restore the first site. Its history of the Web identifies a picture of the page as a recreation. That small detail matters to a historian. The picture can illustrate how the site worked and also document a later decision about how to preserve the early Web.',
          'A new reader might be able to follow a link that an earlier visitor could never reach. The reverse can happen too. To reconstruct an encounter, record the page, the files it used, the software that displayed them and the date of the visit. State where you relied on a later copy.',
        ],
        sources: [
          ['web', 2],
          ['web', 3],
        ],
      },
      {
        title: 'A second reader tests your account',
        paragraphs: [
          'Berners-Lee’s proposal described a laboratory where people and projects changed. A record of the connections among them could help a newcomer make sense of the work. Your project faces a similar test. Could another student follow your evidence after you have moved on?',
          'Ask a reader to open the same bookmark and record what appears. Compare that result with a copy saved on a different date. If the accounts differ, check the addresses of the resources before deciding what changed. Two pages with the same title can point to two different pictures.',
          'Try this with the Web lesson in Epoch. Open it in the interactive course and find the same passage in the reader. Save a dated copy of the reader and open it locally. Check the passage and its source links. Record which parts of the original experience the saved copy can reproduce and what you would need to preserve separately.',
        ],
        sources: [
          ['web', 1],
          ['web', 3],
        ],
      },
    ],
    exercise: {
      title: 'Answer a reader’s objection',
      rows: [
        [
          'First visit',
          'In a practice archive a caption and drawing appear together. A dated copy includes both.',
        ],
        [
          'Second visit',
          'A student opens a bookmark and sees the caption alone. The page now points to a different address for the drawing.',
        ],
        [
          'Third visit',
          'Another student opens the saved copy and sees the drawing without a network connection.',
        ],
      ],
      choices: [
        ['The drawing has been lost everywhere.', 'A copy survives and a reader can open it locally.'],
        [
          'Every student who follows the bookmark will see the drawing.',
          'The saved copy answers a question about one version. The second visit had a different result.',
        ],
        [
          'The dated copy preserves the drawing. The later page points elsewhere and one reader saw only the caption.',
          'This distinguishes observations about each copy from a claim about what happened to the original file.',
        ],
      ],
      question: 'Which statement belongs in the revised account?',
      answer: 2,
      task: 'Revisit your first project about a material trace. Write a final exhibit label for a future historian of your service. Include one dated observation, a plausible objection and the exact claim you changed. Attach a list of files and a way for another reader to repeat your test.',
      example:
        'In my first project a matching flake helped identify a particular action. Here the connection between a page and its image helps identify one version of a service. The dated copy preserves the drawing. A later reader saw only the caption at the bookmark, but another could still open the saved image. I replaced “the drawing vanished” with “the later page did not display the drawing during this visit.” I would keep the original page, the image, the later page and a dated list of their addresses. A reader could open each copy and compare the two links.',
    },
  },
}
