import type { Seminar } from './types.ts'

export const origins: Record<string, Seminar> = {
  'field-reading-traces': {
    title: 'How far below the ash?',
    sections: [
      {
        title: 'A riverbank in three dimensions',
        paragraphs: [
          'In 1999 a surveyor at Ounda Gona South noticed stone artefacts and animal remains exposed below a conspicuous band of volcanic material. The team came back to search the area in 2000. What looked promising on the surface raised a practical problem. Erosion had carried away some of the sediment that could have told them where the pieces came from. At a second locality, OGS-7, the team could record the position of individual finds as they came out of the ground.',
          'Imagine two crews working along the same bank. One collects every promising stone it can see. The other measures each find from a fixed point and records its height. Both might bring back excellent examples of toolmaking. Only the second can ask whether a group of small chips lies close to the same level as a particular core. Even that crew needs to record the slope of the layer. Two places at different heights can belong to the same ancient surface.',
          'A plan of the excavation shows the distribution from above. A second drawing, a section through the bank, shows what lies over and under the finds. Try drawing both for a stone on a riverbank today. The difference between those views matters to the age of the deposit.',
        ],
        sources: [
          ['reading-traces', 4],
          ['reading-traces', 2],
        ],
      },
      {
        title: 'The clock in the sediment',
        paragraphs: [
          'The thin layer that caught the surveyor’s eye was a tuff, a rock formed from volcanic ash. At OGS-7 the researchers found a continuous band of it 7.6 metres above the excavation. A laboratory measurement using two forms of argon gave the tuff an age of about 2.53 million years with a reported uncertainty of 150,000 years. A stone dropped on the surface below it was already there when the ash fell, provided the layers have stayed in order.',
          'How much earlier? Sediment near the finds preserved another clue. Magnetic minerals can retain a record of the direction of Earth’s magnetic field. The team traced a change from normal to reversed polarity just below the excavation. They identified it with a reversal dated to about 2.58 million years ago. The ash measurement, the local sequence and the known succession of reversals helped them decide which change they had found.',
          'A calendar with one event above and another below a find can constrain the age of the find. The thickness of the material between them gives a poor estimate of elapsed time on its own. A flood could deposit a great deal of sediment in an afternoon. A dry surface could remain exposed for years. A useful date for the layer therefore comes with a history of how the bank formed.',
        ],
        sources: [['reading-traces', 4]],
      },
    ],
    exercise: {
      title: 'Can the ash date the blow?',
      rows: [
        ['Upper marker', 'Volcanic tuff, 7.6 m above OGS-7. Estimated age 2.53 ± 0.15 million years.'],
        ['Find layer', 'Stone artefacts and bone fragments in fine sediment.'],
        [
          'Lower marker',
          'Magnetic reversal just below the excavation, identified with a change about 2.58 million years ago.',
        ],
      ],
      choices: [
        [
          'Every stone was struck exactly 2.53 million years ago.',
          'The argon measurement dates the ash. A tool could have been made long before the ash settled.',
        ],
        [
          'The deposit belongs near the reversal, with ash above it.',
          'The order of the layers and the two measurements together support an approximate age for the deposit.',
        ],
        [
          'Each metre of sediment represents the same number of years.',
          'That calculation assumes a steady rate of accumulation. The bank could have grown in bursts.',
        ],
      ],
      question: 'Which sentence belongs on the excavation plan?',
      answer: 1,
      task: 'Draw a vertical section with the three labels. Write a 120-word note to a museum editor who wants to print the age to the nearest thousand years. Calculate the range for the tuff and explain why a date for burial can differ from a date for manufacture. Suggest one observation that would make you question the order of the layers.',
      example:
        'My section puts the tuff at the top and the reversal below the artefacts. The reported margin gives the tuff an age range of 2.38 to 2.68 million years. The reversal helps locate the layer in time, although these measurements leave considerable room for uncertainty. I would print “about 2.6 million years ago” for the deposit. A maker could have carried a stone before dropping it. A later channel cutting through older sediment could also bring pieces of different ages together. I would inspect the section for a break in the ash or a channel that cuts down into the find layer.',
    },
  },
  'connect-reading-traces': {
    title: 'Two catalogues, two kinds of absence',
    sections: [
      {
        title: 'What the tray leaves out',
        paragraphs: [
          'A visitor to a museum sees a handful of stones chosen for their shape. The archaeologist who studied the place where they lay had a reason to take an interest in the smallest pieces too. Each strike that removes a large flake can also send tiny chips into the surrounding sediment. Pieces of very different sizes gathered in one spot are a clue to what people may have done there.',
          'At OGS-7 the published analysis of stone tools used a size threshold of two centimetres. Think about the steps between the riverbank and a chart of fragment sizes. First the sediment has to survive. Someone then has to recognise and recover a piece. Finally the analyst has to decide whether its size qualifies it for the chart. The same stone could be present in the excavation and absent from a particular calculation.',
          'That distinction matters when comparing sites. A team might recover smaller pieces at a second site simply because it used a finer screen. A fair comparison could begin by restricting both samples to pieces above a common threshold. That would allow a comparison of the larger objects. The resulting chart would tell us very little about the missing chips.',
        ],
        sources: [
          ['reading-traces', 4],
          ['reading-traces', 3],
        ],
      },
      {
        title: 'The family behind a file number',
        paragraphs: [
          'A different filter operates in the photographs Dorothea Lange made in March 1936. She was documenting the lives of agricultural workers in California for the Resettlement Administration. The Library of Congress holds a series of images of Florence Owens Thompson and her children at Nipomo. A reader who counts catalogue entries has to ask what each number counts.',
          'Entries 1 and 1a preserve versions of one exposure. Entry 5 survives through a copy negative. Two other views of the tent seem to have gone to another collection. In this case, counting records could inflate the number of exposures through duplication and reduce it through omission. Keeping a list of the physical items and a second list of the scenes they record would help.',
          'Now look at two accounts of the family’s circumstances. The catalogue caption for image 2 reports that the family sold a tent to buy food. In a recollection published in 1960, Lange described the sale of car tyres. The photograph can show a shelter. A sale involves people, a buyer and a transaction that could have taken place elsewhere. A careful editor could preserve both accounts with their sources and search for testimony from the family. Treating either detail as visible in the frame would hide the problem.',
        ],
        sources: [
          ['photograph', 1],
          ['photograph', 2],
        ],
      },
    ],
    exercise: {
      title: 'What does a count include?',
      rows: [
        ['Gona study', 'The stone analysis counts pieces larger than 2 cm.'],
        ['Nipomo images 1 and 1a', 'Two reproductions preserve versions of the same exposure.'],
        ['Nipomo image 5', 'The Library lists a copy negative and reports the original missing.'],
      ],
      choices: [
        [
          'Give the unit and selection rule for each count.',
          'A count of recorded pieces and a count of exposures answer different questions. A reproduction can preserve evidence of a missing original.',
        ],
        [
          'Treat each reproduction as a new encounter with the family.',
          'Two versions can descend from the same exposure. That makes the encounter count too high.',
        ],
        [
          'Count only original negatives and assume that is the full series.',
          'The loss of an original would erase an exposure still known through a copy. Records from other collections might also matter.',
        ],
      ],
      question: 'What would you put in the methods note for a comparison of these catalogues?',
      answer: 0,
      task: 'Make a two-column catalogue for the three photographic entries. In one column count surviving records, in the other count distinct exposures represented. Add a separate editorial note about the reported sale. Then write a sentence explaining why your method for photographs would fail if applied unchanged to a core and its flakes.',
      example:
        'I count three records. Entries 1 and 1a represent one exposure, and entry 5 adds another. These entries therefore document two exposures in this selection. The caption for image 2 mentions a tent, while Lange’s later account mentions tyres. I would publish the reports separately until I could check them against the family’s testimony. A core and a flake may fit together, but each is a separate piece with a different history of use. For a count of excavated pieces I would keep both. For a study of the number of original blocks of stone I would want to know which pieces came from a common source.',
    },
  },
  'field-deep-time': {
    title: 'Which moment starts the clock?',
    sections: [
      {
        title: 'A stone passes through a fire',
        paragraphs: [
          'At Jebel Irhoud in Morocco, the same fire that changed a piece of flint gave researchers a way to measure time. Think of a toolmaker who strikes a flake, uses it for a season and leaves it on the floor of a shelter. Long afterwards somebody lights a fire over it. The most useful event for a dating specialist might be that last one.',
          'Some minerals store energy from natural radiation in tiny defects in their crystal structure. Heating them can release the stored energy as light. A strong enough fire can empty the traps. Once a flint cools, radiation from the surroundings starts filling them again. In a laboratory a researcher can heat the flint under controlled conditions and measure the light it releases. This is thermoluminescence.',
          'The clock depends on two quantities. One is the dose accumulated since the last effective heating. The other is the rate at which the dose built up. To estimate years, divide the first by the second. Imagine moving a stone from a dry cave floor to wet sediment. The surroundings can change how much radiation reaches it. A specialist therefore needs information from the excavation as well as a sample that fits in a laboratory instrument.',
        ],
        sources: [['deep-time', 1]],
      },
      {
        title: 'What survives a second heating?',
        paragraphs: [
          'The team that published the Jebel Irhoud dates in 2017 worked with heated flints from excavations that also yielded human remains. That association makes the result interesting for human history. If a flint travelled into the layer much later, it could give a perfectly good estimate of the time since heating and a misleading age for the fossils. The position of the objects is part of the argument.',
          'Consider a different clock. A living plant takes up carbon. Once a piece of wood stops exchanging carbon with its surroundings, the radioactive fraction dwindles. Burning the wood can preserve some of it as charcoal. The carbon in a tree’s inner rings may date from well before the fire that charred the wood. Two samples recovered from one fireplace can thus give different answers to the question “When did this happen?”',
          'Before asking a specialist to date a sample, name the event you want to study. A useful request might ask for the time when people used a hearth. An even better one would explain which pieces came from the hearth floor and which came from material dumped over it.',
        ],
        sources: [
          ['deep-time', 1],
          ['deep-time', 3],
        ],
      },
    ],
    exercise: {
      title: 'A hearth with three clocks',
      rows: [
        [
          'Heated flint',
          'In a teaching excavation the mineral traps emptied in the last fire. The dose since then is 240 units at an estimated 3 units a year.',
        ],
        [
          'Oak charcoal',
          'The sample came from a central ring of a long-lived tree. The age of the tree when felled is unknown.',
        ],
        [
          'Fresh twig',
          'The twig grew in the last year before it was cut. A charred end lies among the ashes.',
        ],
      ],
      choices: [
        [
          'The flint was made eighty years ago.',
          'Division gives eighty years since heating under the assumed rate. The stone could be older.',
        ],
        [
          'The oak must have burned first.',
          'A central ring grew before the outer rings. Both pieces of wood could have burned together.',
        ],
        [
          'The flint estimates the last heating and the twig could check the date of the fuel.',
          'The two samples offer different events close to the fire if the twig was gathered fresh.',
        ],
      ],
      question: 'Which reading of this invented case makes sense?',
      answer: 2,
      task: 'Write a request for two measurements. Estimate the time since heating at rates of 2, 3 and 4 units a year. Explain which rate would give the oldest result. Choose a piece of wood for a second test and say what could make its age differ from the fire date.',
      example:
        'At a rate of 3 units a year the flint gives 240 ÷ 3 = 80 years. At 2 units the same dose needs 120 years, and at 4 it needs 60. I would ask for an estimate of the local dose rate and a radiocarbon result for the twig. The slower rate gives the older age because it takes longer to accumulate the dose. The twig grew shortly before cutting, so it could give a useful check after calibration. People might have stored it as fuel for years. I would look for several short-lived samples from the same ash layer before assigning a date to the fire.',
    },
  },
  'connect-deep-time': {
    title: 'Patterns that come back',
    sections: [
      {
        title: 'Finding the missing year in a tree',
        paragraphs: [
          'Two pieces of oak from the same district can preserve the effects of a dry summer. A narrow growth ring may appear in both. A single narrow ring gives a poor match because dry summers recur. A run of narrow and broad rings, in a particular order, gives a much better chance of identifying the years when both trees were alive.',
          'Start with a tree whose last ring has a known calendar year. Count inward to date earlier rings. Now imagine that a fallen trunk has a matching stretch near its outer edge. Its inner rings extend the record into years before the first tree began growing. Repeating the operation with other trunks can carry a sequence back much further than the lifetime of a single tree.',
          'Oxford’s account of radiocarbon calibration describes work with waterlogged European oaks, long-lived pines in North America and kauri in New Zealand. A dated ring provides a sample of carbon from a known time. Measurements on many such samples show how the relationship between a radiocarbon age and a calendar year changes. A person dating an unknown piece of wood can compare its measurement with that record.',
        ],
        sources: [['deep-time', 3]],
      },
      {
        title: 'A date on a public monument',
        paragraphs: [
          'In the Maya city of Tikal, another kind of repeated pattern helped readers place events in time. A reader who knew the sequence of day names and numbers could tell when a combination would come around again. A Calendar Round date identifies a day within a cycle of 18,980 days. A second inscription could record the very same combination about fifty-two years later.',
          'Consider two rulers who want to commemorate ceremonies in the same plaza. A carver could give each ceremony a place in a longer count of elapsed days. A reader could then tell them apart even if their shorter calendar labels coincided. On Stela 29 the date that scholars correlate with 292 CE accompanies a figure in elaborate dress. The record helps us place a royal image in the history of the city.',
          'The work of matching timbers and the work of reading inscriptions begin with different patterns. A tree grows under particular local conditions. A calendar follows rules that people teach one another. In both cases, an extra piece of information can distinguish one occurrence of a pattern from another. The stakes at Tikal included which ruler could claim a particular public act.',
        ],
        sources: [
          ['maya-time', 1],
          ['maya-time', 2],
        ],
      },
    ],
    exercise: {
      title: 'Match a timber to a calendar',
      rows: [
        [
          'Dated sequence',
          'In a model of an oak record, the ring widths from 101 to 108 CE are 1, 3, 2, 1, 3, 2, 4, 1.',
        ],
        [
          'Loose timber',
          'Three successive rings, from inner to outer, have widths 1, 3, 2. The next ring is damaged.',
        ],
        [
          'Calendar label',
          'Two inscriptions have matching Calendar Round labels. Their Long Counts differ by 18,980 days.',
        ],
      ],
      choices: [
        [
          'Both inscriptions describe the same ceremony.',
          'The longer counts put the dates a full round apart. Recurring ceremonies could share the shorter label.',
        ],
        [
          'The loose timber must begin in 101 CE.',
          'The same run begins in 104 CE. Both placements fit the three measurements.',
        ],
        [
          'The timber has two candidate matches and the inscriptions record distinct dates.',
          'The repeated run leaves two possible placements. The longer date distinguishes the two days.',
        ],
      ],
      question: 'Which conclusion follows from the records?',
      answer: 2,
      task: 'Copy the two possible alignments. If a fourth width of 4 becomes legible, give the new dates of the timber in this model. Explain to a museum visitor what a matching Calendar Round label tells us and what the longer count adds. Name a check you would want before assigning a real timber a year.',
      example:
        'The pattern fits 101–103 and 104–106 CE. A fourth ring of width 4 would extend the second match to 107 CE. The first alignment would need a fourth width of 1. I would seek a much longer run and an independent timber from the region before trusting that match. The shorter Maya label places each ceremony at the same point in a recurring sequence. The Long Counts show that their dates are one complete cycle apart. A separate reading of the inscriptions would help us decide whether the occasions involved the same kind of ceremony.',
    },
  },
  'field-mobility': {
    title: 'A lake in the middle of a desert',
    sections: [
      {
        title: 'Reconstructing the shoreline',
        paragraphs: [
          'Stand on the shore of an imaginary lake in the Nefud Desert. In one direction you see grass. In another, a large animal is moving through the water. A person on the bank has left behind a scatter of stone tools. Which part of this scene would you trust if all you had was a finger bone?',
          'The team at Al Wusta could draw on a much larger collection. Alongside the human fossil they found remains of large animals, including hippopotamuses, and the shells of small freshwater snails. Think about the distance each could travel during its life. A large animal could visit several patches of water. A community of aquatic snails has a more intimate connection with the place where the shells accumulated.',
          'The shell story needs a check. Water can carry shells from one place to another. A stream could wash old shells into a younger deposit. An investigator can ask whether the sediment suggests a lake, whether the shells are worn and whether several finds come from the same stretch of bank. The strength of the reconstruction lies in getting several different clues to fit a single landscape.',
        ],
        sources: [
          ['mobility', 2],
          ['mobility', 1],
        ],
      },
      {
        title: 'A window for travel',
        paragraphs: [
          'The researchers connected the freshwater lake with a time of increased rainfall in Arabia. A change in rainfall can affect a journey twice. It changes the supply of water along the way. It can also change the vegetation, the animals that feed on it and the food people have available. An animal that visits a water source might help a group find it. A path known to one generation could become difficult to follow when rain fails.',
          'Consider what the find changes about a map of early human populations. A map with a small area of occupation near the Mediterranean would leave Al Wusta far outside its border. The fossil establishes a presence well into the Arabian interior. A map of continuous settlement would need evidence from intermediate places and different periods.',
          'A valuable next discovery might be an empty lakebed. If it preserves the right sediments, investigators could ask when it held water and whether it overlapped in time with Al Wusta. A chain of lakes that existed thousands of years apart could look like a route on a map. Travellers would have needed enough of them to hold water during the same journey.',
        ],
        sources: [
          ['mobility', 2],
          ['mobility', 3],
        ],
      },
    ],
    exercise: {
      title: 'Did these lakes form a route?',
      rows: [
        ['West basin', 'In a fictional survey this basin held water from 96,000 to 90,000 years ago.'],
        [
          'Middle basin',
          'Water persisted from 92,000 to 86,000 years ago. One undated stone tool lay on the surface.',
        ],
        [
          'East basin',
          'Water persisted from 89,000 to 84,000 years ago. A human bone dates to about 88,000 years ago.',
        ],
      ],
      choices: [
        [
          'All three lakes were full when the person lived in the east.',
          'The western record ends at 90,000 years ago, before the eastern lake formed in this model.',
        ],
        [
          'Adjacent basins overlap in time, but all three never overlap.',
          'The first pair overlaps between 92,000 and 90,000 years ago. The second overlaps between 89,000 and 86,000.',
        ],
        [
          'The surface tool proves that travellers moved east.',
          'A tool with no date or secure context leaves both the time and direction of travel open.',
        ],
      ],
      question: 'Which route claim do these simplified ranges support?',
      answer: 1,
      task: 'Plot the three intervals with older dates on the left. Add the bone and show which lake was available beside the eastern basin at that time. Write a field proposal for testing whether the middle basin was occupied. Specify the find and the context you would seek.',
      example:
        'At 88,000 years ago the middle and eastern basins held water. The western lake had already dried. A route through the middle basin was possible in that interval, and eastward travel is one of several possibilities. I would excavate a buried shore of the middle basin and look for flakes with clear evidence of manufacture. I would date the sediment above and below the finds and check for signs of later disturbance. Evidence of occupation around 88,000 years ago would give us a second point on the map. I would still need evidence linking the two groups to argue that they made the same journey.',
    },
  },
  'connect-mobility': {
    title: 'Finding land before it appears',
    sections: [
      {
        title: 'The limits of a dot on a map',
        paragraphs: [
          'An atlas can represent a human presence at Al Wusta with a dot. That mark compresses a great deal of work. Somebody found a bone 3.2 centimetres long, identified its anatomy, established its age and asked how it came to lie beside a lake. The dot records the destination of a very different journey too. It marks the end of the archaeologists’ search for evidence of human presence in that part of Arabia.',
          'Suppose you want to draw a line to the dot. A path along the coast and a path following lakes inland could both end at the same place. A traveller might have been born there. To decide between routes, a historian wants observations made along the way. A record of a journey by people at sea shows what those observations can look like.',
        ],
        sources: [
          ['mobility', 1],
          ['mobility', 2],
        ],
      },
      {
        title: 'A moving picture of the Pacific',
        paragraphs: [
          'On 1 May 1976 the voyaging canoe Hōkūleʻa set out from Honolua Bay on Maui. The navigator, Mau Piailug, had to keep a picture of the canoe’s progress in his head. He could use the rising positions of stars to maintain direction and the pattern of swells to keep a course under clouds. A turn or a reduction in speed changed his estimate of where the canoe would be by morning.',
          'The crew faced a week of calm and then headwinds near the equator. Imagine holding a direction for hours while a current carries the canoe sideways. Even a very accurate heading would give the navigator an incomplete picture of the path. A sailor who had remembered yesterday’s progress would have to revise that estimate when conditions changed.',
          'Piailug aimed for the western edge of the Tuamotu group before making the shorter final crossing to Tahiti. Ben Finney, a member of the crew, recalled seeing white terns before the low island of Matahiva came into view. The birds gave an early warning of land. On 1 June the crew sighted the island. They reached Tahiti on 4 June.',
          'This account supplies intermediate observations, a navigator’s plan and the outcome. It can support an argument about the difficulty of the voyage and the skill involved. A map of journeys by earlier Pacific settlers needs evidence from their own time.',
        ],
        sources: [
          ['pacific', 1],
          ['pacific', 2],
        ],
      },
    ],
    exercise: {
      title: 'A navigator’s running estimate',
      rows: [
        [
          'First watch',
          'In a simplified exercise the canoe makes 12 km south and 3 km east relative to the water.',
        ],
        ['Second watch', 'It makes 8 km south and 1 km east relative to the water.'],
        [
          'Current',
          'Across both watches the current carries the canoe 6 km west and has no north–south effect.',
        ],
      ],
      choices: [
        [
          '20 km south and 4 km east.',
          'These are the distances through the water. The current changes the position relative to land.',
        ],
        [
          '20 km south and 6 km west.',
          'That records the current alone on the east–west axis. The canoe also made progress east.',
        ],
        [
          '20 km south and 2 km west.',
          'The two watches give 4 km east. Subtracting the 6 km westward drift leaves 2 km west.',
        ],
      ],
      question: 'Where should the navigator put the canoe relative to the starting point?',
      answer: 2,
      task: 'Draw the intended and corrected positions. Now let the current be uncertain by 2 km in either direction. Describe the possible east–west positions and give a reason why a sighting of birds could help. Finish with one sentence explaining what a map of Al Wusta lacks in comparison with Finney’s account.',
      example:
        'My first mark is 20 km south and 4 km east. With the current I move it 6 km west. If the drift was between 4 and 8 km, the canoe could be directly south of departure or as much as 4 km west of that line. A familiar species of seabird could signal that land is close enough to search for it. I would still look for the island itself before marking a landfall. The fossil at Al Wusta gives us a dated presence, while the sailing account also records a starting point, decisions along the route and an intermediate sighting.',
    },
  },
  'field-foragers': {
    title: 'A meal on the hillside',
    sections: [
      {
        title: 'Finding the food before the fire',
        paragraphs: [
          'For four years Lyn Wadley and Christine Sievers collected plants around the Lebombo Mountains. Their work began with a problem facing anyone who has tried to identify a charred plant. A flower or a leaf might distinguish two species at a glance. The part that survived in Border Cave was an underground stem. The identifying features needed to survive both cooking and a very long burial.',
          'A plant that keeps food in an underground organ can send up new growth when conditions improve. For a gatherer this is a source of nourishment hidden from sight. A person who recognised the flowers above ground might remember a promising patch after the flowers vanished. A person who dug up all the underground stems would have to find another patch on a later visit. The evidence from the cave raises a question about how people learned where to return.',
          'A modern collection gives the archaeologist a way to compare possible plants. Wadley and Sievers examined the arrangement of tissues that carry water and nutrients. Under magnification they also found tiny bundles of crystals in the ancient material. Seeing both features in modern Hypoxis strengthened the identification. To identify the exact species they would need features that distinguished it from close relatives.',
        ],
        sources: [
          ['foragers', 1],
          ['foragers', 3],
        ],
      },
      {
        title: 'The cost of a softer meal',
        paragraphs: [
          'In the modern plants the researchers describe, a raw rhizome can resist a bite. Heating it helps break down that resistance and makes peeling easier. The gain comes at a cost. Someone has to carry the food or fuel to the fire, leave the food in the heat for long enough and watch it closely enough to save the edible part.',
          'At Border Cave many of the charred specimens came from fireplaces and heaps of discarded ash. A person clearing a fireplace could move half a meal into an ash dump. One fire might therefore leave two concentrations of charred material. A count of fireplaces and dumps would give an unreliable count of meals.',
          'The team gives a figure of about 500 kilojoules per 100 grams for modern Hypoxis rhizomes. A calculation using that figure can help us understand the amount of food involved in collecting a basketful. The age, weight and condition of an ancient sample make a direct calculation of someone’s dinner much more difficult.',
        ],
        sources: [['foragers', 3]],
      },
    ],
    exercise: {
      title: 'What could a basket feed?',
      rows: [
        [
          'Basket',
          'In a modern experiment a gatherer brings back 800 g of fresh rhizomes with an estimated 500 kJ per 100 g.',
        ],
        [
          'Preparation',
          'The cook removes 200 g of damaged material. Assume the remaining food retains the same energy per gram.',
        ],
        [
          'Cave finds',
          'The published collection includes 55 complete charred specimens. Their fresh weights are unknown.',
        ],
      ],
      choices: [
        [
          'The cleaned basket represents about 3,000 kJ before cooking.',
          'Six portions of 100 g at 500 kJ give 3,000 kJ.',
        ],
        [
          'The cleaned basket contains 4,000 kJ.',
          'That uses the full weight before the damaged material came out.',
        ],
        [
          'The 55 cave specimens represent 27,500 kJ.',
          'That assumes each charred stem corresponds to 100 g of edible food. The record gives no such weight.',
        ],
      ],
      question: 'Which result can you report for the experiment?',
      answer: 0,
      task: 'Plan a comparison between two batches of modern plants. Keep the raw weight and variety fixed. Specify how you will record fuel, time, weight lost and ease of chewing without asking anyone to eat an unidentified plant. Explain what a successful comparison would tell you about labour in the cave.',
      example:
        'I would use two equally heavy samples of a known edible variety. I would weigh each after cleaning and record the fuel used to cook one sample. I would time the preparation, then compare the force needed to cut equal slices with a simple spring scale. The other batch would remain raw. A softer cooked slice would support the idea that heating reduced the effort needed to process the food. We could then compare the time saved in preparation with the time spent gathering fuel. The experiment would leave open how many people prepared the ancient meal and how much each received.',
    },
  },
  'connect-foragers': {
    title: 'The work of making a household',
    sections: [
      {
        title: 'Hands that leave no signature',
        paragraphs: [
          'Look at the photographs of plants in the account from Border Cave. A stem has a shape and a size. Nothing about its appearance identifies the person who recognised the plant, loosened the soil or carried the food to the fire. Even the most detailed microscope image will struggle to answer a question about how people divided the work.',
          'An excavated wooden tool from Border Cave gives a more direct hint about the labour of gathering. Researchers date that digging stick to about 40,000 years ago. The charred stems belong to a much earlier period. The later object helps us imagine a way of getting at an underground plant in this landscape. To put that particular tool into the hand of a cook 170,000 years ago would erase a gap of roughly 130,000 years.',
          'A more cautious account might ask which kinds of work required cooperation. Carrying a load and tending a fire can happen at the same time if several people take part. A single person could also gather food first and light the fire afterwards. The order of operations matters to any estimate of the number of workers.',
        ],
        sources: [
          ['foragers', 3],
          ['foragers', 2],
        ],
      },
      {
        title: 'A basket in a stone portrait',
        paragraphs: [
          'At South Shields in northern England, a monument found in 1878 gives a worker a name. A woman sits in a wicker chair with a spindle and a distaff. A basket holds balls of wool. The distaff holds fibre ready for spinning. Turning the spindle twists drawn fibres into a thread. A visitor who recognised these objects could read a story of skilled domestic work in the carving.',
          'The Latin inscription calls the woman Regina and identifies her as the freedwoman and wife of Barates. It names his home, Palmyra, and gives her age as thirty. A shorter inscription in Palmyrene expresses grief. Together the texts tell us something about a household that crossed great distances within the Roman world. They also tell us who paid to keep this memory in public view.',
          'The portrait gives the work a place of honour. It leaves the terms of the work open. Did Regina spin wool for trade, for her family or under orders? An account of cloth sold by the household could help. Even such an account might name the seller and leave the spinner anonymous.',
        ],
        sources: [
          ['rome-labour', 2],
          ['rome-labour', 1],
        ],
      },
    ],
    exercise: {
      title: 'Who can we put beside the tool?',
      rows: [
        ['Plant deposit', 'Charred stems near hearths at Border Cave, about 170,000 years ago.'],
        ['Wooden object', 'A digging stick from the cave, about 40,000 years ago.'],
        ['Stone portrait', 'Regina sits with spinning equipment. Barates commissioned the monument.'],
      ],
      choices: [
        [
          'The digging stick proves who gathered the earliest stems.',
          'The tool dates to a much later time. Its survival supplies no name.',
        ],
        [
          'The monument associates Regina with spinning and the plants preserve evidence of food preparation.',
          'These records connect work with a named person in one case and an activity in the other.',
        ],
        [
          'The basket proves that Regina earned a living selling yarn.',
          'The carving represents spinning. A commercial sale would need separate evidence.',
        ],
      ],
      question: 'Which caption respects the evidence for labour?',
      answer: 1,
      task: 'Write a label for a display called “Who did the work?” Calculate the time between the cave finds. Give one possible division of tasks at the hearth and a different one that would leave similar evidence. Add a question about Regina that the inscription and carving together leave open.',
      example:
        'The plant remains are about 130,000 years older than the wooden digging stick. Several people could have collected food while another watched the fire. A single gatherer could also have brought the plants home and cooked them afterwards. The ash could look much the same in either case. Regina’s portrait gives us a name and a set of tools. Barates chose to represent her with wool and spinning equipment. A visitor might ask who kept the thread and who benefited from it. I would look for evidence of household production and trade before calling the basket a sign of paid work.',
    },
  },
  'field-farming': {
    title: 'What grows alongside the crop?',
    sections: [
      {
        title: 'A field in the rubbish',
        paragraphs: [
          'A farmer working a patch of soil changes the lives of plants that never enter the storehouse. Digging can open space for seeds to germinate. Repeated disturbance can favour plants that grow quickly and make seeds before the next round of work. When people gather a cereal crop, some of these other plants may come in with it.',
          'Archaeologists can use the weeds in a charred harvest to investigate cultivation. The useful question is where those weeds grow. A plant that thrives in disturbed soil might be common in fields. It could also grow along paths or in a settlement. Seeds found mixed with grain and chaff from several harvests give a better reason to suspect cultivation than one seed in a fireplace.',
          'A second clue comes from grain size. Under some conditions, tending soil and sowing seed can favour larger grains. A shift in average size might precede a clear change in the way a ripe ear breaks apart. The two traits offer different views of the history of the plant. A plant could have grown in a worked field while retaining the ability to scatter its own seeds.',
        ],
        sources: [['farming', 1]],
      },
      {
        title: 'Different fields, different histories',
        paragraphs: [
          'In southern Syria, evidence from Tell Aswad points to the cultivation of barley with domesticated traits. At Tell Qarassa North, researchers identified cereal chaff from emmer, einkorn and barley. The presence of several crops opens a question about timing. Could the same household have been saving seed from one plant while gathering another from a wild stand?',
          'Now move east to northern Iraq. At M’lefaat and Qermez Dere, the plant remains give considerable importance to legumes with large seeds and wild grasses with small seeds. Wild barley and wheat make a smaller showing. One way of telling the history of farming would put wheat at the centre and leave these communities almost invisible. Looking at the work involved in gathering, processing and storing a variety of foods changes the history.',
          'A useful regional map would mark the species under study and give the dates for each deposit. It could also show the kinds of plant remains the excavators recovered. A site with very little cereal chaff may deserve a different symbol from a site with plenty of chaff in wild form. One leaves a question open that the other can help answer.',
        ],
        sources: [
          ['farming', 1],
          ['farming', 2],
        ],
      },
    ],
    exercise: {
      title: 'Two samples from the same valley',
      rows: [
        [
          'Deposit A',
          'In a practice survey, a grain-cleaning area contains 30 identifiable pieces of chaff. All have wild traits. Seeds of plants typical of fields are mixed with the grain.',
        ],
        [
          'Deposit B',
          'The floor of a second house contains 40 cleaned grains and no identifiable chaff.',
        ],
        ['Modern comparison', 'The same weeds grow on paths as well as in cultivated soil.'],
      ],
      choices: [
        [
          'Deposit B proves its grain came from a domesticated crop.',
          'Cleaned grains alone give us no evidence here about the way an ear broke apart.',
        ],
        [
          'The mixture in A makes cultivation worth investigating even with wild chaff.',
          'Weeds and chaff offer different evidence. Cultivation can precede the spread of domesticated traits.',
        ],
        [
          'Every seed of a field weed establishes the presence of a field.',
          'The modern comparison offers another place where the plants could have grown.',
        ],
      ],
      question: 'Which claim would you defend?',
      answer: 1,
      task: 'Make an evidence map for the two houses. Mark where the chaff gives information about the plant and where you would look for evidence of cultivation. Write a sampling plan for one more visit. Explain why the two numbers in the table should stay separate.',
      example:
        'I would mark A as a place where people processed cereals with wild traits. The weed seeds suggest cultivation, and I would compare them with seeds from paths and refuse around both houses. At B I would look for a nearby area where people removed chaff before storing grain. The count of 40 grains measures different material from the 30 chaff fragments, so adding them would give a misleading total for the study of broken ears. I would sample similar processing areas in both houses and record the volume of sediment searched. A recurring mixture of weeds and grain would strengthen the case for a managed field.',
    },
  },
  'connect-farming': {
    title: 'Grain on the move',
    sections: [
      {
        title: 'The journey from ear to store',
        paragraphs: [
          'During a harvest, several products can come off the same patch of land. A bundle of ears includes grain, stalks and parts of the plant that protect the grain. Threshing separates much of the crop from the stalks. Winnowing uses moving air to carry away lighter material. Some grains retain a tough covering that requires further work before cooking.',
          'Imagine a family that takes part of the crop home in the ear and sends the rest away after cleaning. The family’s rubbish could contain the best evidence for identifying the plant. The recipient might have a larger supply of grain and leave very little chaff. A field, a processing area and a store can tell different stories about the same harvest.',
          'Archaeologists studying early cereals in Southwest Asia face this problem across many settlements. They use the shape of chaff and the character of other plants found with it to investigate cultivation. An ancient grain account offers another perspective on movement. It records categories worth keeping track of after people had already done much of the work of growing food.',
        ],
        sources: [
          ['farming', 1],
          ['farming', 2],
        ],
      },
      {
        title: 'What a scribe chose to preserve',
        paragraphs: [
          'Several millennia later, in southern Mesopotamia, a writer pressed signs into clay. The Metropolitan Museum dates the surviving tablet to about 3100–2900 BCE. Its catalogue identifies barley and emmer, a kind of wheat. The museum interprets the record as an account of deliveries and distributions. An early script could express quantities and commodities while leaving the action to a reader who already knew the business of the office.',
          'Imagine a storekeeper checking a stack of such records at the end of the day. If an entry describes grain due from a household, it represents a claim on the future. If it describes grain already delivered, it belongs in the store balance. If it records a ration that has gone out, the balance should fall. The same quantity can appear in very different calculations.',
          'A historian can ask how the office kept those meanings straight. Perhaps the position of an entry, a seal or its association with another tablet mattered. A repeated format across many records would give us a way to test that idea. The single account gives us a reason to look for the rest of the system.',
        ],
        sources: [
          ['clay-accounts', 1],
          ['clay-accounts', 2],
        ],
      },
    ],
    exercise: {
      title: 'A storekeeper’s uncertain balance',
      rows: [
        ['Opening', 'In a fictional store the keeper counts 18 measures of barley.'],
        ['Clay entry', 'A second entry reads “House C, 5 measures of barley”. The action is missing.'],
        [
          'Closing',
          'The keeper counts 13 measures. A separate note records no other changes to the store that day.',
        ],
      ],
      choices: [
        ['House C delivered five measures.', 'Adding five to the opening stock would give 23.'],
        [
          'House C owes five measures next month.',
          'A promise of a future delivery would leave the stock at 18 today.',
        ],
        [
          'Five measures left the store for House C.',
          'Subtracting five gives the observed balance of 13. This reading relies on the separate note about other changes.',
        ],
      ],
      question: 'Which reading agrees with the closing count under these assumptions?',
      answer: 2,
      task: 'Reconstruct the two possible balances if the clay entry were a delivery or an issue. Now remove the note about other changes. Supply a second story that ends at 13. Give one kind of evidence from a store floor and one from a written record that could help distinguish them.',
      example:
        'If the entry records an issue, the balance is 18 − 5 = 13. A delivery would give 18 + 5 = 23. Without the separate note, a delivery of five and an unrecorded issue of ten could also leave thirteen. I would look for a second account recording a quantity going to another household and compare the signs around each entry. An excavated deposit of barley chaff near a store could show that someone processed grain there. I would need a much more precise link between the deposit and the day’s work to use it to settle the balance.',
    },
  },
  'field-ochre': {
    title: 'A hole in a shell',
    sections: [
      {
        title: 'What the shore can do',
        paragraphs: [
          'On the southern coast of Africa, a shell with a hole in it could come to a collector ready to wear. Water and sand grind against hard surfaces. Predators make openings in shells. A person could also make a hole or enlarge one. For the researchers who examined the small shells from Blombos Cave, the first challenge was to find a way to tell those histories apart.',
          'Start with the opening through which a living animal extended its body. This opening has a lip. A second opening near the lip can give a thread a convenient route through the shell. Pass a cord through the opening and out through the hole. Pull gently. Which parts do you expect to rub against the cord or against the next shell?',
          'The team identified the shells as belonging to a species called Nassarius kraussianus. They compared the ancient group with living animals and shells collected from modern deposits. In the ancient group, 88 percent had a perforation on the back near the lip. That particular kind of opening occurred in about 9 percent of naturally pierced shells in the modern deposits. The comparison gives a reason to investigate deliberate selection or manufacture.',
        ],
        sources: [['ochre', 4]],
      },
      {
        title: 'A string that disappeared',
        paragraphs: [
          'A person who picked up suitable shells along the shore could create a very distinctive collection. The frequency of a kind of hole tells us something about selection. To make a case for use, the researchers looked for wear. Some shells had little flattened patches on the outer lip. Their position offered a way to test the idea of contact between neighbouring shells.',
          'The excavation also recorded groups of shells lying close together, sometimes several in one small area. A thread would decay much more readily than the shells it held. A scatter of small objects might be what remained of a single ornament. The same pattern might result from a collection kept in a bag. The wear gives the argument for stringing a second line of support.',
          'Compare this with the engraved ochre from the same cave. One object preserves a series of strokes. The other preserves marks of repeated contact. Both can tell us about choices made by people who handled them. To say that the wearer belonged to a particular group would require a way to connect the pattern with its social meaning.',
        ],
        sources: [
          ['ochre', 4],
          ['ochre', 1],
        ],
      },
    ],
    exercise: {
      title: 'A collection of perforations',
      rows: [
        [
          'Ancient group',
          'About 88% of the studied shells have a hole in the same position near the lip.',
        ],
        [
          'Modern comparison',
          'About 9% of naturally pierced shells in the comparison have this kind of hole.',
        ],
        ['Surface', 'Small flattened patches occur where adjacent shells could have rubbed.'],
      ],
      choices: [
        [
          'All the holes were made with a single sharp tool.',
          'A frequent hole type could result from selection. The observations supply no unique tool.',
        ],
        [
          'The wear proves that the shells belonged to one individual.',
          'The marks could form during repeated handling by several people.',
        ],
        [
          'People likely selected or made suitable openings and used the shells together.',
          'The distinctive openings and contact wear support two parts of the interpretation.',
        ],
      ],
      question: 'What is the strongest interpretation of these observations?',
      answer: 2,
      task: 'Draft a museum record with a separate claim about selection and another about use. Calculate the difference in frequency in percentage points. Describe a controlled comparison that could distinguish contact between shells from abrasion on a beach. Give a reason for keeping the museum specimens out of your experiment.',
      example:
        'The ancient group shows the distinctive hole about 79 percentage points more often than the naturally pierced comparison group. A collector could have selected suitable shells or made openings. Flattened patches suggest repeated contact. I would photograph two groups of modern shells of the same kind, thread one group and expose the other to moving sand. I would compare the location and shape of new wear on each group with photographs of the ancient shells. The museum specimens preserve the very surfaces we want to study. Using them would add marks that future researchers could mistake for ancient wear.',
    },
  },
  'connect-ochre': {
    title: 'A reader who knows the knots',
    sections: [
      {
        title: 'A pattern without a key',
        paragraphs: [
          'Imagine two visitors looking at a piece of engraved ochre from Blombos. One notices the angle of the crossing lines. The other counts their intersections. Each can make a description that someone else could check. They have already made different choices about which feature deserves attention.',
          'A way to test the counting proposal would be to find a series of pieces from a secure context. Perhaps a recurring set of marks changes in number while its shape stays the same. If every example preserves the same arrangement, the record could instead reflect a convention for decoration or a sign that people recognised. The discovery of another piece could strengthen the case for a convention without telling us what it meant.',
          'A useful comparison comes from a much later society in the Andes. It gives us a chance to see what happens when a method for reading some of the marks survives.',
        ],
        sources: [
          ['ochre', 1],
          ['ochre', 3],
        ],
      },
      {
        title: 'How a cord carries a number',
        paragraphs: [
          'The Cleveland Museum of Art holds a khipu made of knotted and twisted cotton and wool. A thick main cord carries thinner ones. Look at the photograph and follow one strand down from its attachment. A knot far from the main cord can have a different value from a knot closer to it. Some cords also hang from another pendant. Their attachment points preserve relationships between entries.',
          'For many numerical khipus a reader can distinguish units, tens and hundreds by position. A figure-eight knot in the units position stands for one. A long knot with several turns can represent a larger number of units. Higher positions can use groups of simple overhand knots. Learning those rules changes the questions a reader can ask.',
          'Imagine finding three cords with the values 17, 24 and 41. The third equals the sum of the first two. If the same relationship recurs throughout an object, it could reveal the way a keeper checked totals. The numbers alone leave the subject of the account open. A reader who knows a rule for arithmetic can still need a specialist to explain whose goods or obligations the cord describes.',
        ],
        sources: [
          ['khipu', 2],
          ['khipu', 1],
        ],
      },
    ],
    exercise: {
      title: 'Read a practice khipu',
      rows: [
        [
          'Pendant A',
          'Two overhand knots in the tens position and a long knot with four turns in the units position.',
        ],
        [
          'Pendant B',
          'One overhand knot in the tens position and a long knot with seven turns in the units position.',
        ],
        [
          'Pendant C',
          'Four overhand knots in the tens position and one figure-eight knot in the units position.',
        ],
      ],
      choices: [
        [
          'Cord C counts forty-one animals owed to a ruler.',
          'The knots give a number. The object and the relationship between people need another source.',
        ],
        [
          'The value of C equals the sum of A and B.',
          'The readings are 24, 17 and 41. The equality is visible once the convention is known.',
        ],
        [
          'Every crossing on the Blombos plaque also stands for one unit.',
          'A convention for Andean cords gives no direct reading of an earlier African engraving.',
        ],
      ],
      question: 'Which claim can you check with the numerical convention?',
      answer: 1,
      task: 'Write the arithmetic for the three pendants. Design a fourth cord for the number 42 using the rules above. A reader thinks the third entry is a total. Describe a second observation that would make you more confident. Finish with a question about the engraving that a count of its lines cannot settle.',
      example:
        'I read 20 + 4 = 24, 10 + 7 = 17 and 40 + 1 = 41. The first two add to the third. My fourth cord has four overhand knots in the tens position and a long knot with two turns in the units position. I would look for another group of three pendants in the same arrangement where the last value also equals the sum of the first two. Repetition would make a check total plausible. At Blombos I could count the strokes, but I would still want to know whether a change in the number of lines mattered to the maker.',
    },
  },
  'field-rooftops': {
    title: 'How many times can a room be renewed?',
    sections: [
      {
        title: 'Two walls where one might do',
        paragraphs: [
          'Imagine making mud bricks outside a house on the Anatolian plain. You need soil, water, somewhere for the bricks to dry and a way of getting them to the building site. Your neighbour has already built a wall along the edge of the space you want. Sharing that wall could save you a great deal of work.',
          'The excavators at Çatalhöyük found a different solution. Houses could stand side by side with separate outer walls pressed against each other. A household could take down its own structure and build again with less risk of opening the neighbour’s room to the weather. The extra wall made independent repairs possible. It also took up space that someone might otherwise have used for storage.',
          'A roof opening gave access to the main room. The builders set timber posts into the structure and made raised platforms for activities including sleep. The position of an oven near the way in made the opening useful for smoke as well as movement. Before deciding where to build, a household had to consider the work that would take place inside.',
        ],
        sources: [
          ['rooftops', 1],
          ['rooftops', 2],
        ],
      },
      {
        title: 'A record under the paint',
        paragraphs: [
          'The excavation guide reports evidence of as many as 450 applications of plaster in some houses. Each new coating could cover soot, a repair or a painted design. A wall could look fresh while preserving evidence of decades of attention just below the surface.',
          'How often did that work happen? Divide a span of years by the number of coatings and you get an average interval. A family might plaster every week during a season of heavy use and then wait a year. A single corner might receive special attention. Matching layers around the room would help establish whether each application represented a household project or a small repair.',
          'The difference matters to a history of the people who lived there. A plan shows how much floor space they had. A sequence of surfaces records decisions about where to spend their time. Looking closely at a small patch of wall can bring us closer to the rhythm of life in the house than a survey of the whole town.',
        ],
        sources: [
          ['rooftops', 1],
          ['rooftops', 2],
        ],
      },
    ],
    exercise: {
      title: 'A wall in a teaching excavation',
      rows: [
        ['House lifetime', 'Two estimates place the period of use at 45 or 90 years.'],
        [
          'Main room',
          'A sample beside the oven has 450 layers of plaster including the original finish.',
        ],
        [
          'Storage room',
          'A sample from a side room has 90 layers. A section of wall may have been rebuilt.',
        ],
      ],
      choices: [
        [
          'The two estimates imply averages of 10 or 5 applications a year.',
          'Divide the number of layers by each possible span. The result depends on the lifetime of the wall.',
        ],
        [
          'The family replastered the entire house exactly once a month.',
          'A layer count cannot establish a calendar of work or the area covered each time.',
        ],
        [
          'The storage room was built exactly 36 years later.',
          'A lower count could reflect a repair, a different rate of plastering or later construction.',
        ],
      ],
      question: 'What can we infer from the main-room sample?',
      answer: 0,
      task: 'Calculate how many weeks each application represents on average under both estimates, using 52 weeks per year. Write a conservation note proposing two places to sample next. Explain how unequal layer counts in the two rooms could result from the same period of occupation.',
      example:
        'At 45 years I get ten applications per year, an average of 5.2 weeks per layer. At 90 years I get five per year, or 10.4 weeks per layer. These estimates assume the whole sequence survives. I would sample a wall away from the oven and a corner where the storage room meets the main room. The people who lived here might have renewed the plaster beside a smoky oven frequently and worked on the store only occasionally. A join between an older wall and a new one would give us another way to explain the shorter sequence.',
    },
  },
  'connect-rooftops': {
    title: 'What a neighbour can repair',
    sections: [
      {
        title: 'A roof is also a route',
        paragraphs: [
          'The people who built at Çatalhöyük could put an outer wall against the wall of the next house. That arrangement gave each household some control over the life of its building. Now look above those walls. How could a neighbour reach a house in the middle of the block while another household rebuilt a roof along the way?',
          'A gap of a few steps could matter. A child could perhaps climb around the work. A person carrying a jar might need a much wider path. A visitor with a load of firewood might ask people in a different house for passage. The roof was both part of a particular dwelling and a surface across which others could travel.',
          'A reconstruction drawing can show how such a journey might have worked. To claim a regular right of passage, we would want evidence about the people who had permission to use it. Repeated access points and repairs could help locate a busy route. An agreement about its use could have been entirely spoken.',
        ],
        sources: [
          ['rooftops', 1],
          ['rooftops', 2],
        ],
      },
      {
        title: 'The channel under First Street',
        paragraphs: [
          'In Mohenjo-daro the connection between a house and its neighbours could run below the street. Builders fitted fired bricks together and sealed the joints with mud mortar. Special bricks helped shape corners. Wastewater from a house could pass through a chute into a channel that served other properties.',
          'A mason repairing that connection had to think about the height of the street. Builders sometimes kept using a drain while raising its walls with additional brickwork. The example at the end of First Street in the DK-G area reached a depth of two metres in places. A surveyor who measured only the latest street surface could miss earlier choices about the route.',
          'The two settlements offer different ways to investigate cooperation. A householder on a roof might be able to see the whole obstruction. A person whose outlet backed up might have to follow the channel and look under covers to find the fault. A neighbour who lived some distance away could hold the answer.',
        ],
        sources: [
          ['indus', 1],
          ['indus', 3],
        ],
      },
    ],
    exercise: {
      title: 'An interruption in each block',
      rows: [
        [
          'Roof paths',
          'In a model block, A connects to B and B connects to C. A second path joins A to D and D to C.',
        ],
        [
          'Roof repair',
          'Builders close the path from B to C. The other three paths remain open in both directions.',
        ],
        [
          'Drain repair',
          'Water from A and B joins a single drain that runs past C to the outlet. A blockage lies just beyond C.',
        ],
      ],
      choices: [
        [
          'The roof closure isolates C and the blockage affects C alone.',
          'The path through D remains available. The shared drain receives water from further up the street.',
        ],
        [
          'Water can take the same detour as people on the roofs.',
          'The drainage plan has a single outlet. A detour needs an additional channel.',
        ],
        [
          'People can still travel from B to C, while the blockage threatens all three houses.',
          'The route runs through A and D. The obstruction lies downstream of all three outlets.',
        ],
      ],
      question: 'Which outcome follows from the two plans?',
      answer: 2,
      task: 'Draw the shortest open path from B to C. Count the crossings before and during repairs. Write a message to residents about who must agree to a temporary route and who needs to know about the blocked drain. Give one observation from each site that could change your plan.',
      example:
        'Before the repair B could reach C in one crossing. The detour B–A–D–C needs three. I would ask the occupants of A and D whether people could cross their roofs with loads. If the opening at D were too narrow or the roofs were at different heights, the route might fail. At Mohenjo-daro I would warn the households at A, B and C and inspect the shared channel beyond C. A second outlet with a lower bed could change the risk upstream. I would check the level and date of that outlet before adding it to the plan.',
    },
  },
  'field-settlement': {
    title: 'A landscape of small places',
    sections: [
      {
        title: 'The long interval before the city',
        paragraphs: [
          'Look at Mesopotamia on a map. The Tigris and Euphrates bring water and soil from mountain country towards the Persian Gulf. The land between them looks like a natural place for growing food. The question for someone living there was whether the river would put enough water in the right place at the right time.',
          'Farming reached parts of Mesopotamia by about 8000 BCE. For roughly two thousand years many people lived in villages of only a hundred or two hundred residents. Settlement expanded into the wetter southern plain around 5500 BCE. By about 4500 BCE some communities had grown to thousands of people. These dates give us time to investigate the choices that came between planting a crop and building a city.',
          'A household could use a small channel to bring water into a field. Several households could put more labour into a larger channel or a bank that kept a flood away from a cluster of buildings. That work creates a new problem. Each group has an interest in the moment when people open the waterway. The person who works upstream can affect the crop of somebody far away.',
        ],
        sources: [
          ['settlement', 1],
          ['uruk', 1],
        ],
      },
      {
        title: 'Counting beyond the city wall',
        paragraphs: [
          'One reconstruction of the southern plain at the end of the fourth millennium BCE describes at least 124 small villages, twenty towns and twenty smaller urban centres alongside the great city of Uruk. People lived at many scales of settlement at the same time. The city’s growth therefore gives us a question about the countryside. Who stayed to work fields and who travelled to the city to sell goods?',
          'Try estimating the number of people in the smaller places before you add the city. A hundred residents in each of 124 villages would give a total of 12,400. The smaller urban centres together could support many more people than a single famous city. A map that labelled only Uruk would hide most of this population.',
          'Archaeologists may have an easier time seeing a high mound from a distance than finding a small settlement buried by river sediment. A regional total inherits uncertainty from the size of each place and from the places the survey missed. That makes a survey of empty ground part of the history of urban life.',
        ],
        sources: [
          ['uruk', 1],
          ['settlement', 2],
        ],
      },
    ],
    exercise: {
      title: 'How much does one great city count?',
      rows: [
        ['Villages', 'Model the survey as 124 villages with 100 people each.'],
        ['Towns', 'Use 20 towns with 2,000 people each and 20 smaller urban centres with 5,000 each.'],
        ['Uruk', 'Use an upper estimate of 50,000 people.'],
      ],
      choices: [
        [
          'In Uruk, which contains a majority of the region’s population.',
          'Its 50,000 residents form less than a quarter of the model total.',
        ],
        [
          'In the twenty smaller urban centres taken together.',
          'Their combined 100,000 exceeds the population in any other category.',
        ],
        [
          'In the villages, because there are more villages than towns.',
          'The count of settlements gives a different result from the count of their residents.',
        ],
      ],
      question: 'In this simplified reconstruction, where do the most people live?',
      answer: 1,
      task: 'Calculate the model total and Uruk’s share. Repeat after halving the estimate for each smaller urban centre. Write a caption for a map of this region. Explain how a survey that missed buried villages could change the picture.',
      example:
        'The first total is 12,400 + 40,000 + 100,000 + 50,000 = 202,400. Uruk accounts for about 24.7 percent. If the smaller centres each hold 2,500 people, the total falls to 152,400 and Uruk’s share rises to about 32.8 percent. I would call this a model of a region with many important centres. A small number of very visible sites could dominate the map. If surveyors discovered more villages under river deposits, the rural population in the model would rise and Uruk’s share would fall again.',
    },
  },
  'connect-settlement': {
    title: 'A bowl can travel without an army',
    sections: [
      {
        title: 'What a city needs from other places',
        paragraphs: [
          'A city of mud brick in southern Mesopotamia could draw on material from its own riverbanks. A metalworker making bronze faced a different problem. Bronze combines copper with another metal, commonly tin. Obtaining the ingredients required connections with people who had access to ores. A city could employ specialists precisely because it had ways to bring in materials from far away.',
          'Think about a merchant carrying a small load of metal away from the city. The return cargo could be large or small. A boat might carry containers of grain. Another trip might involve exchanging goods by weight. The merchant needs knowledge of people, prices and routes as well as a means of transport. A new exchange relationship can help a workshop grow without adding a single house to its neighbourhood.',
          'By the fourth millennium BCE the scale of urban life in Sumer had changed considerably. Traces of exchange give us a way to ask how people in different places participated in that change. They also raise a difficult question about influence. Does the spread of a familiar object show that the people of one city controlled its neighbours?',
        ],
        sources: [
          ['settlement', 1],
          ['uruk', 1],
        ],
      },
      {
        title: 'A familiar bowl in a different kitchen',
        paragraphs: [
          'A vessel with a sloping side and a bevelled rim turns up in great numbers across a wide part of Southwest Asia. It is easy to imagine an official in a large town using many similar bowls to hand out food. The idea becomes tempting when a similar vessel appears far away. Perhaps a distant official worked on behalf of the same institution.',
          'The team that studied bowls at Shakhi Kora in the Kurdistan region of Iraq asked a question about their contents. Chemical traces suggested meat and possibly dairy foods. The result opens room for local uses of a shape often associated with bread or grain. The people in a settlement could adopt a useful form and fill it with a dish they already knew how to make.',
          'Try separating the journey of a bowl from the journey of an idea. A potter can imitate a vessel after seeing it once. A trader can carry a finished bowl. A new group of settlers can bring its own potters. Each story predicts a different relationship between the clay in a bowl and the place where someone found it.',
        ],
        sources: [['uruk', 2]],
      },
    ],
    exercise: {
      title: 'A workshop at the edge of a city',
      rows: [
        ['Clay', 'In a practice survey, broken vessels match the mineral mixture in local clay.'],
        [
          'Workshop',
          'Several misfired bowls of the same shape lie beside a place where people fired pottery.',
        ],
        ['Kitchen', 'One bowl has traces of animal fats. The shape also occurs at a distant city.'],
      ],
      choices: [
        [
          'Every bowl arrived from the distant city filled with grain.',
          'The firing waste points to local production. The residue gives evidence of a different use.',
        ],
        [
          'The deposit identifies the official who ordered the bowls.',
          'A production site tells us little about who controlled it without further records.',
        ],
        [
          'People near the workshop made this form and at least one vessel held animal products.',
          'The clay, firing waste and residue support complementary claims about making and use.',
        ],
      ],
      question: 'Which claim has the strongest support?',
      answer: 2,
      task: 'Prepare two explanations for the shared form. In one a potter moved, and in the other a local craftworker copied a bowl. Make a prediction about how the makers formed the clay in each case. What evidence would you need before calling either workshop a branch of a city administration?',
      example:
        'A potter who moved might bring a familiar sequence of hand movements, tools and firing methods. A local maker could copy the outer profile while using the technique already familiar in the workshop. I would compare marks inside the vessels and broken pieces that reveal how walls were built up. A close match could also result from teaching or imitation, so the technique alone leaves the maker’s birthplace open. A series of accounts connecting the workshop to a city office, with deliveries and quantities that matched local evidence, would make a stronger case for administrative control.',
    },
  },
  'build-origins': {
    title: 'A museum case with a missing object',
    sections: [
      {
        title: 'The difference between a find and a reconstruction',
        paragraphs: [
          'Your museum has space for three objects. You have a photograph of a flaked stone from Gona, a drawing of the underground stem recovered at Border Cave and a fine replica of a wooden digging stick. The replica is the easiest object to recognise. A visitor might reasonably give it the most attention.',
          'The real history of the stick is a surprise. Researchers know of a wooden digging tool at Border Cave dated to about 40,000 years ago. The early evidence for cooked rhizomes at the cave goes back about 170,000 years. A colleague proposes using the stick to explain how people might have loosened the soil. The replica can help the visitor imagine a task. Its placement could also suggest that the ancient tool and the charred plant were found together.',
          'The photo of the stone raises a different problem. A record from Gona identifies a core and fragments of stone from an excavation near an ancient river. If the photograph shows one attractive example from a different site, the label needs to identify it separately. A picture that illustrates a kind of object can be useful even when it illustrates a different discovery.',
        ],
        sources: [
          ['foragers', 3],
          ['reading-traces', 4],
        ],
      },
      {
        title: 'Build the display around a question',
        paragraphs: [
          'Choose an action that joins the exhibits. You could ask what it takes to open something. A blow opens a new surface in stone. A person digging for food opens the soil. Heat changes the texture of an underground plant and makes it easier to peel. A visitor can follow the three actions without assuming that the objects belonged to a single person.',
          'Now decide which action you can demonstrate. A photograph of the core can show where a flake came away. A line drawing can show which part of a plant grew below ground. A replica can invite the visitor to imagine a movement. Give the three things distinct captions and show how to find the evidence behind each one.',
          'A good trial layout can fit on a sheet of paper. Draw three rectangles. Put the place and age in the same position on each. Give your reconstruction a visible label next to the object itself. Read the three captions aloud in the order a visitor might encounter them. Listen for words such as “then” that imply a sequence of events.',
        ],
        sources: [
          ['reading-traces', 3],
          ['foragers', 1],
        ],
      },
    ],
    exercise: {
      title: 'Prepare an object list',
      rows: [
        [
          'Stone',
          'Gona, Ethiopia. A photographed core with scars from removed flakes. Approximate age of the deposit 2.6 million years.',
        ],
        [
          'Plant',
          'Border Cave, South Africa. A drawing of a charred Hypoxis rhizome from the ancient hearth deposits, about 170,000 years old.',
        ],
        [
          'Replica',
          'A modern model based on a digging tool from Border Cave dated to about 40,000 years ago.',
        ],
      ],
      choices: [
        [
          'Put the stick beside the plant under the single date 170,000 years ago.',
          'The shared date would give the tool the age of the plant.',
        ],
        [
          'Label the stick “the oldest tool here” because it looks weathered.',
          'The model is modern. Its appearance says little about the age of the original.',
        ],
        [
          'Give the replica a separate label with its own date and a question about earlier digging.',
          'The visitor can see what the model represents and why it is useful for thinking about earlier work.',
        ],
      ],
      question: 'Which display plan makes the role of the model clearest?',
      answer: 2,
      task: 'Sketch the three panels and write a short opening for an audio guide. Pick one object and draft a 60-word label with a visible detail, an interpretation and a question. Try replacing the photograph with a different example of a core. Mark the part of the label you would have to verify again.',
      example:
        'My opening asks “How can a stone, a plant and a model tell us about work at different times?” The first panel shows Gona. The second introduces the cave and the third is headed “A later tool”. My label reads “Gona, Ethiopia, about 2.6 million years ago. The core has hollows where pieces came away. The shape of those hollows and the flakes recovered nearby suggest repeated blows. Did anyone use the sharp edges for food? We would need a trace of use to answer that question.” With another image I would check the locality, the age and the marks on that particular core.',
    },
  },
  'revise-origins': {
    title: 'What did a visitor take away?',
    sections: [
      {
        title: 'Test the story without the labels',
        paragraphs: [
          'Give a reader your layout for twenty seconds. Ask what happened and where it happened. Write down the answer before offering any explanation. A visitor who links a stone from Ethiopia with a meal in South Africa may have understood the action you wanted to illustrate. The same visitor may have missed the length of time between the finds.',
          'At Gona, archaeologists could argue that stone fragments came from the same core by fitting them together. At Border Cave they compared the tissues of a charred stem with modern plants. These are different kinds of connection. One identifies parts of an object that were once joined. The other connects a specimen to a kind of plant. Both offer a reason to ask a visitor what the displayed pieces have in common.',
          'Imagine a reader saying that the two objects look as though they were found together. The problem could be the spacing, a single background photograph or a sentence in the audio guide. Change one of those features and try again with someone new. A second response can tell you whether the change helped.',
        ],
        sources: [
          ['reading-traces', 4],
          ['foragers', 3],
        ],
      },
      {
        title: 'Revise a claim without losing the action',
        paragraphs: [
          'Here is a sentence for an audio guide. “With this edge a gatherer cut the stem and put it on the fire.” It gives the listener a person and a sequence of vivid actions. It also makes a claim about the use of a particular stone. To keep the movement in the story, give the listener a task. “Follow the edge with your eye. What might it cut? Now travel south to a much later hearth where a plant survived the fire.”',
          'A change in wording can shift the reader’s attention from the outcome to the evidence. Keep one sentence in the guide that gives a confident result. Archaeologists really did recover charred underground stems. A listener can then hear the difference when you ask about a possible tool or method of gathering.',
          'For a final check, ask how the visitor would investigate an open question. If the answer involves a particular specimen or observation, the display has given them a path into the history. Record the strongest objection alongside your revision so that another student can learn from it.',
        ],
        sources: [
          ['foragers', 1],
          ['reading-traces', 3],
        ],
      },
    ],
    exercise: {
      title: 'Revise after a trial visit',
      rows: [
        [
          'Visitor A',
          'In this fictional trial a visitor says the sharp flake must have cut the cave plant because the pictures touch.',
        ],
        ['Visitor B', 'A visitor recognises a model but thinks it was made at the time of the hearth.'],
        ['Visitor C', 'A visitor knows the sites differ and asks what the heat did to the stem.'],
      ],
      choices: [
        [
          'Separate the sites, date the model’s original and add a question about the plant’s texture.',
          'This addresses the false connections while keeping a concrete question about cooking.',
        ],
        [
          'Enlarge the flake and show it beside a freshly cut stem.',
          'The new arrangement would reinforce the connection that misled the first visitor.',
        ],
        [
          'Remove the dates and replace the labels with a single account of human invention.',
          'Visitors would lose the information needed to distinguish the sites and the later tool.',
        ],
      ],
      question:
        'Which revision addresses the first two responses and gives the third visitor a reason to look closer?',
      answer: 0,
      task: 'Use one response from your own reader or the trial above. Describe the change you made and write the revised opening of your guide. Include a feature the listener can inspect, an inference and a reason to keep investigating. State how you would judge the next trial.',
      example:
        'My reader placed the flake in the cave. I separated the images and moved the date next to the stone. My revised guide opens “Look at the edge on the left. The stone came from Gona about 2.6 million years ago. Its shape suggests how someone could make a cutting edge. Now look at the dark stem on the right. Much later, at Border Cave, fire preserved an underground plant. Cooking could have made it easier to chew. Which tool helped people dig it up?” In the next trial I would ask where each object came from and which tool the visitor thinks the archaeologists found with the plant.',
    },
  },
}
