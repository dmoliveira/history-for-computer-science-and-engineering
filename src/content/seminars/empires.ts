import type { Seminar } from './types.ts'

export const empires: Record<string, Seminar> = {
  'field-royal-road': {
    title: 'Who could use the king’s road?',
    sections: [
      {
        title: 'A route through several landscapes',
        paragraphs: [
          'Start at Sardis and follow the itinerary in Book 5 of Herodotus. A traveller crosses Lydia and Phrygia before reaching the Halys. At the river a guarded passage controls access. Further along, the route crosses Cappadocia. At the approach to Cilicia there are two passes and two guard posts. A map of distance alone would hide the places where another person could stop the journey.',
          'A royal road offered a way to move between communities that had their own languages, customs and interests. At a station, the rider needed someone to provide a fresh horse. A person guarding a pass needed a way to recognise the rider’s authority. A local official could know which route was safe after a storm. Each of these tasks depended on knowledge held far from the court.',
          'What would an ordinary traveller experience? A merchant could benefit from a road with regular stopping places. The merchant might also wait while a royal messenger went first. A claim about the speed of official travel gives a poor measure of the cost of carrying goods through the empire.',
        ],
        sources: [
          ['royal-road', 1],
          ['royal-road', 3],
        ],
      },
      {
        title: 'The power to send news',
        paragraphs: [
          'A governor with an urgent report has a choice. Send a messenger now with a short account of what happened. Wait for a fuller report from people on the spot. The court may need time to act, and the first version could shape its response long before a second arrives.',
          'In Book 8, Herodotus describes Xerxes sending news of a military setback to Persia. The historian pauses to explain the skill involved in passing a message from one rider to the next. The description is part of a story about the consequences of defeat. The speed of the route matters because people waiting far away will learn what happened.',
          'A relay can shorten the time a report spends on the road. It can also create a chain of people who must trust one another. If two letters arrive together, the next rider has to know which one needs immediate attention. A surviving order bearing the name of a sender could help us understand that decision.',
        ],
        sources: [
          ['royal-road', 2],
          ['royal-road', 3],
        ],
      },
    ],
    exercise: {
      title: 'Two dispatches at a crossing',
      rows: [
        [
          'Messenger',
          'In a practice itinerary the royal rider arrives at the ferry at dawn with a warning.',
        ],
        [
          'Merchant',
          'A trader arrived the previous evening with ten bundles. Only one crossing is possible before dark.',
        ],
        [
          'Ferry record',
          'The boat can carry the rider and horse or the trader and cargo. A guard directs the rider across first.',
        ],
      ],
      choices: [
        [
          'The service gives priority to the royal dispatch at the crossing.',
          'The guard’s decision changes the order of departure. It also imposes a cost on the trader.',
        ],
        [
          'The trader must have left Sardis after the rider.',
          'Arrival at this crossing gives no reliable departure time from the start of the route.',
        ],
        [
          'Every crossing in the empire followed the same rule.',
          'One event cannot establish how the whole network operated.',
        ],
      ],
      question: 'Which inference follows from the record?',
      answer: 0,
      task: 'Draw a route with a station on each bank. Give two consequences of the guard’s decision for people waiting beyond the river. Write a request for records that would help you decide whether this priority was routine. Include a way to detect journeys missing from the official account.',
      example:
        'The next station can send the warning onward today. A buyer expecting the trader’s cargo may have to wait an extra day or find another supplier. I would seek a sequence of ferry records, the instructions issued to guards and a merchant’s account of travel expenses. A rule giving the king’s riders first passage could explain repeated decisions of this kind. A list of successful crossings would leave out travellers who turned back. I would compare it with records from the station on the first bank to identify departures that never reached the second.',
    },
  },
  'connect-royal-road': {
    title: 'The work at a handover',
    sections: [
      {
        title: 'A rider’s next destination',
        paragraphs: [
          'A dispatch crosses a river and reaches the next station. The rider has done the part of the journey assigned to him. The next person needs to recognise the dispatch, know where to take it and have a horse ready. The route can work even if no rider knows every stage between the sender and the final destination.',
          'Herodotus gives two kinds of evidence for this arrangement. An itinerary describes the geography of the road and its crossings. The account of Xerxes’ messenger describes an ordered succession of riders. Put the accounts together and the station becomes a place where responsibilities change. The messenger needs someone at the far end of the stage to accept the work.',
          'Imagine a pass temporarily closed. A local rider may know a second route. A messenger who can change the path may save a day. A messenger required to follow the prescribed itinerary may be unable to act. The account celebrates speed in difficult conditions. It leaves us with a question about the authority to choose a different route.',
        ],
        sources: [
          ['royal-road', 1],
          ['royal-road', 2],
        ],
      },
      {
        title: 'Connecting radio, satellite and cable',
        paragraphs: [
          'In the 1970s researchers faced another problem of communication across different kinds of territory. A computer on ARPANET could use the conventions of that network to reach another host. Researchers also wanted to connect packet radio and satellite networks. Those networks had their own ways of carrying data and handling local failures.',
          'The historical account published by the Internet Society describes a design in which each network could retain its internal arrangements. A gateway would forward data from one network to another. The sender and receiver would have a common way to address and exchange data across the separate networks.',
          'Jon Postel’s transition plan of 1981 looks back to work begun in 1973 on communication across networks. It also looks ahead to a change that needed the cooperation of people responsible for individual computers. A common design could still fail in use if an institution had yet to update its machines.',
          'A useful comparison with a relay station begins with a specific question. What must the person or machine at the handover know? A message can pass through intermediate places whose job is to move it onward. A separate record at the destination can show whether the intended recipient actually received it.',
        ],
        sources: [
          ['internet', 1],
          ['internet', 2],
        ],
      },
    ],
    exercise: {
      title: 'A report that stops at the boundary',
      rows: [
        [
          'Station',
          'In a teaching example a rider leaves a letter at the east station. The next rider signs for it.',
        ],
        [
          'Gateway',
          'A computer forwards a packet towards a second network and records the outgoing address.',
        ],
        ['Destination', 'Neither system has a record from the intended recipient.'],
      ],
      choices: [
        [
          'The recipients acted on the messages.',
          'There is no evidence of receipt or action at the destination.',
        ],
        [
          'A handover occurred on the route.',
          'The intermediate records show progress. They leave final delivery open.',
        ],
        [
          'Each message must have been lost after the handover.',
          'A missing receipt could mean that delivery happened without a surviving record.',
        ],
      ],
      question: 'Which claim is supported in both examples?',
      answer: 1,
      task: 'Draw a log with four events from dispatch to receipt. For each, decide who can supply the evidence. Then propose a way for the original sender to discover whether the message arrived. Specify one way the return evidence could itself go missing.',
      example:
        'I would record dispatch by the sender, arrival at the station by its keeper, departure by the next rider and receipt by the intended reader. For the packet I would ask the receiving application to return a confirmation with the message identifier. A reply in either system must make a journey of its own. The reply might be lost even though the original arrived. The sender could then repeat the message. To avoid acting twice on the same instruction, the recipient could keep a record of which instructions had already been carried out.',
    },
  },
  'field-athens': {
    title: 'A city decides who belongs',
    sections: [
      {
        title: 'The question before the vote',
        paragraphs: [
          'Imagine a young man entering political life in Athens. He has grown up in Attica, knows people in his neighbourhood and expects to attend the Assembly. Before he can vote on a treaty, someone has to settle a question about his own standing. Who were his parents, and what rights did they have?',
          'The Athenian Constitution reports that the Athenians adopted a measure proposed by Pericles that required citizen descent on both sides of the family. The author associates the decision with an increase in the number of citizens. The requirement could affect people whose families had lived in the city for years. A decision taken by the current body of citizens helped determine who could join it later.',
          'Consider the position of a woman born into a citizen family. Her status could matter to the citizenship of her children. The Assembly still excluded her from voting. A record of voters alone would hide her place in the history of membership. A household record might tell us much more about the way the city reproduced its political community.',
        ],
        sources: [
          ['athens', 1],
          ['athens', 2],
        ],
      },
      {
        title: 'What did public service cost?',
        paragraphs: [
          'In an account of earlier Athenian power, the same author lists people supported from public revenues. The list includes thousands of jurors, hundreds of councillors, guards at the dockyards and officials both at home and abroad. The money came in part from payments made by allies. A citizen who took part in public life might depend on resources drawn from people elsewhere.',
          'Read that list carefully. A juror’s place on a list could represent eligibility for service across a year. A guard might serve on a particular watch. Counting positions gives no simple total for the number of people present at one time. A citizen might perform several kinds of work at different moments.',
          'The two passages give us different ways to study power. The first concerns admission to the political community. The second concerns what that community could afford to do. Together they raise a question about people beyond the city. What voice did those who paid tribute have in deciding how Athens used it?',
        ],
        sources: [['athens', 1]],
      },
    ],
    exercise: {
      title: 'A roll of public service',
      rows: [
        ['Jurors', 'The account lists 6,000.'],
        ['Council', 'It lists 500 members of the Council and 500 guards at the dockyards.'],
        [
          'Funding',
          'The author connects public support with tribute, taxes and contributions from allies.',
        ],
      ],
      choices: [
        [
          'Six thousand people attended a particular trial.',
          'A list of jurors gives no attendance record for a particular case.',
        ],
        [
          'The listed juror group is twelve times the size of the Council.',
          'The figures allow a comparison of the reported groups. They leave actual attendance open.',
        ],
        [
          'Every ally who contributed money held a seat on the Council.',
          'Payment into a public fund gives no evidence of voting rights or eligibility for office.',
        ],
      ],
      question: 'What can you establish from these entries?',
      answer: 1,
      task: 'Write a short caption for the list. Calculate the combined number of positions in the three groups. Explain why you would hesitate to report that number as distinct individuals. Add a sentence about a person whose family status mattered to citizenship but who lacked an Assembly vote.',
      example:
        'The account lists 7,000 positions across the three groups. Jurors make up 6,000 of them. The list speaks to the scale of the work supported by public resources. I would need names, dates and rules about holding more than one role before treating the total as a count of people. A woman from a citizen family could be essential to establishing a child’s claim to citizenship under the measure associated with Pericles. A list of Assembly votes would leave her out of the story.',
    },
  },
  'connect-athens': {
    title: 'The work before a ballot',
    sections: [
      {
        title: 'A boundary made by citizens',
        paragraphs: [
          'When a citizen in Athens raised a hand in the Assembly, the act took a moment. A long series of decisions made that moment possible. A family had to meet the requirements for citizenship. A person had to have the standing to speak and vote. Someone else might have to keep a workshop open or tend a field during the meeting.',
          'The account of the measure requiring citizen parents on both sides invites a thought experiment. Suppose two neighbours work at the same trade. One meets the requirement and the other has a parent who came from a different city. They both have a stake in Athens’ decision to go to war. Only one can help decide it in the Assembly.',
          'A historian might begin by asking for the number of people who voted. The neighbours suggest a second question. How many residents could have voted if a rule about descent had been different? To answer it we would need more than the record of the meeting.',
        ],
        sources: [
          ['athens', 1],
          ['athens', 2],
        ],
      },
      {
        title: 'An educator makes a registration drive possible',
        paragraphs: [
          'In the United States, the Nineteenth Amendment prohibited denying a citizen the vote on account of sex. In September 1920 Mary McLeod Bethune organised a registration drive for Black women in Florida despite threats from the Ku Klux Klan. The work of getting people onto a register began after a constitutional change that had taken generations of campaigning.',
          'Bethune had spent years building institutions for education. The National Park Service reports that by April 1920, forty-seven girls had completed the high school course at her Daytona school. Ten graduates of its teacher training programme were working in Florida public schools. A teacher could know families, explain a procedure and help neighbours find a meeting place. The school’s history helps explain the resources an organiser could draw on.',
          'A register of successful applicants would give us a list of names. It could omit a woman who arrived at the door and turned back after a threat. An organiser’s account could preserve the experience of people missing from that list. In Athens and Florida the question of who appears in a public record takes us back to the work and risks that preceded the vote.',
        ],
        sources: [
          ['voting', 1],
          ['voting', 2],
        ],
      },
    ],
    exercise: {
      title: 'A registration drive and a meeting',
      rows: [
        ['Meeting', 'In a fictional city, 300 people can vote and 180 take part in the meeting.'],
        [
          'Registration',
          'In a practice district, 300 people meet the legal conditions. Of these, 180 register and 120 vote.',
        ],
        [
          'Testimony',
          'A resident reports turning back after a threat. Her name appears on neither official list.',
        ],
      ],
      choices: [
        [
          'They measure the same stage of political participation.',
          'Attendance at the meeting and registration for a later election are different events.',
        ],
        [
          'The two records prove the absence of intimidation.',
          'An official list can miss people who were prevented from joining it.',
        ],
        [
          'Both represent 60% of those eligible, but they record different acts.',
          'Equal fractions can describe different points in the process of taking part.',
        ],
      ],
      question: 'What can you infer from the two figures of 180?',
      answer: 2,
      task: 'Draw a sequence from eligibility to participation for each example. Calculate turnout in the practice district among registered residents and among all eligible residents. Write a question for an organiser that would help explain the difference. Give the testimony a place in your account.',
      example:
        'In the first city 180 of 300 eligible people attend. In the district 180 of 300 register, then 120 vote. That is two thirds of registered residents and 40 percent of those eligible. I would ask an organiser whether people faced threats at registration, on polling day or both. The testimony gives evidence of a barrier before registration. It cannot tell us how many other people were affected. A list of names on its own would tell a much narrower story about political participation.',
    },
  },
  'field-ashoka': {
    title: 'A report reaches the king at dinner',
    sections: [
      {
        title: 'A ruler who says he is always available',
        paragraphs: [
          'What happens to an urgent message when a ruler leaves the palace? In Major Rock Edict VI, Ashoka describes a change in the way government business reached him. He orders reporters to bring him news wherever he is. The list of places includes his sleeping quarters, a park and the vehicles in which he travelled. Even a meal could be interrupted.',
          'A reader could take this as a portrait of a ruler devoted to the welfare of his subjects. Read it again as a set of instructions for people working in the palace. Somebody has to know where the king is. The reporter needs permission to enter. A message that arrives while the king is on the road may have to follow him. A promise of constant availability creates new duties for his staff.',
          'The edict also describes disagreements within the council. If a matter involving a royal order or urgent business provokes debate, the king wants to hear about it promptly. That is an interesting limit on delegation. A group of officials can carry out an order. When they disagree about what to do, the ruler claims a place in the decision.',
        ],
        sources: [
          ['ashoka', 1],
          ['ashoka', 3],
        ],
      },
      {
        title: 'Who else was the stone meant to reach?',
        paragraphs: [
          'A report delivered at dinner serves a need that may last only a few hours. The inscription itself was intended to endure. The ruler asks his descendants to continue the work. A message addressed to a future king has a different audience from a message carried by a reporter to a ruler on the move.',
          'At Kandahar, a city that had passed from the control of Alexander’s successors to the Mauryas, inscriptions associated with Ashoka used Greek and Aramaic. That history gave people in the city several ways to encounter a royal message. It also gives us a reason to ask who selected the words that would appear in each language.',
          'Try following a petition in the opposite direction. A person who understood the proclamation might want to tell an official that a well had failed. The ability to read a message from the king would help that person recognise a promise. Getting a reply would depend on who took the report and where it went.',
        ],
        sources: [
          ['ashoka', 1],
          ['ashoka', 2],
        ],
      },
    ],
    exercise: {
      title: 'A complaint in the council',
      rows: [
        [
          'Order',
          'The edict tells reporters to keep the king informed and to bring him disputes about urgent business.',
        ],
        [
          'Local notice',
          'In a fictional district a well has failed. The council disagrees about paying for a replacement.',
        ],
        ['Record', 'A clerk writes that a messenger departed for the royal party. The file ends there.'],
      ],
      choices: [
        [
          'The clerk recorded an attempt to pass the dispute onward.',
          'The instruction and the departure fit together. A reply would help establish what the king did.',
        ],
        [
          'The king approved a replacement that evening.',
          'The file gives neither an arrival nor a decision.',
        ],
        [
          'The council agreed to repair the well before reporting the problem.',
          'The disagreement is the reason to send the message.',
        ],
      ],
      question: 'Which description best fits the record?',
      answer: 0,
      task: 'Draw two routes, one for the original royal order and one for news of the failed well. Identify a person who could delay each message. Write a short report for the king and a separate entry for a future historian explaining what the file establishes.',
      example:
        'My order travels from court through an official who arranges a public reading. A translator could delay it. The complaint goes from the district council to a messenger and then to the royal party. A guard might delay access. My report says “The well on the east road has failed. The council disagrees about the expense. Please decide whether to release funds.” For the historian I would record that a clerk documented a departure in response to a dispute. I would look for a dated reply and a record of work at the well before claiming that anyone repaired it.',
    },
  },
  'connect-ashoka': {
    title: 'A message that can be heard only once',
    sections: [
      {
        title: 'The life of a public inscription',
        paragraphs: [
          'A person approaching a stone inscription can stop, look again and return the next day. A second visitor can ask what the words mean. A third can repeat the message to people who live far from the original. The stone can preserve the same arrangement of signs while the story people tell about it changes.',
          'Ashoka’s edicts explicitly address future readers. A ruler could use the durable surface to ask descendants to continue a policy. A local audience faced other questions. Could people reach the stone? Could they understand the language in which someone had carved it? The Greek and bilingual inscriptions at Kandahar show a choice about language that mattered to the people who lived there.',
          'A historian trying to study reception needs a clue about what people did after encountering the message. A reply, a record of a local decision or a report of disagreement could be more revealing than another copy of the original.',
        ],
        sources: [
          ['ashoka', 1],
          ['ashoka', 2],
        ],
      },
      {
        title: 'A fixed hour in London',
        paragraphs: [
          'In November 1922 the British Broadcasting Company began transmissions from the 2LO station in London. A group of manufacturers had an interest in giving people regular reasons to buy receivers. Once a listener had a set, someone had to tune it at the right time. A programme that ended before the family arrived home could leave no trace in that household.',
          'Think of a bulletin that many listeners hear at the same hour. An announcement can spread news quickly across a city. A listener who missed a name or number might have to ask a neighbour. A printed schedule can tell us when a programme was due to begin. A surviving script can tell us what someone planned to say. Neither record establishes that the transmitter worked throughout the programme.',
          'In 1927 the broadcaster became a public corporation with an educational role. A message about public service gave listeners a reason to judge the programmes they heard. A letter asking for a repeat could show close attention to a particular broadcast. It would also tell us something about the cost of missing it.',
        ],
        sources: [
          ['broadcast', 1],
          ['broadcast', 2],
        ],
      },
    ],
    exercise: {
      title: 'What evidence would show reception?',
      rows: [
        ['Inscription', 'A modern survey records a bilingual text on a public route.'],
        [
          'Broadcast',
          'In a practice archive a programme appears on a schedule. An engineer reports that the transmitter failed halfway through.',
        ],
        ['Listener', 'A dated letter mentions a name spoken in the first part and asks for the ending.'],
      ],
      choices: [
        [
          'Every listener heard the whole programme.',
          'The engineer’s report suggests that the schedule and the transmission differed.',
        ],
        [
          'At least one listener appears to have heard the first part.',
          'The letter supplies evidence of reception. It leaves the size of the audience open.',
        ],
        [
          'Everyone who passed the inscription understood both languages.',
          'The choice of languages gives no count of readers or evidence of their understanding.',
        ],
      ],
      question: 'Which statement can you defend?',
      answer: 1,
      task: 'Write a plan for investigating the audience of each message. Distinguish evidence for the message being available, for somebody encountering it and for somebody responding. Suggest one reason why the most visible response could give a misleading impression of the wider audience.',
      example:
        'A survey of the route establishes where the inscription stood. A report that repeats an unusual phrase would give a clue about who encountered its message. A local decision referring to the order could show a response. For the programme I would compare the schedule with the engineer’s log and date the letter against the transmission. The request for the missing ending shows that one listener wanted to hear more. People who were content with what they heard may have had little reason to write.',
    },
  },
  'field-qin': {
    title: 'The cost of a common measure',
    sections: [
      {
        title: 'A change at the district office',
        paragraphs: [
          'After the ruler of Qin brought rival states under his authority in 221 BCE, officials had to deal with records made under earlier governments. Imagine two villages owing grain to a district store. A clerk finds an account for ten measures from each. The numbers match. The vessels used to measure them might hold different quantities.',
          'A common standard offers a way to compare the obligations. It also gives the government a way to change them. If a clerk replaces every old measure with a larger one and leaves the numbers alone, households have to deliver more grain. If the clerk converts each quantity into the new unit, the written assessment changes while the amount due stays the same.',
          'This is one reason to ask how an imperial rule was put into effect. An announcement could name a standard. Someone still had to supply the objects, teach the new practice and handle disputes over older contracts. A farmer had a good reason to keep a record of the previous measure.',
        ],
        sources: [['qin', 1]],
      },
      {
        title: 'A number on a bronze vessel',
        paragraphs: [
          'The Han dynasty ladle in the Smithsonian collection gives us a later example of how an official measure might reach a local office. The inscription identifies the vessel as number nine. That small detail suggests a series. Someone making several examples could give each a name that allowed an official to trace it back to a workshop.',
          'The inscription also gives a capacity in units of weight. The museum’s translation explains it in terms of three jin and two liang. A scoop of grain and a scoop of water can fill the same space while weighing different amounts. To reproduce the stated result, a modern experimenter would need to know the material, the way the vessel was filled and the standard weight used for comparison.',
          'The gold lettering was added after casting. The surface of the object preserves evidence of several stages of work. A maker could form the vessel, a specialist could add the text and an official could check it. To establish which person verified the measure we would need a record of the working procedure.',
        ],
        sources: [['qin', 2]],
      },
    ],
    exercise: {
      title: 'The new assessment',
      rows: [
        [
          'Old register',
          'Two households each owe 10 local measures. In this model one local measure holds 3 kg of grain.',
        ],
        ['New vessel', 'One official measure holds 5 kg of the same grain.'],
        [
          'Instruction',
          'The district office wants to preserve the existing quantity owed by each household.',
        ],
      ],
      choices: [
        ['Ten official measures each.', 'That would raise the obligation from 30 kg to 50 kg.'],
        [
          'Fifteen official measures each.',
          'Multiplying the count by the ratio in the wrong direction increases the obligation.',
        ],
        [
          'Six official measures each.',
          'The old debt is 30 kg. Six lots of five preserve that quantity.',
        ],
      ],
      question: 'What should the new register show?',
      answer: 2,
      task: 'Write a conversion notice for households and a check for the official. Calculate the change in total grain collected if the office copied the old numbers without conversion. Explain why a modern test with water would leave a question about the ancient grain measure.',
      example:
        'Ten old measures at three kilograms each give thirty kilograms. Your new assessment is six official measures of five kilograms. For both households the store should collect sixty kilograms. Copying the old counts would give one hundred, forty more than before. I would keep the old and new quantities beside the date of conversion. A test with water gives the capacity of the vessel when filled in a particular way. To estimate the weight of grain it could hold, I would repeat the test with the specified grain and a consistent method of filling.',
    },
  },
  'connect-qin': {
    title: 'A public test for a private instrument',
    sections: [
      {
        title: 'How to find a bad measure',
        paragraphs: [
          'A workshop has supplied an office with a bronze measure. The inscription says what it should hold. The keeper knows the name of the workshop and the number of the vessel. A farmer who doubts the measure can ask the keeper to compare it with another example from the same series.',
          'Agreement between the two vessels would be useful evidence. They could still share the same error. If the workshop made both from a single model with the wrong capacity, a comparison between them could miss the problem. An independent reference could reveal it.',
          'Think about how far a standard has to travel. The written instruction can remain the same across many copies. The vessel can suffer damage, wear or a repair. A system for checking measures has to specify when a comparison should happen and who can challenge the result.',
        ],
        sources: [
          ['qin', 2],
          ['qin', 1],
        ],
      },
      {
        title: 'The ball above the Thames',
        paragraphs: [
          'At Greenwich in 1833 a public signal made it possible for people aboard ships to compare their clocks with a common reference. The time ball rose partway up its mast at 12:55 and went to the top at 12:58. Its fall at one o’clock provided the event observers were waiting for.',
          'The earlier movements had a practical purpose. A person with a watch could get into position and prepare to read it. Someone who treated the final rise as the signal would set the watch two minutes ahead. Everyone on the deck could then agree about the time and still be wrong by the same amount.',
          'A railway clock marked with the words “Railway Time” offered another kind of information. A traveller could see which convention the dial was intended to show. The words alone could give no assurance about the accuracy of its hands. A check against a reference and a record of when someone made it would be more useful.',
          'The bronze inscription and the clock dial both give people a public way to identify a standard. A test of the instrument itself requires another act.',
        ],
        sources: [
          ['railway-time', 3],
          ['railway-time', 2],
        ],
      },
    ],
    exercise: {
      title: 'The instant that counts',
      rows: [
        ['Signal', 'The ball reaches the top at 12:58 and drops at 13:00.'],
        ['Watch A', 'An observer set it to 13:00 when the ball reached the top.'],
        ['Watch B', 'A colleague copied A immediately. Both watches then ran at the correct rate.'],
      ],
      choices: [
        ['13:02.', 'Two minutes pass after the final rise. Both watches are two minutes fast.'],
        [
          '13:00.',
          'This would require setting the watches at the drop or correcting the earlier mistake.',
        ],
        ['12:58.', 'The watches were set to 13:00 at the earlier event.'],
      ],
      question: 'What should the two watches show when the ball drops?',
      answer: 0,
      task: 'Write a two-step procedure for setting the watches. Then design a comparable test for two bronze measures from one workshop. Identify the common source of error in each case and a way to detect it with an independent check.',
      example:
        'I would use the rise to prepare both observers and have each record a reading at the instant the ball drops. We could compare the readings with 13:00 before adjusting either clock. Copying the first watch would spread the same two-minute error. For the measures I would fill each with the same material to the agreed level and weigh the contents against a reference kept separately from the workshop. The two vessels could agree because their maker used a single faulty model. An independent weight could reveal that shared error.',
    },
  },
  'field-aqueduct': {
    title: 'The quarry beside the bridge',
    sections: [
      {
        title: 'Read the stone before the arch',
        paragraphs: [
          'Stand below the Pont du Gard and look downstream. About six hundred metres away on the left bank of the Gardon lies the Estel quarry. The people who built the aqueduct drew much of their stone from there. A short walk along the river connects a monumental crossing with a place where crews cut rock out of the ground.',
          'The quarry gives us a way to ask about the order of work. A block for the base of a pier has a different destination from one shaped to fit an arch. Cutting the stone close to its intended size could reduce the weight a crew had to move. A mistake made at the quarry could leave a block too small to fit. Leaving a little extra material would give a mason at the bridge room to adjust it.',
          'Think about the information that had to travel upstream and downstream. A crew at the bridge needed to know what was ready. A quarry worker needed to know how many blocks to prepare and which shapes to cut next. The route between them carried decisions as well as stone.',
        ],
        sources: [
          ['aqueduct', 1],
          ['aqueduct', 2],
        ],
      },
      {
        title: 'An eighteenth-century crew returns',
        paragraphs: [
          'The quarry has a second history. In the eighteenth century builders worked there again to supply the road bridge constructed alongside the Roman monument. Investigators could encounter traces of stonecutting from two projects separated by many centuries.',
          'A striking feature of the site is how similar some of the working methods appear. A tool mark that looks familiar to a Roman stoneworker might also belong to the later project. A quarry face can preserve the order of two cuts if one removes part of the other. That gives a relative sequence. To put either cut into a century, a researcher needs a dated connection.',
          'A visitor to the museum can see reconstructions of the quarry at full scale. Look at where a worker could stand and where a finished block could go. A reconstruction makes a proposed working method easier to inspect. The archaeological record has to carry the argument about which crew used it.',
        ],
        sources: [['aqueduct', 1]],
      },
    ],
    exercise: {
      title: 'Two cuts in the same rock',
      rows: [
        ['Quarry face', 'In a teaching drawing a broad cut removes part of a narrower groove.'],
        ['Road bridge', 'A dated plan from the later project identifies the broad cut by position.'],
        ['Roman bridge', 'The site guide identifies the quarry as a major source of Roman stone.'],
      ],
      choices: [
        [
          'Both marks must belong to the Roman crew.',
          'The dated plan associates the broad cut with later work at the quarry.',
        ],
        [
          'The narrow groove predates the broad cut. Its exact date remains open.',
          'The overlap establishes an order. The site has a long history of use.',
        ],
        [
          'The narrow groove proves the shape of a particular arch block.',
          'Connecting the groove with one finished block would require additional evidence.',
        ],
      ],
      question: 'Which reading is best supported?',
      answer: 1,
      task: 'Sketch the quarry face before and after the broad cut. Mark the earliest event that can be identified securely. Propose a measurement on the bridge and one in the quarry that could test whether the narrow groove relates to the ancient project.',
      example:
        'The narrow groove appears first in my sketch. The broad cut removes part of it and fits the position recorded for the road bridge project. I would measure the width and angle of blocks in the Roman masonry and compare them with the space left by the earlier cut. A close match would support the possibility that the quarry supplied blocks of that form. A later crew could have used the same dimensions. I would look for a dated deposit of abandoned stone beside the groove to narrow the period of work.',
    },
  },
  'connect-aqueduct': {
    title: 'The missing centimetres',
    sections: [
      {
        title: 'A small fall over a long distance',
        paragraphs: [
          'The Pont du Gard is high enough to make a visitor look up. The water’s journey depends on a much smaller dimension. The site guide gives an average fall of about twenty-five centimetres per kilometre along the route to Nîmes. Over a hundred metres that amounts to two and a half centimetres.',
          'A survey crew working with such a small difference needs a stable point from which to measure. If two people measure from different starting heights, the difference they report can be larger than the fall they are trying to establish. A repeated measurement from the other end can reveal an error. A second point along the route can reveal a change in slope.',
          'Now look at the water itself. A channel can have a level bed for a short distance and still carry flowing water. The surface can slope as the depth changes. A survey of the bottom gives one part of the evidence. The depth and the conditions downstream help explain the behaviour of the flow.',
        ],
        sources: [
          ['aqueduct', 1],
          ['aqueduct', 3],
        ],
      },
      {
        title: 'A street level that moved',
        paragraphs: [
          'At Mohenjo-daro people raised the walls of a drain as the street changed. A modern surveyor who measured the height of the brickwork at two points could obtain an impressive result. It might describe the difference between the surfaces of two streets at different dates. A measurement of the inside bottom of the channel would address the question of drainage more directly.',
          'Consider a drain that has a local rise. A small trickle might collect behind it. A deeper flow might cross the rise. Sediment could accumulate at the low point and change the effective shape of the channel. A worker sent to clean it would benefit from knowing where water remained after the rest of the street dried.',
          'In both cases a survey needs a reference that survives the visit. A marked stone could let a second team repeat the measurements. A drawing should also say which surface each number refers to. Otherwise two careful surveyors can appear to disagree because they measured different things.',
        ],
        sources: [['indus', 1]],
      },
    ],
    exercise: {
      title: 'Check a channel survey',
      rows: [
        ['Point A', 'The bed begins at 100.00 m in a practice survey.'],
        ['Point B', 'At 100 m along the route the bed is 99.94 m.'],
        ['Point C', 'At 200 m the bed is 99.95 m. All heights use a common reference.'],
      ],
      choices: [
        [
          'A net fall of 5 cm and a local rise of 1 cm.',
          'The bed falls 6 cm from A to B and rises 1 cm from B to C.',
        ],
        ['A steady fall of 2.5 cm in each half.', 'That would put the middle point at 99.975 m.'],
        ['A total fall of 11 cm.', 'The second segment rises. It reduces the overall fall.'],
      ],
      question: 'What does the profile show?',
      answer: 0,
      task: 'Draw the profile with an exaggerated vertical scale. Compare the overall fall per kilometre with the guide’s figure. Identify the point that needs closer inspection before anyone predicts whether water will reach C. Name two additional observations that could change the prediction.',
      example:
        'The two hundred metres lose five centimetres overall. Five lengths like this would give twenty-five centimetres per kilometre, matching the average for the Roman route. My drawing shows a low point at B and a small rise to C. I would inspect the channel between B and C for deposits and measure water depth at both points. A deeper flow could pass over a small rise. A shallow flow could leave a pool. I would also check whether the measured surface was the original bed or a later layer of sediment.',
    },
  },
  'field-rome-labour': {
    title: 'The people behind a household account',
    sections: [
      {
        title: 'A skilled worker can still be enslaved',
        paragraphs: [
          'Imagine a Roman household that needs someone to keep its accounts. The work requires skill with numbers, familiarity with the people who owe money and access to information the owner might want to keep private. A person doing that work could occupy a position of trust and still be enslaved.',
          'The owner’s power extended beyond the task. An enslaved person could be sold, separated from family or moved to a different workplace. A child born to an enslaved woman could be claimed as property by the household. A list of skilled jobs gives a historian very little information about the freedom of the people doing them.',
          'A Roman estate could also contain many enslaved people doing agricultural labour under harsh conditions. The work generated wealth for the owner. It could leave the workers with little opportunity to accumulate the money needed to buy freedom. Comparing a household clerk with a field worker raises a question about opportunity inside a system of coercion.',
        ],
        sources: [['rome-labour', 1]],
      },
      {
        title: 'Evidence of freedom in a memorial',
        paragraphs: [
          'At South Shields, the dedication to Regina calls her a freedwoman. The word tells us about a change in her legal standing. It gives us no date for the change. A person reading the inscription might imagine a long life after manumission. Regina died at thirty, and the record leaves the time she spent in each position open.',
          'A former owner could retain influence over a freed person through obligations of service and patronage. Some freed people built successful businesses. They still faced restrictions on access to public office. A description of prosperity and a description of dependence could both be true of the same person.',
          'Think about how many people entered the written record because a patron or family member could afford a memorial. A field worker who died on an estate might leave no inscription. A study based only on surviving monuments could give disproportionate attention to people who acquired wealth or had someone willing to commemorate them.',
        ],
        sources: [
          ['rome-labour', 2],
          ['rome-labour', 1],
        ],
      },
    ],
    exercise: {
      title: 'A household in three records',
      rows: [
        [
          'Work list',
          'In a classroom archive, a reader finds the name Tiro beside the job of keeping accounts.',
        ],
        [
          'Sale record',
          'A second document names Tiro as a person sold to the household. A description links the two entries.',
        ],
        ['Later stone', 'A memorial identifies the same Tiro as a freedman. It gives his age at death.'],
      ],
      choices: [
        [
          'The account keeper was free throughout his life.',
          'A skilled job supplies no guarantee of freedom. The sale record gives evidence of enslavement.',
        ],
        [
          'The person experienced enslavement and was later remembered as a freedman.',
          'Together the sale and memorial support a change in legal position.',
        ],
        [
          'Tiro bought his freedom with earnings from keeping accounts.',
          'The documents give no evidence about the terms of release or his earnings.',
        ],
      ],
      question: 'Which claim can the three records support?',
      answer: 1,
      task: 'Build a timeline with the events you can place and a gap for the change of status. Write a question about the work list that only a dated document could answer. Explain how a sample restricted to people with memorials might distort a history of labour.',
      example:
        'I place the sale before the memorial and leave the date of release open. A dated work list could show whether Tiro kept accounts before or after manumission if I also knew the date of release. I would look for a will, a record of the formal act or a letter about a payment. The memorial makes a person who achieved freedom visible. A collection of similar stones could give a misleading impression of the prospects of workers who lived and died under an owner’s control.',
    },
  },
  'connect-rome-labour': {
    title: 'A history written on the finished cloth',
    sections: [
      {
        title: 'The chain of people behind an object',
        paragraphs: [
          'A stone portrait at South Shields shows Regina with equipment for spinning. A historian can trace the work represented by those objects. Someone raised or traded the wool. Someone prepared fibre. Someone drew it out and twisted it into a thread. The monument gives us a name at one point in that chain.',
          'The inscription also identifies Regina’s relationship to Barates. A reader knows that she had been enslaved and freed. The carving gives the viewer a picture of domestic work. To connect the two, we would need to know whether Regina performed that work, when she did it and who had a claim on the result.',
          'Imagine a merchant’s account listing a shipment of cloth from a Roman workshop. It might name the person who delivered the goods. The names of spinners, weavers and people who washed the fabric could all be absent. The finished product gives a reason to ask about them.',
        ],
        sources: [
          ['rome-labour', 2],
          ['rome-labour', 1],
        ],
      },
      {
        title: 'From a cotton field to Ancoats',
        paragraphs: [
          'An engraving of spinning mills on Union Street in Manchester shows buildings that concentrated labour and machinery. The Science and Industry Museum identifies a link between the mills and cotton grown by enslaved people. A person who followed a bale back across the Atlantic would encounter a different set of records from the ones kept in a factory office.',
          'Consider the steps involved in bringing the fibre to the mill. A planter or agent could sell cotton for shipment. A broker could arrange a purchase. A manufacturer could receive and process the material. A buyer at the end of the chain might know the mill and the merchant without ever seeing the people who grew the cotton.',
          'In Britain the Factory Act of 1833 addressed working time in covered textile factories. A record of hours inside a Manchester mill can help investigate the conditions of that work. Following the cotton to its source requires another inquiry into the power of slaveholders over labour on plantations.',
          'The comparison with Roman work turns on a specific question. Which relationship does each record establish? A dedication, a purchase and a time book each preserve a different part of the history of the people who made a product possible.',
        ],
        sources: [
          ['cotton', 1],
          ['cotton', 4],
        ],
      },
    ],
    exercise: {
      title: 'The name on a shipment',
      rows: [
        [
          'Memorial',
          'Regina’s inscription identifies her as a freedwoman. The carving includes a spindle.',
        ],
        [
          'Invoice',
          'A fictional bill names a merchant and a Manchester mill. It lists cotton by weight and gives no place of origin.',
        ],
        ['Time book', 'A second record lists the hours of a spinner at the mill.'],
      ],
      choices: [
        [
          'The documents identify people associated with several kinds of work, with gaps in the history of production.',
          'The records establish status, a sale and working hours at different points.',
        ],
        [
          'The invoice identifies the person who picked the cotton.',
          'A seller’s name gives no identification of the grower.',
        ],
        [
          'The spindle establishes that Regina spun for a commercial buyer while enslaved.',
          'The portrait and inscription leave the timing and terms of any spinning open.',
        ],
      ],
      question: 'Which claim belongs in an exhibition label?',
      answer: 0,
      task: 'Draw a chain for the cotton from field to mill. Mark the point at which the invoice starts telling you something useful. Name two further sources that could connect the purchase with enslaved labour. Write one sentence about the limitations of the Roman portrait.',
      example:
        'The invoice identifies a sale between a merchant and a mill. I would try to match the weight and shipping marks with a bill of lading that gives a port and consignor. I would then look for a plantation account or testimony identifying who grew the crop and under what conditions. Even a matching shipment could contain cotton from several estates. The time book would help with the labour of the spinner. At South Shields the inscription tells us about Regina’s legal status while the image leaves the circumstances of the work open.',
    },
  },
  'field-maya-time': {
    title: 'A city remembers its rulers',
    sections: [
      {
        title: 'Reading the back of a monument',
        paragraphs: [
          'A visitor approaching a carved stone in the Great Plaza at Tikal might first recognise the figure on its broad face. The clothing, ornaments and posture invite the viewer to look at a particular person. Walk around the stone and the sides or back can offer a different kind of encounter. Long inscriptions could give names, dates and accounts of events.',
          'The Metropolitan Museum describes a group of roughly forty carved stelae and thirty accompanying altars at Tikal. Eighteen monuments bear royal portraits and historical texts. From these and related evidence, scholars have reconstructed a sequence of more than thirty rulers. A single inscription could refer to several generations. The number of monuments gives no simple count of reigns.',
          'A royal image could change as the court changed. Elaborate clothing and headgear became increasingly prominent. The broad arrangement of a ruler in relief endured. A viewer might recognise the public role of the figure even when the details of the costume had changed.',
        ],
        sources: [['maya-time', 1]],
      },
      {
        title: 'A founder remembered centuries later',
        paragraphs: [
          'The reconstructed history begins with a legendary founder in the first century CE. The earliest surviving contemporary inscription discussed by the Met is dated to 292 CE. Those two statements can fit together. A later text can preserve a tradition about a much earlier ruler.',
          'In the late fourth century the inscriptions point to the arrival of a warrior called K’ak Sih, whose name means Fire-Born. The Met associates him with Teotihuacan in central Mexico. The arrival marks a period of influence from that city. To understand what changed at Tikal, a historian could compare references to rulers before and after the event and look for changes in public images.',
          'Here the calendar gives a reader a way to order claims about the past. Imagine a monument that commemorates a ruler’s accession and names an ancestor. One date could belong to the occasion of carving. Another might refer to an event centuries earlier. Recovering both lets us ask how people at the court made a case for the legitimacy of a living ruler.',
        ],
        sources: [
          ['maya-time', 1],
          ['maya-time', 2],
        ],
      },
    ],
    exercise: {
      title: 'A reign and a commemoration',
      rows: [
        ['Earlier event', 'In a practice inscription a founder is said to have taken office in 90 CE.'],
        ['Later event', 'A second ruler is said to have taken office in 310 CE.'],
        ['Object', 'The inscription gives a dedication date equivalent to 320 CE.'],
      ],
      choices: [
        [
          'The founder’s accession, because his name appears first.',
          'Position in a text can reflect importance. It gives no measure of elapsed time.',
        ],
        [
          'The second accession, ten years before dedication.',
          'The founder’s date is 230 years earlier. The two claims have different relationships to the monument.',
        ],
        [
          'Both events, because the same carver recorded them.',
          'A single act of carving can bring together events far apart in time.',
        ],
      ],
      question: 'Which event is closest in time to the dedication?',
      answer: 1,
      task: 'Make a timeline with a separate symbol for the date of the monument and each date it reports. Write a caption that preserves the founder’s claim without treating it as contemporary testimony. Identify another source that could help establish who ruled at the earlier date.',
      example:
        'The inscription dedicated in 320 CE places the accession of a recent ruler ten years earlier. It also remembers a founder whose accession it dates to 90 CE. The first event in the story lies 230 years before the dedication. I would look for a securely dated earlier inscription naming the founder or an independent record from a neighbouring city. A second monument made in 320 by the same court could repeat the same tradition. Its value for studying the memory of the founder would be greater than its value as independent testimony about the first century.',
    },
  },
  'connect-maya-time': {
    title: 'What does it mean to be on time?',
    sections: [
      {
        title: 'Two cycles in a living community',
        paragraphs: [
          'For a farmer in the Yucatán, a date can tell people when to prepare an offering. The Smithsonian’s account describes ceremonies that recur in the same months of the Haab cycle. In the highlands of Guatemala, calendar keepers mark the beginning of another cycle of the sacred Chol Q’ij. These practices illustrate different uses of a calendar in living Maya communities.',
          'A visitor who asks how many days remain until the next ceremony needs to know which cycle people are following. A count of 260 days can return to the same sacred day while the 365-day cycle advances to another position. A person who copies both labels for an event gives a later reader more information about its place in time.',
          'Try marking two recurring events on a strip of paper. Start them together. After one turn of the shorter cycle, the longer one has yet to finish. A list of dates for one ceremony would look quite different from a list of occasions when the two fell together.',
        ],
        sources: [
          ['maya-time', 2],
          ['maya-time', 3],
        ],
      },
      {
        title: 'A clock at the station entrance',
        paragraphs: [
          'In nineteenth-century Britain a traveller could also encounter two ways of naming time. A station might use Greenwich time, while the town’s clocks still followed a local meridian. A person who understood the difference could translate a departure time into the reading of a particular watch.',
          'The railway gave people a reason to agree on a common reference. A driver and a signal operator needed to know when the other could expect a train. A shopkeeper could continue to serve local customers by a clock set to the town’s time. The words on a railway dial helped a traveller recognise the convention being used.',
          'A useful comparison begins with the action a date or time makes possible. Someone attending a ceremony wants to recognise its return. Someone meeting a train wants to arrive before a particular departure. A shared label can help both people. The consequences of choosing the wrong reference depend on the job.',
        ],
        sources: [
          ['railway-time', 1],
          ['railway-time', 2],
        ],
      },
    ],
    exercise: {
      title: 'Two calendars and two clocks',
      rows: [
        [
          'Ceremony',
          'In a practice schedule two events start together. One repeats after 260 days and the other after 365.',
        ],
        [
          'Station',
          'A town clock is six minutes behind railway time. The train leaves at 14:00 railway time.',
        ],
        ['Traveller', 'A passenger reaches the platform when the town clock reads 13:56.'],
      ],
      choices: [
        ['The passenger has four minutes to spare.', 'This treats the town reading as railway time.'],
        [
          'The passenger arrives two minutes late.',
          'Adding six minutes gives 14:02 on the railway clock.',
        ],
        [
          'The passenger arrives ten minutes early.',
          'Subtracting the offset moves the town reading in the wrong direction.',
        ],
      ],
      question: 'What happens to the passenger?',
      answer: 1,
      task: 'Give the passenger a local time for arrival five minutes before departure. Now calculate the gap between the next two ceremonies. Write an instruction for each person that names the reference and the action it supports.',
      example:
        'Five minutes before departure is 13:55 on the railway clock and 13:49 on the town clock. I would tell the passenger to reach the platform by 13:49 local time. The first sacred cycle ends after 260 days and the Haab cycle after 365, so the two next occurrences are 105 days apart. I would tell the visitor to ask the calendar keeper which ceremony they hope to attend and use the corresponding cycle. The two labels can refer to one shared starting day and still give different dates for the next event.',
    },
  },
  'field-aksum': {
    title: 'The two faces of a coin',
    sections: [
      {
        title: 'What can fit on a small surface?',
        paragraphs: [
          'A coin is a difficult place to make a public argument. The maker has room for a face, a short inscription and a few symbols. The people who receive the coin might read only one of its languages. They might judge the piece by its weight before looking at the ruler.',
          'On the gold coin of Endubis in the British Museum collection, the ruler’s head appears in profile. Two stalks of grain frame the portrait. A disc and crescent sit above it. The tiny space gives a viewer three kinds of information at once. The inscription names the ruler. The portrait gives the authority a human face. The symbols connect the ruler with a larger order.',
          'Now turn to coins issued after the conversion of Ezana in the fourth century. The cross appears in place of earlier symbols. That change allowed the court to put a sign of Christian affiliation into the hands of people making ordinary exchanges. A person who received the coin could recognise the change without having seen a royal inscription.',
        ],
        sources: [['aksum', 2]],
      },
      {
        title: 'A message in the choice of metal',
        paragraphs: [
          'The imagery also changed with the metal and value of the piece. Many gold coins bear Greek inscriptions and could travel through international markets. Copper coins could carry short Christian messages in the language of the kingdom. A ruler who wanted a message to circulate widely had a reason to put it on an object that people could obtain in everyday trade.',
          'A small piece of copper alloy from the reign of King Joel in the sixth century has a cross on its reverse. The ruler’s portrait also carries a cross on the crown. The two sides repeat the association between kingship and Christianity. Repetition helps us establish what the maker wanted to display. It gives little information about the beliefs of someone who accepted the piece as payment.',
          'To investigate reception, imagine finding a coin pierced for suspension. The hole might indicate a change in use from payment to ornament. A person could have chosen to display the portrait, the cross or the metal itself. A discovery of that kind would begin a new history of the object after it left the mint.',
        ],
        sources: [
          ['aksum', 2],
          ['aksum', 1],
        ],
      },
    ],
    exercise: {
      title: 'What changed between two issues?',
      rows: [
        [
          'Early coin',
          'Gold of Endubis, about 270–300 CE. The portrait appears with a disc and crescent.',
        ],
        [
          'Later coin',
          'Copper alloy of Joel, sixth century. A cross appears on the crown and on the reverse.',
        ],
        [
          'Additional evidence',
          'Coins associated with Ezana show the introduction of a cross in the fourth century.',
        ],
      ],
      choices: [
        [
          'Aksumite rulers had adopted Christian imagery on coins by the fourth century.',
          'The issue associated with Ezana narrows the period of change beyond what the two end points alone reveal.',
        ],
        [
          'The court adopted Christianity for the first time in the sixth century.',
          'The earlier use of the cross under Ezana places the change before Joel.',
        ],
        [
          'Every person who used a coin with a cross was a Christian.',
          'An image selected by a ruler cannot establish the beliefs of every holder.',
        ],
      ],
      question: 'Which claim uses the extra evidence well?',
      answer: 0,
      task: 'Describe the two coins for a visitor who cannot see the images. Mark one feature that changed and one that continued. Explain why comparing issues of the same metal from two reigns would improve your argument. Give one observation that might reveal a second use of a coin.',
      example:
        'A gold piece shows Endubis in profile with a disc and crescent above him. A later copper-alloy coin shows Joel with a cross on his crown and another on the reverse. Both put a ruler’s face on a portable object. The change in symbols is clear, and a comparison of two gold issues could help separate a change of reign from a difference between kinds of money. Wear around a hole at the rim might suggest suspension as an ornament. I would inspect which side faced outward before guessing what the wearer wanted others to see.',
    },
  },
  'connect-aksum': {
    title: 'What travellers carried inland',
    sections: [
      {
        title: 'The distance from port to capital',
        paragraphs: [
          'Find Adulis on the Red Sea coast and Aksum in the highlands. A merchant with a valuable load of goods still needed to cross the country between them. The route could involve a transfer from a boat to a group of carriers. A change in transport could also bring a change of owner.',
          'A gold coin is a particularly portable store of value. It can accompany a traveller or pass from one merchant to another. Its marks give a clue to the authority that issued it. A discovery far from Aksum could therefore tell us something about the reach of its money. To trace the journey we would need to know where and when the piece changed hands.',
          'A map of ports can make a kingdom look dependent on a single line of trade. The people who lived in the highlands had their own needs for land, food and animals. A merchant bringing a cargo inland had to obtain supplies along that route. Exchange at the coast could depend on a network of relationships far from it.',
        ],
        sources: [
          ['aksum', 1],
          ['aksum', 2],
        ],
      },
      {
        title: 'Cattle and gold on a southern plateau',
        paragraphs: [
          'Many centuries later, the inhabitants of Great Zimbabwe took part in a trading world linked to the Indian Ocean. A description that begins with imported goods can leave the impression that wealth arrived from elsewhere. Look first at the resources that people could draw on locally.',
          'Evidence of cattle helps explain wealth in a society where animals could provide food and support exchange. Iron tools and copper objects give us another view of local work and access to materials. Gold ornaments show that some of the metal could remain in the region. Gold from mines beyond the city could also reach coastal traders through intermediaries.',
          'A bead travelling inland and gold travelling towards the coast might pass through the same market. The two objects could have changed hands at different times. To reconstruct an exchange between particular people, a historian would want a record that put them together. The evidence for connection comes before the claim about a single transaction.',
        ],
        sources: [
          ['zimbabwe', 2],
          ['zimbabwe', 3],
        ],
      },
    ],
    exercise: {
      title: 'A route with an intermediate market',
      rows: [
        ['Find A', 'In a teaching survey a gold ornament appears at an inland settlement.'],
        ['Find B', 'An imported bead appears in a later layer of the same settlement.'],
        [
          'Market',
          'A coastal account mentions traders who exchanged beads for gold. It names no inland buyer.',
        ],
      ],
      choices: [
        [
          'The ornament and bead were exchanged for each other.',
          'The objects are from different layers. The account gives no link between these particular pieces.',
        ],
        [
          'The people at the inland settlement controlled the coastal market.',
          'Possession of a traded object gives no evidence of authority over the market.',
        ],
        [
          'The settlement had access to gold and imported goods at different times.',
          'The finds support access. The account suggests one possible connection to investigate.',
        ],
      ],
      question: 'What does the evidence support?',
      answer: 2,
      task: 'Draw two possible routes for the bead, one direct and one through another market. Identify a discovery that would favour the second. Compare what an Aksumite coin and a bead from Great Zimbabwe could tell you about the authority behind their production.',
      example:
        'One route runs from the coast directly inland. The other goes through a market where several traders divided the cargo. A dated record of a transfer at that market with the same merchant’s mark on a package would strengthen the second proposal. An Aksumite coin can carry the name and image of a ruler who issued it. A bead can reveal material, workmanship and the place it eventually reached. Without a comparable mark or a related record, I would hesitate to name the authority responsible for its production.',
    },
  },
  'build-empires': {
    title: 'The place where the route could fail',
    sections: [
      {
        title: 'Draw two kinds of height',
        paragraphs: [
          'The Pont du Gard gives a dramatic answer to a surveyor’s question. How can water get past a river valley without losing the height needed to reach a town? The stone bridge rises nearly fifty metres above the river. The channel near the top follows a gentle descent towards Nîmes.',
          'For your project, begin with a plan. Mark the spring near Uzès, the valley crossing and the city. Then draw the same journey from the side. The first drawing shows where a detour might go. The second shows whether water could reach the destination along that detour. An impressive route on a plan can fail when the ground rises above the level of the water.',
          'Use the guide’s average of twenty-five centimetres per kilometre to set up a first estimate. A forty-kilometre stretch at that rate would lose ten metres of height. The average gives you a way to check the scale of your drawing. To design a particular crossing you would still need local measurements.',
        ],
        sources: [
          ['aqueduct', 1],
          ['aqueduct', 2],
        ],
      },
      {
        title: 'Who pays for a shorter route?',
        paragraphs: [
          'Consider a community on the far side of the river. A bridge could put a water supply within reach. The expense of building the crossing might leave fewer people available to maintain the channels near the spring. A detour could avoid a large structure and require more labour over the years.',
          'The Persian road in Herodotus offers a second way to think about the cost of a crossing. A ferry could take riders across a river without a permanent bridge. That arrangement needs people and equipment at the bank when a traveller arrives. A crossing that looks cheap on a construction plan can be expensive to operate.',
          'Choose one difficult place in your route. Give each alternative a cost for construction and a second cost for service. On the plan, mark a person who benefits from the crossing and a person who must maintain it. A resident and a worker may have quite different reasons for preferring an option.',
        ],
        sources: [
          ['aqueduct', 1],
          ['royal-road', 1],
        ],
      },
    ],
    exercise: {
      title: 'Build a case for two routes',
      rows: [
        [
          'Bridge',
          'In a fictional estimate a crossing costs 120 days of labour to build and 6 days per year to maintain.',
        ],
        ['Detour', 'A longer route costs 80 days to build and 14 days per year to maintain.'],
        [
          'Survey',
          'Both routes reach the same endpoint. The detour has one section with an unmeasured height.',
        ],
      ],
      choices: [
        [
          'The detour always costs less.',
          'Its lower initial cost is followed by higher annual maintenance.',
        ],
        [
          'The two estimates match after five years.',
          'The detour saves forty days at first and costs eight more each year.',
        ],
        ['The bridge must carry twice as much water.', 'Labour estimates alone give no flow rate.'],
      ],
      question: 'Which comparison follows from the labour estimates?',
      answer: 1,
      task: 'Draw the two routes and make a table of labour costs after one, five and ten years. Give each alternative a physical risk. Write a recommendation for a council that needs to decide what to survey next. Identify the person whose work is missing from the estimate.',
      example:
        'After one year the bridge costs 126 labour days and the detour 94. After five they each cost 150. At ten years the bridge costs 180 and the detour 220. I would survey the high section of the detour first because a rise could make that route impracticable. I would also inspect the riverbank for erosion where the bridge piers would stand. The figures leave out the labour of carrying water during interruptions. A household far from a well could experience the costs of a failure long before the council paid for repairs.',
    },
  },
  'revise-empires': {
    title: 'A hearing at the fountain',
    sections: [
      {
        title: 'A complaint with a time attached',
        paragraphs: [
          'A council receives an awkward report. A fountain has plenty of water in the morning and dries up in the afternoon. A surveyor has found material deposited in the channel. The council’s first question is whether removing the deposit will restore the flow. The residents want to know when they can count on water again.',
          'Start the hearing with the time of the complaint. A permanent obstruction could restrict the amount that reaches the town at every hour. If demand rises after midday, the same restriction could cause an interruption only then. A change at the spring or a diversion further along the line could produce a similar pattern.',
          'The Roman aqueduct at Nîmes supplies a historical reference for the scale of a water project. The channel study supplies a way to reason about changing depth and flow. The hearing itself is an exercise in design. Give each witness a specific observation and a reason to prefer one explanation.',
        ],
        sources: [
          ['aqueduct', 1],
          ['aqueduct', 3],
        ],
      },
      {
        title: 'Make room for a second witness',
        paragraphs: [
          'A maintenance worker might have seen the same stretch of a channel fill with sediment twice. The worker could argue that a repair will be temporary unless the council arranges regular clearance. The example of settling pools at Mohenjo-daro offers a reason to think about where the material collects and how a worker would reach it.',
          'Ask the resident to describe the hours of interruption. Ask the worker to locate the obstruction and say how it was measured. Ask the surveyor for the bed height and water depth on each side. If two witnesses disagree, write down a prediction that separates their accounts.',
          'A decision at the hearing could authorise a short trial. Clear a small section and inspect the flow at comparable times on several days. Set a date to review the results before spending more labour on a new route. A useful recommendation tells the council what would count as a reason to change course.',
        ],
        sources: [
          ['indus', 1],
          ['aqueduct', 3],
        ],
      },
    ],
    exercise: {
      title: 'Test a claim about demand',
      rows: [
        [
          'Morning',
          'In a trial, the channel delivers 15 units an hour. Households draw 10 and the fountain runs.',
        ],
        ['Afternoon', 'Delivery remains 15 units an hour. Households draw 15 and the fountain stops.'],
        [
          'Trial repair',
          'Clearing the deposit raises delivery to 18 units an hour. The afternoon draw is still 15.',
        ],
      ],
      choices: [
        [
          'The fountain still receives nothing because the afternoon demand is unchanged.',
          'The trial raises the supply above that demand.',
        ],
        ['All eighteen units are available for the fountain.', 'Fifteen units still go to households.'],
        [
          'Three units remain per hour for the fountain if there are no other losses.',
          'The difference between delivery and household use is three.',
        ],
      ],
      question: 'What does this simple balance predict after clearance?',
      answer: 2,
      task: 'Write two short speeches for the hearing. Let one speaker favour repeated clearance and the other favour a change of route. Give each a measurement that could reverse their recommendation. Use the figures to make a provisional decision and state when you would check it.',
      example:
        'The resident says “Clearing leaves three units an hour for the fountain in the afternoon. I would reconsider if the flow dropped again within a week.” The worker replies “A deposit that returns quickly could make the longer route worthwhile. I would favour clearance if the channel stayed open after several rainstorms.” I would authorise a trial and compare morning and afternoon flow for a week. A new restriction elsewhere could leave the fountain dry even if the same volume entered the town. I would therefore record the quantity at the fountain itself as well as the upstream delivery.',
    },
  },
}
