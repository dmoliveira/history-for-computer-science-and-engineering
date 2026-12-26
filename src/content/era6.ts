import type { Study } from './types.ts'

export const studies: Study[] = [
  {
    id: 'steam',
    title: 'Why cool the same cylinder twice?',
    date: '1760s',
    year: 1765,
    place: 'Glasgow',
    coords: [-4.29, 55.87],
    topic: 'Energy',
    lead: 'A mine needs pumping. Coal is close at hand, so why worry about wasting heat?',
    story: [
      'Early atmospheric engines used steam in a cylinder. Condensing that steam reduced the pressure inside, allowing atmospheric pressure to drive a piston. Cooling the cylinder helped condensation. On the next cycle the metal had to warm up again. Much of the fuel went into repeating that unwanted change in temperature.',
      'In the 1760s James Watt developed a separate condenser. Keeping the working cylinder hot while condensing steam elsewhere reduced fuel use. The device depended on skilled metalworking, capital and later refinements. A fuel saving mattered particularly where coal had to be transported. The spread of steam power also helped expand the industries that consumed coal.',
    ],
    lens: 'Changing the boundary of a system changes the question. Fuel per cycle measures the efficiency of one machine. Total coal demand includes the number of machines and how often they run.',
    prompt:
      'An engine uses 12 units of coal per shift. A new one uses six, but three run in its place. Compare the change per engine and across the site.',
    sample:
      'Fuel per engine falls by half. Site consumption rises from 12 to 18 units per shift, a 50% increase. Changing demand can outweigh a saving per operation.',
    question: 'What problem did Watt’s separate condenser address?',
    options: [
      'Losing steam through a poorly sealed piston',
      'Repeatedly cooling and reheating the working cylinder',
      'Converting the piston’s stroke into rotary motion',
    ],
    answer: 1,
    hints: {
      '0': 'A leak would require work on the seal. Which repeated change could be avoided by moving condensation elsewhere?',
      '2': 'A linkage can change motion. Think about what happens to the temperature of the metal during a stroke.',
    },
    reason:
      'Two components could stay closer to their useful temperatures, reducing the heat lost each cycle.',
    sources: [
      {
        name: 'Science Museum · Watt’s separate condenser',
        url: 'https://blog.sciencemuseum.org.uk/james-watt-and-the-separate-condenser/',
      },
      {
        name: 'OpenStax · Capitalism and the First Industrial Revolution',
        url: 'https://openstax.org/books/world-history-volume-2/pages/6-3-capitalism-and-the-first-industrial-revolution',
      },
    ],
  },
  {
    id: 'haiti',
    title: 'Who could claim liberty?',
    date: '1791 – 1804',
    year: 1791,
    place: 'Saint-Domingue',
    coords: [-72.2, 19.75],
    topic: 'Revolution',
    lead: 'A declaration speaks of universal rights. Ships carrying the news arrive in a colony whose wealth depends on slavery. Who can enforce those words?',
    story: [
      'Saint-Domingue was a major producer of sugar and coffee for the French colonial economy. Enslaved people sustained plantation production under brutal conditions. Amid disputes over citizenship and the French Revolution, a large uprising began in the north in 1791. People who had been denied freedom transformed the meaning of revolutionary politics.',
      'France abolished slavery in its colonies in 1794. Napoleon’s later effort to reassert colonial power met fierce resistance. In 1804 Haiti declared independence. Military organisation, local knowledge, shifting alliances and disease all affected the struggle. A chronology centred only on decisions taken in Paris cannot account for this outcome.',
    ],
    lens: 'A written rule and its enforcement are different historical objects. Put changes in law alongside the actions that made them possible or frustrated them. Causation can run from the colony to the capital.',
    prompt:
      'Arrange the uprising, French abolition and independence in order. Rewrite an explanation that portrays freedom as a gift from France.',
    sample:
      'The uprising began in 1791, French abolition followed in 1794 and independence came in 1804. Resistance and organisation in Saint-Domingue helped force political decisions and defended freedom against reversal.',
    question:
      'Which observation most challenges an account of emancipation in Saint-Domingue driven solely from Paris?',
    options: [
      'The uprising preceded the French abolition decree',
      'Plantations supplied sugar to European markets',
      'Ships brought political news from France',
    ],
    answer: 0,
    hints: {
      '1': 'Trade connects the two places. What sequence would help test which side shaped a political decision?',
      '2': 'This supports one direction of influence. Look for a reason to investigate influence in the other direction.',
    },
    reason:
      'The sequence leaves room for action in Saint-Domingue to shape policy in France. Evidence about deliberations strengthens the causal argument.',
    sources: [
      {
        name: 'OpenStax · Revolutions: America, France, and Haiti',
        url: 'https://openstax.org/books/world-history-volume-2/pages/7-3-revolutions-america-france-and-haiti',
      },
      {
        name: 'Library of Congress · Haïti',
        url: 'https://guides.loc.gov/francophone-caribbean-collections-library-of-congress/haiti',
      },
    ],
  },
  {
    id: 'cotton',
    title: 'What a mill clock measures',
    date: 'Early 19th century',
    year: 1833,
    place: 'Manchester',
    coords: [-2.24, 53.48],
    topic: 'Labour',
    lead: 'A mill clock tells you when the shift starts. It cannot tell you when the work behind a bolt of cotton began.',
    story: [
      'Spinning and weaving machinery concentrated production in industrial districts such as Lancashire. The mills depended on imported fibre. Much nineteenth-century British cotton was grown by enslaved people in the United States. Mechanisation in one region was connected to coercion in another through credit, shipping and distant consumer markets.',
      'Inside mills, owners coordinated workers around powered machinery. Children worked long hours, and reformers challenged the conditions. Britain’s Factory Act of 1833 restricted child labour in covered textile mills and introduced inspectors. Passing a law and ensuring compliance across thousands of workplaces were different tasks.',
    ],
    lens: 'An output figure per factory worker can rise while leaving field labour, domestic care and injuries outside the calculation. Define the labour you include before making a productivity claim.',
    prompt:
      'A mill produces 600 metres in 100 hours of mill labour. Estimated upstream labour adds 200 hours. Compute each rate and name a cost neither captures.',
    sample:
      'The narrow rate is six metres per hour. The combined rate is two metres per hour. Neither measures coercion, unpaid care, injury or the distribution of earnings.',
    question: 'Why might two calculations of metres of the same cloth per hour of work disagree?',
    options: [
      'Counting hours outside the mill increases output per hour',
      'They include different stages of labour',
      'Changing the price of cotton changes metres per hour',
    ],
    answer: 1,
    hints: {
      '0': 'Hold the metres of cloth constant. What happens to the ratio if the hours in the denominator rise?',
      '2': 'Price matters in a calculation of value. Which inputs enter this physical measure of labour productivity?',
    },
    reason:
      'The boundary changes the denominator. The same cloth can be counted against different amounts of work.',
    sources: [
      {
        name: 'Science and Industry Museum · Manchester, cotton and slavery',
        url: 'https://blog.scienceandindustrymuseum.org.uk/manchester-cotton-and-transatlantic-slavery-project/',
      },
      {
        name: 'UK Parliament · The 1833 Factory Act',
        url: 'https://www.parliament.uk/about/living-heritage/transformingsociety/livinglearning/19thcentury/overview/factoryact/',
      },
      {
        name: 'OpenStax · Life in the Industrial City',
        url: 'https://openstax.org/books/world-history-volume-2/pages/10-2-life-in-the-industrial-city',
      },
    ],
  },
  {
    id: 'railway-time',
    title: 'Whose noon is on the timetable?',
    date: '1840s – 1880s',
    year: 1847,
    place: 'Greenwich',
    coords: [0, 51.48],
    topic: 'Time standards',
    lead: 'A station clock has two minute hands. One keeps local time. The other tells passengers when the train leaves.',
    story: [
      'Before standard time, towns could set clocks by local solar time. The Sun crosses the local meridian later in places farther west. That difference mattered little to many travellers on foot. When a railway published departures and connections across Britain, the same difference could turn into a missed train.',
      'Railways increasingly adopted Greenwich time during the nineteenth century. Telegraph lines helped distribute time signals. Local habits and public clocks did not all change at once. The new convention made a network easier to use while giving one institution’s standard reach far beyond its walls.',
    ],
    lens: 'Earth rotates about 360 degrees in 24 hours relative to the mean Sun. Each degree of longitude corresponds to about four minutes of mean solar time. A common reference reduces conversion work but still requires clock maintenance.',
    prompt:
      'A western town is three degrees west of Greenwich. A train departs at 12:00 Greenwich mean time. What would the local mean solar clock show? What if a timetable omits the reference?',
    sample:
      'The local clock reads about 11:48. Someone treating the listed departure as local noon could arrive twelve minutes late. The approximation uses mean solar time.',
    question: 'Why can a perfectly functioning local clock mislead a railway passenger?',
    options: [
      'It uses a different time reference from the timetable',
      'A minute of local time lasts longer to the west',
      'The train’s arrival resets the town’s solar noon',
    ],
    answer: 0,
    hints: {
      '1': 'Imagine two clocks ticking at the same rate. Could they still disagree about the moment of noon?',
      '2': 'A train follows a schedule. What event sets noon on a local solar clock?',
    },
    reason: 'Two clocks can keep the same rate and still disagree on the reference point for noon.',
    sources: [
      {
        name: 'Royal Museums Greenwich · One time for all',
        url: 'https://www.rmg.co.uk/stories/time/greenwich-time-ball-one-time-all',
      },
      {
        name: 'OpenStax · Inventions, Innovations, and Mechanization',
        url: 'https://openstax.org/books/world-history-volume-2/pages/10-1-inventions-innovations-and-mechanization',
      },
    ],
  },
  {
    id: 'frontier',
    title: 'A survey line across Country',
    date: '1788 – 1802',
    year: 1790,
    place: 'Sydney region',
    coords: [151.1, -33.9],
    topic: 'Colonisation',
    lead: 'Where a colonial map records a new farm, what has it failed to record about the land already there?',
    story: [
      'The British established a penal colony at Sydney Cove in 1788. As settlement expanded, clearing and fencing disrupted Aboriginal access to food, water and places of cultural significance. First Nations peoples already had their own relationships to Country, laws and responsibilities. A colonial grant recorded a claim within a new system imposed on them.',
      'Pemulwuy, a Bidjigal resistance leader, opposed the expansion of settlement in the Sydney region. British reports describe raids and military responses from the perspective of colonial officials. Reading those reports alongside accounts of encroachment changes what appears to be the beginning of the conflict.',
    ],
    lens: 'A land register can preserve every transaction it recognises while excluding entire systems of tenure. Accuracy inside a record system does not settle whether its categories are legitimate.',
    prompt:
      'Draft two labels for the same fence, one explaining its function to a grantee and one explaining a documented consequence of exclusion. Avoid inventing a quotation.',
    sample:
      'A settler could use the fence to mark a surveyed claim and contain livestock. It could interrupt an existing route to food or water. Name the evidence for the particular route or label the effect as a possibility.',
    question: 'Why is a colonial land grant map insufficient to establish earlier land use?',
    options: [
      'The survey fixes when occupation of each parcel began',
      'An unmarked parcel documents a period of vacancy',
      'It recognises the allocating authority’s categories',
    ],
    answer: 2,
    hints: {
      '0': 'A date on a grant records an administrative event. What uses could have preceded that event?',
      '1': 'A blank may result from the mapping rules. Whose presence would the survey have recorded?',
    },
    reason:
      'The register’s purpose limits what it records. A missing category can make an existing relationship invisible.',
    sources: [
      {
        name: 'National Museum of Australia · Pemulwuy',
        url: 'https://www.nma.gov.au/defining-moments/resources/pemulwuy',
      },
      {
        name: 'OpenStax · Exploitation and Resistance',
        url: 'https://openstax.org/books/world-history-volume-2/pages/9-4-exploitation-and-resistance',
      },
    ],
  },
  {
    id: 'loom',
    title: 'Reading instructions in holes',
    date: 'Early 1800s',
    year: 1804,
    place: 'Lyon',
    coords: [4.84, 45.76],
    topic: 'Automation',
    lead: 'A new floral design appears in a length of silk. Which part of the loom had to change?',
    story: [
      'The Jacquard mechanism brought together earlier experiments in patterned weaving. A chain of punched cards controlled the selection of groups of warp threads, the long threads held under tension. Lifting selected threads made space for a crossing weft. Repeating a sequence of selections produced a repeating design.',
      'A pattern could be changed by changing the cards. Designers, card cutters and weavers still had to translate an image into workable selections, prepare threads and catch faults. The transfer of a task to machinery changed the distribution of skilled work and the power to set its pace.',
    ],
    lens: 'A card sequence is a useful example of stored instructions for a particular device. The mechanism is specialised. A chain of cards by itself does not provide the arithmetic and conditional control of a general-purpose computer.',
    prompt:
      'In the loom lab, clear the cards. Select three repeats, then punch card 3 at thread 2. Predict which positions change and check the cloth.',
    sample:
      'The change returns on rows 3, 11 and 19. The eight-thread pattern also repeats across the cloth at columns 2, 10 and 18. Nine positions change. Real weaving also depends on thread groups, colour and how a pattern binds.',
    question: 'Why can a Jacquard loom’s pattern change without rebuilding the mechanism?',
    options: [
      'Selection instructions are carried on replaceable cards',
      'Changing shuttle speed selects which warp threads rise',
      'The previous woven row determines the next selection',
    ],
    answer: 0,
    hints: {
      '1': 'Speed changes the rate of work. What carries the individual decisions for each thread?',
      '2': 'Imagine two identical rows followed by a different third one. Where could the new selection come from?',
    },
    reason:
      'Replaceable instructions separate the pattern from much of the machinery that implements it.',
    sources: [
      {
        name: 'Science and Industry Museum · Jacquard loom',
        url: 'https://blog.scienceandindustrymuseum.org.uk/jacquard-loom/',
      },
      {
        name: 'OpenStax · Inventions, Innovations, and Mechanization',
        url: 'https://openstax.org/books/world-history-volume-2/pages/10-1-inventions-innovations-and-mechanization',
      },
    ],
  },
  {
    id: 'lovelace',
    title: 'A machine that could follow a plan',
    date: '1843',
    year: 1843,
    place: 'London',
    coords: [-0.13, 51.51],
    topic: 'Computing',
    lead: 'Can a program be studied when the machine intended to execute it was never completed?',
    story: [
      'Charles Babbage’s Difference Engine was designed to tabulate certain functions. His later Analytical Engine was a more general design, with a store for numbers and a mill for operations. Punched cards would direct work. The full Analytical Engine remained a design, leaving drawings and descriptions as essential evidence.',
      'In 1843 Ada Lovelace published an English translation of an account by Luigi Menabrea with extensive notes of her own. Note G set out operations for computing Bernoulli numbers. Lovelace also explored the possibility of representing relationships beyond simple quantities. Correspondence and Babbage’s own plans complicate any account that makes this the work of a single inventor.',
    ],
    lens: 'A hand trace tests whether a proposed procedure follows from its instructions. It cannot establish that the proposed mechanical parts would have run reliably at speed. A design, a simulation and a working machine support different claims.',
    prompt:
      'Write store entries A = 3 and B = 4. Multiply them into C, then add A to C. Show each change. What remains untested by your trace?',
    sample:
      'The store begins with A and B. Multiplication creates C = 12. Addition changes C to 15 while A and B remain available. Timing, mechanical tolerances and card feeding remain untested.',
    question: 'Which claim can an accurate hand trace of a procedure for the Analytical Engine support?',
    options: [
      'The proposed engine reached its design speed',
      'The described steps produce a result for the chosen input',
      'The procedure works for every possible input',
    ],
    answer: 1,
    hints: {
      '0': 'Counting steps on paper tells you little about the time taken by a physical gear train.',
      '2': 'An accurate trace follows one path. What further reasoning would extend the result to a class of inputs?',
    },
    reason:
      'A trace tests a specified computation under assumptions. Hardware performance requires a different kind of evidence.',
    sources: [
      {
        name: 'Computer History Museum · Ada Lovelace',
        url: 'https://www.computerhistory.org/babbage/adalovelace/',
      },
      {
        name: 'Computer History Museum · Computers timeline',
        url: 'https://www.computerhistory.org/timeline/computers/',
      },
    ],
  },
  {
    id: 'rail-workers',
    title: 'The people missing from a photograph',
    date: '1869',
    year: 1869,
    place: 'Promontory Summit',
    coords: [-112.55, 41.62],
    topic: 'Migration & memory',
    lead: 'A ceremonial photograph records the completion of a railway. Does the crowd in the picture represent the people who built the line?',
    story: [
      'In 1869 the Central Pacific and Union Pacific railroads met in Utah. Thousands of Chinese workers had helped construct the western line through difficult mountain terrain. Migrant crews, including many Irish workers on the eastern section, carried out dangerous labour. The railway also accelerated settlement across Indigenous lands.',
      'Photographs of the joining ceremony became powerful images of national achievement. A celebration assembles a particular group at a particular moment. It can leave workers, families and displaced communities outside the frame. Payrolls, contracts, newspapers and descendants’ accounts can challenge a story built around one image.',
    ],
    lens: 'A photo collection samples what photographers could access and patrons wanted to preserve. A search returning many images of the ceremony may say more about that process than about time spent on the work.',
    prompt:
      'Plan a three-source exhibition. Pair a ceremony image with a labour record and a source on the consequences of expansion. Give one question for each.',
    sample:
      'The image can show who was positioned at the centre. A payroll can document employment categories. An Indigenous community history can explain changed access to land. Keep disagreements visible.',
    question: 'What makes a photograph of a railway completion ceremony a poor census of the workforce?',
    options: [
      'The camera records the crowd in too much detail',
      'Attendance and framing were selective',
      'Work stopped briefly to make the photograph',
    ],
    answer: 1,
    hints: {
      '0': 'Even a perfectly sharp image has an edge. Who might be outside it or absent on that day?',
      '2': 'A pause would still allow a complete headcount if everyone were present. What determines who appears?',
    },
    reason: 'An authentic image of one event can give a highly selective view of a much longer project.',
    sources: [
      {
        name: 'Library of Congress · Transcontinental railroad',
        url: 'https://guides.loc.gov/this-month-in-business-history/may/completion-transcontinental-railroad',
      },
      {
        name: 'OpenStax · Communities in Diaspora',
        url: 'https://openstax.org/books/world-history-volume-2/pages/10-4-communities-in-diaspora',
      },
    ],
  },
]
