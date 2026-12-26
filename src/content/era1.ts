import type { Study } from './types.ts'

export const studies: Study[] = [
  {
    id: 'reading-traces',
    title: 'How to read a stone',
    date: 'c. 2.6 million years ago',
    year: -2600000,
    place: 'East Africa',
    coords: [40.6, 11.1],
    topic: 'Historical method',
    lead: 'A stone has a sharp edge. How do we get from that observation to a claim about someone who lived millions of years ago?',
    story: [
      'Start with a mark you can point to. Stoneworkers struck a piece of rock called a core with a hammerstone. A blow detached a flake, leaving a scar. A single sharp fracture might occur naturally. A cluster of flakes that fit a core, with repeated blows from particular angles, gives a stronger case for deliberate work. Early African assemblages like these belong to a tradition archaeologists call Oldowan.',
      'The objects are primary evidence. A museum’s comparison of them is an interpretation. If a flake lies near a bone, the two might have arrived separately. Cuts on the bone that match experimental cutting marks would strengthen the connection. Even that would leave open whether the maker hunted the animal or encountered it already dead.',
    ],
    lens: 'Treat a historical claim like a bug report. Separate what you observed, what might have caused it and the test that could prove you wrong. Unlike a software failure, the original event cannot be rerun.',
    prompt:
      'Inspect the Smithsonian tools. Write three lines starting with “I see”, “I infer” and “I would check”. Make the last line a test between two explanations.',
    sample:
      'I see several adjacent scars on a core. I infer that a maker struck it repeatedly. I would check whether nearby flakes refit those scars and whether a natural rockfall produces the same pattern.',
    question: 'Which discovery most directly connects a particular flake to a core?',
    options: [
      'A bone lies a metre away',
      'Both stones have a similar colour',
      'The flake fits a scar on that core',
    ],
    answer: 2,
    reason:
      'A physical refit links two surfaces from one fracture. Proximity and colour leave many more possible histories.',
    sources: [
      {
        name: 'Smithsonian · Early Stone Age tools',
        url: 'https://humanorigins.si.edu/evidence/behavior/stone-tools/early-stone-age-tools',
      },
      {
        name: 'OpenStax · Primary Sources',
        url: 'https://openstax.org/books/world-history-volume-1/pages/1-2-primary-sources',
      },
    ],
  },
  {
    id: 'deep-time',
    title: 'Dates without a year zero',
    date: 'c. 300,000 years ago',
    year: -300000,
    place: 'North Africa',
    coords: [-8.87, 31.85],
    topic: 'Chronology',
    lead: 'A museum label says “about 300,000 years ago”. A textbook says “before 10,000 BCE”. Are they using the same clock?',
    story: [
      'Some of the earliest known remains attributed to Homo sapiens come from Africa and are hundreds of thousands of years old. Fossils are found in deposits that built up over time. Researchers may date material from a layer, then argue that a fossil belongs to it. The interval they report depends on measurement uncertainty and whether the deposit remained intact.',
      'For more recent events, BCE means before the Common Era and CE means Common Era. Larger BCE numbers come earlier. In the conventional historical calendar, 1 BCE is followed by 1 CE. The abbreviation c. means approximately. A date expressed as years before present in radiocarbon work uses 1950 as its reference, which differs from an ordinary rolling count of years ago.',
    ],
    lens: 'A sortable timeline needs a convention for dates and a separate field for uncertainty. A single point on our map or timeline is a reading aid. It cannot carry the full uncertainty of a fossil attribution.',
    prompt:
      'Order 300 BCE, 20 CE and 80 BCE. How many years separate the start of 80 BCE from the start of 20 CE? What changes if both labels say “about”?',
    sample:
      'The order is 300 BCE, 80 BCE, 20 CE. The gap is 80 + 20 − 1 = 99 years. Approximate dates make that an estimate, and close ranges might overlap.',
    question: 'Which date comes immediately after the year 1 BCE in this calendar?',
    options: ['0 CE', '2 BCE', '1 CE'],
    answer: 2,
    reason:
      'The conventional sequence goes from 2 BCE to 1 BCE to 1 CE. Astronomical numbering uses a different convention.',
    sources: [
      {
        name: 'OpenStax · Early Human Evolution and Migration',
        url: 'https://openstax.org/books/world-history-volume-1/pages/2-1-early-human-evolution-and-migration',
      },
      {
        name: 'OpenStax · Causation and Interpretation in History',
        url: 'https://openstax.org/books/world-history-volume-1/pages/1-3-causation-and-interpretation-in-history',
      },
    ],
  },
  {
    id: 'mobility',
    title: 'Many routes out of Africa',
    date: 'c. 70,000 years ago',
    year: -70000,
    place: 'Northeast Africa',
    coords: [35.1, 19.5],
    topic: 'Migration',
    lead: 'A map shows one thick arrow crossing a coastline. How many journeys could be hidden inside it?',
    story: [
      'Homo sapiens evolved in Africa. Groups moved within the continent and beyond it at different times. Changing rainfall opened and closed routes across dry regions. Lower sea levels exposed some land now underwater. A coastline drawn from a modern atlas can therefore make an old journey look longer or shorter than it was.',
      'Fossils locate individuals. Tools tell us about activity. Genetic comparisons can suggest relationships between populations that left descendants. These records answer different questions. An early movement may leave a site without leaving many descendants in populations sampled today. Contact with Neanderthals also makes a simple branching tree inadequate for parts of this history.',
    ],
    lens: 'A graph permits crossings and return paths that a branching tree cannot express. Connect a line only when you can say whether it means movement, shared ancestry or the spread of a technique.',
    prompt:
      'Imagine two sites with similar tools and no human remains. Draw a movement explanation and an exchange explanation. Name an independent observation that might favour one.',
    sample:
      'A group might have moved between the sites. Alternatively, neighbours passed on a toolmaking technique. Dated human remains with evidence of movement during life could strengthen the first account without ruling out exchange.',
    question: 'Why might a coastal site be absent from a survey of dry land today?',
    options: [
      'Every coastal group left identical tools',
      'An earlier shoreline is now submerged',
      'Water permanently preserves every campsite',
    ],
    answer: 1,
    reason:
      'Sea levels changed. A survey limited to the present shoreline samples only some of the places people could have occupied.',
    sources: [
      {
        name: 'OpenStax · Early Human Evolution and Migration',
        url: 'https://openstax.org/books/world-history-volume-1/pages/2-1-early-human-evolution-and-migration',
      },
      {
        name: 'OpenStax · Populating and Settling the Americas',
        url: 'https://openstax.org/books/world-history-volume-1/pages/8-1-populating-and-settling-the-americas',
      },
    ],
  },
  {
    id: 'foragers',
    title: 'The work behind a meal',
    date: 'Palaeolithic era',
    year: -40000,
    place: 'Southern Africa',
    coords: [23.4, -34],
    topic: 'Labour & ecology',
    lead: 'If stone survives and baskets rot, whose work ends up in a textbook?',
    story: [
      'People who lived by gathering, hunting and fishing drew on detailed knowledge of local seasons. A shellfish bed, a stand of edible plants and a migrating herd each offered food at different times and required different tools. Moving camp could be a planned way of using resources. In some rich environments, people could stay in one place for long periods.',
      'The remains of these tasks survive unevenly. Stone points are conspicuous. A digging stick can vanish and a woven trap may leave little more than an impression. Charred seeds, shell heaps and microscopic traces on tools can bring other activities into view. Assigning each task to a gender from the shape of an object alone adds a second unsupported assumption.',
    ],
    lens: 'A dataset can be accurate about the finds and misleading about the work. The process that selects what survives matters as much as the total number of observations.',
    prompt:
      'A catalogue lists 80 stone tools and two baskets. Suppose one in two stone tools survives but only one basket in a hundred. Estimate original counts and say why they are uncertain.',
    sample:
      'The assumed rates imply about 160 tools and 200 baskets. The arithmetic reverses the apparent ranking, but survival rates vary by deposit and one tool may last through many meals.',
    question: 'What would best test the claim that a camp relied almost entirely on hunting?',
    options: [
      'Look for plant residues and food-processing traces',
      'Recount only the stone points',
      'Use the longest point as the typical one',
    ],
    answer: 0,
    reason:
      'Independent traces can reveal activities that the original collection systematically missed.',
    sources: [
      {
        name: 'OpenStax · People in the Paleolithic Age',
        url: 'https://openstax.org/books/world-history-volume-1/pages/2-2-people-in-the-paleolithic-age',
      },
      {
        name: 'Smithsonian · Early Stone Age tools',
        url: 'https://humanorigins.si.edu/evidence/behavior/stone-tools/early-stone-age-tools',
      },
    ],
  },
  {
    id: 'farming',
    title: 'When a seed stays on the stalk',
    date: 'c. 10,000 BCE',
    year: -10000,
    place: 'Southwest Asia',
    coords: [38.4, 36.7],
    topic: 'Food systems',
    lead: 'A wild cereal that drops its ripe seeds is good at reproducing. A farmer carrying a bundle home may prefer the stubborn seeds that stay attached.',
    story: [
      'After the last ice age, people in several regions began to manage plants and animals more intensively. In Southwest Asia, cutting and resowing grain could favour cereals that held on to their seeds. Small differences repeated across many harvests changed the population of plants. Cultivation is a practice. Domestication is a change in the organisms over generations.',
      'Reliable stores made it easier for some households to stay near fields, feed more people and plan through lean months. They also needed protection from moisture, pests and appropriation. Crop failures could strike neighbours at the same time. Foraging continued alongside farming, and people elsewhere developed different combinations of crops and livestock.',
    ],
    lens: 'Storage moves a resource through time. It introduces loss, maintenance and questions of access. A store can be full while a household goes hungry.',
    prompt:
      'A village starts with 100 measures. It reserves 20 for seed and loses a tenth of the remaining grain. Can it supply eight households with ten measures each? Describe one choice.',
    sample:
      'It has 72 measures for food, eight short. Reducing the seed reserve risks next year’s crop. Supplementing with gathered foods depends on access and season.',
    question: 'What would be direct evidence for domestication over time?',
    options: [
      'One store containing wild grains',
      'A single camp near a river',
      'A dated change in inherited seed traits',
    ],
    answer: 2,
    reason:
      'A changing population of plants can show selection across generations. Gathering and storage by themselves do not demonstrate that change.',
    sources: [
      {
        name: 'OpenStax · The Neolithic Revolution',
        url: 'https://openstax.org/books/world-history-volume-1/pages/2-3-the-neolithic-revolution',
      },
      {
        name: 'OpenStax · Early Civilizations',
        url: 'https://openstax.org/books/world-history-volume-1/pages/3-1-early-civilizations',
      },
    ],
  },
  {
    id: 'ochre',
    title: 'Did these lines mean something?',
    date: 'c. 75,000 years ago',
    year: -75000,
    place: 'Blombos Cave',
    coords: [21.22, -34.41],
    topic: 'Representation',
    lead: 'Crossing lines on a piece of red ochre invite a tempting translation. They look like a tally. What would make that more than a guess?',
    story: [
      'At Blombos Cave on the South African coast, researchers recovered ochre with carefully incised lines. The repeated pattern makes an argument for deliberate marking. Regularity tells us less about the purpose. A decorative design, a sign of affiliation and a record of quantity could all involve careful repetition.',
      'To defend a counting interpretation, look for groups of marks that change with a quantity measured independently. To defend a shared convention, compare examples across places and layers. One object could have carried several meanings. Modern viewers may supply patterns that mattered little to the maker.',
    ],
    lens: 'A string of marks can be copied exactly without recovering its meaning. Distinguish the physical carrier, the pattern and the convention a reader would need. A modern encoding analogy is a question to test.',
    prompt:
      'Make two keys for the same six marks, one for a quantity and one for a group identity. Predict what a seventh mark on another object would mean under each.',
    sample:
      'In a tally the extra mark could indicate one more unit. In a badge the extra stroke might signal a different group. Compare contexts where a quantity can be checked independently.',
    question:
      'Which conclusion has the strongest support from a deliberately repeated incision pattern alone?',
    options: [
      'A decimal system had been invented',
      'The maker recorded seven successful hunts',
      'Someone arranged marks in a regular way',
    ],
    answer: 2,
    reason:
      'Physical organisation is visible. The unit, purpose and reading convention are further inferences.',
    sources: [
      {
        name: 'Smithsonian · The Blombos ochre plaque',
        url: 'https://humanorigins.si.edu/evidence/behavior/recording-information/blombos-ocher-plaque',
      },
      {
        name: 'OpenStax · People in the Paleolithic Age',
        url: 'https://openstax.org/books/world-history-volume-1/pages/2-2-people-in-the-paleolithic-age',
      },
    ],
  },
  {
    id: 'rooftops',
    title: 'A town without streets?',
    date: 'c. 7400 – 6200 BCE',
    year: -7000,
    place: 'Çatalhöyük',
    coords: [32.83, 37.67],
    topic: 'Architecture',
    lead: 'Imagine reaching your front door by climbing onto a neighbour’s roof. What does that do to the difference between private space and a public route?',
    story: [
      'At Çatalhöyük in present-day Türkiye, many mudbrick houses shared walls and had little space for streets between them. Archaeologists reconstruct access through openings in roofs using evidence such as interior features and ladder traces. Rebuilding in much the same place created a mound with successive levels of occupation.',
      'A plan of a single level can reveal neighbours. Combining rooms from every level in one drawing creates a town that never existed at one time. Burials under house floors and repeated decoration raise questions about memory and belonging. A similar floor plan need not mean every household held equal authority.',
    ],
    lens: 'Draw a graph with homes as nodes and possible roof crossings as edges. Its connectivity depends on assumptions about ladders, height and permission. A shared wall is weaker evidence than a documented doorway.',
    prompt:
      'Draw four houses in a square. Allow movement across each shared side but no diagonals. Remove one crossing. Can everyone still reach every roof? Which assumption is most fragile?',
    sample:
      'The four roofs form a cycle. Removing one link leaves a chain, still connected. A height difference or a household refusing passage could break another link and isolate a home.',
    question: 'Why keep occupation levels separate when mapping the settlement?',
    options: [
      'To guarantee that roofs were public',
      'To classify all houses as identical',
      'To avoid connecting buildings that existed at different times',
    ],
    answer: 2,
    reason:
      'A useful spatial model needs a time boundary. Successive construction phases can occupy the same coordinates.',
    sources: [
      {
        name: 'UNESCO · Çatalhöyük',
        url: 'https://whc.unesco.org/en/list/1405/',
      },
      {
        name: 'OpenStax · The Neolithic Revolution',
        url: 'https://openstax.org/books/world-history-volume-1/pages/2-3-the-neolithic-revolution',
      },
    ],
  },
  {
    id: 'settlement',
    title: 'Does farming make a city?',
    date: 'c. 6000 – 3500 BCE',
    year: -4500,
    place: 'Fertile Crescent',
    coords: [43.1, 35.1],
    topic: 'Causal reasoning',
    lead: 'Two valleys grow grain. One develops a dense settlement with specialised workshops. The other keeps a patchwork of villages. What is missing from the explanation?',
    story: [
      'As farming spread, some communities produced supplies beyond immediate needs. Those stores could feed potters, builders and administrators while they worked. A surplus still had to be collected, moved and allocated. Households might choose to exchange goods locally instead. Drought, conflict and changes in river courses could reverse growth.',
      'The claim that stores made a large town possible is weaker than the claim that they made it inevitable. To test the stronger claim, compare sites with similar food production and different settlement patterns. Then check whether your measure of surplus actually captures what households could spare after seed, losses and seasonal needs.',
    ],
    lens: 'A necessary condition must be present for an outcome. A sufficient condition guarantees it. Evidence that a feature appears before an outcome establishes a sequence, leaving the mechanism to explain.',
    prompt:
      'Draft a causal diagram for stored grain, craft work and population density. Add a feedback loop and a rival explanation involving exchange.',
    sample:
      'Stores can support specialists, whose tools may improve future yields. Dense populations can also stimulate storage. A well-placed trading centre might import food, attracting craftspeople without large local harvests.',
    question: 'What most directly challenges the claim that a surplus always produces a city?',
    options: [
      'A well-documented surplus in a region of dispersed villages',
      'A city with several full storehouses',
      'A granary built before a workshop',
    ],
    answer: 0,
    reason:
      'The claim says every sufficient surplus leads to a city. A case with the proposed cause and no predicted result tests that claim.',
    sources: [
      {
        name: 'OpenStax · Causation and Interpretation in History',
        url: 'https://openstax.org/books/world-history-volume-1/pages/1-3-causation-and-interpretation-in-history',
      },
      {
        name: 'OpenStax · Early Civilizations',
        url: 'https://openstax.org/books/world-history-volume-1/pages/3-1-early-civilizations',
      },
    ],
  },
]
