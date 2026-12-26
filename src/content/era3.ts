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
      'One route through the Achaemenid Persian Empire linked Sardis in Anatolia with Susa in present-day Iran. In Book 5 of his Histories, the Greek writer Herodotus counts stages, gives distances and notes river crossings. A ferry belongs on his map just as much as a stretch of road. Who kept boats and supplies ready?',
      'In Book 8 he tells a different story. Xerxes sends news of a setback. Riders and horses wait at intervals, and each messenger passes the dispatch to the next. Herodotus admires their speed and compares the handovers with a torch race. This account of royal communication gives us no timetable for a trader moving baggage and paying for fodder.',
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
        name: 'Herodotus · Histories 5.52, translated by G. C. Macaulay',
        url: 'https://lexundria.com/hdt/5.52/mcly',
        kind: 'Document',
        supports: [1],
        note: 'Locate the gates and river crossings. Which travel delays could still occur even with regularly spaced stations?',
      },
      {
        name: 'Herodotus · Histories 8.98, translated by G. C. Macaulay',
        url: 'https://lexundria.com/hdt/8.98/mcly',
        kind: 'Document',
        supports: [2],
        note: 'Start with the news Xerxes wants carried. Separate the handover procedure from the narrator’s praise for the service.',
      },
      {
        name: 'OpenStax · World History 1, §4.3 · The Persian Empire',
        url: 'https://openstax.org/books/world-history-volume-1/pages/4-3-the-persian-empire',
        kind: 'Overview',
        note: 'Find Sardis and Susa in the account of the empire. How does the royal road fit into a larger system of provincial rule?',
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
      'In fifth-century BCE Athens, adult male citizens could attend the Assembly and vote on public business. Other bodies did different work. Jurors heard cases and many offices were assigned by lot. A later text, the Athenian Constitution, credits Pericles with introducing pay for jury service. That is a claim about juries. It would take separate evidence to date payment for attending the Assembly.',
      'Women, enslaved people and resident foreigners had no Assembly vote. Even among eligible citizens, distance and wages lost by leaving work could affect attendance. A public record that the people decided something invites three questions. Who was eligible? Who turned up? Who actually voted?',
    ],
    lens: 'Before evaluating a voting system, define its population. A fair lottery among registered people cannot correct exclusions in the register or guarantee attendance after selection.',
    prompt:
      'In an imagined town of 1,000 adults, 250 are eligible. All 150 attendees vote and 90 support a motion. Calculate support among voters, eligible adults and all adults. What would an abstention change?',
    sample:
      'The recorded yes votes represent 60% of voters, 36% of eligible adults and 9% of all adults. If one opponent instead abstained, the yes share of votes cast would rise to 90/149, about 60.4%. The other two shares would stay fixed.',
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
        name: 'Athenian Constitution · Part 27, translated by F. G. Kenyon (MIT)',
        url: 'https://classics.mit.edu/Aristotle/athenian_const.2.2.html',
        kind: 'Document',
        supports: [1],
        note: 'In part 27, identify the action attributed to Pericles. Distinguish the author’s account of his motives from evidence for the payment itself.',
      },
      {
        name: 'OpenStax · World History 1, §6.2 · Ancient Greece',
        url: 'https://openstax.org/books/world-history-volume-1/pages/6-2-ancient-greece',
        kind: 'Overview',
        supports: [2],
        note: 'Read the section on Athenian democracy after Solon and Cleisthenes. Check which body made decisions and whose exclusion an attendance figure would hide.',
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
      'In Major Rock Edict XIII, the Mauryan ruler Ashoka describes the conquest of Kalinga, regrets killing and deportation, and recognises the suffering of people who lost relatives. Read on. In the same edict the ruler reminds forest communities of his power to punish. What kind of peace can a king announce while keeping that threat?',
      'Other inscriptions travelled across languages as well as territory. At Kandahar, in what is now Afghanistan, one inscription presents a royal message in both Greek and Aramaic. It is a separate text. Language choice tells us something about the audiences the court imagined. Hearing, interpreting and accepting a proclamation were further steps.',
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
        name: 'Ashoka · Major Rock Edict XIII, translated by S. Dhammika',
        url: 'https://www.livius.org/sources/content/ashoka-s-rock-edicts',
        kind: 'Document',
        supports: [1],
        note: 'Find [13] and follow the shift in audience from those affected by conquest to people in the forests. Treat the casualty totals as royal claims.',
      },
      {
        name: 'Livius · Alexandria in Arachosia (Kandahar)',
        url: 'https://www.livius.org/articles/place/alexandria-in-arachosia-kandahar',
        kind: 'Overview',
        supports: [2],
        note: 'Find the reference to the two inscriptions under Mauryan rule. Note which is bilingual and avoid treating every edict as a copy of the same message.',
      },
      {
        name: 'OpenStax · World History 1, §5.4 · Vedic India to the Fall of the Maurya Empire',
        url: 'https://openstax.org/books/world-history-volume-1/pages/5-4-vedic-india-to-the-fall-of-the-maurya-empire',
        kind: 'Overview',
        note: 'Use the Mauryan section to place Kalinga in the sequence of conquests. Compare a modern explanation of the war with the ruler’s account.',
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
      'Consider a later piece of evidence. A bronze ladle in the Smithsonian teaching collection carries an inscription referring to a government measure. It belongs to the Han dynasty, which followed the Qin. It shows how a standard could be attached to a utensil. It cannot prove that a village market adopted the Qin standard in 221 BCE.',
      'A decree can travel faster than replacement weights. A workshop might use an older measure for years. To find uneven adoption, compare dated objects from different places and measure their actual capacities.',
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
        name: 'OpenStax · World History 1, §5.1 · Ancient China',
        url: 'https://openstax.org/books/world-history-volume-1/pages/5-1-ancient-china',
        kind: 'Overview',
        supports: [1],
        note: 'Find Ying Zheng’s conquests and the reforms associated with the First Emperor. Separate the geographical scope of his rule from evidence of local compliance.',
      },
      {
        name: 'Smithsonian National Museum of Asian Art · Han ladle, RLS1997.48.827',
        url: 'https://asia.si.edu/education/educator-resources/teaching-china-with-the-smithsonian/explore-by-object/ladle/',
        kind: 'Object',
        supports: [2],
        note: 'Read the inscription and date together. Which details come from the characters on the vessel? Which come from the museum’s explanation of earlier standards?',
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
      'Roman builders carried spring water from near Uzès about 50 kilometres towards Nîmes in southern Gaul. The Pont du Gard site guide gives an average fall of about 25 centimetres per kilometre. At the Gardon valley, three tiers of arches held the water channel high enough to continue on the other side. The bridge occupied only a small part of the route.',
      'Gravity supplied the energy. Surveyors needed a route with a gentle overall descent, builders needed stable supports and workers had to clear deposits and repair leaks. The spectacular bridge survives better than the daily labour of maintenance. A city receiving water still had to decide how to distribute it among different users.',
      'Try a different sketch from the opening film. Draw a short section with a level bed and water deeper at the entrance than at the exit. Water can flow across this stretch as its depth changes. The film assumes uniform flow in a constant channel, where depth and speed stay the same along the route.',
    ],
    lens: 'Dividing total fall by route length gives an average slope. Local gradients can vary widely. Flow also depends on water depth, channel shape and friction. The lab measures fall and illustrates construction without predicting a discharge.',
    prompt:
      'For the lab, use a rounded total fall of 12 metres over 50 kilometres. What fall would that imply over 200 metres? Compare it with the site guide’s 25 cm per kilometre. Why survey that stretch separately?',
    sample:
      '12 ÷ 50 = 0.24 m per kilometre. A 200 m reach loses 4.8 cm at that rate, against 5 cm using the guide’s average. Rounding the inputs changes the estimate. Neither average tells us the local gradient.',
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
        name: 'Pont du Gard · The monument',
        url: 'https://pontdugard.fr/en/discover/monument',
        kind: 'Overview',
        supports: [1, 2],
        note: 'Find Uzès and the mean gradient. Check the units carefully. The height of the arcade and the fall along the watercourse are different measurements.',
      },
      {
        name: 'UNESCO · Pont du Gard (Roman Aqueduct)',
        url: 'https://whc.unesco.org/en/list/344/',
        kind: 'Overview',
        supports: [1],
        note: 'Read the bridge description and sketch its tiers. Which measurements describe the crossing alone?',
      },
      {
        name: 'Caltech · Surface Profiles for Steady Channel Flow, §3.3 (PDF)',
        url: 'https://www.its.caltech.edu/~ce112/chapter3text.pdf#page=5',
        kind: 'Method',
        supports: [3],
        note: 'Read §3.3 on p. 5. Compare H2 and H3 under “Horizontal” in table 3.1 on p. 7. How can water depth change along a level stretch?',
      },
    ],
  },
  {
    id: 'rome-labour',
    title: 'The labour a monument conceals',
    date: '2nd century CE',
    year: 150,
    place: 'Rome and South Shields',
    coords: [-1.43, 54.99],
    topic: 'Slavery & work',
    lead: 'A dedication names the person who paid for a building. Does that tell us who built it?',
    story: [
      'The Roman economy depended heavily on enslaved labour alongside free, paid and other forms of work. Enslaved people worked in households, agriculture, mines, workshops and administration. Circumstances varied greatly. The common feature was the power of an owner to control another person, including through sale and violence.',
      'What can one dedication reveal? At South Shields in Roman Britain, Barates of Palmyra commemorated Regina, identifying her in Latin as his freedwoman and wife. The monument also bears a Palmyrene inscription. Her legal status appears in a record someone else commissioned. We cannot recover from it her view of the relationship, her daily tasks or the terms on which the stonecutter worked.',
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
        name: 'OpenStax · World History 1, §7.2 · Slavery in the Roman Empire',
        url: 'https://openstax.org/books/world-history-volume-1/pages/7-2-slavery-in-the-roman-empire',
        kind: 'Overview',
        supports: [1],
        note: 'Compare work in households and other settings. Which claims describe a legal condition and which depend on a person’s occupation?',
      },
      {
        name: 'Roman Inscriptions of Britain · Regina’s memorial, RIB 1065',
        url: 'https://romaninscriptionsofbritain.org/inscriptions/1065',
        kind: 'Document',
        supports: [2],
        note: 'Compare the translation, commentary and the two languages on the monument. Separate the words of commemoration from later inferences about the people.',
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
      'At Tikal in present-day Guatemala, a monument called Stela 29 carries a date scholars correlate with 292 CE and a portrait thought to show a ruler. The sculptor did not carve “292 CE”. To turn an inscription into that label we need both an understanding of Maya units and a way to align two calendars.',
      'A 260-day ritual cycle and a 365-day calendar return to the same pairing after 18,980 days. Check by multiplying 260 by 73 and 365 by 52. This Calendar Round repeats. The Long Count can distinguish events separated by an entire round by counting from a reference point.',
      'Twenty days form a winal, also written uinal. Eighteen winals form a tun of 360 days. Twenty tuns make a k’atun. A single change in multiplier matters. Maya communities today maintain living calendar traditions whose practices vary by place.',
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
        name: 'The Met · Tikal, Stone Sculpture',
        url: 'https://www.metmuseum.org/essays/tikal-stone-sculpture',
        kind: 'Overview',
        supports: [1],
        note: 'Find Stela 29. Compare how the author reports the date with the degree of confidence in the identity of the figure.',
      },
      {
        name: 'Smithsonian National Museum of the American Indian · The Calendar System',
        url: 'https://maya.nmai.si.edu/calendar/calendar-system',
        kind: 'Method',
        supports: [2, 3],
        note: 'Follow the Calendar Round and Long Count explanations. Locate the change from twenty to eighteen and check the length of a tun.',
      },
      {
        name: 'Smithsonian · Maya calendar converter',
        url: 'https://maya.nmai.si.edu/calendar/maya-calendar-converter',
        kind: 'Method',
        note: 'Enter two successive days, then compare how the display labels the cycles with the names in the lesson. A conversion tool makes a choice about alignment.',
      },
      {
        name: 'OpenStax · World History 1, §8.2 · Early Cultures and Civilizations in the Americas',
        url: 'https://openstax.org/books/world-history-volume-1/pages/8-2-early-cultures-and-civilizations-in-the-americas',
        kind: 'Overview',
        note: 'Find the discussion of the 2012 prediction. Explain why reaching a calendar boundary cannot by itself predict an event.',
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
      'The kingdom of Aksum linked the highlands of present-day Ethiopia and Eritrea to Red Sea trade through Adulis. Its rulers issued coins in several metals. Think of two people examining the same coin. A merchant might first check the weight. A historian might ask whose authority the symbols invoke.',
      'A crescent and disc appear on early issues. Under King Ezana, after his conversion to Christianity in the fourth century, a cross appears on royal coinage. A change in the king’s imagery cannot measure the convictions of every household. Nor does a coin found overseas reveal a single direct voyage. It may have changed hands many times or been deposited long after minting.',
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
        name: 'OpenStax · World History 1, §10.3 · The Kingdoms of Aksum and Himyar',
        url: 'https://openstax.org/books/world-history-volume-1/pages/10-3-the-kingdoms-of-aksum-and-himyar',
        kind: 'Overview',
        supports: [1],
        note: 'Find Adulis and Aksum in the account of Red Sea commerce. Distinguish the location of the port from the political centre.',
      },
      {
        name: 'Smarthistory · Aksumite coins, British Museum collection',
        url: 'https://smarthistory.org/aksumite-coins/',
        kind: 'Object',
        supports: [2],
        note: 'Read the captions before comparing the crescent and disc with the cross. Check whether the two examples belong to the same ruler and metal.',
      },
    ],
  },
]
