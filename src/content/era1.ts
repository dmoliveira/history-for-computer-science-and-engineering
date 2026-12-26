import type { Study } from './types.ts'

export const studies: Study[] = [
  {
    id: 'reading-traces',
    title: 'How to read a stone',
    date: 'c. 2.6 million years ago',
    year: -2600000,
    place: 'Gona, Ethiopia',
    coords: [40.6, 11.1],
    topic: 'Historical method',
    lead: 'A stone has a sharp edge. How do we get from that observation to a claim about someone who lived millions of years ago?',
    story: [
      'Start with a mark you can point to. Striking a rock called a core can detach a flake and leave a scar. One sharp fracture might occur naturally. A cluster of flakes that fit a core, with repeated blows from particular angles, makes a stronger case for deliberate work. Archaeologists call one early tradition of making such tools the Oldowan. At Gona in Ethiopia it goes back about 2.6 million years.',
      'A second site in East Africa changed the chronology. At Nyayanga in Kenya, archaeologists reported even older Oldowan tools and cut marks on hippopotamus bones. A cut can tell us about butchery while leaving open who killed the animal. Teeth of a human relative called Paranthropus turned up too. Finding teeth and tools together still leaves the maker’s identity open.',
      'Imagine trying to cut a strip of hide with a rounded pebble. A sharp edge would help. Picture a maker holding the pebble against a support and striking near an edge with a second stone. A small piece can detach. It has a fresh cutting edge, and the pebble carries a hollow where the piece used to be. Archaeologists call the detached piece a flake and the stone it came from a core. A hammerstone may show battered patches from the blows.',
      'The three pieces tell different parts of the story. The core records removals. A flake carries part of the old surface along with the new break. A hammerstone can go on striking many cores. Look at the Smithsonian’s photograph from Nyayanga. The object at the top, the core below it and the flakes in the bottom rows come from different finds. The arrangement helps us recognise a toolkit. A physical fit would give us a much stronger connection between particular pieces.',
      'At Gona, the team studied two places beside an ancient river in the Afar region. At OGS-6 they excavated tools in place. A bone with cut marks had come to light on the surface after erosion. At OGS-7, fragments of animal bone and stone artefacts turned up together in the sediment. The distinction matters. A surface find can be perfectly real and still be a poor guide to what lay beside it when it entered the ground.',
      'A current can sort stones by size and line up long pieces. The excavators at OGS-7 found a wide range of sizes, pieces that fitted together and no strong alignment. Many finds occupied a band less than ten centimetres thick. Together these clues make extensive movement by water less likely. A group could still have returned to the same bank on several occasions. The layer gives us a place to investigate without supplying a timetable of visits.',
      'A sharp flake makes cutting possible. A mark on bone brings us closer to an actual use. At Nyayanga, a cut on a hippo bone can be compared with the marks made when a sharp edge passes through flesh and touches bone. A different question asks how anyone gained access to the carcass. Someone might have found a dead animal. To argue for hunting, we would want evidence that links people to the animal’s death. The tool and the cut give us a starting point for that investigation.',
    ],
    headings: {
      '3': 'What a blow leaves behind',
      '5': 'Did a river bring the stones together?',
      '7': 'From a cutting edge to a meal',
    },
    workshop: {
      title: 'Count the finds at Gona',
      setup:
        'The analysis of finds larger than 2 cm at OGS-7 counted 7 cores, 76 whole flakes and 182 pieces of flaking debris. These are counts of pieces. The team excavated only part of the locality. Imagine a museum caption that says “Almost all the tools were flakes.”',
      task: 'Add the three counts. Find the share of whole flakes among all counted pieces, then calculate the share if you keep only whole flakes and cores. Write a caption that makes the denominator clear. What would you need to estimate the number of makers?',
      hint: 'Start by deciding whether a broken piece belongs in each denominator. A person can strike many flakes from one core.',
      solution:
        'There are 265 pieces. Whole flakes account for 76 ÷ 265, about 29%. Among the 83 cores and whole flakes, they account for about 92%. I would write “76 of the 265 selected pieces were whole flakes.” Counting people would require independent evidence about who worked here and how often they returned.',
    },
    returnVisit: {
      title: 'What disappears at the edge of a frame?',
      notes: [
        {
          source: 3,
          text: 'Look once more at the Nyayanga photograph. With the whole plate visible you can compare the battered surface of the striking tool with the edges of the flakes. The caption tells you that the pieces came from more than one year of fieldwork. A close crop of one edge could help a reader inspect its shape. It would hide the other pieces and their different recording dates.',
        },
        {
          source: 2,
          text: 'A second kind of selection appears in Dorothea Lange’s photographs from a California camp in 1936. The Library of Congress lists two versions of the familiar portrait of Florence Owens Thompson. In version 1a a thumb enters the foreground. In version 1 it has been removed. Compare both with a wider picture of the shelter. A change to one image and a change of viewpoint leave different traces.',
        },
      ],
      task: 'Prepare a label for a detail of the stone and a label for the portrait. Under each, add a sentence that a reader could verify only by opening a second image or the catalogue. Mark the operation involved in each change.',
      example:
        'For the stone I would write “The edge narrows to a sharp ridge. The full plate places this flake alongside examples of a core and a striking tool.” That change is a crop. For the photograph I would write “A mother looks to one side while two children turn their faces away. A second version preserves a thumb at the right edge.” The catalogue identifies retouching. The wider photograph adds a separate view. A sequence of pictures still leaves some decisions by each photographer open.',
    },
    lens: 'Treat a historical claim like a bug report. Separate what you observed, what might have caused it and the test that could prove you wrong. Unlike a software failure, the original event cannot be rerun.',
    prompt:
      'Inspect a core in the Smithsonian collection, or the later flint in the visual archive. Write three lines starting with “I see”, “I infer” and “I would check”. Make the last line a test between two explanations.',
    sample:
      'I see several adjacent scars on a core. I infer that a maker struck it repeatedly. I would check whether nearby flakes refit those scars and whether a natural rockfall produces the same pattern.',
    question: 'Which discovery most directly connects a particular flake to a core?',
    options: [
      'It was found next to the core',
      'The stones share a colour and grain',
      'The flake fits a scar on that core',
    ],
    answer: 2,
    hints: {
      '0': 'Nearby pieces may come from several different cores. What would match just one break?',
      '1': 'Several rocks from one outcrop can share those features. Look for an individual match.',
    },
    reason:
      'A physical refit links two surfaces from one fracture. Proximity and a shared rock type leave many possible histories.',
    sources: [
      {
        name: 'Smithsonian Human Origins · Early Stone Age Tools',
        url: 'https://humanorigins.si.edu/evidence/behavior/stone-tools/early-stone-age-tools',
        kind: 'Object',
        supports: [1, 3, 4],
        note: 'Open the core and flake pictures. Which edge could be the result of a blow? Use these examples to identify features, then check the date against newer finds.',
      },
      {
        name: 'Semaw et al. (2003) · Stone tools and bones from Gona',
        url: 'https://pubmed.ncbi.nlm.nih.gov/14529651/',
        kind: 'Research',
        supports: [1, 5],
        note: 'In the abstract, locate OGS-6 and OGS-7. The reported age belongs to finds from those localities. Treat claims about the earliest known tools as dated to publication.',
      },
      {
        name: 'Smithsonian Human Origins · Oldowan tools at 3 million years ago',
        url: 'https://humanorigins.si.edu/research/whats-hot-human-origins/oldowan-tools-3-million-years-ago',
        kind: 'Overview',
        supports: [2, 4, 7],
        note: 'Compare the captioned core, flakes and hippo bones with the older account. Ask which observation supports butchery and which would identify a toolmaker.',
      },
      {
        name: 'Semaw et al. · Gona excavations, pp. 171–172 (PDF)',
        kind: 'Research',
        url: 'https://scholarblogs.emory.edu/stoutlab/files/2013/07/Semaw-et-al-2003.pdf#page=3',
        note: 'Locate OGS-7 and the size threshold in the materials section. If the PDF is unavailable, use the counts in the exercise and compare them with the abstract in source 2.',
        supports: [5, 6, 7],
      },
    ],
  },
  {
    id: 'deep-time',
    title: 'Dates without a year zero',
    date: 'c. 300,000 years ago',
    year: -300000,
    place: 'Jebel Irhoud, Morocco',
    coords: [-8.87, 31.85],
    topic: 'Chronology',
    lead: 'A museum label says “about 300,000 years ago”. A textbook says “before 10,000 BCE”. Are they using the same clock?',
    story: [
      'At Jebel Irhoud in Morocco, researchers found early Homo sapiens fossils beside flint tools heated in fires. Heat resets a signal in the stone that builds up again with exposure to natural radiation. By measuring that signal, researchers estimated how long ago the flints were heated. Their weighted average was 315,000 ± 34,000 years. Applying that estimate to the fossils relies on the history of the deposit. What if the objects had been mixed later?',
      'For more recent events, BCE means before the Common Era and CE means Common Era. Larger BCE numbers come earlier. In the conventional historical calendar, 1 BCE is followed by 1 CE. The abbreviation c. means approximately. Astronomers can instead label 1 BCE as year 0, so a database needs to name its convention.',
      'A third convention can trip up a reader. In radiocarbon dating, BP counts from a fixed “present” of 1950. A radiocarbon age needs calibration to give a calendar estimate. The flint study used a different technique, thermoluminescence.',
      'Early excavations at Jebel Irhoud brought a human jaw to light. Decades later, the dating team returned to a tooth in that jaw. It gave a second way to approach the age of the people at the site. A tooth developed in a living person. A flint could have been struck from a core, carried elsewhere and heated much later.',
      'The researchers used a combination of uranium series dating and electron spin resonance for the tooth. Their revised estimate was 286,000 ± 32,000 years. The method depends in part on the radiation the tooth received while buried. Reconstructing that exposure matters. Two objects with the same accumulated signal could have spent different lengths of time in the ground if one received a larger dose each year.',
      'Try the arithmetic on the two estimates. Using the reported margins, the flint range runs from 281,000 to 349,000 years. The tooth range runs from 254,000 to 318,000 years. Both include 300,000. Their centres differ by 29,000 years, yet the measurements are compatible at the scale of their reported uncertainties. The overlap gives us a reason to take the proposed chronology seriously. It leaves open whether the two objects belong to the same visit.',
      '“A person lived here around 300,000 years ago” describes a dated presence. “Our species began here 300,000 years ago” would require a much wider search. It assumes that earlier members of the population would have left recognisable traces and that the places where they lived have been investigated. A new discovery could change the earliest known date while leaving the date of this deposit intact.',
      'Oxford’s radiocarbon example starts with half the concentration of the reference material. The conventional result is 5,568 BP. Past atmospheric concentrations varied, so researchers compare such results with material of known calendar age, including tree rings. A simple subtraction from 1950 misses that step.',
      'For BCE and CE labels, a different problem occurs at the boundary. Count the intervals from the start of 2 BCE to the start of 2 CE. One year takes you to 1 BCE, another to 1 CE and a third to 2 CE. With astronomical years the same calculation is 2 − (−1) = 3. Both methods work when you choose the convention before subtracting.',
    ],
    headings: {
      '4': 'Two clocks in one deposit',
      '6': 'How close is close?',
      '8': 'The calendar in a catalogue',
    },
    workshop: {
      title: 'Test a museum date converter',
      setup:
        'A curator enters four labels into a spreadsheet. They are 2 BCE, 1 BCE, 1 CE and 2 CE. The proposed rule stores BCE years as negative numbers and CE years as positive numbers. The catalogue must sort the labels and calculate elapsed time.',
      task: 'Test the rule across the boundary. Give a replacement rule using astronomical years. Decide how to store the uncertainty attached to the flint date without pretending it is an exact calendar year.',
      hint: 'Try the smallest crossing first. Count the intervals between consecutive year labels.',
      solution:
        'The first rule stores −2, −1, 1, 2. Sorting works, but it gives a two-year gap from 1 BCE to 1 CE. For BCE year n, store 1 − n. For CE year n, store n. Now the values are −1, 0, 1, 2. I would keep the flint measurement as a separate age with its method, units, uncertainty and original wording.',
    },
    returnVisit: {
      title: 'When does a count become a date?',
      notes: [
        {
          source: 3,
          text: 'A laboratory reports a radiocarbon age in years before a fixed reference year. A reader who sees the number alone may mistake it for a calendar date. The Oxford example of 5,568 BP tells us which convention the laboratory used. To place a sample in a calendar sequence, we still need the calibration and the range of calendar dates it permits.',
        },
        {
          source: 2,
          text: 'The Maya Long Count records elapsed days with several place values. The Smithsonian gives an example that a reader can check. It pairs 12.19.6.15.2 with 1 January 2000. Adding one to the last position advances the count by one day, with a carry when the position fills. A change of one in the tun position advances it by 360 days. Those are differences within the system. Relating the whole count to a Gregorian date depends on an agreed alignment.',
        },
      ],
      task: 'A museum wants to print a timeline from “5,568 BP”, “1 BCE”, “360 days” and “12.19.6.15.2”. Sort the entries you can place and write a short message for each entry the program should hold back. Then add one test for a date that might be approximate.',
      example:
        'I can put 1 BCE before the Smithsonian’s example using its stated alignment. I would retain the radiocarbon age and ask for its calibrated date range. For 360 days I would ask what event starts the count. If two calibrated ranges overlap, I would let the reader see both intervals and decline to give either event priority on the strength of their midpoints alone.',
    },
    lens: 'A sortable timeline needs a convention for dates and a separate field for uncertainty. A single point on our map or timeline is a reading aid. It cannot carry the full uncertainty of a fossil attribution.',
    prompt:
      'Order 300 BCE, 20 CE and 80 BCE. How many years separate the start of 80 BCE from the start of 20 CE? What changes if both labels say “about”?',
    sample:
      'The order is 300 BCE, 80 BCE, 20 CE. The gap is 80 + 20 − 1 = 99 years. Approximate dates make that an estimate, and close ranges might overlap.',
    question: 'Which year immediately follows 1 BCE in the conventional historical calendar?',
    options: ['0 CE', '2 BCE', '1 CE'],
    answer: 2,
    hints: {
      '0': 'Year zero appears in astronomical numbering. Which convention does a BCE/CE timeline use?',
      '1': 'On the BCE side, larger year numbers take you further into the past.',
    },
    reason:
      'The conventional sequence goes from 2 BCE to 1 BCE to 1 CE. Astronomical numbering uses a different convention.',
    sources: [
      {
        name: 'Richter et al. (2017) · The age of the Jebel Irhoud fossils',
        url: 'https://pubmed.ncbi.nlm.nih.gov/28593967/',
        kind: 'Research',
        supports: [1, 4, 5, 6, 7],
        note: 'In the abstract, find the weighted average for flints. Distinguish it from the independent estimate for a tooth. Explain why agreement would matter.',
      },
      {
        name: 'NASA · Year Dating Conventions',
        url: 'https://eclipse.gsfc.nasa.gov/SEhelp/dates.html',
        kind: 'Method',
        supports: [2, 8, 9],
        note: 'Compare the historical and astronomical year labels for 1 BC and 2 BC. Try storing the same dates under each convention.',
      },
      {
        name: 'University of Oxford · Radiocarbon calibration',
        url: 'https://c14.arch.ox.ac.uk/calibration.html',
        kind: 'Method',
        supports: [3, 8],
        note: 'Follow the half-concentration example in the explanation of radiocarbon age. Identify the reference year before attempting a conversion.',
      },
    ],
  },
  {
    id: 'mobility',
    title: 'Many routes out of Africa',
    date: 'c. 85,000 years ago',
    year: -85000,
    place: 'Al Wusta, Arabia',
    coords: [38.9, 27.8],
    topic: 'Migration',
    lead: 'A map shows one thick arrow crossing a coastline. How many journeys could be hidden inside it?',
    story: [
      'A finger bone found beside an ancient lake at Al Wusta in Arabia puts Homo sapiens there by about 85,000 years ago. Freshwater snails and hippopotamus remains help us picture the setting. The desert we see on a map today would be a poor guide to the water available then. Several paths from Africa could reach the same dot.',
      'Groups moved within Africa and beyond at different times. Rainfall changed and lower sea levels exposed land that is now submerged. Fossils locate individuals. Tools tell us about activity. Genetic comparisons can suggest relationships between populations that left descendants. An early movement could leave a site but few descendants in populations sampled today. Contact with Neanderthals also complicates a simple branching tree.',
      'Find the Nefud Desert on a modern map of Saudi Arabia. The lake at Al Wusta would have looked quite different from the sand around the site today. A snail shell is small enough to overlook. A shell from a freshwater species tells us something specific about the water in which the animal lived. Hippopotamus remains and the sediments provide other clues. Together they support a reconstruction of grassland with fresh water available inland.',
      'Imagine planning a journey on foot with a group that needs water each day. A valley with a chain of lakes might make movement possible for a time. A later dry period could leave the same route much harder to use. Finding one lake gives us evidence for conditions at one place. To draw a whole corridor, we would need to date other water sources and establish that travellers could have reached them in sequence.',
      'A finger bone is a small sample of a person. The team made a three-dimensional scan and compared its shape with bones from living humans, other primates and extinct human relatives. The comparison supported attribution to Homo sapiens. That identifies a species through anatomy. It leaves the individual’s birthplace open. A person born beside the lake could be evidence of a much earlier journey made by their ancestors.',
      'Researchers also sampled tiny areas of the fossil to measure ratios of uranium and its decay products. Their estimate for the bone was about 88,000 years. Other dates from animal fossils and sediments placed the site around 90,000 years ago. The lesson’s “by about 85,000 years ago” expresses a conservative claim about presence. Keep the rounded claim separate from the results of each measurement.',
      'A story of one departure from Africa and a single line of descendants would be easy to draw. Evidence of relationships among different human groups complicates it. In Siberia, DNA from one individual showed that her mother was Neanderthal and her father Denisovan. That result gives unusually direct evidence of contact between those groups. It illustrates what a genetic record can show without supplying a route for the people at Al Wusta.',
    ],
    headings: {
      '3': 'A desert with a lake',
      '5': 'How a finger bone changes the map',
      '7': 'Several kinds of contact',
    },
    workshop: {
      title: 'Draw a route that could fail',
      setup:
        'Use a fictional chain of water sources. A spring lies 16 km from a lake. A second spring lies 18 km beyond the lake. A coastal route between the springs is 44 km long, with water halfway along. Assume a group can travel at most 20 km between reliable sources.',
      task: 'Draw both routes. Which works in the wet period? What happens if the lake dries up? A new survey reports a second coastal source 15 km from the first spring. Decide whether it changes your answer and state what a dated shell could establish.',
      hint: 'Check each gap separately. The total length of the journey hides the longest stretch without water.',
      solution:
        'The inland gaps of 16 and 18 km both work. Without the lake the gap is 34 km. The coast initially has two gaps of 22 km. Adding the source at kilometre 15 gives gaps of 15, 7 and 22 km. The final gap still exceeds the limit. A dated shell could support the presence of water at one place, leaving the rest of the route to be tested.',
    },
    returnVisit: {
      title: 'A destination and a way to reach it',
      notes: [
        {
          source: 2,
          text: 'The Al Wusta fossil establishes a human presence inland. A route map would add claims about where a journey began, which direction people travelled and the sequence of places they passed. A dated lake would help with water supply. A scatter of finds of different ages could represent many journeys through the region.',
        },
        {
          source: 1,
          text: 'Nainoa Thompson describes a different sort of evidence. A navigator learns where stars rise and set relative to the horizon, then keeps track of speed, direction and time from a known departure point. Waves and other signs can help sustain a course when the sky changes. His account explains a method from experience. It also makes clear why seeing a familiar star alone cannot fix a canoe’s position.',
        },
      ],
      task: 'Make two legends for an atlas. Under “presence”, give one symbol for a human find and one for independent environmental evidence. Under “navigation”, distinguish an account of a technique from a proposed track. Write a warning for anyone who wants to join two dated finds with a single arrow.',
      example:
        'I would use a dot for the bone and a ring for the reconstructed lake. For the navigation panel I would mark an observed star direction with a short bearing and use a dashed curve for a proposed crossing. Thompson’s account supports a description of skilled wayfinding in a particular tradition. To attribute that method to a specific earlier voyage I would seek evidence connecting its crew to the practice.',
    },
    lens: 'A graph permits crossings and return paths that a branching tree cannot express. Connect a line only when you can say whether it means movement, shared ancestry or the spread of a technique.',
    prompt:
      'Imagine two sites with similar tools and no human remains. Draw a movement explanation and an exchange explanation. Name an independent observation that might favour one.',
    sample:
      'A group might have moved between the sites. Alternatively, neighbours passed on a toolmaking technique. Dated human remains with evidence of movement during life could strengthen the first account without ruling out exchange.',
    question: 'How could a former coastal site now lie outside a survey of dry land?',
    options: [
      'The site predates the earliest boats',
      'An earlier shoreline is now submerged',
      'The group moved inland each winter',
    ],
    answer: 1,
    hints: {
      '0': 'People could live on a coast without crossing open water. Think about where that land is today.',
      '2': 'Seasonal movement might leave a smaller deposit. Would it put the original ground outside the survey?',
    },
    reason:
      'Sea levels changed. A survey limited to the present shoreline samples only some of the places people could have occupied.',
    sources: [
      {
        name: 'Groucutt et al. (2018) · Homo sapiens in Arabia by 85,000 years ago',
        url: 'https://pubmed.ncbi.nlm.nih.gov/29632352/',
        kind: 'Research',
        supports: [1, 5, 6],
        note: 'Find the age interval and the identification of the finger bone in the abstract. A presence by a certain date sets a bound on arrival. It does not fix the first crossing.',
      },
      {
        name: 'Max Planck Institute · The Al Wusta discovery',
        url: 'https://www.shh.mpg.de/891823/wusta',
        kind: 'Overview',
        supports: [1, 3, 4, 5, 6],
        note: 'Look for the freshwater animals reported from Al Wusta. Which part of the reconstruction comes from the environment around the fossil?',
      },
      {
        name: 'OpenStax · World History 1, §2.1 · Early Human Evolution and Migration',
        url: 'https://openstax.org/books/world-history-volume-1/pages/2-1-early-human-evolution-and-migration',
        kind: 'Overview',
        supports: [2, 4, 7],
        note: 'Find the account of movement out of Africa and evidence for contact between groups. Separate a proposed route from a family relationship.',
      },
    ],
  },
  {
    id: 'foragers',
    title: 'The work behind a meal',
    date: 'c. 170,000 years ago',
    year: -170000,
    place: 'Border Cave, South Africa',
    coords: [31.99, -27.02],
    topic: 'Labour & ecology',
    lead: 'If stone survives and baskets rot, whose work ends up in a textbook?',
    story: [
      'At Border Cave in South Africa, a fire did something unusual for the archaeological record. It charred underground plant stems called rhizomes. By comparing their shape and internal structure with modern plants, researchers identified them as members of the genus Hypoxis. Those blackened fragments preserve evidence of starchy food from about 170,000 years ago. How many meals left no trace at all?',
      'Gathering, hunting and fishing drew on detailed knowledge of local seasons. A shellfish bed, edible plants and a migrating herd each offered food at different times. Stone points survive easily. A digging stick can vanish and a woven trap may leave only an impression. The surviving material alone cannot tell us the share of each food in a diet or which members of a group gathered it.',
      'A rhizome is a stem that grows underground. It can store food for a plant and help it survive a difficult season. Finding a patch of edible plants requires knowledge of where to look and when to dig. The yellow flowers of some Hypoxis plants can make them easier to locate. A person can get at the underground part by loosening the soil. A wooden digging stick is one possible tool. The plant remains themselves offer little help in identifying the implement.',
      'At Border Cave in the Lebombo Mountains, archaeologists recovered 55 whole charred rhizomes. Their shape drew the attention of researchers Lyn Wadley and Christine Sievers. How could they distinguish one small blackened stem from another? They spent four years collecting modern plants from the area for comparison. A microscope revealed patterns in the tissue that carries water and nutrients, along with minute bundles of crystals.',
      'The team could make a strong case for the genus Hypoxis. Naming a particular species was harder. Several kinds grow in the region today, and the environment has changed over thousands of years. The modern plants tell us about the properties of possible foods. They give us a way to ask how heating a fibrous stem might make it easier to chew. They leave the precise recipe open.',
      'Think about the work between finding a plant and eating it. Someone has to dig it up, carry it, gather fuel and tend a fire. The surviving underground stems were found in a cave rather than in a patch of growing plants. Transport is therefore a reasonable inference. The researchers also raise the possibility of sharing. To go from shared space to a claim about who received food, we would need another line of evidence.',
      'A stone point is visible from a distance. A small plant fragment may blend into the dark soil around a hearth. If two excavators search differently, their collections can tell different stories about the very same meal. Begin by asking what each team looked for and what it could recover. Then ask which activities might have left several durable objects and which could have fed many people while leaving almost nothing behind.',
    ],
    headings: {
      '3': 'From the ground to the fire',
      '5': 'Which parts of a meal survive?',
      '7': 'Reading an uneven collection',
    },
    workshop: {
      title: 'Compare two excavation reports',
      setup:
        'Two imaginary teams excavate the same volume of soil. One collects visible objects and records 30 stone pieces and 3 plant fragments. The other uses a fine sieve and records 30 stone pieces and 18 plant fragments. A report claims that the second camp relied six times as much on plants.',
      task: 'Give two explanations for the difference. Design a small test that would help distinguish a difference in collection from a difference in diet. Decide what to count if a single charred stem breaks into several pieces.',
      hint: 'Ask whether the two teams could have recovered different numbers from soil with identical contents.',
      solution:
        'The fragment ratio is 18 ÷ 3 = 6. A finer screen could recover smaller pieces, and the second deposit might also contain more charred plants. I would split soil from one layer into equal samples and compare recovery methods, then apply the same method to both sites. I would record fragments and identifiable whole stems separately. Neither count measures the calories eaten.',
    },
    returnVisit: {
      title: 'Who gets named?',
      notes: [
        {
          source: 3,
          text: 'At Border Cave the fragile plant remains survive because they were charred. A wooden tool could have disappeared while the food it helped to collect survived. Even a good identification of the plant leaves the name of its collector beyond reach. The material gives us a way to reconstruct a task and a reason to ask who might have performed it.',
        },
        {
          source: 2,
          text: 'At South Shields in Roman Britain a stone carries names. The Latin inscription identifies Regina as the freedwoman and wife of Barates of Palmyra. It gives her age as thirty and identifies her people. The shorter Palmyrene text records the relationship in different terms. The monument gives a reader a particular description of Regina through the choices of someone who commemorated her.',
        },
      ],
      task: 'Draft two captions for an exhibition on work. Put an action in each. Underline the words that come directly from the evidence and circle any action that you have inferred. Add a question about labour that would require another record.',
      example:
        '“Charred stems at Border Cave suggest that people gathered and heated starchy plants. A digging tool may have helped.” For the Roman stone I would write “Barates commemorated Regina. A stoneworker cut the words, but the inscription gives no name for that worker.” The first caption raises a question about how plants were extracted. The second asks who paid the stoneworker and on what terms. The monument’s survival and its choice of names have different explanations.',
    },
    lens: 'A dataset can be accurate about the finds and misleading about the work. The process that selects what survives matters as much as the total number of observations.',
    prompt:
      'In a hypothetical collection, you count 80 stone tools and two baskets. Suppose one in two stone tools survives but only one basket in a hundred. Estimate original counts and say why they are uncertain.',
    sample:
      'The assumed rates imply about 160 tools and 200 baskets. The arithmetic reverses the apparent ranking, but survival rates vary by deposit and one tool may last through many meals.',
    question: 'What would best test the claim that a camp relied almost entirely on hunting?',
    options: [
      'Look for plant residues and food-processing traces',
      'Measure how often stone points broke in use',
      'Compare the ages of the animals in the camp',
    ],
    answer: 0,
    hints: {
      '1': 'That could reveal hunting activity. What evidence would detect a different source of calories?',
      '2': 'The ages could tell you about prey selection. Which foods leave no animal bones?',
    },
    reason:
      'Independent traces can reveal activities that the original collection systematically missed.',
    sources: [
      {
        name: 'Wadley et al. (2020) · Cooked starchy rhizomes in Africa',
        url: 'https://pubmed.ncbi.nlm.nih.gov/31896717/',
        kind: 'Research',
        supports: [1, 3, 5],
        note: 'The abstract identifies a genus and suggests a likely species. Underline the words that signal different levels of confidence.',
      },
      {
        name: 'OpenStax · World History 1, §2.2 · People in the Paleolithic Age',
        url: 'https://openstax.org/books/world-history-volume-1/pages/2-2-people-in-the-paleolithic-age',
        kind: 'Overview',
        supports: [2, 7],
        note: 'Find the list of food sources in the discussion of diet. Consider which items need exceptional conditions to survive at one site.',
      },
      {
        name: 'University of the Witwatersrand · Starchy food at Border Cave',
        kind: 'Research',
        url: 'https://www.wits.ac.za/news/latest-news/research-news/2020/2020-01/early-modern-humans-cooked-starchy-food-in-south-africa-170-000-years-ago.html',
        note: 'Find the account of the modern plant collection and the microscope work. Which features are visible inside a rhizome? What does the team infer about food sharing?',
        supports: [3, 4, 5, 6],
      },
    ],
  },
  {
    id: 'farming',
    title: 'When a seed stays on the stalk',
    date: 'c. 10,000 – 7500 BCE',
    year: -10000,
    place: 'Southwest Asia',
    coords: [38.4, 36.7],
    topic: 'Food systems',
    lead: 'A wild cereal that drops its ripe seeds is good at reproducing. A farmer carrying a bundle home may prefer the stubborn seeds that stay attached.',
    story: [
      'In Southwest Asia, people could sow and tend wild cereals for generations before the crop looked different. Cultivation is a practice. Domestication involves inherited change in a population. If ears that held on to their seeds reached home more often and supplied the next planting, those plants had an advantage.',
      'How could anyone check? The central stem of a cereal head is called the rachis. The way it breaks leaves a scar on the chaff. Researchers compare the proportions of wild and domesticated forms in dated layers. Across Southwest Asia the evidence for cultivation and for domesticated forms appears at different times in different places.',
      'Stores could feed people between harvests. They also needed protection from moisture, pests and appropriation. Crop failures could strike neighbours at the same time, and foraging continued alongside farming.',
      'Imagine returning to a stand of wild barley just as the ears ripen. In many plants the central stalk breaks into sections and the grains fall. That helps the plant spread its seeds. A collector arriving a little late may carry home a disproportionate number of ears that stayed intact. If the collector saves some for planting, the selection begins before anyone chooses which seeds to put into the ground.',
      'Now move the harvest earlier. The wild ears may still be attached, so the same way of gathering need not favour the same plants. A seed dropped in the field can grow without being carried home. Several kinds of selection can operate at once. The important question is which plants contribute to the next generation. Even deliberate cultivation can continue for a long time with little change in the traits archaeologists recognise.',
      'Archaeologists use the name Pre-Pottery Neolithic for early communities that lived before widespread pottery production in this region. In its earlier phase, people in both the southern-central Levant and the Upper Euphrates cultivated wild cereals. In the following phase, about 10,700 to 10,200 calibrated years before 1950, the pictures diverge. The Levantine samples include roughly 30% domesticated-type cereal chaff. Legumes figure prominently in the Upper Euphrates evidence.',
      'That percentage needs a careful label. Chaff includes the parts separated when people process a grain crop. A sample from a place where workers cleaned ears could contain a great deal of it. A sample from a cooking area might hold mostly clean grain. Even when the classification of every fragment is reliable, the places excavated can change the pattern. For a comparison, look for deposits with similar histories of processing and preservation.',
      'A permanent field also changes the cost of leaving. A family with stored grain can eat from last season’s work. It has a reason to return to the store and protect it. A household can still gather plants beyond its fields. At Çatalhöyük in Anatolia, the evidence points to both cultivated crops and gathered foods. The label “farming community” leaves room for different choices about food, labour and movement.',
    ],
    headings: {
      '4': 'Harvesting changes the next harvest',
      '6': 'Two regions, two histories',
      '8': 'Food between harvests',
    },
    workshop: {
      title: 'Which sample changes the story?',
      setup:
        'Consider two imaginary excavations. In a grain-processing area, 12 of 40 identifiable chaff fragments have domesticated traits. In a second area, 2 of 5 identifiable fragments have those traits. A museum wants one percentage for the entire settlement.',
      task: 'Calculate the two percentages and the pooled result. What happens if the second team finds five more fragments, all wild in form? Explain which claim about the settlement you would keep.',
      hint: 'A pooled percentage counts fragments. A simple average of the two percentages gives equal weight to the two areas.',
      solution:
        'The first sample gives 30% and the second 40%. Pooling gives 14 of 45, about 31%. With five additional wild fragments the second proportion falls to 20% and the pooled result to 28%. Both areas still contain fragments with domesticated traits. The ranking of the two areas is fragile, and neither estimate tells us what share of meals came from those cereals.',
    },
    returnVisit: {
      title: 'Seed for next year',
      notes: [
        {
          source: 1,
          text: 'A seed saved for sowing has an opportunity cost. Someone forgoes eating it today. When the next crop depends on what was saved, the choice can influence which traits become more common. A store that preserves quantities alone will hide the decision to reserve part of the harvest.',
        },
        {
          source: 1,
          text: 'A clay account from southern Mesopotamia gives us a later example of the difficulty of reading a store’s transactions. The Met identifies the signs on its tablet as probably referring to barley and emmer, a kind of wheat. The absence of verbs leaves the direction of transfer uncertain. The object cannot supply rules for the much earlier communities of the Levant.',
        },
      ],
      task: 'Design a fictional ledger. Ten measures arrive for planting and six for food. Two planting measures spoil. A household then receives permission to eat three of the remaining planting measures. Show the balance after each change and preserve the permission.',
      example:
        'I would start with two entries carrying a date, a purpose and a unit. After spoilage the balances are eight for planting and six for food. I would keep that loss separate from the transfer of three. The final balances are five and nine. A signed decision by the person responsible for the seed store would explain the change of purpose. An inventory total of fourteen alone would hide the risk to next year’s crop.',
    },
    lens: 'Storage moves a resource through time. It introduces loss, maintenance and questions of access. A store can be full while a household goes hungry.',
    prompt:
      'A village starts with 100 measures. It reserves 20 for seed and loses a tenth of the remaining grain. Can it supply eight households with ten measures each? Describe one choice.',
    sample:
      'It has 72 measures for food, eight short. Reducing the seed reserve risks next year’s crop. Supplementing with gathered foods depends on access and season.',
    question: 'What would be direct evidence for domestication over time?',
    options: [
      'A store containing wild grain',
      'A field with traces of irrigation',
      'A dated change in inherited seed traits',
    ],
    answer: 2,
    hints: {
      '0': 'Storage is compatible with gathering wild plants. Look for a change that persists in the next generation.',
      '1': 'Water control tells us about cultivation. What would tell us how the crop itself changed?',
    },
    reason:
      'A changing population of plants can show selection across generations. Gathering and storage by themselves do not demonstrate that change.',
    sources: [
      {
        name: 'Arranz-Otaegui et al. (2016) · Cereal cultivation and domestication in southwest Asia',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5150421/',
        kind: 'Research',
        supports: [1, 2, 4, 5, 6, 7],
        note: 'Search the study for “rachis” and compare scars on chaff with the authors’ evidence for cultivation. A few specimens cannot establish the whole harvest.',
      },
      {
        name: 'OpenStax · World History 1, §2.3 · The Neolithic Revolution',
        url: 'https://openstax.org/books/world-history-volume-1/pages/2-3-the-neolithic-revolution',
        kind: 'Overview',
        supports: [3, 8],
        note: 'Compare the account of wheat and barley with the mixture of farming and gathering at Çatalhöyük. Watch for changes in geographical scale.',
      },
    ],
  },
  {
    id: 'ochre',
    title: 'Did these lines mean something?',
    date: 'c. 77,000 – 75,000 years ago',
    year: -75000,
    place: 'Blombos Cave',
    coords: [21.22, -34.41],
    topic: 'Representation',
    lead: 'Crossing lines on a piece of red ochre invite a tempting translation. They look like a tally. What would make that more than a guess?',
    story: [
      'At Blombos Cave on the South African coast, researchers recovered a piece of ochre, an iron-rich pigment, with lines incised across its surface. The Smithsonian dates this particular plaque to about 77,000–75,000 years ago. The intersections support an argument for deliberate marking. A decorative design, a sign of affiliation and a record of quantity could all involve careful repetition.',
      'To defend a counting interpretation, look for groups of marks that change with a quantity measured independently. To defend a shared convention, compare examples across places and layers. One object could have carried several meanings. Modern viewers may supply patterns that mattered little to the maker. A similar question comes up with signs on cave walls. What evidence would turn a repeated sign into a case for writing?',
      'Hold a pencil over a drawing of the plaque. Follow one long line until it crosses a shorter one. On paper you can produce the same crossing by drawing either stroke first. On a cut surface the order may survive. The later tool can take away part of the wall of the earlier groove. A close inspection of that junction can give an archaeologist evidence about the order of two actions.',
      'Christopher Henshilwood and his colleagues reconstructed the order of cuts on a cross-hatched slab from Blombos. First came long parallel incisions, then lines at an angle to them. A shallow stroke crossed the slanting lines. The order suggests that the maker worked on a design in stages. It also gives us a new question. Did another person make a similar design by following the same sequence, or merely arrive at a similar arrangement?',
      'The cave also yielded 41 perforated marine shells in deposits about 77,000 years old. Some lay in small groups with similar patterns of wear. If someone threaded them together, the shells could have rubbed against one another in use. Compare that possibility with damage from shellfish moving within the sediment. The positions of worn surfaces and the way the shells cluster matter to the argument for an ornament.',
      'Traces of ochre inside the shells raise another question. The shells could have been coloured deliberately. A dyed thread or another surface could also have transferred the pigment during use. Each explanation suggests a place to inspect. Pigment deep in a perforation and pigment on an exposed face might record different events. A convincing reconstruction must account for where the traces occur.',
      'A person might recognise a repeated design without having a word for it. Red pigment can draw attention to an object. A pattern can also give someone a way to recognise its maker. For a tally, we should be able to explain what would change when the count changes. A claim about artistic skill asks for a different test. It might focus on the regularity of spacing or control of the cut.',
    ],
    headings: {
      '3': 'What the maker did first',
      '5': 'A second clue from the same cave',
      '7': 'The difference between a pattern and a message',
    },
    workshop: {
      title: 'Reconstruct a sequence',
      setup:
        'In a fictional microscope sketch, line B interrupts the wall of groove A. Line C interrupts B. Line D touches none of the others. A modern drawing puts D first because it is the longest.',
      task: 'List the order constraints and give two different sequences consistent with the sketch. Describe one discovery that would rule out the illustrator’s order. How much of a message could you read from that discovery?',
      hint: 'Draw an arrow from the earlier cut to the later cut wherever an intersection has a clear direction.',
      solution:
        'A comes before B, and B before C. D could occur at any point. Both D, A, B, C and A, B, D, C fit the evidence. A junction at which D cuts across B would rule out D first. Even a complete order would describe how the marks were made. Learning what a mark meant would require evidence linking it with an activity or a shared convention.',
    },
    returnVisit: {
      title: 'How much information fits in a drawing?',
      notes: [
        {
          source: 1,
          text: 'A sketch of the Blombos plaque can preserve the number and angles of lines. Two sketches may agree perfectly while one loses the shallow groove crossing the others. If the artist smooths the outlines, the next reader may also lose the clues that place one cut before another.',
        },
        {
          source: 1,
          text: 'In the Cleveland Museum’s Inka khipu a main cord carries other cords of different colours. Some hang close together and some carry subsidiary cords. A knot can occupy a particular position along a cord. In the photograph you can trace the arrangement. With the object itself, a researcher could examine how the fibres twist or how a knot passes around the strand.',
        },
      ],
      task: 'Draw a small version of each object. Make a second version for someone who cannot distinguish the colours in your first drawing. Include a key and choose one feature to leave uncertain. Ask a reader to reconstruct the pattern without seeing the original.',
      example:
        'I would use a dotted line for the shallow incision and leave the order of any unreadable crossings open. On the cord diagram I would write out the colours, draw the attachment points and mark each knot at its relative position. A single dot for each knot would lose its structure. A reader could reproduce my diagram exactly while still lacking a rule for interpreting the marks on the plaque.',
    },
    lens: 'A string of marks can be copied exactly without recovering its meaning. Distinguish the physical carrier, the pattern and the convention a reader would need. A modern encoding analogy is a question to test.',
    prompt:
      'Make two keys for the same six marks, one for a quantity and one for a group identity. Predict what a seventh mark on another object would mean under each.',
    sample:
      'In a tally the extra mark could indicate one more unit. In a badge the extra stroke might signal a different group. Compare contexts where a quantity can be checked independently.',
    question:
      'Which conclusion has the strongest support from a deliberately repeated incision pattern alone?',
    options: [
      'The marks constitute a counting system',
      'Several makers shared a writing system',
      'Someone arranged marks in a regular way',
    ],
    answer: 2,
    hints: {
      '0': 'Groups of lines may invite counting. What evidence identifies a unit or a rule for reading them?',
      '1': 'To infer a shared convention you would need comparable marks and contexts beyond this example.',
    },
    reason:
      'Physical organisation is visible. The unit, purpose and reading convention are further inferences.',
    sources: [
      {
        name: 'Smithsonian Human Origins · Blombos Ocher Plaque',
        url: 'https://humanorigins.si.edu/evidence/behavior/recording-information/blombos-ocher-plaque',
        kind: 'Object',
        supports: [1, 3, 7],
        note: 'Compare the close-up and the museum’s age range. Notice the cautious wording around counting. Can you see a quantity or only a pattern?',
      },
      {
        name: 'OpenStax · World History 1, §2.2 · People in the Paleolithic Age',
        url: 'https://openstax.org/books/world-history-volume-1/pages/2-2-people-in-the-paleolithic-age',
        kind: 'Overview',
        supports: [2],
        note: 'Read the “Link to Learning” question about signs on cave walls. What evidence would connect a sign with language? Compare the question with the incisions on the plaque.',
      },
      {
        name: 'Henshilwood et al. (2009) · Engraved ochres from Blombos Cave (PDF)',
        kind: 'Research',
        url: 'https://in-africa.org/wp-content/uploads/2012/12/Henshilwood-et-al-2009-JHE-Engraved-ochres-from-Blombos.pdf#page=9',
        note: 'Compare the photograph and tracing of M1-6 in figure 9 with the proposed order of strokes in figure 10. Which overlaps would you inspect first?',
        supports: [3, 4, 7],
      },
      {
        name: 'Henshilwood et al. (2004) · Middle Stone Age shell beads from South Africa (PDF)',
        kind: 'Research',
        url: 'https://www.in-africa.org/wp-content/uploads/2012/12/Henshilwood-et-al-2004-Science-Blombos-beads.pdf',
        note: 'Compare the worn surfaces in figure 1 with the account of clustered shells. What could leave ochre on the inside of a bead?',
        supports: [5, 6],
      },
    ],
  },
  {
    id: 'rooftops',
    title: 'A town without streets?',
    date: 'c. 7400 – 6200 BCE',
    year: -7000,
    place: 'Çatalhöyük',
    coords: [32.83, 37.67],
    topic: 'Architecture',
    lead: 'Imagine reaching your front door by climbing onto a neighbour’s roof. What does that do to the difference between private space and a public route?',
    story: [
      'On Çatalhöyük’s East Mound in present-day Türkiye, many mudbrick houses stood so close that their walls touched. Each house could have its own outer walls. This mattered when a household dismantled and rebuilt its home beside a neighbour’s. Archaeologists reconstruct entry from the roof via a ladder. Look at the site plan and then at the artist’s view. Which shows people moving?',
      'UNESCO describes eighteen levels of Neolithic occupation on the East Mound. A plan of one phase can reveal neighbours. Combining rooms from every level creates a town that never existed at one time. Burials under floors and repeated decoration raise questions about memory and belonging. A similar floor plan leaves household authority an open question.',
      'Start on the roof. In the excavation team’s reconstruction, a ladder takes you down into the main room. An oven sits below the stairs. Smaller rooms open off the main space and provide storage. Low platforms gave people places to sleep and work. Imagine carrying a jar down the ladder and then into a side room. That journey would leave a different trail of wear from a route through a street door.',
      'A building can serve people across several generations. Some inhabitants buried their dead under platforms. The living returned to work and sleep above those burials. People plastered walls and floors, sometimes covering earlier decoration. A newly painted room might have a much longer history than its visible surfaces suggest. Archaeologists can investigate that history through the sequence of plaster layers.',
      'Pick a wall on the plan and ask how high it originally stood. A surviving base may be all that remains of a much taller structure. When people stopped using a house they could remove parts of the upper walls and fill the interior. A new building could occupy much the same footprint. Across centuries, the repeated accumulation of material helped create the mound visible today.',
      'The guide estimates that houses often remained in use for 45 to 90 years. Consider the effect on a plan. A room that was in use at the beginning of that span could be remodelled before the walls of the house next door were laid. Even matching dates for two houses need enough precision to establish that the particular entrances we have drawn were open at the same time.',
      'The East Mound preserves Neolithic occupation. The West Mound contains later evidence, including levels from roughly 6200 to 5200 BCE. The dates mark broad spans in the history of the settlement. A household’s move across a few metres and the change in occupation across two mounds require very different scales of evidence. Start with a plan of one building phase before making a map of the whole settlement.',
    ],
    headings: {
      '3': 'A house in section',
      '5': 'How a town becomes a mound',
      '7': 'Two mounds, two sequences',
    },
    workshop: {
      title: 'Test a crossing on two plans',
      setup:
        'A fictional site plan has four houses in a square. On the first plan the possible crossings are A–B, B–C and C–D. On the second they are A–D and C–D. A student combines the plans and concludes that everyone always had two exits.',
      task: 'For each phase, draw the connections and find the roofs reachable from B. Now remove B–C from the first plan. What changes? Write a note for a museum visitor about what the combined drawing hides.',
      hint: 'Start at B and follow only the connections from one plan. An isolated roof may still have its own ladder.',
      solution:
        'In the first phase B connects to A, C and D. In the second, no roof crossing connects B to any other house. Removing B–C from the first plan leaves two pairs, A with B and C with D. The combined drawing shows a four-sided circuit that never existed at one time. It also assumes permission to cross wherever a link was possible.',
    },
    returnVisit: {
      title: 'A shared route needs maintenance',
      notes: [
        {
          source: 1,
          text: 'At Çatalhöyük, adjacent walls could let people rebuild one house while another remained in use. A roof route drawn across the boundary introduces a second kind of dependence. If a roof were dismantled, someone who normally crossed it might have to find another way home. A drawing that includes a path is making an assumption about what the neighbours allowed.',
        },
        {
          source: 1,
          text: 'In the streets of Mohenjo-daro, covers kept many drains below the walking surface. Traps and settling pools collected material that could otherwise obstruct the flow. A raised wall on a reused drain tells us about a change in construction. A heap of removed sediment could tell us about a different kind of work, repeated cleaning.',
        },
      ],
      task: 'Sketch a crossing and a drain with three houses each. Mark one interruption. For each plan, name one person who benefits from a repair and one who must give access. Choose an archaeological observation that might support your account.',
      example:
        'For the roofs I would mark a gap where the middle house was rebuilt. The neighbours need a temporary route and permission to use it. For the drain I would block the channel below the middle outlet. The upstream household benefits from clearing it. The people using the street would have to make space for lifting a cover. A repaired edge or accumulated deposit could support a maintenance history. Neither alone identifies who paid.',
    },
    lens: 'Draw homes as nodes and possible roof crossings as edges. Connectivity depends on assumptions about ladders, height and permission. Adjacent walls alone tell us little about who could cross.',
    prompt:
      'Draw four houses in a square. Allow movement across each shared side but no diagonals. Remove one crossing. Can everyone still reach every roof? Which assumption is most fragile?',
    sample:
      'The four roofs form a cycle. Removing one link leaves a chain, still connected. A height difference or a household refusing passage could break another link and isolate a home.',
    question: 'Why separate occupation levels when mapping routes between houses at Çatalhöyük?',
    options: [
      'To assign each roof to a single family',
      'To measure the height of each doorway',
      'To avoid connecting buildings that existed at different times',
    ],
    answer: 2,
    hints: {
      '0': 'A construction phase cannot tell us who was allowed to use a roof. Think about which neighbours could have met.',
      '1': 'A doorway needs vertical measurements. What error could appear if successive plans were put on one map?',
    },
    reason:
      'A useful spatial model needs a time boundary. Successive construction phases can occupy the same coordinates.',
    sources: [
      {
        name: 'Çatalhöyük Research Project · Site guide, p. 7 (PDF)',
        url: 'https://www.catalhoyuk.com/sites/default/files/Catalhoyuk-Guidebook-ENGLISH.pdf#page=7',
        kind: 'Research',
        supports: [1, 3, 5, 6],
        note: 'In the illustrated site guide, find the account of separate outer walls. Draw a boundary that survives rebuilding on just one side.',
      },
      {
        name: 'Çatalhöyük Research Project · Architecture',
        url: 'https://www.catalhoyuk.com/site/architecture',
        kind: 'Overview',
        supports: [1, 3, 4, 5],
        note: 'Compare the roof scene with the cutaway house. The illustration makes one plausible route visible. No daily itinerary survives.',
      },
      {
        name: 'UNESCO · Neolithic Site of Çatalhöyük',
        url: 'https://whc.unesco.org/en/list/1405/',
        kind: 'Overview',
        supports: [2, 7],
        note: 'Read the first paragraph on the two mounds. Which mound and which layers account for the dates used here?',
      },
    ],
  },
  {
    id: 'settlement',
    title: 'Does farming make a city?',
    date: 'c. 6000 – 3500 BCE',
    year: -4500,
    place: 'Fertile Crescent',
    coords: [43.1, 35.1],
    topic: 'Causal reasoning',
    lead: 'Two valleys grow grain. One develops a dense settlement with specialised workshops. The other keeps a patchwork of villages. What is missing from the explanation?',
    story: [
      'What counts as a city? A dense cluster of houses, a settlement with full-time specialists and a centre governing nearby villages are three different tests. At Çatalhöyük, closely packed houses make the first test easier to apply than the third. Decide which outcome you are trying to explain before counting the cases.',
      'Grain beyond household needs could feed potters or builders while they worked. Someone still had to collect, move and allocate it. A trader could also bring food into a settlement. To test the claim that surplus made cities inevitable, compare communities with similar food production and different settlement patterns. Deduct seed, losses and seasonal needs before deciding how much the harvest left to spare.',
      'Imagine coming up the internal stairway of the stone tower at Jericho. Around 8000 BCE, people built a structure about eight and a half metres high. The climb and the stonework give us evidence about construction. What did the builders hope to achieve? A defensive lookout, a place for ritual and a way to observe the sky would make different uses of the same height.',
      'To build the tower, workers had to assemble material and decide where to put it. One possibility is that a leader assigned tasks. Another is that households agreed to provide labour at particular times. The structure gives us grounds to ask about coordination. To distinguish the arrangements, we might look for other buildings that suggest persistent control over supplies or repeated patterns of work across households.',
      'At Çatalhöyük, a visitor studying the houses would see a different concentration of effort. People built close together, decorated rooms and buried their dead in domestic spaces. A count of monumental towers would miss much of the work that made this settlement possible. A count of houses might miss another feature of Jericho, the labour committed to a structure larger than a single dwelling.',
      'The two sites also had different histories of occupation. A settlement can grow, contract and empty. If we choose only places that still have large populations, our sample will favour settlements that endured or attracted later residents. To ask why towns emerged, we need communities where dense occupation ended and villages that kept their smaller scale.',
      'A background condition makes an event possible. An immediate cause helps explain why it happened at a particular moment. Suppose several villages have stored grain. A trader chooses one as a meeting place because a crossing nearby is reliable. More people arrive and the market expands. Grain helps feed them. The crossing might explain why trade grew there. The next question is whether the market drew people in or grew in response to people already arriving.',
    ],
    headings: {
      '3': 'A tower with stairs',
      '5': 'A different kind of evidence',
      '7': 'What came before what?',
    },
    workshop: {
      title: 'Find a counterexample',
      setup:
        'An imaginary survey records four settlements. A has a surplus and specialist workshops. B has a surplus and no workshops. C has no local surplus and workshops supplied by imports. D has neither. For this exercise, define specialisation by a workshop operating throughout the year.',
      task: 'Test two claims. Does a local surplus guarantee specialisation? Is a local surplus necessary for it? Now change the definition to include imported food in the available surplus. Say which cases need a new measurement.',
      hint: 'For the first claim, start with cases that have a surplus. For the second, start with cases that have workshops.',
      solution:
        'B challenges the guarantee. C challenges necessity. Imports could explain how the workshop in C operated, but we would need to measure how much food arrived and what people needed to eat. All four cases would require comparable information on imports. Redefining the condition changes the question and can change the result.',
    },
    returnVisit: {
      title: 'When a workshop is older than the store',
      notes: [
        {
          source: 1,
          text: 'The tower at Jericho makes organised labour visible. It leaves room for several ways of providing food for the workers. A shared meal might draw on household stores, a public stock or food supplied through exchange. The record of a large building alone cannot tell us which arrangement came first.',
        },
        {
          source: 1,
          text: 'A reconstruction of southern Mesopotamia at the end of the fourth millennium BCE includes villages, towns and a much larger centre at Uruk. The population figures are estimates. Converting the area covered by ruins into a head count requires assumptions about which buildings were occupied together and how many people lived in each.',
        },
      ],
      task: 'Suppose a workshop at Uruk predates the first known central store by a century. Draw a causal diagram that survives this discovery. Add another hypothesis that could explain an older workshop. For each, identify one dated observation that could weaken it.',
      example:
        'I would draw household food supplies supporting an early workshop, then a later store helping it expand. Evidence that output fell after the store opened would weaken the expansion claim. Alternatively, an earlier store might have disappeared when a new one was built. A well-dated sequence showing that the proposed site remained open ground throughout the workshop’s early years would weaken that explanation for this location.',
    },
    lens: 'A necessary condition must be present for an outcome. A sufficient condition guarantees it. Evidence that a feature appears before an outcome establishes a sequence, leaving the mechanism to explain.',
    prompt:
      'Draft a causal diagram for stored grain, craft work and population density. Add a feedback loop and a rival explanation involving exchange.',
    sample:
      'Stores can support specialists, whose tools may improve future yields. Dense populations can also stimulate storage. A well-placed trading centre might import food, attracting craftspeople without large local harvests.',
    question: 'What most directly challenges the claim that a surplus always produces a city?',
    options: [
      'A well-documented surplus in a region of dispersed villages',
      'A city with several full storehouses',
      'A city with no evidence of surplus',
    ],
    answer: 0,
    hints: {
      '1': 'That example fits the claim. What observation would contradict its prediction?',
      '2': 'This tests whether a city needs a surplus. The question asks what inevitably follows when a surplus exists.',
    },
    reason:
      'If every surplus produced a city, a community with a surplus and no city would be a counterexample. Define both terms and the time allowed for growth before testing the claim.',
    sources: [
      {
        name: 'OpenStax · World History 1, §3.1 · Early Civilizations',
        url: 'https://openstax.org/books/world-history-volume-1/pages/3-1-early-civilizations',
        kind: 'Overview',
        supports: [1, 3, 4, 5, 6],
        note: 'In “The First Urban Societies”, compare the evidence for the tower at Jericho and houses at Çatalhöyük. Which definition of a city could each support?',
      },
      {
        name: 'OpenStax · World History 1, §1.3 · Causation and Interpretation in History',
        url: 'https://openstax.org/books/world-history-volume-1/pages/1-3-causation-and-interpretation-in-history',
        kind: 'Method',
        note: 'Work through figures 1.11–1.13. Borrow the distinctions between levels of cause, then redraw the arrows for grain and craft production.',
        supports: [7],
      },
    ],
  },
]
