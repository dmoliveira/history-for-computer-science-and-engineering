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
      'Baegun Hwasang and his disciples Seokcan and Daldam brought together teachings from earlier Buddhist works. A student could encounter passages from several teachers in one book. The metal type edition came from Heungdeok-sa temple. The next year’s blocks came from the monastery of Ch’wi’am. The difference between workshops matters. A monastery with skilled carvers and a place to keep blocks could make a different decision from one with a supply of cast characters.',
      'Imagine that a class needs another copy of a particular passage next year. With an intact block the printer can ink the page again. With loose type the printer can correct one character by lifting it out. If the workshop has already used those pieces to set a different book, someone must compose the passage again. The dates tell us that both methods were available. The choice of a particular method would be easier to explain with an inventory of the workshop.',
      'In Mainz the first stage required a skilled hand. A maker cut a reversed letter in relief on the end of a steel punch. A blow drove the punch into a softer metal, usually copper. The resulting cavity, called a matrix, showed the letter the right way round. Fitting the matrix to a mould made it possible to cast many identical raised letters. On paper, the reversed face of each piece would read correctly.',
      'A letter that stood too high could take the pressure of the press away from its neighbours. The casting tool helped regulate height, while a screw press spread the force across the sheet. Now look at a finished book. The Texas Bible has colourful letters of two kinds at the beginnings of books in its first volume. In the second, red and blue initials predominate. A reader could recognise the work of a second craftsperson after the printing was done.',
      'In 1517 Martin Luther challenged the sale of indulgences at Wittenberg. He sent his arguments to Archbishop Albert of Mainz, who passed them to Rome. Printed copies circulated in Germany as well. An archbishop could refer the matter to church authorities. A reader who bought a copy could discuss the argument with neighbours. A single count of copies would hide the very different powers of these readers.',
      'Survival also depends on later readers. The French diplomat Victor Collin de Plancy acquired the surviving volume of Jikji and took it to France. It passed through a private collection before reaching the national library. The Texas Bible is one of twenty surviving complete copies from a production of more than 150. Those figures describe different populations. We would need the original size of the Korean edition before comparing survival rates.',
    ],
    headings: {
      '4': 'Two ways to keep a page',
      '6': 'From punch to proof',
      '8': 'Who receives the argument?',
    },
    workshop: {
      title: 'Find the fault before printing again',
      setup:
        'A printer pulls two proofs from a trial page. Both show a pale letter at the same position. The same letter appears sharply elsewhere. A third proof on different paper again shows the pale letter. The printer has a spare piece of the same character.',
      task: 'Design a test that separates a fault in one piece of type from a fault at that position on the press. Specify what to keep constant and what result would justify another test.',
      hint: 'Move a single piece between two positions and track the piece as well as its position.',
      solution:
        'Exchange the pale letter with a clear copy of the same letter elsewhere on the page. Use the same paper, inking and pressure. If the pale impression travels with the piece, inspect its face and height. If it stays at the original position, check the seating of the type and the pressure there. If both print clearly, reseating the pieces may have changed the result. Repeat before committing paper to a full run.',
    },
    returnVisit: {
      title: 'How far does a correction travel?',
      notes: [
        {
          source: 3,
          text: 'The Ransom Center’s two volumes carry marks of work done by hand. Imagine a reader who corrects a date in the margin of one copy. A second reader consulting another copy might never see it. A workshop could reset the line for a future impression, but a collector would still have to identify which version was on the shelf.',
        },
        {
          source: 1,
          text: 'At CERN, Tim Berners-Lee wanted some links to retrieve information that changed as the equipment in a laboratory changed. A reader could follow a link today and again tomorrow and see two states of the same system. A colleague who copied the first result into a report would have a different record.',
        },
      ],
      task: 'An editor corrects a date after 40 printed pages and 40 saved web pages have circulated. The print shop needs 20 hours to reset and half an hour per impression. Estimate replacement labour. Design a way to warn readers of both versions.',
      example:
        'Replacing the 40 printed pages takes 20 + 40 × 0.5 = 40 hours in this model, before delivery. I would send an erratum naming the page, line and original reading to the known recipients. On the site I would keep a dated correction beside the revised text and put a version date on future downloads. A reader holding the earlier printout or saved file could check that date against the correction. Neither channel tells the editor who made an extra copy.',
    },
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
        supports: [1, 4, 5, 9],
        note: 'Find Coréen 109 and the paragraph on the xylograph, a woodblock print. Separate the completeness of a text from the age of a surviving copy.',
      },
      {
        name: 'City of Mainz · Gutenberg’s invention',
        url: 'https://mainz.de/en/microsite/gutenberg/erfindung/',
        kind: 'Overview',
        supports: [2, 6, 7],
        note: 'Follow the sequence from punch to matrix to cast letter. How many times can each part be used? Look for the word “reconstructed” under the press.',
      },
      {
        name: 'Harry Ransom Center · The Gutenberg Bible',
        url: 'https://www.hrc.utexas.edu/gutenberg-bible/index.html',
        kind: 'Object',
        supports: [2, 7, 9],
        note: 'Check the dating and materials of the Texas copy. Which features were added by hand, and how much of a print run can this copy alone establish?',
      },
      {
        name: 'OpenStax · World History 2, §5.1 · The Protestant Reformation',
        url: 'https://openstax.org/books/world-history-volume-2/pages/5-1-the-protestant-reformation',
        kind: 'Overview',
        supports: [3, 8],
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
      'Around 1400, Parameswara and his followers settled at a fishing village at the mouth of the Melaka River. The Orang Laut, whose name means sea people, had already sheltered others fleeing conflict. Their work protecting the waters from pirates made the anchorage attractive. Some merchants from as far away as India and China stayed. Residents could offer a newcomer information about customers long before the next ship arrived.',
      'Local products gave visitors reasons to trade. Miners extracted tin north of the city. Growers planted sago palms for the starch used in bread and noodles. Indian cloth, Chinese porcelain and spices from the islands passed through the port. A shipowner could buy from merchants who knew those markets and load several products for the voyage home. A journey through the strait alone offered no such opportunity.',
      'The sultanate also needed protection on land. The Ming admiral Zheng He visited Melaka repeatedly. When the kingdom of Ayutthaya threatened the port, envoys from China warned it away. Later, as Ming involvement receded, Melaka repelled attacks in 1446 and 1456. Merchants planning a return voyage had to judge whether the port would still be open when they came back.',
      'The four harbour officials supervised separate districts and collected taxes. The maritime section of the law of Melaka reached aboard a merchant ship. It dealt with quarrels and theft and set the order of trading when the ship arrived. The captain could sell first. Picture a captain and a passenger with similar cloth. The captain had the advantage of meeting the first buyers, when the market might offer the best price.',
      'Commercial rivalries helped decide the fate of the city. Some traders who knew of Portuguese attacks on Muslim merchants in India urged the sultan to oppose the newcomers. When Afonso de Albuquerque landed troops in 1511, some Hindu, Chinese and Burmese merchants helped him, seeking an advantage over competitors. A single label such as “the merchants of Melaka” can hide the choices that made conquest possible.',
      'The displaced sultan continued to attack from the Riau Islands. Later, Johor and the Dutch cooperated against the Portuguese and took the city in 1641. Compare that sequence with the buildings in the heritage record. A fortification may tell us about the priorities of whoever held the port when it was built. Its location alone cannot tell us where a fifteenth-century visitor paid tax.',
    ],
    headings: { '3': 'A harbour built by alliances', '6': 'Who may trade first?' },
    workshop: {
      title: 'The captain’s place in the queue',
      setup:
        'A ship carries four bales for the captain and four for a passenger. In this simplified market, the first five bales sell for nine coins each. Buyers will pay only six coins for each remaining bale. All eight are identical and all sell.',
      task: 'Calculate each seller’s receipts if the captain trades first. Next alternate one bale from each seller, starting with the captain. Who gains from the change? What stays the same?',
      hint: 'Write the eight sale prices in order. Mark which seller gets each of the five high prices.',
      solution:
        'In the first arrangement the captain receives 4 × 9 = 36 coins. The passenger gets 9 + 3 × 6 = 27. With alternating sales the captain gets three high prices and one low, for 33. The passenger gets two of each, for 30. The total remains 63. The rule shifts three coins to the passenger in this example. Actual prices could depend on quality, credit and the timing of buyers’ arrivals.',
    },
    returnVisit: {
      title: 'Why did the ship wait?',
      notes: [
        {
          source: 1,
          text: 'A merchant visiting Melaka could expect a district official and rules about when a passenger could sell goods. A passenger who had reached port might still have to wait for the captain to finish trading. A long stay could mean that there were many customers. It could also mean a seller had little control over the timing of a sale.',
        },
        {
          source: 1,
          text: 'In the earlier western Indian Ocean, seasonal winds could keep merchants on shore until a favourable crossing became possible. During these stays people encountered languages, ideas and customs across the region. A sailor could leave goods with a partner and wait for passage. Counting ships would miss people who remained on land.',
        },
      ],
      task: 'Two fictional ships wait 12 days each. One repairs a sail on day two and first sells cargo on day eleven. The other makes weekly purchases and leaves a partner behind. Make a table of possible reasons for staying. What observation would most help you distinguish them?',
      example:
        'I would record wind, repair dates, the first and last sales, and any arrangements for credit or storage. The first ship could have waited for a market or a safe departure. The second gives stronger evidence of continuing business through its partner. I would look for a return visit by that second ship during a season when the wind allowed passage without stopping. A new sale in those conditions would strengthen the case for a deliberate trading stop.',
    },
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
        supports: [1, 3, 4, 5, 6, 7, 8],
        note: 'Look up the four districts and their officials. Compare the services available to merchants with the political changes of 1511.',
      },
      {
        name: 'UNESCO · Melaka and George Town, Historic Cities of the Straits of Malacca',
        url: 'https://whc.unesco.org/en/list/1223/',
        kind: 'Overview',
        supports: [2, 8],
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
      'Consider a farmer working a chinampa, a cultivated plot built up in the shallows. Canals alongside the plot supplied water and a way to move the harvest. A boat could carry food to buyers without joining the traffic on a causeway. By the early sixteenth century the population of Tenochtitlan may have reached 200,000 or more. The city depended on the work of people who maintained the channels as well as those who grew the crops.',
      'Food also travelled as tribute. The empire demanded different goods from different provinces. Communities close to the capitals could supply bulky produce. From the distant Gulf coast came a demand for sixteen thousand rubber balls for the ball game. Distance alone cannot explain that choice. The local availability of rubber and the uses of the balls at court both matter.',
      'The same system that provisioned the city could create enemies. The demands of rulers for goods, labour and captives placed considerable pressure on subject peoples. An obligation to send workers could take people away from their own fields. When outsiders offered an alliance against the Mexica, local rulers had to weigh the cost of supporting a new military force against the obligations they already faced.',
      'Tlaxcala had long opposed the Mexica. Its leaders had reasons of their own to join Cortés. Even arranging an alliance required someone who could make a proposal understood across languages. Malintzin, an Indigenous woman who had been enslaved, served as a chief interpreter. Later the colonial government gave her and some Tlaxcalans grants called encomiendas, which allowed their holders to claim labour from Indigenous communities.',
      'Turn to the epidemic in Book 12. The Spanish account places its onset in the month named Tepeilhuitl and describes the effects of the illness on people’s faces and limbs. The Nahuatl heading connects the illness with the departure of the Spaniards. Read the notes beside the translations. A translator who supplies the modern name of a disease is making a choice about how to convey a historical description.',
      'A household caring for sick relatives needed food and drinking water even when fewer people could gather either. Imagine what a closure of a delivery route meant in that setting. The illness helps explain how difficult it could be to keep the city supplied. The decision to attack those routes belongs to the history of the siege. The manuscript gives us a reason to ask about that interaction, while leaving the number of deliveries unknown.',
    ],
    headings: { '4': 'Feeding an island capital', '7': 'A campaign fought in several languages' },
    workshop: {
      title: 'Date a passage twice',
      setup:
        'A museum draft reads “In 1521 an eyewitness recorded a smallpox outbreak during the final siege.” On folio 53r the accounts place the epidemic around the departure of the Spaniards and before their return to attack the city. The manuscript took shape decades later.',
      task: 'Rewrite the label in two sentences. Give one date for the military event and a relative date for the outbreak. Add a note explaining what would establish the author’s personal presence.',
      hint: 'Ask separately when something happened and when someone wrote the surviving account.',
      solution:
        'Book 12 describes an epidemic after the Spaniards left Mexico and before their return for the final campaign against Tenochtitlan in 1521. Nahua contributors and Sahagún prepared the surviving manuscript decades later. I would look for a named informant who describes where they were during the outbreak and how they knew the people affected. A statement written in the first person could help, especially if another record placed that speaker there.',
    },
    returnVisit: {
      title: 'A line across the lake',
      notes: [
        {
          source: 1,
          text: 'The causeways connected the island capital to the shore. Canals served the cultivated plots and gave boats access to other parts of the city. A map showing a road and a channel side by side invites a question about what each can carry. A route for a boat might be of little use to someone carrying provisions on foot.',
        },
        {
          source: 1,
          text: 'At Çatalhöyük, thousands of years earlier, archaeologists reconstruct passage over roofs and entry to rooms by ladder. Two households could share a wall without sharing an entrance. Even where a crossing looks possible, a plan gives us little direct information about a neighbour’s permission to use it.',
        },
      ],
      task: 'Draw a path from a lakeside farm to a market by causeway and another by boat. Now close the causeway. Mark who can still travel. Compare your drawing with a roof path that ends at a ladder. What second condition would make each path unusable?',
      example:
        'On my sketch a boat owner can reach the market by canal after the closure. A farmer on foot now needs permission to board a boat and enough space for the harvest. A force controlling the landing could stop both. On the roof plan, removing the ladder leaves the route across the roofs intact while cutting off access to the room. The first drawing needs evidence of military control and available vessels. The second needs evidence of entrances and household access.',
    },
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
        supports: [1, 4, 5, 6, 9],
        note: 'Find the descriptions of the lake city and its tribute network. Which connections carried food, and which might also have created political opposition?',
      },
      {
        name: 'OpenStax · World History 2, §6.1 · European Colonization in the Americas',
        url: 'https://openstax.org/books/world-history-volume-2/pages/6-1-european-colonization-in-the-americas',
        kind: 'Overview',
        supports: [2, 7, 9],
        note: 'Follow the sequence of alliances and the assault on the city. Distinguish the goals of Indigenous allies from those of Cortés.',
      },
      {
        name: 'Getty · Digital Florentine Codex, book 12, folio 53r',
        url: 'https://florentinecodex.getty.edu/en/book/12/folio/53r',
        kind: 'Document',
        supports: [3, 8, 9],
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
      'Leaf through a herbal and try to find the same plant outside. A flower may have faded before the seeds are ready. A leaf may have been eaten by an insect. Leonhart Fuchs wanted readers to recognise a species at several stages. His artists could show flowers on one side and seeds on the other, combining observations made over time. The image offered a way to identify a plant even when part of it was missing.',
      'Over five hundred woodcuts accompanied the text. Two artists and the woodcutter appear in the book. The fine lines leave room for someone to apply colour by hand. The Linda Hall Library’s copy is uncoloured. A student interested in the cutting can follow the outlines clearly there. A reader who needs to distinguish plants by colour might gain more from a coloured copy, provided the colourist had reliable information.',
      'For Indigenous communities in the Americas, maize had a history of use stretching back thousands of years. In other parts of the world someone encountering it for the first time would need to decide how to prepare it. A different journey shows how much the purpose mattered. Spanish and Portuguese settlers wanted wheat for communion wafers and grapes for sacramental wine. A small religious community could sustain demand for a crop that few neighbours ate.',
      'Animals could change the prospects of a field without anyone buying seed. Settlers allowed livestock to wander, and pigs damaged Indigenous crops. People who had planted a field could lose their harvest to animals owned by someone else. A record of the number of animals arriving would tell us little about whose land they entered, who tried to stop them or who bore the cost.',
      'Sugar cane grew well in the Caribbean. Rising demand for sugar encouraged plantation owners to seek workers they could compel to labour. Spanish colonists also used the encomienda system to claim work from Indigenous people. These arrangements differed in law and in the people they targeted. A history of a sack of sugar needs to ask how a particular estate obtained land and labour as well as how the cane reached the island.',
    ],
    headings: { '3': 'An artist chooses a season', '5': 'What makes a crop useful?' },
    workshop: {
      title: 'A picture of three seasons',
      setup:
        'A student draws a plant using three dated observations. In May it has buds and short leaves. In July it has flowers and long leaves. In September it has dry seeds and long leaves. The student draws buds, flowers and mature seeds on a single stem.',
      task: 'Write a caption that helps a gardener identify the plant. Then design a record that would let a researcher check which features appeared together and when.',
      hint: 'Give each observation its own date. Keep a link from every feature in the drawing to the observation that supplied it.',
      solution:
        'My caption reads “One plant across a season. Look for spring buds, summer flowers and dry seeds in autumn.” I would keep three rows with the date, plant identifier, features observed and a link to the original sketch. The drawing’s flower points to July and its seeds to September. Long leaves appear in both rows. The composite serves identification. To claim that flowers and mature seeds occurred together I would need an observation showing both at once.',
    },
    returnVisit: {
      title: 'Five harvests from the same seed',
      notes: [
        {
          source: 2,
          text: 'A crop can travel for a narrowly defined purpose. In the Americas, wheat for communion could have a regular use even where most households preferred other foods. A church account mentioning flour every year might record purchases from abroad. A farmer’s record of seed kept for next year would answer a different question.',
        },
        {
          source: 1,
          text: 'In Southwest Asia, archaeologists distinguish cultivation from inherited changes in plants. The remains of cereal stalks can reveal how ears broke apart. The proportion of particular forms changed over time. A community might tend and sow plants for many seasons while the remains continued to resemble those of wild plants.',
        },
      ],
      task: 'Two villages receive the same seed. Write a five-year history for each using a store record, a field observation and a food account. Make one crop spread and the other remain rare. Which trace would you want before calling either crop a staple?',
      example:
        'In the first village, growers keep some of the first harvest for seed. By year three, records show seed going to several households. In year five, meals regularly include the grain. In the second village, a small plot supplies a ceremonial meal each year and other fields stay in familiar crops. Both stores have grain in year five. I would want household food accounts across seasons and evidence of how much each family ate before describing a staple.',
    },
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
        supports: [1, 3, 4],
        note: 'Compare the detail of maize with the caption and publication date. A botanical illustration records one way knowledge circulated. What would a harvest register add?',
      },
      {
        name: 'OpenStax · World History 2, §5.2 · Crossing the Atlantic',
        url: 'https://openstax.org/books/world-history-volume-2/pages/5-2-crossing-the-atlantic',
        kind: 'Overview',
        supports: [2, 5, 6, 7],
        note: 'Locate the discussion of contact in the Caribbean. Keep the movement of organisms separate from the use of violence and the institutions that organised labour.',
      },
      {
        name: 'OpenStax · World History 2, §6.1 · European Colonization in the Americas',
        url: 'https://openstax.org/books/world-history-volume-2/pages/6-1-european-colonization-in-the-americas',
        kind: 'Overview',
        note: 'Compare the effects of colonisation in two places. Ask which changes came from local political decisions as well as contact.',
        supports: [7],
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
      'Equiano begins with a household. He and his sister were looking after the house while the adults worked. He describes the kidnappers coming over the walls and taking the children into the woods. Later that night the children refused food. The following day they pleaded to stay together. A chronology that begins when a captain took people aboard would leave out this entire sequence of struggle, loss and choice.',
      'Read on to the meeting at another house. Equiano remembers his sister running to him. For a time neither could speak. They held hands through the night, then were separated again in the morning. The published account gives us his memory of her actions and his fear for her safety. To tell the story from her point of view would require evidence that she or someone close to her left.',
      'In the Caribbean and Brazil, sugar production linked people working in fields, mills and boiling houses. Freshly cut cane needed crushing quickly, often within a day. Workers cut stalks close to the ground, chopped them and carried them to the rollers. A delay in the field could affect the entire operation. The people exposed to the blades and the moving machinery had little power to refuse the work or slow it down.',
      'The familiar triangle of trade routes shows one possible sequence. British traders could carry rum to Africa, transport captives to the Caribbean and send molasses to North America. Look at what happens to the triangle if you start in Brazil or follow a person taken inland before reaching the coast. The route, the traders involved and the goods moving in the opposite direction could all change.',
      'An archive can leave two kinds of gap. A merchant might record a ship’s intended destination without knowing where it arrived. Another voyage might leave no surviving trace at all. David Eltis and Paul Lachance describe how researchers compared captains’ reports of ships sighted at sea with lists of known French voyages. A ship spotted by another captain could supply evidence where the records of its own voyage had disappeared.',
      'The researchers chose to estimate numbers of people embarked and disembarked. Ships varied in how many people they carried. Finding evidence for a missing voyage could change a count of journeys by one, while the effect on a count of people depended on what else the researchers could learn about that voyage.',
    ],
    headings: {
      '4': 'Before the Atlantic crossing',
      '6': 'Sugar and the demand for labour',
      '8': 'How much of the trade is visible?',
    },
    workshop: {
      title: 'Keep intentions apart from outcomes',
      setup:
        'These invented records are for practising a method. Entry A records 180 people embarked and 164 disembarked. Entry B records 220 embarked and no arrival figure. Entry C records an intention to purchase 200 people but gives no numbers for embarkation or arrival.',
      task: 'Write a statement about all three entries and a separate statement restricted to voyages with both figures. Explain whether subtracting the two known totals gives the number of deaths.',
      hint: 'Identify which figures refer to the same people before you subtract.',
      solution:
        'The records document 400 embarkations on A and B and 164 disembarkations on A. C gives an intention only. For A alone the difference is 16 people. I would look for evidence of deaths, transfers and the scope of the counts before explaining that difference. The gap of 236 between the two totals includes 220 people whose arrival record is missing. It cannot measure mortality across these voyages.',
    },
    returnVisit: {
      title: 'A person in a public record',
      notes: [
        {
          source: 3,
          text: 'Equiano describes a second separation after a brief reunion with his sister. The choice of where to begin and end an excerpt matters. Ending at their reunion could leave a reader believing the children stayed together. Quoting only the first separation would lose the later encounter and the effort the children made to comfort each other.',
        },
        {
          source: 2,
          text: 'In 1936 Dorothea Lange made several photographs of Florence Owens Thompson and her children. A close view became widely known. A wider view shows more of their shelter. The Library of Congress also preserves a version of the famous photograph with a thumb visible in the foreground. A curator can distinguish a second exposure from an alteration to an existing one.',
        },
      ],
      task: 'Draft a caption for an exhibit showing a passage from Equiano beside a table of estimated crossings. Then choose one view from Lange’s series for a different exhibit. In each case, say what the reader would miss by seeing only that selection.',
      example:
        'I would identify Equiano as the author of a narrative published in 1789 and describe the children’s reunion and renewed separation before he reached the coast. I would give the table its own dates and explain how the estimates were made. For the other exhibit I would choose the wider photograph for its view of the shelter and name Thompson. I would link to the series so viewers could see how the closer framing and retouching affected the published image.',
    },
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
        supports: [1, 4, 6, 7],
        note: 'Compare the sections on forced passage and plantation labour. Identify who benefited from the system and how captive people resisted.',
      },
      {
        name: 'SlaveVoyages · Transatlantic estimates',
        url: 'https://www.slavevoyages.org/assessment/estimates',
        kind: 'Data',
        supports: [2, 8],
        note: 'Check the selected dates, departure and arrival regions, and whether the table presents estimates. Record the filters alongside any total. The interactive table needs JavaScript.',
      },
      {
        name: 'Olaudah Equiano · The Interesting Narrative, vol. I, chapter II (1789, Hanover)',
        url: 'https://history.hanover.edu/texts/equiano/equiano_ch2_a.html',
        kind: 'Testimony',
        supports: [3, 4, 5],
        note: 'Read the opening of chapter II on the family and separation. Identify the author, the people remembered and the gap between the event and publication. The passage describes violence.',
      },
      {
        name: 'David Eltis and Paul F. Lachance · Estimates of the Size and Direction of Transatlantic Slave Trade (2010, PDF)',
        kind: 'Method',
        url: 'https://www.slavevoyages.org/documents/download/2010estimates-method.pdf',
        note: 'Read the opening pages for two different problems. How do the authors handle missing information about a known voyage and voyages missing altogether?',
        supports: [8, 9],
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
      'Start with the loop at the left end of a typical main cord and follow it towards the loose end. A pendant hangs from the main cord. Another may hang from that pendant. A record keeper could put a detail next to the group it qualified. Imagine a storekeeper tying a subsidiary cord to a record of maize deliveries. It might record a contribution from one household or a quantity set aside. The attachment alone leaves both possibilities open.',
      'The maker could twist strands of different colours together to make stripes or a mottled surface. Some colours came from the fibres themselves and others from dye. Someone reading by touch could follow the attachments and count knots. To distinguish two differently coloured cords of the same material, that reader would need light or some other way of identifying their positions in the group.',
      'Try reading a cord with three groups of knots. The group nearest the loose end gives the units. A figure-eight knot there means one. For two through nine, count the turns in a single long knot. Higher up, count the separate overhand knots in each group. In a decimal arrangement, three such knots in the tens position mean thirty. The same number of knots in the hundreds position means three hundred.',
      'An empty place can matter. Compare a cord with two hundreds, no tens and four units with one that has two tens and four units. Both have two overhand knots and a long knot with four turns. To distinguish 204 from 24, inspect the neighbours. An aligned group of tens on another cord can help locate the gap. A single detached cord might be much harder to read.',
      'Specialists known as khipukamayoq kept and interpreted these records. In the early seventeenth century Garcilaso de la Vega described keepers using numbers to recall historical events. If a trained reader could tell a story from a cord, which details came from the record and which from memory? A second reader trained elsewhere might agree on the number and give a different account of the event.',
    ],
    headings: {
      '3': 'Following the cord',
      '5': 'A number in three places',
      '7': 'Who could explain a record?',
    },
    workshop: {
      title: 'Repair a damaged group',
      setup:
        'In a teaching model the first pendant has two hundreds, one ten and a long knot with four turns. The second has one hundred, no tens and a figure-eight knot. The last has three hundreds, one ten and a damaged units group. A student thinks it gives the total.',
      task: 'Decode the first two pendants. If the last is a total, what should the damaged group contain? Give one check on the student’s interpretation.',
      hint: 'Add the values by place. Look for another group of three pendants with the same layout.',
      solution:
        'The first gives 214 and the second 101. Their sum is 315. A long knot with five turns would complete the third cord under the student’s interpretation. I would look for repeated groups with a distinctive final pendant and test the sums on undamaged cords. If the pattern holds, the total becomes more plausible. Even then, restoring an imagined knot on a drawing needs a label identifying the proposed repair.',
    },
    returnVisit: {
      title: 'What happens when the order changes?',
      notes: [
        {
          source: 2,
          text: 'On a khipu, a cord attached to a pendant could record an exception or a subset. If someone copied the values onto loose slips of paper, the relationship might disappear. Moving the whole pendant with its attachments would preserve part of the structure. Moving the subsidiary cord alone would change the group to which it belonged.',
        },
        {
          source: 1,
          text: 'For a Jacquard loom, a designer transfers a pattern from a grid to a series of cards. Each card is read in turn. The same set of cards in a different sequence can produce a new arrangement of rows. The effect is visible in the fabric, where the weaver can compare it with the design.',
        },
      ],
      task: 'Make a cord record with two groups of different sizes and a three-row weaving pattern. Reverse both orders. State what a reader can still recover from each record and what you need to know before claiming that the meaning has changed.',
      example:
        'My two pendants record 20 and 35, with two subsidiary cords attached to the first and one to the second. Reversing the pendants preserves the sum and the links to their children. I need a key to know whether the first position identifies a particular store. My three weaving rows are left, middle and right. Reversing them sends the diagonal the other way if the loom starts at the same edge. Here I can test the order against the intended cloth.',
    },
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
        supports: [1, 3],
        note: 'Compare the full view with the material description and dimensions. Try following one pendant without assigning it a commodity.',
      },
      {
        name: 'Smarthistory · The Inka khipu',
        url: 'https://smarthistory.org/inka-khipu/',
        kind: 'Research',
        supports: [2, 3, 4, 5, 6, 7],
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
      'Start with a household leaving home for Potosí. Under Toledo’s arrangements, authorities recruited roughly fourteen thousand men from seventeen provinces. Their families came with them. Local leaders supervised the workers during a year in the mines and mills. A count of the men assigned to work gives only part of the cost to a community that had to keep its fields productive during their absence.',
      'The authorities divided the workers into three groups. In principle a man worked a compulsory turn of one week, then had two weeks away from that duty. Some of the same men took paid work by the day during those weeks. A payroll could therefore describe a man as a hired worker while a second record listed him among the men obliged to come to the city.',
      'In the seventeenth century some men made a payment through their local authorities in place of service. Mine and mill owners could use the money to hire workers. They could also keep it. Other families moved to provinces where the obligation did not apply. Even a falling count of workers reporting for duty could conceal several different changes in the way labour was organised.',
      'The Spanish at Cebu knew of the market for silver in China. Merchants from Mindoro and Luzon learned that the newcomers had silver and came to Cebu with two ships loaded with Chinese goods. For several years the Spanish depended on these intermediaries. A map that draws one line from Mexico to the Philippines leaves out the people who first made these exchanges possible.',
      'Manila came under Spanish rule in 1571 with help from local allies. Chinese merchants in the city supplied goods and extended credit. Across the Pacific, ships carried silver west from Acapulco and goods including silk and ceramics east. Other vessels carried silver onward to China. A merchant who paid for a shipment on credit could make a sale well before the silver to settle the debt arrived.',
      'The timing of these changes is a clue to a historical question. The reorganisation of work at Potosí and the establishment of Spanish Manila both belong to the 1570s. Did a particular change in the labour demands on an Andean community help finance a particular shipment? A historian would need records connecting the output of a mill with merchants, ports and payments over time.',
    ],
    headings: { '3': 'A year in the mining city', '6': 'The merchants who connected two oceans' },
    workshop: {
      title: 'Count the workers once',
      setup:
        'A fictional register lists twelve men in a rotation. Four serve a compulsory turn each week. A separate payroll lists six men hired this week, three of them also listed in the rotation. Those three are among the eight away from compulsory duty.',
      task: 'How many different men worked this week? How many of them were subject to the rotation? Explain what changes when the question becomes how many men the two registers name altogether.',
      hint: 'Draw a set for the entire rotation and another for the payroll. The four on duty are a subset of the rotation.',
      solution:
        'This week four men served and six worked for pay, so ten worked. Seven of the ten were subject to the rotation. The registers together name twelve plus six minus three, or fifteen distinct people. The remaining five members of the rotation are absent from this week’s work records. A count of ten describes activity during a week. A count of fifteen describes the reach of two administrative records.',
    },
    returnVisit: {
      title: 'The journey behind a maker’s mark',
      notes: [
        {
          source: 2,
          text: 'The Manila trade depended on merchants who knew markets on both sides of the Pacific and on suppliers who extended credit. A receipt for silver in Manila could identify the merchant who accepted it. The ship that carried it, the people who cast it and the mine that supplied the ore might each appear in a different archive.',
        },
        {
          source: 1,
          text: 'In 1958 Jack Kilby demonstrated a circuit on a piece of germanium at Texas Instruments. Gold wires connected the elements. A photograph of the device can show where the wires ran. To establish who refined the gold or which batch reached the laboratory, a researcher would need records of supply and assembly.',
        },
      ],
      task: 'Imagine a coin marked with a mint and a circuit marked with a laboratory name. Trace silver and gold backwards from those marks. Name two records worth seeking for each and one point at which even a good paper trail could fail.',
      example:
        'For the coin I would seek a mint register and an ore or bullion receipt with a matching batch reference. For the circuit I would look for an assembly notebook naming the wire spool and a supplier’s record of that shipment. Both chains could break when a refiner mixed metal from many sources. I could still identify a workshop or shipment, but I would report the possible sources of the mixture without assigning the object to a single mine.',
    },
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
        supports: [1, 3, 4, 5, 8],
        note: 'Find the discussion of Toledo’s reforms and the terms mitayo and minga. Check how the author distinguishes the sixteenth-century background from later labour relations.',
      },
      {
        name: 'Library of Congress · Negotiating Empire, part I, the founding of Manila',
        url: 'https://blogs.loc.gov/international-collections/2021/10/negotiating-empire-part-i-from-magellan-to-the-founding-of-manila-16th-18th-centuries/',
        kind: 'Overview',
        supports: [2, 6, 7, 8],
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
      'In the Library of Congress description of Vellum 12, the marks that indicate north are fleurs-de-lys, stylised lilies. Turn a sketch of the chart until those marks point upwards. What was at the top of the sheet now lies to the west. Two more compass roses sit in Iberia beyond the ring around Sicily. A navigator working in the western Mediterranean could start with one of those.',
      'Lines called rhumbs run across the water and connect the roses. A rose gives a set of directions from a common point. A sailor could compare the line between two ports with a parallel line through a rose to find a bearing. Two lines that cross at sea may simply describe different directions. Before turning an intersection into a stop on a route, look for a named place or a reason to change course there.',
      'The chart includes four scale bars. The catalogue leaves their units unidentified. Suppose a distance on a reproduction spans half a bar. You can report that proportion or compare it with another passage on the same sheet. To give the distance in miles you would need to know which bar to use and how the maker divided it. A larger image on a screen will change the number of pixels without resolving either question.',
      'At the top of the original sheet a large rose encloses an image of the Madonna and Child. A visitor could admire the decoration while a sailor studied the network of lines. Some charts were made for display. A lavish image gives us a reason to consider that purpose. Traces of repeated folding, wear near a port or a record of someone buying a chart for a voyage could change the balance of the evidence.',
      'Charts of this kind appear in the late thirteenth century. Their emphasis on coastal names suited short passages, particularly in the Mediterranean. The Library’s guide warns against extending the method across an ocean without accounting for the curvature of the earth. Even a useful coastal direction leaves a navigator with a practical question. How much will currents and wind push the vessel away from the intended line?',
    ],
    headings: { '4': 'Find north before finding a port', '7': 'Who was the chart made for?' },
    workshop: {
      title: 'Rotate a chart without changing the voyage',
      setup:
        'On a teaching sketch with north to the right, a harbour lies six grid squares to the right and two squares down from a headland. A second harbour lies three squares to the right of the first. Each square has the same width and height.',
      task: 'Give the direction of each leg. Redraw the route with north at the top. If the grid had no scale, what distance comparison could you still make?',
      hint: 'With north on the right, face that way. The bottom edge is on your right hand, towards the east.',
      solution:
        'The first leg runs north and a little east. The second runs due north. On the rotated sketch the first harbour is six squares up and two to the right. The next is three squares farther up. The straight first leg measures √40 squares, a little over twice the second leg’s length of three squares. A conversion to nautical miles needs a scale. A real boat might travel farther than either straight segment.',
    },
    returnVisit: {
      title: 'From a coastline to an itinerary',
      notes: [
        {
          source: 2,
          text: 'On a portolan chart a reader can follow the sequence of names around a headland and see how the coast changes direction. A list of the same names preserves their order. It could be very useful to a traveller checking the next stop. A bend in the coast and the possibility of a shorter crossing might disappear from the list.',
        },
        {
          source: 1,
          text: 'In his account of the Persian Royal Road, Herodotus describes stages with resting places. For Lydia and Phrygia he gives twenty stages and a total of ninety-four and a half parasangs. The total gives an average distance per stage. A traveller planning to reach the next resting place before dark would want the distance of that particular stage.',
        },
      ],
      task: 'Sketch three coastal stops A, B and C with B on a headland. Record a possible direct passage from A to C as well. Compare your list with the road account. Calculate the average stage and add one field a traveller would need in each record.',
      example:
        'My coastal list has A to B, B to C and A to C. It shows two ways to reach C. I would add a bearing and a note on the conditions under which the crossing was possible. The road account gives 94.5 ÷ 20 = 4.725 parasangs per stage on average. I would add a distance for each stage, leaving it unknown until I could verify it. Using that mean for every day could leave someone short of shelter.',
    },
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
        supports: [1, 4, 5, 6, 7],
        note: 'Zoom in on Sicily and the compass roses. Use the catalogue note about the fleurs-de-lis to check your orientation. Retain the uncertainty in the date.',
      },
      {
        name: 'Library of Congress · Portolan charts',
        url: 'https://guides.loc.gov/nautical-charts/portolan-charts',
        kind: 'Overview',
        supports: [2, 3, 5, 7, 8],
        note: 'Compare Vellum 12 with Jaume Ollives’s Vellum 6. Which waters are included in each chart? Do the catalogue entries express equal confidence about their dates?',
      },
    ],
  },
]
