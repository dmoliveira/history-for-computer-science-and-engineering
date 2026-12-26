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
      'James Watt’s answer was to give the engine two places with different jobs. The working cylinder could stay hot while the steam passed to a separate, cold condenser. His 1769 patent marks a legal step. The experimental models in the Science Museum document another part of the process, the work of making a design operate reliably.',
      'Fuel savings mattered where coal was expensive to deliver. They also made it attractive to put engines to work in new places. To measure the effect on coal use, we need the number of engines and the work each did as well as a comparison of designs.',
    ],
    lens: 'Changing the boundary of a system changes the question. Fuel per cycle measures the efficiency of one machine. Total coal demand includes the number of machines and how often they run.',
    prompt:
      'Imagine one engine uses 12 units of coal per shift. A replacement uses six for the same work, but the owner installs three and runs them all. Calculate both changes. What else would you need to estimate yearly consumption?',
    sample:
      'Fuel per engine falls 50%. Site consumption rises from 12 to 18 per shift, also a 50% change. A yearly estimate requires shift counts and operating loads. These are hypothetical rates, separate from the museum’s historical estimates.',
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
        name: 'Ben Russell · James Watt and the separate condenser, Science Museum',
        url: 'https://blog.sciencemuseum.org.uk/james-watt-and-the-separate-condenser/',
        kind: 'Overview',
        supports: [1, 2],
        note: 'Compare the patent date with the discussion of surviving models. Sketch which part stays hot and which part receives the steam to be cooled.',
      },
      {
        name: 'OpenStax · World History 2, §6.3 · Capitalism and the First Industrial Revolution',
        url: 'https://openstax.org/books/world-history-volume-2/pages/6-3-capitalism-and-the-first-industrial-revolution',
        kind: 'Overview',
        supports: [3],
        note: 'Find the relationship between coal, industry and steam power. An efficient engine can still belong to an expanding industry.',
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
    lead: 'In 1804, leaders at Gonaïves swore to sever ties with France. Why was an abolition decree from Paris ten years earlier insufficient to settle the question of freedom?',
    story: [
      'Saint-Domingue was a major producer of sugar and coffee for the French colonial economy. Enslaved people sustained plantation production under brutal conditions. Amid disputes over citizenship and the French Revolution, a large uprising began in the north in 1791. People who had been denied freedom transformed the meaning of revolutionary politics.',
      'France’s National Convention abolished slavery in the colonies in 1794. Napoleon’s later effort to restore French control met fierce resistance. Military organisation, local knowledge, shifting alliances and disease affected the struggle. Decisions in Paris cannot explain how the people of Saint-Domingue won independence.',
      'On 1 January 1804 at Gonaïves, Jean-Jacques Dessalines and other leaders declared Haiti independent. An English translation survives in British Admiralty records. The document addresses audiences abroad as well as people at home. Its list of generals is a poor roll call of everyone who made the revolution.',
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
        name: 'OpenStax · World History 2, §7.3 · Revolutions: America, France, and Haiti',
        url: 'https://openstax.org/books/world-history-volume-2/pages/7-3-revolutions-america-france-and-haiti',
        kind: 'Overview',
        supports: [1, 2],
        note: 'Compare the sequence in Saint-Domingue with political changes in France. What was already happening before the Convention acted?',
      },
      {
        name: 'Haitian Declaration of Independence (1804) · Admiralty translation, ADM 1/254',
        url: 'https://haitidoi.com/2013/08/02/english-translation-of-the-haitidoi/',
        kind: 'Document',
        supports: [3],
        note: 'Start with the historian’s note and the Gonaïves date line. Distinguish the independence act, the address that follows and the English rendering that reached a British archive.',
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
      'Britain’s Factory Act of 1833 restricted child labour in covered textile mills. Four inspectors were appointed. Three years later, one report recorded boys describing a stretch from Friday at six in the morning to Saturday at four in the afternoon, with breaks. The inspector questioned them and went to examine the time book. The account allows us to compare a legal rule with evidence from a workplace.',
      'There are 34 elapsed hours between those times. The report mentions meals and an extra hour off. Without the full length of the meal breaks we cannot turn the span into an exact count of hours worked. A number can be arithmetically correct and still answer the wrong question.',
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
        kind: 'Overview',
        supports: [1],
        note: 'Follow the link between Manchester mills and enslaved cotton producers. Ask where a mill’s own account books would stop recording work.',
      },
      {
        name: 'UK National Archives · Factory Act 1833, source 1, pp. 8–9 (PDF)',
        url: 'https://cdn.nationalarchives.gov.uk/documents/education/factory-actdoc.pdf#page=8',
        kind: 'Document',
        supports: [2, 3],
        note: 'Compare the summary of the Act with the 1836 inspector’s extract on pp. 8–9. Notice who reports the boys’ evidence and what is said about breaks.',
      },
      {
        name: 'UK Parliament · The 1833 Factory Act',
        url: 'https://www.parliament.uk/about/living-heritage/transformingsociety/livinglearning/19thcentury/overview/factoryact/',
        kind: 'Overview',
        note: 'Check the ages, hours and enforcement arrangements. Which workplaces did these restrictions cover?',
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
    lead: 'Imagine a station clock and a town clock that both keep perfect time. One shows noon while the other still reads 11:48. Which one will get you to your train?',
    story: [
      'Before standard time, towns could set clocks by local solar time. The Sun crosses a local meridian later in places farther west. Mean solar time averages over variations in the apparent motion of the Sun. One mean day lasts 1,440 minutes. Dividing by 360 degrees gives four minutes per degree of longitude.',
      'In 1847 the Railway Clearing House recommended a common railway time. A recommendation did not reset every public clock. The Science Museum notes that Exeter adopted standard time in 1852. A clock dial marked “Railway Time” could tell a traveller which convention it showed.',
      'How did anyone check a clock? At Greenwich a time ball dropped at one in the afternoon. A person who could see the signal could compare a watch and carry that comparison elsewhere. Agreement on the reference and a way to distribute it were separate problems.',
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
        name: 'Royal Museums Greenwich · What is longitude?',
        url: 'https://www.rmg.co.uk/stories/time/what-longitude',
        kind: 'Overview',
        supports: [1],
        note: 'Read the section on measuring longitude. Distinguish a minute of arc from a minute of time before calculating a local clock difference.',
      },
      {
        name: 'Science Museum Group · Potter railway time dial, 1840–1880',
        url: 'https://collection.sciencemuseumgroup.org.uk/objects/co1016/clock-dial-marked-potter-railway-time-1840-1880-clock',
        kind: 'Object',
        supports: [2],
        note: 'Read the words on the Potter dial. Compare the range of possible manufacture dates with the dated recommendation in the catalogue.',
      },
      {
        name: 'Royal Museums Greenwich · One time for all',
        url: 'https://www.rmg.co.uk/stories/time/greenwich-time-ball-one-time-all',
        kind: 'Overview',
        supports: [3],
        note: 'Follow the sequence from 12:55 to 13:00. Which event is the signal? How could a person facing the other way check the time later?',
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
      'Pemulwuy, a Bidjigal resistance leader, led raids against expanding settlement at places including Prospect and Toongabbie. The National Museum juxtaposes colonial descriptions of losses with a history of incursions on Bidjigal lands. Start the story with a raid and the farms look like a given. Start with access to Country and the establishment of those farms becomes part of the conflict.',
      'A later record has a different purpose. The City of Sydney explains why a park bears Pemulwuy’s name. This tells us about commemoration. It does not turn the park into the location of every event recounted on its history page.',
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
        name: 'City of Sydney · Barani, First Contact',
        url: 'https://www.sydneybarani.com.au/sites/first-contact/',
        kind: 'Overview',
        supports: [1],
        note: 'Read the account of the First Fleet alongside William Bradley’s view of Sydney Cove. Whose occupation and use of the land can each record show?',
      },
      {
        name: 'National Museum of Australia · Pemulwuy',
        url: 'https://www.nma.gov.au/defining-moments/resources/pemulwuy',
        kind: 'Overview',
        supports: [2],
        note: 'Read the contextual history alongside the quoted official account. Identify whose losses each describes. The page discusses violence against Aboriginal people.',
      },
      {
        name: 'City of Sydney · History of Pemulwuy Park',
        url: 'https://www.cityofsydney.nsw.gov.au/histories-local-parks-playgrounds/history-pemulwuy-park',
        kind: 'Overview',
        supports: [3],
        note: 'Compare the park’s history with the places named in the account of resistance. When was this civic description written and what is its purpose?',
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
      'Consider the Science Museum Group’s box of ten sets of cards for a model ribbon loom. Those cards came from Coventry in England. They are a later teaching example, so their number cannot establish how many cards an early Lyon workshop used. The way they are fastened together helps explain how an ordered sequence could be preserved.',
      'A fresh pattern could be introduced by changing the cards. Designers, card cutters and weavers still had to turn an image into selections, prepare threads and catch faults. Machinery redistributed skilled work and changed who could set its pace.',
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
        kind: 'Overview',
        supports: [1, 3],
        note: 'Follow what the museum says happens at a hole and a solid part of a card. Check which part of the explanation uses a modern comparison with binary data.',
      },
      {
        name: 'Science Museum Group · Jacquard cards, 1911-346/2',
        url: 'https://collection.sciencemuseumgroup.org.uk/objects/co471243/jacquard-cards',
        kind: 'Object',
        supports: [2],
        note: 'Look at the fastening and the description of separate bundles. Record the maker, place and use of this set before comparing it with an early loom.',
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
      'In 1843 Ada Lovelace published an English translation of Luigi Menabrea’s account with extensive notes of her own. In Note G a diagram arranges operations and changes in stored values for a calculation of Bernoulli numbers, a sequence used in mathematics. The diagram describes intended behaviour. We cannot read it as a log printed by a working machine.',
      'Lovelace also asked what else a machine might do if relationships beyond quantities could be expressed in symbols. Keep three claims apart as you read. One concerns what a particular calculation does, one concerns possible applications, and one concerns the machine that was actually built.',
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
        name: 'Computer History Museum · The Engines',
        url: 'https://www.computerhistory.org/babbage/engines/',
        kind: 'Overview',
        supports: [1],
        note: 'Compare the Difference Engines and Analytical Engine. Which machine would separate a store from a mill? Check which designs actually reached construction.',
      },
      {
        name: 'Ada Lovelace · Note G to Sketch of the Analytical Engine (1843)',
        url: 'https://www.fourmilab.ch/babbage/sketch.html#NoteG',
        kind: 'Document',
        supports: [2],
        note: 'Find “Numbers of Bernoulli” and the diagram near the end of Note G. Compare the operations column with a column for stored values. Distinguish Lovelace’s notes from Menabrea’s text.',
      },
      {
        name: 'Computer History Museum · Ada Lovelace',
        url: 'https://www.computerhistory.org/babbage/adalovelace/',
        kind: 'Overview',
        supports: [3],
        note: 'Look for the discussion of symbols and possible uses beyond arithmetic. Compare what Lovelace proposed with what Babbage demonstrated.',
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
      'On 10 May 1869 the Central Pacific and Union Pacific railroads met at Promontory Summit in Utah. Thousands of Chinese workers had helped build the western line. A ceremony photograph records who stood before a particular camera. It was never a complete record of the crews who cut tunnels, moved rock and laid track.',
      'Historian Connie Young Yu brings descendants’ accounts together with Central Pacific payrolls. In her figure 7, names on a July 1866 sheet can be compared with what a family knows about Mock Chuck. Crew leaders could receive pay on behalf of others. Counting written names alone can therefore undercount workers.',
      'A different history comes into view from the land the tracks crossed. Rail service encouraged settlement and placed pressure on Indigenous access to water, wildlife and hunting grounds. The payroll has no column for that loss.',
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
        kind: 'Overview',
        supports: [1],
        note: 'Locate the meeting place and date. Check the medium of each illustration before calling it a photograph. What was being celebrated?',
      },
      {
        name: 'Connie Young Yu · History from Descendants, figure 7, Stanford (PDF)',
        url: 'https://chineserailroadworkers.stanford.edu/wp-content/uploads/2019/04/Young-Yu-Connie-History-from-Descendants.pdf#page=14',
        kind: 'Testimony',
        supports: [2],
        note: 'On PDF page 14, read the July payroll alongside the descendant’s account. Distinguish a name on the page from the evidence used to identify a person.',
      },
      {
        name: 'US National Park Service · Indigenous People, Golden Spike National Historical Park',
        url: 'https://www.nps.gov/gosp/learn/historyculture/indigenous-people.htm',
        kind: 'Overview',
        supports: [3],
        note: 'Look for changes in access to land and water. What sources would let members of a particular Native Nation describe the consequences themselves?',
      },
    ],
  },
]
