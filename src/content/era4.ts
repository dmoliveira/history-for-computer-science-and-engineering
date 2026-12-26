import type { Study } from './types.ts'

export const studies: Study[] = [
  {
    id: 'baghdad',
    title: 'A city of translators',
    date: '8th – 10th centuries',
    year: 830,
    place: 'Baghdad',
    coords: [44.37, 33.31],
    topic: 'Intellectual history',
    lead: 'A scholar in Baghdad opens a mathematical work written centuries earlier in another language. What happened between the original page and this one?',
    story: [
      'When the Abbasids founded Baghdad in the eighth century, they entered a world with an older tradition of studying Greek works in Syriac. Court patrons, private households, physicians and teachers supported new translations. Persian and Indian traditions also contributed to debates in astronomy, medicine and calculation.',
      'Take Aristotle’s On Interpretation. The ninth-century Christian physician Hunayn ibn Ishaq translated it into Syriac. His son Ishaq produced an Arabic version. Both men had roles in a Syriac version of a different work, the Prior Analytics. A catalogue with room for only one translator and one language could hide half the story.',
      'The court library known as the House of Wisdom makes a memorable landmark. The many patrons and groups of translators are harder to picture. A scholar could revise an earlier version, add a commentary or select a new technical term. Each step could change what later readers understood.',
    ],
    lens: 'A translation preserves some relationships while changing the representation. Checking an example in both versions can reveal a shift in meaning that a word list misses.',
    prompt:
      'Give two meanings of the word “root” to a reader translating a mathematical text. Invent a test sentence that distinguishes them.',
    sample:
      'A root could be part of a plant or a value that solves a problem. In “the root multiplied by itself gives nine”, the operation makes a mathematical reading plausible. Context still matters for which values are allowed.',
    question: 'How might the process of translating a work into Arabic produce different versions?',
    options: [
      'Both translators used the same technical vocabulary',
      'Translators chose terms and sometimes added interpretations',
      'The two copies survive in different libraries',
    ],
    answer: 1,
    hints: {
      '0': 'Shared terminology would reduce one source of difference. Where can a translator exercise judgment?',
      '2': 'Present location describes a manuscript’s later history. What could change meaning as a text was made?',
    },
    reason:
      'Texts circulated through many hands. Compare wording, examples and commentary before treating a version as a transparent copy.',
    sources: [
      {
        name: 'OpenStax · World History 1, §11.3 · Islamization and Religious Rule under Islam',
        url: 'https://openstax.org/books/world-history-volume-1/pages/11-3-islamization-and-religious-rule-under-islam',
        kind: 'Overview',
        supports: [1],
        note: 'Find the Abbasid translation movement and the image of a translated medical work. Compare the date of the illustrated copy with the date of its author.',
      },
      {
        name: 'Stanford Encyclopedia of Philosophy · Greek Sources in Arabic and Islamic Philosophy',
        url: 'https://plato.stanford.edu/entries/arabic-islamic-greek/',
        kind: 'Research',
        supports: [2, 3],
        note: 'In §4, under Aristotle, trace two works through Hunayn and his colleagues. Check §3 for the limits of what can be attributed to the court library.',
      },
    ],
  },
  {
    id: 'monsoon',
    title: 'A port that lives by the wind',
    date: 'c. 1137 – 1140',
    year: 1138,
    place: 'Aden and the Malabar coast',
    coords: [75.78, 11.25],
    topic: 'Trade routes',
    lead: 'A ship reaches the Malabar Coast with a valuable cargo. Its next problem is finding a good reason to stay.',
    story: [
      'In parts of the Indian Ocean, seasonal changes in wind direction helped sailors plan crossings between East Africa, Arabia and South Asia. Routes varied with latitude, currents and local knowledge. A vessel arriving on favourable winds could face a long wait for favourable winds back. Captains could also transfer goods to someone sailing a different leg.',
      'Consider an actual message from Aden to the Malabar coast. Around 1137–1140, Yosef ben Avraham wrote to Avraham Ibn Yiju. His letter mentions goods dispatched by ship, then reports the loss of two ships. Information about a shipment could follow its own route and arrive long after a merchant had acted. The letter does not settle what caused the losses.',
      'The writer also asks about copper remaining from the previous year. He wants it made into two drinking bowls. A transaction could outlast a sailing season. Even when we know that a letter was written, we still need separate evidence for the arrival of the bowls.',
    ],
    lens: 'A link on a network map may only be usable at certain dates. A longer route with a timely departure can deliver a cargo earlier than a short route that requires a long wait.',
    prompt:
      'Route A takes 28 days and departs in 40 days. Route B takes 44 days and departs tomorrow. Compare arrival dates and name a risk missing from the model.',
    sample:
      'A arrives in 68 days and B in 45. Route B wins by 23 days if the schedule holds. Storms, port charges or failed transfers might change the decision.',
    question: 'What extra field does a map need to model seasonal sailing opportunities?',
    options: [
      'A departure window for each direction',
      'The distance along each sailing route',
      'The average annual speed of the wind',
    ],
    answer: 0,
    hints: {
      '1': 'Distance stays the same when the wind changes. Which variable can represent a reversal?',
      '2': 'An annual mean hides the months in which a ship can take advantage of wind from a given direction.',
    },
    reason: 'Even the same pair of ports can offer very different travel times when the wind reverses.',
    sources: [
      {
        name: 'OpenStax · World History 1, §12.1 · The Indian Ocean World in the Early Middle Ages',
        url: 'https://openstax.org/books/world-history-volume-1/pages/12-1-the-indian-ocean-world-in-the-early-middle-ages',
        kind: 'Overview',
        supports: [1],
        note: 'Locate the account of seasonal winds. Draw the outward and return journeys separately. A wind pattern gives a window. Which conditions could still delay the ship?',
      },
      {
        name: 'Princeton Geniza Project · Letter T-S 12.320, document 4726',
        url: 'https://geniza.princeton.edu/en/documents/4726/',
        kind: 'Document',
        supports: [2, 3],
        note: 'Open the translation and find the two ships. What has the writer heard, and what did he see himself? Notice the alternative readings the editors preserve.',
      },
    ],
  },
  {
    id: 'song',
    title: 'Paper, money and trust',
    date: 'Early 11th century',
    year: 1023,
    place: 'Sichuan',
    coords: [104.07, 30.67],
    topic: 'Institutions',
    lead: 'A bundle of metal coins is heavy. A sheet of paper is light. Why would anyone exchange the first for the second?',
    story: [
      'In Sichuan under the Song dynasty, iron coins were cumbersome to transport. Merchants issued paper bills called jiaozi. Imagine taking a bill for your goods, only to discover that the issuer cannot honour it. Insolvency helped turn a problem of weight into a question of trust. The state took over issue in the early eleventh century.',
      'What year should go on a timeline? The American Numismatic Association gives 1023 for nationalisation. Historian Richard von Glahn gives 1024 for the takeover. An order establishing an office and the first issue of notes could have different dates. That is one hypothesis to test. The two summaries alone cannot resolve the discrepancy.',
      'Acceptance depended on the issuer, where the paper could circulate and what a holder expected to receive for it. Printing made repeated production possible. It could not by itself persuade a distant recipient.',
    ],
    lens: 'A record of a claim works inside an institution that recognises it. Separate the cost of moving the record from the effort of resolving a disputed claim.',
    prompt:
      'Design a note accepted in two markets. List the promises needed at issue, exchange and withdrawal. Then close one market and reconsider its value.',
    sample:
      'Merchants need an identifiable issuer, agreed denomination and a place or obligation where the note is accepted. Closing a market increases travel costs and may reduce what a distant holder will offer.',
    question: 'Why could printing a paper note in Song China fail to secure its acceptance?',
    options: [
      'Recipients needed confidence that others would honour the claim',
      'The paper had to equal the metal’s material value',
      'Copying a design gave each note a different value',
    ],
    answer: 0,
    hints: {
      '1': 'Consider why someone might accept a claim with little intrinsic value. What would they expect to do with it?',
      '2': 'Repeated printing can reproduce a denomination. What makes anyone willing to accept it in exchange?',
    },
    reason:
      'Portability solves a transport problem. Acceptance depends on expectations, rules and practice.',
    sources: [
      {
        name: 'Richard von Glahn (2026) · Paper currency in Sichuan, chapter 4 summary',
        url: 'https://doi.org/10.1017/9781009699440.007',
        kind: 'Research',
        supports: [1, 2, 3],
        note: 'The public chapter summary is enough. Trace iron coins, private bills, insolvency and the year of state intervention. Use the author’s precise verb.',
      },
      {
        name: 'American Numismatic Association · An Experiment in Paper',
        url: 'https://www.money.org/money-museum-virtual-exhibits-silk-case4/',
        kind: 'Overview',
        supports: [2],
        note: 'In the Song paragraph, note the date of nationalisation. Distinguish jiaozi from the later huizi described below it.',
      },
    ],
  },
  {
    id: 'sahel',
    title: 'Gold, salt and a desert crossing',
    date: 'c. 1200 – 1400',
    year: 1324,
    place: 'Mali and the Sahel',
    coords: [-4, 15],
    topic: 'African kingdoms',
    lead: 'When Mansa Musa travelled to Mecca in 1324, accounts of his gold reached audiences far from Mali. How did wealth move through a desert?',
    story: [
      'Gold from regions south of the Sahara travelled through many hands. Caravans linked savanna towns to North African markets. Salt moved south from desert deposits. Camels helped people cross dry stretches, but routes still depended on wells, guides and agreements with communities along the way.',
      'In 1324 Mansa Musa of Mali passed through Cairo on pilgrimage to Mecca. The writer al-Umari reached Cairo later. He gathered accounts of the visit, including a description of court protocol and disputes over how the visitor should greet the sultan. Wealth, piety and political rank all mattered to the storytellers.',
      'Rulers could profit from taxing passage and protecting markets. Gold at a court tells us little by itself about the diet of a household or the conditions of miners and carriers. A report of royal generosity may reach us more easily than an account of who produced the gift.',
    ],
    lens: 'A place can have influence because many paths pass through it. That influence changes if another well opens or a political alliance makes a different route safer.',
    prompt:
      'Sketch two mining areas feeding one market and two routes from there to a northern buyer. Which single closure breaks every path? Propose a more resilient layout.',
    sample:
      'The shared market is a bottleneck. A second market connected to one mine and a northern route preserves some exchange. It also requires guides, storage and political agreements of its own.',
    question: 'What would an account of Mansa Musa’s lavish pilgrimage show most directly?',
    options: [
      'How a ruler projected wealth and religious commitment',
      'How much gold a typical household held',
      'The annual output of the region’s goldfields',
    ],
    answer: 0,
    hints: {
      '1': 'A royal procession selects a highly unusual household. Which audience and purpose shaped the display?',
      '2': 'Accumulated wealth may come from several years and places. What does its public display tell you more directly?',
    },
    reason: 'Scale and audience matter. A ceremonial event was selected to be conspicuous.',
    sources: [
      {
        name: 'The Met · The trans-Saharan gold trade',
        url: 'https://www.metmuseum.org/essays/the-trans-saharan-gold-trade-7th-14th-century',
        kind: 'Overview',
        supports: [1],
        note: 'Trace one path from a producing area towards a market. Separate extraction from political control of the route.',
      },
      {
        name: 'Al-Umari · Mansa Musa in Cairo, excerpt at Boston University',
        url: 'https://www.bu.edu/africa/outreach/teachingresources/history/ancient-to-medieval-history/k_o_mali/',
        kind: 'Document',
        supports: [2],
        note: 'Read the introduction and the switch to a participant’s voice. Who was present in Cairo during the visit, and who collected the story later?',
      },
      {
        name: 'OpenStax · World History 1, §15.3 · The People of the Sahel',
        url: 'https://openstax.org/books/world-history-volume-1/pages/15-3-the-people-of-the-sahel',
        kind: 'Overview',
        supports: [3],
        note: 'Find the part on Mali. Compare accounts of a ruler’s income with the activities a traveller in Cairo could personally have observed.',
      },
    ],
  },
  {
    id: 'pacific',
    title: 'A compass made of stars',
    date: 'c. 1200 – 1300',
    year: 1250,
    place: 'East Polynesia',
    coords: [-149.43, -17.66],
    topic: 'Navigation',
    lead: 'A star is useful even when it will set before the canoe arrives. The navigator needs to know which star comes next.',
    story: [
      'Across the Pacific, navigators drew on the rising and setting points of stars, swell, winds, birds and clouds. Knowing a star’s name was only a beginning. A navigator needed to relate a changing sky to a course, remember a heading when the horizon clouded over and recognise when two clues disagreed.',
      'Long crossings helped settle East Polynesia. Much later, in 1976, Mau Piailug of Satawal in Micronesia navigated Hōkūleʻa from Hawaiʻi to Tahiti. Crew member Ben Finney describes how he combined stars with other observations. The voyage demonstrates skill and feasibility. It cannot recover a precise medieval itinerary. Micronesian and Polynesian teaching traditions also have histories of their own.',
    ],
    lens: 'A navigator compares several cues and adjusts when one disappears. A reconstruction that works establishes possibility. Historical use requires additional evidence from archaeology, oral traditions and other records.',
    prompt:
      'Design a log with one column for observations and one for inferred direction. What would you do if clouds covered the stars and two waves appeared to disagree?',
    sample:
      'Record both swell directions, the last reliable heading and the time since it was observed. Seek a persistent swell and corroborating cues. Mark confidence lower until a star becomes visible again.',
    question:
      'What can a successful reconstruction of a Pacific voyaging canoe’s journey establish on its own?',
    options: [
      'Which route the first settlers actually chose',
      'The earliest date on which a voyage occurred',
      'That the route is possible with the demonstrated skills',
    ],
    answer: 2,
    hints: {
      '0': 'Success on one track leaves other tracks open. What traces might discriminate among past voyages?',
      '1': 'Modern crews show what can be done. Which evidence could place a past landing on a calendar?',
    },
    reason:
      'A feasibility demonstration answers whether something can work. Attribution and chronology are separate claims.',
    sources: [
      {
        name: 'Nainoa Thompson · On Wayfinding, Polynesian Voyaging Society',
        url: 'https://archive.hokulea.com/ike/hookele/on_wayfinding.html',
        kind: 'Testimony',
        supports: [1],
        note: 'Compare the way Thompson was taught to read signs with how he explains them to learners. Locate an observation that needs practice on the water.',
      },
      {
        name: 'Ben Finney · 1976 Hawaiʻi to Tahiti and Back',
        url: 'https://archive.hokulea.com/holokai/1976/ben_finney.html',
        kind: 'Testimony',
        supports: [2],
        note: 'Find Finney’s description of the strategy for reaching Tahiti. Separate observations aboard the 1976 canoe from claims about earlier journeys.',
      },
      {
        name: 'Te Ara · Navigating by the stars',
        url: 'https://teara.govt.nz/en/diagram/2220/navigating-by-the-stars',
        kind: 'Method',
        note: 'Pick a rising or setting direction and compare it with a navigator’s verbal account. What disappears on a static compass?',
      },
    ],
  },
  {
    id: 'algebra',
    title: 'A procedure in words',
    date: 'c. 820',
    year: 820,
    place: 'Abbasid Baghdad',
    coords: [44.39, 33.32],
    topic: 'Algorithms',
    lead: 'A merchant wants the side of a square plot. There is no letter x on the page. Can a written recipe still solve the problem?',
    story: [
      'In ninth-century Baghdad, al-Khwarizmi wrote a treatise on calculation by completion and balancing. Problems were organised into types with positive quantities, including squares, roots and numbers. He explained procedures in prose and justified rules geometrically. Inheritance and measurement gave practical reasons for solving such problems.',
      'Consider a square plus ten of its sides equal to 39. In one proof al-Khwarizmi divides the ten among four sides. Imagine four strips, each 2½ wide, surrounding the square. Four small corner squares are missing. Their areas total 4 × 2½ × 2½ = 25. Filling them gives a square of area 64 and side 8. Subtract the two strip widths and the original side is 3.',
      'Modern algebra also gives a root of −13. This problem asks for a positive length. The calculation can travel into new notation even when the meaning of a solution changes.',
    ],
    lens: 'An algorithm includes assumptions about its inputs and acceptable outputs. Translating historical prose into modern symbols is useful if the reader can see which assumptions you introduced.',
    prompt:
      'Try a different arrangement. Put strips of width five on just two adjacent sides of a square of side x. Label the missing corner. Why does this version need exactly as much extra area as the four-strip proof?',
    sample:
      'Two strips add 10x, just as the four narrower strips did. One missing corner measures 5 × 5, equal to the four smaller squares together. Filling it gives (x + 5)² = 64, so the positive length x is 3.',
    question:
      'Two strips of width five extend adjacent sides of a square. What does the extra 25 represent?',
    options: [
      'The area of the original plot',
      'The area needed to complete the larger square',
      'The combined area of both strips',
    ],
    answer: 1,
    hints: {
      '0': 'The plot’s area is the square of the unknown side. Which part of the new diagram is five units by five?',
      '2': 'Each strip has area five times the unknown side. Find the fixed area left between their ends.',
    },
    reason:
      'The two equal strips leave a square corner. Its area is the square of half the coefficient of the side.',
    sources: [
      {
        name: 'University of St Andrews · Al-Khwarizmi',
        url: 'https://mathshistory.st-andrews.ac.uk/Biographies/Al-Khwarizmi/',
        kind: 'Overview',
        supports: [1, 3],
        note: 'Find the list of equation types and the problem involving 39. Which notation belongs to the modern explanatory text?',
      },
      {
        name: 'Al-Khwarizmi · The Algebra of Mohammed ben Musa, translated by F. Rosen (1831, PDF)',
        url: 'https://people.math.harvard.edu/~knill/teaching/summer2019/exhibits/algebra/AlgebraMohammedBenMusa.pdf#page=27',
        kind: 'Document',
        supports: [2],
        note: 'Start at printed p. 13 (PDF p. 27). Follow a fourth of ten to each side, then look below the diagram on p. 15 for the second construction.',
      },
    ],
  },
  {
    id: 'zimbabwe',
    title: 'Stone walls, distant markets',
    date: 'c. 1100 – 1450',
    year: 1300,
    place: 'Great Zimbabwe',
    coords: [30.93, -20.27],
    topic: 'Archaeology',
    lead: 'An imported bead lies inside a settlement with extraordinary stone walls. Who made the walls, and what kind of contact does the bead demonstrate?',
    story: [
      'Great Zimbabwe was built by African communities ancestral to Shona-speaking peoples. Its dry-stone enclosures used carefully arranged stone without mortar. Cattle, farming, craft production and exchange sustained a regional centre with links to trade through the Indian Ocean coast. Imported goods arrived through chains of exchange.',
      'Chinese porcelain and glass beads from distant workshops help trace connections. In the colonial period some writers used foreign goods and racial prejudice to deny African authorship of the buildings. A bead can travel without its maker. The sequence of local pottery, settlement and masonry bears more directly on who built here.',
    ],
    lens: 'An object’s origin, the route it followed and the identity of a structure’s builders are distinct variables. Conflating them can reproduce a political claim in an apparently neutral catalogue.',
    prompt:
      'Write three catalogue fields for an imported bead. Then specify an independent line of evidence about the stonework.',
    sample:
      'Record likely production area, find context and evidence for dating. Compare construction stages with local settlement and pottery sequences. A distant glass source cannot identify a mason.',
    question: 'What does an imported bead in a secure layer at Great Zimbabwe show most directly?',
    options: [
      'Merchants from the bead’s place of origin visited the site',
      'The wall builders learned masonry overseas',
      'An object from elsewhere reached the settlement',
    ],
    answer: 2,
    hints: {
      '0': 'A bead can change hands at several stops. Which journey is certain, the maker’s or the object’s?',
      '1': 'A portable ornament and a building technique leave different traces. Which one was actually found?',
    },
    reason:
      'The movement of goods is evidence for connections. It does not specify every intermediary or the origins of a building tradition.',
    sources: [
      {
        name: 'UNESCO · Great Zimbabwe National Monument',
        url: 'https://whc.unesco.org/en/list/364/',
        kind: 'Overview',
        supports: [1],
        note: 'Locate the Hill Complex, Great Enclosure and Valley Ruins. Which descriptions apply to one part of the settlement and which to the whole?',
      },
      {
        name: 'Smarthistory · Great Zimbabwe',
        url: 'https://smarthistory.org/great-zimbabwe/',
        kind: 'Research',
        supports: [2],
        note: 'Find the discussion of porcelain fragments and beads. Compare that evidence with accounts of masonry and the people who maintain the site.',
      },
      {
        name: 'OpenStax · World History 1, §15.2 · Medieval Sub-Saharan Africa',
        url: 'https://openstax.org/books/world-history-volume-1/pages/15-2-medieval-sub-saharan-africa',
        kind: 'Overview',
        note: 'Read the discussion of southern Africa and coastal markets. Trace how an object might change hands before reaching the interior.',
      },
    ],
  },
  {
    id: 'plague',
    title: 'Counting losses in a changing city',
    date: '1348',
    year: 1348,
    place: 'Florence',
    coords: [11.26, 43.77],
    topic: 'Historical demography',
    lead: 'A tax register has half as many names as it did ten years earlier. Did half the population die?',
    story: [
      'The Black Death devastated communities across Eurasia and North Africa in the fourteenth century. In the introduction to the Decameron, Giovanni Boccaccio describes Florence in 1348. He puts the deaths inside its walls between March and July at a hundred thousand. Then he wonders whether anyone imagined so many people lived there. The force of the passage depends on that astonishment.',
      'How would you check the scale of loss? Compare burials, wills and household records for the same area and months. A tax list might count household heads, taxable properties or people able to pay. A fall could reflect deaths, migration, merged households, exemptions or the clerk’s inability to reach a district.',
    ],
    lens: 'Before plotting a series, define the counting unit in each year. Then look for an independent measure with different omissions. Agreement between sources with different weaknesses is especially useful.',
    prompt:
      'In a fictional register the count falls from 800 households to 480. A boundary change removed 80 previously counted households. Calculate the raw decline and the decline for the same area. Could either number verify Boccaccio’s claim?',
    sample:
      'The raw drop is 320 of 800, or 40%. With 720 households in the same area the drop is 240 of 720, about 33%. Both count households. Boccaccio wrote about people, and no household count alone establishes deaths.',
    question: 'Which comparison would best test whether deaths contributed to a shrinking tax roll?',
    options: [
      'Another copy of the same tax roll',
      'A regional death count for the previous century',
      'Burial records for the same area and dates',
    ],
    answer: 2,
    hints: {
      '0': 'This would help catch a copying error. What evidence comes from an independent activity?',
      '1': 'Place and date are both different. Which record would cover the population during the decline?',
    },
    reason:
      'A separate source with matched time and geography can distinguish some competing explanations. Coverage still needs investigation.',
    sources: [
      {
        name: 'Boccaccio · Decameron introduction, translated by Richard Hooker (Fordham)',
        url: 'https://sourcebooks.fordham.edu/med/decameronintro.asp',
        kind: 'Document',
        supports: [1],
        note: 'Find March and July near the end of the excerpt. Read the question that follows the total. What information about the counting method is missing?',
      },
      {
        name: 'OpenStax · World History 1, §16.3 · The Black Death from East to West',
        url: 'https://openstax.org/books/world-history-volume-1/pages/16-3-the-black-death-from-east-to-west',
        kind: 'Overview',
        note: 'Compare the scale of the regional account with the boundaries of Florence. Which effects might a single city’s tax office fail to capture?',
      },
    ],
  },
]
