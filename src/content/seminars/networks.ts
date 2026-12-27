import type { Seminar } from './types.ts'

export const networks: Record<string, Seminar> = {
  'field-baghdad': {
    title: 'Who brought the books together?',
    sections: [
      {
        title: 'A scholarly language before Baghdad',
        paragraphs: [
          'A reader looking for Greek philosophy in Arabic might begin with the Abbasid capital. Start instead with a physician who died in 536, more than two centuries before Baghdad was founded. Sergius of Reshʿayna had studied in Alexandria. He translated works on medicine and philosophy into Syriac, a language in which Christian scholars taught and wrote.',
          'One of those works was a treatise by Alexander of Aphrodisias on the principles of the universe. The Greek text has been lost. A translation that once helped readers cross a language boundary now gives historians access to a work they could otherwise know only indirectly. That changes the question we ask about its accuracy. What can a translator’s choice of terms reveal when the wording of the source has disappeared?',
          'The history of Syriac scholarship matters because the people working on Arabic versions inherited centuries of discussion about how to read Greek texts. A translator who could ask colleagues about the meaning of a difficult term had access to a resource beyond the manuscript on the desk.',
        ],
        sources: [['baghdad', 2]],
      },
      {
        title: 'A library made by selection',
        paragraphs: [
          'In ninth-century Baghdad, the circle around al-Kindi brought several philosophical traditions into conversation. Readers gained access to works associated with Aristotle, Plotinus and Proclus. A scholar could compare accounts of the natural world and ask whether ideas from different authors could fit together.',
          'Imagine receiving three books in a single year. The first argues about the causes of change. The second asks what kind of reality lies behind the visible world. The third offers a way to arrange arguments about that reality in order. A reader could connect the works in a way that none of the authors had imagined.',
          'The order of arrival matters. The first set of translations could shape the questions that readers brought to later works. A new version could also change the meaning of a passage already widely known. For Plato’s Timaeus, the account of the translation movement leaves open whether Hunayn ibn Ishaq corrected an earlier Arabic version by Ibn al-Bitriq or replaced it with another translation. A catalogue that lists only the final title would hide this history.',
        ],
        sources: [
          ['baghdad', 1],
          ['baghdad', 2],
        ],
      },
    ],
    exercise: {
      title: 'Three entries in a manuscript catalogue',
      rows: [
        [
          'Syriac text',
          'Sergius translated a work by Alexander of Aphrodisias. Its Greek source is lost.',
        ],
        ['Earlier Arabic text', 'Ibn al-Bitriq translated Plato’s Timaeus in the circle of al-Kindi.'],
        ['Later report', 'Hunayn may have revised the earlier Timaeus or made a replacement.'],
      ],
      choices: [
        [
          'Hunayn wrote the Greek work attributed to Alexander.',
          'The two records concern different authors and different texts.',
        ],
        [
          'The history of the Arabic Timaeus includes a possible revision or replacement.',
          'The report supports alternative relationships between the versions.',
        ],
        [
          'The surviving Syriac text gives every word of the lost Greek original.',
          'Translation preserves access to the work while leaving many choices of wording open.',
        ],
      ],
      question: 'Which catalogue entry handles the uncertainty well?',
      answer: 1,
      task: 'Draw two histories of the Arabic Timaeus. In one, Hunayn edits an existing version. In the other, he translates the Greek independently. Describe a shared feature that could help distinguish them. Write a catalogue note that keeps the Syriac example separate.',
      example:
        'My first diagram links the work of Ibn al-Bitriq to Hunayn’s revision. The second puts both translators on separate paths from a Greek text. If the Arabic versions shared an unusual mistake and a distinctive explanation absent from the Greek, I would investigate whether one depended on the other. A shared earlier copy could also explain the resemblance. I would list the work of Sergius separately. His Syriac version gives access to a lost work by Alexander of Aphrodisias and tells us nothing directly about the two Arabic versions of Plato.',
    },
  },
  'connect-baghdad': {
    title: 'The work a translator adds',
    sections: [
      {
        title: 'An extra line in the margin',
        paragraphs: [
          'A person translating a philosophical argument has to choose where to stop. A term may have several meanings in the new language. A short explanation can help a reader follow the argument. If a copyist later moves that explanation into the main text, the reader may attribute the additional words to the original author.',
          'In the circle of al-Kindi, scholars find similarities in vocabulary and sentence structure across several works. Such patterns help them investigate collaboration. A group that discussed how to translate one difficult word might leave evidence of that agreement in manuscripts whose authors lived centuries apart.',
          'Think about what an independent reader could check. A passage that follows the original closely would support a claim of translation. A passage that draws a new conclusion needs a different description. A title page with a translator’s name tells us who took responsibility for a version. The arrangement of the text can show what that person contributed.',
        ],
        sources: [['baghdad', 2]],
      },
      {
        title: 'A practical note for a machine',
        paragraphs: [
          'In 1843 Ada Lovelace published an English version of Luigi Menabrea’s French account of the Analytical Engine. She added a series of notes under her own initials. A reader can follow the change of voice from an account of a machine to a discussion of how someone might direct its operations.',
          'Consider one problem in the notes. The engine would have a store for numbers and a mill that performed arithmetic. A card could direct the machine to send a value from the store to the mill. What should happen to the original number? One kind of supply card allowed it to remain. Another could leave zero in its place.',
          'A translator who explains that difference gives an operator a way to avoid losing a value needed later. To see the importance of the choice, put a number into a named location and use it twice. A reader can test the proposed procedure on paper even without a working engine.',
          'The title of a translation can conceal the additional work of a translator. A comparison of the source, the new version and the notes lets us say more precisely whose reasoning we are following.',
        ],
        sources: [
          ['lovelace', 2],
          ['lovelace', 1],
        ],
      },
    ],
    exercise: {
      title: 'Two ways to supply a value',
      rows: [
        ['Start', 'In a model of the store, position A contains 7.'],
        ['First card', 'The mill takes the value from A and adds 3. The result goes into B.'],
        [
          'Second card',
          'The mill takes the value now in A and adds it to B. The result goes into C. This card retains A.',
        ],
      ],
      choices: [
        ['Both runs give 10.', 'That would require A to be zero at the second step in both runs.'],
        [
          'The retaining card gives 17 and the clearing card gives 10.',
          'The first step puts 10 in B. The second adds either 7 or zero.',
        ],
        [
          'The retaining card gives 10 and the clearing card gives 17.',
          'Retaining preserves the extra seven for the second step.',
        ],
      ],
      question: 'What is the result if the first card retains A and the result if it clears A?',
      answer: 1,
      task: 'Write two traces of A, B and C after each step. Add a translator’s note that prevents an operator from choosing the wrong card. Then explain what comparison with the original French text would be needed to identify the note as an addition.',
      example:
        'With retention the first step leaves A at 7 and puts 10 in B. With clearing it leaves A at zero and puts 10 in B. In both cases C is still empty. If the second card retains its input, the first run ends with A at 7, B at 10 and C at 17. The other ends with A at zero, B at 10 and C at 10. My note says “Preserve A on the first operation if you will need its value again.” I would compare the corresponding passage in Menabrea with the English text and identify where Lovelace’s own explanation begins.',
    },
  },
  'field-monsoon': {
    title: 'A business letter with several jobs',
    sections: [
      {
        title: 'A reply to news from India',
        paragraphs: [
          'A merchant in Aden opens a letter from the Malabar coast. Part of it concerns the sale of silk. Another part concerns goods sent in ships. Before the merchant can write a reply, news reaches him that two of the ships have been lost. The two pieces of information may have travelled by different routes.',
          'The letter preserved as T-S 12.320 gives us Yosef ben Avraham’s side of this conversation with Avraham Ibn Yiju. A reader can follow the order in which the writer puts the news on the page. That order gives a clue to what mattered to him. The dates of the sale, the departure of the ships and the arrival of the reports remain uncertain.',
          'Read the next part of the translation. The writer confirms that copper vessels sent with Abu Ali have arrived. He also acknowledges a vessel described in different English renderings as a bowl or a jug. That difference matters if we want to identify the object in a drawing. Both readings preserve the important fact for the sender that a delivery reached Aden.',
        ],
        sources: [['monsoon', 2]],
      },
      {
        title: 'A customer specifies the weight',
        paragraphs: [
          'The letter changes from news to instructions. Yosef asks for a pouring vessel with a particular weight, given as five pounds in the translation. Later he asks for work on other objects using material left from the job. The writer is thinking about what the maker can do with the supply of metal already available across the sea.',
          'A workshop receiving this request would need a way to identify the metal and check its weight. The word “pound” in a modern translation gives us a unit we recognise. To convert that amount to a modern mass, we need to establish which unit the people in the transaction used.',
          'Seasonal sailing makes a mistake difficult to repair. A customer could send a drawing, agree on a reference weight or trust a partner who had bought similar pieces before. A receipt for a finished object could settle the question of delivery. It might still leave a dispute about the appearance or weight of the work.',
        ],
        sources: [
          ['monsoon', 2],
          ['monsoon', 1],
        ],
      },
    ],
    exercise: {
      title: 'What belongs on the order book?',
      rows: [
        ['Received', 'The letter confirms that copper vessels sent with Abu Ali arrived.'],
        ['Requested', 'Yosef asks for a pouring vessel with a specified weight.'],
        ['Reported', 'News of two lost ships reaches the writer.'],
      ],
      choices: [
        [
          'The new pouring vessel.',
          'A precise instruction tells us what the customer wanted. It gives no confirmation that the vessel was made.',
        ],
        [
          'The shipment of copper vessels sent with Abu Ali.',
          'The writer acknowledges receipt. This evidence concerns a particular delivery.',
        ],
        [
          'Everything mentioned in the letter.',
          'A single letter can report completed, proposed and interrupted business.',
        ],
      ],
      question: 'Which entry can a clerk mark as completed delivery?',
      answer: 1,
      task: 'Make three dated entries using the approximate date of the letter. Keep the date of each underlying event open. Write a question to send to the workshop about the requested weight. Explain what the alternative translations of the table vessel change in a museum catalogue.',
      example:
        'I would date the report to about 1137–1140 and mark the copper vessels received, the pouring vessel requested and the loss of two ships reported. The individual event dates remain open. I would ask the workshop which local weight stands for one pound in this order and how the finished vessel will be checked. A bowl and a jug have different forms and uses. My catalogue would preserve both readings and identify the fact on which they agree. The writer received the object.',
    },
  },
  'connect-monsoon': {
    title: 'When an engine changes the timetable',
    sections: [
      {
        title: 'A ship waits while goods move',
        paragraphs: [
          'A merchant can send goods onward even when the ship that brought them into port stays behind. A broker might find a vessel sailing a different leg of the journey. A storekeeper might hold part of the cargo for a later departure. A letter can follow a third route and reach a partner before the goods.',
          'The letter from Aden gives us a glimpse of this world from the desk of one merchant. The writer reports the arrival of some objects while discussing losses elsewhere. A simple diagram of a round trip can conceal the choices that made these different outcomes possible. A useful map would give the news and each cargo its own line.',
          'A captain operating under seasonal winds has a reason to depart when the opportunity comes. A merchant with a valuable cargo has a reason to wait for a trusted ship. A port brings those decisions together. An early departure may be a bad bargain if the cargo reaches a market before its buyer.',
        ],
        sources: [
          ['monsoon', 1],
          ['monsoon', 2],
        ],
      },
      {
        title: 'A boat that can move against a current',
        paragraphs: [
          'In the early nineteenth century steam power gave operators a new way to move vessels. Robert Fulton began a successful commercial steamboat service in 1807. A boat powered by an engine could make a journey even when the wind offered little help. On a river the operator could plan a return against the current.',
          'The change brought a new set of costs. Coal had to be brought to a place where a crew could load it. A boiler and engine needed maintenance. Fuel occupied space that a merchant might otherwise use for goods. A vessel that moved quickly on the water could still wait at the dock.',
          'James Watt’s separate condenser mattered to a wider history of power because the use of less fuel could make an engine practical away from a coal mine. A historian studying a later steam service would want the particular engine’s consumption and the price of fuel along the route. A general improvement in efficiency gives us a reason to look for that evidence.',
        ],
        sources: [
          ['steam', 2],
          ['steam', 1],
        ],
      },
    ],
    exercise: {
      title: 'An urgent shipment',
      rows: [
        [
          'Sailing vessel',
          'In this practice case the next departure is in 12 days. The crossing takes 8 days.',
        ],
        [
          'Steam vessel',
          'Loading fuel takes 2 days. The crossing takes 6 days. A repair before departure could add another 5 days.',
        ],
        ['Buyer', 'The buyer needs the goods within 14 days of today.'],
      ],
      choices: [
        ['The steam vessel, with one day to spare.', 'The longest stated trip is 2 + 5 + 6 = 13 days.'],
        [
          'The sailing vessel, because the crossing takes only eight days.',
          'The waiting period brings the total to twenty days.',
        ],
        [
          'Both vessels, because both crossings take less than fourteen days.',
          'The buyer cares about the whole interval from today to arrival.',
        ],
      ],
      question: 'Which option meets the deadline even with the stated repair?',
      answer: 0,
      task: 'Draw a timeline for each option. Now suppose the buyer needs twice as much cargo. The steam vessel has space for one load after taking on fuel. Write a recommendation that distinguishes the first arrival from the delivery of the whole order.',
      example:
        'The sailing vessel arrives on day twenty. The steam vessel arrives on day eight without repair or thirteen with it. For a single load I would choose steam. A larger order changes the question. If the buyer needs both loads together, I would ask whether a second vessel can leave in time or whether the first can return, refuel and make another trip. The first arrival could meet the deadline while half the order remains at the port. A shipping account should record the amount on each departure as well as the dates.',
    },
  },
  'field-song': {
    title: 'The paper a merchant can spend',
    sections: [
      {
        title: 'A receipt that moves between offices',
        paragraphs: [
          'Suppose a merchant carries a large sum across a mountain pass. A pack animal can carry coin or the goods that the merchant hopes to sell. Every load of metal reduces the space available for the rest of the business. A piece of paper offers a way to carry a claim to money without carrying the money itself.',
          'In Tang China, merchants could deposit cash with an institution and receive a document to redeem at another office. The arrangement known as flying money made distance less expensive. The institution had to recognise the claim at the destination and have a way to settle the accounts of the two offices afterwards.',
          'The merchant’s journey gives us a way to identify what the document did. Cash enters the system in one place. The holder presents a claim in another. The paper has done its job when the second office pays. Now imagine that the traveller uses the document to pay a stranger during the journey. The stranger needs confidence that someone else will accept it.',
        ],
        sources: [['song', 2]],
      },
      {
        title: 'What changes when a bill circulates?',
        paragraphs: [
          'In Sichuan, where heavy iron coins played an important role, private merchants began issuing jiaozi in the late tenth century. An early note could carry an amount written in by its issuer. A buyer could recognise the name of a merchant whose business had a reputation for meeting obligations.',
          'Merchant companies later agreed on designs and denominations. A standard note made it easier to recognise a payment quickly. It also made it possible for a person who had never met the original customer to take part in the exchange. With each transfer, the link to the original deposit became harder to see.',
          'The state took over the issue in the early eleventh century. The change raised a question about responsibility. A trader who could once ask a merchant to honour a promise now needed to know where a government note would be accepted. A standard that worked within Sichuan might be less useful beyond its borders.',
          'A history of paper money needs to distinguish the place where a claim began, the places where people could spend it and the place where someone would settle it.',
        ],
        sources: [
          ['song', 1],
          ['song', 2],
        ],
      },
    ],
    exercise: {
      title: 'Count what the paper does',
      rows: [
        [
          'Receipt',
          'In a practice case a merchant deposits 50 coins in town A and collects 50 in town B.',
        ],
        ['Bill', 'A second merchant receives a note for 50 coins and pays a cloth seller with it.'],
        ['Transfer', 'The cloth seller pays a carrier with the same note. The carrier still holds it.'],
      ],
      choices: [
        [
          'One hundred coins have been redeemed.',
          'The note changed hands twice. No redemption appears in the account.',
        ],
        [
          'Payments worth 100 coins used a single claim for 50.',
          'The two transfers each used the same value. The issuer’s outstanding claim is still fifty.',
        ],
        [
          'Only fifty coins of business took place because the note is worth fifty.',
          'A reusable means of payment can support several transactions.',
        ],
      ],
      question: 'Which total describes the payments made with the second piece of paper?',
      answer: 1,
      task: 'Draw a line for the receipt and a second line for the bill. Mark where the coins changed hands and where the note changed hands. Write a short warning for a clerk tempted to add the value of every recorded payment to estimate the amount of money in circulation.',
      example:
        'The receipt starts with a deposit in A and ends with a withdrawal in B. The bill passes from merchant to cloth seller to carrier. Two sales worth fifty each give one hundred in payments. Only one note is outstanding. Counting every use as a new issue would double the estimated amount of paper here. I would ask for a register of bills issued and redeemed and keep it beside the list of purchases. A single claim can move through many hands before anyone asks for coins.',
    },
  },
  'connect-song': {
    title: 'Money at the edge of a trading network',
    sections: [
      {
        title: 'A familiar bill in a distant town',
        paragraphs: [
          'A note that circulates widely in Sichuan can look unfamiliar in another region. A buyer may know exactly what it is worth at home and still find that a seller abroad will offer less. The seller has to consider the journey that the note would need to make before someone would redeem it or accept it for another purchase.',
          'A merchant with partners in both places has an advantage. A partner who owes money in Sichuan could use the bill there. The merchant might accept the bill at the distant market and settle the debt through that partner. The value of the paper would depend in part on a relationship between people in two towns.',
          'This example helps explain why the geography of a currency matters. A traveller who asks where a bill is valid wants to know more than the name of the authority printed on it. Who will accept it, in what quantities and at what cost?',
        ],
        sources: [
          ['song', 1],
          ['song', 2],
        ],
      },
      {
        title: 'Silver crosses the Pacific',
        paragraphs: [
          'Centuries later, a different means of payment moved through the trading networks of Manila. Ships carried silver west from Acapulco. Merchants in the Philippines supplied silk and other goods. Some of the silver continued towards China. A piece of metal that travelled across an ocean could take on a different role in each place.',
          'A buyer in Manila might accept silver on the basis of a familiar coin. Another might weigh the metal or ask about its purity. The choice matters if the piece has lost some of its weight. A merchant who kept records in a unit of account still needed a rule for valuing a particular payment.',
          'Look beyond the port. Work at Potosí in the Andes involved labour obligations imposed on Indigenous communities. A shipment recorded as silver at a port has a history of extraction and preparation. The metal could be melted and mixed before it reached a buyer. A clean account of a transaction might still leave the origin of the payment difficult to recover.',
        ],
        sources: [
          ['silver', 2],
          ['silver', 1],
        ],
      },
    ],
    exercise: {
      title: 'A seller values two offers',
      rows: [
        [
          'Note',
          'In a model market a bill for 80 units can be redeemed through a partner at a cost of 5 units.',
        ],
        [
          'Silver',
          'A buyer offers 82 units by weight. An agreed test finds that 90% of the weight is silver.',
        ],
        [
          'Comparison',
          'Each unit of pure silver is worth one unit in the seller’s account. Ignore other costs.',
        ],
      ],
      choices: [
        [
          'The silver, because 82 is larger than 80.',
          'Total weight includes other material. The silver content is worth 73.8.',
        ],
        [
          'The bill, which gives 75 units after the fee.',
          'The bill yields 1.2 units more than the tested silver under the stated assumptions.',
        ],
        ['Both give exactly the same amount.', 'The two adjustments produce different values.'],
      ],
      question: 'Which payment gives the higher net value?',
      answer: 1,
      task: 'Write a valuation for each offer. Calculate the silver purity at which the seller would be indifferent. Explain how losing access to the partner changes the comparison. Add a question about where the metal came from that neither valuation can answer.',
      example:
        'The paper yields eighty minus five, or seventy-five. The metal yields 82 × 0.90 = 73.8. At a purity of 75 ÷ 82, about 91.5 percent, the silver would match the bill. If the partner could no longer redeem it, I would ask what a local trader would offer for the paper. I would also ask which shipment brought the metal to market and who supplied it. A test of purity can tell us about the material in a piece of metal. It cannot identify the people who mined it.',
    },
  },
  'field-sahel': {
    title: 'Who knew where the gold came from?',
    sections: [
      {
        title: 'The advantage of a middle position',
        paragraphs: [
          'A buyer in a North African town could acquire gold without ever seeing a mine. In the eighth and ninth centuries merchants at places such as Sijilmasa bought gold from traders who crossed the Sahara. The profits of one journey could help finance another. The buyer had a reason to learn the route. The people who supplied the gold had a reason to keep some of it secret.',
          'The Metropolitan Museum’s account describes how Soninke traders kept the location of important sources, including the Bambuk mines, from Muslim merchants. Knowing where to find the metal created an advantage. A trader who could buy directly from producers might otherwise bypass the people who controlled access to the market.',
          'This arrangement also explains a puzzle in historical records. A writer can describe a trading town in great detail while giving a vague account of the region that supplied it. The information available to the visitor may reflect a deliberate decision by people who lived there.',
        ],
        sources: [
          ['sahel', 1],
          ['sahel', 3],
        ],
      },
      {
        title: 'When the traffic moves elsewhere',
        paragraphs: [
          'The rulers of ancient Ghana could benefit from the passage of valuable goods. Around 1050 the kingdom gained control of Audaghost, a town linked to merchants crossing the desert. A town where caravans stopped offered a place to collect revenue, organise protection and obtain news of distant markets.',
          'By the end of the twelfth century, Ghana had lost its dominant position in the western gold trade. Routes increasingly bypassed Audaghost and extended towards the Bure goldfield. An old town could retain buildings, wells and experienced traders while losing the traffic that gave those resources much of their value.',
          'A historian studying the change might follow merchants who chose the new route. Access to another source of gold could make a longer journey worthwhile. A different political arrangement could reduce the cost of passage. To choose between those explanations, look for changes in the origin of the cargo and in the payments that merchants made along the way.',
        ],
        sources: [['sahel', 1]],
      },
    ],
    exercise: {
      title: 'An old and a new market',
      rows: [
        [
          'Earlier season',
          'In a fictional account, 30 caravans pass through an old market and 10 through a newer one.',
        ],
        ['Later season', 'The old market receives 12 caravans and the newer one receives 28.'],
        ['Tax', 'Each market collects 2 units per caravan. Assume the recorded caravans are distinct.'],
      ],
      choices: [
        [
          'Trade across the two markets fell by 18 caravans.',
          'The loss at the old market is matched by a gain at the new one.',
        ],
        [
          'The old market lost 36 units of tax while the combined total stayed constant.',
          'Its receipts fell from 60 to 24. Together the markets collected 80 in each season.',
        ],
        [
          'Every caravan carried the same amount of gold.',
          'A count of journeys gives no weight or value for the cargo.',
        ],
      ],
      question: 'Which statement follows from the two counts?',
      answer: 1,
      task: 'Draw two maps showing the changing share of each market. Calculate the revenue of the newer market in both seasons. Explain how the old market could lose political influence while the total number of journeys stayed the same. Identify one record that might reveal the reason for the change.',
      example:
        'The newer market’s share rises from a quarter to seven tenths of the recorded journeys. Its receipts rise from twenty to fifty-six units. The old market loses income and opportunities to learn what merchants are carrying. That could make it harder to pay guards or attract another caravan. I would look for accounts of the places where traders acquired gold and what they paid for passage. A shift in the source of the metal would favour one explanation. A sharp rise in the old market’s tolls would point towards another.',
    },
  },
  'connect-sahel': {
    title: 'A crossing is a service',
    sections: [
      {
        title: 'A station can move the journey forward',
        paragraphs: [
          'A rider on the Persian royal road could arrive at a river with a strong horse and an urgent dispatch. At the Halys, Herodotus describes a guarded crossing. In another region the itinerary mentions rivers that travellers had to cross by boat. A person who wanted to predict journey time needed to know when someone would take the rider across.',
          'Imagine a ferry that operates once a day. A rider arriving shortly before it leaves might lose very little time. A rider arriving just after departure might spend the night on the bank. A faster horse could change the outcome by getting the message there a few minutes earlier. The effect of speed on the whole journey depends on the timing of the connection.',
          'The regular stages described in the itinerary give a reader a way to organise a journey on paper. An account from the person responsible for a crossing could tell us whether the service worked when people needed it.',
        ],
        sources: [
          ['royal-road', 1],
          ['royal-road', 2],
        ],
      },
      {
        title: 'A caravan has to reach water',
        paragraphs: [
          'The Sahara presented a different challenge to travellers. Camels helped traders carry loads across the desert. A caravan still needed to plan around water, food and places where people knew the route. A well could determine the path that a large group took even when a more direct line appeared possible.',
          'Think about the choice facing a caravan leader. More water means less room for trade goods. A reliable well can reduce the amount the group has to carry. A long wait at the well uses up part of the supply. Another caravan arriving at the same time might change the calculation.',
          'The markets of the Sahel connected traders with people who knew about the paths ahead. News of a working well could be worth a detour. News that a route had become dangerous could make a longer path the quickest way to deliver a cargo safely.',
          'A useful comparison with the Persian road begins with the smallest necessary service. A ferry has to carry the next rider. A well has to sustain the group until it reaches the next source. A route can fail at one point even when every other stage is open.',
        ],
        sources: [
          ['sahel', 1],
          ['sahel', 3],
        ],
      },
    ],
    exercise: {
      title: 'How much waiting can a caravan bear?',
      rows: [
        ['Supply', 'A practice caravan leaves with enough water for six days.'],
        [
          'Short route',
          'The next well is three days away. A queue can add four days before the group draws water.',
        ],
        ['Long route', 'Another source is five days away. The model assumes immediate access there.'],
      ],
      choices: [
        [
          'The short route, because the well is only three days away.',
          'The group needs water for seven days before it can draw a fresh supply.',
        ],
        [
          'The long route, with one day of reserve.',
          'Five days of travel fit within the six-day supply.',
        ],
        [
          'Both routes have the same margin.',
          'Waiting changes how long the caravan must live on the original supply.',
        ],
      ],
      question: 'Which route works with the stated supply if the full queue develops?',
      answer: 1,
      task: 'Calculate the longest wait the caravan can tolerate at the nearer well. Write a report to a merchant explaining how you would update the plan if an advance rider found no queue. Compare this information with a ferry schedule on the Persian road.',
      example:
        'The group can wait three days at the nearer well after travelling for three. That leaves no reserve. With no queue the short route would leave three days of water at arrival. I would ask the advance rider when the well was inspected and whether another caravan was following. On the Persian road I would ask when the next boat departs and whether royal messengers can board first. In both cases a report about access matters as much as the distance to the crossing.',
    },
  },
  'field-pacific': {
    title: 'What the navigator felt in the hull',
    sections: [
      {
        title: 'Learning a wave pattern',
        paragraphs: [
          'In 1979, according to Nainoa Thompson, Mau Piailug asked him to follow a star path through the night. The teacher went below. Thompson wanted to discover how the canoe would feel on another heading. He changed course, thinking the difference would escape notice.',
          'In the morning Piailug asked what direction he had actually sailed. From inside the hull he had recognised the change. The question made the student reconstruct the night’s travel for himself. A teacher who knew the answer could use the experience to discover whether the student also knew it.',
          'The episode helps explain what it means to navigate by observation. A swell that strikes a canoe on the side produces a different motion from one that meets it near the bow. A person who recognises the motion may be able to keep a heading when clouds cover the stars. A change of motion could also mean the waves have changed. The skill includes knowing when to check.',
        ],
        sources: [
          ['pacific', 1],
          ['pacific', 3],
        ],
      },
      {
        title: 'A morning and evening comparison',
        paragraphs: [
          'Thompson describes studying the sea at sunrise. The low Sun gives a direction against which to compare the wind and the pattern of waves. Later in the day, as the Sun climbs, the pattern becomes a guide. At sunset the navigator has another chance to compare what the water is doing with a direction visible in the sky.',
          'This routine lets the navigator check a memory against a new observation. A change in the wind might create a second set of waves on top of a longer swell. A sailor who assumed that every ripple came from the same direction could lose a useful guide.',
          'The voyage of Hōkūleʻa from Hawaiʻi to Tahiti in 1976 brought the teaching of a navigator from Satawal into a Polynesian voyaging project. The lesson from 1979 gives us evidence about a relationship between teacher and student. A history of earlier settlement needs its own sources. The skill that the canoe’s movement reveals can help us ask better questions of those sources.',
        ],
        sources: [
          ['pacific', 1],
          ['pacific', 2],
        ],
      },
    ],
    exercise: {
      title: 'Two explanations for a change in motion',
      rows: [
        ['Sunrise', 'A practice crew records a long swell meeting the canoe from the left.'],
        ['Midday', 'The same motion now comes from nearer the bow. Clouds hide the sky.'],
        [
          'Sunset',
          'A known point on the horizon shows that the canoe is still on its intended heading.',
        ],
      ],
      choices: [
        [
          'A turn of the canoe is the only possible cause.',
          'The sunset observation supports the intended heading. A change in the water is another possibility.',
        ],
        [
          'The crew has definitely reached the intended island.',
          'A heading gives a direction. Position also depends on the course already travelled.',
        ],
        [
          'The swell may have changed direction or a second pattern may have developed.',
          'Comparing the motion with a fresh reference gives the crew a way to test that explanation.',
        ],
      ],
      question: 'What should the crew investigate first?',
      answer: 2,
      task: 'Design a three-entry log for the navigator. Describe how you would distinguish a changing course from a changing swell. Explain why the teacher’s question at dawn was a better test of the student’s knowledge than a request to name a star.',
      example:
        'At sunrise I would record the heading and the direction of the long swell relative to the hull. At midday I would note the change in motion and any new wind. At sunset I would compare the remembered course with a known bearing and check the swell again. A steady heading with a new wave pattern would favour a change in the sea. Piailug’s question required Thompson to account for the direction he had actually sailed. Naming the intended star could give the right answer about the plan while concealing the change during the night.',
    },
  },
  'connect-pacific': {
    title: 'Two ways to hold a bearing',
    sections: [
      {
        title: 'A compass that travels with the crew',
        paragraphs: [
          'Stand at the stern of a canoe and look towards the bow. Imagine a star rising well to the left of the line of travel. The star gives the navigator a direction. The angle between that direction and the bow tells the crew how to keep the intended course.',
          'Nainoa Thompson describes the houses of a Hawaiian star compass as places on the horizon with names. Remembering which stars rise or set in each house lets the navigator use different stars as the night progresses. The same system can hold a direction for the flight of birds or the approach of waves.',
          'A name gives the crew a way to share an observation. Someone who notices a flock heading inland can describe the direction to a navigator occupied with the course. Whether the birds are a useful guide to land depends on knowing the species and its habits. The compass gives a language for the observation. The crew still has to interpret it.',
        ],
        sources: [
          ['pacific', 1],
          ['pacific', 3],
        ],
      },
      {
        title: 'Lines across a sheet of vellum',
        paragraphs: [
          'A portolan chart offers a sailor another way to organise directions. Lines radiating from compass roses give bearings across the surface. Coastal names identify places to approach. The Library of Congress describes these charts as aids to short voyages, especially in the Mediterranean.',
          'Take the sheet called Vellum 12. North lies to the right. A ring of eleven roses surrounds Sicily. Two more appear in Iberia. Lines connect the roses and other points. A reader can start at one port and compare the line to the next port with a direction marked elsewhere on the sheet.',
          'Imagine rotating the chart until the coastline resembles the view from a ship. The direction marks rotate with the page. The relation between the two ports stays the same. A chart can preserve a proposed heading while a sailor has to account for what the vessel actually does. Both a chart and a remembered compass need a trained observer to connect a direction with a journey.',
        ],
        sources: [
          ['charts', 1],
          ['charts', 2],
        ],
      },
    ],
    exercise: {
      title: 'The chart turns on the table',
      rows: [
        ['Paper', 'In a teaching copy of Vellum 12, north points right and east points down.'],
        ['Passage', 'The next port lies directly above the starting port on the page.'],
        [
          'Observation',
          'A known star rises in the east. The navigator wants to travel directly towards the next port.',
        ],
      ],
      choices: [
        [
          'West.',
          'Up on this sheet is opposite east. A vessel heading west would have the rising star behind it.',
        ],
        ['North.', 'North points to the right on this chart.'],
        ['East.', 'A downwards line on this sheet would point east.'],
      ],
      question: 'Which bearing should the navigator choose?',
      answer: 0,
      task: 'Rotate the chart on paper until north is at the top. Show where the second port goes. Describe what you would look for if clouds hid the star. Explain why the chart alone cannot tell you whether the vessel has reached its destination.',
      example:
        'I rotate the sheet a quarter turn anticlockwise, so the second port moves to the left of the starting port. It remains west. If clouds hide the star, I would check the remembered direction of a long swell and look for a change in the motion of the hull. A chart gives the direction between the two places. It leaves the distance already travelled and the effect of wind and current to be established by other observations. I would want a recognisable feature of the coast before announcing arrival.',
    },
  },
  'field-algebra': {
    title: 'When a problem has two answers',
    sections: [
      {
        title: 'A different arrangement of the terms',
        paragraphs: [
          'Al-Khwarizmi’s examples give a reader a way to recognise the kind of problem at hand. A square and ten roots equal to thirty-nine belongs to one type. A square and twenty-one units equal to ten roots belongs to another. Moving the number to the other side changes which procedure the reader must follow.',
          'Take the second problem. In modern notation it is x² + 21 = 10x. Imagine a rectangle with one side ten units long and the other of unknown length. A square cut from the rectangle has side x. What remains is a second rectangle with area twenty-one. Its sides are x and ten minus x.',
          'The remaining rectangle can have sides three and seven. Turn it around and the roles reverse. Either choice gives a positive length for the original square. Three squared plus twenty-one gives thirty, and seven squared plus twenty-one gives seventy. Both fit ten times the proposed side.',
        ],
        sources: [
          ['algebra', 1],
          ['algebra', 2],
        ],
      },
      {
        title: 'What happens at the boundary?',
        paragraphs: [
          'A second way to see the difference is to halve the ten. Five squared gives twenty-five. Subtract the given area of twenty-one and the difference is four. Its square root is two. A length two units below five or two units above five gives the required answer.',
          'Now change the area. If it were twenty-five, both lengths would be five. A larger area would require more space than the rectangle can provide. The two sides of the remaining rectangle must add to ten. The product is largest when they are equal.',
          'This change in the number of possible answers is a powerful reason to explain the condition behind a rule. A reader who memorises only the steps for the first example may expect a single answer for every new problem. A reader who can draw the two rectangles has a way to see why some questions yield two answers, one or none.',
          'Take a ruler and draw two strips ten units long. Divide one into lengths of three and seven. Divide the other into two fives. With the first pair you can cover twenty-one small squares. With the second you can cover twenty-five. Moving a single unit from the longer side to the shorter one adds three squares to the area. The next move adds only one. That small experiment helps explain why a reader should check the area before choosing an answer.',
        ],
        sources: [
          ['algebra', 1],
          ['algebra', 2],
        ],
      },
    ],
    exercise: {
      title: 'Three requests for a length',
      rows: [
        ['First', 'A square plus 16 units equals 10 roots.'],
        ['Second', 'A square plus 25 units equals 10 roots.'],
        ['Third', 'A square plus 26 units equals 10 roots.'],
      ],
      choices: [
        ['Two, one and none.', 'The areas are below, at and above the maximum of twenty-five.'],
        [
          'One, one and one.',
          'A fixed sum of two sides allows different pairs. Some areas are impossible.',
        ],
        [
          'Two, two and two.',
          'The two solutions coincide at five. The third problem has no real length that works.',
        ],
      ],
      question: 'How many distinct positive lengths solve each problem in order?',
      answer: 0,
      task: 'Draw the rectangle for the first request. Give the two possible lengths and check them in the original wording. Write a short instruction for a reader who reaches an area greater than twenty-five. Explain how the drawing helps locate the error in a proposed answer.',
      example:
        'The remaining rectangle has sides two and eight. A square of side two gives four plus sixteen, which is twenty. A square of side eight gives sixty-four plus sixteen, which is eighty. Both satisfy the wording of the request. For an area above twenty-five I would stop and check the problem. The two sides of the remaining rectangle must still add to ten. If I draw them equal, each is five and the area is twenty-five. Moving one side away from five makes the other change in the opposite direction and reduces the product.',
    },
  },
  'connect-algebra': {
    title: 'A procedure that has to stop',
    sections: [
      {
        title: 'Choose the rule before calculating',
        paragraphs: [
          'A reader in Baghdad could encounter an account with quantities on both sides. In an example from al-Khwarizmi, a square, three roots and fifty units equal ten roots and twenty-nine units. The procedure begins by balancing like quantities. Remove twenty-nine units from each side. Then remove three roots from each side. The result is a square and twenty-one units equal to seven roots.',
          'The point of the operation is to change the form of the problem while preserving its meaning. A reader can now recognise the type and choose a method. Our earlier investigation gives a way to check whether a positive solution exists. Half of seven is three and a half. Its square is twelve and a quarter. The remaining area of twenty-one exceeds that bound.',
          'A reader can learn something from reducing an equation even when the result has no suitable length. The reduction and the test for a solution are separate operations. A set of instructions that carries out the first and overlooks the second can send the reader into a calculation that has no answer.',
        ],
        sources: [
          ['algebra', 1],
          ['algebra', 2],
        ],
      },
      {
        title: 'Repeat the work on ENIAC',
        paragraphs: [
          'A team of women programming ENIAC in the 1940s faced a challenge of organisation. A calculation involving many stages could use more equipment than was available if each stage needed a separate arrangement. Jean Jennings Bartik recalled that Kay Antonelli recognised how to use the master programmer to repeat operations.',
          'The insight changed the way the team could organise the work. A set of operations could act on one value, then on a new value, and continue until a specified condition was met. A person checking the procedure needed to know which quantities changed on each pass and which should remain fixed.',
          'Consider the difference between doing an operation three times and doing it until a result passes a threshold. The first requires a count. The second requires a test on the result. If a value never reaches the threshold, an instruction to continue can become a problem in its own right.',
        ],
        sources: [
          ['programming', 1],
          ['programming', 2],
        ],
      },
    ],
    exercise: {
      title: 'Trace the stopping condition',
      rows: [
        ['Initial value', 'A teaching procedure starts with 2.'],
        ['Update', 'Double the current value and add 1.'],
        ['Stop', 'After each update, stop when the result first reaches or exceeds 12.'],
      ],
      choices: [
        [
          '2, 5, 11, 23, 47.',
          'The value 23 already passes the threshold. The final update is unnecessary.',
        ],
        ['2, 5, 11, 23.', 'The first two updates give five and eleven. The third passes the threshold.'],
        [
          '2, 5, 11, 12.',
          'The stopping rule keeps the calculated value even when it exceeds the threshold.',
        ],
      ],
      question: 'Which trace follows the procedure?',
      answer: 1,
      task: 'Write the procedure as four numbered instructions. Run it again with a threshold of 11, then change the update to “subtract one”. Describe the failure that follows. Relate your stopping test to the decision to proceed with the reduced algebra problem.',
      example:
        'I would set the value to two, double it and add one, check whether it has reached the threshold, then stop or repeat the update. With a threshold of eleven the trace ends at 2, 5, 11. Subtracting one from two takes the value further away on every pass. A limit on the number of attempts could flag the problem. In the algebra example I would check the area bound before trying to extract a length. In both procedures a small test tells the reader when to stop and explains why.',
    },
  },
  'field-zimbabwe': {
    title: 'The view from the valley',
    sections: [
      {
        title: 'More than one building campaign',
        paragraphs: [
          'To understand Great Zimbabwe, take a plan with the hill on one side and the valley on the other. Mark the rocky height first. The buildings there make use of the shape of the ground. A cave remains a place of sacred importance for Shona communities. A wall at one point could join two natural outcrops. A person who measures only the built length would miss part of the enclosure.',
          'Now mark the Great Enclosure. Smarthistory describes similarities with the earlier Hill Complex, including towers and standing stones. It places the Hill Complex around 1250 and the completion of the Great Enclosure around 1450. The dates are approximate. They give us a reason to ask how building knowledge passed between generations.',
          'A mason who worked on a wall in the valley could have seen the earlier work on the hill. Repeating a form might have helped a visitor recognise the importance of the new space. A later building can borrow the shape of an earlier one and serve a different purpose.',
        ],
        sources: [
          ['zimbabwe', 1],
          ['zimbabwe', 2],
        ],
      },
      {
        title: 'Where the foreign objects turn up',
        paragraphs: [
          'In the Valley Ruins, researchers have identified fragments of Chinese porcelain, beads from Southeast Asia and copper ingots associated with African trading centres. A single imported piece might have been a treasured possession passed down in a family. A group of objects from several regions raises a question about the frequency of exchange.',
          'A copper ingot and a finished bead represent different stages of making. A craftworker could shape metal into new objects after it reached the settlement. A bead might arrive ready to wear. To investigate production, a researcher might search for discarded fragments, tools or working surfaces alongside the objects that people valued.',
          'The three areas give us a way to test a familiar impression. If the most imposing walls stood beside the busiest market, we might expect many traces of buying and selling nearby. A different distribution could suggest that the public display of wealth and the work of exchange occupied different spaces. The answer depends on the dates and contexts of the finds.',
        ],
        sources: [
          ['zimbabwe', 2],
          ['zimbabwe', 3],
        ],
      },
    ],
    exercise: {
      title: 'A plan with three layers of evidence',
      rows: [
        [
          'Hill',
          'The site account places the Hill Complex around 1250 and describes a cave of continuing sacred importance.',
        ],
        [
          'Enclosure',
          'The account dates completion of the Great Enclosure to about 1450 and notes shared architectural features.',
        ],
        ['Valley', 'Researchers report imported goods and metal from regional trading centres.'],
      ],
      choices: [
        [
          'Did an imported bead prove that overseas builders made the walls?',
          'An object can travel independently of the people who designed a building.',
        ],
        [
          'How did the location of building and exchange change over time?',
          'The different places and approximate dates give a starting point for comparing activity across the settlement.',
        ],
        [
          'Did all the buildings open on the same day?',
          'The chronology supplies no such precision and suggests several phases of work.',
        ],
      ],
      question: 'Which question would best use all three observations?',
      answer: 1,
      task: 'Sketch the three areas and annotate the time gap between the two approximate dates. Write two explanations for the repeated architectural forms. Identify one find that would help you decide whether people worked copper in the valley.',
      example:
        'I put the Hill Complex above the valley and mark the Great Enclosure separately. The two dates are about two centuries apart. The builders could have inherited a method through local apprenticeship or chosen to imitate a form that made an earlier place recognisable. I would look for a sequence of repairs and intermediate buildings to test the first account. Copper offcuts beside a working surface with tools and traces of metal would support production in the valley. A finished ornament alone could have arrived through trade.',
    },
  },
  'connect-zimbabwe': {
    title: 'A monument and the settlement around it',
    sections: [
      {
        title: 'A plan of the builders’ world',
        paragraphs: [
          'The stone walls of Great Zimbabwe give a sense of the work involved in building. They also draw the eye away from the people who prepared food, raised cattle and made objects for exchange. A map that includes the valley can show how much of the settlement lies outside the familiar view of the Great Enclosure.',
          'Consider a crew bringing blocks to a wall. The work requires people to choose suitable pieces, carry them to the building site and fit them to earlier courses. A household nearby might supply food or tools without ever appearing in a description of the finished wall. The question of who built it includes people whose labour left a different kind of trace.',
          'A study of local pottery and the spaces where people worked can connect the structure with the history of communities on the plateau. That evidence matters especially when a writer attributes the buildings to distant visitors on the strength of traded goods.',
        ],
        sources: [
          ['zimbabwe', 2],
          ['zimbabwe', 1],
        ],
      },
      {
        title: 'The town behind a pyramid',
        paragraphs: [
          'At Giza, a group of excavators began with a similar practical question. Where did the people who built the monuments work and live? South of the Sphinx they found a settlement with industrial yards, storehouses, kitchens and residences. The ancient town gives a way to study the range of labour involved in a royal project.',
          'A journal in the name of Merer adds a record of moving stone from Tura. The town supplies evidence for a much wider range of work. The two records have to be compared carefully because the town served more than one royal building campaign. A workshop with a known place on the map could belong to a different reign from the diary.',
          'An important contrast lies in the way the evidence survived. A document could travel away from a building site and remain readable. A stone wall could remain in place while the people who used it left. In each case the historian must reconstruct the connections that gave the surviving object its meaning.',
        ],
        sources: [
          ['giza', 2],
          ['giza', 1],
        ],
      },
    ],
    exercise: {
      title: 'What belongs to the same project?',
      rows: [
        [
          'Valley find',
          'A practice survey places a bead in a deposit formed after a nearby wall was built.',
        ],
        ['Giza workshop', 'A study associates a workshop with a later royal building campaign.'],
        ['Journal', 'Merer’s entries record an earlier journey with limestone from Tura.'],
      ],
      choices: [
        [
          'The bead identifies the builders of the wall.',
          'The deposit is later and the bead could have reached the site through exchange.',
        ],
        [
          'The workshop made equipment for Merer’s crew.',
          'The later date makes that connection doubtful. A separate record would be needed.',
        ],
        [
          'The objects can illuminate the wider settlements even when they belong to different phases.',
          'The records help reconstruct exchange, work and transport while leaving particular links open.',
        ],
      ],
      question: 'Which claim fits the chronology?',
      answer: 2,
      task: 'Prepare a two-panel exhibition. Give each panel a place, a period and a job that the monument alone would hide. Explain how you would check whether a workshop served a particular building campaign. Identify one claim that a visitor might mistakenly carry from one panel to the other.',
      example:
        'My first panel shows Great Zimbabwe on the southern African plateau in the medieval period. It places local stonework beside evidence of traded materials in the valley. My second panel shows Giza in Egypt’s Old Kingdom. A dated journal records transport, while workshops and stores reveal other tasks. I would compare dated floors and discarded tools with records naming the particular project. A visitor might assume that both settlements organised work in the same way. Evidence for a royal supply system at Giza cannot establish who organised the labour at Great Zimbabwe.',
    },
  },
  'field-plague': {
    title: 'A city short of people to care',
    sections: [
      {
        title: 'Work that households could no longer do',
        paragraphs: [
          'In the introduction to the Decameron, Giovanni Boccaccio describes a problem facing a sick person in Florence in 1348. A neighbourhood that had supplied visitors, relatives and practical help could suddenly offer very little. The writer describes people avoiding even members of their own families.',
          'Where a household could hire someone, the problem took another form. Boccaccio reports that servants were scarce even at high wages. Some people who took on the work had little previous experience. The tasks included staying beside the sick and bringing what they asked for. A person who accepted that employment could be exposed to great danger.',
          'A labour shortage can change who performs a particular job. Boccaccio describes women receiving personal care from men in circumstances that he presents as unusual. His surprise gives us evidence about expectations of behaviour. A historian could use it to ask how those expectations changed when households had few choices about who could help.',
        ],
        sources: [['plague', 1]],
      },
      {
        title: 'Read the writer’s judgement separately',
        paragraphs: [
          'Boccaccio gives some hired carers a harsh description. Try reading the passage from the position of a person asked to spend a night in a stranger’s house. A high wage might compensate for risk. A worker might also have family members who depended on that income. The writer’s judgement of character and the reasons people accepted a job are different pieces of a history.',
          'A record of payments could test the claim that wages rose. We would need to know whether each payment covered a night, a week or a period of illness. A comparison with ordinary wages would require records of comparable work before the crisis.',
          'The wider history of the epidemic includes communities far beyond Florence. Local institutions differed in how they organised care and who could afford it. An account of a wealthy household’s difficulty in finding a servant could leave out the experience of many people who lacked the means to hire anyone. The detail that makes a scene vivid can also reveal whose concerns the writer chose to follow.',
        ],
        sources: [
          ['plague', 1],
          ['plague', 2],
        ],
      },
    ],
    exercise: {
      title: 'Two payments for care',
      rows: [
        ['Before', 'In a fictional household account, a carer receives 12 coins for six nights.'],
        ['During', 'A later entry pays another carer 18 coins for three nights.'],
        ['Narrative', 'A writer describes paid help as expensive and difficult to find.'],
      ],
      choices: [
        [
          'The recorded nightly rate rose from two to six coins.',
          'The two payments cover different numbers of nights. Dividing by nights gives a threefold rise in this example.',
        ],
        [
          'The later worker earned only fifty percent more per night.',
          'Fifty percent describes the change in the total payment.',
        ],
        [
          'Every household in the city could obtain help at the later rate.',
          'The account shows one successful hiring. It cannot establish availability elsewhere.',
        ],
      ],
      question: 'Which comparison is justified by the entries?',
      answer: 0,
      task: 'Write a paragraph that uses the payment record and the narrative together. Distinguish evidence about price from evidence about access. Give a reason why a list of successful hires might hide the greatest need.',
      example:
        'The first household paid two coins a night and the second entry records six. That rise is consistent with the writer’s account of expensive help. We would need more examples and comparable duties to measure a general change in wages. A family unable to offer six coins might never appear in a list of payments. I would look for letters describing unsuccessful attempts to find help or requests for support from neighbours. Those records could bring people into the history whose need was greatest precisely because they could find nobody to pay.',
    },
  },
  'connect-plague': {
    title: 'Who disappears from the register?',
    sections: [
      {
        title: 'When the household changes',
        paragraphs: [
          'Boccaccio describes homes in Florence whose owners had left and houses that strangers entered. He also pictures families divided by illness and people who set aside ordinary duties. A clerk who returned to the same street could find a door open and the people recorded there gone.',
          'Imagine two families sharing rooms after a death. A record organised by dwelling might show a stable number of buildings. A list of households might show a decline. A list of names could reveal that some people had moved from one address to another. Each record would give a different starting point for a history of loss.',
          'A writer who wants to estimate deaths has to establish what happened to people whose names disappeared. A burial record can give evidence of a particular death. It may be difficult to match that entry with a household. Similar names, missing addresses and changes in the way people recorded burials can all affect the result.',
        ],
        sources: [['plague', 1]],
      },
      {
        title: 'A clerk must decide who belongs',
        paragraphs: [
          'The United States census instructions of 1890 give a precise example of the work involved in making a list. An enumerator had to decide whether a particular institution belonged in the district count. Some institutions had a specially appointed enumerator. A district worker who knew that someone else had responsibility for the residents was to leave them to that person.',
          'The instructions gave workers a reason to check directly with the person in charge. If both enumerators counted the residents, a district total could rise without a single new arrival. If each assumed that the other had done the work, people could vanish from the record.',
          'The use of punched cards made large totals easier to calculate. It gave the office a powerful way to repeat a counting rule across many records. It also made it important to know which lists had been combined before tabulation. A clerk who found the same name twice needed a reason to decide whether it belonged to two people or one.',
        ],
        sources: [
          ['census', 2],
          ['census', 1],
        ],
      },
    ],
    exercise: {
      title: 'A district with two enumerators',
      rows: [
        [
          'District list',
          'In this practice archive a clerk records 80 people in houses and 20 in an institution.',
        ],
        ['Special list', 'Another clerk records the same 20 residents of the institution.'],
        [
          'Later count',
          'The next survey lists the 80 house residents and the same 20 institution residents once each.',
        ],
      ],
      choices: [
        [
          'Twenty residents died.',
          'Every resident in the first records still appears in the later survey.',
        ],
        [
          'The apparent decline comes from removing a duplicate count.',
          'The first sum was 120 and the second was 100. Both describe one hundred distinct people.',
        ],
        [
          'The institution gained twenty new residents.',
          'The two first lists refer to the same people.',
        ],
      ],
      question: 'What changed between the two totals if the first clerk added both lists?',
      answer: 1,
      task: 'Make a corrected report for both surveys. Now suppose the names in the institution are missing from the first list. Identify a record that could establish whether the two lists overlap. Explain what an apparent decline in a Florentine household register would require you to check.',
      example:
        'I would report one hundred people in each survey and document the twenty duplicate entries in the first. If the names were missing, I would compare the address, the dates and the instructions assigning the institution to an enumerator. I would also check whether the same number of residents appears in an independent list. In Florence I would ask what counted as a household, whether people had moved and which streets the clerk could still reach. A missing entry becomes evidence of a death only when other records support that interpretation.',
    },
  },
  'build-networks': {
    title: 'The lamp in the margin',
    sections: [
      {
        title: 'Follow a drawing made of words',
        paragraphs: [
          'At the edge of a commercial letter, Yosef ben Avraham gives instructions for a lamp. The main body of the letter discusses earlier transactions. In the margin the writer turns to the appearance of a new object. A reader who copied only the central lines could preserve the business of the day and lose the design.',
          'Start by drawing what the words require. A column has eight sides. The base has feet. A copper head has places for two wicks. The head should move along the column. Draw the parts separately, then show them assembled. Which dimensions can you put on the drawing with confidence?',
          'A person reading the same instructions could imagine a different lamp. The number of faces gives the column a shape without fixing its size. Two moving parts need a way to fit together and stay in position. A craftworker receiving the letter might have to choose a mechanism, ask a question or rely on an example known to both merchants.',
        ],
        sources: [['monsoon', 2]],
      },
      {
        title: 'Separate the routes of words and goods',
        paragraphs: [
          'Your project starts with five places or people. Mark the writer at Aden and the recipient on the Malabar coast. Choose a possible workshop and a carrier. Give the intended destination its own place even if it is also Aden. A message can go out and a finished object can return to the same person. Those are different journeys.',
          'The letter gives a direction for the request. It also reports the arrival of other copper vessels. Keep that earlier delivery on a separate line. It supplies evidence that this partnership could move goods. The new lamp’s fate remains open.',
          'Now test the network. Cover the line between the carrier and the intended destination. What could a historian still say? The words could have reached a maker. A drawing could have been made. The link you have covered is the one that would establish movement of the finished object. It needs evidence of its own.',
        ],
        sources: [
          ['monsoon', 1],
          ['monsoon', 2],
        ],
      },
    ],
    exercise: {
      title: 'A ledger for the journey',
      rows: [
        ['Request', 'The surviving letter names the correspondent and describes a lamp in the margin.'],
        ['Earlier delivery', 'Other copper vessels arrived at Aden.'],
        ['Proposed journey', 'A student draws a return line from a workshop to Aden.'],
      ],
      choices: [
        [
          'Confirmed by the delivery of other vessels.',
          'Those objects belong to a different transaction.',
        ],
        [
          'A proposed route for the lamp, pending evidence of dispatch or receipt.',
          'The source preserves a request. The return journey remains a hypothesis.',
        ],
        [
          'Impossible because the letter mentions lost ships.',
          'The losses show risk. Other shipments arrived.',
        ],
      ],
      question: 'How should the student label the return line?',
      answer: 1,
      task: 'Draw your network with a key for documents, goods and possible connections. Select one edge to remove. Write two short captions that explain how removing it changes the history of the design and the history of the object.',
      example:
        'I mark a letter from Yosef to Ibn Yiju and a possible instruction from the recipient to a workshop. I use a separate line for the earlier copper vessels. The lamp’s journey through a carrier to Aden is dashed. Removing the last edge leaves a design that a customer could communicate in words. A maker could even have tried a fitting. The object’s history stops at the last place supported by evidence. I would seek a receipt naming the lamp or a letter about a problem discovered when it arrived.',
    },
  },
  'revise-networks': {
    title: 'What the maker had to decide',
    sections: [
      {
        title: 'Try to assemble the lamp',
        paragraphs: [
          'The reader of your itinerary asks how the lamp head stays in place. Look at your drawing. A sliding head could travel up and down the column. If it were free to slide at all times, the weight of the lamp might pull it down. The customer wants movement and a useful working position. The workshop must find a way to provide both.',
          'Try two possible solutions on paper. One uses a pin that fits into a series of holes. The other uses a collar that holds the head by friction. The first would give a choice of fixed heights. The second might allow finer adjustment. Both add details that the surviving request leaves to the maker.',
          'This little design problem changes the itinerary. The customer sent constraints across the sea. The workshop could have contributed an idea that travelled back with a finished object. A historian who calls the job a straightforward copy misses the decisions that would make the lamp usable.',
        ],
        sources: [['monsoon', 2]],
      },
      {
        title: 'Two accounts of the same journey',
        paragraphs: [
          'A merchant tells the story from Aden. The material and the requested features matter. A craftworker tells it from the coast of India. The fit between parts, the tools available and the chance to ask a follow-up question matter. The time between sailings could make a quick reply difficult.',
          'Think back to the history of translation in Baghdad. A reader of an Arabic text might encounter a term chosen by a translator working with a group of scholars. A modern catalogue can hide that choice by naming only the Greek author. Your diagram of the lamp can make a similar mistake by naming only the customer.',
          'Revise the itinerary so that a reader can see the steps where someone might have changed the design. For each step state whether you have an account of the action, a report about a related transaction or a proposal of your own. The most useful feedback may come from someone who tries to build the object from your sketch.',
        ],
        sources: [
          ['monsoon', 1],
          ['baghdad', 2],
        ],
      },
    ],
    exercise: {
      title: 'A second reader challenges the design',
      rows: [
        [
          'Letter',
          'The customer specifies movement, a column with eight sides and a head with two wicks.',
        ],
        ['Sketch', 'A student supplies a sliding collar and a screw to secure it.'],
        [
          'Trial',
          'Another reader can assemble the paper model but cannot identify the fastening from the letter.',
        ],
      ],
      choices: [
        [
          'Add the screw to the transcription of the letter.',
          'That would attribute the student’s solution to the writer.',
        ],
        ['Remove the moving head from the drawing.', 'Movement is part of the recorded request.'],
        [
          'Mark the fastening as a proposal and describe another way to hold the head.',
          'This preserves the evidence for movement and identifies the added design decision.',
        ],
      ],
      question: 'Which revision best answers the reader?',
      answer: 2,
      task: 'Prepare a revised caption from the customer’s viewpoint and a second from the workshop’s. Show where a design choice enters the network. Specify the discovery that would most change your account of what actually reached Aden.',
      example:
        'The customer’s caption reads “A letter from Aden asks for a lamp with a head that moves on an eight-sided column.” The workshop caption reads “To hold the head in place, a maker could use a collar or a pin. The surviving request leaves the fastening open.” I would place the design decision at the proposed workshop and use a dashed line for the return voyage. A reply from Aden describing a lamp that arrived with a broken fastening would provide evidence of both receipt and a feature of the finished object.',
    },
  },
}
