import type { Study } from './types.ts'

export const studies: Study[] = [
  {
    id: 'royal-road',
    title: 'An empire by relay',
    date: 'c. 500 BCE',
    year: -500,
    place: 'Susa',
    coords: [48.26, 32.19],
    topic: 'Communication',
    lead: 'A dispatch leaves a royal court in the morning. By evening the animal carrying it needs rest. Does the message have to stop?',
    story: [
      'The Achaemenid Persian Empire joined regions from western Asia to Egypt and beyond. The route associated with the Royal Road linked Sardis in Anatolia with Susa in present-day Iran. Royal couriers could use stations with fresh mounts and supplies. The court depended on local people to keep those places ready, even on quiet days.',
      'The Greek historian Herodotus admired the speed of Persian messengers. His account gives us a description written for an audience with its own ideas about Persian power. A traveller moving with baggage, a trader paying for fodder and a messenger using a royal relay had very different access to the same road.',
    ],
    lens: 'Separate the travel time of one message from the number the network can handle in a day. Fresh horses can shorten a journey while a shortage at a single station limits the number of departures.',
    prompt:
      'Model four legs of two hours each with three ten-minute handovers. Compare a rider who needs two hours of rest halfway. List one cost the faster model hides.',
    sample:
      'The relay takes eight and a half hours. The lone rider takes ten. The savings require spare horses and workers waiting at stations, even when no dispatch arrives.',
    question:
      'Why might the speed of a royal courier exaggerate the pace of an ordinary traveller on the same road?',
    options: [
      'Court access to supplies was unevenly shared',
      'A station gave each visitor a fresh mount',
      'Couriers crossed fewer provinces on the same road',
    ],
    answer: 0,
    hints: {
      '1': 'If every traveller had the same relay service, why would a courier have a special advantage?',
      '2': 'Hold the route constant. What could an official traveller obtain at a stop that another traveller might lack?',
    },
    reason:
      'Access to a particular service matters alongside physical distance. An exceptional traveller is a poor sample of ordinary users.',
    sources: [
      {
        name: 'OpenStax · The Persian Empire',
        url: 'https://openstax.org/books/world-history-volume-1/pages/4-3-the-persian-empire',
      },
      {
        name: 'History of Information · The Royal Road',
        url: 'https://www.historyofinformation.com/detail.php?id=131',
      },
    ],
  },
  {
    id: 'athens',
    title: 'Who counted in Athens?',
    date: '5th century BCE',
    year: -450,
    place: 'Athens',
    coords: [23.73, 37.97],
    topic: 'Political institutions',
    lead: 'A show of hands can be counted perfectly and still exclude most people in the city.',
    story: [
      'In classical Athens, adult male citizens could attend the Assembly and vote directly on public business. Many offices were filled by lot, while some positions requiring particular expertise were elective. Pay for certain forms of public service made participation easier for some citizens who could ill afford time away from work.',
      'Women, enslaved people and resident foreigners did not have an Assembly vote. Citizenship itself had boundaries, and distance or lost wages could limit attendance among those eligible. When an ancient writer says that the people decided, ask which body met, who could speak and whose labour made attendance possible.',
    ],
    lens: 'Before evaluating a voting system, define its population. A fair lottery among registered people cannot correct exclusions in the register or guarantee attendance after selection.',
    prompt:
      'In an imagined town of 1,000 adults, 250 may vote. Of 150 attending, 90 support a motion. Report three percentages and explain what each measures.',
    sample:
      'Support is 60% of attendees, 36% of eligible adults and 9% of all adults. We know nothing from that count about the preferences of the 850 who did not vote.',
    question:
      'Which denominator tells us whether a majority of votes cast in the Assembly were in favour?',
    options: [
      'All eligible citizens, including absentees',
      'All attendees who voted',
      'All adult residents of the city',
    ],
    answer: 1,
    hints: {
      '0': 'That would measure support among eligible citizens. Which people actually cast a vote?',
      '2': 'This larger group matters when discussing exclusion. How does it differ from the group whose decision is recorded?',
    },
    reason:
      'The denominator must match the question. A different denominator can illuminate exclusion without changing the recorded result.',
    sources: [
      {
        name: 'OpenStax · Ancient Greece',
        url: 'https://openstax.org/books/world-history-volume-1/pages/6-2-ancient-greece',
      },
      {
        name: 'OpenStax · Primary Sources',
        url: 'https://openstax.org/books/world-history-volume-1/pages/1-2-primary-sources',
      },
    ],
  },
  {
    id: 'ashoka',
    title: 'A ruler speaks in several scripts',
    date: '3rd century BCE',
    year: -250,
    place: 'Mauryan South Asia',
    coords: [85.14, 25.61],
    topic: 'Language & government',
    lead: 'A message carved into a rock cannot be carried from village to village. Why would a ruler choose stone?',
    story: [
      'Ashoka ruled a large part of South Asia in the third century BCE. His inscriptions on rocks and pillars refer to moral conduct, welfare and the duties of officials. In a famous account the ruler expresses remorse over suffering caused by the conquest of Kalinga. It is a rare statement of regret presented through a royal medium.',
      'Across the empire inscriptions used different scripts and languages. Some northwestern audiences encountered Greek or Aramaic. Location, translation and the possibility of hearing a text read aloud mattered in a society with uneven literacy. A durable proclamation tells us what a ruler wanted communicated. Local responses are harder to reconstruct.',
    ],
    lens: 'A public notice has a medium, an intended audience and a route to actual readers. Translation and accessibility affect who can act on the same instruction.',
    prompt:
      'Design a field survey to test whether a proclamation could reach travellers. Pick two observations about location and one about language.',
    sample:
      'Record distance to a route and visibility from it. Compare the script with other local writing. Even a prominent, legible message gives no direct count of those who agreed.',
    question: 'Which evidence would best show how people received one of Ashoka’s edicts?',
    options: [
      'Another copy commissioned by the court',
      'A local letter describing how people responded',
      'A survey of the traffic past a pillar',
    ],
    answer: 1,
    hints: {
      '0': 'A new copy traces the reach of an order. Does it record what anyone made of it?',
      '2': 'Traffic estimates how many might encounter the message. Look for evidence of interpretation or action.',
    },
    reason:
      'A response records a reader’s action or view. More official copies strengthen evidence of distribution.',
    sources: [
      {
        name: 'OpenStax · Vedic India to the Fall of the Maurya Empire',
        url: 'https://openstax.org/books/world-history-volume-1/pages/5-4-vedic-india-to-the-fall-of-the-maurya-empire',
      },
      {
        name: 'OpenStax · Primary Sources',
        url: 'https://openstax.org/books/world-history-volume-1/pages/1-2-primary-sources',
      },
    ],
  },
  {
    id: 'qin',
    title: 'What a standard can do',
    date: '221 BCE',
    year: -221,
    place: 'Xianyang',
    coords: [108.7, 34.33],
    topic: 'Standards',
    lead: 'Two officials record a cartload as ten measures. A merchant asks to see their weights.',
    story: [
      'In 221 BCE the ruler of Qin completed the conquest of rival states and assumed the title of First Emperor. Imperial initiatives promoted common standards for measures, coinage and written forms. These measures helped officials communicate, collect resources and move supplies across formerly separate jurisdictions.',
      'A decree could travel faster than a replacement set of weights. Older practices might survive in a workshop or market. The transition imposed costs on people who had to learn new conventions, and uniform measures could assist taxation as well as trade. Uniformity was a political project with uneven local results.',
    ],
    lens: 'Adoption and specification are different stages. To test compatibility, collect objects from more than one location and measure what they actually do, including wear and local variation.',
    prompt:
      'A new unit equals 1.05 old units. A ledger says 200 units with no date. Give both possible quantities in old units and design a safer record.',
    sample:
      'The entry could mean 200 or 210 old units. Keep the original quantity, unit version, place, date and conversion used. Mark the version unknown until evidence resolves it.',
    question: 'What would best establish that Qin measurement reforms reached distant markets?',
    options: [
      'Compare dated market weights across provinces',
      'Read the imperial order specifying the new units',
      'Examine the standards stored in the capital',
    ],
    answer: 0,
    hints: {
      '1': 'An order tells you the official goal. How could you test compliance outside the court?',
      '2': 'Central standards give you a reference value. Where must you look to see how far it travelled?',
    },
    reason:
      'Distributed artefacts can show the degree of adoption. A decree alone records an intention.',
    sources: [
      {
        name: 'The Met · Age of Empires',
        url: 'https://www.metmuseum.org/exhibitions/listings/2017/age-of-empires/exhibition-galleries',
      },
      {
        name: 'OpenStax · Ancient China',
        url: 'https://openstax.org/books/world-history-volume-1/pages/5-1-ancient-china',
      },
    ],
  },
  {
    id: 'aqueduct',
    title: 'How water crossed a valley',
    date: '1st century CE',
    year: 50,
    place: 'Pont du Gard',
    coords: [4.535, 43.947],
    topic: 'Civil engineering',
    lead: 'From the riverbank the top of the Pont du Gard looks almost level. Water in the channel above had a long way to go and very little height to spend.',
    story: [
      'Roman builders carried spring water about 50 kilometres towards Nîmes in southern Gaul. The difference in elevation across the route was only about twelve metres. Most of the line followed the landscape. At the Gardon valley, three tiers of stone arches held the water channel high enough to continue on the other side.',
      'Gravity supplied the energy. Surveyors needed a route with a gentle overall descent, builders needed stable supports and workers had to clear deposits and repair leaks. The spectacular bridge survives better than the daily labour of maintenance. A city receiving water still had to decide how to distribute it among different users.',
    ],
    lens: 'Dividing total fall by route length gives an average slope. Local gradients can vary widely. Flow also depends on water depth, channel shape and friction. The lab measures fall and illustrates construction without predicting a discharge.',
    prompt:
      'Estimate the fall per kilometre from 12 metres over 50 kilometres. If a 200-metre reach used that average, how much height would it lose? Explain one reason to survey it separately.',
    sample:
      'The mean is 0.24 metres per kilometre. A fifth of a kilometre would lose 0.048 metres, or 4.8 centimetres. A bend, local gradient or obstruction could make that estimate misleading.',
    question: 'What was the engineering purpose of the high arcade at the Pont du Gard?',
    options: [
      'Build water pressure by dropping to the riverbed',
      'Store a reserve of water above the river',
      'Preserve the channel’s elevation across a valley',
    ],
    answer: 2,
    hints: {
      '0': 'Look at where the water travelled on the bridge. Would a deep dip require an open channel or a closed pipe?',
      '1': 'A reservoir needs capacity and a way to hold back the flow. Trace the long, narrow channel across the structure.',
    },
    reason:
      'The bridge supports a gently descending channel. The river below is a geographical obstacle along this route.',
    sources: [
      {
        name: 'Pont du Gard · The aqueduct, p. 4 (PDF)',
        url: 'https://pontdugard.fr/sites/default/files/2025-06/Dossier%20de%20Presse%20Pont%20du%20Gard%20GB.pdf#page=4',
      },
      {
        name: 'UNESCO · Pont du Gard',
        url: 'https://whc.unesco.org/en/list/344/',
      },
    ],
  },
  {
    id: 'rome-labour',
    title: 'The labour a monument conceals',
    date: '1st – 2nd centuries CE',
    year: 100,
    place: 'Rome',
    coords: [12.49, 41.89],
    topic: 'Slavery & work',
    lead: 'A dedication names the person who paid for a building. Does that tell us who built it?',
    story: [
      'The Roman economy depended heavily on enslaved labour alongside free, paid and other forms of work. Enslaved people worked in households, agriculture, mines, workshops and administration. Circumstances varied greatly. The common feature was the power of an owner to control another person, including through sale and violence.',
      'An inscription might celebrate a patron. An account might count the cost of transport. A funerary text might preserve an occupation or the ties a freed person chose to record. None is a complete payroll. Even a detailed list of skilled trades cannot tell us that every person in a trade had the same legal status.',
    ],
    lens: 'A diagram of organisations can make a sponsor look like the sole creator. Draw a second diagram of tasks and decisions, identifying where the evidence cannot distinguish employment from coercion.',
    prompt:
      'For a hypothetical inscription naming a donor and an architect, draft a caption that acknowledges unknown labour without inventing a workforce.',
    sample:
      'The donor and architect are named. Quarrying, carriage and construction required other workers. Roman building drew on several labour arrangements, but this inscription does not establish the status of these crews.',
    question: 'Which statement is safest about an unnamed worker in a Roman workshop?',
    options: [
      'A skilled artisan was legally free',
      'Occupation alone cannot determine legal status',
      'Working for a workshop owner meant enslavement',
    ],
    answer: 1,
    hints: {
      '0': 'Training and ownership could coexist. What record might name both a craft and a legal relationship?',
      '2': 'A person working for someone else might also have been hired. What evidence distinguishes the arrangements?',
    },
    reason:
      'Enslaved and free people performed overlapping kinds of work. A claim about an individual needs more specific evidence.',
    sources: [
      {
        name: 'OpenStax · Slavery in the Roman Empire',
        url: 'https://openstax.org/books/world-history-volume-1/pages/7-2-slavery-in-the-roman-empire',
      },
      {
        name: 'OpenStax · The Roman Economy: Trade, Taxes, and Conquest',
        url: 'https://openstax.org/books/world-history-volume-1/pages/7-3-the-roman-economy-trade-taxes-and-conquest',
      },
    ],
  },
  {
    id: 'maya-time',
    title: 'Counting days in Maya cities',
    date: 'c. 250 – 500 CE',
    year: 350,
    place: 'Tikal',
    coords: [-89.62, 17.22],
    topic: 'Calendars',
    lead: 'A long inscription can place a ruler’s accession within a much larger sequence of days. How would you check the date without knowing the name of the ruler?',
    story: [
      'Maya communities used interlocking systems for naming days and recording long intervals. A 260-day ritual cycle and a 365-day calendar returned to the same pairing after 18,980 days. The Long Count instead expresses elapsed days in grouped units. Inscriptions could connect political events with much older histories.',
      'Twenty days form a winal. Eighteen of these form a tun of 360 days, and twenty tuns form a k’atun. The change of multiplier at one position is easy to miss. Maya people and communities continue to maintain calendar knowledge, and the precise uses of different cycles have varied over time and place.',
    ],
    lens: 'A representation can use different bases at different positions, like hours and minutes. A correct converter must apply the multiplier for the specific boundary being crossed.',
    prompt:
      'Compute two tuns, three winals and four days in days. What result would a converter using twenty at every boundary produce?',
    sample:
      'Two times 360 plus three times 20 plus four gives 784. Treating a tun as 400 days produces 864, an error of 80 days.',
    question: 'Why does one tun differ from a group of 400 days?',
    options: [
      'It groups twenty winals of eighteen days',
      'It counts one full 365-day calendar cycle',
      'It groups eighteen periods of twenty days',
    ],
    answer: 2,
    hints: {
      '0': 'That product is 360, but the unit boundaries matter. How many days are in one winal?',
      '1': 'The Long Count and the calendar cycle served different purposes. Rebuild a tun from winals.',
    },
    reason:
      'The multiplier from winal to tun is eighteen. The Long Count unit should also be distinguished from the 365-day calendar.',
    sources: [
      {
        name: 'Smithsonian · Maya calendar converter',
        url: 'https://maya.nmai.si.edu/calendar/maya-calendar-converter',
      },
      {
        name: 'OpenStax · Early Cultures and Civilizations in the Americas',
        url: 'https://openstax.org/books/world-history-volume-1/pages/8-2-early-cultures-and-civilizations-in-the-americas',
      },
    ],
  },
  {
    id: 'aksum',
    title: 'Coins between the highlands and the sea',
    date: '4th century CE',
    year: 360,
    place: 'Aksum',
    coords: [38.72, 14.13],
    topic: 'Trade & belief',
    lead: 'A small coin can travel much farther than a royal building. What can its journey tell us about a kingdom in the African highlands?',
    story: [
      'Aksum linked the highlands of present-day Ethiopia and Eritrea to Red Sea trade through the port of Adulis. Its rulers issued coins in several metals. Inscriptions and symbols could communicate authority to readers within the kingdom and beyond. The adoption of Christianity under King Ezana in the fourth century is visible in changes to royal imagery.',
      'A coin found overseas gives a minimum claim about movement. It may have travelled through many transactions, been carried as a keepsake or been deposited long after minting. A cross on a coin indicates royal representation of belief. It cannot measure the convictions of every household.',
    ],
    lens: 'A distribution map combines at least three processes, including production, circulation and modern recovery. A blank area could result from any of them. Compare survey coverage before comparing counts.',
    prompt:
      'Two ports yield 40 and 10 coins. Excavators sampled 200 and 20 square metres respectively. Calculate densities. Give one reason the higher density need not mean greater trade.',
    sample:
      'The densities are 0.2 and 0.5 per square metre. The smaller trench could intersect a single hoard or a different occupation period, so it may overrepresent routine circulation.',
    question:
      'What does a change in the symbols on coins issued by an Aksumite ruler show most directly?',
    options: [
      'A change in official public imagery',
      'When most inhabitants adopted a new faith',
      'How far merchants could travel in a season',
    ],
    answer: 0,
    hints: {
      '1': 'A ruler can decide on a design without surveying subjects. Which people controlled the image?',
      '2': 'A coin could pass through many hands over a long period. Which event can its design document directly?',
    },
    reason:
      'The issuing authority controlled the design. Its survival says much less about private belief or the route the coin took.',
    sources: [
      {
        name: 'OpenStax · The Kingdoms of Aksum and Himyar',
        url: 'https://openstax.org/books/world-history-volume-1/pages/10-3-the-kingdoms-of-aksum-and-himyar',
      },
      {
        name: 'The Met · Ethiopia’s cultural heritage',
        url: 'https://www.metmuseum.org/essays/ethiopias-enduring-cultural-heritage',
      },
    ],
  },
]
