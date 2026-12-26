import type { Study } from './types.ts'

export const studies: Study[] = [
  {
    id: 'royal-road',
    title: 'An empire by relay',
    date: 'c. 500 BCE',
    year: -500,
    place: 'Susa',
    coords: [48.26, 32.19],
    topic: 'Communication',
    lead: 'A dispatch leaves a royal court in the morning. By evening the animal carrying it needs rest. Does the message have to stop?',
    story: [
      'One route through the Achaemenid Persian Empire linked Sardis in Anatolia with Susa in present-day Iran. In Book 5 of his Histories, the Greek writer Herodotus counts stages, gives distances and notes river crossings. A ferry belongs on his map just as much as a stretch of road. Who kept boats and supplies ready?',
      'In Book 8 he tells a different story. Xerxes sends news of a setback. Riders and horses wait at intervals, and each messenger passes the dispatch to the next. Herodotus admires their speed and compares the handovers with a torch race. This account of royal communication gives us no timetable for a trader moving baggage and paying for fodder.',
      'Imagine governing a province several weeks from the king’s court. A local governor, or satrap, can act before a reply arrives. The king needs news of what the governor has done. A scribe has to turn an oral report into a letter another person can deliver. An independent official can inspect the province and send back a different account. The road helps the court compare reports as well as give orders.',
      'The Persians inherited routes from earlier powers, including the Assyrians. What matters for the empire is how the routes fit together. The road between Sardis and Susa connected a city in the west with one of several royal centres. A courier travelling to a different court would need a further route. A map of the empire that shows only the famous road leaves much of the work of government invisible.',
      'Follow Herodotus from Lydia and Phrygia to the river Halys. His account puts a guarded passage at the crossing. Beyond it he counts the stages across Cappadocia. Farther east, ferries carry travellers over rivers in the account of Matiene. A royal station could be fully supplied and still be useless to a rider on the wrong side of a river. Boats and guards belong beside horses on a list of resources.',
      'A translator’s note reveals a second difficulty. According to the translator, the manuscripts give four stages in the passage about Matiene. In the version linked here, the translator supplies thirty-four and moves a clause. The revised journey fits the total Herodotus gives. That agreement helps explain the proposed correction. It also means the total and the corrected figure cannot serve as independent checks on each other.',
      'The relay story in Book 8 assigns each rider and horse a day’s journey. Herodotus celebrates their speed in difficult weather. A historian could read that praise as evidence for the reputation of Persian messengers. To test the claim about performance, we would want departure and arrival dates for ordinary journeys, including the ones that ran late.',
    ],
    headings: {
      '3': 'The problem of distance',
      '5': 'Reconstruct a journey',
      '7': 'What a messenger can promise',
    },
    workshop: {
      title: 'Audit the stage count',
      setup:
        'The translation gives stage counts of 20, 28, 3, 15, 34 and 11. The closing total is 111. A note about the manuscripts gives a different reading for Matiene, the fifth region.',
      task: 'Add the stages using each reading. If the total is reliable, solve for the missing fifth entry. Write a catalogue note that preserves both the manuscript reading and the reason for the change.',
      hint: 'First calculate a subtotal for all the regions except Matiene. Then ask which figure is independent.',
      solution:
        'The other five regions give 77 stages. Adding 34 gives 111. Adding four gives 81. I would record “Four in the manuscripts according to the translator. Thirty-four supplied to match the total of 111.” This resolves a discrepancy in the text. A separate itinerary would help test the route itself.',
    },
    returnVisit: {
      title: 'The order in which news arrives',
      notes: [
        {
          source: 2,
          text: 'In Herodotus’s account a dispatch passes from rider to rider. A delay to one rider delays that dispatch. If two letters travel in a single bag, a late crossing delays both. A reader who receives a second letter before the first would need a clue about how they fit together.',
        },
        {
          source: 3,
          text: 'The 1981 specification for TCP assigns sequence numbers to positions in a stream of bytes. Two segments can reach the receiver in a different order from the one in which they were sent. The receiver can recognise a gap and wait for missing data before handing a continuous stream to the application.',
        },
      ],
      task: 'Let the first message contain an instruction and the second a correction. In a teaching model, the instruction arrives at noon and the correction at ten. Compare immediate delivery with holding the correction until noon. Write a rule for a receiver that must apply changes in order.',
      example:
        'I would mark the correction as received at ten and keep it pending. At noon I could apply the original instruction and then the correction. If I used the later arrival as the final instruction, the original could overwrite the correction. A sequence number helps a receiver distinguish order from arrival time. Herodotus gives us no evidence that the messengers used this particular safeguard.',
    },
    lens: 'Separate the travel time of one message from the number the network can handle in a day. Fresh horses can shorten a journey while a shortage at a single station limits the number of departures.',
    prompt:
      'Model four legs of two hours each with three ten-minute handovers. Compare a rider who needs two hours of rest halfway. List one cost the faster model hides.',
    sample:
      'The relay takes eight and a half hours. The lone rider takes ten. The savings require spare horses and workers waiting at stations, even when no dispatch arrives.',
    question:
      'Why might the speed of a royal courier exaggerate the pace of an ordinary traveller on the same road?',
    options: [
      'Court access to supplies was unevenly shared',
      'A station gave each visitor a fresh mount',
      'Couriers crossed fewer provinces on the same road',
    ],
    answer: 0,
    hints: {
      '1': 'If every traveller had the same relay service, why would a courier have a special advantage?',
      '2': 'Hold the route constant. What could an official traveller obtain at a stop that another traveller might lack?',
    },
    reason:
      'Access to a particular service matters alongside physical distance. An exceptional traveller is a poor sample of ordinary users.',
    sources: [
      {
        name: 'Herodotus · Histories 5.52, translated by G. C. Macaulay',
        url: 'https://lexundria.com/hdt/5.52/mcly',
        kind: 'Document',
        supports: [1, 5, 6],
        note: 'Locate the gates and river crossings. Which travel delays could still occur even with regularly spaced stations?',
      },
      {
        name: 'Herodotus · Histories 8.98, translated by G. C. Macaulay',
        url: 'https://lexundria.com/hdt/8.98/mcly',
        kind: 'Document',
        supports: [2, 7],
        note: 'Start with the news Xerxes wants carried. Separate the handover procedure from the narrator’s praise for the service.',
      },
      {
        name: 'OpenStax · World History 1, §4.3 · The Persian Empire',
        url: 'https://openstax.org/books/world-history-volume-1/pages/4-3-the-persian-empire',
        kind: 'Overview',
        note: 'Find Sardis and Susa in the account of the empire. How does the royal road fit into a larger system of provincial rule?',
        supports: [3, 4],
      },
    ],
  },
  {
    id: 'athens',
    title: 'Who counted in Athens?',
    date: '5th century BCE',
    year: -450,
    place: 'Athens',
    coords: [23.73, 37.97],
    topic: 'Political institutions',
    lead: 'A show of hands can be counted perfectly and still exclude most people in the city.',
    story: [
      'In fifth-century BCE Athens, adult male citizens could attend the Assembly and vote on public business. Other bodies did different work. Jurors heard cases and many offices were assigned by lot. A later text, the Athenian Constitution, credits Pericles with introducing pay for jury service. That is a claim about juries. It would take separate evidence to date payment for attending the Assembly.',
      'Women, enslaved people and resident foreigners had no Assembly vote. Even among eligible citizens, distance and wages lost by leaving work could affect attendance. A public record that the people decided something invites three questions. Who was eligible? Who turned up? Who actually voted?',
      'A citizen hearing a proposal for war could have a direct part in deciding it. The Assembly also approved treaties. To grasp the reach of that power, imagine a treaty governing access to a harbour. A resident foreign merchant could have a great deal at stake. The people most affected by a decision and the people entitled to vote on it could be quite different groups.',
      'The institutions had a history. Around the end of the sixth century BCE, Cleisthenes drew on support from local communities called demes. Reforms gave citizens from different parts of Attica a place in a common political structure. A citizen’s local identity mattered in a city whose decisions could affect people well beyond its centre. The boundaries of citizenship determined who could take part in this system.',
      'A motion, a court case and a year of public service each called for a different kind of participation. The Council of Five Hundred handled business between meetings. Selection by lot gave many citizens a chance to serve. The Assembly brought citizens together to decide public questions. Jurors heard disputes and interpreted laws. A tally of people serving on the Council cannot give the turnout at a particular meeting.',
      'The Athenian Constitution describes a change in the balance of power. It credits Ephialtes with taking functions from the Areopagus, a council of former officeholders, and assigning powers to the Council of Five Hundred, the Assembly and the courts. A reader following the history of democracy should ask which body gained each responsibility. A change in the powers of a court could matter even if the list of citizens stayed the same.',
      'Part 27 tells a story about the rivalry between Cimon and Pericles. Cimon could offer food from his own resources. According to the author, Pericles used public money to pay jurors. The proposed motive is competition for popular support. A payment could also make it easier for someone who depended on daily earnings to serve. That second argument concerns the effect of the payment. It needs evidence about who actually took part.',
    ],
    headings: {
      '3': 'A decision in a public meeting',
      '5': 'Which body acted?',
      '7': 'The price of a day in court',
    },
    workshop: {
      title: 'Who can spare the day?',
      setup:
        'In a fictional model, service costs a worker four units in lost earnings and one in travel. A second citizen loses no earnings and pays one for travel. Each can absorb at most two units of cost. The public payment is three units per day.',
      task: 'Calculate the cost to each person before and after payment. Now double the travel cost. Explain why the result cannot give us the historical composition of a jury.',
      hint: 'Deduct the payment from each person’s total cost. A payment larger than the cost leaves a net gain.',
      solution:
        'Initially the costs are five and one. With payment they become two and a net gain of two. Both could serve under the assumed limit. With travel costing two, the first person now faces a net cost of three and the second a net gain of one. I would need evidence about earnings, journeys and other obligations to apply the model to Athens.',
    },
    returnVisit: {
      title: 'A right and a chance to use it',
      notes: [
        {
          source: 2,
          text: 'In Athens, participation in the Assembly depended on membership of the citizen body. A person excluded by the rule would never appear among absent citizens. To measure the reach of a decision, a historian would need to reconstruct the wider population as well as the people present.',
        },
        {
          source: 2,
          text: 'In Florida in September 1920, Mary McLeod Bethune organised a registration drive for Black women despite threats from the Ku Klux Klan. A record of successful registrations might show the work of the organisers. It could miss those who were prevented from registering. A constitutional protection and the conditions of using it require separate evidence.',
        },
      ],
      task: 'Compare two fictional tallies. In A, 200 of 1,000 residents are eligible and 120 vote. In B, 600 of 1,000 are eligible and 240 vote. Rank the two by turnout among eligible people, then by the share of residents who voted. Explain which historical information is still missing.',
      example:
        'A has 60% turnout among eligible people and B has 40%. The share of all residents is 12% in A and 24% in B. I would report both ratios and ask how eligibility was defined in each place. The figures illustrate the effect of a denominator. They cannot describe the rules of an ancient city or the intimidation faced during a registration campaign.',
    },
    lens: 'Before evaluating a voting system, define its population. A fair lottery among registered people cannot correct exclusions in the register or guarantee attendance after selection.',
    prompt:
      'In an imagined town of 1,000 adults, 250 are eligible. All 150 attendees vote and 90 support a motion. Calculate support among voters, eligible adults and all adults. What would an abstention change?',
    sample:
      'The recorded yes votes represent 60% of voters, 36% of eligible adults and 9% of all adults. If one opponent instead abstained, the yes share of votes cast would rise to 90/149, about 60.4%. The other two shares would stay fixed.',
    question:
      'Which denominator tells us whether a majority of votes cast in the Assembly were in favour?',
    options: [
      'All eligible citizens, including absentees',
      'All attendees who voted',
      'All adult residents of the city',
    ],
    answer: 1,
    hints: {
      '0': 'That would measure support among eligible citizens. Which people actually cast a vote?',
      '2': 'This larger group matters when discussing exclusion. How does it differ from the group whose decision is recorded?',
    },
    reason:
      'The denominator must match the question. A different denominator can illuminate exclusion without changing the recorded result.',
    sources: [
      {
        name: 'Athenian Constitution · Part 27, translated by F. G. Kenyon (MIT)',
        url: 'https://classics.mit.edu/Aristotle/athenian_const.2.2.html',
        kind: 'Document',
        supports: [1, 5, 6, 7],
        note: 'In part 27, identify the action attributed to Pericles. Distinguish the author’s account of his motives from evidence for the payment itself.',
      },
      {
        name: 'OpenStax · World History 1, §6.2 · Ancient Greece',
        url: 'https://openstax.org/books/world-history-volume-1/pages/6-2-ancient-greece',
        kind: 'Overview',
        supports: [2, 3, 4, 5],
        note: 'Read the section on Athenian democracy after Solon and Cleisthenes. Check which body made decisions and whose exclusion an attendance figure would hide.',
      },
    ],
  },
  {
    id: 'ashoka',
    title: 'A ruler speaks in several scripts',
    date: '3rd century BCE',
    year: -250,
    place: 'Mauryan South Asia',
    coords: [85.14, 25.61],
    topic: 'Language & government',
    lead: 'A message carved into a rock cannot be carried from village to village. Why would a ruler choose stone?',
    story: [
      'In Major Rock Edict XIII, the Mauryan ruler Ashoka describes the conquest of Kalinga, regrets killing and deportation, and recognises the suffering of people who lost relatives. Read on. In the same edict the ruler reminds forest communities of his power to punish. What kind of peace can a king announce while keeping that threat?',
      'Other inscriptions travelled across languages as well as territory. At Kandahar, in what is now Afghanistan, one inscription presents a royal message in both Greek and Aramaic. It is a separate text. Language choice tells us something about the audiences the court imagined. Hearing, interpreting and accepting a proclamation were further steps.',
      'In the translation of Edict XIII the ruler calls himself Piyadasi. He dates the conquest of Kalinga to eight years after his coronation. The text gives figures for people killed and deported. These are numbers the king chose to publish. Before using them to estimate losses, ask who counted the people, how the count was made and whether the groups in the report overlap.',
      'Read past the figures. The inscription follows the consequences of conquest into households and communities. A person could survive and still lose relatives, friends or teachers. The passage gives a way to discuss the cost of war that a count of deaths alone would miss. It also raises a question about the speaker. What would the account look like if a family forced to leave Kalinga had written it?',
      'Kandahar had a history of contact with Greek-speaking settlers and rulers before it came under Mauryan control. Two inscriptions associated with Ashoka survive from this setting. One uses Greek. The other uses both Greek and Aramaic. A bilingual text gives a reader the chance to compare how a message travels between languages. That comparison requires identifying which text is on the stone.',
      'The account of the Kandahar inscription links royal conduct to changes in the behaviour of other people. It reports a change among hunters and fishers associated with the king. A claim about a ruler’s own actions and a claim about what his subjects did call for different checks. An account of actual deliveries to a royal household could put part of the proclamation to a test.',
      'The Mauryan state had officials concerned with roads, taxation and the movement of resources. The historical account describes wells, rest houses and travelling magistrates under Ashoka. Each offers a way to ask how government reached distant communities. A message about care for travellers could be read alongside the remains of a well. Dating the structure and identifying who maintained it would help establish the relationship.',
    ],
    headings: {
      '3': 'The cost of conquest',
      '5': 'A message for different readers',
      '7': 'From an order to a visit',
    },
    workshop: {
      title: 'Read a royal number',
      setup:
        'Edict XIII gives 150,000 deported and 100,000 killed in the conquest, with additional deaths mentioned separately. A museum spreadsheet adds the two figures and labels the result “total deaths”.',
      task: 'Write a replacement label. Give the ratio of reported deportations to reported deaths in the two numbered categories. Identify one assumption required before adding them as counts of distinct people.',
      hint: 'Separate the king’s wording from the museum’s calculation. Ask whether a person could appear in more than one category.',
      solution:
        'The two reported figures have a ratio of three to two. I would label the entries “Deported according to the edict” and “Killed according to the edict”. Adding them as a count of distinct people would require disjoint categories. The text also mentions other deaths. A full death toll would require other evidence.',
    },
    returnVisit: {
      title: 'How far did a message reach?',
      notes: [
        {
          source: 2,
          text: 'A bilingual inscription can be available to a traveller while remaining difficult to read. An interpreter might explain it aloud to several people. The stone can survive for centuries, but an exchange beside it may disappear almost immediately. A historian looking for evidence of reception has to consider both kinds of trace.',
        },
        {
          source: 1,
          text: 'The National Science and Media Museum identifies the 2LO transmitter in London with the BBC’s early broadcasts. A transmitter could send a voice to many places at once. Listeners needed a working set, adequate reception and a reason to tune in at the right moment. Several people might listen together. A licence statistic records a different event from listening.',
        },
      ],
      task: 'Prepare a three-row table for each message. Give one observation that would support availability, one for understanding and one for agreement. Add a case in which a message reached its audience but failed to persuade.',
      example:
        'For a rock inscription I would record its location, a local paraphrase and evidence of an action consistent with its instruction. A paraphrase could also be critical. For a broadcast I would compare the transmission schedule, a listener’s description and a letter responding to the argument. A listener who quotes a speaker accurately in order to object demonstrates understanding and disagreement.',
    },
    lens: 'A public notice has a medium, an intended audience and a route to actual readers. Translation and accessibility affect who can act on the same instruction.',
    prompt:
      'Design a field survey to test whether a proclamation could reach travellers. Pick two observations about location and one about language.',
    sample:
      'Record distance to a route and visibility from it. Compare the script with other local writing. Even a prominent, legible message gives no direct count of those who agreed.',
    question: 'Which evidence would best show how people received one of Ashoka’s edicts?',
    options: [
      'Another copy commissioned by the court',
      'A local letter describing how people responded',
      'A survey of the traffic past a pillar',
    ],
    answer: 1,
    hints: {
      '0': 'A new copy traces the reach of an order. Does it record what anyone made of it?',
      '2': 'Traffic estimates how many might encounter the message. Look for evidence of interpretation or action.',
    },
    reason:
      'A response records a reader’s action or view. More official copies strengthen evidence of distribution.',
    sources: [
      {
        name: 'Ashoka · Major Rock Edict XIII, translated by S. Dhammika',
        url: 'https://www.livius.org/sources/content/ashoka-s-rock-edicts',
        kind: 'Document',
        supports: [1, 3, 4],
        note: 'Find [13] and follow the shift in audience from those affected by conquest to people in the forests. Treat the casualty totals as royal claims.',
      },
      {
        name: 'Livius · Alexandria in Arachosia (Kandahar)',
        url: 'https://www.livius.org/articles/place/alexandria-in-arachosia-kandahar',
        kind: 'Overview',
        supports: [2, 5, 6],
        note: 'Find the reference to the two inscriptions under Mauryan rule. Note which is bilingual and avoid treating every edict as a copy of the same message.',
      },
      {
        name: 'OpenStax · World History 1, §5.4 · Vedic India to the Fall of the Maurya Empire',
        url: 'https://openstax.org/books/world-history-volume-1/pages/5-4-vedic-india-to-the-fall-of-the-maurya-empire',
        kind: 'Overview',
        note: 'Use the Mauryan section to place Kalinga in the sequence of conquests. Compare a modern explanation of the war with the ruler’s account.',
        supports: [7],
      },
    ],
  },
  {
    id: 'qin',
    title: 'What a standard can do',
    date: '221 BCE',
    year: -221,
    place: 'Xianyang',
    coords: [108.7, 34.33],
    topic: 'Standards',
    lead: 'Two officials record a cartload as ten measures. A merchant asks to see their weights.',
    story: [
      'In 221 BCE the ruler of Qin completed the conquest of rival states and assumed the title of First Emperor. Imperial initiatives promoted common standards for measures, coinage and written forms. These measures helped officials communicate, collect resources and move supplies across formerly separate jurisdictions.',
      'Consider a later piece of evidence. A bronze ladle in the Smithsonian teaching collection carries an inscription referring to a government measure. It belongs to the Han dynasty, which followed the Qin. It shows how a standard could be attached to a utensil. It cannot prove that a village market adopted the Qin standard in 221 BCE.',
      'A decree can travel faster than replacement weights. A workshop might use an older measure for years. To find uneven adoption, compare dated objects from different places and measure their actual capacities.',
      'Before 221 BCE, several states competed for land, labour and political control. Qin rulers recruited advisers from rival territories and appointed officials to administer their lands. The military victories of Ying Zheng brought the competing states under one ruler. The new imperial government then faced a practical problem. A report from a distant district would be useful only if a reader at the capital could interpret the figures and the writing.',
      'A common coin could simplify payment between regions. A common measure could make grain assessments comparable. A shared written form could help an official recognise a place or an instruction in a report. These changes could also make it easier for the court to demand resources. The person delivering grain and the official assessing it might value the same standard for very different reasons.',
      'Look at the Han ladle from the Smithsonian. Its handle curves upwards and ends in a dragon’s head. The inscription appears in two columns, with a bird at the top of each. A reader can see the words alongside the object that is supposed to meet the standard. Compare that with a written rule kept in an office far away from the market.',
      'The translated inscription names the magistrate of Chang’an, a workshop and a numbered vessel. It also specifies a weight in jin and liang. Those details give a researcher several ways to investigate the object. A second vessel from the same workshop could be compared with it. A measurement of capacity would also require knowing what was weighed and how the vessel was filled.',
      'The Qin dynasty fell soon after the First Emperor’s death. Han rulers inherited aspects of its administrative system. This helps explain why a later object belongs in a history of standards. The inscription is evidence for a particular Han commission. To trace continuity across the change of regime, we would need dated measures and documents from both sides of that change.',
    ],
    headings: {
      '4': 'The moment of unification',
      '6': 'Read the handle',
      '8': 'A standard can outlive a dynasty',
    },
    workshop: {
      title: 'Test a measuring vessel',
      setup:
        'A workshop produces two fictional ladles labelled for 500 g of grain. A trial with the same grain gives three readings for each. Ladle A yields 494, 496 and 495 g. Ladle B yields 505, 495 and 500 g.',
      task: 'Compare both averages and ranges. Decide which ladle is closer to the target on average and which is more consistent in these trials. Propose a fair next test.',
      hint: 'For each ladle subtract the smallest reading from the largest. A mean can hide variation.',
      solution:
        'A averages 495 g with a range of 2 g. B averages 500 g with a range of 10 g. B is closer on average, while A varies less in this sample. I would repeat the trials with a fixed filling method, swap operators and check the scale against a reference weight. An inscription gives a target. A test gives evidence about performance.',
    },
    returnVisit: {
      title: 'Changing the unit while people still use it',
      notes: [
        {
          source: 2,
          text: 'The Han ladle names an authority and a workshop. An older vessel might still be in use nearby. A clerk copying just the amount into a ledger could make a delivery look short by applying the wrong convention. A dated object with an inscription helps a later reader reconstruct the choice.',
        },
        {
          source: 2,
          text: 'In nineteenth-century Britain, a clock marked “Railway Time” could show a different reading from a public clock using local time. A change in railway practice could precede a town’s adoption of the same standard. A ticket and a local appointment might refer to the same moment with different numbers.',
        },
      ],
      task: 'Use a fictional station where local time is eight minutes behind railway time. A train leaves at 10:00 railway time. A porter records a parcel at 09:55 local time. Decide whether it arrived before departure. Then give a parallel example with the old and new measures in the lesson.',
      example:
        'At 09:55 local time the railway clock reads 10:03, so the parcel is late. A delivery of 200 new measures would equal 210 old measures under the lesson’s rule. For either record I would keep the original number, place, date and convention alongside the converted value. Without the convention I would preserve both possibilities.',
    },
    lens: 'Adoption and specification are different stages. To test compatibility, collect objects from more than one location and measure what they actually do, including wear and local variation.',
    prompt:
      'A new unit equals 1.05 old units. A ledger says 200 units with no date. Give both possible quantities in old units and design a safer record.',
    sample:
      'The entry could mean 200 or 210 old units. Keep the original quantity, unit version, place, date and conversion used. Mark the version unknown until evidence resolves it.',
    question: 'What would best establish that Qin measurement reforms reached distant markets?',
    options: [
      'Compare dated market weights across provinces',
      'Read the imperial order specifying the new units',
      'Examine the standards stored in the capital',
    ],
    answer: 0,
    hints: {
      '1': 'An order tells you the official goal. How could you test compliance outside the court?',
      '2': 'Central standards give you a reference value. Where must you look to see how far it travelled?',
    },
    reason:
      'Distributed artefacts can show the degree of adoption. A decree alone records an intention.',
    sources: [
      {
        name: 'OpenStax · World History 1, §5.1 · Ancient China',
        url: 'https://openstax.org/books/world-history-volume-1/pages/5-1-ancient-china',
        kind: 'Overview',
        supports: [1, 4, 5, 8],
        note: 'Find Ying Zheng’s conquests and the reforms associated with the First Emperor. Separate the geographical scope of his rule from evidence of local compliance.',
      },
      {
        name: 'Smithsonian National Museum of Asian Art · Han ladle, RLS1997.48.827',
        url: 'https://asia.si.edu/education/educator-resources/teaching-china-with-the-smithsonian/explore-by-object/ladle/',
        kind: 'Object',
        supports: [2, 6, 7, 8],
        note: 'Read the inscription and date together. Which details come from the characters on the vessel? Which come from the museum’s explanation of earlier standards?',
      },
    ],
  },
  {
    id: 'aqueduct',
    title: 'How water crossed a valley',
    date: '1st century CE',
    year: 50,
    place: 'Pont du Gard',
    coords: [4.535, 43.947],
    topic: 'Civil engineering',
    lead: 'From the riverbank the top of the Pont du Gard looks almost level. Water in the channel above had a long way to go and very little height to spend.',
    story: [
      'Roman builders carried spring water from near Uzès about 50 kilometres towards Nîmes in southern Gaul. The Pont du Gard site guide gives an average fall of about 25 centimetres per kilometre. At the Gardon valley, three tiers of arches held the water channel high enough to continue on the other side. The bridge occupied only a small part of the route.',
      'Gravity supplied the energy. Surveyors needed a route with a gentle overall descent, builders needed stable supports and workers had to clear deposits and repair leaks. The spectacular bridge survives better than the daily labour of maintenance. A city receiving water still had to decide how to distribute it among different users.',
      'Try a different sketch from the opening film. Draw a short section with a level bed and water deeper at the entrance than at the exit. Water can flow across this stretch as its depth changes. The film assumes uniform flow in a constant channel, where depth and speed stay the same along the route.',
      'In the first century CE, Nîmes was a growing Roman city known as Nemausus. Water helped run fountains and baths and reached some wealthy homes. A visitor could see evidence of the city’s prosperity in a public fountain. A resident would have a different question. How far did someone have to carry water from that fountain to the place where it was used?',
      'At the spring, the first engineering decision was about height. The water had to start high enough to reach its destination after passing through a long channel. At a valley, builders could follow the contours and take a longer route. They could also carry the channel across on a bridge. Each choice changes the length of the channel, the amount of masonry and the work of inspection.',
      'Look up from the bed of the Gardon. The structure rises to nearly 49 metres. The water travelled near the top. The height of the bridge measures the obstacle the builders crossed. The much smaller fall along the route measures a change in the channel’s elevation. Confusing the two would give a very steep slope for water that was meant to travel gently towards the city.',
      'The site guide gives six arches on the lowest tier, eleven on the next and originally forty-seven on the upper tier. Repeating a form can simplify construction. The largest gaps still require attention to the river below. In a stone arch, the weight of the masonry presses neighbouring stones together. The supports must resist the outward push at the foot of the arch as well as the vertical load.',
      'The site guide describes centuries of water supply. Over that time the channel could accumulate deposits, lose water and need repair. A historian using the surviving bridge to tell this story should follow the quieter parts of the route. A change in the cross-section can matter to the service even if every visible arch remains standing.',
    ],
    headings: {
      '4': 'A city at the far end of the channel',
      '6': 'What the arches support',
      '8': 'A bridge that outlasted its task',
    },
    workshop: {
      title: 'Compare two possible routes',
      setup:
        'A fictional spring stands 12 m above the intended arrival point. Route A is 48 km long and crosses a valley on a bridge. Route B takes a 60 km detour. Both end at the same point. A surveyor has an uncertainty of 2 cm at each end of a 200 m segment.',
      task: 'Find the mean drop per kilometre and the expected drop over 200 m for each route. Explain why a single reading at each end could give a poor local test.',
      hint: 'Express both means in centimetres per kilometre. The difference between two readings can be wrong by the sum of their error limits.',
      solution:
        'A gives 25 cm per kilometre, or 5 cm over 200 m. B gives 20 cm per kilometre, or 4 cm. Opposite errors at the two ends could change a measured difference by 4 cm. That is the whole predicted drop on B. I would repeat the observations from a common reference and measure intervening points.',
    },
    returnVisit: {
      title: 'What an average leaves out',
      notes: [
        {
          source: 1,
          text: 'The average fall reported for the aqueduct is a property of the whole route. It gives a starting point for a local survey. At a particular crossing, the height of the water surface, the shape of the channel and the state of its bed all matter to the flow.',
        },
        {
          source: 1,
          text: 'In a street at Mohenjo-daro, the top of a drain could have been raised while the old bed remained in use. A small pool could collect sand. A surveyor who traced the visible cover would miss the shape of the path taken by the water.',
        },
      ],
      task: 'In the survey lab, set a 50 km route first to 12 m of fall and then to 6 m. Compare the predicted drops over 200 m. Now suppose a drain drops 3 cm along the same length but has a 4 cm rise halfway. Name three measurements that could tell you more.',
      example:
        'The model gives 4.8 cm and 2.4 cm over 200 m. The 3 cm net drop in the drain leaves room for a rise somewhere along it. I would measure bed elevations at intermediate points, water depth before the rise and the thickness of deposits. Those measurements would help me assess a local obstruction. I would still need information about entering and leaving flows.',
    },
    lens: 'Dividing total fall by route length gives an average slope. Local gradients can vary widely. Flow also depends on water depth, channel shape and friction. The lab measures fall and illustrates construction without predicting a discharge.',
    prompt:
      'For the lab, use a rounded total fall of 12 metres over 50 kilometres. What fall would that imply over 200 metres? Compare it with the site guide’s 25 cm per kilometre. Why survey that stretch separately?',
    sample:
      '12 ÷ 50 = 0.24 m per kilometre. A 200 m reach loses 4.8 cm at that rate, against 5 cm using the guide’s average. Rounding the inputs changes the estimate. Neither average tells us the local gradient.',
    question: 'What was the engineering purpose of the high arcade at the Pont du Gard?',
    options: [
      'Build water pressure by dropping to the riverbed',
      'Store a reserve of water above the river',
      'Preserve the channel’s elevation across a valley',
    ],
    answer: 2,
    hints: {
      '0': 'Look at where the water travelled on the bridge. Would a deep dip require an open channel or a closed pipe?',
      '1': 'A reservoir needs capacity and a way to hold back the flow. Trace the long, narrow channel across the structure.',
    },
    reason:
      'The bridge supports a gently descending channel. The river below is a geographical obstacle along this route.',
    sources: [
      {
        name: 'Pont du Gard · The monument',
        url: 'https://pontdugard.fr/en/discover/monument',
        kind: 'Overview',
        supports: [1, 2, 4, 5, 6, 7, 8],
        note: 'Find Uzès and the mean gradient. Check the units carefully. The height of the arcade and the fall along the watercourse are different measurements.',
      },
      {
        name: 'UNESCO · Pont du Gard (Roman Aqueduct)',
        url: 'https://whc.unesco.org/en/list/344/',
        kind: 'Overview',
        supports: [1, 6],
        note: 'Read the bridge description and sketch its tiers. Which measurements describe the crossing alone?',
      },
      {
        name: 'Caltech · Surface Profiles for Steady Channel Flow, §3.3 (PDF)',
        url: 'https://www.its.caltech.edu/~ce112/chapter3text.pdf#page=5',
        kind: 'Method',
        supports: [3],
        note: 'Read §3.3 on p. 5. Compare H2 and H3 under “Horizontal” in table 3.1 on p. 7. How can water depth change along a level stretch?',
      },
    ],
  },
  {
    id: 'rome-labour',
    title: 'The labour a monument conceals',
    date: '2nd century CE',
    year: 150,
    place: 'Rome and South Shields',
    coords: [-1.43, 54.99],
    topic: 'Slavery & work',
    lead: 'A dedication names the person who paid for a building. Does that tell us who built it?',
    story: [
      'The Roman economy depended heavily on enslaved labour alongside free, paid and other forms of work. Enslaved people worked in households, agriculture, mines, workshops and administration. Circumstances varied greatly. The common feature was the power of an owner to control another person, including through sale and violence.',
      'What can one dedication reveal? At South Shields in Roman Britain, Barates of Palmyra commemorated Regina, identifying her in Latin as his freedwoman and wife. The monument also bears a Palmyrene inscription. Her legal status appears in a record someone else commissioned. We cannot recover from it her view of the relationship, her daily tasks or the terms on which the stonecutter worked.',
      'A Roman slave market could bring together people from very different backgrounds. War and capture supplied some of the people sold into slavery. Kidnapping, piracy and the abandonment of infants could also lead to enslavement. A child born to an enslaved woman could inherit her status. A count of people taken in battle therefore captures only one part of the history of Roman slavery.',
      'The same task could be performed under different conditions. Consider someone working with wool. A person in a household might spin for its own use. Another might work under an owner’s orders. A third might sell thread. The ability to decide where to live, whether to leave a workplace and who could keep the product of a day’s work mattered as much as the activity itself.',
      'The formal release of someone from slavery is called manumission. In Rome it could take place through a legal procedure or a will. Some people accumulated money with which to buy freedom. The possibility depended on what the owner allowed them to retain. Even after release, a freed person could owe obligations to a former owner as a client. Freedom changed a person’s position without necessarily ending every earlier relationship.',
      'Read the two texts on Regina’s monument separately. The Latin identifies her people, gives her age as thirty and describes her relationship to Barates. The shorter Palmyrene inscription also mentions her status as a freedwoman. Someone reading only the second would miss the recorded age. The two versions belong to the same monument. Agreement between them is different from confirmation by an independent witness.',
      'The description of the monument identifies a distaff, a spindle and a basket containing wool. These objects tell us how the person who commissioned the image chose to present Regina. They could refer to work she did, a household ideal or both. To distinguish those possibilities, compare other portraits and look for a separate record of her activities. Treat a person’s legal status and the story told about her as different questions.',
    ],
    headings: {
      '3': 'How someone became enslaved',
      '5': 'What changed with freedom?',
      '7': 'What a portrait can show',
    },
    workshop: {
      title: 'Write two labels for one stone',
      setup:
        'A catalogue lists the following details. The Latin inscription names Regina, describes her as a freedwoman and wife and gives an age. A seated figure holds spinning implements. The shorter Palmyrene text names her as a freedwoman.',
      task: 'Draft a label restricted to the Palmyrene wording and a second using the whole monument. Identify a claim about work that neither can establish alone.',
      hint: 'Keep the inscription and the carved scene in separate columns while deciding which details to include.',
      solution:
        'The shorter text commemorates Regina as the freedwoman of Barates. The fuller label can add that the Latin calls her his wife and gives her age as thirty. The image associates her with spinning. I would leave out a claim that she earned money spinning wool. That would require evidence about work and payment beyond the portrait.',
    },
    returnVisit: {
      title: 'From the finished object to the worker',
      notes: [
        {
          source: 2,
          text: 'Regina’s memorial preserves a named relationship of slavery and freedom. The person who carved the stone remains unknown. Recovering that person’s working conditions would require a different kind of record, perhaps an account of a workshop or a contract.',
        },
        {
          source: 1,
          text: 'A view of spinning mills in Ancoats, Manchester, around 1830 shows industrial buildings. The Science and Industry Museum identifies the dependence of those mills on cotton grown by enslaved people. A visitor standing in front of the buildings could miss the work that supplied the fibre.',
        },
      ],
      task: 'Trace each object backwards in three steps. For the memorial, start with the inscription. For the textile, start with a piece of cloth. Mark the point at which a claim about coerced labour becomes supportable and a point where it would need more evidence.',
      example:
        'I would trace the inscription through carving, delivery of stone and quarrying. The named relationship concerns Regina. It leaves the quarry worker’s status open. For cloth I would follow weaving, spinning and the supply of raw cotton. The museum identifies a connection between the Ancoats mills and enslaved growers. To trace one surviving cloth to a plantation I would still need its production and purchase records.',
    },
    lens: 'A diagram of organisations can make a sponsor look like the sole creator. Draw a second diagram of tasks and decisions, identifying where the evidence cannot distinguish employment from coercion.',
    prompt:
      'For a hypothetical inscription naming a donor and an architect, draft a caption that acknowledges unknown labour without inventing a workforce.',
    sample:
      'The donor and architect are named. Quarrying, carriage and construction required other workers. Roman building drew on several labour arrangements, but this inscription does not establish the status of these crews.',
    question: 'Which statement is safest about an unnamed worker in a Roman workshop?',
    options: [
      'A skilled artisan was legally free',
      'Occupation alone cannot determine legal status',
      'Working for a workshop owner meant enslavement',
    ],
    answer: 1,
    hints: {
      '0': 'Training and ownership could coexist. What record might name both a craft and a legal relationship?',
      '2': 'A person working for someone else might also have been hired. What evidence distinguishes the arrangements?',
    },
    reason:
      'Enslaved and free people performed overlapping kinds of work. A claim about an individual needs more specific evidence.',
    sources: [
      {
        name: 'OpenStax · World History 1, §7.2 · Slavery in the Roman Empire',
        url: 'https://openstax.org/books/world-history-volume-1/pages/7-2-slavery-in-the-roman-empire',
        kind: 'Overview',
        supports: [1, 3, 4, 5],
        note: 'Compare work in households and other settings. Which claims describe a legal condition and which depend on a person’s occupation?',
      },
      {
        name: 'Roman Inscriptions of Britain · Regina’s memorial, RIB 1065',
        url: 'https://romaninscriptionsofbritain.org/inscriptions/1065',
        kind: 'Document',
        supports: [2, 6, 7],
        note: 'Compare the translation, commentary and the two languages on the monument. Separate the words of commemoration from later inferences about the people.',
      },
    ],
  },
  {
    id: 'maya-time',
    title: 'Counting days in Maya cities',
    date: 'c. 250 – 500 CE',
    year: 350,
    place: 'Tikal',
    coords: [-89.62, 17.22],
    topic: 'Calendars',
    lead: 'A long inscription can place a ruler’s accession within a much larger sequence of days. How would you check the date without knowing the name of the ruler?',
    story: [
      'At Tikal in present-day Guatemala, a monument called Stela 29 carries a date scholars correlate with 292 CE and a portrait thought to show a ruler. The sculptor did not carve “292 CE”. To turn an inscription into that label we need both an understanding of Maya units and a way to align two calendars.',
      'A 260-day ritual cycle and a 365-day calendar return to the same pairing after 18,980 days. Check by multiplying 260 by 73 and 365 by 52. This Calendar Round repeats. The Long Count can distinguish events separated by an entire round by counting from a reference point.',
      'Twenty days form a winal, also written uinal. Eighteen winals form a tun of 360 days. Twenty tuns make a k’atun. A single change in multiplier matters. Maya communities today maintain living calendar traditions whose practices vary by place.',
      'Tikal had inscriptions before the date preserved on Stela 29. The question is what those inscriptions refer to. An account can be written long after the event it describes. A date made near the time of an event offers a different kind of evidence. The Met distinguishes early writing at Tikal from the first surviving inscription contemporary with the history it records.',
      'The image on Stela 29 shows a richly dressed figure in profile. Other monuments at Tikal combine portraits with historical texts. Scholars can put dated inscriptions in sequence and compare the names and events recorded on them. A sequence of royal monuments helps reconstruct a dynastic history. A farmer’s year or a dispute between neighbours could escape that record entirely.',
      'The Tzolk’in combines a cycle of thirteen numbers with twenty day names. A particular number and name return together after 260 days. The Haab has eighteen groups of twenty days and a final group of five. It gives a year of 365 days. Advance both calendars one day at a time and the same pair of dates eventually comes round again.',
      'You can find the interval without writing every date. Both 260 and 365 are divisible by five. Dividing gives 52 and 73, which share no further factor. The smallest interval that contains whole numbers of both cycles is 5 × 52 × 73, or 18,980 days. Someone who records just the pair of dates leaves a future reader with a question about which round they meant.',
      'The Long Count gives a way to follow elapsed days beyond a single round. The Smithsonian converter displays the count alongside other calendar information. Try advancing a date by a day at a time. At the end of a group, some numbers change together. The crossing is a test of the counting rule and of the reference used to align the calendars.',
      'The claim that a calendar boundary predicted the end of the world in 2012 circulated widely. Compare that story with what the numbers do. A count reaching a new position is evidence about a way of organising time. A prediction would require a source saying what people expected to happen.',
    ],
    headings: {
      '4': 'What a monument dates',
      '6': 'Two cycles running together',
      '8': 'Crossing a boundary',
    },
    workshop: {
      title: 'Test a calendar conversion',
      setup:
        'Use the Long Count positions in order from largest to smallest. They are baktun, k’atun, tun, winal and day. A day number runs from 0 to 19. A winal number runs from 0 to 17. Consider the date 0.0.3.17.19.',
      task: 'Compute the number of days since the starting point. Write the date one day later. Now test a converter that assumes every place has twenty possible values.',
      hint: 'The last day of a tun comes just before a multiple of 360. Check the size of the tun before adding.',
      solution:
        'Three tuns give 1,080 days. Add 340 and 19 to reach 1,439. The next day is 0.0.4.0.0, or 1,440 days. The faulty converter would give 1,559 for the first date and 1,600 for the second. A single day would appear to last 41 days.',
    },
    returnVisit: {
      title: 'What a clock reading needs',
      notes: [
        {
          source: 3,
          text: 'The Smithsonian converter lets a reader compare a Gregorian date with a Long Count expression and shorter cycles. A database should preserve the stated alignment even when it stores the resulting day number. That allows someone else to reconstruct the original date.',
        },
        {
          source: 3,
          text: 'The Greenwich time ball gave observers a signal at a known time. Someone comparing a watch to the signal could carry the reference elsewhere. A railway log with a time of day and no named convention may leave a reader unsure how to compare it with a local clock.',
        },
      ],
      task: 'Create two fictional entries for one day. The first gives 10:03 on the railway clock. The second gives 09:58 local time, seven minutes behind the railway. Put them in order, then specify what a record of Stela 29 would need to preserve the same ability to check the conversion.',
      example:
        'The second entry is 10:05 railway time and comes later. I would store both original readings, the place, date, clock convention and offset. For Stela 29 I would preserve the transcription, the unit sequence, the correlation used to obtain the CE date and the source for that reading. A calculation can be exact given its inputs while their historical interpretation remains open.',
    },
    lens: 'A representation can use different bases at different positions, like hours and minutes. A correct converter must apply the multiplier for the specific boundary being crossed.',
    prompt:
      'Compute two tuns, three winals and four days in days. What result would a converter using twenty at every boundary produce?',
    sample:
      'Two times 360 plus three times 20 plus four gives 784. Treating a tun as 400 days produces 864, an error of 80 days.',
    question: 'Why does one tun differ from a group of 400 days?',
    options: [
      'It groups twenty winals of eighteen days',
      'It counts one full 365-day calendar cycle',
      'It groups eighteen periods of twenty days',
    ],
    answer: 2,
    hints: {
      '0': 'That product is 360, but the unit boundaries matter. How many days are in one winal?',
      '1': 'The Long Count and the calendar cycle served different purposes. Rebuild a tun from winals.',
    },
    reason:
      'The multiplier from winal to tun is eighteen. The Long Count unit should also be distinguished from the 365-day calendar.',
    sources: [
      {
        name: 'The Met · Tikal, Stone Sculpture',
        url: 'https://www.metmuseum.org/essays/tikal-stone-sculpture',
        kind: 'Overview',
        supports: [1, 4, 5],
        note: 'Find Stela 29. Compare how the author reports the date with the degree of confidence in the identity of the figure.',
      },
      {
        name: 'Smithsonian National Museum of the American Indian · The Calendar System',
        url: 'https://maya.nmai.si.edu/calendar/calendar-system',
        kind: 'Method',
        supports: [2, 3, 6, 7, 8],
        note: 'Follow the Calendar Round and Long Count explanations. Locate the change from twenty to eighteen and check the length of a tun.',
      },
      {
        name: 'Smithsonian · Maya calendar converter',
        url: 'https://maya.nmai.si.edu/calendar/maya-calendar-converter',
        kind: 'Method',
        note: 'Enter two successive days, then compare how the display labels the cycles with the names in the lesson. A conversion tool makes a choice about alignment.',
        supports: [8],
      },
      {
        name: 'OpenStax · World History 1, §8.2 · Early Cultures and Civilizations in the Americas',
        url: 'https://openstax.org/books/world-history-volume-1/pages/8-2-early-cultures-and-civilizations-in-the-americas',
        kind: 'Overview',
        note: 'Find the discussion of the 2012 prediction. Explain why reaching a calendar boundary cannot by itself predict an event.',
        supports: [9],
      },
    ],
  },
  {
    id: 'aksum',
    title: 'Coins between the highlands and the sea',
    date: '4th century CE',
    year: 360,
    place: 'Aksum',
    coords: [38.72, 14.13],
    topic: 'Trade & belief',
    lead: 'A small coin can travel much farther than a royal building. What can its journey tell us about a kingdom in the African highlands?',
    story: [
      'The kingdom of Aksum linked the highlands of present-day Ethiopia and Eritrea to Red Sea trade through Adulis. Its rulers issued coins in several metals. Think of two people examining the same coin. A merchant might first check the weight. A historian might ask whose authority the symbols invoke.',
      'A crescent and disc appear on early issues. Under King Ezana, after his conversion to Christianity in the fourth century, a cross appears on royal coinage. A change in the king’s imagery cannot measure the convictions of every household. Nor does a coin found overseas reveal a single direct voyage. It may have changed hands many times or been deposited long after minting.',
      'Put Adulis on the coast of what is now Eritrea and Aksum inland on the Ethiopian plateau. A ship could carry goods across the Red Sea from southern Arabia. Getting a cargo to the capital required another journey through mountainous country. A trader who secured space on a ship would still need carriers, food and a way to protect the goods on land.',
      'The kingdom’s position helped it take part in commerce linking Arabia, Egypt and the eastern Mediterranean. The people who worked on farms or in workshops could encounter that trade in many ways. A merchant might bring a new material. A ruler could draw revenue from exchange. A family with little contact with the coast might still need to know whose image appeared on a coin.',
      'Inspect the gold coin of Endubis, dated to about 270–300 CE. A head in profile sits between two stalks of grain. A disc and crescent appear above it. The image identifies a ruler through a combination of symbols. A familiar weight standard could also help someone evaluate the coin beyond the kingdom. A merchant and a court official might pay attention to different details.',
      'Many gold issues carried Greek inscriptions. Silver and copper pieces could carry writing in Ge’ez. The choice of metal and language gives a way to investigate intended users. A coin prepared for trade abroad could remain at home. A piece intended for local use could travel with its owner. A reading of the inscription and a map of findspots answer different questions.',
      'Coins and royal monuments give evidence for the importance of Christianity at court during Ezana’s reign. A later copper-alloy coin of King Joel shows crosses. It belongs to a different reign and a different metal from the gold coin of Endubis. Comparing the two can reveal a striking change. To date the transition more closely, look for issues associated with Ezana and for inscriptions that can be placed within his reign.',
    ],
    headings: {
      '3': 'Between a port and a capital',
      '5': 'What a ruler put into circulation',
      '7': 'How quickly did beliefs change?',
    },
    workshop: {
      title: 'An excavated purse',
      setup:
        'A fictional excavation has two equal trenches. The first yields twelve coins together in a jar. The second yields six coins scattered through three floors laid at different times. A report calls the first trench evidence of twice as much commerce.',
      task: 'Compare the count of coins with the number of distinct deposits. Give one alternative explanation for the jar and one further check for the scattered pieces.',
      hint: 'Treat the jar as a single deposit. Ask whether material could have moved between floor layers.',
      solution:
        'There are twice as many coins in the first trench but just one known deposit. The second has at least three contexts. The jar could be someone’s savings. I would check dates, wear and the history of each floor before treating the scattered coins as separate losses. Neither count alone measures the value of trade.',
    },
    returnVisit: {
      title: 'How many stops did an object make?',
      notes: [
        {
          source: 2,
          text: 'A coin of an Aksumite ruler can travel after the person whose name it carries has died. A find overseas would give us a location for the object at one stage of its history. An inscription naming a king would leave the merchant’s identity and the ship’s departure point open.',
        },
        {
          source: 1,
          text: 'At Great Zimbabwe, a much later centre in southern Africa, excavators found glass beads, imported porcelain and coins associated with Kilwa. These objects help trace links with distant markets. A bead could pass through the hands of many people before reaching the settlement.',
        },
      ],
      task: 'Make three claims about a coin or a bead, starting with presence at a site. Extend the claim to a particular route, then to control of trade. For each step, identify evidence that would be needed. Keep the histories of Aksum and Great Zimbabwe separate.',
      example:
        'A securely excavated bead establishes a presence in a deposit. Identifying a production region would help establish movement. A route through a named port would need intermediate finds or records that connect the stages. To show that a ruler controlled the exchange I would seek evidence for taxes, permits or the ability to restrict passage. A royal image on a coin gives a starting point for a question about authority.',
    },
    lens: 'A distribution map combines at least three processes, including production, circulation and modern recovery. A blank area could result from any of them. Compare survey coverage before comparing counts.',
    prompt:
      'Two ports yield 40 and 10 coins. Excavators sampled 200 and 20 square metres respectively. Calculate densities. Give one reason the higher density need not mean greater trade.',
    sample:
      'The densities are 0.2 and 0.5 per square metre. The smaller trench could intersect a single hoard or a different occupation period, so it may overrepresent routine circulation.',
    question:
      'What does a change in the symbols on coins issued by an Aksumite ruler show most directly?',
    options: [
      'A change in official public imagery',
      'When most inhabitants adopted a new faith',
      'How far merchants could travel in a season',
    ],
    answer: 0,
    hints: {
      '1': 'A ruler can decide on a design without surveying subjects. Which people controlled the image?',
      '2': 'A coin could pass through many hands over a long period. Which event can its design document directly?',
    },
    reason:
      'The issuing authority controlled the design. Its survival says much less about private belief or the route the coin took.',
    sources: [
      {
        name: 'OpenStax · World History 1, §10.3 · The Kingdoms of Aksum and Himyar',
        url: 'https://openstax.org/books/world-history-volume-1/pages/10-3-the-kingdoms-of-aksum-and-himyar',
        kind: 'Overview',
        supports: [1, 3, 4, 7],
        note: 'Locate the two shores of the Red Sea. Compare the account of commerce with the evidence for changes in royal symbols during Ezana’s reign.',
      },
      {
        name: 'Smarthistory · Aksumite coins, British Museum collection',
        url: 'https://smarthistory.org/aksumite-coins/',
        kind: 'Object',
        supports: [2, 5, 6, 7],
        note: 'Read the captions before comparing the crescent and disc with the cross. Check whether the two examples belong to the same ruler and metal.',
      },
      {
        name: 'OpenStax · World History 1, §12.2 · East-West Interactions in the Early Middle Ages',
        kind: 'Overview',
        url: 'https://openstax.org/books/world-history-volume-1/pages/12-2-east-west-interactions-in-the-early-middle-ages',
        note: 'Find Adulis and the journey inland to Aksum. What work might a merchant have to arrange after a ship reached the coast?',
        supports: [3],
      },
    ],
  },
]
