import type { Study } from './types.ts'

export const studies: Study[] = [
  {
    id: 'uruk',
    title: 'Why a city needs a memory',
    date: 'c. 3300 BCE',
    year: -3300,
    place: 'Uruk',
    coords: [45.64, 31.32],
    topic: 'Urban life',
    lead: 'At home you might remember who borrowed a jar. At Uruk, thousands of people relied on exchanges no one person could remember.',
    story: [
      'Uruk grew in the alluvial plain of southern Mesopotamia, in present-day Iraq. River channels carried water and goods. Grain was produced in surrounding fields, while timber and stone could come from far away. Large buildings, craft debris and standardised bowls survive together. Someone coordinated work across households, but the precise role of each institution remains debated.',
      'A bevelled-rim bowl is quick to recognise. Was it a ration vessel, a bread mould or both? Consider a test from a different place. At Shakhi Kora in northern Iraq, researchers analysed fats that survived in similar bowls and found evidence for meat. A single-purpose grain theory struggles with that result. The northern finds leave the contents of any particular bowl at Uruk open.',
    ],
    lens: 'As a city grows, coordination can become a harder problem than construction. A shared container reduces some arguments over quantities. It cannot tell you who had the authority to fill it.',
    prompt:
      'Sketch three flows linking a field, a storehouse and a workshop. Mark where a physical measure helps and where a witness would still be useful.',
    sample:
      'Grain travels to the store, rations travel to the workshop and repaired tools return to the field. A bowl can standardise portions. A witness might confirm delivery or challenge a disputed count.',
    question: 'What follows most securely from finding thousands of similar bowls at Uruk?',
    options: [
      'Workers received the same amount of food',
      'A single workshop supplied the city',
      'Production repeatedly followed a similar form',
    ],
    answer: 2,
    hints: {
      '0': 'Equal containers could hold different quantities, and one person could receive several. Start with what can be measured.',
      '1': 'Different workshops can follow the same pattern. What could you say without identifying the producer?',
    },
    reason:
      'Repeated forms support a production pattern. The recipients and uses need independent evidence.',
    sources: [
      {
        name: 'OpenStax · World History 1, §3.2 · Ancient Mesopotamia',
        url: 'https://openstax.org/books/world-history-volume-1/pages/3-2-ancient-mesopotamia',
        kind: 'Overview',
        supports: [1],
        note: 'Find Uruk on the map of Sumer. Relate its position to the text on irrigation and trade. A river route still needs people to manage delivery.',
      },
      {
        name: 'Perruchini et al. (2023) · Revealing invisible stews at Shakhi Kora',
        url: 'https://www.research.ed.ac.uk/en/publications/revealing-invisible-stews-new-results-of-organic-residue-analyses/',
        kind: 'Research',
        supports: [2],
        note: 'Read the abstract for the food traces and the site name. Could a bowl have served rations even if it held food other than grain?',
      },
    ],
  },
  {
    id: 'clay-accounts',
    title: 'Reading a clay account',
    date: 'c. 3100 – 2900 BCE',
    year: -3100,
    place: 'Southern Mesopotamia',
    coords: [45.9, 31.1],
    topic: 'Information systems',
    lead: 'A lump of clay small enough to hold in one hand can preserve a transaction for five thousand years.',
    story: [
      'Inspect tablet 1988.433.2 in the Met collection. Lines divide its surface into compartments containing signs and impressions. The museum suggests the grain is barley and emmer wheat. But there are no verbs here to tell us unambiguously whether the grain came in or went out. Even a perfect copy of every mark would leave a question about the transaction.',
      'Early scribes drew shapes and impressed numbers in soft clay. In later cuneiform a cut reed made characteristic wedges. Over time writing came to convey sounds, names and stories. For an early grain account a modern reader still needs to work out which quantity belongs to which commodity, which unit applies and which signs are damaged.',
    ],
    lens: 'A table needs both values and definitions. Keep the mark you saw separate from the value you assigned it, so a later reader can correct your interpretation without destroying the evidence.',
    prompt:
      'Design a record for a damaged grain entry. How would you distinguish a missing quantity from an uncertain direction of transfer? Show why a single “unknown” flag could mislead.',
    sample:
      'Keep the image, sign, commodity, amount, unit, direction and reasons for uncertainty. A missing numeral makes the amount unknown. A legible “5” can coexist with an unknown direction. Entering zero or a negative sign would invent evidence.',
    question: 'Why is zero a poor replacement for an unreadable quantity on a tablet?',
    options: [
      'Zero would be left out of a total',
      'Zero asserts a quantity the reader cannot establish',
      'A missing sign stands for the previous amount',
    ],
    answer: 1,
    hints: {
      '0': 'Omitting a missing amount can also give a misleading total. Ask what someone reading a zero would believe.',
      '2': 'Repetition is possible, but what evidence establishes the scribe’s intended quantity in that gap?',
    },
    reason:
      'An unknown value and a measured absence answer different questions. Keep the distinction through later calculations.',
    sources: [
      {
        name: 'The Met · Barley and emmer account, 1988.433.2',
        url: 'https://www.metmuseum.org/art/collection/search/327384',
        kind: 'Object',
        supports: [1],
        note: 'Compare the object title with the qualification in the description about missing verbs. Is “distribution” equally certain in both places?',
      },
      {
        name: 'OpenStax · World History 1, §3.2 · Ancient Mesopotamia',
        url: 'https://openstax.org/books/world-history-volume-1/pages/3-2-ancient-mesopotamia',
        kind: 'Overview',
        supports: [2],
        note: 'Locate the discussion of tokens and the emergence of writing. Distinguish the proposed developmental sequence from marks on this particular tablet.',
      },
    ],
  },
  {
    id: 'nile',
    title: 'Reading a floodplain',
    date: 'c. 3000 – 2400 BCE',
    year: -3000,
    place: 'Nile Valley',
    coords: [31.25, 29.9],
    topic: 'Water & power',
    lead: 'A river can leave fertile silt on a field and erase the boundary between two farms on the same day.',
    story: [
      'Before modern dams, the Nile rose seasonally as rain fell upstream. As water receded, cultivators used moist soil along the valley. A low flood could leave fields dry. A very high one could damage settlements and banks. The same river that watered fields carried boats loaded with grain.',
      'A puzzle survives on the Palermo Stone, a fragment of Egyptian royal annals. Below entries for successive years are measurements often interpreted as flood heights. That reading requires an argument. Even if a number records a flood, we still need to know where the level was taken. Neighbouring basins could receive different amounts of water.',
      'Imagine using one reading to set grain dues along the valley. A well-maintained bank in one village and a breach in another could make the same forecast accurate for one harvest and disastrous for the other.',
    ],
    lens: 'One gauge is a sample. Using its reading to set a tax for an entire valley assumes a relationship between water height and local output. Ask whose risk increases when the estimate is wrong.',
    prompt:
      'A gauge suggests a normal flood. One village reports a broken bank. Choose two independent checks before deciding how much grain to request.',
    sample:
      'Check the area actually inundated and compare a sample harvest with earlier local records. A second reading at the same gauge may improve precision without detecting a broken bank.',
    question: 'Why is one Nile flood reading insufficient for a local harvest estimate?',
    options: [
      'The peak reading sets a fixed yield for the region',
      'Water can reach different fields unevenly',
      'A second copy of the reading is needed',
    ],
    answer: 1,
    hints: {
      '0': 'That is an assumption about distribution. Imagine one field behind a blocked channel.',
      '2': 'Two copies can check transcription. Both would still describe conditions at a single location.',
    },
    reason:
      'A regional measurement must be connected to conditions at the field, including the state of local infrastructure.',
    sources: [
      {
        name: 'OpenStax · World History 1, §3.3 · Ancient Egypt',
        url: 'https://openstax.org/books/world-history-volume-1/pages/3-3-ancient-egypt',
        kind: 'Overview',
        supports: [1],
        note: 'Use the map of Upper and Lower Egypt to follow the river north. Compare the narrow valley with the delta before assuming one flood affected every field equally.',
      },
      {
        name: 'Shih-Wei Hsu (2010) · The Palermo Stone (PDF)',
        url: 'https://www.ancientportsantiques.com/wp-content/uploads/Documents/PLACES/Egypt-Libya/PalermoStone-Hsu2010.pdf#page=15',
        kind: 'Research',
        supports: [2],
        note: 'Look for the discussion of the annual measurements and Clagett’s interpretation. What information would establish the reference level?',
      },
    ],
  },
  {
    id: 'giza',
    title: 'Building at Giza',
    date: 'c. 2550 BCE',
    year: -2550,
    place: 'Giza',
    coords: [31.13, 29.98],
    topic: 'Project logistics',
    lead: 'A stone at the top of a pyramid first had to arrive at the bottom. The story of that journey is a history of work.',
    story: [
      'The pyramids at Giza were royal funerary monuments of Egypt’s Old Kingdom. How did stone reach the site? A papyrus found far away at Wadi al-Jarf on the Red Sea records the movements of a crew led by Merer. The journal describes loading limestone at Tura and travelling by boat to the pyramid complex of Khufu. The place where a document survives can differ from the route it describes.',
      'Near the pyramids, excavators have uncovered a settlement with evidence of large-scale food preparation. Together, the journal and the settlement reveal work that a photograph of finished masonry hides. The boat journeys tell us little about how crews raised blocks once ashore. Nor does one crew’s experience settle the conditions under which everyone worked.',
    ],
    lens: 'In a chain of operations the slowest sustained stage limits delivery. A hypothetical production rate can test whether a plan is internally plausible. It cannot establish that the plan was used.',
    prompt:
      'Suppose quarry crews prepare 90 blocks per day, boats deliver 60 and setters place 75. Estimate steady output after buffers fill. Which change would help first?',
    sample:
      'The chain delivers at most 60 per day. Increasing boat capacity to 80 would raise the limit to 75 at the setting stage. These teaching numbers describe no measured ancient schedule.',
    question: 'Which evidence would best show how building crews at Giza were provisioned?',
    options: [
      'Food remains and accounts in a workers’ settlement',
      'Tool wear in the nearest quarry',
      'An estimate of total labour hours',
    ],
    answer: 0,
    hints: {
      '1': 'Worn tools can indicate work and maintenance. Which traces would tell you what reached the crews at meals?',
      '2': 'Hours can indicate possible demand. What records or remains show the supplies that were actually provided?',
    },
    reason:
      'Food debris and ration records bear on provision. Geometry answers a different set of questions.',
    sources: [
      {
        name: 'Smithsonian Magazine · Merer’s journal and the Great Pyramid',
        url: 'https://www.smithsonianmag.com/history/ancient-egypt-shipping-mining-farming-economy-pyramids-180956619/',
        kind: 'Overview',
        supports: [1],
        note: 'Search for Tura in this account of the discovery. Separate details attributed to Merer’s journal from modern proposals about the harbour.',
      },
      {
        name: 'Ancient Egypt Research Associates · The Lost City of the Pyramid Builders',
        url: 'https://aeraweb.org/projects/lost-city/',
        kind: 'Research',
        supports: [2],
        note: 'Inspect the excavators’ account of the settlement. Which features support food production? Which would help date a building to a specific reign?',
      },
      {
        name: 'UNESCO · Memphis and its Necropolis',
        url: 'https://whc.unesco.org/en/list/86/',
        kind: 'Overview',
        note: 'Use the site description to locate the wider cemetery landscape. Its monuments cover more than one building campaign.',
      },
    ],
  },
  {
    id: 'indus',
    title: 'Drains beneath the streets',
    date: 'c. 2500 BCE',
    year: -2500,
    place: 'Mohenjo-daro',
    coords: [68.14, 27.33],
    topic: 'Public infrastructure',
    lead: 'What can a covered drain tell us about a city whose script remains undeciphered?',
    story: [
      'At Mohenjo-daro in the Indus valley, water from houses could pass through wall outlets into street drains. Builders fitted bricks closely, covered narrow channels with bricks and used stone slabs over wider spans. Along First Street, archaeologists found evidence of drain walls raised by adding more bricks. Drawing one final section hides a history of maintenance and reuse.',
      'Matching construction practices across many sites raise questions about shared knowledge, exchange and authority. Similar bricks could result from rules imposed by officials or habits spread by craftspeople. Without a secure reading of Indus inscriptions, naming a particular office responsible for streets would go beyond the evidence.',
    ],
    lens: 'A house drain works only if it meets the street channel at a compatible height. An interface can reveal coordination between builders even when the institution behind it is unknown.',
    prompt:
      'Draw three houses draining into a single street channel. Shade the homes affected by a blockage after the second junction and state your flow direction.',
    sample:
      'With flow from houses one to three, the first two risk backflow. The third joins downstream. This assumes no bypass and enough continued inflow to fill the blocked section.',
    question: 'What is a sound inference from aligned household and street drains?',
    options: [
      'The city had one central building authority',
      'Builders coordinated water paths across properties',
      'Households had equal access to clean water',
    ],
    answer: 1,
    hints: {
      '0': 'Neighbours could also agree on levels and connections. Which conclusion holds under either system?',
      '2': 'Drainage removes water. A common outlet tells you little about the quality or distribution of the supply.',
    },
    reason:
      'The joined channels preserve physical evidence of coordination. Their form does not identify the political arrangement.',
    sources: [
      {
        name: 'Harappa · Mohenjo-daro Street with Drains',
        url: 'https://www.harappa.com/blog/mohenjo-daro-street-drains',
        kind: 'Object',
        supports: [1],
        note: 'Use the street photograph and the discussion of First Street. Identify which details are visible and which rely on the excavator’s description.',
      },
      {
        name: 'OpenStax · World History 1, §3.4 · The Indus Valley Civilization',
        url: 'https://openstax.org/books/world-history-volume-1/pages/3-4-the-indus-valley-civilization',
        kind: 'Overview',
        supports: [2],
        note: 'Compare the features of Indus cities with the discussion of their script. How much can repeated building forms establish about political control?',
      },
      {
        name: 'UNESCO · Archaeological Ruins at Moenjodaro',
        url: 'https://whc.unesco.org/en/list/138/',
        kind: 'Overview',
        note: 'Compare the layout of the lower town with the elevated area. A site plan gives a different scale of evidence from a close-up of a drain.',
      },
    ],
  },
  {
    id: 'sixty',
    title: 'Calculating in sixties',
    date: 'c. 1800 BCE',
    year: -1800,
    place: 'Old Babylonian cities',
    coords: [44.42, 32.54],
    topic: 'Number systems',
    lead: 'Write the same two digits in two different positions and the quantity changes. Now remove the decimal point. What has the reader lost?',
    story: [
      'Look at tablet YBC 7289. A scribe drew a square, its diagonals and groups of signs. On one reading the side is 30. Along a diagonal the scribe put a number very close to the square root of two, the factor that turns a side into a diagonal. The diagram gives the numbers a job to do.',
      'In base sixty, shifting a group one place changes its value by a factor of sixty. We can write a pair of groups as 1,30 for one sixty and thirty units, or 1;30 for one unit and thirty sixtieths. The punctuation is modern. Reading an unmarked set of signs requires attention to the problem, units and reasonable magnitudes.',
    ],
    lens: 'Separating a value from its scale creates a portability problem. A number sent between programs or workshops needs a unit and a shared position for the fractional boundary.',
    prompt:
      'Read the groups 2 and 15 first as 2,15 and then as 2;15 in the modern notation above. Convert both to decimal. Which could be the side of a square with area just over 5 square units?',
    sample:
      'Two sixties plus fifteen gives 135. Two plus fifteen sixtieths gives 2.25. The ratio is 60. Since 2.25 × 2.25 = 5.0625, the area makes the second reading plausible.',
    question: 'In our modern base-sixty notation, what decimal value does 3;30 represent?',
    options: ['3.5', '3.3', '210'],
    answer: 0,
    hints: {
      '1': 'A decimal point would put the first fractional digit in tenths. What is the base here?',
      '2': 'You have treated the first group as sixties and the last as units. Move the place boundary left.',
    },
    reason: 'Thirty is half of sixty. The value 210 would put both groups on the whole-number side.',
    sources: [
      {
        name: 'NYU Institute for the Study of the Ancient World · YBC 7289',
        url: 'https://isaw.nyu.edu/exhibitions/before-pythagoras/items/ybc-7289/',
        kind: 'Object',
        supports: [1],
        note: 'Look at the obverse and check the catalogue’s question mark after the place. The exhibition title uses a much later name for the geometric relationship.',
      },
      {
        name: 'St. Lawrence University · Reading YBC 7289',
        url: 'https://myslu.stlawu.edu/~dmel/mesomath/tablets/YBC7289',
        kind: 'Research',
        supports: [1],
        note: 'Match the groups of signs to the drawing and the proposed coefficient. Try the alternative scale for the side and watch what happens to the ratio.',
      },
      {
        name: 'O’Connor & Robertson (2000) · Babylonian numerals',
        url: 'https://mathshistory.st-andrews.ac.uk/HistTopics/Babylonian_numerals/',
        kind: 'Method',
        supports: [2],
        note: 'Find the example with sexagesimal fractions. Notice how the same sequence takes several values when the position of the point changes.',
      },
    ],
  },
  {
    id: 'judgment',
    title: 'A king’s rules in stone',
    date: 'c. 1750 BCE',
    year: -1750,
    place: 'Babylon',
    coords: [44.42, 32.54],
    topic: 'Law & authority',
    lead: 'A tall stone shows a king facing a seated god. Below the image are lines of decisions. How much can they tell us about a day in court?',
    story: [
      'Hammurabi ruled Babylon in the eighteenth century BCE. At the top of his stone monument the king stands before Shamash, a sun god associated with justice. Below, inscribed cases concern households, property, injuries and work. The scene invites a viewer to connect royal authority with a divine source of justice.',
      'Compare the building cases now numbered 229 and 232. One concerns the death of the house owner, the other the loss of goods. The consequences for the builder differ sharply. A reader can reconstruct a rule about responsibility from these cases. To learn how often houses collapsed or how judges handled disputes, we would need trial records, contracts or letters.',
    ],
    lens: 'An if–then rule hides choices about whose losses count and how facts are established. Translating a rule into a decision tree can reveal its assumptions. It does not turn a royal ideal into an observed outcome.',
    prompt:
      'Draw a builder-liability rule with three inputs. Name one input a court would have to investigate and a document that could help.',
    sample:
      'Use responsibility for construction, kind of damage and identity of the injured person. A contract could help establish who built the house, while witnesses might contest why it failed.',
    question: 'Which claim does Hammurabi’s monument support most directly?',
    options: [
      'How a ruler publicly represented justice',
      'How often buildings collapsed in a year',
      'How a local court settled a specific dispute',
    ],
    answer: 0,
    hints: {
      '1': 'A rule can anticipate a rare event. What kind of record would give you a count of incidents?',
      '2': 'A ruling in a case would help here. The inscription sets out what ought to happen.',
    },
    reason:
      'A prescriptive monument records an ideal and categories of judgment. Counts and consistent enforcement need other records.',
    sources: [
      {
        name: 'Musée du Louvre · The Code of Hammurabi',
        url: 'https://www.louvre.fr/en/the-code-of-hammurabi',
        kind: 'Object',
        supports: [1],
        note: 'Inspect the relief above the inscription. Compare the curator’s identification of Shamash with what is directly visible on the stone.',
      },
      {
        name: 'Hammurabi · Building cases 229–233, translated by L. W. King (Yale)',
        url: 'https://avalon.law.yale.edu/ancient/hamcode.asp',
        kind: 'Document',
        supports: [2],
        note: 'Find cases 229–233. Compare the injuries, losses and remedies. King’s English wording is one historical translation of the Akkadian text.',
      },
    ],
  },
  {
    id: 'oracle-bones',
    title: 'Questions preserved in bone',
    date: 'c. 1250 – 1046 BCE',
    year: -1200,
    place: 'Anyang',
    coords: [114.32, 36.12],
    topic: 'Archives',
    lead: 'A ruler asks about rain. A diviner applies heat to a prepared bone. Which parts of the exchange can survive?',
    story: [
      'At late Shang centres in what is now northern China, specialists used animal shoulder blades and turtle shells in divination. Heat produced cracks that people interpreted. Inscriptions could record a date, a charge put to the diviner, a prediction and sometimes what followed. These objects preserve early evidence for writing in China.',
      'In an inscription about Lady Hao giving birth, the diviner puts forward a favourable outcome. The king reads the cracks and discusses possible days. A later entry records the birth of a girl and judges the outcome unfavourably. That judgement tells us about values at court. It cannot tell us how Lady Hao herself felt.',
      'The surviving bones cannot tell us how many questions went unrecorded. Even among surviving examples, missing outcomes complicate any comparison of predictions. Who could order a record, and who could decide what counted as success?',
    ],
    lens: 'An archive of forecasts may record outcomes selectively. Before estimating accuracy, ask how cases entered the archive and whether verification was equally likely after a success and a failure.',
    prompt:
      'Of 100 fictional predictions, 30 have recorded outcomes and 24 of those agree. Give the observed agreement and extreme bounds for the complete set.',
    sample:
      'The verified subset agrees in 24 of 30 cases, or 80%. If all missing outcomes disagree the total is 24%. If all agree it reaches 94%. Neither extreme is an estimate of actual Shang practice.',
    question:
      'Only 30 of 100 predictions have known outcomes. Of those, 80% agree. Why might that rate mislead us?',
    options: [
      'Recording an outcome might depend on the result',
      'Unrecorded outcomes count as unsuccessful',
      'Agreement should use 24 divided by 100',
    ],
    answer: 0,
    hints: {
      '1': 'That gives a lower bound. A missing entry could conceal either a success or a failure.',
      '2': 'This counts only confirmed successes in the full set. Why could the actual number of successes be higher?',
    },
    reason:
      'Selective follow-up can bias a measured rate even when every recorded case is read correctly.',
    sources: [
      {
        name: 'OpenStax · World History 1, §5.1 · Ancient China',
        url: 'https://openstax.org/books/world-history-volume-1/pages/5-1-ancient-china',
        kind: 'Overview',
        supports: [1],
        note: 'Find the illustrated oracle bone and the explanation of ancestor rituals. Ask how the surviving records came to centre on the court.',
      },
      {
        name: 'Columbia University · Late Shang inscriptions on childbearing, 15A–B (PDF)',
        url: 'https://afe.easia.columbia.edu/ps/cup/oracle_bone_childbearing.pdf#page=1',
        kind: 'Document',
        supports: [2],
        note: 'Read 15A before comparing 15B. Mark when the statement changes from a forecast to a report. Treat the value judgement as part of the evidence.',
      },
    ],
  },
]
