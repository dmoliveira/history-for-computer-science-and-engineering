import type { Study } from './types.ts'

export const studies: Study[] = [
  {
    id: 'printing',
    title: 'What changed when type moved?',
    date: '1377 – c. 1455',
    year: 1377,
    place: 'Cheongju and Mainz',
    coords: [127.49, 36.64],
    topic: 'Publishing',
    lead: 'A printer finds an error in the first line of a book. How many readers will receive the same mistake?',
    story: [
      'At Cheongju in Korea, printers used movable metal type in 1377 to print a Buddhist work known as Jikji. The second volume survives in Paris. A woodblock edition of the complete text, dated 1378, survives in Korea. Why would printers still carve whole pages when they could rearrange individual characters?',
      'In Mainz in the mid-1450s, Johannes Gutenberg and Johann Fust published a Latin Bible. A printer could cast many pieces of type from one matrix, arrange them on a page and use a press to transfer the ink. In the copy now in Texas, readers can still see decoration added by hand. Which costs would recur with each copy, even after the type was set?',
      'Printed arguments circulated during the European Reformation alongside manuscripts and oral debate. A production date can establish that a method was in use by then. It does not fix its invention or show how it reached another workshop.',
    ],
    lens: 'A fixed setup cost changes which jobs are economical. A common master also turns one editorial error into a shared fault. Ask where to insert a check before multiplying the work.',
    prompt:
      'In a toy model, copying one page takes four hours per copy. Preparing type takes 20 hours, then each impression takes half an hour. At which whole number of copies does printing first save time? What cost of a second run is missing?',
    sample:
      'Compare 4n with 20 + 0.5n. At six copies the totals are 24 and 23 hours. For a reprint, preparation depends on whether the type remained set or was redistributed to compose another page.',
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
        name: 'Bibliothèque nationale de France · Jikji, Coréen 109',
        url: 'https://www.bnf.fr/en/jikji-treasure-world-printing',
        kind: 'Object',
        supports: [1],
        note: 'Find Coréen 109 and the paragraph on the xylograph, a woodblock print. Separate the completeness of a text from the age of a surviving copy.',
      },
      {
        name: 'City of Mainz · Gutenberg’s invention',
        url: 'https://mainz.de/en/microsite/gutenberg/erfindung/',
        kind: 'Overview',
        supports: [2],
        note: 'Follow the sequence from punch to matrix to cast letter. How many times can each part be used? Look for the word “reconstructed” under the press.',
      },
      {
        name: 'Harry Ransom Center · The Gutenberg Bible',
        url: 'https://www.hrc.utexas.edu/gutenberg-bible/index.html',
        kind: 'Object',
        supports: [2],
        note: 'Check the dating and materials of the Texas copy. Which features were added by hand, and how much of a print run can this copy alone establish?',
      },
      {
        name: 'OpenStax · World History 2, §5.1 · The Protestant Reformation',
        url: 'https://openstax.org/books/world-history-volume-2/pages/5-1-the-protestant-reformation',
        kind: 'Overview',
        supports: [3],
        note: 'Find the discussion of print in the Reformation. Which features of circulation depend on readers, printers and institutions as well as the press?',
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
      'A merchant arriving at Melaka, also written Malacca, entered a port linking the Indian Ocean and South China Sea. The sultanate assigned different groups of foreign merchants to four harbour officials, or shahbandars. A ship carrying textiles or spices needed more than an anchorage. Someone had to assess dues, connect customers and settle disputes.',
      'Portuguese forces took Melaka in 1511. Control of a fortress brought influence, yet ships could seek other ports and rulers could build new alliances. Aceh and Johor competed for trade. The historic streets visitors see today also bear traces of much later Dutch and British rule. Reading them as a plan of the fifteenth-century sultanate would collapse centuries of change.',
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
        name: 'OpenStax · World History 2, §2.2 · The Malacca Sultanate',
        url: 'https://openstax.org/books/world-history-volume-2/pages/2-2-the-malacca-sultanate',
        kind: 'Overview',
        supports: [1],
        note: 'Look up the four districts and their officials. Compare the services available to merchants with the political changes of 1511.',
      },
      {
        name: 'UNESCO · Melaka and George Town, Historic Cities of the Straits of Malacca',
        url: 'https://whc.unesco.org/en/list/1223/',
        kind: 'Overview',
        supports: [2],
        note: 'Identify the different periods represented in Melaka. The listing includes George Town too, so keep the evidence for each city separate.',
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
      'In 1521 the besiegers attacked access to food and water and used vessels on the lake. A recent smallpox epidemic had already caused great loss. An explanation based solely on European weapons overlooks the choices of Indigenous forces and the city’s reliance on its supply routes.',
      'A later record preserves another view. On folio 53r of Book 12 of the Florentine Codex, readers can compare accounts of the epidemic in Nahuatl and Spanish. Nahua scholars and artists worked with the Franciscan Bernardino de Sahagún decades after the siege. The two columns on a single page do not amount to two independent eyewitnesses.',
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
        name: 'OpenStax · World History 1, §8.3 · The Age of Empires in the Americas',
        url: 'https://openstax.org/books/world-history-volume-1/pages/8-3-the-age-of-empires-in-the-americas',
        kind: 'Overview',
        supports: [1],
        note: 'Find the descriptions of the lake city and its tribute network. Which connections carried food, and which might also have created political opposition?',
      },
      {
        name: 'OpenStax · World History 2, §6.1 · European Colonization in the Americas',
        url: 'https://openstax.org/books/world-history-volume-2/pages/6-1-european-colonization-in-the-americas',
        kind: 'Overview',
        supports: [2],
        note: 'Follow the sequence of alliances and the assault on the city. Distinguish the goals of Indigenous allies from those of Cortés.',
      },
      {
        name: 'Getty · Digital Florentine Codex, book 12, folio 53r',
        url: 'https://florentinecodex.getty.edu/en/book/12/folio/53r',
        kind: 'Document',
        supports: [3],
        note: 'Select the translations of both columns. Chapter 29 opens here. Compare its headings before following the account onto the next folio.',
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
      'After sustained Atlantic crossings began, Indigenous crops such as maize and potatoes reached new settings. A woodcut in Leonhart Fuchs’s herbal, published in Basel in 1542, shows maize in close detail. It establishes that a European book represented the plant by then. Could that one drawing tell us what people in Basel ate for dinner?',
      'Transporting seed, growing it in new soils and making it a staple were separate changes. Cattle and horses also transformed landscapes in the Americas. The term Columbian Exchange can make this history sound like a bargain among equals. Invasion, epidemics, dispossession and coerced labour devastated Indigenous communities. Losses differed across places and compounded one another.',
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
        name: 'Linda Hall Library · Leonhart Fuchs, maize woodcut in De historia stirpium (1542)',
        url: 'https://www.lindahall.org/about/news/scientist-of-the-day/leonhart-fuchs/',
        kind: 'Object',
        supports: [1],
        note: 'Compare the detail of maize with the caption and publication date. A botanical illustration records one way knowledge circulated. What would a harvest register add?',
      },
      {
        name: 'OpenStax · World History 2, §5.2 · Crossing the Atlantic',
        url: 'https://openstax.org/books/world-history-volume-2/pages/5-2-crossing-the-atlantic',
        kind: 'Overview',
        supports: [2],
        note: 'Locate the discussion of contact in the Caribbean. Keep the movement of organisms separate from the use of violence and the institutions that organised labour.',
      },
      {
        name: 'OpenStax · World History 2, §6.1 · European Colonization in the Americas',
        url: 'https://openstax.org/books/world-history-volume-2/pages/6-1-european-colonization-in-the-americas',
        kind: 'Overview',
        note: 'Compare the effects of colonisation in two places. Ask which changes came from local political decisions as well as contact.',
      },
    ],
  },
  {
    id: 'atlantic',
    title: 'Lives beyond a shipping register',
    date: '16th – 19th centuries',
    year: 1650,
    place: 'Atlantic world',
    coords: [-38.5, -12.97],
    topic: 'Slavery & resistance',
    lead: 'A ship’s record has a departure column and an arrival column. Where would someone looking for a family history begin?',
    story: [
      'European empires and private traders expanded the forced transportation of captive Africans across the Atlantic. Plantation production in Brazil and the Caribbean generated enormous demand for coerced labour. Captives endured confinement, separation and violence. People resisted on ships, escaped plantations and created communities that sustained family, cultural and political life under extreme pressure.',
      'Voyage records can help reconstruct routes. Most served commercial or administrative purposes. A database distinguishes surviving records from estimates that try to account for gaps. People embarked and people disembarked are also different measures. Neither column was designed to describe a family.',
      'In chapter II of his 1789 narrative, Olaudah Equiano recounts being kidnapped alongside his sister and separated from her. Reading a published recollection requires attention to audience, memory and purpose. It also puts a relationship into view that a voyage total cannot preserve. We have no basis here for matching the passage to a particular database row.',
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
        name: 'OpenStax · World History 2, §5.4 · The Atlantic Slave Trade',
        url: 'https://openstax.org/books/world-history-volume-2/pages/5-4-the-atlantic-slave-trade',
        kind: 'Overview',
        supports: [1],
        note: 'Compare the sections on forced passage and plantation labour. Identify who benefited from the system and how captive people resisted.',
      },
      {
        name: 'SlaveVoyages · Transatlantic estimates',
        url: 'https://www.slavevoyages.org/assessment/estimates',
        kind: 'Data',
        supports: [2],
        note: 'Check the selected dates, departure and arrival regions, and whether the table presents estimates. Record the filters alongside any total. The interactive table needs JavaScript.',
      },
      {
        name: 'Olaudah Equiano · The Interesting Narrative, vol. I, chapter II (1789, Hanover)',
        url: 'https://history.hanover.edu/texts/equiano/equiano_ch2_a.html',
        kind: 'Testimony',
        supports: [3],
        note: 'Read the opening of chapter II on the family and separation. Identify the author, the people remembered and the gap between the event and publication. The passage describes violence.',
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
      'A main cord stretches across the Cleveland Museum’s Inka khipu. Look along it for pendant cords, smaller attachments, spaces and knots. The museum lists cotton and wool. A photograph may help you trace a knot group, but identifying the fibres is a different kind of observation.',
      'Inka specialists used khipus to keep track of people, stores and obligations across a road network. Many surviving cords express numbers through knot type and position in decimal groups. Colour, attachment and grouping can mark distinctions. Modern readers can often recover numerical relationships more confidently than the goods or communities represented. Possible uses beyond accounting remain an active question.',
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
        kind: 'Object',
        supports: [1],
        note: 'Compare the full view with the material description and dimensions. Try following one pendant without assigning it a commodity.',
      },
      {
        name: 'Smarthistory · The Inka khipu',
        url: 'https://smarthistory.org/inka-khipu/',
        kind: 'Research',
        supports: [2],
        note: 'Find the worked description of knot position and value. Distinguish a proposed numerical reading from evidence of what was counted.',
      },
      {
        name: 'UNESCO · Qhapaq Ñan, Andean Road System',
        url: 'https://whc.unesco.org/en/list/1459/',
        kind: 'Overview',
        note: 'Locate the roads and administrative sites. Consider how even a portable record depended on people, routes and places to stop.',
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
      'After Spanish exploitation of the deposits at Potosí began in the 1540s, the Andean city grew around mines, mills and waterworks. In the 1570s Viceroy Francisco de Toledo reorganised the mita, compelling Indigenous communities to supply workers. Mines also used hired labour. The same output figure can conceal very different obligations and constraints on workers.',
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
        name: 'Rossana Barragán Romano · Shifts in labour relations in the Potosí mines',
        url: 'https://doi.org/10.1017/S0020859016000511',
        kind: 'Research',
        supports: [1],
        note: 'Find the discussion of Toledo’s reforms and the terms mitayo and minga. Check how the author distinguishes the sixteenth-century background from later labour relations.',
      },
      {
        name: 'Library of Congress · Negotiating Empire, part I, the founding of Manila',
        url: 'https://blogs.loc.gov/international-collections/2021/10/negotiating-empire-part-i-from-magellan-to-the-founding-of-manila-16th-18th-centuries/',
        kind: 'Overview',
        supports: [2],
        note: 'Look for Acapulco and the movement of silver and goods. A description of a route does not give a chain of custody for any one coin.',
      },
      {
        name: 'UNESCO · City of Potosí',
        url: 'https://whc.unesco.org/en/list/420/',
        kind: 'Overview',
        note: 'Compare the mine, processing installations and waterworks in the site description. Which parts of the production chain are hardest to see today?',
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
      'On the chart the Library of Congress catalogues as Vellum 12, north points to the right. Eleven compass roses form a ring centred on Sicily. Before trying to recognise a coastline, find the direction markers. What would go wrong if you assumed north was at the top?',
      'Portolan charts grew from Mediterranean seafaring traditions. They emphasised coastlines, ports, scales and networks of lines associated with compass directions. A sailor planning a passage wanted different details from an official assessing land tax. Sparse inland detail may reflect a choice about use.',
      'Now compare two items in the Library’s guide. Some charts cover different waters, and the catalogue can give a more precise date for one than for another. Decide what evidence would let you attribute either chart to a particular workshop. Even a maker’s name might leave out pilots who supplied coastal knowledge.',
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
        name: 'Library of Congress · Mediterranean portolan chart, Vellum 12, c. 1550',
        url: 'https://www.loc.gov/item/2010588182/',
        kind: 'Object',
        supports: [1],
        note: 'Zoom in on Sicily and the compass roses. Use the catalogue note about the fleurs-de-lis to check your orientation. Retain the uncertainty in the date.',
      },
      {
        name: 'Library of Congress · Portolan charts',
        url: 'https://guides.loc.gov/nautical-charts/portolan-charts',
        kind: 'Overview',
        supports: [2, 3],
        note: 'Compare Vellum 12 with Jaume Ollives’s Vellum 6. Which waters are included in each chart? Do the catalogue entries express equal confidence about their dates?',
      },
    ],
  },
]
