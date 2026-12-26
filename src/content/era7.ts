import type { Study } from './types.ts'

export const studies: Study[] = [
  {
    id: 'telegraph',
    title: 'The meaning of a pause',
    date: '1844 – 1900',
    year: 1844,
    place: 'Washington, DC',
    coords: [-77.04, 38.89],
    topic: 'Signals',
    lead: 'Tap a series of short beats. Without pauses, how many letters did you just send?',
    story: [
      'On 24 May 1844 Samuel Morse sent a celebrated message from Washington to Baltimore. Alfred Vail sent it back. The Library of Congress describes four tapes, an outgoing and an incoming record for each direction. Annie Ellsworth had chosen the text. She also traced letters in ink over Morse’s pencil. On a single physical strip, the machine’s marks and a person’s annotations tell different stories.',
      'A short gap groups signals inside one letter. A longer gap separates letters. Operators learned to recognise the rhythm by practice. American Morse and the later international code differ. Our lab uses the international timing convention. Decoding an 1844 tape requires evidence of the code used on that line.',
      'Follow the first strip from the Supreme Court chamber in the US Capitol. Morse used a wire to reach Alfred Vail at the Mount Clare railway depot in Baltimore. Vail received the message and sent it back. The demonstration brought together two kinds of infrastructure. A railway could carry a person with a letter. A wire could carry a message to the station while that person was still in Washington.',
      'Imagine the committee asking whether the words that arrived were the words Morse intended. The tape that came back gives the sender a chance to compare them. A difference could arise on either journey or when the message was copied at Baltimore. To locate it, lay the four tapes out in order and compare neighbouring stages. The second transmission helps with verification even though it takes additional time.',
      'The words themselves came from the biblical book of Numbers. Annie Ellsworth chose them. Morse marked the letters in pencil under the code on the outgoing strip, then gave the strip to Ellsworth. Her ink followed his pencil. In 1922 her daughter gave it to the Library of Congress. The story of how a message reached Baltimore differs from the story of how this piece of paper reached a public collection.',
      'Open the international recommendation and find the section on spacing. It gives a way to scale a whole message. If a dot takes a tenth of a second, a dash takes three tenths and the pause between words takes seven tenths. Double the speed and all those durations halve. The relative lengths still tell a trained listener where one letter ends and the next begins.',
      'A receiver hearing a long stretch of silence has to decide whether the sender has finished, paused between words or lost the connection. The spacing rule helps when the signal is regular. A missing beat or a nervous pause can introduce uncertainty. A reply allows the sender to check what the other operator understood. In a historical record we would look for a procedure that both operators knew.',
    ],
    headings: { '3': 'A message goes there and back', '6': 'What does the receiver have to notice?' },
    workshop: {
      title: 'Recover an ambiguous message',
      setup:
        'In the international code, A is dot dash, E is dot and T is dash. A recorder saves the marks dot, dash, dot, dash but loses the pauses. In one possible transmission the sender meant two As. In another the sender meant four single-mark letters.',
      task: 'Calculate the duration of both messages in dot units, including the gaps inside the message. Sketch a third reading with a word break between the two As.',
      hint: 'The marks themselves take eight units in every version. Add the three gaps separately.',
      solution:
        'For AA the gaps are one, three and one, giving 13 units in total. For ETET all three gaps separate letters, giving 17. For A followed by a word break and A, the gaps are one, seven and one, giving 17 again. The same total duration can describe two different messages. A recording that preserves the position of each pause would let us tell those two apart.',
    },
    returnVisit: {
      title: 'Two different kinds of order',
      notes: [
        {
          source: 2,
          text: 'The gap between letters helps a listener identify a symbol. A gap between words helps a listener recognise a phrase. A written transcript can lose that second distinction even while preserving every letter in the right order. The line “NOWHERE” can describe an absence or give an instruction about time and place.',
        },
        {
          source: 3,
          text: 'In the 1981 specification of TCP, a segment identifies the position of its first data byte in a stream. Following bytes occupy consecutive positions. A receiver can use that information to put data in order when segments arrive at different times. At the end the application still needs to know what the bytes mean.',
        },
      ],
      task: 'Send “NOW HERE” in the lab, then copy it without the space. Imagine two segments arriving with “HERE” starting at position 4 and “NOW” at position 1. Reconstruct the character stream. What else must the message carry?',
      example:
        'The sequence numbers put NOW before HERE, giving NOWHERE. They do not supply the missing space. In the signal I would keep the seven-unit gap between words. For the text I could include a space as the fourth byte and start HERE at position 5. I could also agree to send a length before each word. Both solutions require the reader to know the convention. Merely receiving all the characters in order leaves the phrase ambiguous.',
    },
    lens: 'In the international timing convention used in the lab, a dash lasts three dot units. A gap within a letter lasts one, between letters three and between words seven. A pause can mark a boundary even when no signal is present.',
    prompt:
      'Send three dots as one letter and then as three single-dot letters. Count the time units from first onset to final release in each version, excluding a final gap.',
    sample:
      'One S takes three dots plus two single-unit gaps, or five units. Three E letters take three dots plus two three-unit gaps, or nine units. The same number of onsets carries different information.',
    question:
      'In international Morse, what distinguishes S from three consecutive E letters at the same speed?',
    options: [
      'The duration of the intervening gaps',
      'The duration of each individual dot',
      'The number of dots transmitted',
    ],
    answer: 0,
    hints: {
      '1': 'Both messages can use the same dot length at the same speed. Listen to the silences.',
      '2': 'Count the pulses in each message. With equal counts, what lets you recognise separate letters?',
    },
    reason: 'Both use three dots. The receiver needs the relative timing to locate letter boundaries.',
    sources: [
      {
        name: 'Library of Congress · Washington telegraph strip, 24 May 1844, mcc.019',
        url: 'https://www.loc.gov/item/mcc.019/',
        kind: 'Object',
        supports: [1, 3, 4, 5],
        note: 'Locate the description of four tapes and the ink over pencil. Which of the four does this item represent? Who selected the words?',
      },
      {
        name: 'ITU · International Morse code, Recommendation M.1677-1 (2009)',
        url: 'https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en',
        kind: 'Document',
        supports: [2, 6, 7],
        note: 'Open the English PDF and read the spacing rules in §§2.1–2.4. Check the lab’s one, three and seven units against this modern convention.',
      },
      {
        name: 'Library of Congress · Telecommunications history',
        url: 'https://guides.loc.gov/telecommunications-industry/history',
        kind: 'Overview',
        note: 'Compare the 1844 demonstration with the later expansion of telegraph service. A working line and a widely available network have different dates.',
      },
    ],
  },
  {
    id: 'total-war',
    title: 'A war reaches the factory floor',
    date: '1914 – 1918',
    year: 1916,
    place: 'Britain',
    coords: [-1.5, 52.4],
    topic: 'War & society',
    lead: 'A shell fired at the front depended on shifts worked hundreds of kilometres away. What happened when governments tried to coordinate an entire economy around war?',
    story: [
      'During the First World War, belligerent states mobilised labour, transport, finance and food. Women expanded their presence in munitions production and other occupations. Many already worked for wages before the war. Colonial troops and labourers sustained European empires across several theatres.',
      'In July 1915 a procession in London called for women to be allowed to take on war work. Other organisers campaigned for peace. Imagine using a photograph of that procession to count women working in factories. The image would show a public demand, while the employment question requires records from workplaces.',
      'After the armistice many women lost wartime jobs. The 1918 Representation of the People Act had given some women the parliamentary vote in Britain. They had to be at least 30 and meet further conditions, including rules tied to property. A simple story of a reward for service misses both women who worked but could not vote and the long campaign that preceded the war.',
      'In 1915 British commanders blamed a setback in part on a shortage of artillery shells. The government replied that the army had placed too few orders. Think of the steps between a request at the front and a shell arriving there. A factory had to obtain materials, train workers and send the finished goods to the army. An increase in production could still leave a particular gun crew waiting for supplies.',
      'Many skilled workers had left for military service. Replacing them took time. In British munitions plants some women handled the explosive TNT. Exposure could leave yellow stains on their skin and clothing, leading to the nickname “canaries.” A production report might count shells per shift. A worker asking about the cost of the shift might want to know who handled the explosive and what happened to their health.',
      'Before the war Britain imported a large share of its food. The army needed horses, and farms lost workers to military service. The government helped some farmers obtain tractors. Women in the Women’s Land Army went to work in rural districts. A tractor could replace some of the work of a horse. Someone still had to learn to use and maintain it, and a farm needed a way to get its produce to buyers.',
      'In Germany, military needs took priority in the food supply. Older people in towns and others without access to food from the countryside faced particular difficulty. A national total could include food already set aside for soldiers. To estimate what a household might eat, we would need to know where the food went, what the family could afford and who could reach the shops.',
      'Before 1914 British women organised marches, withheld taxes and pursued other forms of protest for the vote. Wartime service added a new argument to a long campaign. The war also raised a problem for men already eligible to vote. A residence rule could leave a soldier serving abroad off the register. The 1918 Act provided for absent voting and removed property requirements for men. Equal voting terms for women came in 1928.',
    ],
    headings: {
      '4': 'A shortage becomes a political argument',
      '6': 'Who kept people fed?',
      '8': 'The franchise before and after the war',
    },
    workshop: {
      title: 'Who can vote in this election?',
      setup:
        'Consider three people in Britain in 1918. A munitions worker is 28 and rents a house worth £8 a year. A nurse is 31 and rents a house worth £6 a year. A soldier is 19 and serving overseas. Assume all other registration conditions are met.',
      task: 'Use the House of Commons account to decide who could qualify for a parliamentary vote. Would changing the worker’s occupation change the result?',
      hint: 'Check the age threshold first. Then check the property test or the special provision for service voters.',
      solution:
        'The 28-year-old woman is below the threshold of 30. The 31-year-old woman meets the age test and the £5 annual property threshold. The soldier meets the service voting age of 19 and could use an absent ballot. A change of occupation alone would leave the first woman in the same position. The law gives us eligibility under the assumptions. A register or ballot record would answer different questions about participation.',
    },
    returnVisit: {
      title: 'Did the working day improve?',
      notes: [
        {
          source: 1,
          text: 'The munitions crisis made the number of shells a matter of public debate. A factory could raise that number by training more workers, by changing its machinery or by lengthening shifts. A worker concerned about exposure to chemicals might judge those three changes quite differently.',
        },
        {
          source: 2,
          text: 'In 1836 an inspector listened to boys describe a long period of work in a textile mill. The reported start and finish times let a historian measure the span. An estimate of actual labour requires the duration of breaks. A claim about family income would require still other evidence.',
        },
      ],
      task: 'An invented factory report shows 300 items in 60 hours of labour and, a month later, 420 in 84. The same ten people worked both shifts. Test the owner’s claim of improvement. Choose two measures you could investigate in both periods.',
      example:
        'Output rose by 40%, and the hours rose by the same proportion. The average worker went from six hours to 8.4 hours while production stayed at five items per hour. I would compare the span of the working day and the length of breaks for individual workers. Those measures need fewer conversions than wages across a century. I would still check what each record counted as a break and whether the work carried different risks.',
    },
    lens: 'A production target can shift costs onto workers and households. Count output together with hours, accidents and unpaid care. Ask which measures officials collected and which would require workers’ testimony.',
    prompt:
      'Compare a recruitment poster with a wage ledger. Identify one question each could answer and one question requiring a third source.',
    sample:
      'The poster shows the kind of worker officials hoped to recruit. A ledger can reveal pay differences among recorded roles. Letters or testimony would help explain how families managed longer shifts.',
    question: 'Why compare employment before, during and after the First World War?',
    options: [
      'To calculate the difference between workers’ wages',
      'To identify each worker’s reasons for taking a job',
      'To distinguish temporary substitution from persistent change',
    ],
    answer: 2,
    hints: {
      '0': 'Headcounts tell us how many people held a job. A pay comparison would need a different field.',
      '1': 'A series can show when participation changed. What evidence would tell you why a particular person joined?',
    },
    reason:
      'The middle observation captures a crisis. The earlier and later observations reveal how unusual and durable the change was.',
    sources: [
      {
        name: 'OpenStax · World History 2, §11.4 · War on the Homefront',
        url: 'https://openstax.org/books/world-history-volume-2/pages/11-4-war-on-the-homefront',
        kind: 'Overview',
        supports: [1, 4, 5, 6, 7],
        note: 'Find two types of wartime work. Does the account say whether the same workers had been employed before mobilisation?',
      },
      {
        name: 'Imperial War Museums · Women, War and Peace timeline (PDF)',
        url: 'https://www.iwm.org.uk/sites/default/files/fies/2021-07/timeline_women_war_peace.pdf',
        kind: 'Overview',
        supports: [2, 3, 8],
        note: 'Find the War Service Procession and the entry about the vote. Compare what the campaigners demanded with the limits of the later law.',
      },
      {
        name: 'House of Commons Library · Votes for some women and all men',
        url: 'https://commonslibrary.parliament.uk/research-briefings/cbp-11777/',
        kind: 'Overview',
        supports: [3, 8],
        note: 'Find the age and property rules introduced in 1918. Test the same case twice, once for a 28-year-old woman and once for a woman aged 31. What else must you know?',
      },
    ],
  },
  {
    id: 'broadcast',
    title: 'One voice, many receivers',
    date: '1920s – 1930s',
    year: 1922,
    place: 'London',
    coords: [-0.14, 51.52],
    topic: 'Mass media',
    lead: 'A family hears a concert in a sitting room while distant neighbours hear the same performance. Who decides what comes after it?',
    story: [
      'On 14 November 1922 the British Broadcasting Company began regular broadcasts from London’s 2LO transmitter. A group of radio manufacturers had founded the company. Interesting programmes gave customers a reason to buy receivers. In 1927 a Royal Charter made the BBC a public corporation. Technical reach and the rules governing a broadcaster could change independently.',
      'The National Science and Media Museum reports 19,594 radio licences in Britain at the end of 1922 and 5,262,850 ten years later. What increased? A licence count cannot tell us who listened to a particular programme. Families and neighbours could gather around a shared set. Reception varied. A receiver might sit unused.',
      'Letters to a station reveal what some listeners chose to tell it. Comparing the letters with schedules and household surveys could help identify whose responses are missing.',
      'In 1922 six manufacturers came together to form the British Broadcasting Company. Selling a radio receiver posed a problem. Someone had to provide programmes worth hearing. Regular broadcasts from Marconi House offered a reason to buy a set. Each new household with a set then gave the broadcaster a possible new audience. A manufacturer could benefit from a programme even if a rival had sold the receiver.',
      'At Broadcasting House around 1932, a photograph shows a condenser microphone on a desk in Studio 7A. Put yourself in the room. A speaker’s words, a chair scraping the floor and a sheet of paper turning might all reach the microphone. The listener hears the result through a different piece of equipment in another room. An engineer could change that experience by moving the microphone or adjusting the signal.',
      'The museum’s collection also includes amplifiers and other production equipment. Individual staff members saved many objects before the collection was formally assembled. A microphone that caught someone’s interest might survive while the ordinary equipment beside it disappeared. A historian looking at a display of remarkable instruments needs a second source to learn what a typical studio contained.',
      'The public corporation that emerged in Britain in 1927 had a mission that included education as well as entertainment. In the United States, advertisers and sponsors helped pay for programmes. Manufacturers of soap backed so many daytime dramas that the association became part of the name of the genre. A sponsor choosing a time for a programme had a particular listener in mind.',
      'Radio and records helped music associated with African American musicians in New Orleans reach listeners across the United States. Jazz could reach people who had never visited the city. Critics attacked it in racial terms. Other listeners heard a form of cultural independence. The same broadcast could give people a shared experience and very different reasons to write to a station.',
    ],
    headings: { '4': 'Before the voice reaches a listener', '7': 'Who pays for the programme?' },
    workshop: {
      title: 'Read a licence count carefully',
      setup:
        'The museum gives 19,594 licences at the end of 1922 and 5,262,850 ten years later. A headline reads “Each year 524,326 new people began listening.” A radio historian wants a caption for a graph with only the two observations.',
      task: 'Calculate the change in the count and the average yearly change. Rewrite the headline to state only what the figures support. What would you need to draw a curve?',
      hint: 'Subtract the first count from the last before dividing by the ten-year interval.',
      solution:
        'The increase was 5,243,256 licences, an average of 524,325.6 per year. My caption reads “The recorded British radio licence count grew from about 20,000 to more than five million between 1922 and 1932.” I would seek annual figures before drawing a curve. Even those figures would leave open how many people used each receiver and whether they listened to the same programme.',
    },
    returnVisit: {
      title: 'How many people heard the news?',
      notes: [
        {
          source: 1,
          text: 'A broadcaster could count licences across Britain and still have little idea who heard a particular ten-minute bulletin. A wireless set in a public room might reach a crowd. A household could own a set and have nobody at home. A listener could also arrive after the most important announcement.',
        },
        {
          source: 1,
          text: 'Tim Berners-Lee proposed links that might retrieve current information from a machine at CERN. A visitor could follow the same link twice to see what had changed. Counting requests would record two arrivals even if both came from the same person. A second person might read the screen alongside the first.',
        },
      ],
      task: 'Design a study of a bulletin and a web page. Give one example where the audience doubles with the same number of devices. Choose one way to check each estimate and one rule for counting a repeat visitor.',
      example:
        'I would sample households and public venues at the broadcast time. If each of ten working sets reached two people on Monday and four on Tuesday, the audience would rise from 20 to 40. A listening diary could record who heard the announcement. For the page I would compare request logs with a short reader survey about shared screens and repeated visits. I would count each person once per day and report the uncertainty in both estimates.',
    },
    lens: 'One-to-many distribution can scale rapidly while feedback remains scarce. The design of a return channel affects whose experience reaches the people making decisions.',
    prompt:
      'Two towns each have 100 receivers. In one, two people listen per set. In another, ten share a set. Estimate the audiences and suggest a check.',
    sample:
      'The simple estimates are 200 and 1,000 listeners. Sample households and public listening venues at different times. Check whether the same listeners appear in several counts.',
    question: 'Why might a radio licence count understate the audience?',
    options: [
      'Some licensed receivers might sit unused',
      'A household might license two separate sets',
      'Multiple people could listen to one receiver',
    ],
    answer: 2,
    hints: {
      '0': 'Unused sets would make device counts overstate listening. Which situation puts more listeners than devices in a room?',
      '1': 'Extra sets per household could inflate the count. Think about a family or a crowd listening together.',
    },
    reason:
      'A receiver is a device. Audiences are groups of people whose listening habits need separate evidence.',
    sources: [
      {
        name: 'National Science and Media Museum · BBC collections and early broadcasting',
        url: 'https://blog.scienceandmediamuseum.org.uk/bbc-collection-acquisition-history-of-the-bbc/',
        kind: 'Overview',
        supports: [1, 2, 4, 5, 6, 7],
        note: 'Find the 2LO transmitter, licence totals and Royal Charter. Which records concern a transmitter, which concern institutions and which concern receivers?',
      },
      {
        name: 'OpenStax · World History 2, §12.1 · Recovering from World War I',
        url: 'https://openstax.org/books/world-history-volume-2/pages/12-1-recovering-from-world-war-i',
        kind: 'Overview',
        note: 'Read the discussion of popular culture between the wars. Which other media might compete for the same evening audience?',
        supports: [7, 8],
      },
    ],
  },
  {
    id: 'salt-march',
    title: 'Why march for salt?',
    date: '1930',
    year: 1930,
    place: 'Dandi',
    coords: [72.8, 20.89],
    topic: 'Decolonisation',
    lead: 'A handful of salt was a familiar household necessity. In 1930 it also became a public challenge to British power in India.',
    story: [
      'British colonial rules controlled the production and sale of salt. On 12 March 1930 Mohandas Gandhi and fellow marchers left Sabarmati Ashram. They arrived in Dandi on 5 April. Gandhi broke the salt law the next morning. Treating arrival and civil disobedience as one event would hide a choice about when to act.',
      'A march gave people time to gather and report on events along the route. Other people made salt far from that route. In Bombay, Kamaladevi Chattopadhyay and other women organised their own actions at the seashore. A map following only Gandhi would leave them out.',
      'A photograph can travel even further from its setting. Historian Malavika Karlekar distinguishes a picture of Gandhi at Bhimrad on 9 April from the Dandi event three days earlier. A familiar gesture is a poor substitute for a checked caption.',
      'Salt was a familiar ingredient in everyday meals. Under British rule people had to buy it and pay a tax. Gathering it or selling it independently was forbidden. The power to set the terms of that purchase reached households far inland as well as families who lived beside the sea. On the coast, a resident could see a source of salt that the law placed out of reach.',
      'The Indian National Congress called for full self-rule. Boycotts and refusal to pay certain taxes gave people a way to challenge British authority through ordinary decisions. Gandhi chose to break the salt law in public. A person joining the campaign could explain the issue to a neighbour by pointing to something the neighbour bought and used.',
      'The chronology begins with seventy-eight companions leaving the ashram with Gandhi. On 14 March two more people joined the first group. The marchers rested at Anand on 17 March. Three days later they crossed the Mahi Sagar. On 22 March Gandhi met delegates of the All India Congress Committee at Jambusar. The route offered occasions for different kinds of assembly.',
      'A list of halts can make the march look like the work of the people who walked it. Look beyond that list. At Dandi, Sarojini Naidu greeted Gandhi. Women organised meetings and made plans for action elsewhere. In Bombay, volunteers gathered water at Chowpatty and Juhu. Evaporating it over a stove gave residents a way to participate without walking to Dandi.',
      'British authorities tried to prevent the collection of salt. Police struck participants in Bombay. Chattopadhyay later described what happened to her on the beach. Arrests followed across the country. The people who carried seawater away in pots had made visible a conflict about who could give orders at the shoreline. An official count of arrests would leave much of their organising work out of the story.',
    ],
    headings: { '4': 'A law reaches the kitchen', '6': 'The days between departure and arrival' },
    workshop: {
      title: 'Make a map that records actions',
      setup:
        'A draft map shows a single line from Sabarmati to Dandi. A caption says that the first protest outside that line happened at Bhimrad on 9 April. The editor bases the claim on a photograph of Gandhi gathering salt there.',
      task: 'Use the chronology and Karlekar’s essay to add three kinds of event to the map. Give one date you can establish and another event whose date you would leave open.',
      hint: 'A dated picture establishes an occasion. To call it the first, look for earlier activity beyond the route.',
      solution:
        'I would mark the meeting at Jambusar on 22 March, Gandhi’s action at Dandi on 6 April and the gathering of water at Chowpatty in Bombay. I would leave the exact day of that gathering open until I found a dated account. I would also mark the photograph at Bhimrad on 9 April and identify the people present. The picture helps place one action. A claim about the first protest elsewhere needs evidence across many locations.',
    },
    returnVisit: {
      title: 'A moving protest and a public inscription',
      notes: [
        {
          source: 1,
          text: 'The route of the salt march gave people in several towns the chance to see the marchers and pass news along. A visitor could describe an evening meeting to someone in another village. The next day the marchers would be elsewhere. The person retelling the story might give most attention to the question that mattered locally.',
        },
        {
          source: 1,
          text: 'In Major Rock Edict XIII, Ashoka describes the suffering that followed his conquest of Kalinga. He also reminds forest communities that he has the power to punish. A person reading the inscription aloud could emphasise the ruler’s regret. A listener facing the threat of punishment might take a different message home.',
        },
      ],
      task: 'Draw two paths by which news of each public act could reach someone far away. Give one kind of evidence that would help you distinguish disagreement from a change in wording during transmission.',
      example:
        'For the march I would trace a participant’s letter and a reporter’s story passed from town to town. For the edict I would trace a traveller’s account and an oral reading repeated at a market. I would compare the retelling with the words of the inscription or the account of the meeting. If a listener accurately repeated a claim and then gave reasons for rejecting it, that would be strong evidence of disagreement. A different wording alone might reflect translation or memory.',
    },
    lens: 'A public action can be copied when the materials and the rule being challenged are familiar. The cost and danger of repeating it may still differ sharply between participants.',
    prompt:
      'Draw a communication chain from one village on the route to a distant reader. Mark where a report could change and name a source from outside the leadership.',
    sample:
      'A witness talks to a reporter, an editor selects the story and a reader shares it locally. A village account or a participant’s letter can reveal priorities that the headline omitted.',
    question: 'Why was salt an effective focus for civil disobedience?',
    options: [
      'It concerned a luxury imported for a small elite',
      'The authorities had already lifted restrictions on salt',
      'It connected everyday experience to a visible colonial rule',
    ],
    answer: 2,
    hints: {
      '0': 'Think about who used salt in ordinary meals. What made a dispute over this product widely recognisable?',
      '1': 'Which act made the protest a breach of a rule? The challenge depended on a restriction still in force.',
    },
    reason:
      'An ordinary necessity made an abstract claim to authority easier to recognise and challenge.',
    sources: [
      {
        name: 'Gandhi Heritage Portal · The Dandi March, March–April 1930',
        url: 'https://gandhiheritageportal.org/dandi-march-details',
        kind: 'Overview',
        supports: [1, 6, 7],
        note: 'Compare the dated entries for 5 and 6 April with their references to Gandhi’s collected works. The chronology is a later arrangement of records.',
      },
      {
        name: 'Malavika Karlekar · A Fistful of Salt',
        url: 'https://www.mkgandhi.org/articles/a-fistful-of-salt.php',
        kind: 'Research',
        supports: [2, 3, 5, 7, 8],
        note: 'Compare the captions for 6 and 9 April. Then locate the account of women going to Chowpatty. Who is visible in the photograph and who is named in the text?',
      },
      {
        name: 'OpenStax · World History 2, §12.5 · Resistance, Civil Rights, and Democracy',
        url: 'https://openstax.org/books/world-history-volume-2/pages/12-5-resistance-civil-rights-and-democracy',
        kind: 'Overview',
        note: 'Place the march within the longer struggle against colonial rule. Compare the scale of that narrative with the daily chronology.',
        supports: [4, 5, 8],
      },
    ],
  },
  {
    id: 'deportations',
    title: 'Reading a deportation record',
    date: '1941 – 1945',
    year: 1942,
    place: 'Warsaw, occupied Poland',
    coords: [21, 52.23],
    topic: 'Genocide & responsibility',
    lead: 'A Nazi record says “resettlement”. What did that word conceal?',
    story: [
      'During the Holocaust, Nazi Germany and its allies and collaborators murdered six million Jews. The regime also persecuted and murdered millions of other people. German authorities used words such as “resettlement” to disguise forced deportations to killing centres. Police, railway officials and civil administrators carried out these decisions.',
      'Vladka Meed worked in the Jewish resistance in the Warsaw ghetto. Her mother and brother were deported to Treblinka. In later testimony Meed recalled trying to get them out of the assembly point. A list of names could never tell us about that attempt.',
      'A missing entry cannot establish that a person was safe. The museum’s chronology for the Greater German Reich shows how officials hid their intentions behind the language of resettlement. Compare administrative records with testimony, letters and community histories. Identify whose account you are using and what remains unknown.',
      'In October 1940 German officials ordered Jewish residents of Warsaw into a designated district. They sealed the ghetto the next month. The authorities imposed severe food shortages and crowded residents into inadequate housing. Jewish organisations tried to keep people alive. Their work included caring for children and helping families find food. A history that begins at the railway station would miss years of persecution and resistance.',
      'One of the people involved in relief work was the historian Emanuel Ringelblum. He founded a secret group to document what was happening in occupied Poland. Its archive became known as Oneg Shabbat. The people gathering evidence wanted a record of events while the ghetto still existed. Only part of the archive was recovered after the war. What the group saved lets readers encounter Jewish accounts of their own lives.',
      'In October 1941 German authorities began deporting German, Austrian and Czech Jews from the Greater German Reich. People were sent to several destinations, including ghettos and sites of mass murder. In January 1942 Nazi and German government officials met at Wannsee to coordinate the deportation of European Jews. Some killing centres were already operating or under construction. The date of the meeting helps us trace coordination in a campaign already under way.',
      'The Reich Security Main Office directed deportations. The Order Police rounded people up. The Transport Ministry arranged trains and the Foreign Office negotiated with allied governments for the surrender of Jewish people. Officials used language that suggested a move to work elsewhere. A historian who repeats those words without explaining the deception risks passing on the perpetrators’ account of what they were doing.',
      'From July to September 1942, German SS and police units with the help of auxiliaries deported Jews from the Warsaw ghetto to Treblinka. German officials murdered them there. The Warsaw chronology names the people responsible and identifies where the transports went. Holding that chronology beside the earlier dates for the Reich helps us avoid assigning an event in one community to another.',
      'Vladka Meed belonged to the Jewish underground. Later in 1942 she left the ghetto to help find hiding places and obtain arms. She became a courier. The museum’s account of her work gives us another way to read her testimony about the loss of her mother and brother. She was a participant in the struggle to protect others as well as a witness to persecution.',
    ],
    headings: {
      '4': 'The people who made the record',
      '6': 'A decision and the people who carried it out',
      '8': 'Warsaw in 1942',
    },
    workshop: {
      title: 'Restore the people to a catalogue entry',
      setup:
        'In a fictional catalogue, an archive labels an item “Transfer from Warsaw, 1942.” The date and place survive. The item gives no names. Use the museum’s written history of Warsaw and its overview of deportations. You can do this exercise without opening the testimony or photographs.',
      task: 'Rewrite the entry in three sentences. Identify the perpetrators and the people they targeted. Explain what needs checking before identifying the fate of a particular person.',
      hint: 'Distinguish what the museum establishes about the campaign from what the single item establishes about one transport.',
      solution:
        'German SS and police units, assisted by auxiliaries, forcibly deported Jews from the Warsaw ghetto to Treblinka between July and September 1942. At the killing centre German officials murdered the people they had brought there. This item gives a place and a year. I would need a date, destination and evidence connecting a named person to the event before drawing a conclusion about that person’s fate.',
    },
    returnVisit: {
      title: 'Who chose the words in the record?',
      notes: [
        {
          source: 1,
          text: 'Nazi officials used the language of resettlement to conceal murder. A person reading such an entry today needs to know that German authorities chose those words. Jewish people were forced from their homes. Their own accounts and the records preserved by Jewish communities offer evidence about what they experienced and how they resisted.',
        },
        {
          source: 2,
          text: 'The US census instructions of 1890 told enumerators how to classify people. An official could use one category for a person even if that person described their family differently. An entry in a population schedule preserves the answer the official entered within a set of rules.',
        },
      ],
      task: 'Write an archive note for each case. Identify the purpose of the record, who controlled its wording and what it leaves out. Keep the history and the consequences of each record clear.',
      example:
        'For the census I would note that US officials sought to count the population and imposed racial categories on the people they counted. A family’s own description might differ. For the Holocaust I would identify the German authorities and their collaborators who carried out the persecution and forced deportation of Jews. I would explain that the language of resettlement concealed mass murder. I would direct readers to Jewish testimony and the underground archive for accounts of victims’ experiences and resistance.',
    },
    lens: 'When different institutions share work, identify who ordered and carried out each action. In studying persecution, keep the people harmed in view. Never frame deportation as an optimisation exercise.',
    prompt:
      'Write a two-sentence label for a reader encountering the euphemism “resettlement” in a Nazi deportation record. Identify the authorities responsible, explain the coercion and name one limit of the document.',
    sample:
      'Nazi authorities used “resettlement” to conceal the forced deportation of Jews to killing centres. A list of names leaves out what families knew or tried to do.',
    question: 'Why read a Nazi deportation record alongside a survivor’s testimony?',
    options: [
      'To use the official language as a neutral account',
      'To expose euphemisms and recover experiences the file excludes',
      'To treat one personal account as typical of every family',
    ],
    answer: 1,
    hints: {
      '0': 'The perpetrators chose the terms in their files. Consider what those terms could conceal from later readers.',
      '2': 'A person’s testimony has its own context. Ask what that account reveals about what the administration chose to record.',
    },
    reason:
      'The people who produced the file had reasons to conceal coercion. A survivor could explain what the authorities omitted.',
    sources: [
      {
        name: 'US Holocaust Memorial Museum · Deportations to Killing Centers',
        url: 'https://encyclopedia.ushmm.org/content/en/article/deportations-to-killing-centers',
        kind: 'Overview',
        supports: [1, 3, 6, 7, 8],
        note: 'The key facts explain the euphemism and the role of the railway. You can work from that text alone. This page discusses persecution and mass murder.',
      },
      {
        name: 'US Holocaust Memorial Museum · Vladka Meed on her mother and brother’s deportation',
        url: 'https://encyclopedia.ushmm.org/content/en/oral-history/vladka-fagele-peltel-meed-describes-the-deportation-of-her-mother-and-brother-from-the-warsaw-ghetto-to-treblinka',
        kind: 'Testimony',
        supports: [2, 9],
        note: 'Optional oral history and transcript about family separation and murder. If you choose to read it, distinguish what Meed recalls knowing then from what she learned later.',
      },
      {
        name: 'US Holocaust Memorial Museum · Deportations of German, Austrian and Czech Jews',
        url: 'https://encyclopedia.ushmm.org/content/en/timeline-event/holocaust/1939-1941/deportations-of-german-austrian-and-czech-jews',
        kind: 'Overview',
        note: 'For a second setting, compare the dates and authorities involved in deportations from the German Reich. Keep this chronology separate from events in Warsaw.',
        supports: [3, 6],
      },
      {
        name: 'US Holocaust Memorial Museum · Warsaw ghetto in World War II',
        kind: 'Overview',
        url: 'https://encyclopedia.ushmm.org/content/en/article/warsaw',
        note: 'Read the sections on documenting ghetto life and the 1942 deportations. What did members of the underground archive hope to preserve?',
        supports: [4, 5, 8],
      },
    ],
  },
  {
    id: 'census',
    title: 'How a census became a card',
    date: '1890',
    year: 1890,
    place: 'United States',
    coords: [-77.02, 38.9],
    topic: 'Data systems',
    lead: 'A clerk transfers a household’s answers to a punched card. At which stage did someone decide what could be counted?',
    story: [
      'The United States used Herman Hollerith’s electrical tabulating system for the 1890 census. Operators punched information into cards. In a reader, holes allowed electrical contacts to close circuits and advance counters. Sorting and retabulating made it easier to produce combinations of categories for a growing population.',
      'Start with the form. Inquiry B asked for the number of families in a dwelling. For a house shared by several families, enumerators had to write the total on the first schedule and an X on the others. The X meant the question did not apply there. A blank would lose that distinction.',
      'Officials also defined categories for race that reflected the politics of their time. An electrical counter could repeat a classification consistently without establishing that it represented a person’s own description. Careful interpretation starts with the form and its instructions.',
      'A census worker had to visit dwellings and the families living in them. The instructions directed the enumerator to ask the head of a family or another member the worker considered reliable. Imagine one person answering for a household of seven. Some answers might come from direct experience. Others might depend on what the speaker knew about someone else’s work or birthplace.',
      'A building could hold several families. Inquiry A gave the dwelling a number in the order visited. Inquiry B counted families. Inquiry C counted all the people living there. Inquiry D gave the family its own number. A student who groups the schedules by the family number alone could lose sight of the shared dwelling. A student who adds every copy of the household total could count the same people several times.',
      'The instructions gave two different ways to record the absence of an answer. An X meant the question did not apply there. An equals sign meant the question applied but the answer could not be obtained. In the first case an enumerator might have finished the job correctly. In the second, a later visit or a different informant might supply the missing information.',
      'The instructions also required enumerators to assign racial categories. Some of the rules used supposed fractions of ancestry. These categories reflected a racial hierarchy imposed by the state. A form asking a worker to assign a person to one of those groups could turn an official judgement into a mark that later users might mistake for a fact about that person.',
      'The Computer History Museum shows a replica of Hollerith’s equipment. Operators fed roughly sixty million cards into the machines by hand during the census. A dial could count cards with a hole at one position. A sorter used selected holes to direct an operator to a compartment. A second pass through the machine could answer a question about one group within the population.',
      'Suppose a researcher wants to count people by age within a group. The operator needs a rule for selecting the right cards, a way to tally the ages and a plan for missing answers. A fault at any stage could change the table. Check a few entries against their original schedules. Then ask what the schedule allowed the person at the door to say in the first place.',
    ],
    headings: { '4': 'At the front door', '7': 'From a form to a total' },
    workshop: {
      title: 'Three marks for missing information',
      setup:
        'A teaching copy of inquiry B contains four entries for four one-family dwellings. The marks are 1, X, = and a blank. A clerk proposes converting everything except the number to zero. The instructions require a family count on the first schedule for every dwelling.',
      task: 'Identify what each mark means. Which entries require a check? Write a rule for importing them into a database without losing the difference.',
      hint: 'Keep the original mark and record separately whether the answer was expected.',
      solution:
        'I would store the first value as one. For the second I would record “inapplicable” and flag it because a count was expected. The third means an answer was sought but unavailable. The last needs inspection for an omission or damage. All three need follow-up here. A zero would suggest an answer of no families. That would hide three different reasons for the absence of a usable number.',
    },
    returnVisit: {
      title: 'A torn card and a broken tablet',
      notes: [
        {
          source: 2,
          text: 'A census schedule may survive even if the card copied from it is damaged. A second record can help recover a value when both refer to the same person and question. A family total alone may leave several possibilities for the missing entry. A correction should make clear which kind of evidence the editor used.',
        },
        {
          source: 1,
          text: 'On the Met’s tablet, compartments contain marks that the museum interprets as quantities of grain. The lack of verbs leaves uncertainty about the direction of the transaction. Even if someone recovered every missing number, the question of who gave grain to whom might remain.',
        },
      ],
      task: 'Make a correction log. A household schedule gives a total of seven people. Two families have two and three members. The card for the last family is torn. A second copy supplies its missing street number. A tablet has lost a sign beside a quantity. What can you recover?',
      example:
        'I would record the street number as copied from the duplicate and identify that copy. Assuming the total is accurate and the three families cover all residents without overlap, seven minus five leaves two people in the third family. I would mark that as a calculation. On the tablet I would preserve the visible quantity, mark the damaged position and leave the identity of the missing sign open. The arithmetic cannot identify a transaction or a person.',
    },
    lens: 'Validation has several layers. A circuit can count a hole correctly even if the wrong position was punched. A correctly punched response can still be an inadequate description of someone’s circumstances.',
    prompt:
      'Three families live in one dwelling. What belongs in inquiry B on each schedule? Design a check that distinguishes an entry marked inapplicable from missing data.',
    sample:
      'The entries should be 3, X, X. Group by dwelling and preserve the order of the schedules. Compare the first total with the number of families. Flag a repeated total, an unexpected blank or an X in the first position.',
    question: 'Which census error can persist even if a machine reads every punched hole correctly?',
    options: [
      'A form forces multiple roles into one category',
      'The machine registers a hole in the next column',
      'Two holes are counted as a single mark',
    ],
    answer: 0,
    hints: {
      '1': 'That would be a reading error. Imagine a card read precisely as punched. What might already be missing?',
      '2': 'This changes a count during reading. Which decision shaped the information before a card even reached the machine?',
    },
    reason: 'Mechanical accuracy cannot repair information lost in the design of the form.',
    sources: [
      {
        name: 'Computer History Museum · Punched cards',
        url: 'https://www.computerhistory.org/revolution/punched-cards/2/2',
        kind: 'Object',
        supports: [1, 8, 9],
        note: 'Trace how a pin, a punched hole and an electrical contact affected a dial. What work had already been done by the enumerator and the person punching cards?',
      },
      {
        name: 'US Census Bureau · 1890 Instructions to Enumerators, inquiries A–C and 4',
        url: 'https://www.census.gov/programs-surveys/decennial-census/technical-documentation/questionnaires/1890/1890-instructions.html',
        kind: 'Document',
        supports: [2, 3, 4, 5, 6, 7, 9],
        note: 'Compare the instructions for B and C. Which one explicitly specifies an X? Inquiry 4 contains offensive historical terms. Who was told to assign a category?',
      },
    ],
  },
  {
    id: 'voting',
    title: 'A right on paper',
    date: '1920',
    year: 1920,
    place: 'Nashville',
    coords: [-86.78, 36.16],
    topic: 'Civil rights',
    lead: 'A constitutional amendment changes the rule for voting. Which records could show whether the polling place changed too?',
    story: [
      'On 18 August 1920 Tennessee became the thirty-sixth state to ratify the Nineteenth Amendment to the US Constitution. The amendment prohibited denying or abridging citizens’ voting rights on account of sex. Women in some states already voted. Elsewhere, ratification was only one step on the way to the polls.',
      'In Florida the following month, educator Mary McLeod Bethune organised a voter registration drive for Black women despite threats from the Ku Klux Klan. Reading the amendment alone would miss her work and the intimidation it confronted. A registration ledger might include successful applicants but leave no entry for someone deterred by a threat.',
      'A proposal for a federal amendment reached Congress in 1878. Some campaigners sought change in individual states. By 1912 nine western states had passed measures for women’s suffrage. Others challenged restrictions in court or took to the streets. A voter in one state could already have years of experience at the polls while a woman in another still faced a legal barrier.',
      'During the First World War, suffragists held a vigil outside the White House. One banner compared President Woodrow Wilson with the German emperor. Look at the photograph in the National Archives. A message aimed at a president also reached passers-by and readers of newspapers. For the women who carried the banners, that choice of audience could bring hostility, violence and arrest.',
      'By 1916 major organisations had rallied around a constitutional amendment. New York extended the vote in 1917. Wilson supported the amendment in 1918. The House passed it on 21 May 1919 and the Senate followed two weeks later. Only then could the states decide whether to ratify it. A legislator who supported voting rights in one state could still have a second decision to make about a national rule.',
      'Read the two clauses together. The first restricts what the United States and individual states can do to a citizen’s voting rights on grounds of sex. The second gives Congress power to enforce that rule through legislation. A court case about a particular election could require evidence about what a local official did, what reason the official gave and which rules were applied to other applicants.',
      'Long before the registration campaign, Mary McLeod Bethune had built a school for African American girls in Daytona Beach. By April 1920, forty-seven girls had completed its high school course. Ten graduates of its teacher training programme were teaching in Florida’s public schools. A community that could support a school and train teachers already had experience of organising across institutional barriers.',
      'The campaign in September brought Black women to the question of registration in a state where the Ku Klux Klan threatened them. A history of the election needs evidence from people who attempted to register, people who were kept away and those who succeeded. An amendment and a list of voters can mark the beginning and end of a process. Much of the struggle took place between those points.',
    ],
    headings: { '3': 'A campaign across many elections', '6': 'What would it take to register?' },
    workshop: {
      title: 'What can a register tell you?',
      setup:
        'Two invented districts each have 1,000 eligible voters. In the first, 800 register and 480 vote. In the second, 500 register and 450 vote. A newspaper calls the second district the more active one because it has a higher turnout.',
      task: 'Calculate turnout among registered people and among eligible people in each district. Write a caption that makes both comparisons clear. What would you investigate next?',
      hint: 'Use the same number of votes twice, with a different population in each denominator.',
      solution:
        'In the first district 60% of registered people voted, compared with 90% in the second. Among eligible people the rates were 48% and 45%. The second district had higher turnout among registered people, while a larger share of eligible people voted in the first. I would seek evidence about access to registration and intimidation before explaining the difference. Neither rate tells us why an individual stayed away.',
    },
    returnVisit: {
      title: 'Who is missing from the denominator?',
      notes: [
        {
          source: 2,
          text: 'The National Park Service describes Bethune’s voter registration drive and the threats she faced. An election report can give a high turnout among people on the register even where many eligible people never reached it. The gap between those groups is a starting point for investigating how a right could be exercised.',
        },
        {
          source: 2,
          text: 'In Athens, the Assembly admitted adult male citizens. Women, enslaved people and resident foreigners had no vote there. Even among eligible citizens there were reasons to miss a meeting. A person who depended on a day’s wages could face a cost for taking part in public affairs.',
        },
      ],
      task: 'In a fictional Athenian community of 900 adults, 300 can vote in the Assembly, 180 attend and 150 vote. Calculate the share who voted in each group. Compare the meaning of these figures with the Florida case.',
      example:
        'The 150 voters make up about 83% of those present, half of those entitled to vote and one sixth of all adults. I would describe the 600 adults without a vote separately from citizens who stayed away. In Florida I would ask which citizens had the right to vote after ratification, who could register and who faced intimidation. Athenian rules about status and the American struggle to exercise constitutional rights call for different evidence.',
    },
    lens: 'A formal eligibility rule differs from successful registration and actual participation. Track each transition with a population denominator. A high rate among people who reached the last step can coexist with severe exclusion earlier.',
    prompt:
      'Of 1,000 eligible people, 600 register and 480 vote. Calculate turnout among registered and eligible people. What would help explain the gap?',
    sample:
      'The rates are 80% and 48%. Registration records, local rules, testimony and reports of attempted enrolment could clarify why 400 people never entered the registered group.',
    question: 'Which source best tests access to voting after the US Nineteenth Amendment was ratified?',
    options: [
      'Accounts of attempted registration alongside local records',
      'The final wording of the constitutional amendment',
      'The list of states voting for ratification',
    ],
    answer: 0,
    hints: {
      '1': 'A text identifies a formal right. Which source records the experience of trying to use it?',
      '2': 'A ratification map records political support. Where would you look for a barrier at a registration office?',
    },
    reason:
      'Law establishes a formal standard. Local records and testimony can show what happened when people tried to exercise it.',
    sources: [
      {
        name: 'US National Archives · The 19th Amendment',
        url: 'https://www.archives.gov/exhibits/featured-documents/amendment-19',
        kind: 'Document',
        supports: [1, 3, 4, 5, 6, 8],
        note: 'Compare the amendment’s two sections with the archive’s account of ratification. What conduct does it prohibit and who has power to enforce it?',
      },
      {
        name: 'US National Park Service · Mary McLeod Bethune',
        url: 'https://www.nps.gov/people/mary-mcleod-bethune.htm',
        kind: 'Overview',
        supports: [2, 7, 8],
        note: 'Search the biography for September 1920. Separate the fact of a registration drive from a claim about how many people ultimately cast a ballot.',
      },
    ],
  },
  {
    id: 'photograph',
    title: 'What was outside the frame?',
    date: '1936',
    year: 1936,
    place: 'Nipomo',
    coords: [-120.48, 35.04],
    topic: 'Visual evidence',
    lead: 'You have probably seen a photograph of a mother looking into the distance as two children turn away. What changes when you see the other exposures?',
    story: [
      'In March 1936 Dorothea Lange photographed Florence Owens Thompson and her children in a California agricultural camp. The picture known as Migrant Mother was one of several exposures. The Library of Congress explains that staff assigned the negative numbers later. Sorting by those numbers would not recover the order in which Lange pressed the shutter.',
      'Look at entries 1 and 1a in the Library’s series. A thumb visible near the right foreground in one version was removed in the other. These are versions of the same image. The wider scene showing the shelter is a different exposure. Retouching and moving a camera change the record in different ways.',
      'In 1960 Lange recalled the encounter. A daughter later remembered Thompson’s strength, and the Library’s guide describes her work organising farm labourers. Try writing a caption that includes that work. The picture stays the same, but the person in it has a history beyond the moment the photographer chose.',
      'Compare the catalogue entries for images 1 and 1a. Both captions describe a mother of seven in a pea-picking district. One reproduction comes from a film negative. The other is a digital file made from a print. The print preserves the thumb visible before retouching. To study the change, a researcher needs to know which stage of the photograph’s history each reproduction preserves.',
      'The entry for image 5 describes a copy negative. The original negative was declared missing. Two other views of the shelter apparently never reached the Library of Congress. The guide points readers to the Oakland Museum for them. A search limited to one institution can produce a series that looks complete because every item on its list has a number.',
      'Look at the words beneath the pictures. The captions describe hunger, the children and the family’s circumstances. Some details come from outside the frame. A viewer can count the people in one image, but how could the same viewer establish the number of children in the family? A caption can carry information from a conversation or another record. It can also pass on an assumption made by the photographer.',
      'In her 1960 recollection, Lange described making five exposures and moving closer. She recalled thinking that the pictures might help the family. The library’s guide invites readers to consider the circumstances of the encounter and the views of both women. A photographer’s memory of a conversation can tell us how she understood her work years later. The other participant may have had a different understanding.',
      'Florence Owens Thompson was Cherokee, from Oklahoma. She had lived in California for about a decade by the time of the photograph. She took part in farm labour struggles and sometimes helped organise other workers. The guide describes her regret about the way the picture came to define her in public. A viewer looking for a story of work or political action would need to go beyond the famous image.',
    ],
    headings: { '4': 'What the catalogue preserves', '7': 'Two accounts of an encounter' },
    workshop: {
      title: 'Test a caption against the archive',
      setup:
        'A draft label reads “This was the last picture Lange took. It shows all seven children, and the mother agreed that publication would help her.” You have the close view, the catalogue entries and the photographer’s later account.',
      task: 'Identify the evidence behind each claim. Write a caption that separates what the image shows from what the catalogue and the photographer tell us.',
      hint: 'Ask who supplied each detail. Check the difference between the order of a catalogue and the order of an encounter.',
      solution:
        'Dorothea Lange photographed Florence Owens Thompson and some of her children in Nipomo, California, in March 1936. The catalogue describes Thompson as a mother of seven. The close view shows two children turning away from the camera and a baby in her arms. Lange later recalled believing the pictures could help. The catalogue numbering cannot establish which exposure came last. A claim about Thompson’s agreement would require evidence from her.',
    },
    returnVisit: {
      title: 'What can one object show?',
      notes: [
        {
          source: 2,
          text: 'An isolated print can show a pose and the relationships between people in the frame. Another exposure shows more of the setting. A second version of the same exposure can reveal work done after the shutter closed. To use those comparisons well, we have to know which kind of difference we are seeing.',
        },
        {
          source: 4,
          text: 'At Gona, archaeologists found stone pieces that fitted together in a deposit beside an ancient river. They studied the range of sizes and the orientation of the pieces. The fit between fragments can support a claim about how a stone broke. Their arrangement in the ground helps researchers ask what happened to them afterwards.',
        },
      ],
      task: 'Write two labels for one photograph. In the first use only what you can see. In the second add the archive’s account. Now try the same two steps with one stone flake. Which new claim depends on a relationship between objects?',
      example:
        'My first caption describes a face, a hand against a cheek and two children turned away. My second identifies Thompson and notes the existence of another version showing a thumb in the foreground. For the stone I would describe an edge and a broken surface. A second label could explain that a flake fits a scar on a core. The case for deliberate flaking becomes stronger if several fits reveal a pattern of blows. The single flake leaves that sequence open.',
    },
    lens: 'Selection is part of publication. Preserving a sequence, its dates, captions and later edits lets another reader inspect decisions that disappear when an archive presents only a favourite image.',
    prompt:
      'Compare two exposures in the Library of Congress guide. Describe a visible difference, an effect on interpretation and a claim you would withhold.',
    sample:
      'The wide exposure shows ropes, a chair and the shelter opening. In the close view, the children’s turned heads frame their mother’s face. The change in viewpoint makes the surroundings less visible. Neither picture gives me access to Thompson’s exact thoughts.',
    question:
      'What is the main value of comparing several exposures from Lange’s sitting with Thompson?',
    options: [
      'They reveal framing choices behind the familiar image',
      'They reveal the family’s exact weekly earnings',
      'They settle which later caption the family approved',
    ],
    answer: 0,
    hints: {
      '1': 'Several views can show more belongings. Which question would require a wage record or household account?',
      '2': 'A change in framing can be seen. The family’s view of a published caption requires another kind of evidence.',
    },
    reason:
      'Differences within the sequence let us study selection. Other questions still need independent records.',
    sources: [
      {
        name: 'Library of Congress · Migrant Mother photographs',
        url: 'https://guides.loc.gov/migrant-mother',
        kind: 'Overview',
        supports: [1],
        note: 'Find the paragraph about the Graflex camera and the later numbering of negatives. Why can catalogue order mislead a viewer?',
      },
      {
        name: 'Library of Congress · Lange, Migrant Mother series, images 1 and 1a',
        url: 'https://guides.loc.gov/migrant-mother/images',
        kind: 'Object',
        supports: [2, 4, 5, 6],
        note: 'Locate images 1 and 1a. Read the note about the thumb before comparing a wider exposure. Record an identifier so another student can find the same version.',
      },
      {
        name: 'Library of Congress · Exploring contexts, Migrant Mother',
        url: 'https://guides.loc.gov/american-women-prints-photographs/understanding-pictorial-collections/contexts',
        kind: 'Testimony',
        supports: [3, 7, 8],
        note: 'Read Lange’s 1960 recollection alongside the later comment by Thompson’s daughter. Whose words are quoted, whose are paraphrased and what can the pictures verify?',
      },
    ],
  },
]
