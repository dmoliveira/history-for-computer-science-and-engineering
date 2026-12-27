import type { Seminar } from './types.ts'

export const oceans: Record<string, Seminar> = {
  'field-printing': {
    title: 'A page that still needs a pen',
    sections: [
      {
        title: 'The shapes waiting in a type case',
        paragraphs: [
          'A printer in Mainz preparing a page of Latin text needed many more shapes than the letters of the alphabet. A scribe could join two letters, abbreviate a familiar word or give a capital a distinctive form. A printer who wanted a familiar page had to decide which of those habits to reproduce in metal.',
          'Imagine setting a single line. One abbreviation might fit into a narrow gap where the full word would spill onto the next line. A piece of type combining two letters could save space. The compositor had to choose among available pieces while keeping an eye on how the line would look beside the others.',
          'The casting tool gave a workshop a way to produce many examples of one character. The metal had to cool quickly and withstand pressure. After casting, the worker removed the extra metal from the channel that had fed the mould. A standard height made it possible for many separate pieces to meet the same sheet at once.',
        ],
        sources: [['printing', 2]],
      },
      {
        title: 'Two volumes with different finishes',
        paragraphs: [
          'The Gutenberg Bible at the Harry Ransom Center in Texas survives in two volumes printed on paper. The first has two kinds of colourful opening letters. In the second, red and blue initials are more common. A reader can see a change in the appearance of the book without finding a change in the printed text.',
          'How did the decoration get there? A printer could leave room at the beginning of a book for a letter to be supplied by hand. The person who added it could choose colours or work to a pattern. An unfinished copy would show us the space the printer left. A finished one shows us how someone used it.',
          'This distinction also matters to a history of printing in Korea. The surviving volume of Jikji gives evidence of a particular metal-type edition. A later owner could add a mark to it, bind it again or keep it with other books. A catalogue of the edition and a description of the surviving copy answer different questions.',
        ],
        sources: [
          ['printing', 3],
          ['printing', 1],
        ],
      },
    ],
    exercise: {
      title: 'Trace a change on the page',
      rows: [
        ['Copy A', 'In a practice comparison a page has a blank space at the beginning of a chapter.'],
        ['Copy B', 'The same passage begins with a painted red initial. Its printed lines match A.'],
        ['Copy C', 'The printed words in the final line differ. The opening letter is also painted.'],
      ],
      choices: [
        [
          'The red letter in B alone.',
          'Hand finishing can explain the difference at the beginning of the chapter.',
        ],
        [
          'The changed wording in C.',
          'A difference in the printed line suggests a change in composition. The two painted initials concern another stage.',
        ],
        [
          'The blank in A proves the printer omitted a whole chapter.',
          'The passage survives. The space may have been reserved for an initial.',
        ],
      ],
      question: 'Which difference warrants checking whether the type was reset?',
      answer: 1,
      task: 'Prepare a record for each copy with separate fields for the printed text and later additions. Give a test that could distinguish a corrected line from a hand alteration. Explain why a count of surviving volumes cannot give the number that left the press fully decorated.',
      example:
        'A and B share the printed wording. A has an empty space and B has a painted initial. C has a different final line and a painted initial. I would inspect the changed words for impressions in the paper and compare the letter shapes with other printed lines. A later hand could have written over a printed word. I would also compare copies for the same change in the same place. Decoration could take place after the book left the workshop, so surviving painted letters give us no direct count of the copies finished there.',
    },
  },
  'connect-printing': {
    title: 'Who can find the right page?',
    sections: [
      {
        title: 'A book that can be entered in several places',
        paragraphs: [
          'A collection of teachings such as Jikji brings passages from several earlier works into a new arrangement. A reader looking for one teacher might need to recognise a name, recall the position of a passage or ask someone familiar with the book. The printer supplies a sequence of pages. The reader can choose where to enter it.',
          'In a large Bible, an initial that marks the beginning of a book can help someone find a passage. A person turning pages quickly can use a bright letter as a landmark. The same letter can also display the skill of the person who added it. Its role as a guide depends on what the reader already knows about the book.',
          'A printed index offers another possibility. A reader can start with a word, find a reference and move directly to a page. The index depends on the arrangement of the edition. Changes in page layout can make a perfectly copied reference point to the wrong passage.',
        ],
        sources: [
          ['printing', 1],
          ['printing', 3],
        ],
      },
      {
        title: 'A directory for a laboratory',
        paragraphs: [
          'In 1989 Tim Berners-Lee described an information problem at CERN. People left projects, equipment changed and knowledge about relationships was difficult to recover. A directory organised by department could tell a newcomer where someone worked. It might give little help in finding the people who understood a particular machine.',
          'The proposed system connected pieces of information through links. A document about a device might point to the group that used it, a report about a fault and a person who could help. The same report could be reached from another experiment without copying its contents into a second directory.',
          'Early Web pages at CERN linked to practical resources such as the telephone directory and guides to computers. The people maintaining those resources could update them locally. A link offered a way to find the current page. A student returning to an old report could also need a way to find the version that the experimenters had used.',
        ],
        sources: [
          ['web', 1],
          ['web', 2],
        ],
      },
    ],
    exercise: {
      title: 'Follow a reference after a change',
      rows: [
        ['First edition', 'In a practice book an index sends readers to page 48 for a diagram.'],
        ['Second edition', 'The diagram now appears on page 51. The old index was copied unchanged.'],
        [
          'Web page',
          'The laboratory keeps a stable address for its current diagram and replaces the image there each month.',
        ],
      ],
      choices: [
        [
          'Give only the stable address.',
          'It leads to the current image. A past version may have changed.',
        ],
        [
          'Copy the page number into every new edition.',
          'Page 48 points to the wrong place in the second edition.',
        ],
        [
          'Identify the edition and page, and preserve a dated version of the linked diagram.',
          'This provides a route back to the evidence the original reader used.',
        ],
      ],
      question: 'What should an editor do for a reader checking an old experiment?',
      answer: 2,
      task: 'Design a reference that works for a student using either printed edition. Then give a Web reference that distinguishes the latest diagram from a saved version. State how you would test both routes without access to the original author.',
      example:
        'I would name the book and the diagram, then give page 48 in the first edition and 51 in the second. A reader could also use the chapter heading if the pagination changed again. For the Web I would keep the stable address for the latest diagram and give the old experiment a link to a dated copy. I would ask a student to follow each reference and compare the labels on the diagram with those in the report. A working link alone cannot establish that the reader found the right version.',
    },
  },
  'field-melaka': {
    title: 'What makes a ship stop?',
    sections: [
      {
        title: 'A market beside the strait',
        paragraphs: [
          'A vessel moving between the Indian Ocean and the South China Sea could pass the mouth of the Melaka River. To persuade a captain to stop, the people of the port had to offer something worth the time and cost of landing. A sheltered anchorage, a reliable buyer or a supply of goods for the return trip could each make the difference.',
          'Consider a merchant carrying cloth from India. A ship arriving from China brings porcelain. Traders from islands further east have spices to sell. A buyer who can meet the other merchants in one place saves the work of finding a separate vessel for each journey. A resident who knows their usual times of arrival can help bring those people together.',
          'The growth of Melaka from a fishing settlement around 1400 depended on relationships of this kind. The Orang Laut helped protect the waters. The new rulers cultivated connections with the Ming court. A captain deciding where to stop could value protection from local attacks and confidence that the wider political situation would allow a return.',
        ],
        sources: [['melaka', 1]],
      },
      {
        title: 'The work of a harbour official',
        paragraphs: [
          'Foreign traders were assigned to four districts. An official known as a shahbandar supervised each district and collected taxes. A merchant with a disagreement might know where to take it. An official with a list of traders could also know whom to charge. The same arrangement offered a service and a way to collect revenue.',
          'Imagine a merchant whose ship carries goods belonging to several people. Who reports the cargo? A captain might present a list. A passenger could challenge the share attributed to a particular owner. A clerk could check the contents of a bale. Each step would affect both the merchant’s costs and the ruler’s income.',
          'The streets and buildings of modern Melaka preserve evidence of many centuries of exchange. UNESCO’s description includes government buildings, religious structures and fortifications associated with different periods. To locate a fifteenth-century office, a historian would need a dated plan or another record of its position. A surviving administrative building might belong to a later government.',
        ],
        sources: [
          ['melaka', 1],
          ['melaka', 2],
        ],
      },
    ],
    exercise: {
      title: 'A stop on the way home',
      rows: [
        [
          'Direct route',
          'In a teaching example a merchant can sell a cargo for 100 units at the next port.',
        ],
        ['Melaka', 'A buyer offers 112 units. Landing and fees cost 7, and storage costs 2 per day.'],
        ['Wait', 'The buyer can collect the goods after three days. Ignore any other costs.'],
      ],
      choices: [
        ['The direct route gives one unit more.', 'The offer at Melaka yields 112 − 7 − 6 = 99.'],
        [
          'Melaka gives twelve units more.',
          'That compares the offers before landing and storage charges.',
        ],
        [
          'The two options give identical returns.',
          'Three days of storage make the total charges thirteen.',
        ],
      ],
      question: 'Which option gives more under these assumptions?',
      answer: 0,
      task: 'Find the longest whole number of days the merchant can wait and still earn more at Melaka. Add one reason to stop even if the immediate return is lower. Write a request to a harbour official for the information you would need.',
      example:
        'After two days the return at Melaka would be 101 units. A third day brings it below the direct sale. I might still stop if I could buy a return cargo there or meet a partner who knew the next market. I would ask the shahbandar about the tax on the cloth, the cost of storing it and the date when the buyer could collect it. A list of fees would give me part of the answer. A record of earlier transactions could tell me how often the buyer paid on time.',
    },
  },
  'connect-melaka': {
    title: 'A port between arrivals',
    sections: [
      {
        title: 'The people who stay behind',
        paragraphs: [
          'A captain who leaves Melaka can carry a small selection of goods from a large market. A merchant who stays behind can buy from the next ship, settle an earlier debt or send news to a partner. The port depends on people who live there through the season as well as those who visit.',
          'A list of ships gives us the rhythm of arrivals and departures. A list of leases might reveal which traders rented rooms or storage space for months. A tax record could show the same name on several shipments. None of these records alone would tell us whether a particular merchant had become a permanent resident.',
          'The heritage record of the strait brings Melaka and George Town together. It describes the enduring influence of Malay, Chinese, Indian and European communities. The two towns preserve different periods of the region’s history. A building that gives evidence for a later trading community can suggest a question about earlier practice without settling it.',
        ],
        sources: [
          ['melaka', 1],
          ['melaka', 2],
        ],
      },
      {
        title: 'A partnership across the sea',
        paragraphs: [
          'The letter from Aden to the Malabar coast gives us a way to study a relationship that survived a journey. Yosef ben Avraham expected his correspondent to handle several transactions. He could send a new request while discussing the outcome of an earlier one. A partner who knew the local market could continue working while the writer remained far away.',
          'Seasonal winds helped structure travel across parts of the Indian Ocean. A ship could arrive at a place where merchants were ready to buy and have to wait for the next favourable departure. A merchant could use the interval to establish a connection with a local supplier. Another might simply need to pay for storage.',
          'Look for activity that continues after the ship leaves. A person who writes to a partner about goods still in a warehouse gives us evidence of a continuing arrangement. The absence of a ship from the harbour need not mean the end of the business.',
        ],
        sources: [
          ['monsoon', 1],
          ['monsoon', 2],
        ],
      },
    ],
    exercise: {
      title: 'A ship leaves and the account continues',
      rows: [
        ['Day 1', 'In a fictional register a vessel lands ten bales of cloth.'],
        ['Day 10', 'The vessel leaves after selling six bales. A resident agent signs for four.'],
        ['Day 24', 'The agent sells two more bales and sends a report to the owner.'],
      ],
      choices: [
        [
          'The vessel remained in the port for 24 days.',
          'It left on day ten. The agent continued the work.',
        ],
        [
          'Eight bales have been sold and two remain with the agent.',
          'The two sales account for six and then two of the original ten.',
        ],
        [
          'The owner received payment for all ten bales.',
          'The record gives no receipt for the payment and two bales remain.',
        ],
      ],
      question: 'What can the register establish on day 24?',
      answer: 1,
      task: 'Make two timelines for the vessel and the cargo. Write a brief letter from the agent explaining the remaining stock. Identify a record that could tell you whether the merchant made money and one that could show a longer stay by the agent.',
      example:
        'My ship timeline ends at day ten. The cargo record continues. I would write “I received four bales when the ship departed. I sold two today and have two left in the store. Please tell me whether to hold them for the next buyer.” To estimate the profit I would seek the purchase price, sales receipts and charges for storage and commission. A lease or repeated entries under the agent’s name over several seasons would give me a reason to investigate a longer residence in the town.',
    },
  },
  'field-tenochtitlan': {
    title: 'Who brought food to the city?',
    sections: [
      {
        title: 'An island linked to other people’s fields',
        paragraphs: [
          'A visitor could approach Tenochtitlan by a causeway across the lake. A farmer in the same region might approach the city along a canal. The two routes brought people into a place where food, goods and obligations converged.',
          'Think about a basket of vegetables arriving by boat. A family could take it to a market, where a buyer might pay for it. A community could owe the produce as tribute. Someone could send food to relatives living in the city. The movement of the basket looks the same from the shore. The person who decides what happens to it may be different in each case.',
          'The alliance of Tenochtitlan, Texcoco and Tlacopan grew out of struggles among cities. The rulers of Tenochtitlan came to dominate it. Their ability to draw resources from subject communities helped support the capital. A family working on a cultivated island had a reason to care about the decisions of people far from its own field.',
        ],
        sources: [['tenochtitlan', 1]],
      },
      {
        title: 'The work of preparing a meal',
        paragraphs: [
          'The account on folio 53r of the Florentine Codex describes the epidemic that struck before the final conquest. In the Spanish text the writer reports that people died of hunger because nobody was available to prepare food. That detail takes us from the waterways of the city into the household.',
          'Imagine a supply of maize already in the house. Someone still has to fetch water, prepare the grain, tend a fire and help a sick relative eat. A record of deliveries can give the impression that the household has everything it needs. The account of hunger gives us a reason to look for the work between delivery and consumption.',
          'This also changes the way we read the events of 1521. An attack on the city’s access to food and water could affect people who already had fewer hands available to do the work. A military history that counts vessels and fighters alone would miss a serious vulnerability. A record of household labour alone would leave the decisions of the besiegers outside the story.',
        ],
        sources: [
          ['tenochtitlan', 3],
          ['tenochtitlan', 2],
        ],
      },
    ],
    exercise: {
      title: 'A household receives its grain',
      rows: [
        ['Delivery', 'In a teaching example a household receives 12 portions of grain for six people.'],
        ['Water', 'The family has enough water and fuel to prepare all twelve.'],
        ['Labour', 'The only available cook can prepare four portions before nightfall.'],
      ],
      choices: [
        ['The total supply of grain.', 'There are twelve portions in the house, enough for two each.'],
        ['The supply of fuel.', 'The example gives sufficient fuel and water.'],
        [
          'The time and labour available for preparation.',
          'Only four portions can be prepared by the deadline.',
        ],
      ],
      question: 'What limits the number of portions ready by nightfall?',
      answer: 2,
      task: 'Write a note for a historian who has only the delivery record. Calculate how many portions remain unprepared. Then imagine that a neighbour can prepare four more but the water supply is cut in half. Explain what else you need to know before predicting the result.',
      example:
        'The delivery record shows twelve portions of grain. Four can be prepared today and eight remain. A neighbour could raise the labour capacity to eight portions. I would ask how much water each portion needs and how much was available before the cut. If the original amount was just enough for twelve, half would permit six under a simple proportional rule. I would also ask how much water the household needed for drinking. A grain total cannot tell us how many people received a meal.',
    },
  },
  'connect-tenochtitlan': {
    title: 'The last stretch into a house',
    sections: [
      {
        title: 'A city with more than one entrance',
        paragraphs: [
          'A plan of Tenochtitlan can make the causeways look like the only routes into the city. The canals and lake offered another way to move goods. A boat could bring produce from a cultivated plot to a landing. From there a person still had to carry it to the place where it would be sold or eaten.',
          'The two ways of approaching the city mattered during the siege. A force that controlled a causeway could interfere with movement along it. To prevent boats from bringing supplies, the attackers had to act on the lake as well. The decision to use vessels during the campaign makes more sense once we see how the city was supplied.',
          'A map showing two lines to a destination can exaggerate the independence of those routes. Suppose both end at the same busy landing. A closure there could interrupt them together. Draw a separate point for the place where each cargo changes hands.',
        ],
        sources: [
          ['tenochtitlan', 1],
          ['tenochtitlan', 2],
        ],
      },
      {
        title: 'A roof opening above a store',
        paragraphs: [
          'Across a very different landscape and many millennia earlier, the residents of Çatalhöyük could enter a house through the roof. A ladder led down into the main room. To reach a store, a person might then have to turn and move through a smaller opening into a side room.',
          'Imagine carrying a heavy jar. A path across a flat roof could be easy to follow. The descent might require a second person inside the house to receive the jar. A household with food stored in a side room might need a way to move it out through the same opening.',
          'The comparison concerns the last part of a journey. In both places the path on a plan can look complete before anyone asks what a traveller can carry. The ladder tells us about the size of an entrance. The causeways and canals tell us about connections between parts of a city. To understand the work of movement, ask what happens where one kind of travel gives way to another.',
        ],
        sources: [
          ['rooftops', 1],
          ['rooftops', 2],
        ],
      },
    ],
    exercise: {
      title: 'A shared point of failure',
      rows: [
        [
          'Lake route',
          'In a practice plan, boats land at a market. A narrow footpath connects the market to a store.',
        ],
        [
          'Land route',
          'A causeway reaches the same market. All loads use the footpath for the final stretch.',
        ],
        ['Roof route', 'Two paths across neighbouring roofs lead to the same ladder into a house.'],
      ],
      choices: [
        [
          'Both approaches can still reach the meeting point, but neither can complete the delivery.',
          'A second approach helps only if the final link also works.',
        ],
        [
          'The second path always protects the delivery.',
          'The alternatives converge before the destination.',
        ],
        [
          'Closing one path across a roof closes every entrance in the settlement.',
          'The model describes a particular house and says nothing about every other entrance.',
        ],
      ],
      question: 'What happens if the shared final connection in each plan closes?',
      answer: 0,
      task: 'Draw each plan as points joined by lines. Mark a place where a second route would help and a place where it would fail. Suggest a change that allows one delivery to continue. State what physical trace would help test your revised drawing.',
      example:
        'In the lake city I draw separate paths to the market and one path from it to the store. The boats help if the causeway closes. A second landing with its own path to the store would help if the market path closed. I would look for a dated landing and a path wide enough for the proposed load. On the roofs the two paths meet at the ladder. A second roof opening could allow another descent. A surviving base for a ladder or wear near another opening would help test the proposal.',
    },
  },
  'field-exchange': {
    title: 'The people who made maize recognisable',
    sections: [
      {
        title: 'Three hands behind a woodcut',
        paragraphs: [
          'Turn to the end of Leonhart Fuchs’s herbal of 1542. The portraits there give a reader a clue about how the book was made. Fuchs thanked three people for the work behind its illustrations. Albrecht Meyer drew the plants. Heinrich Füllmaurer transferred the drawings to the wooden blocks. Veit Rudolf Specklin cut the blocks.',
          'Follow a line from a maize leaf through those three operations. The artist decides which curve to draw. The person making the transfer has to preserve the shape on another surface. The cutter removes wood around the line so the raised part will take ink. A fine feature can disappear at any of these stages.',
          'The printed leaf also has a history outside the workshop. Someone had to supply a plant or an image for the artist to study. A book can name the people who prepared its pages and leave the people who cultivated the species anonymous. A reader who wants the history of maize needs to go well beyond the frontispiece.',
        ],
        sources: [['exchange', 1]],
      },
      {
        title: 'A crop with a history before the voyage',
        paragraphs: [
          'Indigenous communities in the Americas had cultivated maize for thousands of years before sustained contact across the Atlantic. A European printer’s decision to include it in a herbal belongs to a much later part of its history. The date on the book gives us a point by which Europeans could encounter a printed representation of the crop.',
          'People and plants also travelled west. Europeans introduced wheat, grapes and fruit trees, among other crops. Choosing where to grow them could change who had access to land and water. A settler might count an orchard as a productive improvement. A community that had used the same place for food or pasture could experience the change as a loss.',
          'A list of plants that crossed the ocean makes both movements visible. To understand the consequences we need to know who could choose what to grow and which local practices made the crops useful. The movement of seed and the movement of knowledge can take different paths.',
        ],
        sources: [
          ['exchange', 2],
          ['exchange', 3],
        ],
      },
    ],
    exercise: {
      title: 'Make a credit line for the maize image',
      rows: [
        ['Drawing', 'Meyer drew plants for the herbal.'],
        ['Transfer', 'Füllmaurer put drawings onto blocks. Specklin cut the wood.'],
        [
          'Publication',
          'Fuchs’s book appeared in 1542. Cultivation of maize in the Americas long preceded it.',
        ],
      ],
      choices: [
        [
          'Fuchs discovered maize when he published the image.',
          'The book belongs to a much later stage in the history of the crop.',
        ],
        [
          'The woodcutter supplied the botanical observations and wrote the text.',
          'The credits identify a particular stage of image production.',
        ],
        [
          'The herbal credits three people for preparing illustrations and records a crop with a long Indigenous history.',
          'The claim combines the production credits with the earlier history of cultivation.',
        ],
      ],
      question: 'Which credit line is most accurate?',
      answer: 2,
      task: 'Write a label naming the three contributors. Add one question about where the artist obtained the plant and another about how its growers prepared it for food. Describe what you would examine if a leaf in the print looked different from a living specimen.',
      example:
        'Albrecht Meyer drew plants for the herbal, Heinrich Füllmaurer transferred the designs and Veit Rudolf Specklin cut the blocks. I would ask whether Meyer worked from a plant grown locally, a dried specimen or an earlier picture. I would also seek accounts from the region where the maize was cultivated about how people prepared it. A difference in a leaf could reflect variety, stage of growth or a choice made in the workshop. I would compare several leaves at different ages with the drawing if it survives and with the printed image.',
    },
  },
  'connect-exchange': {
    title: 'A seed that grows and a crop that lasts',
    sections: [
      {
        title: 'One garden is a beginning',
        paragraphs: [
          'A person who brings seed across an ocean has already solved a practical problem. The seed must arrive in a condition that allows someone to grow it. The first successful plant could appear in a garden as a curiosity. A farmer who wants to grow a field of it next year needs a way to obtain seed again.',
          'Maize in a printed herbal can help a reader recognise a plant. It leaves a question about whether the plant produced viable seed in that place. If frost arrives before the grain matures, a plant can grow tall and still fail to supply the next season’s crop. A second shipment can keep the garden alive even when local seed fails.',
          'A history of adoption needs several seasons. A crop might flourish in one district and remain rare a short distance away. A food account can show whether anyone ate it. A planting record can show whether farmers continued to set aside part of the harvest to grow again.',
        ],
        sources: [
          ['exchange', 1],
          ['exchange', 2],
        ],
      },
      {
        title: 'What survives in a field',
        paragraphs: [
          'In early Southwest Asia, cultivation and domestication also have different histories. People could tend wild cereals. Repeated choices about gathering and sowing could change which plants contributed to later generations. Archaeologists use traits of the grain and chaff to investigate those changes.',
          'Imagine a collector returning to a patch of barley after a storm. Some ears remain on the stalk and others have broken apart. The collector takes the intact ears. The resulting sample of seed could differ from the plants in the field even before anyone decided which grain to save.',
          'A comparison with the Atlantic movement of maize makes the timing of human choices clearer. A crop with a long history of cultivation can enter a new setting very quickly. The work of learning how and where to grow it continues after arrival. The evidence for the first voyage tells us little about the success of that work.',
        ],
        sources: [
          ['farming', 1],
          ['farming', 2],
        ],
      },
    ],
    exercise: {
      title: 'Two seasons in a practice garden',
      rows: [
        [
          'Year one',
          'A gardener plants 20 imported seeds. Twelve plants grow and none produces mature grain.',
        ],
        ['Year two', 'Another shipment supplies 20 seeds. Ten plants grow and six yield seed.'],
        [
          'Store',
          'The gardener saves 30 seeds from the second harvest. There is no record of a third planting.',
        ],
      ],
      choices: [
        ['The crop supplied seed after both harvests.', 'The first plants produced no mature grain.'],
        [
          'Local production of seed became possible in the second year.',
          'The second harvest yielded seeds. The next planting and their viability remain open.',
        ],
        [
          'The crop had become a staple food by year two.',
          'A garden and a small seed store give no evidence of regular consumption.',
        ],
      ],
      question: 'What has the gardener demonstrated?',
      answer: 1,
      task: 'Calculate the fraction of seeds that grew each year and the fraction of second-year plants that yielded seed. Explain how the year with fewer plants could be more important for future cultivation. Give a test for the saved seed and a separate test for changes in diet.',
      example:
        'Twelve out of twenty seeds grew in the first year, or sixty percent. Ten out of twenty grew in the second, or fifty percent. Six of those ten produced seed. The second crop offered a chance to plant again without relying on a shipment. I would record how many of the thirty saved seeds germinated and whether their plants produced another harvest. To investigate diet I would look for repeated purchases, kitchen remains or food accounts from several households. A planting record alone cannot show how often anyone ate the crop.',
    },
  },
  'field-atlantic': {
    title: 'The coast in Equiano’s account',
    sections: [
      {
        title: 'A child tries to find the way home',
        paragraphs: [
          'Before Olaudah Equiano describes an Atlantic crossing, he remembers a journey inland. At one household his work involved operating a smith’s bellows. He recognised a tool similar to those he had seen before his abduction. In an unfamiliar place, the shape of a familiar object gave him something he could explain to readers.',
          'He also remembers being allowed to go a short distance from the house. He used that opportunity to ask about the way home. A description of a child moving between households might make each new place look like a destination. His questions show that he was trying to find a route of his own.',
          'Pay attention to language in the account. Equiano writes that during much of the journey he could find someone who understood him. He learned more than one language. At the coast that continuity broke. The change in communication helps explain what the sight of a ship meant to someone who had little way to learn what would happen next.',
        ],
        sources: [['atlantic', 3]],
      },
      {
        title: 'An arrival that meant different things',
        paragraphs: [
          'The account describes the first sight of the sea and a ship lying at anchor. Equiano recalls being examined by the crew and fearing what they would do to him. A merchant’s record could identify a point of embarkation and a planned destination. The narrative supplies evidence of terror and uncertainty at the very moment a trader could record a completed purchase.',
          'Later the ship approached Barbados. Equiano describes cries of excitement from the crew. The people held aboard had to interpret those signs without knowing what awaited them. When merchants came to the ship, their presence gave the captives another reason to be afraid.',
          'Read the order of the scenes in the narrative published in 1789. The author knows where the ship arrived when he writes. He still helps readers experience the uncertainty of the child on board. A historian can use the text to ask how enslaved people tried to understand the intentions of those who controlled their movement.',
        ],
        sources: [
          ['atlantic', 3],
          ['atlantic', 1],
        ],
      },
    ],
    exercise: {
      title: 'A journey described in three voices',
      rows: [
        [
          'Narrative',
          'Equiano remembers asking for the way home and being unable to understand people at the coast.',
        ],
        [
          'Voyage record',
          'A practice entry gives the name of a ship, its destination and the number of people forced aboard.',
        ],
        ['Arrival', 'Equiano recalls the crew’s excitement and the fear of people held on the vessel.'],
      ],
      choices: [
        [
          'A named destination means the captives knew where they were going.',
          'A shipping record expresses the knowledge or intentions of its maker.',
        ],
        [
          'Excitement on deck shows that everyone welcomed arrival.',
          'Equiano distinguishes the crew’s response from the experience of captives.',
        ],
        [
          'The same arrival could mean the end of a voyage for the crew and the prospect of sale for the captives.',
          'The narrative provides evidence about the different positions of people on the ship.',
        ],
      ],
      question: 'Which interpretation uses the accounts responsibly?',
      answer: 2,
      task: 'Write a short exhibition label for the remembered scene at the coast. Include an action by Equiano, an action by the crew and a question about the ship that a voyage record might answer. Explain why you would introduce the passage as a recollection.',
      example:
        'In his published narrative of 1789, Olaudah Equiano recalls reaching the sea after trying to learn the way home. He describes his fear when the crew examined him aboard a ship. Earlier in the journey he could usually find someone who understood him. At the coast he struggled to communicate. A voyage record might tell us where the captain intended to sail and what happened at the next port. I would identify the passage as a recollection because the author wrote with knowledge of the later events that his younger self could only fear.',
    },
  },
  'connect-atlantic': {
    title: 'A name missing from the picture',
    sections: [
      {
        title: 'A witness who can speak',
        paragraphs: [
          'A shipping register can give a captain’s name beside a count of people forced aboard. Imagine looking for one of those people. A number that helps establish the scale of the trade may give very little help in tracing an individual life.',
          'Equiano’s account begins with relationships. He tells readers about his sister, people who spoke to him and the households through which he passed. A relationship can survive in a narrative even when the other person’s later fate is unknown. His account of trying to learn the way home gives us evidence of a purpose that a list of purchases would hide.',
          'Historians of the Atlantic slave trade have compared records made at departure, in Africa and at the point of sale. That work can recover a journey from several partial accounts. The number of surviving documents can increase while the identities of the people forced to travel remain hidden.',
          'Researchers David Eltis and Paul Lachance describe how scholars used early punched cards to organise records of voyages from different archives. A card that records one passage has room for selected facts. Someone has to decide whether the most important detail is the ship, the date, the number of people or the place of sale. That decision shapes the questions a later reader can ask of the collection.',
        ],
        sources: [
          ['atlantic', 3],
          ['atlantic', 4],
        ],
      },
      {
        title: 'A name supplied after the photograph',
        paragraphs: [
          'In 1936 Dorothea Lange photographed a family at a camp in Nipomo, California. The caption identifies age, family size and circumstances. The Library of Congress guide gives the woman a name, Florence Owens Thompson, and describes a longer history of labour and organising.',
          'The famous image can make the photographer’s choice of a moment feel like a complete account. The guide also brings in Thompson’s family. A daughter’s recollection gives readers a way to ask how a woman known through a picture of distress understood her own life and work.',
          'The two histories involve profoundly different circumstances. Equiano wrote about abduction and enslavement. Thompson lived through economic hardship and took part in struggles over farm labour. Compare the position of the person making the record. A published first-person account gives its author a way to direct a reader’s attention. A portrait and its caption can leave that choice with someone else.',
        ],
        sources: [
          ['photograph', 1],
          ['photograph', 3],
        ],
      },
    ],
    exercise: {
      title: 'What does each record identify?',
      rows: [
        ['Voyage table', 'A row gives a port and a number of people carried. It names no passengers.'],
        [
          'Narrative',
          'Equiano describes his relationship with his sister and the circumstances of their separation.',
        ],
        [
          'Portrait',
          'A catalogue gives the photographer and a description. A later guide identifies Thompson and her organising work.',
        ],
      ],
      choices: [
        [
          'The narrative and the later guide recover relationships and actions missing from the other records.',
          'Their additional information changes the questions a reader can ask about individual lives.',
        ],
        [
          'The voyage table establishes the fate of Equiano’s sister.',
          'A number and a port give no individual identification.',
        ],
        [
          'The portrait alone establishes Thompson’s role as an organiser.',
          'The photograph and the guide supply different evidence.',
        ],
      ],
      question: 'Which claim is strongest?',
      answer: 0,
      task: 'Prepare two labels for a display on the authorship of records. Give each named person an action and identify who supplied the information. Write a question that you would ask of a family or community archive before publishing a longer account.',
      example:
        'Equiano wrote about trying to find his way home and about his separation from his sister. His narrative preserves a relationship that a count of people aboard a ship could miss. In the Nipomo portrait, Lange chose the moment and the frame. The Library of Congress guide describes Thompson’s work organising farm labourers. I would ask whether family papers or interviews preserve her account of a particular dispute. I would also ask how the family wanted those materials described. A named subject can still have little control over a published image.',
    },
  },
  'field-khipu': {
    title: 'A record with branches',
    sections: [
      {
        title: 'Start at the attachment',
        paragraphs: [
          'Look at the photograph of the khipu in Cleveland. A thick cord supports a fan of thinner cords. Some hang below it. Others appear above. Before you count the knots, try following a strand to the place where it joins the rest. The attachment tells you which pieces belong together.',
          'A pendant can carry a smaller cord of its own. A maker could use such a subsidiary cord to relate an entry to a larger group. Imagine a main entry for goods from one district and smaller entries for villages within it. Cutting the subsidiary free would preserve its knots and lose the connection that made the quantity useful.',
          'The arrangement offers a way to test an interpretation. If one cord records a total and three attached cords record parts, the numbers should add up. A disagreement could indicate a damaged cord, a different rule for grouping or a mistaken reading. A match gives a reason to examine other groups.',
        ],
        sources: [
          ['khipu', 1],
          ['khipu', 2],
        ],
      },
      {
        title: 'A record that could travel',
        paragraphs: [
          'The Inka road system connected communities across great changes in altitude. Some routes drew on earlier paths. Major roads linked with shorter networks that reached different parts of the Andes. A traveller carrying a record between two communities could use this system without following one continuous road from the capital.',
          'An account of goods might have to serve readers at several levels. A local keeper could know which household had supplied a particular amount. A reader further away might need a total for several communities. An arrangement of cords that preserves both gives each reader a way into the same account.',
          'A road makes a record portable. A shared practice makes it intelligible. A keeper who knows the positions of the knots may still need to learn what each group represents. The question of how such knowledge travelled belongs alongside the history of roads and the objects carried on them.',
        ],
        sources: [
          ['khipu', 3],
          ['khipu', 2],
        ],
      },
    ],
    exercise: {
      title: 'A pendant with two subsidiaries',
      rows: [
        ['Parent', 'In a practice record a pendant reads 46.'],
        ['Subsidiary A', 'A cord attached to that pendant reads 18.'],
        ['Subsidiary B', 'The other attached cord has two tens and a damaged units knot.'],
      ],
      choices: [
        ['Six.', 'A value of 26 would give 18 + 26 = 44.'],
        ['Eight.', 'The required number is 46 − 18 = 28. Two tens and eight units give that value.'],
        ['Four.', 'A reading of 24 would leave the total four short.'],
      ],
      question: 'If the parent is the sum of its two subsidiaries, what units value is missing?',
      answer: 1,
      task: 'Draw the three attachments. Mark the knots you would expect on the damaged cord. Now suppose a second parent reads 50 with subsidiaries of 10 and 15. Explain how that changes your confidence in the rule. Propose one check using another part of the record.',
      example:
        'My drawing places two smaller cords on the parent. The damaged one should have two overhand knots in the tens position and a long knot with eight turns in the units position. I would mark the eight as inferred. The second group gives 10 + 15 = 25 against a parent value of 50. That weakens the claim that every parent gives a total. I would compare the attachments and colours of several intact groups and ask whether some subsidiaries recorded a different category of information.',
    },
  },
  'connect-khipu': {
    title: 'What survives a change of order?',
    sections: [
      {
        title: 'A cord can keep a relationship',
        paragraphs: [
          'A person examining a khipu can move along the main cord from one group to the next. A second reader might begin at the other end. Each person can count the same knots. Their descriptions of the first group could differ because they started in different places.',
          'The loop at one end of a typical main cord supplies a clue about orientation. A reader can also follow the way a smaller cord joins a pendant. The direction of reading and the relationship between entries carry different information. Changing the direction can reverse a sequence while leaving each subsidiary attached to the same parent.',
          'A maker could give neighbouring groups different colours. A reader who knew the meaning of the colours might be able to identify each group even after turning the object around. A photograph that crops the loop and shows only the knots makes that task harder.',
        ],
        sources: [
          ['khipu', 1],
          ['khipu', 2],
        ],
      },
      {
        title: 'A row that becomes part of a ribbon',
        paragraphs: [
          'A Jacquard loom uses a different kind of ordered record. A chain of perforated cards determines which threads the mechanism will lift. The order in which the cards reach the loom determines the sequence of rows. The effect appears in the woven fabric.',
          'Consider a design in which a single raised thread moves one position to the right on each pass. Reverse the order of the cards and the visible diagonal runs the other way. Use the same cards in a different starting position and the design can begin with a different part of its repeat.',
          'The museum collection includes cards held together by string. A broken tie or a missing card can change the order. The cloth can provide a check. A surviving sample that matches the pattern in a particular order gives a reason to test that arrangement. If the ribbon was woven as a continuous repeat, a surviving piece might begin in the middle. Two chains that differ only in where the weaver started could produce the same sequence across a long sample. A set of cards without a sample leaves the starting point harder to establish.',
        ],
        sources: [
          ['loom', 1],
          ['loom', 2],
        ],
      },
    ],
    exercise: {
      title: 'An ordered record and an ordered pattern',
      rows: [
        [
          'Cord',
          'In a teaching model two groups read 12 and 23. A subsidiary of value 4 hangs from the first.',
        ],
        ['Cards', 'Three rows lift thread 1, then thread 2, then thread 3.'],
        [
          'Change',
          'A reader reverses the order of the cord groups. A weaver reverses the order of the cards.',
        ],
      ],
      choices: [
        [
          'The subsidiary now belongs to the group of value 23.',
          'It remains physically attached to the group of value 12.',
        ],
        [
          'The cord values still sum to 35 and the diagonal changes direction.',
          'Reversal preserves the sum. The order of the rows determines the slope of the pattern.',
        ],
        [
          'The woven pattern is identical because the same three cards are used.',
          'The same holes act at different stages of the weave.',
        ],
      ],
      question: 'What remains true after both reversals?',
      answer: 1,
      task: 'Sketch the two cord orders and both three-row patterns. Identify one feature that would let another reader restore the original orientation of each. Write a note explaining why an unordered list of values or holes would lose important information.',
      example:
        'My cord sequence changes from 12, 23 to 23, 12. The small cord of value four stays with twelve. The sum of the two main groups remains thirty-five. My woven rows move from 1, 2, 3 to 3, 2, 1. I would preserve the loop on the main cord and mark the starting end of the card chain. A sample of ribbon could check the direction of the diagonal. A list of values loses the attachment of the subsidiary, and a list of holes loses the order in which the threads rose.',
    },
  },
  'field-silver': {
    title: 'Water above the silver mines',
    sections: [
      {
        title: 'A mountain turned into a workplace',
        paragraphs: [
          'The name Cerro Rico directs attention to the mountain above Potosí. To understand how silver reached a market, follow a load of ore down the slope. A rock containing silver had to be broken into smaller pieces. Water supplied power for the mills that did much of that work.',
          'UNESCO describes an industrial landscape that included twenty-two reservoirs and about 140 mills. Water passed through a system of channels. A mill that received too little water could leave a pile of ore waiting for processing. A mine could continue producing rock while the output of usable metal slowed.',
          'The reservoirs also required labour. People had to build banks, clear channels and decide when to release water. A person responsible for a mill lower down the route might depend on decisions made by someone at a reservoir far above the city. The production figures for the mine hide those relationships.',
        ],
        sources: [
          ['silver', 3],
          ['silver', 1],
        ],
      },
      {
        title: 'Who had a claim on the ore?',
        paragraphs: [
          'Rossana Barragán Romano describes disputes over the right to obtain silver from the mountain. Regulations associated with Viceroy Francisco de Toledo recognised a practice that allowed workers access to part of the mines. They also required the workers to sell the metal they obtained back to the owners of mines and refineries.',
          'That condition matters. Access to a resource and the ability to choose a buyer are different powers. A worker who could obtain ore for personal benefit might still have to accept a price set by the person who controlled the next stage of production.',
          'The existence of workers known as kajchas gives a historian a way to investigate such claims. Workers could insist on a right of access that mine owners disputed. The question of who owned the mountain was also a question about whose labour and knowledge made the ore valuable.',
          'Follow the ore from the mine to the mill. At each step ask who could decide what happened next. The answer can change while the ore stays in the same basket.',
        ],
        sources: [['silver', 1]],
      },
    ],
    exercise: {
      title: 'Three records of a disputed delivery',
      rows: [
        [
          'Rule',
          'A regulation recognises access to part of the mines and requires sale back to mine or refinery owners.',
        ],
        [
          'Account',
          'In a teaching example a worker delivers ore to a refinery. The clerk records weight and price.',
        ],
        ['Complaint', 'The worker says another buyer offered more.'],
      ],
      choices: [
        [
          'The worker had complete freedom to sell to any buyer.',
          'The stated condition limited the choice of buyer.',
        ],
        [
          'The right to obtain ore could coexist with a restriction on where to sell it.',
          'The regulation distinguishes access from control of the sale.',
        ],
        [
          'The mill must have stopped because of a water shortage.',
          'The dispute concerns price. The account gives no evidence of a stoppage.',
        ],
      ],
      question: 'Which issue is most clearly raised by the complaint?',
      answer: 1,
      task: 'Make a route for the ore and another for the water. Mark where the two meet. Write a question about the price that a worker might ask and one that an owner might ask. Identify the record that could show whether the rule was actually enforced.',
      example:
        'I draw the ore moving from the mountain to a mill and the water moving from a reservoir through a channel to the same mill. A worker might ask why the refinery could demand a lower price than another buyer offered. An owner might ask how the ore was valued before grinding. I would look for a dispute over a sale to a different buyer and a record of the outcome. The regulation gives evidence of a claim to control the sale. A judgement or a series of payments could show how people acted on it.',
    },
  },
  'connect-silver': {
    title: 'The metal behind a finished object',
    sections: [
      {
        title: 'A bar leaves the mountain',
        paragraphs: [
          'The industrial landscape of Potosí gives us a way to follow a change in material. Workers extracted ore from the mountain. Mills broke it down. Refiners used an amalgamation process involving mercury to separate silver. The metal could then be formed into bars and marked.',
          'A stamp can make a bar recognisable to a buyer. A person reading a shipping account may also be able to identify a quantity and a merchant. A mark that identifies a place where metal was processed gives us a point from which to investigate its earlier history. Several loads of ore could have entered that process.',
          'For a history of labour, the difference matters. The people who worked under a compulsory rotation and people hired for separate tasks could contribute to the same output. A ledger of bars can conceal that mixture just as effectively as the melting of metal can conceal the shape of earlier pieces.',
        ],
        sources: [
          ['silver', 3],
          ['silver', 1],
        ],
      },
      {
        title: 'A wire joins two parts of a circuit',
        paragraphs: [
          'In September 1958 Jack Kilby demonstrated a circuit in which fine gold wires joined components made from semiconductor material. The wires helped establish that the arrangement could work. They also presented a problem for anyone hoping to produce large numbers of the devices. Each connection required a way to place and attach the wire.',
          'Robert Noyce’s proposal at Fairchild used aluminium lines deposited over a protective oxide layer on silicon. The arrangement gave the manufacturer a way to make connections as part of the process of forming a circuit on one chip. A small change in the location and form of the metal changed the work involved in assembly.',
          'The laboratory account tells us why engineers used a particular material. To learn where they obtained it, we would need a different record. A purchase order might name a supplier. A supplier could draw from many batches of refined metal. No link between a particular mine and a particular circuit follows from the presence of gold alone.',
        ],
        sources: [
          ['chips', 1],
          ['chips', 2],
        ],
      },
    ],
    exercise: {
      title: 'Follow the marks',
      rows: [
        ['Bar', 'A fictional shipment has a refinery mark and a weight.'],
        ['Circuit', 'A laboratory notebook identifies gold wires on a working prototype.'],
        [
          'Purchase',
          'An invoice records a delivery of fine wire from a supplier without naming a mine.',
        ],
      ],
      choices: [
        [
          'The wire supplier’s name establishes the source of the gold.',
          'A supplier can sell wire made with gold that has passed through several hands.',
        ],
        [
          'The bar has a processing mark and the notebook identifies a use for the wire.',
          'These are two points in separate histories of material and work.',
        ],
        [
          'Every circuit in later production used the same wires.',
          'The planar process introduced a different way to make connections.',
        ],
      ],
      question: 'What can the records establish?',
      answer: 1,
      task: 'Prepare two short histories, one from the bar backwards and one from the circuit backwards. Mark a gap where a batch could have been mixed. Explain how the change to aluminium lines affected the kind of manufacturing record you would seek.',
      example:
        'For the bar I would start with the refinery mark and seek a receiving book that identifies the ore deliveries. Several loads could have been combined before casting. For the circuit I would compare the notebook with invoices and ask the supplier for records of the metal used in each wire batch. A refiner could have mixed several sources. For the later planar process I would seek a record of metal deposition and a drawing of the connections on the chip. An account of attaching individual wires would answer a different question about assembly.',
    },
  },
  'field-charts': {
    title: 'A title in square brackets',
    sections: [
      {
        title: 'The cataloguer’s contribution',
        paragraphs: [
          'The Library of Congress calls Vellum 12 a portolan chart of the Mediterranean and connecting seas. Look at the title in the catalogue. It appears in square brackets. A note explains that a cataloguer supplied it. The words give a modern reader a way to find the object even if the maker left no such heading.',
          'The date also deserves attention. The catalogue gives about 1550 with a question mark. A historian who copies the digits into a timeline without the surrounding signs will make an estimate look like a dated signature. A map of sea travel can have a history of uncertain authorship even when its coastlines are carefully drawn.',
          'The catalogue describes brown ink and dark watercolours on vellum. It also gives separate measurements for the map, the sheet and the modern mount. A person trying to reproduce the object at full size needs to know which of those dimensions describes the area covered by the drawing.',
        ],
        sources: [['charts', 1]],
      },
      {
        title: 'A sea outside the frame',
        paragraphs: [
          'The chart names ports along the coasts it covers. It leaves the Black Sea outside its extent. A reader who searched this sheet for a Black Sea port would therefore be asking a question beyond the map’s boundaries.',
          'In a portolan chart, the interior of a landmass often has few details. A sailor could use a coastal name to recognise a destination without needing to know the names of towns far inland. A blank interior can reflect the purpose of the drawing. A missing coast has a different explanation when it lies outside the sheet altogether.',
          'A catalogue search brings a third boundary into view. The Library’s guide distinguishes original charts from later reproductions. A carefully made copy can preserve the arrangement of the original while changing its size or colour. A study of the maker’s technique needs a record of which object the researcher inspected.',
          'Try following a single coast on the reproduction. If a letter seems to fall outside the edge of the image, compare the sheet dimensions with the boundary of the photograph. A trimmed reproduction could hide a name that remains visible on the sheet. That would be a different problem from a name the maker chose to omit.',
        ],
        sources: [
          ['charts', 1],
          ['charts', 2],
        ],
      },
    ],
    exercise: {
      title: 'Describe the sheet for a reader',
      rows: [
        ['Drawing', 'The map area measures 50 by 19 centimetres.'],
        ['Support', 'The vellum sheet measures 51 by 20 centimetres. The mount measures 64 by 39.'],
        ['Catalogue', 'The title was supplied by the cataloguer. The proposed date is about 1550.'],
      ],
      choices: [
        [
          'Use the map dimensions and preserve the uncertainty of the date.',
          'The drawing occupies less space than the sheet. A date estimate remains an estimate.',
        ],
        [
          'Use the mount dimensions and give 1550 as the exact date.',
          'The mount includes later material and the catalogue signals uncertainty about the date.',
        ],
        [
          'Attribute the catalogue title to the maker.',
          'The note identifies the modern source of the title.',
        ],
      ],
      question: 'Which description would help a reader reproduce the drawing?',
      answer: 0,
      task: 'Write a catalogue entry that distinguishes drawing, sheet and mount. Compute the ratio of the map’s two dimensions. A reproduction is 100 centimetres along the longer edge. What should the shorter edge measure? Add a note about the absence of Black Sea ports.',
      example:
        'Vellum 12 is a manuscript chart of the Mediterranean and connecting seas, tentatively dated to about 1550. The drawing measures 50 by 19 centimetres on a sheet of 51 by 20. The later mount is larger. The drawing has a ratio of 50 to 19. Doubling the longer edge gives a shorter edge of 38 centimetres. The title comes from the catalogue. I would record that the Black Sea falls outside the chart’s coverage before interpreting the absence of a port there.',
    },
  },
  'connect-charts': {
    title: 'A route is more than a distance',
    sections: [
      {
        title: 'A direction between ports',
        paragraphs: [
          'A person studying the Mediterranean chart can compare a proposed course with a line through a compass rose. The page offers several ways to approach the same harbour. It can also leave the traveller with a problem. A line across the water gives a bearing. It gives no guarantee that a vessel can sail along it under the day’s conditions.',
          'Suppose a crew has a choice between a direct passage across open water and a longer one with a stop. The direct passage needs provisions for the whole journey. The stop might provide fresh water, a pilot or news of the destination. The crew has a reason to care about what a name on the coast represents.',
          'The chart’s network of lines permits many possible courses. A survivor’s account of a voyage might describe just one, with a change of direction forced by wind. The two records would help us distinguish a course a sailor could plan from one a crew actually followed.',
        ],
        sources: [
          ['charts', 1],
          ['charts', 2],
        ],
      },
      {
        title: 'An itinerary that counts stops',
        paragraphs: [
          'Herodotus gives a different account of the journey from Sardis to Susa. The text identifies stages, resting places, passes and rivers. A rider could use such a sequence to organise expectations about where to change horses or find a crossing.',
          'A stage has a beginning and an end. It can include a river crossing that delays a traveller. A sequence of stages can give a reader a way to estimate the need for supplies without revealing the exact time spent on the road.',
          'Compare a harbour and a station. Both can provide a place to stop and receive information. A harbour can also be a landmark visible from a passing ship. A station on a road could be part of the service that allowed a dispatch to travel on. A historian who treats every printed place name as evidence of a stop will make both journeys look busier than they were.',
        ],
        sources: [
          ['royal-road', 1],
          ['royal-road', 2],
        ],
      },
    ],
    exercise: {
      title: 'A route with a choice of stops',
      rows: [
        [
          'Sea',
          'A practice chart offers a direct passage of 90 units or two legs of 40 and 60 with a port between them.',
        ],
        [
          'Supplies',
          'The vessel carries enough fresh water for 70 units of travel. The intermediate port is known to have water.',
        ],
        [
          'Road',
          'An itinerary lists three stations. A rider’s report mentions only the first and last.',
        ],
      ],
      choices: [
        [
          'The direct passage because it is shorter.',
          'The vessel would exhaust its water before reaching the destination.',
        ],
        [
          'The passage with a stop and a full refill.',
          'Each leg fits the supply, even though the total distance is greater.',
        ],
        [
          'Both passages with the same reserve.',
          'A refill changes the amount available on the second leg.',
        ],
      ],
      question: 'Which option is feasible with the stated water supply?',
      answer: 1,
      task: 'Sketch the two routes and calculate the reserve at the end of each leg of the feasible passage. Then write a note explaining how you would decide whether the rider used the intermediate station. Identify one way a list of places could mislead a traveller.',
      example:
        'The two legs total one hundred units. The vessel reaches the intermediate port with water for thirty more. After a full refill it reaches the destination with a reserve of ten. A direct passage would require twenty more units than the vessel can carry. I would look for a dated receipt for fodder or a signature from a keeper at the intermediate station. The itinerary identifies an opportunity to stop. A rider might have passed without using it, or a station might have been closed.',
    },
  },
  'build-oceans': {
    title: 'Draw the return voyage',
    sections: [
      {
        title: 'Start with the buyer',
        paragraphs: [
          'A map of the Pacific trade can begin with silver moving west from Acapulco. Try starting instead with a buyer in New Spain who wants a piece of silk. Work backwards from that purchase. A merchant has to bring the cloth across the Pacific. Someone has to assemble the cargo at Manila. A supplier has to bring the goods from another market to the Philippines.',
          'The Library of Congress account of the founding of Manila describes the role of merchants from Mindoro and Luzon in earlier trade at Cebu. They connected Spanish arrivals with markets for Chinese goods. A later map centred on Manila can hide those earlier connections and the people who established them.',
          'Turn the map around again. Silver travelled from Acapulco to Manila and could move onward in Chinese shipping. A single vessel on your drawing would give the wrong impression of how the two legs worked. Give each transfer its own point and name the kind of evidence that places a cargo there.',
        ],
        sources: [['silver', 2]],
      },
      {
        title: 'Start a second map at a household',
        paragraphs: [
          'At Potosí the movement of people to mines and mills began in communities far from the city. Colonial officials demanded labour from those communities under the mita. The household that sent a worker had to manage the absence. A family that moved with him faced a journey of its own.',
          'Your second map can begin with a home, a field and a route to the mining city. Mark a work site and a place where ore was processed. If a record gives the number of provinces supplying labour without identifying a worker’s village, show the region at a broader scale. A precise dot would make the location look more certain than it is.',
          'Give the two maps a shared legend for what you know. Then write a sentence that joins them. A claim about connected economies can be supported by several kinds of record. A claim that a particular worker produced the silver used to buy a particular bolt of cloth needs a much longer chain of evidence.',
        ],
        sources: [
          ['silver', 1],
          ['silver', 3],
        ],
      },
    ],
    exercise: {
      title: 'A possible link between maps',
      rows: [
        ['Port account', 'In a practice archive a vessel leaves Acapulco with silver for Manila.'],
        [
          'Mill account',
          'A shipment of silver leaves Potosí in the same year. The account names a buyer but no vessel.',
        ],
        ['Household', 'A labour register names a community required to send workers to Potosí.'],
      ],
      choices: [
        [
          'The obligation from the named community to Potosí.',
          'The register states that obligation. Actual travel would need more evidence.',
        ],
        [
          'The link between the mill shipment and the particular ship.',
          'The dates permit the possibility. The records lack a shared shipment identifier.',
        ],
        [
          'The intended destination of the ship.',
          'The port account names the destination. Arrival is a separate question.',
        ],
      ],
      question: 'Which connection should appear as a proposed link?',
      answer: 1,
      task: 'Draw the two maps and write a legend for obligation, intended movement, confirmed movement and proposed connection. Give one observation that would change a line from proposed to confirmed. Add a sentence from the viewpoint of the buyer of the cloth.',
      example:
        'A solid line from the community to Potosí marks an obligation. An arrow with an open head from Acapulco to Manila marks a planned voyage. A solid arrow from the mill to the named buyer marks the reported departure. I draw the connection to the ship with a dotted line. A receipt that matches a batch mark and weight from the mill with a loading record could support that link. The buyer of silk might know the merchant who sold it and have no way of knowing whose labour produced the silver.',
    },
  },
  'revise-oceans': {
    title: 'A second scale for the same trade',
    sections: [
      {
        title: 'The long line and the short walk',
        paragraphs: [
          'A reader says your trade map shows the longest journeys clearly. The line across the Pacific dominates the view. The route from a household to the mine appears as a dot. What would happen if you gave the work of producing silver the same space on the page as the voyage?',
          'Start with the mountain and the city. Add a mill, a reservoir and a channel that carried water to the works. A person moving ore and a person maintaining the water system would travel different routes. Both could influence how much metal left the city.',
          'The labour history of Potosí also includes workers who took paid jobs between compulsory turns and people who moved away from communities subject to recruitment. A single arrow towards the mine could conceal the timing of the work and a family’s decision to leave. Add a second direction of travel wherever the source gives you a reason to do so.',
        ],
        sources: [
          ['silver', 1],
          ['silver', 3],
        ],
      },
      {
        title: 'A different reason to draw the coast',
        paragraphs: [
          'On the Pacific map, mark the point where a ship could unload its cargo. What happens if the merchant who owes money is in a different place? A partner can take delivery and arrange a later shipment. A line labelled “silver” gives a reader no way to distinguish a new purchase from payment for goods already received.',
          'The history of Manila offers evidence of merchants extending credit. That practice can separate the date of a sale from the date on which money changes hands. It also gives a reason to ask who carried the risk when a vessel arrived late.',
          'For a final review, exchange maps with a reader. Ask them to point to one place where a person could refuse, negotiate or change a journey. If they can find only ports and arrows, choose a transaction or obligation and add the people who made it possible.',
        ],
        sources: [['silver', 2]],
      },
    ],
    exercise: {
      title: 'A reader tests the map',
      rows: [
        [
          'First map',
          'A line shows a voyage from Acapulco to Manila. The note calls it a profitable journey for everyone involved.',
        ],
        ['Second map', 'The mine appears as one point with no record of work, water or movement.'],
        ['Objection', 'A reader asks whose gain the map can establish and whose costs it omits.'],
      ],
      choices: [
        [
          'Give the mining district an inset and identify the people behind each claim about benefit.',
          'A change of scale reveals work and obligations. The claim about gain now needs evidence for each group.',
        ],
        [
          'Make the arrow thicker to show the importance of silver.',
          'The change gives the cargo more visual weight without identifying the workers.',
        ],
        [
          'Mark every worker as a paid hire because some received wages.',
          'A pay record can coexist with a compulsory obligation.',
        ],
      ],
      question: 'Which revision addresses the objection?',
      answer: 0,
      task: 'Write a curator’s note for the two maps. Name one feature that changes with scale and one word you would replace. Give a counterexample to the claim that all participants benefited, and identify a record that could show the cost to a household.',
      example:
        'I enlarge the mining district so a reader can see the movement of ore and water before the metal left Potosí. I replace “employment” with “compulsory service” where the register documents an obligation. A merchant’s gain from a successful sale cannot establish a gain for a family that had to leave its fields. I would look for a household account of the journey or a petition describing the cost of supplying a worker. The inset gives those movements room on the page while leaving the origin of a particular shipment open.',
    },
  },
}
