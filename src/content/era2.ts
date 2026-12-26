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
      'Find Uruk on the map of southern Mesopotamia. The city sits among other settlements on a plain built from river deposits. Water carries fine soil and makes farming possible. It also moves. A channel can silt up, a bank can break, and water taken upstream can leave less for someone farther down. To keep fields productive, people need to know when to open a channel and who will clear it.',
      'A field belongs in the history of a pottery workshop. The person shaping a bowl may spend the day working clay instead of harvesting grain. Someone else must produce food, and the workshop needs a way to obtain it. A family could exchange finished vessels directly for grain. An institution could also collect grain from several households and distribute portions to workers. Both arrangements can leave similar pots behind.',
      'By the end of the fourth millennium BCE, one reconstruction puts Uruk’s population as high as 50,000. A precise count would be hard even for a visitor to the city. Archaeologists can estimate the area occupied, then propose a density. At 100 residents per hectare, an illustrative 200 hectares would hold 20,000 people. Doubling the density doubles the estimate without changing a single line on the map.',
      'Look beyond the city boundary. Villages and smaller towns could deliver goods to Uruk while maintaining their own workshops. A large population helps explain why records of deliveries would be valuable. It also creates problems of responsibility. If a boat arrives short of its expected load, the people at the landing need a way to distinguish a short shipment from a loss on the journey.',
      'The Shakhi Kora researchers sampled ten bowls, mostly near their bases. They compared the chemical traces of fats with evidence about the sources of those fats. A vessel can absorb material from successive uses. Plant foods may also leave less detectable fat than meat. A bowl with animal residues could have held a mixed dish, or several meals. The important result for a history of rations is that a familiar shape does not guarantee a single content.',
    ],
    headings: {
      '3': 'The village behind the city',
      '5': 'Counting residents',
      '7': 'One bowl, several possible meals',
    },
    workshop: {
      title: 'How many bowls are enough?',
      setup:
        'A fictional workshop has 24 workers. Each receives two portions daily. All bowls return each evening, but one in six is unusable the next morning. The workers must all eat at the same time.',
      task: 'Find the opening stock for one day, then the replacements needed for a second day. Now allow bowls to be washed and reused between the two meals. State what an excavated stack of 48 bowls could establish.',
      hint: 'Think about how many people need a bowl at once. The loss applies to bowls, not meals.',
      solution:
        'With a separate bowl for each portion, the workshop needs 48. Eight will need replacing. With one bowl per worker reused for the two meals, it needs 24 and four replacements. A stack of 48 alone cannot distinguish the arrangements. To estimate how many people were fed I would look for serving areas, wear and records of portions.',
    },
    returnVisit: {
      title: 'The busiest day in the storehouse',
      notes: [
        {
          source: 1,
          text: 'Uruk’s urban population depended on connections with its surroundings. The quantity a store could hold is a measure of capacity. It gives no direct count of how many days that store was full or how many households were entitled to draw on it.',
        },
        {
          source: 2,
          text: 'At Giza, a town near the pyramids had craftspeople, workers and people who supplied them with food. The excavation account describes a changing supply route. Boats could bring materials close to the settlement during the Nile flood. At other times goods had to travel overland. Delivery frequency can change the need for storage even if workers eat the same daily ration.',
        },
      ],
      task: 'Sketch two possible weeks for an imaginary store. One supplies 40 daily portions for seven days. The other supplies 20 for five days and 90 on each of the last two days. Give a manager one reason to care about the difference and an archaeologist one way to test for it.',
      example:
        'Both weeks use 280 portions. The second requires a way to distribute more than twice as much food on the busiest day. A store with space for 280 could serve either pattern. I would compare dated short-term accommodation with signs of repeated use in kitchens and look for a delivery account. A large building alone cannot tell us whether peak demand was brief.',
    },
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
        supports: [1, 3, 4, 5, 6],
        note: 'Find Uruk on the map of Sumer. Relate its position to the text on irrigation and trade. A river route still needs people to manage delivery.',
      },
      {
        name: 'Perruchini et al. (2023) · Revealing invisible stews at Shakhi Kora',
        url: 'https://www.research.ed.ac.uk/en/publications/revealing-invisible-stews-new-results-of-organic-residue-analyses/',
        kind: 'Research',
        supports: [2, 7],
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
      'Suppose a household delivers five measures of grain. The receiver wants a record that can survive a dispute weeks later. One proposal about the origins of writing begins with clay tokens. Archaeologist Denise Schmandt-Besserat argued that a token could represent a particular quantity of goods. Several tokens could be enclosed in a clay envelope. Impressions on the outside would let a reader inspect the contents without breaking the seal.',
      'Follow the change in the task. Loose tokens can be moved from one pile to another. An envelope holds a set together. A flat tablet can carry a record of several entries side by side. Each method helps with a different problem. The token explanation is a historical hypothesis. The presence of impressions on a later tablet does not by itself establish the steps that led to its invention.',
      'Turn to the photograph of the Met’s account. Pick a compartment and trace its boundary. Does a mark end at the line, cross it or sit entirely inside? When recording an impression, distinguish a clear edge from a shadow cast by the lighting. A second photograph from a different angle can help. The first stage of a transcription is to preserve the arrangement that a reader might later need to question.',
      'Now compare the title with the description. The title names a distribution. In the description, the museum also considers deliveries and explains the difficulty posed by the missing verbs. The distinction matters to anyone calculating a balance. The same quantity of barley could raise or lower a store’s stock. A precise numeral cannot resolve a question about the direction of movement.',
      'Cuneiform eventually served many purposes. A contract could preserve the terms of a sale. A receipt could record a payment. A story or ritual could also be written down. Reading an early administrative tablet through the conventions of a later literary text would risk giving the marks meanings they acquired long after the account was made. The date of each comparison belongs beside the proposed reading.',
    ],
    headings: {
      '3': 'How a transaction acquires a surface',
      '5': 'Read the clay before the translation',
      '7': 'Beyond a single account',
    },
    workshop: {
      title: 'Reconcile a disputed entry',
      setup:
        'In a fictional store, a tally starts at 18 measures. One receipt records 7 measures arriving. A second mark clearly records 5, with no direction. A witness reports a closing count of 20. A classmate proposes entering the mark as a withdrawal.',
      task: 'Compute the two possible balances. Record what the witness adds. Describe a situation in which this evidence would still permit a delivery of five.',
      hint: 'Write the account once with a plus sign and once with a minus sign. Check which assumption about other movements you are making.',
      solution:
        'A delivery gives 30 and a withdrawal gives 20. The witness favours a withdrawal if the count is reliable and no other movement occurred. A delivery followed by a separate loss of ten would also leave 20. I would keep the legible quantity, the uncertain direction and the witness’s report in separate fields. The proposed interpretation can be revised later.',
    },
    returnVisit: {
      title: 'A blank with a history',
      notes: [
        {
          source: 1,
          text: 'A reader of a clay record can encounter a blank because the surface broke away, because the scribe left a space or because the entry never required a particular kind of information. Those explanations have different consequences for a total. A photograph may reveal damage, while a comparison with other accounts may reveal a convention.',
        },
        {
          source: 2,
          text: 'The instructions for the 1890 United States census distinguish two situations explicitly. An X marks a question that does not apply. An equals sign can indicate an answer the enumerator could not obtain after trying. A blank could indicate an omission. A computer that converts each sign into an empty cell discards the reason the figure is missing.',
        },
      ],
      task: 'A clerk imports six entries into a table. They read 4, 0, X, =, blank and 2. Report the total of known values and the number of applicable questions that have numerical answers. Explain how to handle the blank and design a place to keep the original mark.',
      example:
        'The known total is six from three numerical answers, including zero. I would exclude X from the count of applicable questions. The equals sign brings the known applicable count to four. I would flag the blank for review because its status is unresolved. I would save a transcription, a link to the record and separate fields for value, applicability and reason for absence.',
    },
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
        supports: [1, 5, 6],
        note: 'Compare the object title with the qualification in the description about missing verbs. Is “distribution” equally certain in both places?',
      },
      {
        name: 'OpenStax · World History 1, §3.2 · Ancient Mesopotamia',
        url: 'https://openstax.org/books/world-history-volume-1/pages/3-2-ancient-mesopotamia',
        kind: 'Overview',
        supports: [2, 3, 4, 7],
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
      'Start with a map. The Nile travels north to the Mediterranean. Upper Egypt lies to the south, upriver, where a relatively narrow strip of cultivated land follows the valley. Lower Egypt includes the delta, where the river divides. The names make sense from the water’s point of view. A boat travelling downstream could carry goods from the valley to the branches of the delta.',
      'Communities in the valley and delta had long histories before a single monarchy brought the regions together around the beginning of the third millennium BCE. Fishing and cultivation provided different ways to use the river. A farmer needed water at the right time and in the right place. A ruler collecting grain needed a way to compare fields separated by considerable distances.',
      'The Palermo Stone preserves part of a record of royal years. Follow one row across the stone. Individual compartments identify events that distinguish one year from another. A ceremony, a royal birth or the appearance of a ruler could supply a name for the year. Measurements at the bottom of the spaces involve units such as cubits, palms and fingers. They are commonly read as records of Nile levels.',
      'Look at the sequence reproduced by Shih-Wei Hsu on printed page 82. In one series the first year has a height of six cubits. The third has four cubits and one palm. The fourth and fifth each have five cubits, five palms and one finger. The second year in that extract has no height. A column of figures seems orderly until you try to say what each missing or repeated value means.',
      'One interpretation connects the figures with the maximum annual flood and with estimates of future harvests. Another discussion links them to royal ceremonies. Hsu also raises the question of whether the figures record actual observations. A reader would want to know the location, the zero of the scale, the date of measurement and how the figures reached the annals. No arithmetic on the published values can supply those details.',
    ],
    headings: {
      '4': 'Which way is up?',
      '6': 'How to read a year on stone',
      '8': 'What did the level measure?',
    },
    workshop: {
      title: 'A missing year',
      setup:
        'Take the seven-year extract in Hsu’s example. The recorded heights in order are 6 cubits, a gap, 4 cubits and 1 palm, 5 cubits and 5 palms and 1 finger twice, 5 cubits and 1 palm, and 5 cubits. Work with the entries as written.',
      task: 'How many reported years reach at least five cubits? Give the fraction among years with readings and the range possible for the full seven years. Should the two entries with the same height become one row?',
      hint: 'Compare the whole cubits first. The missing year could fall on either side of the threshold.',
      solution:
        'Five of the six reported years reach the threshold. Over all seven, the fraction could be 5/7 or 6/7 depending on the missing value. The repeated measurements belong to different years. I would keep both, flag the missing height and describe the result as a count of entries in this extract. A prediction about fields would require observations of local flooding.',
    },
    returnVisit: {
      title: 'The cost of a late report',
      notes: [
        {
          source: 2,
          text: 'A figure recorded in a royal annal can tell a later reader about a year. It would be of little help to a storekeeper making a decision before the flood recedes. An observation made nearby could arrive soon enough to affect a withdrawal even when an upstream figure was more precise.',
        },
        {
          source: 1,
          text: 'On parts of the Indian Ocean, merchants could travel with favourable winds in one season and wait for the return winds of another. A delayed message about a cargo could arrive after the ship had sailed. Waiting for more information might mean waiting for the next crossing.',
        },
      ],
      task: 'Consider two fictional decisions. A store has 30 measures and households need six each day. The next report arrives in four days. A vessel leaves in two days and the next sailing is in six weeks. A price report will reach the port in three days. Give one decision that can wait and one that cannot.',
      example:
        'The store can meet four days of need with 24 measures, leaving six. I would issue daily portions and defer a larger commitment until the report arrives. The price report misses the sailing. A merchant might send part of a cargo now and hold the rest if storage is available. The decision depends on how much the goods could lose in value during the wait.',
    },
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
        supports: [1, 4, 5],
        note: 'Use the map of Upper and Lower Egypt to follow the river north. Compare the narrow valley with the delta before assuming one flood affected every field equally.',
      },
      {
        name: 'Shih-Wei Hsu (2010) · The Palermo Stone (PDF)',
        url: 'https://www.ancientportsantiques.com/wp-content/uploads/Documents/PLACES/Egypt-Libya/PalermoStone-Hsu2010.pdf#page=15',
        kind: 'Research',
        supports: [2, 6, 7, 8],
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
      'Find three places on a map. Tura and Giza lie near modern Cairo, on opposite sides of the Nile. Wadi al-Jarf is much farther east, on the Red Sea. A line joining the quarry to the papyrus findspot would tell a misleading story about the cargo. The journal survived in a harbour complex used for boats, far from the site of the building work it describes.',
      'Merer accounted for time in half-day intervals. The report of a stop at Tura, loading stone and travelling towards Giza turns a general statement about transport into a sequence of actions. It gives us a named official and a crew who could be held responsible for a delivery. The entries relate to a late part of Khufu’s reign. A single surviving journal cannot stand for every year of construction.',
      'Excavations south of the Sphinx exposed a settlement extending over seven hectares. Its workers needed tools, shelter and food. Others made objects for the temples and the equipment used to work on the monuments. Following a shipment of stone through the site means asking who repaired a tool, baked bread or unloaded a boat. A delay in any of those jobs could affect the crew at the building face.',
      'The excavators associate this town with the work of several kings of the Fourth Dynasty. They express more caution about its connection to Khufu than to the later projects of Khafre and Menkaure. That is an important distinction. A nearby bakery offers evidence for provisioning in the area. Dating it to the particular months described by Merer would require a closer match between the records.',
      'Tura limestone supplied fine outer casing for pyramids. A record of moving it by water helps explain one part of the finished surface. It leaves the actual lifting operation open. A proposed method for raising stone has to account for working space, slopes, tools and the ability to place a block accurately. A transport record can constrain a reconstruction even when it gives no instructions for the lift.',
    ],
    headings: {
      '3': 'The journey of a document',
      '5': 'A settlement beside the pyramids',
      '7': 'From delivery to placement',
    },
    workshop: {
      title: 'When does the landing run dry?',
      setup:
        'In a fictional six-day schedule, setters need 12 blocks each day. Boats deliver 24 blocks at the start of days 1, 3 and 5. The landing starts empty. One shipment, due on day 3, is delayed until the start of day 4.',
      task: 'Track the closing stock on each day. How much work is lost if the setters cannot make up missed days? What reserve at the start would prevent the interruption?',
      hint: 'Write down the arrival before subtracting the day’s work. Record a shortage separately from stock.',
      solution:
        'With no delay the stock alternates between 12 and zero. With the delay it closes at 12, 0, 0, 12, 24 and 12. The setters miss 12 placements on day 3 and finish with 12 unused blocks. Starting with a reserve of 12 would cover the missed delivery. The total delivered is identical in both schedules.',
    },
    returnVisit: {
      title: 'Whose work does a total measure?',
      notes: [
        {
          source: 1,
          text: 'Merer’s journal follows the movement of stone through a schedule of work. It makes a crew visible as a unit. To understand an individual’s working day, a historian would need information about how labour was divided, how long particular tasks took and the conditions under which people performed them.',
        },
        {
          source: 2,
          text: 'A railway payroll can give names and amounts. Connie Young Yu compares a Central Pacific sheet with descendants’ accounts. Payment through a crew leader can leave other workers invisible on the page. Read the payroll as a record of disbursement, then ask how far it can serve as a count of workers.',
        },
      ],
      task: 'Compare a fictional rise from 60 to 75 blocks moved daily with a rise from 60 to 75 metres of track laid daily. In both cases the crew grew from 10 to 15 people. Calculate output per person. Write a question about conditions that neither total can answer.',
      example:
        'Both examples show a rise in output of 25% and a fall from six to five units per person. The units have different meanings. I would ask how many hours each person worked and whether workers could refuse a dangerous task. For Giza I would look for evidence about provisions and injuries. For the railway I would compare accounts from workers or their families with the payroll.',
    },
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
        supports: [1, 3, 4, 7],
        note: 'Search for Tura in this account of the discovery. Separate details attributed to Merer’s journal from modern proposals about the harbour.',
      },
      {
        name: 'Ancient Egypt Research Associates · The Lost City of the Pyramid Builders',
        url: 'https://aeraweb.org/projects/lost-city/',
        kind: 'Research',
        supports: [2, 5, 6, 7],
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
      'Start at the scale of a courtyard. Some houses at Mohenjo-daro had rooms arranged around an open space, with access to a well and a place to bathe. A person who drew water had to carry it to where it was needed. The building then gave used water a path out. A street plan alone would miss the difference between access at a private well and access at a shared point.',
      'Follow the water from an upper floor. The account of the drains describes vertical pipes in walls and chutes facing the street. A bathing floor could also have its own outlet. Each connection had to work at the level of the building and the level of the street. A builder working on one house needed to know something about the channel beyond its wall.',
      'A drain can carry sediment as well as water. In a small pool, the flow slows and heavier particles can settle. The account describes traps and deposits of sand beside them. This offers a way to recognise maintenance. Someone could have lifted a cover, removed the sediment and left it close to the channel. A blocked trap would eventually lose its capacity to protect the rest of the drain.',
      'Look carefully at the difference between the top and bottom of a channel. In part of First Street the walls were raised with additional brickwork. A new street surface could hide older work. A survey of the cover might describe the latest street level. To predict where water could move, we need the elevation of the bed at several points and evidence about the outlets that were open at the same time.',
      'Read the opening summary of UNESCO’s entry, then look for its longer description of the city. The two passages characterise the use of fired and unfired bricks differently. Ask which part of the city each passage describes. A particular drain, its cover and the wall of a house can each use different materials. A close record of individual structures gives a better starting point for this question.',
    ],
    headings: {
      '3': 'A morning in the lower town',
      '5': 'The work of keeping a channel clear',
      '7': 'Which description would you trust?',
    },
    workshop: {
      title: 'Read a survey along a street',
      setup:
        'A fictional survey uses one fixed reference level. Three points lie 10 m apart. The covers stand at 102.0, 101.9 and 101.8 m. The channel beds lie at 100.0, 99.8 and 99.9 m. An engineer draws one downhill arrow along the entire street.',
      task: 'Calculate the change in bed height along each segment in the direction of the arrow. Explain why a second measurement would matter before predicting the path of shallow water.',
      hint: 'Subtract the earlier elevation from the later one. A negative result is a fall.',
      solution:
        'The first segment falls 0.2 m in 10 m, a grade of 2% downhill. The second rises 0.1 m, or 1% uphill. The cover falls throughout. Water can collect at the low point until its level is high enough to pass the rise. I would measure water depth, look for an alternate outlet and check whether later repairs changed the channel.',
    },
    returnVisit: {
      title: 'Water in and water out',
      notes: [
        {
          source: 1,
          text: 'A household at Mohenjo-daro might have an open outlet and still experience water backing up. A blockage in the street channel below the connection could prevent the household from emptying it. A local repair to the house would leave the shared obstruction in place.',
        },
        {
          source: 1,
          text: 'A Roman aqueduct brought spring water from near Uzès towards Nîmes. The Pont du Gard carried the channel across a valley. If a section upstream of the crossing failed, the problem could reach users far downstream. A well-maintained outlet in the city could have no water to deliver.',
        },
      ],
      task: 'Draw a line for each system with three households or outlets. Put a break between the second and third points. Mark where the first complaint might arise in each case. Show how a surveyor could narrow the search for a fault.',
      example:
        'In a drain flowing from house one to three, I would look for rising water near house two and then check the channel downstream of it. In a supply channel flowing past outlets one to three, I would expect a shortage at the third and look upstream. The drawings assume no alternate path or reserve. Storage, extra connections and the timing of demand could change the first visible symptom.',
    },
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
        supports: [1, 4, 5, 6],
        note: 'Use the street photograph and the discussion of First Street. Identify which details are visible and which rely on the excavator’s description.',
      },
      {
        name: 'OpenStax · World History 1, §3.4 · The Indus Valley Civilization',
        url: 'https://openstax.org/books/world-history-volume-1/pages/3-4-the-indus-valley-civilization',
        kind: 'Overview',
        supports: [2, 3],
        note: 'Compare the features of Indus cities with the discussion of their script. How much can repeated building forms establish about political control?',
      },
      {
        name: 'UNESCO · Archaeological Ruins at Moenjodaro',
        url: 'https://whc.unesco.org/en/list/138/',
        kind: 'Overview',
        note: 'Compare the layout of the lower town with the elevated area. A site plan gives a different scale of evidence from a close-up of a drain.',
        supports: [3, 7],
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
      'YBC 7289 is a small round tablet in the Yale Babylonian Collection. The catalogue proposes southern Mesopotamia as its origin and marks that attribution with a question mark. A diagram occupies much of the surface. Locate the side marked 30, then the two groups along the diagonal. One group has four places. The other has three. The positions invite us to test a relationship among all three numbers.',
      'Write the four places as 1;24,51,10 in modern notation. The first place gives one unit. The remaining places contribute 24 sixtieths, 51 parts in 3,600 and 10 parts in 216,000. Their sum is approximately 1.414213. A modern calculator gives about 1.414214 for the square root of two. The difference is small enough to matter only when we specify the precision a problem requires.',
      'The diagonal divides the square into two right triangles. Each has two short sides of equal length. For a side of 30, the square of the diagonal must be 30 × 30 + 30 × 30, or 1,800. A factor close to √2 therefore converts the side to a diagonal. Multiplying by 30 gives 42;25,35 in base sixty. Those are the three groups of signs on the tablet.',
      'Try another reading of the side. If 30 represents thirty sixtieths, the side is half a unit. The diagonal then has length about 0.7071, written 0;42,25,35 in our notation. Both readings preserve the ratio. The second makes the diagonal close to the reciprocal of the factor. That is a reason to consider it as a school exercise involving reciprocals.',
      'Our transcription makes the fractional boundary explicit. The scribe’s signs leave a reader to work out scale from the problem. The numbers show that someone could use a close approximation. They give us less information about how the approximation was first found. A student could have copied a factor from a list and still demonstrated considerable skill in applying it to the square.',
    ],
    headings: {
      '3': 'Read the marks on the square',
      '5': 'Why the diagonal works',
      '7': 'What survives of the method?',
    },
    workshop: {
      title: 'Multiply by thirty without a calculator',
      setup:
        'Take the factor 1;24,51,10. You can multiply by 30 by shifting every place one step to the left, then dividing the new value by two. The shifted value is 1,24;51,10.',
      task: 'Divide that value by two in base sixty. At each step, carry any remainder into the next place. Check the result by doubling it. Where did a single unit need to be exchanged for sixty smaller units?',
      hint: 'An odd group leaves one unit of that place. Carry it as sixty in the next group.',
      solution:
        'Half of one sixty is thirty units. Add half of 24 to get 42 units. Half of 51 gives 25 with one sixtieth left over. That remainder contributes 60 to the final group, so half of 70 is 35. The result is 42;25,35. Doubling gives 84;50,70, which normalises to 1,24;51,10.',
    },
    returnVisit: {
      title: 'When a carry changes the calendar',
      notes: [
        {
          source: 3,
          text: 'In base sixty a column of 59 units can accept one more unit only by carrying into the next place. A change of scale moves the whole number by a factor of sixty. These are different operations. A reader can know the carry rule perfectly and still assign the wrong value to the first place.',
        },
        {
          source: 2,
          text: 'The Maya Long Count also uses positions, with a different rule at one boundary. Twenty days make one winal. Eighteen winals make one tun of 360 days. Treating every position as a power of twenty would make a tun 400 days long. A date could then be wrong even if every sign had been copied correctly.',
        },
      ],
      task: 'Write three tests for a conversion program. One should reach a base-sixty boundary, one should reach the tun boundary and one should distinguish two scales for a group of signs. Include the expected outputs.',
      example:
        'I would test that 0;59 plus 0;01 becomes 1;00. In the Long Count, 17 winals and 19 days make 359 days. One more day gives one tun. Finally I would enter the groups 1 and 30 with the fractional boundary between them, then with both on the integer side. The results should be 1.5 and 90. The program should ask for a scale when that information is absent.',
    },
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
        supports: [1, 3, 5],
        note: 'Look at the obverse and check the catalogue’s question mark after the place. The exhibition title uses a much later name for the geometric relationship.',
      },
      {
        name: 'St. Lawrence University · Reading YBC 7289',
        url: 'https://myslu.stlawu.edu/~dmel/mesomath/tablets/YBC7289',
        kind: 'Research',
        supports: [1, 3, 4, 5, 6, 7],
        note: 'Match the groups of signs to the drawing and the proposed coefficient. Try the alternative scale for the side and watch what happens to the ratio.',
      },
      {
        name: 'O’Connor & Robertson (2000) · Babylonian numerals',
        url: 'https://mathshistory.st-andrews.ac.uk/HistTopics/Babylonian_numerals/',
        kind: 'Method',
        supports: [2, 4, 7],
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
      'The stone stands more than two metres high. Before trying to read the text, follow the gestures in the scene at the top. One figure stands before another who sits on a throne. The Louvre identifies flames rising from the seated figure’s shoulders and mountains under his feet. These details help identify Shamash. The king receives emblems of authority. The scene connects his power to a duty to deliver justice.',
      'The inscription presents an image of the king through words as well. Its opening places Hammurabi within a relationship between gods, cities and royal power. The cases below ask readers to consider particular disputes. What happens when a person entrusts property to someone else? What if a builder leaves a wall unsafe? The repeated movement from a situation to a consequence makes the text suitable for comparison.',
      'Start before the collapse. In the translation used here, provision 233 deals with an unfinished house whose walls seem likely to fall. It places the cost of strengthening them on the builder. Provision 232 concerns a fall that destroys goods. Compensation and rebuilding now enter the picture. A record of inspection, if one survived, could tell us whether anyone noticed a defect before it caused damage.',
      'The adjacent cases expose distinctions in social status. If faulty construction kills the owner, provision 229 prescribes death for the builder. Under 230, the death of the owner’s son leads to the death of the builder’s son. Under 231, the death of an enslaved person is treated as a loss to the owner. A rule tree that records only “one death” would erase distinctions central to these provisions.',
      'The Louvre’s stele was found at Susa in present-day Iran. The museum describes its removal as a prize of war centuries after it was made. An object that once displayed a Babylonian king’s authority became a possession of another ruler. A map of the findspot tells us where the stele survived. The history of its movement explains why that place differs from the kingdom the text describes.',
    ],
    headings: {
      '3': 'Standing before a god',
      '5': 'What happens if a house falls?',
      '7': 'Where the stone ended up',
    },
    workshop: {
      title: 'Test the boundaries of a rule',
      setup:
        'Use the five building cases in King’s translation. A wall of an unfinished house leans. A second house falls and destroys goods. A third falls after an earthquake. The owner of the third house claims that the builder was careless.',
      task: 'For each report, identify the closest provision and the fact that a judge would have to establish. Write one question for a witness to the third collapse.',
      hint: 'Look for the condition about construction quality. An outcome alone can fit several explanations.',
      solution:
        'The leaning wall fits 233 if the builder was responsible for that unfinished work. The ruined goods fit 232 if faulty construction led to the fall. For the third house I would ask whether anyone noticed defects before the earthquake and whether nearby buildings suffered similar damage. The cases give no automatic answer to a dispute about the cause.',
    },
    returnVisit: {
      title: 'A king’s audience',
      notes: [
        {
          source: 1,
          text: 'On the Babylonian stele the image, the introduction and the cases all help a reader understand how the king presented his authority. A viewer could recognise a gesture without being able to read a legal provision. A public display also leaves open who could approach it and who might have explained the text.',
        },
        {
          source: 1,
          text: 'In a different setting, Ashoka’s third Major Rock Edict calls for officials to make inspection tours every five years. Their work included instruction in dhamma, a set of principles for conduct. The proclamation imagines an audience that might hear an official speak. It gives us a specific procedure whose implementation we can ask about.',
        },
      ],
      task: 'Write a museum label for each ruler. Identify the intended audience, the way a message might travel and one surviving record you would seek to test the claim of authority. Separate what is visible from your reconstruction.',
      example:
        'I would describe the relief as a royal scene in which Shamash presents signs of authority. A reader could have explained a building provision to a listener. To test its use I would seek a dated dispute about a collapsed house. For Ashoka I would describe the order for tours and look for a local record of an official’s visit. The order tells me what the ruler requested. A dated visit would give me a place to test it.',
    },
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
        supports: [1, 3, 4, 7],
        note: 'Inspect the relief above the inscription. Compare the curator’s identification of Shamash with what is directly visible on the stone.',
      },
      {
        name: 'Hammurabi · Building cases 229–233, translated by L. W. King (Yale)',
        url: 'https://avalon.law.yale.edu/ancient/hamcode.asp',
        kind: 'Document',
        supports: [2, 4, 5, 6],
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
      'At the Shang court, a question about a harvest, a campaign or a birth could become a matter for divination. The king and his specialists sought guidance about events that affected the royal household and the state. A successful harvest could support more people. A birth could affect succession. The form of the question matters because the people asking it had particular interests in the outcome.',
      'A specialist could prepare a turtle’s lower shell or a cattle shoulder blade and apply a heated implement. Cracks gave the diviner something to interpret. Some sessions produced written records. A text might preserve the day, the person who posed the charge, the king’s reading of the cracks and a later report. Each part answers a different question about the event.',
      'In the translation labelled 15A, Que makes a favourable prediction about Lady Hao’s delivery. The king’s statement has a condition involving the day of birth. The later report identifies the day and the child’s sex, then conveys an unfavourable judgement. A modern reader trying to score the prediction must first decide whether to evaluate Que’s statement, the king’s condition or the assessment recorded afterwards.',
      'Read 15B beside it. Here the king discusses several possible days with different consequences. A sentence beginning with “if” supplies a rule for one possible outcome. Counting each branch as a new birth would inflate the sample. The labels in parentheses, including “Verification”, come from the presentation of the text. They help us locate the report and distinguish the editors’ work from the ancient statements.',
      'These inscriptions provide early evidence for writing in China. Their survival gives the court an unusually strong presence in the written record. An account of a birth can name a woman and still tell us little about her experience. A history of the people who prepared materials, attended the birth or cared for the child would have to draw on other kinds of evidence.',
    ],
    headings: {
      '4': 'A question for the ancestors',
      '6': 'One birth, several statements',
      '8': 'Whose history can be written?',
    },
    workshop: {
      title: 'Count days without losing the starting point',
      setup:
        'In 15A the translation labels the cracking day as 21 and the birth day as 51. The accompanying expression gives thirty-one days. A classmate says the numbers must be inconsistent.',
      task: 'Calculate the elapsed days and the number of days counted if you include both endpoints. Test the same convention on a shorter interval from day 7 to day 9. State what the arithmetic can establish.',
      hint: 'Write out the short interval first. How many day labels do you see? How many steps separate them?',
      solution:
        'From 21 to 51 there are 30 steps and 31 labelled days including the endpoints. Days 7, 8 and 9 give two steps and three labels. An inclusive count could explain the expression. To decide whether it did, I would check the original wording, the editorial additions and comparable dated inscriptions.',
    },
    returnVisit: {
      title: 'A score depends on what was recorded',
      notes: [
        {
          source: 2,
          text: 'In 15A the outcome appears alongside a judgement about the birth. In 15B the excerpt gives a conditional prediction. A table that treats a missing report as an unsuccessful prediction would introduce an outcome the surviving text never supplied. A table that drops such entries could instead hide a pattern in what people chose to record.',
        },
        {
          source: 1,
          text: 'The 2018 Gender Shades study compares the errors of commercial classifiers on a benchmark of parliamentarians. Its group results depend on who entered the benchmark and how the authors defined the categories. The record of a test tells us something about the tested system and sample. It cannot settle the experience of everyone who might encounter the product.',
        },
      ],
      task: 'Take 40 fictional predictions. For 10 of them an outcome is known and eight agree. Compute observed agreement and the possible range over all 40. Design two tables that would let a reader see both the selection process and the results.',
      example:
        'The observed agreement is 80%. Across all predictions the minimum is 8/40 and the maximum 38/40, so the range is 20% to 95%. I would count records by category, including those without outcomes, in the first table. In the second I would show the observed matches and disagreements within each category. The examples have different purposes. Both show why a denominator needs a description.',
    },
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
        supports: [1, 4, 8],
        note: 'Find the illustrated oracle bone and the explanation of ancestor rituals. Ask how the surviving records came to centre on the court.',
      },
      {
        name: 'Columbia University · Late Shang inscriptions on childbearing, 15A–B (PDF)',
        url: 'https://afe.easia.columbia.edu/ps/cup/oracle_bone_childbearing.pdf#page=1',
        kind: 'Document',
        supports: [2, 4, 5, 6, 7, 8],
        note: 'Read 15A before comparing 15B. Mark when the statement changes from a forecast to a report. Treat the value judgement as part of the evidence.',
      },
    ],
  },
]
