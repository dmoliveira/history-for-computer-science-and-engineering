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
        name: 'University of Pennsylvania Almanac · ENIAC at 75 (2021)',
        url: 'https://almanac.upenn.edu/volume-67-number-33',
        kind: 'Overview',
        supports: [1],
        note: 'Find the ENIAC anniversary account and the description of debugging before the unveiling. Which people appear in the retrospective account?',
      },
      {
        name: 'Jean Bartik · Oral history, Computer History Museum, 102658322 (2008, PDF)',
        url: 'https://archive.computerhistory.org/resources/access/text/2013/05/102658322-05-01-acc.pdf#page=22',
        kind: 'Testimony',
        supports: [2],
        note: 'Read PDF pp. 22–23, particularly the exchange about plugs, switches and the trajectory. What does Bartik remember figuring out that would disappear from an equipment list?',
      },
      {
        name: 'Computer History Museum · The stored program',
        url: 'https://www.computerhistory.org/revolution/birth-of-the-computer/4/87',
        kind: 'Overview',
        supports: [3],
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
        kind: 'Overview',
        supports: [1],
        note: 'The US Office of the Historian has retired this series. Use the essay to examine a US diplomatic perspective and compare its emphasis with the delegates’ text.',
      },
      {
        name: 'Asian-African Conference · Final communiqué, 24 April 1955, §A.2',
        url: 'https://worldjpn.net/documents/texts/docs/19550424.D1E.html',
        kind: 'Document',
        supports: [2],
        note: 'Read the participant list, then A.2 on economic cooperation. What was conditional, and which parts of the proposal would leave an administrative record?',
      },
      {
        name: 'OpenStax · World History 2, §14.3 · The Non-Aligned Movement',
        url: 'https://openstax.org/books/world-history-volume-2/pages/14-3-the-non-aligned-movement',
        kind: 'Overview',
        supports: [3],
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
        name: 'Computer History Museum · Kilby’s solid circuit (1958)',
        url: 'https://www.computerhistory.org/siliconengine/all-semiconductor-solid-circuit-is-demonstrated/',
        kind: 'Overview',
        supports: [1],
        note: 'Find the description of the fine wires. What did the September experiment demonstrate about the components, and what step still needed a different solution?',
      },
      {
        name: 'Computer History Museum · The monolithic integrated circuit',
        url: 'https://www.computerhistory.org/siliconengine/practical-monolithic-integrated-circuit-concept-patented/',
        kind: 'Overview',
        supports: [2],
        note: 'Compare the July 1959 filing in the text with the working devices in 1960. Read past the timeline heading before dating a patent event.',
      },
      {
        name: 'Gordon E. Moore · Cramming more components onto integrated circuits (1965, PDF)',
        url: 'https://web.stanford.edu/class/cs114/readings/moore.pdf#page=2',
        kind: 'Document',
        supports: [3],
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
        kind: 'Overview',
        supports: [1],
        note: 'Trace the move from one packet network to several independent networks. Identify the authors’ roles before treating their retrospective as a neutral timeline.',
      },
      {
        name: 'Jon Postel · RFC 801, NCP/TCP Transition Plan (1981)',
        url: 'https://www.rfc-editor.org/rfc/rfc801.html',
        kind: 'Document',
        supports: [2],
        note: 'Look for 1 January 1983 and compare it with the earlier milestones. The document was a plan written in 1981.',
      },
      {
        name: 'RFC 793 · Transmission Control Protocol (1981), §1.5',
        url: 'https://www.rfc-editor.org/rfc/rfc793.html',
        kind: 'Document',
        supports: [3],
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
        name: 'Tim Berners-Lee · Information Management, a Proposal (1989–90, W3C)',
        url: 'https://www.w3.org/History/1989/proposal-msw.html',
        kind: 'Document',
        supports: [1],
        note: 'Look for the discussion of trees and keywords. Which relationship prompted a link? Distinguish the proposal date from the later date printed on the document.',
      },
      {
        name: 'CERN · A short history of the Web',
        url: 'https://home.cern/science/computing/the-birth-of-the-web/short-history-web',
        kind: 'Overview',
        supports: [2],
        note: 'Find the November 1990 proposal and the first browser and server. Separate collaboration on a proposal from implementation.',
      },
      {
        name: 'CERN · The birth of the Web',
        url: 'https://home.cern/science/computing/the-birth-of-the-web',
        kind: 'Overview',
        supports: [3],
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
        name: 'NASA · Apollo 11 Lunar Surface Journal, The First Lunar Landing',
        url: 'https://www.nasa.gov/wp-content/uploads/static/history/alsj/a11/a11.landing.html',
        kind: 'Document',
        supports: [1],
        note: 'Search for 102:38:26 and read through Houston’s response. Watch the speaker labels. Bracketed editorial notes and later interviews are separate from the flight loop.',
      },
      {
        name: 'Fred H. Martin · Apollo 11, 25 Years Later (1994, NASA)',
        url: 'https://www.nasa.gov/wp-content/uploads/static/history/alsj/a11/a11.1201-fm.html',
        kind: 'Testimony',
        supports: [2, 3],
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
        name: 'Buolamwini & Gebru · Gender Shades (2018), table 4, p. 9 (PDF)',
        url: 'https://proceedings.mlr.press/v81/buolamwini18a/buolamwini18a.pdf#page=9',
        kind: 'Research',
        supports: [1, 2],
        note: 'Compare table 4 with the smaller sample in table 5. Keep to one vendor and the error-rate row. Trace the sample back to the benchmark description on p. 5.',
      },
      {
        name: 'Raji & Buolamwini · Actionable Auditing (2019, MIT)',
        url: 'https://dspace.mit.edu/entities/publication/779028c1-e9bb-4ae5-b961-0f1a6a2fc537',
        kind: 'Research',
        supports: [3],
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
        name: 'International Energy Agency · Energy demand from AI (2025), Base Case',
        url: 'https://www.iea.org/reports/energy-and-ai/energy-demand-from-aI',
        kind: 'Data',
        supports: [1, 3],
        note: 'Find the global chart by equipment under the Base Case. Distinguish the 2024 estimate from the projection and check what is included besides accelerated servers.',
      },
      {
        name: 'Lawrence Berkeley National Laboratory · 2024 United States Data Center Energy Usage Report',
        url: 'https://eta-publications.lbl.gov/publications/2024-lbnl-data-center-energy-usage-report',
        kind: 'Research',
        supports: [2],
        note: 'Open the report and locate figure 5.5. Compare the US estimate through 2023 with the range of scenarios through 2028. Why does the range widen?',
      },
    ],
  },
]
