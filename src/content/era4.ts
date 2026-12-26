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
      'The Abbasids founded Baghdad in the eighth century. Court patronage, private households, physicians and scholars supported translations into Arabic. Greek works sometimes passed through Syriac. Persian and Indian traditions also contributed to debates in astronomy, medicine and calculation. Translators made choices about vocabulary that could change how a problem was understood.',
      'An Arabic text might preserve a lost work, add a commentary or correct a procedure. The popular picture of one library collecting the world’s wisdom obscures many workshops and teachers. Scholars from different religious communities worked across languages. Paper, scribal labour and the means to pay for copies mattered alongside patronage.',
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
        name: 'OpenStax · Islamization and Religious Rule under Islam',
        url: 'https://openstax.org/books/world-history-volume-1/pages/11-3-islamization-and-religious-rule-under-islam',
      },
      {
        name: 'University of St Andrews · Al-Khwarizmi',
        url: 'https://mathshistory.st-andrews.ac.uk/Biographies/Al-Khwarizmi/',
      },
    ],
  },
  {
    id: 'monsoon',
    title: 'A port that lives by the wind',
    date: 'c. 900 – 1300',
    year: 1050,
    place: 'Indian Ocean',
    coords: [75.78, 11.25],
    topic: 'Trade routes',
    lead: 'A ship reaches the Malabar Coast with a valuable cargo. Its next problem is finding a good reason to stay.',
    story: [
      'In parts of the Indian Ocean, seasonal changes in wind direction helped sailors plan crossings between East Africa, Arabia and South Asia. Routes varied with latitude, currents and local knowledge. A vessel arriving on favourable winds could face a long wait for favourable winds back. Captains could also transfer goods to someone sailing a different leg.',
      'A trading season supported work on shore. Brokers helped strangers negotiate. Credit allowed a merchant to act before payment returned. Migrants built communities that linked ports across generations. The same winds that shaped travel time helped create occasions for teaching, marriage and the spread of faith.',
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
        name: 'OpenStax · The Indian Ocean World in the Early Middle Ages',
        url: 'https://openstax.org/books/world-history-volume-1/pages/12-1-the-indian-ocean-world-in-the-early-middle-ages',
      },
      {
        name: 'OpenStax · The Swahili Coast',
        url: 'https://openstax.org/books/world-history-volume-2/pages/3-3-the-swahili-coast',
      },
    ],
  },
  {
    id: 'song',
    title: 'Paper, money and trust',
    date: '11th century',
    year: 1024,
    place: 'Sichuan',
    coords: [104.07, 30.67],
    topic: 'Institutions',
    lead: 'A bundle of metal coins is heavy. A sheet of paper is light. Why would anyone exchange the first for the second?',
    story: [
      'In Sichuan under the Song dynasty, merchants used paper instruments in a region where iron currency could be burdensome to transport. In the early eleventh century the state assumed control over the issue of jiaozi. Printing made repeated production possible. It could not by itself persuade a distant recipient to accept a note.',
      'Acceptance depended on who issued the paper, where it could circulate and what a holder expected to receive for it. Government demand for revenue could strain confidence in a currency. Older means of payment continued alongside new ones, especially across regions with different rules.',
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
        name: 'OpenStax · Song China and the Steppe Peoples',
        url: 'https://openstax.org/books/world-history-volume-1/pages/14-1-song-china-and-the-steppe-peoples',
      },
      {
        name: 'OpenStax · East-West Interactions in the Early Middle Ages',
        url: 'https://openstax.org/books/world-history-volume-1/pages/12-2-east-west-interactions-in-the-early-middle-ages',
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
      'Rulers could profit by taxing passage and protecting markets without controlling every source of gold. Descriptions of a royal pilgrimage have another purpose as well. They make power and piety visible. An exceptional display of wealth says little on its own about an ordinary household’s diet or the conditions of miners and carriers.',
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
      },
      {
        name: 'OpenStax · The People of the Sahel',
        url: 'https://openstax.org/books/world-history-volume-1/pages/15-3-the-people-of-the-sahel',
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
      'Across the Pacific, navigators developed traditions of open-ocean travel that drew on rising and setting stars, swell patterns, winds, birds and clouds. The settlement of islands of East Polynesia involved long crossings. Knowledge could be learned through observation, memory and instruction aboard a canoe.',
      'Twentieth-century voyages demonstrated the power of such methods. In 1976, Mau Piailug of Satawal in Micronesia navigated Hōkūleʻa from Hawaiʻi to Tahiti. His achievement showed that a voyage was feasible. It did not reconstruct every earlier route or collapse distinct island traditions into a single method.',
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
        name: 'Te Ara · Navigating by the stars',
        url: 'https://teara.govt.nz/en/diagram/2220/navigating-by-the-stars',
      },
      {
        name: 'OpenStax · Primary Sources',
        url: 'https://openstax.org/books/world-history-volume-1/pages/1-2-primary-sources',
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
      'Consider a square plus ten of its sides equal to 39. Half of ten is five. Add its square, 25, to get 64. Take the square root and subtract five to obtain three. A modern algebra class may also discuss a negative solution. A side length in this setting asks a different question.',
    ],
    lens: 'An algorithm includes assumptions about its inputs and acceptable outputs. Translating historical prose into modern symbols is useful if the reader can see which assumptions you introduced.',
    prompt:
      'Draw a square with side x. Place strips of width five on two adjacent sides. Label the missing corner and use the drawing to explain the addition of 25.',
    sample:
      'The strips add 10x to the original area. The missing corner is five by five. Filling it makes a square with side x + 5 and area 64, so a positive length x is 3.',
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
      },
      {
        name: 'OpenStax · Islamization and Religious Rule under Islam',
        url: 'https://openstax.org/books/world-history-volume-1/pages/11-3-islamization-and-religious-rule-under-islam',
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
      'Colonial interpreters sometimes denied African builders credit for the site. That claim drew strength from racial prejudice and ignored evidence for local development. Local ceramics, settlement sequences and building traditions provide a better context for interpreting the foreign objects. A traded object may have crossed many boundaries without its maker travelling.',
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
        name: 'UNESCO · Great Zimbabwe',
        url: 'https://whc.unesco.org/en/list/364/',
      },
      {
        name: 'OpenStax · Medieval Sub-Saharan Africa',
        url: 'https://openstax.org/books/world-history-volume-1/pages/15-2-medieval-sub-saharan-africa',
      },
    ],
  },
  {
    id: 'plague',
    title: 'Counting losses in a changing city',
    date: '1340s – 1350s',
    year: 1348,
    place: 'Mediterranean ports',
    coords: [12.33, 45.44],
    topic: 'Historical demography',
    lead: 'A tax register has half as many names as it did ten years earlier. Did half the population die?',
    story: [
      'The Black Death caused devastating loss of life across large parts of Eurasia and North Africa in the fourteenth century. The timing and intensity of loss varied. Chronicles, burial evidence, wills and household registers preserve different parts of the experience. Survivors moved, households merged and governments changed their practices.',
      'A tax list may count household heads, taxable properties or people who could pay. Its categories can change during a crisis. A fall can reflect mortality, departure, exemption or a clerk’s inability to reach a district. Surviving observers also used catastrophe to explain or blame, sometimes with violent consequences for targeted minorities.',
    ],
    lens: 'Before plotting a series, define the counting unit in each year. Then look for an independent measure with different omissions. Agreement between sources with different weaknesses is especially useful.',
    prompt:
      'A list falls from 800 households to 480. A boundary change removed 80 previously counted households. Compute the raw decline and the decline relative to the revised starting area.',
    sample:
      'The raw drop is 320 of 800, or 40%. With 720 households as the comparable starting point the drop is 240 of 720, about 33%. Neither rate alone measures deaths.',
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
        name: 'OpenStax · The Black Death from East to West',
        url: 'https://openstax.org/books/world-history-volume-1/pages/16-3-the-black-death-from-east-to-west',
      },
      {
        name: 'OpenStax · The Long-Term Effects of Global Transformation',
        url: 'https://openstax.org/books/world-history-volume-1/pages/16-4-the-long-term-effects-of-global-transformation',
      },
    ],
  },
]
