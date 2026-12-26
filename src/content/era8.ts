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
      'During the Second World War, people employed as computers performed long numerical calculations. ENIAC was developed at the University of Pennsylvania for the US Army and publicly introduced in 1946. A team of women programmers translated mathematical procedures into configurations of switches and cables and worked out how to test them.',
      'A stored-program design allows instructions to be held in memory and fetched by the machine. In 1948 the small experimental computer known as the Manchester Baby ran a program from electronic memory. These milestones answer different questions. Focusing on which computer came first can hide the labour required to make any of them useful.',
    ],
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
        name: 'Computer History Museum · Computers timeline',
        url: 'https://www.computerhistory.org/timeline/computers/',
      },
      {
        name: 'Computer History Museum · The stored program',
        url: 'https://www.computerhistory.org/revolution/birth-of-the-computer/4/87',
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
      'In April 1955 representatives of twenty-nine Asian and African governments met in Bandung, Indonesia. Many had recently gained independence. They discussed colonialism, development, racial discrimination, sovereignty and cooperation. Governments with different political systems could support some common demands while disagreeing over security and alliances.',
      'The conference helped shape later non-aligned politics. It was distinct from the first summit of the Non-Aligned Movement in Belgrade in 1961. For newly independent countries, decisions about roads, education, power stations and technical training could affect dependence on foreign finance and expertise for decades.',
    ],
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
      },
      {
        name: 'OpenStax · The Non-Aligned Movement',
        url: 'https://openstax.org/books/world-history-volume-2/pages/14-3-the-non-aligned-movement',
      },
    ],
  },
  {
    id: 'chips',
    title: 'A circuit on one piece of material',
    date: '1947 – 1960s',
    year: 1959,
    place: 'California',
    coords: [-122.08, 37.39],
    topic: 'Electronics',
    lead: 'A transistor is tiny. Connecting thousands of separate components can still make a machine large, costly and difficult to assemble.',
    story: [
      'Researchers at Bell Labs demonstrated a transistor in 1947. Semiconductor devices could perform switching and amplification without the heated elements of vacuum tubes. The next problem was integration. Jack Kilby demonstrated a circuit in one piece of semiconductor material in 1958. Robert Noyce described a practical approach using silicon and connections formed on the surface in 1959.',
      'These designs depended on earlier work on materials and fabrication, including the planar process developed by Jean Hoerni. Production required clean facilities, inspection, assembly and customers willing to pay for early devices. Military and space programmes were important buyers. A patent date captures only one part of this history.',
    ],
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
        name: 'Computer History Museum · The monolithic integrated circuit',
        url: 'https://www.computerhistory.org/siliconengine/practical-monolithic-integrated-circuit-concept-patented/',
      },
      {
        name: 'Computer History Museum · Computers timeline',
        url: 'https://www.computerhistory.org/timeline/computers/',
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
      'The Internet Protocol supplies a common way to address and carry packets across networks. The Transmission Control Protocol can deliver an ordered stream to applications despite lost or reordered packets. ARPANET’s 1983 transition to TCP/IP was an important coordination event. Research funding, administrative decisions and participants’ willingness to change software mattered alongside protocol design.',
    ],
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
      },
      {
        name: 'Computer History Museum · Computers timeline',
        url: 'https://www.computerhistory.org/timeline/computers/',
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
      'In 1989 Tim Berners-Lee proposed an information system at CERN to connect material across different machines. By the end of 1990 a browser and server were working there. Addresses identified resources, hypertext connected documents and a protocol carried requests. The Internet already linked computers on which these programs could run.',
      'In 1993 CERN put the Web software into the public domain. Open implementation and later standardisation helped people build compatible tools. Publishing a link could be easier than arranging access to the material behind it. A server could disappear or a document could move, leaving a reference with no retrievable target.',
    ],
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
        name: 'CERN · The birth of the Web',
        url: 'https://home.cern/science/computing/the-birth-of-the-web',
      },
      {
        name: 'Internet Society · A brief history of the Internet',
        url: 'https://www.internetsociety.org/internet/history-internet/brief-history-internet/',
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
      'The Apollo Guidance Computer had limited processing time and memory. During descent, extra demands associated with the rendezvous radar contributed to overload. The computer reported alarms including 1201 and 1202. Its recovery design allowed essential guidance work to resume while some other work was discarded or restarted.',
      'Engineers, flight controllers and astronauts contributed to interpreting the alarms. Prior training and knowledge of the software helped the team distinguish an overload with continuing guidance from a loss of essential information. Later accounts can make the answer seem inevitable. The people in the room had seconds and incomplete evidence.',
    ],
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
        name: 'NASA · Apollo 11 program alarms',
        url: 'https://www.nasa.gov/wp-content/uploads/static/history/alsj/a11/a11.1201-fm.html',
      },
      {
        name: 'OpenStax · The Cold War Begins',
        url: 'https://openstax.org/books/world-history-volume-2/pages/14-1-the-cold-war-begins',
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
      'In the 2018 study Gender Shades, Joy Buolamwini and Timnit Gebru evaluated commercial systems that classified faces using binary gender labels. They examined differences across combinations of skin type and gender categories. Performance varied substantially, with the largest error rates for darker-skinned women in the systems tested.',
      'The study is a historical result about particular products, datasets and categories. It does not measure every later model or establish that a person’s gender identity can be read from a face. The choice to classify people, who defines the labels and who can refuse the system are separate questions from measured accuracy.',
    ],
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
        name: 'Buolamwini and Gebru · Gender Shades (2018)',
        url: 'https://proceedings.mlr.press/v81/buolamwini18a.html',
      },
      {
        name: 'OpenStax · Science and Technology for Today’s World',
        url: 'https://openstax.org/books/world-history-volume-2/pages/15-3-science-and-technology-for-todays-world',
      },
    ],
  },
  {
    id: 'energy',
    title: 'The material life of a request',
    date: '21st century',
    year: 2025,
    place: 'Global infrastructure',
    coords: [103.82, 1.35],
    topic: 'Environment',
    lead: 'A server responds in a fraction of a second. Its power station, cooling system and chip supply chain took years to build.',
    story: [
      'The growth of online services and machine learning has concentrated computation in data centres. Their physical demands include electricity for processors, memory, networking and cooling. Local consequences vary with weather, the electricity supply, water use and competing demands. A global estimate cannot describe a particular facility at a particular hour.',
      'Earlier transitions to steam and electrification also changed both efficiency and demand. Comparisons are useful when they expose a mechanism. They mislead when they treat the institutions and environmental conditions of different centuries as interchangeable. Forecasts about future demand also need to be distinguished from measured consumption.',
    ],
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
        name: 'International Energy Agency · Energy and AI',
        url: 'https://www.iea.org/reports/energy-and-ai',
      },
      {
        name: 'OpenStax · Debates about the Environment',
        url: 'https://openstax.org/books/world-history-volume-2/pages/15-2-debates-about-the-environment',
      },
    ],
  },
]
