import type { Study } from './types.ts'

export const studies: Study[] = [
  {
    id: 'reading-traces',
    title: 'How to read a stone',
    date: 'c. 2.6 million years ago',
    year: -2600000,
    place: 'Gona, Ethiopia',
    coords: [40.6, 11.1],
    topic: 'Historical method',
    lead: 'A stone has a sharp edge. How do we get from that observation to a claim about someone who lived millions of years ago?',
    story: [
      'Start with a mark you can point to. Striking a rock called a core can detach a flake and leave a scar. One sharp fracture might occur naturally. A cluster of flakes that fit a core, with repeated blows from particular angles, makes a stronger case for deliberate work. Archaeologists call one early tradition of making such tools the Oldowan. At Gona in Ethiopia it goes back about 2.6 million years.',
      'A second site in East Africa changed the chronology. At Nyayanga in Kenya, archaeologists reported even older Oldowan tools and cut marks on hippopotamus bones. A cut can tell us about butchery while leaving open who killed the animal. Teeth of a human relative called Paranthropus turned up too. Finding teeth and tools together still leaves the maker’s identity open.',
    ],
    lens: 'Treat a historical claim like a bug report. Separate what you observed, what might have caused it and the test that could prove you wrong. Unlike a software failure, the original event cannot be rerun.',
    prompt:
      'Inspect a core in the Smithsonian collection, or the later flint in the visual archive. Write three lines starting with “I see”, “I infer” and “I would check”. Make the last line a test between two explanations.',
    sample:
      'I see several adjacent scars on a core. I infer that a maker struck it repeatedly. I would check whether nearby flakes refit those scars and whether a natural rockfall produces the same pattern.',
    question: 'Which discovery most directly connects a particular flake to a core?',
    options: [
      'It was found next to the core',
      'The stones share a colour and grain',
      'The flake fits a scar on that core',
    ],
    answer: 2,
    hints: {
      '0': 'Nearby pieces may come from several different cores. What would match just one break?',
      '1': 'Several rocks from one outcrop can share those features. Look for an individual match.',
    },
    reason:
      'A physical refit links two surfaces from one fracture. Proximity and a shared rock type leave many possible histories.',
    sources: [
      {
        name: 'Smithsonian Human Origins · Early Stone Age Tools',
        url: 'https://humanorigins.si.edu/evidence/behavior/stone-tools/early-stone-age-tools',
        kind: 'Object',
        supports: [1],
        note: 'Open the core and flake pictures. Which edge could be the result of a blow? Use these examples to identify features, then check the date against newer finds.',
      },
      {
        name: 'Semaw et al. (2003) · Stone tools and bones from Gona',
        url: 'https://pubmed.ncbi.nlm.nih.gov/14529651/',
        kind: 'Research',
        supports: [1],
        note: 'In the abstract, locate OGS-6 and OGS-7. The reported age belongs to finds from those localities. Treat claims about the earliest known tools as dated to publication.',
      },
      {
        name: 'Smithsonian Human Origins · Oldowan tools at 3 million years ago',
        url: 'https://humanorigins.si.edu/research/whats-hot-human-origins/oldowan-tools-3-million-years-ago',
        kind: 'Overview',
        supports: [2],
        note: 'Compare the captioned core, flakes and hippo bones with the older account. Ask which observation supports butchery and which would identify a toolmaker.',
      },
    ],
  },
  {
    id: 'deep-time',
    title: 'Dates without a year zero',
    date: 'c. 300,000 years ago',
    year: -300000,
    place: 'Jebel Irhoud, Morocco',
    coords: [-8.87, 31.85],
    topic: 'Chronology',
    lead: 'A museum label says “about 300,000 years ago”. A textbook says “before 10,000 BCE”. Are they using the same clock?',
    story: [
      'At Jebel Irhoud in Morocco, researchers found early Homo sapiens fossils beside flint tools heated in fires. Heat resets a signal in the stone that builds up again with exposure to natural radiation. By measuring that signal, researchers estimated how long ago the flints were heated. Their weighted average was 315,000 ± 34,000 years. Applying that estimate to the fossils relies on the history of the deposit. What if the objects had been mixed later?',
      'For more recent events, BCE means before the Common Era and CE means Common Era. Larger BCE numbers come earlier. In the conventional historical calendar, 1 BCE is followed by 1 CE. The abbreviation c. means approximately. Astronomers can instead label 1 BCE as year 0, so a database needs to name its convention.',
      'A third convention can trip up a reader. In radiocarbon dating, BP counts from a fixed “present” of 1950. A radiocarbon age needs calibration to give a calendar estimate. The flint study used a different technique, thermoluminescence.',
    ],
    lens: 'A sortable timeline needs a convention for dates and a separate field for uncertainty. A single point on our map or timeline is a reading aid. It cannot carry the full uncertainty of a fossil attribution.',
    prompt:
      'Order 300 BCE, 20 CE and 80 BCE. How many years separate the start of 80 BCE from the start of 20 CE? What changes if both labels say “about”?',
    sample:
      'The order is 300 BCE, 80 BCE, 20 CE. The gap is 80 + 20 − 1 = 99 years. Approximate dates make that an estimate, and close ranges might overlap.',
    question: 'Which year immediately follows 1 BCE in the conventional historical calendar?',
    options: ['0 CE', '2 BCE', '1 CE'],
    answer: 2,
    hints: {
      '0': 'Year zero appears in astronomical numbering. Which convention does a BCE/CE timeline use?',
      '1': 'On the BCE side, larger year numbers take you further into the past.',
    },
    reason:
      'The conventional sequence goes from 2 BCE to 1 BCE to 1 CE. Astronomical numbering uses a different convention.',
    sources: [
      {
        name: 'Richter et al. (2017) · The age of the Jebel Irhoud fossils',
        url: 'https://pubmed.ncbi.nlm.nih.gov/28593967/',
        kind: 'Research',
        supports: [1],
        note: 'In the abstract, find the weighted average for flints. Distinguish it from the independent estimate for a tooth. Explain why agreement would matter.',
      },
      {
        name: 'NASA · Year Dating Conventions',
        url: 'https://eclipse.gsfc.nasa.gov/SEhelp/dates.html',
        kind: 'Method',
        supports: [2],
        note: 'Compare the historical and astronomical year labels for 1 BC and 2 BC. Try storing the same dates under each convention.',
      },
      {
        name: 'University of Oxford · Radiocarbon calibration',
        url: 'https://c14.arch.ox.ac.uk/calibration.html',
        kind: 'Method',
        supports: [3],
        note: 'Follow the half-concentration example in the explanation of radiocarbon age. Identify the reference year before attempting a conversion.',
      },
    ],
  },
  {
    id: 'mobility',
    title: 'Many routes out of Africa',
    date: 'c. 85,000 years ago',
    year: -85000,
    place: 'Al Wusta, Arabia',
    coords: [38.9, 27.8],
    topic: 'Migration',
    lead: 'A map shows one thick arrow crossing a coastline. How many journeys could be hidden inside it?',
    story: [
      'A finger bone found beside an ancient lake at Al Wusta in Arabia puts Homo sapiens there by about 85,000 years ago. Freshwater snails and hippopotamus remains help us picture the setting. The desert we see on a map today would be a poor guide to the water available then. Several paths from Africa could reach the same dot.',
      'Groups moved within Africa and beyond at different times. Rainfall changed and lower sea levels exposed land that is now submerged. Fossils locate individuals. Tools tell us about activity. Genetic comparisons can suggest relationships between populations that left descendants. An early movement could leave a site but few descendants in populations sampled today. Contact with Neanderthals also complicates a simple branching tree.',
    ],
    lens: 'A graph permits crossings and return paths that a branching tree cannot express. Connect a line only when you can say whether it means movement, shared ancestry or the spread of a technique.',
    prompt:
      'Imagine two sites with similar tools and no human remains. Draw a movement explanation and an exchange explanation. Name an independent observation that might favour one.',
    sample:
      'A group might have moved between the sites. Alternatively, neighbours passed on a toolmaking technique. Dated human remains with evidence of movement during life could strengthen the first account without ruling out exchange.',
    question: 'How could a former coastal site now lie outside a survey of dry land?',
    options: [
      'The site predates the earliest boats',
      'An earlier shoreline is now submerged',
      'The group moved inland each winter',
    ],
    answer: 1,
    hints: {
      '0': 'People could live on a coast without crossing open water. Think about where that land is today.',
      '2': 'Seasonal movement might leave a smaller deposit. Would it put the original ground outside the survey?',
    },
    reason:
      'Sea levels changed. A survey limited to the present shoreline samples only some of the places people could have occupied.',
    sources: [
      {
        name: 'Groucutt et al. (2018) · Homo sapiens in Arabia by 85,000 years ago',
        url: 'https://pubmed.ncbi.nlm.nih.gov/29632352/',
        kind: 'Research',
        supports: [1],
        note: 'Find the age interval and the identification of the finger bone in the abstract. A presence by a certain date sets a bound on arrival. It does not fix the first crossing.',
      },
      {
        name: 'Max Planck Institute · The Al Wusta discovery',
        url: 'https://www.shh.mpg.de/891823/wusta',
        kind: 'Overview',
        supports: [1],
        note: 'Look for the freshwater animals reported from Al Wusta. Which part of the reconstruction comes from the environment around the fossil?',
      },
      {
        name: 'OpenStax · World History 1, §2.1 · Early Human Evolution and Migration',
        url: 'https://openstax.org/books/world-history-volume-1/pages/2-1-early-human-evolution-and-migration',
        kind: 'Overview',
        supports: [2],
        note: 'Find the account of movement out of Africa and evidence for contact between groups. Separate a proposed route from a family relationship.',
      },
    ],
  },
  {
    id: 'foragers',
    title: 'The work behind a meal',
    date: 'c. 170,000 years ago',
    year: -170000,
    place: 'Border Cave, South Africa',
    coords: [31.99, -27.02],
    topic: 'Labour & ecology',
    lead: 'If stone survives and baskets rot, whose work ends up in a textbook?',
    story: [
      'At Border Cave in South Africa, a fire did something unusual for the archaeological record. It charred underground plant stems called rhizomes. By comparing their shape and internal structure with modern plants, researchers identified them as members of the genus Hypoxis. Those blackened fragments preserve evidence of starchy food from about 170,000 years ago. How many meals left no trace at all?',
      'Gathering, hunting and fishing drew on detailed knowledge of local seasons. A shellfish bed, edible plants and a migrating herd each offered food at different times. Stone points survive easily. A digging stick can vanish and a woven trap may leave only an impression. The surviving material alone cannot tell us the share of each food in a diet or which members of a group gathered it.',
    ],
    lens: 'A dataset can be accurate about the finds and misleading about the work. The process that selects what survives matters as much as the total number of observations.',
    prompt:
      'In a hypothetical collection, you count 80 stone tools and two baskets. Suppose one in two stone tools survives but only one basket in a hundred. Estimate original counts and say why they are uncertain.',
    sample:
      'The assumed rates imply about 160 tools and 200 baskets. The arithmetic reverses the apparent ranking, but survival rates vary by deposit and one tool may last through many meals.',
    question: 'What would best test the claim that a camp relied almost entirely on hunting?',
    options: [
      'Look for plant residues and food-processing traces',
      'Measure how often stone points broke in use',
      'Compare the ages of the animals in the camp',
    ],
    answer: 0,
    hints: {
      '1': 'That could reveal hunting activity. What evidence would detect a different source of calories?',
      '2': 'The ages could tell you about prey selection. Which foods leave no animal bones?',
    },
    reason:
      'Independent traces can reveal activities that the original collection systematically missed.',
    sources: [
      {
        name: 'Wadley et al. (2020) · Cooked starchy rhizomes in Africa',
        url: 'https://pubmed.ncbi.nlm.nih.gov/31896717/',
        kind: 'Research',
        supports: [1],
        note: 'The abstract identifies a genus and suggests a likely species. Underline the words that signal different levels of confidence.',
      },
      {
        name: 'OpenStax · World History 1, §2.2 · People in the Paleolithic Age',
        url: 'https://openstax.org/books/world-history-volume-1/pages/2-2-people-in-the-paleolithic-age',
        kind: 'Overview',
        supports: [2],
        note: 'Find the list of food sources in the discussion of diet. Consider which items need exceptional conditions to survive at one site.',
      },
    ],
  },
  {
    id: 'farming',
    title: 'When a seed stays on the stalk',
    date: 'c. 10,000 – 7500 BCE',
    year: -10000,
    place: 'Southwest Asia',
    coords: [38.4, 36.7],
    topic: 'Food systems',
    lead: 'A wild cereal that drops its ripe seeds is good at reproducing. A farmer carrying a bundle home may prefer the stubborn seeds that stay attached.',
    story: [
      'In Southwest Asia, people could sow and tend wild cereals for generations before the crop looked different. Cultivation is a practice. Domestication involves inherited change in a population. If ears that held on to their seeds reached home more often and supplied the next planting, those plants had an advantage.',
      'How could anyone check? The central stem of a cereal head is called the rachis. The way it breaks leaves a scar on the chaff. Researchers compare the proportions of wild and domesticated forms in dated layers. Across Southwest Asia the evidence for cultivation and for domesticated forms appears at different times in different places.',
      'Stores could feed people between harvests. They also needed protection from moisture, pests and appropriation. Crop failures could strike neighbours at the same time, and foraging continued alongside farming.',
    ],
    lens: 'Storage moves a resource through time. It introduces loss, maintenance and questions of access. A store can be full while a household goes hungry.',
    prompt:
      'A village starts with 100 measures. It reserves 20 for seed and loses a tenth of the remaining grain. Can it supply eight households with ten measures each? Describe one choice.',
    sample:
      'It has 72 measures for food, eight short. Reducing the seed reserve risks next year’s crop. Supplementing with gathered foods depends on access and season.',
    question: 'What would be direct evidence for domestication over time?',
    options: [
      'A store containing wild grain',
      'A field with traces of irrigation',
      'A dated change in inherited seed traits',
    ],
    answer: 2,
    hints: {
      '0': 'Storage is compatible with gathering wild plants. Look for a change that persists in the next generation.',
      '1': 'Water control tells us about cultivation. What would tell us how the crop itself changed?',
    },
    reason:
      'A changing population of plants can show selection across generations. Gathering and storage by themselves do not demonstrate that change.',
    sources: [
      {
        name: 'Arranz-Otaegui et al. (2016) · Cereal cultivation and domestication in southwest Asia',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5150421/',
        kind: 'Research',
        supports: [1, 2],
        note: 'Search the study for “rachis” and compare scars on chaff with the authors’ evidence for cultivation. A few specimens cannot establish the whole harvest.',
      },
      {
        name: 'OpenStax · World History 1, §2.3 · The Neolithic Revolution',
        url: 'https://openstax.org/books/world-history-volume-1/pages/2-3-the-neolithic-revolution',
        kind: 'Overview',
        supports: [3],
        note: 'Compare the account of wheat and barley with the mixture of farming and gathering at Çatalhöyük. Watch for changes in geographical scale.',
      },
    ],
  },
  {
    id: 'ochre',
    title: 'Did these lines mean something?',
    date: 'c. 77,000 – 75,000 years ago',
    year: -75000,
    place: 'Blombos Cave',
    coords: [21.22, -34.41],
    topic: 'Representation',
    lead: 'Crossing lines on a piece of red ochre invite a tempting translation. They look like a tally. What would make that more than a guess?',
    story: [
      'At Blombos Cave on the South African coast, researchers recovered a piece of ochre, an iron-rich pigment, with lines incised across its surface. The Smithsonian dates this particular plaque to about 77,000–75,000 years ago. The intersections support an argument for deliberate marking. A decorative design, a sign of affiliation and a record of quantity could all involve careful repetition.',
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
      'The marks constitute a counting system',
      'Several makers shared a writing system',
      'Someone arranged marks in a regular way',
    ],
    answer: 2,
    hints: {
      '0': 'Groups of lines may invite counting. What evidence identifies a unit or a rule for reading them?',
      '1': 'To infer a shared convention you would need comparable marks and contexts beyond this example.',
    },
    reason:
      'Physical organisation is visible. The unit, purpose and reading convention are further inferences.',
    sources: [
      {
        name: 'Smithsonian Human Origins · Blombos Ocher Plaque',
        url: 'https://humanorigins.si.edu/evidence/behavior/recording-information/blombos-ocher-plaque',
        kind: 'Object',
        supports: [1],
        note: 'Compare the close-up and the museum’s age range. Notice the cautious wording around counting. Can you see a quantity or only a pattern?',
      },
      {
        name: 'OpenStax · World History 1, §2.2 · People in the Paleolithic Age',
        url: 'https://openstax.org/books/world-history-volume-1/pages/2-2-people-in-the-paleolithic-age',
        kind: 'Overview',
        note: 'Compare another example of Palaeolithic art with the plaque. Which interpretation depends most on where the object was found?',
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
      'On Çatalhöyük’s East Mound in present-day Türkiye, many mudbrick houses stood so close that their walls touched. Each house could have its own outer walls. This mattered when a household dismantled and rebuilt its home beside a neighbour’s. Archaeologists reconstruct entry from the roof via a ladder. Look at the site plan and then at the artist’s view. Which shows people moving?',
      'UNESCO describes eighteen levels of Neolithic occupation on the East Mound. A plan of one phase can reveal neighbours. Combining rooms from every level creates a town that never existed at one time. Burials under floors and repeated decoration raise questions about memory and belonging. A similar floor plan leaves household authority an open question.',
    ],
    lens: 'Draw homes as nodes and possible roof crossings as edges. Connectivity depends on assumptions about ladders, height and permission. Adjacent walls alone tell us little about who could cross.',
    prompt:
      'Draw four houses in a square. Allow movement across each shared side but no diagonals. Remove one crossing. Can everyone still reach every roof? Which assumption is most fragile?',
    sample:
      'The four roofs form a cycle. Removing one link leaves a chain, still connected. A height difference or a household refusing passage could break another link and isolate a home.',
    question: 'Why separate occupation levels when mapping routes between houses at Çatalhöyük?',
    options: [
      'To assign each roof to a single family',
      'To measure the height of each doorway',
      'To avoid connecting buildings that existed at different times',
    ],
    answer: 2,
    hints: {
      '0': 'A construction phase cannot tell us who was allowed to use a roof. Think about which neighbours could have met.',
      '1': 'A doorway needs vertical measurements. What error could appear if successive plans were put on one map?',
    },
    reason:
      'A useful spatial model needs a time boundary. Successive construction phases can occupy the same coordinates.',
    sources: [
      {
        name: 'Çatalhöyük Research Project · Site guide, p. 7 (PDF)',
        url: 'https://www.catalhoyuk.com/sites/default/files/Catalhoyuk-Guidebook-ENGLISH.pdf#page=7',
        kind: 'Research',
        supports: [1],
        note: 'In the illustrated site guide, find the account of separate outer walls. Draw a boundary that survives rebuilding on just one side.',
      },
      {
        name: 'Çatalhöyük Research Project · Architecture',
        url: 'https://www.catalhoyuk.com/site/architecture',
        kind: 'Overview',
        supports: [1],
        note: 'Compare the roof scene with the cutaway house. The illustration makes one plausible route visible. No daily itinerary survives.',
      },
      {
        name: 'UNESCO · Neolithic Site of Çatalhöyük',
        url: 'https://whc.unesco.org/en/list/1405/',
        kind: 'Overview',
        supports: [2],
        note: 'Read the first paragraph on the two mounds. Which mound and which layers account for the dates used here?',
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
      'What counts as a city? A dense cluster of houses, a settlement with full-time specialists and a centre governing nearby villages are three different tests. At Çatalhöyük, closely packed houses make the first test easier to apply than the third. Decide which outcome you are trying to explain before counting the cases.',
      'Grain beyond household needs could feed potters or builders while they worked. Someone still had to collect, move and allocate it. A trader could also bring food into a settlement. To test the claim that surplus made cities inevitable, compare communities with similar food production and different settlement patterns. Deduct seed, losses and seasonal needs before deciding how much the harvest left to spare.',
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
      'A city with no evidence of surplus',
    ],
    answer: 0,
    hints: {
      '1': 'That example fits the claim. What observation would contradict its prediction?',
      '2': 'This tests whether a city needs a surplus. The question asks what inevitably follows when a surplus exists.',
    },
    reason:
      'If every surplus produced a city, a community with a surplus and no city would be a counterexample. Define both terms and the time allowed for growth before testing the claim.',
    sources: [
      {
        name: 'OpenStax · World History 1, §3.1 · Early Civilizations',
        url: 'https://openstax.org/books/world-history-volume-1/pages/3-1-early-civilizations',
        kind: 'Overview',
        supports: [1],
        note: 'In “The First Urban Societies”, compare the evidence for the tower at Jericho and houses at Çatalhöyük. Which definition of a city could each support?',
      },
      {
        name: 'OpenStax · World History 1, §1.3 · Causation and Interpretation in History',
        url: 'https://openstax.org/books/world-history-volume-1/pages/1-3-causation-and-interpretation-in-history',
        kind: 'Method',
        note: 'Work through figures 1.11–1.13. Borrow the distinctions between levels of cause, then redraw the arrows for grain and craft production.',
      },
    ],
  },
]
