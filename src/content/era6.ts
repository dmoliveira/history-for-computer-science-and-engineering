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
      'At a mine near Dudley in 1712, Thomas Newcomen’s engine put a familiar arrangement of materials to a new use. Cannon founders knew how to cast a cylinder. Carpenters could make a great beam, and masons could build a structure to support it. A boiler supplied steam at little more than atmospheric pressure. Imagine the difficulty of finding a workshop that could make all those parts and fit them together.',
      'Picture a seesaw with the piston under one end and heavy pump rods hanging from the other. Steam fills the space under the piston. As the steam condenses, pressure there falls. Air pressing on the other side forces the piston down. The beam raises the pump rods a short distance within the shaft. The working stroke depends on the difference between the pressures on the two sides of the piston.',
      'Watt provided a passage between the hot cylinder and the cold vessel. Steam could enter the cold vessel and condense there. The pressure in the cylinder could fall without cooling the cylinder itself on every stroke. For a working machine, the passage had to open at the right moment. A leak admitting air could reduce the difference in pressure that drove the piston.',
      'One early model spent years among the objects on a workbench. In the 1960s the curator Rodney Law identified it as the first model of the condenser. Another model had long held that distinction. An account by John Robison describes Watt examining a small tin vessel by the fire. The recollection and the surviving objects give curators different ways to investigate the order of the experiments.',
      'At Matthew Boulton’s Soho works in Birmingham, the job was to turn machinery. An engine built in 1788 drove forty-three machines that polished metal. A regular turning motion could serve workers who needed their tools to keep moving. The same arrangement made them depend on a common source of power. A stoppage at the engine could affect many workstations at once.',
    ],
    headings: {
      '4': 'A beam above a mine',
      '6': 'A small object with a long history',
      '8': 'From pumping to polishing',
    },
    workshop: {
      title: 'How much can the beam lift?',
      setup:
        'A model piston has an area of 0.10 square metres. Outside air presses at 100 kilopascals. Condensation leaves 20 kilopascals inside. Each kilopascal means 1,000 newtons per square metre. Assume equal beam arms and ignore friction and weight.',
      task: 'Calculate the force available at the pump rods. Would the model lift a load requiring 7,000 newtons if a leak raised the inner pressure to 40 kilopascals?',
      hint: 'Subtract the two pressures before multiplying by area. The beam changes the direction of the force.',
      solution:
        'The first pressure difference is 80 kilopascals. Multiplying 80,000 by 0.10 gives 8,000 newtons. With the leak the difference is 60 kilopascals and the force falls to 6,000 newtons. The load now exceeds the available force. In a real pump, the weight of the rods, friction and the distances of both attachments from the pivot would also matter.',
    },
    returnVisit: {
      title: 'When a saving increases demand',
      notes: [
        {
          source: 1,
          text: 'The Science Museum describes a saving of about two thirds in coal use with the separate condenser. To turn that comparison into a forecast for a mining district, we would need to know how many engines would run, how long they would run and how much water each would have to raise.',
        },
        {
          source: 1,
          text: 'In a data centre, servers share a building with storage, network equipment and cooling systems. The International Energy Agency describes wide variation in the share of electricity used for cooling. An improvement in a single calculation can affect the rest of the building if it changes the amount of heat that has to be removed.',
        },
      ],
      task: 'Compare two days at a fictional site. On the first day two servers each perform 100 jobs using four watt-hours per job. On the second, four servers each perform 100 jobs using three watt-hours per job. Calculate both changes. What did you leave out?',
      example:
        'The energy per job falls by a quarter. The servers use 800 watt-hours for 200 jobs on day one and 1,200 for 400 jobs on day two. That is a rise of half. I would measure idle power, storage, networking and cooling over the same two days before describing the whole site. At a mine I would also need to know whether the same amount of useful pumping took place in each period.',
    },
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
        supports: [1, 2, 6, 7],
        note: 'Compare the patent date with the discussion of surviving models. Sketch which part stays hot and which part receives the steam to be cooled.',
      },
      {
        name: 'OpenStax · World History 2, §6.3 · Capitalism and the First Industrial Revolution',
        url: 'https://openstax.org/books/world-history-volume-2/pages/6-3-capitalism-and-the-first-industrial-revolution',
        kind: 'Overview',
        supports: [3, 8],
        note: 'Find the relationship between coal, industry and steam power. An efficient engine can still belong to an expanding industry.',
      },
      {
        name: 'Science Museum Group · Newcomen atmospheric engine',
        kind: 'Object',
        url: 'https://collection.sciencemuseumgroup.org.uk/objects/co50900/newcomen-atmospheric-engine-atmospheric-steam-engine',
        note: 'Follow the beam from the piston to the pump rods. Which parts required skills already available to builders and metalworkers?',
        supports: [4, 5],
      },
      {
        name: 'Science Museum Group · Boulton and Watt rotative engine, 1788',
        kind: 'Object',
        url: 'https://collection.sciencemuseumgroup.org.uk/objects/co50948/rotative-steam-engine-by-boulton-and-watt-1788',
        note: 'Look for the number of polishing machines this engine drove at Soho. What does the use of a single power source imply for a workshop?',
        supports: [8],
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
      'In Saint-Domingue the word liberty could mean several things. A wealthy planter might want the freedom to trade outside the French empire. A free person of colour could demand citizenship on equal terms with a white neighbour. Some free people of colour held people in slavery themselves. For the enslaved majority, the question of liberty reached into every part of the working day and the life of a family.',
      'News and rumours travelled between plantations. One report held that France had already ended slavery. Enslaved leaders were preparing to rebel. Vodou provided a shared religious life across different groups of people whom the plantation regime tried to control. A message about events in France could have a very different effect in a place where people already had ways of meeting and acting together.',
      'By September 1791 the revolt had spread beyond the north. In 1792 France extended citizenship to free men of colour and sent troops. In 1793 Britain and Spain intervened. Each hoped to weaken France and feared the spread of revolt to its own colonies. People fighting to end slavery had to weigh the offers and threats of several governments at once.',
      'Toussaint Louverture, a military leader who had himself been enslaved, promoted a constitution in 1801. It protected freedom while retaining a connection to France. The French seized him in 1802 and sent him to prison in France. In his account of his captivity he asked whether the colour of his skin had ever prevented him from serving his country. His question exposed the terms on which France could treat a former ally.',
      'The 1804 declaration opens with an assembly of generals. They pledge to reject French rule and address their oath to future generations as well as to the world. The document then turns to the people of Haiti. It asks readers to remember missing relatives. A listener in Gonaïves could hear the case for independence through the losses of a particular family.',
      'The English version comes from records of the British Admiralty’s Jamaica Station. A British official reading it might have been interested in the consequences for another Caribbean colony. The place where a copy survives gives us a clue about its circulation. To establish what an official actually did with it, we would need to find the accompanying correspondence.',
    ],
    headings: { '4': 'Who counted as a citizen?', '7': 'From a constitution to an oath' },
    workshop: {
      title: 'Read two voices in one document',
      setup:
        'An exhibit quotes the first paragraph of the Admiralty translation and labels it “The people of Haiti all took this oath.” Later in the same document the speaker addresses families and describes the people as witnesses to the oath.',
      task: 'Write a replacement caption. Identify the speakers, the witnesses and the two audiences. What evidence would let you say more about popular participation?',
      hint: 'Look at the ranks beside the signatures and the change of address after them.',
      solution:
        'At Gonaïves on 1 January 1804 army leaders pledged to end French rule. The declaration addresses foreign powers and the people of Haiti. In the address to the people, Dessalines calls on families to remember the struggle and their losses. The signatures document the military leadership. To learn how people in a particular district responded, I would look for accounts of local meetings, later petitions and testimony from participants.',
    },
    returnVisit: {
      title: 'Two ways of challenging colonial rule',
      notes: [
        {
          source: 2,
          text: 'The generals at Gonaïves announced the outcome of a long period of armed struggle. Their oath promised to defend independence. The address turned to people whose relatives had died. It asked a community with a history of resistance to imagine its responsibilities to a generation yet to come.',
        },
        {
          source: 2,
          text: 'In Bombay in 1930, Kamaladevi Chattopadhyay organised volunteers to gather salt and seawater. Women could break the British salt law by collecting water and evaporating it on simple stoves. Police came to the shore and beat participants. Chattopadhyay wrote about the assault, giving later readers a participant’s account of how the authorities responded.',
        },
      ],
      task: 'Draw a short sequence for each movement. Include an organiser, a public act, a response by an authority and a way others learned of the act. Where would the same sequence of labels hide a difference?',
      example:
        'For Haiti I would put rebellion, French efforts to regain control, resistance and the declaration by Dessalines and the generals in that order. Their proclamation addressed foreign powers. In Bombay I would show volunteers meeting, collecting water, facing police violence and later describing it. The categories help me ask how people heard about events. They could hide the struggle of enslaved people to secure their freedom through armed revolution and the choice to defy a colonial monopoly through civil disobedience.',
    },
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
        supports: [1, 2, 4, 5, 6, 7],
        note: 'Compare the sequence in Saint-Domingue with political changes in France. What was already happening before the Convention acted?',
      },
      {
        name: 'Haitian Declaration of Independence (1804) · Admiralty translation, ADM 1/254',
        url: 'https://haitidoi.com/2013/08/02/english-translation-of-the-haitidoi/',
        kind: 'Document',
        supports: [3, 8, 9],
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
      'An engraving from about 1830 shows spinning mills on Union Street in Ancoats, Manchester. Look for an earlier event that made their work possible. The people who planted, tended and picked cotton in the United States could be forced to work by slaveholders. They supplied raw material to a textile industry in a city a long sea journey away.',
      'The Science and Industry Museum occupies the site of a terminus of the Liverpool and Manchester Railway. A share certificate from 1826 offers another way into the story. Some founders and investors had made money through the slave trade. Tracing raw cotton back to a plantation and tracing investment back to a merchant answer two different questions about the resources behind industrial growth.',
      'Put two summaries of the 1833 Act side by side. Parliament’s overview gives eight hours a day for younger children. The National Archives gives nine. Open section VIII of the original Act. The margin says eight. The operative paragraph sets nine hours a day and forty-eight a week for children covered by that section. It extends the age limit in stages and makes a separate provision for silk mills.',
      'A daily limit could follow the child between employers. Section X allowed a second mill to employ a child only for the remainder of the permitted nine hours that day. An inspector could find six hours in one book and four in another. Each entry looks plausible alone. To see the extra hour, the inspector would have to identify the same child in both places on the same date.',
      'In his report on Taylor, Ibbotson & Co., an inspector says he asked every boy the same questions and heard consistent answers. He then went to look at the time book. That sequence tells us what the inspector did. It leaves room to ask what he found there. With only four inspectors for thousands of mills, how often could an inspector put workers’ accounts beside the books?',
      'A shipping receipt from 1831 carries the story beyond Lancashire. Langworthy Brothers sent textiles from Liverpool to Rio de Janeiro. The firm’s correspondence gives us a way to ask who bought the cloth and where the cotton for future shipments came from.',
    ],
    headings: { '4': 'Before the mill opens', '6': 'Which rule did the inspector apply?' },
    workshop: {
      title: 'Find a test that survives missing data',
      setup:
        'The boys give a span of 34 hours, from Friday at 6 a.m. to Saturday at 4 p.m. They mention meals and one extra hour off at midnight. Section I normally prohibited work between 8:30 p.m. and 5:30 a.m. for people under eighteen in the mills it covered.',
      task: 'Mark the night interval on your timeline. How much of it could the extra hour account for? Write a question for the inspector that could establish a breach without reconstructing every break.',
      hint: 'The night interval begins on Friday and ends on Saturday. Ask about a specific time inside it.',
      solution:
        'The interval lasts nine hours. The extra hour accounts for one, leaving eight hours to investigate. I would ask whether anyone saw a boy working at 2 a.m. and check the boy’s age, the mill’s coverage and whether an exception applied. I would compare that answer with the time book and testimony from another worker. The reported span raises a strong question about night work even though the duration of every meal break is unknown.',
    },
    returnVisit: {
      title: 'Which hours did the loom save?',
      notes: [
        {
          source: 1,
          text: 'A mill could produce more cloth in a day by running its machines faster. A buyer might then order more fibre. The additional work of growing and gathering it could take place across the Atlantic, where the people doing it had little control over the conditions of production.',
        },
        {
          source: 1,
          text: 'A designer working with a Jacquard mechanism prepared a pattern on a grid. Someone then had to make the cards that would guide the loom. A set could be used repeatedly. The number of times the workshop reused it affected how much preparation time it had to spend on each length of cloth.',
        },
      ],
      task: 'For one order, an old process takes two hours of preparation and six of weaving. A new one takes five hours to prepare cards and three to weave. Both need one hour of repair per order. Compare one order with four identical orders that reuse the preparation. What else would you count?',
      example:
        'One order takes nine hours either way. For four, the old process takes 2 + 4 × 7 = 30 hours and the new one takes 5 + 4 × 4 = 21. The nine hours saved are workshop hours for repeated production. I would record the work of spinning and supplying the fibre before estimating total labour. I would also identify who did that work and under what conditions, especially where enslaved people grew the cotton.',
    },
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
        supports: [1, 4, 5],
        note: 'Follow the link between Manchester mills and enslaved cotton producers. Ask where a mill’s own account books would stop recording work.',
      },
      {
        name: 'UK National Archives · Factory Act 1833, source 1, pp. 8–9 (PDF)',
        url: 'https://cdn.nationalarchives.gov.uk/documents/education/factory-actdoc.pdf#page=8',
        kind: 'Document',
        supports: [2, 3, 6, 8],
        note: 'Compare the summary of the Act with the 1836 inspector’s extract on pp. 8–9. Notice who reports the boys’ evidence and what is said about breaks.',
      },
      {
        name: 'UK Parliament · The 1833 Factory Act',
        url: 'https://www.parliament.uk/about/living-heritage/transformingsociety/livinglearning/19thcentury/overview/factoryact/',
        kind: 'Overview',
        note: 'Check the ages, hours and enforcement arrangements. Which workplaces did these restrictions cover?',
        supports: [6, 8],
      },
      {
        name: 'UK Parliament · Factory Act 1833, 3 & 4 William IV, c. 103 (PDF)',
        kind: 'Document',
        url: 'https://www.legislation.gov.uk/ukpga/Will4/3-4/103/pdfs/ukpga_18330103_en.pdf#page=3',
        note: 'Compare section VIII with the note in its margin. Check sections I and X before deciding which hours an inspector would count.',
        supports: [6, 7, 8],
      },
      {
        name: 'Science and Industry Museum · Langworthy Brothers',
        url: 'https://blog.scienceandindustrymuseum.org.uk/langworthy-brothers/',
        kind: 'Overview',
        note: 'Find the 1831 bill of lading. Use the correspondence to trace the trade in the other direction. What evidence links the firm to enslaved cotton producers in Brazil?',
        supports: [9],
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
      'A meridian is a line running from pole to pole. To give a place a longitude you need a starting meridian. A navigator who reads a chart measured from Paris and copies its longitude onto one measured from Greenwich will move the place on the chart. Before using a number, look for the starting point. The same habit helps when two clocks give different readings.',
      'The Great Western Railway announced in November 1841 that it would use Greenwich time throughout its network. Other companies followed. Consider two trains that need the same stretch of track in opposite directions. A timetable giving one driver local time at the western station and the other driver local time at the eastern station would require a conversion before anyone could compare their times.',
      'The company could change its own clocks. A shopkeeper beside the station might still keep local time. A traveller could leave the shop believing there were ten minutes to spare and reach the platform after the train had gone. A dial labelled “Railway Time” helped people identify the reference. The label alone could tell them little about the accuracy of the clock.',
      'Look towards the Royal Observatory from a ship on the Thames. In 1833 a new signal began to serve ships and people on shore. The ball rises halfway up at 12:55 and reaches the top at 12:58. Its fall at 1 p.m. marks the moment to compare a watch. The two movements before the drop give an observer time to get ready. Someone looking away at the wrong instant has to wait for another signal.',
      'From 1852 a public clock at the Observatory gates let people check their time against a clock inside. A visitor could take a watch to Greenwich, set it there and use it to check a neighbour’s clock later. Along that chain, a small delay in reading the hands or a watch gaining time on the journey could introduce an error. Repeated comparisons allow us to tell a fixed difference from a changing one.',
    ],
    headings: { '4': 'Whose meridian?', '7': 'Getting the signal' },
    workshop: {
      title: 'Two watches at Greenwich',
      setup:
        'At the fall of the time ball, watch A reads 12:52 and watch B reads 1:02. At the same signal the next day A again reads 12:52 and B reads 1:05. Assume the readings are accurate to the minute.',
      task: 'Which watch could be keeping local mean time for a town west of Greenwich? Estimate its longitude. Which watch has a rate problem? Can you infer the owner’s intention from these observations?',
      hint: 'Separate the size of the difference from the change in that difference over a day.',
      solution:
        'A stays eight minutes behind Greenwich, consistent with a town two degrees west. It could also be a watch set eight minutes slow. I would ask the owner which reference they use. B gains about three minutes per day. Its initial two-minute lead could come from a setting error or a different reference. A fixed local offset alone would leave the same difference at both observations.',
    },
    returnVisit: {
      title: 'Can a message arrive before it leaves?',
      notes: [
        {
          source: 2,
          text: 'A common time across a railway network allowed staff to compare departure and arrival records. A clerk copying a time from a town clock into a railway register could still introduce a difference. To check that entry, a historian would need to know which clock supplied it.',
        },
        {
          source: 1,
          text: 'The telegraph demonstration of 24 May 1844 left four tapes. One recorded the transmission from Washington, another its reception in Baltimore. The operator in Baltimore then sent the words back. A researcher who compares the wrong two tapes could easily reverse the direction of the journey.',
        },
      ],
      task: 'In a fictional log, a signal leaves the eastern station at 10:00 and arrives at the western one at 09:57. The second clock is four minutes behind the first. Reconstruct the sequence, then give three checks for a case where the offset is unknown.',
      example:
        'On the first clock’s scale the arrival is at 10:01. The one minute includes any delay in recording the event. With an unknown offset I would check the time standard in each log, compare the clocks against a shared signal on two days to detect drift and inspect the original records for a copying error. I would also verify the direction of transmission so that the return message did not become the outward one.',
    },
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
        supports: [1, 4],
        note: 'Read the section on measuring longitude. Distinguish a minute of arc from a minute of time before calculating a local clock difference.',
      },
      {
        name: 'Science Museum Group · Potter railway time dial, 1840–1880',
        url: 'https://collection.sciencemuseumgroup.org.uk/objects/co1016/clock-dial-marked-potter-railway-time-1840-1880-clock',
        kind: 'Object',
        supports: [2, 5, 6],
        note: 'Read the words on the Potter dial. Compare the range of possible manufacture dates with the dated recommendation in the catalogue.',
      },
      {
        name: 'Royal Museums Greenwich · One time for all',
        url: 'https://www.rmg.co.uk/stories/time/greenwich-time-ball-one-time-all',
        kind: 'Overview',
        supports: [3, 7, 8],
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
      'The First Fleet brought people, livestock, equipment and stores to Sydney Harbour in January 1788. Food supplies were limited. The newcomers needed to learn about the district from people who already knew it well. For the Eora, the use of resources was subject to laws governing relations between people and places. A British order authorising a hunt could put a hunter in conflict with those laws.',
      'Governor Arthur Phillip appointed the convict John McIntyre as his gamekeeper. In December 1790 Pemulwuy was involved in an attack that mortally wounded McIntyre. The National Museum discusses the possibility that the attack answered violence and breaches of law by the gamekeeper. It also describes Phillip’s decision to send soldiers on a punitive expedition. A history of food supply can help explain why an armed man was there in the first place.',
      'In May 1792 Pemulwuy led a raid at Prospect. The Bidjigal attacked farming settlements on their lands, burning huts and taking maize. In a colonial account a destroyed crop could appear as a loss to a settler. In a history of resistance the same crop marks a change in who could cultivate that ground and exclude others from it.',
      'In May 1801 Governor Philip Gidley King issued an order permitting people to shoot First Nations people on sight near Parramatta, the Georges River and Prospect. Later that year a proclamation offered different rewards for Pemulwuy’s death or capture. One settler could gain a year of a prisoner’s labour. A prisoner serving a long sentence might obtain a conditional release. The order authorised violence. The rewards gave people in very different positions in the colony an incentive to take part.',
      'Pemulwuy was killed in 1802. The museum discusses competing accounts of who shot him. Much later, the City of Sydney named a park on Eveleigh Street in Redfern in his honour. The city’s description also follows the site through its use for housing and industry. A map of the park can record that history and the act of commemoration even while the identity of the killer remains in dispute.',
    ],
    headings: { '4': 'Who could use the land?', '7': 'An order changes the meaning of a boundary' },
    workshop: {
      title: 'A map with three dates',
      setup:
        'A draft map shows Prospect, the Georges River and a park in Redfern. One symbol, labelled “Pemulwuy, 1802,” marks all three. Your editor wants the reader to see events, areas affected by a colonial order and later public memory.',
      task: 'Redesign the legend. Use the museum account and the city’s history to give one dated entry of each kind. Explain how you would place a boundary when its extent is uncertain.',
      hint: 'A named locality in an order gives a reference point. It may supply no surveyed outline.',
      solution:
        'I would put a dated event symbol at Prospect for the raid in May 1792. A separate label at the Georges River would identify an area named in the order of May 1801. I would avoid drawing a hard boundary for the word “near.” At Eveleigh Street I would mark a place of commemoration and date the park to 1993. A separate note would explain the uncertainty over the circumstances of Pemulwuy’s death.',
    },
    returnVisit: {
      title: 'A line that opens and closes routes',
      notes: [
        {
          source: 2,
          text: 'Farming settlements on Bidjigal lands gave colonists places to grow food. Resistance at Prospect drew attention to what that expansion meant for people whose rights were under attack. A map could show the arrival of farms as a series of gains without recording who was losing the use of Country.',
        },
        {
          source: 3,
          text: 'The first transcontinental railroad in the United States crossed the homelands of at least fifteen Native Nations. The National Park Service describes increasing pressure on hunting grounds and water sources as rail service encouraged settlement. In some places construction began before formal agreements were in place.',
        },
      ],
      task: 'Write captions for two maps, one of farms near Sydney and one of a railway through the American West. Give each a date, a benefit, a loss and a local source you would seek to investigate the loss.',
      example:
        'For Prospect in 1792 I would show where settlers could grow maize and ask how the new fields affected Bidjigal access to food. I would seek accounts of Country from Bidjigal custodians and ask how they wished those accounts to be used. For the railway in 1869 I would show a new route for passengers and freight. To examine access to water I would look for a history of a named spring from the Native Nation whose lands the line crossed.',
    },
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
        supports: [1, 4],
        note: 'Read the account of the First Fleet alongside William Bradley’s view of Sydney Cove. Whose occupation and use of the land can each record show?',
      },
      {
        name: 'National Museum of Australia · Pemulwuy',
        url: 'https://www.nma.gov.au/defining-moments/resources/pemulwuy',
        kind: 'Overview',
        supports: [2, 4, 5, 6, 7, 8],
        note: 'Read the contextual history alongside the quoted official account. Identify whose losses each describes. The page discusses violence against Aboriginal people.',
      },
      {
        name: 'City of Sydney · History of Pemulwuy Park',
        url: 'https://www.cityofsydney.nsw.gov.au/histories-local-parks-playgrounds/history-pemulwuy-park',
        kind: 'Overview',
        supports: [3, 8],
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
      'Begin with a drawing on squared paper. In the Science and Industry Museum’s example, a blank square becomes a hole and a filled square becomes solid card. Look at the drawing again from the point of view of a card cutter. A single mistake could appear in every repeat of the design. Someone checking the cards could compare the holes with the drawing before the weaver prepared the threads.',
      'Now imagine a flat band of fabric. The threads running along it form the warp. A crossing thread, the weft, can pass above some of them and below others. The loom needs to know which threads to lift for each pass. In a simple model, two different choices on successive rows can make the crossing thread appear to move sideways. The travelling thread itself still runs across the band.',
      'The Science Museum Group describes one bundle with metal rods at one end and string holding the cards together. A folded cover shows a boat and mentions the Bath Exhibition of 1894. There are several possible dates here. Someone designed the pattern, someone cut the cards, and someone prepared the cover. The date printed on that cover belongs first to the exhibition.',
      'The museum’s loom was built in Manchester in 1900 and used for ribbon weaving in Coventry. A workshop with an order for a long run of ribbon could spread the cost of making the chain over many repeats. A second order for the same pattern could make that chain valuable again. For a short order involving dozens of changes, the cost of preparation might dominate.',
      'In the early nineteenth century, patterned textiles became affordable to more buyers as the work of producing intricate designs grew faster. For a master weaver, the same change threatened the value of years spent acquiring a skill. The museum describes protests that disrupted the threads and stopped the machines. A customer’s saving and a worker’s loss of bargaining power could have the same origin.',
    ],
    headings: { '4': 'Turn a drawing into instructions', '7': 'The value of a pattern' },
    workshop: {
      title: 'Locate a repeating fault',
      setup:
        'A model loom reads four cards in a loop. The intended rows lift threads 1 and 2, then 2 and 3, then 3 and 4, then 4 and 1. After the first twelve rows, a weaver sees an unwanted lift at thread 4 on rows 2, 6 and 10.',
      task: 'Which card would you inspect first? How would you distinguish an unwanted hole from a fault in the mechanism that lifts thread 4?',
      hint: 'Count from the first card, then repeat the same four-card cycle. Consider what would change if you swapped two cards.',
      solution:
        'Rows 2, 6 and 10 all use the second card. It should lift threads 2 and 3 only. I would compare its holes with the drawing and test a clean copy. If the fault follows the original card into another position, the card or its alignment is suspect. If the extra lift stays at every second pass, I would check the feed and lifting mechanism at that point in the cycle.',
    },
    returnVisit: {
      title: 'When the next step depends on a result',
      notes: [
        {
          source: 1,
          text: 'A card chain can reproduce a diagonal very reliably. With four cards the designer can specify successive lifts of threads 1, 2, 3 and 4. The loom reads the same instructions on the next pass. The choice of the next card comes from the order in the chain.',
        },
        {
          source: 2,
          text: 'In Note G, Ada Lovelace describes a step with two possible outcomes. Operation 7 can give zero or a positive result. In one case the engine has completed a particular calculation. In the other it needs to continue. The order of actions depends on a value produced during the work.',
        },
      ],
      task: 'Draw the four-row diagonal and reverse the cards. Now design a procedure that adds two to a stored number until it reaches six, starting at zero or two. Which parts of the procedure could a fixed card sequence represent?',
      example:
        'My diagonal reaches thread 4 on the last row. In reverse it reaches thread 1. For the calculation I would store the start, add two, store the new value and test for six. I need three additions from zero and two from two. A fixed sequence can describe either run in advance. To handle both starts with the same instructions, I need a way to read the current result and choose whether to repeat or stop.',
    },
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
        supports: [1, 3, 4, 5, 7, 8],
        note: 'Follow what the museum says happens at a hole and a solid part of a card. Check which part of the explanation uses a modern comparison with binary data.',
      },
      {
        name: 'Science Museum Group · Jacquard cards, 1911-346/2',
        url: 'https://collection.sciencemuseumgroup.org.uk/objects/co471243/jacquard-cards',
        kind: 'Object',
        supports: [2, 6],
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
      'In 1821 Babbage began work on a machine that would calculate lists of values. Its design included a printer. A clerk copying a result into a table could introduce a mistake after a perfectly accurate calculation. Connecting the printer to the calculating machinery would remove that step. In the design for 1830, roughly half the proposed parts belonged to the printer.',
      'In 1833 Lovelace saw Babbage demonstrate a small working section of the Difference Engine. The next year he began to design a machine with a wider range of uses. He borrowed the idea of directing a machine with punched cards from weaving. A working section of the first engine gave a visitor a way to see gear wheels carry out a calculation. The later machine required the reader to imagine a much larger system.',
      'Look at the beginning of Lovelace’s example in Note G. She chooses a stage in a sequence of calculations and asks the reader to follow what happens for n = 4. The first operation doubles n. Three receiving cards direct the value to three separate columns of the store, V4, V5 and V6. All three begin with eight. Later steps can use them for different purposes.',
      'The first six operations together prepare a quantity with a negative sign. A machine that can subtract can change a positive number into its negative by taking it away from zero. Lovelace describes this move in operation 6. Try it with a familiar number. Starting at zero and subtracting five leaves negative five. The trick still works for a fraction.',
      'Why go on to operation 7? For n = 1 the previous step would have finished the calculation of the first number in this sequence. For n = 4 more work remains. The seventh operation tests which situation the engine is in. A zero result would lead to storing the completed number and either stopping or beginning another calculation. A positive result would send the engine on to further operations.',
      'The notes describe what a machine could do if someone supplied the right operations and relationships. Lovelace imagined applying this idea beyond arithmetic. A reader can examine the instructions for the numerical problem and judge individual steps. The proposal to work with other kinds of symbols invites a further question. Which features of the thing being represented could a mechanical operation preserve?',
    ],
    headings: {
      '4': 'What would a machine print?',
      '6': 'Follow the first six operations',
      '9': 'What counts as an instruction?',
    },
    workshop: {
      title: 'Trace the values through the store',
      setup:
        'Use a simplified trace of the opening moves in Note G. Set n to four. Copy twice n into three cells. Subtract one from the first cell and add one to the second. Divide the first by the second, halve the result, then subtract that fraction from zero.',
      task: 'Show the contents of the cells before and after the changes. What fraction appears at the end? Explain what would happen if all three cells referred to the same value.',
      hint: 'The first two cells should change independently. Keep the third as a check on the original value.',
      solution:
        'The cells start at 8, 8 and 8. They become 7, 9 and 8. Dividing gives 7/9. Halving gives 7/18. Subtracting from zero gives −7/18. If all the cells referred to a single location, the subtraction and addition would cancel and both inputs to the division would be eight. That would give −1/2. The exercise checks the opening expression. Later steps are needed to complete the calculation for n = 4.',
    },
    returnVisit: {
      title: 'Which value did you mean?',
      notes: [
        {
          source: 2,
          text: 'Lovelace gives the three copies of twice n separate places in the store. A reader can follow the subsequent changes without guessing which copy an instruction refers to. If a diagram left the destinations blank, a person preparing the cards would have to decide where each result should go.',
        },
        {
          source: 2,
          text: 'Jean Bartik recalled that the women working on ENIAC were initially expected to receive problems already prepared by others. Setting up a calculation involved understanding the mathematics, connecting parts of the machine and choosing switch settings. Bartik describes how that work made the women programmers.',
        },
      ],
      task: 'Give a partner three instructions. Start with A = 3. Double A. Add one to A. Multiply the result by the first value. Ask for two possible traces and a revision that makes the intended calculation clear. What would a machine operator need to know?',
      example:
        'Both traces go from three to six to seven. If the first value means the original three, the result is 21. If it means the first intermediate result, the result is 42. I would write “Keep A at 3. Set B to twice A. Add one to B and multiply B by A.” A programmer preparing ENIAC would need to know where the original value remained available and how to send it to the final operation at the right time.',
    },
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
        supports: [1, 4, 5],
        note: 'Compare the Difference Engines and Analytical Engine. Which machine would separate a store from a mill? Check which designs actually reached construction.',
      },
      {
        name: 'Ada Lovelace · Note G to Sketch of the Analytical Engine (1843)',
        url: 'https://www.fourmilab.ch/babbage/sketch.html#NoteG',
        kind: 'Document',
        supports: [2, 6, 7, 8, 9],
        note: 'Find “Numbers of Bernoulli” and the diagram near the end of Note G. Compare the operations column with a column for stored values. Distinguish Lovelace’s notes from Menabrea’s text.',
      },
      {
        name: 'Computer History Museum · Ada Lovelace',
        url: 'https://www.computerhistory.org/babbage/adalovelace/',
        kind: 'Overview',
        supports: [3, 5, 9],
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
      'Before the two lines met in Utah, Theodore Judah surveyed the Sierra Nevada for a practicable route. He presented a plan to Congress in 1856. The Pacific Railroad Act of 1862 authorised two companies to proceed. Choosing a route on a map was one task. Making a way through the mountain required people to move rock and supplies, often far from established towns.',
      'On 24 June 1867 Chinese workers from Cisco to Truckee stopped work. They demanded higher pay and shorter working days. The strike lasted a week. Put that week beside the ceremony in 1869. The workers’ demands raise questions about how much labour went into completing the line and who had the power to decide the working day.',
      'Start with a watch. An inscription naming Mock Chuck led his great-granddaughter Vicki Tong Young to investigate the family’s history. An official of the Southern Pacific had presented it to him in 1875. The watch offered a name and a date. To connect him to construction of the earlier Central Pacific line, Young needed to look for other records.',
      'Figure 7 shows a payroll from July 1866. Young explains how her ancestor’s name and that of the foreman Abe Callaway appear together. In other records Mock Chuck appears as Ah Chuck. Family testimony, the recurrence of the two names and the kind of work recorded helped Young follow his movements. A search for one spelling would have missed part of the story.',
      'A name could also stand for a crew. Young reports that in April 1866 Mock Chuck and his crews worked a total of 727½ person-days on tunnel construction. He also worked for three days as a waiter for an Irish crew. An entry in a different occupation could come from the same person. To count workers, we have to distinguish a person, a job and a quantity of labour.',
      'The railroad crossed the homelands of many Native Nations. In some places construction began before formal agreements were in place. Settlement and development followed. Federal policies encouraged widespread hunting of bison. For communities that depended on them, the loss of the animals affected food, work and cultural practices. A timetable measures the new ease of travel along one route. What would we measure to understand a community’s loss of access to its hunting grounds?',
    ],
    headings: {
      '4': 'A route through the Sierra Nevada',
      '6': 'Who appears on a payroll?',
      '9': 'Who paid for access to the land?',
    },
    workshop: {
      title: 'Read a crew’s total',
      setup:
        'The family account gives 727½ person-days for the tunnel work in April. For an exercise, suppose the crew worked over 25 days. One student divides by 25 and labels the result “number of workers.” Another adds the three days as a waiter and calls the sum a headcount.',
      task: 'Calculate the average effort per working day. Give two crew arrangements consistent with the tunnel total and write a label that avoids both mistakes.',
      hint: 'One person working for half a day and two people working for a quarter day contribute the same amount.',
      solution:
        'The average is 29.1 full days of labour per working day. For example, 29 people could work all 25 days and another could work two and a half. Or 28 could work all 25 days, one could work 20 and another seven and a half. My label would give the total effort and the period, with the assumed 25 days clearly marked. The days as a waiter came from a separate job held by someone already counted in the crew.',
    },
    returnVisit: {
      title: 'A photograph and its missing names',
      notes: [
        {
          source: 2,
          text: 'A descendant’s account can lead a historian from a family keepsake to the records of a construction crew. The July payroll identifies work that took place long before the last spike was driven. A person might have helped dig the tunnel and still have been hundreds of kilometres away when the companies celebrated.',
        },
        {
          source: 3,
          text: 'The Library of Congress invites viewers to read Lange’s photograph of Florence Owens Thompson with the other images from the encounter and with the subject’s own perspective. Thompson later regretted the lasting impression that the photograph created. The meaning of the picture changed as it circulated beyond its original audience.',
        },
      ],
      task: 'Choose one document to accompany a photograph of the railway ceremony. Write a two-sentence caption for the pair. Give one question about the people pictured that you would ask after reading about Thompson’s experience.',
      example:
        'I would show the July payroll. My caption would read “The companies celebrated the meeting of their lines at Promontory Summit in May 1869. Three years earlier, records of work in the Sierra Nevada placed Mock Chuck and his crew among those who made the crossing possible.” I would ask whether any of the people standing before the camera later described how they came to be there or what they thought the photograph should show.',
    },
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
        supports: [1, 4, 5],
        note: 'Locate the meeting place and date. Check the medium of each illustration before calling it a photograph. What was being celebrated?',
      },
      {
        name: 'Connie Young Yu · History from Descendants, figure 7, Stanford (PDF)',
        url: 'https://chineserailroadworkers.stanford.edu/wp-content/uploads/2019/04/Young-Yu-Connie-History-from-Descendants.pdf#page=14',
        kind: 'Testimony',
        supports: [2, 6, 7, 8],
        note: 'On PDF page 14, read the July payroll alongside the descendant’s account. Distinguish a name on the page from the evidence used to identify a person.',
      },
      {
        name: 'US National Park Service · Indigenous People, Golden Spike National Historical Park',
        url: 'https://www.nps.gov/gosp/learn/historyculture/indigenous-people.htm',
        kind: 'Overview',
        supports: [3, 9],
        note: 'Look for changes in access to land and water. What sources would let members of a particular Native Nation describe the consequences themselves?',
      },
    ],
  },
]
