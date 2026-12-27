import type { Study } from './types.ts'

export const studies: Study[] = [
  {
    id: 'programming',
    title: 'Before software had a name',
    date: '1940s',
    year: 1946,
    place: 'Philadelphia',
    coords: [-75.19, 39.95],
    topic: 'Computing',
    lead: 'A machine fills a room. A photograph shows cables, switches and women at work. Which part of this picture is the program?',
    story: [
      'During the Second World War, people employed as computers performed long calculations. The US Army funded ENIAC at the University of Pennsylvania. Before the machine’s public unveiling in 1946, a team of six women programmers had to devise ways to turn procedures into settings for switches and cables.',
      'In an oral history, programmer Jean Jennings Bartik recalls trying to fit a trajectory calculation into the equipment available. A photograph might show a plug changing sockets. It cannot show the decisions about how to divide up the work or the reasoning needed to find a fault.',
      'On 21 June 1948 the small experimental computer known as the Manchester Baby ran a program of 17 instructions from electronic memory. Compare the early ENIAC setup with that particular demonstration. Asking which computer came first is unhelpful until you specify which capability you mean and when each machine had it.',
      'A table for a gun crew had to take account of conditions such as air density and wind. Finding one value could mean looking up another in a table and combining it with the result of an earlier step. Jean Bartik recalled doing this work by hand with a Monroe calculator. A machine called a differential analyser could also carry out parts of the calculation using wheels and discs.',
      'The people who joined the ENIAC team brought different kinds of experience. Kathleen Antonelli had studied mathematics and encouraged Frances Spence to apply for work at Penn. Betty Holberton had studied journalism. Marlyn Meltzer had used an adding machine for weather calculations. Ruth Teitelbaum had worked on ballistics. Bartik arrived as construction was nearing completion. A history told through the names on the machine’s design would miss the work of assembling this team.',
      'The work was classified. At first the programmers studied diagrams without access to the machine itself. Following a signal through the drawings helped them learn what each part could do. Bartik later explained how that knowledge allowed the team to narrow down the location of faults. Watching someone replace a cable would tell us little about the reasoning that led to the choice of that particular cable.',
      'A trajectory calculation required repeated work. Bartik recalled the team worrying that the available equipment was insufficient. She credited Kay Antonelli with recognising that a unit called the master programmer could direct the machine to repeat a sequence. Instead of assigning separate equipment to every step along the path, the team could arrange to use the same equipment again with new values.',
      'On the Manchester Baby, a memory tube held the instructions for the trial. The program had seventeen instructions and ran for fifty-two minutes. A count of instructions in memory tells us the size of the plan. The running time also depends on how often the machine executes each instruction. The original machine did not survive. A replica built in 1998 lets people test a reconstruction of the design.',
    ],
    headings: {
      '4': 'The people who computed',
      '6': 'How to reuse the equipment',
      '8': 'What was stored in Manchester?',
    },
    workshop: {
      title: 'Fit a repeated calculation onto a machine',
      setup:
        'A teaching model has room for four instructions. A value starts at 3. Each round doubles the value and adds one. The result becomes the input to the next round. The team must carry out three rounds.',
      task: 'Write a four-step plan with an operation that repeats earlier steps. Trace the values at the end of each round. What would make a fourth round happen by mistake?',
      hint: 'Reserve one step to set a counter and one to decrease it and decide whether to repeat.',
      solution:
        'Set the counter to three. Double the value. Add one. Decrease the counter and return to the doubling step if the counter is still positive. The successive results are 7, 15 and 31. Testing for a non-negative counter would cause an extra round and produce 63. This is a teaching model. It illustrates the reason for reusing equipment without claiming to reproduce the ENIAC wiring.',
    },
    returnVisit: {
      title: 'Recover the version that ran',
      notes: [
        {
          source: 3,
          text: 'A program held in memory can be changed between runs. A photograph of the Manchester machine could look the same before and after a change. Even a list of the seventeen instructions would leave the starting values and the behaviour of the memory tube to be established.',
        },
        {
          source: 2,
          text: 'The Science Museum Group describes chains of cards tied together for a model ribbon loom. A card could be replaced, and a whole chain could be stored. To reproduce a pattern from the box, a weaver would need to know the starting card, the direction of travel and the relationship between each hole and the threads.',
        },
      ],
      task: 'Record three changes to an instruction after an initial run. Use the repeated calculation or a pattern of your own. Give another student enough information to reproduce the first and last results and identify which change caused the difference.',
      example:
        'I would keep the four-step plan and the original input of three. My first change uses four rounds, giving 63. The next adds two instead of one, giving 78. The last restores three rounds, giving 38. I would save each version with its input, expected output and trace. For cards I would keep an ordered sketch of the original holes and mark the starting edge. A list of changed cards alone could lose the original pattern.',
    },
    lens: 'Changing a task can involve physically reconnecting components or loading a different instruction sequence. Compare the effort required to prepare, test and repeat the operation, alongside the time required to execute it.',
    prompt:
      'A job takes six hours to configure and one minute to run. A second takes ten minutes to configure and three to run. Which finishes first for one run? For 200 identical runs?',
    sample:
      'The second takes 13 minutes for one run against 361. At 200 the first needs 560 minutes and the second 610, assuming configuration is reusable. New tasks would change that comparison.',
    question:
      'What distinguishes a stored program from setting up an early computer with cables and switches?',
    options: [
      'The machine can fetch instructions from memory',
      'The machine uses electricity to perform arithmetic',
      'An operator prepares the sequence before the run',
    ],
    answer: 0,
    hints: {
      '1': 'Both a wired configuration and a stored program can run electronically. Where does each get its next operation?',
      '2': 'Planning is needed in both approaches. Which feature changes how instructions reach the processor?',
    },
    reason:
      'Instruction storage changes how a task is represented and loaded. Programming and testing remain human work.',
    sources: [
      {
        name: 'University of Pennsylvania Almanac · ENIAC at 75 (2021)',
        url: 'https://almanac.upenn.edu/volume-67-number-33',
        kind: 'Overview',
        supports: [1, 4, 5, 6],
        note: 'Find the ENIAC anniversary account and the description of debugging before the unveiling. Which people appear in the retrospective account?',
      },
      {
        name: 'Jean Bartik · Oral history, Computer History Museum, 102658322 (2008, PDF)',
        url: 'https://archive.computerhistory.org/resources/access/text/2013/05/102658322-05-01-acc.pdf#page=22',
        kind: 'Testimony',
        supports: [2, 4, 6, 7],
        note: 'Read PDF pp. 22–23, particularly the exchange about plugs, switches and the trajectory. What does Bartik remember figuring out that would disappear from an equipment list?',
      },
      {
        name: 'Computer History Museum · The stored program',
        url: 'https://www.computerhistory.org/revolution/birth-of-the-computer/4/87',
        kind: 'Overview',
        supports: [3, 8],
        note: 'Find “The Manchester Baby Breaks New Ground”. Separate the time and date of that particular run from a general claim about how quickly such machines worked.',
      },
    ],
  },
  {
    id: 'bandung',
    title: 'A world beyond two blocs',
    date: '1955',
    year: 1955,
    place: 'Bandung',
    coords: [107.61, -6.91],
    topic: 'Cold War',
    lead: 'Draw the Cold War with two colours. Where do you put an independent government seeking equipment from both sides while opposing colonial rule?',
    story: [
      'In April 1955 representatives of twenty-nine Asian and African governments met in Bandung, Indonesia. Many had recently gained independence. They discussed colonialism, racial discrimination, sovereignty and cooperation. Governments with different political systems could back a common proposal while disagreeing about military alliances.',
      'Look at section A.2 of the final communiqué. Delegates proposed sharing expertise, admitting trainees and providing demonstration equipment. Imagine a public electricity project. A shipment of generators and the training to repair them create different relationships between governments. An agreement to exchange skills leaves the number of engineers actually trained unknown.',
      'Bandung helped shape later non-aligned politics. It was distinct from the first summit of the Non-Aligned Movement, held in Belgrade in 1961. Separating the meetings makes room for a history of how their participants and commitments changed.',
      'The prime ministers of Burma, Ceylon, India, Indonesia and Pakistan invited the delegates to Bandung. The meeting ran from 18 to 24 April 1955. The names in the communiqué belong to that moment. Ceylon is now Sri Lanka. Some of the territories represented in the discussion of colonialism still had no independent government to send to the conference. A declaration of support from other countries could matter greatly to people seeking independence.',
      'The delegates drew on principles of coexistence developed in talks between India and China the previous year. They supported self-determination and opposed racial discrimination. The US Office of the Historian describes the meeting in terms of the Cold War and the search for alternatives to dependence on Europe and North America. The communiqué offers a way to see how the delegates themselves proposed to act on that ambition.',
      'In the economic section, the participants acknowledged the value of assistance from outside the region. They also agreed to help one another where practicable. Alongside experts and demonstration equipment, they proposed training and research institutes. A visiting specialist might help repair one machine. A local institute could train people to diagnose similar problems for years afterwards.',
      'The same document asks countries to consider processing raw materials before export where it made economic sense. Imagine a producer of fibre considering a spinning mill. Selling yarn could bring a different price. The producer would need machines, power, trained workers and buyers. A regional training programme could address one of those needs. A study of shipping costs could help with another.',
      'A government seeking greater independence could still face pressure from several directions. In 1956 Egypt’s president Gamal Abdel Nasser nationalised the Suez Canal. Israel invaded Egypt, followed by Britain and France. The crisis illustrates why control of a route mattered to a government seeking room to act. To understand a later decision about alliances, we would need to follow those events as well as the promises made at Bandung.',
    ],
    headings: {
      '4': 'Who was in the room?',
      '6': 'Who could make and repair equipment?',
      '8': 'After Bandung',
    },
    workshop: {
      title: 'What would count as cooperation?',
      setup:
        'A ministry finds the communiqué, a letter inviting six trainees, a shipping receipt for one demonstration machine and a register showing four arrivals. A later report says six engineers gained the skills to maintain the machine independently. These records are invented.',
      task: 'Identify what each record could establish. What would you seek to check the claim about the six engineers? Include a way to test whether the training lasted beyond the visit.',
      hint: 'Separate a proposal, an invitation, attendance and evidence of independent work.',
      solution:
        'The communiqué describes an intention. The letter documents an invitation. The receipt supports delivery of equipment and the register records four arrivals. Neither establishes that six people completed training. I would seek a course register, assessment records and evidence of repairs made without the visiting expert. A maintenance log showing who diagnosed a later fault would help test whether the local team could use the skills after the visit.',
    },
    returnVisit: {
      title: 'What remains after a purchase?',
      notes: [
        {
          source: 2,
          text: 'In section A.2, the delegates proposed pilot projects, access to specialists and the exchange of technical knowledge. A demonstration could show that a piece of machinery worked. Sustained use might depend on the ability of a local technician to inspect it, obtain a replacement part and make a repair.',
        },
        {
          source: 2,
          text: 'The planar approach to integrated circuits involved forming parts in silicon and putting metal connections above an insulating layer. A factory would need to control several stages of production. Buying a finished circuit would give an engineer little direct experience with those stages.',
        },
      ],
      task: 'A present-day government can buy finished electronics or train a local team to maintain imported production equipment. List two remaining dependencies for each choice. Draft one question for a supplier that would help the government choose.',
      example:
        'With finished units I would ask about replacement stock and the information needed to diagnose faults. With local training I would check access to spare parts and whether technicians could obtain updated instructions when equipment changed. I would ask the supplier to demonstrate a repair after the visiting team left and identify every external resource still needed. Section A.2 gives a reason to ask about knowledge transfer. The electronics purchase is a modern example.',
    },
    lens: 'A single alliance label can hide several kinds of relationship. Map trade, technical assistance and military agreements separately. A country can occupy different positions in each network.',
    prompt:
      'A government buys generators from one country and trains engineers in another. List two dependencies that remain after the equipment arrives and one way to investigate them.',
    sample:
      'Spare parts and long-term maintenance knowledge may come from different suppliers. Compare procurement contracts, training records and repair logs before drawing a conclusion about political independence.',
    question: 'Why does a two-bloc map struggle to represent Bandung?',
    options: [
      'The participants had formed a single military alliance',
      'Participants pursued overlapping aims without identical alliances',
      'The conference had settled their border disputes',
    ],
    answer: 1,
    hints: {
      '0': 'Shared positions on colonialism need not extend to defence commitments. Consider how much variation an alliance map loses.',
      '2': 'Agreeing on a common statement leaves many bilateral questions open. Which concerns brought different governments to the table?',
    },
    reason:
      'Bandung brought diverse governments into discussion. Agreement on an issue did not require identical foreign policies.',
    sources: [
      {
        name: 'Office of the Historian · The Bandung Conference',
        url: 'https://history.state.gov/milestones/1953-1960/bandung-conf',
        kind: 'Overview',
        supports: [1, 4, 5, 8],
        note: 'The US Office of the Historian has retired this series. Use the essay to examine a US diplomatic perspective and compare its emphasis with the delegates’ text.',
      },
      {
        name: 'Asian-African Conference · Final communiqué, 24 April 1955, §A.2',
        url: 'https://worldjpn.net/documents/texts/docs/19550424.D1E.html',
        kind: 'Document',
        supports: [2, 4, 6, 7],
        note: 'Read the participant list, then A.2 on economic cooperation. What was conditional, and which parts of the proposal would leave an administrative record?',
      },
      {
        name: 'OpenStax · World History 2, §14.3 · The Non-Aligned Movement',
        url: 'https://openstax.org/books/world-history-volume-2/pages/14-3-the-non-aligned-movement',
        kind: 'Overview',
        supports: [3, 8],
        note: 'Find Belgrade in the account of non-alignment. Check the date and participants against the Bandung list.',
      },
    ],
  },
  {
    id: 'chips',
    title: 'A circuit on one piece of material',
    date: '1958 – 1960',
    year: 1959,
    place: 'Dallas and California',
    coords: [-122.08, 37.39],
    topic: 'Electronics',
    lead: 'A transistor is tiny. Connecting thousands of separate components can still make a machine large, costly and difficult to assemble.',
    story: [
      'Putting components on one piece of material and connecting them were different problems. In September 1958 Jack Kilby at Texas Instruments demonstrated a circuit made on a slice of germanium. Fine gold wires connected its elements. A working demonstration answered a question about feasibility while leaving a problem of assembly.',
      'At Fairchild, Jean Hoerni’s planar process gave Robert Noyce a route to forming connections across the surface of a silicon chip. Noyce filed his patent application in July 1959. A team at Fairchild produced working monolithic circuits in 1960. A filing date and a working device answer different questions about priority.',
      'Why count working circuits? Yield is the share that passes a test. In 1965 Gordon Moore argued that adding components to a circuit could lower the cost per component until falling yields outweighed the savings. His curves are an argument about manufacturing costs. They include predictions that a historian can test against later production.',
      'In September 1958 Kilby connected elements to make an oscillator, a circuit that produces a repeating signal. The following week he demonstrated an amplifier. A visitor looking at the first device could see wires joining components. To establish what it did, the visitor would need a measurement of the signal and a description of the conditions under which the circuit operated.',
      'Texas Instruments announced the new approach in 1959. In March 1960 it introduced a device called the Type 502, a circuit that could hold one of two states. The price was $450. Only a few dozen units using these wire connections went to customers for evaluation. An announcement, a price and a shipment each give evidence of a different stage in the life of a product.',
      'Robert Noyce saw that a protective layer of oxide on silicon could support a pattern of aluminium lines. A line could pass over the underlying material without making contact everywhere along its length. Openings at chosen points allowed connections to the components. A designer could specify a pattern to be made across a surface and a factory could repeat the process on many devices.',
      'Engineers also had to keep neighbouring devices electrically separate where they needed to be. The Fairchild team investigated different methods and used a technique patented by Kurt Lehovec. This was a separate design problem from making a connection. Imagine finding that two parts of a circuit affect one another when the drawing shows no wire between them. That would give the team a reason to investigate the material below the surface.',
      'In 1965 Gordon Moore drew a curve for the cost of each component as the number of components in a circuit rose. At first the cost fell because many components shared the cost of making the circuit. At greater complexity the proportion of usable devices fell enough to push the cost up. The bottom of the curve marked an attractive choice for a manufacturer at that time.',
      'Moore placed that minimum near fifty components in 1965. He suggested that in five years it might be near a thousand if manufacturers could produce suitable circuits in sufficient quantities. The question he was asking involved economics as well as physical limits. A laboratory might produce a more complex circuit earlier. Its cost and the number of good devices in a production run would still matter.',
    ],
    headings: {
      '4': 'What worked in the laboratory?',
      '6': 'How could a factory make the connections?',
      '8': 'A forecast with conditions',
    },
    workshop: {
      title: 'Find the cheapest working component',
      setup:
        'Three fictional processes each cost 1,200 units for a batch of 100 circuits. The first uses 10 components per circuit with 90 passing circuits. The second uses 30 components with 60 passing. The third uses 60 components with 20 passing. Assume all components in a passing circuit are usable.',
      task: 'Calculate the cost per usable component in each batch. How many of the third batch would have to pass to match the second? Which choice would you make for a design that requires 60 components on one circuit?',
      hint: 'Multiply the number of passing circuits by the number of components on each before dividing the cost.',
      solution:
        'The batches yield 900, 1,800 and 1,200 usable components. The costs per component are about 1.33, 0.67 and 1 unit. The third batch needs 30 passing circuits to match the second. For a design requiring all 60 components together, only the third meets the specification. I would ask about the cost of improving its yield before deciding whether to manufacture it.',
    },
    returnVisit: {
      title: 'A saving that needs a long run',
      notes: [
        {
          source: 3,
          text: 'A manufacturer paying for a batch bears the cost of the devices that fail inspection. Spreading that cost across the useful output can change which process looks economical. If the production volume changes, so can the share of a one-time investment assigned to each working device.',
        },
        {
          source: 1,
          text: 'Watt’s condenser reduced the coal needed for a given task. For a mine owner, the benefit of that saving depended on how often the engine would run. A comparison of fuel costs per shift gives a starting point for estimating how long it might take to recover the expense of a new engine.',
        },
      ],
      task: 'Build a budget in fictional cost units. A circuit line costs 600 to set up and 4 per device. Of 100 devices, 80 pass. A pump upgrade costs 600 and reduces fuel cost from 12 to 8 per shift. Compare two production runs with one and calculate when the pump pays for itself.',
      example:
        'For one run the circuit line costs 1,000 for 80 good devices, or 12.5 each. Two runs cost 1,400 for 160 good devices, or 8.75 each. Both include the failed devices. The pump saves four per shift and recovers 600 after 150 shifts of equal work. I would keep these as separate comparisons because a circuit and a pumping shift are different units of useful output.',
    },
    lens: 'Manufacturing yield is the fraction of fabricated devices that pass a defined test. A smaller layout can fit more devices on a wafer, but the number that work and the cost of testing still matter.',
    prompt:
      'One batch costs 1,200 units for 100 circuits at 60% yield. A second costs 1,500 for 150 at 80%. Compare the fabrication cost per passing circuit.',
    sample:
      'The first yields 60 working circuits at 20 units each. The second yields 120 at 12.5 each. Packaging, labour after the test and the cost of failures in service are outside this calculation.',
    question: 'What does a patent document establish more directly than a production report?',
    options: [
      'The proportion of working chips in a batch',
      'The number of devices shipped in a quarter',
      'A dated claim about a particular design',
    ],
    answer: 2,
    hints: {
      '0': 'A claim may describe how to make a device. What records would measure manufacturing yield?',
      '1': 'Sales and shipments follow production. Which event does the patent itself document?',
    },
    reason:
      'Patents record claims about inventions. Actual output, reliability and conditions of production require additional records.',
    sources: [
      {
        name: 'Computer History Museum · Kilby’s solid circuit (1958)',
        url: 'https://www.computerhistory.org/siliconengine/all-semiconductor-solid-circuit-is-demonstrated/',
        kind: 'Overview',
        supports: [1, 4, 5],
        note: 'Find the description of the fine wires. What did the September experiment demonstrate about the components, and what step still needed a different solution?',
      },
      {
        name: 'Computer History Museum · The monolithic integrated circuit',
        url: 'https://www.computerhistory.org/siliconengine/practical-monolithic-integrated-circuit-concept-patented/',
        kind: 'Overview',
        supports: [2, 6, 7],
        note: 'Compare the July 1959 filing in the text with the working devices in 1960. Read past the timeline heading before dating a patent event.',
      },
      {
        name: 'Gordon E. Moore · Cramming more components onto integrated circuits (1965, PDF)',
        url: 'https://web.stanford.edu/class/cs114/readings/moore.pdf#page=2',
        kind: 'Document',
        supports: [3, 8, 9],
        note: 'Find “Costs and curves” on PDF page 2. Identify the unit on each axis and the point of minimum cost. Which years were still in the future when Moore wrote?',
      },
    ],
  },
  {
    id: 'internet',
    title: 'A network of networks',
    date: '1969 – 1983',
    year: 1983,
    place: 'California',
    coords: [-118.44, 34.07],
    topic: 'Networking',
    lead: 'Two research groups have built networks that use different equipment. How can a message cross both without replacing either network?',
    story: [
      'Early packet networks divided communication into units that could share links with other traffic. ARPANET connected its first sites in 1969. Researchers in several countries developed packet-switching ideas and experiments. A major challenge was connecting independent networks while letting each keep its own internal design.',
      'In 1981 Jon Postel’s transition plan specified a deadline of 1 January 1983 for the change from NCP to TCP/IP. The documents for a network could be published before every host was ready. A timetable gives evidence of intent. Accounts of the transition help us investigate what people actually did.',
      'IP moves addressed packets between networks. TCP offers applications an ordered stream of bytes, using sequence numbers and retransmission to handle loss and reordering. A connection can still fail. In the classroom model we label whole packets 1, 2 and 3. Real TCP numbers positions in a byte stream, so a sender can split the same data into different segments.',
      'In September 1969 the team at UCLA received the first interface message processor, a machine that connected a local computer to ARPANET. The first message between hosts went from UCLA to the Stanford Research Institute the next month. Other sites joined at Santa Barbara and Utah. Connecting a site meant arranging for its own computer to communicate with the equipment at the edge of the network.',
      'At Stanford Research Institute, Elizabeth Feinler led the Network Information Center. Her team maintained a directory of technical documents and tables that connected host names with addresses. A researcher who wanted to use a distant computer needed a way to find it and learn how to communicate with it. A successful connection depended on people keeping this information current.',
      'A radio link could disappear when a vehicle entered a tunnel. A protocol that assumed one highly reliable network would struggle with such interruptions. Bob Kahn and Vint Cerf worked on the problem of joining networks that operated differently. A device at the boundary could forward a packet. The computers at the ends of the exchange could keep track of what had arrived and arrange to send missing data again.',
      'Imagine receiving a segment with six bytes starting at position 100. It covers positions 100 through 105. The next new byte belongs at 106. If the same six arrive again, the receiver can recognise the repeated positions. If a later segment starts at 109, three positions remain unfilled. The numbering describes where data belongs even when a sender changes the size of its segments.',
      'In RFC 801, Postel considered the problem of computers that would change at different times. Some could use both sets of protocols. The plan assigned some of those machines a temporary role as relays for services including mail. It called for the relays to be available before the final switch. An organisation could use a relay while it prepared its own computers for the new arrangements.',
      'The Internet Society’s retrospective describes a common changeover date and the difficulties that a host still using the old arrangement would face. Read the plan and the recollection side by side. A common deadline could give operators a reason to act together. A list of successful connections before and after the change would help us see which services actually continued.',
    ],
    headings: {
      '4': 'What connected the first sites?',
      '6': 'What if a link goes quiet?',
      '8': 'How can a network change its rules?',
    },
    workshop: {
      title: 'Recover a missing stretch of data',
      setup:
        'A receiver expects the first new byte at position 20. It gets four bytes starting at 24, then two starting at 20, then another copy of the four starting at 24. Finally it gets three bytes starting at 22. Assume repeated bytes agree and the receiver keeps later bytes until it can release them in order.',
      task: 'After each arrival, list the positions that can be released. Which byte in the last segment has already arrived?',
      hint: 'Write a row of positions from 20 to 27. Each time, start at the first position you have yet to release.',
      solution:
        'The first arrival fills 24 through 27 and releases nothing. The second releases 20 and 21. The duplicate releases nothing. The final segment covers 22, 23 and 24. Position 24 is a duplicate. With 22 and 23 available, the receiver can release 22 through 27 and now expects 28. The classroom model tracks positions without modelling other details of a connection.',
    },
    returnVisit: {
      title: 'When can you try again?',
      notes: [
        {
          source: 1,
          text: 'One goal of early internetworking was to recover from a lost packet by sending the data again from the source. A working path still had to exist. If the interruption continued, the next attempt could fail too. A retry offers another opportunity to deliver the data.',
        },
        {
          source: 1,
          text: 'A merchant waiting for a voyage across the Indian Ocean faced a different clock. Seasonal winds could make a passage easier in one direction for part of a year. Missing the departure might mean waiting for another vessel or finding a trader willing to carry a consignment along another route.',
        },
      ],
      task: 'Run the packet lab with and without a retry. Then draw two fictional timelines. A packet goes missing at second one. A retry at second five arrives at second seven. A shipment misses a voyage in June and the next suitable departure is in October. State what makes the recovery times different.',
      example:
        'I would mark the missing data, the new attempt and the successful arrival. Without a retry the receiver in this model keeps waiting. For the shipment I would mark June and October as departures and leave arrival open. The network example assumes that a path becomes available within seconds and a second copy can be sent. The merchant needs a ship, a crew and suitable conditions. A later departure alone gives no arrival date.',
    },
    lens: 'A packet can arrive late while a later one has already arrived. Keeping an ordered stream may require waiting. The lab shows that distinction with a simplified receiver and fixed delays.',
    prompt:
      'Send packets numbered 1, 2 and 3 through routes that deliver them in the order 2, 3, 1. What can an ordered receiver release after each arrival?',
    sample:
      'After 2 it waits for 1. After 3 it still waits. Once 1 arrives it can release all three in order. A missing packet would require a recovery mechanism.',
    question: 'Why was a common protocol useful to different networks?',
    options: [
      'It standardised the physical cables inside each network',
      'It specified how to exchange packets across dissimilar systems',
      'It made delays on different routes predictable',
    ],
    answer: 1,
    hints: {
      '0': 'Imagine connecting two networks that already use different media. What do they have to agree on at the boundary?',
      '2': 'Even compatible networks have different distances and congestion. Which rules still let them communicate?',
    },
    reason:
      'Common rules at the boundary allow variation inside networks. The agreement does not remove physical limits.',
    sources: [
      {
        name: 'Internet Society · A brief history of the Internet',
        url: 'https://www.internetsociety.org/internet/history-internet/brief-history-internet/',
        kind: 'Overview',
        supports: [1, 4, 5, 6, 9],
        note: 'Trace the move from one packet network to several independent networks. Identify the authors’ roles before treating their retrospective as a neutral timeline.',
      },
      {
        name: 'Jon Postel · RFC 801, NCP/TCP Transition Plan (1981)',
        url: 'https://www.rfc-editor.org/rfc/rfc801.html',
        kind: 'Document',
        supports: [2, 8, 9],
        note: 'Look for 1 January 1983 and compare it with the earlier milestones. The document was a plan written in 1981.',
      },
      {
        name: 'RFC 793 · Transmission Control Protocol (1981), §1.5',
        url: 'https://www.rfc-editor.org/rfc/rfc793.html',
        kind: 'Document',
        supports: [3, 7],
        note: 'Read §1.5 on data transfer and reliability. An octet is eight bits. Check what a sequence number identifies in this historical specification, since superseded by RFC 9293.',
      },
    ],
  },
  {
    id: 'web',
    title: 'Who could publish a link?',
    date: '1989 – 1993',
    year: 1989,
    place: 'CERN',
    coords: [6.05, 46.23],
    topic: 'The Web',
    lead: 'A researcher leaves a laboratory. Their notes remain on a computer, but nobody knows how one document relates to another.',
    story: [
      'In March 1989 Tim Berners-Lee proposed a way to link information at CERN. A single tree was awkward when the same person, document or project belonged in several places. A web of links could follow these relationships across systems without requiring a central editor to agree on one hierarchy.',
      'In 1990 Berners-Lee and Robert Cailliau developed a further proposal. By the end of that year the first browser and server were running at CERN. Addresses identified resources, hypertext connected documents and a protocol carried requests. The Internet already linked computers on which these programs could run.',
      'On 30 April 1993 CERN put its Web software in the public domain. A later release used an open licence. These were decisions about sharing code. Anyone could write a link while the server at the other end could move, disappear or restrict access.',
      'CERN had thousands of people working on related projects. A researcher might stay for only a couple of years. When that person left, colleagues could lose a way of finding out why a particular tool behaved as it did. A new arrival might need a list of the projects using a piece of software, the names of its maintainers and the record of its last change.',
      'Berners-Lee had built a small system called Enquire in 1980 to keep track of software for an accelerator. His later proposal includes a diagram for a project concerned with communication between programs. One part points to a user manual, another to records of faults. A reader who starts with a fault might need to find the test that revealed it, the program it affected and the person who could fix it.',
      'The first server ran on a NeXT computer in an office at CERN. A handwritten warning asked people to leave the machine on. Think of what would have happened to a reader elsewhere if someone had turned it off for the weekend. The link could still be visible on the reader’s screen. The computer holding the document would be unavailable to answer a request.',
      'The first site explained the project. A visitor could follow links to learn about hypertext or to find instructions for setting up a server. As more servers appeared, the site could point to them too. The original browser also let its user edit pages. These choices made a visitor a potential contributor. Whether the visitor could change a particular page depended on access to the machine that held it.',
      'In March 1991 CERN colleagues could use a package that included a browser, a server and a library for developers. Berners-Lee announced it on internet discussion groups in August. By December Paul Kunz and Louise Addis had helped bring a server online at the Stanford Linear Accelerator Center in California. A laboratory with information to share could now publish it locally and let people elsewhere link to it.',
      'The original browser ran on NeXT computers. A simpler browser could run on many machines. Other developers contributed alternatives. Students in Helsinki worked on Erwise. At the University of Illinois a team released a version of Mosaic in 1993. The choice of a browser affected which people could easily use the information. A collection of accessible documents was worth more to a reader who had a convenient way to navigate it.',
    ],
    headings: {
      '4': 'A laboratory with a memory problem',
      '6': 'A page about the system itself',
      '8': 'How could another laboratory join?',
    },
    workshop: {
      title: 'Change one document without losing its readers',
      setup:
        'A lab has one manual used by two experiments. A tree of folders contains two copies. The first experiment corrects a diagram. The second still points to the old page. A student suggests putting one manual at a shared address and linking to it from both projects.',
      task: 'Draw the two arrangements. What happens if the second experiment still needs the old procedure? Design a simple way to preserve the old version and make the change visible.',
      hint: 'Separate the address for the latest manual from the address for a particular edition.',
      solution:
        'I would keep a dated edition for each procedure. The two projects could point to the same current manual when they use the same method. The second could link directly to the earlier edition while it still needs the old diagram. I would add a change note and a link to the newer version from the earlier one. The drawing should show who maintains those addresses and which links need checking when the manual moves.',
    },
    returnVisit: {
      title: 'What survives a move?',
      notes: [
        {
          source: 3,
          text: 'A visitor opening the first Web page could find out how to create a server. A copy of that page would preserve the words and some links. The machines at the far ends of those links might disappear. Someone trying to follow the original instructions might also need software and equipment from the period.',
        },
        {
          source: 1,
          text: 'The surviving BnF copy of Jikji contains the second volume of the 1377 edition. The complete text in the 1378 woodblock edition provides a way to study the work as a whole. A reader who needs to know how a character looked in the earlier printing still needs evidence for that particular edition.',
        },
      ],
      task: 'Compare this lesson with its entry in the course reader. List what you would save for a later student. Give the same treatment to a printed pamphlet and explain how you would check both for missing material.',
      example:
        'I would save the dated lesson text, its sources, the exercise and the reader with the course version. I would also keep the lab files if I wanted the interaction. I would test the copy away from the network and record which links still require outside access. For a pamphlet I would record the edition, date and printer, then check numbered pages against a second copy. I would mark any replacement from another edition.',
    },
    lens: 'A page may request a document, a style sheet, pictures and audio separately. The Web is one application of network infrastructure. The survival of one layer does not guarantee preservation of the others.',
    prompt:
      'Inspect this lesson. Predict what you could still read if its picture, audio or external source site disappeared. Propose a way to preserve the essential argument.',
    sample:
      'The text and transcript still convey the central argument if media fails. A source title, institution and dated citation can help locate a moved page. A printable copy preserves the lesson without preserving every linked source.',
    question: 'Which sequence fits the history of the Web and the networks it used?',
    options: [
      'The Web proposal preceded packet switching',
      'CERN released the code before its first browser ran',
      'Packet networks came before the Web proposal',
    ],
    answer: 2,
    hints: {
      '0': 'The Web relied on a way to carry messages between computers. Which layer could work without the other?',
      '1': 'Separate the date a working tool existed at CERN from the date others could freely reuse the software.',
    },
    reason:
      'The Web used network connectivity already under development for decades. Hypertext and packet transport solve different problems.',
    sources: [
      {
        name: 'Tim Berners-Lee · Information Management, a Proposal (1989–90, W3C)',
        url: 'https://www.w3.org/History/1989/proposal-msw.html',
        kind: 'Document',
        supports: [1, 4, 5],
        note: 'Look for the discussion of trees and keywords. Which relationship prompted a link? Distinguish the proposal date from the later date printed on the document.',
      },
      {
        name: 'CERN · A short history of the Web',
        url: 'https://home.cern/science/computing/the-birth-of-the-web/short-history-web',
        kind: 'Overview',
        supports: [2, 8, 9],
        note: 'Find the November 1990 proposal and the first browser and server. Separate collaboration on a proposal from implementation.',
      },
      {
        name: 'CERN · The birth of the Web',
        url: 'https://home.cern/science/computing/the-birth-of-the-web',
        kind: 'Overview',
        supports: [3, 6, 7],
        note: 'Find the 30 April decision and the later licence. The release concerned software. It gave no promise that every document on a server would remain available.',
      },
    ],
  },
  {
    id: 'apollo',
    title: 'An alarm during the landing',
    date: '1969',
    year: 1969,
    place: 'Houston',
    coords: [-95.09, 29.56],
    topic: 'Real-time computing',
    lead: 'During the Apollo 11 lunar descent, a program alarm appeared on the guidance computer. The decision to continue required people who understood what the computer was still doing.',
    story: [
      'At mission time 102:38:26, Neil Armstrong reported a program alarm during the Apollo 11 lunar descent. The conversation that followed included the code 1202 and a decision from Houston to continue. More alarms followed, including 1201. Read the exchanges before the editorial commentary. What could the crew have known in those seconds?',
      'Unexpected demands associated with the rendezvous radar contributed to an overload. The Apollo Guidance Computer’s priority system and restart procedures let essential guidance work continue while less urgent work could be abandoned and restarted. This behaviour mattered more than the appearance of a single code.',
      'In 1994 software engineer Fred Martin explained how the team understood those alarms. A retrospective can explain a mechanism that a flight transcript barely mentions. It can also make a decision seem more obvious than it was when the controller had to make it.',
      'Read the minute before the first alarm. At 102:38:04 Buzz Aldrin reported that the landing radar had acquired a signal. The crew were checking the altitude information. At 102:38:26 Neil Armstrong reported a program alarm. Four seconds later he gave the number 1202. At 102:38:42 he asked Houston for help interpreting it. Charlie Duke relayed the decision to proceed at 102:38:53.',
      'Separate three people in that exchange. Armstrong reported what the crew saw. Duke spoke to the crew from Houston. The journal identifies Steve Bales as the guidance specialist who assessed the risk in the control room. The transcript tells us when Duke spoke. The editorial note identifies work behind that reply that a listener on the radio would have had difficulty reconstructing.',
      'A later interview records Aldrin’s uncertainty. A previous simulation had ended in an unnecessary decision to abort after a different alarm. The journal includes that training history in a note. The opportunity to practise a decision on the ground mattered. Whether the people in the spacecraft knew what the controllers had learned was a separate question.',
      'The landing radar supplied information for descent. A separate rendezvous radar served another purpose. Unexpected demands associated with the latter took time from the computer. Software developed under Margaret Hamilton’s direction assigned priorities to jobs. Fred Martin describes work such as refreshing a display as less urgent than essential guidance calculations. Protecting those calculations gave the crew a reason to continue.',
      'After the landing, engineers used simulations to investigate the overload. George Silver remembered seeing the computer slow down with the rendezvous radar switch in its automatic position. The team went back to the telemetry, the measurements sent from the spacecraft. A single bit in a recorded word showed the switch position. The procedure book explained why the crew had put it there.',
      'Martin recalled learning that a training setup had allowed the crew to practise the procedure without connecting that switch to a real computer. A test could therefore confirm the crew’s actions and miss a problem that appeared when all the parts worked together. Before ascent, Houston gave the crew a different instruction about the switch. By then the engineers had evidence they lacked during the first alarm.',
    ],
    headings: { '4': 'Twenty-seven seconds', '7': 'What could wait?', '8': 'Reconstructing the cause' },
    workshop: {
      title: 'What had been established at the time?',
      setup:
        'A museum label reads “The crew knew at 102:38:26 that the radar switch had caused an overload. Houston immediately told them to continue.” Use the transcript and Martin’s later account to check the sequence.',
      task: 'Calculate the interval from the first report to the clearance and from the identification of the code to the clearance. Rewrite the label with dates for the decision and the recollection.',
      hint: 'Keep all three readings on the same transcript clock. Look for the point at which the engineers examined telemetry.',
      solution:
        'The first interval is 27 seconds and the second is 23. My label reads “During the descent on 20 July 1969, Armstrong reported an alarm and gave the code 1202. Duke relayed Houston’s decision to continue 27 seconds after the first report. In a 1994 recollection, Fred Martin described how engineers investigating after landing checked the switch setting against telemetry and procedures.” The timing of the diagnosis matters to understanding the decision.',
    },
    returnVisit: {
      title: 'When do two clocks agree?',
      notes: [
        {
          source: 1,
          text: 'The lunar journal places spoken exchanges on a mission clock. A voice report comes after someone has noticed a change and decided what to say. A second instrument could record the change itself. A gap between the two times might measure human reaction as well as differences between the clocks.',
        },
        {
          source: 3,
          text: 'At Greenwich, an observer could use the fall of the time ball to check a watch against a shared reference. Doing so again the next day could reveal how the watch gained or lost time. With only one comparison the observer would have a good starting point and little information about drift.',
        },
      ],
      task: 'In a fictional log a shared test pulse appears at voice time 40 seconds and machine time 100. An alarm appears at machine time 112. A report comes at voice time 54. Align the records, estimate the delay and say what would change if each clock could be a second out.',
      example:
        'I would subtract 60 from the machine times. That puts the alarm at voice time 52 and the report two seconds later. If the adjusted times each have a one-second uncertainty, their intervals touch at 53. The exact delay could be anywhere from zero to four seconds under that assumption. I would look for a second shared event to check drift and keep the voice report distinct from the machine’s record.',
    },
    lens: 'An average load can conceal a missed deadline. Classify work by when it must finish and what the loss of one update means. This is a historical teaching example, with invented timing figures.',
    prompt:
      'A toy scheduler has 100 milliseconds. Guidance needs 55, display updates 25 and a background task 35. What is the deficit? Which assumption makes deferral defensible?',
    sample:
      'The requests total 115 milliseconds, 15 over budget. Delaying background work is defensible only if its result can safely wait and the overhead of switching still fits. The figures do not describe the actual spacecraft.',
    question:
      'What mattered most in deciding whether to continue the Apollo 11 descent during an overload alarm?',
    options: [
      'The fact that the mission eventually succeeded',
      'Whether essential guidance continued to update',
      'Average processor use over the entire flight',
    ],
    answer: 1,
    hints: {
      '0': 'The controllers did not know the outcome. What could they check in the seconds available?',
      '2': 'An average across the flight can hide a missed deadline. Which task had to keep running during descent?',
    },
    reason:
      'Operators had to establish what functions remained available at the time. Hindsight cannot supply that information during descent.',
    sources: [
      {
        name: 'NASA · Apollo 11 Lunar Surface Journal, The First Lunar Landing',
        url: 'https://www.nasa.gov/wp-content/uploads/static/history/alsj/a11/a11.landing.html',
        kind: 'Document',
        supports: [1, 4, 5, 6, 7],
        note: 'Search for 102:38:26 and read through Houston’s response. Watch the speaker labels. Bracketed editorial notes and later interviews are separate from the flight loop.',
      },
      {
        name: 'Fred H. Martin · Apollo 11, 25 Years Later (1994, NASA)',
        url: 'https://www.nasa.gov/wp-content/uploads/static/history/alsj/a11/a11.1201-fm.html',
        kind: 'Testimony',
        supports: [2, 3, 7, 8, 9],
        note: 'Read the “Software Engineering Postscript”. Which claims explain the priority system, and which are judgements made twenty-five years after the flight?',
      },
    ],
  },
  {
    id: 'evaluation',
    title: 'Who disappears into an average?',
    date: '2018',
    year: 2018,
    place: 'Cambridge, Massachusetts',
    coords: [-71.09, 42.36],
    topic: 'AI & society',
    lead: 'A company reports a high accuracy score. A researcher asks how the examples were selected and which people the system mistakes most often.',
    story: [
      'In 2018 Joy Buolamwini and Timnit Gebru evaluated three commercial products that assigned binary gender labels to faces. Their Pilot Parliaments Benchmark included 1,270 people from six national parliaments. The researchers compared classifications across groups defined using gender labels and lighter or darker skin types.',
      'Read one row of their table 4. On that benchmark the IBM classifier’s overall error rate was 12.1%. The authors report 34.7% for the darker female group and 0.3% for the lighter male group, a gap of 34.4 percentage points. A pooled score can hide a difference large enough to change a decision about deployment.',
      'These results concern versions tested at the time, the sample and the paper’s categories. They cannot establish performance today or whether gender identity can be read from a face. A separate question is whether an institution should attempt that classification at all.',
      'Joy Buolamwini and Timnit Gebru began by examining two existing collections of face images. People with lighter skin types were more numerous in both. A classifier that did well on those images could earn a high overall score even if it often failed for a smaller group. The researchers wanted enough examples from several groups to make those differences visible.',
      'The team used photographs from the parliaments of Rwanda, Senegal, South Africa, Iceland, Finland and Sweden. Parliamentarians were public figures with known identities and available photographs. That made the collection useful for a specific test. A person standing for a formal portrait may be photographed very differently from a person in a crowded station. The choice of photographs sets a limit on where the findings can travel.',
      'The researchers grouped the images using skin types from the Fitzpatrick scale and the binary labels available from the products. That choice makes the comparison possible. It also limits the question. A test can ask how often a product returned the label used by the researchers. A person’s experience of gender, or their wish to be classified at all, falls outside that measure.',
      'Imagine that the pictures from one parliament tend to be sharper than those from another. A difference in results might partly reflect the photographs. The researchers examined the South African subset, where photographs included people in each of the four groups. They still observed disparities. Comparing people within one collection helped address a possible explanation while leaving other differences to investigate.',
      'Follow the Microsoft row from table 4 to table 5. In the full sample the reported error rate for the darker female group was 20.8%. In the South African subset it was 23.8%. The difference is three percentage points. The two entries come from different sets of images. An analyst who treated them as two releases of the product would tell a false story about how its performance changed.',
      'In a follow-up study, Inioluwa Deborah Raji and Buolamwini examined how companies responded to the public audit. All three companies named in the original study released new versions within seven months. The researchers tested them on the same benchmark and reported smaller disparities. The sequence invites a question about what prompted the changes. To answer it we would need evidence about the companies’ decisions and the work already under way.',
    ],
    headings: {
      '4': 'Who entered the benchmark?',
      '7': 'A second look at a difference',
      '9': 'What happened after publication?',
    },
    workshop: {
      title: 'Read the right row',
      setup:
        'Table 4 reports these error rates for Face++ on the 2018 benchmark. The overall rate is 10.0%. For the darker female, darker male, lighter female and lighter male groups, the rates are 34.5%, 0.7%, 9.8% and 0.8% respectively.',
      task: 'Calculate the gap between the first and last groups. Compute an average giving each of the four groups equal weight. What does the difference from the published overall rate tell you?',
      hint: 'Add the four rates and divide by four. Compare that with the rate for all the people together.',
      solution:
        'The gap is 33.7 percentage points. The equal-weight mean is 45.8 ÷ 4 = 11.45%, using the rounded values. The published rate counts cases across the benchmark, where the groups have different sizes. The difference shows how the choice of weights affects the summary. I would retain the four rates alongside any average so readers can see where errors were concentrated.',
    },
    returnVisit: {
      title: 'What happens to the cases we cannot see?',
      notes: [
        {
          source: 1,
          text: 'In the 2018 study the researchers could compare classification results with labels for the photographs in their benchmark. A summary that equally weights groups answers a different question from one that weights every image equally. Both calculations still depend on the labels and the cases available for comparison.',
        },
        {
          source: 2,
          text: 'A record of divination from the Shang court can preserve a question and a prediction without recording an outcome. Where a later entry survives, it may include a judgement about the outcome. A historian has to decide whose judgement that was and how to handle the records without one.',
        },
      ],
      task: 'In a fictional archive, group A has 80 complete cases with 8 disagreements and 20 missing outcomes. Group B has 20 complete cases with 8 disagreements and 80 missing outcomes. Compare the pooled and equal-group rates among complete cases. How wide is the possible range for all 200?',
      example:
        'Among the 100 complete cases, 16 disagree, giving 16%. The group rates are 10% and 40%, so equal weights give 25%. If every missing outcome agreed, the rate across all 200 would be 8%. If all 100 disagreed, it would be 58%. Reweighting alone cannot locate the answer in that range. I would also ask whether the archive’s definition of agreement fits the original questions.',
    },
    lens: 'An overall error rate is a weighted average. A small group can experience a very different rate while barely moving the total. Report group sizes as well as rates and name the population the sample can represent.',
    prompt:
      'Use fictional groups of 900 and 100 cases with 9 and 20 errors. Compute both group error rates, the pooled rate and the equally weighted mean. Explain the difference.',
    sample:
      'The rates are 1% and 20%. The pooled error is 29 of 1,000, or 2.9%. Equal group weights give 10.5%. The first statistic reflects the sample mix. The second weights each group equally.',
    question: 'What does a pooled accuracy score for a classifier leave unresolved?',
    options: [
      'The fraction of all examples classified correctly',
      'The overall fraction classified incorrectly',
      'How errors are distributed across groups',
    ],
    answer: 2,
    hints: {
      '0': 'That fraction defines pooled accuracy. Imagine holding it fixed while moving the mistakes from one group to another.',
      '1': 'Subtract the accuracy from 100%. What remains unknown even after you have the overall error rate?',
    },
    reason:
      'The same overall result can arise from many distributions of errors. A useful audit needs disaggregated counts and a justification for the task.',
    sources: [
      {
        name: 'Buolamwini & Gebru · Gender Shades (2018), table 4, p. 9 (PDF)',
        url: 'https://proceedings.mlr.press/v81/buolamwini18a/buolamwini18a.pdf#page=9',
        kind: 'Research',
        supports: [1, 2, 4, 5, 6, 7, 8],
        note: 'Compare table 4 with the smaller sample in table 5. Keep to one vendor and the error-rate row. Trace the sample back to the benchmark description on p. 5.',
      },
      {
        name: 'Raji & Buolamwini · Actionable Auditing (2019, MIT)',
        url: 'https://dspace.mit.edu/entities/publication/779028c1-e9bb-4ae5-b961-0f1a6a2fc537',
        kind: 'Research',
        supports: [3, 9],
        note: 'Find the purpose of the follow-up audit in the abstract. What does a later test tell us that a 2018 result alone cannot establish?',
      },
    ],
  },
  {
    id: 'energy',
    title: 'The material life of a request',
    date: '2024 estimate · 2030 projection',
    year: 2025,
    place: 'Global and US estimates',
    coords: [103.82, 1.35],
    topic: 'Environment',
    lead: 'A server responds in a fraction of a second. Its power station, cooling system and chip supply chain took years to build.',
    story: [
      'Data centres need electricity for computing, storage, networking and cooling. In its 2025 report Energy and AI, the International Energy Agency estimated that data centres worldwide used about 415 terawatt-hours in 2024. Its base case projected around 945 terawatt-hours in 2030. These are electricity totals for data centres, including work unrelated to AI.',
      'A different study by Lawrence Berkeley National Laboratory estimated 176 terawatt-hours for US data centres in 2023. Dividing by 415 would produce a neat fraction but mix years and methods. Check geography, year and which equipment each study includes before reporting a national share.',
      'A global annual estimate also cannot tell you the cost of one request. Machines serve several users, idle between jobs and share cooling. The question “how much per job?” needs a rule for assigning that shared energy.',
      'Follow a request through a data centre. Network equipment carries it to a server. The server may read stored information, perform a calculation and send a result back. Electricity powers each step. The building also needs lighting, equipment for staff and a way to remove heat. Backup batteries and generators help maintain service during outages even when their normal contribution to energy use is small.',
      'The International Energy Agency estimates that servers use about 60% of electricity in modern data centres on average. Storage accounts for about 5% and networking for up to 5%. Cooling varies widely, from about 7% in some large efficient facilities to more than 30% in some smaller installations. Those figures describe different kinds of facility. Adding the largest share for each would give a poor picture of any one building.',
      'A meter can measure a building. Estimating a national total requires a way to account for facilities that have different equipment and workloads. The US report draws on past research and shipment data to estimate consumption going back to 2014. A shipment can tell a researcher how much equipment entered a market. The next questions concern what stayed in service, how often it ran and how much power it drew.',
      'The report gives a range of possible futures through 2028. A range helps readers see how much the answer depends on assumptions about what happens next. A point inside the range may be useful for a particular plan. It would be misleading to label that point as an observed reading from a meter.',
      'The IEA distinguishes conventional servers from servers equipped with accelerators for specialised calculations. In its base case, electricity use by accelerated servers grows faster. That makes the rate at which operators install them important to the projection. If equipment arrives later than expected or if each machine spends less time working, the outcome can differ from the forecast even when the calculation was sound.',
    ],
    headings: {
      '4': 'Where does the electricity go?',
      '6': 'How does a researcher estimate consumption?',
      '8': 'What makes a projection change?',
    },
    workshop: {
      title: 'Share the cost of an idle hour',
      setup:
        'A fictional server draws 400 watts during a busy hour and 100 watts during an idle hour. It completes 100 small requests and 20 large ones. A large request uses five times the processing time of a small request. Ignore cooling and assume the 100-watt baseline applies throughout both hours.',
      task: 'Allocate the two hours of energy equally among requests. Then divide the baseline equally and allocate the remaining energy by processing time. Compare the results for a small and a large request.',
      hint: 'The baseline is 200 watt-hours. Divide the other 300 among 100 small units and 20 groups of five.',
      solution:
        'The total is 500 watt-hours, about 4.17 per request with equal allocation. The baseline contributes about 1.67 to each. The remaining 300 cover 200 units of processing time, or 1.5 per unit. A small request now gets about 3.17 watt-hours and a large one about 9.17. Both allocations preserve the total. A measurement of individual power draw could help us decide whether the time-based estimate is appropriate.',
    },
    returnVisit: {
      title: 'What lies outside the meter?',
      notes: [
        {
          source: 1,
          text: 'A data centre meter records the electricity used by equipment at the site. Technicians have to install, inspect and replace that equipment. Other workers built it and supplied the electricity. A total for the site leaves open the costs of those earlier stages and the work needed to maintain the wider network.',
        },
        {
          source: 1,
          text: 'Manchester’s spinning mills relied on cotton grown by enslaved people. A mill’s record of output could begin with fibre arriving at the door. The cost of working the land and the coercion that shaped production would disappear from that account. The museum’s collection offers ways to trace both the fibre and the investment behind the mills.',
        },
      ],
      task: 'Draw a supply chain for one metre of cloth and another for one completed digital request. Include labour, energy and an omitted cost in each. Choose a boundary for each diagram and give one comparison those boundaries allow.',
      example:
        'For the cloth I would trace cultivation, shipping, spinning and weaving. I would name enslaved field labour and record power supplied to the mill. For the request I would trace a network connection, computation and a response, noting maintenance work and server electricity. A boundary around each workplace lets me ask which inputs its own records could show. It leaves out the violence of forced labour in one history and the manufacture of the equipment in the other.',
    },
    lens: 'Power is a rate. Energy is power multiplied by time. A service estimate must decide how to share idle power, overhead and hardware manufacture across users. State the boundary before quoting a figure per request.',
    prompt:
      'A fictional server averages 500 watts for two hours while completing 4,000 jobs. Facility overhead adds 40% to its electricity use. Estimate energy per job and list two omissions.',
    sample:
      'The server uses 1 kWh and the total is 1.4 kWh, or 0.35 Wh per job if allocated equally. This leaves out device manufacture and the network beyond the facility. Unequal jobs make the average less representative.',
    question: 'Why is a power rating alone insufficient to establish energy per job?',
    options: [
      'Duration, utilisation and the allocation of shared work matter',
      'An electricity tariff is needed to convert watts to energy',
      'The grid’s fuel mix determines the watt-hours used',
    ],
    answer: 0,
    hints: {
      '1': 'A tariff converts consumption into cost. What units would change a rate into an amount of energy?',
      '2': 'The fuel mix matters for emissions. Imagine the same machine on the same grid running for two different lengths of time.',
    },
    reason:
      'Power must be integrated over time and divided according to an explicit accounting rule. A history of infrastructure starts by making those choices visible.',
    sources: [
      {
        name: 'International Energy Agency · Energy demand from AI (2025), Base Case',
        url: 'https://www.iea.org/reports/energy-and-ai/energy-demand-from-aI',
        kind: 'Data',
        supports: [1, 3, 4, 5, 8],
        note: 'Find the global chart by equipment under the Base Case. Distinguish the 2024 estimate from the projection and check what is included besides accelerated servers.',
      },
      {
        name: 'Lawrence Berkeley National Laboratory · 2024 United States Data Center Energy Usage Report',
        url: 'https://eta-publications.lbl.gov/publications/2024-lbnl-data-center-energy-usage-report',
        kind: 'Research',
        supports: [2, 6, 7],
        note: 'Open the report and locate figure 5.5. Compare the estimate through 2023 with the scenarios through 2028. Then use figure 5.10 to trace water consumption back to electricity generation.',
      },
    ],
  },
]
