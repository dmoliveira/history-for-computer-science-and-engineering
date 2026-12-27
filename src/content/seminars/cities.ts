import type { Seminar } from './types.ts'

export const cities: Record<string, Seminar> = {
  'field-uruk': {
    title: 'From river mud to temple stores',
    sections: [
      {
        title: 'Who supplied the building site?',
        paragraphs: [
          'In the riverside towns of southern Mesopotamia, a builder could find the ingredients of a wall quite close at hand. A bed of clay could supply thousands of bricks. The difficult part was organising the work. Someone had to dig the clay, prepare the mixture, shape the bricks and find enough level ground to dry them. The supply of building material depended on the people available when the ground was dry.',
          'A new structure created work for people who never laid a brick. A canal bank needed repair. Farmers needed workers in the fields. A large building crew could compete with both for labour. The problem was especially sharp at harvest. A manager who counted workers without recording the season would miss a reason for a sudden change in output.',
          'The temples of Sumer provide a way to investigate that labour. The precinct of a city’s deity could contain workshops, stores and homes for priests. The people who conducted rituals shared the complex with people who made goods and handled supplies. An account of grain entering a temple could therefore belong to a much larger history of production.',
        ],
        sources: [['uruk', 1]],
      },
      {
        title: 'A delivery has more than one meaning',
        paragraphs: [
          'Suppose a farmer brings barley to a store. The farmer may be fulfilling an obligation assessed by an official. A buyer might also have acquired the barley by exchange. The next day some of the grain leaves for a workshop. An artisan might receive a daily portion or a larger supply for a household. The two journeys can look identical on a plan of the town.',
          'Evidence for the economic role of temples and palaces helps historians investigate this problem. Collection and redistribution could concentrate food in one place and put it to use elsewhere. In the southern cities, many inhabitants still depended directly on farming and herding. Even a resident who lived near a large temple might have spent much of the day outside the built-up area.',
          'A clay record could preserve the quantity of grain and the name of a recipient. The kind of claim recorded determines who can challenge it. A farmer needs a way to show that a delivery counted against a debt. A worker needs a way to show that an expected portion never arrived. Those are different reasons to keep a record.',
        ],
        sources: [
          ['uruk', 1],
          ['clay-accounts', 1],
        ],
      },
    ],
    exercise: {
      title: 'A day at the temple store',
      rows: [
        ['Morning count', 'In a teaching example the store opens with 60 measures of grain.'],
        [
          'Receipts',
          'A farm sends 24 measures. A second delivery of 8 measures is promised for the following day.',
        ],
        ['Workshop', 'Two crews of 12 people each receive one measure per person.'],
      ],
      choices: [
        [
          '60 measures.',
          'The 24 delivered replace the 24 issued. The promise belongs in a separate record.',
        ],
        ['68 measures.', 'This includes the eight measures that should arrive tomorrow.'],
        ['84 measures.', 'This counts the arrival and overlooks the two issues.'],
      ],
      question: 'What quantity should the keeper find at closing if nothing else moves?',
      answer: 0,
      task: 'Write three short entries that distinguish a completed delivery, a promise and a distribution. Now suppose the count at closing gives 58 measures. Identify the size of the discrepancy and design a check that could distinguish a short delivery from an extra issue. Who would need a copy?',
      example:
        'The farm delivered 24 measures today. The second farm owes eight tomorrow. Each of two workshops received twelve today. I expect 60 measures at closing and find a shortage of two. I would compare the receipt held by the first farmer with the keeper’s entry and ask each crew for its tally. A farmer who handed over 22 and received a receipt for 24 would leave the same balance as a crew that took 14 on a record of 12. A copy made by the same person could repeat the error. I would want a witness at each transfer.',
    },
  },
  'connect-uruk': {
    title: 'A bakery begins at the landing',
    sections: [
      {
        title: 'Food inside a sacred precinct',
        paragraphs: [
          'A store at a Sumerian temple could bring agricultural produce into the hands of people who made other goods. To follow a load of grain through the precinct, look for the places where the food changed form. A storage building protected the harvest. Grinding turned grain into flour. A baker needed fuel, water and space for cooking. An account that lists only the arrival of barley can leave most of that work invisible.',
          'One way to reconstruct the movement is to look for traces of each operation. A cluster of grinding stones suggests processing. A vessel with traces of food tells us something about use. A written account can preserve the names or quantities that a discarded tool cannot. A historian needs a reason to put the records together, such as a shared location and period of use.',
        ],
        sources: [
          ['uruk', 1],
          ['clay-accounts', 1],
        ],
      },
      {
        title: 'Feeding people south of the Sphinx',
        paragraphs: [
          'In December 1988, excavators began work near a large stone wall south of the Sphinx. They uncovered a settlement that served the builders of royal monuments at Giza. The streets linked workshops and warehouses with kitchens and bakeries. The excavators also identified a compound with large silos. Grain moved from storage into the preparation of bread and beer.',
          'The Nile could bring supplies close to the town during the flood. At other times people and animals hauled materials over land. Think about a baker who had to supply the same number of meals each morning. A large delivery by boat might fill a store during a short period of easy travel. If the route changed with the season, the people who managed the store needed to plan for a gap between deliveries.',
          'The town also had an end. When work on Menkaure’s pyramid was complete, people took away useful equipment and removed timber and bricks for reuse. A cleared room can therefore be evidence of a final decision about what was valuable. An empty space beside a bakery might tell us as much about the dismantling of the town as about a day when it was full of workers.',
        ],
        sources: [
          ['giza', 2],
          ['giza', 1],
        ],
      },
    ],
    exercise: {
      title: 'The last load before the water falls',
      rows: [
        ['Opening stock', 'A fictional bakery receives grain from a store with 90 measures.'],
        [
          'Boat delivery',
          'A boat adds 60 measures at the start of day one. The next cart can arrive at the start of day six.',
        ],
        [
          'Daily demand',
          'The bakers need 32 measures each day. Assume no spoilage and no other arrivals.',
        ],
      ],
      choices: [
        [
          'On day four, when the balance falls below zero.',
          'Four days use 128 measures from the 150 available. Twenty-two remain.',
        ],
        [
          'On day five, when the bakers are short by ten measures.',
          'Five days need 160 measures and the cart arrives a day later.',
        ],
        [
          'On day six, because the boat has already left.',
          'The timing of the next arrival matters. The first shortage occurs the day before it comes.',
        ],
      ],
      question: 'When does the store first fail to meet the bakery’s needs?',
      answer: 1,
      task: 'Draw a five-day stock curve and mark the minimum extra load that would prevent the shortage. Suggest another way to bridge the gap. Then write a comparison of the Sumerian precinct and the Egyptian settlement that includes a reason why empty rooms can mislead a researcher.',
      example:
        'My closing balances after four days are 118, 86, 54 and 22. A fifth full issue would need ten more measures. An extra ten on the boat would bridge the gap, as would a smaller cart delivery before day five. The Sumerian precinct and the town at Giza both give us reasons to connect food storage with specialised work. A store can stand empty because it has supplied the day’s meals. At Giza the removal of useful equipment when construction ended gives us another explanation. I would look for the last surfaces used by the bakers before estimating daily demand.',
    },
  },
  'field-clay-accounts': {
    title: 'The grain and the person who owes it',
    sections: [
      {
        title: 'A record made at the moment of exchange',
        paragraphs: [
          'A person working with soft clay can press the same tool into it many times. A pointed end can draw a line. A broader tip can leave a distinct impression. Change the angle and a reader may see an entirely different shape. The writer and the reader need a shared understanding of which differences matter.',
          'The Met’s barley and emmer tablet belongs to an early period of writing in southern Mesopotamia. The marks include pictures that stand for things or ideas. A person seeing a sign for grain could recognise the commodity without knowing the amount. A person who recognised the numerical marks could still need a sign that identified the thing counted.',
          'Try writing an account with three pictured commodities and three quantities. Draw a line between the first two pairs. Now break the corner of your drawing away. Someone might still recognise two entries. The damaged one might preserve a number beside the edge of a picture. A full transcription should leave space for that fragment. The missing sign could have been the very thing that distinguished two kinds of grain.',
        ],
        sources: [['clay-accounts', 1]],
      },
      {
        title: 'Whose copy survives?',
        paragraphs: [
          'An account kept by a store gives the institution a memory. A household that made a delivery might need its own evidence. Imagine a farmer returning at the end of the season to settle an outstanding obligation. The farmer remembers carrying two baskets of grain to the gate. The keeper remembers accepting only one. A surviving tablet that records one basket would help us understand the store’s claim.',
          'How could the farmer’s version be right? The second basket might have been measured at another gate. An official might have rejected damp grain. A clerk might have forgotten to make the second entry. A record of the amount accepted could be quite accurate while giving us a poor account of the labour involved in bringing grain to town.',
          'A historian who finds a store’s archive has excellent evidence for what the office chose to remember. To investigate the household’s experience, look for another place where the same transaction could leave a trace. A receipt carried away from the gate and a list retained by the store would give the two parties a chance to disagree in writing.',
        ],
        sources: [
          ['clay-accounts', 1],
          ['clay-accounts', 2],
        ],
      },
    ],
    exercise: {
      title: 'Read around a broken corner',
      rows: [
        ['Upper compartment', 'A practice drawing shows a barley sign with three unit marks.'],
        ['Lower compartment', 'An emmer sign stands next to two unit marks.'],
        [
          'Broken corner',
          'Four unit marks survive beside a missing sign. A later copy labels the entry “barley” without explanation.',
        ],
      ],
      choices: [
        [
          'Seven units of barley and two of emmer survive on the original.',
          'The copy supplies the third commodity. The original leaves it open.',
        ],
        [
          'The missing corner had no entry.',
          'Four surviving marks are evidence of a quantity even though its label is gone.',
        ],
        [
          'Three units of barley, two of emmer and four units with an unknown label.',
          'This preserves all the surviving signs and keeps the later guess visible as a separate claim.',
        ],
      ],
      question: 'Which description belongs in a catalogue of the drawing?',
      answer: 2,
      task: 'Make a transcription with one row for each compartment. Record the later reading in a separate column. If all quantities use the same measure, give the total and the possible barley total under two interpretations. Add a question for the person who copied the tablet.',
      example:
        'My rows are barley 3, emmer 2 and unknown 4. I put “barley in later copy” beside the last entry. With a shared measure the total is nine. The barley total is seven if the copyist was right. It is three if the broken entry recorded emmer. I would ask whether the copyist saw the tablet before it broke or supplied a reading from a similar account. A photograph made before the loss would help. I would also want to know whether the numbers represent amounts received, amounts due or amounts already issued.',
    },
  },
  'connect-clay-accounts': {
    title: 'A household that crosses a page',
    sections: [
      {
        title: 'Carrying the heading forward',
        paragraphs: [
          'A short account can fit on one piece of clay. A larger institution needs a way to keep track of several records. Suppose a writer puts a household name at the top of a tablet and its deliveries below. The last entries run onto a second tablet. If the second piece contains only quantities, the records could become separated at any time between storage and excavation.',
          'The Met’s grain account gives us practice in reading relationships inside a single object. Look at the boundary of an entry and ask what tells you which marks belong together. To investigate a relationship between two objects, we need a different clue. A repeated name, a section number or a total carried across could preserve the link.',
        ],
        sources: [['clay-accounts', 1]],
      },
      {
        title: 'Who lived here on the first of June?',
        paragraphs: [
          'In 1890 the United States Census Office supplied different forms for families of different sizes. One covered up to ten people and another held up to twenty. An enumerator could need extra sheets for a large boarding house or hotel. The instructions called for a sequence of numbered columns. The person after number twenty would begin the next sheet as number twenty-one.',
          'The instructions also required the worker to repeat the district, dwelling and family identifiers on the additional sheets. A pile of papers could be sorted and handled by different people. A reader could then put the sheets together without relying on their position in the pile. A later clerk punching cards for tabulation would need the same discipline to keep a person associated with the right dwelling.',
          'Another rule supplied a date for the whole undertaking. Someone who lived in the district on 1 June and died before the enumerator arrived still belonged in the count. A child born after that date would enter a later record. A worker reporting the people present on the day of the visit could give an accurate description of the home and an inaccurate account of the population on census day.',
          'The clay tablet and the paper schedule share a challenge. A reader has to know what holds a set of entries together. The census instructions tell us exactly how officials expected one group of workers to handle the problem.',
        ],
        sources: [
          ['census', 2],
          ['census', 1],
        ],
      },
    ],
    exercise: {
      title: 'A lodging house on 12 June',
      rows: [
        [
          'Household',
          'In a practice case 23 people usually lived in the house on 1 June. One died on 4 June and a child was born on 7 June.',
        ],
        ['Main sheet', 'District 8, dwelling 42, family 6. Columns 1–20 are filled.'],
        ['Loose sheet', 'District 8, dwelling 42, family 6. Columns 21–23 are filled.'],
      ],
      choices: [
        [
          'Join them and retain the resident who died, leaving the newborn for a later record.',
          'The identifiers match and the census records usual residence on 1 June.',
        ],
        [
          'Count the people alive on 12 June and substitute the child for the resident who died.',
          'The total happens to agree, but the names and ages would describe a different population.',
        ],
        [
          'Treat the loose sheet as a separate household.',
          'The shared identifiers and continued sequence point to the same family record.',
        ],
      ],
      question: 'What should the clerk do with the two sheets?',
      answer: 0,
      task: 'Write a two-line instruction for a clerk checking incoming sheets. Now remove the dwelling number from the loose sheet. What other evidence could help verify the match? Propose a comparable way to link two clay accounts and explain the danger of relying on totals alone.',
      example:
        'First check district, dwelling and family numbers on every page. Then check that the person numbers continue without gaps or overlap and that each resident belongs in the count on 1 June. With a missing dwelling number I would check the other identifiers, the name of the lodging house and the enumerator’s list of visits. On clay I would repeat the household name and carry a running total onto the next tablet. Two households might deliver the same amount. A matching total alone could attach a correct entry to the wrong household.',
    },
  },
  'field-nile': {
    title: 'Two kings in one year',
    sections: [
      {
        title: 'How long was a reign?',
        paragraphs: [
          'A king dies and a successor takes the throne. The river continues to rise and fall. A scribe who wants to count the years of the reign must decide what to do with the year in which both rulers held power. Give a whole year to each and the reigns together become longer than the time they occupied.',
          'Shih-Wei Hsu draws attention to a compartment on the Palermo Stone that contains two spans of time. One is six months and seven days. The other is four months and thirteen days. The same part of the record mentions the union of Upper and Lower Egypt, a ceremony involving a circuit of a wall and a measurement of six cubits.',
          'One proposal is that the compartments follow the civil calendar and allow a change of ruler within a year. A record ordered entirely by reign could instead start a new count when each king took power. These approaches can produce the same list of names and give different answers to a question about the time between events.',
        ],
        sources: [['nile', 2]],
      },
      {
        title: 'Where a flood belongs in the story',
        paragraphs: [
          'The short measurement at the foot of a compartment is easy to overlook. A reader can follow the events in the king’s life and never ask about the height of the water. A different reader could copy every measurement into a table and leave out the ceremonies. Each would preserve part of the information about the year.',
          'Put the two back together. A Nile flood could shape the prospects of farmers, the supply of food and the movement of goods. A royal record associates the year with actions that a ruler or a court chose to commemorate. Placing the height beside those actions gives the measurement a political setting. It also gives a historian a reason to ask how the court received news of the river.',
          'Consider a message from a village on the floodplain. The sender reports that water has covered the field. A second message from further downriver gives a height at a marked point. Which message would help an official estimate the harvest? The height looks more precise. The observation about the field tells the official directly about one place where people grew food. A useful report might need both.',
        ],
        sources: [
          ['nile', 2],
          ['nile', 1],
        ],
      },
    ],
    exercise: {
      title: 'Reconstruct a year of transition',
      rows: [
        ['First interval', 'The published reading gives six months and seven days.'],
        ['Second interval', 'It also gives four months and thirteen days.'],
        [
          'Measurement',
          'The compartment includes six cubits. The place and date of the measurement are uncertain.',
        ],
      ],
      choices: [
        [
          'The two intervals each represent an entire reign.',
          'A span within a compartment could be the end or beginning of a longer reign.',
        ],
        [
          'The intervals add to ten months and twenty days, and the measurement needs separate interpretation.',
          'The two durations can be added. A height in cubits supplies no missing days.',
        ],
        [
          'The six cubits give the amount of grain harvested in the year.',
          'A length measurement would need a connection to inundated land and crop yields before it could support that estimate.',
        ],
      ],
      question: 'Which claim survives a first reading of the record?',
      answer: 1,
      task: 'Draw a row for a civil year with space for two rulers. Place the intervals in sequence and leave an explicit gap if your model uses twelve months of thirty days. Explain the difference between a gap in your model and missing evidence on the stone. Write a separate question about the river measurement.',
      example:
        'With thirty days in a month the first span is 187 days and the second is 133. They total 320 days. My hypothetical year has 360 days, leaving forty days to account for. I would mark those days as unexplained. The result depends on the calendar I assumed and on the interpretation of the two spans. It gives no proof that the engraver left forty days out. I would ask whether the six cubits refer to the maximum height at a fixed location and whether the same scale appears in the next compartment.',
    },
  },
  'connect-nile': {
    title: 'When can a shipment leave?',
    sections: [
      {
        title: 'A river changes the cost of distance',
        paragraphs: [
          'Imagine standing beside a store in the Nile valley with grain ready to move. At one time of year a boat can approach close to the compound. At another, the same goods have to travel part of the way over land. Even if the destination and the weight of the shipment stay the same, the journey requires a different group of people and a different set of tools.',
          'Excavators at Giza describe just such a change in the approach to the builders’ settlement. The flood made waterways available that have since disappeared. People and animals carried supplies when the water was lower. A store near the building site could help bridge the change. A store on the other side of the missing link would still leave someone with the problem of transport.',
          'The year recorded beside a height on the Palermo Stone gives us a very broad view of the river. A boat crew would have cared about the level on the day of departure and the shallowest stretch of the route. A record useful for comparing years can leave a journey almost impossible to schedule.',
        ],
        sources: [
          ['nile', 1],
          ['giza', 2],
        ],
      },
      {
        title: 'A round trip across the Indian Ocean',
        paragraphs: [
          'In the western Indian Ocean, a sailor planning a return trip also had to look ahead. The prevailing winds could favour a crossing from East Africa towards India in summer and the journey in the opposite direction in winter. A ship with a triangular lateen sail could make progress at an angle to the wind. That skill gave sailors choices about a route without removing the advantage of a favourable season.',
          'A merchant who reached a port early could have weeks to sell goods and obtain a return cargo. Another who arrived just before the favourable winds changed might have to choose between an incomplete cargo and a long wait. A local partner could hold goods for a later ship. Such partnerships extended a merchant’s reach across the seasons.',
          'A letter from Aden to the Malabar coast in the twelfth century records the arrival of washbasins and news that two ships had been lost. Reading those reports together makes it possible to see how a merchant could complete one transaction while waiting for news of another. A predictable wind still left a voyage exposed to risk.',
        ],
        sources: [
          ['monsoon', 1],
          ['monsoon', 2],
        ],
      },
    ],
    exercise: {
      title: 'Two changing routes',
      rows: [
        [
          'River',
          'In a practice model a boat arrives at the store on day 5. The approach remains deep enough through day 7.',
        ],
        [
          'Loading',
          'A crew can handle 40 baskets per day. The store has 100 baskets ready at the start of day 5.',
        ],
        [
          'Sea',
          'A merchant at another port can send a partial cargo today or wait for a full cargo and miss the final sailing of the season.',
        ],
      ],
      choices: [
        [
          'The river crew must leave 20 baskets behind.',
          'The crew has three working days, enough for 120 baskets.',
        ],
        [
          'A full sea cargo guarantees a better return to the merchant.',
          'Waiting could bring storage charges and delay payment. The price and risk remain unknown.',
        ],
        [
          'The crew can load every basket, and the merchant faces a cost for waiting.',
          'The river schedule has capacity to spare. The sea crossing has a closing window.',
        ],
      ],
      question: 'Which decision fits the transport windows?',
      answer: 2,
      task: 'Write a loading schedule. Recalculate if the river falls one day early. For the sea journey, give a reason to accept a smaller cargo and a reason to wait. Explain which kind of record you would want from each port before estimating the cost.',
      example:
        'I would load 40 baskets on day five, 40 on day six and the final 20 on day seven. If the approach closes after day six, twenty baskets need a cart or another sailing. At sea I might ship less now to meet a promised delivery date. I might wait if the buyer offers enough for a complete shipment to cover the delay. I would want the river landing’s daily depth readings and charges for cartage. For the sea cargo I would compare sailing dates, agreed prices and the cost of keeping goods in a warehouse.',
    },
  },
  'field-giza': {
    title: 'A diary far from the pyramid',
    sections: [
      {
        title: 'Why a harbour kept a record of stone',
        paragraphs: [
          'The search for the people who built the Great Pyramid took an unexpected turn on the Red Sea coast. In the nineteenth century an English traveller recorded features in the hills. Much later, two French pilots noticed traces in the area. Pierre Tallet followed those clues to a group of caves cut into limestone and sealed off.',
          'The first excavation season in 2011 helped identify the caves as storage for boats in the time of the Fourth Dynasty. In 2013 the team found papyrus documents. A storage place for ships had preserved a written account of work along another stretch of water. What looked remote on a modern map had belonged to a network that connected the coast, river and building sites.',
          'One writer was an official called Merer. His crew of roughly two hundred men moved supplies. The diary follows some of its work in half-day intervals. A few lines give a historian something a finished monument rarely supplies. They describe the time between collecting a material and handing it over at the destination.',
        ],
        sources: [['giza', 1]],
      },
      {
        title: 'A journey under supervision',
        paragraphs: [
          'A boat loaded with stone is part of a chain of decisions. Who decides which blocks to take? Who knows where to land them? Who keeps the record when the crew returns? Merer’s journal mentions reporting to Ankh-haf, a high-ranking official. That name connects a working crew with the people who managed the project.',
          'Try reading the same record from the viewpoint of a boat worker. An entry for the first half of a day might name the place where a crew loaded stone. It could leave out the time spent finding ropes, checking the boat or waiting for access to the bank. A diary organised around a supervisor’s duties can make preparation look effortless.',
          'An excavated workshop can restore some of that missing work. At the settlement south of the Sphinx archaeologists found evidence of people who made equipment for the building projects. Their findings help explain what a large operation required. To identify a particular rope, tool or piece of timber as part of Merer’s journey would take a link far more specific than the date of the settlement.',
        ],
        sources: [
          ['giza', 1],
          ['giza', 2],
        ],
      },
    ],
    exercise: {
      title: 'Which journey does the diary record?',
      rows: [
        ['Document', 'A papyrus found in a storage area at Wadi al-Jarf records a crew led by Merer.'],
        ['Cargo', 'The record describes collecting limestone at Tura and transporting it towards Giza.'],
        [
          'Settlement',
          'Excavators link a large town near the Sphinx with work on several royal monuments.',
        ],
      ],
      choices: [
        [
          'From Tura to Wadi al-Jarf, because the papyrus survived there.',
          'The document’s findspot gives a location in the history of the record.',
        ],
        [
          'From the settlement directly to the highest course of the pyramid.',
          'The diary gives no instructions about lifting the stone to a particular level.',
        ],
        [
          'From Tura towards Giza, with Wadi al-Jarf marked separately.',
          'This distinguishes the documented movement of the cargo from the later location of the diary.',
        ],
      ],
      question: 'Which route should appear on a map of the recorded stone delivery?',
      answer: 2,
      task: 'Make a map key for the quarry, the reported destination and the findspot. Write a note explaining why the boat storage area is relevant to the project. Add one question about how the diary came to be there and one about the work between the landing and the monument.',
      example:
        'A filled circle marks the quarry at Tura and an arrow leads towards Giza. A separate square marks the discovery of the diary at Wadi al-Jarf. The caves show that people stored boats along the coast during the same dynasty. The diary suggests how far a crew’s duties could extend. I would ask whether an earlier entry places Merer’s crew at the harbour and whether the papers were set aside there together. To reconstruct the next step at Giza, I would look for a record of the crew that took charge of the blocks after unloading.',
    },
  },
  'connect-giza': {
    title: 'The cost of feeding a crew',
    sections: [
      {
        title: 'What the bakery tells us',
        paragraphs: [
          'At Giza a royal building project supported a town with kitchens, stores and places where people made tools. The excavators link a compound of grain silos with supplies of bread and beer. If a visitor could walk from the compound to the landing, they might see food moving towards the builders while stone moved towards the monument.',
          'Knowing that the town supplied food helps us describe the work. What kind of bargain did it represent for the workers? A ration could form part of an obligation to serve. It could be a condition of a paid job or a way to support people during a temporary period of work away from home. A bakery gives us a reason to ask about those arrangements. A record of the terms would be much more useful for distinguishing them.',
        ],
        sources: [
          ['giza', 2],
          ['giza', 1],
        ],
      },
      {
        title: 'A dispute in the Sierra Nevada',
        paragraphs: [
          'In June 1867 Chinese workers building the Central Pacific Railroad stopped work in the mountains of California. Their dispute concerned the hours and terms under which they worked. A comparison of wages alone would miss something important about those terms. Chinese labourers generally had to cover food and lodging through their own arrangements. White workers received lodging and provisions from the company.',
          'Imagine two people receiving the same cash payment. One has a meal and a bed provided. The other has to buy food, share the cost of a cook and pay for a place to sleep. The cost of living in a mountain camp can change when supplies are difficult to bring in. A contractor responsible for organising provisions can therefore affect how much a worker takes home.',
          'A strike makes such costs visible because people have reasons to state their grievances. A payroll can help us ask how often a crew worked and what a company paid. A worker’s account of the strike can reveal which parts of the arrangement felt intolerable. The two questions belong together in a history of the railroad.',
          'Try applying the same question to Giza. What did people receive for a day of work, and what did they have to provide themselves? A supply system answers part of that question. The workers’ ability to refuse the terms would tell us a great deal more.',
        ],
        sources: [
          ['rail-workers', 2],
          ['rail-workers', 1],
        ],
      },
    ],
    exercise: {
      title: 'Two wage offers in a model camp',
      rows: [
        ['Offer A', 'A worker receives 30 units for a week and pays 6 for food and 4 for lodging.'],
        ['Offer B', 'A worker receives 26 units and the employer covers food and lodging.'],
        ['Time', 'Each works six days. A works ten hours a day and B works eight.'],
      ],
      choices: [
        [
          'A leaves four units more because the cash payment is higher.',
          'That comparison ignores the ten units spent on food and lodging.',
        ],
        [
          'B leaves six units more.',
          'A retains 20 units and B retains 26. The costs change the ranking of the offers.',
        ],
        [
          'Both leave the same amount because both workers have food and a bed.',
          'Access to a service and responsibility for its cost are different questions.',
        ],
      ],
      question: 'Which offer leaves more after the stated expenses?',
      answer: 1,
      task: 'Calculate the amount retained per hour for each offer. Write a short case for a worker demanding a change. Then turn to Giza and identify two documents you would seek before using the same calculation for the workers who made a pyramid.',
      example:
        'Offer A leaves 20 units for 60 hours, about a third of a unit per hour. Offer B leaves 26 for 48 hours, about 0.54 per hour. I would ask for the employer to cover provisions and shorten the working day. Equal cash payments alone would leave the costs and time unequal. At Giza I would look for a record of what people received for their work and an account of the time they served. A list of grain entering a bakery could help estimate the food available. I would still need evidence of how the portions reached individual workers.',
    },
  },
  'field-indus': {
    title: 'How much of the city can we see?',
    sections: [
      {
        title: 'A street grid and a gap in the map',
        paragraphs: [
          'A map of Mohenjo-daro can look remarkably orderly. In the lower city, streets meet at right angles. Buildings line the streets and drainage channels serve the neighbourhoods. A reader might be tempted to extend the grid into the blank spaces and fill in the missing blocks.',
          'UNESCO describes a site covering about 240 hectares. Excavation began in 1922 and has exposed about a third of that area. To reconstruct the rest, a researcher would need to know how representative the exposed parts are. A team might have chosen a place because the remains of a large building were visible. Another might have followed an existing trench into an adjacent house.',
          'The choice has consequences for the picture of everyday life. A large public structure can attract attention because it is unusual. If the survey starts there, the proportion of public buildings in the sample may be unusually high. A count of wells could be affected too. A well is easier to recognise where the brick lining survives.',
        ],
        sources: [
          ['indus', 3],
          ['indus', 2],
        ],
      },
      {
        title: 'A city with several building dates',
        paragraphs: [
          'The western part of the site has a Buddhist stupa built over ancient remains. UNESCO dates the stupa to the second century CE. The major urban occupation of the Indus settlement belongs to the third millennium BCE. A visitor can see evidence for both in a single view across the site.',
          'Now take a walk along the lower city. The account of the drains describes brick walls raised over time as people continued using a channel. Even within the earlier settlement, a street could have different surfaces at different dates. A drain that crosses several building phases can connect those surfaces in a drawing without carrying water from all of them at once.',
          'A useful plan of the city needs two kinds of blank space. One stands for places that have yet to be investigated. The other stands for places that archaeologists have studied and where they found no evidence for a particular feature. A question about access to water depends on knowing which sort of blank surrounds a well.',
        ],
        sources: [
          ['indus', 3],
          ['indus', 1],
        ],
      },
    ],
    exercise: {
      title: 'A survey of water points',
      rows: [
        ['Exposed area', 'Model the excavated third of the 240-hectare site as 80 hectares.'],
        [
          'Sample',
          'In a teaching survey, researchers find 40 wells in the exposed area. They chose trenches close to a known group of wells.',
        ],
        ['Remaining area', 'The survey gives no information about wells in the other 160 hectares.'],
      ],
      choices: [
        [
          'The observed area has half a well per hectare on average.',
          'Forty divided by eighty describes the sample. Its selection could favour places with wells.',
        ],
        [
          'The whole site certainly has 120 wells.',
          'Multiplication assumes the rest of the city has the same density.',
        ],
        [
          'The unexcavated ground contains no wells.',
          'The absence of a record reflects a gap in the survey.',
        ],
      ],
      question: 'What can you report about the density of wells?',
      answer: 0,
      task: 'Make a provisional city estimate under two assumptions. First extend the observed density. Then assume the rest has one well per ten hectares. Describe a sampling strategy for a new investigation and choose a map symbol for unexamined ground.',
      example:
        'At half a well per hectare the city would have 120 wells. At one per ten hectares in the other 160 hectares, I would add 16 to the 40 already found and obtain 56. The difference is large enough to matter to a story about access. I would select comparable areas across several kinds of neighbourhood, including ground away from known wells. On the map, grey hatching would show places we have yet to examine. An open circle would mark an inspected area where the survey found no well.',
    },
  },
  'connect-indus': {
    title: 'Water at the two ends of a street',
    sections: [
      {
        title: 'The reason for a settling pool',
        paragraphs: [
          'A person washing in an Indus city might carry water from a well, use it on a bathing floor and let it pass into a street drain. The water could carry sand with it. A narrow channel would gradually lose space if that material settled along its length. Cleaning a long underground passage would be hard work.',
          'A small pool offers a different arrangement. Give the water room to slow down and some of the heavier material can fall to the bottom. A worker can then lift a cover at a known point and remove the deposit. Reports of small piles of sand near traps at Mohenjo-daro give us a clue to this maintenance.',
          'A trap is effective only while someone keeps it clear. A householder might see the benefit of cleaning the nearest trap. The people further down the street would also benefit. A map of the system suggests a reason for cooperation without naming the people who agreed to provide the labour.',
        ],
        sources: [['indus', 1]],
      },
      {
        title: 'Where the Roman water went',
        paragraphs: [
          'In the first century CE the inhabitants of Nîmes built an aqueduct to bring water from springs near Uzès. The Pont du Gard carried the line across a river valley. Its high arches made it possible to keep the water near the level needed for the long journey into town. The water arrived with enough height to supply fountains, baths and some private homes.',
          'The comparison with an Indus street starts with the direction of travel. A break before a Roman city could cut off several sources of water inside it. A blocked drain could cause a different kind of trouble for the people sending water out. In each case a family might first notice a problem far from the place where it began.',
          'The users of the aqueduct also had different kinds of access. A person with a private connection could draw water at home. Someone using a public fountain had to walk there, wait and carry a load back. A record of the total volume entering the city leaves that labour out. A study of households needs the location of the fountains and the routes that people could take to them.',
        ],
        sources: [
          ['aqueduct', 1],
          ['aqueduct', 2],
        ],
      },
    ],
    exercise: {
      title: 'Diagnose two faults',
      rows: [
        [
          'Drain',
          'In a model street, water backs up at the two highest houses. The lowest house still drains normally.',
        ],
        [
          'Aqueduct',
          'A fountain and a bathhouse both lose their supply. A third outlet nearer the source still flows.',
        ],
        ['Inspection', 'A worker has time to check one stretch of each system before dark.'],
      ],
      choices: [
        [
          'At the farthest end of each system.',
          'The working outlets help narrow the search. The farthest point could lie beyond the fault.',
        ],
        [
          'Between the working and affected connections in each system.',
          'The transition from normal service to failure gives a starting point in both cases.',
        ],
        [
          'At the nearest house in each system, because that is where people noticed the problem.',
          'The first complaint could come from a place well away from the obstruction.',
        ],
      ],
      question: 'Where should the worker begin?',
      answer: 1,
      task: 'Draw two arrows showing direction of flow. Mark the section you would inspect and describe one sign of failure for each system. Give one reason why a repair might help people who never reach the site of the fault.',
      example:
        'In the drain I draw the arrow from the higher houses towards the lower one. I would inspect the shared section after the second house for a trap filled with sand. In the supply line I draw the arrow from the spring towards the town. I would check for a leak between the working outlet and the branch serving the bathhouse and fountain. Clearing the drain could let water leave several houses at once. Restoring the supply could save people a long walk to fetch water elsewhere.',
    },
  },
  'field-sixty': {
    title: 'The space between two wedges',
    sections: [
      {
        title: 'Reading a number from its shape',
        paragraphs: [
          'A Babylonian scribe could build the numbers from one to fifty-nine with just two kinds of mark. One wedge stood for a unit. Another stood for ten. To write twenty-seven in a single position the scribe needed two tens and seven units. The arrangement helped the reader see a single number without counting out twenty-seven separate strokes.',
          'Now look at two unit wedges side by side. If they touch, a reader can recognise two units. With a space between them the reader might see one group in the sixties place and another in the units place. That gives sixty-one. A drawing that closes the gap can change the number by a factor of more than thirty.',
          'A second difficulty arises when one of the positions is empty. A group of marks for six followed by a group for nine can represent six sixties and nine units. It can also stand for six lots of sixty squared and nine units if there is an empty place in the middle. Some later Babylonian writing used a sign to mark an empty position. In earlier records a reader can sometimes reconstruct the position from the work on the tablet.',
        ],
        sources: [['sixty', 3]],
      },
      {
        title: 'A calculation that checks its own spacing',
        paragraphs: [
          'A tablet in the Louvre collection, AO 17264, gives an example of squaring a number. The starting value in modern notation is 2,27 in base sixty. Two lots of sixty and twenty-seven more give 147. Multiply that number by itself to obtain 21,609.',
          'Now recover the places of the answer. Six groups of 3,600 account for 21,600. Nine units supply the rest. The sixties place is empty. If a copyist reads the surviving groups as 6,9, the result becomes 369. Knowing what the calculation was supposed to do offers a powerful check on the copy.',
          'The square on YBC 7289 gives us another check. A side, a diagonal and a factor are related by multiplication. When a transcription yields a diagonal shorter than the side, the geometry suggests where to look for a mistake. The diagram can sometimes carry information that a sequence of numbers leaves implicit.',
        ],
        sources: [
          ['sixty', 3],
          ['sixty', 2],
        ],
      },
    ],
    exercise: {
      title: 'Recover the lost place',
      rows: [
        [
          'Problem',
          'A student squares the quantity written 2,27 in base sixty. Take the last place as units.',
        ],
        ['Copy A', 'The copyist reads 6,9.'],
        ['Copy B', 'The copyist reads 6,0,9 and marks the zero as a modern addition.'],
      ],
      choices: [
        [
          'Copy A, because it preserves exactly two groups of wedges.',
          'That interpretation gives 6 × 60 + 9 = 369.',
        ],
        [
          'Copy B, because 6 × 3,600 + 9 equals 147 squared.',
          'The product is 21,609. Its middle place contains zero sixties.',
        ],
        [
          'Both copies give the same number because zero adds nothing.',
          'Inserting a place changes the weight of the first group.',
        ],
      ],
      question: 'Which reading gives the expected product?',
      answer: 1,
      task: 'Recreate the calculation with a small drawing of three place columns. Check your answer by expanding the square of 120 + 27. Write a note for another reader explaining how you distinguished a modern addition from a visible wedge. Give one reason to keep the image beside the transcription.',
      example:
        'I put six in the 3,600 column, zero in the sixties and nine in units. The square is 14,400 + 6,480 + 729 = 21,609. The middle term is twice 120 × 27. The zero in my copy records a place inferred from the arithmetic. I would preserve an image so another reader could inspect the original distance between the groups and decide how much support the spacing gives the interpretation. A typed number can make the missing position look as certain as the two marks that survive.',
    },
  },
  'connect-sixty': {
    title: 'Two ways to carry a remainder',
    sections: [
      {
        title: 'A share of the harvest',
        paragraphs: [
          'Suppose three households agree to divide a measure of grain into equal shares. In decimal notation, a third of a measure needs an endless sequence of threes. In base sixty the answer fits into one fractional position. Each household gets twenty sixtieths. A record of three such shares can be checked by adding the parts to make a whole measure.',
          'Now try dividing the same measure among eight households. Seven sixtieths gives each household a little too little. The difference is half of one sixtieth. Put thirty in the next place, where each unit is a 3,600th of the measure. Together the two places give one eighth exactly.',
          'The reason is that sixty has factors of two, three and five. Products of these factors divide a sufficiently large power of sixty. A denominator with a factor of seven behaves differently. No number of places will make a single seventh exact. An ancient calculation can therefore be very convenient for certain divisions and require an approximation for others.',
        ],
        sources: [['sixty', 3]],
      },
      {
        title: 'A civil year and a count of days',
        paragraphs: [
          'A Maya writer recording a date had a different reason to group quantities. The Long Count organises days into groups of twenty, then makes a larger unit from eighteen groups. A tun contains 360 days. The Haab calendar uses a cycle of 365 days. The two systems can locate the same event while putting their boundaries in different places.',
          'Imagine a ceremony repeated every year on the same Haab date. Its position in the Long Count advances by 365 days each time. One tun accounts for 360 of them. A reader who adds only a tun at each anniversary falls five days further behind with each repetition. After four years the difference amounts to twenty days, a whole winal.',
          'A monument such as Stela 29 at Tikal gives modern readers a date to place within the history of a city. The arithmetic tells us how to move from one point in a sequence to another. An inscription or another historical record must tell us what people intended to celebrate.',
        ],
        sources: [
          ['maya-time', 2],
          ['maya-time', 1],
        ],
      },
    ],
    exercise: {
      title: 'A four-year interval',
      rows: [
        [
          'Babylonian exercise',
          'Divide one unit into eight shares. Each share is seven sixtieths plus thirty 3,600ths.',
        ],
        ['Maya exercise', 'Start from an agreed day. Four complete Haab cycles pass, each of 365 days.'],
        ['Long Count units', 'One tun is 360 days and one winal is 20 days.'],
      ],
      choices: [
        [
          'Four tuns and one winal.',
          'Four cycles give 1,460 days. Four tuns give 1,440 days and the remaining twenty make one winal.',
        ],
        ['Four tuns exactly.', 'That misses five days per cycle.'],
        ['Four tuns and four winals.', 'Four winals add eighty days. The difference is twenty.'],
      ],
      question: 'How far has the Long Count advanced in the second exercise?',
      answer: 0,
      task: 'Check the share of grain by multiplying both fractions by eight. Then calculate the difference between a count of ten Haab cycles and ten tuns. Express the remainder in winals and days. Explain why a reader needs the unit even when the arithmetic is correct.',
      example:
        'Eight shares give 56 sixtieths and 240 parts of 3,600. The latter amount is four sixtieths, so the total is one unit. Ten Haab cycles give 3,650 days and ten tuns give 3,600. The difference is fifty days, or two winals and ten days. A reader could write “ten” accurately and still place an event fifty days too early by treating a cycle of 365 days as a tun. For an anniversary I would record which calendar defines the recurrence and keep the longer count for the elapsed time.',
    },
  },
  'field-judgment': {
    title: 'Who can identify a stolen object?',
    sections: [
      {
        title: 'A buyer, an owner and a merchant',
        paragraphs: [
          'A person recognises a lost possession in another household. The new holder replies that a merchant sold it in front of witnesses. Both people may be telling the truth. Resolving the dispute requires a way to connect the history of the object with the history of the sale.',
          'In the collection associated with Hammurabi, the passage numbered 9 in L. W. King’s translation gives each party a task. The buyer must bring the merchant and people who saw the payment. The claimant must bring people who can identify the property. The judge examines both kinds of testimony.',
          'Imagine a distinctive cup. A witness who saw a merchant receive payment could recognise the buyer and still know nothing about the cup’s earlier owner. A neighbour who remembers a crack repaired near the handle could recognise the object and know nothing about the sale. Each piece of testimony gives the judge information that the other witness lacks.',
          'The text describes a severe result for the merchant and a way to restore the property and the purchase price. The claimant gets the object back. The buyer gets money from the merchant’s estate. The case shows how a dispute between two people could turn into an inquiry about a third.',
        ],
        sources: [['judgment', 2]],
      },
      {
        title: 'What happens when witnesses are away?',
        paragraphs: [
          'The next passages change one feature of the case at a time. A buyer who fails to bring the merchant and witnesses faces a grave accusation if the other party can establish ownership. A claimant who fails to produce witnesses also faces a severe penalty. The cost of losing access to a witness could be enormous.',
          'A later provision gives the judge a way to respond when witnesses are unavailable. It allows a period of six months. Now think about a merchant who travels between cities. A rule about time can affect whether a person has a chance to defend a claim. The passage also gives us a question about real proceedings. How did judges decide when to allow the delay?',
          'The carved collection presents the king as a source of justice. A dated court record might tell us whether a judge actually heard witnesses, how long the case took and what happened to the object. Putting the two records side by side would let us investigate the distance between a royal claim and an individual outcome.',
        ],
        sources: [
          ['judgment', 2],
          ['judgment', 1],
        ],
      },
    ],
    exercise: {
      title: 'An object with two histories',
      rows: [
        ['Claimant', 'A neighbour identifies an old repair on a lost cup.'],
        ['Buyer', 'Two people saw payment. The merchant is travelling and can return in three months.'],
        [
          'Translated cases',
          'Case 9 asks for testimony about the purchase and the object. Case 12 provides a six-month limit when witnesses are away.',
        ],
      ],
      choices: [
        [
          'Decide ownership from the payment alone.',
          'Paying a merchant establishes a transaction. The merchant may have lacked the right to sell the object.',
        ],
        [
          'Treat the repaired handle as proof that the buyer stole the cup.',
          'The repair may establish identity. It leaves the circumstances of the sale open.',
        ],
        [
          'Hear both sets of witnesses and ask whether a delay is warranted.',
          'The two questions concern different events. The provision on absence gives a reason to consider the timing.',
        ],
      ],
      question: 'What is the strongest next step in this fictional hearing?',
      answer: 2,
      task: 'Write the first three questions you would ask in the hearing. Identify one fact that would change your assessment of the cup and one that would change your assessment of the sale. Explain what you would need before describing the outcome as typical of Babylonian courts.',
      example:
        'I would ask the neighbour when the repair was made and how they recognise it. I would ask the two witnesses what they saw the buyer hand to the merchant. Finally I would ask when the merchant could attend and whether anyone recorded the sale. A second cup with the same repair would weaken the identification. Evidence that the payment was for a different object would weaken the buyer’s account. The royal text describes a way to handle the dispute. I would need a series of actual hearings before calling any particular result typical.',
    },
  },
  'connect-judgment': {
    title: 'A rule that has to travel',
    sections: [
      {
        title: 'Getting to the judge',
        paragraphs: [
          'A figure stands before a seated god at the top of Hammurabi’s monument. The Louvre identifies the god as Shamash, associated with the sun and justice. Below the image, a long series of cases concerns such matters as property, trade, families and labour. A reader could recognise the scene of royal authority before reading a single line of the text.',
          'For a person hoping to recover a possession, the important question was how to get a hearing. The passages about a disputed object ask the parties to produce witnesses. A travelling merchant or a worker who could spare little time away from a field might have difficulty doing so. The king’s claim to provide justice depends in practice on the ability of people to reach a judge.',
        ],
        sources: [
          ['judgment', 1],
          ['judgment', 2],
        ],
      },
      {
        title: 'Getting the officials on the road',
        paragraphs: [
          'In the third century BCE, the Mauryan ruler Ashoka used rock inscriptions to describe the duties of officials. The translation of Major Rock Edict III gives a particular interval. Twelve years after his coronation the ruler ordered three classes of officials to make inspection tours every five years. They were to teach principles of conduct and attend to other business.',
          'Read that order beside the preceding edict. The ruler claims to have provided wells and planted trees beside roads for people and animals. Such works would matter to anyone on a journey. A traveller could verify the existence of a well. To know whether royal agents had provided it, repaired an existing well or simply claimed the work would require more evidence.',
          'A tour offers one way to carry a message across a large territory. It can also bring news back to the centre. An official might report a local dispute or a problem with the water supply. A person reading the edict today learns the interval the ruler prescribed. An itinerary with dates could give us the interval that people actually experienced.',
          'Compare the two directions of travel. In the Babylonian property dispute the people bring witnesses to a judge. In the Mauryan order the officials travel. Who has to spend time on the road matters to whose experience can enter the record.',
        ],
        sources: [['ashoka', 1]],
      },
    ],
    exercise: {
      title: 'A report of visits',
      rows: [
        ['Royal order', 'The translated edict calls for inspection tours every five years.'],
        [
          'Local list',
          'In a fictional district a complete register records visits in years 12, 17 and 24 after coronation.',
        ],
        [
          'Road record',
          'An undated note describes a well beside the route. It gives no name for the builder.',
        ],
      ],
      choices: [
        [
          'All visits matched the five-year interval.',
          'The first gap is five years and the second is seven.',
        ],
        [
          'The well proves that royal officers made every visit.',
          'The existence of a well cannot establish a sequence of tours or the identity of its builder.',
        ],
        [
          'The last recorded interval exceeded the prescribed one by two years.',
          'The register gives a seven-year gap. The order gives a five-year target.',
        ],
      ],
      question: 'Which statement should appear in an audit of the district?',
      answer: 2,
      task: 'Draw the intended sequence through year 27 and annotate the actual visits. Identify an assumption behind your sequence. Write a comparison with the Babylonian witness case that explains who must travel and who might find the journey difficult.',
      example:
        'If the first tour came in year twelve and the schedule continued from there, I expect visits in years 12, 17, 22 and 27. The recorded visit in year 24 is two years later than the third target. I would check whether the next visit was scheduled from the original target or the actual visit. In the Babylonian case a person trying to recover property must bring people who know it. A neighbour with work to do might have trouble attending. In the Mauryan case officials have to reach the district. Poor roads could make even a regularly ordered visit hard to complete.',
    },
  },
  'field-oracle-bones': {
    title: 'What the king could ask',
    sections: [
      {
        title: 'Preparing a question',
        paragraphs: [
          'Imagine a visitor admitted to a session of divination at the late Shang court. The visitor sees someone preparing an animal bone or the flat underside of a turtle shell. A specialist makes small hollows in the surface. Heat applied at those points can produce cracks. The shape of a crack gives the king or a diviner something to interpret.',
          'A question might concern a harvest, a campaign or the health of a member of the court. Some divinations set out paired possibilities. If the court wants to know whether rain will come, the diviner can put forward both rain and its absence. A reader looking at two statements must first establish whether they belong to one inquiry.',
          'The material helps. A set of marks near two hollows may show that the two parts of a question were handled together. A line of writing can name the person responsible for the charge. Other writing can preserve a judgement or a report that came later. The shell gives those statements a shared place long after the people who made them have gone.',
        ],
        sources: [
          ['oracle-bones', 1],
          ['oracle-bones', 2],
        ],
      },
      {
        title: 'Who chose what counted as fortunate?',
        paragraphs: [
          'The Columbia University translations offer two passages about childbearing. In 15A the diviner Que makes a favourable statement about Lady Hao. The king’s words tie prolonged good fortune to a particular kind of day. The account of the birth gives a date, reports that the child was a girl and includes a negative judgement.',
          'A historian can ask whether the negative judgement applied to the timing, the child’s sex or a broader concern about the royal family. The passage puts the report and the evaluation close together. The court had an interest in succession, and the presentation gives us reason to investigate the relative standing of daughters and sons. It leaves the experience of the mother almost entirely outside the record.',
          'Now consider the circumstances in which the evidence survives. The translated selection concerns the royal court. A family that never consulted a royal diviner could still have made difficult decisions about childbirth. A collection full of royal names gives us an exceptionally detailed view of one group and a reason to ask whose voices are missing.',
        ],
        sources: [['oracle-bones', 2]],
      },
    ],
    exercise: {
      title: 'Sort the statements before counting',
      rows: [
        [
          'Charge',
          'In a practice example a diviner puts forward two possibilities about rain on the same day.',
        ],
        ['Reading', 'A ruler says the rain would be favourable if it came before the harvest.'],
        [
          'Report',
          'A later entry records rain. It gives no harvest date and no assessment of the crop.',
        ],
      ],
      choices: [
        [
          'The rain improved the harvest.',
          'The report records rain. It gives no evidence about timing relative to harvest or crop yield.',
        ],
        [
          'Rain occurred, and the condition for calling it favourable remains unresolved.',
          'The report identifies the event. The ruler’s judgement requires another date.',
        ],
        [
          'The two possibilities describe two separate storms.',
          'The paired statements concern a single inquiry.',
        ],
      ],
      question: 'What can a reader establish from the three statements?',
      answer: 1,
      task: 'Make a record with fields for speaker, event, condition and outcome. Now suppose a second source dates the harvest to the day before the rain. Update the record. Explain how your answer differs from a claim that the ruler’s judgement was correct.',
      example:
        'The diviner asked about one day with two possible outcomes. The ruler supplied a condition for a favourable judgement. The later report says rain fell. A harvest the previous day would put the rain after the stated window. I can now say that the event failed to meet the condition. To assess the ruler’s judgement about its value I would want evidence about the crop and what happened after the rain. The people who gathered or stored it might have had a different reason for welcoming the weather.',
    },
  },
  'connect-oracle-bones': {
    title: 'Who sets the standard of success?',
    sections: [
      {
        title: 'From a report to a judgement',
        paragraphs: [
          'A record of Lady Hao’s delivery tells us that she gave birth on a particular day. It also gives a judgement about the outcome. A reader who puts both statements into a single column headed “result” loses the difference between the event and the value someone assigned to it.',
          'Try making a record with two columns. In one, preserve the date and the report of the child’s sex. In the other, keep the assessment and identify the source that expressed it. A third column could record the condition in the king’s reading. This arrangement lets another reader disagree with the evaluation while seeing exactly what the translation reports.',
          'A question about the reliability of a prediction then becomes more precise. Did the diviner specify an observable event in advance? Did a report survive? Who decided whether that outcome was desirable? The same collection can supply different answers to each question.',
        ],
        sources: [['oracle-bones', 2]],
      },
      {
        title: 'A benchmark built from portraits',
        paragraphs: [
          'In 2018 Joy Buolamwini and Timnit Gebru tested commercial systems that assigned one of two gender labels to faces. They assembled photographs of members of six national parliaments. That choice produced a collection with groups that had been poorly represented in some earlier image datasets. The authors could compare the frequency of errors across categories of skin type and gender.',
          'The label used for a comparison is a decision by the people who prepared the study. The product makes another decision. A match between the two can count as a success under the test. The person in the photograph has a history, an identity and an interest in how the image is used. None of those is exhausted by the match.',
          'Now ask what happens when a product returns no label. A researcher might count the absence as an error or report how often the system declined to classify an image. A second group with more missing responses could look successful among the few pictures it did classify. To judge the comparison, we need the number of attempts and the rule for scoring them.',
        ],
        sources: [
          ['evaluation', 1],
          ['evaluation', 2],
        ],
      },
    ],
    exercise: {
      title: 'The missing responses',
      rows: [
        [
          'Sample A',
          'In a practice audit, 100 images yield 90 matching labels, 5 disagreements and 5 missing responses.',
        ],
        [
          'Sample B',
          'The same number yield 72 matching labels, 3 disagreements and 25 missing responses.',
        ],
        ['Reporting rule', 'Count a match only when a returned label agrees with the benchmark.'],
      ],
      choices: [
        [
          'A has about 95% and B has 96%.',
          'Those rates use only cases where a label appeared. They answer a different question.',
        ],
        [
          'A has 90% and B has 72%.',
          'The denominator is all 100 attempts for each group. Missing responses stay visible in the count.',
        ],
        [
          'A has 95% and B has 97%.',
          'These figures count missing outputs as successes by subtracting only disagreements.',
        ],
      ],
      question:
        'Which pair of figures best describes the fraction of all attempts that produced a match?',
      answer: 1,
      task: 'Calculate agreement among returned labels. Show why the ranking changes when you include all attempts. Now propose two columns for the Shang record that would make a similarly important distinction visible. State what a benchmark score cannot establish about a person.',
      example:
        'Among returned labels I get 90 out of 95 for A, about 94.7 percent, and 72 out of 75 for B, 96 percent. B has the higher agreement rate on that measure. A yields a match much more often across all attempts because it leaves far fewer cases without a response. For the Shang inscription I would distinguish the report of a birth from the value assigned to that outcome. For the modern test I would report what the product returned and how the study scored it. Agreement with a benchmark cannot establish a person’s gender identity.',
    },
  },
  'build-cities': {
    title: 'One basket, two measures',
    sections: [
      {
        title: 'What the store knows',
        paragraphs: [
          'The storekeeper has a problem. A producer arrives with grain measured in baskets. The official who accepts it keeps accounts in a different unit. The basket may be familiar to both people. The amount it holds depends on its size and on whether the grain is level with the rim or heaped above it.',
          'A tablet in the Metropolitan Museum preserves an account involving barley and emmer. Those two names should give the designer of a store an immediate warning. A single total can hide the fact that the building contains several things. A shortage of barley matters to a household that needs seed even when the store has plenty of wheat.',
          'In southern Mesopotamia an institution could collect agricultural goods and then redistribute them. A record of what arrived has to serve the person who made the delivery as well as the next keeper who opens the store. A tally of net change can tell the second keeper how much to expect. The producer still needs to know how much credit the first keeper gave.',
        ],
        sources: [
          ['clay-accounts', 1],
          ['uruk', 1],
        ],
      },
      {
        title: 'Build a record someone can dispute',
        paragraphs: [
          'A familiar vessel offers a tempting shortcut. In the study of bowls at Shakhi Kora, chemical traces suggested a range of uses. A shape associated elsewhere with cereal rations could also hold animal foods. For your store, give the vessel and its contents different places in the record.',
          'Design the first entry by writing an ordinary sentence about the transaction. “House A delivered three level baskets of barley to the east store.” Who accepted them? What size of basket did the parties agree to use? When did the delivery take place? The sentence already gives you the beginning of a table. Each question suggests a field that someone will need later.',
          'A useful test of the table is to ask two people to read it independently. Give one the job of calculating the balance. Give the other the job of checking what a household should receive in return. If they cannot do both from the same record, find the missing detail before making ten entries.',
        ],
        sources: [
          ['uruk', 2],
          ['clay-accounts', 1],
        ],
      },
    ],
    exercise: {
      title: 'Open the store with two grains',
      rows: [
        ['Opening', 'The fictional store holds 12 measures of barley and 8 of emmer.'],
        [
          'Delivery',
          'House A delivers three baskets of barley. The parties agree that each level basket holds two measures.',
        ],
        ['Issue', 'House B receives four measures of emmer.'],
      ],
      choices: [
        [
          'Barley 18 and emmer 4, with the original basket count retained.',
          'The separate balances preserve the stock of each grain. The basket count makes the conversion checkable.',
        ],
        [
          'Twenty-two measures of grain with no further detail.',
          'The combined total is correct but leaves the mix of grain open.',
        ],
        [
          'Barley 15 and emmer 4.',
          'The first balance adds baskets to measures without converting them.',
        ],
      ],
      question: 'Which closing record will help the next keeper find a shortage of either grain?',
      answer: 0,
      task: 'Write the first two entries of your ledger and give a receipt to House A. Include a unit, witness, direction and date. Describe how a second keeper can reconstruct the closing balances. Use the same format for the remaining entries in your own project.',
      example:
        'Day one, entry 01. House A delivered three level baskets of barley. Nara witnessed the agreed conversion of two measures per basket. I credit House A with six measures and give it a copy of entry 01. Day one, entry 02. House B received four measures of emmer, witnessed by Sami. The keeper begins with the opening figures and adds six to the barley column and subtracts four from the emmer column. The store should contain eighteen measures of barley and four of emmer. A total of twenty-two could conceal a shortage of one and a surplus of the other.',
    },
  },
  'revise-cities': {
    title: 'The audit that finds a second error',
    sections: [
      {
        title: 'A correction that can be undone',
        paragraphs: [
          'A reader brings you two versions of the same delivery. The store records three baskets. The witness remembers two. Both say the grain was barley. If you erase the first entry and write the second, the account might balance. A later reader would have no way to tell when the credit changed or whose testimony prompted the change.',
          'A passage in the collection associated with Hammurabi asks a judge to consider witnesses to a purchase and witnesses who can identify property. Their evidence answers different questions. Apply that distinction to your dispute. Someone who counted containers could know their number. A person who compared the containers with a standard measure could know their capacity. It matters which witness you ask.',
          'The early account at the Met makes us work to establish the direction of a transaction. Your correction should make the direction especially clear. Write down the earlier amount, the replacement and the difference. Show whether you are changing the store balance, the household’s credit or both. The correction should identify the entry it changes.',
        ],
        sources: [
          ['clay-accounts', 1],
          ['judgment', 2],
        ],
      },
      {
        title: 'A fair count and an unfair rule',
        paragraphs: [
          'Picture a store whose records are exact. One household receives eight measures and another receives four. The first household has twice as many people. If the aim is to feed everyone equally, the arrangement may be reasonable. Now suppose both households have four people. The same entries tell a different story.',
          'The history of redistribution in Sumer gives us reasons to ask who supplied a store and who received its goods. Your design experiment adds a question about authority. Who set the ration? What could a household do if an official counted its members incorrectly? A balanced ledger could faithfully record a decision that some residents had good reason to challenge.',
          'For a second audit, let a reader choose one entry to dispute. Ask them to find the original, explain the changed amount and trace the effect through every later balance. Then give them the rule for allocation and ask whether it served the people it was meant to feed.',
        ],
        sources: [
          ['uruk', 1],
          ['clay-accounts', 2],
        ],
      },
    ],
    exercise: {
      title: 'Two kinds of disagreement',
      rows: [
        [
          'Delivery',
          'Entry 01 credited House A with 6 measures. Both parties now agree that two level baskets of two measures each arrived.',
        ],
        [
          'Store',
          'The fictional store shows 18 measures of barley after that delivery. There were no later barley transactions.',
        ],
        [
          'Rations',
          'Two households with four people each receive 8 and 4 measures from a separate food supply.',
        ],
      ],
      choices: [
        [
          'Replace the first entry with four measures and delete the old receipt.',
          'A later reader would lose the original claim and the evidence of the change.',
        ],
        [
          'Record a correction of −2 measures and ask separately about the ration rule.',
          'This brings the stock to 16. The unequal per-person shares need their own explanation.',
        ],
        [
          'Change both rations to six measures to make the store balance.',
          'The disputed delivery concerns barley. Changing a separate allocation hides the issue of authority.',
        ],
      ],
      question: 'What should the audit record?',
      answer: 1,
      task: 'Draft a dated correction with a reference to the earlier entry. Recompute the household credit and the store balance. Calculate both per-person rations. Write one challenge that a household could bring and specify the information needed to decide it.',
      example:
        'Day two, correction to entry 01. House A and the keeper agree that two level baskets arrived. The credit falls from six measures to four, a change of minus two. I preserve both receipts and update the barley balance from eighteen to sixteen. The other households received two measures per person and one measure per person. A member of the second house could ask why their share was lower. I would check the announced allocation rule, the household counts and whether the first share included an earlier debt. A correct sum cannot answer that challenge on its own.',
    },
  },
}
