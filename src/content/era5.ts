import type { Study } from './types.ts'

export const studies: Study[] = [
  {
    id: 'printing',
    title: 'What changed when type moved?',
    date: 'c. 1450',
    year: 1450,
    place: 'Mainz',
    coords: [8.27, 50],
    topic: 'Publishing',
    lead: 'A printer finds an error in the first line of a book. How many readers will receive the same mistake?',
    story: [
      'East Asian printers had long reproduced pages from carved blocks. Movable type also has an Asian history. The surviving second volume of the Korean Buddhist text Jikji was printed with metal type in 1377. In fifteenth-century Europe, workshops associated with Johannes Gutenberg combined metal type, ink and press techniques in a commercially influential process.',
      'Reusable letters spread preparation costs over many copies. A shop still needed paper, finance, compositors, proofreaders and distributors. Printed arguments circulated rapidly during the European Reformation, but oral debate, manuscript copying and censorship continued to shape what people learned. Printers could correct errors during a run, leaving different versions of a single edition.',
    ],
    lens: 'A fixed setup cost changes which jobs are economical. A common master also turns one editorial error into a shared fault. Ask where to insert a check before multiplying the work.',
    prompt:
      'Copying costs four hours per page. Preparing type takes 20 hours, then each impression takes half an hour. At which whole number of copies does printing first save time?',
    sample:
      'For n copies compare 4n with 20 + 0.5n. The second is smaller when n exceeds 20 divided by 3.5. At six copies the totals are 24 and 23 hours.',
    question: 'What does the 1377 Jikji demonstrate?',
    options: [
      'Metal movable type was in use in Korea before Gutenberg’s European work',
      'European printers learned the technique directly from Korean workshops',
      'Metal type had displaced woodblocks throughout East Asia',
    ],
    answer: 0,
    hints: {
      '1': 'An earlier date establishes sequence. What evidence would show contact and transfer between the workshops?',
      '2': 'One surviving volume can establish the use of a technique. What would you need to estimate its share of production?',
    },
    reason:
      'The dated surviving volume establishes use in a particular time and place. It cannot establish a single route of invention.',
    sources: [
      {
        name: 'UNESCO · Jikji, volume II',
        url: 'https://www.unesco.org/en/memory-world/baegun-hwasang-chorok-buljo-jikji-simche-yojeol-volii-second-volume-anthology-great-buddhist-priests',
      },
      {
        name: 'OpenStax · The Protestant Reformation',
        url: 'https://openstax.org/books/world-history-volume-2/pages/5-1-the-protestant-reformation',
      },
    ],
  },
  {
    id: 'melaka',
    title: 'A port between two oceans',
    date: '15th – 16th centuries',
    year: 1511,
    place: 'Melaka',
    coords: [102.25, 2.19],
    topic: 'Exchange',
    lead: 'A narrow strait funnels ships close to shore. What could persuade merchants to stop at one port instead of a rival a few days away?',
    story: [
      'The sultanate of Melaka grew into a major commercial centre linking the Indian Ocean and the South China Sea. Traders brought textiles, spices, ceramics and other goods. Officials responsible for different merchant communities helped organise exchange. The port also connected Muslim commercial networks and regional political alliances.',
      'Portuguese forces took Melaka in 1511. Controlling the fortress brought influence over a strategic location, yet ships could seek other ports and rulers could build new alliances. Aceh and Johor became important centres in a competitive maritime world. A map coloured for one empire can conceal how much trade continued outside its control.',
    ],
    lens: 'A hub needs services and trust as well as a good location. A fee imposed at a busy node can redirect enough traffic to make an initially inconvenient alternative attractive.',
    prompt:
      'One port costs six days of waiting and two days of sailing. Another costs one day of waiting and five of sailing. What extra delay would make their totals equal?',
    sample:
      'The first takes eight days and the second six. A two-day increase at the second port removes its advantage. A different tariff or safer anchorage could still determine the choice.',
    question: 'Why did capturing Melaka fail to give one power complete control of exchange?',
    options: [
      'Merchants and neighbouring rulers could develop alternative routes',
      'The strait carried mostly local fishing traffic',
      'Control of a port depended on owning the goods in transit',
    ],
    answer: 0,
    hints: {
      '1': 'The port’s role in long-distance trade attracted the conquerors. How could traders respond to unwelcome terms?',
      '2': 'A port could tax or regulate other people’s goods. Consider a merchant deciding where to sail.',
    },
    reason:
      'Control of infrastructure creates leverage. The choices available to its users determine how far that leverage extends.',
    sources: [
      {
        name: 'OpenStax · The Malacca Sultanate',
        url: 'https://openstax.org/books/world-history-volume-2/pages/2-2-the-malacca-sultanate',
      },
      {
        name: 'UNESCO · Melaka and George Town',
        url: 'https://whc.unesco.org/en/list/1223/',
      },
    ],
  },
  {
    id: 'tenochtitlan',
    title: 'The fall of a lake city',
    date: '1519 – 1521',
    year: 1521,
    place: 'Tenochtitlan',
    coords: [-99.13, 19.43],
    topic: 'Conquest & alliances',
    lead: 'A city in a lake can use causeways as gates. During a siege, the same causeways can become a trap.',
    story: [
      'Tenochtitlan was the centre of a powerful alliance that drew tribute from many communities. Its canals, markets, aqueducts and causeways linked a dense population to surrounding settlements. When Hernán Cortés arrived, Indigenous political divisions mattered. Tlaxcalans and other allies pursued their own aims in fighting the Mexica-led empire.',
      'In 1521 the besiegers attacked access to food and water and used vessels on the lake. A recent smallpox epidemic had already caused great loss. Explaining the outcome through European weapons alone erases Indigenous forces and the vulnerability of urban supplies. Accounts written by victors and by survivors also remember the siege differently.',
    ],
    lens: 'A network designed for ordinary movement can become fragile when several links fail together. Separate the physical vulnerability of a supply line from the political decisions that brought about its loss.',
    prompt:
      'Classify the causes of the siege outcome under environment, alliances and infrastructure. Write one sentence connecting two of them without treating victory as inevitable.',
    sample:
      'The lake constrained movement and the causeways concentrated traffic. Allied forces enabled a sustained challenge to those routes. Geography shaped what was possible, while political choices determined who could exploit it.',
    question: 'What most undermines a weapons-only account of the conquest of Tenochtitlan?',
    options: [
      'The scale and political aims of Indigenous alliances',
      'An inventory of European siege equipment',
      'A comparison of the range of opposing weapons',
    ],
    answer: 0,
    hints: {
      '1': 'Equipment helps test what weapons could do. What would account for decisions about how and where to use them?',
      '2': 'This refines the weapons comparison. Which observation introduces a distinct political explanation for the outcome?',
    },
    reason:
      'Many local actors made consequential decisions. A weapons comparison alone cannot explain who joined the siege or how it was sustained.',
    sources: [
      {
        name: 'OpenStax · European Colonization in the Americas',
        url: 'https://openstax.org/books/world-history-volume-2/pages/6-1-european-colonization-in-the-americas',
      },
      {
        name: 'OpenStax · The Age of Empires in the Americas',
        url: 'https://openstax.org/books/world-history-volume-1/pages/8-3-the-age-of-empires-in-the-americas',
      },
    ],
  },
  {
    id: 'exchange',
    title: 'A crop crosses the Atlantic',
    date: 'After 1492',
    year: 1500,
    place: 'Caribbean',
    coords: [-70.5, 18.8],
    topic: 'Environment',
    lead: 'A potato in Europe and a horse in the Americas are both traces of a transformation usually named after one voyager.',
    story: [
      'Following sustained Atlantic crossings, plants, animals, people and pathogens moved between regions long separated by oceans. Crops domesticated by Indigenous cultivators, including maize and potatoes, supported new food systems elsewhere. Cattle and horses changed landscapes and livelihoods in the Americas. Farmers adapted imported crops to local soils and tastes.',
      'The term Columbian Exchange can make the process sound like a bargain among equals. Epidemics, invasion, dispossession and forced labour devastated Indigenous communities. Losses varied across regions and compounded one another. A new crop’s usefulness in one place does not offset violence suffered elsewhere.',
    ],
    lens: 'Draw separate paths for material movement, political power and human consequences. A single arrow called exchange makes voluntary adoption look identical to forced displacement.',
    prompt:
      'Choose maize. Sketch a route from American domestication to cultivation across the Atlantic. Add one missing actor and one adoption constraint to a bare route map.',
    sample:
      'The origin needs generations of Indigenous seed selection. Farmers elsewhere had to match varieties to rainfall and season. A shipping record can show transport, while a local farming account gives stronger evidence of cultivation.',
    question: 'Which trace most directly supports lasting adoption of a crop?',
    options: [
      'The crop appears on a departing ship’s manifest',
      'Repeated local evidence of planting and harvesting',
      'A visitor predicts high demand at the destination',
    ],
    answer: 1,
    hints: {
      '0': 'A list of cargo shows that someone planned to move a crop. Did it take root at the destination?',
      '2': 'A prediction records expectations. What would show that the practice continued over several seasons?',
    },
    reason: 'Repeated cultivation shows a change in practice. Shipment by itself demonstrates movement.',
    sources: [
      {
        name: 'OpenStax · Crossing the Atlantic',
        url: 'https://openstax.org/books/world-history-volume-2/pages/5-2-crossing-the-atlantic',
      },
      {
        name: 'OpenStax · European Colonization in the Americas',
        url: 'https://openstax.org/books/world-history-volume-2/pages/6-1-european-colonization-in-the-americas',
      },
    ],
  },
  {
    id: 'atlantic',
    title: 'Lives beyond a shipping register',
    date: '16th – 18th centuries',
    year: 1650,
    place: 'Atlantic world',
    coords: [-38.5, -12.97],
    topic: 'Slavery & resistance',
    lead: 'A ship’s record has a departure column and an arrival column. Where would someone looking for a family history begin?',
    story: [
      'European empires and private traders expanded the forced transportation of captive Africans across the Atlantic. Plantation production in Brazil and the Caribbean generated enormous demand for coerced labour. Captives endured confinement, separation and violence. People resisted on ships, escaped plantations and created communities that sustained family, cultural and political life under extreme pressure.',
      'Voyage records can establish routes and help historians estimate the scale of forced movement. They were often made for commerce and administration. Enslavers’ categories obscure names, kinship and individual experience. Researchers compare incomplete listings with other records and distinguish documented voyages from estimates for missing ones.',
    ],
    lens: 'A person appears differently in a voyage database, a legal petition and a family account. Preserve the purpose and limits of each source. A missing name is a limit of the archive.',
    prompt:
      'Compare the scope of a voyage record and a first-person account. Write one question each can answer better, and one ethical rule for joining them.',
    sample:
      'A voyage record can help reconstruct a route. A survivor’s account can describe separation and resistance. A shared port and year do not justify assigning an unnamed person to a particular ship.',
    question: 'Why separate documented counts from estimates of the transatlantic slave trade?',
    options: [
      'Estimates count only people identified by name',
      'The surviving records omit voyages and fields',
      'A recorded total already includes missing voyages',
    ],
    answer: 1,
    hints: {
      '0': 'Requiring names would exclude many people from the total. What can an estimate do when names are missing?',
      '2': 'An observed entry and an allowance for a gap have different origins. Where would information about a lost voyage enter a count?',
    },
    reason:
      'Estimation can address gaps in scale. It cannot restore the identity or testimony of every person whose experience was omitted.',
    sources: [
      {
        name: 'OpenStax · The Atlantic Slave Trade',
        url: 'https://openstax.org/books/world-history-volume-2/pages/5-4-the-atlantic-slave-trade',
      },
      {
        name: 'SlaveVoyages · Transatlantic estimates',
        url: 'https://www.slavevoyages.org/assessment/estimates',
      },
    ],
  },
  {
    id: 'khipu',
    title: 'A record you can hold',
    date: '15th – 16th centuries',
    year: 1490,
    place: 'Cusco',
    coords: [-71.97, -13.52],
    topic: 'Data representation',
    lead: 'When an administrator sent information along an Andean road, a runner might carry cords and knots.',
    story: [
      'Inka specialists maintained khipus, assemblies of cords attached to a main cord. Many surviving examples encode numbers through knot types and positions in decimal groups. Colour, attachment and grouping can distinguish categories. Information about people, obligations and stores helped organise a large empire linked by roads and relay runners.',
      'Researchers can often read numerical relationships more confidently than they can name the goods or communities those numbers represented. Colonial descriptions and surviving examples answer different questions. Some khipus may have carried information beyond accounts, and the extent of such uses remains an active question.',
    ],
    lens: 'A data structure includes relationships as well as values. A transcription that keeps only a total may discard the arrangement needed to understand categories or identify a subtotal.',
    prompt:
      'Model three cords with values 21, 34 and 55. Give two explanations for the third cord. What additional feature would help distinguish them?',
    sample:
      'It might be a subtotal of the first two or an independent quantity that happens to match. Repeating the same arrangement across several groups, with corresponding colours or attachment patterns, would strengthen the subtotal reading.',
    question: 'What can often be read on a khipu more securely than the name of a commodity?',
    options: [
      'A numerical relationship among grouped knots',
      'The words spoken when a cord was presented',
      'The identity of the official who ordered the record',
    ],
    answer: 0,
    hints: {
      '1': 'An oral explanation could add context beyond physical features. Which pattern can you still inspect?',
      '2': 'A name might depend on associated records. What can be tested by comparing knots on adjacent cords?',
    },
    reason:
      'Physical position and knot conventions support numerical readings. A category label may require context now missing.',
    sources: [
      {
        name: 'Cleveland Museum of Art · Inka khipu, 1940.469',
        url: 'https://www.clevelandart.org/art/1940.469',
      },
      {
        name: 'Smarthistory · The Inka khipu',
        url: 'https://smarthistory.org/inka-khipu/',
      },
      {
        name: 'UNESCO · Andean road system',
        url: 'https://whc.unesco.org/en/list/1459/',
      },
    ],
  },
  {
    id: 'silver',
    title: 'From Potosí to Manila',
    date: '16th – 17th centuries',
    year: 1571,
    place: 'Potosí',
    coords: [-65.75, -19.58],
    topic: 'Global economy',
    lead: 'Follow a silver coin backwards. The port where it changed hands may be thousands of kilometres from the mountain where its metal was extracted.',
    story: [
      'After Spanish exploitation of the deposits at Potosí began in the 1540s, the Andean city grew around mines, mills and waterworks. Colonial authorities adapted the mita into a coercive labour draft. Workers and communities bore the demands of extraction. Silver also came from mines in Mexico and moved through several routes.',
      'From the late sixteenth century, galleons linked Acapulco with Manila. American silver purchased Asian products including silk. It is possible to describe a global system without claiming that every coin in Manila came from Potosí. The mine of origin of a particular coin requires more specific evidence than a line across a map.',
    ],
    lens: 'A flow diagram describes possible connections. Tracing an individual object requires evidence at each handover. Mixing and reminting complicate that chain.',
    prompt:
      'Draw two possible origins and one shared port for silver. Identify what a mint mark establishes and what it leaves open.',
    sample:
      'Potosí and Mexican mining districts feed different routes into a trading network. A mint mark may locate where a coin was struck. Its metal may have been mixed or recycled before minting.',
    question: 'Why is a coin found in Manila insufficient to prove a direct voyage from Potosí?',
    options: [
      'The discovery site identifies the mint more reliably than the route',
      'Silver moved through several intermediaries and supply regions',
      'A mint mark specifies the port where the coin was shipped',
    ],
    answer: 1,
    hints: {
      '0': 'A findspot records where the coin ended up. What identifies the mining region or mint?',
      '2': 'A mark can identify where a coin was produced. Think about the stops it might make after leaving that place.',
    },
    reason:
      'Location of discovery describes one point in a chain. A direct route requires evidence of the intermediate steps.',
    sources: [
      {
        name: 'UNESCO · City of Potosí',
        url: 'https://whc.unesco.org/en/list/420/',
      },
      {
        name: 'OpenStax · The Rise of a Global Economy',
        url: 'https://openstax.org/books/world-history-volume-2/pages/6-2-the-rise-of-a-global-economy',
      },
      {
        name: 'Library of Congress · The founding of Manila',
        url: 'https://blogs.loc.gov/international-collections/2021/10/negotiating-empire-part-i-from-magellan-to-the-founding-of-manila-16th-18th-centuries/',
      },
    ],
  },
  {
    id: 'charts',
    title: 'What the chart leaves blank',
    date: 'c. 1500 – 1650',
    year: 1550,
    place: 'Mediterranean Sea',
    coords: [9, 39],
    topic: 'Cartography',
    lead: 'A coastline is crowded with names, yet the land behind it has almost none. Is the chart unfinished?',
    story: [
      'Portolan charts grew from Mediterranean seafaring traditions. They emphasised coastlines, ports, scales and networks of lines associated with compass directions. A sailor planning a passage needed a different set of details from an official calculating a land tax. Blank space might indicate a choice about use.',
      'As oceanic voyages expanded, mariners and mapmakers combined accumulated coastal knowledge with new observations. Charts could also display flags and claims to territory. The people whose knowledge informed the chart might be absent from its credits. An emblem placed on a coast can reveal an ambition without proving control of the interior.',
    ],
    lens: 'Every map is a selection. A representation optimised for navigation can be dangerously incomplete as a statement about population or ownership. Ask which decisions its symbols support.',
    prompt:
      'Inspect a chart in the Library of Congress guide. Pick a dense and a sparse area. Propose a user task that explains the difference and evidence that would challenge your reading.',
    sample:
      'A coastal sequence of names helps a pilot identify landfalls. Sparse inland names suit that task. Instructions for inland administration or evidence that the chart was primarily a presentation gift would complicate the interpretation.',
    question: 'What can a blank inland area on a coastal navigation chart establish by itself?',
    options: [
      'Few inland features were shown at that scale',
      'The interior was sparsely settled',
      'The mapmaker had no inland information',
    ],
    answer: 0,
    hints: {
      '1': 'A chart designed for sailing may omit a populous interior. Which observation holds regardless of settlement density?',
      '2': 'A maker can possess information and still choose to leave it out. Separate that decision from what the chart actually shows.',
    },
    reason:
      'An omission belongs first to the representation. Explaining the landscape requires more evidence.',
    sources: [
      {
        name: 'Library of Congress · Portolan charts',
        url: 'https://guides.loc.gov/nautical-charts/portolan-charts',
      },
      {
        name: 'OpenStax · Crossing the Atlantic',
        url: 'https://openstax.org/books/world-history-volume-2/pages/5-2-crossing-the-atlantic',
      },
    ],
  },
]
