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
      'A Greek work on logic could have a history in more than one language before it reached an Abbasid reader. Christian teachers in Syria had studied Greek philosophy for centuries. In the sixth century, Sergius of Reshaina translated medical writings by Galen and philosophical works into Syriac. A book could survive in translation even when the Greek text disappeared. The surviving copy might then be our best evidence for an earlier author’s argument.',
      'Baghdad brought scholars with different training into contact. A physician might need an accurate term for a plant or an illness. A teacher of logic might care about the difference between a statement and a question. Two people could agree on the meaning of a sentence yet choose different words for a technical term. For someone learning from the translation, consistency across examples could matter as much as familiarity with the original language.',
      'Start with the title De Interpretatione, another name for On Interpretation. The account of the translations distinguishes Hunayn’s Syriac version from Ishaq’s Arabic one. That tells us about two works of translation. It does not tell us which copy Ishaq had in front of him. A diagram that automatically draws an arrow from the first version to the second adds a claim about dependence that needs evidence.',
      'The Prior Analytics poses another problem. Hunayn and Ishaq both contributed to a Syriac version, and the account names Tayadurus for an Arabic translation. A catalogue organised only by author would put all these versions under Aristotle. A catalogue organised by language would still have to record who translated each part. The work done by a group can disappear under a single name.',
      'Open the illustrated page from an Arabic version of Dioscorides’ work on medicinal substances. The image dates to the eleventh century, later than the founding of Baghdad and much later than the Greek author. A reader could compare a plant drawing with a description to decide which plant to seek. That makes the illustrator’s choices consequential. The date of the surviving page is a separate question from the date of the translation.',
    ],
    headings: {
      '4': 'Before the books reached Baghdad',
      '6': 'Follow the work, then follow the people',
      '8': 'A page of medicine',
    },
    workshop: {
      title: 'Build a catalogue that can be corrected',
      setup:
        'An existing record reads “Aristotle, Prior Analytics, Arabic, Hunayn.” A second entry gives “On Interpretation, Syriac and Arabic, Ishaq.” A librarian wants to preserve both original rows for audit.',
      task: 'Use the account in section 4 of the Stanford essay to correct the entries. Decide how to record the two contributors to the Syriac Prior Analytics without assuming you know where the work changed hands.',
      hint: 'Start with one row per work and language. Allow more than one person in the contributor field.',
      solution:
        'I would enter Prior Analytics in Syriac with Hunayn and Ishaq as contributors and mark their precise shares unknown. For the Arabic version I would enter Tayadurus. On Interpretation gets separate rows for Hunayn in Syriac and Ishaq in Arabic. I would retain the earlier entries, cite the catalogue tradition behind the new ones and leave any direct path between versions unconfirmed.',
    },
    returnVisit: {
      title: 'A translator can change what a reader can do',
      notes: [
        {
          source: 2,
          text: 'A translator of a logical argument must choose how to express the relationship between a general claim and an example. A new word can make a distinction easy to teach. If a reader sees only the original author’s name, the work of finding a consistent vocabulary disappears.',
        },
        {
          source: 2,
          text: 'An English edition of Luigi Menabrea’s account of the Analytical Engine identifies Ada Lovelace as translator and author of notes. In Note G she develops an example involving Bernoulli numbers. A reader can follow the intended sequence of operations in a diagram. The notes give the reader a task beyond reading a description of the machine.',
        },
      ],
      task: 'Write two catalogue entries that distinguish translation from additional explanation. For each, identify one test a reader can perform on the text. Explain what the test cannot establish about how the work was produced.',
      example:
        'I would credit Aristotle for On Interpretation and name Hunayn and Ishaq beside their respective languages. I could compare a repeated technical term across examples in one version. For the Engine I would credit Menabrea for the account and Lovelace for the English translation and notes. I could follow an operation in Note G. Those tests do not settle which manuscript a translator used or prove that a machine executed the diagram.',
    },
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
        supports: [1, 5, 8],
        note: 'Find the Abbasid translation movement and the image of a translated medical work. Compare the date of the illustrated copy with the date of its author.',
      },
      {
        name: 'Stanford Encyclopedia of Philosophy · Greek Sources in Arabic and Islamic Philosophy',
        url: 'https://plato.stanford.edu/entries/arabic-islamic-greek/',
        kind: 'Research',
        supports: [2, 3, 4, 5, 6, 7],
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
      'Think about the journey home before setting sail. A merchant can load goods, hire space and have buyers waiting at the far end. A favourable wind may carry the ship outward. A change in the prevailing wind can determine when it is practical to return. A port therefore needs rooms, food, storage and people who can act on a merchant’s behalf while a ship lies idle.',
      'Waiting has effects far beyond the cost of a warehouse. A visitor who spends months in a port can learn the language used in a market, establish a partnership or commission a craftsperson. Seasonal voyages helped bring people from different shores into repeated contact. The time spent ashore belongs in a history of maritime trade just as much as the crossing itself.',
      'Yosef refers to silk, the proceeds of a transaction and goods sent aboard ships associated with Rashmit. Then he says he has learned of the loss of two ships. Trace the verbs in the translation. The first part reports what his correspondent sent. The second reports news. A reader would need a separate account to know where the ships were lost or what happened to their crews.',
      'In the same letter Yosef acknowledges other items that arrived, including copper vessels and two washbasins. He also asks his correspondent to distinguish goods belonging to different partners. A single ledger entry saying “shipment lost” would conceal the possibility that part of the business was completed. People in different ports needed a way to identify goods, owners and separate deliveries.',
      'The letter describes a lamp in striking detail. Yosef wants a sturdy column with eight sides, a base with strong feet and a lamp with places for two wicks. He specifies separate parts and a way for the lamp to move. With a long interval between letters, a mistaken dimension could be expensive to correct. The document preserves a customer’s requirements while leaving open what the workshop actually produced.',
    ],
    headings: {
      '4': 'A sailing season is a constraint',
      '6': 'News travels separately from cargo',
      '8': 'A workshop across the sea',
    },
    workshop: {
      title: 'Reconstruct an order',
      setup:
        'In a practice ledger, list four entries from the letter. Rashmit’s ships, the two washbasins, the drinking bowls and the lamp each need their own row. A student has marked all four as delivered.',
      task: 'Use the translation to replace the four status entries. Give each a short explanation. Which one contains the clearest evidence of receipt?',
      hint: 'Look for a report of arrival, a report of loss and a request for future work. Keep the source of the news beside the status.',
      solution:
        'The ships were reported lost. Yosef confirms arrival of the washbasins. The drinking bowls were proposed for manufacture and the lamp was requested with specifications. I would put a date on the letter and leave the actual date of each event open. The strongest evidence of receipt comes from the person acknowledging the washbasins.',
    },
    returnVisit: {
      title: 'A faster vessel can arrive later',
      notes: [
        {
          source: 1,
          text: 'A sailing route depends on when a ship can leave each port. A merchant who misses a departure may be able to send goods by another route. A map that records only the distance to the destination cannot tell a traveller which opportunity will arrive first.',
        },
        {
          source: 1,
          text: 'James Watt’s separate condenser helped reduce fuel consumption in steam engines. Keeping a cylinder hot while condensing steam elsewhere addressed an energy cost. For a later voyage using an engine, fuel supply could matter to the schedule. The Science Museum account of Watt’s engine gives no schedule for an individual ship.',
        },
      ],
      task: 'Compare two fictional routes. A sailing ship leaves tomorrow and takes 24 days. A steamship leaves in ten days, takes twelve days at sea and needs four days for fuel and repairs. Give each arrival day. What reduction in the second route’s delay would change the result?',
      example:
        'The sailing ship arrives on day 25. The steamship arrives on day 26 despite spending half as long at sea. A one-day reduction produces a tie. Cutting the delay by two days lets the steamship arrive first. I would also check whether the arrival port could unload the cargo immediately. A faster crossing can leave goods waiting on a quay.',
    },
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
        supports: [1, 4, 5],
        note: 'Locate the account of seasonal winds. Draw the outward and return journeys separately. A wind pattern gives a window. Which conditions could still delay the ship?',
      },
      {
        name: 'Princeton Geniza Project · Letter T-S 12.320, document 4726',
        url: 'https://geniza.princeton.edu/en/documents/4726/',
        kind: 'Document',
        supports: [2, 3, 6, 7, 8],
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
      'In the late tenth century, a merchant in Sichuan faced a practical difficulty. Iron coins could be heavy relative to the goods being bought. To pay a supplier some distance away, a trader might have to arrange transport for the payment as well as for the goods. A paper bill offered a way to move a claim with less weight. Its usefulness depended on what the supplier could do with it after accepting it.',
      'Think about the blank space on an early note. A merchant company could write in the amount. That makes it possible to issue a bill for the exact value of a transaction. A standard denomination makes another kind of exchange easier. Someone taking several notes in a market can recognise the face value quickly. Recognising the amount still leaves the reader to decide whether the promise is worth accepting.',
      'Suppose a buyer pays a cloth merchant with a note. The merchant uses it to buy grain. A third person accepts it in payment for transport. By the time the issuer fails, the holder may have no relationship with the original buyer. The loss can reach beyond the people who arranged the first exchange. A history of circulation needs to follow the claim through several hands.',
      'Richard von Glahn describes attempts at regulation followed by a state takeover. The paper then became important in public and private payments in Sichuan. A government that accepts a note for taxes gives someone a reason to take it even without a plan to exchange it immediately for coins. Spending by the state can put the notes back into circulation. Both sides of that exchange matter to the history of acceptance.',
      'The American Numismatic Association also describes earlier Tang arrangements for transferring funds and a later Southern Song currency called huizi. Read the names, dates and uses together. A receipt for deposited cash, a merchant’s bill and a note used for taxes may all be made of paper. Each gives its holder a different reason to accept it and requires a different test of its value.',
    ],
    headings: {
      '4': 'What made a paper promise useful?',
      '6': 'When a promise changes hands',
      '8': 'Keep the instruments separate',
    },
    workshop: {
      title: 'What is a promise worth today?',
      setup:
        'Consider an imaginary bill for 100 coins. A merchant can accept 90 coins now or take the bill. Redeeming it costs five coins in travel whether it succeeds or fails. Assume full payment on success and nothing on failure.',
      task: 'Calculate the expected net value if the chance of payment is 95%. Repeat for 80%. What other information might a seller need before choosing?',
      hint: 'Multiply the promised payment by the chance of success. Subtract the travel cost once in each case.',
      solution:
        'The two values are 95 − 5 = 90 coins and 80 − 5 = 75 coins. The first matches the cash offer on average. A seller who must pay workers tomorrow may still choose cash. The calculation uses invented probabilities. A historian would need records of payments, failures and the time taken to redeem bills.',
    },
    returnVisit: {
      title: 'A coin and a promise far from home',
      notes: [
        {
          source: 1,
          text: 'A Sichuan bill can pass through many hands if people expect it to be accepted. A person far from the issuer may need a local merchant willing to take it. A state that receives the paper for taxes can give that merchant another reason to accept it.',
        },
        {
          source: 2,
          text: 'In a different century, merchants from Mindoro and Luzon helped connect Spanish settlements in the Philippines with commerce in Chinese goods. The Library of Congress account describes demand for silver. A piece of silver might travel because people value the metal. The conditions of exchange still depend on local knowledge and intermediaries.',
        },
      ],
      task: 'Imagine a traveller with a worn silver coin and a paper bill. The issuing authority has lost power. Write an inspection plan for each object. Identify a person who could help establish value and a risk that would remain.',
      example:
        'For the coin I would ask an experienced trader about weight, purity and local prices. Wear could reduce the usable metal. For the bill I would ask a merchant or official whether anyone still accepts it and for what obligation. A cancelled promise could retain some value if a buyer expected future redemption. The willingness of a particular buyer matters to both objects.',
    },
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
        supports: [1, 2, 3, 4, 6, 7],
        note: 'The public chapter summary is enough. Trace iron coins, private bills, insolvency and the year of state intervention. Use the author’s precise verb.',
      },
      {
        name: 'American Numismatic Association · An Experiment in Paper',
        url: 'https://www.money.org/money-museum-virtual-exhibits-silk-case4/',
        kind: 'Overview',
        supports: [2, 5, 8],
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
      'Follow a carrier towards a town on the Niger. A shipment may have arrived by river before it joined a caravan. At Gao, fishers and farmers could supply people who brought cloth and salt from farther north. A gold trader could meet someone whose livelihood depended on food grown nearby. A desert route therefore had consequences for people who never made the crossing.',
      'Routes changed over time. The Met describes how traffic that once passed through Audaghost shifted towards the Bure goldfield. A market’s position could become less valuable when traders found a different source of supply or a new path to it. Drawing one permanent arrow across the Sahara would hide this history of changing opportunities.',
      'In the account of Mansa Musa’s pilgrimage, al-Umari begins by describing what he heard in Cairo. He then introduces an emir who says he went out to meet the visitor. Separate these two voices. The emir could describe the ceremony he attended. Al-Umari could report what people remembered about the visit. Both accounts passed through the choices of an author and later translators.',
      'The emir recalls that the visitor used an interpreter even though he knew Arabic. He also describes a disagreement over the proper greeting for the ruler of Egypt. A gesture of submission to a ruler could be reinterpreted as an act of devotion to God. To a court audience, the manner of greeting carried information about rank and belief. Money was only part of the encounter.',
      'The account gives a price for gold in dirhams per mithqal, a unit of weight. It describes a lower price after the visit and attributes the change to the quantity of gold brought into Egypt. To test that explanation a historian would need comparable transactions before and after the visit. Changes in the value of the dirham or the quality of the gold could also affect the figures.',
    ],
    headings: {
      '4': 'Where goods change hands',
      '6': 'Who speaks in Cairo?',
      '8': 'A price with two units',
    },
    workshop: {
      title: 'Read a price without inventing precision',
      setup:
        'In the translation, the price before the visit is said to have been at least 25 dirhams per mithqal and generally higher. The later description gives a price no greater than 22. A student reports an exact fall of 12%.',
      task: 'Calculate the change between the two stated boundaries. Then try an earlier price of 26 and a later price of 20. Explain why either calculation could be misleading as an exact history of the market.',
      hint: 'Divide the decrease by the earlier price. The account provides limits, not paired invoices.',
      solution:
        'The boundary comparison gives a fall of 3/25, or 12%. The second pair gives 6/26, about 23%. Both fit the reported limits. I would write that the account describes a substantial fall and give the figures with their qualifications. A dated price series with consistent units would help test the duration and size of the change.',
    },
    returnVisit: {
      title: 'Two routes that take the same time',
      notes: [
        {
          source: 1,
          text: 'A caravan needs food, guides and access to water. A route that takes six days in favourable conditions can become expensive if a well is unavailable. For a merchant with fragile goods, the way the load is handled at each stop matters as much as speed.',
        },
        {
          source: 1,
          text: 'Herodotus lists guarded crossings and resting places on the Persian royal road. A message could move through a series of handovers. An official with access to the service and a private traveller with a heavy load might experience quite different journeys along the same road.',
        },
      ],
      task: 'In the caravan lab, compare the route through the well with the northern route. Add three days of waiting at the well. Choose a route for an urgent dispatch and one for a fragile cargo. Give one observation that could reverse each choice.',
      example:
        'The six-day route through the well now takes nine days, matching the northern route. I would favour the route with guaranteed fresh carriers for the dispatch and the one with fewer transfers for the fragile load. A missed handover or a rough stretch of ground could reverse the choices. The travel times alone leave both decisions open.',
    },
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
        supports: [1, 4, 5],
        note: 'Trace one path from a producing area towards a market. Separate extraction from political control of the route.',
      },
      {
        name: 'Al-Umari · Mansa Musa in Cairo, excerpt at Boston University',
        url: 'https://www.bu.edu/africa/outreach/teachingresources/history/ancient-to-medieval-history/k_o_mali/',
        kind: 'Document',
        supports: [2, 6, 7, 8],
        note: 'Read the introduction and the switch to a participant’s voice. Who was present in Cairo during the visit, and who collected the story later?',
      },
      {
        name: 'OpenStax · World History 1, §15.3 · The People of the Sahel',
        url: 'https://openstax.org/books/world-history-volume-1/pages/15-3-the-people-of-the-sahel',
        kind: 'Overview',
        supports: [3, 4],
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
      'Try imagining the horizon as a circle without any permanent markings. A star rises at a particular part of that circle, climbs into the sky and sets at another. To a navigator, the place where the star appears can give a direction. As the night advances, the navigator needs a second star or a different clue. The skill lies in relating each new observation to a course already under way.',
      'Nainoa Thompson describes a star compass with Hawaiian names for the places where stars rise and set. He also explains how the Sun’s path across the water becomes harder to read as the Sun climbs. A navigator can study the waves in the morning and use their direction later. The observation made at sunrise can remain useful after the conditions that made it possible have changed.',
      'The crew of Hōkūleʻa faced a problem of longitude. Their starting point on Maui lay west of Tahiti. The winds and a westward current could make the necessary progress east difficult. Ben Finney describes a plan to gain ground to the east early in the crossing and preserve as much of it as possible after the change in winds south of the equator.',
      'Mau Piailug kept track of the canoe’s progress in relation to groups of islands. The first intended landfall was an atoll in the western Tuamotus. A crew searching for one low island has a small target. A chain of islands gives more opportunities to recognise land and correct the course. Finney recalls white terns appearing before the crew could see the atoll.',
      'A modern voyage can help us understand the work involved in keeping a course by observation and memory. The crew’s account also records calms, changing winds and periods of solid cloud. A successful arrival after those difficulties gives us a way to study the method in use. To reconstruct a particular settlement voyage centuries earlier, we would still need evidence about the people, departure point and time of that journey.',
    ],
    headings: {
      '3': 'Learning the horizon',
      '5': 'Making landfall',
      '7': 'What a successful crossing establishes',
    },
    workshop: {
      title: 'Reconstruct a course from memory',
      setup:
        'A fictional canoe travels 18 km east during one interval and 12 km south during the next. A current moves it 4 km west in each interval. All the travel distances are relative to the water. A navigator remembers the headings but forgets the current.',
      task: 'Sketch the two paths from the departure point. Give the displacement in each direction and the error introduced by ignoring the current. Name a clue that might prompt a navigator to reconsider the estimate.',
      hint: 'Add the movements along each axis separately. The current acts during both intervals.',
      solution:
        'The journey relative to the water ends 18 km east and 12 km south. Relative to land the canoe is 10 km east and 12 km south. The remembered estimate places it 8 km too far east. A sighting of a recognised island or an unexpected change in the bearing of a known landmark could help correct the estimate.',
    },
    returnVisit: {
      title: 'A chart and a trained observer',
      notes: [
        {
          source: 1,
          text: 'A star compass relates observations to remembered directions. It takes practice to identify the right star at the horizon and to recognise when a change in the swell calls for another check. A diagram alone gives a learner little sense of what to do when clouds hide the sky.',
        },
        {
          source: 2,
          text: 'A Mediterranean portolan chart gives a different kind of information. Names of ports and lines radiating from centres help a reader relate places along a coast. Some surviving charts also served decorative purposes. A carefully drawn coastline gives us a reason to examine how the chart was made and used.',
        },
      ],
      task: 'Write a short guide for a visitor who has never used either tool. Give one situation in which each helps, one detail it leaves out and one skill a navigator would need to practise.',
      example:
        'A rising star can help maintain a direction when no shore is visible. The observer still needs to estimate progress since departure. A chart can help plan a course between named ports. It cannot show that today’s harbour entrance is safe. I would ask the first learner to practise identifying a succession of stars and the second to find a known landmark and relate it to the coastline on the chart.',
    },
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
        supports: [1, 3, 4, 7],
        note: 'Compare the way Thompson was taught to read signs with how he explains them to learners. Locate an observation that needs practice on the water.',
      },
      {
        name: 'Ben Finney · 1976 Hawaiʻi to Tahiti and Back',
        url: 'https://archive.hokulea.com/holokai/1976/ben_finney.html',
        kind: 'Testimony',
        supports: [2, 5, 6, 7],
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
      'A root in this problem is the length of a side. The square is the area it encloses. When al-Khwarizmi speaks of a square and ten roots, he is collecting quantities of two kinds. In a drawing the ten roots can become ten times the area of a strip one unit wide. If the side is three units, the square has area nine and the strips together have area thirty.',
      'In the treatise, an equation with squares and roots equal to a number belongs to one type. A problem with squares and numbers equal to roots belongs to another. Those distinctions matter when the available quantities are positive. A reader who moves terms from one side to the other using modern negative coefficients can make the classification disappear. The older arrangement tells us which instructions a reader would have looked up.',
      'Start with a square of unknown side and place the four strips around it. The width added across the entire figure is two strips, one on each side. Each strip is a quarter of ten. Together the two add five. The completed square must therefore have a side five units longer than the starting square. This is why halving the ten appears in the written procedure even though the diagram uses quarters.',
      'Read the translation across printed pages 13 and 14. The prose names the central square and surrounding figures. A modern reader can add symbols and draw the same argument. Keep those additions visible. A drawing can make a proof easier to follow while changing which features stand out. A reader who sees only a formula may never ask where the four equal corners came from.',
      'A practical recipe needs a way to check its result. Start with the proposed side of three. Its square is nine. The ten roots contribute thirty. Together they make thirty-nine. Now try the other modern root, negative thirteen. Its square is 169 and ten times the root is negative 130. The arithmetic works. The original problem about a length supplies a reason to choose the positive answer.',
    ],
    headings: {
      '4': 'What is a root?',
      '6': 'Why halve the ten?',
      '8': 'Check the answer in the original problem',
    },
    workshop: {
      title: 'Complete a new square',
      setup:
        'Use the same procedure for a square and six roots equal to 40. Draw the two-strip version with one strip on each of two adjacent sides. Label the missing corner and the side of the completed figure.',
      task: 'Find the positive length. Check by substituting it into the original problem. Then draw four strips instead and calculate the area of each missing corner.',
      hint: 'Halve six for the width of each of two strips. In the four-strip version use a quarter of six.',
      solution:
        'The two strips are three units wide. The missing square has area nine. The completed area is 49, giving a side of seven. Subtract three to get four. The check is 16 + 24 = 40. Four strips of width 1½ leave four missing squares of area 2¼ each. Together they add the same nine units of area.',
    },
    returnVisit: {
      title: 'From instructions to a repeatable operation',
      notes: [
        {
          source: 1,
          text: 'A reader following the rule for a square and roots needs to recognise the type of problem. Halving the coefficient, squaring the result and adding it to the given number works here because the missing area has a particular shape. Applying the same recipe to every equation would ignore the classification.',
        },
        {
          source: 2,
          text: 'In her oral history, Jean Bartik recalls the work of programming ENIAC. An operation that a later programmer might describe in software could require settings on the machine itself. The team had to understand the problem and determine how the machine could carry it out. A mathematically correct instruction could still be implemented incorrectly.',
        },
      ],
      task: 'Write a procedure for a square plus twice its side equal to a given positive area. Specify how to handle zero and negative inputs. Give a test that would reveal someone forgetting the final subtraction.',
      example:
        'I would add one to the area, take the positive square root and subtract one. For an area of eight I expect two, since 4 + 4 = 8. Omitting the last step gives three. Zero would produce a side of zero, outside my stated positive-length domain. I would reject negative input and explain the domain. The zero test describes my implementation choice.',
    },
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
        supports: [1, 3, 4, 5, 6, 8],
        note: 'Find the list of equation types and the problem involving 39. Which notation belongs to the modern explanatory text?',
      },
      {
        name: 'Al-Khwarizmi · The Algebra of Mohammed ben Musa, translated by F. Rosen (1831, PDF)',
        url: 'https://people.math.harvard.edu/~knill/teaching/summer2019/exhibits/algebra/AlgebraMohammedBenMusa.pdf#page=27',
        kind: 'Document',
        supports: [2, 6, 7],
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
      'Start on the hill. Granite outcrops and built walls define spaces in the Hill Complex. A cave there has continuing sacred importance for Shona communities. Descend to the Great Enclosure, then look towards the Valley Ruins. The names help us find our way around the site today. They can also tempt us to treat the three areas as a single construction project with one purpose.',
      'Inside the Great Enclosure, a second wall follows part of the outer one. The space between them forms a narrow passage leading towards towers. Picture walking through it. A visitor might be guided along a particular route and lose sight of people on the other side. Those are possibilities offered by the plan. To establish who could enter and when, we would need evidence about how the spaces were used.',
      'Local granite supplied the stone. A mason laying a course had to choose pieces that would sit securely on the course below. The weight of the wall bears down through those contacts. Compare an uninterrupted stretch with an opening or a change in direction. Where would a builder have to pay particular attention to the shape of the stones?',
      'Different features can support competing interpretations. A high wall could keep people out. It could also mark a space associated with authority. Gaps and interrupted arcs make a simple defensive reading harder to sustain. The enclosure can still have had several uses. An argument about function should account for the openings as well as the height.',
      'The plateau was linked with the coast through trading centres including Sofala. Traders could exchange gold, copper or ivory for goods brought through the Indian Ocean network. A fragment of porcelain in a settlement far inland can therefore have a long history of movement. It gives us a way to ask about markets and intermediaries. The granite wall offers a different line of inquiry into local knowledge and collective work.',
    ],
    headings: {
      '3': 'Walk through the site',
      '5': 'Work that stays in place',
      '7': 'Goods that travel',
    },
    workshop: {
      title: 'Test a claim about a wall',
      setup:
        'A fictional survey marks a foundation, a layer of locally made pottery beneath it and a later floor containing a porcelain fragment. A guide says the fragment dates construction and identifies the builders as foreigners.',
      task: 'Put the three observations in order. Decide what the fragment can date. Name a comparison that would help investigate the builders’ skills.',
      hint: 'Start with the relationship between the floor and the foundation. An imported object can be older than the layer where it was found.',
      solution:
        'The pottery layer came first, then the foundation, then the floor. The fragment may help date the floor deposit if its production date is known. It gives no direct date for construction. I would compare stone selection, joints and changes in wall form with dated local examples. A colonial story about foreign builders would need evidence about people and building practices.',
    },
    returnVisit: {
      title: 'Two landscapes of construction',
      notes: [
        {
          source: 2,
          text: 'At Great Zimbabwe the masonry itself gives evidence of choices about material, access and form. Locally available stone and building sequences can be studied alongside the history of the surrounding settlement. Imported goods raise questions about exchange.',
        },
        {
          source: 1,
          text: 'The journal associated with Merer describes transporting limestone for work at Giza. It identifies a crew, a source of stone and a destination. The archive survived elsewhere. A record of movement can be unusually precise and still leave the subsequent work of placing each block open.',
        },
      ],
      task: 'A travel writer uses the presence of a distant trading connection to attribute both monuments to outside builders. Write a correction using one observation about each place. Suggest a way to investigate the missing stages of construction.',
      example:
        'For Great Zimbabwe I would point to regional settlement history and local granite construction. Imported porcelain documents exchange. For Giza I would distinguish the documented delivery of limestone from its placement on the pyramid. I would compare quarry marks, worked faces and evidence of tools at each site. The two records support different claims about where work took place.',
    },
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
        supports: [1, 3, 6],
        note: 'Locate the Hill Complex, Great Enclosure and Valley Ruins. Which descriptions apply to one part of the settlement and which to the whole?',
      },
      {
        name: 'Smarthistory · Great Zimbabwe',
        url: 'https://smarthistory.org/great-zimbabwe/',
        kind: 'Research',
        supports: [2, 3, 4, 5, 6],
        note: 'Find the discussion of porcelain fragments and beads. Compare that evidence with accounts of masonry and the people who maintain the site.',
      },
      {
        name: 'OpenStax · World History 1, §15.2 · Medieval Sub-Saharan Africa',
        url: 'https://openstax.org/books/world-history-volume-1/pages/15-2-medieval-sub-saharan-africa',
        kind: 'Overview',
        note: 'Read the discussion of southern Africa and coastal markets. Trace how an object might change hands before reaching the interior.',
        supports: [7],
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
      'Boccaccio begins with what people did when ordinary life became dangerous. Some withdrew into small groups and controlled what they ate and drank. Others sought company and entertainment. Some left the city. A reader can use these descriptions to identify choices available to people with different resources. A person with nowhere else to go would face a very different decision about leaving Florence.',
      'The account also describes people carrying flowers or aromatic substances. That detail tells us what some people thought might help them. It belongs to a history of belief and behaviour. The author’s account of fear, care and abandonment gives a way to ask why a household’s experience could depend on its neighbours as well as on the illness.',
      'Consider the funeral. Boccaccio describes older customs involving relatives, neighbours and clergy. Then he describes several bodies carried on one bier. Someone counting processions during the crisis could miss a large part of the loss. A record of individual burials could also become harder to maintain as burial grounds filled. The conditions that make a count important can make the count harder to obtain.',
      'Near the end of the passage he moves from descriptions of daily life to a total for Florence. Read the next question as part of the evidence. The writer invites readers to feel the scale of the disaster. The number and the question work together. To use the figure as a population estimate, we would need to know how it was assembled and who was included.',
      'The epidemic affected communities far beyond the walls of Florence. Routes across the Black Sea and the Mediterranean help explain connections among outbreaks. Regional accounts and local testimony operate at different scales. An account from one city can suggest a question to ask elsewhere. It cannot by itself supply the answer for another place.',
    ],
    headings: {
      '3': 'The city through a writer’s eyes',
      '5': 'When counting becomes difficult',
      '7': 'A larger geography',
    },
    workshop: {
      title: 'A burial record changes its unit',
      setup:
        'A fictional parish register lists 20 individual burials in one month. In the following month it lists 15 processions. Eight of the processions carried one person each and seven carried two. A chart treats every line of the register as one death.',
      task: 'Compute the apparent change and the change after correcting the unit. Give a reason why the corrected figure could still differ from the number of residents who died.',
      hint: 'Count people in the second month before comparing the two totals. Look for possible events outside the register.',
      solution:
        'Counting rows gives a fall from 20 to 15, or 25%. Counting people gives 8 + 14 = 22, a rise of 10%. A resident could be buried elsewhere, and a visitor could be buried in the parish. I would label the corrected figure as people buried in recorded processions and check coverage before estimating mortality.',
    },
    returnVisit: {
      title: 'When a register changes its rules',
      notes: [
        {
          source: 1,
          text: 'In Boccaccio’s account, a household might leave Florence, lose a member or be unable to arrange a customary burial. The writer’s descriptions give historians reasons to question how consistently a register covers the people it is meant to count.',
        },
        {
          source: 2,
          text: 'The 1890 United States census instructions give a precise rule for a dwelling shared by several families. Record the total number of families once, then mark later schedules with X in the relevant field. A count of numerical entries in that field measures something different from a count of schedules.',
        },
      ],
      task: 'In a fictional register, 100 households appear one year and 75 entries the next. Construct one explanation involving movement, one involving a new counting rule and one involving lost records. Suggest a comparison that could distinguish them.',
      example:
        'Twenty-five households could have left. Alternatively, 25 pairs could have been combined into 25 dwelling entries, with 50 other households still listed separately. A missing page could also account for the gap. I would compare names and addresses in a second record kept under a stable rule, inspect the page sequence and check the definitions in force in both years.',
    },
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
        supports: [1, 3, 4, 5, 6],
        note: 'Find March and July near the end of the excerpt. Read the question that follows the total. What information about the counting method is missing?',
      },
      {
        name: 'OpenStax · World History 1, §16.3 · The Black Death from East to West',
        url: 'https://openstax.org/books/world-history-volume-1/pages/16-3-the-black-death-from-east-to-west',
        kind: 'Overview',
        note: 'Compare the scale of the regional account with the boundaries of Florence. Which effects might a single city’s tax office fail to capture?',
        supports: [7],
      },
    ],
  },
]
